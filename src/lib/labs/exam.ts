/**
 * Logic Lab L10 – Exam Studio (Buổi 6, mục 12 Master Prompt V2).
 * Lập ma trận mục tiêu × mức độ (người dùng tự đặt tên mức theo hướng dẫn hiện hành của môn),
 * kiểm tra tổng số câu/tổng điểm, tạo bản đặc tả và câu hỏi khung; mỗi đáp án phải được NGƯỜI duyệt trước khi xuất đề.
 * Không dùng AI; nội dung mẫu do nhóm biên soạn tự soạn, không trích dẫn văn bản tác phẩm.
 */
export const LEVEL_NOTE = 'Mức độ theo quy định và hướng dẫn hiện hành của môn, không áp cứng 4 mức. Tên và số mức sửa được.';
export const DEFAULT_LEVELS = ['Biết', 'Hiểu', 'Vận dụng'];

export interface Objective { id: string; text: string }
/** points = tổng điểm của ô (không phải điểm mỗi câu). */
export interface Cell { count: number; points: number }
export interface Matrix {
  title: string;
  subject: string;
  cap: string;
  grade: string;
  objectives: Objective[];
  levels: string[];
  /** cells[i][j]: mục tiêu i × mức j. */
  cells: Cell[][];
  targetQuestions: number;
  targetPoints: number;
}
export type AnswerStatus = 'pending' | 'approved';
export const STATUS_LABEL: Record<AnswerStatus, string> = { pending: 'Chờ người duyệt', approved: 'Đã duyệt' };

export interface Question {
  key: string;
  no: number;
  objectiveId: string;
  objective: string;
  levelIdx: number;
  level: string;
  points: number;
  stem: string;
  answer: string;
  status: AnswerStatus;
}

export interface Issue { severity: 'error' | 'warning'; message: string }

