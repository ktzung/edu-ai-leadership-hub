---
id: kit-k21-nang-cao
kind: kit
code: K21
title: Mạch điện và đo – ampe kế, vôn kế, lab ảo và an toàn điện
summary: Học sinh lớp 8 hay nghĩ dòng điện bị đèn "dùng bớt" nên sau đèn sẽ nhỏ hơn, và dễ mắc ampe kế song song. Kit 2 tiết cho học sinh lắp mạch pin an toàn, đo cường độ ở hai phía đèn và hiệu điện thế hai đầu đèn, rồi thử các cách mắc sai trên phần mềm mô phỏng thay vì trên mạch thật.
levels: [THCS]
grades: ["8"]
subject: Khoa học tự nhiên – Vật lý
topic: Mạch điện đơn giản, đo cường độ dòng điện bằng ampe kế và hiệu điện thế bằng vôn kế, an toàn điện
pedagogicalProblem: Học sinh lắp mạch theo hình nhưng không hiểu vì sao ampe kế mắc nối tiếp, vôn kế mắc song song; tin dòng điện giảm sau khi qua đèn; đọc sai thang đo và chưa có thói quen an toàn khi lắp mạch.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh lắp đúng mạch một đèn có ampe kế nối tiếp và vôn kế song song với đèn, ngắt công tắc khi lắp và tháo
  - Học sinh đọc đúng số chỉ trên thang đo (độ chia nhỏ nhất 0,02 A và 0,1 V) và ghi đơn vị
  - Học sinh dùng số liệu giải thích cường độ dòng điện như nhau ở hai phía đèn trong mạch không phân nhánh
  - Học sinh nêu được ít nhất 3 quy tắc an toàn điện và giải thích vì sao thử mắc sai chỉ làm trên phần mềm mô phỏng
prerequisites:
  - Học sinh biết nguồn điện, mạch kín, mạch hở và ký hiệu sơ đồ mạch điện cơ bản
  - Phòng học có bộ thí nghiệm điện (pin, đèn, công tắc, dây nối, ampe kế, vôn kế) hoặc máy tính có phần mềm mô phỏng mạch điện
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k21-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THCS – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [mạch điện, ampe kế, vôn kế, cường độ dòng điện, hiệu điện thế, an toàn điện, lab ảo, mô phỏng mạch điện, KHTN 8, vật lý THCS, mắc nối tiếp, mắc song song, thang đo]
assessment:
  rubric:
    - criterion: Lắp mạch và an toàn
      levels:
        - Lắp khi công tắc đóng, mắc ampe kế song song hoặc dùng nguồn không được phép
        - Lắp đúng nhưng quên ngắt công tắc hoặc chọn thang đo nhỏ ngay từ đầu
        - Lắp đúng, ngắt công tắc khi lắp/tháo, chọn thang lớn trước
        - Như mức 2, tự kiểm mạch trước khi đóng và nhắc bạn trong nhóm
    - criterion: Đọc và ghi số liệu
      levels:
        - Đọc sai vạch hoặc không ghi đơn vị
        - Đọc đúng nhưng không biết độ chia nhỏ nhất
        - Đọc đúng, ghi đơn vị, nêu độ chia nhỏ nhất
        - Như mức 2, phát hiện số liệu bất thường và đo lại
    - criterion: Giải thích bằng số liệu
      levels:
        - Giải thích "dòng điện bị đèn dùng bớt"
        - Nêu I như nhau nhưng không dẫn số liệu
        - Dẫn số đo A1 và A2 để kết luận I như nhau trong mạch không phân nhánh
        - Như mức 2, phân biệt dòng điện với năng lượng đèn nhận được và so mạch 1 pin, 2 pin
  questions:
    - q: Ampe kế phải mắc thế nào trong mạch?
      options:
        - Nối tiếp với đèn
        - Song song với đèn
        - Trực tiếp vào hai cực nguồn
      answer: 0
      explain: Ampe kế đo dòng điện chạy qua nó nên phải nằm trên đường dòng điện, tức mắc nối tiếp. Mắc song song hoặc vào thẳng hai cực nguồn có thể gây dòng rất lớn, hỏng ampe kế, nóng pin.
    - q: Ampe kế thang 0,6 A có 30 vạch chia. Kim chỉ vạch thứ 14. Số chỉ là
      options:
        - "0,28 A"
        - "0,14 A"
        - "2,8 A"
      answer: 0
      explain: Độ chia nhỏ nhất 0,6 chia 30 bằng 0,02 A; 14 vạch nhân 0,02 bằng 0,28 A.
    - q: Trong mạch một đèn nối tiếp, A1 trước đèn chỉ 0,28 A. A2 sau đèn sẽ chỉ khoảng
      options:
        - "0,28 A"
        - "Nhỏ hơn 0,28 A vì đèn dùng bớt dòng điện"
        - "0 A vì dòng điện đã hết ở đèn"
      answer: 0
      explain: Trong mạch không phân nhánh, cường độ dòng điện như nhau ở mọi điểm. Đèn nhận năng lượng điện để sáng, không "giữ lại" dòng điện.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn KHTN – Vật lý THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ KHTN **Trường Minh Họa** (trường giả lập) kiểm tra nhanh 36 học sinh lớp 8B trước bài đo điện (dữ liệu giả lập):

