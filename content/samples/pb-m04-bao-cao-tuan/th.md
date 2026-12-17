---
id: smp-pb-m04-bao-cao-tuan--th
lessonId: pb-m04-bao-cao-tuan
level: TH
title: "Bộ biểu mẫu, bảng tổng hợp và SOP báo cáo tuần 5 tổ khối – Trường Tiểu học Kim Đồng"
productType: "Biểu mẫu Google Forms + bảng kiểm trùng & tổng hợp tiến độ học bạ + bản nháp AI Mức 1 đã đối chiếu + SOP 7 bước"
summary: "Hệ thống báo cáo tuần không nhập lại của 5 tổ khối tiểu học hư cấu có theo dõi tiến độ cập nhật nhận xét học bạ theo khối, xử lý ca nộp trùng ở Khối 3, giữ nguyên Khối 5 chưa nộp không quy về 0 và dùng câu lệnh p-r02 viết nháp nhận xét có kiểm chứng."
sessionIds: [b3]
portfolioId: P3
aiLevel: 1
school: "Trường Tiểu học Kim Đồng, xã Nghĩa Hòa (hư cấu), 18 lớp, 575 học sinh, 27 giáo viên, 5 tổ khối"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt27-2020
  - id: tt89-2026
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
reviewChecklist:
  - "Biểu mẫu theo dõi tỷ lệ tiến độ nhận xét học bạ ở mức khối, không thu thập nhận xét hay họ tên cá nhân học sinh."
  - "Cột kiểm tra phát hiện đúng dòng nộp trùng 2 lần của Khối 3 và PHT ghi rõ bản nào được giữ lại sau khi xác nhận."
  - "Tỷ lệ hoàn thành 85,3% ghi đủ mẫu số 29/34 đầu việc trên 4/5 khối đã nộp, liệt kê riêng Khối 5 chưa nộp."
  - "Bản nháp nhận xét từ câu lệnh p-r02 đã được PHT đối chiếu từng con số và chỉnh sửa 2 chỗ sai lệch trước khi phát hành."
  - "SOP 7 bước nêu rõ hạn 16:00 thứ Sáu, người duyệt là PHT/HT và không để công cụ tự động gửi vào nhóm tin nhắn."
commonMistakes:
  - "Đưa danh sách học sinh chưa hoàn thành bài hoặc trích đoạn nhận xét học bạ cá nhân vào ô vướng mắc của biểu mẫu tuần."
  - "Không xóa hoặc không loại dòng nộp trùng của Khối 3 trước khi đọc hàm SUMIFS khiến tổng số đầu việc bị cộng gấp đôi."
  - "Dán nguyên bản nháp AI viết ra gửi cho toàn trường mà không kiểm tra xem AI có vô tình xếp hạng Khối 5 hay bỏ quên mẫu số."
authorship: "Mẫu minh họa do nhóm biên soạn xây dựng với dữ liệu giả lập (AI Mức 1): Google Forms và bảng tính tự động tính số liệu; AI chỉ được minh họa ở bước viết nháp đoạn nhận xét bằng câu lệnh p-r02 từ bảng tổng hợp không chứa dữ liệu cá nhân; PHT tự kiểm chứng và sửa 2 điểm trước khi trình Hiệu trưởng duyệt."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Kim Đồng (hư cấu, xã Nghĩa Hòa) có 18 lớp chia thành 5 tổ khối (Khối 1 đến Khối 5). Trước đây, vào cuối mỗi tuần, 5 tổ trưởng gửi báo cáo qua nhóm chat của trường, kèm theo ảnh chụp bảng theo dõi tiến độ nhập nhận xét thường xuyên học bạ điện tử. Phó hiệu trưởng phụ trách chuyên môn (PHT A) phải mất gần 2 giờ chiều thứ Sáu để gõ lại từng con số vào tệp tổng hợp, từng xảy ra tình trạng cộng trùng số liệu khi một tổ trưởng gửi lại tin nhắn đính chính. Tuần T18 (giai đoạn chuẩn bị sơ kết học kỳ II, tháng 03/2027), nhà trường áp dụng Playbook M04 kết hợp thử nghiệm trên Lab L04 và dùng AI Mức 1 (`p-r02`) ở bước soạn nháp nhận xét. Mọi số liệu đều là giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ BÁO CÁO TUẦN T18 – TRƯỜNG TIỂU HỌC KIM ĐỒNG (HƯ CẤU)**
Phụ trách tổng hợp: PHT A · Duyệt phát hành: Hiệu trưởng · Công cụ: Google Biểu mẫu + Google Trang tính (tài khoản công vụ `@example.edu.vn`)

