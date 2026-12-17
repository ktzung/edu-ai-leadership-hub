---
id: smp-tool-t01-workspace-m365--thpt
lessonId: tool-t01-workspace-m365
level: THPT
title: "Kho tệp kiểm tra trên máy, hướng nghiệp và dự án học sinh – Trường THPT Minh Họa"
productType: Cây thư mục + ma trận quyền có tài khoản học sinh + biểu mẫu báo sự cố phòng máy (P3)
summary: Sản phẩm P3 của một trường THPT hư cấu 33 lớp, gồm cây thư mục có nhánh kiểm tra trên máy tính, hướng nghiệp, tuyển sinh và dự án học sinh, ma trận quyền 7 vai trò kể cả tài khoản học sinh, biểu mẫu báo sự cố phòng máy nối bảng theo dõi kiểm tra lại và 7 ca kiểm thử.
sessionIds: [b3]
portfolioId: P3
aiLevel: 1
school: "Trường THPT Minh Họa, xã Hòa Bình (hư cấu), 33 lớp, 1.450 học sinh, 78 giáo viên, 3 phòng máy"
roles: [HT, PHT, TTCM]
legalRefs:
  - id: tt89-2026
    article: "Điều 15 – kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc"
  - id: tt15-2026
    article: "Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
  - id: ct37-2026
    article: "gian lận bằng AI, thiết bị công nghệ cao"
reviewChecklist:
  - "Ngân hàng câu hỏi kiểm tra trên máy chỉ tổ Tin học và PHT chuyên môn mở được, tài khoản học sinh bị chặn."
  - "Mỗi nhóm dự án có thư mục riêng; học sinh nhóm này không mở được thư mục nhóm khác."
  - "Không có hồ sơ tư vấn cá nhân hay nguyện vọng của từng học sinh trong nhánh hướng nghiệp."
  - "Biểu mẫu báo sự cố phòng máy nối bảng có cột hạn kiểm tra lại và người phụ trách."
  - "Đoạn AI gợi ý có nhãn đầu ra minh họa và ghi rõ người lập đã sửa điều gì."
  - "Bảng kiểm thử có ít nhất hai ca dùng tài khoản học sinh thử."
commonMistakes:
  - "Lưu ngân hàng câu hỏi trong thư mục tổ Tin học chung, nơi giáo viên thực tập và học sinh trợ giảng phòng máy cũng có quyền."
  - "Cho học sinh quyền chỉnh sửa cả thư mục dự án của khối, một em xóa nhầm bài của nhóm khác."
  - "Thu nguyện vọng ngành nghề của từng học sinh vào một bảng chia sẻ cho mọi GVCN khối 12."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Mức 1 (hỏi – đáp gợi ý) chỉ dùng cho bản nháp quy định thư mục dự án; người lập đã sửa như ghi trong mục 2.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Minh Họa (hư cấu) có 33 lớp, 1.450 học sinh, 78 giáo viên, 3 phòng máy. Trường dùng Google Workspace công vụ; học sinh có tài khoản do trường cấp để làm dự án và kiểm tra trên máy. Học kỳ I bộc lộ ba việc: ngân hàng câu hỏi môn Tin học nằm trong thư mục có cả tài khoản học sinh trợ giảng; khi phòng máy 2 mất điện giữa giờ, không ai ghi lại học sinh nào cần kiểm tra lại; tài liệu hướng nghiệp và bảng nguyện vọng của học sinh lẫn trong cùng một thư mục. PHT chuyên môn được giao dựng kho tệp theo bài T01 trước kỳ kiểm tra giữa kỳ II. Mọi tên, mã, ngày là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P3 – KHO TỆP ĐIỀU HÀNH CHUYÊN MÔN, KIỂM TRA TRÊN MÁY VÀ DỰ ÁN HỌC SINH**
Trường THPT Minh Họa (hư cấu) · Người lập: PHT chuyên môn · Người duyệt: Hiệu trưởng · Ngày lập: 20/01/2027 · Trạng thái: chờ duyệt

Tên nút theo hiểu biết chung, chưa kiểm trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Các tùy chọn chặn chia sẻ ra ngoài với tài khoản học sinh do quản trị viên đặt; kiểm tra với quản trị viên của trường.

**Phần A. Cây thư mục (Drive dùng chung "00_THPTMH_2026-2027")**

