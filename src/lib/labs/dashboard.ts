/**
 * Logic Lab L09 – Dashboard chất lượng (Buổi 6, mục 12 Master Prompt V2).
 * Dữ liệu điểm cuối kỳ HƯ CẤU, sinh có hạt giống cố định (cùng kết quả mọi lần).
 * Quy tắc: điểm trống = chưa có điểm (không tính là 0); nhóm < 5 học sinh ẩn số liệu;
 * danh sách "cần rà soát" chỉ là ví dụ sàng lọc nội bộ, không phải quy tắc xếp loại.
 */
export type Cap = 'THCS' | 'THPT';
export interface ScoreRow {
  cap: Cap;
  khoi: number;
  lop: string;
  mon: string;
  ma_hs: string;
  /** null = chưa có điểm. */
  diem: number | null;
}

export const SEED = 20261216;
export const SUBJECTS = ['Toán', 'Ngữ văn', 'Tiếng Anh'] as const;
export const MIN_GROUP = 5;
export const REVIEW_THRESHOLD = 2;
export const REVIEW_NOTE = 'Chỉ để giáo viên rà soát, không phải quy tắc xếp loại, không ra quyết định về học sinh.';
export const CAUSALITY_NOTE = 'Tương quan không chứng minh nhân quả: chênh lệch giữa lớp/môn cần tìm hiểu bối cảnh trước khi kết luận.';

/** Lớp hư cấu: sĩ số và mức trung bình giả định. 11A2 cố ý chỉ có 4 học sinh để minh họa "mẫu quá nhỏ". */
export const CLASSES: { cap: Cap; khoi: number; lop: string; n: number; mean: number }[] = [
  { cap: 'THCS', khoi: 8, lop: '8A1', n: 14, mean: 6.8 },
  { cap: 'THCS', khoi: 8, lop: '8A2', n: 13, mean: 6.0 },
  { cap: 'THCS', khoi: 9, lop: '9A1', n: 14, mean: 7.0 },
  { cap: 'THCS', khoi: 9, lop: '9A2', n: 12, mean: 5.7 },
  { cap: 'THPT', khoi: 10, lop: '10A1', n: 15, mean: 6.5 },
  { cap: 'THPT', khoi: 10, lop: '10A2', n: 13, mean: 6.1 },
  { cap: 'THPT', khoi: 11, lop: '11A1', n: 12, mean: 6.9 },
  { cap: 'THPT', khoi: 11, lop: '11A2', n: 4, mean: 6.0 },
];
const SUBJECT_OFFSET: Record<string, number> = { Toán: -0.3, 'Ngữ văn': 0.2, 'Tiếng Anh': 0 };
const MISSING_RATE = 0.05;

/** PRNG mulberry32 – xác định theo hạt giống. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateDataset(seed = SEED): ScoreRow[] {
  const rnd = mulberry32(seed);
  const normal = () => {
    const u = Math.max(rnd(), 1e-12);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
  };
  const rows: ScoreRow[] = [];
  let id = 0;
  for (const c of CLASSES) {
    for (let s = 0; s < c.n; s++) {
      id++;
      const ma_hs = `HS_DEMO_${String(id).padStart(3, '0')}`;
      const ability = c.mean + normal() * 1.3;
      for (const mon of SUBJECTS) {
        const raw = ability + SUBJECT_OFFSET[mon] + normal() * 0.9;
        const missing = rnd() < MISSING_RATE;
        const diem = missing ? null : Math.round(Math.min(10, Math.max(0, raw)) * 10) / 10;
        rows.push({ cap: c.cap, khoi: c.khoi, lop: c.lop, mon, ma_hs, diem });
      }
    }
  }
  return rows;
}

export const CSV_HEADER = 'cap,khoi,lop,mon,ma_hs,diem';
export function toCsv(rows: ScoreRow[]): string {
  return [CSV_HEADER, ...rows.map((r) => [r.cap, r.khoi, r.lop, r.mon, r.ma_hs, r.diem === null ? '' : String(r.diem)].join(','))].join('\n') + '\n';
}

/* ---------------- Bộ lọc ---------------- */

/** Chuỗi rỗng = tất cả. */
export interface Filter { cap: string; khoi: string; lop: string; mon: string }
export const DEFAULT_FILTER: Filter = Object.freeze({ cap: '', khoi: '', lop: '', mon: '' }) as Filter;
export const resetFilter = (): Filter => ({ ...DEFAULT_FILTER });

export function applyFilter(rows: ScoreRow[], f: Filter): ScoreRow[] {
  return rows.filter((r) => (!f.cap || r.cap === f.cap) && (!f.khoi || String(r.khoi) === f.khoi) && (!f.lop || r.lop === f.lop) && (!f.mon || r.mon === f.mon));
}

