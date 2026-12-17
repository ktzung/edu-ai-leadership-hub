# Checklist an ninh: ma trận quyền, MFA, sao lưu 3-2-1, thu hồi liên kết, diễn tập sự cố

Áp dụng cho: Trường ______________________ · Năm học: ________ · Phiên bản: 1.0 · Đầu mối bảo vệ dữ liệu: ____________

Ví dụ dùng dữ liệu giả lập (Trường Minh Họa, TEP_01…10). Không ghi mật khẩu, mã OTP, mã dự phòng vào tài liệu này. Diễn tập chỉ trên tệp giả; không thực hành tấn công hệ thống thật.

## 1. Ma trận phạm vi chia sẻ tối đa theo loại dữ liệu

| Loại dữ liệu | Người cụ thể | Trong tổ chức | Bất kỳ ai có liên kết |
|---|---|---|---|
| Công khai (không có dữ liệu cá nhân) | Được | Được | Được (chỉ quyền xem) |
| Nội bộ (tài liệu công việc) | Được | Được | **Không** |
| Cá nhân (danh sách, điểm, ảnh học sinh) | Được | **Không** | **Không** |
| Nhạy cảm (sức khỏe, hoàn cảnh gia đình, sinh trắc học…) | Được, tối thiểu người | **Không** | **Không** |

Quyền: cấp đúng quyền người nhận cần (xem / nhận xét / chỉnh sửa), không cao hơn. Ảnh học sinh cần đăng công khai: chọn lọc ảnh, có sự đồng ý theo Điều 24 Luật 91/2025, đăng trên kênh chính thức; không chia sẻ thư mục ảnh gốc.

## 2. Ma trận quyền theo vai trò (mẫu, trường điều chỉnh theo phân công)

Ký hiệu: D = duyệt/quản trị, S = sửa, X = xem, — = không truy cập.

| Nhóm dữ liệu | HT | PHT | GVCN | GV bộ môn | NV y tế | Kế toán | Văn thư |
|---|---|---|---|---|---|---|---|
| Hồ sơ học sinh (SIS) | D | S | X (lớp mình) | X (lớp dạy) | — | — | S |
| Điểm, học bạ số | D | D | S (lớp mình) | S (môn mình) | — | — | — |
| Sức khỏe học sinh | X | X | X (thông tin cần cho lớp) | — | S | — | — |
| Ghi chú tư vấn | X | X | S (học sinh lớp mình) | — | — | — | — |
| Thu chi, kế toán | D | X | — | — | — | S | — |
| Văn bản điều hành | D | S | X | X | X | X | S |

Học bạ số: phân quyền theo quy chế nội bộ (TT 70/2026, Điều 22 khoản 6).

## 3. Rà soát chia sẻ (quy tắc chấm)

- Phạm vi rộng hơn mức tối đa của loại dữ liệu, hoặc quyền cao hơn quyền cần → **QUÁ RỘNG**.
- Quyền thấp hơn quyền cần → **QUÁ CHẶT** (người cần sửa sẽ tạo bản sao riêng, sinh bản trùng).
- Còn lại → **ĐÚNG**.
- Ưu tiên xử lý: 1 = dữ liệu cá nhân/nhạy cảm đang mở "Bất kỳ ai có liên kết" (thu hồi ngay); 2 = dữ liệu cá nhân/nhạy cảm mở rộng trong tổ chức (trong ngày); 3 = tài liệu nội bộ quá rộng hoặc quyền quá chặt (trong tuần).

Kết quả mẫu 10 tệp: ĐÚNG 4 (TEP_01, 05, 06, 10); QUÁ RỘNG 5 (TEP_02, 03, 04, 07, 09); QUÁ CHẶT 1 (TEP_08). Ưu tiên 1: TEP_03, 09. Ưu tiên 2: TEP_07, 04. Ưu tiên 3: TEP_02, 08.

## 4. Checklist MFA (xác thực nhiều lớp)

