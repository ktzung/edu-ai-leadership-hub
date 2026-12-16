---
id: pb-m13-ho-so-du-lieu
kind: playbook
code: M13
title: Hồ sơ thiếu, trùng mã – bộ quy tắc Đúng–Đủ–Sạch–Sống, nhật ký chỉnh sửa và tích hợp giả
summary: Danh sách học sinh trên hệ thống quản lý (SIS) và hệ thống học tập (LMS) không khớp nhau, có mã trùng, có học sinh đã chuyển đi vẫn "đang học". Bài này xây bộ quy tắc Đúng–Đủ–Sạch–Sống, đối soát hai bảng giả lập bằng công thức, đưa ngoại lệ vào danh sách xác minh và ghi nhật ký chỉnh sửa, không tự đoán, không tự xóa.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV, GV]
proficiency: thanh-thao
objectives:
  - Phân loại đúng 8 trường hợp lệch dữ liệu theo 9 quy tắc Đúng–Đủ–Sạch–Sống và chỉ ra trường hợp nào được tự sửa
  - Đối soát hai bảng SIS và LMS giả lập bằng công thức, ra đúng kết quả khớp 2/8 mã và danh sách 6 mã cần xác minh
  - Ghi nhật ký chỉnh sửa có trước/sau, căn cứ, người duyệt và lập phiếu sửa sai sót học bạ số theo TT 70/2026 Điều 22
prerequisites:
  - Đã làm quen với lọc, TRIM, COUNTIF trong bảng tính hoặc đã học bài M04
  - Hiểu vì sao không đưa dữ liệu học sinh thật lên AI công cộng (Buổi 4)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b4
labIds: [L05]
promptIds: [p-m13]
resourceIds: [ds-tich-hop-gia-sis-lms, tpl-quy-tac-du-lieu-sach, ds-hs-demo-loi]
legalRefs:
  - id: tt70-2026
    article: Điều 22 khoản 6 – quy chế nội bộ phân quyền
  - id: tt70-2026
    article: Điều 22 khoản 8 – sửa sai sót trong 10 ngày làm việc
  - id: tt70-2026
    article: Điều 22 khoản 9 – chịu trách nhiệm trước pháp luật
  - id: qd06-2022
  - id: tt42-2021
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền, giới hạn truy cập
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ điện tử là chủ yếu
keywords: [dữ liệu, làm sạch, trùng mã, hồ sơ, đối soát, SIS, LMS, học bạ số, nhật ký chỉnh sửa, đúng đủ sạch sống, đề án 06, TRIM, chuyển trường]
assessment:
  rubric:
    - criterion: Áp dụng bộ quy tắc
      levels:
        - Không phân loại được lỗi hoặc gộp mọi lỗi là "sai"
        - Nhận ra lỗi nhưng gắn sai nhóm Đúng/Đủ/Sạch/Sống
        - Gắn đúng mã quy tắc cho cả 8 mã, chỉ TRIM được tự sửa
        - Như mức 2, giải thích được vì sao trùng mã và lệch ngày sinh không được tự sửa
    - criterion: Đối soát (tích hợp giả)
      levels:
        - Chưa đối soát hoặc so bằng mắt
        - Có công thức nhưng ghép nhầm dòng trùng hoặc bỏ sót mã chỉ có một bên
        - Ra đúng 2/8 khớp và đủ 6 mã cần xác minh
        - Như mức 2, có cột số ngày chưa cập nhật và phát hiện lớp ngoài danh mục
    - criterion: Nhật ký và truy vết
      levels:
        - Sửa thẳng vào bảng gốc, không ghi lại
        - Có ghi chú nhưng thiếu trước/sau hoặc người xử lý
        - Nhật ký đủ thời gian, người xử lý, trước/sau, căn cứ, người duyệt
        - Như mức 2, có dòng hoàn tác và bản gốc giữ nguyên song song
    - criterion: Đúng thẩm quyền và pháp lý
      levels:
        - Truy vấn dữ liệu dân cư thật hoặc dán dữ liệu thật lên AI công cộng
        - Dùng dữ liệu giả nhưng tự quyết sửa học bạ số
        - Sửa học bạ số theo quy chế phân quyền, ghi thời hạn 10 ngày làm việc
        - Như mức 2, quy chế nội bộ nêu rõ ai được sửa, ai duyệt, ai chịu trách nhiệm
  questions:
    - q: HS_DEMO_15 có 2 dòng trên SIS với ngày sinh khác nhau. Xử lý thế nào?
      options:
        - "Xóa dòng không khớp với LMS"
        - "Giữ cả hai dòng, đánh dấu TRÙNG MÃ chờ xác minh, hỏi GVCN và người quản lý hồ sơ"
        - "Ghép hai dòng, lấy ngày sinh trên LMS"
      answer: 1
      explain: Có thể đây là hai học sinh khác nhau bị cấp chung mã. Xóa hay ghép sẽ làm mất hồ sơ của một em. Chỉ người có thẩm quyền quyết định sau khi đối chiếu hồ sơ gốc.
    - q: Lỗi nào được phép tự sửa ngay (có xem trước và ghi nhật ký)?
      options:
        - "Ngày sinh 05/07 và 07/05 lệch nhau"
        - "Khoảng trắng thừa đầu, cuối mã học sinh"
        - "Ô lớp bị trống"
      answer: 1
      explain: TRIM không làm thay đổi nghĩa dữ liệu. Ngày sinh lệch và ô trống đều cần hồ sơ gốc; tự sửa là đoán.
    - q: Phát hiện sai ngày sinh trong học bạ số của một học sinh. Câu nào đúng với TT 70/2026?
      options:
        - "Ai phát hiện thì sửa ngay, không cần quy trình"
        - "Sửa theo quy chế nội bộ phân quyền, trong thời hạn 10 ngày làm việc; mở bản chính thức để xác định mốc tính"
        - "Chờ cuối năm học sửa một lần"
      answer: 1
      explain: Điều 22 khoản 6 yêu cầu quy chế nội bộ phân quyền; khoản 8 nêu sửa sai sót trong thời hạn 10 ngày làm việc. Bài không tự thêm mốc tính.
    - q: Bài thực hành có dùng mã định danh cá nhân thật để kiểm tra với cơ sở dữ liệu dân cư không?
      options:
        - "Có, để dữ liệu chính xác hơn"
        - "Không; bài chỉ đối soát hai bảng giả lập, Đề án 06 chỉ được mô tả"
      answer: 1
      explain: Việc kết nối, xác thực với cơ sở dữ liệu quốc gia làm qua hệ thống và kênh được cấp có thẩm quyền triển khai, đúng phân quyền. Lớp tập huấn không truy vấn dữ liệu thật.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị dữ liệu
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập, khối 9 có ba lớp 9A, 9B, 9C) dùng hai hệ thống: **SIS** – hệ thống quản lý thông tin học sinh, nơi văn phòng nhập hồ sơ, và **LMS** – hệ thống quản lý học tập, nơi giáo viên giao bài. Đầu tháng 12, giáo viên chủ nhiệm 9B báo: một em đã chuyển trường từ tháng 11 vẫn nhận bài tập trên LMS. Tổ trưởng phát hiện thêm một mã học sinh có hai dòng với hai ngày sinh khác nhau.

