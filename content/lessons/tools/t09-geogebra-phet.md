---
id: tool-t09-geogebra-phet
kind: tool
code: T09
title: GeoGebra, PhET và lab tự xây – mô phỏng theo chu trình dự đoán–quan sát–giải thích
summary: Mô phỏng chỉ giúp học sinh hiểu khi các em dự đoán trước, đổi một biến mỗi lần rồi giải thích chỗ dự đoán sai. Bài này hướng dẫn chọn mô phỏng đúng mô hình, kiểm giấy phép trên trang chính thức, điều chỉnh thanh trượt và tham số, và đóng gói thành một hoạt động học có phiếu in.
levels: [MN, TH, THCS, THPT]
roles: [GV, TTCM]
proficiency: thanh-thao
objectives:
  - Chọn được một mô phỏng theo 7 tiêu chí của phiếu, tự kiểm 3 giá trị đúng và ghi giấy phép đọc trên trang chính thức kèm ngày đọc
  - Điều chỉnh mô phỏng (giá trị khởi đầu, phạm vi thanh trượt, biến bị khóa) để học sinh chỉ đổi một biến mỗi lần
  - Thiết kế hoạt động học 15–20 phút theo chu trình dự đoán–quan sát–giải thích, có câu dự đoán viết trước, bảng quan sát và đáp án GV
  - Chuẩn bị phương án không màn hình (vật thật hoặc phiếu in) cho cùng mục tiêu
prerequisites:
  - Máy tính hoặc máy tính bảng có trình duyệt bản mới, máy chiếu nếu dạy cả lớp
  - Đã xem Lab L13 trong website
durationMinutes: 60
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13, L14]
promptIds: [p-t09]
resourceIds: [tpl-t09-phieu-poe]
legalRefs:
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: luat91-2025
    article: Điều 3 – nguyên tắc; Điều 24 – dữ liệu cá nhân của trẻ em
keywords: [geogebra, phet, mô phỏng, simulation, thanh trượt, slider, con lắc, đồ thị hàm số, phân số, dự đoán quan sát giải thích, POE, giấy phép, nhúng mô phỏng, lab tự xây, teaching lab, chạy ngoại tuyến]
assessment:
  rubric:
    - criterion: Chọn mô phỏng và giấy phép
      levels:
        - Lấy mô phỏng từ trang chia sẻ không rõ nguồn, chưa xem giấy phép
        - Lấy từ trang chính thức nhưng chưa tự kiểm giá trị hoặc chưa ghi giấy phép
        - Điền đủ 7 tiêu chí, tự kiểm 3 giá trị, ghi địa chỉ trang giấy phép và ngày đọc
        - Như mức 2, giải thích cho đồng nghiệp được việc nào giấy phép cho phép và việc nào cần hỏi
    - criterion: Điều chỉnh mô phỏng
      levels:
        - Dùng nguyên mô phỏng, học sinh đổi nhiều biến cùng lúc
        - Có đặt giá trị khởi đầu nhưng chưa giới hạn biến
        - Đặt giá trị khởi đầu, phạm vi thanh trượt, giữ cố định các biến không dạy
        - Như mức 2, có bản dự phòng ngoại tuyến đã thử trên máy của lớp
    - criterion: Chu trình dự đoán–quan sát–giải thích
      levels:
        - Học sinh xem GV trình chiếu, không có dự đoán
        - Có dự đoán nói miệng, không ghi lại
        - Dự đoán viết trước, bảng quan sát đổi một biến, câu giải thích so với dự đoán
        - Như mức 2, GV dùng dự đoán sai phổ biến để mở thảo luận và có đáp án đúng theo công thức
  questions:
    - q: Học sinh đổi cùng lúc chiều dài dây từ 1 m lên 2 m và khối lượng quả nặng lên gấp đôi, thấy chu kỳ tăng. Em kết luận "quả nặng hơn dao động chậm hơn". Lỗi ở đâu?
      options:
        - Đổi hai biến cùng lúc nên không biết biến nào gây ra thay đổi; trong mô hình con lắc đơn, khối lượng không ảnh hưởng chu kỳ
        - Kết luận đúng vì chu kỳ đã tăng
        - Lỗi do mô phỏng chạy chậm
      answer: 0
      explain: Mỗi lần chỉ đổi một biến. Theo T = 2π√(L/g), chu kỳ tăng vì chiều dài tăng, không phải vì khối lượng.
    - q: Thầy cô muốn nhúng một mô phỏng vào trang học phần của trường. Nên kiểm giấy phép ở đâu?
      options:
        - Trên một trang tổng hợp "mô phỏng miễn phí" bất kỳ
        - Trên trang điều khoản hoặc giấy phép chính thức của nhà phát triển, ghi lại địa chỉ và ngày đọc
        - Không cần kiểm vì dùng cho giáo dục
      answer: 1
      explain: Điều kiện dùng, nhúng, sửa, ghi công do nhà phát triển quy định và có thể thay đổi. Chỉ trang chính thức mới là căn cứ.
    - q: Mô phỏng đồ thị đang có y = 1,5x + 1. Giá trị nào dùng để tự kiểm mô phỏng đúng?
      options:
        - Đường thẳng cắt trục hoành tại (−2/3; 0) và cắt trục tung tại (0; 1)
        - Đường thẳng cắt trục hoành tại (1,5; 0)
        - Đường thẳng đi qua gốc tọa độ
      answer: 0
      explain: Cho y = 0 thì x = −1/1,5 = −2/3; cho x = 0 thì y = 1. Đây cũng là ca kiểm của Lab L13.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán – KHTN/Vật lý
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Toán – Khoa học tự nhiên **Trường Minh Họa** (trường giả lập) dự giờ ba tiết có dùng mô phỏng. Biên bản dự giờ (dữ liệu giả lập) ghi:

- Tiết Vật lý lớp 10 của GV A: chiếu mô phỏng con lắc, GV tự kéo các thanh trượt suốt 15 phút. Học sinh xem rất chăm chú. Hỏi cuối tiết "chu kỳ phụ thuộc vào gì?", 19/36 em trả lời "khối lượng" vì GV từng tăng dây và tăng khối lượng cùng lúc.
- Tiết Toán lớp 8 của GV B: mô phỏng đồ thị lấy từ một trang chia sẻ có quảng cáo, đòi đăng nhập ở phút thứ 10. Một phần thanh trượt b chạy từ −100 đến 100, kéo nhẹ là đường thẳng ra khỏi màn hình.
- Tiết Toán lớp 4 của GV C: máy chiếu mất mạng, mô phỏng không mở được, tiết học dừng 8 phút.

Hệ quả: học sinh "xem" mô phỏng mà không suy nghĩ, rút ra kết luận sai; trường nhúng nội dung khi chưa biết điều kiện giấy phép; tiết học phụ thuộc vào mạng.

Bài đi qua ba lớp: **hiểu công nghệ** (mô phỏng là mô hình có giả thiết, giấy phép quyết định cách dùng), **thao tác** (GeoGebra, PhET, Lab L13, L14 của website) và **tạo sản phẩm** (một hoạt động học dự đoán–quan sát–giải thích có phiếu in và phương án không màn hình).

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** Mô phỏng là **một mô hình chạy bằng công thức**. Con lắc trong mô phỏng tuân theo phương trình người lập trình đặt vào, với giả thiết riêng: dây không giãn, góc nhỏ, có hoặc không có lực cản. Đồ thị trong GeoGebra là tập điểm thỏa phương trình. Mô phỏng đúng khi mô hình đúng và giá trị hiển thị khớp công thức.

Ẩn dụ: mô phỏng giống **phòng thí nghiệm thu nhỏ có nút điều khiển**. Người học chỉ học được khi tự hỏi "nếu xoay nút này thì sao?" trước khi xoay. Xem người khác xoay nút thì giống xem video nấu ăn: thấy hay nhưng chưa biết nấu.

**Chu trình dự đoán–quan sát–giải thích (POE – Predict, Observe, Explain):**
1. **Dự đoán**: học sinh viết câu trả lời và lý do *trước* khi chạy.
2. **Quan sát**: đổi đúng một biến, ghi số liệu vào bảng.
3. **Giải thích**: so với dự đoán, chỉ ra chỗ đúng/sai và vì sao.

| Thuật ngữ | Nghĩa | Hay nhầm với |
|---|---|---|
| Mô phỏng (simulation) | Mô hình tương tác, kết quả tính theo công thức | Hoạt hình minh họa (chạy cố định, không đổi được biến) |
| Thanh trượt (slider) | Điều khiển một tham số trong phạm vi, có bước nhảy | Ô nhập tự do không giới hạn |
| Biến điều khiển / biến giữ cố định | Biến được đổi / các biến phải giữ nguyên | "Đổi hết cho nhanh" |
| Giấy phép sử dụng | Điều kiện dùng, nhúng, tải, sửa, ghi công do nhà phát triển đặt | "Miễn phí thì dùng gì cũng được" |
| Lab tự xây | Mô phỏng nhỏ do trường hoặc nhóm biên soạn viết, như Lab L13 | Mô phỏng tải từ trang không rõ nguồn |

