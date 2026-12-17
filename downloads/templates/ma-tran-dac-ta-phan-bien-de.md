# Bộ mẫu khảo thí – Ma trận, đặc tả, đáp án, phiếu phản biện, SOP

Trường: ______________________ · Tổ: ____________ · Môn/lớp: ____________ · Bài kiểm tra: ____________ · Phiên bản đề: v___

Ví dụ điền sẵn là dữ liệu giả lập (Trường Minh Họa, Toán 8 giữa kỳ I). Mức độ câu hỏi ghi theo quy định và hướng dẫn hiện hành áp dụng cho môn, cấp học; không áp cứng 4 mức. Quy định đánh giá THCS, THPT (TT 22/2021) và tiểu học (TT 27/2020) đã được sửa đổi bởi TT 89/2026 – tổ đọc văn bản hiện hành trước khi điền khung.

## 1. Khung đề (TTCM điền, khóa trước khi GV soạn)

| Mục | Giá trị | Ví dụ |
|---|---|---|
| Tổng số câu | | 12 |
| Tổng điểm | | 10 |
| Tên và số mức độ (theo hướng dẫn hiện hành của môn) | | Biết; Hiểu; Vận dụng |
| Tỷ lệ điểm theo mức tổ thống nhất | | 30% – 40% – 30% |
| Phạm vi kiến thức (theo kế hoạch dạy học tổ) | | Đa thức, hằng đẳng thức, phân tích đa thức thành nhân tử |
| Hình thức (giấy / máy tính) | | Giấy |
| Nếu kiểm tra trên máy tính: phương án dự phòng | | Đề giấy cùng ma trận, máy dự phòng |

## 2. Ma trận (mỗi ô ghi: số câu · tổng điểm của ô)

| Mục tiêu | Mức 1: ______ | Mức 2: ______ | Mức 3: ______ | Cộng câu | Cộng điểm | Kiểm tra |
|---|---|---|---|---|---|---|
| MT1 | | | | | | |
| MT2 | | | | | | |
| MT3 | | | | | | |
| MT4 | | | | | | |
| **Cộng** | | | | | | |
| Tỷ lệ điểm | | | | | 100% | |

Quy tắc kiểm tra (đánh dấu khi đạt):

- [ ] Cộng câu = tổng số câu ở khung.
- [ ] Cộng điểm = tổng điểm ở khung.
- [ ] Không mục tiêu nào có 0 câu.
- [ ] Không ô nào có câu mà 0 điểm; không có điểm âm.
- [ ] Tỷ lệ điểm theo mức khớp khung (lệch thì sửa ma trận, không sửa câu).

Công thức bảng tính tương ứng (Google Trang tính, ngôn ngữ Việt Nam; Excel đổi `;` thành `,` nếu cần):

```
Cộng câu hàng 2:     =SUM(B2:D2)
Cảnh báo mục tiêu:   =IF(E2=0;"CẢNH BÁO: mục tiêu không có câu";IF(AND(E2>0;I2=0);"LỖI: có câu nhưng 0 điểm";""))
Tổng câu toàn đề:    =IF(MaTran!E6<>B1;"LỖI tổng câu: "&MaTran!E6&"/"&B1;"Đủ câu")
Tổng điểm toàn đề:   =IF(ABS(MaTran!I6-B2)>0,001;"LỖI tổng điểm: "&MaTran!I6;"Đủ điểm")
Điểm âm:             =IF(COUNTIF(MaTran!F2:H5;"<0")>0;"LỖI: có điểm âm";"Không có điểm âm")
Ô có câu, 0 điểm:    =IF(SUMPRODUCT((MaTran!B2:D5>0)*(MaTran!F2:H5=0))>0;"LỖI: ô có câu nhưng 0 điểm";"Ô điểm hợp lệ")
Tỷ lệ điểm mức 1:    =F6/$I$6
```

## 3. Bản đặc tả (mỗi dòng một câu)

| Câu | Mục tiêu | Mức | Yêu cầu cần đạt (chép từ chương trình) | Minh chứng mong đợi | Dạng câu | Điểm |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

