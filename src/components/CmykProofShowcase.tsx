import { useState } from 'react';
import { SlidersHorizontal, RotateCcw, Eye, EyeOff, Crosshair } from 'lucide-react';

interface SwatchPreset {
  id: string;
  name: string;
  note: string;
  c: number;
  m: number;
  y: number;
  k: number;
  hexPreview: string;
}

const SWATCH_PRESETS: SwatchPreset[] = [
  {
    id: 'lime',
    name: 'Фирменный лайм ЛИСТ',
    note: 'Яркая акцентная плашка для упаковки и бирок',
    c: 38,
    m: 0,
    y: 92,
    k: 0,
    hexPreview: '#A3E635',
  },
  {
    id: 'cobalt',
    name: 'Типографский кобальт',
    note: 'Чистый глубокий синий для каталогов и корпоративных папок',
    c: 94,
    m: 62,
    y: 0,
    k: 6,
    hexPreview: '#1D4ED8',
  },
  {
    id: 'coral',
    name: 'Сигнальный коралл',
    note: 'Насыщенный красный для стикерпаков и афиш',
    c: 0,
    m: 88,
    y: 78,
    k: 0,
    hexPreview: '#EF4444',
  },
  {
    id: 'richblack',
    name: 'Глубокий составной чёрный',
    note: 'Рецепт офсетного чёрного без серого оттенка на плашках',
    c: 50,
    m: 40,
    y: 40,
    k: 100,
    hexPreview: '#14171A',
  },
];

interface ChannelState {
  c: boolean;
  m: boolean;
  y: boolean;
  k: boolean;
}

