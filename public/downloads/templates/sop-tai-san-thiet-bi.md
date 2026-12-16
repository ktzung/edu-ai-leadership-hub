# SOP – Quản lý thiết bị: danh mục, bảo trì, phân bổ, đo hiệu quả sử dụng

Áp dụng cho: Trường ______________________ · Năm học: ________ · Phiên bản: 1.0 · Người ban hành: ____________

Ví dụ trong mẫu là dữ liệu giả lập (Trường Minh Họa, mã TB_DEMO_01…). Việc điều chuyển, sửa chữa lớn, thanh lý tài sản thực hiện theo quy định hiện hành về quản lý tài sản công (cần kiểm tra văn bản); mẫu này không thay thế quy định đó.

## 1. Danh mục thiết bị (mỗi thiết bị/bộ thiết bị một dòng)

| Cột | Ý nghĩa | Quy tắc nhập |
|---|---|---|
| ma_tb | Mã duy nhất | Không trùng, không đổi khi chuyển phòng |
| ten_thiet_bi | Tên ngắn, ghi số lượng nếu là bộ | Ví dụ "Kính hiển vi (10 chiếc)" |
| vi_tri | Phòng/kho đang đặt | Chọn trong danh mục phòng |
| to_quan_ly | Tổ/bộ phận được giao quản lý | Chọn trong danh mục tổ |
| tinh_trang | Tốt / Chờ sửa / Hỏng / Chờ thanh lý | Danh sách thả xuống |
| tiet_trong_ky | Số tiết có thể bố trí trong kỳ đo | Ghi rõ kỳ đo (ví dụ 4 tuần × 25 tiết = 100) |
| tiet_hong | Số tiết thiết bị không dùng được vì hỏng/chờ sửa | ≥ 0 và ≤ tiet_trong_ky |
| tiet_da_dung | Số tiết đã dùng (đếm từ nhật ký đăng ký có xác nhận) | Để trống nếu chưa có nhật ký; **không ghi 0 thay cho "chưa có"** |
| bao_tri_gan_nhat | Ngày bảo trì gần nhất | DD/MM/YYYY |
| han_bao_tri | Hạn bảo trì tiếp theo | DD/MM/YYYY; bắt buộc với thiết bị điện tử |

## 2. Quy tắc tính

- Tiết khả dụng = tiet_trong_ky − tiet_hong.
- Tỷ lệ khai thác = tiet_da_dung / tiết khả dụng. Ghi kèm phân số (ví dụ 9/60).
- Chưa có nhật ký → "CHƯA CÓ DỮ LIỆU", không tính 0%, không đưa vào mẫu số chung.
- Tiết khả dụng = 0 → "HỎNG CẢ KỲ", không chia.
- tiet_da_dung > tiết khả dụng → "LỖI", hỏi lại người ghi nhật ký.
- Dưới 20% → "RÀ SOÁT NGUYÊN NHÂN" (ngưỡng nội bộ của trường, tự điều chỉnh; không phải quy định).
- Tỷ lệ toàn trường và theo tổ = tổng tiết đã dùng / tổng tiết khả dụng của các thiết bị tính được.

Ví dụ kiểm tra (dữ liệu giả lập 10 thiết bị): 8/10 thiết bị tính được; toàn trường 196/760 = 25,8%; tổ C 23/160 = 14,4%; tổ E chưa có dữ liệu; 4 thiết bị cần rà soát (TB_DEMO_02, 03, 04, 07); 2 thiết bị quá hạn bảo trì (TB_DEMO_04 quá 16 ngày, TB_DEMO_09 quá 62 ngày, tính đến 16/12/2026); TB_DEMO_10 thiếu lịch bảo trì.

## 3. Phiếu đăng ký mượn/sử dụng (biểu mẫu)

| Câu | Kiểu | Bắt buộc |
|---|---|---|
| Mã thiết bị | Danh sách thả xuống | Có |
| Ngày dùng | Ngày | Có |
| Tiết | Danh sách 1–10 | Có |
| Lớp/nhóm | Trả lời ngắn | Có |
| Mục đích trong bài dạy | Trả lời ngắn | Có |
| Đã dùng thực tế (người phụ trách kho xác nhận sau tiết) | Có/Không | Có |

Kiểm tra trùng lịch: cùng mã thiết bị, cùng ngày, cùng tiết xuất hiện hơn 1 lần → "TRÙNG LỊCH". Nhật ký chỉ dùng để quản lý mượn trả và đo theo tổ; không dùng để đánh giá, xếp loại giáo viên.

## 4. Quy trình

| # | Việc | R (người làm) | A (chịu trách nhiệm) | Hạn | Ghi chú |
|---|---|---|---|---|---|
| 1 | Kiểm kê, lập/cập nhật danh mục | Nhân viên thiết bị | PHT phụ trách CSVC | Đầu học kỳ | Đối chiếu sổ tài sản |
| 2 | Lập lịch bảo trì, nhập hạn bảo trì | Nhân viên thiết bị | PHT | Đầu học kỳ | Thiết bị thiếu hạn → bổ sung ngay |
| 3 | Mở biểu mẫu đăng ký, công bố cách mượn | Nhân viên thiết bị | PHT | Tuần 1 | Kho mở theo giờ cố định |
| 4 | Xác nhận "đã dùng" sau mỗi lượt | Nhân viên thiết bị | Nhân viên thiết bị | Trong ngày | |
| 5 | Báo hỏng, ghi tiết hỏng, theo dõi sửa | Tổ quản lý | PHT | Khi phát hiện | Ghi ngày báo, ngày sửa xong |
| 6 | Tính tỷ lệ khai thác, lọc thiết bị cần rà soát | PHT | PHT | Cuối mỗi tháng | AI chỉ viết nháp nhận xét |
| 7 | Họp tổ tìm nguyên nhân (biết dùng? dễ mượn? có học liệu?) | Tổ trưởng | Tổ trưởng | 1 tuần sau bước 6 | Không quy lỗi cá nhân |
| 8 | Đề xuất xử lý (bồi dưỡng, điều chuyển, sửa, thanh lý) | PHT | HT | Theo kỳ họp | Theo quy định hiện hành |
| 9 | Duyệt và lưu hồ sơ điện tử | HT | HT | Sau bước 8 | Ghi tên người duyệt |

## 5. Phiếu rà soát nguyên nhân (một thiết bị)

| Câu hỏi | Trả lời | Bằng chứng |
|---|---|---|
| Giáo viên trong tổ biết thao tác thiết bị chưa? | | |
| Có học liệu/bài dạy dùng thiết bị này không? | | |
| Mượn có dễ không (giờ mở kho, thủ tục)? | | |
| Thiết bị có hoạt động ổn định không? | | |
| Thiết bị có thật sự cần cho chương trình của tổ không? | | |
| Đề xuất | ☐ Bồi dưỡng ☐ Điều chuyển ☐ Sửa ☐ Đề nghị thanh lý ☐ Giữ nguyên | |

## 6. Đo hiệu quả (theo tổ, không xếp hạng cá nhân)

| Kỳ | Tỷ lệ khai thác toàn trường | Số thiết bị chưa có nhật ký | Số thiết bị quá hạn bảo trì | Thời gian TB từ báo hỏng đến sửa xong (ngày) | Số lần trùng lịch |
|---|---|---|---|---|---|
| Baseline (tháng trước khi áp dụng) | | | | | |
| Tháng 1 áp dụng | | | | | |
| Tháng 3 áp dụng | | | | | |

Người duyệt SOP: ____________________ Ngày: ____/____/________
