import { describe, expect, it } from 'vitest';
import { normalizeHtml, normalizeText } from '../../src/integrations/vi-terms.mjs';

describe('Chuẩn hóa thuật ngữ thuần Việt', () => {
  it('thay thuật ngữ tiếng Anh trong chữ hiển thị', () => {
    expect(normalizeText('Mở Lab L04 và dùng Prompt mẫu')).toBe('Mở Phòng thực hành L04 và dùng Câu lệnh mẫu');
    expect(normalizeText('Đóng gói AI Skill có Checklist và Rubric')).toBe('Đóng gói Kỹ năng AI có Bảng kiểm và Tiêu chí đánh giá');
    expect(normalizeText('Thêm quick win 30 ngày')).toBe('Thêm thắng lợi nhanh 30 ngày');
    expect(normalizeText('AI Lab')).toBe('Phòng thực hành');
    expect(normalizeText('Resource Center')).toBe('Sổ tay & Tài liệu');
  });
  it('không lặp nghĩa khi đã có tiếng Việt kèm chú thích', () => {
    expect(normalizeText('Hồ sơ sản phẩm (Portfolio)')).toBe('Hồ sơ sản phẩm');
    expect(normalizeText('Kỹ năng AI (AI Skill)')).toBe('Kỹ năng AI');
  });
  it('thay khẩu ngữ mô tả ảo giác AI bằng văn phong chuẩn', () => {
    expect(normalizeText('Không dùng AI để bịa số liệu')).toBe('Không dùng AI để tự tạo số liệu');
    expect(normalizeText('số hiệu văn bản bịa.')).toBe('số hiệu văn bản không có thật.');
    expect(normalizeText('Đăng “Tin bịa đặt”')).toBe('Đăng “Tin sai sự thật”');
  });
  it('gỡ ghi chú nội bộ của người biên soạn', () => {
    expect(normalizeText('Năm trụ cột (giữ theo slide gốc, sửa cách dùng TT 18):')).toBe('Năm trụ cột:');
    expect(normalizeText('HIỆU CHỈNH về TT 18/2026')).toBe('Cập nhật về TT 18/2026');
  });
  it('giữ nguyên mã, đường dẫn, thuộc tính và vùng mã nguồn', () => {
    const html = '<a href="/lab/L04/" data-type="lab">Lab L04</a><textarea>Prompt gốc</textarea><code>Dashboard</code><p>HS_DEMO</p>';
    expect(normalizeHtml(html)).toBe('<a href="/lab/L04/" data-type="lab">Phòng thực hành L04</a><textarea>Prompt gốc</textarea><code>Dashboard</code><p>HS_DEMO</p>');
  });
  it('không đụng vào script', () => {
    const html = '<script>const t = "Lab";</script><span>Lab</span>';
    expect(normalizeHtml(html)).toBe('<script>const t = "Lab";</script><span>Phòng thực hành</span>');
  });
  it('vẫn xử lý đúng sau CSS có truy vấn khoảng (width<760px)', () => {
    const html = '<style>@media (width<760px){a{color:red}}</style><p>App Center</p>';
    expect(normalizeHtml(html)).toBe('<style>@media (width<760px){a{color:red}}</style><p>Danh mục ứng dụng</p>');
  });
});
