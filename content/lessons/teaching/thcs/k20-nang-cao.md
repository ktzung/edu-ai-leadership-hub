---
id: kit-k20-nang-cao
kind: kit
code: K20
title: Xác suất thực nghiệm qua tung nắp chai – đồ thị tần số tương đối cộng dồn
summary: Học sinh lớp 8 hay coi kết quả 50 lần thử của nhóm mình là "xác suất đúng". Kit 45 phút cho 8 nhóm tung nắp chai thật, gộp dữ liệu cả lớp, vẽ đồ thị tần số tương đối cộng dồn và thấy kết quả ổn định dần quanh 0,39 khi số lần thử tăng.
levels: [THCS]
grades: ["8"]
subject: Toán
topic: Xác suất thực nghiệm, ước lượng xác suất khi số lần thử lớn, đồ thị tần số tương đối
pedagogicalProblem: Học sinh tính được tỉ số "số lần xảy ra / số lần thử" nhưng tin kết quả một nhóm nhỏ là chính xác, không thấy kết quả dao động khi ít lần thử và ổn định hơn khi gộp nhiều lần thử; đọc đồ thị không để ý trục bị cắt.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh tính đúng tần số tương đối của từng nhóm và tần số tương đối cộng dồn sau 50, 100, …, 400 lần tung
  - Học sinh vẽ và đọc được đồ thị tần số tương đối cộng dồn, chỉ ra trục dọc bắt đầu từ đâu
  - Học sinh ước lượng xác suất nắp chai rơi ngửa và giải thích vì sao ước lượng từ 400 lần đáng tin hơn từ 50 lần
prerequisites:
  - Học sinh biết tính tỉ số, làm tròn đến hàng phần nghìn và đọc biểu đồ đoạn thẳng
  - Mỗi nhóm có 1 nắp chai nhựa cùng loại; GV có bảng tính hoặc giấy kẻ ô
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k20-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THCS – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [xác suất thực nghiệm, tần số tương đối, cộng dồn, đồ thị tần số, tung nắp chai, ước lượng xác suất, toán 8, thống kê, trục bị cắt, THCS, dữ liệu lớp học]
assessment:
  rubric:
    - criterion: Tính toán số liệu
      levels:
        - Chia sai mẫu số hoặc cộng các tỉ lệ với nhau
        - Tính đúng tần số tương đối từng nhóm, sai phần cộng dồn
        - Tính đúng cả bảng cộng dồn, làm tròn nhất quán
        - Như mức 2, tự kiểm tổng số lần và giải thích cách cộng dồn
    - criterion: Vẽ và đọc đồ thị
      levels:
        - Không vẽ được hoặc trục chia không đều
        - Vẽ đúng điểm nhưng không ghi tên trục, đơn vị
        - Đồ thị đúng, có tên trục, nhận ra đường ổn định dần
        - Như mức 2, chỉ ra trục dọc bắt đầu từ 0,25 và tác động của việc cắt trục
    - criterion: Lập luận về ước lượng
      levels:
        - Coi kết quả một nhóm là xác suất chính xác
        - Nói "tung nhiều thì đúng hơn" nhưng không dùng số liệu
        - Dùng số liệu so độ dao động của nhóm và của cộng dồn
        - Phân biệt ước lượng thực nghiệm với xác suất lý thuyết, nêu giới hạn (cùng loại nắp, cùng cách tung)
  questions:
    - q: Nhóm C tung 50 lần, nắp ngửa 15 lần. Tần số tương đối của biến cố "ngửa" là
      options:
        - "0,30"
        - "0,15"
        - "0,35"
      answer: 0
      explain: 15 chia 50 bằng 0,30. Mẫu số là tổng số lần tung, không phải số lần sấp (35).
    - q: Sau 4 nhóm (200 lần), tổng số lần ngửa là 75. Tần số tương đối cộng dồn là
      options:
        - "0,375"
        - "1,50"
        - "0,40"
      answer: 0
      explain: 75 chia 200 bằng 0,375. Cộng 4 tỉ lệ 0,36 + 0,44 + 0,30 + 0,40 = 1,50 là cách làm sai.
    - q: Vì sao ước lượng 0,39 từ 400 lần tung đáng tin hơn 0,46 của nhóm F?
      options:
        - Vì nhóm F làm sai
        - Vì với nhiều lần thử hơn, tần số tương đối thường dao động ít hơn quanh một giá trị
        - Vì 0,39 gần 0,5 hơn
      answer: 1
      explain: Nhóm F không nhất thiết sai; 50 lần là ít nên kết quả dao động mạnh. Cộng dồn 400 lần cho đường ổn định hơn. Nắp chai không có xác suất lý thuyết 0,5.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 8D của **Trường Minh Họa** (trường giả lập) có 32 học sinh chia 8 nhóm A–H. GV A cho mỗi nhóm tung một nắp chai nhựa cùng loại 50 lần, đếm số lần nắp rơi **ngửa** (mặt trong hướng lên). Kết quả (dữ liệu giả lập, dùng khi lớp chưa có số liệu thật):

