import { describe, expect, it } from 'vitest';
import {
  RULE_NO_ZERO_AND_NO_OFFICIAL_RANK,
  computeGapStats,
  createDemoSeed,
  createLearningPlan,
  exportCompetencyCsv,
  exportCompetencyMarkdown,
  filterProfilesByViewer,
  getFrameworkForRole,
  getRolePermissions,
  reassessProfile,
  reviewEvidence,
  reviewProfileEvidence,
  submitAssessment,
  type AssessmentItem,
} from '../../src/lib/labs/competency';

describe('Lab L15 – Digital Competency Center (D1.02)', () => {
  describe('Seed DEMO tái lập được', () => {
    it('tạo đúng 12 GV (GV_DEMO_01..12) và 3 CBQL (CBQL_DEMO_01..03) trên 2 cơ sở CS1/CS2', () => {
      const seed1 = createDemoSeed();
      const seed2 = createDemoSeed();

      expect(seed1).toHaveLength(15);
      expect(seed1).toEqual(seed2);

      const gvs = seed1.filter((p) => p.role === 'GV');
      const cbqls = seed1.filter((p) => p.role === 'CBQL');
      expect(gvs).toHaveLength(12);
      expect(cbqls).toHaveLength(3);

      expect(gvs[0].id).toBe('GV_DEMO_01');
      expect(gvs[11].id).toBe('GV_DEMO_12');
      expect(cbqls[0].id).toBe('CBQL_DEMO_01');
      expect(cbqls[2].id).toBe('CBQL_DEMO_03');

      const campuses = new Set(seed1.map((p) => p.campus));
      expect(campuses).toEqual(new Set(['CS1', 'CS2']));

      // Có đủ cả 4 trạng thái: verified, pending, need_revision, unverified
      const allStatuses = new Set(seed1.flatMap((p) => p.items.map((i) => i.status)));
      expect(allStatuses).toEqual(new Set(['verified', 'pending', 'need_revision', 'unverified']));
    });
  });

  describe('TC01 – Phân biệt đúng bộ khung theo vai trò (TT 18/2026)', () => {
    it('GV mầm non dùng khung 6 miền (20 năng lực) theo Bảng 1 TT 18/2026', () => {
      const fw = getFrameworkForRole('GV');
      expect(fw.role).toBe('GV');
      expect(fw.domains).toHaveLength(6);
      expect(fw.totalCompetencies).toBe(20);
      expect(fw.domains[0].name).toBe('Tổ chức dạy học, giáo dục trong môi trường số');
      expect(fw.domains[5].name).toBe('Trí tuệ nhân tạo (AI)');
      expect(fw.domains[5].competencies.map((c) => c.code)).toEqual(['6.1', '6.2', '6.3', '6.4']);
    });

    it('CBQL dùng khung bổ sung 5 miền (24 năng lực) theo Bảng 3 TT 18/2026', () => {
      const fw = getFrameworkForRole('CBQL');
      expect(fw.role).toBe('CBQL');
      expect(fw.domains).toHaveLength(5);
      expect(fw.totalCompetencies).toBe(24);
      expect(fw.domains[1].name).toBe('Hoạch định chiến lược giáo dục');
      expect(fw.domains[2].name).toBe('Trao quyền cho giáo viên và người học');
    });

    it('hồ sơ GV và CBQL trong DEMO mang đúng số tiêu chí theo khung tương ứng', () => {
      const seed = createDemoSeed();
      const gv = seed.find((p) => p.id === 'GV_DEMO_01')!;
      const cbql = seed.find((p) => p.id === 'CBQL_DEMO_01')!;
      expect(gv.items).toHaveLength(20);
      expect(cbql.items).toHaveLength(24);
    });
  });

  describe('TC02 – Duyệt và từ chối minh chứng độc lập', () => {
    const samplePending: AssessmentItem = {
      domainId: 6,
      domainName: 'Trí tuệ nhân tạo (AI)',
      competencyCode: '6.2',
      competencyName: 'Đạo đức AI',
      selfLevel: 'thanh-thao',
      status: 'pending',
      evidenceRef: 'MC-CS1-GV_DEMO_02-6_2.pdf',
      evidenceNote: 'Phiếu rà soát học liệu AI',
      submittedBy: 'GV_DEMO_02',
      submittedAt: '2026-10-12T08:00:00+07:00',
    };

    it('từ chối minh chứng không có lý do sẽ bị chặn', () => {
      const resEmpty = reviewEvidence(samplePending, 'reject', 'REVIEWER_DEMO_01', '');
      expect(resEmpty.ok).toBe(false);
      if (!resEmpty.ok) expect(resEmpty.error).toContain('Bắt buộc nhập lý do');

      const resSpaces = reviewEvidence(samplePending, 'reject', 'REVIEWER_DEMO_01', '   ');
      expect(resSpaces.ok).toBe(false);
    });

    it('từ chối minh chứng có lý do chuyển trạng thái sang need_revision và lưu lý do + người duyệt', () => {
      const res = reviewEvidence(
        samplePending,
        'reject',
        'REVIEWER_DEMO_01',
        'Thiếu ngày ban hành và cần ẩn thông tin lớp học.',
        'GV_DEMO_02',
        '2026-10-15T10:00:00+07:00',
      );
      expect(res.ok).toBe(true);
      if (res.ok) {
        expect(res.record.status).toBe('need_revision');
        expect(res.record.reviewer).toBe('REVIEWER_DEMO_01');
        expect(res.record.reviewReason).toBe('Thiếu ngày ban hành và cần ẩn thông tin lớp học.');
        expect(res.record.reviewedAt).toBe('2026-10-15T10:00:00+07:00');
      }
    });

    it('người thực hiện không được tự duyệt minh chứng của chính mình', () => {
      const resSelf = reviewEvidence(samplePending, 'approve', 'GV_DEMO_02', 'Tự duyệt', 'GV_DEMO_02');
      expect(resSelf.ok).toBe(false);
      if (!resSelf.ok) expect(resSelf.error).toContain('không được tự duyệt');
    });

    it('không thể duyệt bản ghi thiếu minh chứng (evidenceRef rỗng)', () => {
      const missingEv: AssessmentItem = { ...samplePending, evidenceRef: '', status: 'unverified' };
      const res = reviewEvidence(missingEv, 'approve', 'REVIEWER_DEMO_01', 'OK', 'GV_DEMO_02');
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error).toContain('Thiếu minh chứng');
    });

    it('người duyệt độc lập xác nhận minh chứng hợp lệ -> status verified và ghi audit log', () => {
      const seed = createDemoSeed();
      const profile = seed.find((p) => p.id === 'GV_DEMO_02')!;
      const pendingItem = profile.items.find((i) => i.status === 'pending')!;

      const res = reviewProfileEvidence(profile, pendingItem.competencyCode, 'approve', 'PHT_DEMO_01', 'Đạt yêu cầu');
      expect(res.ok).toBe(true);
      if (res.ok) {
        const updated = res.profile.items.find((i) => i.competencyCode === pendingItem.competencyCode)!;
        expect(updated.status).toBe('verified');
        expect(updated.reviewer).toBe('PHT_DEMO_01');
        expect(res.profile.auditLog.at(-1)?.action).toBe('approve_evidence');
      }
    });
  });

  describe('TC03 – Tái đánh giá tăng phiên bản và giữ nguyên lịch sử', () => {
    it('tăng version mỗi lần tái đánh giá và bảo toàn toàn bộ các bản lịch sử trước đó', () => {
      const seed = createDemoSeed();
      const p0 = seed.find((p) => p.id === 'GV_DEMO_02')!;
      expect(p0.version).toBe(1);
      expect(p0.history).toHaveLength(0);

      const p1 = reassessProfile(
        p0,
        [{ competencyCode: '1.1', selfLevel: 'nang-cao', evidenceRef: 'MC-CS1-GV_DEMO_02-1_1-v2.pdf' }],
        'GV_DEMO_02',
        'Tái đánh giá cuối kỳ I',
        '2026-12-20T09:00:00+07:00',
      );
      expect(p1.version).toBe(2);
      expect(p1.history).toHaveLength(1);
      expect(p1.history[0].version).toBe(1);
      expect(p1.history[0].items).toHaveLength(20);
      expect(p1.items.find((x) => x.competencyCode === '1.1')?.selfLevel).toBe('nang-cao');
      expect(p1.items.find((x) => x.competencyCode === '1.1')?.status).toBe('pending');

      // Tái đánh giá lần 2: phải giữ nguyên cả v1 và v2 trong history
      const p2 = reassessProfile(
        p1,
        [{ competencyCode: '1.1', selfLevel: 'thanh-thao', evidenceRef: '' }],
        'GV_DEMO_02',
        'Tái đánh giá cuối năm',
        '2027-05-15T09:00:00+07:00',
      );
      expect(p2.version).toBe(3);
      expect(p2.history).toHaveLength(2);
      expect(p2.history.map((h) => h.version)).toEqual([1, 2]);
      // Bản lưu v2 vẫn giữ mức 'nang-cao' không bị ghi đè
      expect(p2.history[1].items.find((x) => x.competencyCode === '1.1')?.selfLevel).toBe('nang-cao');
      // Bản hiện tại v3 thiếu minh chứng -> unverified
      expect(p2.items.find((x) => x.competencyCode === '1.1')?.status).toBe('unverified');
    });
  });

  describe('TC04 – Phân quyền RBAC: GV không thấy hồ sơ người khác', () => {
    it('vai trò GV chỉ thấy duy nhất hồ sơ của chính mình dù bộ lọc cơ sở là ALL hay CS2', () => {
      const seed = createDemoSeed();
      const visibleAll = filterProfilesByViewer(seed, 'GV', 'GV_DEMO_03', 'ALL');
      expect(visibleAll).toHaveLength(1);
      expect(visibleAll[0].id).toBe('GV_DEMO_03');

      const visibleOtherCampus = filterProfilesByViewer(seed, 'GV', 'GV_DEMO_03', 'CS2');
      expect(visibleOtherCampus).toHaveLength(1);
      expect(visibleOtherCampus[0].id).toBe('GV_DEMO_03');

      expect(getRolePermissions('GV').canApprove).toBe(false);
    });

    it('PHT, CBQL, REVIEWER xem được toàn bộ hoặc lọc đúng theo cơ sở CS1/CS2', () => {
      const seed = createDemoSeed();
      expect(filterProfilesByViewer(seed, 'PHT', 'PHT_DEMO_01', 'ALL')).toHaveLength(15);
      const cs1 = filterProfilesByViewer(seed, 'CBQL', 'CBQL_DEMO_01', 'CS1');
      const cs2 = filterProfilesByViewer(seed, 'REVIEWER', 'REVIEWER_DEMO_01', 'CS2');
      expect(cs1.every((p) => p.campus === 'CS1')).toBe(true);
      expect(cs2.every((p) => p.campus === 'CS2')).toBe(true);
      expect(cs1.length + cs2.length).toBe(15);
    });
  });

  describe('TC05 – Thiếu minh chứng không tính 0 & không quy đổi xếp loại chính thức', () => {
    it('thiếu minh chứng được đếm riêng là unverified, không đưa vào verifiedLevelCounts và không xếp loại chính thức', () => {
      const seed = createDemoSeed();
      const gv1 = seed.find((p) => p.id === 'GV_DEMO_01')!;
      // Tạo bản sao hồ sơ với toàn bộ 20 tiêu chí đều thiếu minh chứng
      const allMissing = submitAssessment(
        gv1,
        gv1.items.map((it) => ({
          competencyCode: it.competencyCode,
          selfLevel: 'co-ban',
          evidenceRef: '',
        })),
        gv1.id,
      );

      const statsOnlyMissing = computeGapStats([allMissing]);
      expect(statsOnlyMissing.totalProfiles).toBe(1);
      expect(statsOnlyMissing.totalRecords).toBe(20);
      expect(statsOnlyMissing.unverifiedCount).toBe(20);
      expect(statsOnlyMissing.verifiedCount).toBe(0);
      expect(statsOnlyMissing.verifiedLevelCounts).toEqual({
        'co-ban': 0,
        'thanh-thao': 0,
        'nang-cao': 0,
      });
      expect(statsOnlyMissing.officialClassification).toBeNull();
      expect(statsOnlyMissing.disclaimer).toBe(RULE_NO_ZERO_AND_NO_OFFICIAL_RANK);

      // Khi gộp thêm 1 hồ sơ thiếu minh chứng vào tập hồ sơ có sẵn, phân bố mức đã xác nhận KHÔNG bị giảm hay tính thành 0
      const baseStats = computeGapStats([gv1]);
      const combinedStats = computeGapStats([gv1, allMissing]);
      expect(combinedStats.verifiedLevelCounts).toEqual(baseStats.verifiedLevelCounts);
      expect(combinedStats.unverifiedCount).toBe(baseStats.unverifiedCount + 20);
    });
  });

  describe('Tự đánh giá, Kế hoạch bồi dưỡng & Xuất báo cáo', () => {
    it('submitAssessment gán unverified khi trống minh chứng và pending khi có minh chứng mới', () => {
      const seed = createDemoSeed();
      const gv = seed.find((p) => p.id === 'GV_DEMO_04')!;

      const updated = submitAssessment(
        gv,
        [
          { competencyCode: '1.1', selfLevel: 'thanh-thao', evidenceRef: 'MC-NEW-1_1.pdf', evidenceNote: 'Bài giảng số' },
          { competencyCode: '1.2', selfLevel: 'co-ban', evidenceRef: '   ' },
        ],
        gv.id,
      );

      expect(updated.items.find((i) => i.competencyCode === '1.1')?.status).toBe('pending');
      expect(updated.items.find((i) => i.competencyCode === '1.2')?.status).toBe('unverified');
      expect(updated.items.find((i) => i.competencyCode === '1.2')?.evidenceRef).toBe('');
    });

    it('createLearningPlan kiểm tra dữ liệu đầu vào và lưu kế hoạch kèm người hỗ trợ', () => {
      const seed = createDemoSeed();
      const gv = seed.find((p) => p.id === 'GV_DEMO_05')!;

      const invalidComp = createLearningPlan(
        gv,
        {
          competencyCode: '9.9',
          targetLevel: 'thanh-thao',
          goal: 'Học AI',
          mentorName: 'PHT CS1',
          dueDate: '2027-01-15',
        },
        'PHT_DEMO_01',
      );
      expect(invalidComp.ok).toBe(false);

      const missingMentor = createLearningPlan(
        gv,
        {
          competencyCode: '6.2',
          targetLevel: 'thanh-thao',
          goal: 'Áp dụng quy tắc đạo đức AI',
          mentorName: '   ',
          dueDate: '2027-01-15',
        },
        'PHT_DEMO_01',
      );
      expect(missingMentor.ok).toBe(false);

      const okRes = createLearningPlan(
        gv,
        {
          competencyCode: '6.2',
          targetLevel: 'thanh-thao',
          goal: 'Áp dụng quy tắc đạo đức AI trong soạn học liệu',
          mentorName: 'PHT Chuyên môn CS1 (DEMO)',
          dueDate: '2027-01-15',
        },
        'PHT_DEMO_01',
      );
      expect(okRes.ok).toBe(true);
      if (okRes.ok) {
        expect(okRes.plan.competencyCode).toBe('6.2');
        expect(okRes.plan.mentorName).toBe('PHT Chuyên môn CS1 (DEMO)');
        expect(okRes.profile.learningPlans).toHaveLength(gv.learningPlans.length + 1);
      }
    });

    it('exportCompetencyMarkdown và exportCompetencyCsv tạo đầu ra tiếng Việt đầy đủ, đúng mẫu số', () => {
      const seed = createDemoSeed();
      const md = exportCompetencyMarkdown(seed, {
        campusLabel: 'Tất cả cơ sở (CS1 & CS2)',
        viewerLabel: 'PHT chuyên môn',
      });
      expect(md).toContain('Báo cáo Trung tâm Năng lực số (D1.02');
      expect(md).toContain('12 GV, 3 CBQL');
      expect(md).toContain(RULE_NO_ZERO_AND_NO_OFFICIAL_RANK);
      expect(md).toContain('SP1/SP2');
      expect(md).toContain('GV_DEMO_01');
      expect(md).toContain('CBQL_DEMO_03');

      const csv = exportCompetencyCsv(seed);
      const lines = csv.trim().split('\n');
      // 1 dòng tiêu đề + 12*20 (GV) + 3*24 (CBQL) = 1 + 240 + 72 = 313 dòng
      expect(lines[0]).toContain('profile_id,full_name,role,campus,version');
      expect(lines).toHaveLength(1 + 12 * 20 + 3 * 24);
    });
  });
});
