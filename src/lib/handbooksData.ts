export type SchoolLevel = 'MN' | 'TH' | 'THCS' | 'THPT';
export type RaciCode = 'R' | 'A' | 'C' | 'I' | '—';

export interface RaciMatrixModel {
  id: string;
  level: SchoolLevel;
  domain: string;
  title: string;
  legalRef: string;
  roles: string[];
  rows: { step: string; codes: RaciCode[] }[];
  note: string;
}

export interface AdkarCase {
  level: SchoolLevel;
  levelLabel: string;
  title: string;
  context: string;
  bottleneck: 'A' | 'D' | 'K' | 'A2' | 'R';
  bottleneckLabel: string;
  dialogue: string[];
  plan7Days: string[];
}

export interface KotterPlan {
  level: SchoolLevel;
  levelLabel: string;
  initiative: string;
  kpiBeforeAfter: string;
  stages: {
    phase: string;
    steps: string;
    actions: string[];
    evidence: string;
  }[];
  quickWins: string[];
}

export const LEVEL_META: Record<SchoolLevel, string> = {
  MN: 'Mầm non',
  TH: 'Tiểu học',
  THCS: 'THCS',
  THPT: 'THPT',
};

/**
 * 16 MA TRẬN RACI MẪU TOÀN DIỆN CHO MỌI HOẠT ĐỘNG NHÀ TRƯỜNG Ở 4 CẤP HỌC
 * Quy tắc kiểm định: Mỗi hàng có DUY NHẤT 1 chữ A và ít nhất 1 chữ R.
 */
