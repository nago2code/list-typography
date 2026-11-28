import { useMemo } from 'react';
import {
  Calculator,
  Clock,
  RotateCcw,
  ArrowRight,
  MessageCircle,
  Layers,
} from 'lucide-react';
import {
  PRODUCT_TYPES,
  FORMAT_OPTIONS,
  QUANTITY_PRESETS,
  PRINT_SIDES_OPTIONS,
  COLOR_MODE_OPTIONS,
  MATERIAL_OPTIONS,
  LAMINATION_OPTIONS,
  DESIGN_OPTIONS,
  URGENCY_OPTIONS,
  DELIVERY_OPTIONS,
  CONTACTS,
  calculatePrintOrder,
  type CalculatorState,
  type ColorModeId,
  type MaterialId,
  type PrintSidesId,
  type ProductTypeId,
} from '../data/printHouseData';
import { PrintPreview3D } from './PrintPreview3D';

interface CalculatorSectionProps {
  state: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onReset: () => void;
  onRequestExactQuote: (summaryText: string, totalPrice: number) => void;
}

export function CalculatorSection({
  state,
  onChange,
  onReset,
  onRequestExactQuote,
}: CalculatorSectionProps) {
  const activeMaterial = useMemo(
    () => MATERIAL_OPTIONS.find((m) => m.id === state.material) ?? MATERIAL_OPTIONS[0],
    [state.material]
  );

  const result = useMemo(() => calculatePrintOrder(state), [state]);

  const handleProductChange = (productId: ProductTypeId) => {
    const productDef = PRODUCT_TYPES.find((p) => p.id === productId);
    const nextMaterialId = productDef?.defaultMaterial ?? state.material;
    const nextMaterial = MATERIAL_OPTIONS.find((m) => m.id === nextMaterialId) ?? MATERIAL_OPTIONS[0];

    onChange({
      ...state,
      product: productId,
      format: productDef?.defaultFormat ?? state.format,
      material: nextMaterialId,
      densityId: nextMaterial.densities[0].id,
    });
  };

  const handleMaterialChange = (materialId: MaterialId) => {
    const mat = MATERIAL_OPTIONS.find((m) => m.id === materialId) ?? MATERIAL_OPTIONS[0];
    onChange({
      ...state,
      material: materialId,
      densityId: mat.densities[0].id,
    });
  };

  const handleSidesChange = (sides: PrintSidesId) => {
    let nextColor: ColorModeId = state.colorMode;
    if (sides === 'single' && state.colorMode === '4+4') {
      nextColor = '4+0';
    } else if (sides === 'double' && state.colorMode === '4+0') {
      nextColor = '4+4';
    }
    onChange({
      ...state,
      sides,
      colorMode: nextColor,
    });
  };

  const handleColorChange = (colorMode: ColorModeId) => {
    let nextSides: PrintSidesId = state.sides;
    if (colorMode === '4+4') nextSides = 'double';
    if (colorMode === '4+0') nextSides = 'single';
    onChange({
      ...state,
      colorMode,
      sides: nextSides,
    });
  };

  const whatsappWithEstimate = `https://wa.me/79026504410?text=${encodeURIComponent(
    `Здравствуйте! Рассчитал заказ на сайте типографии «ЛИСТ»:\n\n${result.summaryText}`
  )}`;

  const formatUnitPrice = (price: number) => {
    if (price < 10) return `${price.toFixed(2).replace('.', ',')} ₽`;
    if (price < 100) return `${price.toFixed(1).replace('.', ',')} ₽`;
    return `${Math.round(price).toLocaleString('ru-RU')} ₽`;
  };

  const activeProduct = PRODUCT_TYPES.find((p) => p.id === state.product);

  const optionBtnClass = (active: boolean) =>
    active
      ? 'bg-[#111315] text-[#F4F5F6] border-[#111315] dark:bg-[#A3E635] dark:text-[#111315] dark:border-[#A3E635] font-semibold'
      : 'bg-[#FAFBF9] text-[#272B30] border-[#DCDCD4] hover:border-[#8B94A0] dark:bg-[#111315] dark:text-[#D4D8DD] dark:border-[#2C3138] dark:hover:border-[#A3E635]/60';

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-[#FAFBF9] dark:bg-[#111315] border border-[#D4D4CC] dark:border-[#2E343B] rounded-md text-[#111315] dark:text-[#F4F5F6] focus:border-[#111315] dark:focus:border-[#A3E635] focus:outline-none transition-colors';

  return (
    <section
      id="calculator"
      className="bg-[#EFEFEA] dark:bg-[#111315] text-[#111315] dark:text-[#F4F5F6] border-b border-[#DCDCD4] dark:border-[#24282D] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] font-medium mb-3">
              Онлайн-расчёт тиража
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
              Калькулятор стоимости печати
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-[#4B5563] dark:text-[#9BA3AE] max-w-sm">
              Укажите параметры заказа — цена и срок изготовления пересчитываются мгновенно без перезагрузки страницы.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#272B30] dark:text-[#D4D8DD] border border-[#CCCBC2] dark:border-[#2E343B] hover:border-[#111315] dark:hover:border-[#A3E635] hover:text-[#111315] dark:hover:text-[#A3E635] rounded-md transition-colors whitespace-nowrap shrink-0"
              title="Сбросить параметры калькулятора"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Сбросить</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 11 Specification Parameters */}
          <div className="lg:col-span-7 bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#262B31] rounded-xl p-5 sm:p-7 space-y-8 transition-colors duration-200">
            {/* 1. Тип продукции — flex-wrap layout so long labels like "Широкоформатная печать" always fit cleanly inside button borders */}
            <div>
              <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                1. Тип продукции
              </label>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_TYPES.map((item) => {
                  const active = state.product === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleProductChange(item.id)}
                      className={`px-4 py-2.5 text-sm font-medium leading-snug rounded-md border text-center max-w-full whitespace-normal sm:whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F] dark:focus-visible:outline-[#A3E635] ${optionBtnClass(active)}`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Формат & 3. Тираж */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <div>
                <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  2. Формат
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {FORMAT_OPTIONS.map((fmt) => {
                    const active = state.format === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => onChange({ ...state, format: fmt.id })}
                        className={`px-2.5 py-2 text-xs sm:text-sm font-medium rounded-md border text-center transition-colors duration-150 ${optionBtnClass(active)}`}
                      >
                        <div className="whitespace-nowrap">{fmt.id === 'custom' ? 'Свой' : fmt.label}</div>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9BA3AE] font-mono">
                  {FORMAT_OPTIONS.find((f) => f.id === state.format)?.dims}
                </p>

                {state.format === 'custom' && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="custom-width" className="block text-xs text-[#4B5563] dark:text-[#9BA3AE] mb-1">
                        Ширина (мм)
                      </label>
                      <input
                        id="custom-width"
                        type="number"
                        min={30}
                        max={3000}
                        value={state.customWidthMm}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            customWidthMm: Math.max(30, Math.min(3000, Number(e.target.value) || 30)),
                          })
                        }
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="custom-height" className="block text-xs text-[#4B5563] dark:text-[#9BA3AE] mb-1">
                        Высота (мм)
                      </label>
                      <input
                        id="custom-height"
                        type="number"
                        min={30}
                        max={3000}
                        value={state.customHeightMm}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            customHeightMm: Math.max(30, Math.min(3000, Number(e.target.value) || 30)),
                          })
                        }
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <label htmlFor="calc-qty-input" className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6]">
                    3. Тираж (шт.)
                  </label>
                  {result.volumeDiscountPercent > 0 && (
                    <span className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] tabular-nums">
                      Экономия тиража −{result.volumeDiscountPercent}%
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-2.5">
                  {QUANTITY_PRESETS.map((qty) => {
                    const active = state.quantity === qty;
                    return (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => onChange({ ...state, quantity: qty })}
                        className={`py-2 px-1 text-xs font-mono tabular-nums rounded-md border transition-colors duration-150 ${optionBtnClass(active)}`}
                      >
                        {qty}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="calc-qty-input"
                    type="number"
                    min={1}
                    max={100000}
                    value={state.quantity}
                    onChange={(e) =>
                      onChange({
                        ...state,
                        quantity: Math.max(1, Math.min(100000, Number(e.target.value) || 1)),
                      })
                    }
                    className={`${inputClass} font-mono tabular-nums`}
                    aria-label="Своё значение тиража"
                  />
                  <span className="text-xs text-[#6B7280] dark:text-[#9BA3AE] whitespace-nowrap shrink-0">своё значение</span>
                </div>
              </div>
            </div>

            {/* 4. Печать & 5. Цветность */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <div>
                <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  4. Печать
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PRINT_SIDES_OPTIONS.map((opt) => {
                    const active = state.sides === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSidesChange(opt.id)}
                        className={`px-3 py-2.5 text-sm font-medium rounded-md border transition-colors ${optionBtnClass(active)}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  5. Цветность
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {COLOR_MODE_OPTIONS.map((opt) => {
                    const active = state.colorMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleColorChange(opt.id)}
                        className={`px-2.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors text-center ${optionBtnClass(active)}`}
                      >
                        {opt.id === 'bw' ? 'Ч/Б' : opt.id}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9BA3AE]">
                  {COLOR_MODE_OPTIONS.find((c) => c.id === state.colorMode)?.label}
                </p>
              </div>
            </div>

            {/* 6. Материал & 7. Плотность */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <div>
                <label htmlFor="calc-material" className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  6. Бумага или материал
                </label>
                <select
                  id="calc-material"
                  value={state.material}
                  onChange={(e) => handleMaterialChange(e.target.value as MaterialId)}
                  className={inputClass}
                >
                  {MATERIAL_OPTIONS.map((mat) => (
                    <option key={mat.id} value={mat.id}>
                      {mat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="calc-density" className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  7. Плотность материала
                </label>
                <select
                  id="calc-density"
                  value={state.densityId}
                  onChange={(e) => onChange({ ...state, densityId: e.target.value })}
                  className={inputClass}
                >
                  {activeMaterial.densities.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 8. Ламинация */}
            <div className="pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                8. Ламинация
              </label>
              <div className="flex flex-wrap gap-2">
                {LAMINATION_OPTIONS.map((lam) => {
                  const active = state.lamination === lam.id;
                  return (
                    <button
                      key={lam.id}
                      type="button"
                      onClick={() => onChange({ ...state, lamination: lam.id })}
                      className={`px-4 py-2.5 text-sm font-medium rounded-md border transition-colors ${optionBtnClass(active)}`}
                    >
                      {lam.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 9. Дизайн */}
            <div className="pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                9. Дизайн и макет
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {DESIGN_OPTIONS.map((opt) => {
                  const active = state.design === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ ...state, design: opt.id })}
                      className={`p-3.5 rounded-md border text-left transition-colors ${optionBtnClass(active)}`}
                    >
                      <div className="text-sm font-semibold">{opt.label}</div>
                      <div
                        className={`mt-1 text-xs ${
                          active
                            ? 'text-[#D4D8DD] dark:text-[#1F2937]'
                            : 'text-[#6B7280] dark:text-[#9BA3AE]'
                        }`}
                      >
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10. Срочность & 11. Доставка */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <div>
                <label className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  10. Срочность
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {URGENCY_OPTIONS.map((opt) => {
                    const active = state.urgency === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChange({ ...state, urgency: opt.id })}
                        className={`p-3 rounded-md border text-left transition-colors ${optionBtnClass(active)}`}
                      >
                        <div className="text-sm font-semibold">{opt.label}</div>
                        <div
                          className={`mt-0.5 text-xs ${
                            active
                              ? 'text-[#D4D8DD] dark:text-[#1F2937]'
                              : 'text-[#6B7280] dark:text-[#9BA3AE]'
                          }`}
                        >
                          {opt.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="calc-delivery" className="block text-sm font-semibold text-[#111315] dark:text-[#F4F5F6] mb-3">
                  11. Доставка
                </label>
                <select
                  id="calc-delivery"
                  value={state.delivery}
                  onChange={(e) => onChange({ ...state, delivery: e.target.value as CalculatorState['delivery'] })}
                  className={inputClass}
                >
                  {DELIVERY_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} — {opt.hint}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9BA3AE]">
                  Самовывоз: {CONTACTS.address}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Live 3D Visualization + Sticky Estimate Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <PrintPreview3D state={state} />

            <div className="bg-[#14171A] dark:bg-[#191D21] text-[#F4F5F6] border border-[#272C33] rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#262B31]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A3E635]">
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Предварительная смета</span>
              </div>
              <span className="text-xs font-mono text-[#9BA3AE] tabular-nums">
                {state.quantity.toLocaleString('ru-RU')} шт.
              </span>
            </div>

            <div className="py-6 border-b border-[#262B31]">
              <div className="text-xs text-[#9BA3AE] mb-1">Предварительная стоимость заказа</div>
              <div className="font-mono text-4xl sm:text-[2.6rem] font-semibold tracking-tight text-[#F7F8F9] tabular-nums leading-none">
                {result.totalPrice.toLocaleString('ru-RU')} ₽
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-[#22272D]">
                <div>
                  <div className="text-xs text-[#9BA3AE]">Цена за 1 штуку</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#A3E635] tabular-nums">
                    {formatUnitPrice(result.unitPrice)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9BA3AE] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#A3E635]" aria-hidden="true" />
                    <span>Срок</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#F4F5F6]">
                    {result.turnaroundText}
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Breakdown */}
            <dl className="py-5 space-y-2.5 text-sm border-b border-[#262B31]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#9BA3AE]">Изделие</dt>
                <dd className="text-[#F4F5F6] font-medium text-right">
                  {activeProduct?.label} · {state.format === 'custom' ? `${state.customWidthMm}×${state.customHeightMm}` : state.format}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#9BA3AE]">Печать и постпечать</dt>
                <dd className="font-mono tabular-nums text-[#E5E7EB]">
                  {result.productionCost.toLocaleString('ru-RU')} ₽
                </dd>
              </div>
              {result.designCost > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9BA3AE]">Дизайн / доработка</dt>
                  <dd className="font-mono tabular-nums text-[#E5E7EB]">
                    {result.designCost.toLocaleString('ru-RU')} ₽
                  </dd>
                </div>
              )}
              {result.deliveryCost > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9BA3AE]">Доставка</dt>
                  <dd className="font-mono tabular-nums text-[#E5E7EB]">
                    {result.deliveryCost.toLocaleString('ru-RU')} ₽
                  </dd>
                </div>
              )}
            </dl>

            {/* Actions */}
            <div className="pt-6 space-y-3">
              <button
                type="button"
                onClick={() => onRequestExactQuote(result.summaryText, result.totalPrice)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#111315] bg-[#A3E635] hover:bg-[#BEF264] transition-colors duration-150 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
              >
                <span>Получить точный расчёт</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappWithEstimate}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#E5E7EB] border border-[#2E343B] hover:border-[#A3E635] hover:text-[#A3E635] transition-colors duration-150 rounded-md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Отправить расчёт в WhatsApp</span>
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#22272D] flex items-start gap-2.5 text-xs text-[#9BA3AE] leading-relaxed">
              <Layers className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Расчёт предварительный. Итоговая стоимость зависит от макета, материала, тиража и технических требований.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
