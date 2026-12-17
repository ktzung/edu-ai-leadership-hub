---
id: smp-ld-plc-va-pilot-30-60-90--th
lessonId: ld-plc-va-pilot-30-60-90
level: TH
title: "Hồ sơ PLC và pilot 30–60–90 bộ phiếu ba mức hỗ trợ – Trường Tiểu học Bình Minh"
productType: "Phiếu phản biện rubric + Nhật ký phiên bản + Kế hoạch pilot 30–60–90 + Báo cáo ngày 90 theo khối (P7)"
summary: "Sản phẩm nộp vào P7 của Trường Tiểu học Bình Minh (hư cấu), thiết lập thư mục PLC cho bộ phiếu phân hóa ba mức môn Toán và chạy pilot 30–60–90 ngày tại Khối 4 đối chiếu với Khối 5 kèm quy tắc quyết định và báo cáo không xếp hạng."
sessionIds: [b7]
portfolioId: P7
aiLevel: 2
school: "Trường Tiểu học Bình Minh, xã Sơn Lâm (hư cấu), 18 lớp, 610 học sinh, 31 giáo viên"
roles: [HT, PHT, TTCM, GV]
legalRefs:
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
  - id: tt18-2026
    article: "miền 6: trí tuệ nhân tạo"
  - id: tt27-2020
  - id: tt89-2026
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: qd4725-2022
reviewChecklist:
  - "Kho PLC chỉ đăng phiếu phân hóa trống và ví dụ giả lập, không đăng ảnh vở hay bài làm có tên học sinh tiểu học."
  - "Mẫu được phản biện chéo theo rubric 4 tiêu chí bởi tổ trưởng khối khác và có nhật ký nâng cấp từ v1.0 lên v1.1."
  - "Kế hoạch pilot có mốc baseline 2 tuần, công thức tính chỉ số kèm mẫu số 40 vở/kỳ và quy tắc dừng viết trước ngày 1."
  - "Không dùng lời hứa tăng tỉ lệ hoàn thành tốt hay xếp hạng thi đua giữa các lớp, các giáo viên."
  - "Báo cáo ngày 90 trình bày theo cấp khối, tách bạch tương quan và tác động, có xác nhận của giáo viên khối pilot."
commonMistakes:
  - "Đưa bài làm chụp từ vở thật của học sinh lớp 4 lên thư mục PLC dùng chung làm ví dụ minh họa."
  - "Áp dụng đồng loạt bộ phiếu mới cho cả 5 khối từ tuần đầu tiên mà chưa thử nghiệm và chỉnh sửa ở một khối."
  - "Dùng kết quả kiểm tra cuối kỳ của học sinh để tuyên bố mẫu phiếu mới giúp nâng thành tích toàn trường."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, có sử dụng trợ lý soạn thảo (Mức 2) để gợi ý danh sách chỉ số pilot rồi Phó hiệu trưởng rà soát, bỏ lời cam kết và bổ sung mẫu số cụ thể."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Bình Minh (hư cấu) ở xã Sơn Lâm có 18 lớp, 610 học sinh và 31 giáo viên; riêng Khối 4 có 4 lớp (142 học sinh) và Khối 5 có 4 lớp (138 học sinh). Sau khi tập huấn về dạy học phân hóa và phản hồi học tập, nhiều giáo viên chủ nhiệm tự tạo phiếu bài tập rồi gửi rải rác trên nhóm Zalo trường. Một số phiếu vẫn để tiêu đề phân loại "Nhóm giỏi – Nhóm yếu", một số phiếu in bị lỗi định dạng nhưng không ai biết nên hỏi ai để sửa, còn người mất công soạn bộ phiếu tốt lại không được ghi tên.

Ban giám hiệu thống nhất giao Tổ trưởng Khối 4 (TTCM B) phối hợp Phó hiệu trưởng (PHT A) xây dựng quy trình đăng mẫu trên PLC có phản biện và triển khai pilot 30–60–90 ngày cho "Bộ khung phiếu 3 mức hỗ trợ cùng yêu cầu cần đạt (môn Toán)" tại Khối 4 (6 giáo viên gồm 4 GVCN và 2 GV bộ môn ghép tổ), lấy Khối 5 làm khối đối chiếu. Toàn bộ số liệu bên dưới là dữ liệu giả lập; việc đánh giá học sinh vẫn tuân thủ TT 27/2020 đã được sửa đổi bởi TT 89/2026, không giao nhận xét chính thức cho AI.

