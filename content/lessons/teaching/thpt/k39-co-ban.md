---
id: kit-k39-co-ban
kind: kit
code: K39
title: "Bốc hạt đậu từ hai túi giao tử – xác suất phía sau tỉ lệ 3 : 1 và 1 : 2 : 1"
summary: "HS lớp 12 thuộc 'F2 phân li 3 : 1' nhưng tin rằng 4 cây con chắc chắn có đúng 3 trội 1 lặn và nhầm tỉ lệ kiểu gen với kiểu hình. Kit cho HS mô phỏng thụ tinh bằng hai túi hạt đậu, gộp số liệu cả lớp, đối chiếu khung Punnett và tính xác suất bằng quy tắc nhân, cộng."
levels: [THPT]
grades: ["12"]
subject: Sinh học
topic: Quy luật phân li của Mendel, lai một cặp tính trạng, khung Punnett, xác suất trong di truyền
pedagogicalProblem: "HS học thuộc tỉ lệ như con số cố định, không thấy tỉ lệ là xác suất; viết giao tử 'Aa'; nhầm 3 : 1 (kiểu hình) với 1 : 2 : 1 (kiểu gen); không biết vì sao mẫu nhỏ lệch tỉ lệ."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - "HS lập đúng khung Punnett cho phép lai Aa × Aa và đọc được tỉ lệ kiểu gen 1 : 2 : 1, kiểu hình 3 : 1"
  - "HS mô phỏng 40 lần thụ tinh bằng hai túi hạt, so số liệu nhóm và cả lớp với tỉ lệ lý thuyết, giải thích vì sao mẫu nhỏ lệch nhiều hơn"
  - "HS tính xác suất bằng quy tắc nhân và cộng, trong đó có xác suất cây hạt vàng F2 là thuần chủng (1/3)"
prerequisites:
  - HS đã học khái niệm gen, alen, giảm phân tạo giao tử
  - GV chuẩn bị hai loại hạt khác màu và khác cỡ, túi vải hoặc cốc giấy không nhìn xuyên
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k39-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [di truyền, Mendel, quy luật phân li, lai một cặp tính trạng, khung Punnett, tỉ lệ 3 1, tỉ lệ 1 2 1, xác suất, kiểu gen, kiểu hình, lai phân tích, sinh học 12]
assessment:
  rubric:
    - criterion: Lập luận di truyền bằng khung Punnett
      levels:
        - "Viết giao tử Aa, khung sai"
        - "Khung đúng nhưng đọc nhầm kiểu gen với kiểu hình"
        - "Khung đúng, đọc đúng 1 : 2 : 1 và 3 : 1"
        - "Như mức 2, dùng khung giải thích kết quả lai phân tích 1 : 1"
    - criterion: Hiểu tỉ lệ là xác suất
      levels:
        - "Cho rằng 4 cây con luôn là 3 trội : 1 lặn"
        - "Thấy số liệu lệch nhưng gọi là 'làm sai'"
        - "Giải thích mẫu nhỏ lệch nhiều, mẫu lớn gần lý thuyết; tính được 1/4, 1/2"
        - "Như mức 2, tính được xác suất có điều kiện 1/3 và xác suất nhiều cá thể"
  questions:
    - q: Cây F1 Aa tự thụ phấn. Xác suất một hạt F2 có kiểu gen aa là
      options:
        - "1/4"
        - "1/2"
        - "1/3"
      answer: 0
      explain: "Mỗi bên cho giao tử a với xác suất 1/2; hai sự kiện độc lập nên nhân: 1/2 × 1/2 = 1/4."
    - q: Chọn ngẫu nhiên một hạt vàng ở F2. Xác suất hạt đó thuần chủng (AA) là
      options:
        - "1/3"
        - "1/4"
        - "3/4"
      answer: 0
      explain: "Trong 3 phần hạt vàng có 1 AA và 2 Aa, nên xác suất AA trong số hạt vàng là 1/3. 1/4 là xác suất AA trong toàn bộ F2."
    - q: Một cặp Aa × Aa cho đúng 4 hạt. Nhận định đúng là
      options:
        - "Có thể không đúng 3 vàng 1 xanh; tỉ lệ 3 : 1 chỉ là xác suất, thể hiện rõ khi số lượng lớn"
        - Chắc chắn 3 vàng 1 xanh
        - Chắc chắn có ít nhất 1 hạt xanh
      answer: 0
      explain: "Mỗi hạt là một lần thụ tinh ngẫu nhiên. Xác suất cả 4 hạt đều vàng là (3/4)⁴ ≈ 0,32, không nhỏ."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: "Chuyên môn Sinh học THPT"
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 12A4 của **Trường Minh Họa** (giả lập), 40 HS. Câu hỏi khởi động của GV K: "Nhà em trồng 4 cây đậu từ hạt của một cây F1 hạt vàng (Aa). Có bao nhiêu cây cho hạt xanh?". Kết quả (dữ liệu giả lập):

