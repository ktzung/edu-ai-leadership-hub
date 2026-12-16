# Buổi 4 – Quản trị dữ liệu và an toàn

**Tài liệu giảng viên** · Ngày 2, chiều 13:30–17:00 (210 phút) · Sản phẩm P4 · Lab L05, L06 · Slide gốc: Ngày 2, slide 11–25
Bài cốt lõi: `ss-b4-quan-tri-du-lieu-an-toan`. Dữ liệu giả lập; không truy vấn cơ sở dữ liệu dân cư thật, không thực hành tấn công.

## Chuẩn bị trước buổi

- Tệp `ds-hs-demo-loi` (CSV) trên máy học viên; Lab L05, L06 mở sẵn.
- `ds-ra-soat-chia-se`, `tpl-quy-tac-du-lieu-sach`, `tpl-checklist-an-ninh` in hoặc gửi LMS.
- Bảng kiểm an toàn thông tin in sẵn (trong `tpl-checklist-an-ninh`).
- Nhắc trước: học viên mang điện thoại để tự bật xác thực hai lớp. Giảng viên **không** thao tác hộ, không nhìn mật khẩu.

## Lời dẫn theo khung giờ

### 13:30–14:25 · Dữ liệu đúng–đủ–sạch–sống và liên thông (55 phút)

Lời dẫn mẫu: "Hồ sơ bệnh án ở trạm y tế: ghi đúng khi tiếp nhận, cất đúng tủ, chỉ người có phận sự được xem, cập nhật khi tái khám, lưu hoặc hủy theo quy định. Dữ liệu học sinh cũng đi đúng vòng đó."

1. (15 phút) Vòng đời 5 giai đoạn; Phiếu A cột "ai chịu trách nhiệm".
2. (20 phút) 4 tiêu chí với lỗi thật thường gặp: lệch ngày sinh, trùng mã khi chuyển trường, treo tên học sinh đã nghỉ.
3. (10 phút) Kiến trúc 4 lớp (Hình 1 của bài), "nhập một lần, dùng nhiều nơi đúng quyền".
4. (10 phút) Đề án 06: chỉ mô tả mục tiêu định danh, đối soát qua hệ thống ngành được cấp quyền. Học viên nêu khó khăn đồng bộ lên CSDL ngành; ghi lại, không hướng dẫn thao tác trên hệ thống thật.

Câu hỏi gợi mở:

- "Ở trường mình, cùng một ngày sinh đang được nhập ở mấy nơi?"
- "Học sinh đã chuyển trường còn tên trong danh sách lớp thì lỗi thuộc tiêu chí nào?" (Sống)

### 14:25–15:10 · Thực hành làm sạch (45 phút)

Lời dẫn mẫu: "Quy tắc vàng: không bao giờ sửa trên bản gốc, không xóa dòng trùng trước khi hỏi người nhập."

1. (10 phút) Demo Lab L05 trên máy chiếu: nạp mẫu, đọc 7 lỗi, nhập người xử lý, TRIM, hoàn tác, xem log.
2. (25 phút) Học viên làm Phiếu B; người làm nhanh thử thêm trên bảng tính: `TRIM`, đánh dấu trùng bằng `COUNTIF`, lọc ô trống, xác thực dữ liệu.
3. (10 phút) Lập danh mục hồ sơ điện tử của cấp mình với cột "quy định cho phép thay sổ giấy chưa".

Câu hỏi gợi mở:

- "Vì sao Remove duplicates nguy hiểm ở đây?"
- "Chuyên cần 105 thì sửa thành bao nhiêu?" (Không sửa; hỏi người nhập.)

### 15:10–15:25 · Giải lao (15 phút)

Chuẩn bị bảng kiểm an toàn thông tin.

### 15:25–16:15 · Đạo đức số, an toàn thông tin, bảo vệ dữ liệu cá nhân (50 phút)