| Câu hỏi | Trả lời sai |
|---|---:|
| "Sau khi qua đèn, dòng điện nhỏ đi hay giữ nguyên?" – chọn "nhỏ đi" | 23 |
| Chọn cách mắc ampe kế song song với đèn trên sơ đồ | 15 |
| Đọc sai số chỉ trên hình mặt đồng hồ đo | 19 |
| Không nêu được quy tắc an toàn nào khi lắp mạch | 12 |

Năm trước, một nhóm mắc ampe kế song song với đèn trên mạch thật: kim vọt quá thang, pin nóng lên, phải thay cầu chì ampe kế. Nếu GV chỉ cho học sinh lắp theo hình, các em làm đúng mà không hiểu, gặp mạch khác sẽ mắc sai. Nếu GV để học sinh tự "thử xem sao" trên mạch thật, có thể hỏng thiết bị và mất an toàn. Lỗi nguy hiểm nhất là học sinh nghĩ điện ổ cắm trong nhà cũng "thử được" như pin.

## 2. Hiểu bản chất

**Cường độ dòng điện I** (đơn vị ampe, A) cho biết dòng điện mạnh hay yếu. **Ampe kế** đo I, phải nằm trên đường đi của dòng điện: mắc **nối tiếp**. **Hiệu điện thế U** (đơn vị vôn, V) giữa hai điểm, ví dụ hai đầu đèn. **Vôn kế** đo U giữa hai điểm: mắc **song song** với đoạn mạch cần đo. Trong mạch **không phân nhánh**, I như nhau ở mọi điểm.

Ẩn dụ: dòng điện như dòng người đi qua một hành lang một lối duy nhất. Người đếm ở đầu hành lang hay cuối hành lang đều đếm được cùng số người mỗi phút. Phòng triển lãm giữa hành lang (bóng đèn) không "giữ" người lại; người đi qua chỉ mỏi chân hơn (năng lượng đã chuyển thành ánh sáng, nhiệt). Ẩn dụ chỉ để dễ hình dung, không phải mô tả chính xác.

Ví dụ đúng: A1 trước đèn 0,28 A, A2 sau đèn 0,28 A. Phản ví dụ: "A2 chỉ 0,22 A vì đèn dùng bớt" – thường do tiếp xúc lỏng hoặc đọc sai vạch; cần đo lại, không kết luận vội.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Cường độ dòng điện I (A) | Dòng điện mạnh hay yếu | Năng lượng đèn nhận được |
| Hiệu điện thế U (V) | Giữa hai điểm của mạch | Một điểm duy nhất |
| Mắc nối tiếp | Cùng một đường dòng điện | Đặt cạnh nhau trên bàn |
| Mắc song song | Hai đầu nối vào hai điểm của đoạn mạch | Dây chạy song song trên hình |
| Độ chia nhỏ nhất | Giá trị một vạch nhỏ | Số vạch |

