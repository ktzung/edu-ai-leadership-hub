---
id: smp-pb-m03-du-thao-mot-ban--thpt
lessonId: pb-m03-du-thao-mot-ban
level: THPT
title: "Hồ sơ dự thảo một bản trên Microsoft 365 và eOffice: Kế hoạch ôn tập lớp 12 và quy trình giấy xác nhận – Trường THPT Lam Hồng"
productType: "Cây thư mục tách vùng dữ liệu cá nhân + nhật ký phiên bản OneDrive + xử lý nhánh rẽ + phiếu luân chuyển 7 bước + kiểm thử chữ ký số"
summary: "Hồ sơ dự thảo một bản cho kế hoạch ôn tập tốt nghiệp lớp 12, kiểm tra trên máy tính và phụ lục quy trình cấp giấy xác nhận học sinh không giấy tờ tại trường THPT hư cấu, phân quyền chặt vùng dữ liệu nhạy cảm và kiểm chứng tình huống tệp PDF bị sửa sau khi ký số."
sessionIds: [b3]
portfolioId: P3
aiLevel: 0
school: "Trường THPT Lam Hồng, thị xã Cửa Nam (hư cấu), 27 lớp, 1.120 học sinh, 62 giáo viên, 7 tổ chuyên môn"
roles: [HT, PHT, TTCM, NV]
legalRefs:
  - id: nd30-2020
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt89-2026
    article: "Đ15 kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
reviewChecklist:
  - "Thư mục dự thảo kế hoạch ôn tập tách biệt hoàn toàn khỏi thư mục lưu mẫu giấy xác nhận có thông tin học sinh."
  - "Mọi góp ý của 7 tổ chuyên môn thực hiện bằng Theo dõi thay đổi và Chú thích trên Word trực tuyến (OneDrive/SharePoint)."
  - "Nhánh rẽ từ tổ Toán – Tin được phát hiện qua cột đếm và gộp trước khi chuyển văn thư rà thể thức."
  - "Bản kiểm thử PDF bị chỉnh sửa sau khi ký số được ghi nhận để minh họa cho đội ngũ không sửa tệp đã ký."
  - "Quy trình cấp giấy xác nhận học sinh nêu rõ chỉ phát hành bản ký số trên hệ thống được cấp phép, cấm gửi ảnh chụp chữ ký."
commonMistakes:
  - "Đặt chung biểu mẫu giấy xác nhận đã điền thông tin học sinh lớp 12 trong thư mục chia sẻ cho 7 tổ chuyên môn."
  - "Gửi ảnh chụp giấy xác nhận có chèn hình chữ ký Hiệu trưởng qua tin nhắn cho học sinh làm hồ sơ tuyển sinh."
  - "Chỉnh sửa nhỏ (đổi ngày thi thử) trực tiếp trên tệp PDF đã ký số làm mất hiệu lực chứng thư mà không trình ký lại."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay bằng dữ liệu giả lập, không dùng AI (Mức 0); minh họa luồng Microsoft 365 (Word trực tuyến trên OneDrive) kết hợp ký số eOffice theo Playbook M03."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Lam Hồng (hư cấu, thị xã Cửa Nam) có 9 lớp 12 với 378 học sinh chuẩn bị bước vào giai đoạn ôn tập nước rút và thi thử trên máy tính. Đồng thời, tháng 03–04 hằng năm nhà trường tiếp nhận hàng trăm yêu cầu cấp giấy xác nhận học sinh phục vụ hồ sơ đánh giá năng lực và hướng nghiệp. Năm học trước, kế hoạch ôn tập bị chồng chéo lịch phòng máy do 7 tổ chuyên môn gửi 11 bản Word qua nhóm chat; ngoài ra có trường hợp nhân viên giáo vụ gửi ảnh chụp giấy xác nhận có hình chữ ký cho phụ huynh dẫn tới đơn vị tiếp nhận từ chối. Ngày 16/03/2027, PHT phụ trách đào tạo khởi tạo hồ sơ `2027-KH-14` trên hệ thống Microsoft 365 công vụ kết hợp luồng ký số eOffice, hạn ban hành ngày 23/03/2027. Toàn bộ dữ liệu là hư cấu.

