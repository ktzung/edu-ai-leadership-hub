---
id: tool-t02-bang-tinh-du-lieu-sach
kind: tool
code: T02
title: Excel và Google Sheets – từ bảng lộn xộn đến dữ liệu sạch
summary: Bảng tham gia câu lạc bộ có khoảng trắng thừa, lớp viết lẫn hoa thường, dòng trùng, ô trống và số vượt kế hoạch. Bài này dùng TRIM, xác thực dữ liệu, bộ lọc, bảng tổng hợp, biểu đồ và xuất CSV UTF-8 để có bảng sạch, có nhật ký và mẫu số rõ ràng.
levels: [MN, TH, THCS, THPT]
roles: [PHT, TTCM, GV, NV]
proficiency: thanh-thao
objectives:
  - Viết đúng cú pháp (cả dấu ; và ,) công thức TRIM, UPPER, COUNTIF và cột kiểm tra lỗi trên bản sao, giữ nguyên bản gốc
  - Đặt xác thực dữ liệu cho cột lớp và cột số buổi, phát hiện được 4 dòng ngoại lệ trong dữ liệu mẫu
  - Lập bảng tổng hợp và biểu đồ có mẫu số (66/80 = 82,5%), xuất CSV UTF-8 mở lại không lỗi dấu tiếng Việt
prerequisites:
  - Biết mở tệp, chọn ô, kéo công thức xuống trong bảng tính
  - Tài khoản công vụ (Google Workspace hoặc Microsoft 365) hoặc Excel cài trên máy; không bắt buộc nếu chỉ làm Lab L05
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b4
labIds: [L05, L09]
promptIds: [p-t02]
resourceIds: [ds-t02-cau-lac-bo, tpl-t02-checklist-du-lieu-sach, ds-hs-demo-loi]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền, giới hạn truy cập
keywords: [excel, google sheets, trang tính, trim, khoảng trắng, xác thực dữ liệu, data validation, pivot, bảng tổng hợp, bộ lọc, biểu đồ, csv utf-8, lỗi font, trùng mã, làm sạch dữ liệu]
assessment:
  rubric:
    - criterion: Bảo toàn và truy vết
      levels:
        - Sửa thẳng vào bản gốc, không ghi lại
        - Có bản sao nhưng không ghi nhật ký thay đổi
        - Bản gốc nguyên vẹn, nhật ký ghi dòng, trước/sau, người xử lý
        - Như mức 2, ngoại lệ có người được hỏi và hạn xác minh
    - criterion: Công thức và xác thực
      levels:
        - Không dùng công thức, sửa tay từng ô
        - Có công thức nhưng sai dấu phân cách hoặc báo sai dòng
        - Cột kiểm tra bắt đủ 4 dòng ngoại lệ, xác thực chặn nhập sai mới
        - Như mức 2, giải thích được vì sao ô trống không phải 0
    - criterion: Tổng hợp và trình bày
      levels:
        - Không có tổng hợp
        - Có tổng hợp nhưng tính cả dòng lỗi hoặc thiếu mẫu số
        - Bảng tổng hợp và biểu đồ chỉ dùng dòng hợp lệ, ghi mẫu số
        - Như mức 2, ghi chú nhóm mẫu nhỏ và xuất CSV UTF-8 kiểm tra lại được
  questions:
    - q: Công thức =IF(E2>F2,"VƯỢT","") báo lỗi khi gõ vào Google Trang tính đặt ngôn ngữ Việt Nam. Nguyên nhân thường gặp?
      options:
        - Hàm IF không có trong Trang tính
        - Phải viết hoa toàn bộ tên cột
        - Thiết lập Việt Nam dùng dấu ; để phân cách đối số, cần viết =IF(E2>F2;"VƯỢT";"")
      answer: 2
      explain: Khi dấu thập phân là dấu phẩy (Việt Nam), đối số trong công thức phân cách bằng dấu chấm phẩy. Đổi thiết lập ngôn ngữ thì đổi dấu theo.
    - q: HS_DEMO_18 để trống số buổi tham gia. Khi tổng hợp nên làm gì?
      options:
        - Đưa vào danh sách ngoại lệ, không tính vào mẫu số, hỏi lại người nhập
        - Điền 0 cho đủ bảng
        - Điền số trung bình của lớp
      answer: 0
      explain: Ô trống là chưa có dữ liệu, không phải tham gia 0 buổi. Điền 0 hoặc trung bình đều là bịa số.
    - q: Mở tệp CSV bằng cách nhấp đúp trong Excel thấy chữ "Cá»" thay cho "Cờ". Cách sửa?
      options:
        - Gõ lại toàn bộ tên câu lạc bộ
        - Dùng Dữ liệu → Từ Văn bản/CSV, chọn nguồn gốc tệp 65001 Unicode (UTF-8)
        - Đổi phông chữ sang Times New Roman
      answer: 1
      explain: Lỗi do Excel đọc tệp theo bảng mã khác. Nhập qua trình nhập dữ liệu và chọn UTF-8 thì hiện đúng dấu; khi lưu chọn kiểu CSV UTF-8.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn dữ liệu giáo dục
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ trưởng tổ C của **Trường Minh Họa** (trường giả lập) gửi PHT bảng tham gia câu lạc bộ học kỳ I của khối 7 và 8. Bảng có 12 dòng (tài nguyên `ds-t02-cau-lac-bo`, dữ liệu giả lập). PHT dùng bảng tính tính ngay "tỷ lệ tham gia" và được con số lạ. Lý do:

