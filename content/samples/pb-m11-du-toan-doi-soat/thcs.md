---
id: smp-pb-m11-du-toan-doi-soat--thcs
lessonId: pb-m11-du-toan-doi-soat
level: THCS
title: "Hồ sơ dự toán, đối soát đăng ký tự nguyện theo cỡ/loại và tách quyền – Trường THCS Bình Minh"
productType: "Bảng dự toán – thực chi + Bảng đối soát nhiều mức thu + Bảng tách quyền + SOP"
summary: "Sản phẩm P2 hoàn chỉnh của một trường THCS hư cấu cho đợt thu đăng ký tự nguyện đồng phục thể dục và sổ tay thực hành KHTN khối 7, đối soát ba chiều số lượng đăng ký – số nhận – sao kê, tách quyền rõ ràng và dùng AI viết nháp thuyết minh ẩn danh."
sessionIds: [b2]
portfolioId: P2
aiLevel: 2
school: "Trường THCS Bình Minh, phường Bắc Sơn (hư cấu), 20 lớp, 820 học sinh, 48 giáo viên"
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
  - "Cột phải thu của từng học sinh tính tự động bằng công thức số lượng nhân đơn giá theo cỡ/loại đăng ký thay vì điền tay."
  - "Đối soát đủ ba thông tin gồm số lượng đăng ký, số tiền sổ ghi thu và sao kê ngân hàng giả lập."
  - "Giao dịch thiếu mã được tách riêng thành danh mục xác minh, chưa gán cho học sinh nào khi chưa có chứng từ."
  - "Bảng tách quyền kiểm tra được xung đột giữa người lập, người kiểm, người ghi sổ, người đối soát và người duyệt."
  - "Đoạn thuyết minh nháp từ AI không chứa mã học sinh và đã được đối chiếu lại toàn bộ số tổng."
commonMistakes:
  - "Gán chung một mức phải thu cố định cho cả lớp trong khi mỗi học sinh đăng ký số bộ đồng phục và sổ tay khác nhau."
  - "Chỉ đối soát tiền mà quên đối chiếu số lượng đăng ký với số bộ thực tế đã bàn giao cho học sinh."
  - "Gửi ảnh chụp bảng đối soát có mã học sinh chưa nộp tiền vào nhóm phụ huynh lớp 7B."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay từ dữ liệu giả lập; phần công thức bảng tính làm hoàn toàn không AI, phần thuyết minh chênh lệch dùng trợ lý soạn thảo (Mức 2) theo prompt p-m11 rồi người đối soát chỉnh sửa."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Bình Minh (hư cấu) tại phường Bắc Sơn có 20 lớp với 820 học sinh và 48 giáo viên. Đầu năm học, nhà trường tổ chức đợt đăng ký tự nguyện đồng phục thể dục và sổ tay thực hành Khoa học tự nhiên cho 210 học sinh khối 7 (giả lập, thực hiện theo quy định tài chính hiện hành và thỏa thuận tự nguyện của đơn vị). Khác với các khoản thu đồng đều, mỗi học sinh lớp 7 có mức phải thu riêng tùy nhu cầu: bộ đồng phục tiêu chuẩn 160.000 đồng, áo lẻ bổ sung 90.000 đồng, sổ tay thực hành KHTN 30.000 đồng.

Năm trước, việc cộng tay mức thu khác nhau khiến sổ thu lệch với sao kê và phát sinh thừa áo lẻ tồn kho. Để chuẩn hóa quy trình P2, Hiệu trưởng giao Kế toán (NV A) lập dự toán và bảng đăng ký, Thủ quỹ (NV B) đối soát độc lập trên 10 học sinh mẫu lớp 7B, PHT phụ trách CSVC (PHT C) kiểm tra số lượng bàn giao và dự toán, hạn hoàn thành ngày 17/12/2026. Mọi số liệu dưới đây là giả lập dùng cho mục đích huấn luyện nghiệp vụ.

## 2. Sản phẩm mẫu

