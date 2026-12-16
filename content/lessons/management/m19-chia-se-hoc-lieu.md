---
id: pb-m19-chia-se-hoc-lieu
kind: playbook
code: M19
title: Chia sẻ học liệu trong tổ có phiên bản, giấy phép và phản biện
summary: Giáo viên ngại chia sẻ học liệu vì sợ bị sao chép không ghi tên, còn tổ thì không biết bản nào mới, ảnh nào được phép dùng. Bài này dựng kho học liệu có quy ước phiên bản, giấy phép Creative Commons rõ ràng, ghi nhận tác giả, phiên phản biện theo rubric trong cộng đồng chuyên môn (PLC) và quy tắc riêng cho ảnh, nhạc tạo bằng AI.
levels: [MN, TH, THCS, THPT]
roles: [TTCM, GV, PHT, HT]
proficiency: thanh-thao
objectives:
  - Đặt tên tệp và đánh số phiên bản theo quy ước, ghi nhật ký thay đổi cho mỗi học liệu
  - Giải thích được CC BY, CC BY-SA, CC BY-NC và phát hiện xung đột giấy phép khi ghép thành phần
  - Viết dòng ghi nhận tác giả đủ 5 ý cho mỗi thành phần bên ngoài, kể cả ảnh, nhạc tạo bằng AI
  - Tổ chức phiên phản biện 45 phút theo rubric 5 tiêu chí và áp dụng quy tắc đăng kho có điều kiện chặn
prerequisites:
  - Tổ có thư mục dùng chung trên Drive, OneDrive hoặc LMS của trường
  - Đã có ít nhất một học liệu tự làm (phiếu học tập, trình chiếu, video ngắn)
  - Biết lọc và nhập công thức đơn giản trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-m19]
resourceIds: [ds-m19-kho-hoc-lieu-plc, tpl-m19-phien-phan-bien-hoc-lieu]
legalRefs:
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: luat91-2025
    article: Điều 24 – dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư
  - id: luat134-2025
    article: Chưa đọc toàn văn – chỉ nêu tên và ngày hiệu lực
  - id: tt32-2018
    article: Chương trình GDPT 2018 – đối chiếu yêu cầu cần đạt
  - id: tt17-2025
    article: Sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt02-2025
    article: Khung năng lực số cho người học – 6 miền, 24 năng lực thành phần
keywords: [plc, cộng đồng chuyên môn, học liệu, chia sẻ, giấy phép, creative commons, cc by, bản quyền, phiên bản, phản biện học liệu, ảnh ai, nhạc ai, kho học liệu]
assessment:
  rubric:
    - criterion: Kho và phiên bản
      levels:
        - Tệp rải rác, nhiều bản cùng tên, không biết bản mới
        - Có thư mục chung nhưng tên tệp không theo quy ước, không có nhật ký
        - Tên tệp theo quy ước, số phiên bản đúng quy tắc, có nhật ký thay đổi và thư mục lưu trữ bản cũ
        - Như mức 2, có sổ kho (bảng) liên kết mọi học liệu với trạng thái phản biện
    - criterion: Giấy phép và ghi nhận tác giả
      levels:
        - Dùng ảnh, nhạc không rõ nguồn; không ghi giấy phép
        - Có ghi nguồn nhưng thiếu giấy phép hoặc có xung đột chưa phát hiện
        - Mọi thành phần có ghi nhận đủ 5 ý, giấy phép học liệu tương thích với thành phần
        - Như mức 2, có bằng chứng quyền cho nội dung AI tạo (công cụ, ngày, điều khoản đã lưu)
    - criterion: Phiên phản biện
      levels:
        - Không có phản biện hoặc chỉ khen chung chung
        - Có góp ý nhưng không theo rubric, không có kết luận
        - Phản biện theo rubric 5 tiêu chí, áp dụng đúng điều kiện chặn, có biên bản ngắn
        - Như mức 2, tác giả sửa và lên phiên bản đúng hạn, góp ý có mã để truy vết
    - criterion: An toàn và tôn trọng tác giả
      levels:
        - Đăng học liệu có ảnh học sinh nhận diện được hoặc bỏ tên tác giả
        - Ghi tên tác giả nhưng chia sẻ ra ngoài trường chưa được duyệt
        - Ghi tên tác giả theo quy ước, không có dữ liệu cá nhân học sinh, chia sẻ ngoài trường có duyệt
        - Như mức 2, số liệu đo theo tổ, không xếp hạng giáo viên theo số học liệu
  questions:
    - q: Cô GV E chỉnh sửa một sơ đồ tế bào có giấy phép CC BY-SA 4.0 rồi đưa vào phiếu học tập, đề xuất gắn CC BY-NC 4.0 cho cả phiếu. Điều gì sai?
      options:
        - Không sai, vì dùng trong trường là phi thương mại
        - Phần chỉnh sửa từ tài liệu BY-SA phải chia sẻ theo CC BY-SA; gắn BY-NC là thêm hạn chế, không tương thích
        - Sai vì CC BY-SA cấm chỉnh sửa
      answer: 1
      explain: BY-SA cho phép chỉnh sửa nhưng yêu cầu bản chỉnh sửa dùng cùng giấy phép. Hướng xử lý là đổi giấy phép học liệu thành CC BY-SA, hoặc thay sơ đồ bằng hình tự vẽ.
    - q: Tổ Toán đề xuất in bán đề cương ôn tập cho phụ huynh, trong đề cương có 8 bài tập lấy từ tài liệu CC BY-NC 4.0. Nên làm gì?
      options:
        - In bán bình thường vì đã ghi nguồn
        - Không in bán phần có thành phần BY-NC; thay bằng bài tập tự soạn hoặc xin phép tác giả
        - Đổi giấy phép đề cương thành CC BY là hết vấn đề
      answer: 1
      explain: BY-NC không cho dùng vào mục đích thương mại, kể cả khi đã ghi nguồn. Người dùng lại không được tự đổi giấy phép của phần gốc. Việc thu tiền tài liệu còn phải theo quy định tài chính hiện hành.
    - q: Học liệu HL05 đạt 3, 3, 3, 3 ở bốn tiêu chí đầu nhưng có ảnh lớp học thấy rõ mặt học sinh (D5 = 0). Tổng 12/15. Kết luận theo quy tắc đăng kho?
      options:
        - Đăng kho vì tổng 12 lớn hơn 10
        - Chưa đăng; tiêu chí nào bằng 0 thì chặn, thay ảnh rồi phản biện lại tiêu chí D5
        - Đăng kho nhưng làm mờ một nửa ảnh
      answer: 1
      explain: Điều kiện chặn đứng trước điểm tổng. Ảnh học sinh nhận diện được không đưa vào kho chung khi chưa có đồng ý theo quy định; cách an toàn nhất là thay bằng hình minh họa không có người.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn cộng đồng học tập và học liệu
    name: null
    date: null
  - role: Pháp lý sở hữu trí tuệ
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường THCS giả lập) có 5 tổ chuyên môn. Đầu năm học, nhà trường đề nghị các tổ "chia sẻ học liệu lên Drive chung". Sau một học kỳ (tình huống giả lập):

