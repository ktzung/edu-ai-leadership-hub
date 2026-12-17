---
id: smp-ld-plc-va-pilot-30-60-90--mn
lessonId: ld-plc-va-pilot-30-60-90
level: MN
title: "Hồ sơ PLC và kế hoạch pilot 30–60–90 bộ thẻ in không màn hình – Trường Mầm non Hoa Mai"
productType: "Phiếu phản biện PLC + Nhật ký phiên bản v1.0→v1.1 + Kế hoạch pilot 30–60–90 + Báo cáo ngày 90 theo khối (P7)"
summary: "Sản phẩm nộp vào P7 của Trường Mầm non Hoa Mai (hư cấu), trình bày quy trình phản biện mẫu kho thẻ in đã kiểm và phiếu quan sát hành vi trên PLC, cùng lộ trình pilot 30–60–90 ở Khối Mẫu giáo nhỡ đối chiếu với Khối Mẫu giáo bé."
sessionIds: [b7]
portfolioId: P7
aiLevel: 2
school: "Trường Mầm non Hoa Mai, xã Phú Xuân (hư cấu), 9 lớp, 240 trẻ, 22 giáo viên"
roles: [HT, PHT, TTCM, GV]
legalRefs:
  - id: tt18-2026
    article: "Bảng 1: GV mầm non (tr. 7–18)"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: qd3276-2024
    article: "Phụ lục: Bộ chỉ số"
reviewChecklist:
  - "Mẫu đăng thư mục PLC chỉ gồm storyboard và bộ thẻ in trống, tuyệt đối không đăng ảnh trẻ hay phiếu quan sát có mã trẻ."
  - "Phiếu phản biện được chấm bởi giáo viên khác tác giả gốc theo rubric 4 tiêu chí 0–3, có ghi nhận người góp ý và nhật ký v1.0 sang v1.1."
  - "Kế hoạch pilot có số đo baseline 2 tuần trước khi đổi, chỉ số ghi rõ công thức, mẫu số và chỉ tiêu chỉ ghi là ví dụ."
  - "Quy tắc quyết định ngày 30 và ngày 90 được viết trước ngày 1, có điều kiện dừng rõ ràng."
  - "Báo cáo ngày 90 tổng hợp theo khối, không xếp hạng cá nhân hay lớp và phân biệt rõ tương quan với tác động."
commonMistakes:
  - "Tuyên bố cam kết giảm 50% thời gian chuẩn bị đồ dùng cho giáo viên mầm non trước khi đo baseline."
  - "Đăng ảnh trẻ đang chơi cùng thẻ in hoặc phiếu quan sát có tên cháu lên thư mục PLC dùng chung."
  - "Gộp kết quả chấm chỉ số nội bộ của pilot vào điểm đánh giá chuyển đổi số theo QĐ 3276/QĐ-BGDĐT mà chưa đối chiếu phụ lục gốc."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, có dùng trợ lý soạn thảo (Mức 2) để lập khung rủi ro sai lệch số liệu rồi Phó hiệu trưởng xóa lời hứa kết quả và chỉnh lại theo thực tế mầm non."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Hoa Mai (hư cấu) tại xã Phú Xuân có 9 lớp (3 lớp mẫu giáo bé, 3 lớp mẫu giáo nhỡ, 3 lớp mẫu giáo lớn), 240 trẻ và 22 giáo viên. Thời gian qua, các cô thường chia sẻ file thẻ tranh và giáo án trực tiếp vào nhóm nhắn tin chung của trường, dẫn đến có lúc cùng một chủ đề "Thế giới thực vật" xuất hiện 7 tệp mang tên "ban-chot-cuoi", trong đó một bộ thẻ có hình sai thực tế vẫn bị nhiều lớp in nhầm; đồng thời tên cô giáo đầu tiên thiết kế bộ thẻ bị mất khi người khác sửa lại vài chữ rồi gửi lại.

