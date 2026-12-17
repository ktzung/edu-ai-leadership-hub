---
id: kit-k25-co-ban
kind: kit
code: K25
title: Đọc bản đồ địa hình bằng chú giải màu kèm ký hiệu – Tỉnh Minh Họa
summary: Học sinh lớp 6 hay đọc bản đồ theo cảm giác màu ("xanh là có nước, nâu là đất"). Kit này giúp GV tổ chức tiết 45 phút với Lab L14 phần Bản đồ, lát cắt địa hình tự vẽ và phiếu in để học sinh đọc độ cao, hướng, khoảng cách bằng chú giải và thước tỉ lệ.
levels: [THCS]
grades: ["6"]
subject: Lịch sử và Địa lý – Địa lý
topic: Đọc bản đồ địa hình – chú giải, thang màu độ cao, hướng và thước tỉ lệ
pedagogicalProblem: Học sinh đoán nghĩa màu trên bản đồ theo thói quen đời thường thay vì đọc chú giải, nhầm hướng khi bản đồ không đặt trước mặt và không dùng thước tỉ lệ để ước lượng khoảng cách.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh đọc đúng vùng độ cao của 3 địa điểm trên bản đồ Tỉnh Minh Họa bằng chú giải màu kèm ký hiệu
  - Học sinh xác định đúng hướng giữa hai địa điểm theo mũi tên chỉ hướng bắc, nêu được căn cứ
  - Học sinh dùng thước tỉ lệ ước lượng khoảng cách với sai lệch không quá 1 km trên bản in
prerequisites:
  - Học sinh biết 4 hướng chính và đọc được số đo trên thước kẻ
  - GV in bản đồ Tỉnh Minh Họa từ Lab L14 hoặc chuẩn bị bản vẽ tay có cùng chú giải
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k25-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [bản đồ, địa hình, chú giải, thang màu độ cao, ký hiệu bản đồ, hướng bắc, thước tỉ lệ, lát cắt địa hình, địa lý lớp 6, L14, vùng tưởng tượng]
assessment:
  rubric:
    - criterion: Đọc chú giải trước khi kết luận
      levels:
        - "Đoán nghĩa màu theo thói quen, không nhìn chú giải"
        - "Nhìn chú giải nhưng chỉ dựa vào màu"
        - "Đọc cả màu và ký hiệu, nói được khoảng độ cao"
        - "Như mức 2, tự phát hiện chỗ bản đồ thiếu chú giải hoặc đơn vị"
    - criterion: Hướng và khoảng cách có căn cứ
      levels:
        - "Nói hướng theo vị trí trái/phải trên giấy"
        - "Đúng hướng chính nhưng không nêu căn cứ"
        - "Đúng hướng, chỉ vào mũi tên bắc; ước lượng khoảng cách bằng thước tỉ lệ"
        - "Như mức 2, kiểm tra lại bằng cách xoay bản đồ và giải thích cho bạn"
  questions:
    - q: Trên bản đồ Tỉnh Minh Họa, xã Đồi Chè nằm trong vùng nền nâu nhạt có chấm. Độ cao của xã khoảng bao nhiêu?
      options: ["Trên 1000 m", "Từ 200 đến 1000 m", "Dưới 200 m"]
      answer: 1
      explain: Chú giải ghi nền nâu nhạt có chấm là vùng đồi 200–1000 m. Phải đọc chú giải, không đoán theo màu.
    - q: Một học sinh nói "Vùng xanh lá là rừng". GV nên làm gì trước tiên?
      options: ["Nói ngay đó là đồng bằng", "Hỏi em chú giải ghi màu xanh nhạt là gì", "Cho em chép lại chú giải 3 lần"]
      answer: 1
      explain: Em cần tự tìm căn cứ trong chú giải. Trên bản đồ địa hình, màu biểu thị độ cao chứ không phải lớp phủ thực vật.
    - q: Thước tỉ lệ dài 8 cm ứng với 10 km. Đoạn đo được 4 cm ứng với bao nhiêu km?
      options: ["4 km", "5 km", "8 km"]
      answer: 1
      explain: 4 cm là một nửa của 8 cm nên ứng với một nửa của 10 km, tức 5 km.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Địa lý THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 6A của **Trường Minh Họa** (trường giả lập) có 36 học sinh, mã `HS_DEMO_01` đến `HS_DEMO_36`. GV A phát bản đồ in của "Tỉnh Minh Họa" – một **vùng tưởng tượng** do nhóm biên soạn vẽ – và hỏi: "Xã Đồi Chè cao hay thấp? Vì sao em biết?".

