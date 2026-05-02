import { PX_TO_MM } from '@shared/config';
import { buildSvgClone } from '@entities/drawing';
import {
  computePage,
  downloadBlob,
  fitToPage,
  getJsPdfCtor,
  loadJsPdf,
  loadSvg2Pdf,
} from '@shared/lib';
import type { PdfVectorOptions } from '@shared/types';

export async function exportPdfVector(
  options: PdfVectorOptions,
  onStatus?: (msg: string) => void,
): Promise<void> {
  onStatus?.('Загружаю jsPDF…');
  await loadJsPdf();
  onStatus?.('Загружаю svg2pdf…');
  await loadSvg2Pdf();

  const { padding, background } = options;
  const { clone, vbW, vbH } = buildSvgClone(padding);

  const host = document.createElement('div');
  host.style.cssText =
    'position:fixed;left:-99999px;top:0;opacity:0;pointer-events:none;';
  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    const imgWmm = vbW * PX_TO_MM;
    const imgHmm = vbH * PX_TO_MM;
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

    if (background !== 'transparent') {
      pdf.setFillColor(background);
      pdf.rect(0, 0, pageWmm, pageHmm, 'F');
    }

    const { drawW, drawH, dx, dy } = fitToPage(imgWmm, imgHmm, pageWmm, pageHmm, 5);
    await pdf.svg(clone, { x: dx, y: dy, width: drawW, height: drawH });

    const blob = pdf.output('blob');
    downloadBlob(
      blob,
      `remplanner_vector_${Math.round(pageWmm)}x${Math.round(pageHmm)}mm.pdf`,
    );
  } finally {
    host.remove();
  }
}
