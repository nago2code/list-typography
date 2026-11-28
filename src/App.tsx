import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CmykProofShowcase } from './components/CmykProofShowcase';
import { ServicesSection } from './components/ServicesSection';
import { CalculatorSection } from './components/CalculatorSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutAndProcessSection } from './components/AboutAndProcessSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import {
  MATERIAL_OPTIONS,
  PRODUCT_TYPES,
  type CalculatorState,
  type ProductTypeId,
} from './data/printHouseData';

const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  product: 'business_cards',
  format: 'A6',
  customWidthMm: 200,
  customHeightMm: 150,
  quantity: 500,
  sides: 'double',
  colorMode: '4+4',
  material: 'coated',
  densityId: '300',
  lamination: 'matte',
  design: 'client_ready',
  urgency: 'standard',
  delivery: 'pickup',
};

export type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('list-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('list-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [calcState, setCalcState] = useState<CalculatorState>(DEFAULT_CALCULATOR_STATE);

  const [leadModalState, setLeadModalState] = useState<{
    isOpen: boolean;
    source: string;
    calculatorSummary?: string;
    estimatedPrice?: number;
  }>({
    isOpen: false,
    source: 'Сайт типографии ЛИСТ',
  });

  const handleOpenLeadModal = (source: string) => {
    setLeadModalState({
      isOpen: true,
      source,
      calculatorSummary: undefined,
      estimatedPrice: undefined,
    });
  };

  const handleRequestExactQuote = (summaryText: string, totalPrice: number) => {
    setLeadModalState({
      isOpen: true,
      source: 'Калькулятор стоимости — Точный расчёт',
      calculatorSummary: summaryText,
      estimatedPrice: totalPrice,
    });
  };

  const handleSelectProductForCalculator = (productId: ProductTypeId) => {
    const productDef = PRODUCT_TYPES.find((p) => p.id === productId);
    const nextMaterialId = productDef?.defaultMaterial ?? 'coated';
    const nextMaterial =
      MATERIAL_OPTIONS.find((m) => m.id === nextMaterialId) ?? MATERIAL_OPTIONS[0];

    setCalcState((prev) => ({
      ...prev,
      product: productId,
      format: productDef?.defaultFormat ?? prev.format,
      material: nextMaterialId,
      densityId: nextMaterial.densities[0].id,
    }));

    const calcEl = document.getElementById('calculator');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#111315] dark:bg-[#111315] dark:text-[#F4F5F6] flex flex-col transition-colors duration-200">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenLeadModal={handleOpenLeadModal}
      />

      <main className="flex-1">
        <Hero onOpenLeadModal={handleOpenLeadModal} />

        <CmykProofShowcase />

        <ServicesSection
          onSelectServiceForCalculator={handleSelectProductForCalculator}
          onOpenLeadModal={handleOpenLeadModal}
        />

        <CalculatorSection
          state={calcState}
          onChange={setCalcState}
          onReset={() => setCalcState(DEFAULT_CALCULATOR_STATE)}
          onRequestExactQuote={handleRequestExactQuote}
        />

        <PortfolioSection
          onSelectWorkForCalculator={handleSelectProductForCalculator}
          onOpenLeadModal={handleOpenLeadModal}
        />

        <AboutAndProcessSection onOpenLeadModal={handleOpenLeadModal} />

        <FaqAndContactSection onOpenLeadModal={handleOpenLeadModal} />
      </main>

      <Footer />

      <LeadModal
        isOpen={leadModalState.isOpen}
        source={leadModalState.source}
        calculatorSummary={leadModalState.calculatorSummary}
        estimatedPrice={leadModalState.estimatedPrice}
        onClose={() =>
          setLeadModalState((prev) => ({ ...prev, isOpen: false }))
        }
      />
    </div>
  );
}
