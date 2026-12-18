/**
 * Dự án xuyên suốt khóa học: dùng tác tử AI (Google AI Studio, chế độ Build)
 * xây "Cổng thông tin số" của nhà trường, bắt đầu từ website tin tức theo cấp học,
 * mở rộng qua từng buổi thành các công cụ ứng với sản phẩm đầu ra P1–P7.
 *
 * Quy ước tham số: {{khoa}}. Tham số chung xem PROJECT_GLOBALS; {{cap_hoc}} và
 * {{yeu_cau_cap_hoc}} được giao diện tự điền theo cấp học đang chọn.
 */
import type { LevelKey } from './schoolSystems';

export interface StageParam { key: string; label: string; defaultVal: string }
export interface StageStep { title: string; detail: string[]; tip?: string }
export interface FollowUp { label: string; prompt: string }
export interface Trouble { issue: string; fix: string }

export interface Stage {
  id: string; // c0..c8
  order: number;
  session: string | null; // b1..b8
  portfolio: string | null; // P1..P7
  title: string;
  short: string;
  minutes: number;
  goal: string;
  modules: string[]; // thành phần được bổ sung vào cổng
  steps: StageStep[];
  params: StageParam[];
  prompt: string;
  followUps: FollowUp[];
  levelNotes: Record<LevelKey, string>;
  acceptance: string[];
  troubles: Trouble[];
  evidence: string[];
}

export const PROJECT_GLOBALS: StageParam[] = [
  { key: 'ten_truong', label: 'Tên trường (giả lập)', defaultVal: 'Trường THCS Minh Họa' },
  { key: 'dia_ban', label: 'Địa bàn', defaultVal: 'xã Minh Họa, tỉnh Nghệ An' },
  { key: 'khau_hieu', label: 'Khẩu hiệu của trường', defaultVal: 'Kỷ cương – Tình thương – Trách nhiệm' },
  { key: 'mau_chu_dao', label: 'Màu chủ đạo', defaultVal: 'xanh dương đậm (#1d4ed8) và trắng' },
];

export const LEVEL_TEXT: Record<LevelKey, string> = { MN: 'cấp Mầm non', TH: 'cấp Tiểu học', THCS: 'cấp THCS', THPT: 'cấp THPT' };

export const LEVEL_DEFAULTS: Record<LevelKey, { ten_truong: string; khau_hieu: string; mau_chu_dao: string }> = {
  MN: { ten_truong: 'Trường Mầm non Hoa Sen', khau_hieu: 'An toàn – Yêu thương – Chơi mà học', mau_chu_dao: 'cam ấm (#ea580c), xanh lá non và trắng' },
  TH: { ten_truong: 'Trường Tiểu học Minh Họa', khau_hieu: 'Học vui – Sáng tạo – Thân thiện', mau_chu_dao: 'xanh ngọc (#0d9488), vàng ấm và trắng' },
  THCS: { ten_truong: 'Trường THCS Minh Họa', khau_hieu: 'Kỷ cương – Tình thương – Trách nhiệm', mau_chu_dao: 'xanh dương đậm (#1d4ed8) và trắng' },
  THPT: { ten_truong: 'Trường THPT Minh Họa', khau_hieu: 'Tri thức – Bản lĩnh – Hội nhập', mau_chu_dao: 'xanh chàm (#312e81), xanh dương và trắng' },
};

/** Ghi đè tham số riêng của từng chặng theo cấp học khi đổi cấp học. */
export const STAGE_LEVEL_PARAMS: Record<string, Partial<Record<LevelKey, Record<string, string>>>> = {
  c0: {
    MN: { ung_dung_thu: 'đồng hồ đếm ngược hoạt động góc cho trẻ và giáo viên' },
    TH: { ung_dung_thu: 'đồng hồ đếm ngược trò chơi học tập 4C trên lớp' },
    THPT: { ung_dung_thu: 'đồng hồ đếm ngược thảo luận nhóm và thuyết trình dự án' },
  },
  c1: {
    MN: { chuyen_muc_dac_thu: 'Thực đơn tuần; Chơi mà học; Góc cha mẹ', kenh_ket_noi: 'website, Zalo OA lớp, sổ liên lạc điện tử, đón trả trẻ, hộp thư góp ý' },
    TH: { chuyen_muc_dac_thu: 'Thời khóa biểu; Câu lạc bộ 4C; Bán trú', kenh_ket_noi: 'website, nhóm Zalo lớp theo quy ước giờ, sổ liên lạc điện tử, họp phụ huynh' },
    THPT: { chuyen_muc_dac_thu: 'Tuyển sinh lớp 10; Tư vấn hướng nghiệp; Lịch thi tốt nghiệp', kenh_ket_noi: 'website, cổng thông tin học sinh, Zalo OA trường, tư vấn 1-1' },
  },
  c2: {
    MN: { hoat_dong_raci: 'Quản lý khẩu phần ăn bán trú và thu học phí không tiền mặt', vai_tro: 'Hiệu trưởng, Phó hiệu trưởng, Kế toán, Y tế, Nhân viên bếp, Giáo viên mầm non' },
    TH: { hoat_dong_raci: 'Triển khai Học bạ số và nhận xét định kỳ theo Thông tư 27/2020', vai_tro: 'Hiệu trưởng, Phó hiệu trưởng, Tổ trưởng, Giáo viên chủ nhiệm, Giáo viên bộ môn, Văn thư' },
    THPT: { hoat_dong_raci: 'Quản lý hồ sơ tuyển sinh lớp 10 và học bạ số liên thông', vai_tro: 'Hiệu trưởng, Phó hiệu trưởng, Tổ trưởng, Giáo viên chủ nhiệm, Văn thư, Tổ Công nghệ số' },
  },
  c3: {
    MN: { quy_trinh: 'báo cáo sĩ số ăn bán trú và kiểm thực hằng ngày của các nhóm lớp', danh_sach_to: 'Nhóm Nhà trẻ, Mẫu giáo Bé, Mẫu giáo Nhỡ, Mẫu giáo Lớn, Tổ Nuôi dưỡng', chi_so: 'thời gian chốt suất ăn (phút/ngày), tỷ lệ báo ăn đúng giờ, số sai sót khẩu phần' },
    TH: { quy_trinh: 'báo cáo tuần và tiến độ nhập nhận xét Học bạ số của 5 khối lớp', danh_sach_to: 'Khối 1, Khối 2, Khối 3, Khối 4, Khối 5, Tổ Văn phòng', chi_so: 'thời gian tổng hợp (giờ/tuần), tỷ lệ hoàn thành nhận xét đúng hạn, số lần nhắc' },
    THPT: { quy_trinh: 'trình ký kế hoạch dạy học và tổng hợp kết quả ôn thi tốt nghiệp', danh_sach_to: 'Tổ Toán – Tin, Tổ Vật lí – KTCN, Tổ Hóa – Sinh, Tổ Ngữ văn, Tổ Xã hội, Tổ Ngoại ngữ', chi_so: 'thời gian duyệt hồ sơ (giờ), tỷ lệ ký số đúng hạn, số lượt trả lại sửa' },
  },
  c4: {
    MN: { loai_du_lieu: 'danh sách trẻ ẩn danh: mã trẻ, nhóm lớp, dị ứng thực phẩm, lịch tiêm chủng', nhom_nguoi_dung: 'Ban giám hiệu, Y tế, Kế toán, Nhân viên bếp, Giáo viên mầm non, Cha mẹ trẻ', nguoi_phu_trach: 'Phó hiệu trưởng phụ trách bán trú' },
    TH: { loai_du_lieu: 'danh sách học sinh ẩn danh: mã học sinh, lớp, ngày sinh, bán trú, SĐT phụ huynh', nhom_nguoi_dung: 'Ban giám hiệu, Tổ trưởng, Giáo viên chủ nhiệm, Văn thư, Y tế, Phụ huynh' },
    THPT: { loai_du_lieu: 'danh sách học sinh lớp 12 ẩn danh: mã học sinh, tổ hợp môn, đăng ký thi tốt nghiệp', nhom_nguoi_dung: 'Ban giám hiệu, Tổ trưởng, Giáo viên chủ nhiệm, Khảo thí, Văn thư, Phụ huynh' },
  },
  c5: {
    MN: { viec_quan_tri: 'soạn thực đơn tuần; thông báo dặn dò cha mẹ; kế hoạch ngày hội bé đến trường; biên bản họp phụ huynh; viết tin hoạt động; trả lời góp ý; kiểm tra VSATTP; quy trình đón trả trẻ; báo cáo tháng; phiếu khảo sát hài lòng', van_ban_so_tay: 'Điều lệ trường mầm non (TT 51/2020), QĐ 1904/QĐ-BGDĐT, Quy định VSATTP, Luật 91/2025/QH15' },
    TH: { viec_quan_tri: 'soạn thông báo họp phụ huynh; viết nhận xét học bạ tích cực; kế hoạch bồi dưỡng đồng đẳng; biên bản họp khối; viết tin trải nghiệm; quy ước trao đổi phụ huynh; tổng hợp kiểm tra nội bộ; lập SOP; báo cáo sơ kết; phiếu khảo sát', van_ban_so_tay: 'Điều lệ trường Tiểu học, TT 27/2020/TT-BGDĐT, TT 70/2026/TT-BGDĐT, TT 18/2026/TT-BGDĐT, QĐ 4725/QĐ-BGDĐT' },
    THPT: { viec_quan_tri: 'phân tích SWOT báo cáo năm học; thông báo tuyển sinh lớp 10; kế hoạch ôn thi tốt nghiệp; biên bản hội đồng; tư vấn chọn tổ hợp môn; trả lời góp ý; kiểm tra nội bộ; lập SOP eOffice; báo cáo chất lượng; phiếu khảo sát hướng nghiệp', van_ban_so_tay: 'TT 15/2026/TT-BGDĐT, TT 22/2021/TT-BGDĐT, Quy chế thi Tốt nghiệp THPT, TT 18/2026/TT-BGDĐT, Luật 91/2025/QH15' },
  },
  c6: {
    MN: { chi_so_dashboard: 'tỷ lệ trẻ đi học chuyên cần; tỷ lệ theo dõi tăng trưởng; số suất ăn bán trú; sự cố an toàn', ky_nang_ai: 'tư vấn thủ tục nhập học mầm non và gợi ý hoạt động Chơi mà học không màn hình' },
    TH: { chi_so_dashboard: 'tỷ lệ chuyên cần theo lớp; phổ điểm Toán – Tiếng Việt cuối kỳ; tiến độ học bạ số; tỷ lệ phụ huynh đã đọc', ky_nang_ai: 'hỗ trợ viết nhận xét học bạ tích cực theo TT 27/2020 và gợi ý trò chơi 4C' },
    THPT: { chi_so_dashboard: 'phổ điểm thi thử tốt nghiệp theo tổ hợp môn; học sinh cần hỗ trợ ôn tập; tiến độ ký số hồ sơ; tỷ lệ tư vấn hướng nghiệp', ky_nang_ai: 'tư vấn tuyển sinh lớp 10 và chọn tổ hợp môn theo năng lực, sở thích' },
  },
  c7: {
    MN: { tieu_chi: 'an toàn thể chất và cảm xúc; trẻ chủ động chơi mà học; không lạm dụng thiết bị màn hình; đồ dùng trực quan phù hợp lứa tuổi; tương tác cô – trẻ ấm áp' },
    TH: { tieu_chi: 'mục tiêu bài học rõ ràng; học liệu số trực quan sinh động; học sinh tham gia trò chơi 4C; phản hồi phân hóa kịp thời; an toàn thiết bị' },
    THPT: { tieu_chi: 'nhiệm vụ nghiên cứu hoặc dự án có dữ liệu; trực quan hóa kiến thức hiệu quả; học sinh tự đánh giá và kiểm chứng nguồn AI; phát triển năng lực tự học' },
  },
  c8: {
    MN: { van_de_uu_tien: 'quản lý bán trú – dinh dưỡng thủ công; kênh liên lạc phụ huynh chưa thống nhất; thiếu kho học liệu Chơi mà học không màn hình' },
    TH: { van_de_uu_tien: 'áp lực tin nhắn ngoài giờ cho GVCN; nhập nhận xét học bạ điện tử mất nhiều thời gian; thiếu học liệu trực quan 4C' },
    THPT: { van_de_uu_tien: 'phân tích phổ điểm thi thử còn thủ công; duyệt hồ sơ giấy tốn thời gian; cần thư viện Kỹ năng AI dùng chung và bảo mật dữ liệu lớp 12' },
  },
  c9: {
    MN: { mon_hoc: 'Phát triển nhận thức / Ngôn ngữ / Thể chất / Thẩm mỹ', dang_cau_hoi: 'chọn hình đúng, ghép cặp, tình huống sư phạm, câu hỏi mở', so_ma_de: '2' },
    TH: { mon_hoc: 'Toán / Tiếng Việt / Khoa học / Tiếng Anh / Tin học', dang_cau_hoi: 'nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận', so_ma_de: '2' },
    THPT: { mon_hoc: 'Toán học / Vật lí / Hóa học / Ngữ văn / Tiếng Anh / Tin học', dang_cau_hoi: 'nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận', so_ma_de: '4' },
  },
  c10: {
    MN: { chu_de_tro_choi: 'Thế giới động vật, hoa quả và an toàn giao thông', so_doi_choi: '2', thoi_luong_cau: '30 giây' },
    TH: { chu_de_tro_choi: 'Ôn tập Toán – Tiếng Việt – Khoa học vui 4C', so_doi_choi: '4', thoi_luong_cau: '20 giây' },
    THPT: { chu_de_tro_choi: 'Chinh phục kiến thức ôn thi Tốt nghiệp & Hướng nghiệp', so_doi_choi: '4', thoi_luong_cau: '15 giây' },
  },
};

