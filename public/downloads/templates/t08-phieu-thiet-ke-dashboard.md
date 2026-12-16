# Phiếu thiết kế dashboard có mẫu số (mẫu điền)

Dùng cho bài T08 – Looker Studio / công cụ web. Điền trước khi dựng, in A4 để duyệt trong tổ. Ví dụ là dữ liệu giả lập (Trường Minh Họa, tệp `t08-nop-bai-truc-tuyen-demo.csv`).

Tên dashboard: ______________________ · Người dựng (vai trò): ____________ · Người duyệt (vai trò): ____________ · Ngày: __/__/____

## 1. Câu hỏi quản trị dashboard phải trả lời

| # | Câu hỏi | Ai đọc | Quyết định sẽ đưa ra |
|---|---|---|---|
| 1 | Ví dụ: Tuần này lớp-môn nào có tỷ lệ lượt nộp dưới 80%? | PHT, TTCM | Rà soát cách giao bài, không xếp loại GV |
| 2 | | | |

## 2. Định nghĩa chỉ số (metric)

| Chỉ số | Công thức | Mẫu số | Loại trừ | Ghi trên dashboard |
|---|---|---|---|---|
| Tỷ lệ lượt nộp | SUM(so_luot_da_nop) / SUM(so_luot_duoc_giao) | Tổng lượt được giao của lớp-môn **đã báo cáo** | Dòng `chua_bao_cao` | "Tính trên x/y lớp-môn đã báo cáo" |
| Số lớp-môn chưa báo cáo | Đếm dòng `trang_thai = chua_bao_cao` | — | — | Liệt kê tên lớp-môn |
| | | | | |

Không dùng: trung bình cột `ty_le_nop_tinh_san` (lớp 20 lượt và lớp 40 lượt bị tính nặng như nhau); không thay ô trống bằng 0.

## 3. Bộ lọc (filter) và giá trị mặc định

| Điều khiển | Trường | Mặc định | Ghi chú |
|---|---|---|---|
| Danh sách thả xuống | tuan | T15 | |
| Danh sách thả xuống | khoi | Tất cả | |
| Danh sách thả xuống | mon | Tất cả | |

## 4. Quyền chia sẻ

- [ ] Bảng tính nguồn: chỉ người dựng và PHT có quyền chỉnh sửa
- [ ] Thông tin đăng nhập nguồn dữ liệu: đã chọn ____________ (chủ sở hữu / người xem) và hiểu hệ quả
- [ ] Báo cáo: chia sẻ trong tổ chức, quyền **Xem**; không bật "bất kỳ ai có đường liên kết", không công khai trên web
- [ ] Không có tên học sinh, mã định danh, số điện thoại trong nguồn dữ liệu dashboard
- [ ] Có dòng chú thích "dữ liệu giả lập" (khi tập huấn) hoặc nguồn và ngày cập nhật (khi dùng thật)

## 5. Ca kiểm thử (điền kết quả đọc được trên dashboard)

| Ca | Bộ lọc | Kết quả đúng | Dashboard hiện | Đạt? |
|---|---|---|---|---|
| 1 | T15, tất cả | 180/222 = 81,1%; 1 lớp-môn chưa báo cáo (7B Ngữ văn) | | |
| 2 | T15, Toán | 100/126 = 79,4% (không phải 81,3%) | | |
| 3 | T15, Ngữ văn | 80/96 = 83,3% (không phải 63,5%) | | |
| 4 | T15, khối 6, Toán | 49/60 = 81,7% | | |
| 5 | T14, Toán | 97/126 = 77,0% | | |
| 6 | T14, Ngữ văn | 103/126 = 81,7% | | |
| 7 | Mở bằng tài khoản ngoài tổ chức | Không xem được | | |

## 6. Duyệt

Người duyệt ghi: đã kiểm 7 ca □ · đã kiểm quyền □ · đồng ý chia sẻ cho: ____________ · Ngày: __/__/____
