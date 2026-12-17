---
id: kit-k42-nang-cao
kind: kit
code: K42
title: Sửa bài luận tiếng Anh có nhật ký sửa và luyện phát âm đuôi -s/-es – AI chỉ đặt câu hỏi, học sinh tự sửa
summary: Kit giúp GV lớp 12 tổ chức tiết 45 phút sửa bản nháp bài luận ý kiến "Should high school students have part-time jobs?" theo checklist, nhận tối đa 5 câu hỏi gợi ý (từ bạn hoặc từ AI do GV kiểm soát), ghi nhật ký sửa, khai báo dùng AI, rồi luyện đọc to luận điểm với quy tắc đuôi -s/-es; không ghi âm gửi lên AI.
levels: [THPT]
grades: ["12"]
subject: Ngoại ngữ (Tiếng Anh)
topic: Writing an opinion essay – revision with a log, plus guided pronunciation of -s/-es endings
pedagogicalProblem: Học sinh lớp 12 nộp bài luận "nửa đồng ý nửa không" không có luận điểm rõ, bỏ đuôi -s khi viết và khi nói, khái quát kiểu "everybody knows"; khi dùng AI thì nhận về bản viết lại hoàn toàn và nộp như bài của mình.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh viết lại câu luận điểm (thesis) nêu rõ một quan điểm và hai câu chủ đề (topic sentence) khớp với luận điểm
  - Học sinh tự sửa ít nhất 5 lỗi và ghi đủ vào nhật ký sửa (câu gốc, câu sửa, lý do, nguồn gợi ý), kèm khai báo dùng AI
  - Học sinh xếp đúng ít nhất 10/12 từ vào ba cách đọc đuôi /s/, /z/, /ɪz/ và đọc to câu luận điểm với đuôi -s rõ
