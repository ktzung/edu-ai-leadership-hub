---
id: smp-pb-m11-du-toan-doi-soat--th
lessonId: pb-m11-du-toan-doi-soat
level: TH
title: "Bộ hồ sơ dự toán chuyến trải nghiệm khối 4, đối soát 12 mã và SOP tách quyền – Trường Tiểu học Minh Họa"
productType: "Bảng dự toán – thực chi + Bảng đối soát từng mã + Bảng tách quyền + SOP"
summary: "Sản phẩm P2 hoàn chỉnh của một trường tiểu học hư cấu cho chuyến trải nghiệm khối 4, đối soát từng mã học sinh với sao kê giả lập, kiểm tra xung đột tách quyền và dùng trợ lý soạn thảo nháp thuyết minh từ bảng tổng hợp ẩn danh."
sessionIds: [b2]
portfolioId: P2
aiLevel: 2
school: "Trường Tiểu học Minh Họa, xã Hòa Bình (hư cấu), 18 lớp, 610 học sinh, 34 giáo viên"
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
  - "Dự toán khối 4 khớp 18.000.000 đồng, thực chi 17.160.000 đồng, giải thích rõ chênh 840.000 đồng bằng số liệu."
  - "Bảng đối soát 12 học sinh phân loại đúng 7 khớp, 1 thừa/trùng, 2 sổ ghi lớn hơn sao kê, 2 còn phải thu và liệt kê riêng GD08."
  - "Không sửa số gốc trong sổ thu để làm khớp tổng; mọi xử lý ghi ở cột riêng có người xác minh và hạn."
  - "Bảng tách quyền 8 việc không có ô XUNG ĐỘT và có người thay thế khi vắng."
  - "Đoạn thuyết minh nháp từ AI chỉ dùng bảng tổng hợp không mã học sinh và đã được người lập kiểm sửa."
commonMistakes:
  - "Thấy sao kê nhiều hơn sổ thu 100.000 đồng nên ghi bổ sung 100.000 vào sổ cho khớp tổng, che mất cả 4 lỗi ngược chiều."
  - "Đoán giao dịch GD08 không ghi mã là của HS_DEMO_08 rồi tự gán khi phụ huynh chưa xác nhận."
  - "Đăng danh sách học sinh còn phải thu lên nhóm Zalo lớp 4A thay vì giáo viên chủ nhiệm nhắc riêng từng gia đình."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu giả lập; phần tính toán thực hiện hoàn toàn bằng công thức bảng tính, phần thuyết minh chênh lệch dùng trợ lý soạn thảo (Mức 2) theo prompt p-m11 rồi người lập rà sửa lại."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Minh Họa (hư cấu) tại xã Hòa Bình có 18 lớp, 610 học sinh và 34 giáo viên. Đầu tháng 12/2026, trường tổ chức chuyến học tập trải nghiệm cho 150 học sinh khối 4 với dự toán 18.000.000 đồng (120.000 đồng/học sinh), thực tế có 146 em tham gia. Nguồn kinh phí và phương thức thu không tiền mặt vào tài khoản nhà trường thực hiện theo quy định tài chính hiện hành của đơn vị; giáo viên chủ nhiệm không thu hộ tiền mặt.

Khi kiểm thử quy trình trên 12 học sinh đầu danh sách lớp 4A, Kế toán (NV A) thấy sổ ghi thu 1.200.000 đồng trong khi sao kê ngân hàng giả lập là 1.300.000 đồng, chênh +100.000 đồng nhưng chưa rõ của ai. Hiệu trưởng yêu cầu Thủ quỹ (NV B) đối soát độc lập từng mã học sinh, rà bảng tách quyền 8 bước và lập thuyết minh chênh lệch trước ngày 18/12/2026 để hoàn thiện hồ sơ P2. Toàn bộ số liệu bên dưới là dữ liệu giả lập luyện tập theo bài M11, không thực hiện giao dịch tài chính thật.

## 2. Sản phẩm mẫu

**HỒ SƠ P2 – DỰ TOÁN, ĐỐI SOÁT GIẢ LẬP VÀ TÁCH QUYỀN ĐỢT THU TRẢI NGHIỆM KHỐI 4**
Trường Tiểu học Minh Họa (hư cấu) · Ngày lập: 17/12/2026 · Kế toán lập sổ: NV A · Người đối soát: Thủ quỹ (NV B) · Người duyệt: Hiệu trưởng (HT D)

**Phần A. Bảng dự toán và thực chi chuyến trải nghiệm khối 4 (150 HS dự kiến, 146 HS đi thực tế)**

| STT | Nội dung chi | SL dự toán | Đơn giá (đ) | Dự toán (đ) | SL thực tế | Thực chi (đ) | Chênh (đ) | Kiểm công thức |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | Thuê xe ô tô đưa đón | 2 xe | 3.600.000 | 7.200.000 | 2 | 7.200.000 | 0 | Đạt |
| 2 | Vé vào cổng khu trải nghiệm | 150 | 40.000 | 6.000.000 | 146 | 5.840.000 | 160.000 | Đạt |
| 3 | Suất ăn nhẹ giữa buổi | 150 | 20.000 | 3.000.000 | 146 | 2.920.000 | 80.000 | Đạt |
| 4 | Bảo hiểm chuyến đi (mua trước) | 150 | 8.000 | 1.200.000 | 150 | 1.200.000 | 0 | Đạt |
| 5 | Dự phòng phát sinh | 1 gói | 600.000 | 600.000 | 0 | 0 | 600.000 | Đạt |
| | **Cộng** | | | **18.000.000** | | **17.160.000** | **840.000** | **95,3%** |