## 2. Sản phẩm mẫu

**HỒ SƠ MÃ 2027-KH-14 – KẾ HOẠCH ÔN TẬP LỚP 12, KIỂM TRA TRÊN MÁY TÍNH VÀ QUY TRÌNH CẤP GIẤY XÁC NHẬN**
Đơn vị: Trường THPT Lam Hồng (hư cấu) · Soạn thảo: PHT đào tạo · Rà thể thức & phát hành: Văn thư · Ký ban hành: Hiệu trưởng

**1. Kiến trúc thư mục OneDrive/SharePoint và phân quyền tách vùng dữ liệu cá nhân**

| Thư mục | Thành viên được cấp quyền | Mức quyền | Biện pháp bảo vệ dữ liệu |
|---|---|---|---|
| `VanBan/2027/2027-KH-14/01_DuThao` | PHT đào tạo; 7 tổ trưởng chuyên môn; nhân viên kỹ thuật phòng máy | PHT chỉnh sửa; 8 người còn lại bật chế độ Xem xét (Theo dõi thay đổi & Chú thích) | Chỉ chứa kế hoạch chung, không có danh sách họ tên học sinh |
| `VanBan/2027/2027-KH-14/01B_MauGiayXacNhan_HanChe` | Văn thư; Giáo vụ; Hiệu trưởng | Giáo vụ và Văn thư chỉnh sửa; Hiệu trưởng xem | Phân quyền giới hạn chặt theo NĐ 356/2025 Đ4 k2; cấm đưa tệp lên AI công cộng |
| `VanBan/2027/2027-KH-14/02_TrinhKy` | PHT đào tạo; Văn thư; Hiệu trưởng | Văn thư đẩy lên luồng eOffice; Hiệu trưởng duyệt | Chỉ chứa bản PDF `v1.0_TrinhKy` |
| `VanBan/2027/2027-KH-14/03_DaKy` | Toàn thể CBQL, GV, NV (`@example.edu.vn`) | Chỉ xem | Lưu bản PDF ký số kèm nhật ký phát hành |

**2. Lịch sử phiên bản trên Word trực tuyến và kiểm soát nhánh rẽ**

| Mốc | Ngày | Người thực hiện | Nội dung cập nhật chính | Sửa từ | Tên tệp chuẩn hóa | Kiểm tên | Chữ cấm | Đếm nhánh |
|---|---|---|---|---|---|---|---|---:|
| v0.1 | 16/03 | PHT đào tạo | Lập khung lịch ôn tập 9 lớp 12 và phương án dự phòng kiểm tra trên máy tính (TT 89/2026 Đ15) | — | `20270316_KH_OnTapLop12_v0.1_DuThao.docx` | TRUE | | 1 |
| v0.2 | 17/03 | PHT đào tạo | Gộp chú thích của 5 tổ (Văn, Lý–Hóa, Sinh, Sử–Địa, Anh) về định mức tiết ôn | v0.1 | `20270317_KH_OnTapLop12_v0.2_DuThao.docx` | TRUE | | 2 |
| R1 | 18/03 | TTCM Toán–Tin | Tải v0.2 về sửa ca sử dụng 3 phòng máy cho thi thử, gửi lại qua email `toantin@example.edu.vn` | v0.2 | `KH on tap 12 moi nhat.docx` | FALSE | ĐỔI TÊN | 0 |
| v0.3 | 18/03 | PHT đào tạo | Bổ sung quy trình dự phòng kiểm tra lại trong 07 ngày làm việc khi sự cố điện/mạng và phụ lục quy trình giấy xác nhận không giấy tờ | v0.2 | `20270318_KH_OnTapLop12_v0.3_DuThao.docx` | TRUE | | 1 |
| v0.4 | 19/03 | PHT đào tạo | Hợp nhất lịch 3 phòng máy từ nhánh R1; chốt danh sách 2 người được tiếp cận thư mục `01B_MauGiayXacNhan_HanChe` | v0.3 | `20270319_KH_OnTapLop12_v0.4_DuThao.docx` | TRUE | | 1 |
| v1.0 | 20/03 | PHT đào tạo | Văn thư rà thể thức xong, xuất PDF đẩy vào eOffice | v0.4 | `20270320_KH_OnTapLop12_v1.0_TrinhKy.pdf` | TRUE | | 1 |
| v1.0 | 23/03 | Hiệu trưởng | Ký số chính thức trên hệ thống eOffice được cấp phép | v1.0 | `20270323_KH_OnTapLop12_v1.0_DaKy.pdf` | TRUE | | 0 |