Hiệu trưởng giao Phó hiệu trưởng chuyên môn (PHT A) thiết lập thư mục PLC nội bộ chỉ đăng mẫu đã qua phản biện rubric, đồng thời chạy thí điểm (pilot) 30–60–90 ngày cho bộ khung chuẩn bị hoạt động không màn hình kèm phiếu quan sát hành vi tại Khối Mẫu giáo nhỡ (6 giáo viên) và chọn Khối Mẫu giáo bé (6 giáo viên) làm khối đối chiếu. Toàn bộ số liệu dưới đây là dữ liệu giả lập; lưu ý các chỉ số pilot là chỉ số vận hành nội bộ, không thay thế bộ chỉ số CĐS mầm non QĐ 3276/QĐ-BGDĐT (nguồn thứ cấp, cần kiểm tra bản gốc khi tự đánh giá chính thức).

## 2. Sản phẩm mẫu

**HỒ SƠ P7 – CỘNG ĐỒNG CHUYÊN MÔN (PLC) VÀ PILOT 30–60–90 NGÀY TẠI CƠ SỞ GIÁO DỤC MẦM NON**
Trường Mầm non Hoa Mai (hư cấu) · Phụ trách: PHT A · Phê duyệt: Hiệu trưởng · Ngày lập kế hoạch: 17/12/2026

### Phần A. Phiếu phản biện mẫu trên PLC và nhật ký phiên bản

**Tên mẫu thử nghiệm:** `bo_chuan_bi_khong_man_hinh_v1.0_KhoiNho.docx` (gồm khung storyboard 4 ô, bộ 6 thẻ in A5 đã kiểm hình và khung phiếu quan sát hành vi trống; tuyệt đối không đính kèm ảnh trẻ hoặc phiếu đã ghi mã trẻ).
**Tác giả gốc:** GV A (Khối Mẫu giáo nhỡ) · **Người phản biện (khác tác giả):** Tổ trưởng Khối Mẫu giáo lớn (GV D) · **Ngày phản biện:** 10/12/2026.

| Tiêu chí phản biện (thang 0–3) | Mức chấm | Minh chứng cụ thể từ tệp mẫu | Góp ý cần chỉnh sửa |
|---|---|---|---|
| 1. Ranh giới không màn hình & an toàn đồ dùng | 3 | 4/4 khung dùng vật thật và thẻ giấy bo góc, có mục dự phòng vẽ tay | Giữ nguyên |
| 2. Độ rõ của cấu trúc storyboard và thẻ in | 2 | Có nhãn "GV đã kiểm" ở 6 thẻ, nhưng thiếu ô ghi nguồn hình gốc | Thêm cột "Nguồn hình" vào bảng kiểm thẻ |
| 3. Bảo vệ dữ liệu trẻ em trên phiếu quan sát | 3 | Phiếu trống chỉ có cột mã trẻ, hành vi quan sát và việc cô thử tiếp | Ghi thêm dòng nhắc "Lưu ở thư mục phân quyền của lớp" |
| 4. Khả năng dùng lại ở các lớp khác | 2 | Hợp trẻ 4–5 tuổi, nhưng cỡ chữ hướng dẫn còn nhỏ khi in A5 | Tăng cỡ chữ hướng dẫn lên 13pt để dễ đọc nhanh |

**Quyết định phản biện:** Đạt điều kiện đăng PLC (không tiêu chí nào dưới mức 2) sau khi hoàn tất 2 góp ý nhỏ.

**Nhật ký phiên bản lưu tại thư mục PLC nội bộ (phân quyền: tổ soạn sửa bản nháp, toàn trường chỉ xem bản đã đăng):**

| Phiên bản | Ngày | Tác giả gốc | Người sửa / góp ý | Nội dung thay đổi | Trạng thái |
|---|---|---|---|---|---|
| v1.0 | 12/12/2026 | GV A | Phản biện: GV D | Đăng bản chuẩn đầu tiên đưa vào thí điểm 30 ngày tại Khối Mẫu giáo nhỡ | Ngừng dùng từ 20/01/2027 (chuyển thư mục Lưu trữ) |
| v1.1 | 20/01/2027 | GV A | Sửa: GV A; góp ý: GV B, GV C | Bổ sung cột nguồn hình, tăng cỡ chữ 13pt, rút gọn 2 ô nhập trùng ngày và chủ đề trên phiếu quan sát | Đang dùng chính thức |

### Phần B. Kế hoạch pilot 30–60–90 và quy tắc quyết định viết trước

