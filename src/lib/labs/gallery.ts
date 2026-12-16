/**
 * Lab L14 – Teaching Gallery. Logic thuần (không đụng DOM) cho 6 hoạt động:
 * timeline, ban-do, te-bao, chuoi-thuc-an, hoi-thoai, the-mn.
 * Nội dung là kiến thức phổ thông cơ bản; sự kiện lịch sử là sự kiện phổ biến, GV kiểm tra nguồn trong SGK.
 * Bản đồ là vùng tưởng tượng; hội thoại và câu chuyện do nhóm biên soạn tự viết. Không dùng AI.
 */

// ---------------------------------------------------------------------------------------------
// Tiện ích chung
// ---------------------------------------------------------------------------------------------

/** Đổi chỗ phần tử ở vị trí `index` lên (-1) hoặc xuống (+1). Trả mảng mới; ngoài biên thì giữ nguyên. */
export function moveItem<T>(list: readonly T[], index: number, dir: -1 | 1): T[] {
  const out = [...list];
  const j = index + dir;
  if (index < 0 || index >= out.length || j < 0 || j >= out.length) return out;
  [out[index], out[j]] = [out[j], out[index]];
  return out;
}

/** Chuyển phần tử từ vị trí `from` sang vị trí `to` (dùng cho kéo thả). */
export function moveTo<T>(list: readonly T[], from: number, to: number): T[] {
  const out = [...list];
  if (from < 0 || from >= out.length || to < 0 || to >= out.length || from === to) return out;
  const [x] = out.splice(from, 1);
  out.splice(to, 0, x);
  return out;
}

export interface OrderResult {
  /** Đủ phần tử và đúng thứ tự. */
  correct: boolean;
  /** Từng vị trí đúng/sai. */
  positions: boolean[];
  correctCount: number;
  total: number;
  /** Lỗi cấu trúc (thiếu/thừa/trùng mã) nếu có. */
  error?: string;
}

/** So sánh thứ tự người dùng xếp với thứ tự đúng. */
export function checkOrder(order: readonly string[], expected: readonly string[]): OrderResult {
  const total = expected.length;
  const set = new Set(order);
  if (order.length !== total || set.size !== total || expected.some((id) => !set.has(id))) {
    return { correct: false, positions: expected.map(() => false), correctCount: 0, total, error: 'Danh sách thẻ không đầy đủ hoặc bị trùng. Bấm "Làm lại" để nạp lại bộ thẻ.' };
  }
  const positions = expected.map((id, i) => order[i] === id);
  const correctCount = positions.filter(Boolean).length;
  return { correct: correctCount === total, positions, correctCount, total };
}

export interface ChoiceQuestion {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  answer: string;
  /** Giải thích khi đúng. */
  explain: string;
  /** Giải thích riêng cho phương án sai (nếu có). */
  wrong?: Record<string, string>;
}

export interface ChoiceResult {
  id: string;
  status: 'dung' | 'sai' | 'chua-chon';
  feedback: string;
}

/** Chấm một bộ câu hỏi chọn một phương án. Câu chưa chọn không bị tính là sai. */
export function checkChoices(questions: readonly ChoiceQuestion[], answers: Record<string, string | undefined>): { results: ChoiceResult[]; correctCount: number; answered: number; total: number } {
  const results = questions.map((q): ChoiceResult => {
    const a = answers[q.id];
    if (!a) return { id: q.id, status: 'chua-chon', feedback: 'Chưa chọn phương án.' };
    if (!q.options.some((o) => o.id === a)) return { id: q.id, status: 'chua-chon', feedback: 'Phương án không hợp lệ, hãy chọn lại.' };
    if (a === q.answer) return { id: q.id, status: 'dung', feedback: `Đúng. ${q.explain}` };
    return { id: q.id, status: 'sai', feedback: `Chưa đúng. ${q.wrong?.[a] ?? ''} ${q.explain}`.replace(/\s+/g, ' ').trim() };
  });
  return {
    results,
    correctCount: results.filter((r) => r.status === 'dung').length,
    answered: results.filter((r) => r.status !== 'chua-chon').length,
    total: questions.length,
  };
}

