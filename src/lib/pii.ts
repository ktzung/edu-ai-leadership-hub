/**
 * Phát hiện dữ liệu có thể nhận dạng cá nhân trong văn bản người dùng định dán vào công cụ AI.
 * Đây là lớp chặn hỗ trợ, không thay thế việc người dùng tự rà soát. Chỉ chạy trên trình duyệt, không gửi dữ liệu đi.
 *
 * Chính sách (mục 16, 18 Master Prompt V2):
 * - CCCD/CMND, số điện thoại, email: chặn sao chép cho tới khi xóa.
 * - Họ tên người Việt: cảnh báo; chỉ cho sao chép khi người dùng xác nhận là tên giả lập.
 * - Nhắc đến ảnh/giọng nói/hồ sơ sức khỏe: cảnh báo.
 */
export type PiiType = 'cccd' | 'phone' | 'email' | 'name' | 'sensitive-hint';

export interface PiiFinding {
  type: PiiType;
  match: string;
  index: number;
  blocking: boolean;
  label: string;
}

const SURNAMES = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Đinh', 'Trương', 'Lâm', 'Mai', 'Tô', 'Đào', 'Cao', 'Lương', 'Tạ', 'Triệu', 'Quách', 'Kiều', 'Thái', 'Chu', 'Châu', 'Đoàn', 'Vương', 'Trịnh', 'Lưu', 'Tăng', 'Hà', 'Phùng', 'La', 'Mạc', 'Ông', 'Văn', 'Tống', 'Khổng', 'Diệp', 'Lại', 'Giáp', 'Từ', 'Âu', 'Nông', 'Lò', 'Kim'];

// Địa danh, tổ chức trùng dạng "họ + chữ hoa" thường gặp trong văn bản giáo dục.
const NOT_NAMES = ['Hà Nội', 'Hà Giang', 'Hà Tĩnh', 'Hà Nam', 'Lâm Đồng', 'Cao Bằng', 'Cao Lãnh', 'Mai Châu', 'Hồ Chí Minh', 'Lê Lợi', 'Trần Hưng Đạo', 'Lý Thường Kiệt', 'Hoàng Mai', 'Đống Đa', 'Kim Liên', 'Thái Bình', 'Thái Nguyên', 'Lào Cai', 'Phan Thiết', 'Hà Đông', 'Kim Bảng', 'Lý Sơn', 'Đồng Nai'];

const UPPER = 'A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ';
const LOWER = 'a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ';
const WORD = `[${UPPER}][${LOWER}]+`;
const NAME_RE = new RegExp(`(?<![${UPPER}${LOWER}])(${SURNAMES.join('|')})((?:\\s+${WORD}){1,3})(?![${LOWER}])`, 'gu');

const CCCD_RE = /(?<!\d)\d{12}(?!\d)|(?<!\d)\d{9}(?!\d)/g;
const PHONE_RE = /(?<![\d+])(?:\+84|0)(?:[\s.-]?\d){9}(?!\d)/g;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const HINT_RE = /(ảnh (?:chân dung|học sinh|trẻ)|giọng nói|ghi âm của (?:học sinh|trẻ)|hồ sơ (?:bệnh án|sức khỏe)|chẩn đoán|số căn cước|mật khẩu)/giu;

export function detectPii(text: string): PiiFinding[] {
  const out: PiiFinding[] = [];
  const taken: [number, number][] = [];
  const push = (f: PiiFinding) => {
    const end = f.index + f.match.length;
    if (taken.some(([a, b]) => f.index < b && end > a)) return;
    taken.push([f.index, end]);
    out.push(f);
  };
  for (const m of text.matchAll(EMAIL_RE)) push({ type: 'email', match: m[0], index: m.index!, blocking: true, label: 'Địa chỉ email' });
  for (const m of text.matchAll(PHONE_RE)) push({ type: 'phone', match: m[0], index: m.index!, blocking: true, label: 'Số điện thoại' });
  for (const m of text.matchAll(CCCD_RE)) push({ type: 'cccd', match: m[0], index: m.index!, blocking: true, label: 'Dãy số giống CCCD/CMND' });
  for (const m of text.matchAll(NAME_RE)) {
    const full = m[0].trim();
    if (NOT_NAMES.some((n) => full.startsWith(n))) continue;
    push({ type: 'name', match: full, index: m.index!, blocking: false, label: 'Có thể là họ tên người' });
  }
  for (const m of text.matchAll(HINT_RE)) push({ type: 'sensitive-hint', match: m[0], index: m.index!, blocking: false, label: 'Nhắc đến dữ liệu nhạy cảm' });
  return out.sort((a, b) => a.index - b.index);
}

export interface GateDecision {
  allowed: boolean;
  reason: string;
  findings: PiiFinding[];
}

/** Quyết định có cho sao chép/gửi hay không. `confirmedFictional`: người dùng xác nhận tên trong văn bản là giả lập. */
export function gate(text: string, confirmedFictional = false): GateDecision {
  const findings = detectPii(text);
  const blocking = findings.filter((f) => f.blocking);
  if (blocking.length) return { allowed: false, reason: 'Có số điện thoại, email hoặc dãy số giống CCCD. Xóa trước khi dùng với công cụ AI.', findings };
  const soft = findings.filter((f) => !f.blocking);
  if (soft.length && !confirmedFictional) return { allowed: false, reason: 'Có thể có họ tên hoặc dữ liệu nhạy cảm. Xóa đi, hoặc xác nhận đây là dữ liệu giả lập.', findings };
  return { allowed: true, reason: findings.length ? 'Đã xác nhận dữ liệu giả lập.' : 'Không phát hiện dữ liệu nhận dạng.', findings };
}
