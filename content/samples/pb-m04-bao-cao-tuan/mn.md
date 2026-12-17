---
id: smp-pb-m04-bao-cao-tuan--mn
lessonId: pb-m04-bao-cao-tuan
level: MN
title: "Hệ thống báo cáo tuần không nhập lại cho 5 tổ khối và bán trú – Trường Mầm non Hướng Dương"
productType: "Thiết kế biểu mẫu Google Forms + bảng dữ liệu kiểm lỗi tự động + trang tổng hợp có mẫu số + SOP 7 bước + số đo thời gian"
summary: "Sản phẩm báo cáo tuần hoàn chỉnh không nhập lại của một trường mầm non hư cấu gồm 4 tổ khối độ tuổi và tổ văn phòng – nuôi dưỡng, tự phát hiện lỗi số hoạt động vượt kế hoạch, tách rõ tổ chưa nộp khỏi số 0 và chặn thu thập ảnh hay thông tin sức khỏe trẻ em."
sessionIds: [b3]
portfolioId: P3
aiLevel: 0
school: "Trường Mầm non Hướng Dương, xã Quỳnh Sơn (hư cấu), 10 nhóm lớp, 285 trẻ, 24 giáo viên, 10 nhân viên"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: luat91-2025
    article: "Đ3 nguyên tắc; Đ24 dữ liệu trẻ em"
reviewChecklist:
  - "Biểu mẫu không có câu hỏi tải ảnh trẻ, không thu thập họ tên hay tình trạng sức khỏe cá nhân của từng trẻ."
  - "Cột kiểm tra tự động phát hiện dòng nhập sai 14/12 hoạt động ở Tổ Mẫu giáo nhỡ trước khi tổng hợp."
  - "Trang tổng hợp ghi rõ mẫu số 41/45 hoạt động trên 4/5 tổ đã nộp và liệt kê riêng Tổ Văn phòng – Nuôi dưỡng chưa nộp."
  - "SOP 7 bước phân định rõ người làm (R), người chịu trách nhiệm (A), hạn giờ cụ thể và cách xử lý khi tổ nộp muộn hoặc nhập sai."
  - "Bảng đo thời gian ghi nhận đủ 2 tuần baseline trước khi áp dụng và kết quả tuần đầu triển khai."
commonMistakes:
  - "Cho giáo viên đính kèm ảnh hoạt động ngoài trời có rõ mặt trẻ vào biểu mẫu báo cáo tuần để minh chứng."
  - "Gõ số 0 vào dòng của Tổ Văn phòng – Nuôi dưỡng khi tổ chưa kịp nộp, làm tụt tỷ lệ hoàn thành chung toàn trường."
  - "PHT tự sửa số 14 thành 12 trong bảng tính mà không hỏi lại tổ trưởng Mẫu giáo nhỡ."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu giả lập, không sử dụng AI (Mức 0); biểu mẫu, công thức kiểm tra và SOP xây dựng theo Playbook M04."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Hướng Dương (hư cấu, xã Quỳnh Sơn) có 10 nhóm lớp nuôi dạy 285 trẻ ăn bán trú, tổ chức thành 5 đơn vị báo cáo: Tổ Nhà trẻ (24–36 tháng), Tổ Mẫu giáo bé (3–4 tuổi), Tổ Mẫu giáo nhỡ (4–5 tuổi), Tổ Mẫu giáo lớn (5–6 tuổi) và Tổ Văn phòng – Nuôi dưỡng. Mỗi chiều thứ Sáu, các tổ trưởng gửi báo cáo tuần qua tin nhắn bằng nhiều định dạng khác nhau (ảnh chụp sổ tay, đoạn chữ rời, bảng Word), khiến Phó hiệu trưởng phụ trách chăm sóc – giáo dục (PHT B) mất trung bình hơn 90 phút để chép lại số liệu, cộng tay và hay bỏ sót phản ánh về đồ chơi hỏng ở khu vận động. Tuần T12 (từ 09/03 đến 13/03/2027), nhà trường chuyển sang quy trình báo cáo tuần không nhập lại theo Playbook M04 (kết hợp rà soát trên Lab L04), không dùng AI. Dữ liệu dưới đây là giả lập.

