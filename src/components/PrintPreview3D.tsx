import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Rotate3d, RotateCcw, Layers, Pause, Play } from 'lucide-react';
import {
  FORMAT_OPTIONS,
  LAMINATION_OPTIONS,
  MATERIAL_OPTIONS,
  PRODUCT_TYPES,
  type CalculatorState,
} from '../data/printHouseData';

interface PrintPreview3DProps {
  state: CalculatorState;
}

type CameraPreset = 'iso' | 'front' | 'back';
type BrandAccentId = 'lime' | 'cyan' | 'magenta' | 'amber';

const BRAND_ACCENTS: Array<{ id: BrandAccentId; label: string; hex: string }> = [
  { id: 'lime', label: 'Лайм «ЛИСТ»', hex: '#A3E635' },
  { id: 'cyan', label: 'CMYK Циан', hex: '#00AEEF' },
  { id: 'magenta', label: 'CMYK Маджента', hex: '#EC008C' },
  { id: 'amber', label: 'Тёплый янтарь', hex: '#F59E0B' },
];

// Reusable math helpers outside render loop (zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function getStockPalette(material: CalculatorState['material'], accentHex: string) {
  switch (material) {
    case 'kraft':
      return { base: '#C5A276', edge: '#9F7C50', ink: '#1B1610', accent: accentHex, muted: '#5A462F' };
    case 'designer':
      return { base: '#EFECE1', edge: '#D8D2C0', ink: '#14171A', accent: accentHex, muted: '#575B61' };
    case 'cardboard':
      return { base: '#21252B', edge: '#B6976E', ink: '#F4F5F6', accent: accentHex, muted: '#9BA3AE' };
    case 'plastic':
      return { base: '#E9EEF4', edge: '#C7D1DC', ink: '#111315', accent: accentHex, muted: '#4B5563' };
    case 'adhesive':
      return { base: '#FAFAFB', edge: '#E2E5EA', ink: '#111315', accent: accentHex, muted: '#525A65' };
    case 'coated':
    default:
      return { base: '#F7F8FA', edge: '#DDE1E7', ink: '#111315', accent: accentHex, muted: '#525A65' };
  }
}

