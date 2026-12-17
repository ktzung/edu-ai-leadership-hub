---
id: smp-tool-t11-lms-kho-hoc-lieu--thcs
lessonId: tool-t11-lms-kho-hoc-lieu
level: THCS
title: "Hồ sơ lớp mẫu LMS LOP_MAU_7_DEMO và kho học liệu Tiết kiệm nước – Trường THCS Minh Họa"
productType: "Phiếu thiết kế lớp mẫu LMS, rubric 3 tiêu chí, ma trận quyền, nhật ký phiên bản và thẻ kho (P7)"
summary: "Sản phẩm P7 hoàn chỉnh của một trường THCS hư cấu 24 lớp, dựng lớp mẫu LOP_MAU_7_DEMO trên Google Classroom cho học phần Tiết kiệm nước ở trường (v1.0), khắc phục sự cố tài khoản cá nhân và sửa đề không dấu vết, đạt 7/7 ca kiểm thử."
sessionIds: [b7]
portfolioId: P7
aiLevel: 2
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 24 lớp, 960 học sinh, 52 giáo viên"
roles: [GV, TTCM, PHT]
legalRefs:
  - id: tt09-2021
  - id: luat91-2025
    article: "Đ24 dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
reviewChecklist:
  - "Lớp mẫu LOP_MAU_7_DEMO chỉ có tài khoản công vụ GV và 2 tài khoản thử HS_DEMO_01, HS_DEMO_02; mã lớp đã tắt."
  - "Học phần HP1 đủ 4 thành phần, Nhiệm vụ 1 có hạn, hướng dẫn 3 dòng và rubric 3 tiêu chí Quan sát, Lập luận, Trình bày."
  - "Phản hồi riêng tư nêu rõ điều đã làm được và một bước tiếp theo cụ thể; GV chính và GV đồng dạy đã so khớp mức chấm."
  - "Sự cố sửa đề sau khi có bài nộp được xử lý bằng bản v1.1, nhật ký phiên bản và thông báo lớp, không làm mất bài cũ."
  - "Học phần đã đưa vào kho KHXH_7_HP1_TietKiemNuoc_v1.1 với siêu dữ liệu, người duyệt và bản PDF in giấy."
commonMistakes:
  - "Cho học sinh lớp 7 tự tạo tài khoản bằng email cá nhân có ảnh đại diện khuôn mặt thật khi trường chưa có quy định."
  - "Chia sẻ mã lớp lên nhóm công khai của phụ huynh khiến người ngoài trường vào xem bài làm."
  - "Sửa thẳng đề bài tập đã có học sinh nộp mà không ghi nhật ký phiên bản và không báo lớp."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu; phần nháp rubric và 3 câu hỏi nhanh dùng AI chat (Mức 2 theo prompt p-t11), sau đó GV A và GV B chỉnh sửa, chạy thử đủ 7 ca kiểm thử và trình TTCM duyệt."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu), xã Hòa Bình có 24 lớp, 960 học sinh và 52 giáo viên. Rút kinh nghiệm trực tiếp từ 5 sự cố ở mục 1 bài T11 (học sinh tự lập tài khoản email cá nhân, mã lớp lộ ra ngoài có 3 tài khoản lạ, sửa đề sau khi đã có 9 bài nộp, GV đồng dạy bị mời nhầm vai trò học sinh và học liệu thất lạc cuối năm), Tổ Khoa học xã hội quyết định chuẩn hóa lại từ đầu trên lớp mẫu `LOP_MAU_7_DEMO` trước khi trình Ban giám hiệu ban hành quy định dùng LMS chính thức cho khối 7. GV A (GV chính) và GV B (GV đồng dạy) sử dụng Google Classroom bằng tài khoản công vụ và 2 tài khoản thử `HS_DEMO_01`, `HS_DEMO_02` do quản trị viên cấp để dựng hoàn chỉnh học phần "HP1 – Tiết kiệm nước ở trường (v1.0)", chạy đủ 7 ca kiểm thử quyền – phiên bản và bàn giao hồ sơ P7 cho TTCM C duyệt đưa vào kho học liệu trường trong 3 ngày. Toàn bộ dữ liệu dưới đây là giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ LỚP MẪU LMS `LOP_MAU_7_DEMO` VÀ KHO HỌC LIỆU (P7 – THCS)**
