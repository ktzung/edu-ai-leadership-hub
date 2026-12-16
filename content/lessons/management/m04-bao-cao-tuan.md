---
id: pb-m04-bao-cao-tuan
kind: playbook
code: M04
title: Báo cáo tuần không nhập lại
summary: Phó hiệu trưởng nhận 5 báo cáo tổ qua tin nhắn rồi cộng tay. Bài này thay bằng một biểu mẫu chuẩn, một bảng dữ liệu có kiểm tra, một bảng tổng hợp chỉ rõ tổ nào chưa nộp, và một bước duyệt trước khi phát hành.
levels: [MN, TH, THCS, THPT]
roles: [PHT, HT, TTCM]
proficiency: co-ban
objectives:
  - Thiết kế biểu mẫu báo cáo tuần có trường bắt buộc và quy tắc kiểm tra số liệu
  - Tính tỷ lệ nộp và tỷ lệ hoàn thành có ghi rõ mẫu số, không biến tổ chưa nộp thành 0
  - Viết SOP 7 bước có người duyệt và đo thời gian tổng hợp trước/sau
prerequisites:
  - Có tài khoản Google Workspace hoặc Microsoft 365 công vụ (hoặc dùng lab trong website)
  - Biết mở và nhập ô trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L04]
promptIds: [p-r02]
resourceIds: [ds-bao-cao-tuan, tpl-sop-bao-cao-tuan]
legalRefs:
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
  - id: luat91-2025
    article: Điều 3 – thu thập, xử lý dữ liệu đúng phạm vi, mục đích
keywords: [báo cáo tuần, báo cáo tuần lặp, giảm nhập lại, biểu mẫu, google forms, microsoft forms, tổng hợp tổ, phó hiệu trưởng]
assessment:
  rubric:
    - criterion: Tính đúng
      levels:
        - Chưa có số liệu tổng hợp hoặc cộng sai
        - Có tổng hợp nhưng tính tổ chưa nộp là 0 hoặc thiếu mẫu số
        - Tỷ lệ nộp và tỷ lệ hoàn thành đúng, ghi mẫu số
        - Đúng, có kiểm tra trùng và cột lỗi tự động, giải thích được từng con số
    - criterion: SOP
      levels:
        - Chưa có quy trình
        - Có bước nhưng thiếu người phụ trách hoặc hạn
        - Đủ 7 bước, mỗi bước có người phụ trách và hạn
        - Đủ 7 bước, có xử lý ngoại lệ (nộp muộn, nộp trùng, sửa số)
    - criterion: Phân quyền
      levels:
        - Biểu mẫu hoặc bảng mở công khai
        - Giới hạn trong tổ chức nhưng ai cũng sửa được bảng
        - Tổ trưởng chỉ gửi biểu mẫu; PHT sửa bảng; BGH xem
        - Như mức 2, thêm lịch sử phiên bản và người duyệt ghi tên
    - criterion: Giảm bước nhập lại
      levels:
        - Vẫn nhập lại toàn bộ
        - Giảm một phần, còn cộng tay
        - Không còn nhập lại; có số đo thời gian trước/sau
        - Như mức 2, có kế hoạch nhân rộng cho báo cáo khác
  questions:
    - q: Tổ E chưa nộp báo cáo. Tỷ lệ hoàn thành của trường nên ghi thế nào?
      options:
        - "31/36 = 86,1% trên 4 tổ đã nộp, ghi rõ tổ E chưa nộp"
        - "31/(36 + 0) = 86,1%, coi tổ E là 0"
        - "Không tính được, phải chờ đủ 5 tổ"
      answer: 0
      explain: Tổ E thiếu dữ liệu chứ không phải hoàn thành 0 việc. Ghi mẫu số là phần đã nộp và liệt kê tổ thiếu để người đọc không hiểu sai.
    - q: Biểu mẫu Google Forms có tự chặn "số hoàn thành lớn hơn kế hoạch" không?
      options:
        - Có, bằng xác thực câu trả lời của từng câu
        - Không; xác thực chỉ áp cho từng câu, cần cột kiểm tra trong bảng tính
        - Có, nếu bật chế độ bài kiểm tra
      answer: 1
      explain: Xác thực câu trả lời chỉ so một câu với một ngưỡng (ví dụ ≥ 0). So sánh hai câu với nhau phải làm bằng công thức trong bảng tính hoặc bằng lab của khóa.
    - q: Ai phát hành báo cáo tuần sau khi tổng hợp?
      options:
        - Công cụ AI tự gửi vào nhóm Zalo trường
        - Phó hiệu trưởng phụ trách duyệt rồi phát hành
        - Tổ trưởng nào nộp sau cùng
      answer: 1
      explain: AI chỉ viết bản nháp nhận xét. Người có thẩm quyền đọc lại số liệu và phát hành; không để công cụ tự gửi.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) có 5 tổ A, B, C, D, E. Chiều thứ Sáu, mỗi tổ trưởng gửi báo cáo tuần qua tin nhắn, mỗi người một kiểu: ảnh chụp sổ, tệp Word, vài dòng tin nhắn. Phó hiệu trưởng (PHT) mất khoảng một buổi để mở từng tệp, chép số vào bảng và cộng tay.

