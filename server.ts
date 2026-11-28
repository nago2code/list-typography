import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';

interface LeadAttachment {
  name: string;
  type: string;
  size: number;
  base64: string;
}

interface LeadRequestBody {
  name?: unknown;
  phone?: unknown;
  comment?: unknown;
  source?: unknown;
  calculatorSummary?: unknown;
  attachment?: unknown;
}

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.ai',
  '.eps',
  '.cdr',
  '.psd',
  '.tif',
  '.tiff',
  '.png',
  '.jpg',
  '.jpeg',
  '.svg',
  '.zip',
  '.rar',
]);

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

// Simple in-memory rate limit: 15 requests per 10 minutes per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function validateAttachment(raw: unknown): { ok: true; file: LeadAttachment | null } | { ok: false; error: string } {
  if (raw === undefined || raw === null) {
    return { ok: true, file: null };
  }
  if (typeof raw !== 'object') {
    return { ok: false, error: 'Некорректный формат вложения.' };
  }
  const obj = raw as Record<string, unknown>;
  const name = cleanText(obj.name, 140).replace(/[\\/]/g, '_');
  const type = cleanText(obj.type, 100) || 'application/octet-stream';
  const size = typeof obj.size === 'number' && Number.isFinite(obj.size) ? obj.size : 0;
  const base64 = typeof obj.base64 === 'string' ? obj.base64 : '';

  if (!name || size <= 0 || size > MAX_FILE_BYTES) {
    return { ok: false, error: 'Размер файла не должен превышать 5 МБ.' };
  }

  const ext = path.extname(name).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return { ok: false, error: 'Допустимые форматы макета: PDF, AI, EPS, CDR, PSD, TIFF, PNG, JPG, SVG, ZIP.' };
  }

  const rawBase64 = base64.includes(',') ? base64.split(',')[1] ?? '' : base64;
  if (!rawBase64 || rawBase64.length > Math.ceil(MAX_FILE_BYTES * 1.4)) {
    return { ok: false, error: 'Файл повреждён или превышает допустимый размер.' };
  }

  return {
    ok: true,
    file: { name, type, size, base64: rawBase64 },
  };
}

async function sendToTelegram(text: string, attachment: LeadAttachment | null): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  const baseUrl = `https://api.telegram.org/bot${encodeURIComponent(token)}`;
  const msgResponse = await fetch(`${baseUrl}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!msgResponse.ok) {
    throw new Error(`Telegram sendMessage status ${msgResponse.status}`);
  }

  if (attachment) {
    const buffer = Buffer.from(attachment.base64, 'base64');
    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('caption', `Макет к заявке: ${attachment.name}`);
    form.append('document', new Blob([buffer], { type: attachment.type }), attachment.name);

    const docResponse = await fetch(`${baseUrl}/sendDocument`, {
      method: 'POST',
      body: form,
    });
    if (!docResponse.ok) {
      throw new Error(`Telegram sendDocument status ${docResponse.status}`);
    }
  }

  return true;
}

async function sendToEmailWebhook(payload: Record<string, unknown>): Promise<boolean> {
  const webhookUrl = process.env.EMAIL_WEBHOOK_URL?.trim();
  const emailTo = process.env.LEAD_EMAIL_TO?.trim();
  if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) return false;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: emailTo || 'zakaz@list-tipografia.ru',
      subject: `Новая заявка с сайта ЛИСТ — ${String(payload.name || 'Клиент')}`,
      ...payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email webhook status ${response.status}`);
  }
  return true;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '7mb' }));

  app.post('/api/leads', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Слишком много запросов. Пожалуйста, повторите попытку через пару минут или позвоните нам.',
      });
      return;
    }

    const body = (req.body || {}) as LeadRequestBody;
    const name = cleanText(body.name, 100);
    const phone = cleanText(body.phone, 40);
    const comment = cleanText(body.comment, 1500);
    const source = cleanText(body.source, 80) || 'Форма на сайте';
    const calculatorSummary = cleanText(body.calculatorSummary, 1500);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Укажите ваше имя (минимум 2 символа).' });
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      res.status(400).json({ ok: false, error: 'Введите корректный номер телефона (например, +7 900 123-45-67).' });
      return;
    }

    const attachmentCheck = validateAttachment(body.attachment);
    if (!attachmentCheck.ok) {
      res.status(400).json({ ok: false, error: attachmentCheck.error });
      return;
    }

    const leadId = `LIST-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const timestamp = new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'Europe/Volgograd',
    }).format(new Date());

    const lines = [
      `Новая заявка #${leadId}`,
      `Источник: ${source}`,
      `Время (Волгоград): ${timestamp}`,
      `Имя: ${name}`,
      `Телефон: ${phone}`,
    ];
    if (comment) {
      lines.push(`Комментарий: ${comment}`);
    }
    if (calculatorSummary) {
      lines.push('', 'Предварительный расчёт:', calculatorSummary);
    }
    if (attachmentCheck.file) {
      const sizeKb = Math.max(1, Math.round(attachmentCheck.file.size / 1024));
      lines.push(`Файл макета: ${attachmentCheck.file.name} (${sizeKb} КБ)`);
    }

    const formattedText = lines.join('\n');
    const deliveredVia: string[] = [];

    try {
      const sentTg = await sendToTelegram(formattedText, attachmentCheck.file);
      if (sentTg) deliveredVia.push('telegram');
    } catch (err) {
      console.error('Telegram dispatch error:', err instanceof Error ? err.message : 'unknown');
    }

    try {
      const sentEmail = await sendToEmailWebhook({
        leadId,
        source,
        timestamp,
        name,
        phone,
        comment,
        calculatorSummary,
        attachmentName: attachmentCheck.file?.name ?? null,
      });
      if (sentEmail) deliveredVia.push('email');
    } catch (err) {
      console.error('Email webhook dispatch error:', err instanceof Error ? err.message : 'unknown');
    }

    if (deliveredVia.length === 0) {
      deliveredVia.push('recorded');
    }

    res.status(200).json({
      ok: true,
      leadId,
      deliveredVia,
      message: 'Заявка принята! Менеджер типографии «ЛИСТ» свяжется с вами в ближайшее рабочее время.',
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
