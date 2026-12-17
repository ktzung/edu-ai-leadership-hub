---
id: kit-k21-co-ban
kind: kit
code: K21
title: Con lắc đơn – chiều dài dây thay đổi chu kỳ dao động thế nào?
summary: Học sinh lớp 7 hay đoán vật nặng hơn thì con lắc dao động nhanh hơn. Kit 45 phút cho học sinh đo con lắc bằng dây và vật nặng thật, giữ các biến khác cố định, rồi kiểm bằng Lab L13 phần Con lắc – dây dài gấp 4 lần thì chu kỳ gấp đôi.
levels: [THCS]
grades: ["7"]
subject: Khoa học tự nhiên – Vật lý
topic: Dao động của con lắc đơn, chu kỳ và tần số, thí nghiệm thay đổi một biến
pedagogicalProblem: Học sinh làm thí nghiệm nhưng thay nhiều yếu tố cùng lúc, đếm sai một dao động và tin rằng khối lượng vật quyết định chu kỳ; không phân biệt kết quả đo thật với kết quả của mô hình lý tưởng.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh đo được thời gian 10 dao động và tính chu kỳ T với ba chiều dài 0,25 m, 0,50 m, 1,00 m
  - Học sinh chỉ rõ biến thay đổi, biến đo và biến giữ cố định trong thí nghiệm
  - Học sinh giải thích bằng số liệu vì sao dây dài gấp 4 lần thì chu kỳ gấp khoảng 2 lần, trong giới hạn góc nhỏ và bỏ qua ma sát
prerequisites:
  - Học sinh biết đo độ dài bằng thước mét và dùng đồng hồ bấm giây
  - GV chuẩn bị dây, vật nặng, giá treo; mở được Lab L13 hoặc dùng bảng số liệu in sẵn
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k21-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THCS – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [con lắc đơn, dao động, chu kỳ, tần số, chiều dài dây, KHTN 7, vật lý THCS, thí nghiệm một biến, Teaching Lab, L13, góc nhỏ, đo thời gian]
assessment:
  rubric:
    - criterion: Kiểm soát biến
      levels:
        - Thay nhiều yếu tố cùng lúc
        - Thay chiều dài nhưng quên giữ cố định góc thả hoặc vật nặng
        - Chỉ thay chiều dài; ghi rõ biến giữ cố định
        - Như mức 2, tự đề xuất thêm thí nghiệm kiểm tra khối lượng
    - criterion: Đo và xử lý số liệu
      levels:
        - Đếm sai dao động hoặc không ghi đơn vị
        - Đo một dao động, số liệu dao động lớn
        - Đo 10 dao động, chia 10, ghi T có đơn vị s
        - Đo 2 lần mỗi chiều dài, lấy trung bình và nêu nguồn sai số
    - criterion: Giải thích trong giới hạn mô hình
      levels:
        - Không giải thích hoặc giải thích sai xu hướng
        - Nêu "dây dài thì chậm hơn" nhưng không dùng số liệu
        - Dùng số liệu so 0,25 m và 1,00 m, nêu chu kỳ gấp khoảng 2
        - Như mức 2, nêu giả thiết góc nhỏ, bỏ qua ma sát và vì sao số đo thật lệch mô hình
  questions:
    - q: Trong mô hình góc nhỏ, không ma sát (g = 9,81 m/s²), con lắc dài 1 m có chu kỳ khoảng
      options:
        - "2,01 s"
        - "1,00 s"
        - "4,02 s"
      answer: 0
      explain: T = 2π√(L/g) = 2π√(1/9,81) ≈ 2,01 s. 1,00 s là chu kỳ của dây 0,25 m.
    - q: Tăng chiều dài dây lên 4 lần (giữ các yếu tố khác) thì chu kỳ
      options:
        - Gấp đôi
        - Gấp 4 lần
        - Không đổi
      answer: 0
      explain: Chu kỳ tỉ lệ với căn bậc hai của chiều dài; √4 = 2. Ví dụ 0,25 m → 1,00 s, 1 m → 2,01 s.
    - q: Muốn biết khối lượng vật có ảnh hưởng chu kỳ không, nhóm em phải làm gì?
      options:
        - Thay vật nặng hơn, giữ nguyên chiều dài và góc thả
        - Thay vật nặng hơn và dây dài hơn cùng lúc
        - Thả mạnh tay hơn với vật nặng hơn
      answer: 0
      explain: Mỗi lần chỉ thay một biến. Đổi cả khối lượng và chiều dài thì không biết thay đổi do yếu tố nào.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn KHTN – Vật lý THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 7C của **Trường Minh Họa** (trường giả lập) có 40 học sinh, chia 10 nhóm. GV B hỏi: "Hai chiếc xích đu ở sân trường, một dây dài, một dây ngắn. Chiếc nào đung đưa một lượt lâu hơn? Nếu một bạn nặng ngồi lên thì sao?". Câu trả lời ban đầu (dữ liệu giả lập):

