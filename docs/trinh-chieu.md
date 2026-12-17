# Trình chiếu bài giảng

Từ trang chủ, chọn **Giảng viên**, mở khóa bằng mật khẩu hiện có và chọn buổi. Nút **PPTX** tải trọn ngày. Ảnh thu nhỏ, ô chọn trang và số ở cuối màn hình tính theo buổi. Số in trên ảnh tính theo ngày.

| Ngày | Nguồn | Buổi sáng | Buổi chiều |
|---|---|---|---|
| 1 | Final (bổ sung 3 slide TT 18/2026 sau trang 10) | Buổi 1 · 1–25 | Buổi 2 · 26–45 |
| 2 | Final | Buổi 3 · 1–19 | Buổi 4 · 20–55 |
| 3 | Final | Buổi 5 · 1–26 | Buổi 6 · 27–59 |
| 4 | PowerPoint đang có trong dự án | Buổi 7 · 1–18 | Buổi 8 · 19–31 |

## Khi đứng lớp

- **F** vào hoặc thoát trình chiếu. Màn hình tự ẩn thanh công cụ. Di chuột hoặc chạm để hiện lại. Trình duyệt không hỗ trợ toàn màn hình vẫn có bố cục chiếu gọn.
- **←**, **→**, **Page Up**, **Page Down**, **Space** chuyển trang. **Home** và **End** về đầu và cuối buổi. Có thể vuốt ngang trên ảnh.
- **G** mở tổng quan. Nhập số trong buổi hoặc từ khóa có dấu hay không dấu, nhấn **Enter** để đến kết quả đầu.
- **R** mở bản chữ. **Z** hoặc nhấp vào ảnh để phóng to khi xem trước. Trên màn hình dọc, bản chữ nằm dưới ảnh. Bảng rộng có thể cuộn ngang.
- **N** mở ghi chú khi xem trước. Ghi chú hiển thị trên chính màn hình của giảng viên. Đóng ghi chú trước khi chia sẻ màn hình. Khi vào trình chiếu web sẽ tự đóng ghi chú.
- **Esc** đóng lớp đang mở. Địa chỉ có đuôi như `#slide-14` giữ đúng trang khi tải lại.

Bản web sử dụng ảnh tĩnh 16∶9 xuất từ PowerPoint. Để chạy hiệu ứng trong từng trang hoặc sửa nội dung, tải tệp PPTX. Cổng giảng viên sử dụng cơ chế khóa tại trình duyệt của dự án. Tệp tĩnh vẫn truy cập được qua URL trực tiếp.

## Cập nhật PowerPoint

1. Thay tệp tương ứng trong `public/slides/ngay-N.pptx`. Giữ nguyên tên tệp. Xác định lại trang đầu của buổi chiều và cập nhật `AFTERNOON` trong `scripts/import/render_slides.py`.
2. Chạy tại thư mục dự án với Python 3.9 trở lên, PyMuPDF, Pillow có WebP và LibreOffice. Đặt biến `SOFFICE` nếu lệnh `soffice` chưa có trong PATH. Các thư viện này chỉ cần khi kết xuất lại slide.
3. Kiểm tra mẫu tiêu đề và bảng của tệp mới, nhất là phần chia buổi. Cập nhật số trang dự kiến trong `tests/unit/decks.test.ts` theo tệp gốc. Nếu bộ mới ngắn hơn, rà các ảnh dư trong thư mục theo ngày trước khi xuất bản.

```sh
python3 scripts/import/render_slides.py
npm test
npm run check
npm run build
```

Ảnh chiếu 2304 × 1296, ảnh thu nhỏ 448 × 252 và bản chữ được lưu trong dự án. Mỗi lần cập nhật cần kiểm tra lại hình, phông chữ tiếng Việt và bảng khi đổi phiên bản LibreOffice. Chương trình đọc ghi chú theo quan hệ của từng slide trong tệp PowerPoint.
