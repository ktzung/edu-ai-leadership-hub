---
id: smp-tool-t03-trello-planner--th
lessonId: tool-t03-trello-planner
level: TH
title: "Bảng Kanban tổ khối 4: hoàn thiện học bạ số cuối học kỳ I và hội thi Viết chữ đẹp – Trường Tiểu học Bình Minh"
productType: "Bảng Kanban Trello tổ khối + bảng nháp p-t03 đã sửa + định nghĩa Xong + rà soát tuần (P3)"
summary: "Sản phẩm P3 của một trường tiểu học hư cấu 20 lớp: bảng Kanban 10 thẻ của tổ khối 4 cho nhận xét học bạ số cuối học kỳ I, rà soát chéo, trình ký số và hội thi Viết chữ đẹp, kèm bảng nháp do prompt p-t03 tách việc, nhật ký sửa, ảnh chụp bảng ngày 11/01/2027 và 7 ca kiểm tra."
sessionIds: [b3]
portfolioId: P3
aiLevel: 1
school: "Trường Tiểu học Bình Minh, xã Hòa Lạc (hư cấu), 20 lớp, 640 học sinh, 32 giáo viên, khối 4 có 5 lớp"
roles: [TTCM, GV, PHT]
legalRefs:
  - id: tt70-2026
    article: "Điều 9 – ký số"
  - id: tt70-2026
    article: "Điều 22 khoản 6 – quy chế nội bộ phân quyền"
  - id: tt70-2026
    article: "Điều 22 khoản 8 – sửa sai sót trong 10 ngày làm việc"
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc"
reviewChecklist:
  - "Mỗi lớp 4A–4E có thẻ nhận xét học bạ số riêng, đúng một GVCN phụ trách và hạn cụ thể."
  - "Thẻ học bạ không ghi nhận xét, điểm hay tên học sinh; chỉ ghi số học sinh đã có nhận xét trên sĩ số lớp."
  - "Bảng nháp p-t03 có nhãn đầu ra minh họa và có dòng ghi rõ người chủ trì đã sửa những gì."
  - "Thẻ trình ký số chỉ chuyển sang Xong khi người ký theo quy chế nội bộ đã ký trên hệ thống học bạ số."
  - "Ảnh chụp bảng ngày 11/01/2027 liệt kê đúng 2 thẻ quá hạn và giải thích vì sao thẻ đã xong không tính."
  - "Bảng Trello đặt quyền xem Riêng tư, chỉ 7 thành viên của tổ khối và PHT chuyên môn."
commonMistakes:
  - "Dán nhận xét của từng học sinh vào mô tả thẻ để TT khối 'rà cho nhanh', biến bảng việc thành nơi lưu dữ liệu học sinh."
  - "Để AI tự điền người phụ trách 'GV khối 4' cho việc chuẩn bị hội thi thay vì ghi CẦN HỎI rồi hỏi người chủ trì."
  - "Kéo thẻ học bạ sang Xong khi GVCN nhập xong nhưng chưa rà soát chéo và chưa ký số."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu (Mức 1). Bảng nháp tách việc trong Phần B là đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình; TT khối 4 đã xóa 1 thẻ thừa, điền 2 ô CẦN HỎI và sửa năm của 1 hạn. Tên nút Trello theo hiểu biết chung, chưa kiểm trên tài khoản thật."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Bình Minh (hư cấu) có 20 lớp, 640 học sinh, 32 giáo viên. Khối 4 có 5 lớp 4A–4E, mỗi GVCN dạy phần lớn các môn của lớp mình, cô dạy Tiếng Anh dạy cả 5 lớp. Cuối học kỳ I, việc nhập nhận xét vào học bạ số, rà soát chéo, trình ký số chồng lên đợt tập luyện cho hội thi Viết chữ đẹp cấp trường ngày 22/01/2027. Năm trước, một lớp nhập thiếu nhận xét hai môn, phát hiện sau khi đã ký, phải làm thủ tục sửa. Trường dùng Google Workspace nên tổ khối chọn Trello. TT khối 4 (cũng là GVCN 4A) dùng prompt p-t03 để tách biên bản họp khối ngày 05/01/2027 thành thẻ, rồi duyệt và dựng bảng; cả khối đã luyện chuyển thẻ bằng nút ←/→ và lọc theo người phụ trách trong Lab L03 ở buổi sinh hoạt khối. Tên người, sĩ số, ngày là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**BẢNG KANBAN "KHỐI 4 – CUỐI HỌC KỲ I 2026–2027"**
