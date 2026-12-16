import { describe, expect, it } from 'vitest';
import { gate } from '../../src/lib/pii';
import { NO_API_NOTE, PARTS, RULE_NOTE, SAMPLES, compose, emptyPrompt, missingParts, qualityChecks, score, toMarkdown, type Rctif } from '../../src/lib/labs/rctif';

const good = SAMPLES.filter((s) => s.kind === 'tot');
const bad = SAMPLES.filter((s) => s.kind === 'xau');

describe('L07 – thành phần R-C-T-I-F', () => {
  it('5 thành phần đúng thứ tự', () => {
    expect(PARTS.map((p) => p.letter).join('')).toBe('RCTIF');
  });
  it('báo thiếu và quá ngắn, kèm gợi ý', () => {
    const m = missingParts({ ...emptyPrompt(), role: 'Bạn là trợ lý soạn thảo.', task: 'Viết' });
    expect(m.map((x) => [x.part, x.problem])).toEqual([
      ['context', 'trong'],
      ['task', 'qua-ngan'],
      ['input', 'trong'],
      ['format', 'trong'],
    ]);
    expect(m.every((x) => x.hint.length > 10)).toBe(true);
    expect(missingParts(emptyPrompt())).toHaveLength(5);
  });
});

describe('L07 – chấm theo quy tắc', () => {
  it('nhận cả khi gõ không dấu', () => {
    const p: Rctif = {
      role: 'Ban la tro ly cho hieu truong',
      context: 'Truong tieu hoc hu cau, 20 lop',
      task: 'Soan 3 muc tieu cho ke hoach',
      input: 'Chi dung du lieu da cho, khong bia. Neu thieu thi hoi lai toi.',
      format: 'Bang 3 cot, toi da 200 tu',
    };
    expect(qualityChecks(p).every((c) => c.passed)).toBe(true);
  });
  it('từng quy tắc bắt đúng chỗ thiếu', () => {
    const base = good[0].prompt;
    const ids = (p: Rctif) => qualityChecks(p).filter((c) => !c.passed).map((c) => c.id);
    expect(ids({ ...base, task: 'Soạn kế hoạch bồi dưỡng năng lực số cho giáo viên' })).toEqual(['measurable']);
    expect(ids({ ...base, input: 'Nếu thiếu thông tin thì hỏi lại tôi.' })).toEqual(['no-fabricate']);
    expect(ids({ ...base, input: 'Không bịa số liệu.' })).toEqual(['ask-back']);
    expect(ids({ ...base, format: 'Viết bằng giọng trang trọng' })).toEqual(['format']);
    expect(ids({ ...base, context: 'Sắp tới có đợt bồi dưỡng.' })).toEqual(['context']);
  });
  it('3 mẫu tốt đạt đủ; 3 mẫu xấu thấp hơn và có giải thích lỗi', () => {
    expect(good).toHaveLength(3);
    expect(bad).toHaveLength(3);
    expect(new Set(good.map((s) => s.topic))).toEqual(new Set(['ke-hoach', 'bao-cao-to', 'truyen-thong']));
    expect(new Set(bad.map((s) => s.topic))).toEqual(new Set(['ke-hoach', 'bao-cao-to', 'truyen-thong']));
    for (const s of good) {
      const r = score(s.prompt);
      expect(r.complete, s.id).toBe(true);
      expect(r.passed, s.id).toBe(r.total);
    }
    for (const s of bad) {
      const r = score(s.prompt);
      expect(r.passed, s.id).toBeLessThanOrEqual(2);
      expect(r.complete, s.id).toBe(false);
      expect(s.notes.length, s.id).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('L07 – ghép, chặn dữ liệu nhận dạng, xuất', () => {
  it('ghép theo thứ tự, bỏ phần trống', () => {
    const t = compose({ ...emptyPrompt(), role: 'Bạn là trợ lý.', format: 'Bảng 3 cột.' });
    expect(t).toBe('Vai trò: Bạn là trợ lý.\n\nĐịnh dạng đầu ra: Bảng 3 cột.');
    expect(compose(emptyPrompt())).toBe('');
  });
  it('mẫu tốt qua gate(); mẫu xấu có số điện thoại bị chặn', () => {
    for (const s of good) expect(gate(compose(s.prompt)).allowed, s.id).toBe(true);
    const blocked = gate(compose(SAMPLES.find((s) => s.id === 'xau-bao-cao-to')!.prompt));
    expect(blocked.allowed).toBe(false);
    expect(blocked.findings.some((f) => f.type === 'phone')).toBe(true);
  });
  it('gate chặn email/CCCD và yêu cầu xác nhận họ tên giả lập', () => {
    const base = good[0].prompt;
    expect(gate(compose({ ...base, input: base.input + ' Gửi về gv@truong-demo.vn' })).allowed).toBe(false);
    expect(gate(compose({ ...base, input: base.input + ' CCCD 012345678901' })).allowed).toBe(false);
    const named = compose({ ...base, context: base.context + ' Tổ trưởng là cô Nguyễn Thị Lan.' });
    expect(gate(named).allowed).toBe(false);
    expect(gate(named, true).allowed).toBe(true);
  });
  it('Markdown có câu lệnh, kết quả kiểm và ghi chú không gọi API', () => {
    const md = toMarkdown(good[1].prompt, '16/12/2026 09:00');
    expect(md).toContain('```text\nVai trò: Bạn là trợ lý tổng hợp số liệu');
    expect(md).toContain(NO_API_NOTE);
    expect(md).toContain(RULE_NOTE);
    expect(md).toContain('Điểm quy tắc: 5/5.');
    expect(NO_API_NOTE).toBe('Lab không gửi câu lệnh tới mô hình nào; bạn tự dán vào công cụ được trường cho phép.');
  });
});
