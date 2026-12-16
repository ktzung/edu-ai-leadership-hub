/**
 * Logic Lab L07 – trình xây câu lệnh R-C-T-I-F (Buổi 5 Master Prompt V2). Không đụng DOM, không gọi mô hình nào.
 * Chấm chất lượng là kiểm theo quy tắc từ khóa (không dấu cũng nhận), KHÔNG phải AI đánh giá.
 */
import { fold } from '../normalize';

export type Part = 'role' | 'context' | 'task' | 'input' | 'format';
export type Rctif = Record<Part, string>;

export const PARTS: { id: Part; letter: string; label: string; hint: string; placeholder: string }[] = [
  { id: 'role', letter: 'R', label: 'Vai trò', hint: 'AI đóng vai ai, phục vụ ai? Ví dụ: trợ lý soạn thảo cho phó hiệu trưởng.', placeholder: 'Bạn là trợ lý … cho …' },
  { id: 'context', letter: 'C', label: 'Bối cảnh', hint: 'Cấp học, quy mô, thời gian, đối tượng đọc. Chỉ dùng thông tin giả lập hoặc tổng hợp.', placeholder: 'Trường … (hư cấu), năm học …, đối tượng …' },
  { id: 'task', letter: 'T', label: 'Nhiệm vụ', hint: 'Việc cần làm, có tiêu chí đo được: số lượng, độ dài, hạn, chỉ số.', placeholder: 'Soạn … gồm 4 …, mỗi … có …' },
  { id: 'input', letter: 'I', label: 'Đầu vào / Ràng buộc', hint: 'Dữ liệu được dùng; ràng buộc "không bịa", "hỏi lại khi thiếu"; không dùng dữ liệu cá nhân thật.', placeholder: 'Chỉ dùng dữ liệu đã cho; không bịa …; nếu thiếu, hỏi lại tôi.' },
  { id: 'format', letter: 'F', label: 'Định dạng', hint: 'Hình thức đầu ra: bảng mấy cột, gạch đầu dòng, độ dài tối đa.', placeholder: 'Bảng 4 cột: … ; tối đa 300 từ.' },
];

export const MIN_LEN = 10;

export const emptyPrompt = (): Rctif => ({ role: '', context: '', task: '', input: '', format: '' });

export interface Missing {
  part: Part;
  label: string;
  problem: 'trong' | 'qua-ngan';
  hint: string;
}

/** Thành phần còn trống hoặc quá ngắn (< 10 ký tự sau khi bỏ khoảng trắng hai đầu). */
export function missingParts(p: Rctif): Missing[] {
  return PARTS.flatMap((x): Missing[] => {
    const v = (p[x.id] ?? '').trim();
    if (!v) return [{ part: x.id, label: x.label, problem: 'trong', hint: x.hint }];
    if (v.length < MIN_LEN) return [{ part: x.id, label: x.label, problem: 'qua-ngan', hint: x.hint }];
    return [];
  });
}

export interface Check {
  id: 'measurable' | 'no-fabricate' | 'ask-back' | 'format' | 'context';
  label: string;
  passed: boolean;
  hint: string;
}