/** Ràng buộc chung được nối vào cuối mọi câu lệnh chính. */
export const COMMON_RULES = `RÀNG BUỘC CHUNG (áp dụng cho mọi lần chỉnh sửa)
- Toàn bộ giao diện bằng tiếng Việt chuẩn mực; không dùng khẩu ngữ; không pha từ tiếng Anh khi đã có từ tiếng Việt tương đương.
- Ứng dụng chạy hoàn toàn trên trình duyệt; dữ liệu lưu trong bộ nhớ trình duyệt (localStorage); mỗi khu chức năng có nút "Xuất dữ liệu" và "Nhập dữ liệu" dạng tệp JSON để sao lưu.
- Chỉ dùng dữ liệu mẫu ẩn danh (ví dụ HS_DEMO_01, GV_DEMO_01, Phụ huynh DEMO); tuyệt đối không tạo họ tên, số điện thoại, địa chỉ giống người thật.
- Hiển thị tốt trên điện thoại và máy tính; cỡ chữ tối thiểu 16px; màu chủ đạo {{mau_chu_dao}}; dùng biểu tượng dạng nét thống nhất.
- Giữ nguyên toàn bộ chức năng đã có; chỉ thay đổi phần được yêu cầu.
- Cuối mỗi câu trả lời: liệt kê các tệp đã thay đổi và 3 bước để tôi tự kiểm tra kết quả.`;