Kiểm tra công thức trang `DuToan`: `H2 = IF(C2*D2<>E2;"LỖI thành tiền";"Đạt")`, `I2 = IF(F2*D2<>G2;"LỖI thực chi";"Đạt")`, `J2 = E2-G2`. Không có dòng báo lỗi. Khoản chênh 840.000 đồng gồm 600.000 đồng dự phòng chưa chi và 240.000 đồng của 4 học sinh vắng mặt (4 × (40.000 + 20.000)). Bảo hiểm đã mua danh sách 150 em trước ngày khởi hành nên giữ nguyên. Khoản còn dư xử lý và công khai theo quy định tài chính hiện hành của đơn vị.

**Phần B. Bảng đối soát sổ thu và sao kê giả lập (12 học sinh đầu lớp 4A)**

| Mã HS | Phải thu (đ) | Sổ ghi thu (đ) | Sao kê có mã (đ) | Chênh (SK − Sổ) | Trạng thái | Còn phải thu | Thừa | Phương án xác minh | Người làm | Hạn |
|---|---:|---:|---:|---:|---|---:|---:|---|---|---|
| HS_DEMO_01 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_02 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_03 | 120.000 | 120.000 | 240.000 | +120.000 | THỪA/TRÙNG | 0 | 120.000 | Chuyển 2 lần (GD03, GD04); liên hệ riêng phụ huynh xác nhận hoàn theo quy định | NV A + NV B | 18/12 |
| HS_DEMO_04 | 120.000 | 120.000 | 100.000 | −20.000 | SỔ GHI > SAO KÊ | 20.000 | 0 | Kiểm chứng từ, lập bút toán điều chỉnh sổ có lý do; nhắc riêng phụ huynh nộp thiếu | NV A | 18/12 |
| HS_DEMO_05 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_06 | 120.000 | 120.000 | 0 | −120.000 | SỔ GHI > SAO KÊ | 120.000 | 0 | Sổ ghi thu nhưng sao kê không có; kiểm tra ghi nhầm mã, báo HT D; không xóa dòng | NV B | 18/12 |
| HS_DEMO_07 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_08 | 120.000 | 0 | 0 | 0 | CÒN PHẢI THU | 120.000 | 0 | Nghi khớp giao dịch GD08; chờ phụ huynh gửi ảnh chuyển khoản mới được gán | NV A | 18/12 |
| HS_DEMO_09 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_10 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_11 | 120.000 | 120.000 | 120.000 | 0 | KHỚP | 0 | 0 | Đã khớp chứng từ | NV B | 17/12 |
| HS_DEMO_12 | 120.000 | 0 | 0 | 0 | CÒN PHẢI THU | 120.000 | 0 | GVCN lớp 4A nhắn riêng phụ huynh, không đăng nhóm lớp | GVCN 4A | 18/12 |
| **Cộng** | **1.440.000** | **1.200.000** | **1.180.000** | **−20.000** | **7–1–2–2** | **380.000** | **120.000** | **Chưa sửa số gốc** | | |

Giao dịch chưa xác định mã trên trang `SaoKe`: `GD08`, số tiền 120.000 đồng, nội dung "CK tien trai nghiem". Công thức `=IFERROR(MID(D2;SEARCH("HS_DEMO_";D2);10);"")` trả rỗng và gắn cờ `CHƯA XÁC ĐỊNH MÃ`. Tổng sao kê = 1.180.000 + 120.000 = 1.300.000 đồng. Kiểm tra chéo: 1.440.000 − 1.180.000 = 260.000 = 380.000 − 120.000.

**Phần C. Bảng tách quyền và ô kiểm tra xung đột**