// ---------------------------------------------------------------------------------------------
// 1. Timeline lịch sử có thẻ nguồn
// ---------------------------------------------------------------------------------------------

export interface TimelineEvent {
  id: string;
  year: number;
  /** Mốc hiển thị, ví dụ "2/9/1945". */
  when: string;
  title: string;
  source: string;
}

const SGK = 'GV kiểm tra nguồn trong SGK Lịch sử đang dùng tại trường trước khi cho HS sử dụng.';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 'e938', year: 938, when: 'Năm 938', title: 'Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng.', source: `Sự kiện phổ biến trong chương trình Lịch sử. ${SGK}` },
  { id: 'e1010', year: 1010, when: 'Năm 1010', title: 'Lý Thái Tổ dời đô từ Hoa Lư về Đại La, đổi tên là Thăng Long.', source: `Sự kiện phổ biến (gắn với Chiếu dời đô). ${SGK}` },
  { id: 'e1945', year: 1945, when: 'Tháng 8 và ngày 2/9/1945', title: 'Cách mạng tháng Tám thành công; ngày 2/9/1945 Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.', source: `Sự kiện phổ biến. ${SGK}` },
  { id: 'e1954', year: 1954, when: 'Ngày 7/5/1954', title: 'Chiến thắng Điện Biên Phủ.', source: `Sự kiện phổ biến. ${SGK}` },
  { id: 'e1975', year: 1975, when: 'Ngày 30/4/1975', title: 'Giải phóng miền Nam, thống nhất đất nước.', source: `Sự kiện phổ biến. ${SGK}` },
  { id: 'e1986', year: 1986, when: 'Tháng 12/1986', title: 'Đại hội VI của Đảng đề ra đường lối Đổi mới.', source: `Sự kiện phổ biến. ${SGK}` },
];

export const TIMELINE_EXPECTED = [...TIMELINE_EVENTS].sort((a, b) => a.year - b.year).map((e) => e.id);
/** Thứ tự ban đầu đã xáo (cố định). */
export const TIMELINE_START = ['e1975', 'e1010', 'e1986', 'e938', 'e1954', 'e1945'];

export const checkTimeline = (order: readonly string[]) => checkOrder(order, TIMELINE_EXPECTED);

export type StatementKind = 'su-kien' | 'chu-giai' | 'gia-thuyet';
export const STATEMENT_KINDS: { id: StatementKind; label: string }[] = [
  { id: 'su-kien', label: 'Sự kiện' },
  { id: 'chu-giai', label: 'Chú giải' },
  { id: 'gia-thuyet', label: 'Giả thuyết' },
];

export interface Statement { id: string; text: string; kind: StatementKind; explain: string }

export const STATEMENTS: Statement[] = [
  { id: 's1', text: 'Năm 1010, Lý Thái Tổ dời đô về Thăng Long.', kind: 'su-kien', explain: 'Nêu việc đã xảy ra, có thời gian, kiểm chứng được trong SGK.' },
  { id: 's2', text: '"Thăng Long" có nghĩa là "rồng bay lên".', kind: 'chu-giai', explain: 'Giải thích nghĩa của tên gọi, không phải một việc đã xảy ra.' },
  { id: 's3', text: 'Có lẽ nhiều người dân Hoa Lư đã theo triều đình về kinh đô mới.', kind: 'gia-thuyet', explain: 'Có từ "có lẽ" và chưa dẫn nguồn; cần tìm tư liệu để kiểm chứng.' },
  { id: 's4', text: 'Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.', kind: 'su-kien', explain: 'Việc đã xảy ra, có ngày, địa điểm cụ thể.' },
  { id: 's5', text: '"Đổi mới" ở đây chỉ công cuộc đổi mới toàn diện đất nước, trước hết là đổi mới kinh tế.', kind: 'chu-giai', explain: 'Giải thích một thuật ngữ trong thẻ sự kiện.' },
  { id: 's6', text: 'Nếu không dời đô, kinh đô có thể đã không phát triển như sau này.', kind: 'gia-thuyet', explain: 'Câu "nếu… có thể" là phỏng đoán, không phải sự kiện.' },
];

