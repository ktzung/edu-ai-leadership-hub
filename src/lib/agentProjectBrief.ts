/**
 * Mô tả Đầu vào – Mục tiêu – Đầu ra của từng chặng và câu lệnh bản độc lập
 * (một tệp HTML duy nhất) để dùng với bất kỳ chatbot hoặc tác tử AI nào.
 */
import { STAGES, type Stage } from './agentProject';

export interface OutputItem { name: string; desc: string }
export interface StageBrief {
  inputs: string[];
  objectives: string[];
  outputs: OutputItem[];
  /** Câu mở đầu cho bản độc lập: "Hãy tạo một tệp HTML duy nhất: ..." */
  standaloneIntro: string;
}

export const STAGE_BRIEF: Record<string, StageBrief> = {
  c0: {
    inputs: ['Máy tính có trình duyệt Chrome hoặc Edge, kết nối mạng ổn định.', 'Tài khoản Google (tài khoản trường hoặc cá nhân).', 'Tên trường giả lập, khẩu hiệu, 5 tin tức và 3 thông báo mẫu (không chứa dữ liệu cá nhân thật).'],
    objectives: ['Nhận biết 6 vùng của màn hình làm việc với tác tử AI.', 'Gửi câu lệnh, đọc kết quả, yêu cầu chỉnh sửa và khôi phục phiên bản trước.', 'Nắm nguyên tắc chỉ dùng dữ liệu mẫu ẩn danh khi làm việc với AI.'],
    outputs: [
      { name: 'Ứng dụng đồng hồ thảo luận', desc: 'Một trang có ô nhập số phút, đồng hồ số lớn, 3 nút Bắt đầu – Tạm dừng – Đặt lại; hết giờ hiện thông báo "Hết thời gian".' },
      { name: 'Hồ sơ nội dung mẫu', desc: 'Tệp văn bản chứa thông tin giả lập của trường, dùng lại ở Chặng 1.' },
    ],
    standaloneIntro: 'ứng dụng {{ung_dung_thu}} dùng trong buổi tập huấn',
  },
  c1: {
    inputs: ['Hồ sơ nội dung mẫu từ Chặng 0.', 'Thông tin chung: tên trường giả lập, cấp học, địa bàn, khẩu hiệu, màu chủ đạo.', 'Danh sách chuyên mục đặc thù của cấp học và các kênh liên lạc với phụ huynh đang dùng.'],
    objectives: ['Mô tả được một website bằng ngôn ngữ thông thường (trang, chuyên mục, người dùng) để tác tử AI xây dựng.', 'Phân loại kênh liên lạc với phụ huynh theo 3 mức: công khai, nội bộ, riêng tư.', 'Kiểm tra sản phẩm theo danh sách nghiệm thu: nội dung, hiển thị trên điện thoại, an toàn dữ liệu.'],
    outputs: [
      { name: 'Trang chủ', desc: 'Đầu trang màu chủ đạo có biểu trưng, tên trường, khẩu hiệu; ảnh bìa minh họa; 3 tin mới nhất; thông báo nổi bật; số liệu nhanh của trường.' },
      { name: 'Tin tức, Thông báo', desc: 'Danh sách thẻ tin có ảnh minh họa, ngày đăng, chuyên mục, bộ lọc; trang chi tiết từng tin.' },
      { name: 'Giới thiệu, Công khai, Liên hệ', desc: 'Sứ mệnh – tầm nhìn, cơ cấu tổ chức; các mục công khai theo năm học; biểu mẫu góp ý.' },
      { name: 'Kênh kết nối phụ huynh (P1)', desc: 'Bảng các kênh với nhãn màu Công khai / Nội bộ / Riêng tư, người chịu trách nhiệm, thời gian phản hồi.' },
      { name: 'Khu biên tập', desc: 'Đăng nhập bằng mật khẩu minh họa; thêm, sửa, xóa tin; tin mới hiện ngay ở Trang chủ.' },
    ],
    standaloneIntro: 'website tin tức của nhà trường kèm trang kênh kết nối phụ huynh và khu biên tập bài viết',
  },
  c2: {
    inputs: ['Website của Chặng 1 (nếu dùng bản độc lập: không cần).', 'Một hoạt động thật của trường cần phân công trách nhiệm.', 'Danh sách vai trò tham gia (chức danh, không ghi họ tên).'],
    objectives: ['Lập ma trận RACI đúng quy tắc: mỗi bước có đúng một người chịu trách nhiệm cuối cùng.', 'Viết quy tắc văn hóa số có ví dụ nên làm và không nên làm.', 'Lập kế hoạch thắng lợi ngắn hạn 30 ngày có người phụ trách và minh chứng.'],
    outputs: [
      { name: 'Ma trận RACI tương tác (P2)', desc: 'Bảng bước × vai trò, mỗi ô chọn R/A/C/I; dòng sai quy tắc tô đỏ kèm gợi ý sửa; xuất tệp CSV.' },
      { name: 'Bộ quy tắc văn hóa số', desc: '10 thẻ quy tắc có biểu tượng, ví dụ nên và không nên; nút cam kết đã đọc.' },
      { name: 'Kế hoạch 30 ngày', desc: 'Bảng việc có người phụ trách, hạn, minh chứng, trạng thái và thanh tiến độ tổng.' },
    ],
    standaloneIntro: 'ứng dụng nội bộ gồm ma trận phân công RACI tương tác, bộ quy tắc văn hóa số và kế hoạch thắng lợi 30 ngày',
  },
  c3: {
    inputs: ['Một quy trình thật cần số hóa (ví dụ báo cáo tuần của tổ).', 'Danh sách tổ, bộ phận.', '3–5 chỉ số đo hiệu quả trước và sau khi số hóa.'],
    objectives: ['Chuyển một quy trình giấy thành luồng số: giao việc → báo cáo → tổng hợp.', 'Viết quy trình chuẩn (SOP) rõ người làm, việc làm, thời điểm, sản phẩm.', 'Đo hiệu quả bằng chỉ số trước – sau có nguồn và cách tính.'],
    outputs: [
      { name: 'Bảng công việc theo cột (P3)', desc: '4 cột Cần làm – Đang làm – Chờ nghiệm thu – Hoàn thành; thẻ việc kéo thả được, thẻ quá hạn đổi màu.' },
      { name: 'Báo cáo tuần và tổng hợp', desc: 'Biểu mẫu báo cáo của tổ; bảng tổng hợp tự động: tổ đã nộp, tổ chưa nộp (tô đỏ), khó khăn và đề xuất.' },
      { name: 'Quy trình chuẩn và chỉ số', desc: 'Sơ đồ luồng các bước; biểu đồ cột so sánh trước – sau, ghi rõ nguồn số liệu.' },
    ],
    standaloneIntro: 'ứng dụng điều hành nội bộ gồm bảng công việc theo cột, biểu mẫu báo cáo tuần có tổng hợp tự động, trang quy trình chuẩn và bảng chỉ số trước – sau',
  },
  c4: {
    inputs: ['Tệp dữ liệu mẫu ẩn danh dạng CSV (hoặc để ứng dụng tự tạo tệp có lỗi).', 'Danh sách nhóm người dùng cần phân quyền.', 'Tên người phụ trách bảo vệ dữ liệu của trường.'],
    objectives: ['Nhận diện các lỗi dữ liệu thường gặp và làm sạch dữ liệu mà không gửi dữ liệu ra ngoài.', 'Lập ma trận phân quyền theo nguyên tắc tối thiểu cần thiết.', 'Soạn khung quy chế bảo vệ dữ liệu và quy trình xử lý sự cố theo Luật 91/2025/QH15.'],
    outputs: [
      { name: 'Công cụ làm sạch dữ liệu (P4)', desc: 'Nạp tệp CSV, báo cáo lỗi theo loại (trùng dòng, ô trống, sai định dạng ngày…), làm sạch, tải tệp kết quả, nhật ký thay đổi.' },
      { name: 'Ma trận phân quyền', desc: 'Bảng loại dữ liệu × nhóm người dùng với 4 mức quyền; cảnh báo cấp quyền rủi ro.' },
      { name: 'Quy chế và danh sách kiểm tra sự cố', desc: 'Khung quy chế sửa trực tiếp, in được; các bước xử lý sự cố theo mốc 15 phút – trong ngày – 72 giờ.' },
    ],
    standaloneIntro: 'ứng dụng dữ liệu và an toàn thông tin gồm công cụ làm sạch tệp CSV chạy hoàn toàn trên trình duyệt, ma trận phân quyền, dự thảo quy chế bảo vệ dữ liệu cá nhân và danh sách kiểm tra xử lý sự cố',
  },
  c5: {
    inputs: ['10 việc quản trị thường làm có thể dùng AI hỗ trợ.', 'Danh mục văn bản pháp quy trường thường tra cứu (số hiệu đã kiểm tra).'],
    objectives: ['Viết câu lệnh đủ 5 phần: vai trò, bối cảnh, nhiệm vụ, định dạng, giới hạn.', 'Phân biệt câu lệnh tốt và chưa tốt, giải thích được lý do.', 'Tra cứu văn bản có nguồn; không dùng số hiệu văn bản do AI tự tạo.'],
    outputs: [
      { name: 'Thư viện 10 câu lệnh (P5)', desc: 'Thẻ câu lệnh có ô tham số, nút sao chép; so sánh song song bản chưa tốt và bản tốt kèm giải thích; tìm kiếm, lọc theo nhóm.' },
      { name: 'Sổ tay pháp quy', desc: 'Bảng văn bản: số hiệu, tên, hiệu lực, điều khoản thường dùng, nguồn; nhãn "Cần kiểm tra lại" ở mục chưa chắc.' },
    ],
    standaloneIntro: 'thư viện 10 câu lệnh AI cho công tác quản trị trường học có ví dụ tốt và chưa tốt, kèm sổ tay pháp quy có nguồn',
  },
  c6: {
    inputs: ['Tệp dữ liệu đã làm sạch ở Chặng 4 hoặc dữ liệu mẫu.', '4–6 chỉ số Ban giám hiệu dùng để ra quyết định, xác định rõ tử số và mẫu số.', 'Một việc lặp lại muốn đóng gói thành kỹ năng AI.'],
    objectives: ['Trình bày chỉ số trung thực: mọi tỷ lệ ghi rõ tử số, mẫu số, nguồn, thời điểm.', 'Mô tả một kỹ năng AI đủ đầu vào, các bước, đầu ra, giới hạn.', 'Kiểm thử kỹ năng AI bằng tình huống khó trước khi sử dụng.'],
    outputs: [
      { name: 'Bảng điều khiển chỉ số (P6)', desc: 'Thẻ số lớn, biểu đồ cột, đường, tròn; bộ lọc khối, lớp, tháng; cảnh báo vượt ngưỡng; ghi chú mẫu số dưới mỗi biểu đồ.' },
      { name: 'Thẻ kỹ năng AI và bảng kiểm thử', desc: 'Mô tả kỹ năng theo mục; 5 tình huống khó với kết quả mong đợi, kết quả thực tế, tỷ lệ đạt.' },
    ],
    standaloneIntro: 'bảng điều khiển chỉ số giáo dục từ dữ liệu mẫu (vẽ biểu đồ bằng SVG), kèm thẻ mô tả một kỹ năng AI và bảng kiểm thử tình huống khó',
  },
  c7: {
    inputs: ['4–6 tiêu chí quan sát tiết dạy có ứng dụng công nghệ, AI.', 'Điều kiện của trường: hạ tầng, đội ngũ, kinh phí; mốc thời gian 3 giai đoạn.'],
    objectives: ['Dự giờ dựa trên minh chứng quan sát được về hoạt động học của học sinh.', 'Tổng hợp dự giờ để chọn chủ đề sinh hoạt chuyên môn.', 'Lập lộ trình trường học thông minh có chỉ số đo được cho từng giai đoạn.'],
    outputs: [
      { name: 'Phiếu dự giờ điện tử', desc: 'Điền trên điện thoại; mỗi tiêu chí 3 mức và ô minh chứng; góp ý điểm mạnh, điểm cần cải thiện.' },
      { name: 'Tổng hợp dự giờ', desc: 'Biểu đồ mức độ theo tiêu chí, theo tổ; đề xuất lặp lại nhiều nhất.' },
      { name: 'Lộ trình 3 giai đoạn (một phần P7)', desc: 'Dòng thời gian trực quan: mục tiêu, việc chính, chỉ số, người chịu trách nhiệm, kinh phí từng giai đoạn.' },
    ],
    standaloneIntro: 'ứng dụng chuyên môn gồm phiếu dự giờ điện tử về ứng dụng công nghệ thông tin và AI, trang tổng hợp dự giờ và lộ trình 3 giai đoạn xây dựng trường học thông minh',
  },
  c8: {
    inputs: ['Toàn bộ sản phẩm Chặng 1–7 (nếu dùng bản độc lập: tóm tắt kết quả các chặng).', 'Vấn đề ưu tiên của đơn vị và nguồn kinh phí dự kiến.'],
    objectives: ['Tổng hợp các sản phẩm thành đề án có logic: thực trạng → mục tiêu → giải pháp → lộ trình → tổ chức thực hiện → chỉ số.', 'Rà soát tổng thể: an toàn dữ liệu, ngôn từ, hiển thị.', 'Trình bày sản phẩm trong 5 phút: vấn đề – giải pháp – minh chứng – kế hoạch nhân rộng.'],
    outputs: [
      { name: 'Trang đề án 2026–2030 (P7)', desc: 'Đề án đủ các mục, sửa trực tiếp, in thành văn bản; liên kết tới ma trận RACI, lộ trình, bảng điều khiển.' },
      { name: 'Trang tổng hợp sản phẩm P1–P7', desc: '7 thẻ sản phẩm có mô tả, liên kết và trạng thái hoàn thành.' },
      { name: 'Gói bàn giao', desc: 'Mã nguồn bản cuối, dữ liệu mẫu đã xuất, hướng dẫn sử dụng, báo cáo rà soát.' },
    ],
    standaloneIntro: 'trang đề án ứng dụng chuyển đổi số và AI giai đoạn 2026–2030 của nhà trường kèm trang tổng hợp 7 sản phẩm P1–P7',
  },
  c9: {
    inputs: ['Ngân hàng câu hỏi nhiều môn, nhiều khối (hoặc sinh dữ liệu mẫu ≥ 100 câu/môn/khối).', 'Thông số ma trận đề (4 mức độ trắc nghiệm + số câu tự luận) và thông tin tiêu ngữ, cơ quan chủ quản (Sở GD&ĐT và Trường).'],
    objectives: ['Quản lý ngân hàng câu hỏi tập trung có phân quyền duyệt và phân trang nhanh.', 'Cấu hình ma trận gồm cả Phần I Trắc nghiệm và Phần II Tự luận; tự động trộn nhiều mã đề.', 'Chỉnh sửa tiêu ngữ, cơ quan chủ quản theo mô hình chính quyền 2 cấp và in đề thi A4 kèm hướng dẫn chấm.'],
    outputs: [
      { name: 'Ngân hàng câu hỏi (≥ 100 câu/môn/khối)', desc: 'Bảng phân trang 25 câu/trang, lọc đa tiêu chí, form thêm/sửa hỗ trợ cả câu Trắc nghiệm và Tự luận.' },
      { name: 'Cấu hình ma trận, Tiêu ngữ & Sinh đề', desc: 'Sửa được Cơ quan chủ quản (Sở GD&ĐT), Tên trường, Quốc hiệu, Tiêu ngữ; sinh {{so_ma_de}} mã đề + Phần II Tự luận.' },
      { name: 'Bản in đề thi A4', desc: 'Hiển thị rõ Phần I Trắc nghiệm, Phần II Tự luận, bảng đáp án tổng hợp và hướng dẫn chấm tự luận.' },
    ],
    standaloneIntro: 'ứng dụng quản lý ngân hàng câu hỏi (≥ 100 câu/môn/khối, có Tự luận), cấu hình ma trận & tiêu ngữ (Sở GD&ĐT – Trường), sinh nhiều mã đề và in đề thi khổ A4',
  },
  c10: {
    inputs: ['Bộ 10–15 câu hỏi trắc nghiệm và 3–5 ô chữ theo chủ đề bài học.', 'Tên các đội/nhóm chơi và thời gian mỗi câu.'],
    objectives: ['Tổ chức hoạt động ôn tập, kiểm tra nhẹ nhàng bằng trò chơi tương tác trên lớp.', 'Tự biên soạn và dùng chung kho câu hỏi cho nhiều trò chơi khác nhau.', 'Điều khiển điểm số, thời gian và hiệu ứng trực tiếp trên máy chiếu.'],
    outputs: [
      { name: 'Ai là triệu phú', desc: 'Thang điểm, 4 phương án, đồng hồ đếm ngược và 4 quyền trợ giúp (50:50, Khán giả SVG, Người thân, Đổi câu).' },
      { name: 'Đường lên đỉnh Olympia', desc: 'Bảng điểm 4 đội + 4 vòng thi (Khởi động, Vượt chướng ngại vật, Tăng tốc, Về đích).' },
      { name: 'Chiếc nón kì diệu & Kho câu hỏi', desc: 'Vòng quay SVG mượt, bảng ô chữ tiếng Việt, bàn phím chữ cái và kho câu hỏi CRUD dùng chung.' },
    ],
    standaloneIntro: 'bộ 3 trò chơi giảng dạy tương tác (Ai là triệu phú, Đường lên đỉnh Olympia, Chiếc nón kì diệu) dùng chung kho câu hỏi',
  },
};

