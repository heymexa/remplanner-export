export function loadScript(src: string, name: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Не удалось загрузить ${name} с CDN.`));
    document.head.appendChild(s);
  });
}