function getDensityThicknessScale(densityId: string): number {
  switch (densityId) {
    case '120':
    case '130':
    case 'paper_80':
      return 0.72;
    case '170':
    case 'vinyl_100':
    case 'clear_100':
    case '03mm':
      return 0.92;
    case '240':
    case '250':
    case '270':
      return 1.12;
    case '300':
    case '07mm':
      return 1.32;
    case '350':
      return 1.5;
    case 'micro':
    case '3mm':
      return 2.05;
    default:
      return 1.0;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
    grad.addColorStop(0.52, 'rgba(0, 0, 0, 0.18)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createPageEdgeTexture(corrugated: boolean, edgeColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = edgeColor;
    ctx.fillRect(0, 0, 64, 256);
    if (corrugated) {
      // Micro-flute corrugated kraft edge pattern
      ctx.strokeStyle = 'rgba(42, 26, 10, 0.52)';
      ctx.lineWidth = 3;
      for (let y = 0; y < 256; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y + 8);
        ctx.bezierCurveTo(16, y, 32, y + 16, 48, y + 8);
        ctx.bezierCurveTo(56, y + 4, 60, y + 12, 64, y + 8);
        ctx.stroke();
      }
    } else {
      for (let y = 0; y < 256; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? 'rgba(0,0,0,0.13)' : 'rgba(255,255,255,0.42)';
        ctx.fillRect(0, y, 64, 1);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createPaperBumpTexture(material: CalculatorState['material']): THREE.CanvasTexture | null {
  if (material !== 'kraft' && material !== 'designer') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    if (material === 'designer') {
      // Subtle linen / cotton weave bump
      for (let y = 0; y < size; y += 4) {
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(0, y, size, 1);
      }
      for (let x = 0; x < size; x += 4) {
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(x, 0, 1, size);
      }
    } else {
      // Organic kraft fiber noise
      for (let i = 0; i < 650; i++) {
        const x = (i * 53) % size;
        const y = (i * 97) % size;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)';
        ctx.fillRect(x, y, 3, 1);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

function createPrintedSurfaceTexture(
  state: CalculatorState,
  side: 'front' | 'back',
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const palette = getStockPalette(state.material, accentHex);
  const isBw = state.colorMode === 'bw';
  const isPrinted = side === 'front' || state.sides === 'double' || state.colorMode === '4+4';
  const productLabel = PRODUCT_TYPES.find((p) => p.id === state.product)?.label ?? 'Тираж';
  const materialDef = MATERIAL_OPTIONS.find((m) => m.id === state.material);
  const densityDef = materialDef?.densities.find((d) => d.id === state.densityId) ?? materialDef?.densities[0];
  const formatLabel =
    state.format === 'custom'
      ? `${state.customWidthMm}×${state.customHeightMm} мм`
      : state.format;
  const isClearFilm = state.material === 'adhesive' && state.densityId === 'clear_100';

  if (ctx) {
    // Base substrate fill
    ctx.fillStyle = isClearFilm ? '#E8EEF5' : palette.base;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal sheen grid for clear film or natural paper fiber speckles
    if (isClearFilm) {
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2;
      for (let i = -h; i < w + h; i += 28) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h, h);
        ctx.stroke();
      }
    } else if (state.material === 'kraft' || state.material === 'designer') {
      const count = state.material === 'kraft' ? 950 : 520;
      for (let i = 0; i < count; i++) {
        const x = (i * 197) % w;
        const y = (i * 353) % h;
        ctx.fillStyle =
          state.material === 'kraft'
            ? i % 2 === 0
              ? 'rgba(72, 48, 22, 0.1)'
              : 'rgba(255, 240, 215, 0.08)'
            : 'rgba(0, 0, 0, 0.035)';
        ctx.fillRect(x, y, 2, 1);
      }
    }

    if (isPrinted) {
      const accentColor = isBw
        ? state.material === 'cardboard'
          ? '#D4D8DD'
          : '#262A2F'
        : palette.accent;

      // Top CMYK calibration strip (or 4-step grayscale in BW mode)
      const cmykColors = isBw
        ? ['#111315', '#525860', '#9CA3AF', '#D4D8DD']
        : ['#00AEEF', '#EC008C', '#FFF200', '#14171A'];
      cmykColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(42 + i * 30, 38, 24, 12);
      });

      // Right-aligned spec tag
      ctx.fillStyle = palette.muted;
      ctx.font = '600 15px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(isBw ? '1+0 MONO' : state.colorMode.toUpperCase() + ' CMYK', w - 42, 49);
      ctx.textAlign = 'left';

      if (side === 'front') {
        // Architectural accent band
        ctx.fillStyle = accentColor;
        ctx.fillRect(42, 76, w - 84, 134);

        // High-contrast brand mark inside accent band
        const darkTextOnAccent = !isBw || state.material === 'cardboard';
        const isMagenta = !isBw && accentHex.toUpperCase() === '#EC008C';
        ctx.fillStyle = isMagenta ? '#FFFFFF' : darkTextOnAccent ? '#111315' : '#F7F8F9';
        ctx.font = '800 76px Manrope, sans-serif';
        ctx.fillText('ЛИСТ', 66, 168);

        // Decorative mini registration target inside band
        ctx.strokeStyle = isMagenta ? 'rgba(255,255,255,0.65)' : darkTextOnAccent ? 'rgba(17,19,21,0.45)' : 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w - 86, 143, 20, 0, Math.PI * 2);
        ctx.moveTo(w - 114, 143);
        ctx.lineTo(w - 58, 143);
        ctx.moveTo(w - 86, 115);
        ctx.lineTo(w - 86, 171);
        ctx.stroke();

        // Product type & live specs
        ctx.fillStyle = palette.ink;
        ctx.font = '700 30px Manrope, sans-serif';
        ctx.fillText(productLabel.toUpperCase().slice(0, 19), 42, 266);

        ctx.fillStyle = palette.muted;
        ctx.font = '500 19px "IBM Plex Mono", monospace';
        ctx.fillText(`${formatLabel} · ${state.quantity.toLocaleString('ru-RU')} ШТ.`, 42, 308);
        ctx.fillText((densityDef?.label ?? '').slice(0, 30), 42, 338);

        // Lamination readout badge if active
        if (state.lamination !== 'none') {
          const lamName = LAMINATION_OPTIONS.find((l) => l.id === state.lamination)?.label ?? '';
          ctx.fillStyle = isBw ? '#2C3138' : '#14171A';
          ctx.fillRect(42, 358, Math.min(w - 84, 290), 28);
          ctx.fillStyle = isBw ? '#F4F5F6' : accentColor;
          ctx.font = '600 14px "IBM Plex Mono", monospace';
          ctx.fillText(`ЛАМИНАЦИЯ: ${lamName.toUpperCase().slice(0, 20)}`, 54, 377);
        }

        // Editorial divider
        ctx.strokeStyle = palette.muted;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(42, 408);
        ctx.lineTo(w - 42, 408);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.fillStyle = palette.ink;
        ctx.font = '600 17px "IBM Plex Mono", monospace';
        ctx.fillText('ТИПОГРАФИЯ И ДИЗАЙН · ВОЛГОГРАД', 42, 442);
        ctx.fillStyle = palette.muted;
        ctx.font = '400 15px "IBM Plex Mono", monospace';
        ctx.fillText('@list_tipografia · Рабоче-Крестьянская, 44/1', 42, 470);
      } else {
        // Printed reverse side (4+4 or double-sided)
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 6;
        ctx.strokeRect(42, 78, w - 84, h - 134);

        ctx.fillStyle = palette.ink;
        ctx.font = '800 44px Manrope, sans-serif';
        ctx.fillText('ЛИСТ', 72, 154);

        ctx.fillStyle = palette.muted;
        ctx.font = '500 19px "IBM Plex Mono", monospace';
        ctx.fillText('ОБОРОТНАЯ СТОРОНА', 72, 198);
        ctx.fillText(isBw ? 'Ч/Б ДВУСТОРОННЯЯ ПЕЧАТЬ' : 'ПОЛНОЦВЕТ 4+4 CMYK', 72, 228);

        // Minimalist geometric back composition
        ctx.fillStyle = accentColor;
        ctx.fillRect(72, 274, 114, 114);
        ctx.fillStyle = palette.ink;
        ctx.fillRect(204, 274, 212, 12);
        ctx.fillRect(204, 304, 168, 10);
        ctx.fillRect(204, 332, 194, 10);
        ctx.fillRect(204, 360, 134, 10);
      }
    } else {
      // Unprinted reverse substrate (1-sided print)
      ctx.fillStyle = palette.muted;
      ctx.globalAlpha = 0.3;
      ctx.font = '500 18px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ОБОРОТ БЕЗ ПЕЧАТИ (1 СТОРОНА)', w / 2, h / 2 - 6);
      ctx.font = '400 14px "IBM Plex Mono", monospace';
      ctx.fillText(materialDef?.label.toUpperCase() ?? '', w / 2, h / 2 + 22);
      ctx.textAlign = 'left';
      ctx.globalAlpha = 1;
    }

    // Registration crop marks in corners
    ctx.strokeStyle = palette.muted;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    const m = 18;
    const l = 14;
    ctx.beginPath();
    ctx.moveTo(m, m + l); ctx.lineTo(m, m); ctx.lineTo(m + l, m);
    ctx.moveTo(w - m - l, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + l);
    ctx.moveTo(m, h - m - l); ctx.lineTo(m, h - m); ctx.lineTo(m + l, h - m);
    ctx.moveTo(w - m - l, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - l);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function createSurfacePbrMaterial(
  state: CalculatorState,
  accentHex: string,
  map?: THREE.Texture,
  bumpMap?: THREE.Texture | null,
  overrideColor?: string
): THREE.MeshPhysicalMaterial {
  const palette = getStockPalette(state.material, accentHex);
  const isClearFilm = state.material === 'adhesive' && state.densityId === 'clear_100';

  let roughness = 0.56;
  let clearcoat = 0.0;
  let clearcoatRoughness = 0.4;
  let sheen = 0.0;
  let sheenRoughness = 0.6;
  let metalness = 0.02;
  let bumpScale = 0.0;

  if (state.material === 'kraft') {
    roughness = 0.88;
    bumpScale = 0.012;
  } else if (state.material === 'designer') {
    roughness = 0.78;
    bumpScale = 0.008;
  } else if (state.material === 'cardboard') {
    roughness = 0.68;
  } else if (state.material === 'plastic') {
    roughness = 0.22;
    clearcoat = 0.55;
    clearcoatRoughness = 0.14;
  } else if (state.material === 'adhesive') {
    roughness = isClearFilm ? 0.14 : 0.34;
    clearcoat = isClearFilm ? 0.85 : 0.25;
  } else {
    roughness = 0.44;
  }

  // Lamination physical light response
  if (state.lamination === 'gloss') {
    roughness = 0.12;
    clearcoat = 1.0;
    clearcoatRoughness = 0.05;
    bumpScale = 0.0;
  } else if (state.lamination === 'matte') {
    roughness = 0.52;
    clearcoat = 0.24;
    clearcoatRoughness = 0.54;
    bumpScale *= 0.35;
  } else if (state.lamination === 'soft_touch') {
    roughness = 0.74;
    clearcoat = 0.08;
    sheen = 0.92;
    sheenRoughness = 0.58;
    bumpScale = 0.0;
  }

  return new THREE.MeshPhysicalMaterial({
    color: map ? 0xffffff : new THREE.Color(overrideColor ?? palette.base),
    map: map ?? null,
    bumpMap: bumpScale > 0 && bumpMap ? bumpMap : null,
    bumpScale,
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    sheen,
    sheenRoughness,
    sheenColor: new THREE.Color('#EEF2F6'),
    transparent: isClearFilm,
    opacity: isClearFilm ? 0.86 : 1.0,
  });
}

function getFormatAspect(state: CalculatorState): { w: number; h: number; scale: number } {
  if (state.format === 'custom') {
    const wMm = Math.max(30, Math.min(3000, state.customWidthMm || 200));
    const hMm = Math.max(30, Math.min(3000, state.customHeightMm || 200));
    const ratio = Math.max(0.55, Math.min(1.85, wMm / hMm));
    const scale = Math.max(0.82, Math.min(1.18, Math.sqrt((wMm * hMm) / 31080) * 0.92));
    return ratio >= 1
      ? { w: 1.52, h: 1.52 / ratio, scale }
      : { w: 1.52 * ratio, h: 1.52, scale };
  }
  switch (state.format) {
    case 'A6':
      return { w: 1.12, h: 0.82, scale: 0.84 };
    case 'A5':
      return { w: 1.08, h: 1.46, scale: 0.95 };
    case 'A4':
      return { w: 1.22, h: 1.66, scale: 1.04 };
    case 'A3':
      return { w: 1.42, h: 1.84, scale: 1.14 };
    default:
      return { w: 1.22, h: 1.5, scale: 1.0 };
  }
}

function buildProductModel(
  state: CalculatorState,
  accentHex: string,
  maxAnisotropy: number
): THREE.Group {
  const root = new THREE.Group();
  const palette = getStockPalette(state.material, accentHex);
  const densityScale = getDensityThicknessScale(state.densityId);
  const isCorrugated = state.material === 'cardboard' && state.densityId === 'micro';

  const frontTex = createPrintedSurfaceTexture(state, 'front', accentHex, maxAnisotropy);
  const backTex = createPrintedSurfaceTexture(state, 'back', accentHex, maxAnisotropy);
  const bumpTex = createPaperBumpTexture(state.material);

  const frontMat = createSurfacePbrMaterial(state, accentHex, frontTex, bumpTex);
  const backMat = createSurfacePbrMaterial(state, accentHex, backTex, bumpTex);
  const plainBodyMat = createSurfacePbrMaterial(state, accentHex, undefined, bumpTex, palette.base);

  const edgeTex = isCorrugated ? createPageEdgeTexture(true, palette.edge) : null;
  const edgeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(edgeTex ? '#FFFFFF' : palette.edge),
    map: edgeTex,
    roughness: 0.84,
    metalness: 0.02,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(state.colorMode === 'bw' ? '#3B424B' : accentHex),
    roughness: 0.42,
    metalness: 0.06,
  });

  const metalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2B3139'),
    roughness: 0.24,
    metalness: 0.88,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C5A358'),
    roughness: 0.28,
    metalness: 0.85,
  });

  const aspect = getFormatAspect(state);
  const qtyNorm = Math.min(1, Math.log10(Math.max(10, state.quantity)) / 4);

  if (state.product === 'packaging') {
    // Rigid brand box whose footprint responds to format & wall thickness to density
    const bw = 1.48 * aspect.scale;
    const bh = (0.68 + qtyNorm * 0.14) * (0.92 + densityScale * 0.08);
    const bd = Math.max(0.95, bw * (aspect.h / aspect.w) * 0.72);

    const baseGeo = new THREE.BoxGeometry(bw, bh * 0.72, bd);
    const baseMesh = new THREE.Mesh(baseGeo, plainBodyMat);
    baseMesh.position.y = (bh * 0.72) / 2;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    root.add(baseMesh);

    // Inner tissue lining peeking at the lid seam
    const tissueMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bw * 0.96, bh * 0.15, bd * 0.96),
      accentMat
    );
    tissueMesh.position.y = bh * 0.72 + 0.02;
    root.add(tissueMesh);

    // Overhanging lid with printed top face
    const lidThick = 0.04 + densityScale * 0.015;
    const lidMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bw + lidThick, bh * 0.34, bd + lidThick),
      [edgeMat, edgeMat, frontMat, edgeMat, backMat, backMat]
    );
    lidMesh.position.y = bh * 0.88;
    lidMesh.castShadow = true;
    lidMesh.receiveShadow = true;
    root.add(lidMesh);

    // Outer wrap belly band
    const sleeveMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bw * 0.34, bh * 1.07, bd + lidThick + 0.03),
      [accentMat, accentMat, accentMat, accentMat, frontMat, backMat]
    );
    sleeveMesh.position.set(bw * 0.18, bh * 0.54, 0);
    sleeveMesh.castShadow = true;
    root.add(sleeveMesh);

    // Leaning insert card
    const cardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.44, 0.022 * densityScale),
      [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
    );
    cardMesh.position.set(-bw * 0.44, 0.22, bd * 0.58);
    cardMesh.rotation.set(-0.22, 0.34, 0);
    cardMesh.castShadow = true;
    root.add(cardMesh);
  } else if (state.product === 'catalogs') {
    // Bound catalog with cover, striated page block, colored spine & ribbon
    const cw = Math.min(1.42, aspect.w);
    const ch = Math.min(1.78, aspect.h);
    const thickness = (0.14 + qtyNorm * 0.14) * (0.85 + densityScale * 0.15);

    const pageTex = createPageEdgeTexture(false, '#EAEAE4');
    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      roughness: 0.78,
      metalness: 0.0,
    });

    const pagesMesh = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.04, ch - 0.04, thickness), pageMat);
    pagesMesh.position.set(0.02, ch / 2 + 0.02, 0);
    pagesMesh.castShadow = true;
    root.add(pagesMesh);

    const coverThick = 0.022 * Math.min(1.5, densityScale);
    const frontCover = new THREE.Mesh(
      new THREE.BoxGeometry(cw, ch, coverThick),
      [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, edgeMat]
    );
    frontCover.position.set(0, ch / 2 + 0.02, thickness / 2 + coverThick / 2);
    frontCover.castShadow = true;
    root.add(frontCover);

    const backCover = new THREE.Mesh(
      new THREE.BoxGeometry(cw, ch, coverThick),
      [edgeMat, edgeMat, edgeMat, edgeMat, edgeMat, backMat]
    );
    backCover.position.set(0, ch / 2 + 0.02, -(thickness / 2 + coverThick / 2));
    backCover.castShadow = true;
    root.add(backCover);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.032, ch, thickness + coverThick * 2), accentMat);
    spine.position.set(-cw / 2 + 0.005, ch / 2 + 0.02, 0);
    root.add(spine);

    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.24, 0.008), accentMat);
    ribbon.position.set(cw * 0.22, 0.06, 0.04);
    ribbon.rotation.z = -0.18;
    root.add(ribbon);

    root.rotation.x = -0.1;
  } else if (state.product === 'booklets') {
    // Standing Z-fold / tri-fold booklet scaled by format
    const panelW = 0.64 * aspect.scale;
    const panelH = 1.38 * aspect.scale;
    const panelT = 0.018 * densityScale;
    const panelMats = [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat];

    const centerPanel = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, panelT), panelMats);
    centerPanel.position.set(0, panelH / 2, 0);
    centerPanel.castShadow = true;
    root.add(centerPanel);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-panelW / 2, panelH / 2, 0);
    leftPivot.rotation.y = 0.58;
    const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, panelT), panelMats);
    leftPanel.position.x = -panelW / 2;
    leftPanel.castShadow = true;
    leftPivot.add(leftPanel);
    root.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(panelW / 2, panelH / 2, 0);
    rightPivot.rotation.y = -0.68;
    const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, panelT), panelMats);
    rightPanel.position.x = panelW / 2;
    rightPanel.castShadow = true;
    rightPivot.add(rightPanel);
    root.add(rightPivot);

    const creaseGeo = new THREE.CylinderGeometry(0.011, 0.011, panelH, 8);
    const creaseL = new THREE.Mesh(creaseGeo, edgeMat);
    creaseL.position.set(-panelW / 2, panelH / 2, 0);
    const creaseR = new THREE.Mesh(creaseGeo, edgeMat);
    creaseR.position.set(panelW / 2, panelH / 2, 0);
    root.add(creaseL, creaseR);
  } else if (state.product === 'labels') {
    // Apparel hang tags with brass/dark eyelet and cord loop
    const tw = 0.84 * aspect.scale;
    const th = 1.42 * aspect.scale;
    const tt = 0.032 * densityScale;
    const tagMats = [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat];

    const mainTag = new THREE.Mesh(new THREE.BoxGeometry(tw, th, tt), tagMats);
    mainTag.position.set(0, th / 2 + 0.06, 0.035);
    mainTag.castShadow = true;
    root.add(mainTag);

    const eyelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.026, 12, 24),
      state.material === 'kraft' ? brassMat : metalMat
    );
    eyelet.position.set(0, th - 0.1, 0.035);
    root.add(eyelet);

    const cord = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.015, 8, 28, Math.PI * 1.45),
      metalMat
    );
    cord.position.set(0, th + 0.13, 0.035);
    cord.rotation.z = -0.22;
    root.add(cord);

    const backTagMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.material === 'kraft' ? '#252930' : '#C4A47C'),
      roughness: 0.84,
    });
    const secondTag = new THREE.Mesh(new THREE.BoxGeometry(tw * 0.96, th * 0.96, tt * 0.9), backTagMat);
    secondTag.position.set(0.24, th / 2 + 0.03, -0.06);
    secondTag.rotation.z = -0.18;
    secondTag.castShadow = true;
    root.add(secondTag);
  } else if (state.product === 'stickers') {
    // Die-cut sticker sheet + label roll whose diameter scales with quantity
    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(1.38 * aspect.scale, 0.024, 1.12 * aspect.scale),
      [edgeMat, edgeMat, backMat, edgeMat, edgeMat, edgeMat]
    );
    sheet.position.set(-0.24, 0.014, 0.14);
    sheet.rotation.y = 0.12;
    sheet.receiveShadow = true;
    sheet.castShadow = true;
    root.add(sheet);

    const roundSticker = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.024, 32), [
      edgeMat,
      frontMat,
      edgeMat,
    ]);
    roundSticker.position.set(-0.5, 0.04, 0.25);
    root.add(roundSticker);

    const rectSticker = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.36), [
      edgeMat,
      edgeMat,
      frontMat,
      edgeMat,
      edgeMat,
      edgeMat,
    ]);
    rectSticker.position.set(0.08, 0.04, -0.04);
    rectSticker.rotation.y = 0.12;
    root.add(rectSticker);

    const rollRadius = 0.34 + qtyNorm * 0.16;
    const rollOuter = new THREE.Mesh(new THREE.CylinderGeometry(rollRadius, rollRadius, 0.44, 32), [
      frontMat,
      edgeMat,
      edgeMat,
    ]);
    rollOuter.position.set(0.76, 0.22, -0.24);
    rollOuter.castShadow = true;
    root.add(rollOuter);

    const rollCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.46, 24),
      new THREE.MeshStandardMaterial({ color: '#9E7D54', roughness: 0.9 })
    );
    rollCore.position.set(0.76, 0.22, -0.24);
    root.add(rollCore);
  } else if (state.product === 'merch') {
    // Corporate welcome pack: hard-cover notebook with elastic strap + printed event badge + metal pen
    const nb = new THREE.Mesh(
      new THREE.BoxGeometry(1.14 * aspect.scale, 0.18, 1.54 * aspect.scale),
      [edgeMat, accentMat, frontMat, backMat, edgeMat, edgeMat]
    );
    nb.position.set(-0.22, 0.09, 0);
    nb.rotation.y = 0.14;
    nb.castShadow = true;
    root.add(nb);

    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.195, 1.56 * aspect.scale),
      accentMat
    );
    strap.position.set(0.16 * aspect.scale, 0.09, -0.05);
    strap.rotation.y = 0.14;
    root.add(strap);

    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.94, 0.028 * densityScale), [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      backMat,
    ]);
    badge.position.set(0.74, 0.47, 0.22);
    badge.rotation.set(-0.18, -0.35, 0);
    badge.castShadow = true;
    root.add(badge);

    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.05), metalMat);
    clip.position.set(0.74, 0.97, 0.13);
    clip.rotation.y = -0.35;
    root.add(clip);

    // Branded pen resting beside notebook
    const penBody = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 1.15, 16), metalMat);
    penBody.rotation.z = Math.PI / 2;
    penBody.rotation.y = 0.28;
    penBody.position.set(-0.18, 0.04, 0.95);
    root.add(penBody);
  } else if (state.product === 'wide_format') {
    // Architectural roll-up banner stand scaling width/height with format
    const bw = 1.18 * aspect.scale;
    const bh = Math.max(1.35, Math.min(2.05, 1.68 * (aspect.h / Math.max(0.8, aspect.w)) * 0.85));

    const baseCassette = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.12, 0.12, 0.28), metalMat);
    baseCassette.position.set(0, 0.06, 0);
    baseCassette.castShadow = true;
    root.add(baseCassette);

    const footL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.56), metalMat);
    footL.position.set(-bw * 0.34, 0.015, 0);
    const footR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.56), metalMat);
    footR.position.set(bw * 0.34, 0.015, 0);
    root.add(footL, footR);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, bh + 0.1, 12), metalMat);
    pole.position.set(0, bh / 2 + 0.08, -0.08);
    root.add(pole);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.06, 0.045, 0.045), metalMat);
    topRail.position.set(0, bh + 0.12, 0);
    root.add(topRail);

    const banner = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.014 * Math.min(2, densityScale)), [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      backMat,
    ]);
    banner.position.set(0, bh / 2 + 0.11, 0);
    banner.castShadow = true;
    root.add(banner);
  } else if (state.product === 'flyers') {
    // Advertising flyers: crisp angled countertop display stack + fanned top flyer sheets
    const fw = Math.min(1.36, aspect.w);
    const fh = Math.min(1.64, aspect.h);
    const stackH = (0.09 + qtyNorm * 0.28) * (0.85 + densityScale * 0.15);

    const pageTex = createPageEdgeTexture(isCorrugated, palette.edge);
    const stackSideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFFFFF'),
      map: pageTex,
      roughness: 0.78,
    });

    const baseStack = new THREE.Mesh(new THREE.BoxGeometry(fw, stackH, fh), [
      stackSideMat,
      stackSideMat,
      frontMat,
      backMat,
      stackSideMat,
      stackSideMat,
    ]);
    baseStack.position.set(-0.08, stackH / 2, 0);
    baseStack.rotation.y = -0.08;
    baseStack.castShadow = true;
    baseStack.receiveShadow = true;
    root.add(baseStack);

    // Two fanned loose flyers showcasing front & reverse print
    const sheetT = 0.016 * densityScale;
    const flyerMid = new THREE.Mesh(new THREE.BoxGeometry(fw, sheetT, fh), [
      edgeMat, edgeMat, frontMat, backMat, edgeMat, edgeMat,
    ]);
    flyerMid.position.set(0.14, stackH + 0.04, 0.08);
    flyerMid.rotation.set(0.06, 0.16, -0.04);
    flyerMid.castShadow = true;
    root.add(flyerMid);

    const flyerTop = new THREE.Mesh(new THREE.BoxGeometry(fw, sheetT, fh), [
      edgeMat, edgeMat, frontMat, backMat, edgeMat, edgeMat,
    ]);
    flyerTop.position.set(0.32, stackH + 0.36, -0.14);
    flyerTop.rotation.set(0.68, -0.22, -0.18);
    flyerTop.castShadow = true;
    root.add(flyerTop);
  } else if (state.product === 'custom') {
    // Bespoke non-standard print project: presentation folder + interlocking die-cut puzzle tiles
    const folderW = 1.48 * aspect.scale;
    const folderH = 1.12 * aspect.scale;

    const folderBack = new THREE.Mesh(
      new THREE.BoxGeometry(folderW, 0.032 * densityScale, folderH),
      [edgeMat, edgeMat, backMat, backMat, edgeMat, edgeMat]
    );
    folderBack.position.set(-0.1, 0.018, 0);
    folderBack.castShadow = true;
    root.add(folderBack);

    const folderFlap = new THREE.Mesh(
      new THREE.BoxGeometry(folderW, 0.032 * densityScale, folderH),
      [edgeMat, edgeMat, frontMat, backMat, edgeMat, edgeMat]
    );
    folderFlap.position.set(-0.1, 0.34, -folderH * 0.24);
    folderFlap.rotation.x = 0.56;
    folderFlap.castShadow = true;
    root.add(folderFlap);

    // Accent pocket tab
    const pocketTab = new THREE.Mesh(new THREE.BoxGeometry(folderW * 0.45, 0.045, 0.24), accentMat);
    pocketTab.position.set(0.18, 0.05, folderH * 0.36);
    root.add(pocketTab);

    // Die-cut bespoke puzzle / tile specimens beside folder
    for (let i = 0; i < 3; i++) {
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.045 * densityScale, 0.36),
        [edgeMat, edgeMat, i === 1 ? accentMat : frontMat, backMat, edgeMat, edgeMat]
      );
      tile.position.set(0.62 + (i % 2) * 0.22, 0.03 + i * 0.052, 0.34 - i * 0.2);
      tile.rotation.y = 0.25 * (i - 1);
      tile.castShadow = true;
      root.add(tile);
    }
  } else {
    // business_cards: precision 90×50 mm card deck whose height scales with quantity & thickness with density
    const cardW = 1.54;
    const cardD = 0.88;
    const stackH = (0.12 + qtyNorm * 0.44) * (0.85 + densityScale * 0.15);

    const pageTex = createPageEdgeTexture(isCorrugated, palette.edge);
    const stackSideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFFFFF'),
      map: pageTex,
      roughness: 0.78,
    });

    const stackMesh = new THREE.Mesh(new THREE.BoxGeometry(cardW, stackH, cardD), [
      stackSideMat,
      stackSideMat,
      frontMat,
      backMat,
      stackSideMat,
      stackSideMat,
    ]);
    stackMesh.position.set(0, stackH / 2, 0);
    stackMesh.castShadow = true;
    stackMesh.receiveShadow = true;
    root.add(stackMesh);

    // Production paper band wrapping the deck
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(cardW * 0.22, stackH + 0.018, cardD + 0.018),
      accentMat
    );
    band.position.set(-cardW * 0.24, stackH / 2, 0);
    root.add(band);

    // Hero top card lifted at a jaunty angle so front, back, & glossy/soft-touch sheen catch the key light
    const heroCard = new THREE.Mesh(new THREE.BoxGeometry(cardW, 0.024 * densityScale, cardD), [
      edgeMat,
      edgeMat,
      frontMat,
      backMat,
      edgeMat,
      edgeMat,
    ]);
    heroCard.position.set(0.18, stackH + 0.24, 0.14);
    heroCard.rotation.set(0.36, -0.24, -0.14);
    heroCard.castShadow = true;
    root.add(heroCard);
  }

  // Normalize footprint & ground cleanly on y = 0 so every product stays framed inside the viewport
  root.updateMatrixWorld(true);
  _box.setFromObject(root);
  _box.getSize(_size);
  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
  if (maxDim > 2.25) {
    const s = 2.25 / maxDim;
    root.scale.setScalar(s);
    root.updateMatrixWorld(true);
    _box.setFromObject(root);
  }
  _box.getCenter(_center);
  root.position.x -= _center.x;
  root.position.z -= _center.z;
  root.position.y -= _box.min.y;

  return root;
}