- Thư mục tổ Toán có 4 tệp "Phieu ti le thuc", "Phieu ti le thuc (1)", "Phieu ti le thuc moi", "Phieu ti le thuc FINAL". Không ai biết bản nào đã sửa lỗi đáp án.
- Thầy GV A thấy phiếu của mình được tổ khác in dùng, xóa tên tác giả ở chân trang. Thầy ngừng chia sẻ.
- Bài trình chiếu KHTN dùng 3 ảnh lấy từ trang tìm kiếm, không rõ nguồn. Khi trường định gửi cho cụm trường, không ai trả lời được "có được dùng không?".
- Một video ôn tập dùng nhạc nền là bài hát đang phổ biến, đăng lên kênh của trường, bị nền tảng gắn cảnh báo bản quyền.
- Phiếu học tập Lịch sử và Địa lí có ảnh lớp học thấy rõ mặt học sinh, được chia sẻ ra ngoài trường.
- Buổi sinh hoạt chuyên môn "góp ý học liệu" chỉ có lời khen chung, không ai sửa gì.

Hệ quả: giáo viên mất động lực chia sẻ, học liệu tốt bị lẫn với bản lỗi, nhà trường có rủi ro về quyền tác giả và dữ liệu cá nhân học sinh. Mục tiêu của bài: kho học liệu của tổ có **một bản mới nhất rõ ràng**, mỗi học liệu ghi **tác giả và giấy phép**, mỗi thành phần bên ngoài có **nguồn**, và học liệu chỉ vào kho sau **phiên phản biện có tiêu chí**. Dữ liệu trong bài là hư cấu.

## 2. Hiểu bản chất

Chia sẻ học liệu khó vì thiếu ba thứ: **phiên bản** (biết bản nào dùng), **giấy phép** (biết được làm gì với nó) và **niềm tin** (tác giả được ghi tên, học liệu đã có người kiểm tra). Cộng đồng chuyên môn (PLC – professional learning community) là nơi tạo niềm tin đó: đồng nghiệp đọc, góp ý theo tiêu chí chung, tác giả sửa, tổ ghi nhận.

Ẩn dụ đời thường: kho học liệu giống thư viện nhỏ của tổ. Sách trong thư viện có tên tác giả, lần xuất bản, và nhãn ghi "đọc tại chỗ" hay "được mượn về". Giấy phép là nhãn đó.

**Giấy phép Creative Commons ở mức phổ biến** (bộ giấy phép mở do tổ chức Creative Commons soạn, bản 4.0 là phổ biến hiện nay; đây là giải thích phổ thông, không phải tư vấn pháp lý):

- **CC BY** (ghi công): người khác được sao chép, phân phối, chỉnh sửa, kể cả dùng thương mại, miễn là ghi công tác giả, ghi giấy phép, dẫn nguồn và nói rõ đã thay đổi gì.
- **CC BY-SA** (ghi công – chia sẻ tương tự): như BY, thêm điều kiện bản chỉnh sửa phải chia sẻ theo **cùng giấy phép**.
- **CC BY-NC** (ghi công – phi thương mại): như BY nhưng **không** được dùng cho mục đích thương mại (bán tài liệu, khóa học thu phí…).

Còn có các biến thể khác (ví dụ ND – không cho phép chỉnh sửa) và CC0 (từ bỏ quyền ở mức pháp luật cho phép); bài này chỉ dùng ba loại trên. Người đã nhận tài liệu theo giấy phép CC vẫn được dùng theo giấy phép đó kể cả khi tác giả đổi ý sau này, nên phải **chọn giấy phép trước khi chia sẻ**. Chỉ người có quyền với tác phẩm mới gắn được giấy phép. Với tài liệu giáo viên làm theo nhiệm vụ được giao, quyền của nhà trường và của giáo viên theo quy định hiện hành về sở hữu trí tuệ (cần kiểm tra văn bản); nhà trường nên có quy chế nội bộ nêu giấy phép mặc định cho kho chung.

