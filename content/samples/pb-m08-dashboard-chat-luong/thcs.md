---
id: smp-pb-m08-dashboard-chat-luong--thcs
lessonId: pb-m08-dashboard-chat-luong
level: THCS
title: "Dashboard chất lượng khối 9 có mẫu số và bảng rà soát – Trường THCS Minh Họa"
productType: "Dashboard bảng tính + Bảng hành động rà soát + SOP 7 bước (P6)"
summary: "Sản phẩm P6 hoàn chỉnh cho trường THCS hư cấu 24 lớp: dashboard chất lượng khối 9 giữa học kỳ I (Toán và Ngữ văn) tách 3 học sinh thiếu điểm khỏi điểm 0, ẩn nhóm 9CĐ dưới 5 học sinh và chặn suy ngược."
sessionIds: [b6]
portfolioId: P6
aiLevel: 2
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 24 lớp, 960 học sinh, 52 giáo viên"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: ct37-2026
    article: "không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: tt22-2021
  - id: tt89-2026
reviewChecklist:
  - "Mọi tỷ lệ đều ghi rõ tử số/mẫu số và mọi điểm trung bình đều chia cho số học sinh có điểm, không chia cho sĩ số."
  - "Ba học sinh lớp 9A2 chưa có điểm Toán được tách riêng ở cột thiếu điểm, không bị biến thành điểm 0."
  - "Nhóm 9CĐ (4 học sinh) hiển thị 'mẫu quá nhỏ' và dòng tổng khối chỉ tính trên 4 lớp ≥ 5 học sinh để chặn suy ngược."
  - "Bảng hành động rà soát nêu rõ câu hỏi cần kiểm chứng, người phụ trách và hạn, không xếp hạng lớp hay giáo viên."
  - "Phần nhận xét chỉ rõ tương quan lượt truy cập kho bài tập không chứng minh nhân quả và có quyền chia sẻ chỉ xem cho BGH, TTCM."
commonMistakes:
  - "Quên điều kiện '>=5' trong hàm SUMIFS ở dòng tổng khối khiến người đọc trừ ra được điểm trung bình 7,5 của nhóm 9CĐ."
  - "Kết luận lớp 9A2 học kém do giáo viên dạy chưa tốt trước khi kiểm tra 3 em thiếu điểm và câu hỏi sai nhiều nhất."
  - "Dán danh sách điểm chi tiết từng học sinh vào công cụ AI công cộng thay vì chỉ dán bảng tổng hợp theo lớp."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu giả lập của bài M08 (ds-m08-chat-luong-khoi9); sử dụng trợ lý soạn thảo (Mức 2) theo prompt p-m08 viết nháp nhận xét rồi PHT đối chiếu và sửa lại."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu, xã Hòa Bình) có 24 lớp, 960 học sinh và 52 giáo viên. Sau kỳ kiểm tra giữa học kỳ I khối 9, trước phiên họp hội đồng sư phạm xuất hiện nhận xét cảm tính "9A2 học kém hẳn, cần xem lại giáo viên Toán" và "9CĐ tốt nhất khối". Khi gom dữ liệu từ 5 tệp bảng điểm, PHT chuyên môn phát hiện lớp 9A2 có 3 em nghỉ dài ngày chưa kiểm tra bù bị điền thành điểm 0 (kéo điểm TB tụt từ 5,70 xuống 5,25), còn nhóm 9CĐ chỉ có 4 học sinh. PHT dùng Lab L09 và bảng tính dựng bộ dashboard chất lượng khối 9 (môn Toán và Ngữ văn) kèm bảng hành động rà soát và SOP 7 bước để nộp minh chứng P6 theo TT 22/2021 (đã được sửa đổi bởi TT 89/2026). Toàn bộ số liệu dưới đây là giả lập theo lớp, không chứa tên học sinh.

## 2. Sản phẩm mẫu

**HỒ SƠ P6 – DASHBOARD CHẤT LƯỢNG KHỐI 9 GIỮA HỌC KỲ I (TOÁN & NGỮ VĂN)**
Trường THCS Minh Họa (hư cấu) · Người lập: PHT chuyên môn · Nguồn: Sổ điểm điện tử tổng hợp theo lớp (xuất ngày 12/11/2026) · Cài đặt chia sẻ: Chỉ BGH và TTCM ở quyền **Người xem** (tắt liên kết công khai)

### Phần A. Trang "ChiSo" – Bảng số liệu tổng hợp và công thức chặn suy ngược

**1. Môn Toán – Giữa học kỳ I** (ngưỡng rà soát nội bộ: dưới 5 `≥ 20,0%` hoặc thiếu điểm `≥ 5,0%`):

