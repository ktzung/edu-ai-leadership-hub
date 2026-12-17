/**
 * Logic Lab L16 – EduAttendance (D1.03): Điểm danh giáo viên đa cơ sở, lịch ca, nghỉ phép, bảng công.
 *
 * Quy tắc nghiệp vụ bắt buộc (Master Prompt 03 – Mục 8 & Mục 10):
 * - Phân biệt rõ "Chưa điểm danh" và "Vắng đã xác minh"; tách "Có mặt", "Đi muộn", "Về sớm", "Thiếu lượt".
 * - Phút muộn = Math.max(0, checkInMin - shiftStartMin - graceMin).
 * - Ca qua ngày (TC03): khi giờ ra < giờ vào thì cộng 24*60 phút.
 * - Ca thiếu lượt (quên chấm vào hoặc quên chấm ra): hoursWorked = null (chưa tính giờ, KHÔNG phải 0).
 * - Nghỉ nửa ngày (TC04): workUnits = 0.5 công.
 * - Nhập danh sách kiểm tra trùng mã nhân sự (TC01).
 * - Mã QR động kiểm tra hết hạn theo thời gian thực (TC02).
 * - Khóa bảng công (TC06): chặn sửa trực tiếp; chỉ cho phép điều chỉnh có thẩm quyền kèm lý do bắt buộc và audit log bất biến.
 * - Phân quyền cơ sở (TC07): Quản lý cơ sở chỉ xem và thao tác trên cơ sở được giao.
 * - Mẫu số bằng 0 => tỷ lệ là null ("Không áp dụng").
 * - Hệ thống KHÔNG tự động khấu trừ lương.
 */

export type CampusId = 'CS1' | 'CS2' | 'CS3' | 'CS4';

export type AttendanceRole = 'HIEU_TRUONG' | 'QUAN_LY_CO_SO' | 'NHAN_SU' | 'GIAO_VIEN';

export type ShiftCode = 'CA_SANG' | 'CA_CHIEU' | 'CA_DOI' | 'CA_QUA_NGAY';

export type LeaveType = 'NONE' | 'HALF_DAY' | 'FULL_DAY';

export type AttendanceStatus =
  | 'CO_MAT'
  | 'DI_MUON'
  | 'VE_SOM'
  | 'THIEU_LUOT'
  | 'VANG_DA_XAC_MINH'
  | 'CHUA_DIEM_DANH';

export interface Campus {
  id: CampusId;
  name: string;
  address: string;
}

export interface ShiftDefinition {
  code: ShiftCode;
  name: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  graceMinutes: number;
  workUnits: number;
  isOvernight: boolean;
}

export interface StaffMember {
  staffCode: string;
  fullName: string;
  position: string;
  campusId: CampusId;
  previousCampusId?: CampusId;
  transferNote?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  staffCode: string;
  fullName: string;
  position: string;
  campusId: CampusId;
  shiftCode: ShiftCode;
  checkIn: string | null; // HH:mm or null
  checkOut: string | null; // HH:mm or null
  leaveType: LeaveType;
  verifiedAbsence: boolean;
  note: string;
  transferNote?: string;
  // Computed fields
  status: AttendanceStatus;
  lateMinutes: number;
  earlyLeaveMinutes: number;
  hoursWorked: number | null; // null = chưa tính giờ (NOT 0)
  workUnits: number;
}

export interface AuditLogEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly recordId: string;
  readonly staffCode: string;
  readonly campusId: CampusId;
  readonly actorName: string;
  readonly actorRole: AttendanceRole;
  readonly reason: string;
  readonly isPeriodLocked: boolean;
  readonly before: Readonly<{
    checkIn: string | null;
    checkOut: string | null;
    leaveType: LeaveType;
    verifiedAbsence: boolean;
    status: AttendanceStatus;
    hoursWorked: number | null;
    workUnits: number;
  }>;
  readonly after: Readonly<{
    checkIn: string | null;
    checkOut: string | null;
    leaveType: LeaveType;
    verifiedAbsence: boolean;
    status: AttendanceStatus;
    hoursWorked: number | null;
    workUnits: number;
  }>;
}

export interface AttendanceActor {
  name: string;
  role: AttendanceRole;
  campusId?: CampusId;
  staffCode?: string;
}

export interface AttendancePatch {
  checkIn?: string | null;
  checkOut?: string | null;
  leaveType?: LeaveType;
  verifiedAbsence?: boolean;
  shiftCode?: ShiftCode;
  note?: string;
  /** True khi người dùng cố sửa trực tiếp trên bảng thay vì quy trình điều chỉnh có log */
  isDirectEdit?: boolean;
}

export type AdjustResult =
  | {
      ok: true;
      record: AttendanceRecord;
      auditEntry: AuditLogEntry;
      message: string;
    }
  | {
      ok: false;
      code:
        | 'PERIOD_LOCKED_DIRECT_EDIT'
        | 'FORBIDDEN_ROLE'
        | 'CROSS_CAMPUS_DENIED'
        | 'REASON_REQUIRED'
        | 'INVALID_TIME';
      message: string;
    };

export interface StaffImportRow {
  rowNumber?: number;
  staffCode: string;
  fullName: string;
  campusId: string;
  position?: string;
  shiftCode?: string;
}

export interface ImportValidationError {
  rowNumber: number;
  column: 'staffCode' | 'fullName' | 'campusId' | 'shiftCode';
  message: string;
}

export interface StaffImportResult {
  valid: boolean;
  errors: ImportValidationError[];
  duplicateCodes: string[];
  validRows: StaffImportRow[];
}

export interface DynamicQrToken {
  tokenId: string;
  campusId: CampusId;
  issuedAtMs: number;
  expiresAtMs: number;
  signature: string;
}

export interface QrVerifyResult {
  valid: boolean;
  code: 'OK' | 'EXPIRED' | 'NOT_YET_VALID' | 'INVALID_SIGNATURE' | 'CAMPUS_MISMATCH';
  remainingSeconds: number;
  message: string;
}

