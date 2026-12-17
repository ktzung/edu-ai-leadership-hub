---
id: smp-pb-m13-ho-so-du-lieu--thcs
lessonId: pb-m13-ho-so-du-lieu
level: THCS
title: "Đối soát khối 7 và kịch bản chuyển đi – chuyển đến – Trường THCS Hoa Sen"
productType: Bảng đối soát SIS–LMS–điểm danh + nhật ký + bảng phân việc chuyển trường
summary: Sản phẩm P4 của một trường THCS hư cấu 28 lớp, đối soát 12 mã học sinh khối 7 giữa SIS, LMS và bảng điểm danh, tập trung vào học sinh chuyển đi, chuyển đến và số liệu chuyên cần ngoài phạm vi, có nhật ký và bảng phân việc.
sessionIds: [b4]
portfolioId: P4
aiLevel: 2
school: "Trường THCS Hoa Sen, xã Tân Lập (hư cấu), 28 lớp, 1.120 học sinh, khối 7 có 4 lớp"
roles: [PHT, NV, GV]
legalRefs:
  - id: tt70-2026
    article: "Đ22 k6 quy chế nội bộ phân quyền"
  - id: tt70-2026
    article: "Đ22 k8 sửa sai sót trong 10 ngày làm việc"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: luat102-2016
    article: "Đ1 trẻ em dưới 16 tuổi"
reviewChecklist:
  - Học sinh đã chuyển đi có việc khóa tài khoản LMS và rời nhóm lớp, có người làm và hạn.
  - Học sinh chuyển đến được tạo tài khoản LMS sau khi PHT duyệt, có ngày cụ thể.
  - Chuyên cần ngoài phạm vi 0–100 được đưa đi xác minh, không tự làm tròn về 100.
  - Đoạn nháp do AI gợi ý ghi rõ nguồn gốc và nêu những câu người lập đã xóa.
  - Tỷ lệ khớp có mẫu số 12 và ngày tham chiếu.
commonMistakes:
  - Đổi trạng thái chuyển đi trên SIS nhưng quên khóa LMS, em vẫn xem tài liệu và nhóm lớp cũ.
  - Để AI chọn giá trị đúng cho mã trùng rồi chép thẳng vào SIS.
  - Gõ đè chuyên cần 112% thành 100% cho đẹp báo cáo.
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Mức 2: trợ lý soạn thảo viết nháp lời văn danh sách xác minh từ bảng mã giả; người lập xóa hai đề xuất sửa dữ liệu và viết lại."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Hoa Sen (hư cấu) có 28 lớp, 1.120 học sinh, khối 7 có bốn lớp 7A–7D. Học kỳ I có nhiều học sinh chuyển đi, chuyển đến. Tổ trưởng tổ Văn phát hiện một em đã chuyển trường từ 20/11 vẫn nộp bài trên LMS và vẫn ở nhóm lớp; một em mới chuyển đến 7C hai tuần không nhận được bài. Bảng điểm danh bằng biểu mẫu cho một em chuyên cần 112%. Phó hiệu trưởng (PHT C) giao nhân viên hồ sơ đối soát ba nguồn của khối 7 và đề xuất phân việc cho từng tình huống chuyển trường, hạn 18/12. Học sinh THCS dưới 16 tuổi là trẻ em theo Luật Trẻ em (Điều 1). Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**BẢNG ĐỐI SOÁT KHỐI 7 – SIS, LMS, ĐIỂM DANH**
Trường THCS Hoa Sen (hư cấu) · Ngày tham chiếu: 16/12/2026 · Người lập: NV_HOSO_DEMO · Người duyệt: PHT C
Nguồn: SIS (13 dòng, 12 mã), LMS (12 dòng, 12 mã), bảng điểm danh tháng 11 (11 dòng). Danh mục lớp: 7A, 7B, 7C, 7D. Ngưỡng SỐNG2: 90 ngày. Chuyên cần hợp lệ: 0–100 (Đ3).

**Bảng 1. Kết quả**

| Mã | SIS | LMS | Điểm danh T11 | Kết luận | Quy tắc |
|---|---|---|---|---|---|
| HS_DEMO_71 | 7A · Đang học | 7A · Đang học | 96 | KHỚP | – |
| HS_DEMO_72 | 7A · Chuyển đi 20/11 | 7A · Đang học · cập nhật cuối 12/09 (95 ngày) | 40 | LỆCH TRẠNG THÁI; quá 90 ngày | SỐNG1, SỐNG2 |
| HS_DEMO_73 | 7B · Đang học | 7B · Đang học | 100 | KHỚP | – |
| HS_DEMO_74 | 7B · Đang học | 7B · Đang học | 92 | KHỚP | – |
| HS_DEMO_75 | 7C · Chuyển đến 01/12 | Không có | Chưa có | CHƯA CÓ Ở LMS | SỐNG1 |
| HS_DEMO_76 | 2 dòng: 7A và 7D | 7D | 98 | TRÙNG MÃ SIS – không ghép | S2 |
| HS_DEMO_77 | 7C · Đang học | 7C · Đang học | 88 | KHỚP | – |
| HS_DEMO_78 | 7C · Đang học | 7C · Đang học | 112 | CHUYÊN CẦN NGOÀI PHẠM VI | Đ3 |
| HS_DEMO_79 | 7D · Đang học | 7D · Đang học | 95 | KHỚP | – |
| HS_DEMO_80 | Không có | 7B · Đang học | Không có | CHỈ CÓ Ở LMS | Đ2 |
| HS_DEMO_81 | 7D · Đang học | 7D · Đang học | 100 | KHỚP | – |
| HS_DEMO_82 | lớp trống | 7A · Đang học | 90 | THIẾU LỚP SIS | ĐỦ1 |