export interface ClassifyResult { id: string; status: 'dung' | 'sai' | 'chua-chon'; feedback: string }

export function checkStatements(answers: Record<string, string | undefined>, list: readonly Statement[] = STATEMENTS) {
  const label = (k: string) => STATEMENT_KINDS.find((x) => x.id === k)?.label ?? k;
  const results = list.map((s): ClassifyResult => {
    const a = answers[s.id];
    if (!a) return { id: s.id, status: 'chua-chon', feedback: 'Chưa chọn loại câu.' };
    if (a === s.kind) return { id: s.id, status: 'dung', feedback: `Đúng: ${label(s.kind)}. ${s.explain}` };
    return { id: s.id, status: 'sai', feedback: `Chưa đúng: bạn chọn "${label(a)}", đáp án là "${label(s.kind)}". ${s.explain}` };
  });
  return { results, correctCount: results.filter((r) => r.status === 'dung').length, total: list.length };
}

// ---------------------------------------------------------------------------------------------
// 2. Bản đồ "Tỉnh Minh Họa" (vùng tưởng tượng)
// ---------------------------------------------------------------------------------------------

export const MAP_META = {
  name: 'Tỉnh Minh Họa (vùng tưởng tượng, không phải địa danh thật)',
  year: '2026 (năm lập hình minh họa)',
  unit: 'Độ cao: mét (m). Khoảng cách: kilômét (km), thanh tỉ lệ minh họa.',
  license: 'Minh họa nguyên bản của nhóm biên soạn, dùng tự do cho học tập; không phải bản đồ thật, không dùng để xác định địa giới.',
};

/** Vị trí các địa điểm trên bản đồ SVG (viewBox 0 0 400 300; trục y hướng xuống = phía nam). */
export const MAP_PLACES = {
  minhTam: { name: 'Thị trấn Minh Tâm', x: 210, y: 150 },
  hoSen: { name: 'Xã Hồ Sen', x: 210, y: 245 },
  doiChe: { name: 'Xã Đồi Chè', x: 120, y: 130 },
  nuiMay: { name: 'Đỉnh Núi Mây', x: 70, y: 55, height: 1250 },
};

/** Hướng của điểm B so với điểm A theo 8 hướng (trục y của SVG hướng xuống). */
export function direction(a: { x: number; y: number }, b: { x: number; y: number }): string {
  const dx = b.x - a.x;
  const dy = a.y - b.y; // dương = phía bắc
  if (dx === 0 && dy === 0) return 'trùng vị trí';
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI; // 0 = đông, 90 = bắc
  const names = ['đông', 'đông bắc', 'bắc', 'tây bắc', 'tây', 'tây nam', 'nam', 'đông nam'];
  const idx = Math.round(((deg + 360) % 360) / 45) % 8;
  return names[idx];
}

