---
id: smp-pb-m12-tai-san-thiet-bi--thcs
lessonId: pb-m12-tai-san-thiet-bi
level: THCS
title: "Hồ sơ quản lý thiết bị phòng thí nghiệm KHTN, tách vật tư tiêu hao và SOP 9 bước – Trường THCS Minh Họa"
productType: "Danh mục thiết bị + Bảng vật tư KHTN riêng + Trang TongHop + Phiếu rà soát + SOP"
summary: "Sản phẩm P7 hoàn chỉnh của một trường THCS hư cấu cho 10 thiết bị trọng điểm kỳ 4 tuần (196/760 = 25,8%), tách riêng vật tư tiêu hao phòng thí nghiệm KHTN, đối chiếu Lab L12 và dùng AI viết nháp báo cáo ẩn danh."
sessionIds: [b7]
portfolioId: P7
aiLevel: 2
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 24 lớp, 960 học sinh, 52 giáo viên"
roles: [HT, PHT, TTCM, NV]
legalRefs:
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: qd4725-2022
reviewChecklist:
  - "Tỷ lệ toàn trường đạt đúng 196/760 = 25,8% trên 8/10 thiết bị tính được, tách riêng TB_DEMO_08 chưa có dữ liệu và TB_DEMO_09 hỏng cả kỳ."
  - "Vật tư tiêu hao và hóa chất phòng thí nghiệm KHTN được tách thành bảng riêng theo dõi tồn kho, hạn dùng, không tính tỷ lệ khai thác."
  - "Mỗi thiết bị dưới ngưỡng 20% đều có phiếu rà soát 5 câu hỏi tìm nguyên nhân hệ thống, không quy lỗi cá nhân."
  - "Đoạn báo cáo nháp từ prompt p-m12 dùng bảng mã không tên giáo viên, ghi rõ đầu ra minh họa và có dấu vết người duyệt sửa."
  - "Mọi đề xuất sửa chữa, điều chuyển đều trình Hiệu trưởng xem xét theo quy định hiện hành về tài sản công."
commonMistakes:
  - "Gộp hóa chất và ống nghiệm tiêu hao vào chung bảng tính tỷ lệ khai thác theo tiết với kính hiển vi và máy chiếu."
  - "Dùng hàm AVERAGE trên cột tỷ lệ ra 25,25% thay vì tổng tử chia tổng mẫu 196/760 = 25,8%."
  - "Gán 0% cho bộ tai nghe phòng ngoại ngữ TB_DEMO_08 khi tổ E chỉ đang thiếu nhật ký sử dụng."
authorship: "Mẫu minh họa do nhóm biên soạn lập từ bộ dữ liệu giả lập của bài M12; bảng tính và phép kiểm thử làm không AI, phần tóm tắt báo cáo dùng trợ lý soạn thảo (Mức 2) theo prompt p-m12 rồi PHT kiểm sửa."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu) tại xã Hòa Bình có 24 lớp, 960 học sinh và 52 giáo viên sinh hoạt tại 5 tổ chuyên môn (tổ A đến tổ E). Trường có 02 phòng thí nghiệm Khoa học tự nhiên (KHTN), phòng ngoại ngữ, màn hình tương tác, máy chiếu và máy in 3D. Cuối học kỳ I, Hiệu trưởng yêu cầu báo cáo thực trạng khai thác thiết bị làm căn cứ cho phần dự toán cơ sở vật chất của đề án P7 trước khi đề xuất mua sắm mới cho năm học tới.

Phó hiệu trưởng phụ trách cơ sở vật chất (PHT A), Nhân viên thiết bị (NV B) và 5 tổ trưởng thực hiện rà soát kỳ 4 tuần từ 16/11 đến 11/12/2026 (định mức 100 tiết/thiết bị, ngày tham chiếu 16/12/2026) trên bộ dữ liệu giả lập `ds-thiet-bi-truong-minh-hoa`. Đặc thù cấp THCS là phòng thí nghiệm KHTN có nhiều thiết bị dễ nằm kho cùng với hóa chất, vật tư tiêu hao cần tách riêng quy trình quản lý an toàn và hạn dùng.

