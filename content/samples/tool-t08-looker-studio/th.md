---
id: smp-tool-t08-looker-studio--th
lessonId: tool-t08-looker-studio
level: TH
title: "Đặc tả dashboard tiến độ nhận xét cuối học kỳ I trước khi chốt học bạ số – Trường Tiểu học Thanh Bình"
productType: Phiếu thiết kế dashboard tiến độ nhận xét theo khối, lớp, môn (nguồn, trường, chỉ số có mẫu số, biểu đồ, bộ lọc, quyền, ca kiểm thử, hành động rà soát) (P6)
summary: Sản phẩm P6 của một trường tiểu học hư cấu 10 lớp, đặc tả dashboard giúp PHT theo dõi tỷ lệ học sinh đã có đủ nhận xét các môn, tỷ lệ lớp đã được tổ khối rà và môn còn thiếu nhận xét của giáo viên bộ môn, trước hạn chốt học bạ số; dashboard chỉ đếm, không hiển thị nội dung nhận xét.
sessionIds: [b6]
portfolioId: P6
aiLevel: 0
school: "Trường Tiểu học Thanh Bình, xã Phú Thành (hư cấu), 10 lớp, 330 học sinh, 18 giáo viên (10 GVCN, 8 giáo viên bộ môn)"
roles: [PHT, TTCM]
legalRefs:
  - id: tt27-2020
  - id: tt89-2026
  - id: tt70-2026
    article: "Điều 17 – bảo mật; Điều 22 khoản 6 – quy chế nội bộ phân quyền"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Chỉ số C1 dùng tổng học sinh đủ nhận xét chia tổng sĩ số của lớp đã báo cáo, hiện 283/295."
  - "Khi lọc khối 3, dashboard ghi rõ chỉ 1/2 lớp đã báo cáo, không để con số 100% đứng một mình."
  - "Chỉ số C2 lấy mẫu số là số lớp đã báo cáo (9), không phải tổng 10 lớp."
  - "Nguồn dữ liệu chỉ có số đếm theo lớp và môn, không có tên, mã hay nhận xét của học sinh."
  - "Bảng thiếu theo môn cộng đúng 12 học sinh-lượt, khớp với 295 trừ 283."
  - "Người xem là ban giám hiệu và tổ trưởng khối; GVCN chỉ nhận bản PDF trang của khối mình."
commonMistakes:
  - "Đưa nội dung nhận xét hoặc mức đạt từng em lên dashboard để tiện rà, trong khi học bạ số phải được bảo mật và phân quyền theo quy chế nội bộ."
  - "Chiếu dashboard trong họp hội đồng và đọc thành bảng thi đua lớp nào xong trước, làm GVCN lớp có giáo viên bộ môn nhập chậm bị hiểu là chậm."
  - "Tin số tự khai trên dashboard mà không đối chiếu số đếm xuất từ phần mềm học bạ số trước ngày chốt."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên nút Looker Studio theo hiểu biết chung, chưa kiểm trên tài khoản thật. Số liệu ca kiểm thử đã tính tay.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Thanh Bình (hư cấu) có 10 lớp, mỗi khối 2 lớp, 330 học sinh. GVCN dạy nhiều môn và nhập nhận xét các môn mình dạy; 8 giáo viên bộ môn (Tiếng Anh, Tin học, Âm nhạc, Mĩ thuật, Giáo dục thể chất) nhập nhận xét môn của họ cho nhiều lớp. Cuối học kỳ I năm trước, PHT chuyên môn (PHT A) chỉ biết lớp nào còn thiếu khi gọi điện từng GVCN, có lớp đến sát hạn mới phát hiện thiếu nhận xét Tiếng Anh. Năm nay PHT A dựng dashboard tiến độ theo bài T08, mở từ 05/01/2027, hạn hoàn tất nhận xét là 15/01/2027. Đánh giá học sinh theo TT 27/2020 đã được sửa đổi bởi TT 89/2026; dashboard chỉ theo dõi tiến độ công việc. Số liệu là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**PHIẾU P6 – THIẾT KẾ DASHBOARD "TIẾN ĐỘ NHẬN XÉT CUỐI HỌC KỲ I"**
Trường Tiểu học Thanh Bình (hư cấu) · Người lập: PHT A · Người duyệt: Hiệu trưởng · Ngày lập: 04/01/2027 · Trạng thái: đã duyệt, dùng đến 15/01/2027

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Gói dịch vụ: kiểm tra trang chính thức tại thời điểm dùng.

**Phần A. Câu hỏi quản trị**

1. Bao nhiêu học sinh đã có đủ nhận xét tất cả các môn, tính trên các lớp đã báo cáo?
2. Lớp nào đã được tổ trưởng khối rà nhận xét (đọc soát lỗi chính tả, câu chung chung)?
3. Môn nào, của giáo viên nào phụ trách, còn thiếu để nhắc đúng người?

