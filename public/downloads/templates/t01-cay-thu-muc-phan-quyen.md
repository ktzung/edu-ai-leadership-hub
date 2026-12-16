# Cây thư mục công vụ và ma trận phân quyền (mẫu điền)

Dùng cho bài T01 – Google Workspace / Microsoft 365. Ví dụ là dữ liệu giả lập (Trường Minh Họa, tổ A–E). Không ghi tên người, email, số điện thoại vào mẫu này; dùng tên nhóm/vai trò.

Trường: ______________________ · Năm học: ________ · Người lập: (vai trò) ____________ · Ngày: ________
Bộ công cụ: [ ] Google Workspace  [ ] Microsoft 365 · Kho chung: [ ] Drive dùng chung  [ ] Nhóm Teams/SharePoint  [ ] Khác: ______

## 1. Cây thư mục

```
00_<Truong>_<NamHoc>/
  01_BanGiamHieu/
  02_BaoCaoTuan/
    BieuMau/
    DuLieu/
    PhatHanh/
  03_To_A/   04_To_B/   05_To_C/   06_To_D/   07_To_E/
  08_VanThu/
  09_ChiaSeToanTruong/
```

Quy tắc tên tệp: `NămThángNgày_Loại_NộiDung_vSố` (ví dụ `2027-03-12_BaoCao_T10_v1`). Chỉ dùng chữ, số, gạch dưới, gạch nối.

Chủ sở hữu thư mục gốc: ______________________ (phải là kho chung hoặc tài khoản công vụ)

## 2. Ma trận quyền

Ghi: CS = chỉnh sửa, NX = nhận xét, X = xem, để trống = không có quyền.

| Thư mục | BGH | PHT | Tổ trưởng | GV | Văn thư | Truy cập chung |
|---|---|---|---|---|---|---|
| 01_BanGiamHieu | | | | | | |
| 02_BaoCaoTuan/BieuMau | | | | | | |
| 02_BaoCaoTuan/DuLieu | | | | | | |
| 02_BaoCaoTuan/PhatHanh | | | | | | |
| 03_To_A … 07_To_E | | | | | | |
| 08_VanThu | | | | | | |
| 09_ChiaSeToanTruong | | | | | | |

Đã tắt "người chỉnh sửa có thể chia sẻ lại": [ ] Có  [ ] Không áp dụng

## 3. Checklist thiết lập

- [ ] Thư mục gốc thuộc kho chung/tài khoản công vụ
- [ ] Không thư mục nào để "bất kỳ ai có đường liên kết"
- [ ] Chia sẻ theo nhóm (nhóm do quản trị viên tạo), không theo người lẻ
- [ ] Lịch nhắc lặp hằng tuần, có liên kết biểu mẫu trong mô tả, đã xóa lần rơi vào ngày nghỉ
- [ ] Biểu mẫu giới hạn người dùng trong tổ chức, lưu trong `BieuMau`
- [ ] Bảng phản hồi lưu trong `DuLieu`; trang tổng hợp đã khóa, chỉ PHT sửa
- [ ] Người dự phòng khi PHT vắng: ______________________
- [ ] Ngày rà quyền tiếp theo: ________

## 4. Ca kiểm thử quyền (chạy bằng tài khoản thử, cửa sổ ẩn danh)

| Ca | Đầu vào | Kết quả mong đợi | Kết quả thực tế | Đạt? |
|---|---|---|---|---|
| 1 | GV tổ B mở 03_To_A | Không mở được, có nút xin quyền | | |
| 2 | Tài khoản ngoài tổ chức mở biểu mẫu | Yêu cầu đăng nhập tài khoản trường | | |
| 3 | Tổ trưởng sửa ô trang TongHop | Bị chặn/cảnh báo | | |
| 4 | Tổ trưởng mở PhatHanh | Xem được, không sửa | | |
| 5 | Lịch tuần nghỉ lễ | Không nhắc tuần đó | | |
| 6 | Chủ sở hữu bảng tính | Kho/tài khoản của trường | | |

## 5. Phương án ngoại tuyến

Khi mất mạng: in mẫu này làm sổ quyền; tổ trưởng nộp phiếu giấy cùng cột với biểu mẫu; PHT nhập một lần khi có mạng và ghi vào bảng đo thời gian.

Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026). Tên nút có thể khác theo phiên bản; tìm nút có cùng chức năng.
