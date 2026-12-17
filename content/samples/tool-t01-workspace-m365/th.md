---
id: smp-tool-t01-workspace-m365--th
lessonId: tool-t01-workspace-m365
level: TH
title: "Kho tệp theo khối lớp cho giáo viên chủ nhiệm dạy nhiều môn – Trường Tiểu học Minh Họa"
productType: Cây thư mục Teams/SharePoint + ma trận quyền + lịch mốc nhận xét (P3)
summary: Sản phẩm P3 của một trường tiểu học hư cấu 20 lớp dùng Microsoft 365, gồm cây thư mục theo khối có mã môn, ma trận quyền cho GVCN và GV bộ môn, quy tắc tách kho tệp với học bạ số, lịch mốc nhận xét và 6 ca kiểm thử.
sessionIds: [b3]
portfolioId: P3
aiLevel: 1
school: "Trường Tiểu học Minh Họa, xã Tân Lập (hư cấu), 20 lớp, 640 học sinh, 31 giáo viên"
roles: [HT, PHT, TTCM]
legalRefs:
  - id: tt15-2026
    article: "Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu"
  - id: tt70-2026
    article: "Điều 17 – bảo mật; Điều 22 khoản 6 – quy chế nội bộ phân quyền"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Kho tệp không chứa bảng nhận xét từng học sinh; có câu ghi rõ nhận xét nhập trên phần mềm học bạ số."
  - "Mỗi khối có thư mục KiemTraDinhKy chỉ tổ trưởng khối và PHT chỉnh sửa được."
  - "GV bộ môn có quyền xem kế hoạch của mọi khối mình dạy nhưng không sửa được."
  - "Tên tệp kế hoạch bài dạy có mã môn và mã lớp, không có họ tên giáo viên."
  - "Đoạn AI gợi ý được ghi nhãn đầu ra minh họa và nêu rõ người lập đã sửa gì."
  - "Bảng kiểm thử có kết quả từng ca, ghi ngày kiểm và tài khoản thử dùng vai trò nào."
commonMistakes:
  - "Lưu bảng nhận xét học sinh trong thư mục khối để 'tiện chép', khiến GV khối khác và GV bộ môn đọc được."
  - "Cho mọi GV quyền chỉnh sửa cả kho vì 'trường nhỏ, ai cũng quen nhau'."
  - "Tạo mỗi môn một thư mục riêng ở cấp gốc, GVCN dạy 8 môn phải mở 8 nơi để tìm kế hoạch của lớp mình."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Mức 1 (hỏi – đáp gợi ý) chỉ dùng cho phần gợi ý quy tắc đặt tên; người lập đã sửa lại như ghi trong mục 2.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Minh Họa (hư cấu) có 20 lớp, mỗi khối 4 lớp, 640 học sinh. Giáo viên chủ nhiệm dạy phần lớn các môn của lớp mình; 11 giáo viên bộ môn dạy Tiếng Anh, Tin học, Âm nhạc, Mĩ thuật, Giáo dục thể chất ở nhiều khối. Trường dùng Microsoft 365 công vụ và một phần mềm học bạ số. Học kỳ I, kế hoạch bài dạy được gửi qua thư điện tử, GV bộ môn không biết lịch kiểm tra của khối, có lớp lưu bảng nhận xét học sinh trong thư mục chung. Phó hiệu trưởng được giao dựng kho tệp theo bài T01, trình Hiệu trưởng trước 18/01/2027. Mọi tên, mã, số liệu là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P3 – KHO TỆP THEO KHỐI LỚP VÀ MA TRẬN QUYỀN**
Trường Tiểu học Minh Họa (hư cấu) · Người lập: PHT A · Người duyệt: Hiệu trưởng · Ngày lập: 11/01/2027 · Trạng thái: chờ duyệt

Thao tác trên nhóm Teams "THMH – Điều hành", thẻ Tệp (thư viện SharePoint của nhóm). Tên nút theo hiểu biết chung, chưa kiểm trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng.

**Phần A. Cây thư mục**

