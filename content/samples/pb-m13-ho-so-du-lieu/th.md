---
id: smp-pb-m13-ho-so-du-lieu--th
lessonId: pb-m13-ho-so-du-lieu
level: TH
title: "Bảng đối soát khối 2 và phiếu sửa sai sót học bạ số – Trường Tiểu học Minh Họa"
productType: Bảng đối soát SIS–LMS + nhật ký + phiếu sửa sai sót học bạ số
summary: Sản phẩm P4 của một trường tiểu học hư cấu 22 lớp, đối soát 10 mã học sinh khối 2 giữa SIS và hệ thống học liệu số, thêm quy tắc năm sinh theo khối, kèm nhật ký và một phiếu sửa sai sót học bạ số theo TT 70/2026.
sessionIds: [b4]
portfolioId: P4
aiLevel: 0
school: "Trường Tiểu học Minh Họa, xã Hòa Bình (hư cấu), 22 lớp, 690 học sinh, khối 2 có 4 lớp"
roles: [PHT, NV, GV]
legalRefs:
  - id: tt70-2026
    article: "Đ22 k6 quy chế nội bộ phân quyền"
  - id: tt70-2026
    article: "Đ22 k8 sửa sai sót trong 10 ngày làm việc"
  - id: tt70-2026
    article: "Đ22 k9 chịu trách nhiệm trước pháp luật"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
reviewChecklist:
  - Có quy tắc năm sinh theo khối ghi rõ là ngưỡng nội bộ của trường.
  - Mã có khoảng trắng thừa được TRIM, có dòng nhật ký trước/sau và xem trước khi áp dụng.
  - Tỷ lệ khớp ghi cả trước và sau TRIM, đều có mẫu số 10.
  - Phiếu sửa sai sót học bạ số ghi người được phân quyền, người duyệt và thời hạn 10 ngày làm việc.
  - Ngày sinh đảo ngày–tháng không được tự sửa theo nguồn nào khi chưa xem hồ sơ gốc.
commonMistakes:
  - Thấy 11/02 và 02/11 liền đoán bên LMS gõ nhầm rồi sửa luôn trong học bạ số.
  - Coi mã có khoảng trắng thừa là hai học sinh khác nhau và tạo thêm tài khoản LMS.
  - Đưa ngày đếm bằng WORKDAY vào phiếu như mốc pháp lý mà không mở văn bản gốc.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, làm bằng bảng tính theo các bước của bài, không dùng AI.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Minh Họa (hư cấu) có 22 lớp, 690 học sinh. Khối 2 có bốn lớp 2A, 2B, 2C, 2D. Giáo viên chủ nhiệm dạy nhiều môn và giao bài đọc trên hệ thống học liệu số (đóng vai LMS), lấy danh sách từ file Excel đầu năm chứ không lấy từ SIS. Đầu tháng 12, GVCN 2C báo có em không đăng nhập được, còn một em mới chuyển đến chưa có tài khoản. Phó hiệu trưởng phụ trách dữ liệu (PHT A) giao nhân viên hồ sơ đối soát khối 2 trong tuần, và lập phiếu sửa sai sót nếu lỗi đã vào học bạ số. Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**BẢNG ĐỐI SOÁT SIS – LMS KHỐI 2**
Trường Tiểu học Minh Họa (hư cấu) · Ngày tham chiếu: thứ Tư 16/12/2026 · Người lập: NV_HOSO_DEMO · Người duyệt: PHT A

**Quy tắc bổ sung cho tiểu học:** Đ1b – năm sinh học sinh khối 2 năm học 2026–2027 là 2019 (ngưỡng nội bộ trường thống nhất; trường hợp học sớm, học muộn có hồ sơ thì ghi ngoại lệ). Danh mục lớp: 2A, 2B, 2C, 2D. Ngưỡng SỐNG2: 90 ngày.

**Bảng 1. Kết quả theo mã**

