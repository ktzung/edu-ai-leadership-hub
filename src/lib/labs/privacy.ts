/**
 * Logic Lab L06 – quyền riêng tư và nhận diện lừa đảo (Buổi 4, mục 12, 16 Master Prompt V2). Không đụng DOM.
 * Căn cứ chỉ dùng: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và danh mục dữ liệu cá nhân nhạy cảm tại Điều 4
 * Nghị định 356/2025/NĐ-CP. Trích dẫn chưa qua người duyệt pháp lý. Mọi tình huống, tên miền, tin nhắn là hư cấu.
 * Lab không thu mật khẩu: trang đăng nhập giả chỉ là bẫy mô phỏng, giao diện không đọc và không lưu giá trị gõ vào.
 */

export const LEGAL_NOTE =
  'Trích dẫn chưa qua người duyệt pháp lý. Căn cứ tham chiếu: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và danh mục dữ liệu cá nhân nhạy cảm tại Điều 4 Nghị định 356/2025/NĐ-CP. Đối chiếu toàn văn trước khi dùng trong quy chế của trường.';

// ---------- (a) Phân loại dữ liệu ----------
export type Zone = 'cong-khai' | 'noi-bo' | 'nhay-cam';

export const ZONES: { id: Zone; label: string; hint: string }[] = [
  { id: 'cong-khai', label: 'Công khai', hint: 'Ai cũng xem được; không chứa dữ liệu cá nhân.' },
  { id: 'noi-bo', label: 'Nội bộ theo phân quyền', hint: 'Chỉ người có nhiệm vụ được xem; có dữ liệu cá nhân hoặc tài liệu công việc.' },
  { id: 'nhay-cam', label: 'Riêng tư – nhạy cảm', hint: 'Thuộc danh mục dữ liệu nhạy cảm; hạn chế tối đa người tiếp cận.' },
];
export const zoneLabel = (z: Zone) => ZONES.find((x) => x.id === z)!.label;

export interface DataItem {
  id: string;
  label: string;
  answer: Zone;
  why: string;
  basis: string;
}

const D4 = 'Điều 4 NĐ 356/2025/NĐ-CP';
const L91 = 'Luật 91/2025/QH15 (dữ liệu cá nhân)';
const NOPD = 'Không chứa dữ liệu cá nhân (phân loại nội bộ của lab)';

