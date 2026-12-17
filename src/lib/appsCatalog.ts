import { fold } from './normalize';

export type AppPriority = 'priority-15' | 'extended';
export type AppSystemStatus = 'ready' | 'planned';
export type AppProgressStatus = 'not_started' | 'in_progress' | 'review' | 'done';
export type DeadlineState = 'none' | 'overdue' | 'due_soon' | 'ok';

export interface AppCatalogItem {
  code: string;
  name: string;
  day: number;
  section: number;
  sp: string[];
  priority: AppPriority;
  priorityLabel: string;
  description: string;
  promptFile: string | null;
  status: AppSystemStatus;
  href: string | null;
  labId: string | null;
}

export interface AppProgressEntry {
  code?: string;
  assignee: string;
  dueDate: string;
  percent: number;
  status: AppProgressStatus;
  evidence: string;
  updatedAt?: string;
}

export interface AppFilter {
  query?: string;
  day?: number | '' | null;
  section?: number | '' | null;
  sp?: string | '' | null;
  priority?: AppPriority | '' | null;
  status?: AppSystemStatus | '' | null;
}

export interface DaySummary {
  total: number;
  ready: number;
  done: number;
  avgPercent: number;
}

export interface CatalogProgressSummary {
  total: number;
  priority15: number;
  ready: number;
  planned: number;
  doneCount: number;
  avgPercent: number;
  overdueCount: number;
  reviewCount: number;
  byDay: Record<number, DaySummary>;
}

export type ProgressValidationResult =
  | { ok: true; normalized: AppProgressEntry }
  | { ok: false; error: string };

export const PROGRESS_STORAGE_KEY = 'edu-ai-hub:apps-progress';

export const PROGRESS_STATUS_LABEL: Record<AppProgressStatus, string> = {
  not_started: 'Chưa bắt đầu',
  in_progress: 'Đang triển khai',
  review: 'Chờ duyệt',
  done: 'Hoàn thành',
};

export const SYSTEM_STATUS_LABEL: Record<AppSystemStatus, string> = {
  ready: 'Sẵn sàng',
  planned: 'Kế hoạch (Planned)',
};