| Trả lời | Số HS |
|---|---:|
| "Đúng 1 cây, vì tỉ lệ 3 : 1" | 26 |
| "Không chắc, có thể 0 đến 4 cây" | 6 |
| "2 cây, vì 1 : 2 : 1" | 5 |
| Bỏ trống | 3 |

Trong bài tập viết sơ đồ lai, 12 em viết giao tử của F1 là "Aa", 9 em ghi F2 "1 vàng : 2 vàng nhạt : 1 xanh". Hệ quả: lên bài tập phả hệ, di truyền người, HS khẳng định chắc chắn "con thứ tư sẽ mắc bệnh" và không làm được bài xác suất nhiều cá thể. Đây cũng là hiểu sai nguy hiểm khi HS nói về di truyền trong đời sống.

## 2. Hiểu bản chất

**Quy luật phân li** (mô hình Mendel): mỗi tính trạng do một cặp alen quy định; khi giảm phân tạo giao tử, hai alen của cặp phân li đồng đều về các giao tử, **mỗi giao tử chỉ mang một alen**. Khi thụ tinh, giao tử kết hợp ngẫu nhiên. Ví dụ đậu Hà Lan: A – hạt vàng, trội hoàn toàn so với a – hạt xanh.

- P thuần chủng: AA (vàng) × aa (xanh) → F1: 100% Aa (vàng).
- F1 × F1: Aa × Aa. Mỗi bên cho 1/2 A và 1/2 a. F2: 1/4 AA, 2/4 Aa, 1/4 aa → kiểu gen **1 : 2 : 1**; kiểu hình **3 vàng : 1 xanh**.

**Tỉ lệ là xác suất**: mỗi hạt F2 là một lần "bốc" ngẫu nhiên một giao tử từ mỗi bên. Quy tắc nhân (sự kiện độc lập cùng xảy ra): P(aa) = 1/2 × 1/2 = 1/4. Quy tắc cộng (các trường hợp loại trừ nhau): P(Aa) = P(A từ mẹ, a từ bố) + P(a từ mẹ, A từ bố) = 1/4 + 1/4 = 1/2. Với số lượng nhỏ, kết quả có thể lệch xa; số lượng càng lớn, tỉ lệ thu được càng gần lý thuyết. Số liệu Mendel công bố cho màu hạt thường được trích là 6022 vàng : 2001 xanh (khoảng 3,01 : 1) – GV kiểm tra trong SGK.

Ẩn dụ: tung đồng xu. Xác suất mặt sấp là 1/2, nhưng tung 4 lần có thể ra 4 lần sấp; tung 400 lần thì gần 200.

Giả thiết mô hình: trội hoàn toàn; giao tử các loại tạo ra với tỉ lệ bằng nhau, sức sống như nhau; thụ tinh ngẫu nhiên; mọi hợp tử phát triển; số lượng cá thể đủ lớn.