export function CmykProofShowcase() {
  const [channels, setChannels] = useState<ChannelState>({
    c: true,
    m: true,
    y: true,
    k: true,
  });
  const [shiftPx, setShiftPx] = useState<number>(10);
  const [activeSwatch, setActiveSwatch] = useState<SwatchPreset>(SWATCH_PRESETS[0]);
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredChannel, setHoveredChannel] = useState<keyof ChannelState | null>(null);

  const toggleChannel = (key: keyof ChannelState) => {
    setChannels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setChannels({ c: true, m: true, y: true, k: true });
    setShiftPx(0);
    setPointerOffset({ x: 0, y: 0 });
    setHoveredChannel(null);
  };

  const splitPlates = () => {
    setChannels({ c: true, m: true, y: true, k: true });
    setShiftPx(18);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx * 5, y: ny * 5 });
  };

  const effectiveShift = shiftPx;
  const pxToMm = (effectiveShift * 0.08).toFixed(2);
  const isAligned = effectiveShift === 0 && hoveredChannel === null;

  // Per-channel misregistration vectors on hover (authentic offset plate drift)
  const hoverDrift: Record<keyof ChannelState, { x: number; y: number }> = {
    c: hoveredChannel === 'c' ? { x: -14, y: -9 } : hoveredChannel ? { x: 2.5, y: 1.5 } : { x: 0, y: 0 },
    m: hoveredChannel === 'm' ? { x: 14, y: -7 } : hoveredChannel ? { x: -2.5, y: 1.5 } : { x: 0, y: 0 },
    y: hoveredChannel === 'y' ? { x: -6, y: 13 } : hoveredChannel ? { x: 1.5, y: -2.5 } : { x: 0, y: 0 },
    k: hoveredChannel === 'k' ? { x: 10, y: 8 } : hoveredChannel ? { x: -2, y: -1.5 } : { x: 0, y: 0 },
  };

  const getPlateOpacity = (key: keyof ChannelState, baseOpacity: number) => {
    if (!channels[key]) return 0;
    if (!hoveredChannel) return baseOpacity;
    return hoveredChannel === key ? 1 : 0.62;
  };

  // Subtractive CMYK plate coordinates combining alignment slider + cursor parallax + hover misregistration
  const cX = -effectiveShift * 1.1 + pointerOffset.x * (effectiveShift > 0 ? 0.8 : 0.18) + hoverDrift.c.x;
  const cY = -effectiveShift * 0.65 + pointerOffset.y * (effectiveShift > 0 ? 0.6 : 0.18) + hoverDrift.c.y;

  const mX = effectiveShift * 1.05 - pointerOffset.x * (effectiveShift > 0 ? 0.7 : 0.15) + hoverDrift.m.x;
  const mY = -effectiveShift * 0.45 + pointerOffset.y * (effectiveShift > 0 ? 0.7 : 0.15) + hoverDrift.m.y;

  const yX = -effectiveShift * 0.35 + pointerOffset.x * (effectiveShift > 0 ? 0.5 : 0.1) + hoverDrift.y.x;
  const yY = effectiveShift * 0.95 - pointerOffset.y * (effectiveShift > 0 ? 0.6 : 0.1) + hoverDrift.y.y;

  const kX = effectiveShift * 0.35 + hoverDrift.k.x;
  const kY = effectiveShift * 0.35 + hoverDrift.k.y;

  // Compute simulated subtractive RGB from active channels + activeSwatch CMYK percentages
  const cVal = channels.c ? activeSwatch.c / 100 : 0;
  const mVal = channels.m ? activeSwatch.m / 100 : 0;
  const yVal = channels.y ? activeSwatch.y / 100 : 0;
  const kVal = channels.k ? activeSwatch.k / 100 : 0;

  const r = Math.round(255 * (1 - cVal) * (1 - kVal));
  const g = Math.round(255 * (1 - mVal) * (1 - kVal));
  const b = Math.round(255 * (1 - yVal) * (1 - kVal));
  const mixedRgb = `rgb(${r}, ${g}, ${b})`;

  const channelButtons: Array<{
    key: keyof ChannelState;
    code: string;
    label: string;
    inkColor: string;
    percent: number;
  }> = [
    { key: 'c', code: 'C', label: 'Голубой', inkColor: '#00AEEF', percent: activeSwatch.c },
    { key: 'm', code: 'M', label: 'Пурпурный', inkColor: '#EC008C', percent: activeSwatch.m },
    { key: 'y', code: 'Y', label: 'Жёлтый', inkColor: '#EAB308', percent: activeSwatch.y },
    { key: 'k', code: 'K', label: 'Чёрный', inkColor: '#14171A', percent: activeSwatch.k },
  ];

  return (
    <section
      aria-label="Интерактивная цветопроба CMYK"
      className="bg-[#EFEFEA] dark:bg-[#0E1012] border-b border-[#DCDCD4] dark:border-[#24282D] py-14 sm:py-16 lg:py-20 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Interactive Offset Proofing Sheet (Real Subtractive CMYK Multiply Canvas) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
              className="relative flex-1 min-h-[340px] sm:min-h-[390px] bg-[#FAF9F5] text-[#111315] rounded-xl border border-[#D4D3C9] dark:border-[#2C3138] p-5 sm:p-8 flex flex-col justify-between shadow-sm select-none overflow-hidden"
            >
              {/* Top Printer Sheet Bar: Crop Marks + CMYK Density Calibration Strip */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E4DC]">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#525A65]">
                  <Crosshair className="w-3.5 h-3.5 text-[#111315]" aria-hidden="true" />
                  <span>ЛИСТ · ОФСЕТНАЯ ПРОБА 4+0</span>
                </div>

                {/* Interactive densitometer control strip — hover any color to preview offset misregistration */}
                <div className="flex items-center gap-0.5">
                  {[
                    { key: 'c' as const, label: 'Cyan (C)', color: '#00AEEF', opacity: channels.c ? 1 : 0.15 },
                    { key: 'c' as const, label: 'Cyan 55%', color: '#00AEEF', opacity: channels.c ? 0.55 : 0.1 },
                    { key: 'm' as const, label: 'Magenta (M)', color: '#EC008C', opacity: channels.m ? 1 : 0.15 },
                    { key: 'm' as const, label: 'Magenta 55%', color: '#EC008C', opacity: channels.m ? 0.55 : 0.1 },
                    { key: 'y' as const, label: 'Yellow (Y)', color: '#FFF200', opacity: channels.y ? 1 : 0.15 },
                    { key: 'y' as const, label: 'Yellow 55%', color: '#FFF200', opacity: channels.y ? 0.55 : 0.1 },
                    { key: 'k' as const, label: 'Key / Black (K)', color: '#14171A', opacity: channels.k ? 1 : 0.15 },
                    { key: 'k' as const, label: 'Key 50%', color: '#14171A', opacity: channels.k ? 0.5 : 0.1 },
                  ].map((patch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onMouseEnter={() => setHoveredChannel(patch.key)}
                      onMouseLeave={() => setHoveredChannel(null)}
                      onFocus={() => setHoveredChannel(patch.key)}
                      onBlur={() => setHoveredChannel(null)}
                      onClick={() => toggleChannel(patch.key)}
                      aria-label={`Слой ${patch.label}`}
                      title={`Наведите для смещения слоя ${patch.label}`}
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block border border-black/15 transition-transform duration-200 ease-out cursor-pointer ${
                        hoveredChannel === patch.key ? 'scale-125 z-10' : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: patch.color, opacity: patch.opacity }}
                    />
                  ))}
                </div>
              </div>

              {/* Center Interactive 4-Plate Subtractive Registration Stage */}
              <div className="relative my-6 flex-1 flex items-center justify-center">
                {/* Corner registration crop marks */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                  aria-hidden="true"
                >
                  <line x1="0" y1="12" x2="12" y2="12" stroke="#111315" strokeWidth="1" />
                  <line x1="12" y1="0" x2="12" y2="12" stroke="#111315" strokeWidth="1" />
                  <line x1="100%" y1="12" x2="calc(100% - 12px)" y2="12" stroke="#111315" strokeWidth="1" />
                  <line x1="calc(100% - 12px)" y1="0" x2="calc(100% - 12px)" y2="12" stroke="#111315" strokeWidth="1" />
                  <line x1="0" y1="calc(100% - 12px)" x2="12" y2="calc(100% - 12px)" stroke="#111315" strokeWidth="1" />
                  <line x1="12" y1="100%" x2="12" y2="calc(100% - 12px)" stroke="#111315" strokeWidth="1" />
                  <line x1="100%" y1="calc(100% - 12px)" x2="calc(100% - 12px)" y2="calc(100% - 12px)" stroke="#111315" strokeWidth="1" />
                  <line x1="calc(100% - 12px)" y1="100%" x2="calc(100% - 12px)" y2="calc(100% - 12px)" stroke="#111315" strokeWidth="1" />
                </svg>

                <div className="relative w-full max-w-[440px] h-[185px] sm:h-[210px] flex items-center justify-center">
                  {/* CYAN PLATE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                    style={{
                      transform: `translate3d(${cX}px, ${cY}px, 0)`,
                      opacity: getPlateOpacity('c', 0.92),
                      mixBlendMode: 'multiply',
                    }}
                  >
                    <svg viewBox="0 0 420 180" className="w-full h-full" aria-hidden="true">
                      <circle cx="115" cy="90" r="62" fill="#00AEEF" />
                      <text
                        x="212"
                        y="112"
                        fill="#00AEEF"
                        fontSize="68"
                        fontWeight="800"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="-2"
                      >
                        ЛИСТ
                      </text>
                    </svg>
                  </div>

                  {/* MAGENTA PLATE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                    style={{
                      transform: `translate3d(${mX}px, ${mY}px, 0)`,
                      opacity: getPlateOpacity('m', 0.92),
                      mixBlendMode: 'multiply',
                    }}
                  >
                    <svg viewBox="0 0 420 180" className="w-full h-full" aria-hidden="true">
                      <circle cx="155" cy="70" r="52" fill="#EC008C" />
                      <text
                        x="212"
                        y="112"
                        fill="#EC008C"
                        fontSize="68"
                        fontWeight="800"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="-2"
                      >
                        ЛИСТ
                      </text>
                    </svg>
                  </div>

                  {/* YELLOW PLATE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                    style={{
                      transform: `translate3d(${yX}px, ${yY}px, 0)`,
                      opacity: getPlateOpacity('y', 0.96),
                      mixBlendMode: 'multiply',
                    }}
                  >
                    <svg viewBox="0 0 420 180" className="w-full h-full" aria-hidden="true">
                      <circle cx="136" cy="112" r="56" fill="#FFF200" />
                      <text
                        x="212"
                        y="112"
                        fill="#FFF200"
                        fontSize="68"
                        fontWeight="800"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="-2"
                      >
                        ЛИСТ
                      </text>
                    </svg>
                  </div>

                  {/* KEY (BLACK) PLATE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                    style={{
                      transform: `translate3d(${kX}px, ${kY}px, 0)`,
                      opacity: getPlateOpacity('k', 0.94),
                      mixBlendMode: 'multiply',
                    }}
                  >
                    <svg viewBox="0 0 420 180" className="w-full h-full" aria-hidden="true">
                      <rect x="78" y="34" width="110" height="110" fill="none" stroke="#14171A" strokeWidth="2.5" />
                      <text
                        x="212"
                        y="112"
                        fill="#14171A"
                        fontSize="68"
                        fontWeight="800"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="-2"
                      >
                        ЛИСТ
                      </text>
                      <text
                        x="214"
                        y="134"
                        fill="#14171A"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                        letterSpacing="1.6"
                      >
                        ТИПОГРАФИЯ · ВОЛГОГРАД
                      </text>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Bottom Proof Bar: Live Mixed Swatch + Registration Status */}
              <div className="pt-4 border-t border-[#E5E4DC] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-md border border-black/15 shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: mixedRgb }}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#111315]">
                      {activeSwatch.name}
                    </div>
                    <div className="text-[11px] font-mono text-[#525A65] tabular-nums">
                      C:{channels.c ? activeSwatch.c : 0}% · M:{channels.m ? activeSwatch.m : 0}% · Y:{channels.y ? activeSwatch.y : 0}% · K:{channels.k ? activeSwatch.k : 0}%
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] font-mono text-[#525A65]">
                    Совмещение пластин
                  </div>
                  <div
                    className={`text-xs font-mono font-semibold tabular-nums ${
                      isAligned ? 'text-[#3F6212]' : 'text-[#111315]'
                    }`}
                  >
                    {hoveredChannel
                      ? `Сдвиг формы ${hoveredChannel.toUpperCase()} · эффект офсетной приводки`
                      : isAligned
                      ? '0.00 мм · Точная приводка'
                      : `±${pxToMm} мм · Разложение слоёв`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive CMYK Press Control Console */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-[#171A1D] border border-[#DCDCD4] dark:border-[#262B31] rounded-xl p-6 sm:p-7 transition-colors duration-200">
            <div>
              <p className="text-xs font-mono text-[#3F6212] dark:text-[#A3E635] mb-2">
                Интерактивная цветопроба
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111315] dark:text-[#F7F8F9]">
                Посмотрите, как 4 краски CMYK собираются в тираж
              </h2>
              <p className="mt-2.5 text-sm text-[#4B5563] dark:text-[#9BA3AE] leading-relaxed">
                Наведите на любой цвет C, M, Y или K, чтобы увидеть сдвиг отдельной печатной формы, либо нажимайте и двигайте ползунок приводки — так в цехе контролируют совмещение до 0,05 мм.
              </p>

              {/* 4 Individual CMYK Plate Toggles with Hover Misregistration */}
              <div className="mt-6">
                <div className="text-xs font-semibold text-[#272B30] dark:text-[#D4D8DD] mb-2.5">
                  Печатные каналы (наведите для сдвига · нажмите для вкл/выкл)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                  {channelButtons.map((ch) => {
                    const enabled = channels[ch.key];
                    const isHovered = hoveredChannel === ch.key;
                    return (
                      <button
                        key={ch.key}
                        type="button"
                        onClick={() => toggleChannel(ch.key)}
                        onMouseEnter={() => setHoveredChannel(ch.key)}
                        onMouseLeave={() => setHoveredChannel(null)}
                        onFocus={() => setHoveredChannel(ch.key)}
                        onBlur={() => setHoveredChannel(null)}
                        aria-pressed={enabled}
                        className={`group/ch flex items-center justify-between gap-2 px-3 py-2.5 rounded-md border text-left transition-all duration-200 ease-out ${
                          enabled
                            ? isHovered
                              ? 'bg-[#EFEFEA] dark:bg-[#1E2228] border-[#111315] dark:border-[#A3E635] text-[#111315] dark:text-[#F7F8F9]'
                              : 'bg-[#F7F7F4] dark:bg-[#111315] border-[#C9C9BF] dark:border-[#343B44] text-[#111315] dark:text-[#F4F5F6]'
                            : 'bg-[#FAFBF9] dark:bg-[#14171A] border-[#E6E6DE] dark:border-[#22262B] text-[#9CA3AF] dark:text-[#5B636E] opacity-65'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {/* Dual-layer ink chip showing subtle CSS misregistration shift on hover */}
                          <span className="relative w-4 h-4 shrink-0 inline-block" aria-hidden="true">
                            <span
                              className="absolute inset-0 rounded-[2px] border border-black/20 dark:border-white/20 transition-transform duration-200 ease-out group-hover/ch:translate-x-[2.5px] group-hover/ch:translate-y-[2px]"
                              style={{ backgroundColor: ch.inkColor, opacity: 0.35 }}
                            />
                            <span
                              className="absolute inset-0 rounded-[2px] border border-black/20 transition-transform duration-200 ease-out group-hover/ch:-translate-x-[2px] group-hover/ch:-translate-y-[1.5px]"
                              style={{ backgroundColor: ch.inkColor }}
                            />
                          </span>
                          <span className="text-xs font-semibold truncate">
                            {ch.code} · {ch.label}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono tabular-nums shrink-0">
                          <span>{enabled ? `${ch.percent}%` : '0%'}</span>
                          {enabled ? (
                            <Eye className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Registration Alignment Slider */}
              <div className="mt-6 pt-5 border-t border-[#EFEFEA] dark:border-[#24282D]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="cmyk-shift-slider"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#272B30] dark:text-[#D4D8DD]"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#3F6212] dark:text-[#A3E635]" aria-hidden="true" />
                    <span>Сведение красок (приводка)</span>
                  </label>
                  <span className="text-xs font-mono tabular-nums text-[#3F6212] dark:text-[#A3E635]">
                    {isAligned ? '0.00 мм' : `±${pxToMm} мм`}
                  </span>
                </div>

                <input
                  id="cmyk-shift-slider"
                  type="range"
                  min={0}
                  max={22}
                  step={1}
                  value={shiftPx}
                  onChange={(e) => setShiftPx(Number(e.target.value))}
                  className="w-full accent-[#84CC16] cursor-pointer"
                />

                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetAll}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                      isAligned
                        ? 'bg-[#A3E635] text-[#111315]'
                        : 'bg-[#111315] text-[#F4F5F6] dark:bg-[#A3E635] dark:text-[#111315] hover:opacity-90'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Свести в 0,00 мм</span>
                  </button>
                  <button
                    type="button"
                    onClick={splitPlates}
                    className="flex-1 px-3 py-2 text-xs font-medium rounded-md border border-[#D4D4CC] dark:border-[#2E343B] text-[#272B30] dark:text-[#D4D8DD] hover:border-[#111315] dark:hover:border-[#A3E635] transition-colors"
                  >
                    Разложить 4 слоя
                  </button>
                </div>
              </div>
            </div>

            {/* Real Print Color Formula Presets */}
            <div className="mt-6 pt-5 border-t border-[#EFEFEA] dark:border-[#24282D]">
              <div className="text-xs font-semibold text-[#272B30] dark:text-[#D4D8DD] mb-2.5">
                Рецепты красок на оттиске
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SWATCH_PRESETS.map((preset) => {
                  const active = activeSwatch.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActiveSwatch(preset)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        active
                          ? 'bg-[#111315] text-[#F4F5F6] border-[#111315] dark:bg-[#A3E635] dark:text-[#111315] dark:border-[#A3E635] font-semibold'
                          : 'bg-[#FAFBF9] dark:bg-[#111315] text-[#272B30] dark:text-[#D4D8DD] border-[#DCDCD4] dark:border-[#2C3138] hover:border-[#8B94A0]'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: preset.hexPreview }}
                        aria-hidden="true"
                      />
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
