---
id: smp-tool-t01-workspace-m365--mn
lessonId: tool-t01-workspace-m365
level: MN
title: "Cây thư mục bán trú, y tế và phối hợp gia đình có ma trận quyền – Trường Mầm non Hoa Sen"
productType: Cây thư mục công vụ + ma trận quyền + nhịp báo ăn (P3)
summary: Sản phẩm P3 của một trường mầm non hư cấu hai điểm trường, gồm cây thư mục có nhánh bán trú, y tế, phối hợp gia đình, ma trận quyền 6 vai trò, biểu mẫu báo ăn nối bảng tính, lịch nhắc và 6 ca kiểm thử.
sessionIds: [b3]
portfolioId: P3
aiLevel: 0
school: "Trường Mầm non Hoa Sen, xã Hòa Bình (hư cấu), 2 điểm trường, 11 nhóm lớp, 320 trẻ, 26 giáo viên, 8 nhân viên"
roles: [HT, PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc xử lý dữ liệu cá nhân; Điều 24 – dữ liệu trẻ em"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Thư mục gốc nằm trong Drive dùng chung của trường, không nằm trong tài khoản cá nhân của ai."
  - "Nhánh 04_YTe chỉ có nhân viên y tế, Hiệu trưởng và PHT bán trú trong danh sách quyền."
  - "Thư mục ảnh chỉ chứa ảnh của trẻ có phiếu đồng ý của cha mẹ, có bảng đối chiếu theo mã HS_DEMO."
  - "Biểu mẫu báo ăn chỉ hỏi số lượng, không có ô ghi tên trẻ hay tên bệnh."
  - "Bảng kiểm thử ghi đủ 6 ca, ca nào từng sai có ghi cách đã sửa."
  - "Mọi lịch nhắc là chuỗi lặp, đã xóa các ngày nghỉ Tết."
commonMistakes:
  - "Để thư mục ảnh hoạt động ở chế độ 'bất kỳ ai có đường liên kết' rồi dán vào nhóm tin nhắn phụ huynh."
  - "Đặt danh sách trẻ dị ứng trong thư mục nhóm lớp cho giáo viên 'dễ xem', khiến mọi giáo viên đều đọc được."
  - "Tạo biểu mẫu báo ăn bằng tài khoản cá nhân của giáo viên, đến khi người đó nghỉ thì mất bảng dữ liệu."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên nút theo hiểu biết chung, chưa kiểm trên tài khoản thật.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Hoa Sen (hư cấu) có điểm chính và điểm lẻ Thôn Đông, 11 nhóm lớp, 320 trẻ. Trường được cấp tài khoản Google Workspace công vụ. Sau học kỳ I, thực đơn nằm trong máy của kế toán, sổ báo ăn ghi tay rồi chụp ảnh gửi nhóm tin nhắn, danh sách trẻ dị ứng nằm trong Drive cá nhân của một giáo viên, ảnh hoạt động của trẻ được chia sẻ bằng liên kết mở. Hiệu trưởng giao PHT phụ trách bán trú (PHT B) dựng lại kho tệp theo bài T01 trong hai tuần, xong trước 15/01/2027. Trẻ không dùng máy tính hay điện thoại; mọi thao tác dưới đây do người lớn làm. Tên người, mã trẻ, số liệu đều là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P3 – KHO TỆP CÔNG VỤ BÁN TRÚ, Y TẾ VÀ PHỐI HỢP GIA ĐÌNH**
Trường Mầm non Hoa Sen (hư cấu) · Người lập: PHT B (bán trú) · Người duyệt: Hiệu trưởng · Ngày lập: 08/01/2027 · Trạng thái: chờ duyệt

Tên nút ghi theo hiểu biết chung, chưa chụp trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng.

**Phần A. Cây thư mục (Drive dùng chung "00_MNHoaSen_2026-2027")**

```
00_MNHoaSen_2026-2027/
├─ 01_BanGiamHieu/            KeHoachNam, BienBanHop
├─ 02_BaoCaoTuan/             BieuMau, DuLieu, PhatHanh
├─ 03_BanTru/
│   ├─ ThucDon/               thực đơn tuần đã HT duyệt
│   ├─ BaoAn_DuLieu/          bảng nối với biểu mẫu báo ăn
│   └─ KiemThuc/              sổ kiểm thực, hóa đơn thực phẩm (bản scan)
├─ 04_YTe/                    danh sách trẻ cần lưu ý theo mã HS_DEMO
├─ 05_NhomLop/
│   ├─ DC_NhaTre-A  DC_MGBe-A  DC_MGBe-B  DC_MGNho-A
│   ├─ DC_MGNho-B   DC_MGLon-A DC_MGLon-B
│   └─ DL_NhaTre    DL_MGBe    DL_MGNho   DL_MGLon
├─ 06_PhoiHopGiaDinh/
│   ├─ ThongBaoChung/         bản đã HT duyệt trước khi gửi
│   ├─ PhieuDongY/            bảng mã trẻ đã có phiếu đồng ý ảnh
│   └─ AnhHoatDong_DaDongY/   chỉ ảnh của trẻ có phiếu đồng ý
├─ 07_VanThu/
└─ 08_ChiaSeToanTruong/       quy chế, lịch công tác, mẫu biểu
```

DC = điểm chính, DL = điểm lẻ Thôn Đông. Mỗi thư mục nhóm lớp có hai thư mục con: `KeHoachGiaoDuc` và `DoDungTuLam`.

**Quy tắc đặt tên tệp:** `NămThángNgày_Loại_NộiDung_ĐiểmTrường_vSố`, ví dụ `2027-01-11_ThucDon_Tuan19_DC_v2`. Không ghi tên trẻ trong tên tệp; khi bắt buộc chỉ dùng mã `HS_DEMO_xx`. Ảnh đặt `2027-01-15_AnhHD_DC_MGLon-A_01`. Chỉ dùng chữ không dấu, số, gạch dưới, gạch nối.

**Phần B. Ma trận quyền (chia sẻ theo nhóm tài khoản, không theo từng người)**

| Thư mục | HT | PHT B (bán trú) | PHT C (chuyên môn) | GV nhóm lớp | NV y tế | Kế toán – văn thư | Truy cập chung |
|---|---|---|---|---|---|---|---|
| 01_BanGiamHieu | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | — | — | — | Bị hạn chế |
| 02_BaoCaoTuan/DuLieu | Xem | Chỉnh sửa | Xem | — (gửi qua biểu mẫu) | — | — | Bị hạn chế |
| 03_BanTru/ThucDon | Chỉnh sửa | Chỉnh sửa | Xem | Xem | Xem | Chỉnh sửa | Bị hạn chế |
| 03_BanTru/BaoAn_DuLieu | Xem | Chỉnh sửa | — | — (gửi qua biểu mẫu) | Xem | Xem | Bị hạn chế |
| 04_YTe | Xem | Xem | — | — | Chỉnh sửa | — | Bị hạn chế |
| 05_NhomLop/[nhóm của mình] | Xem | Xem | Chỉnh sửa | Chỉnh sửa (đúng nhóm) | — | — | Bị hạn chế |
| 06_PhoiHopGiaDinh/AnhHoatDong_DaDongY | Xem | Chỉnh sửa | Xem | Thêm ảnh (Chỉnh sửa, đúng nhóm) | — | — | Bị hạn chế |
| 07_VanThu | Xem | Xem | Xem | — | — | Chỉnh sửa | Bị hạn chế |
| 08_ChiaSeToanTruong | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | Xem | Xem | Xem | Trong tổ chức, xem |

Ở mọi thư mục đã tắt "Người chỉnh sửa có thể thay đổi quyền và chia sẻ". Cô nuôi (cấp dưỡng) chưa có tài khoản: nhận bản in thực đơn tuần dán ở bếp, không cần vào Drive. Phụ huynh không được thêm vào bất kỳ thư mục nào; thông báo gửi qua kênh đã duyệt từ bản trong `ThongBaoChung`.

Giáo viên nhóm lớp không có quyền ở `04_YTe` nhưng vẫn cần biết trẻ nào phải lưu ý khi ăn. Cách làm: NV y tế gửi cho từng nhóm một phiếu in "Trẻ cần lưu ý khi ăn" chỉ ghi mã trẻ và món cần tránh, cất trong tủ lớp; không lưu thành tệp trong thư mục nhóm lớp.

**Phần C. Biểu mẫu, bảng tính và lịch nhắc**

| Thành phần | Thiết lập | Người giữ | Người dự phòng |
|---|---|---|---|
| Biểu mẫu "Báo ăn hằng ngày" | Câu hỏi: Ngày; Nhóm lớp (thả xuống 11 nhóm); Số trẻ có mặt; Số suất ăn riêng (chỉ ghi số); Ghi chú cho bếp (không ghi tên trẻ, không ghi bệnh). Chỉ người trong tổ chức trả lời | PHT B | Kế toán |
| Bảng `BaoAn_DuLieu` | Nối từ thẻ Câu trả lời của biểu mẫu; trang `TongHop` tính tổng suất theo ngày và điểm trường; trang `TongHop` đã khóa, chỉ PHT B sửa | PHT B | Kế toán |
| Lịch "Báo ăn trước 8:30" | Chuỗi lặp thứ Hai–thứ Sáu, 8:00–8:10, nhắc trước 15 phút, khách là nhóm GV nhóm lớp; liên kết biểu mẫu ở phần mô tả | PHT B | PHT C |
| Lịch "Duyệt thực đơn tuần" | Thứ Năm hằng tuần 14:00, khách: HT, PHT B, NV y tế, kế toán | PHT B | HT |
| Lịch "Báo cáo tuần bán trú" | Thứ Sáu hằng tuần 15:00, tệp phát hành lưu ở `02_BaoCaoTuan/PhatHanh` | PHT B | PHT C |

Các lần nhắc rơi vào kỳ nghỉ Tết (từ 08/02 đến 14/02/2027, ngày giả lập) đã xóa riêng, chuỗi còn lại giữ nguyên. Điểm lẻ Thôn Đông mạng yếu: giáo viên được phép báo ăn bằng phiếu giấy cho nhân viên điểm lẻ, người này nhập biểu mẫu một lần trước 9:00.

**Phần D. Kết quả kiểm thử (tài khoản thử, ngày 07/01/2027)**

| Ca | Đầu vào | Kết quả mong đợi | Kết quả lần 1 | Sau khi sửa |
|---|---|---|---|---|
| 1 | Tài khoản GV nhóm DC_MGBe-A mở `04_YTe` | Không mở được, hiện nút xin quyền | Mở được (thư mục từng nằm trong `05_NhomLop`, kế thừa quyền GV) | Chuyển `04_YTe` ra ngoài, gỡ kế thừa; mở lại bị chặn – Đạt |
| 2 | Tài khoản ngoài tổ chức mở biểu mẫu báo ăn | Bị yêu cầu đăng nhập tài khoản trường | Đạt | — |
| 3 | GV nhóm DL_MGLon mở `05_NhomLop/DC_MGLon-A` | Không mở được | Đạt | — |
| 4 | Kế toán sửa ô tổng suất trên trang `TongHop` | Bị chặn | Đạt | — |
| 5 | Mở liên kết thư mục ảnh bằng tài khoản ngoài | Không mở được | Đạt | — |
| 6 | Kiểm tra chủ sở hữu bảng `BaoAn_DuLieu` | Drive dùng chung của trường | Chủ sở hữu là tài khoản cũ của một giáo viên | Tạo lại biểu mẫu trong thư mục chung, nối bảng mới – Đạt |

**Phần E. Bàn giao**

Khi đổi nhân sự, PHT B chỉ sửa thành viên nhóm tài khoản, không sửa quyền từng thư mục. Cuối mỗi học kỳ, PHT B và NV y tế rà `04_YTe` và `AnhHoatDong_DaDongY`: xóa ảnh của trẻ đã rút phiếu đồng ý, ghi ngày rà vào `PhieuDongY`.

## 3. Vì sao mẫu này đạt

Đối chiếu rubric bài T01. Tiêu chí "Cây thư mục và tên tệp" đạt mức 3: cây ba cấp, quy tắc tên thống nhất có mã điểm trường, chủ sở hữu là Drive dùng chung, có người phụ trách nhánh và lịch rà cuối học kỳ. Tiêu chí "Phân quyền" đạt mức 3: quyền theo vai trò, tối thiểu cần thiết, đã kiểm thử bằng tài khoản thử và tắt chia sẻ lại; ca 1 cho thấy lỗi kế thừa được phát hiện và sửa. Tiêu chí "Lịch, biểu mẫu, bảng tính" đạt mức 2: lịch lặp, biểu mẫu nối bảng, vùng tổng hợp khóa, có người dự phòng. Điểm riêng của mầm non: dữ liệu sức khỏe và ảnh trẻ nằm ở nhánh tách riêng, biểu mẫu chỉ thu số lượng. Để vượt yêu cầu ở tiêu chí thứ ba, trường cần đo trước–sau, ví dụ số lần bếp nấu thừa hoặc thiếu suất trong tháng.

## 4. Điều chỉnh cho trường của bạn

Trường chỉ có một điểm trường thì bỏ mã DC/DL trong tên tệp. Trường dùng Microsoft 365 thì dựng cây trong nhóm Teams "Điều hành", biểu mẫu dùng Microsoft Forms và mở bảng trong Excel; tên quyền là "Có thể xem"/"Có thể chỉnh sửa". Nếu trường chưa có tài khoản cho nhân viên y tế, tạm để PHT B giữ nhánh `04_YTe` và ghi rõ trong SOP. Nơi chưa có mạng ổn định, giữ sổ báo ăn giấy cùng cột với biểu mẫu, nhập một lần trong ngày. Không bao giờ đưa ảnh trẻ vào thư mục chia sẻ toàn trường.