Cột đếm nhánh rẽ cho kết quả 2 tại `v0.2` (`v0.3` và `R1`), giúp PHT xử lý ngay ngày 19/03 bằng cách đối chiếu lịch phòng máy, dán vào tệp chung và đề nghị TTCM Toán–Tin cùng nhân viên phòng máy xác nhận trực tiếp trong khung Chú thích của Word trực tuyến.

**3. Phiếu luân chuyển 7 bước trên OneDrive kết hợp eOffice**

| Bước | Hoạt động | R (Thực hiện) | A (Phê duyệt/Chịu trách nhiệm) | Hạn | Ngày hoàn tất | Mốc kiểm |
|---|---|---|---|---|---|---|
| 1 | Cấp mã `2027-KH-14`, lập 4 thư mục, phân quyền tách vùng dữ liệu học sinh | Văn thư | PHT đào tạo | 16/03 | 16/03 | Khung thư mục |
| 2 | Soạn v0.1 trên Word trực tuyến, gửi liên kết qua email công vụ | PHT đào tạo | PHT đào tạo | 16/03 | 16/03 | v0.1 |
| 3 | 7 tổ chuyên môn và kỹ thuật phòng máy góp ý bằng Theo dõi thay đổi | 7 TTCM, NV kỹ thuật | PHT đào tạo | 18/03 | 18/03 | v0.1–v0.2 |
| 4 | Gộp góp ý, hợp nhất nhánh R1, chốt phụ lục giấy xác nhận điện tử | PHT đào tạo | PHT đào tạo | 19/03 | 19/03 | v0.3–v0.4 |
| 5 | Rà thể thức theo NĐ 30/2020/NĐ-CP và quy trình eOffice | Văn thư | Văn thư | 20/03 | 20/03 | v0.4 |
| 6 | Duyệt nội dung cuối, xuất `v1.0_TrinhKy.pdf` đẩy lên eOffice | PHT đào tạo | PHT đào tạo | 20/03 | 20/03 | v1.0 |
| 7 | Ký số eOffice, đóng số văn bản đi, lưu `03_DaKy` và phát hành liên kết | Hiệu trưởng (ký), Văn thư | Hiệu trưởng | 23/03 | 23/03 | v1.0_DaKy |

**4. Kiểm tra chữ ký số và diễn tập ca tệp bị sửa sau khi ký (ngày 23/03/2027)**

| Bài kiểm trên trình đọc PDF (bảng Chữ ký) | Tệp kiểm tra | Kết quả quan sát | Kết luận nghiệp vụ |
|---|---|---|---|
| Kiểm bản phát hành chính thức | `20270323_KH_OnTapLop12_v1.0_DaKy.pdf` | Chứng thư số mang tên Hiệu trưởng Trường THPT Lam Hồng (hư cấu), ký lúc `23/03/2027 09:30`, tài liệu nguyên vẹn | Đủ điều kiện phát hành vào `03_DaKy` |
| Diễn tập Ca kiểm thử 7 (bản sao thử nghiệm bị sửa 1 chữ ở ngày thi thử sau khi ký) | `demo_bi_sua_sau_ky.pdf` (lưu riêng trong thư mục tập huấn) | Bảng Chữ ký hiện cảnh báo đỏ: tài liệu đã bị thay đổi sau khi ký, chữ ký không còn hợp lệ | Minh họa trực quan cho tổ trưởng và giáo vụ: cần sửa phải lập v1.1 và trình ký lại v2.0 |
| Kiểm mẫu giấy xác nhận học sinh | Bản PDF mẫu ký số thử cho `HS_DEMO_01` | Có bảng Chữ ký điện tử; cấm tuyệt đối gửi ảnh chụp có chèn hình chữ ký qua tin nhắn | Áp dụng thống nhất cho bộ phận giáo vụ từ 24/03/2027 |

