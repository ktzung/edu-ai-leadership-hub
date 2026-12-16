# Phiếu luân chuyển dự thảo và quy tắc phiên bản

Trường ______________________ · Phiên bản mẫu: 1.0 · Người ban hành: ____________

Mẫu dùng cho văn bản nội bộ cần góp ý trước khi ký. Thể thức, số ký hiệu, đăng ký, lưu văn bản đi làm theo văn bản về công tác văn thư (NĐ 30/2020/NĐ-CP) và hướng dẫn hiện hành của cấp quản lý; phiếu này không thay các quy định đó. Ví dụ dùng dữ liệu hư cấu (Trường Minh Họa).

## 1. Thông tin hồ sơ

| Mục | Nội dung |
|---|---|
| Tên văn bản | |
| Mã hồ sơ | ví dụ `2027-KH-03` |
| Loại văn bản | Kế hoạch / Quyết định / Thông báo / Báo cáo / Biên bản |
| Người soạn (R) | |
| Người duyệt nội dung | |
| Người ký (A) | |
| Liên kết **một** tệp dự thảo duy nhất | (thư mục chung, quyền trong tổ chức) |
| Có dữ liệu cá nhân? | Không / Có – ghi loại, giới hạn người xem |

## 2. Bảng luân chuyển

| # | Bước | Người nhận | Ngày nhận | Hạn | Phiên bản đã xem | Ý kiến (Đồng ý / Sửa / Không đồng ý) | Xác nhận |
|---|---|---|---|---|---|---|---|
| 1 | Soạn | | | | v0.1 | | |
| 2 | Góp ý (tổ/bộ phận) | | | 2 ngày làm việc | | | |
| 3 | Gộp ý kiến | | | 1 ngày làm việc | | | |
| 4 | Rà thể thức | Văn thư | | 1 ngày làm việc | | | |
| 5 | Duyệt nội dung | PHT phụ trách | | 1 ngày làm việc | | | |
| 6 | Ký | HT hoặc người được giao thẩm quyền | | | v_.0_TrinhKy | | |
| 7 | Phát hành, đăng ký, lưu | Văn thư | | | v_.0_DaKy | | |

## 3. Quy tắc đặt tên tệp

```
YYYYMMDD_<Loai>_<TenNgan>_v<chinh>.<phu>_<TrangThai>.<duoi>
```

- `YYYYMMDD`: ngày tạo phiên bản. `Loai`: KH, QD, TB, BC, BB. `TenNgan`: không dấu, viết liền, ví dụ `BoiDuongCDS`.
- `TrangThai`: `DuThao`, `TrinhKy`, `DaKy`. Không dùng "final", "moi nhat", "(1)".
- Mỗi lần gộp góp ý: tăng số phụ (v0.1 → v0.2). Trình ký: lên số chính (v1.0). Bị trả lại: sửa thành v1.1, v1.2; trình lại lên v2.0.
- Bản đã ký: tệp do hệ thống ký số xuất ra (thường là PDF), giữ nguyên số phiên bản đã trình, trạng thái `DaKy`.

Ví dụ đúng: `20270105_KH_BoiDuongCDS_v0.3_DuThao.docx`, `20270108_KH_BoiDuongCDS_v1.0_DaKy.pdf`.
Ví dụ sai: `KH boi duong final2.docx`, `20270105_KH_BoiDuongCDS_v0.3_Final.docx`.

## 4. Nhật ký phiên bản

| Phiên bản | Ngày | Người tạo | Dựa trên | Thay đổi chính | Góp ý đã gộp |
|---|---|---|---|---|---|
| v0.1 | | | — | | |
| v0.2 | | | v0.1 | | |
| | | | | | |

Mỗi phiên bản chỉ dựa trên **phiên bản liền trước**. Nếu có hai bản cùng dựa trên một bản cũ (nhánh rẽ), dừng lại và gộp trước khi đi tiếp.

## 5. Cây thư mục lưu

```
VanBan/2027/<MaHoSo>/
  01_DuThao/   (người soạn, người góp ý: bình luận/đề xuất)
  02_TrinhKy/  (văn thư, người duyệt, người ký)
  03_DaKy/     (chỉ xem; văn thư quản lý)
```

Không xóa dự thảo tùy ý; thời hạn lưu theo quy định hiện hành về lưu trữ (cần kiểm tra văn bản).

## 6. Phân biệt chữ ký ảnh và chữ ký số

| Câu hỏi | Chữ ký ảnh (hình chữ ký chèn vào tệp) | Chữ ký số |
|---|---|---|
| Là gì? | Một tấm ảnh | Dữ liệu mã hóa gắn với chứng thư số của người ký |
| Ai tạo được? | Ai có tệp ảnh cũng chèn được | Chỉ người giữ khóa ký (thiết bị hoặc dịch vụ ký từ xa) |
| Biết ai ký? | Không kiểm được | Trình đọc hiển thị thông tin chứng thư |
| Biết tệp bị sửa sau ký? | Không | Có, trình đọc báo chữ ký không còn hợp lệ |
| Dùng cho bản phát hành? | Không | Có, qua hệ thống được cấp phép, theo quy định hiện hành về giao dịch điện tử và chữ ký số (cần kiểm tra văn bản) |

## 7. Checklist trước khi trình ký

- [ ] Chỉ có một tệp dự thảo; không còn bản gửi qua tin nhắn.
- [ ] Tên tệp đúng quy tắc, trạng thái `TrinhKy`.
- [ ] Nhật ký phiên bản liền mạch, không còn nhánh rẽ chưa gộp.
- [ ] Mọi góp ý đã được xử lý (chấp nhận/không chấp nhận có lý do).
- [ ] Văn thư đã rà thể thức.
- [ ] Không có ảnh chữ ký chèn trong tệp.
- [ ] Dữ liệu cá nhân (nếu có) chỉ ở mức cần thiết, đúng người xem.

## 8. Bảng đo

| Văn bản | Số tệp dự thảo gửi qua tin nhắn/email | Số nhánh rẽ | Số ngày từ v0.1 đến DaKy | Số lần trả lại do thể thức |
|---|---|---|---|---|
| Baseline 1 | | | | |
| Baseline 2 | | | | |
| Sau áp dụng 1 | | | | |
| Sau áp dụng 2 | | | | |

Đo theo bộ phận, không xếp hạng người soạn.

Người duyệt quy tắc: ____________________ Ngày: ____/____/________