| Dự đoán | Số học sinh |
|---|---:|
| "Người nặng hơn thì đưa nhanh hơn" | 17 |
| "Dây dài thì đưa lâu hơn" | 11 |
| "Đẩy mạnh thì một lượt nhanh hơn" | 8 |
| Không biết | 4 |

Khi cho làm thí nghiệm tự do, 6/10 nhóm vừa đổi dây vừa đổi vật nặng, rồi kết luận "vật nặng làm chậm". Hai nhóm đếm mỗi lần vật đi sang một bên là một dao động, nên chu kỳ chỉ bằng một nửa. Nếu GV chỉ đọc công thức, học sinh vẫn giữ quan niệm sai. Nếu GV chỉ chiếu mô phỏng, học sinh tưởng thế giới thật khớp hoàn toàn với màn hình.

## 2. Hiểu bản chất

**Con lắc đơn** là vật nhỏ treo vào sợi dây, kéo lệch rồi thả cho đung đưa. Một **dao động** là vật đi từ vị trí thả sang phía bên kia rồi trở về đúng vị trí thả. **Chu kỳ T** là thời gian một dao động (đơn vị giây, s). **Tần số f** là số dao động trong 1 giây, f = 1 : T (đơn vị Hz).

Ẩn dụ: xích đu dây dài như người bước chân dài mà chậm; xích đu dây ngắn như người bước ngắn mà nhanh. Người ngồi nặng hay nhẹ thì nhịp đưa gần như không đổi.

Mô hình lab dùng (dành cho GV kiểm số; học sinh lớp 7 không cần học thuộc): T = 2π√(L/g), với g = 9,81 m/s². **Giả thiết**: góc lệch nhỏ (khoảng 10° trở xuống), bỏ qua ma sát và sức cản không khí, dây không giãn, khối lượng dây không đáng kể. Theo mô hình: L = 1 m → T ≈ 2,01 s; L = 0,25 m → T ≈ 1,00 s; L = 0,50 m → T ≈ 1,42 s. Dây dài gấp 4 thì T gấp √4 = 2.

Ví dụ đúng: giữ vật và góc thả, đổi dây từ 0,25 m lên 1,00 m, đo T từ khoảng 1,0 s lên khoảng 2,0 s. Phản ví dụ: đổi đồng thời dây và vật nặng, rồi nói "vật nặng làm chậm". Hoặc kéo lệch 60° rồi so với mô hình góc nhỏ: số đo dài hơn mô hình, không phải "mô hình sai".

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Một dao động | Đi và về đúng vị trí thả | Một lần đi sang một bên |
| Chu kỳ T (s) | Thời gian 1 dao động | Thời gian cả lần đo |
| Tần số f (Hz) | Số dao động trong 1 s | Chu kỳ |
| Biến thay đổi / biến đo / biến cố định | Chiều dài / thời gian / vật, góc thả | Đổi mọi thứ cùng lúc |
| Mô hình | Cách mô tả gần đúng, có giả thiết | Thế giới thật trong mọi điều kiện |

**Yêu cầu cần đạt** bài hướng tới: mô tả dao động, chu kỳ, tần số; tiến hành thí nghiệm thay đổi một yếu tố, thu và xử lý số liệu. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Khoa học tự nhiên lớp 7 (chủ đề âm thanh – dao động, tần số và kỹ năng tìm hiểu tự nhiên) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã yêu cầu cần đạt. Công thức chu kỳ con lắc chỉ dùng làm mô hình của lab, không phải nội dung học sinh lớp 7 phải nhớ.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Hai xích đu dây dài, dây ngắn ở sân trường |
| Challenge – Thử thách | "Dây dài thay đổi thời gian một lượt đưa thế nào? Vật nặng có ảnh hưởng không?" |
| Concept – Khái niệm | Chỉ thay chiều dài, giữ vật và góc thả; đo 10 dao động; kiểm trên Lab L13 |
| Conclusion – Kết luận | Dự đoán – quan sát – giải thích: dây gấp 4, chu kỳ gấp khoảng 2, trong giới hạn mô hình |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy cách làm thí nghiệm công bằng (mỗi lần chỉ đổi một thứ) và cách so số đo thật với mô hình. Dấu hiệu GV làm đúng: học sinh tự cầm dây đo, ghi biến cố định lên phiếu; đo 10 dao động rồi chia 10; GV hỏi "vì sao số đo của nhóm lệch 0,03 s so với lab?". Dấu hiệu chưa đúng: chỉ chiếu mô phỏng, không có đo thật; GV đọc công thức để học sinh chép; nhóm vừa đổi dây vừa đổi vật.