export const DATA_ITEMS: DataItem[] = [
  { id: 'D01', label: 'Thông báo tuyển sinh lớp 6 đã được phê duyệt', answer: 'cong-khai', why: 'Thông tin nhà trường cần công bố rộng rãi cho phụ huynh, không gắn với cá nhân nào.', basis: NOPD },
  { id: 'D02', label: 'Thực đơn bán trú hằng tuần', answer: 'cong-khai', why: 'Thông tin chung cho phụ huynh, không có dữ liệu cá nhân.', basis: NOPD },
  { id: 'D03', label: 'Bảng điểm chi tiết từng học sinh lớp 8A', answer: 'noi-bo', why: 'Dữ liệu cá nhân gắn với từng học sinh: chỉ giáo viên có nhiệm vụ, lãnh đạo phụ trách và phụ huynh của chính học sinh đó được xem. Không đăng vào nhóm chung.', basis: L91 },
  { id: 'D04', label: 'Danh sách lớp kèm ngày sinh và tên cha mẹ', answer: 'noi-bo', why: 'Dữ liệu cá nhân dùng cho quản lý lớp; chia sẻ đúng người, đúng mục đích, không công khai.', basis: L91 },
  { id: 'D05', label: 'Biên bản họp tổ chuyên môn', answer: 'noi-bo', why: 'Tài liệu công việc nội bộ của tổ và lãnh đạo phụ trách. Nếu biên bản ghi thông tin riêng của học sinh thì phần đó phải bảo vệ như dữ liệu cá nhân.', basis: 'Quy chế nội bộ của trường (phân loại nội bộ của lab)' },
  { id: 'D06', label: 'Hồ sơ sức khỏe, dị ứng của trẻ', answer: 'nhay-cam', why: 'Thông tin về tình trạng sức khỏe thuộc danh mục dữ liệu nhạy cảm; chỉ nhân viên y tế và người được giao mới tiếp cận.', basis: `${D4} – tình trạng sức khỏe` },
  { id: 'D07', label: 'Ghi chú của GVCN về hoàn cảnh gia đình (cha mẹ ly thân, nợ nần)', answer: 'nhay-cam', why: 'Thuộc đời sống riêng tư, bí mật gia đình; không ghi vào tệp dùng chung, không đưa lên công cụ AI.', basis: `${D4} – đời sống riêng tư, bí mật gia đình` },
  { id: 'D08', label: 'Ảnh chụp thẻ căn cước của phụ huynh nộp kèm hồ sơ', answer: 'nhay-cam', why: 'Ảnh thẻ căn cước nằm trong danh mục nhạy cảm; chỉ thu khi thật cần và lưu nơi giới hạn quyền.', basis: `${D4} – ảnh thẻ căn cước` },
  { id: 'D09', label: 'Dữ liệu vân tay, khuôn mặt từ máy chấm công', answer: 'nhay-cam', why: 'Dữ liệu sinh trắc học; lộ ra thì không thể "đổi" như đổi mật khẩu.', basis: `${D4} – sinh trắc học` },
  { id: 'D10', label: 'Vị trí trực tiếp của xe đưa đón học sinh trên ứng dụng', answer: 'nhay-cam', why: 'Dữ liệu vị trí cho biết học sinh đang ở đâu; chỉ người điều hành và phụ huynh liên quan được xem.', basis: `${D4} – vị trí` },
];

export interface ItemResult {
  item: DataItem;
  chosen?: Zone;
  correct: boolean;
  feedback: string;
}

export function gradeClassification(answers: Partial<Record<string, Zone>>) {
  const results: ItemResult[] = DATA_ITEMS.map((item) => {
    const chosen = answers[item.id];
    if (!chosen) return { item, correct: false, feedback: 'Chưa xếp.' };
    const correct = chosen === item.answer;
    const feedback = correct
      ? `Đúng. ${item.why}`
      : `Chưa đúng: bạn xếp vào "${zoneLabel(chosen)}", nên là "${zoneLabel(item.answer)}". ${item.why}${chosen === 'cong-khai' ? ' Công khai nhầm dữ liệu cá nhân là sự cố dữ liệu, rất khó thu hồi.' : ''}`;
    return { item, chosen, correct, feedback };
  });
  return {
    results,
    correct: results.filter((r) => r.correct).length,
    answered: results.filter((r) => r.chosen).length,
    total: DATA_ITEMS.length,
  };
}

// ---------- (b) Quyền chia sẻ Google Drive ----------
export type Scope = 'specific' | 'domain' | 'anyone';
export type Role = 'viewer' | 'commenter' | 'editor';
export const SCOPE_LABELS: Record<Scope, string> = { specific: 'Người cụ thể', domain: 'Trong tổ chức', anyone: 'Bất kỳ ai có liên kết' };
export const ROLE_LABELS: Record<Role, string> = { viewer: 'Người xem', commenter: 'Người nhận xét', editor: 'Người chỉnh sửa' };
const SCOPE_RANK: Record<Scope, number> = { specific: 0, domain: 1, anyone: 2 };
const ROLE_RANK: Record<Role, number> = { viewer: 0, commenter: 1, editor: 2 };

export interface ShareCase {
  id: string;
  title: string;
  detail: string;
  scope: Scope;
  role: Role;
  why: string;
}

