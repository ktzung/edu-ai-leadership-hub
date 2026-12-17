---
id: smp-pb-m13-ho-so-du-lieu--mn
lessonId: pb-m13-ho-so-du-lieu
level: MN
title: "Biên bản đối soát danh sách trẻ và suất ăn bán trú khối Chồi – Trường Mầm non Hoa Sen"
productType: Bảng đối soát hai nguồn + danh sách xác minh + nhật ký chỉnh sửa + SOP tháng
summary: Sản phẩm P4 của một trường mầm non hư cấu 9 nhóm lớp, đối soát 11 mã trẻ khối Chồi giữa phần mềm quản lý trẻ và phần mềm bán trú theo bộ quy tắc Đúng–Đủ–Sạch–Sống, có nhật ký và lịch chốt suất ăn.
sessionIds: [b4]
portfolioId: P4
aiLevel: 0
school: "Trường Mầm non Hoa Sen, xã Hòa Bình (hư cấu), 9 nhóm lớp, 265 trẻ, 1 bếp ăn bán trú"
roles: [HT, PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: luat91-2025
    article: "Đ24 dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
reviewChecklist:
  - Bảng đối soát ghi tỷ lệ khớp kèm mẫu số (5/11) và ngày tham chiếu.
  - Không dòng nào bị xóa hay ghép; dòng trùng mã vẫn còn đủ trong bản gốc.
  - Cột dị ứng chỉ ghi có/không; chi tiết sức khỏe nằm ở sổ y tế có phân quyền riêng.
  - Mỗi mã lệch có một dòng nhật ký với người xử lý, căn cứ và người duyệt.
  - Ca lệch thông tin dị ứng có người xử lý trong ngày và hướng dẫn tạm thời cho bếp.
commonMistakes:
  - Xóa dòng trùng mã trên phần mềm bán trú cho gọn rồi mất suất ăn của một trẻ khác.
  - Chép chi tiết bệnh, dị ứng của trẻ vào bảng đối soát dùng chung với kế toán và bếp.
  - Áp quy định học bạ số của trường phổ thông cho hồ sơ trẻ mầm non.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, làm hoàn toàn bằng bảng tính, không dùng AI vì bảng có dữ liệu sức khỏe của trẻ.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Hoa Sen (hư cấu) có 9 nhóm lớp, 265 trẻ, bếp ăn bán trú nấu cho toàn trường. Văn phòng nhập hồ sơ trẻ vào phần mềm quản lý trẻ (đóng vai SIS). Kế toán và bếp dùng phần mềm bán trú để chốt suất ăn và tính tiền ăn. Khi chốt tháng 11, kế toán thấy khối Chồi có số suất ăn cao hơn số trẻ đi học. Phó hiệu trưởng phụ trách bán trú (PHT B) được giao đối soát khối Chồi trước ngày chốt suất ăn tháng 12, cùng nhân viên văn phòng (NV_HOSO_DEMO) và nhân viên y tế (NV_YTE_DEMO). Dữ liệu dưới đây là giả lập, không có họ tên trẻ hay cha mẹ.

## 2. Sản phẩm mẫu

**BIÊN BẢN ĐỐI SOÁT DỮ LIỆU TRẺ – KHỐI CHỒI**
Trường Mầm non Hoa Sen (hư cấu) · Ngày tham chiếu: 16/12/2026 · Người lập: NV_HOSO_DEMO · Người duyệt: PHT B · Trạng thái: chờ Hiệu trưởng ký

**Phần A. Nguồn và cách làm**

- Nguồn 1: phần mềm quản lý trẻ, xuất CSV 16/12/2026, 11 dòng, 10 mã. Lưu trang `Goc_SIS`, đã khóa.
- Nguồn 2: phần mềm bán trú, xuất CSV cùng ngày, 11 dòng, 10 mã. Lưu trang `Goc_BanTru`, đã khóa.
- Danh mục lớp khối Chồi của trường: Chồi 1, Chồi 2. Ngưỡng "Sống" nội bộ của bán trú: cập nhật trong 30 ngày (vì suất ăn chốt hằng tháng).
- Cột sức khỏe chỉ có một giá trị "có ghi chú dị ứng: Có/Không". Chi tiết nằm trong sổ y tế, chỉ nhân viên y tế và PHT B xem được.

**Phần B. Kết quả đối soát (11 mã)**

| Mã | Phần mềm quản lý trẻ | Phần mềm bán trú | Kết luận | Quy tắc |
|---|---|---|---|---|
| HS_DEMO_41 | Chồi 1 · Đang học | Chồi 1 · Đang ăn | KHỚP | – |
| HS_DEMO_42 | Chồi 1 · Đang học | Chồi 1 · Đang ăn | KHỚP | – |
| HS_DEMO_43 | Ngày sinh 03/04/2021 | Ngày sinh 04/03/2021 | LỆCH NGÀY SINH | Đ2 |
| HS_DEMO_44 | Chồi 2 · Đang học | Chồi 2 · Đang ăn | KHỚP | – |
| HS_DEMO_45 | Đã thôi học từ 15/10 | Đang ăn · cập nhật cuối 01/10 (76 ngày) | LỆCH TRẠNG THÁI, quá ngưỡng 30 ngày | SỐNG1, SỐNG2 |
| HS_DEMO_46 | 1 dòng · Chồi 1 | 2 dòng · Chồi 1 và Chồi 2 | TRÙNG MÃ BÁN TRÚ – không ghép | S2 |
| HS_DEMO_47 | Chồi 2 · Đang học | Chồi 2 · Đang ăn | KHỚP | – |
| HS_DEMO_48 | Chồi 2 | "Chồi 3" | LỚP NGOÀI DANH MỤC | Đ2, S3 |
| HS_DEMO_49 | Chồi 1 · Đang học | Chồi 1 · Đang ăn | KHỚP | – |
| HS_DEMO_50 | Dị ứng: Có | Dị ứng: Không | LỆCH THÔNG TIN DỊ ỨNG – ưu tiên trong ngày | Đ2 |
| HS_DEMO_51 | Không có | Chồi 1 · Đang ăn | CHỈ CÓ Ở BÁN TRÚ | Đ2 |

Tổng hợp: khớp 5/11 mã (45,5%); 6 mã vào danh sách xác minh; không dòng nào bị xóa, không ô nào tự sửa. Tệp này không có khoảng trắng thừa nên bước TRIM (S1) không đổi giá trị nào.

**Phần C. Danh sách xác minh**

| Mã | Việc cần làm | Người xác minh | Hạn | Ghi chú cho bếp và kế toán |
|---|---|---|---|---|
| HS_DEMO_50 | Đối chiếu sổ y tế, báo bếp | NV_YTE_DEMO | Trong ngày 16/12 | Trong khi chờ, bếp làm theo sổ y tế, không theo phần mềm bán trú |
| HS_DEMO_45 | Xác nhận ngày thôi học với hồ sơ, đề nghị dừng tính suất ăn | NV_HOSO_DEMO | 18/12 | Kế toán tạm dừng tính tiền ăn tháng 12; khoản đã thu tháng 11 trình HT quyết định |
| HS_DEMO_46 | Hỏi GV hai lớp Chồi 1, Chồi 2: một trẻ nhập hai lần hay hai trẻ cùng mã | NV_HOSO_DEMO, GV hai lớp | 18/12 | Giữ đủ hai suất cho đến khi có kết luận |
| HS_DEMO_51 | Tìm hồ sơ nhập học; nếu là trẻ mới chưa nhập phần mềm quản lý trẻ thì bổ sung | NV_HOSO_DEMO | 18/12 | Giữ suất ăn, trẻ đang thực tế ăn tại lớp |
| HS_DEMO_48 | Xác nhận lớp với GV Chồi 2, sửa danh mục lớp trên phần mềm bán trú | Kế toán | 18/12 | – |
| HS_DEMO_43 | Đối chiếu giấy tờ trong hồ sơ nhập học gốc | NV_HOSO_DEMO | 21/12 | Không ảnh hưởng suất ăn |

**Phần D. Nhật ký chỉnh sửa (trích 3 dòng đầu)**

| Thời gian | Người xử lý | Mã | Hệ thống – cột | Trước | Sau | Căn cứ | Người duyệt | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| 16/12 09:40 | NV_YTE_DEMO | HS_DEMO_50 | Bán trú – dị ứng | Không | Có | Sổ y tế, phiếu cha mẹ khai đầu năm | PHT B | Đã sửa 10:05 |
| 16/12 10:15 | NV_HOSO_DEMO | HS_DEMO_45 | Bán trú – trạng thái | Đang ăn | chờ xác minh | Đơn xin thôi học trong hồ sơ | PHT B | Chờ |
| 16/12 10:20 | NV_HOSO_DEMO | HS_DEMO_46 | Bán trú – dòng 2 | Chồi 2 | chờ xác minh | Chưa có | PHT B | Chờ |

**Phần E. SOP đối soát hằng tháng của trường**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Xuất hai danh sách, lưu bản gốc có khóa | NV văn phòng | PHT B | Ngày 22 hằng tháng |
| 2 | Đối soát, cột kết luận, nhật ký | NV văn phòng | PHT B | Ngày 23 |
| 3 | Lệch thông tin dị ứng: đối chiếu sổ y tế, báo bếp | NV y tế | PHT B | Trong ngày phát hiện |
| 4 | Xác minh các mã còn lại với GV lớp và hồ sơ gốc | NV văn phòng | PHT B | Trước ngày 25 |
| 5 | Chốt suất ăn tháng sau theo danh sách đã xác minh | Kế toán | HT | Ngày 25 |
| 6 | Báo cáo tỷ lệ khớp theo khối | PHT B | HT | Họp giao ban cuối tháng |

## 3. Vì sao mẫu này đạt

Theo rubric của bài, mẫu đạt mức 2 ở cả bốn tiêu chí. Mỗi mã có mã quy tắc đúng nhóm. Chỉ TRIM được phép tự sửa, và biên bản nói rõ bước này không đổi giá trị nào. Mã trùng HS_DEMO_46 được giữ cả hai dòng, không ghép. Tỷ lệ khớp ghi mẫu số 5/11, có ngưỡng "Sống" riêng cho bán trú và phát hiện được lớp ngoài danh mục. Nhật ký có trước/sau, căn cứ, người duyệt; bản gốc giữ nguyên ở hai trang khóa. Về pháp lý, mẫu không áp quy định học bạ số cho mầm non và tách dữ liệu sức khỏe (dữ liệu nhạy cảm) khỏi bảng dùng chung. Để vượt yêu cầu, trường cần thêm dòng hoàn tác trong nhật ký và so tỷ lệ khớp với tháng trước làm baseline.

## 4. Điều chỉnh cho trường của bạn

Trường có điểm trường lẻ thì thêm cột "điểm trường" để biết lệch phát sinh ở đâu, vì suất ăn thường chốt theo từng điểm. Nếu chưa dùng phần mềm bán trú, đối soát danh sách trẻ với sổ chấm ăn giấy: xếp cùng thứ tự mã, hai người dò song song. Ngưỡng 30 ngày có thể đổi theo chu kỳ chốt suất ăn của trường. Nếu bếp do đơn vị bên ngoài cung cấp, chỉ gửi họ danh sách mã và "cần lưu ý khi ăn: có/không", không gửi sổ y tế. Không dán bảng này vào công cụ AI vì có thông tin sức khỏe của trẻ.
