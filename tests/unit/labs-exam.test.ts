import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LEVELS, TEMPLATES, approve, canExport, editQuestion, emptyMatrix, ensureShape, hasErrors, loadTemplate,
  parseNum, specRows, syncQuestions, texEscape, toLatex, toMarkdown, totals, unapprove, validate, type Matrix,
} from '../../src/lib/labs/exam';

const toan = () => loadTemplate('toan9')!;
const errors = (m: Matrix) => validate(m).filter((x) => x.severity === 'error').map((x) => x.message);
const warnings = (m: Matrix) => validate(m).filter((x) => x.severity === 'warning').map((x) => x.message);
const approveAll = (qs: ReturnType<typeof syncQuestions>) => qs.map((q) => { const r = approve(q); if (!r.ok) throw new Error(r.error); return r.q; });

describe('L10 – mẫu sẵn', () => {
  it('Toán 9 và Ngữ văn 11 hợp lệ: khớp số câu, tổng 10 điểm, mọi mục tiêu có câu', () => {
    for (const t of TEMPLATES) {
      const { matrix, questions } = loadTemplate(t.id)!;
      expect(validate(matrix), t.id).toEqual([]);
      expect(questions).toHaveLength(matrix.targetQuestions);
      expect(questions.every((q) => q.status === 'pending' && q.answer.trim())).toBe(true);
      expect(questions.reduce((s, q) => s + q.points, 0)).toBeCloseTo(10, 6);
      expect(t.items).toHaveLength(matrix.targetQuestions);
    }
    expect(toan().matrix.cap).toBe('THCS');
    expect(loadTemplate('van11')!.matrix.cap).toBe('THPT');
    expect(loadTemplate('khong-co')).toBeNull();
  });
  it('mức mặc định gợi ý Biết/Hiểu/Vận dụng nhưng đổi tên, thêm mức được', () => {
    expect(emptyMatrix().levels).toEqual(DEFAULT_LEVELS);
    const { matrix } = toan();
    const m = ensureShape({ ...matrix, levels: ['Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'] });
    expect(m.cells[0]).toHaveLength(4);
    expect(validate(m)).toEqual([]);
  });
});

describe('L10 – kiểm tra ma trận', () => {
  it('sai tổng điểm báo lỗi', () => {
    const { matrix } = toan();
    matrix.cells[0][0].points = 1.5;
    expect(errors(matrix).join(' ')).toContain('Tổng điểm trong ma trận (10,5) khác tổng điểm của đề (10)');
  });
  it('tổng điểm do người dùng đặt', () => {
    const { matrix } = toan();
    matrix.targetPoints = 20;
    expect(errors(matrix)[0]).toContain('khác tổng điểm của đề (20)');
  });
  it('sai tổng số câu báo lỗi', () => {
    const { matrix } = toan();
    matrix.targetQuestions = 10;
    expect(errors(matrix).join(' ')).toContain('Tổng số câu trong ma trận (12) khác số câu của đề (10)');
  });
  it('mục tiêu không có câu nào → cảnh báo', () => {
    const { matrix } = toan();
    matrix.cells[3] = [{ count: 0, points: 0 }, { count: 0, points: 0 }, { count: 0, points: 0 }];
    expect(warnings(matrix).join(' ')).toContain('chưa có câu hỏi nào');
  });
  it('ô điểm âm, số câu lẻ, có điểm mà không có câu', () => {
    const { matrix } = toan();
    matrix.cells[0][0] = { count: 2, points: -1 };
    expect(errors(matrix).join(' ')).toContain('điểm âm');
    matrix.cells[0][0] = { count: 1.5, points: 1 };
    expect(errors(matrix).join(' ')).toContain('số nguyên không âm');
    matrix.cells[0][0] = { count: 0, points: 1 };
    expect(errors(matrix).join(' ')).toContain('có điểm nhưng không có câu');
    matrix.cells[0][0] = { count: 2, points: NaN };
    expect(errors(matrix).join(' ')).toContain('không phải là số');
  });
  it('tên mức trống, mục tiêu trống, điểm mỗi câu lẻ', () => {
    const m = emptyMatrix();
    expect(errors(m).join(' ')).toContain('Mục tiêu 1 chưa có nội dung');
    const { matrix } = toan();
    matrix.levels[1] = ' ';
    expect(errors(matrix).join(' ')).toContain('Mức 2 chưa có tên');
    const t2 = toan().matrix;
    t2.cells[0][0] = { count: 3, points: 1 };
    t2.cells[0][1] = { count: 0, points: 0 };
    t2.cells[0][2] = { count: 0, points: 1 };
    expect(warnings(t2).join(' ')).toContain('không phải bội số của 0,25');
  });
  it('đọc số kiểu Việt Nam', () => {
    expect(parseNum('0,5')).toBe(0.5);
    expect(parseNum('')).toBe(0);
    expect(parseNum('abc')).toBeNaN();
    expect(parseNum('-1')).toBe(-1);
  });
  it('bản đặc tả: tổng dòng = tổng cột = tổng đề', () => {
    const { matrix } = toan();
    const t = totals(matrix);
    expect(t.count).toBe(12);
    expect(t.points).toBe(10);
    expect(t.cols.reduce((s, c) => s + c.count, 0)).toBe(12);
    const rows = specRows(matrix);
    expect(rows.reduce((s, r) => s + r.share, 0)).toBeCloseTo(1, 9);
  });
});

