---
id: smp-pb-m05-boi-duong-theo-nhu-cau--thpt
lessonId: pb-m05-boi-duong-theo-nhu-cau
level: THPT
title: "Bảng tổng hợp tự động và kế hoạch coaching Miền 6, Miền 4 – Trường THPT Hoa Sen"
productType: Bảng tính tổng hợp tự động có quy tắc ẩn ô nhỏ + kế hoạch coaching + phần tự đánh giá của Ban Giám hiệu theo Bảng 3 (P2)
summary: Sản phẩm P2 của một trường THPT hư cấu 68 giáo viên, dựng trang tổng hợp tự cập nhật từ biểu mẫu, tự gộp ô dưới 5 người trả lời, chọn Miền 6 (đạo đức AI khi học sinh dùng AI) và Miền 4 (thông tin và dữ liệu), lịch không chồng ôn tập lớp 12.
sessionIds: [b2]
portfolioId: P2
aiLevel: 3
school: "Trường THPT Hoa Sen, xã Sông Lam Mới (hư cấu), 33 lớp, 1.420 học sinh, 68 giáo viên, Ban Giám hiệu 4 người"
roles: [HT, PHT, TTCM]
legalRefs:
  - id: tt18-2026
    article: "Bảng 3: CBQL, thêm 24 năng lực thuộc 5 miền (tr. 30–45)"
  - id: luat91-2025
    article: Đ3 nguyên tắc
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
reviewChecklist:
  - Công thức hiển thị tự đổi thành "gộp" khi ô có dưới 5 người đã trả lời.
  - Tổ Tin học 4 người được gộp với tổ Toán trong mọi bảng báo cáo.
  - Phần Ban Giám hiệu không có tỉ lệ vì chỉ có 4 người, chỉ ghi năng lực đã chọn theo Bảng 3.
  - Người hỗ trợ Miền 4 là giáo viên tự đăng ký, không mặc định là giáo viên Tin học.
  - Lịch coaching có khung giờ riêng cho giáo viên dạy lớp 12 và kết thúc trước đợt ôn tập tập trung.
  - Đoạn báo cáo do AI nháp có nhãn minh họa và mọi con số đã đối chiếu với trang tổng hợp.
commonMistakes:
  - Dùng COUNTIF đếm cả ô trống vào mẫu số, Miền 6 ra 38/68 thay vì 38/66.
  - Đưa phiếu tự đánh giá của Ban Giám hiệu vào cùng ma trận giáo viên, lộ kết quả của 4 người.
  - Ghi trong kế hoạch "giáo viên Tin học phụ trách hỗ trợ toàn trường" như một chỉ tiêu.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu; Mức 3 vì trang tổng hợp tự tính bằng công thức từ biểu mẫu; đoạn báo cáo hội đồng nháp bằng trợ lý AI từ bảng đã gộp, PHT đã sửa hai câu.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Hoa Sen (hư cấu) có 68 giáo viên trong 8 tổ, trong đó tổ Tin học chỉ 4 người và tổ Giáo dục thể chất – Quốc phòng 5 người. Học sinh đã dùng AI để làm bài tập dự án, nhiều giáo viên lúng túng khi học sinh nộp bài có đoạn do AI viết mà không ghi nguồn. Năm trước trường giao luôn giáo viên Tin học "hỗ trợ cả trường", dẫn tới quá tải. PHT phụ trách chuyên môn (PHT D) dựng biểu mẫu tự đánh giá nối với bảng tính tự tổng hợp, thu đến 11/12/2026, lập kế hoạch trước 18/12/2026. Ban Giám hiệu 4 người tự đánh giá riêng theo Bảng 3 của TT 18/2026. Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**KẾ HOẠCH BỒI DƯỠNG NĂNG LỰC SỐ THEO NHU CẦU – HỌC KỲ II**
Trường THPT Hoa Sen (hư cấu) · Người lập: PHT D · Duyệt: Hiệu trưởng · Khung: TT 18/2026; giáo viên đọc Bảng 2, Ban Giám hiệu đọc thêm Bảng 3

**Phần A. Trang tổng hợp tự động (Mức 3)**

