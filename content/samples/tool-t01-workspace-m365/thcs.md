---
id: smp-tool-t01-workspace-m365--thcs
lessonId: tool-t01-workspace-m365
level: THCS
title: "Kho tệp tổ chuyên môn với vòng đời đề kiểm tra định kỳ – Trường THCS Hoa Sen"
productType: Cây thư mục tổ chuyên môn + ma trận quyền theo vòng đời đề + lịch mốc kiểm tra (P3)
summary: Sản phẩm P3 của một trường THCS hư cấu 28 lớp, gồm cây thư mục 6 tổ chuyên môn, thư mục đề kiểm tra chia ba giai đoạn với quyền thu hẹp dần, ma trận quyền 6 vai trò, biểu mẫu báo tiến độ ra đề nối bảng tính, lịch mốc và 7 ca kiểm thử.
sessionIds: [b3]
portfolioId: P3
aiLevel: 0
school: "Trường THCS Hoa Sen, phường An Phú (hư cấu), 28 lớp, 1.120 học sinh, 60 giáo viên, 6 tổ chuyên môn"
roles: [PHT, TTCM]
legalRefs:
  - id: tt15-2026
    article: "Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
  - id: luat102-2016
    article: "Điều 1 – trẻ em là người dưới 16 tuổi"
reviewChecklist:
  - "Thư mục đề kiểm tra có ba giai đoạn tách nhau, mỗi giai đoạn có danh sách quyền riêng."
  - "Đề đang soạn chỉ người ra đề và tổ trưởng của tổ đó mở được; giáo viên tổ khác không mở được."
  - "Lịch mốc ghi đủ ngày nộp ma trận, đề, phản biện, kiểm tra và ngày chuyển đề sang Đã dùng."
  - "Không có bảng điểm, danh sách chuyên cần hay thông tin học sinh trong kho tệp tổ."
  - "Biểu mẫu báo tiến độ chỉ cho tài khoản trong trường trả lời, bảng tổng hợp đã khóa."
  - "Bảng kiểm thử có ca chuyển tệp giữa các thư mục và kết quả quyền sau khi chuyển."
commonMistakes:
  - "Để một thư mục 'DeKiemTra' chung cho cả tổ suốt năm, đề chưa dùng ai trong tổ cũng mở và tải được."
  - "Chuyển đề sang thư mục Đã dùng nhưng quên rằng tệp nhận quyền của thư mục mới, nên mở rộng quyền sớm trước ngày kiểm tra."
  - "Dán bảng điểm từng học sinh vào thư mục tổ để họp phân tích kết quả, trong khi học sinh THCS là trẻ em dưới 16 tuổi."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên nút theo hiểu biết chung, chưa kiểm trên tài khoản thật.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Hoa Sen (hư cấu) có 28 lớp, 1.120 học sinh, 60 giáo viên trong 6 tổ chuyên môn: Toán – Tin, Ngữ văn, Khoa học tự nhiên, Khoa học xã hội, Ngoại ngữ, Nghệ thuật – Thể chất – Công nghệ. Trường dùng Google Workspace công vụ. Kỳ kiểm tra giữa kỳ I, một đề Toán 8 chưa dùng bị lộ vì thư mục "DeKiemTra" của tổ để mọi giáo viên chỉnh sửa, có người tải về máy riêng; tổ Ngữ văn lại lưu đề ở ba nơi. PHT chuyên môn giao các tổ trưởng chuyên môn (TTCM) dựng lại kho tệp theo bài T01, áp dụng từ kỳ kiểm tra giữa kỳ II. Tổ Toán – Tin làm mẫu dưới đây; tên người, mã, ngày là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P3 – KHO TỆP TỔ CHUYÊN MÔN VÀ VÒNG ĐỜI ĐỀ KIỂM TRA ĐỊNH KỲ**
Trường THCS Hoa Sen (hư cấu) · Người lập: TTCM tổ Toán – Tin · Người duyệt: PHT chuyên môn · Ngày lập: 25/01/2027 · Trạng thái: đã duyệt để dùng thử

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng.

**Phần A. Cây thư mục (Drive dùng chung "THCSHS_ToToanTin_2026-2027")**

