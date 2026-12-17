---
id: smp-ld-plc-va-pilot-30-60-90--thcs
lessonId: ld-plc-va-pilot-30-60-90
level: THCS
title: "Kế hoạch pilot 30–60–90 và sổ PLC biểu mẫu báo cáo tuần – Trường THCS Minh Họa"
productType: "Phiếu phản biện PLC + Nhật ký phiên bản + Kế hoạch pilot 30–60–90 + Báo cáo ngày 90 theo tổ (P7)"
summary: "Sản phẩm nộp vào P7 của Trường THCS Minh Họa (hư cấu), gồm hồ sơ phản biện và quản lý phiên bản biểu mẫu báo cáo tuần không nhập lại (Lab L04), kế hoạch thí điểm 30–60–90 ở Tổ B đối chiếu Tổ D và báo cáo ngày 90 theo tổ không xếp hạng."
sessionIds: [b7]
portfolioId: P7
aiLevel: 2
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 20 lớp, 760 học sinh, 45 giáo viên"
roles: [HT, PHT, TTCM, GV]
legalRefs:
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt18-2026
    article: "miền 6: trí tuệ nhân tạo"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: qd4725-2022
reviewChecklist:
  - "Biểu mẫu báo cáo tuần v1.0 qua phản biện rubric 4 tiêu chí bởi người khác tác giả và có nhật ký nâng cấp lên v1.1 giữ nguyên tác giả gốc."
  - "Có baseline 2 tuần (12 lượt đo mỗi tổ), công thức tính thời gian trung vị, số lần nhập lại và có Tổ D làm tổ đối chiếu."
  - "Quy tắc quyết định mốc ngày 30 và ngày 90 viết trước ngày 1, ghi rõ chỉ tiêu −20% chỉ là ví dụ và có điều kiện dừng."
  - "Ghi nhận trung thực sự kiện bất thường tuần kiểm tra giữa kỳ mà không tự ý xóa số đo."
  - "Báo cáo ngày 90 tổng hợp theo tổ, gộp tổ nhỏ dưới 3 GV (Tổ C), không xếp hạng công khai và phân biệt tương quan với tác động."
commonMistakes:
  - "Đổi tên tác giả biểu mẫu khi chỉ sửa vài ô rồi gửi lại vào nhóm nhắn tin chung của trường."
  - "Tuyên bố thí điểm thất bại ở ngày 30 vì mức giảm 18,4% thấp hơn chỉ tiêu ví dụ 20%."
  - "Đăng bảng xếp hạng các tổ ứng dụng AI lên bảng tin trường gây tâm lý đối phó và né tránh."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, có dùng trợ lý soạn thảo (Mức 2) để lập khung kế hoạch pilot rồi Phó hiệu trưởng và TTCM xóa lời hứa kết quả và bổ sung dữ liệu đo thực tế giả lập."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu) ở xã Hòa Bình có 20 lớp, 760 học sinh và 45 giáo viên chia thành 5 tổ chuyên môn A, B, C, D, E (trong đó Tổ C chỉ có 2 giáo viên, Tổ E chưa có máy tính dùng chung tại phòng tổ). Trước đây, nhóm nhắn tin nội bộ của trường tồn tại hơn 20 tệp "mẫu báo cáo tuần", không ai phân biệt được bản mới nhất; bản biểu mẫu tốt do GV A (Tổ B) thiết kế bị người khác chỉnh một dòng rồi gửi lại dưới tên mình; đồng thời việc áp dụng đồng loạt cho cả 5 tổ và đăng bảng xếp hạng tổ khiến Tổ E nản lòng xin rút khỏi sinh hoạt chung.

