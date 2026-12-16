---
id: tool-t04-eoffice-chu-ky-so
kind: tool
code: T04
title: eOffice và chữ ký số – luồng văn bản đúng thẩm quyền
summary: Văn bản đến bị chuyển qua tin nhắn, dự thảo dán ảnh chữ ký scan rồi gửi đi. Bài này tập luồng tiếp nhận, phân công, xử lý, duyệt, ký số đúng thẩm quyền, phát hành và lưu hồ sơ trên bộ văn bản giả, và phân biệt chữ ký ảnh với chữ ký số kiểm tra được.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV, TTCM]
proficiency: thanh-thao
objectives:
  - Đi hết 7 bước luồng văn bản trên bộ hồ sơ giả, mỗi bước ghi đúng người làm và người có thẩm quyền
  - Phân biệt chữ ký ảnh và chữ ký số hợp lệ bằng 4 điểm kiểm tra trên bảng chữ ký của tệp PDF
  - Lập "hồ sơ giả đã duyệt" gồm văn bản đến, phiếu xử lý, dự thảo có lịch sử phiên bản và nhãn duyệt mô phỏng
prerequisites:
  - Tài khoản trên hệ thống quản lý văn bản và điều hành (eOffice) do địa phương cấp, nếu có; không bắt buộc khi tập bằng bản in
  - Biết mở tệp PDF và Word trên máy tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L02]
resourceIds: [tpl-t04-ho-so-van-ban-gia, ds-t02-cau-lac-bo]
legalRefs:
  - id: nd30-2020
  - id: tt70-2026
    article: Điều 9 – ký số học bạ số; Điều 22 khoản 6 – quy chế nội bộ phân quyền
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
keywords: [eoffice, quản lý văn bản, văn bản đến, văn bản đi, phân công xử lý, trình ký, ký số, chữ ký số, chứng thư số, chữ ký scan, chữ ký ảnh, usb token, ký số từ xa, học bạ số, văn thư, lưu hồ sơ]
assessment:
  rubric:
    - criterion: Luồng xử lý
      levels:
        - Không theo luồng, chuyển văn bản qua tin nhắn
        - Có vài bước nhưng thiếu vào sổ hoặc thiếu phân công có hạn
        - Đủ 7 bước, mỗi bước có người làm, thẩm quyền, hạn
        - Như mức 2, có xử lý trường hợp trả lại và lịch sử phiên bản v1 → v2
    - criterion: Chữ ký
      levels:
        - Dán ảnh chữ ký và coi là đã ký
        - Biết chữ ký ảnh không thay chữ ký số nhưng không kiểm tra được
        - Kiểm tra được người ký, thời điểm, toàn vẹn, hiệu lực chứng thư trên PDF mẫu
        - Như mức 2, xử lý đúng trường hợp "không xác định được" và báo văn thư
    - criterion: Thẩm quyền và an toàn
      levels:
        - Người không có thẩm quyền ký hoặc dùng chung thiết bị ký, mã PIN
        - Đúng người ký nhưng không có quy chế giao ký thay
        - Đúng thẩm quyền, khóa ký do người được cấp giữ riêng
        - Như mức 2, quy chế nội bộ ghi rõ ai ký loại văn bản nào, có người dự phòng
  questions:
    - q: Dự thảo báo cáo có hình chữ ký của Hiệu trưởng được dán vào từ ảnh scan, xuất PDF rồi gửi đi. Văn bản này đã được ký số chưa?
      options:
        - Rồi, vì có hình chữ ký và con dấu
        - Rồi, nếu ảnh có độ phân giải cao
        - Chưa; hình ảnh không phải chữ ký số, không kiểm tra được người ký và toàn vẹn
      answer: 2
      explain: Chữ ký số là dữ liệu mật mã gắn với chứng thư số, tạo bằng khóa bí mật của người ký. Ảnh chữ ký ai cũng chép được và văn bản sửa sau đó không ai biết.
    - q: Mở PDF nhận được, bảng chữ ký báo "tài liệu đã bị thay đổi sau khi ký". Nên làm gì?
      options:
        - Vẫn dùng vì tên người ký đúng
        - Không dùng bản này làm căn cứ, báo văn thư và đề nghị nơi gửi cung cấp lại
        - Tự sửa lại nội dung cho khớp
      answer: 1
      explain: Báo toàn vẹn bị phá nghĩa là nội dung hiện tại không còn là nội dung đã ký. Văn thư xác minh với nơi gửi.
    - q: PHT muốn nhờ văn thư cầm USB ký số của mình để "ký hộ" khi đi công tác. Đúng hay sai?
      options:
        - Sai; khóa ký và mã PIN do người được cấp giữ riêng; khi vắng, giao người có thẩm quyền khác ký theo quy chế
        - Đúng, nếu PHT nhắn tin đồng ý
        - Đúng với văn bản không quan trọng
      answer: 0
      explain: Chữ ký số gắn với một người. Đưa thiết bị và mã PIN cho người khác là người khác ký dưới tên mình.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn văn thư – pháp chế
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) nhận văn bản giả số 15/GIẢ-TH ngày 02/3/2027, đề nghị báo cáo số liệu câu lạc bộ học kỳ I, hạn trước 20/3/2027. Chuyện đã xảy ra ở một năm trước, khi trường chưa làm theo luồng:

- Văn thư chụp màn hình văn bản gửi vào nhóm tin nhắn. Không ai được giao chủ trì, đến hạn mới nhớ.
- PHT soạn báo cáo, dán ảnh scan chữ ký của Hiệu trưởng (HT) vào cuối trang, xuất PDF gửi đi khi HT chưa đọc.
- Bản gửi đi có số liệu khác bản HT duyệt miệng; không còn dấu vết bản nào là bản cuối.
- Văn bản đến và văn bản đi nằm ở hai máy, không có hồ sơ công việc.

Hệ quả: văn bản không có giá trị như văn bản được ký hợp lệ, người không có thẩm quyền "ký" thay, số liệu sai không truy được, hồ sơ thất lạc.

Bài đi qua ba lớp: **hiểu công nghệ** (eOffice là gì, chữ ký số khác chữ ký ảnh thế nào), **thao tác** (7 bước trên hệ thống, kiểm tra chữ ký số trên PDF) và **tạo sản phẩm** (hồ sơ giả đã duyệt). Bộ hồ sơ trong bài là **văn bản giả**, có nhãn "VĂN BẢN GIẢ – DÙNG TẬP HUẤN". **Không ký số thật** lên văn bản giả; ký số thật chỉ làm trên hệ thống được cấp phép, với văn bản thật, đúng thẩm quyền.

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** Nhóm công cụ này gồm hai thứ khác nhau:

- **eOffice** – hệ thống quản lý văn bản và điều hành: con đường văn bản đi qua (vào sổ, chuyển, giao việc, trình, phát hành, lưu). Mỗi địa phương có thể dùng một sản phẩm khác nhau, tên nút khác nhau.
- **Chữ ký số**: cách xác nhận "ai đã đồng ý với đúng nội dung này". Người ký dùng **khóa bí mật** (trong USB token, SIM ký số hoặc dịch vụ ký số từ xa, mở bằng mã PIN) gắn với **chứng thư số** do tổ chức cung cấp dịch vụ chứng thực cấp. Ai cũng kiểm tra được bằng phần mềm.

Ẩn dụ: eOffice là **đường ống** nối các phòng; chữ ký số là **niêm phong có số seri**. Ảnh chữ ký scan giống một tờ giấy in hình niêm phong: trông giống, nhưng ai cũng in được và bóc ra dán lại không ai biết.

| | Chữ ký ảnh (ảnh scan dán vào) | Chữ ký số hợp lệ |
|---|---|---|
| Là gì | Tệp ảnh chữ ký tay | Dữ liệu mật mã gắn với văn bản và chứng thư số |
| Ai tạo được | Bất kỳ ai có tệp ảnh | Chỉ người giữ khóa bí mật và mã PIN |
| Sửa văn bản sau khi ký | Không phát hiện được | Công cụ kiểm tra báo không còn toàn vẹn |
| Kiểm tra | Nhìn bằng mắt | Kiểm tra được người ký, thời điểm, toàn vẹn, hiệu lực chứng thư |
| Hình chữ ký hiện trên trang | Có | Có thể có (chỉ là phần hiển thị), giá trị nằm ở dữ liệu ký |

Thuật ngữ hay nhầm:

| Thuật ngữ | Nghĩa | Không phải là |
|---|---|---|
| Duyệt | Người có thẩm quyền đồng ý nội dung | Ký số (duyệt có thể diễn ra trước khi ký) |
| Thẩm quyền ký | Người được quy định hoặc được giao ký loại văn bản đó | Người soạn văn bản |
| Chứng thư số | "Giấy tờ" điện tử gắn khóa với một người/tổ chức, có thời hạn | Tài khoản đăng nhập eOffice |
| Văn bản đến/đi | Văn bản nhận vào/phát hành ra, có số trong sổ | Tệp gửi qua tin nhắn |

Ví dụ đúng: HT đọc dự thảo v2 trên eOffice, bấm **Ký số**, nhập mã PIN thiết bị của mình; văn thư cấp số và phát hành; PDF nhận được mở bảng chữ ký thấy tên HT, thời điểm, "tài liệu chưa bị sửa".

Phản ví dụ: PHT dán ảnh chữ ký HT; hoặc văn thư cầm USB ký số của HT "ký hộ" khi HT đi vắng.

Căn cứ: NĐ 30/2020/NĐ-CP là văn bản về công tác văn thư. Quy định về giao dịch điện tử và chữ ký số: theo quy định hiện hành (cần kiểm tra văn bản). Với **học bạ số**, ký số theo Điều 9 TT 70/2026; nhà trường ban hành quy chế nội bộ phân quyền theo Điều 22 khoản 6. Ai ký, ký khi nào: đọc trực tiếp Điều 9, không suy ra từ bài này.

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) ở bước nào người có thẩm quyền quyết định nội dung? (b) tệp nào chỉ có hình chữ ký? (c) bảng chữ ký cần cho thấy những gì?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t04-fig1-t t04-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t04-fig1-t">Mockup luồng văn bản trên eOffice và so sánh hai tệp PDF</title>
<desc id="t04-fig1-d">Hàng trên là thanh luồng của eOffice giản lược với 5 nút đánh số: 1 Vào sổ văn bản đến, 2 Phân công, 3 Xử lý dự thảo, 4 Trình duyệt, 5 Ký số và phát hành. Hàng dưới bên trái là tệp A có hình chữ ký dán vào, bảng chữ ký ghi Không có chữ ký số. Bên phải là tệp B, số 6 chỉ bảng chữ ký: người ký Hiệu trưởng giả lập, thời điểm ký, tài liệu chưa bị sửa, chứng thư còn hiệu lực. Góc dưới ghi văn bản giả dùng tập huấn.</desc>
<style>.p{fill:#eef3f8;stroke:#1f3a5f}.c{fill:#fff;stroke:#1f3a5f}.w{fill:#fdecea;stroke:#a33;stroke-width:2}.d{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.o{fill:#b45309}.a{stroke:#334;stroke-width:2;marker-end:url(#t04-arr)}</style>
<defs><marker id="t04-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
<rect x="5" y="5" width="710" height="290" rx="8" class="p"/>
<text x="15" y="26" class="b">eOffice (giản lược) · Văn bản đến số 045 · 15/GIẢ-TH</text>
<rect x="15" y="40" width="120" height="44" rx="6" class="c"/><text x="25" y="60" class="b">Vào sổ</text><text x="25" y="76" class="t">Văn thư</text>
<rect x="157" y="40" width="120" height="44" rx="6" class="c"/><text x="167" y="60" class="b">Phân công</text><text x="167" y="76" class="t">HT · hạn 15/3</text>
<rect x="299" y="40" width="120" height="44" rx="6" class="c"/><text x="309" y="60" class="b">Xử lý dự thảo</text><text x="309" y="76" class="t">PHT · v1 → v2</text>
<rect x="441" y="40" width="120" height="44" rx="6" class="c"/><text x="451" y="60" class="b">Trình duyệt</text><text x="451" y="76" class="t">HT duyệt/trả lại</text>
<rect x="583" y="40" width="122" height="44" rx="6" class="d"/><text x="593" y="60" class="b">Ký số, phát hành</text><text x="593" y="76" class="t">đúng thẩm quyền</text>
<line x1="135" y1="62" x2="155" y2="62" class="a"/><line x1="277" y1="62" x2="297" y2="62" class="a"/><line x1="419" y1="62" x2="439" y2="62" class="a"/><line x1="561" y1="62" x2="581" y2="62" class="a"/>
<circle cx="130" cy="44" r="10" class="o"/><text x="126" y="48" class="n">1</text>
<circle cx="272" cy="44" r="10" class="o"/><text x="268" y="48" class="n">2</text>
<circle cx="414" cy="44" r="10" class="o"/><text x="410" y="48" class="n">3</text>
<circle cx="556" cy="44" r="10" class="o"/><text x="552" y="48" class="n">4</text>
<circle cx="700" cy="44" r="10" class="o"/><text x="696" y="48" class="n">5</text>
<rect x="15" y="104" width="335" height="160" rx="6" class="w"/>
<text x="27" y="126" class="b">Tệp A – có hình chữ ký dán vào</text>
<text x="27" y="150" class="t">HIỆU TRƯỞNG</text>
<path d="M30 175 q20 -20 40 0 t40 0 t40 -5" fill="none" stroke="#10233f" stroke-width="2"/>
<text x="27" y="206" class="b">Bảng chữ ký: Không có chữ ký số</text>
<text x="27" y="226" class="t">Ai cũng chép được ảnh; sửa nội dung không ai biết</text>
<text x="27" y="246" class="t">→ không dùng làm văn bản đã ký</text>
<rect x="370" y="104" width="335" height="160" rx="6" class="d"/>
<text x="382" y="126" class="b">Tệp B – có chữ ký số</text>
<circle cx="690" cy="122" r="10" class="o"/><text x="686" y="126" class="n">6</text>
<text x="382" y="150" class="t">Bảng chữ ký:</text>
<text x="382" y="170" class="t">✓ Người ký: Hiệu trưởng (giả lập)</text>
<text x="382" y="190" class="t">✓ Thời điểm ký: 17/03/2027 09:12</text>
<text x="382" y="210" class="t">✓ Tài liệu chưa bị sửa sau khi ký</text>
<text x="382" y="230" class="t">✓ Chứng thư còn hiệu lực khi ký</text>
<text x="382" y="250" class="t">Hình chữ ký chỉ là phần hiển thị</text>
<text x="15" y="284" class="b">VĂN BẢN GIẢ – DÙNG TẬP HUẤN · khung đỏ = không đạt, khung xanh = kiểm tra được</text>
</svg>
<figcaption>Hình 1. Luồng 5 nút trên eOffice và hai tệp PDF so sánh chữ ký, đánh số theo bước ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; văn bản và người ký giả lập).</figcaption>
</figure>