export const MAP_QUESTIONS: ChoiceQuestion[] = [
  {
    id: 'm1',
    prompt: 'Xã Hồ Sen nằm ở hướng nào so với thị trấn Minh Tâm?',
    options: [{ id: 'bac', text: 'Bắc' }, { id: 'nam', text: 'Nam' }, { id: 'dong', text: 'Đông' }, { id: 'tay', text: 'Tây' }],
    answer: 'nam',
    explain: 'Mũi tên chỉ hướng bắc ở phía trên bản đồ; Hồ Sen nằm thẳng phía dưới Minh Tâm nên ở hướng nam.',
    wrong: { bac: 'Phía bắc là phía mũi tên "B" chỉ lên trên.' },
  },
  {
    id: 'm2',
    prompt: 'Vùng nào có độ cao lớn nhất?',
    options: [{ id: 'tb', text: 'Vùng núi phía tây bắc (ký hiệu ▲)' }, { id: 'giua', text: 'Đồng bằng giữa tỉnh' }, { id: 'bien', text: 'Dải ven biển phía đông' }],
    answer: 'tb',
    explain: 'Theo chú giải, ký hiệu ▲ và nền nâu đậm là vùng trên 1000 m; Đỉnh Núi Mây cao 1250 m.',
  },
  {
    id: 'm3',
    prompt: 'Sông Ngân chảy theo hướng nào?',
    options: [{ id: 'tb-dn', text: 'Từ tây bắc xuống đông nam, đổ ra biển' }, { id: 'dn-tb', text: 'Từ đông nam lên tây bắc' }, { id: 'n-b', text: 'Từ nam lên bắc' }],
    answer: 'tb-dn',
    explain: 'Sông bắt nguồn từ vùng núi cao (tây bắc) và chảy về nơi thấp là biển (đông nam). Nước chảy từ nơi cao xuống nơi thấp.',
    wrong: { 'dn-tb': 'Nước không chảy từ biển lên núi cao.' },
  },
  {
    id: 'm4',
    prompt: 'Xã Đồi Chè nằm ở vùng độ cao nào?',
    options: [{ id: 'cao', text: 'Trên 1000 m' }, { id: 'vua', text: 'Từ 200 đến 1000 m' }, { id: 'thap', text: 'Dưới 200 m' }],
    answer: 'vua',
    explain: 'Xã Đồi Chè nằm trong vùng nền nâu nhạt có ký hiệu chấm (∴), chú giải ghi 200–1000 m.',
  },
];

// ---------------------------------------------------------------------------------------------
// 3. Tế bào động vật và thực vật
// ---------------------------------------------------------------------------------------------

export type CellType = 'dong-vat' | 'thuc-vat';
export interface Organelle { id: string; name: string; fn: string; inAnimal: boolean; inPlant: boolean; note?: string }

export const ORGANELLES: Organelle[] = [
  { id: 'mang', name: 'Màng tế bào', fn: 'Bao bọc tế bào, kiểm soát sự trao đổi chất giữa tế bào và môi trường.', inAnimal: true, inPlant: true },
  { id: 'nhan', name: 'Nhân', fn: 'Chứa vật chất di truyền, điều khiển mọi hoạt động sống của tế bào.', inAnimal: true, inPlant: true },
  { id: 'chat', name: 'Tế bào chất', fn: 'Nằm giữa màng và nhân, chứa các bào quan; là nơi diễn ra phần lớn các hoạt động sống của tế bào.', inAnimal: true, inPlant: true },
  { id: 'thanh', name: 'Thành tế bào', fn: 'Lớp vỏ cứng bên ngoài màng (chủ yếu là xenlulôzơ), bảo vệ và giữ hình dạng ổn định cho tế bào thực vật.', inAnimal: false, inPlant: true },
  { id: 'lucLap', name: 'Lục lạp', fn: 'Chứa diệp lục, là nơi diễn ra quang hợp.', inAnimal: false, inPlant: true },
  { id: 'khongBao', name: 'Không bào', fn: 'Chứa nước và các chất hòa tan. Tế bào thực vật thường có không bào trung tâm lớn.', inAnimal: false, inPlant: true, note: 'Tế bào động vật không có hoặc chỉ có không bào nhỏ; không bào trung tâm lớn là đặc điểm của tế bào thực vật.' },
];

export const organelle = (id: string) => ORGANELLES.find((o) => o.id === id);

/** Thông tin hiển thị khi chọn bào quan trên một loại tế bào. */
export function describeOrganelle(id: string, cell: CellType): string {
  const o = organelle(id);
  if (!o) return 'Không tìm thấy bào quan.';
  const present = cell === 'dong-vat' ? o.inAnimal : o.inPlant;
  const cellName = cell === 'dong-vat' ? 'tế bào động vật' : 'tế bào thực vật';
  if (!present) return `${o.name}: không có ở ${cellName}. ${o.note ?? ''}`.trim();
  return `${o.name} (${cellName}): ${o.fn}`;
}

