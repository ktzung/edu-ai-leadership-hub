# Bộ quy tắc dữ liệu Đúng – Đủ – Sạch – Sống và nhật ký chỉnh sửa

Áp dụng cho: Trường ______________________ · Năm học: ________ · Phiên bản: 1.0 · Người ban hành: ____________

Ví dụ dùng dữ liệu giả lập (mã HS_DEMO_11…18, Trường Minh Họa). Không đưa mã định danh cá nhân, họ tên, số điện thoại thật vào tệp luyện tập. Bài luyện tập chỉ đối soát hai bảng giả; không truy vấn cơ sở dữ liệu quốc gia về dân cư.

## 1. Bộ quy tắc

| Mã | Nhóm | Quy tắc | Cách kiểm | Được tự sửa? | Người xác minh |
|---|---|---|---|---|---|
| Đ1 | Đúng | Ngày dạng DD/MM/YYYY, là ngày có thật | Công thức kiểm tra ngày | Không (dễ nhầm ngày/tháng) | Người quản lý hồ sơ |
| Đ2 | Đúng | Giá trị khớp hồ sơ gốc (ngày sinh, lớp) | Đối chiếu giữa hai hệ thống, rồi với hồ sơ gốc | Không | Người quản lý hồ sơ |
| Đ3 | Đúng | Số trong phạm vi hợp lệ (ví dụ chuyên cần 0–100) | Kiểm tra phạm vi | Không | GVCN |
| ĐỦ1 | Đủ | Không trống: mã, lớp, ngày sinh, trạng thái | Lọc ô trống | Không (không tự điền) | Người quản lý hồ sơ |
| S1 | Sạch | Không khoảng trắng thừa | TRIM | **Có**, xem trước và ghi nhật ký | Người xử lý |
| S2 | Sạch | Mỗi mã chỉ một dòng trong một hệ thống | Đếm trùng theo mã | Không (không tự xóa) | PHT + người quản lý hồ sơ |
| S3 | Sạch | Lớp thuộc danh mục lớp của năm học | So với danh mục | Không | PHT |
| SỐNG1 | Sống | Trạng thái (đang học, chuyển đi…) giống nhau ở mọi hệ thống | Đối soát trạng thái | Không | Người quản lý hồ sơ |
| SỐNG2 | Sống | Bản ghi đang học được cập nhật trong vòng 90 ngày (ngưỡng nội bộ) | Ngày tham chiếu − ngày cập nhật | Không | Quản trị hệ thống |

Nguyên tắc chung: chỉ TRIM được tự sửa. Mọi lỗi khác đưa vào danh sách cần xác minh, ghi người xử lý, giữ bản gốc, ghi nhật ký trước/sau.

## 2. Kết quả đối soát mẫu (dữ liệu giả lập, ngày tham chiếu 16/12/2026)

| Mã | Kết luận | Quy tắc |
|---|---|---|
| HS_DEMO_11 | KHỚP | – |
| HS_DEMO_12 | LỆCH NGÀY SINH (05/07/2012 và 07/05/2012) | Đ2 |
| HS_DEMO_13 | KHỚP | – |
| HS_DEMO_14 | LỆCH TRẠNG THÁI (SIS: Chuyển đi; LMS: Đang học; LMS 102 ngày chưa cập nhật) | SỐNG1, SỐNG2 |
| HS_DEMO_15 | TRÙNG MÃ SIS (2 dòng, ngày sinh khác nhau) | S2 |
| HS_DEMO_16 | LỆCH LỚP (9C và 9D; 9D không có trong danh mục) | Đ2, S3 |
| HS_DEMO_17 | THIẾU LỚP SIS; CHƯA CÓ Ở LMS | ĐỦ1 |
| HS_DEMO_18 | CHỈ CÓ Ở LMS | Đ2 |

Khớp 2/8 mã = 25%. 6 mã cần xác minh. Không dòng nào bị xóa.

## 3. Nhật ký chỉnh sửa (mẫu)

| Thời gian | Người xử lý (chức danh/mã) | Mã | Hệ thống – cột | Trước | Sau | Căn cứ/minh chứng | Người duyệt | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| 16/12/2026 09:10 | NV_HOSO_DEMO | HS_DEMO_12 | LMS – ngay_sinh | 07/05/2012 | (chờ xác minh) | Đối chiếu hồ sơ nhập học gốc | | Chờ xác minh |
| 16/12/2026 09:15 | NV_HOSO_DEMO | HS_DEMO_15 | SIS – dòng 2 | (giữ nguyên) | (giữ nguyên) | Hỏi GVCN 9C: có hai học sinh dùng chung mã? | | Chờ xác minh |
| | | | | | | | | |

Quy ước: không xóa dòng nhật ký; sửa sai thì thêm dòng mới ghi "Hoàn tác" hoặc "Sửa lại".

## 4. Phiếu yêu cầu sửa sai sót (khi sai sót liên quan học bạ số)

| Mục | Nội dung |
|---|---|
| Mã học sinh (giả lập khi luyện tập) | |
| Sai sót phát hiện | |
| Ngày phát hiện | |
| Minh chứng gốc | |
| Người đề nghị sửa (chức danh) | |
| Người có thẩm quyền sửa theo quy chế nội bộ phân quyền | |
| Hạn sửa | Trong thời hạn 10 ngày làm việc (TT 70/2026, Điều 22 khoản 8); mở bản chính thức để xác định mốc tính |
| Ngày sửa xong, người xác nhận | |

Căn cứ: TT 70/2026/TT-BGDĐT Điều 22 khoản 6 (quy chế nội bộ, phân quyền), khoản 8 (sửa sai sót trong 10 ngày làm việc), khoản 9 (trách nhiệm trước pháp luật). Trích dẫn chưa qua người duyệt pháp lý.

## 5. Đo hiệu quả (theo khối/lớp, không xếp hạng cá nhân)

| Kỳ | Số mã đối soát | Tỷ lệ khớp | Số lỗi trùng mã | Số lỗi thiếu ô bắt buộc | Thời gian TB từ phát hiện đến xác minh xong (ngày làm việc) |
|---|---|---|---|---|---|
| Baseline | | | | | |
| Tháng 1 | | | | | |
| Tháng 3 | | | | | |

Người duyệt bộ quy tắc: ____________________ Ngày: ____/____/________