Đáp án: (a) bước 4, trình duyệt; (b) tệp A; (c) người ký, thời điểm, toàn vẹn, hiệu lực chứng thư.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: eOffice + ký số được cấp | Đi đủ 7 bước trên hệ thống | Do địa phương/cơ quan cấp; chứng thư số theo gói của nhà cung cấp, kiểm tra trang chính thức | Trình duyệt, ứng dụng di động (tùy sản phẩm) | Phụ thuộc mạng và tài khoản được cấp | **Mặc định** cho văn bản thật |
| Bản in + sổ văn thư | Luồng giấy, chữ ký tay, đóng dấu | Thấp | Không cần mạng | Chậm, khó tìm lại | Khi hệ thống gặp sự cố, theo quy định hiện hành |
| AI chat | Gợi ý dàn ý dự thảo từ yêu cầu của văn bản đến (không dán văn bản có dữ liệu cá nhân) | Miễn phí/trả phí tùy dịch vụ | Cần mạng | Có thể bịa số hiệu, căn cứ | Chỉ để có bản nháp lời văn; người soạn kiểm từng số |
| AI Agent | Sắp tệp, đối chiếu số liệu với bảng | Môi trường được phép | Do quản trị viên cấp | **Không được** trình, ký, phát hành thay người | Chỉ với tệp giả hoặc tệp đã được phép |
| Nền tảng sẵn có khác (học bạ số, phần mềm quản lý trường) | Ký số trong chức năng chuyên biệt | Theo hợp đồng | Theo phân quyền | Quy trình riêng từng hệ thống | Học bạ số: theo Điều 9 TT 70/2026 và quy chế nội bộ |