export type CompareAnswer = 'ca-hai' | 'thuc-vat' | 'dong-vat';
export const COMPARE_OPTIONS: { id: CompareAnswer; label: string }[] = [
  { id: 'ca-hai', label: 'Cả hai loại tế bào' },
  { id: 'thuc-vat', label: 'Chỉ tế bào thực vật' },
  { id: 'dong-vat', label: 'Chỉ tế bào động vật' },
];
/** Đặc điểm dùng trong bài so sánh (không bào: xét "không bào trung tâm lớn"). */
export const COMPARE_FEATURES: { id: string; label: string; answer: CompareAnswer }[] = ORGANELLES.map((o) => ({
  id: o.id,
  label: o.id === 'khongBao' ? 'Không bào trung tâm lớn' : o.name,
  answer: o.inAnimal && o.inPlant ? 'ca-hai' : o.inPlant ? 'thuc-vat' : 'dong-vat',
}));

export function checkCompare(answers: Record<string, string | undefined>) {
  const results = COMPARE_FEATURES.map((f) => {
    const a = answers[f.id];
    const o = organelle(f.id)!;
    if (!a) return { id: f.id, status: 'chua-chon' as const, feedback: 'Chưa chọn.' };
    if (a === f.answer) return { id: f.id, status: 'dung' as const, feedback: `Đúng. ${o.fn}` };
    const why = f.answer === 'ca-hai'
      ? `${f.label} có ở cả tế bào động vật và thực vật.`
      : `${f.label} chỉ có ở tế bào thực vật. ${o.note ?? ''}`.trim();
    return { id: f.id, status: 'sai' as const, feedback: `Chưa đúng. ${why}` };
  });
  return { results, correctCount: results.filter((r) => r.status === 'dung').length, total: COMPARE_FEATURES.length };
}

// ---------------------------------------------------------------------------------------------
// 4. Chuỗi thức ăn
// ---------------------------------------------------------------------------------------------

export interface Organism { id: string; name: string; role: string }
export const CHAIN: Organism[] = [
  { id: 'co', name: 'Cỏ', role: 'Sinh vật sản xuất: tự tạo chất hữu cơ nhờ quang hợp.' },
  { id: 'chauChau', name: 'Châu chấu', role: 'Sinh vật tiêu thụ bậc 1: ăn cỏ.' },
  { id: 'ech', name: 'Ếch', role: 'Sinh vật tiêu thụ bậc 2: ăn châu chấu.' },
  { id: 'ran', name: 'Rắn', role: 'Sinh vật tiêu thụ bậc 3: ăn ếch.' },
  { id: 'daiBang', name: 'Đại bàng', role: 'Sinh vật tiêu thụ bậc 4: ăn rắn.' },
];
export const DECOMPOSER = { id: 'viKhuan', name: 'Vi khuẩn phân giải', role: 'Sinh vật phân giải: phân giải xác và chất thải của mọi sinh vật trong chuỗi thành chất khoáng trả lại đất cho cây.' };
export const CHAIN_EXPECTED = CHAIN.map((o) => o.id);
export const CHAIN_START = ['ran', 'co', 'daiBang', 'ech', 'chauChau'];
export const checkChain = (order: readonly string[]) => checkOrder(order, CHAIN_EXPECTED);

/** Mô tả chuỗi dạng "Cỏ → Châu chấu → …". */
export function chainText(order: readonly string[]): string {
  return order.map((id) => CHAIN.find((o) => o.id === id)?.name ?? id).join(' → ');
}

export const CHAIN_QUESTIONS: ChoiceQuestion[] = [
  {
    id: 'c1',
    prompt: 'Trong chuỗi này, nếu số ếch giảm mạnh thì điều gì có thể xảy ra trước tiên?',
    options: [
      { id: 'a', text: 'Châu chấu có thể tăng lên; rắn có thể giảm vì thiếu thức ăn.' },
      { id: 'b', text: 'Châu chấu giảm; rắn tăng lên.' },
      { id: 'c', text: 'Không loài nào thay đổi.' },
    ],
    answer: 'a',
    explain: 'Ếch ăn châu chấu và là thức ăn của rắn. Ít ếch thì châu chấu bị ăn ít hơn, rắn thiếu thức ăn. Trong lưới thức ăn thật, rắn có thể ăn con mồi khác nên mức thay đổi còn tùy điều kiện.',
    wrong: { b: 'Ít ếch thì châu chấu bị ăn ít hơn, không phải bị ăn nhiều hơn.', c: 'Các loài trong chuỗi phụ thuộc nhau qua quan hệ thức ăn.' },
  },
  {
    id: 'c2',
    prompt: 'Vi khuẩn phân giải lấy chất hữu cơ từ đâu?',
    options: [
      { id: 'a', text: 'Chỉ từ xác đại bàng.' },
      { id: 'b', text: 'Từ xác và chất thải của tất cả sinh vật trong chuỗi.' },
      { id: 'c', text: 'Chỉ từ cỏ còn sống.' },
    ],
    answer: 'b',
    explain: 'Vi khuẩn phân giải xác, chất thải của mọi mắt xích thành chất khoáng, trả lại đất cho cỏ sử dụng.',
  },
];

