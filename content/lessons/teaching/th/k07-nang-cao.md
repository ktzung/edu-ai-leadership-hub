---
id: kit-k07-nang-cao
kind: kit
code: K07
title: Chu vi và diện tích trên lưới ô vuông – cùng chu vi, khác diện tích
summary: Học sinh lớp 3 hay lẫn chu vi với diện tích và đếm ô ở viền để tính chu vi. Kit này dùng que tính, giấy lưới ô 1 cm và bài toán "16 que làm viền thảm" để học sinh tự phát hiện hình cùng chu vi có thể khác diện tích.
levels: [TH]
grades: ["3"]
subject: Toán
topic: Chu vi và diện tích hình chữ nhật, hình vuông trên lưới ô vuông
pedagogicalProblem: Học sinh nhầm chu vi (độ dài đường bao) với diện tích (phần mặt phẳng bên trong), đếm ô ở viền thay cho đếm cạnh, và tin rằng hai hình cùng chu vi thì cùng diện tích.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh tính đúng chu vi bằng đếm cạnh ô và diện tích bằng đếm ô của ít nhất 3 hình chữ nhật trên lưới, ghi đúng đơn vị cm và cm²
  - Học sinh tìm được ít nhất 3 hình chữ nhật có chu vi 16 cm và chỉ ra hình có diện tích lớn nhất
  - Học sinh giải thích bằng hình vì sao cắt một góc hình chữ nhật có thể giảm diện tích mà không đổi chu vi
prerequisites:
  - Học sinh đã biết đo độ dài bằng xăng-ti-mét và đã làm quen hình chữ nhật, hình vuông
  - GV in được giấy lưới ô vuông cạnh 1 cm (kiểm tra tỉ lệ in 100%)
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k07-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt27-2020
    article: Quy định đánh giá học sinh tiểu học – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [chu vi, diện tích, lưới ô vuông, xăng-ti-mét vuông, cm2, hình chữ nhật, hình vuông, toán lớp 3, que tính, cùng chu vi khác diện tích, tiểu học]
assessment:
  rubric:
    - criterion: Phân biệt chu vi và diện tích
      levels:
        - Dùng lẫn hai khái niệm, không ghi đơn vị
        - Tính đúng một đại lượng, đại lượng kia đếm ô viền
        - Đếm cạnh cho chu vi, đếm ô cho diện tích, ghi đúng cm và cm²
        - Như mức 2 và giải thích được bằng que tính vì sao 12 ô viền không phải chu vi 16 cm
    - criterion: Khám phá cùng chu vi khác diện tích
      levels:
        - Chưa tìm được hình nào có chu vi cho trước
        - Tìm được 1–2 hình, chưa so diện tích
        - Tìm đủ các hình 7×1, 6×2, 5×3, 4×4 và chỉ ra 4×4 lớn nhất
        - Tự đặt bài toán mới (ví dụ chu vi 12 cm) và kiểm chứng
    - criterion: Chuẩn bị học liệu của GV
      levels:
        - Lưới in sai tỉ lệ, hình không khớp ô
        - Lưới đúng nhưng đáp án chưa kiểm
        - Lưới đúng, mọi số liệu đáp án đã đếm lại
        - Như mức 2, có phiếu hai mức cho nhóm cần hỗ trợ và nhóm khá
  questions:
    - q: Hình vuông cạnh 4 ô trên lưới 1 cm. Học sinh đếm 12 ô sát viền và ghi "chu vi 12 cm". Lỗi nằm ở đâu?
      options:
        - Chu vi đúng là 12 cm, học sinh làm đúng
        - Chu vi là độ dài đường bao, đếm cạnh ô được 16 cm; ô ở góc góp 2 cạnh
        - Chu vi là 16 cm² vì là hình vuông
      answer: 1
      explain: Mỗi ô ở góc có 2 cạnh nằm trên đường bao nên đếm ô viền bị thiếu 4 cạnh. Chu vi đo bằng cm, không phải cm².
    - q: Hình chữ nhật nào có cùng chu vi 16 cm với hình 6 cm × 2 cm?
      options:
        - "5 cm × 3 cm"
        - "4 cm × 3 cm"
        - "8 cm × 2 cm"
      answer: 0
      explain: "(5 + 3) × 2 = 16 cm. Hình 4 × 3 có chu vi 14 cm, hình 8 × 2 có chu vi 20 cm."
    - q: Cắt bỏ một góc 2 ô × 1 ô khỏi hình chữ nhật 4 ô × 3 ô (lưới 1 cm). Điều gì xảy ra?
      options:
        - Diện tích còn 10 cm², chu vi vẫn 14 cm
        - Diện tích còn 10 cm², chu vi giảm còn 11 cm
        - Diện tích và chu vi đều không đổi
      answer: 0
      explain: Hai cạnh bị cắt đi được thay bằng hai cạnh mới cùng độ dài ở chỗ lõm vào, nên đường bao vẫn dài 14 cm; còn diện tích mất 2 ô.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 3B của **Trường Minh Họa** (trường giả lập) làm "góc đọc sách". Cô GV B giao: lát nền bằng các miếng thảm xốp hình vuông, rồi viền quanh thảm bằng ruy băng. Khi hỏi "Cần bao nhiêu miếng thảm, bao nhiêu ruy băng?", câu trả lời của 28 học sinh (`HS_DEMO_01`–`HS_DEMO_28`, dữ liệu giả lập) cho thấy ba kiểu nhầm:

| Kiểu trả lời với thảm 4 × 4 miếng | Số học sinh |
|---|---:|
| Thảm 16 miếng, ruy băng dài 16 cạnh miếng (đúng) | 9 |
| Ruy băng "12 cạnh" vì đếm 12 miếng sát viền | 11 |
| Dùng một con số cho cả hai câu, không phân biệt | 6 |
| Chưa làm | 2 |

Một nhóm khác khẳng định: "Thảm 7 × 1 và thảm 4 × 4 cùng cần 16 cạnh ruy băng nên cần số miếng thảm như nhau". Nếu GV chỉ cho thuộc công thức "(dài + rộng) × 2" và "dài × rộng", học sinh làm được bài tập mẫu nhưng vẫn không biết bài hỏi đại lượng nào. Sang lớp trên, các em dễ ghi chu vi bằng cm² hay cộng chiều dài với chiều rộng rồi quên nhân 2.

## 2. Hiểu bản chất

**Chu vi** là độ dài đường bao quanh hình: đi một vòng sát mép, đếm bao nhiêu xăng-ti-mét. **Diện tích** là phần mặt phẳng bên trong hình: lấp kín bằng các ô vuông cạnh 1 cm, đếm bao nhiêu ô, mỗi ô là 1 cm².

Ẩn dụ: hàng rào và mảnh vườn. Hàng rào là chu vi, đo bằng mét dây thép. Đất trồng rau bên trong là diện tích, đo bằng số luống vuông. Cùng một cuộn dây rào có thể quây mảnh vườn dài hẹp hay vuông vức, nhưng số luống trồng được khác nhau.

Ví dụ đúng: hình chữ nhật 5 ô × 3 ô trên lưới 1 cm. Đếm cạnh quanh viền: 5 + 3 + 5 + 3 = 16 cm. Đếm ô bên trong: 3 hàng, mỗi hàng 5 ô, được 15 cm².

Phản ví dụ: đếm các ô chạm viền của hình vuông 4 × 4 được 12 ô rồi gọi là chu vi 12 cm. Sai vì chu vi đo cạnh chứ không đếm ô; ô ở góc có 2 cạnh nằm trên viền. Một phản ví dụ nữa: "cùng chu vi thì cùng diện tích". Hình 7 × 1 và 4 × 4 cùng chu vi 16 cm nhưng diện tích là 7 cm² và 16 cm².