## 2. Sản phẩm mẫu

**HỒ SƠ P7 – VẬN HÀNH PLC VÀ PILOT 30–60–90 NGÀY CHO BỘ PHIẾU PHÂN HÓA BA MỨC**
Trường Tiểu học Bình Minh (hư cấu) · Đơn vị pilot: Khối 4 (6 GV) · Khối đối chiếu: Khối 5 (6 GV) · Ngày lập: 17/12/2026

### Phần A. Kết quả phản biện mẫu trên PLC và sổ quản lý phiên bản

**Tệp mẫu đề xuất đăng PLC:** `khung_phieu_3_muc_toan_v1.0_Khoi4.docx` (chỉ chứa khung phiếu trống, ví dụ giả lập bằng mã `HS_DEMO` và bảng hướng dẫn đặt tên theo nhiệm vụ; không chứa bài làm thật hay thông tin học sinh).
**Tác giả gốc:** GV C (Lớp 4B) · **Người phản biện độc lập:** TTCM Khối 3 (GV E) · **Ngày phản biện:** 11/12/2026.

| Tiêu chí chấm phản biện (0–3) | Điểm | Minh chứng quan sát trên tệp | Khuyến nghị sửa chữa |
|---|---|---|---|
| 1. Giữ đúng một yêu cầu cần đạt chung | 3 | Đầu cả 3 phiếu đều in chung 1 dòng mục tiêu bám CT GDPT 2018 | Giữ nguyên |
| 2. Không dán nhãn học sinh, có lối ra chuyển mức | 2 | Đặt tên Phiếu Đồ dùng – Phiếu Gợi ý – Phiếu Mở rộng, nhưng chưa có dòng hướng dẫn chuyển phiếu | Thêm khung 2 dòng "Khi xong câu 2, em nhận tiếp phiếu…" ở cuối phiếu 1 và 2 |
| 3. An toàn dữ liệu học sinh & pháp lý | 3 | Dùng mã HS_DEMO, không ảnh học sinh, có dòng nhắc AI không viết nhận xét định kỳ | Giữ nguyên |
| 4. Dễ in đen trắng trên khổ A4 | 2 | Bảng hình vẽ dùng nền màu xám đậm, in máy laser đen trắng bị tối | Chuyển sang nền trắng, viền nét liền đậm |

**Kết luận phản biện:** Đạt chuẩn đăng lên thư mục PLC sau khi bổ sung 2 chỉnh sửa nhỏ.

**Nhật ký phiên bản tại thư mục PLC trường (phân quyền chỉ xem cho các khối khác, quyền sửa cho tác giả và tổ duyệt):**

| Phiên bản | Ngày cập nhật | Tác giả gốc | Người góp ý / kiểm tra | Mô tả thay đổi | Trạng thái |
|---|---|---|---|---|---|
| v1.0 | 14/12/2026 | GV C | Phản biện: GV E | Bản phát hành thử nghiệm 30 ngày cho Khối 4 | Lưu trữ, ngừng dùng từ 22/01/2027 |
| v1.1 | 22/01/2027 | GV C | Góp ý: GV A, GV D (Khối 4); duyệt: TTCM B | Đổi nền trắng dễ in đen trắng, thêm khung chuyển mức cuối phiếu, rút ngắn phần hướng dẫn cho học sinh dễ đọc | Bản đang áp dụng |

### Phần B. Thiết kế pilot 30–60–90 ngày và bộ quy tắc quyết định

TTCM B sử dụng khung câu lệnh `p-ld-plc-va-pilot-30-60-90` để dự thảo danh mục chỉ số và rủi ro.