**1. Cấu trúc biểu mẫu Google Forms dành cho 5 tổ khối**

| TT | Câu hỏi trên biểu mẫu | Loại câu | Ràng buộc bắt buộc | Lưu ý đặc thù Tiểu học |
|---|---|---|---|---|
| 1 | Mã tuần | Trả lời ngắn | Bắt buộc (chuẩn `T18`) | Khớp ô chọn tuần ở trang tổng hợp |
| 2 | Tổ khối | Menu thả xuống (`Khối 1` .. `Khối 5`) | Bắt buộc | Không để gõ tự do tránh lệch chuỗi |
| 3 | Số đầu việc chuyên môn theo kế hoạch tuần | Số nguyên | Bắt buộc; xác thực ≥ 0 | Gom sinh hoạt khối, dự giờ, sinh hoạt CLB |
| 4 | Số đầu việc đã hoàn thành | Số nguyên | Bắt buộc; xác thực ≥ 0 | So chéo với câu 3 tại bảng tính |
| 5 | Tiến độ cập nhật nhận xét thường xuyên học bạ số của khối (%) | Số nguyên | Bắt buộc; xác thực từ 0 đến 100 | Chỉ báo cáo tỷ lệ tổng hợp của khối, không nhập nhận xét từng học sinh (TT 27/2020 sửa đổi bởi TT 89/2026) |
| 6 | Vướng mắc cần Ban Giám hiệu hỗ trợ | Đoạn | Không bắt buộc | Không ghi họ tên học sinh hay phụ huynh |

**2. Bảng phản hồi tuần T18 có cột kiểm tra lỗi và trùng**

Công thức tại ô `H2`:
```
=IF(E2>D2;"LỖI: hoàn thành > kế hoạch";IF(COUNTIFS(B:B;B2;C:C;C2)>1;"TRÙNG: khối nộp hơn 1 lần";""))
```

| Dòng | Dấu thời gian | Tuần (B) | Tổ khối (C) | Kế hoạch (D) | Hoàn thành (E) | Tiến độ nhận xét học bạ (F) | Vướng mắc (G) | Kiểm tra (H) | Trạng thái xử lý |
|---|---|---|---|---:|---:|---:|---|---|---|
| 2 | 13/03 14:15 | T18 | Khối 1 | 8 | 7 | 92% | Thiếu 1 loa phòng dạy Tiếng Việt lớp 1B | | Giữ tính tổng |
| 3 | 13/03 15:02 | T18 | Khối 2 | 9 | 8 | 88% | Không | | Giữ tính tổng |
| 4 | 13/03 15:10 | T18 | Khối 3 | 10 | 7 | 75% | Chưa kịp tổng hợp lớp 3C | `TRÙNG: khối nộp hơn 1 lần` | Loại khỏi tổng sau khi xác nhận với Tổ trưởng khối 3 |
| 5 | 13/03 15:42 | T18 | Khối 3 | 10 | 8 | 85% | Đã bổ sung lớp 3C; cần hỗ trợ lỗi đồng bộ học bạ số | `TRÙNG: khối nộp hơn 1 lần` | Giữ bản mới này (đánh dấu bản dòng 4 sang trạng thái `BoQua` ở cột lọc) |
| 6 | 13/03 15:55 | T18 | Khối 4 | 7 | 6 | 90% | Không | | Giữ tính tổng |

**3. Trang tổng hợp tuần T18 (tính trên dữ liệu đã xử lý dòng trùng)**

