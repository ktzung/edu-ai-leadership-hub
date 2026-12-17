import { describe, expect, it } from 'vitest';
import {
  DEMO_CAMPUSES,
  SALARY_POLICY_NOTICE,
  adjustAttendance,
  calculateLateMinutes,
  calculateWorkedHours,
  computeAttendanceKpi,
  createDemoAttendanceState,
  createDynamicQrToken,
  evaluateAttendanceRecord,
  exportAttendanceMarkdown,
  exportTimesheetCsv,
  filterByCampusPermission,
  formatRate,
  parseTimeToMinutes,
  validateStaffImport,
  verifyDynamicQr,
} from '../../src/lib/labs/attendance';

describe('Lab L16 – EduAttendance (D1.03)', () => {
  describe('Reproducible DEMO seed', () => {
    it('creates 4 campuses (CS1..CS4) and 16 fictional staff (NV_DEMO_01..NV_DEMO_16) covering all scenarios', () => {
      const stateA = createDemoAttendanceState();
      const stateB = createDemoAttendanceState();

      expect(DEMO_CAMPUSES.map((c) => c.id)).toEqual(['CS1', 'CS2', 'CS3', 'CS4']);
      expect(stateA.records).toHaveLength(16);
      expect(stateA.records.map((r) => r.staffCode)).toEqual(
        Array.from({ length: 16 }, (_, i) => `NV_DEMO_${String(i + 1).padStart(2, '0')}`),
      );
      expect(stateA).toEqual(stateB);

      // Covers all required shift & edge scenarios
      const shifts = new Set(stateA.records.map((r) => r.shiftCode));
      expect(shifts).toEqual(new Set(['CA_SANG', 'CA_CHIEU', 'CA_DOI', 'CA_QUA_NGAY']));
      expect(stateA.records.some((r) => Boolean(r.transferNote))).toBe(true);
      expect(stateA.records.some((r) => r.status === 'THIEU_LUOT' && r.hoursWorked === null)).toBe(true);
      expect(stateA.records.some((r) => r.leaveType === 'HALF_DAY' && r.workUnits === 0.5)).toBe(true);
      expect(stateA.records.some((r) => r.status === 'VANG_DA_XAC_MINH')).toBe(true);
      expect(stateA.records.some((r) => r.status === 'CHUA_DIEM_DANH')).toBe(true);
    });
  });

  describe('Late minutes formula & Missing punch rule', () => {
    it('computes calculateLateMinutes = Math.max(0, checkInMin - shiftStartMin - graceMin)', () => {
      // Early or within grace period => 0
      expect(calculateLateMinutes(415, 420, 5)).toBe(0);
      expect(calculateLateMinutes(420, 420, 5)).toBe(0);
      expect(calculateLateMinutes(425, 420, 5)).toBe(0);
      // Beyond grace period => exact excess minutes
      expect(calculateLateMinutes(426, 420, 5)).toBe(1);
      expect(calculateLateMinutes(440, 420, 5)).toBe(15);
    });

    it('returns hoursWorked = null (chưa tính giờ, NOT 0) when check-in or check-out is missing', () => {
      expect(calculateWorkedHours(parseTimeToMinutes('07:00'), null)).toBeNull();
      expect(calculateWorkedHours(null, parseTimeToMinutes('11:30'))).toBeNull();
      expect(calculateWorkedHours(null, null)).toBeNull();

      const missingOut = evaluateAttendanceRecord({
        id: 'T-MISS-OUT',
        date: '2026-10-15',
        staffCode: 'NV_DEMO_06',
        fullName: 'Quên chấm ra',
        position: 'Giáo viên',
        campusId: 'CS2',
        shiftCode: 'CA_CHIEU',
        checkIn: '13:00',
        checkOut: null,
        leaveType: 'NONE',
        verifiedAbsence: false,
        note: '',
      });
      expect(missingOut.status).toBe('THIEU_LUOT');
      expect(missingOut.hoursWorked).toBeNull();
      expect(missingOut.hoursWorked).not.toBe(0);
    });
  });

  describe('TC01 – Duplicate staff code import validation', () => {
    it('detects duplicate staff codes both against existing staff and within the same import batch', () => {
      const result = validateStaffImport(
        [
          { rowNumber: 1, staffCode: 'NV_DEMO_01', fullName: 'Trùng hệ thống', campusId: 'CS1', shiftCode: 'CA_SANG' },
          { rowNumber: 2, staffCode: 'NV_DEMO_17', fullName: 'Mới hợp lệ', campusId: 'CS2', shiftCode: 'CA_SANG' },
          { rowNumber: 3, staffCode: 'nv_demo_17', fullName: 'Trùng trong tệp', campusId: 'CS2', shiftCode: 'CA_CHIEU' },
          { rowNumber: 4, staffCode: 'NV_DEMO_18', fullName: 'Sai cơ sở', campusId: 'CS9', shiftCode: 'CA_SANG' },
        ],
        ['NV_DEMO_01', 'NV_DEMO_02'],
      );

      expect(result.valid).toBe(false);
      expect(result.duplicateCodes).toEqual(['NV_DEMO_01', 'NV_DEMO_17']);
      expect(result.validRows).toHaveLength(1);
      expect(result.validRows[0].staffCode).toBe('NV_DEMO_17');
      expect(result.errors.some((e) => e.rowNumber === 1 && e.column === 'staffCode')).toBe(true);
      expect(result.errors.some((e) => e.rowNumber === 3 && e.column === 'staffCode')).toBe(true);
      expect(result.errors.some((e) => e.rowNumber === 4 && e.column === 'campusId')).toBe(true);
    });

    it('accepts clean import rows without duplicates', () => {
      const result = validateStaffImport(
        [{ staffCode: 'NV_DEMO_19', fullName: 'Hợp lệ', campusId: 'CS3', shiftCode: 'CA_CHIEU' }],
        ['NV_DEMO_01'],
      );
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(result.duplicateCodes).toHaveLength(0);
      expect(result.validRows).toHaveLength(1);
    });
  });

  describe('TC02 – Dynamic QR verification', () => {
    it('accepts a valid unexpired QR token and rejects an expired QR token', () => {
      const issuedAt = 1_760_500_000_000;
      const token = createDynamicQrToken('CS1', issuedAt, 60);

      const okRes = verifyDynamicQr(token, issuedAt + 25_000, 'CS1');
      expect(okRes.valid).toBe(true);
      expect(okRes.code).toBe('OK');
      expect(okRes.remainingSeconds).toBe(35);

      const expiredRes = verifyDynamicQr(token, issuedAt + 61_000, 'CS1');
      expect(expiredRes.valid).toBe(false);
      expect(expiredRes.code).toBe('EXPIRED');

      const wrongCampus = verifyDynamicQr(token, issuedAt + 10_000, 'CS2');
      expect(wrongCampus.valid).toBe(false);
      expect(wrongCampus.code).toBe('CAMPUS_MISMATCH');

      const tampered = verifyDynamicQr({ ...token, signature: 'SIG-00000000' }, issuedAt + 10_000, 'CS1');
      expect(tampered.valid).toBe(false);
      expect(tampered.code).toBe('INVALID_SIGNATURE');
    });
  });

  describe('TC03 – Overnight shift (ca qua ngày)', () => {
    it('adds 24*60 minutes when end < start (22:00–06:00 = 8 hours)', () => {
      const start = parseTimeToMinutes('22:00');
      const end = parseTimeToMinutes('06:00');
      expect(calculateWorkedHours(start, end)).toBe(8);

      const overnightRecord = evaluateAttendanceRecord({
        id: 'T-OVERNIGHT',
        date: '2026-10-15',
        staffCode: 'NV_DEMO_03',
        fullName: 'Bảo vệ ca đêm',
        position: 'Bảo vệ',
        campusId: 'CS1',
        shiftCode: 'CA_QUA_NGAY',
        checkIn: '22:00',
        checkOut: '06:00',
        leaveType: 'NONE',
        verifiedAbsence: false,
        note: '',
      });

      expect(overnightRecord.hoursWorked).toBe(8);
      expect(overnightRecord.lateMinutes).toBe(0);
      expect(overnightRecord.earlyLeaveMinutes).toBe(0);
      expect(overnightRecord.status).toBe('CO_MAT');
      expect(overnightRecord.workUnits).toBe(1);
    });
  });

  describe('TC04 – Half-day leave (nghỉ nửa ngày)', () => {
    it('calculates 0.5 work unit and does not penalize early leave for half-day leave', () => {
      const halfDay = evaluateAttendanceRecord({
        id: 'T-HALF',
        date: '2026-10-15',
        staffCode: 'NV_DEMO_08',
        fullName: 'Nghỉ nửa ngày',
        position: 'Giáo viên',
        campusId: 'CS2',
        shiftCode: 'CA_DOI',
        checkIn: '07:00',
        checkOut: '11:30',
        leaveType: 'HALF_DAY',
        verifiedAbsence: false,
        note: 'Nghỉ phép chiều',
      });

      expect(halfDay.workUnits).toBe(0.5);
      expect(halfDay.hoursWorked).toBe(4.5);
      expect(halfDay.earlyLeaveMinutes).toBe(0);
      expect(halfDay.status).toBe('CO_MAT');
    });
  });

  describe('TC06 – Period lock & logged adjustment with immutable audit log', () => {
    it('blocks direct edits and unauthorized roles when period is locked, requires reason, and produces frozen audit entry', () => {
      const state = createDemoAttendanceState();
      const target = state.records.find((r) => r.staffCode === 'NV_DEMO_06')!; // CS2, missing check-out

      // 1. Direct edit blocked when locked
      const directRes = adjustAttendance(
        target,
        { checkOut: '17:30', isDirectEdit: true },
        { name: 'Hiệu trưởng', role: 'HIEU_TRUONG' },
        'Sửa trực tiếp trên bảng',
        true,
      );
      expect(directRes.ok).toBe(false);
      if (!directRes.ok) expect(directRes.code).toBe('PERIOD_LOCKED_DIRECT_EDIT');

      // 2. Campus manager blocked after lock
      const mgrRes = adjustAttendance(
        target,
        { checkOut: '17:30', isDirectEdit: false },
        { name: 'Quản lý CS2', role: 'QUAN_LY_CO_SO', campusId: 'CS2' },
        'Bổ sung giờ ra theo sổ trực',
        true,
      );
      expect(mgrRes.ok).toBe(false);
      if (!mgrRes.ok) expect(mgrRes.code).toBe('FORBIDDEN_ROLE');

      // 3. Missing reason blocked
      const noReasonRes = adjustAttendance(
        target,
        { checkOut: '17:30', isDirectEdit: false },
        { name: 'Hiệu trưởng', role: 'HIEU_TRUONG' },
        '   ',
        true,
      );
      expect(noReasonRes.ok).toBe(false);
      if (!noReasonRes.ok) expect(noReasonRes.code).toBe('REASON_REQUIRED');

      // 4. Authorized logged adjustment succeeds with immutable audit log
      const okRes = adjustAttendance(
        target,
        { checkOut: '17:30', isDirectEdit: false },
        { name: 'Hiệu trưởng', role: 'HIEU_TRUONG' },
        'Xác minh quên chấm ra theo sổ bàn giao cơ sở 2',
        true,
        '2026-10-15T18:00:00.000Z',
      );
      expect(okRes.ok).toBe(true);
      if (okRes.ok) {
        expect(okRes.record.checkOut).toBe('17:30');
        expect(okRes.record.status).toBe('CO_MAT');
        expect(okRes.record.hoursWorked).toBeGreaterThan(0);
        // Original record is untouched (immutable)
        expect(target.checkOut).toBeNull();
        expect(target.hoursWorked).toBeNull();
        // Audit log is frozen (immutable)
        expect(Object.isFrozen(okRes.auditEntry)).toBe(true);
        expect(Object.isFrozen(okRes.auditEntry.before)).toBe(true);
        expect(Object.isFrozen(okRes.auditEntry.after)).toBe(true);
        expect(okRes.auditEntry.isPeriodLocked).toBe(true);
        expect(okRes.auditEntry.before.status).toBe('THIEU_LUOT');
        expect(okRes.auditEntry.after.status).toBe('CO_MAT');
      }
    });
  });

  describe('TC07 – Cross-campus RBAC isolation', () => {
    it('restricts campus manager visibility and edits strictly to their assigned campus', () => {
      const state = createDemoAttendanceState();

      const cs1Only = filterByCampusPermission(state.records, 'QUAN_LY_CO_SO', 'CS1');
      expect(cs1Only).toHaveLength(4);
      expect(cs1Only.every((r) => r.campusId === 'CS1')).toBe(true);

      // Deny by default if campus is missing or ALL for campus manager
      expect(filterByCampusPermission(state.records, 'QUAN_LY_CO_SO', 'ALL')).toEqual([]);
      expect(filterByCampusPermission(state.records, 'QUAN_LY_CO_SO', undefined)).toEqual([]);

      // Principal sees all 4 campuses
      expect(filterByCampusPermission(state.records, 'HIEU_TRUONG', 'ALL')).toHaveLength(16);

      // Cross-campus edit denied even when period is unlocked
      const cs2Record = state.records.find((r) => r.campusId === 'CS2')!;
      const crossEdit = adjustAttendance(
        cs2Record,
        { checkOut: '17:30' },
        { name: 'Quản lý CS1', role: 'QUAN_LY_CO_SO', campusId: 'CS1' },
        'Cố sửa dữ liệu của cơ sở 2',
        false,
      );
      expect(crossEdit.ok).toBe(false);
      if (!crossEdit.ok) expect(crossEdit.code).toBe('CROSS_CAMPUS_DENIED');
    });
  });

  describe('KPI aggregation, denominator = 0 & SP6 exports', () => {
    it('separates all 6 attendance statuses and explicitly forbids automatic salary deduction', () => {
      const state = createDemoAttendanceState();
      const kpi = computeAttendanceKpi(state.records);

      expect(kpi.totalScheduled).toBe(16);
      expect(kpi.coMat + kpi.diMuon + kpi.veSom + kpi.thieuLuot + kpi.vangDaXacMinh + kpi.chuaDiemDanh).toBe(16);
      expect(kpi.coMat).toBeGreaterThan(0);
      expect(kpi.diMuon).toBeGreaterThan(0);
      expect(kpi.veSom).toBeGreaterThan(0);
      expect(kpi.thieuLuot).toBe(2);
      expect(kpi.vangDaXacMinh).toBe(1);
      expect(kpi.chuaDiemDanh).toBe(2);
      expect(kpi.halfDayLeaveCount).toBe(2);
      expect(kpi.autoSalaryDeduction).toBe(false);
      expect(kpi.salaryDeductionNotice).toBe(SALARY_POLICY_NOTICE);
    });

    it('returns null rates ("Không áp dụng") when denominator is 0', () => {
      const emptyKpi = computeAttendanceKpi([]);
      expect(emptyKpi.totalScheduled).toBe(0);
      expect(emptyKpi.attendanceRate).toBeNull();
      expect(emptyKpi.onTimeRate).toBeNull();
      expect(formatRate(emptyKpi.attendanceRate)).toBe('Không áp dụng');
      expect(formatRate(emptyKpi.onTimeRate)).toBe('Không áp dụng');
    });

    it('exports UTF-8 CSV and Markdown SP6 reports with missing punch label and policy notice', () => {
      const state = createDemoAttendanceState();
      const kpi = computeAttendanceKpi(state.records);

      const csv = exportTimesheetCsv(state.records, {
        schoolName: state.schoolName,
        periodLabel: state.periodLabel,
      });
      expect(csv).toContain('ma_nhan_su');
      expect(csv).toContain('NV_DEMO_01');
      expect(csv).toContain('Chưa tính giờ');
      expect(csv).toContain('KHÔNG tự động khấu trừ lương');

      const md = exportAttendanceMarkdown(state.records, kpi, {
        schoolName: state.schoolName,
        periodLabel: state.periodLabel,
      });
      expect(md).toContain('SP6');
      expect(md).toContain('KHÔNG tự động khấu trừ lương');
      expect(md).toContain(`${kpi.presentTotal}/${kpi.totalScheduled}`);
      expect(md).toContain('Chưa tính giờ');
    });
  });
});