const uniq = <T,>(xs: T[]) => [...new Set(xs)];

/** Lựa chọn hợp lệ theo tầng: khối phụ thuộc cấp, lớp phụ thuộc cấp + khối. */
export function options(rows: ScoreRow[], f: Filter) {
  const byCap = rows.filter((r) => !f.cap || r.cap === f.cap);
  const byKhoi = byCap.filter((r) => !f.khoi || String(r.khoi) === f.khoi);
  return {
    caps: uniq(rows.map((r) => r.cap)),
    khois: uniq(byCap.map((r) => String(r.khoi))),
    lops: uniq(byKhoi.map((r) => r.lop)),
    mons: uniq(rows.map((r) => r.mon)),
  };
}

/** Bỏ lựa chọn không còn hợp lệ khi đổi tầng trên (ví dụ đổi cấp THPT thì khối 8 bị bỏ). */
export function normalizeFilter(rows: ScoreRow[], f: Filter): Filter {
  const out = { ...f };
  if (out.khoi && !options(rows, { ...out, khoi: '', lop: '' }).khois.includes(out.khoi)) out.khoi = '';
  if (out.lop && !options(rows, { ...out, lop: '' }).lops.includes(out.lop)) out.lop = '';
  return out;
}

/* ---------------- Chỉ số ---------------- */

export interface Metrics {
  /** Số học sinh (mã khác nhau) trong nhóm lọc – mẫu số. */
  students: number;
  /** Số học sinh có ít nhất một điểm. */
  studentsWithScore: number;
  /** Số lượt điểm (học sinh × môn) trong nhóm lọc. */
  entries: number;
  /** Số lượt có điểm. */
  scored: number;
  /** Số lượt chưa có điểm (không tính là 0). */
  missing: number;
  sum: number;
  mean: number | null;
  below5: number;
  /** below5 / scored. */
  below5Rate: number | null;
  /** Nhóm dưới MIN_GROUP học sinh: ẩn số liệu. */
  suppressed: boolean;
}

export function metrics(rows: ScoreRow[]): Metrics {
  const students = new Set(rows.map((r) => r.ma_hs));
  const scoredRows = rows.filter((r) => r.diem !== null);
  const sum = scoredRows.reduce((s, r) => s + (r.diem as number), 0);
  const below5 = scoredRows.filter((r) => (r.diem as number) < 5).length;
  return {
    students: students.size,
    studentsWithScore: new Set(scoredRows.map((r) => r.ma_hs)).size,
    entries: rows.length,
    scored: scoredRows.length,
    missing: rows.length - scoredRows.length,
    sum: Math.round(sum * 10) / 10,
    mean: scoredRows.length ? sum / scoredRows.length : null,
    below5,
    below5Rate: scoredRows.length ? below5 / scoredRows.length : null,
    suppressed: students.size < MIN_GROUP,
  };
}

/** Phân phối điểm: 10 khoảng [0;1), [1;2) … [9;10]. Chỉ tính lượt có điểm. */
export function histogram(rows: ScoreRow[]): { label: string; from: number; count: number }[] {
  const bins = Array.from({ length: 10 }, (_, i) => ({ label: `${i}–${i + 1}`, from: i, count: 0 }));
  for (const r of rows) if (r.diem !== null) bins[Math.min(9, Math.floor(r.diem))].count++;
  return bins;
}

export interface GroupRow { cap: Cap; khoi: number; lop: string; m: Metrics }
export function byClass(rows: ScoreRow[]): GroupRow[] {
  const lops = uniq(rows.map((r) => r.lop));
  return lops.map((lop) => {
    const rs = rows.filter((r) => r.lop === lop);
    return { cap: rs[0].cap, khoi: rs[0].khoi, lop, m: metrics(rs) };
  });
}

export interface ReviewItem { ma_hs: string; lop: string; mons: string[] }
/**
 * Ví dụ sàng lọc nội bộ: học sinh có điểm dưới 5 ở ≥ threshold môn (điểm trống không tính).
 * Luôn xét đủ các môn trong phạm vi cấp/khối/lớp đang lọc (bỏ qua bộ lọc môn).
 */
export function reviewList(rows: ScoreRow[], f: Filter, threshold = REVIEW_THRESHOLD): ReviewItem[] {
  const rs = applyFilter(rows, { ...f, mon: '' });
  const map = new Map<string, ReviewItem>();
  for (const r of rs) {
    if (r.diem === null || r.diem >= 5) continue;
    const it = map.get(r.ma_hs) ?? { ma_hs: r.ma_hs, lop: r.lop, mons: [] };
    it.mons.push(r.mon);
    map.set(r.ma_hs, it);
  }
  return [...map.values()].filter((x) => x.mons.length >= threshold);
}