Đơn vị: Trường THCS Minh Họa (hư cấu) · Nhóm thực hiện: GV A, GV B (Tổ KHXH) · Người duyệt kho: TTCM C · Ngày lập: 17/12/2026

**Phần 1. Kiểm soát quy định, tài khoản và mã lớp**
- Nền tảng: Google Workspace for Education do trường quản trị; đã đọc điều khoản độ tuổi và quyền riêng tư ngày 16/12/2026.
- Thành viên lớp mẫu: `gv-a@example.edu.vn` (GV chính), `gv-b@example.edu.vn` (GV đồng dạy – mời đúng thẻ Giáo viên), `pht-e@example.edu.vn` (CBQL dự giờ – quyền xem theo quy chế), `hs-demo-01@example.edu.vn` (`HS_DEMO_01`), `hs-demo-02@example.edu.vn` (`HS_DEMO_02`).
- Quy tắc mã lớp: Chỉ mời trực tiếp qua danh sách nội bộ, **tắt mã lớp** ngay sau khi đủ tài khoản thử; quản trị viên đã bật chặn tài khoản ngoài miền trường. Vì học sinh THCS dưới 16 tuổi và từ đủ 7 tuổi trở lên (Luật 91/2025 Điều 24), khi chưa có quy định và thông báo phụ huynh, học sinh thật lớp 7 chỉ dùng bộ phiếu in giấy.

**Phần 2. Cấu trúc học phần "HP1 – Tiết kiệm nước ở trường (v1.0)"**
1. **Tài liệu đọc:** *Nước ở trường mình đi đâu?* (tệp PDF 2 trang do GV A tự viết kèm sơ đồ hệ thống vòi nước giả lập, không sao chép nguồn có bản quyền).
2. **Bài tập có hạn & rubric:** *Nhiệm vụ 1: Phiếu quan sát vòi nước* — Hướng dẫn 3 dòng: (1) Ghi vị trí 4 khu vực vòi nước, (2) Đánh dấu tình trạng rò rỉ và đo thời gian nhỏ giọt 1 phút, (3) Đề xuất 1 giải pháp tiết kiệm nước tại lớp. Hạn nộp: 17:00 thứ Sáu tuần 1.
3. **Câu hỏi nhanh:** 3 câu trắc nghiệm kiểm tra hiểu khái niệm thất thoát nước (ghi rõ: *Không tính điểm chính thức*).
4. **Thông báo:** *Lịch trình bày nhóm tuần 2* (khóa bình luận công khai, trao đổi thắc mắc trong khung phản hồi riêng của bài).

**Phần 3. Rubric 3 tiêu chí và phản hồi thử nghiệm**

*Nháp AI theo prompt `p-t11` (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):* AI gợi ý rubric 3 tiêu chí Quan sát, Lập luận, Trình bày theo 4 mức 0–3 và 3 câu hỏi nhanh. *Phần GV A và GV B đã chỉnh sửa:* Thay mô tả mơ hồ "quan sát tốt" bằng số lượng vị trí cụ thể (đủ 4 khu vực vòi nước), bổ sung yêu cầu có số liệu đo thời gian nhỏ giọt và ghi rõ điểm mức 0–3 trên LMS chỉ để phản hồi tiến độ, không thay sổ điểm chính thức.

