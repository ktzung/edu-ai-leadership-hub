import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  DEFAULT_FILTER, MIN_GROUP, SAMPLE_ACTIONS, actionsToCsv, applyFilter, byClass, generateDataset, histogram, histogramSvg,
  metrics, normalizeFilter, options, resetFilter, reviewList, toCsv, validDate, validateAction, type Filter, type ScoreRow,
} from '../../src/lib/labs/dashboard';

const rows = generateDataset();
const f = (p: Partial<Filter>): Filter => ({ ...resetFilter(), ...p });

describe('L09 – bộ dữ liệu giả lập', () => {
  it('xác định theo hạt giống, 200–300 dòng, đúng cột và phạm vi', () => {
    expect(generateDataset()).toEqual(rows);
    expect(rows.length).toBeGreaterThanOrEqual(200);
    expect(rows.length).toBeLessThanOrEqual(300);
    for (const r of rows) {
      expect(r.ma_hs).toMatch(/^HS_DEMO_\d{3}$/);
      expect(['THCS', 'THPT']).toContain(r.cap);
      if (r.diem !== null) expect(r.diem >= 0 && r.diem <= 10).toBe(true);
    }
    expect(rows.some((r) => r.diem === null)).toBe(true);
  });
  it('tệp tải về trùng khớp dữ liệu trong lab', () => {
    const csv = readFileSync('public/downloads/datasets/diem-demo.csv', 'utf8').replace(/^\uFEFF/, '');
    expect(csv).toBe(toCsv(rows));
  });
});

describe('L09 – chỉ số và dữ liệu thiếu', () => {
  it('dữ liệu thiếu không thành 0', () => {
    const sample: ScoreRow[] = [
      { cap: 'THCS', khoi: 8, lop: 'X', mon: 'Toán', ma_hs: 'HS_DEMO_901', diem: 8 },
      { cap: 'THCS', khoi: 8, lop: 'X', mon: 'Toán', ma_hs: 'HS_DEMO_902', diem: null },
      { cap: 'THCS', khoi: 8, lop: 'X', mon: 'Toán', ma_hs: 'HS_DEMO_903', diem: 4 },
    ];
    const m = metrics(sample);
    expect(m.mean).toBe(6); // (8+4)/2, không phải (8+0+4)/3
    expect(m.scored).toBe(2);
    expect(m.missing).toBe(1);
    expect(m.below5).toBe(1);
    expect(m.below5Rate).toBe(0.5);
    expect(histogram(sample)[0].count).toBe(0);
    expect(m.suppressed).toBe(true);
    expect(metrics([]).mean).toBeNull();
  });
  it('toàn bộ: mẫu số và tổng nhất quán', () => {
    const m = metrics(rows);
    expect(m.scored + m.missing).toBe(m.entries);
    expect(histogram(rows).reduce((s, b) => s + b.count, 0)).toBe(m.scored);
    expect(m.students).toBe(97);
    expect(m.scored).toBe(279);
    expect(m.below5).toBe(46);
  });
});

