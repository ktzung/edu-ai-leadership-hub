/**
 * Logic Lab L19 – EduStrategy (D4.06 | Mục 9 | Liên kết SP7).
 * Đề án CĐS & AI giai đoạn 2026–2030 (cấu hình mở rộng 2026–2031) với 6 phần chuẩn,
 * kiểm tra quy tắc SMART (TC01), RACI đúng 1 A (TC02), dự toán tách đầu tư/duy trì (TC03),
 * rủi ro có chủ sở hữu (TC04), xuất đủ 6 phần Markdown cho SP7 (TC05) và lịch sử phiên bản (TC06).
 */

export type StrategyPeriod = '2026–2030' | '2026–2031';
export type RaciRole = 'R' | 'A' | 'C' | 'I' | '';
export type BudgetType = 'capex' | 'opex';
export type RiskLevel = 'thap' | 'trung-binh' | 'cao';

export const ILLUSTRATIVE_LABEL = 'Số liệu & dự toán minh họa, chưa duyệt';
export const DEFAULT_SCHOOL_NAME = 'Trường Mầm non Minh Họa (hư cấu)';

export const STRATEGY_SECTIONS = [
  { id: 's1', no: 1, title: '1. Căn cứ & hiện trạng' },
  { id: 's2', no: 2, title: '2. Phân tích SWOT' },
  { id: 's3', no: 3, title: '3. Mục tiêu SMART' },
  { id: 's4', no: 4, title: '4. Lộ trình phân kỳ & RACI' },
  { id: 's5', no: 5, title: '5. Dự toán Đầu tư & Duy trì' },
  { id: 's6', no: 6, title: '6. Quản trị rủi ro & Bảo vệ dữ liệu' },
] as const;

export const RACI_ACTORS = [
  'Hiệu trưởng',
  'Phó Hiệu trưởng',
  'Tổ trưởng CM',
  'Kế toán / Văn thư',
  'Phụ trách CNTT',
] as const;

export const RISK_LEVEL_LABEL: Record<RiskLevel, string> = {
  thap: 'Thấp',
  'trung-binh': 'Trung bình',
  cao: 'Cao',
};

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface SmartObjective {
  id: string;
  title: string;
  baseline: string;
  denominator: string;
  target: string;
  deadline: string;
  evidenceSource: string;
}

export interface StrategyTask {
  id: string;
  phase: string;
  name: string;
  deliverable: string;
  gate: string;
  raci: Record<string, RaciRole>;
}

export interface BudgetItem {
  id: string;
  name: string;
  type: BudgetType;
  /** Số tiền tính theo triệu đồng (minh họa, chưa duyệt). */
  amount: number;
  note: string;
}

export interface StrategyRisk {
  id: string;
  title: string;
  category: 'du-lieu' | 'van-hanh' | 'nhan-su' | 'tai-chinh';
  level: RiskLevel;
  owner: string;
  mitigation: string;
}

export interface PlanVersionEntry {
  version: string;
  timestamp: string;
  actor: string;
  note: string;
}

export interface StrategyPlan {
  schoolName: string;
  period: StrategyPeriod;
  focusTopic: string;
  label: string;
  version: string;
  status: 'draft' | 'approved';
  basis: string;
  currentState: string;
  swot: SwotData;
  objectives: SmartObjective[];
  tasks: StrategyTask[];
  budgetItems: BudgetItem[];
  risks: StrategyRisk[];
  history: PlanVersionEntry[];
}

export interface ValidationError {
  code:
    | 'SMART_EMPTY_LIST'
    | 'SMART_MISSING_BASELINE'
    | 'SMART_MISSING_DENOMINATOR'
    | 'SMART_MISSING_TARGET'
    | 'SMART_MISSING_DEADLINE'
    | 'SMART_MISSING_TITLE'
    | 'RACI_MISSING_A'
    | 'RACI_MULTIPLE_A'
    | 'BUDGET_NEGATIVE'
    | 'RISK_MISSING_OWNER'
    | 'RISK_MISSING_MITIGATION';
  itemId?: string;
  field?: string;
  message: string;
}

export interface BudgetSummary {
  valid: boolean;
  errors: ValidationError[];
  capexTotal: number;
  opexAnnualTotal: number;
  opexLifecycleTotal: number;
  totalLifecycle: number;
  years: number;
  capexItems: BudgetItem[];
  opexItems: BudgetItem[];
}