```
00_THMinhHoa_2026-2027/
├─ 01_BanGiamHieu/
├─ 02_BaoCaoTuan/                BieuMau, DuLieu, PhatHanh
├─ 03_Khoi1/ 04_Khoi2/ 05_Khoi3/ 06_Khoi4/ 07_Khoi5/
│   ├─ KeHoachDayHoc/            theo lớp: 1A, 1B, 1C, 1D
│   ├─ HocLieu/                  phiếu học tập, tranh, bài hát đã dùng
│   ├─ KiemTraDinhKy/            đề và đáp án chưa dùng (quyền hẹp)
│   └─ BienBanSinhHoatKhoi/
├─ 08_GVBoMon/                   TA, TIN, AN, MT, GDTC
├─ 09_HocLieuThoiQuenSoAnToan/   bài giảng sinh hoạt lớp về an toàn trên mạng
├─ 10_VanThu/
└─ 11_ChiaSeToanTruong/          quy chế, lịch công tác, mẫu biểu
```

Kho tệp **không** chứa học bạ, bảng nhận xét hay bảng mức đạt của từng học sinh. Nhận xét được nhập trên phần mềm học bạ số theo phân quyền của phần mềm và quy chế nội bộ của trường (Điều 22 khoản 6 TT 70/2026); bảo mật theo Điều 17. Đánh giá học sinh tiểu học theo TT 27/2020 đã được sửa đổi bởi TT 89/2026; kho tệp này không hướng dẫn nội dung đánh giá.

**Phần B. Quy tắc đặt tên**

