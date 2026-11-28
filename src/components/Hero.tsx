import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, FileText } from 'lucide-react';
import { CONTACTS } from '../data/printHouseData';

interface HeroProps {
  onOpenLeadModal: (source: string) => void;
}

const HERO_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/hero_print_studio_1795852543498.jpg`;

const HERO_PILLARS = [
  {
    title: 'Собственное производство',
    detail: 'Офсетный, цифровой и постпечатный цех в Волгограде',
  },
  {
    title: 'Дизайн и препресс',
    detail: 'Вёрстка с нуля и проверка макетов за 30 минут',
  },
  {
    title: 'Нестандартные решения',
    detail: 'Коробки, бирки, свадебные газеты и фирменные пазлы',
  },
  {
    title: 'Печать под ключ',
    detail: 'От цветопробы и вырубки до упаковки и доставки',
  },
];

export function Hero({ onOpenLeadModal }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#F7F7F4] dark:bg-[#111315] border-b border-[#DCDCD4] dark:border-[#24282D] overflow-hidden transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Main 12-col split with stretched equal-height visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              {/* Quiet unboxed location & CMYK metadata line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#525A65] dark:text-[#9BA3AE] mb-6">
                <span>Волгоград · ул. Рабоче-Крестьянская, 44/1</span>
                <span aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5 text-[#111315] dark:text-[#D4D8DD]">
                  <span>CMYK</span>
                  <span className="inline-flex gap-0.5" aria-hidden="true">
                    <span className="w-2 h-2 bg-[#06B6D4] inline-block" />
                    <span className="w-2 h-2 bg-[#EC4899] inline-block" />
                    <span className="w-2 h-2 bg-[#EAB308] inline-block" />
                    <span className="w-2 h-2 bg-[#111315] dark:bg-[#F4F5F6] inline-block" />
                  </span>
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9] leading-[1.06] max-w-xl"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
              >
                Печатаем идеи, которые{' '}
                <span className="group/cmyk relative inline-block">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 text-[#00AEEF] opacity-70 dark:opacity-80 translate-x-[-2px] translate-y-[-1px] group-hover/cmyk:translate-x-[-4px] group-hover/cmyk:translate-y-[-2px] transition-transform duration-200 select-none"
                  >
                    запоминаются
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 text-[#EC008C] opacity-65 dark:opacity-75 translate-x-[2px] translate-y-[1px] group-hover/cmyk:translate-x-[4px] group-hover/cmyk:translate-y-[2px] transition-transform duration-200 select-none"
                  >
                    запоминаются
                  </span>
                  <span className="relative text-[#111315] dark:text-[#F7F8F9]">
                    запоминаются
                  </span>
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4B5563] dark:text-[#B8BEC6] leading-relaxed max-w-lg">
                Типография, производство и дизайн для брендов, мероприятий и бизнеса. Реализуем как стандартную полиграфию, так и сложные конструктивные тиражи — от упаковки и бирок до свадебных газет и пазлов.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Рассчитать стоимость</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenLeadModal('Первый экран — Оставить заявку')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium text-[#111315] dark:text-[#F4F5F6] border border-[#111315]/25 dark:border-[#323840] hover:border-[#111315] dark:hover:border-[#A3E635] hover:bg-[#111315] hover:text-[#F4F5F6] dark:hover:bg-transparent dark:hover:text-[#A3E635] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Оставить заявку</span>
                </button>
              </div>
            </div>

            {/* Quiet direct link to Instagram showcase */}
            <div className="mt-10 pt-6 border-t border-[#DCDCD4] dark:border-[#24282D] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#525A65] dark:text-[#9BA3AE]">
              <span>Рекламно-производственный комбинат «ЛИСТ»</span>
              <a
                href={CONTACTS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#111315] dark:text-[#E5E7EB] hover:text-[#3F6212] dark:hover:text-[#A3E635] transition-colors whitespace-nowrap"
              >
                <span>{CONTACTS.instagramHandle}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Dominant Visual Focal Anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] rounded-lg overflow-hidden border border-[#DCDCD4] dark:border-[#282D34] bg-[#E5E5DD] dark:bg-[#171A1D]">
              {/* Top 3px CMYK Press Calibration Hairline */}
              <div className="absolute inset-x-0 top-0 z-10 h-1 grid grid-cols-4" aria-hidden="true">
                <div className="bg-[#00AEEF]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFF200]" />
                <div className="bg-[#14171A]" />
              </div>

              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Производственный цех типографии ЛИСТ: офсетная машина, дизайнерские бумаги и цветовые веера"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#23282E] to-[#111315] text-center">
                  <div className="text-3xl font-display font-bold text-[#F4F5F6]">ЛИСТ</div>
                  <p className="mt-2 text-sm text-[#9BA3AE]">
                    Офсетная, цифровая печать и производство упаковки
                  </p>
                </div>
              )}

              {/* Measured dark bottom scrim for subtle caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111315]/90 via-[#111315]/45 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#E5E7EB]">
                  <span>Производственный цех · Контроль цветопробы</span>
                  <span className="text-[#A3E635]">Тиражи от 1 до 50 000 шт.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Pillars Strip below Hero Split */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#DCDCD4] dark:border-[#24282D] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-1.5">
              <div className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] tabular-nums">
                0{idx + 1}
              </div>
              <h2 className="text-base font-semibold text-[#111315] dark:text-[#F4F5F6]">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#9BA3AE] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
