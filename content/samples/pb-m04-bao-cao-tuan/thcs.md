---
id: smp-pb-m04-bao-cao-tuan--thcs
lessonId: pb-m04-bao-cao-tuan
level: THCS
title: "Quy trình và bảng tổng hợp báo cáo tuần theo tổ bộ môn trên Microsoft 365 – Trường THCS Quang Trung"
productType: "Biểu mẫu Microsoft Forms + công thức Excel kiểm lỗi & tổng hợp + SOP 7 bước + bản nháp AI Mức 1 đã rà soát"
summary: "Sản phẩm báo cáo tuần không nhập lại trên Microsoft Forms và Excel của trường THCS hư cấu gồm 5 tổ bộ môn, theo dõi kiểm tra định kỳ và cập nhật hồ sơ điện tử, xử lý lỗi nhập vượt kế hoạch của tổ Toán–Tin, giữ nguyên tổ Ngoại ngữ chưa nộp và đối chiếu bản nháp AI."
sessionIds: [b3]
portfolioId: P3
aiLevel: 1
school: "Trường THCS Quang Trung, thị trấn Cầu Giát (hư cấu), 20 lớp, 780 học sinh, 42 giáo viên, 5 tổ chuyên môn"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt22-2021
  - id: tt89-2026
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
reviewChecklist:
  - "Công thức tổng hợp dùng đúng hàm Excel (ROWS + UNIQUE + FILTER) theo biến thể Microsoft 365 của Playbook M04."
  - "Cột kiểm tra phát hiện dòng nhập sai 9/8 bài kiểm tra định kỳ của tổ Toán–Tin và ghi rõ kết quả xác minh với tổ trưởng."
  - "Tỷ lệ hoàn thành 89,5% ghi đủ mẫu số 34/38 đầu việc trên 4/5 tổ đã nộp; tổ Ngoại ngữ – Nghệ thuật được tách riêng là chưa nộp."
  - "Báo cáo nêu rõ chỉ tiêu cập nhật hồ sơ điện tử dùng để hỗ trợ kỹ thuật, không dùng xếp loại thi đua cá nhân giáo viên."
  - "Bản nháp nhận xét từ câu lệnh p-r02 đã được PHT rà từng con số, sửa lỗi suy diễn nguyên nhân trước khi trình Hiệu trưởng duyệt."
commonMistakes:
  - "Dùng hàm COUNTUNIQUE của Google Trang tính trong Excel khiến ô số tổ đã nộp báo lỗi #NAME?."
  - "Đưa danh sách học sinh vắng thi hoặc điểm kiểm tra chi tiết từng em vào ô ghi chú của báo cáo tuần."
  - "Lấy cột 'Hồ sơ điện tử đã cập nhật' làm căn cứ trừ điểm thi đua cá nhân giáo viên thay vì hỗ trợ tháo gỡ vướng mắc."
authorship: "Mẫu minh họa do nhóm biên soạn xây dựng với dữ liệu giả lập (AI Mức 1): Microsoft Forms và Excel tự động tổng hợp dữ liệu; AI chỉ minh họa ở bước viết nháp nhận xét điều hành bằng câu lệnh p-r02 từ bảng tổng hợp không có dữ liệu cá nhân; PHT đối chiếu số liệu và sửa 2 điểm sai trước khi phát hành."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Quang Trung (hư cấu, thị trấn Cầu Giát) có 20 lớp với 42 giáo viên sinh hoạt tại 5 tổ chuyên môn: Toán–Tin, Ngữ văn, Khoa học tự nhiên (KHTN), Khoa học xã hội (KHXH) và Ngoại ngữ – Nghệ thuật. Vào các tuần cao điểm kiểm tra định kỳ giữa kỳ và cuối kỳ, Phó hiệu trưởng chuyên môn (PHT C) phải tổng hợp đồng thời tiến độ dạy học, lịch kiểm tra định kỳ và tình trạng cập nhật hồ sơ điện tử từ 5 tổ trưởng. Do mỗi tổ gửi một kiểu tệp Word hoặc tin nhắn rời vào tối thứ Sáu, PHT C thường mất gần 2 giờ sáng thứ Bảy để ghép bảng và từng bỏ sót thông tin thiếu phòng thực hành Lý–Hóa. Tuần T22 (tháng 03/2027), nhà trường triển khai quy trình không nhập lại trên hệ thống Microsoft 365 công vụ sẵn có theo Playbook M04. Mọi số liệu là giả lập.

