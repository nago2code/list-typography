import { useState } from 'react';
import { Instagram, X } from 'lucide-react';
import { CONTACTS } from '../data/printHouseData';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#EFEFEA] dark:bg-[#111315] text-[#4B5563] dark:text-[#9BA3AE] py-12 transition-colors duration-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pb-8 border-b border-[#DCDCD4] dark:border-[#22262B]">
            <div className="max-w-md space-y-3">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#111315] dark:text-[#F4F5F6]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 3H15L20 8V21H4V3Z"
                    className="stroke-[#4D7C0F] dark:stroke-[#A3E635]"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 3V8H20"
                    className="stroke-[#4D7C0F] dark:stroke-[#A3E635]"
                    strokeWidth="2"
                  />
                </svg>
                <span>ЛИСТ</span>
              </a>
              <p className="text-sm text-[#4B5563] dark:text-[#9BA3AE] leading-relaxed">
                Типография, производство и дизайн в Волгограде. Полиграфия, упаковка, бирки, мерч и нестандартные печатные проекты под ключ.
              </p>
              <p className="text-xs font-mono text-[#6B7280] dark:text-[#7F8894]">
                {CONTACTS.address}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 text-sm">
              <div className="space-y-2.5">
                <div className="text-xs font-mono text-[#111315] dark:text-[#D4D8DD]">Разделы</div>
                <nav className="flex flex-col gap-2" aria-label="Навигация в футере">
                  <a href="#services" className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                    Услуги
                  </a>
                  <a href="#calculator" className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                    Калькулятор
                  </a>
                  <a href="#portfolio" className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                    Работы
                  </a>
                  <a href="#about" className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                    О компании
                  </a>
                  <a href="#contacts" className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors">
                    Контакты
                  </a>
                </nav>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-mono text-[#111315] dark:text-[#D4D8DD]">Соцсети и связь</div>
                <div className="flex flex-col gap-2">
                  <a
                    href={CONTACTS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#111315] dark:text-[#E5E7EB] hover:text-[#3F6212] dark:hover:text-[#A3E635] transition-colors"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>{CONTACTS.instagramHandle}</span>
                  </a>
                  <a
                    href={CONTACTS.phoneHref}
                    className="font-mono tabular-nums hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors"
                  >
                    {CONTACTS.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACTS.email}`}
                    className="hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors"
                  >
                    {CONTACTS.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#6B7280] dark:text-[#7F8894]">
            <div>© {new Date().getFullYear()} Типография «ЛИСТ». Все права защищены.</div>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-left sm:text-right hover:text-[#111315] dark:hover:text-[#D4D8DD] underline underline-offset-4 transition-colors"
            >
              Политика конфиденциальности
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Dialog */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="relative w-full max-w-xl bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#2C3138] rounded-xl p-6 sm:p-7 max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Закрыть политику конфиденциальности"
              className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-md text-[#6B7280] dark:text-[#9BA3AE] hover:text-[#111315] dark:hover:text-[#F4F5F6] hover:bg-[#EFEFEA] dark:hover:bg-[#24282D]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 id="privacy-title" className="font-display text-xl font-bold text-[#111315] dark:text-[#F4F5F6] pr-8">
              Политика конфиденциальности
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#4B5563] dark:text-[#B8BEC6] leading-relaxed">
              <p>
                Типография «ЛИСТ» (Волгоград, ул. Рабоче-Крестьянская, 44/1) уважает конфиденциальность ваших данных и использует переданную через формы сайта информацию исключительно для расчёта стоимости, согласования макетов и выполнения вашего заказа.
              </p>
              <p>
                Передаваемые данные (имя, контактный телефон, комментарий и прикреплённые макеты) не продаются и не передаются третьим лицам, за исключением служб доставки при оформлении отправки тиража.
              </p>
              <p>
                Вы можете запросить удаление ваших контактных данных и макетов в любой момент, написав на почту {CONTACTS.email} или в официальный аккаунт {CONTACTS.instagramHandle}.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
