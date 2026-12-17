---
id: smp-tool-t08-looker-studio--thcs
lessonId: tool-t08-looker-studio
level: THCS
title: "Đặc tả dashboard chuyên cần khối 8 và liên hệ gia đình trong ngày – Trường THCS Lam Sơn"
productType: Phiếu thiết kế dashboard chuyên cần (nguồn tổng hợp, trường, chỉ số có mẫu số, quy tắc mẫu số nhỏ, biểu đồ, bộ lọc, quyền, ca kiểm thử, hành động rà soát) (P6)
summary: Sản phẩm P6 của một trường THCS hư cấu 24 lớp, đặc tả dashboard cho PHT và GVCN khối 8 theo dõi tỷ lệ lượt có mặt và tỷ lệ ca vắng không phép được liên hệ gia đình trong ngày, có quy tắc ẩn tỷ lệ khi mẫu số nhỏ, không hiển thị từng học sinh, kèm 7 ca kiểm thử và lịch rà soát.
sessionIds: [b6]
portfolioId: P6
aiLevel: 0
school: "Trường THCS Lam Sơn, phường Đông Hưng (hư cấu), 24 lớp, 960 học sinh, khối 8 có 6 lớp, 240 học sinh"
roles: [PHT, TTCM]
legalRefs:
  - id: luat102-2016
    article: "Điều 1 – trẻ em là người dưới 16 tuổi"
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc xử lý dữ liệu cá nhân"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
  - id: tt22-2021
  - id: tt89-2026
reviewChecklist:
  - "Thẻ tỷ lệ lượt có mặt ghi 964/995 lượt và 5/6 lớp đã báo cáo, không phải 964/1200."
  - "Tỷ lệ liên hệ trong ngày tính 6/8 ca của cả khối, không lấy trung bình tỷ lệ các lớp."
  - "Ở cấp lớp, khi mẫu số ca vắng không phép dưới 5, dashboard chỉ hiện x/y, không hiện phần trăm."
  - "Nguồn nối vào dashboard là trang tổng hợp theo lớp, không có tên, mã hay lý do vắng của học sinh."
  - "Dashboard không có ngưỡng số buổi nghỉ hay kết luận về xếp loại, lên lớp."
  - "Danh sách người xem có tên từng người; không có chế độ bất kỳ ai có đường liên kết."
commonMistakes:
  - "Lấy trung bình tỷ lệ liên hệ của từng lớp (68,8%), trong khi lớp 8B chỉ có 1 ca và lớp 8E không có ca nào, nên tỷ lệ chung đúng là 6/8 = 75,0%."
  - "Nối thẳng sổ điểm danh từng học sinh vào dashboard và chia sẻ cho cả khối, làm lộ thông tin vắng học của trẻ em dưới 16 tuổi."
  - "Gắn ngưỡng số buổi nghỉ lấy từ văn bản cũ lên dashboard, trong khi TT 22/2021 đã được sửa đổi bởi TT 89/2026."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên nút Looker Studio theo hiểu biết chung, chưa kiểm trên tài khoản thật. Số liệu ca kiểm thử đã tính tay.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Lam Sơn (hư cấu) có 24 lớp, 960 học sinh. Học kỳ I, khối 8 có hai trường hợp học sinh nghỉ không phép ba ngày liền mà gia đình chỉ được báo vào cuối tuần. GVCN điểm danh bằng biểu mẫu, nhưng PHT phụ trách học sinh (PHT C) chỉ xem tổng hợp cuối tháng. Hội đồng giao PHT C dựng dashboard theo bài T08, thí điểm ở khối 8 từ tuần T18 (04–08/01/2027), để biết sớm lớp nào có ca vắng không phép chưa được liên hệ gia đình trong ngày. Học sinh THCS là trẻ em dưới 16 tuổi, nên dashboard chỉ dùng số tổng hợp theo lớp. Số liệu là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**PHIẾU P6 – THIẾT KẾ DASHBOARD "CHUYÊN CẦN VÀ LIÊN HỆ GIA ĐÌNH – KHỐI 8"**