## 2. Sản phẩm mẫu

**HỒ SƠ P7 – HIỆU QUẢ KHAI THÁC THIẾT BỊ, VẬT TƯ KHTN VÀ SOP 9 BƯỚC**
Trường THCS Minh Họa (hư cấu) · Kỳ đo: 16/11–11/12/2026 (100 tiết/kỳ) · Ngày tham chiếu: 16/12/2026 · Lập: PHT A & NV B · Trình duyệt: Hiệu trưởng (HT D)

**Phần A. Danh mục 10 thiết bị trọng điểm và kết quả công thức (trang `DanhMuc`)**

| Mã TB | Tên thiết bị | Tổ | Tình trạng | Tiết hỏng | Khả dụng | Đã dùng | Tỷ lệ khai thác | Cảnh báo bảo trì | Rà soát |
|---|---|---|---|---:|---:|---:|---|---|---|
| TB_DEMO_01 | Máy chiếu phòng 201 | A | Tốt | 0 | 100 | 62 | 62,0% (62/100) | Còn hạn (10/01/2027) | |
| TB_DEMO_02 | Màn hình tương tác phòng 202 | A | Tốt | 0 | 100 | 8 | 8,0% (8/100) | Còn hạn (05/02/2027) | RÀ SOÁT |
| TB_DEMO_03 | Bộ thí nghiệm mạch điện | C | Tốt | 0 | 100 | 14 | 14,0% (14/100) | Còn hạn (20/03/2027) | RÀ SOÁT |
| TB_DEMO_04 | Kính hiển vi phòng KHTN | C | Chờ sửa | 40 | 60 | 9 | 15,0% (9/60) | QUÁ HẠN 16 ngày | RÀ SOÁT |
| TB_DEMO_05 | Máy tính xách tay dạy học | B | Tốt | 0 | 100 | 35 | 35,0% (35/100) | Còn hạn (01/03/2027) | |
| TB_DEMO_06 | Bộ loa, micro phòng đa năng | B | Tốt | 0 | 100 | 21 | 21,0% (21/100) | Còn hạn (15/02/2027) | |
| TB_DEMO_07 | Máy chiếu vật thể | D | Tốt | 0 | 100 | 0 | 0,0% (0/100) | Còn hạn (12/04/2027) | RÀ SOÁT |
| TB_DEMO_08 | Bộ tai nghe phòng ngoại ngữ | E | Tốt | 0 | 100 | (trống) | CHƯA CÓ DỮ LIỆU | Còn hạn (02/05/2027) | |
| TB_DEMO_09 | Máy in 3D phòng STEM | A | Hỏng | 100 | 0 | 0 | HỎNG CẢ KỲ | QUÁ HẠN 62 ngày | |
| TB_DEMO_10 | Máy chiếu phòng 105 | D | Tốt | 0 | 100 | 47 | 47,0% (47/100) | THIẾU LỊCH | |

**Phần B. Tổng hợp theo tổ chuyên môn và toàn trường (trang `TongHop`)**

| Tổ | TB tính được | Tiết đã dùng | Tiết khả dụng | Tỷ lệ khai thác | Trạng thái nổi bật |
|---|---:|---:|---:|---:|---|
| Tổ A | 2 | 70 | 200 | 35,0% (70/200) | TB_DEMO_02 dưới ngưỡng (8%); TB_DEMO_09 hỏng cả kỳ, quá hạn 62 ngày |
| Tổ B | 2 | 56 | 200 | 28,0% (56/200) | Khai thác ổn định trên ngưỡng 20% |
| Tổ C (KHTN) | 2 | 23 | 160 | 14,4% (23/160) | Cả TB_DEMO_03 và TB_DEMO_04 đều dưới ngưỡng; TB_DEMO_04 quá hạn 16 ngày |
| Tổ D | 2 | 47 | 200 | 23,5% (47/200) | TB_DEMO_07 ghi nhận 0 tiết thật; TB_DEMO_10 thiếu lịch bảo trì |
| Tổ E | 0 | 0 | 0 | CHƯA CÓ DỮ LIỆU | TB_DEMO_08 chưa mở nhật ký mượn |
| **Toàn trường** | **8/10 TB** | **196** | **760** | **25,8% (196/760)** | **4 TB rà soát; khác trung bình cộng 25,25% do TB_DEMO_04 chỉ có 60 tiết khả dụng** |