/* ---------------- Định dạng và biểu đồ ---------------- */

export function fmtNum(x: number | null, digits = 2): string {
  if (x === null) return 'chưa tính được';
  return x.toLocaleString('vi-VN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
export function fmtPct(r: number | null): string {
  return r === null ? 'chưa tính được' : `${fmtNum(r * 100, 1)}%`;
}

/** Biểu đồ cột SVG tự vẽ: có <title>/<desc>, nhãn số trên cột, cột dưới 5 điểm có gạch chéo (không chỉ dùng màu). */
export function histogramSvg(bins: { label: string; from: number; count: number }[], caption: string): string {
  const W = 520, H = 260, left = 36, bottom = 40, top = 24, gap = 8;
  const max = Math.max(1, ...bins.map((b) => b.count));
  const bw = (W - left - 10) / bins.length - gap;
  const total = bins.reduce((s, b) => s + b.count, 0);
  const bars = bins.map((b, i) => {
    const h = ((H - top - bottom) * b.count) / max;
    const x = left + i * (bw + gap) + gap / 2;
    const y = H - bottom - h;
    const low = b.from < 5;
    const label = `${b.label} điểm${low ? ' (dưới 5)' : ''}: ${b.count} lượt`;
    return `<g><title>${label}</title>`
      + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="${low ? 'url(#l09-hatch)' : '#0f766e'}" stroke="${low ? '#a33a2a' : '#0b5c56'}" stroke-width="1.5"/>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#15202b">${b.count}</text>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${H - bottom + 16}" text-anchor="middle" font-size="12" fill="#15202b">${b.label}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="l09-svg-t l09-svg-d" xmlns="http://www.w3.org/2000/svg">`
    + `<title id="l09-svg-t">Phân phối điểm – ${caption}</title>`
    + `<desc id="l09-svg-d">Biểu đồ cột, ${total} lượt có điểm chia theo 10 khoảng; cột gạch chéo là khoảng dưới 5 điểm. ${bins.map((b) => `${b.label}: ${b.count}`).join('; ')}.</desc>`
    + `<defs><pattern id="l09-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fdecea"/><line x1="0" y1="0" x2="0" y2="8" stroke="#a33a2a" stroke-width="3"/></pattern></defs>`
    + `<line x1="${left}" y1="${H - bottom}" x2="${W - 6}" y2="${H - bottom}" stroke="#4a5a6a"/>`
    + bars
    + `<text x="${left}" y="${H - 6}" font-size="12" fill="#4a5a6a">Khoảng điểm (cột gạch chéo = dưới 5; số trên cột = số lượt điểm)</text>`
    + `</svg>`;
}

/* ---------------- Bảng hành động rà soát ---------------- */

export interface ActionItem { viec: string; nguoi: string; han: string }

/** Hạn dạng dd/mm/yyyy và là ngày có thật. */
export function validDate(s: string): boolean {
  const m = s.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return false;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

export function validateAction(a: Partial<ActionItem>): string[] {
  const errs: string[] = [];
  if (!a.viec?.trim()) errs.push('Chưa nhập việc cần làm.');
  if (!a.nguoi?.trim()) errs.push('Chưa nhập người phụ trách (ghi vai trò, ví dụ "TTCM Toán").');
  if (!a.han?.trim()) errs.push('Chưa nhập hạn.');
  else if (!validDate(a.han)) errs.push(`Hạn "${a.han}" không hợp lệ; nhập dạng dd/mm/yyyy, ví dụ 15/01/2027.`);
  if (/HS_DEMO_\d+/i.test(`${a.viec ?? ''} ${a.nguoi ?? ''}`)) errs.push('Không ghi mã học sinh vào bảng hành động; mô tả theo nhóm/lớp.');
  return errs;
}

const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
export function actionsToCsv(items: ActionItem[]): string {
  return ['stt,viec,nguoi_phu_trach,han', ...items.map((a, i) => [String(i + 1), a.viec, a.nguoi, a.han].map(cell).join(','))].join('\n') + '\n';
}

export const SAMPLE_ACTIONS: ActionItem[] = [
  { viec: 'Rà soát nguyên nhân dữ liệu thiếu điểm, nhắc GV bộ môn cập nhật', nguoi: 'PHT chuyên môn', han: '15/01/2027' },
  { viec: 'Họp tổ Toán xem lại đề và kết quả lớp 9A2 trước khi kết luận', nguoi: 'TTCM Toán', han: '22/01/2027' },
];
