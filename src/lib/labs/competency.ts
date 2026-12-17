/**
 * Logic Lab L15 – Trung tâm Năng lực số (Digital Competency Center, D1.02).
 * Tham chiếu trực tiếp Thông tư 18/2026/TT-BGDĐT (content/legal/tt18-khung.json):
 *   - Giáo viên mầm non: Bảng 1 (6 miền, 20 năng lực).
 *   - Cán bộ quản lý: Bảng 3 (5 miền, 24 năng lực bổ sung).
 * Quy tắc nghiệp vụ bắt buộc:
 *   - TC01: Phân biệt đúng bộ khung GV mầm non (6 miền) và CBQL (5 miền).
 *   - TC02: Từ chối minh chứng bắt buộc có lý do và chuyển trạng thái `need_revision`; người thực hiện không tự duyệt.
 *   - TC03: Tái đánh giá tăng phiên bản và giữ nguyên toàn bộ lịch sử các phiên bản trước.
 *   - TC04: Phân quyền RBAC — GV chỉ thấy hồ sơ của chính mình, không thấy hồ sơ người khác.
 *   - TC05: Thiếu minh chứng = Chưa xác nhận (`unverified`), KHÔNG tính 0 điểm; không quy điểm trung bình thành xếp loại chính thức.
 *
 * Thuần TypeScript, không chạm DOM; giao diện ở src/components/labs/L15.astro.
 */

export type StaffRole = 'GV' | 'CBQL';
export type ViewerRole = 'GV' | 'PHT' | 'CBQL' | 'REVIEWER';
export type CampusId = 'CS1' | 'CS2';
export type CompetencyLevel = 'co-ban' | 'thanh-thao' | 'nang-cao';
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'need_revision';
export type ReviewAction = 'approve' | 'reject';

export const DEMO_SCHOOL_NAME = 'Trường Mầm non Minh Họa (DEMO)';
export const DEMO_TERM = 'Học kỳ I · 2026–2027';
export const FRAMEWORK_VERSION = 'TT18/2026-v1';

export const RULE_NO_ZERO_AND_NO_OFFICIAL_RANK =
  'Thiếu minh chứng = Chưa xác nhận, không tính 0 điểm và không quy đổi điểm trung bình thành xếp loại chính thức theo TT 18/2026/TT-BGDĐT.';

export const LEVELS: { id: CompetencyLevel; name: string; meaning: string }[] = [
  {
    id: 'co-ban',
    name: 'Cơ bản',
    meaning:
      'Mức độ cơ bản về năng lực số để đánh giá, lựa chọn và sử dụng các công cụ số một cách phù hợp trong giáo dục.',
  },
  {
    id: 'thanh-thao',
    name: 'Thành thạo',
    meaning:
      'Mức độ năng lực số để thiết kế chiến lược sư phạm/quản trị hiệu quả tích hợp công nghệ số; bao gồm tiêu chí mức Cơ bản và Thành thạo.',
  },
  {
    id: 'nang-cao',
    name: 'Nâng cao',
    meaning:
      'Mức độ sáng tạo trong khai thác, đổi mới công cụ số và dẫn dắt đồng nghiệp; bao gồm tiêu chí mức Cơ bản, Thành thạo và Nâng cao.',
  },
];

export const LEVEL_LABEL: Record<CompetencyLevel, string> = {
  'co-ban': 'Cơ bản',
  'thanh-thao': 'Thành thạo',
  'nang-cao': 'Nâng cao',
};

export const STATUS_META: Record<
  VerificationStatus,
  { label: string; symbol: string; badgeClass: 'ok' | 'warn' | 'muted' }
> = {
  verified: { label: 'Đã xác nhận', symbol: '✓', badgeClass: 'ok' },
  pending: { label: 'Chờ duyệt', symbol: '⏳', badgeClass: 'muted' },
  need_revision: { label: 'Cần bổ sung', symbol: '✗', badgeClass: 'warn' },
  unverified: { label: 'Chưa xác nhận (thiếu minh chứng)', symbol: '?', badgeClass: 'warn' },
};

export const VIEWER_ROLES: { id: ViewerRole; label: string; desc: string }[] = [
  { id: 'GV', label: 'GV', desc: 'Chỉ xem và tự đánh giá hồ sơ của chính mình' },
  { id: 'PHT', label: 'PHT chuyên môn', desc: 'Xem toàn trường/cơ sở, lập kế hoạch bồi dưỡng, duyệt minh chứng độc lập' },
  { id: 'CBQL', label: 'CBQL', desc: 'Xem thống kê khoảng trống, quản trị bồi dưỡng theo cơ sở' },
  { id: 'REVIEWER', label: 'Người duyệt', desc: 'Rà soát, xác nhận hoặc từ chối minh chứng (kèm lý do bắt buộc)' },
];

export const CAMPUSES: { id: CampusId; label: string }[] = [
  { id: 'CS1', label: 'Cơ sở 1 (Giả lập)' },
  { id: 'CS2', label: 'Cơ sở 2 (Giả lập)' },
];

export interface RolePermissions {
  viewScope: 'own' | 'all_campuses';
  canSelfAssess: boolean;
  canSubmitEvidence: boolean;
  canApprove: boolean;
  canCreatePlan: boolean;
  canExport: boolean;
}

export function getRolePermissions(role: ViewerRole): RolePermissions {
  switch (role) {
    case 'GV':
      return {
        viewScope: 'own',
        canSelfAssess: true,
        canSubmitEvidence: true,
        canApprove: false,
        canCreatePlan: true,
        canExport: true,
      };
    case 'PHT':
      return {
        viewScope: 'all_campuses',
        canSelfAssess: true,
        canSubmitEvidence: true,
        canApprove: true,
        canCreatePlan: true,
        canExport: true,
      };
    case 'CBQL':
      return {
        viewScope: 'all_campuses',
        canSelfAssess: true,
        canSubmitEvidence: true,
        canApprove: true,
        canCreatePlan: true,
        canExport: true,
      };
    case 'REVIEWER':
      return {
        viewScope: 'all_campuses',
        canSelfAssess: false,
        canSubmitEvidence: false,
        canApprove: true,
        canCreatePlan: false,
        canExport: true,
      };
  }
}

export const isStaffRole = (v: unknown): v is StaffRole => v === 'GV' || v === 'CBQL';
export const isViewerRole = (v: unknown): v is ViewerRole =>
  v === 'GV' || v === 'PHT' || v === 'CBQL' || v === 'REVIEWER';
export const isCampusId = (v: unknown): v is CampusId => v === 'CS1' || v === 'CS2';
export const isCompetencyLevel = (v: unknown): v is CompetencyLevel =>
  v === 'co-ban' || v === 'thanh-thao' || v === 'nang-cao';
