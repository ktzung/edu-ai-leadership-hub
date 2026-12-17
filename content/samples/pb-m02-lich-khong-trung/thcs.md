---
id: smp-pb-m02-lich-khong-trung--thcs
lessonId: pb-m02-lich-khong-trung
level: THCS
title: "Lịch tuần kiểm tra cuối kỳ II có khung khóa đề chung lớp 9 và phòng máy dự phòng – Trường THCS Minh Họa"
productType: Biểu mẫu đăng ký tự đổ vào bảng + công thức cảnh báo + khung khóa + bảng xử lý + thông báo lịch tuần
summary: Lịch tuần 03–07/05/2027 của một trường THCS hư cấu 26 lớp, có biểu mẫu đăng ký lịch kiểm tra tự đổ vào bảng tính, công thức báo trùng, mật độ và vào khung khóa đề chung lớp 9, kèm phòng máy dự phòng và khung kiểm tra lại.
sessionIds: [b3]
portfolioId: P3
aiLevel: 3
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 26 lớp, 1.018 học sinh, 55 giáo viên"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: tt89-2026
    article: "Đ15 kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc; Đ20 k5 Sở ra đề chung cuối kỳ một số môn lớp 9, 12"
  - id: tt22-2021
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
reviewChecklist:
  - Khung đề chung lớp 9 có loại "Khóa" và công thức báo khi có sự kiện khối 9 rơi vào khung.
  - Mỗi bài kiểm tra trên máy tính có phòng máy dự phòng cùng ngày hoặc hôm sau và một khung kiểm tra lại trong 07 ngày làm việc.
  - Trang cảnh báo trước là 1 – 3 – 0 – 1, sau là 0 – 0 – 0 – 0.
  - Câu Phòng trong biểu mẫu đăng ký là danh sách thả xuống, không cho gõ tự do.
  - Bảng ghi rõ quy ước 2 bài kiểm tra mỗi lớp mỗi ngày là quy ước nội bộ, không phải quy định.
commonMistakes:
  - Xếp ôn tập khối 9 trước rồi mới nhận lịch đề chung của Sở, phải dời hàng loạt.
  - Không giữ phòng máy dự phòng nên khi mất điện phải hoãn kiểm tra mà không có ngày thay thế.
  - Gõ tên phòng tự do ("phòng máy 1", "PM1") làm công thức không nhận ra hai dòng cùng phòng.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Ở Mức 3, tự động hóa nằm ở biểu mẫu đăng ký và công thức bảng tính, không có đoạn văn nào là kết quả gọi mô hình AI; PHT tự quyết mọi thay đổi.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu) có 26 lớp, 6 tổ chuyên môn và 2 phòng máy 40 máy. Tuần 03–07/05/2027 là tuần kiểm tra cuối kỳ II. Năm trước, các tổ tự gửi lịch kiểm tra cho PHT qua tin nhắn, một lớp 8 làm ba bài trong một ngày, còn bài Tin học trên máy tính phải hoãn vì mất điện mà không có phòng dự phòng. Năm nay Phó hiệu trưởng chuyên môn (PHT) chuyển sang biểu mẫu đăng ký tự đổ vào bảng tính theo Playbook M02, thêm khung khóa cho môn lớp 9 có đề chung của Sở. Hạn đăng ký là 23/4, PHT kiểm ngày 29/4 và trình duyệt 30/4/2027. Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**LỊCH KIỂM TRA VÀ CÔNG TÁC TUẦN 03–07/05/2027 – TRƯỜNG THCS MINH HỌA (HƯ CẤU)**
Người lập: PHT · Kiểm: 29/04/2027 · Hiệu trưởng duyệt: 30/04/2027 · Trạng thái: đã duyệt

**1. Cấu hình tự động hóa (Mức 3)**

