import { panelStyles } from './styles';

export const panelTemplate = `
  <style>${panelStyles}</style>
  <button class="close" title="Скрыть">×</button>
  <h4>Экспорт чертежа</h4>

  <label>Формат</label>
  <select id="rp-format">
    <option value="png" selected>PNG</option>
    <option value="pdf">PDF (растровый)</option>
    <option value="pdfv">PDF (векторный)</option>
    <option value="svg">SVG</option>
  </select>

  <div id="rp-raster-group">
    <label>Масштаб рендеринга</label>
    <select id="rp-scale">
      <option value="0.5">0.5× (мелко)</option>
      <option value="1">1× (как на экране)</option>
      <option value="2" selected>2× (читаемо)</option>
      <option value="3">3×</option>
      <option value="4">4× (для печати)</option>
      <option value="custom">Произвольный…</option>
    </select>
    <div class="row" id="rp-custom-row" style="display:none">
      <div>
        <label>Своё значение</label>
        <input type="number" id="rp-scale-custom" min="0.1" max="20" step="0.1" value="2">
      </div>
    </div>
  </div>

  <label>Поля вокруг чертежа, px</label>
  <input type="number" id="rp-padding" min="0" max="500" step="10" value="20">

  <label>Фон</label>
  <select id="rp-bg">
    <option value="#ffffff" selected>Белый</option>
    <option value="transparent">Прозрачный</option>
  </select>

  <div class="group hidden" id="rp-pdf-group">
    <label>Размер страницы</label>
    <select id="rp-page">
      <option value="auto" selected>Авто (по чертежу)</option>
      <option value="a4">A4 (210×297 мм)</option>
      <option value="a3">A3 (297×420 мм)</option>
      <option value="a2">A2 (420×594 мм)</option>
      <option value="a1">A1 (594×841 мм)</option>
      <option value="letter">Letter</option>
    </select>

    <label>Ориентация</label>
    <select id="rp-orient">
      <option value="auto" selected>Авто</option>
      <option value="portrait">Портретная</option>
      <option value="landscape">Альбомная</option>
    </select>

    <label id="rp-quality-label">Качество (JPEG в PDF)</label>
    <select id="rp-quality">
      <option value="png">PNG без сжатия (крупный файл)</option>
      <option value="0.95" selected>Высокое (JPEG 95%)</option>
      <option value="0.85">Среднее (JPEG 85%)</option>
      <option value="0.7">Компактное (JPEG 70%)</option>
    </select>
  </div>

  <button id="rp-go" class="primary">Сохранить PNG</button>
  <div class="status" id="rp-status"></div>
  <div class="hint">SVG — векторный, открывается в браузере и редакторах. PDF (вектор) — масштабируется без потерь. Растровый — точно как на экране.</div>
`;