- `" HS_DEMO_11 "` có khoảng trắng ở hai đầu, hàm đếm coi là mã khác.
- Lớp "7a" và "7A" bị tách làm hai nhóm.
- "Đọc  sách" (hai dấu cách) thành một câu lạc bộ thứ tư.
- HS_DEMO_13 xuất hiện hai lần, bị cộng đôi.
- HS_DEMO_14 thiếu lớp; HS_DEMO_15 tham gia 12 trên 10 buổi kế hoạch; HS_DEMO_18 để trống số buổi.

Hệ quả nếu dùng ngay: báo cáo sai, ô trống bị hiểu là 0 buổi, câu lạc bộ Bóng rổ bị đánh giá thấp dù thực chất chưa đủ dữ liệu. Tệp gửi qua lại còn bị lỗi dấu tiếng Việt khi mở bằng máy khác.

Bài đi qua ba lớp: **hiểu công nghệ** (bảng tính hiểu dữ liệu thế nào, vì sao có dấu `;`/`,`, CSV và bảng mã), **thao tác** (TRIM, xác thực, lọc, bảng tổng hợp, biểu đồ, CSV UTF-8) và **tạo sản phẩm** (bộ "Dữ liệu sạch": bảng sạch, danh sách ngoại lệ, nhật ký, bảng tổng hợp có mẫu số).

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** Bảng tính so sánh từng ký tự. Với người, "7a" và "7A" là một lớp; với máy, đó là hai chuỗi khác nhau. Dấu cách thừa cũng là ký tự. Làm sạch dữ liệu là đưa mọi giá trị cùng nghĩa về **một cách viết**, và tách riêng những ô máy không được tự quyết.

Ẩn dụ: trước khi nấu, phải nhặt rau. Rau dập thì bỏ ra rổ riêng để hỏi người bán, không giấu vào nồi. Rổ riêng đó là **danh sách ngoại lệ**.

| Thuật ngữ | Nghĩa | Hay nhầm với |
|---|---|---|
| TRIM | Hàm bỏ dấu cách ở đầu, cuối và gộp nhiều dấu cách giữa chữ thành một | Xóa mọi dấu cách |
| Xác thực dữ liệu (Data validation) | Quy tắc chặn nhập sai từ nay về sau | Sửa dữ liệu đã có |
| Bộ lọc (Filter) | Ẩn tạm các dòng không khớp điều kiện | Xóa dòng |
| Bảng tổng hợp (Pivot table) | Bảng đếm/cộng tự động theo nhóm | Bảng gõ tay |
| CSV UTF-8 | Tệp chữ thuần, các cột cách nhau bằng dấu phẩy, mã hóa giữ được dấu tiếng Việt | Tệp .xlsx |
| Ô trống | Chưa có dữ liệu | Số 0 |

