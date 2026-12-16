/**
 * Logic Lab L02 – Ma trận RACI (Buổi 2, mục 04 + mục 12 Master Prompt V2).
 * Quy tắc: mỗi nhiệm vụ có đúng một A; thiếu A hoặc nhiều A là lỗi có giải thích; không có R là cảnh báo; cho phép nhiều R.
 * Kèm khung "Quick win 30 ngày" (việc, thước đo, người phụ trách, hạn). Không đụng DOM.
 */
export type Level = 'MN' | 'TH' | 'THCS' | 'THPT';
export type Code = '' | 'R' | 'A' | 'C' | 'I';
export const CODES: Code[] = ['', 'R', 'A', 'C', 'I'];
export const CODE_LABEL: Record<Code, string> = {
  '': '(trống)',
  R: 'R – Thực hiện',
  A: 'A – Chịu trách nhiệm cuối',
  C: 'C – Tham vấn',
  I: 'I – Được thông báo',
};
export const isCode = (v: unknown): v is Code => typeof v === 'string' && (CODES as string[]).includes(v);
export const isLevel = (v: unknown): v is Level => v === 'MN' || v === 'TH' || v === 'THCS' || v === 'THPT';

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'MN', label: 'Mầm non' },
  { id: 'TH', label: 'Tiểu học' },
  { id: 'THCS', label: 'Trung học cơ sở' },
  { id: 'THPT', label: 'Trung học phổ thông' },
];

export const DEFAULT_ROLES = ['Hiệu trưởng (HT)', 'Phó hiệu trưởng (PHT)', 'Tổ trưởng chuyên môn (TTCM)', 'Giáo viên (GV)', 'Văn thư/Nhân viên'];
export const SIZE = 5;

export interface QuickWin {
  task: string;
  measure: string;
  owner: string;
  due: string; // YYYY-MM-DD
}

export interface Matrix {
  level: Level;
  tasks: string[];
  roles: string[];
  cells: Code[][]; // cells[nhiệm vụ][vai trò]
  quickWins: QuickWin[];
}

/** Viết gọn một hàng: mỗi ký tự là mã của một vai trò, dấu cách = trống. */
const r = (s: string): Code[] => s.split('').map((c) => (isCode(c) ? c : ''));

/** Bộ nhiệm vụ mẫu theo cấp học (Buổi 2). Mẫu cố ý có 1 nhiệm vụ hai A và 1 nhiệm vụ thiếu A để học viên sửa. */
export const SAMPLE_TASKS: Record<Level, { tasks: string[]; cells: Code[][] }> = {
  MN: {
    tasks: [
      'Lập và công khai khẩu phần, thực đơn bán trú',
      'Thu phí không dùng tiền mặt và đối soát hằng tháng',
      'Theo dõi sức khỏe, cân đo của trẻ trên phần mềm',
      'Gửi thông báo cho phụ huynh qua kênh chính thức',
      'Hỗ trợ giáo viên dùng sổ theo dõi trẻ điện tử',
    ],
    cells: [r('ARCIR'), r('ARIIR'), r('IACRR'), r('AACRI'), r('ICRR ')],
  },
  TH: {
    tasks: [
      'Nhập nhận xét và ký số học bạ số',
      'Bồi dưỡng đồng đẳng 15 phút mỗi tuần',
      'Báo cáo tuần của giáo viên chủ nhiệm',
      'Cập nhật cơ sở dữ liệu ngành',
      'Quản lý kho học liệu số khối 1–5',
    ],
    cells: [r('ACCRI'), r('IARRI'), r('IACRR'), r('AAIIR'), r('ICRRI')],
  },
  THCS: {
    tasks: [
      'Vận hành sổ điểm điện tử',
      'Hoàn thiện học bạ số khối 6–9',
      'Duyệt kế hoạch bài dạy điện tử',
      'Ban hành quy tắc nhóm công vụ và nhóm lớp',
      'Kiểm tra nội bộ hồ sơ tổ',
    ],
    cells: [r('IACRR'), r('ARCRI'), r('ICARI'), r('AACIR'), r('CRRII')],
  },
  THPT: {
    tasks: [
      'Tuyển sinh lớp 10',
      'Học bạ số liên thông',
      'Công khai tài chính trên trang thông tin điện tử',
      'Ôn thi tốt nghiệp và theo dõi chỉ số',
      'Tổ nòng cốt chia sẻ sáng kiến số',
    ],
    cells: [r('ARCIR'), r('IACRR'), r('ACIIR'), r('AARRI'), r('CIRRI')],
  },
};

