---
id: smp-ss-b4-quan-tri-du-lieu-an-toan--thcs
lessonId: ss-b4-quan-tri-du-lieu-an-toan
level: THCS
title: "Hồ sơ P4: nhật ký làm sạch và đối soát chuyển đi – chuyển đến, quy chế bảo mật có kịch bản phòng bắt nạt trực tuyến – Trường THCS Minh Họa"
productType: Nhật ký làm sạch + bảng đối soát hai hệ thống + quy trình chuyển đi/chuyển đến + ma trận phân quyền + dự thảo quy chế và kịch bản phối hợp (P4)
summary: Sản phẩm P4 của một trường THCS hư cấu 24 lớp, gồm nhật ký làm sạch tệp khối 8 theo Lab L05, bảng đối soát trạng thái giữa phần mềm quản lý học sinh và sổ điểm điện tử, quy trình chuyển đi – chuyển đến có bước sửa sai sót học bạ số đã khóa, ma trận phân quyền có tổ tư vấn học đường, dự thảo quy chế bảo mật và kịch bản phối hợp GVCN – tổ tư vấn – gia đình khi học sinh bị bắt nạt trực tuyến.
sessionIds: [b4]
portfolioId: P4
aiLevel: 2
school: "Trường THCS Minh Họa, xã Hòa Bình (hư cấu), 24 lớp, 960 học sinh, 52 giáo viên"
roles: [HT, PHT, NV, GV]
legalRefs:
  - id: luat91-2025
    article: "Đ23 k1 thông báo cơ quan chuyên trách chậm nhất 72 giờ khi vi phạm có thể gây tổn hại; Đ24 dữ liệu trẻ em; Đ33 k2 chỉ định bộ phận, nhân sự bảo vệ dữ liệu"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập; Đ28 và Mẫu 08 nội dung thông báo vi phạm; Đ39 cơ quan chuyên trách thuộc Bộ Công an"
  - id: tt70-2026
    article: "Đ22 k6 quy chế nội bộ phân quyền; Đ22 k8 sửa sai sót trong 10 ngày làm việc"
  - id: luat102-2016
    article: "Đ1 trẻ em dưới 16 tuổi"
reviewChecklist:
  - Nhật ký ghi đủ 7 lỗi Lab L05 tìm được và 2 lỗi đối soát, mỗi lỗi có mã quy tắc và người xác minh.
  - HS_DEMO_07 được đưa ra khỏi danh sách lớp đang học nhưng vẫn còn trong trang lịch sử, không bị xóa.
  - Bước sửa sai sót học bạ số đã khóa có người đề nghị, người duyệt và mốc 10 ngày làm việc.
  - Ghi chú tư vấn về bắt nạt trực tuyến chỉ chia sẻ cho người cụ thể, không nằm trong tệp lớp.
  - Mục sự cố của quy chế không còn câu "24 giờ" hay "báo Phòng GDĐT theo luật" do trợ lý soạn thảo gợi ý.
  - Kịch bản phối hợp không có bước chẩn đoán tâm lý và có hướng dẫn gia đình liên hệ Tổng đài 111 khi cần.
commonMistakes:
  - Xóa dòng HS_DEMO_07 khỏi tệp vì "đã chuyển trường rồi", làm mất lịch sử học tập ở trường.
  - Giáo viên chủ nhiệm tự mở lại học bạ số đã khóa để sửa lớp mà không có đề nghị và người duyệt.
  - Chụp màn hình tin nhắn bắt nạt có tên, ảnh học sinh rồi gửi vào nhóm lớp để "cảnh báo".
  - Giữ nguyên đoạn trợ lý soạn thảo viết về thời hạn thông báo mà không đối chiếu Điều 23 Luật 91/2025.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Ở Mức 2, trợ lý soạn thảo viết bản nháp mục sự cố của quy chế và khung kịch bản phối hợp; người lập sửa hai lỗi căn cứ, bỏ một bước "đánh giá tâm lý học sinh" và ghi rõ phần sửa.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa (hư cấu) có 24 lớp, 960 học sinh, 52 giáo viên. Đầu tháng 12 trường đồng bộ danh sách khối 8 lên cơ sở dữ liệu ngành thì bị báo lỗi: một học sinh đã chuyển trường vẫn "đang học" trong sổ điểm, một học sinh chuyển đến chưa có trong sổ điểm, học bạ số của học sinh chuyển đi đã khóa nên không sửa được lớp. Cùng tuần, tổ tư vấn học đường nhận tin một học sinh lớp 8 bị bắt nạt qua nhóm trực tuyến, và ghi chú tư vấn đang nằm trong tệp lớp mà cả tổ chủ nhiệm xem được. Phó hiệu trưởng (PHT A) và nhân viên dữ liệu (NVDL_DEMO) làm hồ sơ P4 trong một tuần. Tệp dùng là tệp mẫu của Lab L05 và một bảng đối soát giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P4 – DỮ LIỆU KHỐI 8, CHUYỂN ĐI – CHUYỂN ĐẾN VÀ AN TOÀN HỌC SINH**
