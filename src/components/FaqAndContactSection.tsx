import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ChevronDown,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  Instagram,
  ExternalLink,
  Paperclip,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CONTACTS, FAQ_ITEMS } from '../data/printHouseData';
import { SectionCtaBar } from './SectionCtaBar';

interface FaqAndContactSectionProps {
  onOpenLeadModal: (source: string) => void;
}

interface AttachedFilePayload {
  name: string;
  type: string;
  size: number;
  base64: string;
}

export function FaqAndContactSection({ onOpenLeadModal }: FaqAndContactSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [attachment, setAttachment] = useState<AttachedFilePayload | null>(null);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('Файл больше 5 МБ. Отправьте ссылку в комментарии или перешлите в Telegram.');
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
    reader.onerror = () => {
      setFileError('Не удалось прочитать файл. Попробуйте выбрать другой.');
    };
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
          source: 'Форма обратной связи (Контакты)',
          attachment,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string; leadId?: string };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setServerMsg(data.error || 'Проверьте заполнение полей и попробуйте снова.');
        return;
      }

      setStatus('success');
      setServerMsg(
        data.leadId
          ? `Заявка ${data.leadId} принята. Менеджер свяжется с вами в ближайшее рабочее время.`
          : data.message || 'Заявка отправлена!'
      );
      setName('');
      setPhone('');
      setComment('');
      setAttachment(null);
    } catch {
      setStatus('error');
      setServerMsg('Не удалось отправить заявку. Напишите нам в WhatsApp или Telegram — ответим сразу.');
    }
  };

  return (
    <>
      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-[#EFEFEA] dark:bg-[#111315] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3">
                Частые вопросы
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
                Ответы по макетам, срокам и доставке
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4B5563] dark:text-[#9BA3AE] leading-relaxed">
                Если задача нестандартная — присылайте описание или фото референса, технолог подскажет оптимальный способ печати.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCDCD4] dark:divide-[#24282D] border-t border-b border-[#DCDCD4] dark:border-[#24282D]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#111315] dark:text-[#F4F5F6] group-hover:text-[#3F6212] dark:group-hover:text-[#A3E635] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6B7280] dark:text-[#9BA3AE] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#3F6212] dark:text-[#A3E635]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-base text-[#4B5563] dark:text-[#B8BEC6] leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <SectionCtaBar
            promptText="Остались вопросы по требованиям к макету или материалам? Проконсультируем до оплаты заказа."
            sourceLabel="Секция FAQ — Оставить заявку"
            onOpenLeadModal={onOpenLeadModal}
          />
        </div>
      </section>

      {/* Contacts Section */}
      <section
        id="contacts"
        className="bg-white dark:bg-[#14171A] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3">
              Контакты и приём заказов
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
              Приезжайте посмотреть образцы бумаги или отправьте заявку онлайн
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Direct Contacts + Stylized Architectural Map */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="bg-[#F7F7F4] dark:bg-[#191D21] border border-[#E2E2DA] dark:border-[#272C33] rounded-xl p-6 sm:p-7 space-y-6 transition-colors duration-200">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#3F6212] dark:text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-mono text-[#6B7280] dark:text-[#9BA3AE]">Адрес производства и офиса</div>
                      <div className="mt-1 text-base sm:text-lg font-semibold text-[#111315] dark:text-[#F4F5F6]">
                        {CONTACTS.address}
                      </div>
                      <div className="mt-1 text-xs text-[#6B7280] dark:text-[#9BA3AE]">{CONTACTS.hours}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-[#E2E2DA] dark:border-[#262B31]">
                    <Instagram className="w-5 h-5 text-[#3F6212] dark:text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-mono text-[#6B7280] dark:text-[#9BA3AE]">Instagram с новыми тиражами</div>
                      <a
                        href={CONTACTS.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-base font-semibold text-[#111315] dark:text-[#F4F5F6] hover:text-[#3F6212] dark:hover:text-[#A3E635] transition-colors"
                      >
                        <span>{CONTACTS.instagramHandle}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4 Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <a
                    href={CONTACTS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors rounded-md whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Позвонить</span>
                  </a>

                  <a
                    href={CONTACTS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#111315] dark:text-[#F4F5F6] border border-[#D4D4CC] dark:border-[#2F363E] hover:border-[#111315] dark:hover:border-[#A3E635] hover:text-[#111315] dark:hover:text-[#A3E635] transition-colors rounded-md whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={CONTACTS.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#111315] dark:text-[#F4F5F6] border border-[#D4D4CC] dark:border-[#2F363E] hover:border-[#111315] dark:hover:border-[#A3E635] hover:text-[#111315] dark:hover:text-[#A3E635] transition-colors rounded-md whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>

                  <a
                    href={CONTACTS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#111315] dark:text-[#F4F5F6] border border-[#D4D4CC] dark:border-[#2F363E] hover:border-[#111315] dark:hover:border-[#A3E635] hover:text-[#111315] dark:hover:text-[#A3E635] transition-colors rounded-md whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>Написать в Instagram</span>
                  </a>
                </div>
              </div>

              {/* Architectural Schematic Map */}
              <div className="relative flex-1 min-h-[240px] bg-[#181C20] border border-[#DCDCD4] dark:border-[#272C33] rounded-xl overflow-hidden flex flex-col justify-between">
                <svg
                  viewBox="0 0 600 280"
                  className="w-full h-full min-h-[240px] object-cover"
                  role="img"
                  aria-label="Схема проезда: Волгоград, ул. Рабоче-Крестьянская, 44/1"
                >
                  <rect width="600" height="280" fill="#171B1F" />
                  <g fill="#1F242A" stroke="#2A3038" strokeWidth="1">
                    <rect x="28" y="24" width="120" height="72" rx="3" />
                    <rect x="176" y="24" width="150" height="72" rx="3" />
                    <rect x="358" y="24" width="130" height="72" rx="3" />
                    <rect x="28" y="138" width="120" height="106" rx="3" />
                    <rect x="176" y="138" width="150" height="106" rx="3" />
                    <rect x="358" y="138" width="130" height="106" rx="3" />
                  </g>

                  <path d="M525 0 C538 75 516 185 535 280 L600 280 L600 0 Z" fill="#1C2730" />
                  <text x="556" y="150" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 556 150)">
                    р. Волга
                  </text>

                  <line x1="0" y1="116" x2="520" y2="116" stroke="#3A424D" strokeWidth="18" />
                  <line x1="0" y1="116" x2="520" y2="116" stroke="#525C69" strokeWidth="1.5" strokeDasharray="8 6" />
                  <line x1="162" y1="0" x2="162" y2="280" stroke="#2D333C" strokeWidth="10" />
                  <line x1="342" y1="0" x2="342" y2="280" stroke="#2D333C" strokeWidth="12" />

                  <text x="26" y="120" fill="#B8BEC6" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                    ул. Рабоче-Крестьянская
                  </text>
                  <text x="155" y="230" fill="#7F8894" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 155 230)">
                    ул. Баррикадная
                  </text>
                  <text x="335" y="235" fill="#7F8894" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 335 235)">
                    ул. Профсоюзная
                  </text>

                  <g transform="translate(268, 116)">
                    <circle r="24" fill="#A3E635" fillOpacity="0.16" />
                    <circle r="11" fill="#A3E635" />
                    <circle r="4" fill="#111315" />
                  </g>
                  <g transform="translate(290, 68)">
                    <rect width="166" height="44" rx="5" fill="#111315" stroke="#A3E635" strokeWidth="1.2" />
                    <text x="12" y="18" fill="#F4F5F6" fontSize="11.5" fontWeight="700" fontFamily="Manrope, sans-serif">
                      Типография «ЛИСТ»
                    </text>
                    <text x="12" y="34" fill="#A3E635" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                      Рабоче-Крестьянская, 44/1
                    </text>
                  </g>
                </svg>

                <div className="px-5 py-3.5 bg-[#F7F7F4] dark:bg-[#191D21] border-t border-[#E2E2DA] dark:border-[#272C33] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[#525A65] dark:text-[#9BA3AE] font-mono">
                    Ворошиловский р-н · рядом ст. СТ «Профсоюзная»
                  </span>
                  <a
                    href={CONTACTS.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#3F6212] dark:text-[#A3E635] hover:underline whitespace-nowrap"
                  >
                    <span>Открыть на Яндекс Картах</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Direct Feedback Form */}
            <div className="lg:col-span-6 bg-[#F7F7F4] dark:bg-[#191D21] border border-[#E2E2DA] dark:border-[#272C33] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#111315] dark:text-[#F4F5F6]">
                  Оставить заявку на расчёт
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9BA3AE] leading-relaxed">
                  Заявка мгновенно поступает технологу в Telegram или на почту. Ответим в рабочее время с точной стоимостью и сроком готовности.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                      Ваше имя *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Например, Алексей"
                      className="w-full px-3.5 py-3 text-sm bg-white dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                      Телефон или мессенджер *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (900) 000-00-00"
                      className="w-full px-3.5 py-3 text-sm font-mono bg-white dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-comment" className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                      Что нужно напечатать?
                    </label>
                    <textarea
                      id="contact-comment"
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Опишите изделие, примерный тираж, желаемый срок или задачу по дизайну..."
                      className="w-full px-3.5 py-3 text-sm bg-white dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] focus:border-[#111315] dark:focus:border-[#A3E635] rounded-md text-[#111315] dark:text-[#F4F5F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] mb-1.5">
                      Макет или референс (необязательно, до 5 МБ)
                    </span>
                    {!attachment ? (
                      <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-[#C9C9BF] dark:border-[#343B44] hover:border-[#4D7C0F] dark:hover:border-[#A3E635] rounded-md cursor-pointer text-xs sm:text-sm text-[#4B5563] dark:text-[#B8BEC6] hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                        <Paperclip className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                        <span>Прикрепить файл (PDF, AI, CDR, PNG, JPG, ZIP)</span>
                        <input
                          type="file"
                          onChange={handleFileChange}
                          accept=".pdf,.ai,.eps,.cdr,.psd,.tif,.tiff,.png,.jpg,.jpeg,.svg,.zip,.rar"
                          className="sr-only"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-white dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] rounded-md text-xs text-[#111315] dark:text-[#E5E7EB]">
                        <span className="truncate font-mono">
                          {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} КБ)
                        </span>
                        <button
                          type="button"
                          onClick={() => setAttachment(null)}
                          aria-label="Удалить прикреплённый файл"
                          className="text-[#6B7280] hover:text-[#111315] dark:text-[#9BA3AE] dark:hover:text-[#F4F5F6] shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    {fileError && (
                      <p className="mt-1.5 text-xs text-amber-700 dark:text-amber-400">{fileError}</p>
                    )}
                  </div>

                  {status === 'error' && serverMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800/60 text-xs sm:text-sm text-red-800 dark:text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{serverMsg}</span>
                    </div>
                  )}

                  {status === 'success' && serverMsg && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#ECFCCB] dark:bg-[#1F2A14] border border-[#84CC16] dark:border-[#4D7C0F] text-xs sm:text-sm text-[#1A2E05] dark:text-[#E5F7C8]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{serverMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] disabled:opacity-60 transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Отправляем заявку...</span>
                      </>
                    ) : (
                      <span>Отправить заявку</span>
                    )}
                  </button>

                  <p className="text-xs text-[#6B7280] dark:text-[#7F8894] leading-relaxed">
                    Нажимая кнопку, вы соглашаетесь на обработку контактных данных для расчёта заказа.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
