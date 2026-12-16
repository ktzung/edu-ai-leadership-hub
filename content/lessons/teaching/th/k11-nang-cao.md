---
id: kit-k11-nang-cao
kind: kit
code: K11
title: "Dây phơi thời gian: trục thời gian có thẻ nguồn, đổi năm ra thế kỷ và bắt lỗi mốc sai"
summary: HS lớp 5 xếp năm sự kiện lịch sử phổ biến lên một dây phơi thời gian, ghi trang SGK làm thẻ nguồn, đổi năm ra thế kỷ, tính khoảng cách thời gian và tìm lỗi mốc sai trong một bản nháp. GV học cách dùng AI mà không để AI tự thêm sự kiện.
levels: [TH]
grades: ["5"]
subject: Lịch sử và Địa lý
topic: Trục thời gian các sự kiện lịch sử tiêu biểu, thẻ nguồn, thế kỷ
pedagogicalProblem: "HS thuộc rời rạc từng năm nhưng không sắp được trình tự, không biết năm thuộc thế kỷ nào, không phân biệt sự kiện có nguồn với lời phỏng đoán; bản nháp AI có thể nhầm mốc mà GV không kịp phát hiện."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS sắp xếp đúng trình tự 5 sự kiện và ghi được trang SGK làm nguồn cho từng sự kiện
  - HS đổi đúng năm ra thế kỷ (938 thuộc thế kỷ X, 1010 thuộc thế kỷ XI) và tính khoảng cách giữa hai mốc
  - HS phân loại đúng ít nhất 4/5 câu thành sự kiện, lời giải thích hoặc phỏng đoán cần kiểm chứng
  - HS và GV phát hiện được mốc sai trong bản nháp bằng cách đối chiếu SGK
prerequisites:
  - HS đã học các sự kiện trong bài theo SGK lớp 5 của bộ sách trường dùng
  - HS biết phép trừ số có bốn chữ số
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k11-nc]
resourceIds: []
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018 – môn Lịch sử và Địa lý lớp 5 (GV đối chiếu yêu cầu cần đạt; đọc cùng văn bản sửa đổi)
  - id: tt17-2025
    article: Sửa đổi, bổ sung một số nội dung trong Chương trình GDPT ban hành kèm TT 32/2018
keywords: [trục thời gian, timeline lịch sử, thế kỷ, lịch sử lớp 5, thẻ nguồn, nguồn SGK, sự kiện và phỏng đoán, Bạch Đằng 938, dời đô 1010, Điện Biên Phủ, kiểm chứng nguồn]
assessment:
  rubric:
    - criterion: Trình tự và khoảng cách thời gian
      levels:
        - Xếp sai từ 2 sự kiện trở lên
        - Xếp đúng trình tự nhưng chưa tính được khoảng cách
        - Xếp đúng, tính đúng khoảng cách giữa các mốc
        - Như mức 2, giải thích được vì sao trục cần dấu ngắt quãng
    - criterion: Thế kỷ
      levels:
        - Chưa đổi được năm ra thế kỷ
        - Đổi đúng các năm tròn trăm, sai các năm lẻ (nhầm 938 là thế kỷ IX)
        - Đổi đúng cả 5 mốc
        - Như mức 2, nêu được quy tắc tự tìm thế kỷ
    - criterion: Nguồn và phân loại câu
      levels:
        - Không ghi nguồn, tin mọi câu như nhau
        - Ghi nguồn chưa đủ; phân loại đúng dưới 3/5 câu
        - Có trang SGK cho mỗi sự kiện; phân loại đúng 4/5
        - Như mức 2, bắt được mốc sai và chỉ ra nguồn đúng
    - criterion: Dùng AI có kiểm chứng (dành cho GV)
      levels:
        - Dùng bản nháp AI không đối chiếu
        - Đối chiếu một phần, còn mốc chưa kiểm
        - Mọi mốc đã đối chiếu SGK, có ghi trang
        - Như mức 2, giữ danh sách lỗi AI để tổ cùng tránh
  questions:
    - q: Năm 938 thuộc thế kỷ nào?
      options:
        - "Thế kỷ IX"
        - "Thế kỷ X"
        - "Thế kỷ XI"
      answer: 1
      explain: Thế kỷ X gồm các năm từ 901 đến 1000, nên năm 938 thuộc thế kỷ X. Lỗi hay gặp là lấy hai chữ số đầu (9) làm số thế kỷ.
    - q: "Câu nào là phỏng đoán cần kiểm chứng, chưa phải sự kiện?"
      options:
        - "Ngày 7/5/1954, quân ta giành thắng lợi ở Điện Biên Phủ."
        - "Chắc hẳn mọi người ở kinh đô mới năm 1010 đều vui mừng."
        - "Năm 1975, đất nước thống nhất."
      answer: 1
      explain: Từ "chắc hẳn" cho thấy người viết đoán, không có nguồn ghi lại cảm xúc của mọi người. Hai câu còn lại có mốc thời gian và kiểm chứng được trong SGK.
    - q: Một bản nháp ghi "Chiến thắng Điện Biên Phủ năm 1945". Việc đầu tiên GV nên làm là gì?
      options:
        - "Mở SGK đối chiếu mốc và sửa trước khi dùng"
        - "Giữ nguyên vì bản nháp do máy tính viết"
        - "Hỏi lại chính công cụ AI đó cho chắc"
      answer: 0
      explain: Nguồn kiểm chứng là SGK và tài liệu chính thống, không phải chính công cụ đã viết sai. Mốc này phải là ngày 7/5/1954.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Lịch sử và Địa lý tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 5A **Trường Minh Họa** (trường giả lập, 31 HS, mã `HS_DEMO_01` đến `HS_DEMO_31`). Bài ôn tập giữa kỳ cho thấy (dữ liệu giả lập):

