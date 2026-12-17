import { describe, expect, it } from 'vitest';
import {
  ACTIVITY_TITLE,
  RUBRIC_CRITERIA,
  RUBRIC_DISCLAIMER,
  calculateScoreSummary,
  compareObservationRounds,
  createDemoObservations,
  createDemoTeachers,
  exportObservationMarkdown,
  filterObservationsByViewer,
  validateObservation,
  type ObservationRecord,
} from '../../src/lib/labs/observation';

function cloneRecord(obs: ObservationRecord): ObservationRecord {
  return JSON.parse(JSON.stringify(obs)) as ObservationRecord;
}

describe('Lab L18 – EduObservation (D4.03 · SP7)', () => {
  it('tạo dữ liệu DEMO tái lập được gồm 3 GV × 2 lần dự giờ hợp lệ', () => {
    const teachers = createDemoTeachers();
    const observations = createDemoObservations();

    expect(teachers.map((t) => t.id)).toEqual(['GV_DEMO_01', 'GV_DEMO_02', 'GV_DEMO_03']);
    expect(observations).toHaveLength(6);
    expect(RUBRIC_CRITERIA).toHaveLength(4);
    expect(RUBRIC_CRITERIA.every((c) => c.maxScore === 5)).toBe(true);

    for (const obs of observations) {
      expect(obs.activityTitle).toBe(ACTIVITY_TITLE);
      const res = validateObservation(obs);
      expect(res.valid, `Phiếu mẫu ${obs.id} phải hợp lệ`).toBe(true);
    }
  });

  describe('TC01: Bắt buộc minh chứng định tính và nhận xét chung', () => {
    it('chặn lưu/duyệt khi tiêu chí đã chấm thiếu nhận xét định tính (< 10 ký tự)', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.ratings[0].score = 4;
      obs.ratings[0].evidenceNote = '   Tốt   ';

      const res = validateObservation(obs);
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.code === 'TC01_MISSING_EVIDENCE' && e.field === 'ratings.c1.evidenceNote')).toBe(
        true
      );
    });

    it('chặn lưu/duyệt khi thiếu nhận xét chung (overallNote)', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.feedback.overallNote = '   ';

      const res = validateObservation(obs);
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.code === 'TC01_MISSING_FEEDBACK')).toBe(true);
    });

    it('cho phép tiêu chí bỏ trống (score: null) không có evidenceNote', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.ratings[2].score = null;
      obs.ratings[2].evidenceNote = '';

      const res = validateObservation(obs);
      expect(res.valid).toBe(true);
    });
  });

  describe('TC02: Điểm ngoài thang 0–5 & tiêu chí thiếu KHÔNG tính là 0', () => {
    it('chặn điểm nhỏ hơn 0 hoặc lớn hơn 5', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.ratings[0].score = -1;
      obs.ratings[1].score = 6;

      const res = validateObservation(obs);
      expect(res.valid).toBe(false);
      const rangeErrors = res.errors.filter((e) => e.code === 'TC02_SCORE_OUT_OF_RANGE');
      expect(rangeErrors).toHaveLength(2);
    });

    it('chấp nhận biên hợp lệ 0 và 5 khi có đủ minh chứng định tính', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.ratings[0].score = 0;
      obs.ratings[0].evidenceNote = 'Hoạt động chưa tổ chức cho trẻ thao tác trực tiếp với khối gỗ trong tiết này.';
      obs.ratings[1].score = 5;
      obs.ratings[1].evidenceNote = 'Cô quan sát tinh tế, gợi mở tự nhiên theo từng nhịp độ của trẻ 5–6 tuổi.';

      const res = validateObservation(obs);
      expect(res.valid).toBe(true);
    });

    it('tiêu chí bỏ trống (score: null) KHÔNG tính là 0 và tự điều chỉnh mẫu số', () => {
      const gv2Round1 = createDemoObservations().find((o) => o.id === 'obs-gv02-r1')!;
      // GV_DEMO_02 Lần 1 có điểm: [3, 4, null, 4]
      const summary = calculateScoreSummary(gv2Round1.ratings);

      expect(summary.totalScore).toBe(11);
      expect(summary.maxPossibleScore).toBe(15); // 3 × 5, KHÔNG phải 20
      expect(summary.ratedCount).toBe(3);
      expect(summary.unratedCount).toBe(1);
      expect(summary.totalCriteria).toBe(4);
      expect(summary.averagePerRated).toBe(3.67);
    });
  });

  describe('TC03: Phân quyền xem – giáo viên chỉ xem hồ sơ của chính mình', () => {
    it('khi viewerRole là GV, chỉ trả về hồ sơ trùng viewerTeacherId', () => {
      const all = createDemoObservations();
      const filtered = filterObservationsByViewer(all, 'GV', 'GV_DEMO_02');

      expect(filtered).toHaveLength(2);
      expect(filtered.every((o) => o.teacherId === 'GV_DEMO_02')).toBe(true);
    });

    it('khi viewerRole là GV nhưng không có viewerTeacherId, trả về rỗng', () => {
      const all = createDemoObservations();
      expect(filterObservationsByViewer(all, 'GV')).toEqual([]);
    });

    it('PHT chuyên môn và Người dự giờ xem được toàn bộ danh sách trong phạm vi', () => {
      const all = createDemoObservations();
      expect(filterObservationsByViewer(all, 'PHT')).toHaveLength(6);
      expect(filterObservationsByViewer(all, 'NGUOI_DU_GIO')).toHaveLength(6);
    });
  });

  describe('TC04: Đối chiếu Lần 1 → Lần 2 và truy vết hành động cải tiến', () => {
    it('tính đúng delta từng tiêu chí và tỷ lệ hoàn thành hành động cải tiến', () => {
      const all = createDemoObservations();
      const r1 = all.find((o) => o.id === 'obs-gv01-r1')!;
      const r2 = all.find((o) => o.id === 'obs-gv01-r2')!;

      const cmp = compareObservationRounds(r1, r2);
      expect(cmp.totalDelta).toBe(3); // 15 -> 18
      expect(cmp.criteria.find((c) => c.criterionId === 'c1')?.delta).toBe(1);
      expect(cmp.criteria.find((c) => c.criterionId === 'c2')?.delta).toBe(0);
      expect(cmp.criteria.find((c) => c.criterionId === 'c3')?.delta).toBe(1);
      expect(cmp.criteria.find((c) => c.criterionId === 'c4')?.delta).toBe(1);
      expect(cmp.addressedCount).toBe(2);
      expect(cmp.totalActions).toBe(2);
      expect(cmp.completionRate).toBe(100);
    });

    it('không ép tiêu chí bỏ trống ở Lần 1 về 0 khi so sánh với Lần 2', () => {
      const all = createDemoObservations();
      const r1 = all.find((o) => o.id === 'obs-gv02-r1')!;
      const r2 = all.find((o) => o.id === 'obs-gv02-r2')!;

      const cmp = compareObservationRounds(r1, r2);
      const c3 = cmp.criteria.find((c) => c.criterionId === 'c3')!;
      expect(c3.round1Score).toBeNull();
      expect(c3.round2Score).toBe(4);
      expect(c3.delta).toBeNull();
      expect(c3.trend).toBe('not_comparable');
      expect(cmp.totalDelta).toBeNull(); // mẫu số khác nhau (15 vs 20)
      expect(cmp.addressedCount).toBe(1);
      expect(cmp.totalActions).toBe(2);
      expect(cmp.completionRate).toBe(50);
    });
  });

  describe('TC05: Bảo vệ ảnh trẻ em theo Luật 91/2025/QH15', () => {
    it('chặn đính kèm ảnh trẻ em khi chưa xác nhận phiếu đồng ý phụ huynh', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.hasChildPhoto = true;
      obs.parentConsentVerified = false;

      const res = validateObservation(obs);
      expect(res.valid).toBe(false);
      const err = res.errors.find((e) => e.code === 'TC05_CHILD_PHOTO_NO_CONSENT');
      expect(err).toBeDefined();
      expect(err?.message).toContain('Luật 91/2025');
    });

    it('cho phép đính kèm ảnh trẻ em khi đã xác nhận phiếu đồng ý phụ huynh', () => {
      const obs = cloneRecord(createDemoObservations()[0]);
      obs.hasChildPhoto = true;
      obs.parentConsentVerified = true;

      const res = validateObservation(obs);
      expect(res.valid).toBe(true);
    });
  });

  describe('Xuất báo cáo SP7 dạng Markdown', () => {
    it('xuất đầy đủ thông tin phiếu, cảnh báo mẫu nội bộ, mẫu số động và đối chiếu Lần 1 → Lần 2', () => {
      const all = createDemoObservations();
      const r1 = all.find((o) => o.id === 'obs-gv02-r1')!;
      const r2 = all.find((o) => o.id === 'obs-gv02-r2')!;
      const cmp = compareObservationRounds(r1, r2);

      const md = exportObservationMarkdown(r1, cmp);

      expect(md).toContain('# SP7 – Phiếu dự giờ & Minh chứng cải tiến chuyên môn (EduObservation)');
      expect(md).toContain(RUBRIC_DISCLAIMER);
      expect(md).toContain('GV_DEMO_02');
      expect(md).toContain(ACTIVITY_TITLE);
      expect(md).toContain('11/15');
      expect(md).toContain('Chưa chấm (không tính 0)');
      expect(md).toContain('Luật 91/2025/QH15');
      expect(md).toContain('## 5. Đối chiếu tiến bộ Lần 1 → Lần 2');
      expect(md).toContain('1/2 hành động đã thực hiện (50%)');
      expect(md).toContain('- [x] ');
      expect(md).toContain('- [ ] ');
    });
  });
});