export interface StrategyValidationResult {
  valid: boolean;
  canApprove: boolean;
  errors: ValidationError[];
  smartErrors: ValidationError[];
  raciErrors: ValidationError[];
  budgetErrors: ValidationError[];
  riskErrors: ValidationError[];
}

export function getPeriodYears(period: StrategyPeriod): number {
  return period === '2026–2031' ? 6 : 5;
}

export function formatVndMillion(n: number): string {
  return Number.isFinite(n) ? n.toLocaleString('vi-VN', { maximumFractionDigits: 1 }) : '0';
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function cloneStrategyPlan(plan: StrategyPlan): StrategyPlan {
  return {
    ...plan,
    swot: {
      strengths: [...plan.swot.strengths],
      weaknesses: [...plan.swot.weaknesses],
      opportunities: [...plan.swot.opportunities],
      threats: [...plan.swot.threats],
    },
    objectives: plan.objectives.map((o) => ({ ...o })),
    tasks: plan.tasks.map((t) => ({ ...t, raci: { ...t.raci } })),
    budgetItems: plan.budgetItems.map((b) => ({ ...b })),
    risks: plan.risks.map((r) => ({ ...r })),
    history: plan.history.map((h) => ({ ...h })),
  };
}

/** Seed DEMO tái lập được: Đề án CĐS & AI cho Trường Mầm non Minh Họa (hư cấu). */
export function createDemoStrategyPlan(period: StrategyPeriod = '2026–2030'): StrategyPlan {
  const endYear = period === '2026–2031' ? '2031' : '2030';
  return {
    schoolName: DEFAULT_SCHOOL_NAME,
    period,
    focusTopic: 'Giảm nhập lặp báo cáo suất ăn bán trú',
    label: ILLUSTRATIVE_LABEL,
    version: 'v1.0',
    status: 'draft',
    basis:
      'Tham chiếu định hướng chuyển đổi số giáo dục giai đoạn 2026–2030 và khung kế hoạch nhà trường (cần đối chiếu văn bản pháp quy bản gốc trước khi trình duyệt chính thức).',
    currentState:
      'Trường có 12 nhóm lớp mầm non (hư cấu) tổ chức bán trú. Hiện giáo viên điểm danh giấy lúc 8h00, gửi tin nhắn sang bếp ăn và nhập lại vào bảng tính cuối ngày cho kế toán — phát sinh nhập lặp 3 lần/ngày và dễ lệch số liệu cuối tháng.',
    swot: {
      strengths: [
        'Ban giám hiệu thống nhất mục tiêu giảm việc giấy tờ lặp lại cho giáo viên.',
        '100% giáo viên có điện thoại thông minh và đã quen nhập bảng biểu cơ bản.',
      ],
      weaknesses: [
        'Biểu mẫu điểm danh bán trú rời rạc giữa lớp, nhà bếp và kế toán.',
        'Chưa có quy ước chuẩn hóa dữ liệu và phân quyền xem/duyệt báo cáo.',
      ],
      opportunities: [
        'Có thể thí điểm quy trình nhập một lần (single-entry) trên biểu mẫu số nội bộ chi phí thấp.',
        'AI hỗ trợ kiểm tra bất thường số lượng suất ăn tổng hợp (không dùng dữ liệu định danh trẻ).',
      ],
      threats: [
        'Nguy cơ lộ lọt thông tin trẻ nếu giáo viên tải danh sách thật lên công cụ AI công cộng.',
        'Tâm lý ngại thay đổi quy trình trong tháng đầu nếu thao tác phức tạp trên điện thoại.',
      ],
    },
    objectives: [
      {
        id: 'obj-1',
        title: 'Giảm số lần nhập lặp báo cáo suất ăn bán trú hằng ngày',
        baseline: '3 lần nhập/ngày (sổ lớp, tin nhắn bếp, bảng tính kế toán)',
        denominator: '12/12 nhóm lớp bán trú của trường (minh họa)',
        target: 'Còn 1 lần nhập/ngày trước 8h30, tự động tổng hợp sang bếp và kế toán',
        deadline: '12/2026',
        evidenceSource: 'Nhật ký nhập liệu hệ thống & biên bản đối soát tháng',
      },
      {
        id: 'obj-2',
        title: 'Rút ngắn thời gian tổng hợp quyết toán bán trú cuối tháng',
        baseline: '6 giờ công/tháng của kế toán và tổ nuôi dưỡng',
        denominator: '100% kỳ báo cáo tháng trong năm học (9 tháng/năm)',
        target: 'Giảm tối thiểu 50% (còn <= 3 giờ công/tháng), sai lệch số suất = 0%',
        deadline: `06/${endYear}`,
        evidenceSource: 'Phiếu đo thời gian trước/sau thí điểm & sổ đối chiếu thu chi',
      },
    ],
    tasks: [
      {
        id: 'task-1',
        phase: 'Giai đoạn 1 (2026): Chuẩn hóa & thí điểm',
        name: 'Chuẩn hóa biểu mẫu điểm danh bán trú một lần nhập và phân quyền 3 lớp',
        deliverable: 'Quy trình chuẩn + biểu mẫu số nội bộ chạy thử trên 3 lớp thí điểm',
        gate: 'Cổng 1: 3 lớp thí điểm chạy ổn định 4 tuần, sai lệch 0%',
        raci: {
          'Hiệu trưởng': 'A',
          'Phó Hiệu trưởng': 'R',
          'Tổ trưởng CM': 'C',
          'Kế toán / Văn thư': 'C',
          'Phụ trách CNTT': 'R',
        },
      },
      {
        id: 'task-2',
        phase: 'Giai đoạn 2 (2027–2028): Nhân rộng & kiểm soát chất lượng',
        name: 'Nhân rộng toàn trường 12 nhóm lớp và thiết lập đối soát tự động bếp – kế toán',
        deliverable: 'Báo cáo tổng hợp suất ăn theo ngày/tháng có dấu vết chỉnh sửa',
        gate: 'Cổng 2: >= 95% ngày học nhập đúng hạn trước 8h30',
        raci: {
          'Hiệu trưởng': 'I',
          'Phó Hiệu trưởng': 'A',
          'Tổ trưởng CM': 'R',
          'Kế toán / Văn thư': 'R',
          'Phụ trách CNTT': 'C',
        },
      },
      {
        id: 'task-3',
        phase: `Giai đoạn 3 (2029–${endYear}): Duy trì & tối ưu`,
        name: 'Đánh giá hiệu quả vòng đời, rà soát bảo vệ dữ liệu và cập nhật kế hoạch hằng năm',
        deliverable: 'Báo cáo tổng kết giai đoạn & kế hoạch duy trì vận hành',
        gate: 'Cổng 3: Hội đồng trường nghiệm thu minh chứng SP7',
        raci: {
          'Hiệu trưởng': 'A',
          'Phó Hiệu trưởng': 'C',
          'Tổ trưởng CM': 'I',
          'Kế toán / Văn thư': 'R',
          'Phụ trách CNTT': 'C',
        },
      },
    ],
    budgetItems: [
      {
        id: 'bud-1',
        name: 'Thiết lập biểu mẫu số, cấu hình phân quyền & tài liệu hướng dẫn',
        type: 'capex',
        amount: 25,
        note: 'Chi phí đầu tư ban đầu 1 lần (minh họa)',
      },
      {
        id: 'bud-2',
        name: 'Bồi dưỡng giáo viên, bếp ăn và kế toán quy trình nhập một lần',
        type: 'capex',
        amount: 15,
        note: 'Tổ chức 2 buổi thực hành trên điện thoại (minh họa)',
      },
      {
        id: 'bud-3',
        name: 'Thuê bao lưu trữ nội bộ, sao lưu định kỳ & hỗ trợ kỹ thuật hằng năm',
        type: 'opex',
        amount: 8,
        note: 'Chi phí duy trì mỗi năm (minh họa)',
      },
      {
        id: 'bud-4',
        name: 'Bảo trì thiết bị điểm danh và rà soát an toàn dữ liệu hằng năm',
        type: 'opex',
        amount: 4,
        note: 'Chi phí duy trì mỗi năm (minh họa)',
      },
    ],
    risks: [
      {
        id: 'risk-1',
        title: 'Giáo viên dán danh sách họ tên, ngày sinh trẻ vào công cụ AI công cộng',
        category: 'du-lieu',
        level: 'cao',
        owner: 'Hiệu trưởng',
        mitigation: 'Ban hành quy ước cấm nhập dữ liệu định danh trẻ lên AI công cộng; chỉ dùng số liệu tổng hợp ẩn danh.',
      },
      {
        id: 'risk-2',
        title: 'Mất kết nối mạng buổi sáng làm gián đoạn chốt suất ăn lúc 8h30',
        category: 'van-hanh',
        level: 'trung-binh',
        owner: 'Phụ trách CNTT',
        mitigation: 'Có phiếu dự phòng ngoại tuyến và quy trình đồng bộ bổ sung trước 9h00 có xác nhận của bếp trưởng.',
      },
      {
        id: 'risk-3',
        title: 'Thiếu kinh phí duy trì từ năm thứ 2 do chỉ dự trù chi phí mua ban đầu',
        category: 'tai-chinh',
        level: 'trung-binh',
        owner: 'Kế toán / Văn thư',
        mitigation: 'Tách rõ dòng dự toán duy trì hằng năm ngay từ đề án và rà soát trong dự toán thu chi đầu năm học.',
      },
    ],
    history: [
      {
        version: 'v1.0',
        timestamp: '2026-03-01 08:30 (GMT+7)',
        actor: 'Ban chỉ đạo CĐS (DEMO)',
        note: 'Khởi tạo bản thảo minh họa giảm nhập lặp báo cáo suất ăn bán trú.',
      },
    ],
  };
}

/**
 * TC01: Kiểm tra mục tiêu SMART.
 * Mọi mục tiêu bắt buộc có đủ baseline (đường cơ sở), denominator (mẫu số), target (chỉ tiêu) và deadline (hạn).
 */
export function validateSmartObjectives(objectives: SmartObjective[]): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!objectives.length) {
    errors.push({
      code: 'SMART_EMPTY_LIST',
      message: 'Cần có ít nhất 1 mục tiêu SMART trong đề án.',
    });
    return errors;
  }
  objectives.forEach((obj, idx) => {
    const label = obj.title.trim() || `Mục tiêu #${idx + 1}`;
    if (!obj.title.trim()) {
      errors.push({
        code: 'SMART_MISSING_TITLE',
        itemId: obj.id,
        field: 'title',
        message: `Mục tiêu #${idx + 1}: thiếu tên mục tiêu.`,
      });
    }
    if (!obj.baseline.trim()) {
      errors.push({
        code: 'SMART_MISSING_BASELINE',
        itemId: obj.id,
        field: 'baseline',
        message: `"${label}": thiếu đường cơ sở (baseline) — không được đặt chỉ tiêu khi chưa có mốc hiện tại.`,
      });
    }
    if (!obj.denominator.trim()) {
      errors.push({
        code: 'SMART_MISSING_DENOMINATOR',
        itemId: obj.id,
        field: 'denominator',
        message: `"${label}": thiếu mẫu số (phạm vi đo lường).`,
      });
    }
    if (!obj.target.trim()) {
      errors.push({
        code: 'SMART_MISSING_TARGET',
        itemId: obj.id,
        field: 'target',
        message: `"${label}": thiếu chỉ tiêu mục tiêu (target).`,
      });
    }
    if (!obj.deadline.trim()) {
      errors.push({
        code: 'SMART_MISSING_DEADLINE',
        itemId: obj.id,
        field: 'deadline',
        message: `"${label}": thiếu thời hạn hoàn thành (deadline).`,
      });
    }
  });
  return errors;
}

