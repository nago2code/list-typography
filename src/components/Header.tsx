import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Phone, MessageCircle, Send, Sun, Moon } from 'lucide-react';
import { CONTACTS } from '../data/printHouseData';
import type { ThemeMode } from '../App';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenLeadModal: (source: string) => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Услуги' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#portfolio', label: 'Работы' },
  { href: '#about', label: 'О нас' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header({ theme, onToggleTheme, onOpenLeadModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F7F7F4]/95 dark:bg-[#111315]/95 backdrop-blur-md border-b border-[#DCDCD4] dark:border-[#24282D] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#111315] dark:text-[#F4F5F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
          aria-label="Типография ЛИСТ — на главную"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M4 3H15L20 8V21H4V3Z"
              className="stroke-[#4D7C0F] dark:stroke-[#A3E635]"
              strokeWidth="2"
              strokeLinejoin="miter"
            />
            <path
              d="M15 3V8H20"
              className="stroke-[#4D7C0F] dark:stroke-[#A3E635]"
              strokeWidth="2"
            />
            <path
              d="M8 13H16M8 17H13"
              className="stroke-[#111315] dark:stroke-[#F4F5F6]"
              strokeWidth="1.75"
            />
          </svg>
          <span>ЛИСТ</span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4B5563] dark:text-[#B8BEC6]"
          aria-label="Основная навигация"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#4D7C0F] dark:after:bg-[#A3E635] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Phone, Messengers, Theme Switch & Primary CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={CONTACTS.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-mono tabular-nums text-[#272B30] dark:text-[#D4D8DD] hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors whitespace-nowrap shrink-0 pr-1"
          >
            <Phone className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
            <span>{CONTACTS.phoneDisplay}</span>
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в WhatsApp"
              title="Написать в WhatsApp"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#272B30] dark:text-[#D4D8DD] hover:text-[#111315] hover:bg-[#A3E635] hover:border-[#A3E635] transition-colors duration-150 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в Telegram"
              title="Написать в Telegram"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#272B30] dark:text-[#D4D8DD] hover:text-[#111315] hover:bg-[#A3E635] hover:border-[#A3E635] transition-colors duration-150 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
              className="w-9 h-9 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#272B30] dark:text-[#D4D8DD] hover:text-[#111315] hover:bg-[#A3E635] hover:border-[#A3E635] transition-colors duration-150 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href="#calculator"
            className="px-4 py-2 text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
          >
            Рассчитать заказ
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="w-11 h-11 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#111315] dark:text-[#F4F5F6] rounded-md"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#3F6212]" aria-hidden="true" />
            )}
          </button>
          <a
            href={CONTACTS.phoneHref}
            aria-label="Позвонить в типографию ЛИСТ"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#111315] dark:text-[#F4F5F6] rounded-md"
          >
            <Phone className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="w-11 h-11 inline-flex items-center justify-center border border-[#D4D4CC] dark:border-[#2C3138] text-[#111315] dark:text-[#F4F5F6] rounded-md"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F7F4] dark:bg-[#14171A] border-b border-[#DCDCD4] dark:border-[#262B31] px-4 py-5 space-y-5 shadow-2xl">
          <nav className="flex flex-col gap-3" aria-label="Мобильное меню">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#111315] dark:text-[#E5E7EB] hover:text-[#3F6212] dark:hover:text-[#A3E635] border-b border-[#E2E2DA] dark:border-[#22262B] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 space-y-3">
            <a
              href={CONTACTS.phoneHref}
              className="flex items-center gap-2 text-sm font-mono tabular-nums text-[#111315] dark:text-[#F4F5F6]"
            >
              <Phone className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
              <span>{CONTACTS.phoneDisplay}</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium border border-[#D4D4CC] dark:border-[#2E343B] text-[#111315] dark:text-[#F4F5F6] rounded-md"
              >
                <MessageCircle className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium border border-[#D4D4CC] dark:border-[#2E343B] text-[#111315] dark:text-[#F4F5F6] rounded-md"
              >
                <Send className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                <span>Telegram</span>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <a
                href="#calculator"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 px-4 text-center text-sm font-semibold text-[#111315] bg-[#A3E635] rounded-md"
              >
                Рассчитать заказ
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLeadModal('Мобильное меню — Оставить заявку');
                }}
                className="w-full py-3 px-4 text-center text-sm font-medium text-[#111315] dark:text-[#F4F5F6] border border-[#D4D4CC] dark:border-[#2E343B] rounded-md"
              >
                Оставить заявку
              </button>
            </div>
          </div>
        </div>
      )}
      {/* CMYK Scroll Progress Bar anchored to the bottom hairline of the sticky header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[3px] bg-transparent overflow-hidden"
      >
        <motion.div
          className="h-full w-full origin-left will-change-transform"
          style={{
            scaleX: smoothProgress,
            backgroundImage:
              'linear-gradient(90deg, #00AEEF 0%, #EC008C 34%, #FACC15 68%, #A3E635 100%)',
          }}
        />
      </div>
    </header>
  );
}