export const RACI_MATRICES: RaciMatrixModel[] = [
  // ==================== MẦM NON ====================
  {
    id: 'raci-mn-01',
    level: 'MN',
    domain: 'Bán trú & Dinh dưỡng',
    title: 'Quản lý bếp ăn bán trú, thực đơn và khẩu phần dinh dưỡng',
    legalRef: 'QĐ 1904/QĐ-BGDĐT · Quy định an toàn thực phẩm học đường',
    roles: ['Hiệu trưởng', 'PHT Bán trú', 'Y tế / Dinh dưỡng', 'Giáo viên lớp', 'Kế toán / Bếp'],
    rows: [
      { step: '1. Xây dựng thực đơn tuần cân đối dinh dưỡng', codes: ['I', 'A', 'R', 'C', 'C'] },
      { step: '2. Điểm danh báo suất ăn trước 08:30 hằng ngày', codes: ['I', 'A', 'I', 'R', 'R'] },
      { step: '3. Tiếp nhận thực phẩm, kiểm thực 3 bước & lưu mẫu', codes: ['I', 'A', 'R', 'I', 'R'] },
      { step: '4. Công khai thực đơn & khẩu phần trên kênh phụ huynh', codes: ['A', 'R', 'C', 'I', 'I'] },
      { step: '5. Đối soát chi phí ăn bán trú cuối tháng', codes: ['A', 'C', 'I', 'I', 'R'] },
    ],
    note: 'Phó Hiệu trưởng phụ trách bán trú chịu trách nhiệm điều hành hằng ngày (A ở bước 1–3); Hiệu trưởng chịu trách nhiệm cuối cùng về công khai và đối soát tài chính.',
  },
  {
    id: 'raci-mn-02',
    level: 'MN',
    domain: 'Chăm sóc & Sức khỏe trẻ',
    title: 'Theo dõi sức khỏe, biểu đồ tăng trưởng và an toàn trẻ trên phần mềm',
    legalRef: 'QĐ 1904/QĐ-BGDĐT · Luật 91/2025/QH15',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Nhân viên Y tế', 'Giáo viên lớp', 'Phụ huynh (I)'],
    rows: [
      { step: '1. Cân đo định kỳ và nhập chỉ số lên phần mềm', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '2. Tổng hợp danh sách trẻ suy dinh dưỡng / thừa cân', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '3. Trao đổi riêng 1-1 chế độ chăm sóc với gia đình', codes: ['I', 'A', 'C', 'R', 'I'] },
      { step: '4. Xử lý sơ cứu và lập biên bản khi có sự cố sức khỏe', codes: ['A', 'C', 'R', 'R', 'I'] },
      { step: '5. Lưu trữ hồ sơ sức khỏe bảo mật, phân quyền truy cập', codes: ['A', 'C', 'R', 'I', '—'] },
    ],
    note: 'Tuyệt đối không công khai tình trạng sức khỏe, cân nặng riêng của từng trẻ lên nhóm chung của lớp.',
  },
  {
    id: 'raci-mn-03',
    level: 'MN',
    domain: 'Tài chính & Minh bạch',
    title: 'Thu học phí, tiền ăn không dùng tiền mặt và công khai tài chính',
    legalRef: 'Nghị định 30/2020/NĐ-CP · Quy chế công khai tài chính',
    roles: ['Hiệu trưởng', 'PHT Phụ trách', 'Kế toán', 'Thủ quỹ / Văn thư', 'Giáo viên lớp'],
    rows: [
      { step: '1. Lập dự toán và thông báo mức thu đầu kỳ', codes: ['A', 'C', 'R', 'I', 'I'] },
      { step: '2. Phát hành mã thanh toán không tiền mặt theo từng trẻ', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '3. Gửi thông báo nhắc lịch đóng phí riêng cho từng PH', codes: ['I', 'A', 'C', 'I', 'R'] },
      { step: '4. Đối soát sao kê ngân hàng và xuất biên lai điện tử', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '5. Phê duyệt và công khai quyết toán thu chi định kỳ', codes: ['A', 'C', 'R', 'I', 'I'] },
    ],
    note: 'Tách bạch rõ người lập bảng thu (Kế toán) và người phê duyệt (Hiệu trưởng) để bảo đảm kiểm soát nội bộ.',
  },
  {
    id: 'raci-mn-04',
    level: 'MN',
    domain: 'Chuyên môn & Kết nối PH',
    title: 'Xây dựng kho học liệu Chơi mà học và truyền thông hình ảnh trẻ an toàn',
    legalRef: 'Luật 91/2025/QH15 · TT 18/2026/TT-BGDĐT',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng CM', 'Giáo viên lớp', 'Văn thư / CNTT'],
    rows: [
      { step: '1. Thu phiếu đồng thuận sử dụng hình ảnh trẻ đầu năm', codes: ['A', 'C', 'I', 'R', 'R'] },
      { step: '2. Biên soạn và chia sẻ học liệu số theo chủ đề tháng', codes: ['I', 'A', 'C', 'R', 'I'] },
      { step: '3. Thẩm định tính sư phạm và an toàn của học liệu số', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '4. Đăng tải hình ảnh hoạt động trên nhóm lớp kín', codes: ['I', 'A', 'C', 'R', 'I'] },
      { step: '5. Phân quyền và sao lưu kho học liệu dùng chung', codes: ['I', 'A', 'C', 'I', 'R'] },
    ],
    note: 'Hình ảnh trẻ chỉ đăng trên nhóm lớp kín đã có đồng thuận của phụ huynh; không gắn họ tên đầy đủ cùng số điện thoại.',
  },

  // ==================== TIỂU HỌC ====================
  {
    id: 'raci-th-01',
    level: 'TH',
    domain: 'Học vụ & Học bạ số',
    title: 'Triển khai Học bạ số và ký số định kỳ cấp Tiểu học',
    legalRef: 'TT 70/2026/TT-BGDĐT · TT 27/2020 (sửa đổi bởi TT 89/2026)',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng khối', 'GVCN / GVBM', 'Văn thư / CNTT'],
    rows: [
      { step: '1. Khởi tạo danh sách lớp và phân quyền tài khoản ký số', codes: ['A', 'C', 'I', 'I', 'R'] },
      { step: '2. Nhập nhận xét định kỳ và kết quả kiểm tra lên hệ thống', codes: ['I', 'A', 'C', 'R', 'I'] },
      { step: '3. Rà soát chéo sai sót chính tả, mức đạt và đối chiếu sổ gốc', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '4. Ký số xác nhận của giáo viên và ký số ban hành cấp trường', codes: ['A', 'C', 'I', 'R', 'R'] },
      { step: '5. Đồng bộ CSDL ngành và mở quyền tra cứu cho phụ huynh', codes: ['I', 'A', 'I', 'I', 'R'] },
    ],
    note: 'Theo Điều 22 Thông tư 70/2026, nhà trường phải ban hành quy chế nội bộ phân quyền rõ ràng khi chỉnh sửa học bạ số.',
  },
  {
    id: 'raci-th-02',
    level: 'TH',
    domain: 'Chuyên môn & Học liệu',
    title: 'Quản trị kho học liệu số dùng chung 5 khối và sinh hoạt chuyên môn',
    legalRef: 'TT 18/2026/TT-BGDĐT · QĐ 4725/QĐ-BGDĐT',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng khối', 'Giáo viên', 'CNTT / Thư viện'],
    rows: [
      { step: '1. Thiết lập cây thư mục dùng chung theo 5 khối và môn học', codes: ['I', 'A', 'C', 'I', 'R'] },
      { step: '2. Phân công soạn bài giảng số, phiếu học tập dùng chung', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '3. Góp ý chuyên môn và rà soát bản quyền học liệu', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '4. Tổ chức 15 phút bồi dưỡng đồng đẳng hằng tuần tại tổ', codes: ['I', 'C', 'A', 'R', 'I'] },
      { step: '5. Thống kê mức độ sử dụng và ghi nhận sáng kiến chia sẻ', codes: ['A', 'R', 'C', 'I', 'I'] },
    ],
    note: 'Chia sẻ học liệu dùng chung giúp giảm tải soạn bài trùng lặp giữa các giáo viên cùng khối.',
  },
  {
    id: 'raci-th-03',
    level: 'TH',
    domain: 'Tuyển sinh đầu cấp',
    title: 'Tổ chức tuyển sinh lớp 1 trực tuyến và xếp lớp minh bạch',
    legalRef: 'Quy chế tuyển sinh đầu cấp · Luật 91/2025/QH15',
    roles: ['Hiệu trưởng', 'PHT Phụ trách', 'Tổ Tuyển sinh', 'Văn thư / CNTT', 'GV hỗ trợ'],
    rows: [
      { step: '1. Ban hành kế hoạch, chỉ tiêu và hướng dẫn nộp trực tuyến', codes: ['A', 'R', 'C', 'R', 'I'] },
      { step: '2. Tiếp nhận hồ sơ trực tuyến và hỗ trợ phụ huynh tại trường', codes: ['I', 'A', 'R', 'C', 'R'] },
      { step: '3. Đối chiếu hồ sơ bản gốc và kiểm tra đúng tuyến', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '4. Phê duyệt và công bố danh sách trúng tuyển (đã ẩn SĐT)', codes: ['A', 'C', 'R', 'R', 'I'] },
      { step: '5. Nhập dữ liệu nhập học lên hệ thống quản lý nhà trường', codes: ['I', 'A', 'C', 'R', 'I'] },
    ],
    note: 'Danh sách công bố công khai tuyệt đối không kèm số điện thoại phụ huynh hoặc địa chỉ chi tiết.',
  },
  {
    id: 'raci-th-04',
    level: 'TH',
    domain: 'Điều hành & Báo cáo',
    title: 'Báo cáo tuần tinh gọn một biểu mẫu và theo dõi bán trú',
    legalRef: 'TT 15/2026/TT-BGDĐT (Điều 21)',
    roles: ['Hiệu trưởng', 'PHT Phụ trách', 'Tổ trưởng khối', 'GVCN', 'Văn thư'],
    rows: [
      { step: '1. Thiết kế 1 biểu mẫu báo cáo tuần thống nhất cho 5 khối', codes: ['I', 'A', 'C', 'I', 'R'] },
      { step: '2. Chốt sĩ số, suất ăn bán trú và tình hình tuần trước 16h Thứ 5', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '3. Kiểm tra khối chưa nộp và rà soát sai lệch số liệu', codes: ['I', 'A', 'C', 'I', 'R'] },
      { step: '4. Xuất bản tổng hợp tự động trình Ban Giám hiệu duyệt', codes: ['A', 'R', 'I', 'I', 'C'] },
      { step: '5. Lưu trữ điện tử trên thư mục chung (không in giấy trùng)', codes: ['I', 'A', 'I', 'I', 'R'] },
    ],
    note: 'Áp dụng nguyên tắc "Nhập một lần – Dùng nhiều nơi", chấm dứt tổng hợp thủ công từ tin nhắn.',
  },

  // ==================== THCS ====================
  {
    id: 'raci-thcs-01',
    level: 'THCS',
    domain: 'Học vụ & Đánh giá',
    title: 'Vận hành Sổ điểm điện tử và Học bạ số cấp THCS',
    legalRef: 'TT 22/2021 (sửa đổi bởi TT 89/2026) · TT 70/2026/TT-BGDĐT',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng CM', 'GVBM / GVCN', 'Văn thư / CNTT'],
    rows: [
      { step: '1. Phân công giảng dạy và cấp quyền nhập điểm theo lớp/môn', codes: ['A', 'R', 'C', 'I', 'R'] },
      { step: '2. Nhập điểm đánh giá thường xuyên, định kỳ đúng tiến độ', codes: ['I', 'A', 'C', 'R', 'I'] },
      { step: '3. Rà soát và xử lý yêu cầu đính chính điểm (có lưu vết)', codes: ['A', 'R', 'C', 'R', 'I'] },
      { step: '4. Tổng hợp học lực, rèn luyện và ký số Học bạ số', codes: ['A', 'C', 'I', 'R', 'R'] },
      { step: '5. Xuất báo cáo phổ điểm ẩn danh phục vụ họp chuyên môn', codes: ['I', 'A', 'C', 'I', 'R'] },
    ],
    note: 'Mọi thao tác sửa điểm sau thời điểm khóa sổ phải có phiếu đề nghị và được phê duyệt có lưu lịch sử hệ thống.',
  },
  {
    id: 'raci-thcs-02',
    level: 'THCS',
    domain: 'Khảo thí & Kiểm tra',
    title: 'Tổ chức kiểm tra định kỳ, ra đề chung và phân tích kết quả',
    legalRef: 'TT 22/2021/TT-BGDĐT · Quy chế chuyên môn nhà trường',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng CM', 'Giáo viên bộ môn', 'Khảo thí / Văn thư'],
    rows: [
      { step: '1. Xây dựng ma trận, bản đặc tả và ngân hàng câu hỏi đề chung', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '2. Thẩm định, bảo mật đề thi và phân công phòng thi/giám thị', codes: ['A', 'R', 'C', 'I', 'R'] },
      { step: '3. Tổ chức coi thi, thu bài và bàn giao niêm phong', codes: ['I', 'A', 'C', 'R', 'R'] },
      { step: '4. Chấm thi, nhập điểm và đối soát chéo bài kiểm tra', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '5. Phân tích tỷ lệ sai theo từng câu hỏi để điều chỉnh dạy học', codes: ['I', 'A', 'R', 'R', 'I'] },
    ],
    note: 'Bước 5 là trọng tâm của khảo thí thông minh: dùng dữ liệu câu sai nhiều để phụ đạo trúng lỗ hổng kiến thức.',
  },
  {
    id: 'raci-thcs-03',
    level: 'THCS',
    domain: 'Cơ sở vật chất & Thiết bị',
    title: 'Quản lý thiết bị dạy học, phòng bộ môn và phòng STEM/Thực hành',
    legalRef: 'Quy chế quản lý tài sản công · QĐ 4725/QĐ-BGDĐT',
    roles: ['Hiệu trưởng', 'PHT CSVC', 'Nhân viên Thiết bị', 'Tổ trưởng CM', 'Giáo viên'],
    rows: [
      { step: '1. Kiểm kê hiện trạng và đề xuất nhu cầu thiết bị năm học', codes: ['A', 'C', 'R', 'C', 'I'] },
      { step: '2. Nghiệm thu bàn giao và cập nhật sổ quản lý tài sản số', codes: ['A', 'C', 'R', 'I', 'I'] },
      { step: '3. Vận hành lịch đăng ký mượn – trả thiết bị trực tuyến', codes: ['I', 'A', 'R', 'I', 'R'] },
      { step: '4. Bảo trì định kỳ, báo hỏng và xử lý sự cố thiết bị', codes: ['I', 'A', 'R', 'C', 'C'] },
      { step: '5. Đề xuất thanh lý thiết bị hỏng và công khai tài sản', codes: ['A', 'R', 'R', 'I', 'I'] },
    ],
    note: 'Sổ đăng ký mượn thiết bị trực tuyến giúp tránh trùng lịch phòng thực hành và minh bạch tình trạng thiết bị.',
  },
  {
    id: 'raci-thcs-04',
    level: 'THCS',
    domain: 'Công tác chủ nhiệm & PH',
    title: 'Quản trị kênh kết nối phụ huynh, chuyên cần và tư vấn tâm lý học đường',
    legalRef: 'Luật 91/2025/QH15 · Quy tắc ứng xử văn hóa học đường',
    roles: ['Hiệu trưởng', 'PHT Phụ trách', 'GVCN', 'Tư vấn tâm lý / Đoàn Đội', 'Văn thư'],
    rows: [
      { step: '1. Ban hành Quy tắc nhóm công vụ và nhóm phụ huynh lớp', codes: ['A', 'R', 'C', 'I', 'R'] },
      { step: '2. Cập nhật chuyên cần và thông báo lịch học trên kênh 1 chiều', codes: ['I', 'A', 'R', 'I', 'I'] },
      { step: '3. Phát hiện sớm học sinh nghỉ liên tiếp hoặc có biểu hiện bất thường', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '4. Phối hợp trao đổi riêng 1-1 với gia đình và tư vấn hỗ trợ', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '5. Lưu hồ sơ hỗ trợ học sinh theo chế độ bảo mật riêng', codes: ['A', 'C', 'R', 'R', 'I'] },
    ],
    note: 'Hồ sơ tư vấn tâm lý và hoàn cảnh cá nhân học sinh là dữ liệu nhạy cảm, tuyệt đối chỉ phân quyền người trực tiếp hỗ trợ.',
  },

  // ==================== THPT ====================
  {
    id: 'raci-thpt-01',
    level: 'THPT',
    domain: 'Tuyển sinh & Tổ hợp môn',
    title: 'Tuyển sinh lớp 10 trực tuyến và tư vấn lựa chọn tổ hợp môn',
    legalRef: 'Chương trình GDPT 2018 · Quy chế tuyển sinh THPT',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ Tuyển sinh', 'Tổ trưởng CM', 'Văn thư / CNTT'],
    rows: [
      { step: '1. Công bố phương án tổ hợp môn và cổng đăng ký trực tuyến', codes: ['A', 'R', 'C', 'C', 'R'] },
      { step: '2. Tổ chức tư vấn chọn tổ hợp môn và định hướng nghề nghiệp', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '3. Tổng hợp nguyện vọng, phân tích dữ liệu cân đối sĩ số lớp', codes: ['I', 'A', 'R', 'C', 'R'] },
      { step: '4. Phê duyệt phương án xếp lớp và công bố kết quả minh bạch', codes: ['A', 'R', 'C', 'I', 'R'] },
      { step: '5. Đồng bộ hồ sơ nhập học vào hệ thống quản trị trường', codes: ['I', 'A', 'C', 'I', 'R'] },
    ],
    note: 'Dữ liệu nguyện vọng tổ hợp môn giúp Ban Giám hiệu cân đối định biên giáo viên bộ môn ngay từ tháng 7.',
  },
  {
    id: 'raci-thpt-02',
    level: 'THPT',
    domain: 'Ôn thi & Chất lượng',
    title: 'Tổ chức thi thử, phân tích phổ điểm và ôn thi tốt nghiệp THPT',
    legalRef: 'Quy chế thi tốt nghiệp THPT · QĐ 4725/QĐ-BGDĐT',
    roles: ['Hiệu trưởng', 'PHT Chuyên môn', 'Tổ trưởng CM', 'GV dạy lớp 12', 'Khảo thí / CNTT'],
    rows: [
      { step: '1. Lập kế hoạch thi thử và cấu trúc đề bám sát đề minh họa', codes: ['A', 'R', 'R', 'C', 'I'] },
      { step: '2. Chấm bài tự động và xuất bảng phân tích phổ điểm ẩn danh', codes: ['I', 'A', 'C', 'R', 'R'] },
      { step: '3. Phân loại nhóm chuyên đề yếu và cảnh báo nguy cơ điểm liệt', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '4. Điều chỉnh kế hoạch phụ đạo phân hóa theo năng lực học sinh', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '5. Báo cáo tiến độ cải thiện qua Dashboard định kỳ với BGH', codes: ['A', 'R', 'C', 'I', 'C'] },
    ],
    note: 'Dashboard theo dõi phổ điểm phải ghi rõ mẫu số thí sinh dự thi và không công khai xếp hạng cá nhân học sinh.',
  },
  {
    id: 'raci-thpt-03',
    level: 'THPT',
    domain: 'Hành chính & Văn phòng số',
    title: 'Vận hành văn phòng điện tử eOffice, ký số và lưu trữ hồ sơ số',
    legalRef: 'TT 15/2026/TT-BGDĐT · Nghị định 30/2020/NĐ-CP',
    roles: ['Hiệu trưởng', 'Phó Hiệu trưởng', 'Văn thư', 'Tổ trưởng CM', 'Kế toán / Nhân viên'],
    rows: [
      { step: '1. Tiếp nhận, phân loại và chuyển xử lý văn bản đến trên eOffice', codes: ['A', 'I', 'R', 'I', 'I'] },
      { step: '2. Soạn thảo dự thảo văn bản đúng thể thức NĐ 30/2020', codes: ['I', 'A', 'C', 'R', 'R'] },
      { step: '3. Kiểm tra thể thức, căn cứ pháp lý và trình ký số', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '4. Ký số ban hành và đóng dấu số của nhà trường', codes: ['A', 'I', 'R', 'I', 'I'] },
      { step: '5. Lưu trữ điện tử tập trung và sao lưu định kỳ 3-2-1', codes: ['I', 'A', 'R', 'I', 'C'] },
    ],
    note: 'Văn bản đã ký số phát hành hợp lệ trên eOffice không cần in thêm bản giấy lưu trùng.',
  },
  {
    id: 'raci-thpt-04',
    level: 'THPT',
    domain: 'An toàn thông tin & Tài chính',
    title: 'Quản trị an toàn thông tin, tài khoản trọng yếu và ứng phó sự cố',
    legalRef: 'Luật 91/2025/QH15 · NĐ 356/2025/NĐ-CP',
    roles: ['Hiệu trưởng', 'PHT Phụ trách', 'Quản trị CNTT', 'Kế toán / Văn thư', 'Toàn thể GV'],
    rows: [
      { step: '1. Ban hành Quy chế bảo mật, phân quyền và kích hoạt 2FA', codes: ['A', 'R', 'R', 'C', 'I'] },
      { step: '2. Rà soát và thu hồi quyền tài khoản khi nhân sự chuyển đi', codes: ['I', 'A', 'R', 'C', 'I'] },
      { step: '3. Thực hiện sao lưu 3-2-1 và kiểm thử phục hồi dữ liệu quý', codes: ['I', 'A', 'R', 'R', 'I'] },
      { step: '4. Tiếp nhận báo cáo và cách ly xử lý khi có sự cố lừa đảo/lộ lọt', codes: ['A', 'C', 'R', 'I', 'R'] },
      { step: '5. Tổng hợp báo cáo khắc phục sự cố và tập huấn phòng ngừa', codes: ['A', 'R', 'R', 'I', 'I'] },
    ],
    note: 'Mọi giáo viên đều là người thực hiện (R) ở bước phát hiện sớm và báo cáo kịp thời khi gặp dấu hiệu bất thường.',
  },
];

