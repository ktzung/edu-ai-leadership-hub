---
id: smp-pb-m14-an-ninh-phan-quyen--thpt
lessonId: pb-m14-an-ninh-phan-quyen
level: THPT
title: "Phiếu sự cố tài khoản bị chiếm và ma trận quyền hệ thống – Trường THPT Hoa Sen"
productType: Phiếu sự cố 6 bước + ma trận quyền theo hệ thống + rà soát 8 thư mục + MFA + sao lưu 3-2-1 trước kỳ kiểm tra
summary: Sản phẩm P4 của một trường THPT hư cấu 42 lớp sau khi một tài khoản giáo viên chưa bật xác minh 2 bước bị chiếm qua thư giả mạo, gồm phiếu sự cố 6 bước, ma trận quyền cho SIS, LMS, học bạ số và phần mềm kiểm tra, rà soát 8 thư mục, tỷ lệ MFA và nhật ký phục hồi ngân hàng câu hỏi.
sessionIds: [b4]
portfolioId: P4
aiLevel: 2
school: "Trường THPT Hoa Sen, phường Bình Minh (hư cấu), 42 lớp, 1.760 học sinh, 96 giáo viên"
roles: [HT, PHT, NV, GV]
legalRefs:
  - id: luat91-2025
    article: "Đ23 k1 thông báo cơ quan chuyên trách chậm nhất 72 giờ khi vi phạm có thể gây tổn hại"
  - id: nd356-2025
    article: "Đ39 cơ quan chuyên trách thuộc Bộ Công an"
  - id: nd356-2025
    article: "Đ28 và Mẫu 08 nội dung thông báo vi phạm"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: tt70-2026
    article: "Đ22 k6 quy chế nội bộ phân quyền"
  - id: tt89-2026
    article: "Đ15 kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc"
  - id: luat116-2025
reviewChecklist:
  - Bước 2 có đổi mật khẩu, đăng xuất mọi phiên và kiểm tra quy tắc chuyển tiếp thư lạ.
  - Tài khoản quản trị tách khỏi tài khoản dùng hằng ngày, có tỷ lệ theo người quản trị.
  - Ngân hàng câu hỏi được so với bản sao lưu trước sự cố để biết có bị sửa hay không.
  - Quyết định dùng đề dự phòng do HT đưa ra, có căn cứ phương án dự phòng của kỳ kiểm tra trên máy tính.
  - Phần AI soạn nháp ghi rõ nguồn gốc; câu dẫn văn bản đã hết hiệu lực bị xóa.
commonMistakes:
  - Chỉ đổi mật khẩu mà không đăng xuất các phiên đang mở và không xóa quy tắc chuyển tiếp thư do kẻ gian đặt.
  - Dùng tài khoản quản trị để đọc thư và lướt web hằng ngày.
  - Tiếp tục dùng đề đã nằm trong thư mục bị truy cập trái phép vì nghĩ chắc không ai xem.
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Mức 2: trợ lý soạn thảo viết nháp mục nguyên nhân gốc và biện pháp từ bảng siêu dữ liệu, không có nội dung tệp; người lập xóa hai câu sai căn cứ và giao việc cụ thể."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Hoa Sen (hư cấu) có 42 lớp, 1.760 học sinh, 96 giáo viên, dùng SIS, LMS, học bạ số, văn phòng điện tử và phần mềm kiểm tra trên máy tính. Chủ nhật 13/12, giáo viên B (GV B, tổ Toán) bấm vào thư giả mạo "hộp thư sắp đầy, đăng nhập để giữ dữ liệu" và nhập mật khẩu. Tài khoản chưa bật xác minh 2 bước. Tài khoản này có quyền chỉnh sửa thư mục ngân hàng câu hỏi Toán 11 và xem bảng điểm khối 11 đang chia sẻ "trong tổ chức". Kỳ kiểm tra cuối kỳ I trên máy tính bắt đầu 21/12. Hiệu trưởng giao Phó hiệu trưởng (PHT D), đầu mối bảo vệ dữ liệu, cùng quản trị viên CNTT xử lý và hoàn thành hồ sơ trước 18/12. Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**PHIẾU SỰ CỐ SỐ 03/HK1 – TÀI KHOẢN GIÁO VIÊN BỊ CHIẾM**
Trường THPT Hoa Sen (hư cấu) · Đầu mối: PHT D · Người lập: quản trị viên CNTT (QTV_DEMO) · Người duyệt: HT

