---
id: smp-pb-m19-chia-se-hoc-lieu--th
lessonId: pb-m19-chia-se-hoc-lieu
level: TH
title: "Quy ước kho học liệu và biên bản phản biện tổ Khối 1–2 – Trường Tiểu học Hoa Sen"
productType: "Quy ước kho + phiếu nguồn + sổ kho 6 học liệu có cờ + biên bản phản biện (P6)"
summary: "Sản phẩm PLC của tổ Khối 1–2 trường tiểu học hư cấu (không dùng AI), gồm cây thư mục 4 trạng thái, quy ước mã tệp theo khối và môn, bảng nguồn phiếu luyện đọc lớp 2, sổ kho 6 học liệu tự động gắn cờ xung đột và biên bản chặn học liệu lộ tên, ảnh bài viết của học sinh."
sessionIds: [b6]
portfolioId: P6
aiLevel: 0
school: "Trường Tiểu học Hoa Sen, phường Tân Bình (hư cấu), 20 lớp, tổ Khối 1–2 gồm 8 giáo viên chủ nhiệm"
roles: [TTCM, GV, PHT]
legalRefs:
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
  - id: luat91-2025
    article: "Đ24 dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: tt32-2018
  - id: tt17-2025
reviewChecklist:
  - "Tên tệp đủ 5 cụm: khối môn, chủ đề, loại học liệu, phiên bản vX.Y và ngày YYYYMMDD."
  - "Phiếu học tập lớp 1–2 có cỡ chữ tối thiểu 14 pt, giãn dòng thoáng, hình rõ để học sinh tự đọc."
  - "Mọi ảnh minh họa bài viết của học sinh lớp 2 đã xóa họ tên, lớp và không có mặt học sinh."
  - "Cột cờ trong sổ kho tự động phát hiện nguồn không rõ và xung đột giấy phép BY-SA hoặc BY-NC."
  - "Học liệu có tiêu chí D5 = 0 bị chặn đăng kho dù tổng điểm từ 10 trở lên."
commonMistakes:
  - "Chụp nguyên trang vở sạch chữ đẹp còn ghi họ tên, lớp của học sinh lớp 2 để làm phiếu mẫu chia sẻ toàn trường."
  - "Ghi 'Nguồn: Sưu tầm trên mạng' cho bộ tranh tập đọc thay vì nêu đủ 5 ý ghi nhận tác giả."
  - "Cộng trung bình điểm khi hai người phản biện chấm lệch nhau 2 mức ở tiêu chí D3 thay vì đối chiếu bằng chứng."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay hoàn toàn (Mức 0, không dùng AI) với dữ liệu hư cấu của một tổ chuyên môn tiểu học."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Tổ Khối 1–2 của Trường Tiểu học Hoa Sen (hư cấu) có 8 giáo viên chủ nhiệm, mỗi thầy cô đảm nhận nhiều môn (Tiếng Việt, Toán, Tự nhiên và Xã hội, Đạo đức, Hoạt động trải nghiệm). Trước đây, giáo viên gửi phiếu bài tập qua nhóm nhắn tin cá nhân; đến cuối học kỳ I có 5 bản phiếu luyện đọc trùng tên, không rõ bản nào đã chỉnh lỗi chính tả, một số phiếu dùng cỡ chữ 10 pt khiến học sinh lớp 1 khó đọc. Đáng chú ý, một phiếu hướng dẫn viết chữ đẹp chèn ảnh trang vở ghi rõ họ tên học sinh lớp 2 (đã đủ 7 tuổi) khi chưa xin ý kiến của trẻ và cha mẹ. Tổ trưởng (TTCM A) triển khai quy trình M19 hoàn toàn không dùng AI, lập kho chung và tổ chức phiên phản biện đầu tiên ngày 12/03/2027. Toàn bộ dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ KHO HỌC LIỆU TỔ KHỐI 1–2 – PHIÊN PHẢN BIỆN NGÀY 12/03/2027**
