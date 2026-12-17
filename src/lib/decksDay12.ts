import type { TrainerSlide } from './sessionKits';

/**
 * Bộ slide Ngày 1–2 (Buổi 1–4), xây dựng theo đúng mạch tiến trình của
 * "Kịch bản giảng dạy 4 ngày CĐS & AI cho CBQL các cấp" (khung giờ, hoạt động, bài tập phân hóa 4 cấp học).
 * Mỗi khái niệm: 1. Khái niệm → 2. Ví dụ tại trường → 3. Ý nghĩa & cách áp dụng.
 */
export const DECKS_DAY12: Record<string, TrainerSlide[]> = {
  // =========================================================================
  // BUỔI 1 · SÁNG NGÀY 1 · MỤC 3 – NĂNG LỰC SỐ & BIG DATA KẾT NỐI GIA ĐÌNH
  // =========================================================================
  b1: [
    {
      kicker: 'NGÀY 1 · BUỔI 1 · MỞ ĐẦU',
      title: 'Năng lực số trong quản trị cơ sở giáo dục và Khai thác dữ liệu kết nối Nhà trường – Gia đình',
      takeaway: 'Mục 3 – Mô-đun 1 · 08:00–11:30 · Sản phẩm P1: Phiếu tự đánh giá chuyển đổi số và Phương án kênh kết nối phụ huynh.',
      bullets: [
        'Mục tiêu 1: Phân biệt 3 giai đoạn số hóa thông tin – số hóa quy trình – chuyển đổi số toàn diện',
        'Mục tiêu 2: Nắm hệ thống căn cứ pháp lý và bộ chỉ số đánh giá đúng cấp học (QĐ 4725 · QĐ 1904)',
        'Mục tiêu 3: Khai thác dữ liệu nhà trường để kết nối phụ huynh minh bạch, an toàn và xử lý khủng hoảng truyền thông',
      ],
      note: 'Giới thiệu mục tiêu 4 ngày, quy ước lớp học (điện thoại im lặng, dùng dữ liệu ẩn danh, tôn trọng ý kiến liên cấp). Nhắc học viên chuẩn bị máy tính và tài khoản công vụ.',
    },
    {
      kicker: 'BUỔI 1 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 1 (210 phút)',
      takeaway: 'Tỷ lệ chung của khóa: 35% lý thuyết cốt lõi · 20% thảo luận tình huống · 45% thực hành phân hóa theo cấp học.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['08:00 – 08:25', 'Khởi động và khảo sát mức độ chuyển đổi số', 'Quét mã QR, chia sẻ 2–3 khó khăn quản trị', 'Bức tranh hiện trạng của lớp'],
          ['08:25 – 09:20', 'Năng lực số và hành lang pháp lý', 'Phân tích 3 giai đoạn, NQ 57, TT 18, QĐ 4725/1904', 'Danh mục chỉ số bắt buộc của cấp học'],
          ['09:20 – 09:35', 'Giải lao', 'Hỗ trợ kết nối mạng và tài khoản', '—'],
          ['09:35 – 10:20', 'Dữ liệu lớn (5V) và kết nối gia đình', 'Quy hoạch kênh, xử lý khủng hoảng truyền thông', 'Nguyên tắc truyền thông an toàn'],
          ['10:20 – 11:30', 'Thực hành phân hóa 4 cấp học', 'Tự đánh giá có minh chứng, thiết kế kênh phụ huynh', 'Sản phẩm P1'],
        ],
      },
      note: 'Chiếu bảng tiến trình để học viên chủ động thời gian; nhấn mạnh phần thực hành chiếm hơn 1/3 buổi.',
    },
    {
      kicker: 'BUỔI 1 · KHỞI ĐỘNG',
      title: 'Khảo sát nhanh: Trường của thầy cô đang ở đâu?',
      takeaway: 'Không xếp hạng trường; mục đích là nhận diện điểm nghẽn chung để chọn bài toán giải trong buổi học.',
      bullets: [
        'Câu 1 · Mức độ hiện tại: Trường đã tự đánh giá theo bộ chỉ số nào? Đang ở Mức 1, 2 hay 3?',
        'Câu 2 · Công việc lặp lại: Thông tin nào giáo viên đang phải nhập hoặc báo cáo từ hai lần trở lên?',
        'Câu 3 · Rào cản lớn nhất: Do quy trình · hạ tầng · kỹ năng · hay chưa thấy rõ lợi ích?',
        'Câu 4 · Kênh phụ huynh: Trường đang dùng bao nhiêu kênh liên lạc? Có quy định ai được gửi, gửi lúc nào chưa?',
      ],
      note: 'Dùng Google Forms/Mentimeter. Tổng hợp 3 điểm nghẽn phổ biến nhất lên bảng và quay lại chúng ở phần thực hành.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 1',
      title: 'Ba giai đoạn: Số hóa thông tin → Số hóa quy trình → Chuyển đổi số',
      takeaway: 'Chuyển đổi số không phải là "đưa giấy lên máy", mà là thay đổi cách làm để giảm việc trùng và ra quyết định kịp thời.',
      visual: 'stages-3',
      pedagogy: {
        concept: 'Số hóa thông tin: Chuyển hồ sơ giấy sang tệp điện tử, quy trình giữ nguyên. | Số hóa quy trình: Thực hiện nghiệp vụ trên phần mềm để tự động tổng hợp. | Chuyển đổi số: Một nguồn dữ liệu thống nhất, bỏ bước trùng, hỗ trợ ra quyết định.',
        example: 'Giai đoạn 1: Chụp sổ điểm danh gửi nhóm nhắn tin. | Giai đoạn 2: Điểm danh trên phần mềm, cuối tháng tự thống kê. | Giai đoạn 3: Hệ thống cảnh báo học sinh nghỉ 3 buổi liên tiếp để GVCN phối hợp gia đình ngay.',
        theory: 'Thước đo của chuyển đổi số là giảm tải thực chất và hỗ trợ học sinh sớm hơn. | Duy trì song song sổ giấy và phần mềm cùng nội dung nghĩa là chưa chuyển đổi số.',
      },
      bullets: [],
      note: 'Hỏi lớp: Một quy trình cụ thể ở trường thầy cô (điểm danh, báo cáo tuần, học bạ) đang ở giai đoạn nào?',
    },
    {
      kicker: 'BUỔI 1 · HÀNH LANG PHÁP LÝ',
      title: 'Hệ thống căn cứ pháp lý chuyển đổi số và AI trong giáo dục',
      takeaway: 'Nắm đúng văn bản đang có hiệu lực là điều kiện để mọi kế hoạch, quy chế của nhà trường có căn cứ vững chắc.',
      bullets: [],
      table: {
        headers: ['Nhóm', 'Văn bản', 'Ý nghĩa đối với nhà trường'],
        rows: [
          ['Chủ trương', 'Nghị quyết 57-NQ/TW (22/12/2024)', 'Đột phá khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia'],
          ['Chiến lược ngành', 'QĐ 131/QĐ-TTg · QĐ 117/QĐ-TTg', 'Tăng cường ứng dụng CNTT và chuyển đổi số trong giáo dục đến 2030'],
          ['Năng lực số', 'TT 18/2026 (GV, CBQL) · TT 02/2025 (người học)', 'Khung năng lực số làm căn cứ bồi dưỡng và dạy học'],
          ['Đánh giá mức độ', 'QĐ 4725 (phổ thông) · QĐ 1904 (mầm non)', 'Bộ chỉ số tự đánh giá và lập kế hoạch cải thiện'],
          ['Hồ sơ, học bạ', 'TT 15/2026 (Điều lệ) · TT 70/2026 (học bạ số) · TT 27/2020, TT 22/2021 (sửa đổi bởi TT 89/2026)', 'Hồ sơ điện tử là chủ yếu, học bạ số có phân quyền'],
          ['Dữ liệu và an toàn', 'Luật 91/2025 · NĐ 356/2025 · Luật An ninh mạng 116/2025 · Luật Trí tuệ nhân tạo 134/2025 · NĐ 30/2020', 'Bảo vệ dữ liệu cá nhân, an ninh mạng, ứng dụng AI có trách nhiệm, văn thư và chữ ký số'],
        ],
      },
      note: 'Nhấn mạnh: Nghị định 13/2023 đã hết hiệu lực từ 01/01/2026, thay bằng Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP. Đề nghị học viên đánh dấu văn bản đơn vị đang áp dụng.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 2',
      title: 'Hai khung năng lực số: Thông tư 18/2026 và Thông tư 02/2025',
      takeaway: 'Hai văn bản dành cho hai đối tượng khác nhau; trích dẫn nhầm đối tượng là lỗi thường gặp trong kế hoạch nhà trường.',
      visual: 'two-frameworks',
      pedagogy: {
        concept: 'Khung năng lực số là hệ thống kỹ năng cần có để làm việc, dạy học và học tập an toàn trên môi trường số. | TT 18/2026: giáo viên và CBQL – 6 miền, 20 năng lực thành phần, 3 mức. | TT 02/2025: người học – 6 miền, 4 trình độ, 8 bậc.',
        example: 'Giáo viên tự đánh giá theo TT 18/2026, nhận thấy miền "An toàn số" còn yếu nên đăng ký chuyên đề bảo mật dữ liệu. | Học sinh lớp 5 được rèn kỹ năng tìm kiếm thông tin an toàn theo TT 02/2025.',
        theory: 'Dùng khung để xác định nhu cầu bồi dưỡng sát thực tế từng người. | Không dùng kết quả tự đánh giá để xếp hạng hay phân loại theo độ tuổi; TT 18/2026 không quy định tỷ lệ phân nhóm cứng.',
      },
      bullets: [],
      note: 'Với CBQL, lưu ý các miền liên quan trực tiếp đến quản trị: miền 4 (an toàn số), miền 5 (giải quyết vấn đề), miền 6 (ứng dụng AI có trách nhiệm).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 3',
      title: 'Bộ chỉ số tự đánh giá: QĐ 4725 (phổ thông) và QĐ 1904 (mầm non)',
      takeaway: 'Tự đánh giá là "tự soi gương bằng minh chứng" để chọn đúng 3 việc ưu tiên, không phải để chạy theo thành tích.',
      visual: 'self-assess',
      pedagogy: {
        concept: 'Mỗi tiêu chí được đánh giá ở 3 mức: Mức 1 (chưa đáp ứng) – Mức 2 (đáp ứng cơ bản) – Mức 3 (đáp ứng tốt). | Minh chứng là hồ sơ, dữ liệu hoặc đường dẫn chứng minh kết quả thực hiện.',
        example: 'Tiêu chí "Kho học liệu số dùng chung": chỉ ghi "đã làm tốt" thì không đạt. | Minh chứng hợp lệ: ảnh cấu trúc thư mục theo khối/môn, danh mục bài giảng đã chia sẻ, đường dẫn kiểm tra được.',
        theory: 'Đánh giá đúng hiện trạng giúp Ban Giám hiệu nhận diện 3 tiêu chí điểm thấp nhất để đưa vào kế hoạch năm học. | Lưu minh chứng theo mã tiêu chí trong một thư mục dùng chung.',
      },
      bullets: [],
      levels: {
        MN: 'QĐ 1904: 3 trụ cột – quản trị dinh dưỡng, y tế, thu chi | tương tác phụ huynh | học liệu "Chơi mà học", không lạm dụng màn hình với trẻ',
        TH: 'QĐ 4725: chú trọng học bạ số theo TT 27/2020 (sửa đổi bởi TT 89/2026) và dạy học có ứng dụng CNTT',
        THCS: 'QĐ 4725: khai thác dữ liệu chuyên cần, rèn luyện để cảnh báo sớm và phối hợp phụ huynh',
        THPT: 'QĐ 4725: hướng tới Mức 3 toàn diện, gắn dữ liệu học tập với định hướng nghề nghiệp',
      },
      note: 'Phát bảng kiểm QĐ 4725/QĐ 1904 (bản rút gọn) để học viên dùng ở phần thực hành cuối buổi.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 4',
      title: 'Dữ liệu lớn (Big Data) trong giáo dục: đặc trưng 5V',
      takeaway: 'Ở trường học, dữ liệu lớn là việc kết nối có hệ thống các nguồn dữ liệu sẵn có để nhìn ra xu hướng và hỗ trợ học sinh sớm.',
      visual: 'bigdata-5v',
      pedagogy: {
        concept: 'Volume (khối lượng) – Velocity (tốc độ cập nhật) – Variety (đa dạng nguồn) – Veracity (độ tin cậy) – Value (giá trị mang lại). | Giá trị (Value) là đích đến; bốn đặc trưng còn lại là điều kiện.',
        example: 'Kết nối chuyên cần hằng ngày với điểm kiểm tra giữa kỳ: học sinh nghỉ 4 buổi và điểm Toán giảm 2 điểm được phát hiện ngay giữa kỳ thay vì cuối năm. | Dữ liệu thiếu độ tin cậy (sai ngày sinh, trùng mã) làm mọi phân tích sai lệch.',
        theory: 'Quản trị bằng dữ liệu thay cho cảm tính; không cần đầu tư hệ thống đắt tiền mới bắt đầu được. | Luôn bảo đảm độ tin cậy và quyền riêng tư trước khi khai thác.',
      },
      bullets: [],
      note: 'Liên hệ: phần "Đúng – Đủ – Sạch – Sống" ở Buổi 4 chính là cách bảo đảm V thứ tư (độ tin cậy).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 5',
      title: 'Mẫu số và Dữ liệu thiếu: nguyên tắc đọc số liệu công bằng',
      takeaway: 'Mọi tỷ lệ phải ghi kèm mẫu số; đơn vị chưa nộp là "dữ liệu thiếu", không phải 0%.',
      visual: 'missing-vs-zero',
      pedagogy: {
        concept: 'Mẫu số là tổng số dùng để tính tỷ lệ phần trăm. | Dữ liệu thiếu là thông tin chưa được ghi nhận, khác hoàn toàn với giá trị 0 đã xác nhận.',
        example: '5 tổ chuyên môn, 4 tổ đã nộp (hoàn thành 31/36 việc), tổ 5 chưa nộp. | Ghi chuẩn: "Tỷ lệ nộp 4/5 tổ (80%); hoàn thành trên 4 tổ đã nộp 31/36 (86,1%); Tổ 5: chưa nộp".',
        theory: 'Minh bạch mẫu số giúp đánh giá trung thực, tránh kết luận oan cho giáo viên hoặc tổ chuyên môn. | Áp dụng cho mọi báo cáo, bảng điều khiển và đề án.',
      },
      bullets: [],
      note: 'Đây là quy tắc xuyên suốt cả khóa học, sẽ được kiểm tra lại ở Buổi 3 (báo cáo tuần) và Buổi 6 (bảng điều khiển).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 6',
      title: 'Quy hoạch hệ sinh thái kênh kết nối Nhà trường – Gia đình',
      takeaway: 'Mỗi kênh một mục đích, một người chịu trách nhiệm và một khung giờ; thông tin chính thức không được để trôi.',
      visual: 'family-channels',
      pedagogy: {
        concept: 'Kênh chính thức một chiều: trang thông tin điện tử (.edu.vn), trang mạng xã hội, kênh thông báo – chỉ nhà trường đăng. | Kênh trao đổi hai chiều: ứng dụng liên lạc, nhắn tin riêng với GVCN – có khung giờ. | Kênh dự phòng: điện thoại, tin nhắn SMS.',
        example: 'Trước: một nhóm lớp chứa lẫn lịch thi, thu chi, trao đổi riêng nên thông báo quan trọng bị trôi. | Sau: nhóm thông báo chỉ GVCN đăng lịch học, thực đơn; nội dung riêng từng học sinh trao đổi 1-1 từ 07:00 đến 20:00.',
        theory: 'Bảo đảm 100% phụ huynh nhận đúng thông tin chính thức. | Không phê bình, nhắc nợ hay công khai kết quả học tập của từng học sinh trên nhóm chung.',
      },
      bullets: [],
      note: 'Các ứng dụng như Zalo OA, eNetViet, SMAS, VnEdu chỉ là ví dụ; nhà trường chọn kênh phù hợp điều kiện thực tế.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 7',
      title: 'Quy trình 5 bước xử lý khủng hoảng truyền thông trên mạng xã hội',
      takeaway: 'Bước đầu tiên luôn là xác minh sự thật, không phản hồi vội vàng khi chưa nắm đủ thông tin.',
      bullets: [],
      table: {
        headers: ['Bước', 'Việc cần làm', 'Người chịu trách nhiệm', 'Thời hạn gợi ý'],
        rows: [
          ['1. Xác minh', 'Thu thập bằng chứng, gặp các bên liên quan, xác định sự thật', 'Hiệu trưởng (chủ trì)', 'Trong 2 giờ đầu'],
          ['2. Đánh giá', 'Xác định mức độ ảnh hưởng, đối tượng bị tác động (đặc biệt là học sinh)', 'Ban Giám hiệu', 'Trong ngày'],
          ['3. Phản hồi', 'Thông tin chính thức, trung thực, một đầu mối phát ngôn duy nhất', 'Hiệu trưởng hoặc người được ủy quyền', 'Trong 24 giờ'],
          ['4. Khắc phục', 'Xử lý nguyên nhân, hỗ trợ học sinh và gia đình, báo cáo cấp trên', 'Ban Giám hiệu, GVCN', 'Theo kế hoạch'],
          ['5. Rút kinh nghiệm', 'Điều chỉnh quy trình, quy chế; truyền thông kết quả khắc phục', 'Hội đồng trường', 'Sau 1–2 tuần'],
        ],
      },
      note: 'Tình huống thảo luận (10 phút): một đoạn video về bữa ăn bán trú bị chia sẻ kèm bình luận tiêu cực. Nhóm xác định việc cần làm trong 2 giờ đầu. Lưu ý không đăng hình ảnh có mặt học sinh khi phản hồi.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 8',
      title: 'Bảo vệ dữ liệu cá nhân học sinh theo Luật 91/2025/QH15',
      takeaway: 'Dữ liệu trẻ em là dữ liệu cần bảo vệ đặc biệt (Điều 24 Luật 91/2025); mọi chia sẻ phải đúng mục đích và có sự đồng ý.',
      visual: 'privacy-shield',
      pedagogy: {
        concept: 'Dữ liệu cá nhân: họ tên, ngày sinh, số điện thoại, số định danh, hình ảnh, giọng nói, sức khỏe, kết quả học tập gắn tên. | Khử nhận dạng: loại bỏ thông tin định danh trước khi phân tích tổng hợp hoặc đưa vào công cụ AI.',
        example: 'Không được: đăng bảng điểm có tên và số điện thoại phụ huynh lên nhóm chung; dán danh sách học sinh thật vào AI công cộng. | Đúng: gửi kết quả riêng cho từng phụ huynh; xóa thông tin định danh khi phân tích chung.',
        theory: 'Tuân thủ Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP là trách nhiệm của người đứng đầu. | Thay tên bằng mã số chưa đủ nếu vẫn giữ ngày sinh và tên lớp đi kèm.',
      },
      bullets: [],
      note: 'Toàn bộ thực hành trong khóa dùng dữ liệu mẫu giả lập (Trường Minh Họa, mã HS_DEMO). Nội dung chi tiết về trách nhiệm pháp lý được trình bày tại Buổi 4.',
    },
    {
      kicker: 'BUỔI 1 · THỰC HÀNH (10:20 – 11:30)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Chia nhóm theo cấp học; mỗi nhóm hoàn thiện phiếu tự đánh giá có minh chứng và phương án kênh kết nối phụ huynh.',
      bullets: [
        'Bước 1 (25 phút): Chấm bảng kiểm theo đúng bộ chỉ số, xác định 3 tiêu chí điểm thấp nhất',
        'Bước 2 (30 phút): Thiết kế phương án kênh phụ huynh: kênh – người gửi – nội dung – khung giờ – kênh dự phòng',
        'Bước 3 (15 phút): 2 nhóm đại diện trình bày (1 mầm non, 1 phổ thông); nộp sản phẩm lên hệ thống',
      ],
      levels: {
        MN: 'Tự đánh giá theo QĐ 1904 (3 trụ cột) | Thiết kế kênh gửi thực đơn, hình ảnh hoạt động trẻ an toàn, có phiếu đồng ý của cha mẹ',
        TH: 'Chấm bảng kiểm QĐ 4725, xác định 3 tiêu chí thấp nhất (chú ý học bạ số) | Xây dựng quy ước tương tác GVCN – phụ huynh giảm tin nhắn ngoài giờ',
        THCS: 'Chấm bảng kiểm QĐ 4725 | Phương án khai thác dữ liệu chuyên cần, rèn luyện để cảnh báo sớm và phòng ngừa bạo lực học đường, khủng hoảng mạng xã hội',
        THPT: 'Chấm bảng kiểm QĐ 4725 hướng tới Mức 3 | Mô hình khai thác dữ liệu học tập và định hướng nghề nghiệp để tư vấn 1-1; hệ sinh thái truyền thông tuyển sinh lớp 10',
      },
      note: 'Giảng viên đi từng bàn hỗ trợ. Học viên có thể thực hành trực tiếp trên Phòng thực hành L01 và mục Thực hành 5 mức độ AI của Buổi 1.',
    },
    {
      kicker: 'BUỔI 1 · TIÊU CHÍ SẢN PHẨM P1',
      title: 'Tiêu chí đánh giá Sản phẩm P1',
      takeaway: 'P1 thuộc nhóm đánh giá quá trình (40%): đúng tiến độ 30% · chính xác pháp lý và an toàn dữ liệu 30% · sát thực tế cấp học 40%.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Đúng bộ chỉ số', 'Dùng sai văn bản cấp học', 'Đúng QĐ 4725 hoặc QĐ 1904', 'Đúng và nêu rõ mã tiêu chí'],
          ['Minh chứng', 'Chỉ có nhận định chung', 'Có minh chứng cho tiêu chí chính', 'Minh chứng kiểm tra được, lưu theo mã'],
          ['Ưu tiên cải thiện', 'Chưa xác định', 'Có 3 tiêu chí ưu tiên', 'Có 3 ưu tiên kèm việc làm ngay'],
          ['Kênh phụ huynh', 'Một nhóm chung cho mọi việc', 'Tách kênh thông báo và trao đổi', 'Có người gửi, khung giờ, kênh dự phòng, bảo vệ dữ liệu'],
        ],
      },
      note: 'Gợi ý học viên tự chấm chéo giữa hai nhóm cùng cấp học trước khi nộp.',
    },
    {
      kicker: 'BUỔI 1 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Chiều nay (Buổi 2) chuyển từ "hiện trạng" sang "con người và cách dẫn dắt thay đổi".',
      bullets: [
        'Chuyển đổi số phải giảm việc trùng: bắt đầu từ một sổ giấy trùng dễ bỏ nhất',
        'Báo cáo luôn có mẫu số: dữ liệu thiếu không phải 0',
        'Bảo vệ dữ liệu học sinh: không đưa thông tin định danh lên nhóm chung hoặc AI công cộng',
      ],
      note: 'Thu phiếu phản hồi nhanh 1 phút: "Điều tôi sẽ làm ngay khi về trường".',
    },
  ],

  // =========================================================================
  // BUỔI 2 · CHIỀU NGÀY 1 · MỤC 4 – QUẢN TRỊ HIỆN ĐẠI & QUẢN TRỊ SỰ THAY ĐỔI
  // =========================================================================
  b2: [
    {
      kicker: 'NGÀY 1 · BUỔI 2 · MỞ ĐẦU',
      title: 'Kỹ năng quản trị giáo dục hiện đại và Quản trị sự thay đổi',
      takeaway: 'Mục 4 – Mô-đun 2 · 13:30–17:00 · Sản phẩm P2: Ma trận RACI và Kịch bản dẫn dắt thay đổi / Bộ quy tắc văn hóa số.',
      bullets: [
        'Mục tiêu 1: Hệ thống hóa 5 trụ cột quản trị hiện đại và chẩn đoán 4 nhóm rào cản',
        'Mục tiêu 2: Vận dụng độc lập ADKAR (cá nhân) và Kotter (toàn trường)',
        'Mục tiêu 3: Lập Ma trận RACI đúng 1 chữ A và Bộ quy tắc văn hóa số đo được',
      ],
      note: 'Kết nối với kết quả khảo sát sáng nay: rào cản "chưa thấy lợi ích" và "làm trùng giấy" sẽ được giải quyết trong buổi này.',
    },
    {
      kicker: 'BUỔI 2 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 2 (210 phút)',
      takeaway: 'Buổi học kết thúc bằng hoạt động đóng vai để rèn kỹ năng đối thoại của người lãnh đạo.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['13:30 – 14:25', '5 trụ cột quản trị hiện đại và 4 rào cản', 'Chia sẻ phản ứng của đội ngũ khi đổi mới', 'Xác định rào cản lớn nhất của trường'],
          ['14:25 – 15:15', 'ADKAR và Kotter 8 bước', 'Thảo luận chọn 1 thắng lợi nhanh 30 ngày', 'Thắng lợi nhanh khả thi'],
          ['15:15 – 15:30', 'Giải lao', 'Chuẩn bị tình huống đóng vai', '—'],
          ['15:30 – 16:15', 'Nhân lực số, văn hóa số và RACI', 'Phác thảo nhu cầu bồi dưỡng, phân vai R-A-C-I', 'Bản nháp RACI'],
          ['16:15 – 17:00', 'Thực hành phân hóa và đóng vai', 'Hoàn thiện RACI, đối thoại Hiệu trưởng – giáo viên', 'Sản phẩm P2'],
        ],
      },
      note: 'Có thể đảo thứ tự phần RACI lên trước nếu lớp đông CBQL phụ trách hành chính.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 1',
      title: 'Năm trụ cột quản trị nhà trường hiện đại',
      takeaway: 'Chuyển từ quản lý hành chính sang quản trị dựa trên dữ liệu, minh bạch và lấy con người làm trung tâm.',
      bullets: [],
      table: {
        headers: ['Trụ cột', 'Cách làm truyền thống', 'Cách làm trong bối cảnh chuyển đổi số'],
        rows: [
          ['Nhân sự', 'Tập huấn đồng loạt một lần', 'Bồi dưỡng theo nhu cầu tự đánh giá, nhóm nòng cốt, kèm cặp đồng đẳng'],
          ['Tài chính', 'Thu tiền mặt, cộng sổ cuối tháng', 'Thu không dùng tiền mặt, đối soát định kỳ, tách người lập và người duyệt'],
          ['Chất lượng', 'Thu hồ sơ giấy cuối kỳ', 'Theo dõi trên dữ liệu có sẵn, có mẫu số, không xếp hạng cá nhân'],
          ['Quản trị số', 'Mỗi bộ phận một tệp riêng', 'Một nguồn dữ liệu, phân quyền rõ, có quy chế nội bộ'],
          ['Đổi mới sáng tạo', 'Phong trào, thi đua hình thức', 'Thử nghiệm nhỏ, đo lường, chia sẻ sáng kiến có minh chứng'],
        ],
      },
      note: 'Hỏi lớp: Trường thầy cô đã chuyển dịch rõ nhất ở trụ cột nào, chậm nhất ở trụ cột nào?',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 2',
      title: 'Bốn nhóm rào cản chuyển đổi số tại trường học',
      takeaway: 'Chẩn đoán đúng nguyên nhân gốc trước khi ban hành văn bản chỉ đạo.',
      visual: 'barriers-4',
      pedagogy: {
        concept: '(1) Nhận thức: chưa thấy lợi ích | (2) Thói quen hồ sơ giấy: làm song song hai hệ thống | (3) Chênh lệch kỹ năng: lo thao tác sai | (4) Hạ tầng rời rạc: nhập lại nhiều nơi.',
        example: 'Giáo viên phản đối sổ điểm điện tử vì tổ vẫn yêu cầu nộp thêm tệp Excel và bản in ký tay. | Nguyên nhân gốc là quy trình trùng lặp, không phải do tuổi tác.',
        theory: 'Gỡ rào cản "làm song song" là cách tạo đồng thuận nhanh nhất. | Tuyệt đối không quy kết khó khăn cho độ tuổi của giáo viên.',
      },
      bullets: [],
      note: 'Phát phiếu chẩn đoán rào cản; mỗi học viên ghi 1 biểu hiện cụ thể kèm nguyên nhân gốc.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 3',
      title: 'Mô hình ADKAR (Jeff Hiatt) – dẫn dắt thay đổi ở từng cá nhân',
      takeaway: 'Hỗ trợ đúng bậc mà giáo viên đang vướng; chưa thấy lợi ích (D) thì tập huấn kỹ năng (K) cũng không hiệu quả.',
      visual: 'adkar-stairs',
      pedagogy: {
        concept: 'A – Nhận thức lý do cần đổi | D – Mong muốn tham gia | K – Kiến thức thao tác | A – Khả năng tự thực hiện | R – Củng cố duy trì.',
        example: 'Giáo viên đã hiểu và muốn bỏ học bạ giấy nhưng chưa biết thao tác ký số → đang vướng ở K. | Hỗ trợ đúng: hướng dẫn 2–3 phút có ảnh chụp từng bước, không cần thuyết phục thêm.',
        theory: 'ADKAR dùng độc lập để kèm cặp 1–3 giáo viên hoặc một tổ nhỏ. | Chẩn đoán bằng 5 câu hỏi từ A đến R, dừng ở bậc đầu tiên còn yếu.',
      },
      bullets: [],
      note: 'Giới thiệu Sổ tay ADKAR trên cổng học liệu (phiếu chẩn đoán tương tác và 4 kịch bản theo cấp học).',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 4',
      title: 'Mô hình 8 bước Kotter – dẫn dắt thay đổi ở cấp toàn trường',
      takeaway: 'Thắng lợi ngắn hạn 30 ngày là bước tạo niềm tin quan trọng nhất; kèm theo là bãi bỏ ngay hồ sơ giấy trùng lặp.',
      visual: 'kotter-3',
      pedagogy: {
        concept: 'Giai đoạn 1 – Tạo tâm thế: tạo tính cấp bách, lập nhóm nòng cốt, xác lập tầm nhìn | Giai đoạn 2 – Tạo đà: truyền thông, tháo rào cản, thắng lợi ngắn hạn | Giai đoạn 3 – Duy trì: nhân rộng, thể chế hóa.',
        example: 'Triển khai học bạ số: lập nhóm nòng cốt 5 giáo viên → thí điểm 1 khối trong 30 ngày, bỏ ngay bản in nháp → nhân rộng toàn trường và đưa vào quy chế.',
        theory: 'Kotter dùng độc lập cho chủ trương toàn trường. | Chỉ kết hợp với ADKAR khi triển khai đề án lớn kéo dài nhiều học kỳ.',
      },
      bullets: [],
      note: 'Thảo luận nhóm 10 phút: mỗi nhóm chọn 1 thắng lợi nhanh khả thi trong 1 tháng đầu, có con số đo trước/sau.',
    },
    {
      kicker: 'BUỔI 2 · PHÂN TÁCH ĐỘC LẬP',
      title: 'ADKAR và Kotter: khi nào dùng riêng, khi nào kết hợp?',
      takeaway: 'Hai công cụ độc lập; chọn theo quy mô bài toán để kế hoạch gọn, đúng trọng tâm.',
      visual: 'adkar-vs-kotter',
      bullets: [],
      table: {
        headers: ['Tình huống', 'Công cụ', 'Cách làm gọn nhất'],
        rows: [
          ['1–3 giáo viên hoặc một tổ còn ngại phần mềm mới', 'Chỉ dùng ADKAR', 'Xác định bậc vướng, hỗ trợ 1 việc trong 7 ngày'],
          ['Triển khai quy trình mới toàn trường', 'Chỉ dùng Kotter', 'Nhóm nòng cốt, thắng lợi nhanh 30 ngày, nhân rộng'],
          ['Đề án chuyển đổi số nhiều học kỳ', 'Kết hợp', 'Kotter vẽ lộ trình; ADKAR hỗ trợ cá nhân còn vướng'],
        ],
      },
      note: 'Trả lời trực diện câu hỏi thường gặp: không bắt buộc dùng đồng thời hai mô hình.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 5',
      title: 'Phát triển nhân lực số: bồi dưỡng theo nhu cầu và kèm cặp đồng đẳng',
      takeaway: 'Bồi dưỡng 15 phút mỗi tuần tại tổ chuyên môn hiệu quả hơn tập huấn lý thuyết cả ngày.',
      pedagogy: {
        concept: 'Nhóm nòng cốt (giáo viên tiên phong) hỗ trợ đồng nghiệp | Học ngắn 2–3 phút cho từng thao tác | Kèm cặp 1-1 trên dữ liệu thử.',
        example: 'Tổ Toán dành 15 phút sinh hoạt chuyên môn mỗi tuần cho một thao tác: tuần 1 nhập điểm, tuần 2 ký số, tuần 3 lưu thư mục chung. | Giáo viên nòng cốt quay video hướng dẫn 2 phút để đồng nghiệp xem lại.',
        theory: 'Phân nhóm theo kết quả tự đánh giá và nhu cầu của từng người, không theo tuổi. | Tỷ lệ phân nhóm (ví dụ 15–20% / 60–70% / 10–15%) chỉ là minh họa ước lượng nguồn lực; TT 18/2026 không quy định tỷ lệ này.',
      },
      bullets: [],
      note: 'Không công khai danh sách "cần hỗ trợ" trước hội đồng. Ghi nhận giáo viên nòng cốt trong thi đua đổi mới sáng tạo.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 6',
      title: 'Ma trận RACI – phân công trách nhiệm cho mọi quy trình',
      takeaway: 'Mỗi đầu việc chỉ có đúng một chữ A; ghi theo chức danh, không ghi họ tên.',
      visual: 'raci-grid',
      pedagogy: {
        concept: 'R – người trực tiếp thực hiện | A – người chịu trách nhiệm cuối, phê duyệt | C – người được tham vấn trước | I – người được thông báo sau.',
        example: 'Ký số học bạ: giáo viên nhập (R), tổ trưởng rà soát (C), Hiệu trưởng ký ban hành (A), phụ huynh nhận thông báo (I). | Lỗi thường gặp: cả Hiệu trưởng và Phó Hiệu trưởng cùng là A.',
        theory: 'Khung 4 bước: chọn quy trình → chia 5 bước → liệt kê chức danh → điền RACI và kiểm tra. | Ba quy tắc vàng: đúng 1 A · ít nhất 1 R · A đúng thẩm quyền.',
      },
      bullets: [],
      note: 'Giới thiệu Sổ tay RACI (16 ma trận mẫu cho 4 cấp học) và Phòng thực hành L02 có kiểm lỗi tự động.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 7',
      title: 'Văn hóa số: ba tầng và Bộ quy tắc đo được',
      takeaway: 'Bộ quy tắc văn hóa số là thỏa thuận tập thể giúp giảm áp lực tin nhắn ngoài giờ, không phải quy định xử phạt.',
      visual: 'culture-5',
      pedagogy: {
        concept: 'Tầng 1 – Giá trị: minh bạch, chia sẻ, kỷ luật số, nhân văn | Tầng 2 – Quy tắc hành vi đo được | Tầng 3 – Không gian và biểu trưng: kênh chính thức, thư mục chung, biểu mẫu thống nhất.',
        example: 'Chưa đạt: "Mọi người nhắn tin văn minh". | Đạt (đủ 5 thành phần): "Thông tin công việc gửi nhóm Công vụ từ 07:00–20:00; tài liệu kèm đường dẫn thư mục chung; việc khẩn gọi điện trực ban; Phó Hiệu trưởng rà soát cuối tuần".',
        theory: 'Mỗi điều gồm: kênh – khung giờ – hành vi cụ thể – ngoại lệ khẩn cấp – người duy trì. | Lấy ý kiến các tổ trước khi áp dụng thử 30 ngày.',
      },
      bullets: [],
      note: 'Mời 1–2 học viên viết thử một điều quy tắc cho nhóm công vụ của trường mình.',
    },
    {
      kicker: 'BUỔI 2 · ĐÓNG VAI',
      title: 'Hoạt động đóng vai: Hiệu trưởng đối thoại với giáo viên',
      takeaway: 'Lãnh đạo nhân văn: lắng nghe trước, gỡ đúng vướng mắc, cam kết giảm việc cụ thể.',
      bullets: [
        'Tình huống: Giáo viên phản ánh "phải nhập điểm trên phần mềm, tổ vẫn bắt nộp Excel, cuối kỳ vẫn in ký – làm gấp đôi"',
        'Bước 1 · Lắng nghe: đặt câu hỏi mở, ghi nhận đúng khó khăn · Bước 2 · Xác định bậc ADKAR đang vướng',
        'Bước 3 · Cam kết: bãi bỏ yêu cầu nộp Excel trùng ngay trong tuần · Bước 4 · Hỗ trợ: hướng dẫn ngắn, người kèm 1-1',
        'Bước 5 · Hẹn kiểm tra lại sau 2 tuần, đo thời gian tiết kiệm được',
      ],
      note: 'Hai nhóm đóng vai (5 phút/nhóm), lớp nhận xét theo 3 câu hỏi: Có lắng nghe không? Có gỡ đúng nguyên nhân gốc không? Có cam kết đo được không?',
    },
    {
      kicker: 'BUỔI 2 · THỰC HÀNH (16:15 – 17:00)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Mỗi nhóm hoàn thiện Ma trận RACI cho nhiệm vụ đặc thù cấp học và một kịch bản dẫn dắt thay đổi hoặc bộ quy tắc văn hóa số.',
      bullets: [
        'Bước 1 (20 phút): Lập Ma trận RACI 5 bước × 5 chức danh trên Phòng thực hành L02, kiểm tra 3 quy tắc vàng',
        'Bước 2 (20 phút): Viết kịch bản đối thoại hoặc 5 điều quy tắc văn hóa số đủ 5 thành phần',
        'Bước 3 (5 phút): Xuất tệp, lưu vào Hồ sơ sản phẩm P2',
      ],
      levels: {
        MN: 'RACI quản lý khẩu phần ăn bán trú và thu phí không tiền mặt (BGH, kế toán, y tế, nhân viên bếp, GVMN) | Kịch bản hỗ trợ GVMN chưa quen sổ theo dõi trẻ điện tử',
        TH: 'RACI triển khai học bạ số (BGH, văn thư, tổ trưởng, GVCN, GV bộ môn) | Kịch bản bồi dưỡng đồng đẳng 15 phút/tuần về nhận xét học sinh điện tử',
        THCS: 'RACI sổ điểm điện tử, học bạ số, kế hoạch bài dạy điện tử thay sổ giấy | Dự thảo Bộ quy tắc văn hóa số cho nhóm công vụ và nhóm lớp',
        THPT: 'RACI tuyển sinh, học bạ số liên thông, công khai tài chính | Cơ chế vận hành nhóm nòng cốt công nghệ số và thi đua đổi mới sáng tạo',
      },
      note: 'Có thể dùng hộp chọn "Khung quy trình tổng quát" trên L02 cho các quy trình khác ngoài gợi ý.',
    },
    {
      kicker: 'BUỔI 2 · TIÊU CHÍ SẢN PHẨM P2',
      title: 'Tiêu chí đánh giá Sản phẩm P2',
      takeaway: 'Ma trận RACI hợp lệ và quy tắc văn hóa số đo được là hai điều kiện bắt buộc.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Ma trận RACI', 'Còn đầu việc thiếu A hoặc nhiều A', 'Mỗi đầu việc đúng 1 A, có R', 'Đúng thẩm quyền, nêu cách xử lý khi A vắng'],
          ['Chẩn đoán rào cản', 'Quy kết theo tuổi', 'Xác định đúng nhóm rào cản', 'Có bằng chứng và rào cản ưu tiên gỡ trước'],
          ['Dẫn dắt thay đổi', 'Hành động chung chung', 'Đúng bậc ADKAR hoặc đúng giai đoạn Kotter', 'Có thắng lợi nhanh 30 ngày đo được'],
          ['Văn hóa số', 'Khẩu hiệu', 'Có kênh, khung giờ, người duy trì', 'Đủ 5 thành phần, có kế hoạch thử nghiệm'],
        ],
      },
      note: 'Nhắc: P2 tính vào 40% điểm quá trình.',
    },
    {
      kicker: 'BUỔI 2 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Ngày 2 chuyển sang công cụ điều hành tinh gọn, dữ liệu chuẩn hóa và an toàn thông tin.',
      bullets: [
        'Gỡ rào cản gốc trước, ban hành văn bản sau',
        'ADKAR cho cá nhân, Kotter cho toàn trường – dùng độc lập được',
        'RACI đúng 1 chữ A; quy tắc văn hóa số phải đo được',
      ],
      note: 'Giao nhiệm vụ chuẩn bị: mang 1 biểu mẫu báo cáo đang dùng tại trường (đã ẩn danh) cho Buổi 3.',
    },
  ],

  // =========================================================================
  // BUỔI 3 · SÁNG NGÀY 2 · MỤC 5 – CÔNG CỤ SỐ ĐIỀU HÀNH TINH GỌN
  // =========================================================================
  b3: [
    {
      kicker: 'NGÀY 2 · BUỔI 3 · MỞ ĐẦU',
      title: 'Ứng dụng công cụ số trong lập kế hoạch, điều hành, đánh giá và báo cáo',
      takeaway: 'Mục 5 – Mô-đun 2 · 08:00–11:30 · Sản phẩm P3: Bảng điều hành công việc trực tuyến và Biểu mẫu báo cáo tự động.',
      bullets: [
        'Mục tiêu 1: Nhận diện 7 loại lãng phí hành chính và nguyên tắc "chuẩn hóa trước khi số hóa"',
        'Mục tiêu 2: Vận hành văn phòng điện tử, chữ ký số và hệ sinh thái công cụ điều hành',
        'Mục tiêu 3: Đánh giá hoạt động bằng chỉ số đo lường thực chất gắn với minh chứng số',
      ],
      note: 'Mở đầu bằng câu hỏi: "Tuần trước, thầy cô mất bao nhiêu phút cho việc tổng hợp báo cáo?"',
    },
    {
      kicker: 'BUỔI 3 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 3 (210 phút)',
      takeaway: 'Phần thực hành 65 phút trên máy tính là trọng tâm của buổi học.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['08:00 – 08:45', 'Quản trị số tinh gọn', 'Liệt kê 3 thủ tục giấy gây lãng phí nhất', 'Danh mục đề xuất cắt giảm'],
          ['08:45 – 09:30', 'Văn phòng điện tử, chữ ký số, hệ sinh thái điều hành', 'Quan sát trình diễn Drive, Forms, Kanban', 'Nắm quy trình 4 khâu'],
          ['09:30 – 09:45', 'Giải lao', 'Nhận đường dẫn bảng điều hành và biểu mẫu mẫu', '—'],
          ['09:45 – 10:25', 'Chỉ số đo lường và minh chứng số', 'Đối chiếu bảng chỉ số với tiêu chí thi đua', 'Bộ chỉ số khả thi'],
          ['10:25 – 11:30', 'Thực hành phân hóa 4 cấp học', 'Tạo bảng Kanban và biểu mẫu báo cáo tự động', 'Sản phẩm P3'],
        ],
      },
      note: 'Gửi trước đường dẫn tệp mẫu để học viên sao chép vào tài khoản của mình trong giờ giải lao.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 1',
      title: 'Bảy loại lãng phí hành chính phổ biến trong trường học',
      takeaway: 'Lãng phí là mọi bước tốn thời gian nhưng không tạo thêm giá trị cho học sinh và giáo viên.',
      visual: 'waste-7',
      pedagogy: {
        concept: 'In ấn trùng | Chờ ký duyệt | Nhập liệu lặp | Cộng tay báo cáo | Tìm hồ sơ | Họp một chiều | Làm lại do sai mẫu.',
        example: 'Năm tổ trưởng nhắn kết quả tuần qua nhóm nhắn tin, Phó Hiệu trưởng mất 2 giờ gõ lại vào văn bản, cuối tháng cộng tay lần nữa – cùng lúc mắc 3 loại lãng phí (nhập lặp, cộng tay, làm lại).',
        theory: 'Đo lãng phí bằng thời gian thực tế (phút/tuần) để có căn cứ cải tiến. | Ưu tiên cắt bỏ lãng phí xảy ra hằng tuần trước.',
      },
      bullets: [],
      note: 'Mỗi học viên liệt kê ít nhất 3 thủ tục hoặc sổ sách giấy đang gây lãng phí nhất tại trường mình.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 2',
      title: 'Nguyên tắc "Chuẩn hóa quy trình trước khi số hóa"',
      takeaway: 'Số hóa một quy trình rườm rà chỉ tạo ra một quy trình rườm rà trên máy tính.',
      visual: 'lean-3s',
      pedagogy: {
        concept: 'Bước 1 – Tinh giản: bỏ bước, bỏ sổ trùng không tạo giá trị | Bước 2 – Chuẩn hóa: thống nhất một quy trình, một biểu mẫu, rõ người, rõ hạn | Bước 3 – Số hóa: đưa quy trình đã chuẩn hóa lên công cụ số.',
        example: 'Báo cáo tuần: bỏ báo cáo qua tin nhắn (tinh giản) → thống nhất 1 mẫu 6 trường thông tin, hạn 16:00 thứ Năm (chuẩn hóa) → tạo biểu mẫu trực tuyến tự tổng hợp (số hóa).',
        theory: 'Nguyên tắc "nhập một lần – dùng nhiều nơi". | Mỗi quy trình đã chuẩn hóa nên có một SOP 1 trang để không phụ thuộc vào một cá nhân.',
      },
      bullets: [],
      note: 'Liên hệ: SOP 1 trang được thực hành tại Phòng thực hành về quy trình chuẩn.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 3',
      title: 'Văn phòng điện tử và chữ ký số: quy trình 4 khâu xử lý văn bản',
      takeaway: 'Văn bản ký số hợp lệ có giá trị pháp lý như bản giấy; không cần in thêm bản lưu trùng.',
      bullets: [],
      table: {
        headers: ['Khâu', 'Việc thực hiện', 'Người thực hiện'],
        rows: [
          ['1. Tiếp nhận, phân công', 'Văn thư nhận, nhập trích yếu, trình; lãnh đạo giao người chủ trì và hạn xử lý', 'Văn thư, Hiệu trưởng'],
          ['2. Xử lý, soạn thảo', 'Soạn dự thảo đúng thể thức NĐ 30/2020, tham vấn bộ phận liên quan', 'Chuyên viên, tổ trưởng'],
          ['3. Trình ký, ban hành', 'Kiểm tra thể thức và căn cứ; ký số (có thể ký từ xa qua SmartCA, MySign)', 'Phó Hiệu trưởng, Hiệu trưởng'],
          ['4. Lưu trữ, theo dõi', 'Lưu điện tử tập trung theo hồ sơ, sao lưu định kỳ', 'Văn thư'],
        ],
      },
      note: 'Căn cứ Điều 21 TT 15/2026: hồ sơ quản lý của nhà trường sử dụng dạng điện tử là chủ yếu. Thảo luận vướng mắc thực tế về ký số học bạ và ký duyệt kế hoạch bài dạy.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 4',
      title: 'Hệ sinh thái công cụ điều hành: thư mục chuẩn, biểu mẫu tự động, bảng điều hành',
      takeaway: 'Ba công cụ cơ bản có sẵn trong tài khoản công vụ đã đủ để tinh gọn phần lớn công việc điều hành.',
      pedagogy: {
        concept: 'Cây thư mục chuẩn: phân theo năm học → bộ phận → loại hồ sơ, đặt tên tệp thống nhất | Biểu mẫu trực tuyến → bảng tính tự tổng hợp | Bảng điều hành theo dõi tiến độ.',
        example: 'Thư mục "2026-2027 / Tổ Toán / Kế hoạch bài dạy / Khối 7"; tên tệp "2026-09-15_KHBD_Toan7_Bai3". | Biểu mẫu báo cáo tuần tự đổ dữ liệu vào bảng tính, tự đánh dấu tổ chưa nộp.',
        theory: 'Chuẩn hóa cách đặt tên và cấu trúc thư mục giúp giảm lãng phí "tìm hồ sơ". | Phân quyền theo nguyên tắc tối thiểu ngay khi tạo thư mục.',
      },
      bullets: [],
      note: 'Trình diễn trực tiếp: tạo biểu mẫu 6 câu hỏi, liên kết bảng tính, thêm công thức đếm tổ đã nộp.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 5',
      title: 'Bảng điều hành Kanban: Cần làm – Đang làm – Đã xong',
      takeaway: 'Nhìn một tấm bảng là biết việc nào đang tắc, ai đang quá tải.',
      visual: 'kanban-3',
      pedagogy: {
        concept: 'Mỗi đầu việc là một thẻ: tên việc – người phụ trách – hạn hoàn thành. | Thẻ di chuyển từ Cần làm sang Đang làm và Đã xong.',
        example: 'Bảng công tác tuần của Ban Giám hiệu có 8 thẻ; thẻ "Duyệt đề kiểm tra giữa kỳ" quá hạn 2 ngày được phát hiện ngay để đôn đốc đúng việc.',
        theory: 'Chấm dứt giao việc bằng lời dễ bị quên. | Giới hạn số thẻ "Đang làm" của mỗi người để tránh quá tải.',
      },
      bullets: [],
      note: 'Công cụ: Trello, Planner, Google Sheets hoặc Phòng thực hành L03.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 6',
      title: 'Đánh giá dựa trên chỉ số đo lường và minh chứng số',
      takeaway: 'Chuyển từ kiểm tra thủ công cuối kỳ sang theo dõi liên tục trên dữ liệu có sẵn trong hệ thống.',
      visual: 'kpi-compare',
      pedagogy: {
        concept: 'Chỉ số đo lường (KPI) là con số cụ thể để kiểm chứng hiệu quả, có giá trị trước và mục tiêu sau. | Minh chứng số được trích xuất trực tiếp từ hệ thống (sổ điểm, văn phòng điện tử, hệ thống học tập).',
        example: 'Chỉ số hình thức: "100% giáo viên đăng nhập mỗi ngày". | Chỉ số thực chất: "Thời gian tổng hợp báo cáo tuần giảm từ 120 xuống 20 phút; 5/5 tổ nộp đúng hạn".',
        theory: 'Bốn nhóm chỉ số gợi ý: tiến độ công việc · chất lượng dạy học · hiệu quả hành chính · sự hài lòng của phụ huynh. | Mỗi chỉ số phải ghi rõ nguồn minh chứng và mẫu số.',
      },
      bullets: [],
      note: 'Học viên đối chiếu bảng chỉ số mẫu với tiêu chí thi đua cuối năm của trường mình và điều chỉnh cho khả thi.',
    },
    {
      kicker: 'BUỔI 3 · THỰC HÀNH (10:25 – 11:30)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Thực hành trên máy tính: tạo bảng điều hành công việc và biểu mẫu báo cáo tự động theo đặc thù cấp học.',
      bullets: [
        'Bước 1 (25 phút): Thiết lập bảng Kanban học kỳ (Cần làm – Đang làm – Đã xong), mỗi thẻ có người phụ trách và hạn',
        'Bước 2 (30 phút): Tạo biểu mẫu trực tuyến liên kết bảng tính, thêm công thức tổng hợp và đánh dấu đơn vị chưa nộp',
        'Bước 3 (10 phút): Chia sẻ đường dẫn với quyền "Người xem", nộp vào Hồ sơ sản phẩm P3',
      ],
      levels: {
        MN: 'Biểu mẫu tổng hợp sĩ số ăn bán trú hằng ngày, cân nặng/chiều cao định kỳ, kiểm tra vệ sinh an toàn thực phẩm | Kanban quản lý sự kiện lễ hội cho trẻ',
        TH: 'Cây thư mục nộp kế hoạch bài dạy điện tử theo 5 khối | Biểu mẫu báo cáo tuần của GVCN và bảng theo dõi tiến độ nhận xét học bạ số',
        THCS: 'Kanban kế hoạch học kỳ II (ôn thi vào 10, kiểm tra giữa kỳ, trải nghiệm) rõ đầu mối | Biểu mẫu tổng hợp kiểm tra nội bộ và tiến độ hồ sơ điện tử các tổ',
        THPT: 'Quy trình duyệt kế hoạch dạy học và cấp giấy xác nhận học sinh không giấy tờ (văn phòng điện tử + chữ ký số) | Bảng chỉ số giám sát ôn thi tốt nghiệp và học sinh giỏi',
      },
      note: 'Có thể dùng Phòng thực hành L03 (Kanban) và L04 (báo cáo tuần tự tổng hợp) nếu không có tài khoản công vụ.',
    },
    {
      kicker: 'BUỔI 3 · TIÊU CHÍ SẢN PHẨM P3',
      title: 'Tiêu chí đánh giá Sản phẩm P3',
      takeaway: 'Sản phẩm tốt phải giảm được thời gian thực tế và đo được trước/sau.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Bảng điều hành', 'Thẻ thiếu người phụ trách hoặc hạn', 'Đủ 3 cột, thẻ rõ người và hạn', 'Có giới hạn việc đang làm, phát hiện được việc tắc'],
          ['Biểu mẫu báo cáo', 'Vẫn phải tổng hợp thủ công', 'Tự tổng hợp vào bảng tính', 'Có mẫu số, tách đơn vị chưa nộp'],
          ['Quy trình', 'Số hóa nguyên trạng', 'Đã tinh giản ít nhất 1 bước', 'Có SOP 1 trang kèm theo'],
          ['Chỉ số đo lường', 'Chỉ số hình thức', 'Chỉ số thực chất', 'Có số liệu trước/sau và nguồn minh chứng'],
        ],
      },
      note: 'P3 tính vào 40% điểm quá trình.',
    },
    {
      kicker: 'BUỔI 3 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Chiều nay: chất lượng dữ liệu và an toàn thông tin – nền móng của mọi công cụ số.',
      bullets: [
        'Chuẩn hóa trước, số hóa sau: tinh giản – chuẩn hóa – số hóa',
        'Nhập một lần, dùng nhiều nơi; văn bản đã ký số không in lưu trùng',
        'Đo bằng chỉ số thực chất, có mẫu số và minh chứng',
      ],
      note: 'Nhắc học viên mang tệp danh sách học sinh mẫu (đã ẩn danh) cho phần làm sạch dữ liệu chiều nay.',
    },
  ],

  // =========================================================================
  // BUỔI 4 · CHIỀU NGÀY 2 · MỤC 6 + MỤC 7 – DỮ LIỆU & AN TOÀN THÔNG TIN
  // =========================================================================
  b4: [
    {
      kicker: 'NGÀY 2 · BUỔI 4 · MỞ ĐẦU',
      title: 'Quản trị dữ liệu "Đúng – Đủ – Sạch – Sống" và An toàn, bảo mật, đạo đức số',
      takeaway: 'Mục 6 và Mục 7 – Mô-đun 2 · 13:30–17:00 · Sản phẩm P4: Tệp dữ liệu chuẩn hóa và Dự thảo Quy chế bảo mật kèm Ma trận phân quyền.',
      bullets: [
        'Mục tiêu 1: Vận dụng vòng đời dữ liệu và 4 tiêu chí Đúng – Đủ – Sạch – Sống',
        'Mục tiêu 2: Làm sạch dữ liệu mẫu bằng công cụ có sẵn trong bảng tính',
        'Mục tiêu 3: Nắm trách nhiệm pháp lý của Hiệu trưởng theo Luật 91/2025 và 4 nguyên tắc vàng bảo mật',
      ],
      note: 'Buổi học chia hai nửa: Mục 6 (dữ liệu) và Mục 7 (an toàn thông tin), mỗi nửa có phần thực hành riêng.',
    },
    {
      kicker: 'BUỔI 4 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 4 (210 phút)',
      takeaway: 'Hai phần thực hành: làm sạch dữ liệu và bật xác thực hai lớp, lập ma trận phân quyền.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['13:30 – 14:25', 'Mục 6: Đúng – Đủ – Sạch – Sống và liên thông', 'Ghi nhận lỗi dữ liệu thường gặp', 'Nắm kiến trúc 4 lớp'],
          ['14:25 – 15:10', 'Thực hành Mục 6: làm sạch dữ liệu', 'Xử lý tệp mẫu có lỗi cố ý', 'Tệp dữ liệu chuẩn hóa'],
          ['15:10 – 15:25', 'Giải lao', 'Nhận bảng kiểm 15 tiêu chí an toàn', '—'],
          ['15:25 – 16:15', 'Mục 7: Đạo đức số, an toàn thông tin, bảo vệ dữ liệu cá nhân', 'Tự rà soát nguy cơ tại trường', 'Danh mục rủi ro'],
          ['16:15 – 17:00', 'Thực hành Mục 7 phân hóa 4 cấp học', 'Bật 2FA, lập ma trận phân quyền, dự thảo quy chế', 'Sản phẩm P4'],
        ],
      },
      note: 'Đề nghị học viên đăng nhập sẵn tài khoản công vụ trước phần thực hành Mục 7.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 1',
      title: 'Bốn tiêu chí chất lượng dữ liệu: Đúng – Đủ – Sạch – Sống',
      takeaway: 'Dữ liệu đầu vào thiếu chuẩn xác thì mọi báo cáo, bảng điều khiển và phân tích AI đều sai lệch.',
      visual: 'data-4s',
      pedagogy: {
        concept: 'Đúng: khớp hồ sơ gốc, định danh chính xác | Đủ: không thiếu trường thông tin bắt buộc | Sạch: không trùng, đúng định dạng thống nhất | Sống: cập nhật kịp thời khi có biến động.',
        example: 'Lỗi thường gặp: lệch ngày sinh giữa hệ thống và giấy khai sinh; trùng mã định danh khi học sinh chuyển trường; vẫn lưu tên học sinh đã nghỉ học trong danh sách lớp.',
        theory: 'Vòng đời dữ liệu 5 bước: thu thập → lưu trữ → xử lý → khai thác → lưu trữ lâu dài hoặc hủy. | Xác thực mã định danh cá nhân theo Đề án 06 trước khi đồng bộ lên cơ sở dữ liệu ngành.',
      },
      bullets: [],
      note: 'Hỏi lớp: Khó khăn gặp phải khi đồng bộ dữ liệu lên cơ sở dữ liệu ngành (csdl.moet.gov.vn)?',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 2',
      title: 'Kiến trúc 4 lớp hệ sinh thái dữ liệu nhà trường',
      takeaway: 'Kỷ luật "nhập một lần – dùng nhiều nơi đúng quyền": mọi lớp đều lấy dữ liệu từ nguồn gốc duy nhất.',
      bullets: [],
      table: {
        headers: ['Lớp', 'Thành phần', 'Vai trò', 'Nguyên tắc'],
        rows: [
          ['1. Nguồn gốc', 'Hệ thống quản lý thông tin học sinh', 'Lưu dữ liệu định danh gốc', 'Chỉ nhập tại đây, xác thực theo Đề án 06'],
          ['2. Hồ sơ', 'Sổ điểm, học bạ số, hồ sơ điện tử', 'Kế thừa dữ liệu từ lớp 1', 'Không nhập lại thông tin định danh'],
          ['3. Học tập', 'Hệ thống quản lý học tập, kho học liệu', 'Giao bài, thu bài, phản hồi', 'Đồng bộ danh sách lớp từ lớp 1'],
          ['4. Tương tác', 'Cổng thông tin, kênh phụ huynh', 'Thông báo, tra cứu', 'Chỉ hiển thị dữ liệu đúng quyền'],
        ],
      },
      note: 'Các hệ thống cụ thể của trường (SMAS, VnEdu…) chỉ là ví dụ minh họa; không giả định các hệ thống đã kết nối với nhau.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 3',
      title: 'Tiêu chuẩn dữ liệu sạch trên bảng tính và công cụ làm sạch',
      takeaway: 'Bảng gộp ô đẹp để in nhưng làm lỗi mọi hàm lọc và tổng hợp tự động.',
      visual: 'clean-data',
      pedagogy: {
        concept: 'Một dòng tiêu đề duy nhất, không gộp ô, không dòng trống chen giữa | Mỗi cột một kiểu dữ liệu thống nhất.',
        example: 'Công cụ có sẵn: TRIM (xóa khoảng trắng thừa) · Xóa bản trùng · Xác thực dữ liệu (chặn nhập sai định dạng) · Lọc ô trống bắt buộc. | Ví dụ: cột điểm chỉ nhập số 8.5, cột ngày theo định dạng YYYY-MM-DD.',
        theory: 'Tách trang "dữ liệu gốc" và trang "trình bày để in". | Thiết lập xác thực dữ liệu ngay từ đầu để phòng lỗi thay vì sửa sau.',
      },
      bullets: [],
      note: 'Chuyển sang phần thực hành Mục 6 ngay sau slide này.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH MỤC 6 (14:25 – 15:10)',
      title: 'Thực hành làm sạch tệp dữ liệu mẫu',
      takeaway: 'Tệp mẫu chứa lỗi cố ý: sai định dạng ngày, thừa khoảng trắng, trùng số định danh, thiếu ô bắt buộc.',
      bullets: [
        'Bước 1: Dùng TRIM xử lý khoảng trắng thừa ở cột họ tên và địa chỉ',
        'Bước 2: Chuẩn hóa cột ngày sinh về một định dạng thống nhất',
        'Bước 3: Phát hiện và xử lý bản ghi trùng số định danh (ghi chú, không xóa vội)',
        'Bước 4: Lọc ô trống ở các cột bắt buộc, lập danh sách cần bổ sung',
        'Bước 5: Thiết lập xác thực dữ liệu để phòng lỗi lặp lại; lập danh mục hồ sơ điện tử thay thế sổ giấy của cấp học',
      ],
      note: 'Có thể dùng Phòng thực hành L05 (làm sạch dữ liệu tự động) để đối chiếu kết quả.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 4',
      title: 'Trách nhiệm pháp lý của Hiệu trưởng về bảo vệ dữ liệu cá nhân',
      takeaway: 'Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP có hiệu lực từ 01/01/2026; người đứng đầu chịu trách nhiệm tổ chức thực hiện.',
      bullets: [],
      table: {
        headers: ['Nội dung', 'Căn cứ', 'Việc nhà trường cần làm'],
        rows: [
          ['Danh mục dữ liệu cá nhân nhạy cảm', 'Điều 4 NĐ 356/2025', 'Xác định dữ liệu sức khỏe, hoàn cảnh gia đình… để áp dụng mức bảo vệ cao'],
          ['Dữ liệu trẻ em', 'Điều 24 Luật 91/2025', 'Có sự đồng ý của cha mẹ khi xử lý, đăng hình ảnh trẻ'],
          ['Bộ phận, nhân sự bảo vệ dữ liệu', 'Điều 33 Luật 91/2025', 'Chỉ định người phụ trách, ghi trong quy chế'],
          ['Thông báo vi phạm', 'Điều 23 Luật 91/2025', 'Thông báo cơ quan chuyên trách thuộc Bộ Công an chậm nhất 72 giờ khi phát hiện vi phạm có thể gây tổn hại'],
        ],
      },
      note: 'Nhấn mạnh mốc 72 giờ và yêu cầu có quy trình nội bộ để phát hiện, báo cáo sự cố kịp thời.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 5',
      title: 'Bốn kịch bản tấn công mạng thường gặp tại trường học',
      takeaway: 'Không ai miễn nhiễm hoàn toàn; điều quan trọng là có sẵn quy trình xử lý bình tĩnh và không che giấu sự cố.',
      bullets: [],
      table: {
        headers: ['Kịch bản', 'Dấu hiệu', 'Phòng ngừa', 'Khi xảy ra'],
        rows: [
          ['Lừa đảo giả mạo (phishing)', 'Đường dẫn lạ, giọng điệu khẩn cấp, yêu cầu mã OTP', 'Kiểm tra địa chỉ gửi, xác minh qua kênh chính thức', 'Ngắt mạng, đổi mật khẩu trên máy khác, báo quản trị'],
          ['Mã độc tống tiền', 'Tệp bị mã hóa, yêu cầu chuộc', 'Không dùng phần mềm không bản quyền, sao lưu 3-2-1', 'Cách ly máy, khôi phục từ bản sao lưu'],
          ['Chiếm trang mạng xã hội, tài khoản nhắn tin', 'Mất quyền quản trị, đăng nội dung lạ', 'Bật 2FA, ít nhất 2 quản trị viên', 'Báo nền tảng, thông báo phụ huynh qua kênh khác'],
          ['Rò rỉ tệp chia sẻ công khai', 'Tệp danh sách đặt "bất kỳ ai có đường dẫn"', 'Phân quyền tối thiểu, rà soát định kỳ', 'Thu hồi quyền, đánh giá mức ảnh hưởng, thông báo theo luật'],
        ],
      },
      note: 'Cảnh giác thêm thủ đoạn giả giọng nói, hình ảnh để vay tiền hoặc giả mạo thông báo cấp cứu, đóng học phí gửi phụ huynh.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 6',
      title: 'Bốn nguyên tắc vàng bảo mật nhà trường',
      takeaway: 'Bốn biện pháp chi phí thấp ngăn chặn phần lớn rủi ro mất an toàn thông tin.',
      visual: 'lock-2fa',
      pedagogy: {
        concept: '(1) Mật khẩu mạnh và xác thực hai lớp | (2) Đặc quyền tối thiểu: ai cần xem chỉ cấp quyền xem | (3) Sao lưu 3-2-1 | (4) Tách mạng Wi-Fi quản trị và mạng cho học sinh, khách.',
        example: 'Bật 2FA cho thư điện tử công vụ, trang thông tin, học bạ số, kế toán. | Tệp thi đua: giáo viên quyền Xem, tổ trưởng quyền Nhận xét, Phó Hiệu trưởng quyền Chỉnh sửa. | Thu hồi quyền ngay khi nhân sự chuyển công tác.',
        theory: 'Xác thực hai lớp ngăn phần lớn nguy cơ chiếm đoạt tài khoản. | Bảo vệ học sinh trên không gian mạng: phối hợp Nhà trường – Gia đình – Tổng đài 111.',
      },
      bullets: [],
      note: 'Tự rà soát: trường có đang dùng phần mềm không bản quyền, chia sẻ danh sách học sinh công khai, dùng chung mật khẩu không?',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 7',
      title: 'Sao lưu 3-2-1 và kiểm thử phục hồi',
      takeaway: 'Bản sao lưu chỉ có giá trị khi đã được mở thử và phục hồi thành công.',
      visual: 'backup-321',
      pedagogy: {
        concept: '3 bản sao dữ liệu | 2 loại thiết bị lưu trữ khác nhau | 1 bản ở ngoài nhà trường (lưu trữ đám mây có bảo mật).',
        example: 'Dữ liệu khảo thí và kế toán: bản 1 trên máy văn phòng, bản 2 trên ổ cứng rời cất tủ khóa (sao lưu cuối tháng), bản 3 trên đám mây có 2FA.',
        theory: 'Kiểm thử phục hồi mỗi quý. | Ghi rõ người chịu trách nhiệm sao lưu trong Ma trận RACI an toàn thông tin.',
      },
      bullets: [],
      note: 'Phát bảng kiểm 15 tiêu chí an toàn thông tin để học viên dùng khi về trường.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH MỤC 7 (16:15 – 17:00)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Thực hành bật xác thực hai lớp, rà soát quyền chia sẻ và lập Ma trận phân quyền, Dự thảo Quy chế bảo mật.',
      bullets: [
        'Bước 1 (10 phút): Bật xác thực hai lớp cho tài khoản cá nhân; rà soát các tệp đang chia sẻ "bất kỳ ai có đường dẫn"',
        'Bước 2 (20 phút): Lập Ma trận phân quyền truy cập dữ liệu theo chức danh',
        'Bước 3 (15 phút): Soạn dự thảo Quy chế bảo mật (mục đích, phạm vi, phân quyền, sao lưu, xử lý sự cố 72 giờ)',
      ],
      levels: {
        MN: 'Làm sạch danh sách trẻ (mã định danh, dị ứng thực phẩm, lịch tiêm chủng, số điện thoại phụ huynh) | Ma trận phân quyền BGH – y tế – kế toán – GVMN | Quy định bảo vệ hình ảnh trẻ khi đăng tải (có sự đồng ý của cha mẹ)',
        TH: 'Chuẩn hóa dữ liệu học sinh đồng bộ Đề án 06 | Danh mục hồ sơ điện tử thay sổ giấy | Quy định bảo mật danh sách số điện thoại phụ huynh, phòng lừa đảo giả mạo',
        THCS: 'Xử lý lỗi đồng bộ chuyển đi/chuyển đến và khóa học bạ số | Quy chế bảo mật dữ liệu | Kịch bản phối hợp GVCN – tư vấn tâm lý – gia đình phòng chống bắt nạt trực tuyến',
        THPT: 'Chuẩn hóa dữ liệu định danh học sinh lớp 12 phục vụ thi tốt nghiệp và xét tuyển | Ma trận đặc quyền tối thiểu trên các hệ thống | Phương án sao lưu 3-2-1 dữ liệu khảo thí và kế toán',
      },
      note: 'Có thể dùng Phòng thực hành L06 (kiểm tra dữ liệu nhạy cảm) và Sổ tay RACI (ma trận An toàn thông tin THPT) để tham khảo.',
    },
    {
      kicker: 'BUỔI 4 · TIÊU CHÍ SẢN PHẨM P4',
      title: 'Tiêu chí đánh giá Sản phẩm P4',
      takeaway: 'Tiêu chí "an toàn dữ liệu, không rò rỉ thông tin cá nhân" chiếm 30% điểm của mỗi sản phẩm quá trình.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Dữ liệu chuẩn hóa', 'Còn gộp ô, trùng, sai định dạng', 'Đạt Đúng – Đủ – Sạch', 'Có xác thực dữ liệu phòng lỗi lặp lại'],
          ['Ma trận phân quyền', 'Quyền chỉnh sửa rộng', 'Đặc quyền tối thiểu theo chức danh', 'Có quy trình thu hồi quyền khi chuyển công tác'],
          ['Quy chế bảo mật', 'Thiếu căn cứ', 'Đúng Luật 91/2025, NĐ 356/2025', 'Có quy trình xử lý sự cố 72 giờ và người phụ trách'],
          ['An toàn thực hành', 'Dùng dữ liệu thật', 'Dữ liệu mẫu hoặc đã ẩn danh', 'Đã bật 2FA, rà soát quyền chia sẻ'],
        ],
      },
      note: 'P4 tính vào 40% điểm quá trình.',
    },
    {
      kicker: 'BUỔI 4 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Ngày 3: Trí tuệ nhân tạo – chỉ khai thác an toàn khi dữ liệu đã chuẩn hóa và được bảo vệ.',
      bullets: [
        'Dữ liệu Đúng – Đủ – Sạch – Sống, nhập một lần tại nguồn gốc',
        'Hiệu trưởng chịu trách nhiệm bảo vệ dữ liệu; báo cáo sự cố trong 72 giờ',
        'Bật xác thực hai lớp, đặc quyền tối thiểu, sao lưu 3-2-1 ngay tuần này',
      ],
      note: 'Nhắc chuẩn bị cho Buổi 5: tải sẵn 5 văn bản pháp quy của cấp học (định dạng PDF).',
    },
  ],
};