**Phần 1. Diễn biến và 6 bước**

| # | Bước | Ai | Việc làm | Giờ | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Phát hiện | GV B | Nhận cảnh báo "đăng nhập từ thiết bị lạ", nhớ lại đã nhập mật khẩu vào thư giả mạo | 14/12, 06:50 | Ảnh chụp cảnh báo, thư giả mạo (không bấm lại liên kết) |
| 2 | Ngăn chặn trong phạm vi quyền | GV B, QTV_DEMO | GV B đổi mật khẩu, đăng xuất mọi phiên. QTV_DEMO tạm khóa tài khoản, thu hồi phiên, xóa một quy tắc chuyển tiếp thư lạ | 07:05 – 07:30 | Nhật ký quản trị |
| 3 | Báo đầu mối | GV B, QTV_DEMO | Báo PHT D, HT, tổ trưởng Toán | 07:35 | Tin báo nội bộ có giờ |
| 4 | Đánh giá ảnh hưởng, nghĩa vụ | PHT D, QTV_DEMO, HT | Nhật ký hoạt động cho thấy phiên lạ mở bảng điểm khối 11 (410 học sinh) và thư mục ngân hàng câu hỏi Toán 11 trong khoảng 13/12 21:40 – 14/12 06:45. HT kết luận vi phạm có thể gây tổn hại với bảng điểm; ngân hàng câu hỏi coi như đã lộ | 14/12, 10:00 | Biên bản đánh giá |
| 5 | Khắc phục | QTV_DEMO, tổ Toán | Khôi phục bản sao lưu 12/12 vào thư mục riêng, so 1.240 câu: không câu nào bị sửa. Bảng điểm chuyển về người cụ thể. HT quyết định dùng đề dự phòng cho Toán 11 | 14/12 – 15/12 | Bảng so sánh, quyết định của HT |
| 6 | Rút kinh nghiệm | PHT D | Phần 4 | 16/12 | Phiếu đã duyệt |

Nghĩa vụ thông báo: chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 khoản 1 Luật 91/2025; cơ quan chuyên trách theo Điều 39 NĐ 356/2025; nội dung thông báo theo Điều 28 và Mẫu 08 NĐ 356/2025). HT giao PHT D điền Mẫu 08 theo bản gốc và ký gửi; phiếu ghi giờ phát hiện, giờ kết luận, giờ gửi. Mốc bắt đầu tính đọc theo nguyên văn Điều 23. Đề dự phòng dùng theo phương án dự phòng của kỳ kiểm tra trên máy tính (TT 89/2026, Điều 15). Luật An ninh mạng 116/2025/QH15 cần đọc toàn văn khi cập nhật quy chế. Trích dẫn chưa qua người duyệt pháp lý.

**Phần 2. Ma trận quyền theo hệ thống (sau sự cố)**

| Vai trò | SIS | LMS | Học bạ số | Văn phòng điện tử | Phần mềm kiểm tra | Ngân hàng câu hỏi |
|---|---|---|---|---|---|---|
| GV bộ môn | Xem lớp dạy | Quản lý lớp dạy | Theo quy chế | Xử lý văn bản được giao | Xem kết quả lớp dạy | Thêm câu (tổ mình), không xóa |
| GVCN | Xem, đề nghị sửa lớp mình | Quản lý lớp mình | Theo quy chế | Như GV | Xem lớp mình | Không |
| Tổ trưởng | Xem tổ | Xem tổ | Theo quy chế | Như GV | Xem tổ | Duyệt, khóa đề |
| Văn phòng | Chỉnh sửa | Không | Không | Văn thư | Không | Không |
| QTV_DEMO | Tài khoản quản trị riêng | Tài khoản quản trị riêng | Không | Tài khoản quản trị riêng | Cấu hình kỳ kiểm tra | Sao lưu, không đọc đề |
| PHT D, HT | Xem | Xem | Theo quy chế | Duyệt, ký | Duyệt kỳ kiểm tra | Xem |

