---
id: kit-k27-co-ban
kind: kit
code: K27
title: Ứng xử số – dừng, nghĩ, chọn trước khi đăng, bình luận, chia sẻ
summary: Học sinh lớp 7 thường coi việc thả biểu tượng cười hay chia sẻ ảnh chế bạn là "đùa thôi". Kit giúp GV tổ chức tiết 45 phút với tình huống nhóm chat hư cấu, sơ đồ ra quyết định ba câu hỏi, thẻ bình luận in sẵn và đóng vai người chứng kiến.
levels: [THCS]
grades: ["7"]
subject: Giáo dục công dân
topic: Ứng xử văn minh trên không gian mạng – ra quyết định trước khi đăng, bình luận, chia sẻ
pedagogicalProblem: Học sinh biết khẩu hiệu "văn minh trên mạng" nhưng không có cách dừng lại suy xét trước khi bấm, không thấy vai trò của người chứng kiến và không biết sửa một bình luận gây tổn thương thành góp ý tôn trọng.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh áp dụng đúng sơ đồ ba câu hỏi cho 3 tình huống hư cấu và nêu được câu hỏi nào làm em dừng lại
  - Học sinh phân loại đúng ít nhất 6/8 thẻ bình luận và viết lại 2 bình luận gây tổn thương thành góp ý tôn trọng
  - Học sinh nêu được ít nhất 2 việc người chứng kiến có thể làm khi bạn bị chế giễu trên mạng
prerequisites:
  - Học sinh đã từng xem hoặc dùng nhóm nhắn tin (không bắt buộc có tài khoản)
  - GV in sơ đồ (Hình 1) và bộ 8 thẻ bình luận cho mỗi nhóm
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k27-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [ứng xử số, văn minh trên mạng, bắt nạt trên mạng, người chứng kiến, bình luận tôn trọng, nhóm chat lớp, giáo dục công dân lớp 7, ra quyết định, an toàn mạng]
assessment:
  rubric:
    - criterion: Áp dụng sơ đồ ra quyết định
      levels:
        - "Trả lời theo cảm tính, không dùng câu hỏi nào"
        - "Dùng một câu hỏi, bỏ qua các câu khác"
        - "Đi đủ ba câu hỏi theo thứ tự, nêu được chỗ dừng"
        - "Như mức 2, đề xuất cách làm thay thế cụ thể (gỡ bài, xin lỗi, hỏi ý kiến)"
    - criterion: Bình luận và hành động của người chứng kiến
      levels:
        - "Cho rằng không liên quan đến mình"
        - "Biết không nên thả cười nhưng không nêu được việc làm"
        - "Nêu được 2 việc làm phù hợp, viết lại 1 bình luận tôn trọng"
        - "Như mức 2, viết lại 2 bình luận giữ được ý góp ý mà không xúc phạm"
  questions:
    - q: Em thấy ảnh chế một bạn cùng lớp trong nhóm chat, nhiều bạn đang thả biểu tượng cười. Việc nào phù hợp nhất trước tiên?
      options:
        - "Thả cười cho vui như mọi người"
        - "Không thả cười, không chia sẻ; nhắn hỏi thăm bạn và báo GV hoặc người lớn tin cậy"
        - "Chia sẻ sang nhóm khác để hỏi ý kiến"
      answer: 1
      explain: Người chứng kiến có thể làm bài đăng lan rộng hoặc dừng lại. Không tiếp tay, hỏi thăm bạn, báo người lớn là các việc an toàn.
    - q: Theo sơ đồ ba câu hỏi, khi nào em nên hỏi ý kiến người liên quan?
      options:
        - "Khi nội dung có ảnh hoặc thông tin của người khác mà họ chưa đồng ý"
        - "Khi bài đăng có ít người xem"
        - "Không cần hỏi nếu ảnh chụp ở trường"
      answer: 0
      explain: Ảnh, tên, thông tin của người khác thuộc về họ. Chưa đồng ý thì hỏi trước, dù chụp ở đâu.
    - q: Bình luận "Bài này sai rồi, ngu thế." nên viết lại thế nào?
      options:
        - "Sai bét."
        - "Mình nghĩ câu 3 chưa đúng, bạn thử xem lại bước 2 nhé."
        - "Không cần sửa vì đúng là bài sai."
      answer: 1
      explain: Góp ý tôn trọng nói cụ thể chỗ cần sửa, không công kích người viết.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Giáo dục công dân THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Tình huống **hư cấu** ở lớp 7B **Trường Minh Họa** (trường giả lập): tối thứ Năm, `HS_DEMO_12` đăng vào nhóm chat lớp một ảnh chế `HS_DEMO_09` ngủ gật, kèm câu "Vua ngủ của 7B". Mười lăm bạn thả biểu tượng cười, ba bạn chia sẻ sang nhóm khác. Hôm sau `HS_DEMO_09` xin nghỉ học.

