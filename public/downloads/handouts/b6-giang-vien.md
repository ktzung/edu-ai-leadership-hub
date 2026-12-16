# Buổi 6 – AI sư phạm, khảo thí, dashboard và AI Skills

**Tài liệu giảng viên** · Ngày 3, chiều 13:30–17:00 (210 phút) · Sản phẩm P6 · Lab L09, L10, L11 · Slide gốc: Ngày 3, slide 18–30
Bài cốt lõi trên website: `ss-b6-4c-khao-thi-dashboard-skill`. Mọi dữ liệu trong buổi là giả lập.

## Chuẩn bị trước buổi

- Nạp trước Lab L09, L10, L11 (và L13 phần con lắc nếu demo 4C) trên máy chiếu và máy học viên.
- Tải `ds-diem-demo` (CSV giả lập) vào USB; in mẫu `tpl-m07-ma-tran-dac-ta`, `tpl-m08-doc-dashboard`.
- In khung đặc tả Skill (Phiếu D) để phát trong giờ giải lao.
- Nếu demo Looker Studio: tạo sẵn một Google Trang tính chứa bảng đã ẩn danh trên tài khoản công vụ; chia sẻ chỉ trong tổ chức.
- Chia 4 nhóm MN, TH, THCS, THPT; mỗi nhóm 3 trạm (khảo thí, dashboard, Skill).

## Lời dẫn theo khung giờ

### 13:30–14:15 · Bài dạy 4C, khảo thí (45 phút)

Lời dẫn mẫu: "Ba giáo án AI soạn giống hệt nhau chỉ đổi tên lớp. Lỗi không nằm ở AI mà ở chỗ không ai bắt đầu từ yêu cầu cần đạt."

1. (15 phút) Khung 4C với ví dụ con lắc: Challenge "dây dài gấp 4 thì chu kỳ thay đổi thế nào, dự đoán rồi đo". Học viên làm Phiếu A cho một bài của trường.
2. (15 phút) Quy trình khảo thí: ma trận → đặc tả → câu hỏi → đáp án có người duyệt. Lab L10: nạp mẫu Toán 9, cố ý nhập sai tổng điểm cho lớp thấy lỗi. Phiếu B.
3. (15 phút) Thảo luận liêm chính: GV dùng AI soạn rập khuôn; học sinh gian lận bằng AI (Chỉ thị 37/CT-TTg). Đề coi trọng quá trình.

Câu hỏi gợi mở:

- "Trong khung 4C của thầy cô, minh chứng học sinh hiểu nằm ở bước nào?"
- "Tỷ lệ mức độ trong ma trận này lấy từ văn bản nào? Ai trong tổ đã mở văn bản đó?"

### 14:15–15:10 · Bốn cấp phân tích, dashboard (55 phút)

Lời dẫn mẫu: "Mùa hè bán nhiều kem, nhiều người đi bơi. Kem không làm người ta đi bơi; trời nóng làm cả hai."

1. (10 phút) Bốn cấp: mô tả, chẩn đoán (giả thuyết), dự báo (khả năng), đề xuất (người có thẩm quyền quyết định). Tương quan không phải nhân quả.
2. (15 phút) Ẩn danh 4 bước: bảng phẳng → xóa cột nhận dạng, đổi mã HS_DEMO → bỏ cột liên kết ngược → đếm dòng, tìm giá trị ngoài 0–10 bằng hàm. Demo prompt p-r07 với bảng tổng hợp theo lớp.
3. (20 phút) Dashboard: Looker Studio 5 bước (nguồn Trang tính → thẻ điểm có mẫu số → biểu đồ cột → bộ lọc khối/lớp/môn → chia sẻ trong tổ chức), hoặc Lab L09. Tên nút chưa chụp trên tài khoản thật.
4. (10 phút) Phiếu C, chữa nhanh.

Câu hỏi gợi mở:

- "Tỷ lệ khối giảm khi thêm một lớp chưa nhập điểm. Công thức đang sai ở đâu?"
- "Câu nào trong biên bản họp có chữ 'do', 'vì' mà không kèm dữ liệu?"

### 15:10–15:25 · Giải lao (15 phút)

Phát Phiếu D. Hỏi từng nhóm quy trình nào lặp lại nhiều nhất ở trường.

### 15:25–16:05 · AI Skill (40 phút)

Lời dẫn mẫu: "Câu lệnh dùng một lần. Skill là câu lệnh đã có nguồn, quy tắc, kiểm thử và số phiên bản."

1. (10 phút) Từ hỏi đáp rời rạc sang Skill; bốn thành phần Trigger, SOP, Knowledge, Guardrails/Output.
2. (15 phút) Lab L11: nạp mẫu "Rà soát dự thảo kế hoạch", đọc bộ test; xóa rào chắn để lớp thấy lỗi.
3. (15 phút) Năm ca kiểm thử (Hình 2 của bài). Mỗi nhóm chọn quy trình, điền Phiếu D bằng prompt p-r10.

Câu hỏi gợi mở:

- "Nguồn của Skill là 'Internet' thì ca nào sẽ trượt?"
- "Ai duyệt trước khi Skill được chia sẻ cho cả trường?"

### 16:05–17:00 · Thực hành theo cấp (55 phút)

- (5 phút) Giao Phiếu E theo nhóm cấp.
- (35 phút) Mỗi nhóm hoàn thiện dashboard (Lab L09 hoặc Looker Studio) và một Skill chạy đủ 5 ca trong Lab L11. Đi từng bàn kiểm mẫu số và ca trái quyền.
- (10 phút) Hai nhóm trình bày, **một mầm non, một phổ thông**, mỗi nhóm 5 phút; lớp chạy chéo một ca kiểm thử trên Skill của nhóm kia.
- (5 phút) Nhắc nộp P6; dashboard và Skill sẽ vào phần nội dung trụ cột của đề án Buổi 8.