| Nhóm | A | B | C | D | E | F | G | H | Tổng |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Số lần ngửa / 50 | 18 | 22 | 15 | 20 | 19 | 23 | 17 | 21 | 155 / 400 |

Sau khi tính, nhóm C nói "xác suất ngửa là 0,30", nhóm F nói "là 0,46", hai nhóm cãi nhau ai đúng. Ba em khác nói "phải là 0,5 vì chỉ có hai mặt". Nếu GV chốt bằng một con số, học sinh không hiểu vì sao các nhóm khác nhau và sẽ tiếp tục tin kết quả nhỏ lẻ. Ra đời sống, đó là gốc của kết luận vội từ vài lần quan sát. Nếu GV dùng biểu đồ trên mạng, trục có thể bị cắt mà không ghi, làm chênh lệch trông lớn hơn thật.

## 2. Hiểu bản chất

**Xác suất thực nghiệm** của biến cố E sau n lần thử = (số lần E xảy ra) : n. Đó là **tần số tương đối**. Khi gộp dần các lần thử, ta có **tần số tương đối cộng dồn** = tổng số lần xảy ra đến lúc đó : tổng số lần thử đến lúc đó. Khi số lần thử lớn, tần số tương đối thường ổn định quanh một giá trị; ta dùng giá trị ấy để **ước lượng** xác suất.

Ẩn dụ: hỏi một người qua đường "món nào ngon nhất chợ" thì câu trả lời may rủi. Hỏi 400 người thì ý kiến chung rõ hơn. Mỗi nhóm 50 lần như hỏi vài người; cả lớp 400 lần như hỏi cả xóm.

Ví dụ đúng: sau 400 lần, 155 lần ngửa, ước lượng P(ngửa) ≈ 155 : 400 = 0,3875 ≈ 0,39. Phản ví dụ: "nắp chai có hai mặt nên P(ngửa) = 0,5". Hai mặt không có khả năng như nhau, vì nắp có hình dạng không cân đối. Cũng sai khi nói "đã ngửa 3 lần liền thì lần sau chắc sấp".

| Dễ nhầm | Thực ra |
|---|---|
| Tần số (18 lần) | Tần số tương đối (18 : 50 = 0,36) |
| Xác suất thực nghiệm = xác suất chính xác | Là ước lượng, thay đổi theo lần thử |
| Cộng dồn = cộng các tỉ lệ | Cộng số lần xảy ra, chia cho tổng số lần thử |
| Xác suất lý thuyết (đồng xu cân đối: 0,5) | Nắp chai không tính được bằng lý thuyết đơn giản |