| Thuật ngữ dễ nhầm | Nghĩa | Không phải là |
|---|---|---|
| Ghi nguồn | Nói lấy từ đâu | Được phép dùng (ghi nguồn không thay được giấy phép) |
| Phi thương mại (NC) | Không nhằm thu lợi, không bán | "Dùng trong trường thì cái gì cũng được" |
| Chia sẻ tương tự (SA) | Bản chỉnh sửa giữ cùng giấy phép | Cấm chỉnh sửa |
| Phiên bản | Số đánh dấu lần sửa có nhật ký (v1.0, v1.1, v2.0) | Chữ "mới", "FINAL" trong tên tệp |
| Phản biện | Đọc theo rubric, góp ý có mã, có kết luận | Khen chung hoặc chấm điểm giáo viên |

Ví dụ đúng: "Ảnh ruộng bậc thang – [tác giả] – [nguồn] – CC BY 4.0 – đã cắt khung" đặt dưới ảnh. Phản ví dụ: "Ảnh: Internet" hoặc "Nguồn: Google".

**Ảnh, nhạc tạo bằng AI tạo sinh:** quyền dùng đầu ra phụ thuộc điều khoản dịch vụ của từng công cụ, có thể thay đổi theo thời gian; kiểm tra trang chính thức tại thời điểm tạo và lưu bản chụp điều khoản kèm ngày. Không yêu cầu AI tạo "giống bài hát X", "theo phong cách họa sĩ Y" hay vẽ nhân vật có bản quyền. Không đưa ảnh học sinh vào công cụ AI để chỉnh. Ghi nhãn "tạo bằng AI (công cụ, ngày)" là quy ước nội bộ của khóa. Luật Trí tuệ nhân tạo (Luật 134/2025/QH15) có hiệu lực từ 01/03/2026; nhóm biên soạn chưa đọc toàn văn nên bài không nêu nghĩa vụ cụ thể. Việc nội dung do AI tạo có được bảo hộ quyền tác giả hay không theo quy định hiện hành (cần kiểm tra văn bản).

## 3. Quan sát trực quan

Quan sát bảng giấy phép ở trên hình: cột nào làm BY-SA khác BY, cột nào làm BY-NC khác BY. Sau đó đi theo đường phiên bản của học liệu HL02: vì sao điểm tổng 11 vẫn chưa được đăng kho.

