import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FileInput,
  PackageCheck,
} from 'lucide-react';
import { ADVANTAGES, PROCESS_STAGES, TESTIMONIALS } from '../data/printHouseData';
import { SectionCtaBar } from './SectionCtaBar';

interface AboutAndProcessSectionProps {
  onOpenLeadModal: (source: string) => void;
}

export function AboutAndProcessSection({ onOpenLeadModal }: AboutAndProcessSectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = PROCESS_STAGES[activeStageIdx];
  const progressRatio = (activeStageIdx + 1) / PROCESS_STAGES.length;

  const handleStageAction = () => {
    if (currentStage.ctaType === 'calculator') {
      const calcEl = document.getElementById('calculator');
      if (calcEl) {
        calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    onOpenLeadModal(`Этап ${currentStage.step}: ${currentStage.title}`);
  };
  return (
    <>
      {/* Advantages + About Company */}
      <section
        id="about"
        className="bg-[#EFEFEA] dark:bg-[#111315] text-[#111315] dark:text-[#F4F5F6] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* About Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[#DCDCD4] dark:border-[#24282D]">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] font-medium mb-3">
                О компании «ЛИСТ»
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9] leading-tight">
                Рекламно-производственный комбинат полного цикла
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <p className="text-base sm:text-lg text-[#272B30] dark:text-[#D4D8DD] leading-relaxed">
                ЛИСТ — это не просто типография, а рекламно-производственный комбинат. Мы помогаем брендам и бизнесу превращать идеи в качественную печатную продукцию: от дизайна и подготовки макета до печати, послепечатной обработки и доставки. Работаем с упаковкой, бирками, полиграфией, мерчем и нестандартными проектами.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DCDCD4] dark:border-[#24282D]">
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315] dark:text-[#F7F8F9] tabular-nums">
                    30 мин
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#9BA3AE]">
                    проверка макета технологом
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315] dark:text-[#F7F8F9] tabular-nums">
                    от 1 шт.
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#9BA3AE]">
                    прототипы и малые партии
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315] dark:text-[#F7F8F9] tabular-nums">
                    60+
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#9BA3AE]">
                    видов бумаги и картона в наличии
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Concrete Advantages */}
          <div className="pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] font-medium mb-2">
                  Почему выбирают нас
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
                  Производственные стандарты без компромиссов
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {ADVANTAGES.map((adv, index) => (
                <motion.div
                  key={adv.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#262B31] rounded-lg p-5 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#3F6212] dark:text-[#A3E635] tabular-nums mb-4">
                      <span>{adv.number}</span>
                      <span className="text-[#6B7280] dark:text-[#8B94A0]">{adv.metric}</span>
                    </div>
                    <h4 className="font-display text-base font-bold text-[#111315] dark:text-[#F4F5F6] leading-snug">
                      {adv.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-[#4B5563] dark:text-[#A7B0BC] leading-relaxed">
                      {adv.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 6 Stages of Production — Interactive Route Explorer */}
          <div className="pt-16 mt-16 border-t border-[#DCDCD4] dark:border-[#24282D]">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] font-medium mb-2">
                  Этапы работы
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
                  Понятный маршрут от заявки до готового тиража
                </h3>
              </div>

              {/* Step Counter & Prev/Next Controls */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono tabular-nums text-[#525A65] dark:text-[#9BA3AE] mr-1">
                  Этап {currentStage.step} / 0{PROCESS_STAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx((prev) =>
                      prev === 0 ? PROCESS_STAGES.length - 1 : prev - 1
                    )
                  }
                  aria-label="Предыдущий этап"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#CCCBC2] dark:border-[#2E343B] bg-white dark:bg-[#171A1D] text-[#111315] dark:text-[#F4F5F6] hover:border-[#111315] dark:hover:border-[#A3E635] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx((prev) => (prev + 1) % PROCESS_STAGES.length)
                  }
                  aria-label="Следующий этап"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#CCCBC2] dark:border-[#2E343B] bg-white dark:bg-[#171A1D] text-[#111315] dark:text-[#F4F5F6] hover:border-[#111315] dark:hover:border-[#A3E635] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive CMYK-to-Lime Route Progress Track */}
            <div className="mb-5 h-1.5 w-full rounded-full bg-[#DCDCD4] dark:bg-[#22262B] overflow-hidden">
              <motion.div
                className="h-full w-full origin-left"
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #00AEEF 0%, #EC008C 35%, #FACC15 68%, #A3E635 100%)',
                }}
              />
            </div>

            {/* 6 Clickable Stage Selector Tabs */}
            <div
              role="tablist"
              aria-label="Выбор этапа производства"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6"
            >
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isCompleted = idx < activeStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    id={`process-tab-${stage.step}`}
                    aria-selected={isActive}
                    aria-controls={`process-panel-${stage.step}`}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`group text-left p-3.5 rounded-lg border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635] ${
                      isActive
                        ? 'bg-[#111315] text-[#F4F5F6] border-[#111315] dark:bg-[#A3E635] dark:text-[#111315] dark:border-[#A3E635]'
                        : isCompleted
                        ? 'bg-white dark:bg-[#171A1D] text-[#111315] dark:text-[#F4F5F6] border-[#A3E635]/70 dark:border-[#3F6212]'
                        : 'bg-white/75 dark:bg-[#171A1D] text-[#4B5563] dark:text-[#9BA3AE] border-[#DCDCD4] dark:border-[#262B31] hover:border-[#8B94A0] dark:hover:border-[#3B424B]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isActive
                            ? 'text-[#A3E635] dark:text-[#111315]'
                            : 'text-[#3F6212] dark:text-[#A3E635]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      {isCompleted && (
                        <Check
                          className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="font-display text-sm font-bold leading-snug">
                      {stage.shortTitle}
                    </div>
                    <div
                      className={`mt-1 text-[11px] font-mono tabular-nums ${
                        isActive
                          ? 'text-[#B8BEC6] dark:text-[#1F2937]'
                          : 'text-[#6B7280] dark:text-[#7F8894]'
                      }`}
                    >
                      {stage.duration}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Interactive Inspector Panel */}
            <div
              role="tabpanel"
              id={`process-panel-${currentStage.step}`}
              aria-labelledby={`process-tab-${currentStage.step}`}
              className="bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#262B31] rounded-xl p-6 sm:p-8 transition-colors duration-200"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left: Stage Description + Input/Output Grid */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-2">
                        <span>Этап {currentStage.step}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#525A65] dark:text-[#9BA3AE]">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Среднее время: {currentStage.duration}</span>
                        </span>
                      </div>

                      <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#111315] dark:text-[#F7F8F9]">
                        {currentStage.title}
                      </h4>
                      <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] dark:text-[#B8BEC6] leading-relaxed">
                        {currentStage.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#EFEFEA] dark:border-[#24282D]">
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525A65] dark:text-[#9BA3AE]">
                          <FileInput className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                          <span>Что нужно от вас</span>
                        </div>
                        <p className="text-sm text-[#111315] dark:text-[#E5E7EB] leading-relaxed">
                          {currentStage.clientInput}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525A65] dark:text-[#9BA3AE]">
                          <PackageCheck className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                          <span>Результат этапа</span>
                        </div>
                        <p className="text-sm text-[#111315] dark:text-[#E5E7EB] leading-relaxed">
                          {currentStage.deliverable}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Production Control Checklist & Contextual Action */}
                  <div className="lg:col-span-5 bg-[#F7F7F4] dark:bg-[#111315] border border-[#E2E2DA] dark:border-[#262B31] rounded-lg p-5 flex flex-col justify-between gap-6">
                    <div>
                      <div className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3.5">
                        Контрольные точки технолога
                      </div>
                      <ul className="space-y-3">
                        {currentStage.checkpoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-[#272B30] dark:text-[#D4D8DD] leading-snug">
                            <Check
                              className="w-4 h-4 text-[#3F6212] dark:text-[#A3E635] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E2DA] dark:border-[#24282D]">
                      <button
                        type="button"
                        onClick={handleStageAction}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors rounded-md whitespace-nowrap"
                      >
                        <span>{currentStage.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {activeStageIdx < PROCESS_STAGES.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setActiveStageIdx((prev) => prev + 1)}
                          className="text-xs font-medium text-[#4B5563] dark:text-[#9BA3AE] hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors whitespace-nowrap"
                        >
                          Далее: {PROCESS_STAGES[activeStageIdx + 1].shortTitle} →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveStageIdx(0)}
                          className="text-xs font-medium text-[#4B5563] dark:text-[#9BA3AE] hover:text-[#111315] dark:hover:text-[#F4F5F6] transition-colors whitespace-nowrap"
                        >
                          Вернуться к 01 ↺
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <SectionCtaBar
              promptText="Нужно успеть к конкретной дате запуска или мероприятия? Забронируем окно в печатном графике уже сегодня."
              sourceLabel="Секция О компании и этапы — Оставить заявку"
              onOpenLeadModal={onOpenLeadModal}
            />
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-white dark:bg-[#14171A] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3">
                Отзывы заказчиков
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
                Что говорят клиенты после получения тиража
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] dark:text-[#9BA3AE] max-w-sm">
              Сотрудничаем с локальными кофейнями, брендами одежды и организаторами событий в Волгограде и по всей России.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="bg-[#F7F7F4] dark:bg-[#191D21] border border-[#E2E2DA] dark:border-[#272C33] rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-4">
                    {review.orderType}
                  </div>
                  <blockquote className="text-sm sm:text-base text-[#272B30] dark:text-[#E5E7EB] leading-relaxed">
                    «{review.quote}»
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E2DA] dark:border-[#262B31]">
                  <div className="font-display font-bold text-base text-[#111315] dark:text-[#F4F5F6]">
                    {review.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#525A65] dark:text-[#9BA3AE]">
                    {review.role} · {review.city}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