/**
 * SỔ TAY ADKAR TOÀN DIỆN – 5 BẬC & 4 KỊCH BẢN MẪU THEO 4 CẤP HỌC (DÙNG ĐỘC LẬP CHO CÁ NHÂN)
 */
export const ADKAR_STEPS = [
  {
    code: 'A',
    name: 'Awareness – Nhận thức',
    question: 'Giáo viên đã hiểu rõ VÌ SAO cần thay đổi cách làm hiện tại chưa?',
    sign: 'Thường nói: "Cách cũ vẫn đang làm tốt, sao phải đổi cho phức tạp?"',
    action: 'Chia sẻ bằng chứng thời gian thực tế đang bị lãng phí do nhập liệu lặp lại; không dùng mệnh lệnh chung chung.',
  },
  {
    code: 'D',
    name: 'Desire – Mong muốn',
    question: 'Giáo viên có thấy LỢI ÍCH THIẾT THỰC cho chính công việc của mình không?',
    sign: 'Thường nói: "Đổi sang phần mềm tôi lại phải làm thêm cả bản giấy, vất vả hơn."',
    action: 'Cam kết và thực hiện bãi bỏ ngay một biểu mẫu giấy trùng lặp để giáo viên cảm nhận rõ sự giảm tải.',
  },
  {
    code: 'K',
    name: 'Knowledge – Kiến thức',
    question: 'Giáo viên đã biết CÁCH THAO TÁC từng bước trên công cụ mới chưa?',
    sign: 'Thường nói: "Tôi ủng hộ nhưng chưa biết bấm vào mục nào, nhập theo thứ tự nào."',
    action: 'Cung cấp hướng dẫn 1 trang có ảnh chụp từng bước và video ngắn 2–3 phút xem lại bất cứ lúc nào.',
  },
  {
    code: 'A2',
    name: 'Ability – Khả năng thực hành',
    question: 'Giáo viên đã TỰ LÀM ĐƯỢC trên thực tế mà không sợ sai hỏng chưa?',
    sign: 'Thường nói: "Tôi xem hướng dẫn thì hiểu nhưng tự làm lại sợ bấm nhầm mất điểm học sinh."',
    action: 'Tạo môi trường bản nháp (dữ liệu giả) để thực hành thử; bố trí đồng nghiệp kèm 1-1 trong 15 phút tại tổ.',
  },
  {
    code: 'R',
    name: 'Reinforcement – Củng cố',
    question: 'Cách làm mới có được DUY TRÌ ổn định mà không quay lại thói quen cũ không?',
    sign: 'Thường lo ngại: "Tháng sau kiểm tra liệu có yêu cầu in lại toàn bộ sổ giấy không?"',
    action: 'Ghi nhận kịp thời nỗ lực của giáo viên/tổ chuyên môn và kiên quyết không thu lại hồ sơ giấy đã số hóa.',
  },
];