const RULES: { id: Check['id']; label: string; hint: string; parts: Part[]; re: RegExp }[] = [
  {
    id: 'measurable', label: 'Nhiệm vụ có mục tiêu đo được', parts: ['task'],
    re: /\d|\b(toi da|it nhat|khong qua|ty le|chi so|muc tieu do)\b/,
    hint: 'Thêm con số hoặc tiêu chí: số mục, độ dài, hạn, tỷ lệ cần đạt.',
  },
  {
    id: 'no-fabricate', label: 'Có ràng buộc "không bịa"', parts: ['input', 'task', 'format'],
    re: /\bkhong (duoc )?(tu )?(bia|suy doan|doan|them so lieu)\b|\bchi (dung|su dung|dua (vao|tren))\b/,
    hint: 'Ghi rõ: "chỉ dùng dữ liệu đã cho; không bịa số liệu, tên văn bản".',
  },
  {
    id: 'ask-back', label: 'Có yêu cầu "hỏi lại khi thiếu"', parts: ['input', 'task', 'format'],
    re: /\b(hoi lai|dat cau hoi|hoi toi)\b|\b(ghi|danh dau|neu|de) (ro )?(cho trong )?(la )?(chua du|thieu|can bo sung)\b/,
    hint: 'Thêm: "nếu thiếu thông tin, hỏi lại tôi hoặc ghi cần bổ sung".',
  },
  {
    id: 'format', label: 'Có định dạng đầu ra cụ thể', parts: ['format'],
    re: /\bbang (\d|gom|co|voi)|\bdang bang\b|\b(gach dau dong|de muc|tieu de|markdown|csv|json|danh sach|doan van|\d+ doan|cot)\b|\d+\s*(phan|y|dong|tu|cau|muc)\b/,
    hint: 'Chỉ rõ hình thức: bảng mấy cột, gạch đầu dòng, độ dài tối đa.',
  },
  {
    id: 'context', label: 'Bối cảnh có đối tượng/cấp học cụ thể', parts: ['context'],
    re: /\b(truong|cap hoc|lop|khoi|to|phu huynh|giao vien|hoc sinh|nam hoc|doi tuong|mam non|tieu hoc|thcs|thpt)\b/,
    hint: 'Nêu cấp học, quy mô, đối tượng đọc (dữ liệu giả lập).',
  },
];

/** Kiểm theo quy tắc từ khóa – không phải AI. Điểm cao không bảo đảm câu lệnh tốt; người dùng vẫn phải đọc lại. */
export function qualityChecks(p: Rctif): Check[] {
  return RULES.map((r) => {
    const text = ` ${fold(r.parts.map((x) => p[x] ?? '').join(' \n '))} `;
    return { id: r.id, label: r.label, passed: r.re.test(text), hint: r.hint };
  });
}

export function score(p: Rctif) {
  const checks = qualityChecks(p);
  const missing = missingParts(p);
  return { checks, missing, passed: checks.filter((c) => c.passed).length, total: checks.length, complete: missing.length === 0 };
}

/** Ghép thành câu lệnh hoàn chỉnh; bỏ thành phần trống. */
export function compose(p: Rctif): string {
  return PARTS.filter((x) => (p[x.id] ?? '').trim())
    .map((x) => `${x.label}${x.id === 'format' ? ' đầu ra' : ''}: ${p[x.id].trim()}`)
    .join('\n\n');
}

export const NO_API_NOTE = 'Lab không gửi câu lệnh tới mô hình nào; bạn tự dán vào công cụ được trường cho phép.';
export const RULE_NOTE = 'Chấm theo quy tắc từ khóa, không phải AI đánh giá.';

export function toMarkdown(p: Rctif, at: string): string {
  const s = score(p);
  const L = [
    '# Câu lệnh R-C-T-I-F',
    '',
    `Tạo lúc: ${at}. ${NO_API_NOTE}`,
    '',
    '```text',
    compose(p).replaceAll('```', "'''"),
    '```',
    '',
    `## Kiểm tra (${RULE_NOTE})`,
    '',
    `Đủ thành phần: ${s.complete ? 'Có' : `Chưa – thiếu ${s.missing.map((m) => m.label).join(', ')}`}.`,
    '',
    ...s.checks.map((c) => `- [${c.passed ? 'x' : ' '}] ${c.label}${c.passed ? '' : ` – ${c.hint}`}`),
    '',
    `Điểm quy tắc: ${s.passed}/${s.total}.`,
    '',
    'Trước khi dùng: rà lại dữ liệu cá nhân, kiểm chứng mọi số liệu và trích dẫn trong kết quả của công cụ AI.',
    '',
  ];
  return L.join('\n');
}

