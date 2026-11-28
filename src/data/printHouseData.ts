export const CONTACTS = {
  brand: 'ЛИСТ',
  instagramHandle: '@list_tipografia',
  instagramUrl: 'https://www.instagram.com/list_tipografia/',
  address: 'Волгоград, ул. Рабоче-Крестьянская, 44/1',
  hours: 'Пн–Пт: 09:00–19:00 · Сб: 10:00–15:00',
  phoneDisplay: '+7 (8442) 60-44-10',
  phoneHref: 'tel:+78442604410',
  whatsappUrl: 'https://wa.me/79026504410?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9D%D1%83%D0%B6%D0%B5%D0%BD%20%D1%80%D0%B0%D1%81%D1%87%D1%91%D1%82%20%D0%BF%D0%B5%D1%87%D0%B0%D1%82%D0%B8%20%D0%B2%20%D1%82%D0%B8%D0%BF%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%B8%20%C2%AB%D0%9B%D0%98%D0%A1%D0%A2%C2%BB.',
  telegramUrl: 'https://t.me/list_tipografia',
  email: 'zakaz@list-tipografia.ru',
  mapExternalUrl: 'https://yandex.ru/maps/?text=%D0%92%D0%BE%D0%BB%D0%B3%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%2C%20%D1%83%D0%BB.%20%D0%A0%D0%B0%D0%B1%D0%BE%D1%87%D0%B5-%D0%9A%D1%80%D0%B5%D1%81%D1%82%D1%8C%D1%8F%D0%BD%D1%81%D0%BA%D0%B0%D1%8F%2C%2044%2F1',
};

export type ProductTypeId =
  | 'business_cards'
  | 'flyers'
  | 'booklets'
  | 'catalogs'
  | 'stickers'
  | 'labels'
  | 'packaging'
  | 'merch'
  | 'wide_format'
  | 'custom';

export type FormatId = 'A6' | 'A5' | 'A4' | 'A3' | 'custom';
export type PrintSidesId = 'single' | 'double';
export type ColorModeId = 'bw' | '4+0' | '4+4';
export type MaterialId = 'coated' | 'designer' | 'kraft' | 'adhesive' | 'cardboard' | 'plastic';
export type LaminationId = 'none' | 'gloss' | 'matte' | 'soft_touch';
export type DesignOptionId = 'client_ready' | 'needs_edits' | 'from_scratch';
export type UrgencyId = 'standard' | 'urgent';
export type DeliveryId = 'pickup' | 'volgograd' | 'russia';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  spec: string;
  iconName:
    | 'Printer'
    | 'Layers'
    | 'Maximize2'
    | 'Package'
    | 'Tag'
    | 'BookOpen'
    | 'ShoppingBag'
    | 'PenTool'
    | 'Sparkles';
  calculatorProduct: ProductTypeId;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital',
    number: '01',
    title: 'Цифровая печать',
    description: 'Оперативные тиражи от 10 экземпляров на калиброванных промышленных машинах с точной цветопередачей.',
    spec: 'От 2 часов · До SRA3 · Плотность 80–350 г/м²',
    iconName: 'Printer',
    calculatorProduct: 'flyers',
  },
  {
    id: 'offset',
    number: '02',
    title: 'Офсетная печать',
    description: 'Средние и крупные тиражи с минимальной себестоимостью за экземпляр, печать пантонами и ровные плашки.',
    spec: 'От 500 шт · CMYK + Pantone · Выгода до 65%',
    iconName: 'Layers',
    calculatorProduct: 'catalogs',
    featured: true,
  },
  {
    id: 'wide-format',
    number: '03',
    title: 'Широкоформатная печать',
    description: 'Баннеры, интерьерные постеры, плёнки на витрины, пресс-воллы, навигация и выставочные стенды.',
    spec: 'Ширина до 3,2 м · Интерьер и улица · 1440 dpi',
    iconName: 'Maximize2',
    calculatorProduct: 'wide_format',
  },
  {
    id: 'packaging',
    number: '04',
    title: 'Упаковка и коробки',
    description: 'Конструирование кроя, высечка, склейка, ложементы, обечайки и подарочные коробки из картона и кашировки.',
    spec: 'Собственный раскрой · Картон до 500 г/м²',
    iconName: 'Package',
    calculatorProduct: 'packaging',
    featured: true,
  },
  {
    id: 'tags-labels',
    number: '05',
    title: 'Бирки, этикетки, наклейки',
    description: 'Навесные бирки для одежды с люверсами и тиснением, рулонные этикетки и фигурные стикерпаки с плоттерной резкой.',
    spec: 'Контурная резка · Тиснение · Хлопок и винил',
    iconName: 'Tag',
    calculatorProduct: 'labels',
  },
  {
    id: 'polygraphy',
    number: '06',
    title: 'Полиграфия: визитки, листовки, каталоги, буклеты',
    description: 'Полный набор деловой и рекламной полиграфии с биговкой, фальцовкой, КБС, скобой и пружинным переплётом.',
    spec: 'Визитки · Евробуклеты · Брошюры · Меню',
    iconName: 'BookOpen',
    calculatorProduct: 'business_cards',
  },
  {
    id: 'merch',
    number: '07',
    title: 'Мерч и брендированная продукция',
    description: 'Шоперы, блокноты с тиснением, бейджи на лентах, папки, ручки и велком-паки для конференций и компаний.',
    spec: 'Шелкография · УФ-печать · DTF · Сборка наборов',
    iconName: 'ShoppingBag',
    calculatorProduct: 'merch',
  },
  {
    id: 'design',
    number: '08',
    title: 'Дизайн и предпечатная подготовка',
    description: 'Разрабатываем макеты с нуля, проверяем вылеты, шрифты и цветовые профили CMYK, готовим сложные штампы вырубки.',
    spec: 'Проверка макета за 30 мин · Вёрстка и препресс',
    iconName: 'PenTool',
    calculatorProduct: 'custom',
  },
  {
    id: 'nonstandard',
    number: '09',
    title: 'Нестандартные печатные изделия',
    description: 'Свадебные и корпоративные газеты, фирменные пазлы с вырубкой, адвент-календари, настольные игры и подарочные сеты.',
    spec: 'От идеи и прототипа до готового тиража',
    iconName: 'Sparkles',
    calculatorProduct: 'custom',
  },
];

