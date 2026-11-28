import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  type PortfolioTag,
  type PortfolioWork,
  type ProductTypeId,
} from '../data/printHouseData';
import { SectionCtaBar } from './SectionCtaBar';

interface PortfolioSectionProps {
  onSelectWorkForCalculator: (product: ProductTypeId) => void;
  onOpenLeadModal: (source: string) => void;
}

const FILTER_OPTIONS: Array<{ id: 'all' | PortfolioTag; label: string }> = [
  { id: 'all', label: 'Все работы' },
  { id: 'упаковка', label: 'Упаковка' },
  { id: 'мерч', label: 'Мерч' },
  { id: 'полиграфия', label: 'Полиграфия' },
  { id: 'нестандартный заказ', label: 'Нестандартный заказ' },
];

function PrintSpecimenVisual({ type }: { type: NonNullable<PortfolioWork['specimenType']> }) {
  if (type === 'newspaper') {
    return (
      <div className="w-full h-full bg-[#E8E8E0] dark:bg-[#1C2024] p-5 sm:p-6 flex items-center justify-center relative overflow-hidden">
        <div className="w-full max-w-[260px] aspect-[4/3] bg-[#F7F5EE] text-[#141618] p-4 shadow-xl border border-[#D8D4C7] flex flex-col justify-between rotate-[-1.5deg] group-hover:rotate-0 transition-transform duration-300">
          <div className="border-b-2 border-[#141618] pb-1.5 flex items-baseline justify-between">
            <span className="font-display text-sm font-extrabold tracking-tight uppercase">
              Свадебный вестник
            </span>
            <span className="font-mono text-[9px] text-[#52575C]">№ 01 · A3</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 my-2 flex-1">
            <div className="col-span-7 bg-[#22262B] p-2 flex flex-col justify-end text-[#F3F1EA]">
              <div className="font-display text-[10px] font-bold leading-tight">
                История одного дня
              </div>
              <div className="font-mono text-[8px] text-[#A3E635] mt-0.5">
                Офсет 90 г/м²
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between text-[8px] leading-tight text-[#3A3F45]">
              <div className="font-semibold text-[#141618]">Программа вечера</div>
              <div className="space-y-1">
                <div className="h-1 bg-[#141618]/20 w-full" />
                <div className="h-1 bg-[#141618]/20 w-4/5" />
                <div className="h-1 bg-[#141618]/20 w-11/12" />
                <div className="h-1 bg-[#141618]/20 w-3/4" />
              </div>
              <div className="font-mono text-[7px] border-t border-[#141618]/25 pt-1">
                8 полос · сгиб
              </div>
            </div>
          </div>
          <div className="border-t border-[#141618]/30 pt-1 flex justify-between text-[8px] font-mono text-[#52575C]">
            <span>Типография ЛИСТ</span>
            <span>Волгоград</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'puzzle') {
    return (
      <div className="w-full h-full bg-[#EAEAE2] dark:bg-[#191D21] p-6 flex items-center justify-center relative overflow-hidden">
        <svg
          viewBox="0 0 280 200"
          className="w-full max-w-[260px] h-auto drop-shadow-lg transition-transform duration-300 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <rect x="24" y="20" width="232" height="160" rx="6" fill="#23282E" stroke="#3B424B" strokeWidth="1.5" />
          <path
            d="M24 20 H100 V58 C112 58 112 82 100 82 V100 H68 C68 88 46 88 46 100 H24 Z"
            fill="#A3E635"
            fillOpacity="0.92"
            stroke="#111315"
            strokeWidth="2"
          />
          <path
            d="M100 20 H178 V100 H148 C148 112 126 112 126 100 H100 V82 C112 82 112 58 100 58 Z"
            fill="#F4F5F6"
            stroke="#111315"
            strokeWidth="2"
          />
          <path
            d="M178 20 H256 V100 H178 Z"
            fill="#2C3239"
            stroke="#111315"
            strokeWidth="2"
          />
          <path
            d="M24 100 H46 C46 88 68 88 68 100 H100 V180 H24 Z"
            fill="#2C3239"
            stroke="#111315"
            strokeWidth="2"
          />
          <path
            d="M100 100 H126 C126 112 148 112 148 100 H178 V180 H100 Z"
            fill="#1D2227"
            stroke="#111315"
            strokeWidth="2"
          />
          <g transform="translate(10, 6)">
            <path
              d="M178 100 H256 V180 H178 Z"
              fill="#3F6212"
              stroke="#A3E635"
              strokeWidth="2"
            />
            <text x="196" y="145" fill="#F4F5F6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              120 эл.
            </text>
          </g>
          <path d="M12 20 H20 M24 8 V16 M260 20 H268 M256 8 V16 M12 180 H20 M24 184 V192" stroke="#6B7280" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#E8E8E0] dark:bg-[#181C20] p-6 flex items-center justify-center relative overflow-hidden">
      <div className="w-full max-w-[270px] space-y-3">
        <div className="relative bg-[#111315] border border-[#343A42] p-4 rounded-sm shadow-xl group-hover:border-[#A3E635]/70 transition-colors">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9BA3AE] mb-3">
            <span>PRESS-WALL · 3000 × 2400 ММ</span>
            <span className="text-[#A3E635]">1440 DPI</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 bg-[#A3E635] text-[#111315] p-3">
              <div className="font-display font-extrabold text-sm leading-tight">
                ЛИСТ ШИРОКИЙ ФОРМАТ
              </div>
              <div className="font-mono text-[9px] mt-1.5 opacity-80">
                ПЛЁНКА · БАННЕР · ПВХ
              </div>
            </div>
            <div className="bg-[#23282E] p-2.5 flex flex-col justify-between text-[9px] font-mono text-[#D4D8DD]">
              <span>UV-стойкий</span>
              <span className="text-[#A3E635]">CMYK</span>
            </div>
          </div>
          <div className="mt-3 flex justify-between px-4">
            <div className="w-6 h-1 bg-[#4B5563]" />
            <div className="w-6 h-1 bg-[#4B5563]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkCard({
  work,
  index,
  onSelect,
}: {
  work: PortfolioWork;
  index: number;
  onSelect: (product: ProductTypeId) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-[#F7F7F4] dark:bg-[#171A1D] border border-[#E2E2DA] dark:border-[#262B31] hover:border-[#4D7C0F] dark:hover:border-[#A3E635]/60 rounded-lg overflow-hidden transition-colors duration-150"
    >
      <div className="aspect-[4/3] w-full bg-[#E8E8E0] dark:bg-[#1C2024] overflow-hidden border-b border-[#E2E2DA] dark:border-[#24282D]">
        {work.image && !imgFailed ? (
          <img
            src={work.image}
            alt={work.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          />
        ) : work.specimenType ? (
          <PrintSpecimenVisual type={work.specimenType} />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#E8E8E0] dark:bg-[#1C2024]">
            <span className="font-display font-bold text-lg text-[#111315] dark:text-[#F4F5F6]">{work.title}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#3F6212] dark:text-[#A3E635]">
            <span>{work.tag}</span>
            <span className="text-[#9CA3AF] dark:text-[#525A65]" aria-hidden="true">·</span>
            <span className="text-[#525A65] dark:text-[#9BA3AE]">{work.specs}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold text-[#111315] dark:text-[#F4F5F6] leading-snug">
            {work.title}
          </h3>

          <p className="mt-2 text-sm text-[#4B5563] dark:text-[#A7B0BC] leading-relaxed">
            {work.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2E2DA] dark:border-[#24282D]">
          <button
            type="button"
            onClick={() => onSelect(work.calculatorProduct)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315] dark:text-[#E5E7EB] hover:text-[#3F6212] dark:hover:text-[#A3E635] transition-colors whitespace-nowrap"
          >
            <span>Рассчитать похожий тираж</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioSection({
  onSelectWorkForCalculator,
  onOpenLeadModal,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | PortfolioTag>('all');

  const filteredWorks =
    activeFilter === 'all'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((item) => item.tag === activeFilter);

  return (
    <section
      id="portfolio"
      className="bg-white dark:bg-[#14171A] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3">
              Реализованные тиражи
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
              Примеры работ и кейсы
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEFEA] dark:bg-[#181B1E] border border-[#DCDCD4] dark:border-[#262B31] rounded-lg"
            role="tablist"
            aria-label="Фильтр работ по категориям"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635] ${
                    active
                      ? 'bg-[#111315] text-[#F4F5F6] dark:bg-[#A3E635] dark:text-[#111315] font-semibold'
                      : 'text-[#4B5563] dark:text-[#B8BEC6] hover:text-[#111315] dark:hover:text-[#F4F5F6]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredWorks.map((work, idx) => (
            <WorkCard
              key={work.id}
              work={work}
              index={idx}
              onSelect={onSelectWorkForCalculator}
            />
          ))}
        </div>

        <SectionCtaBar
          promptText="Есть референс или нестандартная идея для вашего бренда? Покажите задачу — подберём бумагу и сделаем тестовый образец."
          sourceLabel="Секция Работы — Оставить заявку"
          onOpenLeadModal={onOpenLeadModal}
        />
      </div>
    </section>
  );
}
