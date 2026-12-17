/** Kho sản phẩm mẫu: đường dẫn, nhãn, sắp xếp. */
export const LEVEL_ORDER = ['MN', 'TH', 'THCS', 'THPT'] as const;
export const LEVEL_SLUG: Record<string, string> = { MN: 'mn', TH: 'th', THCS: 'thcs', THPT: 'thpt' };
export const KIND_LABEL: Record<string, string> = {
  session: 'Bài buổi học',
  playbook: 'Playbook nghiệp vụ',
  tool: 'Hướng dẫn công cụ',
  leadership: 'Lãnh đạo chuyên môn',
  kit: 'Lesson kit',
  case: 'Tình huống theo cấp',
  bridge: 'Bài cầu nối',
};
export const AI_LEVEL_LABEL: Record<number, string> = {
  0: 'Làm không dùng AI',
  1: 'Mức 1 · Hỏi – đáp gợi ý',
  2: 'Mức 2 · Trợ lý soạn thảo',
  3: 'Mức 3 · Tự động hóa quy trình',
  4: 'Mức 4 · AI Skill',
  5: 'Mức 5 · Phối hợp nhiều tác tử',
};
export const samplePath = (id: string) => `/resources/samples/${id}`;
export const levelIndex = (lv: string) => LEVEL_ORDER.indexOf(lv as (typeof LEVEL_ORDER)[number]);