Phó hiệu trưởng (PHT) xuất hai bảng giả lập ra CSV và thấy:

- SIS có 8 dòng nhưng chỉ 7 mã, vì HS_DEMO_15 xuất hiện hai lần.
- LMS có 7 dòng, trong đó HS_DEMO_18 không có trên SIS, còn HS_DEMO_17 của SIS không có trên LMS.
- HS_DEMO_16 ở lớp 9C trên SIS nhưng ở lớp "9D" trên LMS. Trường không có lớp 9D.
- HS_DEMO_12 có ngày sinh 05/07/2012 trên SIS và 07/05/2012 trên LMS.

Hệ quả khi làm sai:

- Xóa một dòng HS_DEMO_15 cho "gọn", rồi phát hiện đó là hai học sinh khác nhau. Một em mất hồ sơ.
- Lấy ngày sinh trên LMS ghi đè SIS mà không xem hồ sơ gốc. Sai sót lan sang học bạ số.
- Sửa thẳng vào bảng, không ai biết ai sửa, sửa từ giá trị nào. Khi có khiếu nại, không truy vết được.
- Học sinh đã chuyển đi vẫn có tài khoản LMS, vẫn xem được tài liệu lớp. Đây là rủi ro dữ liệu cá nhân.

Mục tiêu của bài: mỗi lệch dữ liệu được gọi đúng tên, đưa đúng người xác minh, mọi thay đổi có nhật ký, bản gốc giữ nguyên. Dữ liệu trong bài là hư cấu, không có họ tên hay mã định danh cá nhân.

## 2. Hiểu bản chất

Dữ liệu tốt có bốn phẩm chất, gọi tắt **Đúng – Đủ – Sạch – Sống**:

- **Đúng**: giá trị đúng định dạng, đúng phạm vi và khớp hồ sơ gốc.
- **Đủ**: các ô bắt buộc không trống.
- **Sạch**: một cách viết thống nhất, không khoảng trắng thừa, mỗi mã một dòng.
- **Sống**: được cập nhật kịp thời, trạng thái phản ánh hiện tại ở mọi hệ thống.

Ẩn dụ: sổ danh bạ gia đình. *Đúng* là số điện thoại gọi được. *Đủ* là ai cũng có số. *Sạch* là không có hai mục "Bác Hai" và "bác hai". *Sống* là người đã đổi số thì danh bạ đổi theo.

Nguyên tắc vận hành đi kèm: **nhập một lần, dùng nhiều nơi**. Kiến trúc dữ liệu nhà trường có bốn lớp: SIS là lõi, hồ sơ và học bạ số lấy từ SIS, LMS lấy danh sách lớp từ SIS, cổng tương tác với gia đình ở ngoài cùng. Khi LMS tự nhập danh sách riêng, hai nguồn sẽ lệch nhau. Bài này gọi việc so hai bảng là **tích hợp giả**: ta làm bằng tay trên dữ liệu giả để hiểu cái máy cần làm khi các hệ thống được kết nối thật.

Thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Làm sạch | Phát hiện lỗi, sửa phần được phép (TRIM), đưa phần còn lại đi xác minh | Xóa dòng lạ cho gọn |
| Trùng mã | Một mã xuất hiện nhiều hơn một dòng trong cùng hệ thống | Chắc chắn là một người nhập hai lần |
| Đối soát | So từng mã giữa hai nguồn, ghi lệch | Chép nguồn này đè lên nguồn kia |
| Nhật ký chỉnh sửa | Bảng ghi ai, lúc nào, sửa ô nào, trước/sau, căn cứ | Lịch sử phiên bản tự động của phần mềm (có ích nhưng không ghi căn cứ) |
| Đề án 06 | Đề án phát triển ứng dụng dữ liệu về dân cư, định danh và xác thực điện tử (QĐ 06/QĐ-TTg) | Quyền để trường tự tra cứu cơ sở dữ liệu dân cư |

Ví dụ đúng: "HS_DEMO_12: lệch ngày sinh (Đ2), chờ người quản lý hồ sơ đối chiếu hồ sơ nhập học gốc." Phản ví dụ: "HS_DEMO_12: đã sửa ngày sinh theo LMS." Câu thứ hai là đoán, vì 05/07 và 07/05 có thể là lỗi đảo ngày–tháng ở bất kỳ bên nào.

## 3. Quan sát trực quan

Quan sát hình và trả lời: có bao nhiêu mã chỉ xuất hiện ở một bên? Mã nào không được ghép dù có một dòng LMS trùng khớp với một dòng SIS? Vì sao HS_DEMO_14 vi phạm cả hai quy tắc "Sống"?