const blankCells = (): Code[][] => Array.from({ length: SIZE }, () => Array<Code>(SIZE).fill(''));

/** Ma trận trống với tên nhiệm vụ mẫu của cấp học (dùng cho "Làm lại từ đầu"). */
export function emptyMatrix(level: Level): Matrix {
  return { level, tasks: [...SAMPLE_TASKS[level].tasks], roles: [...DEFAULT_ROLES], cells: blankCells(), quickWins: [] };
}

/** Ma trận mẫu đầy đủ của cấp học (có lỗi cố ý để luyện sửa). */
export function sampleMatrix(level: Level): Matrix {
  return {
    level,
    tasks: [...SAMPLE_TASKS[level].tasks],
    roles: [...DEFAULT_ROLES],
    cells: SAMPLE_TASKS[level].cells.map((row) => [...row]),
    quickWins: [],
  };
}

/** Khôi phục ma trận từ dữ liệu lưu; dữ liệu hỏng thì trả ma trận trống. */
export function restore(raw: unknown, fallback: Level = 'THCS'): Matrix {
  const m = raw as Partial<Matrix> | undefined;
  if (!m || !isLevel(m.level) || !Array.isArray(m.tasks) || !Array.isArray(m.roles) || !Array.isArray(m.cells)) return emptyMatrix(fallback);
  const ok =
    m.tasks.length === SIZE && m.roles.length === SIZE && m.cells.length === SIZE &&
    m.tasks.every((x) => typeof x === 'string') && m.roles.every((x) => typeof x === 'string') &&
    m.cells.every((row) => Array.isArray(row) && row.length === SIZE && row.every(isCode));
  if (!ok) return emptyMatrix(m.level);
  const qw = Array.isArray(m.quickWins)
    ? m.quickWins.filter((q): q is QuickWin => !!q && ['task', 'measure', 'owner', 'due'].every((k) => typeof (q as unknown as Record<string, unknown>)[k] === 'string'))
    : [];
  return { level: m.level, tasks: [...m.tasks], roles: [...m.roles], cells: m.cells.map((row) => [...row]), quickWins: qw };
}

export function setCell(m: Matrix, task: number, role: number, code: Code): Matrix {
  if (task < 0 || task >= SIZE || role < 0 || role >= SIZE || !isCode(code)) return m;
  const cells = m.cells.map((row) => [...row]);
  cells[task][role] = code;
  return { ...m, cells };
}

export type IssueKind = 'missing-A' | 'multi-A' | 'no-R';
export interface Issue {
  task: number;
  kind: IssueKind;
  severity: 'error' | 'warning';
  message: string;
}

/** Kiểm tra một nhiệm vụ. */
export function checkTask(m: Matrix, t: number): Issue[] {
  const row = m.cells[t];
  const name = m.tasks[t].trim() || `Nhiệm vụ ${t + 1}`;
  const aRoles = row.map((c, i) => (c === 'A' ? m.roles[i] : null)).filter((x): x is string => x !== null);
  const rCount = row.filter((c) => c === 'R').length;
  const out: Issue[] = [];
  if (aRoles.length === 0)
    out.push({ task: t, kind: 'missing-A', severity: 'error', message: `"${name}": chưa có người chịu trách nhiệm cuối (A). Chọn đúng một vai trò A để có người quyết định và trả lời về kết quả.` });
  else if (aRoles.length > 1)
    out.push({ task: t, kind: 'multi-A', severity: 'error', message: `"${name}": nhiều người cùng chịu trách nhiệm cuối (A: ${aRoles.join(', ')}), dễ đùn đẩy. Chỉ giữ một A; các vai trò còn lại chuyển sang R hoặc C.` });
  if (rCount === 0)
    out.push({ task: t, kind: 'no-R', severity: 'warning', message: `"${name}": chưa có ai thực hiện (R). Nên gán ít nhất một R; nhiều R cũng được nếu ghi rõ phần việc.` });
  return out;
}

export function validateMatrix(m: Matrix) {
  const issues = m.tasks.flatMap((_, t) => checkTask(m, t));
  const errors = issues.filter((i) => i.severity === 'error');
  return { issues, errors, warnings: issues.filter((i) => i.severity === 'warning'), ok: errors.length === 0 };
}

/** Kiểm tra tên nhiệm vụ / vai trò khi sửa. Trả thông báo lỗi hoặc null. */
export function validateName(name: string, kind: 'nhiệm vụ' | 'vai trò'): string | null {
  const v = name.trim();
  if (!v) return `Tên ${kind} không được để trống.`;
  if (v.length > 120) return `Tên ${kind} quá dài (tối đa 120 ký tự).`;
  return null;
}