- [ ] Email công vụ của mọi cán bộ, giáo viên bật xác minh 2 bước.
- [ ] Tài khoản quản trị (bộ công cụ văn phòng, website, trang mạng xã hội của trường) bật 2 bước; ít nhất 2 người giữ quyền quản trị, không quá cần thiết.
- [ ] Tài khoản phần mềm quản lý trường/CSDL ngành bật 2 bước nếu hệ thống hỗ trợ (kiểm tra hướng dẫn chính thức).
- [ ] Mã dự phòng in ra, cất nơi có khóa; không chụp gửi qua tin nhắn.
- [ ] Không dùng chung một tài khoản cho nhiều người.
- [ ] Thu hồi tài khoản, quyền khi chuyển công tác trong ngày làm việc đầu tiên sau quyết định (quy ước nội bộ, trường tự điều chỉnh).
- [ ] Mỗi tháng xem danh sách thiết bị đã đăng nhập, gỡ thiết bị lạ.

Đo theo nhóm tài khoản: tỷ lệ bật MFA = số tài khoản đã bật / tổng tài khoản của nhóm. Ví dụ giả lập: email công vụ 30/42 = 71,4%; quản trị 3/3 = 100%.

## 5. Sao lưu 3-2-1 và thử phục hồi

- 3 bản: bản làm việc + 2 bản sao lưu.
- 2 loại phương tiện khác nhau (ví dụ đám mây và ổ cứng ngoài).
- 1 bản ở nơi khác hoặc ngoại tuyến (ổ cứng ngắt kết nối, cất ngoài phòng máy chủ).

| Ngày thử | Tệp/thư mục thử | Bản sao dùng | Số dòng gốc | Số dòng phục hồi | 3 ô ngẫu nhiên khớp? | Thời gian phục hồi (phút) | Đạt? | Người thử |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Đạt khi số dòng bằng nhau và 3 ô ngẫu nhiên khớp. Không đạt: báo đầu mối, kiểm tra lịch sao lưu trước khi tiếp tục.

## 6. Diễn tập sự cố 6 bước (ghi giờ từng bước)

| # | Bước | Việc làm | Người làm | Giờ |
|---|---|---|---|---|
| 1 | Phát hiện | Ghi giờ, nguồn tin, tệp liên quan; chụp màn hình phần cài đặt chia sẻ (không chụp nội dung dữ liệu); không xóa tệp | Người phát hiện | |
| 2 | Ngăn chặn trong phạm vi quyền | Chủ sở hữu thu hồi liên kết, hạ quyền; quản trị nhóm gỡ tin chứa liên kết | Chủ sở hữu tệp | |
| 3 | Báo đầu mối | Báo đầu mối bảo vệ dữ liệu và HT | Người phát hiện | |
| 4 | Đánh giá ảnh hưởng và nghĩa vụ pháp lý | Loại dữ liệu, số người bị ảnh hưởng, có bị sửa/tải không; HT quyết định có phải thông báo | Đầu mối + HT | |
| 5 | Khắc phục/khôi phục | Khôi phục phiên bản/bản sao lưu nếu bị sửa; rà các tệp khác cùng chủ sở hữu; thông báo gia đình liên quan theo quyết định HT | Đầu mối | |
| 6 | Ghi nhận, rút kinh nghiệm | Phiếu sự cố, dòng thời gian, nguyên nhân gốc, biện pháp phòng ngừa | Đầu mối | |

Nghĩa vụ thông báo: chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025; nội dung theo Điều 28, Mẫu 08 NĐ 356/2025).

## 7. Phiếu ghi nhận sự cố (bản tóm tắt)

| Mục | Nội dung |
|---|---|
| Mã sự cố | |
| Giờ phát hiện / nguồn tin | |
| Tệp, hệ thống liên quan | |
| Loại dữ liệu bị ảnh hưởng | |
| Số người có thể bị ảnh hưởng (ước tính, ghi căn cứ) | |
| Biện pháp ngăn chặn đã làm, giờ | |
| Đánh giá khả năng gây tổn hại (HT kết luận) | |
| Đã thông báo cơ quan chuyên trách? Ngày giờ, người gửi | |
| Biện pháp khắc phục, phòng ngừa | |
| Người lập / người duyệt | |

Luật An ninh mạng 116/2025/QH15 có hiệu lực từ 01/7/2026; đầu mối cần đọc văn bản và hướng dẫn khi cập nhật quy chế. Trích dẫn chưa qua người duyệt pháp lý.

Người duyệt checklist: ____________________ Ngày: ____/____/________