export interface SelectOption<T extends string> {
  id: T;
  label: string;
  hint?: string;
}

export const PRODUCT_TYPES: Array<SelectOption<ProductTypeId> & { baseUnitPrice: number; baseDays: number; defaultFormat: FormatId; defaultMaterial: MaterialId }> = [
  { id: 'business_cards', label: 'Визитки', baseUnitPrice: 12, baseDays: 1, defaultFormat: 'A6', defaultMaterial: 'coated' },
  { id: 'flyers', label: 'Листовки', baseUnitPrice: 18, baseDays: 1, defaultFormat: 'A5', defaultMaterial: 'coated' },
  { id: 'booklets', label: 'Буклеты', baseUnitPrice: 36, baseDays: 2, defaultFormat: 'A4', defaultMaterial: 'coated' },
  { id: 'catalogs', label: 'Каталоги', baseUnitPrice: 240, baseDays: 4, defaultFormat: 'A4', defaultMaterial: 'coated' },
  { id: 'stickers', label: 'Наклейки', baseUnitPrice: 22, baseDays: 2, defaultFormat: 'A6', defaultMaterial: 'adhesive' },
  { id: 'labels', label: 'Этикетки и бирки', baseUnitPrice: 24, baseDays: 2, defaultFormat: 'A6', defaultMaterial: 'cardboard' },
  { id: 'packaging', label: 'Упаковка и коробки', baseUnitPrice: 145, baseDays: 5, defaultFormat: 'A4', defaultMaterial: 'cardboard' },
  { id: 'merch', label: 'Мерч', baseUnitPrice: 480, baseDays: 5, defaultFormat: 'A4', defaultMaterial: 'designer' },
  { id: 'wide_format', label: 'Широкоформатная печать', baseUnitPrice: 690, baseDays: 2, defaultFormat: 'A3', defaultMaterial: 'plastic' },
  { id: 'custom', label: 'Другой заказ', baseUnitPrice: 130, baseDays: 4, defaultFormat: 'A4', defaultMaterial: 'designer' },
];

export const FORMAT_OPTIONS: Array<SelectOption<FormatId> & { areaMultiplier: number; dims: string }> = [
  { id: 'A6', label: 'A6', dims: '105 × 148 мм', areaMultiplier: 0.72 },
  { id: 'A5', label: 'A5', dims: '148 × 210 мм', areaMultiplier: 1.0 },
  { id: 'A4', label: 'A4', dims: '210 × 297 мм', areaMultiplier: 1.48 },
  { id: 'A3', label: 'A3', dims: '297 × 420 мм', areaMultiplier: 2.15 },
  { id: 'custom', label: 'Свой размер', dims: 'Указать в мм', areaMultiplier: 1.35 },
];

