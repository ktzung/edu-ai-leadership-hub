import { describe, expect, it } from 'vitest';
import {
  SAMPLE_CARDS, SAMPLE_TODAY, WASTES, WASTE_CASES, addCard, deleteCard, editCard, filterCards, gradeWaste, isIsoDate,
  isOverdue, moveCard, owners, restoreCards, setColumn, stats, toCsv, toJson, validateCard, viDate, type Card,
} from '../../src/lib/labs/kanban';

const sample = (): Card[] => SAMPLE_CARDS.map((c) => ({ ...c }));

describe('L03 – thêm, sửa, xóa thẻ', () => {
  it('thêm thẻ hợp lệ vào cột Cần làm', () => {
    const r = addCard([], { title: '  Họp tổ ', owner: 'TTCM Toán', due: '2027-03-20' }, 'x1');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.cards).toEqual([{ id: 'x1', title: 'Họp tổ', owner: 'TTCM Toán', due: '2027-03-20', col: 'todo' }]);
  });
  it('thiếu tiêu đề/người phụ trách hoặc sai ngày bị từ chối có giải thích', () => {
    expect(validateCard({ title: '', owner: '', due: '' }).map((e) => e.field)).toEqual(['title', 'owner']);
    expect(validateCard({ title: 'A', owner: 'B', due: '2027-02-30' })[0]).toMatchObject({ field: 'due' });
    expect(validateCard({ title: 'A', owner: 'B', due: '' })).toEqual([]);
    const r = addCard([], { title: '', owner: 'B', due: '' });
    expect(r.ok).toBe(false);
  });
  it('sửa giữ nguyên cột; xóa bỏ đúng thẻ', () => {
    const r = editCard(sample(), 's4', { title: 'Ra đề giữa kỳ II', owner: 'TTCM KHTN', due: '2027-03-16' });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.card).toMatchObject({ id: 's4', col: 'doing', title: 'Ra đề giữa kỳ II', due: '2027-03-16' });
    expect(deleteCard(r.cards, 's4').map((c) => c.id)).not.toContain('s4');
    expect(deleteCard(r.cards, 's4')).toHaveLength(7);
    expect(editCard(sample(), 'khong-co', { title: 'a', owner: 'b', due: '' }).ok).toBe(false);
  });
});

describe('L03 – chuyển cột (kéo thả và nút ←/→)', () => {
  it('nút → và ← chuyển sang cột kề bên', () => {
    let r = moveCard(sample(), 's1', 1);
    expect(r).toMatchObject({ moved: true, col: 'doing' });
    r = moveCard(r.cards, 's1', 1);
    expect(r.col).toBe('done');
    r = moveCard(r.cards, 's1', -1);
    expect(r.cards.find((c) => c.id === 's1')!.col).toBe('doing');
  });
  it('ở cột đầu/cuối thì không chuyển', () => {
    expect(moveCard(sample(), 's1', -1).moved).toBe(false);
    expect(moveCard(sample(), 's7', 1).moved).toBe(false);
    expect(moveCard(sample(), 'khong-co', 1).moved).toBe(false);
  });
  it('kéo thả đặt thẻ vào cột đích, cuối cột', () => {
    const cards = setColumn(sample(), 's2', 'done');
    expect(cards.at(-1)).toMatchObject({ id: 's2', col: 'done' });
    expect(setColumn(sample(), 's2', 'todo')).toEqual(sample());
  });
});