Đơn vị: Trường Tiểu học Hoa Sen (hư cấu) · Người lập sổ: TTCM A · Người duyệt đăng kho: PHT phụ trách chuyên môn

### A. Cấu trúc kho và phân quyền trên Drive dùng chung

| Thư mục | Quyền giáo viên trong tổ | Quyền tổ trưởng | Quy tắc vận hành |
|---|---|---|---|
| `01_ChoPhanBien` | Người chỉnh sửa | Người chỉnh sửa | Nộp học liệu v1.0 kèm phiếu thông tin trước phiên 2 ngày |
| `02_DangSua` | Người chỉnh sửa | Người chỉnh sửa | Lưu bản tác giả chỉnh theo mã góp ý, nâng số phiên bản |
| `03_DaDuyet` | Người xem | Người chỉnh sửa | Chỉ chứa bản đạt đủ điều kiện rubric, dùng chung toàn tổ |
| `99_LuuTru` | Người xem | Người chỉnh sửa | Giữ bản cũ sau khi có bản mới, không xóa tệp lịch sử |

Quy định tên tệp: `MÔNLỚP_ChuDe_Loai_vCHÍNH.PHỤ_YYYYMMDD`. Mã môn: `TV` (Tiếng Việt), `TOAN` (Toán), `TNXH` (Tự nhiên và Xã hội), `DD` (Đạo đức), `HDTN` (Hoạt động trải nghiệm). Ví dụ: `TV2_TapDocCayBang_PhieuHT_v1.1_20270312`. Không dùng chữ "moi", "chuan", "final" trong tên tệp; không bật chế độ chia sẻ công khai bằng liên kết.

### B. Phiếu thông tin và bảng nguồn – `HL_TH01`

- **Tên học liệu:** Phiếu luyện đọc và trả lời câu hỏi "Cây bàng sân trường" (`TV2_TapDocCayBang_PhieuHT_v1.1_20270312`)
- **Tác giả:** GV B, GV D · **Đối tượng:** Học sinh lớp 2 · **Giấy phép đề xuất:** CC BY 4.0
- **Yêu cầu cần đạt:** Đọc trôi chảy đoạn văn ngắn, nêu được chi tiết chính về sự thay đổi của cây theo mùa (đối chiếu Chương trình GDPT 2018 theo TT 32/2018 và TT 17/2025).
- **Trình bày cho tiểu học:** Cỡ chữ 14 pt (Arial), giãn dòng 1,5, chừa dòng kẻ ô li để học sinh lớp 2 tự viết câu trả lời.
- **Nhật ký phiên bản:** `v1.0` (08/03/2027) nộp phản biện; `v1.1` (12/03/2027) tăng cỡ chữ chú thích ảnh từ 11 pt lên 13 pt theo mã góp ý G1.

| Thành phần bên ngoài | Tác giả | Nguồn | Giấy phép, quyền | Đã thay đổi |
|---|---|---|---|---|
| 2 ảnh lá bàng xanh và lá bàng đỏ | GV B tự chụp | Chụp tại sân trường (không có người) ngày 05/03/2027 | Tác giả gắn CC BY 4.0 | Cắt vuông, tăng độ tương phản |
| Biểu tượng mặt trời và giọt mưa (4 hình) | Bộ biểu tượng mở OpenMoji | Kho biểu tượng mở OpenMoji | CC BY-SA 4.0 | Không chỉnh sửa gốc; tách khung chú thích riêng — tổ quyết định thay bằng hình GV D tự vẽ để tránh xung đột với CC BY 4.0 của phiếu |

*Ghi chú xử lý trước khi nộp:* GV D đã tự vẽ 4 biểu tượng thời tiết bằng hình khối cơ bản, nhờ đó toàn bộ `HL_TH01` không còn thành phần CC BY-SA và hợp lệ với giấy phép CC BY 4.0.

### C. Sổ kho tổ Khối 1–2 sau phiên phản biện (bảng tính không AI)