export const STAGES: Stage[] = [
  {
    id: 'c0', order: 0, session: null, portfolio: null, minutes: 30,
    title: 'Chuẩn bị và làm quen với tác tử AI',
    short: 'Tài khoản, giao diện chế độ Build, hồ sơ nội dung mẫu',
    goal: 'Mở được Google AI Studio ở chế độ Build, hiểu bố cục màn hình, chuẩn bị sẵn nội dung mẫu ẩn danh và nắm 5 nguyên tắc làm việc an toàn với tác tử AI.',
    modules: ['Hồ sơ nội dung mẫu của trường (văn bản)', 'Ứng dụng thử nghiệm đầu tiên'],
    steps: [
      { title: 'Đăng nhập', detail: ['Mở trình duyệt Chrome hoặc Edge trên máy tính.', 'Truy cập aistudio.google.com và đăng nhập bằng tài khoản Google (ưu tiên tài khoản do nhà trường cấp nếu chính sách của trường cho phép).', 'Lần đầu sử dụng: đọc và chấp nhận điều khoản dịch vụ.'], tip: 'Nếu tài khoản trường bị chặn truy cập, liên hệ quản trị viên Google Workspace của trường hoặc dùng tài khoản cá nhân chỉ với dữ liệu mẫu.' },
      { title: 'Vào chế độ Build', detail: ['Ở thanh bên trái, chọn mục "Build".', 'Màn hình chia hai phần: bên trái là khung trò chuyện với tác tử, bên phải là khung xem trước ứng dụng và khung mã nguồn.', 'Quan sát sơ đồ giao diện ở trang tổng quan để nhận biết từng vùng.'] },
      { title: 'Chạy thử một ứng dụng nhỏ', detail: ['Sao chép câu lệnh khởi động ở bên dưới, dán vào ô mô tả và nhấn gửi.', 'Chờ tác tử tạo tệp và hiển thị bản xem trước (thường 1–3 phút).', 'Bấm thử các nút trong khung xem trước; mở khung mã để thấy tác tử đã viết những tệp nào.'] },
      { title: 'Làm quen với điểm khôi phục', detail: ['Gửi thêm một yêu cầu chỉnh sửa nhỏ (ví dụ đổi màu nút).', 'Tìm điểm khôi phục (checkpoint) của lần chỉnh sửa trước trong khung trò chuyện và thử khôi phục.', 'Ghi nhớ: trước mỗi thay đổi lớn, luôn biết mình sẽ quay về điểm nào nếu hỏng.'] },
      { title: 'Chuẩn bị hồ sơ nội dung mẫu', detail: ['Mở một tệp văn bản, điền: tên trường giả lập, khẩu hiệu, 5 tin tức mẫu (tiêu đề + 3–4 câu), 3 thông báo mẫu, giờ làm việc, sơ đồ tổ chức (chỉ ghi chức danh).', 'Không dùng ảnh, họ tên, số điện thoại thật của học sinh và cha mẹ.', 'Lưu tệp để dán vào tác tử ở Chặng 1.'] },
    ],
    params: [P('ung_dung_thu', 'Ứng dụng thử nghiệm', 'đồng hồ đếm ngược thời gian thảo luận nhóm')],
    prompt: `Hãy tạo một ứng dụng web nhỏ: {{ung_dung_thu}}, dùng trong buổi tập huấn của {{ten_truong}}.
Yêu cầu:
- Giao diện tiếng Việt, gọn, dễ đọc trên máy chiếu và điện thoại; màu chủ đạo {{mau_chu_dao}}.
- Có nút Bắt đầu, Tạm dừng, Đặt lại; cho phép nhập số phút.
- Khi hết giờ: hiển thị thông báo lớn "Hết thời gian" và đổi màu nền nhẹ.
- Không cần đăng nhập, không lưu dữ liệu cá nhân.
- Điều chỉnh theo cấp học: {{yeu_cau_cap_hoc}}
Sau khi tạo xong, giải thích ngắn gọn ứng dụng gồm những tệp nào và mỗi tệp làm gì.`,
    followUps: [
      { label: 'Chỉnh sửa nhỏ', prompt: 'Đổi màu nút Bắt đầu sang xanh lá, tăng cỡ chữ đồng hồ lên gấp đôi. Giữ nguyên các phần khác.' },
      { label: 'Yêu cầu giải thích', prompt: 'Giải thích cho người không biết lập trình: khi tôi bấm nút Bắt đầu thì ứng dụng xử lý theo những bước nào?' },
    ],
    levelNotes: {
      MN: 'Chuẩn bị nội dung mẫu: thực đơn tuần, hoạt động của bé, lịch đón trả trẻ, góc cha mẹ. Giao diện đồng hồ dùng màu cam ấm, góc bo tròn lớn, biểu tượng mặt trời hoặc hoa lá đáng yêu.',
      TH: 'Chuẩn bị nội dung mẫu: thời khóa biểu, câu lạc bộ 4C, hoạt động trải nghiệm, thông báo bán trú. Giao diện đồng hồ dùng màu xanh ngọc tươi sáng, huy hiệu sao cổ vũ.',
      THCS: 'Chuẩn bị nội dung mẫu: tuyển sinh lớp 6, lịch kiểm tra định kỳ, hoạt động Đội, câu lạc bộ. Giao diện đồng hồ gọn, rõ, dễ đọc từ cuối lớp.',
      THPT: 'Chuẩn bị nội dung mẫu: tuyển sinh lớp 10, tư vấn hướng nghiệp, lịch thi, hoạt động Đoàn. Giao diện đồng hồ hiện đại, có vòng tiến độ SVG chuyển động mượt.',
    },
    acceptance: ['Đăng nhập và mở được chế độ Build.', 'Tạo được ứng dụng thử nghiệm và bấm thử trong khung xem trước.', 'Đã thử khôi phục về một điểm khôi phục trước đó.', 'Có tệp hồ sơ nội dung mẫu ẩn danh.'],
    troubles: [
      { issue: 'Không thấy mục "Build".', fix: 'Thu nhỏ hoặc mở rộng thanh bên trái; tải lại trang; kiểm tra tài khoản đủ điều kiện sử dụng theo khu vực và độ tuổi.' },
      { issue: 'Tác tử trả lời bằng tiếng Anh.', fix: 'Thêm câu: "Hãy luôn trả lời và viết giao diện bằng tiếng Việt."' },
      { issue: 'Khung xem trước trắng hoặc báo lỗi.', fix: 'Sao chép nguyên văn thông báo lỗi, dán vào khung trò chuyện kèm câu "Hãy sửa lỗi này, giữ nguyên chức năng".' },
    ],
    evidence: ['Ảnh chụp màn hình ứng dụng thử nghiệm.'],
  },
  {
    id: 'c1', order: 1, session: 'b1', portfolio: 'P1', minutes: 90,
    title: 'Website tin tức của nhà trường',
    short: 'Trang chủ, tin tức, thông báo, công khai, liên hệ, kênh kết nối phụ huynh',
    goal: 'Tạo website tin tức theo đặc thù cấp học, có khu quản lý bài viết đơn giản, chuyên mục công khai và trang kênh kết nối phụ huynh phân loại theo mức độ công khai (sản phẩm P1).',
    modules: ['Trang chủ', 'Tin tức – Sự kiện', 'Thông báo', 'Giới thiệu', 'Công khai', 'Liên hệ', 'Kênh kết nối phụ huynh', 'Khu biên tập bài viết'],
    steps: [
      { title: 'Tạo dự án mới', detail: ['Trong chế độ Build, bắt đầu một ứng dụng mới.', 'Kiểm tra khung "Thông tin chung của trường" (tên trường, cấp học, khẩu hiệu, màu chủ đạo); thông tin này đã được điền sẵn vào câu lệnh.', 'Sửa các ô trong khung "Tham số của chặng" cho phù hợp với trường mình.'] },
      { title: 'Gửi câu lệnh chính', detail: ['Bấm "Sao chép câu lệnh", dán vào ô mô tả, gửi.', 'Khi tác tử hỏi lại, trả lời ngắn gọn, đúng câu hỏi.', 'Chờ bản xem trước hoàn chỉnh; không gửi yêu cầu mới khi tác tử đang viết mã.'] },
      { title: 'Đưa nội dung mẫu vào', detail: ['Dán hồ sơ nội dung mẫu đã chuẩn bị ở Chặng 0 kèm câu: "Thay toàn bộ nội dung minh họa bằng nội dung dưới đây".', 'Kiểm tra từng trang: tiêu đề, ngày đăng, chuyên mục.'] },
      { title: 'Kiểm tra trên điện thoại', detail: ['Thu hẹp khung xem trước hoặc dùng chế độ xem điện thoại (nếu có).', 'Kiểm tra menu thu gọn, ảnh không tràn, chữ đủ lớn.', 'Dùng câu lệnh bổ sung "Sửa hiển thị trên điện thoại" nếu cần.'] },
      { title: 'Rà soát và lưu', detail: ['Đối chiếu danh sách nghiệm thu bên dưới, đánh dấu từng mục.', 'Đặt tên dự án, ghi nhận điểm khôi phục ổn định; tải mã nguồn (tệp nén) về máy để sao lưu.'], tip: 'Khu biên tập dùng mật khẩu đặt trong mã chỉ để minh họa; không dùng cách này cho website thật.' },
    ],
    params: [
      P('chuyen_muc_dac_thu', 'Chuyên mục đặc thù', 'Tuyển sinh lớp 6; Câu lạc bộ; Gương sáng học đường'),
      P('so_tin_mau', 'Số tin tức mẫu', '6'),
      P('kenh_ket_noi', 'Các kênh kết nối phụ huynh', 'website, nhóm Zalo lớp, sổ liên lạc điện tử, họp phụ huynh, hộp thư góp ý'),
    ],
    prompt: `VAI TRÒ: Bạn là kỹ sư phần mềm kiêm chuyên gia truyền thông giáo dục. Hãy xây dựng website tin tức cho {{ten_truong}} ({{cap_hoc}}, {{dia_ban}}). Khẩu hiệu: "{{khau_hieu}}".

1. CẤU TRÚC TRANG (menu chính)
- Trang chủ: ảnh bìa minh họa (dùng hình vẽ hoặc khối màu, không dùng ảnh người thật), khẩu hiệu, 3 tin mới nhất, thông báo nổi bật, số liệu nhanh của trường (dữ liệu mẫu).
- Tin tức – Sự kiện: danh sách thẻ tin có ảnh minh họa, ngày đăng, chuyên mục; lọc theo chuyên mục; trang chi tiết tin.
- Thông báo: danh sách theo thời gian, đánh dấu "Quan trọng".
- Giới thiệu: lịch sử, sứ mệnh – tầm nhìn, cơ cấu tổ chức (chỉ ghi chức danh).
- Công khai: các mục công khai theo quy định, mỗi mục có năm học, ngày cập nhật và tệp đính kèm mẫu.
- Liên hệ: địa chỉ, giờ làm việc, biểu mẫu góp ý (chỉ hiển thị thông báo "đã gửi", không gửi đi đâu).
- Chuyên mục đặc thù: {{chuyen_muc_dac_thu}}.

2. KÊNH KẾT NỐI PHỤ HUYNH (sản phẩm P1)
Tạo trang "Kênh kết nối phụ huynh" gồm bảng các kênh: {{kenh_ket_noi}}. Mỗi kênh có: mục đích, mức độ (Công khai / Nội bộ / Riêng tư), loại thông tin được phép đăng, thông tin không được đăng, người chịu trách nhiệm, thời gian phản hồi cam kết. Dùng nhãn màu cho 3 mức độ.

3. KHU BIÊN TẬP (minh họa)
- Nút "Khu biên tập" ở chân trang, vào bằng mật khẩu mẫu "bientap2026" (ghi rõ trên giao diện: chỉ dùng để minh họa).
- Thêm, sửa, xóa tin tức và thông báo; chọn chuyên mục; xem trước trước khi đăng.
- Dữ liệu lưu trong localStorage; tạo sẵn {{so_tin_mau}} tin mẫu phù hợp {{cap_hoc}}.

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

5. THIẾT KẾ
- Đầu trang nổi bật: biểu trưng dạng chữ viết tắt tên trường, tên trường, khẩu hiệu; menu thu gọn trên điện thoại.
- Chân trang: thông tin liên hệ, liên kết nhanh, dòng bản quyền.
- Bố cục thoáng, nền sáng, thẻ bo góc nhẹ, tận dụng chiều rộng màn hình máy tính bằng lưới 2–3 cột.

${'{{RANG_BUOC_CHUNG}}'}

Trước khi viết mã, hãy hỏi tôi tối đa 3 câu để làm rõ yêu cầu.`,
    followUps: [
      { label: 'Sửa hiển thị trên điện thoại', prompt: 'Kiểm tra toàn bộ trang ở chiều rộng 390px: menu thu gọn thành nút ba gạch, thẻ tin xếp 1 cột, bảng kênh kết nối chuyển thành dạng thẻ. Sửa mọi chỗ tràn ngang. Giữ nguyên chức năng.' },
      { label: 'Làm đầu trang nổi bật hơn', prompt: 'Làm đầu trang nổi bật hơn: nền màu chủ đạo, chữ trắng, biểu trưng tròn, khẩu hiệu ở dòng dưới; khi cuộn xuống, đầu trang thu gọn và dính ở trên cùng.' },
      { label: 'Thêm tìm kiếm', prompt: 'Thêm ô tìm kiếm ở đầu trang, tìm theo tiêu đề và nội dung tin tức, thông báo; hiển thị kết quả ngay khi gõ.' },
      { label: 'Rà soát ngôn từ', prompt: 'Rà soát toàn bộ chữ trên giao diện: thay khẩu ngữ bằng văn phong hành chính – giáo dục chuẩn mực, thay từ tiếng Anh bằng từ tiếng Việt, thống nhất cách viết hoa. Liệt kê các thay đổi.' },
    ],
    levelNotes: {
      MN: 'Chuyên mục ưu tiên: Thực đơn tuần, Hoạt động của bé, Góc cha mẹ, Lịch đón trả trẻ. Phong cách hình ảnh: màu sắc tươi sáng, ấm áp, góc bo tròn mềm mại, minh họa SVG nhí nhảnh đáng yêu (mặt trời mỉm cười, mây, hoa lá, cầu vồng, đồ chơi); không lộ khuôn mặt trẻ.',
      TH: 'Chuyên mục ưu tiên: Thời khóa biểu, Câu lạc bộ, Hoạt động trải nghiệm, Bán trú. Phong cách hình ảnh: sinh động, thân thiện, dùng nhiều biểu tượng học cụ, huy hiệu sao thi đua và thẻ minh họa trực quan.',
      THCS: 'Chuyên mục ưu tiên: Tuyển sinh lớp 6, Lịch kiểm tra định kỳ, Hoạt động Đội, Gương sáng học đường (chỉ đăng khi có đồng ý của cha mẹ). Phong cách hình ảnh: hiện đại, mạch lạc, kết hợp thẻ thông tin và biểu tượng khoa học – công nghệ.',
      THPT: 'Chuyên mục ưu tiên: Tuyển sinh lớp 10, Tư vấn hướng nghiệp, Lịch thi, Hoạt động Đoàn, Thông tin tốt nghiệp. Phong cách hình ảnh: hiện đại, chuyên sâu; tích hợp chuyển động mượt (CSS/SVG animation nhẹ nhàng), sơ đồ trực quan hóa kiến thức và đồ thị phân tích dữ liệu.',
    },
    acceptance: [
      'Đủ 6 trang của menu chính và chuyên mục đặc thù; chuyển trang không lỗi.',
      'Thêm được một tin mới trong khu biên tập và tin hiển thị ngay ở Trang chủ.',
      'Trang Kênh kết nối phụ huynh có đủ 3 mức độ công khai và người chịu trách nhiệm cho mỗi kênh.',
      'Không có họ tên, số điện thoại, ảnh khuôn mặt của học sinh, phụ huynh thật.',
      'Hiển thị tốt ở chiều rộng điện thoại: không tràn ngang, menu thu gọn.',
      'Toàn bộ chữ trên giao diện là tiếng Việt chuẩn mực.',
    ],
    troubles: [
      { issue: 'Tác tử tạo quá nhiều trang, bỏ sót chức năng chính.', fix: 'Gửi: "Chỉ giữ các trang trong mục 1; kiểm tra lại từng yêu cầu trong mục 1–3 và báo cáo mục nào chưa làm."' },
      { issue: 'Tin mới thêm biến mất khi tải lại.', fix: 'Gửi: "Dữ liệu chưa được lưu vào localStorage. Hãy lưu sau mỗi lần thêm, sửa, xóa và nạp lại khi mở trang."' },
      { issue: 'Ảnh minh họa là ảnh người thật lấy từ internet.', fix: 'Gửi: "Thay toàn bộ ảnh bằng hình minh họa dạng vẽ hoặc khối màu có biểu tượng; không dùng ảnh người thật."' },
      { issue: 'Sửa một chỗ làm hỏng chỗ khác.', fix: 'Khôi phục về điểm khôi phục ổn định gần nhất, sau đó gửi lại yêu cầu ngắn gọn hơn, mỗi lần một thay đổi.' },
    ],
    evidence: ['Ảnh chụp Trang chủ trên máy tính và điện thoại.', 'Ảnh chụp trang Kênh kết nối phụ huynh.', 'Tệp mã nguồn đã tải về (tệp nén).'],
  },
  {
    id: 'c2', order: 2, session: 'b2', portfolio: 'P2', minutes: 60,
    title: 'Khu nội bộ: phân công RACI và văn hóa số',
    short: 'Ma trận RACI tương tác, bộ quy tắc văn hóa số, kế hoạch 30 ngày',
    goal: 'Bổ sung khu nội bộ cho cán bộ, giáo viên với ma trận RACI có kiểm tra quy tắc, bộ quy tắc văn hóa số và kế hoạch thắng lợi ngắn hạn 30 ngày (sản phẩm P2).',
    modules: ['Khu nội bộ (tách khỏi phần công khai)', 'Ma trận RACI tương tác', 'Bộ quy tắc văn hóa số', 'Kế hoạch 30 ngày'],
    steps: [
      { title: 'Tạo điểm khôi phục', detail: ['Mở lại dự án của Chặng 1; xác nhận bản xem trước đang chạy ổn định.', 'Ghi nhớ điểm khôi phục hiện tại trước khi bổ sung.'] },
      { title: 'Gửi câu lệnh chính', detail: ['Tùy chỉnh tham số: hoạt động cần phân công, các vai trò.', 'Sao chép câu lệnh và gửi; trả lời câu hỏi làm rõ nếu có.'] },
      { title: 'Thử quy tắc RACI', detail: ['Cố ý để một dòng có 2 người "A" hoặc không có "R".', 'Kiểm tra ứng dụng có cảnh báo đúng không.', 'Đối chiếu với Sổ tay Ma trận RACI của khóa học.'] },
      { title: 'Hoàn thiện nội dung', detail: ['Rà soát bộ quy tắc văn hóa số: mỗi quy tắc có ví dụ nên và không nên.', 'Kế hoạch 30 ngày: mỗi việc có người phụ trách, hạn, minh chứng.', 'Tải mã nguồn sao lưu.'] },
    ],
    params: [
      P('hoat_dong_raci', 'Hoạt động cần phân công', 'Cập nhật tin tức lên website nhà trường'),
      P('vai_tro', 'Các vai trò', 'Hiệu trưởng, Phó hiệu trưởng, Tổ trưởng, Giáo viên chủ nhiệm, Văn thư, Giáo viên Tin học'),
      P('so_quy_tac', 'Số quy tắc văn hóa số', '10'),
    ],
    prompt: `Tiếp tục phát triển website hiện có của {{ten_truong}} ({{cap_hoc}}). Giữ nguyên toàn bộ phần công khai.

1. KHU NỘI BỘ
- Thêm mục "Khu nội bộ" ở chân trang (dùng chung mật khẩu minh họa với khu biên tập, ghi rõ chỉ để minh họa).
- Khu nội bộ có menu riêng ở cột bên trái, tách biệt hẳn với phần công khai. Các chặng sau sẽ tiếp tục thêm mục vào menu này.

2. MA TRẬN RACI (sản phẩm P2)
- Bảng: hàng là các bước công việc, cột là vai trò ({{vai_tro}}); mỗi ô chọn R, A, C, I hoặc để trống.
- Tạo sẵn ma trận mẫu cho hoạt động "{{hoat_dong_raci}}" gồm 5–7 bước.
- Tự động kiểm tra và cảnh báo ngay trên dòng: mỗi bước có đúng 1 "A"; có ít nhất 1 "R"; một người không giữ quá nhiều "R" (đếm theo cột).
- Có chú giải R, A, C, I bằng lời dễ hiểu; cho phép thêm, xóa bước và vai trò; in hoặc xuất ra tệp bảng tính (CSV).

3. BỘ QUY TẮC VĂN HÓA SỐ
- {{so_quy_tac}} quy tắc cho cán bộ, giáo viên khi dùng các kênh số; mỗi quy tắc gồm: nội dung, ví dụ nên làm, ví dụ không nên làm, biểu tượng.
- Có nút "Tôi đã đọc và cam kết thực hiện" (lưu trong localStorage).

4. KẾ HOẠCH THẮNG LỢI 30 NGÀY
- Bảng việc: tên việc, người phụ trách, hạn, minh chứng, trạng thái; thanh tiến độ tổng.

5. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Thêm ma trận khác', prompt: 'Thêm nút "Tạo ma trận mới" để lập nhiều ma trận RACI cho các hoạt động khác nhau, chọn ma trận từ danh sách.' },
      { label: 'Giải thích cảnh báo', prompt: 'Khi có cảnh báo trên một dòng RACI, hiển thị gợi ý cách sửa bằng một câu ngắn (ví dụ: "Chọn một người duy nhất chịu trách nhiệm cuối cùng").' },
    ],
    levelNotes: {
      MN: 'Hoạt động gợi ý: quản lý khẩu phần ăn bán trú và thu học phí không tiền mặt; vai trò gồm BGH, Kế toán, Y tế, Nhân viên bếp, GVMN. Bộ quy tắc nhấn mạnh xin đồng ý của cha mẹ trước khi đăng ảnh trẻ (Luật 91/2025). Giao diện khu nội bộ thân thiện, thẻ bo tròn ấm áp.',
      TH: 'Hoạt động gợi ý: triển khai Học bạ số theo TT 27/2020 & TT 70/2026; vai trò gồm BGH, Văn thư, Tổ trưởng, GVCN, GV bộ môn. Bộ quy tắc nhấn mạnh quy ước giờ nhắn tin với phụ huynh. Giao diện trực quan, nhãn màu rõ ràng.',
      THCS: 'Hoạt động gợi ý: triển khai Sổ điểm điện tử, Học bạ số (TT 70/2026) và KHBD điện tử thay sổ giấy; vai trò có Tổng phụ trách Đội. Bộ quy tắc nhấn mạnh giao tiếp chuẩn mực trên nhóm công vụ và nhóm lớp.',
      THPT: 'Hoạt động gợi ý: quản lý hồ sơ tuyển sinh lớp 10, học bạ số liên thông xét tốt nghiệp/ĐH; vai trò có Bí thư Đoàn và Tổ Công nghệ số nòng cốt. Giao diện hiện đại, có thanh tiến độ 30 ngày trực quan.',
    },
    acceptance: ['Phần công khai không thay đổi so với Chặng 1.', 'Ma trận mẫu hiển thị đủ bước và vai trò.', 'Cảnh báo xuất hiện đúng khi một dòng có 2 "A" hoặc không có "R".', 'Bộ quy tắc có ví dụ nên và không nên cho từng quy tắc.', 'Kế hoạch 30 ngày có người phụ trách và hạn cho mỗi việc.'],
    troubles: [
      { issue: 'Khu nội bộ hiển thị lẫn trong menu công khai.', fix: 'Gửi: "Tách khu nội bộ thành trang riêng, chỉ vào được từ liên kết ở chân trang; menu công khai giữ nguyên như Chặng 1."' },
      { issue: 'Kiểm tra RACI không chạy khi đổi ô.', fix: 'Gửi: "Chạy lại kiểm tra quy tắc ngay sau mỗi lần thay đổi một ô và khi tải trang."' },
    ],
    evidence: ['Ảnh chụp ma trận RACI có cảnh báo.', 'Ảnh chụp bộ quy tắc văn hóa số.', 'Tệp CSV ma trận RACI.'],
  },
  {
    id: 'c3', order: 3, session: 'b3', portfolio: 'P3', minutes: 75,
    title: 'Điều hành số: giao việc, biểu mẫu, báo cáo',
    short: 'Bảng công việc theo cột, báo cáo tuần, quy trình chuẩn, chỉ số trước – sau',
    goal: 'Bổ sung khu điều hành gồm bảng công việc theo cột, biểu mẫu báo cáo tuần có tổng hợp tự động, trang quy trình chuẩn (SOP) và bảng chỉ số trước – sau (sản phẩm P3).',
    modules: ['Bảng công việc theo cột', 'Biểu mẫu báo cáo tuần', 'Tổng hợp báo cáo', 'Quy trình chuẩn (SOP)', 'Chỉ số trước – sau'],
    steps: [
      { title: 'Chuẩn bị', detail: ['Xác định một quy trình thật của trường sẽ số hóa (ví dụ báo cáo tuần của tổ).', 'Chọn 3–5 chỉ số đo hiệu quả trước và sau khi số hóa.'] },
      { title: 'Gửi câu lệnh chính và chạy thử', detail: ['Gửi câu lệnh; kéo thả thử thẻ công việc giữa các cột.', 'Nộp thử 3 báo cáo mẫu của 3 tổ; xem bảng tổng hợp.'] },
      { title: 'Hoàn thiện quy trình chuẩn', detail: ['Đọc trang SOP do tác tử tạo, sửa cho đúng thực tế trường.', 'Nhập số liệu trước – sau (có thể giả định) để thấy cách tính.'] },
    ],
    params: [
      P('quy_trinh', 'Quy trình cần số hóa', 'nộp và tổng hợp báo cáo tuần của tổ chuyên môn'),
      P('danh_sach_to', 'Danh sách tổ', 'Tổ Toán – Tin, Tổ Ngữ văn, Tổ Khoa học tự nhiên, Tổ Xã hội, Tổ Văn phòng'),
      P('chi_so', 'Chỉ số trước – sau', 'thời gian tổng hợp (giờ/tuần), số báo cáo nộp đúng hạn, số lần nhắc nộp'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Điều hành" vào menu khu nội bộ.

1. BẢNG CÔNG VIỆC THEO CỘT
- 4 cột: Cần làm, Đang làm, Chờ nghiệm thu, Hoàn thành; kéo thả thẻ giữa các cột (trên điện thoại dùng nút chuyển cột).
- Thẻ gồm: tên việc, người thực hiện, người chịu trách nhiệm, hạn, sản phẩm đầu ra, mức ưu tiên; thẻ quá hạn đổi màu.
- Lọc theo người và theo tổ.

2. BIỂU MẪU BÁO CÁO TUẦN
- Quy trình: {{quy_trinh}}; các tổ: {{danh_sach_to}}.
- Biểu mẫu: tổ, tuần, số liệu chính, việc đã làm, khó khăn, đề xuất.
- Bảng tổng hợp tự động theo tuần: tổ đã nộp, tổ chưa nộp (tô đỏ), tổng hợp khó khăn và đề xuất.
- Xuất tổng hợp ra CSV và bản in gọn cho giao ban.

3. QUY TRÌNH CHUẨN (SOP)
- Trang mô tả quy trình mới theo bước: ai làm, làm gì, khi nào, sản phẩm, công cụ; kèm sơ đồ luồng đơn giản.

4. CHỈ SỐ TRƯỚC – SAU
- Bảng chỉ số: {{chi_so}}; nhập giá trị trước và sau; tự tính mức thay đổi (%) và hiển thị biểu đồ cột so sánh.
- Ghi rõ nguồn số liệu và cách tính bên dưới biểu đồ.

5. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Nhắc hạn', prompt: 'Thêm khu "Việc sắp đến hạn" ở đầu bảng công việc, liệt kê việc còn dưới 2 ngày, sắp xếp theo hạn.' },
      { label: 'Mẫu việc lặp lại', prompt: 'Thêm chức năng tạo việc từ mẫu lặp lại hằng tuần (ví dụ "Nộp báo cáo tuần"), tự sinh thẻ mới mỗi thứ Hai.' },
    ],
    levelNotes: {
      MN: 'Quy trình gợi ý: báo cáo hằng ngày của các nhóm lớp (sĩ số ăn bán trú, sức khỏe, cân nặng/chiều cao định kỳ, kiểm thực VSATTP); Kanban quản lý ngày hội của trẻ. Biểu mẫu gọn nhẹ để GVMN thao tác nhanh trên điện thoại.',
      TH: 'Quy trình gợi ý: báo cáo tuần 5 khối lớp (chuyên cần, bán trú, tiến độ nhập nhận xét Học bạ số TT 27/2020, hoạt động 4C). Bảng tổng hợp có nhãn màu phân biệt 5 khối.',
      THCS: 'Quy trình gợi ý: báo cáo tuần các tổ chuyên môn (tiến độ chương trình, KHBD đã duyệt, kiểm tra giữa kỳ, ôn thi vào 10). SOP thể hiện rõ luồng từ GV → Tổ trưởng → PHT chuyên môn.',
      THPT: 'Quy trình gợi ý: trình ký kế hoạch dạy học không giấy (eOffice + chữ ký số) và tổng hợp kết quả ôn thi Tốt nghiệp THPT, thi HSG. Biểu đồ trước – sau có chuyển động mượt và trực quan hóa hiệu quả giảm tải.',
    },
    acceptance: ['Kéo thả thẻ hoạt động; thẻ quá hạn đổi màu.', 'Tổng hợp báo cáo hiển thị đúng tổ đã nộp và chưa nộp từ 3 báo cáo mẫu.', 'Trang SOP có đủ: người làm, việc làm, thời điểm, sản phẩm.', 'Biểu đồ trước – sau ghi rõ nguồn số liệu và cách tính.'],
    troubles: [
      { issue: 'Kéo thả không hoạt động trên điện thoại.', fix: 'Gửi: "Trên màn hình cảm ứng, thêm nút mũi tên để chuyển thẻ sang cột trước, sau."' },
      { issue: 'Tổng hợp đếm sai khi một tổ nộp hai lần.', fix: 'Gửi: "Mỗi tổ mỗi tuần chỉ giữ báo cáo mới nhất; báo cáo cũ lưu vào lịch sử."' },
    ],
    evidence: ['Ảnh chụp bảng công việc.', 'Tệp CSV tổng hợp báo cáo.', 'Ảnh chụp biểu đồ chỉ số trước – sau.'],
  },
  {
    id: 'c4', order: 4, session: 'b4', portfolio: 'P4', minutes: 75,
    title: 'Dữ liệu và an toàn thông tin',
    short: 'Công cụ làm sạch dữ liệu, ma trận quyền, quy chế, danh sách kiểm tra sự cố',
    goal: 'Bổ sung khu dữ liệu và an toàn: công cụ làm sạch tệp dữ liệu chạy hoàn toàn trên trình duyệt, ma trận phân quyền, dự thảo quy chế bảo vệ dữ liệu và danh sách kiểm tra xử lý sự cố (sản phẩm P4); đồng thời rà soát toàn bộ website về dữ liệu cá nhân.',
    modules: ['Công cụ làm sạch dữ liệu', 'Ma trận phân quyền', 'Dự thảo quy chế', 'Danh sách kiểm tra sự cố', 'Báo cáo rà soát dữ liệu cá nhân'],
    steps: [
      { title: 'Chuẩn bị tệp mẫu', detail: ['Dùng tệp dữ liệu mẫu ẩn danh của khóa học hoặc nhờ tác tử tạo tệp CSV 40 dòng có lỗi cố ý (trùng dòng, sai định dạng ngày, thừa khoảng trắng).', 'Tuyệt đối không tải lên tệp có dữ liệu học sinh thật.'] },
      { title: 'Gửi câu lệnh chính và thử làm sạch', detail: ['Nạp tệp mẫu; xem báo cáo lỗi; bấm làm sạch; tải tệp kết quả.', 'So sánh số dòng trước và sau.'] },
      { title: 'Rà soát an toàn toàn website', detail: ['Gửi câu lệnh bổ sung "Rà soát dữ liệu cá nhân".', 'Đọc báo cáo, yêu cầu sửa từng điểm.'] },
    ],
    params: [
      P('loai_du_lieu', 'Loại dữ liệu mẫu', 'danh sách học sinh ẩn danh: mã học sinh, lớp, ngày sinh, giới tính, chuyên cần'),
      P('nhom_nguoi_dung', 'Nhóm người dùng phân quyền', 'Ban giám hiệu, Tổ trưởng, Giáo viên chủ nhiệm, Giáo viên bộ môn, Văn thư, Phụ huynh'),
      P('nguoi_phu_trach', 'Người phụ trách bảo vệ dữ liệu', 'Phó hiệu trưởng phụ trách cơ sở vật chất'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Dữ liệu và an toàn" vào menu khu nội bộ.

1. CÔNG CỤ LÀM SẠCH DỮ LIỆU
- Nạp tệp CSV ({{loai_du_lieu}}); toàn bộ xử lý diễn ra trên trình duyệt, không gửi dữ liệu đi đâu (ghi rõ điều này trên giao diện).
- Báo cáo lỗi: dòng trùng, ô trống, định dạng ngày không thống nhất, khoảng trắng thừa, mã không đúng mẫu.
- Nút làm sạch từng loại lỗi; xem trước kết quả; tải tệp đã làm sạch; nhật ký các thay đổi.
- Có nút "Tạo tệp mẫu có lỗi" để thực hành.

2. MA TRẬN PHÂN QUYỀN
- Hàng là loại dữ liệu, cột là nhóm người dùng ({{nhom_nguoi_dung}}); mỗi ô chọn: Không truy cập, Xem, Sửa, Quản trị.
- Cảnh báo khi Phụ huynh có quyền xem dữ liệu không phải của con mình hoặc khi quá nhiều nhóm có quyền Quản trị.

3. DỰ THẢO QUY CHẾ BẢO VỆ DỮ LIỆU CÁ NHÂN
- Khung quy chế gồm: phạm vi, nguyên tắc, loại dữ liệu, trách nhiệm (người phụ trách: {{nguoi_phu_trach}}), lưu trữ và xóa, xử lý sự cố, điều khoản thi hành.
- Căn cứ: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, Nghị định 356/2025/NĐ-CP. Ghi chú: "Cần đối chiếu văn bản hiện hành trước khi ban hành"; không tự tạo số hiệu văn bản khác.
- Cho phép sửa trực tiếp và in.

4. DANH SÁCH KIỂM TRA XỬ LÝ SỰ CỐ
- Các bước theo thời gian: 15 phút đầu, trong ngày, trong 72 giờ, sau sự cố; mỗi bước có ô đánh dấu, người thực hiện, thời điểm.

5. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Rà soát dữ liệu cá nhân', prompt: 'Rà soát toàn bộ website (phần công khai và khu nội bộ): liệt kê mọi chỗ có thể chứa hoặc làm lộ dữ liệu cá nhân (họ tên, ngày sinh, ảnh, số điện thoại), mức độ rủi ro và cách khắc phục. Chưa sửa, chỉ báo cáo.' },
      { label: 'Bảo vệ khu nội bộ tốt hơn', prompt: 'Giải thích vì sao mật khẩu đặt trong mã nguồn không an toàn khi xuất bản thật, và đề xuất 2 phương án đăng nhập an toàn phù hợp trường học (không viết mã).' },
    ],
    levelNotes: {
      MN: 'Dữ liệu trọng tâm: mã trẻ, dị ứng thực phẩm, lịch tiêm chủng, người được đón trả, hình ảnh trẻ. Quy chế nêu rõ yêu cầu đồng ý của cha mẹ (Điều 24 Luật 91/2025/QH15); nhân viên bếp chỉ thấy cảnh báo dị ứng theo mã.',
      TH: 'Dữ liệu trọng tâm: mã học sinh, hồ sơ điện tử theo TT 27/2020, danh sách SĐT phụ huynh. Quy chế nhấn mạnh bảo mật SĐT phụ huynh chống giả mạo lừa đảo cấp cứu/thu phí.',
      THCS: 'Dữ liệu trọng tâm: mã học sinh (HS_DEMO), trạng thái chuyển đi/đến, chuyên cần, nề nếp. Danh sách sự cố có kịch bản phối hợp GVCN – Tư vấn tâm lý – Gia đình phòng chống bắt nạt trực tuyến.',
      THPT: 'Dữ liệu trọng tâm: hồ sơ định danh học sinh lớp 12 (ẩn danh mẫu) phục vụ thi Tốt nghiệp & xét tuyển ĐH, dữ liệu khảo thí. Ma trận quyền bổ sung phương án sao lưu 3-2-1.',
    },
    acceptance: ['Tệp mẫu có lỗi được phát hiện đủ các loại lỗi; tệp sau làm sạch tải về được.', 'Giao diện ghi rõ dữ liệu không rời khỏi trình duyệt.', 'Ma trận phân quyền cảnh báo đúng các trường hợp rủi ro.', 'Quy chế có đủ các phần và ghi chú đối chiếu văn bản.', 'Đã nhận báo cáo rà soát dữ liệu cá nhân và sửa các điểm rủi ro cao.'],
    troubles: [
      { issue: 'Tệp CSV tiếng Việt bị lỗi phông khi mở bằng Excel.', fix: 'Gửi: "Khi xuất CSV, thêm ký tự BOM UTF-8 ở đầu tệp để Excel hiển thị đúng tiếng Việt."' },
      { issue: 'Tác tử đề xuất gửi dữ liệu lên máy chủ hoặc dịch vụ AI để làm sạch.', fix: 'Gửi: "Không gửi dữ liệu ra ngoài. Mọi xử lý phải chạy trên trình duyệt bằng JavaScript."' },
    ],
    evidence: ['Tệp dữ liệu trước và sau làm sạch (dữ liệu mẫu).', 'Ảnh chụp ma trận phân quyền.', 'Bản in dự thảo quy chế và danh sách kiểm tra sự cố.'],
  },
  {
    id: 'c5', order: 5, session: 'b5', portfolio: 'P5', minutes: 60,
    title: 'Thư viện câu lệnh và sổ tay pháp quy',
    short: '10 câu lệnh quản trị có ví dụ tốt, chưa tốt; danh mục văn bản có nguồn',
    goal: 'Bổ sung thư viện 10 câu lệnh quản trị có ví dụ tốt và chưa tốt, có ô tham số và nút sao chép; sổ tay pháp quy có nguồn trích dẫn; tùy chọn chạy thử câu lệnh bằng Gemini (sản phẩm P5).',
    modules: ['Thư viện câu lệnh có tham số', 'So sánh câu lệnh tốt và chưa tốt', 'Sổ tay pháp quy có nguồn', 'Chạy thử câu lệnh (tùy chọn)'],
    steps: [
      { title: 'Chọn 10 việc quản trị', detail: ['Liệt kê 10 việc thường làm có thể dùng AI hỗ trợ (soạn thông báo, tóm tắt văn bản, lập kế hoạch…).', 'Điền vào tham số của chặng.'] },
      { title: 'Gửi câu lệnh chính', detail: ['Kiểm tra mỗi câu lệnh mẫu có đủ: vai trò, bối cảnh, nhiệm vụ, định dạng, giới hạn.', 'Thử ô tham số và nút sao chép.'] },
      { title: 'Chạy thử có kiểm soát (tùy chọn)', detail: ['Nếu bật chức năng chạy thử, chỉ nhập dữ liệu mẫu.', 'So sánh kết quả của câu lệnh tốt và chưa tốt; ghi nhận xét.'] },
    ],
    params: [
      P('viec_quan_tri', '10 việc quản trị', 'soạn thông báo họp phụ huynh; tóm tắt công văn; lập kế hoạch tháng; soạn biên bản họp; viết tin hoạt động; trả lời góp ý phụ huynh; lập kế hoạch kiểm tra nội bộ; soạn quy trình; tổng hợp báo cáo; xây dựng phiếu khảo sát'),
      P('van_ban_so_tay', 'Văn bản đưa vào sổ tay', 'Điều lệ trường, Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, Nghị định 356/2025/NĐ-CP, Thông tư 09/2024/TT-BGDĐT về công khai'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Câu lệnh và pháp quy" vào menu khu nội bộ.

1. THƯ VIỆN 10 CÂU LỆNH QUẢN TRỊ (sản phẩm P5)
- 10 việc: {{viec_quan_tri}}.
- Mỗi câu lệnh có cấu trúc 5 phần: Vai trò – Bối cảnh – Nhiệm vụ – Định dạng kết quả – Giới hạn; các phần có thể thay đổi đặt trong ô tham số (ví dụ tên trường, thời gian, đối tượng).
- Hiển thị song song "Câu lệnh chưa tốt" và "Câu lệnh tốt" kèm 2–3 dòng giải thích vì sao.
- Nút "Sao chép câu lệnh" (đã thay tham số); tìm kiếm và lọc theo nhóm việc.
- Mỗi câu lệnh có dòng nhắc: "Không nhập dữ liệu cá nhân thật; kiểm tra lại kết quả trước khi sử dụng."

2. SỔ TAY PHÁP QUY
- Danh mục văn bản: {{van_ban_so_tay}}.
- Mỗi văn bản: số hiệu, tên, ngày hiệu lực, tình trạng, điều khoản thường dùng, liên kết nguồn chính thức (để trống nếu chưa chắc), ghi chú "Cần kiểm tra lại" khi không chắc chắn.
- Tuyệt đối không tự tạo số hiệu hoặc nội dung điều khoản.

3. CHẠY THỬ CÂU LỆNH (tùy chọn, chỉ khi môi trường hỗ trợ Gemini)
- Nút "Chạy thử" gửi câu lệnh đã thay tham số tới Gemini và hiển thị kết quả; trước khi gửi, hiển thị cảnh báo không nhập dữ liệu cá nhân.
- Nếu không gọi được Gemini, ẩn nút và giữ nguyên các chức năng khác.

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Chấm điểm câu lệnh', prompt: 'Thêm công cụ "Tự chấm câu lệnh": người dùng dán một câu lệnh, ứng dụng kiểm tra có đủ 5 phần (vai trò, bối cảnh, nhiệm vụ, định dạng, giới hạn) chưa bằng quy tắc từ khóa, và gợi ý phần còn thiếu.' },
      { label: 'Kết nối NotebookLM', prompt: 'Thêm hướng dẫn 5 bước dùng NotebookLM với bộ văn bản trong sổ tay: tạo sổ ghi chép, tải văn bản, đặt câu hỏi có trích dẫn, kiểm tra nguồn, lưu câu trả lời. Chỉ là trang hướng dẫn, không tích hợp.' },
    ],
    levelNotes: {
      MN: 'Câu lệnh gợi ý: soạn thực đơn cân đối theo độ tuổi, kế hoạch ngày hội bé đến trường, bài đăng Zalo OA dặn dò cha mẹ. Sổ tay pháp lý nạp Điều lệ trường MN (TT 51/2020), QĐ 1904/QĐ-BGDĐT, quy định VSATTP, Luật 91/2025.',
      TH: 'Câu lệnh gợi ý: viết nhận xét học bạ tích cực theo TT 27/2020, kế hoạch bồi dưỡng đồng đẳng, báo cáo sơ kết 5 tổ khối. Sổ tay pháp lý nạp Điều lệ trường TH, TT 27/2020, TT 70/2026, TT 18/2026, QĐ 4725.',
      THCS: 'Câu lệnh gợi ý: biên bản họp Hội đồng sư phạm, thông báo tuyển sinh lớp 6, giải đáp tình huống xét lên lớp/thi lại khi nghỉ quá 45 buổi. Sổ tay pháp lý nạp TT 15/2026, TT 22/2021, TT 70/2026, TT 18/2026, TT 09/2024.',
      THPT: 'Câu lệnh gợi ý: phân tích SWOT báo cáo năm học, kế hoạch ôn thi tốt nghiệp, tư vấn chọn tổ hợp môn. Sổ tay pháp lý nạp TT 15/2026, TT 22/2021, Quy chế thi Tốt nghiệp THPT, TT 18/2026, Luật 91/2025.',
    },
    acceptance: ['Đủ 10 câu lệnh, mỗi câu có bản tốt, bản chưa tốt và giải thích.', 'Ô tham số thay đổi được và nút sao chép lấy đúng nội dung đã thay.', 'Sổ tay có ghi chú "Cần kiểm tra lại" ở mục chưa chắc; không có số hiệu tự tạo.', 'Mọi câu lệnh có dòng nhắc không nhập dữ liệu cá nhân.'],
    troubles: [
      { issue: 'Sổ tay xuất hiện số hiệu văn bản lạ.', fix: 'Gửi: "Xóa mọi văn bản không nằm trong danh mục tôi cung cấp; với văn bản không chắc, ghi Cần kiểm tra lại."' },
      { issue: 'Nút Chạy thử báo lỗi khóa truy cập.', fix: 'Bỏ qua chức năng tùy chọn này; gửi: "Ẩn nút Chạy thử, giữ các chức năng khác."' },
    ],
    evidence: ['Ảnh chụp thư viện câu lệnh (bản tốt và chưa tốt).', 'Ảnh chụp sổ tay pháp quy có nguồn.'],
  },
  {
    id: 'c6', order: 6, session: 'b6', portfolio: 'P6', minutes: 75,
    title: 'Bảng điều khiển chỉ số và kỹ năng AI',
    short: 'Biểu đồ có mẫu số rõ ràng, thẻ mô tả kỹ năng AI, kiểm thử tình huống khó',
    goal: 'Bổ sung bảng điều khiển chỉ số giáo dục từ tệp dữ liệu mẫu (mọi tỷ lệ ghi rõ mẫu số) và trang mô tả một kỹ năng AI kèm bảng kiểm thử tình huống khó (sản phẩm P6).',
    modules: ['Bảng điều khiển chỉ số', 'Thẻ kỹ năng AI', 'Bảng kiểm thử tình huống khó'],
    steps: [
      { title: 'Chọn chỉ số', detail: ['Chọn 4–6 chỉ số Ban giám hiệu thật sự dùng để ra quyết định.', 'Với mỗi tỷ lệ, xác định rõ tử số và mẫu số.'] },
      { title: 'Gửi câu lệnh chính', detail: ['Nạp tệp mẫu (dùng tệp đã làm sạch ở Chặng 4 hoặc tệp mẫu tác tử tạo).', 'Kiểm tra từng biểu đồ có ghi mẫu số và nguồn.'] },
      { title: 'Kiểm thử kỹ năng AI', detail: ['Điền 5 tình huống khó (dữ liệu thiếu, yêu cầu vượt quyền, câu hỏi ngoài phạm vi…).', 'Ghi kết quả mong đợi và kết quả thực tế; đánh dấu đạt hoặc chưa đạt.'] },
    ],
    params: [
      P('chi_so_dashboard', 'Chỉ số trên bảng điều khiển', 'tỷ lệ chuyên cần theo lớp; số học sinh cần hỗ trợ; tỷ lệ kế hoạch bài dạy đã duyệt; tỷ lệ phụ huynh đã đọc thông báo'),
      P('ky_nang_ai', 'Kỹ năng AI cần mô tả', 'trợ lý soạn thông báo gửi phụ huynh theo văn phong nhà trường'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Bảng điều khiển và kỹ năng AI" vào menu khu nội bộ.

1. BẢNG ĐIỀU KHIỂN CHỈ SỐ (sản phẩm P6)
- Nạp tệp CSV mẫu hoặc dùng dữ liệu mẫu có sẵn; chỉ số: {{chi_so_dashboard}}.
- Mỗi chỉ số: thẻ số lớn, biểu đồ phù hợp (cột, đường, tròn), dòng ghi chú bắt buộc "Tử số / Mẫu số / Nguồn / Thời điểm".
- Bộ lọc theo khối, lớp, tháng; tô màu cảnh báo khi vượt ngưỡng (ngưỡng chỉnh được).
- Không hiển thị tên học sinh; chỉ dùng mã và số liệu tổng hợp.

2. THẺ KỸ NĂNG AI
- Mô tả kỹ năng: {{ky_nang_ai}}. Các mục: mục đích, người dùng, đầu vào, các bước xử lý, đầu ra mẫu, giới hạn, điều cấm (không nhập dữ liệu cá nhân, không thay quyết định của con người), câu lệnh hệ thống mẫu.

3. BẢNG KIỂM THỬ TÌNH HUỐNG KHÓ
- Bảng: tình huống, đầu vào, kết quả mong đợi, kết quả thực tế, Đạt/Chưa đạt, ghi chú. Tạo sẵn 5 tình huống mẫu: dữ liệu thiếu, yêu cầu vượt quyền, có dữ liệu cá nhân, câu hỏi ngoài phạm vi, yêu cầu viết sai sự thật.
- Tự tính tỷ lệ đạt.

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Kiểm tra mẫu số', prompt: 'Rà soát mọi biểu đồ: biểu đồ nào chưa ghi tử số, mẫu số, nguồn và thời điểm thì bổ sung; nếu mẫu số dưới 10, hiển thị cảnh báo "Mẫu nhỏ, cần thận trọng khi kết luận".' },
      { label: 'Bản in giao ban', prompt: 'Thêm nút "Bản in giao ban" xuất bảng điều khiển thành một trang A4 ngang gọn gàng.' },
    ],
    levelNotes: {
      MN: 'Chỉ số gợi ý: tỷ lệ trẻ đi học chuyên cần, theo dõi tăng trưởng (cân nặng/chiều cao), số suất ăn bán trú, sự cố an toàn. Kỹ năng AI gợi ý: “Tư vấn nhập học Mầm non & Gợi ý hoạt động Chơi mà học không màn hình”. Biểu đồ màu ấm, dễ đọc.',
      TH: 'Chỉ số gợi ý: chuyên cần theo lớp, phổ điểm Toán – Tiếng Việt cuối kỳ (ẩn danh), tiến độ Học bạ số TT 27/2020. Kỹ năng AI gợi ý: “Hỗ trợ viết nhận xét học bạ tích cực & Gợi ý trò chơi củng cố bài học 4C”.',
      THCS: 'Chỉ số gợi ý: chuyên cần theo lớp, so sánh chất lượng giữa các lớp/môn (cảnh báo học sinh dưới chuẩn từ 2 môn), tỷ lệ KHBD đã duyệt. Kỹ năng AI gợi ý: “Tạo ma trận đề kiểm tra 4 mức độ theo TT 22/2021”.',
      THPT: 'Chỉ số gợi ý: phổ điểm thi thử Tốt nghiệp THPT theo tổ hợp môn, dự báo học sinh cần hỗ trợ ôn tập, tiến độ ký số eOffice. Kỹ năng AI gợi ý: “Tư vấn tuyển sinh lớp 10 & chọn tổ hợp môn”. Biểu đồ SVG có chuyển động mượt và trực quan hóa xu hướng.',
    },
    acceptance: ['Mỗi biểu đồ ghi đủ tử số, mẫu số, nguồn, thời điểm.', 'Bộ lọc thay đổi đúng số liệu.', 'Không có tên học sinh trên bảng điều khiển.', 'Thẻ kỹ năng AI đủ các mục; bảng kiểm thử có 5 tình huống và tỷ lệ đạt.'],
    troubles: [
      { issue: 'Biểu đồ không hiển thị.', fix: 'Gửi nguyên văn lỗi kèm: "Sửa lỗi biểu đồ; nếu thư viện biểu đồ không tải được, vẽ bằng SVG thuần."' },
      { issue: 'Tỷ lệ phần trăm sai.', fix: 'Gửi: "Hiển thị bảng tính trung gian (tử số, mẫu số) cạnh mỗi tỷ lệ để kiểm tra; sửa công thức."' },
    ],
    evidence: ['Ảnh chụp bảng điều khiển.', 'Thẻ kỹ năng AI và bảng kiểm thử đã điền.'],
  },
  {
    id: 'c7', order: 7, session: 'b7', portfolio: 'P7', minutes: 60,
    title: 'Dự giờ số và lộ trình trường học thông minh',
    short: 'Phiếu dự giờ ứng dụng CNTT/AI, lộ trình 3 giai đoạn',
    goal: 'Bổ sung phiếu dự giờ điện tử về ứng dụng công nghệ thông tin và AI trong tiết dạy, cùng trang lộ trình 3 giai đoạn xây dựng trường học thông minh (một phần sản phẩm P7).',
    modules: ['Phiếu dự giờ điện tử', 'Tổng hợp dự giờ', 'Lộ trình 3 giai đoạn'],
    steps: [
      { title: 'Thống nhất tiêu chí', detail: ['Chọn 4–6 tiêu chí quan sát hoạt động học của học sinh khi có công nghệ.', 'Điền vào tham số của chặng.'] },
      { title: 'Gửi câu lệnh và dùng thử', detail: ['Điền thử một phiếu dự giờ trên điện thoại.', 'Xem trang tổng hợp sau khi có 3 phiếu mẫu.'] },
      { title: 'Hoàn thiện lộ trình', detail: ['Sửa lộ trình cho sát điều kiện của trường: hạ tầng, đội ngũ, kinh phí.', 'Mỗi giai đoạn có chỉ số đo được.'] },
    ],
    params: [
      P('tieu_chi', 'Tiêu chí dự giờ', 'mục đích sử dụng công nghệ rõ ràng; học sinh trực tiếp thao tác; công nghệ hỗ trợ đánh giá; an toàn và đạo đức khi dùng AI; hiệu quả so với cách dạy thông thường'),
      P('giai_doan', 'Mốc 3 giai đoạn', '2026–2027; 2027–2028; 2028–2030'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Chuyên môn và lộ trình" vào menu khu nội bộ.

1. PHIẾU DỰ GIỜ ĐIỆN TỬ
- Thông tin tiết dạy: lớp, môn, bài, người dạy (mã GV_DEMO), người dự, ngày.
- Tiêu chí: {{tieu_chi}}; mỗi tiêu chí có 3 mức (Chưa đạt, Đạt, Tốt), ô minh chứng quan sát được (thời điểm, hoạt động, biểu hiện của học sinh).
- Ô góp ý: điểm mạnh, điểm cần cải thiện, đề xuất; dùng tốt trên điện thoại trong tiết dạy.

2. TỔNG HỢP DỰ GIỜ
- Thống kê theo tiêu chí và theo tổ; biểu đồ mức độ; danh sách đề xuất lặp lại nhiều nhất.

3. LỘ TRÌNH 3 GIAI ĐOẠN TRƯỜNG HỌC THÔNG MINH
- Ba giai đoạn: {{giai_doan}}; mỗi giai đoạn gồm: mục tiêu, việc chính (hạ tầng, dữ liệu, đội ngũ, dạy học, quản trị), chỉ số đo được, người chịu trách nhiệm, kinh phí dự kiến.
- Trình bày dạng dòng thời gian trực quan; cho phép sửa trực tiếp và in.

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Phản tư của người dạy', prompt: 'Thêm phiếu tự phản tư của giáo viên sau tiết dạy (3 câu hỏi), liên kết với phiếu dự giờ tương ứng.' },
      { label: 'Gắn lộ trình với chỉ số', prompt: 'Liên kết mỗi chỉ số trong lộ trình với bảng điều khiển ở Chặng 6 (nếu chỉ số đã có), hiển thị giá trị hiện tại cạnh mục tiêu.' },
    ],
    levelNotes: {
      MN: 'Tiêu chí dự giờ quan sát hoạt động chơi, trải nghiệm với đồ dùng thật, ngôn ngữ và cảm xúc của trẻ; đảm bảo không lạm dụng màn hình. Lộ trình tập trung số hóa bán trú, y tế, kết nối cha mẹ và kho học liệu Chơi mà học.',
      TH: 'Tiêu chí dự giờ quan sát mức độ tham gia, hợp tác 4C, cách giáo viên phản hồi phân hóa cho học sinh cần hỗ trợ. Lộ trình tập trung 100% Học bạ số TT 27/2020, bồi dưỡng đồng đẳng năng lực số.',
      THCS: 'Tiêu chí dự giờ quan sát hoạt động nhóm, thí nghiệm ảo KHTN, bài tập tương tác và cách học sinh sử dụng AI có trách nhiệm. Lộ trình tập trung quản trị chuyên môn tinh gọn, phòng học STEM và công dân số (TT 02/2025).',
      THPT: 'Tiêu chí dự giờ quan sát năng lực tự học, dự án nghiên cứu nhỏ có trực quan hóa dữ liệu, cách học sinh trích nguồn và kiểm chứng AI. Lộ trình tập trung Trường THPT thông minh Mức 3, trực quan hóa tri thức và an toàn dữ liệu khảo thí.',
    },
    acceptance: ['Điền được phiếu dự giờ trên điện thoại.', 'Tổng hợp đúng từ 3 phiếu mẫu.', 'Lộ trình có đủ 3 giai đoạn, mỗi giai đoạn có chỉ số đo được và người chịu trách nhiệm.'],
    troubles: [
      { issue: 'Phiếu quá dài, khó điền trong tiết dạy.', fix: 'Gửi: "Thu gọn phiếu: mỗi tiêu chí hiển thị một dòng, bấm để mở ô minh chứng."' },
    ],
    evidence: ['Phiếu dự giờ mẫu đã điền.', 'Bản in lộ trình 3 giai đoạn.'],
  },
  {
    id: 'c8', order: 8, session: 'b8', portfolio: 'P7', minutes: 90,
    title: 'Hoàn thiện cổng và đề án 2026–2030',
    short: 'Trang đề án, rà soát tổng thể, đóng gói và trình bày',
    goal: 'Bổ sung trang đề án ứng dụng chuyển đổi số và AI giai đoạn 2026–2030 liên kết các sản phẩm đã xây; rà soát tổng thể chất lượng, an toàn, ngôn từ; đóng gói mã nguồn và chuẩn bị trình bày (sản phẩm P7).',
    modules: ['Trang đề án 2026–2030', 'Trang tổng hợp sản phẩm P1–P7', 'Báo cáo rà soát tổng thể', 'Gói bàn giao'],
    steps: [
      { title: 'Gửi câu lệnh chính', detail: ['Tác tử tạo trang đề án có các mục chuẩn và liên kết tới từng sản phẩm đã xây.', 'Sửa nội dung đề án cho sát thực tế đơn vị.'] },
      { title: 'Rà soát tổng thể', detail: ['Lần lượt gửi 3 câu lệnh rà soát bổ sung: an toàn dữ liệu, ngôn từ, hiển thị điện thoại.', 'Sửa các lỗi theo báo cáo.'] },
      { title: 'Đóng gói và trình bày', detail: ['Tải mã nguồn bản cuối (tệp nén); xuất dữ liệu mẫu của từng khu.', 'Chuẩn bị 5 phút trình bày: vấn đề – giải pháp – minh chứng – kế hoạch nhân rộng.'] },
    ],
    params: [
      P('van_de_uu_tien', 'Vấn đề ưu tiên của đơn vị', 'thông tin với phụ huynh phân tán; báo cáo thủ công mất nhiều thời gian; dữ liệu học sinh chưa được bảo vệ đầy đủ'),
      P('kinh_phi', 'Nguồn kinh phí dự kiến', 'ngân sách chi thường xuyên, xã hội hóa theo quy định'),
    ],
    prompt: `Hoàn thiện website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Đề án và sản phẩm" vào menu khu nội bộ.

1. TRANG ĐỀ ÁN 2026–2030 (sản phẩm P7)
- Các mục: Sự cần thiết; Căn cứ pháp lý (chỉ nêu văn bản đã có trong sổ tay pháp quy, ghi "Cần kiểm tra lại" khi chưa chắc); Thực trạng (lấy từ tự đánh giá chuyển đổi số); Mục tiêu đến 2030; Nhiệm vụ và giải pháp; Lộ trình (liên kết lộ trình 3 giai đoạn); Kinh phí ({{kinh_phi}}); Tổ chức thực hiện (liên kết ma trận RACI); Chỉ số đánh giá (liên kết bảng điều khiển); Rủi ro và phương án dự phòng.
- Vấn đề ưu tiên: {{van_de_uu_tien}}.
- Sửa trực tiếp, in thành văn bản gọn.

2. TRANG TỔNG HỢP SẢN PHẨM P1–P7
- Bảy sản phẩm theo đúng thứ tự: P1 Tự đánh giá chuyển đổi số và kênh kết nối phụ huynh; P2 Ma trận RACI, quy tắc văn hóa số, kế hoạch 30 ngày; P3 Bảng công việc, biểu mẫu báo cáo, quy trình chuẩn, chỉ số trước – sau; P4 Dữ liệu sạch, ma trận phân quyền, quy chế, danh sách kiểm tra sự cố; P5 Thư viện câu lệnh và sổ tay pháp quy; P6 Bảng điều khiển chỉ số và kỹ năng AI; P7 Phiếu dự giờ, lộ trình và đề án 2026–2030.
- Mỗi sản phẩm một thẻ: tên, mô tả một câu, liên kết đến khu chức năng tương ứng, trạng thái hoàn thành (tự đánh dấu).

3. HOÀN THIỆN TOÀN BỘ
- Thống nhất giao diện giữa các khu; menu khu nội bộ gọn, nhóm hợp lý.
- Trang "Hướng dẫn sử dụng" ngắn cho từng nhóm người dùng.
- Tệp hướng dẫn cài đặt và chạy mã nguồn.

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Rà soát an toàn', prompt: 'Rà soát toàn bộ ứng dụng về an toàn dữ liệu: dữ liệu cá nhân, mật khẩu trong mã nguồn, dữ liệu gửi ra ngoài, quyền truy cập. Báo cáo theo bảng: vấn đề, mức rủi ro, cách khắc phục; sau đó sửa các vấn đề rủi ro cao.' },
      { label: 'Rà soát ngôn từ', prompt: 'Rà soát toàn bộ chữ trên giao diện: lỗi chính tả, khẩu ngữ, từ tiếng Anh, cách viết hoa, câu dài khó hiểu. Sửa và liệt kê các thay đổi.' },
      { label: 'Rà soát hiển thị', prompt: 'Kiểm tra mọi trang ở chiều rộng 390px, 768px và 1440px; sửa chỗ tràn ngang, chữ quá nhỏ, khoảng trống lãng phí trên màn hình rộng.' },
    ],
    levelNotes: {
      MN: 'Đề án nhấn mạnh an toàn, chăm sóc – giáo dục trẻ, kết nối cha mẹ; giao diện minh họa ấm áp, đáng yêu, thân thiện; thận trọng với thiết bị màn hình cho trẻ.',
      TH: 'Đề án nhấn mạnh học liệu số trực quan, kỹ năng số cơ bản của học sinh, kết nối phụ huynh; trình bày sinh động với biểu tượng và thẻ màu rõ ràng.',
      THCS: 'Đề án nhấn mạnh dạy học số, đánh giá, quản trị dữ liệu học sinh, giáo dục công dân số; bố cục cân đối, có biểu đồ và sơ đồ minh họa.',
      THPT: 'Đề án nhấn mạnh học tập cá nhân hóa, hướng nghiệp số, AI có trách nhiệm, chuẩn bị thi tốt nghiệp; tích hợp chuyển động nhẹ, sơ đồ trực quan hóa tri thức và đồ thị số liệu.',
    },
    acceptance: ['Trang đề án đủ các mục và có liên kết tới sản phẩm liên quan.', 'Trang tổng hợp P1–P7 liên kết đúng từng khu.', 'Đã chạy 3 lượt rà soát và sửa các lỗi rủi ro cao.', 'Có tệp mã nguồn bản cuối và dữ liệu mẫu đã xuất.', 'Có kịch bản trình bày 5 phút.'],
    troubles: [
      { issue: 'Ứng dụng chậm hoặc tác tử báo vượt giới hạn ngữ cảnh.', fix: 'Gửi: "Tóm tắt cấu trúc ứng dụng hiện tại trong 15 dòng"; mở cuộc trò chuyện mới với bản tóm tắt đó, hoặc chia nhỏ yêu cầu theo từng khu.' },
      { issue: 'Liên kết giữa các khu bị hỏng.', fix: 'Gửi: "Liệt kê mọi liên kết nội bộ và kiểm tra từng liên kết; sửa liên kết hỏng."' },
    ],
    evidence: ['Bản in đề án.', 'Ảnh chụp trang tổng hợp P1–P7.', 'Tệp mã nguồn bản cuối.'],
  },
  {
    id: 'c9', order: 9, session: null, portfolio: null, minutes: 90,
    title: 'Ngân hàng câu hỏi và sinh đề, in đề thi',
    short: 'Quản lý ngân hàng câu hỏi, cấu hình ma trận, trộn nhiều mã đề và in đề thi A4',
    goal: 'Bổ sung ứng dụng quản lý ngân hàng câu hỏi theo yêu cầu cần đạt và mức độ; cho phép cấu hình ma trận đề, tự động trộn sinh nhiều mã đề kèm đáp án và in đề thi chuẩn A4.',
    modules: ['Ngân hàng câu hỏi (CRUD & duyệt)', 'Cấu hình ma trận đề', 'Sinh nhiều mã đề trộn tự động', 'Bản in đề thi & đáp án A4'],
    steps: [
      { title: 'Chuẩn bị bộ câu hỏi mẫu', detail: ['Chọn 1 môn/lĩnh vực và soạn sẵn 15–20 câu hỏi mẫu (không chứa dữ liệu học sinh).', 'Phân loại theo chủ đề, mức độ (Biết – Hiểu – Vận dụng) và dạng câu hỏi.'] },
      { title: 'Gửi câu lệnh chính', detail: ['Chọn cấp học ở Thông tin chung, sửa môn học và số mã đề trong Tham số của chặng.', 'Sao chép câu lệnh (tab Google AI Studio, Tác tử máy tính hoặc Bản độc lập) và gửi.'] },
      { title: 'Thử cấu hình và sinh đề', detail: ['Thêm thử 2 câu hỏi mới, duyệt câu hỏi vào ngân hàng.', 'Cấu hình ma trận (chọn số câu theo từng mức độ), bấm Sinh đề thi để kiểm tra các mã đề trộn khác nhau.'] },
      { title: 'Kiểm tra bản in A4', detail: ['Mở mục In đề thi, bấm In / Xuất PDF để kiểm tra đề thi và bảng đáp án tách trang rõ ràng, không dính nút bấm.'] },
    ],
    params: [
      P('mon_hoc', 'Môn học / Lĩnh vực', 'Toán / Ngữ văn / KHTN / Lịch sử & Địa lí / Tiếng Anh / Tin học'),
      P('dang_cau_hoi', 'Dạng câu hỏi', 'nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận'),
      P('so_ma_de', 'Số mã đề trộn', '4'),
    ],
    prompt: `Tiếp tục phát triển khu nội bộ của website {{ten_truong}} ({{cap_hoc}}). Thêm nhóm "Ngân hàng đề thi" vào menu khu nội bộ.

1. QUẢN LÝ NGÂN HÀNG CÂU HỎI (ĐA MÔN · ≥ 100 CÂU/MÔN/KHỐI · PHÂN TRANG)
- Môn học hỗ trợ: {{mon_hoc}}; dạng câu hỏi: {{dang_cau_hoi}}.
- Tạo sẵn ngân hàng câu hỏi mẫu phong phú (bảo đảm mỗi môn × mỗi khối có tối thiểu 100 câu trắc nghiệm đã duyệt chia đều 4 mức độ và tối thiểu 4 câu Tự luận cho các môn đặc thù); bảng câu hỏi có phân trang 25 câu/trang để hiển thị nhanh.
- Bộ lọc theo: môn/chủ đề, khối lớp, mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao), dạng câu hỏi (kể cả Tự luận), trạng thái (Bản nháp, Đã duyệt).
- Biểu mẫu Thêm / Sửa câu hỏi chi tiết: khi chọn dạng "Tự luận", ẩn 4 phương án A/B/C/D và chuyển ô giải thích thành "Hướng dẫn chấm / Gợi ý đáp án".
- Phân quyền: Giáo viên soạn/sửa câu hỏi nháp của mình; Tổ trưởng/Hiệu trưởng duyệt vào ngân hàng hoặc xóa.

2. CẤU HÌNH MA TRẬN, TIÊU NGỮ VÀ SINH ĐỀ THI (TRẮC NGHIỆM + TỰ LUẬN)
- Cho phép chỉnh sửa thông tin tiêu đề đề thi theo mô hình chính quyền 2 cấp (không còn Phòng Giáo dục): Cơ quan chủ quản (mặc định "SỞ GIÁO DỤC VÀ ĐÀO TẠO"), Tên trường, Quốc hiệu ("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM"), Tiêu ngữ ("Độc lập - Tự do - Hạnh phúc"), Năm học.
- Có nút chọn nhanh mẫu ma trận (Đề 15 phút, Đề giữa kỳ, Đề cuối kỳ), ô nhập số câu cho 4 mức độ Trắc nghiệm và ô "Số câu Tự luận" (mặc định 2 câu với Ngữ văn/Tiếng Việt); nhập số mã đề cần sinh ({{so_ma_de}} mã đề, ví dụ 101–104).
- Kiểm tra đủ số câu khả dụng trước khi sinh; tự động trộn thứ tự câu hỏi và phương án A/B/C/D cho Phần I (Trắc nghiệm) và kèm Phần II (Tự luận).
- Tạo bảng đáp án tổng hợp cho tất cả mã đề kèm Hướng dẫn chấm Phần II Tự luận.

3. IN ĐỀ THI CHUẨN A4
- Giao diện xem trước đề thi theo khổ giấy A4 hiển thị đúng Cơ quan chủ quản, Tên trường, Quốc hiệu, Tiêu ngữ, Năm học, tách rõ PHẦN I. TRẮC NGHIỆM và PHẦN II. TỰ LUẬN, kèm trang đáp án riêng.
- Nút "In đề thi (PDF)" dùng CSS in chuẩn (ẩn thanh điều hướng, nút bấm khi in).

4. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Nhập/xuất ngân hàng CSV', prompt: 'Thêm nút Nhập câu hỏi từ tệp CSV (có tệp CSV mẫu tải về) và Xuất ngân hàng câu hỏi ra CSV/JSON.' },
      { label: 'Lưu lịch sử đề đã sinh', prompt: 'Lưu danh sách các đợt sinh đề (ngày sinh, người sinh, ma trận, các mã đề) để mở lại và in lại khi cần.' },
    ],
    levelNotes: {
      MN: 'Chuyển thành “Kho câu hỏi đố vui nhận biết & câu hỏi bồi dưỡng GVMN”: ưu tiên câu hỏi kèm hình vẽ SVG trực quan, màu sắc ấm áp, bo tròn dễ thương; bản in thành phiếu hoạt động trải nghiệm cho bé.',
      TH: 'Bám Thông tư 27/2020/TT-BGDĐT: câu hỏi ngắn gọn, ngôn ngữ đơn giản cho Toán – Tiếng Việt – TNXH; bản in dạng phiếu bài tập cuối tuần có hình minh họa trực quan.',
      THCS: 'Bám Thông tư 22/2021/TT-BGDĐT: phân hóa 4 mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao), hỗ trợ môn tích hợp (KHTN, Lịch sử & Địa lí) và trộn 4 mã đề.',
      THPT: 'Bám cấu trúc đề thi Tốt nghiệp THPT hiện hành (nhiều lựa chọn, đúng/sai, trả lời ngắn); giao diện phân tích ma trận trực quan, có biểu đồ tỷ trọng mức độ SVG chuyển động mượt.',
    },
    acceptance: [
      'Thêm, sửa, xóa và duyệt được câu hỏi trong ngân hàng; lọc đúng theo mức độ và môn.',
      'Cấu hình ma trận sinh đủ số câu mỗi mức độ; sinh đúng số mã đề với thứ tự câu và đáp án được trộn khác nhau.',
      'Trang in đề thi hiển thị đầy đủ đề + bảng đáp án tách trang, khi bấm In không dính thanh menu.',
    ],
    troubles: [
      { issue: 'Sinh đề báo thiếu câu hỏi dù ngân hàng có nhiều câu.', fix: 'Kiểm tra trạng thái duyệt (chỉ câu “Đã duyệt” mới được chọn) hoặc giảm số câu yêu cầu ở mức độ đang thiếu.' },
      { issue: 'Khi in bị dính thanh điều hướng hoặc mất lề.', fix: 'Gửi: “Bổ sung quy tắc @media print ẩn toàn bộ thanh đầu trang, menu, nút bấm và đặt khổ giấy A4 lề 15mm.”' },
    ],
    evidence: ['Ảnh chụp bảng cấu hình ma trận & mã đề đã sinh.', 'Bản in PDF đề thi mẫu kèm bảng đáp án.'],
  },
  {
    id: 'c10', order: 10, session: null, portfolio: null, minutes: 90,
    title: 'Trò chơi giảng dạy: Triệu phú, Olympia, Chiếc nón kì diệu',
    short: 'Bộ 3 trò chơi tương tác trên lớp dùng chung kho câu hỏi, chia đội và tính điểm',
    goal: 'Xây dựng bộ 3 trò chơi giảng dạy tương tác trên lớp (Ai là triệu phú, Đường lên đỉnh Olympia, Chiếc nón kì diệu) dùng chung kho câu hỏi có thể tự biên soạn, chia đội chơi và điều khiển trực tiếp trên máy chiếu.',
    modules: ['Ai là triệu phú (4 quyền trợ giúp)', 'Đường lên đỉnh Olympia (4 vòng thi)', 'Chiếc nón kì diệu (Quay nón SVG – Lật ô chữ)', 'Kho câu hỏi & Ô chữ dùng chung (CRUD)'],
    steps: [
      { title: 'Chuẩn bị bộ câu hỏi và ô chữ', detail: ['Soạn 10–15 câu hỏi trắc nghiệm theo chủ đề bài học và 3–5 ô chữ (từ khóa không dấu/có dấu kèm gợi ý).'] },
      { title: 'Gửi câu lệnh chính', detail: ['Nhập chủ đề bài học, số đội chơi và thời gian mỗi câu ở Tham số của chặng.', 'Sao chép câu lệnh và gửi cho tác tử AI.'] },
      { title: 'Chơi thử cả 3 trò chơi', detail: ['Thử Ai là triệu phú: kiểm tra 4 quyền trợ giúp (50:50, Gọi điện, Khán giả, Đổi câu).', 'Thử Olympia: nhập tên đội, bấm qua 4 vòng và cộng/trừ điểm.', 'Thử Chiếc nón kì diệu: bấm Quay nón SVG, đoán chữ cái để mở ô chữ.'] },
      { title: 'Kiểm tra trên máy chiếu và điện thoại', detail: ['Đảm bảo chữ to, rõ ở khoảng cách xa và không vỡ vòng quay trên màn hình nhỏ.'] },
    ],
    params: [
      P('chu_de_tro_choi', 'Chủ đề bài học', 'Khoa học tự nhiên và Công dân số'),
      P('so_doi_choi', 'Số đội / nhóm chơi', '4'),
      P('thoi_luong_cau', 'Thời gian mỗi câu', '20 giây'),
    ],
    prompt: `Tiếp tục phát triển website {{ten_truong}} ({{cap_hoc}}). Thêm mục "Trò chơi giảng dạy" gồm 3 trò chơi tương tác dùng trên máy chiếu và điện thoại, dùng chung một kho câu hỏi.

1. TRÒ CHƠI 1: AI LÀ TRIỆU PHÚ
- Thang điểm 10–15 mốc rõ ràng; câu hỏi 4 phương án A, B, C, D; đồng hồ đếm ngược {{thoi_luong_cau}}/câu.
- 4 quyền trợ giúp hoạt động thật: 50:50 (ẩn 2 đáp án sai), Hỏi ý kiến khán giả (hiển thị biểu đồ cột SVG tỷ lệ %), Gợi ý người thân (hiện lời khuyên theo gợi ý), Đổi câu hỏi.
- Có nút Bật/Tắt âm thanh (dùng Web Audio API thuần, không tải tệp ngoài).

2. TRÒ CHƠI 2: ĐƯỜNG LÊN ĐỈNH OLYMPIA
- Bảng điểm {{so_doi_choi}} đội chơi (sửa được tên đội, nút +10/+20/+30/-10 điểm nhanh).
- 4 vòng thi: Khởi động (đếm ngược 60 giây bấm Đúng/Sai liên hoàn), Vượt chướng ngại vật (4 hàng ngang gợi ý + nút bấm trả lời từ khóa trung tâm), Tăng tốc (câu hỏi có đồng hồ), Về đích (chọn gói câu hỏi 10/20/30 điểm và Ngôi sao hy vọng).

3. TRÒ CHƠI 3: CHIẾC NÓN KÌ DIỆU
- Vòng quay SVG nhiều múi màu (100, 200, 300, 500 điểm, Nhân đôi, Thêm lượt, Mất lượt) quay mượt khi bấm nút “Quay nón”.
- Bảng ô chữ bí mật kèm câu gợi ý; bàn phím chữ cái tiếng Việt bấm để lật chữ và tự cộng điểm theo lượt đội chơi.

4. KHO CÂU HỎI & Ô CHỮ DÙNG CHUNG (CRUD)
- Quản lý bộ câu hỏi theo chủ đề "{{chu_de_tro_choi}}": Thêm, Sửa, Xóa câu hỏi trắc nghiệm và ô chữ; lọc theo trò chơi; Xuất/Nhập JSON để giáo viên chia sẻ bộ câu hỏi với đồng nghiệp.

5. YÊU CẦU THEO CẤP HỌC
{{yeu_cau_cap_hoc}}

{{RANG_BUOC_CHUNG}}`,
    followUps: [
      { label: 'Chế độ toàn màn hình', prompt: 'Thêm nút “Trình chiếu toàn màn hình” để ẩn thanh đầu trang và phóng to khu vực trò chơi khi dạy trên lớp.' },
      { label: 'Nhập câu hỏi từ Ngân hàng đề', prompt: 'Thêm nút nạp nhanh câu hỏi trắc nghiệm từ kho Ngân hàng câu hỏi (Chặng 9) vào danh sách câu hỏi của trò chơi.' },
    ],
    levelNotes: {
      MN: 'Thiết kế tươi sáng, đáng yêu: nút bấm lớn, màu rực rỡ, hình vẽ minh họa hoa quả/con vật; Chiếc nón kì diệu dùng từ ngắn 3–5 chữ, không trừ điểm gây áp lực cho trẻ.',
      TH: 'Nội dung gắn trò chơi củng cố 4C (Toán, Tiếng Việt, TNXH): thưởng huy hiệu sao cho các đội, ngôn ngữ gần gũi, dễ hiểu với học sinh Tiểu học.',
      THCS: 'Đầy đủ 3 trò chơi với bộ câu hỏi theo chủ đề môn học và giáo dục công dân số; hỗ trợ chia 4 tổ thi đua trong tiết ôn tập hoặc sinh hoạt Đội.',
      THPT: 'Tối ưu tốc độ phản xạ và trực quan hóa: đồng hồ SVG chuyển động mượt, bảng xếp hạng đội nhóm cập nhật trực tiếp, phù hợp ôn thi tốt nghiệp và ngoại khóa.',
    },
    acceptance: [
      'Ai là triệu phú chạy đủ các mốc điểm và hoạt động đúng cả 4 quyền trợ giúp.',
      'Đường lên đỉnh Olympia chuyển được 4 vòng thi và cập nhật đúng bảng điểm các đội.',
      'Chiếc nón kì diệu quay mượt bằng SVG và lật đúng các chữ cái tiếng Việt trên bảng ô chữ.',
      'Thêm, sửa, xóa được câu hỏi trong Kho dùng chung và dữ liệu áp dụng ngay vào trò chơi.',
    ],
    troubles: [
      { issue: 'Ô chữ tiếng Việt có dấu bị lỗi khi so sánh chữ cái.', fix: 'Gửi: “Khi người chơi bấm chữ cái cơ bản (ví dụ A, E, O), tự động mở các chữ có dấu tương ứng hoặc hiển thị bàn phím đủ dấu.”' },
      { issue: 'Vòng quay Chiếc nón dừng không khớp ô điểm đọc được.', fix: 'Gửi: “Tính góc dừng của vòng quay theo chính xác chỉ số múi đã chọn ngẫu nhiên trước khi quay.”' },
    ],
    evidence: ['Ảnh chụp màn hình 3 trò chơi khi đang chơi thử.', 'Tệp JSON bộ câu hỏi bài học đã xuất.'],
  },
];

function P(key: string, label: string, defaultVal: string): StageParam { return { key, label, defaultVal }; }

/** Câu lệnh đầy đủ (đã chèn ràng buộc chung), giữ các {{khoa}} để giao diện thay thế. */
export function stagePrompt(s: Stage): string {
  return s.prompt.split('{{RANG_BUOC_CHUNG}}').join(COMMON_RULES);
}

export const AUTO_STAGE_KEYS = ['cap_hoc', 'yeu_cau_cap_hoc'];