export type Topic = 'ke-hoach' | 'bao-cao-to' | 'truyen-thong';
export const TOPIC_LABELS: Record<Topic, string> = {
  'ke-hoach': 'Soạn kế hoạch',
  'bao-cao-to': 'Tổng hợp báo cáo tổ',
  'truyen-thong': 'Viết tin truyền thông 3 kênh',
};

export interface Sample {
  id: string;
  topic: Topic;
  kind: 'tot' | 'xau';
  prompt: Rctif;
  notes: string[]; // mẫu tốt: vì sao tốt; mẫu xấu: lỗi
}

export const SAMPLES: Sample[] = [
  {
    id: 'tot-ke-hoach', topic: 'ke-hoach', kind: 'tot',
    prompt: {
      role: 'Bạn là trợ lý soạn thảo cho phó hiệu trưởng phụ trách chuyên môn một trường THCS.',
      context: 'Trường Minh Họa (hư cấu) có 32 giáo viên, 18 lớp. Học kỳ II năm học này, trường bồi dưỡng năng lực số cho giáo viên qua sinh hoạt chuyên môn mỗi tháng một buổi.',
      task: 'Soạn dự thảo kế hoạch bồi dưỡng năng lực số học kỳ II gồm 4 hoạt động; mỗi hoạt động có mục tiêu đo được (ví dụ: ít nhất 80% giáo viên nộp sản phẩm), người phụ trách theo chức danh và thời hạn.',
      input: 'Chỉ dùng thông tin trong bối cảnh; không bịa số liệu, tên văn bản hay điều khoản. Nếu thiếu thông tin (kinh phí, ngày cụ thể), hỏi lại tôi hoặc ghi "cần bổ sung". Không dùng tên thật của giáo viên.',
      format: 'Bảng 5 cột: Hoạt động | Mục tiêu đo được | Người phụ trách | Thời hạn | Minh chứng. Sau bảng là 3 gạch đầu dòng rủi ro cần lưu ý. Tối đa 400 từ.',
    },
    notes: ['Đủ 5 thành phần, bối cảnh có quy mô và thời gian.', 'Mục tiêu đo được (4 hoạt động, ≥ 80%).', 'Có ràng buộc không bịa và hỏi lại khi thiếu.', 'Định dạng bảng dễ đưa vào văn bản của trường.'],
  },
  {
    id: 'xau-ke-hoach', topic: 'ke-hoach', kind: 'xau',
    prompt: { role: '', context: '', task: 'Viết kế hoạch bồi dưỡng giáo viên cho trường.', input: '', format: '' },
    notes: ['Thiếu vai trò và bối cảnh: mô hình không biết cấp học, quy mô, thời gian.', 'Nhiệm vụ không có mục tiêu đo được nên không kiểm được kết quả.', 'Không có ràng buộc "không bịa" hay "hỏi lại khi thiếu": dễ sinh số liệu, văn bản không có thật.', 'Không có định dạng: kết quả dài, khó dùng.'],
  },
  {
    id: 'tot-bao-cao-to', topic: 'bao-cao-to', kind: 'tot',
    prompt: {
      role: 'Bạn là trợ lý tổng hợp số liệu cho phó hiệu trưởng.',
      context: 'Tuần 15 của Trường Minh Họa (hư cấu), 5 tổ chuyên môn A–E nộp báo cáo. Dữ liệu dưới đây là giả lập, không có thông tin cá nhân.',
      task: 'Tổng hợp báo cáo tuần: tính tỷ lệ tổ đã nộp và tỷ lệ việc hoàn thành (ghi rõ tử số/mẫu số), nêu tối đa 3 vướng mắc chung.',
      input: 'Dữ liệu: tổ A 10/12 việc; tổ B 8/8; tổ C 7/10; tổ D 6/6; tổ E chưa nộp. Tổ chưa nộp là dữ liệu thiếu, không tính là 0. Chỉ dùng dữ liệu đã cho, không suy đoán nguyên nhân. Nếu số liệu mâu thuẫn, hỏi lại tôi trước khi tính.',
      format: 'Bảng 4 cột: Tổ | Kế hoạch | Hoàn thành | Ghi chú; tiếp theo 1 đoạn nhận xét không quá 80 từ; cuối cùng dòng "Người duyệt: ____".',
    },
    notes: ['Dữ liệu tổng hợp giả lập, không có tên hay số điện thoại.', 'Quy tắc dữ liệu thiếu rõ ràng: tổ E không tính là 0.', 'Yêu cầu tử số/mẫu số giúp kiểm lại kết quả.', 'Có dòng người duyệt: AI chỉ tạo bản nháp.'],
  },
  {
    id: 'xau-bao-cao-to', topic: 'bao-cao-to', kind: 'xau',
    prompt: {
      role: 'Bạn là thư ký.',
      context: '',
      task: 'Tổng hợp báo cáo các tổ cho hay, tổ nào chưa nộp thì cứ tính như không làm được việc nào.',
      input: 'Tổ A xong hết, tổ B chưa xong, cần gì thì gọi tổ trưởng số 0900 000 000.',
      format: '',
    },
    notes: ['Có số điện thoại trong câu lệnh: lớp chặn dữ liệu nhận dạng không cho sao chép cho tới khi xóa.', 'Tính tổ chưa nộp là 0 làm sai tỷ lệ; dữ liệu thiếu phải ghi là thiếu.', '"Cho hay" không đo được; không yêu cầu tử số/mẫu số.', 'Thiếu bối cảnh, định dạng và ràng buộc không bịa.'],
  },
  {
    id: 'tot-truyen-thong', topic: 'truyen-thong', kind: 'tot',
    prompt: {
      role: 'Bạn là cán bộ phụ trách truyền thông của nhà trường.',
      context: 'Trường Minh Họa (hư cấu) vừa tổ chức ngày hội đọc sách cho học sinh khối 6 và khối 7 với 4 hoạt động: trưng bày sách, đọc diễn cảm, đổi sách cũ, giao lưu với nhà văn. Đối tượng đọc: phụ huynh và học sinh.',
      task: 'Viết tin về ngày hội cho 3 kênh: trang thông tin điện tử của trường, fanpage, nhóm Zalo phụ huynh; mỗi kênh một bản đúng độ dài quy định ở phần định dạng.',
      input: 'Chỉ dùng thông tin trong bối cảnh; không bịa số người tham dự, lời phát biểu hay tên người. Không nêu tên học sinh, không kèm hình ảnh của các em. Nếu cần số liệu, để chỗ trống [cần bổ sung] và hỏi lại tôi.',
      format: 'Ba mục có tiêu đề: (1) Trang thông tin: 150–200 từ, có tít; (2) Fanpage: tối đa 80 từ, 2 hashtag; (3) Zalo phụ huynh: tối đa 50 từ, giọng thân thiện, có lời cảm ơn.',
    },
    notes: ['Mỗi kênh có độ dài và giọng riêng.', 'Cấm bịa số người, lời phát biểu; chừa chỗ [cần bổ sung].', 'Bảo vệ học sinh: không tên, không ảnh.'],
  },
  {
    id: 'xau-truyen-thong', topic: 'truyen-thong', kind: 'xau',
    prompt: {
      role: '',
      context: 'Trường vừa có ngày hội.',
      task: 'Viết bài đăng Facebook thật cảm động về ngày hội, thêm vài số liệu ấn tượng và lời phát biểu của hiệu trưởng cho sinh động.',
      input: '',
      format: '',
    },
    notes: ['"Thêm số liệu ấn tượng", "lời phát biểu" là mời mô hình bịa thông tin.', 'Chỉ một kênh, không có độ dài hay đối tượng đọc; yêu cầu là 3 kênh.', 'Bối cảnh quá chung: không có hoạt động thật nào để viết.', 'Không có ràng buộc về tên, ảnh học sinh.'],
  },
];