export const isVerificationStatus = (v: unknown): v is VerificationStatus =>
  v === 'unverified' || v === 'pending' || v === 'verified' || v === 'need_revision';

/* ---------- Khung năng lực TT 18/2026/TT-BGDĐT ---------- */

export interface CompetencyDef {
  code: string;
  name: string;
  definition?: string;
}

export interface CompetencyDomain {
  id: number;
  name: string;
  summary?: string;
  competencies: CompetencyDef[];
}

export interface CompetencyFramework {
  role: StaffRole;
  frameworkVersion: string;
  title: string;
  tableRef: string;
  domains: CompetencyDomain[];
  totalCompetencies: number;
}

const GV_DOMAINS: CompetencyDomain[] = [
  {
    id: 1,
    name: 'Tổ chức dạy học, giáo dục trong môi trường số',
    summary:
      'Giáo viên thiết kế, triển khai, tổ chức và quản lý sử dụng công nghệ số trong quá trình dạy học, giáo dục.',
    competencies: [
      {
        code: '1.1',
        name: 'Dạy học và giáo dục trong môi trường số',
        definition:
          'Thiết kế, tổ chức các hoạt động dạy học, giáo dục, quản lý và đánh giá đa dạng và hiệu quả trong môi trường mạng.',
      },
      {
        code: '1.2',
        name: 'Hướng dẫn, hỗ trợ học tập',
        definition: 'Sử dụng các giải pháp, công cụ và nền tảng số để hướng dẫn và hỗ trợ người học.',
      },
      {
        code: '1.3',
        name: 'Cá nhân hóa người học',
        definition: 'Ứng dụng công nghệ điều chỉnh nội dung, phương pháp phù hợp nhu cầu, năng lực từng nhóm trẻ.',
      },
      {
        code: '1.4',
        name: 'Học tập cộng tác',
        definition: 'Sử dụng công cụ số tổ chức hoạt động nhóm, khuyến khích hợp tác và tương tác.',
      },
    ],
  },
  {
    id: 2,
    name: 'Kiểm tra, đánh giá',
    summary: 'Sử dụng công nghệ số trong các hình thức, phương pháp và công cụ theo dõi, đánh giá sự phát triển.',
    competencies: [
      {
        code: '2.1',
        name: 'Phương thức đánh giá',
        definition: 'Ứng dụng công nghệ thiết kế và triển khai theo dõi, đánh giá quá trình linh hoạt, hiệu quả.',
      },
      {
        code: '2.2',
        name: 'Phân tích kết quả học tập',
        definition: 'Sử dụng công cụ số thu thập, phân tích dữ liệu theo dõi sự tiến bộ và phát hiện vấn đề.',
      },
      {
        code: '2.3',
        name: 'Phản hồi và đánh giá cải tiến',
        definition: 'Đưa ra phản hồi kịp thời, điều chỉnh phương pháp và kế hoạch giáo dục dựa trên kết quả đánh giá.',
      },
    ],
  },
  {
    id: 3,
    name: 'Trao quyền cho người học',
    summary: 'Ứng dụng công nghệ số thúc đẩy giáo dục lấy trẻ làm trung tâm, tăng tính hòa nhập và tham gia tích cực.',
    competencies: [
      {
        code: '3.1',
        name: 'Tiếp cận và hòa nhập',
        definition: 'Đảm bảo môi trường học liệu số dễ tiếp cận, công bằng, phù hợp mọi đối tượng trẻ.',
      },
      {
        code: '3.2',
        name: 'Giải quyết vấn đề',
        definition: 'Phát hiện, xử lí các tình huống phát sinh và vấn đề kĩ thuật trong tổ chức hoạt động.',
      },
      {
        code: '3.3',
        name: 'Khuyến khích sự tham gia tích cực của người học',
        definition: 'Tạo hứng thú, động lực, thúc đẩy sự tham gia và tương tác tích cực.',
      },
    ],
  },
  {
    id: 4,
    name: 'Kĩ năng công nghệ số',
    summary: 'Cập nhật, ứng dụng thành thạo và phát triển năng lực số sáng tạo, có trách nhiệm và an toàn.',
    competencies: [
      {
        code: '4.1',
        name: 'Kĩ năng thông tin và dữ liệu',
        definition: 'Tìm kiếm, sàng lọc, phân loại, đánh giá và quản lý thông tin, dữ liệu hiệu quả, có đạo đức.',
      },
      {
        code: '4.2',
        name: 'Sáng tạo nội dung số',
        definition: 'Tạo mới, chỉnh sửa và tích hợp các định dạng học liệu số phục vụ giáo dục và đánh giá.',
      },
      {
        code: '4.3',
        name: 'An toàn',
        definition: 'Áp dụng nguyên tắc bảo mật, bảo vệ dữ liệu và hình ảnh cá nhân của trẻ, bản thân và đồng nghiệp.',
      },
    ],
  },
  {
    id: 5,
    name: 'Phát triển chuyên môn',
    summary: 'Giao tiếp, cộng tác với đồng nghiệp, cha mẹ trẻ và tự phát triển chuyên môn liên tục.',
    competencies: [
      {
        code: '5.1',
        name: 'Giao tiếp trong tổ chức',
        definition: 'Sử dụng nền tảng số giao tiếp, trao đổi thông tin trong nhà trường và với cha mẹ trẻ.',
      },
      {
        code: '5.2',
        name: 'Hợp tác phát triển chuyên môn',
        definition: 'Tham gia cộng đồng chuyên môn, khóa học trực tuyến, chia sẻ và học hỏi từ đồng nghiệp.',
      },
      {
        code: '5.3',
        name: 'Phát triển, sử dụng, chia sẻ và quản lý học liệu số',
        definition: 'Xây dựng, lưu trữ, chia sẻ và quản lý tài nguyên học liệu số hệ thống, hiệu quả và an toàn.',
      },
    ],
  },
  {
    id: 6,
    name: 'Trí tuệ nhân tạo (AI)',
    summary: 'Ứng dụng, tích hợp AI hiệu quả và có đạo đức vào công việc giáo dục và phát triển chuyên môn.',
    competencies: [
      {
        code: '6.1',
        name: 'Tư duy lấy con người làm trung tâm',
        definition: 'Ứng dụng AI để hỗ trợ, tăng cường khả năng giáo dục nhưng đảm bảo vai trò trung tâm của con người.',
      },
      {
        code: '6.2',
        name: 'Đạo đức AI',
        definition: 'Tuân thủ minh bạch, công bằng, tôn trọng quyền riêng tư khi dùng AI; không đưa dữ liệu trẻ lên AI công cộng.',
      },
      {
        code: '6.3',
        name: 'Sư phạm AI',
        definition: 'Tích hợp AI có chủ đích để hỗ trợ thiết kế hoạt động giáo dục, học liệu và giao tiếp phù hợp lứa tuổi.',
      },
      {
        code: '6.4',
        name: 'AI cho phát triển chuyên môn',
        definition: 'Ứng dụng AI tự động hóa công việc hành chính, cập nhật tài liệu và thúc đẩy học tập suốt đời.',
      },
    ],
  },
];