Trường THCS Lam Sơn (hư cấu) · Người lập: PHT C · Người duyệt: Hiệu trưởng · Ngày lập: 30/12/2026 · Trạng thái: đã duyệt thí điểm 8 tuần

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Gói dịch vụ: kiểm tra trang chính thức tại thời điểm dùng.

**Phần A. Câu hỏi quản trị**

1. Tuần này khối 8 có mặt bao nhiêu phần trăm lượt học sinh-buổi, tính trên lớp đã báo cáo?
2. Trong các ca vắng không phép, bao nhiêu ca đã được GVCN liên hệ gia đình ngay trong ngày?
3. Lớp nào chưa gửi số liệu tuần?

Người dùng: Hiệu trưởng, PHT C, 6 GVCN khối 8, giáo viên tư vấn học đường. Dashboard không dùng để xếp loại hạnh kiểm, không kết luận lên lớp, không thi đua giữa các lớp.

**Phần B. Nguồn dữ liệu**

| Mục | Nội dung |
|---|---|
| Sổ gốc | Trang tính `DiemDanh_K8` nối biểu mẫu điểm danh, có từng học sinh; chỉ PHT C và từng GVCN (lớp mình) mở |
| Nguồn nối dashboard | Trang `TongHop_Lop_Tuan` trong tệp riêng `DEMO_THCSLS_ChuyenCan_TongHop`, lấy số bằng công thức COUNTIFS từ sổ gốc; không có cột họ tên, mã học sinh, lý do vắng |
| Mỗi dòng | Một lớp trong một tuần |
| Cập nhật | GVCN chốt thứ Sáu 17:00; công thức tự tính |
| Chủ sở hữu | Drive dùng chung "Công tác học sinh"; phụ trách: PHT C |

Từ điển trường: `tuan` (văn bản), `khoi` (số), `lop` (văn bản), `luot_phai_co_mat` (số, sĩ số nhân số buổi), `luot_co_mat` (số), `ca_vang_kp` (số ca vắng không phép), `ca_kp_lien_he_trong_ngay` (số), `trang_thai` (da_bao_cao hoặc chua_bao_cao; lớp chưa chốt để trống ô số).

Dữ liệu tuần T18, 5 buổi (dữ liệu giả lập):

| lop | si_so | luot_phai_co_mat | luot_co_mat | ca_vang_kp | ca_kp_lien_he_trong_ngay | trang_thai |
|---|---|---|---|---|---|---|
| 8A | 40 | 200 | 194 | 2 | 2 | da_bao_cao |
| 8B | 42 | 210 | 203 | 1 | 0 | da_bao_cao |
| 8C | 38 | 190 | 181 | 4 | 3 | da_bao_cao |
| 8D | 41 | 205 | (trống) | (trống) | (trống) | chua_bao_cao |
| 8E | 39 | 195 | 190 | 0 | 0 | da_bao_cao |
| 8F | 40 | 200 | 196 | 1 | 1 | da_bao_cao |

Tuần T17 cả 6 lớp đã báo cáo: 1158/1200 lượt có mặt; 7/10 ca vắng không phép được liên hệ trong ngày.

**Phần C. Chỉ số**

| Mã | Tên | Công thức | Mẫu số | Loại trừ | Hiển thị T18 |
|---|---|---|---|---|---|
| C1 | Tỷ lệ lượt có mặt | `SUM(luot_co_mat) / SUM(luot_phai_co_mat)` | Lượt phải có mặt của lớp đã báo cáo | `chua_bao_cao` | 96,9% (964/995 lượt · 5/6 lớp) |
| C2 | Liên hệ gia đình trong ngày | `SUM(ca_kp_lien_he_trong_ngay) / SUM(ca_vang_kp)` | Số ca vắng không phép | `chua_bao_cao` | 75,0% (6/8 ca) |
| C3 | Lớp chưa báo cáo | Số bản ghi, lọc `chua_bao_cao` | Không có | Không | 1 (8D) |
| C2_lop | C2 theo lớp, có quy tắc mẫu số nhỏ | `CASE WHEN SUM(ca_vang_kp) < 5 THEN NULL ELSE SUM(ca_kp_lien_he_trong_ngay) / SUM(ca_vang_kp) END` | Như C2 | Như C2 | Ô trống, cột bên cạnh ghi "x/y" |

