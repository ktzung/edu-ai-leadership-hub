---
id: kit-k29-co-ban
kind: kit
code: K29
title: Quy trình thiết kế kỹ thuật qua giá đỡ sách bằng bìa – tiêu chí đo được và vòng thử lại
summary: Học sinh lớp 8 hay làm sản phẩm ngay rồi tự khen "đẹp, chắc". Kit hướng dẫn GV tổ chức tiết 45 phút đi đủ năm bước thiết kế với giá đỡ sách bằng bìa tái sử dụng, viết tiêu chí đo được, chọn ý tưởng bằng ma trận có trọng số và thử lại khi chưa đạt.
levels: [THCS]
grades: ["8"]
subject: Công nghệ
topic: Quy trình thiết kế kỹ thuật – xác định tiêu chí, chọn giải pháp, thử nghiệm và điều chỉnh
pedagogicalProblem: Học sinh bỏ qua bước xác định vấn đề và tiêu chí, chọn ý tưởng theo cảm tính, đánh giá sản phẩm bằng lời khen chung chung và coi lần thử đầu tiên là kết quả cuối cùng.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh viết được ít nhất 3 tiêu chí đo được (có con số và cách đo) cho giá đỡ sách
  - Học sinh tính đúng điểm ma trận lựa chọn có trọng số cho 3 ý tưởng và giải thích lựa chọn
  - Học sinh ghi kết quả thử nghiệm bằng số đo, chỉ ra tiêu chí chưa đạt và đề xuất một điều chỉnh cụ thể
prerequisites:
  - Học sinh biết dùng thước kẻ, thước đo góc và đọc số trên cân
  - GV chuẩn bị bìa carton tái sử dụng, kéo đầu tròn, băng dính giấy cho mỗi nhóm
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k29-cb]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Công nghệ (cấp THCS)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THCS, đọc cùng TT 89/2026
keywords: [quy trình thiết kế kỹ thuật, thiết kế kĩ thuật, công nghệ lớp 8, tiêu chí thiết kế, ma trận lựa chọn, nguyên mẫu, thử nghiệm, hồ sơ kỹ thuật, giá đỡ sách, bìa carton, vật liệu tái sử dụng]
assessment:
  rubric:
    - criterion: Tiêu chí thiết kế
      levels:
        - Không có tiêu chí hoặc chỉ ghi "đẹp, chắc"
        - Có tiêu chí nhưng thiếu con số hoặc cách đo
        - Ít nhất 3 tiêu chí có con số và cách đo
        - Như mức 2 và phân biệt tiêu chí bắt buộc với tiêu chí mong muốn
    - criterion: Lựa chọn giải pháp
      levels:
        - Chọn ý tưởng đầu tiên, không so sánh
        - So sánh bằng lời, không có ma trận
        - Ma trận có trọng số, tính đúng điểm, nêu lý do chọn
        - Như mức 2 và nhận ra giới hạn của ma trận (điểm gần nhau thì làm thử cả hai)
    - criterion: Thử nghiệm và điều chỉnh
      levels:
        - Không thử hoặc chỉ ghi "đạt"
        - Có số đo nhưng không đối chiếu tiêu chí
        - Đối chiếu từng tiêu chí, đề xuất điều chỉnh cụ thể
        - Thử lại sau điều chỉnh, ghi cả hai lần vào hồ sơ kỹ thuật
  questions:
    - q: Tiêu chí nào đo được cho giá đỡ sách?
      options:
        - Giá đỡ phải đẹp và chắc chắn
        - Giữ được 0,6 kg sách trong 3 phút, góc nghiêng mặt đỡ từ 60° đến 70°
        - Giá đỡ làm nhanh nhất lớp
      answer: 1
      explain: Tiêu chí đo được có con số và cách đo (cân, đồng hồ, thước đo góc). "Đẹp", "chắc" là nhận xét, mỗi người hiểu một khác.
    - q: Ý tưởng B có điểm chắc chắn 2, chỉnh góc 3, gấp gọn 3, dễ làm 2; trọng số lần lượt 3, 2, 2, 1. Tổng điểm là bao nhiêu?
      options: ["10", "18", "20", "24"]
      answer: 2
      explain: 2 × 3 + 3 × 2 + 3 × 2 + 2 × 1 = 6 + 6 + 6 + 2 = 20.
    - q: Thử lần 1, góc nghiêng đo được 72° trong khi tiêu chí là 60°–70°. Bước tiếp theo đúng là gì?
      options:
        - Ghi "đạt gần đủ" rồi lập hồ sơ
        - Quay lại điều chỉnh giải pháp hoặc nguyên mẫu, rồi thử lại
        - Đổi tiêu chí thành 60°–75° cho đạt
      answer: 1
      explain: Quy trình thiết kế có vòng lặp. Không đạt tiêu chí thì điều chỉnh và thử lại; đổi tiêu chí cho vừa sản phẩm là làm ngược quy trình.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Công nghệ THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 8B của **Trường Minh Họa** (trường giả lập) có 36 học sinh (`HS_DEMO_01`–`HS_DEMO_36`), chia 9 nhóm. Tuần trước GV B giao: "Làm một giá đỡ sách đọc để bàn học gọn hơn". Kết quả kiểm tra cuối tiết (dữ liệu giả lập):