**An toàn điện bắt buộc:** chỉ dùng pin hoặc nguồn điện thí nghiệm do GV cấp, hiệu điện thế thấp; **tuyệt đối không dùng điện lưới (ổ cắm), không cắm dây nối vào ổ điện**; ngắt công tắc khi lắp, sửa, tháo; chọn thang đo lớn nhất trước; không nối ampe kế thẳng vào hai cực nguồn; pin hay dây nóng lên thì ngắt ngay và báo GV; tay khô, bàn khô.

**Yêu cầu cần đạt** bài hướng tới: lắp mạch điện đơn giản theo sơ đồ; đo cường độ dòng điện và hiệu điện thế bằng dụng cụ; thực hiện an toàn điện. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Khoa học tự nhiên lớp 8 (chủ đề Điện) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã yêu cầu cần đạt.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Đèn pin của lớp sáng yếu; tổ cần kiểm pin và đèn bằng dụng cụ đo |
| Challenge – Thử thách | "Dòng điện sau đèn có nhỏ hơn trước đèn không?" – dự đoán, ghi lý do |
| Concept – Khái niệm | Ampe kế nối tiếp, vôn kế song song; đo A1, A2, U đèn; thử mắc sai trên mô phỏng |
| Conclusion – Kết luận | I như nhau trong mạch không phân nhánh; quy tắc an toàn có lý do |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh đo đúng và làm việc an toàn với điện, dùng số đo để sửa một quan niệm sai phổ biến. Dấu hiệu GV làm đúng: kiểm an toàn trước khi phát pin; học sinh đọc độ chia nhỏ nhất to lên; cách mắc sai chỉ thử trên phần mềm; nhóm có số đo lạ được đo lại. Dấu hiệu chưa đúng: học sinh đóng công tắc khi đang lắp; GV cho thử mắc sai trên mạch thật "cho biết"; chỉ chiếu mô phỏng mà không đo thật; bất kỳ dây nào gần ổ cắm điện.

Ba câu hỏi trao đổi với GV:

1. "Nhóm nào có số A2 khác A1, thầy cô xử lý thế nào?"
2. "Trước khi phát pin, thầy cô kiểm những gì?"
3. "Những cách mắc sai nào chỉ được thử trên phần mềm, vì sao?"

## 3. Quan sát trực quan

Quan sát: sơ đồ có hai ampe kế A1, A2 ở hai phía đèn và một vôn kế V nối vào hai đầu đèn. Ampe kế nằm trên đường dòng điện hay bắc cầu qua đèn? So số chỉ A1 và A2.

