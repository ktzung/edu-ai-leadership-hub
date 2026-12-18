/**
 * Danh mục hệ thống số nhà trường (góc nhìn cán bộ quản lý) kèm câu lệnh tổng
 * có tham số để giáo viên tùy chỉnh rồi sao chép vào tác tử AI lập trình.
 *
 * Quy ước tham số:
 *  - Tham số chung (dùng cho mọi hệ thống): xem GLOBAL_PARAMS.
 *  - Tham số riêng: khai báo trong `params` của từng hệ thống, dùng dạng {{khoa}}.
 *  - {{yeu_cau_cap_hoc}} được thay bằng ghi chú theo cấp học đang chọn.
 */

export type LevelKey = 'MN' | 'TH' | 'THCS' | 'THPT';

export interface SysParam { key: string; label: string; defaultVal: string }

export interface SchoolSystem {
  id: string;
  name: string;
  domain: DomainKey;
  icon: string; // đường SVG 24x24, nét
  wave: 1 | 2 | 3;
  effort: 'Thấp' | 'Trung bình' | 'Cao';
  levels: LevelKey[];
  purpose: string;
  users: string[];
  /** Kiểm tra trước khi xây: tránh trùng hệ thống chính thức của ngành. */
  checkFirst: string;
  problem: string;
  goals: string[];
  roles: string[];
  mvp: string[];
  later: string[];
  data: string[];
  levelNotes: Partial<Record<LevelKey, string>>;
  privacy: string[];
  legal: string[];
  acceptance: string[];
  params: SysParam[];
}

export type DomainKey = 'congkhai' | 'chuyenmon' | 'dieuhanh' | 'doingu' | 'antoan';

export const DOMAINS: Record<DomainKey, { label: string; color: string; desc: string }> = {
  congkhai: { label: 'Công khai & Kết nối', color: '#0d9488', desc: 'Kênh thông tin chính thức với phụ huynh, cộng đồng và cơ quan quản lý.' },
  chuyenmon: { label: 'Chuyên môn & Dạy học', color: '#2563eb', desc: 'Kế hoạch bài dạy, học liệu, kiểm tra đánh giá và theo dõi học sinh.' },
  dieuhanh: { label: 'Điều hành & Hành chính', color: '#0f294a', desc: 'Văn bản, báo cáo, giao việc, lịch và tài sản dùng chung.' },
  doingu: { label: 'Phát triển đội ngũ', color: '#d97706', desc: 'Năng lực số giáo viên, dự giờ và sinh hoạt chuyên môn.' },
  antoan: { label: 'Đời sống học đường & An toàn', color: '#be123c', desc: 'Bán trú, an toàn dữ liệu và tra cứu quy chế nội bộ.' },
};

export const WAVES: Record<1 | 2 | 3, { label: string; desc: string }> = {
  1: { label: 'Giai đoạn 1 · Nền tảng (tháng 1–3)', desc: 'Kênh công khai, văn bản, báo cáo và bảo vệ dữ liệu: tạo nền cho mọi hệ thống sau.' },
  2: { label: 'Giai đoạn 2 · Vận hành chuyên môn (tháng 4–6)', desc: 'Số hóa hoạt động của tổ chuyên môn và theo dõi học sinh.' },
  3: { label: 'Giai đoạn 3 · Nâng cao (tháng 7–12)', desc: 'Khai thác dữ liệu, phát triển đội ngũ và các tiện ích chuyên biệt.' },
};

export const LEVEL_LABEL: Record<LevelKey, string> = { MN: 'Mầm non', TH: 'Tiểu học', THCS: 'THCS', THPT: 'THPT' };

export const GLOBAL_PARAMS: SysParam[] = [
  { key: 'ten_truong', label: 'Tên trường', defaultVal: 'Trường THCS Minh Họa' },
  { key: 'dia_ban', label: 'Địa bàn', defaultVal: 'xã Minh Họa, tỉnh Nghệ An' },
  { key: 'quy_mo', label: 'Quy mô', defaultVal: '24 lớp, 900 học sinh, 55 cán bộ, giáo viên, nhân viên' },
  { key: 'nguoi_van_hanh', label: 'Người vận hành sau bàn giao', defaultVal: '01 giáo viên Tin học kiêm nhiệm' },
  { key: 'ngan_sach', label: 'Ngân sách', defaultVal: 'không phát sinh chi phí bản quyền; tận dụng tài khoản sẵn có của trường' },
  { key: 'thoi_han', label: 'Thời hạn hoàn thành bản đầu tiên', defaultVal: '4 tuần' },
];

export const TECH_OPTIONS = [
  'Google Workspace cho Giáo dục (Google Sheets, Apps Script, Google Sites, Google Drive)',
  'Microsoft 365 cho Giáo dục (SharePoint, Lists, Power Apps, OneDrive)',
  'Trang web tĩnh (HTML, CSS, JavaScript) kết hợp Google Sheets làm cơ sở dữ liệu',
  'Mã nguồn mở tự lưu trữ trên máy chủ của trường (ví dụ WordPress, Moodle)',
  'Tác tử AI đề xuất phương án phù hợp nhất, có so sánh chi phí và độ khó vận hành',
];

const P = (key: string, label: string, defaultVal: string): SysParam => ({ key, label, defaultVal });

