/**
 * Logic Lab L03 – Lean và Kanban (Buổi 3, mục 04 + mục 12 Master Prompt V2).
 * Bảng 3 cột; thêm/sửa/xóa thẻ; chuyển cột bằng kéo thả hoặc nút ←/→; lọc quá hạn theo "ngày hôm nay" (cho phép giả lập);
 * lọc theo người phụ trách; xuất JSON/CSV. Kèm bài nhận diện 7 lãng phí hành chính. Không đụng DOM.
 */
export type Col = 'todo' | 'doing' | 'done';
export const COLS: { id: Col; label: string }[] = [
  { id: 'todo', label: 'Cần làm' },
  { id: 'doing', label: 'Đang làm' },
  { id: 'done', label: 'Xong' },
];
export const COL_LABEL: Record<Col, string> = { todo: 'Cần làm', doing: 'Đang làm', done: 'Xong' };
export const isCol = (v: unknown): v is Col => v === 'todo' || v === 'doing' || v === 'done';

export interface Card {
  id: string;
  title: string;
  owner: string;
  due: string; // YYYY-MM-DD hoặc '' nếu chưa có hạn
  col: Col;
}
export type CardInput = Pick<Card, 'title' | 'owner' | 'due'>;

/* ---------- Ngày ---------- */
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
export function isIsoDate(s: string): boolean {
  const m = ISO.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}
export function todayIso(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
/** dd/mm/yyyy để hiển thị. */
export function viDate(iso: string): string {
  return isIsoDate(iso) ? iso.split('-').reverse().join('/') : '';
}

/* ---------- Thẻ ---------- */
export interface CardError {
  field: keyof CardInput;
  message: string;
}

export function validateCard(c: Partial<Record<keyof CardInput, unknown>>): CardError[] {
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const errs: CardError[] = [];
  if (!s(c.title)) errs.push({ field: 'title', message: 'Chưa nhập tiêu đề việc.' });
  else if (s(c.title).length > 150) errs.push({ field: 'title', message: 'Tiêu đề quá dài (tối đa 150 ký tự).' });
  if (!s(c.owner)) errs.push({ field: 'owner', message: 'Chưa nhập người phụ trách. Việc không có người phụ trách dễ bị bỏ quên.' });
  const due = s(c.due);
  if (due && !isIsoDate(due)) errs.push({ field: 'due', message: 'Hạn không hợp lệ (cần dạng năm-tháng-ngày).' });
  return errs;
}

type Res = { ok: true; cards: Card[]; card: Card } | { ok: false; errors: CardError[] };

let seq = 0;
export const newId = () => `c${Date.now().toString(36)}${(seq++).toString(36)}`;

export function addCard(cards: Card[], input: CardInput, id = newId(), col: Col = 'todo'): Res {
  const errors = validateCard(input);
  if (errors.length) return { ok: false, errors };
  const card: Card = { id, title: input.title.trim(), owner: input.owner.trim(), due: input.due.trim(), col };
  return { ok: true, cards: [...cards, card], card };
}

export function editCard(cards: Card[], id: string, input: CardInput): Res {
  const old = cards.find((c) => c.id === id);
  if (!old) return { ok: false, errors: [{ field: 'title', message: 'Không tìm thấy thẻ cần sửa.' }] };
  const errors = validateCard(input);
  if (errors.length) return { ok: false, errors };
  const card: Card = { ...old, title: input.title.trim(), owner: input.owner.trim(), due: input.due.trim() };
  return { ok: true, cards: cards.map((c) => (c.id === id ? card : c)), card };
}

export function deleteCard(cards: Card[], id: string): Card[] {
  return cards.filter((c) => c.id !== id);
}

/** Đặt thẻ vào cột (kéo thả). Thẻ được đưa xuống cuối cột đích. */
export function setColumn(cards: Card[], id: string, col: Col): Card[] {
  const c = cards.find((x) => x.id === id);
  if (!c || !isCol(col) || c.col === col) return cards;
  return [...cards.filter((x) => x.id !== id), { ...c, col }];
}

/** Chuyển sang cột kề bên (nút ← / →). Ở cột đầu/cuối thì giữ nguyên. */
export function moveCard(cards: Card[], id: string, dir: -1 | 1): { cards: Card[]; moved: boolean; col?: Col } {
  const c = cards.find((x) => x.id === id);
  if (!c) return { cards, moved: false };
  const i = COLS.findIndex((x) => x.id === c.col) + dir;
  if (i < 0 || i >= COLS.length) return { cards, moved: false, col: c.col };
  return { cards: setColumn(cards, id, COLS[i].id), moved: true, col: COLS[i].id };
}

/** Quá hạn: có hạn, hạn trước ngày hôm nay và chưa xong. Hạn đúng hôm nay chưa tính quá hạn. */
export function isOverdue(c: Card, today: string): boolean {
  return c.col !== 'done' && isIsoDate(c.due) && isIsoDate(today) && c.due < today;
}

export interface Filter {
  today: string;
  overdueOnly?: boolean;
  owner?: string; // '' = tất cả
}

export function filterCards(cards: Card[], f: Filter): Card[] {
  return cards.filter((c) => (!f.overdueOnly || isOverdue(c, f.today)) && (!f.owner || c.owner === f.owner));
}

export function owners(cards: Card[]): string[] {
  return [...new Set(cards.map((c) => c.owner))].sort((a, b) => a.localeCompare(b, 'vi'));
}

export function stats(cards: Card[], today: string) {
  const by = (col: Col) => cards.filter((c) => c.col === col).length;
  return { todo: by('todo'), doing: by('doing'), done: by('done'), overdue: cards.filter((c) => isOverdue(c, today)).length, total: cards.length };
}

/** Khôi phục từ storage, bỏ thẻ hỏng. */
export function restoreCards(raw: unknown): Card[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (c): c is Card =>
      !!c && typeof c.id === 'string' && typeof c.title === 'string' && typeof c.owner === 'string' && typeof c.due === 'string' && isCol(c.col),
  );
}