Hệ quả khi làm sai:

- Tổ E quên nộp nhưng PHT cộng như tổ E hoàn thành 0 việc, báo cáo trường thấp hơn thực tế và tổ E bị hiểu nhầm.
- Một tổ ghi "hoàn thành 12/10" do gõ nhầm, không ai phát hiện.
- Báo cáo bản cuối gửi đi trước khi có người đọc lại.

Mục tiêu của bài: báo cáo tổng hợp đúng số đã nộp, chỉ rõ tổ còn thiếu và việc quá hạn, không nhập lại, có người duyệt. Dữ liệu trong bài là hư cấu; không dùng tên thật.

## 2. Hiểu bản chất

Báo cáo tuần là **một bảng dữ liệu nhỏ lặp lại mỗi tuần**. Khi mỗi tổ gửi một kiểu, PHT phải làm việc của máy là chép và cộng. Khi mọi tổ điền cùng một biểu mẫu, dữ liệu tự vào một bảng, máy cộng, còn PHT làm việc của người: đọc, kiểm tra, quyết định.

Ẩn dụ: thay vì mỗi tổ mang một túi đồ khác nhau đến kho, kho đưa cho mọi tổ cùng một loại thùng có ngăn đánh số.

Ba khái niệm hay nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Biểu mẫu (form) | Trang để tổ trưởng điền, mỗi lần gửi thành một dòng | Tệp Word gửi qua tin nhắn |
| Mẫu số | Số dùng để chia khi tính tỷ lệ, phải ghi ra | Luôn là 5 tổ |
| Dữ liệu thiếu | Tổ chưa nộp, chưa có số | Số 0 |

Ví dụ đúng: "Tỷ lệ hoàn thành 86,1% (31/36 việc, tính trên 4/5 tổ đã nộp; tổ E chưa nộp)". Phản ví dụ: "Tỷ lệ hoàn thành 86,1%" mà không nói mẫu số, hoặc gộp tổ E bằng 0.