**Dấu phân cách công thức.** Google Trang tính đặt ngôn ngữ (Tệp → Cài đặt → Ngôn ngữ) Việt Nam dùng dấu phẩy làm dấu thập phân, nên đối số cách nhau bằng `;`: `=IF(E2>F2;"VƯỢT";"")`. Đặt Hoa Kỳ thì dùng `,`: `=IF(E2>F2,"VƯỢT","")`. Excel lấy theo thiết lập vùng của hệ điều hành. Trong bài, công thức ghi dạng `;` trước, dạng `,` sau.

Ví dụ đúng: giữ trang `Goc`, tạo cột `ma_sach =TRIM(A2)`, đánh dấu dòng trùng để xác minh. Phản ví dụ: bấm "Xóa bản sao" ngay trên bản gốc, điền 0 vào ô trống "cho đủ".

Bảng chứa mã học sinh là dữ liệu cá nhân (dù ở đây là mã giả): chỉ xử lý đúng mục đích (Luật 91/2025, Điều 3), lưu nơi có phân quyền (NĐ 356/2025, Điều 4 khoản 2).

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) những ô nào sẽ đổi sau khi dùng TRIM/UPPER? (b) dòng nào phải vào danh sách ngoại lệ chứ không được tự sửa? (c) bước số mấy chặn được lỗi nhập mới?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t02-fig1-t t02-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t02-fig1-t">Mockup bảng tính dữ liệu câu lạc bộ có cột kiểm tra, đánh số theo bước</title>
<desc id="t02-fig1-d">Thanh menu giản lược gồm Dữ liệu và Chèn. Số 1 ở cột phụ ma_sach dùng TRIM. Số 2 ở menu Dữ liệu, mục Xác thực dữ liệu. Số 3 ở nút bộ lọc trên cột kiem_tra. Số 4 ở mục Chèn bảng tổng hợp, số 5 ở mục Chèn biểu đồ, số 6 ở Tải xuống CSV. Bảng hiện 6 dòng: HS_DEMO_11 có khoảng trắng, 7a viết thường, dòng HS_DEMO_13 thứ hai báo TRÙNG MÃ, HS_DEMO_14 báo THIẾU LỚP, HS_DEMO_15 báo VƯỢT KẾ HOẠCH, HS_DEMO_18 báo THIẾU SỐ BUỔI.</desc>
<style>.f{fill:#fff;stroke:#1f3a5f}.h{fill:#eef3f8;stroke:#1f3a5f}.e{fill:#fdecea;stroke:#a33}.k{fill:#e6f4f1;stroke:#0f766e}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.c{fill:#b45309}</style>
<rect x="5" y="5" width="710" height="290" rx="8" class="h"/>
<text x="20" y="28" class="b">Tệp   Chỉnh sửa   Chèn   Dữ liệu   Công cụ</text>
<circle cx="250" cy="24" r="10" class="c"/><text x="246" y="28" class="n">2</text>
<text x="270" y="28" class="t">Dữ liệu → Xác thực dữ liệu</text>
<circle cx="440" cy="24" r="10" class="c"/><text x="436" y="28" class="n">4</text>
<text x="456" y="28" class="t">Chèn → Bảng tổng hợp</text>
<circle cx="610" cy="24" r="10" class="c"/><text x="606" y="28" class="n">5</text>
<text x="626" y="28" class="t">Biểu đồ</text>
<rect x="15" y="42" width="690" height="24" class="h"/>
<text x="22" y="59" class="b">ma_hs</text><text x="140" y="59" class="b">lop</text><text x="190" y="59" class="b">cau_lac_bo</text><text x="290" y="59" class="b">TG</text><text x="325" y="59" class="b">KH</text><text x="365" y="59" class="b">ma_sach</text><text x="480" y="59" class="b">kiem_tra ▾</text>
<circle cx="415" cy="54" r="10" class="c"/><text x="411" y="58" class="n">1</text>
<circle cx="580" cy="54" r="10" class="c"/><text x="576" y="58" class="n">3</text>
<rect x="15" y="66" width="690" height="22" class="f"/><text x="22" y="82" class="t">␣HS_DEMO_11␣</text><text x="140" y="82" class="t">7A</text><text x="190" y="82" class="t">Cờ vua</text><text x="290" y="82" class="t">8</text><text x="325" y="82" class="t">10</text><text x="365" y="82" class="t">HS_DEMO_11</text>
<rect x="15" y="88" width="690" height="22" class="f"/><text x="22" y="104" class="t">HS_DEMO_12</text><text x="140" y="104" class="t">7a → 7A</text><text x="190" y="104" class="t">Cờ vua</text><text x="290" y="104" class="t">10</text><text x="325" y="104" class="t">10</text><text x="365" y="104" class="t">HS_DEMO_12</text>
<rect x="15" y="110" width="690" height="22" class="e"/><text x="22" y="126" class="t">HS_DEMO_13</text><text x="140" y="126" class="t">7A</text><text x="190" y="126" class="t">Đọc sách</text><text x="290" y="126" class="t">9</text><text x="325" y="126" class="t">10</text><text x="365" y="126" class="t">HS_DEMO_13</text><text x="480" y="126" class="b">TRÙNG MÃ</text>
<rect x="15" y="132" width="690" height="22" class="e"/><text x="22" y="148" class="t">HS_DEMO_14</text><text x="140" y="148" class="t">(trống)</text><text x="190" y="148" class="t">Bóng rổ</text><text x="290" y="148" class="t">6</text><text x="325" y="148" class="t">10</text><text x="365" y="148" class="t">HS_DEMO_14</text><text x="480" y="148" class="b">THIẾU LỚP</text>
<rect x="15" y="154" width="690" height="22" class="e"/><text x="22" y="170" class="t">HS_DEMO_15</text><text x="140" y="170" class="t">8B</text><text x="190" y="170" class="t">Bóng rổ</text><text x="290" y="170" class="t">12</text><text x="325" y="170" class="t">10</text><text x="365" y="170" class="t">HS_DEMO_15</text><text x="480" y="170" class="b">VƯỢT KẾ HOẠCH</text>
<rect x="15" y="176" width="690" height="22" class="e"/><text x="22" y="192" class="t">HS_DEMO_18</text><text x="140" y="192" class="t">8C</text><text x="190" y="192" class="t">Bóng rổ</text><text x="290" y="192" class="t">(trống)</text><text x="325" y="192" class="t">10</text><text x="365" y="192" class="t">HS_DEMO_18</text><text x="480" y="192" class="b">THIẾU SỐ BUỔI</text>
<rect x="15" y="212" width="330" height="70" rx="6" class="k"/><text x="25" y="234" class="b">Tổng hợp (chỉ dòng hợp lệ)</text><text x="25" y="254" class="t">8 dòng · 66/80 buổi = 82,5%</text><text x="25" y="272" class="t">Ngoại lệ: 3 · Trùng: 1 · Gốc: 12</text>
<rect x="365" y="212" width="340" height="70" rx="6" class="f"/>
<circle cx="385" cy="240" r="10" class="c"/><text x="381" y="244" class="n">6</text>
<text x="402" y="244" class="t">Tệp → Tải xuống → CSV (UTF-8)</text>
<text x="380" y="270" class="t">Khung đỏ nhạt và chữ in đậm = ngoại lệ</text>
</svg>
<figcaption>Hình 1. Bảng tính câu lạc bộ có cột ma_sach và kiem_tra, đánh số theo bước 1–6 ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập, chỉ hiện 6/12 dòng).</figcaption>
</figure>

