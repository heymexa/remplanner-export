import { describe, expect, it } from 'vitest';
import { computePage, fitToPage } from '../src/shared/lib/pdf-page';

describe('computePage', () => {
  it('расширяет страницу под чертёж в режиме auto', () => {
    const result = computePage(100, 200, 'auto', 'auto');
    expect(result).toEqual({ pageWmm: 110, pageHmm: 210, orientation: 'portrait' });
  });

  it('подбирает альбомную ориентацию для широкого чертежа на A4', () => {
    const result = computePage(250, 100, 'a4', 'auto');
    expect(result.orientation).toBe('landscape');
    expect(result.pageWmm).toBeGreaterThan(result.pageHmm);
  });

  it('сохраняет портретную ориентацию для узкого чертежа на A4', () => {
    const result = computePage(100, 250, 'a4', 'auto');
    expect(result.orientation).toBe('portrait');
    expect(result.pageWmm).toBeLessThan(result.pageHmm);
  });

  it('явно указанная альбомная переворачивает стороны', () => {
    const result = computePage(100, 250, 'a4', 'landscape');
    expect(result.orientation).toBe('landscape');
    expect(result.pageWmm).toBe(297);
    expect(result.pageHmm).toBe(210);
  });
});

describe('fitToPage', () => {
  it('масштабирует чертёж под доступную область с учётом полей', () => {
    const fit = fitToPage(100, 200, 210, 297, 5);
    expect(fit.drawW).toBeCloseTo(143.5, 1);
    expect(fit.drawH).toBeCloseTo(287, 1);
    expect(fit.dx).toBeGreaterThan(0);
    expect(fit.dy).toBeCloseTo(5, 1);
  });

  it('центрирует изображение по более узкой стороне', () => {
    const fit = fitToPage(100, 100, 200, 300, 0);
    expect(fit.drawW).toBeCloseTo(200, 5);
    expect(fit.drawH).toBeCloseTo(200, 5);
    expect(fit.dx).toBeCloseTo(0, 5);
    expect(fit.dy).toBeCloseTo(50, 5);
  });
});