/** Đọc số kiểu Việt Nam ("0,5") hoặc "0.5"; chuỗi rỗng = 0; không hợp lệ = NaN. */
export function parseNum(s: string): number {
  const t = s.trim().replace(',', '.');
  if (t === '') return 0;
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

const r2 = (x: number) => Math.round(x * 100) / 100;
export const fmt = (x: number) => (Number.isFinite(x) ? r2(x).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : '?');

/** Bảo đảm cells đúng kích thước objectives × levels (thêm ô 0, cắt ô thừa). */
export function ensureShape(m: Matrix): Matrix {
  const cells = m.objectives.map((_, i) => m.levels.map((__, j) => {
    const c = m.cells[i]?.[j];
    return { count: c?.count ?? 0, points: c?.points ?? 0 };
  }));
  return { ...m, cells };
}

let seq = 0;
export const newObjectiveId = () => `o${Date.now().toString(36)}${(seq++).toString(36)}`;

export function emptyMatrix(): Matrix {
  const objectives = Array.from({ length: 4 }, (_, i) => ({ id: `o${i + 1}`, text: '' }));
  return ensureShape({ title: '', subject: '', cap: '', grade: '', objectives, levels: [...DEFAULT_LEVELS], cells: [], targetQuestions: 0, targetPoints: 10 });
}

export function totals(m: Matrix) {
  const rows = m.cells.map((row) => ({ count: row.reduce((s, c) => s + c.count, 0), points: row.reduce((s, c) => s + c.points, 0) }));
  const cols = m.levels.map((_, j) => ({ count: m.cells.reduce((s, row) => s + (row[j]?.count ?? 0), 0), points: m.cells.reduce((s, row) => s + (row[j]?.points ?? 0), 0) }));
  return { rows, cols, count: rows.reduce((s, r) => s + r.count, 0), points: r2(rows.reduce((s, r) => s + r.points, 0)) };
}

export function validate(m: Matrix): Issue[] {
  const out: Issue[] = [];
  const err = (message: string) => out.push({ severity: 'error', message });
  const warn = (message: string) => out.push({ severity: 'warning', message });
  if (!Number.isInteger(m.targetQuestions) || m.targetQuestions <= 0) err('Số câu của đề phải là số nguyên dương.');
  if (!Number.isFinite(m.targetPoints) || m.targetPoints <= 0) err('Tổng điểm của đề phải lớn hơn 0.');
  if (!m.objectives.length) err('Chưa có mục tiêu/yêu cầu cần đạt nào.');
  if (!m.levels.length) err('Chưa có mức độ nào.');
  m.objectives.forEach((o, i) => { if (!o.text.trim()) err(`Mục tiêu ${i + 1} chưa có nội dung.`); });
  m.levels.forEach((l, j) => { if (!l.trim()) err(`Mức ${j + 1} chưa có tên.`); });
  const names = m.levels.map((l) => l.trim().toLowerCase()).filter(Boolean);
  if (new Set(names).size < names.length) warn('Có hai mức độ trùng tên; đặt tên khác nhau để bản đặc tả rõ ràng.');

  let cellsOk = true;
  m.cells.forEach((row, i) => row.forEach((c, j) => {
    const where = `Ô "${m.objectives[i]?.text.trim() || `Mục tiêu ${i + 1}`}" × "${m.levels[j]?.trim() || `Mức ${j + 1}`}"`;
    if (!Number.isFinite(c.count) || !Number.isInteger(c.count) || c.count < 0) { err(`${where}: số câu phải là số nguyên không âm.`); cellsOk = false; }
    if (!Number.isFinite(c.points)) { err(`${where}: điểm không phải là số.`); cellsOk = false; }
    else if (c.points < 0) { err(`${where}: điểm âm (${fmt(c.points)}).`); cellsOk = false; }
    if (Number.isFinite(c.count) && Number.isFinite(c.points)) {
      if (c.count === 0 && c.points > 0) err(`${where}: có điểm nhưng không có câu nào.`);
      if (c.count > 0 && c.points === 0) warn(`${where}: có ${c.count} câu nhưng chưa phân điểm.`);
      if (c.count > 0 && c.points > 0 && Math.abs(r2(c.points / c.count / 0.25) - Math.round(c.points / c.count / 0.25)) > 1e-9)
        warn(`${where}: điểm mỗi câu = ${fmt(c.points / c.count)}, không phải bội số của 0,25.`);
    }
  }));
  if (!cellsOk) return out;

  const t = totals(m);
  if (Number.isInteger(m.targetQuestions) && m.targetQuestions > 0 && t.count !== m.targetQuestions)
    err(`Tổng số câu trong ma trận (${t.count}) khác số câu của đề (${m.targetQuestions}).`);
  if (Number.isFinite(m.targetPoints) && m.targetPoints > 0 && Math.abs(t.points - m.targetPoints) > 0.005)
    err(`Tổng điểm trong ma trận (${fmt(t.points)}) khác tổng điểm của đề (${fmt(m.targetPoints)}).`);
  m.objectives.forEach((o, i) => { if (t.rows[i].count === 0) warn(`Mục tiêu "${o.text.trim() || `Mục tiêu ${i + 1}`}" chưa có câu hỏi nào.`); });
  return out;
}

export const hasErrors = (issues: Issue[]) => issues.some((x) => x.severity === 'error');

/** Bản đặc tả: mỗi dòng một mục tiêu, kèm số câu/điểm theo mức và tỷ lệ điểm. */
export function specRows(m: Matrix) {
  const t = totals(m);
  return m.objectives.map((o, i) => ({
    objective: o.text,
    cells: m.cells[i],
    count: t.rows[i].count,
    points: r2(t.rows[i].points),
    share: t.points > 0 ? t.rows[i].points / t.points : 0,
  }));
}

const qKey = (oid: string, j: number, k: number) => `${oid}|${j}|${k}`;

/**
 * Tạo/đồng bộ danh sách câu hỏi khung theo ma trận. Giữ nội dung và đáp án đã nhập cho câu cùng vị trí;
 * trạng thái "Đã duyệt" chỉ giữ nếu điểm của câu không đổi.
 */
export function syncQuestions(m: Matrix, existing: Question[] = []): Question[] {
  const old = new Map(existing.map((q) => [q.key, q]));
  const out: Question[] = [];
  m.objectives.forEach((o, i) => m.levels.forEach((level, j) => {
    const c = m.cells[i]?.[j];
    if (!c || !Number.isInteger(c.count) || c.count <= 0) return;
    const per = r2(c.points / c.count);
    for (let k = 0; k < c.count; k++) {
      const key = qKey(o.id, j, k);
      const prev = old.get(key);
      out.push({
        key,
        no: out.length + 1,
        objectiveId: o.id,
        objective: o.text,
        levelIdx: j,
        level,
        points: per,
        stem: prev?.stem ?? `[Câu khung – ${level}] ${o.text}. (Người soạn viết nội dung câu hỏi.)`,
        answer: prev?.answer ?? '',
        status: prev && prev.status === 'approved' && prev.points === per ? 'approved' : 'pending',
      });
    }
  }));
  return out;
}

/** Sửa nội dung hoặc đáp án → trạng thái quay về "Chờ người duyệt". */
export function editQuestion(q: Question, patch: Partial<Pick<Question, 'stem' | 'answer'>>): Question {
  return { ...q, ...patch, status: 'pending' };
}

export function approve(q: Question): { ok: true; q: Question } | { ok: false; error: string } {
  if (!q.answer.trim()) return { ok: false, error: `Câu ${q.no}: chưa có đáp án/hướng dẫn chấm để duyệt.` };
  if (!q.stem.trim()) return { ok: false, error: `Câu ${q.no}: chưa có nội dung câu hỏi.` };
  return { ok: true, q: { ...q, status: 'approved' } };
}
export const unapprove = (q: Question): Question => ({ ...q, status: 'pending' });

export function canExport(m: Matrix, qs: Question[]): { ok: boolean; reasons: string[] } {
  const reasons: string[] = [];
  if (hasErrors(validate(m))) reasons.push('Ma trận còn lỗi (xem phần kiểm tra).');
  const t = totals(m);
  if (!qs.length) reasons.push('Chưa tạo danh sách câu hỏi.');
  else if (qs.length !== t.count) reasons.push('Danh sách câu hỏi chưa khớp ma trận; bấm "Tạo đặc tả và câu hỏi khung" lại.');
  const pending = qs.filter((q) => q.status !== 'approved');
  if (pending.length) reasons.push(`Còn ${pending.length} đáp án "Chờ người duyệt": câu ${pending.map((q) => q.no).join(', ')}.`);
  return { ok: reasons.length === 0, reasons };
}

/* ---------------- Xuất ---------------- */

const mdCell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');

export function toMarkdown(m: Matrix, qs: Question[], date = new Date().toISOString().slice(0, 10)): string {
  const t = totals(m);
  const out = [
    `# ${m.title || 'Đề kiểm tra'}`,
    '',
    `Môn: ${m.subject || '—'} · Cấp: ${m.cap || '—'} · Lớp: ${m.grade || '—'} · Số câu: ${t.count} · Tổng điểm: ${fmt(t.points)}`,
    '',
    `> ${LEVEL_NOTE} Đáp án đã được người soạn duyệt trong Exam Studio (không dùng AI). Ngày xuất: ${date}.`,
    '',
    '## Bản đặc tả',
    '',
    `| Mục tiêu / yêu cầu cần đạt | ${m.levels.map(mdCell).join(' | ')} | Tổng câu | Tổng điểm |`,
    `|---|${m.levels.map(() => '---').join('|')}|---|---|`,
    ...specRows(m).map((r) => `| ${mdCell(r.objective)} | ${r.cells.map((c) => (c.count ? `${c.count} câu – ${fmt(c.points)} đ` : '—')).join(' | ')} | ${r.count} | ${fmt(r.points)} |`),
    `| **Tổng** | ${t.cols.map((c) => `${c.count} câu – ${fmt(c.points)} đ`).join(' | ')} | ${t.count} | ${fmt(t.points)} |`,
    '',
    '## Đề',
    '',
    ...qs.flatMap((q) => [`**Câu ${q.no}** (${fmt(q.points)} điểm – ${q.level}). ${q.stem}`, '']),
    '## Đáp án và hướng dẫn chấm',
    '',
    ...qs.map((q) => `- Câu ${q.no} (${STATUS_LABEL[q.status]}): ${q.answer.replace(/\n/g, ' ')}`),
    '',
    'Người duyệt đề: ____________  Ngày: ____/____/______',
    '',
  ];
  return out.join('\n');
}

/** Thoát ký tự đặc biệt LaTeX nhưng giữ nguyên đoạn công thức $...$. */
export function texEscape(s: string): string {
  const map: Record<string, string> = {
    '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', '#': '\\#', '%': '\\%', '&': '\\&', '_': '\\_', '^': '\\^{}', '~': '\\~{}', '$': '\\$',
  };
  return s.split(/(\$[^$\n]+\$)/g).map((part, i) => (i % 2 === 1 ? part : part.replace(/[\\{}#%&_^~$]/g, (c) => map[c]))).join('');
}

export function toLatex(m: Matrix, qs: Question[]): string {
  const t = totals(m);
  const e = texEscape;
  return [
    '% Biên dịch bằng XeLaTeX hoặc LuaLaTeX (tiếng Việt Unicode). Xuất từ Exam Studio – đáp án đã được người duyệt.',
    '\\documentclass[12pt,a4paper]{article}',
    '\\usepackage{fontspec}',
    '\\usepackage{amsmath,amssymb}',
    '\\usepackage{enumitem}',
    '\\usepackage[margin=2cm]{geometry}',
    '\\begin{document}',
    `\\begin{center}\\textbf{${e(m.title || 'Đề kiểm tra')}}\\\\ Môn: ${e(m.subject || '—')} -- Lớp: ${e(m.grade || '—')} -- ${t.count} câu, ${e(fmt(t.points))} điểm\\end{center}`,
    '\\begin{enumerate}[label=\\textbf{Câu \\arabic*.}, leftmargin=*]',
    ...qs.map((q) => `  \\item (${e(fmt(q.points))} điểm) ${e(q.stem)}`),
    '\\end{enumerate}',
    '\\newpage',
    '\\section*{Đáp án và hướng dẫn chấm}',
    '\\begin{enumerate}[label=\\textbf{Câu \\arabic*.}, leftmargin=*]',
    ...qs.map((q) => `  \\item ${e(q.answer)}`),
    '\\end{enumerate}',
    '\\end{document}',
    '',
  ].join('\n');
}

/* ---------------- Mẫu sẵn (tự soạn) ---------------- */

export interface Template { id: string; name: string; matrix: Matrix; items: { stem: string; answer: string }[] }

const C = (count: number, points: number): Cell => ({ count, points });

export const TEMPLATES: Template[] = [
  {
    id: 'toan9',
    name: 'Toán 9 – THCS (kiểm tra giữa kỳ, mẫu tự soạn)',
    matrix: {
      title: 'Đề kiểm tra Toán 9 (mẫu)',
      subject: 'Toán',
      cap: 'THCS',
      grade: '9',
      objectives: [
        { id: 't1', text: 'Giải hệ hai phương trình bậc nhất hai ẩn' },
        { id: 't2', text: 'Giải phương trình bậc hai một ẩn; vận dụng hệ thức Vi-ét' },
        { id: 't3', text: 'Nhận biết và tính số đo góc nội tiếp, góc ở tâm' },
        { id: 't4', text: 'Giải bài toán thực tế bằng cách lập phương trình hoặc hệ phương trình' },
      ],
      levels: [...DEFAULT_LEVELS],
      cells: [
        [C(2, 1), C(1, 1), C(0, 0)],
        [C(2, 1), C(1, 1), C(1, 1)],
        [C(2, 1), C(1, 1), C(1, 1)],
        [C(0, 0), C(0, 0), C(1, 2)],
      ],
      targetQuestions: 12,
      targetPoints: 10,
    },
    items: [
      { stem: 'Cặp số $(2; 1)$ có là nghiệm của hệ $x + y = 3$, $x - y = 1$ không? Vì sao?', answer: 'Có, vì $2 + 1 = 3$ và $2 - 1 = 1$.' },
      { stem: 'Trong hai phương trình $2x + 3y = 5$ và $x^2 + y = 1$, phương trình nào là phương trình bậc nhất hai ẩn?', answer: '$2x + 3y = 5$.' },
      { stem: 'Giải hệ phương trình $x + y = 5$, $x - y = 1$.', answer: '$x = 3$, $y = 2$.' },
      { stem: 'Xác định các hệ số $a$, $b$, $c$ của phương trình $2x^2 - 3x + 1 = 0$.', answer: '$a = 2$, $b = -3$, $c = 1$.' },
      { stem: 'Tính biệt thức $\\Delta$ của phương trình $x^2 - 4x + 3 = 0$.', answer: '$\\Delta = 16 - 12 = 4$.' },
      { stem: 'Giải phương trình $x^2 - 5x + 6 = 0$.', answer: '$x_1 = 2$, $x_2 = 3$.' },
      { stem: 'Tìm $m$ để phương trình $x^2 - 2x + m = 0$ có hai nghiệm phân biệt.', answer: "$\\Delta' = 1 - m > 0$, tức là $m < 1$." },
      { stem: 'Góc nội tiếp là góc có đỉnh nằm ở đâu và hai cạnh có đặc điểm gì?', answer: 'Đỉnh nằm trên đường tròn, hai cạnh chứa hai dây cung của đường tròn đó.' },
      { stem: 'Góc nội tiếp chắn nửa đường tròn có số đo bao nhiêu độ?', answer: '$90^\\circ$.' },
      { stem: 'Góc ở tâm chắn cung $AB$ bằng $80^\\circ$. Tính góc nội tiếp chắn cung $AB$.', answer: '$40^\\circ$.' },
      { stem: 'Tứ giác $ABCD$ nội tiếp đường tròn có $\\widehat{A} = 70^\\circ$. Tính $\\widehat{C}$.', answer: '$\\widehat{C} = 180^\\circ - 70^\\circ = 110^\\circ$.' },
      { stem: 'Một mảnh vườn hình chữ nhật có chu vi 34 m, chiều dài hơn chiều rộng 7 m. Tính diện tích mảnh vườn.', answer: 'Gọi chiều rộng là $x$ (m), $x > 0$. Ta có $2(x + x + 7) = 34$ nên $x = 5$; chiều dài 12 m; diện tích 60 m². Chấm: lập phương trình 1,0; giải 0,5; kết luận 0,5.' },
    ],
  },
  {
    id: 'van11',
    name: 'Ngữ văn 11 – THPT (kiểm tra cuối kỳ, mẫu tự soạn)',
    matrix: {
      title: 'Đề kiểm tra Ngữ văn 11 (mẫu)',
      subject: 'Ngữ văn',
      cap: 'THPT',
      grade: '11',
      objectives: [
        { id: 'v1', text: 'Đọc hiểu văn bản nghị luận: xác định luận đề, luận điểm, lí lẽ và bằng chứng' },
        { id: 'v2', text: 'Đọc hiểu văn bản văn học: phân tích chi tiết, nhân vật, ngôn ngữ' },
        { id: 'v3', text: 'Tiếng Việt: nhận biết và nêu tác dụng của biện pháp tu từ trong ngữ liệu' },
        { id: 'v4', text: 'Viết bài văn nghị luận về một vấn đề xã hội' },
      ],
      levels: [...DEFAULT_LEVELS],
      cells: [
        [C(1, 0.5), C(1, 1), C(0, 0)],
        [C(1, 0.5), C(1, 1), C(1, 1)],
        [C(1, 0.5), C(1, 0.5), C(0, 0)],
        [C(0, 0), C(0, 0), C(1, 5)],
      ],
      targetQuestions: 8,
      targetPoints: 10,
    },
    items: [
      { stem: 'Đọc ngữ liệu 1 (văn bản nghị luận do giáo viên chọn, ghi rõ nguồn). Xác định luận đề của văn bản.', answer: 'Nêu đúng luận đề theo ngữ liệu đã chọn (0,5). Giáo viên ghi đáp án cụ thể sau khi chọn ngữ liệu.' },
      { stem: 'Chỉ ra một luận điểm và bằng chứng tác giả dùng để làm sáng tỏ luận điểm đó; nhận xét tính thuyết phục của bằng chứng.', answer: 'Nêu đúng một luận điểm (0,25); chỉ đúng bằng chứng (0,25); nhận xét có lí lẽ (0,5).' },
      { stem: 'Đọc ngữ liệu 2 (đoạn trích văn bản văn học do giáo viên chọn, ghi rõ nguồn). Xác định ngôi kể hoặc chủ thể trữ tình.', answer: 'Xác định đúng theo ngữ liệu đã chọn (0,5).' },
      { stem: 'Phân tích ý nghĩa của một chi tiết tiêu biểu trong đoạn trích.', answer: 'Nêu chi tiết (0,25); phân tích ý nghĩa gắn với nhân vật hoặc chủ đề (0,75).' },
      { stem: 'Từ đoạn trích, viết đoạn văn khoảng 150 chữ nêu suy nghĩ về một thông điệp em rút ra.', answer: 'Đúng hình thức đoạn văn (0,25); nêu rõ thông điệp (0,25); lí giải có dẫn chứng từ ngữ liệu (0,5).' },
      { stem: 'Chỉ ra một biện pháp tu từ trong câu văn giáo viên trích từ ngữ liệu.', answer: 'Gọi đúng tên biện pháp tu từ (0,5).' },
      { stem: 'Nêu tác dụng của biện pháp tu từ vừa xác định.', answer: 'Nêu tác dụng về nội dung và cách biểu đạt (0,5).' },
      { stem: 'Viết bài văn nghị luận (khoảng 600 chữ) trình bày ý kiến của em về việc học sinh sử dụng trí tuệ nhân tạo trong học tập.', answer: 'Bảo đảm cấu trúc bài nghị luận (0,5); xác định đúng vấn đề (0,5); triển khai luận điểm có lí lẽ, bằng chứng (3,0); chính tả, ngữ pháp (0,5); sáng tạo (0,5).' },
    ],
  },
];

/** Nạp mẫu: ma trận + câu hỏi đã điền sẵn, mọi đáp án ở trạng thái "Chờ người duyệt". */
export function loadTemplate(id: string): { matrix: Matrix; questions: Question[] } | null {
  const t = TEMPLATES.find((x) => x.id === id);
  if (!t) return null;
  const matrix: Matrix = JSON.parse(JSON.stringify(t.matrix));
  const questions = syncQuestions(matrix).map((q, i) => ({ ...q, stem: t.items[i]?.stem ?? q.stem, answer: t.items[i]?.answer ?? '', status: 'pending' as const }));
  return { matrix, questions };
}