```
THCSHS_ToToanTin_2026-2027/
├─ 01_KeHoachTo/              kế hoạch năm, kế hoạch tháng
├─ 02_KeHoachDayHoc/          Toan6, Toan7, Toan8, Toan9, Tin6, Tin7, Tin8, Tin9
├─ 03_ChuyenDe_SinhHoatTo/    biên bản, phiếu dự giờ
├─ 04_HocLieuChung/           phiếu học tập, bài trình chiếu đã dạy
├─ 05_DeKiemTra/
│   ├─ 1_DangSoan/            mỗi đề một thư mục con, chỉ người ra đề + TTCM
│   ├─ 2_DaDuyet_ChoIn/       TTCM + PHT chuyên môn + người in sao
│   └─ 3_DaDung/              cả tổ xem, dùng để rút kinh nghiệm
└─ 06_TienDoRaDe/             bảng nối biểu mẫu báo tiến độ
```

**Quy tắc đặt tên đề:** `NămHọc_Kỳ_Loại_Môn_Khối_Mã_vSố`, ví dụ `2627_HK2_GK_Toan_8_DeA_v2` và `2627_HK2_GK_Toan_8_DapAn_v2`. Ma trận và bản đặc tả đặt `2627_HK2_GK_Toan_8_MaTran_v1`, `2627_HK2_GK_Toan_8_DacTa_v1`, cùng thư mục con với đề. Không đặt tên người ra đề trong tên tệp.

**Phần B. Ma trận quyền**

| Thư mục | PHT chuyên môn | TTCM | Người ra đề (đề của mình) | GV trong tổ | Người in sao đề | GV tổ khác |
|---|---|---|---|---|---|---|
| 01_KeHoachTo | Xem | Chỉnh sửa | Xem | Xem | — | — |
| 02_KeHoachDayHoc | Xem | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | — | — |
| 03_ChuyenDe_SinhHoatTo | Xem | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | — | Nhận xét (khi dự sinh hoạt liên tổ) |
| 04_HocLieuChung | Xem | Chỉnh sửa | Chỉnh sửa | Chỉnh sửa | — | Xem |
| 05_DeKiemTra/1_DangSoan | — | Chỉnh sửa | Chỉnh sửa | — | — | — |
| 05_DeKiemTra/2_DaDuyet_ChoIn | Xem | Chỉnh sửa | — | — | Xem (đến ngày in) | — |
| 05_DeKiemTra/3_DaDung | Xem | Chỉnh sửa | Xem | Xem | — | — |
| 06_TienDoRaDe | Xem | Chỉnh sửa | — (gửi qua biểu mẫu) | — | — | — |

Truy cập chung của mọi thư mục: **Bị hạn chế**. Ở `05_DeKiemTra` đã tắt quyền tải xuống, in, sao chép với người xem (nếu gói tài khoản có tùy chọn này; kiểm tra trên tài khoản thật) và tắt chia sẻ lại của người chỉnh sửa. Người in sao đề được thêm quyền xem có ngày hết hạn ngay sau buổi in, nếu công cụ cho đặt ngày hết hạn; nếu không, TTCM gỡ quyền bằng tay và ghi vào nhật ký.

**Quy tắc chuyển giai đoạn:** khi chuyển một đề sang thư mục khác, tệp nhận quyền của thư mục mới. Vì vậy chỉ chuyển sang `2_DaDuyet_ChoIn` sau khi PHT chuyên môn duyệt, và chỉ chuyển sang `3_DaDung` sau khi buổi kiểm tra cuối cùng của môn đó kết thúc. Mỗi lần chuyển, TTCM ghi một dòng nhật ký trong `06_TienDoRaDe` (ngày, đề, từ – đến, người chuyển).

**Phần C. Biểu mẫu, bảng tính, lịch mốc kiểm tra giữa kỳ II**

Biểu mẫu "Báo tiến độ ra đề" (chỉ người trong tổ chức trả lời): Môn (Toán/Tin); Khối (6–9); Bước đã xong (Ma trận – Đặc tả – Đề và đáp án – Phản biện chéo – Sửa sau phản biện); Ngày; Vướng mắc. Câu trả lời nối vào trang tính trong `06_TienDoRaDe`; trang `TongHop` đếm số bước đã xong theo đề, đã khóa, chỉ TTCM sửa.