<figure class="visual">
<svg viewBox="0 0 720 330" role="img" aria-labelledby="m13-fig1-t m13-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m13-fig1-t">Đối soát 8 mã học sinh giữa SIS và LMS</title>
  <desc id="m13-fig1-d">Bảng bốn cột: mã, SIS, LMS, kết luận. HS_DEMO_11 và 13 khớp. HS_DEMO_12 lệch ngày sinh 05/07/2012 và 07/05/2012. HS_DEMO_14 SIS chuyển đi, LMS đang học, LMS 102 ngày chưa cập nhật. HS_DEMO_15 hai dòng trên SIS, trùng mã, không ghép. HS_DEMO_16 lớp 9C và 9D, 9D ngoài danh mục. HS_DEMO_17 thiếu lớp trên SIS và không có trên LMS. HS_DEMO_18 chỉ có trên LMS. Tổng: khớp 2 trên 8 mã, 6 mã cần xác minh, không dòng nào bị xóa.</desc>
  <style>.h{font:700 13px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#10233f}.ok{font:700 12px system-ui,sans-serif;fill:#0f766e}.bad{font:700 12px system-ui,sans-serif;fill:#a33}.g{fill:#f3f6fa}</style>
  <rect x="8" y="10" width="704" height="26" class="g"/>
  <text x="16" y="28" class="h">Mã</text><text x="120" y="28" class="h">SIS (8 dòng, 7 mã)</text><text x="320" y="28" class="h">LMS (7 dòng, 7 mã)</text><text x="520" y="28" class="h">Kết luận</text>
  <text x="16" y="58" class="t">HS_DEMO_11</text><text x="120" y="58" class="t">9A · 12/03/2012 · Đang học</text><text x="320" y="58" class="t">9A · 12/03/2012 · Đang học</text><text x="520" y="58" class="ok">✓ KHỚP</text>
  <text x="16" y="86" class="t">HS_DEMO_12</text><text x="120" y="86" class="t">9A · 05/07/2012</text><text x="320" y="86" class="t">9A · 07/05/2012</text><text x="520" y="86" class="bad">≠ LỆCH NGÀY SINH (Đ2)</text>
  <text x="16" y="114" class="t">HS_DEMO_13</text><text x="120" y="114" class="t">9B · 21/11/2012 · Đang học</text><text x="320" y="114" class="t">9B · 21/11/2012 · Đang học</text><text x="520" y="114" class="ok">✓ KHỚP</text>
  <text x="16" y="142" class="t">HS_DEMO_14</text><text x="120" y="142" class="t">Chuyển đi</text><text x="320" y="142" class="t">Đang học · 102 ngày chưa cập nhật</text><text x="520" y="142" class="bad">≠ LỆCH TRẠNG THÁI (SỐNG1, 2)</text>
  <text x="16" y="170" class="t">HS_DEMO_15</text><text x="120" y="170" class="t">2 dòng, ngày sinh khác nhau</text><text x="320" y="170" class="t">1 dòng</text><text x="520" y="170" class="bad">⚠ TRÙNG MÃ – không ghép (S2)</text>
  <text x="16" y="198" class="t">HS_DEMO_16</text><text x="120" y="198" class="t">9C</text><text x="320" y="198" class="t">9D (ngoài danh mục)</text><text x="520" y="198" class="bad">≠ LỆCH LỚP (Đ2, S3)</text>
  <text x="16" y="226" class="t">HS_DEMO_17</text><text x="120" y="226" class="t">lớp trống</text><text x="320" y="226" class="t">— không có</text><text x="520" y="226" class="bad">⚠ THIẾU LỚP; CHƯA CÓ Ở LMS</text>
  <text x="16" y="254" class="t">HS_DEMO_18</text><text x="120" y="254" class="t">— không có</text><text x="320" y="254" class="t">9A · 25/12/2012</text><text x="520" y="254" class="bad">⚠ CHỈ CÓ Ở LMS (Đ2)</text>
  <line x1="8" y1="270" x2="712" y2="270" stroke="#334"/>
  <text x="16" y="294" class="h">Khớp 2/8 mã (25%) · 6 mã vào danh sách cần xác minh · không dòng nào bị xóa hay tự sửa</text>
  <text x="16" y="316" class="t">Ký hiệu ✓, ≠, ⚠ đi kèm chữ để không phụ thuộc màu.</text>
</svg>
<figcaption>Hình 1. Kết quả tích hợp giả giữa SIS và LMS (minh họa nguyên bản, dữ liệu giả lập, ngày tham chiếu 16/12/2026).</figcaption>
</figure>

Bộ quy tắc của bài (bản in đầy đủ trong tài nguyên `tpl-quy-tac-du-lieu-sach`):

| Mã | Nhóm | Quy tắc | Được tự sửa? |
|---|---|---|---|
| Đ1 | Đúng | Ngày dạng DD/MM/YYYY, có thật | Không |
| Đ2 | Đúng | Giá trị khớp hồ sơ gốc | Không |
| Đ3 | Đúng | Số trong phạm vi (chuyên cần 0–100) | Không |
| ĐỦ1 | Đủ | Không trống mã, lớp, ngày sinh, trạng thái | Không |
| S1 | Sạch | Không khoảng trắng thừa | **Có** (TRIM, xem trước, ghi nhật ký) |
| S2 | Sạch | Mỗi mã một dòng | Không |
| S3 | Sạch | Lớp thuộc danh mục 9A, 9B, 9C | Không |
| SỐNG1 | Sống | Trạng thái giống nhau giữa hệ thống | Không |
| SỐNG2 | Sống | Bản ghi đang học cập nhật trong 90 ngày (ngưỡng nội bộ) | Không |

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bảng tính + bộ quy tắc | TRIM, COUNTIFS, FILTER, cột kết luận, nhật ký | Không phát sinh với tài khoản công vụ | Máy có trình duyệt hoặc Excel | Phải dựng công thức; FILTER/UNIQUE cần Excel bản mới | **Mặc định**, cả khi đã có phần mềm |
| Lab L05 của website | Phát hiện lỗi, xem trước, TRIM, hoàn tác, xuất log | Không | Chạy trên trình duyệt, không gửi dữ liệu đi | Chỉ một bảng, chưa đối soát hai nguồn | Luyện thao tác làm sạch trước |
| AI chat | Dán bảng đối soát mã giả để phân loại lỗi, viết nháp danh sách xác minh | Tùy dịch vụ, kiểm tra trang chính thức | Tài khoản được phép | Có thể "đề xuất" giá trị đúng như thật; tuyệt đối không dán dữ liệu thật | Khi bảng đối soát đã sẵn, cần nháp lời văn |
| AI Agent | Viết script đối soát chạy trên tệp giả, xuất diff | Môi trường Agent được phép | Người có kỹ năng | Không cho Agent ghi vào hệ thống thật hay sửa học bạ số | Khi đối soát lặp hằng tháng, có người duyệt script |
| Chức năng sẵn có của phần mềm quản lý trường/CSDL ngành | Báo trùng, đồng bộ danh sách nếu có | Theo hợp đồng | Theo phân quyền | Chưa chắc báo đủ loại lệch; tên chức năng khác nhau | Khi trường đã được cấp quyền và có hướng dẫn |

Cốt lõi của bài **không cần AI**. Bảng tính đã phát hiện đủ 6 mã lệch. AI chỉ giúp viết nháp danh sách xác minh từ bảng mã giả.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Excel làm tương tự với Microsoft 365 (cần hàm FILTER, UNIQUE, TEXTJOIN).

**Bước 1. Giữ bản gốc.** Tải tệp `ds-tich-hop-gia-sis-lms`. Tạo bảng tính mới, vào **Tệp → Cài đặt** chọn ngôn ngữ **Việt Nam** (để ngày DD/MM/YYYY được hiểu là ngày), rồi **Tệp → Nhập → Tải lên**, chọn **Chèn trang tính mới**. Đổi tên trang thành `Goc`. Nhấp chuột phải vào thẻ trang → **Bảo vệ trang tính** → chỉ mình bạn sửa. Nhân bản thành trang `DuLieu` để làm việc.
- Kết quả: 15 dòng dữ liệu, cột A `nguon` đến F `ngay_cap_nhat`.
- Lỗi thường gặp: làm thẳng trên trang gốc. Cách sửa: luôn làm trên bản sao; bản gốc để đối chiếu.

**Bước 2. Làm sạch phần được phép (S1).** Trong `DuLieu`, thêm cột G: `=TRIM(B2)`, kéo xuống. So G với B; nếu khác, ghi một dòng vào nhật ký rồi mới dán giá trị đã TRIM vào cột B. Tệp mẫu này không có khoảng trắng thừa, nên cột G giống hệt B. Muốn thấy TRIM hoạt động, làm Lab L05 ở mục 6.
- Lỗi thường gặp: dùng **Dọn dẹp dữ liệu → Xóa bản sao** của phần mềm. Lệnh này xóa dòng trùng, vi phạm S2. Không dùng ở bước này.

**Bước 3. Lập danh sách mã duy nhất.** Tạo trang `DoiSoat`. Ô A1 ghi `ma_hs`, A2:

```
=SORT(UNIQUE(FILTER(DuLieu!B2:B16;DuLieu!B2:B16<>"")))
```

- Kết quả: 8 mã từ HS_DEMO_11 đến HS_DEMO_18.

**Bước 4. Đếm dòng mỗi bên và lấy giá trị so sánh.** Ở `DoiSoat`, dòng 1 ghi tiêu đề B–I: `n_sis`, `n_lms`, `lop_sis`, `lop_lms`, `ngaysinh_sis`, `ngaysinh_lms`, `trangthai_sis`, `trangthai_lms`. Công thức dòng 2 (kéo xuống đến dòng 9):

| Cột | Công thức |
|---|---|
| B | `=COUNTIFS(DuLieu!$A:$A;"SIS";DuLieu!$B:$B;A2)` |
| C | `=COUNTIFS(DuLieu!$A:$A;"LMS";DuLieu!$B:$B;A2)` |
| D | `=IF(B2=1;FILTER(DuLieu!$C:$C;DuLieu!$A:$A="SIS";DuLieu!$B:$B=A2);"")` |
| E | `=IF(C2=1;FILTER(DuLieu!$C:$C;DuLieu!$A:$A="LMS";DuLieu!$B:$B=A2);"")` |
| F, G | Như D, E nhưng lấy cột `DuLieu!$D:$D` (ngày sinh) |
| H, I | Như D, E nhưng lấy cột `DuLieu!$E:$E` (trạng thái) |

Chỉ lấy giá trị khi mã có đúng 1 dòng. Mã trùng (B = 2) để trống, vì không biết dòng nào đúng.
- Kết quả: B6 (HS_DEMO_15) = 2; B9 (HS_DEMO_18) = 0; C8 (HS_DEMO_17) = 0. Ô D8 hiện trống vì lớp của HS_DEMO_17 trên SIS bị bỏ trống.
- Lỗi thường gặp: dùng VLOOKUP. VLOOKUP chỉ lấy dòng đầu tiên của mã trùng và che mất lỗi S2.

**Bước 5. Cột kết luận.** J1 ghi `van_de`, J2:

```
=TEXTJOIN("; ";TRUE;IF(B2>1;"TRÙNG MÃ SIS";"");IF(B2=0;"CHỈ CÓ Ở LMS";"");IF(AND(B2=1;D2="");"THIẾU LỚP SIS";"");IF(AND(B2>=1;C2=0);"CHƯA CÓ Ở LMS";"");IF(AND(B2=1;C2=1;D2<>"";D2<>E2);"LỆCH LỚP";"");IF(AND(B2=1;C2=1;F2<>G2);"LỆCH NGÀY SINH";"");IF(AND(B2=1;C2=1;H2<>I2);"LỆCH TRẠNG THÁI";""))
```

K2: `=IF(J2="";"KHỚP";J2)`. Kéo cả hai cột xuống dòng 9.
- Kết quả: K2 và K4 = KHỚP; K8 = "THIẾU LỚP SIS; CHƯA CÓ Ở LMS". Đếm khớp: `=COUNTIF(K2:K9;"KHỚP")` = 2; tỷ lệ `=COUNTIF(K2:K9;"KHỚP")/COUNTA(A2:A9)` = 25%.

**Bước 6. Kiểm tra "Sạch" và "Sống".** Tạo trang `DanhMucLop` ghi 9A, 9B, 9C ở cột A. Ở L2: `=IF(AND(E2<>"";COUNTIF(DanhMucLop!A:A;E2)=0);"LỚP LMS NGOÀI DANH MỤC";"")` → L7 (HS_DEMO_16) báo lỗi. Ô P1 ghi ngày tham chiếu `=DATE(2026;12;16)`. Ở M2: `=IF(C2=1;$P$1-FILTER(DuLieu!$F:$F;DuLieu!$A:$A="LMS";DuLieu!$B:$B=A2);"")`, định dạng **Số**. Thêm N2: `=IF(AND(ISNUMBER(M2);M2>90;I2="Đang học");"SỐNG2: quá 90 ngày";"")`.
- Kết quả: M5 (HS_DEMO_14) = 102 và N5 báo SỐNG2. Các mã khác trên LMS là 8 ngày.

**Bước 7. Danh sách cần xác minh và nhật ký.** Lọc cột K khác "KHỚP" (**Dữ liệu → Tạo bộ lọc**). Với mỗi mã, ghi một dòng vào trang `NhatKy` theo mẫu: thời gian, người xử lý (chức danh/mã, ví dụ NV_HOSO_DEMO), mã, hệ thống – cột, trước, sau ("chờ xác minh"), căn cứ, người duyệt, trạng thái. Chỉ điền cột "sau" khi đã có hồ sơ gốc và người duyệt.

**Bước 8. Nháp lời văn (AI tùy chọn).** Chỉ dán bảng `DoiSoat` (mã giả, không tên) vào công cụ AI được phép, dùng câu lệnh `p-m13`. Đối chiếu bản nháp với cột K; AI đề xuất giá trị "đúng" nào thì gạch bỏ.

**Bước 9. Xác minh, sửa đúng thẩm quyền, duyệt.** Người quản lý hồ sơ đối chiếu hồ sơ gốc; PHT duyệt từng dòng nhật ký; người được phân quyền sửa trên hệ thống thật. Với lỗi đã vào **học bạ số**: sửa theo quy chế nội bộ phân quyền (TT 70/2026, Điều 22 khoản 6), trong thời hạn 10 ngày làm việc (khoản 8). Điều 22 khoản 9 quy định trách nhiệm trước pháp luật; mở bản chính thức để xem chủ thể cụ thể và mốc tính thời hạn.

Mẹo đếm 10 ngày làm việc để theo dõi nội bộ: `=WORKDAY(ngày_mốc;10)`. Ví dụ giả định mốc là thứ Tư 16/12/2026 và không có ngày nghỉ lễ xen giữa: `=WORKDAY(DATE(2026;12;16);10)` cho 30/12/2026. Mốc tính thật phải theo văn bản.

**SOP đối soát hằng tháng:**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Xuất SIS và LMS ra CSV, lưu bản gốc có khóa | Quản trị hệ thống | PHT | Ngày 1 hằng tháng |
| 2 | Chạy TRIM, đối soát, cột kết luận | Nhân viên hồ sơ | PHT | Ngày 2 |
| 3 | Lập danh sách cần xác minh, ghi nhật ký | Nhân viên hồ sơ | PHT | Ngày 2 |
| 4 | Đối chiếu hồ sơ gốc, hỏi GVCN | Nhân viên hồ sơ, GVCN | PHT | Trong 5 ngày làm việc |
| 5 | Duyệt từng dòng sửa | PHT | HT | Sau bước 4 |
| 6 | Sửa trên hệ thống thật đúng phân quyền; khóa tài khoản HS đã chuyển đi | Người được phân quyền | HT | Sau duyệt; lỗi học bạ số trong 10 ngày làm việc |
| 7 | Báo cáo tỷ lệ khớp và số lỗi theo khối | PHT | HT | Cuối tháng |

## 6. Thực hành có hướng dẫn

Phần A – Lab L05, làm sạch một bảng (20 phút). Mở Lab L05, bấm **Nạp dữ liệu mẫu**. Lab báo 9 dòng, phát hiện 7 lỗi; bốn thẻ số liệu hiện 9 / 2 / 5 / 0 (dòng dữ liệu, ô còn khoảng trắng thừa, lỗi cần xác minh, bước đã áp dụng).

1. Đọc bảng **Lỗi phát hiện trên bản làm việc**: HS_DEMO_01 khoảng trắng thừa ở mã và trạng thái; HS_DEMO_02 trùng ở dòng 3, 4; HS_DEMO_03 thiếu lớp; HS_DEMO_04 ngày "2026-12-05" sai định dạng; HS_DEMO_05 chuyên cần 105.
2. Bấm **Áp dụng thay đổi đã chọn** khi chưa nhập người xử lý: lab từ chối. Nhập `PHT_DEMO` rồi áp dụng. Thẻ số liệu thành 9 / 0 / 5 / 1.
3. Bấm **Hoàn tác bước gần nhất**, xem bảng **Log thay đổi** có thêm dòng "Hoàn tác". Áp dụng lại.
4. Bấm **Xuất CSV đã sạch**, **Xuất CSV ngoại lệ**, **Xuất log thay đổi**. Mở tệp đã sạch: vẫn đủ 9 dòng dữ liệu, có thêm cột `can_xac_minh`, `ly_do_xac_minh`. Tệp ngoại lệ có 5 dòng "Chờ xác minh".

Gắn mã quy tắc cho từng lỗi của L05: khoảng trắng → S1; trùng → S2; thiếu lớp → ĐỦ1; ngày sai → Đ1; chuyên cần 105 → Đ3.

Phần B – Đối soát hai nguồn (30 phút). Làm Bước 1–7 ở mục 5 với tệp `ds-tich-hop-gia-sis-lms`. Đối chiếu với Hình 1: khớp 2/8.

Phần C – Câu lệnh (10 phút). Mở prompt `p-m13`. Biến cần điền: *trường*, *hệ thống*, *ngày đối soát*, *danh mục lớp*, *ngưỡng ngày*, *bảng đối soát* (có ví dụ mã giả). Kiểm bản nháp theo bốn dòng "cách kiểm chứng" của prompt.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

> Đối soát SIS – LMS khối 9, ngày 16/12/2026: 8 mã, khớp 2/8 (25%). Cần xác minh 6 mã: HS_DEMO_12 lệch ngày sinh (Đ2); HS_DEMO_14 SIS chuyển đi nhưng LMS còn "đang học", 102 ngày chưa cập nhật (SỐNG1, SỐNG2) – đề nghị khóa tài khoản LMS sau khi xác minh; HS_DEMO_15 trùng mã trên SIS, hai dòng khác ngày sinh (S2) – không ghép, không xóa; HS_DEMO_16 lệch lớp, 9D ngoài danh mục (Đ2, S3); HS_DEMO_17 thiếu lớp và chưa có trên LMS (ĐỦ1); HS_DEMO_18 chỉ có trên LMS (Đ2). Bản gốc giữ nguyên; nhật ký 6 dòng chờ xác minh. Người duyệt: PHT.

Checklist:

- [ ] Trang `Goc` được bảo vệ, không bị sửa.
- [ ] Không dòng nào bị xóa; dòng trùng vẫn còn đủ.
- [ ] Chỉ TRIM được áp dụng tự động; mọi lỗi khác "chờ xác minh".
- [ ] Mỗi mã lệch có một dòng nhật ký với người xử lý và căn cứ.
- [ ] Tỷ lệ khớp ghi mẫu số (2/8).
- [ ] Không có họ tên, mã định danh cá nhân trong tệp và trong nội dung dán lên AI.
- [ ] Lỗi liên quan học bạ số có phiếu sửa sai sót, ghi thời hạn 10 ngày làm việc và người có thẩm quyền.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Tệp mẫu | 8 mã; KHỚP 2 (HS_DEMO_11, 13); tỷ lệ 25% |
| 2 | HS_DEMO_15 hai dòng SIS | B = 2; "TRÙNG MÃ SIS"; cột lớp, ngày sinh để trống; không ghép |
| 3 | HS_DEMO_17 | "THIẾU LỚP SIS; CHƯA CÓ Ở LMS" (hai vấn đề cùng hiện) |
| 4 | HS_DEMO_14, ngày tham chiếu 16/12/2026 | LỆCH TRẠNG THÁI; LMS 102 ngày; báo SỐNG2 |
| 5 | Sửa LMS của HS_DEMO_16 từ 9D thành 9C | HS_DEMO_16 thành KHỚP; tỷ lệ 3/8 = 37,5%; hết cảnh báo lớp ngoài danh mục |
| 6 | Thêm khoảng trắng " HS_DEMO_11" ở dòng LMS | Trước TRIM: HS_DEMO_11 thành CHƯA CÓ Ở LMS và xuất hiện thêm mã lạ; sau TRIM trở về KHỚP |
| 7 | Lab L05, áp dụng khi chưa nhập người xử lý | Bị từ chối |
| 8 | `=WORKDAY(DATE(2026;12;16);10)` | 30/12/2026 (ví dụ đếm, không phải mốc pháp lý) |

Cách phát hiện sai nhanh: nếu số mã ở cột A ít hơn 8, công thức UNIQUE đang chạy trên vùng thiếu dòng. Nếu HS_DEMO_15 hiện "KHỚP", bạn đang dùng VLOOKUP hoặc đã lỡ xóa một dòng trùng.

## 8. Vận dụng sáng tạo

### Mầm non
Dữ liệu trẻ gồm mã giả, nhóm/lớp theo độ tuổi, thông tin dị ứng và tiêm chủng. Thông tin sức khỏe là dữ liệu nhạy cảm (NĐ 356/2025, Điều 4); bảng đối soát chỉ cần cột "có ghi chú dị ứng: có/không", chi tiết nằm ở sổ y tế có phân quyền riêng. Học bạ số theo TT 70/2026 áp dụng cho cơ sở giáo dục phổ thông, không áp dụng cho mầm non; hồ sơ trẻ quản lý theo điều lệ trường mầm non và quy định hiện hành (cần kiểm tra văn bản).

### Tiểu học
Năm khối, nhiều lớp, mã giả chuẩn hóa một kiểu (ví dụ `HS_DEMO_` + số). Lỗi hay gặp là đảo ngày–tháng khi nhập từ giấy. Thêm quy tắc Đ1 kiểm tra năm sinh hợp lý theo khối (ví dụ khối 1 không có năm sinh ngoài khoảng trường thống nhất). Hồ sơ điện tử lập đúng thẩm quyền; không yêu cầu bỏ sổ giấy khi chưa rà quy định của từng loại hồ sơ.

### THCS
Tình huống chuyển đi – chuyển đến: học sinh chuyển đi phải được đổi trạng thái trên SIS, khóa tài khoản LMS và xử lý học bạ số theo quy chế. Đưa HS_DEMO_14 thành tình huống diễn tập: ai đổi trạng thái, ai khóa LMS, trong bao lâu. Không để học sinh đã chuyển đi còn xem được nhóm lớp.

### THPT
Dữ liệu lớp 12 dùng cho đăng ký thi và hồ sơ sau tốt nghiệp nên đòi hỏi Đúng và Sống cao nhất. Chạy đối soát hằng tuần trong tháng trước hạn đăng ký; mọi sửa đổi ngày sinh, lớp phải có hồ sơ gốc và người duyệt. Việc xác thực thông tin định danh thực hiện qua hệ thống và kênh được cấp có thẩm quyền triển khai theo Đề án 06; trường không tự truy vấn cơ sở dữ liệu dân cư.

Điều kiện khó khăn: không có Excel bản mới (thiếu FILTER, UNIQUE) thì sắp xếp theo mã, dùng COUNTIF đánh dấu trùng và so hai cột bằng `=IF(C2=D2;"";"LỆCH")` sau khi xếp hai bảng cạnh nhau theo mã. Không có máy: in hai danh sách cùng thứ tự mã, hai người dò song song, đánh dấu bằng ký hiệu ✓/≠/⚠ và ghi nhật ký giấy.

**Cảnh báo pháp lý:** TT 70/2026 về học bạ số yêu cầu quy chế nội bộ phân quyền (Điều 22 khoản 6), sửa sai sót trong thời hạn 10 ngày làm việc (khoản 8) và quy định trách nhiệm trước pháp luật (khoản 9); mở bản chính thức để xác định mốc tính và chủ thể. Đề án 06 (QĐ 06/QĐ-TTg) chỉ được mô tả; bài không truy vấn và không hướng dẫn tự tích hợp cơ sở dữ liệu quốc gia. TT 42/2021 quy định về cơ sở dữ liệu giáo dục và đào tạo; cần kiểm tra văn bản sửa đổi trước khi áp dụng chi tiết. Xử lý dữ liệu cá nhân theo nguyên tắc của Luật 91/2025 (Điều 3); phân quyền, giới hạn truy cập theo NĐ 356/2025 (Điều 4 khoản 2). Các trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo khối/lớp, không xếp hạng cá nhân; lần đối soát đầu tiên là baseline): tỷ lệ mã khớp giữa SIS và LMS có mẫu số; số lỗi trùng mã; số ô bắt buộc còn trống; số ngày làm việc trung bình từ phát hiện đến xác minh xong; số tài khoản LMS của học sinh đã chuyển đi chưa khóa. Mục tiêu ví dụ: sau 3 tháng, không còn tài khoản LMS của học sinh đã chuyển đi và tỷ lệ khớp tăng rõ so với baseline. Không hứa trước kết quả.