prerequisites:
  - Học sinh đã viết bản nháp 1 (khoảng 150–200 từ) trên giấy ở nhà, không dùng AI
  - GV quyết định trước học sinh nhận gợi ý từ bạn hay từ AI (theo quy định của trường) và chuẩn bị phương án không thiết bị
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
promptIds: [p-k42-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: ct37-2026
    article: Phòng, chống gian lận bằng AI, thiết bị công nghệ cao
  - id: luat91-2025
    article: Điều 3 – nguyên tắc bảo vệ dữ liệu cá nhân
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [tiếng Anh 12, writing, opinion essay, bài luận, thesis, topic sentence, nhật ký sửa, revision log, khai báo AI, liêm chính học thuật, phát âm, ending s es, pronunciation, ngoại ngữ THPT]
assessment:
  rubric:
    - criterion: Luận điểm và cấu trúc
      levels:
        - "Không có luận điểm hoặc nêu cả hai phía mà không chọn"
        - "Có luận điểm nhưng câu chủ đề không khớp"
        - "Luận điểm rõ, hai câu chủ đề khớp, có một đoạn đáp lại ý phản đối"
        - "Như mức 2 và kết bài nhắc lại luận điểm bằng cách diễn đạt mới"
    - criterion: Nhật ký sửa và liêm chính
      levels:
        - "Không có nhật ký hoặc bài sửa do AI viết lại"
        - "Nhật ký dưới 3 dòng, thiếu lý do"
        - "Ít nhất 5 dòng đủ câu gốc, câu sửa, lý do, nguồn gợi ý; có khai báo dùng AI"
        - "Như mức 2 và có dòng ghi gợi ý không làm theo, kèm lý do"
    - criterion: Phát âm đuôi -s/-es
      levels:
        - "Bỏ đuôi ở phần lớn từ khi đọc"
        - "Đọc có đuôi nhưng lẫn /s/, /z/, /ɪz/"
        - "Xếp đúng ít nhất 10/12 từ, đọc rõ đuôi trong câu luận điểm"
        - "Như mức 2 và tự phát hiện, đọc lại một từ sai khi đang đọc"
  questions:
    - q: Từ nào có đuôi -s/-es đọc là /ɪz/?
      options: [jobs, wages, helps]
      answer: 1
      explain: 'Từ wages có âm cuối gốc /dʒ/, thuộc nhóm thêm /ɪz/; jobs đọc /z/, helps đọc /s/.'
    - q: Đuôi -s trong "students" đọc là gì?
      options: ["/s/", "/z/", "/ɪz/"]
      answer: 0
      explain: Âm cuối gốc /t/ là âm vô thanh, nên đuôi đọc /s/.
    - q: Phản hồi nào đúng quy tắc "AI chỉ gợi ý, học sinh tự sửa"?
      options:
        - "Here is a better version of your essay..."
        - "Sentence 2 does not show which side you support. Which side do you choose?"
        - "Your essay is 6/10."
      answer: 1
      explain: Phản hồi chỉ ra vị trí và đặt câu hỏi để học sinh tự quyết định; không viết lại, không chấm điểm.
    - q: Bản ghi giọng đọc của học sinh nên xử lý thế nào?
      options:
        - Gửi lên công cụ AI để chấm phát âm
        - Không bắt buộc ghi; nếu học sinh tự ghi để luyện thì lưu trên máy mình, tự xóa, không gửi lên AI
        - Đăng vào nhóm lớp để mọi người góp ý
      answer: 1
      explain: Giọng nói gắn với một học sinh là dữ liệu cá nhân; bài luyện dùng bạn nghe và GV làm mẫu, không cần thu giọng.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tiếng Anh THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Ngoại ngữ **Trường Minh Họa** (trường giả lập) thu 35 bản nháp bài luận lớp 12B (`HS_DEMO_01`–`HS_DEMO_35`), đề "Should high school students have part-time jobs? Give your opinion." Thống kê của GV (dữ liệu giả lập):

| Hiện tượng trong bản nháp | Số bài |
|---|---:|
| Luận điểm rõ, một quan điểm | 9 |
| "It has advantages and disadvantages", không chọn phía | 14 |
| Bỏ đuôi -s số nhiều hoặc ngôi thứ ba từ 3 lần trở lên | 19 |
| Có câu khái quát kiểu "everybody knows" | 12 |
| Bản sửa lần trước giống hệt bản AI viết lại, không có dấu vết tự sửa | 5 |

Khi đọc to, học sinh cũng nuốt âm cuối ("many student", "it help"): không nghe thấy đuôi -s nên không viết ra.

Bản nháp giả lập dùng trong tiết (do nhóm biên soạn viết, có lỗi cố ý):

> **Draft 1 – `HS_DEMO_14` (giả lập).** (1) Nowadays, many student want to have part-time job. (2) In my opinion, it have advantages and disadvantages. (3) Firstly, part-time job help students earn money. (4) They can buy thing they like. (5) Secondly, everybody know that working is good for skill. (6) However, students are very busy because they must study many subject. (7) In conclusion, students should think carefully.

## 2. Hiểu bản chất

**Sửa bài có nhật ký** nghĩa là mỗi thay đổi đều có dấu vết: câu gốc, câu mới, vì sao sửa, ai gợi ý. Người đọc (GV, chính học sinh) nhìn vào nhật ký thấy được quá trình học, không chỉ sản phẩm cuối.

Ẩn dụ: sổ bảo dưỡng xe ghi đã thay gì, vì sao; lần sau nhìn sổ biết ngay chỗ yếu. Nhật ký sửa là sổ bảo dưỡng của bài viết.

**AI trong bài chỉ được đặt câu hỏi**, tối đa 5 câu, mỗi câu chỉ một vị trí. Học sinh quyết định sửa hay không và tự viết câu mới.

| Phản hồi | Được dùng? |
|---|---|
| "Sentence 2 does not show which side you support. Which side do you choose?" | Có – chỉ vị trí, hỏi lại |
| "Check the verbs after 'it' and 'everybody'." | Có – gợi ý loại lỗi |
| "Here is a better version: …" | Không – viết thay |
| "Score: 6/10" | Không – AI không chấm |

**Đuôi -s/-es có ba cách đọc**, quyết định bởi **âm** cuối của từ gốc, không phải chữ cái: /ɪz/ sau /s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/; /s/ sau âm vô thanh /p/, /t/, /k/, /f/, /θ/; /z/ sau các âm còn lại (hữu thanh, nguyên âm).

| Dễ nhầm | Phân biệt |
|---|---|
| Luận điểm / chủ đề | "Part-time jobs" là chủ đề; "Students should have part-time jobs only during holidays" là luận điểm |
| Cân nhắc / không chọn | Nêu ý phản đối rồi đáp lại là cân nhắc; "good and bad" là không chọn |
| Chữ -es / âm /ɪz/ | "choices" viết -es nhưng đuôi -s; vẫn đọc /ɪz/ vì âm gốc /s/ |
| Ví dụ / khái quát | "In my experience, my cousin works at a bookshop on Sundays" được; "everybody knows" không |

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): viết bài luận nêu quan điểm về vấn đề xã hội có cấu trúc rõ, có lý do và ví dụ; tự rà soát, chỉnh sửa bài viết; phát âm đúng các âm cuối thường gặp. GV đối chiếu nguyên văn yêu cầu cần đạt môn Tiếng Anh lớp 12 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Bản nháp giả lập của `HS_DEMO_14`: người đọc không biết bạn ủng hộ phía nào |
| Challenge | "Can you improve your own draft without anyone rewriting it for you?" |
| Concept | Checklist 6 mục, tối đa 5 câu hỏi gợi ý, nhật ký sửa; cây quyết định đuôi -s/-es |
| Conclusion | Đọc to luận điểm mới với đuôi -s rõ; khai báo dùng AI |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **tự sửa có dấu vết** và dùng AI như người đặt câu hỏi, không như người viết thuê. Dấu hiệu GV làm đúng: mỗi bài nộp có nhật ký sửa và dòng khai báo AI; bản sửa vẫn còn "giọng" của học sinh; không có bản ghi giọng nói nào gửi đi. Dấu hiệu chưa đúng: bản sửa trơn tru khác hẳn bản nháp mà nhật ký trống; AI cho điểm; GV yêu cầu học sinh nộp file ghi âm qua ứng dụng bên ngoài.