**Yêu cầu cần đạt** bài hướng tới: tính xác suất thực nghiệm; nhận biết mối liên hệ giữa xác suất thực nghiệm và xác suất khi số lần thử lớn; đọc, vẽ biểu đồ từ dữ liệu. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Toán lớp 8 (mạch Thống kê và Xác suất) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã yêu cầu cần đạt.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Nắp chai rơi ngửa hay sấp? Mỗi nhóm tung 50 lần |
| Challenge – Thử thách | "Nhóm nào đúng, 0,30 hay 0,46? Có cách nào biết gần đúng hơn?" |
| Concept – Khái niệm | Tần số tương đối, cộng dồn, đồ thị ổn định dần |
| Conclusion – Kết luận | Ước lượng P(ngửa) ≈ 0,39 với loại nắp này; nêu giới hạn |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy rằng kết luận từ ít lần quan sát thì dao động, gộp nhiều lần quan sát thì ổn định hơn. Đây cũng là nguyên tắc khi nhà trường đọc số liệu. Dấu hiệu GV làm đúng: học sinh tung thật, tự ghi số liệu; GV để các nhóm có kết quả khác nhau tranh luận; đồ thị ghi rõ trục bắt đầu từ đâu. Dấu hiệu chưa đúng: GV đọc "xác suất bằng 0,5"; số liệu lấy sẵn mà học sinh không làm thí nghiệm; chỉ tính, không vẽ, không giải thích.

Ba câu hỏi trao đổi với GV:

1. "Khi hai nhóm có kết quả khác nhau, thầy cô xử lý thế nào?"
2. "Học sinh nói gì về trục dọc của đồ thị?"
3. "Thầy cô có cho học sinh nêu giới hạn của ước lượng (loại nắp, cách tung) không?"

## 3. Quan sát trực quan

Quan sát: ô vuông rỗng là kết quả riêng của từng nhóm, chấm tròn nối nhau là tần số tương đối cộng dồn. Ô vuông nằm trong khoảng nào? Đường chấm tròn nằm trong khoảng nào sau 150 lần? Trục dọc bắt đầu từ số mấy?