export const STANDALONE_RULES = `YÊU CẦU KỸ THUẬT VÀ TRÌNH BÀY
- Chỉ một tệp HTML duy nhất; CSS và JavaScript viết trong cùng tệp; không dùng thư viện ngoài (biểu đồ vẽ bằng SVG); mở trực tiếp bằng trình duyệt là chạy.
- Toàn bộ giao diện bằng tiếng Việt chuẩn mực; không dùng khẩu ngữ; không pha từ tiếng Anh khi đã có từ tiếng Việt tương đương.
- Dữ liệu lưu trong bộ nhớ trình duyệt (localStorage); có nút "Xuất dữ liệu" và "Nhập dữ liệu" dạng tệp JSON; có sẵn dữ liệu mẫu để dùng thử ngay.
- Chỉ dùng dữ liệu mẫu ẩn danh (ví dụ HS_DEMO_01, GV_DEMO_01, Phụ huynh DEMO); không tạo họ tên, số điện thoại, địa chỉ giống người thật; không dùng ảnh người thật (dùng hình vẽ, khối màu, biểu tượng).
- Đầu trang nổi bật (màu chủ đạo {{mau_chu_dao}}, biểu trưng chữ viết tắt, tên trường), chân trang rõ ràng; menu thu gọn trên điện thoại.
- Hiển thị tốt trên điện thoại và máy tính (tận dụng lưới 2–3 cột trên màn hình rộng); cỡ chữ tối thiểu 16px.
- Nếu yêu cầu bên trên nhắc tới website, khu nội bộ hoặc sản phẩm của chặng trước, hãy tạo phiên bản tối giản tương ứng ngay trong tệp này.

CÁCH TRẢ LỜI
- Trả về toàn bộ mã trong một khối mã duy nhất, đầy đủ từ đầu đến cuối; không lược bớt, không viết "phần còn lại giữ nguyên".
- Sau khối mã, hướng dẫn ngắn: cách lưu thành tệp index.html, cách mở, và 3 bước tự kiểm tra kết quả.`;

