import { SOURCE_SVG_ID } from '@shared/config';
import { inlineStyles } from './inlineStyles';

export interface SvgCloneResult {
  clone: SVGSVGElement;
  vbX: number;
  vbY: number;
  vbW: number;
  vbH: number;
}

export function buildSvgClone(padding: number): SvgCloneResult {
  const svg = document.getElementById(SOURCE_SVG_ID) as SVGSVGElement | null;
  if (!svg) throw new Error(`SVG чертежа не найден (#${SOURCE_SVG_ID}).`);

  const bbox = svg.getBBox();
  if (!bbox.width || !bbox.height) throw new Error('Чертёж пуст.');

  const vbX = bbox.x - padding;
  const vbY = bbox.y - padding;
  const vbW = bbox.width + padding * 2;
  const vbH = bbox.height + padding * 2;

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
  clone.setAttribute('width', String(vbW));
  clone.setAttribute('height', String(vbH));
  inlineStyles(svg, clone);

  return { clone, vbX, vbY, vbW, vbH };
}