**5. Dòng sổ văn bản đi và chỉ số đo trước/sau**

> Hồ sơ `2027-KH-14` – Kế hoạch ôn tập lớp 12, kiểm tra trên máy tính và quy trình cấp giấy xác nhận. Chuỗi lịch sử: v0.1 (16/03) → v0.2 → v0.3 → v0.4 (gộp nhánh R1 lịch phòng máy của tổ Toán–Tin) → v1.0 trình ký eOffice (20/03) → ký số 23/03. Tệp phát hành: `20270323_KH_OnTapLop12_v1.0_DaKy.pdf` trong `03_DaKy`, liên kết chỉ xem.

| Chỉ số đo (đơn vị đo: hồ sơ kế hoạch) | Kế hoạch ôn tập năm 2026 (baseline) | Kế hoạch `2027-KH-14` |
|---|---:|---:|
| Số tệp đính kèm gửi qua tin nhắn/email | 11 | 1 (nhánh R1) |
| Số lần chồng chéo lịch phòng máy do mất bản sửa | 2 | 0 |
| Thời gian xử lý từ v0.1 đến bản ký số | 12 ngày | 7 ngày |
| Số giấy xác nhận phát hành bằng ảnh chữ ký | 4 | 0 |

## 3. Vì sao mẫu này đạt

Sản phẩm đạt trọn vẹn mức 3 (Tốt) trên cả bốn tiêu chí của rubric Playbook M03. Mẫu thể hiện chính xác biến thể Microsoft 365 (Word trực tuyến, Theo dõi thay đổi, Chú thích trên OneDrive/SharePoint) kết hợp luồng ký số eOffice của cấp THPT. Điểm mạnh nổi bật là việc tách riêng thư mục `01B_MauGiayXacNhan_HanChe` cho dữ liệu cá nhân học sinh theo Luật 91/2025 và NĐ 356/2025, đồng thời tích hợp đúng quy định phương án dự phòng kiểm tra trên máy tính và kiểm tra lại trong 07 ngày làm việc (TT 89/2026 Điều 15). Ngoài kiểm bản ký số chính thức, văn thư còn diễn tập thành công Ca kiểm thử 7 (tệp bị sửa sau khi ký) để hướng dẫn lại cho đồng nghiệp. Để nâng cao hơn nữa, trường có thể gắn quy tắc tên này làm tiêu chuẩn đầu vào bắt buộc trên cổng eOffice cho toàn bộ quy chế nội bộ.

## 4. Điều chỉnh cho trường của bạn

Trường THPT đang dùng Google Workspace thay vì Microsoft 365 giữ nguyên cấu trúc 4 thư mục và thay thao tác Theo dõi thay đổi bằng chế độ Đề xuất trên Google Tài liệu. Với trường quy mô lớn trên 35 lớp có nhiều tổ chuyên môn góp ý song song, PHT có thể chia kế hoạch theo từng mục có tên tổ phụ trách ngay trong cùng một tệp để tránh sửa đè cùng một đoạn. Nếu đơn vị tiếp nhận hồ sơ tuyển sinh yêu cầu bản giấy của giấy xác nhận học sinh, giáo vụ in bản giấy có dấu mộc truyền thống theo NĐ 30/2020/NĐ-CP và bàn giao trực tiếp, tuyệt đối không chụp ảnh tệp có hình chữ ký gửi qua mạng xã hội.
