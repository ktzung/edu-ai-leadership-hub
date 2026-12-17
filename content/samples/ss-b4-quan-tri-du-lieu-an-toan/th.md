---
id: smp-ss-b4-quan-tri-du-lieu-an-toan--th
lessonId: ss-b4-quan-tri-du-lieu-an-toan
level: TH
title: "Hồ sơ P4: tệp học sinh chuẩn bị đồng bộ có cột kiểm tra, danh mục hồ sơ điện tử và quy định bảo mật liên lạc phụ huynh – Trường Tiểu học Hoa Sen"
productType: Bảng tính cột kiểm tra + nhật ký làm sạch + danh mục hồ sơ điện tử + quy định bảo mật liên lạc phụ huynh và phân quyền (P4)
summary: Sản phẩm P4 của một trường tiểu học hư cấu 18 lớp, gồm tệp 12 dòng học sinh giả lập chuẩn bị đồng bộ lên cơ sở dữ liệu ngành có 6 cột công thức kiểm tra và nhật ký làm sạch, danh mục hồ sơ điện tử có cột kiểm tra căn cứ, ma trận phân quyền 6 vai trò và quy định bảo mật danh sách liên lạc phụ huynh chống tin nhắn lừa đảo.
sessionIds: [b4]
portfolioId: P4
aiLevel: 3
school: "Trường Tiểu học Hoa Sen, xã Hòa Bình (hư cấu), 18 lớp, 610 học sinh, 30 giáo viên"
roles: [HT, PHT, NV, GV]
legalRefs:
  - id: luat91-2025
    article: "Đ23 k1 thông báo cơ quan chuyên trách chậm nhất 72 giờ khi vi phạm có thể gây tổn hại; Đ24 dữ liệu trẻ em; Đ33 k2 chỉ định bộ phận, nhân sự bảo vệ dữ liệu"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập; Đ39 cơ quan chuyên trách thuộc Bộ Công an"
  - id: qd06-2022
  - id: tt70-2026
    article: "Đ17 bảo mật; Đ22 k8 sửa sai sót trong 10 ngày làm việc"
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt27-2020
reviewChecklist:
  - Sáu cột kiểm tra F–K đều có công thức, nhãn lỗi có mã quy tắc và chữ "tự sửa" hoặc "xác minh".
  - Hai học sinh khác nhau dùng chung một mã định danh giả được giữ cả hai dòng và chờ đối soát qua hệ thống được cấp quyền.
  - Nhật ký có thời điểm, người xử lý, dòng, cột, trước, sau cho mọi ô đã sửa.
  - Mỗi hồ sơ trong danh mục ghi rõ "đã kiểm tra văn bản" kèm số hiệu hoặc "cần kiểm tra", không dòng nào để trống.
  - Danh sách liên lạc phụ huynh chỉ GVCN của lớp và văn thư được xem, không dán vào nhóm lớp.
  - Quy trình xác minh tin "con cấp cứu" và "đóng học phí gấp" có bước gọi lại số của trường, không chuyển tiền theo tin nhắn.
commonMistakes:
  - Dùng chức năng xóa bản sao trùng trên cột mã định danh và làm mất một học sinh khỏi danh sách.
  - Tự sửa "4b" thành "4B" mà không ghi nhật ký vì "chỉ là chữ hoa chữ thường".
  - Ghi "sổ theo dõi đánh giá được bỏ bản giấy theo TT 27/2020" khi chưa rà bản đã được sửa đổi bởi TT 89/2026.
  - Dán danh sách liên lạc phụ huynh vào công cụ AI để nhờ viết tin nhắn cảnh báo.
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu. Ở Mức 3, AI chat theo câu lệnh p-t02 gợi ý công thức cho 6 cột kiểm tra khi chỉ được mô tả cột; người lập đã sửa công thức kiểm ngày và kiểm lớp, thử trên tệp giả trước khi dùng.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Hoa Sen (hư cấu) có 18 lớp, 610 học sinh, 30 giáo viên. Trước đợt đồng bộ danh sách học sinh lên cơ sở dữ liệu ngành tháng 1, nhân viên dữ liệu (NVDL_DEMO) phát hiện tệp tổng hợp từ phiếu nhập học có nhiều lỗi chép tay. Cùng tuần, ba phụ huynh khối 3 báo nhận tin nhắn "con bị ngã, đang cấp cứu, chuyển tiền gấp" và "đóng học phí qua tài khoản mới"; nghi danh sách liên lạc bị lộ từ một tệp chia sẻ công khai. Phó hiệu trưởng (PHT A) và nhân viên dữ liệu làm hồ sơ P4 trong 5 ngày. Mọi mã trong tệp là giả lập; mã định danh dùng dạng DD_DEMO để mô phỏng bước đối soát, không phải số thật.

## 2. Sản phẩm mẫu