// ---------------------------------------------------------------------------------------------
// 5. Hội thoại hỏi đường (tiếng Anh cơ bản, tự viết)
// ---------------------------------------------------------------------------------------------

export const DIALOG_CONTEXT = 'Một du khách (Tourist) hỏi đường đến bảo tàng. Bạn đóng vai người địa phương (You). Hội thoại do nhóm biên soạn tự viết, trình độ cơ bản.';

export const DIALOG_STEPS: (ChoiceQuestion & { speaker: string; line: string })[] = [
  {
    id: 'd1', speaker: 'Tourist', line: 'Excuse me, could you tell me the way to the museum, please?',
    prompt: 'Bạn đáp thế nào?',
    options: [
      { id: 'a', text: 'Sure. Go straight ahead and turn left at the bank.' },
      { id: 'b', text: 'Museum? Find it yourself.' },
      { id: 'c', text: "I'm fine, thank you." },
    ],
    answer: 'a',
    explain: '"Sure" thể hiện sẵn lòng giúp; câu chỉ đường ngắn, rõ: "go straight ahead", "turn left".',
    wrong: { b: 'Câu này thiếu lịch sự và không giúp du khách.', c: 'Câu này trả lời cho "How are you?", không hợp ngữ cảnh hỏi đường.' },
  },
  {
    id: 'd2', speaker: 'Tourist', line: 'Is it far from here?',
    prompt: 'Bạn đáp thế nào?',
    options: [
      { id: 'a', text: 'Yes. Why do you ask?' },
      { id: 'b', text: 'It is Monday.' },
      { id: 'c', text: "No, it's about five minutes on foot." },
    ],
    answer: 'c',
    explain: '"About five minutes on foot" cho biết khoảng cách cụ thể, giọng thân thiện.',
    wrong: { a: '"Why do you ask?" nghe như nghi ngờ người hỏi, chưa lịch sự.', b: 'Câu này nói về ngày trong tuần, lạc đề.' },
  },
  {
    id: 'd3', speaker: 'Tourist', line: 'Thank you very much!',
    prompt: 'Bạn đáp thế nào?',
    options: [
      { id: 'a', text: 'OK.' },
      { id: 'b', text: "You're welcome. Have a nice day!" },
      { id: 'c', text: 'Thank you very much!' },
    ],
    answer: 'b',
    explain: '"You\'re welcome" là cách đáp lời cảm ơn lịch sự; "Have a nice day!" kết thúc thân thiện.',
    wrong: { a: '"OK." không sai ngữ pháp nhưng cụt, chưa thể hiện sự lịch sự.', c: 'Lặp lại lời cảm ơn của người kia là chưa phù hợp.' },
  },
];

export const checkDialog = (answers: Record<string, string | undefined>) => checkChoices(DIALOG_STEPS, answers);

/** Bản hội thoại mẫu đầy đủ (dùng in phiếu đóng vai). */
export function dialogScript(): string {
  return DIALOG_STEPS.flatMap((s) => [`${s.speaker}: ${s.line}`, `You: ${s.options.find((o) => o.id === s.answer)!.text}`]).join('\n');
}

// ---------------------------------------------------------------------------------------------
// 6. Thẻ tranh mầm non "Bạn thỏ nhặt lá" (GV chuẩn bị, in thẻ)
// ---------------------------------------------------------------------------------------------