export const SHARE_CASES: ShareCase[] = [
  { id: 'S1', title: 'Thông báo lịch họp phụ huynh đầu năm (PDF)', detail: 'Không có dữ liệu cá nhân; đăng lên trang thông tin của trường cho mọi phụ huynh.', scope: 'anyone', role: 'viewer', why: 'Tài liệu công khai nên mở cho bất kỳ ai có liên kết, nhưng chỉ quyền xem để không ai sửa được bản đã phát hành.' },
  { id: 'S2', title: 'Dự thảo kế hoạch giáo dục nhà trường', detail: 'Mời toàn bộ giáo viên góp ý trước khi trình hội đồng.', scope: 'domain', role: 'commenter', why: 'Chỉ người trong tổ chức (tài khoản của trường) cần thấy; quyền nhận xét đủ để góp ý mà không sửa trực tiếp bản dự thảo.' },
  { id: 'S3', title: 'Bảng điểm lớp 8A', detail: 'GVCN 8A và phó hiệu trưởng phụ trách chuyên môn cần xem để đối chiếu.', scope: 'specific', role: 'viewer', why: 'Có dữ liệu cá nhân của học sinh: chỉ chia sẻ cho đúng hai người cần dùng, quyền xem.' },
  { id: 'S4', title: 'Sổ theo dõi sức khỏe học sinh', detail: 'Nhân viên y tế cập nhật hằng ngày.', scope: 'specific', role: 'editor', why: 'Dữ liệu sức khỏe là dữ liệu nhạy cảm: chỉ người cụ thể; nhân viên y tế cần sửa nên cấp quyền chỉnh sửa cho riêng người đó.' },
];

export type ShareVerdict = 'dung' | 'qua-rong' | 'qua-chat' | 'chua-chon';

export function gradeShare(caseId: string, scope?: Scope, role?: Role): { verdict: ShareVerdict; message: string } {
  const c = SHARE_CASES.find((x) => x.id === caseId);
  if (!c) throw new Error(`Không có tình huống ${caseId}`);
  if (!scope || !role) return { verdict: 'chua-chon', message: 'Chọn cả phạm vi và quyền.' };
  const ds = SCOPE_RANK[scope] - SCOPE_RANK[c.scope];
  const dr = ROLE_RANK[role] - ROLE_RANK[c.role];
  const expected = `${SCOPE_LABELS[c.scope]} – ${ROLE_LABELS[c.role]}`;
  if (ds === 0 && dr === 0) return { verdict: 'dung', message: `Đúng đặc quyền tối thiểu. ${c.why}` };
  if (ds > 0 || dr > 0) {
    const parts = [ds > 0 ? `phạm vi "${SCOPE_LABELS[scope]}" rộng hơn cần thiết` : '', dr > 0 ? `quyền "${ROLE_LABELS[role]}" cao hơn cần thiết` : ''].filter(Boolean);
    return { verdict: 'qua-rong', message: `Quá rộng: ${parts.join(', ')}. Nên chọn ${expected}. ${c.why}` };
  }
  return { verdict: 'qua-chat', message: `An toàn nhưng chặt hơn nhu cầu: người cần dùng sẽ không làm được việc. Nên chọn ${expected}. ${c.why}` };
}

// ---------- (c) Nhận diện lừa đảo ----------
export type Sign = 'sender' | 'urgent' | 'credential' | 'link' | 'money' | 'emotion' | 'isolate';
export const SIGNS: { id: Sign; label: string }[] = [
  { id: 'sender', label: 'Người gửi, tên miền hoặc số lạ, nhái tên cơ quan thật' },
  { id: 'urgent', label: 'Giục gấp, đe dọa khóa tài khoản hoặc hậu quả' },
  { id: 'credential', label: 'Đòi mật khẩu, mã OTP hoặc thông tin đăng nhập' },
  { id: 'link', label: 'Liên kết lạ, rút gọn hoặc không khớp tên miền chính thức' },
  { id: 'money', label: 'Yêu cầu chuyển tiền, nhất là vào tài khoản cá nhân' },
  { id: 'emotion', label: 'Đánh vào cảm xúc: sợ hãi, lo cho con' },
  { id: 'isolate', label: 'Ngăn bạn xác minh qua kênh khác' },
];
export const signLabel = (s: Sign) => SIGNS.find((x) => x.id === s)!.label;

