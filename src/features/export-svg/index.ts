import { buildSvgClone } from '@entities/drawing';
import { downloadBlob } from '@shared/lib';
import type { SvgOptions } from '@shared/types';

export async function exportSvg(options: SvgOptions): Promise<void> {
  const { padding, background } = options;
  const { clone, vbX, vbY, vbW, vbH } = buildSvgClone(padding);

  if (background !== 'transparent') {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', String(vbX));
    rect.setAttribute('y', String(vbY));
    rect.setAttribute('width', String(vbW));
    rect.setAttribute('height', String(vbH));
    rect.setAttribute('fill', background);
    clone.insertBefore(rect, clone.firstChild);
  }

  let xml = new XMLSerializer().serializeToString(clone);
  if (!xml.startsWith('<?xml')) {
    xml = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' + xml;
  }

  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, `remplanner_${Math.round(vbW)}x${Math.round(vbH)}.svg`);
}