export interface StoryCard { id: string; code: string; caption: string }
export const STORY_CARDS: StoryCard[] = [
  // Mã chữ cái in trên thẻ được xáo để thứ tự đúng không trùng A–B–C–D.
  { id: 'k1', code: 'B', caption: 'Gió thổi, lá rơi dưới gốc cây. Bạn thỏ xách giỏ ra vườn.' },
  { id: 'k2', code: 'D', caption: 'Bạn thỏ cúi xuống nhặt từng chiếc lá, bỏ vào giỏ.' },
  { id: 'k3', code: 'A', caption: 'Bạn thỏ xếp lá thành hai nhóm: lá vàng và lá xanh.' },
  { id: 'k4', code: 'C', caption: 'Bạn thỏ chỉ vào hai nhóm lá và kể cho các bạn nghe.' },
];
/** Đáp án cho GV, dạng "B → D → A → C". */
export const storyKey = () => STORY_EXPECTED.map((id) => STORY_CARDS.find((c) => c.id === id)!.code).join(' → ');
export const STORY_EXPECTED = STORY_CARDS.map((c) => c.id);
export const STORY_START = ['k3', 'k1', 'k4', 'k2'];
export const checkStory = (order: readonly string[]) => checkOrder(order, STORY_EXPECTED);

export type LeafCriterion = 'mau' | 'kich-thuoc';
export interface Leaf { id: string; color: 'vang' | 'xanh'; size: 'to' | 'nho' }
export const LEAVES: Leaf[] = [
  { id: 'l1', color: 'vang', size: 'to' },
  { id: 'l2', color: 'xanh', size: 'nho' },
  { id: 'l3', color: 'vang', size: 'nho' },
  { id: 'l4', color: 'xanh', size: 'to' },
  { id: 'l5', color: 'vang', size: 'nho' },
  { id: 'l6', color: 'xanh', size: 'to' },
];
export const LEAF_GROUPS: Record<LeafCriterion, { id: string; label: string }[]> = {
  mau: [{ id: 'vang', label: 'Nhóm lá vàng' }, { id: 'xanh', label: 'Nhóm lá xanh' }],
  'kich-thuoc': [{ id: 'to', label: 'Nhóm lá to' }, { id: 'nho', label: 'Nhóm lá nhỏ' }],
};
export const leafLabel = (l: Leaf) => `lá ${l.color === 'vang' ? 'vàng' : 'xanh'}, ${l.size === 'to' ? 'to' : 'nhỏ'}`;

export function checkLeaves(criterion: LeafCriterion, assign: Record<string, string | undefined>) {
  const groups = LEAF_GROUPS[criterion];
  const results = LEAVES.map((l, i) => {
    const want = criterion === 'mau' ? l.color : l.size;
    const got = assign[l.id];
    const name = `Lá ${i + 1} (${leafLabel(l)})`;
    if (!got) return { id: l.id, status: 'chua-chon' as const, feedback: `${name}: chưa xếp vào nhóm.` };
    if (!groups.some((g) => g.id === got)) return { id: l.id, status: 'sai' as const, feedback: `${name}: nhóm không thuộc tiêu chí đang chọn.` };
    const label = groups.find((g) => g.id === want)!.label.toLowerCase();
    if (got === want) return { id: l.id, status: 'dung' as const, feedback: `${name}: đúng, thuộc ${label}.` };
    return { id: l.id, status: 'sai' as const, feedback: `${name}: chưa đúng, lá này thuộc ${label}.` };
  });
  return { results, correctCount: results.filter((r) => r.status === 'dung').length, total: LEAVES.length };
}

// ---------------------------------------------------------------------------------------------
// Trạng thái và xuất kết quả
// ---------------------------------------------------------------------------------------------

export interface GalleryState {
  timeline: string[];
  statements: Record<string, string>;
  map: Record<string, string>;
  cellCompare: Record<string, string>;
  chain: string[];
  chainQ: Record<string, string>;
  dialog: Record<string, string>;
  story: string[];
  leafCriterion: LeafCriterion;
  leaves: Record<string, string>;
}