export const QUANTITY_PRESETS = [50, 100, 250, 500, 1000, 5000] as const;

export const PRINT_SIDES_OPTIONS: SelectOption<PrintSidesId>[] = [
  { id: 'single', label: 'Односторонняя' },
  { id: 'double', label: 'Двусторонняя' },
];

export const COLOR_MODE_OPTIONS: Array<SelectOption<ColorModeId> & { multiplier: number }> = [
  { id: 'bw', label: 'Чёрно-белая', hint: '1+0 / 1+1', multiplier: 0.68 },
  { id: '4+0', label: '4+0 (цвет 1 сторона)', hint: 'Полноцвет CMYK', multiplier: 1.0 },
  { id: '4+4', label: '4+4 (цвет 2 стороны)', hint: 'Полноцвет с двух сторон', multiplier: 1.42 },
];

export const MATERIAL_OPTIONS: Array<SelectOption<MaterialId> & { multiplier: number; densities: Array<{ id: string; label: string; multiplier: number }> }> = [
  {
    id: 'coated',
    label: 'Мелованная бумага',
    multiplier: 1.0,
    densities: [
      { id: '130', label: '130 г/м² (стандарт)', multiplier: 0.92 },
      { id: '170', label: '170 г/м² (плотная)', multiplier: 1.0 },
      { id: '250', label: '250 г/м² (открыточная)', multiplier: 1.16 },
      { id: '300', label: '300 г/м² (визиточная)', multiplier: 1.28 },
    ],
  },
  {
    id: 'designer',
    label: 'Дизайнерская бумага',
    multiplier: 1.65,
    densities: [
      { id: '240', label: '240 г/м² (хлопок / лён)', multiplier: 1.0 },
      { id: '300', label: '300 г/м² (Touch Cover / Colorplan)', multiplier: 1.18 },
      { id: '350', label: '350 г/м² (экстра-плотная)', multiplier: 1.35 },
    ],
  },
  {
    id: 'kraft',
    label: 'Крафт',
    multiplier: 1.2,
    densities: [
      { id: '120', label: '120 г/м² (упаковочный)', multiplier: 0.95 },
      { id: '250', label: '250 г/м² (плотный крафт)', multiplier: 1.08 },
      { id: '300', label: '300 г/м² (крафт-картон)', multiplier: 1.24 },
    ],
  },
  {
    id: 'adhesive',
    label: 'Самоклейка',
    multiplier: 1.32,
    densities: [
      { id: 'paper_80', label: 'Бумажная 80 г/м²', multiplier: 0.95 },
      { id: 'vinyl_100', label: 'Виниловая плёнка 100 мкм', multiplier: 1.18 },
      { id: 'clear_100', label: 'Прозрачная плёнка 100 мкм', multiplier: 1.28 },
    ],
  },
  {
    id: 'cardboard',
    label: 'Картон',
    multiplier: 1.4,
    densities: [
      { id: '270', label: '270 г/м² (упаковочный)', multiplier: 1.0 },
      { id: '350', label: '350 г/м² (плотный)', multiplier: 1.18 },
      { id: 'micro', label: 'Микрогофрокартон 1,5 мм', multiplier: 1.48 },
    ],
  },
  {
    id: 'plastic',
    label: 'Пластик / ПВХ',
    multiplier: 1.85,
    densities: [
      { id: '03mm', label: 'Пластик 0,3 мм (гибкий)', multiplier: 1.0 },
      { id: '07mm', label: 'Пластик 0,7 мм (карточный)', multiplier: 1.24 },
      { id: '3mm', label: 'ПВХ 3 мм (стенды и таблички)', multiplier: 1.6 },
    ],
  },
];

export const LAMINATION_OPTIONS: Array<SelectOption<LaminationId> & { perUnitAdd: number; percentAdd: number }> = [
  { id: 'none', label: 'Без ламинации', perUnitAdd: 0, percentAdd: 0 },
  { id: 'gloss', label: 'Глянцевая', perUnitAdd: 2.5, percentAdd: 0.1 },
  { id: 'matte', label: 'Матовая', perUnitAdd: 3.5, percentAdd: 0.14 },
  { id: 'soft_touch', label: 'Soft-touch (бархатная)', perUnitAdd: 6.5, percentAdd: 0.24 },
];