Đáp án: (a) HS_DEMO_11 (khoảng trắng), 7a → 7A, và "Đọc  sách" ở dòng HS_DEMO_17 (không hiện trong hình); (b) bốn dòng khung đỏ; (c) bước 2, xác thực dữ liệu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: công thức + xác thực + pivot | Làm theo mục 5 | Có sẵn trong bộ văn phòng của trường; gói cụ thể kiểm tra trang chính thức | Trình duyệt hoặc Excel cài trên máy, làm được ngoại tuyến với Excel | Cần biết cú pháp | **Mặc định** |
| Lab L05 trong website | Phát hiện lỗi, TRIM, hoàn tác, xuất log | Miễn phí, chạy trong trình duyệt, không gửi dữ liệu đi | Mọi máy có trình duyệt | Chỉ dùng dữ liệu mẫu hoặc CSV tự dán | Luyện tập trước khi làm tệp thật |
| AI chat | Viết công thức từ mô tả cột (prompt `p-t02`), không dán dữ liệu | Miễn phí/trả phí tùy dịch vụ | Cần mạng | Có thể viết sai dấu phân cách hoặc hàm không có | Khi bí công thức |
| AI tích hợp trong bảng tính / AI Agent | Gợi ý công thức, tóm tắt bảng | Tùy gói, do quản trị viên bật | Tùy tài khoản | Có thể đọc toàn bộ bảng đang mở | Chỉ với dữ liệu giả hoặc khi trường đã cho phép |
| Phần mềm quản lý trường | Xuất báo cáo có sẵn | Theo hợp đồng | Theo phân quyền | Không sửa được lỗi do người nhập | Khi số liệu gốc đã nằm trong hệ thống |