const CBQL_DOMAINS: CompetencyDomain[] = [
  {
    id: 1,
    name: 'Tổ chức dạy học, giáo dục trong môi trường số',
    competencies: [
      {
        code: '1.1',
        name: 'Tổ chức các hoạt động giáo dục cho giáo viên đáp ứng mức độ năng lực số cần thiết.',
      },
      {
        code: '1.2',
        name: 'Đảm bảo đủ trang thiết bị công nghệ, kết nối mạng cần thiết cho dạy học đổi mới.',
      },
      {
        code: '1.3',
        name: 'Tạo môi trường cho giáo viên và người học thực hiện quyền công dân số.',
      },
      {
        code: '1.4',
        name: 'Tổ chức các khóa bồi dưỡng nâng cao kỹ năng số an toàn, có đạo đức và tuân thủ pháp luật.',
      },
    ],
  },
  {
    id: 2,
    name: 'Hoạch định chiến lược giáo dục',
    competencies: [
      {
        code: '2.1',
        name: 'Huy động nguồn lực trong và ngoài nhà trường xây dựng, ban hành chiến lược phát triển dựa trên công nghệ.',
      },
      {
        code: '2.2',
        name: 'Xây dựng kế hoạch chiến lược ứng dụng khoa học, công nghệ phù hợp kế hoạch ngành và xã hội.',
      },
      {
        code: '2.3',
        name: 'Tổ chức đánh giá tiến độ thực hiện kế hoạch chiến lược, điều chỉnh và nhân rộng phương pháp hiệu quả.',
      },
      {
        code: '2.4',
        name: 'Xây dựng môi trường hợp tác hiệu quả với các bên liên quan để có chiến lược phát triển toàn diện.',
      },
      {
        code: '2.5',
        name: 'Chia sẻ bài học kinh nghiệm, thực tiễn tốt và tác động công nghệ trong cộng đồng giáo dục.',
      },
    ],
  },
  {
    id: 3,
    name: 'Trao quyền cho giáo viên và người học',
    competencies: [
      {
        code: '3.1',
        name: 'Trao quyền cho giáo viên thể hiện năng lực nghề nghiệp, phát triển kỹ năng lãnh đạo và nâng cao trình độ.',
      },
      {
        code: '3.2',
        name: 'Xây dựng sự tự tin và năng lực cho giáo viên áp dụng kỹ năng số vào thực tiễn.',
      },
      {
        code: '3.3',
        name: 'Truyền cảm hứng văn hóa đổi mới và hợp tác, tạo điều kiện thời gian, không gian thử nghiệm công cụ số.',
      },
      {
        code: '3.4',
        name: 'Hỗ trợ giáo viên sử dụng công nghệ thúc đẩy học tập phù hợp nhu cầu đa dạng của người học.',
      },
      {
        code: '3.5',
        name: 'Phát triển công cụ đánh giá hướng đến cá nhân hóa để định hướng tiến độ theo thời gian thực.',
      },
    ],
  },
  {
    id: 4,
    name: 'Kĩ năng công nghệ số',
    competencies: [
      {
        code: '4.1',
        name: 'Dẫn dắt các nhóm xây dựng cơ sở hạ tầng và hệ thống vững chắc triển khai chiến lược giáo dục.',
      },
      {
        code: '4.2',
        name: 'Đảm bảo đủ nguồn lực hỗ trợ sử dụng công nghệ hiệu quả và có khả năng mở rộng.',
      },
      {
        code: '4.3',
        name: 'Bảo vệ quyền riêng tư và an ninh thông tin, đảm bảo tuân thủ chính sách quản lý dữ liệu.',
      },
      {
        code: '4.4',
        name: 'Tạo môi trường cho giáo viên, người học sáng tạo nội dung số.',
      },
      {
        code: '4.5',
        name: 'Ứng dụng trí tuệ nhân tạo trong giáo dục hiệu quả và có trách nhiệm.',
      },
    ],
  },
  {
    id: 5,
    name: 'Phát triển chuyên môn',
    competencies: [
      {
        code: '5.1',
        name: 'Đặt mục tiêu cập nhật công nghệ mới, đổi mới phương pháp quản lý và khoa học giáo dục.',
      },
      {
        code: '5.2',
        name: 'Thường xuyên tham gia mạng lưới học tập chuyên môn trực tuyến để học hỏi hợp tác.',
      },
      {
        code: '5.3',
        name: 'Thiết lập quan hệ hợp tác hỗ trợ xây dựng chiến lược phát triển và cải thiện hoạt động nhà trường.',
      },
      {
        code: '5.4',
        name: 'Sử dụng công nghệ tham gia hoạt động xã hội hỗ trợ phát triển bản thân và cộng đồng.',
      },
      {
        code: '5.5',
        name: 'Phát triển kỹ năng dẫn dắt thay đổi, tư duy cải tiến liên tục về ứng dụng CNTT trong quản lý.',
      },
    ],
  },
];

export const GV_FRAMEWORK: CompetencyFramework = {
  role: 'GV',
  frameworkVersion: FRAMEWORK_VERSION,
  title: 'Khung năng lực số Giáo viên mầm non (TT 18/2026/TT-BGDĐT)',
  tableRef: 'Bảng 1. Giáo viên mầm non (tr. 7–18)',
  domains: GV_DOMAINS,
  totalCompetencies: GV_DOMAINS.reduce((acc, d) => acc + d.competencies.length, 0),
};

export const CBQL_FRAMEWORK: CompetencyFramework = {
  role: 'CBQL',
  frameworkVersion: FRAMEWORK_VERSION,
  title: 'Khung năng lực số Cán bộ quản lý cơ sở giáo dục (TT 18/2026/TT-BGDĐT)',
  tableRef: 'Bảng 3. Cán bộ quản lý – năng lực bổ sung (tr. 30–45)',
  domains: CBQL_DOMAINS,
  totalCompetencies: CBQL_DOMAINS.reduce((acc, d) => acc + d.competencies.length, 0),
};

/** TC01: Trả về đúng bộ khung theo đối tượng (GV mầm non 6 miền vs CBQL 5 miền). */
export function getFrameworkForRole(role: StaffRole): CompetencyFramework {
  return role === 'CBQL' ? CBQL_FRAMEWORK : GV_FRAMEWORK;
}

