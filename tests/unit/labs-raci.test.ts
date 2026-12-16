import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ROLES, LEVELS, SAMPLE_TASKS, addQuickWin, checkTask, daysBetween, emptyMatrix, measureHint, quickWinCsv,
  removeQuickWin, rename, restore, sampleMatrix, setCell, toCsv, validateMatrix, validateQuickWin, type Matrix,
} from '../../src/lib/labs/raci';

/** Ma trận hợp lệ: mỗi nhiệm vụ HT = A, GV = R. */
function validMatrix(): Matrix {
  let m = emptyMatrix('THPT');
  for (let t = 0; t < 5; t++) {
    m = setCell(m, t, 0, 'A');
    m = setCell(m, t, 3, 'R');
  }
  return m;
}

describe('L02 – cấu trúc', () => {
  it('5 nhiệm vụ × 5 vai trò, vai trò mặc định HT, PHT, TTCM, GV, Văn thư/NV', () => {
    const m = emptyMatrix('MN');
    expect(m.tasks).toHaveLength(5);
    expect(m.roles).toEqual(DEFAULT_ROLES);
    expect(m.cells.flat().every((c) => c === '')).toBe(true);
    expect(DEFAULT_ROLES.join(' ')).toMatch(/HT.*PHT.*TTCM.*GV.*Văn thư\/Nhân viên/);
  });
  it('bộ nhiệm vụ mẫu theo cấp học', () => {
    expect(SAMPLE_TASKS.THPT.tasks.join(' ')).toMatch(/Tuyển sinh lớp 10.*Học bạ số liên thông.*Công khai tài chính/);
    expect(SAMPLE_TASKS.MN.tasks.join(' ')).toMatch(/khẩu phần.*bán trú.*Thu phí không dùng tiền mặt/);
    for (const { id } of LEVELS) expect(SAMPLE_TASKS[id].tasks).toHaveLength(5);
  });
});

describe('L02 – kiểm tra A và R', () => {
  it('ma trận trống: mỗi nhiệm vụ lỗi thiếu A + cảnh báo thiếu R', () => {
    const v = validateMatrix(emptyMatrix('TH'));
    expect(v.ok).toBe(false);
    expect(v.errors).toHaveLength(5);
    expect(v.errors.every((e) => e.kind === 'missing-A' && e.message.includes('chưa có người chịu trách nhiệm cuối'))).toBe(true);
    expect(v.warnings.every((w) => w.kind === 'no-R')).toBe(true);
  });
  it('đúng một A + có R → không báo gì', () => {
    const v = validateMatrix(validMatrix());
    expect(v.ok).toBe(true);
    expect(v.issues).toEqual([]);
  });
  it('hai A trở lên → lỗi "nhiều người cùng chịu trách nhiệm cuối, dễ đùn đẩy" kèm tên vai trò', () => {
    let m = setCell(validMatrix(), 2, 1, 'A');
    let iss = checkTask(m, 2);
    expect(iss).toHaveLength(1);
    expect(iss[0].kind).toBe('multi-A');
    expect(iss[0].message).toContain('nhiều người cùng chịu trách nhiệm cuối');
    expect(iss[0].message).toContain('dễ đùn đẩy');
    expect(iss[0].message).toContain('Hiệu trưởng (HT), Phó hiệu trưởng (PHT)');
    m = setCell(m, 2, 2, 'A');
    expect(checkTask(m, 2)[0].kind).toBe('multi-A');
  });
  it('sửa đúng thì hết báo', () => {
    let m = setCell(validMatrix(), 1, 1, 'A');
    expect(validateMatrix(m).ok).toBe(false);
    m = setCell(m, 1, 1, 'C');
    expect(validateMatrix(m).issues).toEqual([]);
    let n = setCell(validMatrix(), 4, 0, '');
    expect(checkTask(n, 4)[0].kind).toBe('missing-A');
    n = setCell(n, 4, 2, 'A');
    expect(checkTask(n, 4)).toEqual([]);
  });
  it('không có R → chỉ cảnh báo, không phải lỗi', () => {
    const m = setCell(validMatrix(), 0, 3, 'I');
    const v = validateMatrix(m);
    expect(v.ok).toBe(true);
    expect(v.warnings).toHaveLength(1);
    expect(v.warnings[0]).toMatchObject({ task: 0, kind: 'no-R', severity: 'warning' });
  });
  it('cho phép nhiều R', () => {
    let m = validMatrix();
    m = setCell(m, 0, 1, 'R');
    m = setCell(m, 0, 2, 'R');
    m = setCell(m, 0, 4, 'R');
    expect(checkTask(m, 0)).toEqual([]);
  });
  it('mẫu mỗi cấp có đúng 2 lỗi cố ý: nhiệm vụ 4 nhiều A, nhiệm vụ 5 thiếu A', () => {
    for (const { id } of LEVELS) {
      const v = validateMatrix(sampleMatrix(id));
      expect(v.errors.map((e) => [e.task, e.kind])).toEqual([[3, 'multi-A'], [4, 'missing-A']]);
      expect(v.warnings).toEqual([]);
    }
  });
  it('setCell bỏ qua mã hoặc vị trí không hợp lệ, không làm đổi ma trận gốc', () => {
    const m = emptyMatrix('THCS');
    expect(setCell(m, 9, 0, 'A')).toBe(m);
    expect(setCell(m, 0, 0, 'X' as never)).toBe(m);
    setCell(m, 0, 0, 'A');
    expect(m.cells[0][0]).toBe('');
  });
});