/** Câu lệnh bản độc lập: một tệp HTML, dùng được với mọi chatbot, tác tử AI. */
export function standalonePrompt(s: Stage): string {
  const b = STAGE_BRIEF[s.id];
  const body = s.prompt.split('\n').slice(1).join('\n')
    .split('{{RANG_BUOC_CHUNG}}').join(STANDALONE_RULES)
    .split('\n').filter((l) => !l.startsWith('Trước khi viết mã') && !l.startsWith('Sau khi tạo xong')).join('\n')
    .trim();
  const withRules = body.includes('YÊU CẦU KỸ THUẬT VÀ TRÌNH BÀY') ? body : `${body}\n\n${STANDALONE_RULES}`;
  return `VAI TRÒ: Bạn là kỹ sư phần mềm kiêm chuyên gia chuyển đổi số giáo dục.
NHIỆM VỤ: Hãy tạo một tệp HTML duy nhất, hoàn chỉnh, chạy được ngay khi mở bằng trình duyệt: ${b.standaloneIntro}.
BỐI CẢNH: {{ten_truong}} ({{cap_hoc}}, {{dia_ban}}); khẩu hiệu "{{khau_hieu}}".

${withRules}`;
}

export const DESKTOP_AGENT_RULES = `YÊU CẦU DÀNH CHO TÁC TỬ TRÊN MÁY TÍNH (Antigravity, Claude, ChatGPT for Desktop)
- Xây dựng mới hoàn chỉnh từ đầu trong thư mục dự án hiện tại (ưu tiên HTML, CSS, JavaScript thuần, không dùng thư viện ngoài để mở trực tiếp tệp index.html là chạy được ngay).
- Nếu yêu cầu có nhắc tới website hoặc khu nội bộ của chặng trước, hãy tạo sẵn phiên bản tối giản tương ứng để sản phẩm này chạy độc lập hoàn chỉnh.
- Toàn bộ giao diện bằng tiếng Việt chuẩn mực; không dùng khẩu ngữ; không pha từ tiếng Anh khi đã có từ tiếng Việt tương đương.
- Dữ liệu lưu trong bộ nhớ trình duyệt (localStorage); mỗi khu chức năng có nút "Xuất dữ liệu" và "Nhập dữ liệu" dạng tệp JSON; có sẵn dữ liệu mẫu ẩn danh (HS_DEMO_01, GV_DEMO_01).
- Hiển thị tốt trên điện thoại (390px) và máy tính; cỡ chữ tối thiểu 16px; màu chủ đạo {{mau_chu_dao}}; dùng biểu tượng dạng nét thống nhất.
- Tự kiểm tra cú pháp mã nguồn (và kiểm tra chạy thử nếu môi trường cho phép) trước khi kết thúc; cuối câu trả lời liệt kê các tệp đã tạo và 3 bước để tôi mở trình duyệt kiểm tra.`;