| Công việc | Người được giao | Người thay thế khi vắng | Kiểm tra xung đột |
|---|---|---|---|
| Lập dự toán | Kế toán (NV A) | Nhân viên văn phòng (NV E) | Hợp lệ |
| Kiểm dự toán | PHT chuyên môn (PHT C) | PHT phụ trách CSVC (PHT F) | `=IF(B2=B3;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Duyệt dự toán | Hiệu trưởng (HT D) | Người được ủy quyền bằng văn bản | `=IF(B2=B4;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Ghi sổ thu | Kế toán (NV A) | Nhân viên văn phòng (NV E) | Hợp lệ |
| Đối soát sổ thu – sao kê | Thủ quỹ (NV B) | PHT phụ trách CSVC (PHT F) | `=IF(B5=B6;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Duyệt kết quả đối soát | Hiệu trưởng (HT D) | Người được ủy quyền bằng văn bản | `=IF(B6=B7;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| Thực hiện chi trên hệ thống ngân hàng | Người được HT giao theo quy định đơn vị | Theo phân quyền tài khoản đơn vị | AI không giao dịch |
| Công khai tài chính | Hiệu trưởng (HT D) | PHT chuyên môn (PHT C) | Theo quy chế trường |

**Phần D. SOP đối soát mỗi đợt thu và thuyết minh chênh lệch**

1. Trước thông báo thu: Kế toán lập dự toán, chốt mẫu nội dung chuyển khoản `HS_DEMO_XX_TNK4`; PHT kiểm công thức trong 2 ngày; HT duyệt.
2. Trong đợt thu: Kế toán ghi sổ thu hằng ngày theo chứng từ; GVCN không thu hộ tiền mặt.
3. Cuối mỗi tuần thu: Thủ quỹ (NV B) xuất sao kê, chạy công thức đối soát từng mã, khóa cột số gốc.
4. Trong 3 ngày làm việc sau đối soát: Kế toán, Thủ quỹ và GVCN xác minh riêng từng dòng lệch; trình HT duyệt phương án xử lý theo quy định tài chính hiện hành.
5. Lưu trữ điện tử (Điều 21 khoản 4 TT 15/2026) trong thư mục giới hạn quyền xem theo Điều 4 NĐ 356/2025, bật lịch sử phiên bản; tuyệt đối không dán sao kê thật lên AI công cộng (Điều 3 Luật 91/2025; Điều 17 khoản 5 TT 15/2026).

**Thuyết minh chênh lệch do trợ lý soạn thảo gợi ý theo prompt `p-m11` từ bảng tổng hợp không mã học sinh, đã chỉnh sửa** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Đợt thu chuyến trải nghiệm khối 4 (trích 12 học sinh giả lập): tổng phải thu 1.440.000 đồng, sổ ghi thu 1.200.000 đồng, sao kê 1.300.000 đồng gồm 1.180.000 đồng đã nhận diện mã và 120.000 đồng chưa xác định mã (01 giao dịch). Kết quả đối soát: 7/12 khớp, 1/12 chuyển trùng (+120.000 đồng), 2/12 sổ ghi lớn hơn sao kê (−20.000 đồng và −120.000 đồng), 2/12 còn phải thu. Các dòng lệch đang được Kế toán và Thủ quỹ xác minh chứng từ, trao đổi riêng phụ huynh, hạn hoàn thành 18/12/2026 để trình Hiệu trưởng duyệt."
*Phần người lập đã sửa:* xóa câu AI tự đề xuất "hoàn tiền ngay qua ứng dụng ngân hàng cho trường hợp chuyển trùng" vì việc hoàn trả chỉ thực hiện sau khi Hiệu trưởng duyệt theo quy định tài chính hiện hành của đơn vị; kiểm tra lại toàn bộ tổng số tiền bằng tay trước khi đính kèm hồ sơ.

## 3. Vì sao mẫu này đạt

Sản phẩm đạt trọn vẹn mức tốt ở cả bốn tiêu chí rubric bài M11. Thứ nhất, bảng dự toán – thực chi khối 4 có công thức kiểm tra thành tiền và thực chi, giải trình cụ thể từng đồng trong khoản chênh 840.000 đồng (600.000 dự phòng cộng 4 học sinh vắng nhân 60.000 đồng). Thứ hai, bảng đối soát không dừng ở hiệu tổng +100.000 đồng mà bóc tách đúng bốn loại chênh lệch, có phương trình kiểm tra chéo và giữ nguyên giao dịch `GD08` ở nhóm chưa xác định mã. Thứ ba, bảng tách quyền bố trí đủ 8 bước không xung đột và có sẵn cột người thay thế khi vắng mặt. Thứ tư, quy tắc an toàn dữ liệu và giới hạn AI được thể hiện rõ: tính toán bằng công thức bảng tính, chỉ gửi bảng tổng hợp ẩn danh vào prompt `p-m11` để viết nháp thuyết minh và có dấu vết người duyệt cắt bỏ đề xuất vượt thẩm quyền. Để đạt mức nổi bật hơn, nhà trường nên bổ sung bảng đo baseline số giao dịch thiếu mã trước và sau khi áp dụng mẫu nội dung chuyển khoản chuẩn.

## 4. Điều chỉnh cho trường của bạn

Với trường tiểu học quy mô nhỏ dưới 10 lớp không có thủ quỹ chuyên trách, phân công Phó hiệu trưởng làm người đối soát thay vị trí thủ quỹ và giữ nguyên công thức kiểm tra xung đột để kế toán không tự kiểm sổ mình lập. Khi trường có nhiều điểm trường vùng xa, phụ huynh khó chuyển khoản, vẫn giữ nguyên cấu trúc bảng đối soát nhưng tách thêm cột `Hình thức thu` (chuyển khoản hoặc biên lai giấy) theo quy định tài chính hiện hành, và tổ chức hai người dò bản in bằng hai màu bút rồi ký nháy cuối tuần. Thay độ dài chuỗi mã học sinh trong hàm `MID` cho khớp hệ thống mã định danh học sinh của trường trước khi triển khai đợt thu thật.
