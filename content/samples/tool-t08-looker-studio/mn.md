---
id: smp-tool-t08-looker-studio--mn
lessonId: tool-t08-looker-studio
level: MN
title: "Đặc tả dashboard bán trú tuần: chốt suất ăn đúng hạn và suất thừa – Trường Mầm non Bình An"
productType: Phiếu thiết kế dashboard bán trú (nguồn, trường, chỉ số có mẫu số, biểu đồ, bộ lọc, quyền, ca kiểm thử, hành động rà soát) (P6)
summary: Sản phẩm P6 của một trường mầm non hư cấu hai điểm trường, 8 nhóm lớp, đặc tả dashboard tuần cho ban giám hiệu và tổ bếp theo dõi việc chốt suất ăn đúng hạn và tỷ lệ suất thừa, không đưa dữ liệu sức khỏe của trẻ lên dashboard, có 7 ca kiểm thử và lịch rà soát.
sessionIds: [b6]
portfolioId: P6
aiLevel: 0
school: "Trường Mầm non Bình An, xã Tân Hòa (hư cấu), 2 điểm trường, 8 nhóm lớp, 247 trẻ bán trú, 21 giáo viên"
roles: [PHT, HT]
legalRefs:
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc xử lý dữ liệu cá nhân"
  - id: nd356-2025
    article: "Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Hai chỉ số tỷ lệ đều viết công thức SUM chia SUM và hiện kèm x/y trên thẻ điểm."
  - "Nhóm lớp chưa báo cáo (M4B) không nằm trong mẫu số và có thẻ riêng liệt kê tên nhóm."
  - "Nguồn dữ liệu không có tên trẻ, dị ứng thực phẩm, cân nặng hay ghi chú sức khỏe."
  - "Danh sách người xem chỉ gồm ban giám hiệu, kế toán bán trú và tổ trưởng tổ bếp, không có phụ huynh."
  - "Bảng ca kiểm thử có đủ 7 ca, ghi kết quả đúng và kết quả đọc trên dashboard."
  - "Phần hành động rà soát nói rõ ai làm gì khi chỉ số lệch, không có cột xếp hạng giáo viên."
commonMistakes:
  - "Để ô ngày học của nhóm chưa báo cáo vẫn cộng vào mẫu số, dashboard báo chốt suất đúng hạn 77,5% thay vì 88,6%."
  - "Nối thẳng sổ theo dõi sức khỏe vào dashboard để tiện xem trẻ dị ứng, làm dữ liệu sức khỏe nhạy cảm lộ cho người không cần biết."
  - "Gửi đường liên kết dashboard vào nhóm cha mẹ để công khai suất ăn, trong khi đây là công cụ quản trị nội bộ."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên nút Looker Studio theo hiểu biết chung, chưa kiểm trên tài khoản thật. Số liệu ca kiểm thử đã tính tay.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Bình An (hư cấu) có điểm trường chính 5 nhóm lớp và điểm lẻ Bản Xa (hư cấu) 3 nhóm lớp, 247 trẻ ăn bán trú. Mỗi sáng giáo viên nhóm phải chốt số suất ăn với bếp trước 8:30. Học kỳ I, kế toán bán trú cộng tay số suất trong sổ, mỗi tuần mất khoảng nửa ngày, và có tuần bếp nấu thừa gần 10% ở một nhóm mà không ai biết lý do. Phó hiệu trưởng phụ trách bán trú (PHT B) được giao dựng dashboard tuần theo bài T08, dùng thử từ tuần 11–15/01/2027. Dashboard chỉ cho người lớn trong trường xem; trẻ không dùng màn hình. Mọi số liệu dưới đây là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**PHIẾU P6 – THIẾT KẾ DASHBOARD "BÁN TRÚ TUẦN"**
Trường Mầm non Bình An (hư cấu) · Người lập: PHT B · Người duyệt: Hiệu trưởng · Ngày lập: 08/01/2027 · Trạng thái: đã duyệt để dùng thử 4 tuần

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Gói dịch vụ và giới hạn: kiểm tra trang chính thức tại thời điểm dùng.

