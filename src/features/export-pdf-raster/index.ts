import { PX_TO_MM } from '@shared/config';
import {
  computePage,
  downloadBlob,
  fitToPage,
  getJsPdfCtor,
  loadJsPdf,
  renderToCanvas,
} from '@shared/lib';
import type { PdfRasterOptions } from '@shared/types';

export async function exportPdfRaster(
  options: PdfRasterOptions,
  onStatus?: (msg: string) => void,
): Promise<void> {
  onStatus?.('Загружаю jsPDF…');
  await loadJsPdf();
  onStatus?.('Готовлю изображение…');

  const { canvas, W, H, scale } = await renderToCanvas(options);
  const imgWmm = (W / scale) * PX_TO_MM;
  const imgHmm = (H / scale) * PX_TO_MM;
  const { pageWmm, pageHmm, orientation } = computePage(
    imgWmm,
    imgHmm,
    options.pageSize,
    options.orientation,
  );

  const JsPDF = getJsPdfCtor();
  if (!JsPDF) throw new Error('jsPDF не загружен.');

  const pdf = new JsPDF({
    orientation,
    unit: 'mm',
    format: [pageWmm, pageHmm],
    compress: true,
  });

  const { drawW, drawH, dx, dy } = fitToPage(imgWmm, imgHmm, pageWmm, pageHmm, 5);
  const quality = options.quality;
  let dataUrl: string;
  let type: string;
  if (quality === 'png') {
    dataUrl = canvas.toDataURL('image/png');
    type = 'PNG';
  } else {
    dataUrl = canvas.toDataURL('image/jpeg', quality);
    type = 'JPEG';
  }

  pdf.addImage(dataUrl, type, dx, dy, drawW, drawH, undefined, 'FAST');
  const blob = pdf.output('blob');
  downloadBlob(blob, `remplanner_${Math.round(pageWmm)}x${Math.round(pageHmm)}mm.pdf`);
}