Kết quả phiếu khởi động (dữ liệu giả lập):

| Câu trả lời | Số học sinh | Lý do học sinh viết |
|---|---:|---|
| Thấp, vì gần sông | 11 | "Gần sông thì thấp" |
| Cao, vì màu nâu là núi | 9 | Không đọc ký hiệu chấm |
| 200–1000 m, đọc chú giải | 10 | Chỉ vào ô chú giải nâu nhạt có chấm |
| Không trả lời | 6 | — |

Chỉ 10/36 em dựa vào chú giải. Nếu GV bỏ qua, các em sẽ tiếp tục đoán nghĩa màu theo thói quen ("xanh là cây, xanh lam là nước"). Lên lớp trên, khi gặp bản đồ có thang màu khác hoặc bản in đen trắng, các em không đọc được. Một rủi ro nữa: GV tải bản đồ trên mạng không rõ nguồn, năm, đơn vị, có thể sai địa giới. Kit này dùng vùng tưởng tượng để tránh lỗi đó.

## 2. Hiểu bản chất

**Bản đồ địa hình** dùng màu và ký hiệu để biểu thị độ cao. Mỗi màu chỉ có nghĩa khi đọc cùng **chú giải**. **Thước tỉ lệ** cho biết một đoạn trên giấy ứng với bao nhiêu km ngoài thực tế. **Mũi tên chỉ hướng bắc** là căn cứ để nói hướng, không phải mép trên tờ giấy.

Ẩn dụ đời thường: chú giải giống bảng giá ở chợ. Nhìn rổ cam không biết giá, phải nhìn tấm bảng. Màu trên bản đồ cũng vậy.

Ví dụ đúng: "Xã Đồi Chè ở vùng nâu nhạt có chấm, chú giải ghi 200–1000 m, nên xã ở vùng đồi."

Phản ví dụ: "Vùng xanh lá là rừng nên thấp." Trên bản đồ này màu xanh nhạt là đồng bằng dưới 200 m; bản đồ không nói gì về rừng. Hoặc: "Hồ Sen ở dưới nên ở phía tây" – sai vì đọc theo trái/phải trên giấy.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Chú giải | Bảng giải thích màu, ký hiệu | Tên bản đồ |
| Thang màu độ cao | Mỗi màu ứng với một khoảng độ cao | Màu thật của mặt đất |
| Ký hiệu | Hình nhỏ (▲, ∴, ■, ●) kèm màu | Hình trang trí |
| Thước tỉ lệ | Đoạn thẳng ghi km để đo khoảng cách | Số trang, số ô lưới |
| Lát cắt địa hình | Hình nhìn ngang độ cao dọc một đường | Ảnh chụp từ trên cao |

**Yêu cầu cần đạt** bài hướng tới: đọc được chú giải, xác định được hướng và tính được khoảng cách dựa vào tỉ lệ trên bản đồ. Đây là cách diễn đạt của nhóm biên soạn; GV đối chiếu nguyên văn phần Địa lý lớp 6 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và SGK trường dùng. Bài không gán mã.

Khung 4C:

| Bước | Trong tiết | Minh chứng hiểu |
|---|---|---|
| Context – Bối cảnh | Đoàn học sinh dự định đi bộ từ thị trấn Minh Tâm lên Đỉnh Núi Mây | Kể tên điểm đi, điểm đến |
| Challenge – Thử thách | "Đường lên đỉnh qua những vùng cao bao nhiêu? Đi theo hướng nào?" | Phiếu dự đoán |
| Concept – Khái niệm | Đọc chú giải, mũi tên bắc, thước tỉ lệ; đối chiếu lát cắt | Chỉ vào ô chú giải khi trả lời |
| Conclusion – Kết luận | Nói được "màu + ký hiệu + chú giải = độ cao" | Phiếu ra cửa một câu có căn cứ |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy cách đọc ngôn ngữ của bản đồ, không dạy thuộc lòng địa danh. Dấu hiệu GV làm đúng: mọi câu trả lời phải kèm căn cứ ("chú giải ghi…"); bản đồ ghi rõ vùng tưởng tượng, đơn vị, năm; phần tô có ký hiệu, in đen trắng vẫn đọc được. Dấu hiệu chưa đúng: GV dùng bản đồ tải mạng không nguồn, hỏi "màu này là gì?" rồi tự trả lời, đánh giá bằng số câu bấm đúng trên máy.