**Phần C. Bảng tách riêng vật tư tiêu hao và hóa chất phòng thí nghiệm KHTN (không tính tỷ lệ khai thác)**

| Mã vật tư | Tên vật tư / hóa chất | Đơn vị | Tồn đầu kỳ | Đã xuất | Tồn cuối kỳ | Hạn dùng | Lưu ý an toàn phòng TN |
|---|---|---|---:|---:|---:|---|---|
| VT_KHTN_01 | Giấy quỳ tím đo pH | Hộp | 12 | 4 | 8 | 30/06/2027 | Bảo quản khô ráo, kín nắp |
| VT_KHTN_02 | Dung dịch HCl loãng 0,1M | Chai 500ml | 6 | 2 | 4 | 15/03/2027 | Tủ khóa riêng, có nhãn cảnh báo |
| VT_KHTN_03 | Ống nghiệm thủy tinh chịu nhiệt | Chiếc | 60 | 8 (vỡ/thay) | 52 | Không áp dụng | Ghi biên bản thay thế khi nứt vỡ |

*Ghi chú:* Trước khi đề xuất mua sắm bổ sung, tổ KHTN đối chiếu danh mục thiết bị dạy học tối thiểu cấp THCS theo quy định hiện hành (cần kiểm tra văn bản gốc).

**Phần D. Phiếu rà soát nguyên nhân, Lab L12, SOP 9 bước và bản nháp AI**

- **Phiếu rà soát TB_DEMO_02 (Màn hình tương tác phòng 202 – 8%):** (1) Tổ A mới có 3/10 giáo viên thạo thao tác viết bảng tương tác; (2) Phòng 202 đang xếp lớp cố định nên lớp khác khó đổi phòng; (3) Thiếu kho bài giảng tương tác dùng chung; (4) Thiết bị hoạt động tốt; (5) *Đề xuất trình HT D xem xét:* Tổ chức 1 buổi tập huấn nội bộ 45 phút tại tổ A (hạn 24/12/2026) và điều chỉnh thời khóa biểu xoay vòng phòng 202 từ học kỳ II.
- **Phiếu rà soát TB_DEMO_04 (Kính hiển vi – 15%, 9/60 tiết):** Hỏng tụ sáng 40 tiết và quá hạn bảo trì 16 ngày; tổ KHTN cần dùng cho bài thực hành tế bào nhưng thiếu đèn thay thế. *Đề xuất trình HT D xem xét:* Ưu tiên sửa chữa trong gói bảo trì đầu học kỳ II theo quy định tài sản công.
- **Đối chiếu Lab L12:** Nạp Mẫu A (350/500 triệu cho thiết bị) làm bật cảnh báo R3, R4, giải thích trực tiếp lý do `TB_DEMO_02` chỉ dùng 8% vì thiếu học liệu và tập huấn. Chuyển sang Mẫu B cân đối giúp ưu tiên sửa `TB_DEMO_04`, `TB_DEMO_09` và bồi dưỡng tổ A, C thay vì mua thêm màn hình mới.
- **SOP 9 bước:** Duy trì đủ 9 bước từ kiểm kê, lập lịch bảo trì (NV B), phiếu Google Biểu mẫu chống trùng lịch `COUNTIFS` (NV B xác nhận `Đã dùng`), báo hỏng ngay khi phát hiện, PHT A chốt trang `TongHop` cuối tháng, tổ trưởng họp rà soát trong 1 tuần, PHT A tổng hợp đề xuất và HT D duyệt lưu hồ sơ điện tử phân quyền (Điều 21 khoản 4 TT 15/2026; Điều 3 Luật 91/2025).

