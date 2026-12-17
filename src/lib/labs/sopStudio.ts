/**
 * Logic Lab L17 – SOP Studio (D2.02, SP3 – Đề xuất mở rộng phục vụ mầm non).
 * Thiết kế, kiểm duyệt, chạy checklist theo lượt, theo dõi ngoại lệ quá hạn,
 * quản lý phiên bản bất biến và báo cáo Trước/Sau. Thuần TypeScript, không đụng DOM.
 */

export interface SopStep {
  id: string;
  order: number;
  title: string;
  required: boolean;
  redundant: boolean;
  raciR: string;
  raciA: string;
  nextStepId: string | null;
}

export interface SopMetrics {
  steps: number;
  minutes: number;
  errorRatePct: number;
}

export interface SopVersionSnapshot {
  version: string;
  publishedAt: string;
  approver: string;
  changeNote: string;
  stepsSnapshot: SopStep[];
}

export interface SopExecutionStepRef {
  id: string;
  title: string;
  required: boolean;
}

export interface SopExecution {
  id: string;
  sopId: string;
  sopVersion: string;
  actor: string;
  completedAt: string;
  checkedStepIds: string[];
  stepsSnapshot: SopExecutionStepRef[];
  status: 'completed';
}

export type ExceptionStatus = 'open' | 'escalated' | 'resolved';

export interface SopException {
  id: string;
  sopId: string;
  stepId: string;
  description: string;
  reportedBy: string;
  approverRole: string;
  dueDate: string; // YYYY-MM-DD
  status: ExceptionStatus;
  resolutionNote?: string;
}

export interface SopDefinition {
  id: string;
  code: string;
  title: string;
  campus: string;
  version: string;
  ownerRole: string;
  approverRole: string;
  trigger: string;
  input: string;
  expectedOutput: string;
  beforeMetrics: SopMetrics;
  afterMetrics: SopMetrics;
  steps: SopStep[];
  versionHistory: SopVersionSnapshot[];
  executions: SopExecution[];
  exceptions: SopException[];
}

export interface SopStudioState {
  sops: SopDefinition[];
  selectedSopId: string;
  todayIso: string;
}

export type SopValidationCode =
  | 'MISSING_TITLE'
  | 'MISSING_TRIGGER'
  | 'MISSING_OUTPUT'
  | 'INSUFFICIENT_STEPS'
  | 'CYCLE_DETECTED'
  | 'INVALID_NEXT_STEP';

export interface SopValidationError {
  code: SopValidationCode;
  message: string;
  stepIds?: string[];
}

export interface SopValidationResult {
  valid: boolean;
  errors: SopValidationError[];
  warnings: string[];
}

export interface BeforeAfterDelta {
  beforeSteps: number;
  afterSteps: number;
  stepsSaved: number;
  stepsReductionPct: number | null;
  beforeMinutes: number;
  afterMinutes: number;
  minutesSaved: number;
  minutesReductionPct: number | null;
  beforeErrorRatePct: number;
  afterErrorRatePct: number;
  errorRateSavedPct: number;
  errorRateReductionPct: number | null;
}

export interface OverdueExceptionAlert {
  exceptionId: string;
  sopId: string;
  description: string;
  dueDate: string;
  daysOverdue: number;
  escalateTo: string;
  status: 'escalated';
}

export interface OverdueCheckResult {
  today: string;
  overdueCount: number;
  alerts: OverdueExceptionAlert[];
  updatedExceptions: SopException[];
}

export type ChecklistRunResult =
  | {
      ok: true;
      execution: SopExecution;
      updatedSop: SopDefinition;
    }
  | {
      ok: false;
      code: 'MISSING_REQUIRED_STEPS' | 'MISSING_ACTOR';
      message: string;
      missingRequiredSteps: SopStep[];
    };

export type PublishVersionResult =
  | {
      ok: true;
      previousVersion: string;
      newVersion: string;
      sop: SopDefinition;
    }
  | {
      ok: false;
      errors: SopValidationError[];
    };

/* ---------- Ngày ---------- */
const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isIsoDate(s: string): boolean {
  const m = ISO_RE.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

export function viDate(iso: string): string {
  return isIsoDate(iso) ? iso.split('-').reverse().join('/') : iso;
}

function diffDaysIso(earlierIso: string, laterIso: string): number {
  const [y1, m1, d1] = earlierIso.split('-').map(Number);
  const [y2, m2, d2] = laterIso.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86_400_000);
}