Khác biệt cần biết giữa hai sản phẩm:

| Việc | Google Trang tính | Excel (365/cài máy) |
|---|---|---|
| Cắt khoảng trắng nhanh | Dữ liệu → Dọn dẹp dữ liệu → Cắt khoảng trắng | Dùng hàm TRIM; lưu ý TRIM không bỏ dấu cách không ngắt (CHAR(160)) |
| Xác thực | Dữ liệu → Xác thực dữ liệu | Dữ liệu → Xác thực Dữ liệu; có "Khoanh tròn Dữ liệu Không hợp lệ" |
| Bảng tổng hợp | Chèn → Bảng tổng hợp | Chèn → PivotTable |
| Xuất CSV | Tệp → Tải xuống → .csv (UTF-8) | Tệp → Lưu thành → CSV UTF-8 (Phân tách bằng dấu phẩy) |

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Windows 10/11 hoặc macOS; Google Trang tính trên Chrome/Edge/Firefox/Safari; Excel bản cài máy hoặc bản web |
| Tài khoản cần có | Tài khoản công vụ để lưu tệp trong thư mục có phân quyền; Excel cài máy làm được không cần tài khoản trực tuyến |
| Miễn phí/trả phí | Tùy gói trường được cấp; kiểm tra trang chính thức tại thời điểm dùng |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên menu theo hiểu biết chung về giao diện tiếng Việt; chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 0. Nhập CSV đúng bảng mã.** Tải `ds-t02-cau-lac-bo`. Trang tính: **Tệp → Nhập → Tải lên** → chọn tệp. Excel: **Dữ liệu → Từ Văn bản/CSV** → chọn **Nguồn gốc tệp: 65001: Unicode (UTF-8)**, **Dấu tách: Dấu phẩy** → **Tải**. Đổi tên trang thành `Goc`, nhân bản thành `LamSach`.
- Kết quả: 12 dòng dữ liệu, chữ "Cờ vua", "Đọc sách" hiện đúng dấu.
- Lỗi thường gặp: nhấp đúp tệp CSV trong Excel, chữ thành "Cá»" hoặc mọi cột dồn vào cột A. Cách sửa: đóng, nhập lại bằng **Từ Văn bản/CSV**.

**Bước 1. Cột phụ làm sạch (①).** Trong `LamSach` thêm tiêu đề G1 `ma_sach`, H1 `lop_sach`, I1 `clb_sach`. Gõ ở dòng 2 rồi kéo xuống dòng 13:

```
G2  =TRIM(A2)
H2  =UPPER(TRIM(B2))
I2  =TRIM(D2)
```

- Kết quả: G2 là `HS_DEMO_11`, H3 là `7A`, I9 là `Đọc sách`.
- Lỗi thường gặp: ghi đè công thức lên cột gốc, tạo tham chiếu vòng. Cách sửa: luôn ghi ra cột mới. Nếu cần thay cột gốc, sao chép cột phụ rồi **Dán đặc biệt → Chỉ giá trị**, ghi vào nhật ký.

**Bước 2. Cột kiểm tra lỗi.** J1 `kiem_tra`, J2 rồi kéo xuống:

```
Dạng ; (ngôn ngữ Việt Nam):
=IF(H2="";"THIẾU LỚP";IF(E2="";"THIẾU SỐ BUỔI";IF(E2>F2;"VƯỢT KẾ HOẠCH";IF(COUNTIF(G$2:G2;G2)>1;"TRÙNG MÃ";""))))
Dạng , (ngôn ngữ Hoa Kỳ):
=IF(H2="","THIẾU LỚP",IF(E2="","THIẾU SỐ BUỔI",IF(E2>F2,"VƯỢT KẾ HOẠCH",IF(COUNTIF(G$2:G2,G2)>1,"TRÙNG MÃ",""))))
```