Người dùng: Hiệu trưởng, PHT A, 5 tổ trưởng khối. Dashboard không chấm, không đánh giá chất lượng nhận xét, không dùng để thi đua.

**Phần B. Nguồn dữ liệu**

| Mục | Nội dung |
|---|---|
| Bảng tính | `DEMO_THTB_TienDoNhanXet_HK1`, hai trang `TheoLop` và `ThieuTheoMon` |
| Chủ sở hữu | Drive dùng chung "Chuyên môn"; người phụ trách: PHT A |
| Người nhập | GVCN cập nhật trang `TheoLop` mỗi chiều; tổ trưởng khối đánh dấu cột `da_ra`; giáo viên bộ môn không nhập, GVCN ghi số thiếu theo môn sau khi xem phần mềm |
| Đối chiếu | 13/01/2027, PHT A xuất số đếm học sinh đã đủ nhận xét từ phần mềm học bạ số, so với dashboard; lệch thì sửa bảng |
| Không có | Họ tên, mã học sinh, nội dung nhận xét, mức đạt |

Dữ liệu trang `TheoLop` ngày 08/01/2027 (dữ liệu giả lập):

| lop | khoi | si_so | so_hs_du_nhan_xet | da_ra | trang_thai |
|---|---|---|---|---|---|
| 1A | 1 | 30 | 30 | co | da_bao_cao |
| 1B | 1 | 28 | 25 | chua | da_bao_cao |
| 2A | 2 | 32 | 32 | co | da_bao_cao |
| 2B | 2 | 31 | 28 | chua | da_bao_cao |
| 3A | 3 | 34 | 34 | co | da_bao_cao |
| 3B | 3 | 35 | (trống) | (trống) | chua_bao_cao |
| 4A | 4 | 33 | 30 | co | da_bao_cao |
| 4B | 4 | 36 | 36 | co | da_bao_cao |
| 5A | 5 | 36 | 33 | chua | da_bao_cao |
| 5B | 5 | 35 | 35 | co | da_bao_cao |

Trang `ThieuTheoMon` (số học sinh còn thiếu nhận xét môn đó): 1B Âm nhạc 3; 2B Tiếng Anh 3; 4A Tin học 3; 5A Tiếng Anh 3. Tổng 12, khớp 295 − 283.

**Phần C. Chỉ số**

| Mã | Tên | Công thức | Mẫu số | Loại trừ | Hiển thị |
|---|---|---|---|---|---|
| C1 | Học sinh đủ nhận xét | `SUM(so_hs_du_nhan_xet) / SUM(si_so)` | Tổng sĩ số các lớp đã báo cáo | `chua_bao_cao` | 95,9% (283/295 học sinh · 9/10 lớp) |
| C2 | Lớp đã được tổ khối rà | `COUNT_DISTINCT(CASE WHEN da_ra = "co" THEN lop END) / COUNT_DISTINCT(lop)` | Số lớp đã báo cáo | `chua_bao_cao` | 66,7% (6/9 lớp) |
| C3 | Lớp chưa báo cáo | Số bản ghi, lọc `chua_bao_cao` | Không có | Không | 1 (3B) |
| C4 | Thiếu theo môn | `SUM(so_hs_thieu)` theo `mon` | Không có (số đếm) | Không | Tiếng Anh 6; Âm nhạc 3; Tin học 3 |

Không dùng tỷ lệ tính sẵn của từng lớp rồi lấy trung bình: lớp 28 em và lớp 36 em không nặng như nhau. Nếu công cụ không nhận biểu thức CASE trong COUNT_DISTINCT, thêm cột `ra_xong` (1 hoặc 0) trong bảng tính và dùng `SUM(ra_xong) / COUNT(lop)` với cùng bộ lọc.

**Phần D. Biểu đồ và bố cục**

1. Thẻ điểm C1, C2, C3; dưới mỗi tỷ lệ là hộp ghi "x/y" và "số lớp đã báo cáo".
2. Biểu đồ cột ngang theo `lop`: chỉ số C1, sắp theo tên lớp.
3. Bảng "Thiếu theo môn": `lop`, `mon`, `so_hs_thieu`; có cột `mon` để tổ trưởng nhắc đúng giáo viên bộ môn.
4. Bảng "Chưa báo cáo": `khoi`, `lop`.
5. Chú thích: "C1 tính trên lớp đã báo cáo. Số liệu tự khai, đối chiếu phần mềm học bạ số ngày 13/01. Cập nhật 16:00 hằng ngày. Dữ liệu giả lập."

**Phần E. Bộ lọc**

Danh sách thả xuống `khoi` (1–5) và `mon` (chỉ tác động bảng thiếu theo môn). Thẻ C1, C2, biểu đồ cột: bộ lọc "Bao gồm `trang_thai` Bằng `da_bao_cao`". Thẻ C3 và bảng chưa báo cáo: "Bao gồm `trang_thai` Bằng `chua_bao_cao`".

**Phần F. Quyền truy cập**