/* ---------- Mô hình dữ liệu hồ sơ năng lực ---------- */

export interface AssessmentItem {
  domainId: number;
  domainName: string;
  competencyCode: string;
  competencyName: string;
  selfLevel: CompetencyLevel;
  status: VerificationStatus;
  /** Đường dẫn/mã minh chứng giả lập; rỗng => status bắt buộc là `unverified`. */
  evidenceRef: string;
  evidenceNote?: string;
  submittedBy?: string;
  submittedAt?: string;
  reviewer?: string;
  reviewReason?: string;
  reviewedAt?: string;
}

export interface AssessmentItemInput {
  competencyCode: string;
  selfLevel: CompetencyLevel;
  evidenceRef: string;
  evidenceNote?: string;
}

export interface AssessmentSnapshot {
  version: number;
  assessedAt: string;
  assessedBy: string;
  note: string;
  items: AssessmentItem[];
}

export interface LearningPlan {
  id: string;
  competencyCode: string;
  competencyName: string;
  targetLevel: CompetencyLevel;
  goal: string;
  mentorName: string;
  dueDate: string;
  status: 'planned' | 'in_progress' | 'completed';
  createdAt: string;
  createdBy: string;
}

export interface LearningPlanInput {
  competencyCode: string;
  targetLevel: CompetencyLevel;
  goal: string;
  mentorName: string;
  dueDate: string;
}

export interface AuditEvent {
  at: string;
  actor: string;
  action: 'seed' | 'submit_assessment' | 'approve_evidence' | 'reject_evidence' | 'reassess' | 'create_plan';
  detail: string;
}

export interface CompetencyProfile {
  id: string;
  fullName: string;
  role: StaffRole;
  campus: CampusId;
  term: string;
  frameworkVersion: string;
  version: number;
  updatedAt: string;
  items: AssessmentItem[];
  history: AssessmentSnapshot[];
  learningPlans: LearningPlan[];
  auditLog: AuditEvent[];
}

export type ReviewResult =
  | { ok: true; record: AssessmentItem }
  | { ok: false; error: string };

export type LearningPlanResult =
  | { ok: true; plan: LearningPlan; profile: CompetencyProfile }
  | { ok: false; error: string };