| Quan sát | Số nhóm |
|---|---:|
| Bắt tay cắt bìa ngay, không vẽ phác | 7/9 |
| Có ghi tiêu chí trước khi làm | 2/9 |
| Tiêu chí có con số (kg, độ, cm) | 0/9 |
| Giá đỡ đổ khi đặt 2 quyển SGK | 4/9 |
| Có thử lại sau khi sửa | 1/9 |

Khi tự đánh giá, các nhóm ghi "đẹp", "khá chắc", "ổn". Không ai biết sản phẩm "đạt" theo nghĩa nào. Nếu tiếp tục như vậy, môn Công nghệ thành giờ thủ công: học sinh không học được cách nghĩ của người thiết kế là bắt đầu từ vấn đề, đặt tiêu chí, chọn giải pháp có lý do, thử và sửa. Một rủi ro nữa: vài nhóm dùng dao rọc giấy không có người giám sát.

## 2. Hiểu bản chất

**Quy trình thiết kế kỹ thuật** là chuỗi bước giúp tạo ra sản phẩm giải quyết một vấn đề cụ thể, có thể kiểm tra được. Kit dùng năm bước: (1) xác định vấn đề và đặt tiêu chí; (2) tìm hiểu, đề xuất và chọn giải pháp; (3) làm nguyên mẫu; (4) thử nghiệm, đánh giá; (5) lập hồ sơ kỹ thuật. Điểm cốt lõi là **vòng lặp**: thử chưa đạt thì quay lại bước 2 hoặc 3. Số bước và tên bước khác nhau giữa các bộ sách giáo khoa; GV dùng đúng tên trong sách trường đang dùng.

**Tiêu chí** là điều sản phẩm phải đạt, viết sao cho đo được. **Ma trận lựa chọn** là bảng chấm các ý tưởng theo từng tiêu chí, nhân với trọng số (mức quan trọng) rồi cộng lại.

Ẩn dụ đời thường: may một chiếc áo. Thợ may đo người trước (tiêu chí), chọn kiểu, may thử, cho mặc thử, chỗ nào chật thì sửa. Không ai may xong rồi mới hỏi số đo.

Ví dụ đúng: tiêu chí "giữ 2 quyển SGK (cân được 0,6 kg) trong 3 phút không đổ"; "góc mặt đỡ so với mặt bàn từ 60° đến 70°, đo bằng thước đo góc"; "gấp phẳng dày không quá 3 cm". Phản ví dụ: "giá đỡ đẹp, chắc, tiện". Ba từ này không ai đo được, nên không thể nói đạt hay chưa đạt.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Vấn đề | Điều cần giải quyết: sách nằm phẳng, đọc phải cúi | Sản phẩm muốn làm |
| Tiêu chí | Điều phải đạt, có con số và cách đo | Lời khen "đẹp, chắc" |
| Nguyên mẫu | Bản làm thử để kiểm tra ý tưởng | Sản phẩm hoàn chỉnh |
| Thử nghiệm | Đo theo từng tiêu chí, ghi số | Ngắm và nhận xét |
| Hồ sơ kỹ thuật | Bản vẽ, kích thước, vật liệu, kết quả thử | Bài thuyết trình |

