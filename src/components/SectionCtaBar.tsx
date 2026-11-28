import { Calculator, FileText, MessageCircle } from 'lucide-react';
import { CONTACTS } from '../data/printHouseData';

interface SectionCtaBarProps {
  promptText: string;
  sourceLabel: string;
  theme?: 'dark' | 'light';
  onOpenLeadModal: (source: string) => void;
}

export function SectionCtaBar({
  promptText,
  sourceLabel,
  onOpenLeadModal,
}: SectionCtaBarProps) {
  return (
    <div className="mt-12 pt-8 border-t border-[#DCDCD4] dark:border-[#262B31] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
      <p className="text-sm sm:text-base font-medium max-w-xl text-[#22262B] dark:text-[#D4D8DD]">
        {promptText}
      </p>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <a
          href="#calculator"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          <span>Рассчитать стоимость</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenLeadModal(sourceLabel)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#111315]/25 dark:border-[#323840] text-[#111315] dark:text-[#F4F5F6] hover:bg-[#111315] hover:text-[#F4F5F6] dark:hover:bg-transparent dark:hover:border-[#A3E635] dark:hover:text-[#A3E635] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Оставить заявку</span>
        </button>

        <a
          href={CONTACTS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#3F6212] dark:text-[#A3E635] hover:text-[#111315] hover:bg-[#E7E7DF] dark:hover:text-[#BEF264] dark:hover:bg-[#1C2126] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635]"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Написать в WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