| Nhiệm vụ | Số HS làm đúng | Tổng |
|---|---:|---:|
| Nêu đúng năm của từng sự kiện khi được hỏi riêng | 24 | 31 |
| Xếp đúng trình tự 5 sự kiện | 13 | 31 |
| Cho biết năm 938 thuộc thế kỷ nào | 9 | 31 |
| Chỉ ra câu nào là phỏng đoán | 6 | 31 |

GV B dùng AI soạn nhanh một trục thời gian để chiếu. Bản nháp (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình) có dòng "Năm 1010, Lý Thái Tổ dời đô về Hoa Lư". GV B chiếu luôn, chỉ đến khi một HS mở SGK mới thấy sai chiều: dời đô **từ** Hoa Lư về Đại La, đổi tên là Thăng Long.

Hệ quả nếu làm sai:

- HS nhớ năm như những con số rời, không thấy cái gì trước, cái gì sau.
- Một mốc sai chiếu lên màn hình dễ được HS chép lại và nhớ lâu.
- HS coi mọi câu chữ in ra đều là sự thật, không hỏi "nguồn ở đâu?".

## 2. Hiểu bản chất

**Trục thời gian** là một đường thẳng, thời gian đi từ trái (sớm hơn) sang phải (muộn hơn). Mỗi sự kiện là một điểm trên trục. **Thẻ nguồn** ghi sự kiện đó được kiểm tra ở đâu (SGK, trang mấy).

Ẩn dụ: dây phơi quần áo căng ngang lớp. Mỗi chiếc kẹp là một sự kiện. Kẹp nào treo trước thì ở bên trái. Khoảng cách giữa hai chiếc kẹp cho biết hai sự kiện cách nhau bao lâu.

**Thế kỷ** là 100 năm. Thế kỷ I gồm năm 1 đến năm 100; thế kỷ X gồm năm 901 đến năm 1000; thế kỷ XX gồm năm 1901 đến năm 2000. Cách tự tìm: bỏ hai chữ số cuối rồi cộng 1 (nếu hai chữ số cuối là 00 thì không cộng). Ví dụ 938 → 9 + 1 = 10 → thế kỷ X; 1010 → 10 + 1 = 11 → thế kỷ XI; 1975 → 19 + 1 = 20 → thế kỷ XX; năm 1000 → 10 → thế kỷ X.

Ví dụ đúng: "Năm 938 (thế kỷ X), Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng. Nguồn: SGK trang …". Phản ví dụ: "Ngô Quyền thắng giặc khoảng thế kỷ IX" (đổi thế kỷ sai, không nguồn).

