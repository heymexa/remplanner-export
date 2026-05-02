import { JSPDF_CDN, SVG2PDF_CDN } from '@shared/config';
import type { JsPdfInstance } from '@shared/types';
import { loadScript } from './script-loader';

type JsPdfCtor = new (options?: unknown) => JsPdfInstance;

export function getJsPdfCtor(): JsPdfCtor | undefined {
  return window.jspdf?.jsPDF ?? (window.jsPDF as JsPdfCtor | undefined);
}

let jsPdfPromise: Promise<void> | null = null;
export function loadJsPdf(): Promise<void> {
  if (getJsPdfCtor()) return Promise.resolve();
  if (!jsPdfPromise) {
    jsPdfPromise = loadScript(JSPDF_CDN, 'jsPDF');
  }
  return jsPdfPromise;
}

let svg2PdfPromise: Promise<void> | null = null;
export function loadSvg2Pdf(): Promise<void> {
  const Ctor = getJsPdfCtor() as (JsPdfCtor & { API?: { svg?: unknown } }) | undefined;
  if (Ctor && Ctor.API && typeof Ctor.API.svg === 'function') return Promise.resolve();
  if (!svg2PdfPromise) {
    svg2PdfPromise = loadScript(SVG2PDF_CDN, 'svg2pdf');
  }
  return svg2PdfPromise;
}
