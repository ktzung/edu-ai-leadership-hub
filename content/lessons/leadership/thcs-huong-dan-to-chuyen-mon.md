---
id: ld-thcs-huong-dan-to-chuyen-mon
kind: leadership
title: Tổ trưởng chuyên môn THCS dẫn tổ dùng lab ảo, ra đề có ma trận và giữ giáo án là của mình
summary: TTCM THCS dẫn tổ dùng lab ảo, thí nghiệm số để kiểm kiến thức trước khi dạy, ra đề kiểm tra từ ma trận có tổng khớp và đáp án đã duyệt, nhận ra giáo án chép nguyên bản nháp AI và chạy PLC trong tổ theo chu kỳ 4 tuần. Ví dụ ở tổ KHTN và tổ Ngữ văn.
levels: [THCS]
roles: [TTCM, PHT, GV]
proficiency: thanh-thao
objectives:
  - Dẫn một buổi sinh hoạt tổ trong đó mỗi GV tự kiểm ít nhất 2 nhận định của bản nháp KHBD bằng Lab L13 hoặc Lab L14 và ghi số liệu đã kiểm vào KHBD
  - Lập ma trận đề cho một bài kiểm tra trong Lab L10, mọi mục tiêu có câu, tổng số câu và tổng điểm khớp, mọi đáp án qua người duyệt
  - Dùng phiếu "3 dấu ấn của lớp" để nhận ra KHBD chép nguyên bản nháp AI và hướng dẫn GV bổ sung, không dựa vào công cụ phát hiện AI để kết luận
  - Vận hành một chu kỳ PLC 4 tuần (chọn vấn đề, dạy thử, dự giờ theo minh chứng, rút kinh nghiệm) có sổ ghi theo tổ, không xếp hạng GV
prerequisites:
  - GV biết mở trình duyệt, nhập số vào ô, xuất tệp Markdown
  - Tổ đã có kế hoạch dạy học môn và yêu cầu cần đạt của các bài trong tháng (đối chiếu Chương trình GDPT 2018)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L13, L14, L10]
promptIds: [p-ld-thcs-huong-dan-to-chuyen-mon]
resourceIds: [tpl-ld-thcs-sinh-hoat-to-lab-ma-tran]
legalRefs:
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đã được sửa đổi bởi TT 89/2026
  - id: tt89-2026
    article: Điều 21 – nhà trường coi, chấm, chịu trách nhiệm; Điều 15 – kiểm tra trên máy tính, phương án dự phòng
  - id: ct37-2026
    article: Phòng, chống gian lận bằng AI, thiết bị công nghệ cao
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: tt32-2018
    article: Chương trình GDPT 2018 – đã được sửa đổi bởi TT 17/2025
  - id: tt18-2026
    article: Khung năng lực số GV, CBQL – 6 miền, miền 6 trí tuệ nhân tạo