export const SYSTEMS: SchoolSystem[] = [
  // ───────────── A. CÔNG KHAI & KẾT NỐI ─────────────
  {
    id: 'S01', name: 'Website nhà trường', domain: 'congkhai', wave: 1, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M3 4h18v16H3zM3 9h18M7 6.5h.01M10 6.5h.01M7 13h6m-6 3h4M16 13h2v3h-2z',
    purpose: 'Kênh thông tin chính thức: tin tức, công khai theo quy định, tuyển sinh, liên hệ.',
    users: ['Ban giám hiệu', 'Tổ Văn phòng', 'Phụ huynh, cộng đồng'],
    checkFirst: 'Kiểm tra trường đã có tên miền và trang thông tin do Sở Giáo dục hoặc địa phương cấp chưa; nếu có, chỉ bổ sung chuyên mục còn thiếu.',
    problem: 'Thông tin của trường đang phân tán trên mạng xã hội, khó tra cứu; các nội dung công khai bắt buộc chưa được cập nhật đúng hạn. Trường cần một website chính thức tại địa chỉ {{ten_mien}}.',
    goals: [
      'Phụ huynh tìm được thông tin cần thiết trong không quá 3 lần bấm.',
      'Đăng đầy đủ, đúng hạn các nội dung công khai bắt buộc; có lịch nhắc cập nhật.',
      'Cán bộ văn phòng tự đăng bài mà không cần biết lập trình.',
    ],
    roles: [
      'Quản trị (Hiệu trưởng hoặc người được ủy quyền): duyệt bài, quản lý tài khoản.',
      'Biên tập viên ({{so_bien_tap}} người): soạn bài, gửi duyệt.',
      'Khách truy cập: chỉ xem.',
    ],
    mvp: [
      'Các chuyên mục: Giới thiệu; Tin tức – Sự kiện; Công khai; Tuyển sinh; Thông báo; Thư viện ảnh; Liên hệ.',
      'Chuyên mục Công khai chia theo nhóm nội dung, mỗi mục ghi rõ ngày đăng và năm học.',
      'Quy trình soạn bài → duyệt → đăng; lưu lịch sử chỉnh sửa.',
      'Trang Liên hệ có bản đồ, số điện thoại, giờ làm việc và biểu mẫu góp ý (có chống thư rác).',
      'Màu chủ đạo {{mau_chu_dao}}, logo trường, giao diện tốt trên điện thoại.',
    ],
    later: ['Tìm kiếm toàn trang', 'Lịch sự kiện năm học', 'Liên kết sang cổng phụ huynh và hệ thống tuyển sinh', 'Thống kê lượt truy cập'],
    data: ['Bài viết (tiêu đề, chuyên mục, nội dung, ảnh, người soạn, người duyệt, ngày đăng)', 'Văn bản công khai (nhóm, năm học, tệp đính kèm, hạn cập nhật)', 'Góp ý (họ tên, liên hệ, nội dung, trạng thái xử lý)'],
    levelNotes: {
      MN: 'Ưu tiên chuyên mục thực đơn tuần, hoạt động của trẻ (ảnh không lộ khuôn mặt rõ nét khi chưa có đồng ý của cha mẹ), lịch đón trả trẻ.',
      TH: 'Ưu tiên thời khóa biểu, câu lạc bộ, hoạt động trải nghiệm và thông báo bán trú.',
      THCS: 'Ưu tiên tuyển sinh lớp 6, kế hoạch kiểm tra định kỳ, thành tích học sinh (chỉ đăng khi có đồng ý).',
      THPT: 'Ưu tiên tuyển sinh lớp 10, tư vấn hướng nghiệp, lịch thi và thông tin tốt nghiệp.',
    },
    privacy: ['Không đăng danh sách học sinh kèm ngày sinh, địa chỉ, số điện thoại.', 'Ảnh học sinh chỉ đăng khi cha mẹ đã đồng ý bằng văn bản.'],
    legal: ['Thông tư 09/2024/TT-BGDĐT quy định công khai trong hoạt động của cơ sở giáo dục (đối chiếu danh mục và thời điểm công khai).'],
    acceptance: ['Biên tập viên đăng được một bài có ảnh trong dưới 10 phút theo hướng dẫn.', 'Mỗi nhóm nội dung công khai có ít nhất một văn bản mẫu và ngày cập nhật.', 'Điểm kiểm tra hiệu năng và khả năng tiếp cận trên điện thoại đạt từ 85/100 trở lên.'],
    params: [P('ten_mien', 'Tên miền dự kiến', 'thcsminhhoa.edu.vn'), P('so_bien_tap', 'Số biên tập viên', '3'), P('mau_chu_dao', 'Màu chủ đạo', 'xanh dương đậm và trắng')],
  },
  {
    id: 'S02', name: 'Cổng kết nối phụ huynh', domain: 'congkhai', wave: 2, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M16 14a5 5 0 0 1 6 6',
    purpose: 'Một đầu mối gửi thông báo, nhận phản hồi, xin nghỉ phép và khảo sát phụ huynh.',
    users: ['Giáo viên chủ nhiệm', 'Ban giám hiệu', 'Phụ huynh'],
    checkFirst: 'Nếu phần mềm quản lý trường học đang dùng đã có kênh liên lạc với phụ huynh, chỉ xây phần còn thiếu (khảo sát, tổng hợp phản hồi).',
    problem: 'Thông báo gửi qua nhiều nhóm nhắn tin, không biết phụ huynh đã đọc hay chưa; đơn xin nghỉ học và ý kiến phản hồi không được tổng hợp. Trường cần một cổng thống nhất cho {{so_phu_huynh}} phụ huynh.',
    goals: ['Biết chính xác tỷ lệ phụ huynh đã xác nhận đọc mỗi thông báo.', 'Đơn xin nghỉ được giáo viên chủ nhiệm xử lý trong ngày.', 'Phản hồi được phân loại và trả lời trong {{han_tra_loi}}.'],
    roles: ['Ban giám hiệu: gửi thông báo toàn trường, xem báo cáo tổng hợp.', 'Giáo viên chủ nhiệm: gửi thông báo lớp, duyệt đơn nghỉ, trả lời phản hồi của lớp mình.', 'Phụ huynh: chỉ xem thông tin của con mình, gửi đơn và phản hồi.'],
    mvp: ['Thông báo theo phạm vi toàn trường hoặc từng lớp, có nút “Đã đọc”.', 'Biểu mẫu xin nghỉ học: ngày, lý do, tệp đính kèm; trạng thái chờ duyệt/đã duyệt.', 'Hộp phản hồi có phân loại (học tập, bán trú, cơ sở vật chất, khác) và theo dõi trạng thái.', 'Khảo sát nhanh 3–5 câu, xem kết quả dạng biểu đồ.', 'Đăng nhập phụ huynh bằng {{cach_dang_nhap}}.'],
    later: ['Nhắc lịch họp phụ huynh', 'Kết nối thông báo qua ứng dụng nhắn tin chính thức của trường', 'Báo cáo mức độ tương tác theo lớp'],
    data: ['Thông báo (phạm vi, nội dung, người gửi, thời điểm)', 'Xác nhận đọc (mã phụ huynh, thời điểm)', 'Đơn nghỉ học (mã học sinh, ngày, lý do, trạng thái)', 'Phản hồi (loại, nội dung, người xử lý, kết quả)'],
    levelNotes: {
      MN: 'Bổ sung mục đăng ký đón muộn, dặn dò sức khỏe và thuốc; thông báo bằng hình ảnh, ít chữ.',
      TH: 'Bổ sung nhận xét định kỳ của giáo viên và thông báo bán trú.',
      THCS: 'Bổ sung lịch kiểm tra, thông báo nề nếp; học sinh không truy cập tài khoản của phụ huynh.',
      THPT: 'Bổ sung lịch thi, tư vấn chọn tổ hợp môn và hướng nghiệp.',
    },
    privacy: ['Phụ huynh chỉ thấy dữ liệu của con mình; giáo viên chỉ thấy lớp mình phụ trách.', 'Không hiển thị số điện thoại phụ huynh cho phụ huynh khác.'],
    legal: [],
    acceptance: ['Phụ huynh A không thể xem đơn hoặc phản hồi của phụ huynh B (kiểm thử bằng 2 tài khoản mẫu).', 'Báo cáo tỷ lệ đã đọc hiển thị đúng với dữ liệu mẫu 3 lớp.'],
    params: [P('so_phu_huynh', 'Số phụ huynh', '900'), P('han_tra_loi', 'Hạn trả lời phản hồi', '2 ngày làm việc'), P('cach_dang_nhap', 'Cách đăng nhập', 'mã học sinh và mã xác thực gửi qua tin nhắn')],
  },
  {
    id: 'S03', name: 'Hệ thống tuyển sinh trực tuyến', domain: 'congkhai', wave: 2, effort: 'Cao', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4M9 18h6',
    purpose: 'Nhận hồ sơ, kiểm tra điều kiện, thông báo kết quả tuyển sinh minh bạch.',
    users: ['Hội đồng tuyển sinh', 'Tổ Văn phòng', 'Phụ huynh, thí sinh'],
    checkFirst: 'Nhiều địa phương đã có cổng tuyển sinh tập trung của Sở Giáo dục. Chỉ xây khi địa phương cho phép trường tự tổ chức, hoặc dùng làm công cụ hỗ trợ nội bộ.',
    problem: 'Mùa tuyển sinh phụ huynh xếp hàng nộp hồ sơ giấy; việc đối chiếu tuyến, độ tuổi tốn nhiều công. Trường cần hỗ trợ tuyển sinh {{khoi_tuyen}} với chỉ tiêu {{chi_tieu}}.',
    goals: ['Phụ huynh nộp hồ sơ và tra cứu trạng thái trực tuyến.', 'Hội đồng lọc hồ sơ theo điều kiện, phát hiện hồ sơ trùng.', 'Công bố kết quả đúng thời gian theo kế hoạch.'],
    roles: ['Chủ tịch hội đồng: phê duyệt danh sách, công bố kết quả.', 'Thư ký, cán bộ tiếp nhận: kiểm tra hồ sơ, yêu cầu bổ sung.', 'Phụ huynh: nộp hồ sơ, tra cứu trạng thái của hồ sơ mình.'],
    mvp: ['Trang thông tin tuyển sinh: kế hoạch, chỉ tiêu, tuyến, mốc thời gian.', 'Biểu mẫu đăng ký có kiểm tra định dạng, tải minh chứng.', 'Mã hồ sơ để tra cứu trạng thái (đã nhận, cần bổ sung, đủ điều kiện, trúng tuyển).', 'Bảng quản lý hồ sơ có lọc theo tuyến, độ tuổi, trạng thái; cảnh báo hồ sơ trùng.', 'Xuất danh sách ra bảng tính theo mẫu báo cáo {{mau_bao_cao}}.'],
    later: ['Đặt lịch hẹn nộp bản gốc', 'Thống kê theo thời gian thực cho Ban giám hiệu', 'Gửi kết quả tự động qua thư điện tử hoặc tin nhắn'],
    data: ['Hồ sơ (mã hồ sơ, thông tin học sinh, thông tin cha mẹ, nơi cư trú, minh chứng)', 'Trạng thái và lịch sử xử lý', 'Kết quả xét tuyển'],
    levelNotes: {
      MN: 'Điều kiện theo độ tuổi và nhóm lớp; ưu tiên trẻ 5 tuổi theo kế hoạch của địa phương.',
      TH: 'Tuyển sinh lớp 1 theo tuyến cư trú; đối chiếu năm sinh.',
      THCS: 'Tuyển sinh lớp 6 theo tuyến; có thể có tiêu chí xét tuyển riêng do địa phương quy định.',
      THPT: 'Tuyển sinh lớp 10 theo quy chế và kế hoạch của Sở; xử lý nguyện vọng và điểm xét tuyển.',
    },
    privacy: ['Minh chứng cư trú, giấy khai sinh là dữ liệu cá nhân: giới hạn quyền xem cho cán bộ tiếp nhận; xóa bản sao sau thời hạn lưu trữ quy định.', 'Trang tra cứu chỉ trả kết quả khi nhập đúng mã hồ sơ và ngày sinh.'],
    legal: ['Quy chế tuyển sinh hiện hành của Bộ Giáo dục và Đào tạo và kế hoạch tuyển sinh năm học của địa phương.'],
    acceptance: ['Nộp thử 30 hồ sơ mẫu, trong đó 3 hồ sơ trùng: hệ thống cảnh báo đủ 3.', 'Danh sách xuất ra khớp mẫu báo cáo, không sai lệch cột.'],
    params: [P('khoi_tuyen', 'Khối tuyển sinh', 'lớp 6'), P('chi_tieu', 'Chỉ tiêu', '270 học sinh (6 lớp)'), P('mau_bao_cao', 'Mẫu báo cáo cần xuất', 'mẫu danh sách trúng tuyển của Sở Giáo dục và Đào tạo')],
  },

  // ───────────── B. CHUYÊN MÔN & DẠY HỌC ─────────────
  {
    id: 'S04', name: 'Hệ thống quản lý và chia sẻ kế hoạch bài dạy', domain: 'chuyenmon', wave: 2, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5',
    purpose: 'Nộp, duyệt, lưu phiên bản và chia sẻ kế hoạch bài dạy (giáo án) theo tổ chuyên môn.',
    users: ['Giáo viên', 'Tổ trưởng chuyên môn', 'Phó hiệu trưởng chuyên môn'],
    checkFirst: 'Thống nhất mẫu kế hoạch bài dạy đang áp dụng (theo hướng dẫn của Bộ và Sở) trước khi xây; hệ thống không thay đổi mẫu này.',
    problem: 'Kế hoạch bài dạy nộp qua nhiều kênh, khó biết ai đã nộp, ai đã duyệt; bài hay không được chia sẻ trong tổ. Trường có {{so_to}} tổ chuyên môn cần một nơi quản lý thống nhất.',
    goals: ['Tổ trưởng thấy ngay tình trạng nộp, duyệt của từng giáo viên theo tuần.', 'Mỗi kế hoạch bài dạy có lịch sử phiên bản và ý kiến góp ý.', 'Giáo viên tìm được kế hoạch bài dạy mẫu theo khối, môn, bài trong 1 phút.'],
    roles: ['Giáo viên: tải lên, sửa, xem góp ý, chia sẻ bài của mình.', 'Tổ trưởng: duyệt hoặc trả lại có góp ý cho giáo viên trong tổ.', 'Phó hiệu trưởng chuyên môn: xem toàn trường, thống kê, chọn bài tiêu biểu.'],
    mvp: ['Tải lên kế hoạch bài dạy kèm thông tin: khối, môn, bài, tuần, hình thức (văn bản, trình chiếu, học liệu kèm theo).', 'Trạng thái: Bản nháp → Chờ duyệt → Đã duyệt hoặc Cần chỉnh sửa; hạn nộp {{han_nop}}.', 'Góp ý trực tiếp kèm phiên bản; giữ toàn bộ lịch sử phiên bản.', 'Thư viện chia sẻ: lọc theo khối, môn, bài; gắn nhãn “Bài tiêu biểu của tổ”.', 'Bảng tổng hợp theo tuần cho tổ trưởng và Ban giám hiệu.', 'Mục khai báo mức độ sử dụng AI trong bài (không dùng, hỗ trợ ý tưởng, hỗ trợ soạn, có thẩm định).'],
    later: ['Kiểm tra đạo văn đơn giản giữa các bài trong kho', 'Gợi ý bài liên quan', 'Xuất hồ sơ chuyên môn cuối kỳ', 'Kết nối sinh hoạt chuyên môn theo nghiên cứu bài học'],
    data: ['Kế hoạch bài dạy (mã, khối, môn, bài, tuần, tác giả, tệp, phiên bản, mức độ sử dụng AI)', 'Lượt duyệt (người duyệt, kết quả, góp ý, thời điểm)', 'Nhãn chia sẻ và lượt sử dụng lại'],
    levelNotes: {
      MN: 'Thay “kế hoạch bài dạy” bằng kế hoạch hoạt động giáo dục theo chủ đề, theo độ tuổi (nhà trẻ, mẫu giáo bé, nhỡ, lớn); bám Chương trình giáo dục mầm non.',
      TH: 'Phân theo khối 1–5 và môn học, hoạt động giáo dục; hỗ trợ giáo viên dạy nhiều môn.',
      THCS: 'Phân theo môn, bao gồm môn tích hợp (Khoa học tự nhiên, Lịch sử và Địa lí); có kế hoạch dạy học dùng chung nhiều giáo viên.',
      THPT: 'Phân theo môn bắt buộc, môn lựa chọn và chuyên đề học tập; hỗ trợ tổ hợp môn.',
    },
    privacy: ['Kế hoạch bài dạy là sản phẩm của giáo viên: ghi rõ tác giả, giáo viên quyết định phạm vi chia sẻ (tổ, trường).', 'Không đưa ảnh, tên học sinh thật vào tài liệu chia sẻ.'],
    legal: ['Hướng dẫn xây dựng kế hoạch bài dạy hiện hành của Bộ Giáo dục và Đào tạo; quy định về quyền tác giả đối với tài liệu giáo viên tự biên soạn.'],
    acceptance: ['Với dữ liệu mẫu 2 tổ, 10 giáo viên, 40 bài: bảng tổng hợp hiển thị đúng số đã nộp, chờ duyệt, cần chỉnh sửa.', 'Giáo viên tổ khác không thể sửa hoặc duyệt bài không thuộc tổ mình.'],
    params: [P('so_to', 'Số tổ chuyên môn', '5'), P('han_nop', 'Hạn nộp', 'trước thứ Sáu của tuần trước tuần dạy')],
  },
  {
    id: 'S05', name: 'Thư viện học liệu số', domain: 'chuyenmon', wave: 2, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 2.5 15-3.5 1z',
    purpose: 'Kho học liệu số có phân loại, kiểm duyệt bản quyền, tra cứu nhanh cho giáo viên và học sinh.',
    users: ['Cán bộ thư viện', 'Giáo viên', 'Học sinh'],
    checkFirst: 'Ưu tiên liên kết đến kho học liệu chính thức của ngành; thư viện của trường chỉ lưu học liệu tự biên soạn hoặc được phép chia sẻ.',
    problem: 'Học liệu số (video, bài trình chiếu, phiếu học tập) nằm rải rác trong máy cá nhân; không rõ nguồn và quyền sử dụng. Trường cần thư viện học liệu số với dung lượng lưu trữ {{dung_luong}}.',
    goals: ['Mọi học liệu đều có nguồn, tác giả và giấy phép sử dụng rõ ràng.', 'Tra cứu theo khối, môn, chủ đề, loại học liệu.', 'Thống kê học liệu được dùng nhiều để khen thưởng tác giả.'],
    roles: ['Cán bộ thư viện: kiểm duyệt, phân loại, gỡ học liệu vi phạm.', 'Giáo viên: đóng góp, sử dụng.', 'Học sinh: chỉ xem học liệu được gắn quyền “dành cho học sinh”.'],
    mvp: ['Biểu mẫu đóng góp: tên, khối, môn, chủ đề, loại, nguồn, giấy phép, tệp hoặc liên kết.', 'Kiểm duyệt trước khi hiển thị.', 'Trang tra cứu có bộ lọc và xem trước.', 'Nhãn quyền truy cập: giáo viên hoặc học sinh.', 'Danh mục liên kết tới {{kho_lien_ket}}.'],
    later: ['Đánh giá sao và nhận xét', 'Bộ sưu tập theo chủ đề', 'Thống kê lượt dùng theo tác giả'],
    data: ['Học liệu (mã, tiêu đề, khối, môn, chủ đề, loại, nguồn, giấy phép, tác giả, quyền truy cập)', 'Lượt xem, lượt tải'],
    levelNotes: {
      MN: 'Học liệu cho giáo viên và cha mẹ (bài hát, truyện, trò chơi); trẻ không tự truy cập.',
      TH: 'Ưu tiên học liệu trực quan, thời lượng ngắn; học sinh truy cập qua liên kết giáo viên giao.',
      THCS: 'Bổ sung thí nghiệm ảo, bài tập tương tác theo môn.',
      THPT: 'Bổ sung tài liệu ôn thi, chuyên đề học tập, hướng nghiệp.',
    },
    privacy: ['Không lưu video có hình ảnh học sinh khi chưa có đồng ý của cha mẹ.'],
    legal: ['Luật Sở hữu trí tuệ về quyền tác giả: chỉ đưa vào kho học liệu có quyền sử dụng.'],
    acceptance: ['Học sinh đăng nhập không thấy học liệu gắn nhãn “chỉ giáo viên”.', 'Không thể đăng học liệu khi bỏ trống trường nguồn và giấy phép.'],
    params: [P('dung_luong', 'Dung lượng lưu trữ sẵn có', '100 GB trên Google Drive của trường'), P('kho_lien_ket', 'Kho học liệu liên kết', 'kho học liệu số của ngành và của Sở')],
  },
  {
    id: 'S06', name: 'Ngân hàng câu hỏi và ma trận đề kiểm tra', domain: 'chuyenmon', wave: 3, effort: 'Cao', levels: ['TH', 'THCS', 'THPT'],
    icon: 'M4 4h16v16H4zM4 10h16M10 4v16M13 14l2 2 3-3',
    purpose: 'Xây dựng ngân hàng câu hỏi theo yêu cầu cần đạt và mức độ; sinh đề theo ma trận, đặc tả.',
    users: ['Giáo viên bộ môn', 'Tổ trưởng chuyên môn', 'Phó hiệu trưởng chuyên môn'],
    checkFirst: 'Ngân hàng câu hỏi là tài sản chuyên môn cần bảo mật: xác định nơi lưu trữ và người được quyền sinh đề trước khi xây.',
    problem: 'Đề kiểm tra soạn lại từ đầu mỗi kỳ, ma trận và bản đặc tả lập thủ công, khó bảo đảm cân đối mức độ. Tổ {{mon_hoc}} cần ngân hàng câu hỏi dùng chung.',
    goals: ['Mỗi câu hỏi gắn với yêu cầu cần đạt, mức độ và dạng câu hỏi.', 'Sinh đề theo ma trận trong vài phút, có nhiều mã đề.', 'Phân tích chất lượng câu hỏi sau mỗi lần kiểm tra.'],
    roles: ['Giáo viên: soạn và đề xuất câu hỏi.', 'Tổ trưởng: thẩm định, duyệt câu hỏi vào ngân hàng; lập ma trận.', 'Phó hiệu trưởng: phê duyệt đề; nhật ký ai đã sinh đề, lúc nào.'],
    mvp: ['Nhập câu hỏi theo dạng: {{dang_cau_hoi}}; có công thức toán và hình ảnh.', 'Thẻ phân loại: khối, chủ đề, yêu cầu cần đạt, mức độ (biết, hiểu, vận dụng).', 'Lập ma trận và bản đặc tả; sinh đề và đáp án theo ma trận; trộn thành {{so_ma_de}} mã đề.', 'Xuất đề ra tệp văn bản theo mẫu của trường.', 'Nhật ký truy cập và sinh đề.'],
    later: ['Nhập kết quả để tính độ khó, độ phân biệt', 'Gợi ý câu hỏi bằng AI có bước thẩm định bắt buộc của giáo viên', 'Thi trực tuyến nội bộ để luyện tập'],
    data: ['Câu hỏi (nội dung, đáp án, dạng, chủ đề, yêu cầu cần đạt, mức độ, tác giả, trạng thái duyệt)', 'Ma trận, bản đặc tả', 'Đề đã sinh và nhật ký'],
    levelNotes: {
      TH: 'Đánh giá theo yêu cầu cần đạt và mức hoàn thành; đề ngắn, ngôn ngữ đơn giản; chỉ kiểm tra định kỳ ở các môn theo quy định.',
      THCS: 'Đối chiếu quy định đánh giá học sinh hiện hành; cấu trúc đề theo hướng dẫn của Sở.',
      THPT: 'Bám định dạng đề thi tốt nghiệp hiện hành (nhiều lựa chọn, đúng/sai, trả lời ngắn) theo môn.',
    },
    privacy: ['Phân quyền chặt: giáo viên chỉ xem câu hỏi môn mình; đề chưa kiểm tra được khóa với tài khoản không có quyền.', 'Nội dung câu hỏi gửi cho AI không chứa dữ liệu học sinh.'],
    legal: ['Các thông tư đánh giá học sinh hiện hành theo cấp học (ví dụ Thông tư 27/2020/TT-BGDĐT cấp Tiểu học; Thông tư 22/2021/TT-BGDĐT cấp THCS, THPT); cần đối chiếu văn bản sửa đổi mới nhất.'],
    acceptance: ['Với ngân hàng mẫu 120 câu, sinh đề đúng số câu ở từng ô ma trận.', 'Hai mã đề có cùng ma trận nhưng thứ tự câu và phương án khác nhau.'],
    params: [P('mon_hoc', 'Môn học', 'Toán'), P('dang_cau_hoi', 'Dạng câu hỏi', 'nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận'), P('so_ma_de', 'Số mã đề', '4')],
  },
  {
    id: 'S07', name: 'Hồ sơ học sinh và cảnh báo sớm', domain: 'chuyenmon', wave: 2, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M12 3l9 16H3zM12 10v4M12 17h.01',
    purpose: 'Theo dõi chuyên cần, nề nếp, sức khỏe; cảnh báo sớm học sinh có nguy cơ để can thiệp kịp thời.',
    users: ['Giáo viên chủ nhiệm', 'Ban giám hiệu', 'Nhân viên y tế, tư vấn học đường'],
    checkFirst: 'Điểm số, học bạ và hồ sơ chính thức lưu trên phần mềm quản lý trường học và cơ sở dữ liệu ngành. Hệ thống này chỉ tổng hợp tín hiệu cảnh báo, không nhập lại điểm.',
    problem: 'Giáo viên chủ nhiệm phát hiện muộn học sinh nghỉ nhiều, sa sút hoặc có vấn đề tâm lý. Trường cần cảnh báo sớm theo ngưỡng {{nguong_canh_bao}}.',
    goals: ['Phát hiện học sinh vượt ngưỡng cảnh báo ngay trong tuần.', 'Mỗi trường hợp có người phụ trách và kế hoạch hỗ trợ.', 'Ban giám hiệu xem bức tranh toàn trường mà không thấy chi tiết nhạy cảm không cần thiết.'],
    roles: ['Giáo viên chủ nhiệm: điểm danh, ghi nhận, lập kế hoạch hỗ trợ cho lớp mình.', 'Tư vấn học đường, y tế: xem và ghi nhận trường hợp được chuyển đến.', 'Ban giám hiệu: xem số liệu tổng hợp theo lớp, khối.'],
    mvp: ['Điểm danh hằng ngày theo lớp, nhanh trên điện thoại.', 'Quy tắc cảnh báo có thể chỉnh: nghỉ quá N buổi/tháng, nghỉ không phép liên tiếp, ghi nhận nề nếp.', 'Danh sách cảnh báo theo mức (theo dõi, cần can thiệp, khẩn cấp).', 'Phiếu kế hoạch hỗ trợ: biện pháp, người phụ trách, hạn, kết quả.', 'Bảng tổng hợp toàn trường theo lớp, xu hướng theo tuần.'],
    later: ['Nhập dữ liệu chuyên cần từ phần mềm quản lý trường học (tệp xuất)', 'Gửi thông báo cho phụ huynh khi học sinh nghỉ không phép', 'Báo cáo hiệu quả can thiệp theo học kỳ'],
    data: ['Học sinh (mã định danh nội bộ, lớp; không lưu thông tin không cần thiết)', 'Điểm danh (ngày, trạng thái, lý do)', 'Cảnh báo, kế hoạch hỗ trợ, kết quả'],
    levelNotes: {
      MN: 'Theo dõi chuyên cần, sức khỏe, ăn ngủ và biểu đồ tăng trưởng; cảnh báo suy dinh dưỡng, thừa cân theo chỉ số của nhân viên y tế.',
      TH: 'Theo dõi chuyên cần và mức hoàn thành; chú trọng học sinh có hoàn cảnh khó khăn.',
      THCS: 'Bổ sung tín hiệu nề nếp, nguy cơ bỏ học, bắt nạt học đường.',
      THPT: 'Bổ sung nguy cơ bỏ học, áp lực thi cử; kết nối tư vấn tâm lý và hướng nghiệp.',
    },
    privacy: ['Thông tin sức khỏe, tâm lý là dữ liệu cá nhân nhạy cảm: chỉ người được phân công xem; ghi nhật ký truy cập.', 'Không đưa họ tên học sinh vào câu lệnh gửi AI; chỉ dùng mã ẩn danh.'],
    legal: ['Thông tư 70/2026/TT-BGDĐT về học bạ số (đối chiếu phạm vi dữ liệu được phép khai thác).'],
    acceptance: ['Với dữ liệu mẫu 3 lớp, hệ thống đánh dấu đúng các học sinh vượt ngưỡng đã cài.', 'Ban giám hiệu chỉ thấy số liệu tổng hợp và danh sách mã; không thấy nội dung tư vấn tâm lý.'],
    params: [P('nguong_canh_bao', 'Ngưỡng cảnh báo', 'nghỉ từ 3 buổi trở lên trong 1 tháng hoặc 2 buổi không phép liên tiếp')],
  },

  // ───────────── C. ĐIỀU HÀNH & HÀNH CHÍNH ─────────────
  {
    id: 'S08', name: 'Văn phòng điện tử: văn bản đến, đi và trình ký', domain: 'dieuhanh', wave: 1, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M3 6l9 6 9-6M3 6h18v12H3zM15 15l2 2 4-4',
    purpose: 'Vào sổ văn bản đến, đi; giao xử lý, theo dõi hạn; trình ký và lưu trữ điện tử.',
    users: ['Văn thư', 'Ban giám hiệu', 'Tổ trưởng, cá nhân được giao xử lý'],
    checkFirst: 'Nếu Sở Giáo dục đã triển khai hệ thống quản lý văn bản và điều hành dùng chung, sử dụng hệ thống đó; chỉ xây công cụ theo dõi hạn xử lý nội bộ.',
    problem: 'Văn bản đến qua thư điện tử, hệ thống của cấp trên và bản giấy; khó theo dõi ai xử lý, còn hạn bao lâu. Trường cần sổ văn bản điện tử với khoảng {{so_van_ban}} văn bản mỗi năm.',
    goals: ['Không văn bản nào quá hạn xử lý mà không được cảnh báo.', 'Tra cứu văn bản theo số, ngày, cơ quan ban hành, trích yếu trong vài giây.', 'Lưu trữ điện tử đúng quy định công tác văn thư.'],
    roles: ['Văn thư: vào sổ, phân loại, đóng dấu số.', 'Hiệu trưởng: phân công xử lý, ký duyệt.', 'Người được giao: cập nhật tiến độ, nộp kết quả.'],
    mvp: ['Sổ văn bản đến và đi: số, ngày, cơ quan, trích yếu, độ khẩn, hạn xử lý, tệp.', 'Phân công xử lý và nhắc hạn trước {{nhac_truoc}}.', 'Luồng trình ký dự thảo: soạn → góp ý → trình → ký → phát hành.', 'Bảng theo dõi: đang xử lý, sắp đến hạn, quá hạn.', 'Tìm kiếm và lọc nhanh.'],
    later: ['Gắn chữ ký số của người có thẩm quyền', 'Tự động trích xuất số, ngày, trích yếu từ tệp văn bản (có bước kiểm tra lại của văn thư)', 'Báo cáo thống kê văn bản theo quý'],
    data: ['Văn bản (loại, số, ký hiệu, ngày, cơ quan, trích yếu, độ khẩn, độ mật, tệp)', 'Phân công, tiến độ, kết quả'],
    levelNotes: {
      MN: 'Bổ sung nhóm văn bản về an toàn thực phẩm, y tế trường học.',
      TH: 'Bổ sung nhóm văn bản về bán trú và hoạt động giáo dục ngoài giờ.',
      THCS: 'Bổ sung nhóm văn bản về tuyển sinh lớp 6 và kiểm tra định kỳ.',
      THPT: 'Bổ sung nhóm văn bản về thi tốt nghiệp và tuyển sinh lớp 10.',
    },
    privacy: ['Văn bản mật không đưa lên hệ thống trực tuyến; chỉ ghi số, ngày và nơi lưu bản giấy.', 'Không đưa nội dung văn bản có dữ liệu cá nhân vào công cụ AI công cộng.'],
    legal: ['Nghị định 30/2020/NĐ-CP về công tác văn thư (thể thức, đăng ký, lưu trữ).', 'Luật Giao dịch điện tử số 20/2023/QH15 (giá trị pháp lý của văn bản điện tử, chữ ký số).'],
    acceptance: ['Văn bản mẫu có hạn sau 2 ngày xuất hiện ở mục “sắp đến hạn” và gửi nhắc cho người được giao.', 'Tìm đúng văn bản theo một từ trong trích yếu trong bộ 200 văn bản mẫu.'],
    params: [P('so_van_ban', 'Số văn bản mỗi năm', '1.200'), P('nhac_truoc', 'Nhắc hạn trước', '2 ngày làm việc')],
  },
  {
    id: 'S09', name: 'Báo cáo tuần và bảng điều khiển quản trị', domain: 'dieuhanh', wave: 1, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    purpose: 'Thu báo cáo tuần thống nhất từ các tổ; tổng hợp tự động thành bảng điều khiển cho Ban giám hiệu.',
    users: ['Tổ trưởng', 'Ban giám hiệu', 'Thư ký hội đồng'],
    checkFirst: 'Xác định 5–8 chỉ số thật sự dùng để ra quyết định; không thu thập số liệu chỉ để lưu.',
    problem: 'Báo cáo tuần mỗi tổ một mẫu, Ban giám hiệu mất nhiều giờ tổng hợp trước giao ban. Trường cần một mẫu chung với các chỉ số {{chi_so}}.',
    goals: ['Mọi tổ nộp báo cáo trước {{han_bao_cao}} theo một biểu mẫu.', 'Bảng điều khiển tự cập nhật, xem được trên điện thoại trong giao ban.', 'Có xu hướng theo tuần để phát hiện vấn đề sớm.'],
    roles: ['Tổ trưởng: nộp báo cáo của tổ.', 'Ban giám hiệu: xem bảng điều khiển, ghi chỉ đạo.', 'Thư ký: nhắc nộp, xuất biên bản giao ban.'],
    mvp: ['Biểu mẫu báo cáo tuần: số liệu bắt buộc, việc đã làm, khó khăn, đề xuất.', 'Bảng tổng hợp tự động theo tổ và theo tuần.', 'Bảng điều khiển: thẻ chỉ số, biểu đồ xu hướng, danh sách tổ chưa nộp.', 'Mục chỉ đạo của Ban giám hiệu gắn với từng báo cáo.', 'Xuất bản tổng hợp phục vụ giao ban.'],
    later: ['AI tóm tắt khó khăn, đề xuất nổi bật (chỉ dùng dữ liệu không định danh)', 'So sánh cùng kỳ năm học trước', 'Báo cáo tháng, học kỳ tự động'],
    data: ['Báo cáo (tổ, tuần, chỉ số, nội dung, người nộp, thời điểm)', 'Chỉ đạo (nội dung, người giao, hạn, trạng thái)'],
    levelNotes: {
      MN: 'Chỉ số gợi ý: tỷ lệ trẻ đi học chuyên cần, số suất ăn, sự cố an toàn, hoạt động trải nghiệm.',
      TH: 'Chỉ số gợi ý: chuyên cần, số tiết dạy thay, hoạt động trải nghiệm, phản hồi phụ huynh.',
      THCS: 'Chỉ số gợi ý: chuyên cần, nề nếp, tiến độ chương trình, kế hoạch bài dạy đã duyệt.',
      THPT: 'Chỉ số gợi ý: chuyên cần, tiến độ ôn tập, kết quả kiểm tra, tư vấn hướng nghiệp.',
    },
    privacy: ['Báo cáo chỉ chứa số liệu tổng hợp; tên học sinh, nếu cần, dùng mã nội bộ.'],
    legal: [],
    acceptance: ['Bảng điều khiển hiển thị đúng tổng số liệu từ 5 báo cáo mẫu.', 'Danh sách “chưa nộp” cập nhật ngay khi một tổ nộp.'],
    params: [P('chi_so', 'Chỉ số cần theo dõi', 'chuyên cần, nề nếp, tiến độ chương trình, sự cố cơ sở vật chất'), P('han_bao_cao', 'Hạn nộp báo cáo', '16 giờ thứ Sáu hằng tuần')],
  },
  {
    id: 'S10', name: 'Giao việc và theo dõi tiến độ', domain: 'dieuhanh', wave: 1, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M3 4h5v16H3zM10 4h5v10h-5zM17 4h4v7h-4z',
    purpose: 'Giao việc rõ người, rõ hạn, rõ sản phẩm; theo dõi trên bảng công việc theo cột.',
    users: ['Ban giám hiệu', 'Tổ trưởng', 'Cán bộ, giáo viên, nhân viên'],
    checkFirst: 'Thống nhất ma trận phân công trách nhiệm (RACI) cho các đầu việc lớn trước khi đưa lên hệ thống.',
    problem: 'Việc giao trong giao ban hoặc qua tin nhắn dễ bị quên, không rõ ai chịu trách nhiệm cuối cùng. Trường cần theo dõi khoảng {{so_viec}} đầu việc mỗi tháng.',
    goals: ['Mỗi việc có một người chịu trách nhiệm, hạn và sản phẩm đầu ra.', 'Nhìn thấy ngay việc quá hạn và người đang quá tải.', 'Gắn kế hoạch tháng của trường với việc cụ thể.'],
    roles: ['Người giao việc: tạo, chỉnh sửa, nghiệm thu.', 'Người thực hiện: cập nhật trạng thái, đính kèm sản phẩm.', 'Người theo dõi: xem, bình luận.'],
    mvp: ['Bảng công việc 4 cột: Cần làm, Đang làm, Chờ nghiệm thu, Hoàn thành.', 'Thẻ công việc: tên, mô tả, người thực hiện, người chịu trách nhiệm, hạn, sản phẩm, mức ưu tiên.', 'Lọc theo người, tổ, tháng; xem dạng danh sách và lịch.', 'Nhắc việc sắp đến hạn qua {{kenh_nhac}}.', 'Thống kê khối lượng việc theo người.'],
    later: ['Mẫu công việc lặp lại theo năm học', 'Liên kết với văn bản đến cần xử lý', 'Báo cáo hoàn thành theo tháng'],
    data: ['Công việc (tên, mô tả, người thực hiện, người chịu trách nhiệm, hạn, trạng thái, sản phẩm)', 'Bình luận, lịch sử thay đổi'],
    levelNotes: {
      MN: 'Mẫu việc lặp lại: kiểm tra bếp ăn, an toàn đồ chơi, họp cha mẹ trẻ theo tháng.',
      TH: 'Mẫu việc lặp lại: hoạt động trải nghiệm, câu lạc bộ, bán trú.',
      THCS: 'Mẫu việc lặp lại: kiểm tra định kỳ, hoạt động Đoàn – Đội, sinh hoạt chuyên môn.',
      THPT: 'Mẫu việc lặp lại: ôn thi tốt nghiệp, hướng nghiệp, hoạt động Đoàn.',
    },
    privacy: ['Không ghi thông tin cá nhân học sinh trong mô tả công việc.'],
    legal: [],
    acceptance: ['Một người dùng mẫu được giao 8 việc: thống kê hiển thị đúng và cảnh báo quá tải theo ngưỡng.', 'Thẻ quá hạn đổi màu và xuất hiện ở bộ lọc “Quá hạn”.'],
    params: [P('so_viec', 'Số đầu việc mỗi tháng', '60'), P('kenh_nhac', 'Kênh nhắc việc', 'thư điện tử của trường')],
  },
  {
    id: 'S11', name: 'Lịch công tác và đặt phòng, thiết bị', domain: 'dieuhanh', wave: 3, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3v3H8z',
    purpose: 'Lịch công tác tuần của trường; đặt lịch phòng chức năng, thiết bị dạy học, tránh trùng.',
    users: ['Ban giám hiệu', 'Giáo viên', 'Nhân viên thiết bị'],
    checkFirst: 'Lập danh mục phòng chức năng và thiết bị dùng chung, có mã số, trước khi xây.',
    problem: 'Phòng chức năng và thiết bị bị đặt trùng, không rõ ai mượn, tình trạng sau sử dụng. Trường có {{danh_muc_phong}} cần quản lý.',
    goals: ['Không còn đặt trùng phòng hoặc thiết bị.', 'Biết tần suất sử dụng để lập kế hoạch mua sắm.', 'Ghi nhận hỏng hóc ngay sau khi sử dụng.'],
    roles: ['Giáo viên: đặt lịch, trả thiết bị, báo tình trạng.', 'Nhân viên thiết bị: duyệt, bàn giao, ghi nhận hỏng hóc.', 'Ban giám hiệu: xem lịch công tác và báo cáo sử dụng.'],
    mvp: ['Lịch tuần theo phòng, thiết bị; đặt theo tiết; chặn trùng.', 'Phiếu mượn trả và báo tình trạng sau sử dụng.', 'Lịch công tác tuần của Ban giám hiệu, công khai nội bộ.', 'Báo cáo tần suất sử dụng theo tháng.', 'Quy tắc đặt trước tối thiểu {{dat_truoc}}.'],
    later: ['Mã QR dán trên thiết bị để báo hỏng nhanh', 'Liên kết sổ theo dõi thiết bị dạy học', 'Gợi ý phòng trống phù hợp'],
    data: ['Phòng, thiết bị (mã, tên, vị trí, tình trạng)', 'Lượt đặt (người, tiết, ngày, mục đích)', 'Báo hỏng (mô tả, ảnh, xử lý)'],
    levelNotes: {
      MN: 'Quản lý phòng giáo dục thể chất, phòng nghệ thuật, đồ chơi ngoài trời.',
      TH: 'Quản lý phòng Tin học, phòng Tiếng Anh, thư viện, thiết bị trình chiếu.',
      THCS: 'Quản lý phòng thực hành Khoa học tự nhiên, Tin học, Công nghệ.',
      THPT: 'Quản lý phòng thực hành Vật lí, Hóa học, Sinh học, phòng học thông minh.',
    },
    privacy: ['Không có dữ liệu nhạy cảm; chỉ lưu tên người đặt là cán bộ, giáo viên.'],
    legal: [],
    acceptance: ['Hai giáo viên đặt cùng phòng, cùng tiết: người thứ hai nhận thông báo trùng.', 'Báo cáo tháng đếm đúng số lượt sử dụng từ dữ liệu mẫu.'],
    params: [P('danh_muc_phong', 'Phòng, thiết bị cần quản lý', '6 phòng chức năng, 12 máy chiếu, 40 máy tính bảng'), P('dat_truoc', 'Đặt trước tối thiểu', '1 ngày')],
  },

  // ───────────── D. PHÁT TRIỂN ĐỘI NGŨ ─────────────
  {
    id: 'S12', name: 'Hồ sơ phát triển năng lực số giáo viên', domain: 'doingu', wave: 3, effort: 'Trung bình', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z',
    purpose: 'Tự đánh giá năng lực số, kế hoạch bồi dưỡng cá nhân và minh chứng theo khung năng lực số.',
    users: ['Giáo viên', 'Tổ trưởng', 'Ban giám hiệu'],
    checkFirst: 'Dùng đúng khung năng lực số giáo viên do Bộ ban hành (Thông tư 18/2026/TT-BGDĐT); không tự đặt tỷ lệ xếp loại khi văn bản không quy định.',
    problem: 'Trường chưa có dữ liệu về năng lực số của đội ngũ để lập kế hoạch bồi dưỡng sát nhu cầu. Cần hồ sơ năng lực số cho {{so_giao_vien}} giáo viên.',
    goals: ['Mỗi giáo viên có kết quả tự đánh giá và kế hoạch bồi dưỡng cá nhân.', 'Tổ trưởng thấy nhu cầu bồi dưỡng chung của tổ.', 'Ban giám hiệu lập kế hoạch bồi dưỡng năm học dựa trên dữ liệu.'],
    roles: ['Giáo viên: tự đánh giá, nộp minh chứng, cập nhật kế hoạch.', 'Tổ trưởng: xem, góp ý trong tổ.', 'Ban giám hiệu: xem tổng hợp, không chỉnh sửa tự đánh giá của giáo viên.'],
    mvp: ['Phiếu tự đánh giá theo các miền năng lực của khung.', 'Biểu đồ năng lực cá nhân và so sánh với lần đánh giá trước.', 'Kế hoạch bồi dưỡng cá nhân: mục tiêu, khóa học, hạn, minh chứng.', 'Tổng hợp nhu cầu bồi dưỡng theo tổ và toàn trường.', 'Chu kỳ đánh giá {{chu_ky}}.'],
    later: ['Gợi ý khóa học theo miền năng lực còn yếu', 'Kho minh chứng thực hành tốt của trường', 'Ghi nhận giờ bồi dưỡng thường xuyên'],
    data: ['Kết quả tự đánh giá theo miền (giáo viên, kỳ, mức)', 'Kế hoạch bồi dưỡng, minh chứng'],
    levelNotes: {
      MN: 'Minh chứng gợi ý: sử dụng thiết bị số an toàn với trẻ, kết nối cha mẹ, lập hồ sơ theo dõi trẻ.',
      TH: 'Minh chứng gợi ý: học liệu số trực quan, quản lý lớp học, đánh giá thường xuyên.',
      THCS: 'Minh chứng gợi ý: dạy học kết hợp, bài tập tương tác, dạy học sinh dùng AI có trách nhiệm.',
      THPT: 'Minh chứng gợi ý: dự án học tập có dữ liệu, giáo dục công dân số, hướng nghiệp số.',
    },
    privacy: ['Kết quả tự đánh giá dùng cho phát triển, không dùng để xếp loại thi đua khi chưa có quy định.'],
    legal: ['Thông tư 18/2026/TT-BGDĐT quy định khung năng lực số cho giáo viên (đối chiếu miền và mức năng lực).'],
    acceptance: ['Tổng hợp nhu cầu toàn trường khớp với 10 phiếu tự đánh giá mẫu.', 'Ban giám hiệu không chỉnh được kết quả tự đánh giá của giáo viên.'],
    params: [P('so_giao_vien', 'Số giáo viên', '48'), P('chu_ky', 'Chu kỳ đánh giá', 'đầu năm học và cuối năm học')],
  },
  {
    id: 'S13', name: 'Dự giờ và sinh hoạt chuyên môn số', domain: 'doingu', wave: 3, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
    purpose: 'Phiếu dự giờ điện tử theo tiêu chí, ghi minh chứng, tổng hợp và gắn với sinh hoạt chuyên môn.',
    users: ['Giáo viên', 'Tổ trưởng', 'Ban giám hiệu'],
    checkFirst: 'Thống nhất tiêu chí dự giờ theo hướng nghiên cứu bài học (quan sát hoạt động học của học sinh) trước khi số hóa.',
    problem: 'Phiếu dự giờ giấy khó tổng hợp, nhận xét chung chung, không theo dõi được sự tiến bộ. Trường cần số hóa dự giờ theo tiêu chí {{tieu_chi_du_gio}}.',
    goals: ['Mỗi phiếu dự giờ có minh chứng cụ thể (thời điểm, hoạt động, biểu hiện của học sinh).', 'Giáo viên được dự giờ nhận góp ý trong 24 giờ.', 'Tổ chuyên môn có dữ liệu để chọn chủ đề sinh hoạt chuyên môn.'],
    roles: ['Người dự giờ: ghi phiếu, đính kèm minh chứng.', 'Giáo viên được dự: xem góp ý, tự phản tư.', 'Tổ trưởng, Ban giám hiệu: xem tổng hợp, lập lịch dự giờ.'],
    mvp: ['Lịch dự giờ theo tuần, tránh trùng.', 'Phiếu dự giờ trên điện thoại: tiêu chí, ghi chép theo mốc thời gian, ảnh minh chứng không lộ mặt học sinh.', 'Phiếu tự phản tư của giáo viên sau tiết dạy.', 'Tổng hợp điểm mạnh, điểm cần cải thiện theo tổ.', 'Biên bản sinh hoạt chuyên môn liên kết các phiếu dự giờ.'],
    later: ['AI gợi ý câu hỏi phản tư từ ghi chép (không chứa dữ liệu cá nhân)', 'Theo dõi tiến bộ của giáo viên qua các tiết', 'Kho video tiết dạy minh họa có đồng ý'],
    data: ['Lịch dự giờ', 'Phiếu dự giờ (tiết, người dự, tiêu chí, ghi chép, minh chứng)', 'Phản tư, biên bản sinh hoạt chuyên môn'],
    levelNotes: {
      MN: 'Tiêu chí quan sát hoạt động chơi và trải nghiệm của trẻ, sự tương tác cô – trẻ.',
      TH: 'Tiêu chí quan sát hoạt động học, mức độ tham gia và hợp tác của học sinh.',
      THCS: 'Tiêu chí quan sát hoạt động học theo nhóm, sử dụng thiết bị và học liệu số.',
      THPT: 'Tiêu chí quan sát năng lực tự học, giải quyết vấn đề, dự án học tập.',
    },
    privacy: ['Ảnh minh chứng không lộ khuôn mặt học sinh; phiếu dự giờ chỉ người liên quan được xem.'],
    legal: [],
    acceptance: ['Phiếu dự giờ hoàn thành được trên điện thoại trong tiết dạy, không mất dữ liệu khi mất mạng tạm thời.', 'Tổng hợp theo tổ khớp với 6 phiếu mẫu.'],
    params: [P('tieu_chi_du_gio', 'Bộ tiêu chí dự giờ', '4 tiêu chí: chuẩn bị, tổ chức hoạt động, học sinh thực hiện, kết quả học tập')],
  },

  // ───────────── E. ĐỜI SỐNG HỌC ĐƯỜNG & AN TOÀN ─────────────
  {
    id: 'S14', name: 'Quản lý bán trú và dinh dưỡng', domain: 'antoan', wave: 3, effort: 'Trung bình', levels: ['MN', 'TH'],
    icon: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 7h3v11',
    purpose: 'Báo ăn hằng ngày, thực đơn, kiểm thực ba bước và công khai thực đơn cho phụ huynh.',
    users: ['Giáo viên', 'Nhân viên cấp dưỡng, kế toán', 'Phó hiệu trưởng phụ trách bán trú'],
    checkFirst: 'Nếu đang dùng phần mềm tính khẩu phần dinh dưỡng, chỉ xây phần báo ăn và công khai thực đơn, nhập kết quả từ phần mềm đó.',
    problem: 'Báo ăn qua tin nhắn dễ sai số suất, sổ kiểm thực ghi tay, phụ huynh chưa nắm thực đơn. Trường có {{so_suat}} suất ăn mỗi ngày.',
    goals: ['Số suất ăn chốt chính xác trước {{gio_chot}} mỗi ngày.', 'Sổ kiểm thực ba bước và lưu mẫu thức ăn đầy đủ, tra cứu được.', 'Phụ huynh xem thực đơn tuần trên điện thoại.'],
    roles: ['Giáo viên: báo sĩ số ăn của lớp.', 'Cấp dưỡng, kế toán: tổng hợp suất ăn, ghi sổ kiểm thực.', 'Phó hiệu trưởng: kiểm tra, công khai thực đơn và tài chính bán trú.'],
    mvp: ['Báo ăn theo lớp, khóa sau giờ chốt; tổng hợp toàn trường.', 'Thực đơn tuần, công khai cho phụ huynh.', 'Sổ kiểm thực ba bước điện tử có ảnh, người kiểm tra, thời điểm.', 'Theo dõi trẻ dị ứng thực phẩm (chỉ hiển thị mã và cảnh báo cho bếp).', 'Báo cáo suất ăn theo tháng.'],
    later: ['Kết nối phần mềm tính khẩu phần', 'Khảo sát mức độ hài lòng của phụ huynh về bữa ăn', 'Công khai tài chính bán trú theo tháng'],
    data: ['Suất ăn theo lớp, ngày', 'Thực đơn', 'Sổ kiểm thực (bước, thực phẩm, nhà cung cấp, kết quả)', 'Danh sách dị ứng (mã học sinh, loại dị ứng)'],
    levelNotes: {
      MN: 'Chia theo nhóm tuổi nhà trẻ, mẫu giáo; bữa chính và bữa phụ; theo dõi cân nặng, chiều cao theo quý.',
      TH: 'Bữa trưa bán trú và ngủ trưa; phân công giáo viên trông bán trú.',
    },
    privacy: ['Thông tin dị ứng, sức khỏe là dữ liệu nhạy cảm: chỉ bếp và giáo viên lớp thấy cảnh báo cần thiết.'],
    legal: ['Quy định hiện hành về an toàn thực phẩm và kiểm thực ba bước trong bếp ăn tập thể (đối chiếu văn bản của Bộ Y tế).'],
    acceptance: ['Sau giờ chốt, giáo viên không sửa được số suất; tổng suất khớp dữ liệu mẫu 10 lớp.', 'Cảnh báo dị ứng hiển thị cho bếp khi có học sinh dị ứng trong lớp báo ăn.'],
    params: [P('so_suat', 'Số suất ăn mỗi ngày', '420'), P('gio_chot', 'Giờ chốt suất ăn', '8 giờ 30')],
  },
  {
    id: 'S15', name: 'Sổ đăng ký dữ liệu và sự cố an toàn thông tin', domain: 'antoan', wave: 1, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
    purpose: 'Liệt kê dữ liệu cá nhân trường đang xử lý, người được quyền truy cập; ghi nhận và xử lý sự cố.',
    users: ['Hiệu trưởng', 'Cán bộ phụ trách công nghệ thông tin', 'Toàn thể cán bộ, giáo viên'],
    checkFirst: 'Đây là hệ thống nên làm đầu tiên: mọi hệ thống khác đều phải khai báo dữ liệu vào sổ này.',
    problem: 'Trường xử lý nhiều dữ liệu cá nhân của học sinh, phụ huynh, cán bộ nhưng chưa có danh mục, chưa rõ ai có quyền gì; khi lộ dữ liệu không có quy trình xử lý. Người phụ trách bảo vệ dữ liệu: {{nguoi_phu_trach}}.',
    goals: ['Có danh mục đầy đủ các loại dữ liệu cá nhân, mục đích, nơi lưu, người truy cập.', 'Mọi cán bộ biết cách báo cáo sự cố trong 15 phút.', 'Rà soát quyền truy cập định kỳ {{chu_ky_ra_soat}}.'],
    roles: ['Hiệu trưởng: phê duyệt danh mục, chỉ đạo xử lý sự cố.', 'Cán bộ phụ trách: cập nhật sổ, rà soát quyền, điều phối xử lý sự cố.', 'Cán bộ, giáo viên: báo cáo sự cố, xác nhận đã đọc quy định.'],
    mvp: ['Sổ đăng ký dữ liệu: loại dữ liệu, mục đích, căn cứ, nơi lưu, người truy cập, thời hạn lưu, biện pháp bảo vệ.', 'Biểu mẫu báo cáo sự cố: thời điểm, mô tả, dữ liệu bị ảnh hưởng, biện pháp tức thời.', 'Quy trình xử lý sự cố theo bước, có người phụ trách và mốc thời gian.', 'Danh sách kiểm tra rà soát quyền truy cập định kỳ.', 'Ghi nhận cán bộ đã đọc và cam kết quy định bảo vệ dữ liệu.'],
    later: ['Biểu mẫu xin đồng ý của cha mẹ về sử dụng ảnh, dữ liệu', 'Nhắc đổi mật khẩu, bật xác thực hai lớp', 'Báo cáo năm về bảo vệ dữ liệu'],
    data: ['Danh mục dữ liệu', 'Sự cố (thời điểm, mô tả, mức độ, xử lý, bài học)', 'Rà soát quyền, xác nhận của cán bộ'],
    levelNotes: {
      MN: 'Chú ý dữ liệu sức khỏe của trẻ, hình ảnh trẻ trên mạng xã hội, camera lớp học.',
      TH: 'Chú ý ảnh học sinh, danh sách lớp trong nhóm nhắn tin, dữ liệu bán trú.',
      THCS: 'Chú ý tài khoản học sinh trên các nền tảng học tập, dữ liệu kỷ luật.',
      THPT: 'Chú ý dữ liệu tuyển sinh, kết quả thi, hồ sơ hướng nghiệp.',
    },
    privacy: ['Sổ đăng ký không chứa bản thân dữ liệu cá nhân, chỉ mô tả loại dữ liệu.'],
    legal: ['Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP hướng dẫn thi hành.', 'Luật An ninh mạng số 116/2025/QH15 (hiệu lực từ 01/7/2026).'],
    acceptance: ['Sổ có ít nhất 10 loại dữ liệu mẫu của một trường, đủ các cột.', 'Báo cáo sự cố mẫu tạo đủ các bước xử lý, gửi thông báo cho người phụ trách.'],
    params: [P('nguoi_phu_trach', 'Người phụ trách bảo vệ dữ liệu', 'Phó hiệu trưởng phụ trách cơ sở vật chất'), P('chu_ky_ra_soat', 'Chu kỳ rà soát quyền', 'mỗi học kỳ và khi có cán bộ chuyển công tác')],
  },
  {
    id: 'S16', name: 'Trợ lý tra cứu quy chế nội bộ', domain: 'antoan', wave: 3, effort: 'Thấp', levels: ['MN', 'TH', 'THCS', 'THPT'],
    icon: 'M4 5h16v11H8l-4 4zM9 9h6M9 12h4',
    purpose: 'Hỏi – đáp có trích dẫn nguồn từ quy chế, kế hoạch, văn bản nội bộ đã được phê duyệt.',
    users: ['Cán bộ, giáo viên, nhân viên', 'Ban giám hiệu'],
    checkFirst: 'Chỉ nạp văn bản đã ban hành, không chứa dữ liệu cá nhân; trợ lý phải trả lời kèm trích dẫn và nói rõ khi không tìm thấy.',
    problem: 'Cán bộ, giáo viên mới thường hỏi lặp lại về quy chế chi tiêu nội bộ, quy chế dân chủ, quy trình nghỉ phép. Trường cần trợ lý tra cứu dựa trên bộ văn bản {{bo_van_ban}}.',
    goals: ['Trả lời câu hỏi thường gặp kèm trích dẫn điều, khoản, văn bản.', 'Giảm câu hỏi lặp lại gửi Ban giám hiệu và văn phòng.', 'Bộ văn bản luôn là phiên bản mới nhất.'],
    roles: ['Quản trị (văn phòng): nạp, cập nhật, gỡ văn bản hết hiệu lực.', 'Người dùng nội bộ: đặt câu hỏi.', 'Ban giám hiệu: duyệt bộ câu hỏi thường gặp mẫu.'],
    mvp: ['Danh mục văn bản nguồn kèm ngày ban hành, trạng thái hiệu lực.', 'Trợ lý hỏi – đáp trả lời kèm trích dẫn; nếu không có trong nguồn thì trả lời “Không tìm thấy trong văn bản của trường”.', 'Bộ 20 câu hỏi thường gặp mẫu đã được Ban giám hiệu duyệt.', 'Hướng dẫn sử dụng an toàn: không nhập dữ liệu cá nhân vào câu hỏi.', 'Công cụ triển khai: {{cong_cu_tro_ly}}.'],
    later: ['Thống kê câu hỏi thường gặp để bổ sung quy chế', 'Phiên bản cho phụ huynh với văn bản công khai'],
    data: ['Văn bản nguồn (tên, số, ngày, hiệu lực, tệp)', 'Câu hỏi thường gặp và câu trả lời mẫu'],
    levelNotes: {
      MN: 'Bổ sung quy định đón trả trẻ, an toàn thực phẩm, chăm sóc trẻ.',
      TH: 'Bổ sung quy định bán trú, hoạt động ngoài giờ.',
      THCS: 'Bổ sung quy định kiểm tra đánh giá, nề nếp học sinh.',
      THPT: 'Bổ sung quy chế thi, xét tốt nghiệp theo văn bản hiện hành.',
    },
    privacy: ['Không nạp văn bản chứa danh sách cá nhân, lương, hồ sơ kỷ luật.', 'Dùng tài khoản của tổ chức, tắt chế độ dùng dữ liệu để huấn luyện nếu công cụ có tùy chọn này.'],
    legal: ['Luật Trí tuệ nhân tạo số 134/2025/QH15 (hiệu lực từ 01/3/2026): minh bạch việc sử dụng AI, con người chịu trách nhiệm cuối cùng.'],
    acceptance: ['Với 20 câu hỏi mẫu, ít nhất 18 câu trả lời đúng và có trích dẫn.', 'Câu hỏi ngoài phạm vi văn bản được trả lời là không tìm thấy, không tự tạo nội dung.'],
    params: [P('bo_van_ban', 'Bộ văn bản nguồn', 'quy chế chi tiêu nội bộ, quy chế dân chủ, quy chế làm việc, kế hoạch năm học'), P('cong_cu_tro_ly', 'Công cụ triển khai', 'NotebookLM với tài khoản Google Workspace của trường')],
  },
];