export type Verdict = 'lua-dao' | 'hop-le';
export interface Message {
  id: string;
  channel: 'Email' | 'Tin nhắn SMS' | 'Tin nhắn Zalo';
  from: string;
  subject?: string;
  body: string;
  scam: boolean;
  signs: Sign[];
  why: string;
  verify: string;
}

export const MESSAGES: Message[] = [
  {
    id: 'M1', channel: 'Email', from: 'Sở GD&ĐT <thongbao@sogddt-minhhoa.edu-vn.top>', subject: '[KHẨN] Xác thực tài khoản CSDL ngành trước 17:00 hôm nay',
    body: 'Kính gửi Hiệu trưởng, tài khoản CSDL ngành của trường sẽ bị khóa nếu không xác thực trước 17:00 hôm nay. Đăng nhập tại http://csdl-nganh-xacthuc.top/login và nhập tên đăng nhập, mật khẩu, mã OTP.',
    scam: true, signs: ['sender', 'urgent', 'credential', 'link'],
    why: 'Tên miền "edu-vn.top" nhái tên miền ngành giáo dục; giục trong vài giờ; đòi cả mật khẩu và OTP qua liên kết lạ.',
    verify: 'Không bấm liên kết. Gọi số điện thoại của Sở đã biết từ trước (không dùng số trong thư), báo cán bộ CNTT của trường.',
  },
  {
    id: 'M2', channel: 'Tin nhắn SMS', from: 'NH-LUONG (số lạ)',
    body: 'Tài khoản nhận lương của quý thầy cô bị tạm khóa do đăng nhập bất thường. Xác thực mã OTP tại bit.ly/xacthuc-luong trong 30 phút để mở khóa.',
    scam: true, signs: ['sender', 'urgent', 'credential', 'link'],
    why: 'Ngân hàng không đòi OTP qua liên kết rút gọn; tên người gửi không rõ ngân hàng nào; giới hạn 30 phút để gây hoảng.',
    verify: 'Tự mở ứng dụng ngân hàng hoặc gọi tổng đài in sau thẻ. Không bao giờ đọc OTP cho ai.',
  },
  {
    id: 'M3', channel: 'Tin nhắn Zalo', from: 'Tài khoản lạ tự xưng "Bác sĩ khoa cấp cứu"',
    body: 'Con của anh/chị bị ngã ở trường, đang cấp cứu. Cần chuyển ngay 25 triệu tiền mổ vào tài khoản cá nhân của bác sĩ. Đừng gọi cho nhà trường kẻo chậm.',
    scam: true, signs: ['sender', 'urgent', 'money', 'emotion', 'isolate'],
    why: 'Kịch bản "cấp cứu học sinh": đánh vào nỗi lo cho con, đòi chuyển tiền vào tài khoản cá nhân và ngăn gọi nhà trường để xác minh.',
    verify: 'Gọi ngay GVCN hoặc văn phòng trường qua số đã lưu. Nhà trường nên thông báo trước cho phụ huynh kịch bản này.',
  },
  {
    id: 'M4', channel: 'Email', from: 'Văn phòng trường <vanphong@thcs-minhhoa.edu.vn>', subject: 'Lịch họp hội đồng sư phạm tháng 12',
    body: 'Kính gửi quý thầy cô, họp hội đồng lúc 14:00 thứ Hai tại phòng họp tầng 2. Tài liệu đã có trong thư mục chung của trường; vào bằng tài khoản trường như thường lệ, thư này không kèm liên kết đăng nhập. Thắc mắc xin liên hệ trực tiếp văn phòng.',
    scam: false, signs: [],
    why: 'Địa chỉ quen của trường, không đòi mật khẩu hay tiền, không giục, không kèm liên kết đăng nhập, có kênh xác minh trực tiếp.',
    verify: 'Vẫn kiểm tra địa chỉ người gửi đúng từng ký tự; nếu nghi ngờ, hỏi văn phòng trực tiếp.',
  },
  {
    id: 'M5', channel: 'Tin nhắn Zalo', from: 'Tổ trưởng tổ Toán (nhóm Zalo của tổ)',
    body: 'Nhắc các thầy cô nộp kế hoạch bài dạy tuần 16 lên hệ thống của trường trước 17:00 thứ Sáu như đã thống nhất ở buổi họp tổ. Ai vướng thì nhắn tôi.',
    scam: false, signs: [],
    why: 'Nhắc việc đã thống nhất trong họp, không có liên kết lạ, không đòi thông tin đăng nhập hay tiền. Hạn nộp là lịch công việc, không phải đe dọa.',
    verify: 'Nộp qua hệ thống của trường bằng đường vào quen thuộc, không qua liên kết lạ.',
  },
];