keywords: [THCS, tổ trưởng chuyên môn, TTCM, sinh hoạt tổ, lab ảo, thí nghiệm số, con lắc, chuỗi thức ăn, ma trận đề, đặc tả đề, Exam Studio, giáo án AI, sao chép giáo án, PLC, nghiên cứu bài học, KHTN, Ngữ văn]
assessment:
  rubric:
    - criterion: Kiểm kiến thức bằng lab trước khi dạy
      levels:
        - KHBD giữ nguyên nhận định của bản nháp, không kiểm
        - Có mở lab nhưng không ghi số liệu đã kiểm vào KHBD
        - Ít nhất 2 nhận định đã kiểm, ghi số liệu và giả thiết mô hình
        - Như mức 2, có hoạt động học sinh dự đoán rồi so mô phỏng với thí nghiệm thật
    - criterion: Ma trận và đáp án
      levels:
        - Đề không có ma trận hoặc ma trận làm sau khi ra đề
        - Có ma trận nhưng tổng lệch hoặc có mục tiêu không có câu
        - Tổng số câu, tổng điểm khớp; mọi mục tiêu có câu; mọi đáp án đã duyệt
        - Như mức 2, người duyệt là GV khác người soạn và có ghi chú sửa
    - criterion: Giáo án là của GV
      levels:
        - KHBD trùng gần nguyên văn bản nháp AI hoặc của đồng nghiệp
        - Có sửa câu chữ nhưng không có thông tin riêng của lớp
        - Đủ 3 dấu ấn của lớp, ghi rõ phần nào AI gợi ý
        - Như mức 2, có ghi chú điều chỉnh sau giờ dạy thật
    - criterion: PLC trong tổ
      levels:
        - Sinh hoạt tổ chỉ phổ biến công văn
        - Có dự giờ nhưng nhận xét chung, không có minh chứng
        - Đủ chu kỳ 4 tuần, phiếu dự giờ ghi minh chứng, có việc thử tiếp
        - Như mức 2, có baseline và tổ quyết định giữ, sửa hay dừng sau 90 ngày
  questions:
    - q: Bản nháp KHBD do AI viết ghi "chiều dài dây tăng gấp đôi thì chu kỳ con lắc tăng gấp đôi". TTCM hướng dẫn GV làm gì?
      options:
        - Giữ lại vì AI thường đúng với kiến thức phổ thông
        - Mở Lab L13 phần con lắc, so L = 0,25 m và L = 1 m, sửa thành chiều dài gấp 4 thì chu kỳ gấp 2 và ghi giả thiết mô hình
        - Xóa cả phần con lắc khỏi bài
      answer: 1
      explain: Với con lắc đơn dao động nhỏ, chu kỳ tỉ lệ với căn bậc hai của chiều dài. Lab cho khoảng 1,00 s và 2,01 s, nên chiều dài gấp 4 thì chu kỳ gấp 2.
    - q: Hai GV trong tổ nộp KHBD gần giống nhau từng câu, không có thông tin về lớp. TTCM nên làm gì trước?
      options:
        - Chạy công cụ phát hiện AI rồi lập biên bản
        - Gặp từng GV, dùng phiếu 3 dấu ấn của lớp để GV bổ sung khó khăn dự kiến, số liệu đã kiểm, câu hỏi tự viết
        - Bỏ qua vì giáo án chỉ là thủ tục
      answer: 1
      explain: Mục tiêu là KHBD dùng được cho lớp thật. Kết quả công cụ phát hiện AI không đủ tin cậy để kết luận; phiếu dấu ấn cho thấy GV đã nghĩ về lớp mình.
    - q: Lab L10 báo "mục tiêu không có câu" ở MT3. Cách sửa đúng là gì?
      options:
        - Xóa MT3 khỏi ma trận cho hết báo
        - Thêm câu đo MT3, chỉnh số câu để tổng khớp kế hoạch, rồi duyệt lại đáp án mới
        - Bỏ qua cảnh báo vì chỉ là cảnh báo
      answer: 1
      explain: Ma trận phải đo đủ yêu cầu đã dạy. Xóa mục tiêu làm đề lệch kế hoạch; câu mới cần người duyệt như mọi câu khác.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản lý tổ chuyên môn THCS
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường THCS Minh Họa** (trường giả lập) có tổ KHTN 7 người và tổ Ngữ văn 6 người. Cuối tháng, TTCM hai tổ xem hồ sơ và gặp các việc sau:

- Tổ KHTN: GV A và GV B nộp KHBD bài con lắc gần giống nhau từng câu. Cả hai có câu "chiều dài dây tăng gấp đôi thì chu kỳ tăng gấp đôi". Không bản nào nói lớp nào, học sinh vướng ở đâu.
- Tổ KHTN: GV C chiếu mô phỏng 20 phút, học sinh chỉ xem. Phòng thí nghiệm có dây, quả nặng, đồng hồ bấm giây nhưng không ai dùng.
- Tổ Ngữ văn: đề kiểm tra giữa kỳ do GV D nhờ AI soạn có 6 câu, nhưng không có ma trận. Không câu nào đo yêu cầu "dùng bằng chứng trong văn bản để nói về nhân vật". Đáp án câu 4 trích một câu văn không có trong SGK.
- Cả hai tổ: sinh hoạt chuyên môn 90 phút mỗi tháng chủ yếu đọc công văn. Cách làm tốt của GV E không ai biết.

Hệ quả nếu làm sai: học sinh học quy luật sai từ chính KHBD của tổ; giờ học có công nghệ nhưng học sinh không làm gì; đề không đo điều đã dạy, đáp án dựa vào ngữ liệu bịa; giáo án thành thủ tục. Mọi tên, số liệu, tình huống là dữ liệu giả lập.

Mục tiêu: TTCM **không làm thay** mà dẫn tổ qua bốn việc: kiểm kiến thức bằng lab, ra đề từ ma trận, giữ giáo án là của GV, học lẫn nhau qua PLC.

## 2. Hiểu bản chất

Hãy nghĩ tổ chuyên môn như **một bếp ăn tập thể**. AI đưa công thức. Lab là cái cân để thử trước khi nấu. Ma trận đề là thực đơn ghi món nào, bao nhiêu suất. TTCM là bếp trưởng: không nấu hộ, nhưng hỏi "món này đã cân chưa?".

Bốn ý cốt lõi:

1. **Lab ảo, thí nghiệm số** dùng để **dự đoán rồi kiểm**, không để xem thay làm. Có dụng cụ thật thì học sinh đo thật rồi so với mô phỏng. Mô phỏng luôn có giả thiết (con lắc đơn, dao động nhỏ, bỏ qua ma sát).
2. **Ma trận đề** có trước câu hỏi. Mỗi mục tiêu có câu, tổng số câu và tổng điểm khớp kế hoạch. Đáp án có người duyệt khác người soạn.
3. **Giáo án của GV** là bản đã đi qua đầu GV: có khó khăn dự kiến của lớp, số liệu GV đã tự kiểm, câu hỏi GV tự viết. Bản nháp AI là nguyên liệu, không phải sản phẩm nộp.
4. **PLC – cộng đồng học tập chuyên môn** là nhóm GV cùng chọn một vấn đề của học sinh, thử cách dạy, dự giờ ghi minh chứng, rồi sửa. Không phải buổi chấm GV.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Lab ảo, thí nghiệm số | Mô phỏng hoặc đo bằng cảm biến để kiểm dự đoán | Video chiếu cho học sinh xem |
| Ma trận đề | Bảng mục tiêu × mức độ, ghi số câu và điểm | Danh sách câu hỏi đã có sẵn |
| Dấu ấn của lớp | Thông tin chỉ GV dạy lớp đó mới có | Thông tin cá nhân học sinh |
| PLC | Chu kỳ chọn vấn đề – thử – quan sát – sửa | Dự giờ để xếp loại |

Ví dụ đúng: "KHBD lớp B (giả lập): dự kiến học sinh nghĩ quả nặng hơn thì dao động chậm hơn (từ phiếu ra về tuần trước). Đã kiểm Lab L13: L = 1 m cho T ≈ 2,01 s; chu kỳ con lắc đơn không phụ thuộc khối lượng, cho nhóm đo thật với hai quả nặng." Phản ví dụ: KHBD chép bản nháp, có câu sai về chu kỳ, không có tên lớp, không có số liệu nào GV đã kiểm.

## 3. Quan sát trực quan