Khác biệt giữa hai "sản phẩm" trong nhóm: eOffice quản **đường đi và trạng thái** của văn bản; chữ ký số quản **ai đồng ý với nội dung nào**. Có eOffice mà dán ảnh chữ ký thì luồng vẫn sai; có chữ ký số mà gửi qua tin nhắn thì không có sổ, không có hồ sơ. Các hình thức ký số (USB token, SIM, ký số từ xa) khác nhau ở thiết bị giữ khóa; thao tác cụ thể theo hướng dẫn của nhà cung cấp.

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | USB token thường dùng trên Windows 10/11; hỗ trợ macOS và di động tùy nhà cung cấp (kiểm tra trang chính thức); trình duyệt theo yêu cầu của eOffice địa phương. Có thể cần cài phần mềm ký (plugin) do nhà cung cấp phát hành |
| Tài khoản cần có | Tài khoản eOffice do địa phương cấp; chứng thư số cá nhân (người có thẩm quyền ký) và của cơ quan (văn thư) theo quy chế |
| Miễn phí/trả phí | Kiểm tra trang chính thức của nhà cung cấp chứng thư và đơn vị quản lý hệ thống |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Mỗi địa phương dùng sản phẩm eOffice khác nhau; tên nút dưới đây là tên chức năng phổ biến. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Khi tập, dùng tài khoản thử hoặc bản in `tpl-t04-ho-so-van-ban-gia`.

**Bước 1. Tiếp nhận, vào sổ (①).** Văn thư mở **Văn bản đến** → văn bản 15/GIẢ-TH → kiểm tra nơi gửi, số, ngày, trích yếu → **Vào sổ** (số đến 045) → **Chuyển** cho HT.
- Kết quả: văn bản có số đến, trạng thái "chờ phân công".
- Lỗi thường gặp: vào sổ trùng do văn bản đến cả qua hệ thống và thư điện tử. Cách sửa: tra số, ngày, nơi gửi trước khi vào sổ; nếu trùng, ghi chú "bản trùng".

**Bước 2. Phân công (②).** HT mở văn bản → **Chuyển xử lý** / **Bút phê**: ghi "Giao PHT chủ trì, tổ C phối hợp, trình trước 15/3".
- Kết quả: PHT thấy văn bản trong mục "cần xử lý" với hạn.
- Lỗi thường gặp: giao "các bộ phận liên quan". Cách sửa: một người chủ trì (A), người phối hợp ghi rõ; tập trước bằng **Lab L02** (mỗi nhiệm vụ đúng một A).

**Bước 3. Xử lý, soạn dự thảo (③).** PHT lấy số liệu sạch từ bài T02 (66/80 buổi, 8 dòng hợp lệ, 3 chưa đủ dữ liệu), soạn dự thảo v1 theo mục C của tài nguyên, **Đính kèm dự thảo** vào văn bản.
- Lỗi thường gặp: dùng số liệu chưa làm sạch, hoặc đặt tên tệp "baocao_final_final". Cách sửa: tên theo quy tắc T01 (`2027-03-15_BaoCao_CLB_v1`).

**Bước 4. Trình duyệt (④).** PHT bấm **Trình ký** / **Trình duyệt** cho HT. HT đọc, nếu cần sửa thì **Trả lại** kèm ý kiến ("ghi rõ 3 trường hợp đang xác minh"). PHT sửa thành v2, trình lại.
- Kết quả: lịch sử có v1 (trả lại, lý do) và v2.
- Lỗi thường gặp: sửa thẳng lên v1, mất bản cũ. Cách sửa: luôn tải lên phiên bản mới.

**Bước 5. Ký số đúng thẩm quyền, phát hành (⑤).** Với văn bản thật: HT (hoặc người được giao ký theo quy chế, ký đúng thể thức theo quy định hiện hành về văn thư) bấm **Ký số**, cắm thiết bị hoặc xác nhận trên ứng dụng ký từ xa, nhập mã PIN của chính mình. Văn thư **Cấp số** văn bản đi, thực hiện bước ký số của cơ quan nếu quy trình yêu cầu, **Phát hành**.
- Khi tập với văn bản giả: **không ký số**; dán nhãn "ĐÃ DUYỆT (mô phỏng) – không phải chữ ký số", ghi vai trò người duyệt và ngày.
- Lỗi thường gặp: báo lỗi không nhận thiết bị. Cách sửa: kiểm tra phần mềm ký/plugin của nhà cung cấp đã cài và đang chạy; không mượn thiết bị người khác.