**Phần A. Câu hỏi quản trị**

1. Tuần này nhóm lớp nào chốt suất ăn muộn, mấy ngày, để kế toán hỏi nguyên nhân ngay trong tuần sau?
2. Tỷ lệ suất thừa (đặt nhưng trẻ không ăn) là bao nhiêu, ở điểm trường nào, để tổ bếp điều chỉnh cách đặt?
3. Nhóm nào chưa gửi số liệu tuần?

Người dùng: Hiệu trưởng, PHT B, kế toán bán trú (NV A), tổ trưởng tổ bếp (NV B). Không dùng để xếp hạng giáo viên hay nhóm lớp.

**Phần B. Nguồn dữ liệu**

| Mục | Nội dung |
|---|---|
| Bảng tính | `DEMO_MNBA_BanTru_2026-2027`, trang `TuanNhomLop` |
| Chủ sở hữu | Drive dùng chung "Bán trú" của trường; người phụ trách: PHT B |
| Người nhập | Giáo viên nhóm nhập qua biểu mẫu cuối ngày thứ Sáu; kế toán đối chiếu sổ chốt suất của bếp |
| Mỗi dòng | Một nhóm lớp trong một tuần |
| Cập nhật | Thứ Sáu 16:30; dashboard đọc lại khi mở |
| Không nối vào | Sổ theo dõi sức khỏe, danh sách trẻ dị ứng, cân đo (lưu riêng, chỉ y tế trường và Hiệu trưởng mở) |

Từ điển trường:

| Trường | Kiểu | Ví dụ | Ghi chú |
|---|---|---|---|
| `tuan` | Văn bản | T19 | Tuần 11–15/01/2027 |
| `diem_truong` | Văn bản | Chính, Bản Xa | Phương diện lọc |
| `do_tuoi` | Văn bản | 24-36 tháng, 3-4, 4-5, 5-6 | Phương diện lọc |
| `nhom_lop` | Văn bản | M5B | Không ghi tên giáo viên |
| `so_ngay_hoc` | Số | 5 | Ngày có tổ chức bán trú |
| `so_ngay_chot_dung_han` | Số | 3 | Chốt trước 8:30, theo sổ bếp |
| `suat_dat` | Số | 155 | Tổng suất đã đặt trong tuần |
| `suat_an_thuc_te` | Số | 140 | Theo bảng chia suất của bếp |
| `trang_thai` | Văn bản | da_bao_cao, chua_bao_cao | Nhóm chưa gửi thì để trống các ô số, không gõ 0 |

Dữ liệu tuần T19 (dữ liệu giả lập):

| nhom_lop | diem_truong | do_tuoi | so_ngay_hoc | so_ngay_chot_dung_han | suat_dat | suat_an_thuc_te | trang_thai |
|---|---|---|---|---|---|---|---|
| NT1 | Chính | 24-36 tháng | 5 | 5 | 100 | 96 | da_bao_cao |
| M3A | Chính | 3-4 | 5 | 4 | 125 | 120 | da_bao_cao |
| M4A | Chính | 4-5 | 5 | 5 | 150 | 147 | da_bao_cao |
| M5A | Chính | 5-6 | 5 | 5 | 160 | 158 | da_bao_cao |
| M5B | Chính | 5-6 | 5 | 3 | 155 | 140 | da_bao_cao |
| M3B | Bản Xa | 3-4 | 5 | 4 | 90 | 84 | da_bao_cao |
| M4B | Bản Xa | 4-5 | 5 | (trống) | (trống) | (trống) | chua_bao_cao |
| M5C | Bản Xa | 5-6 | 5 | 5 | 110 | 108 | da_bao_cao |

**Phần C. Chỉ số**