**Đoạn văn nháp từ trợ lý soạn thảo** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
> "Áp dụng bộ phiếu ba mức hỗ trợ sẽ đảm bảo tăng 30% tỉ lệ học sinh đạt mức Hoàn thành tốt môn Toán cuối học kỳ và giúp lớp 4B dẫn đầu thi đua khối."

**Nội dung PHT A và TTCM B đã chỉnh sửa:** Xóa bỏ cam kết tăng tỉ lệ Hoàn thành tốt và xóa câu so sánh thi đua lớp 4B; thay bằng chỉ số quá trình đo trực tiếp trên vở làm lại của học sinh và thời gian soạn phiếu của giáo viên theo cấp khối.

- **Giai đoạn Baseline (2 tuần trước ngày 1):** Mỗi tuần, 4 GVCN Khối 4 và 4 GVCN Khối 5 tự ghi thời gian soạn bộ bài tập luyện tập môn Toán (8 lượt đo/khối trong 2 tuần). Đồng thời, TTCM chọn ngẫu nhiên 10 vở/lớp (tổng mẫu số 40 vở/khối) có ghi phản hồi ba phần để đếm số em thực sự làm lại đúng ở lượt sửa tiếp theo.
- **Các chỉ số theo dõi (chỉ tiêu nêu chỉ mang tính ví dụ định hướng):**
  1. *Tỉ lệ học sinh làm lại đúng sau phản hồi:* `(Số vở học sinh làm lại đúng) / (40 vở có phản hồi được chọn ngẫu nhiên trong khối)`. Chỉ tiêu ví dụ: tăng thêm tối thiểu 10 vở trên mẫu 40 vở sau 90 ngày.
  2. *Thời gian trung vị soạn bộ phiếu 3 mức mỗi tuần (phút):* Trung vị trên 8 lượt đo/kỳ. Chỉ tiêu ví dụ: giảm khoảng 15–20% so với baseline.
  3. *Tỉ lệ hoàn thành sinh hoạt đồng đẳng 15 phút:* `(Số buổi họp đủ cấu trúc 5–5–5) / (8 tuần)`.
- **Quy tắc quyết định viết trước ngày 1:**
  - *Tại ngày 30:* Nếu thời gian soạn phiếu không tăng quá 5 phút so với baseline, không phát sinh phản ánh tiêu cực từ phụ huynh về dán nhãn nhóm và có ít nhất 3/4 buổi đồng đẳng → sang giai đoạn 31–60 (hỗ trợ 1:1 cho GV còn vướng, nâng cấp lên v1.1). *Điều kiện dừng:* nếu xuất hiện việc chép nhận xét AI thẳng vào sổ đánh giá hoặc giáo viên quá tải quá 25% thời gian chuẩn bị.
  - *Tại ngày 90:* Chỉ nhân rộng sang Khối 3 và Khối 5 khi Khối 4 cải thiện rõ rệt hơn Khối 5 trên cả 2 chỉ số chính, duy trì đủ 8/8 buổi đồng đẳng và được tối thiểu 5/6 GV Khối 4 đồng thuận giữ lại.

### Phần C. Dữ liệu theo dõi 90 ngày và báo cáo tổng kết theo khối (giả lập)

Ghi chú sự kiện bất thường: Tuần 6 Khối 4 có lịch kiểm tra giữa kỳ nên tạm dừng phát phiếu phân hóa 1 tuần; nhóm giữ nguyên số liệu thực tế của các tuần còn lại và cộng thêm 1 tuần đo bù để đủ 8 lượt đo.

| Chỉ số theo khối | Khối 4 (baseline) | Khối 4 (ngày 30) | Khối 4 (ngày 90) | Khối 5 đối chiếu (baseline) | Khối 5 (ngày 30) | Khối 5 (ngày 90) |
|---|---|---|---|---|---|---|
| Số vở HS làm lại đúng sau phản hồi (mẫu 40 vở) | 19/40 (47,5%) | 27/40 (67,5%) | 32/40 (80,0%) | 20/40 (50,0%) | 21/40 (52,5%) | 22/40 (55,0%) |
| Thời gian trung vị soạn bộ phiếu/tuần (phút, 8 lượt/kỳ) | 52 | 43 (−17,3%) | 38 (−26,9%) | 50 | 49 (−2,0%) | 48 (−4,0%) |
| Số buổi đồng đẳng 15 phút hoàn thành | – | 4/4 buổi | 8/8 buổi | – | Không áp dụng | Không áp dụng |

