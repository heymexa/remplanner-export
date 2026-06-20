import type { JsPdfInstance } from '@shared/types';

type JsPdfCtor = new (options?: unknown) => JsPdfInstance;

/**
 * jsPDF и svg2pdf подключаются через @require в манифесте юзерскрипта
 * (см. vite.config.ts). Менеджер загружает их в контекст скрипта, поэтому
 * конструктор доступен в `window` напрямую — без инъекции <script> в страницу.
 */
export function getJsPdfCtor(): JsPdfCtor | undefined {
  return window.jspdf?.jsPDF ?? (window.jsPDF as JsPdfCtor | undefined);
}

/** svg2pdf регистрирует метод `svg` на jsPDF.API при загрузке. */
export function isSvg2PdfReady(): boolean {
  const Ctor = getJsPdfCtor() as
    | (JsPdfCtor & { API?: { svg?: unknown } })
    | undefined;
  return Boolean(Ctor && typeof Ctor.API?.svg === 'function');
}