| Tiêu chí | Mức 0 | Mức 1 | Mức 2 | Mức 3 |
|---|---|---|---|---|
| Quan sát | Không ghi vị trí vòi nước | Ghi dưới 3 vị trí, thiếu mô tả tình trạng | Ghi đủ 4 vị trí và tình trạng khóa/rò rỉ | Ghi đủ 4 vị trí, có số liệu đo thời gian nhỏ giọt |
| Lập luận | Không nêu đề xuất | Đề xuất chung chung ("tiết kiệm nước") | Đề xuất gắn với ít nhất 1 vị trí rò rỉ đã quan sát | Giải thích rõ lợi ích và cách học sinh tự thực hiện được |
| Trình bày | Phiếu bỏ trống nhiều ô | Điền đủ ô nhưng khó đọc, thiếu tên khu vực | Bảng rõ ràng, dễ đối chiếu từng khu vực | Bố cục sạch, có tóm tắt 2 dòng ở cuối phiếu |

*Đối chiếu phản hồi giữa hai GV:*
- Bài `HS_DEMO_01` (nộp đúng hạn): GV A đánh dấu Quan sát [2], Lập luận [1], Trình bày [2]; nhận xét riêng tư: *"Em đã ghi đủ vị trí 4 vòi. Bước tiếp theo: đo thời gian nhỏ giọt ở vòi nhà B để đề xuất có số liệu."* → Đã bấm **Trả bài**.
- Bài `HS_DEMO_02` (nộp muộn): GV B chấm bằng cùng rubric, cho Quan sát [2], Lập luận [2], Trình bày [1]; nhận xét riêng tư chỉ ra bước bổ sung tiêu đề cột. GV A chấm thử lại bài này trên phiếu giấy: kết quả trùng khớp cả 3 tiêu chí.

**Phần 4. Ma trận phân quyền và Nhật ký phiên bản**

| Vai trò | Xem học phần | Nộp bài | Chấm & Phản hồi | Sửa học phần / Tạo v1.1 | Quản lý mã lớp |
|---|---|---|---|---|---|
| GV A (GV chính) | Có | Không | Có (riêng tư) | Có (ghi nhật ký) | Tắt/đặt lại mã |
| GV B (GV đồng dạy) | Có | Không | Có (riêng tư) | Có (phối hợp GV A) | Không tự bật mã |
| PHT E (CBQL dự giờ) | Có | Không | Xem để góp ý chuyên môn | Không | Không |
| `HS_DEMO_01`, `HS_DEMO_02` | Có | Chỉ bài mình | Xem bài mình | Không | Không |
| Tài khoản ngoài trường | Không | Không | Không | Không | Bị chặn |

*Nhật ký phiên bản:*
- `v1.0` · 15/12/2026 · GV A · Tạo học phần HP1 đủ 4 thành phần và giao thử cho `HS_DEMO_01`, `HS_DEMO_02`.
- `v1.1` · 17/12/2026 · GV A · Cố ý thử tình huống sửa câu hỏi số 2 trong Nhiệm vụ 1 (thêm đơn vị đo giây/phút) sau khi đã có 2 bài nộp thử. Xử lý: không sửa đè làm lệch bài đã nộp; tạo bài tập `Nhiệm vụ 1 (v1.1)`, giữ nguyên `v1.0` và 2 bài nộp cũ, đồng thời đăng thông báo giải thích ảnh hưởng tới người học.

**Phần 5. Kết quả kiểm thử 7 ca trên cửa sổ ẩn danh**