PHT A dùng khung câu lệnh `p-ld-plc-va-pilot-30-60-90` trong Lab L07 để rà soát các yếu tố gây nhiễu số liệu.

**Đoạn nháp do trợ lý soạn thảo gợi ý** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
> "Cam kết sau 30 ngày áp dụng mẫu mới, giáo viên mầm non chắc chắn giảm 35% thời gian soạn đồ dùng và 100% lớp đạt chuẩn chuyển đổi số mầm non."

**Chỉnh sửa của PHT A:** Xóa toàn bộ cụm từ "cam kết", "chắc chắn giảm 35%" và câu gắn với chuẩn CĐS; thay bằng chỉ tiêu ví dụ có mẫu số và viết rõ điều kiện dừng trước ngày 1.

- **Phạm vi:** Thí điểm tại Khối Mẫu giáo nhỡ (3 lớp, 6 GV); đối chiếu tại Khối Mẫu giáo bé (3 lớp, 6 GV vẫn làm theo cách cũ và ghi cùng phiếu đo). Khối Mẫu giáo lớn chưa đổi trong 90 ngày.
- **Đo baseline (2 tuần trước ngày 1):** Mỗi GV ghi giờ bắt đầu – kết thúc khi chuẩn bị 1 hoạt động khám phá mới (tổng 12 lượt đo/khối/kỳ), tự ghi số phút trẻ nhìn màn hình trong tuần và PHT rà 30 phiếu quan sát ngẫu nhiên (10 phiếu/lớp) để đếm số phiếu chỉ ghi hành vi.
- **Chỉ số đo và công thức (chỉ tiêu nêu chỉ là ví dụ tham khảo):**
  1. *Thời gian trung vị chuẩn bị 1 hoạt động (phút):* Trung vị 12 lượt đo/kỳ của khối. Chỉ tiêu ví dụ: giảm khoảng 20% so với baseline.
  2. *Tỉ lệ phiếu quan sát đúng chuẩn hành vi:* `(Số phiếu chỉ ghi hành vi thấy/nghe được) / (Tổng 30 phiếu rà soát)`.
  3. *Số phút trẻ nhìn màn hình trong giờ hoạt động:* Tổng phút ghi nhận trong tuần (mục tiêu bắt buộc: 0 phút).
- **Quy tắc quyết định viết trước ngày 1:**
  - *Mốc ngày 30:* Nếu số phút màn hình = 0, không phát sinh lộ dữ liệu trẻ và thời gian chuẩn bị không tăng quá 10% so với baseline → chuyển sang giai đoạn 31–60 (coaching 1:1 và sửa thành v1.1). *Điều kiện dừng ngay:* nếu có sự cố gửi ảnh/thông tin trẻ lên AI hoặc mẫu mới làm tăng gánh nặng chuẩn bị trên 20%.
  - *Mốc ngày 90:* Chỉ xét nhân rộng sang Khối Mẫu giáo lớn và Mẫu giáo bé khi cả 3 chỉ số của Khối Mẫu giáo nhỡ cải thiện rõ hơn Khối đối chiếu, không có sự cố dữ liệu và tối thiểu 4/6 GV trong khối chọn mức "dễ dùng hơn".

### Phần C. Bảng tổng hợp số liệu theo khối và báo cáo ngày 90 (dữ liệu giả lập)

Sự kiện bất thường đã ghi nhận: Tuần 5 trùng tuần chuẩn bị lễ hội mùa xuân nên số lượt chuẩn bị hoạt động khám phá bị gián đoạn 1 tuần; nhà trường lùi mốc chốt số liệu 7 ngày và không xóa bỏ số đo thực tế.

| Chỉ số (mỗi kỳ 12 lượt đo/khối) | Khối Nhỡ (baseline) | Khối Nhỡ (ngày 30) | Khối Nhỡ (ngày 90) | Khối Bé đối chiếu (baseline) | Khối Bé (ngày 30) | Khối Bé (ngày 90) |
|---|---|---|---|---|---|---|
| Thời gian trung vị chuẩn bị 1 hoạt động (phút) | 46 | 39 (−15,2%) | 34 (−26,1%) | 48 | 47 (−2,1%) | 46 (−4,2%) |
| Phiếu quan sát chỉ ghi hành vi (trên 30 phiếu) | 14/30 | 25/30 | 29/30 | 15/30 | 16/30 | 16/30 |
| Số phút trẻ nhìn màn hình trong giờ hoạt động | 8 phút | 0 phút | 0 phút | 6 phút | 5 phút | 5 phút |