/* ---------- Xuất ---------- */
function csvCell(v: string) {
  return /[",\n\r]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
}

export function toCsv(cards: Card[], today: string): string {
  const header = 'tieu_de,nguoi_phu_trach,han,cot,qua_han';
  const rows = cards.map((c) => [c.title, c.owner, c.due, COL_LABEL[c.col], isOverdue(c, today) ? 'Quá hạn' : ''].map(csvCell).join(','));
  return [header, ...rows].join('\n') + '\n';
}

export function toJson(cards: Card[], today: string, school = 'Trường Minh Họa'): string {
  return JSON.stringify(
    {
      school,
      note: 'Dữ liệu giả lập',
      today,
      cards: cards.map((c) => ({ title: c.title, owner: c.owner, due: c.due || null, column: COL_LABEL[c.col], overdue: isOverdue(c, today) })),
    },
    null,
    2,
  );
}

/* ---------- Dữ liệu mẫu: Kanban học kỳ II, Trường Minh Họa (THCS) ---------- */
export const SAMPLE_TODAY = '2027-03-15';
export const SAMPLE_CARDS: Card[] = [
  { id: 's1', title: 'Lập đề cương ôn thi vào lớp 10 môn Toán', owner: 'TTCM Toán', due: '2027-03-10', col: 'todo' },
  { id: 's2', title: 'Gửi lịch ôn tập cho phụ huynh khối 9', owner: 'GVCN 9A', due: '2027-03-20', col: 'todo' },
  { id: 's3', title: 'Lập kế hoạch hoạt động trải nghiệm tháng 4', owner: 'PHT', due: '2027-03-25', col: 'todo' },
  { id: 's4', title: 'Ra đề kiểm tra giữa kỳ II khối 6–8', owner: 'TTCM KHTN', due: '2027-03-12', col: 'doing' },
  { id: 's5', title: 'Tổng hợp kết quả khảo sát ôn vào 10 lần 1', owner: 'Văn thư', due: '2027-03-18', col: 'doing' },
  { id: 's6', title: 'Kiểm tra nội bộ hồ sơ tổ Ngữ văn', owner: 'PHT', due: '2027-03-14', col: 'doing' },
  { id: 's7', title: 'Phân công giáo viên dạy ôn vào 10', owner: 'HT', due: '2027-02-20', col: 'done' },
  { id: 's8', title: 'Cập nhật danh sách đăng ký trải nghiệm', owner: 'GVCN 9A', due: '2027-03-05', col: 'done' },
];

/* ---------- Bài nhận diện 7 lãng phí hành chính ---------- */
export type Waste = 'in-trung' | 'cho-ky' | 'nhap-lap' | 'cong-tay' | 'tim-ho-so' | 'hop-mot-chieu' | 'lam-lai';
export const WASTES: { id: Waste; label: string; fix: string }[] = [
  { id: 'in-trung', label: 'In trùng', fix: 'Dùng một bản điện tử dùng chung, chỉ in khi bắt buộc.' },
  { id: 'cho-ky', label: 'Chờ ký', fix: 'Quy định ủy quyền, ký số trên hệ thống được cấp phép, đặt hạn xử lý.' },
  { id: 'nhap-lap', label: 'Nhập lặp', fix: 'Nhập một lần tại nguồn, các báo cáo lấy từ cùng một bảng.' },
  { id: 'cong-tay', label: 'Cộng tay', fix: 'Dùng biểu mẫu và bảng tính tự tổng hợp có công thức kiểm tra.' },
  { id: 'tim-ho-so', label: 'Tìm hồ sơ', fix: 'Thống nhất cây thư mục và quy ước đặt tên tệp.' },
  { id: 'hop-mot-chieu', label: 'Họp một chiều', fix: 'Gửi tài liệu trước, cuộc họp chỉ dành cho thảo luận và quyết định.' },
  { id: 'lam-lai', label: 'Làm lại', fix: 'Chuẩn hóa mẫu biểu, có danh sách kiểm trước khi nộp và thông báo phiên bản mới.' },
];
export const WASTE_LABEL = Object.fromEntries(WASTES.map((w) => [w.id, w.label])) as Record<Waste, string>;
export const isWaste = (v: unknown): v is Waste => typeof v === 'string' && WASTES.some((w) => w.id === v);

export interface WasteCase {
  id: string;
  text: string;
  answer: Waste;
  why: string;
}

export const WASTE_CASES: WasteCase[] = [
  { id: 'w1', text: 'Kế hoạch tuần đã gửi bản điện tử trên nhóm công vụ, văn thư vẫn in thêm 12 bản phát cho từng tổ.', answer: 'in-trung', why: 'Cùng một nội dung tồn tại ở cả bản điện tử và bản in, tốn giấy và dễ lệch phiên bản.' },
  { id: 'w2', text: 'Giấy xác nhận học sinh nằm trên bàn 3 ngày vì phó hiệu trưởng đi công tác, chưa có ủy quyền ký.', answer: 'cho-ky', why: 'Hồ sơ đã sẵn sàng nhưng bị dừng ở khâu duyệt/ký.' },
  { id: 'w3', text: 'Giáo viên nhập điểm vào sổ điểm điện tử rồi chép lại sang tệp bảng tính của tổ để báo cáo.', answer: 'nhap-lap', why: 'Một dữ liệu được nhập hai lần ở hai nơi, dễ sai lệch.' },
  { id: 'w4', text: 'Nhân viên dùng máy tính cầm tay cộng sĩ số ăn bán trú của 28 lớp từ phiếu giấy.', answer: 'cong-tay', why: 'Tổng hợp thủ công tốn thời gian và dễ nhầm; bảng tính có thể tự cộng.' },
  { id: 'w5', text: 'Cần biên bản họp tổ tháng 10, cả tổ mất 30 phút lục ổ đĩa chung vì mỗi người đặt tên tệp một kiểu.', answer: 'tim-ho-so', why: 'Không có quy ước lưu trữ nên mất thời gian tìm kiếm.' },
  { id: 'w6', text: 'Cuộc họp hội đồng 90 phút chủ yếu đọc lại văn bản đã gửi trước, không còn thời gian thảo luận.', answer: 'hop-mot-chieu', why: 'Họp chỉ truyền đạt một chiều, việc này đọc tài liệu trước là đủ.' },
  { id: 'w7', text: 'Báo cáo tổ bị trả về 2 lần vì dùng mẫu biểu của năm học trước.', answer: 'lam-lai', why: 'Sai mẫu dẫn đến phải làm lại cùng một việc.' },
  { id: 'w8', text: 'Phụ huynh điền phiếu giấy đăng ký bán trú, sau đó nhân viên gõ lại toàn bộ vào phần mềm.', answer: 'nhap-lap', why: 'Thông tin đã có ở phiếu nhưng phải nhập lại; dùng biểu mẫu trực tuyến để nhập một lần.' },
  { id: 'w9', text: 'Kế hoạch dự giờ phải chuyển tay qua 3 người duyệt lần lượt, mỗi người giữ khoảng 2 ngày.', answer: 'cho-ky', why: 'Thời gian chờ giữa các khâu duyệt chiếm phần lớn thời gian xử lý.' },
];

export function gradeWaste(answers: Record<string, string | undefined>) {
  const items = WASTE_CASES.map((c) => {
    const chosen = isWaste(answers[c.id]) ? (answers[c.id] as Waste) : undefined;
    const fix = WASTES.find((w) => w.id === c.answer)!.fix;
    if (!chosen) return { id: c.id, chosen, ok: false, answered: false, message: `Chưa chọn. Đáp án: ${WASTE_LABEL[c.answer]}. ${c.why} Cách giảm: ${fix}` };
    const ok = chosen === c.answer;
    return {
      id: c.id,
      chosen,
      ok,
      answered: true,
      message: ok
        ? `Đúng – ${WASTE_LABEL[c.answer]}. ${c.why} Cách giảm: ${fix}`
        : `Chưa đúng: bạn chọn "${WASTE_LABEL[chosen]}", đây là "${WASTE_LABEL[c.answer]}". ${c.why} Cách giảm: ${fix}`,
    };
  });
  return { items, correct: items.filter((i) => i.ok).length, answered: items.filter((i) => i.answered).length, total: items.length };
}
