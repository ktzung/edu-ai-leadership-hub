import { describe, expect, it } from 'vitest';
import {
  SAMPLE_TODAY,
  checkOverdueExceptions,
  completeChecklistRun,
  computeBeforeAfterDelta,
  createDemoSeed,
  exportSopMarkdown,
  publishNewVersion,
  restoreState,
  validateSop,
  type SopException,
} from '../../src/lib/labs/sopStudio';

describe('Lab L17 – SOP Studio (D2.02 / SP3)', () => {
  it('tạo dữ liệu mẫu DEMO tái lập được gồm 3 SOP mầm non hợp lệ', () => {
    const seed1 = createDemoSeed();
    const seed2 = createDemoSeed();

    expect(seed1.sops).toHaveLength(3);
    expect(seed1.sops.map((s) => s.code)).toEqual(['SOP-01', 'SOP-02', 'SOP-03']);
    expect(seed1.sops.map((s) => s.title)).toEqual([
      'Xin nghỉ phép giáo viên',
      'Báo cáo suất ăn bán trú',
      'Kiểm tra an toàn sân chơi',
    ]);
    expect(seed1).toEqual(seed2);

    for (const sop of seed1.sops) {
      expect(sop.version).toBe('v1.0');
      const v = validateSop(sop);
      expect(v.valid).toBe(true);
      expect(v.errors).toEqual([]);
    }
  });

  it('TC01: thiếu đầu ra chuẩn (expectedOutput) bị báo lỗi MISSING_OUTPUT', () => {
    const sop = createDemoSeed().sops[0];
    const invalidSop = { ...sop, expectedOutput: '   ' };
    const res = validateSop(invalidSop);

    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.code === 'MISSING_OUTPUT')).toBe(true);
  });

  it('báo lỗi khi thiếu trigger hoặc có ít hơn 2 bước hiệu lực (không tính bước thừa)', () => {
    const sop = createDemoSeed().sops[0];
    const invalidSop = {
      ...sop,
      trigger: '',
      steps: sop.steps.map((s, idx) => ({ ...s, redundant: idx > 0 })),
    };
    const res = validateSop(invalidSop);

    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.code === 'MISSING_TRIGGER')).toBe(true);
    expect(res.errors.some((e) => e.code === 'INSUFFICIENT_STEPS')).toBe(true);
  });

  it('TC02: chặn hoàn thành checklist khi bỏ sót bước bắt buộc và trả về đúng danh sách bước thiếu', () => {
    const sop = createDemoSeed().sops[0];
    // SOP-01 có các bước bắt buộc hiệu lực: s1, s3, s4, s5 (s2 là bước thừa)
    const blocked = completeChecklistRun(sop, ['s1', 's3'], 'Tổ trưởng CM');

    expect(blocked.ok).toBe(false);
    if (!blocked.ok) {
      expect(blocked.code).toBe('MISSING_REQUIRED_STEPS');
      expect(blocked.missingRequiredSteps.map((s) => s.id)).toEqual(['s4', 's5']);
    }

    // Hoàn thành thành công khi tick đủ bước bắt buộc hiệu lực (không cần tick bước thừa s2)
    const ok = completeChecklistRun(sop, ['s1', 's3', 's4', 's5'], 'Tổ trưởng CM', '2026-10-15 08:10');
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.execution.sopVersion).toBe('v1.0');
      expect(ok.execution.status).toBe('completed');
      expect(ok.updatedSop.executions).toHaveLength(sop.executions.length + 1);
      // Không mutate sop gốc
      expect(sop.executions).toHaveLength(1);
    }
  });

  it('TC02: cho phép bỏ qua bước tùy chọn (required: false) nhưng vẫn ghi nhận hoàn thành', () => {
    const sop3 = createDemoSeed().sops[2]; // s3 là tùy chọn (required: false)
    const ok = completeChecklistRun(sop3, ['s1', 's2', 's4'], 'Phó Hiệu trưởng', '2026-10-15 07:00');
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.execution.checkedStepIds).toEqual(['s1', 's2', 's4']);
    }
  });

  it('TC03: phát hiện vòng lặp bước (vòng đa bước và vòng tự trỏ)', () => {
    const sop = createDemoSeed().sops[0];

    // Vòng lặp đa bước: s5 -> s3 (s3 -> s4 -> s5 -> s3)
    const loopedMulti = {
      ...sop,
      steps: sop.steps.map((s) => (s.id === 's5' ? { ...s, nextStepId: 's3' } : s)),
    };
    const resMulti = validateSop(loopedMulti);
    expect(resMulti.valid).toBe(false);
    const cycleErr = resMulti.errors.find((e) => e.code === 'CYCLE_DETECTED');
    expect(cycleErr).toBeDefined();
    expect(cycleErr?.stepIds).toContain('s3');
    expect(cycleErr?.stepIds).toContain('s5');

    // Vòng tự trỏ: s1 -> s1
    const selfLoop = {
      ...sop,
      steps: sop.steps.map((s) => (s.id === 's1' ? { ...s, nextStepId: 's1' } : s)),
    };
    const resSelf = validateSop(selfLoop);
    expect(resSelf.valid).toBe(false);
    expect(resSelf.errors.some((e) => e.code === 'CYCLE_DETECTED')).toBe(true);
  });

  it('TC04: phát hiện ngoại lệ quá hạn và định tuyến leo thang đúng vai trò có thẩm quyền', () => {
    const exceptions: SopException[] = [
      {
        id: 'EX-OVERDUE',
        sopId: 'sop-01',
        stepId: 's3',
        description: 'Chưa bố trí được GV dạy thay',
        reportedBy: 'Tổ trưởng CM',
        approverRole: 'Hiệu trưởng',
        dueDate: '2026-10-12',
        status: 'open',
      },
      {
        id: 'EX-TODAY',
        sopId: 'sop-01',
        stepId: 's4',
        description: 'Đến hạn đúng hôm nay (chưa quá hạn)',
        reportedBy: 'Văn thư',
        approverRole: 'Hiệu trưởng',
        dueDate: '2026-10-15',
        status: 'open',
      },
      {
        id: 'EX-RESOLVED',
        sopId: 'sop-01',
        stepId: 's1',
        description: 'Đã xử lý xong trước đó',
        reportedBy: 'GV lớp',
        approverRole: 'Phó Hiệu trưởng',
        dueDate: '2026-10-10',
        status: 'resolved',
      },
    ];

    const res = checkOverdueExceptions(exceptions, SAMPLE_TODAY); // 2026-10-15
    expect(res.overdueCount).toBe(1);
    expect(res.alerts[0]).toMatchObject({
      exceptionId: 'EX-OVERDUE',
      daysOverdue: 3,
      escalateTo: 'Hiệu trưởng',
      status: 'escalated',
    });
    expect(res.updatedExceptions.find((e) => e.id === 'EX-OVERDUE')?.status).toBe('escalated');
    expect(res.updatedExceptions.find((e) => e.id === 'EX-TODAY')?.status).toBe('open');
    expect(res.updatedExceptions.find((e) => e.id === 'EX-RESOLVED')?.status).toBe('resolved');
  });

  it('TC05: ban hành phiên bản mới tăng số phiên bản và giữ nguyên lịch sử lượt chạy gắn phiên bản cũ', () => {
    const sop = createDemoSeed().sops[0];
    const oldExecBefore = sop.executions[0];
    expect(oldExecBefore.sopVersion).toBe('v1.0');

    const updatedSteps = [
      ...sop.steps.map((s) => (s.id === 's5' ? { ...s, nextStepId: 's6' } : { ...s })),
      {
        id: 's6',
        order: 6,
        title: 'Lưu minh chứng phân công dạy thay vào thư mục điện tử tháng',
        required: true,
        redundant: false,
        raciR: 'Văn thư',
        raciA: 'Hiệu trưởng',
        nextStepId: null,
      },
    ];

    const pub = publishNewVersion(sop, updatedSteps, 'Bổ sung bước lưu minh chứng', 'Hiệu trưởng', '2026-10-15');
    expect(pub.ok).toBe(true);
    if (pub.ok) {
      expect(pub.previousVersion).toBe('v1.0');
      expect(pub.newVersion).toBe('v1.1');
      expect(pub.sop.version).toBe('v1.1');
      expect(pub.sop.versionHistory).toHaveLength(2);
      expect(pub.sop.versionHistory[0].version).toBe('v1.0');
      expect(pub.sop.versionHistory[1].version).toBe('v1.1');

      // Lượt chạy cũ vẫn gắn v1.0 và giữ nguyên snapshot bước cũ (4 bước, không bị đổi thành 5)
      expect(pub.sop.executions).toHaveLength(1);
      expect(pub.sop.executions[0].sopVersion).toBe('v1.0');
      expect(pub.sop.executions[0].stepsSnapshot).toHaveLength(4);
    }
  });

  it('tính toán đúng chênh lệch Trước/Sau và trả về null khi mẫu số = 0', () => {
    const sop = createDemoSeed().sops[0]; // before: 8 steps, 45 min, 18% -> after: 4 steps, 12 min, 3%
    const d = computeBeforeAfterDelta(sop);

    expect(d.stepsSaved).toBe(4);
    expect(d.stepsReductionPct).toBe(50);
    expect(d.minutesSaved).toBe(33);
    expect(d.minutesReductionPct).toBe(73.3);
    expect(d.errorRateSavedPct).toBe(15);
    expect(d.errorRateReductionPct).toBe(83.3);

    const zeroBefore = {
      ...sop,
      beforeMetrics: { steps: 0, minutes: 0, errorRatePct: 0 },
      afterMetrics: { steps: 2, minutes: 10, errorRatePct: 1 },
    };
    const dz = computeBeforeAfterDelta(zeroBefore);
    expect(dz.stepsReductionPct).toBeNull();
    expect(dz.minutesReductionPct).toBeNull();
    expect(dz.errorRateReductionPct).toBeNull();
  });

  it('xuất hồ sơ Markdown SP3 đầy đủ các mục và khôi phục state an toàn', () => {
    const sop = createDemoSeed().sops[0];
    const md = exportSopMarkdown(sop, SAMPLE_TODAY);

    expect(md).toContain('SẢN PHẨM SP3');
    expect(md).toContain('SOP-01 — Xin nghỉ phép giáo viên');
    expect(md).toContain('v1.0');
    expect(md).toContain('Báo cáo đo giảm tải Trước / Sau');
    expect(md).toContain('73.3%');
    expect(md).toContain('RUN-SOP-01-01');
    expect(md).toContain('Quá hạn 3 ngày → Chuyển Hiệu trưởng');

    // Khôi phục dữ liệu hỏng -> quay về seed DEMO
    const restored = restoreState({ sops: 'invalid' });
    expect(restored.sops).toHaveLength(3);
    expect(restored.selectedSopId).toBe('sop-01');
  });
});