Quan sát hình: đọc tổng từng hàng và từng cột; tìm hàng mục tiêu không có câu; đọc trạng thái đáp án. Đây là ma trận ở trạng thái **chưa đạt**, đúng như Lab L10 sẽ báo.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="ldthcs-fig1-t ldthcs-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="ldthcs-fig1-t">Ma trận đề KHTN chủ đề con lắc ở trạng thái chưa đạt</title>
<desc id="ldthcs-fig1-d">Bảng ma trận ba mục tiêu nhân ba mức Biết, Hiểu, Vận dụng. MT1 nhận biết dao động và chu kỳ: 3, 1, 0, tổng 4. MT2 chu kỳ theo chiều dài đọc từ bảng số liệu: 1, 2, 2, tổng 5. MT3 đề xuất cách đo chu kỳ chính xác hơn: 0, 0, 0, tổng 0, viền nét đứt, ghi chưa có câu. Hàng tổng: 4, 3, 2, tổng 9 trên 10 câu dự kiến. Khung bên phải ghi Lab L10 báo: tổng 9 khác 10 câu dự kiến, MT3 chưa có câu, 9 đáp án chờ người duyệt. Dòng dưới ghi cách sửa: thêm 1 câu vận dụng cho MT3 để được 10 trên 10, rồi duyệt từng đáp án.</desc>
<style>.c{fill:#fff;stroke:#1f3a5f;stroke-width:1.5}.h{fill:#e8eef6;stroke:#1f3a5f;stroke-width:1.5}.w{fill:#fff4e5;stroke:#a33;stroke-width:2;stroke-dasharray:6 4}.t{font:600 13px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.n{font:600 14px system-ui,sans-serif;fill:#10233f;text-anchor:middle}</style>
<rect x="10" y="20" width="280" height="36" class="h"/><text x="20" y="43" class="t">Mục tiêu (dữ liệu giả lập)</text>
<rect x="290" y="20" width="65" height="36" class="h"/><text x="322" y="43" class="n">Biết</text>
<rect x="355" y="20" width="65" height="36" class="h"/><text x="387" y="43" class="n">Hiểu</text>
<rect x="420" y="20" width="80" height="36" class="h"/><text x="460" y="43" class="n">Vận dụng</text>
<rect x="500" y="20" width="70" height="36" class="h"/><text x="535" y="43" class="n">Tổng</text>
<rect x="10" y="56" width="280" height="40" class="c"/><text x="20" y="81" class="s">MT1 Nhận biết dao động, chu kỳ</text>
<rect x="290" y="56" width="65" height="40" class="c"/><text x="322" y="81" class="n">3</text><rect x="355" y="56" width="65" height="40" class="c"/><text x="387" y="81" class="n">1</text><rect x="420" y="56" width="80" height="40" class="c"/><text x="460" y="81" class="n">0</text><rect x="500" y="56" width="70" height="40" class="c"/><text x="535" y="81" class="n">4</text>
<rect x="10" y="96" width="280" height="40" class="c"/><text x="20" y="121" class="s">MT2 Chu kỳ theo chiều dài (bảng số liệu)</text>
<rect x="290" y="96" width="65" height="40" class="c"/><text x="322" y="121" class="n">1</text><rect x="355" y="96" width="65" height="40" class="c"/><text x="387" y="121" class="n">2</text><rect x="420" y="96" width="80" height="40" class="c"/><text x="460" y="121" class="n">2</text><rect x="500" y="96" width="70" height="40" class="c"/><text x="535" y="121" class="n">5</text>
<rect x="10" y="136" width="560" height="40" class="w"/><text x="20" y="161" class="s">MT3 Đề xuất cách đo chính xác hơn ⚠ chưa có câu</text><text x="322" y="161" class="n">0</text><text x="387" y="161" class="n">0</text><text x="460" y="161" class="n">0</text><text x="535" y="161" class="n">0</text>
<rect x="10" y="176" width="280" height="40" class="h"/><text x="20" y="201" class="t">Tổng</text>
<rect x="290" y="176" width="65" height="40" class="h"/><text x="322" y="201" class="n">4</text><rect x="355" y="176" width="65" height="40" class="h"/><text x="387" y="201" class="n">3</text><rect x="420" y="176" width="80" height="40" class="h"/><text x="460" y="201" class="n">2</text><rect x="500" y="176" width="70" height="40" class="h"/><text x="535" y="201" class="n">9/10</text>
<rect x="590" y="20" width="160" height="196" rx="8" class="c"/><text x="602" y="44" class="t">Lab L10 báo:</text><text x="602" y="72" class="s">• Tổng 9 ≠ 10 câu</text><text x="612" y="88" class="s">dự kiến</text><text x="602" y="114" class="s">• MT3 chưa có câu</text><text x="602" y="140" class="s">• 9 đáp án:</text><text x="612" y="156" class="s">"Chờ người duyệt"</text><text x="602" y="186" class="s">→ chưa xuất được đề</text>
<text x="10" y="250" class="s">Cách sửa: thêm 1 câu Vận dụng cho MT3 → tổng 10/10; duyệt từng đáp án (người duyệt khác người soạn).</text>
<text x="10" y="272" class="s">Hàng nét đứt có ký hiệu ⚠ là hàng lỗi, không chỉ dựa vào màu.</text>
</svg>
<figcaption>Hình 1. Ma trận đề trước khi sửa: một mục tiêu không có câu, tổng lệch kế hoạch (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Số liệu tổ KHTN đã kiểm bằng Lab L13 (con lắc đơn, dao động nhỏ, bỏ qua ma sát, g ≈ 9,8 m/s²):

| Chiều dài L | Chu kỳ T trong lab | Nhận định của bản nháp AI | Kết luận của tổ |
|---|---|---|---|
| 0,25 m | ≈ 1,00 s | — | Giữ làm số liệu tham chiếu |
| 1 m | ≈ 2,01 s | "Gấp đôi L thì gấp đôi T" | Sai: L gấp 4 thì T gấp 2 |
| 1 m, hai quả nặng khác nhau | Đo thật: gần như không đổi | "Quả nặng hơn dao động chậm hơn" | Sai với mô hình con lắc đơn; dùng làm câu hỏi dự đoán |

## 4. Lựa chọn giải pháp

| Phương án | Dùng để làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: SGK, thí nghiệm thật, ma trận kẻ tay, dự giờ chéo | Cả bốn việc | Giấy, dụng cụ sẵn có | Mọi trường | Tốn thời gian cộng ma trận | **Luôn là nền**; khi mất mạng, bài quen |
| AI chat (tài khoản công vụ) | Nháp KHBD, gợi ý câu hỏi theo ô ma trận, gợi ý câu hỏi thảo luận PLC | Miễn phí hoặc trả phí, kiểm tra trang chính thức | Cần máy, mạng | Sai kiến thức, bịa trích dẫn, nhiều GV nhận bản gần giống nhau | Khi cần thêm ý tưởng, sau đó GV kiểm và viết lại |
| AI Agent | Gom KHBD, đề của tổ thành bộ hồ sơ | Cần môi trường được phép | Ít trường có | Dễ tạo nhiều tệp chưa duyệt | Chưa cần ở tổ; cân nhắc sau pilot |
| Nền tảng sẵn có: Lab L13, L14, L10 | Kiểm số liệu, kiến thức sinh học, tổng ma trận, trạng thái duyệt | Không | Trình duyệt | Ít chủ đề; không thay thí nghiệm thật | Khi KHBD có số liệu, quy luật hoặc đề cần ma trận |

AI chỉ rút ngắn khâu nháp; lab và người duyệt giữ chất lượng.

## 5. Cầm tay chỉ việc

GV tự thao tác, TTCM ngồi cạnh và hỏi. Tên nút trong công cụ AI chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Chọn một bài sắp dạy và một vấn đề của học sinh.**
- Thao tác: tổ KHTN chọn bài con lắc; tổ Ngữ văn chọn "nhân vật và bằng chứng văn bản". Mỗi GV ghi một khó khăn của lớp mình từ phiếu ra về tuần trước, bằng lời, không tên học sinh.
- Kết quả nhìn thấy: dòng "Lớp B (giả lập): nhiều em nghĩ quả nặng dao động chậm hơn".
- Lỗi thường gặp: vấn đề chung như "học sinh lười". Cách sửa: TTCM hỏi "học sinh viết hay nói gì cụ thể?".

**Bước 2. Đánh dấu nhận định cần kiểm trong bản nháp KHBD.**
- Thao tác: với bản nháp do AI viết (hoặc đầu ra minh họa trong thư viện Prompt), gạch chân mọi câu có số liệu, quy luật, trích dẫn.
- Kết quả nhìn thấy: 3–6 chỗ gạch chân.
- Lỗi thường gặp: đọc lướt. Cách sửa: TTCM chỉ một đoạn, hỏi "câu này dựa vào đâu?".

**Bước 3. Kiểm bằng lab và ghi lại.**
- Tổ KHTN: mở Lab L13, phần con lắc; đặt L = 0,25 m đọc T ≈ 1,00 s, đặt L = 1 m đọc T ≈ 2,01 s. Mở Lab L14, phần chuỗi thức ăn, xếp lại chuỗi của bản nháp; nấm ghi là sinh vật sản xuất thì sửa thành sinh vật phân giải.
- Tổ Ngữ văn: tìm từng câu trích trong SGK. Không thấy thì bỏ; ngữ liệu ngoài SGK dùng đoạn GV tự viết, ghi rõ.
- Kết quả nhìn thấy: mỗi chỗ gạch chân có ✓ (đúng, ghi số liệu) hoặc ✗ (đã sửa).
- Lỗi thường gặp: bấm Làm lại rồi quên giá trị. Cách sửa: ghi ngay vào mục A của phiếu.

**Bước 4. Biến lab thành việc học sinh làm.**
- Thao tác: viết hoạt động "dự đoán → đo thật → so mô phỏng": học sinh dự đoán T khi L = 0,25 m, đo 10 dao động, chia cho 10, rồi so với lab.
- Lỗi thường gặp: chiếu mô phỏng cả tiết. Cách sửa: mô phỏng 5–7 phút, sau phần đo thật.

**Bước 5. Thêm 3 dấu ấn của lớp vào KHBD.**
- Thao tác: (1) khó khăn dự kiến (Bước 1); (2) số liệu đã tự kiểm (Bước 3); (3) ít nhất 2 câu hỏi GV tự viết. Cuối KHBD ghi: "Phần gợi ý từ AI: …; phần GV sửa: …".
- Kết quả nhìn thấy: KHBD của GV A và GV B khác nhau ở đúng những chỗ quan trọng.
- Lỗi thường gặp: ghi tên học sinh. Cách sửa: chỉ mô tả hiện tượng của nhóm.

**Bước 6. Lập ma trận đề trong Lab L10.**
- Thao tác: nhập mục tiêu, mức độ, số câu, điểm từng ô. Tổ Ngữ văn nhập tay mục tiêu (nhận biết chi tiết về nhân vật; giải thích ý nghĩa chi tiết; viết đoạn nhận xét có hai bằng chứng).
- Kết quả nhìn thấy: như Hình 1, lab báo tổng lệch, mục tiêu không có câu. Sửa đến khi hết báo.
- Lỗi thường gặp: xóa mục tiêu cho hết báo. Cách sửa: thêm câu đo mục tiêu đó.

**Bước 7. Duyệt đáp án và khép chu kỳ PLC.**
- Thao tác: một GV khác người soạn duyệt từng đáp án trong Lab L10 (mặc định "Chờ người duyệt"; sửa đáp án thì duyệt lại; chỉ xuất đề khi đã duyệt hết). TTCM xem ma trận. Sau giờ dạy thử, tổ dự giờ bằng phiếu dự giờ theo minh chứng (7 tiêu chí, mức 0–3), ghi việc thử tiếp vào sổ PLC.
- Lỗi thường gặp: người soạn tự duyệt. Cách sửa: phân công duyệt chéo ngay khi giao đề.

## 6. Thực hành có hướng dẫn

Đầu vào: tải phiếu `tpl-ld-thcs-sinh-hoat-to-lab-ma-tran` (Markdown, in A4). Câu lệnh có biến: `p-ld-thcs-huong-dan-to-chuyen-mon` trong thư viện Prompt; biến *môn học*, *lớp*, *yêu cầu cần đạt*, *tóm tắt KHBD*, *ma trận đề*. Câu lệnh này chỉ nhờ AI **rà soát và đặt câu hỏi**, không chấm GV.

1. Chọn tổ KHTN (bài con lắc hoặc chuỗi thức ăn) hoặc tổ Ngữ văn (nhân vật và bằng chứng văn bản).
2. Ghi một khó khăn của lớp bằng lời vào mục B của phiếu.
3. Gạch chân nhận định trong bản nháp KHBD, kiểm bằng Lab L13, Lab L14 hoặc SGK, ghi vào mục A.
4. Thêm 3 dấu ấn của lớp.
5. Lập ma trận trong Lab L10, sửa đến khi hết báo; nhờ người bên cạnh duyệt đáp án.
6. Nếu có AI được phép, dán câu lệnh kèm tóm tắt KHBD và ma trận (không tên GV, không tên học sinh) để nhận câu hỏi rà soát; nếu không, dùng đầu ra minh họa.
7. Ghi một dòng vào sổ PLC: vấn đề, cách thử, ngày dạy thử, người dự.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (tổ KHTN): KHBD ghi "Đã kiểm Lab L13: L = 0,25 m → T ≈ 1,00 s; L = 1 m → T ≈ 2,01 s; con lắc đơn, dao động nhỏ"; hoạt động dự đoán – đo thật – so mô phỏng; ma trận 10 câu, MT3 có 1 câu; 10 đáp án do GV khác người soạn duyệt. Tổ Ngữ văn: mỗi câu trích có trang SGK; câu viết đoạn có hướng dẫn chấm "nêu nhận xét + hai bằng chứng + giải thích".

Checklist:

- [ ] Mọi nhận định có số liệu, quy luật, trích dẫn đã kiểm và ghi nguồn kiểm.
- [ ] Mô phỏng không chiếm cả tiết; học sinh dự đoán và làm trước khi xem.
- [ ] KHBD có đủ 3 dấu ấn của lớp và dòng ghi phần AI gợi ý.
- [ ] Ma trận: mọi mục tiêu có câu, tổng câu và tổng điểm khớp.
- [ ] Mọi đáp án đã duyệt; người duyệt khác người soạn.
- [ ] Câu lệnh gửi AI không có tên GV, tên, điểm học sinh; sổ PLC không có cột xếp hạng GV.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Bản nháp ghi "gấp đôi L thì gấp đôi T" | Lab L13 cho 1,00 s và 2,01 s; sửa thành L gấp 4 thì T gấp 2 |
| 2 | Bản nháp xếp nấm là sinh vật sản xuất | Lab L14 chuỗi thức ăn; sửa thành sinh vật phân giải |
| 3 | Đáp án trích câu văn không có trong SGK | Bỏ câu trích; dùng câu có trang SGK hoặc đoạn GV tự viết |
| 4 | Ma trận tổng 9/10, MT3 trống | Thêm câu cho MT3; không xóa mục tiêu |
| 5 | GV sửa đáp án đã duyệt | Đáp án về "Chờ người duyệt", duyệt lại |
| 6 | Hai KHBD gần trùng nguyên văn | Gặp từng GV, bổ sung 3 dấu ấn; không lập biên bản dựa vào công cụ phát hiện AI |
| 7 | Mất mạng hôm sinh hoạt | Dùng ma trận kẻ tay và số liệu đã kiểm trên phiếu in |

Cách phát hiện sai nhanh: che tên GV trên KHBD rồi hỏi "giáo án này của lớp nào?". Không trả lời được nghĩa là thiếu dấu ấn của lớp.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tổ ghép KHTN – Công nghệ; một ma trận chung, mỗi phân môn phụ trách một hàng mục tiêu. Điều kiện khó khăn: không đủ máy cho học sinh. GV mở Lab L13 trên một máy chiếu sau phần đo thật; học sinh ghi vào phiếu giấy. Không có máy chiếu thì GV đọc số liệu đã kiểm để nhóm so với số đo của mình.

### Mầm non
Không áp dụng trực tiếp. Tổ mầm non dùng cách "kiểm trước khi dùng" cho thẻ in và storyboard; không có đề kiểm tra.

### Tiểu học
PLC rút gọn thành đồng đẳng 15 phút mỗi tuần. GV kiểm 1/2 = 2/4 bằng Lab L13 phần phân số trước khi soạn phiếu.

### THCS
Tổ Toán dùng Lab L13 phần đồ thị (y = 1,5x + 1 cắt trục hoành tại (−2/3; 0)). Tổ Lịch sử và Địa lý dùng Lab L14 timeline, bản đồ, ghi "GV kiểm tra nguồn trong SGK". Kiểm tra trên máy tính thì chuẩn bị phương án dự phòng (Điều 15 TT 89/2026).

### THPT
Thêm lớp người ký: người soạn, người duyệt, người ký (xem bài Leadership dành cho THPT). Dự án của học sinh cần trích nguồn và khai báo dùng AI.

**Cảnh báo pháp lý:** đánh giá học sinh theo TT 22/2021 đã được sửa đổi bởi TT 89/2026; bài không nêu ngưỡng điểm hay xét lên lớp. Điều 21 TT 89/2026 ghi nhà trường coi, chấm và chịu trách nhiệm, nên đề và đáp án phải có người duyệt, không giao cho AI. CT 37/CT-TTg yêu cầu phòng, chống gian lận bằng AI, thiết bị công nghệ cao; tổ giữ đề chưa dùng ở thư mục phân quyền, không dán đề chưa thi vào công cụ AI công cộng. Điều lệ trường (TT 15/2026, Điều 17 khoản 5) yêu cầu ứng dụng AI an toàn, hiệu quả, có kiểm soát. Yêu cầu cần đạt đối chiếu Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025). Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (theo tổ, không xếp hạng cá nhân; baseline 2 tuần trước pilot): số nhận định đã kiểm bằng lab hoặc SGK trên tổng nhận định có số liệu trong KHBD của tổ; số đề có ma trận khớp và đáp án đã duyệt trên tổng số đề; số KHBD đủ 3 dấu ấn trên tổng KHBD; số chu kỳ PLC hoàn thành. Pilot 30 ngày ở một tổ, 60 ngày sửa quy trình, 90 ngày so với baseline rồi mới nhân rộng. Không hứa trước mức tăng điểm học sinh.

## 9. Hướng dẫn lại

Nguyên tắc: **GV tự làm, TTCM đặt câu hỏi, không cầm chuột, không sửa hộ KHBD.** Khi GV bí, TTCM hỏi "câu này em kiểm bằng gì?" thay vì đưa đáp án.

Dàn slide gợi ý (5 trang): bốn việc lệch ở mục 1; ẩn dụ bếp ăn tập thể; Hình 1 ma trận chưa đạt; bảng số liệu con lắc; chu kỳ PLC 4 tuần.

Kịch bản 15 phút (họp tổ, kỹ năng: kiểm một nhận định bằng lab):

| Phút | Hoạt động | TTCM hỏi | GV làm |
|---|---|---|---|
| 0–3 | Vấn đề: đọc câu "gấp đôi L thì gấp đôi T" trong hai KHBD giống nhau | "Hai bản này của lớp nào?" | Nhận ra thiếu dấu ấn lớp |
| 3–7 | Demo: một GV đã quen mở Lab L13, đọc T ở 0,25 m và 1 m | "Chiều dài gấp mấy lần thì T gấp 2?" | Ghi hai số liệu |
| 7–12 | Mỗi GV tự kiểm một nhận định khác trong KHBD của mình | "Em ghi số liệu vào chỗ nào?" | Sửa và ghi nguồn kiểm |
| 12–15 | Kiểm tra: trả lời bốn câu kiểm chứng | "Ai duyệt trước khi dạy?" | Trả lời, đổi phiếu |

Kịch bản 45 phút (sinh hoạt chuyên môn, quy trình: ma trận đến đề đã duyệt):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: một ma trận khớp, đề có đáp án đã duyệt | "Cuối buổi tổ có gì để dùng ngay?" |
| 5–13 | Bản chất: ma trận trước câu hỏi, Hình 1 | "Hàng nào lỗi? Tổng cột Vận dụng là mấy?" |
| 13–23 | Demo: GV tổ Ngữ văn nhập ma trận vào Lab L10, TTCM chỉ hỏi | "Lab báo gì? Sửa thế nào mà không xóa mục tiêu?" |
| 23–38 | Thực hành theo cặp: một người soạn, một người duyệt | "Đáp án này dựa vào câu nào trong văn bản?" |
| 38–45 | Phản hồi: đổi đề giữa các cặp, đối chiếu checklist mục 7 | "Khi nào không dùng AI cho đề?" |

Kịch bản 90 phút (workshop đầu học kỳ, có sản phẩm nộp):

| Phút | Hoạt động | Sản phẩm |
|---|---|---|
| 0–10 | Mục tiêu và bốn tình huống ở mục 1 | Mỗi GV đánh dấu tình huống tổ mình từng gặp |
| 10–25 | Bản chất: bốn ý cốt lõi, bảng thuật ngữ, ví dụ và phản ví dụ | Bảng thuật ngữ có ví dụ của tổ |
| 25–45 | Demo đầy đủ Bước 1–7 do GV E làm, TTCM chỉ hỏi | Một KHBD mẫu đủ 3 dấu ấn, một ma trận khớp |
| 45–80 | Thực hành theo cặp cùng môn; đổi vai soạn – duyệt ở phút 63 | Mỗi cặp: KHBD đã kiểm lab, ma trận, đề đã duyệt |
| 80–90 | Kiểm theo ca kiểm thử mục 7; chốt lịch chu kỳ PLC và hỗ trợ 1:1 | Sổ PLC tuần 1, phiếu tự đánh giá |

Câu hỏi kiểm chứng và đáp án:

- *Tại sao dùng?* Để có nháp nhanh và ý tưởng câu hỏi; lab giúp kiểm số liệu trước khi đến học sinh.
- *Khi nào không dùng?* Khi dán đề chưa thi hoặc dữ liệu học sinh; khi bài quen và GV soạn nhanh hơn; khi trường có dụng cụ thật thì không thay thí nghiệm bằng mô phỏng.
- *Sai ở đâu?* Quy luật sai, trích dẫn bịa, ma trận lệch, đáp án chưa duyệt, KHBD không có lớp thật.
- *Ai duyệt?* GV khác người soạn duyệt đáp án; TTCM duyệt ma trận và KHBD; AI không duyệt gì.

Lời dẫn giảng viên mẫu: "Hôm nay tôi không chấm giáo án của ai. Tôi chỉ hỏi một câu cho mỗi chỗ gạch chân: em kiểm bằng gì? Nếu chưa trả lời được, mình cùng mở lab."

Phiếu nhiệm vụ (bản đầy đủ trong tài nguyên): (A) bảng nhận định – cách kiểm – kết quả; (B) 3 dấu ấn của lớp; (C) ma trận kẻ sẵn có ô tổng; (D) phiếu duyệt đáp án; (E) sổ PLC 4 tuần; (F) bốn câu kiểm chứng.

Sản phẩm mẫu: bảng con lắc ở mục 3, ma trận sau khi sửa (MT3 có 1 câu, tổng 10/10). Đáp án phiếu: hai nhận định con lắc trong bản nháp đều sai; nấm là sinh vật phân giải; câu trích không có trong SGK phải bỏ.

Hoạt động đồng đẳng: GV KHTN và GV Ngữ văn đổi KHBD, mỗi người tìm một chỗ "chưa thấy lớp thật".

Kế hoạch hỗ trợ 1:1:

| Tuần | GV tự làm | TTCM hỏi |
|---|---|---|
| 1 | Kiểm 2 nhận định bằng Lab L13 hoặc L14 | "Số liệu em ghi ở đâu trong KHBD?" |
| 2 | Thêm 3 dấu ấn của lớp | "Khó khăn này em thấy từ bài làm nào?" |
| 3 | Lập ma trận một bài kiểm tra trong Lab L10 | "Mục tiêu nào chưa có câu?" |
| 4 | Duyệt đáp án cho đồng nghiệp | "Em đã đổi đáp án nào? Vì sao?" |

Câu hỏi phản tư: Nhận định nào trong KHBD của tôi tôi chưa từng tự kiểm? Học sinh làm gì trong lúc mô phỏng chạy? Đề gần nhất của tổ có đo đúng điều đã dạy không, tôi biết nhờ đâu?

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và 3 câu hỏi có giải thích. Rubric dùng để trao đổi trong tổ, không cộng điểm xếp loại GV.

Minh chứng nộp vào **P7** (lộ trình và hướng dẫn lại của Buổi 7): phiếu nhiệm vụ đã điền với dữ liệu giả lập, sổ PLC 4 tuần của tổ, kịch bản đã dùng. Ma trận và đề đã duyệt (không phải đề sắp thi) có thể đưa vào **P6**; câu lệnh đã sửa đưa vào **P5**.

Hành động tiếp theo: trong 30 ngày, pilot ở tổ KHTN với hai bài có lab; ngày 60, tổ Ngữ văn áp dụng quy trình ma trận – duyệt; ngày 90, hai tổ so chỉ số với baseline và đề xuất với PHT việc giữ, sửa hay dừng.
