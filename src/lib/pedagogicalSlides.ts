import type { TrainerSlide } from './sessionKits';
import { DECKS_DAY12 } from './decksDay12';
import { DECKS_DAY34 } from './decksDay34';

/**
 * Bộ Web Slide bài giảng chuẩn mực, trực quan cho 8 buổi học (4 ngày)
 * Văn phong hành chính – sư phạm chuẩn, dễ hiểu, không khẩu ngữ.
 * Cấu trúc mỗi khái niệm: 1. Khái niệm / Thuật ngữ -> 2. Ví dụ thực tế tại trường -> 3. Ý nghĩa & Cách áp dụng.
 */
const LEGACY_SLIDES: Record<string, TrainerSlide[]> = {
  // =========================================================================
  // BUỔI 1 (NGÀY 1 - SÁNG)
  // =========================================================================
  b1: [
    {
      kicker: 'NGÀY 1 · BUỔI 1 · MỞ ĐẦU',
      title: 'Năng lực số, Dữ liệu nhà trường và Kết nối gia đình',
      takeaway: 'Tiếp cận từ nghiệp vụ thực tế tại nhà trường, kết hợp sơ đồ trực quan để dễ nắm bắt và vận dụng.',
      bullets: [
        'Phân biệt 3 cấp độ chuyển đổi số, 2 khung năng lực số và vai trò dữ liệu trong nhà trường',
        'Áp dụng nguyên tắc đọc số liệu minh bạch (mẫu số, dữ liệu thiếu) và bảo vệ dữ liệu theo Luật 91/2025/QH15',
        'Sản phẩm đầu ra (P1): Phiếu tự đánh giá chuyển đổi số có minh chứng và phương án quy hoạch kênh kết nối phụ huynh',
      ],
      note: 'Giới thiệu mục tiêu buổi học theo hướng gần gũi: trọng tâm là tư duy quản trị và nghiệp vụ sư phạm, không đòi hỏi nền tảng kỹ thuật phức tạp.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 1',
      title: 'Phân biệt Số hóa thông tin, Số hóa quy trình và Chuyển đổi số',
      takeaway: 'Mục tiêu cốt lõi của chuyển đổi số là loại bỏ hồ sơ trùng lặp và nâng cao chất lượng quản trị.',
      visual: 'stages-3',
      pedagogy: {
        concept: 'Số hóa thông tin: Chuyển hồ sơ giấy sang dạng tệp điện tử (chụp, quét) nhưng quy trình xử lý giữ nguyên. | Số hóa quy trình: Thực hiện nghiệp vụ trực tiếp trên phần mềm để tự động hóa khâu tổng hợp. | Chuyển đổi số: Sử dụng một nguồn dữ liệu thống nhất, loại bỏ bước trùng lặp và hỗ trợ ra quyết định kịp thời.',
        example: 'Cấp độ 1: Chụp sổ điểm danh giấy gửi báo cáo qua nhóm nhắn tin. | Cấp độ 2: Điểm danh trên phần mềm, hệ thống tự động thống kê số buổi nghỉ cuối tháng. | Cấp độ 3: Hệ thống cảnh báo sớm học sinh nghỉ liên tiếp để giáo viên chủ nhiệm kịp thời phối hợp với gia đình.',
        theory: 'Công nghệ chỉ phát huy hiệu quả khi giảm tải thực chất cho giáo viên và hỗ trợ kịp thời cho học sinh. | Nếu triển khai phần mềm nhưng vẫn duy trì song song hồ sơ giấy trùng nội dung thì chưa đạt chuyển đổi số. | Nên lựa chọn trước một biểu mẫu trùng lặp để chuẩn hóa và tinh giản.',
      },
      bullets: [],
      note: 'Trao đổi với học viên: Tại đơn vị hiện có công việc nào đang phải thực hiện song song giữa sổ giấy và phần mềm.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 2',
      title: 'Hai khung Năng lực số: Thông tư 18/2026 và Thông tư 02/2025',
      takeaway: 'Cần phân biệt chính xác phạm vi áp dụng của từng văn bản để tránh trích dẫn nhầm đối tượng.',
      visual: 'two-frameworks',
      pedagogy: {
        concept: 'Khung năng lực số là hệ thống chuẩn hóa các kỹ năng làm việc, giảng dạy và học tập an toàn trên môi trường số. | Thông tư 18/2026/TT-BGDĐT áp dụng cho Giáo viên và Cán bộ quản lý (6 miền, 20 năng lực, 3 mức độ). | Thông tư 02/2025/TT-BGDĐT áp dụng cho Người học (6 miền, 4 trình độ, 8 bậc).',
        example: 'Giáo viên Tiểu học đối chiếu Thông tư 18/2026 xác định cần bổ sung kỹ năng an toàn dữ liệu để đăng ký đúng chuyên đề bồi dưỡng. | Học sinh Tiểu học được rèn kỹ năng tìm kiếm thông tin an toàn và bảo vệ tài khoản theo Thông tư 02/2025.',
        theory: 'Khung năng lực số làm cơ sở xây dựng kế hoạch bồi dưỡng sát nhu cầu thực tế của từng giáo viên. | Không sử dụng kết quả tự đánh giá năng lực số để xếp hạng cá nhân hoặc phân loại theo độ tuổi. | Thông tư 18/2026 không quy định tỷ lệ phần trăm cứng khi phân nhóm bồi dưỡng.',
      },
      bullets: [],
      note: 'Nhấn mạnh ranh giới pháp lý: Thông tư 18/2026 dành cho đội ngũ nhà giáo và cán bộ quản lý; Thông tư 02/2025 dành cho người học.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 3',
      title: 'Tự đánh giá Chuyển đổi số và Yêu cầu về minh chứng',
      takeaway: 'Đánh giá đúng hiện trạng dựa trên minh chứng xác thực (QĐ 1904 đối với Mầm non; QĐ 4725 đối với Phổ thông).',
      visual: 'self-assess',
      pedagogy: {
        concept: 'Bộ chỉ số đánh giá mức độ chuyển đổi số gồm 3 mức: Mức 1 (Chưa đáp ứng), Mức 2 (Đáp ứng cơ bản), Mức 3 (Đáp ứng tốt). | Minh chứng là hồ sơ, dữ liệu hoặc đường dẫn xác thực chứng minh kết quả thực hiện từng tiêu chí. | Cơ sở giáo dục mầm non áp dụng QĐ 1904/QĐ-BGDĐT; cơ sở giáo dục phổ thông áp dụng QĐ 4725/QĐ-BGDĐT.',
        example: 'Tiêu chí "Kho học liệu số dùng chung": Chỉ ghi nhận định chung chung sẽ không đạt yêu cầu minh chứng. | Minh chứng hợp lệ gồm ảnh chụp cấu trúc thư mục phân theo khối/môn, danh mục bài giảng đã chia sẻ và đường dẫn truy cập kiểm chứng.',
        theory: 'Đánh giá khách quan, không chạy theo thành tích giúp Ban Giám hiệu nhận diện chính xác điểm mạnh và điểm cần khắc phục. | Từ kết quả tự đánh giá, lựa chọn 3 nội dung ưu tiên thực hiện trong năm học. | Tổ chức lưu trữ minh chứng khoa học theo từng mã tiêu chí.',
      },
      bullets: [],
      note: 'Học viên thực hành tự đánh giá trực tiếp trên Lab L01 theo đúng cấp học của đơn vị.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 4',
      title: 'Dữ liệu lớn (Big Data) và Ứng dụng dữ liệu trong nhà trường',
      takeaway: 'Kết nối có hệ thống các nguồn dữ liệu sẵn có giúp phát hiện sớm vấn đề và hỗ trợ học sinh kịp thời.',
      visual: 'bigdata-funnel',
      pedagogy: {
        concept: 'Dữ liệu nhà trường là các thông tin được ghi nhận thường xuyên như sĩ số, chuyên cần, kết quả kiểm tra và hồ sơ sức khỏe. | Dữ liệu lớn (Big Data) trong quản trị trường học là việc liên kết dữ liệu qua nhiều lớp, nhiều giai đoạn để phân tích xu hướng.',
        example: 'Phương thức cũ: Cuối học kỳ mới tổng hợp sổ sách nên khó kịp thời điều chỉnh. | Quản trị dựa trên dữ liệu: Giữa học kỳ phát hiện học sinh nghỉ học nhiều buổi kèm kết quả môn Toán giảm sút để giáo viên chủ nhiệm phối hợp gia đình hỗ trợ sớm.',
        theory: 'Chuyển từ điều hành theo cảm tính sang ra quyết định dựa trên bằng chứng số liệu xác thực. | Hỗ trợ tổ chuyên môn xác định chính xác nội dung kiến thức học sinh còn yếu để tổ chức phụ đạo hiệu quả.',
      },
      bullets: [],
      note: 'Làm rõ cho học viên: không cần đầu tư hệ thống phức tạp mới triển khai quản trị bằng dữ liệu; cần khai thác tốt dữ liệu sẵn có.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 5',
      title: 'Nguyên tắc Mẫu số và Xử lý dữ liệu thiếu trong thống kê',
      takeaway: 'Mọi tỷ lệ phần trăm phải kèm mẫu số rõ ràng; đơn vị chưa nộp báo cáo không được quy đổi thành 0%.',
      visual: 'missing-vs-zero',
      pedagogy: {
        concept: 'Mẫu số là tổng số đối tượng làm cơ sở tính tỷ lệ phần trăm (ví dụ: 31/36 có mẫu số là 36). | Dữ liệu thiếu là thông tin chưa được ghi nhận hoặc chưa nộp, khác hoàn toàn với giá trị bằng 0 đã được xác nhận.',
        example: 'Trường có 5 tổ chuyên môn; 4 tổ đã nộp (hoàn thành 31/36 đầu việc), tổ 5 chưa nộp. | Cách ghi chưa đúng: "Tổ 5 hoàn thành 0%". | Cách ghi chuẩn: "Tỷ lệ nộp: 4/5 tổ (80%); Tỷ lệ hoàn thành trên 4 tổ đã nộp: 31/36 (86,1%); Tổ 5: Chưa nộp".',
        theory: 'Minh bạch mẫu số giúp người đọc hiểu đúng quy mô thực tế của số liệu. | Tách riêng mục "Chưa nộp / Dữ liệu thiếu" bảo đảm tính trung thực, khách quan và công bằng trong đánh giá thi đua.',
      },
      bullets: [],
      note: 'Đây là chuẩn mực thống kê xuyên suốt toàn bộ khóa bồi dưỡng (Lab L04, Lab L11 và Đề án cuối khóa).',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 6',
      title: 'Quy hoạch Kênh kết nối giữa Nhà trường và Gia đình',
      takeaway: 'Phân tách rõ kênh thông báo một chiều và kênh trao đổi hai chiều có khung giờ cụ thể.',
      visual: 'family-channels',
      pedagogy: {
        concept: 'Quy hoạch kênh truyền thông là quy định thống nhất 4 nội dung: Kênh sử dụng, người có thẩm quyền gửi, phạm vi thông tin và khung giờ tiếp nhận. | Kênh một chiều dùng cho thông báo chính thức; kênh hai chiều dùng cho trao đổi riêng về từng học sinh.',
        example: 'Trước quy hoạch: Một nhóm chung chứa lẫn lịch học, thu chi và trao đổi cá nhân khiến thông báo quan trọng bị trôi. | Sau quy hoạch: Nhóm thông báo một chiều chỉ đăng lịch học, thực đơn; nội dung riêng của từng học sinh trao đổi trực tiếp 1-1 từ 07:00 đến 20:00.',
        theory: 'Bảo đảm 100% phụ huynh tiếp nhận đầy đủ thông tin chính thức, hạn chế hiểu nhầm. | Giảm áp lực xử lý tin nhắn ngoài giờ cho giáo viên và duy trì kênh dự phòng (điện thoại, tin nhắn SMS) cho phụ huynh chưa sử dụng thiết bị thông minh.',
      },
      bullets: [],
      note: 'Lưu ý không nhắc khoản thu hoặc nhận xét hạn chế của từng học sinh trên nhóm chung của lớp.',
    },
    {
      kicker: 'BUỔI 1 · KHÁI NIỆM 7',
      title: 'Bảo vệ dữ liệu cá nhân học sinh theo Luật 91/2025/QH15',
      takeaway: 'Từ ngày 01/01/2026, Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 chính thức có hiệu lực (thay Nghị định 13/2023).',
      visual: 'privacy-shield',
      pedagogy: {
        concept: 'Dữ liệu cá nhân bao gồm mọi thông tin gắn với một cá nhân cụ thể: họ tên, ngày sinh, số điện thoại, số CCCD, hình ảnh, giọng nói, hồ sơ sức khỏe và bảng điểm định danh. | Khử nhận dạng là loại bỏ các thông tin định danh trước khi phân tích tổng hợp.',
        example: 'Hành vi không được phép: Đăng bảng điểm kèm họ tên, số điện thoại lên nhóm chung hoặc tải danh sách học sinh thật lên công cụ AI công cộng. | Cách làm chuẩn: Chỉ gửi kết quả riêng cho phụ huynh từng em; khi phân tích chung phải xóa toàn bộ thông tin định danh.',
        theory: 'Tuân thủ nghiêm Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP nhằm bảo vệ quyền riêng tư trẻ em và an toàn pháp lý cho nhà trường. | Lưu ý: Việc thay tên bằng mã số vẫn chưa bảo đảm ẩn danh nếu còn giữ ngày sinh và tên lớp đi kèm.',
      },
      bullets: [],
      note: 'Toàn bộ bài thực hành trong khóa học sử dụng dữ liệu mẫu giả lập (Trường Minh Họa, mã HS_DEMO).',
    },
    {
      kicker: 'BUỔI 1 · THỰC HÀNH P1',
      title: 'Thực hành hoàn thiện Sản phẩm P1 (Lab L01 và 5 mức độ AI)',
      takeaway: 'Thực hành trên dữ liệu mẫu ẩn danh để làm chủ quy trình tự đánh giá và quy hoạch kênh liên lạc.',
      bullets: [
        'Lab L01: Lựa chọn đúng cấp học (Mầm non theo QĐ 1904; Phổ thông theo QĐ 4725), tự đánh giá có minh chứng và xác định 3 ưu tiên.',
        'Thực hành 5 mức độ AI Buổi 1: Nhập tham số thực tế của đơn vị để xây dựng bảng Quy hoạch kênh kết nối phụ huynh.',
        'Ba nguyên tắc ghi nhớ: Chuyển đổi số phải giảm việc trùng lặp · Thống kê luôn có mẫu số · Bảo mật tuyệt đối dữ liệu định danh học sinh.',
      ],
      note: 'Hướng dẫn học viên truy cập trang Buổi 1 để hoàn thiện Lab L01 và bài thực hành AI.',
    },
  ],

  // =========================================================================
  // BUỔI 2 (NGÀY 1 - CHIỀU)
  // =========================================================================
  b2: [
    {
      kicker: 'NGÀY 1 · BUỔI 2 · MỞ ĐẦU',
      title: 'Quản trị hiện đại, Dẫn dắt thay đổi, Ma trận RACI và Văn hóa số',
      takeaway: 'Đổi mới bền vững bắt đầu từ việc tháo gỡ đúng rào cản, phân công rõ trách nhiệm và xây dựng đồng thuận tập thể.',
      bullets: [
        'Nhận diện 4 nhóm rào cản chuyển đổi số — chẩn đoán theo nguyên nhân gốc, không quy kết theo độ tuổi',
        'Hiểu bản chất và tách độc lập: Mô hình ADKAR (cá nhân) · Mô hình Kotter (toàn trường) · Quy tắc Văn hóa số',
        'Sản phẩm đầu ra (P2): Ma trận RACI cho quy trình tự chọn và Bộ Quy tắc Văn hóa số đo lường được',
      ],
      note: 'Buổi 2 tập trung vào yếu tố con người, phân công trách nhiệm và văn hóa phối hợp trong nhà trường.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 1',
      title: 'Bốn nhóm rào cản trong quá trình chuyển đổi số nhà trường',
      takeaway: 'Cần xác định đúng nguyên nhân gốc rễ trước khi ban hành văn bản chỉ đạo.',
      visual: 'barriers-4',
      pedagogy: {
        concept: 'Bốn nhóm rào cản phổ biến: (1) Nhận thức: chưa thấy rõ lợi ích thiết thực; (2) Thói quen hồ sơ giấy: phải thực hiện song song hai hệ thống; (3) Chênh lệch kỹ năng: lo ngại thao tác nhầm làm sai lệch dữ liệu; (4) Hạ tầng thiếu liên thông: phải nhập liệu nhiều lần.',
        example: 'Một giáo viên có thâm niên bày tỏ lo ngại khi triển khai sổ điểm điện tử. Qua trao đổi, nguyên nhân thực tế là tổ chuyên môn vẫn yêu cầu nộp thêm tệp Excel và bản in ký tay khiến thời gian tăng gấp đôi. | Nguyên nhân gốc là quy trình trùng lặp, không phải do tuổi tác.',
        theory: 'Tháo gỡ tình trạng làm song song giấy và máy là biện pháp tạo đồng thuận nhanh nhất. | Cán bộ quản lý cần đối thoại lắng nghe nguyên nhân gốc thay vì chỉ sử dụng biện pháp hành chính.',
      },
      bullets: [],
      note: 'Trao đổi nhanh với lớp về nhóm rào cản phổ biến nhất tại đơn vị hiện nay.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 2',
      title: 'Mô hình ADKAR (Sử dụng độc lập cho từng cá nhân)',
      takeaway: 'Khung 5 bậc giúp xác định chính xác khâu một giáo viên đang gặp vướng mắc để hỗ trợ đúng trọng tâm.',
      visual: 'adkar-stairs',
      pedagogy: {
        concept: 'ADKAR gồm 5 bậc nối tiếp của quá trình thay đổi ở cá nhân: A (Awareness – Nhận thức lý do cần đổi) → D (Desire – Mong muốn tham gia) → K (Knowledge – Kiến thức thao tác) → A (Ability – Khả năng tự thực hiện) → R (Reinforcement – Củng cố duy trì).',
        example: 'Giáo viên đã hiểu rõ mục đích của học bạ số (đạt A) và mong muốn giảm sổ giấy (đạt D), nhưng chưa nắm thao tác ký số (vướng ở K). | Biện pháp đúng: cung cấp hướng dẫn ngắn 2–3 phút theo từng bước, không cần lặp lại nội dung thuyết phục.',
        theory: 'Cần hỗ trợ đúng bậc cá nhân đang vướng mắc; nếu chưa đạt bậc Mong muốn (D) mà chỉ tập huấn kỹ năng (K) thì hiệu quả thực tế rất thấp. | ADKAR có thể vận dụng hoàn toàn độc lập trong công tác kèm cặp 1-1 tại tổ chuyên môn.',
      },
      bullets: [],
      note: 'Hướng dẫn quy trình áp dụng nhanh: rà soát 5 bậc từ A đến R, chọn đúng bậc đầu tiên còn yếu để hỗ trợ trong 7 ngày.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 3',
      title: 'Mô hình 8 bước Kotter (Sử dụng độc lập cho toàn trường)',
      takeaway: 'Lộ trình 3 giai đoạn giúp Hiệu trưởng tổ chức triển khai chủ trương mới đồng bộ trên phạm vi toàn trường.',
      visual: 'kotter-3',
      pedagogy: {
        concept: 'Tám bước Kotter được hệ thống thành 3 giai đoạn: GĐ 1 Tạo tâm thế sẵn sàng (tạo tính cấp bách, lập nhóm nòng cốt, xác lập tầm nhìn) → GĐ 2 Gắn kết và tạo đà (truyền thông, tháo gỡ rào cản, tạo thắng lợi ngắn hạn 30 ngày) → GĐ 3 Duy trì bền vững (nhân rộng và thể chế hóa).',
        example: 'Triển khai Học bạ số toàn trường: GĐ 1 thành lập nhóm nòng cốt 5 giáo viên; GĐ 2 thí điểm 1 khối trong 30 ngày và bãi bỏ ngay bản in nháp để chứng minh hiệu quả giảm tải; GĐ 3 nhân rộng toàn trường và đưa vào quy chế nội bộ.',
        theory: 'Thắng lợi ngắn hạn 30 ngày (Quick Win) đóng vai trò then chốt trong việc củng cố niềm tin tập thể. | Cần lựa chọn mục tiêu khởi đầu vừa sức, có số liệu đo lường cụ thể trước khi mở rộng quy mô.',
      },
      bullets: [],
      note: 'Tập trung giúp học viên nắm vững 3 giai đoạn và vai trò của thắng lợi ngắn hạn 30 ngày.',
    },
    {
      kicker: 'BUỔI 2 · PHÂN TÁCH ĐỘC LẬP',
      title: 'ADKAR và Kotter có bắt buộc sử dụng đồng thời không?',
      takeaway: 'Không bắt buộc. Đây là hai công cụ độc lập, được lựa chọn linh hoạt theo phạm vi và quy mô bài toán.',
      visual: 'adkar-vs-kotter',
      pedagogy: {
        concept: 'ADKAR hướng tới đối tượng cá nhân (hỗ trợ 1–3 giáo viên hoặc một nhóm nhỏ tháo gỡ vướng mắc cụ thể). | Kotter hướng tới cấp tổ chức (dẫn dắt toàn trường triển khai một quy trình hoặc chủ trương mới). | Không bắt buộc phải lồng ghép cả hai mô hình trong mọi tình huống.',
        example: 'Hỗ trợ 2 giáo viên làm quen phần mềm quản lý điểm: Chỉ sử dụng độc lập ADKAR. | Triển khai văn phòng điện tử hoặc kho học liệu dùng chung toàn trường: Chỉ sử dụng độc lập Kotter. | Đề án chuyển đổi số tổng thể nhiều học kỳ: Có thể kết hợp linh hoạt cả hai.',
        theory: 'Việc tách độc lập giúp kế hoạch quản trị gọn nhẹ, đúng trọng tâm và tránh hình thức. | Nguyên tắc lựa chọn: Bài toán cá nhân dùng ADKAR; bài toán toàn trường dùng Kotter.',
      },
      bullets: [],
      note: 'Giải đáp rõ băn khoăn thường gặp của học viên: hoàn toàn có thể vận dụng riêng lẻ ADKAR hoặc Kotter.',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 4',
      title: 'Ma trận RACI là gì và Nguyên tắc phân công trách nhiệm',
      takeaway: 'Công cụ phân vai minh bạch giúp khắc phục tình trạng chồng chéo hoặc bỏ trống trách nhiệm: mỗi đầu việc chỉ có đúng 1 chữ A.',
      visual: 'raci-grid',
      pedagogy: {
        concept: 'Cấu trúc bảng gồm Hàng là các đầu việc theo trình tự, Cột là các chức danh (không ghi họ tên cá nhân). | R (Responsible): Người trực tiếp thực hiện (có thể nhiều người). | A (Accountable): Người chịu trách nhiệm cuối cùng và phê duyệt (duy nhất 1 người mỗi hàng). | C (Consulted): Người được tham vấn trước · I (Informed): Người được thông báo kết quả.',
        example: 'Đầu việc "Ký số Học bạ cuối năm": Giáo viên nhập liệu (R), Tổ trưởng chuyên môn rà soát góp ý (C), Hiệu trưởng ký duyệt ban hành (A), Phụ huynh nhận thông báo kết quả (I). | Lỗi cần tránh: Ghi đồng thời Hiệu trưởng và Phó Hiệu trưởng cùng là A.',
        theory: 'Ba quy tắc kiểm tra bắt buộc: (1) Mỗi hàng có duy nhất 1 chữ A; (2) Mỗi hàng có ít nhất 1 chữ R; (3) Chữ A phải thuộc chức danh có thẩm quyền quyết định theo quy chế. | Vận dụng khung 4 bước cho mọi quy trình quản trị, không giới hạn ở công tác bán trú.',
      },
      bullets: [],
      note: 'Hướng dẫn khung 4 bước tổng quát: Chọn quy trình → Liệt kê 5 bước theo trình tự → Liệt kê 5 chức danh → Điền RACI và kiểm tra 3 quy tắc vàng.',
    },
    {
      kicker: 'BUỔI 2 · KHUNG TỔNG QUÁT RACI',
      title: 'Khung tổng quát áp dụng Ma trận RACI cho nhiều quy trình khác nhau',
      takeaway: 'Áp dụng thống nhất khung 5 bước chuẩn cho Học bạ số, Kiểm tra – Coi thi, Tuyển sinh, Quản lý thiết bị hoặc Bán trú.',
      bullets: [
        'Khung 5 bước chuẩn cho mọi quy trình nhà trường: (1) Chuẩn bị → (2) Thực hiện → (3) Rà soát → (4) Phê duyệt → (5) Lưu trữ và công bố.',
      ],
      table: {
        headers: ['Quy trình tự chọn', '5 bước theo trình tự thời gian', 'Gợi ý phân vai RACI chuẩn'],
        rows: [
          ['Học bạ số', 'Khởi tạo → Nhập nhận xét/điểm → Rà soát → Ký số → Lưu CSDL', 'GV (R), TTCM (C), HT/PHT (A), PH (I)'],
          ['Kiểm tra và Coi thi', 'Lập ma trận và ra đề → Phân phòng → Coi thi → Chấm/Nhập → Công bố', 'GV (R), TTCM (C), PHT (A), HT (I)'],
          ['Tuyển sinh đầu cấp', 'Thông báo → Tiếp nhận hồ sơ → Đối chiếu → Xét duyệt → Xếp lớp', 'Tổ TS/VT (R), PHT (C), HT (A), PH (I)'],
          ['Quản lý thiết bị dạy học', 'Kiểm kê → Đề xuất mua → Nhập kho → Mượn/trả → Thanh lý', 'Thiết bị/KT (R), TTCM (C), HT (A), GV (I)'],
        ],
      },
      note: 'Giới thiệu hộp chọn "Khung quy trình tổng quát" trên Lab L02 (gồm 4 quy trình mẫu và khung trống tự nhập).',
    },
    {
      kicker: 'BUỔI 2 · KHÁI NIỆM 5',
      title: 'Quy tắc Văn hóa số (Khung 5 thành phần độc lập)',
      takeaway: 'Là bản thỏa thuận chung giúp chuẩn hóa giao tiếp và tôn trọng thời gian nghỉ ngơi — không phải quy định xử phạt.',
      visual: 'culture-5',
      pedagogy: {
        concept: 'Bộ Quy tắc Văn hóa số gồm 5–7 thỏa thuận ngắn gọn do tập thể nhà trường thống nhất về kênh trao đổi, khung giờ làm việc, chia sẻ tài liệu và bảo mật thông tin. | Được xây dựng độc lập với ADKAR và Kotter. | Mỗi điều khoản gồm 5 thành phần: Kênh · Khung giờ · Hành vi cụ thể · Ngoại lệ khẩn cấp · Người duy trì.',
        example: 'Cách diễn đạt chưa đạt: "Mọi người nhắn tin văn minh, hạn chế làm phiền nhau". | Cách diễn đạt chuẩn đủ 5 thành phần: "Thông tin công việc gửi tại nhóm Công vụ từ 07:00 đến 20:00; tài liệu kèm đường dẫn thư mục chung; trường hợp khẩn cấp liên hệ trực tiếp qua điện thoại trực ban; Phó Hiệu trưởng rà soát cuối tuần."',
        theory: 'Quy tắc chỉ có tính khả thi khi mô tả hành vi cụ thể, kiểm chứng được thay vì khẩu hiệu chung chung. | Cần tổ chức lấy ý kiến đóng góp của các tổ chuyên môn trước khi áp dụng thí điểm 30 ngày.',
      },
      bullets: [],
      note: 'Mời đại diện học viên thực hành viết 1 điều khoản quy tắc theo đủ 5 thành phần cho kênh liên lạc của đơn vị.',
    },
    {
      kicker: 'BUỔI 2 · THỰC HÀNH P2',
      title: 'Thực hành hoàn thiện Sản phẩm P2 (Lab L02 và 5 mức độ AI)',
      takeaway: 'Lựa chọn đúng quy trình thực tế của đơn vị để xây dựng Ma trận RACI và Quy tắc Văn hóa số.',
      bullets: [
        'Lab L02: Sử dụng hộp chọn "Khung quy trình tổng quát" (Học bạ số, Coi thi, Tuyển sinh, Thiết bị hoặc khung trống tự nhập) để lập RACI đúng 1 chữ A.',
        'Thực hành 5 mức độ AI Buổi 2: Lựa chọn thực hành độc lập RACI đa quy trình (Mức 1), ADKAR (Mức 2), Kotter (Mức 3) hoặc Văn hóa số (Mức 5).',
        'Lưu ý thực hiện Thông tư 18/2026: Bồi dưỡng theo nhu cầu tự đánh giá 15 phút/tuần tại tổ chuyên môn, không phân loại theo tuổi hoặc tỷ lệ cứng.',
      ],
      note: 'Hướng dẫn học viên xuất tệp CSV từ Lab L02 lưu vào Hồ sơ sản phẩm P2.',
    },
  ],

  // =========================================================================
  // BUỔI 3 (NGÀY 2 - SÁNG)
  // =========================================================================
  b3: [
    {
      kicker: 'NGÀY 2 · BUỔI 3 · MỞ ĐẦU',
      title: 'Điều hành số tinh gọn: Kanban, SOP, KPI và Báo cáo một lần',
      takeaway: 'Loại bỏ các công đoạn sao chép thủ công lặp lại theo nguyên tắc "Nhập một lần, sử dụng nhiều nơi".',
      bullets: [
        'Nắm vững phương pháp triển khai Bảng Kanban 3 cột, Quy trình chuẩn SOP 1 trang và Chỉ số KPI thực chất',
        'Vận dụng quy định sử dụng hồ sơ điện tử và chữ ký số theo Điều 21 Thông tư 15/2026/TT-BGDĐT',
        'Sản phẩm đầu ra (P3): Bảng Kanban công tác tuần, mẫu báo cáo một lần, 1 SOP chuẩn và bộ KPI trước/sau',
      ],
      note: 'Giới thiệu 3 công cụ quản trị tinh gọn bằng ví dụ gắn trực tiếp với công tác hành chính – chuyên môn hằng tuần.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 1',
      title: 'Bảng Kanban 3 cột trong theo dõi công tác tuần',
      takeaway: 'Trực quan hóa toàn bộ đầu việc qua 3 trạng thái (Cần làm – Đang làm – Đã xong) để kịp thời nhận diện điểm nghẽn.',
      visual: 'kanban-3',
      pedagogy: {
        concept: 'Kanban là phương pháp quản lý tiến độ bằng bảng trực quan, trong đó mỗi đầu việc là một thẻ ghi rõ: Nội dung việc, người phụ trách và thời hạn hoàn thành. | Thẻ được cập nhật tuần tự từ cột Cần làm → Đang làm → Đã xong.',
        example: 'Bảng công tác tuần của Ban Giám hiệu gồm 8 đầu việc. | Quan sát cột "Đang làm" phát hiện đầu việc "Duyệt đề kiểm tra giữa kỳ" quá hạn 2 ngày, giúp Phó Hiệu trưởng tập trung đôn đốc đúng trọng tâm thay vì kiểm tra dàn trải.',
        theory: 'Khắc phục tình trạng giao việc bằng lời nói dễ bị bỏ sót. | Giúp nhận diện kịp thời cá nhân đang đảm nhận quá nhiều đầu việc cùng lúc để điều phối hợp lý. | Triển khai linh hoạt trên Trello, Google Sheets hoặc trực tiếp tại Lab L03.',
      },
      bullets: [],
      note: 'Học viên thực hành sắp xếp thẻ công tác tuần trực tiếp trên Lab L03.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 2',
      title: 'Quy trình thao tác chuẩn (SOP) gói gọn trong 1 trang',
      takeaway: 'Tài liệu hóa từng bước thực hiện giúp công việc vận hành ổn định, không phụ thuộc vào một cá nhân.',
      visual: 'sop-flow',
      pedagogy: {
        concept: 'SOP (Standard Operating Procedure – Quy trình thao tác chuẩn) là tài liệu hướng dẫn ngắn gọn trong 1 trang A4 cho một nghiệp vụ lặp lại định kỳ. | Cấu trúc gồm 4 yếu tố: Thứ tự bước làm, người thực hiện/phê duyệt, mốc thời gian và phương án xử lý ngoại lệ.',
        example: 'SOP báo cáo tuần gồm 4 bước: (1) 16:00 Thứ 5 Tổ trưởng điền biểu mẫu trực tuyến → (2) 08:00 Thứ 6 bảng tính tự động tổng hợp → (3) 10:00 Thứ 6 PHT kiểm tra tổ còn thiếu và trình Hiệu trưởng → (4) Lưu trữ tại thư mục dùng chung.',
        theory: 'Bảo đảm tính liên tục của công việc ngay cả khi văn thư hoặc tổ trưởng chuyên môn nghỉ phép. | Mỗi nhà trường nên ưu tiên ban hành SOP 1 trang cho 3–5 nghiệp vụ lặp lại thường xuyên nhất.',
      },
      bullets: [],
      note: 'Lưu ý trình bày SOP ngắn gọn, đánh số bước rõ ràng để mọi thành viên dễ tra cứu và áp dụng.',
    },
    {
      kicker: 'BUỔI 3 · KHÁI NIỆM 3',
      title: 'Chỉ số KPI thực chất và Cách phòng tránh KPI hình thức',
      takeaway: 'KPI hiệu quả phải đo lường được mức độ giảm tải và chất lượng công việc, không đo số lượt truy cập hình thức.',
      visual: 'kpi-compare',
      pedagogy: {
        concept: 'KPI (Chỉ số đo lường kết quả chính) là thước đo định lượng dùng để đánh giá hiệu quả thực tế của cải tiến quy trình. | Một chỉ số KPI chuẩn luôn thể hiện rõ số liệu trước cải tiến và mục tiêu sau cải tiến.',
        example: 'KPI hình thức (cần tránh): "100% giáo viên đăng nhập phần mềm mỗi ngày" (dễ dẫn tới thực hiện đối phó). | KPI thực chất (nên dùng): "Thời gian tổng hợp báo cáo tuần giảm từ 120 phút xuống dưới 20 phút; 5/5 tổ nộp đúng hạn".',
        theory: 'Thước đo thực chất giúp đội ngũ nhận thấy giá trị giảm tải rõ ràng và chủ động phối hợp. | Kết hợp Điều 21 Thông tư 15/2026: hồ sơ quản lý sử dụng dạng điện tử là chủ yếu, bãi bỏ bản in lưu trùng khi đã ký số đúng quy định.',
      },
      bullets: [],
      note: 'Trao đổi với học viên về những chỉ tiêu báo cáo đang mang tính hình thức cần rà soát, tinh giản.',
    },
    {
      kicker: 'BUỔI 3 · THỰC HÀNH P3',
      title: 'Thực hành hoàn thiện Sản phẩm P3 (Lab L03 và L04)',
      takeaway: 'Chấm dứt tình trạng sao chép thủ công số liệu báo cáo tuần từ các nhóm nhắn tin.',
      bullets: [
        'Lab L03: Xây dựng Bảng Kanban 3 cột cho kế hoạch công tác tuần của nhà trường và nhận diện điểm nghẽn.',
        'Lab L04: Trải nghiệm quy trình báo cáo tuần tự động tổng hợp, tự cảnh báo số liệu bất hợp lý và tách riêng tổ chưa nộp.',
        'Ba nguyên tắc ghi nhớ: Kanban minh bạch tiến độ · SOP 1 trang chuẩn hóa quy trình · KPI đo lường hiệu quả giảm tải thực chất.',
      ],
      note: 'Hướng dẫn học viên xuất tệp kết quả từ Lab L03, L04 lưu vào Hồ sơ sản phẩm P3.',
    },
  ],

  // =========================================================================
  // BUỔI 4 (NGÀY 2 - CHIỀU)
  // =========================================================================
  b4: [
    {
      kicker: 'NGÀY 2 · BUỔI 4 · MỞ ĐẦU',
      title: 'Quản trị dữ liệu chuẩn hóa, Phân quyền và An toàn thông tin',
      takeaway: 'Dữ liệu chuẩn hóa là điều kiện để tự động hóa thống kê; bảo mật vững chắc giúp bảo vệ học sinh và uy tín nhà trường.',
      bullets: [
        'Nhận diện và khắc phục 4 lỗi phổ biến làm gián đoạn công thức trên bảng tính',
        'Vận dụng 4 nguyên tắc an toàn: Phân quyền tối thiểu · Khử nhận dạng (Luật 91/2025) · Xác thực 2 lớp (2FA) · Sao lưu 3-2-1',
        'Sản phẩm đầu ra (P4): Tệp dữ liệu chuẩn hóa, ma trận phân quyền và quy trình ứng phó sự cố',
      ],
      note: 'Buổi 4 trang bị kỹ năng thiết yếu nhằm bảo vệ an toàn tài khoản và cơ sở dữ liệu của đơn vị.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 1',
      title: 'Tiêu chuẩn Dữ liệu sạch trên bảng tính',
      takeaway: 'Bảng tính gộp nhiều ô (Merge cells) chỉ phù hợp khi in ấn, nhưng sẽ làm lỗi các hàm lọc và tổng hợp tự động.',
      visual: 'clean-data',
      pedagogy: {
        concept: 'Dữ liệu sạch là bảng tính có duy nhất 1 dòng tiêu đề chuẩn, không gộp ô và không để dòng trống chen giữa. | Mỗi cột chỉ lưu đúng 1 kiểu dữ liệu thống nhất từ trên xuống dưới (cột điểm chỉ nhập số, cột ngày theo một định dạng chung).',
        example: 'Bảng chưa chuẩn hóa: Gộp 3 ô tiêu đề, cột điểm ghi lẫn ký tự chữ ("8,5 điểm"), cột ngày ghi nhiều định dạng khác nhau khiến công thức báo lỗi. | Bảng chuẩn hóa: Nhập thuần số 8.5 và định dạng YYYY-MM-DD giúp lọc và tạo biểu đồ chính xác tức thì.',
        theory: 'Dữ liệu đầu vào thiếu chuẩn xác sẽ dẫn đến kết quả phân tích sai lệch. | Cần tách riêng trang tính "Lưu trữ dữ liệu chuẩn" với trang tính "Định dạng trình bày để in ấn".',
      },
      bullets: [],
      note: 'Học viên thực hành chuẩn hóa trực tiếp bảng dữ liệu mẫu trên Lab L05.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 2',
      title: 'Xác thực hai lớp (2FA) và Nguyên tắc phân quyền tối thiểu',
      takeaway: 'Xác thực hai lớp bổ sung lớp khóa bảo vệ thứ hai trên điện thoại, ngăn chặn truy cập trái phép ngay cả khi lộ mật khẩu.',
      visual: 'lock-2fa',
      pedagogy: {
        concept: 'Xác thực hai lớp (2FA): Quá trình đăng nhập yêu cầu kết hợp Mật khẩu và Mã xác thực 6 chữ số gửi về thiết bị cá nhân. | Phân quyền tối thiểu: Chỉ cấp quyền Xem đối với người tra cứu, quyền Nhận xét cho người góp ý và chỉ cấp quyền Chỉnh sửa cho đúng người phụ trách.',
        example: 'Kích hoạt 2FA cho toàn bộ tài khoản trọng yếu: Thư điện tử công vụ, Trang thông tin điện tử/Fanpage trường, Học bạ số và phần mềm kế toán. | Tệp tổng hợp thi đua trên Drive: Giáo viên có quyền Xem, Tổ trưởng có quyền Nhận xét, Phó Hiệu trưởng giữ quyền Chỉnh sửa.',
        theory: 'Xác thực 2FA giảm thiểu trên 90% nguy cơ chiếm đoạt tài khoản. | Phân quyền chặt chẽ (theo Điều 22 Thông tư 70/2026) phòng tránh sai sót do thao tác nhầm và yêu cầu thu hồi quyền ngay khi nhân sự chuyển công tác.',
      },
      bullets: [],
      note: 'Khuyến nghị cán bộ quản lý và giáo viên rà soát, kích hoạt 2FA ngay trên các tài khoản công vụ.',
    },
    {
      kicker: 'BUỔI 4 · KHÁI NIỆM 3',
      title: 'Nguyên tắc Sao lưu 3-2-1 và Phòng tránh lừa đảo trực tuyến',
      takeaway: 'Tuyệt đối không lưu trữ toàn bộ hồ sơ nhiều năm học của nhà trường trên duy nhất một máy tính văn phòng.',
      visual: 'backup-321',
      pedagogy: {
        concept: 'Sao lưu 3-2-1: Duy trì tối thiểu 3 bản sao dữ liệu trọng yếu · Lưu trên 2 loại thiết bị lưu trữ khác nhau (máy tính và ổ cứng rời) · Giữ ít nhất 1 bản ở ngoài khuôn viên trường (lưu trữ đám mây bảo mật). | Lừa đảo trực tuyến (Phishing) là hành vi giả mạo tin nhắn, đường dẫn nhằm chiếm đoạt mật khẩu hoặc mã OTP.',
        example: 'Hồ sơ kế toán và học bạ: Bản 1 trên máy văn phòng, Bản 2 sao lưu ổ cứng rời bảo quản tại tủ khóa, Bản 3 lưu đám mây có 2FA. | Khi nhận đường dẫn lạ yêu cầu xác minh tài khoản hoặc nhận hỗ trợ: không truy cập, xác minh qua kênh chính thức.',
        theory: 'Nguyên tắc 3-2-1 bảo đảm khả năng khôi phục 100% dữ liệu khi gặp sự cố phần cứng hoặc mã độc (cần kiểm tra khả năng phục hồi định kỳ). | Quy trình 4 bước khi vô tình truy cập liên kết giả mạo: Ngắt kết nối mạng → Đổi mật khẩu trên thiết bị khác → Báo cáo quản trị viên → Lưu giữ bằng chứng.',
      },
      bullets: [],
      note: 'Lưu ý cảnh giác bổ sung với thủ đoạn giả mạo giọng nói và hình ảnh (Deepfake) trong giao dịch tài chính.',
    },
    {
      kicker: 'BUỔI 4 · THỰC HÀNH P4',
      title: 'Thực hành hoàn thiện Sản phẩm P4 (Lab L05 và L06)',
      takeaway: 'Trực tiếp chuẩn hóa dữ liệu bảng tính và xây dựng phương án bảo mật thông tin cho đơn vị.',
      bullets: [
        'Lab L05: Phát hiện và xử lý tự động các lỗi gộp ô, sai định dạng ngày và trùng lặp bản ghi trên dữ liệu mẫu.',
        'Lab L06: Rà soát dữ liệu định danh nhạy cảm, lập ma trận phân quyền và kế hoạch sao lưu 3-2-1.',
        'Ba nguyên tắc ghi nhớ: Dữ liệu sạch không gộp ô · Bật 2FA và phân quyền tối thiểu · Duy trì sao lưu 3-2-1.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L05, L06 vào Hồ sơ sản phẩm P4.',
    },
  ],

  // =========================================================================
  // BUỔI 5 (NGÀY 3 - SÁNG)
  // =========================================================================
  b5: [
    {
      kicker: 'NGÀY 3 · BUỔI 5 · MỞ ĐẦU',
      title: 'AI tạo sinh, Kỹ thuật viết câu lệnh R-C-T-I-F và Sổ tay pháp quy',
      takeaway: 'Sử dụng AI như công cụ hỗ trợ soạn thảo bản nháp nhanh, luôn đặt dưới sự định hướng và kiểm duyệt của con người.',
      bullets: [
        'Hiểu đúng cơ chế hoạt động của AI tạo sinh và hiện tượng "Ảo giác AI" (tạo thông tin thiếu căn cứ)',
        'Vận dụng thành thạo cấu trúc câu lệnh 5 thành phần R-C-T-I-F',
        'Sản phẩm đầu ra (P5): Bộ 10 câu lệnh quản trị an toàn và Sổ tay pháp quy điện tử có trích dẫn nguồn',
      ],
      note: 'Mở đầu Ngày 3 bằng cách trình bày rõ ràng bản chất, giới hạn và nguyên tắc an toàn khi ứng dụng AI.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 1',
      title: 'Cấu trúc câu lệnh 5 thành phần (R-C-T-I-F) và Hiện tượng Ảo giác AI',
      takeaway: 'Yêu cầu càng rõ ràng và đầy đủ 5 thành phần, bản nháp do AI tạo ra càng sát thực tế và chính xác.',
      visual: 'rctif-5',
      pedagogy: {
        concept: 'R-C-T-I-F gồm 5 thành phần: R (Vai trò) · C (Bối cảnh đơn vị) · T (Nhiệm vụ cụ thể) · I (Dữ liệu đầu vào ẩn danh và ràng buộc) · F (Định dạng trình bày). | Ảo giác AI là hiện tượng AI diễn đạt trôi chảy nhưng tạo ra số hiệu văn bản hoặc số liệu không có thật.',
        example: 'Câu lệnh chưa đạt: "Viết báo cáo tuần cho tôi" (kết quả chung chung, thiếu căn cứ). | Câu lệnh chuẩn 5 phần: "Đóng vai PHT THCS (R), tổng hợp báo cáo của 4/5 tổ đã nộp (C), nêu 3 kết quả chính (T), chỉ dùng bảng ẩn danh dưới đây và không tự suy diễn số liệu tổ 5 (I), trình bày dưới 200 từ (F)."',
        theory: 'Nắm vững cấu trúc R-C-T-I-F giúp sử dụng hiệu quả trên mọi nền tảng AI (ChatGPT, Gemini, Copilot). | Quy trình phối hợp chuẩn: AI hỗ trợ soạn nhanh bản nháp; con người kiểm tra 100% căn cứ pháp lý, số liệu và chịu trách nhiệm ban hành.',
      },
      bullets: [],
      note: 'Học viên thực hành xây dựng câu lệnh R-C-T-I-F an toàn ngay trên Lab L07.',
    },
    {
      kicker: 'BUỔI 5 · KHÁI NIỆM 2',
      title: 'AI có căn cứ (Grounded AI / NotebookLM) trong tra cứu pháp quy',
      takeaway: 'Giới hạn phạm vi để AI chỉ trả lời dựa trên đúng hệ thống văn bản pháp quy do nhà trường cung cấp.',
      visual: 'grounded-ai',
      pedagogy: {
        concept: 'AI có căn cứ (tiêu biểu là Google NotebookLM) là công cụ chỉ trích xuất câu trả lời từ các tệp văn bản chính thống được tải lên. | Mọi thông tin trả lời đều đính kèm ký hiệu trích dẫn trỏ trực tiếp tới trang và điều khoản gốc.',
        example: 'Nhà trường tải 5 văn bản cốt lõi (TT 15/2026, TT 18/2026, TT 70/2026, TT 22, Quy chế nội bộ) vào một Sổ tay NotebookLM. | Khi tra cứu thẩm quyền điều chỉnh học bạ số, hệ thống trả lời đúng điều khoản trong 30 giây kèm vị trí văn bản để đối chiếu.',
        theory: 'Giảm thiểu tối đa rủi ro sai lệch thông tin khi soạn thảo văn bản quản lý giáo dục. | Nguyên tắc bảo mật: Chỉ tải lên văn bản quy phạm pháp luật công khai hoặc quy chế đã ẩn danh, không tải hồ sơ định danh cá nhân.',
      },
      bullets: [],
      note: 'Học viên thực hành tra cứu có trích dẫn nguồn trên Lab L08.',
    },
    {
      kicker: 'BUỔI 5 · THỰC HÀNH P5',
      title: 'Thực hành hoàn thiện Sản phẩm P5 (Lab L07 và L08)',
      takeaway: 'Rèn luyện kỹ năng viết câu lệnh an toàn và kiểm chứng trích dẫn văn bản quy phạm.',
      bullets: [
        'Lab L07: Thiết lập câu lệnh R-C-T-I-F hoàn chỉnh với bộ lọc tự động cảnh báo khi phát hiện số điện thoại, thư điện tử hoặc CCCD.',
        'Lab L08: Thực hành đặt câu hỏi và đối chiếu trích dẫn điều khoản trên mô hình Sổ tay pháp quy điện tử.',
        'Ba nguyên tắc ghi nhớ: Không đưa dữ liệu định danh lên AI công cộng · Giao việc đủ 5 phần R-C-T-I-F · Tra cứu quy định bằng AI có căn cứ.',
      ],
      note: 'Hướng dẫn học viên hoàn thiện Lab L07, L08 lưu vào Hồ sơ sản phẩm P5.',
    },
  ],

  // =========================================================================
  // BUỔI 6 (NGÀY 3 - CHIỀU)
  // =========================================================================
  b6: [
    {
      kicker: 'NGÀY 3 · BUỔI 6 · MỞ ĐẦU',
      title: 'Thiết kế bài dạy 4C, Khảo thí thông minh, Dashboard và AI Skill',
      takeaway: 'Ứng dụng công nghệ tập trung vào hai trọng tâm: nâng cao chất lượng bài dạy và trực quan hóa dữ liệu quản trị.',
      bullets: [
        'Nắm vững cấu trúc 4 giai đoạn của khung bài dạy 4C (Context – Challenge – Concept – Conclusion)',
        'Hiểu rõ phương pháp Khảo thí thông minh, Bảng điều khiển Dashboard và Đóng gói Kỹ năng AI (AI Skill)',
        'Sản phẩm đầu ra (P6): Bảng điều khiển Dashboard có mẫu số và 1 gói AI Skill đã kiểm thử an toàn',
      ],
      note: 'Buổi 6 kết nối chặt chẽ giữa đổi mới phương pháp dạy học của giáo viên và quản trị dữ liệu của Ban Giám hiệu.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 1',
      title: 'Khung bài dạy 4C và Khảo thí thông minh',
      takeaway: 'Tổ chức để học sinh tiếp cận tình huống thực tế và tự khám phá kiến thức trước khi giáo viên hệ thống hóa.',
      visual: 'model-4c',
      pedagogy: {
        concept: 'Khung bài dạy 4C gồm 4 bước: Context (Bối cảnh thực tế) → Challenge (Thử thách nhận thức) → Concept (Hình thành kiến thức) → Conclusion (Kết luận và vận dụng). | Khảo thí thông minh sử dụng thống kê câu hỏi để xác định lỗ hổng kiến thức cần củng cố.',
        example: 'Môn Toán lớp 4 (Phân số bằng nhau): Nêu tình huống chia bánh (C1) → So sánh 1/2 và 2/4 (C2) → Học sinh tô màu mô hình trực quan để tự phát hiện (C3) → Hệ thống hóa quy tắc (C4). | Thống kê bài kiểm tra cho thấy 65% học sinh sai câu đổi đơn vị để giáo viên ôn tập trọng tâm tiết sau.',
        theory: 'AI hỗ trợ xây dựng nhanh bối cảnh thực tế và phiếu học tập phân hóa cho từng nhịp 4C. | Khảo thí hướng tới hỗ trợ học sinh tiến bộ; giáo viên luôn kiểm duyệt đề thi và chịu trách nhiệm đánh giá chính thức.',
      },
      bullets: [],
      note: 'Lưu ý phân biệt khung bài dạy 4C trong khóa học với 4 kỹ năng thế kỷ 21.',
    },
    {
      kicker: 'BUỔI 6 · KHÁI NIỆM 2',
      title: 'Kỹ năng AI đóng gói (AI Skill) và Bảng điều khiển Dashboard',
      takeaway: 'AI Skill chuẩn hóa quy trình sử dụng AI cho cả tổ chuyên môn; Dashboard tổng hợp các chỉ số cốt lõi trên một màn hình.',
      visual: 'ai-skill-box',
      pedagogy: {
        concept: 'AI Skill (như Gem trên Gemini) đóng gói sẵn 4 thành phần: (1) Bối cảnh kích hoạt · (2) Quy trình thực hiện (SOP) · (3) Tài liệu mẫu chuẩn · (4) Rào chắn an toàn. | Dashboard chuyển hóa bảng dữ liệu dài thành hệ thống biểu đồ và chỉ số có mẫu số trực quan.',
        example: 'Tổ Tiểu học đóng gói AI Skill "Gợi ý nhận xét Học bạ theo Thông tư 27": giáo viên nhập mức đạt ẩn danh để nhận gợi ý chuẩn mực. | Dashboard quản trị hiển thị lớp 8B có 5 học sinh nghỉ liên tiếp giúp lãnh đạo kịp thời phối hợp xử lý.',
        theory: 'Đóng gói AI Skill giúp mọi giáo viên dễ dàng sử dụng theo chuẩn chất lượng chung mà không cần soạn lại câu lệnh dài. | Trước khi phổ biến rộng rãi, cần kiểm thử các tình huống ngoại lệ để bảo đảm không sai lệch thông tin hay lộ dữ liệu.',
      },
      bullets: [],
      note: 'Học viên thực hành dựng Dashboard tại Lab L11 và thiết kế AI Skill tại Lab L12.',
    },
    {
      kicker: 'BUỔI 6 · THỰC HÀNH P6',
      title: 'Thực hành hoàn thiện Sản phẩm P6 (Lab L09 – L12)',
      takeaway: 'Thực hành đồng bộ khung bài dạy 4C, ma trận đề, Dashboard quản trị và đóng gói AI Skill.',
      bullets: [
        'Lab L09 và L10: Xây dựng khung bài dạy theo mô hình 4C và phân tích kết quả khảo thí định lượng.',
        'Lab L11 và L12: Thiết lập Dashboard có mẫu số minh bạch và đóng gói 1 AI Skill đủ 4 thành phần kèm rào chắn.',
        'Ba nguyên tắc ghi nhớ: 4C lấy người học làm trung tâm · Dashboard đơn giản, có mẫu số · AI Skill chuẩn hóa cho cả tổ chuyên môn.',
      ],
      note: 'Hướng dẫn học viên lưu kết quả Lab L11, L12 vào Hồ sơ sản phẩm P6.',
    },
  ],

  // =========================================================================
  // BUỔI 7 (NGÀY 4 - SÁNG)
  // =========================================================================
  b7: [
    {
      kicker: 'NGÀY 4 · BUỔI 7 · MỞ ĐẦU',
      title: 'Trường học thông minh, Liêm chính học thuật và Dự giờ số',
      takeaway: 'Trường học thông minh được định hình bởi phương thức tổ chức dạy học và quản trị đồng bộ, không chỉ ở thiết bị.',
      bullets: [
        'Nắm vững 4 trụ cột đồng bộ của Lớp học thông minh và vai trò của hệ thống quản lý học tập (LMS)',
        'Xây dựng quy định Liêm chính học thuật theo Quy tắc Đèn giao thông (Đỏ – Vàng – Xanh)',
        'Áp dụng Phiếu dự giờ ứng dụng CNTT và AI (thang 20 điểm) lấy hiệu quả học tập của học sinh làm tiêu chí trung tâm',
      ],
      note: 'Buổi 7 định hướng chiến lược đầu tư bền vững và đổi mới công tác dự giờ, đánh giá chuyên môn.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 1',
      title: 'Bốn trụ cột đồng bộ của Lớp học thông minh và Hệ thống LMS',
      takeaway: 'Cần phát triển đồng bộ năng lực con người, học liệu số và nền tảng quản lý cùng với hạ tầng thiết bị.',
      visual: 'smart-4pillars',
      pedagogy: {
        concept: 'Lớp học thông minh dựa trên 4 trụ cột: (1) Hạ tầng mạng và thiết bị ổn định · (2) Nền tảng LMS (giao bài, thu bài và phản hồi trực tuyến) · (3) Kho học liệu số dùng chung · (4) Phương pháp sư phạm số của giáo viên.',
        example: 'Đầu tư thiết bị hiện đại nhưng thiếu hạ tầng mạng và tập huấn sẽ không được khai thác hiệu quả. | Ngược lại, tận dụng thiết bị sẵn có kết hợp kho mô phỏng PhET/GeoGebra và LMS thu bài tập trung sẽ nâng cao rõ rệt chất lượng tiết học.',
        theory: 'Phòng tránh 4 sai lầm phổ biến: Đầu tư thiết bị trước khi bồi dưỡng đội ngũ · Triển khai phong trào thiếu trọng tâm · Phụ thuộc một nhà cung cấp · Thiếu kinh phí bảo trì. | Cấp Mầm non không triển khai LMS cho trẻ thao tác, tập trung vào kho học liệu giáo viên.',
      },
      bullets: [],
      note: 'Hướng dẫn học viên tự rà soát mức độ đồng bộ của 4 trụ cột tại trường mình.',
    },
    {
      kicker: 'BUỔI 7 · KHÁI NIỆM 2',
      title: 'Liêm chính học thuật (Quy tắc Đèn giao thông) và Dự giờ số 20 điểm',
      takeaway: 'Quy định minh bạch phạm vi học sinh được sử dụng AI; dự giờ tập trung đánh giá hiệu quả tiếp thu của học sinh.',
      visual: 'traffic-light',
      pedagogy: {
        concept: 'Liêm chính học thuật yêu cầu sự trung thực, không sao chép nội dung do AI tạo ra làm bài của mình. | Quy tắc Đèn giao thông phân 3 mức: Đèn Đỏ (Không sử dụng AI) · Đèn Vàng (Sử dụng có giới hạn và ghi chú rõ) · Đèn Xanh (Khuyến khích hỗ trợ tự học).',
        example: 'Bài kiểm tra trên lớp áp dụng Đèn Đỏ; dự án học tập ghi rõ phần tham khảo AI áp dụng Đèn Vàng; luyện ngoại ngữ tại nhà áp dụng Đèn Xanh. | Phiếu dự giờ số (20 điểm): Sư phạm 6đ · Học sinh chủ động 6đ · CNTT an toàn, đúng lúc 5đ · Hiệu quả thực chất 3đ.',
        theory: 'Hướng dẫn rõ ràng giúp học sinh rèn tư duy phản biện và sử dụng công nghệ có trách nhiệm. | Đánh giá giờ dạy dựa trên mức độ hiểu bài của học sinh, không đánh giá theo số lượng hiệu ứng trình chiếu cầu kỳ.',
      },
      bullets: [],
      note: 'Học viên thực hành chẩn đoán 4 trụ cột và chấm thử phiếu dự giờ trên Lab L13.',
    },
    {
      kicker: 'BUỔI 7 · THỰC HÀNH',
      title: 'Thực hành chẩn đoán 4 trụ cột và Phiếu dự giờ số (Lab L13)',
      takeaway: 'Kết quả chẩn đoán tại Buổi 7 là dữ liệu nền trực tiếp cho Đề án Chuyển đổi số ở Buổi 8.',
      bullets: [
        'Lab L13: Đánh giá thực trạng 4 trụ cột Trường học thông minh và lựa chọn lộ trình phù hợp từng cấp học.',
        'Thực hành 5 mức độ AI Buổi 7: Soạn thảo Quy tắc Đèn giao thông sử dụng AI và Phiếu dự giờ số thang 20 điểm.',
        'Ba nguyên tắc ghi nhớ: Bốn trụ cột triển khai đồng bộ · Quy định liêm chính học thuật minh bạch · Dự giờ lấy hiệu quả người học làm trọng tâm.',
      ],
      note: 'Kết quả Lab L13 được tích hợp trực tiếp vào Sản phẩm P7 trong buổi chiều.',
    },
  ],

  // =========================================================================
  // BUỔI 8 (NGÀY 4 - CHIỀU)
  // =========================================================================
  b8: [
    {
      kicker: 'NGÀY 4 · BUỔI 8 · MỞ ĐẦU',
      title: 'Workshop xây dựng Đề án CĐS & AI (2026–2030) và Bế giảng',
      takeaway: 'Tổng hợp toàn bộ sản phẩm P1–P6 thành bản Đề án cấp trường khả thi, sẵn sàng triển khai tại đơn vị.',
      bullets: [
        'Xây dựng hệ thống mục tiêu theo tiêu chuẩn SMART định lượng rõ ràng và có thời hạn cụ thể',
        'Ưu tiên giải pháp tận dụng hạ tầng và công cụ sẵn có trước khi đề xuất đầu tư mở rộng',
        'Hoàn thiện Đề án P7 và rà soát đầy đủ 7 nhóm sản phẩm Portfolio (40% quá trình + 60% Đề án)',
      ],
      note: 'Dành phần lớn thời lượng Buổi 8 cho hoạt động hoàn thiện Đề án và chia sẻ giữa đại diện 4 cấp học.',
    },
    {
      kicker: 'BUỔI 8 · KHÁI NIỆM 1',
      title: 'Tiêu chuẩn Mục tiêu SMART và Cấu trúc 6 phần Đề án cấp trường',
      takeaway: 'Chuyển từ diễn đạt chung chung sang mục tiêu có chỉ tiêu định lượng, nguồn lực và mốc thời gian kiểm chứng.',
      visual: 'smart-5',
      pedagogy: {
        concept: 'SMART gồm 5 tiêu chí: S (Cụ thể đầu việc) · M (Đo lường bằng số liệu) · A (Khả thi với nguồn lực đơn vị) · R (Gắn mục tiêu giảm tải thực tế) · T (Có thời hạn hoàn thành). | Đề án chuẩn 6 phần tích hợp trực tiếp các sản phẩm P1–P6.',
        example: 'Diễn đạt chưa đạt: "Đẩy mạnh ứng dụng công nghệ thông tin trong quản lý nhà trường". | Diễn đạt chuẩn SMART: "Đến tháng 5/2027 (T), 5/5 tổ chuyên môn (M) nộp báo cáo tuần trên một biểu mẫu thống nhất (S), giảm thời gian tổng hợp từ 120 phút xuống dưới 20 phút (R), bằng tài khoản sẵn có (A)."',
        theory: 'Mục tiêu SMART tạo cơ sở rõ ràng để phân công RACI, giám sát tiến độ định kỳ và đánh giá kết quả minh bạch. | Giai đoạn 6 tháng đầu cần ưu tiên các giải pháp chi phí thấp, dễ tạo hiệu quả rõ rệt.',
      },
      bullets: [],
      note: 'Mời 2 học viên trình bày thử một mục tiêu của đơn vị và cùng lớp chuẩn hóa theo tiêu chí SMART.',
    },
    {
      kicker: 'BUỔI 8 · HỒ SƠ SẢN PHẨM',
      title: 'Danh mục 7 Sản phẩm đầu ra (P1–P7) và Cơ cấu đánh giá',
      takeaway: 'Điểm khóa học gồm 40% đánh giá quá trình (P1–P6) và 60% Đề án cuối khóa (P7), đánh giá trên sản phẩm thực tế.',
      bullets: [],
      table: {
        headers: ['Mã', 'Sản phẩm đầu ra', 'Buổi học'],
        rows: [
          ['P1', 'Phiếu tự đánh giá chuyển đổi số có minh chứng và Quy hoạch kênh phụ huynh', 'Buổi 1'],
          ['P2', 'Ma trận RACI (đúng 1 chữ A), Quy tắc Văn hóa số và Thắng lợi ngắn hạn 30 ngày', 'Buổi 2'],
          ['P3', 'Bảng Kanban tuần, mẫu báo cáo một lần, SOP 1 trang và KPI trước/sau', 'Buổi 3'],
          ['P4', 'Tệp dữ liệu chuẩn hóa, ma trận phân quyền và kế hoạch sao lưu 3-2-1', 'Buổi 4'],
          ['P5', 'Bộ 10 câu lệnh R-C-T-I-F an toàn và Sổ tay pháp quy có trích dẫn nguồn', 'Buổi 5'],
          ['P6', 'Bảng điều khiển Dashboard có mẫu số và 1 gói AI Skill đã kiểm thử', 'Buổi 6'],
          ['P7', 'Đề án Chuyển đổi số và AI cấp trường giai đoạn 2026–2030 (gồm Phiếu dự giờ Buổi 7)', 'Buổi 7–8'],
        ],
      },
      note: 'Hướng dẫn học viên đối chiếu đầy đủ 7 sản phẩm trên trang Hồ sơ sản phẩm (/portfolio).',
    },
    {
      kicker: 'BUỔI 8 · BẾ GIẢNG',
      title: 'Cam kết hành động triển khai ngay tại đơn vị',
      takeaway: 'Chuyển đổi số bền vững bắt đầu từ những cải tiến cụ thể, thiết thực ngay trong tuần làm việc kế tiếp.',
      bullets: [
        'Mỗi học viên xác định một việc cụ thể triển khai ngay tuần tới: Kích hoạt 2FA cho tài khoản nhà trường · Loại bỏ một biểu mẫu nhập trùng · Thống nhất Bộ Quy tắc Văn hóa số.',
        'Đại diện 4 cấp học (Mầm non, Tiểu học, THCS, THPT) chia sẻ ngắn trong 2 phút để trao đổi kinh nghiệm.',
        'Chúc mừng các học viên hoàn thành chương trình bồi dưỡng 4 ngày tại Học viện Quản lý giáo dục (NAEM).',
      ],
      note: 'Tổng kết khóa học, ghi nhận sự tham gia tích cực của các học viên và chụp ảnh lưu niệm.',
    },
  ],
};

/** Bộ slide hiện hành: xây dựng lại theo kịch bản giảng dạy 4 ngày (Ngày 1–2 và Ngày 3–4). */
export const PEDAGOGICAL_SLIDES: Record<string, TrainerSlide[]> = { ...LEGACY_SLIDES, ...DECKS_DAY12, ...DECKS_DAY34 };