Gợi ý ban đầu của trợ lý AI khi PHT A hỏi "đặt tên tệp kế hoạch bài dạy cho GVCN dạy nhiều môn thế nào" (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "Tuan_Lop_Mon_HoTenGiaoVien_PhienBan, ví dụ Tuan20_3A_TiengViet_NguyenVanA_v1."

Bản đã sửa và áp dụng: `NămThángNgày_Lop_MaMon_NoiDung_vSố`, ví dụ `2027-01-18_3B_TV_Tuan20_v1`. Người lập đã bỏ họ tên giáo viên (thông tin cá nhân, đổi người thì tên tệp sai), đưa ngày lên đầu để sắp xếp đúng thứ tự, dùng mã môn ngắn.

| Mã môn | Môn | Mã môn | Môn |
|---|---|---|---|
| TV | Tiếng Việt | TA | Tiếng Anh |
| TOAN | Toán | TIN | Tin học và Công nghệ |
| DD | Đạo đức | AN | Âm nhạc |
| TNXH | Tự nhiên và Xã hội | MT | Mĩ thuật |
| KH | Khoa học | GDTC | Giáo dục thể chất |
| LSDL | Lịch sử và Địa lí | HDTN | Hoạt động trải nghiệm |

**Phần C. Ma trận quyền (chia sẻ theo nhóm tài khoản)**

| Thư mục | HT | PHT A | Tổ trưởng khối | GVCN trong khối | GV bộ môn | Văn thư – thư viện |
|---|---|---|---|---|---|---|
| 01_BanGiamHieu | Chỉnh sửa | Chỉnh sửa | — | — | — | — |
| 02_BaoCaoTuan/DuLieu | Xem | Chỉnh sửa | — (gửi qua biểu mẫu) | — | — | — |
| 0x_KhoiN/KeHoachDayHoc | Xem | Xem | Chỉnh sửa | Chỉnh sửa | Xem (khối mình dạy) | — |
| 0x_KhoiN/HocLieu | Xem | Xem | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | Xem |
| 0x_KhoiN/KiemTraDinhKy | Xem | Chỉnh sửa | Chỉnh sửa | Xem sau ngày kiểm tra | — | — |
| 08_GVBoMon | Xem | Xem | Xem | Xem | Chỉnh sửa | — |
| 09_HocLieuThoiQuenSoAnToan | Xem | Chỉnh sửa | Xem | Xem | Chỉnh sửa (GV Tin) | Xem |
| 10_VanThu | Xem | Xem | — | — | — | Chỉnh sửa |
| 11_ChiaSeToanTruong | Chỉnh sửa | Chỉnh sửa | Xem | Xem | Xem | Xem |

Cài đặt liên kết mặc định của nhóm: "Những người cụ thể"; riêng `11_ChiaSeToanTruong` là "Những người trong tổ chức có liên kết", chỉ xem. Không có thư mục nào dùng liên kết "Bất kỳ ai". Thư mục `KiemTraDinhKy` đã ngắt kế thừa quyền từ thư mục khối.

**Phần D. Biểu mẫu, bảng tính, lịch mốc**

| Thành phần | Thiết lập | Người giữ – dự phòng |
|---|---|---|
| Microsoft Forms "Báo cáo tuần tổ khối" | Tuần; Khối (thả xuống 1–5); Việc đã làm; Việc chưa xong; Đề nghị hỗ trợ. Chỉ người trong tổ chức trả lời. Câu trả lời mở trong Excel lưu ở `02_BaoCaoTuan/DuLieu` | PHT A – tổ trưởng khối 5 |
| Trang `TongHop` | Bảo vệ trang tính, chỉ PHT A sửa; HT xem | PHT A – HT |
| Lịch Outlook "Nộp báo cáo tuần" | Thứ Sáu hằng tuần 15:00, nhắc trước 60 phút, mời nhóm tổ trưởng khối | PHT A |
| Lịch "Rà nhận xét giữa kỳ II" | Mốc nội bộ 22/03/2027, mời GVCN và GV bộ môn; nội dung: kiểm tra đủ nhận xét trên phần mềm học bạ số, không gửi tệp nhận xét qua thư | PHT A – HT |
| Lịch "Nộp đề kiểm tra định kỳ cuối kỳ II" | Mốc nội bộ 26/04/2027, mời tổ trưởng khối | PHT A |

**Phần E. Kết quả kiểm thử (tài khoản thử, ngày 14/01/2027)**

| Ca | Tài khoản thử (vai trò) | Thao tác | Kết quả |
|---|---|---|---|
| 1 | GVCN lớp 3A | Mở `06_Khoi4/KiemTraDinhKy` | Không mở được – Đạt |
| 2 | GV Tiếng Anh dạy khối 3–5 | Sửa một tệp trong `05_Khoi3/KeHoachDayHoc` | Chỉ xem, không có nút chỉnh sửa – Đạt |
| 3 | Tài khoản ngoài tổ chức | Mở liên kết `09_HocLieuThoiQuenSoAnToan` | Bị yêu cầu đăng nhập – Đạt |
| 4 | Tổ trưởng khối 2 | Sửa ô tổng trong trang `TongHop` | Bị chặn – Đạt |
| 5 | GVCN lớp 1C | Tìm kế hoạch tuần 20 của lớp mình | Thấy đủ 8 tệp trong một thư mục `KeHoachDayHoc/1C` – Đạt |
| 6 | PHT A | Kiểm tra chủ sở hữu bảng Excel câu trả lời | Lần 1 là OneDrive cá nhân của PHT A – Không đạt; đã tạo lại biểu mẫu nhóm trong Teams – Đạt |

## 3. Vì sao mẫu này đạt

Theo rubric bài T01, tiêu chí "Cây thư mục và tên tệp" đạt mức 2: cây ba cấp đặt theo khối – lớp phù hợp với GVCN dạy nhiều môn, quy tắc tên có mã môn, chủ sở hữu là nhóm Teams. Tiêu chí "Phân quyền" đạt mức 3: quyền theo vai trò, thư mục đề kiểm tra ngắt kế thừa, đã kiểm thử bằng tài khoản thử, ca 6 phát hiện và sửa lỗi chủ sở hữu. Tiêu chí "Lịch, biểu mẫu, bảng tính" đạt mức 2 và có người dự phòng. Mẫu tách rõ kho tệp làm việc với phần mềm học bạ số, không đưa nhận xét học sinh vào thư mục chung. Đoạn AI có nhãn và có dấu vết sửa. Để vượt yêu cầu ở tiêu chí thứ nhất, cần thêm lịch rà quyền cuối học kỳ có người chịu trách nhiệm từng khối.

## 4. Điều chỉnh cho trường của bạn

Trường dùng Google Workspace thì đổi nhóm Teams thành Drive dùng chung, thêm quyền "Người nhận xét" cho GV bộ môn ở thư mục kế hoạch nếu muốn họ góp ý. Trường nhiều điểm trường thì thêm mã điểm trường vào tên lớp (ví dụ `3A-DL`). Trường nhỏ, mỗi khối một lớp, có thể gộp `KeHoachDayHoc` theo lớp ngay dưới thư mục khối. Nếu phần mềm học bạ số của trường có phân quyền khác, viết lại cột "GVCN" theo quy chế nội bộ đã ban hành, không theo mẫu này.
