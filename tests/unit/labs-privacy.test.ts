import { describe, expect, it } from 'vitest';
import {
  DATA_ITEMS,
  GOLDEN_RULES,
  LEGAL_NOTE,
  MESSAGES,
  SHARE_CASES,
  TRAP_WARNING,
  buildMarkdown,
  emptyState,
  gradeClassification,
  gradeMessage,
  gradeShare,
  type Zone,
} from '../../src/lib/labs/privacy';

describe('L06 – phân loại dữ liệu', () => {
  it('có đúng 10 loại, đủ 3 vùng, mỗi mục có giải thích và căn cứ', () => {
    expect(DATA_ITEMS).toHaveLength(10);
    expect(new Set(DATA_ITEMS.map((d) => d.answer))).toEqual(new Set(['cong-khai', 'noi-bo', 'nhay-cam']));
    expect(DATA_ITEMS.every((d) => d.why.length > 20 && d.basis.length > 5)).toBe(true);
  });
  it('mục nhạy cảm chỉ dựa vào Điều 4 NĐ 356/2025/NĐ-CP; không dẫn NĐ 13/2023', () => {
    for (const d of DATA_ITEMS.filter((x) => x.answer === 'nhay-cam')) expect(d.basis).toMatch(/^Điều 4 NĐ 356\/2025\/NĐ-CP/);
    expect(JSON.stringify(DATA_ITEMS) + LEGAL_NOTE).not.toMatch(/13\/2023/);
    expect(LEGAL_NOTE).toMatch(/chưa qua người duyệt pháp lý/);
    expect(LEGAL_NOTE).toMatch(/91\/2025\/QH15/);
  });
  it('chấm đúng/sai có giải thích', () => {
    const all = Object.fromEntries(DATA_ITEMS.map((d) => [d.id, d.answer])) as Record<string, Zone>;
    expect(gradeClassification(all).correct).toBe(10);
    const g = gradeClassification({ ...all, D06: 'cong-khai', D01: undefined });
    expect(g.correct).toBe(8);
    expect(g.answered).toBe(9);
    const d06 = g.results.find((r) => r.item.id === 'D06')!;
    expect(d06.correct).toBe(false);
    expect(d06.feedback).toMatch(/Riêng tư – nhạy cảm/);
    expect(d06.feedback).toMatch(/sự cố dữ liệu/);
    expect(g.results.find((r) => r.item.id === 'D01')!.feedback).toBe('Chưa xếp.');
  });
});

describe('L06 – quyền chia sẻ theo đặc quyền tối thiểu', () => {
  it('4 tình huống, dùng đủ 3 phạm vi', () => {
    expect(SHARE_CASES).toHaveLength(4);
    expect(new Set(SHARE_CASES.map((c) => c.scope))).toEqual(new Set(['anyone', 'domain', 'specific']));
  });
  it('đúng, quá rộng, quá chặt, chưa chọn', () => {
    expect(gradeShare('S3', 'specific', 'viewer').verdict).toBe('dung');
    expect(gradeShare('S3', 'anyone', 'viewer').verdict).toBe('qua-rong');
    expect(gradeShare('S3', 'specific', 'editor').verdict).toBe('qua-rong');
    expect(gradeShare('S4', 'specific', 'viewer').verdict).toBe('qua-chat');
    expect(gradeShare('S2', 'specific', 'editor').verdict).toBe('qua-rong'); // quyền cao hơn dù phạm vi hẹp hơn
    expect(gradeShare('S1', 'anyone', 'editor').message).toMatch(/cao hơn cần thiết/);
    expect(gradeShare('S1').verdict).toBe('chua-chon');
    expect(() => gradeShare('S9', 'anyone', 'viewer')).toThrow();
  });
});

describe('L06 – nhận diện lừa đảo', () => {
  it('5 tin: 3 lừa đảo (Sở GD&ĐT, ngân hàng, cấp cứu) và 2 hợp lệ', () => {
    expect(MESSAGES).toHaveLength(5);
    expect(MESSAGES.filter((m) => m.scam)).toHaveLength(3);
    expect(MESSAGES.filter((m) => m.scam).every((m) => m.signs.length >= 2)).toBe(true);
    expect(MESSAGES.filter((m) => !m.scam).every((m) => m.signs.length === 0)).toBe(true);
    expect(MESSAGES.map((m) => m.from + m.body).join(' ')).toMatch(/Sở GD&ĐT[\s\S]*lương[\s\S]*cấp cứu/);
  });
  it('chấm nhận định và dấu hiệu', () => {
    const ok = gradeMessage('M3', 'lua-dao', ['money', 'emotion', 'isolate']);
    expect(ok.passed).toBe(true);
    expect(ok.missed).toEqual(['sender', 'urgent']);
    expect(ok.feedback).toMatch(/bỏ sót/);
    expect(gradeMessage('M3', 'lua-dao', ['money']).passed).toBe(false); // chỉ 1 dấu hiệu
    expect(gradeMessage('M1', 'hop-le', []).verdictCorrect).toBe(false);
    expect(gradeMessage('M4', 'hop-le', []).passed).toBe(true);
    const over = gradeMessage('M5', 'lua-dao', ['urgent']);
    expect(over.passed).toBe(false);
    expect(over.wrong).toEqual(['urgent']);
    expect(over.feedback).toMatch(/cảnh giác quá mức/);
    expect(gradeMessage('M2').feedback).toMatch(/Chưa chọn/);
  });
  it('cảnh báo bẫy đúng thông điệp', () => {
    expect(TRAP_WARNING).toMatch(/đây là bẫy mô phỏng, đừng nhập mật khẩu thật/i);
  });
});

describe('L06 – báo cáo Markdown', () => {
  it('xuất đủ 4 phần, không chứa mật khẩu, có ghi chú pháp lý', () => {
    const s = emptyState();
    s.classify = { D01: 'cong-khai', D06: 'noi-bo' };
    s.share = { S3: { scope: 'specific', role: 'viewer' } };
    s.phish = { M1: { verdict: 'lua-dao', signs: ['link', 'credential'] } };
    s.checklist = { mfa: true };
    s.trapHits = 2;
    const md = buildMarkdown(s, '16/12/2026 09:00');
    expect(md).toMatch(/## 1\. Phân loại dữ liệu: 1\/10 đúng/);
    expect(md).toMatch(/## 2\. Quyền chia sẻ: 1\/4/);
    expect(md).toMatch(/## 3\. Nhận diện lừa đảo: 1\/5 đạt/);
    expect(md).toMatch(/## 4\. Bốn nguyên tắc vàng: 1\/4/);
    expect(md).toMatch(/chưa qua người duyệt pháp lý/);
    expect(md).toMatch(/không đọc, không lưu/);
    expect(GOLDEN_RULES.map((g) => g.id)).toEqual(['mfa', 'least', 'backup', 'wifi']);
    expect(md).toMatch(/3-2-1/);
  });
});