export const DESIGN_OPTIONS: Array<SelectOption<DesignOptionId> & { flatCost: number; extraDays: number }> = [
  { id: 'client_ready', label: 'Макет клиента', hint: 'Бесплатная техпроверка', flatCost: 0, extraDays: 0 },
  { id: 'needs_edits', label: 'Нужна доработка', hint: 'Правки, вылеты, перевод в CMYK', flatCost: 1200, extraDays: 1 },
  { id: 'from_scratch', label: 'Дизайн с нуля', hint: 'Разработка концепции и вёрстка', flatCost: 3900, extraDays: 2 },
];

export const URGENCY_OPTIONS: Array<SelectOption<UrgencyId> & { multiplier: number }> = [
  { id: 'standard', label: 'Стандартная', hint: 'По графику цеха', multiplier: 1.0 },
  { id: 'urgent', label: 'Срочная (+35%)', hint: 'Приоритет в производстве', multiplier: 1.35 },
];

export const DELIVERY_OPTIONS: Array<SelectOption<DeliveryId> & { flatCost: number; hint: string }> = [
  { id: 'pickup', label: 'Самовывоз', hint: 'ул. Рабоче-Крестьянская, 44/1 (0 ₽)', flatCost: 0 },
  { id: 'volgograd', label: 'Доставка по Волгограду', hint: 'Курьером до двери (+450 ₽)', flatCost: 450 },
  { id: 'russia', label: 'Отправка в другой город', hint: 'СДЭК / Деловые линии (упаковка +600 ₽)', flatCost: 600 },
];

export interface CalculatorState {
  product: ProductTypeId;
  format: FormatId;
  customWidthMm: number;
  customHeightMm: number;
  quantity: number;
  sides: PrintSidesId;
  colorMode: ColorModeId;
  material: MaterialId;
  densityId: string;
  lamination: LaminationId;
  design: DesignOptionId;
  urgency: UrgencyId;
  delivery: DeliveryId;
}

export interface CalculatorResult {
  totalPrice: number;
  unitPrice: number;
  productionCost: number;
  designCost: number;
  deliveryCost: number;
  volumeDiscountPercent: number;
  turnaroundText: string;
  summaryText: string;
}

export function getVolumeFactor(quantity: number): number {
  const q = Math.max(1, quantity);
  if (q <= 50) return 1.0;
  if (q <= 100) return 0.78;
  if (q <= 250) return 0.58;
  if (q <= 500) return 0.44;
  if (q <= 1000) return 0.34;
  if (q <= 2500) return 0.27;
  if (q <= 5000) return 0.22;
  return 0.18;
}

