// @ts-check
import { defineConfig } from 'astro/config';
import viTerms from './src/integrations/vi-terms.mjs';

// BASE_PATH cho phép build vào thư mục con (ví dụ GitHub Pages /edu-ai-leadership-hub/).
// Mặc định "/" để chạy cục bộ.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [viTerms()],
  server: { port: 4321, host: '127.0.0.1' },
});