Hiệu trưởng yêu cầu Phó hiệu trưởng (PHT A) cùng Tổ trưởng Tổ B lập lại kỷ luật PLC và chạy thí điểm có kiểm soát theo lộ trình 30–60–90 ngày cho "Biểu mẫu báo cáo tuần không nhập lại" (xây dựng từ Lab L04) tại Tổ B (6 giáo viên), đối chiếu với Tổ D (6 giáo viên) và theo dõi tổng hợp theo tổ trên nguyên tắc của Lab L09. Toàn bộ số liệu dưới đây là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P7 – QUẢN TRỊ KHO MẪU PLC VÀ THÍ ĐIỂM 30–60–90 NGÀY BIỂU MẪU BÁO CÁO TUẦN**
Trường THCS Minh Họa (hư cấu) · Đơn vị thí điểm: Tổ B (6 GV) · Đơn vị đối chiếu: Tổ D (6 GV) · Người lập: PHT A & TTCM Tổ B · Ngày lập: 17/12/2026

### Phần A. Phiếu phản biện mẫu trên PLC và sổ phiên bản

**Tên tệp chuẩn hóa:** `baocaotuan_v1.0_ToB.xlsx` (lưu tại thư mục PLC nội bộ; không phát hành chính thức qua nhóm chat, chỉ gửi đường dẫn thư mục).
**Tác giả gốc:** GV A (Tổ B) · **Người phản biện (khác tác giả):** TTCM Tổ A (GV E) · **Ngày phản biện:** 11/12/2026.

| Tiêu chí phản biện theo rubric (0–3) | Mức đạt | Minh chứng kiểm tra trực tiếp trên tệp | Đề nghị chỉnh sửa |
|---|---|---|---|
| 1. Giảm thao tác nhập lại dữ liệu | 3 | Công thức tự kéo sĩ số và chuyên cần sang trang tổng hợp, không gõ lại | Giữ nguyên |
| 2. Không chứa dữ liệu cá nhân học sinh | 3 | Chỉ tổng hợp số liệu cấp lớp (sĩ số, số lượt vắng, tiến độ dạy), không tên HS | Giữ nguyên |
| 3. Rõ ràng hướng dẫn và khóa công thức | 2 | Các ô công thức đã khóa, nhưng 2 ô "Ghi chú chuyên môn" và "Kiến nghị tuần" có nội dung trùng nhau | Đánh dấu theo dõi ở giai đoạn 30 ngày để gộp lại ở bản v1.1 |
| 4. Khả năng in hoặc điền bản giấy dự phòng | 2 | In vừa 1 trang A4 ngang cho tổ chưa có máy tính chung | Tăng độ rộng cột ghi chú thêm 15% |

**Quyết định đăng PLC:** Chấp thuận đăng bản `v1.0` (4/4 tiêu chí đạt từ mức 2 trở lên).

**Sổ nhật ký phiên bản (lưu kèm thư mục PLC):**

| Phiên bản | Ngày | Tác giả gốc | Người góp ý / duyệt đăng | Thay đổi cụ thể | Trạng thái |
|---|---|---|---|---|---|
| v1.0 | 14/12/2026 | GV A (Tổ B) | Phản biện: GV E; duyệt đăng: PHT A | Phát hành bản đầu tiên cho pilot 30 ngày ở Tổ B | Lưu trữ, ngừng dùng từ 20/01/2027 |
| v1.1 | 20/01/2027 | GV A (Tổ B) | Góp ý: GV C, GV D (Tổ B); duyệt nhanh: GV E | Bỏ 2 ô nhập trùng giữa ghi chú và kiến nghị, mở rộng cột in A4 | Bản hiện hành |

### Phần B. Kế hoạch pilot 30–60–90 ngày và quy tắc quyết định viết trước

TTCM Tổ B dùng khung câu lệnh `p-ld-plc-va-pilot-30-60-90` (chỉ đưa số tổng hợp theo tổ, không nhập mã hay tên từng giáo viên) để soạn nháp khung kế hoạch.

**Đoạn nháp do trợ lý soạn thảo gợi ý** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
> "Mục tiêu bắt buộc: cam kết giảm tối thiểu 50% thời gian làm báo cáo tuần ngay trong tháng đầu tiên và xếp hạng mức độ tuân thủ của từng giáo viên trong tổ."

