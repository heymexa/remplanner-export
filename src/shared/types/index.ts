import type { PAGE_SIZES } from '@shared/config';

export type PageSize = keyof typeof PAGE_SIZES | 'auto';
export type Orientation = 'auto' | 'portrait' | 'landscape';
export type Quality = 'png' | number;
export type Background = string;

export interface CommonOptions {
  padding: number;
  background: Background;
}

export interface RasterOptions extends CommonOptions {
  scale: number;
}

export interface PdfPageOptions {
  pageSize: PageSize;
  orientation: Orientation;
}

export interface PngOptions extends RasterOptions {}

export interface PdfRasterOptions extends RasterOptions, PdfPageOptions {
  quality: Quality;
}

export interface PdfVectorOptions extends CommonOptions, PdfPageOptions {}

export interface SvgOptions extends CommonOptions {}

declare global {
  interface Window {
    jspdf?: {
      jsPDF: new (options?: unknown) => JsPdfInstance;
    };
    jsPDF?: new (options?: unknown) => JsPdfInstance;
  }
}

export interface JsPdfInstance {
  addImage(
    data: string,
    type: string,
    x: number,
    y: number,
    w: number,
    h: number,
    alias?: string,
    compression?: string,
  ): void;
  setFillColor(color: string): void;
  rect(x: number, y: number, w: number, h: number, style?: string): void;
  svg(
    element: SVGElement,
    options: { x: number; y: number; width: number; height: number },
  ): Promise<void>;
  output(type: 'blob'): Blob;
}