## 9. Hướng dẫn lại

Workshop 90 phút cho nhân viên hồ sơ, quản trị hệ thống và GVCN (người học tự bấm, người hướng dẫn hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–10 | Mở đầu: kể tình huống học sinh đã chuyển đi vẫn nhận bài trên LMS | "Lỗi này thuộc nhóm nào: Đúng, Đủ, Sạch hay Sống?" |
| 10–25 | Bản chất: bốn phẩm chất, bộ 9 quy tắc, "nhập một lần, dùng nhiều nơi"; Đề án 06 chỉ mô tả | "Lỗi nào được tự sửa? Vì sao chỉ có một?" |
| 25–45 | Demo: Lab L05 nạp mẫu, áp dụng TRIM, hoàn tác, xuất log | "Log ghi những gì? Thiếu người xử lý thì sao?" |
| 45–80 | Thực hành theo nhóm 3 người: đối soát tệp SIS – LMS, cột kết luận, nhật ký 6 dòng; chạy ca kiểm thử 5 và 6 | "HS_DEMO_15 xử lý thế nào? Ai quyết?" |
| 80–90 | Chốt: SOP hằng tháng, quy chế phân quyền học bạ số, phiếu sửa sai sót | "Sai sót học bạ số sửa trong bao lâu? Ai chịu trách nhiệm?" |

Hoạt động đồng đẳng: nhóm đổi nhật ký cho nhau, tìm dòng nào điền cột "sau" mà chưa có căn cứ. Hỗ trợ 1:1 cho người chưa quen hàm FILTER: dùng cách sắp xếp hai bảng cạnh nhau theo mã (mục 8), làm cùng 2 mã đầu rồi để họ tự làm 6 mã còn lại.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi. Minh chứng nộp vào **P4**: tệp CSV trước/sau (bản gốc và trang `DoiSoat`), log xuất từ Lab L05, nhật ký chỉnh sửa 6 dòng, một phiếu sửa sai sót học bạ số đã điền (dữ liệu giả), dự thảo điều khoản phân quyền trong quy chế nội bộ.

Hành động tiếp theo: trong 30 ngày, chạy đối soát thật một lần trên tài khoản công vụ được phân quyền (không dùng AI công cộng), ghi tỷ lệ khớp làm baseline và trình HT danh sách tài khoản cần khóa.
