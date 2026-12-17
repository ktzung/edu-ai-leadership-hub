import { PEDAGOGICAL_SLIDES } from './pedagogicalSlides';

export interface SurveyQuestion {
  id: string;
  label: string;
  options: string[];
}

export interface TemplateParam {
  key: string;
  label: string;
  defaultVal: string;
}

export interface AiLevelExercise {
  level: 1 | 2 | 3 | 4 | 5;
  name: string;
  badge: string;
  context: string;
  steps: string[];
  params: TemplateParam[];
  templateTitle: string;
  templateBody: string;
  verify: string;
}

export interface TrainerSlide {
  kicker: string;
  title: string;
  takeaway: string;
  visual?: string;
  pedagogy?: {
    concept: string;
    example: string;
    theory: string;
  };
  bullets: string[];
  table?: { headers: string[]; rows: string[][] };
  levels?: { MN: string; TH: string; THCS: string; THPT: string };
  note: string;
}

export interface SessionKitData {
  surveyTitle: string;
  surveyQuestions: SurveyQuestion[];
  aiExercises: AiLevelExercise[];
  trainerSlides: TrainerSlide[];
}

export const LEVEL_META: Record<1 | 2 | 3 | 4 | 5, { name: string; badge: string }> = {
  1: { name: 'Mức 1 · Hỏi – đáp gợi ý', badge: 'AI Tạo sinh cơ bản' },
  2: { name: 'Mức 2 · Trợ lý soạn thảo tại chỗ', badge: 'Soạn thảo & Biên tập' },
  3: { name: 'Mức 3 · Tự động hóa quy trình', badge: 'Biểu mẫu & Bảng tính' },
  4: { name: 'Mức 4 · Trợ lý tự lập kế hoạch', badge: 'Gói Kỹ năng AI (AI Skill)' },
  5: { name: 'Mức 5 · Phối hợp nhiều tác tử AI', badge: 'Đa tác tử có kiểm duyệt' },
};

function ex(
  level: 1 | 2 | 3 | 4 | 5,
  context: string,
  steps: string[],
  params: TemplateParam[],
  templateTitle: string,
  templateBody: string,
  verify: string,
): AiLevelExercise {
  return { level, ...LEVEL_META[level], context, steps, params, templateTitle, templateBody, verify };
}

const P_TRUONG = (def = 'Trường THCS Minh Họa'): TemplateParam => ({ key: 'truong', label: 'Tên trường', defaultVal: def });
const P_CAP = (def = 'THCS'): TemplateParam => ({ key: 'cap', label: 'Cấp học', defaultVal: def });
const P_QUYMO = (def = '24 lớp, 960 học sinh, 52 giáo viên'): TemplateParam => ({ key: 'quymo', label: 'Quy mô', defaultVal: def });

