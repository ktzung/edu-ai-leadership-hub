import type { TrainerSlide } from './sessionKits';

/**
 * Bộ Web Slide trực quan – ít chữ (Visual-first) cho 8 buổi học (4 ngày)
 * Trên mặt slide: Sơ đồ SVG lớn + 3 thẻ cực gọn (Khái niệm -> Ví dụ -> Ý nghĩa).
 * Chi tiết giảng giải đầy đủ đặt trong Ghi chú Giảng viên (note).
 */
export const PEDAGOGICAL_SLIDES: Record<string, TrainerSlide[]> = {
  // BUỔI 1
  b1: [
    {
      kicker: 'NGÀY 1 · BUỔI 1 · MỞ ĐẦU',
      title: 'Năng lực số, Dữ liệu & Kết nối gia đình',
      takeaway: 'Đi từ việc quen thuộc tại trường — nhìn sơ đồ hiểu ngay, làm được ngay.',
      bullets: [
        'Hiểu 3 nấc Chuyển đổi số, 2 khung Năng lực số và Dữ liệu nhà trường',
        'Đọc con số công bằng (Mẫu số & Dữ liệu thiếu) · Bảo vệ học sinh (Luật 91/2025)',
        'Sản phẩm P1: Tự đánh giá CĐS có minh chứng + Quy hoạch kênh phụ huynh',
      ],
      note: 'Trấn an học viên: Không dạy kỹ thuật khó; mọi khái niệm đều gắn ví dụ thực tế của nhà trường.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 1',
      title: 'Ba nấc: Số hóa → Quy trình → Chuyển đổi số',
      takeaway: 'Chuyển đổi số thật sự phải giúp bỏ sổ giấy trùng và giảm việc cho giáo viên.',
      visual: 'stages-3',
      pedagogy: {
        concept: 'Số hóa = đưa giấy lên máy; CĐS = dùng 1 nguồn dữ liệu, bỏ bước làm trùng.',
        example: 'Điểm danh trên máy tự báo HS nghỉ 3 buổi để GVCN kịp hỗ trợ.',
        theory: 'Nếu làm song song cả giấy lẫn máy thì chưa phải chuyển đổi số.',
      },
      bullets: [],
      note: 'Hỏi lớp: Ở trường thầy cô, việc nào hiện đang phải làm song song cả sổ giấy và phần mềm? Mục tiêu là giảm việc lặp lại.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 2',
      title: 'Hai khung Năng lực số: TT 18/2026 & TT 02/2025',
      takeaway: 'Hai văn bản dành cho 2 đối tượng khác nhau — không dùng nhầm.',
      visual: 'two-frameworks',
      pedagogy: {
        concept: 'Là "bản đồ kỹ năng số" để tự biết mình cần bồi dưỡng gì.',
        example: 'GV tự soi TT 18/2026 để chọn lớp học; HS học theo TT 02/2025.',
        theory: 'Dùng để hỗ trợ đúng nhu cầu, tuyệt đối không dùng xếp hạng GV.',
      },
      bullets: [],
      note: 'Nhấn mạnh: TT 18/2026 cho GV/CBQL (6 miền, 20 năng lực, 3 mức); TT 02/2025 cho người học (6 miền, 4 trình độ, 8 bậc).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 3',
      title: 'Tự đánh giá Chuyển đổi số & Minh chứng',
      takeaway: 'Tự soi gương bằng bằng chứng thật (QĐ 1904 cho MN · QĐ 4725 cho Phổ thông).',
      visual: 'self-assess',
      pedagogy: {
        concept: '3 mức đánh giá (Mức 1 – 2 – 3); mỗi tiêu chí cần minh chứng thật.',
        example: 'Kho học liệu: ảnh chụp thư mục Drive + danh sách giáo án chia sẻ.',
        theory: 'Chấm đúng hiện trạng để chọn 3 việc ưu tiên làm trước, không chạy thành tích.',
      },
      bullets: [],
      note: 'Giải thích rõ: Mầm non dùng QĐ 1904; Tiểu học, THCS, THPT dùng QĐ 4725. Không ghi nhận định chung chung mà thiếu link/ảnh minh chứng.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 4',
      title: 'Dữ liệu lớn (Big Data) trong nhà trường là gì?',
      takeaway: 'Kết nối các con số sẵn có để phát hiện sớm học sinh cần hỗ trợ.',
      visual: 'bigdata-funnel',
      pedagogy: {
        concept: 'Gom chuyên cần, điểm số, sức khỏe vào 1 chỗ để nhìn xu hướng.',
        example: 'HS nghỉ 4 buổi + giảm 2 điểm Toán → gặp phụ huynh ngay giữa kỳ.',
        theory: 'Quản trị bằng bằng chứng số liệu thay cho cảm tính cuối kỳ.',
      },
      bullets: [],
      note: 'Không cần hệ thống đắt tiền mới gọi là dùng dữ liệu; chính bảng điểm và chuyên cần hằng ngày là tài sản lớn nhất của trường.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 5',
      title: 'Mẫu số & Dữ liệu thiếu: Tránh báo cáo sai lệch',
      takeaway: 'Tổ chưa nộp báo cáo là "Dữ liệu thiếu", tuyệt đối KHÔNG phải 0%.',
      visual: 'missing-vs-zero',
      pedagogy: {
        concept: 'Mẫu số là tổng dùng để chia %; Dữ liệu thiếu ≠ giá trị bằng 0.',
        example: '4/5 tổ nộp (31/36 = 86,1%); Tổ 5 ghi rõ "Chưa nộp".',
        theory: 'Minh bạch mẫu số giúp đánh giá trung thực và công bằng với tổ/GV.',
      },
      bullets: [],
      note: 'Nhắc đây là quy tắc bắt buộc trong mọi bảng thống kê, Dashboard và bài thực hành Lab của khóa học.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 6',
      title: 'Quy hoạch Kênh kết nối Gia đình – Nhà trường',
      takeaway: 'Tách rõ kênh Thông báo 1 chiều và kênh Trao đổi 2 chiều có giờ nghỉ.',
      visual: 'family-channels',
      pedagogy: {
        concept: 'Thống nhất rõ: Ai gửi, gửi kênh nào, khung giờ nào không nhắn tin.',
        example: 'Kênh 1 chiều gửi lịch học/thực đơn; nhắn riêng 1-1 với GVCN 7h–20h.',
        theory: 'Phụ huynh không bị trôi tin; giáo viên giảm áp lực nhắn tin đêm khuya.',
      },
      bullets: [],
      note: 'Luôn có kênh dự phòng (gọi điện/SMS) cho phụ huynh không dùng điện thoại thông minh.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 7',
      title: 'Bảo vệ dữ liệu học sinh theo Luật 91/2025/QH15',
      takeaway: 'Không đăng bảng điểm gắn tên/SĐT lên nhóm chung hay đưa vào AI công cộng.',
      visual: 'privacy-shield',
      pedagogy: {
        concept: 'Dữ liệu cá nhân: Họ tên, ngày sinh, SĐT, CCCD, ảnh trẻ, điểm gắn tên.',
        example: 'Chỉ gửi điểm riêng từng em cho PH; phân tích chung phải xóa tên/SĐT.',
        theory: 'Tuân thủ Luật 91/2025 (thay NĐ 13/2023 từ 01/01/2026) & bảo vệ trẻ em.',
      },
      bullets: [],
      note: 'Nhấn mạnh mốc pháp lý: Nghị định 13/2023 đã hết hiệu lực từ 01/01/2026, áp dụng Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP.',
    },
    {
      kicker: 'BUỔI 1 · THỰC HÀNH P1',
      title: 'Thực hành ngay Sản phẩm P1 (Lab L01 & AI 5 mức)',
      takeaway: 'Thực hành trên dữ liệu mẫu ẩn danh (Trường Minh Họa).',
      bullets: [
        'Lab L01: Tự đánh giá CĐS đúng cấp học (MN/TH/THCS/THPT) → chốt 3 ưu tiên.',
        'Thực hành AI Buổi 1: Nhập tham số trường bạn để tạo bảng Quy hoạch kênh phụ huynh.',
        'Ghi nhớ: CĐS phải giảm việc trùng · Báo cáo luôn có mẫu số · Bảo mật dữ liệu HS.',
      ],
      note: 'Hướng dẫn học viên mở trang Buổi 1 để thực hành Lab L01 và bài tập 5 mức độ AI.',
    },
  ],

  // BUỔI 2
  b2: [
    {
      kicker: 'NGÀY 1 · BUỔI 2 · MỞ ĐẦU',
      title: 'Dẫn dắt thay đổi, Ma trận RACI & Văn hóa số',
      takeaway: 'Gỡ đúng tâm lý người làm, phân vai đúng 1 chữ A, thỏa thuận văn hóa số đo được.',
      bullets: [
        'Nhận diện 4 rào cản gốc — không đổ lỗi tuổi tác',
        'Hiểu rõ & tách độc lập: ADKAR (cá nhân) · Kotter (toàn trường) · Văn hóa số',
        'Sản phẩm P2: Ma trận RACI cho quy trình bất kỳ + Quy tắc Văn hóa số',
      ],
      note: 'Buổi 2 tập trung hoàn toàn vào con người và cách phối hợp rõ ràng trong nhà trường.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 1',
      title: 'Bốn nhóm rào cản khi thay đổi tại trường',
      takeaway: 'Phản ứng mạnh nhất thường đến từ việc "phải làm song song sổ giấy và phần mềm".',
      visual: 'barriers-4',
      pedagogy: {
        concept: '4 rào cản gốc: Nhận thức · Làm trùng giấy · Sợ bấm nhầm · Mạng rời rạc.',
        example: 'GV ngại sổ điện tử vì tổ vẫn bắt nộp thêm Excel và in giấy ký.',
        theory: 'Gỡ đúng rào cản gốc thay vì đổ lỗi tuổi tác hay ép bằng công văn.',
      },
      bullets: [],
      note: 'Hỏi nhanh lớp: Rào cản số 2 (làm song song giấy & máy) có đang xảy ra ở trường thầy cô không?',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 2',
      title: 'Mô hình ADKAR là gì? (Dùng ĐỘC LẬP cho cá nhân)',
      takeaway: '5 bậc cầu thang giúp tìm đúng khâu 1 giáo viên đang vướng để hỗ trợ trúng đích.',
      visual: 'adkar-stairs',
      pedagogy: {
        concept: 'A (Hiểu) → D (Muốn) → K (Biết làm) → A (Làm được) → R (Giữ nếp).',
        example: 'Thầy B đã muốn bỏ sổ giấy nhưng chưa biết bấm ký số → gửi video 2 phút.',
        theory: 'Hỗ trợ đúng bậc đang nghẽn; chưa qua D mà ép học K sẽ không hiệu quả.',
      },
      bullets: [],
      note: 'ADKAR dùng độc lập cho từng giáo viên hoặc 1 nhóm nhỏ đang ngại thao tác phần mềm mới.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 3',
      title: 'Mô hình 8 bước Kotter (Dùng ĐỘC LẬP cho toàn trường)',
      takeaway: 'Lộ trình 3 chặng để Hiệu trưởng triển khai chủ trương mới đồng bộ toàn trường.',
      visual: 'kotter-3',
      pedagogy: {
        concept: '3 chặng: Tạo tâm thế (B1–3) → Tạo đà 30 ngày (B4–6) → Giữ nếp (B7–8).',
        example: 'Học bạ số: chọn 5 GV nòng cốt → thí điểm 1 khối 30 ngày → nhân toàn trường.',
        theory: 'Thắng lợi nhanh 30 ngày (Quick Win) là chìa khóa tạo niềm tin thật.',
      },
      bullets: [],
      note: 'Giáo viên không cần học thuộc 8 bước tiếng Anh; chỉ cần nhớ 3 chặng và bước thắng lợi nhanh 30 ngày.',
    },
    {
      kicker: 'BUỔI 2 · TÁCH ĐỘC LẬP',
      title: 'ADKAR và Kotter có nhất quyết đi kèm nhau không?',
      takeaway: 'KHÔNG bắt buộc! Đây là 2 công cụ độc lập — chọn đúng công cụ theo quy mô việc.',
      visual: 'adkar-vs-kotter',
      pedagogy: {
        concept: 'ADKAR giải bài toán 1 cá nhân; Kotter giải bài toán cả trường.',
        example: 'Kèm 2 GV ngại máy → chỉ dùng ADKAR. Bỏ sổ giấy cả trường → chỉ dùng Kotter.',
        theory: 'Chỉ kết hợp cả hai khi chạy Đề án chuyển đổi số lớn kéo dài cả năm.',
      },
      bullets: [],
      note: 'Nhấn mạnh rõ với học viên: không cần máy móc ghép cả 2 mô hình vào cùng một kế hoạch nhỏ.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 4',
      title: 'Ma trận RACI là gì? (Áp dụng cho MỌI quy trình)',
      takeaway: 'Bảng phân vai rõ ràng: MỖI ĐẦU VIỆC CHỈ CÓ ĐÚNG 1 CHỮ A.',
      visual: 'raci-grid',
      pedagogy: {
        concept: 'Hàng = Đầu việc · Cột = Chức danh · 4 chữ R – A – C – I.',
        example: 'Ký Học bạ số: GV (R), TTCM (C), Hiệu trưởng (A), Phụ huynh (I).',
        theory: '2 chữ A → đùn đẩy; 0 chữ A → bỏ trống; thiếu R → việc bị treo.',
      },
      bullets: [],
      note: 'Giải thích rõ: Không chỉ dùng cho bán trú! Dùng khung 4 bước (Chọn quy trình → 5 bước → 5 chức danh → Điền RACI) cho mọi việc: Coi thi, Tuyển sinh, Học bạ số, Thiết bị.',
    },
    {
      kicker: 'BUỔI 2 · KHUNG TỔNG QUÁT RACI',
      title: 'Khung RACI áp dụng nhanh cho nhiều quy trình khác nhau',
      takeaway: 'Chỉ cần thay tên 5 bước của quy trình trường bạn cần làm trên Lab L02.',
      bullets: [],
      table: {
        headers: ['Quy trình tự chọn', '5 bước theo trình tự', 'Phân vai RACI gợi ý'],
        rows: [
          ['Học bạ số', 'Khởi tạo → Nhập → Rà soát → Ký số → Lưu', 'GV (R), TTCM (C), HT/PHT (A), PH (I)'],
          ['Kiểm tra & Coi thi', 'Ra đề → Phân phòng → Coi thi → Chấm → Công bố', 'GV (R), TTCM (C), PHT (A), HT (I)'],
          ['Tuyển sinh đầu cấp', 'Thông báo → Nhận HS → Đối chiếu → Duyệt → Xếp lớp', 'Tổ TS/VT (R), PHT (C), HT (A), PH (I)'],
          ['Quản lý thiết bị', 'Kiểm kê → Đề xuất → Nhập kho → Mượn/trả → Thanh lý', 'Thiết bị/KT (R), TTCM (C), HT (A), GV (I)'],
        ],
      },
      note: 'Mở Lab L02 giới thiệu hộp chọn "Khung quy trình tổng quát" (có cả khung trống tự gõ).',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 5',
      title: 'Quy tắc Văn hóa số (Khung 5 thành phần độc lập)',
      takeaway: 'Là bản thỏa thuận chung giúp tôn trọng giờ nghỉ — KHÔNG phải lệnh xử phạt.',
      visual: 'culture-5',
      pedagogy: {
        concept: '5–7 điều thỏa thuận ngắn gọn về kênh, khung giờ và bảo mật.',
        example: 'Nhóm Công vụ nhắn 7h–20h; việc khẩn gọi điện trực ban; PHT nhắc cuối tuần.',
        theory: 'Phải đo được (đủ 5 mảnh ghép), bỏ khẩu hiệu chung chung như "nhắn tin văn minh".',
      },
      bullets: [],
      note: 'Bộ Quy tắc Văn hóa số dùng hoàn toàn độc lập; lấy ý kiến góp ý của tổ chuyên môn trước khi áp dụng thử 30 ngày.',
    },
    {
      kicker: 'BUỔI 2 · THỰC HÀNH P2',
      title: 'Thực hành ngay Sản phẩm P2 (Lab L02 & AI 5 mức)',
      takeaway: 'Tự chọn đúng quy trình của trường mình — không bó buộc ở 1 ví dụ cứng.',
      bullets: [
        'Lab L02: Chọn khung tổng quát (Học bạ số, Coi thi, Tuyển sinh, Thiết bị hoặc tự nhập) lập RACI chuẩn 1 chữ A.',
        'Thực hành AI Buổi 2: Chọn làm độc lập ADKAR, Kotter, RACI hoặc Quy tắc Văn hóa số.',
        'Lưu ý TT 18/2026: Không quy định tỷ lệ cứng 15-20% / 60-70% / 10-15%; bồi dưỡng theo nhu cầu tự đăng ký.',
      ],
      note: 'Hướng dẫn học viên thực hành trên Lab L02 và xuất CSV làm minh chứng P2.',
    },
  ],

  // BUỔI 3
  b3: [
    {
      kicker: 'NGÀY 2 · BUỔI 3 · MỞ ĐẦU',
      title: 'Điều hành số tinh gọn: Kanban, SOP & KPI thực chất',
      takeaway: 'Cắt bỏ các bước chép tay, nhập lại nhiều lần — "Nhập 1 lần, Dùng nhiều nơi".',
      bullets: [
        'Hiểu dễ dàng bằng sơ đồ: Kanban, SOP 1 trang, KPI thực chất và Chữ ký số',
        'Trải nghiệm Báo cáo tuần tự cộng tổng, tự báo tổ thiếu',
        'Sản phẩm P3: Kanban tuần + Mẫu báo cáo 1 lần + SOP + KPI trước/sau',
      ],
      note: 'Mở đầu Ngày 2: giải thích Kanban, SOP, KPI bằng ví dụ gần gũi nhất ở trường.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 1',
      title: 'Bảng Kanban 3 cột là gì?',
      takeaway: 'Nhìn 1 tấm bảng chia 3 cột là biết ngay việc nào đang tắc hay quá hạn.',
      visual: 'kanban-3',
      pedagogy: {
        concept: 'Chia đầu việc thành thẻ đặt trên 3 cột: Cần làm – Đang làm – Đã xong.',
        example: 'Thẻ "Duyệt đề giữa kỳ" quá hạn 2 ngày → PHT đôn đốc đúng 1 việc đó.',
        theory: 'Minh bạch tiến độ, tránh bỏ sót việc giao miệng và tránh quá tải 1 người.',
      },
      bullets: [],
      note: 'Kanban có thể làm trên Trello, Google Sheets hoặc ngay trên Lab L03.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 2',
      title: 'Quy trình chuẩn (SOP) 1 trang là gì?',
      takeaway: 'Giống như "công thức nấu ăn từng bước" để ai nghỉ phép người khác vẫn làm đúng.',
      visual: 'sop-flow',
      pedagogy: {
        concept: 'Bản hướng dẫn 1 trang ghi rõ: Bước làm – Người duyệt – Hạn chót – Ngoại lệ.',
        example: 'SOP báo cáo tuần 4 bước: Tổ điền Form → Tự cộng → PHT duyệt → Lưu Drive.',
        theory: 'Công việc chạy ổn định, không bị tắc khi văn thư hay tổ trưởng vắng mặt.',
      },
      bullets: [],
      note: 'Mỗi trường chỉ cần viết SOP 1 trang cho 3–5 việc lặp lại nhiều nhất.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 3',
      title: 'Chỉ số KPI thực chất vs KPI hình thức',
      takeaway: 'Đo "công việc nhẹ đi bao nhiêu phút", KHÔNG đo "ai đăng nhập nhiều lần hơn".',
      visual: 'kpi-compare',
      pedagogy: {
        concept: 'KPI là con số đo hiệu quả trước và sau khi đổi mới.',
        example: 'ĐÚNG: Tổng hợp báo cáo giảm từ 120 phút → 20 phút. SAI: Số lượt đăng nhập.',
        theory: 'KPI thực chất tạo động lực thật; KPI hình thức khiến giáo viên làm đối phó.',
      },
      bullets: [],
      note: 'Nhắc căn cứ TT 15/2026 Điều 21: Hồ sơ quản lý dùng dạng điện tử là chủ yếu, bỏ in giấy trùng khi đã ký số.',
    },
    {
      kicker: 'BUỔI 3 · THỰC HÀNH P3',
      title: 'Thực hành ngay Sản phẩm P3 (Lab L03 & L04)',
      takeaway: 'Chấm dứt cảnh copy-paste báo cáo tuần từ nhóm Zalo.',
      bullets: [
        'Lab L03: Kéo-thả tạo Bảng Kanban công tác tuần cho trường bạn.',
        'Lab L04: Thực hành Báo cáo tuần tự cộng tổng, tự báo lỗi và tách riêng tổ chưa nộp.',
        'Ghi nhớ: Kanban nhìn rõ việc tắc · SOP 1 trang · KPI đo giảm tải thật.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L03, L04 và lưu minh chứng P3.',
    },
  ],

  // BUỔI 4
  b4: [
    {
      kicker: 'NGÀY 2 · BUỔI 4 · MỞ ĐẦU',
      title: 'Dữ liệu sạch, Phân quyền & An toàn thông tin',
      takeaway: 'Dữ liệu sạch thì máy mới tính được; bảo mật tốt để bảo vệ học sinh và nhà trường.',
      bullets: [
        'Sửa 4 lỗi làm hỏng bảng tính Excel / Google Sheets',
        'Nắm chắc: Phân quyền tối thiểu · Ẩn danh (Luật 91/2025) · 2FA · Sao lưu 3-2-1',
        'Sản phẩm P4: Tệp dữ liệu sạch + Ma trận quyền + Kế hoạch phòng sự cố',
      ],
      note: 'Buổi 4 trang bị kỹ năng thiết thực bảo vệ trực tiếp tài khoản của trường và từng giáo viên.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 1',
      title: 'Dữ liệu sạch (Bảng tính chuẩn) là gì?',
      takeaway: 'Bảng gộp nhiều ô (Merge cells) đẹp để in nhưng máy tính KHÔNG cộng được.',
      visual: 'clean-data',
      pedagogy: {
        concept: '1 dòng tiêu đề · Không gộp ô · 1 cột chỉ chứa đúng 1 kiểu dữ liệu.',
        example: 'Ô điểm chỉ gõ số 8.5 (không gõ "8,5 điểm"); ngày thống nhất YYYY-MM-DD.',
        theory: 'Quy tắc "Rác vào → Rác ra": dữ liệu sạch là nền móng của Dashboard & AI.',
      },
      bullets: [],
      note: 'Cho học viên xem 4 lỗi hay gặp nhất ở bảng Excel trường học: gộp ô, lẫn chữ vào số, sai định dạng ngày, thừa khoảng trắng.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 2',
      title: 'Xác thực 2 lớp (2FA) là gì?',
      takeaway: 'Lắp thêm ổ khóa thứ 2 ngay trên điện thoại — lộ mật khẩu vẫn an toàn.',
      visual: 'lock-2fa',
      pedagogy: {
        concept: 'Đăng nhập = Mật khẩu (thứ bạn nhớ) + Mã 6 số điện thoại (thứ bạn cầm).',
        example: 'Bật 2FA cho Email trường, Fanpage, Học bạ số và phần mềm kế toán.',
        theory: 'Ngăn hơn 90% nguy cơ bị chiếm đoạt tài khoản nhà trường.',
      },
      bullets: [],
      note: 'Nhắc thêm: Phân quyền tệp Drive theo nguyên tắc tối thiểu (Xem / Nhận xét / Chỉ người phụ trách mới Sửa).',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 3',
      title: 'Nguyên tắc Sao lưu 3-2-1 & Ứng phó lừa đảo',
      takeaway: 'Không để hồ sơ 5 năm của trường nằm trong duy nhất 1 chiếc máy tính.',
      visual: 'backup-321',
      pedagogy: {
        concept: '3 bản sao · 2 loại thiết bị (máy tính + ổ rời) · 1 bản đám mây ngoài trường.',
        example: 'Sổ điểm & kế toán sao lưu cuối tháng; cảnh giác link lạ "nhận trợ cấp".',
        theory: 'Hỏng máy hay dính mã độc vẫn khôi phục 100%; lỡ bấm link lạ → ngắt mạng, đổi mật khẩu ngay.',
      },
      bullets: [],
      note: 'Định kỳ mở thử bản sao lưu để chắc chắn tệp đọc được khi cần.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH P4',
      title: 'Thực hành ngay Sản phẩm P4 (Lab L05 & L06)',
      takeaway: 'Làm sạch bảng tính bẩn và rà soát lỗ hổng bảo mật ngay trên trình duyệt.',
      bullets: [
        'Lab L05: Tự động phát hiện và làm sạch bảng dữ liệu mẫu bị lỗi.',
        'Lab L06: Kiểm tra dữ liệu nhạy cảm, lập ma trận phân quyền & kế hoạch 3-2-1.',
        'Ghi nhớ: Không gộp ô · Bật 2FA hôm nay · Sao lưu 3-2-1.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L05, L06 làm minh chứng P4.',
    },
  ],

  // BUỔI 5
  b5: [
    {
      kicker: 'NGÀY 3 · BUỔI 5 · MỞ ĐẦU',
      title: 'AI tạo sinh, Viết câu lệnh R-C-T-I-F & Sổ tay pháp quy',
      takeaway: 'Coi AI như "trợ lý tập sự đánh máy cực nhanh": giao việc rõ và luôn kiểm tra lại.',
      bullets: [
        'Hiểu đúng bản chất AI tạo sinh và lỗi "Ảo giác AI" (bịa số hiệu văn bản)',
        'Thuộc ngay công thức 5 mảnh ghép R-C-T-I-F',
        'Sản phẩm P5: 10 câu lệnh an toàn + Sổ tay pháp quy NotebookLM có nguồn',
      ],
      note: 'Mở đầu Ngày 3 bằng cách giải thích AI thật bình dân, tránh mọi từ ngữ lập trình.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 1',
      title: 'Công thức viết câu lệnh 5 phần (R-C-T-I-F)',
      takeaway: 'Giao việc chung chung nhận bản nháp hời hợt; ghép đủ 5 mảnh nhận kết quả dùng ngay.',
      visual: 'rctif-5',
      pedagogy: {
        concept: 'R (Vai trò) + C (Bối cảnh) + T (Nhiệm vụ) + I (Dữ liệu/Cấm) + F (Định dạng).',
        example: '"Đóng vai PHT THCS (R), tổng hợp 4/5 tổ (C)... không bịa tổ 5 (I), dưới 200 từ (F)."',
        theory: 'Làm chủ 1 công thức này dùng được cho mọi AI (ChatGPT, Gemini, Copilot).',
      },
      bullets: [],
      note: 'Nhắc về Ảo giác AI: AI viết rất trôi chảy nhưng hay bịa số hiệu Thông tư; tuyệt đối không tin 100% mà không kiểm tra.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 2',
      title: 'AI có căn cứ (Grounded AI / NotebookLM) là gì?',
      takeaway: 'Khoanh vùng bắt AI chỉ được đọc đúng văn bản pháp quy nhà trường nạp vào.',
      visual: 'grounded-ai',
      pedagogy: {
        concept: 'AI chỉ trả lời từ tệp PDF/Word bạn tải lên và đánh số trích dẫn trang.',
        example: 'Nạp TT 15, TT 18, TT 70 vào NotebookLM → hỏi là ra đúng Điều/Khoản trong 30 giây.',
        theory: 'Giảm tối đa "ảo giác AI", đảm bảo văn bản nhà trường đúng căn cứ pháp luật.',
      },
      bullets: [],
      note: 'Lưu ý an toàn: Chỉ tải văn bản pháp quy công khai hoặc quy chế đã ẩn danh, không tải hồ sơ cá nhân.',
    },
    {
      kicker: 'BUỔI 5 · THỰC HÀNH P5',
      title: 'Thực hành ngay Sản phẩm P5 (Lab L07 & L08)',
      takeaway: 'AI làm nhanh 70% bản nháp; Con người kiểm duyệt 100% trước khi ban hành.',
      bullets: [
        'Lab L07: Ghép câu lệnh R-C-T-I-F an toàn (có bộ lọc tự động chặn SĐT/CCCD).',
        'Lab L08: Thực hành tra cứu có trích dẫn nguồn theo mô hình Sổ tay pháp quy.',
        'Ghi nhớ: Không đưa dữ liệu thật · Luôn kiểm số hiệu văn bản · Con người ký duyệt.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L07, L08 làm minh chứng P5.',
    },
  ],

  // BUỔI 6
  b6: [
    {
      kicker: 'NGÀY 3 · BUỔI 6 · MỞ ĐẦU',
      title: 'Bài dạy 4C, Khảo thí thông minh, Dashboard & AI Skill',
      takeaway: 'Dùng công nghệ phục vụ thẳng 2 việc lõi: Dạy học sinh hiểu sâu hơn & Nhìn rõ số liệu.',
      bullets: [
        'Nắm 4 nhịp bài dạy 4C (Context – Challenge – Concept – Conclusion)',
        'Hiểu Dashboard ("bảng đồng hồ xe máy") & Đóng gói AI Skill 4 ngăn',
        'Sản phẩm P6: Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử',
      ],
      note: 'Buổi 6 kết nối trực tiếp chuyên môn giảng dạy và quản trị dữ liệu.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 1',
      title: 'Khung bài dạy 4C là gì?',
      takeaway: 'Để học sinh gặp tình huống thật & tự khám phá trước, giáo viên chốt kiến thức sau.',
      visual: 'model-4c',
      pedagogy: {
        concept: '4 nhịp: Bối cảnh → Thử thách → Khái niệm → Kết luận (khác 4 kỹ năng TK21).',
        example: 'Toán 4: Chia bánh → 1/2 hay 2/4 nhiều hơn? → Tô màu mô hình → Rút quy tắc.',
        theory: 'AI giúp tìm bối cảnh hay và phiếu học tập phân hóa, tiết học sinh động hơn.',
      },
      bullets: [],
      note: 'Kết hợp Khảo thí thông minh: chấm nhanh & phát hiện câu nhiều HS sai để dạy bù đúng lỗ hổng.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 2',
      title: 'Kỹ năng AI đóng gói (AI Skill / Gem) là gì?',
      takeaway: 'Dạy trợ lý AI đúng 1 lần, lưu lại cho cả tổ chuyên môn dùng chuẩn suốt năm học.',
      visual: 'ai-skill-box',
      pedagogy: {
        concept: 'Hộp 4 ngăn: Khi nào dùng · Các bước · Mẫu chuẩn trường · Rào chắn cấm sai.',
        example: 'AI Skill nhận xét Học bạ TT 27: nhập mức đạt ẩn danh → ra câu nhận xét chuẩn.',
        theory: 'Giáo viên không rành viết câu lệnh vẫn bấm dùng ngay và đảm bảo đồng đều chất lượng.',
      },
      bullets: [],
      note: 'Nhắc thêm về Dashboard (Lab L11): 1 màn hình nhìn 3–5 chỉ số chính có mẫu số, phát hiện sớm lớp cần hỗ trợ.',
    },
    {
      kicker: 'BUỔI 6 · THỰC HÀNH P6',
      title: 'Thực hành ngay Sản phẩm P6 (Lab L09 – L12)',
      takeaway: 'Trải nghiệm trọn bộ 4C, Ma trận đề, Dashboard và AI Skill ngay trên trình duyệt.',
      bullets: [
        'Lab L09 & L10: Tạo khung bài dạy 4C và phân tích kết quả khảo thí.',
        'Lab L11 & L12: Dựng Dashboard có mẫu số và đóng gói 1 AI Skill kèm kiểm thử an toàn.',
        'Ghi nhớ: 4C lấy HS làm trung tâm · Dashboard phải có mẫu số · AI Skill phải có rào chắn.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L11, L12 làm minh chứng P6.',
    },
  ],

  // BUỔI 7
  b7: [
    {
      kicker: 'NGÀY 4 · BUỔI 7 · MỞ ĐẦU',
      title: 'Trường học thông minh, Liêm chính AI & Dự giờ số',
      takeaway: 'Thông minh ở cách tổ chức dạy học và quản trị, KHÔNG phải mua thiết bị đắt tiền.',
      bullets: [
        'Nắm 4 trụ cột đồng bộ của Lớp học thông minh & vai trò hệ thống LMS',
        'Quy tắc Đèn giao thông (Đỏ – Vàng – Xanh) giúp học sinh dùng AI trung thực',
        'Phiếu dự giờ số 20 điểm: chấm hiệu quả học tập, không chấm hiệu ứng slide',
      ],
      note: 'Buổi 7 định hướng đầu tư bền vững và đổi mới tiêu chí dự giờ.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 1',
      title: '4 trụ cột đồng bộ của Lớp học thông minh',
      takeaway: 'Con người & học liệu đi trước, thiết bị đi cùng — thiếu 1 trụ cột ngôi nhà sẽ nghiêng.',
      visual: 'smart-4pillars',
      pedagogy: {
        concept: '4 trụ cột: Hạ tầng · Hệ thống LMS (giao/thu bài 24/7) · Học liệu số · Sư phạm số.',
        example: 'Dùng máy chiếu sẵn có + kho PhET/GeoGebra tốt hơn mua tivi đắt rồi đắp chiếu.',
        theory: 'Tránh 4 sai lầm: mua trước tập huấn sau, làm phong trào, bỏ quên bảo trì.',
      },
      bullets: [],
      note: 'Mầm non không dùng LMS cho trẻ tự thao tác; tập trung kho học liệu giáo viên và kênh kết nối phụ huynh.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 2',
      title: 'Liêm chính học thuật khi HS dùng AI (Đèn giao thông)',
      takeaway: 'Không cấm đoán cực đoan — quy định rõ 3 màu Đỏ, Vàng, Xanh cho từng bài tập.',
      visual: 'traffic-light',
      pedagogy: {
        concept: 'Liêm chính = trung thực, không chép bài AI viết rồi nhận là của mình.',
        example: 'Kiểm tra trên lớp = Đèn Đỏ; làm dự án có ghi chú phần nhờ AI = Đèn Vàng.',
        theory: 'Rèn học sinh tư duy phản biện và tự chịu trách nhiệm với bài làm.',
      },
      bullets: [],
      note: 'Nhắc tiêu chí Dự giờ số 20 điểm: Sư phạm (6đ) · HS chủ động (6đ) · CNTT đúng lúc & an toàn (5đ) · Hiệu quả thật (3đ).',
    },
    {
      kicker: 'BUỔI 7 · THỰC HÀNH',
      title: 'Thực hành chẩn đoán 4 trụ cột & Phiếu dự giờ (Lab L13)',
      takeaway: 'Kết quả chẩn đoán hôm nay là đầu vào trực tiếp cho Đề án Buổi 8.',
      bullets: [
        'Lab L13: Tự chấm điểm 4 trụ cột trường mình và chọn lộ trình theo cấp học.',
        'Thực hành AI Buổi 7: Soạn Quy tắc Đèn giao thông AI và Phiếu dự giờ 20 điểm.',
        'Ghi nhớ: 4 trụ cột đồng bộ · Đèn giao thông AI · Dự giờ chấm hiệu quả học của HS.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L13 chuẩn bị cho Workshop Buổi 8.',
    },
  ],

  // BUỔI 8
  b8: [
    {
      kicker: 'NGÀY 4 · BUỔI 8 · MỞ ĐẦU',
      title: 'Workshop Đề án CĐS & AI (2026–2030) & Bế giảng',
      takeaway: 'Ghép toàn bộ sản phẩm P1–P6 thành 1 bản Đề án khả thi, làm được ngay khi về trường.',
      bullets: [
        'Viết Mục tiêu SMART rõ con số, rõ thời hạn',
        'Ưu tiên giải pháp "0 đồng làm trước" (tận dụng công cụ sẵn có)',
        'Hoàn thiện Đề án P7 & rà soát đủ 7 sản phẩm Portfolio (40% + 60%)',
      ],
      note: 'Dành phần lớn thời gian Buổi 8 cho Workshop hoàn thiện Đề án và chia sẻ giữa 4 cấp học.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM 1',
      title: 'Mục tiêu SMART là gì? (Cách viết mục tiêu làm được thật)',
      takeaway: 'Bỏ câu chung chung "đẩy mạnh CNTT" — viết rõ việc gì, bao nhiêu %, hạn nào.',
      visual: 'smart-5',
      pedagogy: {
        concept: 'Cụ thể (S) – Đo được (M) – Khả thi (A) – Giảm việc thật (R) – Có hạn (T).',
        example: '"Đến 5/2027, 5/5 tổ nộp báo cáo 1 Form, giảm tổng hợp từ 120 → 20 phút."',
        theory: 'Mục tiêu SMART giúp dễ phân công RACI và dễ kiểm chứng kết quả.',
      },
      bullets: [],
      note: 'Gợi ý học viên ghép 6 phần Đề án từ các sản phẩm P1–P6 đã có sẵn.',
    },
    {
      kicker: 'BUỔI 8 · HỒ SƠ SẢN PHẨM',
      title: 'Checklist 7 Sản phẩm (P1–P7) & Đánh giá 40% + 60%',
      takeaway: '40% Quá trình (P1–P6) + 60% Đề án cuối khóa (P7) — chấm trên sản phẩm thật.',
      bullets: [],
      table: {
        headers: ['Mã', 'Sản phẩm đầu ra', 'Buổi'],
        rows: [
          ['P1', 'Phiếu tự đánh giá CĐS có minh chứng + Quy hoạch kênh phụ huynh', 'Buổi 1'],
          ['P2', 'Ma trận RACI (đúng 1 chữ A) + Quy tắc Văn hóa số + Thắng lợi 30 ngày', 'Buổi 2'],
          ['P3', 'Kanban + Báo cáo 1 lần + SOP 1 trang + KPI trước/sau', 'Buổi 3'],
          ['P4', 'Tệp dữ liệu sạch + Ma trận phân quyền + Sao lưu 3-2-1', 'Buổi 4'],
          ['P5', '10 câu lệnh R-C-T-I-F an toàn + Sổ tay pháp quy có nguồn', 'Buổi 5'],
          ['P6', 'Dashboard có mẫu số + 1 gói AI Skill đã kiểm thử', 'Buổi 6'],
          ['P7', 'Đề án CĐS & AI cấp trường 2026–2030 (gồm Phiếu dự giờ Buổi 7)', 'Buổi 7–8'],
        ],
      },
      note: 'Hướng dẫn học viên kiểm tra đủ 7 mục trên trang Hồ sơ sản phẩm (/portfolio).',
    },
    {
      kicker: 'BUỔI 8 · BẾ GIẢNG',
      title: 'Cam kết 1 việc nhỏ làm ngay tuần tới',
      takeaway: 'Chuyển đổi số bắt đầu từ 1 việc thiết thực giúp thầy cô nhẹ việc hơn ngay tuần sau.',
      bullets: [
        'Chọn ĐÚNG 1 việc nhỏ làm ngay: Bật 2FA · Bỏ 1 file Excel trùng · Thống nhất 5 điều Zalo.',
        'Đại diện 4 cấp học (MN – TH – THCS – THPT) chia sẻ nhanh 2 phút.',
        'Chúc mừng các Thầy/Cô hoàn thành khóa bồi dưỡng tại Học viện Quản lý giáo dục (NAEM)!',
      ],
      note: 'Cảm ơn sự đồng hành của học viên và chụp ảnh lưu niệm cuối khóa.',
    },
  ],
};