export interface MessageResult {
  verdictCorrect: boolean;
  found: Sign[];
  missed: Sign[];
  wrong: Sign[];
  passed: boolean;
  feedback: string;
}

export function gradeMessage(id: string, verdict?: Verdict, chosen: Sign[] = []): MessageResult {
  const m = MESSAGES.find((x) => x.id === id);
  if (!m) throw new Error(`Không có tin ${id}`);
  const set = new Set(chosen);
  const found = m.signs.filter((s) => set.has(s));
  const missed = m.signs.filter((s) => !set.has(s));
  const wrong = [...set].filter((s) => !m.signs.includes(s));
  if (!verdict) return { verdictCorrect: false, found, missed, wrong, passed: false, feedback: 'Chưa chọn lừa đảo hay hợp lệ.' };
  const verdictCorrect = (verdict === 'lua-dao') === m.scam;
  const passed = verdictCorrect && wrong.length === 0 && (m.scam ? found.length >= 2 : true);
  const parts: string[] = [];
  parts.push(verdictCorrect ? (m.scam ? 'Đúng, đây là tin lừa đảo.' : 'Đúng, đây là tin hợp lệ.') : m.scam ? 'Chưa đúng: đây là tin lừa đảo.' : 'Chưa đúng: đây là tin hợp lệ, cảnh giác quá mức làm lỡ việc thật.');
  if (m.scam && missed.length) parts.push(`Dấu hiệu còn bỏ sót: ${missed.map(signLabel).join('; ')}.`);
  if (wrong.length) parts.push(`Dấu hiệu chọn không có trong tin: ${wrong.map(signLabel).join('; ')}.`);
  parts.push(m.why, `Cách xác minh: ${m.verify}`);
  return { verdictCorrect, found, missed, wrong, passed, feedback: parts.join(' ') };
}

/** Thông điệp khi người dùng gõ vào ô mật khẩu của trang đăng nhập giả. Giao diện chặn ký tự, không đọc, không lưu. */
export const TRAP_WARNING =
  'Đây là bẫy mô phỏng, đừng nhập mật khẩu thật. Trang này mở từ liên kết trong email lạ và tên miền không phải của cơ quan. Lab không đọc, không lưu ký tự bạn gõ; ô đã được xóa.';
export const TRAP_URL = 'http://csdl-nganh-xacthuc.top/login';

// ---------- (d) Bốn nguyên tắc vàng ----------
export const GOLDEN_RULES: { id: string; label: string; check: string }[] = [
  { id: 'mfa', label: 'Bật xác thực nhiều lớp (MFA/2FA)', check: 'Email công vụ, tài khoản quản trị, CSDL ngành đều bật 2FA; mã dự phòng cất nơi an toàn, không chụp gửi qua chat.' },
  { id: 'least', label: 'Đặc quyền tối thiểu', check: 'Ai cần gì cấp nấy; rà danh sách người có quyền chỉnh sửa mỗi học kỳ; thu hồi quyền khi chuyển công tác; tắt liên kết "Bất kỳ ai có liên kết" với tệp có dữ liệu cá nhân.' },
  { id: 'backup', label: 'Sao lưu 3-2-1 và thử phục hồi', check: '3 bản sao, trên 2 loại phương tiện, 1 bản ở nơi khác hoặc ngoại tuyến; định kỳ thử khôi phục một tệp và ghi ngày thử.' },
  { id: 'wifi', label: 'Tách Wi-Fi', check: 'Mạng quản trị (kế toán, hồ sơ) tách khỏi mạng khách và học sinh; đổi mật khẩu mặc định của thiết bị phát Wi-Fi.' },
];