## 3. Quan sát trực quan

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="m04-before-after-title m04-before-after-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="m04-before-after-title">Quy trình báo cáo tuần trước và sau khi chuẩn hóa</title>
  <desc id="m04-before-after-desc">Hàng trên: 5 tổ gửi 5 tệp khác nhau, PHT nhập lại rồi mới có báo cáo. Hàng dưới: 5 tổ điền một biểu mẫu, dữ liệu vào một bảng, bảng tự kiểm tra lỗi, bảng tổng hợp chỉ rõ tổ thiếu, PHT duyệt rồi phát hành.</desc>
  <style>
    .b{fill:#fff;stroke:#1f3a5f;stroke-width:2;rx:10}
    .bad{fill:#fdecea;stroke:#a33;stroke-width:2}
    .ok{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}
    .t{font:600 14px system-ui,sans-serif;fill:#10233f}
    .s{font:12px system-ui,sans-serif;fill:#334}
    .h{font:700 15px system-ui,sans-serif;fill:#10233f}
    .a{stroke:#334;stroke-width:2;marker-end:url(#arr)}
  </style>
  <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <text x="10" y="22" class="h">TRƯỚC: nhập lại bằng tay</text>
  <rect x="10" y="36" width="130" height="64" class="b"/><text x="22" y="62" class="t">5 tổ</text><text x="22" y="82" class="s">ảnh, Word, tin nhắn</text>
  <rect x="185" y="36" width="150" height="64" class="b"/><text x="197" y="62" class="t">5 tệp khác nhau</text><text x="197" y="82" class="s">mỗi tổ một kiểu</text>
  <rect x="380" y="36" width="170" height="64" class="bad"/><text x="392" y="62" class="t">PHT chép và cộng</text><text x="392" y="82" class="s">khoảng một buổi, dễ sai</text>
  <rect x="595" y="36" width="150" height="64" class="b"/><text x="607" y="62" class="t">Báo cáo</text><text x="607" y="82" class="s">không rõ tổ thiếu</text>
  <line x1="140" y1="68" x2="183" y2="68" class="a"/><line x1="335" y1="68" x2="378" y2="68" class="a"/><line x1="550" y1="68" x2="593" y2="68" class="a"/>
  <text x="10" y="150" class="h">SAU: một biểu mẫu, một bảng, một người duyệt</text>
  <rect x="10" y="164" width="120" height="74" class="ok"/><text x="20" y="192" class="t">1 biểu mẫu</text><text x="20" y="212" class="s">trường bắt buộc</text>
  <rect x="160" y="164" width="120" height="74" class="ok"/><text x="170" y="192" class="t">Bảng dữ liệu</text><text x="170" y="212" class="s">mỗi lần gửi = 1 dòng</text>
  <rect x="310" y="164" width="130" height="74" class="ok"/><text x="320" y="192" class="t">Kiểm tra lỗi</text><text x="320" y="212" class="s">HT &gt; KH, trùng, thiếu</text>
  <rect x="470" y="164" width="130" height="74" class="ok"/><text x="480" y="192" class="t">Tổng hợp</text><text x="480" y="212" class="s">4/5 nộp · 31/36</text>
  <rect x="630" y="164" width="115" height="74" class="ok"/><text x="640" y="192" class="t">PHT duyệt</text><text x="640" y="212" class="s">rồi mới phát hành</text>
  <line x1="130" y1="201" x2="158" y2="201" class="a"/><line x1="280" y1="201" x2="308" y2="201" class="a"/><line x1="440" y1="201" x2="468" y2="201" class="a"/><line x1="600" y1="201" x2="628" y2="201" class="a"/>
  <text x="10" y="280" class="s">Chữ in đậm và màu đều mang thông tin; khung đỏ nhạt là bước gây lãng phí, khung xanh là bước sau chuẩn hóa.</text>
</svg>
<figcaption>Hình 1. Báo cáo tuần trước và sau chuẩn hóa (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Dữ liệu mẫu tuần này:

| Tổ | Kế hoạch | Hoàn thành | Hạn nộp | Trạng thái |
|---|---:|---:|---|---|
| A | 12 | 10 | Thứ Sáu | Đã nộp |
| B | 8 | 8 | Thứ Sáu | Đã nộp |
| C | 10 | 7 | Thứ Sáu | Đã nộp |
| D | 6 | 6 | Thứ Sáu | Đã nộp |
| E | — | — | Thứ Sáu | Chưa nộp |

Quan sát: cộng 4 tổ đã nộp được 31 việc hoàn thành trên 36 việc kế hoạch. Tổ E có dấu "—", không phải 0.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: biểu mẫu + bảng tính | Forms/Sheets hoặc Microsoft Forms/Excel, công thức tổng hợp | Miễn phí trong tài khoản công vụ | Phải tự viết công thức kiểm tra chéo | **Mặc định** cho báo cáo tuần |
| Bảng tính in giấy | Mẫu A4 cùng cột, PHT nhập một lần | Thấp | Vẫn nhập tay một lần | Trường thiếu thiết bị hoặc mạng |
| AI chat | Dán bảng tổng hợp (không có dữ liệu cá nhân) để viết nháp nhận xét | Miễn phí/trả phí tùy dịch vụ | Có thể bịa số nếu dữ liệu không rõ; phải kiểm từng số | Khi đã có bảng đúng, cần bản nháp lời văn |
| AI Agent | Đọc tệp giả, tạo biểu đồ, xuất tài liệu | Cần môi trường Agent được phép | Không được để Agent tự gửi | Khi lặp lại nhiều báo cáo, có người kiểm |
| Phần mềm quản lý trường có sẵn | Dùng chức năng báo cáo nếu có | Theo hợp đồng | Không chắc có mẫu phù hợp | Khi trường đã có và được phân quyền |

Phần cốt lõi của bài **không cần AI**: biểu mẫu và bảng tính đã bỏ được bước nhập lại. AI chỉ dùng ở bước viết nháp nhận xét.

## 5. Cầm tay chỉ việc

Tên nút dưới đây theo giao diện tiếng Việt phổ biến của Google Biểu mẫu và Google Trang tính. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện của thầy cô khác, tìm nút có cùng chức năng. Microsoft Forms và Excel làm tương tự, khác biệt ghi ở cuối mục.

**Bước 1. Tạo biểu mẫu.** Vào Google Biểu mẫu, chọn **Trống**. Đặt tiêu đề "Báo cáo tuần – Trường Minh Họa".
- Thêm 5 câu: *Tuần* (Trả lời ngắn), *Tổ* (Menu thả xuống: A, B, C, D, E), *Số việc kế hoạch* (Trả lời ngắn), *Số việc hoàn thành* (Trả lời ngắn), *Vướng mắc* (Đoạn).
- Kết quả nhìn thấy: 5 câu hỏi theo thứ tự trên.
- Lỗi thường gặp: để *Tổ* là câu tự gõ, mỗi người gõ một kiểu ("Tổ A", "to a"). Cách sửa: dùng menu thả xuống.

**Bước 2. Bắt buộc và kiểm tra từng câu.** Bật **Bắt buộc** cho Tuần, Tổ, hai câu số. Ở hai câu số, mở menu ba chấm → **Xác thực câu trả lời** → **Số** → **Lớn hơn hoặc bằng** → 0.
- Kết quả: gõ "-2" hoặc "mười" thì biểu mẫu báo lỗi.
- Giới hạn: biểu mẫu **không** so được "hoàn thành ≤ kế hoạch". Việc này làm ở Bước 4.

**Bước 3. Giới hạn người điền.** Trong **Cài đặt**, bật giới hạn người trả lời trong tổ chức và thu thập địa chỉ email công vụ. Không chia sẻ liên kết vào nhóm công khai.
- Kết quả: người ngoài trường không mở được biểu mẫu.

**Bước 4. Liên kết bảng tính và thêm cột kiểm tra.** Ở thẻ **Câu trả lời**, chọn **Liên kết với Trang tính** → tạo bảng mới. Giả sử cột B = Tuần, C = Tổ, D = Kế hoạch, E = Hoàn thành. Thêm cột G "Kiểm tra" với công thức ở G2 rồi kéo xuống:

```
=IF(E2>D2;"LỖI: hoàn thành > kế hoạch";IF(COUNTIFS(B:B;B2;C:C;C2)>1;"TRÙNG: tổ nộp hơn 1 lần";""))
```

Dấu phân cách là `;` khi bảng tính đặt ngôn ngữ Việt Nam; nếu báo lỗi công thức, đổi `;` thành `,`.

**Bước 5. Tạo trang tổng hợp có mẫu số.** Tạo trang "DanhMucTo" ghi A, B, C, D, E ở A2:A6. Tạo trang "TongHop", ô B1 ghi tuần cần xem (ví dụ `T15`):

| Ô | Ý nghĩa | Công thức (Google Trang tính) |
|---|---|---|
| B3 | Số tổ đã nộp | `=COUNTUNIQUE(FILTER('Câu trả lời'!C:C;'Câu trả lời'!B:B=B1))` |
| B4 | Tổng số tổ | `=COUNTA(DanhMucTo!A2:A6)` |
| B5 | Tỷ lệ nộp | `=B3/B4` (định dạng %) |
| B6 | Tổng kế hoạch (tổ đã nộp) | `=SUMIFS('Câu trả lời'!D:D;'Câu trả lời'!B:B;B1)` |
| B7 | Tổng hoàn thành | `=SUMIFS('Câu trả lời'!E:E;'Câu trả lời'!B:B;B1)` |
| B8 | Tỷ lệ hoàn thành | `=B7/B6` (định dạng %) |
| B10 | Tổ chưa nộp | `=FILTER(DanhMucTo!A2:A6;COUNTIFS('Câu trả lời'!B:B;B1;'Câu trả lời'!C:C;DanhMucTo!A2:A6)=0)` |

Tên trang phản hồi có thể là "Câu trả lời biểu mẫu 1"; sửa công thức theo đúng tên. Nếu có dòng TRÙNG ở cột G, xử lý trước khi đọc tổng (Bước 7).

**Bước 6. Viết nháp nhận xét (tùy chọn, có AI).** Chỉ dán bảng tổng hợp (không có tên giáo viên hay học sinh) vào công cụ AI với câu lệnh `p-r02` trong thư viện. Đánh dấu bản nháp.

**Bước 7. Duyệt và phát hành.** PHT kiểm từng số với trang TongHop, xử lý dòng LỖI/TRÙNG (hỏi lại tổ trưởng, không tự sửa số), rồi xuất PDF và gửi qua kênh nội bộ. Không để công cụ tự gửi.

Khác biệt Microsoft 365: tạo bằng Microsoft Forms; ở **Câu trả lời** chọn **Mở trong Excel**. Excel không có `COUNTUNIQUE`; dùng `=ROWS(UNIQUE(FILTER(C:C;B:B=B1)))`. Kiểm tra lại các tên nút trên tài khoản của trường.

**SOP 7 bước (bản tóm tắt dùng ngay):**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Mở biểu mẫu tuần mới, ghi mã tuần | PHT | PHT | Thứ Hai |
| 2 | Tổ trưởng điền biểu mẫu | Tổ trưởng | Tổ trưởng | 16:00 thứ Sáu |
| 3 | Kiểm tra cột LỖI/TRÙNG | PHT | PHT | 16:30 thứ Sáu |
| 4 | Nhắc tổ chưa nộp, hỏi lại dòng lỗi | PHT | PHT | 17:00 thứ Sáu |
| 5 | Đọc trang tổng hợp, viết nhận xét (có thể dùng AI nháp) | PHT | PHT | Thứ Hai |
| 6 | Duyệt và phát hành nội bộ | PHT | HT | Thứ Hai |
| 7 | Ghi thời gian tổng hợp tuần này vào bảng đo | PHT | PHT | Thứ Hai |

Tải SOP đầy đủ: tài nguyên `tpl-sop-bao-cao-tuan` (Markdown, có thể in).

## 6. Thực hành có hướng dẫn

Làm trong **Lab L04** của website (chạy ngay trên trình duyệt, không gửi dữ liệu đi đâu) hoặc trên tài khoản công vụ.

1. Mở Lab L04, bấm **Nạp dữ liệu mẫu**. Bảng hiện 4 tổ đã nộp và tổ E chưa nộp.
2. Đọc ô *Tỷ lệ nộp* (4/5 = 80%) và *Tỷ lệ hoàn thành* (31/36 = 86,1%).
3. Thử nhập tổ C với hoàn thành 12, kế hoạch 10. Lab phải từ chối và giải thích.
4. Sửa tổ A từ 10 thành 11. Tỷ lệ hoàn thành phải thành 32/36 = 88,9%.
5. Bấm **Xuất CSV** và **Bản nháp báo cáo**. Mở tệp CSV bằng bảng tính.

Tệp dữ liệu đầu vào: `ds-bao-cao-tuan` (CSV UTF-8). Câu lệnh có biến: `p-r02` trong thư viện Prompt; biến cần điền là *bảng dữ liệu*, *tuần*, *danh sách tổ*.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng: "Tuần T15: 4/5 tổ đã nộp (80%). Hoàn thành 31/36 việc (86,1%) trên 4 tổ đã nộp. Tổ E chưa nộp. Cần rà 5 việc chưa hoàn thành ở tổ A và C."

Checklist trước khi phát hành:

- [ ] Có ghi mẫu số cho mọi tỷ lệ.
- [ ] Tổ chưa nộp được liệt kê, không tính là 0.
- [ ] Không còn dòng LỖI hoặc TRÙNG chưa xử lý.
- [ ] Không có tên học sinh, số điện thoại, thông tin cá nhân trong báo cáo.
- [ ] Bản nháp AI (nếu có) đã được đối chiếu từng số.
- [ ] Người duyệt đã ghi tên.

Ca kiểm thử (dùng trong Lab L04 hoặc tự làm trên bảng tính):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu | 4/5 = 80%; 31/36 = 86,1% |
| 2 | Tổ C: hoàn thành 12, kế hoạch 10 | Bị từ chối, giải thích "hoàn thành lớn hơn kế hoạch" |
| 3 | Tổ E để trống | Tổ E vẫn ở danh sách chưa nộp; không thành 0 |
| 4 | Sửa A từ 10 thành 11 | 32/36 = 88,9% |
| 5 | Tổ B gửi 2 lần | Cột kiểm tra báo TRÙNG |

Cách phát hiện sai nhanh: nếu tỷ lệ hoàn thành giảm khi có thêm tổ chưa nộp, công thức đang tính tổ thiếu là 0.

## 8. Vận dụng sáng tạo

### Mầm non
Báo cáo tuần của các nhóm/lớp theo độ tuổi (nhà trẻ, mẫu giáo bé, nhỡ, lớn) và tổ văn phòng. Trường "Việc hoàn thành" thay bằng hoạt động đã tổ chức theo kế hoạch tuần. Không đưa ảnh trẻ hay thông tin sức khỏe vào biểu mẫu báo cáo.

### Tiểu học
Năm tổ khối 1–5. Thêm câu "Tiến độ nhận xét học bạ (%)" để PHT biết khối nào cần hỗ trợ trước kỳ đánh giá. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; không đưa nhận xét cá nhân học sinh vào báo cáo tuần.

### THCS
Các tổ Toán–Tin, Ngữ văn, KHTN, KHXH, Ngoại ngữ. Thêm câu "Kiểm tra định kỳ đã tổ chức" và "Hồ sơ điện tử đã cập nhật (có/chưa)". Không dùng số lượt nộp hồ sơ để xếp loại giáo viên.

### THPT
Thêm nhóm báo cáo tiến độ ôn thi tốt nghiệp lớp 12 (số buổi ôn theo kế hoạch/đã dạy). Đề kiểm tra cuối kỳ do Sở ra đề chung (nếu có) không đưa vào biểu mẫu tuần; chỉ báo cáo tiến độ tổ chức.

Điều kiện khó khăn: trường không có mạng ổn định dùng mẫu giấy cùng cột với biểu mẫu, PHT nhập một lần vào bảng tính; vẫn giữ quy tắc "chưa nộp ≠ 0". Dữ liệu thật của trường chỉ nhập trên tài khoản công vụ được phân quyền, không dán lên AI công cộng.

**Cảnh báo pháp lý:** báo cáo tuần là hồ sơ quản lý nội bộ. Điều lệ trường (TT 15/2026, Điều 21 khoản 4) cho phép hồ sơ quản lý dạng điện tử là chủ yếu; việc bỏ sổ giấy cụ thể vẫn phải theo quy định hiện hành của từng loại hồ sơ. Không thu thập dữ liệu cá nhân ngoài mục đích báo cáo (Luật 91/2025, Điều 3). Hai trích dẫn này chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): thời gian PHT tổng hợp một báo cáo (phút, ghi 2 tuần trước khi áp dụng làm baseline); số lần nhập lại; tỷ lệ tổ nộp đúng hạn; số dòng lỗi phát hiện trước khi phát hành. Mục tiêu ví dụ: giảm 20% thời gian sau 4 tuần, không hứa trước kết quả.

## 9. Hướng dẫn lại

Kịch bản 15 phút cho PHT hướng dẫn tổ trưởng (người được hướng dẫn tự thao tác, người hướng dẫn không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–3 | Vấn đề: chiếu bảng tuần trước, chỉ chỗ tổ thiếu bị tính 0 | "Vì sao tỷ lệ này sai?" |
| 3–7 | Demo: điền biểu mẫu một lần, xem dòng mới trong bảng | "Dòng này đến từ đâu?" |
| 7–12 | Tổ trưởng tự điền một báo cáo giả, cố ý nhập hoàn thành > kế hoạch | "Bảng báo gì? Ai sửa?" |
| 12–15 | Đọc trang tổng hợp, chốt hạn nộp và người duyệt | "Khi nào không dùng AI cho báo cáo này?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi máy, kiểm tra báo cáo của nhau theo checklist mục 7. Hỗ trợ 1:1 cho người chưa quen bảng tính: ngồi cạnh, để họ tự bấm, chỉ hỏi "nút tiếp theo là gì?".

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức bên dưới (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P3**: liên kết biểu mẫu (chế độ xem), ảnh trang tổng hợp với dữ liệu giả, SOP đã điền người phụ trách, số đo thời gian tuần đầu.

Hành động tiếp theo: chọn một báo cáo lặp lại khác (sĩ số bán trú, kiểm tra nội bộ) và áp dụng cùng SOP trong 30 ngày.