/**
 * TC02: Kiểm tra RACI cho từng nhiệm vụ.
 * Mỗi nhiệm vụ PHẢI có đúng 1 người giữ vai A (Accountable). 0 A hoặc >= 2 A trả lỗi.
 */
export function validateStrategyRaci(tasks: StrategyTask[]): ValidationError[] {
  const errors: ValidationError[] = [];
  tasks.forEach((task, idx) => {
    const label = task.name.trim() || `Nhiệm vụ #${idx + 1}`;
    const aActors = Object.entries(task.raci)
      .filter(([, role]) => role === 'A')
      .map(([actor]) => actor);

    if (aActors.length === 0) {
      errors.push({
        code: 'RACI_MISSING_A',
        itemId: task.id,
        field: 'raci',
        message: `"${label}": chưa có vai A (chịu trách nhiệm cuối cùng). Mỗi nhiệm vụ cần đúng 1 A.`,
      });
    } else if (aActors.length >= 2) {
      errors.push({
        code: 'RACI_MULTIPLE_A',
        itemId: task.id,
        field: 'raci',
        message: `"${label}": đang có ${aActors.length} vai A (${aActors.join(', ')}). Mỗi nhiệm vụ chỉ được có đúng 1 A.`,
      });
    }
  });
  return errors;
}