Ba câu hỏi trao đổi với GV:

1. "Em nào lúc đầu đoán theo màu, sau đó đổi cách đọc? Em ấy nói gì?"
2. "Bản đồ thầy cô dùng có ghi nguồn, năm, đơn vị chưa?"
3. "Nếu in đen trắng, học sinh còn phân biệt được các vùng không?"

## 3. Quan sát trực quan

Quan sát: đường gấp khúc là độ cao dọc đường đi từ Đỉnh Núi Mây ra bờ biển. Dải màu bên dưới đổi màu và ký hiệu ở đúng chỗ nào? Chỗ đó trùng với vạch 1000 m và 200 m không?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k25cb-fig1-t k25cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k25cb-fig1-t">Lát cắt địa hình Tỉnh Minh Họa từ Đỉnh Núi Mây ra bờ biển</title>
  <desc id="k25cb-fig1-d">Trục ngang là khoảng cách từ 0 đến 34 km, trục đứng là độ cao từ 0 đến 1400 m. Đường độ cao bắt đầu ở 1250 m tại Đỉnh Núi Mây, xuống 1000 m ở km 4, 600 m ở km 12, 200 m ở km 18, 80 m ở km 24, khoảng 60 m tại thị trấn Minh Tâm ở km 26 và 0 m ở bờ biển km 34. Hai vạch đứt đánh dấu 1000 m và 200 m. Dải chú giải bên dưới: từ km 0 đến 4 là núi trên 1000 m, ký hiệu tam giác; từ km 4 đến 18 là đồi 200 đến 1000 m, ký hiệu chấm; từ km 18 đến 34 là đồng bằng dưới 200 m, nền trơn.</desc>
  <defs><pattern id="k25cb-dot" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#ead7ae"/><circle cx="3" cy="3" r="1.4" fill="#7a5a2e"/><circle cx="8" cy="8" r="1.4" fill="#7a5a2e"/></pattern></defs>
  <style>.k25cb-t{font:12px system-ui,sans-serif;fill:#10233f}.k25cb-b{font:700 13px system-ui,sans-serif;fill:#10233f}</style>
  <line x1="80" y1="40" x2="80" y2="240" stroke="#10233f"/><line x1="80" y1="240" x2="680" y2="240" stroke="#10233f"/>
  <text x="72" y="244" text-anchor="end" class="k25cb-t">0</text><text x="72" y="215" text-anchor="end" class="k25cb-t">200</text><text x="72" y="158" text-anchor="end" class="k25cb-t">600</text><text x="72" y="101" text-anchor="end" class="k25cb-t">1000</text><text x="72" y="44" text-anchor="end" class="k25cb-t">1400</text>
  <text x="8" y="30" class="k25cb-t">Độ cao (m)</text>
  <line x1="80" y1="97.1" x2="680" y2="97.1" stroke="#a33" stroke-dasharray="6 4"/><text x="684" y="101" class="k25cb-t">1000</text>
  <line x1="80" y1="211.4" x2="680" y2="211.4" stroke="#a33" stroke-dasharray="6 4"/><text x="684" y="215" class="k25cb-t">200</text>
  <path d="M80,240 L80,61.4 L150.6,97.1 L291.8,154.3 L397.6,211.4 L503.5,228.6 L609.4,237.1 L680,240 Z" fill="#e9eef3" stroke="#10233f" stroke-width="2.5"/>
  <circle cx="80" cy="61.4" r="4" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="90" y="58" class="k25cb-b">Đỉnh Núi Mây 1250 m</text>
  <rect x="534" y="227" width="9" height="9" fill="#10233f"/><text x="548" y="222" class="k25cb-t">TT. Minh Tâm ≈ 60 m</text>
  <text x="640" y="232" class="k25cb-t">bờ biển</text>
  <rect x="80" y="252" width="70.6" height="20" fill="#b5835a" stroke="#10233f"/><text x="108" y="267" class="k25cb-t">▲▲</text>
  <rect x="150.6" y="252" width="247" height="20" fill="url(#k25cb-dot)" stroke="#10233f"/>
  <rect x="397.6" y="252" width="282.4" height="20" fill="#dcefd2" stroke="#10233f"/>
  <text x="80" y="288" class="k25cb-t">km 0</text><text x="140" y="288" class="k25cb-t">4</text><text x="390" y="288" class="k25cb-t">18</text><text x="650" y="288" class="k25cb-t">34 km</text>
  <text x="200" y="266" class="k25cb-b">Đồi 200–1000 m (∴)</text><text x="460" y="266" class="k25cb-b">Đồng bằng &lt; 200 m (nền trơn)</text>
</svg>
<figcaption>Hình 1. Lát cắt giản lược dọc đường từ Đỉnh Núi Mây ra biển, Tỉnh Minh Họa (vùng tưởng tượng; minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Dải chú giải đổi đúng tại km 4 (đường độ cao cắt vạch 1000 m) và km 18 (cắt vạch 200 m). Mỗi vùng có màu kèm ký hiệu nên bản in đen trắng vẫn phân biệt được. GV hỏi: "Thị trấn Minh Tâm thuộc vùng nào? Nhìn vào đâu để biết?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bản đồ in, thước, dây | Học sinh đo, tô, ghi căn cứ trên giấy | Không cần mạng | GV phải tự vẽ hoặc in | **Mặc định** |
| AI chat (cho GV) | Gợi ý câu hỏi phân hóa, lỗi thường gặp qua prompt `p-k25-cb` | Kiểm tra trang chính thức của dịch vụ | Có thể bịa độ cao, địa danh thật, mô tả bản đồ sai | Cần thêm câu hỏi cho nhóm khá |
| AI Agent | Tạo nhiều phiên bản phiếu từ một bản đồ mẫu | Cần môi trường được phép | Phải kiểm từng đáp án; không tự gửi | Tổ cần đề luyện nhiều mã |
| Nền tảng sẵn có: Lab L14 | Phần Bản đồ: 4 câu hỏi hướng, độ cao, dòng sông, có giải thích | Trình duyệt, không gửi dữ liệu | Cần màn hình chung | Lớp có máy chiếu |

AI không vẽ bản đồ cho học sinh dùng. Học sinh không cần vào AI.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước 1 ngày).** In bản đồ Tỉnh Minh Họa (mỗi cặp 1 tờ A4), in Hình 1, phát thước kẻ. Lỗi thường gặp: máy in thu nhỏ "vừa trang" làm thước tỉ lệ ngắn đi. Cách sửa: luôn đo theo thước tỉ lệ in trên chính tờ đó, không theo số cm cố định.

**Bước 2. Mở Lab L14, phần Bản đồ.** Đọc khung "Vùng tưởng tượng", chú giải và bảng Tên – Năm – Đơn vị – Giấy phép. Tự làm 4 câu, bấm **Kiểm tra câu trả lời**, đọc giải thích. Bấm **Làm lại hoạt động 2** trước giờ dạy. Lỗi thường gặp: chiếu bản đồ khi màn hình nhòe màu; khi đó cho học sinh đọc ký hiệu ▲, ∴.

**Bước 3. Prompt `p-k25-cb` (tùy chọn).** Điền lớp, thời lượng, mô tả chú giải. Không nhập tên học sinh. Loại bỏ mọi câu AI nêu địa danh, độ cao có thật.

**Bước 4. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Kể kế hoạch đi bộ Minh Tâm → Đỉnh Núi Mây | Tìm hai điểm trên bản đồ |
| 5–10 | Challenge | Hỏi vùng độ cao, hướng đi; không chữa | Ghi dự đoán, giơ phiếu |
| 10–20 | Concept | Hướng dẫn đọc chú giải: màu → ký hiệu → khoảng độ cao | Cặp đôi chỉ ô chú giải cho 3 địa điểm |
| 20–27 | Concept | Chiếu Lab L14 phần Bản đồ, làm câu 1 và 3; hỏi "căn cứ ở đâu?" | Trả lời, giải thích bằng mũi tên bắc |
| 27–32 | Concept | Phát Hình 1; hỏi chỗ đổi vùng | Đánh dấu km 4 và km 18 |
| 32–40 | Luyện tập | Đi quanh lớp, ghi câu nói của học sinh | Làm phiếu bài 1–4 |
| 40–45 | Conclusion | Mời 2 em có dự đoán sai lúc đầu giải thích lại | Phiếu ra cửa |

Lỗi khi dạy: GV tự xoay bản đồ cho học sinh. Hãy để em tự đặt mũi tên bắc hướng lên rồi nói lại hướng.

**Bước 5. Storyboard video 50 giây** (quay tay và tờ bản đồ, không quay mặt học sinh):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Bản đồ Tỉnh Minh Họa, góc ghi "vùng tưởng tượng" | "Bản đồ có ngôn ngữ riêng." |
| 2 | Ngón tay chỉ ô chú giải ▲ | "Màu nâu đậm có tam giác: trên 1000 m." |
| 3 | Ngón tay chỉ mũi tên B | "Hướng bắc theo mũi tên, không theo mép giấy." |
| 4 | Thước đặt cạnh thước tỉ lệ | "Đo trên thước tỉ lệ rồi mới đổi ra km." |
| 5 | Hình 1, bút đánh dấu km 18 | "Qua vạch 200 m là vào đồng bằng." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: (1) Lab L14 phần Bản đồ, ghi đáp án 4 câu; (2) trên bản in, đo Minh Tâm – Hồ Sen bằng thước tỉ lệ; (3) điền prompt `p-k25-cb` với *lop* = 6, *thoi_luong* = 45 phút, so câu hỏi AI với phiếu dưới.

**Phiếu học tập – Đọc bản đồ Tỉnh Minh Họa** (in A4 đen trắng được; vùng tưởng tượng, dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Cặp: ……

Bài 1. Điền vùng độ cao và ký hiệu căn cứ: Đỉnh Núi Mây …… (ký hiệu ……); Xã Đồi Chè …… (……); Thị trấn Minh Tâm …… (……).

Bài 2. Xã Hồ Sen ở hướng nào so với thị trấn Minh Tâm? Đỉnh Núi Mây ở hướng nào so với thị trấn? Căn cứ: ……

Bài 3. Đo khoảng cách Minh Tâm – Hồ Sen trên bản in, đổi ra km bằng thước tỉ lệ (0 – 5 – 10 km). Ghi phép tính.

Bài 4. Bạn `HS_DEMO_14` viết: "Sông Ngân chảy từ biển lên núi vì sông vẽ từ phải sang trái." Khoanh **Đúng** / **Sai**, sửa lại bằng một câu có căn cứ.

Bài 5 (Hình 1). Đường đi cắt vạch 200 m ở km mấy? Từ km đó ra biển là vùng gì?

Phiếu ra cửa: "Muốn biết một vùng cao bao nhiêu, em nhìn …… và ……".

## 7. Kiểm tra sản phẩm

| Bài | Đáp án | Căn cứ học sinh cần nêu |
|---|---|---|
| 1 | Núi trên 1000 m (▲); đồi 200–1000 m (∴); đồng bằng dưới 200 m (nền trơn, ■ là ký hiệu thị trấn) | Ô chú giải tương ứng |
| 2 | Hồ Sen ở phía nam; Đỉnh Núi Mây ở phía tây bắc | Mũi tên B chỉ lên trên |
| 3 | Khoảng 12 km (chấp nhận 11–13 km) | Đoạn đo dài hơn thước 10 km một chút |
| 4 | Sai. Sông chảy từ vùng núi tây bắc xuống đông nam, đổ ra biển | Nước chảy từ nơi cao xuống nơi thấp |
| 5 | Km 18; đồng bằng dưới 200 m | Dải chú giải đổi sang nền trơn |

Đáp án Lab L14 phần Bản đồ: câu 1 Nam; câu 2 vùng núi tây bắc; câu 3 từ tây bắc xuống đông nam; câu 4 từ 200 đến 1000 m.

Lỗi thường gặp và cách hỗ trợ:

- Đoán theo màu đời thường: che màu, chỉ cho xem ký hiệu, hỏi "chú giải nói gì?".
- Nói hướng theo trái/phải: cho em đặt bút chì dọc mũi tên B rồi xoay tay.
- Đo bằng số cm cố định trong khi bản in bị thu nhỏ: đo lại theo thước tỉ lệ in trên tờ.
- Nhầm ■ (thị trấn) với vùng độ cao: nhắc ký hiệu điểm khác ký hiệu vùng.

Checklist GV:

- [ ] Bản đồ ghi rõ "vùng tưởng tượng", có tên, năm, đơn vị, giấy phép.
- [ ] Chú giải có màu kèm ký hiệu; đã thử in đen trắng.
- [ ] Không dùng bản đồ tải mạng không rõ nguồn, không vẽ địa giới thật.
- [ ] Đáp án AI (nếu có) đã đối chiếu Lab L14 và bản in.

Ca kiểm thử Lab L14 phần Bản đồ:

| Đầu vào | Kết quả đúng |
|---|---|
| Câu 1 chọn "Bắc" | Báo chưa đúng, giải thích mũi tên B |
| Câu 3 chọn "đông nam lên tây bắc" | Báo nước không chảy từ biển lên núi |
| Bỏ trống câu 2, bấm kiểm tra | Báo "Chưa chọn phương án" |
| Bấm Làm lại hoạt động 2 | Xóa lựa chọn, giữ các hoạt động khác |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: học sinh tự vẽ lát cắt Minh Tâm → Đồi Chè trên giấy kẻ ô, dùng thang 1 ô = 100 m, rồi đổi phiếu cho bạn kiểm tra chỗ đổi vùng. Nhóm khá thiết kế chú giải cho bản đồ "Xã Minh Họa" do em tự tưởng tượng, bắt buộc mỗi màu có một ký hiệu.

Phương án ngoại tuyến (không điện, không máy chiếu): dùng bản in và bản đồ vẽ phấn trên bảng, chú giải bằng ký hiệu. Lớp đông: chia nhóm 4, mỗi nhóm một "trạm" (độ cao, hướng, khoảng cách, sông), xoay vòng 5 phút một trạm.

Nhận xét học sinh nêu điều em làm được và gợi ý tiếp: "`HS_DEMO_22` đã chỉ vào ô chú giải khi trả lời. Lần sau em đo lại bằng thước tỉ lệ trước khi ghi km." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức điểm. AI không chấm, không xếp loại.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Lịch sử và Địa lý (GV tự thao tác):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng phiếu khởi động mục 1 | "Vì sao 11 em chọn 'thấp vì gần sông'?" |
| 5–15 | TTCM dạy mẫu Context, Challenge; GV đóng vai học sinh | "Lúc nào GV mới được nói đáp án?" |
| 15–25 | Từng GV làm Lab L14 phần Bản đồ và 3 ca kiểm thử mục 7 | "Lab báo gì khi bỏ trống câu?" |
| 25–35 | GV in thử đen trắng, kiểm bằng checklist mục 7 | "Vùng đồi còn nhận ra không?" |
| 35–45 | Cặp GV đổi phiếu, góp ý một điểm; chọn lịch dự giờ chéo | "Dự giờ ghi lại câu nói nào của học sinh?" |

Bản 15 phút: chỉ làm phút 0–5 và 15–25, GV tự in thử ở nhà. Đồng đẳng: người dự ghi 3 câu học sinh nói có chữ "chú giải" hoặc "tỉ lệ". Hỗ trợ 1:1: GV chưa quen máy chỉ dùng bản in; TTCM ngồi cạnh khi GV mở lab lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ quan sát tiêu chí "Đọc chú giải trước khi kết luận", không đếm số câu đúng trên máy.

Minh chứng: **P5** – prompt `p-k25-cb` đã điền và phần GV sửa; **P7** – phiếu dự giờ ghi câu nói học sinh, ảnh phiếu ra cửa đã che mã.

Tiếp theo: tiết sau dùng cùng cách đọc chú giải cho bản đồ trong SGK (GV kiểm tra nguồn, năm, đơn vị của bản đồ SGK); tổ ghi số học sinh nêu được căn cứ ở đầu và cuối chủ đề.