Ba câu hỏi trao đổi với GV:

1. "Trong nhật ký, bao nhiêu gợi ý học sinh làm theo, bao nhiêu không? Vì sao?"
2. "Thầy cô kiểm soát công cụ AI thế nào để nó chỉ hỏi, không viết lại?"
3. "Luyện phát âm diễn ra thế nào khi không ghi âm?"

## 3. Quan sát trực quan

Quan sát Hình 1: với mỗi từ, hãy **nghe** âm cuối của từ gốc (bỏ -s), rồi đi theo nhánh. Vì sao "choices" và "wages" cùng nhánh dù chữ cuối khác nhau?

<figure class="visual">
<svg viewBox="0 0 720 260" role="img" aria-labelledby="k42nc-fig1-t k42nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k42nc-fig1-t">Cây quyết định cách đọc đuôi -s/-es</title>
  <desc id="k42nc-fig1-d">Ô trên cùng hỏi âm cuối của từ gốc là gì. Ba nhánh. Nhánh A: sau các âm s, z, sh, zh, ch, j thì đọc thêm âm i-z, ví dụ choices, wages, manages. Nhánh B: sau các âm vô thanh p, t, k, f, th thì đọc s, ví dụ helps, students, works, months. Nhánh C: sau âm hữu thanh và nguyên âm thì đọc z, ví dụ jobs, skills, pays, teenagers. Dòng dưới: đặt tay lên cổ, rung là hữu thanh; thêm i-z là thêm một âm tiết.</desc>
  <style>.k42c{font:12px system-ui,sans-serif;fill:#10233f}.k42d{font:700 13px system-ui,sans-serif;fill:#10233f}</style>
  <rect x="160" y="12" width="400" height="42" rx="8" fill="#fff" stroke="#10233f" stroke-width="2"/>
  <text x="360" y="38" text-anchor="middle" class="k42d">Âm cuối của từ gốc (nghe, không nhìn chữ)?</text>
  <g stroke="#10233f" stroke-width="2"><line x1="300" y1="54" x2="130" y2="96"/><line x1="360" y1="54" x2="360" y2="96"/><line x1="420" y1="54" x2="590" y2="96"/></g>
  <g fill="#fff" stroke="#10233f" stroke-width="2"><rect x="20" y="96" width="220" height="116"/><rect x="250" y="96" width="220" height="116" rx="12"/><rect x="480" y="96" width="220" height="116" rx="28"/></g>
  <g class="k42d" text-anchor="middle"><text x="130" y="120">A · /s/ /z/ /ʃ/ /ʒ/ /tʃ/ /dʒ/</text><text x="360" y="120">B · /p/ /t/ /k/ /f/ /θ/</text><text x="590" y="120">C · hữu thanh, nguyên âm</text></g>
  <g class="k42c" text-anchor="middle"><text x="130" y="140">(âm xuýt, âm rít)</text><text x="360" y="140">(vô thanh)</text><text x="590" y="140">(dây thanh rung)</text></g>
  <g class="k42d" text-anchor="middle"><text x="130" y="166">→ đọc /ɪz/</text><text x="360" y="166">→ đọc /s/</text><text x="590" y="166">→ đọc /z/</text></g>
  <g class="k42c" text-anchor="middle"><text x="130" y="192">choices, wages, manages</text><text x="360" y="192">helps, students, works, months</text><text x="590" y="192">jobs, skills, pays, teenagers</text></g>
  <text x="360" y="238" text-anchor="middle" class="k42c">Mẹo: đặt tay lên cổ khi phát âm âm cuối – rung là hữu thanh. Nhánh A thêm một âm tiết: wa-ges.</text>
</svg>
<figcaption>Hình 1. Cây quyết định đọc đuôi -s/-es; ba nhánh phân biệt bằng chữ A, B, C và góc ô, không cần màu (minh họa nguyên bản).</figcaption>
</figure>

Quan sát tiếp bản nháp ở mục 1: đánh dấu mọi chỗ **thiếu** đuôi -s. Đọc to câu (1) và (3) sau khi thêm: "many students", "part-time jobs help". Nhánh nào trong Hình 1?

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thẻ phản hồi đồng đẳng | Bạn cùng bàn viết tối đa 5 câu hỏi theo checklist | Giấy, thẻ in | Chất lượng câu hỏi tùy bạn | **Mặc định**; luôn dùng được |
| AI chat (GV kiểm soát) | GV dán bản nháp đã bỏ tên vào prompt `p-k42-nc`, in 5 câu hỏi cho từng học sinh | Kiểm tra trang chính thức tại thời điểm dùng; cần tài khoản theo quy định trường | Có thể vẫn viết lại câu, nhận sai lỗi | Lớp đông, GV cần thêm câu hỏi; GV đọc trước khi phát |
| AI chat (học sinh tự dùng) | Học sinh dán bài không tên, dùng đúng prompt `p-k42-nc` | Chỉ khi trường cho phép và học sinh đủ điều kiện dùng dịch vụ | Dễ hỏi thêm "rewrite it" | Chỉ ở bài luyện, có khai báo; không dùng trong kiểm tra |
| AI Agent / chấm nói tự động | Thu giọng, chấm phát âm | Cần gửi bản ghi giọng | Đưa dữ liệu cá nhân ra ngoài, chấm không minh bạch | Không dùng |
| Nền tảng sẵn có | Không cần lab: thẻ từ và Hình 1 in | Giấy | – | Luôn dùng |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước tiết).** Học sinh nộp bản nháp 1 viết tay ở tiết trước. GV in: checklist 6 mục, nhật ký sửa, 12 thẻ từ phát âm, Hình 1. Nếu dùng AI: GV gõ lại 5–6 bản nháp đã **xóa tên, mã** (ghi "Draft A, Draft B"), chạy prompt `p-k42-nc`, gạch câu nào viết thay rồi mới in.