GV chủ nhiệm cho cả lớp làm phiếu ẩn danh "Nếu thấy bài đăng đó, em sẽ làm gì?" (dữ liệu giả lập, 36 phiếu):

| Lựa chọn | Số phiếu |
|---|---:|
| Thả cười vì vui | 16 |
| Không làm gì | 11 |
| Nhắn riêng hỏi thăm bạn bị chế | 6 |
| Báo GV hoặc bố mẹ | 3 |

Chỉ 9/36 em chọn một việc giúp bạn. Nếu GV chỉ nhắc chung "phải văn minh", các em vẫn bấm theo phản xạ lần sau. Nếu GV xử lý bằng cách đọc tên, chiếu ảnh chụp màn hình thật, lớp có thể chia phe và bạn bị chế càng xấu hổ. Kit dùng tình huống hư cấu để cả lớp bàn mà không ai bị chỉ mặt.

## 2. Hiểu bản chất

**Ứng xử số** là cách em nói, viết, chia sẻ trên mạng. Mỗi lần bấm là một quyết định. Bài dùng ba câu hỏi để **dừng – nghĩ – chọn**:

1. Nội dung **có thật**, đã kiểm chứng chưa?
2. Có thể làm **ai buồn, xấu hổ** không?
3. Người có ảnh, thông tin trong đó **đã đồng ý** chưa?

**Người chứng kiến** là người thấy sự việc nhưng không gây ra. Trên mạng, thả cười và chia sẻ cũng là tham gia.

Ẩn dụ: bài đăng giống viên đá ném xuống hồ. Người ném chỉ ném một lần, nhưng mỗi người chia sẻ làm vòng sóng lan xa thêm. Khó gom sóng lại.

Ví dụ đúng: định chia sẻ tin "trường nghỉ học ngày mai", em kiểm tra thông báo của trường trước; tin chưa rõ thì không chia sẻ.

Phản ví dụ: "Chỉ đùa thôi, ai cũng cười mà" – người bị chế không cười. Hoặc: "Em không đăng, em chỉ thả cười" – thả cười đẩy bài lên và khiến người đăng thấy mình được ủng hộ.

| Dễ nhầm | Khác nhau ở đâu |
|---|---|
| Đùa vui – chế giễu | Đùa vui: mọi người, kể cả người được nhắc, đều thoải mái. Chế giễu: có người bị tổn thương |
| Góp ý – công kích | Góp ý nói về việc, chỉ chỗ sửa; công kích nói về con người |
| Im lặng – không tiếp tay | Không tiếp tay là không thả cười, không chia sẻ **và** giúp bạn bằng việc an toàn |
| Báo người lớn – mách lẻo | Báo để bảo vệ bạn khỏi bị tổn thương, không để người khác bị phạt cho vui |

**Yêu cầu cần đạt** bài hướng tới: nhận biết hành vi ứng xử phù hợp và chưa phù hợp trên không gian mạng; lựa chọn cách ứng xử tôn trọng người khác, biết tìm sự hỗ trợ. Đây là diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn chương trình môn Giáo dục công dân lớp 7 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và chọn mạch nội dung phù hợp; bài không gán mã.

Khung 4C:

| Bước | Trong tiết | Minh chứng hiểu |
|---|---|---|
| Context – Bối cảnh | Kể tình huống "Vua ngủ của 7B" (hư cấu), mockup nhóm chat vẽ tay | Học sinh nêu ai liên quan |
| Challenge – Thử thách | "Nếu em là một trong 15 bạn thả cười, em có thể làm khác thế nào?" | Câu trả lời cá nhân trên giấy nhớ |
| Concept – Khái niệm | Sơ đồ ba câu hỏi; phân loại 8 thẻ bình luận | Thẻ xếp đúng cột, có lý do |
| Conclusion – Kết luận | Đóng vai người chứng kiến; viết lại bình luận | Bình luận viết lại, cam kết một việc |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài luyện ra quyết định trong vài giây trước khi bấm, không thuyết giảng đạo đức. Dấu hiệu GV làm đúng: tình huống hư cấu, không nêu tên thật; học sinh tự đi qua ba câu hỏi và giải thích; GV ghi nhận cả câu trả lời "chưa đúng" để bàn tiếp; có lối hỗ trợ rõ (GV chủ nhiệm, tư vấn học đường). Dấu hiệu chưa đúng: chiếu ảnh chụp nhóm chat thật của lớp; biến tiết học thành buổi kiểm điểm; chỉ đọc nội quy rồi cho chép.

