import { describe, it, expect } from 'vitest';
import {
  extractSampleSchoolName,
  checkProfilePii,
  extractProductSection,
  buildPersonalizedMarkdown,
  buildPersonalizedWordHtml,
  buildPersonalizedPrompt,
  type SampleMetaForPersonalize,
  type SchoolProfile,
} from '../../src/lib/samplePersonalizer';

const META: SampleMetaForPersonalize = {
  id: 'smp-ss-b1--mn',
  title: 'Phiếu P1 mầm non – Trường Mầm non Hoa Sen',
  level: 'MN',
  levelLabel: 'Mầm non',
  productType: 'Phiếu tự đánh giá CĐS mầm non (P1)',
  school: 'Trường Mầm non Hoa Sen, xã Thanh Xuân (hư cấu), 12 nhóm lớp, 340 trẻ',
  aiLevel: 0,
  aiLevelLabel: 'Mức 0 · Không dùng AI',
  portfolioId: 'P1',
  roles: ['HT', 'PHT'],
  reviewChecklist: ['Có đủ 10 minh chứng theo QĐ 3276', 'Không lộ ảnh hay tên trẻ'],
  commonMistakes: ['Dùng nhầm QĐ 1904 làm chuẩn CĐS mầm non'],
};

const RAW_BODY = `## 1. Bối cảnh
Trường Mầm non Hoa Sen có 2 điểm trường.

## 2. Sản phẩm mẫu
**PHIẾU P1 – Trường Mầm non Hoa Sen**
| STT | Nội dung | Trạng thái |
|---|---|---|
| 1 | Kế hoạch CĐS | Có |

## 3. Vì sao mẫu này đạt
Đủ 10 minh chứng.`;

const PROFILE: SchoolProfile = {
  schoolName: 'Trường Mầm non Hưng Bình',
  location: 'TP Vinh, 2 điểm trường',
  scale: '14 nhóm lớp, 390 trẻ, 32 GV',
  authorName: 'PHT Chuyên môn',
  approverName: 'Hiệu trưởng',
  dateStr: '17/12/2026',
  extraContext: 'Điểm lẻ cách 4 km, sóng yếu',
};

describe('samplePersonalizer', () => {
  it('trích đúng tên trường hư cấu từ trường school', () => {
    expect(extractSampleSchoolName(META.school)).toBe('Trường Mầm non Hoa Sen');
    expect(extractSampleSchoolName('Trường THCS Minh Họa (hư cấu), 20 lớp')).toBe('Trường THCS Minh Họa');
  });

  it('trích đúng mục 2 Sản phẩm mẫu', () => {
    const sec = extractProductSection(RAW_BODY);
    expect(sec).toContain('PHIẾU P1');
    expect(sec).not.toContain('## 1. Bối cảnh');
    expect(sec).not.toContain('## 3. Vì sao mẫu này đạt');
  });

  it('phát hiện và chặn SĐT, CCCD, email trong thông tin trường nhập vào', () => {
    const clean = checkProfilePii(PROFILE);
    expect(clean.blocking).toHaveLength(0);

    const withPhone = checkProfilePii({ ...PROFILE, extraContext: 'Liên hệ cô Lan 0912345678' });
    expect(withPhone.blocking.some((f) => f.type === 'phone')).toBe(true);

    const withCccd = checkProfilePii({ ...PROFILE, authorName: 'CCCD 040199001234' });
    expect(withCccd.blocking.some((f) => f.type === 'cccd')).toBe(true);
  });

  it('tạo bản Markdown cá nhân hóa thay tên trường mẫu, giữ bảng và chèn checklist', () => {
    const md = buildPersonalizedMarkdown(META, RAW_BODY, PROFILE);
    expect(md).toContain('TRƯỜNG MẦM NON HƯNG BÌNH');
    expect(md).toContain('PHIẾU P1 – Trường Mầm non Hưng Bình');
    expect(md).not.toContain('Trường Mầm non Hoa Sen');
    expect(md).toContain('| 1 | Kế hoạch CĐS | Có |');
    expect(md).toContain('- [ ] Có đủ 10 minh chứng theo QĐ 3276');
    expect(md).toContain('Điểm lẻ cách 4 km, sóng yếu');
  });

  it('tạo tệp Word (.doc) HTML có BOM UTF-8, tên trường mới và khung ký duyệt', () => {
    const html = buildPersonalizedWordHtml(META, '<h2>2. Sản phẩm mẫu</h2><p>Của Trường Mầm non Hoa Sen</p>', PROFILE);
    expect(html.startsWith('\uFEFF<!DOCTYPE html>')).toBe(true);
    expect(html).toContain('Trường Mầm non Hưng Bình');
    expect(html).not.toContain('Trường Mầm non Hoa Sen');
    expect(html).toContain('NGƯỜI LẬP');
    expect(html).toContain('NGƯỜI PHÊ DUYỆT');
    expect(html).toContain('text-align: justify');
  });

  it('sinh câu lệnh Prompt R-C-T-I-F cá nhân hóa có đủ rào chắn pháp lý và cảnh báo Mức 0', () => {
    const prompt = buildPersonalizedPrompt(META, RAW_BODY, PROFILE);
    expect(prompt).toContain('LƯU Ý AN TOÀN');
    expect(prompt).toContain('Trường Mầm non Hưng Bình');
    expect(prompt).toContain('Luật 91/2025/QH15');
    expect(prompt).toContain('Dùng nhầm QĐ 1904');
    expect(prompt).toContain('[CẦN TRƯỜNG ĐIỀN]');
  });
});
