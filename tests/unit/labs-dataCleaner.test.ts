import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  SAMPLE_CSV,
  applyStep,
  cleanCsv,
  detectIssues,
  exceptions,
  exceptionsCsv,
  isValidDate,
  logCsv,
  newSession,
  parseCsv,
  parsePercent,
  proposeFixes,
  showSpaces,
  tableCsv,
  trimSpaces,
  undoStep,
  working,
  type Table,
} from '../../src/lib/labs/dataCleaner';

const AT = '2026-12-16T09:00:00.000Z';
const AT2 = '2026-12-16T09:05:00.000Z';

function sample(): Table {
  const r = parseCsv(SAMPLE_CSV);
  if (!r.ok) throw new Error(r.error);
  return r.table;
}

function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object') {
    Object.values(o).forEach(deepFreeze);
    Object.freeze(o);
  }
  return o;
}

describe('L05 – đọc CSV', () => {
  it('tệp tải về trùng với dữ liệu mẫu trong logic', () => {
    expect(readFileSync('public/downloads/datasets/hs-demo-loi.csv', 'utf8')).toBe(SAMPLE_CSV);
  });
  it('đọc đúng 9 dòng, giữ nguyên khoảng trắng', () => {
    const t = sample();
    expect(t.header).toEqual(['id', 'lop', 'ngay_cap_nhat', 'trang_thai', 'chuyen_can']);
    expect(t.rows).toHaveLength(9);
    expect(t.rows[0][0]).toBe(' HS_DEMO_01 ');
  });
  it('xử lý BOM, CRLF, ngoặc kép và dấu phẩy trong ô', () => {
    const r = parseCsv('\uFEFFid,lop,ngay_cap_nhat,trang_thai,chuyen_can\r\nA1,"8A, cơ sở 2",01/01/2026,"Đang ""học""",90\r\n');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.table.rows[0]).toEqual(['A1', '8A, cơ sở 2', '01/01/2026', 'Đang "học"', '90']);
  });
  it('báo lỗi thiếu cột, chỉ có tiêu đề, ngoặc chưa đóng, thừa ô', () => {
    expect(parseCsv('id,lop\nA,8A').ok).toBe(false);
    expect(parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\n').ok).toBe(false);
    expect(parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\n"A,8A').ok).toBe(false);
    expect(parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\nA,8A,01/01/2026,x,9,thừa').ok).toBe(false);
    expect(parseCsv('').ok).toBe(false);
  });
  it('dòng thiếu ô cuối được coi là trống và có cảnh báo', () => {
    const r = parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\nA,8A,01/01/2026');
    expect(r.ok && r.warnings.length === 1 && r.table.rows[0].length === 5).toBe(true);
  });
});

describe('L05 – kiểm tra giá trị', () => {
  it('ngày DD/MM/YYYY có kiểm lịch', () => {
    expect(isValidDate('29/02/2028')).toBe(true);
    expect(isValidDate('29/02/2026')).toBe(false);
    expect(isValidDate('31/04/2026')).toBe(false);
    expect(isValidDate('2026-12-05')).toBe(false);
    expect(isValidDate('5/12/2026')).toBe(false);
    expect(isValidDate('05/13/2026')).toBe(false);
  });
  it('phần trăm', () => {
    expect(parsePercent('96')).toBe(96);
    expect(parsePercent('96,5%')).toBe(96.5);
    expect(parsePercent('abc')).toBeNull();
  });
  it('TRIM gộp khoảng trắng như bảng tính', () => {
    expect(trimSpaces('  Đang   học\t')).toBe('Đang học');
    expect(showSpaces(' A  B ')).toBe('␣A␣␣B␣');
  });
});

describe('L05 – phát hiện từng loại lỗi trên dữ liệu mẫu', () => {
  const issues = detectIssues(sample());
  const of = (type: string) => issues.filter((i) => i.type === type);
  it('HS_DEMO_01 khoảng trắng ở mã và trạng thái, tự sửa được', () => {
    const ws = of('whitespace');
    expect(ws.map((i) => [i.id, i.column, i.auto])).toEqual([
      ['HS_DEMO_01', 'id', true],
      ['HS_DEMO_01', 'trang_thai', true],
    ]);
  });
  it('HS_DEMO_02 trùng ở dòng 3 và 4, không tự sửa', () => {
    const d = of('duplicate');
    expect(d.map((i) => i.line)).toEqual([3, 4]);
    expect(d.every((i) => i.id === 'HS_DEMO_02' && !i.auto && /giống hệt/.test(i.message))).toBe(true);
  });
  it('HS_DEMO_03 thiếu lớp; HS_DEMO_04 ngày sai; HS_DEMO_05 ngoài phạm vi', () => {
    expect(of('missing').map((i) => [i.id, i.column])).toEqual([['HS_DEMO_03', 'lop']]);
    expect(of('date').map((i) => i.id)).toEqual(['HS_DEMO_04']);
    expect(of('range').map((i) => i.id)).toEqual(['HS_DEMO_05']);
  });
  it('các dòng đúng HS_DEMO_06–08 không có lỗi', () => {
    expect(issues.filter((i) => ['HS_DEMO_06', 'HS_DEMO_07', 'HS_DEMO_08'].includes(i.id))).toEqual([]);
  });
  it('chuyên cần âm, không phải số, thiếu mã cũng bị bắt', () => {
    const r = parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\nA,8A,01/01/2026,x,-5\nB,8A,01/01/2026,x,chín mươi\n,8A,01/01/2026,x,90');
    if (!r.ok) throw new Error(r.error);
    const t = detectIssues(r.table).map((i) => i.type);
    expect(t).toEqual(['range', 'number', 'missing']);
  });
  it('trùng mã khác nội dung được ghi rõ', () => {
    const r = parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\nA,8A,01/01/2026,x,90\nA ,8B,01/01/2026,x,90');
    if (!r.ok) throw new Error(r.error);
    expect(detectIssues(r.table).filter((i) => i.type === 'duplicate').every((i) => /khác nhau/.test(i.message))).toBe(true);
  });
});

describe('L05 – sửa an toàn, bản gốc giữ nguyên, hoàn tác', () => {
  it('chỉ đề xuất TRIM', () => {
    const fx = proposeFixes(sample());
    expect(fx).toEqual([
      { row: 0, column: 'id', before: ' HS_DEMO_01 ', after: 'HS_DEMO_01' },
      { row: 0, column: 'trang_thai', before: 'Đang  học', after: 'Đang học' },
    ]);
  });
  it('bản gốc không đổi sau áp dụng và hoàn tác', () => {
    const original = deepFreeze(sample());
    const snapshot = JSON.stringify(original);
    let s = newSession(original);
    const r1 = applyStep(s, proposeFixes(working(s)), 'PHT_DEMO', AT);
    expect(r1.ok).toBe(true);
    if (!r1.ok) return;
    s = r1.session;
    expect(working(s).rows[0][0]).toBe('HS_DEMO_01');
    expect(s.original.rows[0][0]).toBe(' HS_DEMO_01 ');
    const r2 = undoStep(s, 'PHT_DEMO', AT2);
    if (!r2.ok) throw new Error(r2.error);
    expect(JSON.stringify(r2.session.original)).toBe(snapshot);
    expect(JSON.stringify(original)).toBe(snapshot);
  });
  it('hoàn tác từng bước đúng thứ tự', () => {
    let s = newSession(sample());
    const [a, b] = proposeFixes(working(s));
    const r1 = applyStep(s, [a], 'GVCN_DEMO', AT);
    if (!r1.ok) throw new Error(r1.error);
    const r2 = applyStep(r1.session, [b], 'GVCN_DEMO', AT2);
    if (!r2.ok) throw new Error(r2.error);
    s = r2.session;
    expect(working(s).rows[0]).toEqual(['HS_DEMO_01', '8A', '02/12/2026', 'Đang học', '96']);
    const u1 = undoStep(s, 'GVCN_DEMO', AT2);
    if (!u1.ok) throw new Error(u1.error);
    expect(working(u1.session).rows[0]).toEqual(['HS_DEMO_01', '8A', '02/12/2026', 'Đang  học', '96']);
    const u2 = undoStep(u1.session, 'GVCN_DEMO', AT2);
    if (!u2.ok) throw new Error(u2.error);
    expect(working(u2.session)).toEqual(sample());
    expect(undoStep(u2.session, 'x', AT2).ok).toBe(false);
    // Log giữ cả áp dụng lẫn hoàn tác
    expect(u2.session.audit.map((x) => [x.action, x.step, x.line])).toEqual([
      ['Áp dụng', 1, 2],
      ['Áp dụng', 2, 2],
      ['Hoàn tác', 2, 2],
      ['Hoàn tác', 1, 2],
    ]);
  });
  it('không tạo thông tin mới: mỗi ô sau khi sạch = ô gốc hoặc TRIM(ô gốc), số dòng giữ nguyên', () => {
    const s0 = newSession(sample());
    const r = applyStep(s0, proposeFixes(working(s0)), 'PHT_DEMO', AT);
    if (!r.ok) throw new Error(r.error);
    const w = working(r.session);
    expect(w.rows).toHaveLength(s0.original.rows.length);
    w.rows.forEach((row, i) =>
      row.forEach((v, c) => {
        const o = s0.original.rows[i][c];
        expect(v === o || v === trimSpaces(o)).toBe(true);
        if (o.trim() === '') expect(v).toBe('');
      }),
    );
    expect(w.rows.filter((x) => x[0] === 'HS_DEMO_02')).toHaveLength(2); // trùng không bị xóa
    expect(w.rows[3][1]).toBe(''); // không đoán lớp
    expect(w.rows[4][2]).toBe('2026-12-05'); // không tự đổi ngày
    expect(w.rows[5][4]).toBe('105'); // không cắt về 100
  });
  it('từ chối: thiếu người xử lý, không chọn gì, thay đổi không phải TRIM, thay đổi lỗi thời', () => {
    const s = newSession(sample());
    const fx = proposeFixes(working(s));
    expect(applyStep(s, fx, '  ', AT).ok).toBe(false);
    expect(applyStep(s, [], 'PHT', AT).ok).toBe(false);
    expect(applyStep(s, [{ row: 3, column: 'lop', before: '', after: '8A' }], 'PHT', AT).ok).toBe(false);
    expect(applyStep(s, [{ row: 5, column: 'chuyen_can', before: '105', after: '100' }], 'PHT', AT).ok).toBe(false);
    const r = applyStep(s, fx, 'PHT', AT);
    if (!r.ok) throw new Error(r.error);
    expect(applyStep(r.session, fx, 'PHT', AT).ok).toBe(false);
  });
});

describe('L05 – xuất', () => {
  const s0 = newSession(sample());
  const r = applyStep(s0, proposeFixes(working(s0)), 'PHT_DEMO', AT);
  if (!r.ok) throw new Error(r.error);
  const w = working(r.session);
  it('ngoại lệ gồm 5 mục chờ xác minh (2 trùng, thiếu lớp, ngày, phạm vi)', () => {
    expect(exceptions(w)).toHaveLength(5);
    const csv = exceptionsCsv(w, 'PHT_DEMO').trim().split('\n');
    expect(csv[0]).toBe('dong,id,cot,loai_loi,gia_tri,mo_ta,xu_ly_de_xuat,nguoi_xu_ly,trang_thai');
    expect(csv).toHaveLength(6);
    expect(csv.slice(1).every((l) => l.endsWith(',PHT_DEMO,Chờ xác minh'))).toBe(true);
  });
  it('CSV sạch giữ 9 dòng và đánh dấu dòng cần xác minh', () => {
    const lines = cleanCsv(w).trim().split('\n');
    expect(lines).toHaveLength(10);
    expect(lines[0]).toBe('id,lop,ngay_cap_nhat,trang_thai,chuyen_can,can_xac_minh,ly_do_xac_minh');
    expect(lines[1]).toBe('HS_DEMO_01,8A,02/12/2026,Đang học,96,Không,');
    expect(lines[4]).toBe('HS_DEMO_03,,04/12/2026,Đang học,88,Có,Thiếu ô bắt buộc (lop)');
  });
  it('log ghi ai, lúc nào, dòng, trước/sau; bản gốc xuất lại giữ khoảng trắng', () => {
    const log = logCsv(r.session.audit).trim().split('\n');
    expect(log[0]).toBe('thoi_gian,nguoi_xu_ly,hanh_dong,buoc,dong,id,cot,truoc,sau');
    expect(log[1]).toBe(`${AT},PHT_DEMO,Áp dụng,1,2,HS_DEMO_01,id," HS_DEMO_01 ",HS_DEMO_01`);
    expect(tableCsv(s0.original)).toContain('" HS_DEMO_01 "');
  });
  it('chặn công thức khi mở bằng bảng tính', () => {
    const p = parseCsv('id,lop,ngay_cap_nhat,trang_thai,chuyen_can\n=HYPERLINK("x"),8A,01/01/2026,x,90');
    if (!p.ok) throw new Error(p.error);
    expect(tableCsv(p.table).split('\n')[1].startsWith(`"'=HYPERLINK`)).toBe(true);
  });
});
