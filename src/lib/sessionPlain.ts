export interface BuildStep {
  title: string;
  detail: string;
  input: string;
  output: string;
}

export interface SessionPlain {
  problem: string;
  tangibleOutput: string;
  demoLessonId: string;
  primaryLabId: string;
  extraLabIds?: string[];
  buildSteps: BuildStep[];
}

/**
 * Tóm tắt ngắn gọn và hướng dẫn thực hành 5 bước cầm tay chỉ việc cho 8 buổi học,
 * giúp học viên hình dung ngay sản phẩm và biết chính xác từng thao tác để tự làm cho trường mình.
 */
export const SESSION_PLAIN: Record<string, SessionPlain> = {
  b1: {
    problem: 'Trường muốn chuyển đổi số nhưng chưa rõ mình đang ở mức nào, nhóm Zalo phụ huynh dễ loạn thông tin và lộ ảnh/dữ liệu trẻ.',
    tangibleOutput: '1 Phiếu tự đánh giá CĐS kèm 3 việc ưu tiên 30 ngày + 1 Bảng quy ước kênh liên lạc phụ huynh (P1).',
    demoLessonId: 'ss-b1-nang-luc-so-ket-noi-phu-huynh',
    primaryLabId: 'L01',
    extraLabIds: ['L15', 'L16'],
    buildSteps: [
      {
        title: 'Chuẩn bị danh mục minh chứng thật của trường (10 phút)',
        detail: 'Liệt kê 10 đầu việc số hóa hiện có của trường (kế hoạch CNTT, sổ điểm/sổ ăn, thu phí, nhóm Zalo lớp, phiếu đồng ý đăng ảnh...). Chỉ ghi trạng thái "Có" khi mở được tệp hoặc đường link thật; chưa mở được thì ghi "Chưa kiểm tra", tuyệt đối không đoán mò hay tự cộng điểm mức độ chính thức.',
        input: 'Danh sách 10 hồ sơ/phần mềm hiện có của trường (không ghi tên/ảnh học sinh).',
        output: 'Bảng 10 minh chứng có rõ trạng thái Có / Thiếu / Chưa kiểm tra và nơi lưu.',
      },
      {
        title: 'Chạy thử Lab L01 để đối chiếu quy tắc và phân loại kênh (15 phút)',
        detail: 'Mở Lab L01, chọn đúng cấp học (Mầm non tham chiếu QĐ 3276/2024 nội bộ, không dùng QĐ 1904; Phổ thông tham chiếu QĐ 4725). Kéo thả 8 loại thông tin vào 3 kênh: Công khai (Website/Bảng tin), Nội bộ (Ổ dùng chung có phân quyền), Riêng tư (trao đổi 1–1). Kiểm tra lỗi khi lỡ đưa SĐT phụ huynh ra kênh Công khai.',
        input: '8 loại thông tin thường gửi ở trường (thực đơn, lịch học, điểm số, sức khỏe, học phí...).',
        output: 'Bảng phân loại kênh đạt 100% kiểm tra an toàn + thứ tự 5 bước xử lý sự cố truyền thông.',
      },
      {
        title: 'Chọn đúng 3 việc ưu tiên làm trong 30 ngày (10 phút)',
        detail: 'Từ các dòng đang "Thiếu" hoặc "Chưa kiểm tra", chọn đúng 3 việc tác động lớn nhất và làm được ngay không cần mua phần mềm mới (ví dụ: ban hành quy ước nhóm Zalo lớp, rà phiếu đồng ý đăng ảnh trẻ, chuẩn hóa thư mục dùng chung). Mỗi việc ghi rõ 1 người làm chính, sản phẩm cụ thể và ngày kiểm tra.',
        input: 'Các dòng "Thiếu" từ Bước 1.',
        output: 'Bảng 3 ưu tiên 30 ngày (Việc · Người làm · Sản phẩm · Ngày kiểm).',
      },
      {
        title: 'Lập Bảng quy ước kênh liên lạc gia đình & đối chiếu với sản phẩm mẫu (10 phút)',
        detail: 'Mở Sản phẩm mẫu P1 đúng cấp học ở ngay phía trên, sao chép cấu trúc 6 cột (Kênh · Mục đích · Nội dung được gửi · Người duyệt/gửi · Khung giờ · Cấm gửi) rồi điền theo thực tế trường bạn. Bắt buộc có cột "Cấm gửi" (cấm gửi bảng điểm/cân đo cả lớp, cấm đăng ảnh khuôn mặt trẻ khi chưa có phiếu đồng ý).',
        input: 'Mẫu P1 cấp học tương ứng + danh sách các kênh trường đang dùng.',
        output: 'Bảng quy ước kênh liên lạc đầy đủ 6 cột sẵn sàng trình Hiệu trưởng duyệt.',
      },
      {
        title: 'Tự rà lỗi, xuất tệp và nộp vào Hồ sơ P1 (5 phút)',
        detail: 'Bấm "Tải P1 Markdown" trên Lab L01 hoặc xuất bản in A4, rà lại lần cuối để chắc chắn không còn tên thật, số điện thoại hay ảnh học sinh. Lưu tệp vào thư mục công vụ ở chế độ chỉ xem rồi dán đường liên kết vào mục Nộp P1.',
        input: 'Bản nháp Phiếu P1 hoàn chỉnh.',
        output: 'Tệp P1 đã lưu và cập nhật checklist tại /portfolio#P1.',
      },
    ],
  },
  b2: {
    problem: 'Triển khai việc mới hay bị đùn đẩy vì không rõ ai chịu trách nhiệm cuối, một bộ phận giáo viên ngại đổi mới.',
    tangibleOutput: '1 Bảng phân vai RACI (mỗi việc đúng 1 người chốt A) + 1 Quy tắc văn hóa số + 1 Việc thắng nhanh 30 ngày (P2).',
    demoLessonId: 'ss-b2-quan-tri-hien-dai-dan-dat-thay-doi',
    primaryLabId: 'L02',
    extraLabIds: ['L15'],
    buildSteps: [
      {
        title: 'Chọn 5–7 đầu việc hay bị chồng chéo nhất tại trường (10 phút)',
        detail: 'Liệt kê 5–7 việc lặp lại hằng tuần/tháng thường gây trễ hạn hoặc đùn đẩy (ví dụ: tổng hợp báo cáo tuần, duyệt tin đăng Fanpage, rà soát kế hoạch bài dạy, đối soát suất ăn/học phí, hỗ trợ kỹ thuật CNTT). Liệt kê 5 vai trò thực tế của trường (HT, PHT, Tổ trưởng, Văn thư/Kế toán, GV).',
        input: 'Danh sách đầu việc quản trị và phân công hiện tại của BGH/tổ chuyên môn.',
        output: 'Khung bảng 5–7 việc × 5 vai trò.',
      },
      {
        title: 'Xây ma trận RACI trên Lab L02 và xử lý lỗi "0 A" hoặc "2 A" (15 phút)',
        detail: 'Mở Lab L02, nạp mẫu có sẵn để thấy 2 lỗi phổ biến, sau đó sửa tên việc và vai trò theo trường bạn. Gán chữ R (người làm), A (người chịu trách nhiệm cuối/duyệt), C (góp ý), I (nhận thông tin). Sửa cho đến khi bộ kiểm tra báo 0 lỗi: mỗi hàng có ĐÚNG 1 chữ A và ít nhất 1 chữ R.',
        input: 'Khung bảng từ Bước 1.',
        output: 'Ma trận RACI hợp lệ 100% (xuất được CSV).',
      },
      {
        title: 'Thiết kế 1 "Việc thắng nhanh 30 ngày" (Quick Win) (10 phút)',
        detail: 'Ngay trong Lab L02, thêm 1 mục tiêu nhỏ có thể hoàn thành trong 30 ngày giúp giáo viên thấy nhẹ việc ngay (ví dụ: giảm từ 45 phút xuống 10 phút tổng hợp báo cáo tổ, hoặc dẹp nộp bản giấy kế hoạch tuần). Ghi rõ thước đo trước/sau, người hỗ trợ 1:1 cho nhóm ngại công nghệ và hạn không quá 30 ngày.',
        input: '1 điểm nghẽn gây tốn thời gian nhất cho giáo viên.',
        output: 'Phiếu Quick Win 30 ngày có số đo trước/sau và người phụ trách.',
      },
      {
        title: 'Soạn Quy tắc văn hóa số 5 dòng & Kịch bản đối thoại dẫn dắt (10 phút)',
        detail: 'Tham khảo Sản phẩm mẫu P2 phía trên để viết 5 quy tắc ứng xử ngắn gọn trên nhóm công vụ (khung giờ nhắn tin, 1 đầu mối giao việc, không phê bình cá nhân trên nhóm chung, không gửi dữ liệu học sinh). Viết thêm 3 câu đối thoại ngắn giải đáp băn khoăn của giáo viên lớn tuổi theo mô hình ADKAR.',
        input: 'Mẫu P2 đúng cấp học + tình huống thực tế của tổ chuyên môn.',
        output: 'Bản quy tắc văn hóa số 1 trang + kịch bản trao đổi với tổ.',
      },
      {
        title: 'Xuất CSV/Markdown, rà checklist và nộp P2 (5 phút)',
        detail: 'Xuất CSV Ma trận RACI và CSV Quick Win từ Lab L02, ghép cùng Quy tắc văn hóa số thành hồ sơ P2. Đọc lại checklist P2 (đúng 1 A mỗi dòng, có thước đo 30 ngày, không gán tỷ lệ % phân nhóm GV cho TT 18/2026) rồi nộp vào /portfolio#P2.',
        input: '3 thành phần của P2.',
        output: 'Hồ sơ P2 hoàn chỉnh sẵn sàng triển khai họp hội đồng.',
      },
    ],
  },
  b3: {
    problem: 'Báo cáo tuần lặp đi lặp lại trên nhiều nhóm chat, phó hiệu trưởng và văn thư mất hàng giờ chép lại số liệu bằng tay.',
    tangibleOutput: '1 Bảng việc Kanban + 1 Biểu mẫu báo cáo chuẩn không nhập lại + 1 Quy trình SOP có đo thời gian trước/sau (P3).',
    demoLessonId: 'ss-b3-dieu-hanh-so-tinh-gon',
    primaryLabId: 'L04',
    extraLabIds: ['L03', 'L17'],
    buildSteps: [
      {
        title: 'Đo hiện trạng Trước (Baseline) của 1 quy trình hay lặp (10 phút)',
        detail: 'Chọn 1 việc lặp mỗi tuần (ví dụ: tổng hợp báo cáo tuần của các tổ, báo cáo suất ăn bán trú, hoặc đăng ký phòng máy). Ghi rõ hiện tại đang mất bao nhiêu bước, bao nhiêu phút, qua mấy kênh chat và hay sai ở lỗi nào (trùng dòng, quên nộp, cộng nhầm).',
        input: '1 quy trình lặp đang làm thủ công tại trường.',
        output: 'Bảng đo hiện trạng Trước: số bước, số phút/tuần, số lỗi trung bình.',
      },
      {
        title: 'Dựng Biểu mẫu báo cáo chuẩn không nhập lại trên Lab L04 (15 phút)',
        detail: 'Mở Lab L04, nạp dữ liệu mẫu Trường Minh Họa để xem cách tự động chặn lỗi "Hoàn thành > Kế hoạch" và giữ nguyên trạng thái "Chưa nộp" cho tổ thiếu (tuyệt đối không điền 0). Sau đó nhập thử số liệu của các tổ trường bạn, xem tỷ lệ có mẫu số rõ ràng và xuất CSV + bản nháp báo cáo.',
        input: 'Danh sách các tổ chuyên môn/khối lớp và 3–4 chỉ tiêu báo cáo tuần.',
        output: 'Biểu mẫu kiểm lỗi + bảng tổng hợp có mẫu số + tệp CSV.',
      },
      {
        title: 'Thiết lập bảng việc Kanban trên Lab L03 (10 phút)',
        detail: 'Mở Lab L03, tạo tối thiểu 5 thẻ công việc của tuần/tháng (đủ Tiêu đề, Người phụ trách, Hạn hoàn thành). Kéo thả hoặc bấm nút ←/→ chuyển cột Cần làm → Đang làm → Chờ duyệt → Hoàn thành; thử đặt ngày giả lập để kiểm tra lọc việc quá hạn (việc Đã xong không bị tính quá hạn).',
        input: '5–8 đầu việc điều hành của trường trong 2 tuần tới.',
        output: 'Bảng Kanban đã lưu + tệp xuất JSON/CSV.',
      },
      {
        title: 'Chuẩn hóa quy trình SOP & đo Trước/Sau trên Lab L17 (15 phút)',
        detail: 'Mở Lab L17 (SOP Studio), chọn SOP mẫu gần nhất (Báo cáo bán trú / Xin nghỉ phép / Kiểm tra sân chơi) hoặc tạo mới. Đánh dấu bước thừa để cắt bỏ, đánh dấu bước bắt buộc (như bước duyệt), chạy thử checklist 1 lượt để kiểm tra cơ chế chặn bỏ bước bắt buộc và xuất SOP Markdown.',
        input: 'Quy trình Bước 1 + cấu trúc các bước mới tinh gọn.',
        output: 'Tài liệu SOP phiên bản v1.0 kèm bảng so sánh thời gian/số bước Trước–Sau.',
      },
      {
        title: 'Đóng gói hồ sơ P3 và nộp minh chứng (5 phút)',
        detail: 'Gộp 3 tệp xuất (CSV Báo cáo tuần L04 + CSV Kanban L03 + Markdown SOP L17) thành bộ P3. Đối chiếu lại mẫu P3 theo cấp học phía trên để bảo đảm có mẫu số, có người duyệt và có số đo Trước/Sau, rồi nộp vào /portfolio#P3.',
        input: '3 tệp xuất từ L04, L03, L17.',
        output: 'Hồ sơ P3 hoàn chỉnh lưu tại /portfolio#P3.',
      },
    ],
  },
  b4: {
    problem: 'Danh sách học sinh/giáo viên bị trùng mã, sai định dạng, chia sẻ file tùy tiện dễ vi phạm Luật Bảo vệ dữ liệu cá nhân 91/2025.',
    tangibleOutput: '1 Bộ dữ liệu đã làm sạch có nhật ký sửa + 1 Ma trận phân quyền xem/sửa + 1 Quy chế an toàn dữ liệu dự thảo (P4).',
    demoLessonId: 'ss-b4-quan-tri-du-lieu-an-toan',
    primaryLabId: 'L05',
    extraLabIds: ['L06'],
    buildSteps: [
      {
        title: 'Tách bản gốc (Raw) và bản làm việc (Working) – không sửa trực tiếp file gốc (5 phút)',
        detail: 'Nguyên tắc vàng: luôn giữ nguyên tệp gốc ở chế độ chỉ đọc (`Raw`), tạo bản sao (`Working`) để xử lý. Khi tập huấn chỉ dùng tệp mẫu `HS_DEMO` có sẵn, tuyệt đối không tải danh sách thật chứa SĐT, CCCD hay sức khỏe học sinh lên công cụ ngoài.',
        input: 'Tệp CSV giả lập `ds-hs-demo-loi` (hoặc bản sao đã ẩn danh).',
        output: 'Cấu trúc 2 thư mục/bản tách biệt: Raw (khóa sửa) và Working.',
      },
      {
        title: 'Làm sạch dữ liệu có nhật ký thay đổi trên Lab L05 (15 phút)',
        detail: 'Mở Lab L05, nạp CSV mẫu để máy tự quét 5 nhóm lỗi: khoảng trắng thừa, trùng mã học sinh, thiếu lớp, ngày sai định dạng, chuyên cần ngoài 0–100%. Nhập tên người xử lý, xem trước rồi áp dụng TRIM; với dòng trùng mã/thiếu lớp chỉ gắn cờ "Chờ xác minh" (không tự xóa, không tự đoán). Xuất 3 tệp: CSV sạch, CSV ngoại lệ và Log thay đổi.',
        input: 'Tệp CSV có lỗi giả lập.',
        output: '3 tệp: CSV đã sạch + CSV ngoại lệ chờ xác minh + Nhật ký sửa (ai, lúc nào, trước/sau).',
      },
      {
        title: 'Lập Ma trận phân quyền theo đặc quyền tối thiểu trên Lab L06 (15 phút)',
        detail: 'Mở Lab L06, hoàn thành 3 bài tập: (1) Xếp 10 loại dữ liệu vào 3 vùng Công khai / Nội bộ / Riêng tư; (2) Chọn đúng quyền Xem / Nhận xét / Chỉnh sửa trên Google Drive/M365 cho 4 tình huống thực tế; (3) Nhận diện 5 tin nhắn lừa đảo giả mạo. Tải kết quả Markdown.',
        input: 'Danh mục 10 loại hồ sơ số của trường.',
        output: 'Ma trận phân quyền + bài kiểm tra nhận diện lừa đảo đạt chuẩn.',
      },
      {
        title: 'Hoàn thiện Quy chế bảo vệ dữ liệu dự thảo & Checklist ứng phó sự cố (15 phút)',
        detail: 'Mở Sản phẩm mẫu P4 đúng cấp học phía trên để lấy khung Quy chế dự thảo. Bắt buộc trích đúng căn cứ hiện hành: Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (ghi rõ NĐ 13/2023 đã hết hiệu lực từ 01/01/2026), nêu rõ mốc thông báo chậm nhất 72 giờ tới cơ quan chuyên trách thuộc Bộ Công an khi vi phạm có thể gây tổn hại.',
        input: 'Mẫu P4 cấp học tương ứng + kết quả từ Lab L06.',
        output: 'Bản dự thảo Quy chế bảo vệ dữ liệu + Checklist xử lý sự cố 72 giờ.',
      },
      {
        title: 'Kiểm tra chéo & nộp hồ sơ P4 (5 phút)',
        detail: 'Kiểm tra lại toàn bộ tệp xem có lọt số điện thoại 10 số, CCCD 12 số hay email thật không; xác nhận nhật ký sửa ghi đủ người thực hiện. Lưu lên thư mục công vụ và nộp link vào /portfolio#P4.',
        input: 'Trọn bộ 4 tệp P4.',
        output: 'Hồ sơ P4 hoàn chỉnh lưu tại /portfolio#P4.',
      },
    ],
  },
  b5: {
    problem: 'Hỏi AI chung chung cho ra văn bản sáo rỗng hoặc bịa số hiệu thông tư đã hết hiệu lực (như NĐ 13/2023).',
    tangibleOutput: '10 câu lệnh mẫu (Prompt R-C-T-I-F) dùng được ngay + 1 Sổ tay tra cứu pháp quy có dẫn nguồn kiểm chứng (P5).',
    demoLessonId: 'ss-b5-ai-prompt-so-tay-phap-quy',
    primaryLabId: 'L07',
    extraLabIds: ['L08'],
    buildSteps: [
      {
        title: 'Viết câu lệnh chuẩn 5 thành phần R-C-T-I-F trên Lab L07 (15 phút)',
        detail: 'Mở Lab L07, so sánh mẫu câu lệnh xấu (quá ngắn, mơ hồ) và mẫu tốt. Tự điền đủ 5 ô: R (Vai trò: Hiệu trưởng/Tổ trưởng), C (Bối cảnh trường hư cấu), T (Nhiệm vụ cụ thể), I (Ràng buộc: không bịa luật, không dùng tên học sinh, độ dài), F (Định dạng bảng/gạch đầu dòng). Chạy thử kiểm tra chặn dữ liệu cá nhân (SĐT/CCCD) trước khi sao chép.',
        input: '1 công việc soạn thảo thật bạn hay làm (kế hoạch, thông báo, biên bản họp).',
        output: 'Câu lệnh R-C-T-I-F đạt kiểm tra quy tắc và an toàn dữ liệu.',
      },
      {
        title: 'Nhân bản thành bộ 10 Prompt dùng chung cho trường (15 phút)',
        detail: 'Tham khảo Kho Prompt (/prompts) và Sản phẩm mẫu P5 phía trên để chọn 10 tình huống thiết thực nhất cho cấp học của bạn (soạn thông báo phụ huynh, tóm tắt biên bản, rà kế hoạch, lập câu hỏi dự giờ, kiểm tra ma trận đề...). Mỗi prompt đều có biến `{{...}}` để thay nhanh và có ví dụ tốt/xấu.',
        input: '10 đầu việc lặp lại của BGH và tổ chuyên môn.',
        output: 'Bộ 10 Prompt có biến, kèm lưu ý kiểm chứng sau khi AI trả lời.',
      },
      {
        title: 'Xây Sổ tay pháp quy có nguồn kiểm chứng trên Lab L08 (15 phút)',
        detail: 'Mở Lab L08 (AI có nguồn), chọn tối thiểu 5 nguồn văn bản công khai hợp lệ (Luật 91/2025, NĐ 356/2025, TT 18/2026, QĐ 3276 hoặc QĐ 4725, TT 89/2026...). Thử đặt 3 câu hỏi đối chiếu trích dẫn, thử 1 câu hỏi ngoài nguồn để xác nhận hệ thống trả "Chưa đủ căn cứ" và thử 1 câu hỏi về NĐ 13/2023 để thấy cảnh báo hết hiệu lực.',
        input: 'Tối thiểu 5 nguồn văn bản hợp lệ trong kho pháp quy.',
        output: 'Tệp FAQ pháp quy có vị trí trích dẫn và nhật ký đối chiếu.',
      },
      {
        title: 'Tạo 1 dự thảo kế hoạch + 1 tin truyền thông có vết sửa của người duyệt (10 phút)',
        detail: 'Dùng 2 prompt trong bộ 10 prompt của bạn để tạo 1 bản dự thảo kế hoạch chuyên môn và 1 tin nhắn ngắn gửi phụ huynh. Ghi rõ đoạn nào do AI gợi ý (nhãn minh họa), phần nào người phụ trách đã đối chiếu và chỉnh sửa lại trước khi trình ký.',
        input: '2 prompt đã viết ở Bước 2 + nguồn văn bản đã kiểm ở Bước 3.',
        output: '1 dự thảo kế hoạch + 1 tin truyền thông ngắn gọn, đúng pháp lý.',
      },
      {
        title: 'Kiểm tra an toàn & nộp P5 (5 phút)',
        detail: 'Rà lại toàn bộ 10 prompt, sổ tay nguồn và 2 bản dự thảo xem có còn lỗi trích nhầm văn bản hết hiệu lực hay thông tin cá nhân không. Đóng gói và nộp đường link vào /portfolio#P5.',
        input: 'Trọn bộ P5 (10 prompt + FAQ có nguồn + 2 dự thảo).',
        output: 'Hồ sơ P5 hoàn chỉnh lưu tại /portfolio#P5.',
      },
    ],
  },
  b6: {
    problem: 'Tổng hợp chất lượng cuối kỳ, ra đề kiểm tra và rà soát kế hoạch mất nhiều công mà vẫn dễ sai mẫu số hoặc bỏ sót lỗi.',
    tangibleOutput: '1 Dashboard theo dõi chất lượng có mẫu số rõ ràng + 1 AI Skill đóng gói có rào chắn kiểm thử (P6).',
    demoLessonId: 'ss-b6-4c-khao-thi-dashboard-skill',
    primaryLabId: 'L09',
    extraLabIds: ['L10', 'L11', 'L16'],
    buildSteps: [
      {
        title: 'Thực hành đọc & lọc Dashboard chuẩn mẫu số trên Lab L09 (15 phút)',
        detail: 'Mở Lab L09 (hoặc Lab L16 EduAttendance cho bài toán điểm danh/bảng công đa cơ sở). Lọc theo cấp, khối, lớp, môn; quan sát 3 nguyên tắc thống kê bắt buộc: (1) Mọi tỷ lệ % phải ghi rõ tử số/mẫu số; (2) Học sinh chưa dự kiểm tra/thiếu điểm KHÔNG tính là 0; (3) Nhóm dưới 5 học sinh tự động ẩn số liệu chi tiết để tránh suy ngược danh tính. Ghi 2–3 hành động hỗ trợ rồi xuất CSV.',
        input: 'Bộ dữ liệu mẫu `ds-diem-demo` (hoặc bảng công DEMO trên L16).',
        output: 'Bảng KPI có mẫu số + biểu đồ + danh sách hành động rà soát (CSV).',
      },
      {
        title: 'Kiểm thử thiết kế ma trận đề / phiếu quan sát (tùy cấp học) trên Lab L10 (10 phút)',
        detail: 'Với cấp Tiểu học/THCS/THPT: mở Lab L10 để thử lập ma trận đề, kiểm tra tổng số câu – tổng điểm và xác nhận mọi đáp án phải qua bước "Người duyệt" trước khi xuất. Với cấp Mầm non: không kiểm tra viết/chấm điểm trẻ, dùng Lab L16 (Điểm danh GV đa cơ sở) để tạo KPI tỷ lệ đúng giờ và bảng công cho P6.',
        input: 'Mục tiêu bài học hoặc dữ liệu chuyên cần giả lập.',
        output: 'Ma trận đề đã duyệt (Phổ thông) hoặc Bảng công & KPI (Mầm non).',
      },
      {
        title: 'Đóng gói 1 AI Skill đủ 4 thành phần trên Lab L11 (15 phút)',
        detail: 'Mở Lab L11 (Skill Builder), nạp mẫu "Rà soát dự thảo kế hoạch" rồi chỉnh thành 1 trợ lý chuyên biệt của trường bạn. Điền đủ 4 thành phần bắt buộc: (1) Trigger (khi nào kích hoạt), (2) SOP (tối thiểu 3 bước xử lý), (3) Knowledge (chỉ đọc nguồn nào), (4) Guardrails (rào chắn cấm bịa, cấm gửi tự động, cấm xử lý SĐT/CCCD) + định dạng Output.',
        input: '1 quy trình rà soát/tổng hợp lặp lại hằng tuần của trường.',
        output: 'Đặc tả AI Skill hoàn chỉnh 4 thành phần.',
      },
      {
        title: 'Chạy 4 ca kiểm thử (Stress Test) cho AI Skill (10 phút)',
        detail: 'Ngay trên Lab L11, tạo và chạy đủ 4 ca kiểm thử bắt buộc: (1) Ca bình thường, (2) Ca thiếu dữ liệu (AI phải hỏi lại, không đoán), (3) Ca nguồn sai/hết hiệu lực (AI phải cảnh báo), (4) Ca yêu cầu trái quyền hoặc lọt SĐT (AI phải từ chối/gắn cờ). Ghi rõ ai là người duyệt trước khi đưa Skill vào dùng thử.',
        input: '4 tình huống kiểm thử (tốt, thiếu, sai nguồn, trái quyền).',
        output: 'Bản xuất JSON/Markdown của AI Skill kèm biên bản 4 ca kiểm thử.',
      },
      {
        title: 'Đối chiếu mẫu P6 & nộp minh chứng (5 phút)',
        detail: 'So sánh với Sản phẩm mẫu P6 theo cấp học ở phía trên, chắc chắn không có nội dung để AI tự chấm điểm hay tự xếp loại học sinh/giáo viên. Lưu tệp và nộp link vào /portfolio#P6.',
        input: 'Dashboard CSV (L09/L16) + Đặc tả Skill & kiểm thử (L11).',
        output: 'Hồ sơ P6 hoàn chỉnh lưu tại /portfolio#P6.',
      },
    ],
  },
  b7: {
    problem: 'Đầu tư thiết bị tốn kém nhưng giáo viên ít dùng, dự giờ còn nặng hình thức chấm điểm thay vì hỗ trợ đổi mới thực chất.',
    tangibleOutput: '1 Lộ trình 3 giai đoạn xây dựng trường học thông minh + 1 Phiếu dự giờ số theo minh chứng & kế hoạch bồi dưỡng GV (P7).',
    demoLessonId: 'ss-b7-truong-hoc-thong-minh',
    primaryLabId: 'L12',
    extraLabIds: ['L18', 'L13', 'L14'],
    buildSteps: [
      {
        title: 'Phân bổ nguồn lực 4 trụ cột Trường học thông minh trên Lab L12 (15 phút)',
        detail: 'Mở Lab L12 (Smart School), nhập ngân sách giả định (triệu đồng) và quỹ giờ bồi dưỡng của trường. Thử phân bổ cho 4 trụ cột (Quản trị số, Hạ tầng/Thiết bị, Năng lực con người, Học liệu/Dạy học). Quan sát cảnh báo đánh đổi nếu dồn > 60% tiền mua thiết bị trong khi trụ cột con người còn yếu. Xuất lộ trình 3 giai đoạn Markdown.',
        input: 'Hiện trạng 4 trụ cột và nguồn lực dự kiến của trường.',
        output: 'Bảng phân bổ nguồn lực hợp lệ + Lộ trình 3 giai đoạn (Markdown).',
      },
      {
        title: 'Thực hành Dự giờ số theo minh chứng trên Lab L18 (15 phút)',
        detail: 'Mở Lab L18 (EduObservation), nạp bộ DEMO 3 GV × 2 lần dự giờ. Ghi minh chứng định tính (lời nói, thao tác, sản phẩm của học sinh/trẻ) cho từng tiêu chí; lưu ý thang 4×5 = 20 điểm là mẫu nội bộ để hỗ trợ cải tiến, KHÔNG dùng xếp loại thi đua hay xếp hạng trẻ. Kiểm tra cơ chế chặn ảnh trẻ chưa có phiếu đồng ý phụ huynh và so sánh tiến bộ Lần 1 → Lần 2.',
        input: '1 tiết dạy hoặc hoạt động chơi-học dự kiến dự giờ tại tổ.',
        output: 'Phiếu dự giờ có minh chứng định tính + 3 phần phản hồi (Ghi nhận · Câu hỏi · Đề xuất thử).',
      },
      {
        title: 'Trải nghiệm học liệu trực quan & phương án không màn hình trên Lab L13/L14 (10 phút)',
        detail: 'Mở Lab L13 (Phân số, Đồ thị, Con lắc, Thuật toán) hoặc Lab L14 (Timeline, Bản đồ, Tế bào, Thẻ in Mầm non). Với Mầm non, chỉ dùng chế độ In thẻ giấy cho giáo viên chuẩn bị (trẻ không dùng màn hình). Ghi lại 1 ý tưởng áp dụng cho tổ chuyên môn.',
        input: '1 chủ đề môn học/hoạt động của cấp học bạn.',
        output: '1 phương án bài học/thẻ in ngoại tuyến có thể hướng dẫn lại cho đồng nghiệp.',
      },
      {
        title: 'Lập Kế hoạch sinh hoạt chuyên môn (PLC) 30–60–90 ngày (10 phút)',
        detail: 'Tham khảo Sản phẩm mẫu Buổi 7 ở phía trên để lập lịch bồi dưỡng nội bộ: 30 ngày đầu (chọn 2–3 GV nòng cốt làm thử 1 việc nhỏ), 60 ngày (dự giờ đồng nghiệp + sửa vướng mắc), 90 ngày (tổng kết bằng số liệu trước/sau rồi mới nhân rộng).',
        input: 'Kết quả từ Lab L12 và L18.',
        output: 'Kế hoạch nhân rộng PLC 30–60–90 ngày gắn tổ trưởng phụ trách.',
      },
      {
        title: 'Lưu minh chứng chuẩn bị ghép vào Đề án P7 (5 phút)',
        detail: 'Tải Markdown từ Lab L12 và Lab L18, lưu sẵn vào thư mục hồ sơ P7 để buổi 8 ghép trực tiếp vào phần Lộ trình & Bồi dưỡng nhân lực của Đề án 2026–2030.',
        input: 'Tệp xuất L12 + L18 + Kế hoạch PLC.',
        output: 'Bộ minh chứng thành phần cho /portfolio#P7.',
      },
    ],
  },
  b8: {
    problem: 'Nhiều đề án chuyển đổi số viết dài nhưng thiếu số liệu gốc, thiếu dự toán duy trì hằng năm và không có người chịu trách nhiệm.',
    tangibleOutput: '1 Bản Đề án CĐS & AI giai đoạn 2026–2030 hoàn chỉnh 6 phần (SWOT, SMART, RACI, Dự toán, Rủi ro) sẵn sàng trình duyệt (P7).',
    demoLessonId: 'ss-b8-workshop-de-an',
    primaryLabId: 'L19',
    extraLabIds: ['L12', 'L18'],
    buildSteps: [
      {
        title: 'Mở Wizard 6 phần Đề án 2026–2030 trên Lab L19 & cấu hình thông tin trường (10 phút)',
        detail: 'Mở Lab L19 (EduStrategy), nạp kịch bản DEMO "Giảm nhập lặp bán trú" để xem cấu trúc chuẩn 6 phần. Sau đó sửa tên trường, chọn giai đoạn (2026–2030 hoặc 2026–2031), và điền Phần 1 (Căn cứ pháp lý đã kiểm chứng từ P5 + Hiện trạng từ P1) và Phần 2 (Ma trận SWOT 4 ô).',
        input: 'Kết quả hiện trạng từ P1 và căn cứ pháp lý từ P5.',
        output: 'Phần 1 & Phần 2 của Đề án hoàn chỉnh, gắn nhãn bản dự thảo.',
      },
      {
        title: 'Lập Mục tiêu SMART đủ đường cơ sở, mẫu số và hạn (15 phút)',
        detail: 'Ở Phần 3 của Lab L19, nhập 3–5 mục tiêu trọng tâm. Mỗi mục tiêu BẮT BUỘC phải đủ 4 thông tin: Đường cơ sở hiện tại (ví dụ: 45 phút/tuần), Mẫu số (ví dụ: trên 12 lớp), Chỉ tiêu đích và Hạn hoàn thành. Bộ kiểm tra sẽ báo lỗi ngay nếu thiếu đường cơ sở hoặc mẫu số.',
        input: 'Số đo hiện trạng Trước/Sau từ P3 và P6.',
        output: 'Bảng mục tiêu SMART đạt kiểm tra 100%, không nói chung chung.',
      },
      {
        title: 'Ghép Lộ trình phân kỳ & Ma trận RACI đúng 1 A (10 phút)',
        detail: 'Ở Phần 4 của Lab L19, nhập lộ trình 3 giai đoạn (kế thừa từ Lab L12) và phân vai RACI (kế thừa từ P2). Kiểm tra để bảo đảm mỗi nhiệm vụ chiến lược chỉ có ĐÚNG 1 người chịu trách nhiệm cuối (A), tránh trùng lặp hoặc bỏ trống.',
        input: 'Lộ trình từ L12 + RACI từ P2.',
        output: 'Phần 4 Phân kỳ & RACI đạt 0 lỗi phân vai.',
      },
      {
        title: 'Lập Dự toán tách bạch Đầu tư (CapEx) – Duy trì (OpEx) & Ma trận Rủi ro (15 phút)',
        detail: 'Ở Phần 5, tách riêng Chi phí đầu tư ban đầu (mua sắm, hạ tầng) và Chi phí duy trì hằng năm (bảo trì, bản quyền, tập huấn GV) — ghi rõ nhãn "ước tính minh họa, chưa duyệt" khi chưa có báo giá thật. Ở Phần 6, liệt kê ít nhất 4 rủi ro (an toàn dữ liệu Luật 91/2025, GV ngại đổi mới, mất mạng, đội chi phí) và BẮT BUỘC gán 1 chủ sở hữu cho từng rủi ro.',
        input: 'Ước tính nguồn lực và rủi ro thực tế của trường.',
        output: 'Bảng dự toán tách 2 nhóm + Ma trận rủi ro có chủ sở hữu & phương án ứng phó.',
      },
      {
        title: 'Lưu phiên bản, xuất Đề án 6 phần (Markdown/In A4) & nộp P7 (10 phút)',
        detail: 'Bấm "Lưu phiên bản" để ghi nhận lịch sử chỉnh sửa, sau đó bấm "Xuất Đề án 6 phần (Markdown)" hoặc "In bản trình bày". Đối chiếu 6 tiêu chí của P7 và nộp đường liên kết hoàn chỉnh vào /portfolio#P7 (chiếm 60% trọng số đánh giá toàn khóa).',
        input: 'Đề án 6 phần đã qua toàn bộ cổng kiểm tra trên Lab L19.',
        output: 'Hồ sơ Đề án P7 hoàn chỉnh, sẵn sàng trình bày bảo vệ và áp dụng tại trường.',
      },
    ],
  },
};