| Thành phần | Cách làm | Kiểm được |
|---|---|---|
| Biểu mẫu đăng ký | Câu: Ngày, Giờ bắt đầu, Giờ kết thúc (dạng Giờ), Loại (Kiểm tra, Họp, Ôn tập, Khóa), Phòng (thả xuống 14 phòng), Lớp (thả xuống), Khối, Người coi/chủ trì | Không gõ tên phòng tự do |
| Trang SuKien | Liên kết với biểu mẫu, mỗi lượt đăng ký là một dòng | Không chép tay |
| Cột J, K | Trùng phòng, trùng lớp bằng `COUNTIFS` theo điều kiện bắt đầu A < kết thúc B và bắt đầu B < kết thúc A | Cặp chạm giờ cho kết quả 0 |
| Cột L | Mật độ: lớp có hơn 2 dòng loại "Kiểm tra" cùng ngày (quy ước nội bộ) | Báo "MẬT ĐỘ" |
| Cột N | Vào khung khóa: `=IF(AND(E2<>"Khóa";COUNTIFS(B:B;B2;E:E;"Khóa";P:P;P2;C:C;"<"&D2;D:D;">"&C2)>0);"VÀO KHUNG KHÓA";"")` với P là cột Khối | Báo khi khối 9 bị xếp chen vào giờ đề chung |
| Trang ThamGia | Mỗi người coi một dòng, giờ kéo bằng `XLOOKUP` | Báo trùng người |
| Định dạng có điều kiện | Ô J, K, L, N khác rỗng hoặc lớn hơn 0 tô nền đỏ nhạt và in đậm | Thấy được cả khi in đen trắng |

Không dùng mô hình AI trong bước này; mọi cảnh báo do công thức tạo ra nên chạy lại cho cùng kết quả, không phải kết quả gọi mô hình.

**2. Sự kiện trích từ trang SuKien (trước xử lý)**

| Mã | Ngày | Giờ | Loại | Nội dung | Phòng | Lớp | Người coi/chủ trì |
|---|---|---|---|---|---|---|---|
| E01 | 04/05 | 07:30–08:15 | Kiểm tra | Toán cuối kỳ | P801 | 8A1 | GV A, GV D |
| E02 | 04/05 | 07:30–09:00 | Họp | Tổ KHTN thống nhất đáp án | Phòng họp 1 | | GV E, GV D, GV F |
| E03 | 04/05 | 13:30–14:15 | Kiểm tra | Tin học trên máy tính | Phòng máy 1 | 8A1 | GV Tin |
| E04 | 04/05 | 14:30–15:15 | Kiểm tra | Tiếng Anh cuối kỳ | P801 | 8A1 | GV C |
| E05 | 04/05 | 14:00–15:00 | Kiểm tra | Tin học trên máy tính | Phòng máy 1 | 8A2 | GV Tin |
| E06 | 05/05 | 07:30–09:00 | Khóa | Khung đề chung của Sở, lớp 9 (giả lập theo lịch Sở) | P901–P908 | Khối 9 | PHT |
| E07 | 05/05 | 08:00–09:30 | Họp | Họp liên tịch | Phòng họp 1 | | HT, PHT |
| E08 | 06/05 | 07:30–11:00 | Khóa | Dự phòng kiểm tra trên máy tính | Phòng máy 2 | | GV Tin |
| E09 | 11/05 | 13:30–15:00 | Khóa | Khung kiểm tra lại trên máy tính | Phòng máy 1 | | GV Tin |

**3. Trang cảnh báo trước xử lý: 1 – 3 – 0 – 1**

| Loại | Chi tiết |
|---|---|
| Trùng phòng (1) | Phòng máy 1 E03–E05, 14:00–14:15 (15 phút) |
| Trùng người (3) | GV D E01–E02 (45 phút); GV Tin E03–E05 (15 phút); PHT E06–E07 (60 phút) |
| Trùng lớp (0) | E03 và E05 là hai lớp khác nhau |
| Mật độ (1) | 8A1 ngày 04/05 có 3 bài: E01, E03, E04 |
| Vào khung khóa (0) | Không có sự kiện khối 9 nào chen vào E06 |

Ca thử của công thức cột N: PHT nhập thử "Ôn tập Toán 9A3, 05/05, 08:00–09:00, Khối 9", ô N báo "VÀO KHUNG KHÓA"; xóa dòng thử sau khi kiểm.

**4. Xử lý theo ưu tiên** (khung khóa đề chung > kiểm tra có học sinh > văn bản cấp trên > họp hội đồng, liên tịch > họp tổ > sinh hoạt)