`G$2:G2` là vùng mở rộng dần khi kéo xuống, nên chỉ lần xuất hiện thứ hai bị đánh dấu.
- Kết quả: J5 TRÙNG MÃ, J6 THIẾU LỚP, J7 VƯỢT KẾ HOẠCH, J10 THIẾU SỐ BUỔI; các ô khác rỗng.
- Lỗi thường gặp: báo "#ERROR!" hoặc "Công thức có lỗi". Cách sửa: đổi `;` ↔ `,` cho khớp thiết lập ngôn ngữ.

**Bước 3. Xác thực dữ liệu cho lần nhập sau (②).** Tạo trang `DanhMuc`, A2:A5 ghi 7A, 7B, 8B, 8C. Chọn B2:B100 → **Dữ liệu → Xác thực dữ liệu** → **Trình đơn thả xuống (từ một dải ô)** → `DanhMuc!A2:A5` → **Từ chối dữ liệu nhập**. Chọn E2:E100 → tiêu chí **Công thức tùy chỉnh**:

```
=AND(ISNUMBER(E2);E2>=0;E2<=F2)      (dạng ;)
=AND(ISNUMBER(E2),E2>=0,E2<=F2)      (dạng ,)
```

Excel: **Dữ liệu → Xác thực Dữ liệu → Cho phép: Danh sách** (nguồn `=DanhMuc!$A$2:$A$5`) và **Tùy chỉnh** cho cột E.
- Kết quả: gõ "9A" hay 12 buổi bị từ chối. Dữ liệu cũ sai được đánh dấu (Trang tính hiện tam giác đỏ; Excel dùng **Khoanh tròn Dữ liệu Không hợp lệ**).
- Lỗi thường gặp: nghĩ xác thực đã sửa dữ liệu cũ. Nó chỉ chặn và đánh dấu; sửa vẫn theo Bước 4.

**Bước 4. Lọc ngoại lệ (③).** Chọn dòng tiêu đề → **Dữ liệu → Tạo bộ lọc** (Excel: **Dữ liệu → Bộ lọc**, hoặc Ctrl+Shift+L). Ở cột `kiem_tra`, bỏ chọn **(Trống)**.
- Kết quả: còn 4 dòng. Chép sang trang `NgoaiLe`, ghi người cần hỏi và hạn. Dòng TRÙNG MÃ: đối chiếu thấy giống hệt dòng trên thì ghi nhật ký "loại dòng 5 – trùng hoàn toàn"; nếu khác nội dung thì hỏi lại tổ trưởng.
- Lỗi thường gặp: dùng **Xóa bản sao** (Trang tính) hoặc **Loại bỏ Trùng lặp** (Excel) ngay, mất dấu vết. Cách sửa: chỉ dùng sau khi đã đánh dấu và ghi log.

**Bước 5. Bảng tổng hợp (④).** Chọn A1:J13 → **Chèn → Bảng tổng hợp** → trang mới. **Hàng**: `clb_sach`; **Cột**: `khoi`; **Giá trị**: SUM `buoi_tham_gia`, SUM `buoi_ke_hoach`, COUNTA `ma_sach`; **Bộ lọc**: `kiem_tra` chỉ chọn (Trống). Thêm **Trường được tính** `=SUM(buoi_tham_gia)/SUM(buoi_ke_hoach)`. Excel: **Chèn → PivotTable**, thêm trường tính ở **Phân tích PivotTable → Trường, Mục và Tập hợp → Trường Được tính** với `=buoi_tham_gia/buoi_ke_hoach`.
- Kết quả: tổng 66/80 = 82,5% trên 8 dòng.
- Lỗi thường gặp: quên bộ lọc, tổng thành 93/120 vì cộng cả dòng lỗi (ô trống tính như 0). Cách sửa: kiểm tra số dòng COUNTA = 8.

**Bước 6. Biểu đồ (⑤).** Từ bảng tổng hợp, chọn cột câu lạc bộ và tỷ lệ tổng → **Chèn → Biểu đồ → Biểu đồ cột**. Sửa nhãn trục thành "Cờ vua (n=4)", "Đọc sách (n=3)", "Bóng rổ (n=1)".
- Lỗi thường gặp: biểu đồ bỏ mất n, người xem tưởng Bóng rổ và Đọc sách "ngang nhau 80%". Cách sửa: luôn ghi n trong nhãn.

