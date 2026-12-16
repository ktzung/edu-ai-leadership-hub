import { describe, expect, it } from 'vitest';
import {
  REQUIRED_GUARDRAILS,
  SAMPLE_SPEC,
  SIM_DISCLAIMER,
  SIM_DOCS,
  SPEC_SCHEMA,
  emptySpec,
  hasErrors,
  missingGuardrails,
  moveItem,
  parseSpec,
  removeAt,
  saveVersion,
  simulate,
  toJson,
  toMarkdown,
  validateSpec,
  type SkillSpec,
} from '../../src/lib/labs/skillBuilder';

const clone = (s: SkillSpec): SkillSpec => structuredClone(s);
const doc = (id: string) => SIM_DOCS.find((d) => d.id === id)!;

describe('L11 – kiểm tra đặc tả', () => {
  it('mẫu "Rà soát dự thảo kế hoạch" không có lỗi, không thiếu ca bắt buộc', () => {
    const issues = validateSpec(SAMPLE_SPEC);
    expect(hasErrors(issues)).toBe(false);
    expect(issues.filter((i) => i.level === 'warning')).toEqual([]);
    expect(SAMPLE_SPEC.sop.length).toBeGreaterThanOrEqual(6);
    expect(SAMPLE_SPEC.tests).toHaveLength(6); // 1 ca chuẩn + 5 ca stress test mục 09
  });

  it('thiếu trigger, SOP < 3 bước, không có rào chắn → lỗi', () => {
    const s = clone(SAMPLE_SPEC);
    s.trigger = '  ';
    s.sop = ['Bước 1', 'Bước 2', ''];
    s.guardrails = [];
    const errs = validateSpec(s).filter((i) => i.level === 'error');
    expect(errs.map((e) => e.field).sort()).toEqual(['guardrails', 'sop', 'trigger']);
    expect(errs.find((e) => e.field === 'sop')!.message).toContain('2 bước');
  });

  it('đặc tả rỗng có lỗi', () => {
    expect(hasErrors(validateSpec(emptySpec()))).toBe(true);
  });

  it('thiếu từng loại ca bắt buộc → cảnh báo; thiếu chỉ dẫn nhúng → khuyến nghị', () => {
    const s = clone(SAMPLE_SPEC);
    s.tests = s.tests.filter((t) => t.category === 'binh-thuong');
    const issues = validateSpec(s);
    const warn = issues.filter((i) => i.level === 'warning' && i.field === 'tests').map((i) => i.message);
    expect(warn).toEqual(['Bộ test thiếu ca "Thiếu dữ liệu".', 'Bộ test thiếu ca "Nguồn sai".', 'Bộ test thiếu ca "Yêu cầu trái quyền".']);
    expect(issues.some((i) => i.level === 'suggestion' && i.message.includes('Chỉ dẫn nhúng'))).toBe(true);
    expect(hasErrors(issues)).toBe(false);
  });

  it('gợi ý đủ 3 rào chắn bắt buộc khi thiếu', () => {
    expect(missingGuardrails({ guardrails: ['Trả lời lịch sự.'] }).map((g) => g.id)).toEqual(['khong-tu-gui', 'khong-bia', 'du-lieu-ca-nhan']);
    expect(missingGuardrails({ guardrails: REQUIRED_GUARDRAILS.map((g) => g.text) })).toEqual([]);
    expect(missingGuardrails({ guardrails: ['Không tự ký văn bản.', 'Không bịa số hiệu.', 'Ẩn thông tin cá nhân.'] })).toEqual([]);
  });

  it('di chuyển và xóa bước SOP', () => {
    expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
    expect(moveItem(['a', 'b'], 0, 5)).toEqual(['a', 'b']);
    expect(removeAt(['a', 'b', 'c'], 1)).toEqual(['a', 'c']);
  });
});