Quy tắc mẫu số nhỏ: ở cấp lớp, ca vắng không phép thường chỉ 0–4 ca, nên một ca đã đổi tỷ lệ từ 0% sang 100%. Dashboard hiện "x/y" cho từng lớp và chỉ hiện phần trăm khi mẫu số từ 5 trở lên. Nếu công cụ không nhận CASE với hàm tổng hợp, tính cột này trong trang tổng hợp bằng công thức bảng tính.

**Phần D. Biểu đồ và bố cục**

1. Thẻ điểm C1, C2, C3, mỗi thẻ có hộp "x/y" và số lớp đã báo cáo.
2. Biểu đồ đường C1 theo `tuan` (T15 đến tuần hiện tại), chỉ cấp khối.
3. Bảng theo lớp: `lop`, `luot_co_mat`, `luot_phai_co_mat`, C1, cột "Liên hệ trong ngày" dạng "x/y", C2_lop. Sắp theo tên lớp.
4. Bảng "Chưa báo cáo": `lop`.
5. Chú thích: "Chỉ tính lớp đã báo cáo. Không hiển thị từng học sinh. Không dùng để xếp loại hay thi đua. Nguồn: TongHop_Lop_Tuan, chốt thứ Sáu. Dữ liệu giả lập."

**Phần E. Bộ lọc**

Danh sách thả xuống `tuan` (mặc định tuần mới nhất), `lop`. Bộ lọc `khoi` để sẵn cho khi mở rộng sang khối khác. Thẻ C1, C2, biểu đồ, bảng theo lớp: "Bao gồm `trang_thai` Bằng `da_bao_cao`"; thẻ C3 và bảng chưa báo cáo: "Bao gồm `trang_thai` Bằng `chua_bao_cao`".

**Phần F. Quyền truy cập**

| Hạng mục | Thiết lập | Lý do |
|---|---|---|
| Thông tin đăng nhập nguồn | Chế độ chủ sở hữu (PHT C) | GVCN không cần và không được mở tệp tổng hợp của lớp khác; tệp chỉ chứa số theo lớp |
| Điều kiện đi kèm | Vì chế độ chủ sở hữu cho người xem báo cáo thấy dữ liệu qua quyền của PHT C, danh sách chia sẻ báo cáo phải chặt như tệp nguồn | Bài T08, Bước 7 |
| Chỉnh sửa báo cáo | PHT C | Một người dựng |
| Người xem | Hiệu trưởng, 6 GVCN khối 8, giáo viên tư vấn học đường (tài khoản công vụ, thêm từng người) | Đặc quyền tối thiểu |
| Sổ gốc từng học sinh | Không nối vào dashboard | Học sinh dưới 16 tuổi |
| Không dùng | Liên kết công khai, nhóm cha mẹ, màn hình phòng giáo viên | |

**Phần G. Ca kiểm thử (tài khoản thử, 02/01/2027)**

| Ca | Bộ lọc | Kết quả đúng | Đọc trên dashboard |
|---|---|---|---|
| 1 | T18, tất cả | C1 964/995 = 96,9% (sai nếu 80,3%); C2 6/8 = 75,0% (sai nếu 68,8%); C3 = 1 (8D) | Đạt |
| 2 | T18, lớp 8C | C1 181/190 = 95,3%; liên hệ 3/4, C2_lop để trống | Lần đầu hiện 75,0% vì chưa có quy tắc mẫu số nhỏ; đã sửa, Đạt |
| 3 | T18, lớp 8E | C1 190/195 = 97,4%; liên hệ 0/0, không báo lỗi chia cho 0 | Đạt |
| 4 | T18, lớp 8D | Chỉ hiện trong bảng chưa báo cáo; không có cột 0% | Đạt |
| 5 | T17, tất cả | C1 1158/1200 = 96,5%; C2 7/10 = 70,0% | Đạt |
| 6 | Mở bằng tài khoản ngoài trường | Bị từ chối | Đạt |
| 7 | GVCN 8A mở báo cáo, tìm tên học sinh vắng | Không có; muốn biết em nào, mở sổ gốc lớp mình | Đạt |