| Loại câu | Dấu hiệu | Ví dụ |
|---|---|---|
| Sự kiện | Việc đã xảy ra, có thời gian, kiểm chứng được | "Ngày 30/4/1975, giải phóng miền Nam, thống nhất đất nước." |
| Lời giải thích | Giải thích nghĩa của từ, khái niệm | "Thế kỷ X gồm các năm từ 901 đến 1000." |
| Phỏng đoán | Có "chắc hẳn", "có lẽ", "nếu… thì…", chưa có nguồn | "Có lẽ trận đánh diễn ra vào một ngày mưa." |
| Nguồn không rõ | Không tác giả, không cơ quan, không năm | Bài đăng mạng không ghi người viết |

Các sự kiện dùng trong kit là sự kiện phổ biến; **GV kiểm tra nguồn trong SGK** của bộ sách trường đang dùng và ghi số trang trước khi in thẻ.

**Khung 4C:**

- **Context:** bản nháp trục thời gian có một mốc sai, chiếu lên lớp.
- **Challenge:** "Làm sao biết một mốc lịch sử là đúng? Sự kiện nào xảy ra trước, cách nhau bao lâu?"
- **Concept:** xếp thẻ trên dây phơi thời gian, ghi thẻ nguồn từ SGK, đổi năm ra thế kỷ, tính khoảng cách, phân loại câu.
- **Conclusion:** HS sửa bản nháp sai bằng SGK và tự nói quy tắc "mỗi mốc cần một nguồn".

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): HS sắp xếp được các sự kiện lịch sử tiêu biểu theo trình tự thời gian và bước đầu biết sử dụng tư liệu, nguồn để tìm hiểu lịch sử. GV đối chiếu nguyên văn yêu cầu cần đạt môn Lịch sử và Địa lý lớp 5 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); không tự đặt mã. Trích dẫn chưa qua người duyệt pháp lý.

**Dành cho CBQL không chuyên môn môn này**

- Bản chất: học lịch sử ở tiểu học không phải học thuộc nhiều năm. HS cần thấy trình tự, cảm nhận độ dài thời gian và tập thói quen hỏi "nguồn ở đâu?".
- Dấu hiệu GV làm đúng: mỗi thẻ sự kiện có trang SGK; HS tự xếp rồi mới xem đáp án; có ít nhất một câu phỏng đoán để HS bắt; GV đối chiếu bản nháp AI trước khi chiếu.
- Dấu hiệu chưa đúng: thêm sự kiện, chi tiết, số liệu không có trong SGK; dùng ảnh lịch sử không rõ nguồn; chấm điểm theo số năm thuộc lòng.
- Ba câu hỏi để trao đổi với GV: (1) "Thẻ nguồn của sự kiện này ở trang nào?" (2) "Câu nào trong phiếu giúp HS phân biệt sự kiện với phỏng đoán?" (3) "Thầy cô đã sửa mốc nào trong bản nháp AI?"

## 3. Quan sát trực quan

Cho HS nhìn trục và trả lời: (1) Sự kiện nào ở xa bên trái nhất, nghĩa là gì? (2) Dấu // giữa trục có ý nghĩa gì? (3) Vì sao ba sự kiện bên phải nằm sát nhau?

