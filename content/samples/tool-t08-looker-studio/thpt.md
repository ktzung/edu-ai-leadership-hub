---
id: smp-tool-t08-looker-studio--thpt
lessonId: tool-t08-looker-studio
level: THPT
title: "Đặc tả dashboard tư vấn hướng nghiệp lớp 12 và phân bố nhóm ngành dự kiến – Trường THPT Minh Họa số 2"
productType: Phiếu thiết kế dashboard hướng nghiệp (nguồn tổng hợp, trường, chỉ số có mẫu số, quy tắc ô nhỏ, biểu đồ, bộ lọc, quyền, ca kiểm thử, hành động rà soát) (P6)
summary: Sản phẩm P6 của một trường THPT hư cấu, đặc tả dashboard cho ban giám hiệu, tổ tư vấn và GVCN 8 lớp 12 theo dõi tỷ lệ học sinh đã được tư vấn hướng nghiệp, tỷ lệ nộp phiếu nguyện vọng và phân bố nhóm ngành dự kiến có quy tắc ẩn ô dưới 5, kèm lời đọc dashboard do AI gợi ý đã sửa, 7 ca kiểm thử và hành động rà soát.
sessionIds: [b6]
portfolioId: P6
aiLevel: 1
school: "Trường THPT Minh Họa số 2, phường Hưng Lộc (hư cấu), 30 lớp, 1.260 học sinh, khối 12 có 8 lớp, 320 học sinh"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc xử lý dữ liệu cá nhân"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
  - id: ct37-2026
    article: "Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng"
reviewChecklist:
  - "Thẻ tư vấn ghi 249/279 học sinh và 7/8 lớp đã báo cáo; lớp 12A5 nằm trong bảng chưa báo cáo."
  - "Biểu đồ nhóm ngành lấy mẫu số là 251 phiếu đã nộp, ghi rõ trên tiêu đề biểu đồ, không lấy sĩ số."
  - "Khi lọc một lớp, nhóm ngành có dưới 5 học sinh hiện chữ dưới 5, không hiện số."
  - "Nguồn nối dashboard là bảng tổng hợp theo lớp, không có câu trả lời của từng học sinh."
  - "Đoạn lời đọc dashboard có nhãn đầu ra minh họa và nhật ký người sửa."
  - "Dashboard không có cột so sánh lớp để khen thưởng, không có dự báo tỷ lệ đỗ."
commonMistakes:
  - "Tính phần trăm nhóm ngành trên sĩ số 320, làm mọi nhóm thấp đi và không cộng được 100%, trong khi mẫu số đúng là 251 phiếu đã nộp."
  - "Nối trang câu trả lời biểu mẫu có từng học sinh vào dashboard, lọc một lớp là đoán được em nào chọn ngành gì."
  - "Dùng tỷ lệ học sinh chọn đại học của từng lớp làm thành tích thi đua của GVCN."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Mức 1 (hỏi – đáp gợi ý) chỉ ở đoạn lời đọc dashboard; AI chat nhận bảng tổng hợp đã bỏ tên lớp, người lập đã sửa ba chỗ (xem nhật ký). Tên nút Looker Studio theo hiểu biết chung, chưa kiểm trên tài khoản thật. Số liệu ca kiểm thử đã tính tay.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Minh Họa số 2 (hư cấu) có 8 lớp 12 với 320 học sinh. Tổ tư vấn hướng nghiệp gồm 3 giáo viên tổ chức buổi tư vấn nhóm nhỏ và cá nhân từ tháng 11, học sinh nộp phiếu nguyện vọng sau tốt nghiệp qua biểu mẫu. Đến giữa tháng 1, ban giám hiệu không biết còn bao nhiêu em chưa được tư vấn, còn GVCN thì hỏi tổ tư vấn từng lớp. PHT phụ trách hướng nghiệp (PHT D) dựng dashboard theo bài T08, mở ngày 22/01/2027, để tổ tư vấn xếp lịch bổ sung trước kỳ đăng ký nguyện vọng. Dashboard dùng số tổng hợp theo lớp, không xem từng em. Số liệu là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**PHIẾU P6 – THIẾT KẾ DASHBOARD "HƯỚNG NGHIỆP LỚP 12"**
Trường THPT Minh Họa số 2 (hư cấu) · Người lập: PHT D · Người duyệt: Hiệu trưởng · Ngày lập: 18/01/2027 · Trạng thái: đã duyệt, dùng đến hết tháng 4/2027

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Gói dịch vụ: kiểm tra trang chính thức tại thời điểm dùng.