export const ADKAR_CASES: AdkarCase[] = [
  {
    level: 'MN',
    levelLabel: 'Mầm non',
    title: 'Hỗ trợ giáo viên mầm non chuyển sang nhập biểu đồ cân đo & sức khỏe điện tử',
    context: 'Cô giáo phụ trách lớp mẫu giáo lớn đã đồng thuận chủ trương giảm sổ tay viết tay nhưng lúng túng khi nhập số liệu trên ứng dụng và lo nhập nhầm cân nặng của trẻ.',
    bottleneck: 'K',
    bottleneckLabel: 'Nghẽn tại bậc K (Kiến thức) và A (Khả năng thực hành)',
    dialogue: [
      'Lãnh đạo mở đầu lắng nghe: "Cô đã rất ủng hộ việc giảm ghi chép sổ sức khỏe giấy; trong quá trình nhập thử tuần qua, thao tác nào khiến cô thấy băn khoăn nhất?"',
      'Xác nhận điểm nghẽn: Ghi nhận cụ thể thao tác chọn tháng đo và lưu biểu đồ chưa rõ ràng.',
      'Cam kết đồng hành: "Chiều nay em gửi cô video 2 phút quay đúng 3 bước nhập cân đo, và ngày mai tổ trưởng sẽ ngồi cùng cô nhập thử 5 trẻ đầu tiên trên bản nháp."',
    ],
    plan7Days: [
      'Ngày 1–2: Gửi hướng dẫn 3 bước có ảnh chụp màn hình rõ nút bấm và video 2 phút.',
      'Ngày 3–4: Tổ trưởng kèm 1-1 thực hành nhập thử 5 hồ sơ mẫu (không lo sai dữ liệu thật).',
      'Ngày 5–6: Giáo viên tự nhập cho lớp mình, có người hỗ trợ kiểm tra chéo sau khi hoàn tất.',
      'Ngày 7: Phó Hiệu trưởng xác nhận kết quả và bỏ hẳn sổ theo dõi sức khỏe viết tay trùng lặp.',
    ],
  },
  {
    level: 'TH',
    levelLabel: 'Tiểu học',
    title: 'Đồng hành cùng giáo viên chủ nhiệm ngại nhập nhận xét Học bạ số theo Thông tư 27',
    context: 'Giáo viên có thâm niên lo ngại phải gõ nhận xét cho 40 học sinh trên hệ thống mới sẽ chậm hơn viết tay và sợ sai sót sau khi khóa sổ.',
    bottleneck: 'D',
    bottleneckLabel: 'Nghẽn tại bậc D (Mong muốn) do lo tăng khối lượng việc',
    dialogue: [
      'Lãnh đạo đồng cảm: "Với lớp 40 học sinh, việc phải nhập nhận xét cẩn thận cho từng em tốn nhiều công sức; nhà trường triển khai Học bạ số là để giảm khâu chép lại sổ tổng hợp cuối năm."',
      'Chứng minh lợi ích trực tiếp: "Ngay khi hoàn thành trên Học bạ số, cô không phải viết tay quyển học bạ giấy hay nộp thêm bản bảng tổng hợp Excel như các năm trước."',
      'Hỗ trợ công cụ: "Tổ chuyên môn đã chuẩn bị sẵn ngân hàng câu nhận xét chuẩn Thông tư 27 và lịch hỗ trợ kỹ thuật tại phòng máy."',
    ],
    plan7Days: [
      'Ngày 1: Thông báo rõ bằng văn bản nội bộ việc bãi bỏ học bạ giấy trùng lặp khi đã ký số.',
      'Ngày 2–3: Chia sẻ bộ mẫu câu nhận xét phân hóa theo mức đạt để giáo viên tham khảo nhanh.',
      'Ngày 4–5: Tổ chức 20 phút thực hành nhập thử 3 học sinh ngay trong buổi sinh hoạt khối.',
      'Ngày 6–7: Rà soát chéo trước khi ký số và ghi nhận tiến độ của khối.',
    ],
  },
  {
    level: 'THCS',
    levelLabel: 'THCS',
    title: 'Tháo gỡ tâm lý giáo viên bộ môn khi tổ vẫn thu song song bảng điểm Excel và phần mềm',
    context: 'Một nhóm giáo viên bộ môn phản ứng vì đã nhập điểm lên hệ thống quản lý nhưng cuối tháng tổ trưởng vẫn yêu cầu gửi tệp Excel riêng để tổng hợp.',
    bottleneck: 'D',
    bottleneckLabel: 'Nghẽn tại bậc D (Mong muốn) và R (Củng cố) do quy trình làm trùng',
    dialogue: [
      'Lãnh đạo tiếp nhận thẳng thắn: "Phản ánh của thầy cô hoàn toàn xác đáng; việc bắt nhập điểm 2 nơi là lỗi quy trình quản lý, không phải lỗi của giáo viên."',
      'Giải pháp tức thời: "Từ tuần này, nhà trường thống nhất chỉ nhập điểm duy nhất trên hệ thống; tổ trưởng sẽ xuất báo cáo trực tiếp từ hệ thống thay vì thu tệp Excel của giáo viên."',
      'Đo lường giảm tải: "Sau 2 tuần, chúng ta sẽ cùng kiểm tra xem mỗi thầy cô tiết kiệm được bao nhiêu thời gian."',
    ],
    plan7Days: [
      'Ngày 1: Phó Hiệu trưởng thống nhất với toàn bộ Tổ trưởng chuyên môn chấm dứt thu tệp Excel trùng.',
      'Ngày 2–3: Hướng dẫn Tổ trưởng thao tác xuất báo cáo tổng hợp trực tiếp từ hệ thống trong 3 phút.',
      'Ngày 4–6: Giáo viên chỉ nhập điểm 1 lần duy nhất trên hệ thống.',
      'Ngày 7: Tổng kết phản hồi tại họp tổ, củng cố niềm tin vào quy trình mới.',
    ],
  },
  {
    level: 'THPT',
    levelLabel: 'THPT',
    title: 'Hỗ trợ giáo viên THPT tự tin sử dụng LMS giao bài và chấm trắc nghiệm tự động',
    context: 'Giáo viên đã được tập huấn chung đầu năm nhưng chưa đưa bài tập lên LMS vì sợ học sinh gặp lỗi kỹ thuật khi nộp bài và chưa quen đọc bảng thống kê.',
    bottleneck: 'A2',
    bottleneckLabel: 'Nghẽn tại bậc A (Khả năng thực hành thực tế)',
    dialogue: [
      'Lãnh đạo gợi mở: "Thầy đã nắm rất rõ cách tạo bài trên LMS; điều gì khiến thầy còn đắn đo khi áp dụng cho lớp 12 tuần tới?"',
      'Gỡ lo ngại thực tế: "Chúng ta không cần đưa toàn bộ bài kiểm tra lên ngay; tuần này thầy chỉ cần thử giao 1 bài ôn tập 10 câu không lấy điểm chính thức để cả thầy và trò làm quen."',
      'Bố trí hỗ trợ: "Nhóm nòng cốt CNTT sẽ trực hỗ trợ trực tiếp trong 15 phút đầu giờ nếu có trục trặc kỹ thuật."',
    ],
    plan7Days: [
      'Ngày 1–2: Tạo 1 bài ôn tập 10 câu trên lớp thử nghiệm cùng giáo viên nòng cốt.',
      'Ngày 3: Cho học sinh làm thử 10 phút tại lớp để xử lý ngay các lỗi đăng nhập.',
      'Ngày 4–5: Giáo viên xem bảng thống kê 2 câu học sinh sai nhiều nhất để chữa bài.',
      'Ngày 6–7: Rút kinh nghiệm và nhân rộng sang các lớp còn lại cùng khối.',
    ],
  },
];