/* ---------- Kiểm tra hợp lệ SOP (TC01, TC03) ---------- */
export function detectStepCycle(steps: SopStep[]): string[] | null {
  const map = new Map<string, SopStep>();
  for (const s of steps) map.set(s.id, s);

  const state = new Map<string, 0 | 1 | 2>(); // 0=unvisited, 1=visiting, 2=visited
  const path: string[] = [];

  for (const start of steps) {
    if ((state.get(start.id) ?? 0) !== 0) continue;
    let cur: SopStep | undefined = start;
    path.length = 0;

    while (cur) {
      const st = state.get(cur.id) ?? 0;
      if (st === 1) {
        const idx = path.indexOf(cur.id);
        return idx >= 0 ? [...path.slice(idx), cur.id] : [cur.id];
      }
      if (st === 2) break;
      state.set(cur.id, 1);
      path.push(cur.id);
      const nextId: string | null = cur.nextStepId?.trim() || null;
      cur = nextId ? map.get(nextId) : undefined;
    }

    for (const id of path) state.set(id, 2);
  }
  return null;
}

export function validateSop(sop: SopDefinition): SopValidationResult {
  const errors: SopValidationError[] = [];
  const warnings: string[] = [];

  if (!sop.title?.trim()) {
    errors.push({
      code: 'MISSING_TITLE',
      message: 'Thiếu tên SOP. Cần đặt tên rõ nghiệp vụ.',
    });
  }

  if (!sop.trigger?.trim()) {
    errors.push({
      code: 'MISSING_TRIGGER',
      message: 'Thiếu điều kiện kích hoạt (Trigger) cho quy trình.',
    });
  }

  // TC01: Thiếu đầu ra
  if (!sop.expectedOutput?.trim()) {
    errors.push({
      code: 'MISSING_OUTPUT',
      message: 'TC01: Thiếu đầu ra chuẩn (Expected Output). Không thể duyệt SOP khi chưa xác định sản phẩm/minh chứng đầu ra.',
    });
  }

  const activeSteps = sop.steps.filter((s) => !s.redundant);
  if (activeSteps.length < 2) {
    errors.push({
      code: 'INSUFFICIENT_STEPS',
      message: 'Quy trình phải có ít nhất 2 bước hiệu lực (không tính bước thừa).',
    });
  }

  const stepIds = new Set(sop.steps.map((s) => s.id));
  for (const s of sop.steps) {
    if (s.nextStepId && !stepIds.has(s.nextStepId)) {
      errors.push({
        code: 'INVALID_NEXT_STEP',
        message: `Bước "${s.title}" trỏ tới bước kế tiếp không tồn tại (${s.nextStepId}).`,
        stepIds: [s.id],
      });
    }
  }

  // TC03: Phát hiện vòng lặp bước
  const cycle = detectStepCycle(sop.steps);
  if (cycle) {
    errors.push({
      code: 'CYCLE_DETECTED',
      message: `TC03: Phát hiện vòng lặp vô hạn trong luồng bước (${cycle.join(' → ')}). Cần chỉnh "Bước kế tiếp" để kết thúc tuyến tính.`,
      stepIds: cycle,
    });
  }

  const redundantCount = sop.steps.length - activeSteps.length;
  if (redundantCount > 0) {
    warnings.push(`Đang có ${redundantCount} bước được đánh dấu thừa (sẽ bỏ qua khi chạy checklist).`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/* ---------- Chạy checklist theo lượt (TC02) ---------- */
let execSeq = 1;

export function completeChecklistRun(
  sop: SopDefinition,
  checkedStepIds: string[],
  actor: string,
  completedAt = new Date().toISOString().slice(0, 16).replace('T', ' '),
): ChecklistRunResult {
  const checkedSet = new Set(checkedStepIds);
  const activeSteps = sop.steps.filter((s) => !s.redundant);
  const missingRequiredSteps = activeSteps.filter((s) => s.required && !checkedSet.has(s.id));

  // TC02: Không cho hoàn thành nếu còn bước bắt buộc chưa tick
  if (missingRequiredSteps.length > 0) {
    const names = missingRequiredSteps.map((s) => s.title).join('; ');
    return {
      ok: false,
      code: 'MISSING_REQUIRED_STEPS',
      message: `TC02: Không thể hoàn thành lượt chạy vì còn ${missingRequiredSteps.length} bước bắt buộc chưa thực hiện: ${names}.`,
      missingRequiredSteps,
    };
  }

  const cleanActor = actor.trim();
  if (!cleanActor) {
    return {
      ok: false,
      code: 'MISSING_ACTOR',
      message: 'Cần ghi rõ vai trò/người thực hiện lượt checklist.',
      missingRequiredSteps: [],
    };
  }

  const execution: SopExecution = {
    id: `RUN-${sop.code}-${String(sop.executions.length + 1).padStart(2, '0')}-${execSeq++}`,
    sopId: sop.id,
    sopVersion: sop.version,
    actor: cleanActor,
    completedAt,
    checkedStepIds: activeSteps.filter((s) => checkedSet.has(s.id)).map((s) => s.id),
    stepsSnapshot: activeSteps.map((s) => ({
      id: s.id,
      title: s.title,
      required: s.required,
    })),
    status: 'completed',
  };

  const updatedSop: SopDefinition = {
    ...sop,
    executions: [...sop.executions, execution],
  };

  return { ok: true, execution, updatedSop };
}

/* ---------- Kiểm tra ngoại lệ quá hạn (TC04) ---------- */
export function checkOverdueExceptions(
  exceptions: SopException[],
  todayIso: string,
): OverdueCheckResult {
  const validToday = isIsoDate(todayIso);
  const alerts: OverdueExceptionAlert[] = [];

  const updatedExceptions = exceptions.map((ex) => {
    const overdue =
      validToday &&
      isIsoDate(ex.dueDate) &&
      ex.dueDate < todayIso &&
      ex.status !== 'resolved';

    if (overdue) {
      alerts.push({
        exceptionId: ex.id,
        sopId: ex.sopId,
        description: ex.description,
        dueDate: ex.dueDate,
        daysOverdue: diffDaysIso(ex.dueDate, todayIso),
        escalateTo: ex.approverRole,
        status: 'escalated',
      });
      return { ...ex, status: 'escalated' as const };
    }
    return { ...ex };
  });

  return {
    today: todayIso,
    overdueCount: alerts.length,
    alerts,
    updatedExceptions,
  };
}

/* ---------- Quản lý phiên bản bất biến (TC05) ---------- */
export function incrementVersion(version: string): string {
  const m = /^v(\d+)\.(\d+)$/.exec(version.trim());
  if (!m) return 'v1.1';
  const major = Number(m[1]);
  const minor = Number(m[2]) + 1;
  return `v${major}.${minor}`;
}

export function publishNewVersion(
  sop: SopDefinition,
  updatedSteps: SopStep[],
  changeNote: string,
  approver: string,
  publishedAt = new Date().toISOString().slice(0, 10),
): PublishVersionResult {
  const clonedSteps = updatedSteps.map((s, idx) => ({ ...s, order: idx + 1 }));
  const candidate: SopDefinition = {
    ...sop,
    steps: clonedSteps,
  };

  const check = validateSop(candidate);
  if (!check.valid) {
    return { ok: false, errors: check.errors };
  }

  const previousVersion = sop.version;
  const newVersion = incrementVersion(previousVersion);
  const activeStepCount = clonedSteps.filter((s) => !s.redundant).length;

  const newSnapshot: SopVersionSnapshot = {
    version: newVersion,
    publishedAt,
    approver: approver.trim() || sop.approverRole,
    changeNote: changeNote.trim() || 'Cập nhật quy trình',
    stepsSnapshot: clonedSteps.map((s) => ({ ...s })),
  };

  // TC05: Giữ nguyên toàn bộ executions cũ gắn với sopVersion ban đầu (bất biến)
  const preservedExecutions = sop.executions.map((ex) => ({
    ...ex,
    checkedStepIds: [...ex.checkedStepIds],
    stepsSnapshot: ex.stepsSnapshot.map((st) => ({ ...st })),
  }));

  const nextSop: SopDefinition = {
    ...sop,
    version: newVersion,
    steps: clonedSteps,
    afterMetrics: {
      ...sop.afterMetrics,
      steps: activeStepCount,
    },
    versionHistory: [...sop.versionHistory, newSnapshot],
    executions: preservedExecutions,
  };

  return {
    ok: true,
    previousVersion,
    newVersion,
    sop: nextSop,
  };
}

/* ---------- Đo giảm tải Trước / Sau ---------- */
function pctReduction(before: number, after: number): number | null {
  if (!Number.isFinite(before) || before <= 0) return null;
  return Math.round(((before - after) / before) * 1000) / 10;
}

export function computeBeforeAfterDelta(sop: SopDefinition): BeforeAfterDelta {
  const b = sop.beforeMetrics;
  const a = sop.afterMetrics;
  return {
    beforeSteps: b.steps,
    afterSteps: a.steps,
    stepsSaved: b.steps - a.steps,
    stepsReductionPct: pctReduction(b.steps, a.steps),
    beforeMinutes: b.minutes,
    afterMinutes: a.minutes,
    minutesSaved: b.minutes - a.minutes,
    minutesReductionPct: pctReduction(b.minutes, a.minutes),
    beforeErrorRatePct: b.errorRatePct,
    afterErrorRatePct: a.errorRatePct,
    errorRateSavedPct: Math.round((b.errorRatePct - a.errorRatePct) * 10) / 10,
    errorRateReductionPct: pctReduction(b.errorRatePct, a.errorRatePct),
  };
}

/* ---------- Xuất Markdown cho SP3 ---------- */
function fmtPct(v: number | null): string {
  return v === null ? 'Không xác định (mẫu số = 0)' : `${v}%`;
}

export function exportSopMarkdown(sop: SopDefinition, todayIso = SAMPLE_TODAY): string {
  const delta = computeBeforeAfterDelta(sop);
  const validation = validateSop(sop);
  const overdue = checkOverdueExceptions(sop.exceptions, todayIso);

  const lines: string[] = [
    `# SẢN PHẨM SP3 — HỒ SƠ SOP: ${sop.code} — ${sop.title}`,
    '',
    `- **Đơn vị / Cơ sở (DEMO):** ${sop.campus}`,
    `- **Phiên bản hiệu lực:** ${sop.version}`,
    `- **Chủ quy trình:** ${sop.ownerRole} | **Người phê duyệt:** ${sop.approverRole}`,
    `- **Ngày xuất báo cáo:** ${viDate(todayIso)} (Múi giờ Asia/Ho_Chi_Minh)`,
    `- **Trạng thái kiểm tra hợp lệ:** ${validation.valid ? 'ĐẠT' : `CHƯA ĐẠT (${validation.errors.length} lỗi)`}`,
    '',
    '## 1. Phạm vi & Đầu vào / Đầu ra',
    `- **Điều kiện kích hoạt (Trigger):** ${sop.trigger || '(chưa khai báo)'}`,
    `- **Đầu vào (Input):** ${sop.input || '(chưa khai báo)'}`,
    `- **Đầu ra chuẩn (Expected Output):** ${sop.expectedOutput || '(chưa khai báo)'}`,
    '',
    '## 2. Báo cáo đo giảm tải Trước / Sau',
    '| Chỉ số | Trước chuẩn hóa | Sau chuẩn hóa | Mức giảm | Tỷ lệ giảm |',
    '|---|---:|---:|---:|---:|',
    `| Số bước thực hiện | ${delta.beforeSteps} | ${delta.afterSteps} | ${delta.stepsSaved} | ${fmtPct(delta.stepsReductionPct)} |`,
    `| Thời gian xử lý (phút) | ${delta.beforeMinutes} | ${delta.afterMinutes} | ${delta.minutesSaved} | ${fmtPct(delta.minutesReductionPct)} |`,
    `| Tỷ lệ sai sót (%) | ${delta.beforeErrorRatePct}% | ${delta.afterErrorRatePct}% | ${delta.errorRateSavedPct}% | ${fmtPct(delta.errorRateReductionPct)} |`,
    '',
    '## 3. Danh sách bước quy trình & RACI',
    '| STT | Mã bước | Nội dung bước | Phân loại | R (Thực hiện) | A (Chịu trách nhiệm) | Bước kế tiếp |',
    '|---:|---|---|---|---|---|---|',
    ...sop.steps.map((s) => {
      const tag = s.redundant ? 'Bước thừa (bỏ qua)' : s.required ? 'Bắt buộc' : 'Tùy chọn';
      return `| ${s.order} | ${s.id} | ${s.title} | ${tag} | ${s.raciR} | ${s.raciA} | ${s.nextStepId ?? 'Kết thúc'} |`;
    }),
    '',
    '## 4. Lịch sử phiên bản',
    '| Phiên bản | Ngày ban hành | Người duyệt | Ghi chú thay đổi | Số bước hiệu lực |',
    '|---|---|---|---|---:|',
    ...sop.versionHistory.map(
      (v) =>
        `| ${v.version} | ${viDate(v.publishedAt)} | ${v.approver} | ${v.changeNote} | ${v.stepsSnapshot.filter((s) => !s.redundant).length} |`,
    ),
    '',
    '## 5. Lịch sử lượt chạy Checklist (truy vết phiên bản)',
    '| Mã lượt | Phiên bản SOP | Người thực hiện | Thời điểm hoàn thành | Số bước đã tick |',
    '|---|---|---|---|---:|',
    ...(sop.executions.length
      ? sop.executions.map(
          (ex) =>
            `| ${ex.id} | ${ex.sopVersion} | ${ex.actor} | ${ex.completedAt} | ${ex.checkedStepIds.length}/${ex.stepsSnapshot.length} |`,
        )
      : ['| *(Chưa có lượt chạy nào)* | — | — | — | — |']),
    '',
    '## 6. Theo dõi ngoại lệ & Leo thang quá hạn',
    ...(sop.exceptions.length
      ? [
          '| Mã ngoại lệ | Mô tả | Hạn xử lý | Người duyệt thẩm quyền | Trạng thái |',
          '|---|---|---|---|---|',
          ...overdue.updatedExceptions.map((ex) => {
            const alert = overdue.alerts.find((a) => a.exceptionId === ex.id);
            const st =
              ex.status === 'resolved'
                ? 'Đã xử lý'
                : alert
                  ? `Quá hạn ${alert.daysOverdue} ngày → Chuyển ${alert.escalateTo}`
                  : 'Đang mở';
            return `| ${ex.id} | ${ex.description} | ${viDate(ex.dueDate)} | ${ex.approverRole} | ${st} |`;
          }),
        ]
      : ['- Không có ngoại lệ ghi nhận.']),
    '',
    '> **Ghi chú:** Dữ liệu mẫu DEMO phục vụ tập huấn SP3. Trước khi áp dụng chính thức tại cơ sở giáo dục cần Hiệu trưởng/người có thẩm quyền rà soát và phê duyệt.',
    '',
  ];

  return lines.join('\n');
}

/* ---------- Dữ liệu mẫu DEMO tái lập được (3 SOP Mầm non) ---------- */
export const SAMPLE_TODAY = '2026-10-15';

export function createDemoSeed(): SopStudioState {
  const sop1Steps: SopStep[] = [
    {
      id: 's1',
      order: 1,
      title: 'Giáo viên điền phiếu xin nghỉ phép điện tử (lý do, ngày nghỉ, lớp phụ trách)',
      required: true,
      redundant: false,
      raciR: 'Giáo viên lớp',
      raciA: 'Tổ trưởng CM',
      nextStepId: 's2',
    },
    {
      id: 's2',
      order: 2,
      title: 'In thêm 02 bản giấy nộp văn thư đóng dấu (bước trùng lặp)',
      required: false,
      redundant: true,
      raciR: 'Giáo viên lớp',
      raciA: 'Văn thư',
      nextStepId: 's3',
    },
    {
      id: 's3',
      order: 3,
      title: 'Tổ trưởng CM đề xuất giáo viên dạy thay đảm bảo định mức 2 GV/lớp',
      required: true,
      redundant: false,
      raciR: 'Tổ trưởng CM',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: 's4',
    },
    {
      id: 's4',
      order: 4,
      title: 'Hiệu trưởng phê duyệt nghỉ phép và chốt phân công dạy thay',
      required: true,
      redundant: false,
      raciR: 'Phó Hiệu trưởng',
      raciA: 'Hiệu trưởng',
      nextStepId: 's5',
    },
    {
      id: 's5',
      order: 5,
      title: 'Thông báo lịch dạy thay và cập nhật bảng chấm công tháng',
      required: true,
      redundant: false,
      raciR: 'Văn thư',
      raciA: 'Hiệu trưởng',
      nextStepId: null,
    },
  ];

  const sop2Steps: SopStep[] = [
    {
      id: 's1',
      order: 1,
      title: 'Giáo viên điểm danh trẻ ăn bán trú trước 08:30 trên biểu mẫu chung',
      required: true,
      redundant: false,
      raciR: 'Giáo viên lớp',
      raciA: 'Tổ trưởng CM',
      nextStepId: 's2',
    },
    {
      id: 's2',
      order: 2,
      title: 'Ghi tay lại sĩ số ra sổ giấy gửi từng khu xuống bếp (bước thừa)',
      required: false,
      redundant: true,
      raciR: 'Giáo viên lớp',
      raciA: 'Nhân viên nuôi dưỡng',
      nextStepId: 's3',
    },
    {
      id: 's3',
      order: 3,
      title: 'Kế toán – Y tế đối chiếu trẻ báo dị ứng/chế độ ăn riêng và chốt tổng suất',
      required: true,
      redundant: false,
      raciR: 'Kế toán – Y tế',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: 's4',
    },
    {
      id: 's4',
      order: 4,
      title: 'Bếp trưởng xác nhận định lượng thực phẩm và lưu mẫu thức ăn 24 giờ',
      required: true,
      redundant: false,
      raciR: 'Bếp trưởng',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: 's5',
    },
    {
      id: 's5',
      order: 5,
      title: 'Phó Hiệu trưởng duyệt phiếu xuất kho và bảng công khai tài chính ngày',
      required: true,
      redundant: false,
      raciR: 'Kế toán – Y tế',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: null,
    },
  ];

  const sop3Steps: SopStep[] = [
    {
      id: 's1',
      order: 1,
      title: 'Kiểm tra thiết bị đồ chơi ngoài trời (ốc vít, xích đu, cầu trượt, mặt đệm)',
      required: true,
      redundant: false,
      raciR: 'Nhân viên bảo vệ / Y tế',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: 's2',
    },
    {
      id: 's2',
      order: 2,
      title: 'Kiểm tra vệ sinh sân chơi, vật sắc nhọn, trơn trượt và bóng mát',
      required: true,
      redundant: false,
      raciR: 'Giáo viên trực tuần',
      raciA: 'Tổ trưởng CM',
      nextStepId: 's3',
    },
    {
      id: 's3',
      order: 3,
      title: 'Chụp ảnh minh chứng hoặc dán biển cảnh báo khu vực hỏng (nếu có)',
      required: false,
      redundant: false,
      raciR: 'Giáo viên trực tuần',
      raciA: 'Phó Hiệu trưởng',
      nextStepId: 's4',
    },
    {
      id: 's4',
      order: 4,
      title: 'Ký xác nhận mở sân chơi đạt chuẩn an toàn trước giờ đón trẻ',
      required: true,
      redundant: false,
      raciR: 'Phó Hiệu trưởng',
      raciA: 'Hiệu trưởng',
      nextStepId: null,
    },
  ];

  const sops: SopDefinition[] = [
    {
      id: 'sop-01',
      code: 'SOP-01',
      title: 'Xin nghỉ phép giáo viên',
      campus: 'Cơ sở 1 — Trường MN Minh Họa (DEMO)',
      version: 'v1.0',
      ownerRole: 'Phó Hiệu trưởng',
      approverRole: 'Hiệu trưởng',
      trigger: 'Giáo viên phát sinh nhu cầu nghỉ phép (có kế hoạch trước ≥ 24 giờ hoặc đột xuất trước 06:30)',
      input: 'Phiếu xin nghỉ phép điện tử, lịch phân công giáo viên đứng lớp',
      expectedOutput: 'Quyết định duyệt nghỉ phép + lịch phân công giáo viên dạy thay lưu hồ sơ điện tử',
      beforeMetrics: { steps: 8, minutes: 45, errorRatePct: 18 },
      afterMetrics: { steps: 4, minutes: 12, errorRatePct: 3 },
      steps: sop1Steps,
      versionHistory: [
        {
          version: 'v1.0',
          publishedAt: '2026-09-05',
          approver: 'Hiệu trưởng',
          changeNote: 'Ban hành chuẩn hóa đầu năm học, bỏ bước in trùng 2 bản giấy.',
          stepsSnapshot: sop1Steps.map((s) => ({ ...s })),
        },
      ],
      executions: [
        {
          id: 'RUN-SOP-01-01',
          sopId: 'sop-01',
          sopVersion: 'v1.0',
          actor: 'Tổ trưởng CM Khối Mẫu giáo lớn',
          completedAt: '2026-10-10 07:45',
          checkedStepIds: ['s1', 's3', 's4', 's5'],
          stepsSnapshot: sop1Steps
            .filter((s) => !s.redundant)
            .map((s) => ({ id: s.id, title: s.title, required: s.required })),
          status: 'completed',
        },
      ],
      exceptions: [
        {
          id: 'EX-01',
          sopId: 'sop-01',
          stepId: 's3',
          description: 'Nghỉ đột xuất cùng lúc 2 GV lớp Chồi 2, chưa có GV dự phòng tại cơ sở 1.',
          reportedBy: 'Tổ trưởng CM',
          approverRole: 'Hiệu trưởng',
          dueDate: '2026-10-12',
          status: 'open',
        },
      ],
    },
    {
      id: 'sop-02',
      code: 'SOP-02',
      title: 'Báo cáo suất ăn bán trú',
      campus: 'Cơ sở 1 — Trường MN Minh Họa (DEMO)',
      version: 'v1.0',
      ownerRole: 'Kế toán – Y tế',
      approverRole: 'Phó Hiệu trưởng',
      trigger: 'Hằng ngày lúc 08:30 sau khi các lớp hoàn tất đón trẻ buổi sáng',
      input: 'Bảng điểm danh sĩ số từng lớp, danh sách trẻ dị ứng thực phẩm',
      expectedOutput: 'Bảng tổng hợp suất ăn bán trú đã chốt + phiếu xuất kho thực phẩm có chữ ký duyệt',
      beforeMetrics: { steps: 7, minutes: 40, errorRatePct: 15 },
      afterMetrics: { steps: 4, minutes: 10, errorRatePct: 2 },
      steps: sop2Steps,
      versionHistory: [
        {
          version: 'v1.0',
          publishedAt: '2026-09-05',
          approver: 'Hiệu trưởng',
          changeNote: 'Chuẩn hóa điểm danh 1 nguồn, bỏ sổ giấy cộng tay.',
          stepsSnapshot: sop2Steps.map((s) => ({ ...s })),
        },
      ],
      executions: [
        {
          id: 'RUN-SOP-02-01',
          sopId: 'sop-02',
          sopVersion: 'v1.0',
          actor: 'Nhân viên Kế toán – Y tế',
          completedAt: '2026-10-14 08:42',
          checkedStepIds: ['s1', 's3', 's4', 's5'],
          stepsSnapshot: sop2Steps
            .filter((s) => !s.redundant)
            .map((s) => ({ id: s.id, title: s.title, required: s.required })),
          status: 'completed',
        },
      ],
      exceptions: [
        {
          id: 'EX-02',
          sopId: 'sop-02',
          stepId: 's3',
          description: 'Phụ huynh báo bổ sung trẻ đi học muộn sau 09:00, cần điều chỉnh suất ăn phụ.',
          reportedBy: 'Giáo viên lớp Mầm 1',
          approverRole: 'Phó Hiệu trưởng',
          dueDate: '2026-10-18',
          status: 'open',
        },
      ],
    },
    {
      id: 'sop-03',
      code: 'SOP-03',
      title: 'Kiểm tra an toàn sân chơi',
      campus: 'Cơ sở 2 — Trường MN Minh Họa (DEMO)',
      version: 'v1.0',
      ownerRole: 'Tổ trưởng CM',
      approverRole: 'Hiệu trưởng',
      trigger: 'Mỗi sáng thứ Hai và sau các đợt mưa lớn trước giờ hoạt động ngoài trời',
      input: 'Bảng kiểm an toàn đồ chơi ngoài trời và danh mục khu vực sân chơi',
      expectedOutput: 'Biên bản kiểm tra an toàn sân chơi đã ký duyệt + ảnh khắc phục lỗi (nếu có)',
      beforeMetrics: { steps: 6, minutes: 35, errorRatePct: 12 },
      afterMetrics: { steps: 4, minutes: 15, errorRatePct: 2 },
      steps: sop3Steps,
      versionHistory: [
        {
          version: 'v1.0',
          publishedAt: '2026-09-05',
          approver: 'Hiệu trưởng',
          changeNote: 'Ban hành checklist kiểm tra sân chơi mầm non đầu năm.',
          stepsSnapshot: sop3Steps.map((s) => ({ ...s })),
        },
      ],
      executions: [
        {
          id: 'RUN-SOP-03-01',
          sopId: 'sop-03',
          sopVersion: 'v1.0',
          actor: 'Phó Hiệu trưởng cơ sở 2',
          completedAt: '2026-10-12 06:55',
          checkedStepIds: ['s1', 's2', 's3', 's4'],
          stepsSnapshot: sop3Steps.map((s) => ({ id: s.id, title: s.title, required: s.required })),
          status: 'completed',
        },
      ],
      exceptions: [
        {
          id: 'EX-03',
          sopId: 'sop-03',
          stepId: 's1',
          description: 'Xích đu khu B lỏng bu-lông sau mưa, đã rào chắn và thay mới.',
          reportedBy: 'Nhân viên bảo vệ',
          approverRole: 'Hiệu trưởng',
          dueDate: '2026-10-11',
          status: 'resolved',
          resolutionNote: 'Đã siết lại bu-lông và nghiệm thu an toàn ngày 11/10/2026.',
        },
      ],
    },
  ];

  return {
    sops,
    selectedSopId: sops[0].id,
    todayIso: SAMPLE_TODAY,
  };
}

export function createBlankSop(existingCount: number, todayIso = SAMPLE_TODAY): SopDefinition {
  const num = String(existingCount + 1).padStart(2, '0');
  const code = `SOP-${num}`;
  const steps: SopStep[] = [
    {
      id: 's1',
      order: 1,
      title: 'Tiếp nhận yêu cầu và kiểm tra đủ thông tin đầu vào',
      required: true,
      redundant: false,
      raciR: 'Nhân viên thực hiện',
      raciA: 'Chủ quy trình',
      nextStepId: 's2',
    },
    {
      id: 's2',
      order: 2,
      title: 'Thẩm định, phê duyệt và lưu minh chứng đầu ra',
      required: true,
      redundant: false,
      raciR: 'Chủ quy trình',
      raciA: 'Hiệu trưởng',
      nextStepId: null,
    },
  ];
  return {
    id: `sop-${num}-${Date.now().toString(36)}`,
    code,
    title: `Quy trình mới ${code}`,
    campus: 'Cơ sở 1 — Trường MN Minh Họa (DEMO)',
    version: 'v1.0',
    ownerRole: 'Phó Hiệu trưởng',
    approverRole: 'Hiệu trưởng',
    trigger: 'Khi phát sinh yêu cầu nghiệp vụ theo kế hoạch tuần',
    input: 'Biểu mẫu đề xuất điện tử',
    expectedOutput: 'Biên bản / kết quả đã phê duyệt lưu thư mục dùng chung',
    beforeMetrics: { steps: 5, minutes: 30, errorRatePct: 10 },
    afterMetrics: { steps: 2, minutes: 10, errorRatePct: 2 },
    steps,
    versionHistory: [
      {
        version: 'v1.0',
        publishedAt: todayIso,
        approver: 'Hiệu trưởng',
        changeNote: 'Khởi tạo quy trình mẫu mới.',
        stepsSnapshot: steps.map((s) => ({ ...s })),
      },
    ],
    executions: [],
    exceptions: [],
  };
}

export function restoreState(raw: unknown): SopStudioState {
  const fallback = createDemoSeed();
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Partial<SopStudioState>;
  if (!Array.isArray(obj.sops) || obj.sops.length === 0) return fallback;
  const validSops = obj.sops.filter(
    (s): s is SopDefinition =>
      !!s &&
      typeof s.id === 'string' &&
      typeof s.code === 'string' &&
      typeof s.title === 'string' &&
      Array.isArray(s.steps) &&
      Array.isArray(s.versionHistory) &&
      Array.isArray(s.executions) &&
      Array.isArray(s.exceptions),
  );
  if (validSops.length === 0) return fallback;
  const selectedSopId =
    typeof obj.selectedSopId === 'string' && validSops.some((s) => s.id === obj.selectedSopId)
      ? obj.selectedSopId
      : validSops[0].id;
  const todayIso =
    typeof obj.todayIso === 'string' && isIsoDate(obj.todayIso) ? obj.todayIso : SAMPLE_TODAY;
  return { sops: validSops, selectedSopId, todayIso };
}