**Bước 7. Xuất CSV UTF-8 (⑥).** Trang tính: mở trang `LamSach` → **Tệp → Tải xuống → Giá trị được phân tách bằng dấu phẩy (.csv)** (chỉ xuất trang đang mở). Excel: **Tệp → Lưu thành → CSV UTF-8 (Phân tách bằng dấu phẩy) (*.csv)**.
- Kết quả: mở lại bằng Bước 0, chữ có dấu đúng, 12 dòng và các cột phụ còn đủ.
- Lỗi thường gặp: chọn "CSV (Phân tách bằng dấu phẩy)" không có chữ UTF-8 trong Excel, mất dấu. Cách sửa: chọn đúng mục có "UTF-8".

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: bộ "Dữ liệu sạch".**

Đầu vào: `ds-t02-cau-lac-bo` (CSV), checklist in `tpl-t02-checklist-du-lieu-sach`, prompt `p-t02` (biến: *công cụ*, *dấu phân cách*, *mô tả cột*, *quy tắc*).

1. Khởi động bằng **Lab L05**: nạp CSV mẫu HS_DEMO của lab, nhập người xử lý, xem trước TRIM, áp dụng, hoàn tác một bước, xuất log. Chú ý lab không tự đoán lớp hay ngày.
2. Làm lại các bước 0–7 với `ds-t02-cau-lac-bo` trên bảng tính.
3. Nếu kẹt công thức, điền prompt `p-t02` chỉ với tên cột và quy tắc, dán kết quả vào bản sao và chạy thử bốn ca.
4. Điền nhật ký thay đổi trong checklist (ít nhất 4 dòng: TRIM mã, UPPER lớp, TRIM tên CLB, loại dòng trùng).
5. Mở **Lab L09** đọc một bảng chỉ số có mẫu số để so cách trình bày với bảng tổng hợp của mình.

Sản phẩm nộp: tệp bảng tính (trang `Goc`, `LamSach`, `NgoaiLe`, `TongHop`, biểu đồ), CSV UTF-8 xuất lại, checklist đã đánh dấu.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (bảng tổng hợp chỉ dòng hợp lệ):

| Câu lạc bộ | Khối 7 | Khối 8 | Tổng |
|---|---|---|---|
| Bóng rổ | 8/10 (1 dòng) | — (0 dòng hợp lệ) | 8/10 = 80% · n=1, mẫu nhỏ |
| Cờ vua | 27/30 (3) | 7/10 (1) | 34/40 = 85% · n=4 |
| Đọc sách | 9/10 (1) | 15/20 (2) | 24/30 = 80% · n=3 |
| Tổng | 44/50 = 88% | 22/30 = 73,3% | **66/80 = 82,5% · n=8** |

Ghi chú bắt buộc: 3 ngoại lệ đều thuộc Bóng rổ (HS_DEMO_14, 15, 18) nên chưa kết luận về câu lạc bộ này.

Checklist:

- [ ] Trang `Goc` còn đúng 12 dòng, không bị sửa.
- [ ] 8 hợp lệ + 3 ngoại lệ + 1 trùng = 12.
- [ ] Không ô trống nào bị thay bằng 0.
- [ ] Công thức chạy đúng với dấu phân cách của máy mình.
- [ ] Bảng tổng hợp có mẫu số và n cho từng nhóm.
- [ ] CSV mở lại đúng dấu tiếng Việt.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu | 4 dòng có nhãn: J5, J6, J7, J10 |
| 2 | Gõ "9A" vào cột lớp | Bị từ chối (xác thực) |
| 3 | Gõ 11 vào E8 (kế hoạch 10) | Bị từ chối; nếu dán đè, J8 báo VƯỢT KẾ HOẠCH |
| 4 | Bỏ bộ lọc `kiem_tra` trong pivot | Tổng sai thành 93/120; bật lại phải về 66/80 |
| 5 | Sửa E10 thành 7 sau khi hỏi lại | J10 rỗng; tổng thành 73/90 = 81,1%, n=9 |