Lời dẫn mẫu: "Từ 01/01/2026, căn cứ là Luật 91/2025 và NĐ 356/2025. NĐ 13/2023 đã hết hiệu lực. Quy chế nào của trường còn ghi NĐ 13 thì phải sửa."

1. (20 phút) Bảng căn cứ trong bài: Điều 3 (nguyên tắc), Điều 24 (trẻ em), Điều 33 khoản 2 (người phụ trách), Điều 37 khoản 2 điểm a (bên xử lý), Điều 23 khoản 1 (72 giờ); NĐ 356 Điều 4 (nhạy cảm, khoản 2 phân quyền), Điều 28 và Mẫu 08, Điều 39.
2. (15 phút) 4 kịch bản tấn công và 4 nguyên tắc vàng. Lab L06 Phần 1–3 chiếu chung.
3. (15 phút) Học viên tự rà nguy cơ ở trường: phần mềm bẻ khóa, danh sách học sinh công khai, dùng chung mật khẩu. Thảo luận phối hợp nhà trường – gia đình – Tổng đài 111.

Câu hỏi gợi mở:

- "Sự cố nào phải thông báo 72 giờ? Gửi ai?"
- "Đổi tên thành HS01 có phải đã ẩn danh không?"

### 16:15–17:00 · Thực hành an toàn theo cấp (45 phút)

- (10 phút) Mỗi người tự bật xác thực hai lớp trên tài khoản công vụ của mình; lưu mã dự phòng.
- (10 phút) Kiểm tra quyền chia sẻ Drive: rà 10 tệp trong `ds-ra-soat-chia-se`.
- (20 phút) Phiếu D theo cấp: ma trận quyền và quy chế dự thảo 8 mục.
- (5 phút) Nhắc nộp P4; giới thiệu Buổi 5 dùng quy tắc dữ liệu này khi làm việc với AI.

## Đáp án

### Câu hỏi trước/sau buổi (8 câu)

| Câu | Đáp án |
|---|---|
| 1. Hai dòng HS_DEMO_02 | Đánh dấu chờ xác minh, không tự xóa |
| 2. Căn cứ hiện hành | Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP; NĐ 13/2023 hết hiệu lực (Điều 42 khoản 2 NĐ 356) |
| 3. 72 giờ | Khi vi phạm có thể gây tổn hại; cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025) |
| 4. Bảng điểm 8A | Người cụ thể – Người xem |
| 5. Sao lưu 3-2-1 | 3 bản, 2 loại phương tiện, 1 bản ngoài trường; thử phục hồi định kỳ |
| 6. Dấu hiệu email lừa đảo | Tên miền lạ, giục gấp, đòi đăng nhập, liên kết lạ |
| 7. Công ty phần mềm nhận dữ liệu trẻ | Thỏa thuận, hợp đồng xử lý dữ liệu (Điều 37 khoản 2 điểm a), thu thập tối thiểu, phân quyền |
| 8. Đề án 06 trong lab | Chỉ mô tả; dùng mã giả, không truy vấn dữ liệu dân cư thật |

### Lab L05 (`ds-hs-demo-loi`)

9 dòng, 7 lỗi: HS_DEMO_01 hai ô thừa khoảng trắng (tự sửa); HS_DEMO_02 trùng ở dòng 3, 4 (chờ xác minh); HS_DEMO_03 thiếu lớp; HS_DEMO_04 ngày "2026-12-05" sai định dạng; HS_DEMO_05 chuyên cần 105 ngoài 0–100. HS_DEMO_06–08 không lỗi. Sau TRIM: 0 lỗi tự sửa, 5 lỗi cần xác minh, vẫn 9 dòng. Gợi ý thảo luận: HS_DEMO_07 "Chuyển trường" là câu hỏi về tiêu chí "sống" dù lab không báo lỗi.

### Lab L06