/**
 * TC03: Tổng hợp dự toán tách rõ Đầu tư ban đầu (capex) và Duy trì hằng năm (opex).
 * Từ chối số tiền âm hoặc không hợp lệ.
 */
export function summarizeBudget(items: BudgetItem[], years = 5): BudgetSummary {
  const safeYears = Number.isFinite(years) && years > 0 ? Math.floor(years) : 5;
  const errors: ValidationError[] = [];
  const capexItems: BudgetItem[] = [];
  const opexItems: BudgetItem[] = [];
  let capexTotal = 0;
  let opexAnnualTotal = 0;

  items.forEach((item, idx) => {
    const label = item.name.trim() || `Hạng mục #${idx + 1}`;
    if (typeof item.amount !== 'number' || !Number.isFinite(item.amount) || item.amount < 0) {
      errors.push({
        code: 'BUDGET_NEGATIVE',
        itemId: item.id,
        field: 'amount',
        message: `"${label}": số tiền không hợp lệ (${String(item.amount)}). Chi phí không được âm.`,
      });
      return;
    }
    if (item.type === 'capex') {
      capexItems.push(item);
      capexTotal += item.amount;
    } else {
      opexItems.push(item);
      opexAnnualTotal += item.amount;
    }
  });

  capexTotal = round1(capexTotal);
  opexAnnualTotal = round1(opexAnnualTotal);
  const opexLifecycleTotal = round1(opexAnnualTotal * safeYears);
  const totalLifecycle = round1(capexTotal + opexLifecycleTotal);

  return {
    valid: errors.length === 0,
    errors,
    capexTotal,
    opexAnnualTotal,
    opexLifecycleTotal,
    totalLifecycle,
    years: safeYears,
    capexItems,
    opexItems,
  };
}