<figure class="visual">
<svg viewBox="0 0 720 270" role="img" aria-labelledby="k11nc-fig1-t k11nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="k11nc-fig1-t">Trục thời gian năm sự kiện có dấu ngắt quãng và dải thế kỷ</title>
<desc id="k11nc-fig1-d">Trục thời gian từ trái sang phải, cùng tỉ lệ 4 đơn vị hình cho 1 năm. Bên trái: năm 938 Ngô Quyền thắng quân Nam Hán trên sông Bạch Đằng, thuộc thế kỷ X; năm 1010 dời đô về Thăng Long, thuộc thế kỷ XI; hai mốc cách 72 năm. Dấu ngắt quãng cho biết đoạn thời gian dài bị lược bớt. Bên phải, thuộc thế kỷ XX: ngày 2/9/1945 Tuyên ngôn Độc lập; ngày 7/5/1954 Chiến thắng Điện Biên Phủ; ngày 30/4/1975 thống nhất đất nước. Mỗi sự kiện có ô thẻ nguồn ghi SGK trang để GV điền.</desc>
<g font-family="system-ui,sans-serif" fill="#10233f" font-size="12">
<line x1="30" y1="140" x2="355" y2="140" stroke="#334" stroke-width="3"/><line x1="405" y1="140" x2="610" y2="140" stroke="#334" stroke-width="3"/>
<path d="M610,140 l-10,-6 v12 z" fill="#334"/>
<path d="M362,150 l10,-20 M376,150 l10,-20" stroke="#334" stroke-width="3"/>
<text x="350" y="172">lược bớt</text>
<g fill="#1f3a5f"><circle cx="50" cy="140" r="6"/><circle cx="338" cy="140" r="6"/><circle cx="420" cy="140" r="6"/><circle cx="456" cy="140" r="6"/><circle cx="540" cy="140" r="6"/></g>
<rect x="30" y="42" width="165" height="74" rx="6" fill="#fff" stroke="#334"/><text x="38" y="60" font-weight="700">938</text><text x="38" y="76">Ngô Quyền thắng quân</text><text x="38" y="91">Nam Hán trên sông Bạch Đằng</text><text x="38" y="108" fill="#555">Nguồn: SGK tr. ……</text>
<line x1="50" y1="116" x2="50" y2="134" stroke="#334"/>
<rect x="250" y="42" width="140" height="74" rx="6" fill="#fff" stroke="#334"/><text x="258" y="60" font-weight="700">1010</text><text x="258" y="76">Dời đô từ Hoa Lư về</text><text x="258" y="91">Đại La, gọi Thăng Long</text><text x="258" y="108" fill="#555">Nguồn: SGK tr. ……</text>
<line x1="338" y1="116" x2="338" y2="134" stroke="#334"/>
<rect x="405" y="12" width="120" height="62" rx="6" fill="#fff" stroke="#334"/><text x="412" y="30" font-weight="700">2/9/1945</text><text x="412" y="46">Tuyên ngôn Độc lập</text><text x="412" y="64" fill="#555">Nguồn: SGK tr. ……</text>
<line x1="420" y1="74" x2="420" y2="134" stroke="#334"/>
<rect x="410" y="190" width="130" height="62" rx="6" fill="#fff" stroke="#334"/><text x="417" y="208" font-weight="700">7/5/1954</text><text x="417" y="224">Chiến thắng Điện Biên Phủ</text><text x="417" y="242" fill="#555">Nguồn: SGK tr. ……</text>
<line x1="456" y1="146" x2="456" y2="190" stroke="#334"/>
<rect x="545" y="62" width="150" height="66" rx="6" fill="#fff" stroke="#334"/><text x="552" y="80" font-weight="700">30/4/1975</text><text x="552" y="96">Thống nhất đất nước</text><text x="552" y="118" fill="#555">Nguồn: SGK tr. ……</text>
<line x1="540" y1="128" x2="540" y2="134" stroke="#334"/>
<path d="M50,160 v8 H298 v-8 M302,160 v8 H355" fill="none" stroke="#6d5a3a"/><text x="140" y="184">Thế kỷ X</text><text x="296" y="198">Thế kỷ XI</text>
<path d="M405,160 v8 H600 v-8" fill="none" stroke="#6d5a3a"/><text x="560" y="184">Thế kỷ XX</text>
<text x="150" y="210">← 72 năm →</text><text x="30" y="264">Cùng tỉ lệ: 4 đơn vị hình = 1 năm. GV kiểm tra nguồn trong SGK.</text>
</g>
</svg>
<figcaption>Hình 1. Trục thời gian có dấu ngắt quãng và thẻ nguồn (minh họa nguyên bản; sự kiện phổ biến, GV kiểm tra nguồn trong SGK và điền số trang).</figcaption>
</figure>

