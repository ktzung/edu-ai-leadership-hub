/** Chuẩn hóa tiếng Việt để tìm kiếm có/không dấu: chữ thường, bỏ dấu, đ → d, gộp khoảng trắng. */
export function fold(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s/._-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tách từ sau khi chuẩn hóa; bỏ từ rỗng. */
export function tokens(input: string): string[] {
  return fold(input).split(/[\s/._-]+/).filter(Boolean);
}
