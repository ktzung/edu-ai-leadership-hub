import { describe, expect, it } from 'vitest';
import {
  DISCLAIMER,
  SAMPLE_A,
  SAMPLE_B,
  analyze,
  clonePlan,
  emptyPlan,
  hasErrors,
  parseAmount,
  phaseSplit,
  restorePlan,
  roadmap,
  splitAmount,
  toMarkdown,
  totals,
} from '../../src/lib/labs/smartSchool';

const rules = (p: Parameters<typeof analyze>[0]) => analyze(p).map((f) => f.rule);

describe('L12 – phân bổ và đánh đổi', () => {
  it('mẫu A: dồn 70% vào thiết bị khi trụ cột 3–4 yếu → cảnh báo đúng nội dung', () => {
    const f = analyze(SAMPLE_A);
    const r3 = f.find((x) => x.rule === 'R3')!;
    expect(r3.level).toBe('warning');
    expect(r3.message).toContain('70%');
    expect(r3.message).toContain('mua thiết bị nhưng thiếu học liệu và kỹ năng vận hành');
    expect(hasErrors(f)).toBe(false);
    expect(rules(SAMPLE_A)).toEqual(['R3', 'R4', 'R5', 'R8']);
  });

  it('mẫu B cân đối: chỉ ghi nhận phần dự phòng', () => {
    expect(rules(SAMPLE_B)).toEqual(['R8']);
    expect(totals(SAMPLE_B).moneyLeft).toBe(20);
  });

  it('đúng 60% thiết bị không cảnh báo R3; trên 60% mới cảnh báo', () => {
    const p = clonePlan(SAMPLE_B);
    p.money = { 'thiet-bi': 300, lms: 50, 'hoc-lieu': 100, 'phuong-phap': 50 };
    expect(rules(p)).not.toContain('R3');
    p.money['thiet-bi'] = 300.5;
    p.money.lms = 49.5;
    expect(rules(p)).toContain('R3');
  });

  it('trụ cột 3–4 không yếu thì dồn thiết bị không bật R3', () => {
    const p = clonePlan(SAMPLE_A);
    p.status['hoc-lieu'] = 'kha';
    p.status['phuong-phap'] = 'trung-binh';
    expect(rules(p)).not.toContain('R3');
  });

  it('tổng vượt ngân sách → lỗi có số thừa', () => {
    const p = clonePlan(SAMPLE_A);
    p.money.lms = 100;
    const f = analyze(p);
    expect(hasErrors(f)).toBe(true);
    expect(f.find((x) => x.rule === 'R1')!.message).toContain('540');
    expect(f.find((x) => x.rule === 'R1')!.message).toContain('thừa 40 triệu');
  });

  it('vượt giờ bồi dưỡng → lỗi', () => {
    const p = clonePlan(SAMPLE_B);
    p.hrs['phuong-phap'] = 300;
    expect(rules(p)).toContain('R2');
  });

  it('trụ cột bỏ trống và LMS rỗng nội dung', () => {
    const p = emptyPlan();
    p.money.lms = 100;
    p.hrs.lms = 50;
    const r = rules(p);
    expect(r).toContain('R6');
    expect(r.filter((x) => x === 'R7')).toHaveLength(3);
  });

  it('ngân sách 0 hoặc số âm → lỗi', () => {
    expect(hasErrors(analyze({ ...emptyPlan(), budget: 0 }))).toBe(true);
    const p = emptyPlan();
    p.money.lms = -5;
    expect(hasErrors(analyze(p))).toBe(true);
  });

  it('đọc số từ ô nhập', () => {
    expect(parseAmount('12,5')).toBe(12.5);
    expect(parseAmount(' 40 ')).toBe(40);
    expect(parseAmount('-3')).toBeNull();
    expect(parseAmount('abc')).toBeNull();
  });
});

describe('L12 – lộ trình 3 giai đoạn', () => {
  it('quy tắc chia giai đoạn', () => {
    expect(phaseSplit('hoc-lieu', 'yeu')).toEqual([50, 30, 20]);
    expect(phaseSplit('lms', 'trung-binh')).toEqual([30, 40, 30]);
    expect(phaseSplit('thiet-bi', 'trung-binh')).toEqual([20, 40, 40]);
    expect(phaseSplit('thiet-bi', 'yeu')).toEqual([50, 30, 20]);
    expect(splitAmount(33.3, [30, 40, 30])).toEqual([10, 13.3, 10]);
  });

  it('tổng ba giai đoạn khớp phân bổ; năm 1 ưu tiên trụ cột yếu', () => {
    const r = roadmap(SAMPLE_A);
    expect(r).toHaveLength(3);
    expect(r.reduce((a, p) => a + p.money, 0)).toBeCloseTo(500, 6);
    expect(r.reduce((a, p) => a + p.hrs, 0)).toBeCloseTo(360, 6);
    expect(r[0].lines[0].pillar).toBe('hoc-lieu');
    expect(r[0].lines[1].pillar).toBe('phuong-phap');
    expect(r[0].title).toContain('nền tảng và con người');
    expect(r[1].title).toContain('thí điểm có đánh giá');
    expect(r[2].title).toContain('nhân rộng theo điều kiện');
    // thiết bị trung bình: 20% của 350 ở năm 1
    expect(r[0].lines.find((l) => l.pillar === 'thiet-bi')!.money).toBe(70);
  });

  it('Markdown có câu không gán mức chính thức, bảng phân bổ và 3 giai đoạn', () => {
    const md = toMarkdown(SAMPLE_A);
    expect(DISCLAIMER).toBe('Không gán mức độ chuyển đổi số chính thức; đối chiếu QĐ 4725/QĐ-BGDĐT bản gốc khi đánh giá.');
    expect(md).toContain(DISCLAIMER);
    expect(md).toContain('| (1) Hạ tầng thiết bị | Trung bình | 350 | 70% | 60 | 10% |');
    expect(md).toContain('### Giai đoạn 1 – Năm 1');
    expect(md).toContain('### Giai đoạn 3 – Năm 4–5');
    expect(md).toContain('CẢNH BÁO (R3)');
    expect(md).not.toMatch(/mức độ (1|2|3)\b/);
  });

  it('khôi phục trạng thái có kiểm tra', () => {
    expect(restorePlan(JSON.parse(JSON.stringify(SAMPLE_A)))).toEqual(SAMPLE_A);
    expect(restorePlan({ budget: 500 })).toBeNull();
    expect(restorePlan(null)).toBeNull();
  });
});