export const DEADLINE_STATE_LABEL: Record<DeadlineState, string> = {
  none: 'Chưa đặt hạn',
  overdue: 'Quá hạn',
  due_soon: 'Sắp đến hạn',
  ok: 'Đúng hạn',
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseIsoDayUtc(iso: string): number | null {
  if (!ISO_DATE_RE.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt.getTime();
}

/** Lọc danh mục sản phẩm theo từ khóa không dấu và các bộ lọc cấu trúc. */
export function filterApps(items: readonly AppCatalogItem[], filter: AppFilter): AppCatalogItem[] {
  const words = filter.query ? fold(filter.query).split(' ').filter(Boolean) : [];
  const day = filter.day === '' || filter.day == null ? null : Number(filter.day);
  const section = filter.section === '' || filter.section == null ? null : Number(filter.section);
  const sp = filter.sp ? filter.sp.trim().toUpperCase() : '';
  const priority = filter.priority || '';
  const status = filter.status || '';

  return items.filter((item) => {
    if (day !== null && item.day !== day) return false;
    if (section !== null && item.section !== section) return false;
    if (sp && !item.sp.some((s) => s.toUpperCase() === sp)) return false;
    if (priority && item.priority !== priority) return false;
    if (status && item.status !== status) return false;
    if (words.length > 0) {
      const haystack = fold(
        [
          item.code,
          item.name,
          item.description,
          item.priorityLabel,
          item.sp.join(' '),
          item.labId ?? '',
          item.promptFile ?? '',
        ].join(' '),
      );
      if (!words.every((w) => haystack.includes(w))) return false;
    }
    return true;
  });
}

/**
 * Kiểm tra quy tắc cập nhật tiến độ theo sổ theo dõi 49 sản phẩm:
 * Chỉ cho phép trạng thái "Hoàn thành" (done) khi tiến độ = 100% VÀ có minh chứng cụ thể.
 */
export function validateProgressUpdate(entry: AppProgressEntry): ProgressValidationResult {
  const percent = Number(entry.percent);
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    return {
      ok: false,
      error: 'Tiến độ (%) phải là số hợp lệ từ 0 đến 100.',
    };
  }

  const dueDate = (entry.dueDate ?? '').trim();
  if (dueDate && parseIsoDayUtc(dueDate) === null) {
    return {
      ok: false,
      error: 'Hạn hoàn thành phải theo định dạng YYYY-MM-DD hợp lệ.',
    };
  }

  const evidence = (entry.evidence ?? '').trim();
  const roundedPercent = Math.round(percent);

  if (entry.status === 'done') {
    if (roundedPercent !== 100 && evidence.length === 0) {
      return {
        ok: false,
        error:
          'Chỉ được chuyển sang "Hoàn thành" khi tiến độ đạt 100% và đã nhập minh chứng (liên kết hoặc mô tả minh chứng).',
      };
    }
    if (roundedPercent !== 100) {
      return {
        ok: false,
        error: 'Không thể chuyển sang "Hoàn thành" khi tiến độ chưa đạt 100%.',
      };
    }
    if (evidence.length === 0) {
      return {
        ok: false,
        error: 'Không thể chuyển sang "Hoàn thành" khi chưa có minh chứng (liên kết hoặc mô tả cụ thể).',
      };
    }
  }

  return {
    ok: true,
    normalized: {
      ...entry,
      assignee: (entry.assignee ?? '').trim(),
      dueDate,
      percent: roundedPercent,
      evidence,
    },
  };
}

/**
 * Xác định trạng thái thời hạn so với todayIso (YYYY-MM-DD):
 * - Không có dueDate -> 'none' (không cảnh báo)
 * - status === 'done' -> 'ok'
 * - dueDate < todayIso -> 'overdue'
 * - Trong vòng 7 ngày tới (0..7 ngày) -> 'due_soon'
 * - Còn lại -> 'ok'
 */
export function getDeadlineState(
  entry: Pick<AppProgressEntry, 'dueDate' | 'status'> | undefined | null,
  todayIso: string,
): DeadlineState {
  const dueDate = entry?.dueDate?.trim() ?? '';
  if (!dueDate) return 'none';
  if (entry?.status === 'done') return 'ok';

  const dueMs = parseIsoDayUtc(dueDate);
  const todayMs = parseIsoDayUtc(todayIso.trim());
  if (dueMs === null || todayMs === null) return 'none';

  const diffDays = Math.round((dueMs - todayMs) / 86_400_000);
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 7) return 'due_soon';
  return 'ok';
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** Tổng hợp chỉ số KPI toàn danh mục và theo từng ngày (Ngày 1–4). */
export function summarizeCatalogProgress(
  items: readonly AppCatalogItem[],
  progressMap: Record<string, AppProgressEntry>,
  todayIso: string,
): CatalogProgressSummary {
  let priority15 = 0;
  let ready = 0;
  let planned = 0;
  let doneCount = 0;
  let overdueCount = 0;
  let reviewCount = 0;
  let percentSum = 0;

  const dayAcc: Record<number, { total: number; ready: number; done: number; percentSum: number }> = {};

  for (const item of items) {
    if (item.priority === 'priority-15') priority15++;
    if (item.status === 'ready') ready++;
    else planned++;

    const entry = progressMap[item.code];
    const pct = entry && Number.isFinite(entry.percent) ? Math.min(100, Math.max(0, entry.percent)) : 0;
    percentSum += pct;

    const isDone = entry?.status === 'done';
    if (isDone) doneCount++;
    if (entry?.status === 'review') reviewCount++;
    if (getDeadlineState(entry, todayIso) === 'overdue') overdueCount++;

    const bucket = (dayAcc[item.day] ??= { total: 0, ready: 0, done: 0, percentSum: 0 });
    bucket.total++;
    if (item.status === 'ready') bucket.ready++;
    if (isDone) bucket.done++;
    bucket.percentSum += pct;
  }

  const byDay: Record<number, DaySummary> = {};
  for (const [dayKey, bucket] of Object.entries(dayAcc)) {
    const dayNum = Number(dayKey);
    byDay[dayNum] = {
      total: bucket.total,
      ready: bucket.ready,
      done: bucket.done,
      avgPercent: bucket.total > 0 ? round1(bucket.percentSum / bucket.total) : 0,
    };
  }

  return {
    total: items.length,
    priority15,
    ready,
    planned,
    doneCount,
    avgPercent: items.length > 0 ? round1(percentSum / items.length) : 0,
    overdueCount,
    reviewCount,
    byDay,
  };
}

function escapeCsvCell(value: string | number): string {
  const text = String(value ?? '');
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** Xuất bảng tiến độ UTF-8 CSV (có BOM cho Excel) khớp mẫu Quan_ly_danh_muc_49_va_tien_do.xlsx. */
export function exportProgressCsv(
  items: readonly AppCatalogItem[],
  progressMap: Record<string, AppProgressEntry>,
  todayIso?: string,
): string {
  const refDate = todayIso ?? new Date().toISOString().slice(0, 10);
  const headers = [
    'Mã',
    'Tên sản phẩm',
    'Ngày',
    'Mục',
    'Sản phẩm đầu ra',
    'Nhóm ưu tiên',
    'Trạng thái hệ thống',
    'Người phụ trách',
    'Hạn hoàn thành',
    'Tiến độ (%)',
    'Trạng thái triển khai',
    'Minh chứng',
    'Cảnh báo hạn',
  ];

  const rows = items.map((item) => {
    const entry = progressMap[item.code];
    const status: AppProgressStatus = entry?.status ?? 'not_started';
    const deadlineState = getDeadlineState(entry, refDate);
    return [
      item.code,
      item.name,
      `Ngày ${item.day}`,
      `Mục ${item.section}`,
      item.sp.join(', '),
      item.priorityLabel,
      SYSTEM_STATUS_LABEL[item.status],
      entry?.assignee ?? '',
      entry?.dueDate ?? '',
      entry?.percent ?? 0,
      PROGRESS_STATUS_LABEL[status],
      entry?.evidence ?? '',
      DEADLINE_STATE_LABEL[deadlineState],
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
}