<figure class="visual">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="k21nc-fig1-t k21nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k21nc-fig1-t">Sơ đồ mạch một đèn với hai ampe kế nối tiếp và vôn kế song song</title>
  <desc id="k21nc-fig1-d">Mạch kín hình chữ nhật. Cạnh dưới là nguồn gồm hai pin 1,5 V mắc nối tiếp, cực dương bên phải. Cạnh trái có công tắc K đang đóng. Cạnh trên lần lượt từ trái sang: ampe kế A1 chỉ 0,28 A, bóng đèn, ampe kế A2 chỉ 0,28 A, cả ba mắc nối tiếp. Vôn kế V nối vào hai đầu bóng đèn, mắc song song, chỉ 2,7 V. Chú thích: ampe kế mắc nối tiếp, vôn kế mắc song song, A1 bằng A2.</desc>
  <style>.k21w{stroke:#10233f;stroke-width:2.5;fill:none}.k21m{fill:#fff;stroke:#10233f;stroke-width:2.5}.k21t{font:13px system-ui,sans-serif;fill:#10233f}.k21b{font:700 15px system-ui,sans-serif;fill:#10233f}</style>
  <path class="k21w" d="M80 110H172M208 110H282M318 110H392M428 110H520V250H316M290 250H80V195M80 165V110M270 110V50H285M315 50H330V110"/>
  <path d="M80 165V195" stroke="#10233f" stroke-width="2.5"/><circle cx="80" cy="165" r="4" fill="#10233f"/><circle cx="80" cy="195" r="4" fill="#10233f"/>
  <text x="92" y="185" class="k21t">K (đóng)</text>
  <path d="M316 232V268M298 232V268" stroke="#10233f" stroke-width="2"/><path d="M308 241V259M290 241V259" stroke="#10233f" stroke-width="5"/>
  <text x="322" y="232" class="k21b">+</text><text x="272" y="232" class="k21b">−</text>
  <text x="190" y="290" class="k21t">Nguồn: 2 pin 1,5 V nối tiếp</text>
  <circle cx="190" cy="110" r="18" class="k21m"/><text x="184" y="115" class="k21b">A</text>
  <circle cx="300" cy="110" r="18" class="k21m"/><path d="M287 97L313 123M313 97L287 123" stroke="#10233f" stroke-width="2"/>
  <circle cx="410" cy="110" r="18" class="k21m"/><text x="404" y="115" class="k21b">A</text>
  <circle cx="300" cy="50" r="15" class="k21m"/><text x="294" y="55" class="k21b">V</text>
  <circle cx="270" cy="110" r="3.5" fill="#10233f"/><circle cx="330" cy="110" r="3.5" fill="#10233f"/>
  <text x="160" y="148" class="k21t">A1: 0,28 A</text><text x="286" y="148" class="k21t">Đèn</text><text x="380" y="148" class="k21t">A2: 0,28 A</text>
  <text x="340" y="45" class="k21t">V: 2,7 V</text>
  <text x="545" y="90" class="k21b">Chú thích</text>
  <text x="545" y="115" class="k21t">Ampe kế (A): nối tiếp,</text><text x="545" y="132" class="k21t">nằm trên đường dòng điện</text>
  <text x="545" y="160" class="k21t">Vôn kế (V): song song,</text><text x="545" y="177" class="k21t">nối vào hai đầu đèn</text>
  <text x="545" y="205" class="k21t">A1 = A2 = 0,28 A:</text><text x="545" y="222" class="k21t">dòng điện không giảm</text><text x="545" y="239" class="k21t">sau khi qua đèn</text>
  <text x="545" y="275" class="k21t">Số liệu giả lập</text>
</svg>
<figcaption>Hình 1. Mạch một đèn: ampe kế nối tiếp ở hai phía đèn, vôn kế song song với đèn (minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Chấm đen ở hai đầu đèn là điểm nối của vôn kế. Che hai số A1, A2 rồi hỏi lớp dự đoán trước. Sau đó hỏi: "Nếu chuyển A2 bắc cầu qua hai chấm đen, dòng điện sẽ đi đường nào?" – đường gần như không cản trở qua ampe kế, đèn tắt và dòng rất lớn. Ca này chỉ thử trên phần mềm.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bộ thí nghiệm điện của trường | Lắp mạch pin, đo thật | Có sẵn ở phòng bộ môn | Thiết bị có thể thiếu, hỏng; cần kiểm trước | **Bắt buộc có** phần đo thật |
| Lab ảo: phần mềm mô phỏng mạch điện một chiều | Lắp lại mạch, đổi số pin, thử cách mắc sai an toàn | Một số bản mô phỏng miễn phí trên trình duyệt (ví dụ bộ mô phỏng PhET về lắp mạch); kiểm tra trang chính thức và điều khoản sử dụng | Cần máy tính, mạng hoặc bản cài; mô hình đơn giản hóa | Thử lỗi nguy hiểm, lớp thiếu thiết bị |
| AI chat (cho GV) | Prompt `p-k21-nc` soát phiếu thí nghiệm về an toàn, cách mắc, số liệu | Tùy dịch vụ, kiểm tra trang chính thức | Có thể bỏ sót quy tắc an toàn, đọc sai thang đo | Trước khi in phiếu |
| AI Agent | Tạo nhiều sơ đồ, phiếu biến thể | Cần môi trường được phép | Phải kiểm từng sơ đồ | Tổ làm ngân hàng phiếu |

Phần mềm mô phỏng chưa được nhóm biên soạn chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm chức năng có cùng tác dụng (thêm pin, dây, bóng đèn, ampe kế, vôn kế). Lab L13 hiện không có phần mạch điện nên kit không gắn lab của khóa.

## 5. Cầm tay chỉ việc

**Bước 1. Kiểm thiết bị (trước 1 ngày).** Mỗi nhóm: 2 pin 1,5 V và đế pin, 1 bóng đèn 2,5 V, 1 công tắc, 6 dây nối, 1–2 ampe kế (thang 0,6 A và 3 A), 1 vôn kế (thang 3 V và 6 V). GV tự lắp mạch Hình 1, ghi số đo thật. Loại bỏ dây hở lõi, kẹp gãy. Lỗi thường gặp: pin cũ làm đèn sáng yếu, số đo thấp. Cách sửa: thử pin trước, ghi U pin lên băng dính.

**Bước 2. Quy trình an toàn 5 bước (dán trên mỗi bàn).** (1) Công tắc mở. (2) Lắp theo sơ đồ, nối pin sau cùng. (3) Chọn thang lớn nhất. (4) GV hoặc nhóm trưởng kiểm mạch. (5) Đóng công tắc vài giây, đọc số, mở công tắc. Nếu kim vọt quá thang, pin nóng hoặc có mùi khét: mở công tắc ngay, báo GV.

**Bước 3. Dạy tiết 1 – đo thật (45 phút).**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–8 | Context | Giơ đèn pin sáng yếu; đọc 5 bước an toàn, nhấn mạnh không dùng ổ cắm | Nhắc lại quy tắc, ký tên nhóm vào bảng an toàn |
| 8–13 | Challenge | Chiếu Hình 1 đã che số; hỏi "A2 so với A1?" | Ghi dự đoán và lý do |
| 13–22 | Concept | Làm mẫu đọc độ chia nhỏ nhất: 0,6 A : 30 = 0,02 A; 3 V : 30 = 0,1 V | Đọc 3 mặt đồng hồ in trên phiếu |
| 22–40 | Concept | Đi kiểm từng nhóm trước khi cho đóng công tắc | Lắp mạch, đo A1; mở công tắc, chuyển ampe kế sang vị trí A2 (nếu chỉ có 1 cái), đo; đo U đèn |
| 40–45 | Concept | Ghi số của các nhóm lên bảng | Tháo mạch theo thứ tự: mở công tắc, tháo pin trước |

**Bước 4. Dạy tiết 2 – lab ảo và kết luận (45 phút).**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 45–55 | Concept | Hỏi về nhóm có A2 khác A1 | Tìm nguyên nhân: tiếp xúc lỏng, đọc sai vạch |
| 55–72 | Concept | Mở phần mềm mô phỏng, giao 3 nhiệm vụ | Lắp lại mạch; đổi 1 pin / 2 pin; thử ampe kế song song với đèn và vôn kế nối tiếp, ghi hiện tượng |
| 72–82 | Conclusion | Chốt: I như nhau trong mạch không phân nhánh; vì sao mắc sai nguy hiểm | Viết kết luận bằng số liệu |
| 82–90 | Conclusion | Phát câu hỏi kiểm tra | Làm bài 6, phiếu ra cửa |

**Bước 5. Prompt `p-k21-nc`.** Dán bản nháp phiếu thí nghiệm (không tên học sinh), ghi nguồn điện và dụng cụ đo. Đọc danh sách lỗi AI gợi ý, tự kiểm lại từng số chỉ, từng quy tắc an toàn với hướng dẫn của thiết bị. AI không thay GV kiểm mạch thật.

**Bước 6. Storyboard video (khoảng 60 giây)** để học sinh xem lại quy trình an toàn trước tiết.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Bàn tay đặt công tắc ở vị trí mở | "Bước 1: công tắc mở trước khi lắp." |
| 2 | Nối ampe kế trên đường dây, mũi tên dòng điện | "Ampe kế nằm trên đường dòng điện: nối tiếp." |
| 3 | Hai dây vôn kế kẹp vào hai đầu đèn | "Vôn kế nối vào hai đầu đèn: song song." |
| 4 | Ngón tay chỉ thang đo lớn nhất | "Chọn thang lớn nhất trước." |
| 5 | Biểu tượng ổ cắm có dấu ✗ lớn | "Không bao giờ dùng điện ổ cắm cho thí nghiệm." |
| 6 | Hai ampe kế cùng chỉ 0,28 A | "Trước đèn hay sau đèn, dòng điện như nhau." |

## 6. Thực hành có hướng dẫn

GV tự làm trước:

1. Lắp mạch Hình 1 bằng thiết bị thật, ghi A1, A2, U đèn; đổi sang 1 pin, ghi lại.
2. Trên phần mềm mô phỏng, lắp cùng mạch và thử 2 cách mắc sai ở bảng mục 7; ghi hiện tượng phần mềm hiển thị.
3. Điền prompt `p-k21-nc`: *lop* = 8, *nguon_dien* = 2 pin 1,5 V, *dung_cu_do* = ampe kế 0,6 A/3 A, vôn kế 3 V/6 V, *ban_nhap_phieu* = phiếu dưới đây. Sửa phiếu theo các điểm hợp lý.

**Phiếu học tập – Đo điện an toàn** (in A4; bản giấy dùng được khi không có màn hình; số liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Bài 1. Đánh dấu các bước an toàn nhóm đã làm: □ công tắc mở khi lắp □ nối pin sau cùng □ chọn thang lớn nhất □ GV kiểm trước khi đóng □ mở công tắc sau khi đọc.

Bài 2. Đọc số chỉ: a) Ampe kế thang 0,6 A, 30 vạch, kim ở vạch 14. b) Vôn kế thang 3 V, 30 vạch, kim ở vạch 27. c) Ampe kế thang 0,6 A, kim ở vạch 11.