**Bước 6. Kiểm tra chữ ký số trên PDF (⑥).** Mở tệp bằng trình đọc PDF hỗ trợ chữ ký số hoặc công cụ kiểm tra chữ ký số chính thức (kiểm tra trang chính thức của cơ quan/nhà cung cấp) → mở **Bảng chữ ký** (Signature panel). Đọc 4 điểm: người ký, thời điểm, tài liệu chưa bị sửa, chứng thư còn hiệu lực.
- Lỗi thường gặp: trình đọc báo "không xác định được hiệu lực" vì máy chưa tin cậy chứng thư gốc. Cách sửa: chưa kết luận là giả; kiểm tra lại bằng công cụ chính thức, hỏi văn thư.

**Bước 7. Lập hồ sơ công việc.** **Hồ sơ** → tạo hồ sơ "Báo cáo CLB HK I" → thêm văn bản đến, dự thảo v1, v2, văn bản đi đã phát hành, phiếu xử lý.

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: hồ sơ giả đã duyệt.**

Đầu vào: tài nguyên `tpl-t04-ho-so-van-ban-gia` (văn bản đến giả, phiếu luồng 7 bước, dự thảo v1, checklist chữ ký số); số liệu từ `ds-t02-cau-lac-bo`.

Làm theo nhóm 4 người, mỗi người một vai: văn thư, HT, PHT, TT tổ C.

1. Mở **Lab L02**, gán R/A cho 5 nhiệm vụ: tiếp nhận, phân công, soạn dự thảo, duyệt, phát hành. Sửa đến khi mỗi nhiệm vụ có đúng một A.
2. Văn thư điền số đến, chuyển phiếu cho HT. HT ghi ý kiến phân công và hạn.
3. PHT và TT tổ C điền số liệu vào dự thảo v1. HT trả lại với một yêu cầu sửa; PHT làm v2, ghi lý do.
4. HT dán nhãn "ĐÃ DUYỆT (mô phỏng)". Văn thư ghi số đi giả, đánh dấu phiếu.
5. Cả nhóm dùng checklist mục D kiểm tra hai tệp PDF giảng viên chuẩn bị (một tệp có ảnh chữ ký, một tệp có chữ ký số hợp lệ của văn bản công khai). Ghi kết quả 4 điểm.
6. Gom thành hồ sơ: văn bản đến, phiếu, v1, v2, bản duyệt mô phỏng, kết quả kiểm tra.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng: "Hồ sơ Báo cáo CLB HK I (giả lập): văn bản đến số 045, phân công PHT chủ trì hạn 15/3; dự thảo v1 trả lại ngày 16/3 vì thiếu ghi chú 3 trường hợp xác minh; v2 duyệt mô phỏng ngày 17/3; số liệu 66/80 buổi (82,5%) trên 8 dòng hợp lệ. Tệp A: chỉ có hình chữ ký, không đạt. Tệp B: đủ 4 điểm kiểm tra."

Checklist:

- [ ] Có số đến và ngày vào sổ.
- [ ] Phân công có một người chủ trì và hạn.
- [ ] Có cả v1 và v2, lý do trả lại được ghi.
- [ ] Không có ảnh chữ ký scan ở bất kỳ phiên bản nào.
- [ ] Nhãn duyệt ghi rõ "mô phỏng – không phải chữ ký số".
- [ ] Kết quả kiểm tra tệp B ghi đủ 4 điểm.
- [ ] Không có dữ liệu cá nhân học sinh trong văn bản.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Tệp PDF chỉ có ảnh chữ ký | Bảng chữ ký: không có chữ ký số → không đạt |
| 2 | Tệp có chữ ký số, mở bằng trình sửa PDF, sửa một chữ, lưu lại | Kiểm tra lại báo tài liệu đã bị thay đổi sau khi ký |
| 3 | Phân công ghi "các bộ phận liên quan" | Trả lại, yêu cầu một người chủ trì |
| 4 | Người ký trong chứng thư khác người ghi ở phần ký | Không dùng, báo văn thư |
| 5 | Trình đọc báo "không xác định được" | Chưa kết luận giả; kiểm tra bằng công cụ chính thức |
| 6 | Văn thư được nhờ cầm thiết bị ký của HT | Từ chối; theo quy chế giao ký |