**Ví dụ đúng**: viết giao tử F1 là A và a, mỗi loại 1/2. **Phản ví dụ**: "4 cây thì đúng 1 cây xanh"; viết giao tử "Aa"; coi Aa là kiểu hình trung gian khi tính trạng trội hoàn toàn.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Alen | Một phiên bản của gen (A hoặc a) | Gen, tính trạng |
| Kiểu gen | Tổ hợp alen: AA, Aa, aa | Kiểu hình |
| Kiểu hình | Tính trạng biểu hiện: vàng, xanh | Kiểu gen |
| Giao tử | Mang 1 alen của mỗi cặp | Mang cả cặp alen |
| Tỉ lệ 3 : 1 | Xác suất 3/4 và 1/4 | Số đếm chắc chắn |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): trình bày được thí nghiệm và nội dung quy luật phân li; giải thích bằng sơ đồ lai, khung Punnett; vận dụng xác suất để giải bài tập di truyền. GV đối chiếu nguyên văn yêu cầu cần đạt môn Sinh học lớp 12 (phần Di truyền học – quy luật di truyền Mendel) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Bốn cây đậu trồng từ hạt của một cây F1 hạt vàng |
| Challenge – Thử thách | "Có chắc đúng 1 cây hạt xanh không?" |
| Concept – Khái niệm | Hai túi giao tử, 40 lần bốc mỗi nhóm; khung Punnett; quy tắc nhân, cộng |
| Conclusion – Kết luận | 3 : 1 và 1 : 2 : 1 là xác suất; mẫu càng lớn càng gần lý thuyết |

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS hiểu tỉ lệ di truyền là xác suất, không phải lời tiên đoán chắc chắn cho từng cá thể. Dấu hiệu GV làm đúng: mỗi nhóm bốc hạt, ghi 40 lần, rồi cả lớp gộp số; GV hỏi "vì sao nhóm em lệch mà cả lớp lại gần 3 : 1?". Dấu hiệu chưa đúng: chỉ giải bài theo mẫu; nhóm nào lệch tỉ lệ thì GV bảo "làm lại cho đúng"; HS nói "con thứ tư chắc chắn bị bệnh".

Ba câu hỏi trao đổi với GV:

1. "Sau tiết, bao nhiêu em còn tin 4 cây thì đúng 1 cây xanh?"
2. "Số gộp của lớp lệch lý thuyết bao nhiêu, HS giải thích ra sao?"
3. "Khi nói về di truyền người, thầy cô nhắc HS tránh kỳ thị, phán đoán chắc chắn thế nào?"

## 3. Quan sát trực quan