Trang "PhanHoi" nhận dữ liệu từ biểu mẫu: cột C là tổ, cột D đến I là mức tự chọn của Miền 1 đến Miền 6 (Cơ bản, Thành thạo, Nâng cao hoặc để trống). Trang "QuyUoc" ánh xạ tổ sang nhóm báo cáo: Toán và Tin học thành "Toán – Tin"; Vật lí – Công nghệ và GDTC – Quốc phòng thành "Lí – CN + GDTC – QP". Cột J của trang PhanHoi tra nhóm báo cáo: `=VLOOKUP(C2;QuyUoc!A:B;2;FALSE)`.

Trên trang "TongHop", với A5 là tên nhóm báo cáo và miền đang xét là Miền 6 (cột I):

| Ô | Ý nghĩa | Công thức |
|---|---|---|
| B5 | Số Cơ bản | `=COUNTIFS(PhanHoi!J:J;A5;PhanHoi!I:I;"Cơ bản")` |
| C5 | Số đã trả lời | `=COUNTIFS(PhanHoi!J:J;A5;PhanHoi!I:I;"<>")` |
| D5 | Hiển thị | `=IF(C5<5;"gộp";TEXT(B5;"0")&"/"&TEXT(C5;"0")&" = "&TEXT(B5/C5;"0,0%"))` |

Trang TongHop chia sẻ cho tổ trưởng ở quyền Người xem; trang PhanHoi chỉ PHT D mở được. Kiểm nhanh: ô kiểm `=SUM(B5:B10)` của Miền 6 phải bằng số Cơ bản toàn trường.

**Phần B. Kết quả toàn trường (68/68 phiếu giáo viên)**

| Miền | Cơ bản | Thành thạo | Nâng cao | Để trống | Tỉ lệ Cơ bản |
|---|---:|---:|---:|---:|---:|
| 1. Tổ chức dạy học, giáo dục trong môi trường số | 10 | 44 | 14 | 0 | 10/68 = 14,7% |
| 2. Kiểm tra, đánh giá | 14 | 42 | 12 | 0 | 14/68 = 20,6% |
| 3. Trao quyền cho người học | 18 | 41 | 9 | 0 | 18/68 = 26,5% |
| 4. Kĩ năng công nghệ số | 23 | 36 | 9 | 0 | 23/68 = 33,8% |
| 5. Phát triển chuyên môn | 12 | 45 | 11 | 0 | 12/68 = 17,6% |
| 6. Trí tuệ nhân tạo (AI) | 38 | 24 | 4 | 2 | 38/66 = 57,6% |

**Phần C. Ma trận nhóm báo cáo × hai miền ưu tiên**

| Nhóm báo cáo | Số GV | 4. Kĩ năng công nghệ số | 6. Trí tuệ nhân tạo (AI) |
|---|---:|---:|---:|
| Toán – Tin | 15 | 2/15 = 13,3% | 7/15 = 46,7% |
| Ngữ văn | 10 | 5/10 = 50,0% | 7/10 = 70,0% |
| Ngoại ngữ | 9 | 3/9 = 33,3% | 5/9 = 55,6% |
| Lí – CN + GDTC – QP | 13 | 4/13 = 30,8% | 7/12 = 58,3% (1 để trống) |
| Hóa – Sinh | 10 | 3/10 = 30,0% | 5/9 = 55,6% (1 để trống) |
| Sử – Địa – GDKT&PL | 11 | 6/11 = 54,5% | 7/11 = 63,6% |
| Toàn trường | 68 | 23/68 = 33,8% | 38/66 = 57,6% |

Ghi chú: tổ GDTC – Quốc phòng ở Miền 6 chỉ có 4 người trả lời, công thức tự hiện "gộp", nên trường dùng nhóm Lí – CN + GDTC – QP cho cả bảng. Miền 4 cao ở Ngữ văn và Sử – Địa – GDKT&PL, đúng hai tổ giao nhiều bài dự án có tìm kiếm nguồn.

**Phần D. Miền ưu tiên, năng lực thành phần và tỷ số hỗ trợ**