function disposeObjectTree(obj: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        if (!m) return;
        materials.add(m);
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) textures.add(std.map);
        if (std.bumpMap) textures.add(std.bumpMap);
        if (std.roughnessMap) textures.add(std.roughnessMap);
      });
    }
  });

  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
  geometries.forEach((g) => g.dispose());
}

export function PrintPreview3D({ state }: PrintPreview3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('iso');
  const [accentId, setAccentId] = useState<BrandAccentId>('lime');
  const [autoSpin, setAutoSpin] = useState(true);
  const [isSoftGl, setIsSoftGl] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const activeAccent = BRAND_ACCENTS.find((a) => a.id === accentId) ?? BRAND_ACCENTS[0];
  const autoSpinRef = useRef(autoSpin);
  autoSpinRef.current = autoSpin;

  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    productSlot: THREE.Group;
    rimLight: THREE.DirectionalLight;
    requestRender: () => void;
    transitionTo: (p: CameraPreset) => void;
    updateFocusHeight: (centerY: number) => void;
    triggerPulse: () => void;
    maxAnisotropy: number;
    isSoftwareGl: boolean;
  } | null>(null);

  // 1. Initialize persistent WebGL studio scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    setIsSoftGl(isSoftwareGl);
    if (isSoftwareGl) {
      setAutoSpin(false);
      autoSpinRef.current = false;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initW = Math.max(220, container.clientWidth);
    const initH = Math.max(220, container.clientHeight);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#181C21');
    scene.fog = new THREE.Fog('#181C21', 6.8, 13.8);

    // Procedural studio softbox environment reflections (critical for gloss / soft-touch lamination)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    let focusY = 0.48;
    const getPresetPose = (p: CameraPreset): { pos: [number, number, number]; target: [number, number, number] } => {
      if (p === 'front') return { pos: [0, focusY + 0.25, 3.35], target: [0, focusY, 0] };
      if (p === 'back') return { pos: [0, focusY + 0.25, -3.35], target: [0, focusY, 0] };
      return { pos: [2.25, focusY + 1.18, 2.65], target: [0, focusY, 0] };
    };

    const camera = new THREE.PerspectiveCamera(35, initW / initH, 0.1, 40);
    const initPose = getPresetPose('iso');
    camera.position.set(...initPose.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initPose.target);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.85;
    controls.maxDistance = 5.4;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.update();

    // 3-point warm/cool studio lighting rig
    const hemi = new THREE.HemisphereLight('#DCE7F7', '#262A30', 0.78);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF7EC', 2.15);
    keyLight.position.set(3.4, 5.4, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.6;
    keyLight.shadow.camera.right = 2.6;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#A3E635', 0.62);
    rimLight.position.set(-3.2, 2.5, -2.8);
    scene.add(rimLight);

    // Grounded studio tabletop disc + soft radial contact shadow
    const floorGeo = new THREE.CircleGeometry(5.5, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#1E2329',
      roughness: 0.9,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 3.1),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.66,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.002;
    scene.add(shadowPlane);

    const productSlot = new THREE.Group();
    scene.add(productSlot);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let userDragging = false;
    let activeTransition: CameraPreset | null = null;
    let pulseScale = 1;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        let needsMoreFrames = false;

        // Smooth tactile scale settle when user switches parameters
        if (!isSoftwareGl && Math.abs(pulseScale - 1) > 0.001) {
          pulseScale = THREE.MathUtils.damp(pulseScale, 1, 10, dt);
          productSlot.scale.setScalar(pulseScale);
          needsMoreFrames = true;
        } else if (pulseScale !== 1) {
          pulseScale = 1;
          productSlot.scale.setScalar(1);
        }

        // Gentle showcase turntable rotation on GPU when enabled & not dragging
        if (!isSoftwareGl && autoSpinRef.current && !userDragging && !activeTransition) {
          productSlot.rotation.y += dt * 0.28;
          needsMoreFrames = true;
        }

        if (activeTransition) {
          const cfg = getPresetPose(activeTransition);
          _targetPos.set(...cfg.pos);
          _targetLook.set(...cfg.target);

          if (isSoftwareGl) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            productSlot.rotation.y = 0;
            activeTransition = null;
          } else {
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 7.5, dt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 7.5, dt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 7.5, dt);
            controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 7.5, dt);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 7.5, dt);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 7.5, dt);

            if (activeTransition === 'front' || activeTransition === 'back') {
              productSlot.rotation.y = THREE.MathUtils.damp(productSlot.rotation.y, 0, 8, dt);
            }

            if (camera.position.distanceToSquared(_targetPos) < 0.0004) {
              camera.position.copy(_targetPos);
              controls.target.copy(_targetLook);
              activeTransition = null;
            } else {
              needsMoreFrames = true;
            }
          }
        }

        const controlsChanged = controls.update();
        if (controlsChanged && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlStart = () => {
      userDragging = true;
      activeTransition = null;
    };
    const onControlEnd = () => {
      userDragging = false;
      if (!isSoftwareGl && autoSpinRef.current) {
        lastTime = performance.now();
        requestRender();
      }
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);
    controls.addEventListener('change', onControlChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = Math.max(180, container.clientWidth);
      const h = Math.max(180, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    sceneRef.current = {
      scene,
      camera,
      renderer,
      controls,
      productSlot,
      rimLight,
      requestRender,
      transitionTo: (nextPreset: CameraPreset) => {
        activeTransition = nextPreset;
        lastTime = performance.now();
        requestRender();
      },
      updateFocusHeight: (centerY: number) => {
        focusY = Math.max(0.28, Math.min(0.95, centerY));
        controls.target.y = focusY;
      },
      triggerPulse: () => {
        if (!isSoftwareGl) {
          pulseScale = 0.93;
          productSlot.scale.setScalar(pulseScale);
        }
        lastTime = performance.now();
        requestRender();
      },
      maxAnisotropy,
      isSoftwareGl,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeObjectTree(productSlot);
      floorGeo.dispose();
      floorMat.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
    };
  }, []);

  // Kick render loop when user toggles auto-spin
  useEffect(() => {
    if (autoSpin && sceneRef.current && !sceneRef.current.isSoftwareGl) {
      sceneRef.current.requestRender();
    }
  }, [autoSpin]);

  // 2. Rebuild procedural 3D print product dynamically whenever calculator state or brand accent changes
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;

    while (ctx.productSlot.children.length > 0) {
      const child = ctx.productSlot.children[0];
      ctx.productSlot.remove(child);
      disposeObjectTree(child);
    }

    const model = buildProductModel(state, activeAccent.hex, ctx.maxAnisotropy);
    ctx.productSlot.add(model);

    // Update rim light color to match active ink mood (neutral white in BW mode)
    ctx.rimLight.color.set(state.colorMode === 'bw' ? '#C7D0DC' : activeAccent.hex);

    // Compute normalized height so camera looks right at the product's center
    model.updateMatrixWorld(true);
    _box.setFromObject(model);
    _box.getCenter(_center);
    ctx.updateFocusHeight(_center.y);
    ctx.triggerPulse();
  }, [
    state.product,
    state.format,
    state.customWidthMm,
    state.customHeightMm,
    state.quantity,
    state.sides,
    state.colorMode,
    state.material,
    state.densityId,
    state.lamination,
    activeAccent.hex,
  ]);

  const handlePresetClick = (next: CameraPreset) => {
    setPreset(next);
    if (next === 'front' || next === 'back') {
      setAutoSpin(false);
    }
    sceneRef.current?.transitionTo(next);
  };

  const productLabel = PRODUCT_TYPES.find((p) => p.id === state.product)?.label ?? 'Изделие';
  const materialDef = MATERIAL_OPTIONS.find((m) => m.id === state.material);
  const materialLabel = materialDef?.label ?? '';
  const densityLabel =
    materialDef?.densities.find((d) => d.id === state.densityId)?.label.split(' (')[0] ?? '';
  const lamLabel = LAMINATION_OPTIONS.find((l) => l.id === state.lamination)?.label ?? '';
  const formatLabel =
    state.format === 'custom'
      ? `${state.customWidthMm}×${state.customHeightMm} мм`
      : FORMAT_OPTIONS.find((f) => f.id === state.format)?.label ?? state.format;

  return (
    <div className="bg-[#14171A] dark:bg-[#191D21] text-[#F4F5F6] border border-[#272C33] rounded-xl overflow-hidden">
      {/* Compact Top Spec Header */}
      <div className="px-4 py-3 border-b border-[#24282D] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Rotate3d className="w-4 h-4 text-[#A3E635] shrink-0" aria-hidden="true" />
          <span className="text-xs font-mono text-[#E5E7EB] truncate">
            3D-макет · {productLabel}
          </span>
        </div>

        {/* Live brand-color accent swatches (disabled appearance in BW mode) */}
        <div className="flex items-center gap-1.5 shrink-0" title={state.colorMode === 'bw' ? 'Включена Ч/Б печать' : 'Цвет акцента макета'}>
          {BRAND_ACCENTS.map((swatch) => {
            const selected = swatch.id === accentId;
            return (
              <button
                key={swatch.id}
                type="button"
                disabled={state.colorMode === 'bw'}
                onClick={() => setAccentId(swatch.id)}
                aria-label={`Акцент макета: ${swatch.label}`}
                className={`w-3.5 h-3.5 rounded-full transition-transform ${
                  state.colorMode === 'bw'
                    ? 'opacity-30 cursor-not-allowed'
                    : selected
                      ? 'scale-110 ring-2 ring-white ring-offset-1 ring-offset-[#14171A]'
                      : 'opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Unobstructed 3D Canvas Viewport */}
      <div className="relative h-[270px] sm:h-[296px] w-full bg-[#181C21]">
        {!webglUnavailable ? (
          <div
            ref={mountRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            aria-label={`Интерактивная 3D-модель: ${productLabel}, ${materialLabel}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#181C21]">
            <Layers className="w-7 h-7 text-[#A3E635] mb-2" aria-hidden="true" />
            <div className="text-sm font-semibold text-[#F4F5F6]">{productLabel}</div>
            <div className="mt-1 text-xs font-mono text-[#9BA3AE]">
              {materialLabel} · {lamLabel}
            </div>
          </div>
        )}

        {/* Top-right lightweight format & print mode readout */}
        <div className="pointer-events-none absolute top-2.5 right-3 px-2 py-1 rounded bg-[#111315]/85 border border-[#2C3138] text-[10px] font-mono text-[#C4CBD4] tabular-nums">
          {formatLabel} · {state.colorMode === 'bw' ? 'Ч/Б' : state.colorMode} · {state.sides === 'double' ? '2 ст.' : '1 ст.'}
        </div>

        {/* Compact Bottom Camera Dock (solid rgba surface, no backdrop-blur over WebGL) */}
        {!webglUnavailable && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <div className="pointer-events-auto inline-flex items-center gap-1 p-1 rounded-md bg-[#111315]/90 border border-[#2C3138]">
              {(
                [
                  { id: 'iso', label: '3D' },
                  { id: 'front', label: 'Лицо' },
                  { id: 'back', label: 'Оборот' },
                ] as const
              ).map((item) => {
                const active = preset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePresetClick(item.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#A3E635] text-[#111315] font-semibold'
                        : 'text-[#B8BEC6] hover:text-[#F4F5F6]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pointer-events-auto inline-flex items-center gap-1.5">
              {!isSoftGl && (
                <button
                  type="button"
                  onClick={() => setAutoSpin((prev) => !prev)}
                  aria-label={autoSpin ? 'Остановить вращение' : 'Включить автовращение'}
                  title={autoSpin ? 'Пауза вращения' : 'Автовращение'}
                  className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-[#111315]/90 border text-[11px] font-mono transition-colors ${
                    autoSpin
                      ? 'border-[#A3E635]/60 text-[#A3E635]'
                      : 'border-[#2C3138] text-[#B8BEC6] hover:text-[#F4F5F6]'
                  }`}
                >
                  {autoSpin ? <Pause className="w-3 h-3" aria-hidden="true" /> : <Play className="w-3 h-3" aria-hidden="true" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => handlePresetClick('iso')}
                aria-label="Сбросить ракурс 3D"
                title="Сбросить ракурс"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#111315]/90 border border-[#2C3138] text-[11px] font-mono text-[#B8BEC6] hover:text-[#A3E635] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Сброс</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Material, Density & Finish Readout Footer */}
      <div className="px-4 py-2.5 bg-[#111315] border-t border-[#24282D] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#9BA3AE]">
        <span className="truncate">
          {materialLabel}{densityLabel ? ` · ${densityLabel}` : ''}
        </span>
        <span className="text-[#A3E635] whitespace-nowrap">{lamLabel}</span>
      </div>
    </div>
  );
}