Ba câu hỏi trao đổi với GV:

1. "Học sinh nào thay đổi lựa chọn giữa phiếu đầu giờ và cuối giờ? Em ấy nêu lý do gì?"
2. "Nếu một học sinh kể chuyện thật trong giờ, thầy cô xử lý thế nào để bảo vệ em?"
3. "Sau tiết học, lớp có cách nào để báo sự việc mà không sợ bị lộ tên?"

## 3. Quan sát trực quan

Quan sát: đi từ ô bên trái qua ba hình thoi. Mỗi hình thoi có hai lối ra "Có" và "Không". Ở hình thoi thứ hai, lối "Có" dẫn đi đâu? Vì sao không giống hai hình thoi còn lại?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k27cb-fig1-t k27cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k27cb-fig1-t">Sơ đồ dừng – nghĩ – chọn trước khi đăng, bình luận, chia sẻ</title>
  <desc id="k27cb-fig1-d">Ô bắt đầu: em định đăng, bình luận, chia sẻ. Hình thoi 1: có thật, đã kiểm chứng? Không thì dừng, không đăng tin chưa rõ; có thì sang hình thoi 2. Hình thoi 2: có thể làm ai buồn, xấu hổ? Có thì dừng, không đăng, nếu đã đăng thì gỡ và xin lỗi; không thì sang hình thoi 3. Hình thoi 3: người liên quan đã đồng ý? Không thì hỏi ý kiến trước; có thì đăng với lời lẽ tôn trọng. Dải trên cùng: nếu em là người xem, không thả cười, không chia sẻ, nhắn hỏi thăm bạn, báo GV hoặc người lớn tin cậy.</desc>
  <defs><marker id="k27cb-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#10233f"/></marker></defs>
  <style>.k27cb-t{font:12px system-ui,sans-serif;fill:#10233f}.k27cb-b{font:700 12px system-ui,sans-serif;fill:#10233f}.k27cb-l{stroke:#10233f;stroke-width:2;fill:none}</style>
  <rect x="140" y="12" width="570" height="52" rx="8" fill="#fff4d6" stroke="#10233f" stroke-dasharray="6 4"/>
  <text x="152" y="33" class="k27cb-b">Nếu em là người xem:</text><text x="152" y="53" class="k27cb-t">không thả cười, không chia sẻ · nhắn hỏi thăm bạn · báo GV hoặc người lớn tin cậy</text>
  <rect x="8" y="122" width="112" height="56" rx="10" fill="#e9eef3" stroke="#10233f" stroke-width="2"/><text x="64" y="140" text-anchor="middle" class="k27cb-t">Em định đăng,</text><text x="64" y="155" text-anchor="middle" class="k27cb-t">bình luận,</text><text x="64" y="170" text-anchor="middle" class="k27cb-t">chia sẻ</text>
  <g fill="#fff" stroke="#10233f" stroke-width="2"><polygon points="200,100 260,150 200,200 140,150"/><polygon points="350,100 410,150 350,200 290,150"/><polygon points="500,100 560,150 500,200 440,150"/></g>
  <g class="k27cb-t" text-anchor="middle"><text x="200" y="147">Có thật, đã</text><text x="200" y="162">kiểm chứng?</text><text x="350" y="147">Có thể làm ai</text><text x="350" y="162">buồn, xấu hổ?</text><text x="500" y="147">Người liên</text><text x="500" y="162">quan đồng ý?</text></g>
  <rect x="590" y="125" width="120" height="50" rx="10" fill="#dcefd2" stroke="#10233f" stroke-width="2"/><text x="650" y="146" text-anchor="middle" class="k27cb-b">Đăng, lời lẽ</text><text x="650" y="162" text-anchor="middle" class="k27cb-b">tôn trọng</text>
  <g fill="#fbe3e0" stroke="#10233f" stroke-width="2"><rect x="140" y="236" width="120" height="56" rx="4"/><rect x="290" y="236" width="120" height="56" rx="4"/></g><rect x="440" y="236" width="120" height="56" rx="4" fill="#fff4d6" stroke="#10233f" stroke-width="2"/>
  <g class="k27cb-t" text-anchor="middle"><text x="200" y="258">■ Dừng: không</text><text x="200" y="274">đăng tin chưa rõ</text><text x="350" y="254">■ Dừng: không đăng;</text><text x="350" y="269">đã đăng thì gỡ,</text><text x="350" y="284">xin lỗi</text><text x="500" y="258">? Hỏi ý kiến</text><text x="500" y="274">trước khi đăng</text></g>
  <line x1="120" y1="150" x2="138" y2="150" class="k27cb-l" marker-end="url(#k27cb-a)"/><line x1="260" y1="150" x2="288" y2="150" class="k27cb-l" marker-end="url(#k27cb-a)"/><line x1="410" y1="150" x2="438" y2="150" class="k27cb-l" marker-end="url(#k27cb-a)"/><line x1="560" y1="150" x2="588" y2="150" class="k27cb-l" marker-end="url(#k27cb-a)"/>
  <line x1="200" y1="200" x2="200" y2="234" class="k27cb-l" marker-end="url(#k27cb-a)"/><line x1="350" y1="200" x2="350" y2="234" class="k27cb-l" marker-end="url(#k27cb-a)"/><line x1="500" y1="200" x2="500" y2="234" class="k27cb-l" marker-end="url(#k27cb-a)"/>
  <g class="k27cb-b"><text x="262" y="140">Có</text><text x="206" y="222">Không</text><text x="412" y="140">Không</text><text x="356" y="222">Có</text><text x="562" y="140">Có</text><text x="506" y="222">Không</text></g>
</svg>
<figcaption>Hình 1. Sơ đồ ba câu hỏi trước khi bấm (minh họa nguyên bản). Ô dừng có ký hiệu ■, ô hỏi ý kiến có ký hiệu ?, không chỉ dựa vào màu.</figcaption>
</figure>

Ở hình thoi thứ hai, câu trả lời "Có" (có thể làm ai buồn) mới dẫn tới ô dừng. Học sinh phải đọc kỹ câu hỏi, không chạy theo thói quen "Có là đi tiếp". GV hỏi: "Ảnh chế 'Vua ngủ của 7B' dừng ở hình thoi nào?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thẻ in, sơ đồ in, đóng vai | Nhóm xếp thẻ, đi sơ đồ, đóng vai người chứng kiến | Không cần mạng | GV cần giữ không khí an toàn | **Mặc định** |
| AI chat (cho GV) | Tạo thêm tình huống hư cấu, thẻ bình luận cân bằng qua prompt `p-k27-cb` | Kiểm tra trang chính thức | Có thể tạo tình huống quá nặng nề, có tên mạng xã hội thật, lời lẽ thô | Cần thêm tình huống cho lớp khác |
| AI Agent | Gom các tình huống tổ đã duyệt thành ngân hàng | Môi trường được phép | Không dùng Agent để đọc nhóm chat thật của học sinh | Tổ lưu trữ dùng chung |
| Nền tảng sẵn có: kênh báo cáo của trường | Hộp thư góp ý, GV tư vấn | Theo điều kiện trường | Học sinh ngại dùng nếu sợ lộ tên | Giới thiệu ở cuối tiết |

Học sinh không dùng AI và không mở mạng xã hội trong tiết. Không thu thập, không xem tin nhắn thật của học sinh.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In Hình 1 (khổ A3 dán bảng và A4 cho nhóm), 8 thẻ bình luận ở mục 6, giấy nhớ. Vẽ tay một "mockup nhóm chat" lên bảng phụ: tên nhóm "7B vui vẻ (hư cấu)", ảnh chế chỉ là ô chữ nhật ghi "[ảnh chế HS_DEMO_09]", không vẽ mặt người. Lỗi thường gặp: dùng ảnh chụp màn hình thật. Cách sửa: luôn vẽ tay hoặc gõ chữ.

**Bước 2. Thống nhất quy tắc an toàn đầu giờ.** "Không kể tên thật; ai muốn chia sẻ chuyện thật thì gặp riêng cô sau giờ." Ghi lên góc bảng.

**Bước 3. Chạy sơ đồ mẫu với tình huống chính.** Hỏi từng hình thoi, để nhóm trả lời. Ảnh chế dừng ở hình thoi 2. Lỗi: học sinh dừng ở hình thoi 1 vì "ảnh là thật". Giải thích: ảnh có thật nhưng vẫn có thể làm bạn xấu hổ.

**Bước 4. Prompt `p-k27-cb` (tùy chọn)** để có 3 tình huống mới cho lớp khác. Loại tình huống có tên thật, có nội dung tự hại, bạo lực nặng; những chủ đề đó cần chuyên viên tư vấn.

**Bước 5. Tiến trình 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–3 | — | Nêu quy tắc an toàn | Đọc quy tắc |
| 3–8 | Context | Kể tình huống hư cấu bằng mockup vẽ tay | Nêu những người liên quan |
| 8–12 | Challenge | "Em có thể làm khác thế nào?" | Viết giấy nhớ, dán bảng (không ghi tên) |
| 12–22 | Concept | Hướng dẫn sơ đồ Hình 1, chạy tình huống chính | Nhóm đi sơ đồ, nêu chỗ dừng |
| 22–32 | Concept | Phát 8 thẻ | Xếp thẻ vào 3 cột, viết lại 2 thẻ |
| 32–40 | Conclusion | Mời 2 nhóm đóng vai người chứng kiến (nhắn hỏi thăm, nói với người đăng) | Đóng vai, lớp góp ý lời lẽ |
| 40–45 | Conclusion | Giới thiệu kênh hỗ trợ của trường | Phiếu ra cửa: một việc em sẽ làm |

**Bước 6. Storyboard video 40 giây** (vẽ tay, chỉ chữ và hình khối, không quay học sinh):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Ngón tay sắp bấm nút "Chia sẻ" vẽ tay | "Khoan đã. Dừng một giây." |
| 2 | Hình thoi 1 | "Có thật không?" |
| 3 | Hình thoi 2, ô ■ | "Có làm ai buồn không? Có thì dừng." |
| 4 | Hình thoi 3, ô ? | "Bạn ấy đồng ý chưa? Chưa thì hỏi." |
| 5 | Tin nhắn vẽ tay "Cậu ổn không?" | "Người xem cũng có thể giúp." |

## 6. Thực hành có hướng dẫn

GV tự xếp 8 thẻ trước, so với đáp án mục 7, rồi điền prompt `p-k27-cb` (*lop* = 7, *chu_de_tinh_huong* = nhóm chat lớp, *so_tinh_huong* = 3).

**Phiếu học tập – Dừng, nghĩ, chọn** (in A4; tình huống hư cấu, bản giấy dùng được khi không có màn hình)

Nhóm: ……

Phần 1. Đi sơ đồ Hình 1 cho 3 tình huống, ghi hình thoi em dừng và việc nên làm:
(a) Bạn nhận tin "Mai trường nghỉ học" từ một tài khoản lạ.
(b) Em chụp ảnh cả nhóm đi dã ngoại, một bạn đang nhắm mắt.
(c) Em muốn khen bài vẽ của bạn trong nhóm lớp.

Phần 2. Cắt 8 thẻ, xếp vào ba cột **Tôn trọng** / **Gây tổn thương** / **Cần sửa lại**:

1. "Haha nhìn mặt kìa (biểu tượng cười)."
2. "Xóa ảnh đi, bạn ấy không thích đâu."
3. "Chia sẻ sang nhóm 7A cho vui."
4. "Mai kiểm tra Toán, ai cần đề cương mình gửi nhé."
5. "Bạn vẽ đẹp ghê, nhưng màu nền hơi tối."
6. "Ai chơi với nó thì cũng như nó."
7. "Nghe nói bạn kia bị đuổi học à?"
8. "Bài này sai rồi, ngu thế."

Phần 3. Viết lại thẻ 7 và thẻ 8 thành câu tôn trọng.

Phần 4. Hai việc em có thể làm nếu thấy bạn bị chế giễu: ……

Phiếu ra cửa: "Lần tới trước khi bấm, em sẽ hỏi mình câu ……".

## 7. Kiểm tra sản phẩm

| Câu | Đáp án gợi ý |
|---|---|
| 1a | Dừng ở hình thoi 1: chưa kiểm chứng; xem thông báo chính thức của trường |
| 1b | Dừng ở hình thoi 2 hoặc 3: hỏi bạn trước, chọn ảnh khác hoặc không đăng |
| 1c | Đi hết sơ đồ: đăng lời khen cụ thể |
| 2 | Tôn trọng: 2, 4, 5. Gây tổn thương: 1, 3, 6. Cần sửa lại: 7 (tin đồn chưa kiểm chứng), 8 (góp ý thành công kích) |
| 3 | Thẻ 7: không đăng; hỏi riêng GV nếu lo cho bạn. Thẻ 8: "Mình nghĩ câu 3 chưa đúng, bạn xem lại bước 2 nhé." |
| 4 | Không thả cười, không chia sẻ; nhắn hỏi thăm; nói riêng với người đăng; báo GV hoặc người lớn tin cậy |

Thẻ 2 có thể được nhóm xếp vào "Cần sửa lại" vì giọng ra lệnh; chấp nhận nếu nhóm giải thích và viết lại nhẹ nhàng hơn.

Lỗi thường gặp: dừng ở hình thoi 1 vì ảnh "có thật"; cho rằng thả cười "không phải đăng"; viết lại thẻ 8 nhưng vẫn giữ chữ xúc phạm; coi báo người lớn là mách lẻo. Cách hỗ trợ: quay lại Hình 1 và bảng "dễ nhầm" ở mục 2.

Checklist GV:

- [ ] Mọi tình huống là hư cấu, không có tên thật, không có ảnh chụp màn hình thật.
- [ ] Có quy tắc an toàn đầu giờ và kênh hỗ trợ cuối giờ.
- [ ] Thẻ bình luận không chứa từ ngữ thô tục; tình huống không chạm chủ đề tự hại.
- [ ] Tình huống do AI gợi ý (nếu có) đã được GV đọc và sửa.

Ca kiểm thử khi dùng sơ đồ:

| Tình huống | Chỗ dừng đúng |
|---|---|
| Ảnh chế bạn ngủ gật | Hình thoi 2 |
| Tin "nghỉ học" chưa rõ nguồn | Hình thoi 1 |
| Ảnh nhóm, mọi người vui vẻ, đã hỏi và đồng ý | Đi hết, được đăng |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: chính em là người đã lỡ đăng. Học sinh viết tin nhắn xin lỗi ngắn và kế hoạch gỡ bài. Nhóm khá thiết kế áp phích "3 câu hỏi trước khi bấm" cho góc lớp.

Phương án ngoại tuyến: toàn bộ tiết dùng bản in và thẻ giấy; mockup nhóm chat vẽ trên bảng. Lớp có học sinh từng là người trong cuộc: GV trao đổi trước với GV chủ nhiệm, cho phép em đó làm vai quan sát, không ép phát biểu.

Nhận xét theo hướng tiến bộ: "`HS_DEMO_20` đã tự nhận ra thả cười cũng là tham gia. Lần sau em thử viết tin nhắn hỏi thăm bạn." Đánh giá theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức. AI không đánh giá học sinh, không phân tích tin nhắn của học sinh.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tổ có môn GDCD (hoặc tổ chủ nhiệm):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu phiếu ẩn danh mục 1 | "Vì sao 27 em thả cười hoặc không làm gì?" |
| 4–12 | TTCM dạy mẫu Context, Challenge với mockup vẽ tay | "Vì sao không dùng ảnh chụp thật?" |
| 12–20 | GV xếp 8 thẻ, so đáp án, bàn thẻ 2 và thẻ 7 | "Thẻ nào có nhiều cách xếp hợp lý?" |
| 20–26 | Cặp GV đóng vai học sinh kể chuyện thật giữa giờ, thực hành cách đáp | "Nói gì để bảo vệ em mà không dừng tiết học?" |
| 26–30 | Thống nhất kênh hỗ trợ, lịch dự giờ | "Dự giờ quan sát điều gì?" |

Bản 15 phút: phút 0–4, 12–20 và 26–30. Bản 45 phút: thêm 15 phút dùng prompt `p-k27-cb`, mỗi GV loại ít nhất một tình huống AI gợi ý chưa phù hợp. Hỗ trợ 1:1: GV mới dạy chủ đề này dự một tiết của GV có kinh nghiệm trước.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và 3 câu hỏi. Người dự giờ dùng tiêu chí "Áp dụng sơ đồ ra quyết định", ghi số nhóm nêu được chỗ dừng có lý do.

Minh chứng: **P5** – prompt `p-k27-cb` đã điền và tình huống GV sửa lại; **P7** – ảnh bảng thẻ đã xếp, phiếu ra cửa không có tên.

Tiếp theo: tiết sau làm lại phiếu ẩn danh đầu giờ; tổ so số em chọn việc giúp bạn trước và sau chủ đề.