Ví dụ: Câu 12 · MT4 · Vận dụng · (GV chép yêu cầu cần đạt) · viết (x + 2)² − x², rút gọn 4x + 4, với x = 10 tính được 44 m² · tự luận · 2,0.

Kiểm tra: tổng điểm các câu cùng mục tiêu và cùng mức phải bằng ô tương ứng trong ma trận.

## 4. Đáp án và hướng dẫn chấm

| Câu | Đáp án | Các bước được điểm | Làm đúng một phần | Ghi chú |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

Ví dụ câu 12: biểu thức (x + 2)² − x² → 0,75 đ; rút gọn 4x + 4 → 0,75 đ; 4·10 + 4 = 44 m² → 0,5 đ.

## 5. Phiếu phản biện độc lập

Người phản biện: ____________ (giải đề **trước khi** xem đáp án) · Thời gian tự làm: ______ phút · Ngày: ____/____/______

| Câu | Đáp án tôi tự giải | Đáp án người soạn | Khớp? | Lỗi (đánh dấu) | Đề xuất sửa |
|---|---|---|---|---|---|
| | | | | ☐ sai đáp án ☐ hai đáp án đúng ☐ ngoài phạm vi ☐ sai mức ☐ lời dẫn khó hiểu ☐ thiên lệch | |
| | | | | ☐ sai đáp án ☐ hai đáp án đúng ☐ ngoài phạm vi ☐ sai mức ☐ lời dẫn khó hiểu ☐ thiên lệch | |
| | | | | ☐ sai đáp án ☐ hai đáp án đúng ☐ ngoài phạm vi ☐ sai mức ☐ lời dẫn khó hiểu ☐ thiên lệch | |
| | | | | ☐ sai đáp án ☐ hai đáp án đúng ☐ ngoài phạm vi ☐ sai mức ☐ lời dẫn khó hiểu ☐ thiên lệch | |

Kết luận phản biện: ☐ Đạt, chuyển duyệt ☐ Sửa và phản biện lại các câu: ________

## 6. SOP 8 bước (N = ngày kiểm tra)

| # | Việc | R (người làm) | A (chịu trách nhiệm) | Hạn | Ghi chú |
|---|---|---|---|---|---|
| 1 | Gửi khung đề | TTCM | TTCM | N − 15 | Khóa trang khung |
| 2 | Lập ma trận, hết lỗi kiểm tra | GV soạn | TTCM | N − 12 | |
| 3 | Viết bản đặc tả | GV soạn | TTCM | N − 11 | |
| 4 | Viết câu hỏi, đáp án, hướng dẫn chấm | GV soạn | GV soạn | N − 9 | AI chỉ gợi ý nháp từng dòng đặc tả; không dán đề hoàn chỉnh |
| 5 | Phản biện độc lập | GV phản biện | TTCM | N − 7 | Gửi đề không kèm đáp án |
| 6 | Sửa, ghi phiên bản, duyệt nội dung | GV soạn, TTCM | TTCM | N − 5 | |
| 7 | Phê duyệt, giao người giữ đề, in sao | PHT | HT | N − 3 | Không gửi đề qua nhóm chat |
| 8 | Phân tích câu hỏi, cập nhật ngân hàng | Tổ | TTCM | N + 7 | |

Bài kiểm tra cuối kỳ các môn lớp 9, 12 do Sở ra đề chung (nếu có theo TT 89/2026): trường không tự ra đề thay; tổ chức coi, chấm theo quy định.

## 7. Đo hiệu quả (theo tổ, không xếp hạng cá nhân)

| Kỳ | Số đề khớp khung / số đề | Lỗi đáp án tìm thấy khi phản biện | Đáp án phải sửa sau khi trả bài | Thời gian soạn TB (phút) |
|---|---|---|---|---|
| Baseline (kỳ trước) | | | | |
| Kỳ áp dụng 1 | | | | |
| Kỳ áp dụng 2 | | | | |

TTCM duyệt: ____________ Ngày: ____/____/______ · PHT phê duyệt: ____________ Ngày: ____/____/______
