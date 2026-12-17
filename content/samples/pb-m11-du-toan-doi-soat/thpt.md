---
id: smp-pb-m11-du-toan-doi-soat--thpt
lessonId: pb-m11-du-toan-doi-soat
level: THPT
title: "Bộ dự toán Ngày hội STEM khối 11, đối soát chuyển khoản tự động từ học sinh và tách quyền – Trường THPT Sông Lam"
productType: "Bảng dự toán – thực chi + Bảng đối soát mã khoản + Bảng tách quyền + SOP"
summary: "Sản phẩm P2 hoàn chỉnh của một trường THPT hư cấu cho Ngày hội Hướng nghiệp – STEM khối 11 khi học sinh tự chuyển khoản, đối soát theo mã học sinh kết hợp mã khoản, tách quyền có ma trận thay thế và thuyết minh nháp qua AI ẩn danh."
sessionIds: [b2]
portfolioId: P2
aiLevel: 2
school: "Trường THPT Sông Lam, thị xã Cửa Nam (hư cấu), 30 lớp, 1.290 học sinh, 74 giáo viên"
roles: [HT, PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
reviewChecklist:
  - "Dự toán Ngày hội STEM có đủ số lượng, đơn giá, thành tiền, dự phòng và giải trình chênh lệch theo số học sinh tham gia thực tế."
  - "Công thức bảng tính tách được đồng thời mã học sinh và mã khoản STEM11 khi học sinh tự chuyển khoản."
  - "Phân loại đúng bốn trạng thái từng mã, liệt kê riêng giao dịch thiếu mã hoặc sai cú pháp mà không tự sửa số gốc."
  - "Bảng tách quyền có ô kiểm tra xung đột tự động và quy định rõ người thay thế khi vắng."
  - "Thuyết minh nháp dùng AI chỉ nạp bảng tổng hợp đã loại bỏ thông tin cá nhân và được kiểm chứng số liệu."
commonMistakes:
  - "Chỉ tìm mã học sinh mà bỏ qua mã khoản nên cộng nhầm tiền đợt thu khác của cùng một học sinh."
  - "Để học sinh tự chuyển khoản nhưng không phát hành mẫu cú pháp chuẩn ngay trong thông báo thu."
  - "Xuất sao kê ngân hàng có đầy đủ họ tên, số tài khoản người chuyển rồi dán trực tiếp lên AI chat để lọc lỗi."
authorship: "Mẫu minh họa do nhóm biên soạn xây dựng bằng dữ liệu giả lập; công thức dự toán và đối soát chạy trực tiếp trên bảng tính không dùng AI, phần thuyết minh chênh lệch nhờ trợ lý soạn thảo (Mức 2) theo prompt p-m11 rồi người đối soát rà sửa."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Sông Lam (hư cấu) tại thị xã Cửa Nam có 30 lớp, 1.290 học sinh và 74 giáo viên. Cuối học kỳ I, nhà trường tổ chức Ngày hội Hướng nghiệp – Trải nghiệm STEM cho 420 học sinh khối 11 với mức đóng góp dự kiến 150.000 đồng/học sinh (tổng dự toán 63.000.000 đồng; nguồn thu, mức thu và phương thức thanh toán là dữ liệu giả lập, thực tế áp dụng theo quy định tài chính hiện hành của đơn vị). Thực tế có 412 học sinh tham gia sự kiện.

Điểm đặc thù ở bậc THPT là phần lớn học sinh tự thao tác chuyển khoản qua ứng dụng ngân hàng nên rất dễ gõ thiếu mã khoản, sai mã học sinh hoặc bấm chuyển hai lần khi mạng chậm. Để kiểm soát minh bạch, Hiệu trưởng giao Kế toán (NV A) lập dự toán và sổ thu, Thủ quỹ (NV B) đối soát độc lập trên 10 học sinh mẫu lớp 11A3 theo cú pháp chuẩn `MAHS_STEM11`, trình duyệt hồ sơ P2 vào ngày 17/12/2026. Toàn bộ dữ liệu là hư cấu và quy trình tuyệt đối không thực hiện giao dịch tự động.

## 2. Sản phẩm mẫu

**HỒ SƠ P2 – DỰ TOÁN NGÀY HỘI STEM KHỐI 11, ĐỐI SOÁT CHUYỂN KHOẢN VÀ TÁCH QUYỀN**
Trường THPT Sông Lam (hư cấu) · Mã khoản thu: `STEM11` · Kế toán: NV A · Đối soát: Thủ quỹ (NV B) · Kiểm dự toán: PHT C · Duyệt: Hiệu trưởng (HT D)

**Phần A. Dự toán và thực chi Ngày hội Hướng nghiệp – STEM khối 11 (420 HS dự kiến, 412 HS tham gia)**

| STT | Hạng mục chi | SL dự toán | Đơn giá (đ) | Dự toán (đ) | SL thực tế | Thực chi (đ) | Chênh (đ) | Kiểm công thức |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | Bộ kit mạch điện tử và vật liệu chế tạo | 420 bộ | 80.000 | 33.600.000 | 412 | 32.960.000 | 640.000 | Đạt |
| 2 | Suất ăn trưa và nước uống tại sự kiện | 420 suất | 40.000 | 16.800.000 | 412 | 16.480.000 | 320.000 | Đạt |
| 3 | Thuê sân khấu, âm thanh và gian hàng | 1 gói | 7.500.000 | 7.500.000 | 1 | 7.500.000 | 0 | Đạt |
| 4 | Ấn phẩm hướng nghiệp và thẻ đại biểu | 420 bộ | 5.000 | 2.100.000 | 420 | 2.100.000 | 0 | Đạt |
| 5 | Dự phòng kỹ thuật và y tế | 1 gói | 3.000.000 | 3.000.000 | 0 | 0 | 3.000.000 | Đạt |
| | **Cộng** | | | **63.000.000** | | **59.040.000** | **3.960.000** | **93,7%** |

Giải thích chênh lệch 3.960.000 đồng: gồm 3.000.000 đồng khoản dự phòng không phát sinh và 960.000 đồng từ 8 học sinh vắng mặt có phép (8 × (80.000 + 40.000)). Ấn phẩm đã in trước ngày hội và gói sân khấu cố định nên giữ nguyên. Tỷ lệ thực hiện 59.040.000 / 63.000.000 = 93,7%. Số tiền còn lại được hoàn trả hoặc xử lý theo đúng quy định tài chính hiện hành của đơn vị.

**Phần B. Đối soát sổ thu và sao kê giả lập lớp 11A3 (10 học sinh mẫu, mức thu 150.000 đ/HS)**

Trên trang `SaoKe`, công thức kiểm tra đồng thời mã học sinh và mã khoản `STEM11`:
- Cột E (Tách mã HS khi đúng mã khoản): `=IF(ISNUMBER(SEARCH("STEM11";D2));IFERROR(MID(D2;SEARCH("PT_DEMO_";D2);10);"");"")`
- Cột F (Cảnh báo): `=IF(E2="";"CHƯA XÁC ĐỊNH MÃ/KHOẢN";IF(COUNTIF(E:E;E2)>1;"KIỂM TRA TRÙNG";""))`

| Mã HS | Phải thu (đ) | Sổ ghi thu (đ) | Sao kê đúng mã (đ) | Chênh (SK − Sổ) | Trạng thái | Còn phải thu | Thừa | Xử lý & người xác minh | Hạn |
|---|---:|---:|---:|---:|---|---:|---:|---|---|
| PT_DEMO_01 | 150.000 | 150.000 | 150.000 | 0 | KHỚP | 0 | 0 | Đủ chứng từ | 17/12 |
| PT_DEMO_02 | 150.000 | 150.000 | 150.000 | 0 | KHỚP | 0 | 0 | Đủ chứng từ | 17/12 |
| PT_DEMO_03 | 150.000 | 150.000 | 300.000 | +150.000 | THỪA/TRÙNG | 0 | 150.000 | Học sinh bấm chuyển 2 lần do lỗi mạng; NV A và NV B xác minh riêng để hoàn theo quy định | 19/12 |
| PT_DEMO_04 | 150.000 | 150.000 | 150.000 | 0 | KHỚP | 0 | 0 | Đủ chứng từ | 17/12 |
| PT_DEMO_05 | 150.000 | 150.000 | 120.000 | −30.000 | SỔ GHI > SAO KÊ | 30.000 | 0 | Học sinh gõ nhầm số tiền; NV A điều chỉnh sổ có bút toán, nhắc riêng em bổ sung | 19/12 |
| PT_DEMO_06 | 150.000 | 150.000 | 150.000 | 0 | KHỚP | 0 | 0 | Đủ chứng từ | 17/12 |
| PT_DEMO_07 | 150.000 | 0 | 0 | 0 | CÒN PHẢI THU | 150.000 | 0 | Đối chiếu giao dịch thiếu cú pháp `TX_PT07`; chờ học sinh gửi biên lai điện tử | 19/12 |
| PT_DEMO_08 | 150.000 | 150.000 | 0 | −150.000 | SỔ GHI > SAO KÊ | 150.000 | 0 | Sổ ghi thu trước khi tiền về; NV B kiểm tra chứng từ, báo HT D, không tự xóa dòng | 19/12 |
| PT_DEMO_09 | 150.000 | 150.000 | 150.000 | 0 | KHỚP | 0 | 0 | Đủ chứng từ | 17/12 |
| PT_DEMO_10 | 150.000 | 0 | 0 | 0 | CÒN PHẢI THU | 150.000 | 0 | GVCN 11A3 trao đổi riêng với học sinh và gia đình | 19/12 |
| **Cộng** | **1.500.000** | **1.200.000** | **1.170.000** | **−30.000** | **5–1–2–2** | **480.000** | **150.000** | **Giữ nguyên số gốc** | |

Giao dịch chưa xác định mã/khoản trên trang `SaoKe`: `TX_PT07`, ngày 14/12/2026, số tiền 150.000 đồng, nội dung "em nop tien ngay hoi 11a3". Do thiếu cả mã học sinh lẫn mã khoản `STEM11`, công thức đưa về danh sách chờ xác minh. Tổng sao kê toàn bộ = 1.170.000 + 150.000 = 1.320.000 đồng.
Kiểm tra chéo: 1.500.000 − 1.170.000 = 330.000 = 480.000 (còn phải thu) − 150.000 (thừa).

**Phần C. Ma trận tách quyền và kiểm tra xung đột**

| Quy trình | Người thực hiện | Người thay thế khi vắng | Công thức kiểm xung đột |
|---|---|---|---|
| Lập dự toán và phát hành mẫu cú pháp | Kế toán (NV A) | Nhân viên tài vụ (NV E) | Hợp lệ |
| Kiểm dự toán và định mức vật tư STEM | PHT chuyên môn (PHT C) | PHT cơ sở vật chất (PHT F) | `=IF(B2=B3;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Duyệt dự toán | Hiệu trưởng (HT D) | Người được ủy quyền bằng văn bản | `=IF(B2=B4;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Ghi sổ thu theo chứng từ | Kế toán (NV A) | Nhân viên tài vụ (NV E) | Hợp lệ |
| Xuất sao kê và đối soát từng mã | Thủ quỹ (NV B) | PHT cơ sở vật chất (PHT F) | `=IF(B5=B6;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Duyệt biên bản đối soát và quyết định xử lý | Hiệu trưởng (HT D) | Người được ủy quyền bằng văn bản | `=IF(B6=B7;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Lập lệnh chi/hoàn trên hệ thống ngân hàng | Người được HT giao theo quy định | Theo phân quyền tài khoản đơn vị | AI không giao dịch |

**Phần D. SOP đối soát đợt thu học sinh tự chuyển khoản và thuyết minh nháp**

1. Ban hành thông báo thu kèm hướng dẫn cú pháp bắt buộc `MAHS_STEM11` (có mã QR hoặc mẫu sao chép cho học sinh).
2. Kế toán lập dự toán, PHT C kiểm tra công thức trong 2 ngày, HT D phê duyệt.
3. Cuối mỗi tuần, Thủ quỹ (NV B) xuất sao kê và chạy công thức lọc đồng thời mã học sinh và mã khoản; khóa toàn bộ cột số gốc.
4. Kế toán, Thủ quỹ và GVCN xác minh riêng các giao dịch lỗi trong 3 ngày làm việc; không công bố tên học sinh còn phải thu trên bảng tin hay nhóm lớp.
5. Trình HT D duyệt biên bản đối soát và phương án xử lý theo quy định tài chính hiện hành; lưu hồ sơ điện tử giới hạn quyền truy cập (Điều 21 khoản 4 TT 15/2026; Điều 4 NĐ 356/2025; Điều 3 Luật 91/2025).

**Thuyết minh chênh lệch nháp từ trợ lý soạn thảo theo prompt `p-m11` trên bảng tổng hợp không mã học sinh, đã chỉnh sửa** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Báo cáo đối soát đợt thu Ngày hội STEM khối 11 (trích 10 học sinh mẫu giả lập): phải thu 1.500.000 đồng, sổ ghi thu 1.200.000 đồng, sao kê 1.320.000 đồng gồm 1.170.000 đồng đúng cú pháp và 150.000 đồng thiếu mã (01 giao dịch). Kết quả: 5/10 khớp, 1/10 chuyển trùng 150.000 đồng, 2/10 sổ ghi lớn hơn sao kê (30.000 đồng và 150.000 đồng), 2/10 còn phải thu. Thủ quỹ và Kế toán đang xác minh riêng với học sinh và gia đình, hạn 19/12/2026 trình Hiệu trưởng quyết định."
*Phần người đối soát đã sửa:* bổ sung nguyên nhân đặc thù là học sinh tự chuyển khoản thiếu mã khoản `STEM11` và bỏ câu AI gợi ý "gửi cảnh báo tự động qua email hàng loạt" để giữ đúng nguyên tắc không để AI tự gửi thông báo tài chính (Điều 17 khoản 5 TT 15/2026).

## 3. Vì sao mẫu này đạt

Sản phẩm đạt trọn vẹn mức tốt ở cả bốn tiêu chí rubric bài M11 và xử lý trúng rủi ro thực tế của cấp THPT. Dự toán và thực chi tách bạch chi phí biến đổi theo sĩ số (kit mạch, suất ăn) với chi phí cố định (sân khấu, ấn phẩm), giải thích chính xác khoản chênh 3.960.000 đồng. Bảng đối soát nâng cấp công thức lọc đồng thời cả mã học sinh lẫn mã khoản `STEM11`, tránh nhầm lẫn khi trường có nhiều đợt thu song song, đồng thời khớp hoàn toàn phép kiểm tra chéo. Ma trận tách quyền không có xung đột kể cả khi kích hoạt nhân sự thay thế. Cuối cùng, AI chỉ hỗ trợ nháp lời văn từ bảng tổng hợp ẩn danh, không chạm sao kê thật và đã qua bước kiểm sửa của người đối soát. Để vượt yêu cầu hơn nữa, trường có thể ghi nhận chỉ số baseline số giao dịch sai cú pháp giữa đợt thu có mẫu hướng dẫn và đợt trước đó.

## 4. Điều chỉnh cho trường của bạn

Nếu trường THPT triển khai đồng thời nhiều hoạt động theo khối (như trải nghiệm khối 10, STEM khối 11, ôn tập hướng nghiệp khối 12), quy định mã khoản ngắn gọn riêng cho từng khối và giữ nguyên cấu trúc công thức `SEARCH` hai điều kiện để tách dòng tiền ngay trên một trang sao kê. Trường đã dùng phần mềm thu phí tích hợp QR định danh thì vẫn giữ bảng tách quyền và SOP đối soát cuối tuần để kiểm tra chéo các giao dịch chuyển khoản tay ngoài hệ thống. Với học sinh chưa có tài khoản ngân hàng riêng, cho phép phụ huynh chuyển khoản theo đúng cùng cú pháp `MAHS_STEM11` hoặc nộp theo phương thức thay thế đúng quy định tài chính hiện hành của đơn vị.