<figure class="visual">
<svg viewBox="0 0 720 330" role="img" aria-labelledby="k20nc-fig1-t k20nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k20nc-fig1-t">Tần số tương đối nắp chai ngửa theo từng nhóm và cộng dồn</title>
  <desc id="k20nc-fig1-d">Trục ngang là tổng số lần tung từ 50 đến 400, trục dọc là tần số tương đối từ 0,25 đến 0,50 (trục bị cắt, không bắt đầu từ 0). Ô vuông rỗng của 8 nhóm lần lượt 0,36; 0,44; 0,30; 0,40; 0,38; 0,46; 0,34; 0,42, dao động từ 0,30 đến 0,46. Đường cộng dồn qua 0,360; 0,400; 0,367; 0,375; 0,376; 0,390; 0,383; 0,388, nằm trong khoảng 0,36 đến 0,40 và ổn định quanh 0,39.</desc>
  <style>.k20q{stroke:#c9d3df;stroke-width:1}.k20t{font:13px system-ui,sans-serif;fill:#10233f}.k20b{font:700 13px system-ui,sans-serif;fill:#10233f}</style>
  <path class="k20q" d="M80 40H560M80 88H560M80 136H560M80 184H560M80 232H560"/>
  <path d="M80 30V280H570" stroke="#10233f" stroke-width="2" fill="none"/>
  <path d="M74 292L86 286M74 298L86 292" stroke="#10233f" stroke-width="2"/>
  <text x="72" y="45" class="k20t" text-anchor="end">0,50</text><text x="72" y="93" class="k20t" text-anchor="end">0,45</text><text x="72" y="141" class="k20t" text-anchor="end">0,40</text><text x="72" y="189" class="k20t" text-anchor="end">0,35</text><text x="72" y="237" class="k20t" text-anchor="end">0,30</text><text x="72" y="285" class="k20t" text-anchor="end">0,25</text>
  <text x="140" y="298" class="k20t" text-anchor="middle">50</text><text x="200" y="298" class="k20t" text-anchor="middle">100</text><text x="260" y="298" class="k20t" text-anchor="middle">150</text><text x="320" y="298" class="k20t" text-anchor="middle">200</text><text x="380" y="298" class="k20t" text-anchor="middle">250</text><text x="440" y="298" class="k20t" text-anchor="middle">300</text><text x="500" y="298" class="k20t" text-anchor="middle">350</text><text x="560" y="298" class="k20t" text-anchor="middle">400</text>
  <text x="320" y="322" class="k20b" text-anchor="middle">Tổng số lần tung (cộng dồn qua nhóm A → H)</text>
  <text x="10" y="20" class="k20b">Tần số tương đối "ngửa"</text>
  <g fill="#fff" stroke="#6b4e16" stroke-width="2"><rect x="136" y="170.4" width="8" height="8"/><rect x="196" y="93.6" width="8" height="8"/><rect x="256" y="228" width="8" height="8"/><rect x="316" y="132" width="8" height="8"/><rect x="376" y="151.2" width="8" height="8"/><rect x="436" y="74.4" width="8" height="8"/><rect x="496" y="189.6" width="8" height="8"/><rect x="556" y="112.8" width="8" height="8"/></g>
  <polyline points="140,174.4 200,136 260,168 320,160 380,159 440,145.6 500,152.5 560,148" fill="none" stroke="#10233f" stroke-width="3"/>
  <g fill="#10233f"><circle cx="140" cy="174.4" r="4.5"/><circle cx="200" cy="136" r="4.5"/><circle cx="260" cy="168" r="4.5"/><circle cx="320" cy="160" r="4.5"/><circle cx="380" cy="159" r="4.5"/><circle cx="440" cy="145.6" r="4.5"/><circle cx="500" cy="152.5" r="4.5"/><circle cx="560" cy="148" r="4.5"/></g>
  <text x="568" y="152" class="k20b">0,388</text>
  <rect x="584" y="196" width="8" height="8" fill="#fff" stroke="#6b4e16" stroke-width="2"/><text x="600" y="205" class="k20t">từng nhóm</text>
  <circle cx="588" cy="226" r="4.5" fill="#10233f"/><text x="600" y="231" class="k20t">cộng dồn</text>
  <text x="584" y="258" class="k20t">Trục dọc bị cắt:</text><text x="584" y="276" class="k20t">bắt đầu từ 0,25</text>
</svg>
<figcaption>Hình 1. Kết quả từng nhóm dao động 0,30–0,46; đường cộng dồn ổn định gần 0,39 (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Hai ký hiệu khác hình dạng (vuông rỗng, tròn đặc) nên in đen trắng vẫn phân biệt được. Ký hiệu gãy trục ở góc dưới trái nhắc rằng trục dọc không bắt đầu từ 0. GV hỏi: "Nếu trục bắt đầu từ 0, các ô vuông trông xa nhau hơn hay gần nhau hơn?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: nắp chai, bảng kiểm đếm, giấy kẻ ô | Tung thật, ghi vạch, tính tay, vẽ tay | Gần như không tốn, không cần mạng | Tính tay dễ sai, mất thời gian | **Mặc định** |
| AI chat (cho GV) | Prompt `p-k20-nc`: từ số liệu tổng hợp của lớp (không tên), lập bảng cộng dồn nháp và câu hỏi thảo luận | Tùy dịch vụ, kiểm tra trang chính thức | Có thể tính sai, làm tròn không nhất quán, nói "xác suất đúng là…" | Khi cần câu hỏi thảo luận từ dữ liệu thật của lớp |
| AI Agent | Đọc bảng tính số liệu, vẽ đồ thị, xuất phiếu | Cần môi trường được phép | Phải kiểm từng ô; không gửi ra ngoài | Tổ dạy nhiều lớp cùng thí nghiệm |
| Nền tảng sẵn có: bảng tính (Sheets/Excel) | Nhập số lần ngửa, công thức cộng dồn, biểu đồ đường | Theo tài khoản trường, kiểm tra trang chính thức | Mặc định có thể tự cắt trục, cần chỉnh | Lớp có máy chiếu |

Tên menu bảng tính chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm chức năng chèn biểu đồ đường và tùy chỉnh trục.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** 8 nắp chai cùng loại (rửa sạch), 8 khay hoặc hộp giấy để tung trong đó cho nắp không lăn đi. In bảng kiểm đếm và phiếu. Thống nhất cách tung: lắc trong lòng bàn tay, thả từ độ cao khoảng 20 cm xuống khay. Lỗi thường gặp: mỗi nhóm tung một kiểu, kết quả khó gộp. Cách sửa: GV làm mẫu một lần trước lớp.

**Bước 2. Lập bảng tính (nếu có máy).** Cột A: nhóm; cột B: số lần ngửa; cột C: tổng lần tung cộng dồn (50, 100, …); cột D: số ngửa cộng dồn (cộng dần cột B); cột E = D : C. Vẽ biểu đồ đường cột E theo cột C. Lỗi thường gặp: công thức E lấy B : 50 (từng nhóm) thay cho D : C (cộng dồn). Cách sửa: thử ô hàng 2, phải ra 40 : 100 = 0,400 với dữ liệu giả lập.

**Bước 3. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Giơ nắp chai, hỏi "ngửa hay sấp dễ xảy ra hơn?" | Dự đoán, ghi một con số từ 0 đến 1 |
| 4–12 | Context | Làm mẫu cách tung; phát bảng kiểm | Cặp đôi: một em tung, một em ghi vạch; đủ 50 lần |
| 12–16 | Challenge | Ghi kết quả 8 nhóm lên bảng; hỏi "nhóm nào đúng?" | Tính tần số tương đối nhóm mình |
| 16–28 | Concept | Hướng dẫn cộng dồn, cho cả lớp điền bảng | Điền bảng cộng dồn, vẽ hai loại điểm trên giấy kẻ ô |
| 28–36 | Concept | Chiếu Hình 1 hoặc đồ thị bảng tính của lớp; hỏi về trục | So độ dao động của ô vuông và đường cộng dồn |
| 36–42 | Conclusion | Hỏi "ước lượng P(ngửa) bằng bao nhiêu, đúng với điều kiện gì?" | Viết ước lượng và một giới hạn |
| 42–45 | Conclusion | Thu phiếu ra cửa | Một câu so sánh 50 lần và 400 lần |

Nếu số liệu thật của lớp khác dữ liệu giả lập, dùng số liệu thật; GV tính lại đáp án trên bảng tính trước khi chốt.

**Bước 4. Prompt `p-k20-nc` (sau giờ, tùy chọn).** Dán số lần ngửa của 8 nhóm (chỉ chữ cái nhóm, không tên học sinh). Tự kiểm mọi số trong bảng cộng dồn AI trả về; gạch câu nào nói "xác suất chính xác là…".

**Bước 5. Storyboard video (khoảng 50 giây).**

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Tay thả nắp chai vào khay | "Ngửa hay sấp? Ta không tính được bằng lý thuyết." |
| 2 | Bảng kiểm đếm 50 lần của một nhóm | "Nhóm C: 15 lần ngửa, 0,30. Nhóm F: 23 lần, 0,46." |
| 3 | Bảng cộng dồn điền dần | "Gộp cả lớp: cộng số lần ngửa, chia tổng số lần tung." |
| 4 | Đồ thị Hình 1, đường cộng dồn sáng dần | "Càng nhiều lần tung, đường càng ít dao động." |
| 5 | Chữ "P(ngửa) ≈ 0,39 – loại nắp này, cách tung này" | "Đây là ước lượng, có điều kiện." |

## 6. Thực hành có hướng dẫn

GV tự làm trước:

1. Tung một nắp chai 50 lần ở nhà, ghi kết quả, so với các nhóm giả lập.
2. Lập bảng tính cộng dồn với dữ liệu giả lập, kiểm ra 0,388 ở hàng cuối.
3. Chỉnh trục dọc bảng tính bắt đầu từ 0, so hình với Hình 1.
4. Điền prompt `p-k20-nc`: *lop* = 8, *bien_co* = nắp chai rơi ngửa, *so_lan_moi_nhom* = 50, *ket_qua_cac_nhom* = A 18, B 22, … H 21. So bảng AI với mục 7.

**Phiếu học tập – Xác suất thực nghiệm** (in A4; bản giấy dùng được khi không có màn hình; dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Bài 1. Bảng kiểm đếm nhóm em (50 lần): Ngửa: ……… Sấp: ……… Tần số tương đối "ngửa": ………

Bài 2. Hoàn thành bảng cộng dồn (làm tròn đến hàng phần nghìn):

| Sau nhóm | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Tổng lần tung | 50 | 100 | … | … | … | … | … | 400 |
| Tổng lần ngửa | 18 | 40 | … | … | … | … | … | 155 |
| Tần số tương đối | 0,360 | … | … | … | … | … | … | … |

Bài 3. Vẽ trên giấy kẻ ô: ô vuông cho từng nhóm, chấm tròn nối nhau cho cộng dồn. Ghi tên hai trục.

Bài 4. a) Kết quả từng nhóm nằm trong khoảng nào? b) Sau 150 lần, đường cộng dồn nằm trong khoảng nào?

Bài 5. Ước lượng P(ngửa). Nếu tung 1 000 lần với cùng loại nắp và cách tung, khoảng bao nhiêu lần ngửa?

Bài 6. Bạn nói "nắp chai có hai mặt nên P(ngửa) = 0,5". Em đồng ý không? Dùng số liệu để trả lời.

Phiếu ra cửa: "Kết quả 400 lần đáng tin hơn 50 lần vì ……"

## 7. Kiểm tra sản phẩm

Đáp án (với dữ liệu giả lập):

| Sau nhóm | A | B | C | D | E | F | G | H |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Tổng lần tung | 50 | 100 | 150 | 200 | 250 | 300 | 350 | 400 |
| Tổng lần ngửa | 18 | 40 | 55 | 75 | 94 | 117 | 134 | 155 |
| Tần số tương đối | 0,360 | 0,400 | 0,367 | 0,375 | 0,376 | 0,390 | 0,383 | 0,388 |

- Bài 4: a) từ 0,30 (nhóm C) đến 0,46 (nhóm F); b) từ 0,367 đến 0,390.
- Bài 5: P(ngửa) ≈ 0,39; khoảng 0,39 × 1 000 ≈ 390 lần (chấp nhận 388). Đây là ước lượng, số thật có thể khác.
- Bài 6: Không đồng ý. 155/400 ≈ 0,39 khác xa 0,5; hai mặt nắp không có khả năng xảy ra như nhau.