**Yêu cầu cần đạt** bài hướng tới: trình bày được các bước của quy trình thiết kế kỹ thuật và vận dụng được để thiết kế một sản phẩm đơn giản. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Công nghệ lớp 8 (mạch thiết kế kỹ thuật) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C của tiết học:

| Bước | Nội dung | Minh chứng học sinh hiểu |
|---|---|---|
| Context – Bối cảnh | Ảnh tự vẽ bàn học bừa bộn, học sinh cúi đọc sách nằm phẳng | Học sinh nêu vấn đề bằng một câu |
| Challenge – Thử thách | "Làm sao biết giá đỡ của nhóm đạt?" | Nhóm viết 3 tiêu chí có số |
| Concept – Khái niệm | Năm bước, ma trận có trọng số, thử và ghi số đo | Ma trận tính đúng; bảng thử có số |
| Conclusion – Kết luận | Thiết kế là vòng lặp, đánh giá bằng tiêu chí | Hồ sơ ghi cả lần thử chưa đạt và lần thử lại |

### Dành cho CBQL không chuyên môn môn này

Bản chất: môn Công nghệ dạy cách giải quyết vấn đề có kiểm chứng, không chỉ dạy làm đồ thủ công. Dấu hiệu GV làm đúng: học sinh viết tiêu chí trước khi cắt bìa; có cân, thước đo góc trên bàn; bảng thử ghi số; nhóm được phép "thất bại" lần đầu và sửa. Dấu hiệu chưa đúng: GV chấm sản phẩm theo vẻ ngoài, chọn sản phẩm đẹp nhất trưng bày, không có bước thử, hoặc để học sinh dùng dao rọc giấy không giám sát.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Nhóm nào thử lần đầu chưa đạt, và các em đã sửa gì?"
2. "Tiêu chí của lớp do ai đặt, đo bằng dụng cụ nào?"
3. "Thầy cô kiểm soát dụng cụ cắt thế nào?"

## 3. Quan sát trực quan