Trường Tiểu học Bình Minh (hư cấu) · Công cụ: Trello, quyền xem Riêng tư · Thành viên: TT khối 4, GV B (4B), GV C (4C), GV D (4D), GV E (Tiếng Anh), GV F (4E), PHT chuyên môn · Người giữ bảng: TT khối 4 · Người dự phòng: GV C · Người duyệt quy tắc: PHT chuyên môn · Ngày lập: 06/01/2027

Tên nút theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng.

**Phần A. Cột và giới hạn việc đang làm**

| Cột (danh sách Trello) | Giới hạn | Quy tắc khi vượt |
|---|---|---|
| Cần làm | Không giới hạn | Mọi thẻ phải có hạn trước khi lưu |
| Đang làm | Toàn bảng tối đa 5; mỗi người tối đa 2 | Thẻ thứ 3 của một người lùi về Cần làm; TT khối hỏi người đó việc nào ưu tiên trong tuần học bạ |
| Chờ duyệt | Tối đa 3 | TT khối rà trong 1 ngày làm việc; nếu đủ 3 thẻ mà chưa rà, TT khối báo PHT tại rà soát và nhờ GV C rà hộ |
| Xong | Không giới hạn | Chỉ kéo khi đạt định nghĩa Xong ở Phần D |

Trello coi danh sách là trạng thái, kéo thẻ là đổi trạng thái. Tổ không dùng tiện ích tự chặn giới hạn cột; nếu muốn dùng, kiểm tra trang chính thức tại thời điểm dùng.

**Phần B. Bảng nháp tách việc bằng p-t03 và nhật ký sửa**

Đầu vào đã bỏ thông tin cá nhân: "Mỗi GVCN nhập nhận xét cuối kỳ cho lớp mình trên học bạ số, xong trước 13/1. Cô Tiếng Anh nhập cho 5 lớp trước 12/1. TT khối rà chéo trước 15/1 rồi trình ký. Chọn học sinh dự thi viết chữ đẹp, mỗi lớp 2 em. Chuẩn bị phòng thi. Gửi lịch hội thi cho phụ huynh trước 7/1."

