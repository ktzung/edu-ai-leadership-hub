/** Nhãn và cảnh báo cho bản ghi pháp quy. */
export interface LegalLike {
  id: string;
  number: string;
  status: string;
  verification: string;
  reviewer: string | null;
  expiredDate?: string;
  replacedBy?: string[];
  amendedBy: string[];
}

export const STATUS_LABEL: Record<string, string> = {
  in_force: 'Còn hiệu lực',
  amended: 'Còn hiệu lực, đã được sửa đổi',
  expired: 'Hết hiệu lực',
  historical: 'Bối cảnh lịch sử',
  to_verify: 'Cần kiểm tra hiệu lực',
  superseded_to_verify: 'Có thể đã bị thay thế – cần kiểm tra',
};

export const VERIFICATION_LABEL: Record<string, string> = {
  official_text: 'Đã đọc bản chính thức',
  official_metadata: 'Đã khớp số hiệu, ngày trên cổng chính thức',
  secondary: 'Nguồn thứ cấp',
  spec_link: 'Chưa mở bản chính thức',
};

export function reviewLabel(r: LegalLike): string {
  return r.reviewer ? `Đã duyệt bởi ${r.reviewer}` : 'Chưa có người duyệt pháp lý';
}

/** Cảnh báo hiển thị khi người dùng xem hoặc trích văn bản. Trả null nếu không cần cảnh báo. */
export function warningFor(r: LegalLike, all: LegalLike[]): string | null {
  const name = (id: string) => all.find((x) => x.id === id)?.number ?? id;
  if (r.status === 'expired') {
    const repl = r.replacedBy?.length ? ` Dùng ${r.replacedBy.map(name).join(' và ')}.` : '';
    return `${r.number} đã hết hiệu lực${r.expiredDate ? ` từ ${fmtDate(r.expiredDate)}` : ''}. Không dùng làm căn cứ hiện hành.${repl}`;
  }
  if (r.status === 'amended' && r.amendedBy.length) return `Đọc cùng ${r.amendedBy.map(name).join(', ')} (văn bản sửa đổi).`;
  if (r.status === 'superseded_to_verify') return `Có thể đã bị thay thế. Chưa xác nhận bằng bản chính thức; không dùng làm chuẩn đánh giá.`;
  if (r.status === 'to_verify') return 'Cần kiểm tra tình trạng hiệu lực và văn bản sửa đổi trước khi trích dẫn.';
  return null;
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** Tìm bản ghi theo số hiệu người dùng gõ (bỏ khoảng trắng, không phân biệt hoa thường, "nđ"/"nd"). */
export function findByNumber(q: string, all: LegalLike[]): LegalLike[] {
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '');
  const n = norm(q);
  if (!n) return [];
  // "NĐ 13/2023", "nd13", "TT 22/2021", "Luật 91/2025", "QĐ 4725"
  const m = n.match(/^(nd|tt|qd|luat|ct|nq|cv)?[-.]?(\d+)(?:\/(\d{4}))?/);
  const kindOf = (num: string) => {
    const x = norm(num);
    if (x.includes('nd-cp')) return 'nd';
    if (x.includes('tt-')) return 'tt';
    if (x.includes('qd-')) return 'qd';
    if (x.includes('/qh')) return 'luat';
    if (x.includes('ct-')) return 'ct';
    if (x.includes('nq/') || x.includes('-nq')) return 'nq';
    if (x.includes('/bgddt-')) return 'cv';
    return '';
  };
  return all.filter((r) => {
    const num = norm(r.number);
    if (m) {
      const [, kind, no, year] = m;
      const [rNo, rYear] = num.split(/[/-]/);
      if (rNo !== no) return false;
      if (year && !num.includes(`/${year}`) && rYear !== year) return false;
      if (kind && kindOf(r.number) !== kind) return false;
      return true;
    }
    return num.includes(n) || norm(r.id).includes(n);
  });
}
