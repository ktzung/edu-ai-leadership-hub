import type { TrainerSlide } from './sessionKits';

/**
 * Bộ Web Slide bài giảng xây dựng lại hoàn toàn cho 8 buổi học (4 ngày)
 * Đối tượng: Giáo viên & Cán bộ quản lý các cấp (Mầm non, Tiểu học, THCS, THPT)
 * Nguyên tắc sư phạm xuyên suốt: 1. Khái niệm / Thuật ngữ dễ hiểu -> 2. Ví dụ thực tế tại trường -> 3. Ý nghĩa lý thuyết & Quy tắc
 */
export const PEDAGOGICAL_SLIDES: Record<string, TrainerSlide[]> = {
  // =========================================================================
  // BUỔI 1 (NGÀY 1 - SÁNG): NĂNG LỰC SỐ, DỮ LIỆU & KẾT NỐI GIA ĐÌNH
  // =========================================================================
  b1: [
    {
      kicker: 'NGÀY 1 · BUỔI 1 · MỞ ĐẦU',
      title: 'Năng lực số, Dữ liệu nhà trường & Kết nối gia đình',
      takeaway: 'Học từ những việc quen thuộc nhất mỗi ngày tại trường — không cần giỏi công nghệ vẫn làm chủ được.',
      bullets: [
        'Mục tiêu 1: Hiểu đúng Chuyển đổi số, Năng lực số và Dữ liệu nhà trường bằng ngôn ngữ đời thường',
        'Mục tiêu 2: Biết cách đọc con số công bằng (mẫu số, dữ liệu thiếu) và bảo vệ thông tin học sinh',
        'Sản phẩm đầu ra (P1): Phiếu tự đánh giá chuyển đổi số có minh chứng + Quy hoạch kênh kết nối phụ huynh',
      ],
      note: 'Trấn an học viên ngay từ phút đầu: khóa học không dạy lập trình hay kỹ thuật phức tạp, mọi khái niệm đều đi từ việc thật tại trường.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Số hóa thông tin – Số hóa quy trình – Chuyển đổi số khác nhau thế nào?',
      takeaway: 'Nhiều trường bị mệt mỏi vì mới dừng ở "chụp giấy đưa lên máy", chưa bỏ được bước làm trùng.',
      pedagogy: {
        concept: 'Số hóa thông tin = đưa giấy lên máy (cách làm chưa đổi). Số hóa quy trình = làm trực tiếp trên phần mềm để đỡ cộng tay. Chuyển đổi số = dùng chung 1 nguồn dữ liệu, bỏ hẳn sổ giấy trùng để quản trị nhẹ hơn và kịp thời hơn.',
        example: 'Cùng việc điểm danh: (1) Chụp sổ giấy gửi Zalo = Số hóa thông tin. (2) Điểm danh trên phần mềm tự cộng buổi nghỉ = Số hóa quy trình. (3) Phần mềm tự báo học sinh nghỉ 3 buổi liền để GVCN kịp phối hợp gia đình hỗ trợ = Chuyển đổi số.',
        theory: 'Ý nghĩa lý thuyết: Công nghệ chỉ có giá trị khi giúp giáo viên giảm việc lặp lại và phát hiện sớm vấn đề của học sinh. Nếu chuyển đổi số mà phải làm song song cả giấy lẫn máy thì chưa phải chuyển đổi số đúng nghĩa.',
      },
      bullets: [],
      note: 'Hỏi lớp: Ở trường thầy cô, công việc nào hiện đang phải làm song song cả giấy và phần mềm?',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Khung Năng lực số là gì? Phân biệt TT 18/2026 và TT 02/2025',
      takeaway: 'Năng lực số là "bảng kỹ năng cần thiết để làm việc và dạy học an toàn trên máy tính, điện thoại".',
      pedagogy: {
        concept: 'Khung năng lực số giống như "bản đồ các kỹ năng cần biết" (tìm thông tin, giao tiếp, tạo học liệu, an toàn mạng, giải quyết sự cố). Có 2 văn bản khác nhau cho 2 đối tượng khác nhau, tuyệt đối không dùng nhầm.',
        example: 'Cô Lan (giáo viên Tiểu học) tự soi theo TT 18/2026 thấy mình làm tốt soạn bài nhưng còn yếu bảo mật tệp -> đăng ký học đúng chuyên đề an toàn dữ liệu. Còn học sinh lớp 5 học kỹ năng tìm kiếm an toàn theo TT 02/2025.',
        theory: 'Ý nghĩa lý thuyết: Dùng khung năng lực số để tự biết mình cần bồi dưỡng gì, giúp nhà trường tập huấn đúng nhu cầu thay vì dạy tràn lan, tuyệt đối không dùng để xếp hạng hay chê bai giáo viên.',
      },
      bullets: [],
      table: {
        headers: ['Văn bản pháp lý', 'Áp dụng cho ai?', 'Cấu trúc ngắn gọn'],
        rows: [
          ['Thông tư 18/2026/TT-BGDĐT', 'Giáo viên & Cán bộ quản lý', '6 miền năng lực · 20 năng lực thành phần · 3 mức (Cơ bản – Thành thạo – Nâng cao)'],
          ['Thông tư 02/2025/TT-BGDĐT', 'Người học (Học sinh)', '6 miền năng lực · 4 trình độ · 8 bậc phù hợp từ Tiểu học đến THPT'],
        ],
      },
      note: 'Nhấn mạnh điểm hay nhầm: TT 18/2026 dành cho Thầy/Cô; TT 02/2025 dành cho Học sinh.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Tự đánh giá Chuyển đổi số & Minh chứng là gì?',
      takeaway: 'Tự đánh giá là "tự soi gương bằng bằng chứng thật" để biết trường mình đang mạnh ở đâu, yếu ở đâu.',
      pedagogy: {
        concept: 'Bộ chỉ số chuyển đổi số (QĐ 4725 cho phổ thông, QĐ 1904 cho mầm non) chia làm 3 mức: Mức 1 (chưa đáp ứng), Mức 2 (đáp ứng cơ bản), Mức 3 (đáp ứng tốt). "Minh chứng" là bằng chứng cụ thể chứng minh trường đã làm thật.',
        example: 'Tiêu chí "Có kho học liệu số dùng chung": Nếu chỉ viết "Trường đã làm tốt" -> không đạt. Nếu có ảnh chụp thư mục Drive phân theo khối/môn + danh sách 20 giáo án đã chia sẻ -> minh chứng hợp lệ.',
        theory: 'Ý nghĩa lý thuyết: Không chạy theo thành tích để tự chấm điểm cao. Tự chấm đúng hiện trạng giúp Ban Giám hiệu chọn đúng 3 việc ưu tiên cần cải thiện trong năm học tới.',
      },
      bullets: [],
      note: 'Lưu ý Mầm non dùng QĐ 1904/QĐ-BGDĐT; Tiểu học, THCS, THPT dùng QĐ 4725/QĐ-BGDĐT.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Dữ liệu nhà trường & Big Data (Dữ liệu lớn) là gì?',
      takeaway: 'Đừng ngại từ "Big Data" — ở trường học, đó chính là việc kết nối các con số sẵn có để nhìn ra bức tranh chung.',
      pedagogy: {
        concept: 'Dữ liệu là các con số, ghi chép phản ánh thực tế (sĩ số, buổi nghỉ, điểm kiểm tra, cân nặng trẻ). Big Data trong nhà trường đơn giản là tổng hợp dữ liệu nhiều lớp, nhiều học kỳ vào một chỗ để phát hiện xu hướng sớm.',
        example: 'Thay vì chờ cuối kỳ mới biết em A học lực yếu, khi nhìn bảng tổng hợp chuyên cần + điểm kiểm tra giữa kỳ, GVCN thấy em A nghỉ 4 buổi và điểm Toán giảm 2 điểm -> kịp thời gặp phụ huynh hỗ trợ ngay giữa kỳ.',
        theory: 'Ý nghĩa lý thuyết: Quản trị bằng dữ liệu giúp lãnh đạo và giáo viên ra quyết định dựa trên bằng chứng thực tế, giảm quyết định cảm tính và hỗ trợ học sinh đúng lúc nhất.',
      },
      bullets: [],
      note: 'Giải tỏa tâm lý cho giáo viên: không cần hệ thống đắt tiền mới là dùng dữ liệu; chính bảng điểm và chuyên cần hằng ngày là tài sản quý nhất.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 5',
      title: 'Hai khái niệm dễ làm sai báo cáo: Mẫu số & Dữ liệu thiếu',
      takeaway: 'Một tỷ lệ phần trăm không có mẫu số là con số mơ hồ; người chưa nộp KHÔNG PHẢI là làm được 0 việc.',
      pedagogy: {
        concept: 'Mẫu số là tổng số dùng để chia khi tính %. Dữ liệu thiếu là ô chưa có thông tin vì chưa nộp hoặc chưa thu thập — hoàn toàn khác với giá trị bằng 0.',
        example: 'Trường có 5 tổ chuyên môn. 4 tổ nộp báo cáo (hoàn thành 31/36 việc), tổ 5 chưa nộp. Cách ghi SAI: "Tổ 5 hoàn thành 0%". Cách ghi ĐÚNG: "Tỷ lệ nộp 4/5 tổ (80%); tỷ lệ hoàn thành của 4 tổ đã nộp là 31/36 (86,1%); Tổ 5: chưa nộp".',
        theory: 'Ý nghĩa lý thuyết: Minh bạch mẫu số và tách riêng dữ liệu thiếu giúp báo cáo trung thực, công bằng, tránh đánh giá oan cho giáo viên hoặc tổ chuyên môn.',
      },
      bullets: [],
      note: 'Đây là nguyên tắc xuyên suốt toàn bộ khóa học và các bài thực hành Lab.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 6',
      title: 'Quy hoạch Kênh kết nối Gia đình – Nhà trường là gì?',
      takeaway: 'Không để phụ huynh phải lội hàng trăm tin nhắn mới tìm thấy thông báo lịch học của con.',
      pedagogy: {
        concept: 'Quy hoạch kênh là thống nhất rõ: Kênh nào chỉ để nhà trường gửi thông báo chính thức (1 chiều), kênh nào để phụ huynh hỏi – đáp (2 chiều), ai là người gửi và khung giờ nào không nhắn tin.',
        example: 'Trước đây: 1 nhóm Zalo lớp vừa thông báo lịch thi, vừa chúc mừng sinh nhật, vừa hỏi đóng tiền -> tin quan trọng bị trôi. Sau quy hoạch: Kênh 1 (Ứng dụng liên lạc / Nhóm chỉ trưởng nhóm nhắn) gửi lịch học; Kênh 2 trao đổi riêng với GVCN từ 7h–20h.',
        theory: 'Ý nghĩa lý thuyết: Quy hoạch kênh rõ ràng giúp thông tin chính xác đến 100% phụ huynh, giảm áp lực trả lời tin nhắn đêm khuya cho giáo viên và tránh hiểu lầm.',
      },
      bullets: [],
      note: 'Nhắc thêm: Luôn có phương án dự phòng (gọi điện/tin nhắn SMS) cho phụ huynh không dùng điện thoại thông minh.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM CĂN BẢN 7',
      title: 'Dữ liệu cá nhân & Nguyên tắc bảo vệ học sinh (Luật 91/2025)',
      takeaway: 'Một bức ảnh bảng điểm có họ tên và số điện thoại gửi nhầm nhóm có thể vi phạm pháp luật bảo vệ dữ liệu.',
      pedagogy: {
        concept: 'Dữ liệu cá nhân là mọi thông tin giúp nhận ra một con người cụ thể: họ tên, ngày sinh, ảnh chân dung, giọng nói, số điện thoại, CCCD, tình trạng sức khỏe, bảng điểm gắn tên. Từ 01/01/2026 áp dụng Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15.',
        example: 'Việc KHÔNG ĐƯỢC LÀM: Chụp bảng điểm cả lớp có đủ họ tên, SĐT phụ huynh đăng lên nhóm Zalo chung hoặc tải lên ChatGPT nhờ nhận xét. Việc ĐÚNG: Chỉ gửi kết quả riêng từng em cho phụ huynh em đó; nếu cần phân tích chung thì xóa hết họ tên và SĐT.',
        theory: 'Ý nghĩa lý thuyết: Bảo vệ dữ liệu học sinh không chỉ là tuân thủ luật pháp mà còn là đạo đức nghề giáo, giữ an toàn cho trẻ em trên không gian mạng.',
      },
      bullets: [],
      note: 'Lưu ý cập nhật pháp lý: Nghị định 13/2023 đã hết hiệu lực từ 01/01/2026, thay bằng Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP.',
    },
    {
      kicker: 'BUỔI 1 · ÁP DỤNG THEO CẤP HỌC',
      title: 'Ví dụ áp dụng ngay tại 4 cấp học',
      takeaway: 'Cùng một tư duy nhưng mỗi cấp học chọn đúng bài toán sát thực tế nhất của mình.',
      bullets: [],
      table: {
        headers: ['Cấp học', 'Tự đánh giá theo văn bản', 'Ví dụ quy hoạch kênh gia đình sát thực tế'],
        rows: [
          ['Mầm non', 'QĐ 1904/QĐ-BGDĐT', 'Công khai thực đơn bán trú & lịch đón trẻ 1 chiều; ảnh trẻ chỉ gửi nhóm lớp kín đã có đồng ý của phụ huynh'],
          ['Tiểu học', 'QĐ 4725/QĐ-BGDĐT', 'Tách nhóm thông báo lịch học – bài về nhà với kênh trao đổi riêng tình hình từng học sinh'],
          ['THCS', 'QĐ 4725/QĐ-BGDĐT', 'Cập nhật chuyên cần & nề nếp qua sổ liên lạc số; trao đổi tâm lý tuổi mới lớn qua kênh riêng 1-1'],
          ['THPT', 'QĐ 4725/QĐ-BGDĐT', 'Thông báo lịch thi, hướng nghiệp, học bạ số minh bạch; hỗ trợ tư vấn chọn tổ hợp/đại học trực tuyến'],
        ],
      },
      note: 'Mời đại diện từng cấp học chọn 1 việc làm ngay trong phần thực hành Lab L01.',
    },
    {
      kicker: 'BUỔI 1 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P1 & 3 điều ghi nhớ',
      takeaway: 'Mọi bài thực hành đều dùng dữ liệu mẫu ẩn danh (Trường Minh Họa) — dễ làm, làm xong mang về áp dụng ngay.',
      bullets: [
        'Thực hành 1 (Lab L01): Tự đánh giá chuyển đổi số theo đúng cấp học và chọn 3 ưu tiên cần làm trước.',
        'Thực hành 2 (5 mức độ AI Buổi 1): Soạn bảng quy hoạch kênh phụ huynh bằng tham số của chính trường bạn.',
        '3 điều nhớ ngay: (1) Chuyển đổi số phải giảm việc trùng; (2) Báo cáo luôn có mẫu số, không quy dữ liệu thiếu về 0; (3) Không đưa thông tin định danh học sinh lên nhóm chung hay AI công cộng.',
      ],
      note: 'Hướng dẫn học viên mở trang Buổi 1 -> Lab L01 và mục Thực hành 5 mức độ AI.',
    },
  ],

  // =========================================================================
  // BUỔI 2 (NGÀY 1 - CHIỀU): QUẢN TRỊ HIỆN ĐẠI & DẪN DẮT SỰ THAY ĐỔI
  // =========================================================================
  b2: [
    {
      kicker: 'NGÀY 1 · BUỔI 2 · MỞ ĐẦU',
      title: 'Quản trị hiện đại, Dẫn dắt thay đổi, RACI & Văn hóa số',
      takeaway: 'Đổi mới thất bại hiếm khi vì phần mềm kém, mà thường vì phân công chồng chéo và chưa gỡ đúng tâm lý người làm.',
      bullets: [
        'Hiểu rõ bằng tiếng Việt dễ hiểu: ADKAR là gì? Kotter là gì? Có cần đi kèm nhau không?',
        'Nắm chắc Ma trận RACI và khung tổng quát áp dụng cho MỌI quy trình (không chỉ bán trú)',
        'Tự xây dựng Bộ Quy tắc Văn hóa số đo được theo khung 5 thành phần độc lập',
      ],
      note: 'Buổi 2 tập trung hoàn toàn vào con người và cách phối hợp trong nhà trường.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Bốn nhóm rào cản khi thay đổi cách làm tại trường',
      takeaway: 'Trước khi trách giáo viên "ngại đổi mới", hãy kiểm tra xem quy trình có đang bắt họ làm gấp đôi không.',
      pedagogy: {
        concept: 'Rào cản thay đổi là những nguyên nhân thực tế khiến giáo viên chần chừ trước công cụ mới. Có 4 nhóm: Nhận thức (chưa thấy ích lợi), Thói quen giấy (phải làm 2 lần), Chênh lệch kỹ năng (sợ bấm nhầm), Hạ tầng (mạng yếu, phần mềm rời rạc).',
        example: 'Cô H (52 tuổi) phản đối sổ điểm điện tử. Hỏi kỹ mới biết: nhập lên phần mềm xong tổ vẫn bắt nộp thêm file Excel và in giấy ký -> cô mất gấp đôi thời gian. Nguyên nhân gốc là "Thói quen giấy / làm trùng", KHÔNG PHẢI do tuổi tác.',
        theory: 'Ý nghĩa lý thuyết: Gọi đúng tên rào cản gốc rễ giúp Hiệu trưởng giải quyết đúng chỗ (bỏ sổ giấy trùng, kèm 1-1) thay vì ban hành mệnh lệnh hành chính gây căng thẳng.',
      },
      bullets: [],
      note: 'Nhấn mạnh: Tuyệt đối không gán nhãn "giáo viên lớn tuổi nên ngại công nghệ".',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Mô hình ADKAR là gì? (Dùng ĐỘC LẬP cho từng cá nhân)',
      takeaway: 'ADKAR giống như 5 bậc cầu thang giúp một giáo viên đi từ "chưa hiểu" đến "tự làm thành thạo".',
      pedagogy: {
        concept: 'ADKAR là từ ghép 5 bước thay đổi của MỘT CÁ NHÂN: A (Nhận thức: hiểu vì sao đổi) → D (Mong muốn: thấy có lợi nên muốn làm) → K (Kiến thức: biết cách bấm) → A (Khả năng: tự làm được thực tế) → R (Củng cố: giữ nếp lâu dài).',
        example: 'Thầy B đã hiểu vì sao cần nhập học bạ số (qua A) và rất muốn bỏ sổ giấy (qua D), nhưng chưa biết chỗ bấm ký số -> Thầy B đang đứng ở bậc K (Kiến thức). Chỉ cần gửi video 2 phút hướng dẫn đúng thao tác ký số, không cần thuyết phục thêm.',
        theory: 'Ý nghĩa lý thuyết: Phải hỗ trợ ĐÚNG bậc mà giáo viên đang vướng. Nếu người ta chưa thấy lợi ích (vướng D) mà ép đi học thao tác (K) thì học xong họ vẫn không dùng.',
      },
      bullets: [],
      table: {
        headers: ['Bậc ADKAR', 'Câu hỏi trong đầu giáo viên', 'Cách hỗ trợ đúng chỗ (áp dụng mọi tình huống)'],
        rows: [
          ['A · Nhận thức', '"Cách cũ đang ổn, sao phải đổi?"', 'Cho thấy rõ thời gian/công sức đang bị lãng phí do làm lặp lại'],
          ['D · Mong muốn', '"Đổi xong tôi có nhẹ việc hơn không?"', 'Bỏ ngay 1 biểu mẫu giấy trùng để giáo viên thấy lợi ích thật'],
          ['K · Kiến thức', '"Bấm vào đâu, làm theo bước nào?"', 'Hướng dẫn ngắn 2–3 phút, tờ hướng dẫn có ảnh chụp từng bước'],
          ['A · Khả năng', '"Tôi sợ bấm nhầm hỏng dữ liệu!"', 'Cho tập thử trên bản nháp, bố trí đồng nghiệp ngồi kèm 1-1'],
          ['R · Củng cố', '"Tháng sau có bắt làm lại giấy không?"', 'Ghi nhận kịp thời và kiên quyết không thu lại sổ giấy trùng'],
        ],
      },
      note: 'Nhắc học viên: Dùng ADKAR như một bộ câu hỏi trò chuyện chân thành với 1 cá nhân.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Mô hình 8 bước Kotter là gì? (Dùng ĐỘC LẬP cho toàn trường)',
      takeaway: 'Nếu ADKAR dành cho 1 người, thì Kotter là "bản đồ 3 chặng đường" để Hiệu trưởng dẫn dắt cả tập thể nhà trường.',
      pedagogy: {
        concept: 'Mô hình Kotter gồm 8 bước chia gọn thành 3 giai đoạn: GĐ 1 Tạo tâm thế (nêu rõ vì sao cần đổi, lập nhóm nòng cốt, đặt mục tiêu rõ) → GĐ 2 Tạo đà (truyền thông, tháo rào cản, tạo thắng lợi nhanh 30 ngày) → GĐ 3 Giữ nếp (nhân rộng và đưa thành quy chế).',
        example: 'Triển khai Học bạ số toàn trường: (GĐ 1) Họp chỉ rõ mỗi năm mất 200 giờ viết tay, chọn 5 GV làm nhóm nòng cốt. (GĐ 2) Thí điểm 1 khối trong 30 ngày, bỏ hẳn bản in nháp để cả trường thấy nhẹ việc. (GĐ 3) Nhân ra toàn trường và ghi vào quy chế.',
        theory: 'Ý nghĩa lý thuyết: Đổi mới toàn trường cần có bước tạo niềm tin sớm (Thắng lợi nhanh 30 ngày). Đừng đặt mục tiêu quá lớn ngay lập tức rồi bỏ dở giữa chừng.',
      },
      bullets: [],
      note: 'Giải thích thật gọn 3 giai đoạn để giáo viên dễ nhớ, không cần học thuộc lòng 8 bước tiếng Anh.',
    },
    {
      kicker: 'BUỔI 2 · TÁCH RÕ ĐỘC LẬP',
      title: 'ADKAR và Kotter có nhất quyết phải đi kèm nhau không?',
      takeaway: 'KHÔNG bắt buộc! Đây là 2 công cụ độc lập — tùy việc của trường mà chọn đúng 1 công cụ cho gọn.',
      bullets: [
        'Đừng máy móc ghép cả hai vào những việc nhỏ — sẽ gây rối và mất thời gian lập kế hoạch.',
        'Chọn theo quy mô: Việc của vài cá nhân dùng riêng ADKAR; việc triển khai cả trường dùng riêng Kotter.',
      ],
      table: {
        headers: ['Tình huống tại trường bạn', 'Nên dùng công cụ nào?', 'Cách làm gọn nhẹ nhất'],
        rows: [
          ['Hỗ trợ 1–3 giáo viên hoặc 1 tổ chuyên môn đang ngại dùng phần mềm', 'Chỉ dùng ADKAR (độc lập)', 'Hỏi xem đang vướng bậc nào (A-D-K-A-R) rồi hỗ trợ đúng 1 việc trong 7 ngày'],
          ['Triển khai 1 quy trình mới toàn trường (Học bạ số, eOffice, Kho học liệu)', 'Chỉ dùng Kotter (độc lập)', 'Lập nhóm nòng cốt 3–5 người, chọn 1 thắng lợi nhanh 30 ngày có số đo rồi nhân rộng'],
          ['Đề án chuyển đổi số tổng thể kéo dài cả năm học', 'Mới cần kết hợp cả hai', 'Kotter vẽ lộ trình toàn trường; khi gặp giáo viên vướng thì lấy ADKAR hỗ trợ riêng'],
        ],
      },
      note: 'Trả lời trực diện câu hỏi phổ biến của học viên: hoàn toàn có thể tách riêng ADKAR và Kotter.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Ma trận RACI là gì?',
      takeaway: 'RACI là "bảng phân công minh bạch" để mọi người biết rõ: Ai làm, Ai chịu trách nhiệm cuối, Ai góp ý, Ai chỉ cần biết.',
      pedagogy: {
        concept: 'RACI là bảng có Hàng = các đầu việc, Cột = các chức danh trong trường. Mỗi ô điền 1 chữ: R (Người trực tiếp làm), A (Người chịu trách nhiệm cuối cùng & ký duyệt), C (Người được hỏi ý kiến trước), I (Người được báo kết quả sau).',
        example: 'Đầu việc "Ký số Học bạ cuối năm": Giáo viên nhập điểm là R (người làm); Tổ trưởng kiểm tra chéo là C (tham vấn); Hiệu trưởng ký duyệt ban hành là A (chịu trách nhiệm cuối); Phụ huynh nhận kết quả là I (được thông báo).',
        theory: 'Ý nghĩa lý thuyết: Quy tắc vàng của RACI là MỖI ĐẦU VIỆC CHỈ CÓ ĐÚNG 1 CHỮ A. Có 2 chữ A sẽ đùn đẩy ("tưởng anh kia làm"); không có chữ A thì việc bị bỏ quên.',
      },
      bullets: [],
      note: 'Dùng câu hỏi nhanh: Nếu 1 việc có cả Hiệu trưởng và PHT cùng là A thì chuyện gì xảy ra?',
    },
    {
      kicker: 'BUỔI 2 · KHUNG TỔNG QUÁT RACI',
      title: 'Nếu không làm RACI bán trú, tôi lập RACI cho việc khác thế nào?',
      takeaway: 'Chỉ cần dùng đúng Khung 4 bước tổng quát dưới đây, bạn lập được RACI cho BẤT KỲ quy trình nào tại trường.',
      bullets: [
        'Bước 1: Chọn 1 quy trình đang dễ rối (Học bạ số, Coi thi, Tuyển sinh, Quản lý thiết bị, Ngoại khóa, Bán trú...).',
        'Bước 2: Chia quy trình thành 5 bước theo trình tự thời gian (Chuẩn bị → Làm → Rà soát → Phê duyệt → Lưu/Công bố) làm 5 HÀNG.',
        'Bước 3: Điền 5 chức danh tham gia (HT, PHT, TTCM, GV, Văn thư/Kế toán/Thiết bị...) làm 5 CỘT — ghi chức danh, không ghi tên riêng.',
        'Bước 4: Điền R-A-C-I và kiểm tra 3 quy tắc vàng: Đúng 1 chữ A/hàng · Ít nhất 1 chữ R/hàng · Chữ A thuộc người có thẩm quyền ký duyệt.',
      ],
      table: {
        headers: ['Quy trình tự chọn', '5 bước khung chuẩn', 'Gợi ý phân vai nhanh'],
        rows: [
          ['Học bạ số', 'Khởi tạo → Nhập → Rà soát → Ký số → Lưu CSDL', 'GV (R), TTCM (C), PHT/HT (A), PH (I)'],
          ['Kiểm tra & Coi thi', 'Ra đề → Phân phòng → Coi thi → Chấm/Nhập → Công bố', 'GV (R), TTCM (C), PHT (A), HT (I)'],
          ['Tuyển sinh đầu cấp', 'Thông báo → Nhận hồ sơ → Đối chiếu → Duyệt → Xếp lớp', 'Tổ TS/VT (R), PHT (C), HT (A), PH (I)'],
          ['Quản lý thiết bị', 'Kiểm kê → Đề xuất mua → Nhập kho → Mượn/trả → Thanh lý', 'Thiết bị/KT (R), TTCM (C), HT (A), GV (I)'],
        ],
      },
      note: 'Hướng dẫn học viên: trên Lab L02 đã có sẵn hộp chọn các khung quy trình này và cả khung trống để tự gõ.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM CĂN BẢN 5',
      title: 'Quy tắc Văn hóa số là gì? Khung 5 thành phần tự soạn độc lập',
      takeaway: 'Văn hóa số KHÔNG PHẢI nội quy xử phạt — đó là bản thỏa thuận chung giúp thầy cô bớt áp lực tin nhắn ngoài giờ.',
      pedagogy: {
        concept: 'Quy tắc Văn hóa số là 5–7 thỏa thuận ngắn gọn do tập thể trường cùng thống nhất về giờ nhắn tin, kênh gửi tài liệu, cách họp trực tuyến và bảo mật thông tin học sinh.',
        example: 'Viết SAI (khẩu hiệu): "Mọi người nhắn tin văn minh". Viết ĐÚNG (đủ 5 thành phần): "[Nhóm Zalo Công vụ] chỉ gửi tin từ [07:00–20:00]; [tài liệu gửi kèm link Drive]; [việc khẩn gọi điện trực tiếp] cho trực ban; [PHT] nhắc cuối tuần."',
        theory: 'Ý nghĩa lý thuyết: Một quy tắc chỉ thực hiện được khi kiểm tra được "đã làm hay chưa" (có Kênh + Giờ + Việc làm cụ thể + Ngoại lệ khẩn cấp + Người duy trì). Có thể xây dựng hoàn toàn độc lập với ADKAR và Kotter.',
      },
      bullets: [],
      note: 'Cho học viên dùng công thức 5 thành phần viết thử ngay 1 quy tắc cho nhóm Zalo của trường mình.',
    },
    {
      kicker: 'BUỔI 2 · LƯU Ý PHÁP LÝ',
      title: 'Bồi dưỡng đội ngũ theo TT 18/2026 (Hiểu đúng để không làm sai)',
      takeaway: 'Tổ chức kèm cặp 15 phút mỗi tuần tại tổ chuyên môn hiệu quả hơn hẳn tập huấn lý thuyết cả ngày.',
      bullets: [
        'Điểm cần hiểu đúng: TT 18/2026 quy định 6 miền, 20 năng lực, 3 mức — KHÔNG quy định tỷ lệ cứng 15-20% / 60-70% / 10-15%.',
        'Cách làm nhân văn: Để giáo viên tự đăng ký kỹ năng cần học; lập nhóm nòng cốt quay video ngắn 2–3 phút và kèm 1-1 ngay tại tổ.',
        'Tuyệt đối không công khai danh sách "giáo viên yếu công nghệ" trước hội đồng.',
      ],
      note: 'Đính chính rõ sai lầm thường gặp khi áp dụng TT 18/2026.',
    },
    {
      kicker: 'BUỔI 2 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P2 & 3 điều ghi nhớ',
      takeaway: 'Áp dụng ngay khung tổng quát vào đúng quy trình mà trường bạn đang cần giải quyết nhất.',
      bullets: [
        'Thực hành 1 (Lab L02): Chọn khung quy trình bất kỳ (Học bạ số, Coi thi, Tuyển sinh, Thiết bị hoặc tự nhập) để lập Ma trận RACI chuẩn 1 chữ A.',
        'Thực hành 2 (5 mức độ AI Buổi 2): Chọn làm độc lập ADKAR, Kotter, RACI hoặc Bộ Quy tắc Văn hóa số theo tham số của trường bạn.',
        '3 điều nhớ ngay: (1) ADKAR cho cá nhân, Kotter cho toàn trường — dùng độc lập được; (2) Mỗi việc RACI chỉ đúng 1 chữ A; (3) Quy tắc Văn hóa số phải đo được (có kênh, giờ, ngoại lệ).',
      ],
      note: 'Mời học viên mở Lab L02 và thử nút chọn khung quy trình tổng quát.',
    },
  ],

  // =========================================================================
  // BUỔI 3 (NGÀY 2 - SÁNG): ĐIỀU HÀNH SỐ TINH GỌN
  // =========================================================================
  b3: [
    {
      kicker: 'NGÀY 2 · BUỔI 3 · MỞ ĐẦU',
      title: 'Điều hành số tinh gọn: Kanban, SOP, KPI & Báo cáo một lần',
      takeaway: 'Mục tiêu lớn nhất của quản trị tinh gọn là chấm dứt cảnh giáo viên phải nộp cùng một số liệu qua 3–4 biểu mẫu.',
      bullets: [
        'Hiểu dễ dàng 4 công cụ điều hành phổ biến: Kanban, SOP, KPI và Báo cáo không nhập lại',
        'Biết cách áp dụng chữ ký số & hồ sơ điện tử theo Thông tư 15/2026',
        'Sản phẩm đầu ra (P3): Bảng Kanban tuần + Mẫu báo cáo 1 lần + 1 SOP ngắn + KPI trước/sau',
      ],
      note: 'Giải thích trước với học viên: Kanban, SOP, KPI nghe có vẻ "tây", nhưng thực chất rất gần gũi với công việc hằng ngày ở trường.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Điều hành số tinh gọn (Nhập 1 lần – Dùng nhiều nơi) là gì?',
      takeaway: 'Tinh gọn không phải là cắt bớt chất lượng, mà là cắt bỏ các bước chép tay, in lại, gửi trùng không tạo ra giá trị.',
      pedagogy: {
        concept: '"Nhập 1 lần – Dùng nhiều nơi" nghĩa là số liệu chỉ nhập đúng 1 lần vào một biểu mẫu chuẩn; từ đó tự động tổng hợp ra báo cáo tuần, báo cáo tháng và báo cáo gửi Phòng/Sở.',
        example: 'Trước đây: 5 tổ trưởng nhắn kết quả tuần lên Zalo -> PHT mất 2 tiếng gõ lại vào Word -> cuối tháng lại cộng tay lần nữa. Cách tinh gọn: 5 tổ điền 1 Google Form (mất 2 phút) -> bảng tính tự cộng tổng và chỉ rõ tổ nào chưa nộp.',
        theory: 'Ý nghĩa lý thuyết: Giảm gánh nặng hành chính giúp Ban Giám hiệu và Tổ trưởng có thêm thời gian cho công tác chuyên môn và dự giờ hỗ trợ giáo viên.',
      },
      bullets: [],
      note: 'Gợi ý học viên kể 1 loại báo cáo ở trường mình hiện đang phải tổng hợp thủ công vất vả nhất.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Bảng Kanban là gì?',
      takeaway: 'Kanban đơn giản là "cái bảng chia 3 cột: Việc cần làm – Đang làm – Đã xong" để ai nhìn vào cũng biết tiến độ.',
      pedagogy: {
        concept: 'Kanban (tiếng Nhật nghĩa là "tấm bảng trực quan") chia công việc thành các thẻ nhỏ đặt trên 3 cột chính: (1) Cần làm, (2) Đang làm, (3) Đã xong. Mỗi thẻ ghi rõ: Tên việc, Người phụ trách và Hạn hoàn thành.',
        example: 'Bảng công tác tuần của Ban Giám hiệu có 8 thẻ việc. Nhìn cột "Đang làm" thấy thẻ "Duyệt đề kiểm tra giữa kỳ" đã quá hạn 2 ngày -> PHT biết ngay cần đôn đốc đúng 1 việc đó thay vì hỏi dồn cả 8 việc.',
        theory: 'Ý nghĩa lý thuyết: Kanban giúp minh bạch khối lượng việc, tránh quá tải cùng lúc (không để 1 người ôm quá nhiều thẻ ở cột Đang làm) và không bỏ sót việc giao miệng.',
      },
      bullets: [],
      note: 'Nhấn mạnh: Có thể làm Kanban trên Trello, Google Sheets, hoặc thậm chí bảng giấy dán note ở phòng hội đồng.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Quy trình chuẩn (SOP) là gì?',
      takeaway: 'SOP giống như "công thức nấu ăn từng bước" cho một việc lặp đi lặp lại ở trường.',
      pedagogy: {
        concept: 'SOP (Standard Operating Procedure – Quy trình thao tác chuẩn) là bản hướng dẫn ngắn 1 trang ghi rõ: Bước 1 làm gì → Bước 2 ai duyệt → Hạn chót khi nào → Nếu có sự cố thì xử lý ra sao.',
        example: 'SOP nộp báo cáo tuần (5 bước): Thứ 5 (16h) Tổ trưởng điền Form → Thứ 6 (8h) hệ thống tự tổng hợp → Thứ 6 (9h) PHT kiểm tra tổ thiếu → Thứ 6 (10h) xuất bản nháp trình HT → Thứ 6 (14h) lưu thư mục chung.',
        theory: 'Ý nghĩa lý thuyết: Có SOP thì công việc không bị phụ thuộc vào 1 cá nhân. Khi văn thư hay tổ trưởng nghỉ phép, người thay thế chỉ cần nhìn bản 1 trang là làm đúng chuẩn ngay.',
      },
      bullets: [],
      note: 'Khuyến khích mỗi trường chỉ cần viết SOP cho 3–5 việc lặp lại nhiều nhất, mỗi SOP gói gọn trong 1 trang A4.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Chỉ số KPI là gì? & Cách tránh KPI hình thức',
      takeaway: 'KPI tốt đo "công việc có nhẹ đi và tốt lên không", tuyệt đối không đo "ai đăng nhập nhiều lần hơn".',
      pedagogy: {
        concept: 'KPI (Chỉ số đo lường kết quả chính) là con số cụ thể giúp kiểm chứng việc đổi mới có hiệu quả thật hay không. Một KPI chuẩn luôn có: Tên chỉ số, Cách đo, Con số trước khi đổi và Con số mục tiêu.',
        example: 'KPI SAI (hình thức): "100% giáo viên đăng nhập phần mềm mỗi ngày" (dễ dẫn tới bấm cho có). KPI ĐÚNG (thực chất): "Thời gian tổng hợp báo cáo tuần giảm từ 120 phút xuống dưới 20 phút; tỷ lệ nộp đúng hạn đạt 5/5 tổ".',
        theory: 'Ý nghĩa lý thuyết: Đo đúng thì người làm thấy được ích lợi thật và tự giác tham gia; đo hình thức sẽ tạo áp lực giả và khiến giáo viên tìm cách đối phó.',
      },
      bullets: [],
      note: 'Hỏi lớp: Ở trường thầy cô có thước đo nào đang mang tính hình thức cần bỏ không?',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM CĂN BẢN 5',
      title: 'Văn phòng điện tử (eOffice) & Chữ ký số theo TT 15/2026',
      takeaway: 'Chữ ký số có giá trị pháp lý tương đương chữ ký tay và con dấu đỏ — giúp chấm dứt cảnh chạy đi xin ký giấy.',
      pedagogy: {
        concept: 'Văn phòng điện tử (eOffice) là nơi tiếp nhận, trình ký, ban hành và lưu trữ công văn trên mạng. Chữ ký số là chữ ký điện tử được mã hóa gắn với cá nhân/nhà trường, không thể giả mạo hay sửa nội dung sau khi ký.',
        example: 'Trước đây: Văn thư in công văn, chờ Hiệu trưởng đi họp về ký, đóng dấu, scan rồi gửi lại. Nay: Văn thư trình trên hệ thống -> Hiệu trưởng kiểm tra và ký số trên máy tính/điện thoại trong 1 phút -> ban hành ngay.',
        theory: 'Ý nghĩa lý thuyết: Theo Điều 21 Thông tư 15/2026/TT-BGDĐT, hồ sơ quản lý nhà trường sử dụng dạng điện tử là chủ yếu; khi đã ký số đúng quy định thì không phải in thêm bản giấy lưu trùng.',
      },
      bullets: [],
      note: 'Nhấn mạnh căn cứ TT 15/2026 để Ban Giám hiệu yên tâm mạnh dạn bỏ in giấy trùng.',
    },
    {
      kicker: 'BUỔI 3 · ÁP DỤNG THEO CẤP HỌC',
      title: 'Ví dụ điều hành tinh gọn tại 4 cấp học',
      takeaway: 'Bắt đầu từ 1 việc lặp lại hằng tuần tại trường mình để thấy ngay kết quả.',
      bullets: [],
      table: {
        headers: ['Cấp học', 'Việc nên tinh gọn trước tiên', 'Thước đo KPI trước / sau gợi ý'],
        rows: [
          ['Mầm non', 'Báo cáo suất ăn bán trú & theo dõi trẻ đi học buổi sáng', 'Giảm thời gian chốt suất ăn từ 45 phút xuống 10 phút trước 8h30'],
          ['Tiểu học', 'Nộp kế hoạch tuần của 5 khối & tổng hợp sinh hoạt chuyên môn', '5/5 khối nộp 1 biểu mẫu duy nhất; bỏ gõ lại từ Zalo'],
          ['THCS', 'Báo cáo tuần tổ chuyên môn & lịch dự giờ thao giảng', 'Giảm thời gian PHT tổng hợp từ 120 phút xuống 20 phút/tuần'],
          ['THPT', 'Theo dõi tiến độ hồ sơ thi tốt nghiệp & công tác chủ nhiệm', '100% lớp cập nhật trên 1 bảng chung, nhìn rõ lớp còn thiếu minh chứng'],
        ],
      },
      note: 'Cho học viên chọn 1 dòng gần nhất với đơn vị mình để thực hành trên Lab L03 & L04.',
    },
    {
      kicker: 'BUỔI 3 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P3 & 3 điều ghi nhớ',
      takeaway: 'Trực tiếp trải nghiệm Kanban và Báo cáo tuần không nhập lại ngay trên trình duyệt.',
      bullets: [
        'Thực hành 1 (Lab L03): Tạo bảng Kanban 3 cột cho công tác tuần của trường bạn.',
        'Thực hành 2 (Lab L04): Thử hệ thống Báo cáo tuần tự cộng tổng, tự báo lỗi và tách riêng tổ chưa nộp.',
        '3 điều nhớ ngay: (1) Kanban giúp nhìn rõ việc tắc; (2) SOP 1 trang giúp việc không lệ thuộc cá nhân; (3) KPI đo giảm tải thật, không đo lượt đăng nhập.',
      ],
      note: 'Hướng dẫn học viên hoàn thành Lab L03, L04 và tải CSV làm minh chứng P3.',
    },
  ],

  // =========================================================================
  // BUỔI 4 (NGÀY 2 - CHIỀU): QUẢN TRỊ DỮ LIỆU SẠCH & AN TOÀN THÔNG TIN
  // =========================================================================
  b4: [
    {
      kicker: 'NGÀY 2 · BUỔI 4 · MỞ ĐẦU',
      title: 'Dữ liệu sạch, Phân quyền & An toàn thông tin nhà trường',
      takeaway: 'Dữ liệu sạch giúp máy tính làm thay việc cộng trừ; bảo mật tốt giúp bảo vệ cả học sinh lẫn uy tín nhà trường.',
      bullets: [
        'Biết cách nhận diện và sửa 4 lỗi làm hỏng bảng tính Excel/Google Sheets',
        'Hiểu rõ Phân quyền tối thiểu, Ẩn danh dữ liệu (Luật 91/2025), Xác thực 2 lớp (2FA) và Sao lưu 3-2-1',
        'Sản phẩm đầu ra (P4): Tệp dữ liệu sạch + Ma trận phân quyền + Danh mục kiểm tra xử lý sự cố',
      ],
      note: 'Buổi 4 có nhiều kỹ năng thiết thực bảo vệ trực tiếp tài khoản và dữ liệu của mỗi giáo viên.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Dữ liệu sạch (Bảng tính chuẩn) là gì?',
      takeaway: 'Bảng tính đẹp mắt để in (gộp nhiều ô, nhiều dòng tiêu đề) thường lại là bảng tính "bẩn" khiến máy không tính được.',
      pedagogy: {
        concept: 'Dữ liệu sạch là bảng tính mà mỗi cột chỉ chứa 1 loại thông tin duy nhất, mỗi dòng là 1 bản ghi, không gộp ô (Merge cells) và thống nhất một định dạng ngày/số từ trên xuống dưới.',
        example: 'Lỗi hay gặp: Cột "Ngày sinh" người gõ 5/3/2015, người gõ 05-03-15; cột "Điểm" gõ lẫn "8,5 điểm" thay vì chỉ gõ số 8.5 -> công thức SUM/AVERAGE báo lỗi. Khi chuẩn hóa sạch, chỉ mất 3 giây để máy tự lọc và vẽ biểu đồ.',
        theory: 'Ý nghĩa lý thuyết: Quy tắc "Rác vào thì rác ra" — dữ liệu đầu vào sạch và chuẩn là điều kiện tiên quyết để dùng bảng tính tự động, Dashboard hay AI phân tích.',
      },
      bullets: [],
      note: 'Nhắc giáo viên 4 lỗi phổ biến: Gộp ô, thừa dấu cách, lẫn chữ vào ô số, sai định dạng ngày.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Phân quyền truy cập tối thiểu là gì?',
      takeaway: 'Không nên mở quyền "Bất kỳ ai có đường link đều sửa được" cho các tệp danh sách của nhà trường.',
      pedagogy: {
        concept: 'Phân quyền tối thiểu nghĩa là: Ai cần xem thì chỉ cấp quyền Xem (Viewer); ai cần góp ý thì cấp quyền Nhận xét (Commenter); chỉ đúng người phụ trách mới được cấp quyền Chỉnh sửa (Editor).',
        example: 'Bảng tổng hợp thi đua toàn trường: Giáo viên các tổ được quyền Xem để đối chiếu; Tổ trưởng được quyền Nhận xét nếu thấy sai sót; chỉ PHT phụ trách mới có quyền Chỉnh sửa bản gốc -> không bao giờ lo ai đó lỡ tay xóa mất công thức.',
        theory: 'Ý nghĩa lý thuyết: Phân quyền đúng vừa bảo mật dữ liệu (theo Điều 22 TT 70/2026 về học bạ số), vừa chống mất mát dữ liệu do thao tác nhầm, đồng thời quy rõ trách nhiệm khi có thay đổi.',
      },
      bullets: [],
      note: 'Nhắc thêm: Khi giáo viên chuyển công tác hoặc thôi giữ chức vụ, cần thu hồi quyền chỉnh sửa ngay.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Khử nhận dạng (Ẩn danh dữ liệu) là gì?',
      takeaway: 'Chỉ đổi tên thành "HS01" chưa chắc đã ẩn danh nếu trong bảng vẫn còn ngày sinh và lớp học.',
      pedagogy: {
        concept: 'Khử nhận dạng là xóa bỏ hoặc che đi mọi thông tin có thể lần ngược ra danh tính thật của một học sinh hoặc giáo viên (Họ tên, Ngày sinh, SĐT, CCCD, địa chỉ, ảnh) trước khi phân tích tổng hợp hoặc đưa vào AI.',
        example: 'Muốn nhờ AI phân tích nguyên nhân học sinh lớp 9A yếu môn Toán: Xóa cột Họ tên, Ngày sinh, SĐT phụ huynh; chỉ giữ cột Mã ngẫu nhiên (A01, A02...), Điểm giữa kỳ, Số buổi nghỉ, Nhóm lỗi hay sai.',
        theory: 'Ý nghĩa lý thuyết: Theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, nhà trường chỉ được xử lý dữ liệu đúng mục đích và phải ẩn danh khi phân tích thống kê hoặc dùng công cụ bên ngoài.',
      },
      bullets: [],
      note: 'Học viên sẽ thực hành trực tiếp công cụ phát hiện và che dữ liệu nhạy cảm ở Lab L06.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Xác thực 2 lớp (2FA / MFA) là gì?',
      takeaway: 'Hãy hình dung tài khoản nhà trường như két sắt: có thêm 2FA là lắp thêm ổ khóa thứ 2 ngay trên điện thoại của bạn.',
      pedagogy: {
        concept: 'Xác thực 2 lớp (2FA) nghĩa là ngoài Mật khẩu (thứ bạn nhớ), khi đăng nhập trên máy lạ còn phải nhập thêm mã 6 số gửi về điện thoại (thứ bạn cầm trên tay).',
        example: 'Kẻ xấu lừa lấy được mật khẩu Facebook hoặc email của trường. Nếu trường đã bật 2FA, kẻ xấu vẫn bị chặn đứng ở bước hỏi mã 6 số trên điện thoại Hiệu trưởng/Admin -> bảo vệ toàn vẹn trang thông tin của trường.',
        theory: 'Ý nghĩa lý thuyết: 2FA ngăn chặn hơn 90% nguy cơ chiếm đoạt tài khoản. Bắt buộc bật 2FA cho các tài khoản trọng yếu: Email công vụ, Fanpage/Website trường, hệ thống Học bạ số và phần mềm kế toán.',
      },
      bullets: [],
      note: 'Hỏi nhanh lớp: Thầy cô nào đã bật xác thực 2 lớp cho Gmail và Zalo của mình rồi?',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 5',
      title: 'Nguyên tắc sao lưu 3-2-1 là gì?',
      takeaway: 'Đừng để toàn bộ hồ sơ 5 năm của trường chỉ nằm trong duy nhất 1 chiếc máy tính ở phòng văn thư.',
      pedagogy: {
        concept: 'Nguyên tắc 3-2-1 cực dễ nhớ: Giữ ít nhất 3 bản sao dữ liệu quan trọng → Lưu trên 2 loại thiết bị khác nhau (VD: máy tính + ổ cứng rời) → Có ít nhất 1 bản lưu ở nơi khác (VD: đám mây Google Drive/OneDrive có mật khẩu).',
        example: 'Hồ sơ kế toán và học bạ số: Bản 1 trên máy văn phòng, Bản 2 chép vào ổ cứng rời cất tủ khóa mỗi cuối tháng, Bản 3 đồng bộ lên thư mục đám mây có 2FA. Nếu máy văn phòng hỏng ổ cứng hay nhiễm virus mã hóa, vẫn khôi phục đủ 100%.',
        theory: 'Ý nghĩa lý thuyết: Sao lưu chỉ có giá trị khi định kỳ mở thử để kiểm tra tệp có đọc được không (không đợi đến lúc mất dữ liệu mới biết bản sao bị hỏng).',
      },
      bullets: [],
      note: 'Đây là quy tắc vàng cho Văn thư, Kế toán và Ban Giám hiệu.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM CĂN BẢN 6',
      title: 'Lừa đảo trực tuyến (Phishing) & 4 bước xử lý sự cố',
      takeaway: 'Kẻ gian thường đánh vào tâm lý vội vàng ("khẩn cấp", "nhận trợ cấp", "tài khoản sắp bị khóa").',
      pedagogy: {
        concept: 'Phishing (lừa đảo giả mạo) là việc kẻ xấu gửi tin nhắn, email hoặc đường link giả danh cơ quan nhà nước, ngân hàng hay lãnh đạo để dụ người dùng bấm vào và nhập mật khẩu hoặc mã OTP.',
        example: 'Nhận tin nhắn "Sở GD gửi danh sách khen thưởng, bấm link xem ngay" nhưng địa chỉ web lạ hoắc -> TUYỆT ĐỐI KHÔNG BẤM, gọi điện xác minh trực tiếp. Nếu lỡ bấm: (1) Ngắt mạng máy đó → (2) Đổi mật khẩu ngay trên máy khác → (3) Báo quản trị viên → (4) Ghi lại bằng chứng.',
        theory: 'Ý nghĩa lý thuyết: Không ai miễn nhiễm hoàn toàn với lừa đảo; điều quan trọng là có sẵn quy trình 4 bước xử lý bình tĩnh và không giấu sự cố.',
      },
      bullets: [],
      note: 'Nhắc giáo viên cảnh giác cả thủ đoạn giả giọng nói/video (Deepfake) mượn tiền qua Zalo.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P4 & 3 điều ghi nhớ',
      takeaway: 'Trực tiếp làm sạch bảng dữ liệu bẩn và rà soát rủi ro bảo mật ngay trên trình duyệt.',
      bullets: [
        'Thực hành 1 (Lab L05): Làm sạch bảng dữ liệu mẫu bị lỗi gộp ô, sai ngày, trùng lặp và xuất tệp chuẩn.',
        'Thực hành 2 (Lab L06): Kiểm tra độ an toàn văn bản & lập ma trận phân quyền, kế hoạch sao lưu 3-2-1.',
        '3 điều nhớ ngay: (1) Bảng tính sạch không gộp ô; (2) Phân quyền tối thiểu & ẩn danh trước khi chia sẻ; (3) Bật 2FA và sao lưu 3-2-1 cho dữ liệu quan trọng.',
      ],
      note: 'Hướng dẫn học viên mở Lab L05, L06 và hoàn thiện minh chứng P4.',
    },
  ],

  // =========================================================================
  // BUỔI 5 (NGÀY 3 - SÁNG): AI TẠO SINH, CÂU LỆNH R-C-T-I-F & SỔ TAY PHÁP QUY
  // =========================================================================
  b5: [
    {
      kicker: 'NGÀY 3 · BUỔI 5 · MỞ ĐẦU',
      title: 'AI tạo sinh, Viết câu lệnh chuẩn & Sổ tay pháp quy điện tử',
      takeaway: 'Coi AI như một "người trợ lý mới vào nghề": viết rất nhanh nhưng cần giao việc rõ ràng và phải kiểm tra lại.',
      bullets: [
        'Hiểu đúng bản chất AI tạo sinh (ChatGPT, Gemini) và hiện tượng "Ảo giác AI"',
        'Nắm chắc công thức viết câu lệnh 5 phần (R-C-T-I-F) để AI trả lời trúng ý ngay lần đầu',
        'Biết dùng AI có căn cứ (NotebookLM) để tra cứu văn bản pháp quy không bịa số hiệu',
      ],
      note: 'Mở đầu Ngày 3 bằng cách giải thích AI thật gần gũi, không dùng thuật toán hay từ ngữ kỹ thuật.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM CĂN BẢN 1',
      title: 'AI tạo sinh (ChatGPT, Gemini) thực chất hoạt động thế nào?',
      takeaway: 'AI dự đoán từ tiếp theo hợp lý nhất chứ KHÔNG tự biết đúng – sai như con người.',
      pedagogy: {
        concept: 'AI tạo sinh (như ChatGPT, Gemini) là phần mềm đã đọc khối lượng lớn văn bản để học cách viết trôi chảy. Khi bạn hỏi, nó ghép câu trả lời nghe rất tự nhiên nhưng KHÔNG tự đi xác minh sự thật.',
        example: 'Nhờ AI: "Viết dự thảo thư mời phụ huynh dự họp đầu năm, giọng ấm áp, dưới 150 từ" -> AI làm cực tốt trong 10 giây. Nhưng hỏi AI: "Hôm nay trường tôi có bao nhiêu học sinh nghỉ học?" -> AI không biết và dễ đoán mò.',
        theory: 'Ý nghĩa lý thuyết: Dùng AI làm người viết bản nháp, gợi ý ý tưởng, tóm tắt văn bản đã cung cấp; con người luôn giữ vai trò kiểm tra số liệu, bối cảnh và ký duyệt cuối cùng.',
      },
      bullets: [],
      note: 'Cách ví von dễ hiểu nhất: AI là "thư ký tập sự đánh máy cực nhanh nhưng cần sếp giao đầu bài rõ và đọc duyệt lại".',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Ảo giác AI (Hallucination) là gì?',
      takeaway: 'Ảo giác là khi AI tự tin viết ra một thông tin sai hoặc không hề tồn tại (như bịa số hiệu Thông tư).',
      pedagogy: {
        concept: 'Ảo giác AI là lỗi rất hay gặp: vì AI luôn cố trả lời trôi chảy, khi thiếu thông tin thật nó có thể "tự bịa" ra số văn bản, điều khoản, trích dẫn hoặc số liệu nghe rất giống thật.',
        example: 'Hỏi ChatGPT: "Nêu quy định về học bạ số theo Thông tư 99/2024". AI có thể tự bịa ra Điều 1, Điều 2 nghe rất chuyên nghiệp dù Thông tư đó không hề tồn tại (văn bản đúng hiện nay là Thông tư 70/2026/TT-BGDĐT).',
        theory: 'Ý nghĩa lý thuyết: Tuyệt đối KHÔNG chép nguyên văn trích dẫn pháp lý hay số liệu do AI tự nhớ ra. Muốn AI không bịa, phải đưa đúng văn bản gốc cho AI đọc (Grounded AI) và tự kiểm chứng lại.',
      },
      bullets: [],
      note: 'Cho học viên nhớ quy tắc: "AI viết càng tự tin, càng phải kiểm tra số hiệu văn bản và con số".',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Công thức viết câu lệnh 5 phần (R-C-T-I-F) là gì?',
      takeaway: 'Giao việc cho AI mập mờ thì nhận kết quả chung chung; giao đủ 5 ý thì nhận bản nháp dùng được ngay.',
      pedagogy: {
        concept: 'R-C-T-I-F là 5 mảnh ghép của một câu lệnh chuẩn: R (Vai trò AI đóng) + C (Bối cảnh trường/lớp) + T (Nhiệm vụ cụ thể) + I (Dữ liệu đầu vào & điều cấm) + F (Định dạng kết quả: bảng, số từ, giọng điệu).',
        example: 'Câu lệnh KÉM: "Viết báo cáo tuần cho tôi". Câu lệnh ĐỦ 5 PHẦN: "Đóng vai PHT THCS (R), tổng hợp báo cáo tuần 15 của 4/5 tổ đã nộp (C), viết bản nháp tóm tắt 3 điểm nổi bật và việc còn thiếu (T), chỉ dùng bảng số liệu ẩn danh dưới đây và không tự bịa số cho tổ 5 (I), trình bày dưới 200 từ gồm bảng + 3 gạch đầu dòng (F)."',
        theory: 'Ý nghĩa lý thuyết: Biết công thức R-C-T-I-F giúp giáo viên làm chủ mọi công cụ AI (ChatGPT, Gemini, Copilot...) mà không cần học thuộc hàng trăm mẹo rời rạc.',
      },
      bullets: [],
      note: 'Học viên sẽ thực hành ghép từng mảnh R-C-T-I-F ngay trên Lab L07.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM CĂN BẢN 4',
      title: 'AI có căn cứ (Grounded AI / NotebookLM) là gì?',
      takeaway: 'Thay vì để AI trả lời theo trí nhớ dễ bịa, ta "khoanh vùng" bắt AI chỉ được đọc đúng tài liệu nhà trường nạp vào.',
      pedagogy: {
        concept: 'Grounded AI (AI có căn cứ, tiêu biểu là Google NotebookLM) là công cụ chỉ trả lời dựa trên các tệp PDF/Word chính thống mà bạn tải lên, đồng thời đánh số trích dẫn chính xác đoạn nào, trang nào.',
        example: 'Trường tải 5 văn bản gốc (TT 15/2026, TT 18/2026, TT 70/2026, TT 22/2021, Quy chế nhà trường) vào 1 Sổ tay NotebookLM. Khi hỏi: "Học bạ số ai có quyền sửa điểm sau khi ký?", AI trả lời đúng điều khoản và chỉ rõ trang số mấy để bấm kiểm tra ngay.',
        theory: 'Ý nghĩa lý thuyết: Sổ tay pháp quy điện tử giúp Ban Giám hiệu và Tổ trưởng tra cứu quy định nhanh trong 30 giây, giảm tối đa nguy cơ "ảo giác AI" và đảm bảo văn bản đúng luật.',
      },
      bullets: [],
      note: 'Nhấn mạnh: Chỉ tải văn bản pháp quy công khai hoặc quy chế đã ẩn danh, không tải hồ sơ cá nhân lên NotebookLM.',
    },
    {
      kicker: 'BUỔI 5 · QUY TRÌNH AN TOÀN',
      title: 'Quy trình 4 bước phối hợp Người – AI soạn văn bản',
      takeaway: 'AI làm nhanh 70% phần nháp thô; Con người quyết định 100% tính chính xác và trách nhiệm.',
      bullets: [
        'Bước 1 (Người): Xác định mục tiêu văn bản và chuẩn bị thông tin đã ẩn danh (không tên thật, SĐT, CCCD).',
        'Bước 2 (AI): Dùng câu lệnh R-C-T-I-F hoặc NotebookLM để sinh bản nháp đầu tiên trong 30 giây.',
        'Bước 3 (Người): Đọc soát 3 điểm: Căn cứ pháp lý có đúng không? Số liệu có khớp không? Giọng điệu có phù hợp trường mình không?',
        'Bước 4 (Người): Chỉnh sửa hoàn thiện, trình ký và lưu trữ theo đúng thể thức (NĐ 30/2020).',
      ],
      note: 'Nhắc 5 nguyên tắc an toàn: Không đưa dữ liệu thật – Luôn kiểm chứng – Không để AI tự quyết định thay người.',
    },
    {
      kicker: 'BUỔI 5 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P5 & 3 điều ghi nhớ',
      takeaway: 'Tự tay viết câu lệnh R-C-T-I-F an toàn và tra cứu có trích dẫn trên Lab L07 & L08.',
      bullets: [
        'Thực hành 1 (Lab L07): Luyện viết câu lệnh 5 phần R-C-T-I-F (có bộ lọc tự động chặn SĐT/CCCD).',
        'Thực hành 2 (Lab L08): Thực hành hỏi đáp có trích dẫn nguồn theo mô hình Sổ tay pháp quy điện tử.',
        '3 điều nhớ ngay: (1) AI viết nhanh nhưng hay bịa -> luôn kiểm chứng; (2) Giao việc theo 5 phần R-C-T-I-F; (3) Tra cứu quy định dùng NotebookLM có nguồn gốc.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện 10 câu lệnh mẫu + Sổ tay pháp quy (P5).',
    },
  ],

  // =========================================================================
  // BUỔI 6 (NGÀY 3 - CHIỀU): BÀI DẠY 4C, KHẢO THÍ, DASHBOARD & AI SKILL
  // =========================================================================
  b6: [
    {
      kicker: 'NGÀY 3 · BUỔI 6 · MỞ ĐẦU',
      title: 'Bài dạy 4C, Khảo thí thông minh, Dashboard & Đóng gói AI Skill',
      takeaway: 'Ứng dụng công nghệ đi thẳng vào 2 việc cốt lõi nhất của trường học: Dạy hay hơn và Quản trị nhìn rõ số liệu hơn.',
      bullets: [
        'Hiểu dễ dàng 4 khái niệm: Khung bài dạy 4C, Khảo thí thông minh, Dashboard và AI Skill',
        'Thấy ví dụ thực tế ngay trên từng môn học và bảng số liệu nhà trường',
        'Sản phẩm đầu ra (P6): Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử an toàn',
      ],
      note: 'Buổi 6 kết nối chặt chẽ giữa chuyên môn của Giáo viên và quản trị của Ban Giám hiệu.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Khung bài dạy 4C là gì?',
      takeaway: '4C giúp bài dạy chuyển từ "Thầy đọc – Trò chép" sang "Trò gặp tình huống thật → Thử giải → Rút ra kiến thức".',
      pedagogy: {
        concept: 'Trong khóa này, 4C là 4 nhịp thiết kế một tiết dạy sinh động: Context (Bối cảnh gần gũi) → Challenge (Thử thách gợi tò mò) → Concept (Hình thành kiến thức cốt lõi) → Conclusion (Kết luận & vận dụng).',
        example: 'Bài Phân số bằng nhau (Toán 4): (1) Bối cảnh: Chia 2 chiếc bánh giống nhau cho 2 nhóm; (2) Thử thách: Nhóm A ăn 1/2 bánh, nhóm B ăn 2/4 bánh — ai ăn nhiều hơn?; (3) Khái niệm: Học sinh tô màu mô hình trực quan và tự thấy bằng nhau; (4) Kết luận: Rút quy tắc & giải bài tập.',
        theory: 'Ý nghĩa lý thuyết: AI hỗ trợ giáo viên tìm nhanh bối cảnh thực tế và tạo phiếu học tập phân hóa cho 4 nhịp 4C, giúp tiết kiệm thời gian soạn bài mà học sinh hứng thú hơn hẳn.',
      },
      bullets: [],
      note: 'Lưu ý phân biệt: 4C ở đây là khung thiết kế bài dạy (Context–Challenge–Concept–Conclusion), không nhầm với 4 kỹ năng thế kỷ 21.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Khảo thí thông minh là gì?',
      takeaway: 'Không chỉ chấm điểm nhanh, khảo thí thông minh giúp thầy cô biết chính xác học sinh đang yếu ở câu nào để dạy bù.',
      pedagogy: {
        concept: 'Khảo thí thông minh là dùng công cụ số để lập ma trận đề bám sát chuẩn kiến thức, chấm trắc nghiệm tự động và thống kê tỷ lệ làm đúng từng câu hỏi.',
        example: 'Sau bài kiểm tra 15 phút trên Google Forms/Azota, hệ thống báo: Câu 7 (đổi đơn vị diện tích) có 65% học sinh làm sai -> tiết sau giáo viên dành đúng 10 phút ôn lại phần đổi đơn vị thay vì chữa lan man cả đề.',
        theory: 'Ý nghĩa lý thuyết: Đánh giá vì sự tiến bộ của học sinh. AI có thể gợi ý ngân hàng câu hỏi và phân tích lỗi sai phổ biến, nhưng giáo viên luôn duyệt đề và chịu trách nhiệm cho điểm chính thức.',
      },
      bullets: [],
      note: 'Học viên thực hành tạo ma trận đề & phân tích kết quả ở Lab L10.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Bảng điều khiển trực quan (Dashboard) là gì?',
      takeaway: 'Dashboard giống như "bảng đồng hồ trên xe máy": nhìn 1 giây biết ngay tốc độ, mức xăng và đèn báo lỗi.',
      pedagogy: {
        concept: 'Dashboard là một trang tổng hợp tự động biến các bảng Excel dài hàng trăm dòng thành vài biểu đồ và con số lớn dễ nhìn (tỷ lệ chuyên cần, phổ điểm, tiến độ hoàn thành công việc).',
        example: 'Thay vì mở 12 tệp Excel của 12 lớp để dò từng dòng, Hiệu trưởng mở 1 trang Dashboard thấy ngay: Chuyên cần toàn trường 97,2% (486/500 HS); riêng lớp 8B có 5 em nghỉ liền 2 buổi -> gọi GVCN lớp 8B tìm hiểu ngay.',
        theory: 'Ý nghĩa lý thuyết: Dashboard tốt phải đơn giản (3–5 chỉ số chính), luôn ghi rõ mẫu số, tách riêng dữ liệu thiếu và dùng để hỗ trợ chứ không dùng để bêu tên xếp hạng cá nhân.',
      },
      bullets: [],
      note: 'Trải nghiệm ngay trên Lab L11 (Dashboard quản trị có mẫu số).',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Kỹ năng AI đóng gói (AI Skill / Gem) là gì?',
      takeaway: 'Thay vì mỗi ngày phải gõ lại một câu lệnh dài 20 dòng, bạn "dạy trợ lý AI đúng 1 lần" rồi lưu lại dùng cả năm.',
      pedagogy: {
        concept: 'AI Skill (như Gem trên Gemini hoặc Custom GPT) là một trợ lý nhỏ được cài sẵn 4 thứ: (1) Khi nào dùng, (2) Quy trình các bước làm, (3) Tài liệu mẫu chuẩn của trường, (4) Điều cấm tuyệt đối không được làm sai.',
        example: 'Tổ Tiểu học tạo 1 AI Skill "Gợi ý nhận xét Học bạ theo TT 27": cài sẵn mẫu câu chuẩn và điều cấm không dùng lời lẽ tiêu cực. Mỗi cuối kỳ, giáo viên chỉ cần nhập mức đạt + 1 ưu điểm (đã ẩn danh) -> AI gợi ý câu nhận xét chuẩn mực ngay.',
        theory: 'Ý nghĩa lý thuyết: Đóng gói AI Skill giúp cả tổ chuyên môn dùng chung một chuẩn chất lượng, giáo viên ít rành công nghệ cũng chỉ cần bấm vào và dùng ngay mà không phải tự nghĩ câu lệnh.',
      },
      bullets: [],
      note: 'Nhắc quy tắc: Trước khi chia sẻ AI Skill cho cả tổ, phải thử "bắt bẻ" (stress test) xem nó có bịa thông tin hay lộ dữ liệu không.',
    },
    {
      kicker: 'BUỔI 6 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Sản phẩm P6 & 3 điều ghi nhớ',
      takeaway: 'Thực hành trọn bộ 4C, Khảo thí, Dashboard và AI Skill ngay trên trình duyệt.',
      bullets: [
        'Thực hành 1 (Lab L09 & L10): Thiết kế nhanh 1 khung bài dạy 4C và 1 ma trận đề khảo thí.',
        'Thực hành 2 (Lab L11 & L12): Xây dựng Dashboard có mẫu số và đóng gói 1 AI Skill 4 thành phần.',
        '3 điều nhớ ngay: (1) 4C đặt học sinh vào tình huống thật trước khi chốt lý thuyết; (2) Dashboard đơn giản, có mẫu số; (3) AI Skill = Dạy AI 1 lần, dùng chuẩn cả tổ.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L11 & L12 làm minh chứng Sản phẩm P6.',
    },
  ],

  // =========================================================================
  // BUỔI 7 (NGÀY 4 - SÁNG): TRƯỜNG HỌC THÔNG MINH & DỰ GIỜ SỐ
  // =========================================================================
  b7: [
    {
      kicker: 'NGÀY 4 · BUỔI 7 · MỞ ĐẦU',
      title: 'Trường học thông minh, Lớp học thông minh & Dự giờ ứng dụng AI',
      takeaway: 'Trường học thông minh không bắt đầu từ việc mua thiết bị đắt tiền, mà từ cách tổ chức dạy học và quản trị đồng bộ.',
      bullets: [
        'Hiểu đúng bản chất Trường học thông minh, Lớp học thông minh và Hệ thống LMS',
        'Biết cách hướng dẫn học sinh dùng AI trung thực (Liêm chính học thuật theo quy tắc Đèn giao thông)',
        'Nắm chắc tiêu chí Dự giờ ứng dụng CNTT & AI (thang 20 điểm) lấy học sinh làm trung tâm',
      ],
      note: 'Buổi 7 giúp Ban Giám hiệu định hướng đầu tư bền vững và đổi mới cách dự giờ chuyên môn.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Trường học thông minh & 4 trụ cột Lớp học thông minh là gì?',
      takeaway: 'Nếu chỉ mua bảng tương tác đắt tiền mà giáo viên không có học liệu và không biết cách dạy thì thiết bị sẽ "đắp chiếu".',
      pedagogy: {
        concept: 'Lớp học thông minh phải đứng vững trên 4 trụ cột đồng bộ: (1) Hạ tầng thiết bị & mạng ổn định; (2) Hệ thống học tập trực tuyến (LMS); (3) Kho học liệu số dùng chung; (4) Phương pháp sư phạm số của giáo viên.',
        example: 'Trường A chi tiền mua 20 tivi thông minh nhưng Wi-Fi yếu và chưa tập huấn giáo viên -> tivi chỉ dùng để chiếu file Word. Trường B tận dụng máy chiếu sẵn có, xây kho bài giảng PhET/GeoGebra dùng chung và tập huấn tổ chuyên môn -> tiết học sinh động rõ rệt.',
        theory: 'Ý nghĩa lý thuyết: Đầu tư thông minh luôn đi theo nguyên tắc "Con người & học liệu đi trước, thiết bị đi cùng" — tránh 4 sai lầm: mua trước tập huấn sau, làm phong trào, phụ thuộc 1 nhà cung cấp, bỏ quên bảo trì.',
      },
      bullets: [],
      note: 'Cho học viên tự rà soát trường mình đang mạnh trụ cột nào, yếu trụ cột nào trong 4 trụ cột.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Hệ thống quản lý học tập (LMS) là gì?',
      takeaway: 'LMS là "lớp học trên mạng mở cửa 24/7" giúp giao bài, thu bài và chấm nhận xét gọn gàng tại một chỗ.',
      pedagogy: {
        concept: 'LMS (Learning Management System – như Google Classroom, OLM, K12Online, Microsoft Teams) là nền tảng lưu bài giảng, giao bài tập, thu bài và theo dõi tiến độ từng học sinh.',
        example: 'Trước đây: Học sinh chụp ảnh vở gửi qua Zalo -> đầy bộ nhớ điện thoại giáo viên, khó tìm lại bài tháng trước. Dùng LMS: Mọi bài nộp tự động xếp theo tên học sinh và từng tuần, giáo viên nhận xét ngay trên bài.',
        theory: 'Ý nghĩa lý thuyết: LMS giúp giáo viên giảm thất lạc bài tập, học sinh nghỉ ốm vẫn xem lại được bài giảng, và Ban Giám hiệu theo dõi chất lượng học tập minh bạch.',
      },
      bullets: [],
      note: 'Mầm non không cần LMS cho trẻ tự thao tác; chỉ dùng kho học liệu số cho giáo viên và kênh kết nối phụ huynh.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM CĂN BẢN 3',
      title: 'Liêm chính học thuật khi học sinh dùng AI (Quy tắc Đèn giao thông)',
      takeaway: 'Cấm tuyệt đối học sinh dùng AI là bất khả thi — hãy dạy các em biết lúc nào KHÔNG được dùng và lúc nào ĐƯỢC dùng.',
      pedagogy: {
        concept: 'Liêm chính học thuật nghĩa là trung thực trong học tập: không chép bài do AI viết rồi nhận là của mình. Quy tắc 3 màu Đèn giao thông giúp giáo viên quy định rõ ràng cho từng bài tập.',
        example: 'Đèn ĐỎ (Cấm dùng AI): Bài kiểm tra trên lớp, bài tập rèn kỹ năng viết cơ bản. Đèn VÀNG (Dùng có kiểm soát): Nhờ AI gợi ý dàn ý, sửa lỗi chính tả nhưng phải ghi chú "Em đã nhờ AI gợi ý phần nào". Đèn XANH (Khuyến khích): Tự học tìm ví dụ, luyện nói tiếng Anh.',
        theory: 'Ý nghĩa lý thuyết: Quy tắc rõ ràng giúp học sinh hình thành tư duy phản biện, biết chịu trách nhiệm với bài làm của mình và tránh lệ thuộc vào máy móc.',
      },
      bullets: [],
      note: 'Hỏi học viên: Ở trường thầy cô đã có quy định rõ khi nào học sinh được/không được dùng AI chưa?',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM CĂN BẢN 4',
      title: 'Dự giờ ứng dụng CNTT & AI: Chấm điều gì mới đúng?',
      takeaway: 'Một giờ dạy tốt là giờ dạy mà công nghệ giúp học sinh HIỂU SÂU HƠN, không phải giờ dạy có nhiều hiệu ứng bay nhảy.',
      pedagogy: {
        concept: 'Phiếu dự giờ số (thang 20 điểm) đánh giá 4 nhóm: Mục tiêu & sư phạm (6đ), Học sinh chủ động tham gia (6đ), Công nghệ/AI dùng đúng lúc & an toàn (5đ), Hiệu quả thực chất & đánh giá được (3đ).',
        example: 'Giờ dạy 1: Slide cực nhiều hiệu ứng, có cả video AI nhưng học sinh chỉ ngồi xem thụ động -> điểm chưa cao. Giờ dạy 2: Chỉ dùng 1 mô phỏng thí nghiệm PhET 5 phút để học sinh tự thay đổi thông số và rút ra định luật -> điểm rất cao.',
        theory: 'Ý nghĩa lý thuyết: Công nghệ là phương tiện phục vụ mục tiêu sư phạm. Dự giờ để cùng đồng nghiệp góp ý nâng chất lượng học của học sinh, không để gây áp lực trình diễn.',
      },
      bullets: [],
      note: 'Học viên thực hành chẩn đoán 4 trụ cột & chấm thử phiếu dự giờ tại Lab L13.',
    },
    {
      kicker: 'BUỔI 7 · THỰC HÀNH & TỔNG KẾT',
      title: 'Thực hành Buổi 7 & 3 điều ghi nhớ',
      takeaway: 'Chẩn đoán đúng hiện trạng 4 trụ cột để chuẩn bị dữ liệu cho Đề án Buổi 8.',
      bullets: [
        'Thực hành (Lab L13): Chấm điểm 4 trụ cột Trường học thông minh và thiết kế lộ trình giáo dục số theo cấp học.',
        'Thực hành 5 mức độ AI Buổi 7: Soạn Quy tắc Đèn giao thông dùng AI và Phiếu dự giờ số cho trường mình.',
        '3 điều nhớ ngay: (1) 4 trụ cột phải đi đồng bộ; (2) Dạy học sinh dùng AI trung thực bằng Đèn giao thông; (3) Dự giờ chấm hiệu quả học tập, không chấm hiệu ứng.',
      ],
      note: 'Kết quả Lab L13 sẽ được đưa trực tiếp vào Đề án P7 ở Buổi 8.',
    },
  ],

  // =========================================================================
  // BUỔI 8 (NGÀY 4 - CHIỀU): WORKSHOP ĐỀ ÁN 2026–2030 & PORTFOLIO P1–P7
  // =========================================================================
  b8: [
    {
      kicker: 'NGÀY 4 · BUỔI 8 · MỞ ĐẦU',
      title: 'Xây dựng Đề án Chuyển đổi số & AI (2026–2030) & Tổng kết khóa học',
      takeaway: 'Kết nối toàn bộ sản phẩm P1–P6 của 4 ngày thành một bản Đề án khả thi, làm được ngay khi trở về trường.',
      bullets: [
        'Hiểu cấu trúc 6 phần chuẩn của một Đề án Chuyển đổi số & AI cấp trường',
        'Biết cách viết Mục tiêu SMART dễ kiểm chứng và lập dự toán khả thi (tận dụng giải pháp 0 đồng trước)',
        'Hoàn thiện Đề án P7 và rà soát đủ 7 sản phẩm Portfolio (P1–P7)',
      ],
      note: 'Buổi 8 là buổi thực hành tổng hợp, ưu tiên tối đa thời gian để học viên hoàn thiện sản phẩm mang về trường.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM CĂN BẢN 1',
      title: 'Mục tiêu SMART là gì? (Cách viết mục tiêu không chung chung)',
      takeaway: 'Đừng viết "Nâng cao chất lượng chuyển đổi số" — hãy viết mục tiêu có con số và thời hạn rõ ràng.',
      pedagogy: {
        concept: 'SMART là 5 tiêu chí giúp một mục tiêu làm được thật: S (Cụ thể việc gì) – M (Đo được bằng con số) – A (Khả thi với sức trường mình) – R (Sát thực tế giảm tải) – T (Có mốc thời gian hoàn thành).',
        example: 'Viết SAI: "Đẩy mạnh ứng dụng CNTT trong quản lý". Viết ĐÚNG theo SMART: "Đến tháng 5/2027 (T), 100% (5/5) tổ chuyên môn (M) nộp báo cáo tuần trên 1 biểu mẫu duy nhất (S), giảm thời gian tổng hợp từ 120 phút xuống dưới 20 phút (R), bằng Google Workspace sẵn có (A)."',
        theory: 'Ý nghĩa lý thuyết: Mục tiêu SMART giúp Ban Giám hiệu dễ phân công (RACI), dễ kiểm tra tiến độ giữa chừng và dễ báo cáo kết quả minh bạch trước hội đồng trường.',
      },
      bullets: [],
      note: 'Mời 2 học viên đọc thử 1 mục tiêu của trường mình và cùng cả lớp chỉnh theo SMART.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM CĂN BẢN 2',
      title: 'Cấu trúc 6 phần Đề án & Nguyên tắc "0 đồng làm trước"',
      takeaway: 'Trường kinh phí hạn hẹp vẫn làm chuyển đổi số rất tốt nếu ưu tiên quy trình tinh gọn và công cụ miễn phí trước.',
      bullets: [
        'Phần 1: Thực trạng & Điểm nghẽn (lấy từ kết quả tự đánh giá P1).',
        'Phần 2: Căn cứ pháp lý & Mục tiêu SMART giai đoạn 2026–2030.',
        'Phần 3: 4 nhóm giải pháp (Quản trị tinh gọn P2–P3 · Dữ liệu & An toàn P4 · Dạy học & AI P5–P6 · Trường thông minh P7).',
        'Phần 4: Lộ trình 3 giai đoạn (6 tháng làm ngay bằng công cụ 0 đồng → Năm 1–2 chuẩn hóa → Năm 3–5 nâng cao).',
        'Phần 5: Phân công RACI, Dự toán kinh phí & Quản trị rủi ro.',
        'Phần 6: Tiêu chí đánh giá hiệu quả (KPI thực chất).',
      ],
      note: 'Nhấn mạnh: Mọi phần của Đề án đều tái sử dụng sản phẩm học viên đã làm từ Buổi 1 đến Buổi 7.',
    },
    {
      kicker: 'BUỔI 8 · HỒ SƠ SẢN PHẨM',
      title: 'Danh mục 7 Sản phẩm (P1–P7) & Cách đánh giá minh bạch',
      takeaway: 'Điểm khóa học = 40% Quá trình (P1–P6) + 60% Đề án cuối khóa (P7) — chấm trên sản phẩm thật, không thi lý thuyết suông.',
      bullets: [],
      table: {
        headers: ['Mã', 'Sản phẩm đầu ra', 'Buổi thực hiện'],
        rows: [
          ['P1', 'Phiếu tự đánh giá chuyển đổi số có minh chứng + Quy hoạch kênh phụ huynh', 'Buổi 1'],
          ['P2', 'Ma trận RACI (đúng 1 chữ A) + Quy tắc Văn hóa số + Thắng lợi nhanh 30 ngày', 'Buổi 2'],
          ['P3', 'Bảng Kanban + Mẫu báo cáo không nhập lại + SOP 1 trang + KPI trước/sau', 'Buổi 3'],
          ['P4', 'Tệp dữ liệu sạch + Ma trận phân quyền + Kế hoạch sao lưu & xử lý sự cố', 'Buổi 4'],
          ['P5', 'Bộ 10 câu lệnh R-C-T-I-F an toàn + Sổ tay pháp quy có trích dẫn nguồn', 'Buổi 5'],
          ['P6', 'Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử an toàn', 'Buổi 6'],
          ['P7', 'Đề án Chuyển đổi số & AI cấp trường 2026–2030 (kèm phiếu dự giờ Buổi 7)', 'Buổi 7 & 8'],
        ],
      },
      note: 'Hướng dẫn học viên kiểm tra đủ 7 mục trên trang Hồ sơ sản phẩm (/portfolio).',
    },
    {
      kicker: 'BUỔI 8 · BẾ GIẢNG',
      title: 'Cam kết hành động ngay tuần tới khi trở về trường',
      takeaway: 'Chuyển đổi số không bắt đầu từ công nghệ đắt tiền, mà bắt đầu từ 1 việc nhỏ thiết thực giúp thầy cô nhẹ việc hơn ngay tuần sau.',
      bullets: [
        'Mỗi học viên chọn ĐÚNG 1 việc nhỏ nhất có thể làm ngay trong tuần tới (VD: Bật 2FA cho tài khoản trường, bỏ 1 bảng Excel nhập trùng, hoặc thống nhất 5 điều Văn hóa số nhóm Zalo).',
        'Chia sẻ ngắn 2 phút giữa đại diện 4 cấp học (Mầm non, Tiểu học, THCS, THPT) để học hỏi lẫn nhau.',
        'Chúc mừng các Thầy/Cô hoàn thành chương trình bồi dưỡng 4 ngày tại Học viện Quản lý giáo dục (NAEM)!',
      ],
      note: 'Cảm ơn sự tham gia tích cực của toàn thể học viên và chụp ảnh lưu niệm cuối khóa.',
    },
  ],
};
