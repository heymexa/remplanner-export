import { PAGE_SIZES } from '@shared/config';
import type { Orientation, PageSize } from '@shared/types';

export interface PageGeometry {
  pageWmm: number;
  pageHmm: number;
  orientation: 'portrait' | 'landscape';
}

export function computePage(
  imgWmm: number,
  imgHmm: number,
  pageSize: PageSize,
  orientation: Orientation,
): PageGeometry {
  let pageWmm: number;
  let pageHmm: number;

  if (pageSize === 'auto') {
    pageWmm = imgWmm + 10;
    pageHmm = imgHmm + 10;
  } else {
    [pageWmm, pageHmm] = PAGE_SIZES[pageSize];
  }

  let resolved: 'portrait' | 'landscape';
  if (orientation === 'auto') {
    resolved =
      pageSize === 'auto'
        ? pageWmm >= pageHmm
          ? 'landscape'
          : 'portrait'
        : imgWmm > imgHmm
          ? 'landscape'
          : 'portrait';
  } else {
    resolved = orientation;
  }

  if (resolved === 'landscape' && pageWmm < pageHmm) {
    [pageWmm, pageHmm] = [pageHmm, pageWmm];
  } else if (resolved === 'portrait' && pageWmm > pageHmm) {
    [pageWmm, pageHmm] = [pageHmm, pageWmm];
  }

  return { pageWmm, pageHmm, orientation: resolved };
}

export interface FitGeometry {
  drawW: number;
  drawH: number;
  dx: number;
  dy: number;
}

export function fitToPage(
  imgWmm: number,
  imgHmm: number,
  pageWmm: number,
  pageHmm: number,
  margin: number,
): FitGeometry {
  const availW = pageWmm - margin * 2;
  const availH = pageHmm - margin * 2;
  const k = Math.min(availW / imgWmm, availH / imgHmm);
  const drawW = imgWmm * k;
  const drawH = imgHmm * k;
  return {
    drawW,
    drawH,
    dx: (pageWmm - drawW) / 2,
    dy: (pageHmm - drawH) / 2,
  };
}