**Bản nháp báo cáo tóm tắt từ prompt `p-m12` bằng bảng mã không tên người, đã chỉnh sửa** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Kỳ 16/11–11/12/2026: 8/10 thiết bị có số liệu tính được, tỷ lệ khai thác toàn trường đạt 196/760 tiết khả dụng (25,8%). Tổ A đạt 35,0%, tổ B 28,0%, tổ C 14,4% (23/160), tổ D 23,5%; tổ E chưa có dữ liệu nhật ký (TB_DEMO_08). Bốn thiết bị dưới ngưỡng 20% cần rà soát là TB_DEMO_02 (8%), TB_DEMO_03 (14%), TB_DEMO_04 (15% trên 60 tiết khả dụng) và TB_DEMO_07 (0%). Máy in 3D TB_DEMO_09 hỏng cả kỳ và quá hạn bảo trì 62 ngày; TB_DEMO_10 chưa có lịch bảo trì. Đề xuất trình Hiệu trưởng xem xét theo quy định hiện hành: các tổ A, C, D hoàn tất rà soát nguyên nhân trong 1 tuần; sửa chữa TB_DEMO_04 và TB_DEMO_09; lập lịch bảo trì TB_DEMO_10 và tổ E mở sổ nhật ký từ tuần sau."
*Phần PHT A đã chỉnh sửa:* bổ sung tách bạch bảng vật tư tiêu hao phòng KHTN (không gộp vào tỷ lệ tiết) và bỏ câu AI tự thêm "thanh lý ngay máy in 3D hỏng cả kỳ" vì việc sửa chữa hay thanh lý phải qua kiểm định và quyết định của Hiệu trưởng theo quy định tài sản công (Điều 17 khoản 5 TT 15/2026).

## 3. Vì sao mẫu này đạt

Mẫu đạt mức tốt toàn diện theo rubric bốn tiêu chí bài M12. Thứ nhất, toàn bộ 10 thiết bị khớp chính xác số liệu kiểm thử của bài (`196/760 = 25,8%`, tổ C `23/160 = 14,4%`, 4 dòng rà soát, 2 dòng quá hạn, 1 dòng thiếu lịch) và xử lý đúng đặc thù THCS khi tách riêng vật tư tiêu hao, hóa chất phòng KHTN. Thứ hai, giải thích rõ sự khác biệt giữa tổng tử chia tổng mẫu (25,8%) với trung bình cộng (25,25%), không nhầm 0 tiết thật (`TB_DEMO_07`) với chưa có dữ liệu (`TB_DEMO_08`). Thứ ba, phiếu rà soát gắn liền với bài học từ Lab L12 để giải quyết nguyên nhân gốc về phòng học, tập huấn và bảo trì. Thứ tư, bản nháp AI chỉ dùng bảng mã ẩn danh, ghi rõ đầu ra minh họa và đã được PHT cắt bỏ đề xuất thanh lý vượt thẩm quyền. Để vượt yêu cầu hơn nữa, trường nên thiết lập bảng chỉ số baseline số lần trùng lịch phòng KHTN và thời gian sửa thiết bị trung bình trong 3 tháng tới.

## 4. Điều chỉnh cho trường của bạn

Nếu trường THCS có 2 hoặc 3 phòng thí nghiệm KHTN riêng cho Vật lí, Hóa học, Sinh học, thêm cột `Phòng bộ môn` vào bảng danh mục và bảng vật tư để giao nhân viên thí nghiệm phụ trách từng khu vực rõ ràng. Khi trường thiếu nhân viên thiết bị biên chế, phân công giáo viên kiêm nhiệm thiết bị ở mỗi tổ xác nhận cột `Đã dùng` cuối mỗi buổi chiều và PHT kiểm tra xác suất 5 dòng mỗi tháng. Trước khi lập đề án mua sắm theo QĐ 4725/QĐ-BGDĐT, luôn đối chiếu phụ lục gốc của văn bản và danh mục thiết bị dạy học tối thiểu hiện hành.
