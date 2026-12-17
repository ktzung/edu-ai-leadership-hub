---
id: kit-k37-co-ban
kind: kit
code: K37
title: Từ dao động đến sóng – đo chu kỳ, biên độ và kiểm v = λf trên dây lò xo
summary: "HS lớp 11 thuộc v = λf nhưng tin rằng rung tay nhanh hơn thì sóng chạy nhanh hơn. Kit 45 phút cho HS đo chu kỳ, biên độ của con lắc (đối chiếu Lab L13 phần Con lắc), rồi tạo sóng dừng trên dây lò xo, đo khoảng cách nút để thấy f tăng thì λ giảm, tích λf gần như không đổi."
levels: [THPT]
grades: ["11"]
subject: Vật lý
topic: Dao động điều hòa (biên độ, chu kỳ, tần số) và sóng cơ (bước sóng, tốc độ truyền sóng v = λf)
pedagogicalProblem: "HS học thuộc công thức nhưng nhầm biên độ với quãng đường đi, nhầm chu kỳ với thời gian đi nửa vòng; cho rằng tốc độ sóng do nguồn rung quyết định nên tăng f thì v tăng."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - "HS đo thời gian 10 dao động của con lắc dài 0,25 m, tính được T và f, chỉ đúng biên độ A trên đồ thị x – t"
  - "HS đo khoảng cách hai nút liền kề trên dây lò xo ở ít nhất 2 tần số, tính λ và v = λf"
  - "HS giải thích bằng số liệu vì sao tăng tần số thì bước sóng giảm còn tốc độ sóng gần như giữ nguyên khi độ căng dây không đổi"
prerequisites:
  - HS đã học khái niệm dao động, biết dùng đồng hồ bấm giây và thước dây
  - GV chuẩn bị con lắc, dây lò xo nhựa dài (đồ chơi lò xo cầu vồng nối dài) hoặc dây thun to; mở được Lab L13 hoặc in bảng số
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k37-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [dao động, sóng cơ, bước sóng, tần số, chu kỳ, biên độ, v = λf, sóng dừng, nút sóng, dây lò xo, vật lý 11, con lắc, L13]
assessment:
  rubric:
    - criterion: Đo và tính đại lượng dao động
      levels:
        - "Đếm sai dao động, không ghi đơn vị"
        - "Tính được T nhưng nhầm biên độ với khoảng cách hai biên"
        - "Đo 10 dao động, tính đúng T, f và chỉ đúng A"
        - "Như mức 2, thử hai biên độ và kết luận T gần như không đổi khi góc nhỏ"
    - criterion: Xác định bước sóng và tốc độ sóng
      levels:
        - "Không xác định được nút hoặc lấy khoảng cách hai nút làm λ"
        - "Tính λ đúng ở một tần số"
        - "Tính λ và v ở 2–3 tần số, nhận xét λf gần như không đổi"
        - "Như mức 2, nêu tốc độ sóng do môi trường (độ căng) quyết định và nguồn sai số"
  questions:
    - q: "Sóng trên dây có tần số 1,5 Hz, bước sóng 2,0 m. Tốc độ truyền sóng là"
      options:
        - "3,0 m/s"
        - "0,75 m/s"
        - "1,33 m/s"
      answer: 0
      explain: "v = λf = 2,0 × 1,5 = 3,0 m/s. 0,75 là f : λ, 1,33 là λ : f – đều sai công thức."
    - q: Giữ nguyên độ căng dây lò xo, tăng tần số rung từ 1 Hz lên 2 Hz thì bước sóng
      options:
        - Giảm còn một nửa
        - Tăng gấp đôi
        - Không đổi
      answer: 0
      explain: "Tốc độ sóng do dây quyết định nên gần như không đổi; λ = v : f, f gấp đôi thì λ còn một nửa (3,0 m → 1,5 m)."
    - q: "Con lắc dài 0,25 m dao động góc nhỏ với biên độ 4 cm. Giảm biên độ còn 2 cm thì chu kỳ"
      options:
        - "Gần như không đổi, khoảng 1,00 s"
        - "Giảm còn khoảng 0,50 s"
        - "Tăng lên khoảng 2,00 s"
      answer: 0
      explain: "Với góc nhỏ, chu kỳ con lắc đơn không phụ thuộc biên độ: T = 2π√(L/g) ≈ 1,00 s với L = 0,25 m."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Vật lý THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 11A2 của **Trường Minh Họa** (trường giả lập) có 40 HS, vừa học xong bài sóng cơ. GV D cho làm phiếu khởi động: "Bạn An rung đầu dây lò xo nhanh gấp đôi. Sóng chạy tới đầu kia nhanh hơn, chậm hơn hay như cũ?". Kết quả (dữ liệu giả lập):