export interface AttendanceKpi {
  totalScheduled: number;
  coMat: number;
  diMuon: number;
  veSom: number;
  thieuLuot: number;
  vangDaXacMinh: number;
  chuaDiemDanh: number;
  presentTotal: number;
  halfDayLeaveCount: number;
  totalHoursWorked: number;
  countedHoursShifts: number;
  totalWorkUnits: number;
  /** Tỷ lệ có mặt (presentTotal / totalScheduled). null khi mẫu số = 0. */
  attendanceRate: number | null;
  /** Tỷ lệ đúng giờ (coMat / presentTotal). null khi mẫu số = 0. */
  onTimeRate: number | null;
  autoSalaryDeduction: false;
  salaryDeductionNotice: string;
}

export interface AttendanceLabState {
  periodLabel: string;
  date: string;
  schoolName: string;
  isPeriodLocked: boolean;
  records: AttendanceRecord[];
  auditLogs: AuditLogEntry[];
}

export interface ExportMeta {
  schoolName?: string;
  campusLabel?: string;
  periodLabel?: string;
  preparedBy?: string;
  approvedBy?: string;
}

export const ROLE_LABELS: Record<AttendanceRole, string> = {
  HIEU_TRUONG: 'Hiệu trưởng',
  QUAN_LY_CO_SO: 'Quản lý cơ sở',
  NHAN_SU: 'Nhân sự',
  GIAO_VIEN: 'Giáo viên',
};

export const STATUS_LABELS: Record<AttendanceStatus, string> = {
  CO_MAT: 'Có mặt',
  DI_MUON: 'Đi muộn',
  VE_SOM: 'Về sớm',
  THIEU_LUOT: 'Thiếu lượt',
  VANG_DA_XAC_MINH: 'Vắng đã xác minh',
  CHUA_DIEM_DANH: 'Chưa điểm danh',
};

export const LEAVE_LABELS: Record<LeaveType, string> = {
  NONE: 'Không',
  HALF_DAY: 'Nghỉ nửa ngày (0,5 công)',
  FULL_DAY: 'Nghỉ cả ngày',
};

export const SALARY_POLICY_NOTICE =
  'Bảng công chỉ phục vụ tổng hợp và đối soát; hệ thống KHÔNG tự động khấu trừ lương.';

export const DEMO_CAMPUSES: readonly Campus[] = [
  { id: 'CS1', name: 'CS1 – Điểm trường Trung tâm (DEMO)', address: 'Khu vực A (giả lập)' },
  { id: 'CS2', name: 'CS2 – Điểm trường Phía Bắc (DEMO)', address: 'Khu vực B (giả lập)' },
  { id: 'CS3', name: 'CS3 – Điểm trường Phía Nam (DEMO)', address: 'Khu vực C (giả lập)' },
  { id: 'CS4', name: 'CS4 – Điểm trường Mở rộng (DEMO)', address: 'Khu vực D (giả lập)' },
];

export const SHIFTS: Record<ShiftCode, ShiftDefinition> = {
  CA_SANG: {
    code: 'CA_SANG',
    name: 'Ca sáng (07:00–11:30)',
    startTime: '07:00',
    endTime: '11:30',
    graceMinutes: 5,
    workUnits: 1,
    isOvernight: false,
  },
  CA_CHIEU: {
    code: 'CA_CHIEU',
    name: 'Ca chiều (13:00–17:30)',
    startTime: '13:00',
    endTime: '17:30',
    graceMinutes: 5,
    workUnits: 1,
    isOvernight: false,
  },
  CA_DOI: {
    code: 'CA_DOI',
    name: 'Ca đôi (07:00–17:30)',
    startTime: '07:00',
    endTime: '17:30',
    graceMinutes: 5,
    workUnits: 2,
    isOvernight: false,
  },
  CA_QUA_NGAY: {
    code: 'CA_QUA_NGAY',
    name: 'Ca qua ngày – Bảo vệ (22:00–06:00)',
    startTime: '22:00',
    endTime: '06:00',
    graceMinutes: 5,
    workUnits: 1,
    isOvernight: true,
  },
};

const MINUTES_PER_DAY = 24 * 60;

