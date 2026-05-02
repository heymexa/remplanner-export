import { downloadBlob, renderToCanvas } from '@shared/lib';
import type { PngOptions } from '@shared/types';

export async function exportPng(options: PngOptions): Promise<void> {
  const { canvas, W, H } = await renderToCanvas(options);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );
  if (!blob) throw new Error('Не удалось сгенерировать PNG.');
  downloadBlob(blob, `remplanner_${W}x${H}.png`);
}