HS cần nói được: bên trái là sớm hơn; dấu // nghĩa là trục bị lược bớt một đoạn rất dài (gần một nghìn năm) nên không vẽ hết; ba sự kiện thế kỷ XX sát nhau vì chỉ cách nhau 9 năm và 21 năm.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: dây phơi thời gian + thẻ in | Căng dây ngang lớp, kẹp thẻ sự kiện, HS ghi thẻ nguồn từ SGK | Dây, kẹp, giấy | Mọi lớp | Mất 3 phút dựng dây | **Mặc định** |
| Lab L14 (Teaching Gallery), phần Timeline | Kéo thả hoặc nút ↑↓ sắp 6 thẻ sự kiện phổ biến, mở thẻ nguồn, phân loại câu sự kiện/chú giải/giả thuyết | Miễn phí, chạy ngoại tuyến trên trình duyệt | Cần máy chiếu hoặc phòng máy | Bộ thẻ có thêm mốc 1986 ngoài bài | Luyện thêm hoặc kiểm tra cuối tiết |
| AI chat (GV dùng) | Từ danh sách sự kiện GV đã kiểm SGK, soạn thẻ, câu phân loại, bản nháp có lỗi để HS bắt | Kiểm tra trang chính thức | Cần tài khoản | Có thể đổi mốc, thêm chi tiết không có nguồn | Khi cần nhiều bộ câu cho nhóm |
| AI Agent | Đóng gói thẻ, phiếu, đáp án | Môi trường được phép | Hạn chế | Không cần cho một tiết | Khi tổ làm cả chương |
| Học liệu điện tử của bộ sách (nếu có) | Tranh, lược đồ, tư liệu đã được thẩm định | Theo bộ sách | Tùy trường | Không có sẵn hoạt động bắt lỗi | Minh họa bổ sung |

## 5. Cầm tay chỉ việc

**Bước 1. Kiểm nguồn trước khi làm thẻ.** Mở SGK Lịch sử và Địa lý 5 của bộ sách trường dùng. Với từng sự kiện (938, 1010, 2/9/1945, 7/5/1954, 30/4/1975), ghi số trang và cách SGK diễn đạt. Nếu bộ sách diễn đạt khác thẻ của kit, dùng cách diễn đạt của SGK.
- Lỗi thường gặp: lấy mốc từ trang mạng không rõ tác giả. Cách sửa: chỉ dùng SGK, sách giáo viên, tài liệu chính thống của ngành.

**Bước 2. Chuẩn bị đồ dùng.** Một sợi dây dài khoảng 4 m, 10 kẹp, 5 thẻ sự kiện khổ A5 (ghi mốc, sự kiện, dòng "Nguồn: SGK trang …" để trống), 2 thẻ "//" (dấu ngắt quãng), phiếu học tập cho nhóm, SGK cho mỗi nhóm.
- Lỗi thường gặp: in sẵn số trang lên thẻ, HS không phải tìm. Cách sửa: để trống, HS tự tìm và GV kiểm.

**Bước 3. Soạn câu phân loại bằng prompt `p-k11-nc`.** Dán danh sách sự kiện đã kiểm ở Bước 1 (kèm trang SGK). Yêu cầu AI chỉ dùng danh sách đó. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm ô nhập và nút gửi có cùng chức năng.

**Bước 4. Đối chiếu từng mốc trong bản nháp.** So mọi năm, ngày, tên người, địa danh với SGK. Đánh dấu ✓ cạnh từng dòng đã kiểm. Giữ lại một dòng sai có chủ đích (ví dụ "Chiến thắng Điện Biên Phủ năm 1945") và ghi rõ trong giáo án "câu sai để HS bắt".
- Lỗi thường gặp: AI thêm số quân, số thuyền, lời nói của nhân vật. Cách sửa: xóa mọi chi tiết không có trong SGK.

**Bước 5. Mở Lab L14, phần Timeline** trên máy chiếu (nếu có) để dùng ở phút 28–31.

**Bước 6. Tổ chức tiết học theo phút.**