## 2. Sản phẩm mẫu

**BỘ CÔNG CỤ VÀ BÁO CÁO TUẦN T12 – TRƯỜNG MẦM NON HƯỚNG DƯƠNG (HƯ CẤU)**
Người vận hành & tổng hợp: PHT B · Người phê duyệt phát hành: Hiệu trưởng · Kênh thu thập: Google Biểu mẫu công vụ (`@example.edu.vn`)

**1. Thiết kế biểu mẫu báo cáo tuần (6 trường, khóa trong miền tổ chức)**

| STT | Tên trường trên biểu mẫu | Kiểu nhập liệu | Quy tắc bắt buộc & xác thực | Quy định bảo vệ dữ liệu trẻ em |
|---|---|---|---|---|
| 1 | Mã tuần báo cáo | Trả lời ngắn | Bắt buộc (ví dụ: `T12`) | Chỉ ghi mã tuần |
| 2 | Đơn vị / Tổ khối | Menu thả xuống (5 mục cố định) | Bắt buộc; tránh gõ lệch tên tổ | Không nhập tên từng lớp kèm danh sách trẻ |
| 3 | Số hoạt động chăm sóc – giáo dục theo kế hoạch tuần | Số nguyên | Bắt buộc; xác thực số ≥ 0 | Tổng hợp theo tổ |
| 4 | Số hoạt động đã tổ chức đúng kế hoạch | Số nguyên | Bắt buộc; xác thực số ≥ 0 (so chéo ở bảng tính) | Tổng hợp theo tổ |
| 5 | Kiểm thực 3 bước & rà soát an toàn đồ chơi | Trắc nghiệm (`Đủ` / `Cần bổ sung`) | Bắt buộc | Không đính ảnh trẻ hay phiếu khám sức khỏe cá nhân |
| 6 | Vướng mắc & đề xuất hỗ trợ cơ sở vật chất | Đoạn văn ngắn | Không bắt buộc | Ghi theo khu vực/nhóm tuổi, không nêu họ tên trẻ |

Cài đặt phân quyền: chỉ tài khoản công vụ của 5 tổ trưởng gửi biểu mẫu; trang bảng tính phản hồi chỉ PHT B có quyền sửa công thức, Hiệu trưởng có quyền xem để đối chiếu trước khi phát hành.

**2. Bảng dữ liệu phản hồi tuần T12 và cột kiểm tra tự động (Google Trang tính)**

Công thức kiểm tra tại ô `G2` (kéo xuống toàn cột):
```
=IF(E2>D2;"LỖI: đã tổ chức > kế hoạch";IF(COUNTIFS(B:B;B2;C:C;C2)>1;"TRÙNG: tổ nộp hơn 1 lần";""))
```

| Dòng | Tuần (B) | Tổ khối (C) | Kế hoạch (D) | Đã tổ chức (E) | An toàn & kiểm thực (F) | Cột kiểm tra (G) | Ghi nhận xử lý của PHT B |
|---|---|---|---:|---:|---|---|---|
| 2 | T12 | Tổ Nhà trẻ | 10 | 10 | Đủ | | Hợp lệ |
| 3 | T12 | Tổ Mẫu giáo bé | 11 | 10 | Đủ | | Hợp lệ (hoãn 1 buổi dạo chơi do mưa) |
| 4 | T12 | Tổ Mẫu giáo nhỡ | 12 | 14 | Cần bổ sung | `LỖI: đã tổ chức > kế hoạch` | PHT B gọi xác nhận tổ trưởng gõ nhầm, tổ trưởng xác nhận số đúng là `11` (sửa có ghi lịch sử) |
| 5 | T12 | Tổ Mẫu giáo lớn | 12 | 10 | Đủ | | Hợp lệ (2 hoạt động ghép tuần sau) |