Lỗi thường gặp và cách hỗ trợ:

- Chia cho số lần sấp (15 : 35): hỏi "tổng cộng em tung bao nhiêu lần?".
- Cộng các tỉ lệ (0,36 + 0,44 = 0,80): cho làm lại bằng số lần (18 + 22 = 40 trên 100 lần).
- Làm tròn lúc thì 2, lúc thì 3 chữ số: thống nhất hàng phần nghìn.
- Coi đường cộng dồn "đứng yên" ở 0,39: nhắc vẫn dao động, chỉ ít hơn.
- Không nhận ra trục bị cắt: cho vẽ lại trục từ 0.

Checklist GV:

- [ ] Tổng 8 nhóm bằng 155 lần ngửa trên 400 lần (hoặc tổng thật của lớp).
- [ ] Bảng cộng dồn dùng số lần, không cộng tỉ lệ.
- [ ] Đồ thị ghi tên trục và ghi rõ trục dọc bắt đầu từ đâu.
- [ ] Hai loại điểm khác hình dạng, không chỉ khác màu.
- [ ] Mọi câu "xác suất bằng…" đổi thành "ước lượng xác suất khoảng…".
- [ ] Đầu ra AI (nếu có) đã tính lại từng ô.

Ca kiểm thử bảng tính:

| Đầu vào | Kết quả đúng |
|---|---|
| Hàng nhóm B | 40 : 100 = 0,400 |
| Hàng nhóm D | 75 : 200 = 0,375 |
| Hàng nhóm H | 155 : 400 = 0,3875 ≈ 0,388 |
| Đổi nhóm C thành 25 | Cộng dồn sau C: 65 : 150 ≈ 0,433; các hàng sau đổi theo |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: lặp lại với đồng xu cân đối (xác suất lý thuyết 0,5) và so: đường cộng dồn của đồng xu ổn định gần 0,5, của nắp chai gần 0,39. Học sinh nêu khác biệt giữa "biết trước bằng lý thuyết" và "chỉ ước lượng được". Nhóm khá thử nắp chai loại khác và kiểm xem ước lượng có thay đổi không.

Không có điện, không máy chiếu: bỏ bảng tính, vẽ đồ thị trên giấy kẻ ô khổ lớn dán bảng; mỗi nhóm lên đánh dấu điểm của mình. Không đủ nắp chai: dùng kẹp giấy gập, hạt đậu dẹt hay bất kỳ vật nhỏ, an toàn, hai mặt không đối xứng.

Nhận xét theo hướng giúp tiến bộ: "Nhóm `HS_DEMO_05`–`HS_DEMO_08` đã tính đúng bảng cộng dồn. Lần sau các em ghi thêm điều kiện thí nghiệm bên cạnh ước lượng." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Toán:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng 8 nhóm giả lập; hỏi "nhóm nào đúng?" | "Vì sao 0,30 và 0,46 đều có thể xảy ra?" |
| 5–15 | Mỗi GV tung nắp chai 50 lần theo cặp, ghi kết quả | "Cách tung có ảnh hưởng không?" |
| 15–27 | Gộp kết quả của tổ, lập bảng cộng dồn trên bảng tính | "Công thức ô cộng dồn là gì?" |
| 27–35 | Vẽ đồ thị hai lần: trục từ 0 và trục cắt; so cảm nhận | "Hình nào dễ gây hiểu nhầm hơn?" |
| 35–45 | Thử prompt `p-k20-nc` với số liệu tổ; soát đầu ra; thống nhất phiếu dự giờ | "AI có câu nào gọi ước lượng là xác suất chính xác?" |

Bản 15 phút: dùng dữ liệu giả lập, làm phút 15–35 rút gọn. Hoạt động đồng đẳng: hai lớp cùng khối gộp dữ liệu thành 800 lần và so đường cộng dồn. Hỗ trợ 1:1: GV chưa quen bảng tính dùng bảng giấy; TTCM ngồi cạnh khi GV lập công thức cộng dồn lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Lập luận về ước lượng", không chấm theo nhóm nào ra gần 0,39 nhất.

Minh chứng nộp: **P5** – prompt `p-k20-nc` đã điền với số liệu nhóm và bảng cộng dồn GV đã tính lại; **P7** – phiếu dự giờ và ảnh đồ thị giấy của lớp (không có mặt học sinh).

Hành động tiếp theo: dùng lại số liệu lớp ở tiết thống kê sau để luyện đọc biểu đồ bị cắt trục; tổ so số học sinh còn nói "xác suất bằng 0,5" ở đầu và cuối chủ đề.