export function initialState(): GalleryState {
  return {
    timeline: [...TIMELINE_START],
    statements: {},
    map: {},
    cellCompare: {},
    chain: [...CHAIN_START],
    chainQ: {},
    dialog: {},
    story: [...STORY_START],
    leafCriterion: 'mau',
    leaves: {},
  };
}

const isStrRecord = (v: unknown): v is Record<string, string> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && Object.values(v).every((x) => typeof x === 'string');
const sameSet = (a: unknown, b: readonly string[]) =>
  Array.isArray(a) && a.length === b.length && a.every((x) => typeof x === 'string') && new Set(a).size === b.length && b.every((x) => a.includes(x));

/** Đọc trạng thái đã lưu; phần nào hỏng thì dùng giá trị ban đầu. */
export function restoreState(raw: unknown): GalleryState {
  const s = initialState();
  if (typeof raw !== 'object' || raw === null) return s;
  const r = raw as Record<string, unknown>;
  if (sameSet(r.timeline, TIMELINE_EXPECTED)) s.timeline = [...(r.timeline as string[])];
  if (sameSet(r.chain, CHAIN_EXPECTED)) s.chain = [...(r.chain as string[])];
  if (sameSet(r.story, STORY_EXPECTED)) s.story = [...(r.story as string[])];
  for (const k of ['statements', 'map', 'cellCompare', 'chainQ', 'dialog', 'leaves'] as const) if (isStrRecord(r[k])) s[k] = { ...(r[k] as Record<string, string>) };
  if (r.leafCriterion === 'mau' || r.leafCriterion === 'kich-thuoc') s.leafCriterion = r.leafCriterion;
  return s;
}

/** Báo cáo Markdown tổng hợp kết quả 6 hoạt động (để GV lưu minh chứng). */
export function reportMarkdown(s: GalleryState): string {
  const t = checkTimeline(s.timeline);
  const st = checkStatements(s.statements);
  const m = checkChoices(MAP_QUESTIONS, s.map);
  const c = checkCompare(s.cellCompare);
  const ch = checkChain(s.chain);
  const cq = checkChoices(CHAIN_QUESTIONS, s.chainQ);
  const d = checkDialog(s.dialog);
  const k = checkStory(s.story);
  const l = checkLeaves(s.leafCriterion, s.leaves);
  const lines = [
    '# Kết quả Lab L14 – Teaching Gallery',
    '',
    'Chế độ ngoại tuyến, dữ liệu giả lập, không dùng AI. Sự kiện lịch sử: GV kiểm tra nguồn trong SGK.',
    '',
    '| Hoạt động | Kết quả |',
    '|---|---|',
    `| Timeline | ${t.correctCount}/${t.total} thẻ đúng vị trí; phân loại câu ${st.correctCount}/${st.total} |`,
    `| Bản đồ Tỉnh Minh Họa | ${m.correctCount}/${m.total} câu đúng |`,
    `| Tế bào | So sánh ${c.correctCount}/${c.total} đặc điểm đúng |`,
    `| Chuỗi thức ăn | ${ch.correctCount}/${ch.total} mắt xích đúng; câu hỏi ${cq.correctCount}/${cq.total} |`,
    `| Hội thoại hỏi đường | ${d.correctCount}/${d.total} lượt chọn lịch sự |`,
    `| Thẻ MN | Thứ tự tranh ${k.correctCount}/${k.total}; phân loại lá (${s.leafCriterion === 'mau' ? 'theo màu' : 'theo kích thước'}) ${l.correctCount}/${l.total} |`,
    '',
    `Thứ tự timeline đang xếp: ${s.timeline.map((id) => TIMELINE_EVENTS.find((e) => e.id === id)?.when ?? id).join(' → ')}`,
    '',
    `Chuỗi thức ăn đang xếp: ${chainText(s.chain)}`,
    '',
    'Ghi chú: kết quả chỉ dùng để GV tự luyện và chuẩn bị bài, không dùng để xếp loại.',
  ];
  return lines.join('\n') + '\n';
}