| Miền | Năng lực trọng tâm | Cơ bản | Nâng cao tình nguyện | Tỷ số | Cách tổ chức |
|---|---|---:|---:|---:|---|
| 6. Trí tuệ nhân tạo (AI) | 6.2 Đạo đức AI | 38 | 3 (trên 4 người Nâng cao) | 12,7 | 5 nhóm 6 người; 3 người tình nguyện và 2 giảng viên cụm trường mỗi người dẫn một nhóm |
| 4. Kĩ năng công nghệ số | 4.1 Kĩ năng thông tin và dữ liệu | 23 | 7 (trên 9 người Nâng cao, có 2 giáo viên Tin học tự đăng ký) | 3,3 | 5 nhóm 4 người, 5 người dẫn, 2 người dự bị |

Đăng ký theo nguyện vọng, mỗi người tối đa một nhóm: 30 người học Miền 6, 20 người học Miền 4, 8 người dẫn trong trường, 2 người dự bị, 8 người chưa đăng ký. Cộng: 30 + 20 + 8 + 2 + 8 = 68. Công sức người dẫn được ghi trong kế hoạch tổ và biên bản sinh hoạt chuyên môn; đây là ghi nhận, không phải chỉ tiêu.

**Phần E. Chu kỳ 4 phiên (11/01–26/02/2027, trừ tuần nghỉ Tết), kết thúc trước đợt ôn tập tập trung lớp 12**

Khung giờ: chiều thứ Tư cho phần lớn nhóm; giáo viên dạy lớp 12 học nhóm chiều thứ Sáu để không chồng giờ ôn tập buổi chiều thứ Tư.

| Phiên | Miền 6 – 6.2 Đạo đức AI | Miền 4 – 4.1 Kĩ năng thông tin và dữ liệu | Sản phẩm minh chứng |
|---|---|---|---|
| 1 | Viết quy ước "học sinh được dùng AI ở bước nào, khai báo thế nào" cho một bài dự án của mình | Lập phiếu đánh giá độ tin cậy nguồn 5 câu cho học sinh | Quy ước 1 trang; phiếu 5 câu |
| 2 | Thiết kế hoạt động để học sinh so sánh câu trả lời AI với sách giáo khoa, chỉ ra chỗ sai | Soạn mẫu trích dẫn nguồn cho bài dự án (sách, trang web, câu trả lời AI) | Phiếu hoạt động; mẫu trích dẫn |
| 3 | Dùng trong một tiết thật; ghi số nhóm học sinh có khai báo AI trên tổng số nhóm; GROW 15 phút | Dùng phiếu nguồn trong bài dự án; ghi số bài có trích nguồn đủ trên tổng số bài; GROW 15 phút | Ghi chép có mẫu số, không có tên học sinh |
| 4 | Chia sẻ trong tổ, lưu kho; tự đánh giá lại Miền 6 | Chia sẻ trong tổ, lưu kho; tự đánh giá lại Miền 4 | Bản đã sửa; phiếu tự đánh giá lại |

**Phần F. Tự đánh giá của Ban Giám hiệu theo Bảng 3**

Bốn người trong Ban Giám hiệu tự đánh giá năng lực bổ sung của cán bộ quản lý. Vì nhóm chỉ có 4 người, phần này không có tỉ lệ. Ban Giám hiệu thống nhất tập trung học kỳ II vào hai năng lực trong Bảng 3: miền "Tổ chức dạy học, giáo dục trong môi trường số", năng lực 1.4 "Tổ chức các khóa bồi dưỡng nâng cao kỹ năng số cho giáo viên, người học sử dụng công nghệ một cách an toàn, có đạo đức và tuân thủ pháp luật."; miền "Kĩ năng công nghệ số", năng lực 4.5 "Ứng dụng trí tuệ nhân tạo trong giáo dục hiệu quả và có trách nhiệm.". Minh chứng sẽ nộp: chính kế hoạch này và quy ước dùng AI của học sinh toàn trường.

**Phần G. Đoạn báo cáo hội đồng, nháp bằng AI rồi sửa** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình)

Bản nháp khi dán Phần C vào câu lệnh p-m05: "Tổ Toán – Tin có năng lực số tốt nhất trường, tổ Ngữ văn yếu nhất về AI. Đề nghị giáo viên Tin học hướng dẫn các tổ còn lại."