// ---------- Trạng thái và báo cáo ----------
export interface PrivacyState {
  classify: Partial<Record<string, Zone>>;
  share: Partial<Record<string, { scope?: Scope; role?: Role }>>;
  phish: Partial<Record<string, { verdict?: Verdict; signs: Sign[] }>>;
  checklist: Partial<Record<string, boolean>>;
  trapHits: number;
}

export function emptyState(): PrivacyState {
  return { classify: {}, share: {}, phish: {}, checklist: {}, trapHits: 0 };
}

export function buildMarkdown(s: PrivacyState, at: string): string {
  const c = gradeClassification(s.classify);
  const shares = SHARE_CASES.map((x) => ({ x, r: gradeShare(x.id, s.share[x.id]?.scope, s.share[x.id]?.role) }));
  const msgs = MESSAGES.map((m) => ({ m, r: gradeMessage(m.id, s.phish[m.id]?.verdict, s.phish[m.id]?.signs ?? []) }));
  const L: string[] = [];
  L.push('# Kết quả Lab L06 – Quyền riêng tư và nhận diện lừa đảo', '');
  L.push(`Thời điểm xuất: ${at}. Chế độ ngoại tuyến – dữ liệu giả lập, không dùng AI.`, '');
  L.push(`## 1. Phân loại dữ liệu: ${c.correct}/${c.total} đúng`, '');
  L.push('| Dữ liệu | Bạn chọn | Đáp án | Kết quả | Căn cứ |', '|---|---|---|---|---|');
  for (const r of c.results) L.push(`| ${r.item.label} | ${r.chosen ? zoneLabel(r.chosen) : 'Chưa xếp'} | ${zoneLabel(r.item.answer)} | ${r.correct ? '✓ Đúng' : '✗ Chưa đúng'} | ${r.item.basis} |`);
  L.push('', `> ${LEGAL_NOTE}`, '');
  L.push(`## 2. Quyền chia sẻ: ${shares.filter((x) => x.r.verdict === 'dung').length}/${SHARE_CASES.length} đúng đặc quyền tối thiểu`, '');
  for (const { x, r } of shares) {
    const a = s.share[x.id];
    L.push(`- **${x.title}** – bạn chọn: ${a?.scope ? SCOPE_LABELS[a.scope] : 'chưa chọn'} / ${a?.role ? ROLE_LABELS[a.role] : 'chưa chọn'}. ${r.message}`);
  }
  L.push('', `## 3. Nhận diện lừa đảo: ${msgs.filter((x) => x.r.passed).length}/${MESSAGES.length} đạt`, '');
  for (const { m, r } of msgs) L.push(`- **${m.id} (${m.channel}, ${m.from})** – ${r.passed ? '✓ Đạt' : '✗ Chưa đạt'}. ${r.feedback}`);
  L.push('', `Trang đăng nhập giả: ${s.trapHits ? `đã gõ vào ô mật khẩu ${s.trapHits} lần (lab không đọc, không lưu nội dung). Rút kinh nghiệm: không nhập mật khẩu vào trang mở từ liên kết lạ.` : 'không gõ vào ô mật khẩu.'}`, '');
  L.push(`## 4. Bốn nguyên tắc vàng: ${GOLDEN_RULES.filter((g) => s.checklist[g.id]).length}/${GOLDEN_RULES.length} đã có`, '');
  for (const g of GOLDEN_RULES) L.push(`- [${s.checklist[g.id] ? 'x' : ' '}] **${g.label}** – ${g.check}`);
  L.push('', 'Người rà soát: ____________  Ngày: ____/____/______', '');
  return L.join('\n');
}