describe('L02 – sửa tên', () => {
  it('đổi tên nhiệm vụ và vai trò; thông báo dùng tên mới', () => {
    let res = rename(emptyMatrix('THCS'), 'task', 0, '  Sổ điểm điện tử khối 9 ');
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    res = rename(res.value, 'role', 4, 'Kế toán');
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.tasks[0]).toBe('Sổ điểm điện tử khối 9');
    expect(res.value.roles[4]).toBe('Kế toán');
    expect(checkTask(res.value, 0)[0].message).toContain('"Sổ điểm điện tử khối 9"');
  });
  it('tên trống bị từ chối', () => {
    const res = rename(emptyMatrix('THCS'), 'role', 0, '   ');
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toContain('không được để trống');
  });
});

describe('L02 – quick win 30 ngày', () => {
  const today = '2026-12-16';
  const q = { task: 'Dùng một biểu mẫu báo cáo tuần', measure: '5/5 tổ nộp đúng hạn', owner: 'Phó hiệu trưởng (PHT)', due: '2027-01-10' };
  it('hợp lệ thì lưu cùng ma trận và xuất CSV', () => {
    const res = addQuickWin(emptyMatrix('THPT'), q, today);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.quickWins).toHaveLength(1);
    expect(quickWinCsv(res.value)).toBe('viec,thuoc_do,nguoi_phu_trach,han\nDùng một biểu mẫu báo cáo tuần,5/5 tổ nộp đúng hạn,Phó hiệu trưởng (PHT),2027-01-10\n');
    expect(removeQuickWin(res.value, 0).quickWins).toEqual([]);
  });
  it('thiếu trường, sai ngày, quá 30 ngày, ngày đã qua đều báo lỗi', () => {
    expect(validateQuickWin({}, today).map((e) => e.field)).toEqual(['task', 'measure', 'owner', 'due']);
    expect(validateQuickWin({ ...q, due: '2026-02-30' }, today)[0].message).toContain('không hợp lệ');
    expect(validateQuickWin({ ...q, due: '2027-01-16' }, today)[0].message).toContain('vượt quá 30 ngày');
    expect(validateQuickWin({ ...q, due: '2027-01-15' }, today)).toEqual([]);
    expect(validateQuickWin({ ...q, due: '2026-12-15' }, today)[0].message).toContain('đã qua');
    expect(daysBetween('2026-12-16', '2027-01-15')).toBe(30);
  });
  it('gợi ý thước đo có con số', () => {
    expect(measureHint('Giáo viên hài lòng')).toContain('con số');
    expect(measureHint('5/5 tổ')).toBeNull();
  });
});

describe('L02 – xuất CSV và khôi phục', () => {
  it('CSV có tiêu đề vai trò, mã từng ô và cột kiểm tra', () => {
    const csv = toCsv(sampleMatrix('THPT'));
    const lines = csv.trim().split('\n');
    expect(lines[0]).toBe('nhiem_vu,Hiệu trưởng (HT),Phó hiệu trưởng (PHT),Tổ trưởng chuyên môn (TTCM),Giáo viên (GV),Văn thư/Nhân viên,kiem_tra');
    expect(lines).toHaveLength(6);
    expect(lines[1]).toBe('Tuyển sinh lớp 10,A,R,C,I,R,Hợp lệ');
    expect(lines[4].endsWith('Nhiều A')).toBe(true);
    expect(lines[5].endsWith('Thiếu A')).toBe(true);
  });
  it('tên có dấu phẩy được bọc ngoặc kép', () => {
    const res = rename(emptyMatrix('TH'), 'task', 0, 'Học bạ, sổ điểm');
    if (res.ok) expect(toCsv(res.value).split('\n')[1].startsWith('"Học bạ, sổ điểm",')).toBe(true);
  });
  it('restore giữ dữ liệu hợp lệ, dữ liệu hỏng thì trả ma trận trống', () => {
    const m = sampleMatrix('MN');
    expect(restore(JSON.parse(JSON.stringify(m)))).toEqual(m);
    expect(restore(undefined, 'TH').level).toBe('TH');
    expect(restore({ ...m, cells: [['Z']] }).cells.flat().every((c) => c === '')).toBe(true);
  });
});
