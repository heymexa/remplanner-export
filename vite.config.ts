/// <reference types="vitest" />
import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@app': resolve(__dirname, 'src/app'),
      '@widgets': resolve(__dirname, 'src/widgets'),
      '@features': resolve(__dirname, 'src/features'),
      '@entities': resolve(__dirname, 'src/entities'),
      '@shared': resolve(__dirname, 'src/shared'),
    },
  },
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'RemPlanner — экспорт чертежа в PNG/PDF/SVG',
        namespace: 'remplanner.export',
        description:
          'Экспорт чертежа из RemPlanner в PNG, растровый PDF, векторный PDF или SVG',
        match: ['https://remplanner.ru/planner/*'],
        'run-at': 'document-idle',
        updateURL:
          'https://github.com/heymexa/remplanner-export/releases/download/latest/remplanner-export.user.js',
        downloadURL:
          'https://github.com/heymexa/remplanner-export/releases/download/latest/remplanner-export.user.js',
        supportURL: 'https://github.com/heymexa/remplanner-export/issues',
        homepageURL: 'https://github.com/heymexa/remplanner-export',
      },
      build: {
        fileName: 'remplanner-export.user.js',
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