- Phân loại 10 thẻ: Công khai 2 (thông báo tuyển sinh lớp 6 đã duyệt, thực đơn bán trú); Nội bộ theo phân quyền 3 (bảng điểm chi tiết 8A, danh sách lớp kèm ngày sinh và tên cha mẹ, biên bản họp tổ); Riêng tư – nhạy cảm 5 (hồ sơ sức khỏe, dị ứng; ghi chú hoàn cảnh gia đình; ảnh thẻ căn cước phụ huynh; vân tay, khuôn mặt từ máy chấm công; vị trí trực tiếp xe đưa đón).
- Drive: lịch họp phụ huynh – Bất kỳ ai có liên kết, Người xem; dự thảo kế hoạch giáo dục – Trong tổ chức, Người nhận xét; bảng điểm 8A – Người cụ thể, Người xem; sổ theo dõi sức khỏe – Người cụ thể, Người chỉnh sửa.
- Tin: 1, 2, 3 lừa đảo; 4, 5 hợp lệ. Đạt khi nhận định đúng, không chọn dấu hiệu không có, và tin lừa đảo chỉ ra ít nhất 2 dấu hiệu.
- Nút "Nạp dữ liệu mẫu" của L06 là **bài làm mẫu có câu sai cố ý** (phân loại 5/10, Drive 2/4, tin 1/5): dùng để học viên sửa, không phải đáp án.

## Lưu ý hiệu chỉnh

1. **NĐ 13/2023/NĐ-CP** không dùng làm căn cứ: hết hiệu lực từ 01/01/2026 (Điều 42 khoản 2 NĐ 356/2025).
2. **72 giờ** chỉ nói đúng: "chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025)". Không áp cho mọi sự cố nhỏ, không đổi nơi nhận.
3. **Slide 13–14** ghi "đối soát 100% với CSDL quốc gia về dân cư", "phối hợp Công an xã/phường": giảng ở mức mô tả Đề án 06; trường làm theo hướng dẫn của hệ thống ngành được cấp quyền. Không truy vấn dữ liệu dân cư thật.
4. **Slide 16–17** "chuyển đổi 100% hồ sơ chuyên môn điện tử thay sổ giấy", "Remove Duplicates": không yêu cầu thay hoàn toàn sổ giấy khi chưa rà quy định; không xóa dòng trùng trước khi xác minh.
5. **Slide 19** liệt kê dữ liệu nhạy cảm theo Điều 4 NĐ 356: kho pháp quy ghi "Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền giới hạn truy cập". Khi giảng, nói "đối chiếu danh mục tại Điều 4", ví dụ minh họa lấy theo Lab L06.
6. **Slide 21** "mật khẩu tối thiểu 12 ký tự" là khuyến nghị kỹ thuật, không phải quy định.
7. Luật An ninh mạng 116/2025/QH15 (hiệu lực 01/07/2026): chỉ nêu tên, nghĩa vụ cụ thể cần kiểm tra văn bản.
8. Mọi trích dẫn chưa qua người duyệt pháp lý của khóa.

## Phương án sự cố mạng

| Sự cố | Cách xử lý |
|---|---|
| Lab L05 không tải | Mở `ds-hs-demo-loi` bằng Excel trên máy; làm TRIM, COUNTIF, lọc ô trống; ghi log bằng tay theo mẫu `tpl-quy-tac-du-lieu-sach` |
| Lab L06 không tải | In 10 thẻ dữ liệu, 4 tình huống Drive, 5 tin nhắn; học viên làm trên giấy, giảng viên đọc đáp án |
| Không bật được xác thực hai lớp (mất sóng, chưa có ứng dụng) | Ghi việc cần làm vào kế hoạch 30 ngày; không mượn điện thoại người khác để nhận mã |
| Không vào được Drive để rà quyền | Dùng `ds-ra-soat-chia-se` in ra, chấm ĐÚNG / QUÁ RỘNG / QUÁ CHẶT |
| Không nộp được LMS | Nộp tệp CSV, log, quy chế khi có mạng; không gửi qua nhóm chat |