**3. Trang tổng hợp tuần T12 sau khi xác minh dòng lỗi (không tính tổ thiếu là 0)**

| Chỉ tiêu tổng hợp | Giá trị hiển thị | Công thức gốc | Diễn giải mẫu số rõ ràng |
|---|---|---|---|
| Số tổ đã nộp báo cáo | `4` | `=COUNTUNIQUE(FILTER('PhanHoi'!C:C;'PhanHoi'!B:B=B1))` | 4 tổ khối giáo dục |
| Tổng số tổ trong danh mục | `5` | `=COUNTA(DanhMucTo!A2:A6)` | Gồm 4 tổ khối và 1 tổ văn phòng – nuôi dưỡng |
| Tỷ lệ nộp báo cáo | `80,0%` | `=B3/B4` | 4/5 tổ đã nộp đúng hạn 16:00 thứ Sáu |
| Tổ chưa nộp | `Tổ Văn phòng – Nuôi dưỡng` | `=FILTER(DanhMucTo!A2:A6;COUNTIFS('PhanHoi'!B:B;B1;'PhanHoi'!C:C;DanhMucTo!A2:A6)=0)` | Ghi dấu "—", tuyệt đối không điền 0 |
| Tổng hoạt động kế hoạch (4 tổ đã nộp) | `45` | `=SUMIFS('PhanHoi'!D:D;'PhanHoi'!B:B;B1)` | Mẫu số chỉ tính trên 4 tổ đã có dữ liệu |
| Tổng hoạt động đã tổ chức (sau xác minh) | `41` | `=SUMIFS('PhanHoi'!E:E;'PhanHoi'!B:B;B1)` | Đã chỉnh dòng Tổ Mẫu giáo nhỡ từ 14 về 11 |
| Tỷ lệ hoàn thành hoạt động | `91,1%` | `=B7/B6` | `41/45` hoạt động trên 4/5 tổ đã nộp |

**Bản tin tuần T12 do PHT B tự viết (không dùng AI, đã trình Hiệu trưởng duyệt sáng 16/03/2027):**
> Tuần T12: 4/5 tổ đã nộp báo cáo (80,0%); Tổ Văn phòng – Nuôi dưỡng chưa nộp (PHT B đã nhắc bổ sung trong sáng thứ Hai). Tỷ lệ tổ chức hoạt động chăm sóc – giáo dục đạt 91,1% (41/45 hoạt động trên 4 tổ đã nộp). Tổ Mẫu giáo nhỡ đề nghị sửa bản lề tủ đồ chơi góc phân vai trước thứ Tư tuần T13; nhân viên bảo vệ tiếp nhận xử lý trong ngày 16/03. Người duyệt phát hành: Hiệu trưởng Trường Mầm non Hướng Dương.

**4. SOP 7 bước báo cáo tuần có xử lý ngoại lệ**

| Bước | Nội dung công việc | R (Làm) | A (Duyệt/Chịu trách nhiệm) | Hạn | Xử lý ngoại lệ |
|---|---|---|---|---|---|
| 1 | Khóa mã tuần mới trên trang `TongHop`, nhắc lịch nội bộ | PHT B | PHT B | 08:00 thứ Hai | Nếu nghỉ lễ, điều chỉnh hạn sang thứ Năm |
| 2 | 5 tổ trưởng nhập số liệu qua Google Biểu mẫu | 5 tổ trưởng | Tổ trưởng | 16:00 thứ Sáu | Mất mạng thì ghi phiếu giấy cùng cột, PHT nhập giúp |
| 3 | Rà cột `Kiểm tra` tìm dòng `LỖI` và `TRÙNG` | PHT B | PHT B | 16:30 thứ Sáu | Không tự ý sửa số; gọi tổ trưởng đối chiếu và ghi chú lịch sử |
| 4 | Nhắc tổ chưa nộp (giữ nguyên trạng thái thiếu, không nhập 0) | PHT B | PHT B | 17:00 thứ Sáu | Tổ nộp muộn sáng thứ Hai được cập nhật vào bản bổ sung |
| 5 | Đọc trang tổng hợp, soạn tóm tắt 4–5 dòng | PHT B | PHT B | 08:00 thứ Hai | Kiểm tra không lọt tên trẻ hay ảnh trẻ |
| 6 | Trình Hiệu trưởng duyệt, xuất PDF gửi nhóm nội bộ | PHT B | Hiệu trưởng | 09:00 thứ Hai | Không dùng công cụ tự gửi tự động |
| 7 | Ghi thời gian tổng hợp vào bảng theo dõi hiệu quả | PHT B | PHT B | 09:30 thứ Hai | Đo theo đơn vị, không xếp hạng cá nhân |