| Mã | SIS | LMS | Kết luận | Quy tắc |
|---|---|---|---|---|
| HS_DEMO_61 | 2A · 14/05/2019 | 2A · 14/05/2019 | KHỚP | – |
| HS_DEMO_62 | 2A · 11/02/2019 | 2A · 02/11/2019 | LỆCH NGÀY SINH (có thể đảo ngày–tháng) | Đ2 |
| HS_DEMO_63 | 2B · 30/08/2019 | 2B · 30/08/2019 | KHỚP | – |
| HS_DEMO_64 | 2B · 19/06/2019 | 2B · 19/06/2091 | NĂM SINH NGOÀI KHOẢNG Ở LMS | Đ1b |
| HS_DEMO_65 | 2B | " HS_DEMO_65" (khoảng trắng đầu) | Trước TRIM: hai mã lạ; sau TRIM: KHỚP | S1 |
| HS_DEMO_66 | 2C · 07/01/2019 | 2C · 07/01/2019 | KHỚP | – |
| HS_DEMO_67 | 2C | 2E | LỚP LMS NGOÀI DANH MỤC | Đ2, S3 |
| HS_DEMO_68 | 2D · 25/09/2019 | 2D · 25/09/2019 | KHỚP | – |
| HS_DEMO_69 | 2D · Chuyển đến 02/12/2026 | Không có | CHƯA CÓ Ở LMS | SỐNG1 |
| HS_DEMO_70 | 2D · ngày sinh trống | 2D · 12/12/2019 | THIẾU NGÀY SINH Ở SIS | ĐỦ1 |

**Bảng 2. Tổng hợp (mẫu số 10 mã)**

| Chỉ số | Trước TRIM | Sau TRIM |
|---|---|---|
| Số mã duy nhất trên danh sách gộp | 11 (có " HS_DEMO_65") | 10 |
| Mã khớp | 4/10 (40%) | 5/10 (50%) |
| Mã cần xác minh | 6 | 5 |
| Dòng bị xóa | 0 | 0 |

**Bảng 3. Nhật ký chỉnh sửa**

| Thời gian | Người xử lý | Mã | Hệ thống – cột | Trước | Sau | Căn cứ | Người duyệt | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| 16/12 08:30 | NV_HOSO_DEMO | HS_DEMO_65 | LMS – mã | " HS_DEMO_65" | "HS_DEMO_65" | S1, đã xem trước cột TRIM | PHT A | Đã sửa |
| 16/12 08:45 | NV_HOSO_DEMO | HS_DEMO_62 | SIS, LMS – ngày sinh | 11/02/2019 và 02/11/2019 | chờ xác minh | Hồ sơ nhập học lớp 1 | PHT A | Chờ |
| 16/12 08:50 | NV_HOSO_DEMO | HS_DEMO_64 | LMS – ngày sinh | 19/06/2091 | chờ xác minh | Đối chiếu SIS và hồ sơ gốc | PHT A | Chờ |
| 16/12 08:55 | NV_HOSO_DEMO | HS_DEMO_67 | LMS – lớp | 2E | chờ xác minh | Hỏi GVCN 2C | PHT A | Chờ |
| 16/12 09:00 | NV_HOSO_DEMO | HS_DEMO_69 | LMS – tài khoản | không có | chờ tạo | Quyết định tiếp nhận học sinh chuyển đến | PHT A | Chờ |
| 16/12 09:05 | NV_HOSO_DEMO | HS_DEMO_70 | SIS – ngày sinh | trống | chờ xác minh | Hồ sơ chuyển đến | PHT A | Chờ |

**Kết quả xác minh ngày 17/12:** hồ sơ nhập học gốc của HS_DEMO_62 ghi ngày sinh 02/11/2019. Như vậy SIS và học bạ số lớp 1 (năm học trước) đang ghi sai; LMS ghi đúng. Lỗi đã vào học bạ số, nên lập phiếu dưới đây.