PHT D đã sửa thành: "Nhu cầu cao nhất ở Miền 6 – Trí tuệ nhân tạo (AI): 38/66 giáo viên đã trả lời tự chọn Cơ bản (57,6%); Miền 4 – Kĩ năng công nghệ số: 23/68 (33,8%), cao ở hai tổ giao nhiều bài dự án. Học kỳ II chạy 10 nhóm coaching, người dẫn là giáo viên tự đăng ký và giảng viên cụm trường. Báo cáo theo nhóm tổ, không so sánh tổ mạnh yếu, không dùng cho thi đua. TT 18/2026 không quy định tỉ lệ phân nhóm giáo viên."

**Phần H. Chỉ số hiệu quả và SOP**

| Chỉ số (theo nhóm báo cáo) | Baseline | Ngày đo |
|---|---|---|
| Tỉ lệ Cơ bản Miền 6 trên số đã trả lời | 38/66 = 57,6% | 22/03/2027 |
| Số nhóm học sinh có khai báo AI / số nhóm trong tiết thử | Chưa có | Phiên 3 |
| Số bài dự án có trích nguồn đủ / số bài | Chưa có | Phiên 3 |
| Số phiên đúng lịch / số phiên kế hoạch | Chưa có (40 phiên: 10 nhóm × 4 phiên) | Hằng tuần |

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Biểu mẫu, đoạn mục đích, nối trang tổng hợp | PHT D | Hiệu trưởng | 04/12/2026 |
| 2 | Tự đánh giá kèm minh chứng | Giáo viên, Ban Giám hiệu | Từng người | 11/12/2026 |
| 3 | Kiểm công thức, kiểm tổng, khóa trang PhanHoi | PHT D | PHT D | 14/12/2026 |
| 4 | Chọn miền, tính tỷ số, đối chiếu lịch ôn tập lớp 12 | PHT D, tổ trưởng | Hiệu trưởng | 17/12/2026 |
| 5 | Lập nhóm theo nguyện vọng | PHT D | PHT D | 31/12/2026 |
| 6 | Chạy coaching | Người dẫn | PHT D | 11/01–26/02/2027 |
| 7 | Tự đánh giá lại, báo cáo theo nhóm, duyệt kỳ sau | PHT D | Hiệu trưởng | 22/03/2027 |

## 3. Vì sao mẫu này đạt

So với rubric bài M05, tiêu chí dữ liệu đạt mức 3: phiếu cho để trống, có câu sẵn sàng hỗ trợ, trang cá nhân chỉ PHT mở. Ma trận đạt mức 3: công thức tự gộp ô nhỏ, mẫu số là số đã trả lời, và mẫu giải thích được vì sao Miền 4 là nhu cầu riêng của hai tổ giao nhiều bài dự án. Kế hoạch coaching đạt mức 3: hai miền, tỷ số tính rõ, có người dự bị, khung giờ riêng cho giáo viên lớp 12. Tiêu chí không xếp hạng đạt mức 3: đoạn AI so sánh tổ mạnh yếu đã bị thay, tên miền và năng lực trong Bảng 2, Bảng 3 chép đúng khung, có baseline. Phần Ban Giám hiệu được tách riêng để không lộ kết quả 4 người. Còn thiếu để vượt yêu cầu: chưa có minh chứng học sinh trước chu kỳ (số bài có trích nguồn đủ ở học kỳ I) để so.

## 4. Điều chỉnh cho trường của bạn

Nếu trường chưa dùng biểu mẫu nối bảng tính, làm Mức 0: tổ trưởng nhận bảng đếm trống, PHT nhập tay vào trang TongHop và giữ nguyên công thức hiển thị "gộp". Trường có tổ nhỏ khác (ví dụ tổ Công nghệ 3 người) thì thêm dòng vào trang QuyUoc, không sửa công thức. Nếu không có giảng viên cụm trường, giảm Miền 6 xuống 3 nhóm lớn hơn và kéo dài thành 6 phiên. Lịch ôn tập lớp 12 của trường bạn khác thì đặt phiên 4 trước ngày bắt đầu ôn tập ít nhất một tuần. Không dán trang PhanHoi vào AI; chỉ dán bảng đã gộp như Phần C.