**HỒ SƠ P2 – DỰ TOÁN, ĐỐI SOÁT ĐĂNG KÝ TỰ NGUYỆN KHỐI 7 VÀ TÁCH QUYỀN**
Trường THCS Bình Minh (hư cấu) · Đợt thu: Đăng ký tự nguyện K7 · Kế toán: NV A · Đối soát: Thủ quỹ (NV B) · Kiểm CSVC: PHT C · Duyệt: Hiệu trưởng (HT D)

**Phần A. Dự toán và thực chi đợt đặt may, in ấn toàn khối 7 (210 HS đăng ký ban đầu)**

| STT | Hạng mục | SL dự toán | Đơn giá (đ) | Dự toán (đ) | SL thực nhận | Thực chi (đ) | Chênh (đ) | Kiểm lỗi |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | Bộ đồng phục thể dục tiêu chuẩn | 200 bộ | 160.000 | 32.000.000 | 196 | 31.360.000 | 640.000 | Đạt |
| 2 | Áo thể dục lẻ đặt thêm | 50 áo | 90.000 | 4.500.000 | 46 | 4.140.000 | 360.000 | Đạt |
| 3 | Sổ tay thực hành KHTN | 210 cuốn | 30.000 | 6.300.000 | 205 | 6.150.000 | 150.000 | Đạt |
| 4 | Dự phòng đổi cỡ/hỏng in | 1 gói | 1.200.000 | 1.200.000 | 0 | 0 | 1.200.000 | Đạt |
| | **Cộng** | | | **44.000.000** | | **41.650.000** | **2.350.000** | **94,7%** |

Giải trình chênh lệch 2.350.000 đồng: gồm 1.200.000 đồng dự phòng chưa chi (nhà cung cấp hỗ trợ đổi cỡ miễn phí trong hạn bảo hành) và 1.150.000 đồng từ các đăng ký rút lại trước khi chốt đơn (4 bộ đồng phục = 640.000 đ, 4 áo lẻ = 360.000 đ, 5 sổ tay = 150.000 đ). Tỷ lệ thực hiện 41.650.000 / 44.000.000 = 94,7%.

**Phần B. Bảng đối soát ba chiều lớp 7B (10 học sinh mẫu giả lập)**

Cột Phải thu được tính bằng công thức `=B2*160000+C2*90000+D2*30000` (B: số bộ, C: số áo lẻ, D: số sổ tay). Cột Nhận hàng do PHT C đối chiếu biên bản phát đồ.

| Mã HS | Đăng ký (Bộ/Áo/Sổ) | Đã nhận | Phải thu (đ) | Sổ ghi thu (đ) | Sao kê có mã (đ) | Trạng thái | Còn phải thu | Thừa | Xử lý & người xác minh |
|---|---|---|---|---:|---:|---|---:|---:|---|
| CS_DEMO_01 | 1 / 0 / 1 | Đủ | 190.000 | 190.000 | 190.000 | KHỚP | 0 | 0 | Hoàn tất |
| CS_DEMO_02 | 1 / 1 / 1 | Đủ | 280.000 | 280.000 | 280.000 | KHỚP | 0 | 0 | Hoàn tất |
| CS_DEMO_03 | 1 / 0 / 1 | Đủ | 190.000 | 190.000 | 380.000 | THỪA/TRÙNG | 0 | 190.000 | Phụ huynh chuyển 2 lần; NV A và NV B xác nhận riêng để hoàn theo quy định |
| CS_DEMO_04 | 1 / 1 / 0 | Đủ | 250.000 | 250.000 | 160.000 | SỔ GHI > SAO KÊ | 90.000 | 0 | Phụ huynh mới chuyển tiền bộ, chưa tính áo lẻ; NV A lập bút toán điều chỉnh, nhắn riêng gia đình |
| CS_DEMO_05 | 0 / 1 / 1 | Đủ | 120.000 | 120.000 | 120.000 | KHỚP | 0 | 0 | Hoàn tất |
| CS_DEMO_06 | 1 / 0 / 1 | Chưa nhận | 190.000 | 190.000 | 0 | SỔ GHI > SAO KÊ | 190.000 | 0 | Sổ ghi thu nhưng không có giao dịch và chưa nhận đồ; NV B kiểm tra ghi nhầm mã, báo HT D |
| CS_DEMO_07 | 2 / 0 / 1 | Đủ | 350.000 | 350.000 | 350.000 | KHỚP | 0 | 0 | Hoàn tất |
| CS_DEMO_08 | 1 / 0 / 1 | Chưa nhận | 190.000 | 0 | 0 | CÒN PHẢI THU | 190.000 | 0 | Chờ xác minh giao dịch chưa rõ mã GD_CS09; không tự gán |
| CS_DEMO_09 | 1 / 1 / 1 | Đủ | 280.000 | 280.000 | 280.000 | KHỚP | 0 | 0 | Hoàn tất |
| CS_DEMO_10 | 0 / 0 / 1 | Chưa nhận | 30.000 | 0 | 0 | CÒN PHẢI THU | 30.000 | 0 | GVCN 7B nhắn riêng phụ huynh xác nhận nhu cầu đăng ký |
| **Cộng** | **9 bộ / 3 áo / 9 sổ** | **7/10 đủ** | **2.070.000** | **1.850.000** | **1.760.000** | **5–1–2–2** | **500.000** | **190.000** | **Hạn chốt: 20/12/2026** |