| Mã | Tên | Công thức (trường tính toán) | Mẫu số | Loại trừ | Hiển thị |
|---|---|---|---|---|---|
| C1 | Chốt suất đúng hạn | `SUM(so_ngay_chot_dung_han) / SUM(so_ngay_hoc)` | Tổng ngày học của các nhóm đã báo cáo | Dòng `chua_bao_cao` | 88,6% (31/35 ngày-nhóm) |
| C2 | Tỷ lệ suất thừa | `(SUM(suat_dat) - SUM(suat_an_thuc_te)) / SUM(suat_dat)` | Tổng suất đã đặt | Dòng `chua_bao_cao` | 4,2% (37/890 suất) |
| C3 | Nhóm chưa báo cáo | Số bản ghi, lọc `trang_thai = chua_bao_cao` | Không có | Không | 1 (M4B) |

Không dùng trung bình cột tỷ lệ của từng nhóm. Khi một nhóm nghỉ học vài ngày (ví dụ điểm lẻ nghỉ vì đường ngập), số ngày học nhỏ hơn 5 và chỉ có SUM chia SUM mới tính đúng.

**Phần D. Biểu đồ và bố cục (một trang, khổ ngang)**

1. Hàng trên: ba thẻ điểm C1, C2, C3. Dưới mỗi thẻ tỷ lệ có hộp văn bản ghi "x/y".
2. Biểu đồ cột: phương diện `nhom_lop`, chỉ số C1, hiện nhãn số trên từng cột; không thêm đường "mục tiêu".
3. Bảng: `nhom_lop`, `suat_dat`, `suat_an_thuc_te`, C2. Sắp theo `nhom_lop`, không sắp theo tỷ lệ để tránh đọc thành bảng xếp hạng.
4. Bảng nhỏ "Chưa báo cáo": `diem_truong`, `nhom_lop`.
5. Hộp chú thích: "C1 = ngày chốt trước 8:30 / ngày học; C2 = suất đặt trừ suất ăn / suất đặt; chỉ tính nhóm đã báo cáo. Nguồn: DEMO_MNBA_BanTru, cập nhật thứ Sáu. Dữ liệu giả lập."

**Phần E. Bộ lọc**

Danh sách thả xuống: `tuan` (mặc định tuần mới nhất), `diem_truong`, `do_tuoi`. Bộ lọc cấp biểu đồ: thẻ C1, C2, biểu đồ cột và bảng suất dùng "Bao gồm `trang_thai` Bằng `da_bao_cao`"; thẻ C3 và bảng "Chưa báo cáo" dùng "Bao gồm `trang_thai` Bằng `chua_bao_cao`".

**Phần F. Quyền truy cập**

| Hạng mục | Thiết lập |
|---|---|
| Thông tin đăng nhập nguồn dữ liệu | Chế độ người xem: mỗi người phải có quyền xem bảng tính mới thấy số liệu |
| Người chỉnh sửa báo cáo | Chỉ PHT B |
| Người xem | Hiệu trưởng, kế toán bán trú, tổ trưởng tổ bếp (tài khoản công vụ) |
| Không chia sẻ | Phụ huynh, nhóm chat của trường, chế độ "bất kỳ ai có đường liên kết", công khai trên web |
| Điểm lẻ Bản Xa (mạng yếu) | Thứ Hai, PHT B xuất PDF trang dashboard, in một bản A4 dán ở bếp điểm lẻ; bản in chỉ có số theo nhóm, không có tên trẻ |
| Thông tin cho gia đình | Thực đơn tuần gửi qua kênh thông báo của trường như cũ; dashboard không dùng cho việc này |

**Phần G. Ca kiểm thử (tài khoản thử, 08/01/2027)**