<figure class="visual">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="m19-fig1-t m19-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m19-fig1-t">So sánh ba giấy phép CC và đường phiên bản của một học liệu qua phản biện</title>
  <desc id="m19-fig1-d">Phần trên là bảng 3 hàng, 4 cột. CC BY: phải ghi công Có, được chỉnh sửa Có, dùng thương mại Có, bản sửa cùng giấy phép Không bắt buộc. CC BY-SA: Có, Có, Có, Bắt buộc. CC BY-NC: Có, Có, Không, Không bắt buộc. Phần dưới là 5 bước: HL02 phiên bản 1.0 nộp ngày 5 tháng 12 có 3 ảnh không rõ nguồn; phiên phản biện chấm 3, 2, 1, 2, 3 tổng 11, tiêu chí quyền bằng 1 nên chặn; tác giả thay 3 ảnh bằng ảnh CC BY có ghi nhận, lên phiên bản 1.1; phản biện lại tiêu chí quyền được 3, tổng 13; tổ trưởng duyệt, đăng kho, bản 1.0 chuyển vào lưu trữ.</desc>
  <style>.m19h{font:600 13px system-ui,sans-serif;fill:#10233f}.m19s{font:12px system-ui,sans-serif;fill:#10233f}.m19c{fill:#fff;stroke:#1f3a5f;stroke-width:1}.m19k{fill:#fdecea;stroke:#a33;stroke-width:1.5}.m19g{fill:#e6f4f1;stroke:#0f766e;stroke-width:1.5}.m19a{stroke:#334;stroke-width:2;marker-end:url(#m19-arr)}</style>
  <defs><marker id="m19-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <rect x="10" y="10" width="110" height="30" class="m19c"/><text x="18" y="30" class="m19h">Giấy phép</text>
  <rect x="120" y="10" width="150" height="30" class="m19c"/><text x="128" y="30" class="m19h">Phải ghi công</text>
  <rect x="270" y="10" width="150" height="30" class="m19c"/><text x="278" y="30" class="m19h">Được chỉnh sửa</text>
  <rect x="420" y="10" width="150" height="30" class="m19c"/><text x="428" y="30" class="m19h">Dùng thương mại</text>
  <rect x="570" y="10" width="180" height="30" class="m19c"/><text x="578" y="30" class="m19h">Bản sửa cùng giấy phép</text>
  <rect x="10" y="40" width="110" height="28" class="m19c"/><text x="18" y="59" class="m19h">CC BY</text><rect x="120" y="40" width="150" height="28" class="m19c"/><text x="128" y="59" class="m19s">Có</text><rect x="270" y="40" width="150" height="28" class="m19c"/><text x="278" y="59" class="m19s">Có</text><rect x="420" y="40" width="150" height="28" class="m19c"/><text x="428" y="59" class="m19s">Có</text><rect x="570" y="40" width="180" height="28" class="m19c"/><text x="578" y="59" class="m19s">Không bắt buộc</text>
  <rect x="10" y="68" width="110" height="28" class="m19c"/><text x="18" y="87" class="m19h">CC BY-SA</text><rect x="120" y="68" width="150" height="28" class="m19c"/><text x="128" y="87" class="m19s">Có</text><rect x="270" y="68" width="150" height="28" class="m19c"/><text x="278" y="87" class="m19s">Có</text><rect x="420" y="68" width="150" height="28" class="m19c"/><text x="428" y="87" class="m19s">Có</text><rect x="570" y="68" width="180" height="28" class="m19g"/><text x="578" y="87" class="m19h">★ Bắt buộc</text>
  <rect x="10" y="96" width="110" height="28" class="m19c"/><text x="18" y="115" class="m19h">CC BY-NC</text><rect x="120" y="96" width="150" height="28" class="m19c"/><text x="128" y="115" class="m19s">Có</text><rect x="270" y="96" width="150" height="28" class="m19c"/><text x="278" y="115" class="m19s">Có</text><rect x="420" y="96" width="150" height="28" class="m19k"/><text x="428" y="115" class="m19h">★ Không</text><rect x="570" y="96" width="180" height="28" class="m19c"/><text x="578" y="115" class="m19s">Không bắt buộc</text>
  <text x="10" y="160" class="m19h">Đường phiên bản của HL02 (KHTN 8 – trình chiếu áp suất)</text>
  <rect x="10" y="172" width="132" height="92" rx="8" class="m19c"/><text x="18" y="194" class="m19h">v1.0 · 05/12</text><text x="18" y="214" class="m19s">nộp kho chờ</text><text x="18" y="232" class="m19s">3 ảnh không rõ</text><text x="18" y="250" class="m19s">nguồn</text>
  <rect x="162" y="172" width="140" height="92" rx="8" class="m19k"/><text x="170" y="194" class="m19h">Phản biện lần 1</text><text x="170" y="214" class="m19s">3·2·1·2·3 = 11</text><text x="170" y="232" class="m19s">D3 = 1 &lt; 2</text><text x="170" y="250" class="m19h">✗ chặn</text>
  <rect x="322" y="172" width="134" height="92" rx="8" class="m19c"/><text x="330" y="194" class="m19h">v1.1</text><text x="330" y="214" class="m19s">thay 3 ảnh CC BY</text><text x="330" y="232" class="m19s">ghi nhận đủ 5 ý</text><text x="330" y="250" class="m19s">nhật ký: G1</text>
  <rect x="476" y="172" width="134" height="92" rx="8" class="m19g"/><text x="484" y="194" class="m19h">Phản biện lại D3</text><text x="484" y="214" class="m19s">D3 = 3</text><text x="484" y="232" class="m19s">3·2·3·2·3 = 13</text><text x="484" y="250" class="m19h">✓ đạt điều kiện</text>
  <rect x="630" y="172" width="120" height="92" rx="8" class="m19g"/><text x="638" y="194" class="m19h">Tổ trưởng</text><text x="638" y="214" class="m19s">duyệt, đăng kho</text><text x="638" y="232" class="m19s">v1.0 → lưu trữ</text>
  <line x1="142" y1="218" x2="160" y2="218" class="m19a"/><line x1="302" y1="218" x2="320" y2="218" class="m19a"/><line x1="456" y1="218" x2="474" y2="218" class="m19a"/><line x1="610" y1="218" x2="628" y2="218" class="m19a"/>
  <text x="10" y="300" class="m19s">★ đánh dấu điểm khác với CC BY. ✗/✓ ghi bằng chữ, không chỉ bằng màu. Giải thích giấy phép ở mức phổ biến; dữ liệu giả lập.</text>
</svg>
<figcaption>Hình 1. Ba giấy phép CC và đường phiên bản của học liệu HL02 qua phiên phản biện (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Sổ kho mẫu (trích tệp `ds-m19-kho-hoc-lieu-plc`, điểm D1–D5 là điểm thống nhất sau phản biện):

| Mã | Môn | Giấy phép đề xuất | Thành phần ngoài → giấy phép | D1–D5 | Tổng |
|---|---|---|---|---|---:|
| HL01 | Toán 7 | CC BY | không có | 3·3·3·2·3 | 14 |
| HL02 | KHTN 8 | CC BY-NC | 3 ảnh → không rõ | 3·2·1·2·3 | 11 |
| HL04 | Ngữ văn 9 | CC BY-SA | khung rubric → CC BY-SA | 2·2·2·2·2 | 10 |
| HL07 | KHTN 7 | CC BY-NC | sơ đồ chỉnh sửa → CC BY-SA | 3·3·2·2·3 | 13 |
| HL08 | Toán 9 | CC BY | 8 bài tập → CC BY-NC | 3·2·2·2·3 | 12 |

Quan sát: HL07 có tổng 13 nhưng vẫn không được đăng, vì người phản biện chấm D3 = 2 mà chưa nhận ra xung đột giấy phép. Cột cờ tự động (mục 5, Bước 6) bắt được lỗi này.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thư mục + sổ kho bảng tính | Cây thư mục 4 trạng thái, quy ước tên tệp, sổ kho có cột cờ giấy phép và kết luận | Dùng tài khoản công vụ sẵn có | Cần một người giữ sổ kho; cờ chỉ bắt được lỗi theo từ khóa | **Mặc định** |
| Không AI: phiên phản biện in giấy | In học liệu và rubric (Mẫu 5), phản biện trực tiếp trong sinh hoạt chuyên môn | Thấp | Khó lưu vết góp ý; phải nhập lại vào sổ kho | Tổ thiếu máy, sinh hoạt tại phòng không có mạng |
| AI chat | Dán phiếu thông tin (không có học sinh) để rà giấy phép, soạn ghi nhận tác giả, gợi ý câu hỏi phản biện (prompt `p-m19`) | Miễn phí hoặc trả phí tùy dịch vụ | Có thể sai về giấy phép, bịa nguồn; không thay được người phản biện | Chuẩn bị phiên phản biện có nhiều học liệu |
| AI Agent | Trong môi trường được phép: đọc thư mục, kiểm tên tệp theo quy ước, liệt kê tệp thiếu phiếu thông tin, đề xuất số phiên bản | Cần môi trường Agent nhà trường cho phép | Không cho Agent đổi tên, xóa, chuyển thư mục hay chia sẻ ra ngoài; chỉ đề xuất, người duyệt áp dụng | Kho lớn, nhiều tổ |
| Nền tảng sẵn có | LMS, kho học liệu của trường/ngành có lịch sử phiên bản, phân quyền | Theo nền tảng; kiểm tra trang chính thức tại thời điểm dùng | Có thể không có trường giấy phép; quy trình phản biện vẫn phải tự tổ chức | Trường đã có kho chính thức |

Phần cốt lõi **không cần AI**: quy ước tên tệp, bảng giấy phép và rubric phản biện là đủ để kho chạy. AI chỉ giúp chuẩn bị phiên phản biện. AI **không** chấm điểm học liệu, không quyết định đăng kho, không tạo ảnh "giống" tác phẩm có bản quyền.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Drive và Google Trang tính. Bài chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. OneDrive và Excel làm tương tự.

**Bước 1. Dựng cây thư mục kho của tổ.** Trong Drive dùng chung của tổ, tạo 4 thư mục: `01_ChoPhanBien`, `02_DangSua`, `03_DaDuyet`, `99_LuuTru`. Chia sẻ: tổ viên quyền **Người chỉnh sửa** ở `01` và `02`; chỉ tổ trưởng chỉnh sửa `03` và `99`, tổ viên **Người xem**.
- Kết quả: giáo viên nộp được vào `01`, không tự chuyển được vào `03`.
- Lỗi thường gặp: mỗi giáo viên giữ học liệu ở Drive cá nhân rồi chia sẻ liên kết. Cách sửa: nộp bản vào Drive dùng chung của tổ để tệp không mất khi giáo viên chuyển trường.

**Bước 2. Đặt tên và phiên bản.** Tên tệp theo Mẫu 1: `MÔNLỚP_ChuDe_Loai_vCHÍNH.PHỤ_YYYYMMDD`. Sửa nhỏ tăng số phụ (v1.0 → v1.1); đổi mục tiêu, cấu trúc, đáp án tăng số chính (v1.3 → v2.0).
- Kết quả: `TOAN7_TiLeThuc_PhieuHT_v1.1_20261210` cho biết môn, chủ đề, loại, lần sửa, ngày.
- Lỗi thường gặp: dùng chữ "moi", "final". Cách sửa: chỉ dùng số phiên bản; bản cũ chuyển `99_LuuTru`, không xóa.
- Drive có **Quản lý phiên bản** cho tệp tải lên; quy ước tên tệp vẫn cần để người xem biết ngay bản nào mới.

**Bước 3. Tác giả điền phiếu thông tin và bảng nguồn.** Dán Mẫu 2 và Mẫu 3 vào trang cuối học liệu (hoặc tệp đi kèm cùng tên, đuôi `_ThongTin`). Mỗi ảnh, nhạc, đoạn trích, bài tập lấy từ ngoài ghi 5 ý: tên tác phẩm, tác giả, nguồn, giấy phép, đã thay đổi gì.
- Với ảnh, nhạc tạo bằng AI: ghi công cụ, ngày tạo, và lưu bản chụp điều khoản dịch vụ tại ngày tạo vào cùng thư mục.
- Lỗi thường gặp: ghi "Nguồn: Internet". Cách sửa: tìm lại nơi lấy; không tìm được thì thay bằng thành phần có giấy phép rõ hoặc tự làm.

**Bước 4. Tự kiểm tra giấy phép theo 3 câu hỏi.** Trước khi nộp vào `01_ChoPhanBien`:
1. Có thành phần BY-SA nào **đã chỉnh sửa** không? Nếu có, học liệu (hoặc phần chỉnh sửa đó) dùng CC BY-SA.
2. Có thành phần BY-NC nào không? Nếu có, học liệu không được bán hay đưa vào khóa thu phí; không gắn giấy phép cho phép thương mại cho phần đó.
3. Có thành phần không rõ nguồn hoặc chưa có bằng chứng quyền không? Nếu có, thay trước khi nộp.

**Bước 5. Lập sổ kho.** Nhập tệp `ds-m19-kho-hoc-lieu-plc` vào Trang tính, đặt tên trang `SoKho`. Cột A–S như tệp (J = giấy phép đề xuất, K = thành phần ngoài, L = giấy phép thành phần, N–R = điểm D1–D5, S = trạng thái). Dùng **Dữ liệu** → **Xác thực dữ liệu** cho N:R chỉ nhận số nguyên 0–3.

**Bước 6. Thêm cột cờ và kết luận.** Nhập ở dòng 2 rồi kéo xuống:

Cột T – Cờ giấy phép:

```
=IF(AND(ISNUMBER(SEARCH("BY-SA";L2));NOT(ISNUMBER(SEARCH("BY-SA";J2))));"XUNG ĐỘT: phần BY-SA phải giữ BY-SA";IF(AND(ISNUMBER(SEARCH("BY-NC";L2));NOT(ISNUMBER(SEARCH("BY-NC";J2))));"XUNG ĐỘT: phần NC không được cho phép thương mại";IF(AND(K2<>"không";OR(L2="";L2="không rõ";ISNUMBER(SEARCH("chưa";L2))));"THIẾU NGUỒN hoặc bằng chứng quyền";"")))
```

Cột U – Tổng: `=IF(COUNT(N2:R2)=5;SUM(N2:R2);"")`

Cột V – Kết luận:

```
=IF(COUNT(N2:R2)<5;"CHỜ PHẢN BIỆN";IF(OR(MIN(N2:R2)=0;O2<2;P2<2;T2<>"");"CHƯA ĐĂNG – sửa theo cờ";IF(U2>=10;"ĐĂNG KHO";"CHƯA ĐĂNG – tổng dưới 10")))
```

Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; nếu báo lỗi, đổi thành `,`. Cột cờ chỉ đọc từ khóa trong ô; nó không thay được người phản biện đọc học liệu. Với dữ liệu mẫu: T hiện cờ ở HL02, HL06, HL07, HL08; V ra ĐĂNG KHO ở HL01 và HL04.

**Bước 7. Tổ chức phiên phản biện 45 phút.** Mỗi phiên 1–2 học liệu, 2 người phản biện không cùng là tác giả. Người phản biện đọc trước theo rubric (Mẫu 5), chấm riêng, rồi thống nhất trong phiên. Quy tắc nói: khen cụ thể (dẫn trang, hoạt động), hỏi để hiểu, đề xuất có mã (G1, G2…). Không bình luận về con người.
- Ghi biên bản ngắn (Mẫu 6): điểm từng người, điểm thống nhất, mã góp ý, kết luận.
- Có thể dùng prompt `p-m19` để chuẩn bị câu hỏi và rà giấy phép trước phiên; điểm do người chấm.
- Lỗi thường gặp: lấy trung bình điểm hai người khi lệch nhau 2 mức. Cách sửa: hai người nêu bằng chứng, thống nhất một điểm.

**Bước 8. Sửa, duyệt, đăng và chia sẻ ra ngoài.** Tác giả sửa trong `02_DangSua`, ghi nhật ký (phiên bản, ngày, thay đổi, mã góp ý), lên số phiên bản, báo tổ trưởng. Tổ trưởng kiểm tra cột V, chuyển bản đạt vào `03_DaDuyet`, chuyển bản cũ vào `99_LuuTru`. Chia sẻ ra cụm trường hoặc công khai chỉ khi Hiệu trưởng đồng ý, giấy phép rõ và không có dữ liệu cá nhân học sinh.

**SOP 8 bước (bản tóm tắt dùng ngay):**

| # | Việc | R | A | Hạn (quy ước ví dụ) |
|---|---|---|---|---|
| 1 | Chuẩn bị học liệu, điền phiếu thông tin, bảng nguồn | GV tác giả | GV tác giả | Trước phiên 3 ngày |
| 2 | Tự kiểm tra giấy phép theo 3 câu hỏi | GV tác giả | Tổ trưởng | Trước phiên 3 ngày |
| 3 | Đặt tên, phiên bản, nộp `01_ChoPhanBien` | GV tác giả | Tổ trưởng | Trước phiên 2 ngày |
| 4 | Phiên phản biện theo rubric | 2 người phản biện | Tổ trưởng | Sinh hoạt chuyên môn 2 tuần/lần |
| 5 | Sửa, ghi nhật ký, lên phiên bản | GV tác giả | GV tác giả | 7 ngày sau phiên |
| 6 | Duyệt đăng kho nội bộ | Tổ trưởng | PHT chuyên môn | 3 ngày sau khi nhận bản sửa |
| 7 | Chia sẻ ra ngoài trường | Tổ trưởng | Hiệu trưởng | Khi có đề xuất |
| 8 | Rà kho, chuyển bản cũ, xử lý báo lỗi | Tổ trưởng | PHT chuyên môn | Mỗi học kỳ |

Tải bộ mẫu đầy đủ: tài nguyên `tpl-m19-phien-phan-bien-hoc-lieu`.

## 6. Thực hành có hướng dẫn

Tệp đầu vào: `ds-m19-kho-hoc-lieu-plc` (CSV UTF-8, 8 học liệu, dữ liệu giả lập).

1. Nhập tệp, làm Bước 5 và Bước 6. Đối chiếu cột V với bảng ca kiểm thử ở mục 7.
2. Với HL07, viết hai hướng xử lý: (a) đổi giấy phép học liệu thành CC BY-SA 4.0; (b) thay sơ đồ bằng hình tự vẽ, giữ CC BY-NC 4.0. Ghi hướng nào cần ý kiến nhà trường.
3. Với HL08 (đề xuất in bán), viết một đoạn 3 câu gửi tổ Toán giải thích vì sao không in bán phần 8 bài tập BY-NC và đề xuất cách khác.
4. Với HL06 (12 ảnh AI chưa lưu điều khoản), viết dòng ghi nhận cho một ảnh theo mẫu: "Tạo bằng [công cụ], ngày [..], theo điều khoản dịch vụ tại thời điểm tạo (đã lưu bản chụp điều khoản)". Kiểm tra trang chính thức của công cụ mà trường dùng.
5. Mở prompt `p-m19` trong thư viện, điền biến *phiếu thông tin* bằng dữ liệu HL07 (ví dụ có sẵn), *mục đích sử dụng*, *tiêu chí rubric*. Dán vào công cụ AI được nhà trường cho phép. Đối chiếu kết luận về giấy phép với Mẫu 4; gạch bỏ mọi câu cho điểm hoặc kết luận đăng kho nếu bản nháp có.
6. Đóng vai phiên phản biện 15 phút cho HL02 theo Bước 7, ghi Mẫu 6. Sau đó sửa sổ kho: HL02 lên v1.1, D3 = 3; cột V phải đổi thành ĐĂNG KHO (tổng 13, không còn cờ nếu cột L đã ghi "CC BY 4.0").

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (báo cáo kho sau phiên phản biện tháng 12, theo tổ, không xếp hạng giáo viên): "Kho học liệu tháng 12/2026: 8 học liệu nộp, 7 đã phản biện, 1 chờ phản biện (HL06, cần lưu bằng chứng điều khoản cho 12 ảnh AI trước phiên). Đăng kho 2 (HL01, HL04). Chưa đăng 5: HL02 thiếu nguồn 3 ảnh; HL03 đồ thị cần sửa (D2 = 1); HL05 có ảnh học sinh nhận diện được (D5 = 0); HL07 xung đột BY-SA với BY-NC; HL08 có thành phần BY-NC nên không in bán. Mỗi học liệu chưa đăng đã có mã góp ý và hạn sửa 7 ngày."

Checklist trước khi đưa học liệu vào `03_DaDuyet`:

- [ ] Tên tệp đúng quy ước, số phiên bản đúng quy tắc, có nhật ký thay đổi.
- [ ] Tác giả được ghi theo quy ước của trường; không ai bị xóa tên.
- [ ] Mỗi thành phần bên ngoài có ghi nhận đủ 5 ý; không còn "nguồn: Internet".
- [ ] Giấy phép học liệu tương thích với mọi thành phần (không còn cờ ở cột T).
- [ ] Nội dung AI tạo có ghi công cụ, ngày, bằng chứng điều khoản.
- [ ] Không có ảnh, tên, giọng nói học sinh nhận diện được.
- [ ] Có biên bản phản biện, đủ 5 điểm, không tiêu chí nào bằng 0, D2 ≥ 2, D3 ≥ 2, tổng ≥ 10.
- [ ] Bản cũ đã chuyển `99_LuuTru`, không bị xóa.

Ca kiểm thử (làm trên tệp `ds-m19-kho-hoc-lieu-plc`):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | HL01: 3·3·3·2·3, không thành phần ngoài | Tổng 14, không cờ, ĐĂNG KHO |
| 2 | HL02: 3·2·1·2·3, ảnh "không rõ" | Tổng 11; cờ THIẾU NGUỒN; CHƯA ĐĂNG (D3 = 1) |
| 3 | HL03: 2·1·3·2·2, nhạc AI đã lưu điều khoản | Tổng 10; không cờ; CHƯA ĐĂNG (D2 = 1) |
| 4 | HL04: 2·2·2·2·2, thành phần BY-SA, học liệu BY-SA | Tổng 10; không cờ; ĐĂNG KHO |
| 5 | HL05: 3·3·3·3·0 | Tổng 12; CHƯA ĐĂNG (D5 = 0 chặn) |
| 6 | HL06: chưa có điểm | CHỜ PHẢN BIỆN; cờ THIẾU NGUỒN hoặc bằng chứng quyền |
| 7 | HL07: thành phần BY-SA, học liệu BY-NC, tổng 13 | Cờ XUNG ĐỘT BY-SA; CHƯA ĐĂNG dù tổng 13 |
| 8 | HL08: thành phần BY-NC, học liệu BY, đề xuất in bán | Cờ XUNG ĐỘT NC; CHƯA ĐĂNG; không in bán |
| 9 | Đổi giấy phép HL07 thành CC BY-SA 4.0 | Hết cờ; tổng 13; ĐĂNG KHO |
| 10 | Đếm toàn kho | Đăng 2, chưa đăng 5, chờ 1 |

Cách phát hiện sai nhanh: nếu HL05 ra ĐĂNG KHO thì công thức đang chỉ xét tổng, bỏ điều kiện chặn. Nếu HL04 bị cờ XUNG ĐỘT thì công thức đang so "BY-SA" sai cột. Nếu HL06 ra CHƯA ĐĂNG thay vì CHỜ PHẢN BIỆN thì thứ tự điều kiện trong cột V bị đảo.

## 8. Vận dụng sáng tạo

### Mầm non
Học liệu là thẻ tranh, truyện tranh khổ lớn, bài hát, video ngắn cho giáo viên dùng. Trẻ không dùng màn hình để tạo hay xem kho; kho chỉ dành cho giáo viên. Không dùng ảnh, giọng trẻ trong học liệu chia sẻ ra ngoài lớp. Bài hát thiếu nhi phổ biến vẫn có tác giả và quyền; khi ghi hình, đăng công khai, kiểm tra quyền hoặc dùng nhạc tự hát, nhạc có giấy phép rõ. Ảnh minh họa tạo bằng AI phải phù hợp lứa tuổi, không gây sợ hãi; giáo viên in ra dùng, ghi nhãn ở mặt sau thẻ.

### Tiểu học
Phiếu học tập Toán, Tiếng Việt chia theo khối 1–5; rubric D4 chú ý cỡ chữ lớn, hình rõ để học sinh lớp 1–2 tự đọc. Học sinh từ đủ 7 tuổi: công bố thông tin riêng tư (kể cả sản phẩm có tên, ảnh) cần đồng ý của trẻ và người đại diện (Luật 91/2025, Điều 24). Sản phẩm của học sinh đưa vào kho làm ví dụ phải bỏ tên, ảnh.

### THCS
Như ví dụ trong bài. Có thể giao học sinh làm học liệu trong dự án (ví dụ bản đồ tưởng tượng, video thí nghiệm); học sinh là tác giả, ghi tên theo đồng ý của học sinh và cha mẹ, không chia sẻ ra ngoài khi chưa được đồng ý. Dạy học sinh đọc giấy phép CC khi lấy ảnh cho dự án: đây cũng là năng lực số người học (khung theo TT 02/2025, cần đối chiếu phụ lục để chọn năng lực thành phần phù hợp).

### THPT
Kho thêm đề ôn tập, học liệu nghiên cứu có trích nguồn. Đề kiểm tra chính thức không đưa vào kho chung trước khi thi. Học liệu dùng cho lớp ôn tập có thu phí (nếu trường tổ chức theo quy định hiện hành, cần kiểm tra văn bản) không được chứa thành phần BY-NC. Học sinh dùng AI tạo ảnh, nhạc cho dự án phải ghi nhãn và giữ bằng chứng điều khoản như giáo viên.

Điều kiện khó khăn: trường không có Drive dùng chung, giữ kho trên một máy của tổ (sao lưu ra ổ ngoài hằng tháng), sổ kho in giấy theo Mẫu 2, Mẫu 6. Không có mạng trong phiên phản biện: in học liệu và rubric, nhập điểm vào sổ kho sau.

**Cảnh báo pháp lý:** giải thích Creative Commons trong bài ở mức phổ biến, không phải tư vấn pháp lý; quyền tác giả và quyền của nhà trường với tài liệu giáo viên làm theo nhiệm vụ được giao theo quy định hiện hành về sở hữu trí tuệ (cần kiểm tra văn bản). Luật Trí tuệ nhân tạo (Luật 134/2025/QH15) có hiệu lực từ 01/03/2026, chưa được đọc toàn văn trong kho của khóa; bài không nêu nghĩa vụ cụ thể. Ứng dụng công nghệ số và AI trong nhà trường phải an toàn, có kiểm soát (TT 15/2026, Điều 17 khoản 5, áp dụng cho TH, THCS, THPT). Ảnh, sản phẩm có thông tin riêng tư của học sinh từ đủ 7 tuổi cần đồng ý của trẻ và người đại diện khi công bố (Luật 91/2025, Điều 24). Yêu cầu cần đạt đối chiếu Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025). Các trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng giáo viên theo số học liệu): số học liệu đã phản biện mỗi học kỳ; số học liệu đăng kho; số học liệu có thành phần không rõ nguồn khi nộp (mục tiêu giảm); số lượt giáo viên tổ khác dùng lại (ghi nhận tự nguyện qua biểu mẫu); số báo lỗi đã sửa. Baseline là học kỳ trước khi áp dụng (đếm tệp trong thư mục hiện có). Mục tiêu ví dụ: sau 2 học kỳ, tỷ lệ học liệu có thành phần không rõ nguồn khi nộp giảm một nửa so với baseline; không hứa trước kết quả.