**Báo cáo ngày 90 (trình Hiệu trưởng – tổng hợp theo khối, không xếp hạng cá nhân):**
> Khối Mẫu giáo nhỡ đã thử nghiệm bộ chuẩn bị hoạt động không màn hình v1.1 (tác giả gốc GV A; góp ý GV B, GV C). Thời gian trung vị chuẩn bị giảm từ 46 xuống 34 phút (−26,1% sau 90 ngày, vượt mốc ngày 30 là −15,2% sau khi rút gọn 2 ô trùng ở bản v1.1); trong cùng giai đoạn, Khối Mẫu giáo bé làm theo cách cũ chỉ giảm 4,2%. Số phiếu quan sát ghi đúng hành vi tăng từ 14/30 lên 29/30 và thời lượng màn hình duy trì 0 phút. Chênh lệch này cho thấy bộ mẫu và hỗ trợ 1:1 có mối liên hệ tích cực với mức cải thiện; tuy nhiên cỡ mẫu nhỏ (12 lượt/kỳ) và có yếu tố giáo viên quen dần thao tác nên chưa đủ để khẳng định tác động tuyệt đối. Đề xuất: nhân rộng bản v1.1 sang Khối Mẫu giáo lớn trước trong 30 ngày tiếp theo, giữ nguyên quy tắc không xếp hạng lớp. Các cô Khối Mẫu giáo nhỡ đã đọc và góp ý dự thảo báo cáo ngày 16/03/2027. Hiệu trưởng duyệt: (chờ ký).

## 3. Vì sao mẫu này đạt

Hồ sơ đạt đầy đủ 4 tiêu chí trong rubric của bài `ld-plc-va-pilot-30-60-90`. Về baseline và mẫu đo, kế hoạch đo đủ 2 tuần trước khi áp dụng, dùng cùng cách tính trung vị với cỡ mẫu 12 lượt/kỳ, có khối đối chiếu (Khối Mẫu giáo bé) và ghi nhận trung thực sự kiện bất thường tuần lễ hội. Về quy tắc quyết định, mẫu đã xóa bỏ hoàn toàn câu hứa của bản nháp AI, ghi rõ chỉ tiêu −20% chỉ là ví dụ, không coi kết quả ngày 30 (−15,2%) là thất bại mà chuyển sang giai đoạn coaching và sửa bản v1.1 đúng như quy tắc viết trước. Về phản biện và tác giả, người phản biện (GV D) khác tác giả gốc (GV A), nhật ký phiên bản giữ nguyên tên tác giả gốc và ghi nhận người góp ý, bản v1.0 được lưu trữ rõ ngày ngừng dùng. Về báo cáo theo tổ, số liệu chỉ tổng hợp ở cấp khối, tuyệt đối không nêu tên hay xếp hạng từng giáo viên, có câu phân biệt rõ tương quan và tác động, đồng thời bảo vệ nghiêm ngặt dữ liệu trẻ em theo Luật 91/2025 và NĐ 356/2025.

## 4. Điều chỉnh cho trường của bạn

Nếu trường mầm non có quy mô nhỏ (chỉ 3–5 lớp, mỗi khối chỉ có 1–2 giáo viên), gộp số liệu thành 2 nhóm (Nhóm nhà trẻ – mẫu giáo bé và Nhóm mẫu giáo nhỡ – lớn) khi báo cáo để tránh lộ số liệu cá nhân của từng cô. Trường có điểm trường lẻ không có mạng nội bộ thì dùng sổ phiên bản in giấy kẹp trong bìa hồ sơ cứng và cập nhật hàng tháng khi họp toàn trường. Khi đối chiếu mức độ chuyển đổi số cuối năm theo QĐ 3276/QĐ-BGDĐT, Hiệu trưởng cần kiểm tra toàn văn phụ lục gốc thay vì lấy trực tiếp kết quả pilot nội bộ để chấm điểm.