Trích bảng nháp (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

| Mã | Tiêu đề | Phụ trách | Hạn | Cột |
|---|---|---|---|---|
| 6 | Trình ký số học bạ khối 4 | TT khối 4 | CẦN HỎI | Cần làm |
| 8 | Chuẩn bị phòng thi hội thi Viết chữ đẹp | CẦN HỎI | CẦN HỎI | Cần làm |
| 9 | Gửi lịch hội thi cho phụ huynh | CẦN HỎI | 07/01/2026 | Cần làm |
| 11 | Tổng hợp xếp loại học sinh khối 4 | TT khối 4 | 15/01/2027 | Cần làm |

Nhật ký sửa của TT khối 4 (ngày 06/01/2027):
- Xóa thẻ 11: đoạn việc không có việc này; xếp loại, khen thưởng không làm trên bảng việc và không giao cho AI.
- Sửa hạn thẻ 9 từ năm 2026 thành 07/01/2027.
- Điền CẦN HỎI theo ý người chủ trì họp: thẻ 6 hạn 20/01/2027; thẻ 8 giao GV D, hạn 20/01/2027; thẻ 9 giao TT khối 4.
- Thêm thẻ "Họp khối thống nhất cách viết nhận xét" đã làm ngày 05/01 để lưu dấu vết, đặt thẳng ở Xong.
- Đối chiếu: 9 việc trong đoạn, 9 thẻ sau khi xóa thẻ thừa, cộng 1 thẻ đã xong.

**Phần C. Danh sách thẻ (10 thẻ, trạng thái tại 11/01/2027)**

Nhãn: Học bạ số · Hội thi · Phụ huynh · Họp tổ. Thư mục minh chứng nằm trong Drive dùng chung của khối; nhận xét học sinh chỉ nằm trong hệ thống học bạ số.

| Mã | Thẻ | Cột | Phụ trách | Hạn | Nhãn | Checklist | Thư mục minh chứng |
|---|---|---|---|---|---|---|---|
| K4-01 | Nhập nhận xét cuối kỳ I lớp 4B trên học bạ số | Đang làm | GV B | 13/01/2027 | Học bạ số | Nhập các môn GVCN dạy; nhập phẩm chất, năng lực; tự soát ô trống | K4_HK1_HocBa |
| K4-02 | Nhập nhận xét cuối kỳ I lớp 4C trên học bạ số | Chờ duyệt | GV C | 13/01/2027 | Học bạ số | Nhập các môn; tự soát ô trống; báo TT khối | K4_HK1_HocBa |
| K4-03 | Nhập nhận xét cuối kỳ I lớp 4D trên học bạ số | Đang làm | GV D | 08/01/2027 | Học bạ số | Nhập các môn; nhập phẩm chất, năng lực; tự soát ô trống | K4_HK1_HocBa |
| K4-04 | Nhập nhận xét môn Tiếng Anh cho 5 lớp khối 4 | Đang làm | GV E | 12/01/2027 | Học bạ số | Lớp 4A, 4B; lớp 4C, 4D; lớp 4E; báo từng GVCN | K4_HK1_HocBa |
| K4-05 | Rà soát chéo nhận xét học bạ số khối 4 | Cần làm | TT khối 4 | 15/01/2027 | Học bạ số | Phân cặp lớp rà nhau; ghi phiếu rà soát; GVCN sửa ô thiếu | K4_HK1_RaSoat |
| K4-06 | Trình ký số học bạ khối 4 | Cần làm | TT khối 4 | 20/01/2027 | Học bạ số | Báo PHT đủ điều kiện ký; người có thẩm quyền ký theo quy chế; lưu biên bản bàn giao | K4_HK1_RaSoat |
| K4-07 | Chọn và luyện học sinh dự thi Viết chữ đẹp | Cần làm | GV C | 15/01/2027 | Hội thi | Mỗi lớp chọn 2 em; luyện 3 buổi; gửi danh sách 10 em cho TT khối | K4_HoiThi_ChuDep |
| K4-08 | Chuẩn bị phòng thi hội thi Viết chữ đẹp | Cần làm | GV D | 20/01/2027 | Hội thi | Mượn phòng 4D; chuẩn bị 12 bộ giấy thi, bút; xếp bàn | K4_HoiThi_ChuDep |
| K4-09 | Gửi lịch hội thi cho phụ huynh khối 4 | Cần làm | TT khối 4 | 07/01/2027 | Phụ huynh | Soạn tin nhắn chung; PHT duyệt; gửi 5/5 nhóm lớp | K4_HoiThi_ChuDep |
| K4-10 | Họp khối thống nhất cách viết nhận xét | Xong | TT khối 4 | 05/01/2027 | Họp tổ | Chuẩn bị 3 ví dụ nhận xét; họp; ghi biên bản | K4_HK1_RaSoat |

Danh sách 10 em dự thi để trong thư mục K4_HoiThi_ChuDep đã giới hạn cho GVCN khối 4, không ghi trên thẻ.

**Phần D. Định nghĩa "Xong" và người duyệt**

| Loại thẻ | Xong khi | Người duyệt chuyển sang Xong |
|---|---|---|
| Nhập nhận xét học bạ số | Lớp có nhận xét đủ cho mọi học sinh (ví dụ 32/32), không còn ô trống, TT khối đã rà chéo | TT khối 4; thẻ của TT khối thì GV C duyệt |
| Rà soát chéo | Phiếu rà soát 5/5 lớp đã ký; mọi ô thiếu đã sửa | PHT chuyên môn |
| Trình ký số | Học bạ khối 4 đã được ký số trên hệ thống bởi người có thẩm quyền theo quy chế nội bộ | PHT chuyên môn |
| Hội thi | Danh sách, phòng, vật dụng sẵn sàng trước ngày thi 1 ngày làm việc | TT khối 4 |
| Phụ huynh | Nội dung đã được PHT duyệt, đã gửi đủ 5/5 nhóm lớp, không có tên hay ảnh học sinh | PHT chuyên môn |

Đánh giá học sinh tiểu học bằng nhận xét theo quy định hiện hành (TT 27/2020 đã được sửa đổi bởi TT 89/2026; cần kiểm tra văn bản trước khi viết hướng dẫn). Học bạ số ký số theo Điều 9 TT 70/2026; ai được nhập, rà, ký theo quy chế nội bộ phân quyền (Điều 22 khoản 6). Nếu phát hiện sai sau khi ký, TT khối tạo thẻ riêng cho lớp đó, ví dụ "Sửa sai sót học bạ lớp 4B", với nhãn Học bạ số, hạn theo Điều 22 khoản 8 (trong 10 ngày làm việc; mốc tính đối chiếu bản gốc). Trích dẫn chưa qua người duyệt pháp lý.

**Phần E. Nghi thức rà soát tuần**

Thứ Hai, 16:45–16:55, sau buổi chiều, tại phòng 4A. Tuần học bạ (11–15/01) rà thêm thứ Năm cùng giờ. TT khối chủ trì, vắng thì GV C.
1. **Lọc → Quá hạn**; mỗi người phụ trách nói vướng mắc trong một câu.
2. **Lọc** theo từng thành viên, đếm thẻ ở Đang làm so với giới hạn 2.
3. Xem Chờ duyệt: thẻ nào chờ quá 1 ngày làm việc.
4. Thẻ có checklist đủ nhưng còn ở Đang làm thì hỏi vì sao chưa kéo sang Chờ duyệt.
5. Ghi phiếu rà soát, lưu K4_HK1_RaSoat.

**Phần F. Ảnh chụp bảng ngày 11/01/2027 (thứ Hai)**

| Chỉ số | Kết quả |
|---|---|
| Thẻ theo cột | Cần làm 5 · Đang làm 3 · Chờ duyệt 1 · Xong 1 (tổng 10) |
| Quá hạn | 2/9 thẻ chưa xong: K4-09 (TT khối 4, hạn 07/01), K4-03 (GV D, hạn 08/01) |
| Không tính quá hạn | K4-10 hạn 05/01 đã ở Xong |
| Đến hạn 12–18/01 | K4-04 (12/01), K4-01 và K4-02 (13/01), K4-05 và K4-07 (15/01) |
| Tiến độ nhập nhận xét | 4C: 33/33 học sinh, chờ rà; 4B: 25/31; 4D: 18/32; Tiếng Anh: 3/5 lớp |
| Đang làm theo người | GV B 1, GV D 1, GV E 1; toàn bảng 3/5 |

Quyết định: K4-09 gửi trong ngày 11/01, ghi lý do chậm trong bình luận (chờ PHT chốt giờ thi). GV D báo máy ở nhà hỏng; TT khối xếp cho GV D dùng máy phòng hội đồng tiết 4 ngày 12 và 13/01, hạn mới K4-03 là 13/01. Không chuyển việc nhập nhận xét cho người khác vì GVCN là người theo dõi học sinh.

**Phần G. Bảng kiểm tra**

| Ca | Tình huống | Xử lý đúng | Kết quả thử |
|---|---|---|---|
| 1 | Thẻ "Mua giấy thi" không có thành viên | Không lưu thẻ thiếu người; hỏi TT khối giao | Đạt: giao GV D, gộp vào checklist K4-08 |
| 2 | Lọc quá hạn tại 11/01 | Đúng K4-03, K4-09 | Đạt |
| 3 | GV C kéo K4-07 vào Đang làm khi K4-02 của GV C đang ở Chờ duyệt | Đang làm của GV C là 1/2, hợp lệ; thẻ Chờ duyệt không tính vào giới hạn của người | Đạt |
| 4 | Đổi ngày giả lập sang 14/01, chưa thẻ nào đổi cột | Quá hạn 5 thẻ: K4-03, K4-09, K4-04, K4-01, K4-02 (Chờ duyệt vẫn là chưa xong) | Đạt |
| 5 | GV dán nhận xét của HS_DEMO_12 vào bình luận thẻ | Xóa bình luận; nhận xét chỉ sửa trong học bạ số | Đạt |
| 6 | Thẻ thứ 3 Đang làm của GV E | Vượt WIP, lùi về Cần làm | Đạt |
| 7 | Tài khoản cá nhân ngoài tổ mở liên kết bảng | Không xem được vì quyền Riêng tư | Đạt |

**Phần H. Nếu trường dùng Planner**

Planner gắn với nhóm Microsoft 365, có bộ chứa (tự đặt) và trường Tiến độ (chưa bắt đầu, đang tiến hành, đã hoàn thành). Dùng bộ chứa làm cột thì phải cập nhật cả Tiến độ, vì bộ lọc trễ hạn dựa vào Tiến độ và ngày đến hạn. Trello không có trường Tiến độ riêng. Mô tả theo hiểu biết chung; giá, gói, giới hạn thành viên kiểm tra trang chính thức tại thời điểm dùng.

## 3. Vì sao mẫu này đạt

Tiêu chí "Cấu trúc thẻ" đạt mức 3: 10/10 thẻ có một người phụ trách, hạn, checklist 2–4 bước, tiêu đề là động từ; thẻ học bạ và thẻ gửi phụ huynh đi qua Chờ duyệt, có người duyệt theo loại thẻ. Tiêu chí "Theo dõi tiến độ" đạt mức 3: lọc đúng 2 thẻ quá hạn tại 11/01/2027, tách thẻ đã xong, có giới hạn việc đang làm và phiếu rà soát tuần, tuần học bạ rà thêm một lần. Tiêu chí "Quyền và dữ liệu" đạt mức 3: bảng Riêng tư, không có nhận xét hay tên học sinh, có người giữ bảng và người dự phòng. Phần B cho thấy cách dùng p-t03 đúng bài: bản nháp có nhãn, người chủ trì điền CẦN HỎI, xóa thẻ AI tự thêm và đếm lại số việc. Để vượt yêu cầu, tổ cần so số ô nhận xét còn trống lúc ký giữa học kỳ I và học kỳ II.

## 4. Điều chỉnh cho trường của bạn

Trường nhỏ mỗi khối 1–2 lớp: gộp hai khối vào một bảng, thêm nhãn khối để lọc. Trường có điểm trường lẻ: thêm nhãn điểm trường, GVCN điểm lẻ cập nhật thẻ qua ứng dụng di động khi có mạng, rà soát tuần qua cuộc gọi. Không có máy hoặc mạng: in bảng A3, mỗi thẻ là một giấy nhớ, TT khối chụp lại sau mỗi lần rà soát (ảnh không có học sinh). Trường dùng Microsoft 365: dựng trên Planner trong nhóm Teams của khối và nhớ cập nhật Tiến độ. Khi chưa có quy chế nội bộ về học bạ số, thẻ trình ký số để ở Cần làm và PHT đưa vào thẻ của BGH "Ban hành quy chế phân quyền học bạ số".
