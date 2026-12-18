/**
 * Danh mục 07 sản phẩm Portfolio (SP1–SP7) phân hóa theo 4 cấp học (MN, TH, THCS, THPT),
 * ghi rõ định dạng tệp nộp chuẩn và các sản phẩm tương đương được chấp nhận.
 */
import type { LevelKey } from './schoolSystems';

export interface PortfolioRow {
  id: string; // r1..r8
  sessionLabel: string;
  productCode: string;
  productName: string;
  requirement: string;
  standardFormat: string;
  equivalentFormats: string;
  projectStage: string; // c1..c8
}

export interface LevelTrack {
  key: LevelKey;
  label: string;
  title: string;
  legalBasis: string;
  focus: string;
  rows: PortfolioRow[];
}

export const PORTFOLIO_TRACKS: Record<LevelKey, LevelTrack> = {
  MN: {
    key: 'MN',
    label: 'Mầm non',
    title: 'Phiếu theo dõi nộp sản phẩm – Cấp Mầm non',
    legalBasis: 'Quyết định 1904/QĐ-BGDĐT; Thông tư 51/2020/TT-BGDĐT; Thông tư 18/2026/TT-BGDĐT; Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 & Nghị định 356/2025/NĐ-CP.',
    focus: 'Quản trị dinh dưỡng, y tế, thu chi không tiền mặt, tương tác phụ huynh minh bạch và học liệu “Chơi mà học”; không lạm dụng màn hình với trẻ.',
    rows: [
      {
        id: 'r1', sessionLabel: 'Ngày 1 · Buổi 1 (Sáng)', productCode: 'SP1',
        productName: 'Phiếu tự đánh giá chuyển đổi số & Kênh kết nối Phụ huynh',
        requirement: 'Tự đánh giá thực trạng ứng dụng CNTT theo QĐ 1904/QĐ-BGDĐT (dinh dưỡng/y tế/thu chi; tương tác phụ huynh; học liệu “Chơi mà học”). Quy hoạch kênh Zalo OA/eNetViet gửi thực đơn, hình ảnh trẻ an toàn, có đồng ý của cha mẹ.',
        standardFormat: '.docx / .pdf (Phiếu tự đánh giá + Bảng quy hoạch kênh) hoặc Dự án web Chặng 1 (.zip)',
        equivalentFormats: '.xlsx / Google Sheets tự đánh giá; tệp .html độc lập; trang Google Sites trường mầm non.',
        projectStage: 'c1',
      },
      {
        id: 'r2', sessionLabel: 'Ngày 1 · Buổi 2 (Chiều)', productCode: 'SP2',
        productName: 'Ma trận RACI & Kịch bản dẫn dắt thay đổi / Văn hóa số',
        requirement: 'Lập Ma trận RACI (BGH, Kế toán, Y tế, Nhân viên bếp, GVMN) trong quản lý khẩu phần ăn bán trú và thu học phí không tiền mặt. Soạn quy tắc văn hóa số và kịch bản hỗ trợ GVMN lớn tuổi dùng sổ theo dõi trẻ.',
        standardFormat: '.xlsx (RACI) + .docx / .pdf (Văn hóa số & Kịch bản) hoặc Dự án web Chặng 2',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập tích hợp RACI và kế hoạch 30 ngày.',
        projectStage: 'c2',
      },
      {
        id: 'r3', sessionLabel: 'Ngày 2 · Buổi 3 (Sáng)', productCode: 'SP3',
        productName: 'Bảng Kanban & Biểu mẫu báo cáo tự động',
        requirement: 'Tạo biểu mẫu trực tuyến tự động tổng hợp sĩ số ăn bán trú hằng ngày, theo dõi cân nặng/chiều cao định kỳ và kiểm thực vệ sinh an toàn thực phẩm; lập bảng Kanban quản lý ngày hội, lễ hội cho trẻ.',
        standardFormat: 'Liên kết Google Forms + Sheets / Kanban trực tuyến + .docx (SOP) hoặc Dự án web Chặng 3',
        equivalentFormats: 'Bảng tính .xlsx thay Kanban + biểu mẫu .docx; tệp .html độc lập quản lý việc & báo cáo tuần.',
        projectStage: 'c3',
      },
      {
        id: 'r4', sessionLabel: 'Ngày 2 · Buổi 4 (Chiều)', productCode: 'SP4',
        productName: 'Dữ liệu làm sạch, Ma trận quyền & Quy chế bảo vệ hình ảnh trẻ',
        requirement: 'Làm sạch danh sách trẻ ẩn danh (mã định danh, dị ứng thực phẩm, lịch tiêm chủng, SĐT phụ huynh); lập Ma trận phân quyền (BGH, Y tế, Kế toán, GVMN) và Quy định bảo vệ hình ảnh trẻ (Luật 91/2025/QH15), bật 2FA.',
        standardFormat: '.xlsx / .csv (dữ liệu trước–sau) + .docx / .pdf (Ma trận quyền, Quy chế) + ảnh 2FA hoặc Dự án web Chặng 4',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập làm sạch CSV ngay trên trình duyệt.',
        projectStage: 'c4',
      },
      {
        id: 'r5', sessionLabel: 'Ngày 3 · Buổi 5 (Sáng)', productCode: 'SP5',
        productName: 'Thư viện 10 câu lệnh & Sổ tay pháp lý Mầm non',
        requirement: 'Tạo Sổ tay pháp lý Mầm non trên NotebookLM / Gemini (tối thiểu 05 văn bản: Điều lệ trường MN, TT 51/2020, QĐ 1904, quy định VSATTP, quy chế chi tiêu nội bộ) kèm 03 câu hỏi điều hành; bộ 10 câu lệnh soạn kế hoạch ngày hội bé đến trường & bài đăng Zalo OA.',
        standardFormat: '.docx / .pdf (10 câu lệnh + biên bản truy vấn) + liên kết NotebookLM hoặc Dự án web Chặng 5',
        equivalentFormats: 'Bảng tính .xlsx lưu 10 câu lệnh; tệp .html độc lập thư viện câu lệnh và sổ tay pháp quy.',
        projectStage: 'c5',
      },
      {
        id: 'r6', sessionLabel: 'Ngày 3 · Buổi 6 (Chiều)', productCode: 'SP6',
        productName: 'Dashboard sức khỏe trẻ & 01 gói Kỹ năng AI',
        requirement: 'Phân tích khảo sát hài lòng phụ huynh và dữ liệu dinh dưỡng/chuyên cần (đã ẩn danh) tạo Dashboard ghi rõ mẫu số; đóng gói Kỹ năng AI “Tư vấn nhập học Mầm non & Gợi ý hoạt động Chơi mà học không màn hình” kèm kiểm thử 5 tình huống.',
        standardFormat: 'Liên kết Looker Studio / .xlsx có biểu đồ + .docx / .pdf (Kỹ năng AI & kiểm thử) hoặc Dự án web Chặng 6',
        equivalentFormats: 'Tệp .pptx / .pdf trình bày biểu đồ và thẻ Kỹ năng AI; tệp .html độc lập vẽ biểu đồ SVG.',
        projectStage: 'c6',
      },
      {
        id: 'r7', sessionLabel: 'Ngày 4 · Buổi 7 (Sáng)', productCode: 'Tiền SP7',
        productName: 'Phiếu dự giờ số, Lộ trình 3 giai đoạn & Đề cương Đề án',
        requirement: 'Thiết kế/hiệu chỉnh Phiếu dự giờ hoạt động giáo dục mầm non có ứng dụng học liệu số an toàn (không lạm dụng màn hình); phác thảo Lộ trình 3 giai đoạn trường mầm non thông minh và Đề cương chi tiết Đề án.',
        standardFormat: '.docx / .pdf (Phiếu dự giờ + Đề cương + Lộ trình) hoặc Dự án web Chặng 7',
        equivalentFormats: 'Google Forms phiếu dự giờ + .pptx / Google Slides lộ trình; tệp .html độc lập.',
        projectStage: 'c7',
      },
      {
        id: 'r8', sessionLabel: 'Ngày 4 · Buổi 8 (Chiều)', productCode: 'SP7',
        productName: 'Đề án CĐS & AI “Trường Mầm non số an toàn – nhân văn 2026–2030” (60%)',
        requirement: 'Hoàn thiện Đề án đủ cấu phần chuẩn (số hóa dinh dưỡng – y tế – thu chi; kênh phụ huynh minh bạch; kho học liệu Chơi mà học), liên kết SP1–SP6 và đóng gói trọn bộ 07 sản phẩm.',
        standardFormat: '.docx và .pdf (Đề án) + .pptx (Slide 5 phút) và/hoặc Dự án web Chặng 8 (.zip)',
        equivalentFormats: 'Thư mục .zip / Google Drive chứa trọn bộ SP1–SP7 hoặc Dự án web Cổng thông tin số hoàn chỉnh.',
        projectStage: 'c8',
      },
    ],
  },

  TH: {
    key: 'TH',
    label: 'Tiểu học',
    title: 'Phiếu theo dõi nộp sản phẩm – Cấp Tiểu học',
    legalBasis: 'Quyết định 4725/QĐ-BGDĐT; Thông tư 27/2020/TT-BGDĐT; Thông tư 70/2026/TT-BGDĐT (Học bạ số); Thông tư 18/2026/TT-BGDĐT; Thông tư 02/2025/TT-BGDĐT; Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP.',
    focus: '100% Học bạ số theo TT 27/2020 & TT 70/2026; giảm áp lực tin nhắn ngoài giờ cho GVCN; học liệu số trực quan 4C; bảo vệ SĐT phụ huynh chống lừa đảo.',
    rows: [
      {
        id: 'r1', sessionLabel: 'Ngày 1 · Buổi 1 (Sáng)', productCode: 'SP1',
        productName: 'Phiếu tự đánh giá chuyển đổi số & Quy ước kết nối Phụ huynh',
        requirement: 'Chấm điểm Checklist theo QĐ 4725/QĐ-BGDĐT, xác định 03 tiêu chí điểm thấp nhất (đặc biệt học bạ số). Xây dựng quy ước tương tác số giữa GVCN và phụ huynh Tiểu học nhằm giảm áp lực tin nhắn ngoài giờ.',
        standardFormat: '.docx / .pdf (Phiếu tự đánh giá + Quy ước kênh) hoặc Dự án web Chặng 1 (.zip)',
        equivalentFormats: '.xlsx / Google Sheets tự đánh giá; tệp .html độc lập; trang Google Sites trường Tiểu học.',
        projectStage: 'c1',
      },
      {
        id: 'r2', sessionLabel: 'Ngày 1 · Buổi 2 (Chiều)', productCode: 'SP2',
        productName: 'Ma trận RACI Học bạ số & Kịch bản bồi dưỡng đồng đẳng',
        requirement: 'Lập Ma trận RACI triển khai Học bạ số (BGH, Văn thư, Tổ trưởng, GVCN, GV bộ môn). Xây dựng bộ quy tắc văn hóa số và kịch bản bồi dưỡng đồng đẳng 15 phút/tuần tại tổ chuyên môn về nhận xét học sinh điện tử.',
        standardFormat: '.xlsx (RACI) + .docx / .pdf (Văn hóa số & Kịch bản) hoặc Dự án web Chặng 2',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập tích hợp RACI và kế hoạch 30 ngày.',
        projectStage: 'c2',
      },
      {
        id: 'r3', sessionLabel: 'Ngày 2 · Buổi 3 (Sáng)', productCode: 'SP3',
        productName: 'Bảng Kanban, Biểu mẫu báo cáo & Quy trình nộp KHBD 5 khối',
        requirement: 'Thiết lập bảng Kanban theo dõi nhiệm vụ 5 khối lớp; tạo biểu mẫu trực tuyến thu thập báo cáo tuần của GVCN và theo dõi tiến độ nhập nhận xét học bạ điện tử (TT 27/2020) kèm SOP & chỉ số trước – sau.',
        standardFormat: 'Liên kết Google Forms + Sheets / Kanban trực tuyến + .docx (SOP) hoặc Dự án web Chặng 3',
        equivalentFormats: 'Bảng tính .xlsx thay Kanban + biểu mẫu .docx; tệp .html độc lập quản lý việc & báo cáo tuần.',
        projectStage: 'c3',
      },
      {
        id: 'r4', sessionLabel: 'Ngày 2 · Buổi 4 (Chiều)', productCode: 'SP4',
        productName: 'Dữ liệu làm sạch, Danh mục hồ sơ số & Quy chế chống lừa đảo SĐT',
        requirement: 'Làm sạch tệp dữ liệu học sinh Tiểu học ẩn danh; lập Ma trận phân quyền và Quy chế bảo mật danh sách SĐT phụ huynh chống lừa đảo giả mạo cấp cứu/thu phí (Luật 91/2025/QH15), bật 2FA.',
        standardFormat: '.xlsx / .csv (dữ liệu trước–sau) + .docx / .pdf (Ma trận quyền, Quy chế) + ảnh 2FA hoặc Dự án web Chặng 4',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập làm sạch CSV ngay trên trình duyệt.',
        projectStage: 'c4',
      },
      {
        id: 'r5', sessionLabel: 'Ngày 3 · Buổi 5 (Sáng)', productCode: 'SP5',
        productName: 'Thư viện 10 câu lệnh & Sổ tay pháp lý Tiểu học',
        requirement: 'Tạo Sổ tay pháp lý Tiểu học trên NotebookLM (tối thiểu 05 văn bản: Điều lệ trường TH, TT 27/2020, TT 70/2026, TT 18/2026, TT 02/2025) kèm 03 câu hỏi truy vấn; bộ 10 câu lệnh soạn kế hoạch bồi dưỡng GV & báo cáo sơ kết 5 tổ khối.',
        standardFormat: '.docx / .pdf (10 câu lệnh + biên bản truy vấn) + liên kết NotebookLM hoặc Dự án web Chặng 5',
        equivalentFormats: 'Bảng tính .xlsx lưu 10 câu lệnh; tệp .html độc lập thư viện câu lệnh và sổ tay pháp quy.',
        projectStage: 'c5',
      },
      {
        id: 'r6', sessionLabel: 'Ngày 3 · Buổi 6 (Chiều)', productCode: 'SP6',
        productName: 'Dashboard phổ điểm Toán–Tiếng Việt & 01 gói Kỹ năng AI',
        requirement: 'Phân tích phổ điểm Toán–Tiếng Việt cuối kỳ (ẩn danh, ghi rõ mẫu số) nhận diện học sinh cần phụ đạo theo khối lớp; đóng gói Kỹ năng AI “Hỗ trợ viết nhận xét học bạ tích cực theo TT 27/2020 & gợi ý trò chơi 4C” + kiểm thử 5 tình huống.',
        standardFormat: 'Liên kết Looker Studio / .xlsx có biểu đồ + .docx / .pdf (Kỹ năng AI & kiểm thử) hoặc Dự án web Chặng 6',
        equivalentFormats: 'Tệp .pptx / .pdf trình bày biểu đồ và thẻ Kỹ năng AI; tệp .html độc lập vẽ biểu đồ SVG.',
        projectStage: 'c6',
      },
      {
        id: 'r7', sessionLabel: 'Ngày 4 · Buổi 7 (Sáng)', productCode: 'Tiền SP7',
        productName: 'Phiếu dự giờ số, Lộ trình 3 giai đoạn & Đề cương Đề án',
        requirement: 'Hiệu chỉnh Phiếu dự giờ tiết dạy Tiểu học có học liệu số trực quan, phản hồi và phân hóa; phác thảo Lộ trình 3 giai đoạn nâng hạng mức độ chuyển đổi số và Đề cương chi tiết Đề án.',
        standardFormat: '.docx / .pdf (Phiếu dự giờ + Đề cương + Lộ trình) hoặc Dự án web Chặng 7',
        equivalentFormats: 'Google Forms phiếu dự giờ + .pptx / Google Slides lộ trình; tệp .html độc lập.',
        projectStage: 'c7',
      },
      {
        id: 'r8', sessionLabel: 'Ngày 4 · Buổi 8 (Chiều)', productCode: 'SP7',
        productName: 'Đề án “Chuyển đổi số toàn diện & nâng hạng theo QĐ 4725 tại Trường Tiểu học” (60%)',
        requirement: 'Hoàn thiện Đề án đủ cấu phần chuẩn (100% Học bạ số; chuẩn hóa dữ liệu; bồi dưỡng đồng đẳng năng lực số cho GV), liên kết SP1–SP6 và đóng gói trọn bộ 07 sản phẩm.',
        standardFormat: '.docx và .pdf (Đề án) + .pptx (Slide 5 phút) và/hoặc Dự án web Chặng 8 (.zip)',
        equivalentFormats: 'Thư mục .zip / Google Drive chứa trọn bộ SP1–SP7 hoặc Dự án web Cổng thông tin số hoàn chỉnh.',
        projectStage: 'c8',
      },
    ],
  },

  THCS: {
    key: 'THCS',
    label: 'THCS',
    title: 'Phiếu theo dõi nộp sản phẩm – Cấp THCS',
    legalBasis: 'Quyết định 4725/QĐ-BGDĐT; Thông tư 15/2026/TT-BGDĐT (Điều lệ – Điều 21); Thông tư 70/2026/TT-BGDĐT (Học bạ số); Thông tư 22/2021/TT-BGDĐT; Thông tư 18/2026/TT-BGDĐT; Thông tư 02/2025/TT-BGDĐT; Thông tư 09/2024/TT-BGDĐT; Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP; Luật AI 134/2025/QH15.',
    focus: 'Chuyển đổi hoàn toàn sang sổ điểm, học bạ số và KHBD điện tử; quản trị tổ chuyên môn (kể cả môn tích hợp KHTN, Lịch sử & Địa lí); cảnh báo sớm học lực – chuyên cần; phòng ngừa bắt nạt trực tuyến.',
    rows: [
      {
        id: 'r1', sessionLabel: 'Ngày 1 · Buổi 1 (Sáng)', productCode: 'SP1',
        productName: 'Phiếu tự đánh giá chuyển đổi số & Kênh kết nối Phụ huynh',
        requirement: 'Chấm điểm Checklist theo QĐ 4725/QĐ-BGDĐT (kèm minh chứng thực tế). Quy hoạch kênh kết nối phụ huynh (Website, Zalo OA/nhóm lớp, Sổ liên lạc điện tử) phân loại Công khai / Nội bộ / Riêng tư, cảnh báo sớm chuyên cần và phối hợp phòng ngừa bạo lực học đường.',
        standardFormat: '.docx / .pdf (Phiếu tự đánh giá + Bảng quy hoạch kênh) hoặc Dự án web Chặng 1 (.zip)',
        equivalentFormats: '.xlsx / Google Sheets tự đánh giá; tệp .html độc lập; trang Google Sites trường THCS.',
        projectStage: 'c1',
      },
      {
        id: 'r2', sessionLabel: 'Ngày 1 · Buổi 2 (Chiều)', productCode: 'SP2',
        productName: 'Ma trận RACI & Kịch bản dẫn dắt thay đổi / Văn hóa số',
        requirement: 'Lập Ma trận RACI (BGH, Tổ trưởng, GVCN, GVBM, Văn thư) triển khai Sổ điểm điện tử, Học bạ số (TT 70/2026) và KHBD điện tử thay sổ giấy. Soạn Bộ 10 quy tắc văn hóa số nhóm công vụ/lớp và kịch bản hỗ trợ GV lớn tuổi nhập điểm, ký số đúng hạn.',
        standardFormat: '.xlsx (RACI) + .docx / .pdf (Bộ quy tắc & Kịch bản) hoặc Dự án web Chặng 2',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập tích hợp RACI, quy tắc và kế hoạch 30 ngày.',
        projectStage: 'c2',
      },
      {
        id: 'r3', sessionLabel: 'Ngày 2 · Buổi 3 (Sáng)', productCode: 'SP3',
        productName: 'Bảng Kanban, Biểu mẫu báo cáo tự động & Quy trình chuẩn (SOP)',
        requirement: 'Thiết lập Bảng Kanban điều hành kế hoạch học kỳ (kiểm tra định kỳ, ôn thi lớp 10, hoạt động trải nghiệm); tạo biểu mẫu trực tuyến tự động tổng hợp báo cáo tuần của các tổ chuyên môn kèm SOP và bảng chỉ số trước – sau.',
        standardFormat: 'Liên kết Google Forms + Sheets / Kanban trực tuyến + .docx / .pdf (SOP) hoặc Dự án web Chặng 3',
        equivalentFormats: 'Bảng tính .xlsx thay Kanban + biểu mẫu .docx; tệp .html độc lập quản lý công việc & báo cáo tuần.',
        projectStage: 'c3',
      },
      {
        id: 'r4', sessionLabel: 'Ngày 2 · Buổi 4 (Chiều)', productCode: 'SP4',
        productName: 'Dữ liệu làm sạch, Ma trận quyền & Quy chế bảo mật',
        requirement: 'Làm sạch tệp dữ liệu học sinh THCS ẩn danh (HS_DEMO_01, chuyển đi/đến, chuyên cần); lập Ma trận phân quyền; soạn Dự thảo Quy chế bảo vệ dữ liệu (Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP) & Checklist xử lý sự cố bắt nạt trực tuyến, bật 2FA.',
        standardFormat: '.xlsx / .csv (dữ liệu trước–sau) + .docx / .pdf (Ma trận quyền, Quy chế, Checklist) + ảnh 2FA hoặc Dự án web Chặng 4',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập làm sạch CSV chạy trên trình duyệt.',
        projectStage: 'c4',
      },
      {
        id: 'r5', sessionLabel: 'Ngày 3 · Buổi 5 (Sáng)', productCode: 'SP5',
        productName: 'Thư viện 10 câu lệnh quản trị & Sổ tay pháp quy có nguồn',
        requirement: 'Xây dựng Thư viện 10 câu lệnh quản trị THCS (bản tốt & chưa tốt, có tham số); tạo Sổ tay pháp quy trên NotebookLM (tối thiểu 05 văn bản: TT 15/2026, TT 22/2021, TT 70/2026, TT 18/2026, TT 09/2024) và truy vấn tình huống xét lên lớp/thi lại khi nghỉ quá 45 buổi.',
        standardFormat: '.docx / .pdf (10 câu lệnh + biên bản truy vấn) + liên kết NotebookLM hoặc Dự án web Chặng 5',
        equivalentFormats: 'Bảng tính .xlsx / Google Sheets lưu 10 câu lệnh; tệp .html độc lập thư viện câu lệnh & sổ tay.',
        projectStage: 'c5',
      },
      {
        id: 'r6', sessionLabel: 'Ngày 3 · Buổi 6 (Chiều)', productCode: 'SP6',
        productName: 'Dashboard chất lượng THCS & 01 gói Kỹ năng AI',
        requirement: 'Tạo Dashboard so sánh chất lượng giữa các lớp/môn (ẩn danh, ghi rõ Tử số / Mẫu số / Nguồn) và cảnh báo học sinh dưới chuẩn từ 2 môn trở lên; đóng gói Kỹ năng AI (“Tạo ma trận đề kiểm tra TT 22/2021” hoặc “Rà soát thể thức NĐ 30/2020”) + kiểm thử 5 tình huống khó.',
        standardFormat: 'Liên kết Looker Studio / .xlsx có biểu đồ + .docx / .pdf (Kỹ năng AI & kiểm thử) hoặc Dự án web Chặng 6',
        equivalentFormats: 'Tệp .pptx / .pdf trình bày biểu đồ và thẻ Kỹ năng AI; tệp .html độc lập vẽ biểu đồ SVG.',
        projectStage: 'c6',
      },
      {
        id: 'r7', sessionLabel: 'Ngày 4 · Buổi 7 (Sáng)', productCode: 'Tiền SP7',
        productName: 'Phiếu dự giờ số, Lộ trình 3 giai đoạn & Đề cương Đề án',
        requirement: 'Hiệu chỉnh Phiếu dự giờ tiết dạy THCS có ứng dụng CNTT/AI (hoạt động nhóm, thí nghiệm ảo KHTN, bài tập tương tác, học sinh dùng AI có trách nhiệm); phác thảo Lộ trình 3 giai đoạn Trường THCS thông minh và Đề cương Đề án.',
        standardFormat: '.docx / .pdf (Phiếu dự giờ + Đề cương + Lộ trình) hoặc Dự án web Chặng 7',
        equivalentFormats: 'Google Forms phiếu dự giờ + .pptx / Google Slides lộ trình; tệp .html độc lập.',
        projectStage: 'c7',
      },
      {
        id: 'r8', sessionLabel: 'Ngày 4 · Buổi 8 (Chiều)', productCode: 'SP7',
        productName: 'Đề án “Ứng dụng CĐS & AI trong quản trị, khảo thí và công dân số tại Trường THCS 2026–2030” (60%)',
        requirement: 'Hoàn thiện Đề án 6 phần chuẩn (kết nối đủ SP1–SP6: eOffice tinh gọn, Dashboard chất lượng, phòng học STEM/thông minh, giáo dục công dân số theo TT 02/2025), kèm bài trình bày 5 phút và đóng gói đủ 07 sản phẩm.',
        standardFormat: '.docx và .pdf (Đề án) + .pptx (Slide 5 phút) và/hoặc Dự án web Chặng 8 (.zip)',
        equivalentFormats: 'Thư mục .zip / Google Drive chứa trọn bộ SP1–SP7 hoặc Dự án web Cổng thông tin số hoàn chỉnh.',
        projectStage: 'c8',
      },
    ],
  },

  THPT: {
    key: 'THPT',
    label: 'THPT',
    title: 'Phiếu theo dõi nộp sản phẩm – Cấp THPT',
    legalBasis: 'Quyết định 4725/QĐ-BGDĐT; Thông tư 15/2026/TT-BGDĐT; Thông tư 70/2026/TT-BGDĐT; Thông tư 22/2021/TT-BGDĐT; Thông tư 18/2026/TT-BGDĐT; Thông tư 02/2025/TT-BGDĐT; Quy chế thi Tốt nghiệp THPT hiện hành; Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP; Luật AI 134/2025/QH15.',
    focus: 'Quản trị dựa trên dữ liệu lớn (phổ điểm thi thử, hướng nghiệp, chọn tổ hợp môn); quy trình eOffice không giấy và chữ ký số; an toàn dữ liệu khảo thí lớp 12; thư viện Kỹ năng AI dùng chung.',
    rows: [
      {
        id: 'r1', sessionLabel: 'Ngày 1 · Buổi 1 (Sáng)', productCode: 'SP1',
        productName: 'Phiếu tự đánh giá chuyển đổi số & Hệ sinh thái truyền thông tuyển sinh',
        requirement: 'Chấm điểm Checklist QĐ 4725/QĐ-BGDĐT (hướng tới Mức 3); thiết kế mô hình khai thác dữ liệu kết quả học tập và định hướng nghề nghiệp để tư vấn 1-1 với phụ huynh; quy hoạch kênh truyền thông tuyển sinh lớp 10 & tốt nghiệp THPT.',
        standardFormat: '.docx / .pdf (Phiếu tự đánh giá + Quy hoạch kênh) hoặc Dự án web Chặng 1 (.zip)',
        equivalentFormats: '.xlsx / Google Sheets tự đánh giá; tệp .html độc lập; trang Google Sites trường THPT.',
        projectStage: 'c1',
      },
      {
        id: 'r2', sessionLabel: 'Ngày 1 · Buổi 2 (Chiều)', productCode: 'SP2',
        productName: 'Ma trận RACI quản trị toàn diện & Cơ chế Tổ Công nghệ số nòng cốt',
        requirement: 'Lập Ma trận RACI cho quy trình tuyển sinh, học bạ số liên thông xét tốt nghiệp/ĐH và tài chính công khai; thiết kế quy tắc văn hóa số và cơ chế vận hành Tổ Công nghệ số nòng cốt trong nhà trường.',
        standardFormat: '.xlsx (RACI) + .docx / .pdf (Văn hóa số & Cơ chế tổ nòng cốt) hoặc Dự án web Chặng 2',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập tích hợp RACI và kế hoạch 30 ngày.',
        projectStage: 'c2',
      },
      {
        id: 'r3', sessionLabel: 'Ngày 2 · Buổi 3 (Sáng)', productCode: 'SP3',
        productName: 'Quy trình eOffice chữ ký số & Bảng theo dõi ôn thi Tốt nghiệp',
        requirement: 'Tái cấu trúc quy trình duyệt kế hoạch dạy học & cấp giấy xác nhận học sinh không giấy tờ (eOffice + chữ ký số); thiết lập Kanban & biểu mẫu tổng hợp kết quả ôn thi Tốt nghiệp THPT, thi HSG kèm SOP & chỉ số trước – sau.',
        standardFormat: 'Liên kết Google Forms + Sheets / Kanban trực tuyến + .docx (SOP) hoặc Dự án web Chặng 3',
        equivalentFormats: 'Bảng tính .xlsx thay Kanban + biểu mẫu .docx; tệp .html độc lập quản lý việc & báo cáo tuần.',
        projectStage: 'c3',
      },
      {
        id: 'r4', sessionLabel: 'Ngày 2 · Buổi 4 (Chiều)', productCode: 'SP4',
        productName: 'Dữ liệu làm sạch lớp 12, Ma trận quyền & Phương án sao lưu 3-2-1',
        requirement: 'Chuẩn hóa dữ liệu định danh học sinh lớp 12 (ẩn danh mẫu) phục vụ đăng ký thi Tốt nghiệp & xét tuyển ĐH; lập Ma trận phân quyền tối thiểu trên SIS/LMS/eOffice và phương án sao lưu 3-2-1 cho dữ liệu khảo thí, kế toán (Luật 91/2025), bật 2FA.',
        standardFormat: '.xlsx / .csv (dữ liệu trước–sau) + .docx / .pdf (Ma trận quyền, Quy chế, 3-2-1) + ảnh 2FA hoặc Dự án web Chặng 4',
        equivalentFormats: 'Liên kết Google Sheets + Google Docs; tệp .html độc lập làm sạch CSV ngay trên trình duyệt.',
        projectStage: 'c4',
      },
      {
        id: 'r5', sessionLabel: 'Ngày 3 · Buổi 5 (Sáng)', productCode: 'SP5',
        productName: 'Thư viện 10 câu lệnh chiến lược & Sổ tay pháp lý THPT',
        requirement: 'Tạo Sổ tay pháp lý THPT trên NotebookLM (tối thiểu 05 văn bản: TT 15/2026, TT 22/2021, Quy chế thi Tốt nghiệp THPT, TT 18/2026, Quy chế dân chủ) kèm 03 truy vấn; bộ 10 câu lệnh phân tích SWOT từ báo cáo năm học trước để lập kế hoạch chiến lược.',
        standardFormat: '.docx / .pdf (10 câu lệnh + biên bản truy vấn) + liên kết NotebookLM hoặc Dự án web Chặng 5',
        equivalentFormats: 'Bảng tính .xlsx lưu 10 câu lệnh; tệp .html độc lập thư viện câu lệnh và sổ tay pháp quy.',
        projectStage: 'c5',
      },
      {
        id: 'r6', sessionLabel: 'Ngày 3 · Buổi 6 (Chiều)', productCode: 'SP6',
        productName: 'Dashboard phổ điểm thi thử & 01 gói Kỹ năng AI',
        requirement: 'Thiết kế Dashboard phân tích phổ điểm thi thử Tốt nghiệp theo tổ hợp môn (ẩn danh, ghi rõ mẫu số), dự báo nguy cơ để phân nhóm ôn tập; đóng gói Kỹ năng AI (“Tư vấn chọn tổ hợp môn” hoặc “Hỗ trợ tư vấn tâm lý học đường sơ cấp”) + kiểm thử 5 tình huống.',
        standardFormat: 'Liên kết Looker Studio / .xlsx có biểu đồ + .docx / .pdf (Kỹ năng AI & kiểm thử) hoặc Dự án web Chặng 6',
        equivalentFormats: 'Tệp .pptx / .pdf trình bày biểu đồ và thẻ Kỹ năng AI; tệp .html độc lập vẽ biểu đồ SVG.',
        projectStage: 'c6',
      },
      {
        id: 'r7', sessionLabel: 'Ngày 4 · Buổi 7 (Sáng)', productCode: 'Tiền SP7',
        productName: 'Phiếu dự giờ dự án nghiên cứu, Lộ trình 3 giai đoạn & Đề cương Đề án',
        requirement: 'Hiệu chỉnh Phiếu dự giờ nhiệm vụ học theo dự án hoặc nghiên cứu nhỏ có trích nguồn và kiểm chứng AI; phác thảo Lộ trình 3 giai đoạn Trường THPT thông minh Mức độ 3 và Đề cương Đề án.',
        standardFormat: '.docx / .pdf (Phiếu dự giờ + Đề cương + Lộ trình) hoặc Dự án web Chặng 7',
        equivalentFormats: 'Google Forms phiếu dự giờ + .pptx / Google Slides lộ trình; tệp .html độc lập.',
        projectStage: 'c7',
      },
      {
        id: 'r8', sessionLabel: 'Ngày 4 · Buổi 8 (Chiều)', productCode: 'SP7',
        productName: 'Đề án “Phát triển Trường THPT thông minh đạt Mức 3 gắn với dữ liệu & AI Skills 2026–2030” (60%)',
        requirement: 'Hoàn thiện Đề án đủ cấu phần chuẩn (phân tích dữ liệu chất lượng Tốt nghiệp THPT; thư viện Kỹ năng AI dùng chung; an toàn dữ liệu theo Luật 91/2025 & NĐ 356/2025), liên kết SP1–SP6 và đóng gói đủ 07 sản phẩm.',
        standardFormat: '.docx và .pdf (Đề án) + .pptx (Slide 5 phút) và/hoặc Dự án web Chặng 8 (.zip)',
        equivalentFormats: 'Thư mục .zip / Google Drive chứa trọn bộ SP1–SP7 hoặc Dự án web Cổng thông tin số hoàn chỉnh.',
        projectStage: 'c8',
      },
    ],
  },
};

export const LEVEL_ORDER: LevelKey[] = ['MN', 'TH', 'THCS', 'THPT'];
