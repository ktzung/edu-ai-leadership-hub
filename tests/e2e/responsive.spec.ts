import { test, expect } from '@playwright/test';

// Chạy ở project mobile-360: không có cuộn ngang, menu thu gọn mở được.
const PAGES = ['/', '/academy/', '/academy/session/b1/', '/management/', '/management/M04/', '/teaching/', '/leadership/', '/lab/', '/lab/L04/', '/prompts/', '/resources/', '/legal/', '/portfolio/', '/help/', '/search/?q=bao%20cao'];

for (const p of PAGES) {
  test(`360 px không cuộn ngang: ${p}`, async ({ page }) => {
    await page.goto(p);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `trang ${p} rộng hơn màn hình ${overflow}px`).toBeLessThanOrEqual(1);
  });
}

test('menu thu gọn trên điện thoại mở được', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('.nav summary');
  await expect(menu).toBeVisible();
  await expect(page.locator('.nav ul')).toBeHidden();
  await menu.click();
  await expect(page.locator('.nav ul')).toBeVisible();
});