| Phút | GV | HS |
|---|---|---|
| 0–4 | Context: chiếu bản nháp trục thời gian có mốc sai, hỏi "có tin được không?" | Nêu ý kiến |
| 4–6 | Challenge: "Làm sao biết đúng? Cái gì trước, cái gì sau?" | Ghi câu hỏi vào phiếu |
| 6–13 | Concept 1: phát thẻ cho 5 nhóm; nhóm tìm trang SGK, ghi thẻ nguồn | Tìm trong SGK, điền thẻ |
| 13–18 | Đại diện 5 nhóm kẹp thẻ lên dây; cả lớp sửa vị trí; GV đặt thẻ "//" | Xếp, tranh luận, giải thích |
| 18–23 | Concept 2: đổi năm ra thế kỷ, tính khoảng cách (phiếu phần 2) | Làm cặp đôi |
| 23–28 | Phân loại 5 câu (phiếu phần 3) | Ghi S/G/P, giải thích một câu |
| 28–31 | Lab L14 phần Timeline hoặc bản in: cả lớp xếp lại 6 thẻ | Bình chọn thứ tự |
| 31–35 | Conclusion: sửa bản nháp sai (phần 4), nói quy tắc "mỗi mốc một nguồn" | Sửa, nêu trang SGK |

## 6. Thực hành có hướng dẫn

**Phiếu học tập (in A4) – DÂY PHƠI THỜI GIAN**

Nhóm: ……… Lớp: 5A

*Phần 1. Thẻ sự kiện của nhóm.* Mốc: ……… Sự kiện: ……… Thế kỷ: ……… Nguồn: SGK trang ………

*Phần 2. Thế kỷ và khoảng cách.*
a) Điền thế kỷ: 938 → …; 1010 → …; 1945 → …; 1954 → …; 1975 → …
b) Năm 1010 cách năm 938 bao nhiêu năm? ……
c) Từ năm 1945 đến năm 1954 là bao nhiêu năm? Từ năm 1954 đến năm 1975? ……
d) Nếu 1 cm trên giấy ứng với 10 năm, đoạn từ năm 1010 đến năm 1945 dài bao nhiêu xăng-ti-mét? Có vừa trang vở không? ……

*Phần 3. Ghi S (sự kiện), G (lời giải thích) hoặc P (phỏng đoán).*
1. Ngày 7/5/1954, quân ta giành thắng lợi ở Điện Biên Phủ. ……
2. Thế kỷ X gồm các năm từ 901 đến 1000. ……
3. Chắc hẳn mọi người ở kinh đô mới năm 1010 đều vui mừng. ……
4. Năm 1975, đất nước thống nhất. ……
5. Có lẽ trận Bạch Đằng năm 938 diễn ra vào một ngày mưa. ……

*Phần 4. Bản nháp có lỗi.* "Năm 1010, Lý Thái Tổ dời đô về Hoa Lư." Sai ở đâu? Sửa lại theo SGK trang ……

GV tự làm phiếu trước. Prompt `p-k11-nc` có biến *lớp*, *bộ sách*, *danh sách sự kiện đã kiểm* (kèm trang), *số câu phân loại*, *yêu cầu cần đạt*. Mở Lab L14, phần Timeline, xếp thử và đọc thẻ nguồn của lab.

## 7. Kiểm tra sản phẩm

**Đáp án.** Trình tự: 938 → 1010 → 2/9/1945 → 7/5/1954 → 30/4/1975. Phần 2: a) X, XI, XX, XX, XX; b) 72 năm; c) 9 năm, 21 năm; d) 1945 − 1010 = 935 năm → 93,5 cm, không vừa trang vở, vì vậy cần dấu ngắt quãng. Phần 3: 1 – S; 2 – G; 3 – P; 4 – S; 5 – P. Phần 4: sai chiều dời đô; đúng là dời đô **từ** Hoa Lư về Đại La, đổi tên là Thăng Long (GV ghi trang SGK).

Checklist trước khi in và chiếu:

- [ ] Mọi mốc đã có trang SGK do GV kiểm.
- [ ] Không có chi tiết (số quân, lời nói, ảnh) ngoài SGK.
- [ ] Câu sai có chủ đích được ghi trong giáo án, sửa ngay trong tiết.
- [ ] Thẻ in đọc được khi in đen trắng.
- [ ] Không dùng ảnh lịch sử không rõ nguồn, quyền sử dụng.