| Lớp | Sĩ số | Có điểm | Thiếu điểm | Tổng điểm | Điểm TB | Dưới 5 | Tỷ lệ dưới 5 | Tỷ lệ thiếu | Lượt vào kho bài tập (giả lập) | Cờ rà soát |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 9A1 | 40 | 39 | 1 | 265,2 | 6,80 | 4 | 10,3% | 2,5% | 312 | |
| 9A2 | 38 | 35 | 3 | 199,5 | 5,70 | 9 | 25,7% | 7,9% | 148 | CẦN RÀ SOÁT |
| 9A3 | 41 | 41 | 0 | 274,7 | 6,70 | 5 | 12,2% | 0,0% | 290 | |
| 9A4 | 36 | 36 | 0 | 226,8 | 6,30 | 6 | 16,7% | 0,0% | 205 | |
| 9CĐ | 4 | – | – | – | mẫu quá nhỏ | – | mẫu quá nhỏ | mẫu quá nhỏ | mẫu quá nhỏ | |
| **Khối 9 Toán (4 lớp ≥ 5 HS)** | **155** | **151** | **4** | **966,2** | **6,40** | **24** | **15,9%** | **2,6%** | **955** | **1 lớp rà soát** |

**2. Môn Ngữ văn – Giữa học kỳ I** (tóm tắt dòng khối trên 4 lớp ≥ 5 HS):
- Tổng lượt có điểm: `154/155` học sinh (thiếu `1` em = `0,6%`). Tổng điểm: `1.012,8` → Điểm TB khối: `6,58`.
- Số bài dưới 5: `14/154 = 9,1%`. Không có lớp nào vượt ngưỡng rà soát nội bộ.

**Công thức kiểm tra và chặn suy ngược trên trang tính:**
- Kiểm tra sĩ số (`DuLieu!I2`): `=IF(E2+F2<>D2;"LỖI sĩ số";IF(H2>E2;"LỖI dưới 5 > có điểm";""))`
- Điểm TB có ẩn nhóm nhỏ (`DuLieu!J2`): `=IF(D2<5;"mẫu quá nhỏ";ROUND(G2/E2;2))`
- Tổng lượt có điểm khối Toán (`ChiSo!B2`): `=SUMIFS(DuLieu!E:E;DuLieu!C:C;"Toán";DuLieu!D:D;">=5")` → trả về `151` (không cộng 4 em nhóm 9CĐ nên chặn hoàn toàn việc trừ ngược ra điểm 7,5 của nhóm nhỏ).

### Phần B. Trang "HanhDong" – Bảng nhóm cần rà soát (thay thế bảng xếp hạng)

| Nhóm | Dấu hiệu (có mẫu số) | Câu hỏi cần trả lời | Người phụ trách | Hạn | Kết quả rà soát |
|---|---|---|---|---|---|
| 9A2 – Toán | Dưới 5: 9/35 = 25,7%; thiếu điểm: 3/38 = 7,9% | Ba học sinh thiếu điểm đã có lịch kiểm tra bù chưa? Trong 9 bài dưới 5, câu hỏi/dạng bài nào sai nhiều nhất? Lịch dạy Toán của lớp có bị gián đoạn trong tháng qua không? | TTCM Toán, GVCN 9A2 | 26/11/2026 (2 tuần) | Cập nhật trước kỳ họp cuối kỳ I |
| 9A4 – Toán | Dưới 5: 6/36 = 16,7% (dưới ngưỡng 20%) | Không cần hành động đột xuất; tổ Toán theo dõi thêm xu hướng ở kỳ kiểm tra cuối học kỳ I | TTCM Toán | Cuối HK I | Đang theo dõi |

### Phần C. Nhận xét trình hội đồng (đối chiếu bản nháp AI và bản đã sửa)

**Bản nháp do trợ lý AI gợi ý từ bảng tổng hợp trên** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Lớp 9A2 có điểm trung bình Toán thấp nhất khối (5,70) vì học sinh ít vào kho bài tập trực tuyến nhất (chỉ 148 lượt so với 312 lượt của 9A1). Nhà trường nên yêu cầu giáo viên 9A2 giao bài bắt buộc trên kho trực tuyến hàng ngày để nâng điểm lên bằng 9A1."