Giao dịch chưa xác định mã trên trang `SaoKe`: `GD_CS09`, ngày 12/12/2026, số tiền 190.000 đồng, nội dung "Chuyen tien dong phuc 7B". Công thức tách mã `CS_DEMO_` trả rỗng, gắn nhãn `CHƯA XÁC ĐỊNH MÃ`. Tổng sao kê = 1.760.000 + 190.000 = 1.950.000 đồng.
Kiểm tra chéo: 2.070.000 (phải thu) − 1.760.000 (sao kê có mã) = 310.000 = 500.000 (còn phải thu) − 190.000 (thừa). Không có sai số công thức.

**Phần C. Bảng tách quyền và kiểm tra xung đột**

| Bước nghiệp vụ | Nhân sự chính | Nhân sự dự phòng | Công thức kiểm xung đột |
|---|---|---|---|
| Tổng hợp phiếu đăng ký và bàn giao hàng | PHT phụ trách CSVC (PHT C) | Nhân viên thiết bị (NV E) | Độc lập với thu tiền |
| Lập dự toán và ghi sổ thu | Kế toán (NV A) | Nhân viên văn phòng (NV F) | Không tự kiểm |
| Kiểm dự toán | PHT phụ trách CSVC (PHT C) | PHT chuyên môn (PHT G) | `=IF(B2=B3;"XUNG ĐỘT";"Đạt")` → Đạt |
| Đối soát sổ thu – sao kê | Thủ quỹ (NV B) | PHT chuyên môn (PHT G) | `=IF(B2=B4;"XUNG ĐỘT";"Đạt")` → Đạt |
| Duyệt dự toán và biên bản đối soát | Hiệu trưởng (HT D) | Người được ủy quyền bằng văn bản | `=IF(OR(B5=B2;B5=B4);"XUNG ĐỘT";"Đạt")` → Đạt |
| Thực hiện chi trả nhà cung cấp/hoàn tiền | Người được HT giao trên hệ thống cấp phép | Theo phân quyền tài khoản đơn vị | AI không giao dịch |

**Phần D. SOP đối soát khoản thu đăng ký tự nguyện và thuyết minh nháp**

1. Khóa danh sách đăng ký theo cỡ/loại bằng biểu mẫu của PHT C; ban hành mẫu chuyển khoản `MAHS_DPK7`.
2. Kế toán lập dự toán, nhập số lượng đăng ký vào công thức tính phải thu, không gõ tay tổng tiền từng em.
3. Trong tuần thu, Kế toán ghi sổ thu hằng ngày; cuối tuần Thủ quỹ (NV B) xuất sao kê và đối soát từng mã.
4. PHT C đối chiếu cột `Đã nhận` với cột `Trạng thái` để tránh phát nhầm hoặc sót hàng.
5. Kế toán và GVCN xác minh riêng các dòng lệch trong 3 ngày làm việc; trình HT D duyệt xử lý theo quy định tài chính hiện hành và lưu hồ sơ điện tử phân quyền (Điều 21 khoản 4 TT 15/2026; Điều 4 NĐ 356/2025; Điều 3 Luật 91/2025).