| Xung đột | Thay đổi | Lý do | Duyệt |
|---|---|---|---|
| GV D E01–E02 | E02 sang 04/05 08:30–10:00, Phòng họp 1 | Họp tổ nhường bài kiểm tra; 15 phút để GV D nộp bài về phòng hiệu bộ | PHT |
| Phòng máy 1, GV Tin E03–E05 | E05 sang 04/05 14:30–15:30, Phòng máy 1 | Hai lớp cùng ưu tiên; lớp đăng ký sau nhường, đã báo GVCN 8A2 | PHT |
| Mật độ 8A1 | E04 sang 05/05 13:30–14:15, P801 | 8A1 còn 2 bài ngày 04/05, 1 bài ngày 05/05 | PHT, sau trao đổi GV C |
| PHT E06–E07 | E07 sang 05/05 09:30–11:00, Phòng họp 1 | Khung khóa không dời; PHT có 30 phút bàn giao bài | HT |

**5. Trang cảnh báo sau xử lý: 0 – 0 – 0 – 0**, cột N trống. Phòng máy 2 sáng 06/05 và Phòng máy 1 chiều 11/05 vẫn giữ nguyên làm dự phòng và khung kiểm tra lại; 11/05 nằm trong 07 ngày làm việc tính từ 04/05.

**6. Kanban**

| Đề xuất | Đang kiểm xung đột | Cần điều chỉnh | Đã duyệt | Đã thông báo |
|---|---|---|---|---|
| | | | Dời E02 · Dời E05 · Dời E04 · Dời E07 | Lịch kiểm tra tuần 03–07/05 |

**7. Thông báo cho giáo viên và học sinh (qua kênh nội bộ và giáo viên chủ nhiệm)**

> Lịch kiểm tra cuối kỳ II tuần 03–07/05/2027 đã kiểm xung đột, mỗi lớp tối đa 2 bài mỗi ngày. Thay đổi: Tin học 8A2 thứ Ba 14:30–15:30 Phòng máy 1; Tiếng Anh 8A1 chuyển 13:30–14:15 thứ Tư 05/05, P801. Nếu kiểm tra trên máy tính gặp sự cố, lớp chuyển sang Phòng máy 2 sáng thứ Năm 06/05; khung kiểm tra lại 13:30–15:00 thứ Ba 11/05. Khối 9 theo lịch đề chung của Sở sáng thứ Tư 05/05. Người duyệt: Hiệu trưởng.

**8. Số đo**

| Chỉ số | Cuối kỳ I (baseline) | Cuối kỳ II |
|---|---:|---:|
| Lớp có hơn 2 bài kiểm tra trong một ngày (lớp-ngày) | 4 | 0 |
| Bài kiểm tra trên máy tính phải hoãn không có ngày thay | 1 | 0 |
| Lịch kiểm tra đăng ký đúng hạn | 31/42 | 44/46 |

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 3 ở cả ba tiêu chí rubric M02. Phát hiện: công thức báo đúng trùng phòng, người, lớp, mật độ và có thêm cột khung khóa đã được thử bằng một dòng giả. Xử lý: theo thứ tự ưu tiên có khung khóa đứng đầu, mỗi thay đổi có lý do và người duyệt, chạy lại đến 0 – 0 – 0 – 0. Lịch có Kanban và bảng đo trước/sau. Biến thể THCS được giữ đúng: đề chung lớp 9 khóa trước theo TT 89/2026 (Điều 20 khoản 5), kiểm tra trên máy tính có phòng dự phòng và khung kiểm tra lại theo Điều 15; người dùng vẫn cần đọc nguyên văn. Để vượt yêu cầu, nên ghi thêm số lần cột N báo trong cả học kỳ.

## 4. Điều chỉnh cho trường của bạn

Trường chỉ có một phòng máy nên dự phòng bằng khung thời gian khác ngày thay vì phòng khác, và báo sớm cho học sinh. Nếu Sở chưa công bố lịch đề chung, tạo dòng "Khóa" với giờ dự kiến và ghi "chờ lịch Sở", rồi sửa khi có lịch. Trường không dùng biểu mẫu trực tuyến có thể in phiếu đăng ký cùng cột, văn thư nhập một lần vào trang SuKien. Đổi quy ước mật độ theo thống nhất của hội đồng trường, nhưng luôn ghi đó là quy ước nội bộ. Trường nhiều điểm trường thêm cột điểm trường vào điều kiện trùng phòng.