**Bản PHT đã sửa trước khi trình Hiệu trưởng phê duyệt:**
"Giữa học kỳ I khối 9 (tính trên 4 lớp từ 5 học sinh trở lên): môn Toán đạt điểm TB 6,40 trên 151 học sinh có điểm (4 em chưa có điểm, chưa tính vào mẫu số), tỷ lệ dưới 5 là 24/151 = 15,9%. Lớp 9A2 vượt ngưỡng rà soát nội bộ (dưới 5: 9/35 = 25,7%; thiếu điểm: 3/38 = 7,9%); Tổ Toán và GVCN 9A2 rà soát trong 2 tuần để bố trí kiểm tra bù và hỗ trợ kiến thức hổng. Môn Ngữ văn (154 lượt có điểm, TB 6,58, dưới 5: 14/154 = 9,1%) không có lớp vượt ngưỡng. Lưu ý về cột lượt truy cập kho bài tập: thứ tự lượt truy cập đi cùng chiều với điểm TB Toán, tuy nhiên **tương quan không chứng minh nhân quả** (có thể học sinh nắm vững bài thường chủ động vào kho nhiều hơn, hoặc khác biệt về thiết bị ở nhà). Nhóm 9CĐ (4 học sinh) ẩn số liệu theo quy ước bảo vệ nhóm nhỏ. Dashboard chỉ phục vụ rà soát hỗ trợ, không xếp hạng lớp hay giáo viên (Chỉ thị 37/CT-TTg)."

### Phần D. SOP 7 bước vận hành sau mỗi kỳ kiểm tra

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Xuất dữ liệu tổng hợp theo lớp từ sổ điểm điện tử (bỏ tên học sinh) | Nhân viên dữ liệu | PHT | Sau khóa điểm +3 ngày |
| 2 | Chạy công thức kiểm tra sĩ số, xác minh lại mọi dòng báo LỖI | Nhân viên dữ liệu | PHT | +4 ngày |
| 3 | Cập nhật trang ChiSo, kiểm tra nhóm < 5 HS đã ẩn và chặn suy ngược | PHT | PHT | +5 ngày |
| 4 | Lập bảng HanhDong cho các nhóm chạm ngưỡng sàng lọc | PHT, TTCM | PHT | +6 ngày |
| 5 | Viết nhận xét (AI chỉ viết nháp từ bảng tổng hợp; người xóa mọi câu gán nguyên nhân) | PHT | PHT | +7 ngày |
| 6 | Phê duyệt và cài đặt quyền Người xem cho BGH, TTCM trước họp hội đồng | PHT | HT | Trước họp 2 ngày |
| 7 | Điền kết quả rà soát vào cột cuối bảng HanhDong để đối chiếu kỳ sau | TTCM | PHT | Đúng hạn từng dòng |

## 3. Vì sao mẫu này đạt

Sản phẩm đạt trọn vẹn mức "tốt" ở cả bốn tiêu chí rubric bài M08. Thứ nhất, mọi con số Toán và Ngữ văn khối 9 đều có tử số, mẫu số, kỳ dữ liệu và nguồn rõ ràng, khớp chính xác các ca kiểm thử của bài học (9A2 Toán 199,5/35 = 5,70; khối Toán 966,2/151 = 6,40; khối Ngữ văn 1.012,8/154 = 6,58). Thứ hai, xử lý mẫu mực cả ba bẫy dữ liệu: tách 3 học sinh thiếu điểm khỏi điểm 0, ẩn nhóm 9CĐ dưới 5 học sinh và dùng điều kiện `>=5` ở dòng khối để chặn phép trừ suy ngược. Thứ ba, bảng hành động và SOP 7 bước đưa dữ liệu về đúng mục đích hỗ trợ chuyên môn thay vì xếp hạng giáo viên theo tinh thần Chỉ thị 37/CT-TTg. Thứ tư, phần nhận xét chỉnh sửa từ bản nháp AI thể hiện tư duy phản biện rõ ràng giữa tương quan và nhân quả. Để vượt yêu cầu hơn nữa, trường có thể theo dõi thêm chỉ số hiệu quả (số nhận xét có mẫu số trong biên bản họp hội đồng) qua 2 học kỳ liên tiếp.

## 4. Điều chỉnh cho trường của bạn

Đối với các môn lớp 9 có đề kiểm tra chung cuối học kỳ của Sở GD&ĐT (nếu áp dụng theo Điều 20 khoản 5 TT 89/2026), nhà trường vẫn dùng đúng cấu trúc dashboard này để rà soát lỗ hổng kiến thức chuẩn bị ôn tập cuối năm, tuyệt đối không biến thành bảng xếp hạng thi đua giáo viên. Với trường THCS có quy mô nhỏ (mỗi khối chỉ 2–3 lớp), gộp chung bảng Toán, Ngữ văn và Tiếng Anh trên cùng một trang ChiSo có bộ lọc theo môn để họp liên tổ thuận tiện. Nếu trường chưa cấp tài khoản đám mây đồng bộ, vận hành hoàn toàn trên tệp Excel ngoại tuyến có đặt mật khẩu mở tệp và chỉ trình chiếu trong cuộc họp hội đồng.
