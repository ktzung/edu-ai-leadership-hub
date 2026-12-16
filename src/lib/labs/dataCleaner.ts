/**
 * Logic Lab L05 – làm sạch dữ liệu (mục 09 Master Prompt V2). Không đụng DOM.
 * Nguyên tắc:
 * - Bản gốc bất biến: mọi thao tác tạo bản làm việc mới từ bản gốc + các bước đã áp dụng.
 * - Chỉ tự sửa khoảng trắng thừa (TRIM như Excel: bỏ đầu/cuối, gộp khoảng trắng giữa).
 * - Trùng mã, thiếu ô, ngày sai, chuyên cần ngoài 0–100: đưa vào danh sách cần xác minh, không tự xóa, không tự đoán.
 * - Mỗi bước áp dụng/hoàn tác có dấu vết: ai, lúc nào, dòng, cột, trước/sau.
 */

export const REQUIRED_COLUMNS = ['id', 'lop', 'ngay_cap_nhat', 'trang_thai', 'chuyen_can'] as const;
export type RequiredColumn = (typeof REQUIRED_COLUMNS)[number];

export const COLUMN_LABELS: Record<string, string> = {
  id: 'Mã HS',
  lop: 'Lớp',
  ngay_cap_nhat: 'Ngày cập nhật',
  trang_thai: 'Trạng thái',
  chuyen_can: 'Chuyên cần (%)',
};

export const MAX_ROWS = 2000;
export const MAX_BYTES = 1_000_000;

export interface Table {
  header: string[];
  rows: string[][];
}

export type ParseResult = { ok: true; table: Table; warnings: string[] } | { ok: false; error: string };