| Ca | Thao tác kiểm thử | Kết quả thực tế | Đạt/Không |
|---|---|---|---|
| 1 | Tài khoản ngoài tổ chức nhập mã lớp | Bị chặn (mã lớp đã tắt và chặn miền ngoài) | Đạt |
| 2 | `HS_DEMO_01` mở Nhiệm vụ 1 trên máy tính và điện thoại thử | Chỉ thấy bài của mình, không thấy bài `HS_DEMO_02`, không vỡ bố cục | Đạt |
| 3 | `HS_DEMO_02` nộp bài sau 17:00 thứ Sáu | Hệ thống gắn nhãn "Nộp muộn" | Đạt |
| 4 | GV B mở bài nộp của `HS_DEMO_02` | Chấm theo rubric và trả bài riêng tư thành công | Đạt |
| 5 | PHT E mở lớp mẫu để dự giờ | Xem được cấu trúc học phần và phản hồi, không sửa được đề | Đạt |
| 6 | Sửa đề sau khi đã có bài nộp thử | Có dòng nhật ký `v1.1` và thông báo lớp rõ ràng | Đạt |
| 7 | Kiểm tra bản `v1.0` sau khi tạo `v1.1` | Bản `v1.0` và 2 bài nộp cũ còn nguyên vẹn | Đạt |

**Phần 6. Hồ sơ đưa vào kho học liệu trường và bản in**
- **Mã thư mục kho:** `KHXH_7_HP1_TietKiemNuoc_v1.1`
- **Thẻ siêu dữ liệu:** Cấp: THCS · Lớp: 7 · Môn: Khoa học xã hội / Hoạt động trải nghiệm · Phiên bản: v1.1 (17/12/2026) · Giấy phép: Học liệu nội bộ trường tự biên soạn · Tác giả: GV A, GV B · Người duyệt: TTCM C · Bản in tương ứng: `KHXH_7_HP1_BanIn.pdf` (4 trang gồm tài liệu đọc, phiếu quan sát, rubric và 3 câu hỏi nhanh). Tuyệt đối không đưa bài làm của tài khoản thử vào kho.

## 3. Vì sao mẫu này đạt

Hồ sơ đạt mức cao nhất (mức 3/3) ở cả ba tiêu chí rubric bài T11 và giải quyết trực diện toàn bộ 5 sự cố nêu ở mục 1 bài học. Về **Cấu trúc học phần và giao bài**, học phần đủ 4 thành phần theo trình tự sư phạm rõ ràng, có bản PDF in giấy và đã kiểm thử hiển thị trên màn hình điện thoại bằng tài khoản thử. Về **Phản hồi**, giáo viên chấm theo rubric 3 tiêu chí, đưa ra lời nhận xét riêng tư kèm bước tiếp theo đo được, đồng thời kiểm tra độ nhất quán giữa GV chính và GV đồng dạy. Về **Phiên bản và quyền**, ma trận phân quyền tách bạch rõ 5 nhóm vai trò, tắt mã lớp, xử lý chuẩn xác ca sửa đề sau khi có bài nộp (tạo `v1.1`, giữ `v1.0`), đạt 7/7 ca kiểm thử ẩn danh và bàn giao vào kho học liệu trường có đủ siêu dữ liệu và người duyệt. Để duy trì lâu dài, tổ nên theo dõi định kỳ 2 chỉ số: tỷ lệ bài nộp được phản hồi trong 7 ngày và 0 trường hợp sửa đề không có nhật ký.

## 4. Điều chỉnh cho trường của bạn

Nếu trường THCS sử dụng Moodle do Sở hoặc trường quản trị, GV có thể dùng tính năng "Chuyển vai trò sang học viên" để kiểm nhanh giao diện và dùng chức năng "Sao lưu khóa học" cuối học kỳ để lưu bản `v1.0` vào kho. Trường có nhiều học sinh ở vùng khó khăn thiếu điện thoại/máy tính vẫn giữ nguyên học phần trên LMS cho GV dùng chung, còn học sinh nhận bản in `KHXH_7_HP1_BanIn.pdf` nộp giấy và GV ghi mức rubric ngay cuối tờ phiếu. Trước khi chuyển từ lớp mẫu `LOP_MAU_7_DEMO` sang lớp thật 7A–7F, PHT phải trình Hiệu trưởng ban hành quy định dùng LMS gồm: quy trình cấp tài khoản học sinh do trường quản trị, mẫu thông báo phụ huynh theo Luật 91/2025 và quy ước lưu trữ học liệu cuối năm.