**Phần H. Hành động rà soát**

| Khi đọc thấy | Ai làm | Việc | Hạn |
|---|---|---|---|
| Có ca vắng không phép chưa liên hệ trong ngày (T18: 8B 0/1, 8C 3/4) | GVCN lớp đó | Liên hệ gia đình, ghi ngày giờ vào sổ gốc; nếu không liên lạc được, báo PHT C | Ngày làm việc kế tiếp |
| Một lớp có từ 3 ca vắng không phép trong tuần (T18: 8C 4 ca) | GVCN cùng giáo viên tư vấn học đường | Trao đổi riêng với từng em và gia đình để tìm nguyên nhân, không nêu tên trước lớp | Trong tuần sau |
| Lớp chưa báo cáo (8D) | PHT C | Nhắc GVCN 8D (GV D), kiểm biểu mẫu có lỗi không | Thứ Hai |
| C1 khối giảm hai tuần liền | PHT C | Đưa vào giao ban, xem có dịch bệnh, thời tiết, lịch hoạt động | Giao ban gần nhất |

Ngưỡng "3 ca" là quy ước nội bộ để kích hoạt tư vấn, không phải ngưỡng xét lên lớp hay xếp loại; đánh giá học sinh theo TT 22/2021 đã được sửa đổi bởi TT 89/2026. Sau 8 tuần, PHT C báo cáo hiệu trưởng: số ca được liên hệ trong ngày trên tổng số ca, so với 4 tuần trước khi dùng dashboard.

## 3. Vì sao mẫu này đạt

Theo rubric bài T08, tiêu chí "Chỉ số có mẫu số" đạt mức 3: C1 và C2 là SUM chia SUM trên lớp đã báo cáo, ghi "x/y", liệt kê 8D, và mẫu giải thích được vì sao 75,0% khác 68,8%, 96,9% khác 80,3%. Mẫu thêm quy tắc mẫu số nhỏ ở cấp lớp, điểm rủi ro mà bài chỉ nêu qua lớp 6B. Tiêu chí "Bộ lọc và kiểm thử" đạt mức 3: 7/7 ca đạt, ca 2 ghi lại lỗi đã sửa, ca 3 thử mẫu số bằng 0, có nguồn, giờ chốt, "dữ liệu giả lập". Tiêu chí "Quyền chia sẻ" đạt mức 3: chọn chế độ chủ sở hữu có lý do và kèm điều kiện chia sẻ chặt, đã thử tài khoản ngoài. Để vượt yêu cầu, cần ghi baseline 4 tuần trước khi dùng dashboard ngay trong phiếu.

## 4. Điều chỉnh cho trường của bạn

Mở rộng ra toàn trường thì thêm trang theo khối và bật bộ lọc `khoi`; giữ quy tắc mẫu số nhỏ cho mọi bảng theo lớp. Trường học hai buổi thì tính `luot_phai_co_mat` theo số buổi thực học, không nhân cố định 5. Trường điểm danh trên phần mềm quản lý trường học thì xuất báo cáo tổng hợp theo lớp làm nguồn, không xuất danh sách từng em. Trường không dùng Google làm cùng đặc tả bằng bảng tổng hợp Excel hoặc Power BI (kiểm tra trang chính thức về giấy phép chia sẻ). Mạng yếu: PHT in bảng theo lớp mỗi thứ Hai cho giao ban.
