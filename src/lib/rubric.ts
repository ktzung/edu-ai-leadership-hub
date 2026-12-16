/**
 * Tính điểm khóa học theo mục 17 Master Prompt V2.
 * - Mỗi tiêu chí chấm mức 0–3 (không có minh chứng / đang hình thành / đạt / vượt yêu cầu), quy đổi theo trọng số ra thang 100.
 * - Quá trình = trung bình 6 sản phẩm P1–P6 (trọng số bằng nhau nếu giảng viên chưa quy định).
 * - Tổng = 0,4 × quá trình + 0,6 × P7.
 * - Chưa nộp (null) KHÔNG được tính là 0: trả trạng thái "chưa đủ" và danh sách thiếu.
 */
export type Level = 0 | 1 | 2 | 3;

export interface CriterionScore {
  criterion: string;
  weight: number; // phần trăm trong sản phẩm
  level: Level | null;
}

export const PROCESS_CRITERIA = [
  { criterion: 'Tiến độ, đủ thành phần', weight: 30 },
  { criterion: 'Chính xác pháp lý, an toàn', weight: 30 },
  { criterion: 'Sát thực tế cấp học', weight: 40 },
] as const;

export const P7_CRITERIA = [
  { criterion: 'Căn cứ pháp lý', weight: 20 },
  { criterion: 'Mục tiêu SMART và giảm tải', weight: 35 },
  { criterion: 'Khả thi về nhân lực, hạ tầng, tài chính và dữ liệu', weight: 30 },
  { criterion: 'Trình bày khoa học, hành chính – sư phạm', weight: 15 },
] as const;

export interface ProductResult {
  score: number | null;
  missing: string[];
}

export function productScore(rows: CriterionScore[]): ProductResult {
  const totalWeight = rows.reduce((s, r) => s + r.weight, 0);
  if (Math.abs(totalWeight - 100) > 1e-9) throw new Error(`Tổng trọng số phải bằng 100, đang là ${totalWeight}`);
  const missing = rows.filter((r) => r.level === null).map((r) => r.criterion);
  if (missing.length) return { score: null, missing };
  const score = rows.reduce((s, r) => s + ((r.level as number) / 3) * r.weight, 0);
  return { score: round1(score), missing: [] };
}

export interface FinalInput {
  process: (number | null)[]; // P1..P6, thang 100, null = chưa nộp/chưa chấm
  p7: number | null;
}

export interface FinalResult {
  processScore: number | null;
  total: number | null;
  missing: string[];
}

export function finalScore({ process, p7 }: FinalInput): FinalResult {
  if (process.length !== 6) throw new Error('Cần đúng 6 sản phẩm quá trình P1–P6');
  const missing: string[] = [];
  process.forEach((v, i) => {
    if (v === null) missing.push(`P${i + 1}`);
    else assertRange(v, `P${i + 1}`);
  });
  if (p7 === null) missing.push('P7');
  else assertRange(p7, 'P7');
  const processScore = process.every((v) => v !== null) ? round1((process as number[]).reduce((a, b) => a + b, 0) / 6) : null;
  const total = processScore !== null && p7 !== null ? round1(0.4 * processScore + 0.6 * p7) : null;
  return { processScore, total, missing };
}

function assertRange(v: number, label: string) {
  if (!Number.isFinite(v) || v < 0 || v > 100) throw new Error(`${label} phải trong khoảng 0–100`);
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