Ba câu hỏi trao đổi với GV:

1. "Nhóm nào lúc đầu đổi nhiều yếu tố cùng lúc, sau đó sửa thế nào?"
2. "Số đo của lớp lệch mô hình bao nhiêu, học sinh giải thích ra sao?"
3. "Thầy cô giữ an toàn khi học sinh thả vật nặng thế nào?"

## 3. Quan sát trực quan

Quan sát: bên trái là hai con lắc vẽ đúng tỉ lệ chiều dài (1 m và 0,25 m), nét đứt là vị trí lệch 10° hai bên. Bên phải là đồ thị chu kỳ theo chiều dài của mô hình. Dây dài gấp 4, chu kỳ gấp mấy?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k21cb-fig1-t k21cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k21cb-fig1-t">Hai con lắc dài 1 m và 0,25 m và đồ thị chu kỳ theo chiều dài</title>
  <desc id="k21cb-fig1-d">Bên trái: con lắc dây 1 m và con lắc dây 0,25 m vẽ cùng tỉ lệ, mỗi con lắc có vị trí cân bằng nét liền và hai vị trí lệch 10 độ nét đứt. Bên phải: đồ thị T theo L với g = 9,81 m/s², góc nhỏ, không ma sát. Đường cong đi lên chậm dần qua các điểm L 0,25 m T 1,00 s; L 0,5 m T 1,42 s; L 1 m T 2,01 s; L 1,5 m T 2,46 s; L 2 m T 2,84 s. Hai điểm 0,25 m và 1 m được đánh dấu: chiều dài gấp 4, chu kỳ gấp 2.</desc>
  <style>.k21t{font:13px system-ui,sans-serif;fill:#10233f}.k21b{font:700 13px system-ui,sans-serif;fill:#10233f}.k21d{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4}</style>
  <path d="M70 40H170M250 40H350" stroke="#10233f" stroke-width="4"/>
  <path d="M120 40V240" stroke="#10233f" stroke-width="2"/><path d="M120 40L154.7 237M120 40L85.3 237" class="k21d"/>
  <circle cx="120" cy="240" r="9" fill="#10233f"/><circle cx="154.7" cy="237" r="7" fill="none" stroke="#10233f" stroke-width="1.5"/><circle cx="85.3" cy="237" r="7" fill="none" stroke="#10233f" stroke-width="1.5"/>
  <path d="M300 40V90" stroke="#10233f" stroke-width="2"/><path d="M300 40L308.7 89.2M300 40L291.3 89.2" class="k21d"/>
  <circle cx="300" cy="90" r="9" fill="#10233f"/>
  <text x="128" y="150" class="k21b">L = 1 m</text><text x="128" y="168" class="k21t">T ≈ 2,01 s</text>
  <text x="312" y="70" class="k21b">L = 0,25 m</text><text x="312" y="88" class="k21t">T ≈ 1,00 s</text>
  <text x="60" y="275" class="k21t">Cùng tỉ lệ: 200 px = 1 m. Nét đứt: lệch 10°.</text>
  <path d="M420 250H708M420 250V60" stroke="#10233f" stroke-width="2"/>
  <path d="M420 190H700M420 130H700M420 70H700" stroke="#c9d3df"/>
  <text x="412" y="254" class="k21t" text-anchor="end">0</text><text x="412" y="194" class="k21t" text-anchor="end">1</text><text x="412" y="134" class="k21t" text-anchor="end">2</text><text x="412" y="74" class="k21t" text-anchor="end">3</text>
  <text x="490" y="268" class="k21t" text-anchor="middle">0,5</text><text x="560" y="268" class="k21t" text-anchor="middle">1</text><text x="630" y="268" class="k21t" text-anchor="middle">1,5</text><text x="700" y="268" class="k21t" text-anchor="middle">2</text>
  <text x="560" y="290" class="k21b" text-anchor="middle">Chiều dài L (m)</text><text x="380" y="50" class="k21b">Chu kỳ T (s)</text>
  <polyline points="420,250 434,212.2 455,190 490,164.8 560,129.4 630,102.6 700,79.6" fill="none" stroke="#10233f" stroke-width="3"/>
  <circle cx="455" cy="190" r="5.5" fill="#a33"/><rect x="554.5" y="123.9" width="11" height="11" fill="#a33"/>
  <path d="M455 190V250M560 129.4V250" class="k21d"/>
  <text x="462" y="184" class="k21t">(0,25; 1,00)</text><text x="572" y="138" class="k21t">(1; 2,01)</text>
  <text x="590" y="205" class="k21b">L × 4 → T × 2</text>
</svg>
<figcaption>Hình 1. Con lắc vẽ đúng tỉ lệ và đồ thị T = 2π√(L/g), g = 9,81 m/s², góc nhỏ, không ma sát (minh họa nguyên bản).</figcaption>
</figure>

Đường cong đi lên nhưng thoải dần: dây càng dài, mỗi lần thêm 0,5 m thì chu kỳ tăng ít hơn. Hai điểm đánh dấu có hình khác nhau (tròn, vuông) để in đen trắng vẫn đọc được.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: dây, vật nặng, đồng hồ bấm giây | Treo con lắc, đo 10 dao động | Rẻ; đồng hồ trên điện thoại GV hoặc đồng hồ bấm giây | Sai số bấm giờ, cần chỗ treo chắc | **Bắt buộc có** – học sinh phải đo thật |
| AI chat (cho GV) | Prompt `p-k21-cb` gợi ý câu hỏi dự đoán, bảng số liệu, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể tính T sai, quên giả thiết góc nhỏ | Khi cần câu hỏi phân hóa |
| AI Agent | Tạo phiếu nhiều phiên bản chiều dài | Cần môi trường được phép | Phải kiểm từng số | Tổ cần nhiều phiếu |
| Nền tảng sẵn có: Lab L13 | Phần Con lắc: L từ 0,1 đến 3 m, g chỉnh được, hoạt ảnh, đồ thị T–L, bảng giá trị, nút làm lại | Trình duyệt, không gửi dữ liệu | Mô hình lý tưởng | Đối chiếu sau khi đo thật |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị đồ dùng (mỗi nhóm 4 em).** Sợi dây chỉ hoặc dây dù dài 1,2 m; vật nặng nhỏ (đai ốc hoặc bu lông khoảng 20–50 g, buộc chặt); thước mét; băng dính; đồng hồ bấm giây; thêm 2 đai ốc cùng loại để thử khối lượng. Điểm treo: cạnh bàn GV có kẹp chắc hoặc giá thí nghiệm. Đánh dấu sẵn trên dây các mốc 0,25 m, 0,50 m, 1,00 m tính từ điểm treo đến **tâm vật**. Lỗi thường gặp: đo đến móc buộc thay vì tâm vật. Cách sửa: đo đến giữa đai ốc.

**Bước 2. An toàn.** Vùng vung trống; học sinh đứng ngoài tầm vật; không vung vật thành vòng tròn; buộc lại nút nếu lỏng. Kéo lệch nhỏ: với dây 1 m, kéo vật sang khoảng 17 cm; dây 0,5 m khoảng 9 cm; dây 0,25 m khoảng 4 cm (cùng khoảng 10°).

**Bước 3. Mở Lab L13, phần Con lắc.** Bấm **Làm lại phần con lắc**: lab về L = 1 m, g = 9,81 m/s², T ≈ 2,01 s. Gõ L = 0,25: T ≈ 1,00 s. Bấm **Chạy hoạt ảnh** để xem. Đọc dòng giả thiết dưới phần hướng dẫn và nói to với lớp. Lỗi thường gặp: nhập 4 m – lab báo L chỉ từ 0,1 đến 3 m. Thiết bị bật giảm chuyển động thì hoạt ảnh tự dừng; dùng đồ thị và bảng.

**Bước 4. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Kể chuyện hai xích đu; thả thử một con lắc trước lớp, đếm to "một dao động" khi vật về đúng chỗ thả | Quan sát, nhắc lại thế nào là một dao động |
| 5–9 | Challenge | Hỏi "dây dài gấp 4 thì một dao động lâu gấp mấy?" | Ghi dự đoán; ghi biến thay đổi, biến cố định |
| 9–27 | Concept | Đi quanh nhóm, kiểm góc thả nhỏ và cách đếm | Đo thời gian 10 dao động với 0,25 m, 0,50 m, 1,00 m; tính T |
| 27–32 | Concept | Hỏi "vật nặng có ảnh hưởng không?" | Dây 0,50 m, thay 1 đai ốc bằng 3 đai ốc, đo lại |
| 32–39 | Concept | Chiếu Lab L13 với 0,25; 0,5; 1 m | So T đo được với T mô hình, ghi độ lệch |
| 39–45 | Conclusion | Chốt: dây gấp 4, T gấp khoảng 2; khối lượng gần như không ảnh hưởng; số đo lệch vì bấm giờ, góc, ma sát | Phiếu ra cửa |

**Bước 5. Prompt `p-k21-cb` (tùy chọn).** Điền lớp, đồ dùng, các chiều dài. Tự tính lại mọi T AI đưa ra bằng lab; gạch câu nào bỏ giả thiết góc nhỏ hoặc nói khối lượng làm thay đổi chu kỳ.

**Bước 6. Storyboard video (khoảng 60 giây)** để chiếu khi lớp không đủ chỗ treo. Quay tay GV, không quay mặt học sinh.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Hai xích đu (vẽ tay) | "Dây dài hay dây ngắn đưa chậm hơn?" |
| 2 | Tay kéo đai ốc lệch nhẹ, thả | "Đi và về đúng chỗ thả: một dao động." |
| 3 | Đồng hồ, chữ "10 dao động : 10" | "Đo 10 dao động rồi chia 10 để bớt sai số." |
| 4 | Bảng số liệu 3 chiều dài | "0,25 m: khoảng 1 s. 1 m: khoảng 2 s." |
| 5 | Lab L13, đồ thị T–L | "Mô hình: góc nhỏ, không ma sát. Dây gấp 4, chu kỳ gấp 2." |

## 6. Thực hành có hướng dẫn

GV tự làm trước:

1. Treo con lắc 1,00 m, đo 10 dao động hai lần, tính T trung bình.
2. Trên Lab L13 phần Con lắc, ghi T với L = 0,25; 0,5; 1; 2 m.
3. Điền prompt `p-k21-cb`: *lop* = 7, *do_dung* = dây, đai ốc, đồng hồ bấm giây, *cac_chieu_dai* = 0,25 m; 0,50 m; 1,00 m. So số liệu AI với bảng mục 7.

**Phiếu học tập – Con lắc đơn** (in A4; bản giấy dùng được khi không có màn hình)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Bài 1. Biến em thay đổi: ………… Biến em đo: ………… Biến giữ cố định: …………

Bài 2. Dự đoán: dây dài gấp 4 thì chu kỳ gấp …… lần.

Bài 3. Bảng đo:

| L (m) | Thời gian 10 dao động (s) | T = thời gian : 10 (s) | T mô hình (Lab L13) |
|---|---|---|---|
| 0,25 | | | |
| 0,50 | | | |
| 1,00 | | | |

Bài 4. Dây 0,50 m: 1 đai ốc T = …… s; 3 đai ốc T = …… s. Khối lượng có ảnh hưởng đáng kể không?

Bài 5. Tính tần số f của con lắc dài 0,25 m (lấy T ≈ 1,00 s).

Bài 6. Vì sao số đo của nhóm khác T mô hình một chút? Nêu 2 lý do.

Phiếu ra cửa: "Dây dài gấp 4 thì chu kỳ …… vì số liệu của nhóm em cho thấy ……"

## 7. Kiểm tra sản phẩm

Đáp án và số liệu tham khảo (số đo là dữ liệu giả lập của một nhóm; số của lớp sẽ khác một chút):

| L (m) | 10 dao động (s) | T đo (s) | T mô hình (s) |
|---|---:|---:|---:|
| 0,25 | 10,3 | 1,03 | 1,00 |
| 0,50 | 14,0 | 1,40 | 1,42 |
| 1,00 | 20,4 | 2,04 | 2,01 |

- Bài 1: thay chiều dài; đo thời gian; cố định vật nặng, góc thả nhỏ, cách thả.
- Bài 2: gấp 2 (dự đoán đúng sai đều được, miễn ghi trước khi đo).
- Bài 4: ví dụ 1,40 s và 1,42 s – chênh rất nhỏ, khối lượng không ảnh hưởng đáng kể (trong mô hình, T không phụ thuộc khối lượng).
- Bài 5: f = 1 : 1,00 ≈ 1 Hz (một dao động mỗi giây).
- Bài 6: phản xạ bấm giờ; đo L không đến tâm vật; góc thả chưa đủ nhỏ; ma sát, sức cản không khí.

Lỗi thường gặp và cách hỗ trợ:

- Đếm mỗi lần sang một bên là một dao động (T chỉ khoảng 0,5 s với dây 0,25 m): GV đếm mẫu chậm, chỉ đúng chỗ thả.
- Đếm "1" ngay lúc thả: thống nhất đếm "0" khi thả.
- Quên chia 10: hỏi "một dao động mất bao lâu?".
- Thả góc lớn rồi kết luận mô hình sai: cho đo lại với góc nhỏ, so hai kết quả.
- Đổi cả dây và vật: chỉ vào ô "biến giữ cố định" trên phiếu.

Checklist GV:

- [ ] Chiều dài đo từ điểm treo đến tâm vật.
- [ ] Mọi T trong phiếu, slide khớp Lab L13 (1 m → 2,01 s; 0,25 m → 1,00 s).
- [ ] Giả thiết góc nhỏ, không ma sát được nói và ghi trên phiếu.
- [ ] Học sinh đo thật trước khi xem mô phỏng.
- [ ] Vùng vung an toàn, vật buộc chắc.

Ca kiểm thử Lab L13 (phần Con lắc):

| Đầu vào | Kết quả đúng |
|---|---|
| Làm lại | L = 1 m, g = 9,81 m/s², T ≈ 2,01 s |
| L = 0,25 m | T ≈ 1,00 s |
| L = 0,5 m | T ≈ 1,42 s |
| L = 4 m | Báo lỗi, chỉ nhận 0,1–3 m |
| Câu hỏi kiểm tra: tăng L 4 lần | Đáp án "T gấp đôi" |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: thiết kế con lắc có chu kỳ đúng 1 s để làm "máy đếm nhịp" cho tiết Âm nhạc (L ≈ 0,25 m). Nhóm khá dùng Lab L13 đổi g thành 1,62 m/s² (gia tốc trọng trường gần đúng trên Mặt Trăng) và giải thích vì sao T dài hơn; nhắc đây chỉ là mô hình.

Không có điện, không máy chiếu: bỏ Lab, dùng bảng T mô hình in sẵn ở mục 7 để so. Không đủ đồng hồ: một học sinh vỗ tay theo đồng hồ treo tường của lớp, cả nhóm đếm dao động trong 20 s. Lớp ghép trình độ: nhóm cần hỗ trợ đo hai chiều dài 0,25 m và 1,00 m; nhóm khá thêm thí nghiệm góc thả.

Nhận xét theo hướng giúp tiến bộ: "Nhóm `HS_DEMO_13`–`HS_DEMO_16` đã giữ cố định vật và góc thả. Lần sau các em đo mỗi chiều dài hai lần để thấy sai số." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ KHTN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng dự đoán giả lập mục 1 | "Quan niệm 'nặng thì nhanh' đến từ đâu?" |
| 4–14 | Mỗi cặp GV treo con lắc, đo 10 dao động với 0,25 m và 1,00 m | "Thế nào là một dao động?" |
| 14–21 | Mở Lab L13 phần Con lắc, chạy ca kiểm thử mục 7, so số đo của tổ | "Vì sao số đo lệch mô hình?" |
| 21–26 | TTCM làm mẫu câu hỏi phân biệt biến; tổ đóng vai học sinh đổi hai yếu tố | "GV gợi ý thế nào mà không nói đáp án?" |
| 26–30 | Thống nhất phiếu dự giờ: quan sát kiểm soát biến và giải thích có giả thiết | "Dự giờ không đếm điều gì?" |

Bản 15 phút: phút 4–14 và 26–30. Bản 45 phút: thêm 15 phút dùng prompt `p-k21-cb`, tự tính lại T trong đầu ra AI bằng lab. Hoạt động đồng đẳng: dự giờ chéo, người dự ghi một câu học sinh nêu giả thiết mô hình. Hỗ trợ 1:1: GV chưa quen lab dùng bảng in; TTCM cùng GV thử treo con lắc trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Kiểm soát biến", không đo bằng thời gian học sinh xem mô phỏng.

Minh chứng nộp: **P5** – prompt `p-k21-cb` đã điền và bảng số đã kiểm với lab; **P7** – phiếu dự giờ và ảnh bảng số liệu của nhóm (không có mặt học sinh).

Hành động tiếp theo: dùng cùng cách "thay một biến" cho bài tần số âm (dây cao su căng, thước rung); tổ ghi số nhóm ghi đúng biến cố định ở đầu và cuối chủ đề.