**PHIẾU ĐỀ NGHỊ SỬA SAI SÓT HỌC BẠ SỐ (mẫu nội bộ, dữ liệu giả lập)**

| Mục | Nội dung |
|---|---|
| Mã học sinh | HS_DEMO_62, lớp 2A (học bạ số lớp 1, năm học 2025–2026) |
| Trường thông tin sai | Ngày sinh |
| Giá trị đang ghi | 11/02/2019 |
| Giá trị đề nghị sửa | 02/11/2019 |
| Căn cứ | Hồ sơ nhập học gốc (bản lưu văn phòng), đối chiếu ngày 17/12/2026 |
| Người phát hiện | NV_HOSO_DEMO, ngày 16/12/2026 |
| Người được phân quyền sửa | Theo quy chế nội bộ phân quyền của trường (TT 70/2026, Điều 22 khoản 6): người quản trị học bạ số do HT phân công |
| Người duyệt | HT |
| Thời hạn | Sửa trong thời hạn 10 ngày làm việc (Điều 22 khoản 8). Theo dõi nội bộ: `=WORKDAY(DATE(2026;12;16);10)` cho 30/12/2026, giả định không có ngày nghỉ lễ xen giữa; mốc tính chính thức mở văn bản gốc để xác định |
| Trách nhiệm | Điều 22 khoản 9 quy định trách nhiệm trước pháp luật; xem bản chính thức để biết chủ thể |
| Sửa kèm | SIS (cùng ngày), báo GVCN 2A; LMS không phải sửa |

**Việc tiếp theo (hạn và người làm):** GVCN 2C xác nhận lớp của HS_DEMO_67 trước 18/12. Quản trị LMS tạo tài khoản cho HS_DEMO_69 sau khi PHT A duyệt, trước 18/12. NV_HOSO_DEMO bổ sung ngày sinh HS_DEMO_70 từ hồ sơ chuyển đến trước 21/12. Từ học kỳ II, LMS lấy danh sách lớp từ SIS, không nhập file riêng: hồ sơ điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4) thì SIS phải là nguồn duy nhất được nhập tay. Trích dẫn chưa qua người duyệt pháp lý.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 2 trở lên ở cả bốn tiêu chí rubric. Mỗi lỗi có mã quy tắc đúng, chỉ khoảng trắng thừa được tự sửa, có xem trước và dòng nhật ký. Mẫu cho thấy rõ tác dụng của TRIM: trước khi làm sạch, một học sinh bị tách thành hai mã; sau khi làm sạch, tỷ lệ khớp tăng từ 4/10 lên 5/10. Ngày sinh đảo ngày–tháng không được đoán, chỉ sửa sau khi có hồ sơ gốc. Phiếu sửa sai sót bám đúng ba khoản của Điều 22 TT 70/2026 mà không tự thêm mốc tính. Quy tắc năm sinh theo khối được ghi là ngưỡng nội bộ. Để vượt yêu cầu, trường cần đưa điều khoản "ai sửa, ai duyệt, ai chịu trách nhiệm" vào quy chế nội bộ đã ban hành, và có dòng hoàn tác mẫu trong nhật ký.

## 4. Điều chỉnh cho trường của bạn

Trường có nhiều điểm trường thì thêm cột điểm trường, vì danh sách lớp ở điểm lẻ thường được nhập tay riêng. Khối 1 đầu năm chưa có học bạ số năm trước, nên chỉ đối soát SIS với danh sách tuyển sinh. Đổi năm sinh của quy tắc Đ1b theo từng khối và từng năm học. Excel bản cũ không có FILTER, UNIQUE: xếp hai bảng theo mã, so từng cột bằng IF. Nếu GVCN chưa quen bảng tính, in danh sách lớp mình để GVCN đánh dấu ✓/≠ và ký xác nhận. Không gửi ảnh giấy khai sinh qua nhóm chat để xác minh.