```
00_THPTMH_2026-2027/
├─ 01_BanGiamHieu/
├─ 02_BaoCaoTuan/                 BieuMau, DuLieu, PhatHanh
├─ 03_ToChuyenMon/                Toan, NguVan, NgoaiNgu, KHTN, KHXH, TinCongNghe, GDTC-QP
├─ 04_KiemTraTrenMay/
│   ├─ NganHangCauHoi/            quyền hẹp nhất trường
│   ├─ CauHinhPhongMay/           sơ đồ máy, danh sách máy dự phòng
│   ├─ PhuongAnDuPhong/           kịch bản mất điện, mất mạng, lỗi phần mềm
│   └─ SuCo_KiemTraLai/           bảng nối biểu mẫu báo sự cố
├─ 05_HuongNghiep/
│   ├─ TaiLieuChung/              giới thiệu nhóm ngành, lịch ngày hội
│   └─ LichTuVan/                 khung giờ tư vấn, không ghi tên học sinh
├─ 06_TuyenSinh10/                kế hoạch, thông báo đã duyệt
├─ 07_DuAnHocSinh/
│   └─ K11_KHKT_Nhom01 đến Nhom12  mỗi nhóm một thư mục
├─ 08_VanThu/
└─ 09_ChiaSeToanTruong/
```

Tên thư mục nhóm dự án được đánh đủ từ `K11_KHKT_Nhom01` đến `K11_KHKT_Nhom12`. Quy tắc tên tệp: `NămThángNgày_Loại_NộiDung_vSố`; tệp dự án thêm mã nhóm, ví dụ `2027-02-24_BaoCaoTienDo_Nhom07_v3`. Không ghi họ tên học sinh trong tên tệp.

**Phần B. Ma trận quyền**

| Thư mục | HT | PHT chuyên môn | TTCM | GV | GV tổ Tin – Công nghệ | GV tư vấn hướng nghiệp | Tài khoản học sinh |
|---|---|---|---|---|---|---|---|
| 01_BanGiamHieu | Chỉnh sửa | Chỉnh sửa | — | — | — | — | — |
| 03_ToChuyenMon/[tổ mình] | Xem | Xem | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa (tổ Tin) | — | — |
| 04_KiemTraTrenMay/NganHangCauHoi | — | Chỉnh sửa | — | — | Chỉnh sửa (3 GV được phân công) | — | — |
| 04_KiemTraTrenMay/CauHinhPhongMay, PhuongAnDuPhong | Xem | Chỉnh sửa | Xem | Xem | Chỉnh sửa | — | — |
| 04_KiemTraTrenMay/SuCo_KiemTraLai | Xem | Chỉnh sửa | Xem (môn mình) | — (báo qua biểu mẫu) | Chỉnh sửa | — | — |
| 05_HuongNghiep/TaiLieuChung | Xem | Chỉnh sửa | Xem | Xem | Xem | Chỉnh sửa | Xem |
| 05_HuongNghiep/LichTuVan | Xem | Xem | — | Xem | — | Chỉnh sửa | Xem |
| 06_TuyenSinh10 | Chỉnh sửa | Chỉnh sửa | — | — | — | — | — |
| 07_DuAnHocSinh/[nhóm] | — | Xem | Xem | GV hướng dẫn: Chỉnh sửa | — | — | Chỉnh sửa (đúng nhóm mình) |

Truy cập chung của mọi thư mục: **Bị hạn chế**; riêng `TaiLieuChung` là "trong tổ chức", chỉ xem. Đã tắt chia sẻ lại của người chỉnh sửa ở `04` và `07`. Hồ sơ tư vấn cá nhân, nguyện vọng ngành nghề của từng học sinh không lưu trong kho tệp này; GV tư vấn ghi vào sổ tư vấn có phân quyền riêng, chỉ dùng cho mục đích tư vấn.

**Phần C. Biểu mẫu báo sự cố phòng máy và bảng kiểm tra lại**

Biểu mẫu "Báo sự cố kiểm tra trên máy" (chỉ tài khoản giáo viên trong trường trả lời): Ngày; Phòng máy (1–3); Môn; Số máy gặp sự cố; Loại sự cố (mất điện, mất mạng, lỗi phần mềm, lỗi thiết bị); Mã học sinh bị ảnh hưởng (HS_DEMO_xx); Đã chuyển máy dự phòng hay chưa. Câu trả lời nối vào bảng trong `SuCo_KiemTraLai`.

Bảng có thêm ba cột do tổ Tin điền: `han_kiem_tra_lai` (tính đủ 07 ngày làm việc từ ngày sự cố, theo Điều 15 TT 89/2026, người lập tính tay theo lịch làm việc của trường), `nguoi_phu_trach`, `da_kiem_tra_lai`. Trang `TongHop` khóa, chỉ PHT chuyên môn sửa.

Dòng mẫu (dữ liệu giả lập): 12/03/2027 – phòng 2 – Tin học 11 – 4 máy – mất điện cục bộ – HS_DEMO_31, HS_DEMO_32 chưa chuyển được máy – hạn kiểm tra lại 23/03/2027 (07 ngày làm việc, không tính thứ Bảy, Chủ nhật) – GV Tin B – chưa.

**Phần D. Quy định dùng thư mục dự án**

