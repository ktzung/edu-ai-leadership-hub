/**
 * Logic Lab L04 – báo cáo tuần không nhập lại (mục 08 Master Prompt V2).
 * Quy tắc: tổ chưa nộp là dữ liệu thiếu, không phải 0; hoàn thành > kế hoạch bị từ chối; nộp trùng được đánh dấu.
 */
export interface Submission {
  week: string;
  team: string;
  planned: number;
  completed: number;
  note?: string;
}

export interface ValidationError {
  field: 'week' | 'team' | 'planned' | 'completed';
  message: string;
}

export function validateSubmission(s: Partial<Record<keyof Submission, unknown>>, teams: string[]): ValidationError[] {
  const errors: ValidationError[] = [];
  const week = typeof s.week === 'string' ? s.week.trim() : '';
  const team = typeof s.team === 'string' ? s.team.trim() : '';
  if (!week) errors.push({ field: 'week', message: 'Chưa nhập tuần.' });
  if (!team) errors.push({ field: 'team', message: 'Chưa chọn tổ.' });
  else if (!teams.includes(team)) errors.push({ field: 'team', message: `Tổ "${team}" không có trong danh mục.` });
  const planned = toNumber(s.planned);
  const completed = toNumber(s.completed);
  if (planned === null) errors.push({ field: 'planned', message: 'Số việc kế hoạch phải là số nguyên không âm.' });
  if (completed === null) errors.push({ field: 'completed', message: 'Số việc hoàn thành phải là số nguyên không âm.' });
  if (planned !== null && completed !== null && completed > planned)
    errors.push({ field: 'completed', message: `Hoàn thành (${completed}) lớn hơn kế hoạch (${planned}). Hỏi lại tổ trưởng, không tự sửa.` });
  return errors;
}

function toNumber(v: unknown): number | null {
  if (typeof v === 'number') return Number.isInteger(v) && v >= 0 ? v : null;
  if (typeof v === 'string' && /^\s*\d+\s*$/.test(v)) return Number(v);
  return null;
}

export interface Summary {
  week: string;
  totalTeams: number;
  submittedTeams: string[];
  missingTeams: string[];
  duplicateTeams: string[];
  plannedSum: number;
  completedSum: number;
  submissionRate: number | null; // 0..1
  completionRate: number | null; // 0..1, chỉ trên tổ đã nộp
}

/** Tổng hợp một tuần. Nếu một tổ nộp nhiều lần, lấy lần nộp sau cùng và báo trùng. */
export function summarize(subs: Submission[], teams: string[], week: string): Summary {
  const byTeam = new Map<string, Submission[]>();
  for (const s of subs.filter((x) => x.week === week)) {
    const list = byTeam.get(s.team) ?? [];
    list.push(s);
    byTeam.set(s.team, list);
  }
  const submittedTeams = teams.filter((t) => byTeam.has(t));
  const missingTeams = teams.filter((t) => !byTeam.has(t));
  const duplicateTeams = teams.filter((t) => (byTeam.get(t)?.length ?? 0) > 1);
  let plannedSum = 0;
  let completedSum = 0;
  for (const t of submittedTeams) {
    const last = byTeam.get(t)!.at(-1)!;
    plannedSum += last.planned;
    completedSum += last.completed;
  }
  return {
    week,
    totalTeams: teams.length,
    submittedTeams,
    missingTeams,
    duplicateTeams,
    plannedSum,
    completedSum,
    submissionRate: teams.length ? submittedTeams.length / teams.length : null,
    completionRate: plannedSum > 0 ? completedSum / plannedSum : null,
  };
}

export function pct(r: number | null): string {
  if (r === null) return 'chưa tính được';
  return `${(Math.round(r * 1000) / 10).toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

/** Xuất CSV UTF-8: mọi tổ trong danh mục đều có dòng; tổ chưa nộp để trống số, trạng thái "Chưa nộp". */
export function toCsv(subs: Submission[], teams: string[], week: string): string {
  const header = 'tuan,to,ke_hoach,hoan_thanh,trang_thai,ghi_chu';
  const latest = new Map<string, Submission>();
  const count = new Map<string, number>();
  for (const s of subs.filter((x) => x.week === week)) {
    latest.set(s.team, s);
    count.set(s.team, (count.get(s.team) ?? 0) + 1);
  }
  const rows = teams.map((t) => {
    const s = latest.get(t);
    if (!s) return [week, t, '', '', 'Chưa nộp', ''].map(csvCell).join(',');
    const note = [(count.get(t) ?? 0) > 1 ? 'Nộp trùng – lấy lần sau cùng' : '', s.note ?? ''].filter(Boolean).join('; ');
    return [week, t, String(s.planned), String(s.completed), 'Đã nộp', note].map(csvCell).join(',');
  });
  return [header, ...rows].join('\n') + '\n';
}

function csvCell(v: string) {
  return /[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
}

/** Bản nháp báo cáo do quy tắc tạo ra (không dùng AI), để người duyệt sửa. */
export function draftReport(sum: Summary, school = 'Trường Minh Họa'): string {
  const lines = [
    `BẢN NHÁP – chưa duyệt`,
    `${school} – báo cáo tuần ${sum.week}`,
    `Tỷ lệ nộp: ${sum.submittedTeams.length}/${sum.totalTeams} tổ = ${pct(sum.submissionRate)}.`,
    `Tỷ lệ hoàn thành: ${sum.completedSum}/${sum.plannedSum} việc = ${pct(sum.completionRate)} (tính trên ${sum.submittedTeams.length} tổ đã nộp).`,
    sum.missingTeams.length ? `Tổ chưa nộp: ${sum.missingTeams.join(', ')} (không tính là 0).` : 'Tất cả các tổ đã nộp.',
  ];
  if (sum.duplicateTeams.length) lines.push(`Tổ nộp trùng cần xác nhận: ${sum.duplicateTeams.join(', ')}.`);
  lines.push('Người duyệt: ____________  Ngày: ____/____/______');
  return lines.join('\n');
}

export const SAMPLE_TEAMS = ['A', 'B', 'C', 'D', 'E'];
export const SAMPLE_WEEK = 'T15';
export const SAMPLE: Submission[] = [
  { week: 'T15', team: 'A', planned: 12, completed: 10 },
  { week: 'T15', team: 'B', planned: 8, completed: 8 },
  { week: 'T15', team: 'C', planned: 10, completed: 7 },
  { week: 'T15', team: 'D', planned: 6, completed: 6 },
];