const bullet = (arr: string[]) => arr.map((x) => `- ${x}`).join('\n');

/** Ghép câu lệnh tổng của một hệ thống. Giữ nguyên các {{khoa}} để giao diện thay thế. */
export function buildPrompt(s: SchoolSystem): string {
  const legal = [
    'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.',
    ...s.legal.filter((l) => !l.startsWith('Luật Bảo vệ dữ liệu cá nhân')),
  ];
  return `VAI TRÒ
Bạn là tác tử AI đóng vai kỹ sư phần mềm kiêm chuyên gia chuyển đổi số giáo dục. Hãy cùng tôi thiết kế và xây dựng sản phẩm "${s.name}" cho {{ten_truong}} ({{cap_hoc}}, {{dia_ban}}; quy mô {{quy_mo}}).

1. BỐI CẢNH VÀ VẤN ĐỀ
${s.problem}
Lưu ý trước khi xây: ${s.checkFirst}

2. MỤC TIÊU (đo được)
${bullet(s.goals)}

3. NGƯỜI DÙNG VÀ PHÂN QUYỀN
${bullet(s.roles)}
Nguyên tắc: mỗi vai trò chỉ thấy dữ liệu cần cho công việc của mình.

4. CHỨC NĂNG BẮT BUỘC CỦA BẢN ĐẦU TIÊN
${bullet(s.mvp)}

5. CHỨC NĂNG MỞ RỘNG (chỉ làm khi bản đầu tiên đã ổn định)
${bullet(s.later)}

6. DỮ LIỆU CẦN QUẢN LÝ
${bullet(s.data)}

7. YÊU CẦU RIÊNG THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

8. CÔNG NGHỆ VÀ ĐIỀU KIỆN TRIỂN KHAI
- Nền tảng ưu tiên: {{cong_nghe}}.
- Ngân sách: {{ngan_sach}}.
- Người vận hành sau bàn giao: {{nguoi_van_hanh}}; giải pháp phải đủ đơn giản để người này tự duy trì.
- Thời hạn bản đầu tiên: {{thoi_han}}.

9. BẢO VỆ DỮ LIỆU VÀ AN TOÀN THÔNG TIN
${bullet(s.privacy)}
- Chỉ dùng dữ liệu mẫu ẩn danh (ví dụ HS_DEMO_01, GV_DEMO_01) khi phát triển và kiểm thử; không yêu cầu tôi cung cấp dữ liệu thật.
- Bật xác thực hai lớp cho tài khoản quản trị; ghi nhật ký thao tác quan trọng; có phương án sao lưu và khôi phục.
- Căn cứ cần tuân thủ:
${legal.map((l) => `  + ${l}`).join('\n')}
- Nếu không chắc một văn bản còn hiệu lực hoặc số hiệu chính xác, hãy ghi “cần kiểm tra lại”; không tự tạo số hiệu văn bản.

10. GIAO DIỆN VÀ NGÔN NGỮ
- Toàn bộ giao diện bằng tiếng Việt chuẩn mực, thống nhất thuật ngữ; không dùng khẩu ngữ, không pha từ tiếng Anh khi đã có từ tiếng Việt tương đương.
- Hiển thị tốt trên điện thoại, máy tính bảng và máy tính; cỡ chữ tối thiểu 16px, độ tương phản đủ đọc.
- Việc làm thường xuyên hoàn thành trong không quá 3 bước; có thông báo lỗi dễ hiểu.

11. TIÊU CHÍ NGHIỆM THU
${bullet(s.acceptance)}
- Mỗi vai trò đăng nhập bằng tài khoản mẫu chỉ thấy đúng phạm vi dữ liệu được phân quyền.
- Có bộ dữ liệu mẫu ẩn danh để trình diễn toàn bộ chức năng bắt buộc.

12. CÁCH LÀM VIỆC VỚI TÔI
- Bước 1: Đặt tối đa 5 câu hỏi làm rõ yêu cầu trước khi viết mã.
- Bước 2: Đề xuất kiến trúc, sơ đồ dữ liệu và danh sách màn hình; chờ tôi đồng ý.
- Bước 3: Xây dựng từng phần nhỏ; sau mỗi phần, hướng dẫn tôi cách kiểm tra.
- Bước 4: Rà soát bảo mật, phân quyền và giao diện trên điện thoại trước khi bàn giao.

13. SẢN PHẨM BÀN GIAO
- Mã nguồn hoặc tệp cấu hình hoàn chỉnh, kèm tệp hướng dẫn cài đặt.
- Hướng dẫn sử dụng ngắn cho từng vai trò (có hình minh họa các bước).
- Quy trình vận hành một trang: ai làm gì, khi nào, sao lưu ra sao.
- Danh sách rủi ro và phương án dự phòng khi hệ thống gặp sự cố.`;
}

/** Tất cả khóa {{...}} xuất hiện trong câu lệnh tổng. */
export function promptKeys(text: string): string[] {
  return Array.from(new Set(Array.from(text.matchAll(/\{\{([a-z_]+)\}\}/g)).map((m) => m[1])));
}

/** Khóa do hệ thống tự điền (không cần ô nhập riêng). */
export const AUTO_KEYS = ['cap_hoc', 'cong_nghe', 'yeu_cau_cap_hoc'];

/** Ghi chú cấp học dùng cho {{yeu_cau_cap_hoc}}. */
export function levelNoteText(s: SchoolSystem, level: LevelKey | 'LC'): string {
  if (level === 'LC') {
    return s.levels.map((l) => `- ${LEVEL_LABEL[l]}: ${s.levelNotes[l] ?? ''}`).join('\n');
  }
  return s.levelNotes[level] ? `- ${s.levelNotes[level]}` : `- Hệ thống chủ yếu dành cho ${s.levels.map((l) => LEVEL_LABEL[l]).join(', ')}; hãy đề xuất cách điều chỉnh cho ${LEVEL_LABEL[level]}.`;
}