Bản nháp do trợ lý AI gợi ý khi PHT hỏi "viết 5 quy định ngắn cho học sinh dùng thư mục dự án" (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "1. Chỉ làm việc trong thư mục nhóm. 2. Đặt tên tệp theo quy tắc. 3. Có thể chia sẻ liên kết cho chuyên gia bên ngoài để xin góp ý. 4. Không xóa tệp của bạn khác. 5. Ghi nguồn khi dùng tài liệu."

Bản đã sửa và áp dụng: bỏ quy định 3, thay bằng "Muốn mời người ngoài trường góp ý, báo GV hướng dẫn; GV thêm người đó theo tên, có thời hạn, sau khi HT đồng ý". Thêm quy định 6: "Khi dùng AI trong dự án, ghi rõ phần nào AI gợi ý và phần nào nhóm tự làm; không dùng AI hay thiết bị để làm bài kiểm tra thay mình" (đối chiếu Chỉ thị 37/CT-TTg về gian lận bằng AI, thiết bị công nghệ cao). Thêm quy định 7: "Không đưa ảnh, thông tin riêng của bạn khác vào tệp khi chưa có đồng ý của bạn đó và cha mẹ".

**Phần E. Lịch nhắc**

| Sự kiện | Lặp | Khách | Ghi chú |
|---|---|---|---|
| Nộp báo cáo tuần tổ chuyên môn | Thứ Sáu 15:00 hằng tuần | Nhóm TTCM | Liên kết biểu mẫu trong mô tả |
| Rà bảng sự cố – kiểm tra lại | Thứ Hai 7:30 trong tuần có kiểm tra trên máy | PHT chuyên môn, tổ Tin | Mở trang `TongHop`, lọc cột `da_kiem_tra_lai` = chưa |
| Rà quyền thư mục dự án | Cuối mỗi học kỳ | PHT, GV hướng dẫn | Gỡ học sinh đã chuyển trường, đã xong dự án |

**Phần F. Kết quả kiểm thử (tài khoản thử, ngày 25/01/2027)**

| Ca | Tài khoản thử | Thao tác | Kết quả |
|---|---|---|---|
| 1 | Học sinh lớp 11 | Mở `NganHangCauHoi` | Không mở được – Đạt |
| 2 | Học sinh nhóm 03 | Mở `K11_KHKT_Nhom05` | Không mở được – Đạt |
| 3 | Học sinh nhóm 03 | Chia sẻ tệp nhóm cho tài khoản ngoài trường | Lần 1 chia sẻ được; quản trị viên bật chính sách chặn cho tài khoản học sinh – Đạt |
| 4 | GV Ngữ văn | Mở `NganHangCauHoi` | Không mở được – Đạt |
| 5 | Tài khoản ngoài tổ chức | Mở biểu mẫu báo sự cố | Yêu cầu đăng nhập tài khoản trường – Đạt |
| 6 | TTCM tổ Toán | Sửa trang `TongHop` | Bị chặn – Đạt |
| 7 | PHT chuyên môn | Kiểm tra chủ sở hữu bảng sự cố | Drive dùng chung của trường – Đạt |

## 3. Vì sao mẫu này đạt

Theo rubric bài T01, tiêu chí "Cây thư mục và tên tệp" đạt mức 2: cây ba cấp, tên tệp thống nhất, chủ sở hữu là Drive dùng chung. Tiêu chí "Phân quyền" đạt mức 3: quyền theo vai trò kể cả tài khoản học sinh, ngân hàng câu hỏi có quyền hẹp nhất, đã kiểm thử bằng tài khoản thử, ca 3 phát hiện lỗ hổng chia sẻ ra ngoài và đã sửa. Tiêu chí "Lịch, biểu mẫu, bảng tính" đạt mức 3: biểu mẫu sự cố nối bảng, vùng tổng hợp khóa, lịch rà có người phụ trách, gắn với yêu cầu phương án dự phòng và kiểm tra lại của Điều 15 TT 89/2026. Đoạn AI được ghi nhãn, người lập bỏ gợi ý chia sẻ liên kết ra ngoài. Để vượt yêu cầu ở tiêu chí thứ nhất, cần thêm lịch rà quyền `04_KiemTraTrenMay` sau mỗi kỳ kiểm tra và người dự phòng cho tổ Tin.

## 4. Điều chỉnh cho trường của bạn

Trường chưa cấp tài khoản cho học sinh thì bỏ cột "Tài khoản học sinh", nhóm dự án nộp tệp qua GV hướng dẫn. Trường chỉ có một phòng máy thì gộp `CauHinhPhongMay` và `PhuongAnDuPhong`, ghi rõ máy dự phòng ở phòng nào. Với môn Sở ra đề chung, không lưu đề vào kho tệp của trường trước thời điểm dùng. Trường dùng Microsoft 365 thì đặt `NganHangCauHoi` trong kênh riêng tư của nhóm Teams tổ Tin và dùng Microsoft Forms cho biểu mẫu sự cố. Hạn kiểm tra lại luôn tính theo ngày làm việc, đối chiếu lịch nghỉ của trường.
