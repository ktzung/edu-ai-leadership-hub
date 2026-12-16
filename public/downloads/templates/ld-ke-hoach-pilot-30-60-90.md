# Mẫu kế hoạch pilot 30–60–90 ngày và phiếu phản biện mẫu PLC

Trường ______________________ · Cấp học ____ · Tổ pilot ______ · Tổ đối chiếu (nếu có) ______ · Người phụ trách ______ · Người duyệt (HT/PHT) ______

Dùng trong bài "PLC và pilot 30–60–90 ngày" (Leadership Academy). Ví dụ ở Phần H là dữ liệu giả lập (Trường Minh Họa, tổ A–E, GV A…). Chỉ tiêu trong mẫu là **chỉ tiêu ví dụ**, không phải cam kết kết quả. Báo cáo theo tổ, **không xếp hạng công khai** tổ hay giáo viên.

## Phần A. Việc cần cải tiến

| Câu hỏi | Trả lời |
|---|---|
| Việc gì lặp lại, tốn thời gian? (một việc) | |
| Mẫu/quy trình mới định thử (tên, phiên bản) | |
| Vì sao chọn tổ này? (tự nguyện, việc lặp hằng tuần, có người hỗ trợ) | |
| Phương án không AI nếu công cụ không dùng được | |

## Phần B. Giả thuyết và chỉ số

Giả thuyết (viết dạng "Nếu… thì… đo bằng…"): ____________________________________

| Chỉ số | Công thức | Mẫu số | Nguồn đo | Tần suất |
|---|---|---|---|---|
| Thời gian làm một báo cáo (trung vị) | phút kết thúc − phút bắt đầu, lấy trung vị các lượt | số lượt đo trong kỳ | Phiếu đo Phần C | mỗi lượt |
| Số lần nhập lại | đếm số lần chép cùng một số liệu sang chỗ khác | số báo cáo | Phiếu đo Phần C | mỗi lượt |
| Tỷ lệ nộp đúng hạn | số báo cáo nộp đúng hạn / số báo cáo phải nộp | số báo cáo phải nộp | Sổ theo dõi tổ | tuần |
| Ý kiến GV | số GV chọn "dễ hơn" / số GV trả lời | số GV trả lời | Phiếu 3 câu cuối kỳ | 30, 60, 90 ngày |

Chỉ tiêu ví dụ (tổ tự đặt, không hứa): __________________ (ví dụ: giảm 20% thời gian báo cáo sau 4 tuần so với baseline).

## Phần C. Phiếu đo (mỗi lượt làm báo cáo một dòng)

| Tuần | Mã GV | Bắt đầu (giờ:phút) | Kết thúc (giờ:phút) | Số phút | Số lần nhập lại | Có sự kiện bất thường trong tuần? |
|---|---|---|---|---|---|---|
| | | | | | | ☐ Không ☐ Có: ____ |
| | | | | | | ☐ Không ☐ Có: ____ |
| | | | | | | ☐ Không ☐ Có: ____ |
| | | | | | | ☐ Không ☐ Có: ____ |

Quy ước: đo **2 tuần baseline trước khi đổi cách làm**. Mã GV chỉ dùng trong tổ; báo cáo lên trường chỉ có số tổng hợp của tổ.

## Phần D. Lịch 30–60–90 và quy tắc quyết định (viết TRƯỚC khi bắt đầu)

| Giai đoạn | Việc chính | Đầu ra | Quy tắc quyết định ở cuối giai đoạn |
|---|---|---|---|
| Trước ngày 1 (2 tuần) | Đo baseline, phản biện mẫu v1.0 | Phiếu đo, phiếu phản biện | Thiếu baseline → chưa bắt đầu |
| Ngày 1–30 | Một tổ áp dụng, đo mỗi lượt | Bảng số liệu tuần 1–4 | Có sự cố dữ liệu → dừng, sửa. Không giảm và GV thấy khó hơn → quay lại cách cũ |
| Ngày 31–60 | Coaching 1:1, sửa mẫu theo góp ý GV | Mẫu v1.1, nhật ký phiên bản | Sửa xong các lỗi GV báo → đo tiếp |
| Ngày 61–90 | So baseline, so tổ đối chiếu, viết báo cáo | Báo cáo theo tổ | Nhân rộng thêm 1–2 tổ / sửa tiếp / dừng; HT duyệt |