Quan sát: ô nào có ít nhất một alen A (nền sọc)? Đếm số ô nền sọc và ô viền đứt. Vì sao kiểu gen có 3 loại nhưng kiểu hình chỉ 2 loại? Mỗi ô có xác suất bao nhiêu?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k39cb-fig1-t k39cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k39cb-fig1-t">Khung Punnett phép lai Aa × Aa và tỉ lệ ở F2</title>
  <desc id="k39cb-fig1-d">Bên trái: khung Punnett 2 hàng 2 cột. Giao tử của cây F1 thứ nhất ở cột trái: A và a, mỗi loại 1/2. Giao tử của cây F1 thứ hai ở hàng trên: A và a, mỗi loại 1/2. Bốn ô: AA, Aa, Aa, aa, mỗi ô xác suất 1/4. Ba ô có alen A tô nền kẻ sọc và ghi Vàng, ô aa để trắng viền đứt ghi Xanh. Bên phải: thanh tỉ lệ kiểu gen 1 AA : 2 Aa : 1 aa và thanh tỉ lệ kiểu hình 3 vàng : 1 xanh, chia đúng theo phần tư.</desc>
  <style>.k39at{font:13px system-ui,sans-serif;fill:#10233f}.k39ab{font:700 13px system-ui,sans-serif;fill:#10233f}.k39ad{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <defs><pattern id="k39cb-hat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e6edf5"/><path d="M0 0V8" stroke="#9aa7b8" stroke-width="3"/></pattern></defs>
  <text x="210" y="30" class="k39ab" text-anchor="middle">Giao tử cây bố F1 (Aa)</text>
  <text x="22" y="170" class="k39ab" transform="rotate(-90 22 170)" text-anchor="middle">Giao tử cây mẹ F1 (Aa)</text>
  <text x="160.0" y="60" class="k39ab" text-anchor="middle">A (1/2)</text><text x="98" y="125.0" class="k39ab" text-anchor="end">A (1/2)</text>
  <text x="260.0" y="60" class="k39ab" text-anchor="middle">a (1/2)</text><text x="98" y="225.0" class="k39ab" text-anchor="end">a (1/2)</text>
  <rect x="113" y="73" width="94" height="94" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="160.0" y="115" class="k39ab" text-anchor="middle" style="font-size:20px">AA</text><text x="160.0" y="138" class="k39at" text-anchor="middle">Vàng · 1/4</text>
  <rect x="213" y="73" width="94" height="94" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="260.0" y="115" class="k39ab" text-anchor="middle" style="font-size:20px">Aa</text><text x="260.0" y="138" class="k39at" text-anchor="middle">Vàng · 1/4</text>
  <rect x="113" y="173" width="94" height="94" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="160.0" y="215" class="k39ab" text-anchor="middle" style="font-size:20px">Aa</text><text x="160.0" y="238" class="k39at" text-anchor="middle">Vàng · 1/4</text>
  <rect x="213" y="173" width="94" height="94" fill="#fff" stroke="#10233f" stroke-width="2" stroke-dasharray="6 4"/><text x="260.0" y="215" class="k39ab" text-anchor="middle" style="font-size:20px">aa</text><text x="260.0" y="238" class="k39at" text-anchor="middle">Xanh · 1/4</text>
  <text x="380" y="88" class="k39ab">Kiểu gen F2: 1 AA : 2 Aa : 1 aa</text>
  <rect x="380" y="100" width="75" height="40" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="417.5" y="125" class="k39ab" text-anchor="middle">AA 1/4</text>
  <rect x="455" y="100" width="150" height="40" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="530" y="125" class="k39ab" text-anchor="middle">Aa 2/4</text>
  <rect x="605" y="100" width="75" height="40" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="642.5" y="125" class="k39ab" text-anchor="middle">aa 1/4</text>
  <text x="380" y="178" class="k39ab">Kiểu hình F2: 3 vàng : 1 xanh</text>
  <rect x="380" y="190" width="225.0" height="40" fill="url(#k39cb-hat)" stroke="#10233f" stroke-width="2"/><text x="492.5" y="215" class="k39ab" text-anchor="middle">Vàng 3/4</text>
  <rect x="605.0" y="190" width="75.0" height="40" fill="#fff" stroke="#10233f" stroke-width="2" stroke-dasharray="6 4"/><text x="642.5" y="215" class="k39ab" text-anchor="middle">Xanh 1/4</text>
  <text x="20" y="292" class="k39at">A: hạt vàng (trội hoàn toàn), a: hạt xanh. Nền sọc: có ít nhất một A. Viền đứt: aa.</text>
</svg>
<figcaption>Hình 1. Khung Punnett phép lai Aa × Aa; mỗi ô xác suất 1/4; tỉ lệ kiểu gen 1 : 2 : 1, kiểu hình 3 : 1 (minh họa nguyên bản).</figcaption>
</figure>

Hai ô Aa nằm ở hai vị trí khác nhau: A từ cây mẹ – a từ cây bố, và ngược lại. Đó là lý do có hệ số 2 (quy tắc cộng). Kiểu hình phân biệt bằng nền sọc và viền đứt, không chỉ bằng màu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: hai túi hạt đậu | Bốc ngẫu nhiên mô phỏng thụ tinh, ghi bảng | Rất rẻ, có ở nhà bếp | Phải trả hạt lại túi sau mỗi lần bốc | **Bắt buộc có** – HS cảm nhận được tính ngẫu nhiên |
| Đồng xu (hai đồng/nhóm) | Sấp = A, ngửa = a | Không tốn tiền | Dễ nhầm quy ước | Khi thiếu hạt |
| AI chat (cho GV) | Prompt `p-k39-cb` soạn bài tập xác suất, đáp án, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể tính sai xác suất có điều kiện, bịa số liệu thí nghiệm | Khi cần bài tập phân hóa |
| Nền tảng sẵn có: bảng tính có hàm ngẫu nhiên | Mô phỏng 1000 lần thụ tinh | Có sẵn trên máy tính | HS chỉ nhìn số, mất cảm nhận | Sau khi đã bốc hạt thật, để thấy mẫu lớn |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (10 nhóm × 4 HS).** Mỗi nhóm hai túi vải hoặc cốc giấy dán nhãn "giao tử cây mẹ F1" và "giao tử cây bố F1". Mỗi túi: 10 hạt đậu đen (alen A) và 10 hạt đậu trắng (alen a). Nên chọn hai loại hạt khác cả màu và cỡ (ví dụ đậu đen và hạt ngô) để HS khó phân biệt màu vẫn làm được. Lỗi thường gặp: túi có số hạt hai loại không bằng nhau. Cách sửa: đếm lại trước khi bốc, ghi "10 + 10" lên nhãn.

**Bước 2. Quy tắc bốc.** Một HS nhắm mắt bốc 1 hạt từ mỗi túi, đọc to tổ hợp (AA, Aa, aa), một HS ghi vạch, rồi **trả hai hạt về đúng túi**, lắc đều. Mỗi nhóm 40 lần, đổi vai sau 10 lần. Lỗi thường gặp: không trả hạt, các lần sau không còn xác suất 1/2. Cách sửa: hỏi "nếu không trả lại, sau 10 lần bốc túi còn bao nhiêu hạt A?".

**Bước 3. An toàn và vệ sinh.** Không cho hạt vào miệng, mũi; dùng hạt khô sạch; thu hồi hạt sau tiết. Lớp có HS dị ứng loại hạt nào thì thay bằng cúc áo hai cỡ.

**Bước 4. Gộp số liệu.** Bảng lớp có 10 hàng (nhóm) và cột AA, Aa, aa, vàng, xanh. Mỗi nhóm lên ghi số, cả lớp tính tổng và tỉ lệ.

**Bước 5. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Nêu câu chuyện 4 cây đậu | Trả lời phiếu khởi động |
| 5–8 | Challenge | Hỏi "có chắc 1 cây xanh?" | Ghi dự đoán |
| 8–13 | Concept | Ôn: giao tử mang 1 alen | Viết giao tử của P, F1 |
| 13–27 | Concept | Đi quanh nhóm, kiểm việc trả hạt | Bốc 40 lần, ghi bảng, tính tỉ lệ nhóm |
| 27–33 | Concept | Ghi bảng gộp cả lớp | So nhóm và lớp với 3 : 1, 1 : 2 : 1 |
| 33–40 | Concept | Chiếu hình 1 hoặc phát bản in | Lập khung Punnett, tính 1/4, 1/2, 1/3 |
| 40–45 | Conclusion | Chốt: tỉ lệ là xác suất | Sửa dự đoán, phiếu ra cửa |

**Bước 6. Prompt `p-k39-cb` (cho GV).** Điền tính trạng, phép lai, số lần bốc mỗi nhóm. Tự tính lại mọi xác suất; gạch số liệu AI trình bày như kết quả thí nghiệm thật.

**Bước 7. Storyboard video (khoảng 60 giây)** dùng khi lớp không làm được hoạt động bốc hạt.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Cây đậu hạt vàng và hạt xanh (vẽ tay) | "Bốn cây con: chắc chắn một cây hạt xanh?" |
| 2 | Hai túi, mỗi túi 10 đen 10 trắng | "Mỗi túi là giao tử của một cây F1 Aa." |
| 3 | Tay bốc hai hạt, trả lại túi | "Bốc một hạt mỗi túi là một lần thụ tinh." |
| 4 | Bảng nhóm lệch, bảng lớp gần 3 : 1 | "Bốn mươi lần còn lệch, bốn trăm lần gần 3 : 1 hơn." |
| 5 | Khung Punnett | "Mỗi ô một phần tư. Tỉ lệ là xác suất." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: bốc thử 40 lần, ghi kết quả của mình; điền prompt `p-k39-cb` với *lop* = 12, *tinh_trang* = màu hạt đậu Hà Lan, A vàng trội hoàn toàn so với a xanh, *phep_lai* = Aa × Aa, *so_lan_boc* = 40. So đáp án AI với mục 7.

**Phiếu học tập – Hai túi giao tử** (in A4; bản giấy dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Giao tử của cây AA: …… Giao tử của cây Aa: …… (mỗi loại xác suất ……).

Bài 2. Bảng bốc của nhóm (40 lần):

| AA | Aa | aa | Vàng (AA + Aa) | Xanh (aa) | Tỉ lệ vàng : xanh |
|---|---|---|---|---|---|
| | | | | | |

Bài 3. Bảng gộp cả lớp: AA …… Aa …… aa …… Vàng …… Xanh …… Tỉ lệ ……

Bài 4. Lập khung Punnett cho Aa × Aa. Ghi xác suất mỗi ô.

Bài 5. Tính: P(aa) = …… ; P(Aa) = …… ; trong số hạt vàng, P(AA) = …… .

Bài 6. Muốn biết một cây hạt vàng F2 là AA hay Aa, em lai với cây nào? Kết quả mỗi trường hợp?

Phiếu ra cửa: "Bốn cây con có thể không đúng 3 vàng 1 xanh vì ……"

## 7. Kiểm tra sản phẩm

Số liệu tham khảo (dữ liệu giả lập):

| | AA | Aa | aa | Vàng | Xanh | Vàng : xanh |
|---|---:|---:|---:|---:|---:|---|
| Một nhóm (40 lần) | 8 | 23 | 9 | 31 | 9 | khoảng 3,44 : 1 |
| Cả lớp (400 lần) | 96 | 205 | 99 | 301 | 99 | khoảng 3,04 : 1 |
| Lý thuyết (400 lần) | 100 | 200 | 100 | 300 | 100 | 3 : 1 |

- Bài 1: cây AA chỉ cho A; cây Aa cho A và a, mỗi loại 1/2.
- Bài 3: kiểu gen cả lớp khoảng 0,97 : 2,07 : 1, gần 1 : 2 : 1.
- Bài 4: AA, Aa, Aa, aa; mỗi ô 1/4.
- Bài 5: 1/4; 1/2; 1/3.
- Bài 6: lai phân tích với cây hạt xanh aa: AA × aa → 100% vàng; Aa × aa → 1 vàng : 1 xanh.
- Phiếu ra cửa: mỗi hạt là một sự kiện ngẫu nhiên; xác suất cả 4 hạt đều vàng là (3/4)⁴ ≈ 0,32.

Lỗi thường gặp và cách hỗ trợ:

- Viết giao tử "Aa": hỏi "giảm phân chia đôi bộ nhiễm sắc thể, giao tử nhận mấy alen của một cặp?".
- Nhóm lệch xa 3 : 1, cho là "làm sai": chỉ vào bảng gộp lớp.
- Tính P(AA trong hạt vàng) = 1/4: hỏi "ta chỉ xét những hạt nào?".
- Quên hệ số 2 của Aa: chỉ hai ô Aa trên khung.

Checklist GV:

- [ ] Hai loại hạt trong mỗi túi bằng nhau; hạt được trả lại sau mỗi lần bốc.
- [ ] Bảng số ghi "dữ liệu giả lập", không trình bày như thí nghiệm của Mendel.
- [ ] Giả thiết trội hoàn toàn, giao tử sức sống như nhau được nói rõ.
- [ ] Khi liên hệ di truyền người, không dùng ví dụ về người thật, không kỳ thị.

Ca kiểm thử (kiểm đầu ra AI):

| Đầu vào | Kết quả đúng |
|---|---|
| Aa × Aa, P(aa) | 1/4 |
| Aa × Aa, P(AA trong số trội) | 1/3 |
| Aa × aa | 1 trội : 1 lặn |
| 4 con của Aa × Aa, P(cả 4 trội) | (3/4)⁴ ≈ 0,32 |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tính trạng trội không hoàn toàn (hoa đỏ AA, hồng Aa, trắng aa) – kiểu hình F2 thành 1 : 2 : 1. HS sửa quy ước và đọc lại khung Punnett. Nhóm khá tính xác suất 2 trong 4 hạt là xanh: 6 × (1/4)² × (3/4)² = 54/256 ≈ 0,21.

Phương án ngoại tuyến, bản in: toàn bộ hoạt động không cần điện; không có hạt thì dùng đồng xu hoặc thẻ giấy A/a cắt sẵn (in khác cả chữ và hình). Không máy chiếu: phát hình 1 in đen trắng. Phân hóa: nhóm cần hỗ trợ dừng ở Bài 1–5; nhóm khá làm Bài 6 và tình huống trội không hoàn toàn.

Nhận xét theo hướng tiến bộ: "Nhóm `HS_DEMO_09`–`HS_DEMO_12` đã trả hạt sau mỗi lần bốc và giải thích được vì sao số nhóm lệch. Lần sau nhóm tính thêm tỉ lệ kiểu gen." Đánh giá HS THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Sinh:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng khởi động giả lập (mục 1) | "Vì sao 26/40 em trả lời 'đúng 1 cây'?" |
| 4–14 | Mỗi cặp GV bốc 20 lần, gộp số cả tổ | "Vì sao phải trả hạt về túi?" |
| 14–20 | So số cặp, số tổ với lý thuyết | "Mẫu bao nhiêu thì 'đủ lớn'?" |
| 20–26 | TTCM đóng vai HS tính P(AA trong hạt vàng) = 1/4; GV khác hỗ trợ | "Câu hỏi nào dẫn HS tới 1/3?" |
| 26–30 | Thống nhất phiếu dự giờ: HS có nói "tỉ lệ là xác suất" kèm số liệu không | "Không đánh giá nhóm qua việc số liệu 'đẹp'. Vậy qua gì?" |

Bản 15 phút: phút 0–4, 4–14 (bốc 10 lần), 26–30. Bản 45 phút: thêm 15 phút dùng prompt `p-k39-cb` và kiểm bằng ca kiểm thử mục 7. Hoạt động đồng đẳng: dự giờ chéo, ghi một câu HS giải thích độ lệch. Hỗ trợ 1:1: TTCM cùng GV chuẩn bị túi hạt và thử bảng gộp trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Hiểu tỉ lệ là xác suất".

Minh chứng nộp: **P5** – prompt `p-k39-cb` đã điền, ghi chú phần xác suất đã sửa; **P7** – phiếu dự giờ, ảnh bảng gộp của lớp (không có mặt HS).

Hành động tiếp theo: dùng cùng hai túi (thêm cặp alen B, b) cho lai hai cặp tính trạng 9 : 3 : 3 : 1; tổ so tỉ lệ HS trả lời đúng câu "4 cây con" ở đầu và cuối chủ đề.