**Phần A. Câu hỏi quản trị**

1. Bao nhiêu học sinh lớp 12 đã có ít nhất một buổi tư vấn hướng nghiệp, tính trên lớp đã báo cáo?
2. Bao nhiêu em đã nộp phiếu nguyện vọng?
3. Trong số phiếu đã nộp, nhóm ngành nào nhiều em quan tâm, để tổ tư vấn mời diễn giả, xếp buổi chuyên đề?

Người dùng: Hiệu trưởng, PHT D, tổ tư vấn hướng nghiệp, 8 GVCN lớp 12. Dashboard không dự báo kết quả tuyển sinh, không xếp hạng lớp.

**Phần B. Nguồn dữ liệu**

| Mục | Nội dung |
|---|---|
| Dữ liệu gốc | Trang câu trả lời biểu mẫu "Phiếu nguyện vọng 12" và sổ tư vấn của tổ; chỉ tổ tư vấn và PHT D mở |
| Nguồn nối dashboard | Tệp `DEMO_THPTMH2_HuongNghiep_TongHop`, hai trang: `TheoLop` (số đếm theo lớp) và `NhomNganh` (số phiếu theo lớp và nhóm ngành), tính bằng COUNTIFS từ dữ liệu gốc |
| Không có trong nguồn nối | Họ tên, mã học sinh, ngành cụ thể, trường dự định, điểm học tập |
| Cập nhật | Tổ tư vấn cập nhật sổ tư vấn thứ Năm; công thức tự tính |
| Chủ sở hữu | Drive dùng chung "Hướng nghiệp"; phụ trách: PHT D |

Trang `TheoLop` ngày 22/01/2027 (dữ liệu giả lập):

| lop | si_so | so_hs_da_tu_van | so_phieu_nop | trang_thai |
|---|---|---|---|---|
| 12A1 | 40 | 40 | 38 | da_bao_cao |
| 12A2 | 42 | 35 | 40 | da_bao_cao |
| 12A3 | 38 | 30 | 31 | da_bao_cao |
| 12A4 | 40 | 38 | 36 | da_bao_cao |
| 12A5 | 41 | (trống) | (trống) | chua_bao_cao |
| 12A6 | 39 | 33 | 35 | da_bao_cao |
| 12A7 | 37 | 37 | 30 | da_bao_cao |
| 12A8 | 43 | 36 | 41 | da_bao_cao |

Trang `NhomNganh`, tổng 7 lớp đã báo cáo (251 phiếu): Kỹ thuật – Công nghệ 72; Kinh tế – Quản lý 58; Sức khỏe 31; Học nghề hoặc đi làm 28; Sư phạm 27; Nông – Lâm – Thủy sản 14; Chưa quyết định 12; Nghệ thuật – Thể thao 9. Riêng lớp 12A3 (31 phiếu) có nhóm Nghệ thuật – Thể thao 2 phiếu.

**Phần C. Chỉ số**

| Mã | Tên | Công thức | Mẫu số | Loại trừ | Hiển thị |
|---|---|---|---|---|---|
| C1 | Đã được tư vấn | `SUM(so_hs_da_tu_van) / SUM(si_so)` | Sĩ số lớp đã báo cáo | `chua_bao_cao` | 89,2% (249/279 · 7/8 lớp) |
| C2 | Đã nộp phiếu nguyện vọng | `SUM(so_phieu_nop) / SUM(si_so)` | Sĩ số lớp đã báo cáo | `chua_bao_cao` | 90,0% (251/279) |
| C3 | Lớp chưa báo cáo | Số bản ghi, lọc `chua_bao_cao` | Không có | Không | 1 (12A5) |
| C4 | Tỷ lệ theo nhóm ngành | `SUM(so_phieu)` theo `nhom_nganh`, hiển thị "phần trăm của tổng" | Tổng phiếu đã nộp trong bộ lọc | Không | Kỹ thuật – Công nghệ 28,7% (72/251) |
| C4_an | Số phiếu có quy tắc ô nhỏ | `CASE WHEN SUM(so_phieu) < 5 THEN "dưới 5" ELSE CAST(SUM(so_phieu) AS TEXT) END` | Như C4 | Như C4 | "dưới 5" khi lọc một lớp |

