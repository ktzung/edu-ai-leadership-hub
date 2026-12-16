# Checklist "Dữ liệu sạch" và nhật ký thay đổi (mẫu in)

Dùng cho bài T02 – Excel / Google Sheets và Lab L05, L09. Ví dụ là dữ liệu giả lập (HS_DEMO). Không chép dữ liệu thật của học sinh vào mẫu in này.

Tệp: ______________________ · Người xử lý (vai trò): ____________ · Ngày: ________
Công cụ: [ ] Google Trang tính  [ ] Excel  · Dấu phân cách công thức: [ ] `;` (ngôn ngữ Việt Nam)  [ ] `,` (Hoa Kỳ)

## 1. Trước khi sửa

- [ ] Đã giữ trang/tệp gốc nguyên vẹn (đặt tên `Goc`, không sửa)
- [ ] Làm trên bản sao `LamSach`
- [ ] Đã ghi số dòng ban đầu: ______

## 2. Kiểm tra từng loại lỗi

| Loại lỗi | Công thức gợi ý (dạng `;`) | Xử lý | Số dòng |
|---|---|---|---|
| Khoảng trắng thừa | `=TRIM(A2)` | Tự sửa được, ghi log | |
| Chữ hoa/thường lớp | `=UPPER(TRIM(B2))` | Tự sửa được, ghi log | |
| Trùng mã | `=COUNTIF(G$2:G2;G2)>1` | Đánh dấu, xác minh rồi mới xóa | |
| Thiếu ô bắt buộc | `=B2=""` | Ngoại lệ, hỏi người nhập; không đoán | |
| Ngoài phạm vi | `=E2>F2` | Ngoại lệ; không tự sửa thành số khác | |
| Ô trống số liệu | `=E2=""` | Để trống, không thay bằng 0 | |

Dạng `,`: thay mọi `;` bằng `,`.

## 3. Sau khi sửa

- [ ] Số dòng hợp lệ + ngoại lệ + dòng trùng đã loại = số dòng ban đầu
- [ ] Bảng tổng hợp ghi mẫu số (ví dụ 66/80) và số dòng tính
- [ ] Nhóm có ít dòng hợp lệ được ghi chú "mẫu nhỏ, chưa kết luận"
- [ ] Xuất CSV UTF-8, mở lại kiểm tra chữ tiếng Việt có dấu
- [ ] Tệp lưu trong thư mục có phân quyền, không chia sẻ công khai

## 4. Nhật ký thay đổi

| # | Dòng | Cột | Trước | Sau | Lý do | Người xử lý | Thời điểm |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |

## 5. Danh sách ngoại lệ chờ xác minh

| Dòng | Mã | Vấn đề | Hỏi ai | Hạn | Kết quả |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |

Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026).