**HỒ SƠ P4 – DỮ LIỆU HỌC SINH TRƯỚC ĐỒNG BỘ VÀ BẢO MẬT LIÊN LẠC**
Trường Tiểu học Hoa Sen (hư cấu) · Người lập: PHT A, NVDL_DEMO · Ngày tham chiếu: 16/12/2026 · Trạng thái: bản nháp chờ Hiệu trưởng duyệt

**Phần A. Cột kiểm tra trên bản làm việc**

Cột dữ liệu: A id, B lop, C ma_dinh_danh_gia, D ngay_cap_nhat (văn bản thuần DD/MM/YYYY), E trang_thai. Trang DanhMucLop có 18 mã lớp từ 1A đến 5C (khối 1–3 bốn lớp, khối 4–5 ba lớp).

Công thức gợi ý ban đầu (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình) kiểm ngày bằng `ISNUMBER(C2)` và kiểm lớp bằng so sánh thường. Người lập sửa hai chỗ: ngày kiểm theo vị trí dấu "/" vì cột ngày để dạng văn bản; lớp dùng `EXACT` để bắt cả lỗi chữ thường.

| Cột | Quy tắc | Công thức (Google Trang tính, dấu ;) |
|---|---|---|
| F | S1 khoảng trắng | `=IF(OR(A2<>TRIM(A2);C2<>TRIM(C2);E2<>TRIM(E2));"S1 khoảng trắng – tự sửa";"")` |
| G | S2 trùng mã học sinh | `=IF(COUNTIF($A$2:$A$500;A2)>1;"S2 trùng mã – xác minh";"")` |
| H | S4 trùng mã định danh giả | `=IF(AND(C2<>"";COUNTIF($C$2:$C$500;C2)>1);"S4 trùng định danh – xác minh";"")` |
| I | ĐỦ1 thiếu ô | `=IF(COUNTBLANK(A2:E2)>0;"ĐỦ1 thiếu ô – xác minh";"")` |
| J | Đ1 ngày | `=IF(AND(LEN(D2)=10;MID(D2;3;1)="/";MID(D2;6;1)="/");"";"Đ1 ngày sai – xác minh")` |
| K | S3 lớp | `=IF(SUMPRODUCT(--EXACT(DanhMucLop!$A$1:$A$18;B2))=0;"S3 lớp ngoài danh mục – xác minh";"")` |

**Phần B. Kết quả trên tệp giả 12 dòng và nhật ký**

| Dòng | id | Nhãn | Xử lý | Người xác minh – hạn |
|---|---|---|---|---|
| 2 | HS_DEMO_21 | S1 (mã định danh " DD_DEMO_21") | TRIM, ghi log | NVDL_DEMO – đã sửa 16/12 09:20 |
| 4 | HS_DEMO_23 | S1 (trạng thái "Đang học ") | TRIM, ghi log | NVDL_DEMO – đã sửa 16/12 09:21 |
| 5, 9 | HS_DEMO_24, HS_DEMO_28 | S4 cùng DD_DEMO_24 | Giữ cả hai dòng; đối chiếu phiếu nhập học, rồi đối soát qua hệ thống ngành được cấp quyền | PHT A – 19/12 |
| 6 | HS_DEMO_25 | ĐỦ1 trống mã định danh | Không tự tạo mã; GVCN 2B hỏi gia đình bổ sung giấy tờ theo hướng dẫn hiện hành | GVCN 2B – 20/12 |
| 7 | HS_DEMO_26 | Đ1 "5/12/2026" | Không tự thêm số 0; đối chiếu phiếu cập nhật | NVDL_DEMO – 18/12 |
| 8 | HS_DEMO_27 | S3 "4b" | Hỏi GVCN, ghi log nếu đổi thành 4B | GVCN 4B – 18/12 |
| 10 | HS_DEMO_29 | SỐNG1 "Chuyển đi" vẫn trong danh sách lớp 3A | Chuyển sang trang lịch sử sau khi có hồ sơ chuyển trường; không xóa | PHT A – 20/12 |
| 12, 13 | HS_DEMO_31 | S2 hai dòng giống hệt | Giữ cả hai, hỏi người nhập | NVDL_DEMO – 18/12 |

Nhật ký (trích): "16/12/2026 09:20 | NVDL_DEMO | dòng 2 | cột C | ' DD_DEMO_21' | 'DD_DEMO_21' | S1". Tổng: 12 dòng dữ liệu (dòng 2–13), 8 lỗi, 2 đã sửa, 6 chờ xác minh; sau làm sạch vẫn 12 dòng. Lỗi SỐNG1 không có cột công thức, tìm bằng bộ lọc trạng thái "Chuyển đi". Chỉ đồng bộ khi trang XacMinh không còn dòng "chờ". Đề án 06 (QĐ 06/QĐ-TTg) chỉ được nhắc như định hướng định danh; trường không tự tra cứu dữ liệu dân cư.

**Phần C. Danh mục hồ sơ điện tử thay sổ giấy**