Tổng hợp: khớp 6/12 (50%); 6 mã cần xác minh; không dòng nào bị xóa; chuyên cần không bị sửa.

**Bảng 2. Phân việc cho tình huống chuyển trường**

| Tình huống | Việc | Người làm (R) | Duyệt (A) | Hạn |
|---|---|---|---|---|
| HS_DEMO_72 đã chuyển đi | Xác nhận ngày chuyển với hồ sơ đi | NV_HOSO_DEMO | PHT C | 17/12 |
| | Khóa tài khoản LMS, gỡ khỏi thư mục lớp | Quản trị LMS | PHT C | Trong ngày sau xác nhận |
| | Mời rời nhóm liên lạc lớp | GVCN 7A | PHT C | Trong ngày sau xác nhận |
| | Học bạ số: xử lý theo quy chế nội bộ phân quyền | Người được phân quyền | HT | Theo quy chế (TT 70/2026, Điều 22 khoản 6) |
| HS_DEMO_75 mới chuyển đến | Tạo tài khoản LMS từ dữ liệu SIS | Quản trị LMS | PHT C | 17/12 |
| | Thêm vào bảng điểm danh 7C | GVCN 7C | PHT C | 17/12 |
| | Giao lại bài tuần 1–2 đã lỡ | GV bộ môn 7C | Tổ trưởng | 23/12 |

**Bảng 3. Nhật ký (4 dòng đầu)**

| Thời gian | Người xử lý | Mã | Cột | Trước | Sau | Căn cứ | Người duyệt | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| 16/12 14:00 | NV_HOSO_DEMO | HS_DEMO_76 | SIS – lớp | 7A / 7D | chờ xác minh | Chưa có | PHT C | Chờ |
| 16/12 14:05 | NV_HOSO_DEMO | HS_DEMO_78 | Điểm danh – chuyên cần | 112 | chờ xác minh | Sổ đầu bài 7C | PHT C | Chờ |
| 16/12 14:10 | NV_HOSO_DEMO | HS_DEMO_80 | LMS – tài khoản | Đang học | chờ xác minh | Danh sách lớp 7B | PHT C | Chờ |
| 17/12 08:15 | NV_HOSO_DEMO | HS_DEMO_72 | LMS – trạng thái | Đang học | Đã khóa | Hồ sơ chuyển đi | PHT C | Đã sửa |

**Đoạn nháp danh sách xác minh do trợ lý soạn thảo gợi ý, đã sửa** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "Khối 7 có 6/12 mã cần xác minh. Ưu tiên trong ngày 17/12: khóa LMS của HS_DEMO_72 và tạo tài khoản cho HS_DEMO_75, vì hai lỗi này ảnh hưởng trực tiếp đến việc học và quyền riêng tư. HS_DEMO_76 trùng mã giữa 7A và 7D, cần GVCN hai lớp cùng xác nhận trước khi sửa." Người lập đã xóa hai câu bản nháp tự thêm: "HS_DEMO_76 nên giữ dòng 7D vì khớp LMS" (là đoán) và "chuyên cần 112% có thể làm tròn về 100%" (là sửa số liệu không căn cứ). Chỉ bảng mã giả được dán vào công cụ, không có họ tên.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 2 ở tiêu chí áp dụng quy tắc và đối soát: 12 mã đều có mã quy tắc, phát hiện cả lỗi chỉ có ở một bên và số liệu ngoài phạm vi ở nguồn thứ ba. Tiêu chí nhật ký đạt vì mọi dòng có trước/sau, căn cứ, người duyệt; dòng "Đã sửa" chỉ xuất hiện sau khi có hồ sơ. Tiêu chí thẩm quyền đạt vì việc học bạ số đi theo quy chế phân quyền, không ai tự sửa. Điểm riêng của THCS là bảng phân việc chuyển đi – chuyển đến có người, hạn, người duyệt, giải quyết đúng rủi ro mà bài nêu: học sinh đã chuyển vẫn xem được tài liệu lớp. Phần AI ghi rõ nguồn gốc và dấu vết sửa. Để vượt yêu cầu, cần thêm cột số ngày từ khi chuyển đến khi khóa tài khoản để đo lần sau.

## 4. Điều chỉnh cho trường của bạn

Nếu trường không dùng biểu mẫu điểm danh, bỏ cột thứ ba và giữ hai nguồn SIS, LMS. Trường có nhiều học sinh chuyển giữa kỳ nên chạy đối soát hai tuần một lần thay vì hằng tháng. Khi LMS không có chức năng khóa, đổi mật khẩu tài khoản và gỡ em khỏi lớp học trực tuyến. Trường nhỏ không có quản trị LMS riêng thì GVCN làm và PHT kiểm. Thay bảng phân việc bằng tên chức danh của trường bạn. Không đưa danh sách có họ tên vào công cụ AI; chỉ dùng mã giả như mẫu.