Trường THCS Minh Họa (hư cấu) · Người lập: PHT A, NVDL_DEMO · Ngày tham chiếu: 16/12/2026 · Trạng thái: bản nháp chờ Hiệu trưởng duyệt

**Phần A. Nhật ký làm sạch tệp khối 8 (9 dòng, bản gốc chỉ xem)**

| # | Dòng | Mã | Lỗi | Quy tắc | Xử lý | Người xác minh – hạn | Trạng thái |
|---|---|---|---|---|---|---|---|
| 1 | 2 | HS_DEMO_01 | Mã thừa khoảng trắng | S1 | TRIM " HS_DEMO_01 " → "HS_DEMO_01" | NVDL_DEMO | Đã sửa 15/12 09:12 |
| 2 | 2 | HS_DEMO_01 | Trạng thái "Đang  học" thừa khoảng trắng | S1 | TRIM → "Đang học" | NVDL_DEMO | Đã sửa 15/12 09:12 |
| 3 | 3, 4 | HS_DEMO_02 | Hai dòng giống hệt | S2 | Giữ cả hai, hỏi người nhập và đối chiếu hồ sơ | GVCN 8A – 18/12 | Chờ |
| 4 | 5 | HS_DEMO_03 | Thiếu lớp | ĐỦ1 | Không đoán theo danh sách cũ | GVCN khối 8 – 18/12 | Chờ |
| 5 | 6 | HS_DEMO_04 | Ngày "2026-12-05" sai định dạng | Đ1 | Đối chiếu phiếu cập nhật, không đổi tay | NVDL_DEMO – 17/12 | Chờ |
| 6 | 7 | HS_DEMO_05 | Chuyên cần 105 | Đ3 | Không cắt về 100; đối chiếu sổ điểm danh | GVCN 8B – 18/12 | Chờ |
| 7 | 9 | HS_DEMO_07 | "Chuyển trường" nhưng sổ điểm vẫn "Đang học" | SỐNG1 | Đưa sang trang lịch sử khi có quyết định chuyển; giữ dòng | PHT A – 19/12 | Chờ |
| 8 | bảng phụ | HS_DEMO_09 | Chuyển đến, có trong phần mềm quản lý học sinh, chưa có trong sổ điểm | SỐNG1 | Nhân viên dữ liệu thêm vào sổ điểm sau khi PHT duyệt hồ sơ chuyển đến | PHT A – 19/12 | Chờ |

Lab L05 xác nhận 7 lỗi trên tệp mẫu (2 tự sửa, 5 cần xác minh, lỗi số 3 tính 2 dòng); 2 lỗi SỐNG1 tìm thêm khi đối soát với sổ điểm. Số dòng sau làm sạch: 9/9. Đã xuất CSV sạch, CSV ngoại lệ và log từ Lab L05.

**Phần B. Quy trình chuyển đi – chuyển đến (áp dụng từ tháng 1/2027)**

| Bước | Việc | Người làm | Người duyệt | Hạn |
|---|---|---|---|---|
| 1 | Nhận hồ sơ chuyển đi hoặc chuyển đến, ghi vào sổ tiếp nhận | Văn thư | PHT A | Trong ngày |
| 2 | Cập nhật trạng thái trong phần mềm quản lý học sinh (nguồn gốc duy nhất) | NVDL_DEMO | PHT A | 1 ngày làm việc sau bước 1 |
| 3 | Kiểm sổ điểm, LMS, nhóm lớp đọc lại đúng trạng thái; gỡ học sinh chuyển đi khỏi nhóm lớp | GVCN | PHT A | 2 ngày làm việc |
| 4 | Nếu học bạ số đã khóa có sai sót: GVCN lập đề nghị sửa có lý do | GVCN | HT | Ngay khi phát hiện |
| 5 | Sửa sai sót học bạ số theo quy chế nội bộ, trong 10 ngày làm việc (TT 70/2026 Điều 22 khoản 8) | Người được giao trong quy chế | HT | 10 ngày làm việc |
| 6 | Đồng bộ lên cơ sở dữ liệu ngành, lưu biên bản đối soát | NVDL_DEMO | PHT A | Đợt đồng bộ gần nhất |

**Phần C. Ma trận phân quyền (X xem, S sửa, D duyệt, – không cấp)**

| Dữ liệu | HT | PHT | NV dữ liệu | GVCN | GV bộ môn | Tổ tư vấn học đường |
|---|---|---|---|---|---|---|
| Danh sách lớp, trạng thái | X | D | S | X (lớp mình) | X (lớp dạy) | – |
| Chuyên cần | X | X | – | S (lớp mình) | S (tiết mình) | – |
| Điểm, học bạ số | D | X | – | X (lớp mình) | S (môn mình) | – |
| Hồ sơ chuyển đi, chuyển đến | D | S | X | X (lớp mình) | – | – |
| Ghi chú tư vấn học đường | – | X (khi được báo) | – | – | – | S (người cụ thể) |
| Thông tin liên lạc phụ huynh | X | X | – | S (lớp mình) | – | X (vụ việc đang hỗ trợ) |