Bài 3. Dự đoán A2 so với A1: ……… Lý do: ………

Bài 4. Bảng đo của nhóm:

| Mạch | A1 (A) | A2 (A) | U đèn (V) | Độ sáng đèn |
|---|---|---|---|---|
| 2 pin | | | | |
| 1 pin | | | | |

Bài 5. Bảng của 5 nhóm (giả lập). Nhóm nào có số liệu cần đo lại? Vì sao?

| Nhóm | A | B | C | D | E |
|---|---|---|---|---|---|
| A1 (A) | 0,28 | 0,26 | 0,30 | 0,28 | 0,24 |
| A2 (A) | 0,28 | 0,26 | 0,30 | 0,28 | 0,22 |
| U đèn (V) | 2,7 | 2,6 | 2,8 | 2,7 | 2,5 |

Bài 6. Bạn định thử "mắc ampe kế song song với đèn xem sao" trên mạch thật. Em khuyên bạn thế nào?

Phiếu ra cửa: "Quy tắc an toàn em nhớ nhất là … vì …"

## 7. Kiểm tra sản phẩm

Đáp án:

| Bài | Đáp án |
|---|---|
| 2 | a) 14 × 0,02 = 0,28 A; b) 27 × 0,1 = 2,7 V; c) 11 × 0,02 = 0,22 A |
| 3 | Dự đoán nào cũng được, miễn ghi trước khi đo |
| 4 | Tham khảo (giả lập): 2 pin – 0,28 A; 0,28 A; 2,7 V; sáng. 1 pin – 0,19 A; 0,19 A; 1,4 V; sáng yếu. Số thật phụ thuộc pin, đèn |
| 5 | Nhóm E: A2 khác A1 (0,22 so với 0,24) – kiểm kẹp nối, đọc lại vạch, đo lại. Các nhóm khác: A1 = A2, khác nhau giữa các nhóm do pin, đèn khác nhau |
| 6 | Không thử trên mạch thật: dòng điện rất lớn qua ampe kế, có thể hỏng ampe kế, nóng pin. Thử trên phần mềm mô phỏng |