**5. Bảng đo thời gian trước và sau áp dụng**

| Tuần | Cách làm | Thời gian tổng hợp (phút) | Số lần nhập lại tay | Số dòng lỗi bắt được trước khi gửi |
|---|---|---:|---:|---:|
| T10 (baseline) | 5 tin nhắn rời, cộng tay | 100 | 5 | 0 (1 lỗi sót sang tuần sau) |
| T11 (baseline) | Ảnh chụp sổ + Word, cộng tay | 90 | 5 | 0 |
| T12 (áp dụng M04) | 1 biểu mẫu + bảng tính tự động | 28 | 0 | 1 (`14/12` ở Tổ Mẫu giáo nhỡ) |

## 3. Vì sao mẫu này đạt

Đối chiếu rubric 4 tiêu chí của Playbook M04, sản phẩm đạt mức 3 (Tốt) ở tất cả các tiêu chí. Về tính đúng, mẫu ghi rõ mẫu số `41/45` trên `4/5` tổ đã nộp, tách bạch Tổ Văn phòng – Nuôi dưỡng chưa nộp thành dữ liệu thiếu thay vì số 0, đồng thời cột kiểm tra tự động bắt đúng ca nhập nhầm `14/12` (tương ứng Ca kiểm thử 2 của Lab L04). Về SOP và phân quyền, đủ 7 bước có R, A, hạn giờ, xử lý ngoại lệ rõ ràng và giới hạn quyền xem/sửa theo vai trò. Về giảm bước nhập lại, số lần nhập tay giảm về 0 và có bảng đo baseline 2 tuần trước. Đặc thù mầm non thể hiện rõ qua chỉ tiêu kiểm thực 3 bước, an toàn đồ chơi và nguyên tắc tuyệt đối không thu thập ảnh hay thông tin sức khỏe cá nhân của trẻ (Luật 91/2025 Điều 3, Điều 24). Để nhân rộng, trường có thể áp dụng cùng cấu trúc biểu mẫu cho báo cáo sĩ số ăn bán trú hằng ngày.

## 4. Điều chỉnh cho trường của bạn

Với trường mầm non có nhiều điểm lẻ vùng sâu chưa ổn định mạng di động, nhà trường in sẵn phiếu giấy 6 dòng khớp hoàn toàn 6 cột của biểu mẫu để tổ trưởng điểm lẻ điền vào cuối chiều thứ Năm rồi chuyển về điểm chính; PHT nhập một lần vào bảng tính và vẫn giữ nguyên quy tắc không gán số 0 cho điểm lẻ chưa gửi phiếu. Trường có quy mô nhỏ dưới 6 nhóm lớp có thể gộp thành 3 đơn vị báo cáo (Nhà trẻ, Mẫu giáo, Nuôi dưỡng) và cập nhật danh sách trong trang `DanhMucTo` mà không cần sửa công thức tổng hợp. Không sử dụng bảng báo cáo tuần để lưu thực đơn chi tiết từng trẻ dị ứng hay hồ sơ sức khỏe cá nhân.