Cách phát hiện sai nhanh: so COUNTA của bảng tổng hợp với số dòng có `kiem_tra` rỗng; lệch nhau là bộ lọc chưa đúng.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: Phòng gửi biểu mẫu CSV dùng dấu `;` thay dấu phẩy. Khi nhập, chọn dấu tách "Dấu chấm phẩy"; khi xuất lại, kiểm tra Phòng yêu cầu dấu nào.

### Mầm non
Bảng suất ăn bán trú theo nhóm/lớp độ tuổi: cột ngày, nhóm, số trẻ đăng ký, số trẻ có mặt. Kiểm tra "có mặt ≤ đăng ký", ngày đúng định dạng. Thông tin dị ứng, sức khỏe của trẻ không đưa vào bảng chia sẻ chung.

### Tiểu học
Bảng mượn sách thư viện theo lớp 1–5. Mã sách viết lẫn hoa thường dùng UPPER(TRIM()). Không dùng bảng này để xếp loại học sinh.

### THCS
Bảng điểm danh câu lạc bộ như bài mẫu. Khi lập bảng tổng hợp theo lớp, nhóm dưới 5 học sinh không công bố số riêng (cách làm của Lab L09).

### THPT
Bảng đăng ký môn học lựa chọn: kiểm tra mỗi mã học sinh đăng ký đúng số môn theo kế hoạch của trường, không trùng tổ hợp. Danh sách đăng ký là dữ liệu cá nhân, chỉ chia sẻ cho người phụ trách xếp lớp.

**Phương án ngoại tuyến và bản in:** Excel cài máy làm được toàn bộ bước 0–7 không cần mạng; Lab L05 chạy trong trình duyệt không gửi dữ liệu đi. Khi không có máy, in checklist `tpl-t02-checklist-du-lieu-sach`, rà bảng in bằng bút đỏ theo 6 loại lỗi, ghi nhật ký tay rồi nhập một lần.

**Cảnh báo pháp lý:** dữ liệu học sinh chỉ xử lý đúng mục đích đã nêu (Luật 91/2025, Điều 3); tệp có mã học sinh lưu ở thư mục có phân quyền, giới hạn truy cập (NĐ 356/2025, Điều 4 khoản 2). Không dán bảng dữ liệu thật lên công cụ AI công cộng. Các trích dẫn này chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): số lỗi phát hiện trước khi gửi báo cáo (baseline: tệp gửi tháng trước); thời gian làm sạch một tệp (phút); số lần cấp trên trả tệp vì lỗi định dạng hoặc lỗi dấu.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM hoặc nhân viên phụ trách dữ liệu hướng dẫn đồng nghiệp:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng gốc, cho đoán "có mấy câu lạc bộ" (máy đếm 4, thực tế 3) | "Vì sao máy đếm 4?" |
| 5–12 | Bước 0: nhập CSV đúng UTF-8, thử nhấp đúp để thấy lỗi dấu | "Chọn bảng mã nào?" |
| 12–22 | Bước 1–2: cột phụ và cột kiểm tra; mỗi người tự gõ, đổi `;`/`,` khi lỗi | "Dòng nào bị đánh dấu, vì sao?" |
| 22–30 | Bước 3–4: xác thực và lọc ngoại lệ | "Ô trống có phải 0 không?" |
| 30–40 | Bước 5–6: pivot, biểu đồ có n | "Vì sao chưa kết luận về Bóng rổ?" |
| 40–45 | Xuất CSV, đối chiếu checklist | "Kiểm tra gì trước khi gửi?" |

Hoạt động đồng đẳng: hai người đổi tệp, người kia chạy 5 ca kiểm thử ở mục 7 trên tệp của bạn. Hỗ trợ 1:1: người chưa quen công thức chỉ làm Bước 1 và Bước 4 bằng menu Dọn dẹp dữ liệu và bộ lọc, sau đó mới thêm cột kiểm tra.

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P4**: ảnh trang `TongHop` có mẫu số, danh sách ngoại lệ, nhật ký thay đổi, tệp CSV UTF-8 xuất lại (dữ liệu giả).

Hành động tiếp theo: chọn một bảng thật của tổ (đã bỏ cột họ tên, chỉ giữ mã), chạy cột kiểm tra và đếm lỗi trước khi gửi; ghi số lỗi làm baseline cho tháng sau.