| Hồ sơ | Dạng hiện tại | Căn cứ đã kiểm | Quyết định |
|---|---|---|---|
| Học bạ | Học bạ số đã ký số | Đã kiểm tra văn bản: TT 70/2026 (Điều 17 bảo mật; Điều 22 khoản 8 sửa sai sót trong 10 ngày làm việc) | Dùng bản số; bản giấy các năm trước lưu trữ |
| Kế hoạch giáo dục lớp, kế hoạch bài dạy | Tệp + bản in nộp tổ | Đã kiểm tra văn bản: TT 15/2026 Điều 21 khoản 4 (hồ sơ điện tử là chủ yếu) | Thôi in nộp tổ từ học kỳ II |
| Sổ theo dõi chất lượng giáo dục | Phần mềm + sổ giấy | Cần kiểm tra: TT 27/2020 đã được sửa đổi bởi TT 89/2026 | Giữ cả hai đến khi rà xong |
| Danh sách liên lạc phụ huynh | Bảng tính chung + sổ chủ nhiệm | Cần kiểm tra quy định lưu trữ hiện hành | Một bản số, phân quyền theo lớp |

**Phần D. Ma trận phân quyền (X xem, S sửa, D duyệt, – không cấp)**

| Dữ liệu | HT | PHT | NV dữ liệu | GVCN | GV bộ môn | Văn thư |
|---|---|---|---|---|---|---|
| Danh sách lớp | X | D | S | X (lớp mình) | X (lớp dạy) | X |
| Mã định danh (mô phỏng) | X | D | S | – | – | – |
| Nhận xét, học bạ số | D | X | – | S (lớp mình) | S (môn mình) | – |
| Danh sách liên lạc phụ huynh | X | X | – | S (lớp mình) | – | X |
| Ảnh hoạt động học sinh | D | X | – | S (lớp mình) | – | – |

**Phần E. Quy định bảo mật danh sách liên lạc phụ huynh**

1. Danh sách chỉ lưu một bản trên ổ của trường, chia sẻ "người cụ thể" cho GVCN lớp đó và văn thư; không tải về máy cá nhân, không dán vào nhóm lớp, không đưa vào công cụ AI.
2. Rà quyền chia sẻ ngay trong ngày: tệp "Liên lạc khối 3" đang ở chế độ "Bất kỳ ai có liên kết" đã chuyển về "người cụ thể" lúc 16/12 10:05; đổi chủ sở hữu tệp từ tài khoản cá nhân sang tài khoản trường.
3. Gửi phụ huynh thông báo ba không: không chuyển tiền theo tin nhắn báo con cấp cứu; không đóng học phí qua tài khoản lạ; không bấm liên kết lạ. Khi nghi ngờ, gọi lại số văn phòng in trên sổ liên lạc hoặc hỏi trực tiếp GVCN.
4. Trường chỉ thông báo thu phí qua kênh chính thức đã công bố, không bao giờ đổi tài khoản thu qua tin nhắn.
5. Sự cố tệp liên lạc lộ ra ngoài được xử lý theo 6 bước; nếu vi phạm có thể gây tổn hại, Hiệu trưởng thông báo chậm nhất 72 giờ cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 khoản 1 Luật 91/2025). PHT A là người phụ trách bảo vệ dữ liệu được chỉ định (Điều 33 khoản 2).
6. Ảnh học sinh từ đủ 7 tuổi chỉ đăng khi có đồng ý của học sinh và cha mẹ (Điều 24 Luật 91/2025); lớp 1 cần đồng ý của cha mẹ.

Trích dẫn chưa qua người duyệt pháp lý.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức cao ở tiêu chí làm sạch: bản gốc giữ nguyên, cột kiểm tra tự gắn nhãn theo mã quy tắc, chỉ khoảng trắng được sửa, lỗi trùng định danh giữa hai học sinh được giữ để đối soát qua kênh được phép, số dòng không đổi. Phần công thức AI gợi ý được ghi nguồn gốc và có hai chỗ người lập sửa có lý do. Phân quyền theo đặc quyền tối thiểu, danh sách liên lạc chỉ người cụ thể. Danh mục hồ sơ điện tử không hứa bỏ sổ giấy khi chưa rà căn cứ. Còn thiếu để vượt yêu cầu: lịch rà quyền mỗi học kỳ và biên bản diễn tập tình huống tin nhắn lừa đảo với tổ khối.

## 4. Điều chỉnh cho trường của bạn

Trường dùng Excel: `SUMPRODUCT(--EXACT(...))` vẫn chạy; nếu máy đặt ngôn ngữ tiếng Anh thì đổi `;` thành `,`. Trường có điểm trường lẻ: thêm cột "điểm trường" và cho GVCN điểm lẻ quyền sửa danh sách lớp mình, không cấp quyền xem mã định danh. Trường chưa có nhân viên dữ liệu riêng: giao văn thư làm R nhập và sửa, PHT duyệt; không để GVCN tự sửa mã định danh. Nếu số lớp khác 18, sửa vùng `DanhMucLop!$A$1:$A$18` cho khớp.