Cột học bạ số theo quy chế nội bộ phân quyền (TT 70/2026, Điều 22 khoản 6). Bảng điểm và hồ sơ học sinh chỉ chia sẻ người cụ thể (NĐ 356/2025, Điều 4 khoản 2).

**Phần 3. Rà soát nhanh 8 thư mục của tổ Toán và khối 11**

ĐÚNG 3/8; QUÁ RỘNG 4/8 (bảng điểm khối 11, bảng điểm khối 10, danh sách lớp ôn thi, thư mục ảnh hoạt động câu lạc bộ); QUÁ CHẶT 1/8 (sổ theo dõi phòng máy, nhân viên phòng máy cần chỉnh sửa). Sau 15/12: ĐÚNG 8/8.

**Phần 4. MFA, tài khoản quản trị, sao lưu**

| Chỉ số | 01/12 | 16/12 |
|---|---|---|
| Xác minh 2 bước, email công vụ giáo viên | 61/96 (63,5%) | 96/96 (100%, bắt buộc từ 15/12) |
| Người quản trị có tài khoản quản trị tách riêng | 0/4 | 4/4 |
| Thư mục kiểm tra có đủ 3-2-1 | 1/3 | 3/3 |

Thử phục hồi trước kỳ kiểm tra (15/12): ngân hàng câu hỏi Toán 11 1.240/1.240 câu, 18 phút, Đạt; dữ liệu cấu hình kỳ kiểm tra khối 12: 6/6 tệp, Đạt; hồ sơ kế toán: 245/245 dòng, Đạt.

**Phần 5. Nguyên nhân gốc và biện pháp**

Bản nháp do trợ lý soạn thảo viết từ bảng siêu dữ liệu (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình), đã sửa: "Nguyên nhân gốc: tài khoản có quyền rộng nhưng chưa bật xác minh 2 bước; bảng điểm chia sẻ trong tổ chức nên bất kỳ tài khoản nào bị chiếm cũng mở được. Biện pháp: bắt buộc xác minh 2 bước; tách tài khoản quản trị; chuyển bảng điểm về người cụ thể; tập huấn nhận diện thư giả mạo bằng Lab L06 cho 7 tổ trước 31/12 (PHT D); thử phục hồi trước mỗi đợt kiểm tra (QTV_DEMO)." Người lập đã xóa câu "báo cáo theo NĐ 13/2023" vì NĐ 13/2023 đã hết hiệu lực từ 01/01/2026, xóa câu nêu mức phạt cụ thể vì không thuộc phạm vi phiếu, và thêm người phụ trách, hạn cho từng biện pháp.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 2 trở lên ở bốn tiêu chí. Bước ngăn chặn làm đủ ba việc mà sự cố tài khoản cần (đổi mật khẩu, đăng xuất phiên, xóa quy tắc chuyển tiếp), trong phạm vi quyền của từng người. Đánh giá dựa trên nhật ký hoạt động, tách rõ dữ liệu cá nhân (bảng điểm) với tính toàn vẹn của đề. Nhật ký phục hồi vừa chứng minh bản sao lưu dùng được, vừa trả lời câu "đề có bị sửa không". Ma trận quyền theo hệ thống và tài khoản quản trị tách riêng đúng với biến thể THPT của bài. Câu nghĩa vụ thông báo đúng căn cứ, HT quyết định; phần AI có dấu vết sửa. Để vượt yêu cầu, trường cần diễn tập lại tình huống này với tổ khác và đo thời gian từ cảnh báo đến khóa tài khoản.

## 4. Điều chỉnh cho trường của bạn

Nền tảng không có nhật ký hoạt động thì bước 4 dựa vào lịch sử phiên bản và lời kể, ghi rõ "không xác định được phạm vi truy cập" để HT cân nhắc. Trường không có quản trị viên CNTT riêng: HT chỉ định một giáo viên Tin học giữ tài khoản quản trị tách riêng, PHT giữ mã dự phòng. Không kiểm tra trên máy tính thì bỏ cột phần mềm kiểm tra, giữ ngân hàng câu hỏi. Nếu chưa bắt buộc được xác minh 2 bước cho mọi người, làm trước cho người có quyền vào bảng điểm, học bạ số và ngân hàng câu hỏi.