/**
 * TC04: Kiểm tra ma trận rủi ro.
 * Mọi rủi ro bắt buộc có chủ sở hữu (owner) và biện pháp ứng phó (mitigation); thiếu sẽ chặn duyệt.
 */
export function validateRisks(risks: StrategyRisk[]): ValidationError[] {
  const errors: ValidationError[] = [];
  risks.forEach((risk, idx) => {
    const label = risk.title.trim() || `Rủi ro #${idx + 1}`;
    if (!risk.owner.trim()) {
      errors.push({
        code: 'RISK_MISSING_OWNER',
        itemId: risk.id,
        field: 'owner',
        message: `"${label}": thiếu chủ sở hữu rủi ro (owner) — chặn phê duyệt đề án.`,
      });
    }
    if (!risk.mitigation.trim()) {
      errors.push({
        code: 'RISK_MISSING_MITIGATION',
        itemId: risk.id,
        field: 'mitigation',
        message: `"${label}": thiếu phương án ứng phó / giảm thiểu (mitigation).`,
      });
    }
  });
  return errors;
}

/** Tổng hợp cổng kiểm tra hợp lệ trước khi phê duyệt hoặc xuất đề án SP7. */
export function validateStrategyPlan(plan: StrategyPlan): StrategyValidationResult {
  const smartErrors = validateSmartObjectives(plan.objectives);
  const raciErrors = validateStrategyRaci(plan.tasks);
  const budgetSummary = summarizeBudget(plan.budgetItems, getPeriodYears(plan.period));
  const budgetErrors = budgetSummary.errors;
  const riskErrors = validateRisks(plan.risks);
  const errors = [...smartErrors, ...raciErrors, ...budgetErrors, ...riskErrors];
  return {
    valid: errors.length === 0,
    canApprove: errors.length === 0,
    errors,
    smartErrors,
    raciErrors,
    budgetErrors,
    riskErrors,
  };
}

function nextMinorVersion(version: string): string {
  const match = /^v(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) return 'v1.1';
  const major = Number(match[1]);
  const minor = Number(match[2]);
  return `v${major}.${minor + 1}`;
}

function defaultTimestampVn(): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date()) + ' (GMT+7)';
  } catch {
    return new Date().toISOString();
  }
}

/**
 * TC06: Lưu phiên bản đề án mới (v1.0 -> v1.1) và ghi nối vào lịch sử bất biến.
 * Không làm biến đổi đối tượng plan hay mảng history đầu vào.
 */