Ca thử trên phần mềm mô phỏng (hiện tượng cần thấy):

| Cách mắc | Hiện tượng đúng | Vì sao nguy hiểm trên mạch thật |
|---|---|---|
| Ampe kế song song với đèn | Đèn tắt hoặc rất mờ, ampe kế chỉ rất lớn | Gần như đoản mạch, hỏng ampe kế, nóng pin |
| Vôn kế nối tiếp thay ampe kế | Đèn không sáng, vôn kế chỉ gần U nguồn | Không nguy hiểm, nhưng mạch không hoạt động |
| Đổi 2 pin thành 1 pin | I và U đèn đều nhỏ hơn, đèn sáng yếu | — |

Lỗi thường gặp và cách hỗ trợ:

- Đọc số vạch thay cho giá trị (ghi "14 A"): yêu cầu nói độ chia nhỏ nhất trước.
- Đọc sai thang (dùng thang 3 A mà đọc theo 0,6 A): dán nhãn thang đang dùng lên dây.
- Nối ngược cực, kim lệch về bên trái số 0: mở công tắc, đảo dây ở ampe kế.
- Kết luận "dòng điện giảm" từ một lần đo lệch: đo lại, so với các nhóm.

Checklist GV:

- [ ] Chỉ có pin hoặc nguồn thí nghiệm hiệu điện thế thấp; không có ổ cắm điện trong vùng thí nghiệm.
- [ ] Mỗi mạch được kiểm trước khi đóng công tắc.
- [ ] Cách mắc sai chỉ thử trên phần mềm.
- [ ] Số chỉ trên phiếu khớp độ chia nhỏ nhất của thiết bị trường.
- [ ] Phiếu ghi rõ số liệu giả lập; số thật của lớp được dùng khi có.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: nhóm khá lắp mạch hai đèn nối tiếp trên phần mềm mô phỏng, dự đoán rồi đo I ở ba vị trí và U trên từng đèn; so tổng U hai đèn với U nguồn. Phần này chuẩn bị cho lớp 9; GV đối chiếu chương trình trước khi đánh giá.

