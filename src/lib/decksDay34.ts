import type { TrainerSlide } from './sessionKits';

/**
 * Bộ slide Ngày 3–4 (Buổi 5–8), xây dựng theo đúng mạch tiến trình của
 * "Kịch bản giảng dạy 4 ngày CĐS & AI cho CBQL các cấp".
 */
export const DECKS_DAY34: Record<string, TrainerSlide[]> = {
  // =========================================================================
  // BUỔI 5 · SÁNG NGÀY 3 · MỤC 8 (PHẦN 1) – TỔNG QUAN AI, CÂU LỆNH, SỔ TAY PHÁP QUY
  // =========================================================================
  b5: [
    {
      kicker: 'NGÀY 3 · BUỔI 5 · MỞ ĐẦU',
      title: 'Tổng quan AI tạo sinh, Kỹ thuật viết câu lệnh và Sổ tay pháp quy điện tử',
      takeaway: 'Mục 8 (Phần 1) – Mô-đun 3 · 08:00–11:30 · Sản phẩm P5: Thư viện 10 câu lệnh quản trị và Sổ tay pháp quy có trích dẫn nguồn.',
      bullets: [
        'Mục tiêu 1: Hiểu cơ chế AI tạo sinh, 4 rủi ro và 5 nguyên tắc vàng sử dụng an toàn',
        'Mục tiêu 2: Viết câu lệnh đủ 5 thành phần R-C-T-I-F và 3 kỹ thuật nâng cao',
        'Mục tiêu 3: Xây dựng sổ tay pháp quy trên công cụ AI có căn cứ (NotebookLM)',
      ],
      note: 'Tiếp nối Buổi 4: chỉ đưa vào AI dữ liệu đã ẩn danh hoặc văn bản công khai.',
    },
    {
      kicker: 'BUỔI 5 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 5 (210 phút)',
      takeaway: 'Học viên thực hành viết câu lệnh ngay trong phần lý thuyết và dành 60 phút cuối để hoàn thiện sản phẩm.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['08:00 – 08:40', 'AI tạo sinh và 5 nguyên tắc vàng', 'Phân loại dữ liệu được/không được đưa vào AI; thử phát hiện ảo giác', 'Nắm vùng cấm dữ liệu'],
          ['08:40 – 09:30', 'Câu lệnh R-C-T-I-F và kỹ thuật nâng cao', 'Viết 2 câu lệnh soạn văn bản thực tế', 'Câu lệnh mẫu đầu tiên'],
          ['09:30 – 09:45', 'Giải lao', 'Đăng nhập NotebookLM, tải gói văn bản', '—'],
          ['09:45 – 10:30', 'AI có căn cứ – Sổ tay pháp quy', 'Tạo sổ tay, kiểm chứng trích dẫn', 'Sổ tay khởi tạo'],
          ['10:30 – 11:30', 'Thực hành phân hóa 4 cấp học', 'Nạp 5 văn bản, đặt 3 câu hỏi; soạn kế hoạch và bài truyền thông', 'Sản phẩm P5'],
        ],
      },
      note: 'Kiểm tra mạng và tài khoản của học viên ngay đầu buổi để không mất thời gian thực hành.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 1',
      title: 'AI tạo sinh hoạt động như thế nào?',
      takeaway: 'AI dự đoán từ tiếp theo có xác suất cao nhất; viết trôi chảy nhưng không tự kiểm chứng sự thật.',
      pedagogy: {
        concept: 'Mô hình ngôn ngữ lớn học từ khối lượng lớn văn bản để dự đoán chuỗi từ tiếp theo. | AI đa phương thức xử lý được văn bản, hình ảnh, âm thanh. | AI không "biết" dữ liệu riêng của trường nếu không được cung cấp.',
        example: 'Làm tốt: "Viết thư mời phụ huynh họp đầu năm, giọng trang trọng, dưới 150 từ". | Không làm được: "Hôm nay trường tôi có bao nhiêu học sinh nghỉ?" – AI sẽ đoán.',
        theory: 'Dùng AI để soạn bản nháp, gợi ý, tóm tắt tài liệu đã cung cấp. | Con người kiểm tra số liệu, căn cứ và chịu trách nhiệm ban hành.',
      },
      bullets: [],
      table: {
        headers: ['Nhóm công cụ', 'Ví dụ', 'Dùng cho'],
        rows: [
          ['Trợ lý hội thoại', 'Gemini, ChatGPT, Copilot', 'Soạn thảo, tóm tắt, gợi ý ý tưởng'],
          ['AI có căn cứ', 'NotebookLM (Gemini Notebook)', 'Tra cứu văn bản có trích dẫn nguồn'],
          ['Thiết kế, trình chiếu', 'Canva, Gamma', 'Tạo bài trình bày, ấn phẩm truyền thông'],
        ],
      },
      note: 'Giải thích bằng ví von: AI là "thư ký tập sự đánh máy rất nhanh" – cần giao việc rõ và đọc duyệt lại.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 2',
      title: 'Bốn rủi ro khi sử dụng AI trong nhà trường',
      takeaway: 'Nhận diện rủi ro trước khi khai thác lợi ích; Luật Trí tuệ nhân tạo 134/2025/QH15 có hiệu lực từ 01/3/2026.',
      bullets: [],
      table: {
        headers: ['Rủi ro', 'Biểu hiện', 'Biện pháp phòng ngừa'],
        rows: [
          ['Rò rỉ dữ liệu', 'Dán danh sách học sinh thật, hồ sơ cá nhân vào công cụ công cộng', 'Chỉ dùng dữ liệu ẩn danh (HS01, HS02), không có tên, số định danh, số điện thoại'],
          ['Ảo giác', 'AI trích dẫn văn bản không tồn tại hoặc sai điều khoản', 'Kiểm chứng mọi số hiệu văn bản; dùng AI có căn cứ khi tra cứu pháp quy'],
          ['Thiên kiến', 'Nhận xét rập khuôn, định kiến về giới, vùng miền, hoàn cảnh', 'Rà soát ngôn từ, yêu cầu AI giải thích căn cứ nhận định'],
          ['Bản quyền', 'Dùng hình ảnh, tài liệu không rõ nguồn', 'Ghi nguồn, ưu tiên học liệu mở, ghi rõ phần có AI hỗ trợ'],
        ],
      },
      note: 'Hoạt động nhanh (5 phút): yêu cầu một AI mở trích dẫn "quy định về học bạ số", sau đó đối chiếu với TT 70/2026 để phát hiện sai lệch.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 3',
      title: 'Năm nguyên tắc vàng sử dụng AI an toàn, có trách nhiệm',
      takeaway: 'Con người luôn ở trong vòng kiểm soát; AI hỗ trợ, không thay thế quyết định của người có thẩm quyền.',
      pedagogy: {
        concept: '(1) Dữ liệu tối thiểu, đúng mục đích | (2) Kiểm chứng và có nguồn | (3) Con người phê duyệt cuối cùng | (4) Minh bạch và công bằng | (5) Bảo mật và trách nhiệm.',
        example: 'Vùng cấm: hồ sơ định danh, ảnh và giọng nói trẻ em, dữ liệu sức khỏe, bảng điểm gắn tên, tài liệu nội bộ chưa công khai. | Vùng được phép: văn bản pháp quy công khai, dữ liệu mẫu, số liệu tổng hợp đã ẩn danh.',
        theory: 'AI không chấm điểm, xếp loại chính thức, quyết định tuyển sinh, thi đua, kỷ luật hay phê duyệt văn bản. | Ghi rõ khi một sản phẩm có sự hỗ trợ của AI.',
      },
      bullets: [],
      note: 'Phát bảng 5 nguyên tắc vàng để học viên dán tại phòng làm việc.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 4',
      title: 'Câu lệnh 5 thành phần R-C-T-I-F',
      takeaway: 'Giao việc đủ 5 thành phần thì nhận được bản nháp dùng được ngay từ lần đầu.',
      visual: 'rctif-5',
      pedagogy: {
        concept: 'R – Vai trò | C – Bối cảnh đơn vị | T – Nhiệm vụ cụ thể | I – Dữ liệu đầu vào và ràng buộc | F – Định dạng kết quả.',
        example: 'Chưa đạt: "Viết báo cáo tuần". | Đạt: "Đóng vai Phó Hiệu trưởng THCS (R), tổng hợp báo cáo của 4/5 tổ đã nộp (C), nêu 3 kết quả chính và việc còn thiếu (T), chỉ dùng bảng ẩn danh dưới đây, không suy diễn số liệu tổ 5 (I), dưới 200 từ, có bảng (F)".',
        theory: 'Một công thức dùng được cho mọi công cụ AI. | Lưu câu lệnh tốt vào thư viện dùng chung của tổ để tái sử dụng.',
      },
      bullets: [],
      note: 'Học viên viết ngay 2 câu lệnh R-C-T-I-F để soạn một công văn hoặc kế hoạch thực tế của trường.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 5',
      title: 'Ba kỹ thuật nâng cao chất lượng câu lệnh',
      takeaway: 'Khi kết quả chưa đạt, không hỏi lại từ đầu mà tinh chỉnh từng vòng với yêu cầu cụ thể.',
      bullets: [],
      table: {
        headers: ['Kỹ thuật', 'Cách làm', 'Ví dụ tại trường'],
        rows: [
          ['Suy luận từng bước', 'Yêu cầu AI trình bày các bước lập luận trước khi kết luận', 'Phân tích nguyên nhân tỷ lệ chuyên cần giảm theo từng bước'],
          ['Đưa mẫu tham khảo', 'Cung cấp 1–2 đoạn mẫu văn phong của trường', 'Đưa 2 thông báo cũ để AI viết thông báo mới cùng giọng văn'],
          ['Tinh chỉnh lặp', 'Sửa từng vòng: rút gọn, đổi giọng, thêm bảng', '"Rút còn 120 từ, giữ nguyên số liệu, thêm dòng hạn nộp"'],
        ],
      },
      note: 'Trình diễn quy trình 4 bước dùng AI: soạn kế hoạch năm học → tổng hợp báo cáo tổ → số hóa biên bản họp → viết tin truyền thông 3 kênh.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 6',
      title: 'Quy trình 4 bước phối hợp Người – AI soạn thảo văn bản',
      takeaway: 'AI làm nhanh phần bản nháp; con người quyết định tính chính xác và chịu trách nhiệm.',
      bullets: [
        'Bước 1 · Người: xác định mục tiêu văn bản, chuẩn bị thông tin đã ẩn danh',
        'Bước 2 · AI: tạo bản nháp từ câu lệnh R-C-T-I-F hoặc từ sổ tay có căn cứ',
        'Bước 3 · Người: soát 3 điểm – căn cứ pháp lý đúng chưa · số liệu khớp chưa · giọng văn phù hợp chưa',
        'Bước 4 · Người: hoàn thiện đúng thể thức NĐ 30/2020, trình ký và lưu trữ',
      ],
      note: 'Nhấn mạnh: không sao chép nguyên văn trích dẫn pháp lý do AI tự tạo khi chưa đối chiếu văn bản gốc.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 7',
      title: 'AI có căn cứ (NotebookLM) – Sổ tay pháp quy điện tử',
      takeaway: 'Khoanh vùng để AI chỉ trả lời từ đúng bộ văn bản nhà trường nạp vào, kèm trích dẫn kiểm chứng ngay.',
      visual: 'grounded-ai',
      pedagogy: {
        concept: 'AI có căn cứ chỉ trích xuất câu trả lời từ tài liệu được tải lên. | Mỗi câu trả lời có số trích dẫn trỏ tới đoạn văn bản gốc.',
        example: 'Quy trình 4 bước: (1) Nạp Luật, Điều lệ, Thông tư, Quy chế trường | (2) Đặt câu hỏi tình huống | (3) Bấm trích dẫn để kiểm chứng | (4) Tạo bộ hỏi – đáp, bản tóm tắt dạng âm thanh cho đội ngũ.',
        theory: 'Giảm tối đa ảo giác khi tra cứu quy định. | Chỉ nạp văn bản công khai hoặc quy chế đã ẩn danh.',
      },
      bullets: [],
      note: 'Học viên tạo 1 sổ tay mới trên tài khoản cá nhân ngay trong phần trình diễn.',
    },
    {
      kicker: 'BUỔI 5 · THỰC HÀNH (10:30 – 11:30)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Mỗi học viên: nạp tối thiểu 5 văn bản đặc thù cấp học, đặt 3 câu hỏi điều hành; soạn 1 kế hoạch chuyên môn và 1 bài truyền thông.',
      bullets: [
        'Bước 1 (20 phút): Tạo sổ tay pháp quy, nạp 5 văn bản, đặt 3 câu hỏi tình huống và kiểm chứng trích dẫn',
        'Bước 2 (25 phút): Dùng câu lệnh R-C-T-I-F soạn 1 kế hoạch chuyên môn và 1 bài truyền thông trang thông tin',
        'Bước 3 (15 phút): Lưu 10 câu lệnh tốt nhất vào thư viện của tổ; nộp Hồ sơ sản phẩm P5',
      ],
      levels: {
        MN: 'Sổ tay: Điều lệ trường mầm non, TT 51/2020, QĐ 1904, quy định an toàn thực phẩm, quy chế chi tiêu nội bộ | Soạn kế hoạch Ngày hội bé đến trường hoặc chuyên đề dinh dưỡng + bài đăng gửi phụ huynh',
        TH: 'Sổ tay: Điều lệ trường tiểu học, TT 27/2020, TT 18/2026, TT 02/2025, QĐ 4725 | Soạn kế hoạch bồi dưỡng giáo viên và tổng hợp báo cáo sơ kết từ 5 tổ khối',
        THCS: 'Sổ tay: Điều lệ trường phổ thông, TT 22/2021, TT 09/2021, TT 18/2026, nội quy học sinh | Tra cứu tình huống xét lên lớp khi học sinh nghỉ quá 45 buổi; soạn biên bản họp hội đồng kèm bảng giao việc',
        THPT: 'Sổ tay: TT 22/2021, Quy chế thi tốt nghiệp THPT, TT 18/2026, Quy chế dân chủ | Phân tích SWOT từ báo cáo năm học trước để lập dự thảo kế hoạch chiến lược 2026–2030',
      },
      note: 'Giảng viên kiểm tra chất lượng trích dẫn và văn phong hành chính theo NĐ 30/2020. Có thể dùng Phòng thực hành L07 (câu lệnh) và L08 (tra cứu có căn cứ).',
    },
    {
      kicker: 'BUỔI 5 · TIÊU CHÍ SẢN PHẨM P5',
      title: 'Tiêu chí đánh giá Sản phẩm P5',
      takeaway: 'Câu lệnh an toàn và sổ tay có trích dẫn kiểm chứng được là hai yêu cầu cốt lõi.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Thư viện câu lệnh', 'Câu lệnh chung chung', '10 câu lệnh đủ R-C-T-I-F', 'Có ví dụ kết quả tốt/chưa tốt và cách tinh chỉnh'],
          ['An toàn dữ liệu', 'Có thông tin định danh', 'Chỉ dữ liệu ẩn danh', 'Có ràng buộc chống suy diễn trong câu lệnh'],
          ['Sổ tay pháp quy', 'Dưới 5 văn bản hoặc sai cấp học', '5 văn bản đúng cấp học còn hiệu lực', 'Câu trả lời có trích dẫn đã kiểm chứng'],
          ['Văn bản soạn thảo', 'Sai thể thức', 'Đúng thể thức NĐ 30/2020', 'Đúng thể thức, căn cứ chính xác, sát thực tế'],
        ],
      },
      note: 'P5 tính vào 40% điểm quá trình.',
    },
    {
      kicker: 'BUỔI 5 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Chiều nay: AI trong dạy học, khảo thí, phân tích dữ liệu và đóng gói Kỹ năng AI.',
      bullets: [
        'AI viết nhanh nhưng có thể tạo thông tin không có thật: luôn kiểm chứng',
        'Giao việc đủ 5 thành phần R-C-T-I-F',
        'Tra cứu quy định bằng AI có căn cứ, chỉ với văn bản công khai',
      ],
      note: 'Chuẩn bị cho Buổi 6: tải bộ dữ liệu điểm mẫu đã ẩn danh.',
    },
  ],

  // =========================================================================
  // BUỔI 6 · CHIỀU NGÀY 3 · MỤC 8 (PHẦN 2) – DẠY HỌC 4C, KHẢO THÍ, BẢNG ĐIỀU KHIỂN, KỸ NĂNG AI
  // =========================================================================
  b6: [
    {
      kicker: 'NGÀY 3 · BUỔI 6 · MỞ ĐẦU',
      title: 'AI trong dạy học, khảo thí, phân tích dữ liệu và Đóng gói Kỹ năng AI',
      takeaway: 'Mục 8 (Phần 2) – Mô-đun 3 · 13:30–17:00 · Sản phẩm P6: Bảng điều khiển chỉ số giáo dục và 1 gói Kỹ năng AI hoàn chỉnh.',
      bullets: [
        'Mục tiêu 1: Chỉ đạo thiết kế bài dạy số theo mô hình 4C và khảo thí thông minh',
        'Mục tiêu 2: Phân tích dữ liệu theo 4 cấp độ và dựng bảng điều khiển quản trị',
        'Mục tiêu 3: Đóng gói một Kỹ năng AI 4 thành phần và kiểm thử trước khi dùng chung',
      ],
      note: 'Buổi học chia đều lý thuyết và thực hành; ưu tiên thời gian cho phần dựng bảng điều khiển.',
    },
    {
      kicker: 'BUỔI 6 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 6 (210 phút)',
      takeaway: 'Hai sản phẩm trong một buổi: bảng điều khiển và gói Kỹ năng AI.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['13:30 – 14:15', 'Dạy học 4C và khảo thí thông minh', 'Thảo luận liêm chính học thuật, tránh giáo án rập khuôn', 'Nắm quy trình 4 bước khảo thí'],
          ['14:15 – 15:10', 'Phân tích dữ liệu 4 cấp độ và bảng điều khiển', 'Ẩn danh dữ liệu, phân tích phổ điểm', 'Nhận xét chuyên sâu từ dữ liệu mẫu'],
          ['15:10 – 15:25', 'Giải lao', 'Nhận khung mẫu đặc tả Kỹ năng AI', '—'],
          ['15:25 – 16:05', 'Kỹ năng AI chuyên biệt', 'Chọn 1 quy trình lặp lại để thiết kế đặc tả', 'Bản đặc tả Kỹ năng AI'],
          ['16:05 – 17:00', 'Thực hành phân hóa 4 cấp học', 'Dựng bảng điều khiển + đóng gói, kiểm thử chéo Kỹ năng AI', 'Sản phẩm P6'],
        ],
      },
      note: 'Kiểm tra trước quyền truy cập Looker Studio của học viên; nếu không có, dùng Phòng thực hành L11.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 1',
      title: 'Chỉ đạo thiết kế bài dạy số theo mô hình 4C',
      takeaway: 'Học sinh gặp tình huống thật và tự khám phá trước, giáo viên hệ thống hóa sau.',
      visual: 'model-4c',
      pedagogy: {
        concept: 'Context – Bối cảnh gần gũi | Challenge – Thử thách nhận thức | Concept – Hình thành kiến thức | Conclusion – Kết luận và vận dụng.',
        example: 'Toán 4 – Phân số bằng nhau: chia bánh (bối cảnh) → 1/2 hay 2/4 nhiều hơn? (thử thách) → tô màu mô hình (khái niệm) → giải thích bằng lời (kết luận).',
        theory: 'AI hỗ trợ tìm bối cảnh và phiếu học tập phân hóa. | Quản trị kho học liệu số và cộng đồng học tập chuyên môn để chia sẻ, phản biện bài dạy theo tiêu chí. | Tránh giáo viên lạm dụng AI soạn giáo án rập khuôn.',
      },
      bullets: [],
      note: '4C trong khóa học là khung thiết kế bài dạy, không nhầm với 4 kỹ năng thế kỷ 21.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 2',
      title: 'Quy trình 4 bước khảo thí thông minh có hỗ trợ của AI',
      takeaway: 'AI hỗ trợ ra đề và phân tích lỗi sai; giáo viên duyệt đề và chịu trách nhiệm điểm chính thức.',
      bullets: [],
      table: {
        headers: ['Bước', 'Việc thực hiện', 'Vai trò của AI', 'Vai trò của giáo viên'],
        rows: [
          ['1. Ma trận và đặc tả', 'Xác định nội dung, mức độ nhận thức, số câu', 'Gợi ý ma trận theo chương trình', 'Điều chỉnh sát kế hoạch dạy học'],
          ['2. Ngân hàng câu hỏi', 'Soạn câu hỏi phân hóa 4 mức độ', 'Tạo câu hỏi nháp, phương án nhiễu', 'Rà soát tính chính xác, tránh trùng lặp'],
          ['3. Tổ chức kiểm tra, chấm', 'Kiểm tra trực tuyến hoặc trên giấy, chấm trắc nghiệm', 'Chấm tự động phần trắc nghiệm', 'Chấm tự luận, duyệt kết quả'],
          ['4. Phân tích lỗi sai', 'Thống kê tỷ lệ đúng từng câu', 'Chỉ ra câu nhiều học sinh sai', 'Lên kế hoạch dạy bù đúng nội dung'],
        ],
      },
      note: 'Ví dụ: 65% học sinh sai câu đổi đơn vị diện tích → tiết sau dành 10 phút ôn đúng nội dung này. Thảo luận cách giữ liêm chính học thuật trong kiểm tra.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 3',
      title: 'Bốn cấp độ phân tích dữ liệu giáo dục',
      takeaway: 'Đi từ "chuyện gì đã xảy ra" đến "cần làm gì" – giá trị lớn nhất nằm ở cấp độ đề xuất hành động.',
      visual: 'analytics-4',
      pedagogy: {
        concept: 'Mô tả: điều gì đã xảy ra? | Chẩn đoán: vì sao xảy ra? | Dự báo: điều gì có thể xảy ra? | Đề xuất: cần làm gì?',
        example: 'Mô tả: lớp 9A có 8/40 học sinh dưới 5,0 môn Toán. | Chẩn đoán: 6/8 em nghỉ học nhiều trong tháng. | Dự báo: nguy cơ chưa đạt cuối kỳ. | Đề xuất: phụ đạo nhóm 8 em, phối hợp phụ huynh về chuyên cần.',
        theory: 'Mọi kết luận ghi rõ mẫu số. | Dự báo chỉ để hỗ trợ sớm, không dùng để gán nhãn học sinh.',
      },
      bullets: [],
      note: 'Trình diễn 4 bước ẩn danh bảng điểm: xóa họ tên, ngày sinh, số điện thoại → thay bằng mã ngẫu nhiên → giữ các cột cần phân tích → mới tải lên AI.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 4',
      title: 'Bảng điều khiển quản trị: 5 bước kết nối bảng tính với Looker Studio',
      takeaway: 'Một màn hình với 3–5 chỉ số chính, có mẫu số, giúp lãnh đạo nhìn ra vấn đề trong vài giây.',
      visual: 'bigdata-funnel',
      bullets: [
        'Bước 1: Chuẩn hóa bảng tính nguồn (một dòng tiêu đề, không gộp ô, đã ẩn danh)',
        'Bước 2: Kết nối bảng tính làm nguồn dữ liệu cho Looker Studio',
        'Bước 3: Thêm thẻ chỉ số tổng (sĩ số, tỷ lệ chuyên cần, điểm trung bình) kèm mẫu số',
        'Bước 4: Thêm biểu đồ cột (so sánh lớp), đường (xu hướng theo tuần), tròn (cơ cấu xếp loại)',
        'Bước 5: Thêm bộ lọc khối, lớp, môn; chia sẻ quyền xem cho Ban Giám hiệu',
      ],
      note: 'Nguyên tắc: không công khai xếp hạng cá nhân học sinh hoặc giáo viên trên bảng điều khiển. Phòng thực hành L11 có bảng điều khiển mẫu.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 5',
      title: 'Từ hỏi – đáp rời rạc đến Kỹ năng AI đóng gói',
      takeaway: 'Dạy trợ lý AI một lần, cả tổ chuyên môn dùng chung một chuẩn chất lượng mà không cần lập trình.',
      visual: 'ai-skill-box',
      pedagogy: {
        concept: 'Bốn thành phần chuẩn: (1) Mô tả kích hoạt – khi nào dùng | (2) Quy trình thực hiện | (3) Tài liệu và mẫu chuẩn | (4) Rào chắn và định dạng đầu ra.',
        example: 'Kỹ năng AI "Gợi ý nhận xét học bạ theo TT 27": giáo viên nhập mức đạt và 1 ưu điểm (đã ẩn danh) → nhận gợi ý nhận xét chuẩn mực, tích cực.',
        theory: 'Giáo viên chưa thành thạo câu lệnh vẫn dùng được ngay. | Mọi Kỹ năng AI phải có rào chắn: không tự tạo căn cứ, không xử lý dữ liệu định danh.',
      },
      bullets: [],
      note: 'Phát khung mẫu đặc tả Kỹ năng AI trong giờ giải lao.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 6',
      title: 'Quy trình 5 bước tạo và kiểm thử Kỹ năng AI',
      takeaway: 'Kiểm thử "tình huống khó" trước khi chia sẻ cho cả tổ là bước không được bỏ qua.',
      bullets: [],
      table: {
        headers: ['Bước', 'Việc cần làm', 'Kết quả'],
        rows: [
          ['1. Chọn quy trình', 'Chọn 1 việc lặp lại nhiều nhất của tổ hoặc trường', 'Tên và mục đích Kỹ năng AI'],
          ['2. Viết đặc tả', 'Điền đủ 4 thành phần theo khung mẫu', 'Bản đặc tả 1 trang'],
          ['3. Tạo trên công cụ', 'Tạo Gem (Gemini) hoặc trợ lý tùy chỉnh, nạp tài liệu mẫu', 'Kỹ năng AI chạy được'],
          ['4. Kiểm thử tình huống khó', 'Thử dữ liệu thiếu, yêu cầu ngoài phạm vi, có thông tin định danh', 'Danh sách lỗi cần sửa'],
          ['5. Chia sẻ và cải tiến', 'Chia sẻ cho tổ, thu phản hồi, cập nhật phiên bản', 'Kỹ năng AI dùng chung'],
        ],
      },
      note: 'Giới thiệu 4 mô hình Kỹ năng AI mẫu: tổng hợp báo cáo, rà soát thể thức văn bản, gợi ý nhận xét học bạ, tạo ma trận đề.',
    },
    {
      kicker: 'BUỔI 6 · THỰC HÀNH (16:05 – 17:00)',
      title: 'Bài tập thực hành phân hóa theo 4 cấp học',
      takeaway: 'Mỗi nhóm: (1) phân tích dữ liệu và dựng bảng điều khiển; (2) đóng gói và kiểm thử chéo 1 Kỹ năng AI.',
      bullets: [
        'Bước 1 (25 phút): Phân tích dữ liệu mẫu đã ẩn danh và dựng bảng điều khiển cơ bản',
        'Bước 2 (20 phút): Đóng gói 1 Kỹ năng AI đủ 4 thành phần',
        'Bước 3 (10 phút): Kiểm thử chéo giữa hai nhóm, ghi lỗi và sửa; nộp Hồ sơ sản phẩm P6',
      ],
      levels: {
        MN: 'Phân tích khảo sát hài lòng phụ huynh và dữ liệu dinh dưỡng, chuyên cần → bảng theo dõi sức khỏe trẻ | Kỹ năng AI tư vấn thủ tục nhập học và gợi ý hoạt động "Chơi mà học" không dùng màn hình',
        TH: 'Phân tích phổ điểm Toán – Tiếng Việt cuối kỳ, nhận diện học sinh cần phụ đạo → bảng theo khối | Kỹ năng AI gợi ý nhận xét học bạ theo TT 27/2020 và trò chơi củng cố bài học 4C',
        THCS: 'Bảng so sánh chất lượng giữa các lớp, môn; cảnh báo học sinh dưới 5,0 từ 2 môn trở lên | Kỹ năng AI rà soát thể thức văn bản theo NĐ 30/2020 hoặc tạo ma trận đề 4 mức độ',
        THPT: 'Bảng phân tích phổ điểm thi thử tốt nghiệp theo tổ hợp, dự báo nguy cơ để phân nhóm ôn tập | Kỹ năng AI tư vấn tuyển sinh lớp 10, chọn tổ hợp môn hoặc hỗ trợ tư vấn tâm lý sơ cấp',
      },
      note: 'Phòng thực hành L09–L12 hỗ trợ khung bài dạy 4C, ma trận đề, bảng điều khiển và đóng gói Kỹ năng AI.',
    },
    {
      kicker: 'BUỔI 6 · TIÊU CHÍ SẢN PHẨM P6',
      title: 'Tiêu chí đánh giá Sản phẩm P6',
      takeaway: 'Bảng điều khiển phải có mẫu số; Kỹ năng AI phải có rào chắn và đã được kiểm thử.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Chưa đạt', 'Đạt', 'Tốt'],
        rows: [
          ['Dữ liệu nguồn', 'Còn thông tin định danh', 'Đã ẩn danh, chuẩn hóa', 'Có quy trình ẩn danh ghi lại được'],
          ['Bảng điều khiển', 'Chỉ có số liệu thô', '3–5 chỉ số có mẫu số, có bộ lọc', 'Có đề xuất hành động từ dữ liệu'],
          ['Kỹ năng AI', 'Thiếu thành phần', 'Đủ 4 thành phần', 'Có rào chắn rõ, phiên bản và hướng dẫn dùng'],
          ['Kiểm thử', 'Chưa kiểm thử', 'Đã thử tình huống thông thường', 'Đã thử tình huống khó và sửa lỗi'],
        ],
      },
      note: 'P6 tính vào 40% điểm quá trình.',
    },
    {
      kicker: 'BUỔI 6 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Ngày 4: mô hình trường học thông minh và hoàn thiện Đề án cuối khóa.',
      bullets: [
        'Bài dạy 4C: học sinh khám phá trước, giáo viên hệ thống hóa sau',
        'Phân tích dữ liệu hướng tới đề xuất hành động, luôn có mẫu số',
        'Kỹ năng AI: dạy một lần, dùng chung, có rào chắn và kiểm thử',
      ],
      note: 'Giao nhiệm vụ: suy nghĩ trước chủ đề Đề án cuối khóa sát thực tế đơn vị.',
    },
  ],

  // =========================================================================
  // BUỔI 7 · SÁNG NGÀY 4 · MỤC 9 – GIÁO DỤC SỐ, GIÁO DỤC AI, TRƯỜNG HỌC THÔNG MINH
  // =========================================================================
  b7: [
    {
      kicker: 'NGÀY 4 · BUỔI 7 · MỞ ĐẦU',
      title: 'Mô hình giáo dục số, giáo dục AI, cơ sở giáo dục thông minh và lớp học thông minh',
      takeaway: 'Mục 9 – Mô-đun 3 · 08:00–11:30 · Sản phẩm: Phiếu dự giờ ứng dụng CNTT/AI và Khung lộ trình 3 giai đoạn trường học thông minh.',
      bullets: [
        'Mục tiêu 1: Tích hợp năng lực số (TT 02/2025) và giáo dục AI phù hợp từng lứa tuổi',
        'Mục tiêu 2: Đánh giá đồng bộ 4 trụ cột lớp học thông minh, tránh đầu tư lãng phí',
        'Mục tiêu 3: Xây dựng lộ trình 3 giai đoạn, phiếu dự giờ số và đề cương Đề án',
      ],
      note: 'Kết quả buổi sáng là đầu vào trực tiếp cho Workshop Đề án buổi chiều.',
    },
    {
      kicker: 'BUỔI 7 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 7 (210 phút)',
      takeaway: 'Buổi học kết thúc bằng việc chốt đề cương Đề án cuối khóa.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['08:00 – 08:50', 'Giáo dục số và giáo dục AI', 'Thảo luận mức tiếp cận công nghệ theo lứa tuổi', 'Định hướng tích hợp theo cấp học'],
          ['08:50 – 09:40', '4 trụ cột lớp học, trường học thông minh', 'Đánh giá thực trạng 4 trụ cột', 'Trụ cột ưu tiên khắc phục'],
          ['09:40 – 09:55', 'Giải lao', 'Nhận mẫu phiếu dự giờ và khung Đề án', '—'],
          ['09:55 – 10:40', 'Lộ trình 3 giai đoạn và tiêu chí dự giờ số', 'Thiết kế bộ tiêu chí dự giờ phù hợp cấp học', 'Phiếu dự giờ số'],
          ['10:40 – 11:30', 'Định hướng Đề án cuối khóa', 'Chọn chủ đề, lập đề cương, trao đổi với giảng viên', 'Đề cương Đề án'],
        ],
      },
      note: 'Giảng viên dành 10 phút cuối trao đổi nhanh với từng nhóm để chốt phạm vi Đề án.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 1',
      title: 'Tích hợp năng lực số và giáo dục AI vào kế hoạch giáo dục nhà trường',
      takeaway: 'Miền 6 của TT 02/2025 – ứng dụng AI có trách nhiệm – cần được đưa vào kế hoạch giáo dục phù hợp từng lứa tuổi.',
      pedagogy: {
        concept: 'Giáo dục số: dạy học sinh sử dụng công nghệ an toàn, hiệu quả theo 6 miền năng lực số (TT 02/2025). | Giáo dục AI: giúp học sinh hiểu, sử dụng AI có trách nhiệm và tư duy phản biện với sản phẩm AI.',
        example: 'Mô hình tổ chức: dạy học kết hợp (trực tiếp + trực tuyến) · lớp học đảo ngược (xem bài trước ở nhà, thảo luận trên lớp) · giáo dục STEM tích hợp AI theo dự án.',
        theory: 'Tích hợp vào môn học và hoạt động sẵn có, không tạo thêm gánh nặng. | Mức tiếp cận phải phù hợp độ tuổi và điều kiện thực tế của trường.',
      },
      bullets: [],
      levels: {
        MN: 'Không cho trẻ sử dụng màn hình | Công nghệ hỗ trợ giáo viên thiết kế hoạt động "Chơi mà học" và kết nối phụ huynh',
        TH: 'Làm quen an toàn số, bảo vệ thông tin cá nhân | Sử dụng thiết bị có giáo viên hướng dẫn, thời lượng hợp lý',
        THCS: 'Tìm kiếm, đánh giá thông tin; công dân số | Bước đầu dùng AI có hướng dẫn, ghi rõ phần có AI hỗ trợ',
        THPT: 'Ứng dụng AI sáng tạo trong học tập, dự án | Tư duy phản biện, liêm chính học thuật, định hướng nghề nghiệp gắn công nghệ',
      },
      note: 'Thảo luận nhóm 10 phút về mức tiếp cận phù hợp tại trường mình.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 2',
      title: 'Liêm chính học thuật khi học sinh sử dụng AI: Quy tắc Đèn giao thông',
      takeaway: 'Không cấm đoán cực đoan; quy định rõ cho từng loại bài tập để học sinh biết khi nào được dùng AI.',
      visual: 'traffic-light',
      pedagogy: {
        concept: 'Đèn Đỏ: không sử dụng AI | Đèn Vàng: sử dụng có giới hạn và ghi rõ phần có AI hỗ trợ | Đèn Xanh: khuyến khích dùng AI để tự học, mở rộng.',
        example: 'Kiểm tra trên lớp, bài rèn kỹ năng viết cơ bản: Đèn Đỏ. | Dự án học tập có ghi "Em nhờ AI gợi ý dàn ý": Đèn Vàng. | Luyện nói ngoại ngữ, tìm thêm ví dụ: Đèn Xanh.',
        theory: 'Quy tắc minh bạch giúp rèn tư duy phản biện và trách nhiệm với bài làm. | Giáo viên ghi rõ màu đèn ngay trong đề bài.',
      },
      bullets: [],
      note: 'Hỏi lớp: trường đã có quy định khi nào học sinh được và không được dùng AI chưa?',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 3',
      title: 'Bốn trụ cột đồng bộ của lớp học thông minh và trường học thông minh',
      takeaway: 'Thiếu một trụ cột, cả hệ thống nghiêng; con người và học liệu đi trước, thiết bị đi cùng.',
      visual: 'smart-4pillars',
      pedagogy: {
        concept: '(1) Hạ tầng thiết bị tương tác và mạng ổn định | (2) Nền tảng hệ thống quản lý học tập | (3) Kho học liệu số và AI sư phạm | (4) Phương pháp sư phạm số và quản trị.',
        example: 'Trường A mua thiết bị đắt nhưng mạng yếu, chưa bồi dưỡng → thiết bị chỉ dùng chiếu văn bản. | Trường B dùng máy chiếu sẵn có, xây kho mô phỏng PhET/GeoGebra, bồi dưỡng tại tổ → tiết học hiệu quả rõ rệt.',
        theory: 'Đánh giá 4 trụ cột trước khi đầu tư. | Mầm non không triển khai hệ thống học tập trực tuyến cho trẻ; tập trung kho học liệu giáo viên.',
      },
      bullets: [],
      note: 'Học viên chấm nhanh 4 trụ cột của trường mình (thang 1–5) và chọn trụ cột yếu nhất.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 4',
      title: 'Bốn sai lầm thường gặp khi đầu tư trường học thông minh',
      takeaway: 'Đầu tư thiết bị khi chưa có học liệu và kỹ năng vận hành là sai lầm phổ biến và tốn kém nhất.',
      bullets: [],
      table: {
        headers: ['Sai lầm', 'Hệ quả', 'Cách phòng tránh'],
        rows: [
          ['Mua thiết bị trước, bồi dưỡng sau', 'Thiết bị không được khai thác', 'Bồi dưỡng và xây học liệu song song hoặc trước khi mua'],
          ['Triển khai theo phong trào', 'Hình thức, không duy trì', 'Gắn mục tiêu SMART và chỉ số thực chất'],
          ['Phụ thuộc một nhà cung cấp', 'Khó liên thông, chi phí cao về sau', 'Ưu tiên chuẩn mở, kiểm tra khả năng xuất dữ liệu'],
          ['Không dự trù bảo trì', 'Thiết bị hỏng không có kinh phí sửa', 'Dự toán bảo trì hằng năm ngay từ đầu'],
        ],
      },
      note: 'Phân tích một tình huống trường học thông minh thành công và một tình huống chưa thành công.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 5',
      title: 'Lộ trình 3 giai đoạn phát triển bền vững (5 năm)',
      takeaway: 'Đi từng bước vững chắc: chuẩn hóa nền tảng trước, thí điểm sau, nhân rộng khi đã có minh chứng hiệu quả.',
      visual: 'roadmap-3',
      bullets: [],
      table: {
        headers: ['Giai đoạn', 'Trọng tâm', 'Kết quả cần đạt'],
        rows: [
          ['Năm 1', 'Chuẩn hóa nền tảng và con người: dữ liệu, quy trình, bồi dưỡng đội ngũ', 'Dữ liệu chuẩn hóa, hồ sơ điện tử, đội ngũ nòng cốt'],
          ['Năm 2–3', 'Thí điểm lớp học thông minh, STEM và bảng điều khiển', 'Mô hình thí điểm có minh chứng hiệu quả'],
          ['Năm 4–5', 'Nhân rộng toàn trường', 'Đạt Mức 3 theo QĐ 4725 (hoặc mức cao theo QĐ 1904)'],
        ],
      },
      note: 'Lộ trình này là khung cho phần "Lộ trình" trong Đề án cuối khóa.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 6',
      title: 'Tiêu chí dự giờ tiết dạy có ứng dụng CNTT và AI (thang 20 điểm)',
      takeaway: 'Công nghệ phục vụ sư phạm, không thay thế người thầy; chấm hiệu quả học tập của học sinh, không chấm hiệu ứng trình chiếu.',
      bullets: [],
      table: {
        headers: ['Nhóm tiêu chí', 'Điểm', 'Câu hỏi đánh giá'],
        rows: [
          ['Mục tiêu và sư phạm', '6', 'Công nghệ có phục vụ đúng mục tiêu bài học không?'],
          ['Học sinh chủ động tham gia', '6', 'Học sinh có tự thao tác, thảo luận, khám phá không?'],
          ['Công nghệ, AI đúng lúc và an toàn', '5', 'Có dùng đúng thời điểm, bảo vệ dữ liệu, liêm chính học thuật không?'],
          ['Hiệu quả thực chất', '3', 'Có minh chứng học sinh hiểu bài hơn không?'],
        ],
      },
      note: 'Ví dụ so sánh: giờ dạy nhiều hiệu ứng nhưng học sinh thụ động có điểm thấp hơn giờ dạy dùng 5 phút mô phỏng để học sinh tự rút ra kết luận.',
    },
    {
      kicker: 'BUỔI 7 · ĐỊNH HƯỚNG ĐỀ ÁN (10:40 – 11:30)',
      title: 'Cấu trúc chuẩn 6 phần Đề án chuyển đổi số và AI cấp trường 2026–2030',
      takeaway: 'Mỗi phần của Đề án tái sử dụng trực tiếp sản phẩm P1–P6 đã hoàn thành.',
      visual: 'project-6',
      bullets: [],
      table: {
        headers: ['Phần', 'Nội dung', 'Nguồn từ sản phẩm'],
        rows: [
          ['1. Căn cứ pháp lý', 'Văn bản đúng cấp học, còn hiệu lực', 'Buổi 1, P5 (sổ tay pháp quy)'],
          ['2. Mục tiêu SMART', 'Có con số, thời hạn, sát thực tế giảm tải', 'P1 (3 ưu tiên), P3 (chỉ số)'],
          ['3. Nội dung trụ cột', 'Quản trị, dữ liệu và an toàn, dạy học và AI, trường học thông minh', 'P2, P3, P4, P6, Buổi 7'],
          ['4. Lộ trình', '3 giai đoạn, có mốc kiểm tra', 'Buổi 7'],
          ['5. Phân công', 'Ma trận RACI đúng 1 chữ A', 'P2'],
          ['6. Dự toán và quản trị rủi ro', 'Ưu tiên giải pháp tận dụng công cụ sẵn có; rủi ro dữ liệu trẻ em', 'P4, Buổi 7'],
        ],
      },
      note: 'Học viên chọn chủ đề, lập đề cương và trao đổi với giảng viên để chốt phạm vi trước giờ nghỉ trưa.',
    },
    {
      kicker: 'BUỔI 7 · THỰC HÀNH',
      title: 'Thực hành: chẩn đoán 4 trụ cột, phiếu dự giờ và đề cương Đề án theo cấp học',
      takeaway: 'Hoàn thiện phiếu dự giờ phù hợp cấp học và đề cương Đề án để mang sang Workshop buổi chiều.',
      bullets: [
        'Bước 1: Chấm điểm 4 trụ cột trên Phòng thực hành L13, chọn trụ cột ưu tiên',
        'Bước 2: Điều chỉnh bộ tiêu chí dự giờ 20 điểm cho phù hợp cấp học',
        'Bước 3: Lập đề cương Đề án theo 6 phần, chốt chủ đề với giảng viên',
      ],
      levels: {
        MN: 'Chủ đề gợi ý: Trường mầm non số an toàn – nhân văn | Tiêu chí dự giờ nhấn mạnh hoạt động trải nghiệm, không lạm dụng màn hình',
        TH: 'Chủ đề gợi ý: Nâng mức độ chuyển đổi số theo QĐ 4725, 100% học bạ số | Tiêu chí dự giờ nhấn mạnh học sinh thao tác có hướng dẫn',
        THCS: 'Chủ đề gợi ý: Công nghệ số và AI trong quản trị chuyên môn, khảo thí, giáo dục công dân số | Tiêu chí dự giờ có mục liêm chính học thuật',
        THPT: 'Chủ đề gợi ý: Trường THPT thông minh Mức 3, quản trị dựa trên dữ liệu và thư viện Kỹ năng AI | Tiêu chí dự giờ có mục ứng dụng AI sáng tạo',
      },
      note: 'Kết quả Phòng thực hành L13 được đưa trực tiếp vào phần "Thực trạng" của Đề án.',
    },
    {
      kicker: 'BUỔI 7 · TỔNG KẾT',
      title: 'Ba thông điệp mang về trường',
      takeaway: 'Chiều nay: Workshop hoàn thiện Đề án, trình bày và tổng kết khóa học.',
      bullets: [
        'Giáo dục số và AI phù hợp lứa tuổi: mầm non không màn hình, THPT ứng dụng sáng tạo',
        'Bốn trụ cột phải đồng bộ; con người và học liệu đi trước thiết bị',
        'Dự giờ chấm hiệu quả học tập của học sinh, không chấm hiệu ứng',
      ],
      note: 'Nhắc học viên mang đầy đủ sản phẩm P1–P6 cho Workshop buổi chiều.',
    },
  ],

  // =========================================================================
  // BUỔI 8 · CHIỀU NGÀY 4 · WORKSHOP ĐỀ ÁN, BÁO CÁO & TỔNG KẾT
  // =========================================================================
  b8: [
    {
      kicker: 'NGÀY 4 · BUỔI 8 · MỞ ĐẦU',
      title: 'Workshop thực hành tổng hợp, Báo cáo Đề án và Tổng kết khóa bồi dưỡng',
      takeaway: '13:30–17:00 · Sản phẩm P7: Đề án/Kế hoạch ứng dụng chuyển đổi số và AI tại đơn vị giai đoạn 2026–2030 (60% điểm khóa học).',
      bullets: [
        'Mục tiêu 1: Hoàn thiện Đề án đủ 6 phần với cố vấn 1-1 theo cấp học',
        'Mục tiêu 2: Trình bày, phản biện chéo 4 sản phẩm đại diện 4 cấp học',
        'Mục tiêu 3: Đóng gói đủ 7 sản phẩm hồ sơ và cam kết hành động khi về trường',
      ],
      note: 'Chia phòng hoặc khu vực làm việc theo 4 cấp học ngay đầu buổi.',
    },
    {
      kicker: 'BUỔI 8 · TIẾN TRÌNH',
      title: 'Tiến trình Buổi 8 (210 phút)',
      takeaway: 'Phần lớn thời gian dành cho hoàn thiện sản phẩm và phản biện.',
      bullets: [],
      table: {
        headers: ['Thời gian', 'Nội dung', 'Hoạt động chính', 'Kết quả'],
        rows: [
          ['13:30 – 14:45', 'Workshop hoàn thiện Đề án và hồ sơ', 'Cố vấn 1-1 về pháp lý, dự toán, an toàn dữ liệu trẻ em, chỉ số', 'Đề án hoàn chỉnh, đủ 7 sản phẩm'],
          ['14:45 – 15:00', 'Giải lao', 'Chọn 4 sản phẩm tiêu biểu đại diện 4 cấp học', '—'],
          ['15:00 – 16:20', 'Trình bày và phản biện chéo', '15 phút trình bày + 5 phút hỏi đáp mỗi đại diện', 'Góp ý cải tiến'],
          ['16:20 – 17:00', 'Giải đáp, đánh giá khóa học, bế giảng', 'Phiếu đánh giá, cam kết hành động', 'Kế hoạch tuần đầu tiên'],
        ],
      },
      note: 'Giữ đúng thời gian trình bày để cả 4 cấp học đều được phản biện.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM 1',
      title: 'Mục tiêu SMART: viết mục tiêu làm được và kiểm chứng được',
      takeaway: 'Chuyển từ diễn đạt chung chung sang mục tiêu có con số, nguồn lực và thời hạn.',
      visual: 'smart-5',
      pedagogy: {
        concept: 'S – Cụ thể | M – Đo được | A – Khả thi với nguồn lực đơn vị | R – Gắn với giảm tải thực tế | T – Có thời hạn.',
        example: 'Chưa đạt: "Đẩy mạnh ứng dụng công nghệ thông tin trong quản lý". | Đạt: "Đến tháng 5/2027, 5/5 tổ nộp báo cáo tuần trên một biểu mẫu thống nhất, giảm thời gian tổng hợp từ 120 xuống dưới 20 phút, dùng tài khoản sẵn có".',
        theory: 'Mục tiêu SMART là căn cứ để phân công RACI và đo kết quả. | Mỗi đề án nên có 3–5 mục tiêu SMART, không quá nhiều.',
      },
      bullets: [],
      note: 'Mời 2 học viên đọc thử một mục tiêu và cùng lớp chỉnh theo SMART trước khi vào Workshop.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM 2',
      title: 'Dự toán kinh phí khả thi và quản trị rủi ro',
      takeaway: 'Ưu tiên giải pháp tận dụng hạ tầng và tài khoản sẵn có trước khi đề xuất đầu tư mới.',
      bullets: [],
      table: {
        headers: ['Nhóm rủi ro', 'Ví dụ', 'Biện pháp giảm thiểu'],
        rows: [
          ['Nhân lực', 'Giáo viên chưa sẵn sàng, nhóm nòng cốt chuyển công tác', 'Kèm cặp đồng đẳng, SOP 1 trang, RACI theo chức danh'],
          ['Tài chính', 'Không đủ kinh phí thiết bị, bảo trì', 'Ưu tiên công cụ sẵn có, dự toán bảo trì hằng năm, phân kỳ đầu tư'],
          ['Hạ tầng', 'Mạng không ổn định, thiết bị cũ', 'Đánh giá hạ tầng trước, tách mạng quản trị và mạng học sinh'],
          ['Dữ liệu và an toàn', 'Rò rỉ dữ liệu trẻ em, tấn công mạng', 'Quy chế bảo mật, 2FA, sao lưu 3-2-1, quy trình báo cáo 72 giờ'],
        ],
      },
      note: 'Phân kỳ dự toán theo 3 giai đoạn của lộ trình; giai đoạn 6 tháng đầu ưu tiên giải pháp chi phí thấp.',
    },
    {
      kicker: 'BUỔI 8 · WORKSHOP (13:30 – 14:45)',
      title: 'Chủ đề Workshop Đề án phân hóa theo 4 cấp học',
      takeaway: 'Mỗi cấp học một chủ đề trọng tâm; học viên có thể điều chỉnh cho sát thực tế đơn vị.',
      bullets: [
        'Giảng viên cố vấn 1-1 theo 4 nội dung: tính pháp lý · dự toán khả thi · an toàn dữ liệu trẻ em · bộ chỉ số đo lường',
      ],
      levels: {
        MN: 'Xây dựng trường mầm non số an toàn – nhân văn 2026–2030 | Trọng tâm: số hóa dinh dưỡng – y tế – thu chi; kênh phụ huynh minh bạch; kho học liệu "Chơi mà học" không lạm dụng màn hình',
        TH: 'Chuyển đổi số toàn diện, nâng mức độ theo QĐ 4725 | Trọng tâm: 100% học bạ số; chuẩn hóa dữ liệu Đề án 06; tích hợp năng lực số và bồi dưỡng đồng đẳng',
        THCS: 'Công nghệ số và AI trong quản trị chuyên môn, khảo thí, giáo dục công dân số | Trọng tâm: văn phòng điện tử; bảng điều khiển chất lượng; phòng học STEM thí điểm',
        THPT: 'Trường THPT thông minh Mức 3, quản trị dựa trên dữ liệu và thư viện Kỹ năng AI | Trọng tâm: dự báo chất lượng tốt nghiệp; Kỹ năng AI dùng chung; an ninh dữ liệu theo Luật 91/2025',
      },
      note: 'Đóng gói đầy đủ 7 sản phẩm hồ sơ và nộp lên hệ thống trước 14:45.',
    },
    {
      kicker: 'BUỔI 8 · HỒ SƠ SẢN PHẨM',
      title: 'Danh mục 7 sản phẩm và cơ cấu đánh giá',
      takeaway: '40% đánh giá quá trình (P1–P6) + 60% Đề án cuối khóa (P7).',
      bullets: [],
      table: {
        headers: ['Mã', 'Sản phẩm', 'Buổi'],
        rows: [
          ['P1', 'Phiếu tự đánh giá chuyển đổi số (QĐ 4725/QĐ 1904) và phương án kênh kết nối phụ huynh', 'Buổi 1'],
          ['P2', 'Ma trận RACI và Kịch bản dẫn dắt thay đổi / Bộ quy tắc văn hóa số', 'Buổi 2'],
          ['P3', 'Bảng điều hành Kanban và Biểu mẫu báo cáo tự động', 'Buổi 3'],
          ['P4', 'Dữ liệu chuẩn hóa Đúng – Đủ – Sạch – Sống và Quy chế bảo mật', 'Buổi 4'],
          ['P5', 'Thư viện câu lệnh quản trị và Sổ tay pháp quy có trích dẫn', 'Buổi 5'],
          ['P6', 'Bảng điều khiển dữ liệu và 1 Kỹ năng AI đóng gói', 'Buổi 6'],
          ['P7', 'Đề án/Kế hoạch ứng dụng chuyển đổi số và AI 2026–2030', 'Buổi 7–8'],
        ],
      },
      note: 'Hướng dẫn học viên kiểm tra đủ 7 mục trên trang Hồ sơ sản phẩm.',
    },
    {
      kicker: 'BUỔI 8 · TIÊU CHÍ ĐÁNH GIÁ',
      title: 'Tiêu chí chấm điểm Đề án cuối khóa (P7 – 60%)',
      takeaway: 'Giải pháp đột phá, giảm tải thực chất cho giáo viên có trọng số cao nhất.',
      bullets: [],
      table: {
        headers: ['Tiêu chí', 'Trọng số', 'Yêu cầu'],
        rows: [
          ['Căn cứ pháp lý đúng cấp học', '20%', 'Văn bản còn hiệu lực, trích dẫn chính xác'],
          ['Mục tiêu SMART và giải pháp giảm tải', '35%', 'Mục tiêu đo được; giải pháp giảm tải thực chất cho giáo viên'],
          ['Tính khả thi và bảo vệ dữ liệu', '30%', 'Phù hợp hạ tầng, nhân lực, tài chính; bảo vệ dữ liệu trẻ em'],
          ['Trình bày', '15%', 'Khoa học, văn phong hành chính – sư phạm chuẩn mực'],
        ],
      },
      note: 'Sản phẩm quá trình (P1–P6) chấm theo: đúng tiến độ 30% · chính xác pháp lý và an toàn dữ liệu 30% · sát thực tế cấp học 40%.',
    },
    {
      kicker: 'BUỔI 8 · TRÌNH BÀY VÀ PHẢN BIỆN (15:00 – 16:20)',
      title: 'Trình bày sản phẩm đại diện 4 cấp học',
      takeaway: 'Mỗi đại diện: 15 phút trình bày Đề án và trình diễn nhanh bảng điều khiển hoặc Kỹ năng AI, 5 phút hỏi đáp.',
      bullets: [
        'Cấu trúc trình bày: Thực trạng (P1) → Mục tiêu SMART → Giải pháp trọng tâm → Lộ trình → Phân công RACI → Dự toán và rủi ro',
        'Câu hỏi phản biện gợi ý: Giải pháp giảm được bao nhiêu thời gian cho giáo viên? · Dữ liệu trẻ em được bảo vệ thế nào? · Ai là A của việc quan trọng nhất?',
        'Lớp ghi lại 1 mô hình hay có thể chuyển giao cho trường mình',
      ],
      note: 'Giảng viên nhận xét chuyên môn và gợi ý cải tiến có thể áp dụng ngay khi về trường.',
    },
    {
      kicker: 'BUỔI 8 · BẾ GIẢNG',
      title: 'Cam kết hành động đầu tiên trong tuần tới',
      takeaway: 'Bản lĩnh người đứng đầu trong kỷ nguyên AI: bắt đầu từ một việc nhỏ, thiết thực, đo được.',
      bullets: [
        'Mỗi học viên chọn một việc làm ngay: bật xác thực hai lớp cho tài khoản trường · bỏ một biểu mẫu nhập trùng · thống nhất bộ quy tắc văn hóa số',
        'Hoàn thành phiếu đánh giá chất lượng khóa bồi dưỡng',
        'Chúc mừng các học viên hoàn thành chương trình bồi dưỡng 4 ngày tại Học viện Quản lý giáo dục',
      ],
      note: 'Giải đáp các vướng mắc thực tiễn còn lại, tổng kết và chụp ảnh lưu niệm.',
    },
  ],
};