## 2. Sản phẩm mẫu

**HỆ THỐNG BÁO CÁO TUẦN T22 (MICROSOFT 365) – TRƯỜNG THCS QUANG TRUNG (HƯ CẤU)**
Chủ trì tổng hợp: PHT C · Phê duyệt phát hành: Hiệu trưởng · Nền tảng: Microsoft Forms liên kết Excel trực tuyến (`@example.edu.vn`)

**1. Biểu mẫu Microsoft Forms chuẩn hóa cho 5 tổ bộ môn**

| Trường | Tên câu hỏi | Định dạng | Ràng buộc | Nguyên tắc nghiệp vụ THCS |
|---|---|---|---|---|
| 1 | Mã tuần | Văn bản ngắn | Bắt buộc (`T22`) | Đồng bộ ô lọc tuần `B1` |
| 2 | Tổ chuyên môn | Lựa chọn một đáp án (5 tổ cố định) | Bắt buộc | Tránh viết tắt khác nhau (`KHTN`, `Tự nhiên`) |
| 3 | Số đầu việc chuyên môn kế hoạch tuần | Số nguyên | Bắt buộc; ≥ 0 | Thao giảng, dự giờ, chuyên đề, ôn tập |
| 4 | Số đầu việc đã hoàn thành | Số nguyên | Bắt buộc; ≥ 0 | Kiểm tra chéo trên Excel |
| 5 | Kiểm tra định kỳ (Kế hoạch / Đã tổ chức) | Hai ô số nguyên riêng biệt | Bắt buộc; ≥ 0 | Chỉ ghi số lượng bài theo tổ, không nhập điểm số học sinh |
| 6 | Hồ sơ điện tử tổ đã cập nhật tuần này | Lựa chọn (`Có` / `Chưa`) | Bắt buộc | Phục vụ hỗ trợ kỹ thuật, không dùng xếp loại cá nhân GV |
| 7 | Vướng mắc về thiết bị, phòng bộ môn | Văn bản dài | Không bắt buộc | Không ghi họ tên học sinh hay phụ huynh |

Cài đặt Microsoft Forms: chọn "Chỉ những người trong tổ chức của tôi mới có thể phản hồi", bật "Ghi lại tên" để truy vết tài khoản nộp.

**2. Bảng dữ liệu phản hồi Excel tuần T22 và cột kiểm tra chéo**

Công thức kiểm tra tại ô `I2` trên Excel (kiểm đồng thời đầu việc chung, bài kiểm tra định kỳ và nộp trùng):
```
=IF(OR(E2>D2;G2>F2);"LỖI: hoàn thành > kế hoạch";IF(COUNTIFS(B:B;B2;C:C;C2)>1;"TRÙNG: tổ nộp hơn 1 lần";""))
```

| Dòng | Tuần (B) | Tổ bộ môn (C) | Việc KH (D) | Việc HT (E) | KTĐK KH (F) | KTĐK đã làm (G) | Hồ sơ ĐT (H) | Cột kiểm tra (I) | Xử lý của PHT C |
|---|---|---|---:|---:|---:|---:|---|---|---|
| 2 | T22 | Toán–Tin | 10 | 9 | 8 | 9 | Có | `LỖI: hoàn thành > kế hoạch` | Gọi TTCM Toán–Tin đối chiếu: gõ nhầm `9` thay vì `7` (1 lớp 7B dời sang thứ Hai); tổ trưởng xác nhận sửa về `7` |
| 3 | T22 | Ngữ văn | 9 | 8 | 6 | 6 | Có | | Hợp lệ |
| 4 | T22 | KHTN | 11 | 9 | 8 | 8 | Chưa | | Hợp lệ; ghi chú tổ gặp lỗi đăng nhập sổ điểm điện tử |
| 5 | T22 | KHXH | 8 | 8 | 4 | 4 | Có | | Hợp lệ |