| Ca | Bộ lọc | Kết quả đúng | Đọc trên dashboard |
|---|---|---|---|
| 1 | T19, tất cả | C1 31/35 = 88,6%; C2 37/890 = 4,2%; C3 = 1 (M4B) | Lần đầu C1 hiện 77,5% vì quên bộ lọc ở thẻ C1; đã thêm, sau đó Đạt |
| 2 | T19, Chính | C1 22/25 = 88,0%; C2 29/690 = 4,2% | Đạt |
| 3 | T19, Bản Xa | C1 9/10 = 90,0% (sai nếu thấy 60,0%); C2 8/200 = 4,0%; C3 = 1 | Đạt |
| 4 | T19, 5-6 tuổi | C1 13/15 = 86,7%; C2 19/425 = 4,5% | Đạt |
| 5 | T19, biểu đồ cột | NT1, M4A, M5A, M5C 100%; M3A, M3B 80%; M5B 60%; không có cột M4B | Đạt |
| 6 | Mở báo cáo bằng tài khoản ngoài trường | Bị từ chối | Đạt |
| 7 | Tài khoản tổ trưởng tổ bếp tìm trường dị ứng, sức khỏe | Không có trường nào như vậy | Đạt |

**Phần H. Hành động rà soát**

| Khi đọc thấy | Ai làm | Việc | Hạn |
|---|---|---|---|
| Nhóm chốt đúng hạn dưới 4/5 ngày (tuần T19: M5B 3/5) | Kế toán bán trú | Hỏi giáo viên nhóm nguyên nhân; nếu do giáo viên đi tập huấn, PHT B phân công người chốt thay | Thứ Ba tuần sau |
| Suất thừa của một nhóm từ 6% trở lên (T19: M5B 15/155, M3B 6/90) | Tổ trưởng tổ bếp cùng giáo viên nhóm | Đối chiếu ngày trẻ nghỉ ốm, ngày đặt suất theo thói quen; đổi giờ chốt hoặc cách báo nghỉ của gia đình | Thứ Tư tuần sau |
| Có nhóm chưa báo cáo (T19: M4B) | PHT B | Gọi điện điểm lẻ, nhập bù từ sổ bếp, ghi "nhập bù" ở cột ghi chú | Thứ Hai tuần sau |
| Ngưỡng 4/5 ngày và 6% là quy ước nội bộ dùng thử | Hiệu trưởng | Xem lại sau 4 tuần, không dùng để thi đua | 12/02/2027 |

Họp rà: thứ Hai 14:00, 15 phút, trong giao ban ban giám hiệu. Biên bản ghi việc, người làm, hạn; không ghi lời phê bình cá nhân.

## 3. Vì sao mẫu này đạt

Theo rubric bài T08, tiêu chí "Chỉ số có mẫu số" đạt mức 3: hai tỷ lệ đều là SUM chia SUM chỉ trên nhóm đã báo cáo, hiện "x/y", liệt kê M4B là chưa báo cáo, và ca 1 ghi lại lỗi 77,5% so với 88,6% để giải thích được cho đồng nghiệp. Tiêu chí "Bộ lọc và kiểm thử" đạt mức 3: đủ bộ lọc tuần, điểm trường, độ tuổi (thay cho khối, môn của phổ thông), 7/7 ca đạt, có ô ghi nguồn, ngày cập nhật, "dữ liệu giả lập". Tiêu chí "Quyền chia sẻ" đạt mức 3: chọn chế độ người xem, chia sẻ có tên, đã thử tài khoản ngoài. Điểm riêng của mầm non là tách hẳn dữ liệu sức khỏe nhạy cảm ra khỏi nguồn (ca 7). Để vượt yêu cầu, cần thêm số đo trước–sau, ví dụ thời gian kế toán tổng hợp tuần trước và sau khi dùng dashboard.

## 4. Điều chỉnh cho trường của bạn

Trường một điểm trường thì bỏ bộ lọc `diem_truong`, giữ `do_tuoi`. Trường nhiều điểm lẻ, mạng yếu: giữ bản PDF in ở bếp từng điểm và để giáo viên ghi số chốt vào sổ giấy, kế toán nhập về trung tâm cuối ngày. Trường không dùng Google: làm cùng đặc tả này bằng bảng tổng hợp và biểu đồ trong Excel, hoặc Power BI nếu trường có giấy phép (kiểm tra trang chính thức). Nếu trường muốn theo dõi khám sức khỏe định kỳ, chỉ đưa số trẻ đã khám trên tổng số trẻ theo nhóm, không đưa kết quả khám, và để y tế trường giữ bảng gốc.