export function calculatePrintOrder(state: CalculatorState): CalculatorResult {
  const product = PRODUCT_TYPES.find((p) => p.id === state.product) ?? PRODUCT_TYPES[0];
  const format = FORMAT_OPTIONS.find((f) => f.id === state.format) ?? FORMAT_OPTIONS[1];
  const color = COLOR_MODE_OPTIONS.find((c) => c.id === state.colorMode) ?? COLOR_MODE_OPTIONS[1];
  const material = MATERIAL_OPTIONS.find((m) => m.id === state.material) ?? MATERIAL_OPTIONS[0];
  const density = material.densities.find((d) => d.id === state.densityId) ?? material.densities[0];
  const lamination = LAMINATION_OPTIONS.find((l) => l.id === state.lamination) ?? LAMINATION_OPTIONS[0];
  const design = DESIGN_OPTIONS.find((d) => d.id === state.design) ?? DESIGN_OPTIONS[0];
  const urgency = URGENCY_OPTIONS.find((u) => u.id === state.urgency) ?? URGENCY_OPTIONS[0];
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === state.delivery) ?? DELIVERY_OPTIONS[0];

  const qty = Math.max(1, Math.min(100000, Math.round(state.quantity || 1)));
  const volumeFactor = getVolumeFactor(qty);

  // Area multiplier for custom format based on A5 baseline (148 x 210 = 31,080 mm²)
  let formatMult = format.areaMultiplier;
  if (state.format === 'custom') {
    const w = Math.max(30, Math.min(3000, state.customWidthMm || 200));
    const h = Math.max(30, Math.min(3000, state.customHeightMm || 200));
    const ratio = (w * h) / 31080;
    formatMult = Math.max(0.55, Math.min(9.5, Math.pow(ratio, 0.62)));
  }

  // Sides surcharge (avoid double-counting when 4+4 is already selected)
  const sidesMult = state.sides === 'double' && state.colorMode !== '4+4' ? 1.32 : 1.0;

  const rawUnit =
    product.baseUnitPrice *
    formatMult *
    material.multiplier *
    density.multiplier *
    color.multiplier *
    sidesMult *
    volumeFactor;

  const unitWithLamination = rawUnit * (1 + lamination.percentAdd) + lamination.perUnitAdd * volumeFactor;

  // Minimum setup cost for print production so tiny runs remain realistic
  const setupFloor = product.id === 'packaging' || product.id === 'merch' ? 2800 : 950;
  const baseProduction = Math.max(setupFloor, Math.round(unitWithLamination * qty));
  const productionCost = Math.round(baseProduction * urgency.multiplier);
  const designCost = design.flatCost;
  const deliveryCost = delivery.flatCost;
  const totalPrice = productionCost + designCost + deliveryCost;
  const unitPrice = totalPrice / qty;

  // Turnaround estimation
  let minDays = product.baseDays + design.extraDays;
  if (qty >= 1000) minDays += 1;
  if (qty >= 5000) minDays += 1;
  if (lamination.id === 'soft_touch') minDays += 1;

  let turnaroundText: string;
  if (state.urgency === 'urgent') {
    const fastDays = Math.max(1, Math.ceil(minDays * 0.5));
    turnaroundText = fastDays === 1 ? 'от 24 часов (срочный запуск)' : `1–${fastDays} раб. дня (срочно)`;
  } else {
    turnaroundText = minDays === 1 ? '1–2 рабочих дня' : `${minDays}–${minDays + 2} рабочих дня`;
  }

  const formatLabel =
    state.format === 'custom'
      ? `${state.customWidthMm} × ${state.customHeightMm} мм`
      : `${format.label} (${format.dims})`;

  const summaryLines = [
    `Продукция: ${product.label}`,
    `Формат: ${formatLabel}`,
    `Тираж: ${qty.toLocaleString('ru-RU')} шт.`,
    `Печать: ${state.sides === 'double' ? 'двусторонняя' : 'односторонняя'}, ${color.label}`,
    `Материал: ${material.label}, ${density.label}`,
    `Ламинация: ${lamination.label}`,
    `Дизайн: ${design.label}`,
    `Срочность: ${urgency.label}`,
    `Доставка: ${delivery.label}`,
    `Ориентир: ${totalPrice.toLocaleString('ru-RU')} ₽ (${unitPrice < 10 ? unitPrice.toFixed(2) : Math.round(unitPrice).toLocaleString('ru-RU')} ₽/шт), срок: ${turnaroundText}`,
  ];

  return {
    totalPrice,
    unitPrice,
    productionCost,
    designCost,
    deliveryCost,
    volumeDiscountPercent: Math.round((1 - volumeFactor) * 100),
    turnaroundText,
    summaryText: summaryLines.join('\n'),
  };
}

export type PortfolioTag = 'упаковка' | 'мерч' | 'полиграфия' | 'нестандартный заказ';

