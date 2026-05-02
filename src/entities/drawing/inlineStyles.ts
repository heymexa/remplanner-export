const BASE_PROPS = [
  'fill',
  'fill-opacity',
  'stroke',
  'stroke-width',
  'stroke-opacity',
  'stroke-dasharray',
  'stroke-linecap',
  'stroke-linejoin',
  'opacity',
  'visibility',
  'display',
] as const;

const TEXT_PROPS = [
  'fill',
  'fill-opacity',
  'opacity',
  'visibility',
  'display',
  'font-family',
  'font-size',
  'font-style',
  'text-anchor',
  'letter-spacing',
] as const;

export function inlineStyles(orig: SVGElement, clone: SVGElement): void {
  const origNodes = orig.querySelectorAll<SVGElement>('*');
  const cloneNodes = clone.querySelectorAll<SVGElement>('*');

  const len = Math.min(origNodes.length, cloneNodes.length);
  for (let i = 0; i < len; i++) {
    const oNode = origNodes[i];
    const cNode = cloneNodes[i];
    const tag = oNode.tagName?.toLowerCase();
    const isText = tag === 'text' || tag === 'tspan';

    const cs = getComputedStyle(oNode);
    const props = isText ? TEXT_PROPS : BASE_PROPS;

    let style = '';
    for (const p of props) {
      const v = cs.getPropertyValue(p);
      if (!v || v === 'normal' || v === 'none') continue;
      if (p === 'fill' && v === 'rgb(0, 0, 0)' && !oNode.hasAttribute('fill')) continue;
      style += `${p}:${v};`;
    }

    if (isText) {
      style += 'stroke:none;stroke-width:0;';
      const explicitFW = oNode.getAttribute('font-weight') || oNode.style?.fontWeight || '';
      const isBold = /bold/i.test(explicitFW) || /^[6-9]\d\d$/.test(explicitFW);
      style += isBold ? 'font-weight:bold;' : 'font-weight:normal;';
    }

    if (style) {
      const existing = cNode.getAttribute('style') ?? '';
      cNode.setAttribute('style', existing + style);
    }
  }
}