| Hạng mục | Kết quả | Công thức sử dụng | Ghi chú mẫu số |
|---|---|---|---|
| Số tổ khối đã nộp | `4` | `=COUNTUNIQUE(FILTER(PhanHoi!C:C;PhanHoi!B:B=B1;PhanHoi!I:I="HopLe"))` | Khối 1, 2, 3, 4 |
| Tổng số tổ khối | `5` | `=COUNTA(DanhMucKhoi!A2:A6)` | 5 khối 1–5 |
| Tỷ lệ nộp đúng hạn | `80,0%` | `=B3/B4` | `4/5` khối |
| Tổ khối chưa nộp | `Khối 5` | `=FILTER(DanhMucKhoi!A2:A6;COUNTIFS(PhanHoi!B:B;B1;PhanHoi!C:C;DanhMucKhoi!A2:A6;PhanHoi!I:I;"HopLe")=0)` | Chưa có dữ liệu, không quy về 0 |
| Tổng đầu việc kế hoạch (4 khối đã nộp) | `34` | `=SUMIFS(PhanHoi!D:D;PhanHoi!B:B;B1;PhanHoi!I:I;"HopLe")` | Mẫu số chỉ gồm 4 khối đã nộp |
| Tổng đầu việc hoàn thành | `29` | `=SUMIFS(PhanHoi!E:E;PhanHoi!B:B;B1;PhanHoi!I:I;"HopLe")` | Đã loại dòng trùng của Khối 3 |
| Tỷ lệ hoàn thành đầu việc | `85,3%` | `=B7/B6` | `29/34` đầu việc trên `4/5` khối đã nộp |
| Tiến độ nhận xét học bạ (4 khối đã nộp) | `88,8%` (trung bình 4 khối) | `=AVERAGEIFS(PhanHoi!F:F;PhanHoi!B:B;B1;PhanHoi!I:I;"HopLe")` | Khối 3 thấp nhất (85%) do lỗi đồng bộ cần GV CNTT hỗ trợ |

**4. Bản nháp nhận xét bằng AI Mức 1 (câu lệnh `p-r02`) và đối chiếu sửa tay của PHT A**

PHT A chỉ dán 8 dòng bảng tổng hợp phía trên (hoàn toàn không có tên giáo viên, không có tên học sinh) vào câu lệnh `p-r02`.

- *Bản nháp gợi ý từ câu lệnh `p-r02` (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):*
  "Tuần T18, toàn trường hoàn thành 85,3% đầu việc và 88,8% tiến độ học bạ. Khối 5 chưa nộp báo cáo nên bị xếp cuối tuần này. Đề nghị sửa loa phòng lớp 1B và hỗ trợ Khối 3 đồng bộ học bạ số."
- *Đối chiếu và chỉnh sửa của PHT A trước khi trình Hiệu trưởng:*
  1. Bổ sung đầy đủ mẫu số (`29/34 đầu việc trên 4/5 khối đã nộp`, `tiến độ học bạ tính trên 4 khối đã nộp`) vì bản nháp bỏ sót mẫu số.
  2. Xóa cụm từ "nên bị xếp cuối tuần này" đối với Khối 5 vì quy tắc của trường không dùng báo cáo tuần để xếp hạng tổ/cá nhân; thay bằng "Khối 5 chưa nộp đúng hạn 16:00 thứ Sáu, PHT A liên hệ tìm nguyên nhân và nhận báo cáo bổ sung vào sáng thứ Hai".

**Bản tin tuần T18 chính thức (PHT A duyệt nội dung, Hiệu trưởng ký phát hành nội bộ sáng 16/03/2027):**
> Báo cáo tuần T18 (Trường Tiểu học Kim Đồng – hư cấu): 4/5 tổ khối đã nộp đúng hạn (80,0%); Khối 5 chưa nộp, PHT A đôn đốc bổ sung trước 09:00 ngày 16/03. Tỷ lệ hoàn thành công việc đạt 85,3% (29/34 đầu việc trên 4 khối đã nộp). Tiến độ cập nhật nhận xét thường xuyên học bạ điện tử đạt trung bình 88,8% trên 4 khối đã nộp. Hành động tuần T19: nhân viên thiết bị kiểm tra loa lớp 1B ngày 16/03; GV phụ trách CNTT hỗ trợ Khối 3 xử lý lỗi đồng bộ học bạ số trước ngày 18/03. Người duyệt: Hiệu trưởng.

**5. SOP 7 bước và số đo hiệu quả**

