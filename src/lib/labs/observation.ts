/**
 * Logic Lab L18 – EduObservation (D4.03): Dự giờ số, phản hồi xây dựng và theo dõi cải tiến chuyên môn mầm non.
 * Liên kết sản phẩm thu hoạch: SP7 (Phiếu dự giờ, minh chứng cải tiến chuyên môn).
 *
 * Quy tắc nghiệp vụ bắt buộc:
 * - Thang 4×5 = 20 điểm là mẫu nội bộ hỗ trợ cải tiến chuyên môn, KHÔNG dùng xếp loại thi đua hay xếp hạng trẻ.
 * - KHÔNG mặc định dùng nhiều công nghệ là tốt; không chẩn đoán hay gắn nhãn trẻ.
 * - TC01: Yêu cầu minh chứng định tính (>= 10 ký tự) cho mỗi tiêu chí đã chấm và nhận xét chung trước khi lưu/duyệt.
 * - TC02: Điểm phải nằm trong [0, 5]; tiêu chí bỏ trống (score: null) KHÔNG tính là 0 (mẫu số chỉ tính tiêu chí đã chấm).
 * - TC03: Phân quyền xem theo vai trò — khi vai trò là GV, chỉ xem được hồ sơ của chính mình.
 * - TC04: Đối chiếu Lần 1 → Lần 2 tính chênh lệch từng tiêu chí và truy vết hành động cải tiến.
 * - TC05: Chặn đính kèm ảnh/video trẻ em khi chưa xác nhận phiếu đồng ý của phụ huynh theo Luật 91/2025/QH15.
 *
 * Không đụng DOM; giao diện ở src/components/labs/L18.astro.
 */

export type ViewerRole = 'PHT' | 'NGUOI_DU_GIO' | 'GV';
export type ObservationStatus = 'draft' | 'discussed' | 'approved';
export type ActionStatus = 'pending' | 'in_progress' | 'done';

export const RUBRIC_DISCLAIMER =
  'Thang 4×5 = 20 điểm là mẫu nội bộ hỗ trợ cải tiến chuyên môn, không dùng xếp loại thi đua hay xếp hạng trẻ; không mặc định dùng nhiều công nghệ là tốt.';

export const RUBRIC_VERSION = 'RUBRIC-MN-INTERNAL-v1.0 (Mẫu nội bộ – không phải chuẩn chính thức)';
export const ACTIVITY_TITLE = 'Phân loại hình khối (5–6 tuổi)';
export const SCHOOL_DEMO_NAME = 'Trường Mầm non Minh Họa (Dữ liệu DEMO)';
export const MIN_EVIDENCE_LENGTH = 10;

export const ROLE_LABELS: Record<ViewerRole, string> = {
  PHT: 'PHT chuyên môn',
  NGUOI_DU_GIO: 'Người dự giờ',
  GV: 'GV được quan sát',
};

export const STATUS_LABELS: Record<ObservationStatus, string> = {
  draft: 'Dự thảo',
  discussed: 'Đã trao đổi GV',
  approved: 'Đã duyệt',
};

export const isViewerRole = (v: unknown): v is ViewerRole =>
  v === 'PHT' || v === 'NGUOI_DU_GIO' || v === 'GV';

export const canEditObservation = (role: ViewerRole): boolean =>
  role === 'PHT' || role === 'NGUOI_DU_GIO';

export const canApproveObservation = (role: ViewerRole): boolean =>
  role === 'PHT';

export interface RubricCriterion {
  id: string;
  code: string;
  title: string;
  description: string;
  maxScore: 5;
}

/** Bộ 4 tiêu chí × 5 điểm (tối đa 20 điểm) – mẫu nội bộ mầm non, ưu tiên sư phạm và an toàn trẻ. */
export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 'c1',
    code: 'TC1',
    title: 'Tổ chức hoạt động "chơi mà học" & an toàn cho trẻ',
    description:
      'Trẻ chủ động thao tác với học liệu thật, tham gia hứng thú và an toàn; không gò ép, không xếp hạng hay so sánh trẻ.',
    maxScore: 5,
  },
  {
    id: 'c2',
    code: 'TC2',
    title: 'Mục tiêu sư phạm & quan sát quá trình học của trẻ',
    description:
      'Mục tiêu phân loại hình khối phù hợp lứa tuổi 5–6 tuổi; giáo viên quan sát, gợi mở theo nhịp độ riêng, không chẩn đoán trẻ.',
    maxScore: 5,
  },
  {
    id: 'c3',
    code: 'TC3',
    title: 'Ứng dụng học liệu / công nghệ phù hợp (không lạm dụng)',
    description:
      'Chọn học liệu trực quan hoặc công nghệ hỗ trợ đúng mục tiêu sư phạm; không mặc định dùng nhiều công nghệ là tốt hơn.',
    maxScore: 5,
  },
  {
    id: 'c4',
    code: 'TC4',
    title: 'Tương tác ngôn ngữ, khuyến khích & bao trùm mọi trẻ',
    description:
      'Giáo viên lắng nghe, đặt câu hỏi mở, khuyến khích mọi trẻ diễn đạt ý tưởng và hỗ trợ kịp thời trẻ còn rụt rè.',
    maxScore: 5,
  },
];