Ví dụ đúng: học sinh viết "dây dài gấp 4 thì chu kỳ gấp 4", chạy thử thấy chỉ gấp 2, giải thích bằng T tỉ lệ với căn bậc hai của L.

Phản ví dụ: GV chiếu và tự kéo thanh trượt, học sinh chép kết luận. Hoặc đổi chiều dài và khối lượng cùng lúc.

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) thanh trượt nào làm đường thẳng dịch lên, thanh nào làm đường thẳng nghiêng? (b) khi b đổi từ 1 lên 3, giao điểm với trục tung dời từ đâu đến đâu? (c) khung ④ ghi việc gì GV phải làm trước khi dùng mô phỏng với lớp?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t09-fig1-t t09-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t09-fig1-t">Mockup giao diện máy tính đồ thị với thanh trượt a, b và hai đường thẳng</title>
<desc id="t09-fig1-d">Bên trái là cột đại số: số 1 dòng a bằng 1 có thanh trượt từ âm 3 đến 3; số 2 dòng b có thanh trượt từ âm 5 đến 5, đang kéo từ 1 lên 3; số 3 dòng y bằng a x cộng b. Bên dưới số 4 là ghi chú: kiểm giấy phép trên trang chính thức, ghi ngày đọc. Bên phải là lưới tọa độ đơn vị 1 ô: đường nét liền y bằng x cộng 1 cắt trục tung tại điểm 0 phẩy 1; đường nét đứt y bằng x cộng 3 cắt trục tung tại 0 phẩy 3, song song với đường cũ.</desc>
<style>.p{fill:#eef3f8;stroke:#1f3a5f}.c{fill:#fff;stroke:#1f3a5f}.g{stroke:#d5dde8}.x{stroke:#10233f;stroke-width:1.5}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.o{fill:#b45309}.s{stroke:#1f3a5f;stroke-width:4}</style>
<rect x="5" y="5" width="710" height="290" rx="8" class="p"/>
<rect x="15" y="15" width="340" height="270" rx="6" class="c"/>
<text x="25" y="38" class="b">Đại số</text>
<text x="50" y="68" class="t">a = 1</text><line x1="110" y1="64" x2="300" y2="64" class="s"/><circle cx="237" cy="64" r="7" class="o"/><text x="105" y="84" class="t">−3</text><text x="295" y="84" class="t">3</text>
<circle cx="32" cy="64" r="10" class="o"/><text x="28" y="68" class="n">1</text>
<text x="50" y="118" class="t">b = 3</text><line x1="110" y1="114" x2="300" y2="114" class="s"/><circle cx="262" cy="114" r="7" class="o"/><text x="105" y="134" class="t">−5</text><text x="295" y="134" class="t">5</text>
<circle cx="32" cy="114" r="10" class="o"/><text x="28" y="118" class="n">2</text>
<text x="50" y="168" class="t">y = a x + b</text>
<circle cx="32" cy="164" r="10" class="o"/><text x="28" y="168" class="n">3</text>
<rect x="25" y="200" width="320" height="70" rx="6" fill="#fff7e6" stroke="#b45309"/>
<circle cx="42" cy="220" r="10" class="o"/><text x="38" y="224" class="n">4</text>
<text x="60" y="224" class="b">Trước khi dùng với lớp:</text>
<text x="40" y="244" class="t">kiểm giấy phép trên trang chính thức,</text>
<text x="40" y="262" class="t">ghi ngày đọc; tự kiểm 3 giá trị.</text>
<rect x="370" y="15" width="335" height="270" rx="6" class="c"/>
<path d="M390 30V270M410 30V270M430 30V270M450 30V270M470 30V270M490 30V270M510 30V270M550 30V270M570 30V270M590 30V270M610 30V270M630 30V270M650 30V270M670 30V270M380 50H690M380 70H690M380 90H690M380 110H690M380 130H690M380 150H690M380 190H690M380 210H690M380 230H690M380 250H690" class="g"/>
<path d="M380 170H690M530 30V270" class="x"/>
<line x1="410" y1="270" x2="650" y2="30" stroke="#1f3a5f" stroke-width="2.5"/>
<line x1="390" y1="250" x2="610" y2="30" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="8 5"/>
<circle cx="530" cy="150" r="4" fill="#1f3a5f"/><circle cx="530" cy="110" r="4" fill="#0f766e"/>
<text x="538" y="164" class="t">(0; 1)</text><text x="538" y="106" class="t">(0; 3)</text>
<text x="540" y="186" class="t">O</text><text x="678" y="186" class="t">x</text><text x="516" y="42" class="t">y</text>
<text x="590" y="262" class="t">— y = x + 1 (b = 1)</text><text x="590" y="278" class="t">- - y = x + 3 (b = 3)</text>
</svg>
<figcaption>Hình 1. Máy tính đồ thị giản lược với thanh trượt a, b; mỗi ô lưới là 1 đơn vị (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập).</figcaption>
</figure>

Đáp án: (a) b làm đường thẳng dịch lên/xuống, a làm đường thẳng nghiêng; (b) từ (0; 1) lên (0; 3), đường mới song song đường cũ; (c) kiểm giấy phép trên trang chính thức, ghi ngày đọc và tự kiểm 3 giá trị.

<figure class="visual">
<svg viewBox="0 0 720 150" role="img" aria-labelledby="t09-fig2-t t09-fig2-d" xmlns="http://www.w3.org/2000/svg">
<title id="t09-fig2-t">Chu trình dự đoán, quan sát, giải thích với ví dụ con lắc</title>
<desc id="t09-fig2-d">Ba khối nối bằng mũi tên. Khối 1 Dự đoán: viết trước, ví dụ dây gấp 4 thì chu kỳ gấp mấy. Khối 2 Quan sát: chỉ đổi chiều dài, 1 mét được 2,01 giây, 4 mét được 4,01 giây. Khối 3 Giải thích: chu kỳ gấp 2 vì căn của 4 bằng 2. Mũi tên quay lại từ khối 3 về khối 1 ghi dự đoán mới.</desc>
<style>.k{fill:#fff;stroke:#1f3a5f;stroke-width:2}.h{font:700 13px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#10233f}</style>
<defs><marker id="t09-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#334"/></marker></defs>
<rect x="10" y="20" width="210" height="80" rx="8" class="k"/><text x="22" y="44" class="h">1. DỰ ĐOÁN (viết trước)</text><text x="22" y="66" class="t">Dây 1 m → 4 m,</text><text x="22" y="84" class="t">chu kỳ gấp mấy lần? Vì sao?</text>
<rect x="255" y="20" width="210" height="80" rx="8" class="k"/><text x="267" y="44" class="h">2. QUAN SÁT (1 biến)</text><text x="267" y="66" class="t">Chỉ đổi L: 1 m → 2,01 s</text><text x="267" y="84" class="t">4 m → 4,01 s</text>
<rect x="500" y="20" width="210" height="80" rx="8" class="k"/><text x="512" y="44" class="h">3. GIẢI THÍCH</text><text x="512" y="66" class="t">Gấp 2 vì T tỉ lệ √L, √4 = 2;</text><text x="512" y="84" class="t">dự đoán "gấp 4" sai ở đâu?</text>
<path d="M220 60H253M465 60H498" stroke="#334" stroke-width="2" marker-end="url(#t09-ar)"/>
<path d="M605 100V130H115V102" fill="none" stroke="#334" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#t09-ar)"/><text x="290" y="125" class="t">dự đoán mới: đổi g (Mặt Trăng) thì sao?</text>
</svg>
<figcaption>Hình 2. Chu trình dự đoán–quan sát–giải thích; giá trị tính theo T = 2π√(L/g), g = 9,8 m/s² (minh họa nguyên bản).</figcaption>
</figure>

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI, không màn hình | Con lắc bằng chỉ và đai ốc, giấy kẻ ô, bánh giấy | Vật liệu rẻ | Mọi lớp | Sai số đo; khó đổi g | Luôn chuẩn bị làm dự phòng; mầm non dùng vật thật |
| AI chat | Soạn câu dự đoán, phiếu POE (prompt `p-t09`) | Kiểm tra trang chính thức | Cần mạng, tài khoản GV | Có thể sai công thức, số liệu; không thay mô phỏng | Soạn phiếu nhanh, GV tự kiểm từng số |
| AI Agent (bài T10) | Viết một lab nhỏ HTML tự chứa trong thư mục demo | Môi trường được phép | Do quản trị viên cấp | Phải xem diff, test giá trị, duyệt | Trường cần mô phỏng riêng không có sẵn |
| GeoGebra | Đồ thị, hình học, thanh trượt; tự dựng hoặc dùng tài liệu có sẵn | Kiểm tra trang chính thức | Trình duyệt, ứng dụng; có ứng dụng cài máy | Tài liệu cộng đồng chất lượng không đều | Toán mọi cấp phổ thông |
| PhET | Mô phỏng khoa học và toán dựng sẵn, chạy trên trình duyệt | Kiểm tra trang chính thức | Trình duyệt; có thể có bản tải về | Không sửa được mô hình bên trong | Vật lý, Hóa học, Sinh học, Toán |
| Lab L13, L14 của website | Phân số, Đồ thị hàm số, Con lắc, Thuật toán tìm kiếm; Timeline, Bản đồ, Tế bào, Chuỗi thức ăn, Hội thoại, Thẻ tranh mầm non | Miễn phí trong khóa | Chạy trong trình duyệt, không đăng nhập | Phạm vi nhỏ, chỉ các chủ đề có sẵn | Tập huấn, tiết dạy cần giá trị đã kiểm |

Khác biệt giữa hai sản phẩm (tên mục có thể đổi theo phiên bản):

| Việc | GeoGebra | PhET |
|---|---|---|
| Bản chất | Công cụ dựng: GV tự gõ phương trình, tạo thanh trượt | Mô phỏng dựng sẵn: GV chọn màn hình, công cụ đo có sẵn |
| Điều chỉnh | Đặt min, max, bước của thanh trượt; ẩn/hiện đối tượng | Chọn màn hình, bật/tắt công cụ đo, đặt giá trị ban đầu bằng tay trước tiết |
| Tài khoản | Không cần để dùng; cần tài khoản nếu lưu, chia sẻ, tạo lớp | Không cần để chạy mô phỏng; tài khoản giáo viên phục vụ tài nguyên kèm theo |
| Giấy phép | Đọc trang điều khoản/giấy phép chính thức | Đọc trang giấy phép chính thức |
| Ngoại tuyến | Có ứng dụng cài máy (kiểm tra trang chính thức) | Có thể tải mô phỏng HTML5 về máy (kiểm tra trang chính thức) |

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Windows, macOS, ChromeOS, Android, iPadOS; Chrome, Edge, Firefox, Safari bản mới; máy chiếu độ phân giải từ 1280 px |
| Tài khoản cần có | Không cần để chạy. GV cần tài khoản (công vụ nếu có) khi lưu, chia sẻ. Học sinh **không** cần tài khoản cho hoạt động này |
| Miễn phí/trả phí | Kiểm tra trang chính thức tại thời điểm dùng |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên nút theo hiểu biết chung; chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Chọn mô phỏng bằng phiếu A.** Mở phiếu `tpl-t09-phieu-poe`, phần A. Với mỗi ứng viên, đánh dấu 7 tiêu chí: đúng mô hình, đổi được đúng biến, chạy trên thiết bị trường, ngôn ngữ, không đăng nhập/quảng cáo, lấy từ trang chính thức, có bản ngoại tuyến.
- Kết quả: chọn được một mô phỏng chính và một dự phòng.
- Lỗi thường gặp: chọn mô phỏng đẹp nhất. Cách sửa: tiêu chí "đúng mô hình" và "đổi được đúng biến" xét trước.

**Bước 2. Kiểm giấy phép trên trang chính thức.** Vào trang chủ của nhà phát triển (gõ địa chỉ, không bấm quảng cáo tìm kiếm), tìm mục điều khoản sử dụng hoặc giấy phép. Ghi vào phiếu A: địa chỉ trang, ngày đọc, câu trả lời cho 4 câu hỏi: dùng trong lớp, nhúng vào web/LMS, tải về và chép, sửa/dịch và cách ghi công.
- Lỗi thường gặp: chép thông tin giấy phép từ bài viết khác. Cách sửa: chỉ ghi điều đọc được trên trang chính thức; câu nào chưa rõ ghi "chưa rõ – hỏi TTCM".

**Bước 3. Tự kiểm 3 giá trị.** Trước khi lên lớp, nhập giá trị đã biết đáp án:
- Đồ thị: y = 1,5x + 1 phải cắt trục hoành tại (−2/3; 0); a = 0 thì đường thẳng song song trục hoành.
- Con lắc: L = 1 m, g = 9,8 m/s² cho T ≈ 2,01 s; L = 0,25 m cho T ≈ 1,00 s (bảng đủ ở phiếu D).
- Lỗi thường gặp: mô phỏng con lắc để góc lệch lớn, chu kỳ đo được dài hơn bảng. Cách sửa: đặt góc nhỏ (khoảng dưới 10°) vì công thức chỉ đúng với góc nhỏ.

**Bước 4. Điều chỉnh mô phỏng – GeoGebra (Hình 1).** Mở GeoGebra, chọn ứng dụng **Máy tính đồ thị** (Graphing). Ở cột **Đại số**, gõ `a = 1` rồi Enter (①), gõ `b = 1` (②); thanh trượt xuất hiện (nếu không, bấm biểu tượng hiện thanh trượt cạnh dòng). Gõ `y = a x + b` (③). Mở **Cài đặt** của từng thanh trượt: a từ −3 đến 3, b từ −5 đến 5, bước 0,5. Chọn **Lưu** nếu có tài khoản, hoặc ghi lại 3 dòng lệnh để gõ lại.
- Kết quả: kéo b chỉ làm đường thẳng dịch lên/xuống trong khung nhìn.
- Lỗi thường gặp: gõ `y = ax + b` thiếu dấu cách, phần mềm hiểu `ax` là một tên mới. Cách sửa: gõ `a x` hoặc `a*x`.

**Bước 5. Điều chỉnh mô phỏng – PhET.** Mở trang PhET, tìm mô phỏng con lắc (Pendulum Lab), bấm chạy bản HTML5. Chọn màn hình đơn giản nhất có đủ biến cần dạy. Đặt chiều dài 1 m, khối lượng mặc định, góc nhỏ, ma sát bằng 0. Bật công cụ đo chu kỳ hoặc đồng hồ bấm giây có sẵn trong mô phỏng.
- Kết quả: chu kỳ hiển thị khớp bảng phiếu D trong khoảng sai số đọc.
- Lỗi thường gặp: để hai con lắc chạy cùng lúc làm học sinh rối. Cách sửa: chỉ bật một con lắc cho phần dự đoán đầu.

**Bước 6. Mở lab tự xây.** Mở **Lab L13**, chọn phần **Con lắc** hoặc **Đồ thị hàm số**; với lớp nhỏ chọn phần **Phân số**; Tin học chọn **Thuật toán tìm kiếm**. Với Lịch sử, Địa lý, Sinh học, Ngoại ngữ, mầm non mở **Lab L14**: Timeline, Bản đồ, Tế bào, Chuỗi thức ăn, Hội thoại, Thẻ tranh mầm non. Thử nút **Làm lại** trước giờ học.
- Lỗi thường gặp: quên rằng lab tự xây chỉ có các chủ đề sẵn. Cách sửa: khi cần chủ đề khác, dùng GeoGebra/PhET hoặc giao Agent theo bài T10.

**Bước 7. Viết phiếu POE và chạy thử.** In phiếu B (con lắc) hoặc C (đồ thị). Quy ước trên lớp: "Bút viết dự đoán trước, rồi mới bấm chạy." GV giữ chuột ở bước Quan sát hoặc giao nhóm 3–4 em một máy. Chạy thử một lượt với đồng nghiệp đóng vai học sinh, bấm giờ.
- Lỗi thường gặp: GV nói đáp án khi học sinh đang dự đoán. Cách sửa: thu dự đoán bằng giơ thẻ A/B/C/D, ghi số lượng lên bảng, không nhận xét đúng/sai lúc đó.

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: một hoạt động học 15–20 phút.**

Đầu vào: phiếu `tpl-t09-phieu-poe` (phần A–D), Lab L13 (phần Con lắc hoặc Đồ thị hàm số), prompt `p-t09` nếu muốn AI soạn nháp câu dự đoán.

1. Chọn một mục tiêu nhỏ, ví dụ "nhận ra chu kỳ con lắc không phụ thuộc khối lượng" hoặc "hệ số b làm đường thẳng tịnh tiến". GV đối chiếu với yêu cầu cần đạt trong chương trình và SGK của lớp mình.
2. Điền phiếu A cho hai mô phỏng: một trên nền tảng ngoài (GeoGebra hoặc PhET), một là Lab L13. Ghi giấy phép của mô phỏng ngoài theo trang chính thức.
3. Làm Bước 3 (tự kiểm 3 giá trị) trên cả hai.
4. Viết 2 câu dự đoán có phương án nhiễu là quan niệm sai phổ biến ("gấp 4 lần", "quả nặng chậm hơn"). Nếu dùng `p-t09`, điền biến *chủ đề*, *lớp*, *biến cần đổi*, *biến giữ cố định*; kiểm từng số AI đưa ra bằng công thức (đầu ra của công cụ AI không được dùng khi chưa kiểm).
5. Lập bảng quan sát 3–4 lần đo, mỗi lần chỉ đổi một biến.
6. Viết câu giải thích yêu cầu học sinh so với dự đoán của chính mình.
7. Chuẩn bị phương án không màn hình (Bước 7, mục 8).
8. Dạy thử 15 phút với 3 đồng nghiệp, ghi lại câu dự đoán sai nhiều nhất.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (rút gọn, con lắc):

> Mục tiêu: nhận ra chu kỳ tăng khi dây dài hơn nhưng không tỉ lệ thuận; không phụ thuộc khối lượng (mô hình góc nhỏ, bỏ qua lực cản).
> Dự đoán 1: dây 1 m → 4 m thì chu kỳ: không đổi / gấp 2 / gấp 4 / giảm. Dự đoán 2: quả nặng gấp đôi thì chu kỳ: tăng / giảm / không đổi.
> Quan sát: 4 lần đo theo bảng phiếu B. Giải thích: "Em đoán …, kết quả …, vì …".
> Đáp án GV: gấp 2 (2,01 s → 4,01 s); không đổi. Dự phòng: con lắc thật, đo 10 dao động chia 10.

Checklist:

- [ ] Phiếu A đủ 7 tiêu chí; giấy phép ghi địa chỉ trang chính thức và ngày đọc.
- [ ] Đã tự kiểm 3 giá trị, khớp bảng.
- [ ] Mỗi lần quan sát chỉ đổi một biến; các biến khác ghi rõ "giữ nguyên".
- [ ] Câu dự đoán viết trước khi chạy, có phương án là quan niệm sai.
- [ ] Học sinh không phải đăng nhập, không có quảng cáo.
- [ ] Có phương án không màn hình đã thử.

Ca kiểm thử (nhập vào mô phỏng → kết quả đúng):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Con lắc L = 1 m, g = 9,8 m/s² | T ≈ 2,01 s |
| 2 | L = 4 m | T ≈ 4,01 s (gấp 2 lần ca 1) |
| 3 | L = 1 m, khối lượng gấp đôi | T không đổi ≈ 2,01 s |
| 4 | L = 1 m, g = 1,62 m/s² | T ≈ 4,94 s |
| 5 | Đồ thị y = 1,5x + 1 | Cắt Ox tại (−2/3; 0), Oy tại (0; 1) |
| 6 | a = 0, b = 2 | Đường thẳng y = 2 song song trục hoành |
| 7 | Lab L13 phần Phân số: 1/2 và 2/4; mẫu số 0 | Bằng nhau, nhỏ hơn 3/4; mẫu số 0 báo lỗi |
| 8 | Lab L13 Thuật toán tìm kiếm, dãy 16 phần tử | Nhị phân tối đa 5 bước, tuần tự tối đa 16 bước |

Cách phát hiện sai: nếu ca 3 cho chu kỳ khác, kiểm lại góc lệch và lực cản; nếu ca 5 lệch, kiểm cách gõ phương trình. Mô phỏng không qua ca kiểm thì không dùng với lớp.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: phòng học không có mạng. Tải trước bản ngoại tuyến được giấy phép cho phép (ứng dụng GeoGebra cài máy, bản HTML5 tải về của PhET nếu có), hoặc dùng lab tự xây chạy cục bộ. Thử mở khi đã tắt Wi-Fi trước buổi học. Không có máy chiếu: dùng bản in và vật thật.

**Phương án ngoại tuyến và bản in:** in phiếu B, C và bảng D; con lắc bằng sợi chỉ và đai ốc, thước dây, đồng hồ bấm giây; đo 10 dao động rồi chia 10. Đồ thị: giấy kẻ ô, học sinh vẽ y = x + 1 và y = x + 3 trên cùng hệ trục. Kết quả đo thật lệch vài phần trăm so với bảng là bình thường; đó là dịp nói về sai số.

### Mầm non
Trẻ không dùng màn hình. GV dùng **Thẻ tranh mầm non** trong Lab L14 để in thẻ, và tổ chức "đoán – thử – nói" với vật thật: vật nào chìm, vật nào nổi; trẻ đặt vật vào khay "đoán chìm/đoán nổi" trước khi thả vào chậu nước. Không chụp ảnh trẻ đưa lên nền tảng nào.

### Tiểu học
Phân số: trẻ gấp, tô bánh giấy chia đều trước; GV chiếu **Lab L13 phần Phân số** để kiểm 1/2 = 2/4. Học sinh nói dự đoán bằng thẻ, GV thao tác trên máy. Không giao tài khoản cho học sinh.

### THCS
Đồ thị bậc nhất bằng GeoGebra hoặc Lab L13 phần Đồ thị hàm số; nhóm 3–4 em một máy, phiếu C. Sinh học dùng Lab L14 phần Tế bào, Chuỗi thức ăn theo cùng chu trình: đoán "bỏ một mắt xích thì sao" trước khi bấm.

### THPT
Vật lý: con lắc PhET hoặc Lab L13, phiếu B; học sinh tự đề xuất biến thứ hai để kiểm (g). Tin học: Lab L13 Thuật toán tìm kiếm, dự đoán số bước tối đa trước khi chạy. Nếu học sinh dùng nền tảng có tài khoản, kiểm điều khoản độ tuổi trên trang chính thức và quy định của trường trước.

**Cảnh báo pháp lý:** dùng công nghệ số trong dạy học phải an toàn, hiệu quả, có kiểm soát (TT 15/2026, Điều 17 khoản 5). Không yêu cầu học sinh tạo tài khoản, không đưa tên, ảnh học sinh lên nền tảng mô phỏng; xử lý dữ liệu cá nhân theo nguyên tắc ở Điều 3 Luật 91/2025, dữ liệu trẻ em theo Điều 24. Điều kiện nhúng, tải, sửa mô phỏng theo giấy phép trên trang chính thức của nhà phát triển. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): tỷ lệ tiết dùng mô phỏng có phiếu dự đoán viết trước (baseline: 3 tiết dự giờ đầu, ở tình huống mục 1 là 0/3); tỷ lệ học sinh trả lời đúng câu hỏi khái niệm cuối tiết; số mô phỏng của tổ có phiếu A đầy đủ; số tiết bị gián đoạn do mạng.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Kể lại ba tiết dự giờ ở mục 1 | "Vì sao 19/36 em nói khối lượng?" |
| 5–12 | Cả tổ làm phiếu B như học sinh: viết dự đoán, giơ thẻ | "Bao nhiêu người chọn gấp 4?" |
| 12–20 | TTCM chạy Lab L13 phần Con lắc, đổi từng biến; mọi người điền bảng | "Biến nào đang giữ nguyên?" |
| 20–28 | Cặp đôi điền phiếu A cho một mô phỏng ngoài, đọc giấy phép trên trang chính thức | "Trang này có cho nhúng vào LMS không? Đọc ở đâu?" |
| 28–38 | Mỗi cặp viết 2 câu dự đoán cho chủ đề của mình, đổi phiếu góp ý | "Phương án nhiễu có phải quan niệm sai thật không?" |
| 38–45 | Chốt quy ước tổ: dự đoán viết trước, một biến mỗi lần, có dự phòng ngoại tuyến | "Mất mạng thì tiết của bạn chạy thế nào?" |

Hoạt động đồng đẳng: hai GV dạy thử cho nhau 10 phút, người dự ghi số lần GV tự nói đáp án. Hỗ trợ 1:1: với GV ít dùng máy, bắt đầu bằng Lab L13 (không cần tài khoản, không cài đặt), chỉ thao tác nút Làm lại và một thanh trượt.

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P6**: phiếu A đã điền (giấy phép, ngày đọc), phiếu POE của hoạt động, bảng ca kiểm thử đã đánh dấu, ghi chú dạy thử (câu dự đoán sai nhiều nhất).

Hành động tiếp theo: trong 30 ngày, mỗi GV của tổ dạy một tiết có mô phỏng theo chu trình dự đoán–quan sát–giải thích; tổ lập danh mục mô phỏng đã kiểm (tên, nguồn chính thức, giấy phép, ngày đọc, ca kiểm thử đạt).