| Bước | Hoạt động | R | A | Hạn | Ngoại lệ & kiểm soát |
|---|---|---|---|---|---|
| 1 | Cập nhật mã tuần mới ở ô `B1` trang tổng hợp | PHT A | PHT A | Thứ Hai | Kiểm tra khóa miền `@example.edu.vn` |
| 2 | 5 tổ trưởng khối điền Google Biểu mẫu | 5 tổ trưởng | Tổ trưởng | 16:00 thứ Sáu | Nếu cần sửa số, báo PHT trước khi nộp lại để tránh trùng |
| 3 | Kiểm tra cột `H` (`LỖI` / `TRÙNG`) | PHT A | PHT A | 16:30 thứ Sáu | Gọi tổ trưởng xác nhận bản giữ lại, đánh dấu `BoQua` dòng cũ |
| 4 | Nhắc tổ khối chưa nộp | PHT A | PHT A | 17:00 thứ Sáu | Giữ nguyên trạng thái thiếu, không nhập 0 |
| 5 | Dùng `p-r02` tạo bản nháp nhận xét, đối chiếu từng số và sửa câu chữ | PHT A | PHT A | 08:00 thứ Hai | Tuyệt đối không dán dữ liệu cá nhân vào AI |
| 6 | Trình Hiệu trưởng duyệt và gửi PDF vào kênh nội bộ | PHT A | Hiệu trưởng | 09:00 thứ Hai | Không cài tự động gửi |
| 7 | Cập nhật bảng đo thời gian tổng hợp | PHT A | PHT A | 09:30 thứ Hai | Lưu lịch sử phiên bản bảng tính |

Baseline đo trước áp dụng: tuần T16 mất `115 phút`, tuần T17 mất `105 phút` (đều phải nhập lại 5 lần từ tin nhắn). Tuần T18 sau khi áp dụng Playbook M04: tổng thời gian còn `32 phút`, `0` lần nhập lại, phát hiện và xử lý `1` ca nộp trùng của Khối 3 trước khi phát hành.

## 3. Vì sao mẫu này đạt

Sản phẩm đạt trọn vẹn mức 3 (Tốt) theo rubric của Playbook M04. Về tính đúng, mẫu xử lý chuẩn xác ca nộp trùng 2 lần (Ca kiểm thử 5 của bài) bằng cột đánh dấu lọc trước khi dùng `SUMIFS`, đồng thời giữ nguyên Khối 5 ở danh sách chưa nộp và ghi đủ mẫu số cho mọi tỷ lệ. Về ứng dụng AI an toàn (Mức 1), PHT chỉ đưa bảng tổng hợp ẩn danh vào `p-r02`, chỉ rõ 2 lỗi của bản nháp (thiếu mẫu số và dùng lời văn mang tính xếp hạng) và chỉnh sửa triệt để trước khi trình duyệt. Đặc thù tiểu học thể hiện sát thực tế qua chỉ tiêu tiến độ nhận xét học bạ số theo khối, tuân thủ tinh thần TT 27/2020 (đã được TT 89/2026 sửa đổi) và Luật 91/2025. Để vượt yêu cầu hơn nữa, nhà trường có thể mở rộng biểu mẫu tương tự cho báo cáo tiến độ bàn giao chất lượng giữa kỳ.

## 4. Điều chỉnh cho trường của bạn

Trường tiểu học có nhiều tổ chuyên biệt (như Tổ Năng khiếu gồm Âm nhạc, Mỹ thuật, Thể dục, Tin học, Tiếng Anh) chỉ cần thêm tên tổ vào trang `DanhMucKhoi` và danh sách thả xuống ở câu 2, công thức tính mẫu số sẽ tự mở rộng từ 5 lên 6 tổ. Nếu nhà trường không muốn sử dụng AI ở bước 5, PHT hoàn toàn có thể tự viết đoạn tổng kết 4 dòng dựa trực tiếp vào trang `TongHop`. Với giáo viên lớn tuổi chưa quen thao tác trên điện thoại, tổ trưởng khối hoặc PHT hướng dẫn 1:1 theo kịch bản 15 phút ở mục 9 của bài để họ tự điền một lần thay vì điền hộ.