Ghi chú tư vấn đã được tách khỏi tệp lớp lúc 16/12 14:30, lưu ở thư mục riêng chia sẻ "người cụ thể" cho hai thành viên tổ tư vấn. Quyền theo quy chế nội bộ phân quyền (TT 70/2026 Điều 22 khoản 6) và giới hạn truy cập dữ liệu nhạy cảm (Điều 4 NĐ 356/2025).

**Phần D. Dự thảo quy chế bảo mật – mục Sự cố**

Bản nháp của trợ lý soạn thảo (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "Khi có sự cố, nhà trường báo cáo Phòng GDĐT trong 24 giờ theo Luật Bảo vệ dữ liệu cá nhân." Người lập đã sửa vì sai cả thời hạn lẫn nơi nhận. Bản sau khi sửa:

"Khi phát hiện dữ liệu cá nhân bị lộ, người phát hiện báo ngay PHT A (người phụ trách bảo vệ dữ liệu theo Điều 33 khoản 2 Luật 91/2025). PHT A ngăn chặn trong phạm vi quyền (tắt liên kết, thu hồi quyền), đánh giá ảnh hưởng. Nếu vi phạm có thể gây tổn hại, Hiệu trưởng thông báo chậm nhất 72 giờ cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 khoản 1 Luật 91/2025; Điều 39 NĐ 356/2025), nội dung theo Điều 28 và Mẫu 08 NĐ 356/2025. Việc báo cáo cơ quan quản lý giáo dục thực hiện theo quy định hiện hành (cần kiểm tra văn bản)."

**Phần E. Kịch bản phối hợp khi học sinh bị bắt nạt trực tuyến**

| Bước | Việc | Người làm | Dữ liệu được dùng | Mốc |
|---|---|---|---|---|
| 1 | Nghe học sinh kể, ghi lại lời kể, không hỏi dồn | GVCN hoặc người học sinh tin tưởng | Ghi chú lưu ở thư mục tổ tư vấn | Trong ngày |
| 2 | Lưu bằng chứng: chụp màn hình gửi riêng cho tổ tư vấn, không chuyển tiếp vào nhóm nào | GVCN | Ảnh chụp, chỉ tổ tư vấn xem | Trong ngày |
| 3 | Báo gia đình học sinh bị bắt nạt, hẹn trao đổi trực tiếp | GVCN | Liên lạc phụ huynh của em đó | 1 ngày |
| 4 | Tổ tư vấn hỗ trợ an toàn, lắng nghe; chuyển người có chuyên môn khi cần, không tự kết luận tâm lý | Tổ tư vấn | Ghi chú tư vấn | Theo vụ việc |
| 5 | Làm việc với học sinh có hành vi bắt nạt và gia đình em đó, không công khai tên | PHT A, GVCN | Không chia sẻ dữ liệu của nạn nhân | 3 ngày |
| 6 | Hướng dẫn gia đình liên hệ Tổng đài 111 khi cần hỗ trợ bảo vệ trẻ em; ghi nhận rút kinh nghiệm | Tổ tư vấn | Biên bản không ghi tên trong báo cáo chung | 1 tuần |

Học sinh THCS dưới 16 tuổi là trẻ em (Luật Trẻ em, Điều 1), nên mọi ảnh, thông tin riêng của các em trong vụ việc được bảo vệ theo Điều 24 Luật 91/2025. Bản nháp kịch bản có bước "đánh giá tâm lý học sinh qua tin nhắn"; người lập đã bỏ vì nhà trường không chẩn đoán tâm lý. Trích dẫn chưa qua người duyệt pháp lý.

## 3. Vì sao mẫu này đạt

Đối chiếu rubric Buổi 4. Làm sạch: giữ bản gốc, chỉ TRIM, 5 lỗi Lab L05 cùng 2 lỗi đối soát đều vào danh sách xác minh, số dòng không đổi, có quy trình chuyển đi – chuyển đến để lỗi "sống" không lặp lại. Phân quyền: ghi chú tư vấn chỉ người cụ thể, đã tách khỏi tệp lớp. Căn cứ: đoạn AI sai thời hạn và nơi nhận được phát hiện và sửa đúng Điều 23 Luật 91/2025, có người phụ trách bảo vệ dữ liệu. Kịch bản phối hợp có người, mốc, dữ liệu dùng ở từng bước. Còn thiếu để vượt yêu cầu: lịch sao lưu 3-2-1 có ngày thử phục hồi và biên bản diễn tập một sự cố.

## 4. Điều chỉnh cho trường của bạn

Trường chưa có tổ tư vấn học đường: giao một PHT và một giáo viên được tập huấn làm người cụ thể giữ ghi chú, vẫn tách khỏi tệp lớp. Trường không dùng sổ điểm điện tử: bước 3 kiểm danh sách in và nhóm lớp. Trường có nhiều học sinh chuyển đến giữa năm: thêm một dòng đối soát cố định mỗi thứ Sáu. Trước khi ban hành, đối chiếu quy chế nội bộ phân quyền học bạ số của trường và rà người được giao sửa sai sót.