Công thức cột **Cờ giấy phép** áp dụng đúng Bước 6 của M19; cột **Kết luận** chặn ngay khi `MIN(D1:D5) = 0`, `D2 < 2`, `D3 < 2`, có cờ, hoặc tổng dưới 10.

| Mã | Học liệu | Giấy phép đề xuất | Thành phần ngoài → quyền | D1·D2·D3·D4·D5 | Tổng | Cờ giấy phép | Kết luận |
|---|---|---|---|---|---:|---|---|
| HL_TH01 | Phiếu luyện đọc "Cây bàng" (TV2) | CC BY 4.0 | 2 ảnh tự chụp, 4 hình tự vẽ → CC BY 4.0 | 3·3·3·3·3 | 15 | | ĐĂNG KHO |
| HL_TH02 | Phiếu cộng có nhớ phạm vi 100 (TOAN2) | CC BY 4.0 | không | 3·3·3·2·3 | 14 | | ĐĂNG KHO |
| HL_TH03 | Tranh quy trình trồng hạt đậu (TNXH1) | CC BY-NC 4.0 | 3 ảnh tải từ trang tìm kiếm → không rõ | 3·3·1·2·3 | 12 | THIẾU NGUỒN hoặc bằng chứng quyền | CHƯA ĐĂNG – sửa theo cờ |
| HL_TH04 | Phiếu mẫu chữ hoa sáng tạo (TV2) | CC BY 4.0 | ảnh trang vở có họ tên học sinh lớp 2 | 3·3·3·3·0 | 12 | | CHƯA ĐĂNG – sửa theo cờ (D5 = 0 chặn) |
| HL_TH05 | Bộ thẻ tình huống ứng xử (DD2) | CC BY-NC 4.0 | 6 hình minh họa chỉnh sửa từ bộ CC BY-SA 4.0 | 3·2·2·2·3 | 12 | XUNG ĐỘT: phần BY-SA phải giữ BY-SA | CHƯA ĐĂNG – sửa theo cờ |
| HL_TH06 | Phiếu nhận diện biển báo gần trường (HDTN1) | CC BY 4.0 | chưa chấm | | | | CHỜ PHẢN BIỆN |

Tổng hợp kho tháng 03/2027: 6 học liệu nộp, 5 đã phản biện, 1 chờ phản biện (`HL_TH06`), 2 đăng kho (`HL_TH01`, `HL_TH02`), 3 chưa đăng cần sửa.

### D. Biên bản ngắn phiên phản biện `HL_TH04` (Mẫu 6)

- **Thời gian:** 15:00–15:45, ngày 12/03/2027 · **Chủ trì:** TTCM A
- **Tác giả:** GV E · **Hai người phản biện (độc lập):** GV C, GV H

| Tiêu chí | GV C | GV H | Điểm thống nhất | Bằng chứng và mã góp ý |
|---|---:|---:|---:|---|
| D1 Bám yêu cầu cần đạt | 3 | 3 | 3 | Đúng mẫu chữ viết lớp 2, đủ 3 bài tập tăng dần |
| D2 Chính xác chuyên môn | 3 | 3 | 3 | Đúng độ cao nét chữ, khoảng cách ô li |
| D3 Quyền sử dụng, ghi nguồn | 3 | 3 | 3 | Toàn bộ dòng kẻ và mẫu chữ do GV E tự soạn |
| D4 Tiếp cận, dễ dùng | 3 | 3 | 3 | Cỡ chữ 16 pt, in đen trắng vẫn rõ nét |
| D5 An toàn, phù hợp lứa tuổi | 0 | 1 | 0 | G1: trang 2 có ảnh vở ghi đầy đủ họ tên và lớp của học sinh lớp 2 (từ đủ 7 tuổi) khi chưa có đồng ý của trẻ và người đại diện (Luật 91/2025, Đ24). Hai người thống nhất 0 để chặn |

**Kết luận:** Tổng 12/15 nhưng D5 = 0 nên **CHƯA ĐĂNG**. Tác giả thay ảnh vở học sinh bằng mẫu chữ do GV E tự viết trên giấy ô li (G1), nộp `v1.1` vào `02_DangSua` trước 19/03/2027. Người kiểm tra lại D5: GV C.

