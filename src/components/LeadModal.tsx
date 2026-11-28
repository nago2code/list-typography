import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  X,
  Paperclip,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calculator,
} from 'lucide-react';

interface AttachedFilePayload {
  name: string;
  type: string;
  size: number;
  base64: string;
}

interface LeadModalProps {
  isOpen: boolean;
  source: string;
  calculatorSummary?: string;
  estimatedPrice?: number;
  onClose: () => void;
}

export function LeadModal({
  isOpen,
  source,
  calculatorSummary,
  estimatedPrice,
  onClose,
}: LeadModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [attachment, setAttachment] = useState<AttachedFilePayload | null>(null);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setServerMsg('');
      setFileError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('Размер файла превышает 5 МБ. Укажите ссылку на облако в комментарии.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachment({
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          base64: reader.result,
        });
      }
    };
    reader.onerror = () => setFileError('Не удалось прочитать файл.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setServerMsg('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          comment,
          source,
          calculatorSummary: calculatorSummary || '',
          attachment,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string; leadId?: string };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setServerMsg(data.error || 'Проверьте введённые данные и повторите отправку.');
        return;
      }

      setStatus('success');
      setServerMsg(
        data.leadId
          ? `Заявка ${data.leadId} отправлена в цех! Менеджер свяжется с вами для подтверждения точной стоимости.`
          : data.message || 'Заявка успешно отправлена!'
      );
      setName('');
      setPhone('');
      setComment('');
      setAttachment(null);
    } catch {
      setStatus('error');
      setServerMsg('Ошибка сети при отправке. Попробуйте ещё раз или позвоните нам.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#2C3138] rounded-xl p-6 sm:p-7 shadow-2xl my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-md text-[#6B7280] dark:text-[#9BA3AE] hover:text-[#111315] dark:hover:text-[#F4F5F6] hover:bg-[#EFEFEA] dark:hover:bg-[#24282D] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3
          id="lead-modal-title"
          className="font-display text-2xl font-bold text-[#111315] dark:text-[#F7F8F9] pr-8"
        >
          {calculatorSummary ? 'Получить точный расчёт' : 'Оставить заявку'}
        </h3>
        <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9BA3AE]">
          Оставьте контакты и прикрепите макет, если он уже готов — технолог проверит файл и назовёт точную смету.
        </p>

        {calculatorSummary && (
          <div className="mt-4 p-3.5 rounded-lg bg-[#F7F7F4] dark:bg-[#111315] border border-[#E2E2DA] dark:border-[#272C33]">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Параметры из калькулятора</span>
              </span>
              {typeof estimatedPrice === 'number' && (
                <span className="tabular-nums font-semibold">
                  ~{estimatedPrice.toLocaleString('ru-RU')} ₽
                </span>
              )}
            </div>
            <pre className="text-xs font-mono text-[#374151] dark:text-[#B8BEC6] whitespace-pre-wrap leading-relaxed max-h-28 overflow-y-auto">
              {calculatorSummary}
            </pre>
          </div>
        )}

        {status === 'success' ? (
          <div className="mt-6 space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#ECFCCB] dark:bg-[#1F2A14] border border-[#84CC16] dark:border-[#4D7C0F] text-sm text-[#1A2E05] dark:text-[#E5F7C8]">
              <CheckCircle2 className="w-5 h-5 text-[#3F6212] dark:text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#111315] dark:text-[#F7F8F9]">Заявка получена</div>
                <p className="mt-1 leading-relaxed">{serverMsg}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-4 text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] rounded-md transition-colors"
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                Имя *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Как к вам обращаться"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBF9] dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                Телефон *
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (900) 000-00-00"
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#FAFBF9] dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-comment" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                Комментарий
              </label>
              <textarea
                id="modal-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Желаемая дата готовности, особенности макета или ссылка на файлы..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBF9] dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none resize-y"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                Прикрепить файл макета (до 5 МБ)
              </span>
              {!attachment ? (
                <label className="flex items-center justify-center gap-2 px-3.5 py-2.5 border border-dashed border-[#C9C9BF] dark:border-[#343B44] hover:border-[#4D7C0F] dark:hover:border-[#A3E635] rounded-md cursor-pointer text-xs text-[#4B5563] dark:text-[#B8BEC6] hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                  <Paperclip className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                  <span>Выбрать файл (PDF, AI, CDR, PSD, PNG, JPG, ZIP)</span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.ai,.eps,.cdr,.psd,.tif,.tiff,.png,.jpg,.jpeg,.svg,.zip,.rar"
                    className="sr-only"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#FAFBF9] dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] rounded-md text-xs text-[#111315] dark:text-[#E5E7EB]">
                  <span className="truncate font-mono">
                    {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} КБ)
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    aria-label="Удалить файл"
                    className="text-[#6B7280] hover:text-[#111315] dark:text-[#9BA3AE] dark:hover:text-[#F4F5F6]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              {fileError && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">{fileError}</p>}
            </div>

            {status === 'error' && serverMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-md bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800/60 text-xs text-red-800 dark:text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] disabled:opacity-60 rounded-md transition-colors"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Отправляем...</span>
                </>
              ) : (
                <span>Отправить заявку на расчёт</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