Ghi chú: C4 không lấy sĩ số làm mẫu số vì em chưa nộp phiếu chưa chọn nhóm nào. Quy tắc ô nhỏ tránh việc lọc một lớp rồi đoán được em nào chọn ngành gì. Nếu công cụ không nhận CASE hoặc CAST theo cách này, tính sẵn cột văn bản trong trang `NhomNganh`.

**Phần D. Biểu đồ và bố cục**

1. Thẻ điểm C1, C2, C3, mỗi thẻ kèm "x/y" và số lớp đã báo cáo.
2. Biểu đồ thanh ngang C4: tiêu đề "Nhóm ngành dự kiến, trên 251 phiếu đã nộp"; nhãn hiện cả số phiếu và phần trăm; khi lọc một lớp, nhãn dùng C4_an.
3. Bảng theo lớp: `lop`, `si_so`, `so_hs_da_tu_van`, `so_phieu_nop`, cột "Chưa tư vấn" (`si_so` trừ `so_hs_da_tu_van`). Sắp theo tên lớp.
4. Bảng "Chưa báo cáo": `lop`.
5. Chú thích: "Chỉ tính lớp đã báo cáo. Nhóm ngành tính trên phiếu đã nộp. Không dùng để thi đua, khen thưởng. Nguồn: tổng hợp của tổ tư vấn, cập nhật thứ Năm. Dữ liệu giả lập."

Tỷ lệ phần trăm C4 trên 251 phiếu: Kỹ thuật – Công nghệ 28,7%; Kinh tế – Quản lý 23,1%; Sức khỏe 12,4%; Học nghề hoặc đi làm 11,2%; Sư phạm 10,8%; Nông – Lâm – Thủy sản 5,6%; Chưa quyết định 4,8%; Nghệ thuật – Thể thao 3,6%.

**Phần E. Bộ lọc**

Danh sách thả xuống `lop` và `nhom_nganh`. Thẻ C1, C2, bảng theo lớp: "Bao gồm `trang_thai` Bằng `da_bao_cao`"; thẻ C3, bảng chưa báo cáo: "Bao gồm `trang_thai` Bằng `chua_bao_cao`".

**Phần F. Quyền truy cập**

| Hạng mục | Thiết lập |
|---|---|
| Thông tin đăng nhập nguồn | Chế độ người xem; người xem phải có quyền xem tệp tổng hợp (không phải dữ liệu gốc) |
| Chỉnh sửa báo cáo | PHT D |
| Người xem | Hiệu trưởng, 3 giáo viên tổ tư vấn, 8 GVCN lớp 12 (thêm từng tài khoản công vụ) |
| Học sinh, phụ huynh | Không nhận đường liên kết; tổ tư vấn thông báo lịch buổi chuyên đề qua kênh của trường |
| Không dùng | Chế độ bất kỳ ai có đường liên kết, công khai trên web, trình chiếu ở bảng tin |

**Phần G. Lời đọc dashboard cho họp GVCN (Mức 1)**

