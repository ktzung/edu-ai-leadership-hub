import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test.describe('Trang chủ và hành trình chọn vai trò', () => {
  test('nhập nhu cầu "giảm báo cáo tuần lặp" → gợi ý bài M04', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Cấp học', { exact: true }).selectOption('THCS');
    await page.getByLabel('Vai trò', { exact: true }).selectOption('PHT');
    await page.getByLabel(/Việc bạn muốn giải quyết/).fill('giảm báo cáo tuần lặp');
    await page.getByRole('button', { name: 'Gợi ý cho tôi' }).click();
    const recs = page.locator('#recs');
    await expect(recs.getByRole('link', { name: 'Báo cáo tuần không nhập lại', exact: true })).toBeVisible();
    await expect(recs.locator('ol li').first()).toContainText('Báo cáo tuần không nhập lại');
    await expect(recs).toContainText('M04 Báo cáo');
    // Lựa chọn được nhớ sau khi tải lại
    await page.reload();
    await expect(page.getByLabel('Cấp học', { exact: true })).toHaveValue('THCS');
  });
  test('bỏ qua khảo sát vẫn xem được mọi không gian', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Bỏ qua, xem tất cả' }).click();
    await expect(page.locator('#recs')).toContainText('Đã bỏ qua khảo sát');
    await expect(page.getByRole('link', { name: 'Bài dạy' }).first()).toBeVisible();
  });
});

test.describe('Tìm kiếm có/không dấu', () => {
  test('không dấu tìm ra bài có dấu', async ({ page }) => {
    await page.goto('/search/?q=bao%20cao%20tuan');
    await expect(page.locator('#search-results li').first()).toContainText('Báo cáo tuần không nhập lại');
  });
  test('lọc theo loại, rỗng có hướng dẫn, xóa bộ lọc khôi phục', async ({ page }) => {
    await page.goto('/search/?q=RACI');
    await expect(page.locator('#search-results li').first()).toBeVisible();
    await page.getByLabel('Loại').selectOption('legal');
    await expect(page.locator('#search-status')).toContainText('Không có kết quả');
    await page.getByRole('button', { name: 'Xóa bộ lọc' }).click();
    await expect(page.getByLabel('Loại')).toHaveValue('');
  });
});

test('Văn bản hết hiệu lực: tra NĐ 13/2023 có cảnh báo và dẫn nguồn mới (R18-G07)', async ({ page }) => {
  await page.goto('/legal/');
  await page.getByLabel('Tìm theo số hiệu hoặc tên').fill('NĐ 13/2023');
  const alert = page.locator('#legal-alert');
  await expect(alert).toContainText('hết hiệu lực từ 01/01/2026');
  await expect(alert).toContainText('91/2025/QH15');
  await expect(alert).toContainText('356/2025/NĐ-CP');
  await expect(page.locator('#legal-table tbody tr:not([hidden])')).toHaveCount(1);
});