Cách phát hiện sai nhanh: nếu tệp PDF không có bảng chữ ký hoặc bảng trống mà vẫn "trông như đã ký", đó là chữ ký ảnh.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: HT đi công tác đúng ngày hạn. Không "ký hộ"; người được giao ký theo quy chế nội bộ ký đúng thẩm quyền, hoặc HT ký từ xa nếu hình thức ký số của mình cho phép.

### Mầm non
Văn bản thường gặp: kế hoạch bán trú, thông báo thu chi theo quy định. Hồ sơ có thông tin sức khỏe trẻ không đính kèm vào văn bản phát hành rộng; chỉ gửi số liệu tổng hợp.

### Tiểu học
Ngoài văn bản hành chính, chú ý học bạ số: ký số theo Điều 9 TT 70/2026, phân quyền theo quy chế nội bộ (Điều 22 khoản 6). Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; bài này không hướng dẫn nội dung đánh giá.

### THCS
Báo cáo số liệu cho cấp trên đi qua eOffice; số liệu lấy từ bảng đã làm sạch (T02) và ghi mẫu số. Học bạ số: như Tiểu học, đối chiếu Điều 9 TT 70/2026.

### THPT
Văn bản liên quan thi, tuyển sinh có hạn chặt: đặt hạn nội bộ sớm hơn hạn cấp trên ít nhất 2 ngày làm việc. Học bạ số: đối chiếu Điều 9 TT 70/2026.

**Phương án ngoại tuyến và bản in:** khi eOffice hoặc mạng gặp sự cố, xử lý theo phương án dự phòng trong quy chế của trường và quy định hiện hành về văn thư; ghi lại để cập nhật lên hệ thống khi khôi phục. Tập huấn không cần mạng: in `tpl-t04-ho-so-van-ban-gia`, đóng vai theo nhóm, dùng nhãn duyệt mô phỏng.

**Cảnh báo pháp lý:** NĐ 30/2020/NĐ-CP là văn bản về công tác văn thư; bài không trích điều cụ thể của nghị định này. Giá trị pháp lý của chữ ký số theo quy định hiện hành về giao dịch điện tử và chữ ký số (cần kiểm tra văn bản). Học bạ số ký số theo Điều 9 TT 70/2026; sai sót trên học bạ số sửa theo Điều 22 khoản 8 TT 70/2026, phân quyền theo quy chế nội bộ (Điều 22 khoản 6). Hồ sơ quản lý dùng dạng điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4). Các trích dẫn này chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo trường, không xếp hạng cá nhân): số văn bản đến xử lý quá hạn mỗi tháng (baseline: tháng trước khi áp dụng); số văn bản bị trả lại vì sai thể thức; thời gian từ vào sổ đến phát hành; số văn bản còn chuyển qua tin nhắn thay cho hệ thống.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho HT hoặc văn thư hướng dẫn tổ văn phòng và PHT:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Kể tình huống ảnh chữ ký scan, chiếu Hình 1 | "Tệp A sai ở đâu?" |
| 5–15 | Đóng vai 4 người với bản in: bước 1–2 | "Ai là người chủ trì? Hạn nào?" |
| 15–25 | Bước 3–4: soạn v1, trả lại, sửa v2 | "Vì sao phải giữ v1?" |
| 25–35 | Kiểm tra hai PDF bằng checklist mục D | "Bốn điểm cần đọc trên bảng chữ ký là gì?" |
| 35–42 | Thảo luận ca 5, ca 6 của mục 7 | "Báo 'không xác định được' có phải giả không?" |
| 42–45 | Chốt quy chế giao ký của trường, người dự phòng | "Khi HT vắng, ai ký?" |

Hoạt động đồng đẳng: các nhóm đổi hồ sơ, chấm bằng checklist mục 7. Hỗ trợ 1:1: với người lần đầu dùng chữ ký số, ngồi cạnh khi họ ký văn bản thật đầu tiên trên hệ thống; người hướng dẫn không cầm thiết bị và không nhìn mã PIN.

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P3**: hồ sơ giả đã duyệt (phiếu luồng, v1, v2, nhãn duyệt mô phỏng), kết quả kiểm tra hai PDF, ma trận R/A từ Lab L02.

Hành động tiếp theo: rà quy chế nội bộ về giao ký và quản lý thiết bị ký số của trường; trong 30 ngày đếm số văn bản còn đi qua tin nhắn và đưa về hệ thống.