export const SESSION_KITS: Record<string, SessionKitData> = {
  b1: {
    surveyTitle: 'Khảo sát nhanh đầu Buổi 1: Hiện trạng chuyển đổi số tại đơn vị',
    surveyQuestions: [
      { id: 'q1', label: '1. Trường bạn hiện tự đánh giá ở mức độ nào (theo QĐ 4725 hoặc QĐ 3276)?', options: ['Mức 1 – Mới bắt đầu', 'Mức 2 – Đáp ứng cơ bản', 'Mức 3 – Đáp ứng tốt', 'Chưa từng tự đánh giá'] },
      { id: 'q2', label: '2. Công việc nào đang mất nhiều thời gian xử lý giấy tờ nhất?', options: ['Sổ điểm, học bạ', 'Kế hoạch bài dạy của giáo viên', 'Báo cáo thống kê định kỳ', 'Liên lạc, thu phí với phụ huynh'] },
      { id: 'q3', label: '3. Kênh kết nối chính thức với phụ huynh hiện nay là gì?', options: ['Cổng thông tin điện tử + Zalo OA', 'Nhóm Zalo từng lớp', 'Ứng dụng liên lạc chuyên dụng', 'Chủ yếu qua giấy mời, sổ liên lạc'] },
    ],
    aiExercises: [
      ex(1, 'Hiệu trưởng cần giải thích nhanh điểm mới của Thông tư 15/2026/TT-BGDĐT (Điều 21 về hồ sơ điện tử) cho giáo viên trong cuộc họp hội đồng.',
        [
          'Bước 1: Mở trình duyệt, truy cập gemini.google.com hoặc chatgpt.com.',
          'Bước 2: Tùy chỉnh các tham số bên dưới (Tên trường, Cấp học) rồi nhấn "Sao chép mẫu câu lệnh".',
          'Bước 3: Dán câu lệnh vào AI kèm đoạn trích Điều 21 Thông tư 15/2026.',
          'Bước 4: Đọc 3 ý tóm tắt, điều chỉnh ngôn ngữ cho gần gũi với giáo viên trước khi trình bày.',
        ],
        [P_TRUONG(), P_CAP()],
        'Mẫu câu lệnh Mức 1 – Tóm tắt quy định cho họp hội đồng',
        `Vai trò: Bạn là chuyên gia quản lý giáo dục cấp {{cap}}.\nNhiệm vụ: Giải thích ngắn gọn Điều 21 khoản 4 Thông tư 15/2026/TT-BGDĐT về hồ sơ điện tử cho giáo viên tại {{truong}}.\nYêu cầu: Chia thành 3 ý rõ ràng (1. Quy định mới là gì? 2. Giáo viên được giảm loại sổ giấy nào? 3. Cần lưu ý gì khi ký số?). Ngôn ngữ trang trọng, dễ hiểu, tối đa 250 từ.`,
        'Đối chiếu lại từng ý tóm tắt với bản PDF gốc của Thông tư 15/2026/TT-BGDĐT.'
      ),
      ex(2, 'Phó Hiệu trưởng soạn thông báo "Quy ước giao tiếp số với phụ huynh" để gửi giáo viên chủ nhiệm áp dụng thống nhất.',
        [
          'Bước 1: Mở Google Docs hoặc Microsoft Word.',
          'Bước 2: Điền tham số Tên trường, Khung giờ tiếp nhận tin nhắn vào mẫu bên dưới.',
          'Bước 3: Dán mẫu vào trợ lý AI soạn thảo để sinh dự thảo thông báo hoàn chỉnh.',
          'Bước 4: Rà soát văn phong sư phạm, chuyển văn thư phát hành qua eOffice.',
        ],
        [P_TRUONG(), { key: 'giokhoa', label: 'Giờ khóa bình luận', defaultVal: '21:00 – 06:30' }],
        'Khung soạn thảo Mức 2 – Quy ước nhóm Zalo lớp học',
        `Soạn thông báo nội bộ của {{truong}} về Quy ước giao tiếp trên nhóm lớp với phụ huynh:\n- Thời gian trao đổi: Trong giờ hành chính (khóa bình luận từ {{giokhoa}}, trừ trường hợp khẩn cấp).\n- Bảo mật & Nhân văn: Tuyệt đối không đăng bảng điểm công khai, không nêu tên phê bình học sinh trên nhóm chung.\n- Kênh phản hồi riêng: Mọi vấn đề cá nhân của học sinh phải nhắn riêng hoặc trao đổi trực tiếp.\nĐịnh dạng: Văn bản hành chính ngắn gọn, có 4 gạch đầu dòng dễ nhớ.`,
        'Kiểm tra phù hợp với Điều 24 Luật 91/2025 về bảo vệ thông tin riêng tư của trẻ em.'
      ),
      ex(3, 'Nhà trường tổ chức khảo sát mức độ hài lòng của phụ huynh về kênh liên lạc số và tự động tổng hợp kết quả.',
        [
          'Bước 1: Mở forms.google.com, tạo biểu mẫu mới theo cấu trúc 4 câu hỏi mẫu bên dưới.',
          'Bước 2: Cài đặt câu hỏi "Khối lớp" ở dạng Danh sách thả xuống (Dropdown) để tránh nhập sai.',
          'Bước 3: Vào tab "Câu trả lời" -> Nhấn biểu tượng Google Sheets xanh để tạo bảng tổng hợp.',
          'Bước 4: Dán công thức bên dưới vào ô thống kê của Sheets để tự động tính điểm trung bình theo từng khối.',
        ],
        [P_TRUONG(), { key: 'khoi', label: 'Tên khối cần lọc', defaultVal: 'Khối 6' }],
        'Khung biểu mẫu Google Forms & Công thức Sheets Mức 3',
        `[CẤU TRÚC GOOGLE FORMS – {{truong}}]\n1. Phụ huynh học sinh khối (Dropdown): Khối 6 / Khối 7 / Khối 8 / Khối 9\n2. Kênh nhận thông báo nhanh nhất (Trắc nghiệm): Zalo OA / Ứng dụng liên lạc / Cổng TTĐT\n3. Mức độ hài lòng (Thang 1–5): Rất không hài lòng (1) -> Rất hài lòng (5)\n4. Góp ý cải thiện (Đoạn ngắn - Không yêu cầu ghi Họ tên/SĐT để ẩn danh)\n\n[CÔNG THỨC GOOGLE SHEETS TỰ ĐỘNG TÍNH ĐIỂM TB]\n=AVERAGEIF(B2:B500, "{{khoi}}", D2:D500)`,
        'Kiểm tra biểu mẫu không thu thập họ tên thật, số CCCD hoặc số điện thoại cá nhân.'
      ),
      ex(4, 'Ban Giám hiệu đóng gói 01 Trợ lý AI (AI Skill) chuyên giải đáp tuyển sinh và quy chế liên lạc phụ huynh theo nguồn khóa cứng.',
        [
          'Bước 1: Mở gemini.google.com -> Chọn "Khám phá Gem" -> "Tạo Gem mới" (hoặc notebooklm.google.com).',
          'Bước 2: Tải lên 2 tệp PDF: Kế hoạch tuyển sinh của trường và Quy chế phát ngôn.',
          'Bước 3: Tùy chỉnh tham số và dán toàn bộ Khung 4 thành phần bên dưới vào ô "Hướng dẫn" (Instructions).',
          'Bước 4: Kiểm thử bằng 5 câu hỏi thực tế (gồm 1 câu ngoài phạm vi) trước khi chia sẻ.',
        ],
        [P_TRUONG(), P_CAP(), { key: 'sdt', label: 'SĐT văn phòng trường', defaultVal: '024.3xxx.xxxx' }],
        'Khung AI Skill 4 thành phần (Mức 4) – Tư vấn phụ huynh',
        `# 1. TRIGGER (Phạm vi kích hoạt)\nTrợ lý giải đáp thủ tục nhập học, lịch công tác và quy chế liên lạc phụ huynh của {{truong}} (cấp {{cap}}).\n\n# 2. SOP (Quy trình trả lời 3 bước)\n- Bước 1: Xác định câu hỏi thuộc nhóm Tuyển sinh, Lịch học hay Quy chế liên lạc.\n- Bước 2: Tra cứu thông tin chính xác trong các tệp tài liệu đã đính kèm.\n- Bước 3: Trả lời ngắn gọn bằng gạch đầu dòng kèm danh mục giấy tờ cần chuẩn bị.\n\n# 3. KNOWLEDGE (Tài nguyên)\nChỉ sử dụng Kế hoạch tuyển sinh và Quy chế phát ngôn của {{truong}} đã tải lên.\n\n# 4. GUARDRAILS (Rào cản an toàn)\n- KHÔNG tự suy diễn mức thu, chỉ tiêu hoặc ngày thi nếu tài liệu không ghi.\n- Nếu câu hỏi nằm ngoài tài liệu, trả lời: "Nội dung này chưa có trong quy định đã công bố, kính mời phụ huynh liên hệ văn phòng nhà trường qua số {{sdt}}."`,
        'Thử hỏi 1 câu ngoài tài liệu (VD: học phí xe đưa đón) để kiểm tra AI có từ chối đúng mẫu không.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI (Multi-Agent) chuẩn bị hồ sơ xử lý khủng hoảng truyền thông trong 60 phút vàng.',
        [
          'Bước 1: Nhập thông tin sự cố (đã ẩn danh tên học sinh/giáo viên) vào tham số bên dưới.',
          'Bước 2: Chạy Lệnh cho Tác tử 1 để tóm tắt sự việc khách quan và phân loại Cấp độ 1–2–3.',
          'Bước 3: Chuyển kết quả sang Tác tử 2 để đối chiếu Quy chế phát ngôn và soạn dự thảo thông cáo.',
          'Bước 4: Chuyển sang Tác tử 3 để biên tập bản tin ngắn gọn đăng Cổng TTĐT trường.',
        ],
        [P_TRUONG(), { key: 'suco', label: 'Mô tả ngắn sự cố (ẩn danh)', defaultVal: 'Video hiểu lầm về suất ăn bán trú lan truyền trên nhóm địa phương' }],
        'Quy trình phối hợp 3 Tác tử AI (Mức 5) – Ứng phó truyền thông',
        `[TÁC TỬ 1 – PHÂN TÍCH & PHÂN LOẠI]\nĐọc biên bản nội bộ về sự việc: "{{suco}}" tại {{truong}}. Hãy: (1) Tóm tắt 3 mốc thời gian chính; (2) Xếp loại mức độ khủng hoảng (Cấp 1: Nhóm PH / Cấp 2: Cộng đồng địa phương / Cấp 3: Báo chí & Pháp luật); (3) Liệt kê minh chứng cần trích xuất ngay (camera, sổ kiểm thực).\n\n[TÁC TỬ 2 – SOẠN THÔNG CÁO CHÍNH THỐNG]\nDựa trên kết quả của Tác tử 1, soạn dự thảo thông cáo báo chí/phát ngôn chính thức của Hiệu trưởng {{truong}}: cầu thị, minh bạch hướng khắc phục, không đôi co, dưới 250 từ.\n\n[TÁC TỬ 3 – BIÊN TẬP ĐĂNG CỔNG TTĐT]\nChuyển thông cáo của Tác tử 2 thành tin ngắn chuẩn thể thức đăng Cổng TTĐT (.edu.vn) kèm 3 câu hỏi đáp ngắn cho phụ huynh.`,
        'Hiệu trưởng trực tiếp kiểm tra lại camera, hồ sơ gốc và báo cáo Sở GD&ĐT / UBND cấp xã trước khi phát ngôn.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 1 · Slide 1 / 7',
        title: 'Mục tiêu Buổi 1 & Bức tranh thực tế (OECD PISA 2025 / TALIS 2024)',
        takeaway: '96% học sinh và 64% giáo viên Việt Nam đã dùng AI; 71% hiệu trưởng cần học cách quản trị bằng dữ liệu.',
        bullets: [
          'Khảo sát nhanh đầu khóa: Mức độ CĐS hiện tại của đơn vị (Mức 1, 2, 3) và loại hồ sơ giấy tốn thời gian nhất.',
          'Không còn câu hỏi "có cho dùng AI không", mà là "quản trị và kiểm chứng thế nào".',
        ],
        table: {
          headers: ['Chỉ số khảo sát quốc tế', 'Việt Nam', 'Trung bình OECD', 'Hàm ý quản trị'],
          rows: [
            ['Học sinh đã dùng AI cho việc học (PISA 2025)', '96%', '86%', 'Cần hướng dẫn kỹ năng kiểm chứng & liêm chính'],
            ['Giáo viên đã dùng AI (TALIS 2024)', '64%', '36%', 'Cần quy trình kiểm duyệt chung toàn trường'],
            ['Hiệu trưởng cần học dùng dữ liệu (TALIS 2024)', '71%', '25%', 'Ưu tiên bồi dưỡng quản trị dựa trên dữ liệu'],
          ],
        },
        note: 'Mời 2 cán bộ quản lý chia sẻ nhanh thực trạng sổ sách giấy tại trường mình trong 5 phút.',
      },
      {
        kicker: 'Buổi 1 · Slide 2 / 7',
        title: 'Phân biệt 03 giai đoạn chuyển dịch quản trị nhà trường',
        takeaway: 'Nhiều trường dừng ở Giai đoạn 1–2 và rơi vào tình trạng làm song song cả sổ giấy lẫn phần mềm.',
        bullets: [
          'Chuyển đổi số thực chất đòi hỏi tái cấu trúc quy trình để cắt giảm việc trùng lặp.',
          'Căn cứ pháp lý: Điều 21 khoản 4 Thông tư 15/2026/TT-BGDĐT quy định hồ sơ điện tử là chủ yếu.',
        ],
        table: {
          headers: ['Giai đoạn', 'Bản chất', 'Ví dụ tại trường', 'Tác động quản trị'],
          rows: [
            ['1. Số hóa thông tin', 'Chuyển giấy sang file số', 'Scan PDF, gõ danh sách Excel', 'Giảm tủ hồ sơ nhưng cách làm không đổi'],
            ['2. Số hóa quy trình', 'Đưa nghiệp vụ lên phần mềm', 'eOffice, nhập điểm SMAS/VnEdu', 'Nhanh hơn nhưng dễ bị làm song song giấy'],
            ['3. Chuyển đổi số', 'Tái cấu trúc dựa trên dữ liệu & AI', 'Bỏ sổ giấy trùng lặp, điều hành Dashboard', 'Giảm tải thực chất cho giáo viên'],
          ],
        },
        note: 'Nhấn mạnh ranh giới giữa quét PDF và chuyển đổi số toàn diện.',
      },
      {
        kicker: 'Buổi 1 · Slide 3 / 7',
        title: 'Hệ thống hành lang pháp lý nền tảng (Cập nhật 2026)',
        takeaway: 'Hiệu trưởng cần nắm chắc 05 nhóm văn bản 2025–2026 để chỉ đạo đúng luật và tự tin bỏ sổ giấy.',
        bullets: [
          'Nghị quyết 57-NQ/TW (22/12/2024): Dữ liệu là tư liệu sản xuất mới, phổ cập kỹ năng số và AI.',
          'Thông tư 15/2026/TT-BGDĐT (HL 10/5/2026): Điều lệ trường phổ thông mới (Đ17 AI, Đ21 hồ sơ điện tử, Đ38 điện thoại).',
          'Thông tư 18/2026 (GV/CBQL: 6 miền, 20 năng lực) & Thông tư 02/2025 (HS: 6 miền, 24 năng lực); QĐ 2422 (12 tiết AI/năm).',
          'Thông tư 70/2026 (Học bạ số) & Thông tư 89/2026 (Kiểm tra trên máy tính, đề chung lớp 9, 12).',
          'Luật 91/2025 & NĐ 356/2025 (thay NĐ 13/2023 từ 01/01/2026); Luật An ninh mạng 116/2025; Luật AI 134/2025.',
        ],
        note: 'Lưu ý: Đọc đúng tên văn bản và mốc hiệu lực 2026.',
      },
      {
        kicker: 'Buổi 1 · Slide 4 / 7',
        title: 'Bộ chỉ số CĐS (QĐ 4725 / QĐ 3276) & Chính quyền địa phương 2 cấp',
        takeaway: 'Trong mô hình chính quyền 2 cấp, nhà trường liên thông dữ liệu trực tiếp với Sở GD&ĐT và UBND cấp xã.',
        bullets: [
          'Phổ thông (QĐ 4725): 2 nhóm tiêu chí (Dạy học & Quản trị) phân tầng Mức 1 – Mức 2 – Mức 3.',
          'Mầm non (QĐ 3276/2024 & TT 51/2020): bộ chỉ số 100 điểm, 3 mức; ưu tiên bán trú, y tế, tương tác PH, học liệu; không lạm dụng màn hình.',
          'Chính quyền 2 cấp: Tinh gọn tầng trung gian (không còn Phòng GD&ĐT); tăng tự chủ và trách nhiệm giải trình minh bạch dữ liệu.',
        ],
        note: 'Giải thích rõ trách nhiệm chuẩn hóa dữ liệu gốc của Hiệu trưởng khi quản lý nhiều điểm trường.',
      },
      {
        kicker: 'Buổi 1 · Slide 5 / 7',
        title: 'Khai thác Big Data (5V) & Quy hoạch hệ sinh thái kết nối Gia đình',
        takeaway: 'Tách bạch Cổng TTĐT (pháp lý), Fanpage (lan tỏa) và Zalo OA/Nhóm lớp (tương tác) để truyền thông chuẩn mực.',
        bullets: [
          '5V trong trường học: Khối lượng (hồ sơ nhiều năm) – Tốc độ (điểm danh hằng ngày) – Đa dạng (bảng điểm, ảnh, video) – Xác thực (chính xác pháp lý) – Giá trị (cảnh báo sớm HS sa sút).',
          'Quy tắc nhóm lớp: Khóa bình luận ngoài giờ hành chính; không đăng bảng điểm công khai hay phê bình cá nhân trước nhóm chung.',
        ],
        note: 'Liên hệ Điều 24 Luật 91/2025 về việc xin đồng ý của cha mẹ khi đăng ảnh trẻ.',
      },
      {
        kicker: 'Buổi 1 · Slide 6 / 7',
        title: 'Quy trình 05 bước xử lý khủng hoảng truyền thông học đường',
        takeaway: 'Thống nhất 01 đầu mối phát ngôn (Hiệu trưởng) và nguyên tắc 3 KHÔNG trong 60 phút vàng.',
        bullets: [
          'B1 (30–60 phút đầu): Tiếp nhận, báo ngay Hiệu trưởng kích hoạt tổ xử lý.',
          'B2: Phân loại mức độ (Cấp 1 Nhóm PH – Cấp 2 Địa phương – Cấp 3 Báo chí/Pháp luật).',
          'B3: Không tranh luận trên mạng; mời gặp trực tiếp cầu thị; báo cáo Sở GD&ĐT / UBND cấp xã.',
          'B4: Phát ngôn chính thống 1 đầu mối trên Cổng TTĐT trường.',
          'B5: Hỗ trợ tâm lý HS/GV và họp hội đồng rút kinh nghiệm phòng ngừa.',
        ],
        note: 'Nhấn mạnh 3 KHÔNG: Không im lặng kéo dài – Không xóa bình luận vội vàng – Không để nhiều người phát ngôn trái chiều.',
      },
      {
        kicker: 'Buổi 1 · Slide 7 / 7',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P1)',
        takeaway: 'Hoàn thiện Phiếu tự đánh giá CĐS (chỉ rõ 3 tiêu chí thấp nhất) và Quy ước kết nối phụ huynh.',
        bullets: [
          'Thực hành trực tiếp trên Lab L01 và hoàn thành 5 mức độ ứng dụng AI ở phần dưới trang.',
        ],
        levels: {
          MN: 'Chấm điểm theo bộ chỉ số QĐ 3276/2024; thiết kế kịch bản Zalo OA gửi thực đơn, sức khỏe & bảo vệ ảnh trẻ (Đ24 Luật 91).',
          TH: 'Chấm Checklist QĐ 4725, tìm 3 tiêu chí thấp (Học bạ số TT 70/2026); soạn mẫu thông báo tích cực giảm tin nhắn ngoài giờ.',
          THCS: 'Chấm Checklist QĐ 4725, lập danh mục minh chứng từ SIS; thiết kế luồng cảnh báo chuyên cần & ứng phó sự cố mạng.',
          THPT: 'Phân tích khoảng trống lên Mức 3 QĐ 4725; mô hình khai thác dữ liệu tư vấn hướng nghiệp 1-1 & truyền thông tuyển sinh.',
        },
        note: 'Giảng viên hỗ trợ từng nhóm theo 4 cấp học trong 45 phút.',
      },
    ],
  },

  b2: {
    surveyTitle: 'Khảo sát nhanh Buổi 2: Rào cản chuyển đổi số trong đội ngũ',
    surveyQuestions: [
      { id: 'q1', label: '1. Rào cản lớn nhất khi triển khai phần mềm mới tại trường bạn là gì?', options: ['Giáo viên lớn tuổi ngại thao tác', 'Phải làm song song cả sổ giấy và phần mềm', 'Hạ tầng mạng chưa ổn định', 'Chưa rõ người chịu trách nhiệm từng khâu'] },
      { id: 'q2', label: '2. Tỷ lệ giáo viên trong trường có thể tự sử dụng thành thạo phần mềm quản lý?', options: ['Dưới 30%', '30% – 60%', 'Trên 60%', 'Chưa khảo sát'] },
    ],
    aiExercises: [
      ex(1, 'Xây dựng Ma trận RACI tổng quát cho MỌI quy trình bất kỳ tại trường (Học bạ số, Coi thi, Tuyển sinh, Quản lý thiết bị, Bán trú...).',
        [
          'Bước 1: Nhập Tên quy trình bất kỳ mà trường bạn muốn phân vai rõ ràng (không bị bó hẹp ở bán trú).',
          'Bước 2: Nhập danh sách 5 chức danh tham gia và Cấp học của trường.',
          'Bước 3: Sao chép câu lệnh dán vào AI để tạo khung bảng RACI 5 bước chuẩn kèm kiểm tra quy tắc đúng 1 chữ A.',
        ],
        [
          P_CAP(),
          { key: 'quytrinh', label: 'Tên quy trình bất kỳ cần lập RACI', defaultVal: 'Tổ chức kiểm tra định kỳ & nhập điểm' },
          { key: 'vaitro', label: '5 vai trò tham gia', defaultVal: 'Hiệu trưởng, PHT, TTCM, Giáo viên, Văn thư' },
        ],
        'Khung tổng quát Mức 1 – Lập Ma trận RACI cho quy trình bất kỳ',
        `Tôi là cán bộ quản lý cấp {{cap}}. Hãy xây dựng Ma trận RACI chuẩn (5 bước theo trình tự: Chuẩn bị → Thực hiện → Rà soát → Phê duyệt → Lưu trữ/Công bố) cho quy trình: "{{quytrinh}}".\nCác cột vai trò gồm: {{vaitro}}.\nYêu cầu bắt buộc:\n1. Giải thích ngắn nghĩa R, A, C, I ở đầu bảng.\n2. Mỗi dòng đầu việc chỉ có DUY NHẤT 01 chữ A (người có thẩm quyền ký/quyết định cuối) và ít nhất 01 chữ R.\n3. Trình bày dạng bảng rõ ràng, dễ chỉnh sửa theo nhân sự thực tế của trường.`,
        'Đối chiếu từng chữ A với quy chế phân quyền thực tế của trường trước khi ban hành.'
      ),
      ex(2, 'Áp dụng ĐỘC LẬP mô hình ADKAR để hỗ trợ 1 giáo viên hoặc 1 nhóm nhỏ đang vướng mắc (không cần đi kèm Kotter).',
        [
          'Bước 1: Nhập Tên trường, Tình huống thay đổi cụ thể và Bậc ADKAR mà giáo viên đang vướng.',
          'Bước 2: Sao chép khung câu lệnh dán vào AI để tạo kịch bản đối thoại & kế hoạch hỗ trợ 7 ngày.',
          'Bước 3: Rà soát giọng điệu chân thành, tôn trọng, tập trung gỡ đúng bậc đang nghẽn.',
        ],
        [
          P_TRUONG(),
          { key: 'tinhhuong', label: 'Tình huống vướng mắc cụ thể', defaultVal: 'Giáo viên ngại dùng Sổ điểm điện tử vì sợ bấm nhầm' },
          { key: 'bac', label: 'Bậc ADKAR đang nghẽn', defaultVal: 'K (Kiến thức) và A (Khả năng thực hành)' },
        ],
        'Khung độc lập Mức 2 – Kịch bản hỗ trợ cá nhân theo ADKAR',
        `Tôi là lãnh đạo {{truong}}. Hãy soạn kế hoạch hỗ trợ ĐỘC LẬP theo mô hình ADKAR (dành cho cá nhân, không lồng ghép Kotter) cho tình huống: "{{tinhhuong}}".\nĐiểm nghẽn hiện tại: {{bac}}.\nYêu cầu:\n1. Nêu 3 câu hỏi lắng nghe mở đầu để xác nhận đúng bậc ADKAR đang vướng.\n2. Đề xuất đúng 2 hành động hỗ trợ cụ thể trong 7 ngày tới tập trung vào {{bac}} (kèm video 2 phút hoặc thử nghiệm trên bản nháp).\n3. Giọng điệu tôn trọng, đồng hành, không áp đặt mệnh lệnh hành chính.`,
        'Không gán nhãn năng lực theo độ tuổi; bảo đảm người được hỗ trợ thấy công việc thực sự nhẹ đi.'
      ),
      ex(3, 'Áp dụng ĐỘC LẬP mô hình 8 bước Kotter để lên lộ trình triển khai 1 chủ trương mới toàn trường (không bắt buộc kèm ADKAR).',
        [
          'Bước 1: Nhập Tên chủ trương/quy trình mới toàn trường và Thắng lợi nhanh muốn đạt trong 30 ngày đầu.',
          'Bước 2: Sao chép khung câu lệnh vào AI để lập bảng lộ trình 3 giai đoạn / 8 bước Kotter.',
          'Bước 3: Kiểm tra các mốc đo lường phải có con số cụ thể (không dùng khẩu hiệu chung chung).',
        ],
        [
          P_TRUONG(),
          { key: 'chutruong', label: 'Chủ trương / Quy trình triển khai toàn trường', defaultVal: 'Chuyển sang Học bạ số & bỏ hẳn bản in trùng' },
          { key: 'quickwin', label: 'Thắng lợi nhanh 30 ngày đầu', defaultVal: '1 tổ chuyên môn hoàn thành 100% nhập thử & giảm 30% thời gian tổng hợp' },
        ],
        'Khung độc lập Mức 3 – Lộ trình toàn trường theo 8 bước Kotter',
        `Hãy lập kế hoạch triển khai ĐỘC LẬP theo mô hình 8 bước Kotter (gom thành 3 giai đoạn: GĐ1 Tạo tâm thế · GĐ2 Gắn kết & Tạo đà · GĐ3 Nhân rộng & Duy trì) cho {{truong}} với chủ trương: "{{chutruong}}".\nThắng lợi nhanh 30 ngày đầu (Bước 6): {{quickwin}}.\nĐịnh dạng đầu ra: Bảng 4 cột (Giai đoạn & Bước Kotter | Việc cụ thể tại trường | Thước đo bằng con số | Người chịu trách nhiệm).`,
        'Kiểm tra xem thắng lợi nhanh 30 ngày có thực sự giảm tải cho giáo viên bằng nguồn lực hiện có không.'
      ),
      ex(4, 'Đóng gói Trợ lý AI (AI Skill) kiểm toán lỗi Ma trận RACI cho BẤT KỲ quy trình nào của trường.',
        [
          'Bước 1: Tạo Gem mới trên Gemini với khung 4 thành phần bên dưới.',
          'Bước 2: Dán bảng RACI dự thảo của bất kỳ quy trình nào (Học bạ số, Coi thi, Tuyển sinh, Bán trú...) vào cuộc trò chuyện.',
          'Bước 3: Xem báo cáo các dòng bị thiếu A, trùng A, thiếu R hoặc gán sai thẩm quyền để sửa ngay.',
        ],
        [P_TRUONG(), P_CAP()],
        'Khung AI Skill (Mức 4) – Kiểm toán Ma trận RACI đa quy trình',
        `# 1. TRIGGER\nKiểm tra tính hợp lệ của Ma trận phân công trách nhiệm (RACI) cho bất kỳ quy trình quản trị nào tại {{truong}} (cấp {{cap}}).\n\n# 2. SOP KIỂM TRA 3 BƯỚC\n- Bước 1: Đọc từng dòng đầu việc và các cột chức danh.\n- Bước 2: Kiểm tra 3 quy tắc vàng: (a) Mỗi dòng có DUY NHẤT 01 chữ A; (b) Mỗi dòng có ít nhất 01 chữ R; (c) Không có dòng nào toàn chữ I.\n- Bước 3: Xuất bảng tổng hợp lỗi (trống A, trùng A, thiếu R, sai thẩm quyền) và đề xuất phương án sửa cụ thể.\n\n# 4. GUARDRAILS\nKhông tự ý gán chữ A cho Văn thư hoặc Giáo viên đối với các quyết định thuộc thẩm quyền ký duyệt của Hiệu trưởng/PHT.`,
        'Ban Giám hiệu rà soát lại thực tế nhân sự trước khi ký ban hành Ma trận RACI.'
      ),
      ex(5, 'Soạn Bộ Quy tắc Văn hóa số ĐỘC LẬP theo khung tổng quát 5 thành phần đo được (áp dụng cho mọi kênh giao tiếp của trường).',
        [
          'Bước 1: Nhập Tên trường, Kênh giao tiếp chính và Khung giờ làm việc chuẩn của trường bạn.',
          'Bước 2: Sao chép khung câu lệnh vào AI để soạn 5–7 điều Quy tắc Văn hóa số đo được (không viết khẩu hiệu chung chung).',
          'Bước 3: Đưa ra hội đồng góp ý và thống nhất cam kết chung (không dùng làm công cụ xử phạt).',
        ],
        [
          P_TRUONG(),
          { key: 'kenh', label: 'Các kênh giao tiếp của trường', defaultVal: 'Nhóm Zalo Công vụ, Nhóm Tổ chuyên môn, Nhóm Phụ huynh, Google Drive chung' },
          { key: 'gio', label: 'Khung giờ nhắn tin công việc', defaultVal: '07:00 – 20:00 (Thứ 2 đến Thứ 6)' },
        ],
        'Khung tổng quát Mức 5 – Bộ Quy tắc Văn hóa số 5 thành phần đo được',
        `Hãy soạn Bộ Quy tắc Văn hóa số (6 điều ngắn gọn, tổng dưới 250 từ) cho {{truong}} trên các kênh: {{kenh}}, khung giờ làm việc: {{gio}}.\nMỗi điều BẮT BUỘC đủ 5 thành phần đo được:\n1. Tình huống / Kênh áp dụng\n2. Khung giờ áp dụng\n3. Hành vi cụ thể nên làm (tránh từ chung chung như "văn minh", "hạn chế")\n4. Ngoại lệ khẩn cấp xử lý thế nào\n5. Người chịu trách nhiệm nhắc/duy trì\nLưu ý: Thể hiện tinh thần thỏa thuận đồng thuận giúp giảm tải và tôn trọng giờ nghỉ, không mang giọng điệu kỷ luật xử phạt.`,
        'Lấy ý kiến góp ý của đại diện các tổ chuyên môn trước khi áp dụng thử 30 ngày.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 2 · Slide 1 / 6',
        title: '05 trụ cột quản trị giáo dục hiện đại trong bối cảnh CĐS',
        takeaway: 'Chuyển từ quản lý hành chính thủ công sang quản trị kiến tạo dựa trên dữ liệu và con người.',
        bullets: ['Bồi dưỡng theo tầng năng lực (TT 18/2026) thay cho tập huấn đại trà.', 'Thanh toán không tiền mặt, công khai tài chính; giám sát KPIs thời gian thực.'],
        table: {
          headers: ['Trụ cột', 'Quản trị truyền thống', 'Quản trị hiện đại (CĐS)'],
          rows: [
            ['1. Nhân sự', 'Tập huấn đồng loạt 1 lần', 'Phân tầng 3 nhóm, kèm cặp 1-1'],
            ['2. Tài chính', 'Thu tiền mặt, biên lai giấy', 'Không tiền mặt, hóa đơn điện tử'],
            ['3. Chất lượng', 'Thu hồ sơ giấy cuối kỳ', 'KPIs thời gian thực, AI phân tích phổ điểm'],
            ['4. Quản trị số', 'Song trùng sổ giấy & máy', 'Tinh gọn, Nhập 1 lần – Dùng nhiều nơi'],
            ['5. Thay đổi & ĐMST', 'Áp đặt mệnh lệnh hành chính', 'ADKAR, Kotter & thử nghiệm an toàn (Sandbox)'],
          ],
        },
        note: 'Hỏi học viên: Trường thầy cô đã chuyển dịch mạnh nhất ở trụ cột nào?',
      },
      {
        kicker: 'Buổi 2 · Slide 2 / 6',
        title: 'Nhận diện 04 nhóm rào cản tâm lý – tổ chức',
        takeaway: 'Muốn đội ngũ đồng thuận, Hiệu trưởng phải gỡ đúng rào cản gốc rễ thay vì chỉ ban hành công văn.',
        bullets: [
          '1. Nhận thức: Coi CĐS là việc của tổ Tin học, làm đối phó kiểm tra.',
          '2. Thói quen hành chính cũ: Quen sổ giấy, ám ảnh giai đoạn làm song song 2 việc.',
          '3. Chênh lệch tuổi tác & kỹ năng: Giáo viên lớn tuổi tự ti, sợ bấm nhầm hỏng dữ liệu.',
          '4. Hạ tầng & liên thông: Wi-Fi yếu giờ cao điểm, phần mềm rời rạc bắt nhập lại nhiều lần.',
        ],
        note: 'Nhấn mạnh rào cản số 2 (làm song song 2 việc) là nguyên nhân phản ứng mạnh nhất.',
      },
      {
        kicker: 'Buổi 2 · Slide 3 / 6',
        title: 'Mô hình ADKAR & 08 bước John Kotter dẫn dắt sự thay đổi',
        takeaway: 'Đừng bắt đầu bằng ép học kiến thức (K); hãy giải quyết ngay một việc vất vả nhất để tạo mong muốn (D).',
        bullets: [
          'ADKAR (Cá nhân): Awareness (Nhận thức) -> Desire (Mong muốn) -> Knowledge (Kiến thức) -> Ability (Khả năng) -> Reinforcement (Củng cố).',
          'Kotter 8 bước (Toàn trường): GĐ 1 Tạo tâm thế sẵn sàng (B1–3) -> GĐ 2 Gắn kết & Trao quyền, bỏ sổ giấy trùng (B4–6) -> GĐ 3 Thể chế hóa thành văn hóa (B7–8).',
        ],
        note: 'Tổ chức đóng vai nhanh 5 phút tình huống giáo viên 25 năm thâm niên phản đối bỏ sổ giấy.',
      },
      {
        kicker: 'Buổi 2 · Slide 4 / 6',
        title: 'Phân tầng nhân lực số (TT 18/2026) & Xây dựng văn hóa số',
        takeaway: 'Bồi dưỡng 15–20 phút/tuần tại tổ chuyên môn hiệu quả hơn gấp nhiều lần tập huấn tập trung cả ngày.',
        bullets: [
          '3 nhóm đội ngũ: Tiên phong (15–20%, Tổ nòng cốt) – Đa số tích cực (60–70%, dùng SOP) – Cần hỗ trợ (10–15%, kèm 1-1).',
          'Kho video Micro-learning 2–3 phút hướng dẫn từng thao tác nhỏ để giáo viên tự mở xem lại.',
          'Văn hóa số 3 tầng: Giá trị cốt lõi (Minh bạch, Chia sẻ, Kỷ luật, Nhân văn) -> Quy tắc ứng xử -> Biểu trưng số.',
        ],
        note: 'Nhắc cơ chế tính điểm thi đua cho giáo viên nòng cốt hỗ trợ đồng nghiệp.',
      },
      {
        kicker: 'Buổi 2 · Slide 5 / 6',
        title: 'Thiết lập Ma trận phân công trách nhiệm (RACI)',
        takeaway: 'Quy tắc vàng của Ma trận RACI: Mỗi dòng đầu việc chỉ được có DUY NHẤT 01 chữ A.',
        bullets: [
          'R (Responsible): Người trực tiếp thực hiện.',
          'A (Accountable): Người phê duyệt cuối và chịu trách nhiệm (chỉ 1 người/dòng).',
          'C (Consulted): Người được tham vấn chuyên môn.',
          'I (Informed): Người được thông báo kết quả.',
        ],
        note: 'Thực hành lập bảng RACI trên Lab L02 & L03.',
      },
      {
        kicker: 'Buổi 2 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P2)',
        takeaway: 'Hoàn thiện Ma trận RACI đặc thù cấp học và Dự thảo 05 quy tắc ứng xử văn hóa số.',
        bullets: ['Thực hành trực tiếp các bài tập 5 mức độ sử dụng AI ở phần dưới trang.'],
        levels: {
          MN: 'RACI quản trị khẩu phần ăn bán trú & thu phí không tiền mặt; đóng vai thuyết phục GVMN dùng sổ sức khỏe số.',
          TH: 'RACI triển khai Học bạ số (TT 70/2026 & TT 27); lịch sinh hoạt tổ 15 phút/tuần hỗ trợ nhập nhận xét.',
          THCS: 'RACI bỏ sổ điểm giấy & giáo án giấy (TT 15/2026); soạn 05 quy tắc ứng xử trên nhóm Zalo công vụ.',
          THPT: 'RACI quản trị số toàn diện (Tuyển sinh, Học bạ số liên thông ĐH); cơ chế khen thưởng Tổ CN số nòng cốt.',
        },
        note: 'Kiểm tra chéo bảng RACI của các nhóm và nhắc nộp P1, P2 lên LMS.',
      },
    ],
  },

  b3: {
    surveyTitle: 'Khảo sát nhanh Buổi 3: Công cụ điều hành và văn bản điện tử',
    surveyQuestions: [
      { id: 'q1', label: '1. Văn bản đi/đến tại trường bạn hiện xử lý chủ yếu qua đâu?', options: ['100% eOffice và ký số', 'Vừa eOffice vừa in giấy trình ký', 'Chủ yếu vẫn dùng văn bản giấy'] },
      { id: 'q2', label: '2. Nhà trường đã dùng chữ ký số từ xa (Remote Signing) trên điện thoại chưa?', options: ['Đã dùng cho BGH và giáo viên', 'Mới dùng cho Hiệu trưởng (USB Token)', 'Chưa triển khai'] },
    ],
    aiExercises: [
      ex(1, 'Văn thư cần kiểm tra nhanh các thành phần thể thức bắt buộc của văn bản hành chính theo NĐ 30/2020/NĐ-CP.',
        [
          'Bước 1: Nhập Loại văn bản (Công văn, Kế hoạch, Quyết định, Tờ trình) vào ô tham số.',
          'Bước 2: Sao chép câu lệnh dán vào Gemini.',
          'Bước 3: Dùng bảng kiểm sinh ra để đối chiếu trước khi trình lãnh đạo ký số.',
        ],
        [{ key: 'loaivb', label: 'Loại văn bản', defaultVal: 'Tờ trình' }],
        'Mẫu câu lệnh Mức 1 – Bảng kiểm thể thức NĐ 30/2020',
        `Hãy liệt kê bảng kiểm (Checklist) ngắn gọn gồm các thành phần thể thức bắt buộc của một văn bản dạng "{{loaivb}}" tại trường học theo Nghị định 30/2020/NĐ-CP (cỡ chữ, phông chữ Times New Roman, lề trang, số ký hiệu, chữ ký số).`,
        'Đối chiếu lại với Phụ lục I Nghị định 30/2020/NĐ-CP.'
      ),
      ex(2, 'Phó Hiệu trưởng soạn Quy trình thao tác chuẩn (SOP) nộp Kế hoạch bài dạy điện tử lên Google Drive dùng chung.',
        [
          'Bước 1: Tùy chỉnh Tên trường, Hạn nộp hàng tuần và Cách đặt tên tệp.',
          'Bước 2: Dán mẫu vào trợ lý AI để xuất văn bản SOP 1 trang.',
          'Bước 3: Đưa lên bảng thông báo eOffice để toàn trường thực hiện thống nhất.',
        ],
        [P_TRUONG(), { key: 'han', label: 'Hạn nộp hàng tuần', defaultVal: '17:00 thứ Sáu' }],
        'Khung soạn thảo Mức 2 – SOP nộp giáo án điện tử',
        `Soạn Quy trình thao tác chuẩn (SOP) nộp Kế hoạch bài dạy điện tử cho giáo viên {{truong}}:\n- Bước 1: Đặt tên tệp theo cú pháp [Khối]_[Môn]_[Tuần]_[HọTênGV].\n- Bước 2: Tải lên thư mục Google Drive chung của tổ chuyên môn trước {{han}}.\n- Bước 3: Tổ trưởng nhận xét trực tiếp bằng tính năng Bình luận (Comment), không yêu cầu in giấy.\n- Bước 4: Phó Hiệu trưởng ký duyệt điện tử định kỳ.\nĐịnh dạng: Bảng 4 cột (Bước – Người làm – Thao tác – Thời hạn).`,
        'Kiểm tra lại quyền truy cập thư mục Drive tổ chuyên môn đã phân quyền đúng chưa.'
      ),
      ex(3, 'Thiết lập Bảng Kanban điều hành học kỳ và Google Forms tự động tổng hợp báo cáo tuần không cần cộng tay.',
        [
          'Bước 1: Mở Google Sheets, tạo 3 cột Kanban: Cần làm | Đang làm | Hoàn thành.',
          'Bước 2: Tạo Google Forms báo cáo tuần cho Tổ trưởng, liên kết câu trả lời sang Sheets.',
          'Bước 3: Dán công thức QUERY bên dưới vào tab Tổng hợp để tự động lọc các tổ chưa hoàn thành.',
        ],
        [{ key: 'tab', label: 'Tên tab dữ liệu Forms', defaultVal: 'Câu trả lời biểu mẫu 1' }],
        'Khung Kanban & Công thức Google Sheets Mức 3',
        `[CẤU TRÚC CỘT BẢNG KANBAN TRÊN SHEETS]\nCột A: Đầu việc | Cột B: Trạng thái (Cần làm / Đang làm / Hoàn thành) | Cột C: Người phụ trách | Cột D: Hạn chót | Cột E: Minh chứng (Link)\n\n[CÔNG THỨC LỌC VIỆC CHƯA XONG TỰ ĐỘNG]\n=QUERY('{{tab}}'!A1:E100, "SELECT A, C, D WHERE B <> 'Hoàn thành' ORDER BY D ASC", 1)`,
        'Thử nhập 3 dòng dữ liệu mẫu để kiểm tra hàm QUERY tự động cập nhật.'
      ),
      ex(4, 'Đóng gói Trợ lý AI kiểm tra lỗi thể thức và câu chữ văn bản trước khi trình ký trên eOffice.',
        [
          'Bước 1: Mở Gemini -> Tạo Gem mới với khung 4 thành phần bên dưới.',
          'Bước 2: Dán dự thảo công văn/kế hoạch (đã xóa thông tin cá nhân nhạy cảm) để AI rà soát.',
          'Bước 3: Sửa theo bảng lỗi được liệt kê trước khi phát hành.',
        ],
        [P_TRUONG(), P_CAP()],
        'Khung AI Skill (Mức 4) – Biên tập & Rà soát văn bản NĐ 30',
        `# 1. TRIGGER\nRà soát thể thức, chính tả và văn phong hành chính cho dự thảo văn bản của {{truong}} (cấp {{cap}}).\n\n# 2. SOP XỬ LÝ 3 BƯỚC\n- Bước 1: Kiểm tra cấu trúc văn bản (Căn cứ pháp lý, Mục tiêu, Nhiệm vụ, Tổ chức thực hiện).\n- Bước 2: Phát hiện lỗi chính tả, từ ngữ khẩu ngữ, số liệu mâu thuẫn hoặc văn bản hết hiệu lực (VD: nhắc NĐ 13/2023 thay vì Luật 91/2025).\n- Bước 3: Xuất Bảng liệt kê lỗi + Bản dự thảo đã biên tập lại chuẩn mực.\n\n# 4. GUARDRAILS\nKhông tự ý thêm số công văn, ngày ban hành hoặc bịa đặt tên thông tư mới.`,
        'Văn thư đối chiếu lại tên các văn bản pháp quy trước khi trình Hiệu trưởng ký số.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI tự động hóa chu trình lập kế hoạch – giao việc Kanban – báo cáo KPIs.',
        [
          'Bước 1: Nhập Tên nhiệm vụ trọng tâm của học kỳ vào ô tham số.',
          'Bước 2: Tác tử 1 chia nhỏ nhiệm vụ thành các thẻ Kanban kèm hạn hoàn thành.',
          'Bước 3: Tác tử 2 tạo bộ chỉ số KPIs đo bằng minh chứng tự nhiên; Tác tử 3 viết mẫu thông báo triển khai.',
        ],
        [P_TRUONG(), { key: 'nhiemvu', label: 'Nhiệm vụ trọng tâm', defaultVal: 'Triển khai 100% Học bạ số học kỳ II' }],
        'Quy trình 3 Tác tử AI (Mức 5) – Điều hành mục tiêu học kỳ',
        `[TÁC TỬ 1 – CHIA NHỎ THẺ KANBAN]\nChia nhiệm vụ "{{nhiemvu}}" tại {{truong}} thành 8 đầu việc cụ thể để đưa vào bảng Kanban (gồm: Đầu việc – Người phụ trách – Thời hạn).\n\n[TÁC TỬ 2 – THIẾT KẾ KPIs MINH CHỨNG TỰ NHIÊN]\nĐề xuất 4 chỉ số KPIs đo lường tiến độ nhiệm vụ trên bằng nhật ký trích xuất trực tiếp từ SMAS/VnEdu/eOffice (không bắt giáo viên chụp ảnh màn hình).\n\n[TÁC TỬ 3 – THÔNG BÁO TRIỂN KHAI]\nViết thông báo ngắn gọn gửi các tổ chuyên môn kèm bảng phân công và mốc thời hạn.`,
        'Ban Giám hiệu rà soát tính khả thi của các mốc thời hạn trước khi đưa lên bảng Kanban chung.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 3 · Slide 1 / 6',
        title: 'Quản trị số tinh gọn (Lean) & 07 lãng phí hành chính',
        takeaway: 'Luôn tinh giản và chuẩn hóa quy trình TRƯỚC khi đưa lên phần mềm số.',
        bullets: [
          '7 lãng phí: In ấn trùng lặp – Chờ ký giấy – Nhập liệu lặp – Cộng tay nhiều tầng – Tìm hồ sơ giấy – Họp một chiều – Sai phải làm lại.',
          '3 bước tái cấu trúc: Tinh giản (cắt bước thừa) -> Chuẩn hóa (1 biểu mẫu, 1 SOP) -> Số hóa & Tự động hóa.',
        ],
        note: 'Mời học viên chỉ ra 2 lãng phí tốn thời gian nhất tại đơn vị.',
      },
      {
        kicker: 'Buổi 3 · Slide 2 / 6',
        title: 'Vận hành Văn phòng điện tử (eOffice) khép kín',
        takeaway: 'Hiệu trưởng đi công tác vẫn phê duyệt, chỉ đạo văn bản kịp thời trên thiết bị di động.',
        bullets: [
          'Khâu 1: Văn thư tiếp nhận qua trục liên thông / scan PDF/A.',
          'Khâu 2: Hiệu trưởng/PHT phân luồng, giao người chủ trì và hạn xử lý.',
          'Khâu 3: Tham mưu soạn thảo đúng thể thức NĐ 30/2020, trình duyệt điện tử.',
          'Khâu 4: Lãnh đạo ký số cá nhân, Văn thư cấp số, ký số cơ quan và lưu trữ điện tử.',
        ],
        note: 'Nhấn mạnh chấm dứt cảnh văn thư ôm cặp trình ký chờ đợi.',
      },
      {
        kicker: 'Buổi 3 · Slide 3 / 6',
        title: 'Quản lý Chữ ký số chuyên dùng & Xu hướng Remote Signing',
        takeaway: 'Văn bản ký số hợp lệ có giá trị pháp lý tương đương bản gốc giấy có chữ ký tươi và con dấu đỏ.',
        bullets: [
          'Phạm vi áp dụng: Văn bản điều hành (NĐ 30/2020), Kế hoạch bài dạy điện tử (TT 15/2026), Học bạ số (TT 70/2026).',
          'Ưu thế của Remote Signing (VNPT SmartCA, Viettel MySign, MISA eSign...): Ký bằng vân tay/FaceID trên điện thoại, ký lô hàng trăm học bạ trong vài phút.',
        ],
        note: 'So sánh sự tiện lợi của Remote Signing so với USB Token.',
      },
      {
        kicker: 'Buổi 3 · Slide 4 / 6',
        title: 'Hệ sinh thái công cụ cộng tác: Drive, Forms, Calendar, Kanban',
        takeaway: 'Phối hợp đồng bộ Google Workspace hoặc Microsoft 365 giúp mọi số liệu tổng hợp tự động.',
        bullets: [
          'Drive / OneDrive: Cây thư mục dùng chung chuẩn hóa theo tổ/khối.',
          'Forms / Sheets: Thu thập số liệu và dùng IMPORTRANGE, QUERY tổng hợp tự động.',
          'Kanban (3 cột To-do / Doing / Done): Trực quan hóa tiến độ và cảnh báo việc trễ hạn.',
        ],
        note: 'Hướng dẫn thực hành trực tiếp trên Lab L04.',
      },
      {
        kicker: 'Buổi 3 · Slide 5 / 6',
        title: 'Đánh giá dựa trên KPIs & Minh chứng số tự nhiên',
        takeaway: 'Minh chứng số được trích xuất tự nhiên từ nhật ký phần mềm – không tạo gánh nặng chụp ảnh màn hình.',
        bullets: [
          '4 lĩnh vực KPIs: Kỷ luật hồ sơ số – Đổi mới dạy học – Tương tác phụ huynh – Tự học & lan tỏa.',
          'Nguồn trích xuất: Nhật ký SMAS/VnEdu, lịch sử nộp eOffice/Drive, thống kê LMS.',
        ],
        note: 'Lưu ý tránh biến KPIs thành áp lực hình thức mới cho giáo viên.',
      },
      {
        kicker: 'Buổi 3 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P3)',
        takeaway: 'Mỗi học viên hoàn thiện 01 Bảng Kanban học kỳ và 01 Biểu mẫu báo cáo tự động.',
        bullets: ['Thực hành chi tiết theo 5 mức độ sử dụng AI ở phần dưới trang.'],
        levels: {
          MN: 'Form -> Sheets tổng hợp sĩ số ăn bán trú, cân nặng/chiều cao, VSATTP; Kanban chuẩn bị Ngày hội cho trẻ.',
          TH: 'Cây thư mục Drive 5 khối nộp giáo án điện tử; Form báo cáo tuần & giám sát tiến độ Học bạ số (TT 70/2026).',
          THCS: 'Bảng Kanban điều hành kế hoạch HK II (ôn thi lớp 10, kiểm tra định kỳ); Form tổng hợp kiểm tra nội bộ.',
          THPT: 'Lưu đồ không giấy tờ (duyệt kế hoạch, cấp giấy xác nhận HS qua eOffice); Bảng KPIs ôn thi TN THPT.',
        },
        note: 'Nhắc học viên chia sẻ quyền "Người xem" trước khi nộp liên kết lên LMS.',
      },
    ],
  },

  b4: {
    surveyTitle: 'Khảo sát nhanh Buổi 4: An toàn dữ liệu và bảo mật tài khoản',
    surveyQuestions: [
      { id: 'q1', label: '1. Các tài khoản quản trị (SMAS, Email trường, Fanpage, Drive) đã bật xác thực 2 bước (2FA) chưa?', options: ['Đã bật 100% tài khoản quản trị', 'Mới bật một phần', 'Chưa bật'] },
      { id: 'q2', label: '2. Nhà trường đã cập nhật quy chế theo Luật Bảo vệ dữ liệu cá nhân 91/2025 chưa?', options: ['Đã cập nhật', 'Đang dự thảo', 'Chưa biết đến Luật 91/2025'] },
    ],
    aiExercises: [
      ex(1, 'Hiệu trưởng cần tóm tắt nhanh điểm mới của Luật 91/2025 & NĐ 356/2025 (thay NĐ 13/2023 từ 01/01/2026).',
        [
          'Bước 1: Nhập Cấp học vào ô tham số bên dưới.',
          'Bước 2: Sao chép câu lệnh dán vào Gemini.',
          'Bước 3: Đối chiếu 3 điểm cốt lõi với Điều 23, 24, 33 Luật 91/2025.',
        ],
        [P_CAP()],
        'Mẫu câu lệnh Mức 1 – Hiểu nhanh Luật 91/2025',
        `Hãy giải thích ngắn gọn 03 điểm quan trọng nhất mà Hiệu trưởng trường {{cap}} cần thực hiện từ 01/01/2026 theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 và NĐ 356/2025/NĐ-CP (thay thế NĐ 13/2023): (1) Dữ liệu nhạy cảm; (2) Dữ liệu trẻ em; (3) Thời hạn thông báo khi có sự cố rò rỉ.`,
        'Đối chiếu: Thời hạn thông báo chậm nhất 72 giờ gửi Bộ Công an (Đ23 Luật 91); trẻ từ đủ 07 tuổi cần cả trẻ và cha mẹ đồng ý công bố thông tin riêng tư (Đ24).'
      ),
      ex(2, 'Soạn thông báo cảnh báo thủ đoạn lừa đảo giả mạo (Phishing) gửi phụ huynh và giáo viên.',
        [
          'Bước 1: Điền Tên trường và Kênh xác minh chính thức của nhà trường.',
          'Bước 2: Dán mẫu vào trợ lý AI soạn thảo để tạo tin nhắn cảnh báo ngắn gọn cho Zalo OA.',
          'Bước 3: Kiểm tra lại số điện thoại trực tiếp của văn phòng trước khi gửi.',
        ],
        [P_TRUONG(), { key: 'kenh', label: 'Kênh xác minh chính thức', defaultVal: 'Cổng TTĐT trường và SĐT Văn phòng' }],
        'Khung soạn thảo Mức 2 – Cảnh báo lừa đảo trực tuyến',
        `Soạn tin nhắn cảnh báo gửi phụ huynh và giáo viên {{truong}} qua Zalo OA:\n- Cảnh báo thủ đoạn: Kẻ gian mạo danh Sở GD&ĐT, Công an, Ngân hàng hoặc giáo viên gọi điện báo cấp cứu/đóng học phí qua đường link lạ.\n- Khuyến cáo 3 KHÔNG: Không bấm link lạ – Không cung cấp mã OTP – Không chuyển tiền theo yêu cầu qua điện thoại.\n- Kênh xác minh: Khi có nghi ngờ, kiểm tra ngay tại {{kenh}}.\nĐộ dài: Dưới 130 từ, trình bày rõ ràng bằng gạch đầu dòng.`,
        'Không đưa bất kỳ đường link lạ nào vào tin nhắn cảnh báo.'
      ),
      ex(3, 'Thực hành làm sạch tệp danh sách học sinh bằng công thức Excel/Google Sheets đạt chuẩn Đúng – Đủ – Sạch – Sống.',
        [
          'Bước 1: Mở tệp danh sách mẫu trên Google Sheets hoặc Excel.',
          'Bước 2: Dùng công thức 1 để xóa khoảng trắng thừa và chuẩn hóa viết hoa họ tên.',
          'Bước 3: Dùng công thức 2 để đếm số ô còn thiếu dữ liệu trên từng học sinh.',
          'Bước 4: Chọn cột Mã định danh -> Data -> Remove duplicates để xóa dòng trùng.',
        ],
        [{ key: 'oten', label: 'Ô Họ tên đầu tiên', defaultVal: 'A2' }, { key: 'vung', label: 'Vùng kiểm tra thiếu', defaultVal: 'B2:F2' }],
        'Bộ công thức làm sạch dữ liệu Mức 3 (Excel / Sheets)',
        `1. Chuẩn hóa Họ tên (xóa khoảng trắng thừa + viết hoa chữ cái đầu):\n=TRIM(PROPER({{oten}}))\n\n2. Kiểm tra tính ĐỦ (đếm số ô bị bỏ trống trên từng học sinh):\n=COUNTBLANK({{vung}})\n\n3. Chặn nhập sai định dạng Ngày sinh:\nChọn cột Ngày sinh -> Vào Data -> Data Validation -> Chọn Criteria: Date (DD/MM/YYYY).\n\n4. Lọc trùng Mã định danh:\nChọn cột Mã định danh -> Data -> Data cleanup -> Remove duplicates.`,
        'Bảo đảm mọi dòng có COUNTBLANK = 0 ở các cột bắt buộc trước khi đồng bộ CSDL ngành.'
      ),
      ex(4, 'Đóng gói Trợ lý AI rà soát nguy cơ lộ lọt dữ liệu cá nhân trước khi đăng tin lên Website hoặc Fanpage.',
        [
          'Bước 1: Tạo Gem mới với khung 4 thành phần bên dưới (đã tích hợp Điều 4 NĐ 356/2025).',
          'Bước 2: Dán nội dung thông báo hoặc bảng danh sách dự kiến công khai để AI kiểm tra.',
          'Bước 3: Che mờ hoặc xóa các thông tin nhạy cảm được AI cảnh báo trước khi đăng.',
        ],
        [P_TRUONG()],
        'Khung AI Skill (Mức 4) – Kiểm duyệt an toàn dữ liệu công khai',
        `# 1. TRIGGER\nKiểm tra an toàn dữ liệu cá nhân cho mọi văn bản/danh sách dự kiến đăng công khai trên Cổng TTĐT hoặc Fanpage của {{truong}}.\n\n# 2. SOP KIỂM TRA\n- Bước 1: Quét toàn bộ văn bản tìm các trường: SĐT cá nhân, số CCCD/Mã định danh, địa chỉ nhà, tình trạng sức khỏe, ảnh thẻ, bảng điểm chi tiết gắn tên.\n- Bước 2: Đối chiếu với Điều 4 NĐ 356/2025 và Điều 24 Luật 91/2025.\n- Bước 3: Cảnh báo đỏ các vị trí vi phạm và đề xuất cách ẩn danh thay thế.\n\n# 4. GUARDRAILS\nKhông lưu trữ dữ liệu đầu vào; luôn khuyến nghị xóa hoàn toàn SĐT phụ huynh và CCCD khỏi các tệp công khai.`,
        'Cán bộ phụ trách bảo vệ dữ liệu (khoản 2 Điều 33 Luật 91) duyệt lại lần cuối.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI soạn trọn bộ Quy chế bảo mật, Ma trận phân quyền và Kịch bản ứng phó sự cố 72 giờ.',
        [
          'Bước 1: Nhập Tên trường và Hệ thống phần mềm đang dùng vào tham số.',
          'Bước 2: Tác tử 1 lập Ma trận đặc quyền tối thiểu; Tác tử 2 thiết kế phương án Sao lưu 3-2-1.',
          'Bước 3: Tác tử 3 soạn Quy trình ứng phó sự cố rò rỉ dữ liệu theo Mẫu 08 NĐ 356/2025.',
        ],
        [P_TRUONG(), { key: 'sis', label: 'Phần mềm quản lý trường', defaultVal: 'SMAS, Google Workspace, Fanpage' }],
        'Quy trình 3 Tác tử AI (Mức 5) – Bộ hồ sơ An toàn thông tin',
        `[TÁC TỬ 1 – MA TRẬN ĐẶC QUYỀN TỐI THIỂU]\nLập bảng phân quyền truy cập trên hệ thống {{sis}} của {{truong}} cho 5 vai trò (Hiệu trưởng, Văn thư, Kế toán, GVCN, GVBM) theo nguyên tắc Đặc quyền tối thiểu (ai làm việc gì chỉ xem/sửa đúng dữ liệu việc đó).\n\n[TÁC TỬ 2 – PHƯƠNG ÁN SAO LƯU 3-2-1]\nXây dựng lịch sao lưu định kỳ chuẩn 3-2-1 (3 bản sao – 2 loại phương tiện – 1 bản ngoài trường) cho dữ liệu kế toán, nhân sự, học bạ.\n\n[TÁC TỬ 3 – KỊCH BẢN SỰ CỐ 72 GIỜ]\nLập danh mục 5 bước xử lý khi phát hiện rò rỉ dữ liệu học sinh: (1) Cô lập & Đổi mật khẩu; (2) Đánh giá mức độ tổn hại; (3) Báo cáo Cơ quan chuyên trách Bộ Công an chậm nhất 72 giờ theo Điều 23 Luật 91/2025 và Mẫu 08 NĐ 356/2025.`,
        'Kiểm tra thực tế khả năng sao lưu của máy chủ/máy văn phòng trường trước khi ban hành.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 4 · Slide 1 / 6',
        title: 'Vòng đời dữ liệu & 04 tiêu chuẩn "Đúng – Đủ – Sạch – Sống"',
        takeaway: 'Chấm dứt tình trạng giáo viên nhập đi nhập lại một dữ liệu; mọi báo cáo phải trích xuất từ 1 nguồn gốc duy nhất.',
        bullets: ['5 giai đoạn: Thu thập tại nguồn -> Làm sạch -> Lưu trữ & Phân quyền -> Khai thác liên thông -> Lưu lịch sử/Hủy.'],
        table: {
          headers: ['Tiêu chuẩn', 'Ý nghĩa kỹ thuật', 'Lỗi thường gặp', 'Cách khắc phục'],
          rows: [
            ['1. ĐÚNG', 'Khớp giấy tờ pháp lý & định dạng', 'Sai họ tên, ngày sinh, định dạng ngày', 'Đối soát Đề án 06; cài Data Validation'],
            ['2. ĐỦ', 'Không thiếu trường bắt buộc', 'Thiếu mã định danh, SĐT, diện chính sách', 'Dùng COUNTBLANK() lọc ô trống'],
            ['3. SẠCH', 'Không trùng lặp, mâu thuẫn', '1 HS có 2 mã do chưa cắt chuyển', 'Dùng Remove Duplicates; cắt chuyển chuẩn'],
            ['4. SỐNG', 'Cập nhật biến động kịp thời', 'HS/GV chuyển đi vẫn còn dữ liệu cũ', 'Cập nhật biến động trong 24–48 giờ'],
          ],
        },
        note: 'Thực hành làm sạch dữ liệu mẫu trên Lab L05.',
      },
      {
        kicker: 'Buổi 4 · Slide 2 / 6',
        title: 'Kiến trúc Hệ sinh thái giáo dục số 04 lớp & Hồ sơ điện tử',
        takeaway: 'Lớp 1 (SIS) là nguồn dữ liệu gốc duy nhất; Lớp 2, 3, 4 tự động kế thừa mà không cần nhập lại.',
        bullets: [
          'Lớp 1 (Lõi SIS): SMAS/VnEdu/EMIS – đồng bộ API lên CSDL ngành.',
          'Lớp 2 (Hồ sơ & Học bạ số): Học bạ số TT 70/2026, Sổ đăng bộ, Văn bản ký số TT 15/2026.',
          'Lớp 3 (Dạy học & Khảo thí): LMS, Kho học liệu, Kiểm tra máy tính TT 89/2026 (đăng nhập SSO).',
          'Lớp 4 (Cổng tương tác): Zalo OA, Cổng TTĐT, Thanh toán không tiền mặt.',
        ],
        note: 'Nhấn mạnh Điều 21 TT 15/2026 để mạnh dạn bãi bỏ 5 nhóm sổ giấy truyền thống.',
      },
      {
        kicker: 'Buổi 4 · Slide 3 / 6',
        title: 'Trách nhiệm pháp lý theo Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP',
        takeaway: 'Từ 01/01/2026 áp dụng Luật 91/2025 và NĐ 356/2025 (Nghị định 13/2023 đã hết hiệu lực).',
        bullets: [
          'Dữ liệu nhạy cảm (Đ4 NĐ 356): Sức khỏe, đời sống riêng tư, ảnh thẻ CCCD, mật khẩu định danh, vị trí, sinh trắc học -> Bắt buộc phân quyền giới hạn.',
          'Dữ liệu trẻ em (<16 tuổi): Cha mẹ thay mặt thực hiện quyền; công bố thông tin riêng tư của trẻ từ đủ 07 tuổi cần cả trẻ và cha mẹ đồng ý (Đ24 Luật 91).',
          'Bên thứ ba (phần mềm, ngân hàng, bảo hiểm): Chỉ chuyển dữ liệu khi có hợp đồng xử lý dữ liệu (Đ37).',
          'Người đứng đầu: Chỉ định nhân sự phụ trách (Đ33); sự cố gây tổn hại báo Bộ Công an chậm nhất 72 giờ (Đ23, Mẫu 08); phạt tối đa 03 tỷ đồng (Đ8).',
        ],
        note: 'Lưu ý THPT: Học sinh từ 16 tuổi không còn là trẻ em theo Luật Trẻ em 2016 nhưng dữ liệu vẫn được bảo vệ đầy đủ theo Luật 91.',
      },
      {
        kicker: 'Buổi 4 · Slide 4 / 6',
        title: '04 kịch bản tấn công mạng trường học & 04 nguyên tắc vàng bảo mật',
        takeaway: 'Tuyệt đối không dùng phần mềm bẻ khóa và không chia sẻ Drive danh sách học sinh ở chế độ công khai.',
        bullets: [
          '4 kịch bản tấn công: Giả mạo (Phishing) – Mã độc tống tiền (Ransomware) – Chiếm quyền Fanpage/Zalo – Rò rỉ tệp công khai.',
          '4 nguyên tắc vàng: (1) Mật khẩu ≥12 ký tự + Bật 2FA 100% tài khoản quản trị; (2) Đặc quyền tối thiểu & khóa quyền ngay khi nghỉ việc; (3) Sao lưu 3-2-1; (4) Tách Wi-Fi hành chính và Wi-Fi khách/HS.',
        ],
        note: 'Thực hành kiểm tra ẩn danh và bảo mật trên Lab L06.',
      },
      {
        kicker: 'Buổi 4 · Slide 5 / 6',
        title: 'Đạo đức số, Bản quyền OER & Bảo vệ học sinh trên không gian mạng',
        takeaway: 'Kết nối Nhà trường – Gia đình – Công an xã/phường – Tổng đài 111 bảo vệ học sinh an toàn.',
        bullets: [
          'Quản lý dấu vết số: Giữ chuẩn mực ngôn ngữ sư phạm, cân bằng sức khỏe số.',
          'Tôn trọng bản quyền: Không dùng phần mềm lậu, ghi nguồn học liệu, áp dụng giấy phép mở Creative Commons (CC).',
          '3 trụ cột bảo vệ HS: Phòng ngừa kỹ năng tự bảo vệ -> Hòm thư tư vấn phát hiện sớm -> Phối hợp gia đình & Tổng đài 111.',
        ],
        note: 'Nhắc lại số Tổng đài Quốc gia Bảo vệ Trẻ em: 111.',
      },
      {
        kicker: 'Buổi 4 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P4)',
        takeaway: 'Hoàn thiện tệp dữ liệu đã làm sạch chuẩn hóa và Dự thảo Quy chế bảo mật + Ma trận phân quyền.',
        bullets: ['Thực hành trực tiếp với các công thức Excel/Sheets và khung bảo mật ở phần dưới trang.'],
        levels: {
          MN: 'Làm sạch danh sách trẻ (dị ứng, tiêm chủng); bật 2FA & quy định xin đồng ý cha mẹ trước khi đăng ảnh trẻ.',
          TH: 'Chuẩn hóa dữ liệu lớp 1–5 (Đề án 06); cấu hình Drive an toàn, bảo vệ SĐT phụ huynh.',
          THCS: 'Xử lý 3 lỗi đồng bộ CSDL; dự thảo Quy chế bảo vệ DLCN (Luật 91/2025) & quy trình chống bắt nạt mạng.',
          THPT: 'Làm sạch 100% dữ liệu lớp 12 thi TN THPT; Ma trận đặc quyền tối thiểu & phương án sao lưu 3-2-1.',
        },
        note: 'Kiểm tra trực tiếp thao tác bật 2FA và tắt link công khai trên Drive của các nhóm.',
      },
    ],
  },

  b5: {
    surveyTitle: 'Khảo sát nhanh Buổi 5: Thói quen sử dụng AI hiện tại',
    surveyQuestions: [
      { id: 'q1', label: '1. Khi dùng AI (ChatGPT/Gemini), thầy cô thường gặp khó khăn nào?', options: ['Câu trả lời chung chung, chưa sát thực tế trường', 'Lo AI bịa đặt số liệu, điều luật', 'Chưa biết cách viết câu lệnh đầy đủ', 'Chưa từng dùng AI cho công việc quản lý'] },
      { id: 'q2', label: '2. Thầy cô đã từng dùng Gemini Notebook (NotebookLM) để khóa nguồn tài liệu chưa?', options: ['Đã dùng thành thạo', 'Đã nghe nhưng chưa thử', 'Chưa biết công cụ này'] },
    ],
    aiExercises: [
      ex(1, 'Giáo viên mới dùng AI muốn kiểm tra nhanh vì sao AI đôi khi trả lời sai tự tin và cách phòng tránh.',
        [
          'Bước 1: Mở Gemini hoặc ChatGPT.',
          'Bước 2: Sao chép câu hỏi mẫu bên dưới để AI tự giải thích cơ chế hoạt động.',
          'Bước 3: Ghi nhớ 3 tình huống không được tin nguyên văn câu trả lời của AI.',
        ],
        [P_CAP()],
        'Mẫu câu lệnh Mức 1 – Hiểu cơ chế và giới hạn của AI',
        `Hãy giải thích bằng ngôn ngữ đơn giản cho giáo viên {{cap}} hiểu: (1) Vì sao mô hình ngôn ngữ lớn (LLM) có thể tạo ra thông tin sai lệch ("ảo giác")? (2) Nêu 3 loại thông tin trong nhà trường tuyệt đối không được dùng nguyên văn từ AI nếu chưa kiểm chứng bản gốc.`,
        'Không dùng câu trả lời của AI mở để trích dẫn số hiệu thông tư hoặc điều luật.'
      ),
      ex(2, 'Hiệu trưởng viết câu lệnh chuẩn 5 thành phần (R-C-T-I-F) để AI soạn dự thảo Kế hoạch triển khai Học bạ số.',
        [
          'Bước 1: Tùy chỉnh Tên trường, Quy mô lớp/giáo viên và Thời gian thực hiện.',
          'Bước 2: Sao chép toàn bộ khung R-C-T-I-F bên dưới dán vào Gemini (hoặc Lab L07).',
          'Bước 3: Nếu muốn chỉnh ngắn hơn, tiếp tục ra lệnh tinh chỉnh (Iterative): "Rút gọn mục II còn 3 gạch đầu dòng."',
        ],
        [P_TRUONG(), P_QUYMO(), { key: 'thoigian', label: 'Thời gian triển khai', defaultVal: '4 tuần trong học kỳ II' }],
        'Khung Prompt R-C-T-I-F chuẩn (Mức 2)',
        `Vai trò (R): Bạn là Hiệu trưởng trường phổ thông có 15 năm kinh nghiệm quản trị chuyển đổi số tại Việt Nam.\nBối cảnh (C): {{truong}} có quy mô {{quymo}}, chuẩn bị triển khai 100% Học bạ số theo Thông tư 70/2026/TT-BGDĐT.\nNhiệm vụ (T): Xây dựng dự thảo Kế hoạch triển khai Học bạ số và lịch bồi dưỡng đồng đẳng cho giáo viên trong {{thoigian}}.\nDữ liệu & Ràng buộc (I): Bám sát Thông tư 15/2026 (bãi bỏ sổ giấy trùng lặp) và Thông tư 18/2026; giải pháp khả thi, không sáo rỗng, tối đa 900 từ.\nĐịnh dạng đầu ra (F): Trình bày theo văn bản hành chính chuẩn mực, kèm Bảng phân công RACI và mốc thời gian cụ thể.`,
        'Đối chiếu từng mốc thời gian và căn cứ pháp lý trước khi đưa vào eOffice.'
      ),
      ex(3, 'Tự động hóa truyền thông 3 nền tảng (Cổng TTĐT, Fanpage, Zalo OA) từ 01 báo cáo chuyên môn.',
        [
          'Bước 1: Chuẩn bị 1 báo cáo tổng kết ngắn đã xóa sạch thông tin cá nhân học sinh.',
          'Bước 2: Dán cùng khung lệnh 3 đầu ra bên dưới vào Gemini.',
          'Bước 3: Kiểm tra lại số liệu ở cả 3 bản tin và thiết kế ảnh minh họa nhanh trên Canva.',
        ],
        [P_TRUONG(), { key: 'sukien', label: 'Tên sự kiện / báo cáo', defaultVal: 'Hội nghị sơ kết học kỳ I năm học 2026–2027' }],
        'Khung chuyển đổi 1 báo cáo -> 3 kênh truyền thông (Mức 3)',
        `Từ nội dung báo cáo "{{sukien}}" của {{truong}} [Dán báo cáo đã ẩn danh vào đây], hãy tạo đồng thời 03 sản phẩm:\n1. Tin Cổng TTĐT (.edu.vn): Văn phong hành chính trang trọng, chính xác số liệu, 250 từ.\n2. Bài Fanpage Facebook: Ngắn gọn, truyền cảm hứng, có lời kêu gọi tương tác và 4 hashtag chuẩn, 120 từ.\n3. Thông báo Zalo OA gửi Phụ huynh: Súc tích, gạch đầu dòng rõ kết quả và lịch phối hợp sắp tới, 90 từ.`,
        'Kiểm tra tuyệt đối không để sót tên cá nhân học sinh cần bảo mật trong bài Fanpage.'
      ),
      ex(4, 'Xây dựng "Sổ tay pháp quy điện tử" khóa cứng nguồn tài liệu trên Gemini Notebook (NotebookLM).',
        [
          'Bước 1: Truy cập notebooklm.google.com -> Nhấn "+ Tạo mới" và đặt tên theo cấp học.',
          'Bước 2: Tải lên tối thiểu 05 tệp PDF chính thức: TT 15/2026, TT 18/2026, TT 02/2025, TT 70/2026, TT 89/2026, Quy chế chi tiêu nội bộ.',
          'Bước 3: Dán mẫu câu hỏi kiểm chứng bên dưới vào ô chat của NotebookLM.',
          'Bước 4: Nhấp vào các số trích dẫn [1], [2] để mở sáng đúng đoạn văn bản gốc và nhấn Studio -> Tạo FAQ chia sẻ cho tổ chuyên môn.',
        ],
        [P_CAP(), { key: 'tinhhuong', label: 'Tình huống cần tra cứu', defaultVal: 'Điều kiện xét lên lớp và kiểm tra lại khi học sinh nghỉ quá 45 buổi' }],
        'Khung truy vấn kiểm chứng trên Gemini Notebook (Mức 4)',
        `Chỉ dựa trên các văn bản pháp quy cấp {{cap}} đã tải lên trong Sổ tay này, hãy trả lời tình huống: "{{tinhhuong}}".\nYêu cầu bắt buộc:\n1. Nêu rõ tên văn bản, số điều, khoản quy định.\n2. Trích dẫn nguyên văn đoạn quy định quan trọng.\n3. Nếu tài liệu trong Sổ tay không đề cập, hãy trả lời chính xác: "Không tìm thấy quy định này trong các nguồn đã nạp."`,
        'Thử hỏi thêm 1 câu hoàn toàn ngoài tài liệu (VD: giá vé xe buýt) để chắc chắn Sổ tay không tự suy diễn.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI (NotebookLM + Gemini + Soạn thảo) lập Kế hoạch chiến lược năm học.',
        [
          'Bước 1: Nhập Tên trường và Năm học vào ô tham số.',
          'Bước 2: Tác tử 1 (NotebookLM) trích xuất các chỉ tiêu bắt buộc từ văn bản chỉ đạo năm học của Sở GD&ĐT.',
          'Bước 3: Tác tử 2 (Gemini) lập bảng SWOT và dự thảo kế hoạch; Tác tử 3 rà soát thể thức NĐ 30/2020.',
        ],
        [P_TRUONG(), { key: 'namhoc', label: 'Năm học', defaultVal: '2026–2027' }],
        'Quy trình 3 Tác tử AI (Mức 5) – Lập Kế hoạch năm học',
        `[TÁC TỬ 1 – TRÊN GEMINI NOTEBOOK (KHÓA NGUỒN SỞ GD&ĐT)]\nTừ văn bản hướng dẫn nhiệm vụ năm học {{namhoc}} của Sở GD&ĐT đã nạp, hãy liệt kê đầy đủ 06 nhóm chỉ tiêu bắt buộc đối với trường học.\n\n[TÁC TỬ 2 – TRÊN GEMINI (PHÂN TÍCH SWOT & DỰ THẢO)]\nDựa trên 06 chỉ tiêu của Tác tử 1 và báo cáo tổng kết năm trước của {{truong}} (đã ẩn danh), hãy lập bảng phân tích SWOT và dự thảo Kế hoạch năm học {{namhoc}}.\n\n[TÁC TỬ 3 – RÀ SOÁT THỂ THỨC & TÍNH KHẢ THI]\nKiểm tra dự thảo của Tác tử 2: phát hiện các chỉ tiêu chung chung chưa lượng hóa được và chuẩn hóa theo thể thức NĐ 30/2020.`,
        'Ban Giám hiệu và Hội đồng sư phạm thẩm định số liệu thực tế trước khi thông qua.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 5 · Slide 1 / 6',
        title: 'Bản chất AI tạo sinh (LLM) & Cơ chế dự đoán Token',
        takeaway: 'AI tính toán xác suất từ tiếp theo phù hợp ngữ cảnh, KHÔNG tự tra cứu sự thật như cơ sở dữ liệu.',
        bullets: [
          'AI truyền thống: Phân loại, dự báo theo luật lập trình sẵn.',
          'AI tạo sinh: Sáng tạo văn bản, ảnh, âm thanh, mã lệnh; xử lý đa phương thức (đọc PDF dài, Excel, ảnh công văn, ghi âm họp).',
          'Hệ quả hai mặt: Ngôn ngữ rất mạch lạc nhưng tiềm ẩn hiện tượng "ảo giác" (bịa đặt số hiệu thông tư, điều luật).',
        ],
        note: 'Minh họa trực tiếp 1 ví dụ AI tự suy diễn sai quy định giáo dục Việt Nam.',
      },
      {
        kicker: 'Buổi 5 · Slide 2 / 6',
        title: '04 rủi ro & 05 nguyên tắc vàng dùng AI (Luật 134/2025 & TT 18/2026)',
        takeaway: 'Con người làm chủ (Human-in-the-loop) và Vùng cấm dữ liệu (ẩn danh 100% thông tin cá nhân).',
        bullets: [
          '4 rủi ro: Lộ dữ liệu mật/cá nhân – AI ảo giác – Thiên kiến văn hóa – Vi phạm bản quyền & liêm chính SKKN.',
          '5 nguyên tắc: Con người thẩm định cuối – Ẩn danh dữ liệu (Luật 91/2025) – Kiểm chứng 100% bản gốc – Minh bạch nội dung AI (Luật 134/2025) – Công bằng tiếp cận.',
        ],
        note: 'Nhấn mạnh tuyệt đối không tải bảng lương, CCCD, SĐT hay bảng điểm có tên thật học sinh lên AI miễn phí.',
      },
      {
        kicker: 'Buổi 5 · Slide 3 / 6',
        title: 'Công thức câu lệnh chuẩn 05 thành phần (R-C-T-I-F)',
        takeaway: 'Cấu trúc R-C-T-I-F giúp AI tạo ra văn bản hành chính sát bối cảnh trường ngay từ lần đầu.',
        bullets: [
          'R (Role – Vai trò) + C (Context – Bối cảnh đơn vị, pháp lý) + T (Task – Động từ nhiệm vụ rõ) + I (Input & Constraints – Dữ liệu ẩn danh & giới hạn) + F (Format – Định dạng bảng/văn bản).',
          '3 kỹ thuật nâng cao: Chain-of-Thought (Suy luận từng bước) – Few-Shot (Đưa ví dụ mẫu) – Iterative (Tinh chỉnh lặp).',
        ],
        note: 'Thực hành viết và kiểm thử Prompt trên Lab L07.',
      },
      {
        kicker: 'Buổi 5 · Slide 4 / 6',
        title: 'Tự động hóa hành chính & Truyền thông 3 nền tảng',
        takeaway: 'Rút ngắn 60–70% thời gian xử lý văn bản sự vụ và giữ vững liêm chính khi viết SKKN.',
        bullets: [
          '4 nhóm tác vụ hành chính: Kế hoạch chiến lược/SWOT – Tổng hợp báo cáo các tổ – Số hóa biên bản họp – Diễn văn, tờ trình.',
          'Truyền thông 3 nền tảng từ 1 báo cáo: Cổng TTĐT (.edu.vn) – Fanpage Facebook – Zalo OA phụ huynh.',
          'Liêm chính nghiên cứu SKKN: AI gợi ý đề cương, phiếu khảo sát, biên tập; số liệu thực nghiệm phải có thật tại đơn vị.',
        ],
        note: 'Cảnh báo không dùng AI bịa đặt số liệu thực nghiệm trong Sáng kiến kinh nghiệm.',
      },
      {
        kicker: 'Buổi 5 · Slide 5 / 6',
        title: 'AI có căn cứ trên Gemini Notebook (NotebookLM)',
        takeaway: 'Khóa chặt phạm vi trả lời vào các tệp PDF chính thức để triệt tiêu hiện tượng ảo giác.',
        bullets: [
          '4 bước xây Sổ tay pháp quy: Tạo Notebook theo chuyên đề -> Nạp PDF hiệu lực (TT 15, TT 18, TT 22/27, TT 70, TT 89) -> Truy vấn & nhấp thẻ trích dẫn [1], [2] -> Xuất FAQ chia sẻ tổ CM.',
        ],
        table: {
          headers: ['Tiêu chí', 'Chatbot AI mở', 'Gemini Notebook (NotebookLM)'],
          rows: [
            ['Nguồn trả lời', 'Dữ liệu chung trên Internet', 'Khóa chặt trong tài liệu người dùng nạp'],
            ['Nguy cơ ảo giác', 'Có thể tự suy diễn điều luật', 'Triệt tiêu ảo giác; báo rõ nếu thiếu nguồn'],
            ['Kiểm chứng gốc', 'Khó đối chiếu trang văn bản', 'Gắn thẻ trích dẫn mở sáng ngay đoạn gốc'],
          ],
        },
        note: 'Thực hành kiểm chứng nguồn trên Lab L08.',
      },
      {
        kicker: 'Buổi 5 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P5)',
        takeaway: 'Hoàn thiện Thư viện 10 Prompt R-C-T-I-F và Sổ tay pháp lý Gemini Notebook (≥ 5 văn bản PDF).',
        bullets: ['Thực hành chi tiết theo 5 mức độ sử dụng AI ở phần dưới trang.'],
        levels: {
          MN: 'Nạp Điều lệ MN, TT 51/2020, QĐ 3276, Luật 91/2025; viết 10 Prompt quản lý bán trú & tin Zalo OA.',
          TH: 'Nạp TT 15/2026, TT 27 (TT 89/2026), TT 70/2026, TT 18, TT 02; viết 10 Prompt bồi dưỡng GV & nhận xét học bạ.',
          THCS: 'Nạp TT 15/2026, TT 22 (TT 89/2026), TT 70/2026, Nội quy; truy vấn xét lên lớp & số hóa biên bản họp.',
          THPT: 'Nạp TT 15/2026, TT 22 (TT 89/2026), Quy chế thi TN, TT 70/2026; phân tích SWOT lập Kế hoạch 2026–2030.',
        },
        note: 'Kiểm tra khả năng bấm vào thẻ trích dẫn gốc trên màn hình của học viên.',
      },
    ],
  },

  b6: {
    surveyTitle: 'Khảo sát nhanh Buổi 6: Phân tích dữ liệu, Khảo thí & AI Skills',
    surveyQuestions: [
      { id: 'q1', label: '1. Giáo viên trường bạn đã dùng công cụ nào để tạo đề và chấm trắc nghiệm tự động?', options: ['LMS / Google Forms / Quizizz', 'Ứng dụng chấm phiếu điện thoại (ZipGrade...)', 'Chưa sử dụng, vẫn chấm tay hoàn toàn'] },
      { id: 'q2', label: '2. Ban Giám hiệu hiện theo dõi phổ điểm và chuyên cần theo cách nào?', options: ['Bảng điều hành tự động (Looker Studio)', 'Tổng hợp thủ công bằng Excel cuối kỳ', 'Chưa có bảng tổng hợp chung'] },
    ],
    aiExercises: [
      ex(1, 'Giáo viên Toán/Lý/Hóa cần tạo câu hỏi trắc nghiệm có công thức LaTeX sắc nét để đưa vào ngân hàng đề.',
        [
          'Bước 1: Nhập Môn học và Chủ đề kiến thức vào ô tham số bên dưới.',
          'Bước 2: Sao chép câu lệnh dán vào Gemini.',
          'Bước 3: Dán mã LaTeX nhận được vào Google Docs/Word/LMS để kiểm tra hiển thị công thức.',
        ],
        [{ key: 'mon', label: 'Môn học', defaultVal: 'Toán lớp 9' }, { key: 'chude', label: 'Chủ đề kiến thức', defaultVal: 'Phương trình bậc hai một ẩn' }],
        'Mẫu câu lệnh Mức 1 – Sinh câu hỏi kèm mã LaTeX',
        `Hãy soạn 03 câu hỏi trắc nghiệm môn {{mon}} về chủ đề "{{chude}}" ở 3 mức độ (Nhận biết, Thông hiểu, Vận dụng). Yêu cầu: Toàn bộ công thức toán học viết bằng mã LaTeX chuẩn đặt trong dấu $...$, kèm đáp án đúng và giải thích ngắn gọn.`,
        'Tổ chuyên môn rà soát độ chính xác của phương án nhiễu và đáp án.'
      ),
      ex(2, 'Giáo viên thiết kế Giáo án số 4C (Context – Challenge – Concept – Conclusion) tích hợp năng lực số Thông tư 02/2025.',
        [
          'Bước 1: Điền Tên bài học và Cấp học vào ô tham số.',
          'Bước 2: Dán khung 4C bên dưới vào Gemini để nhận gợi ý kịch bản dạy học 45 phút.',
          'Bước 3: Gắn thêm đường link thí nghiệm ảo PhET hoặc trò chơi Quizizz phù hợp vào bước 3 & 4.',
        ],
        [P_CAP(), { key: 'baihoc', label: 'Tên bài học', defaultVal: 'Áp suất chất lỏng (KHTN 8)' }],
        'Khung soạn Giáo án 4C (Mức 2)',
        `Thiết kế kịch bản hoạt động dạy học 45 phút cho bài "{{baihoc}}" (cấp {{cap}}) theo mô hình 4C tích hợp Thông tư 02/2025:\n- C1 (Context – 5 phút): Tình huống thực tế khơi gợi hứng thú.\n- C2 (Challenge – 12 phút): Câu hỏi mở thảo luận nhóm phân hóa 2 mức độ.\n- C3 (Concept – 18 phút): Hệ thống kiến thức cốt lõi kết hợp thí nghiệm ảo/mô phỏng.\n- C4 (Conclusion – 10 phút): Trò chơi củng cố nhanh và giao nhiệm vụ trên LMS.\nĐịnh dạng: Bảng 4 cột (Hoạt động – Thời gian – Công cụ số – Sản phẩm học sinh).`,
        'Bảo đảm công cụ số giúp học sinh hiểu sâu bản chất, không lạm dụng trình chiếu.'
      ),
      ex(3, 'Ẩn danh bảng điểm Excel/CSV và kết nối Google Looker Studio tạo Dashboard theo dõi chất lượng tự động.',
        [
          'Bước 1: Mở tệp bảng điểm trên Google Sheets -> Xóa cột Họ tên, SĐT, CCCD; thay bằng cột Mã HS (HS_9A_01).',
          'Bước 2: Đảm bảo dòng 1 là tiêu đề duy nhất (Khối, Lớp, Môn, Điểm, Kỳ), không gộp ô.',
          'Bước 3: Vào lookerstudio.google.com -> Tạo -> Báo cáo -> Kết nối Google Sheets.',
          'Bước 4: Kéo thả 2 Scorecard (Sĩ số, Điểm TB), 1 Biểu đồ cột theo Lớp, 1 Bộ lọc theo Môn học.',
        ],
        [P_TRUONG(), { key: 'nguong', label: 'Ngưỡng điểm cảnh báo', defaultVal: '5.0' }],
        'Khung chuẩn hóa bảng phẳng & Prompt phân tích ẩn danh (Mức 3)',
        `[CẤU TRÚC BẢNG PHẲNG CHUẨN TRÊN GOOGLE SHEETS – {{truong}}]\nMa_HS | Khoi | Lop | Mon_Hoc | Diem_TB | So_Buoi_Nghi\nHS_9A_01 | 9 | 9A1 | Toán | 7.5 | 0\n\n[CÂU LỆNH PHÂN TÍCH KHI NẠP TỆP CSV ĐÃ ẨN DANH LÊN GEMINI]\n"Từ tệp điểm đã ẩn danh này, hãy: (1) Tính điểm TB và độ lệch chuẩn theo từng lớp; (2) Chỉ ra 02 lớp có phổ điểm lệch chuẩn nhất; (3) Liệt kê các mã HS có điểm dưới {{nguong}} ở từ 2 môn trở lên để tổ chuyên môn lên kế hoạch phụ đạo."`,
        'Kiểm tra lại tệp CSV một lần nữa để chắc chắn không còn cột Họ tên thật.'
      ),
      ex(4, 'Đóng gói 01 Kỹ năng AI (AI Skill) chuẩn 4 thành phần và kiểm thử chéo (Stress Testing).',
        [
          'Bước 1: Chọn 1 tác vụ lặp lại nhiều nhất của cấp học (VD: Viết nhận xét học bạ hoặc Tạo ma trận đề).',
          'Bước 2: Tùy chỉnh tham số bên dưới và dán khung 4 thành phần vào Gemini Gem.',
          'Bước 3: Kiểm thử 5 tình huống (3 tình huống chuẩn, 1 thiếu dữ liệu, 1 ngoài phạm vi).',
        ],
        [P_CAP(), { key: 'ten_skill', label: 'Tên AI Skill', defaultVal: 'Trợ lý lập Ma trận & Đề kiểm tra phân hóa' }],
        'Khung đặc tả AI Skill 4 thành phần (Mức 4)',
        `# 1. TRIGGER (Phạm vi kích hoạt)\nTên kỹ năng: {{ten_skill}} (dành cho cấp {{cap}}). Kích hoạt khi giáo viên nhập Tên môn, Khối lớp và Chủ đề kiểm tra.\n\n# 2. SOP (Quy trình 4 bước)\n- B1: Đọc yêu cầu về môn học, khối lớp và thời lượng kiểm tra.\n- B2: Lập Bảng Ma trận 4 mức độ nhận thức theo quy định.\n- B3: Sinh câu hỏi (ưu tiên tình huống thực tiễn hạn chế gian lận AI theo Chỉ thị 37/CT-TTg) kèm mã LaTeX nếu cần.\n- B4: Xuất kèm Rubric/Hướng dẫn chấm chi tiết.\n\n# 3. KNOWLEDGE\nChương trình GDPT 2018, Thông tư 02/2025, quy chế đánh giá hiện hành (TT 27/TT 22 sửa bởi TT 89/2026).\n\n# 4. GUARDRAILS\nKhông tạo câu hỏi mang tính đánh đố, sai kiến thức khoa học; nhắc giáo viên thẩm định lại toàn bộ đáp án trước khi sử dụng.`,
        'Đổi chéo đường dẫn AI Skill cho nhóm bên cạnh kiểm thử đủ 5 tình huống.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI thực hiện chu trình Khảo thí thông minh khép kín sau kiểm tra định kỳ.',
        [
          'Bước 1: Nhập Tên kỳ kiểm tra và Khối lớp vào ô tham số.',
          'Bước 2: Tác tử 1 phân tích phổ điểm ẩn danh và tìm các câu hỏi có tỷ lệ sai trên 50%.',
          'Bước 3: Tác tử 2 sinh bộ 5 bài tập củng cố đúng vào chuyên đề học sinh hay sai; Tác tử 3 soạn báo cáo cho BGH.',
        ],
        [P_TRUONG(), { key: 'kythi', label: 'Kỳ kiểm tra', defaultVal: 'Kiểm tra giữa kỳ II môn Toán khối 9' }],
        'Quy trình 3 Tác tử AI (Mức 5) – Phân tích & Bồi dưỡng sau kiểm tra',
        `[TÁC TỬ 1 – CHẨN ĐOÁN LỖ HỔNG KIẾN THỨC]\nTừ bảng thống kê tỷ lệ trả lời đúng/sai từng câu (đã ẩn danh) của "{{kythi}}" tại {{truong}}, hãy chỉ ra 03 chuyên đề học sinh sai nhiều nhất và nhóm mã HS cần hỗ trợ.\n\n[TÁC TỬ 2 – SINH BÀI TẬP BỔ TRỢ PHÂN HÓA]\nTạo bộ 05 bài tập củng cố đi từ cơ bản đến thông hiểu cho đúng 03 chuyên đề yếu mà Tác tử 1 vừa phát hiện.\n\n[TÁC TỬ 3 – TỔNG HỢP BÁO CÁO CHUYÊN MÔN]\nViết đoạn nhận xét ngắn gọn (150 từ) trình Ban Giám hiệu về kết quả phổ điểm và giải pháp phụ đạo 2 tuần tới.`,
        'Tổ chuyên môn kiểm tra lại lời giải bộ 5 bài tập bổ trợ trước khi giao lên LMS.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 6 · Slide 1 / 6',
        title: 'Đổi mới thiết kế bài dạy số theo mô hình 4C & Cộng đồng PLC',
        takeaway: 'Công nghệ phục vụ cho học sinh kiến tạo tri thức, không phải để thầy cô trình chiếu dày đặc chữ.',
        bullets: [
          'C1 Context (Bối cảnh hóa) -> C2 Challenge (Thử thách 4C) -> C3 Concept (Kiến tạo với PhET/GeoGebra) -> C4 Conclusion (Củng cố Quizizz/LMS).',
          'Quản trị Kho học liệu số dùng chung (Khối -> Môn -> Tuần) và sinh hoạt PLC chia sẻ 15 phút mỗi buổi.',
        ],
        note: 'Nhấn mạnh cơ chế kế thừa học liệu qua từng năm để giảm tải cho giáo viên.',
      },
      {
        kicker: 'Buổi 6 · Slide 2 / 6',
        title: 'Quy trình 04 bước Khảo thí thông minh (TT 89/2026 & Chỉ thị 37)',
        takeaway: 'Tăng cường câu hỏi vận dụng thực tiễn để chống gian lận AI theo Chỉ thị 37/CT-TTg.',
        bullets: [
          'B1: AI lập Ma trận & Bản đặc tả 4 mức độ nhận thức.',
          'B2: Sinh ngân hàng câu hỏi phân hóa + xuất mã LaTeX cho Toán, Lý, Hóa.',
          'B3: Tổ chuyên môn thẩm định tính chính xác khoa học và chốt Rubric chấm.',
          'B4: Kiểm tra trên máy tính (kèm phương án dự phòng Đ15 TT 89/2026) hoặc ZipGrade; AI thống kê lỗ hổng kiến thức.',
        ],
        note: 'Thực hành sinh ma trận đề trên Lab L09.',
      },
      {
        kicker: 'Buổi 6 · Slide 3 / 6',
        title: 'Phân tích dữ liệu giáo dục 04 cấp độ & Quy trình ẩn danh CSV',
        takeaway: 'Luôn chuyển bảng điểm thành bảng phẳng và ẩn danh (HS_8A_01) trước khi đưa vào AI.',
        bullets: [
          'Cấp 1 Mô tả (Chuyện gì đã xảy ra?) -> Cấp 2 Chẩn đoán (Tại sao?) -> Cấp 3 Dự báo (Điều gì có thể xảy ra?) -> Cấp 4 Đề xuất hành động (Cần làm gì?).',
          '4 bước phân tích an toàn: Chuẩn hóa & Ẩn danh -> Nạp kiểm tra ngoại lai -> Đặt lệnh phân tích -> Kiểm chứng lại bằng Excel/Sheets.',
        ],
        note: 'Thực hành phân tích bảng điểm ẩn danh.',
      },
      {
        kicker: 'Buổi 6 · Slide 4 / 6',
        title: 'Thiết kế Dashboard quản trị tự động trên Google Looker Studio',
        takeaway: 'Kết nối Sheets với Looker Studio giúp Ban Giám hiệu theo dõi chất lượng thời gian thực.',
        bullets: [
          'Chọn đúng biểu đồ: Scorecard (KPI tổng) – Cột/Thanh (So sánh lớp/tổ) – Đường (Xu hướng 35 tuần) – Vành khuyên (Tỷ trọng) – Bảng màu (Cảnh báo ngưỡng).',
          '5 bước tạo: Dữ liệu phẳng Sheets -> Kết nối Looker Studio -> Bố cục Tổng quan đến Chi tiết -> Thêm bộ lọc -> Chia sẻ quyền Chỉ xem.',
        ],
        note: 'Thực hành thiết kế trên Lab L10.',
      },
      {
        kicker: 'Buổi 6 · Slide 5 / 6',
        title: 'Kiến trúc Kỹ năng AI (AI Skills) 04 thành phần & 05 bước đóng gói',
        takeaway: 'Đóng gói quy trình chuẩn (SOP) và biểu mẫu thành trợ lý dùng chung toàn trường mà không cần viết code.',
        bullets: [
          '4 thành phần: Trigger (Phạm vi kích hoạt) – SOP (Các bước xử lý) – Knowledge (Quy chế, thông tư đính kèm) – Guardrails (Rào cản an toàn).',
          '5 bước: Chọn việc lặp lại cao -> Chuẩn hóa tài nguyên ẩn danh -> Viết SOP -> Kiểm thử 5 tình huống -> Đóng gói & Bàn giao.',
        ],
        note: 'Thực hành đóng gói trên Lab L11.',
      },
      {
        kicker: 'Buổi 6 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Sản phẩm P6)',
        takeaway: 'Hoàn thiện 01 Dashboard Looker Studio ẩn danh 100% và 01 AI Skill đã kiểm thử chéo.',
        bullets: ['Thực hành chi tiết theo 5 mức độ sử dụng AI ở phần dưới trang.'],
        levels: {
          MN: 'Dashboard khảo sát hài lòng PH & dinh dưỡng (ẩn danh); AI Skill gợi ý hoạt động Chơi mà học không màn hình.',
          TH: 'Dashboard phổ điểm Toán–Tiếng Việt; AI Skill hỗ trợ viết nhận xét học bạ tích cực theo TT 27/2020.',
          THCS: 'Dashboard so sánh chất lượng lớp/môn & cảnh báo HS dưới 5.0; AI Skill rà soát NĐ 30 hoặc tạo ma trận đề.',
          THPT: 'Dashboard điểm thi thử TN THPT theo tổ hợp môn; AI Skill tư vấn chọn tổ hợp môn lớp 10 hoặc tâm lý sơ cấp.',
        },
        note: 'Các nhóm đổi chéo đường dẫn AI Skill để kiểm thử rào cản an toàn (Guardrails).',
      },
    ],
  },

  b7: {
    surveyTitle: 'Khảo sát nhanh Buổi 7: Hiện trạng hạ tầng và mô hình dạy học số',
    surveyQuestions: [
      { id: 'q1', label: '1. Hệ thống mạng Wi-Fi tại các phòng học hiện đáp ứng mức độ nào?', options: ['Ổn định cho cả lớp cùng truy cập', 'Chỉ ổn định tại khu vực văn phòng', 'Thường xuyên gián đoạn giờ cao điểm'] },
      { id: 'q2', label: '2. Nhà trường đã thống nhất sử dụng một nền tảng LMS chung toàn trường chưa?', options: ['Đã thống nhất 1 nền tảng (Classroom/Teams/Moodle)', 'Mỗi giáo viên dùng một ứng dụng khác nhau', 'Chưa triển khai LMS'] },
    ],
    aiExercises: [
      ex(1, 'Hiệu trưởng tìm hiểu cách tích hợp Khung nội dung giáo dục AI (QĐ 2422/QĐ-BGDĐT: 12 tiết/năm) vào kế hoạch nhà trường.',
        [
          'Bước 1: Nhập Cấp học vào ô tham số.',
          'Bước 2: Sao chép câu lệnh dán vào Gemini hoặc Sổ tay NotebookLM.',
          'Bước 3: Đối chiếu với Thông tư 02/2025 và CV 3456/BGDĐT-GDPT.',
        ],
        [P_CAP()],
        'Mẫu câu lệnh Mức 1 – Gợi ý lồng ghép QĐ 2422',
        `Hãy gợi ý phương án phân bổ 12 tiết/lớp/năm học theo Khung nội dung giáo dục AI (QĐ 2422/QĐ-BGDĐT) cho cấp {{cap}} thông qua: (1) Tích hợp môn Tin học/Công nghệ; (2) Hoạt động trải nghiệm; (3) Câu lạc bộ STEM/AI, bảo đảm phù hợp tâm sinh lý lứa tuổi.`,
        'Đối chiếu với phụ lục chính thức của QĐ 2422/QĐ-BGDĐT (18/8/2026).'
      ),
      ex(2, 'Phó Hiệu trưởng soạn Bộ quy tắc liêm chính học thuật và sử dụng AI có trách nhiệm dành cho học sinh.',
        [
          'Bước 1: Tùy chỉnh Tên trường và Cấp học.',
          'Bước 2: Dán khung soạn thảo vào AI để tạo bản quy tắc ngắn gọn, dễ nhớ dán tại các lớp học.',
          'Bước 3: Rà soát khớp với Điều 38 Thông tư 15/2026 và Chỉ thị 37/CT-TTg.',
        ],
        [P_TRUONG(), P_CAP()],
        'Khung soạn thảo Mức 2 – Quy tắc AI cho học sinh',
        `Soạn "Bộ 04 quy tắc sử dụng AI có trách nhiệm" cho học sinh {{truong}} (cấp {{cap}}):\n1. AI là gia sư hỗ trợ hiểu bài, không dùng AI làm thay bài tập nộp lấy điểm.\n2. Luôn đối chiếu thông tin từ AI với sách giáo khoa.\n3. Ghi rõ nguồn nếu có sử dụng AI hỗ trợ làm sản phẩm dự án.\n4. Tuân thủ Điều 38 TT 15/2026 (không tự ý dùng điện thoại trong giờ học) và nghiêm cấm tạo ảnh/video bôi nhọ người khác.\nNgôn ngữ thân thiện, tích cực, dưới 180 từ.`,
        'Lấy ý kiến góp ý của Đoàn/Đội và Hội đồng sư phạm trước khi ban hành.'
      ),
      ex(3, 'Chẩn đoán 04 trụ cột Lớp học thông minh và thiết lập Phiếu dự giờ 20 điểm trên bảng tính.',
        [
          'Bước 1: Mở Lab L12 hoặc Google Sheets, chấm điểm hiện trạng 4 trụ cột (Hạ tầng – LMS – Học liệu – Sư phạm số).',
          'Bước 2: Dán bảng Phiếu dự giờ 20 điểm bên dưới vào Google Forms/Sheets cho Tổ trưởng dùng khi dự giờ.',
          'Bước 3: Dùng công thức =SUM() tính tự động tổng điểm 6 tiêu chí.',
        ],
        [P_TRUONG(), P_CAP()],
        'Khung Phiếu dự giờ CNTT & AI 20 điểm (Mức 3)',
        `[PHIẾU DỰ GIỜ TIẾT DẠY ỨNG DỤNG CNTT & AI – {{truong}} ({{cap}})]\n1. Kế hoạch bài dạy 4C rõ mục tiêu năng lực số TT 02/2025 (Tối đa 3.0đ)\n2. Học liệu số/AI chính xác khoa học, đúng bản quyền (Tối đa 3.0đ)\n3. Hoạt động giúp HS chủ động khám phá, hợp tác, phản biện (Tối đa 5.0đ)\n4. Kiểm soát thời lượng màn hình hợp lý & hướng dẫn dùng AI an toàn (Tối đa 3.0đ)\n5. Ứng dụng khảo thí số phản hồi kịp thời mức độ hiểu bài (Tối đa 3.0đ)\n6. Giáo viên làm chủ thiết bị và có phương án dự phòng khi mất mạng (Tối đa 3.0đ)\n\n[CÔNG THỨC XẾP LOẠI TỰ ĐỘNG TRÊN SHEETS]\n=IF(SUM(B2:B7)>=17, "Tốt", IF(SUM(B2:B7)>=13, "Khá", "Cần góp ý điều chỉnh"))`,
        'Thử nghiệm dự giờ 1 tiết mẫu và điều chỉnh lại ngôn từ tiêu chí cho sát đặc thù môn học.'
      ),
      ex(4, 'Đóng gói Trợ lý AI hỗ trợ Tổ chuyên môn lựa chọn công cụ mô phỏng và đổi mới phương pháp dạy học.',
        [
          'Bước 1: Tạo Gem với khung 4 thành phần bên dưới.',
          'Bước 2: Nhập Tên môn học và Nội dung bài dạy khó hình dung (VD: Mạch điện, Cấu tạo nguyên tử).',
          'Bước 3: Nhận gợi ý công cụ miễn phí (PhET, GeoGebra) và câu hỏi tương tác 4C.',
        ],
        [P_CAP(), { key: 'mon', label: 'Môn học', defaultVal: 'Khoa học tự nhiên' }],
        'Khung AI Skill (Mức 4) – Tư vấn học liệu mô phỏng & Sư phạm số',
        `# 1. TRIGGER\nTư vấn công cụ mô phỏng miễn phí và cách tổ chức hoạt động tương tác cho giáo viên môn {{mon}} cấp {{cap}}.\n\n# 2. SOP 3 BƯỚC\n- B1: Tiếp nhận tên bài học và phần kiến thức trừu tượng học sinh hay nhầm lẫn.\n- B2: Đề xuất tối đa 02 công cụ miễn phí phù hợp (PhET, GeoGebra, bản đồ số...) kèm cách cho học sinh tự thao tác.\n- B3: Gợi ý 02 câu hỏi kiểm tra nhanh mức độ hiểu bài cuối tiết.\n\n# 4. GUARDRAILS\nKhông đề xuất phần mềm thu phí đắt tiền hoặc nhồi nhét quá 2 công cụ trong 1 tiết 45 phút.`,
        'Giáo viên mở thử công cụ mô phỏng được gợi ý để kiểm tra tính tương thích trước khi lên lớp.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI hoạch định lộ trình Trường học thông minh 03 giai đoạn (05 năm).',
        [
          'Bước 1: Nhập Tên trường, Mức độ CĐS hiện tại và Ngân sách dự kiến.',
          'Bước 2: Tác tử 1 chẩn đoán điểm nghẽn 4 trụ cột; Tác tử 2 lập lộ trình 3 giai đoạn (Năm 1 – Năm 2–3 – Năm 4–5).',
          'Bước 3: Tác tử 3 rà soát 4 sai lầm đầu tư cần tránh.',
        ],
        [P_TRUONG(), { key: 'muc', label: 'Mức CĐS hiện tại', defaultVal: 'Mức 1 lên Mức 2' }],
        'Quy trình 3 Tác tử AI (Mức 5) – Hoạch định lộ trình 5 năm',
        `[TÁC TỬ 1 – CHẨN ĐOÁN 4 TRỤ CỘT]\nĐánh giá hiện trạng chuyển đổi số của {{truong}} (đang ở {{muc}}) trên 4 trụ cột: Hạ tầng Wi-Fi, LMS, Học liệu số, Năng lực GV.\n\n[TÁC TỬ 2 – LỘ TRÌNH PHÂN KỲ 3 GIAI ĐOẠN (5 NĂM)]\nThiết kế lộ trình 5 năm hợp lý cho {{truong}}: GĐ 1 (Năm 1: Chuẩn hóa nền tảng & dữ liệu sạch) – GĐ 2 (Năm 2–3: Phòng thông minh dùng chung & Khảo thí số) – GĐ 3 (Năm 4–5: Nhân rộng đạt Mức 3).\n\n[TÁC TỬ 3 – KIỂM TRA RỦI RO ĐẦU TƯ]\nRà soát lộ trình của Tác tử 2 để phòng tránh 4 sai lầm: đầu tư ngược quy trình, phần mềm rời rạc, thiếu phí bảo trì, biến giờ học thành trình diễn.`,
        'Ban Giám hiệu đối chiếu lộ trình với kế hoạch đầu tư công và nguồn lực địa phương.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 7 · Slide 1 / 6',
        title: 'Tích hợp Giáo dục số (TT 02/2025) & Giáo dục AI (QĐ 2422)',
        takeaway: 'Triển khai qua 3 phương thức: Tích hợp môn học – Trải nghiệm 12 tiết AI/năm – CLB STEM/Robotics.',
        bullets: [
          '4 mạch năng lực AI: Hiểu biết cơ bản – Hỗ trợ học tập thông minh – Tư duy phản biện & kiểm chứng – Đạo đức & liêm chính.',
          'Mô hình tổ chức hiệu quả: Học tập kết hợp (Blended) – Lớp học đảo ngược (Flipped) – Dự án STEM/STEAM tích hợp AI.',
        ],
        note: 'Liên hệ CV 3456/BGDĐT-GDPT (lớp 10–12 hướng tới bậc Nâng cao 1).',
      },
      {
        kicker: 'Buổi 7 · Slide 2 / 6',
        title: 'Lộ trình giáo dục số & AI phù hợp tâm sinh lý 04 cấp học',
        takeaway: 'Thiết kế đúng độ tuổi để bảo vệ thị giác, thể chất và tâm lý học sinh.',
        bullets: ['Không áp dụng đồng loạt một mức tiếp xúc màn hình cho mọi lứa tuổi.'],
        table: {
          headers: ['Cấp học', 'Mục tiêu trọng tâm', 'Hình thức & Giới hạn màn hình'],
          rows: [
            ['Mầm non (3–6t)', 'Vận động, ngôn ngữ, trải nghiệm trực tiếp', 'Chỉ GVMN dùng làm học liệu; không cho trẻ xem màn hình kéo dài'],
            ['Tiểu học (L1–5)', 'Làm quen an toàn, văn minh mạng', 'Tin học (từ lớp 3), Công nghệ; ngừa nghiện game/video ngắn'],
            ['THCS (L6–9)', 'Hợp tác số, thí nghiệm ảo, làm quen AI', 'Dự án LMS, PhET, CLB STEM; chống tin giả & bắt nạt mạng'],
            ['THPT (L10–12)', 'Làm chủ AI trong NCKH & hướng nghiệp', 'Tự học, lập trình, dự án AI; kiểm soát chặt liêm chính học thuật'],
          ],
        },
        note: 'Nhắc lại Điều 38 TT 15/2026 về kỷ luật dùng điện thoại trong giờ học.',
      },
      {
        kicker: 'Buổi 7 · Slide 3 / 6',
        title: 'Quản trị rủi ro sư phạm & Liêm chính học thuật (Chỉ thị 37/CT-TTg)',
        takeaway: 'AI là gia sư hỗ trợ hiểu bài, không phải người làm thay; đổi mới đánh giá theo quá trình và vấn đáp.',
        bullets: [
          '4 nguyên tắc cho HS: Không sao chép nộp bài – Kiểm chứng qua SGK – Minh bạch trích dẫn AI – Kỷ luật thiết bị & tôn trọng nhân phẩm.',
          'Giải pháp ra đề: Chuyển sang bài tập gắn bối cảnh địa phương, vấn đáp nhanh 2–3 phút, dùng AI Skill khóa phạm vi kiến thức để HS tự ôn.',
        ],
        note: 'Nhấn mạnh Chỉ thị 37/CT-TTg (20/10/2026) về chống gian lận thi cử bằng AI.',
      },
      {
        kicker: 'Buổi 7 · Slide 4 / 6',
        title: 'Kiến trúc Trường học thông minh & 04 trụ cột Lớp học thông minh',
        takeaway: 'Thiếu 1 trong 4 trụ cột, phòng học thông minh sẽ trở thành phòng trình chiếu đắt tiền kém hiệu quả.',
        bullets: [
          'Trụ cột 1: Hạ tầng thiết bị & Wi-Fi (chịu tải 40–50 máy/phòng; mô hình Shared Lab dùng chung).',
          'Trụ cột 2: Nền tảng LMS thống nhất toàn trường (tích hợp đăng nhập một lần SSO).',
          'Trụ cột 3: Kho học liệu mở (PhET, GeoGebra) & Thư viện AI Skills đã kiểm duyệt.',
          'Trụ cột 4: Sư phạm số tích cực (Thầy thiết kế – Trò kiến tạo) & Quản trị.',
        ],
        note: 'Phân tích kỹ 4 sai lầm đầu tư: Ngược quy trình – Phần mềm rời rạc – Quên phí bảo trì – Biến giờ học thành trình diễn.',
      },
      {
        kicker: 'Buổi 7 · Slide 5 / 6',
        title: 'Lộ trình 03 giai đoạn (5 năm) & Phiếu dự giờ số (20 điểm)',
        takeaway: 'Chấm điểm tiết dạy dựa trên mức độ học sinh hiểu sâu và tương tác, không dựa trên số phần mềm phô diễn.',
        bullets: [
          'Lộ trình 5 năm: Năm 1 (Hạ tầng Wi-Fi, dữ liệu sạch, 100% GV biết AI cơ bản) -> Năm 2–3 (Phòng dùng chung, khảo thí số, Dashboard) -> Năm 4–5 (Nhân rộng đạt Mức 3).',
          'Trọng số dự giờ: 35% Tương tác & chủ động HS – 30% Phù hợp sư phạm – 20% Chính xác & bản quyền – 15% Dẫn dắt cảm xúc của GV.',
        ],
        note: 'Thực hành chẩn đoán 4 trụ cột trên Lab L12.',
      },
      {
        kicker: 'Buổi 7 · Slide 6 / 6',
        title: 'Thực hành phân hóa 04 cấp học (Hiệu chỉnh Phiếu dự giờ)',
        takeaway: 'Hiệu chỉnh Phiếu dự giờ số 20 điểm và phương án đầu tư 4 trụ cột sát thực tế cấp học.',
        bullets: ['Thực hành chi tiết theo 5 mức độ sử dụng AI ở phần dưới trang.'],
        levels: {
          MN: 'Hiệu chỉnh phiếu quan sát hoạt động Chơi mà học có học liệu số hỗ trợ GVMN, kiểm soát thời lượng màn hình.',
          TH: 'Phương án phòng tương tác dùng chung 5 khối; hiệu chỉnh Phiếu dự giờ tích hợp năng lực số Tiểu học.',
          THCS: 'Đánh giá 4 trụ cột cho KHTN/Toán/Ngữ văn (thí nghiệm ảo PhET); hoàn thiện Phiếu dự giờ 4C.',
          THPT: 'Hoạch định nâng cấp hạ tầng đạt Mức 3 QĐ 4725; Phiếu dự giờ đánh giá tư duy phản biện khi dùng AI.',
        },
        note: 'Chuẩn bị số liệu hạ tầng để bước sang Workshop Buổi 8.',
      },
    ],
  },

  b8: {
    surveyTitle: 'Khảo sát đánh giá mức độ sẵn sàng hoàn thiện Đề án & Portfolio',
    surveyQuestions: [
      { id: 'q1', label: '1. Thầy cô đã hoàn thành bao nhiêu sản phẩm từ SP 1 đến SP 6?', options: ['Đã đủ cả 6 sản phẩm', 'Đã xong 4–5 sản phẩm', 'Dưới 4 sản phẩm'] },
      { id: 'q2', label: '2. Phần nào trong Đề án 2026–2030 cần được giảng viên góp ý thêm?', options: ['Viết mục tiêu SMART đo lường được', 'Dự toán kinh phí & Lộ trình 5 năm', 'Biện pháp bảo vệ dữ liệu theo Luật 91/2025', 'Bảng phân công RACI'] },
    ],
    aiExercises: [
      ex(1, 'Kiểm tra danh mục văn bản pháp lý cần trích dẫn trong Phần I Đề án theo đúng cấp học.',
        [
          'Bước 1: Chọn Cấp học trong tham số bên dưới.',
          'Bước 2: Sao chép câu lệnh dán vào Sổ tay Gemini Notebook (hoặc Gemini).',
          'Bước 3: Đối chiếu lại với Kho văn bản pháp quy của khóa học trước khi đưa vào Đề án.',
        ],
        [P_CAP()],
        'Mẫu câu lệnh Mức 1 – Rà soát căn cứ pháp lý Đề án',
        `Liệt kê đầy đủ và chính xác số hiệu, năm ban hành các văn bản pháp quy còn hiệu lực đến cuối năm 2026 dùng làm căn cứ xây dựng Đề án Chuyển đổi số & AI cho trường cấp {{cap}} (gồm: Nghị quyết 57, Điều lệ trường, Khung năng lực số GV & HS, Học bạ số, Đánh giá HS, Bộ chỉ số CĐS và Luật Bảo vệ dữ liệu cá nhân).`,
        'Kiểm tra tuyệt đối không trích nhầm Nghị định 13/2023 (đã hết hiệu lực từ 01/01/2026).'
      ),
      ex(2, 'Chuyển đổi các mục tiêu viết chung chung trong dự thảo Đề án sang chuẩn SMART đo lường được.',
        [
          'Bước 1: Điền Tên trường và 1 câu mục tiêu cũ còn chung chung vào ô tham số.',
          'Bước 2: Dán mẫu vào Gemini để viết lại theo 5 tiêu chí SMART.',
          'Bước 3: Chọn các con số khả thi với thực tế nhân lực và tài chính của trường mình.',
        ],
        [P_TRUONG(), { key: 'muctieu', label: 'Mục tiêu chung chung cần sửa', defaultVal: 'Đẩy mạnh ứng dụng CNTT và chuyển đổi số trong quản lý và dạy học' }],
        'Khung chuyển đổi Mục tiêu SMART (Mức 2)',
        `Hãy chuyển mục tiêu chung chung sau của {{truong}}: "{{muctieu}}" thành 03 mục tiêu cụ thể đạt chuẩn SMART (Specific – Measurable – Achievable – Relevant – Time-bound) cho giai đoạn 2026–2028.\nYêu cầu: Mỗi mục tiêu phải gắn với tỷ lệ % hoặc số lượng sản phẩm cụ thể (VD: 100% học bạ số, bỏ sổ giấy theo TT 15/2026, số AI Skills nội bộ) và mốc ngày hoàn thành rõ ràng.`,
        'Bảo đảm mọi chỉ tiêu đều đo được bằng dữ liệu từ hệ thống phần mềm.'
      ),
      ex(3, 'Lập bảng Dự toán kinh phí phân kỳ 3 giai đoạn (5 năm) trên Excel/Sheets và rà soát Checklist Portfolio.',
        [
          'Bước 1: Tạo bảng tính gồm 3 nhóm chi: (1) Hạ tầng & Wi-Fi; (2) Phần mềm & Bản quyền; (3) Bồi dưỡng & Khen thưởng.',
          'Bước 2: Phân bổ cột theo Năm 1, Năm 2–3, Năm 4–5 và cột Nguồn vốn (Ngân sách / Xã hội hóa / Miễn phí).',
          'Bước 3: Dùng công thức =SUM() tính tổng từng giai đoạn và kiểm tra đủ 7 sản phẩm trên mục Hồ sơ sản phẩm.',
        ],
        [P_TRUONG(), { key: 'ngansach', label: 'Dự kiến kinh phí Năm 1', defaultVal: '120 triệu đồng' }],
        'Khung bảng Dự toán phân kỳ (Mức 3) – Google Sheets / Excel',
        `[BẢNG DỰ TOÁN PHÂN KỲ – {{truong}}]\nHạng mục chi | Năm 1 (Nền tảng) | Năm 2–3 (Thí điểm) | Năm 4–5 (Nhân rộng) | Nguồn vốn\n1. Nâng cấp Internet & Wi-Fi phòng học | ... | ... | ... | Ngân sách thường xuyên\n2. Phần mềm SIS, Chữ ký số từ xa, Diệt virus | ... | ... | ... | Ngân sách\n3. Phòng học thông minh / STEM dùng chung | 0 | ... | ... | Ngân sách + XHH hợp pháp\n4. Bồi dưỡng GV & Khen thưởng Tổ nòng cốt | ... | ... | ... | Chi thường xuyên\n5. Google Workspace, NotebookLM, Looker Studio | 0 đ | 0 đ | 0 đ | Tài khoản giáo dục miễn phí\n\nGhi chú: Tổng dự toán Năm 1 cân đối trong mức {{ngansach}}.`,
        'Kiểm tra tỷ lệ chi cho bồi dưỡng con người và bảo trì phần mềm không bị bỏ sót.'
      ),
      ex(4, 'Đóng gói Trợ lý AI phản biện chéo bản dự thảo Đề án dựa trên Rubric chấm điểm (60% tổng kết).',
        [
          'Bước 1: Tạo Gem với khung 4 thành phần bên dưới (đã gắn sẵn 4 tiêu chí chấm điểm).',
          'Bước 2: Dán toàn bộ bản dự thảo Đề án của trường bạn (đã ẩn thông tin nhạy cảm).',
          'Bước 3: Chỉnh sửa ngay những điểm bị AI chấm điểm thấp trước khi nộp lên LMS.',
        ],
        [P_TRUONG(), P_CAP()],
        'Khung AI Skill (Mức 4) – Hội đồng phản biện Đề án',
        `# 1. TRIGGER\nĐóng vai Hội đồng thẩm định khóa bồi dưỡng NAEM chấm phản biện dự thảo Đề án CĐS & AI (2026–2030) của {{truong}} (cấp {{cap}}).\n\n# 2. SOP CHẤM ĐIỂM THEO RUBRIC\nĐánh giá bản dự thảo theo đúng 4 tiêu chí (thang 10 điểm):\n- Tiêu chí 1 (20%): Căn cứ pháp lý 2026 & đặc thù cấp học.\n- Tiêu chí 2 (35%): Mục tiêu SMART & giải pháp giảm tải sổ giấy.\n- Tiêu chí 3 (30%): Tính khả thi tài chính & bảo vệ DLCN (Luật 91/2025).\n- Tiêu chí 4 (15%): Thể thức, bảng biểu khoa học.\nXuất: Điểm dự kiến từng mục + 03 điểm yếu cần sửa ngay trước khi nộp.\n\n# 4. GUARDRAILS\nChấm khách quan, chỉ ra lỗi cụ thể thay vì khen chung chung.`,
        'Đối chiếu góp ý của AI với góp ý trực tiếp của giảng viên tại lớp.'
      ),
      ex(5, 'Phối hợp nhiều tác tử AI hoàn thiện trọn bộ hồ sơ Đề án và bài trình bày 5 phút trước hội đồng.',
        [
          'Bước 1: Nhập Tên trường và Cấp học vào ô tham số.',
          'Bước 2: Tác tử 1 kiểm tra tính nhất quán giữa Mục tiêu SMART, RACI và Dự toán.',
          'Bước 3: Tác tử 2 bổ sung Ma trận quản trị rủi ro Luật 91/2025; Tác tử 3 tóm tắt thành kịch bản thuyết trình 5 phút.',
        ],
        [P_TRUONG(), P_CAP()],
        'Quy trình 3 Tác tử AI (Mức 5) – Hoàn thiện & Bảo vệ Đề án',
        `[TÁC TỬ 1 – RÀ SOÁT LOGIC TOÀN ĐỀ ÁN]\nKiểm tra sự ăn khớp giữa Phần II (Mục tiêu SMART), Phần IV (Lộ trình) và Phần V (Bảng RACI) trong dự thảo Đề án của {{truong}} (cấp {{cap}}). Chỉ ra mục tiêu nào chưa có giải pháp hoặc người chịu trách nhiệm tương ứng.\n\n[TÁC TỬ 2 – HOÀN THIỆN QUẢN TRỊ RỦI RO]\nBổ sung bảng 4 rủi ro bắt buộc cho Phần VI: Rò rỉ DLCN (Luật 91/2025, NĐ 356/2025), Mất mạng khi thi (Đ15 TT 89/2026), Tâm lý ngại thay đổi (ADKAR), Lạm dụng màn hình.\n\n[TÁC TỬ 3 – KỊCH BẢN TRÌNH BÀY 5 PHÚT]\nTóm tắt Đề án thành bài trình bày 5 phút (gồm: Thực trạng nổi bật – 3 mục tiêu đột phá – 1 giải pháp giảm tải tâm đắc nhất).`,
        'Kiểm tra đủ 7 sản phẩm Portfolio (SP 1–SP 7) trên hệ thống LMS trước khi kết thúc khóa học.'
      ),
    ],
    trainerSlides: [
      {
        kicker: 'Buổi 8 · Slide 1 / 6',
        title: 'Cấu trúc chuẩn 06 phần Đề án / Kế hoạch CĐS & AI (2026–2030)',
        takeaway: 'Một Đề án khả thi phải gắn chặt pháp lý cấp học, mục tiêu đo được, lộ trình phân kỳ và người chịu trách nhiệm rõ.',
        bullets: [
          'Phần I: Căn cứ pháp lý 2026 & Phân tích SWOT thực trạng 4 trụ cột.',
          'Phần II: Mục tiêu tổng quát & Mục tiêu cụ thể chuẩn SMART.',
          'Phần III: Nội dung & Giải pháp trọng tâm (Quản trị tinh gọn, 4C, Khảo thí số, AI Skills).',
          'Phần IV: Lộ trình triển khai theo từng học kỳ/năm học (gắn Quick Wins).',
          'Phần V: Phân công nhiệm vụ (Ma trận RACI).',
          'Phần VI: Dự toán kinh phí phân kỳ & Ma trận quản trị rủi ro (Luật 91/2025).',
        ],
        note: 'Nhắc học viên bám sát mẫu 6 phần để đủ tiêu chí chấm điểm 60%.',
      },
      {
        kicker: 'Buổi 8 · Slide 2 / 6',
        title: 'Kỹ thuật viết Mục tiêu SMART & Dự toán phân kỳ',
        takeaway: 'Tránh viết mục tiêu chung chung kiểu "đẩy mạnh, tăng cường"; mọi chỉ tiêu phải lượng hóa được.',
        bullets: [
          'S (Cụ thể) – M (Đo lường bằng % hoặc số lượng) – A (Khả thi nguồn lực) – R (Sát QĐ 4725 / QĐ 3276) – T (Có mốc ngày/tháng).',
          'Dự toán 3 nhóm chi (Hạ tầng – Phần mềm – Bồi dưỡng); tận dụng tối đa công cụ miễn phí (Google Workspace for Education, NotebookLM, Looker Studio).',
        ],
        note: 'Giảng viên sửa trực tiếp 2 mục tiêu SMART mẫu trên màn hình chung.',
      },
      {
        kicker: 'Buổi 8 · Slide 3 / 6',
        title: 'Ma trận quản trị rủi ro bắt buộc trong Đề án',
        takeaway: 'Đề án đạt điểm cao phải chủ động phương án bảo vệ dữ liệu trẻ em và dự phòng kỹ thuật.',
        bullets: [
          'Rủi ro 1 (Lộ dữ liệu HS): Quy chế theo Luật 91/2025 & NĐ 356/2025, bật 2FA 100%, ẩn danh trước khi dùng AI.',
          'Rủi ro 2 (Mất điện, mất mạng): Sao lưu 3-2-1 và phương án dự phòng ngoại tuyến (Đ15 TT 89/2026).',
          'Rủi ro 3 (Ngại thay đổi): Áp dụng ADKAR, bỏ sổ giấy trùng lặp và kèm 1-1 tại tổ.',
          'Rủi ro 4 (Lạm dụng màn hình): Quy định thời lượng tiếp xúc màn hình phù hợp lứa tuổi.',
        ],
        note: 'Kiểm tra kỹ mục bảo vệ dữ liệu trẻ em trong bài của các nhóm.',
      },
      {
        kicker: 'Buổi 8 · Slide 4 / 6',
        title: 'Định hướng Đề án phân hóa theo 04 cấp học',
        takeaway: 'Mỗi cấp học có trọng tâm pháp lý và giải pháp đặc thù riêng, không sao chép máy móc.',
        bullets: ['Đối chiếu đúng cấp học của đơn vị mình trong bảng dưới đây.'],
        levels: {
          MN: 'QĐ 3276, TT 51/2020, Luật 91/2025: Số hóa bếp ăn một chiều & sức khỏe trẻ; Kho học liệu Chơi mà học; 2 AI Skills MN.',
          TH: 'QĐ 4725, TT 15, TT 27 (TT 89), TT 70/2026: 100% Học bạ số ký số, bỏ sổ giấy; Cây thư mục 5 khối; AI Skill nhận xét TT 27.',
          THCS: 'QĐ 4725, TT 15, TT 22 (TT 89), TT 70, QĐ 2422: eOffice ký số; Phòng STEM/PhET; Dashboard phổ điểm & đề chung lớp 9; Sổ tay pháp quy.',
          THPT: 'NQ 57, QĐ 4725 (Mức 3), TT 15, TT 22 (TT 89), TT 70, QĐ 2422, Luật 91: Học vụ không giấy; Dashboard dự báo thi TN; Bộ 4 AI Skills.',
        },
        note: 'Thực hành hoàn thiện Đề án trên Lab L13 & L14.',
      },
      {
        kicker: 'Buổi 8 · Slide 5 / 6',
        title: 'Checklist 07 sản phẩm Portfolio & Cơ cấu đánh giá (40% + 60%)',
        takeaway: 'Rà soát đủ 7 sản phẩm (SP 1–SP 7) và bảo đảm mọi liên kết đều đã mở quyền "Người xem".',
        bullets: [
          'Quá trình (40% · SP 1–SP 6): Đầy đủ đúng hạn (30%) – Chính xác pháp lý & ẩn danh (30%) – Sát thực tế cấp học (40%).',
          'Tổng kết (60% · SP 7 Đề án): Pháp lý & cấp học (20%) – SMART & giảm tải (35%) – Khả thi & an toàn dữ liệu (30%) – Thể thức (15%).',
        ],
        note: 'Hướng dẫn học viên kiểm tra Checklist trên trang Hồ sơ sản phẩm.',
      },
      {
        kicker: 'Buổi 8 · Slide 6 / 6',
        title: 'Trình bày sản phẩm đại diện, Phản biện chéo & Bế giảng',
        takeaway: 'Chuyển đổi số không bắt đầu từ công nghệ, mà bắt đầu từ tư duy đổi mới và bản lĩnh tiên phong của người đứng đầu.',
        bullets: [
          'Đại diện 04 cấp học trình bày nhanh Đề án 2026–2030 (5 phút/đơn vị).',
          'Phản biện chéo giữa các nhóm theo Rubric và chia sẻ cam kết hành động đầu tiên ngay tuần tới khi trở về trường.',
        ],
        note: 'Chúc mừng các học viên hoàn thành khóa bồi dưỡng 4 ngày tại Học viện Quản lý giáo dục!',
      },
    ],
  },
};

for (const id of ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'] as const) {
  if (SESSION_KITS[id] && PEDAGOGICAL_SLIDES[id]?.length) {
    SESSION_KITS[id].trainerSlides = [...PEDAGOGICAL_SLIDES[id]];
  }
}