test.describe('Bài M04 – 10 cấu phần', () => {
  test('mục lục đủ 10 phần, câu hỏi có phản hồi, đánh dấu đã học được lưu', async ({ page }) => {
    await page.goto('/management/M04/');
    await expect(page.locator('.sidebar ol').first().locator('li')).toHaveCount(10);
    const q1 = page.locator('.quiz fieldset').first();
    await q1.getByLabel(/coi tổ E là 0/).check();
    await expect(q1.locator('.feedback')).toContainText('Chưa đúng');
    await q1.getByLabel(/ghi rõ tổ E chưa nộp/).check();
    await expect(q1.locator('.feedback')).toContainText('Đúng');
    await page.getByRole('button', { name: 'Đánh dấu đã học' }).click();
    await page.reload();
    await expect(page.locator('[data-done]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('Chưa có người duyệt pháp lý').first()).toBeVisible();
  });
});

test.describe('Lab L04 – báo cáo tuần (mục 08)', () => {
  test('dữ liệu mẫu, từ chối HT > KH, sửa A → 32/36, CSV giữ tổ thiếu (R18-G04)', async ({ page }) => {
    await page.goto('/lab/L04/');
    await page.getByRole('button', { name: 'Làm lại từ đầu' }).click();
    await page.getByRole('button', { name: 'Nạp dữ liệu mẫu' }).click();
    await expect(page.locator('[data-k="submission"]')).toHaveText('4/5 = 80,0%');
    await expect(page.locator('[data-k="completion"]')).toHaveText('31/36 = 86,1%');
    await expect(page.locator('[data-k="missing"]')).toHaveText('E');

    await page.getByLabel(/^Tổ/).selectOption('E');
    await page.getByLabel('Số việc kế hoạch').fill('10');
    await page.getByLabel('Số việc hoàn thành').fill('12');
    await page.getByRole('button', { name: 'Gửi báo cáo' }).click();
    await expect(page.locator('[data-errors]')).toContainText('lớn hơn kế hoạch');
    await expect(page.locator('[data-k="missing"]')).toHaveText('E');

    const a = page.getByLabel('Hoàn thành dòng 1');
    await a.fill('11');
    await a.press('Tab');
    await expect(page.locator('[data-k="completion"]')).toHaveText('32/36 = 88,9%');

    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Xuất CSV' }).click()]);
    const csv = readFileSync((await download.path())!, 'utf8').replace(/^\uFEFF/, '');
    expect(csv).toContain('T15,A,12,11,Đã nộp,');
    expect(csv).toContain('T15,E,,,Chưa nộp,');

    await page.getByRole('button', { name: 'Bản nháp báo cáo' }).click();
    await expect(page.locator('[data-draft]')).toHaveValue(/BẢN NHÁP – chưa duyệt/);
  });
  test('vẫn chạy khi mất mạng sau khi tải trang (R18-G12)', async ({ page, context }) => {
    await page.goto('/lab/L04/');
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Nạp dữ liệu mẫu' }).click();
    await expect(page.locator('[data-k="completion"]')).toHaveText('31/36 = 86,1%');
    await context.setOffline(false);
  });
});

test.describe('Prompt – chặn dữ liệu nhận dạng (R18-G08)', () => {
  test('ví dụ giả lập cho sao chép; thêm SĐT thì chặn; họ tên cần xác nhận', async ({ page }) => {
    await page.goto('/prompts/');
    const card = page.locator('[data-prompt="p-r02"]');
    await card.getByRole('button', { name: 'Điền ví dụ giả lập' }).click();
    await expect(card.locator('[data-gate]')).toContainText('Có thể sao chép');
    await expect(card.locator('[data-out]')).toHaveValue(/Tổ \| Kế hoạch/);
    const table = card.getByLabel(/Bảng dữ liệu/);
    await table.fill('A | 12 | 10 | Đã nộp | liên hệ 0912 345 678');
    await expect(card.locator('[data-gate]')).toContainText('Chưa sao chép được');
    await expect(card.locator('[data-copy]')).toHaveAttribute('aria-disabled', 'true');
    await table.fill('A | 12 | 10 | GV Trần Thị Bình phụ trách');
    await expect(card.locator('[data-gate]')).toContainText('họ tên');
    await card.getByLabel(/xác nhận tên người/).check();
    await expect(card.locator('[data-gate]')).toContainText('Có thể sao chép');
  });
});

test('Portfolio: 80 và 90 cho 86; thiếu sản phẩm không tính 0 (R18-G13)', async ({ page }) => {
  await page.goto('/portfolio/');
  await page.getByRole('button', { name: /Ví dụ: P1–P6 = 80/ }).click();
  await expect(page.locator('[data-total]')).toHaveText('86');
  await page.getByLabel('P3', { exact: true }).fill('');
  await page.getByRole('button', { name: 'Tính điểm' }).click();
  await expect(page.locator('[data-score]')).toContainText('còn thiếu P3');
});

test('Teaching Studio: lọc nhiều điều kiện, rỗng, xóa bộ lọc (R18-G03)', async ({ page }) => {
  await page.goto('/teaching/');
  const visible = page.locator('#studio-items [data-row]:not([hidden])');
  await expect(visible).toHaveCount(100);
  await page.getByLabel('Cấp học').selectOption('MN');
  await expect(visible).toHaveCount(10);
  await expect(page.getByLabel('Lớp / độ tuổi').locator('option')).toHaveCount(4);
  await page.getByLabel('Môn / hoạt động').selectOption('Phát triển ngôn ngữ');
  await expect(visible).toHaveCount(2);
  await expect(visible.first()).not.toContainText('THPT');
  await page.getByLabel('Chủ đề hoặc vấn đề sư phạm').fill('dao ham');
  await expect(page.locator('#sf-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await expect(visible).toHaveCount(100);
});

test('Buổi 4: điểm hiệu chỉnh pháp lý và lọc biến thể cấp học', async ({ page }) => {
  await page.goto('/academy/session/b4/');
  await expect(page.locator('#corr-h + ul')).toContainText('Luật 91/2025/QH15');
  await page.getByLabel('Hiển thị cấp học').selectOption('THPT');
  await expect(page.locator('[data-variants] [data-level]:not([hidden])')).toHaveCount(1);
  await expect(page.locator('[data-variants] [data-level="THPT"]')).toContainText('lớp 12');
});

test('Bàn phím: liên kết bỏ qua đến nội dung chính', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Bỏ qua, đến nội dung chính' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('Bản in: ẩn menu, hiện nội dung bài', async ({ page }) => {
  await page.goto('/management/M04/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('.sidebar')).toBeHidden();
  await expect(page.getByRole('heading', { name: '5. Cầm tay chỉ việc' })).toBeVisible();
});
