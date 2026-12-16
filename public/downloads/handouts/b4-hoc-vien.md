# Buổi 4 – Quản trị dữ liệu và an toàn

**Tài liệu học viên** · Ngày 2, chiều 13:30–17:00 · Sản phẩm: **P4** · Lab: L05, L06
Dữ liệu là giả lập (HS_DEMO). Không dùng mã định danh, số điện thoại, mật khẩu thật trong lab.

---

## 1. Mục tiêu

1. Gọi đúng 5 giai đoạn **vòng đời dữ liệu** và người chịu trách nhiệm ở trường mình.
2. Làm sạch tệp HS_DEMO theo **đúng – đủ – sạch – sống**: chỉ tự TRIM, 5 lỗi còn lại vào danh sách xác minh, có log; **không ghi đè bản gốc, không xóa dòng trùng**.
3. Đặt dữ liệu vào **kiến trúc 4 lớp** SIS → hồ sơ/học bạ → LMS → cổng tương tác.
4. Lập **ma trận phân quyền** theo đặc quyền tối thiểu; chấm đúng 4/4 tình huống chia sẻ Drive.
5. Nhận diện đúng 5/5 tin lừa đảo/hợp lệ; viết **checklist sự cố 6 bước**.

## 2. Lịch buổi

| Giờ | Nội dung | Thầy cô làm gì |
|---|---|---|
| 13:30–14:25 | Vòng đời, đúng–đủ–sạch–sống, kiến trúc 4 lớp, Đề án 06 | Phiếu A |
| 14:25–15:10 | Thực hành làm sạch dữ liệu | Lab L05, Phiếu B |
| 15:10–15:25 | Giải lao | |
| 15:25–16:15 | Đạo đức số, an toàn thông tin, bảo vệ dữ liệu cá nhân | Lab L06, Phiếu C |
| 16:15–17:00 | Bật xác thực hai lớp, ma trận quyền, quy chế theo cấp | Phiếu D, xuất P4 |

Căn cứ hiện hành: **Luật 91/2025/QH15** và **NĐ 356/2025/NĐ-CP** (hiệu lực 01/01/2026). NĐ 13/2023/NĐ-CP **đã hết hiệu lực**.

## 3. Phiếu A – Vòng đời và kiến trúc

| Giai đoạn | Ở trường tôi: làm gì | Ai chịu trách nhiệm |
|---|---|---|
| 1. Thu thập hợp pháp | | |
| 2. Lưu, kiểm tra | | |
| 3. Sử dụng, chia sẻ | | |
| 4. Cập nhật | | |
| 5. Lưu trữ, xóa theo quy định | | |

| Lớp | Hệ thống ở trường tôi (ví dụ) | Ai được nhập/sửa | Ai được xem |
|---|---|---|---|
| 1. SIS – nguồn gốc | | | |
| 2. Hồ sơ, sổ điểm, học bạ số | | | |
| 3. LMS | | | |
| 4. Cổng tương tác phụ huynh | | | |

Nguyên tắc: **nhập một lần ở lớp 1, các lớp trên đọc lại theo quyền.**

## 4. Phiếu B – Làm sạch tệp HS_DEMO (Lab L05)

Các bước: giữ bản gốc → Nạp dữ liệu mẫu → nhập Người xử lý → áp dụng TRIM → đưa lỗi còn lại vào danh sách xác minh → xuất CSV sạch, CSV ngoại lệ, log.

| Mã | Lỗi lab báo | Tiêu chí (Đúng/Đủ/Sạch/Sống) | Tự sửa hay xác minh? | Hỏi ai, hạn |
|---|---|---|---|---|
| HS_DEMO_01 | | | | |
| HS_DEMO_02 | | | | |
| HS_DEMO_03 | | | | |
| HS_DEMO_04 | | | | |
| HS_DEMO_05 | | | | |

Số dòng trước: ...... · số dòng sau: ...... (phải bằng nhau).

Quy tắc kiểm tra khi nhập tôi sẽ đặt: ngày ............ · chuyên cần ............ · lớp ............

## 5. Phiếu C – Phân loại, chia sẻ, lừa đảo (Lab L06)

**Ma trận phân quyền** (ghi Xem / Sửa / Không):

| Loại dữ liệu | BGH | Y tế | Kế toán | GVCN/GV | Nhân viên dữ liệu |
|---|---|---|---|---|---|
| Danh sách lớp kèm ngày sinh | | | | | |
| Bảng điểm từng học sinh | | | | | |
| Hồ sơ sức khỏe, dị ứng | | | | | |
| Ghi chú hoàn cảnh gia đình | | | | | |
| Sổ thu chi | | | | | |

**Dấu hiệu lừa đảo cần nhìn:** tên miền/người gửi lạ · giục gấp · đòi mật khẩu, mã OTP · liên kết rút gọn, lạ · đòi chuyển tiền · đánh vào cảm xúc · bảo giữ bí mật, không hỏi ai.

**Bốn nguyên tắc vàng** – trường tôi đã có chưa?