## 9. Hướng dẫn lại

Workshop 90 phút cho tổ trưởng dẫn tổ (người được hướng dẫn tự làm trên học liệu của mình):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–10 | Vấn đề: chiếu thư mục có 4 tệp "phiếu tỉ lệ thức", hỏi bản nào đúng; kể chuyện tác giả bị xóa tên | "Vì sao thầy A ngừng chia sẻ?" |
| 10–25 | Bản chất: CC BY, BY-SA, BY-NC qua Hình 1; ghi nguồn khác giấy phép; quy tắc ảnh, nhạc AI | "BY-SA khác BY ở cột nào? Ghi nguồn có thay được giấy phép không?" |
| 25–45 | Demo: đặt tên, lên phiên bản, điền bảng nguồn; nhập sổ kho, xem cột cờ HL07, HL08 | "Vì sao HL07 tổng 13 vẫn chưa đăng?" |
| 45–80 | Thực hành: mỗi giáo viên đổi tên một học liệu thật của mình theo quy ước, điền bảng nguồn; đóng vai phiên phản biện HL02 theo rubric, ghi biên bản | "Thành phần nào của học liệu thầy cô chưa rõ nguồn? Ai quyết định đăng?" |
| 80–90 | Phản hồi: thống nhất giấy phép mặc định của tổ (đề xuất lên nhà trường), lịch phiên phản biện 2 tuần/lần | "Khi nào không dùng AI trong phiên phản biện?" |