**Thuyết minh chênh lệch nháp do trợ lý soạn thảo tạo theo prompt `p-m11` từ bảng tổng hợp ẩn danh, đã hiệu chỉnh** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Đợt thu đăng ký tự nguyện đồng phục và sổ tay KHTN lớp 7B (10 học sinh mẫu giả lập) có tổng phải thu 2.070.000 đồng, sổ ghi thu 1.850.000 đồng, sao kê 1.950.000 đồng gồm 1.760.000 đồng đã gắn mã và 190.000 đồng chưa xác định mã (01 giao dịch). Phân loại: 5/10 khớp, 1/10 chuyển trùng 190.000 đồng, 2/10 sổ ghi lớn hơn sao kê (90.000 đồng và 190.000 đồng), 2/10 còn phải thu. Hiện chưa điều chỉnh số gốc; Thủ quỹ và Kế toán đang phối hợp xác minh chứng từ, hạn báo cáo Hiệu trưởng duyệt ngày 20/12/2026."
*Phần người đối soát đã sửa:* bổ sung chi tiết đối chiếu 7/10 em đã nhận hàng để Hiệu trưởng thấy rõ mối liên hệ giữa tiền và hiện vật; xóa nhận định suy đoán của AI rằng "giao dịch 190.000 đồng chắc chắn thuộc trường hợp thiếu 190.000 đồng" nhằm bảo đảm tuân thủ nguyên tắc chỉ gán mã sau khi phụ huynh xác nhận (Điều 17 khoản 5 TT 15/2026).

## 3. Vì sao mẫu này đạt

Mẫu giải quyết trọn vẹn yêu cầu của bốn tiêu chí rubric bài M11 trong bối cảnh phức tạp hơn của cấp THCS. Thứ nhất, dự toán và thực chi khớp công thức từng hạng mục, giải thích chênh lệch 2.350.000 đồng rõ ràng bằng số bộ đồng phục, áo lẻ, sổ tay rút đơn và khoản dự phòng chưa chi. Thứ hai, bảng đối soát thay cột phải thu cố định bằng công thức số lượng nhân đơn giá theo cỡ/loại và kết hợp cột bàn giao hiện vật, đồng thời vẫn bảo toàn phép kiểm tra chéo 2.070.000 − 1.760.000 = 500.000 − 190.000. Thứ ba, ma trận tách quyền phân rạch ròi vai trò kiểm hàng của PHT, ghi sổ của Kế toán, đối soát của Thủ quỹ và duyệt của Hiệu trưởng, kèm nhân sự dự phòng không gây xung đột. Thứ tư, bản nháp AI từ prompt `p-m11` chỉ nhận bảng tổng hợp không có mã học sinh và được người đối soát loại bỏ ngay chi tiết suy đoán gán mã. Để nâng lên mức vượt yêu cầu, trường có thể bổ sung bảng theo dõi tỷ lệ giao dịch đúng cú pháp chuyển khoản giữa học kỳ I và học kỳ II.

## 4. Điều chỉnh cho trường của bạn

Nếu trường THCS tổ chức thu cùng lúc nhiều khoản tự nguyện khác nhau (như đồng phục, tài liệu học tập, câu lạc bộ), tách mỗi khoản thành một trang tính riêng có mã khoản khác nhau trong cú pháp chuyển khoản để công thức `SUMIF` không cộng nhầm. Trường không có thủ quỹ biên chế thì giao PHT phụ trách chuyên môn làm người đối soát sao kê và giữ nguyên vai trò kiểm hàng cho PHT phụ trách CSVC. Trường vùng khó chưa triển khai chuyển khoản đồng bộ thì dùng sổ thu giấy hai liên kết hợp phiếu ký nhận đồng phục, hai người độc lập đối chiếu cuối tuần và ghi rõ 4 trạng thái trước khi trình Hiệu trưởng ký duyệt.