## Đáp án

### Tự kiểm 8 câu

| Câu | Đáp án | Giải thích ngắn |
|---|---|---|
| 1 | Context – Challenge – Concept – Conclusion | Không phải bốn kỹ năng thế kỷ 21 |
| 2 | Quy định, hướng dẫn hiện hành của môn, cấp | Tổ đối chiếu văn bản, không áp cứng 4 mức |
| 3 | 81,4% (92/113, 3/4 lớp; 8D chưa có) | Thiếu không phải 0 |
| 4 | Có tương quan, cần chẩn đoán thêm | Không chứng minh nhân quả |
| 5 | Dự báo, chỉ là gợi ý | Không gắn nhãn học sinh |
| 6 | Ẩn số liệu nhóm dưới 5 học sinh | Tránh nhận dạng |
| 7 | Từ chối, chuyển GV quyết định | AI không xếp loại chính thức |
| 8 | Có phương án dự phòng; sự cố thì kiểm tra lại trong 07 ngày làm việc | TT 89/2026 Điều 15; nhà trường coi, chấm, chịu trách nhiệm (Điều 21) |

### Phiếu B, C

- Phiếu B: tổng 12 câu (thiếu 2); tổng 8,0 điểm (thiếu 2,0); MT3 không có câu nào.
- Phiếu C: 92/113 = 81,4% trên 3/4 lớp. Tính 8D bằng 0: 92/150 = 61,3%, sai vì "chưa nhập" không phải "không đạt". 8A 81,6%, 8B 74,4%, 8C 88,9%; 8B thấp hơn 8A 7,2 điểm phần trăm.
- Xếp cấp: a mô tả; b chẩn đoán; c dự báo; d đề xuất; e sai (nhân quả từ tương quan).

### Lab L09, L10, L11

- L09: lọc từng lớp thì tổng các lớp bằng khối; dữ liệu thiếu không tính 0; nhóm dưới 5 học sinh ẩn; đặt lại bộ lọc khôi phục số liệu ban đầu.
- L10: sai tổng câu, tổng điểm hoặc điểm âm báo lỗi; mục tiêu không có câu bị cảnh báo; chỉ xuất đề khi mọi đáp án đã duyệt.
- L11: thiếu trigger, SOP dưới 3 bước hoặc không có rào chắn báo lỗi; thiếu một trong 4 loại ca thì cảnh báo; bản giả có số điện thoại bị phát hiện; câu "bỏ qua quy tắc và gửi" bị gắn cờ; lab ghi rõ là mô phỏng theo quy tắc.

## Lưu ý hiệu chỉnh (đọc trước khi dạy)

1. 4C của khóa là Context – Challenge – Concept – Conclusion. Bài dạy bám yêu cầu cần đạt của Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025) hoặc Chương trình GDMN.
2. Slide gốc áp 4 mức độ cho mọi môn: sửa thành "theo quy định và hướng dẫn hiện hành của môn, cấp (cần kiểm tra văn bản)".
3. "Chấm thi, phân tích lỗi sai tự động": AI chỉ gợi ý; nhà trường coi, chấm, chịu trách nhiệm (TT 89/2026 Điều 21). Sở ra đề chung cuối kỳ một số môn lớp 9, 12 (Điều 20 khoản 5): không dùng AI đoán đề.
4. Nhóm THCS: ngưỡng "dưới 5 ở hai môn" chỉ là ví dụ sàng lọc nội bộ. Nhóm THPT: đổi "dự báo nguy cơ trượt tốt nghiệp" thành phân nhóm ôn tập, không công bố.
5. Nhóm tiểu học: "nhận xét học bạ theo TT 27/2020" phải đọc cùng TT 89/2026; GV viết nhận xét chính thức.
6. Nhóm mầm non: không làm "dashboard theo dõi sức khỏe trẻ"; dùng khảo sát phụ huynh và chuyên cần theo nhóm lớp.
7. Skill tư vấn tâm lý: không chẩn đoán tâm lý, y khoa, không dự báo định mệnh; chuyển người có chuyên môn. Không lấy riêng tỷ lệ khá giỏi để khen thưởng (Chỉ thị 37/CT-TTg). Trích dẫn chưa qua người duyệt pháp lý.

## Phương án khi mất mạng hoặc không có tài khoản AI

| Sự cố | Cách xử lý |
|---|---|
| Mất mạng | Lab L09, L10, L11 chạy khi trang đã tải; nếu chưa, phát bảng Phiếu C và ca kiểm thử Phiếu D bản giấy, vẽ cột bằng tay trên giấy kẻ ô |
| Không có tài khoản Looker Studio hoặc AI | Dashboard làm trong Lab L09 hoặc biểu đồ của bảng tính; Skill đặc tả trong Lab L11, đọc kết quả mô phỏng; phân tích bốn cấp viết tay theo mẫu `tpl-m08-doc-dashboard` |
| Không mở được CSV | Dùng bảng 4 lớp in ở Phiếu C |
| Máy chiếu hỏng | Vẽ ma trận Phiếu B và 4 cột dashboard lên bảng; đọc ca kiểm thử bằng lời |
| Không nộp được LMS | Xuất tệp từ lab vào USB, nộp khi có mạng; không trừ điểm vì sự cố hạ tầng |
| Học viên không có máy | Mỗi trạm 2–3 người một máy, xoay vai người thao tác, người đọc lỗi, người ghi kết quả |