## Phần E. Nhật ký phiên bản và ghi nhận tác giả

| Phiên bản | Ngày | Thay đổi | Người sửa | Người góp ý | Người duyệt đăng |
|---|---|---|---|---|---|
| v1.0 | | Bản đầu | | | |
| v1.1 | | | | | |

Quy ước: v1.x sửa nhỏ (câu chữ, bỏ ô trùng); v2.0 đổi cấu trúc. Bản cũ giữ trong thư mục "Lưu trữ", ghi "ngừng dùng từ ngày…". Tác giả gốc luôn được ghi, kể cả khi người khác sửa. Giấy phép và nguồn ảnh: theo quy ước kho học liệu của trường (xem bài M19).

## Phần F. Phiếu phản biện mẫu trước khi đăng lên PLC (mỗi tiêu chí 0–3)

0 chưa thấy · 1 đang hình thành · 2 đạt · 3 tốt. Người phản biện không phải tác giả.

| Tiêu chí | Mức | Minh chứng / góp ý cụ thể |
|---|---|---|
| 1. Giải quyết đúng một việc, có ví dụ đã điền | | |
| 2. An toàn dữ liệu: dữ liệu giả, không định danh, phân quyền thư mục | | |
| 3. Người khác dùng lại được mà không cần hỏi tác giả | | |
| 4. Có cách kiểm sản phẩm và phương án không AI | | |

Quy ước ví dụ của tổ (không phải quy định): chỉ đăng khi không tiêu chí nào dưới mức 2. Không cộng tổng điểm, không xếp hạng tác giả.

## Phần G. Báo cáo theo tổ (ngày 30, 60, 90)

| Chỉ số | Baseline | Ngày 30 | Ngày 60 | Ngày 90 | Ghi chú (sự kiện bất thường, cỡ mẫu) |
|---|---|---|---|---|---|
| Thời gian trung vị (phút) | | | | | |
| Số lần nhập lại trung bình | | | | | |
| Tỷ lệ nộp đúng hạn | | | | | |
| Ý kiến GV "dễ hơn" | | | | | |

Nhắc: tổ dưới 3 GV gộp vào nhóm lớn hơn khi báo cáo; không đăng bảng so sánh tổ lên bảng tin hay nhóm phụ huynh; viết rõ "tương quan, chưa chứng minh tác động" nếu không có tổ đối chiếu.

## Phần H. Ví dụ đã điền (số liệu giả lập minh họa)

Tổ B (6 GV) thử mẫu báo cáo tuần v1.0; Tổ D (6 GV) làm như cũ để đối chiếu.

| Chỉ số | Baseline (2 tuần, 12 lượt) | Ngày 30 (tuần 3–4, 12 lượt) | Ngày 90 (tuần 11–12, 12 lượt) |
|---|---|---|---|
| Tổ B – thời gian trung vị | 38 phút | 31 phút (giảm 18,4%) | 29 phút (giảm 23,7%) |
| Tổ D – thời gian trung vị | 41 phút | 39 phút (giảm 4,9%) | 40 phút (giảm 2,4%) |
| Tổ B – nhập lại trung bình | 3,0 lần | 1,0 lần | 0,5 lần |

Đọc: chỉ tiêu ví dụ 20% tương ứng 30,4 phút; ngày 30 chưa đạt, ngày 90 đạt. Quyết định ngày 90 (HT duyệt): nhân rộng sang Tổ A và Tổ C, tiếp tục đo; không áp dụng đồng loạt.

---
Mẫu do nhóm biên soạn EDU AI Leadership Hub soạn, CC BY 4.0. Dữ liệu giả lập.