/**
 * SỔ TAY KOTTER 8 BƯỚC TOÀN DIỆN – KHUNG TỔNG QUÁT & 4 KẾ HOẠCH TOÀN TRƯỜNG (DÙNG ĐỘC LẬP)
 */
export const KOTTER_FRAMEWORK = [
  {
    phase: 'Giai đoạn 1 · Tạo tâm thế sẵn sàng',
    step: 'Bước 1. Tạo tính cấp bách',
    doList: 'Công bố công khai số liệu thực tế về thời gian làm trùng lặp hoặc vướng mắc đang ảnh hưởng trực tiếp tới giáo viên và học sinh.',
    evidence: 'Bảng tổng hợp 3 điểm nghẽn có số liệu từ khảo sát hoặc tự đánh giá P1.',
    avoid: 'Chỉ đọc văn bản chỉ đạo cấp trên mà không liên hệ lợi ích thực tế của trường.',
  },
  {
    phase: 'Giai đoạn 1 · Tạo tâm thế sẵn sàng',
    step: 'Bước 2. Thành lập nhóm nòng cốt',
    doList: 'Chọn 3–5 thành viên uy tín chuyên môn, nhiệt tình (gồm đại diện BGH, Tổ trưởng, GV tích cực) làm nhóm dẫn dắt.',
    evidence: 'Quyết định/phân công nhóm nòng cốt kèm lịch hỗ trợ đồng nghiệp.',
    avoid: 'Chỉ giao toàn bộ cho 1 giáo viên Tin học hoặc nhân viên kỹ thuật.',
  },
  {
    phase: 'Giai đoạn 1 · Tạo tâm thế sẵn sàng',
    step: 'Bước 3. Xây dựng tầm nhìn & mục tiêu rõ ràng',
    doList: 'Diễn đạt mục tiêu đổi mới trong 1–2 câu dễ hiểu, gắn với tiêu chuẩn SMART và lợi ích giảm tải cụ thể.',
    evidence: 'Bản mục tiêu 1 trang nêu rõ đích đến sau 30 ngày, 1 học kỳ và 1 năm học.',
    avoid: 'Khẩu hiệu quá rộng, thiếu con số đo lường cụ thể.',
  },
  {
    phase: 'Giai đoạn 2 · Gắn kết và tạo đà',
    step: 'Bước 4. Truyền thông nhất quán, đơn giản',
    doList: 'Nhắc lại mục tiêu qua họp hội đồng, sinh hoạt tổ và kênh công vụ; giải đáp thẳng thắn mọi băn khoăn của giáo viên.',
    evidence: 'Thông báo ngắn gọn dưới 1 trang và bản hỏi – đáp các thắc mắc thường gặp.',
    avoid: 'Chỉ thông báo một lần đầu năm rồi không nhắc lại trong quá trình triển khai.',
  },
  {
    phase: 'Giai đoạn 2 · Gắn kết và tạo đà',
    step: 'Bước 5. Tháo gỡ rào cản và trao quyền',
    doList: 'Sửa ngay quy định nội bộ gây làm song song giấy và máy; cấp đủ tài khoản, hướng dẫn ngắn và lịch kèm 1-1.',
    evidence: 'Văn bản bãi bỏ biểu mẫu giấy trùng và bộ hướng dẫn 2–3 phút.',
    avoid: 'Yêu cầu đổi mới nhưng vẫn giữ nguyên toàn bộ thủ tục kiểm tra hồ sơ giấy cũ.',
  },
  {
    phase: 'Giai đoạn 2 · Gắn kết và tạo đà',
    step: 'Bước 6. Tạo thắng lợi ngắn hạn (30 ngày)',
    doList: 'Lựa chọn 1 việc nhỏ, dễ làm trên 1 tổ/khối thí điểm; hoàn thành trong 30 ngày và công bố số đo hiệu quả trước/sau.',
    evidence: 'Báo cáo so sánh thời gian/sai sót trước và sau 30 ngày của tổ thí điểm.',
    avoid: 'Đợi cuối năm học mới tổng kết khiến tập thể mất động lực giữa chừng.',
  },
  {
    phase: 'Giai đoạn 3 · Nhân rộng và duy trì',
    step: 'Bước 7. Củng cố thành quả và nhân rộng',
    doList: 'Dùng chính kết quả và chia sẻ thực tế của tổ thí điểm để nhân rộng sang các tổ, khối còn lại; tinh chỉnh quy trình cho gọn hơn.',
    evidence: 'Kế hoạch nhân rộng giai đoạn 2 dựa trên bài học thực tế từ tổ mẫu.',
    avoid: 'Tự mãn quá sớm sau thí điểm hoặc bỏ qua góp ý điều chỉnh từ giáo viên.',
  },
  {
    phase: 'Giai đoạn 3 · Nhân rộng và duy trì',
    step: 'Bước 8. Thể chế hóa thành văn hóa trường',
    doList: 'Cập nhật cách làm mới vào Quy chế nội bộ, Ma trận RACI, SOP 1 trang và đưa tiêu chí chia sẻ hỗ trợ vào thi đua.',
    evidence: 'Quy chế nội bộ cập nhật và quy trình chuẩn lưu hành ổn định qua nhiều năm.',
    avoid: 'Để quy trình phụ thuộc vào 1 cá nhân lãnh đạo, khi thay đổi nhân sự lại quay về cách cũ.',
  },
];

