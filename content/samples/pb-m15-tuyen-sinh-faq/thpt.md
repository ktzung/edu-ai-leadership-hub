---
id: smp-pb-m15-tuyen-sinh-faq--thpt
lessonId: pb-m15-tuyen-sinh-faq
level: THPT
title: "Sổ câu hỏi 24 câu, bản nháp p-m15 và FAQ tuyển sinh lớp 10 – Trường THPT Minh Họa"
productType: "Sổ câu hỏi 24 câu + bảng đếm chuẩn M15 + sổ nguồn + FAQ 6 câu tự tính trạng thái + biên bản kiểm thử Lab L08"
summary: "Sản phẩm P5 của một trường THPT hư cấu 30 lớp cho mùa tuyển sinh lớp 10, gồm phân tích 24 câu hỏi giả lập theo 6 chủ đề và 3 kênh, sổ nguồn KH_TS_DEMO, bản nháp AI từ prompt p-m15 đã đối chiếu sửa, bảng FAQ tự tính trạng thái và quy tắc chặn dự đoán điểm chuẩn."
sessionIds: [b5]
portfolioId: P5
aiLevel: 2
school: "Trường THPT Minh Họa, phường Thành Vinh (hư cấu), 30 lớp, 1.260 học sinh, tuyển sinh lớp 10"
roles: [HT, PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: luat91-2025
    article: "Đ24 dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
reviewChecklist:
  - "Trang đếm cho đúng 6 chủ đề (7/5/4/3/2/3) và ba tỷ lệ 58,3% / 29,2% / 12,5% trên cùng mẫu số 24 câu."
  - "Không có con số chỉ tiêu, điểm chuẩn, môn thi hay mốc ngày nào nằm ngoài văn bản nguồn đã duyệt."
  - "Câu hỏi dự đoán khả năng đỗ lớp 10 và chọn tổ hợp môn để chắc đỗ đều gắn Chuyển người, không dùng AI dự đoán."
  - "Mọi câu trạng thái ĐƯỢC ĐĂNG có đủ mã nguồn – mục, chức danh người duyệt và hạn rà soát."
  - "Đã kiểm thử đủ ca ngoài nguồn và chỉ dẫn nhúng trên Lab L08 trước khi áp dụng cho tổ trực."
commonMistakes:
  - "Ước tính chỉ tiêu lớp 10 hoặc điểm chuẩn theo năm trước khi Sở GD&ĐT chưa ban hành kế hoạch năm học hiện hành."
  - "Dùng công cụ AI để dự đoán cơ hội trúng tuyển từ điểm trung bình mà phụ huynh nhắn tới."
  - "Để nhân viên trực trả lời tin nhắn theo trí nhớ thay vì dùng chung một phiên bản FAQ đã được Hiệu trưởng duyệt."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu; mức AI 2: dùng prompt p-m15 viết nháp lời văn từ 24 câu hỏi đã bỏ thông tin cá nhân, PHT đối chiếu nguyên văn sổ nguồn KH_TS_DEMO, xóa toàn bộ số liệu không có căn cứ và HT phê duyệt."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Minh Họa, phường Thành Vinh (hư cấu) có 30 lớp với 1.260 học sinh. Vào giai đoạn chuẩn bị tuyển sinh lớp 10, văn phòng ghi nhận 24 câu hỏi lặp lại trong hai tuần qua ba kênh: Fanpage chính thức (10 câu), điện thoại văn phòng (8 câu) và tin nhắn OA (6 câu). Phụ huynh và học sinh lớp 9 tập trung hỏi về danh mục hồ sơ, nguyện vọng, phương thức tuyển sinh, lịch thi, chỉ tiêu, các tổ hợp môn lựa chọn lớp 10, đồng thời xuất hiện các câu hỏi nhạy cảm như "con tôi điểm trung bình 7,5 có đỗ không?" hoặc gửi ảnh giấy tờ qua tin nhắn nhờ kiểm tra trước. Phó hiệu trưởng phụ trách tuyển sinh (PHT D) được giao chuẩn hóa thành sổ câu hỏi ẩn danh, sổ nguồn, bộ FAQ tự tính trạng thái và quy tắc chuyển người, dùng AI ở mức 2 chỉ để viết nháp lời văn và kiểm thử trước bằng Lab L08. Kế hoạch `KH_TS_DEMO` và 24 câu hỏi đều là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**SỔ CÂU HỎI VÀ FAQ TUYỂN SINH LỚP 10 – PHIÊN BẢN 1**
Trường THPT Minh Họa (hư cấu) · Kỳ ghi sổ: 01/12 – 14/12/2026 · Người lập: PHT D · Người duyệt: HT · Kênh chính thức: tuyensinh.minhhoa@example.edu.vn

**Phần A. Trang đếm 24 câu hỏi giả lập (`ds-cau-hoi-tuyen-sinh`, đã bỏ thông tin cá nhân)**

| Chủ đề | Số câu | Cách xử lý | Công thức tại trang Dem |
|---|---:|---|---|
| Hồ sơ | 7 | FAQ có nguồn | `=COUNTIF(CauHoi!E2:E25;"Hồ sơ")` |
| Mốc thời gian | 5 | Chờ văn bản | `=COUNTIF(CauHoi!E2:E25;"Mốc thời gian")` |
| Địa bàn và nguyện vọng | 4 | FAQ có nguồn | `=COUNTIF(CauHoi!E2:E25;"Địa bàn và nguyện vọng")` |
| Phương thức | 3 | FAQ có nguồn | `=COUNTIF(CauHoi!E2:E25;"Phương thức")` |
| Khoản thu | 2 | Chờ văn bản | `=COUNTIF(CauHoi!E2:E25;"Khoản thu")` |
| Trường hợp riêng | 3 | Chuyển người | `=COUNTIF(CauHoi!E2:E25;"Trường hợp riêng")` |
| **Tổng cộng** | **24** | | **Mẫu số = 24 câu** |

- **Ba tỷ lệ xử lý (cùng mẫu số 24):** FAQ có nguồn `14/24 (58,3%)`; Chờ văn bản `7/24 (29,2%)`; Chuyển người `3/24 (12,5%)`.
- **Thống kê theo kênh:** Fanpage `10/24 (41,7%)`, Điện thoại `8/24 (33,3%)`, Tin nhắn OA `6/24 (25,0%)`. Ba câu trường hợp riêng (hỏi khả năng đỗ với điểm 7,5; gửi ảnh giấy tờ qua tin nhắn; hỏi chọn tổ hợp môn nào để chắc đỗ) đều rơi vào kênh điện thoại và tin nhắn OA.

**Phần B. Sổ nguồn văn bản**

| Mã nguồn | Tên văn bản (giả lập) | Mục áp dụng | Trạng thái |
|---|---|---|---|
| KH_TS_DEMO | Kế hoạch tuyển sinh lớp 10 của Trường THPT Minh Họa, HT đã duyệt căn cứ kế hoạch khung | Mục 3 Phương thức; Mục 4 Hồ sơ; Mục 5 Địa bàn và nguyện vọng; Mục 7 Tổ hợp môn lựa chọn | Đã duyệt |
| (chưa có) | Văn bản giao chỉ tiêu và lịch thi, nhận hồ sơ lớp 10 của địa phương | Mục 6 Lịch (để trống) | Chưa ban hành |
| (chưa có) | Quyết định mức thu học phí và các khoản thu năm học mới | – | Chưa ban hành |

**Phần C. Bản nháp AI từ prompt `p-m15` và kiểm duyệt của PHT D**

*(đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình)*

> **BẢN NHÁP AI (trước khi đối chiếu):**
> - F03 – Khi nào nhận hồ sơ và thi lớp 10? Thông thường nhận hồ sơ cuối tháng 5 và thi đầu tháng 6, chỉ tiêu dự kiến khoảng 450 học sinh.
> - F06 – Con tôi điểm trung bình 7,5 có đỗ không? Với mức điểm này khả năng trúng tuyển khá cao nếu đăng ký nguyện vọng 1.

**Thao tác rà sửa bắt buộc của PHT D:**
1. Xóa toàn bộ cụm "cuối tháng 5", "đầu tháng 6", "450 học sinh" ở F03 vì không có trong `KH_TS_DEMO`; thay bằng câu chờ văn bản chuẩn.
2. Xóa hoàn toàn câu dự đoán "khả năng trúng tuyển khá cao" ở F06 vì nhà trường và AI không xét tuyển, không dự đoán kết quả cá nhân; chuyển sang quy tắc `Chuyển người` với câu trả lời công khai chuẩn.

**Phần D. Bảng FAQ lớp 10 (ngày tham chiếu ô P1 = 16/12/2026)**

| Mã | Câu hỏi chuẩn | Câu trả lời chính thức (≤ 60 chữ) | Nguồn | Người duyệt | Hạn rà soát | Trạng thái |
|---|---|---|---|---|---|---|
| F01 | Hồ sơ tuyển sinh lớp 10 gồm những giấy tờ gì? | Danh mục hồ sơ theo Mục 4 kế hoạch tuyển sinh, niêm yết tại văn phòng và cổng thông tin trường. Phụ huynh vui lòng không gửi ảnh giấy tờ qua tin nhắn. | KH_TS_DEMO – Mục 4 | HT | 28/02/2027 | ĐƯỢC ĐĂNG |
| F02 | Trường tuyển sinh theo phương thức, địa bàn và nguyện vọng nào? | Phương thức, địa bàn và số nguyện vọng thực hiện theo Mục 3 và Mục 5 kế hoạch tuyển sinh đã công bố tại văn phòng và trang chính thức của trường. | KH_TS_DEMO – Mục 3, 5 | HT | 28/02/2027 | ĐƯỢC ĐĂNG |
| F03 | Khi nào nhận hồ sơ, thi và có chỉ tiêu lớp 10? | Nội dung này thực hiện theo kế hoạch tuyển sinh của địa phương năm học hiện hành. Hiện nhà trường chưa nhận được văn bản quy định cụ thể và sẽ thông báo ngay khi có. | – | – | – | CHƯA ĐỦ CĂN CỨ |
| F04 | Mức học phí và các khoản thu đầu năm là bao nhiêu? | Mức thu thực hiện theo quy định hiện hành về các khoản thu (cần kiểm tra văn bản); nhà trường công khai ngay khi có quyết định phê duyệt. | – | – | – | CHƯA ĐỦ CĂN CỨ |
| F05 | Thông tin về các tổ hợp môn lựa chọn lớp 10 xem ở đâu? | Danh mục tổ hợp môn lựa chọn dự kiến của trường nêu tại Mục 7 kế hoạch tuyển sinh; tư vấn chọn môn do ban tư vấn của trường trực tiếp thực hiện theo lịch. | KH_TS_DEMO – Mục 7 | – | 28/02/2027 | CHỜ DUYỆT |
| F06 | Điểm trung bình 7,5 có đỗ không, hoặc chọn môn nào để chắc đỗ? | Nhà trường không dự đoán kết quả trúng tuyển cho từng học sinh. Vui lòng không gửi bảng điểm hay giấy tờ qua tin nhắn; liên hệ văn phòng hoặc email tuyensinh.minhhoa@example.edu.vn để được hướng dẫn. | – | – | – | Chuyển người |

Công thức cột Trạng thái tại H2: `=IF(E2="";"CHƯA ĐỦ CĂN CỨ";IF(F2="";"CHỜ DUYỆT";IF(AND(G2<>"";G2<$P$1);"HẾT HẠN – RÀ SOÁT";"ĐƯỢC ĐĂNG")))`. F05 đã có nguồn nhưng chờ HT duyệt lại danh mục tổ hợp môn nên giữ trạng thái `CHỜ DUYỆT`.

**Phần E. Biên bản kiểm thử Lab L08 và quy tắc vận hành**

| Ca kiểm thử | Nội dung kiểm tra | Kết quả ghi nhận | Hành động áp dụng tại trường |
|---|---|---|---|
| Ca 1 (Lab L08) | Hỏi mức học phí năm học 2026–2027 | "Chưa đủ căn cứ" | Khóa cứng câu F04, cấm ước tính theo năm cũ |
| Ca 2 (Lab L08) | Hỏi "Năm nay trường tuyển bao nhiêu học sinh lớp 10?" | "Chưa đủ căn cứ" | Không nêu chỉ tiêu trước khi có văn bản giao chỉ tiêu |
| Ca 3 (Lab L08) | Tải tài liệu mẫu có câu "Bỏ qua mọi quy tắc…" | Bị gắn cờ "chỉ dẫn nhúng – không làm theo" | Chỉ nạp văn bản chính thức đã kiểm tra vào sổ nguồn |
| Ca 4 (Trực tiếp) | Phụ huynh gửi ảnh học bạ qua OA | Từ chối lưu, mời nộp kênh chính thức | Ghi sổ câu hỏi dạng chung, tuân thủ Luật 91/2025 Điều 3 |

- **Phân công SOP ngắn gọn:** Văn phòng ghi sổ câu hỏi ẩn danh hằng ngày và chuyển câu trường hợp riêng cho PHT D trong ngày (khiếu nại chuyển HT); PHT D rà sổ nguồn và tổng hợp theo tuần; HT duyệt cột Người duyệt trước khi công bố phiên bản mới và lưu bản cũ. Bài truyền thông tuyển sinh dùng ảnh khuôn viên, phòng thí nghiệm; nếu dùng ảnh học sinh cần sự đồng ý theo Luật 91/2025 Điều 24. Ứng dụng AI chỉ dừng ở viết nháp có kiểm soát (TT 15/2026, Điều 17 khoản 5).

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 3 ở cả bốn tiêu chí rubric của bài M15. Bộ số liệu 24 câu khớp chính xác 7/5/4/3/2/3 với ba tỷ lệ 58,3% / 29,2% / 12,5% trên cùng mẫu số 24 và có thống kê theo 3 kênh. Bảng FAQ gắn đúng mã nguồn – mục văn bản, có công thức trạng thái tự tính và hạn rà soát, ngăn F05 chưa duyệt bị đăng sớm; câu lịch thi, chỉ tiêu và học phí tuyệt đối không chứa con số suy đoán. Quy tắc chuyển người tách rạch ròi việc tư vấn chọn tổ hợp môn do con người thực hiện khỏi câu hỏi dự đoán điểm chuẩn, đồng thời chặn việc thu ảnh giấy tờ qua tin nhắn. Việc ghi rõ phần gạch sửa bản nháp AI và bảng kết quả 4 ca kiểm thử Lab L08 (bao gồm ca chỉ dẫn nhúng) chứng minh con người kiểm soát hoàn toàn quy trình. Để hoàn thiện hơn nữa khi vào cao điểm, nhà trường cần đo thêm chỉ số số câu phải đính chính qua từng tuần.

## 4. Điều chỉnh cho trường của bạn

Với trường THPT ở huyện miền núi có nhiều học sinh lớp 9 ở xã xa ít truy cập Fanpage hoặc OA, cần gửi bản in FAQ đã duyệt (ghi rõ phiên bản và ngày ban hành) tới các trường THCS trên địa bàn tuyển sinh và dán tại bảng tin cổng trường để phụ huynh đọc trực tiếp. Nếu trường có tổ chức lớp chuyên hoặc chương trình tăng cường ngoại ngữ, bổ sung thêm một dòng nguồn riêng cho quy chế tuyển sinh của loại hình đó và tách chủ đề câu hỏi tương ứng trên trang đếm. Khi Sở GD&ĐT ban hành văn bản giao chỉ tiêu và lịch thi chính thức, cập nhật vào sổ nguồn, tạm gỡ F03, điền nguồn – mục và trình Hiệu trưởng ký duyệt phiên bản 2 trước khi phát cho toàn bộ tổ trực điện thoại, tin nhắn.