describe('L10 – duyệt đáp án và xuất đề', () => {
  it('đáp án mặc định chờ duyệt; chỉ xuất được khi mọi đáp án đã duyệt', () => {
    const { matrix, questions } = toan();
    const c0 = canExport(matrix, questions);
    expect(c0.ok).toBe(false);
    expect(c0.reasons.join(' ')).toContain('Chờ người duyệt');
    const approved = approveAll(questions);
    expect(canExport(matrix, approved).ok).toBe(true);
    approved[3] = unapprove(approved[3]);
    expect(canExport(matrix, approved).reasons.join(' ')).toContain('câu 4');
  });
  it('không duyệt được câu chưa có đáp án; sửa đáp án đưa về chờ duyệt', () => {
    const m = toan().matrix;
    const blank = syncQuestions(m);
    expect(blank[0].answer).toBe('');
    const r = approve(blank[0]);
    expect(r.ok).toBe(false);
    const ok = approve({ ...blank[0], answer: 'x = 3' });
    expect(ok.ok && ok.q.status).toBe('approved');
    if (ok.ok) expect(editQuestion(ok.q, { answer: 'x = 4' }).status).toBe('pending');
  });
  it('ma trận lỗi thì không xuất dù đã duyệt', () => {
    const { matrix, questions } = toan();
    const qs = approveAll(questions);
    matrix.targetPoints = 9;
    expect(hasErrors(validate(matrix))).toBe(true);
    expect(canExport(matrix, qs).ok).toBe(false);
  });
  it('đồng bộ câu hỏi giữ nội dung; đổi điểm của ô thì bỏ trạng thái duyệt', () => {
    const { matrix, questions } = toan();
    const qs = approveAll(questions);
    const same = syncQuestions(matrix, qs);
    expect(same.every((q) => q.status === 'approved')).toBe(true);
    expect(same[0].stem).toBe(qs[0].stem);
    matrix.cells[0][0].points = 0.5; // 2 câu Biết của mục tiêu 1: 0,5 → 0,25 điểm/câu
    const changed = syncQuestions(matrix, qs);
    expect(changed[0].status).toBe('pending');
    expect(changed[1].status).toBe('pending');
    expect(changed[2].status).toBe('approved');
  });
  it('xuất Markdown và LaTeX', () => {
    const { matrix, questions } = toan();
    const qs = approveAll(questions);
    const md = toMarkdown(matrix, qs, '2026-12-16');
    expect(md).toContain('## Bản đặc tả');
    expect(md).toContain('| Mục tiêu / yêu cầu cần đạt | Biết | Hiểu | Vận dụng | Tổng câu | Tổng điểm |');
    expect(md).toContain('**Câu 12** (2 điểm – Vận dụng)');
    expect(md).toContain('không áp cứng 4 mức');
    const tex = toLatex(matrix, qs);
    expect(tex).toContain('\\begin{document}');
    expect(tex).toContain('$x^2 - 5x + 6 = 0$');
    expect(tex.match(/\\item/g)).toHaveLength(24);
  });
  it('thoát ký tự LaTeX ngoài công thức', () => {
    expect(texEscape('50% & #1 với $a_1 + b$')).toBe('50\\% \\& \\#1 với $a_1 + b$');
    expect(texEscape('giá 5$')).toBe('giá 5\\$');
  });
});