**Phần TTCM Tổ B và PHT A đã sửa:** Xóa hoàn toàn lời hứa "cam kết giảm 50%" và yêu cầu xếp hạng giáo viên; thay bằng chỉ tiêu ví dụ giảm 20% thời gian trung vị, chỉ báo cáo tổng hợp theo tổ và áp dụng quy tắc gộp tổ nhỏ (Tổ C có 2 GV sẽ gộp với Tổ A khi tổng hợp số liệu cấp trường).

- **Đo baseline (2 tuần trước ngày 1):** Cả Tổ B (6 GV) và Tổ D (6 GV) in phiếu đo giấy, ghi giờ bắt đầu – giờ kết thúc và số lần phải nhập lại thông tin giống nhau ngay khi làm báo cáo tuần theo cách cũ (12 lượt đo/tổ trong 2 tuần). Phiếu ghi mã nội bộ trong tổ, lưu thư mục phân quyền theo Điều 3 Luật 91/2025 và Điều 4 khoản 2 NĐ 356/2025.
- **Công thức chỉ số (chỉ tiêu là ví dụ tham chiếu):**
  1. *Thời gian trung vị một báo cáo (phút):* Trung vị 12 lượt đo mỗi kỳ. Chỉ tiêu ví dụ: giảm 20% so với baseline (tương ứng `38 × 0,8 = 30,4 phút` đối với Tổ B).
  2. *Số lần nhập lại trung bình (lần/báo cáo):* `(Tổng số lần gõ lại thông tin đã có) / (12 lượt đo)`.
  3. *Tỉ lệ GV đánh giá "dễ làm hơn":* `(Số GV chọn dễ hơn trong khảo sát ẩn danh cuối kỳ) / (6 GV Tổ B)`.
- **Quy tắc quyết định viết trước ngày 1:**
  - *Mốc ngày 30 (Quyết định 1):* Nếu thời gian giảm từ 10% trở lên (kể cả chưa chạm mốc ví dụ 20%), số lần nhập lại giảm và không có sự cố dữ liệu → chuyển sang giai đoạn 31–60 (coaching 1:1 cho GV còn chậm, sửa mẫu thành v1.1). *Điều kiện dừng:* nếu thời gian tăng thêm so với baseline hoặc phát sinh sai lệch dữ liệu báo cáo.
  - *Mốc ngày 90 (Quyết định 3):* Chỉ nhân rộng khi Tổ B cải thiện vượt trội so với Tổ D trên cả 2 chỉ số, không có sự cố và ít nhất 4/6 GV đồng thuận tiếp tục dùng.

### Phần C. Bảng số liệu 3 mốc và báo cáo ngày 90 (dữ liệu giả lập)

Sự kiện bất thường đã ghi chú trên phiếu đo: Tuần 3 trùng kỳ kiểm tra giữa kỳ nên thời gian lập báo cáo tăng 6 phút ở cả hai tổ; nhóm giữ nguyên số đo và ghi rõ lý do thay vì loại bỏ số liệu.

| Chỉ số (mỗi kỳ 12 lượt đo = 6 GV × 2 tuần) | Tổ B baseline | Tổ B ngày 30 | Tổ B ngày 90 | Tổ D baseline | Tổ D ngày 30 | Tổ D ngày 90 |
|---|---|---|---|---|---|---|
| Thời gian trung vị (phút/báo cáo) | 38 | 31 | 29 | 41 | 39 | 40 |
| Mức thay đổi so với baseline | – | −18,4% | −23,7% | – | −4,9% | −2,4% |
| Số lần nhập lại trung bình (lần/báo cáo) | 3,0 | 1,0 | 0,5 | 3,2 | 3,1 | 3,0 |

*Quyết định tại ngày 30:* Tổ B đạt 31 phút (−18,4%, thấp hơn chỉ tiêu ví dụ 20% một chút), không kết luận thất bại mà tuân thủ đúng quy tắc viết trước: chuyển sang giai đoạn 31–60, hỗ trợ 1:1 và phát hành bản `v1.1` bỏ 2 ô trùng.