| Câu trả lời của HS | Nhận định | GV hỏi tiếp |
|---|---|---|
| "938 thuộc thế kỷ IX" | Lấy chữ số đầu | "Thế kỷ IX kết thúc năm nào? 938 lớn hơn hay nhỏ hơn?" |
| "1010 cách 938 là 172 năm" | Trừ sai | "Thử cộng ngược: 938 + 72 bằng bao nhiêu?" |
| "Câu 5 là sự kiện vì có năm 938" | Chưa thấy từ "có lẽ" | "Có nguồn nào ghi lại thời tiết hôm đó không?" |
| "Bản nháp đúng vì in ra rồi" | Tin chữ in | "Mở SGK trang …, so từng chữ." |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: nhóm khá làm "dây phơi thời gian của trường" với 3 mốc của Trường Minh Họa (năm thành lập, năm xây thư viện, năm nay; dữ liệu giả lập) và thẻ nguồn là "sổ truyền thống của trường". Với trường thật, GV chỉ dùng mốc có trong hồ sơ của trường. Liên môn Toán: tính tuổi của trường bằng phép trừ.

**Phương án ngoại tuyến, bản in:** dây, kẹp, thẻ giấy và SGK là đủ. Lab L14 thay bằng 6 thẻ in cho cả lớp xếp trên bảng.

**Storyboard video (6 khung, khoảng 90 giây, hình vẽ tay và thẻ giấy):**

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Bản nháp có mốc sai chiếu trên bảng | "Có tin được không?" |
| 2 | Bàn tay mở SGK, đặt ngón tay vào dòng có mốc | "Mỗi mốc cần một nguồn." |
| 3 | Dây phơi, kẹp thẻ 938 ở bên trái | "Bên trái là sớm hơn." |
| 4 | Thẻ "//" kẹp giữa 1010 và 1945 | "Dấu ngắt: lược bớt gần một nghìn năm." |
| 5 | Phép tính 938: bỏ hai chữ số cuối, 9 + 1 = 10 | "938 thuộc thế kỷ X." |
| 6 | Hai thẻ "chắc hẳn", "có lẽ" bị khoanh | "Đó là phỏng đoán, chưa phải sự kiện." |

**Lưu ý học thuật:** không thêm sự kiện, chi tiết, số liệu ngoài SGK; GV kiểm tra nguồn trong SGK cho mọi thẻ, kể cả thẻ trong Lab L14.

**Chỉ số hiệu quả** (theo lớp): tỷ lệ HS xếp đúng trình tự (13/31 trong dữ liệu giả lập) và tỷ lệ chỉ ra câu phỏng đoán (6/31) trước và sau tiết.

## 9. Hướng dẫn lại

Kịch bản 25 phút cho TTCM tập huấn tổ khối 5:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bản nháp có mốc sai; ai phát hiện trước? | "Ta đã kiểm bằng gì?" |
| 4–9 | TTCM trình diễn dây phơi thời gian và thẻ "//" | "Vì sao không vẽ hết 935 năm?" |
| 9–17 | GV tự tạo: từng cặp dùng `p-k11-nc` với danh sách sự kiện của một bài khác, đối chiếu SGK, đánh dấu ✓ | "Dòng nào AI tự thêm chi tiết?" |
| 17–22 | Đồng đẳng: đổi bộ câu phân loại, giải thử | "Câu nào dễ gây tranh cãi S hay P?" |
| 22–25 | Chốt danh sách lỗi AI của tổ, lịch dự giờ | "Minh chứng HS hiểu là phần nào của phiếu?" |

Hoạt động đồng đẳng: GV hai lớp đổi phiếu phần 3, chấm chéo theo rubric. Hỗ trợ 1:1: GV chưa quen đổi thế kỷ luyện cùng TTCM với 5 năm khác nhau trước tiết.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức (0–3). Ba tiêu chí đầu chấm trên phiếu và dây phơi của HS; tiêu chí thứ tư GV tự soi bản nháp đã kiểm. Trả lời 3 câu hỏi có phản hồi bên dưới.

Minh chứng nộp vào **P7**: bộ thẻ sự kiện có trang SGK, bản nháp AI đã đánh dấu ✓ và dòng đã sửa, ảnh dây phơi thời gian (không có mặt HS). Prompt đã chỉnh nộp vào **P5**.

Hành động tiếp theo: tổ lập "danh sách mốc đã kiểm" dùng chung cho cả năm học, mỗi mốc ghi trang SGK.