export const KOTTER_PLANS: KotterPlan[] = [
  {
    level: 'MN',
    levelLabel: 'Mầm non',
    initiative: 'Số hóa công khai thực đơn bán trú và thu phí không dùng tiền mặt toàn trường',
    kpiBeforeAfter: 'Giảm thời gian chốt suất ăn buổi sáng từ 45 phút xuống 10 phút; đạt trên 90% phụ huynh thanh toán không tiền mặt.',
    stages: [
      {
        phase: 'GĐ 1 · Tạo tâm thế (Tuần 1–2)',
        steps: 'Bước 1–3',
        actions: [
          'Thống kê thời gian giáo viên và kế toán đang mất khi thu tiền mặt và ghi sổ suất ăn.',
          'Thành lập nhóm nòng cốt gồm PHT Bán trú, Kế toán, Y tế và 2 tổ trưởng khối.',
          'Chốt mục tiêu: 100% lớp báo suất ăn qua biểu mẫu trước 08:30; thu phí qua mã thanh toán tự động.',
        ],
        evidence: 'Biên bản họp hội đồng và kế hoạch 1 trang.',
      },
      {
        phase: 'GĐ 2 · Tạo đà & Thắng lợi 30 ngày (Tuần 3–6)',
        steps: 'Bước 4–6',
        actions: [
          'Gửi hướng dẫn bằng hình ảnh dễ hiểu cho phụ huynh và bố trí bàn hỗ trợ trực tiếp giờ đón trẻ.',
          'Bãi bỏ sổ báo ăn viết tay song song tại 2 lớp thí điểm.',
          'Thắng lợi 30 ngày: Công bố kết quả 2 lớp thí điểm chốt suất ăn trong 8 phút, đối soát thu phí chính xác 100%.',
        ],
        evidence: 'Báo cáo kết quả 30 ngày của 2 lớp thí điểm.',
      },
      {
        phase: 'GĐ 3 · Nhân rộng & Duy trì (Tháng 2–3)',
        steps: 'Bước 7–8',
        actions: [
          'Nhân rộng ra 100% các nhóm lớp toàn trường với sự hỗ trợ của giáo viên lớp thí điểm.',
          'Ban hành SOP 1 trang và Ma trận RACI bán trú đưa vào quy chế hoạt động năm học.',
        ],
        evidence: 'Quy chế bán trú số và tỷ lệ duy trì ổn định cuối học kỳ.',
      },
    ],
    quickWins: [
      'Chốt suất ăn buổi sáng 100% qua 1 biểu mẫu duy nhất trước 08:30 (giảm 35 phút/ngày).',
      'Công khai thực đơn tuần kèm ảnh định lượng trên kênh thông báo 1 chiều cho phụ huynh.',
      'Thống nhất 1 mẫu sổ theo dõi sức khỏe số, bỏ sổ viết tay trùng lặp.',
    ],
  },
  {
    level: 'TH',
    levelLabel: 'Tiểu học',
    initiative: 'Triển khai 100% Học bạ số ký số và bãi bỏ bản in nháp toàn trường',
    kpiBeforeAfter: '100% học bạ khối 1–5 ký số đúng hạn; giảm 100% thời gian in, đóng dấu và chép tay sổ tổng hợp.',
    stages: [
      {
        phase: 'GĐ 1 · Tạo tâm thế (Tuần 1–2)',
        steps: 'Bước 1–3',
        actions: [
          'Công bố yêu cầu pháp lý Thông tư 70/2026 và số giờ giáo viên tiết kiệm được khi bỏ chép tay.',
          'Lập nhóm nòng cốt 5 giáo viên đại diện 5 khối cùng Văn thư/CNTT.',
          'Đặt mục tiêu SMART: Hoàn thành thí điểm ký số 100% tại khối 4 trong 30 ngày.',
        ],
        evidence: 'Quyết định nhóm nòng cốt và bảng phân công RACI Học bạ số.',
      },
      {
        phase: 'GĐ 2 · Tạo đà & Thắng lợi 30 ngày (Tuần 3–6)',
        steps: 'Bước 4–6',
        actions: [
          'Ban hành thông báo nội bộ chính thức bãi bỏ việc nộp học bạ giấy trùng đối với lớp đã ký số.',
          'Quay video hướng dẫn 2 phút các thao tác nhập nhận xét và ký số trên điện thoại/máy tính.',
          'Thắng lợi 30 ngày: Khối 4 hoàn tất ký số thử nghiệm 100% không sai sót, giảm 50% thời gian cuối kỳ.',
        ],
        evidence: 'Báo cáo kết quả thí điểm khối 4 và phản hồi giáo viên.',
      },
      {
        phase: 'GĐ 3 · Nhân rộng & Duy trì (Tháng 2–4)',
        steps: 'Bước 7–8',
        actions: [
          'Nhân rộng đồng bộ ra cả 5 khối; tổ chức rà soát chéo giữa các lớp trước thời điểm ký ban hành.',
          'Ban hành Quy chế phân quyền Học bạ số theo Điều 22 Thông tư 70/2026.',
        ],
        evidence: 'Quy chế Học bạ số và 100% học bạ đồng bộ CSDL ngành.',
      },
    ],
    quickWins: [
      'Xây dựng cây thư mục kho học liệu dùng chung 5 khối trên Drive (mỗi giáo viên đóng góp 2 bài mẫu).',
      'Chuyển báo cáo tuần của 5 khối sang 1 biểu mẫu duy nhất.',
      'Thí điểm ký số Học bạ số trọn vẹn tại 1 khối trước khi nhân toàn trường.',
    ],
  },
  {
    level: 'THCS',
    levelLabel: 'THCS',
    initiative: 'Chuẩn hóa Báo cáo tuần một lần và Kho đề kiểm tra dùng chung các tổ chuyên môn',
    kpiBeforeAfter: 'Thời gian tổng hợp báo cáo tuần giảm từ 120 phút xuống dưới 20 phút; 100% tổ dùng chung 1 kho đề và học liệu.',
    stages: [
      {
        phase: 'GĐ 1 · Tạo tâm thế (Tuần 1–2)',
        steps: 'Bước 1–3',
        actions: [
          'Chỉ rõ thực trạng nhập liệu trùng giữa nhóm Zalo, tệp Excel và báo cáo Word hằng tuần.',
          'Lập nhóm nòng cốt gồm PHT Chuyên môn và các Tổ trưởng chuyên môn.',
          'Chốt mục tiêu: 100% tổ nộp báo cáo qua 1 biểu mẫu; xây dựng kho đề kiểm tra chuẩn hóa.',
        ],
        evidence: 'Phiếu khảo sát thời gian làm báo cáo trước cải tiến.',
      },
      {
        phase: 'GĐ 2 · Tạo đà & Thắng lợi 30 ngày (Tuần 3–6)',
        steps: 'Bước 4–6',
        actions: [
          'Chấm dứt yêu cầu gửi báo cáo qua tin nhắn Zalo hoặc tệp Word rời.',
          'Bố trí 15 phút sinh hoạt tổ hướng dẫn nộp biểu mẫu và chia sẻ bài giảng lên kho chung.',
          'Thắng lợi 30 ngày: 5/5 tổ nộp báo cáo đúng hạn, PHT xuất báo cáo tổng hợp trong 15 phút.',
        ],
        evidence: 'Bảng đo thời gian trước/sau và đường dẫn kho học liệu các tổ.',
      },
      {
        phase: 'GĐ 3 · Nhân rộng & Duy trì (Tháng 2–3)',
        steps: 'Bước 7–8',
        actions: [
          'Mở rộng áp dụng biểu mẫu tự động sang lịch dự giờ và theo dõi phòng thí nghiệm/thiết bị.',
          'Ban hành SOP 1 trang cho báo cáo tuần và đưa vào quy chế chuyên môn.',
        ],
        evidence: 'Bộ SOP 1 trang và kết quả duy trì ổn định suốt học kỳ.',
      },
    ],
    quickWins: [
      'Thống nhất 1 biểu mẫu báo cáo tuần duy nhất cho 100% tổ chuyên môn.',
      'Bãi bỏ thu bảng điểm Excel rời của giáo viên bộ môn khi đã nhập trên hệ thống.',
      'Thiết lập lịch đăng ký mượn thiết bị và phòng thực hành trực tuyến.',
    ],
  },
  {
    level: 'THPT',
    levelLabel: 'THPT',
    initiative: 'Xây dựng Học vụ không giấy (eOffice ký số) và Dashboard theo dõi ôn thi tốt nghiệp',
    kpiBeforeAfter: '95% văn bản nội bộ ký số không in giấy; 100% tổ khối 12 theo dõi phổ điểm và nguy cơ điểm liệt trên Dashboard.',
    stages: [
      {
        phase: 'GĐ 1 · Tạo tâm thế (Tuần 1–2)',
        steps: 'Bước 1–3',
        actions: [
          'Công bố chi phí giấy in hằng năm và yêu cầu nâng cao chất lượng ôn thi tốt nghiệp dựa trên dữ liệu.',
          'Thành lập Ban triển khai gồm BGH, Văn thư, Quản trị CNTT và Tổ trưởng các môn thi tốt nghiệp.',
          'Chốt mục tiêu: Chuyển 100% kế hoạch tuần, công văn nội bộ sang ký số; dựng Dashboard phổ điểm thi thử.',
        ],
        evidence: 'Kế hoạch triển khai 1 học kỳ và Ma trận RACI eOffice.',
      },
      {
        phase: 'GĐ 2 · Tạo đà & Thắng lợi 30 ngày (Tuần 3–6)',
        steps: 'Bước 4–6',
        actions: [
          'Cấp đủ chữ ký số cá nhân/tổ chức và hướng dẫn trình ký trong 3 bước.',
          'Bãi bỏ yêu cầu in hồ sơ kế hoạch bài dạy đã được duyệt điện tử theo Điều 21 Thông tư 15/2026.',
          'Thắng lợi 30 ngày: Kỳ thi thử đợt 1 xuất Dashboard phổ điểm ẩn danh sau 24 giờ, chỉ rõ 3 chuyên đề cần ôn gấp.',
        ],
        evidence: 'Dashboard thi thử đợt 1 và thống kê văn bản ký số tháng đầu.',
      },
      {
        phase: 'GĐ 3 · Nhân rộng & Duy trì (Tháng 2–4)',
        steps: 'Bước 7–8',
        actions: [
          'Tích hợp theo dõi phổ điểm qua 3 đợt thi thử để đo lường tiến bộ thực chất của từng nhóm học sinh.',
          'Thể chế hóa quy trình eOffice, sao lưu 3-2-1 và bảo mật 2FA vào Quy chế cơ quan.',
        ],
        evidence: 'Quy chế văn phòng số và báo cáo cải thiện điểm thi thử.',
      },
    ],
    quickWins: [
      'Duyệt kế hoạch bài dạy và lịch công tác 100% trên môi trường điện tử, không in giấy.',
      'Xuất Dashboard phân tích phổ điểm thi thử lớp 12 trong vòng 24 giờ sau khi chấm.',
      'Kích hoạt xác thực 2 lớp (2FA) cho 100% tài khoản quản trị và thư điện tử công vụ.',
    ],
  },
];
