/** Nối đường dẫn với base (hỗ trợ build vào thư mục con). Luôn kết thúc bằng "/" cho trang. */
export function u(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:)?\/\//.test(path) || path.startsWith('#')) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  const [pathname, hash = ''] = p.split('#');
  const isFile = /\.[a-z0-9]+$/i.test(pathname) || pathname.includes('?');
  const withSlash = isFile || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${base}${withSlash}${hash ? `#${hash}` : ''}`;
}

/** Đường dẫn chuẩn của một bài học theo loại. */
export function lessonPath(d: { kind: string; id: string; code?: string }): string {
  switch (d.kind) {
    case 'playbook': return `/management/${d.code}`;
    case 'kit': return `/teaching/${d.id}`;
    case 'tool': return `/lab/tools/${d.code ?? d.id}`;
    case 'leadership': return `/leadership/${d.id}`;
    default: return `/academy/lesson/${d.id}`;
  }
}

export const LEVEL_LABEL: Record<string, string> = { MN: 'Mầm non', TH: 'Tiểu học', THCS: 'THCS', THPT: 'THPT' };
export const ROLE_LABEL: Record<string, string> = {
  HT: 'Hiệu trưởng',
  PHT: 'Phó hiệu trưởng',
  TTCM: 'Tổ trưởng chuyên môn',
  GV: 'Giáo viên',
  CV: 'Chuyên viên quản lý giáo dục',
  NV: 'Nhân viên (văn thư, kế toán, y tế, CNTT)',
  GVBD: 'Giảng viên bồi dưỡng',
};
export const PROF_LABEL: Record<string, string> = { 'co-ban': 'Cơ bản', 'thanh-thao': 'Thành thạo', 'nang-cao': 'Nâng cao' };
export const TAG_CLASS: Record<string, string> = { 'GỐC': 'goc', 'HIỆU CHỈNH': 'hieu-chinh', 'MỞ RỘNG': 'mo-rong' };
export const REVIEW_LABEL: Record<string, string> = {
  draft: 'Bản nháp',
  review: 'Đang chờ duyệt',
  published: 'Đã duyệt, xuất bản',
  archived: 'Đã lưu trữ',
};