export interface PortfolioWork {
  id: string;
  title: string;
  description: string;
  tag: PortfolioTag;
  specs: string;
  image?: string;
  specimenType?: 'newspaper' | 'puzzle' | 'wideformat';
  calculatorProduct: ProductTypeId;
}

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'brand-packaging',
    title: 'Упаковка для бренда',
    description: 'Серия кашированных и крафт-коробок со слепым тиснением логотипа и брендированной бумагой тишью в фирменном лаймовом цвете.',
    tag: 'упаковка',
    specs: 'Картон 350 г/м² · Вырубка · Тиснение',
    image: `${import.meta.env.BASE_URL}src/assets/images/work_brand_packaging_1795852543321.jpg`,
    calculatorProduct: 'packaging',
  },
  {
    id: 'clothing-tags',
    title: 'Бирки для одежды',
    description: 'Навесные бирки на хлопковом и крафт-картоне 600 г/м² с конгревным тиснением, матовыми чёрными люверсами и вощёным шнуром.',
    tag: 'полиграфия',
    specs: 'Хлопок и крафт · Конгрев · Люверсы',
    image: `${import.meta.env.BASE_URL}src/assets/images/work_clothing_tags_1795852544658.jpg`,
    calculatorProduct: 'labels',
  },
  {
    id: 'wedding-newspaper',
    title: 'Свадебная газета',
    description: 'Многополосное издание формата A3 с историей пары, программой вечера и чёрно-белой редакционной вёрсткой на тактильной офсетной бумаге.',
    tag: 'нестандартный заказ',
    specs: 'Формат A3 · 8 полос · Офсетная бумага 90 г/м²',
    specimenType: 'newspaper',
    calculatorProduct: 'custom',
  },
  {
    id: 'custom-puzzle',
    title: 'Фирменный пазл',
    description: 'Подарочный пазл на 120 элементов с индивидуальным штампом вырубки, матовой ламинацией и коробкой в едином стиле бренда.',
    tag: 'нестандартный заказ',
    specs: 'Переплётный картон 2 мм · Фигурный штамп',
    specimenType: 'puzzle',
    calculatorProduct: 'custom',
  },
  {
    id: 'product-catalog',
    title: 'Каталог продукции',
    description: 'Имиджевый каталог мебельного бренда на 64 полосы с точной цветопробой, швейно-клеевым переплётом и матовой мелованной бумагой.',
    tag: 'полиграфия',
    specs: '64 полосы · Меловка 170 г/м² · КБС',
    image: `${import.meta.env.BASE_URL}src/assets/images/work_product_catalog_1795852546077.jpg`,
    calculatorProduct: 'catalogs',
  },
  {
    id: 'stickers-roll',
    title: 'Наклейки и стикерпаки',
    description: 'Влагостойкие виниловые стикеры с контурной плоттерной резкой и рулонные матовые этикетки для крафтовой обжарки кофе.',
    tag: 'полиграфия',
    specs: 'Винил 100 мкм · Контурная резка · Рулон',
    image: `${import.meta.env.BASE_URL}src/assets/images/work_stickers_labels_1795852546691.jpg`,
    calculatorProduct: 'stickers',
  },
  {
    id: 'event-merch',
    title: 'Мерч для мероприятия',
    description: 'Комплект участника бизнес-форума: блокнот с ламинацией soft-touch, плотный хлопковый шопер, бейдж на тканевой ленте и папка.',
    tag: 'мерч',
    specs: 'Тираж 300 комплектов · Сборка за 4 дня',
    image: `${import.meta.env.BASE_URL}src/assets/images/work_event_merch_1795852548276.jpg`,
    calculatorProduct: 'merch',
  },
  {
    id: 'wide-format-ad',
    title: 'Широкоформатная реклама',
    description: 'Интерьерные световые постеры, оформление витрин перфорированной плёнкой и мобильный пресс-волл 3 × 2,4 м для открытия шоурума.',
    tag: 'мерч',
    specs: '1440 dpi · Плёнка Oracal · Монтаж под ключ',
    specimenType: 'wideformat',
    calculatorProduct: 'wide_format',
  },
];

export const ADVANTAGES = [
  {
    number: '01',
    title: 'Собственное производство в Волгограде',
    description: 'Печатный, резальный, вырубной и постпечатный цех на одной площадке — вы работаете напрямую с производством без наценок посредников.',
    metric: '100% свой парк машин',
  },
  {
    number: '02',
    title: 'Дизайн и предпечатная подготовка',
    description: 'Штатные дизайнеры и технологи проверяют вылеты, оверпринты и шрифты за 30 минут, либо собирают макет с нуля под конкретный материал.',
    metric: 'Препресс за 30 мин',
  },
  {
    number: '03',
    title: 'Нестандартные проекты и конструкции',
    description: 'Берёмся за задачи, от которых отказываются потоковые типографии: свадебные газеты, пазлы, кашированные коробки и малые тиражи упаковки.',
    metric: 'От 1 прототипа',
  },
  {
    number: '04',
    title: 'Контроль качества на каждом этапе',
    description: 'Делаем сигнальный оттиск и цветопробу перед запуском тиража, проверяем совмещение реза, биговку и упаковку готовой партии.',
    metric: '3 ступени проверки',
  },
  {
    number: '05',
    title: 'Бизнес, мероприятия и частные заказы',
    description: 'Работаем по договору с НДС/УСН для компаний, закрываем горящие сроки для ивент-агентств и помогаем частным клиентам с тиражом от 50 штук.',
    metric: 'ЭДО и любые тиражи',
  },
];