/** Chuyển chuỗi HH:mm thành số phút từ 00:00. Trả về null nếu không hợp lệ. */
export function parseTimeToMinutes(hhmm: string | null | undefined): number | null {
  if (!hhmm || typeof hhmm !== 'string') return null;
  const trimmed = hhmm.trim();
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(trimmed);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** Định dạng số phút thành chuỗi HH:mm. */
export function formatMinutesToTime(minutes: number): string {
  const normalized = ((Math.round(minutes) % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Công thức tính số phút đi muộn bắt buộc:
 * phút muộn = Math.max(0, checkInMin - shiftStartMin - graceMin).
 */
export function calculateLateMinutes(
  checkInMin: number,
  shiftStartMin: number,
  graceMin: number,
): number {
  return Math.max(0, checkInMin - shiftStartMin - graceMin);
}

/**
 * Tính số giờ làm việc thực tế.
 * - Thiếu lượt (checkInMin hoặc checkOutMin là null) => trả về null (chưa tính giờ, KHÔNG phải 0).
 * - Ca qua ngày (TC03): khi checkOutMin < checkInMin thì cộng 24 * 60 phút.
 */
export function calculateWorkedHours(
  checkInMin: number | null,
  checkOutMin: number | null,
): number | null {
  if (checkInMin === null || checkOutMin === null) return null;
  const effectiveOut = checkOutMin < checkInMin ? checkOutMin + MINUTES_PER_DAY : checkOutMin;
  const diffMin = effectiveOut - checkInMin;
  return Math.round((diffMin / 60) * 100) / 100;
}

/** Tính lại toàn bộ trường dẫn xuất (status, lateMinutes, earlyLeaveMinutes, hoursWorked, workUnits) cho một bản ghi điểm danh. */
export function evaluateAttendanceRecord(
  input: Omit<AttendanceRecord, 'status' | 'lateMinutes' | 'earlyLeaveMinutes' | 'hoursWorked' | 'workUnits'>,
): AttendanceRecord {
  const shift = SHIFTS[input.shiftCode];
  const shiftStartMin = parseTimeToMinutes(shift.startTime)!;
  const rawShiftEndMin = parseTimeToMinutes(shift.endTime)!;
  const effectiveShiftEndMin =
    shift.isOvernight || rawShiftEndMin < shiftStartMin
      ? rawShiftEndMin + MINUTES_PER_DAY
      : rawShiftEndMin;

  // Vắng đã xác minh hoặc nghỉ cả ngày
  if (input.verifiedAbsence || input.leaveType === 'FULL_DAY') {
    return {
      ...input,
      verifiedAbsence: true,
      status: 'VANG_DA_XAC_MINH',
      lateMinutes: 0,
      earlyLeaveMinutes: 0,
      hoursWorked: null,
      workUnits: 0,
    };
  }

  const inMin = parseTimeToMinutes(input.checkIn);
  const outMin = parseTimeToMinutes(input.checkOut);

  // Chưa điểm danh (chưa có lượt vào lẫn lượt ra)
  if (inMin === null && outMin === null) {
    return {
      ...input,
      status: 'CHUA_DIEM_DANH',
      lateMinutes: 0,
      earlyLeaveMinutes: 0,
      hoursWorked: null,
      workUnits: input.leaveType === 'HALF_DAY' ? 0.5 : 0,
    };
  }

  // Tính phút muộn nếu có giờ vào (xử lý qua ngày nếu vào sau 00:00 cho ca đêm)
  const effectiveInMin =
    inMin !== null && shift.isOvernight && inMin < shiftStartMin - 120
      ? inMin + MINUTES_PER_DAY
      : inMin;

  const lateMinutes =
    effectiveInMin !== null
      ? calculateLateMinutes(effectiveInMin, shiftStartMin, shift.graceMinutes)
      : 0;

  // Thiếu lượt (quên chấm vào hoặc quên chấm ra) => chưa tính giờ (null), KHÔNG phải 0
  if (inMin === null || outMin === null) {
    return {
      ...input,
      status: 'THIEU_LUOT',
      lateMinutes,
      earlyLeaveMinutes: 0,
      hoursWorked: null,
      workUnits: 0,
    };
  }

  const hoursWorked = calculateWorkedHours(inMin, outMin);
  const effectiveOutMin = outMin < inMin ? outMin + MINUTES_PER_DAY : outMin;

  // Nghỉ nửa ngày (TC04): chỉ tính 0.5 công và không phạt về sớm theo giờ kết thúc ca đầy đủ
  const isHalfDay = input.leaveType === 'HALF_DAY';
  const earlyLeaveMinutes = isHalfDay ? 0 : Math.max(0, effectiveShiftEndMin - effectiveOutMin);

  let status: AttendanceStatus = 'CO_MAT';
  if (lateMinutes > 0) status = 'DI_MUON';
  else if (earlyLeaveMinutes > 0) status = 'VE_SOM';

  const workUnits = isHalfDay ? 0.5 : shift.workUnits;

  return {
    ...input,
    status,
    lateMinutes,
    earlyLeaveMinutes,
    hoursWorked,
    workUnits,
  };
}

/**
 * TC01: Kiểm tra dữ liệu nhập danh sách nhân sự (preview và báo lỗi theo dòng/cột, phát hiện trùng mã).
 */
export function validateStaffImport(
  rows: StaffImportRow[],
  existingCodes: readonly string[] = [],
): StaffImportResult {
  const errors: ImportValidationError[] = [];
  const validRows: StaffImportRow[] = [];
  const existingSet = new Set(existingCodes.map((c) => c.trim().toUpperCase()));
  const seenInFile = new Map<string, number>();
  const duplicateSet = new Set<string>();
  const validCampusIds = new Set<string>(DEMO_CAMPUSES.map((c) => c.id));
  const validShiftCodes = new Set<string>(Object.keys(SHIFTS));

  rows.forEach((row, idx) => {
    const rowNumber = row.rowNumber ?? idx + 1;
    const code = (row.staffCode ?? '').trim().toUpperCase();
    const fullName = (row.fullName ?? '').trim();
    const campusId = (row.campusId ?? '').trim().toUpperCase();
    const shiftCode = row.shiftCode ? row.shiftCode.trim().toUpperCase() : undefined;
    let rowHasError = false;

    if (!code) {
      errors.push({ rowNumber, column: 'staffCode', message: `Dòng ${rowNumber}: Thiếu mã nhân sự.` });
      rowHasError = true;
    } else {
      if (existingSet.has(code)) {
        duplicateSet.add(code);
        errors.push({
          rowNumber,
          column: 'staffCode',
          message: `Dòng ${rowNumber}: Mã nhân sự "${code}" đã tồn tại trong hệ thống (trùng mã).`,
        });
        rowHasError = true;
      } else if (seenInFile.has(code)) {
        duplicateSet.add(code);
        errors.push({
          rowNumber,
          column: 'staffCode',
          message: `Dòng ${rowNumber}: Mã nhân sự "${code}" bị trùng với dòng ${seenInFile.get(code)}.`,
        });
        rowHasError = true;
      } else {
        seenInFile.set(code, rowNumber);
      }
    }

    if (!fullName) {
      errors.push({ rowNumber, column: 'fullName', message: `Dòng ${rowNumber}: Thiếu họ và tên.` });
      rowHasError = true;
    }

    if (!campusId || !validCampusIds.has(campusId)) {
      errors.push({
        rowNumber,
        column: 'campusId',
        message: `Dòng ${rowNumber}: Cơ sở "${row.campusId ?? ''}" không thuộc danh mục (CS1–CS4).`,
      });
      rowHasError = true;
    }

    if (shiftCode && !validShiftCodes.has(shiftCode)) {
      errors.push({
        rowNumber,
        column: 'shiftCode',
        message: `Dòng ${rowNumber}: Mã ca "${row.shiftCode}" không hợp lệ.`,
      });
      rowHasError = true;
    }

    if (!rowHasError) {
      validRows.push({
        rowNumber,
        staffCode: code,
        fullName,
        campusId,
        position: row.position?.trim() || 'Giáo viên',
        shiftCode: shiftCode || 'CA_SANG',
      });
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    duplicateCodes: [...duplicateSet],
    validRows,
  };
}

function signQrPayload(tokenId: string, campusId: CampusId, issuedAtMs: number, expiresAtMs: number): string {
  const raw = `${tokenId}|${campusId}|${issuedAtMs}|${expiresAtMs}|EDU_ATTENDANCE_DEMO`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `SIG-${(hash >>> 0).toString(16).padStart(8, '0').toUpperCase()}`;
}

/** Tạo mã QR động có thời hạn (mặc định 60 giây) cho một cơ sở. */
export function createDynamicQrToken(
  campusId: CampusId,
  nowMs: number,
  ttlSeconds = 60,
): DynamicQrToken {
  const expiresAtMs = nowMs + ttlSeconds * 1000;
  const tokenId = `QR-${campusId}-${Math.floor(nowMs / 1000)}`;
  const signature = signQrPayload(tokenId, campusId, nowMs, expiresAtMs);
  return { tokenId, campusId, issuedAtMs: nowMs, expiresAtMs, signature };
}

/**
 * TC02: Xác thực mã QR động. Từ chối ngay nếu chữ ký không hợp lệ, chưa tới hiệu lực hoặc đã hết hạn.
 */
export function verifyDynamicQr(
  token: DynamicQrToken,
  nowMs: number,
  expectedCampusId?: CampusId,
): QrVerifyResult {
  const expectedSig = signQrPayload(token.tokenId, token.campusId, token.issuedAtMs, token.expiresAtMs);
  if (token.signature !== expectedSig) {
    return {
      valid: false,
      code: 'INVALID_SIGNATURE',
      remainingSeconds: 0,
      message: 'Mã QR không hợp lệ hoặc đã bị chỉnh sửa chữ ký.',
    };
  }
  if (expectedCampusId && token.campusId !== expectedCampusId) {
    return {
      valid: false,
      code: 'CAMPUS_MISMATCH',
      remainingSeconds: 0,
      message: `Mã QR thuộc ${token.campusId}, không khớp với cơ sở ${expectedCampusId}.`,
    };
  }
  if (nowMs < token.issuedAtMs) {
    return {
      valid: false,
      code: 'NOT_YET_VALID',
      remainingSeconds: 0,
      message: 'Mã QR chưa đến thời điểm hiệu lực.',
    };
  }
  if (nowMs > token.expiresAtMs) {
    const expiredAgo = Math.max(1, Math.ceil((nowMs - token.expiresAtMs) / 1000));
    return {
      valid: false,
      code: 'EXPIRED',
      remainingSeconds: 0,
      message: `Mã QR đã hết hạn ${expiredAgo} giây trước. Vui lòng quét mã QR động mới.`,
    };
  }
  const remainingSeconds = Math.max(0, Math.ceil((token.expiresAtMs - nowMs) / 1000));
  return {
    valid: true,
    code: 'OK',
    remainingSeconds,
    message: `Mã QR hợp lệ cho ${token.campusId} (còn ${remainingSeconds} giây).`,
  };
}

/**
 * TC07: Lọc danh sách điểm danh theo phân quyền vai trò và cơ sở.
 * - Quản lý cơ sở chỉ thấy đúng cơ sở được giao (nếu không có cơ sở hợp lệ => trả mảng rỗng, deny mặc định).
 * - Giáo viên chỉ thấy phạm vi cơ sở được giao (và nếu có actorStaffCode thì chỉ thấy bản ghi của chính mình).
 * - Hiệu trưởng và Nhân sự thấy toàn bộ các cơ sở.
 */
export function filterByCampusPermission(
  records: readonly AttendanceRecord[],
  role: AttendanceRole,
  allowedCampusId?: CampusId | 'ALL',
  actorStaffCode?: string,
): AttendanceRecord[] {
  if (role === 'HIEU_TRUONG' || role === 'NHAN_SU') {
    if (allowedCampusId && allowedCampusId !== 'ALL') {
      return records.filter((r) => r.campusId === allowedCampusId);
    }
    return [...records];
  }
  if (role === 'QUAN_LY_CO_SO') {
    if (!allowedCampusId || allowedCampusId === 'ALL') return [];
    return records.filter((r) => r.campusId === allowedCampusId);
  }
  // GIAO_VIEN
  if (actorStaffCode) {
    return records.filter((r) => r.staffCode === actorStaffCode);
  }
  if (!allowedCampusId || allowedCampusId === 'ALL') return [];
  return records.filter((r) => r.campusId === allowedCampusId);
}

/** Kiểm tra quyền chỉnh sửa bản ghi theo vai trò, cơ sở (TC07) và trạng thái khóa kỳ (TC06). */
export function canAdjustRecord(
  record: AttendanceRecord,
  actor: AttendanceActor,
  isPeriodLocked: boolean,
  isDirectEdit = false,
): { allowed: boolean; reason?: string } {
  if (actor.role === 'GIAO_VIEN') {
    return { allowed: false, reason: 'Giáo viên không có quyền điều chỉnh bảng công.' };
  }
  if (actor.role === 'QUAN_LY_CO_SO') {
    if (!actor.campusId || actor.campusId !== record.campusId) {
      return {
        allowed: false,
        reason: `Từ chối quyền chéo cơ sở: Quản lý ${actor.campusId ?? 'chưa phân công'} không được sửa dữ liệu của ${record.campusId}.`,
      };
    }
  }
  if (isPeriodLocked) {
    if (isDirectEdit) {
      return {
        allowed: false,
        reason: 'Kỳ công đã khóa: chặn sửa trực tiếp. Chỉ cho phép điều chỉnh có thẩm quyền kèm lý do và nhật ký kiểm toán.',
      };
    }
    if (actor.role !== 'HIEU_TRUONG' && actor.role !== 'NHAN_SU') {
      return {
        allowed: false,
        reason: 'Kỳ công đã khóa: chỉ Hiệu trưởng hoặc Nhân sự mới có quyền thực hiện điều chỉnh có nhật ký.',
      };
    }
  }
  return { allowed: true };
}

/**
 * TC06 + TC07: Điều chỉnh bản ghi điểm danh.
 * - Khi kỳ đã khóa: chặn sửa trực tiếp (`isDirectEdit: true`), chỉ cho phép Hiệu trưởng/Nhân sự điều chỉnh kèm lý do bắt buộc.
 * - Mọi lần điều chỉnh hợp lệ đều trả về bản ghi mới (không đột biến đầu vào) và 1 mục AuditLogEntry bất biến (Object.freeze).
 */
export function adjustAttendance(
  record: AttendanceRecord,
  patch: AttendancePatch,
  actor: AttendanceActor,
  reason: string,
  isPeriodLocked: boolean,
  timestampIso = new Date().toISOString(),
): AdjustResult {
  if (actor.role === 'GIAO_VIEN') {
    return {
      ok: false,
      code: 'FORBIDDEN_ROLE',
      message: 'Giáo viên không có quyền điều chỉnh bản ghi điểm danh của nhân sự.',
    };
  }

  if (actor.role === 'QUAN_LY_CO_SO' && actor.campusId !== record.campusId) {
    return {
      ok: false,
      code: 'CROSS_CAMPUS_DENIED',
      message: `Từ chối thao tác chéo cơ sở: tài khoản quản lý ${actor.campusId ?? 'không xác định'} không được sửa bản ghi thuộc ${record.campusId}.`,
    };
  }

  if (isPeriodLocked) {
    if (patch.isDirectEdit) {
      return {
        ok: false,
        code: 'PERIOD_LOCKED_DIRECT_EDIT',
        message: 'Bảng công đã khóa kỳ: chặn sửa trực tiếp. Hãy dùng luồng Điều chỉnh có thẩm quyền và ghi rõ lý do.',
      };
    }
    if (actor.role !== 'HIEU_TRUONG' && actor.role !== 'NHAN_SU') {
      return {
        ok: false,
        code: 'FORBIDDEN_ROLE',
        message: 'Bảng công đã khóa kỳ: chỉ Hiệu trưởng hoặc Nhân sự được phép điều chỉnh có nhật ký.',
      };
    }
  }

  const trimmedReason = (reason ?? '').trim();
  if (!trimmedReason || trimmedReason.length < 5) {
    return {
      ok: false,
      code: 'REASON_REQUIRED',
      message: 'Bắt buộc nhập lý do điều chỉnh (tối thiểu 5 ký tự) để lưu nhật ký kiểm toán.',
    };
  }

  const nextCheckIn = patch.checkIn !== undefined ? patch.checkIn : record.checkIn;
  const nextCheckOut = patch.checkOut !== undefined ? patch.checkOut : record.checkOut;

  if (nextCheckIn !== null && nextCheckIn !== '' && parseTimeToMinutes(nextCheckIn) === null) {
    return {
      ok: false,
      code: 'INVALID_TIME',
      message: `Giờ vào "${nextCheckIn}" không đúng định dạng HH:mm.`,
    };
  }
  if (nextCheckOut !== null && nextCheckOut !== '' && parseTimeToMinutes(nextCheckOut) === null) {
    return {
      ok: false,
      code: 'INVALID_TIME',
      message: `Giờ ra "${nextCheckOut}" không đúng định dạng HH:mm.`,
    };
  }

  const updated = evaluateAttendanceRecord({
    id: record.id,
    date: record.date,
    staffCode: record.staffCode,
    fullName: record.fullName,
    position: record.position,
    campusId: record.campusId,
    shiftCode: patch.shiftCode ?? record.shiftCode,
    checkIn: nextCheckIn === '' ? null : nextCheckIn,
    checkOut: nextCheckOut === '' ? null : nextCheckOut,
    leaveType: patch.leaveType ?? record.leaveType,
    verifiedAbsence: patch.verifiedAbsence ?? record.verifiedAbsence,
    note: patch.note !== undefined ? patch.note : record.note,
    transferNote: record.transferNote,
  });

  const auditEntry: AuditLogEntry = Object.freeze({
    id: `AUD-${record.staffCode}-${timestampIso.replace(/[^0-9]/g, '').slice(-8)}`,
    timestamp: timestampIso,
    recordId: record.id,
    staffCode: record.staffCode,
    campusId: record.campusId,
    actorName: actor.name,
    actorRole: actor.role,
    reason: trimmedReason,
    isPeriodLocked,
    before: Object.freeze({
      checkIn: record.checkIn,
      checkOut: record.checkOut,
      leaveType: record.leaveType,
      verifiedAbsence: record.verifiedAbsence,
      status: record.status,
      hoursWorked: record.hoursWorked,
      workUnits: record.workUnits,
    }),
    after: Object.freeze({
      checkIn: updated.checkIn,
      checkOut: updated.checkOut,
      leaveType: updated.leaveType,
      verifiedAbsence: updated.verifiedAbsence,
      status: updated.status,
      hoursWorked: updated.hoursWorked,
      workUnits: updated.workUnits,
    }),
  });

  return {
    ok: true,
    record: updated,
    auditEntry,
    message: isPeriodLocked
      ? `Đã ghi nhận điều chỉnh sau khóa kỳ cho ${record.staffCode} và lưu nhật ký bất biến.`
      : `Đã điều chỉnh bản ghi ${record.staffCode} và lưu nhật ký.`,
  };
}

/**
 * Tổng hợp KPI điểm danh từ dữ liệu thực tế (không hard-code).
 * - Tách riêng 6 trạng thái: Có mặt, Đi muộn, Về sớm, Thiếu lượt, Vắng đã xác minh, Chưa điểm danh.
 * - Khi mẫu số bằng 0, tỷ lệ là null ("Không áp dụng").
 * - Ghi rõ chính sách không tự khấu trừ lương.
 */
export function computeAttendanceKpi(records: readonly AttendanceRecord[]): AttendanceKpi {
  let coMat = 0;
  let diMuon = 0;
  let veSom = 0;
  let thieuLuot = 0;
  let vangDaXacMinh = 0;
  let chuaDiemDanh = 0;
  let halfDayLeaveCount = 0;
  let totalHoursWorked = 0;
  let countedHoursShifts = 0;
  let totalWorkUnits = 0;

  for (const r of records) {
    if (r.status === 'CO_MAT') coMat += 1;
    else if (r.status === 'DI_MUON') diMuon += 1;
    else if (r.status === 'VE_SOM') veSom += 1;
    else if (r.status === 'THIEU_LUOT') thieuLuot += 1;
    else if (r.status === 'VANG_DA_XAC_MINH') vangDaXacMinh += 1;
    else chuaDiemDanh += 1;

    if (r.leaveType === 'HALF_DAY') halfDayLeaveCount += 1;
    if (r.hoursWorked !== null) {
      totalHoursWorked += r.hoursWorked;
      countedHoursShifts += 1;
    }
    totalWorkUnits += r.workUnits;
  }

  const totalScheduled = records.length;
  const presentTotal = coMat + diMuon + veSom;

  return {
    totalScheduled,
    coMat,
    diMuon,
    veSom,
    thieuLuot,
    vangDaXacMinh,
    chuaDiemDanh,
    presentTotal,
    halfDayLeaveCount,
    totalHoursWorked: Math.round(totalHoursWorked * 100) / 100,
    countedHoursShifts,
    totalWorkUnits: Math.round(totalWorkUnits * 100) / 100,
    attendanceRate: totalScheduled > 0 ? presentTotal / totalScheduled : null,
    onTimeRate: presentTotal > 0 ? coMat / presentTotal : null,
    autoSalaryDeduction: false,
    salaryDeductionNotice: SALARY_POLICY_NOTICE,
  };
}

/** Định dạng tỷ lệ phần trăm. Khi mẫu số = 0 (rate === null) trả về "Không áp dụng". */
export function formatRate(rate: number | null): string {
  if (rate === null) return 'Không áp dụng';
  return `${(Math.round(rate * 1000) / 10).toLocaleString('vi-VN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;
}

function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

/** Xuất bảng công CSV (UTF-8, SP6). Ca thiếu lượt ghi rõ "Chưa tính giờ" thay vì 0. */
export function exportTimesheetCsv(records: readonly AttendanceRecord[], meta: ExportMeta = {}): string {
  const lines: string[] = [];
  if (meta.schoolName || meta.periodLabel) {
    lines.push(
      `# ${meta.schoolName ?? 'Trường Mầm non Minh Họa (DEMO)'} | Kỳ: ${meta.periodLabel ?? 'Tháng 10/2026 (DEMO)'} | Cơ sở: ${meta.campusLabel ?? 'Tất cả cơ sở'}`,
    );
    lines.push(`# Lưu ý: ${SALARY_POLICY_NOTICE}`);
  }
  const header = [
    'ngay',
    'ma_nhan_su',
    'ho_ten',
    'chuc_danh',
    'co_so',
    'ca_lam_viec',
    'gio_vao',
    'gio_ra',
    'phut_muon',
    'phut_ve_som',
    'so_gio_lam',
    'so_cong',
    'trang_thai',
    'nghi_phep',
    'ghi_chu',
  ].join(',');
  lines.push(header);

  for (const r of records) {
    const row = [
      r.date,
      r.staffCode,
      r.fullName,
      r.position,
      r.campusId,
      SHIFTS[r.shiftCode].name,
      r.checkIn ?? '',
      r.checkOut ?? '',
      String(r.lateMinutes),
      String(r.earlyLeaveMinutes),
      r.hoursWorked === null ? 'Chưa tính giờ' : String(r.hoursWorked),
      String(r.workUnits),
      STATUS_LABELS[r.status],
      LEAVE_LABELS[r.leaveType],
      [r.transferNote, r.note].filter(Boolean).join('; '),
    ];
    lines.push(row.map(csvCell).join(','));
  }
  return lines.join('\n') + '\n';
}

/** Xuất báo cáo Markdown đối soát bảng công (SP6). */
export function exportAttendanceMarkdown(
  records: readonly AttendanceRecord[],
  kpi: AttendanceKpi,
  meta: ExportMeta = {},
): string {
  const school = meta.schoolName ?? 'Trường Mầm non Minh Họa (DEMO)';
  const campus = meta.campusLabel ?? 'Tất cả 4 cơ sở (CS1–CS4)';
  const period = meta.periodLabel ?? 'Ngày 15/10/2026 – Kỳ tháng 10/2026 (DEMO)';
  const preparedBy = meta.preparedBy ?? 'Bộ phận Nhân sự (DEMO)';
  const approvedBy = meta.approvedBy ?? 'Hiệu trưởng (chưa ký duyệt)';

  const lines: string[] = [
    `# BÁO CÁO ĐIỂM DANH & TỔNG HỢP BẢNG CÔNG (SP6 – DỰ THẢO)`,
    ``,
    `- **Đơn vị:** ${school}`,
    `- **Phạm vi cơ sở:** ${campus}`,
    `- **Kỳ báo cáo:** ${period}`,
    `- **Nguồn dữ liệu:** Dữ liệu mẫu DEMO nội bộ (tách biệt dữ liệu thật)`,
    `- **Người lập:** ${preparedBy} | **Người duyệt:** ${approvedBy}`,
    ``,
    `> **Chính sách bắt buộc:** ${kpi.salaryDeductionNotice}`,
    ``,
    `## 1. Chỉ số KPI tổng hợp`,
    ``,
    `| Chỉ số | Giá trị | Mẫu số / Định nghĩa |`,
    `| --- | ---: | --- |`,
    `| Tổng ca theo lịch | ${kpi.totalScheduled} | Tổng bản ghi trong phạm vi lọc |`,
    `| Có mặt đúng giờ | ${kpi.coMat} | Vào không vượt dung sai, không về sớm |`,
    `| Đi muộn | ${kpi.diMuon} | Phút muộn = max(0, giờ vào − giờ bắt đầu − dung sai) > 0 |`,
    `| Về sớm | ${kpi.veSom} | Ra trước giờ kết thúc ca (trừ ca nghỉ nửa ngày) |`,
    `| Thiếu lượt (chưa tính giờ) | ${kpi.thieuLuot} | Thiếu giờ vào hoặc giờ ra; số giờ = null (không phải 0) |`,
    `| Vắng đã xác minh | ${kpi.vangDaXacMinh} | Nghỉ phép cả ngày / vắng đã xác nhận |`,
    `| Chưa điểm danh | ${kpi.chuaDiemDanh} | Chưa phát sinh lượt chấm, không gộp vào vắng đã xác minh |`,
    `| Tỷ lệ có mặt | ${formatRate(kpi.attendanceRate)} | ${kpi.presentTotal}/${kpi.totalScheduled} ca theo lịch |`,
    `| Tỷ lệ đúng giờ | ${formatRate(kpi.onTimeRate)} | ${kpi.coMat}/${kpi.presentTotal} ca có mặt |`,
    `| Tổng giờ làm đã tính | ${kpi.totalHoursWorked} giờ | Tính trên ${kpi.countedHoursShifts} ca đủ lượt vào/ra |`,
    `| Tổng số công quy đổi | ${kpi.totalWorkUnits} công | Bao gồm ${kpi.halfDayLeaveCount} ca nghỉ nửa ngày (0,5 công) |`,
    ``,
    `## 2. Chi tiết bảng công`,
    ``,
    `| Mã NS | Họ tên | Cơ sở | Ca | Vào | Ra | Muộn (p) | Giờ làm | Công | Trạng thái |`,
    `| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | --- |`,
  ];

  if (records.length === 0) {
    lines.push(`| — | Không có bản ghi trong phạm vi lọc | — | — | — | — | 0 | — | 0 | — |`);
  } else {
    for (const r of records) {
      lines.push(
        `| ${r.staffCode} | ${r.fullName} | ${r.campusId} | ${r.shiftCode} | ${r.checkIn ?? '—'} | ${r.checkOut ?? '—'} | ${r.lateMinutes} | ${r.hoursWorked === null ? 'Chưa tính giờ' : r.hoursWorked} | ${r.workUnits} | ${STATUS_LABELS[r.status]} |`,
      );
    }
  }

  lines.push(
    ``,
    `---`,
    `Người lập biểu: ____________________  |  Hiệu trưởng duyệt: ____________________`,
  );

  return lines.join('\n');
}

/**
 * Tạo bộ dữ liệu DEMO tái lập được gồm 4 cơ sở (CS1–CS4), 16 nhân sự giả định (NV_DEMO_01..NV_DEMO_16),
 * bao phủ đầy đủ kịch bản: ca sáng, ca chiều, ca đôi, ca qua ngày (22:00–06:00), chuyển cơ sở,
 * quên chấm ra, nghỉ nửa ngày (0.5 công), đi muộn, về sớm, vắng đã xác minh và chưa điểm danh.
 */
export function createDemoAttendanceState(): AttendanceLabState {
  const date = '2026-10-15';
  const seedInputs: Array<
    Omit<AttendanceRecord, 'status' | 'lateMinutes' | 'earlyLeaveMinutes' | 'hoursWorked' | 'workUnits'>
  > = [
    // CS1 (4 nhân sự)
    {
      id: 'ATT-01',
      date,
      staffCode: 'NV_DEMO_01',
      fullName: 'Nguyễn Minh An (DEMO)',
      position: 'Giáo viên lớp Lá',
      campusId: 'CS1',
      shiftCode: 'CA_SANG',
      checkIn: '06:55',
      checkOut: '11:32',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Đúng giờ',
    },
    {
      id: 'ATT-02',
      date,
      staffCode: 'NV_DEMO_02',
      fullName: 'Trần Thu Bình (DEMO)',
      position: 'Giáo viên lớp Chồi',
      campusId: 'CS1',
      shiftCode: 'CA_DOI',
      checkIn: '07:02',
      checkOut: '17:35',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Ca đôi 2 buổi',
    },
    {
      id: 'ATT-03',
      date,
      staffCode: 'NV_DEMO_03',
      fullName: 'Lê Hoàng Cường (DEMO)',
      position: 'Bảo vệ cơ sở 1',
      campusId: 'CS1',
      shiftCode: 'CA_QUA_NGAY',
      checkIn: '22:00',
      checkOut: '06:00',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Ca trực đêm qua ngày (TC03)',
    },
    {
      id: 'ATT-04',
      date,
      staffCode: 'NV_DEMO_04',
      fullName: 'Phạm Thị Dung (DEMO)',
      position: 'Giáo viên lớp Mầm',
      campusId: 'CS1',
      shiftCode: 'CA_SANG',
      checkIn: '07:20',
      checkOut: '11:30',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Đi muộn 15 phút (đã trừ 5p dung sai)',
    },

    // CS2 (4 nhân sự)
    {
      id: 'ATT-05',
      date,
      staffCode: 'NV_DEMO_05',
      fullName: 'Hoàng Văn Em (DEMO)',
      position: 'Giáo viên tăng cường',
      campusId: 'CS2',
      shiftCode: 'CA_SANG',
      checkIn: '07:00',
      checkOut: '11:30',
      leaveType: 'NONE',
      verifiedAbsence: false,
      transferNote: 'Chuyển từ CS1 sang CS2 từ 01/10/2026',
      note: 'Nhân sự điều chuyển cơ sở',
    },
    {
      id: 'ATT-06',
      date,
      staffCode: 'NV_DEMO_06',
      fullName: 'Vũ Thị Giang (DEMO)',
      position: 'Giáo viên lớp Nhà trẻ',
      campusId: 'CS2',
      shiftCode: 'CA_CHIEU',
      checkIn: '12:58',
      checkOut: null,
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Quên chấm ra – cần xác minh thiếu lượt',
    },
    {
      id: 'ATT-07',
      date,
      staffCode: 'NV_DEMO_07',
      fullName: 'Đặng Quốc Hải (DEMO)',
      position: 'Nhân viên cấp dưỡng',
      campusId: 'CS2',
      shiftCode: 'CA_DOI',
      checkIn: '07:00',
      checkOut: '17:00',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Về sớm 30 phút',
    },
    {
      id: 'ATT-08',
      date,
      staffCode: 'NV_DEMO_08',
      fullName: 'Bùi Thị Hoa (DEMO)',
      position: 'Giáo viên lớp Lá',
      campusId: 'CS2',
      shiftCode: 'CA_DOI',
      checkIn: '07:00',
      checkOut: '11:30',
      leaveType: 'HALF_DAY',
      verifiedAbsence: false,
      note: 'Nghỉ phép nửa ngày buổi chiều (TC04: 0,5 công)',
    },

    // CS3 (4 nhân sự)
    {
      id: 'ATT-09',
      date,
      staffCode: 'NV_DEMO_09',
      fullName: 'Đỗ Minh Khánh (DEMO)',
      position: 'Giáo viên lớp Chồi',
      campusId: 'CS3',
      shiftCode: 'CA_SANG',
      checkIn: null,
      checkOut: null,
      leaveType: 'FULL_DAY',
      verifiedAbsence: true,
      note: 'Nghỉ phép cả ngày đã duyệt',
    },
    {
      id: 'ATT-10',
      date,
      staffCode: 'NV_DEMO_10',
      fullName: 'Ngô Thị Lan (DEMO)',
      position: 'Giáo viên lớp Mầm',
      campusId: 'CS3',
      shiftCode: 'CA_CHIEU',
      checkIn: null,
      checkOut: null,
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Chưa có lượt chấm công (chưa xác minh vắng)',
    },
    {
      id: 'ATT-11',
      date,
      staffCode: 'NV_DEMO_11',
      fullName: 'Dương Tấn Lộc (DEMO)',
      position: 'Bảo vệ cơ sở 3',
      campusId: 'CS3',
      shiftCode: 'CA_QUA_NGAY',
      checkIn: '22:15',
      checkOut: '06:05',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Ca qua ngày – vào muộn 10 phút',
    },
    {
      id: 'ATT-12',
      date,
      staffCode: 'NV_DEMO_12',
      fullName: 'Lý Thị Mai (DEMO)',
      position: 'Giáo viên lớp Lá',
      campusId: 'CS3',
      shiftCode: 'CA_SANG',
      checkIn: '07:03',
      checkOut: '11:35',
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Trong dung sai 5 phút – tính đúng giờ',
    },

    // CS4 (4 nhân sự)
    {
      id: 'ATT-13',
      date,
      staffCode: 'NV_DEMO_13',
      fullName: 'Mai Văn Nam (DEMO)',
      position: 'Giáo viên lớp Chồi',
      campusId: 'CS4',
      shiftCode: 'CA_DOI',
      checkIn: '06:58',
      checkOut: '17:32',
      leaveType: 'NONE',
      verifiedAbsence: false,
      transferNote: 'Chuyển từ CS3 sang CS4 từ 05/10/2026',
      note: 'Ca đôi đúng giờ',
    },
    {
      id: 'ATT-14',
      date,
      staffCode: 'NV_DEMO_14',
      fullName: 'Tạ Thị Oanh (DEMO)',
      position: 'Giáo viên lớp Mầm',
      campusId: 'CS4',
      shiftCode: 'CA_SANG',
      checkIn: '07:00',
      checkOut: null,
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Quên chấm ra – chưa tính giờ',
    },
    {
      id: 'ATT-15',
      date,
      staffCode: 'NV_DEMO_15',
      fullName: 'Trịnh Quốc Phú (DEMO)',
      position: 'Giáo viên năng khiếu',
      campusId: 'CS4',
      shiftCode: 'CA_CHIEU',
      checkIn: '13:00',
      checkOut: '17:30',
      leaveType: 'HALF_DAY',
      verifiedAbsence: false,
      note: 'Nghỉ nửa ngày buổi sáng, làm buổi chiều (0,5 công)',
    },
    {
      id: 'ATT-16',
      date,
      staffCode: 'NV_DEMO_16',
      fullName: 'Cao Thị Quỳnh (DEMO)',
      position: 'Nhân viên y tế',
      campusId: 'CS4',
      shiftCode: 'CA_CHIEU',
      checkIn: null,
      checkOut: null,
      leaveType: 'NONE',
      verifiedAbsence: false,
      note: 'Chưa điểm danh ca chiều',
    },
  ];

  return {
    periodLabel: 'Tháng 10/2026 (DEMO)',
    date,
    schoolName: 'Trường Mầm non Minh Họa Đa Cơ Sở (DEMO)',
    isPeriodLocked: false,
    records: seedInputs.map(evaluateAttendanceRecord),
    auditLogs: [],
  };
}