describe('L09 – nhất quán khi lọc', () => {
  it('tổng các lớp = khối = cấp', () => {
    for (const khoi of options(rows, DEFAULT_FILTER).khois) {
      const k = metrics(applyFilter(rows, f({ khoi })));
      const cls = byClass(applyFilter(rows, f({ khoi })));
      for (const key of ['students', 'entries', 'scored', 'missing', 'below5'] as const) {
        expect(cls.reduce((s, c) => s + c.m[key], 0), `${khoi}.${key}`).toBe(k[key]);
      }
      expect(cls.reduce((s, c) => s + c.m.sum, 0)).toBeCloseTo(k.sum, 6);
    }
    for (const cap of ['THCS', 'THPT']) {
      const c = metrics(applyFilter(rows, f({ cap })));
      const ks = options(rows, f({ cap })).khois.map((khoi) => metrics(applyFilter(rows, f({ cap, khoi }))));
      expect(ks.reduce((s, k) => s + k.scored, 0)).toBe(c.scored);
    }
  });
  it('tổng các môn = tất cả môn', () => {
    const all = metrics(applyFilter(rows, f({ khoi: '9' })));
    const per = ['Toán', 'Ngữ văn', 'Tiếng Anh'].map((mon) => metrics(applyFilter(rows, f({ khoi: '9', mon }))));
    expect(per.reduce((s, m) => s + m.scored, 0)).toBe(all.scored);
    expect(per.reduce((s, m) => s + m.missing, 0)).toBe(all.missing);
  });
  it('lựa chọn theo tầng và chuẩn hóa bộ lọc', () => {
    expect(options(rows, f({ cap: 'THCS' })).khois).toEqual(['8', '9']);
    expect(options(rows, f({ cap: 'THPT', khoi: '11' })).lops).toEqual(['11A1', '11A2']);
    expect(normalizeFilter(rows, f({ cap: 'THPT', khoi: '8', lop: '8A1' }))).toEqual(f({ cap: 'THPT' }));
  });
  it('nhóm dưới 5 học sinh bị ẩn', () => {
    const m = metrics(applyFilter(rows, f({ lop: '11A2' })));
    expect(m.students).toBeLessThan(MIN_GROUP);
    expect(m.suppressed).toBe(true);
    expect(metrics(applyFilter(rows, f({ lop: '11A1' }))).suppressed).toBe(false);
  });
  it('reset khôi phục bộ lọc và số liệu ban đầu', () => {
    const initial = metrics(applyFilter(rows, resetFilter()));
    let cur = f({ cap: 'THCS', khoi: '8', lop: '8A2', mon: 'Toán' });
    expect(metrics(applyFilter(rows, cur)).entries).toBe(13);
    cur = resetFilter();
    expect(cur).toEqual(DEFAULT_FILTER);
    expect(metrics(applyFilter(rows, cur))).toEqual(initial);
    expect(applyFilter(rows, cur)).toHaveLength(rows.length);
  });
});

describe('L09 – nhóm cần rà soát', () => {
  it('dưới 5 ở ≥ 2 môn, điểm trống không tính, bỏ qua bộ lọc môn', () => {
    const list = reviewList(rows, resetFilter());
    expect(list.length).toBeGreaterThan(0);
    for (const it of list) {
      expect(it.mons.length).toBeGreaterThanOrEqual(2);
      for (const mon of it.mons) {
        const r = rows.find((x) => x.ma_hs === it.ma_hs && x.mon === mon)!;
        expect(r.diem).not.toBeNull();
        expect(r.diem!).toBeLessThan(5);
      }
    }
    expect(reviewList(rows, f({ mon: 'Toán' }))).toEqual(list);
    const byKhoi = ['8', '9', '10', '11'].flatMap((khoi) => reviewList(rows, f({ khoi })));
    expect(byKhoi.length).toBe(list.length);
  });
});

describe('L09 – biểu đồ và bảng hành động', () => {
  it('SVG có title, desc, nhãn số và ký hiệu không chỉ dùng màu', () => {
    const svg = histogramSvg(histogram(rows), 'Toàn trường');
    expect(svg).toContain('<title id="l09-svg-t">');
    expect(svg).toContain('<desc');
    expect(svg).toContain('url(#l09-hatch)');
    expect(svg).toContain('>68</text>');
    expect(svg).toContain('viewBox');
  });
  it('kiểm tra hành động và xuất CSV', () => {
    expect(validDate('29/02/2028')).toBe(true);
    expect(validDate('31/02/2027')).toBe(false);
    expect(validateAction({ viec: '', nguoi: 'PHT', han: '01/13/2027' })).toHaveLength(2);
    expect(validateAction({ viec: 'Gặp HS_DEMO_005', nguoi: 'GVCN', han: '15/01/2027' })[0]).toContain('Không ghi mã học sinh');
    for (const a of SAMPLE_ACTIONS) expect(validateAction(a)).toEqual([]);
    const csv = actionsToCsv([{ viec: 'Rà soát, đối chiếu "điểm"', nguoi: 'TTCM', han: '15/01/2027' }]);
    expect(csv).toBe('stt,viec,nguoi_phu_trach,han\n1,"Rà soát, đối chiếu ""điểm""",TTCM,15/01/2027\n');
  });
});