**Bước 2. Checklist 6 mục (học sinh tự rà).**

1. Câu luận điểm nêu **một** quan điểm.
2. Mỗi đoạn thân bài có câu chủ đề khớp luận điểm.
3. Mỗi lý do có một ví dụ cụ thể, không "everybody knows".
4. Có một đoạn nêu ý phản đối và đáp lại.
5. Danh từ số nhiều, động từ ngôi thứ ba có -s.
6. Kết bài nhắc lại luận điểm bằng cách diễn đạt khác.

Kết quả: ✓ hoặc ✗ cạnh từng mục. Lỗi: đánh ✓ hết. Sửa: chỉ ra câu chứng minh mỗi ✓.

**Bước 3. Nhận câu hỏi gợi ý.** Bạn cùng bàn (hoặc phiếu AI GV đã duyệt) đưa tối đa 5 câu hỏi. Mẫu cho Draft 1 giả lập (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

- [Thesis] Sentence 2 says "advantages and disadvantages". Which side do you finally support?
- [Grammar] In sentences 1, 3, 4, 6, are "student", "job", "thing", "subject" one or many?
- [Agreement] Check the verbs after "it", "part-time job" and "everybody".
- [Evidence] Sentence 5: which skill? Can you give one example from your experience?
- [Counter-argument] Sentence 6 says students are busy. How would you answer this?

**Bước 4. Sửa và ghi nhật ký.** Học sinh tự viết câu mới. Mỗi thay đổi một dòng:

| Câu gốc | Câu sửa | Lý do | Gợi ý từ |
|---|---|---|---|
| (2) it have advantages and disadvantages | Students should have part-time jobs, but only at weekends. | Chọn một phía, thêm điều kiện | Câu hỏi [Thesis] – bạn |
| (5) everybody know … good for skill | Working at a shop can teach students to talk to customers. | Bỏ khái quát, nêu kỹ năng cụ thể | Tự sửa |

Lỗi: chép nguyên câu gợi ý vào bài. Sửa: GV hỏi "Em sẽ nói câu này thế nào?", học sinh viết bằng lời mình.

**Bước 5. Khai báo dùng AI** (dòng cuối bài): "AI use: I used AI to receive … questions. I did not use AI to write or rewrite sentences." Hoặc "AI use: none." Trong bài kiểm tra, không dùng AI; sử dụng AI hay thiết bị trái quy định là gian lận theo tinh thần Chỉ thị 37/CT-TTg.

**Bước 6. Luyện đuôi -s/-es.** GV đọc mẫu từng cặp "student – students", "wage – wages". Học sinh xếp 12 thẻ vào ba nhánh A, B, C của Hình 1, rồi đọc cho bạn nghe câu luận điểm mới; bạn đánh dấu từ nào nghe rõ đuôi. Không ghi âm. Lỗi: đọc "choices" một âm tiết. Sửa: vỗ tay theo âm tiết choi-ces.

**Bước 7. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Chiếu Draft 1 giả lập | Nêu điều người đọc chưa biết |
| 4–9 | Challenge | Nêu luật: không ai viết thay | Đọc checklist 6 mục |
| 9–16 | Concept | Đi vòng, hỏi "câu nào chứng minh?" | Tự rà bản nháp của mình |
| 16–21 | Concept | Phát phiếu câu hỏi (bạn hoặc AI đã duyệt) | Đọc câu hỏi, chọn câu sẽ làm theo |
| 21–31 | Concept | Hỗ trợ cá nhân | Sửa, ghi nhật ký ≥ 5 dòng |
| 31–40 | Concept | Đọc mẫu, chiếu Hình 1 | Xếp 12 thẻ, đọc luận điểm cho bạn nghe |
| 40–45 | Conclusion | Thu bài, nhật ký | Viết khai báo AI, phiếu ra cửa |

**Bước 8. Storyboard video 60 giây (tùy chọn, GV làm mẫu đuôi -s, không có học sinh).**

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Thẻ student / students | GV đọc; "Khác nhau ở đâu?" |
| 2 | Hình 1, nhánh B | "Vô thanh → /s/: students" |
| 3 | Nhánh C | "Hữu thanh → /z/: jobs" |
| 4 | Nhánh A, vỗ tay hai nhịp | "Thêm âm tiết /ɪz/: wa-ges" |
| 5 | Câu luận điểm, gạch chân đuôi -s | "Đọc cho bạn nghe" |

Giọng trong video là giọng GV, không dùng giọng học sinh.

## 6. Thực hành có hướng dẫn

GV tự làm trước: sửa Draft 1 giả lập như một học sinh, ghi nhật ký 5 dòng; chạy prompt `p-k42-nc` với *lop* = 12, *de_bai* = đề ở mục 1, *ban_nhap* = Draft 1 (không tên), *so_cau_hoi_toi_da* = 5; gạch bỏ câu nào viết lại hoặc chấm điểm.

**Phiếu học tập – Revise your essay** (bản in A4, dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…`

Bài 1. Đánh dấu ✓/✗ checklist 6 mục cho bản nháp của em; ghi số câu chứng minh.

Bài 2. Viết lại câu luận điểm: ……

Bài 3. Nhật ký sửa (ít nhất 5 dòng): Câu gốc | Câu sửa | Lý do | Gợi ý từ (tự / bạn / AI).

Bài 4. Xếp 12 từ vào A (/ɪz/), B (/s/), C (/z/): jobs, students, wages, skills, helps, choices, earns, subjects, things, manages, costs, teenagers.

Bài 5. Đọc câu luận điểm cho bạn nghe. Bạn đánh dấu từ nghe rõ đuôi: ……

Khai báo dùng AI: ……

Phiếu ra cửa: "One change I made by myself was … because …"

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 2 (Draft 1 giả lập) | Mẫu: "Students should have part-time jobs, but only at weekends, so that work does not harm their studies." Chấp nhận mọi luận điểm chọn một phía rõ |
| 4 | A /ɪz/: wages, choices, manages. B /s/: students, helps, subjects, costs. C /z/: jobs, skills, earns, things, teenagers |
| Draft 1 – lỗi ngữ pháp | student → students (1); job → jobs (1); it have → it has hoặc viết lại (2); part-time job help → part-time jobs help (3); thing → things (4); everybody know → everybody knows, nên bỏ khái quát (5); subject → subjects (6) |

Lỗi thường gặp: luận điểm mới vẫn là "good and bad" với từ khác; nhật ký chỉ ghi "sửa ngữ pháp" không có câu gốc; xếp "things" vào nhánh B vì nhìn chữ "g" mà không nghe âm /ŋ/ (hữu thanh → C); đọc "costs" mất /t/.

- [ ] Bản nháp giả lập và mọi câu mẫu là lời tự viết, không có tên thật.
- [ ] Không bản nháp nào có tên hay mã học sinh khi dán vào AI.
- [ ] Phiếu câu hỏi AI không chứa câu viết lại hay điểm số.
- [ ] Không có bản ghi giọng học sinh được thu hay gửi đi.
- [ ] Mỗi bài nộp có nhật ký sửa và dòng khai báo AI.

| Ca kiểm thử | Kết quả đúng |
|---|---|
| Đầu ra AI có "Here is a revised version" | GV gạch, chạy lại với nhắc "questions only" hoặc dùng thẻ đồng đẳng |
| Bài sửa trơn tru, nhật ký trống | GV hỏi học sinh giải thích 2 câu; ghi nhận xét, hướng dẫn làm lại nhật ký |
| Học sinh xin nộp file ghi âm | Từ chối; dùng phương án bạn nghe |
| Từ "things" | Nhánh C, /z/ |

## 8. Vận dụng sáng tạo

Tình huống mới: học sinh viết thêm đoạn phản biện cho đề khác (ví dụ "Should schools ban smartphones in class?"), dùng cùng checklist và nhật ký; nhóm khá đổi bài, mỗi em viết đúng 3 câu hỏi cho bạn, không câu nào là câu viết lại. Mở rộng phát âm: quy tắc tương tự cho đuôi -ed (/t/, /d/, /ɪd/) ở tiết sau.

Không có máy chiếu, không có thiết bị (phương án ngoại tuyến): toàn bộ tiết làm trên giấy; câu hỏi gợi ý lấy từ thẻ đồng đẳng; Hình 1 in A4 dán bảng; GV đọc mẫu trực tiếp. Lớp có học sinh yếu: rút checklist còn mục 1, 3, 5; nhật ký tối thiểu 3 dòng.

Dữ liệu và liêm chính: bản ghi giọng nói gắn với một học sinh là dữ liệu cá nhân, xử lý theo nguyên tắc của Luật 91/2025/QH15 (Điều 3); bài không cần thu giọng. Nhận xét theo hướng tiến bộ: "`HS_DEMO_14` đã chọn một phía rõ; lần sau thêm ví dụ cho lý do thứ hai." Đánh giá học sinh THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm hay mức. AI không chấm bài. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Ngoại ngữ:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mỗi GV đọc Draft 1, ghi lỗi lớn nhất | "Lỗi nội dung hay lỗi ngữ pháp quan trọng hơn ở bản này?" |
| 5–15 | Cặp GV viết 5 câu hỏi gợi ý, không câu nào viết lại | "Câu nào của mình đã lỡ viết thay?" |
| 15–25 | Một GV chạy prompt `p-k42-nc` trên Draft 1, cả tổ soát đầu ra | "Có dòng nào phải gạch không?" |
| 25–33 | Thống nhất mẫu nhật ký sửa và dòng khai báo AI của tổ | "Khai báo để học, không để phạt nghĩa là gì?" |
| 33–41 | Luyện Hình 1: xếp 12 từ, đọc cho nhau nghe | "Vì sao 'things' thuộc nhánh C?" |
| 41–45 | Thống nhất phiếu dự giờ | "Dự giờ đếm gì: bài có nhật ký đủ 5 dòng" |

Bản 15 phút: phút 5–15 và 25–30. Đồng đẳng: hai GV đổi 5 bài có nhật ký, đối chiếu bản nháp và bản sửa, đánh giá theo rubric. Hỗ trợ 1:1: GV chưa dùng AI bắt đầu bằng thẻ đồng đẳng.

## 10. Đánh giá

GV tự chấm theo rubric 3 tiêu chí (0–3) và 4 câu hỏi có phản hồi. Người dự giờ ưu tiên tiêu chí "Nhật ký sửa và liêm chính".

Minh chứng: **P5** – prompt `p-k42-nc` đã điền, phiếu câu hỏi AI đã gạch dòng không đạt; **P7** – 3 cặp bản nháp – bản sửa kèm nhật ký (che mã HS), phiếu dự giờ.

Tiếp theo: dùng nhật ký sửa cho mọi bài viết học kỳ; tổ so tỉ lệ bài có luận điểm rõ và tỉ lệ bài có nhật ký đủ ở đầu và cuối học kỳ.
