export const PAGE_SIZES = {
  a4: [210, 297],
  a3: [297, 420],
  a2: [420, 594],
  a1: [594, 841],
  letter: [215.9, 279.4],
} as const satisfies Record<string, readonly [number, number]>;

export const PX_TO_MM = 25.4 / 96;

export const MAX_CANVAS_SIDE = 16384;

export const SOURCE_SVG_ID = 'main_svg';

export const PANEL_ID = 'rp-export';