| Câu trả lời | Số HS |
|---|---:|
| "Nhanh gấp đôi, vì v = λf mà f gấp đôi" | 19 |
| "Như cũ, nhưng sóng ngắn lại" | 9 |
| "Chậm hơn" | 5 |
| Không trả lời | 7 |

Trên cùng phiếu, 14 em ghi biên độ con lắc là khoảng cách hai vị trí biên (gấp đôi giá trị đúng); 11 em lấy thời gian đi từ biên này sang biên kia làm chu kỳ. Hệ quả: HS thay số đúng công thức nhưng sai đại lượng, và sang sóng âm vẫn tin nguồn rung quyết định tốc độ sóng.

## 2. Hiểu bản chất

**Dao động** là chuyển động qua lại quanh một vị trí cân bằng. **Biên độ A** là độ lệch lớn nhất so với vị trí cân bằng (một phía, không phải hai phía). **Chu kỳ T** là thời gian thực hiện một dao động toàn phần: đi và về đúng vị trí, đúng chiều ban đầu. **Tần số f = 1 : T** là số dao động trong 1 giây, đơn vị Hz.

**Sóng cơ** là dao động lan truyền trong môi trường. Mỗi phần tử dây chỉ dao động tại chỗ; cái truyền đi là trạng thái dao động và năng lượng. **Bước sóng λ** là quãng đường sóng truyền được trong một chu kỳ. Vì vậy v = λ : T = λf.

Ẩn dụ: "sóng người" trên khán đài. Mỗi người chỉ đứng lên ngồi xuống tại chỗ; tốc độ "sóng" do phản xạ của hàng người quyết định. Người khởi xướng vẫy nhanh hơn thì các đợt sóng sát nhau hơn (λ ngắn), hàng người không phản ứng nhanh hơn.

**Ví dụ đúng**: dây lò xo căng như cũ, rung từ 1,0 Hz lên 2,0 Hz, khoảng cách hai nút từ 1,50 m giảm còn khoảng 0,75 m; λf vẫn khoảng 3 m/s. **Phản ví dụ**: kéo dây căng hơn đồng thời rung nhanh hơn rồi kết luận "rung nhanh làm sóng nhanh". Hai yếu tố cùng thay nên không kết luận được.

Để đo λ dễ, bài dùng **sóng dừng**: sóng tới và sóng phản xạ ở đầu cố định chồng lên nhau tạo các điểm đứng yên (**nút**). Khoảng cách hai nút liền kề bằng λ/2. Giả thiết mô hình: dây đồng chất, độ căng không đổi trong một lần đo; đầu tay rung coi gần đúng là nút vì biên độ tay nhỏ; bỏ qua ma sát với sàn. Tốc độ 3,0 m/s trong bài là số giả lập; dây của lớp có thể khác.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Biên độ A | Độ lệch lớn nhất, một phía | Khoảng cách hai biên (2A) |
| Chu kỳ T | Thời gian một dao động toàn phần | Thời gian đi từ biên này sang biên kia (T/2) |
| Bước sóng λ | Quãng sóng truyền trong 1 chu kỳ | Khoảng cách hai nút liền kề (λ/2) |
| Tốc độ sóng v | Tốc độ lan truyền trạng thái dao động | Tốc độ của từng phần tử dây |
| Tần số f | Do nguồn quyết định | Tốc độ sóng (do môi trường quyết định) |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): mô tả dao động bằng biên độ, chu kỳ, tần số; dùng đồ thị li độ – thời gian; thực hiện thí nghiệm xác định tốc độ truyền sóng; vận dụng v = λf. GV đối chiếu nguyên văn yêu cầu cần đạt môn Vật lý lớp 11 (chủ đề Dao động, Sóng) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT). Bài không gán mã yêu cầu cần đạt.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Con lắc làm "máy đếm nhịp" và dây lò xo trải trên sàn lớp |
| Challenge – Thử thách | "Rung nhanh gấp đôi thì sóng chạy nhanh gấp đôi?" |
| Concept – Khái niệm | Đo A, T, f của con lắc; tạo 2–3 dạng sóng dừng, đo λ/2, tính v = λf |
| Conclusion – Kết luận | f do nguồn, v do môi trường; f tăng thì λ giảm, λf gần như không đổi |

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS phân biệt cái nguồn quyết định (tần số) với cái môi trường quyết định (tốc độ sóng) bằng số đo thật. Dấu hiệu GV làm đúng: HS tự rung dây, đếm 10 dao động, ghi bảng 3 tần số; GV hỏi "vì sao λf của ba lần đo gần bằng nhau?". Dấu hiệu chưa đúng: chỉ chiếu hoạt hình; GV viết v = λf rồi cho thay số; HS lấy khoảng cách hai nút làm λ mà không ai hỏi lại.