/** Tạo mốc thời gian giờ Việt Nam (Asia/Ho_Chi_Minh, +07:00). */
export function nowVnIso(date: Date = new Date()): string {
  const vnMs = date.getTime() + 7 * 60 * 60 * 1000;
  const d = new Date(vnMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}+07:00`;
}

function findCompetencyInFramework(
  role: StaffRole,
  competencyCode: string,
): { domainId: number; domainName: string; competencyCode: string; competencyName: string } | null {
  const fw = getFrameworkForRole(role);
  for (const d of fw.domains) {
    for (const c of d.competencies) {
      if (c.code === competencyCode) {
        return { domainId: d.id, domainName: d.name, competencyCode: c.code, competencyName: c.name };
      }
    }
  }
  return null;
}

/* ---------- Seed DEMO tái lập được (12 GV + 3 CBQL, 2 cơ sở CS1/CS2) ---------- */

const DEMO_LEVEL_CYCLE: CompetencyLevel[] = ['co-ban', 'thanh-thao', 'nang-cao'];

function buildSeedItems(role: StaffRole, profileIndex: number, ownerId: string, campus: CampusId): AssessmentItem[] {
  const fw = getFrameworkForRole(role);
  const items: AssessmentItem[] = [];
  let idx = 0;

  for (const domain of fw.domains) {
    for (const comp of domain.competencies) {
      const pattern = (profileIndex * 7 + idx * 3) % 10;
      const selfLevel = DEMO_LEVEL_CYCLE[(profileIndex + idx) % 3];
      let status: VerificationStatus;
      let evidenceRef = '';
      let evidenceNote = '';
      let reviewer: string | undefined;
      let reviewReason: string | undefined;
      let reviewedAt: string | undefined;

      if (pattern <= 3) {
        // 40% verified
        status = 'verified';
        evidenceRef = `MC-${campus}-${ownerId}-${comp.code.replace('.', '_')}.pdf`;
        evidenceNote = `Minh chứng mẫu cho tiêu chí ${comp.code} (lưu kho nội bộ giả lập)`;
        reviewer = campus === 'CS1' ? 'PHT_DEMO_01' : 'REVIEWER_DEMO_01';
        reviewReason = 'Minh chứng đầy đủ, phù hợp mức tự đánh giá.';
        reviewedAt = '2026-10-12T09:30:00+07:00';
      } else if (pattern <= 5) {
        // 20% pending
        status = 'pending';
        evidenceRef = `MC-${campus}-${ownerId}-${comp.code.replace('.', '_')}-cho-duyet.pdf`;
        evidenceNote = 'Đã nộp minh chứng, đang chờ người duyệt phản hồi.';
      } else if (pattern === 6) {
        // 10% rejected -> need_revision
        status = 'need_revision';
        evidenceRef = `MC-${campus}-${ownerId}-${comp.code.replace('.', '_')}-ban-cu.pdf`;
        evidenceNote = 'Bản nộp lần 1 chưa thể hiện rõ bối cảnh áp dụng.';
        reviewer = 'REVIEWER_DEMO_01';
        reviewReason = 'Minh chứng chưa nêu rõ thời điểm và sản phẩm đầu ra; đề nghị bổ sung bản không chứa dữ liệu cá nhân của trẻ.';
        reviewedAt = '2026-10-14T15:10:00+07:00';
      } else {
        // 30% unverified (thiếu minh chứng)
        status = 'unverified';
        evidenceRef = '';
        evidenceNote = '';
      }

      items.push({
        domainId: domain.id,
        domainName: domain.name,
        competencyCode: comp.code,
        competencyName: comp.name,
        selfLevel,
        status,
        evidenceRef,
        evidenceNote,
        submittedBy: evidenceRef ? ownerId : undefined,
        submittedAt: evidenceRef ? '2026-10-10T08:15:00+07:00' : undefined,
        reviewer,
        reviewReason,
        reviewedAt,
      });
      idx += 1;
    }
  }
  return items;
}

/** Tạo bộ dữ liệu DEMO tái lập được: 12 GV (GV_DEMO_01..12) + 3 CBQL (CBQL_DEMO_01..03) trên 2 cơ sở CS1/CS2. */
export function createDemoSeed(): CompetencyProfile[] {
  const profiles: CompetencyProfile[] = [];

  for (let i = 1; i <= 12; i += 1) {
    const num = String(i).padStart(2, '0');
    const id = `GV_DEMO_${num}`;
    const campus: CampusId = i <= 6 ? 'CS1' : 'CS2';
    const items = buildSeedItems('GV', i, id, campus);

    // GV_DEMO_01 có sẵn 1 bản lịch sử tái đánh giá để minh họa luồng TC03 ngay trên giao diện
    const history: AssessmentSnapshot[] =
      i === 1
        ? [
            {
              version: 1,
              assessedAt: '2026-09-05T10:00:00+07:00',
              assessedBy: id,
              note: 'Đánh giá đầu năm học (phiên bản 1)',
              items: items.map((it) => ({
                ...it,
                selfLevel: 'co-ban',
                status: it.evidenceRef ? 'verified' : 'unverified',
              })),
            },
          ]
        : [];

    const learningPlans: LearningPlan[] =
      i <= 3
        ? [
            {
              id: `LP-${id}-1`,
              competencyCode: '6.2',
              competencyName: 'Đạo đức AI',
              targetLevel: 'thanh-thao',
              goal: 'Nắm vững nguyên tắc không đưa dữ liệu trẻ em lên công cụ AI công cộng và áp dụng phiếu rà soát học liệu.',
              mentorName: campus === 'CS1' ? 'PHT Chuyên môn CS1 (DEMO)' : 'Tổ trưởng Mẫu giáo CS2 (DEMO)',
              dueDate: '2026-12-30',
              status: 'in_progress',
              createdAt: '2026-10-15T14:00:00+07:00',
              createdBy: 'PHT_DEMO_01',
            },
          ]
        : [];

    profiles.push({
      id,
      fullName: `Giáo viên mẫu ${num} (DEMO)`,
      role: 'GV',
      campus,
      term: DEMO_TERM,
      frameworkVersion: FRAMEWORK_VERSION,
      version: i === 1 ? 2 : 1,
      updatedAt: '2026-10-15T16:00:00+07:00',
      items,
      history,
      learningPlans,
      auditLog: [
        {
          at: '2026-10-10T08:15:00+07:00',
          actor: 'SYSTEM_DEMO',
          action: 'seed',
          detail: `Khởi tạo hồ sơ DEMO ${id} (${campus}) theo khung GV mầm non 6 miền.`,
        },
      ],
    });
  }

  for (let j = 1; j <= 3; j += 1) {
    const num = String(j).padStart(2, '0');
    const id = `CBQL_DEMO_${num}`;
    const campus: CampusId = j <= 2 ? 'CS1' : 'CS2';
    const items = buildSeedItems('CBQL', 20 + j, id, campus);

    const learningPlans: LearningPlan[] =
      j === 1
        ? [
            {
              id: `LP-${id}-1`,
              competencyCode: '4.3',
              competencyName: 'Bảo vệ quyền riêng tư và an ninh thông tin, đảm bảo tuân thủ chính sách quản lý dữ liệu.',
              targetLevel: 'nang-cao',
              goal: 'Hoàn thiện quy chế phân quyền kho minh chứng số và kiểm tra định kỳ theo cơ sở.',
              mentorName: 'Chuyên gia tập huấn CĐS (DEMO)',
              dueDate: '2027-01-15',
              status: 'planned',
              createdAt: '2026-10-16T09:00:00+07:00',
              createdBy: id,
            },
          ]
        : [];

    profiles.push({
      id,
      fullName: `Cán bộ quản lý mẫu ${num} (DEMO)`,
      role: 'CBQL',
      campus,
      term: DEMO_TERM,
      frameworkVersion: FRAMEWORK_VERSION,
      version: 1,
      updatedAt: '2026-10-16T10:00:00+07:00',
      items,
      history: [],
      learningPlans,
      auditLog: [
        {
          at: '2026-10-10T08:15:00+07:00',
          actor: 'SYSTEM_DEMO',
          action: 'seed',
          detail: `Khởi tạo hồ sơ DEMO ${id} (${campus}) theo khung CBQL 5 miền.`,
        },
      ],
    });
  }

  return profiles;
}

/* ---------- Nghiệp vụ lõi (TC01 – TC05) ---------- */

/**
 * TC04: Lọc hồ sơ theo vai trò người xem (RBAC).
 * - Vai trò `GV`: CHỈ được xem hồ sơ của chính mình (`p.id === viewerId`), không bao giờ thấy hồ sơ người khác.
 * - Các vai trò `PHT`, `CBQL`, `REVIEWER`: được xem danh sách theo bộ lọc cơ sở (`ALL` hoặc `CS1`/`CS2`).
 */
export function filterProfilesByViewer(
  profiles: CompetencyProfile[],
  viewerRole: ViewerRole,
  viewerId: string,
  campusFilter: CampusId | 'ALL' = 'ALL',
): CompetencyProfile[] {
  if (viewerRole === 'GV') {
    return profiles.filter((p) => p.id === viewerId);
  }
  if (campusFilter !== 'ALL') {
    return profiles.filter((p) => p.campus === campusFilter);
  }
  return [...profiles];
}

/**
 * Lưu tự đánh giá và nộp minh chứng cho hồ sơ.
 * Quy tắc: nếu `evidenceRef` rỗng => trạng thái bắt buộc là `unverified` (Chưa xác nhận).
 * Nếu có minh chứng mới/thay đổi => trạng thái chuyển sang `pending` (Chờ duyệt).
 */
export function submitAssessment(
  profile: CompetencyProfile,
  inputs: AssessmentItemInput[],
  actor: string,
  timestamp: string = nowVnIso(),
): CompetencyProfile {
  const inputMap = new Map<string, AssessmentItemInput>();
  for (const inp of inputs) {
    if (findCompetencyInFramework(profile.role, inp.competencyCode)) {
      inputMap.set(inp.competencyCode, inp);
    }
  }

  const nextItems: AssessmentItem[] = profile.items.map((existing) => {
    const inp = inputMap.get(existing.competencyCode);
    if (!inp) return { ...existing };

    const cleanRef = inp.evidenceRef.trim();
    const cleanNote = (inp.evidenceNote ?? '').trim();

    if (!cleanRef) {
      return {
        ...existing,
        selfLevel: inp.selfLevel,
        evidenceRef: '',
        evidenceNote: cleanNote,
        status: 'unverified',
        submittedBy: undefined,
        submittedAt: undefined,
        reviewer: undefined,
        reviewReason: undefined,
        reviewedAt: undefined,
      };
    }

    const unchangedVerified =
      existing.status === 'verified' &&
      existing.selfLevel === inp.selfLevel &&
      existing.evidenceRef.trim() === cleanRef;

    if (unchangedVerified) {
      return {
        ...existing,
        evidenceNote: cleanNote || existing.evidenceNote,
      };
    }

    return {
      ...existing,
      selfLevel: inp.selfLevel,
      evidenceRef: cleanRef,
      evidenceNote: cleanNote,
      status: 'pending',
      submittedBy: actor.trim() || profile.id,
      submittedAt: timestamp,
      reviewer: undefined,
      reviewReason: undefined,
      reviewedAt: undefined,
    };
  });

  return {
    ...profile,
    updatedAt: timestamp,
    items: nextItems,
    auditLog: [
      ...profile.auditLog,
      {
        at: timestamp,
        actor: actor.trim() || profile.id,
        action: 'submit_assessment',
        detail: `Cập nhật tự đánh giá/minh chứng cho ${inputMap.size} tiêu chí (phiên bản v${profile.version}).`,
      },
    ],
  };
}

/**
 * TC02: Người duyệt xác nhận (`approve`) hoặc từ chối (`reject`) một bản ghi minh chứng.
 * - Từ chối bắt buộc nhập lý do không rỗng và chuyển trạng thái thành `need_revision`.
 * - Người thực hiện không được tự duyệt minh chứng của chính mình.
 * - Không thể duyệt nếu thiếu minh chứng (`evidenceRef` rỗng).
 */
export function reviewEvidence(
  record: AssessmentItem,
  action: ReviewAction,
  reviewer: string,
  reason: string = '',
  ownerId?: string,
  timestamp: string = nowVnIso(),
): ReviewResult {
  const reviewerClean = reviewer.trim();
  if (!reviewerClean) {
    return { ok: false, error: 'Thiếu thông tin người duyệt.' };
  }

  if (action === 'approve') {
    if (
      (ownerId && reviewerClean === ownerId.trim()) ||
      (record.submittedBy && reviewerClean === record.submittedBy.trim())
    ) {
      return { ok: false, error: 'Người thực hiện không được tự duyệt minh chứng của chính mình.' };
    }
    if (!record.evidenceRef || !record.evidenceRef.trim()) {
      return {
        ok: false,
        error: 'Thiếu minh chứng: bản ghi phải giữ trạng thái Chưa xác nhận, không thể duyệt.',
      };
    }
    return {
      ok: true,
      record: {
        ...record,
        status: 'verified',
        reviewer: reviewerClean,
        reviewReason: reason.trim() || 'Minh chứng hợp lệ, đã đối chiếu.',
        reviewedAt: timestamp,
      },
    };
  }

  // action === 'reject'
  const cleanReason = reason.trim();
  if (!cleanReason) {
    return { ok: false, error: 'Bắt buộc nhập lý do khi từ chối minh chứng.' };
  }

  return {
    ok: true,
    record: {
      ...record,
      status: 'need_revision',
      reviewer: reviewerClean,
      reviewReason: cleanReason,
      reviewedAt: timestamp,
    },
  };
}

/** Áp dụng `reviewEvidence` vào một tiêu chí trong hồ sơ và ghi audit log. */
export function reviewProfileEvidence(
  profile: CompetencyProfile,
  competencyCode: string,
  action: ReviewAction,
  reviewer: string,
  reason: string = '',
  timestamp: string = nowVnIso(),
): { ok: true; profile: CompetencyProfile } | { ok: false; error: string } {
  const idx = profile.items.findIndex((x) => x.competencyCode === competencyCode);
  if (idx === -1) {
    return { ok: false, error: `Không tìm thấy tiêu chí ${competencyCode} trong hồ sơ.` };
  }
  const res = reviewEvidence(profile.items[idx], action, reviewer, reason, profile.id, timestamp);
  if (!res.ok) return res;

  const nextItems = profile.items.map((it, i) => (i === idx ? res.record : { ...it }));
  return {
    ok: true,
    profile: {
      ...profile,
      updatedAt: timestamp,
      items: nextItems,
      auditLog: [
        ...profile.auditLog,
        {
          at: timestamp,
          actor: reviewer.trim(),
          action: action === 'approve' ? 'approve_evidence' : 'reject_evidence',
          detail:
            action === 'approve'
              ? `Xác nhận minh chứng tiêu chí ${competencyCode}.`
              : `Từ chối minh chứng tiêu chí ${competencyCode}: ${res.record.reviewReason}`,
        },
      ],
    },
  };
}

/**
 * TC03: Tái đánh giá hồ sơ — tăng `version` lên +1 và bảo toàn toàn bộ lịch sử phiên bản cũ trong `history`.
 */
export function reassessProfile(
  profile: CompetencyProfile,
  newItems: AssessmentItemInput[],
  actor: string,
  note: string = 'Tái đánh giá định kỳ sau bồi dưỡng',
  timestamp: string = nowVnIso(),
): CompetencyProfile {
  const snapshot: AssessmentSnapshot = {
    version: profile.version,
    assessedAt: profile.updatedAt,
    assessedBy: actor.trim() || profile.id,
    note: note.trim() || `Lưu phiên bản v${profile.version}`,
    items: profile.items.map((x) => ({ ...x })),
  };

  const inputMap = new Map<string, AssessmentItemInput>();
  for (const inp of newItems) {
    if (findCompetencyInFramework(profile.role, inp.competencyCode)) {
      inputMap.set(inp.competencyCode, inp);
    }
  }

  const nextItems: AssessmentItem[] = profile.items.map((existing) => {
    const inp = inputMap.get(existing.competencyCode);
    if (!inp) return { ...existing };
    const cleanRef = inp.evidenceRef.trim();
    const cleanNote = (inp.evidenceNote ?? '').trim();
    return {
      ...existing,
      selfLevel: inp.selfLevel,
      evidenceRef: cleanRef,
      evidenceNote: cleanNote,
      status: cleanRef ? 'pending' : 'unverified',
      submittedBy: cleanRef ? actor.trim() || profile.id : undefined,
      submittedAt: cleanRef ? timestamp : undefined,
      reviewer: undefined,
      reviewReason: undefined,
      reviewedAt: undefined,
    };
  });

  const nextVersion = profile.version + 1;
  return {
    ...profile,
    version: nextVersion,
    updatedAt: timestamp,
    items: nextItems,
    history: [...profile.history, snapshot],
    auditLog: [
      ...profile.auditLog,
      {
        at: timestamp,
        actor: actor.trim() || profile.id,
        action: 'reassess',
        detail: `Tái đánh giá lên phiên bản v${nextVersion} (giữ ${profile.history.length + 1} bản lịch sử).`,
      },
    ],
  };
}

/* ---------- Kế hoạch bồi dưỡng cá nhân & giao người hỗ trợ ---------- */

export function createLearningPlan(
  profile: CompetencyProfile,
  input: LearningPlanInput,
  actor: string,
  timestamp: string = nowVnIso(),
): LearningPlanResult {
  const comp = findCompetencyInFramework(profile.role, input.competencyCode);
  if (!comp) {
    return {
      ok: false,
      error: `Tiêu chí ${input.competencyCode} không thuộc khung năng lực của vai trò ${profile.role}.`,
    };
  }
  const goal = input.goal.trim();
  const mentorName = input.mentorName.trim();
  const dueDate = input.dueDate.trim();

  if (!goal) return { ok: false, error: 'Bắt buộc nhập mục tiêu bồi dưỡng.' };
  if (!mentorName) return { ok: false, error: 'Bắt buộc phân công người hỗ trợ (mentor).' };
  if (!dueDate) return { ok: false, error: 'Bắt buộc nhập hạn hoàn thành dự kiến.' };

  const plan: LearningPlan = {
    id: `LP-${profile.id}-${profile.learningPlans.length + 1}`,
    competencyCode: comp.competencyCode,
    competencyName: comp.competencyName,
    targetLevel: input.targetLevel,
    goal,
    mentorName,
    dueDate,
    status: 'planned',
    createdAt: timestamp,
    createdBy: actor.trim() || profile.id,
  };

  const nextProfile: CompetencyProfile = {
    ...profile,
    updatedAt: timestamp,
    learningPlans: [...profile.learningPlans, plan],
    auditLog: [
      ...profile.auditLog,
      {
        at: timestamp,
        actor: actor.trim() || profile.id,
        action: 'create_plan',
        detail: `Tạo kế hoạch bồi dưỡng ${plan.id} cho tiêu chí ${plan.competencyCode}, giao hỗ trợ: ${mentorName}.`,
      },
    ],
  };

  return { ok: true, plan, profile: nextProfile };
}

/* ---------- Thống kê khoảng trống năng lực (TC05) ---------- */

export interface DomainGapStat {
  role: StaffRole;
  domainId: number;
  domainName: string;
  totalRecords: number;
  verifiedCount: number;
  pendingCount: number;
  needRevisionCount: number;
  unverifiedCount: number;
  coBanVerified: number;
  thanhThaoVerified: number;
  nangCaoVerified: number;
  /** Số bản ghi cần hỗ trợ chuyên môn (đã xác nhận ở mức Cơ bản hoặc đang Cần bổ sung minh chứng). KHÔNG gộp thiếu minh chứng thành 0. */
  supportNeededCount: number;
  /** Tỉ lệ bản ghi đã xác nhận minh chứng trên tổng số bản ghi của miền (null nếu mẫu số = 0). */
  verifiedRatePct: number | null;
}

export interface GapStats {
  totalProfiles: number;
  gvCount: number;
  cbqlCount: number;
  totalRecords: number;
  verifiedCount: number;
  pendingCount: number;
  needRevisionCount: number;
  unverifiedCount: number;
  /** Chỉ thống kê phân bố mức độ trên các bản ghi ĐÃ XÁC NHẬN (`verified`); mẫu số = `verifiedCount`. */
  verifiedLevelCounts: Record<CompetencyLevel, number>;
  /** Không bao giờ quy đổi điểm trung bình thành xếp loại chính thức. */
  officialClassification: null;
  disclaimer: string;
  byDomain: DomainGapStat[];
}

/**
 * TC05: Thống kê khoảng trống từ dữ liệu thực tế của danh sách hồ sơ trong phạm vi.
 * - Thiếu minh chứng (`unverified`) được đếm riêng ở `unverifiedCount`, KHÔNG tính là 0 điểm.
 * - `verifiedLevelCounts` chỉ tính trên bản ghi `verified` (mẫu số = `verifiedCount`).
 * - `officialClassification` luôn là `null` để tránh quy điểm trung bình thành xếp loại chính thức.
 */
export function computeGapStats(profiles: CompetencyProfile[]): GapStats {
  const verifiedLevelCounts: Record<CompetencyLevel, number> = {
    'co-ban': 0,
    'thanh-thao': 0,
    'nang-cao': 0,
  };

  let gvCount = 0;
  let cbqlCount = 0;
  let totalRecords = 0;
  let verifiedCount = 0;
  let pendingCount = 0;
  let needRevisionCount = 0;
  let unverifiedCount = 0;

  const domainMap = new Map<string, DomainGapStat>();

  for (const p of profiles) {
    if (p.role === 'GV') gvCount += 1;
    else cbqlCount += 1;

    for (const item of p.items) {
      totalRecords += 1;
      const key = `${p.role}:${item.domainId}`;
      let d = domainMap.get(key);
      if (!d) {
        d = {
          role: p.role,
          domainId: item.domainId,
          domainName: item.domainName,
          totalRecords: 0,
          verifiedCount: 0,
          pendingCount: 0,
          needRevisionCount: 0,
          unverifiedCount: 0,
          coBanVerified: 0,
          thanhThaoVerified: 0,
          nangCaoVerified: 0,
          supportNeededCount: 0,
          verifiedRatePct: null,
        };
        domainMap.set(key, d);
      }

      d.totalRecords += 1;

      // Bảo đảm nhất quán: thiếu minh chứng luôn tính là unverified, không tính 0
      const effectiveStatus: VerificationStatus =
        !item.evidenceRef || !item.evidenceRef.trim() ? 'unverified' : item.status;

      if (effectiveStatus === 'verified') {
        verifiedCount += 1;
        d.verifiedCount += 1;
        verifiedLevelCounts[item.selfLevel] += 1;
        if (item.selfLevel === 'co-ban') {
          d.coBanVerified += 1;
          d.supportNeededCount += 1;
        } else if (item.selfLevel === 'thanh-thao') {
          d.thanhThaoVerified += 1;
        } else {
          d.nangCaoVerified += 1;
        }
      } else if (effectiveStatus === 'pending') {
        pendingCount += 1;
        d.pendingCount += 1;
      } else if (effectiveStatus === 'need_revision') {
        needRevisionCount += 1;
        d.needRevisionCount += 1;
        d.supportNeededCount += 1;
      } else {
        unverifiedCount += 1;
        d.unverifiedCount += 1;
      }
    }
  }

  const byDomain = Array.from(domainMap.values())
    .map((d) => ({
      ...d,
      verifiedRatePct: d.totalRecords > 0 ? Math.round((d.verifiedCount / d.totalRecords) * 100) : null,
    }))
    .sort((a, b) => (a.role === b.role ? a.domainId - b.domainId : a.role === 'GV' ? -1 : 1));

  return {
    totalProfiles: profiles.length,
    gvCount,
    cbqlCount,
    totalRecords,
    verifiedCount,
    pendingCount,
    needRevisionCount,
    unverifiedCount,
    verifiedLevelCounts,
    officialClassification: null,
    disclaimer: RULE_NO_ZERO_AND_NO_OFFICIAL_RANK,
    byDomain,
  };
}

/* ---------- Xuất báo cáo Markdown & CSV ---------- */

export interface ExportOptions {
  schoolName?: string;
  term?: string;
  campusLabel?: string;
  viewerLabel?: string;
  exportedAt?: string;
}

const mdCell = (s: string) => s.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();

export function exportCompetencyMarkdown(profiles: CompetencyProfile[], options: ExportOptions = {}): string {
  const school = options.schoolName ?? DEMO_SCHOOL_NAME;
  const term = options.term ?? DEMO_TERM;
  const campusLabel = options.campusLabel ?? 'Tất cả cơ sở trong phạm vi quyền';
  const viewerLabel = options.viewerLabel ?? 'Người dùng DEMO';
  const exportedAt = options.exportedAt ?? nowVnIso();
  const stats = computeGapStats(profiles);

  const lines: string[] = [
    '# Báo cáo Trung tâm Năng lực số (D1.02 – Minh chứng SP1/SP2)',
    '',
    `- Đơn vị: ${school}`,
    `- Cơ sở / Phạm vi lọc: ${campusLabel}`,
    `- Kỳ đánh giá: ${term}`,
    `- Người xuất báo cáo: ${viewerLabel}`,
    `- Thời điểm xuất (Asia/Ho_Chi_Minh): ${exportedAt}`,
    `- Nguồn khung năng lực: Thông tư 18/2026/TT-BGDĐT (GV mầm non: Bảng 1 – 6 miền; CBQL: Bảng 3 – 5 miền)`,
    '',
    `> **Quy tắc nghiệp vụ:** ${stats.disclaimer}`,
    '> **Lưu ý Portfolio SP1/SP2:** Báo cáo là đầu ra hỗ trợ minh chứng cho SP1/SP2 trong chế độ DEMO; không thay thế hồ sơ phê duyệt chính thức của nhà trường.',
    '',
    '## 1. Tổng quan & Mẫu số thống kê',
    '',
    `- Tổng số hồ sơ trong phạm vi (mẫu số hồ sơ): **${stats.totalProfiles}** (${stats.gvCount} GV, ${stats.cbqlCount} CBQL)`,
    `- Tổng số bản ghi tiêu chí (mẫu số tiêu chí): **${stats.totalRecords}**`,
    `- Đã xác nhận minh chứng: **${stats.verifiedCount}/${stats.totalRecords}**`,
    `- Chờ duyệt: **${stats.pendingCount}**`,
    `- Cần bổ sung (từ chối minh chứng): **${stats.needRevisionCount}**`,
    `- Chưa xác nhận (thiếu minh chứng — KHÔNG tính 0): **${stats.unverifiedCount}**`,
    `- Phân bố mức trên các tiêu chí ĐÃ XÁC NHẬN (mẫu số = ${stats.verifiedCount}): Cơ bản = ${stats.verifiedLevelCounts['co-ban']} · Thành thạo = ${stats.verifiedLevelCounts['thanh-thao']} · Nâng cao = ${stats.verifiedLevelCounts['nang-cao']}`,
    '',
    '## 2. Thống kê khoảng trống theo miền năng lực',
    '',
    '| Nhóm | Miền | Tổng tiêu chí | Đã xác nhận | Chờ duyệt | Cần bổ sung | Thiếu minh chứng (Chưa xác nhận) | Mức Cơ bản (đã xác nhận) | Tỉ lệ xác nhận |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|',
    ...stats.byDomain.map(
      (d) =>
        `| ${d.role} | Miền ${d.domainId}. ${mdCell(d.domainName)} | ${d.totalRecords} | ${d.verifiedCount} | ${d.pendingCount} | ${d.needRevisionCount} | ${d.unverifiedCount} | ${d.coBanVerified} | ${d.verifiedRatePct === null ? '—' : `${d.verifiedRatePct}%`} |`,
    ),
    '',
    '## 3. Danh sách hồ sơ & Kế hoạch bồi dưỡng',
    '',
    '| Mã hồ sơ | Họ tên (DEMO) | Vai trò | Cơ sở | Phiên bản | Đã xác nhận | Thiếu minh chứng | Kế hoạch bồi dưỡng |',
    '|---|---|---|---|---:|---:|---:|---|',
    ...profiles.map((p) => {
      const verified = p.items.filter((x) => x.status === 'verified' && x.evidenceRef.trim()).length;
      const unverified = p.items.filter((x) => !x.evidenceRef.trim() || x.status === 'unverified').length;
      const plans = p.learningPlans.length
        ? p.learningPlans.map((lp) => `${lp.competencyCode} → ${LEVEL_LABEL[lp.targetLevel]} (HT: ${lp.mentorName})`).join('; ')
        : 'Chưa lập';
      return `| ${p.id} | ${mdCell(p.fullName)} | ${p.role} | ${p.campus} | v${p.version} | ${verified}/${p.items.length} | ${unverified} | ${mdCell(plans)} |`;
    }),
    '',
    'Người lập: ____________________   Người duyệt: ____________________',
  ];

  return lines.join('\n') + '\n';
}

function csvEscape(value: string | number | undefined): string {
  const s = value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportCompetencyCsv(profiles: CompetencyProfile[]): string {
  const header = [
    'profile_id',
    'full_name',
    'role',
    'campus',
    'version',
    'domain_id',
    'domain_name',
    'competency_code',
    'competency_name',
    'self_level',
    'verification_status',
    'evidence_ref',
    'reviewer',
    'review_reason',
    'mentor_assigned',
  ];

  const rows: string[] = [header.join(',')];

  for (const p of profiles) {
    for (const item of p.items) {
      const effectiveStatus: VerificationStatus =
        !item.evidenceRef || !item.evidenceRef.trim() ? 'unverified' : item.status;
      const plan = p.learningPlans.find((lp) => lp.competencyCode === item.competencyCode);
      rows.push(
        [
          p.id,
          p.fullName,
          p.role,
          p.campus,
          `v${p.version}`,
          item.domainId,
          item.domainName,
          item.competencyCode,
          item.competencyName,
          LEVEL_LABEL[item.selfLevel],
          STATUS_META[effectiveStatus].label,
          item.evidenceRef,
          item.reviewer ?? '',
          item.reviewReason ?? '',
          plan ? plan.mentorName : '',
        ]
          .map(csvEscape)
          .join(','),
      );
    }
  }

  return rows.join('\n') + '\n';
}
