---
id: smp-pb-m11-du-toan-doi-soat--mn
lessonId: pb-m11-du-toan-doi-soat
level: MN
title: "Bộ bảng tính dự toán bếp ăn, đối soát tiền ăn bán trú theo ngày ăn và tách quyền – Trường Mầm non Hoa Sen"
productType: "Bảng dự toán – thực chi + Bảng đối soát bán trú + Bảng tách quyền + SOP"
summary: "Sản phẩm P2 hoàn chỉnh của một trường mầm non hư cấu cho đợt thu tiền ăn bán trú tháng 11/2026, gắn cột số ngày ăn thực tế từ sổ điểm danh bán trú, tách quyền lập – kiểm – duyệt – chi và vận hành hoàn toàn không cần AI."
sessionIds: [b2]
portfolioId: P2
aiLevel: 0
school: "Trường Mầm non Hoa Sen, xã Tân An (hư cấu), 10 nhóm lớp, 265 trẻ, 24 giáo viên và nhân viên"
roles: [HT, PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
reviewChecklist:
  - "Dự toán bếp ăn có đủ số lượng, đơn giá, thành tiền, dự phòng và giải thích được từng khoản chênh so với thực chi."
  - "Bảng đối soát tính phải thu theo số ngày ăn thực tế từ sổ điểm danh bán trú, không đưa thông tin sức khỏe hay dị ứng của trẻ vào sổ thu."
  - "Phân loại đủ bốn trạng thái từng mã trẻ và tách riêng giao dịch chưa xác định mã, không tự sửa số gốc."
  - "Bảng tách quyền không có ô XUNG ĐỘT và có phương án thay thế khi nhân sự nghỉ phép."
  - "SOP nêu rõ không tải sao kê thật lên công cụ AI và không để công cụ tự động thực hiện giao dịch."
commonMistakes:
  - "Thu đồng loạt 22 ngày cho mọi trẻ rồi quên đối chiếu sổ điểm danh bán trú nên không trừ ngày nghỉ có báo trước theo quy chế nội bộ."
  - "Ghi chú tình trạng dị ứng sữa hoặc bệnh lý của trẻ ngay trong bảng đối soát tài chính gửi qua nhiều người xem."
  - "Để một nhân viên kế toán kiêm luôn việc đối soát sao kê ngân hàng và tự điều chỉnh sổ thu."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay hoàn toàn bằng dữ liệu giả lập, không sử dụng công cụ AI."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Hoa Sen (hư cấu) tại xã Tân An có 10 nhóm lớp với 265 trẻ ăn bán trú hằng ngày và 24 cán bộ, giáo viên, nhân viên. Nhà trường tổ chức thu tiền ăn bán trú tháng 11/2026 qua tài khoản ngân hàng của đơn vị theo quy định tài chính hiện hành, mức thu giả lập 25.000 đồng/trẻ/ngày ăn, tháng có 22 ngày ăn chuẩn (550.000 đồng/trẻ). Theo quy chế thu chi nội bộ giả lập của trường, trẻ nghỉ học có báo trước đầu giờ sáng được trừ tiền ăn theo ngày thực tế.

Tháng trước, kế toán báo tổng sao kê cao hơn sổ thu 150.000 đồng nhưng không giải trình được khoản thừa thuộc gia đình nào, đồng thời một số phụ huynh phản ánh con nghỉ 3 ngày nhưng chưa được đối trừ. Hiệu trưởng giao Kế toán (NV A) lập dự toán và sổ thu, Phó hiệu trưởng phụ trách bán trú (PHT B) làm người đối soát độc lập trên bộ dữ liệu giả lập của 12 trẻ đầu danh sách lớp Mẫu giáo Lớn A1 trước khi áp dụng cho cả 10 lớp, hạn nộp ngày 17/12/2026. Toàn bộ số liệu dưới đây là hư cấu phục vụ luyện tập kỹ thuật bảng tính, không thay thế quy định tài chính hiện hành.

## 2. Sản phẩm mẫu

**BỘ HỒ SƠ P2 – DỰ TOÁN BẾP ĂN, ĐỐI SOÁT TIỀN ĂN BÁN TRÚ VÀ TÁCH QUYỀN**
Trường Mầm non Hoa Sen (hư cấu) · Kỳ: Tháng 11/2026 · Người lập dự toán/sổ: Kế toán (NV A) · Người đối soát: PHT phụ trách bán trú (PHT B) · Người duyệt: Hiệu trưởng (HT C) · Hạn xử lý chênh lệch: 19/12/2026

**Phần A. Dự toán và thực chi bếp ăn bán trú khối Mẫu giáo Lớn (80 trẻ dự kiến, 1.720 suất ăn thực tế)**

| STT | Hạng mục chi | SL dự toán | Đơn giá (đ) | Dự toán (đ) | SL thực tế | Thực chi (đ) | Chênh lệch (đ) | Kiểm công thức |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | Gạo tẻ và ngũ cốc | 1.760 suất | 4.000 | 7.040.000 | 1.720 | 6.880.000 | 160.000 | Đạt |
| 2 | Thực phẩm tươi sống (thịt, cá, rau) | 1.760 suất | 14.000 | 24.640.000 | 1.720 | 24.080.000 | 560.000 | Đạt |
| 3 | Sữa và bữa phụ chiều | 1.760 suất | 5.000 | 8.800.000 | 1.720 | 8.600.000 | 200.000 | Đạt |
| 4 | Chất đốt và gia vị bếp ăn | 1.760 suất | 1.500 | 2.640.000 | 1.760 | 2.640.000 | 0 | Đạt |
| 5 | Dự phòng biến động giá chợ | 1 gói | 880.000 | 880.000 | 0 | 0 | 880.000 | Đạt |
| | **Cộng** | | | **44.000.000** | | **42.200.000** | **1.800.000** | **95,9%** |

Công thức áp dụng trên trang `DuToan`:
- Cột Kiểm dự toán: `=IF(C2*D2<>E2;"LỖI thành tiền";"Đạt")`
- Cột Chênh lệch: `=E2-G2`
- Tỷ lệ thực hiện: `=G7/E7` cho kết quả 42.200.000 / 44.000.000 = 95,9%.

Giải thích chênh lệch 1.800.000 đồng: gồm 880.000 đồng khoản dự phòng chưa sử dụng và 920.000 đồng từ 40 suất ăn giảm do trẻ nghỉ có báo trước (40 suất × 23.000 đồng cho gạo, thực phẩm tươi và sữa; chi phí chất đốt và gia vị nấu chung theo nồi không đổi). Khoản dư bếp ăn được xử lý, kết chuyển hoặc quyết toán công khai theo quy định tài chính hiện hành của đơn vị.

**Phần B. Bảng đối soát sổ thu – sao kê giả lập lớp Mẫu giáo Lớn A1 (12 trẻ đầu danh sách)**

Mẫu nội dung chuyển khoản chuẩn của trường: `MA_TRE_AN11`. Đơn giá: 25.000 đồng/ngày. Cột "Số ngày ăn" lấy từ sổ điểm danh bán trú đã chốt cuối tháng; bảng tuyệt đối không ghi tình trạng sức khỏe hay chế độ kiêng ăn của từng trẻ.

| Mã trẻ | Số ngày ăn | Phải thu (đ) | Sổ ghi thu (đ) | Sao kê có mã (đ) | Chênh (SK − Sổ) | Trạng thái | Còn phải thu | Thừa | Xử lý và người xác minh |
|---|---:|---:|---:|---:|---:|---|---:|---:|---|
| MN_DEMO_01 | 22 | 550.000 | 550.000 | 550.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_02 | 22 | 550.000 | 550.000 | 550.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_03 | 20 | 500.000 | 500.000 | 500.000 | 0 | KHỚP | 0 | 0 | Hoàn tất (nghỉ 2 ngày có báo) |
| MN_DEMO_04 | 19 | 475.000 | 475.000 | 550.000 | +75.000 | THỪA/TRÙNG | 0 | 75.000 | Phụ huynh nộp đủ 22 ngày trước khi chốt nghỉ 3 ngày; Kế toán + PHT B xác nhận riêng để khấu trừ hoặc hoàn theo quy chế |
| MN_DEMO_05 | 22 | 550.000 | 550.000 | 550.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_06 | 21 | 525.000 | 525.000 | 500.000 | −25.000 | SỔ GHI > SAO KÊ | 25.000 | 0 | Kế toán đối chiếu phiếu chuyển khoản; lập bút toán điều chỉnh sổ, nhắc riêng phụ huynh nộp bổ sung 25.000 đ |
| MN_DEMO_07 | 22 | 550.000 | 550.000 | 550.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_08 | 22 | 550.000 | 550.000 | 0 | −550.000 | SỔ GHI > SAO KÊ | 550.000 | 0 | Chưa thấy giao dịch trên sao kê; PHT B kiểm tra chứng từ cùng Kế toán, báo HT C; không tự xóa dòng sổ |
| MN_DEMO_09 | 20 | 500.000 | 500.000 | 500.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_10 | 22 | 550.000 | 0 | 0 | 0 | CÒN PHẢI THU | 550.000 | 0 | Đối chiếu giao dịch chưa rõ mã CK_MN11; GVCN nhắn riêng gia đình xác nhận |
| MN_DEMO_11 | 22 | 550.000 | 550.000 | 550.000 | 0 | KHỚP | 0 | 0 | Hoàn tất |
| MN_DEMO_12 | 18 | 450.000 | 0 | 0 | 0 | CÒN PHẢI THU | 450.000 | 0 | GVCN lớp A1 trao đổi trực tiếp giờ đón trẻ, không nhắn lên nhóm lớp |
| **Cộng có mã** | **252** | **6.300.000** | **5.300.000** | **4.800.000** | **−500.000** | **7 khớp / 5 lệch** | **1.575.000** | **75.000** | **Hạn xác minh: 19/12/2026** |

Giao dịch chưa xác định mã trên trang `SaoKe`:
- Mã giao dịch `CK_MN11`, ngày 28/11/2026, số tiền 550.000 đồng, nội dung "Nop tien an be Bi". Công thức cột E tách mã `MN_DEMO_` trả về rỗng, cột F tự đánh dấu `CHƯA XÁC ĐỊNH MÃ`. Chưa gán cho `MN_DEMO_10` khi chưa có xác nhận ảnh giao dịch từ phụ huynh.

Kiểm tra chéo số liệu:
- Tổng sao kê toàn bộ = 4.800.000 (có mã) + 550.000 (chưa rõ mã) = 5.350.000 đồng.
- Hiệu tổng sao kê − tổng sổ ghi = 5.350.000 − 5.300.000 = +50.000 đồng, nhưng bên trong chứa 4 khoản lệch ngược chiều (+75.000 thừa, −25.000 thiếu, −550.000 sổ ghi chưa có sao kê, +550.000 chưa rõ mã).
- Kiểm tra chéo phải thu: 6.300.000 − 4.800.000 = 1.500.000 = 1.575.000 (còn phải thu) − 75.000 (thừa). Khớp tuyệt đối.

**Phần C. Bảng tách quyền và kiểm tra xung đột**

| Bước công việc | Người phụ trách chính | Người thay thế khi vắng | Ô kiểm tra xung đột |
|---|---|---|---|
| 1. Chốt số ngày ăn thực tế | Cô nuôi và GVCN lớp | Tổ trưởng tổ mẫu giáo | Độc lập với kế toán |
| 2. Lập dự toán và ghi sổ thu | Kế toán (NV A) | Nhân viên văn phòng (NV D) | Không trùng người kiểm/duyệt |
| 3. Kiểm dự toán và đối soát sao kê | PHT phụ trách bán trú (PHT B) | PHT phụ trách chuyên môn (PHT E) | `=IF(B3=B2;"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| 4. Duyệt dự toán và kết quả đối soát | Hiệu trưởng (HT C) | Người được ủy quyền bằng văn bản | `=IF(OR(B4=B2;B4=B3);"XUNG ĐỘT";"Hợp lệ")` → Hợp lệ |
| 5. Thực hiện chi/hoàn trên hệ thống ngân hàng | Người được HT giao theo quy định đơn vị | Theo phân quyền tài khoản đơn vị | AI không giao dịch |
| 6. Công khai tài chính bếp ăn | Hiệu trưởng (HT C) | PHT phụ trách bán trú (PHT B) | Theo quy chế công khai |

**Phần D. SOP đối soát tiền ăn bán trú hằng tháng (không dùng AI)**

| Bước | Nội dung thực hiện | Người làm (R) | Người chịu trách nhiệm (A) | Hạn hoàn thành |
|---|---|---|---|---|
| 1 | Chốt sổ điểm danh bán trú theo lớp, khóa số ngày ăn thực tế | GVCN và Tổ nuôi dưỡng | PHT B | Ngày làm việc cuối tháng |
| 2 | Cập nhật số ngày ăn vào bảng phải thu, ghi sổ thu theo chứng từ | Kế toán (NV A) | Kế toán (NV A) | Ngày 02 tháng sau |
| 3 | Xuất tệp sao kê ngân hàng, chạy công thức đối soát từng mã trẻ | PHT B (người thứ hai) | HT C | Ngày 04 tháng sau |
| 4 | Lập danh sách dòng lệch và giao dịch chưa rõ mã, không sửa số gốc | PHT B | HT C | Ngày 04 tháng sau |
| 5 | Xác minh chứng từ và trao đổi riêng phụ huynh khi đón trả trẻ | Kế toán, GVCN | HT C | Ngày 07 tháng sau |
| 6 | Duyệt biên bản đối soát và phương án xử lý thừa/thiếu theo quy chế | Hiệu trưởng (HT C) | HT C | Ngày 08 tháng sau |
| 7 | Lưu tệp trong thư mục phân quyền hạn chế, bật lịch sử chỉnh sửa | Kế toán (NV A) | HT C | Ngày 09 tháng sau |

Quy tắc bảo vệ dữ liệu: sao kê thật có tên người chuyển và số tài khoản là dữ liệu cá nhân (Điều 3 Luật 91/2025), tệp đối soát chỉ cấp quyền xem cho HT, PHT B và Kế toán theo nguyên tắc phân quyền giới hạn truy cập (Điều 4 NĐ 356/2025). Tuyệt đối không tải tệp sao kê thật lên bất kỳ công cụ AI nào và không cấp quyền truy cập tài khoản ngân hàng cho công cụ tự động. Trường mầm non áp dụng điều lệ riêng của bậc mầm non và quy định tài chính hiện hành của đơn vị.

## 3. Vì sao mẫu này đạt

Mẫu đáp ứng đủ bốn tiêu chí ở mức tốt trong rubric bài M11. Về dự toán, bảng bếp ăn có đủ số lượng suất ăn, đơn giá, thành tiền, dự phòng, kiểm tra công thức tự động và giải thích rõ khoản chênh 1.800.000 đồng bằng 40 suất trẻ nghỉ có báo trước cùng khoản dự phòng chưa dùng. Về đối soát, mẫu giải quyết đúng đặc thù mầm non khi nối cột số ngày ăn từ sổ điểm danh bán trú, tách rạch ròi bốn trạng thái từng mã trẻ và giữ nguyên giao dịch `CK_MN11` ở trạng thái chưa xác định mã thay vì đoán gán. Về tách quyền, người chốt ngày ăn, người ghi sổ, người đối soát và người duyệt đều là các nhân sự khác nhau, có thêm cột người thay thế khi vắng mà vẫn không phát sinh xung đột. Về an toàn dữ liệu, mẫu vận hành hoàn toàn bằng công thức bảng tính (không cần AI), không đưa thông tin sức khỏe trẻ vào sổ thu và không nhắc nợ trên nhóm lớp. Để vượt yêu cầu hơn nữa, trường có thể bổ sung bảng đo baseline thời gian đối soát và số giao dịch thiếu mã qua ba tháng liên tiếp.

## 4. Điều chỉnh cho trường của bạn

Nếu trường mầm non có nhiều điểm trường lẻ ở các thôn bản, thêm cột `Điểm trường` vào bảng đối soát để tổ trưởng từng điểm trường kiểm tra sổ điểm danh bán trú trước khi gửi về điểm chính. Với trường quy mô nhỏ chỉ có một kế toán và một hiệu trưởng, giao Hiệu trưởng hoặc Phó hiệu trưởng trực tiếp làm bước đối soát sao kê, tuyệt đối không để kế toán vừa ghi sổ vừa tự đối soát. Trường chưa ổn định internet hoặc phụ huynh quen nộp trực tiếp tại phòng tài vụ thì in song song bảng chốt ngày ăn và sổ thu, hai người dùng hai màu bút khác nhau dò từng mã trẻ, ghi rõ trạng thái và cùng ký xác nhận vào cuối tuần. Thay mức thu 25.000 đồng/ngày và quy tắc trừ ngày nghỉ đúng theo quy chế thu chi nội bộ đã được phê duyệt của đơn vị.