/** Câu lệnh cho tác tử AI chạy trên máy tính (Antigravity, Claude, ChatGPT for Desktop) – xây mới độc lập từ đầu. */
export function desktopAgentPrompt(s: Stage): string {
  const b = STAGE_BRIEF[s.id];
  const body = s.prompt.split('\n').slice(1).join('\n')
    .split('{{RANG_BUOC_CHUNG}}').join(DESKTOP_AGENT_RULES)
    .split('\n').filter((l) => !l.startsWith('Trước khi viết mã') && !l.startsWith('Sau khi tạo xong')).join('\n')
    .trim();
  const withRules = body.includes('YÊU CẦU DÀNH CHO TÁC TỬ TRÊN MÁY TÍNH') ? body : `${body}\n\n${DESKTOP_AGENT_RULES}`;
  return `VAI TRÒ: Bạn là kỹ sư phần mềm kiêm chuyên gia chuyển đổi số giáo dục.
NHIỆM VỤ: Hãy xây dựng mới hoàn chỉnh từ đầu trong thư mục dự án hiện tại (bằng tác tử AI trên máy tính: Antigravity, Claude hoặc ChatGPT for Desktop): ${b.standaloneIntro}.
BỐI CẢNH: {{ten_truong}} ({{cap_hoc}}, {{dia_ban}}); khẩu hiệu "{{khau_hieu}}".

${withRules}`;
}

export function briefOf(id: string): StageBrief { return STAGE_BRIEF[id]; }
export { STAGES };