- [ ] Xác thực nhiều lớp (MFA/2FA) cho mọi tài khoản quản trị
- [ ] Đặc quyền tối thiểu, thu hồi quyền khi nghỉ việc, chuyển công tác
- [ ] Sao lưu 3-2-1 (3 bản, 2 loại phương tiện, 1 bản ngoài trường) **và thử phục hồi**
- [ ] Tách Wi-Fi nội bộ với Wi-Fi khách, học sinh

## 6. Phiếu D – Nhiệm vụ theo cấp học

### Mầm non

1. Làm sạch danh sách trẻ giả lập (mã, nhóm lớp, dị ứng thực phẩm, lịch tiêm chủng).
2. Ma trận quyền BGH, y tế, kế toán, GVMN.
3. Quy định hình ảnh trẻ: phiếu đồng ý của cha mẹ (người đại diện) trước khi đăng Fanpage/Zalo (Luật 91/2025, Điều 24).

### Tiểu học

1. Chuẩn hóa mã giả; danh mục hồ sơ điện tử đúng thẩm quyền (cột "quy định cho phép thay sổ giấy chưa").
2. Quy định bảo mật danh sách số điện thoại phụ huynh; quy trình xác minh khi có tin "con cấp cứu, chuyển tiền gấp" hoặc "đóng học phí qua tài khoản lạ".

### THCS

1. Mô phỏng chuyển đi/chuyển đến: học sinh chuyển trường ra khỏi danh sách lớp, giữ lịch sử, không xóa.
2. Sửa sai sót học bạ số theo TT 70/2026 Điều 22 khoản 8 và quy chế nội bộ.
3. Quy trình phối hợp GVCN – tổ tư vấn – gia đình phòng bắt nạt trực tuyến (Tổng đài 111 khi cần).

### THPT

1. Chuẩn hóa dữ liệu định danh giả học sinh lớp 12; đối soát qua hệ thống ngành được cấp quyền, không truy vấn dữ liệu dân cư.
2. Ma trận đặc quyền tối thiểu trên SIS, LMS, eOffice, Fanpage.
3. Kế hoạch sao lưu 3-2-1 cho dữ liệu khảo thí, kế toán, có lịch thử phục hồi.

## 7. Khung quy chế bảo vệ dữ liệu (dự thảo)

1. Phạm vi áp dụng: ..........
2. Căn cứ: Luật 91/2025/QH15; NĐ 356/2025/NĐ-CP (không dùng NĐ 13/2023).
3. Phân loại dữ liệu (công khai / nội bộ / riêng tư – nhạy cảm; đối chiếu Điều 4 NĐ 356/2025).
4. Người phụ trách bảo vệ dữ liệu (Luật 91/2025, Điều 33 khoản 2): ..........
5. Phân quyền, rà quyền định kỳ, thu hồi: ..........
6. Bên xử lý (nhà cung cấp phần mềm): thỏa thuận, hợp đồng (Điều 37 khoản 2 điểm a): ..........
7. Sao lưu 3-2-1 và thử phục hồi: ..........
8. Xử lý sự cố 6 bước: phát hiện → ngăn chặn → báo đầu mối → đánh giá ảnh hưởng và nghĩa vụ pháp lý → khắc phục → ghi nhận. Khi vi phạm có thể gây tổn hại: thông báo **chậm nhất 72 giờ** cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025); nội dung theo Mẫu 08 NĐ 356/2025.

## 8. Checklist sản phẩm P4

- [ ] Bản gốc không đổi; nộp CSV sạch, CSV ngoại lệ, log thay đổi.
- [ ] Không xóa dòng trùng, không đoán lớp/ngày, không cắt chuyên cần về 100.
- [ ] Có quy tắc kiểm tra khi nhập.
- [ ] Ma trận quyền theo đặc quyền tối thiểu; dữ liệu nhạy cảm chỉ người cụ thể.
- [ ] Quy chế đủ 8 mục, căn cứ đúng; mốc 72 giờ ghi đúng điều kiện và nơi nhận.
- [ ] Kết quả Lab L06 (Markdown).
- [ ] Đã tự bật xác thực hai lớp trên tài khoản công vụ (không nộp ảnh có mã, mật khẩu).
- [ ] Không có mã định danh, số điện thoại, mật khẩu thật.

## 9. Tự kiểm nhanh (trước và sau buổi)

1. Hai dòng HS_DEMO_02 giống hệt nhau: làm gì?
2. Căn cứ bảo vệ dữ liệu cá nhân hiện hành?
3. Khi nào thông báo chậm nhất 72 giờ, gửi ai?
4. Bảng điểm lớp 8A chia sẻ thế nào?
5. Sao lưu 3-2-1 nghĩa là gì?
6. Dấu hiệu lừa đảo của email "[KHẨN] xác thực CSDL ngành"?
7. Trước khi công ty phần mềm nhận dữ liệu trẻ cần gì?
8. Đề án 06 được dùng thế nào trong lab?

Ghi chú của tôi:

&nbsp;