**3. Trang tổng hợp `TongHop` trên Excel (đã xác minh dòng tổ Toán–Tin)**

| Chỉ tiêu | Giá trị | Công thức Excel (nhánh Microsoft 365) | Diễn giải mẫu số |
|---|---|---|---|
| Số tổ đã nộp | `4` | `=ROWS(UNIQUE(FILTER(PhanHoi!C2:C50;PhanHoi!B2:B50=B1)))` | 4/5 tổ bộ môn |
| Tổng số tổ | `5` | `=COUNTA(DanhMucTo!A2:A6)` | Danh mục 5 tổ cố định |
| Tỷ lệ nộp báo cáo | `80,0%` | `=B3/B4` | 4/5 tổ nộp đúng hạn |
| Tổ chưa nộp | `Ngoại ngữ – Nghệ thuật` | `=FILTER(DanhMucTo!A2:A6;COUNTIFS(PhanHoi!B2:B50;B1;PhanHoi!C2:C50;DanhMucTo!A2:A6)=0)` | Dữ liệu thiếu ("—"), không tính là 0 |
| Đầu việc chuyên môn (4 tổ đã nộp) | `34 / 38` (`89,5%`) | `SUMIFS` chia mẫu số 4 tổ | Không gộp tổ thiếu vào mẫu số |
| Bài kiểm tra định kỳ (4 tổ đã nộp) | `25 / 26` (`96,2%`) | `SUMIFS` sau khi sửa dòng Toán–Tin về 7 | 1 bài lớp 7B chuyển sang đầu tuần T23 |
| Cập nhật hồ sơ điện tử | `3 / 4` tổ đã nộp (`Có`) | `COUNTIFS` trên 4 tổ đã nộp | Tổ KHTN cần hỗ trợ kỹ thuật tài khoản |

**4. Bản nháp nhận xét từ câu lệnh `p-r02` và phần PHT C đối chiếu chỉnh sửa**

PHT C dán duy nhất bảng tổng hợp 7 dòng (không chứa tên giáo viên, không chứa dữ liệu học sinh) vào câu lệnh `p-r02`.

- *Bản nháp gợi ý (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):*
  "Tuần T22 đạt 89,5% kế hoạch chuyên môn và 96,2% tiến độ kiểm tra định kỳ. Tổ Ngoại ngữ – Nghệ thuật chưa nộp báo cáo; tổ KHTN chậm cập nhật hồ sơ điện tử do chưa chủ động thực hiện, đề nghị nhắc nhở kiểm điểm."
- *Các điểm PHT C đã kiểm tra và sửa lại:*
  1. Thêm mẫu số đầy đủ (`34/38 đầu việc`, `25/26 bài kiểm tra định kỳ trên 4/5 tổ đã nộp`).
  2. Gỡ bỏ nhận định suy diễn "do chưa chủ động thực hiện, đề nghị nhắc nhở kiểm điểm" đối với tổ KHTN vì nguyên nhân thực tế ghi trong cột vướng mắc là lỗi đăng nhập tài khoản sổ điểm điện tử; sửa thành giao cán bộ kỹ thuật hỗ trợ cấp lại quyền đăng nhập trước 10:00 thứ Hai.

**Bản tin điều hành tuần T22 đã duyệt (Hiệu trưởng duyệt sáng 23/03/2027):**
> Báo cáo tuần T22 – Trường THCS Quang Trung (hư cấu): 4/5 tổ chuyên môn đã nộp (80,0%); tổ Ngoại ngữ – Nghệ thuật chưa nộp, PHT C đã nhắc nộp bổ sung sáng 23/03. Trên 4 tổ đã nộp, tỷ lệ hoàn thành đầu việc chuyên môn đạt 89,5% (34/38 việc), tổ chức kiểm tra định kỳ đạt 96,2% (25/26 bài; 1 bài lớp 7B tổ chức bù sáng 23/03 theo kế hoạch đánh giá TT 22/2021 sửa đổi bởi TT 89/2026). Việc cập nhật hồ sơ điện tử đạt 3/4 tổ đã nộp; bộ phận kỹ thuật hỗ trợ tổ KHTN khắc phục lỗi đăng nhập trong ngày 23/03. Duyệt phát hành: Hiệu trưởng.