### E. Kế hoạch khắc phục và chỉ số theo tổ

| Mã | Việc cần sửa | Người thực hiện | Hạn hoàn thành | Người kiểm tra lại |
|---|---|---|---|---|
| HL_TH03 | Thay 3 ảnh không rõ nguồn bằng ảnh tự chụp chậu hạt đậu, ghi đủ 5 ý | GV G | 19/03/2027 | GV B |
| HL_TH04 | Thay ảnh vở học sinh bằng bài viết mẫu không tên người, lên v1.1 | GV E | 19/03/2027 | GV C |
| HL_TH05 | Đổi giấy phép cả bộ thẻ sang CC BY-SA 4.0 (sau khi xin ý kiến PHT) hoặc vẽ lại 6 hình | GV K | 26/03/2027 | GV H |
| HL_TH06 | Đưa vào phiên phản biện kỳ tới ngày 26/03/2027 | TTCM A | 26/03/2027 | GV B, GV D |

**Chỉ số của tổ (đo theo tổ, không xếp hạng cá nhân):** Baseline học kỳ I ghi nhận 0 học liệu qua phản biện và 11/18 phiếu rà soát trong nhóm chat có ảnh không rõ nguồn; sau phiên đầu học kỳ II có 5 học liệu qua phản biện, tỷ lệ học liệu nộp có thành phần không rõ nguồn là 1/5 (`HL_TH03`).

## 3. Vì sao mẫu này đạt

Đối chiếu rubric 4 tiêu chí của M19:
- **Kho và phiên bản (Mức 3):** Cây thư mục 4 trạng thái phân quyền rạch ròi, quy ước tên tệp theo môn và khối lớp tiểu học, có nhật ký phiên bản và sổ kho liên kết trạng thái.
- **Giấy phép và ghi nhận tác giả (Mức 3):** Bảng nguồn `HL_TH01` đủ 5 ý, đã chủ động xử lý xung đột CC BY-SA trước khi nộp; sổ kho có công thức cờ bắt đúng lỗi ở `HL_TH03` và `HL_TH05`.
- **Phiên phản biện (Mức 3):** Có hai người phản biện độc lập, chấm riêng rồi thống nhất bằng chứng (không lấy trung bình), áp dụng đúng điều kiện chặn D5 = 0 ở `HL_TH04` dù tổng 12/15, mọi góp ý đều có mã G1 và hạn sửa 7 ngày.
- **An toàn và tôn trọng tác giả (Mức 3):** Chặn kịp thời thông tin riêng tư của học sinh lớp 2 theo Điều 24 Luật 91/2025, giữ tên tác giả, đo chỉ số theo tổ.

Điểm có thể nâng thêm để vượt yêu cầu: bổ sung bản kiểm tra in thử đen trắng của `HL_TH01` để xác nhận độ tương phản của 2 ảnh lá bàng trên máy in thông thường của trường.

## 4. Điều chỉnh cho trường của bạn

Với trường tiểu học nhiều điểm trường lẻ không có mạng ổn định, tổ trưởng chép toàn bộ thư mục `03_DaDuyet` ra USB mỗi đầu tháng để giáo viên điểm lẻ sao chép và in phiếu; biên bản phản biện ghi trên giấy theo Mẫu 6 rồi nhập lại vào sổ kho cuối tuần. Ở tổ Khối 3–5, có thể mở rộng quy ước môn học thêm `KH` (Khoa học), `LSĐL` (Lịch sử và Địa lí), `TH` (Tin học), `CN` (Công nghệ) và bổ sung cột kiểm tra đường dẫn ngoại tuyến nếu phiếu có mã QR bài tập. Khi nhà trường ban hành quy chế nội bộ về giấy phép mặc định (ví dụ CC BY-NC 4.0 cho kho dùng chung toàn trường), tổ cập nhật lại cột giấy phép đề xuất trước khi chia sẻ ra cụm trường.
