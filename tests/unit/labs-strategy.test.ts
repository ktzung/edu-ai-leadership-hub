import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SCHOOL_NAME,
  ILLUSTRATIVE_LABEL,
  STRATEGY_SECTIONS,
  cloneStrategyPlan,
  createDemoStrategyPlan,
  exportStrategyMarkdown,
  getPeriodYears,
  restoreStrategyPlan,
  savePlanVersion,
  summarizeBudget,
  validateRisks,
  validateSmartObjectives,
  validateStrategyPlan,
  validateStrategyRaci,
} from '../../src/lib/labs/strategy';

describe('Lab L19 – EduStrategy (D4.06)', () => {
  it('DEMO seed tái lập được, có nhãn minh họa/chưa duyệt và hỗ trợ giai đoạn 2026–2030 / 2026–2031', () => {
    const planA = createDemoStrategyPlan('2026–2030');
    const planB = createDemoStrategyPlan('2026–2030');
    expect(planA).toEqual(planB);
    expect(planA.schoolName).toBe(DEFAULT_SCHOOL_NAME);
    expect(planA.focusTopic).toContain('suất ăn bán trú');
    expect(planA.label).toBe(ILLUSTRATIVE_LABEL);
    expect(STRATEGY_SECTIONS).toHaveLength(6);
    expect(validateStrategyPlan(planA).valid).toBe(true);

    const plan6 = createDemoStrategyPlan('2026–2031');
    expect(plan6.period).toBe('2026–2031');
    expect(getPeriodYears(plan6.period)).toBe(6);
    expect(getPeriodYears(planA.period)).toBe(5);
  });

  describe('TC01 – Kiểm tra mục tiêu SMART (validateSmartObjectives)', () => {
    it('chấp nhận khi đủ đường cơ sở, mẫu số, chỉ tiêu và hạn', () => {
      const plan = createDemoStrategyPlan();
      expect(validateSmartObjectives(plan.objectives)).toEqual([]);
    });

    it('báo lỗi khi thiếu đường cơ sở (baseline), mẫu số, chỉ tiêu hoặc hạn', () => {
      const plan = createDemoStrategyPlan();
      const broken = cloneStrategyPlan(plan);
      broken.objectives[0].baseline = '   ';
      broken.objectives[0].denominator = '';
      broken.objectives[1].target = '';
      broken.objectives[1].deadline = ' ';

      const errors = validateSmartObjectives(broken.objectives);
      const codes = errors.map((e) => e.code);
      expect(codes).toContain('SMART_MISSING_BASELINE');
      expect(codes).toContain('SMART_MISSING_DENOMINATOR');
      expect(codes).toContain('SMART_MISSING_TARGET');
      expect(codes).toContain('SMART_MISSING_DEADLINE');
      expect(validateStrategyPlan(broken).canApprove).toBe(false);
    });

    it('báo lỗi khi danh sách mục tiêu rỗng', () => {
      const errors = validateSmartObjectives([]);
      expect(errors).toHaveLength(1);
      expect(errors[0].code).toBe('SMART_EMPTY_LIST');
    });
  });

  describe('TC02 – Kiểm tra RACI đúng 1 vai A (validateStrategyRaci)', () => {
    it('chấp nhận khi mỗi nhiệm vụ có đúng 1 vai A', () => {
      const plan = createDemoStrategyPlan();
      expect(validateStrategyRaci(plan.tasks)).toEqual([]);
    });

    it('báo lỗi khi nhiệm vụ có 2 vai A trở lên', () => {
      const plan = createDemoStrategyPlan();
      plan.tasks[0].raci['Phó Hiệu trưởng'] = 'A'; // Hiệu trưởng đã là A -> 2 A
      const errors = validateStrategyRaci(plan.tasks);
      expect(errors).toHaveLength(1);
      expect(errors[0].code).toBe('RACI_MULTIPLE_A');
      expect(errors[0].message).toContain('2 vai A');
    });

    it('báo lỗi khi nhiệm vụ không có vai A nào (0 A)', () => {
      const plan = createDemoStrategyPlan();
      plan.tasks[0].raci['Hiệu trưởng'] = 'R';
      const errors = validateStrategyRaci(plan.tasks);
      expect(errors).toHaveLength(1);
      expect(errors[0].code).toBe('RACI_MISSING_A');
      expect(validateStrategyPlan(plan).canApprove).toBe(false);
    });
  });

  describe('TC03 – Dự toán tách Đầu tư ban đầu (capex) & Duy trì hằng năm (opex) (summarizeBudget)', () => {
    it('tính tách biệt capex, opex/năm, opex vòng đời và tổng vòng đời theo 5 năm / 6 năm', () => {
      const plan = createDemoStrategyPlan('2026–2030');
      const s5 = summarizeBudget(plan.budgetItems, 5);
      expect(s5.valid).toBe(true);
      expect(s5.capexTotal).toBe(40); // 25 + 15
      expect(s5.opexAnnualTotal).toBe(12); // 8 + 4
      expect(s5.opexLifecycleTotal).toBe(60); // 12 * 5
      expect(s5.totalLifecycle).toBe(100); // 40 + 60
      expect(s5.capexItems).toHaveLength(2);
      expect(s5.opexItems).toHaveLength(2);

      const s6 = summarizeBudget(plan.budgetItems, 6);
      expect(s6.opexLifecycleTotal).toBe(72); // 12 * 6
      expect(s6.totalLifecycle).toBe(112); // 40 + 72
    });

    it('từ chối số tiền âm và gắn valid = false', () => {
      const plan = createDemoStrategyPlan();
      plan.budgetItems[0].amount = -10;
      const summary = summarizeBudget(plan.budgetItems, 5);
      expect(summary.valid).toBe(false);
      expect(summary.errors).toHaveLength(1);
      expect(summary.errors[0].code).toBe('BUDGET_NEGATIVE');
      expect(validateStrategyPlan(plan).canApprove).toBe(false);
    });
  });

  describe('TC04 – Rủi ro bắt buộc có chủ sở hữu & biện pháp (validateRisks)', () => {
    it('chấp nhận khi mọi rủi ro có owner và mitigation', () => {
      const plan = createDemoStrategyPlan();
      expect(validateRisks(plan.risks)).toEqual([]);
    });

    it('báo lỗi và chặn phê duyệt khi thiếu chủ sở hữu (owner) hoặc biện pháp ứng phó', () => {
      const plan = createDemoStrategyPlan();
      plan.risks[0].owner = '   ';
      plan.risks[1].mitigation = '';

      const errors = validateRisks(plan.risks);
      expect(errors.map((e) => e.code)).toEqual(['RISK_MISSING_OWNER', 'RISK_MISSING_MITIGATION']);
      const fullCheck = validateStrategyPlan(plan);
      expect(fullCheck.valid).toBe(false);
      expect(fullCheck.canApprove).toBe(false);
    });
  });

  describe('TC05 – Xuất Markdown đầy đủ 6 phần cho SP7 (exportStrategyMarkdown)', () => {
    it('xuất đủ 6 tiêu đề phần, nhãn minh họa chưa duyệt, dự toán tách và lịch sử phiên bản', () => {
      const plan = createDemoStrategyPlan('2026–2030');
      const md = exportStrategyMarkdown(plan);

      expect(md).toContain(ILLUSTRATIVE_LABEL);
      expect(md).toContain(DEFAULT_SCHOOL_NAME);
      expect(md).toContain('## 1. Căn cứ & hiện trạng');
      expect(md).toContain('## 2. Phân tích SWOT');
      expect(md).toContain('## 3. Mục tiêu SMART');
      expect(md).toContain('## 4. Lộ trình phân kỳ & RACI');
      expect(md).toContain('## 5. Dự toán Đầu tư & Duy trì');
      expect(md).toContain('## 6. Quản trị rủi ro & Bảo vệ dữ liệu');
      expect(md).toContain('Chi phí đầu tư ban đầu (Capex)');
      expect(md).toContain('Chi phí duy trì hằng năm (Opex)');
      expect(md).toContain('## Lịch sử phiên bản & chỉnh sửa');
      expect(md).toContain('v1.0');
    });
  });

  describe('TC06 – Lưu phiên bản & lịch sử chỉnh sửa bất biến (savePlanVersion)', () => {
    it('tăng phiên bản v1.0 -> v1.1 -> v1.2 và nối vào mảng history mà không mutate bản cũ', () => {
      const v10 = createDemoStrategyPlan();
      const origHistoryLen = v10.history.length;

      const v11 = savePlanVersion(
        v10,
        'Bổ sung chỉ tiêu đối soát bếp ăn',
        'Hiệu trưởng (DEMO)',
        '2026-03-10 09:15 (GMT+7)',
      );
      expect(v10.version).toBe('v1.0');
      expect(v10.history).toHaveLength(origHistoryLen);

      expect(v11.version).toBe('v1.1');
      expect(v11.history).toHaveLength(origHistoryLen + 1);
      expect(v11.history[v11.history.length - 1]).toEqual({
        version: 'v1.1',
        timestamp: '2026-03-10 09:15 (GMT+7)',
        actor: 'Hiệu trưởng (DEMO)',
        note: 'Bổ sung chỉ tiêu đối soát bếp ăn',
      });

      const v12 = savePlanVersion(v11, 'Rà soát lại chi phí duy trì', 'Kế toán (DEMO)', '2026-03-12 14:00 (GMT+7)');
      expect(v12.version).toBe('v1.2');
      expect(v12.history).toHaveLength(origHistoryLen + 2);
      expect(v11.history).toHaveLength(origHistoryLen + 1);
    });
  });

  it('khôi phục trạng thái từ localStorage có kiểm tra cấu trúc (restoreStrategyPlan)', () => {
    const plan = createDemoStrategyPlan('2026–2031');
    const restored = restoreStrategyPlan(JSON.parse(JSON.stringify(plan)));
    expect(restored).toEqual(plan);
    expect(restoreStrategyPlan(null)).toBeNull();
    expect(restoreStrategyPlan({ schoolName: 'X', period: '2020–2025' })).toBeNull();
  });
});