Quan sát: mũi tên nét đứt đi từ bước nào về bước nào? Trong ví dụ bên dưới, con số nào cho biết lần thử 1 chưa đạt?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k29cb-fig1-t k29cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k29cb-fig1-t">Quy trình thiết kế kỹ thuật năm bước có vòng quay lại</title>
  <desc id="k29cb-fig1-d">Năm ô nối bằng mũi tên từ trái sang phải: 1 Xác định vấn đề và tiêu chí, 2 Tìm hiểu, đề xuất và chọn giải pháp, 3 Làm nguyên mẫu, 4 Thử nghiệm và đánh giá, 5 Lập hồ sơ kỹ thuật. Một mũi tên nét đứt đi từ ô 4 quay về ô 2, ghi chưa đạt tiêu chí thì điều chỉnh. Bên dưới là ví dụ giá đỡ sách: thử lần 1 góc nghiêng 72 độ, không đạt tiêu chí 60 đến 70 độ; dời chân chống ra sau 1 cm; thử lần 2 góc 66 độ, đạt.</desc>
  <defs><marker id="k29cb-fig1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#10233f"/></marker></defs>
  <style>.k29cb-b{fill:#eef4fb;stroke:#10233f;stroke-width:2}.k29cb-n{font:700 18px system-ui,sans-serif;fill:#10233f}.k29cb-x{font:13px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.k29cb-s{font:13px system-ui,sans-serif;fill:#10233f}</style>
  <rect x="14" y="40" width="124" height="90" rx="8" class="k29cb-b"/><text x="24" y="62" class="k29cb-n">1</text><text x="76" y="90" class="k29cb-x">Xác định vấn đề,</text><text x="76" y="108" class="k29cb-x">đặt tiêu chí</text>
  <line x1="138" y1="85" x2="154" y2="85" stroke="#10233f" stroke-width="2" marker-end="url(#k29cb-fig1-a)"/>
  <rect x="156" y="40" width="124" height="90" rx="8" class="k29cb-b"/><text x="166" y="62" class="k29cb-n">2</text><text x="218" y="90" class="k29cb-x">Tìm hiểu, đề xuất,</text><text x="218" y="108" class="k29cb-x">chọn giải pháp</text>
  <line x1="280" y1="85" x2="296" y2="85" stroke="#10233f" stroke-width="2" marker-end="url(#k29cb-fig1-a)"/>
  <rect x="298" y="40" width="124" height="90" rx="8" class="k29cb-b"/><text x="308" y="62" class="k29cb-n">3</text><text x="360" y="90" class="k29cb-x">Làm</text><text x="360" y="108" class="k29cb-x">nguyên mẫu</text>
  <line x1="422" y1="85" x2="438" y2="85" stroke="#10233f" stroke-width="2" marker-end="url(#k29cb-fig1-a)"/>
  <rect x="440" y="40" width="124" height="90" rx="8" class="k29cb-b"/><text x="450" y="62" class="k29cb-n">4</text><text x="502" y="90" class="k29cb-x">Thử nghiệm,</text><text x="502" y="108" class="k29cb-x">đánh giá</text>
  <line x1="564" y1="85" x2="580" y2="85" stroke="#10233f" stroke-width="2" marker-end="url(#k29cb-fig1-a)"/>
  <rect x="582" y="40" width="124" height="90" rx="8" class="k29cb-b"/><text x="592" y="62" class="k29cb-n">5</text><text x="644" y="90" class="k29cb-x">Lập hồ sơ</text><text x="644" y="108" class="k29cb-x">kỹ thuật</text>
  <path d="M502 130 V172 H218 V136" fill="none" stroke="#7a3e00" stroke-width="2.5" stroke-dasharray="8 5" marker-end="url(#k29cb-fig1-a)"/>
  <text x="250" y="166" class="k29cb-s">chưa đạt tiêu chí → quay lại điều chỉnh</text>
  <rect x="14" y="196" width="692" height="92" rx="6" fill="#fff" stroke="#9aa7b8"/>
  <text x="26" y="218" class="k29cb-s" style="font-weight:700">Ví dụ giá đỡ sách (dữ liệu giả lập), tiêu chí góc nghiêng 60°–70°:</text>
  <text x="26" y="242" class="k29cb-s">Thử lần 1: góc 72° ✗ không đạt → dời chân chống ra sau 1 cm (quay lại bước 2–3)</text>
  <text x="26" y="264" class="k29cb-s">Thử lần 2: góc 66° ✓; đỡ 0,6 kg trong 3 phút ✓; gấp phẳng dày 1,5 cm ✓ → sang bước 5</text>
</svg>
<figcaption>Hình 1. Năm bước thiết kế kỹ thuật và vòng thử lại với giá đỡ sách (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Học sinh cần thấy quy trình không phải đường thẳng một chiều. GV hỏi: "Nếu lần thử 2 vẫn 71° thì sao?" (lại quay về điều chỉnh). Hình dùng ký hiệu ✓ / ✗ và nét đứt, không chỉ dựa vào màu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bìa, thước, cân | Nhóm vẽ phác, làm nguyên mẫu, đo | Bìa tái sử dụng; cân nhà bếp mượn | Cần thời gian dọn dẹp | **Mặc định** |
| AI chat (cho GV) | Gợi ý thêm đề bài thiết kế, tiêu chí mẫu bằng prompt `p-k29-cb` | Tùy dịch vụ, kiểm tra trang chính thức | Hay đưa tiêu chí không đo được, vật liệu không an toàn | Khi GV cần đề bài khác cho lớp khác |
| AI Agent | Soạn mẫu hồ sơ kỹ thuật cho nhiều đề bài | Cần môi trường Agent được phép | Phải kiểm số liệu, an toàn | Tổ xây ngân hàng đề bài |
| Nền tảng sẵn có: phần mềm vẽ 2D/3D | Vẽ bản vẽ kỹ thuật | Cần máy tính; kiểm tra giấy phép tại thời điểm dùng | Mất thời gian học phần mềm | Lớp đã quen vẽ trên máy |

Học sinh không cần AI trong tiết. Giá trị của bài là học sinh tự đặt tiêu chí, tự đo. Bài không cần mô phỏng trên máy; đồ dùng thật cho kết quả đo thật.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước tiết 2 ngày).**
- Mỗi nhóm: 2 tấm bìa carton tái sử dụng cỡ A4, kéo đầu tròn, băng dính giấy, thước 30 cm, thước đo góc, bút chì. Cả lớp: 2 cân nhà bếp, 2 bộ 2 quyển SGK đã cân (ghi khối lượng lên nhãn), đồng hồ.
- An toàn: không dùng dao rọc giấy cho học sinh; nếu cần khe cài, GV cắt sẵn. Không dùng súng bắn keo nóng.
- Lỗi thường gặp: bìa ẩm, mềm. Cách sửa: dán hai lớp ngược thớ sóng.

**Bước 2. Thống nhất tiêu chí với lớp.** GV đưa câu vấn đề: "Sách nằm phẳng trên bàn, đọc phải cúi". Các nhóm đề xuất tiêu chí, GV ghi bảng và hỏi "đo bằng gì?". Bộ tiêu chí lớp chốt: (a) giữ 0,6 kg trong 3 phút; (b) góc 60°–70°; (c) gấp phẳng dày ≤ 3 cm; (d) chỉ dùng bìa, băng dính giấy. Lỗi thường gặp: chấp nhận "chắc chắn". Cách sửa: hỏi "chắc với bao nhiêu kg, trong bao lâu?".

**Bước 3. Vẽ phác 3 ý tưởng, chọn bằng ma trận.** Ví dụ ba ý tưởng: A gấp tam giác, B mặt đỡ có chân chống chữ L, C hai tấm cài khe chéo. Trọng số: chắc chắn 3, chỉnh góc 2, gấp gọn 2, dễ làm 1. Điểm mỗi ô từ 1 đến 3.

| Ý tưởng | Chắc chắn (×3) | Chỉnh góc (×2) | Gấp gọn (×2) | Dễ làm (×1) | Tổng |
|---|---:|---:|---:|---:|---:|
| A | 3 | 1 | 2 | 3 | 18 |
| B | 2 | 3 | 3 | 2 | 20 |
| C | 2 | 2 | 1 | 1 | 13 |

Kết quả: chọn B. Lỗi thường gặp: cộng điểm quên nhân trọng số (A thành 9, B thành 10). Cách sửa: viết phép nhân vào từng ô.

**Bước 4. Làm nguyên mẫu (15 phút).** Nhóm làm theo bản phác, ghi kích thước lên bìa bằng bút chì.

**Bước 5. Thử nghiệm và ghi số.** Đặt 2 quyển SGK, bấm giờ 3 phút; đo góc mặt đỡ với mặt bàn; gấp lại, đo độ dày. Kết quả mẫu của nhóm chọn B (dữ liệu giả lập): lần 1 góc 72° (chưa đạt), giữ 3 phút (đạt), dày 1,5 cm (đạt). Điều chỉnh: dời chân chống ra sau 1 cm để mặt đỡ ngả thêm. Lần 2: góc 66° (đạt). Lỗi thường gặp: đặt thước đo góc ở mép trên mặt đỡ bị cong; đo ở đoạn phẳng gần chân.

**Bước 6. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Chiếu hình tự vẽ bàn học, nêu vấn đề | Nói vấn đề bằng một câu |
| 4–10 | Challenge | Hỏi "làm sao biết đạt?"; ghi tiêu chí lên bảng | Đề xuất tiêu chí, nói cách đo |
| 10–16 | Concept | Giới thiệu năm bước bằng Hình 1; làm mẫu một dòng ma trận | Vẽ phác 3 ý tưởng, điền ma trận |
| 16–31 | Concept | Đi quanh lớp, nhắc an toàn, hỏi "kích thước bao nhiêu?" | Làm nguyên mẫu |
| 31–39 | Concept | Điều phối hai trạm đo (cân, góc) | Thử, ghi bảng số, điều chỉnh nếu kịp |
| 39–45 | Conclusion | Mời nhóm có lần thử chưa đạt trình bày cách sửa | Hoàn thành phiếu, phiếu ra cửa |

Lỗi thường gặp khi dạy: khen nhóm có sản phẩm đẹp nhất. Cách sửa: khen nhóm có bảng thử đầy đủ và điều chỉnh có lý do.

**Bước 7. Storyboard video (khoảng 75 giây)** để chiếu lại cho lớp khác; chỉ quay tay và sản phẩm.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Sách nằm phẳng, học sinh phải cúi | "Vấn đề: đọc sách phải cúi." |
| 2 | Bảng 4 tiêu chí có số | "Đặt tiêu chí đo được trước khi làm." |
| 3 | Ma trận ba ý tưởng, khoanh B = 20 | "Chọn bằng ma trận có trọng số." |
| 4 | Thước đo góc chỉ 72°, dấu ✗ | "Lần 1 chưa đạt góc." |
| 5 | Dời chân chống, thước chỉ 66°, dấu ✓ | "Điều chỉnh, thử lại, ghi vào hồ sơ." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: làm một giá đỡ theo ý tưởng B, đo đủ 3 tiêu chí, ghi vào phiếu. Điền prompt `p-k29-cb` với *lop* = 8, *thoi_luong* = 45 phút, *de_bai* = giá đỡ sách, *vat_lieu_co_san* = bìa, băng dính giấy, kéo đầu tròn. Gạch bỏ tiêu chí AI viết không có số và vật liệu không an toàn.

**Phiếu học tập – Quy trình thiết kế giá đỡ sách** (in A4, làm được hoàn toàn không cần màn hình; dữ liệu giả lập)

Nhóm: …… – Mã học sinh: `HS_DEMO_…`

Bài 1. Viết vấn đề bằng một câu: ……

Bài 2. Gạch chân tiêu chí đo được, viết lại tiêu chí chưa đo được cho có số: (a) đẹp; (b) giữ 0,6 kg trong 3 phút; (c) không dễ đổ; (d) góc 60°–70°.

Bài 3. Tính tổng điểm cho ba ý tưởng với trọng số 3, 2, 2, 1:

| Ý tưởng | Chắc chắn | Chỉnh góc | Gấp gọn | Dễ làm | Tổng |
|---|---|---|---|---|---|
| D | 3 | 2 | 1 | 2 | … |
| E | 1 | 3 | 3 | 3 | … |
| F | 2 | 2 | 2 | 2 | … |

Bài 4. Bảng thử nghiệm nguyên mẫu của nhóm:

| Tiêu chí | Số đo lần 1 | Đạt? | Điều chỉnh | Số đo lần 2 | Đạt? |
|---|---|---|---|---|---|
| Giữ 0,6 kg trong 3 phút | | | | | |
| Góc 60°–70° | | | | | |
| Gấp phẳng ≤ 3 cm | | | | | |

Bài 5. Một nhóm đo được góc 72° và đề nghị "sửa tiêu chí thành 60°–75°". Em đồng ý không? Vì sao?

Phiếu ra cửa: "Bước em thấy dễ bỏ qua nhất là …… vì ……"

## 7. Kiểm tra sản phẩm

Đáp án:

| Bài | Đáp án |
|---|---|
| 2 | Đo được: (b), (d). Viết lại (c): "nghiêng nhẹ 1 cm ở mép trên không đổ"; (a) bỏ khỏi tiêu chí bắt buộc hoặc thay bằng "không có mép bìa sắc, không lộ băng dính ở mặt trước" |
| 3 | D: 9 + 4 + 2 + 2 = 17; E: 3 + 6 + 6 + 3 = 18; F: 6 + 4 + 4 + 2 = 16. E cao nhất nhưng chỉ chắc chắn mức 1; vì chắc chắn là tiêu chí bắt buộc, nhóm nên thử nguyên mẫu E và D trước khi chốt |
| 4 | Mỗi ô có số đo và đơn vị; ô "Đạt?" đối chiếu tiêu chí; điều chỉnh cụ thể (dời, gấp thêm, dán thêm lớp) |
| 5 | Không đồng ý. Tiêu chí đặt từ vấn đề (tư thế đọc), không đổi để vừa sản phẩm. Điều chỉnh nguyên mẫu rồi thử lại |

Bài 3 là chỗ học sinh hiểu sâu: ma trận hỗ trợ quyết định, không thay quyết định. Ý tưởng điểm cao nhất mà trượt tiêu chí bắt buộc vẫn cần thử.

Lỗi thường gặp của học sinh và cách hỗ trợ:

- Quên nhân trọng số: yêu cầu ghi phép nhân trong ô.
- Ghi "đạt" không có số: hỏi "số đo là bao nhiêu?".
- Đo góc với mặt bàn không phẳng: đổi bàn hoặc đặt tấm bìa phẳng làm chuẩn.
- Sửa nhiều thứ một lúc rồi không biết thứ nào có tác dụng: mỗi lần chỉ đổi một điều.
- Bỏ qua hồ sơ: phát mẫu hồ sơ một trang (bản phác, kích thước, vật liệu, bảng thử).

Checklist GV trước và trong tiết:

- [ ] Tiêu chí của lớp đều có con số và dụng cụ đo.
- [ ] Không có dao rọc giấy, keo nóng trong tay học sinh.
- [ ] Sách thử đã cân, ghi khối lượng.
- [ ] Đáp án ma trận đã tính lại.
- [ ] Đầu ra AI (nếu dùng) đã gạch tiêu chí không đo được.
- [ ] Ảnh sản phẩm làm minh chứng không có mặt học sinh.

Ca kiểm thử bảng thử nghiệm:

| Số đo | Kết luận đúng |
|---|---|
| Góc 72° | Chưa đạt (ngoài 60°–70°) |
| Góc 60° | Đạt (đúng biên dưới) |
| Giữ 0,6 kg được 2 phút 40 giây | Chưa đạt (cần 3 phút) |
| Gấp dày 3,2 cm | Chưa đạt (≤ 3 cm) |
| Gấp dày 1,5 cm | Đạt |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: đề bài mới "giá để bút cho bàn học chung hai người", nhóm tự đặt tiêu chí (số bút chứa được, chiếm diện tích bàn không quá bao nhiêu cm²) và đi lại năm bước. Nhóm khá thêm tiêu chí chi phí bằng 0 đồng, chỉ dùng vật liệu tái sử dụng.

Thiếu dụng cụ: không có thước đo góc thì in thước đo góc giấy, hoặc đo chiều cao và chiều rộng đáy rồi so với bảng góc GV in sẵn. Không có cân: dùng 2 quyển SGK cùng loại, ghi "2 quyển" làm đơn vị. Tiết không có điện vẫn làm đủ, vì toàn bộ là đồ dùng thật và bản in. Lớp đông: hai trạm đo cố định, nhóm luân phiên.

Nhận xét học sinh nêu hành vi: "`HS_DEMO_14` ghi số đo cả hai lần thử và giải thích vì sao dời chân chống; lần sau em thử ghi trước dự đoán góc mới". Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm. AI không chấm sản phẩm. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Công nghệ (GV tự làm, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng quan sát lớp 8B ở mục 1 | "Lớp mình có mấy nhóm viết tiêu chí có số?" |
| 4–10 | Từng GV viết lại 3 tiêu chí "đẹp, chắc, tiện" thành tiêu chí đo được | "Đo bằng dụng cụ gì?" |
| 10–16 | GV làm Bài 3 của phiếu, so đáp án, thảo luận ý tưởng E | "Điểm cao nhất có chắc là chọn không?" |
| 16–24 | Hai GV làm nhanh nguyên mẫu, đo góc, ghi bảng thử | "Thử chưa đạt thì ghi gì vào hồ sơ?" |
| 24–30 | Thống nhất lịch dự giờ chéo, minh chứng là hồ sơ kỹ thuật của nhóm | "Dự giờ quan sát điều gì, không chấm điều gì?" |

Bản 15 phút: giữ phút 0–16, phần làm nguyên mẫu GV tự làm ở nhà. Bản 45 phút: thêm 15 phút mỗi GV dùng prompt `p-k29-cb` cho đề bài khác và sửa tiêu chí AI viết. Hoạt động đồng đẳng: người dự đếm số nhóm có bảng thử ghi số. Hỗ trợ 1:1: TTCM đo góc cùng GV lần đầu để thống nhất cách đặt thước.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Thử nghiệm và điều chỉnh", không chấm sản phẩm theo vẻ ngoài.

Minh chứng nộp: **P5** – prompt `p-k29-cb` đã điền và bản tiêu chí GV đã sửa; **P7** – phiếu dự giờ và hồ sơ kỹ thuật một nhóm (ảnh không có mặt học sinh).

Hành động tiếp theo: trong tháng, tổ dùng cùng phiếu cho một đề bài thiết kế khác; ghi tỉ lệ nhóm có tiêu chí đo được ở đầu và cuối chủ đề.
