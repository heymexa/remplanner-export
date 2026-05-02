# RemPlanner Export

UserScript для [RemPlanner](https://remplanner.ru/), добавляющий на страницу редактора панель экспорта чертежа в **PNG**, **PDF (растровый/векторный)** и **SVG**.

## 📋 Prerequisites

- **Node.js**: `>=20`
- **npm**: `>=10`
- **Tampermonkey** / **Violentmonkey** / **Greasemonkey** в браузере

## 🚀 Quick Start

### Установка готового скрипта

> **Прямая ссылка для установки** (требуется Tampermonkey/Violentmonkey/Greasemonkey):
> [`remplanner-export.user.js`](https://github.com/heymexa/remplanner-export/releases/download/latest/remplanner-export.user.js)

1. Установите менеджер пользовательских скриптов в браузер.
2. Откройте ссылку выше — менеджер предложит установить скрипт.
3. Перейдите в любой проект на `https://remplanner.ru/planner/*` — в правом верхнем углу появится панель **«Экспорт чертежа»**.

Файл собирается автоматически из `main` через [GitHub Actions](.github/workflows/release.yml) и публикуется в [release `latest`](https://github.com/heymexa/remplanner-export/releases/tag/latest). В заголовке скрипта прописаны `@updateURL` / `@downloadURL`, поэтому Tampermonkey будет периодически проверять обновления сам.

### Локальная сборка

```sh
npm install && npm run build
# dist/remplanner-export.user.js
```

### Использование

1. Выберите формат: PNG, PDF (растровый), PDF (векторный) или SVG.
2. При необходимости настройте поля, фон, масштаб, размер страницы и качество.
3. Нажмите кнопку «Сохранить …» — файл будет скачан в браузере.

| Формат | Когда выбирать |
|---|---|
| **PNG** | Быстрый снимок чертежа, картинка в чате/документе |
| **PDF (растровый)** | Печать «как на экране», точное соответствие отображению |
| **PDF (векторный)** | Печать без потерь, масштабирование на любой размер |
| **SVG** | Дальнейшее редактирование в Inkscape / Illustrator / Figma |

## ⚙️ Как это работает

1. Скрипт находит на странице корневой `<svg id="main_svg">` с чертежом.
2. Клонирует его, рассчитывает `viewBox` по `getBBox()` с учётом отступа и инлайнит вычисленные стили (чтобы экспорт не зависел от внешнего CSS).
3. В зависимости от выбранного формата:
   - **SVG** — сериализует клон и отдаёт как файл.
   - **PNG** — рендерит клон через `<img>` в `<canvas>` с заданным масштабом и сохраняет PNG.
   - **PDF (растровый)** — то же, что PNG, но добавляет картинку в PDF через [`jsPDF`](https://github.com/parallax/jsPDF).
   - **PDF (векторный)** — рисует клон в PDF через [`svg2pdf.js`](https://github.com/yWorks/svg2pdf.js) поверх `jsPDF`.
4. `jsPDF` и `svg2pdf` подгружаются с CDN по требованию, поэтому они не входят в бандл и не «весят» в установленном UserScript.

### Алгоритм страницы

- `Размер страницы = auto` — страница расширяется под чертёж (`+ 10 мм` со всех сторон).
- `Ориентация = auto` — выбирается портретная/альбомная по соотношению сторон чертежа.
- `Поля 5 мм` — внутренний отступ от края страницы PDF, изображение центрируется.

## 🏗️ Project Structure

Архитектура — **Feature-Sliced Design**:

```
remplanner-export/
├── src/
│   ├── main.ts                       # Entry point UserScript
│   ├── app/
│   │   └── init.ts                   # Инициализация: монтаж панели
│   ├── widgets/
│   │   └── export-panel/             # UI панели + сбор настроек формы
│   │       ├── ExportPanel.ts
│   │       ├── template.ts
│   │       └── styles.ts
│   ├── features/
│   │   ├── export-png/               # Экспорт в PNG
│   │   ├── export-pdf-raster/        # Экспорт в растровый PDF
│   │   ├── export-pdf-vector/        # Экспорт в векторный PDF
│   │   └── export-svg/               # Экспорт в SVG
│   ├── entities/
│   │   └── drawing/                  # Подготовка SVG-клона и инлайн стилей
│   └── shared/
│       ├── config/                   # Константы (CDN, размеры страниц)
│       ├── lib/                      # Утилиты (canvas, download, pdf-page, …)
│       └── types/                    # Общие TypeScript-типы
├── tests/
│   └── pdf-page.test.ts              # Unit-тесты расчётов страницы
├── vite.config.ts                    # Vite + vite-plugin-monkey
├── tsconfig.json
├── .eslintrc.cjs
└── .prettierrc
```

## 🛠️ Development

### Installation

```sh
npm install
```

### Commands

```sh
npm run dev          # Запуск Vite в режиме UserScript-разработки
npm run build        # Сборка dist/remplanner-export.user.js
npm run typecheck    # Проверка типов TypeScript
npm run lint         # ESLint
npm run lint:fix     # ESLint с автофиксом
npm run format       # Prettier
npm test             # Запуск unit-тестов (vitest)
npm run test:watch   # Vitest в watch-режиме
```

### Dev-режим

`npm run dev` поднимает Vite-сервер. `vite-plugin-monkey` сам положит на странице установочный UserScript-«заглушку», который грузит скрипт с dev-сервера и поддерживает HMR на странице RemPlanner. Открывайте раздел planner — панель будет обновляться без переустановки скрипта.

### Сборка production-скрипта

```sh
npm run build
```

В `dist/remplanner-export.user.js` появится готовый UserScript с заголовком `==UserScript==` и всеми зависимостями.

## 📦 Подключаемые библиотеки (CDN)

| Библиотека | Зачем | URL |
|---|---|---|
| [`jspdf`](https://github.com/parallax/jsPDF) | Генерация PDF | `https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js` |
| [`svg2pdf.js`](https://github.com/yWorks/svg2pdf.js) | Векторный PDF из SVG | `https://unpkg.com/svg2pdf.js@2.2.3/dist/svg2pdf.umd.min.js` |

Они загружаются ленивым `loadScript(...)` только тогда, когда пользователь выбирает PDF-экспорт.

## 🔍 Code Quality

- **TypeScript** — строгая типизация (`"strict": true`)
- **ESLint** + **@typescript-eslint** — статический анализ
- **Prettier** — форматирование
- **Vitest** — unit-тесты
- **vite-plugin-monkey** — сборка UserScript

## 📚 Technology Stack

- **TypeScript 5** — type-safe JavaScript
- **Vite 5** — сборка и dev-сервер
- **vite-plugin-monkey** — генерация UserScript-обёртки и HMR
- **jsPDF + svg2pdf.js** — генерация PDF (загружаются с CDN при необходимости)
