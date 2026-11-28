import { motion } from 'motion/react';
import {
  Printer,
  Layers,
  Maximize2,
  Package,
  Tag,
  BookOpen,
  ShoppingBag,
  PenTool,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ProductTypeId, type ServiceItem } from '../data/printHouseData';
import { SectionCtaBar } from './SectionCtaBar';

interface ServicesSectionProps {
  onSelectServiceForCalculator: (product: ProductTypeId) => void;
  onOpenLeadModal: (source: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], typeof Printer> = {
  Printer,
  Layers,
  Maximize2,
  Package,
  Tag,
  BookOpen,
  ShoppingBag,
  PenTool,
  Sparkles,
};

export function ServicesSection({
  onSelectServiceForCalculator,
  onOpenLeadModal,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-white dark:bg-[#14171A] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-3">
              Направления производства
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
              Полный цикл печати и сборки на одном производстве
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563] dark:text-[#9BA3AE] max-w-md leading-relaxed">
            Выберите нужное направление — нажмёте на карточку, и калькулятор ниже сразу подставит базовые параметры для расчёта.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectServiceForCalculator(service.calculatorProduct)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="group text-left flex flex-col justify-between p-6 bg-[#F7F7F4] dark:bg-[#191D21] border border-[#E2E2DA] dark:border-[#272C33] hover:border-[#4D7C0F] dark:hover:border-[#A3E635]/70 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#EAEAE2] dark:bg-[#22272D] text-[#3F6212] dark:text-[#A3E635] group-hover:bg-[#A3E635] group-hover:text-[#111315] transition-colors duration-150">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] dark:text-[#7F8894] tabular-nums">
                      <span>{service.number}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#6B7280] dark:text-[#7F8894] group-hover:text-[#3F6212] dark:group-hover:text-[#A3E635] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#111315] dark:text-[#F4F5F6] group-hover:text-[#3F6212] dark:group-hover:text-[#A3E635] transition-colors duration-150 leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#4B5563] dark:text-[#A7B0BC] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E2DA] dark:border-[#242930] text-xs font-mono text-[#6B7280] dark:text-[#8B94A0]">
                  {service.spec}
                </div>
              </motion.button>
            );
          })}
        </div>

        <SectionCtaBar
          promptText="Нужна комбинация нескольких позиций под запуск бренда или мероприятие? Посчитаем единой сметой."
          sourceLabel="Секция Услуги — Оставить заявку"
          onOpenLeadModal={onOpenLeadModal}
        />
      </div>
    </section>
  );
}