PHT D dán vào AI chat bảng số đã bỏ tên lớp (chỉ còn C1, C2, C4 toàn khối) và hỏi cách diễn đạt ngắn cho họp. Đoạn AI gợi ý (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "Tỷ lệ tư vấn đạt 89,2%, cho thấy công tác hướng nghiệp của trường rất hiệu quả. Nhóm Kỹ thuật – Công nghệ chiếm đa số. Lớp có tỷ lệ cao nhất nên được biểu dương."

| Chỗ | AI viết | Người lập sửa thành | Lý do |
|---|---|---|---|
| 1 | "đạt 89,2%, cho thấy rất hiệu quả" | "đã tư vấn 249/279 em ở 7/8 lớp đã báo cáo; còn 30 em chưa được tư vấn" | Thêm mẫu số, bỏ đánh giá không có căn cứ |
| 2 | "chiếm đa số" | "nhiều nhất, 72/251 phiếu (28,7%)" | 28,7% không phải đa số |
| 3 | "Lớp có tỷ lệ cao nhất nên được biểu dương" | Xóa câu | Dashboard không dùng để thi đua; không lấy riêng một tỷ lệ để khen thưởng (Chỉ thị 37/CT-TTg) |

**Phần H. Ca kiểm thử (tài khoản thử, 20/01/2027)**

| Ca | Bộ lọc | Kết quả đúng | Đọc trên dashboard |
|---|---|---|---|
| 1 | Tất cả | C1 249/279 = 89,2% (sai nếu 77,8%); C2 251/279 = 90,0%; C3 = 1 (12A5) | Đạt |
| 2 | Lớp 12A2 | C1 35/42 = 83,3%; C2 40/42 = 95,2% | Đạt |
| 3 | Biểu đồ C4, tất cả | Tổng 251 phiếu, các phần trăm cộng khoảng 100% | Lần đầu thanh Kỹ thuật – Công nghệ hiện 22,5% vì chia cho 320; đã đổi sang "phần trăm của tổng", Đạt |
| 4 | Lớp 12A3, biểu đồ C4 | Nghệ thuật – Thể thao hiện "dưới 5" | Đạt |
| 5 | Lớp 12A5 | Chỉ có trong bảng chưa báo cáo | Đạt |
| 6 | GVCN mở đường liên kết, tìm câu trả lời từng học sinh | Không có | Đạt |
| 7 | Tài khoản ngoài trường | Bị từ chối | Đạt |

**Phần I. Hành động rà soát**

| Khi đọc thấy | Ai làm | Việc | Hạn |
|---|---|---|---|
| Lớp có từ 5 em chưa được tư vấn (12A2: 7, 12A3: 8, 12A6: 6, 12A8: 7) | Tổ trưởng tổ tư vấn cùng GVCN | Xếp buổi tư vấn nhóm bổ sung, mỗi nhóm tối đa 8 em | 05/02/2027 |
| Lớp chưa báo cáo (12A5) | PHT D | Gặp GVCN 12A5 (GV K) và tổ tư vấn, cập nhật sổ | 25/01/2027 |
| 12 phiếu "Chưa quyết định" | Tổ tư vấn | Mời từng em tư vấn cá nhân qua GVCN, không nêu tên trong họp | 19/02/2027 |
| Nhóm ngành nhiều em quan tâm (Kỹ thuật – Công nghệ, Kinh tế – Quản lý, Sức khỏe) | PHT D | Lên lịch ba buổi chuyên đề có giới thiệu nhiều con đường, gồm cả học nghề | Tháng 3/2027 |

Ngưỡng "từ 5 em" là quy ước nội bộ để xếp lịch, không phải chỉ tiêu. Họp rà: thứ Sáu đầu tháng, 20 phút, PHT D trình chiếu trong phòng họp, không gửi ảnh chụp dashboard vào nhóm chat.

## 3. Vì sao mẫu này đạt

Theo rubric bài T08, tiêu chí "Chỉ số có mẫu số" đạt mức 3: C1, C2 là SUM chia SUM trên lớp đã báo cáo, ghi "x/y", liệt kê 12A5, giải thích được vì sao 89,2% khác 77,8%; C4 chọn đúng mẫu số là phiếu đã nộp, và ca 3 ghi lại lỗi chia cho sĩ số. Tiêu chí "Bộ lọc và kiểm thử" đạt mức 3: lọc lớp, nhóm ngành, 7/7 ca đạt, có nguồn, ngày cập nhật, "dữ liệu giả lập". Tiêu chí "Quyền chia sẻ" đạt mức 3: chế độ người xem, nguồn chỉ là bảng tổng hợp, quy tắc ô dưới 5, đã thử tài khoản ngoài. Đoạn AI được ghi nhãn và có nhật ký sửa, bỏ câu biểu dương trái tinh thần không lấy riêng một tỷ lệ để khen thưởng. Để vượt yêu cầu, cần thêm biểu đồ C1 theo tuần để thấy tốc độ tư vấn so với hạn đăng ký.

## 4. Điều chỉnh cho trường của bạn

Trường ít lớp 12 (3–4 lớp) nên nâng ngưỡng ô nhỏ hoặc chỉ hiện nhóm ngành ở cấp khối, vì lọc theo lớp dễ đoán ra từng em. Trường có học sinh học nghề song song (GDTX hoặc liên kết) thêm nhóm "Học nghề song song". Trường dùng Microsoft 365 làm cùng đặc tả bằng Power BI hoặc biểu đồ trong Excel, kiểm tra trang chính thức về giấy phép chia sẻ. Mạng yếu hoặc phòng họp không có máy chiếu: in bảng theo lớp và biểu đồ C4 trên A4, thu lại sau họp. Nếu muốn mở rộng sang lớp 10, 11, thay "tư vấn" bằng "buổi trải nghiệm nghề" và giữ nguyên quy tắc mẫu số.
