import { MAX_CANVAS_SIDE } from '@shared/config';
import type { RasterOptions } from '@shared/types';
import { buildSvgClone } from '@entities/drawing';
import { loadImage } from './image';

export interface RasterResult {
  canvas: HTMLCanvasElement;
  W: number;
  H: number;
  vbW: number;
  vbH: number;
  scale: number;
}

export async function renderToCanvas(options: RasterOptions): Promise<RasterResult> {
  const { scale, padding, background } = options;
  if (!Number.isFinite(scale) || scale <= 0) {
    throw new Error('Некорректный масштаб.');
  }

  const { clone, vbW, vbH } = buildSvgClone(padding);
  const xml = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  let img: HTMLImageElement;
  try {
    img = await loadImage(svgUrl);
  } catch {
    URL.revokeObjectURL(svgUrl);
    throw new Error('Не удалось отрендерить SVG.');
  }

  const W = Math.max(1, Math.round(vbW * scale));
  const H = Math.max(1, Math.round(vbH * scale));
  if (W > MAX_CANVAS_SIDE || H > MAX_CANVAS_SIDE) {
    URL.revokeObjectURL(svgUrl);
    throw new Error(`Слишком большой размер: ${W}×${H}. Уменьшите масштаб.`);
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    URL.revokeObjectURL(svgUrl);
    throw new Error('Не удалось получить 2D-контекст canvas.');
  }
  if (background !== 'transparent') {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.drawImage(img, 0, 0, W, H);
  setTimeout(() => URL.revokeObjectURL(svgUrl), 2000);

  return { canvas, W, H, vbW, vbH, scale };
}