**5. SOP 7 bước vận hành và bảng đo thời gian trước/sau**

| # | Bước | R | A | Hạn | Ngoại lệ |
|---|---|---|---|---|---|
| 1 | Kiểm tra mã tuần mới trên trang `TongHop` | PHT C | PHT C | 08:00 thứ Hai | Đổi hạn nếu tuần có thi cấp huyện/tỉnh |
| 2 | 5 tổ trưởng gửi Microsoft Forms | 5 TTCM | TTCM | 16:00 thứ Sáu | Nếu cần đính chính, báo PHT trước khi gửi lại |
| 3 | Kiểm tra cột `I` phát hiện `LỖI`/`TRÙNG` | PHT C | PHT C | 16:30 thứ Sáu | Hỏi lại TTCM xác nhận trước khi chỉnh sửa và ghi nhật ký |
| 4 | Nhắc tổ chưa nộp | PHT C | PHT C | 17:00 thứ Sáu | Không điền 0 thay dữ liệu thiếu |
| 5 | Dùng `p-r02` tạo bản nháp, đối chiếu từng số và gỡ suy diễn | PHT C | PHT C | 08:00 thứ Hai | Chỉ dán bảng tổng hợp ẩn danh |
| 6 | Hiệu trưởng duyệt, xuất PDF gửi qua Microsoft Teams nội bộ | PHT C | Hiệu trưởng | 09:00 thứ Hai | Không cấu hình gửi tự động |
| 7 | Ghi thời gian tổng hợp tuần vào bảng theo dõi | PHT C | PHT C | 09:30 thứ Hai | Giữ lịch sử phiên bản trên OneDrive |

So sánh thời gian tổng hợp: tuần T20 mất `110 phút`, tuần T21 mất `125 phút` (baseline nhập tay 5 báo cáo rời). Tuần T22 áp dụng Microsoft Forms + Excel còn `30 phút`, `0` lần nhập lại, chặn được `1` lỗi số liệu kiểm tra định kỳ (`9/8`) trước khi phát hành.

## 3. Vì sao mẫu này đạt

Sản phẩm đạt mức 3 (Tốt) ở cả 4 tiêu chí trong rubric Playbook M04. Mẫu minh họa thành công biến thể Microsoft 365 (Microsoft Forms + Excel với hàm `ROWS(UNIQUE(FILTER(...)))`) thay vì chỉ dừng ở Google Workspace. Cột kiểm tra chéo xử lý cùng lúc hai cặp số liệu (đầu việc chuyên môn và bài kiểm tra định kỳ) cùng kiểm tra nộp trùng. Ở bước AI Mức 1, mẫu cho thấy rõ lý do bắt buộc phải có người kiểm chứng: bản nháp AI tự suy diễn nguyên nhân chậm hồ sơ điện tử thành lỗi chủ quan và bỏ quên mẫu số, và PHT đã chỉnh lại đúng nguyên tắc không xếp hạng cá nhân giáo viên. Để mở rộng, trường có thể áp dụng cùng cấu trúc Excel cho báo cáo chuyên cần hằng tuần của 20 lớp mà không chứa tên học sinh trong bảng tổng hợp.

## 4. Điều chỉnh cho trường của bạn

Với trường THCS dùng phiên bản Excel cũ trên máy tính để bàn không hỗ trợ hàm mảng động `UNIQUE` hoặc `FILTER`, người quản trị có thể thay bằng PivotTable đặt trên trang `TongHop` (lọc theo cột `Tuần`, kéo `Tổ bộ môn` vào hàng) để đếm số tổ đã nộp mà vẫn không phải cộng tay. Nếu trường có tổ ghép nhiều môn hơn (ví dụ chỉ có 3 tổ: Tự nhiên, Xã hội, Hành chính), chỉ cần sửa lại danh sách 3 dòng ở trang `DanhMucTo` và 3 lựa chọn trên Microsoft Forms. Khi mất mạng cục bộ, tổ trưởng ghi số liệu vào phiếu giấy 7 ô khớp mẫu, PHT nhập một lần vào bảng Excel và vẫn giữ nguyên quy tắc không tính tổ thiếu bằng 0.