Không có máy tính hoặc mạng: phần lab ảo thay bằng thẻ sơ đồ in. Mỗi thẻ là một cách mắc (đúng hoặc sai); nhóm xếp vào hai cột "an toàn – đo đúng" và "không được lắp", ghi lý do; GV mô tả hiện tượng mô phỏng bằng lời. Thiếu ampe kế: dùng một ampe kế chuyển vị trí, luôn mở công tắc khi chuyển.

Nhận xét theo hướng giúp tiến bộ: "Nhóm `HS_DEMO_21`–`HS_DEMO_24` đã mở công tắc mỗi lần chuyển ampe kế. Lần sau các em nói độ chia nhỏ nhất trước khi đọc số." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ KHTN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng kiểm tra giả lập mục 1 và sự cố năm trước | "Vì sao học sinh nghĩ dòng điện bị dùng bớt?" |
| 5–15 | TTCM làm mẫu 5 bước an toàn với một mạch thật | "Bước nào hay bị bỏ qua nhất?" |
| 15–27 | Từng cặp GV lắp mạch Hình 1, đo A1, A2, U đèn | "Độ chia nhỏ nhất của ampe kế trường mình là bao nhiêu?" |
| 27–37 | Mở phần mềm mô phỏng, thử 3 ca ở mục 7 | "Ca nào không bao giờ cho làm trên mạch thật?" |
| 37–45 | Soát phiếu bằng prompt `p-k21-nc`, đối chiếu checklist; thống nhất phiếu dự giờ | "AI bỏ sót quy tắc an toàn nào?" |

Bản 15 phút: phút 5–15 và 37–45 rút gọn. Hoạt động đồng đẳng: hai GV dự giờ chéo, ghi lại số nhóm làm đủ 5 bước an toàn. Hỗ trợ 1:1: GV chưa quen phần mềm dùng thẻ sơ đồ in; TTCM cùng GV kiểm thiết bị trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ quan sát tiêu chí "Lắp mạch và an toàn" đầu tiên, không đo bằng tốc độ nhóm lắp xong.

Minh chứng nộp: **P5** – prompt `p-k21-nc` đã điền, phiếu trước và sau khi sửa; **P7** – phiếu dự giờ, bảng số liệu của lớp, ảnh mạch đã lắp (không có mặt học sinh).

Hành động tiếp theo: dùng cùng quy trình an toàn 5 bước cho mọi bài điện trong năm; tổ ghi số học sinh còn chọn "dòng điện nhỏ đi" ở đầu và cuối chủ đề.