export interface TeacherDemo {
  id: string;
  code: string;
  name: string;
  className: string;
  ageGroup: string;
  campus: string;
}

export interface CriterionRating {
  criterionId: string;
  /** Điểm 0–5; null nghĩa là chưa quan sát / bỏ trống (KHÔNG tính là 0). */
  score: number | null;
  /** Minh chứng định tính quan sát thực tế tại lớp (bắt buộc >= 10 ký tự khi đã chấm điểm). */
  evidenceNote: string;
}

export interface ImprovementAction {
  id: string;
  text: string;
  targetDate: string;
  status: ActionStatus;
}

export interface ObservationFeedback {
  /** Ghi nhận điểm mạnh cụ thể */
  strengths: string;
  /** Câu hỏi gợi mở trao đổi với giáo viên */
  questions: string;
  /** Nhận xét chung tổng hợp (bắt buộc >= 10 ký tự) */
  overallNote: string;
}

export interface ObservationRecord {
  id: string;
  teacherId: string;
  teacherName: string;
  className: string;
  ageGroup: string;
  campus: string;
  round: 1 | 2;
  date: string;
  observerName: string;
  activityTitle: string;
  rubricVersion: string;
  status: ObservationStatus;
  ratings: CriterionRating[];
  feedback: ObservationFeedback;
  improvementActions: ImprovementAction[];
  /** Danh sách ID hành động cải tiến từ Lần 1 đã được truy vết/thực hiện ở Lần 2 */
  addressedActionIds: string[];
  /** Có đính kèm ảnh/video có mặt trẻ hay không */
  hasChildPhoto: boolean;
  /** Đã xác nhận phiếu đồng ý của cha mẹ/người giám hộ theo Luật 91/2025/QH15 */
  parentConsentVerified: boolean;
  /** Ghi chú minh chứng ảnh (chỉ mô tả, không đưa tên thật trẻ) */
  childPhotoNote?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export type ValidationErrorCode =
  | 'TC01_MISSING_EVIDENCE'
  | 'TC01_MISSING_FEEDBACK'
  | 'TC02_SCORE_OUT_OF_RANGE'
  | 'TC05_CHILD_PHOTO_NO_CONSENT';

export interface ValidationError {
  code: ValidationErrorCode;
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export interface ScoreSummary {
  totalScore: number;
  maxPossibleScore: number;
  ratedCount: number;
  unratedCount: number;
  totalCriteria: number;
  averagePerRated: number | null;
}

export type CriterionTrend = 'improved' | 'unchanged' | 'declined' | 'not_comparable';

export interface CriterionComparison {
  criterionId: string;
  code: string;
  title: string;
  round1Score: number | null;
  round2Score: number | null;
  delta: number | null;
  trend: CriterionTrend;
}

export interface TrackedImprovementAction {
  id: string;
  text: string;
  targetDate: string;
  addressedInRound2: boolean;
}

export interface RoundComparison {
  teacherId: string;
  teacherName: string;
  round1Id: string;
  round2Id: string;
  round1Summary: ScoreSummary;
  round2Summary: ScoreSummary;
  totalDelta: number | null;
  averageDelta: number | null;
  criteria: CriterionComparison[];
  actionsTracked: TrackedImprovementAction[];
  addressedCount: number;
  totalActions: number;
  completionRate: number | null;
}

/** Danh sách 3 giáo viên mầm non giả định (DEMO tái lập được). */
export function createDemoTeachers(): TeacherDemo[] {
  return [
    {
      id: 'GV_DEMO_01',
      code: 'GV_DEMO_01',
      name: 'Cô Nguyễn Minh An (DEMO)',
      className: 'Lớp Lá 1',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
    },
    {
      id: 'GV_DEMO_02',
      code: 'GV_DEMO_02',
      name: 'Cô Trần Thu Hà (DEMO)',
      className: 'Lớp Lá 2',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
    },
    {
      id: 'GV_DEMO_03',
      code: 'GV_DEMO_03',
      name: 'Cô Lê Phương Thảo (DEMO)',
      className: 'Lớp Lá 3',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 2 (DEMO)',
    },
  ];
}

/** Tạo dữ liệu mẫu tái lập được: 3 GV × 2 lần dự giờ cho hoạt động "Phân loại hình khối (5–6 tuổi)". */
export function createDemoObservations(): ObservationRecord[] {
  return [
    {
      id: 'obs-gv01-r1',
      teacherId: 'GV_DEMO_01',
      teacherName: 'Cô Nguyễn Minh An (DEMO)',
      className: 'Lớp Lá 1',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
      round: 1,
      date: '2026-03-10',
      observerName: 'Tổ trưởng CM Mẫu giáo (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'approved',
      ratings: [
        {
          criterionId: 'c1',
          score: 4,
          evidenceNote: 'Trẻ chia 4 nhóm nhỏ tự phân loại khối gỗ tròn, vuông, tam giác; không khí vui vẻ và an toàn.',
        },
        {
          criterionId: 'c2',
          score: 4,
          evidenceNote: 'Cô quan sát từng nhóm, ghi nhận trẻ biết phân biệt khối cầu lăn được và khối vuông không lăn.',
        },
        {
          criterionId: 'c3',
          score: 3,
          evidenceNote: 'Chiếu 6 slide hình khối hơi nhanh ở đầu giờ; thời gian cho trẻ chạm học liệu thật có thể tăng thêm.',
        },
        {
          criterionId: 'c4',
          score: 4,
          evidenceNote: 'Cô đặt câu hỏi mở để trẻ giải thích vì sao xếp khối vào rổ; 2 trẻ ngồi cuối nhóm ít được gọi.',
        },
      ],
      feedback: {
        strengths: 'Tổ chức góc chơi gọn gàng, học liệu gỗ an toàn; trẻ hứng thú thao tác trực tiếp.',
        questions: 'Nếu giảm bớt 3 slide đầu giờ để tăng thời gian trẻ tự tìm đồ vật quanh lớp, nhịp hoạt động sẽ thay đổi thế nào?',
        overallNote: 'Tiết dạy đạt mục tiêu sư phạm cho trẻ 5–6 tuổi, cần tinh gọn phần trình chiếu và mở rộng tương tác cho trẻ ít nói.',
      },
      improvementActions: [
        {
          id: 'act-gv01-1',
          text: 'Giảm thời lượng trình chiếu xuống dưới 3 phút, ưu tiên trẻ thao tác học liệu thật.',
          targetDate: '2026-03-24',
          status: 'done',
        },
        {
          id: 'act-gv01-2',
          text: 'Luân phiên vị trí quan sát để gọi và khích lệ đều các trẻ ngồi cuối nhóm.',
          targetDate: '2026-03-24',
          status: 'done',
        },
      ],
      addressedActionIds: [],
      hasChildPhoto: false,
      parentConsentVerified: false,
      approvedBy: 'PHT Chuyên môn (DEMO)',
      approvedAt: '2026-03-11',
    },
    {
      id: 'obs-gv01-r2',
      teacherId: 'GV_DEMO_01',
      teacherName: 'Cô Nguyễn Minh An (DEMO)',
      className: 'Lớp Lá 1',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
      round: 2,
      date: '2026-03-26',
      observerName: 'Tổ trưởng CM Mẫu giáo (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'approved',
      ratings: [
        {
          criterionId: 'c1',
          score: 5,
          evidenceNote: 'Trẻ tự chọn rổ hình khối và hợp tác phân loại theo 2 dấu hiệu (hình dạng và kích thước) rất hào hứng.',
        },
        {
          criterionId: 'c2',
          score: 4,
          evidenceNote: 'Cô theo sát quá trình thử-sai của trẻ, gợi ý nhẹ nhàng khi trẻ nhầm khối trụ với khối cầu.',
        },
        {
          criterionId: 'c3',
          score: 4,
          evidenceNote: 'Chỉ dùng 1 ảnh lớn gợi mở tình huống trong 2 phút, phần lớn thời gian trẻ thao tác đồ vật thật.',
        },
        {
          criterionId: 'c4',
          score: 5,
          evidenceNote: 'Cô di chuyển đều quanh 4 nhóm, khuyến khích cả các trẻ rụt rè nêu cách phân loại của mình.',
        },
      ],
      feedback: {
        strengths: 'Đã tinh gọn phần trình chiếu rõ rệt; tăng tương tác ngôn ngữ đồng đều cho mọi trẻ.',
        questions: 'Cô có thể chia sẻ cách tổ chức rổ học liệu mở trong buổi sinh hoạt tổ chuyên môn tới không?',
        overallNote: 'Tiến bộ rõ rệt ở Lần 2: cả 2 hành động cải tiến từ Lần 1 đều được thực hiện tự nhiên và hiệu quả.',
      },
      improvementActions: [
        {
          id: 'act-gv01-3',
          text: 'Chia sẻ mẫu học liệu phân loại hình khối với tổ chuyên môn làm tư liệu tham khảo nội bộ.',
          targetDate: '2026-04-05',
          status: 'in_progress',
        },
      ],
      addressedActionIds: ['act-gv01-1', 'act-gv01-2'],
      hasChildPhoto: true,
      parentConsentVerified: true,
      childPhotoNote: 'Ảnh góc học liệu và tay trẻ thao tác khối gỗ (đã đối chiếu phiếu đồng ý phụ huynh Lớp Lá 1).',
      approvedBy: 'PHT Chuyên môn (DEMO)',
      approvedAt: '2026-03-27',
    },
    {
      id: 'obs-gv02-r1',
      teacherId: 'GV_DEMO_02',
      teacherName: 'Cô Trần Thu Hà (DEMO)',
      className: 'Lớp Lá 2',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
      round: 1,
      date: '2026-03-12',
      observerName: 'PHT Chuyên môn (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'approved',
      ratings: [
        {
          criterionId: 'c1',
          score: 3,
          evidenceNote: 'Nhóm đông (9 trẻ/bàn) nên một số trẻ phải chờ lượt chạm vào bộ khối nhựa.',
        },
        {
          criterionId: 'c2',
          score: 4,
          evidenceNote: 'Mục tiêu rõ ràng, cô dùng ngôn ngữ gần gũi giúp trẻ gọi đúng tên khối cầu, khối trụ.',
        },
        {
          criterionId: 'c3',
          score: null,
          evidenceNote: 'Chưa quan sát phần dùng thiết bị số do tiết này thuần học liệu thủ công (bỏ trống, không tính 0).',
        },
        {
          criterionId: 'c4',
          score: 4,
          evidenceNote: 'Cô giọng nhẹ nhàng, khen ngợi quá trình cố gắng thay vì so sánh trẻ nhanh hay chậm.',
        },
      ],
      feedback: {
        strengths: 'Phong thái sư phạm ấm áp, tôn trọng nhịp độ của từng trẻ; không dùng công nghệ vẫn đạt tương tác tốt.',
        questions: 'Nếu tách thành 6 nhóm nhỏ 4–5 trẻ và bổ sung thêm hộp bìa tái chế, trẻ có được thao tác nhiều hơn không?',
        overallNote: 'Hoạt động gần gũi, an toàn; cần chia nhỏ quy mô nhóm để tăng thời gian trải nghiệm cho từng trẻ.',
      },
      improvementActions: [
        {
          id: 'act-gv02-1',
          text: 'Chia lớp thành nhóm 4–5 trẻ và bổ sung học liệu tái chế (hộp sữa, lõi giấy) để trẻ không phải chờ lượt.',
          targetDate: '2026-03-25',
          status: 'done',
        },
        {
          id: 'act-gv02-2',
          text: 'Thiết kế thêm 1 trò chơi vận động nhẹ cuối giờ để củng cố nhận diện hình khối.',
          targetDate: '2026-03-25',
          status: 'in_progress',
        },
      ],
      addressedActionIds: [],
      hasChildPhoto: false,
      parentConsentVerified: false,
      approvedBy: 'PHT Chuyên môn (DEMO)',
      approvedAt: '2026-03-13',
    },
    {
      id: 'obs-gv02-r2',
      teacherId: 'GV_DEMO_02',
      teacherName: 'Cô Trần Thu Hà (DEMO)',
      className: 'Lớp Lá 2',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 1 (DEMO)',
      round: 2,
      date: '2026-03-28',
      observerName: 'PHT Chuyên môn (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'discussed',
      ratings: [
        {
          criterionId: 'c1',
          score: 4,
          evidenceNote: 'Đã chia thành 5 nhóm nhỏ với học liệu hộp giấy và khối gỗ; mọi trẻ đều được thao tác liên tục.',
        },
        {
          criterionId: 'c2',
          score: 4,
          evidenceNote: 'Cô ghi chú nhanh các nhóm cần hỗ trợ thêm sau hoạt động, không dán nhãn hay chấm điểm trẻ.',
        },
        {
          criterionId: 'c3',
          score: 4,
          evidenceNote: 'Dùng loa phát 1 đoạn nhạc chuyển tiếp ngắn và tận dụng học liệu thật làm trung tâm, rất phù hợp.',
        },
        {
          criterionId: 'c4',
          score: 4,
          evidenceNote: 'Trẻ mạnh dạn trao đổi với bạn cùng nhóm về lý do xếp hộp vào nhóm khối chữ nhật.',
        },
      ],
      feedback: {
        strengths: 'Cải thiện rõ việc chia nhóm nhỏ; kết hợp học liệu tái chế tiết kiệm và an toàn.',
        questions: 'Ở trò chơi củng cố cuối giờ, cô dự kiến điều chỉnh thời lượng thế nào để không bị vội?',
        overallNote: 'Đã thực hiện tốt hành động chia nhóm nhỏ; tiếp tục hoàn thiện trò chơi củng cố cuối hoạt động.',
      },
      improvementActions: [
        {
          id: 'act-gv02-3',
          text: 'Dành cố định 5 phút cuối cho trò chơi củng cố nhận diện hình khối theo nhóm.',
          targetDate: '2026-04-08',
          status: 'pending',
        },
      ],
      addressedActionIds: ['act-gv02-1'],
      hasChildPhoto: false,
      parentConsentVerified: false,
    },
    {
      id: 'obs-gv03-r1',
      teacherId: 'GV_DEMO_03',
      teacherName: 'Cô Lê Phương Thảo (DEMO)',
      className: 'Lớp Lá 3',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 2 (DEMO)',
      round: 1,
      date: '2026-03-14',
      observerName: 'Tổ trưởng CM Cơ sở 2 (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'approved',
      ratings: [
        {
          criterionId: 'c1',
          score: 4,
          evidenceNote: 'Không gian lớp rộng, trẻ xếp thành vòng tròn quan sát và trải nghiệm khối gỗ tự nhiên thoải mái.',
        },
        {
          criterionId: 'c2',
          score: 3,
          evidenceNote: 'Phần chuyển từ phân loại 1 dấu hiệu sang 2 dấu hiệu hơi gấp, một vài trẻ còn lúng túng.',
        },
        {
          criterionId: 'c3',
          score: 4,
          evidenceNote: 'Dùng học liệu gỗ tự nhiên kết hợp 1 bảng nam châm trực quan; không lạm dụng màn hình nhưng hiệu quả cao.',
        },
        {
          criterionId: 'c4',
          score: 3,
          evidenceNote: 'Cô trả lời thay trẻ khá nhanh khi trẻ ngập ngừng; nên chờ thêm 3–5 giây để trẻ tự diễn đạt.',
        },
      ],
      feedback: {
        strengths: 'Lựa chọn học liệu trực quan tốt, minh chứng rõ việc không cần nhiều công nghệ vẫn tổ chức lớp hấp dẫn.',
        questions: 'Khi trẻ ngập ngừng, cô có thể dùng câu gợi mở ngắn nào thay cho việc nói giúp trẻ?',
        overallNote: 'Tiết dạy có học liệu tốt và an toàn; cần giãn nhịp chuyển bước và tăng thời gian chờ câu trả lời của trẻ.',
      },
      improvementActions: [
        {
          id: 'act-gv03-1',
          text: 'Tách rõ 2 chặng: phân loại 1 dấu hiệu trước, chỉ nâng lên 2 dấu hiệu khi trẻ đã sẵn sàng.',
          targetDate: '2026-03-27',
          status: 'done',
        },
        {
          id: 'act-gv03-2',
          text: 'Thực hành "quy tắc chờ 5 giây" sau khi đặt câu hỏi mở để trẻ tự tin diễn đạt.',
          targetDate: '2026-03-27',
          status: 'done',
        },
      ],
      addressedActionIds: [],
      hasChildPhoto: false,
      parentConsentVerified: false,
      approvedBy: 'PHT Chuyên môn (DEMO)',
      approvedAt: '2026-03-15',
    },
    {
      id: 'obs-gv03-r2',
      teacherId: 'GV_DEMO_03',
      teacherName: 'Cô Lê Phương Thảo (DEMO)',
      className: 'Lớp Lá 3',
      ageGroup: '5–6 tuổi',
      campus: 'Cơ sở 2 (DEMO)',
      round: 2,
      date: '2026-03-30',
      observerName: 'Tổ trưởng CM Cơ sở 2 (DEMO)',
      activityTitle: ACTIVITY_TITLE,
      rubricVersion: RUBRIC_VERSION,
      status: 'draft',
      ratings: [
        {
          criterionId: 'c1',
          score: 4,
          evidenceNote: 'Trẻ giữ nhịp chơi ổn định, tự thu dọn học liệu gọn gàng sau khi kết thúc hoạt động.',
        },
        {
          criterionId: 'c2',
          score: 4,
          evidenceNote: 'Tách 2 chặng hợp lý, trẻ nắm chắc phân loại theo hình dạng rồi mới kết hợp màu sắc.',
        },
        {
          criterionId: 'c3',
          score: 4,
          evidenceNote: 'Tiếp tục phát huy bảng nam châm và khối gỗ trực quan, phù hợp điều kiện cơ sở 2.',
        },
        {
          criterionId: 'c4',
          score: 4,
          evidenceNote: 'Cô kiên nhẫn chờ trẻ suy nghĩ, nhiều trẻ tự nói được câu trọn vẹn giải thích cách xếp.',
        },
      ],
      feedback: {
        strengths: 'Nhịp tiết dạy tự nhiên hơn hẳn, trẻ có không gian suy nghĩ và nói trọn câu.',
        questions: 'Cô thấy quy tắc chờ 5 giây mang lại thay đổi gì rõ nhất ở các trẻ ít phát biểu?',
        overallNote: 'Dự thảo Lần 2 ghi nhận cả 2 hành động cải tiến đều đã phát huy tác dụng, sẵn sàng trao đổi và trình duyệt.',
      },
      improvementActions: [
        {
          id: 'act-gv03-3',
          text: 'Duy trì quy tắc chờ 5 giây sang các hoạt động khám phá khoa học tuần tới.',
          targetDate: '2026-04-10',
          status: 'pending',
        },
      ],
      addressedActionIds: ['act-gv03-1', 'act-gv03-2'],
      hasChildPhoto: false,
      parentConsentVerified: false,
    },
  ];
}

/**
 * Tính tổng điểm và mẫu số động:
 * - Tiêu chí bỏ trống (score === null) KHÔNG tính là 0 và KHÔNG cộng vào mẫu số.
 * - Điểm ngoài [0, 5] bị bỏ qua khi tổng hợp (và sẽ bị chặn bởi validateObservation).
 */
export function calculateScoreSummary(ratings: CriterionRating[]): ScoreSummary {
  let totalScore = 0;
  let maxPossibleScore = 0;
  let ratedCount = 0;
  let unratedCount = 0;

  for (const r of ratings) {
    if (r.score === null || r.score === undefined) {
      unratedCount += 1;
      continue;
    }
    if (typeof r.score === 'number' && !Number.isNaN(r.score) && r.score >= 0 && r.score <= 5) {
      totalScore += r.score;
      maxPossibleScore += 5;
      ratedCount += 1;
    }
  }

  return {
    totalScore,
    maxPossibleScore,
    ratedCount,
    unratedCount,
    totalCriteria: ratings.length,
    averagePerRated: ratedCount > 0 ? Number((totalScore / ratedCount).toFixed(2)) : null,
  };
}

/**
 * Kiểm tra hợp lệ phiếu dự giờ trước khi lưu hoặc duyệt:
 * - TC01: Mỗi tiêu chí đã chấm điểm bắt buộc có minh chứng định tính (>= 10 ký tự) và phải có nhận xét chung (>= 10 ký tự).
 * - TC02: Điểm phải nằm trong [0, 5]; tiêu chí bỏ trống (score: null) hợp lệ và KHÔNG tính là 0.
 * - TC05: Không cho phép đính kèm ảnh/video trẻ em khi chưa xác nhận phiếu đồng ý của phụ huynh theo Luật 91/2025/QH15.
 */
export function validateObservation(obs: ObservationRecord): ValidationResult {
  const errors: ValidationError[] = [];

  for (const rating of obs.ratings) {
    const criterion = RUBRIC_CRITERIA.find((c) => c.id === rating.criterionId);
    const label = criterion ? `${criterion.code} (${criterion.title})` : rating.criterionId;

    if (rating.score !== null && rating.score !== undefined) {
      if (typeof rating.score !== 'number' || Number.isNaN(rating.score) || rating.score < 0 || rating.score > 5) {
        errors.push({
          code: 'TC02_SCORE_OUT_OF_RANGE',
          field: `ratings.${rating.criterionId}.score`,
          message: `Điểm của ${label} phải nằm trong thang 0–5 (nhận được: ${String(rating.score)}).`,
        });
      }

      if (!rating.evidenceNote || rating.evidenceNote.trim().length < MIN_EVIDENCE_LENGTH) {
        errors.push({
          code: 'TC01_MISSING_EVIDENCE',
          field: `ratings.${rating.criterionId}.evidenceNote`,
          message: `Thiếu minh chứng định tính cho ${label} (cần tối thiểu ${MIN_EVIDENCE_LENGTH} ký tự mô tả quan sát thực tế).`,
        });
      }
    }
  }

  if (!obs.feedback?.overallNote || obs.feedback.overallNote.trim().length < MIN_EVIDENCE_LENGTH) {
    errors.push({
      code: 'TC01_MISSING_FEEDBACK',
      field: 'feedback.overallNote',
      message: `Thiếu nhận xét chung mang tính xây dựng (cần tối thiểu ${MIN_EVIDENCE_LENGTH} ký tự).`,
    });
  }

  if (obs.hasChildPhoto && !obs.parentConsentVerified) {
    errors.push({
      code: 'TC05_CHILD_PHOTO_NO_CONSENT',
      field: 'parentConsentVerified',
      message:
        'Chặn đính kèm ảnh/video trẻ em: chưa xác nhận phiếu đồng ý của cha mẹ/người giám hộ theo Luật 91/2025/QH15 về bảo vệ dữ liệu cá nhân.',
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * TC03: Lọc danh sách phiếu dự giờ theo vai trò người xem.
 * - Khi viewerRole === 'GV': chỉ trả về đúng hồ sơ có teacherId === viewerTeacherId.
 * - Khi viewerRole === 'PHT' hoặc 'NGUOI_DU_GIO': trả về toàn bộ danh sách trong phạm vi.
 */
export function filterObservationsByViewer(
  list: ObservationRecord[],
  viewerRole: ViewerRole,
  viewerTeacherId?: string
): ObservationRecord[] {
  if (viewerRole === 'GV') {
    if (!viewerTeacherId) return [];
    return list.filter((obs) => obs.teacherId === viewerTeacherId);
  }
  return [...list];
}

/**
 * TC04: Đối chiếu tiến bộ giữa Lần 1 và Lần 2 của cùng giáo viên.
 * - Tính chênh lệch từng tiêu chí (nếu một trong hai lần bỏ trống thì delta = null, không ép thành 0).
 * - Truy vết từng hành động cải tiến của Lần 1 xem đã được thực hiện/xác nhận ở Lần 2 hay chưa.
 */
export function compareObservationRounds(
  round1: ObservationRecord,
  round2: ObservationRecord
): RoundComparison {
  const round1Summary = calculateScoreSummary(round1.ratings);
  const round2Summary = calculateScoreSummary(round2.ratings);

  const criteria: CriterionComparison[] = RUBRIC_CRITERIA.map((c) => {
    const r1 = round1.ratings.find((x) => x.criterionId === c.id)?.score ?? null;
    const r2 = round2.ratings.find((x) => x.criterionId === c.id)?.score ?? null;
    if (r1 === null || r2 === null) {
      return {
        criterionId: c.id,
        code: c.code,
        title: c.title,
        round1Score: r1,
        round2Score: r2,
        delta: null,
        trend: 'not_comparable',
      };
    }
    const delta = Number((r2 - r1).toFixed(2));
    const trend: CriterionTrend = delta > 0 ? 'improved' : delta < 0 ? 'declined' : 'unchanged';
    return {
      criterionId: c.id,
      code: c.code,
      title: c.title,
      round1Score: r1,
      round2Score: r2,
      delta,
      trend,
    };
  });

  const addressedSet = new Set(round2.addressedActionIds ?? []);
  const actionsTracked: TrackedImprovementAction[] = round1.improvementActions.map((act) => ({
    id: act.id,
    text: act.text,
    targetDate: act.targetDate,
    addressedInRound2: addressedSet.has(act.id),
  }));

  const addressedCount = actionsTracked.filter((a) => a.addressedInRound2).length;
  const totalActions = actionsTracked.length;
  const completionRate = totalActions > 0 ? Math.round((addressedCount / totalActions) * 100) : null;

  const sameDenominator =
    round1Summary.maxPossibleScore > 0 &&
    round1Summary.maxPossibleScore === round2Summary.maxPossibleScore;

  const totalDelta = sameDenominator
    ? Number((round2Summary.totalScore - round1Summary.totalScore).toFixed(2))
    : null;

  const averageDelta =
    round1Summary.averagePerRated !== null && round2Summary.averagePerRated !== null
      ? Number((round2Summary.averagePerRated - round1Summary.averagePerRated).toFixed(2))
      : null;

  return {
    teacherId: round1.teacherId,
    teacherName: round1.teacherName,
    round1Id: round1.id,
    round2Id: round2.id,
    round1Summary,
    round2Summary,
    totalDelta,
    averageDelta,
    criteria,
    actionsTracked,
    addressedCount,
    totalActions,
    completionRate,
  };
}

const escapeCell = (s: string): string => s.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();

/**
 * Xuất báo cáo SP7 dạng Markdown tiếng Việt (Phiếu dự giờ & minh chứng cải tiến chuyên môn).
 */
export function exportObservationMarkdown(
  obs: ObservationRecord,
  comparison?: RoundComparison | null
): string {
  const summary = calculateScoreSummary(obs.ratings);
  const validation = validateObservation(obs);
  const lines: string[] = [
    '# SP7 – Phiếu dự giờ & Minh chứng cải tiến chuyên môn (EduObservation)',
    '',
    `> **Lưu ý nguyên tắc:** ${RUBRIC_DISCLAIMER}`,
    '',
    '## 1. Thông tin chung',
    '',
    `- **Đơn vị:** ${SCHOOL_DEMO_NAME}`,
    `- **Cơ sở:** ${obs.campus}`,
    `- **Giáo viên được quan sát:** ${obs.teacherName} (\`${obs.teacherId}\`)`,
    `- **Lớp / Độ tuổi:** ${obs.className} (${obs.ageGroup})`,
    `- **Hoạt động dự giờ:** ${obs.activityTitle}`,
    `- **Lần dự giờ:** Lần ${obs.round}`,
    `- **Ngày dự giờ:** ${obs.date}`,
    `- **Người dự giờ:** ${obs.observerName}`,
    `- **Trạng thái phiếu:** ${STATUS_LABELS[obs.status]}`,
    `- **Phiên bản tiêu chí:** ${obs.rubricVersion}`,
    '',
    '## 2. Ghi nhận quan sát theo bộ tiêu chí mẫu nội bộ (4×5)',
    '',
    `- **Tổng điểm tiêu chí đã chấm:** ${summary.totalScore}/${summary.maxPossibleScore} (đã chấm ${summary.ratedCount}/${summary.totalCriteria} tiêu chí; tiêu chí bỏ trống không tính 0).`,
    summary.averagePerRated !== null ? `- **Trung bình trên tiêu chí đã chấm:** ${summary.averagePerRated}/5.` : '',
    '',
    '| Mã | Tiêu chí | Điểm (0–5) | Minh chứng định tính quan sát tại lớp |',
    '|---|---|---|---|',
    ...RUBRIC_CRITERIA.map((c) => {
      const r = obs.ratings.find((x) => x.criterionId === c.id);
      const scoreText = r && r.score !== null ? `${r.score}/5` : 'Chưa chấm (không tính 0)';
      const noteText = r?.evidenceNote ? escapeCell(r.evidenceNote) : '*(Chưa có ghi nhận)*';
      return `| ${c.code} | ${escapeCell(c.title)} | ${scoreText} | ${noteText} |`;
    }),
    '',
    '## 3. Phản hồi mang tính xây dựng & Hành động cải tiến',
    '',
    `- **Ghi nhận điểm mạnh:** ${obs.feedback.strengths || '*(Chưa ghi)*'}`,
    `- **Câu hỏi gợi mở trao đổi GV:** ${obs.feedback.questions || '*(Chưa ghi)*'}`,
    `- **Nhận xét chung:** ${obs.feedback.overallNote || '*(Chưa ghi)*'}`,
    '',
    '### Kế hoạch hành động cải tiến',
    '',
    ...(obs.improvementActions.length > 0
      ? obs.improvementActions.map(
          (a, i) => `${i + 1}. ${a.text} *(Mục tiêu: ${a.targetDate || 'chưa ấn định'})*`
        )
      : ['- Chưa có hành động cải tiến nào được giao.']),
    '',
    '## 4. Kiểm soát bảo vệ dữ liệu hình ảnh trẻ em (Luật 91/2025/QH15)',
    '',
    obs.hasChildPhoto
      ? obs.parentConsentVerified
        ? `- Đính kèm ảnh/video minh chứng: **Có** — Đã xác nhận phiếu đồng ý của cha mẹ/người giám hộ theo Luật 91/2025/QH15.${obs.childPhotoNote ? ` Ghi chú: ${obs.childPhotoNote}` : ''}`
        : '- Đính kèm ảnh/video minh chứng: **BỊ CHẶN** — Chưa có xác nhận phiếu đồng ý của phụ huynh theo Luật 91/2025/QH15.'
      : '- Đính kèm ảnh/video có mặt trẻ: **Không đính kèm** (ưu tiên ghi chép định tính bảo vệ quyền riêng tư của trẻ).',
    '',
  ];

  if (!validation.valid) {
    lines.push('### Cảnh báo kiểm tra hợp lệ');
    lines.push('');
    for (const err of validation.errors) {
      lines.push(`- [${err.code}] ${err.message}`);
    }
    lines.push('');
  }

  if (comparison) {
    lines.push('## 5. Đối chiếu tiến bộ Lần 1 → Lần 2');
    lines.push('');
    lines.push(
      `- **Lần 1:** ${comparison.round1Summary.totalScore}/${comparison.round1Summary.maxPossibleScore} (TB: ${comparison.round1Summary.averagePerRated ?? 'N/A'}/5) → **Lần 2:** ${comparison.round2Summary.totalScore}/${comparison.round2Summary.maxPossibleScore} (TB: ${comparison.round2Summary.averagePerRated ?? 'N/A'}/5).`
    );
    if (comparison.averageDelta !== null) {
      const sign = comparison.averageDelta > 0 ? '+' : '';
      lines.push(`- **Chênh lệch điểm trung bình/tiêu chí đã chấm:** ${sign}${comparison.averageDelta}.`);
    }
    lines.push(
      `- **Truy vết hành động cải tiến từ Lần 1:** ${comparison.addressedCount}/${comparison.totalActions} hành động đã thực hiện${comparison.completionRate !== null ? ` (${comparison.completionRate}%)` : ''}.`
    );
    lines.push('');
    lines.push('| Mã | Tiêu chí | Lần 1 | Lần 2 | Chênh lệch |');
    lines.push('|---|---|---|---|---|');
    for (const item of comparison.criteria) {
      const s1 = item.round1Score !== null ? `${item.round1Score}/5` : 'Chưa chấm';
      const s2 = item.round2Score !== null ? `${item.round2Score}/5` : 'Chưa chấm';
      const d =
        item.delta !== null ? `${item.delta > 0 ? '+' : ''}${item.delta}` : 'Không so sánh (thiếu tiêu chí)';
      lines.push(`| ${item.code} | ${escapeCell(item.title)} | ${s1} | ${s2} | ${d} |`);
    }
    lines.push('');
    lines.push('### Trạng thái hành động cải tiến từ Lần 1');
    lines.push('');
    for (const act of comparison.actionsTracked) {
      lines.push(`- [${act.addressedInRound2 ? 'x' : ' '}] ${act.text} *(Hạn: ${act.targetDate})*`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push(
    `Người dự giờ: ${obs.observerName} · Giáo viên: ${obs.teacherName} · PHT duyệt: ${obs.approvedBy ?? '____________'}`
  );

  return lines.filter((line, i, arr) => !(line === '' && arr[i - 1] === '')).join('\n') + '\n';
}