Bản 15 phút: 3 phút chiếu 4 tệp trùng tên; 4 phút demo quy ước tên và bảng giấy phép; 5 phút mỗi người đổi tên một tệp, viết một dòng ghi nhận tác giả; 3 phút kiểm tra chéo.

Hoạt động đồng đẳng: hai giáo viên đổi học liệu, mỗi người tìm một thành phần cần bổ sung nguồn trong học liệu của bạn. Hỗ trợ 1:1 cho giáo viên ngại chia sẻ: bắt đầu bằng học liệu đơn giản, tổ trưởng cùng điền phiếu thông tin, nhắc rằng tên tác giả luôn được giữ trong kho.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức bên dưới (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Mức 0 ở tiêu chí "An toàn và tôn trọng tác giả" phải sửa trước khi chia sẻ bất kỳ học liệu nào.

Minh chứng nộp vào **P6** (sản phẩm Buổi 6): cây thư mục kho của tổ (ảnh màn hình không có tên học sinh), sổ kho đã có cột cờ và kết luận với dữ liệu mẫu, một học liệu của mình đã đặt tên theo quy ước kèm bảng nguồn, biên bản một phiên phản biện thử.

Hành động tiếp theo: trong 30 ngày, tổ chạy 2 phiên phản biện, đưa ít nhất 4 học liệu qua quy trình; đề xuất nhà trường ban hành giấy phép mặc định cho kho chung.