Ba câu hỏi trao đổi với GV:

1. "Trước và sau tiết, bao nhiêu em còn nghĩ rung nhanh thì sóng nhanh?"
2. "Tích λf của các nhóm chênh nhau bao nhiêu, thầy cô giải thích chênh lệch đó thế nào với HS?"
3. "Thầy cô bố trí chỗ trải dây lò xo và giữ an toàn lối đi ra sao?"

## 3. Quan sát trực quan

Quan sát hình 1: đỉnh đồ thị cách trục bao nhiêu (đó là A)? Hai đỉnh liên tiếp cách nhau bao lâu (đó là T)? Không đọc A là khoảng từ đỉnh trên xuống đỉnh dưới.

<figure class="visual">
<svg viewBox="0 0 720 250" role="img" aria-labelledby="k37cb-fig1-t k37cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k37cb-fig1-t">Đồ thị li độ theo thời gian của con lắc dài 0,25 m</title>
  <desc id="k37cb-fig1-d">Đồ thị hình sin x = 4cos(2πt) với biên độ A = 4 cm, chu kỳ T = 1,00 s, vẽ từ t = 0 đến t = 2 s. Mũi tên ngang nối hai đỉnh liên tiếp tại t = 0 và t = 1 s ghi chu kỳ T = 1,00 s. Mũi tên dọc từ trục thời gian lên đỉnh ghi biên độ A = 4 cm. Tần số f = 1 : T = 1,00 Hz.</desc>
  <style>.k37at{font:13px system-ui,sans-serif;fill:#10233f}.k37ab{font:700 13px system-ui,sans-serif;fill:#10233f}.k37ad{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <path d="M70 230V20M70 120H600" stroke="#10233f" stroke-width="2"/>
  <path d="M70 60H600M70 180H600" stroke="#c9d3df"/>
  <text x="195" y="138" class="k37at" text-anchor="middle">0,5</text>
  <text x="320" y="138" class="k37at" text-anchor="middle">1</text>
  <text x="445" y="138" class="k37at" text-anchor="middle">1,5</text>
  <text x="570" y="138" class="k37at" text-anchor="middle">2</text>
  <text x="62" y="64" class="k37at" text-anchor="end">4</text><text x="62" y="124" class="k37at" text-anchor="end">0</text><text x="62" y="184" class="k37at" text-anchor="end">−4</text>
  <text x="610" y="124" class="k37ab">t (s)</text><text x="20" y="14" class="k37ab">x (cm)</text>
  <polyline points="70,60 82.5,62.9 95,71.5 107.5,84.7 120,101.5 132.5,120 145,138.5 157.5,155.3 170,168.5 182.5,177.1 195,180 207.5,177.1 220,168.5 232.5,155.3 245,138.5 257.5,120 270,101.5 282.5,84.7 295,71.5 307.5,62.9 320,60 332.5,62.9 345,71.5 357.5,84.7 370,101.5 382.5,120 395,138.5 407.5,155.3 420,168.5 432.5,177.1 445,180 457.5,177.1 470,168.5 482.5,155.3 495,138.5 507.5,120 520,101.5 532.5,84.7 545,71.5 557.5,62.9 570,60" fill="none" stroke="#10233f" stroke-width="3"/>
  <path d="M70 40H320" stroke="#a33" stroke-width="2"/><path d="M70 34V46M320 34V46" stroke="#a33" stroke-width="2"/>
  <text x="195.0" y="34" class="k37ab" text-anchor="middle">T = 1,00 s</text>
  <path d="M505.0 120V60" stroke="#a33" stroke-width="2"/><path d="M497.0 60H513.0" stroke="#a33" stroke-width="2"/>
  <path d="M570 60H513.0" class="k37ad"/>
  <text x="497.0" y="95" class="k37ab" text-anchor="end">A = 4 cm</text>
  <text x="620" y="60" class="k37at">f = 1 : T</text><text x="620" y="78" class="k37at">= 1,00 Hz</text>
  <text x="70" y="245" class="k37at">Mô hình góc nhỏ, không ma sát: L = 0,25 m, g = 9,81 m/s² (Lab L13).</text>
</svg>
<figcaption>Hình 1. Li độ x theo thời gian t của con lắc dài 0,25 m, A = 4 cm, T = 1,00 s (minh họa nguyên bản, mô hình góc nhỏ).</figcaption>
</figure>

Quan sát hình 2: ba dạng sóng dừng trên cùng một dây dài 3,0 m. Khi số bó tăng, khoảng cách hai nút thay đổi thế nào? Tính λf ở mỗi hàng, em thấy gì?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k37cb-fig2-t k37cb-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k37cb-fig2-t">Ba dạng sóng dừng trên dây lò xo dài 3,0 m</title>
  <desc id="k37cb-fig2-d">Ba hàng, mỗi hàng là dây lò xo dài 3,0 m vẽ cùng tỉ lệ 160 px bằng 1 m, hai đầu là nút. Hàng 1: 2 bó sóng, các nút ở 0; 1,5; 3 m, bước sóng 3,00 m, tần số 1,00 Hz. Hàng 2: 3 bó, nút ở 0; 1; 2; 3 m, bước sóng 2,00 m, tần số 1,50 Hz. Hàng 3: 4 bó, nút cách nhau 0,75 m, bước sóng 1,50 m, tần số 2,00 Hz. Trong cả ba hàng tích bước sóng nhân tần số bằng 3,0 m/s. Hàng 2 có ngoặc chỉ khoảng cách hai nút liền kề bằng nửa bước sóng.</desc>
  <style>.k37bt{font:13px system-ui,sans-serif;fill:#10233f}.k37bb{font:700 13px system-ui,sans-serif;fill:#10233f}.k37bd{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <polyline points="40,55 60,49.8 80,45 100,40.9 120,37.7 140,35.7 160,35 180,35.7 200,37.7 220,40.9 240,45 260,49.8 280,55 300,60.2 320,65 340,69.1 360,72.3 380,74.3 400,75 420,74.3 440,72.3 460,69.1 480,65 500,60.2 520,55" fill="none" stroke="#10233f" stroke-width="2.5"/>
  <polyline points="40,55 60,60.2 80,65 100,69.1 120,72.3 140,74.3 160,75 180,74.3 200,72.3 220,69.1 240,65 260,60.2 280,55 300,49.8 320,45 340,40.9 360,37.7 380,35.7 400,35 420,35.7 440,37.7 460,40.9 480,45 500,49.8 520,55" class="k37bd"/>
  <path d="M40 55H520" stroke="#c9d3df"/>
  <circle cx="40" cy="55" r="4" fill="#a33"/>  <circle cx="280" cy="55" r="4" fill="#a33"/>  <circle cx="520" cy="55" r="4" fill="#a33"/>
  <text x="550" y="49" class="k37bb">n = 2: λ = 3,00 m</text>
  <text x="550" y="67" class="k37bt">f = 1,00 Hz; λf = 3,0 m/s</text>
  <polyline points="40,135 60,127.3 80,120.9 100,116.5 120,115 140,116.5 160,120.9 180,127.3 200,135 220,142.7 240,149.1 260,153.5 280,155 300,153.5 320,149.1 340,142.7 360,135 380,127.3 400,120.9 420,116.5 440,115 460,116.5 480,120.9 500,127.3 520,135" fill="none" stroke="#10233f" stroke-width="2.5"/>
  <polyline points="40,135 60,142.7 80,149.1 100,153.5 120,155 140,153.5 160,149.1 180,142.7 200,135 220,127.3 240,120.9 260,116.5 280,115 300,116.5 320,120.9 340,127.3 360,135 380,142.7 400,149.1 420,153.5 440,155 460,153.5 480,149.1 500,142.7 520,135" class="k37bd"/>
  <path d="M40 135H520" stroke="#c9d3df"/>
  <circle cx="40" cy="135" r="4" fill="#a33"/>  <circle cx="200" cy="135" r="4" fill="#a33"/>  <circle cx="360" cy="135" r="4" fill="#a33"/>  <circle cx="520" cy="135" r="4" fill="#a33"/>
  <text x="550" y="129" class="k37bb">n = 3: λ = 2,00 m</text>
  <text x="550" y="147" class="k37bt">f = 1,50 Hz; λf = 3,0 m/s</text>
  <polyline points="40,215 60,205 80,197.7 100,195 120,197.7 140,205 160,215 180,225 200,232.3 220,235 240,232.3 260,225 280,215 300,205 320,197.7 340,195 360,197.7 380,205 400,215 420,225 440,232.3 460,235 480,232.3 500,225 520,215" fill="none" stroke="#10233f" stroke-width="2.5"/>
  <polyline points="40,215 60,225 80,232.3 100,235 120,232.3 140,225 160,215 180,205 200,197.7 220,195 240,197.7 260,205 280,215 300,225 320,232.3 340,235 360,232.3 380,225 400,215 420,205 440,197.7 460,195 480,197.7 500,205 520,215" class="k37bd"/>
  <path d="M40 215H520" stroke="#c9d3df"/>
  <circle cx="40" cy="215" r="4" fill="#a33"/>  <circle cx="160" cy="215" r="4" fill="#a33"/>  <circle cx="280" cy="215" r="4" fill="#a33"/>  <circle cx="400" cy="215" r="4" fill="#a33"/>  <circle cx="520" cy="215" r="4" fill="#a33"/>
  <text x="550" y="209" class="k37bb">n = 4: λ = 1,50 m</text>
  <text x="550" y="227" class="k37bt">f = 2,00 Hz; λf = 3,0 m/s</text>
  <path d="M40 165V173H200V165" fill="none" stroke="#a33" stroke-width="2"/><text x="120.0" y="188" class="k37bt" text-anchor="middle">λ/2 = 1,00 m</text>
  <path d="M40 262H520" stroke="#10233f" stroke-width="1.5"/>
  <path d="M40 257V267" stroke="#10233f"/><text x="40" y="282" class="k37bt" text-anchor="middle">0 m</text>  <path d="M200 257V267" stroke="#10233f"/><text x="200" y="282" class="k37bt" text-anchor="middle">1 m</text>  <path d="M360 257V267" stroke="#10233f"/><text x="360" y="282" class="k37bt" text-anchor="middle">2 m</text>  <path d="M520 257V267" stroke="#10233f"/><text x="520" y="282" class="k37bt" text-anchor="middle">3 m</text>
  <text x="550" y="282" class="k37bt">● nút; liền/đứt: hai vị trí biên</text>
</svg>
<figcaption>Hình 2. Sóng dừng 2, 3, 4 bó trên dây lò xo 3,0 m, vẽ đúng tỉ lệ; v = 3,0 m/s là số giả lập (minh họa nguyên bản).</figcaption>
</figure>

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: con lắc, dây lò xo, đồng hồ bấm giây, thước dây | Đo T, A; tạo sóng dừng, đo khoảng cách nút | Rẻ; cần khoảng sàn 4 m | Khó giữ tần số đều, sai số bấm giờ | **Bắt buộc có** – HS phải đo thật |
| AI chat (cho GV) | Prompt `p-k37-cb` soạn câu hỏi dự đoán, bảng số tham khảo, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể nhầm λ với λ/2, nói "f tăng thì v tăng" | Khi cần câu hỏi phân hóa |
| AI Agent | Tạo nhiều phiên bản phiếu với chiều dài dây khác | Cần môi trường được phép | Phải kiểm từng số | Tổ dạy nhiều lớp |
| Nền tảng sẵn có: Lab L13, phần Con lắc | Đổi L, xem T, hoạt ảnh biên độ 10°, đồ thị T–L | Trình duyệt, không gửi dữ liệu | Không có mô phỏng sóng; mô hình lý tưởng | Đối chiếu T sau khi đo con lắc thật |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (nhóm 4 HS, 10 nhóm).** Mỗi nhóm: con lắc dây 0,25 m (tính từ điểm treo đến tâm vật), vật nặng 20–50 g buộc chắc; đồng hồ bấm giây; thước kẻ có vạch cm đặt sau con lắc để đọc biên độ. Cả lớp dùng chung 2–3 dây lò xo nhựa (nối 2–3 lò xo cầu vồng bằng băng dính để dài khoảng 3 m khi kéo căng) hoặc dây thun to; băng dính giấy dán vạch trên sàn mỗi 0,25 m; một chân bàn chắc để buộc đầu cố định. Lỗi thường gặp: dây kéo căng khác nhau giữa các lần đo. Cách sửa: dán vạch "đầu tay" trên sàn, người rung luôn đứng đúng vạch.

**Bước 2. An toàn.** Trải dây dọc lối có thể chặn, không cắt ngang cửa ra vào. Không kéo lò xo quá dài làm biến dạng vĩnh viễn hoặc bật tuột về phía người. Không buông đột ngột đầu dây đang căng. Con lắc: HS đứng ngoài tầm vung, kéo lệch nhỏ (với dây 0,25 m kéo khoảng 4 cm, ứng với góc khoảng 9°).

**Bước 3. Mở Lab L13, phần Con lắc.** Bấm **Làm lại phần con lắc** rồi nhập L = 0,25: lab cho T ≈ 1,00 s. Bấm **Chạy hoạt ảnh**, chỉ cho HS vị trí cân bằng và hai biên (biên độ hoạt ảnh 10°). Đọc to dòng giả thiết dưới phần hướng dẫn. Lab không có mô phỏng sóng; phần sóng làm hoàn toàn bằng dây thật. Lỗi thường gặp: HS nhập 25 (hiểu là cm) – lab báo L chỉ nhận 0,1–3 m.

**Bước 4. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Thả con lắc 0,25 m; rung thử dây lò xo trước lớp | Quan sát; chỉ vị trí cân bằng, hai biên |
| 4–7 | Challenge | Nêu câu hỏi "rung nhanh gấp đôi…"; cho bỏ phiếu | Ghi dự đoán vào phiếu, chưa sửa |
| 7–16 | Concept | Đi quanh nhóm, kiểm cách đếm "0" lúc thả | Đo 10 dao động với A = 4 cm và A = 2 cm; tính T, f; đối chiếu Lab L13 |
| 16–33 | Concept | Lần lượt cho 3 nhóm ra dây; nhắc giữ vạch đầu tay | Rung tạo 2, 3, 4 bó; một em đếm 10 dao động tay, một em đọc vị trí nút trên vạch sàn; nhóm còn lại ghi số, sau đổi vai |
| 33–40 | Concept | Ghi số cả lớp lên bảng | Tính λ = 2 × khoảng cách nút, v = λf; so ba lần đo |
| 40–45 | Conclusion | Chốt: f do nguồn, v do môi trường; nêu nguồn sai số | Sửa dự đoán ban đầu bằng số liệu; phiếu ra cửa |

**Bước 5. Prompt `p-k37-cb` (tùy chọn, cho GV).** Điền lớp, chiều dài dây, tốc độ sóng ước lượng sau lần thử của GV. Tự tính lại mọi λ, f bằng máy tính cầm tay. Gạch câu nào lấy khoảng cách hai nút làm λ hoặc nói tăng tần số làm tăng tốc độ sóng.

**Bước 6. Storyboard video (khoảng 70 giây)** để chiếu khi lớp không có chỗ trải dây. Quay tay và dây, không quay mặt HS.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Con lắc dao động trước thước cm | "Biên độ: lệch xa nhất một phía, ở đây 4 cm." |
| 2 | Đồng hồ chạy, đếm 0–10 | "10 dao động hết 10 giây: T = 1 giây, f = 1 Hz." |
| 3 | Dây lò xo trên sàn, 2 bó | "Rung đều: hai bó, nút cách nhau 1,5 m, bước sóng 3 m." |
| 4 | Cùng dây, 4 bó | "Rung nhanh gấp đôi: nút cách 0,75 m, bước sóng 1,5 m." |
| 5 | Bảng λ, f, λf | "Tích λf vẫn khoảng 3 m/s. Tốc độ sóng do dây quyết định." |

## 6. Thực hành có hướng dẫn

GV tự làm trước tiết:

1. Đo con lắc 0,25 m hai lần với A = 4 cm, một lần với A = 2 cm; so với Lab L13.
2. Trải dây, tập rung để có 2 bó và 4 bó; ghi tốc độ sóng ước lượng của dây trong lớp mình.
3. Điền prompt `p-k37-cb`: *lop* = 11, *chieu_dai_day* = 3,0 m, *toc_do_uoc_luong* = 3,0 m/s, *do_dung* = lò xo nhựa nối dài, đồng hồ bấm giây. So đầu ra với bảng mục 7.

**Phiếu học tập – Dao động và sóng trên dây** (in A4; dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Dự đoán: rung nhanh gấp đôi thì tốc độ sóng …… và bước sóng …… .

Bài 2. Con lắc L = 0,25 m.

| Biên độ A (cm) | Thời gian 10 dao động (s) | T (s) | f (Hz) |
|---|---|---|---|
| 4 | | | |
| 2 | | | |

Bài 3. Trên hình đồ thị x – t (hình 1 in kèm), tô đậm đoạn biểu diễn A và đoạn biểu diễn T.

Bài 4. Sóng dừng trên dây dài …… m.

| Số bó | 10 dao động tay (s) | f (Hz) | Khoảng cách 2 nút (m) | λ (m) | v = λf (m/s) |
|---|---|---|---|---|---|
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Bài 5. Viết một câu so sánh ba giá trị v. Nêu 2 nguồn sai số.

Bài 6. Nếu kéo dây căng hơn rồi lặp lại, em dự đoán v thay đổi thế nào? Làm sao kiểm chứng công bằng?

Phiếu ra cửa: "Tần số do …… quyết định; tốc độ sóng do …… quyết định, vì số liệu nhóm em cho thấy ……"

## 7. Kiểm tra sản phẩm

Số liệu tham khảo của một nhóm (dữ liệu giả lập; lớp thật sẽ lệch một chút):

| Số bó | 10 dao động tay (s) | f (Hz) | Khoảng cách nút (m) | λ (m) | v (m/s) |
|---|---:|---:|---:|---:|---:|
| 2 | 10,2 | 0,98 | 1,50 | 3,00 | 2,94 |
| 3 | 6,8 | 1,47 | 1,00 | 2,00 | 2,94 |
| 4 | 4,9 | 2,04 | 0,76 | 1,52 | 3,10 |

- Bài 2: khoảng 10,0 s ở cả hai biên độ; T ≈ 1,00 s, f ≈ 1,00 Hz (mô hình góc nhỏ). Chênh 0,1–0,2 s là do bấm giờ.
- Bài 3: A là đoạn từ trục t lên đỉnh (4 cm); T là đoạn ngang giữa hai đỉnh liên tiếp (1,00 s).
- Bài 5: v trung bình khoảng 3,0 m/s, ba giá trị chênh dưới 6%; sai số do tay rung không đều, đọc nút trên vạch sàn, độ căng thay đổi.
- Bài 6: căng hơn thì v lớn hơn; chỉ đổi độ căng, giữ cùng số bó, đo lại f và λ.

Lỗi thường gặp và cách hỗ trợ:

- Lấy khoảng cách hai nút làm λ (v chỉ còn khoảng 1,5 m/s): chỉ hình 2, hỏi "một bó là bao nhiêu phần của một bước sóng?".
- Ghi A = 8 cm (đo từ biên này sang biên kia): cho đặt thước, hỏi "vị trí cân bằng ở đâu?".
- Đếm "1" ngay lúc thả: thống nhất đếm "0".
- Tính v = λ : f: hỏi đơn vị m : Hz có ra m/s không.

Checklist GV:

- [ ] Mọi T trong phiếu khớp Lab L13 (0,25 m → 1,00 s).
- [ ] λ luôn bằng 2 lần khoảng cách hai nút liền kề.
- [ ] Giả thiết mô hình (độ căng không đổi, đầu tay coi là nút, góc nhỏ) được nói và ghi.
- [ ] HS đo thật trước khi xem mô phỏng.
- [ ] Dây trải an toàn, không chắn cửa.

Ca kiểm thử:

| Đầu vào | Kết quả đúng |
|---|---|
| Lab L13: L = 0,25 m | T ≈ 1,00 s |
| Lab L13: L = 1 m | T ≈ 2,01 s |
| λ = 3,00 m, f = 1,00 Hz | v = 3,0 m/s |
| Dây 3,0 m, 4 bó | Nút cách 0,75 m, λ = 1,50 m |
| v = 3,0 m/s, f = 1,5 Hz | λ = 2,0 m (3 bó trên dây 3,0 m) |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: dây 2,4 m, tốc độ 3,0 m/s – cần rung bao nhiêu Hz để có 3 bó (λ = 1,6 m, f ≈ 1,88 Hz)? Nhóm khá thiết kế thí nghiệm chỉ đổi độ căng dây để kiểm "tốc độ sóng do môi trường quyết định".

Phương án ngoại tuyến, bản in: không điện, không máy chiếu thì bỏ Lab L13, dùng phiếu in và bảng T ở mục 7. Không có lò xo: dây thun to buộc hai chân bàn, rung ở giữa. Thiếu đồng hồ: một HS đọc đồng hồ treo tường, nhóm đếm dao động tay trong 20 s. Nhóm cần hỗ trợ đo 2 và 4 bó; nhóm khá thêm 3 bó và thí nghiệm đổi độ căng.

Nhận xét theo hướng tiến bộ: "Nhóm `HS_DEMO_21`–`HS_DEMO_24` đã nhân đôi khoảng cách nút để ra λ. Lần sau nhóm giữ người rung đứng đúng vạch để độ căng không đổi." Đánh giá HS THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Vật lý:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng dự đoán giả lập ở mục 1; tổ tự trả lời trước | "Vì sao 19/40 em chọn 'nhanh gấp đôi'?" |
| 4–9 | Hai GV đo con lắc 0,25 m với A = 4 cm và 2 cm, đối chiếu Lab L13 | "Biên độ có làm đổi T không, trong điều kiện nào?" |
| 9–20 | Cả tổ trải dây lò xo, tạo 2 và 4 bó, ghi bảng λ, f, λf | "Vì sao λ bằng hai lần khoảng cách nút?" |
| 20–25 | TTCM đóng vai HS lấy khoảng cách nút làm λ; GV khác hỏi gợi mở | "Câu hỏi nào giúp HS tự sửa mà không nói đáp án?" |
| 25–30 | Thống nhất phiếu dự giờ: HS có dùng số đo để sửa dự đoán không | "Dự giờ không đếm điều gì?" (số lần chiếu mô phỏng) |

Bản 15 phút: phút 0–4, 9–20. Bản 45 phút: thêm 15 phút dùng prompt `p-k37-cb`, mỗi GV tự kiểm 3 số λ, f trong đầu ra AI. Hoạt động đồng đẳng: dự giờ chéo, người dự ghi lại một câu HS phát biểu "tốc độ sóng do dây quyết định" kèm số liệu. Hỗ trợ 1:1: TTCM cùng GV mới tập rung dây đều trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi kiểm tra. Người dự giờ dùng tiêu chí "Xác định bước sóng và tốc độ sóng" và đếm số HS sửa đúng dự đoán ở phiếu ra cửa.

Minh chứng nộp: **P5** – prompt `p-k37-cb` đã điền và bảng số đã kiểm lại; **P7** – phiếu dự giờ, ảnh bảng số liệu của lớp (không có mặt HS).

Hành động tiếp theo: dùng cùng dây lò xo cho sóng dọc (nén – giãn); tổ ghi tỉ lệ HS còn nghĩ "rung nhanh thì sóng nhanh" ở đầu và cuối chủ đề.