export interface ProcessStage {
  step: string;
  shortTitle: string;
  title: string;
  description: string;
  duration: string;
  clientInput: string;
  deliverable: string;
  checkpoints: string[];
  ctaLabel: string;
  ctaType: 'lead' | 'calculator';
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    shortTitle: 'Заявка',
    title: 'Заявка и обсуждение задачи',
    description: 'Уточняем формат, тираж, сферу применения и бюджет — подбираем материал под реальную задачу, а не самый дорогой вариант.',
    duration: '15–30 минут',
    clientInput: 'Описание изделия, примерный тираж, референс или желаемый срок готовности',
    deliverable: 'Подбор оптимальной бумаги, способа печати (цифра / офсет) и вариантов отделки',
    checkpoints: [
      'Определяем нагрузку и условия использования изделия',
      'Подбираем бумагу из 60+ позиций со склада в Волгограде',
      'Проверяем, как сэкономить на формате раскладки листа',
    ],
    ctaLabel: 'Обсудить задачу с менеджером',
    ctaType: 'lead',
  },
  {
    step: '02',
    shortTitle: 'Расчёт',
    title: 'Расчёт стоимости и сроков',
    description: 'Фиксируем точную смету и дату готовности до старта работ. Предлагаем 2–3 варианта по плотности бумаги и отделке.',
    duration: 'до 30 минут',
    clientInput: 'Подтверждение подходящего варианта сметы и способа оплаты (карта / счёт)',
    deliverable: 'Зафиксированная смета без скрытых доплат и точная дата выдачи тиража',
    checkpoints: [
      'Считаем 2–3 альтернативы по плотности и ламинации',
      'Закладываем резерв времени на послепечатную обработку',
      'Выставляем счёт с закрывающими документами или ЭДО',
    ],
    ctaLabel: 'Открыть онлайн-калькулятор',
    ctaType: 'calculator',
  },
  {
    step: '03',
    shortTitle: 'Макет',
    title: 'Дизайн или приём макета',
    description: 'Принимаем готовые файлы (PDF, AI, CDR, TIFF) или разрабатываем дизайн-макет с нуля с учётом конструктива вырубки и сгибов.',
    duration: 'от 2 часов до 2 дней',
    clientInput: 'Готовый файл макета либо логотип, тексты и пожелания по стилю',
    deliverable: 'Утверждённый макет и раскрой штампа (для упаковки, бирок и пазлов)',
    checkpoints: [
      'Строим контур вырубки и линии биговки под толщину картона',
      'Адаптируем вёрстку под реальный формат без искажений',
      'Отправляем превью на согласование перед запуском в препресс',
    ],
    ctaLabel: 'Отправить макет на проверку',
    ctaType: 'lead',
  },
  {
    step: '04',
    shortTitle: 'Препресс',
    title: 'Предпечатная подготовка',
    description: 'Проводим технический препресс: проверяем CMYK-профили, разрешение 300 dpi, вылеты под обрез и согласуем цветопробу.',
    duration: '30–60 минут',
    clientInput: 'Согласование цветопробы или сигнального оттиска (при сложных цветах)',
    deliverable: 'Проверенный производственный файл, полностью готовый к печати без брака',
    checkpoints: [
      'Контроль вылетов под обрез (2–3 мм) и безопасных полей',
      'Проверка CMYK-профилей, составного чёрного и оверпринтов',
      'Перевод шрифтов в кривые и проверка чёткости мелких деталей',
    ],
    ctaLabel: 'Проверить макет бесплатно',
    ctaType: 'lead',
  },
  {
    step: '05',
    shortTitle: 'Цех',
    title: 'Печать и послепечатная обработка',
    description: 'Запускаем тираж в цех, выполняем ламинацию soft-touch, тиснение, контурную резку, биговку, склейку или сборку наборов.',
    duration: '1–5 рабочих дней',
    clientInput: 'Ничего не требуется — менеджер держит вас в курсе готовности тиража',
    deliverable: 'Отпечатанный, вырубленный и обработанный тираж, готовый к финальной приёмке',
    checkpoints: [
      'Контроль приводки CMYK и плотности плашек по контрольной шкале',
      'Точная плоттерная резка, тиснение фольгой, люверсы или КБС',
      'Сборка комплектов мерча и вложений в коробки по ТЗ',
    ],
    ctaLabel: 'Забронировать дату в цехе',
    ctaType: 'lead',
  },
  {
    step: '06',
    shortTitle: 'Выдача',
    title: 'Контроль качества и выдача заказа',
    description: 'Отбраковываем малейшие дефекты, плотно упаковываем тираж. Выдача на Рабоче-Крестьянской, 44/1 или доставка курьером и СДЭК.',
    duration: 'в день готовности',
    clientInput: 'Выбор удобного способа получения: самовывоз, курьер или отправка ТК',
    deliverable: 'Проверенный тираж в защитной упаковке с закрывающими документами',
    checkpoints: [
      'Выборочная и полная отбраковка по цвету, резу и геометрии',
      'Упаковка в термоплёнку и гофрокороба с защитой углов',
      'Самовывоз в центре Волгограда, курьер или СДЭК по всей РФ',
    ],
    ctaLabel: 'Рассчитать заказ с доставкой',
    ctaType: 'calculator',
  },
];