**Báo cáo ngày 90 (gửi Hiệu trưởng – không kèm số từng lớp hay từng GV):**
> Trong 90 ngày, Khối 4 thí điểm bộ khung phiếu 3 mức hỗ trợ v1.1 (tác giả gốc GV C; góp ý GV A, GV D) kết hợp 8/8 buổi đồng đẳng 15 phút. Trên mẫu ngẫu nhiên 40 vở mỗi kỳ, số bài học sinh làm lại đúng sau phản hồi tăng từ 19/40 lên 32/40, trong khi Khối 5 đối chiếu tăng nhẹ từ 20/40 lên 22/40. Thời gian trung vị soạn bộ phiếu của Khối 4 giảm từ 52 xuống 38 phút (−26,9%; Khối 5 giảm 4,0%). Sự khác biệt này gợi ý quy trình dùng khung mẫu PLC và trao đổi đồng đẳng có liên quan tích cực tới kết quả; tuy nhiên hai khối học chương trình lớp khác nhau và cỡ mẫu 40 vở còn nhỏ nên chưa đủ để khẳng định quan hệ nhân quả tuyệt đối. Đề xuất: mở rộng áp dụng v1.1 sang Khối 3 và Khối 5 ở học kỳ tiếp theo, tiếp tục đo 30 ngày đầu. Toàn bộ 6 GV Khối 4 đã rà soát dự thảo báo cáo ngày 15/03/2027. Hiệu trưởng phê duyệt: (chờ ký).

## 3. Vì sao mẫu này đạt

Sản phẩm đáp ứng đầy đủ 4 nhóm yêu cầu của rubric bài `ld-plc-va-pilot-30-60-90`. Thứ nhất, thiết kế đo lường bài bản với 2 tuần baseline, mẫu số minh bạch (40 vở ngẫu nhiên, 8 lượt soạn phiếu), có Khối 5 làm đối chiếu và ghi chú rõ tuần kiểm tra giữa kỳ làm gián đoạn tiến độ. Thứ hai, không đưa ra cam kết kết quả mà xóa sạch lời hứa tăng tỉ lệ Hoàn thành tốt của AI, chỉ đặt chỉ tiêu ví dụ và viết sẵn điều kiện dừng trước ngày 1. Thứ ba, mẫu trên PLC qua phản biện độc lập bởi tổ trưởng Khối 3, ghi nhận đầy đủ tác giả gốc GV C và người góp ý trong nhật ký v1.0 → v1.1, đồng thời chỉ đăng phiếu trống và mã giả lập. Thứ tư, báo cáo ngày 90 giữ đúng nguyên tắc tổng hợp theo khối, không xếp hạng cá nhân hay lớp, phân biệt rành mạch tương quan với tác động và bám sát quy định TT 15/2026, TT 27/2020 (đã được sửa đổi bởi TT 89/2026) và Luật 91/2025.

## 4. Điều chỉnh cho trường của bạn

Ở các trường tiểu học miền núi có quy mô nhỏ (mỗi khối chỉ 1–2 lớp), gộp Khối 1–2–3 thành một tổ và Khối 4–5 thành một tổ để đảm bảo cỡ mẫu đủ lớn và không làm lộ số liệu riêng của từng giáo viên. Nếu trường chưa có máy in ổn định cho tất cả lớp, giáo viên có thể dùng khung v1.1 để chép đề mục 3 mức lên bảng phụ hoặc giấy A3 treo góc lớp thay vì in phiếu rời cho từng em. Các chỉ số đo trong pilot chỉ phục vụ cải tiến dạy học nội bộ, không dùng để thay thế việc tự đánh giá mức độ chuyển đổi số theo bộ chỉ số QĐ 4725/QĐ-BGDĐT (cần đối chiếu phụ lục gốc khi thực hiện).