| Hạng mục | Thiết lập |
|---|---|
| Thông tin đăng nhập nguồn | Chế độ người xem; chỉ ban giám hiệu và tổ trưởng khối được xem bảng tính |
| Chỉnh sửa báo cáo | PHT A |
| Người xem | Hiệu trưởng, 5 tổ trưởng khối |
| GVCN, giáo viên bộ môn | Nhận bản PDF của khối mình qua thư công vụ khi tổ trưởng họp khối; không nhận đường liên kết |
| Không dùng | Liên kết công khai, nhóm chat cha mẹ |
| Học bạ số | Dashboard không đọc, không ghi vào phần mềm học bạ số; việc nhập, sửa, ký theo quy chế nội bộ phân quyền của trường |

**Phần G. Ca kiểm thử (tài khoản thử, 05/01/2027)**

| Ca | Bộ lọc | Kết quả đúng | Đọc trên dashboard |
|---|---|---|---|
| 1 | Tất cả | C1 283/295 = 95,9% (sai nếu 85,8%); C2 6/9 = 66,7% (sai nếu 60,0%); C3 = 1 (3B) | Lần đầu C2 ra 60,0% vì đếm cả 3B; đã thêm bộ lọc, Đạt |
| 2 | Khối 1 | C1 55/58 = 94,8%; C2 1/2 | Đạt |
| 3 | Khối 3 | C1 34/34 = 100% kèm "1/2 lớp đã báo cáo"; C3 = 1 | Đạt sau khi thêm hộp số lớp |
| 4 | Khối 5 | C1 68/71 = 95,8%; C2 1/2 | Đạt |
| 5 | Môn Tiếng Anh | 2B 3; 5A 3; tổng 6 | Đạt |
| 6 | Tài khoản GVCN khối 2 mở đường liên kết | Không xem được dữ liệu | Đạt |
| 7 | Tìm trường họ tên, nhận xét trong nguồn | Không có | Đạt |

**Phần H. Hành động rà soát**

| Khi đọc thấy | Ai làm | Việc | Hạn |
|---|---|---|---|
| Lớp có học sinh thiếu nhận xét do môn bộ môn (2B, 5A Tiếng Anh) | Tổ trưởng khối 2 và 5 | Nhắn riêng GV F (Tiếng Anh) số lớp, số em còn thiếu | 09/01/2027 |
| Thiếu môn Âm nhạc (1B) và Tin học (4A) | Tổ trưởng khối 1 và 4 | Hỏi GV G (Âm nhạc), GV H (Tin học) vướng gì: tài khoản, máy, lịch dạy | 09/01/2027 |
| Lớp chưa rà (1B, 2B, 5A) | Tổ trưởng khối | Rà xong và đánh dấu `da_ra` | 12/01/2027 |
| Lớp chưa báo cáo (3B) | PHT A | Gặp GVCN 3B (GV E), cùng cập nhật bảng | 09/01/2027 |
| Số trên dashboard lệch phần mềm học bạ số | PHT A | Sửa bảng theo phần mềm, ghi lý do lệch | 13/01/2027 |

Sau 15/01/2027 PHT A khóa bảng, lưu PDF trang cuối làm minh chứng và gỡ quyền xem.

## 3. Vì sao mẫu này đạt

Theo rubric bài T08, tiêu chí "Chỉ số có mẫu số" đạt mức 3: C1 và C2 chỉ tính lớp đã báo cáo, ghi "x/y", liệt kê 3B, và ca 1 ghi lại vì sao 60,0% khác 66,7%. Ca 3 xử lý một bẫy riêng của trường nhỏ: khối có một lớp báo cáo hiện 100%, nên luôn kèm số lớp đã báo cáo. Tiêu chí "Bộ lọc và kiểm thử" đạt mức 3: lọc khối và môn thay cho tuần, 7/7 ca đạt, có nguồn, giờ cập nhật, "dữ liệu giả lập". Tiêu chí "Quyền chia sẻ" đạt mức 3: chế độ người xem, đã thử bằng tài khoản GVCN. Mẫu bám đặc thù tiểu học: GVCN dạy nhiều môn nhưng phần thiếu thường nằm ở môn bộ môn. Để vượt yêu cầu, cần ghi số ngày trước hạn mà trường biết đủ danh sách thiếu, so với năm trước.

## 4. Điều chỉnh cho trường của bạn

Trường lớn (30 lớp trở lên) thêm bộ lọc `lop` và để mỗi tổ trưởng khối có một trang riêng. Trường nhiều điểm lẻ thêm cột `diem_truong` và tách bảng chưa báo cáo theo điểm. Trường không dùng Google làm cùng đặc tả bằng bảng tổng hợp trong Excel, gửi PDF hằng ngày. Nếu phần mềm học bạ số đã có báo cáo tiến độ, dùng báo cáo đó làm nguồn chính và chỉ giữ dashboard cho phần thiếu theo môn. Không mở rộng dashboard sang mức đạt hay nhận xét từng em.
