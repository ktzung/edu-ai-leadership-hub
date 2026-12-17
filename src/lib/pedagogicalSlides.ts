import type { TrainerSlide } from './sessionKits';

/**
 * Bộ Web Slide trực quan + diễn giải chi tiết có gạch đầu dòng (Visual + Structured Detail)
 * Mỗi ô Khái niệm / Ví dụ / Ý nghĩa gồm 2–3 gạch đầu dòng rõ ràng (ngăn cách bằng " | ").
 */
export const PEDAGOGICAL_SLIDES: Record<string, TrainerSlide[]> = {
  // =========================================================================
  // BUỔI 1 (NGÀY 1 - SÁNG)
  // =========================================================================
  b1: [
    {
      kicker: 'NGÀY 1 · BUỔI 1 · MỞ ĐẦU',
      title: 'Năng lực số, Dữ liệu nhà trường & Kết nối gia đình',
      takeaway: 'Bắt đầu từ những việc quen thuộc nhất tại trường — nhìn sơ đồ hiểu ngay, tự áp dụng được ngay.',
      bullets: [
        'Phân biệt rõ 3 nấc Chuyển đổi số, 2 khung Năng lực số và cách dùng dữ liệu sẵn có',
        'Đọc báo cáo công bằng (Mẫu số & Dữ liệu thiếu) và bảo vệ học sinh theo Luật 91/2025',
        'Sản phẩm P1: Phiếu tự đánh giá CĐS có minh chứng + Quy hoạch kênh kết nối phụ huynh',
      ],
      note: 'Trấn an học viên: Không dạy kỹ thuật phức tạp; mọi khái niệm đều gắn ví dụ thực tế của nhà trường.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 1',
      title: 'Ba nấc: Số hóa thông tin → Số hóa quy trình → Chuyển đổi số',
      takeaway: 'Chuyển đổi số thật sự phải giúp bỏ sổ giấy trùng và giảm việc lặp lại cho giáo viên.',
      visual: 'stages-3',
      pedagogy: {
        concept: 'Số hóa thông tin: Chụp ảnh, quét sổ giấy đưa lên máy — cách làm cũ chưa đổi. | Số hóa quy trình: Nhập trực tiếp trên phần mềm để máy tự cộng thay vì cộng tay. | Chuyển đổi số: Dùng chung 1 nguồn dữ liệu, bỏ hẳn sổ giấy trùng để quản trị nhẹ hơn.',
        example: 'Nấc 1: Chụp sổ điểm danh giấy gửi lên nhóm Zalo báo cáo. | Nấc 2: Điểm danh trên phần mềm, cuối tháng máy tự tổng hợp buổi nghỉ. | Nấc 3: Phần mềm tự báo HS nghỉ 3 buổi liền để GVCN kịp gọi phụ huynh hỗ trợ.',
        theory: 'Công nghệ chỉ có ý nghĩa khi giảm tải thật sự cho giáo viên và hỗ trợ học sinh kịp thời. | Nếu áp dụng phần mềm mà vẫn bắt nộp thêm sổ giấy y hệt thì chưa phải chuyển đổi số. | Bắt đầu bằng việc chọn 1 sổ giấy trùng dễ bỏ nhất để làm trước.',
      },
      bullets: [],
      note: 'Hỏi lớp: Ở trường thầy cô, công việc nào hiện đang phải làm song song cả sổ giấy và phần mềm?',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 2',
      title: 'Hai khung Năng lực số: TT 18/2026 & TT 02/2025',
      takeaway: 'Hai văn bản quy định cho hai đối tượng khác nhau — cần nhớ rõ để không trích dẫn nhầm.',
      visual: 'two-frameworks',
      pedagogy: {
        concept: 'Khung năng lực số giống như "bản đồ kỹ năng cần biết" để làm việc và dạy học an toàn trên môi trường số. | TT 18/2026/TT-BGDĐT dành cho Giáo viên & CBQL (6 miền, 20 năng lực, 3 mức). | TT 02/2025/TT-BGDĐT dành cho Người học / Học sinh (6 miền, 4 trình độ, 8 bậc).',
        example: 'Cô Lan (GV Tiểu học) tự soi theo TT 18/2026 thấy mình yếu phần bảo mật tệp → đăng ký học đúng chuyên đề an toàn dữ liệu. | Học sinh lớp 5 học kỹ năng tìm kiếm thông tin an toàn và bảo vệ mật khẩu theo TT 02/2025.',
        theory: 'Mục đích là giúp giáo viên tự biết mình cần bồi dưỡng kỹ năng nào, nhà trường tập huấn đúng nhu cầu. | Tuyệt đối không dùng khung năng lực số để xếp hạng, chê bai hay gán nhãn theo độ tuổi. | Lưu ý: TT 18/2026 không quy định tỷ lệ cứng phân nhóm đội ngũ.',
      },
      bullets: [],
      note: 'Nhắc điểm dễ nhầm: TT 18/2026 của Thầy/Cô; TT 02/2025 của Học sinh.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 3',
      title: 'Tự đánh giá Chuyển đổi số & Minh chứng là gì?',
      takeaway: 'Tự soi gương bằng bằng chứng cụ thể (QĐ 1904 cho Mầm non · QĐ 4725 cho Phổ thông).',
      visual: 'self-assess',
      pedagogy: {
        concept: 'Tự đánh giá gồm 3 mức: Mức 1 (chưa đáp ứng), Mức 2 (đáp ứng cơ bản), Mức 3 (đáp ứng tốt). | "Minh chứng" là bằng chứng thật chứng minh trường đã làm, không phải lời nhận xét chung chung. | Mầm non dùng QĐ 1904/QĐ-BGDĐT; Tiểu học, THCS, THPT dùng QĐ 4725/QĐ-BGDĐT.',
        example: 'Tiêu chí "Kho học liệu số dùng chung": Ghi "Trường làm tốt" → KHÔNG đạt minh chứng. | Minh chứng ĐẠT: Ảnh chụp thư mục Drive phân theo khối/môn + danh sách 25 giáo án đã chia sẻ + đường link kiểm tra được.',
        theory: 'Không chạy theo thành tích để tự chấm mức cao khi chưa có minh chứng. | Tự đánh giá đúng hiện trạng giúp Ban Giám hiệu chọn đúng 3 việc yếu nhất để ưu tiên cải thiện trong năm học. | Mỗi minh chứng nên lưu gọn vào 1 thư mục chung theo từng tiêu chí.',
      },
      bullets: [],
      note: 'Học viên sẽ thực hành tự đánh giá ngay trên Lab L01 theo đúng cấp học của trường mình.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 4',
      title: 'Dữ liệu lớn (Big Data) trong nhà trường là gì?',
      takeaway: 'Đừng ngại từ "Big Data" — ở trường học, đó là việc kết nối các con số sẵn có để hỗ trợ học sinh sớm.',
      visual: 'bigdata-funnel',
      pedagogy: {
        concept: 'Dữ liệu là các con số, ghi chép hằng ngày (sĩ số, buổi nghỉ, điểm kiểm tra, cân đo sức khỏe). | Big Data trong nhà trường là gom dữ liệu nhiều lớp, nhiều kỳ vào 1 nơi để nhìn ra xu hướng chung. | Không cần phần mềm đắt tiền mới là dùng dữ liệu.',
        example: 'Trước đây: Cuối học kỳ mới cộng sổ thấy em A học yếu → quá muộn để kèm. | Dùng dữ liệu kết nối: Giữa kỳ thấy em A nghỉ 4 buổi + điểm Toán tụt 2 điểm → GVCN kịp gặp gia đình tìm nguyên nhân và hỗ trợ ngay.',
        theory: 'Quản trị bằng dữ liệu giúp nhà trường ra quyết định dựa trên bằng chứng thực tế thay vì đoán cảm tính. | Giúp tổ chuyên môn biết lớp nào, chuyên đề nào nhiều học sinh còn yếu để bồi dưỡng trúng đích.',
      },
      bullets: [],
      note: 'Giải tỏa tâm lý cho giáo viên: bảng điểm, chuyên cần và sức khỏe học sinh hằng ngày chính là tài sản dữ liệu quý nhất.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 5',
      title: 'Mẫu số & Dữ liệu thiếu: Cách đọc con số công bằng',
      takeaway: 'Tỷ lệ % không có mẫu số là con số mơ hồ; người chưa nộp KHÔNG PHẢI làm được 0 việc.',
      visual: 'missing-vs-zero',
      pedagogy: {
        concept: 'Mẫu số là tổng số dùng để chia khi tính tỷ lệ % (ví dụ: 31/36 có mẫu số là 36). | Dữ liệu thiếu là ô chưa có thông tin (chưa nộp, chưa đo) — hoàn toàn khác với giá trị 0 đã biết. | Quy dữ liệu thiếu về 0 sẽ kéo tụt tỷ lệ chung một cách sai lệch.',
        example: 'Trường có 5 tổ. 4 tổ nộp báo cáo (hoàn thành 31/36 việc), tổ 5 chưa nộp. | Ghi SAI: "Tổ 5 hoàn thành 0%". | Ghi ĐÚNG: "Tỷ lệ nộp 4/5 tổ (80%); Hoàn thành của 4 tổ đã nộp: 31/36 (86,1%); Tổ 5: Chưa nộp".',
        theory: 'Mọi con số % trong báo cáo, bảng tính hay Dashboard đều phải ghi kèm mẫu số (tử số/mẫu số). | Tách riêng mục "Chưa nộp / Dữ liệu thiếu" giúp báo cáo trung thực và đánh giá công bằng cho giáo viên.',
      },
      bullets: [],
      note: 'Đây là quy tắc bắt buộc xuyên suốt toàn khóa học (Lab L04, Lab L11 và Đề án).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 6',
      title: 'Quy hoạch Kênh kết nối Gia đình – Nhà trường',
      takeaway: 'Tách riêng kênh Thông báo 1 chiều và kênh Trao đổi 2 chiều để tin quan trọng không bị trôi.',
      visual: 'family-channels',
      pedagogy: {
        concept: 'Quy hoạch kênh là thống nhất rõ 4 yếu tố: Dùng kênh nào · Ai được gửi · Nội dung gì · Khung giờ nào. | Kênh 1 chiều chỉ dành cho nhà trường/GVCN đăng thông báo chính thức. | Kênh 2 chiều dành cho phụ huynh trao đổi riêng về từng học sinh.',
        example: 'Trước đây: 1 nhóm Zalo lớp vừa báo lịch thi, vừa hỏi đóng tiền, vừa chúc mừng → tin lịch thi bị trôi mất. | Sau quy hoạch: Nhóm thông báo (chỉ GVCN gửi) báo lịch học/thực đơn; thắc mắc riêng nhắn 1-1 từ 07:00–20:00.',
        theory: 'Giúp 100% phụ huynh nhận đúng thông tin chính thức, tránh hiểu lầm. | Giảm căng thẳng và bảo vệ thời gian nghỉ ngơi buổi tối cho giáo viên. | Luôn có kênh dự phòng (gọi điện/SMS) cho phụ huynh không dùng điện thoại thông minh.',
      },
      bullets: [],
      note: 'Nhắc thêm: Không nhắn tin nhắc đóng tiền hay phê bình từng học sinh công khai trên nhóm chung của lớp.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 7',
      title: 'Bảo vệ dữ liệu học sinh theo Luật 91/2025/QH15',
      takeaway: 'Từ 01/01/2026 áp dụng Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (thay Nghị định 13/2023).',
      visual: 'privacy-shield',
      pedagogy: {
        concept: 'Dữ liệu cá nhân là mọi thông tin giúp nhận ra 1 con người cụ thể: Họ tên, ngày sinh, SĐT, CCCD, ảnh/giọng nói trẻ, sức khỏe, bảng điểm gắn tên. | Khử nhận dạng (ẩn danh) là xóa sạch các thông tin đó trước khi phân tích chung.',
        example: 'CẤM LÀM: Chụp bảng điểm cả lớp có họ tên + SĐT gửi nhóm chung, hoặc dán danh sách lớp thật vào ChatGPT nhờ nhận xét. | LÀM ĐÚNG: Gửi kết quả riêng từng em cho phụ huynh em đó; khi cần AI phân tích chung thì xóa hết tên và SĐT.',
        theory: 'Bảo vệ dữ liệu học sinh vừa là tuân thủ pháp luật (Luật 91/2025 & NĐ 356/2025), vừa là đạo đức nghề giáo. | Lưu ý: Chỉ đổi tên thành mã "HS01" vẫn chưa an toàn nếu còn giữ ngày sinh và tên lớp đi kèm.',
      },
      bullets: [],
      note: 'Mọi bài thực hành trong khóa học đều dùng dữ liệu mẫu ẩn danh (Trường Minh Họa, mã HS_DEMO).',
    },
    {
      kicker: 'BUỔI 1 · THỰC HÀNH P1',
      title: 'Thực hành Sản phẩm P1 (Lab L01 & 5 mức độ AI)',
      takeaway: 'Mỗi học viên hoàn thành 2 đầu việc gọn nhẹ ngay trong buổi sáng.',
      bullets: [
        'Lab L01: Chọn đúng cấp học (MN dùng QĐ 1904; TH/THCS/THPT dùng QĐ 4725), tự đánh giá có minh chứng và chốt 3 ưu tiên.',
        'Thực hành AI Buổi 1: Nhập tên trường và cấp học của bạn vào ô tham số để tạo bảng Quy hoạch kênh phụ huynh.',
        '3 quy tắc nhớ ngay: (1) CĐS phải giảm việc trùng · (2) Báo cáo luôn có mẫu số · (3) Không đưa thông tin định danh HS lên nhóm chung/AI.',
      ],
      note: 'Hướng dẫn học viên mở trang Buổi 1 -> Lab L01 và mục Thực hành 5 mức độ AI.',
    },
  ],

  // =========================================================================
  // BUỔI 2 (NGÀY 1 - CHIỀU)
  // =========================================================================
  b2: [
    {
      kicker: 'NGÀY 1 · BUỔI 2 · MỞ ĐẦU',
      title: 'Quản trị hiện đại, Dẫn dắt thay đổi, RACI & Văn hóa số',
      takeaway: 'Đổi mới thành công khi gỡ đúng vướng mắc của giáo viên, phân vai rõ 1 chữ A và có thỏa thuận chung.',
      bullets: [
        'Gọi đúng 4 rào cản gốc — tuyệt đối không đổ lỗi cho tuổi tác của giáo viên',
        'Hiểu rõ & tách độc lập: ADKAR (cá nhân) · Kotter (toàn trường) · Văn hóa số',
        'Sản phẩm P2: Ma trận RACI cho quy trình bất kỳ (không chỉ bán trú) + Bộ Quy tắc Văn hóa số',
      ],
      note: 'Buổi 2 tập trung hoàn toàn vào con người và cách phối hợp rõ ràng trong nhà trường.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 1',
      title: 'Bốn nhóm rào cản khi thay đổi cách làm tại trường',
      takeaway: 'Trước khi trách giáo viên "ngại đổi mới", hãy xem quy trình có đang bắt họ làm gấp đôi không.',
      visual: 'barriers-4',
      pedagogy: {
        concept: '4 nhóm rào cản gốc: (1) Nhận thức: chưa thấy ích lợi; (2) Làm trùng giấy: vừa sổ giấy vừa phần mềm; (3) Chênh lệch kỹ năng: sợ bấm nhầm mất dữ liệu; (4) Hạ tầng rời rạc: phải nhập lại nhiều nơi.',
        example: 'Cô H (52 tuổi) phản đối sổ điểm điện tử. Tìm hiểu kỹ mới thấy: nhập phần mềm xong tổ vẫn bắt nộp file Excel và in giấy ký → mất gấp đôi thời gian. | Gốc rễ là "Làm trùng giấy", KHÔNG phải do tuổi tác.',
        theory: 'Gỡ rào cản số 2 (bỏ sổ giấy trùng) là cách tạo đồng thuận nhanh nhất. | Ban Giám hiệu lắng nghe nguyên nhân gốc thay vì ban hành mệnh lệnh hành chính áp đặt.',
      },
      bullets: [],
      note: 'Hỏi lớp: Rào cản nào đang lớn nhất ở trường thầy cô? Nhắc tuyệt đối không gán nhãn theo tuổi.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 2',
      title: 'Mô hình ADKAR là gì? (Dùng ĐỘC LẬP cho từng cá nhân)',
      takeaway: 'Là cầu thang 5 bậc giúp tìm đúng khâu 1 giáo viên đang vướng để hỗ trợ trúng đích.',
      visual: 'adkar-stairs',
      pedagogy: {
        concept: 'ADKAR ghép 5 bước thay đổi của 1 cá nhân theo thứ tự: A (Awareness – Hiểu vì sao đổi) → D (Desire – Thấy có lợi nên muốn làm) → K (Knowledge – Biết cách bấm) → A (Ability – Tự làm được) → R (Reinforcement – Giữ nếp).',
        example: 'Thầy B đã hiểu lợi ích học bạ số (qua A) và muốn bỏ sổ giấy (qua D), nhưng chưa biết chỗ bấm ký số → đang vướng ở bậc K (Kiến thức). | Cách hỗ trợ đúng: gửi video 2 phút chỉ đúng nút bấm, không cần thuyết phục thêm.',
        theory: 'Phải hỗ trợ ĐÚNG bậc giáo viên đang nghẽn — nếu chưa qua D (chưa thấy lợi) mà ép đi học K (kỹ năng) thì học xong vẫn không dùng. | Dùng ADKAR độc lập để kèm 1-1 cho từng cá nhân mà không cần lập kế hoạch dài.',
      },
      bullets: [],
      note: 'Cách dùng nhanh: Hỏi 5 câu từ A đến R; dừng lại ở bậc đầu tiên giáo viên thấy vướng và gỡ đúng bậc đó trong 7 ngày.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 3',
      title: 'Mô hình 8 bước Kotter (Dùng ĐỘC LẬP cho toàn trường)',
      takeaway: 'Là bản đồ 3 chặng đường giúp Hiệu trưởng triển khai chủ trương mới đồng bộ trên toàn trường.',
      visual: 'kotter-3',
      pedagogy: {
        concept: '8 bước Kotter gom gọn thành 3 chặng dễ nhớ: GĐ 1 Tạo tâm thế (nêu cấp bách, lập nhóm nòng cốt, chốt mục tiêu) → GĐ 2 Tạo đà (truyền thông, tháo rào cản, tạo thắng lợi nhanh 30 ngày) → GĐ 3 Giữ nếp (nhân rộng, đưa vào quy chế).',
        example: 'Triển khai Học bạ số toàn trường: (GĐ 1) Chọn 5 GV làm nhóm nòng cốt. (GĐ 2) Thí điểm 1 khối trong 30 ngày và bỏ ngay bản in nháp để cả trường thấy nhẹ việc. (GĐ 3) Nhân ra toàn trường và ghi vào quy chế nội bộ.',
        theory: 'Bước quan trọng nhất là Thắng lợi nhanh 30 ngày (Quick Win): chọn 1 việc nhỏ, làm xong có con số giảm tải thật để tạo niềm tin. | Tránh đặt mục tiêu quá lớn ngay từ đầu rồi bỏ dở giữa chừng.',
      },
      bullets: [],
      note: 'Giáo viên chỉ cần nhớ 3 giai đoạn và thắng lợi nhanh 30 ngày, không cần học thuộc 8 bước tiếng Anh.',
    },
    {
      kicker: 'BUỔI 2 · TÁCH ĐỘC LẬP',
      title: 'ADKAR và Kotter có nhất quyết phải đi kèm nhau không?',
      takeaway: 'KHÔNG bắt buộc! Đây là 2 công cụ hoàn toàn độc lập — chọn đúng công cụ theo quy mô bài toán.',
      visual: 'adkar-vs-kotter',
      pedagogy: {
        concept: 'ADKAR tập trung vào TỪNG CÁ NHÂN (gỡ vướng tâm lý/thao tác cho 1–3 người). | Kotter tập trung vào TOÀN TỔ CHỨC (dẫn dắt cả trường chuyển sang quy trình mới). | Không có quy định nào bắt buộc phải dùng cả hai cùng lúc.',
        example: 'Chỉ cần kèm 2 cô giáo ngại nhập điểm điện tử → CHỈ dùng ADKAR (độc lập). | Triển khai eOffice hoặc Kho học liệu chung toàn trường → CHỈ dùng Kotter (độc lập). | Chạy Đề án CĐS lớn cả năm học → mới kết hợp cả hai.',
        theory: 'Tách độc lập giúp cán bộ quản lý không bị rối và không tốn công làm kế hoạch cồng kềnh cho những việc nhỏ. | Nguyên tắc chọn nhanh: Việc của người → ADKAR; Việc của trường → Kotter.',
      },
      bullets: [],
      note: 'Nhấn mạnh trực tiếp để giải đáp băn khoăn của học viên: hoàn toàn tách rời được ADKAR và Kotter.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 4',
      title: 'Ma trận RACI là gì? (Áp dụng cho MỌI quy trình)',
      takeaway: 'Bảng phân công minh bạch để hết cảnh đùn đẩy hay bỏ sót việc: MỖI VIỆC CHỈ ĐÚNG 1 CHỮ A.',
      visual: 'raci-grid',
      pedagogy: {
        concept: 'Hàng = Các bước đầu việc · Cột = Các chức danh (không ghi tên riêng). | R (Responsible): Người trực tiếp làm (có thể nhiều người). | A (Accountable): Người chịu trách nhiệm cuối & ký duyệt (DUY NHẤT 1 người/hàng). | C (Consulted): Hỏi ý kiến trước · I (Informed): Báo kết quả sau.',
        example: 'Đầu việc "Ký số Học bạ cuối năm": Giáo viên nhập điểm (R) · Tổ trưởng rà soát góp ý (C) · Hiệu trưởng ký ban hành (A) · Phụ huynh nhận kết quả (I). | Lỗi thường gặp: Ghi cả HT và PHT cùng là A → dễ đùn đẩy.',
        theory: '3 quy tắc vàng kiểm tra RACI: (1) Mỗi hàng đúng 1 chữ A; (2) Mỗi hàng ít nhất 1 chữ R; (3) Chữ A phải thuộc người có thẩm quyền ký duyệt. | Dùng khung 4 bước để lập RACI cho MỌI quy trình, không bị bó hẹp ở bán trú.',
      },
      bullets: [],
      note: 'Giải thích rõ khung 4 bước: Chọn quy trình bất kỳ → Liệt kê 5 bước theo trình tự → Liệt kê 5 chức danh → Điền RACI và kiểm 3 quy tắc vàng.',
    },
    {
      kicker: 'BUỔI 2 · KHUNG TỔNG QUÁT RACI',
      title: 'Khung RACI áp dụng nhanh cho nhiều quy trình khác nhau',
      takeaway: 'Không làm bán trú thì làm Học bạ số, Coi thi, Tuyển sinh, Thiết bị... đều dùng chung 1 khung 5 bước này.',
      bullets: [
        'Khung 5 bước chuẩn cho mọi quy trình: (1) Chuẩn bị → (2) Thực hiện → (3) Rà soát → (4) Phê duyệt → (5) Lưu trữ / Công bố.',
      ],
      table: {
        headers: ['Quy trình tự chọn', '5 bước theo trình tự thời gian', 'Gợi ý phân vai RACI chuẩn'],
        rows: [
          ['Học bạ số', 'Khởi tạo → Nhập nhận xét/điểm → Rà soát → Ký số → Lưu CSDL', 'GV (R), TTCM (C), HT/PHT (A), PH (I)'],
          ['Kiểm tra & Coi thi', 'Lập ma trận & ra đề → Phân phòng → Coi thi → Chấm/Nhập → Công bố', 'GV (R), TTCM (C), PHT (A), HT (I)'],
          ['Tuyển sinh đầu cấp', 'Thông báo → Nhận hồ sơ → Đối chiếu → Xét duyệt → Xếp lớp', 'Tổ TS/VT (R), PHT (C), HT (A), PH (I)'],
          ['Quản lý thiết bị', 'Kiểm kê → Đề xuất mua → Nhập kho → Mượn/trả → Thanh lý', 'Thiết bị/KT (R), TTCM (C), HT (A), GV (I)'],
        ],
      },
      note: 'Mở Lab L02 giới thiệu hộp chọn "Khung quy trình tổng quát" (có sẵn 4 quy trình trên và khung trống tự gõ).',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 5',
      title: 'Quy tắc Văn hóa số là gì? (Khung 5 thành phần độc lập)',
      takeaway: 'Là bản thỏa thuận chung giúp thầy cô giảm căng thẳng tin nhắn ngoài giờ — KHÔNG phải nội quy xử phạt.',
      visual: 'culture-5',
      pedagogy: {
        concept: 'Quy tắc Văn hóa số là 5–7 thỏa thuận ngắn gọn do tập thể trường thống nhất về giao tiếp, chia sẻ tài liệu và bảo mật trên mạng. | Dùng hoàn toàn độc lập với ADKAR và Kotter. | Đủ 5 thành phần: Kênh + Giờ + Việc làm + Khẩn cấp + Người duy trì.',
        example: 'Viết SAI (khẩu hiệu): "Mọi người nhắn tin văn minh, hạn chế làm phiền nhau". | Viết ĐÚNG (đủ 5 mảnh): "Tin công việc gửi [nhóm Công vụ] từ [07:00–20:00]; tài liệu kèm [link Drive chung]; [việc khẩn gọi điện] trực ban; [PHT] nhắc cuối tuần."',
        theory: 'Quy tắc tốt phải đo được ("đã làm hay chưa") thay vì khẩu hiệu mơ hồ. | Cần lấy ý kiến đại diện các tổ chuyên môn trước khi áp dụng thử 30 ngày để tạo đồng thuận tự nguyện.',
      },
      bullets: [],
      note: 'Mời 1–2 học viên đọc thử 1 điều quy tắc viết theo công thức 5 thành phần cho nhóm Zalo trường mình.',
    },
    {
      kicker: 'BUỔI 2 · THỰC HÀNH P2',
      title: 'Thực hành Sản phẩm P2 (Lab L02 & 5 mức độ AI)',
      takeaway: 'Tự chọn đúng bài toán của trường mình — hoàn thiện RACI và Quy tắc Văn hóa số.',
      bullets: [
        'Lab L02: Chọn "Khung quy trình tổng quát" (Học bạ số, Coi thi, Tuyển sinh, Thiết bị hoặc khung trống tự nhập) để lập RACI đúng 1 chữ A.',
        'Thực hành AI Buổi 2: Chọn làm độc lập Mức 1 (RACI bất kỳ), Mức 2 (ADKAR độc lập), Mức 3 (Kotter độc lập), hoặc Mức 5 (Văn hóa số).',
        'Ghi nhớ TT 18/2026: Không phân nhóm theo tuổi, không dùng tỷ lệ cứng 15-20% / 60-70% / 10-15%; bồi dưỡng 15 phút/tuần ngay tại tổ.',
      ],
      note: 'Hướng dẫn học viên xuất CSV từ Lab L02 làm minh chứng Sản phẩm P2.',
    },
  ],

  // =========================================================================
  // BUỔI 3 (NGÀY 2 - SÁNG)
  // =========================================================================
  b3: [
    {
      kicker: 'NGÀY 2 · BUỔI 3 · MỞ ĐẦU',
      title: 'Điều hành số tinh gọn: Kanban, SOP, KPI & Báo cáo 1 lần',
      takeaway: 'Cắt bỏ các bước chép tay, nhập lại nhiều lần — hướng tới nguyên tắc "Nhập 1 lần, Dùng nhiều nơi".',
      bullets: [
        'Hiểu dễ dàng bằng sơ đồ: Bảng Kanban 3 cột, Quy trình chuẩn SOP 1 trang, KPI thực chất',
        'Nắm căn cứ bỏ sổ giấy trùng & dùng chữ ký số theo Điều 21 Thông tư 15/2026',
        'Sản phẩm P3: Bảng Kanban tuần + Mẫu báo cáo 1 lần + 1 SOP ngắn + KPI trước/sau',
      ],
      note: 'Mở đầu Ngày 2: giải thích Kanban, SOP, KPI bằng ví dụ gần gũi nhất ở trường.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 1',
      title: 'Bảng Kanban 3 cột là gì?',
      takeaway: 'Là tấm bảng trực quan chia 3 cột (Cần làm – Đang làm – Đã xong) giúp nhìn 1 giây biết việc nào đang tắc.',
      visual: 'kanban-3',
      pedagogy: {
        concept: 'Kanban (tiếng Nhật là "tấm bảng trực quan") chia mỗi công việc thành 1 thẻ nhỏ gồm: Tên việc, Người phụ trách, Hạn chót. | Thẻ di chuyển từ trái sang phải qua 3 cột: Cần làm → Đang làm → Đã xong.',
        example: 'Bảng công tác tuần của Ban Giám hiệu có 8 thẻ việc. | Nhìn cột "Đang làm" thấy thẻ "Duyệt đề giữa kỳ" quá hạn 2 ngày → PHT đôn đốc đúng 1 việc đó thay vì hỏi dồn cả 8 việc.',
        theory: 'Chấm dứt tình trạng giao việc miệng rồi quên. | Giúp nhìn rõ ai đang ôm quá nhiều việc cùng lúc ở cột "Đang làm" để điều phối lại cho công bằng. | Làm được trên Trello, Google Sheets hoặc ngay trên Lab L03.',
      },
      bullets: [],
      note: 'Học viên sẽ kéo-thả trực tiếp bảng Kanban tuần trên Lab L03.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 2',
      title: 'Quy trình chuẩn (SOP) 1 trang là gì?',
      takeaway: 'SOP giống như "công thức nấu ăn từng bước" để khi ai nghỉ phép, người thay thế vẫn làm đúng chuẩn.',
      visual: 'sop-flow',
      pedagogy: {
        concept: 'SOP (Quy trình thao tác chuẩn) là bản hướng dẫn ngắn gọn trong 1 trang A4 cho một công việc lặp lại. | Luôn có 4 thông tin: Thứ tự từng bước → Ai làm/ai duyệt → Hạn chót → Xử lý khi có sự cố.',
        example: 'SOP báo cáo tuần 4 bước: (1) Thứ 5 16h Tổ trưởng điền 1 Form → (2) Thứ 6 8h bảng tự cộng tổng → (3) Thứ 6 10h PHT kiểm tra tổ thiếu & trình HT → (4) Lưu thư mục Drive chung.',
        theory: 'Giúp công việc vận hành ổn định, không bị tắc khi văn thư hay tổ trưởng đi công tác/nghỉ ốm. | Mỗi trường chỉ cần viết SOP 1 trang cho 3–5 công việc lặp đi lặp lại nhiều nhất.',
      },
      bullets: [],
      note: 'Nhắc thêm: Không viết SOP dài hàng chục trang không ai đọc; gói gọn 1 trang A4 có đánh số bước.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 3',
      title: 'Chỉ số KPI thực chất vs KPI hình thức',
      takeaway: 'KPI tốt đo "công việc nhẹ đi bao nhiêu phút", tuyệt đối không đo "ai đăng nhập nhiều lần hơn".',
      visual: 'kpi-compare',
      pedagogy: {
        concept: 'KPI (Chỉ số đo kết quả chính) là con số cụ thể để kiểm chứng việc đổi mới có mang lại hiệu quả thật không. | Một KPI chuẩn luôn có: Con số TRƯỚC khi đổi → Con số MỤC TIÊU sau khi đổi.',
        example: 'KPI SAI (hình thức): "100% GV đăng nhập phần mềm mỗi ngày" (dễ bấm cho có). | KPI ĐÚNG (thực chất): "Thời gian PHT tổng hợp báo cáo tuần giảm từ 120 phút xuống 20 phút; 5/5 tổ nộp đúng hạn".',
        theory: 'Đo kết quả giảm tải thật giúp giáo viên thấy rõ ích lợi và tự giác đồng hành. | Kết hợp Điều 21 TT 15/2026: Hồ sơ quản lý dùng dạng điện tử là chủ yếu, đã ký số thì không in lưu giấy trùng.',
      },
      bullets: [],
      note: 'Hỏi lớp: Ở trường thầy cô có chỉ tiêu nào đang mang tính hình thức cần điều chỉnh không?',
    },
    {
      kicker: 'BUỔI 3 · THỰC HÀNH P3',
      title: 'Thực hành Sản phẩm P3 (Lab L03 & L04)',
      takeaway: 'Chấm dứt cảnh copy-paste báo cáo tuần từ tin nhắn Zalo.',
      bullets: [
        'Lab L03: Tạo Bảng Kanban 3 cột cho công tác tuần của trường bạn và phát hiện điểm tắc.',
        'Lab L04: Thực hành Báo cáo tuần tự cộng tổng, tự báo lỗi nhập lớn hơn kế hoạch và tách riêng tổ chưa nộp.',
        '3 quy tắc nhớ ngay: (1) Kanban nhìn rõ việc tắc · (2) SOP 1 trang gọn rõ · (3) KPI đo giảm tải thật.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L03, L04 và xuất CSV làm minh chứng P3.',
    },
  ],

  // =========================================================================
  // BUỔI 4 (NGÀY 2 - CHIỀU)
  // =========================================================================
  b4: [
    {
      kicker: 'NGÀY 2 · BUỔI 4 · MỞ ĐẦU',
      title: 'Dữ liệu sạch, Phân quyền & An toàn thông tin nhà trường',
      takeaway: 'Dữ liệu sạch giúp máy tính làm thay việc cộng trừ; bảo mật tốt bảo vệ cả học sinh và uy tín trường.',
      bullets: [
        'Nhận diện & sửa 4 lỗi làm hỏng bảng tính Excel / Google Sheets',
        'Nắm chắc: Phân quyền tối thiểu · Ẩn danh (Luật 91/2025) · Xác thực 2 lớp (2FA) · Sao lưu 3-2-1',
        'Sản phẩm P4: Tệp dữ liệu sạch + Ma trận phân quyền + Kế hoạch ứng phó sự cố',
      ],
      note: 'Buổi 4 trang bị kỹ năng bảo vệ trực tiếp tài khoản và hồ sơ số của trường.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 1',
      title: 'Dữ liệu sạch (Bảng tính chuẩn) là gì?',
      takeaway: 'Bảng gộp nhiều ô (Merge cells) nhìn đẹp để in nhưng máy tính KHÔNG lọc và KHÔNG cộng được.',
      visual: 'clean-data',
      pedagogy: {
        concept: 'Dữ liệu sạch là bảng tính chỉ có 1 dòng tiêu đề duy nhất, KHÔNG gộp ô. | Mỗi cột chỉ chứa đúng 1 loại dữ liệu thống nhất (cột Điểm chỉ có số, cột Ngày thống nhất 1 kiểu).',
        example: 'Bảng BẨN: Gộp 3 ô tiêu đề; cột điểm gõ "8,5 điểm" lẫn chữ; ngày sinh gõ 5/3/15 lẫn 05-03-2015 → công thức báo lỗi. | Bảng SẠCH: Gõ thuần số 8.5 và ngày 2015-03-05 → mất 3 giây để lọc và vẽ biểu đồ.',
        theory: 'Quy tắc "Rác vào → Rác ra": bảng tính sạch là điều kiện bắt buộc để làm báo cáo tự động, Dashboard hay nhờ AI phân tích. | Tách riêng bản "Lưu dữ liệu sạch" với bản "Trình bày đẹp để in".',
      },
      bullets: [],
      note: 'Học viên sẽ thực hành làm sạch trực tiếp bảng dữ liệu bẩn trên Lab L05.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 2',
      title: 'Xác thực 2 lớp (2FA) & Phân quyền tối thiểu',
      takeaway: '2FA như lắp thêm ổ khóa thứ 2 ngay trên điện thoại — lỡ lộ mật khẩu kẻ xấu vẫn bị chặn đứng.',
      visual: 'lock-2fa',
      pedagogy: {
        concept: 'Xác thực 2 lớp (2FA): Đăng nhập trên máy lạ cần Mật khẩu (thứ bạn nhớ) + Mã 6 số trên điện thoại (thứ bạn cầm). | Phân quyền tối thiểu: Ai cần xem chỉ cấp quyền Xem; chỉ đúng người phụ trách mới được cấp quyền Sửa.',
        example: 'Bật 2FA cho Email công vụ, Fanpage/Website trường, hệ thống Học bạ số và kế toán. | Tệp thi đua chung trên Drive: GV quyền Xem, Tổ trưởng quyền Nhận xét, chỉ PHT quyền Sửa bản gốc.',
        theory: '2FA ngăn chặn hơn 90% nguy cơ mất tài khoản nhà trường. | Phân quyền chặt (theo Điều 22 TT 70/2026) chống lỡ tay xóa công thức và nhớ thu hồi quyền ngay khi nhân sự chuyển công tác.',
      },
      bullets: [],
      note: 'Hỏi lớp: Thầy cô nào đã bật 2FA cho Gmail và Zalo cá nhân? Khuyến khích bật ngay tối nay.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 3',
      title: 'Nguyên tắc Sao lưu 3-2-1 & Ứng phó lừa đảo trực tuyến',
      takeaway: 'Không để hồ sơ 5 năm của trường nằm duy nhất trong 1 máy tính ở phòng văn thư.',
      visual: 'backup-321',
      pedagogy: {
        concept: 'Sao lưu 3-2-1: Giữ ít nhất 3 bản sao · Lưu trên 2 loại thiết bị khác nhau (máy tính + ổ cứng rời) · Có 1 bản lưu ngoài trường (đám mây Google Drive/OneDrive). | Phishing là link/tin nhắn giả mạo lừa lấy mật khẩu hoặc mã OTP.',
        example: 'Hồ sơ kế toán & học bạ: Bản 1 trên máy văn phòng, Bản 2 chép ổ cứng rời cất tủ khóa, Bản 3 lưu đám mây có 2FA. | Nhận link lạ "nhận trợ cấp / xác minh gấp" → tuyệt đối không bấm, gọi điện kiểm chứng.',
        theory: 'Nếu máy hỏng ổ cứng hoặc dính virus mã hóa, bản sao 3-2-1 giúp khôi phục 100% (định kỳ mở thử kiểm tra). | Lỡ bấm link lạ: (1) Ngắt mạng → (2) Đổi mật khẩu trên máy khác → (3) Báo quản trị → (4) Lưu bằng chứng.',
      },
      bullets: [],
      note: 'Nhắc cảnh giác thêm thủ đoạn giả giọng nói/video (Deepfake) mượn tiền qua Zalo.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH P4',
      title: 'Thực hành Sản phẩm P4 (Lab L05 & L06)',
      takeaway: 'Trực tiếp làm sạch dữ liệu và rà soát lỗ hổng bảo mật ngay trên trình duyệt.',
      bullets: [
        'Lab L05: Tự động phát hiện và làm sạch bảng dữ liệu mẫu bị lỗi gộp ô, sai ngày, trùng lặp.',
        'Lab L06: Kiểm tra dữ liệu nhạy cảm (SĐT/CCCD), lập ma trận phân quyền & kế hoạch sao lưu 3-2-1.',
        '3 quy tắc nhớ ngay: (1) Bảng tính sạch không gộp ô · (2) Bật 2FA & phân quyền tối thiểu · (3) Sao lưu 3-2-1.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L05, L06 làm minh chứng P4.',
    },
  ],

  // =========================================================================
  // BUỔI 5 (NGÀY 3 - SÁNG)
  // =========================================================================
  b5: [
    {
      kicker: 'NGÀY 3 · BUỔI 5 · MỞ ĐẦU',
      title: 'AI tạo sinh, Viết câu lệnh R-C-T-I-F & Sổ tay pháp quy',
      takeaway: 'Coi AI như "người trợ lý mới vào nghề": viết nháp cực nhanh nhưng cần giao việc rõ và luôn kiểm tra lại.',
      bullets: [
        'Hiểu bản chất AI tạo sinh (ChatGPT, Gemini) và lỗi "Ảo giác AI" (bịa số hiệu văn bản)',
        'Nắm chắc công thức viết câu lệnh 5 phần R-C-T-I-F để AI trả lời trúng ý ngay lần đầu',
        'Sản phẩm P5: 10 câu lệnh an toàn + Sổ tay pháp quy điện tử (NotebookLM) có trích dẫn nguồn',
      ],
      note: 'Mở đầu Ngày 3: giải thích AI thật bình dân, tránh hoàn toàn từ ngữ kỹ thuật phức tạp.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 1',
      title: 'Công thức viết câu lệnh 5 phần (R-C-T-I-F) & Ảo giác AI',
      takeaway: 'Giao việc chung chung nhận bản nháp hời hợt; ghép đủ 5 mảnh nhận bản nháp dùng được ngay.',
      visual: 'rctif-5',
      pedagogy: {
        concept: 'R (Vai trò AI đóng) · C (Bối cảnh trường/lớp) · T (Nhiệm vụ cụ thể) · I (Dữ liệu ẩn danh & điều cấm) · F (Định dạng: bảng, dưới 200 từ). | Ảo giác AI là lỗi AI viết rất trôi chảy nhưng tự bịa số hiệu Thông tư hoặc số liệu.',
        example: 'KÉM: "Viết báo cáo tuần cho tôi". | TỐT: "Đóng vai PHT THCS (R), tổng hợp 4/5 tổ đã nộp (C), viết tóm tắt 3 điểm chính (T), chỉ dùng bảng ẩn danh dưới đây và không bịa số cho tổ 5 (I), dưới 200 từ (F)."',
        theory: 'Biết 1 công thức R-C-T-I-F dùng chuẩn cho mọi công cụ AI (ChatGPT, Gemini, Copilot). | Nguyên tắc vàng: AI làm nhanh 70% bản nháp, con người kiểm tra 100% số liệu & căn cứ pháp lý trước khi ký.',
      },
      bullets: [],
      note: 'Học viên sẽ thực hành ghép từng mảnh R-C-T-I-F trên Lab L07.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 2',
      title: 'AI có căn cứ (Grounded AI / NotebookLM) là gì?',
      takeaway: 'Khoanh vùng bắt AI CHỈ được đọc đúng văn bản pháp quy nhà trường nạp vào để không bịa.',
      visual: 'grounded-ai',
      pedagogy: {
        concept: 'Grounded AI (tiêu biểu là Google NotebookLM) là công cụ chỉ trả lời dựa trên các tệp PDF/Word chính thống bạn tải lên. | Mỗi câu trả lời đều gắn số trích dẫn [1], [2] chỉ rõ đoạn nào, trang nào của văn bản gốc.',
        example: 'Trường nạp 5 văn bản chuẩn (TT 15/2026, TT 18/2026, TT 70/2026, TT 22, Quy chế trường) vào NotebookLM. | Hỏi: "Học bạ số ai có quyền sửa sau khi ký?" → AI trả lời đúng Điều/Khoản trong 30 giây, bấm số để kiểm chứng ngay.',
        theory: 'Khắc phục tối đa lỗi "Ảo giác AI" khi soạn thảo văn bản quản lý nhà trường. | Lưu ý an toàn: Chỉ tải văn bản pháp quy công khai hoặc quy chế đã ẩn danh, tuyệt đối không tải hồ sơ học sinh thật.',
      },
      bullets: [],
      note: 'Học viên thực hành hỏi đáp có trích dẫn nguồn ngay trên Lab L08.',
    },
    {
      kicker: 'BUỔI 5 · THỰC HÀNH P5',
      title: 'Thực hành Sản phẩm P5 (Lab L07 & L08)',
      takeaway: 'Luyện viết câu lệnh chuẩn R-C-T-I-F an toàn và tra cứu pháp quy có trích dẫn.',
      bullets: [
        'Lab L07: Ghép câu lệnh R-C-T-I-F hoàn chỉnh (hệ thống tự chặn nếu phát hiện SĐT, email hoặc CCCD).',
        'Lab L08: Trải nghiệm hỏi đáp Sổ tay pháp quy điện tử có nguồn trích dẫn cụ thể.',
        '3 quy tắc nhớ ngay: (1) Không dán dữ liệu thật vào AI · (2) Giao việc đủ 5 phần R-C-T-I-F · (3) Tra luật dùng NotebookLM có nguồn.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L07, L08 làm minh chứng P5.',
    },
  ],

  // =========================================================================
  // BUỔI 6 (NGÀY 3 - CHIỀU)
  // =========================================================================
  b6: [
    {
      kicker: 'NGÀY 3 · BUỔI 6 · MỞ ĐẦU',
      title: 'Bài dạy 4C, Khảo thí thông minh, Dashboard & AI Skill',
      takeaway: 'Công nghệ phục vụ thẳng 2 việc cốt lõi nhất: Dạy học sinh hiểu sâu hơn & Quản trị nhìn rõ số liệu.',
      bullets: [
        'Nắm 4 nhịp thiết kế bài dạy 4C (Context – Challenge – Concept – Conclusion)',
        'Hiểu Khảo thí thông minh, Dashboard ("bảng đồng hồ xe máy") & Đóng gói AI Skill 4 ngăn',
        'Sản phẩm P6: Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử an toàn',
      ],
      note: 'Buổi 6 kết nối trực tiếp chuyên môn giảng dạy và quản trị bằng dữ liệu.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 1',
      title: 'Khung bài dạy 4C & Khảo thí thông minh là gì?',
      takeaway: 'Đặt học sinh vào tình huống thật để tự khám phá trước, giáo viên chốt kiến thức sau.',
      visual: 'model-4c',
      pedagogy: {
        concept: '4C gồm 4 nhịp dạy: Context (Bối cảnh gần gũi) → Challenge (Thử thách tò mò) → Concept (Tự rút kiến thức) → Conclusion (Chốt & vận dụng). | Khảo thí thông minh dùng số liệu bài kiểm tra để phát hiện câu nhiều HS sai mà dạy bù.',
        example: 'Toán 4 (Phân số bằng nhau): Chia 2 chiếc bánh (C1) → 1/2 hay 2/4 nhiều hơn? (C2) → Tô màu mô hình tự thấy bằng nhau (C3) → Giải thích bằng lời (C4). | Kiểm tra 15 phút thấy 65% HS sai câu đổi đơn vị → tiết sau ôn đúng 10 phút phần đó.',
        theory: 'AI hỗ trợ tìm nhanh bối cảnh thực tế và phiếu học tập phân hóa cho 4 nhịp 4C. | Đánh giá để giúp học sinh tiến bộ, giáo viên luôn là người duyệt đề và chịu trách nhiệm cho điểm chính thức.',
      },
      bullets: [],
      note: 'Lưu ý: 4C trong khóa này là khung thiết kế bài dạy, không nhầm với 4 kỹ năng thế kỷ 21.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 2',
      title: 'Kỹ năng AI đóng gói (AI Skill / Gem) & Dashboard là gì?',
      takeaway: 'AI Skill = "Dạy trợ lý AI đúng 1 lần, cả tổ dùng chuẩn suốt năm"; Dashboard = "Bảng đồng hồ xe máy".',
      visual: 'ai-skill-box',
      pedagogy: {
        concept: 'AI Skill (Gem trên Gemini / Custom GPT) đóng gói 4 ngăn: (1) Khi nào dùng · (2) Các bước làm · (3) Tài liệu mẫu trường · (4) Rào chắn cấm làm sai. | Dashboard biến bảng Excel dài thành 1 màn hình vài biểu đồ & con số có mẫu số.',
        example: 'Tổ Tiểu học tạo AI Skill "Gợi ý nhận xét Học bạ TT 27": GV chỉ nhập mức đạt ẩn danh → ra câu nhận xét chuẩn mực. | Dashboard trường báo lớp 8B có 5 em nghỉ liền 2 buổi → Hiệu trưởng gọi GVCN hỗ trợ ngay.',
        theory: 'Đóng gói AI Skill giúp giáo viên không rành viết câu lệnh vẫn bấm dùng ngay và đồng đều chất lượng cả tổ. | Trước khi chia sẻ AI Skill phải thử "bắt bẻ" xem có bịa thông tin hay lộ dữ liệu không.',
      },
      bullets: [],
      note: 'Học viên sẽ trải nghiệm dựng Dashboard ở Lab L11 và đóng gói AI Skill ở Lab L12.',
    },
    {
      kicker: 'BUỔI 6 · THỰC HÀNH P6',
      title: 'Thực hành Sản phẩm P6 (Lab L09 – L12)',
      takeaway: 'Trực tiếp trải nghiệm 4C, Ma trận đề, Dashboard có mẫu số và Đóng gói AI Skill.',
      bullets: [
        'Lab L09 & L10: Thiết kế 1 khung bài dạy 4C và phân tích kết quả khảo thí tìm lỗ hổng kiến thức.',
        'Lab L11 & L12: Dựng Dashboard quản trị có mẫu số và đóng gói 1 AI Skill đủ 4 thành phần có rào chắn.',
        '3 quy tắc nhớ ngay: (1) 4C lấy HS làm trung tâm · (2) Dashboard đơn giản, có mẫu số · (3) AI Skill dạy 1 lần, dùng cả tổ.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L11, L12 làm minh chứng Sản phẩm P6.',
    },
  ],

  // =========================================================================
  // BUỔI 7 (NGÀY 4 - SÁNG)
  // =========================================================================
  b7: [
    {
      kicker: 'NGÀY 4 · BUỔI 7 · MỞ ĐẦU',
      title: 'Trường học thông minh, Liêm chính AI & Dự giờ số',
      takeaway: 'Thông minh nằm ở cách tổ chức dạy học và quản trị đồng bộ, KHÔNG phải mua thiết bị đắt tiền.',
      bullets: [
        'Hiểu 4 trụ cột đồng bộ của Lớp học thông minh và vai trò hệ thống LMS',
        'Áp dụng Quy tắc Đèn giao thông (Đỏ – Vàng – Xanh) giúp học sinh dùng AI trung thực',
        'Nắm Phiếu dự giờ số 20 điểm: chấm hiệu quả hiểu bài của học sinh, không chấm hiệu ứng slide',
      ],
      note: 'Buổi 7 định hướng đầu tư bền vững và đổi mới tiêu chí dự giờ chuyên môn.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 1',
      title: '4 trụ cột Lớp học thông minh & Hệ thống LMS là gì?',
      takeaway: 'Con người và học liệu đi trước, thiết bị đi cùng — thiếu 1 trụ cột ngôi nhà sẽ nghiêng.',
      visual: 'smart-4pillars',
      pedagogy: {
        concept: '4 trụ cột đồng bộ: (1) Hạ tầng mạng/thiết bị ổn định · (2) Hệ thống LMS (lớp học trực tuyến giao/thu bài 24/7) · (3) Kho học liệu số dùng chung · (4) Phương pháp sư phạm số của giáo viên.',
        example: 'Trường A mua tivi đắt nhưng Wi-Fi yếu, chưa tập huấn → chỉ dùng chiếu Word. | Trường B dùng máy chiếu sẵn có + kho thí nghiệm PhET/GeoGebra + LMS thu bài gọn gàng thay vì gửi ảnh đầy bộ nhớ Zalo.',
        theory: 'Tránh 4 sai lầm khi đầu tư: Mua thiết bị trước tập huấn sau · Làm phong trào · Phụ thuộc 1 nhà cung cấp · Quên kinh phí bảo trì. | Mầm non không dùng LMS cho trẻ, chỉ dùng kho học liệu GV và kênh phụ huynh.',
      },
      bullets: [],
      note: 'Cho học viên tự rà soát trường mình đang mạnh trụ cột nào, yếu trụ cột nào trong 4 trụ cột.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 2',
      title: 'Liêm chính học thuật (Đèn giao thông) & Dự giờ số 20 điểm',
      takeaway: 'Không cấm đoán cực đoan — quy định rõ Đèn Đỏ, Vàng, Xanh; dự giờ chấm hiệu quả học của học sinh.',
      visual: 'traffic-light',
      pedagogy: {
        concept: 'Liêm chính học thuật: Trung thực, không chép bài AI viết rồi nhận là của mình. | Quy tắc Đèn giao thông: Đỏ (Cấm dùng AI) · Vàng (Dùng gợi ý có ghi chú rõ) · Xanh (Khuyến khích tự học mở rộng).',
        example: 'Kiểm tra trên lớp = Đèn Đỏ; làm dự án có ghi "Em nhờ AI gợi ý dàn ý" = Đèn Vàng; luyện nói tiếng Anh ở nhà = Đèn Xanh. | Dự giờ số 20đ: Sư phạm 6đ · HS chủ động 6đ · CNTT đúng lúc & an toàn 5đ · Hiệu quả 3đ.',
        theory: 'Dạy học sinh dùng AI trung thực giúp rèn tư duy phản biện thay vì lệ thuộc máy móc. | Dự giờ để đồng nghiệp góp ý giúp học sinh hiểu sâu hơn, không gây áp lực trình diễn hiệu ứng bay nhảy.',
      },
      bullets: [],
      note: 'Học viên thực hành chẩn đoán 4 trụ cột & chấm thử phiếu dự giờ tại Lab L13.',
    },
    {
      kicker: 'BUỔI 7 · THỰC HÀNH',
      title: 'Thực hành chẩn đoán 4 trụ cột & Phiếu dự giờ (Lab L13)',
      takeaway: 'Kết quả chẩn đoán hôm nay là dữ liệu đầu vào trực tiếp cho Đề án Buổi 8.',
      bullets: [
        'Lab L13: Tự chấm điểm 4 trụ cột Trường học thông minh và chọn lộ trình giáo dục số đúng cấp học.',
        'Thực hành AI Buổi 7: Soạn Quy tắc Đèn giao thông dùng AI và Phiếu dự giờ số 20 điểm cho trường mình.',
        '3 quy tắc nhớ ngay: (1) 4 trụ cột đồng bộ · (2) Đèn giao thông AI · (3) Dự giờ chấm hiệu quả học của HS.',
      ],
      note: 'Kết quả Lab L13 sẽ được ghép thẳng vào Đề án P7 ở Buổi 8.',
    },
  ],

  // =========================================================================
  // BUỔI 8 (NGÀY 4 - CHIỀU)
  // =========================================================================
  b8: [
    {
      kicker: 'NGÀY 4 · BUỔI 8 · MỞ ĐẦU',
      title: 'Workshop Đề án CĐS & AI (2026–2030) & Bế giảng',
      takeaway: 'Kết nối toàn bộ sản phẩm P1–P6 thành 1 bản Đề án khả thi, làm được ngay khi trở về trường.',
      bullets: [
        'Biết cách viết Mục tiêu SMART rõ con số, rõ thời hạn và sát thực tế giảm tải',
        'Áp dụng nguyên tắc "0 đồng làm trước" — tận dụng tối đa công cụ sẵn có trước khi xin mua mới',
        'Hoàn thiện Đề án P7 và rà soát đủ 7 sản phẩm Portfolio (40% Quá trình + 60% Đề án)',
      ],
      note: 'Dành phần lớn thời gian Buổi 8 cho Workshop hoàn thiện Đề án và chia sẻ giữa 4 cấp học.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM 1',
      title: 'Mục tiêu SMART & Cấu trúc 6 phần Đề án cấp trường',
      takeaway: 'Bỏ câu chung chung "đẩy mạnh CNTT" — viết rõ việc gì, bao nhiêu %, bằng công cụ nào, hạn nào.',
      visual: 'smart-5',
      pedagogy: {
        concept: 'SMART gồm 5 tiêu chí: S (Cụ thể việc gì) · M (Đo được bằng số) · A (Khả thi với sức trường) · R (Sát thực tế giảm tải) · T (Có hạn hoàn thành). | Đề án chuẩn 6 phần tái sử dụng trọn vẹn sản phẩm P1–P6.',
        example: 'Viết SAI: "Nâng cao chất lượng chuyển đổi số nhà trường". | Viết ĐÚNG SMART: "Đến tháng 5/2027 (T), 5/5 tổ (M) nộp báo cáo tuần trên 1 Google Form (S), giảm tổng hợp từ 120 → 20 phút (R), dùng tài khoản sẵn có (A)."',
        theory: 'Mục tiêu SMART giúp Hiệu trưởng dễ phân công RACI, dễ kiểm tra tiến độ giữa kỳ và báo cáo minh bạch. | Giai đoạn 6 tháng đầu luôn ưu tiên việc 0 đồng làm ngay để tạo đà.',
      },
      bullets: [],
      note: 'Mời 2 học viên đọc thử 1 mục tiêu của trường mình và cùng lớp chỉnh theo SMART.',
    },
    {
      kicker: 'BUỔI 8 · HỒ SƠ SẢN PHẨM',
      title: 'Checklist 7 Sản phẩm (P1–P7) & Cơ cấu đánh giá 40% + 60%',
      takeaway: '40% Quá trình (P1–P6) + 60% Đề án cuối khóa (P7) — chấm trên sản phẩm thật mang về trường dùng.',
      bullets: [],
      table: {
        headers: ['Mã', 'Sản phẩm đầu ra', 'Buổi'],
        rows: [
          ['P1', 'Phiếu tự đánh giá CĐS có minh chứng + Quy hoạch kênh phụ huynh', 'Buổi 1'],
          ['P2', 'Ma trận RACI (đúng 1 chữ A) + Quy tắc Văn hóa số + Thắng lợi 30 ngày', 'Buổi 2'],
          ['P3', 'Bảng Kanban + Báo cáo 1 lần + SOP 1 trang + KPI trước/sau', 'Buổi 3'],
          ['P4', 'Tệp dữ liệu sạch + Ma trận phân quyền + Kế hoạch sao lưu 3-2-1', 'Buổi 4'],
          ['P5', '10 câu lệnh R-C-T-I-F an toàn + Sổ tay pháp quy có trích dẫn nguồn', 'Buổi 5'],
          ['P6', 'Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử an toàn', 'Buổi 6'],
          ['P7', 'Đề án CĐS & AI cấp trường 2026–2030 (gồm Phiếu dự giờ Buổi 7)', 'Buổi 7–8'],
        ],
      },
      note: 'Hướng dẫn học viên kiểm tra đủ 7 mục trên trang Hồ sơ sản phẩm (/portfolio).',
    },
    {
      kicker: 'BUỔI 8 · BẾ GIẢNG',
      title: 'Cam kết 1 việc nhỏ làm ngay tuần tới khi trở về trường',
      takeaway: 'Chuyển đổi số bắt đầu từ 1 việc thiết thực giúp thầy cô nhẹ việc hơn ngay tuần sau.',
      bullets: [
        'Mỗi học viên chọn ĐÚNG 1 việc làm ngay tuần tới: Bật 2FA cho tài khoản trường · Bỏ 1 file Excel nhập trùng · Thống nhất 5 điều Văn hóa số nhóm Zalo.',
        'Đại diện 4 cấp học (Mầm non – Tiểu học – THCS – THPT) chia sẻ nhanh 2 phút để học hỏi chéo.',
        'Chúc mừng các Thầy/Cô hoàn thành khóa bồi dưỡng 4 ngày tại Học viện Quản lý giáo dục (NAEM)!',
      ],
      note: 'Cảm ơn sự đồng hành của học viên và chụp ảnh lưu niệm cuối khóa.',
    },
  ],
};