describe('L03 – lọc quá hạn theo ngày hôm nay giả lập', () => {
  it('quá hạn = hạn trước hôm nay và chưa xong; hạn đúng hôm nay chưa quá hạn', () => {
    const c: Card = { id: 'a', title: 't', owner: 'o', due: '2027-03-15', col: 'todo' };
    expect(isOverdue(c, '2027-03-15')).toBe(false);
    expect(isOverdue(c, '2027-03-16')).toBe(true);
    expect(isOverdue({ ...c, col: 'done' }, '2027-03-16')).toBe(false);
    expect(isOverdue({ ...c, due: '' }, '2027-03-16')).toBe(false);
  });
  it('mẫu ngày 15/03/2027 có 3 việc quá hạn (s1, s4, s6); việc xong không tính', () => {
    const od = filterCards(sample(), { today: SAMPLE_TODAY, overdueOnly: true });
    expect(od.map((c) => c.id)).toEqual(['s1', 's4', 's6']);
    expect(stats(sample(), SAMPLE_TODAY)).toEqual({ todo: 3, doing: 3, done: 2, overdue: 3, total: 8 });
  });
  it('đổi ngày hôm nay giả lập thì kết quả lọc thay đổi', () => {
    expect(filterCards(sample(), { today: '2027-03-01', overdueOnly: true })).toEqual([]);
    expect(filterCards(sample(), { today: '2027-04-01', overdueOnly: true })).toHaveLength(6);
  });
  it('lọc theo người phụ trách, kết hợp với quá hạn', () => {
    expect(filterCards(sample(), { today: SAMPLE_TODAY, owner: 'PHT' }).map((c) => c.id)).toEqual(['s3', 's6']);
    expect(filterCards(sample(), { today: SAMPLE_TODAY, owner: 'PHT', overdueOnly: true }).map((c) => c.id)).toEqual(['s6']);
    expect(filterCards(sample(), { today: SAMPLE_TODAY, owner: '' })).toHaveLength(8);
    expect(owners(sample())).toContain('GVCN 9A');
    expect(new Set(owners(sample())).size).toBe(owners(sample()).length);
  });
  it('kiểm tra ngày và hiển thị dd/mm/yyyy', () => {
    expect(isIsoDate('2027-02-29')).toBe(false);
    expect(isIsoDate('2028-02-29')).toBe(true);
    expect(viDate('2027-03-15')).toBe('15/03/2027');
    expect(viDate('')).toBe('');
  });
});

describe('L03 – lưu và xuất', () => {
  it('restore bỏ thẻ hỏng', () => {
    expect(restoreCards([...sample(), { id: 1 }, { id: 'z', title: 't', owner: 'o', due: '', col: 'xx' }])).toEqual(sample());
    expect(restoreCards('rác')).toEqual([]);
  });
  it('CSV có cột trạng thái quá hạn, thoát dấu phẩy', () => {
    const cards: Card[] = [...sample(), { id: 'q', title: 'Họp, rút kinh nghiệm', owner: 'HT', due: '', col: 'todo' }];
    const lines = toCsv(cards, SAMPLE_TODAY).trim().split('\n');
    expect(lines[0]).toBe('tieu_de,nguoi_phu_trach,han,cot,qua_han');
    expect(lines[1]).toBe('Lập đề cương ôn thi vào lớp 10 môn Toán,TTCM Toán,2027-03-10,Cần làm,Quá hạn');
    expect(lines.at(-1)).toBe('"Họp, rút kinh nghiệm",HT,,Cần làm,');
  });
  it('JSON đọc lại được, có ngày hôm nay và cờ quá hạn', () => {
    const j = JSON.parse(toJson(sample(), SAMPLE_TODAY));
    expect(j.today).toBe(SAMPLE_TODAY);
    expect(j.cards).toHaveLength(8);
    expect(j.cards.filter((c: { overdue: boolean }) => c.overdue)).toHaveLength(3);
  });
});

describe('L03 – nhận diện 7 lãng phí', () => {
  it('đủ 7 loại, 8–10 tình huống, mỗi loại có ít nhất một tình huống', () => {
    expect(WASTES.map((w) => w.label)).toEqual(['In trùng', 'Chờ ký', 'Nhập lặp', 'Cộng tay', 'Tìm hồ sơ', 'Họp một chiều', 'Làm lại']);
    expect(WASTE_CASES.length).toBeGreaterThanOrEqual(8);
    expect(WASTE_CASES.length).toBeLessThanOrEqual(10);
    for (const w of WASTES) expect(WASTE_CASES.some((c) => c.answer === w.id)).toBe(true);
  });
  it('chấm đúng/sai có giải thích và cách giảm', () => {
    const all = Object.fromEntries(WASTE_CASES.map((c) => [c.id, c.answer]));
    expect(gradeWaste(all)).toMatchObject({ correct: WASTE_CASES.length, answered: WASTE_CASES.length });
    const g = gradeWaste({ ...all, w3: 'cong-tay', w5: undefined });
    expect(g.correct).toBe(WASTE_CASES.length - 2);
    const w3 = g.items.find((i) => i.id === 'w3')!;
    expect(w3.ok).toBe(false);
    expect(w3.message).toContain('bạn chọn "Cộng tay", đây là "Nhập lặp"');
    expect(w3.message).toContain('Cách giảm');
    expect(g.items.find((i) => i.id === 'w5')!.message).toMatch(/^Chưa chọn/);
    expect(gradeWaste({ w1: 'khong-co' }).answered).toBe(0);
  });
});