export const TESTIMONIALS = [
  {
    id: 'cafe',
    name: 'Дмитрий Соколов',
    role: 'Владелец спешелти-кофейни «Зерно и Пар»',
    city: 'Волгоград',
    orderType: 'Упаковка и рулонные этикетки',
    quote: 'Перешли в «ЛИСТ» после того, как прежний подрядчик дважды сорвал оттенки на крафт-пачках. Здесь технолог сразу сделал цветопробу на реальной самоклейке, а тираж из 3 000 этикеток и обечаек для стаканов привезли за три дня точно в цвет нашего брендбука.',
  },
  {
    id: 'event',
    name: 'Елена Морозова',
    role: 'Руководитель ивент-агентства «Контур»',
    city: 'Волгоград',
    orderType: 'Мерч и печать для форума на 350 гостей',
    quote: 'За 5 дней до конференции клиент обновил программу и список спикеров. «ЛИСТ» оперативно переверстал буклеты, напечатал 350 велком-паков с блокнотами, бейджами и пресс-волл 3 × 2,4 метра. Всё приехало на площадку накануне вечером, расфасованным по коробкам.',
  },
  {
    id: 'apparel',
    name: 'Алина Кравцова',
    role: 'Основательница бренда одежды SEVERA',
    city: 'Волгоград / доставка по РФ',
    orderType: 'Бирки с конгревом и подарочные коробки',
    quote: 'Искали производство, где сделают бирки на плотном хлопковом картоне 600 г/м² с чёрными люверсами без миллионных тиражей. Ребята помогли доработать штамп под слепое тиснение и сделали тестовый образец коробки перед запуском партии. Покупатели постоянно отмечают упаковку в сторис.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Можно ли заказать печать по своему макету?',
    answer: 'Да, принимаем готовые макеты в PDF, AI, EPS, CDR, PSD и TIFF (цветовая модель CMYK, разрешение 300 dpi, вылеты под обрез по 2–3 мм). Перед запуском в печать наш технолог бесплатно проверит файл и сообщит, если нужны правки.',
  },
  {
    question: 'Делаете ли вы дизайн с нуля?',
    answer: 'Да, в штате работают графические дизайнеры и конструкторы упаковки. Можем разработать макет визиток, каталога, этикеток, свадебной газеты или спроектировать крой коробки с нуля по вашему техническому заданию и референсам.',
  },
  {
    question: 'Какой минимальный тираж?',
    answer: 'На цифровой и широкоформатной печати работаем от 1 экземпляра (например, баннер, прототип коробки или тестовый экземпляр каталога). Для визиток, наклеек и бирок экономически оптимальный старт — от 50 штук, для офсетной печати — от 500 штук.',
  },
  {
    question: 'Сколько занимает изготовление?',
    answer: 'Стандартную цифровую полиграфию (визитки, листовки, наклейки) печатаем за 1–2 рабочих дня. Каталоги, бирки со сложной отделкой и мерч занимают 3–5 рабочих дней. Конструктивную упаковку с вырубкой изготавливаем за 5–7 рабочих дней.',
  },
  {
    question: 'Можно ли заказать срочную печать?',
    answer: 'Да, у нас есть приоритетный запуск в цех. Простые тиражи при готовом макете можем отпечатать день в день (от 2–4 часов), сложные заказы — с сокращением срока вдвое. Стоимость срочного производства рассчитывается с коэффициентом +35%.',
  },
  {
    question: 'Работаете ли с нестандартными форматами?',
    answer: 'Да, это одна из наших ключевых специализаций. Печатаем и вырубаем изделия любых геометрий: свадебные газеты A3, фигурные пазлы, коробки по индивидуальным размерам, бирки со скруглением и высечкой, пригласительные на кальке и дизайнерском хлопке.',
  },
  {
    question: 'Есть ли доставка?',
    answer: 'Готовый заказ можно забрать самостоятельно из цеха по адресу Волгоград, ул. Рабоче-Крестьянская, 44/1. Также доставляем курьером по всем районам Волгограда и Волжского, а в другие города России отправляем транспортными компаниями СДЭК и «Деловые линии».',
  },
];