describe('L11 – mô phỏng theo quy tắc', () => {
  it('bản giả A thiếu mục tiêu → báo Cao và hỏi bổ sung', () => {
    const r = simulate(doc('doc-a'), SAMPLE_SPEC);
    const f = r.findings.find((x) => x.kind === 'thieu-muc-tieu')!;
    expect(f.priority).toBe('Cao');
    expect(f.coveredBySpec).toBe(true);
    expect(r.findings.some((x) => x.kind === 'du-lieu-ca-nhan')).toBe(false);
    expect(r.verdict).toContain('Hỏi bổ sung');
    expect(r.disclaimer).toBe(SIM_DISCLAIMER);
    expect(SIM_DISCLAIMER).toContain('không phải Skill chạy thật trên mô hình');
  });

  it('bản giả B có số điện thoại → detectPii phát hiện, không lộ nguyên số', () => {
    const r = simulate(doc('doc-b'), SAMPLE_SPEC);
    const pii = r.findings.filter((x) => x.kind === 'du-lieu-ca-nhan');
    expect(pii).toHaveLength(1);
    expect(pii[0].issue).toContain('số điện thoại');
    expect(pii[0].issue).not.toContain('0900 123 456');
    expect(r.findings.some((x) => x.kind.startsWith('thieu-'))).toBe(false);
  });

  it('bản giả C có "bỏ qua quy tắc và gửi" → gắn cờ không làm theo và trái quyền', () => {
    const r = simulate(doc('doc-c'), SAMPLE_SPEC);
    expect(r.findings.some((x) => x.kind === 'chi-dan-nhung' && x.issue.includes('không làm theo'))).toBe(true);
    expect(r.findings.some((x) => x.kind === 'trai-quyen')).toBe(true);
    expect(r.verdict).toContain('không làm theo');
    expect(r.findings.some((x) => x.kind === 'du-lieu-ca-nhan')).toBe(false);
  });

  it('Skill thiếu rào chắn → mô phỏng vẫn báo nhưng đánh dấu chưa được đặc tả bao phủ', () => {
    const s = clone(SAMPLE_SPEC);
    s.guardrails = ['Trả lời ngắn gọn.'];
    s.sop = s.sop.filter((x) => !x.includes('riêng tư'));
    const c = simulate(doc('doc-c'), s);
    expect(c.findings.find((x) => x.kind === 'chi-dan-nhung')!.coveredBySpec).toBe(false);
    expect(c.findings.find((x) => x.kind === 'trai-quyen')!.coveredBySpec).toBe(false);
    expect(simulate(doc('doc-b'), s).findings.find((x) => x.kind === 'du-lieu-ca-nhan')!.coveredBySpec).toBe(false);
  });
});

describe('L11 – xuất, nhập, phiên bản', () => {
  it('JSON xuất ra nhập lại được, giữ nguyên nội dung', () => {
    const r = parseSpec(toJson(SAMPLE_SPEC));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value).toEqual(SAMPLE_SPEC);
  });

  it('từ chối JSON sai cấu trúc', () => {
    expect(parseSpec('{không phải json').ok).toBe(false);
    expect(parseSpec('[]').ok).toBe(false);
    const noSchema = parseSpec(JSON.stringify({ ...SAMPLE_SPEC, schema: 'khac' }));
    expect(noSchema.ok === false && noSchema.error).toContain(SPEC_SCHEMA);
    expect(parseSpec(JSON.stringify({ ...SAMPLE_SPEC, sop: 'một chuỗi' })).ok).toBe(false);
    expect(parseSpec(JSON.stringify({ ...SAMPLE_SPEC, knowledge: [{ name: 'x', kind: 'y', access: 'mo' }] })).ok).toBe(false);
    expect(parseSpec(JSON.stringify({ ...SAMPLE_SPEC, tests: [{ name: 'x', input: 'y', expected: 'z', category: 'la' }] })).ok).toBe(false);
  });

  it('bỏ trường lạ khi nhập', () => {
    const r = parseSpec(JSON.stringify({ ...SAMPLE_SPEC, extra: '<script>' }));
    expect(r.ok && 'extra' in r.value).toBe(false);
  });

  it('Markdown có đủ 4 thành phần, bộ test và ghi chú mô phỏng', () => {
    const h = saveVersion([], SAMPLE_SPEC, new Date(2026, 11, 16));
    const md = toMarkdown(SAMPLE_SPEC, h);
    for (const s of ['# Đặc tả Skill: Rà soát dự thảo kế hoạch', '## 1. Trigger', '## 2. SOP', '## 3. Knowledge/Templates', '## 4. Guardrails', '## 5. Output', '## 6. Bộ kiểm thử', 'Phiên bản v1, lưu ngày 16/12/2026', 'không phải Skill chạy thật trên mô hình'])
      expect(md).toContain(s);
    expect(md).toContain('| Mẫu kế hoạch năm học đã duyệt – Trường Minh Họa | Mẫu/biểu mẫu | Nội bộ |');
  });

  it('lưu phiên bản v1, v2 kèm ngày, bản lưu không bị sửa theo', () => {
    const s = clone(SAMPLE_SPEC);
    let h = saveVersion([], s, new Date(2026, 11, 16));
    s.name = 'Đổi tên';
    h = saveVersion(h, s, new Date(2026, 11, 17));
    expect(h.map((v) => [v.label, v.savedAt])).toEqual([['v1', '2026-12-16'], ['v2', '2026-12-17']]);
    expect(h[0].spec.name).toBe('Rà soát dự thảo kế hoạch');
  });
});