export function rename(m: Matrix, kind: 'task' | 'role', i: number, name: string): { ok: true; value: Matrix } | { ok: false; error: string } {
  const err = validateName(name, kind === 'task' ? 'nhiệm vụ' : 'vai trò');
  if (err) return { ok: false, error: err };
  if (i < 0 || i >= SIZE) return { ok: false, error: 'Vị trí không hợp lệ.' };
  const list = [...(kind === 'task' ? m.tasks : m.roles)];
  list[i] = name.trim();
  return { ok: true, value: kind === 'task' ? { ...m, tasks: list } : { ...m, roles: list } };
}

/* ---------- Quick win 30 ngày ---------- */
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
export function parseIsoDate(s: string): number | null {
  const mt = ISO.exec(s.trim());
  if (!mt) return null;
  const [y, mo, d] = [Number(mt[1]), Number(mt[2]), Number(mt[3])];
  const t = Date.UTC(y, mo - 1, d);
  const dt = new Date(t);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return t;
}
export const daysBetween = (fromIso: string, toIso: string): number | null => {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  return a === null || b === null ? null : Math.round((b - a) / 86400000);
};
export function todayIso(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export interface QwError {
  field: keyof QuickWin;
  message: string;
}

/** Quick win phải đủ 4 trường, hạn từ hôm nay đến tối đa 30 ngày sau. */
export function validateQuickWin(q: Partial<Record<keyof QuickWin, unknown>>, today: string): QwError[] {
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const errs: QwError[] = [];
  if (!s(q.task)) errs.push({ field: 'task', message: 'Chưa nhập việc cần làm.' });
  if (!s(q.measure)) errs.push({ field: 'measure', message: 'Chưa nhập thước đo (đo bằng gì để biết đã xong).' });
  if (!s(q.owner)) errs.push({ field: 'owner', message: 'Chưa chọn người phụ trách.' });
  const due = s(q.due);
  if (!due) errs.push({ field: 'due', message: 'Chưa nhập hạn hoàn thành.' });
  else {
    const n = daysBetween(today, due);
    if (n === null) errs.push({ field: 'due', message: 'Hạn không hợp lệ (cần dạng năm-tháng-ngày).' });
    else if (n < 0) errs.push({ field: 'due', message: 'Hạn đã qua so với hôm nay.' });
    else if (n > 30) errs.push({ field: 'due', message: `Hạn cách hôm nay ${n} ngày, vượt quá 30 ngày nên không còn là quick win.` });
  }
  return errs;
}

/** Gợi ý không chặn: thước đo nên có con số hoặc mốc kiểm được. */
export function measureHint(measure: string): string | null {
  return /\d/.test(measure) ? null : 'Gợi ý: thước đo nên có con số hoặc mốc kiểm được (ví dụ "5/5 tổ nộp đúng hạn").';
}

export function addQuickWin(m: Matrix, q: QuickWin, today: string): { ok: true; value: Matrix } | { ok: false; errors: QwError[] } {
  const errors = validateQuickWin(q, today);
  if (errors.length) return { ok: false, errors };
  const clean: QuickWin = { task: q.task.trim(), measure: q.measure.trim(), owner: q.owner.trim(), due: q.due.trim() };
  return { ok: true, value: { ...m, quickWins: [...m.quickWins, clean] } };
}

export function removeQuickWin(m: Matrix, i: number): Matrix {
  return { ...m, quickWins: m.quickWins.filter((_, k) => k !== i) };
}

/* ---------- Xuất CSV ---------- */
function csvCell(v: string) {
  return /[",\n\r]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
}

export function toCsv(m: Matrix): string {
  const header = ['nhiem_vu', ...m.roles, 'kiem_tra'].map(csvCell).join(',');
  const rows = m.tasks.map((t, i) => {
    const iss = checkTask(m, i);
    const status = iss.length ? iss.map((x) => (x.kind === 'missing-A' ? 'Thiếu A' : x.kind === 'multi-A' ? 'Nhiều A' : 'Thiếu R')).join('; ') : 'Hợp lệ';
    return [t, ...m.cells[i], status].map(csvCell).join(',');
  });
  return [header, ...rows].join('\n') + '\n';
}

export function quickWinCsv(m: Matrix): string {
  const header = 'viec,thuoc_do,nguoi_phu_trach,han';
  const rows = m.quickWins.map((q) => [q.task, q.measure, q.owner, q.due].map(csvCell).join(','));
  return [header, ...rows].join('\n') + '\n';
}