**Báo cáo ngày 90 (gửi Hiệu trưởng – theo tổ, không xếp hạng):**
> Tổ B đã hoàn thành 90 ngày thí điểm biểu mẫu báo cáo tuần v1.1 (tác giả gốc GV A; góp ý GV C, GV D). Thời gian trung vị giảm từ 38 xuống 29 phút (−23,7%, cỡ mẫu 12 lượt/kỳ), trong khi Tổ D đối chiếu làm theo cách cũ giảm 2,4%. Số lần nhập lại trung bình giảm từ 3,0 xuống 0,5 lần mỗi báo cáo và 5/6 GV Tổ B chọn mức "dễ làm hơn". Chênh lệch rõ giữa Tổ B và Tổ D cho thấy biểu mẫu mới có khả năng đã góp phần cải thiện quy trình; tuy vậy cỡ mẫu còn nhỏ (12 lượt/kỳ) nên chưa đủ cơ sở để khẳng định tác động tuyệt đối. Đề xuất: nhân rộng bản v1.1 sang Tổ A và Tổ C (gộp số đo Tổ C với Tổ A khi báo cáo vì Tổ C có 2 GV), tiếp tục đo 30 ngày; với Tổ E chưa có máy tính chung, cấp bản in giấy chuẩn hóa và hỗ trợ nhập tổng hợp cuối tuần. GV Tổ B đã đọc và thống nhất nội dung báo cáo ngày 16/03/2027. Hiệu trưởng duyệt: (chờ ký).

## 3. Vì sao mẫu này đạt

Hồ sơ đạt trọn vẹn cả 4 tiêu chí ở mức "tốt" theo rubric bài `ld-plc-va-pilot-30-60-90`. Về baseline và mẫu đo, mẫu ghi đủ 2 tuần baseline cùng phương pháp với kỳ sau, có công thức và mẫu số rõ ràng (12 lượt đo = 6 GV × 2 tuần), có Tổ D làm đối chiếu và ghi nhận trung thực tuần kiểm tra giữa kỳ là sự kiện bất thường. Về quy tắc quyết định, mẫu bỏ sạch câu hứa giảm 50% của AI, xác định rõ −20% là chỉ tiêu ví dụ và xử lý chuẩn xác tình huống ngày 30 (−18,4%) bằng cách chuyển sang coaching và sửa bản v1.1 thay vì dừng vội hay nhân rộng sớm. Về phản biện và tác giả, bản v1.0 do TTCM Tổ A phản biện độc lập, nhật ký v1.1 giữ nguyên tác giả gốc GV A và ghi rõ người góp ý, bản cũ được lưu trữ rõ ngày ngừng dùng. Về báo cáo theo tổ, không có số liệu cá nhân hay bảng xếp hạng, đã có phương án gộp Tổ C (2 GV) và nêu rõ câu phân biệt tương quan với tác động.

## 4. Điều chỉnh cho trường của bạn

Nếu giữa giai đoạn 31–60 phần mềm quản lý nhà trường thay đổi giao diện hoặc thêm cột báo cáo mới, TTCM ghi nhận sự kiện vào phiếu đo, lùi mốc đánh giá thêm 2 tuần và không trộn lẫn số liệu trước – sau thời điểm thay đổi. Với tổ chuyên môn thiếu thiết bị như Tổ E, không bắt buộc bỏ qua thí điểm mà sử dụng biểu mẫu in A4 đã kiểm duyệt kèm phiếu đo giấy, tổ trưởng tổng hợp số liệu cấp tổ vào cuối tuần. Lưu ý các chỉ số pilot chỉ dùng cho cải tiến quản trị nội bộ theo tinh thần Điều 21 khoản 4 TT 15/2026 (hồ sơ điện tử là chủ yếu), không thay thế cho việc đối chiếu phụ lục gốc của QĐ 4725/QĐ-BGDĐT khi tự đánh giá chuyển đổi số.