/** Đọc CSV (RFC 4180: dấu phẩy, ngoặc kép, CRLF/LF), bỏ BOM. Giữ nguyên giá trị ô, kể cả khoảng trắng. */
export function parseCsv(text: string): ParseResult {
  if (text.length > MAX_BYTES) return { ok: false, error: `Tệp quá lớn (giới hạn ${MAX_BYTES / 1_000_000} MB cho lab).` };
  const src = text.replace(/^\uFEFF/, '');
  if (!src.trim()) return { ok: false, error: 'Chưa có nội dung CSV.' };
  const records: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else inQuotes = false;
      } else cell += ch;
      continue;
    }
    if (ch === '"' && cell.trim() === '') {
      inQuotes = true;
      cell = '';
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      records.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  if (inQuotes) return { ok: false, error: 'CSV có ngoặc kép chưa đóng.' };
  if (cell !== '' || row.length) {
    row.push(cell);
    records.push(row);
  }
  const nonEmpty = records.filter((r) => !(r.length === 1 && r[0].trim() === ''));
  if (!nonEmpty.length) return { ok: false, error: 'Chưa có nội dung CSV.' };
  const header = nonEmpty[0].map((h) => h.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter((c) => !header.includes(c));
  if (missing.length)
    return { ok: false, error: `Thiếu cột bắt buộc: ${missing.join(', ')}. Dòng tiêu đề cần có: ${REQUIRED_COLUMNS.join(', ')}.` };
  const dupHeader = header.filter((h, i) => header.indexOf(h) !== i);
  if (dupHeader.length) return { ok: false, error: `Tiêu đề có cột lặp: ${[...new Set(dupHeader)].join(', ')}.` };
  const body = nonEmpty.slice(1);
  if (!body.length) return { ok: false, error: 'CSV chỉ có dòng tiêu đề, chưa có dữ liệu.' };
  if (body.length > MAX_ROWS) return { ok: false, error: `CSV có ${body.length} dòng; lab giới hạn ${MAX_ROWS} dòng.` };
  const warnings: string[] = [];
  const rows: string[][] = [];
  for (let i = 0; i < body.length; i++) {
    const r = body[i];
    if (r.length > header.length)
      return { ok: false, error: `Dòng dữ liệu thứ ${i + 1} có ${r.length} ô, nhiều hơn ${header.length} cột tiêu đề. Kiểm tra dấu phẩy trong ô (cần đặt trong ngoặc kép).` };
    if (r.length < header.length) warnings.push(`Dòng ${i + 2} thiếu ${header.length - r.length} ô ở cuối; coi là ô trống.`);
    rows.push([...r, ...Array<string>(header.length - r.length).fill('')]);
  }
  return { ok: true, table: { header, rows }, warnings };
}

/** TRIM kiểu bảng tính: bỏ khoảng trắng đầu/cuối, gộp nhiều khoảng trắng (kể cả tab, NBSP) thành một. */
export function trimSpaces(v: string): string {
  return v.replace(/\s+/g, ' ').trim();
}

/** Ngày hợp lệ dạng DD/MM/YYYY, có kiểm tra lịch (năm nhuận). */
export function isValidDate(v: string): boolean {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  if (!m) return false;
  const d = Number(m[1]);
  const mo = Number(m[2]);
  const y = Number(m[3]);
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1) return false;
  const days = [31, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return d <= days[mo - 1];
}

/** Số phần trăm: "96", "96%", "96,5", "96.5". Trả null nếu không phải số. */
export function parsePercent(v: string): number | null {
  const s = v.trim();
  if (!/^-?\d+(?:[.,]\d+)?\s*%?$/.test(s)) return null;
  return Number(s.replace('%', '').trim().replace(',', '.'));
}

export type IssueType = 'whitespace' | 'duplicate' | 'missing' | 'date' | 'range' | 'number';

export const ISSUE_LABELS: Record<IssueType, string> = {
  whitespace: 'Khoảng trắng thừa',
  duplicate: 'Trùng mã',
  missing: 'Thiếu ô bắt buộc',
  date: 'Ngày sai định dạng',
  range: 'Ngoài phạm vi 0–100',
  number: 'Không phải số',
};

export interface Issue {
  row: number; // chỉ số dòng dữ liệu, từ 0
  line: number; // số dòng trong tệp CSV (tiêu đề là dòng 1)
  id: string; // mã đã TRIM, để đối chiếu
  column: string;
  type: IssueType;
  value: string;
  message: string;
  action: string;
  auto: boolean; // true = được phép tự sửa (chỉ TRIM)
}

const col = (t: Table, name: string) => t.header.indexOf(name);

/** Phát hiện lỗi trên một bảng. Kiểm tra ngày/số trên giá trị đã TRIM để không báo trùng lặp với lỗi khoảng trắng. */
export function detectIssues(t: Table): Issue[] {
  const out: Issue[] = [];
  const iId = col(t, 'id');
  const iDate = col(t, 'ngay_cap_nhat');
  const iAtt = col(t, 'chuyen_can');
  const idOf = (r: string[]) => trimSpaces(r[iId] ?? '');
  t.rows.forEach((r, row) => {
    const line = row + 2;
    const id = idOf(r);
    const base = { row, line, id };
    t.header.forEach((h, c) => {
      const v = r[c] ?? '';
      if (v !== trimSpaces(v))
        out.push({ ...base, column: h, type: 'whitespace', value: v, message: `Ô "${COLUMN_LABELS[h] ?? h}" có khoảng trắng thừa.`, action: 'Tự TRIM (xem trước rồi áp dụng).', auto: true });
    });
    for (const h of REQUIRED_COLUMNS) {
      const c = col(t, h);
      const v = trimSpaces(r[c] ?? '');
      if (v === '')
        out.push({
          ...base,
          column: h,
          type: 'missing',
          value: r[c] ?? '',
          message: h === 'id' ? 'Thiếu mã học sinh: không ghép được với hồ sơ.' : `Thiếu "${COLUMN_LABELS[h]}".`,
          action: 'Đưa vào danh sách cần xác minh; hỏi người quản lý hồ sơ, không tự điền.',
          auto: false,
        });
    }
    const d = trimSpaces(r[iDate] ?? '');
    if (d && !isValidDate(d))
      out.push({ ...base, column: 'ngay_cap_nhat', type: 'date', value: r[iDate], message: `Ngày "${d}" không phải DD/MM/YYYY hợp lệ.`, action: 'Cần xác minh ngày gốc; không tự chuyển đổi vì có thể nhầm ngày/tháng.', auto: false });
    const a = trimSpaces(r[iAtt] ?? '');
    if (a) {
      const n = parsePercent(a);
      if (n === null)
        out.push({ ...base, column: 'chuyen_can', type: 'number', value: r[iAtt], message: `Chuyên cần "${a}" không phải số.`, action: 'Cần xác minh với sổ điểm danh; không tự đoán.', auto: false });
      else if (n < 0 || n > 100)
        out.push({ ...base, column: 'chuyen_can', type: 'range', value: r[iAtt], message: `Chuyên cần ${a} nằm ngoài 0–100%.`, action: 'Cần xác minh với sổ điểm danh; không tự cắt về 100.', auto: false });
    }
  });
  // Trùng theo khóa id (sau TRIM). Đánh dấu mọi dòng trong nhóm, không xóa dòng nào.
  const groups = new Map<string, number[]>();
  t.rows.forEach((r, i) => {
    const id = idOf(r);
    if (id) groups.set(id, [...(groups.get(id) ?? []), i]);
  });
  for (const [id, idx] of groups) {
    if (idx.length < 2) continue;
    const norm = idx.map((i) => t.rows[i].map(trimSpaces).join('\u0001'));
    const same = norm.every((x) => x === norm[0]);
    const lines = idx.map((i) => i + 2).join(', ');
    for (const row of idx)
      out.push({
        row,
        line: row + 2,
        id,
        column: 'id',
        type: 'duplicate',
        value: t.rows[row][iId],
        message: `Mã ${id} xuất hiện ở dòng ${lines} (${same ? 'giống hệt nhau' : 'nội dung khác nhau'}).`,
        action: 'Chờ xác minh: đối chiếu hồ sơ gốc, người có thẩm quyền quyết định giữ dòng nào. Không tự xóa.',
        auto: false,
      });
  }
  return out.sort((x, y) => x.row - y.row || x.column.localeCompare(y.column) || x.type.localeCompare(y.type));
}

export interface Change {
  row: number;
  column: string;
  before: string;
  after: string;
}

/** Đề xuất sửa an toàn: chỉ TRIM, mỗi ô một thay đổi. */
export function proposeFixes(t: Table): Change[] {
  const out: Change[] = [];
  t.rows.forEach((r, row) =>
    t.header.forEach((h, c) => {
      const v = r[c] ?? '';
      const after = trimSpaces(v);
      if (v !== after) out.push({ row, column: h, before: v, after });
    }),
  );
  return out;
}

export interface Step {
  no: number;
  by: string;
  at: string;
  changes: Change[];
}

export interface AuditEntry {
  at: string;
  by: string;
  action: 'Áp dụng' | 'Hoàn tác';
  step: number;
  line: number;
  id: string;
  column: string;
  before: string;
  after: string;
}

export interface Session {
  original: Table;
  steps: Step[];
  audit: AuditEntry[];
}

export function newSession(original: Table): Session {
  return { original, steps: [], audit: [] };
}

function clone(t: Table): Table {
  return { header: [...t.header], rows: t.rows.map((r) => [...r]) };
}

/** Bản làm việc = bản sao bản gốc + các bước theo thứ tự. Không bao giờ sửa bản gốc. */
export function working(s: Pick<Session, 'original' | 'steps'>): Table {
  const t = clone(s.original);
  for (const st of s.steps)
    for (const ch of st.changes) {
      const c = col(t, ch.column);
      if (c >= 0 && t.rows[ch.row] && t.rows[ch.row][c] === ch.before) t.rows[ch.row][c] = ch.after;
    }
  return t;
}

export type StepResult = { ok: true; session: Session } | { ok: false; error: string };

/** Áp dụng một bước gồm các thay đổi đã chọn trong bản xem trước. Chỉ chấp nhận thay đổi TRIM khớp bản làm việc hiện tại. */
export function applyStep(s: Session, changes: Change[], by: string, at: string): StepResult {
  const who = trimSpaces(by);
  if (!who) return { ok: false, error: 'Nhập người xử lý trước khi áp dụng (ví dụ: chức danh hoặc mã cán bộ).' };
  if (!changes.length) return { ok: false, error: 'Chưa chọn thay đổi nào trong bản xem trước.' };
  const cur = working(s);
  for (const ch of changes) {
    const c = col(cur, ch.column);
    if (c < 0 || !cur.rows[ch.row]) return { ok: false, error: `Không tìm thấy ô dòng ${ch.row + 2}, cột ${ch.column}.` };
    if (cur.rows[ch.row][c] !== ch.before) return { ok: false, error: `Ô dòng ${ch.row + 2}, cột ${ch.column} đã thay đổi; tải lại bản xem trước.` };
    if (ch.after !== trimSpaces(ch.before)) return { ok: false, error: 'Lab chỉ tự sửa khoảng trắng thừa (TRIM). Các lỗi khác cần xác minh thủ công.' };
  }
  const no = (s.steps.at(-1)?.no ?? 0) + 1;
  const iId = col(cur, 'id');
  const step: Step = { no, by: who, at, changes: changes.map((c) => ({ ...c })) };
  const audit: AuditEntry[] = changes.map((c) => ({ at, by: who, action: 'Áp dụng', step: no, line: c.row + 2, id: trimSpaces(cur.rows[c.row][iId] ?? ''), column: c.column, before: c.before, after: c.after }));
  return { ok: true, session: { original: s.original, steps: [...s.steps, step], audit: [...s.audit, ...audit] } };
}

/** Hoàn tác bước gần nhất; ghi lại vào log (không xóa dấu vết của bước đã hoàn tác). */
export function undoStep(s: Session, by: string, at: string): StepResult {
  const last = s.steps.at(-1);
  if (!last) return { ok: false, error: 'Chưa có bước nào để hoàn tác.' };
  const who = trimSpaces(by) || last.by;
  const iId = col(s.original, 'id');
  const audit: AuditEntry[] = last.changes.map((c) => ({ at, by: who, action: 'Hoàn tác', step: last.no, line: c.row + 2, id: trimSpaces(s.original.rows[c.row]?.[iId] ?? ''), column: c.column, before: c.after, after: c.before }));
  return { ok: true, session: { original: s.original, steps: s.steps.slice(0, -1), audit: [...s.audit, ...audit] } };
}

/** Lỗi cần người xác minh (mọi lỗi trừ khoảng trắng). */
export function exceptions(t: Table): Issue[] {
  return detectIssues(t).filter((i) => !i.auto);
}

function csvCell(v: string): string {
  // Chặn công thức khi mở bằng bảng tính (=, +, @, tab). Giữ số âm "-5" để không đổi dữ liệu.
  const safe = /^[=+@\t\r]/.test(v) ? `'${v}` : v;
  return /[",\n\r]/.test(safe) || safe !== safe.trim() ? `"${safe.replaceAll('"', '""')}"` : safe;
}
const line = (cells: string[]) => cells.map(csvCell).join(',');

export function tableCsv(t: Table): string {
  return [line(t.header), ...t.rows.map(line)].join('\n') + '\n';
}

/** CSV đã sạch: giữ mọi dòng (kể cả trùng), không điền ô trống; thêm cột đánh dấu cần xác minh. */
export function cleanCsv(t: Table): string {
  const ex = exceptions(t);
  const byRow = new Map<number, string[]>();
  for (const e of ex) byRow.set(e.row, [...(byRow.get(e.row) ?? []), `${ISSUE_LABELS[e.type]} (${e.column})`]);
  return [line([...t.header, 'can_xac_minh', 'ly_do_xac_minh']), ...t.rows.map((r, i) => line([...r, byRow.has(i) ? 'Có' : 'Không', [...new Set(byRow.get(i) ?? [])].join('; ')]))].join('\n') + '\n';
}

export function exceptionsCsv(t: Table, handler: string): string {
  const head = ['dong', 'id', 'cot', 'loai_loi', 'gia_tri', 'mo_ta', 'xu_ly_de_xuat', 'nguoi_xu_ly', 'trang_thai'];
  return [line(head), ...exceptions(t).map((e) => line([String(e.line), e.id, e.column, ISSUE_LABELS[e.type], e.value, e.message, e.action, trimSpaces(handler), 'Chờ xác minh']))].join('\n') + '\n';
}

export function logCsv(audit: AuditEntry[]): string {
  const head = ['thoi_gian', 'nguoi_xu_ly', 'hanh_dong', 'buoc', 'dong', 'id', 'cot', 'truoc', 'sau'];
  return [line(head), ...audit.map((a) => line([a.at, a.by, a.action, String(a.step), String(a.line), a.id, a.column, a.before, a.after]))].join('\n') + '\n';
}

/** Hiển thị khoảng trắng để người dùng nhìn thấy: mỗi khoảng trắng thừa thành "␣". */
export function showSpaces(v: string): string {
  return v
    .replace(/^\s+|\s+$/g, (m) => '␣'.repeat(m.length))
    .replace(/\s{2,}/g, (m) => '␣'.repeat(m.length))
    .replace(/[^\S ]/g, '␣');
}

/** Dữ liệu lỗi mẫu (hư cấu) – trùng nội dung với public/downloads/datasets/hs-demo-loi.csv. */
export const SAMPLE_CSV = [
  'id,lop,ngay_cap_nhat,trang_thai,chuyen_can',
  ' HS_DEMO_01 ,8A,02/12/2026,Đang  học,96',
  'HS_DEMO_02,8A,03/12/2026,Đang học,92',
  'HS_DEMO_02,8A,03/12/2026,Đang học,92',
  'HS_DEMO_03,,04/12/2026,Đang học,88',
  'HS_DEMO_04,8B,2026-12-05,Đang học,90',
  'HS_DEMO_05,8B,05/12/2026,Đang học,105',
  'HS_DEMO_06,8C,05/12/2026,Đang học,100',
  'HS_DEMO_07,8C,06/12/2026,Chuyển trường,0',
  'HS_DEMO_08,8A,01/12/2026,Đang học,85',
].join('\n') + '\n';
