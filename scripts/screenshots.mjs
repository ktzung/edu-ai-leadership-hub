// Chụp ảnh màn hình các trang chính để rà soát trực quan (desktop, 360 px, nền tối, bản in PDF).
// Cần máy chủ preview đang chạy: npx astro preview --port 4321
// Chạy: node scripts/screenshots.mjs [thư mục ra]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const out = process.argv[2] ?? 'test-results/screenshots';
mkdirSync(out, { recursive: true });
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4321';
const PAGES = [
  ['home', '/'],
  ['academy', '/academy/'],
  ['session-b4', '/academy/session/b4/'],
  ['m04', '/management/M04/'],
  ['lab-l04', '/lab/L04/'],
  ['prompts', '/prompts/'],
  ['legal', '/legal/?q=NĐ%2013/2023'],
  ['teaching', '/teaching/'],
  ['portfolio', '/portfolio/'],
  ['leadership', '/leadership/'],
];
const browser = await chromium.launch();
for (const [name, url] of PAGES) {
  for (const [vp, size] of [['desktop', { width: 1280, height: 900 }], ['m360', { width: 360, height: 780 }]]) {
    const page = await browser.newPage({ viewport: size, locale: 'vi-VN' });
    await page.goto(BASE + url);
    if (name === 'lab-l04') await page.getByRole('button', { name: 'Nạp dữ liệu mẫu' }).click();
    await page.screenshot({ path: path.join(out, `${name}-${vp}.png`), fullPage: vp === 'm360' ? false : true });
    await page.close();
  }
}
const dark = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await dark.goto(BASE + '/management/M04/');
await dark.getByRole('button', { name: 'Nền tối' }).click();
await dark.screenshot({ path: path.join(out, 'm04-dark.png') });
const pr = await browser.newPage();
await pr.goto(BASE + '/management/M04/');
await pr.pdf({ path: path.join(out, 'm04-print.pdf'), format: 'A4', printBackground: true });
await browser.close();
console.log('Đã chụp vào', out);