| Mốc (ngày giả lập) | Việc | Người làm | Lịch nhắc |
|---|---|---|---|
| 20/02/2027 | Nộp ma trận và bản đặc tả | Người ra đề | Sự kiện có nhắc trước 2 ngày |
| 01/03/2027 | Nộp đề và đáp án vào `1_DangSoan` | Người ra đề | Nhắc trước 2 ngày |
| 05/03/2027 | Phản biện chéo (đổi đề giữa hai người, chia sẻ quyền Nhận xét có thời hạn) | TTCM phân công | Nhắc trước 1 ngày |
| 08/03/2027 | PHT chuyên môn duyệt, chuyển sang `2_DaDuyet_ChoIn` | PHT chuyên môn, TTCM | Nhắc trước 1 ngày |
| 10–15/03/2027 | Tuần kiểm tra giữa kỳ II | Theo lịch trường | — |
| 16/03/2027 | Chuyển đề sang `3_DaDung`, gỡ quyền người in sao | TTCM | Nhắc 8:00 |

Lịch nhắc báo cáo tuần của tổ (thứ Sáu 15:00, lặp hằng tuần) giữ nguyên như SOP chung của trường.

**Phần D. Kết quả kiểm thử (tài khoản thử, ngày 28/01/2027)**

| Ca | Đầu vào | Kết quả đúng | Kết quả |
|---|---|---|---|
| 1 | Tài khoản GV trong tổ (không ra đề) mở `1_DangSoan/Toan8_GK` | Không mở được | Đạt |
| 2 | Tài khoản GV tổ Ngữ văn mở `3_DaDung` của tổ Toán – Tin | Không mở được | Đạt |
| 3 | Người ra đề Toán 7 mở thư mục đề Toán 8 | Không mở được | Lần 1 mở được vì chia sẻ ở `1_DangSoan`; đã chuyển quyền xuống từng thư mục con – Đạt |
| 4 | Chuyển một đề thử từ `1_DangSoan` sang `2_DaDuyet_ChoIn` | Người ra đề mất quyền, PHT chuyên môn có quyền xem | Đạt |
| 5 | Người xem ở `2_DaDuyet_ChoIn` tìm nút tải xuống | Không thấy nút (nếu tùy chọn có trong gói) | Đạt trên tài khoản thử |
| 6 | Tài khoản ngoài tổ chức mở biểu mẫu báo tiến độ | Yêu cầu đăng nhập tài khoản trường | Đạt |
| 7 | Kiểm tra chủ sở hữu bảng tiến độ | Drive dùng chung của tổ | Đạt |

**Phần E. Dữ liệu học sinh**

Kho tệp tổ không lưu bảng điểm, danh sách chuyên cần hay nhận xét học sinh. Học sinh THCS là trẻ em dưới 16 tuổi (Điều 1 Luật Trẻ em); khi họp tổ phân tích kết quả kiểm tra, tổ dùng bảng tổng hợp theo lớp xuất từ phần mềm quản lý, có mẫu số, không tải danh sách từng em lên thư mục tổ.

## 3. Vì sao mẫu này đạt

Theo rubric bài T01, tiêu chí "Cây thư mục và tên tệp" đạt mức 3: cây ba cấp, tên đề có năm học, kỳ, môn, khối, mã đề, chủ sở hữu là Drive dùng chung, TTCM phụ trách nhánh và có mốc rà cuối kỳ (ngày 16/03). Tiêu chí "Phân quyền" đạt mức 3: quyền thu hẹp theo vòng đời đề, đặc quyền tối thiểu, tắt chia sẻ lại, ca 3 phát hiện lỗi chia sẻ ở thư mục cha và đã sửa. Tiêu chí "Lịch, biểu mẫu, bảng tính" đạt mức 2: biểu mẫu nối bảng, vùng tổng hợp khóa, lịch mốc có nhắc. Mẫu xử lý đúng điểm dễ sai của bài: quyền kế thừa khi chuyển tệp. Để vượt yêu cầu ở tiêu chí thứ ba, cần ghi người dự phòng khi TTCM vắng đúng ngày chuyển đề.

## 4. Điều chỉnh cho trường của bạn

Tổ ghép nhiều môn (ví dụ Khoa học xã hội) thì chia `02_KeHoachDayHoc` theo môn rồi mới theo khối. Nếu Sở ra đề chung cho môn nào, không lưu đề đó vào kho tệp tổ trước thời điểm dùng. Trường dùng Microsoft 365 thì tạo kênh riêng tư trong nhóm Teams của tổ cho `1_DangSoan`, vì kênh riêng tư có danh sách thành viên tách khỏi nhóm. Trường không có Drive dùng chung thì để thư mục gốc trong tài khoản công vụ của TTCM và ghi trong SOP cách chuyển chủ sở hữu khi TTCM thay đổi.
