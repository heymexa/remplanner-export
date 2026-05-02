import { PANEL_ID } from '@shared/config';
import type {
  Background,
  Orientation,
  PageSize,
  Quality,
  PdfRasterOptions,
  PdfVectorOptions,
  PngOptions,
  SvgOptions,
} from '@shared/types';
import { exportPng } from '@features/export-png';
import { exportPdfRaster } from '@features/export-pdf-raster';
import { exportPdfVector } from '@features/export-pdf-vector';
import { exportSvg } from '@features/export-svg';
import { panelTemplate } from './template';

type Format = 'png' | 'pdf' | 'pdfv' | 'svg';

const BUTTON_LABELS: Record<Format, string> = {
  png: 'Сохранить PNG',
  pdf: 'Сохранить PDF',
  pdfv: 'Сохранить PDF (вектор)',
  svg: 'Сохранить SVG',
};

export class ExportPanel {
  private readonly root: HTMLElement;

  constructor() {
    this.root = document.createElement('div');
    this.root.id = PANEL_ID;
    this.root.innerHTML = panelTemplate;
    document.body.appendChild(this.root);
    this.bindEvents();
  }

  static mount(): ExportPanel | null {
    if (document.getElementById(PANEL_ID)) return null;
    return new ExportPanel();
  }

  private query<T extends HTMLElement>(selector: string): T {
    const el = this.root.querySelector<T>(selector);
    if (!el) throw new Error(`Элемент не найден: ${selector}`);
    return el;
  }

  private setStatus(msg: string, isError = false): void {
    const el = this.query<HTMLDivElement>('#rp-status');
    el.textContent = msg;
    el.classList.toggle('err', isError);
  }

  private bindEvents(): void {
    this.query<HTMLButtonElement>('.close').onclick = () => this.root.remove();

    this.query<HTMLSelectElement>('#rp-scale').onchange = (e) => {
      const value = (e.target as HTMLSelectElement).value;
      this.query<HTMLDivElement>('#rp-custom-row').style.display =
        value === 'custom' ? 'flex' : 'none';
    };

    this.query<HTMLSelectElement>('#rp-format').onchange = (e) => {
      this.applyFormat((e.target as HTMLSelectElement).value as Format);
    };

    this.query<HTMLButtonElement>('#rp-go').onclick = () => this.run();
  }

  private applyFormat(fmt: Format): void {
    const isPdf = fmt === 'pdf' || fmt === 'pdfv';
    const isVector = fmt === 'pdfv' || fmt === 'svg';

    this.query<HTMLDivElement>('#rp-pdf-group').classList.toggle('hidden', !isPdf);
    this.query<HTMLDivElement>('#rp-raster-group').style.display = isVector ? 'none' : '';

    const qualityHidden = isVector || !isPdf;
    this.query<HTMLSelectElement>('#rp-quality').style.display = qualityHidden ? 'none' : '';
    this.query<HTMLLabelElement>('#rp-quality-label').style.display = qualityHidden
      ? 'none'
      : '';

    this.query<HTMLButtonElement>('#rp-go').textContent = BUTTON_LABELS[fmt];
  }

  private async run(): Promise<void> {
    const btn = this.query<HTMLButtonElement>('#rp-go');
    const original = btn.textContent ?? '';
    btn.disabled = true;
    btn.textContent = 'Готовлю файл…';
    this.setStatus('');

    try {
      const fmt = this.query<HTMLSelectElement>('#rp-format').value as Format;
      const onStatus = (msg: string) => this.setStatus(msg);

      switch (fmt) {
        case 'svg':
          await exportSvg(this.collectSvgOptions());
          break;
        case 'pdfv':
          await exportPdfVector(this.collectPdfVectorOptions(), onStatus);
          break;
        case 'pdf':
          await exportPdfRaster(this.collectPdfRasterOptions(), onStatus);
          break;
        case 'png':
        default:
          await exportPng(this.collectPngOptions());
          break;
      }
      this.setStatus('Готово ✓');
    } catch (err) {
      console.error('[RemPlanner export]', err);
      const message = err instanceof Error ? err.message : String(err);
      this.setStatus(`Ошибка: ${message}`, true);
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  }

  private getPadding(): number {
    return parseInt(this.query<HTMLInputElement>('#rp-padding').value, 10) || 0;
  }

  private getBackground(): Background {
    return this.query<HTMLSelectElement>('#rp-bg').value;
  }

  private getScale(): number {
    const select = this.query<HTMLSelectElement>('#rp-scale').value;
    return select === 'custom'
      ? parseFloat(this.query<HTMLInputElement>('#rp-scale-custom').value) || 1
      : parseFloat(select);
  }

  private getPageSize(): PageSize {
    return this.query<HTMLSelectElement>('#rp-page').value as PageSize;
  }

  private getOrientation(): Orientation {
    return this.query<HTMLSelectElement>('#rp-orient').value as Orientation;
  }

  private getQuality(): Quality {
    const value = this.query<HTMLSelectElement>('#rp-quality').value;
    return value === 'png' ? 'png' : parseFloat(value);
  }

  private collectSvgOptions(): SvgOptions {
    return {
      padding: this.getPadding(),
      background: this.getBackground(),
    };
  }

  private collectPngOptions(): PngOptions {
    return {
      padding: this.getPadding(),
      background: this.getBackground(),
      scale: this.getScale(),
    };
  }

  private collectPdfRasterOptions(): PdfRasterOptions {
    return {
      padding: this.getPadding(),
      background: this.getBackground(),
      scale: this.getScale(),
      pageSize: this.getPageSize(),
      orientation: this.getOrientation(),
      quality: this.getQuality(),
    };
  }

  private collectPdfVectorOptions(): PdfVectorOptions {
    return {
      padding: this.getPadding(),
      background: this.getBackground(),
      pageSize: this.getPageSize(),
      orientation: this.getOrientation(),
    };
  }
}