export function savePlanVersion(
  plan: StrategyPlan,
  changeNote: string,
  actor: string,
  timestamp?: string,
): StrategyPlan {
  const nextVer = nextMinorVersion(plan.version);
  const entry: PlanVersionEntry = {
    version: nextVer,
    timestamp: timestamp?.trim() || defaultTimestampVn(),
    actor: actor.trim() || 'Người lập đề án',
    note: changeNote.trim() || 'Cập nhật nội dung đề án.',
  };
  const copy = cloneStrategyPlan(plan);
  copy.version = nextVer;
  copy.history = [...plan.history.map((h) => ({ ...h })), entry];
  return copy;
}

const escCell = (s: string) => s.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

/**
 * TC05: Xuất trọn bộ 6 phần đề án sang Markdown sạch phục vụ sản phẩm SP7.
 * Luôn gắn nhãn minh họa / chưa duyệt để tránh nhầm với hồ sơ đã phê duyệt.
 */
export function exportStrategyMarkdown(plan: StrategyPlan): string {
  const years = getPeriodYears(plan.period);
  const budget = summarizeBudget(plan.budgetItems, years);
  const validation = validateStrategyPlan(plan);
  const school = plan.schoolName.trim() || DEFAULT_SCHOOL_NAME;
  const label = plan.label.trim() || ILLUSTRATIVE_LABEL;
  const lines: string[] = [];

  lines.push(`# Đề án CĐS & AI giai đoạn ${plan.period} – ${school}`, '');
  lines.push(`> **Nhãn kiểm soát:** ${label}`);
  lines.push(`> **Trọng tâm DEMO:** ${plan.focusTopic}`);
  lines.push(`> **Phiên bản:** ${plan.version} | **Trạng thái:** ${plan.status === 'approved' ? 'Đã phê duyệt (mô phỏng)' : 'Dự thảo chưa duyệt'}`);
  lines.push(`> **Kiểm tra quy tắc (TC01–TC04):** ${validation.valid ? 'Đạt toàn bộ cổng kiểm tra' : `Còn ${validation.errors.length} lỗi cần xử lý`}`, '');

  // Phần 1
  lines.push('## 1. Căn cứ & hiện trạng', '');
  lines.push(`- **Đơn vị áp dụng:** ${school}`);
  lines.push(`- **Giai đoạn kế hoạch:** ${plan.period} (${years} năm)`);
  lines.push(`- **Căn cứ tham chiếu:** ${plan.basis || '[CẦN XÁC MINH]'}`);
  lines.push(`- **Hiện trạng & bài toán trọng tâm:** ${plan.currentState || '[CẦN BỔ SUNG]'}`, '');

  // Phần 2
  lines.push('## 2. Phân tích SWOT', '');
  const listOrEmpty = (arr: string[]) => (arr.length ? arr.map((x) => `- ${x}`) : ['- (Chưa nhập)']);
  lines.push('### Điểm mạnh (Strengths)', ...listOrEmpty(plan.swot.strengths), '');
  lines.push('### Điểm yếu (Weaknesses)', ...listOrEmpty(plan.swot.weaknesses), '');
  lines.push('### Cơ hội (Opportunities)', ...listOrEmpty(plan.swot.opportunities), '');
  lines.push('### Thách thức (Threats)', ...listOrEmpty(plan.swot.threats), '');

  // Phần 3
  lines.push('## 3. Mục tiêu SMART', '');
  lines.push('| Mục tiêu | Đường cơ sở (Baseline) | Mẫu số | Chỉ tiêu (Target) | Hạn hoàn thành | Nguồn minh chứng |');
  lines.push('|---|---|---|---|---|---|');
  plan.objectives.forEach((o) => {
    lines.push(
      `| ${escCell(o.title)} | ${escCell(o.baseline || '[THIẾU]')} | ${escCell(o.denominator || '[THIẾU]')} | ${escCell(o.target || '[THIẾU]')} | ${escCell(o.deadline || '[THIẾU]')} | ${escCell(o.evidenceSource || '')} |`,
    );
  });
  lines.push('');

  // Phần 4
  lines.push('## 4. Lộ trình phân kỳ & RACI', '');
  lines.push(`| Giai đoạn | Nhiệm vụ | Sản phẩm / Cổng nghiệm thu | ${RACI_ACTORS.join(' | ')} |`);
  lines.push(`|---|---|---|${RACI_ACTORS.map(() => ':---:').join('|')}|`);
  plan.tasks.forEach((t) => {
    const roles = RACI_ACTORS.map((actor) => t.raci[actor] || '–').join(' | ');
    lines.push(`| ${escCell(t.phase)} | ${escCell(t.name)} | ${escCell(`${t.deliverable} — ${t.gate}`)} | ${roles} |`);
  });
  lines.push('');

  // Phần 5
  lines.push('## 5. Dự toán Đầu tư & Duy trì', '');
  lines.push(`> *${label}. Đơn vị tính: triệu đồng.*`, '');
  lines.push('### 5.1. Chi phí đầu tư ban đầu (Capex)', '');
  lines.push('| Hạng mục | Số tiền (triệu đồng) | Ghi chú |', '|---|---:|---|');
  budget.capexItems.forEach((b) => {
    lines.push(`| ${escCell(b.name)} | ${formatVndMillion(b.amount)} | ${escCell(b.note)} |`);
  });
  lines.push(`| **Tổng chi phí đầu tư ban đầu** | **${formatVndMillion(budget.capexTotal)}** | |`, '');

  lines.push('### 5.2. Chi phí duy trì hằng năm (Opex)', '');
  lines.push('| Hạng mục | Số tiền/năm (triệu đồng) | Ghi chú |', '|---|---:|---|');
  budget.opexItems.forEach((b) => {
    lines.push(`| ${escCell(b.name)} | ${formatVndMillion(b.amount)} | ${escCell(b.note)} |`);
  });
  lines.push(`| **Tổng chi phí duy trì / năm** | **${formatVndMillion(budget.opexAnnualTotal)}** | |`);
  lines.push(`| **Tổng chi phí duy trì ${years} năm (${plan.period})** | **${formatVndMillion(budget.opexLifecycleTotal)}** | |`);
  lines.push(`| **Tổng chi phí vòng đời dự kiến** | **${formatVndMillion(budget.totalLifecycle)}** | Đầu tư ban đầu + Duy trì ${years} năm |`, '');

  // Phần 6
  lines.push('## 6. Quản trị rủi ro & Bảo vệ dữ liệu', '');
  lines.push('| Rủi ro | Mức độ | Chủ sở hữu (Owner) | Biện pháp ứng phó & bảo vệ dữ liệu |');
  lines.push('|---|---|---|---|');
  plan.risks.forEach((r) => {
    lines.push(
      `| ${escCell(r.title)} | ${RISK_LEVEL_LABEL[r.level]} | ${escCell(r.owner || '[THIẾU CHỦ SỞ HỮU]')} | ${escCell(r.mitigation || '[THIẾU]')} |`,
    );
  });
  lines.push('');

  // Lịch sử phiên bản
  lines.push('## Lịch sử phiên bản & chỉnh sửa', '');
  lines.push('| Phiên bản | Thời gian | Người thực hiện | Nội dung thay đổi |');
  lines.push('|---|---|---|---|');
  plan.history.forEach((h) => {
    lines.push(`| ${escCell(h.version)} | ${escCell(h.timestamp)} | ${escCell(h.actor)} | ${escCell(h.note)} |`);
  });
  lines.push('', '---', `Xuất từ Lab L19 – EduStrategy (SP7). ${label}.`, '');

  return lines.join('\n');
}

/** Khôi phục trạng thái từ localStorage có kiểm tra cấu trúc cơ bản. */
export function restoreStrategyPlan(raw: unknown): StrategyPlan | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const o = raw as Record<string, unknown>;
  if (
    typeof o.schoolName !== 'string' ||
    (o.period !== '2026–2030' && o.period !== '2026–2031') ||
    typeof o.version !== 'string' ||
    !Array.isArray(o.objectives) ||
    !Array.isArray(o.tasks) ||
    !Array.isArray(o.budgetItems) ||
    !Array.isArray(o.risks) ||
    !Array.isArray(o.history)
  ) {
    return null;
  }
  const swot = o.swot as Record<string, unknown> | undefined;
  if (
    !swot ||
    !Array.isArray(swot.strengths) ||
    !Array.isArray(swot.weaknesses) ||
    !Array.isArray(swot.opportunities) ||
    !Array.isArray(swot.threats)
  ) {
    return null;
  }
  return cloneStrategyPlan(o as unknown as StrategyPlan);
}