| Thuật ngữ | Đo cái gì | Đơn vị | Cách đếm trên lưới |
|---|---|---|---|
| Chu vi | Độ dài đường bao | cm | Đếm cạnh ô nằm trên viền |
| Diện tích | Phần bên trong | cm² | Đếm ô nằm trong hình |
| Cạnh ô | Một đoạn dài 1 cm | cm | Một que tính trong mô hình |
| Ô vuông | Một mảnh 1 cm × 1 cm | cm² | Một miếng thảm trong mô hình |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): tính được chu vi hình chữ nhật, hình vuông; làm quen diện tích và đơn vị xăng-ti-mét vuông; tính được diện tích hình chữ nhật, hình vuông. GV đối chiếu nguyên văn trong Chương trình môn Toán lớp 3 (Chương trình GDPT 2018, TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa đang dùng. Bài không tự đặt mã yêu cầu cần đạt. Phần "cắt góc giữ chu vi" là mở rộng cho học sinh khá, không bắt buộc với cả lớp.

Khung 4C:

| Bước | Trong tiết | GV nghe học sinh nói gì |
|---|---|---|
| Context | Góc đọc sách: miếng thảm vuông và ruy băng viền | "Thảm cần … miếng, ruy băng dài … cạnh" |
| Challenge | Có đúng 16 que tính làm viền. Xếp khung chữ nhật nào chứa được nhiều miếng thảm nhất? | Dự đoán trước khi xếp |
| Concept | Que tính = cạnh = chu vi; ô bên trong = diện tích; ghi bảng kết quả 4 hình | "Cùng 16 que mà số ô khác nhau" |
| Conclusion | Học sinh chọn hình 4 × 4, giải thích bằng lưới; phân biệt cm và cm² | Phiếu ra cửa có hình |

### Dành cho CBQL không chuyên môn môn này

Bản chất: một đại lượng đo "đường đi quanh", một đại lượng đo "chỗ bên trong". Học sinh hiểu khi tự xếp que và đếm ô, không phải khi đọc thuộc công thức. Dấu hiệu GV làm đúng: học sinh có que tính hoặc lưới trên tay; bảng lớp có cột riêng cho chu vi (cm) và diện tích (cm²); GV hỏi "bài hỏi hàng rào hay mảnh vườn?". Dấu hiệu chưa đúng: GV ghi công thức ngay phút đầu; lưới in sai tỉ lệ nhưng vẫn gọi là cm; chấm đúng sai theo đáp số mà không xem cách đếm.

Ba câu hỏi trao đổi với GV:

1. "Em nào lúc đầu đếm ô viền, và em ấy đổi cách đếm khi nào?"
2. "Thầy cô kiểm tra lưới in đúng 1 cm bằng cách nào?"
3. "Học sinh khá được giao thử thách gì để không ngồi chờ?"

## 3. Quan sát trực quan

Quan sát Hình 1: bốn khung cùng dùng 16 cạnh ô. Đếm số ô bên trong từng khung. Khung nào "dài hẹp", khung nào "vuông", số ô thay đổi thế nào?

<figure class="visual">
<svg viewBox="0 0 720 240" role="img" aria-labelledby="k07nc-fig1-t k07nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k07nc-fig1-t">Bốn hình chữ nhật cùng chu vi 16 cm trên lưới ô vuông</title>
  <desc id="k07nc-fig1-d">Lưới ô vuông, mỗi ô 1 cm. Hình A 7 ô nhân 1 ô: chu vi 16 cm, diện tích 7 cm vuông. Hình B 6 nhân 2: chu vi 16 cm, diện tích 12 cm vuông. Hình C 5 nhân 3: chu vi 16 cm, diện tích 15 cm vuông. Hình D là hình vuông 4 nhân 4: chu vi 16 cm, diện tích 16 cm vuông, lớn nhất.</desc>
  <defs><pattern id="k07nc-g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b8c4d6" stroke-width="1"/></pattern></defs>
  <style>.k07nc-f{fill:#cfe3f5;fill-opacity:.7;stroke:#10233f;stroke-width:3}.k07nc-t{font:600 14px system-ui,sans-serif;fill:#10233f}.k07nc-s{font:13px system-ui,sans-serif;fill:#334}</style>
  <rect x="0" y="20" width="720" height="120" fill="url(#k07nc-g)"/>
  <rect x="20" y="40" width="140" height="20" class="k07nc-f"/>
  <rect x="200" y="40" width="120" height="40" class="k07nc-f"/>
  <rect x="360" y="40" width="100" height="60" class="k07nc-f"/>
  <rect x="520" y="40" width="80" height="80" class="k07nc-f"/>
  <text x="20" y="162" class="k07nc-t">A: 7 × 1</text><text x="20" y="180" class="k07nc-s">Chu vi 16 cm</text><text x="20" y="198" class="k07nc-s">Diện tích 7 cm²</text>
  <text x="200" y="162" class="k07nc-t">B: 6 × 2</text><text x="200" y="180" class="k07nc-s">Chu vi 16 cm</text><text x="200" y="198" class="k07nc-s">Diện tích 12 cm²</text>
  <text x="360" y="162" class="k07nc-t">C: 5 × 3</text><text x="360" y="180" class="k07nc-s">Chu vi 16 cm</text><text x="360" y="198" class="k07nc-s">Diện tích 15 cm²</text>
  <text x="520" y="162" class="k07nc-t">D: 4 × 4 (lớn nhất)</text><text x="520" y="180" class="k07nc-s">Chu vi 16 cm</text><text x="520" y="198" class="k07nc-s">Diện tích 16 cm²</text>
  <text x="20" y="228" class="k07nc-s">1 ô = 1 cm × 1 cm khi in đúng tỉ lệ 100%. Cùng 16 cạnh ô, hình càng gần vuông thì chứa càng nhiều ô.</text>
</svg>
<figcaption>Hình 1. Cùng chu vi 16 cm, diện tích 7, 12, 15, 16 cm² (minh họa nguyên bản, số liệu đã đếm lại).</figcaption>
</figure>

Quan sát Hình 2 dành cho nhóm khá: so khung trái và khung giữa. Phần nào của đường bao bị mất, phần nào mọc thêm? Ở khung phải, đếm ô viền rồi đếm cạnh viền, hai số khác nhau ở đâu?

<figure class="visual">
<svg viewBox="0 0 720 230" role="img" aria-labelledby="k07nc-fig2-t k07nc-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k07nc-fig2-t">Cắt góc giữ nguyên chu vi và lỗi đếm ô viền</title>
  <desc id="k07nc-fig2-d">Trái: hình chữ nhật 4 nhân 3 ô, chu vi 14 cm, diện tích 12 cm vuông. Giữa: cùng hình đó cắt bỏ góc trên bên phải 2 nhân 1 ô, được hình chữ L, chu vi vẫn 14 cm, diện tích 10 cm vuông. Phải: hình vuông 4 nhân 4, 12 ô sát viền được chấm bi; 12 ô viền khác với chu vi 16 cm vì mỗi ô góc có hai cạnh trên viền.</desc>
  <defs><pattern id="k07nc-g2" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b8c4d6" stroke-width="1"/></pattern><pattern id="k07nc-dot" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fde9c8"/><circle cx="4" cy="4" r="1.6" fill="#7a4b00"/></pattern></defs>
  <style>.k07nc-f{fill:#cfe3f5;fill-opacity:.7;stroke:#10233f;stroke-width:3}.k07nc-t{font:600 14px system-ui,sans-serif;fill:#10233f}.k07nc-s{font:13px system-ui,sans-serif;fill:#334}</style>
  <rect x="0" y="20" width="720" height="120" fill="url(#k07nc-g2)"/>
  <rect x="40" y="40" width="80" height="60" class="k07nc-f"/>
  <polygon points="240,40 280,40 280,60 320,60 320,100 240,100" class="k07nc-f"/>
  <rect x="280" y="40" width="40" height="20" fill="none" stroke="#a33" stroke-width="2" stroke-dasharray="5 4"/>
  <rect x="480" y="40" width="80" height="80" class="k07nc-f"/>
  <rect x="480" y="40" width="80" height="20" fill="url(#k07nc-dot)"/><rect x="480" y="100" width="80" height="20" fill="url(#k07nc-dot)"/><rect x="480" y="60" width="20" height="40" fill="url(#k07nc-dot)"/><rect x="540" y="60" width="20" height="40" fill="url(#k07nc-dot)"/>
  <rect x="480" y="40" width="80" height="80" fill="none" stroke="#10233f" stroke-width="3"/>
  <text x="40" y="162" class="k07nc-t">4 × 3</text><text x="40" y="180" class="k07nc-s">Chu vi 14 cm · Diện tích 12 cm²</text>
  <text x="240" y="162" class="k07nc-t">Chữ L (cắt góc 2 × 1, nét đứt)</text><text x="240" y="180" class="k07nc-s">Chu vi 14 cm · Diện tích 10 cm²</text>
  <text x="480" y="162" class="k07nc-t">4 × 4: 12 ô viền chấm bi</text><text x="480" y="180" class="k07nc-s">Chu vi 16 cm, không phải 12</text>
  <text x="40" y="215" class="k07nc-s">Ô góc có 2 cạnh nằm trên viền: 4 ô góc × 2 + 8 ô cạnh × 1 = 16 cạnh.</text>
</svg>
<figcaption>Hình 2. Cắt góc giữ chu vi; đếm ô viền khác đếm cạnh viền (minh họa nguyên bản).</figcaption>
</figure>

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: que tính, giấy lưới, ô bìa | Xếp 16 que thành khung, lấp ô bìa 1 cm | Rẻ, có sẵn ở lớp | Que tính dài khác 1 cm nên chỉ gọi "cạnh ô" khi xếp que | **Mặc định** |
| AI chat (cho GV) | Prompt `p-k07-nc` gợi ý bài toán cùng chu vi/cùng diện tích, bảng lỗi | Tùy dịch vụ, kiểm tra trang chính thức | AI dễ tính nhầm chu vi hình chữ L; phải đếm lại trên lưới | Cần thêm bài phân hóa |
| AI Agent | Sinh nhiều phiếu lưới khác số đo | Môi trường Agent được phép | Phải kiểm tỉ lệ in và từng đáp án | Tổ làm ngân hàng phiếu cho cả khối |
| Nền tảng có sẵn | Phần mềm hình học trên máy tính của trường (nếu có) | Tùy trường | Học sinh lớp 3 thao tác chậm; không thay được que thật | Trình chiếu kết quả nhóm |

Lab L13 của khóa không có phần lưới hình học, nên kit này dùng đồ dùng thật. AI không dùng với học sinh.

## 5. Cầm tay chỉ việc

**Bước 1. In và kiểm tra lưới.** In giấy kẻ ô vuông cạnh 1 cm, chọn tỉ lệ 100% (không "vừa trang"). Đặt thước lên 10 ô: phải đúng 10 cm.
- Lỗi thường gặp: máy in thu nhỏ còn 0,9 cm/ô. Khi đó gọi là "ô" và "cạnh ô", không gọi cm.
- Nếu dùng vở ô li, ô thường không đúng 1 cm; chỉ dùng để luyện đếm, không dùng để đo.

**Bước 2. Chuẩn bị bộ đồ dùng mỗi nhóm 3–4 học sinh.** 16 que tính, 16 ô vuông bìa (hoặc giấy màu cắt vuông bằng ô lưới), 1 tờ lưới, bút chì hai màu. Bảng ghi kết quả dán bảng lớp với hai cột tách riêng: "Chu vi (cm)" và "Diện tích (cm²)".

**Bước 3. Tự giải bài Challenge trước.** GV xếp 16 que thành các khung 7 × 1, 6 × 2, 5 × 3, 4 × 4; lấp ô; ghi diện tích 7, 12, 15, 16. Thử thêm: 8 × 0 không phải hình. Học sinh có thể hỏi "hình vuông có phải hình chữ nhật không?"; trả lời theo cách sách giáo khoa lớp đang dùng.

**Bước 4. Dùng prompt `p-k07-nc` (tùy chọn).** Điền lớp, chu vi cố định, kích thước lưới. Với mỗi hình AI đề xuất, GV vẽ lại trên lưới và đếm. Bỏ mọi hình có cạnh không nằm trên đường lưới.

**Bước 5. Tiến trình 35 phút.**

| Phút | 4C | GV | Học sinh |
|---|---|---|---|
| 0–4 | Context | Đặt 9 miếng thảm 3 × 3 và sợi ruy băng; hỏi hai câu "bao nhiêu miếng?", "ruy băng dài mấy cạnh?" | Đếm, nhận ra hai câu hỏi khác nhau |
| 4–8 | Challenge | Phát 16 que: "Xếp khung chữ nhật chứa nhiều miếng thảm nhất" | Dự đoán, ghi một hình vào bảng con |
| 8–18 | Concept | Đi các nhóm, hỏi "que là chu vi hay diện tích?" | Xếp ít nhất 3 khung, lấp ô, ghi kết quả |
| 18–23 | Concept | Ghi bảng kết quả cả lớp, dồn theo thứ tự 7 × 1 → 4 × 4 | Nêu quy luật: gần vuông thì nhiều ô hơn |
| 23–31 | Luyện tập | Phát phiếu; nhóm khá làm thêm bài 5 và Hình 2 | Làm phiếu |
| 31–35 | Conclusion | Mời một em sửa lỗi "12 ô viền" trên bảng | Phiếu ra cửa: vẽ một hình, ghi chu vi và diện tích có đơn vị |

Lỗi thường gặp khi dạy: GV gộp chu vi và diện tích vào một ô bảng; học sinh chép số mà không biết số nào là gì. Tách hai cột ngay từ đầu.

**Bước 6. Storyboard video (4 khung, quay bàn tay và que tính, khoảng 45 giây).**

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | 16 que xếp thành khung dài 7 × 1 | "16 que làm viền. Bên trong chứa 7 ô." |
| 2 | Đẩy que thành 6 × 2, lấp ô | "Vẫn 16 que. Bây giờ 12 ô." |
| 3 | Thành 5 × 3 rồi 4 × 4 | "15 ô… rồi 16 ô." |
| 4 | Bảng 4 dòng kết quả | "Chu vi giống nhau, diện tích khác nhau." |

Không quay mặt học sinh. Video là tùy chọn; giờ học vẫn chạy đủ khi không có video.

## 6. Thực hành có hướng dẫn

GV làm thử theo trình tự:

1. In một tờ lưới, đo 10 ô bằng thước.
2. Tô Hình 1 lên lưới, đếm lại chu vi và diện tích bốn hình, so với chú thích.
3. Xếp hình chữ L ở Hình 2 bằng ô bìa, đi ngón tay quanh viền, đếm 14 cạnh.
4. Điền prompt `p-k07-nc` với *lop* = 3, *chu_vi_co_dinh* = 16 cm, *kich_thuoc_luoi* = 10 × 8 ô. Tìm một chỗ AI có thể sai và ghi lại.
5. Làm phiếu dưới đây, so với đáp án mục 7.

**Phiếu học tập – Chu vi và diện tích trên lưới** (bản in A4, dùng được không cần màn hình; dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…`. Dùng giấy lưới ô 1 cm kèm theo.

Bài 1. Vẽ hình chữ nhật dài 5 ô, rộng 3 ô. Chu vi: …… cm. Diện tích: …… cm².

Bài 2. Vẽ hình vuông cạnh 4 ô. Bạn `HS_DEMO_15` đếm 12 ô sát viền và viết "chu vi 12 cm". Em đồng ý không? Tô màu các cạnh viền và đếm lại: …… cm.

Bài 3. Vẽ 3 hình chữ nhật khác nhau đều có chu vi 16 cm. Ghi diện tích từng hình. Hình nào có diện tích lớn nhất?

Bài 4. Có 12 ô vuông bìa. Xếp thành hình chữ nhật (dùng hết 12 ô). Tìm hình có chu vi lớn nhất và hình có chu vi nhỏ nhất.

Bài 5 (thử thách). Vẽ hình chữ nhật 4 × 3, cắt đi một góc 2 × 1 ô. Diện tích còn …… cm². Chu vi là …… cm. Vì sao chu vi không giảm?

Phiếu ra cửa: vẽ một hình bất kỳ trên lưới, ghi "chu vi … cm, diện tích … cm²".

## 7. Kiểm tra sản phẩm

Đáp án (đã đếm lại trên lưới):

| Bài | Đáp án | Cách kiểm tra nhanh |
|---|---|---|
| 1 | Chu vi 16 cm; diện tích 15 cm² | (5 + 3) × 2 = 16; 5 × 3 = 15 |
| 2 | Không đồng ý; chu vi 16 cm, diện tích 16 cm² | 4 cạnh × 4 = 16 cạnh ô |
| 3 | Chọn 3 trong 7 × 1 (7 cm²), 6 × 2 (12 cm²), 5 × 3 (15 cm²), 4 × 4 (16 cm²); lớn nhất 4 × 4 | Mọi hình: dài + rộng = 8 |
| 4 | 12 × 1: chu vi 26 cm (lớn nhất); 4 × 3: chu vi 14 cm (nhỏ nhất); 6 × 2: 16 cm | Cùng 12 cm², chu vi khác nhau |
| 5 | Diện tích 10 cm²; chu vi 14 cm | Hai cạnh mất đi được thay bằng hai cạnh mới cùng độ dài |

Lỗi thường gặp của học sinh:

- Đếm ô viền làm chu vi: cho em đặt que tính lên từng cạnh viền rồi đếm que.
- Cộng dài + rộng rồi dừng (5 + 3 = 8): hỏi "ruy băng đã đi hết một vòng chưa?".
- Ghi chu vi bằng cm², diện tích bằng cm: tách hai cột trên phiếu, đọc to đơn vị.
- Vẽ cạnh không theo đường lưới: nhắc "đầu bút đi trên đường kẻ".
- Nghĩ 12 × 1 không phải hình chữ nhật vì "quá dài": xếp lại bằng ô bìa cho em thấy.

Checklist trước khi dùng:

- [ ] Lưới in đúng tỉ lệ (10 ô = 10 cm).
- [ ] Mọi số liệu trong phiếu và đáp án đã đếm lại trên lưới.
- [ ] Bảng kết quả tách cột chu vi (cm) và diện tích (cm²).
- [ ] Hình không chỉ phân biệt bằng màu (có nét đứt, chấm bi, chữ).
- [ ] Đầu ra AI đã đối chiếu, đặc biệt chu vi hình không phải chữ nhật.

Ca kiểm thử cho người soạn đáp án:

| Hình | Chu vi đúng | Diện tích đúng |
|---|---|---|
| 7 × 1 | 16 cm | 7 cm² |
| 4 × 4 | 16 cm | 16 cm² |
| 12 × 1 | 26 cm | 12 cm² |
| 4 × 3 | 14 cm | 12 cm² |
| Chữ L (4 × 3 bỏ góc 2 × 1) | 14 cm | 10 cm² |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: lớp muốn quây "vườn rau mini" trong khay bằng 20 que. Học sinh tìm khung chứa nhiều ô nhất (5 × 5 = 25 ô) và so với 9 × 1 (9 ô). Nhóm khá thử hình chữ L có cùng chu vi với một hình chữ nhật và giải thích bằng cách "đẩy góc ra".

Thiếu thiết bị, không có máy in: GV kẻ lưới bằng thước lên bảng phụ, học sinh dùng que tính và ô giấy tự cắt. Phiếu chép tay vẫn dùng được; chỉ cần nhắc "ô" thay cho "cm" nếu ô không đúng 1 cm. Phân hóa: nhóm cần hỗ trợ làm bài 1–2 với ô bìa trên tay; nhóm khá làm bài 4–5 và tự ra một câu cho nhóm bạn.

Nhận xét theo hướng hỗ trợ tiến bộ, ghi theo minh chứng trên phiếu. Ví dụ: "`HS_DEMO_15` đã sửa từ 12 thành 16 sau khi đặt que lên viền. Tiết sau em thử tự kiểm tra bằng cách đếm cạnh ở bốn góc trước." Không so sánh học sinh với nhau trước lớp. Đánh giá học sinh thực hiện theo TT 27/2020/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng, GV và tổ đọc văn bản hiện hành. AI không viết nhận xét chính thức. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ khối 3:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng giả lập mục 1; mỗi GV đoán lớp mình có bao nhiêu em đếm ô viền | "Lỗi này đến từ đâu?" |
| 5–15 | Mỗi GV nhận 16 que, tự giải Challenge, ghi bảng 4 hình | "Vì sao 4 × 4 nhiều ô nhất?" |
| 15–22 | TTCM làm mẫu sửa lỗi "12 ô viền" bằng que đặt lên cạnh | "Ô góc góp mấy cạnh?" |
| 22–32 | Từng GV soạn 1 bài phân hóa (có thể dùng prompt `p-k07-nc`), vẽ lại trên lưới, đếm kiểm | "Đầu ra AI có hình nào sai không?" |
| 32–40 | Đổi bài theo cặp, kiểm bằng checklist mục 7 | "Đơn vị đã tách cm và cm² chưa?" |
| 40–45 | Chốt lịch dự giờ; người dự quan sát học sinh đếm cạnh hay đếm ô | "Minh chứng học sinh hiểu là gì?" |

Bản 15 phút: giữ phút 5–15 và 15–22, giao phần soạn bài về nhà.

Hoạt động đồng đẳng: hai GV dạy cùng bài trong tuần, chụp bảng kết quả (không có mặt học sinh) để so cách tổ chức. Hỗ trợ 1:1: GV mới chỉ cần dạy phần Concept với que tính; TTCM dự và cùng ghi lời học sinh.

## 10. Đánh giá

GV tự đánh giá bằng rubric 3 tiêu chí (0–3) và 3 câu hỏi có phản hồi. Khi dự giờ, CBQL dùng tiêu chí "Phân biệt chu vi và diện tích": nghe học sinh nói "đếm cạnh" hay "đếm ô", không tính số phiếu đúng hết.

Minh chứng: **P5** – prompt `p-k07-nc` đã điền, kèm một lỗi của AI GV phát hiện và sửa; **P7** – phiếu dự giờ có lời học sinh, ảnh phiếu ra cửa đã che tên.

Hành động tiếp theo: dùng lại bộ que và lưới cho bài toán "cùng diện tích, khác chu vi" (12 ô); sau 2 tuần, tổ đếm lại số học sinh còn đếm ô viền ở phiếu ra cửa.
