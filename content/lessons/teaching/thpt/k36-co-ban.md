---
id: kit-k36-co-ban
kind: kit
code: K36
title: Đạo hàm là tốc độ tức thời – từ bảng tốc độ trung bình đến tiếp tuyến của s(t) = t²
summary: "HS lớp 11 thuộc công thức (t²)' = 2t nhưng không giải thích được đạo hàm đo cái gì. Kit cho HS tính tốc độ trung bình của viên bi s(t) = t² trên các khoảng ngày càng hẹp, thấy dãy số tiến về 2 và cát tuyến xoay thành tiếp tuyến."
levels: [THPT]
grades: ["11"]
subject: Toán
topic: Tốc độ trung bình, tốc độ tức thời và ý nghĩa hình học của đạo hàm (hệ số góc tiếp tuyến)
pedagogicalProblem: "HS coi đạo hàm là quy tắc biến đổi ký hiệu; nhầm tốc độ tức thời với s(t)/t; thay h = 0 trực tiếp vào thương sai phân rồi bế tắc với 0/0."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - HS tính đúng tốc độ trung bình của s(t) = t² trên ít nhất 5 khoảng [1; 1 + h]
  - "HS giải thích bằng bảng và hình vì sao tốc độ tức thời tại t = 1 là 2 m/s"
  - "HS viết được phương trình tiếp tuyến s = 2t − 1 và nêu hệ số góc chính là s'(1)"
prerequisites:
  - HS đã học giới hạn của hàm số ở mức giới thiệu, biết dùng máy tính cầm tay
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k36-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [đạo hàm, tốc độ tức thời, tốc độ trung bình, tiếp tuyến, cát tuyến, toán 11, s(t) = t², hệ số góc]
assessment:
  rubric:
    - criterion: Hiểu tốc độ tức thời
      levels:
        - "Lấy s(1)/1 = 1 làm tốc độ tại t = 1"
        - "Tính đúng bảng nhưng không nêu được xu hướng"
        - "Nêu dãy tiến về 2 từ hai phía và kết luận v(1) = 2 m/s"
        - "Như mức 2, rút gọn được (2 + h) và giải thích vì sao không thay h = 0 ngay"
    - criterion: Liên hệ hình học
      levels:
        - "Không vẽ hoặc vẽ đường cắt đồ thị bất kỳ"
        - "Vẽ cát tuyến đúng nhưng không nối với bảng"
        - "Giải thích cát tuyến xoay thành tiếp tuyến khi h nhỏ dần"
        - "Như mức 2, viết đúng s = 2t − 1 và kiểm bằng điểm (1; 1)"
  questions:
    - q: "Với s(t) = t² (m), tốc độ trung bình trên đoạn [1; 1,1] là"
      options:
        - "2,1 m/s"
        - "1,21 m/s"
        - "2 m/s"
      answer: 0
      explain: "(1,21 − 1) : 0,1 = 2,1. Số 1,21 là quãng đường s(1,1), không phải tốc độ."
    - q: "Tốc độ tức thời tại t = 2 s là"
      options:
        - "2 m/s, vì s(2)/2 = 2"
        - "4 m/s, vì s'(t) = 2t"
        - "3 m/s"
      answer: 1
      explain: "s(2)/2 là tốc độ trung bình trên [0; 2]. Tốc độ tức thời là s'(2) = 4."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 11A **Trường Minh Họa** (giả lập), 42 HS, vừa học công thức đạo hàm. GV C hỏi: "Viên bi lăn theo s(t) = t² mét. Tại đúng t = 1 giây bi chạy nhanh bao nhiêu?". Kết quả (dữ liệu giả lập): 17 em trả lời 1 m/s (lấy s(1)/1), 9 em trả lời 3 m/s (lấy quãng đường giây thứ hai), 11 em viết 2 m/s nhưng chỉ nói "vì (t²)' = 2t", 5 em bỏ trống.

Nếu chỉ luyện công thức, HS tính đạo hàm nhanh nhưng không biết dùng cho bài tốc độ, tiếp tuyến, tối ưu, và sang Vật lý lại nhầm vận tốc trung bình với tức thời.

## 2. Hiểu bản chất

**Tốc độ trung bình** trên [t₀; t₀ + h] là quãng đường chia thời gian: [s(t₀ + h) − s(t₀)] : h. **Tốc độ tức thời** tại t₀ là giá trị mà tốc độ trung bình tiến tới khi khoảng thời gian h nhỏ dần về 0. Giá trị đó là **đạo hàm** s'(t₀).

Ẩn dụ: camera bắn tốc độ đo xe đi qua hai vạch rất gần nhau. Hai vạch càng gần, con số càng sát "tốc độ lúc đó".

Mô hình và giả thiết: viên bi lăn trên máng nghiêng, s(t) = t² (m), t tính bằng giây, 0 ≤ t ≤ 3; bỏ qua ma sát. Đây là mô hình để học, không mô tả mọi chuyển động thật.

Ví dụ đúng: trên [1; 1,01], tốc độ TB = (1,0201 − 1) : 0,01 = 2,01 m/s. Phản ví dụ: s(1) : 1 = 1 m/s là tốc độ trung bình trên [0; 1], không phải tốc độ tại t = 1.

| Dễ nhầm | Phân biệt |
|---|---|
| s(t) và s'(t) | Quãng đường đã đi và tốc độ tại thời điểm |
| Tốc độ TB và tức thời | Trên một khoảng và tại một thời điểm |
| Cát tuyến và tiếp tuyến | Qua hai điểm của đồ thị và "chạm" tại một điểm |
| Thay h = 0 | Thương sai phân thành 0/0; phải rút gọn trước: (2h + h²) : h = 2 + h |

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): nhận biết đạo hàm qua bài toán tốc độ tức thời và ý nghĩa hình học của đạo hàm. GV đối chiếu nguyên văn yêu cầu cần đạt môn Toán lớp 11 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C: **Context** – viên bi lăn trên máng, có bảng quãng đường; **Challenge** – "Tại đúng t = 1 s bi chạy nhanh bao nhiêu?"; **Concept** – bảng tốc độ TB với h nhỏ dần từ hai phía, cát tuyến xoay thành tiếp tuyến; **Conclusion** – v(1) = s'(1) = 2 m/s = hệ số góc tiếp tuyến.

### Dành cho CBQL không chuyên môn môn này

Bản chất: đạo hàm trả lời câu hỏi "thay đổi nhanh đến mức nào ngay lúc này". Dấu hiệu GV làm đúng: HS tự lập bảng, tự thấy dãy 3; 2,5; 2,1; 2,01 tiến về 2 trước khi GV nói công thức; HS chỉ được tiếp tuyến trên hình. Dấu hiệu chưa đúng: GV đọc công thức rồi cho làm 20 bài tương tự; HS không nói được đơn vị m/s.

Ba câu hỏi trao đổi với GV:
1. "Em nào lúc đầu trả lời 1 m/s, cuối giờ em giải thích thế nào?"
2. "Vì sao không thay h = 0 ngay?"
3. "Tiết sau dùng ý tưởng này cho bài toán nào?"

## 3. Quan sát trực quan

Quan sát: đường nét đứt (cát tuyến PQ) và đường nét liền (tiếp tuyến tại P) khác nhau thế nào? Nếu Q trượt dần về P, cát tuyến xoay về đâu?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k36cb-fig1-t k36cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k36cb-fig1-t">Đồ thị s = t², cát tuyến PQ và tiếp tuyến tại P(1; 1)</title>
  <desc id="k36cb-fig1-d">Trục ngang t từ 0 đến 3 giây, trục đứng s từ 0 đến 9 mét. Đường cong s = t² đi qua (0; 0), (1; 1), (2; 4), (3; 9). Cát tuyến nét đứt qua P(1; 1) và Q(2; 4) có hệ số góc 3. Tiếp tuyến nét liền đậm tại P là s = 2t − 1, hệ số góc 2, cắt trục t tại 0,5.</desc>
  <style>.k36a{font:13px system-ui,sans-serif;fill:#10233f}.k36b{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
  <line x1="60" y1="260" x2="650" y2="260" stroke="#10233f" stroke-width="2"/><line x1="60" y1="260" x2="60" y2="20" stroke="#10233f" stroke-width="2"/>
  <text x="655" y="264" class="k36b">t (s)</text><text x="40" y="18" class="k36b">s (m)</text>
  <g class="k36a"><text x="56" y="278">0</text><text x="236" y="278">1</text><text x="416" y="278">2</text><text x="596" y="278">3</text><text x="44" y="239">1</text><text x="44" y="164">4</text><text x="44" y="39">9</text></g>
  <g stroke="#999" stroke-dasharray="3 4"><line x1="240" y1="235" x2="240" y2="260"/><line x1="60" y1="235" x2="240" y2="235"/><line x1="420" y1="160" x2="420" y2="260"/><line x1="60" y1="160" x2="420" y2="160"/><line x1="600" y1="35" x2="600" y2="260"/><line x1="60" y1="35" x2="600" y2="35"/></g>
  <path d="M60 260 Q330 260 600 35" fill="none" stroke="#1f5fa8" stroke-width="3"/>
  <line x1="180" y1="260" x2="510" y2="122.5" stroke="#a33" stroke-width="2" stroke-dasharray="8 5"/>
  <line x1="150" y1="260" x2="510" y2="160" stroke="#10233f" stroke-width="3.5"/>
  <circle cx="240" cy="235" r="6" fill="#10233f"/><circle cx="420" cy="160" r="6" fill="#fff" stroke="#a33" stroke-width="2"/>
  <text x="246" y="228" class="k36b">P(1; 1)</text><text x="428" y="152" class="k36b">Q(2; 4)</text><text x="470" y="80" class="k36b">s = t²</text>
  <text x="515" y="118" class="k36a">cát tuyến PQ (nét đứt): hệ số góc 3</text>
  <text x="515" y="168" class="k36a">tiếp tuyến tại P (nét liền):</text><text x="515" y="184" class="k36a">s = 2t − 1, hệ số góc 2</text>
</svg>
<figcaption>Hình 1. s = t² với cát tuyến PQ (tốc độ TB trên [1; 2] = 3 m/s) và tiếp tuyến tại P (tốc độ tức thời 2 m/s); minh họa nguyên bản, tọa độ đúng tỉ lệ.</figcaption>
</figure>

Hai đường phân biệt bằng kiểu nét, không chỉ màu. Thử kiểm: tiếp tuyến đi qua (0,5; 0) và (1; 1), nên hệ số góc = (1 − 0) : (1 − 0,5) = 2.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: máy tính cầm tay, giấy kẻ ô | Lập bảng, vẽ parabol theo bảng giá trị | Thấp, không mạng | Vẽ tay kém chính xác | **Mặc định** |
| AI chat (cho GV) | Prompt `p-k36-cb` gợi ý bối cảnh, câu hỏi phân hóa | Kiểm tra trang chính thức | Có thể tính sai số thập phân | Cần thêm bối cảnh |
| AI Agent | Sinh nhiều bảng cho các hàm khác nhau | Cần môi trường được phép | Phải tính kiểm từng ô | Tổ làm ngân hàng phiếu |
| Nền tảng sẵn có: Lab L13 phần Đồ thị | Vẽ đường thẳng y = ax + b: a = 3, b = −2 (cát tuyến), a = 2, b = −1 (tiếp tuyến) | Trình duyệt, không mạng | Lab chỉ vẽ hàm bậc nhất, không vẽ parabol | So hai đường thẳng trên máy chiếu |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** Phiếu (mục 6), giấy kẻ ô, máy tính cầm tay. Có thể làm máng nghiêng bằng thước nhựa và viên bi để tạo bối cảnh (chỉ minh họa, không đo số liệu). Lỗi thường gặp: dùng số liệu đo thật rồi so với t², số không khớp vì ma sát. Sửa: nói rõ đây là mô hình.

**Bước 2. Mở Lab L13, phần Đồ thị hàm số bậc nhất.** Nhập a = 3, b = −2: đường qua (1; 1) và (2; 4). Nhập a = 2, b = −1: lab báo cắt trục hoành tại (0,5; 0). Hai đường này là cát tuyến và tiếp tuyến của Hình 1. Bấm **Làm lại phần đồ thị** trước giờ dạy. (Chưa chụp màn hình trên lớp thật; nếu giao diện khác, tìm ô nhập hệ số a, b.)

**Bước 3. Prompt `p-k36-cb` (tùy chọn).** Điền hàm, điểm t₀, danh sách h. Tự tính lại mọi số trong đầu ra AI bằng máy tính cầm tay.

**Bước 4. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Thả bi trên máng; cho bảng s(t) tại t = 0; 1; 2; 3 | Đọc s = 0; 1; 4; 9 |
| 5–9 | Challenge | "Tại đúng t = 1 s, bi chạy nhanh bao nhiêu?" | Ghi dự đoán, không xóa |
| 9–22 | Concept | Giao bảng h = 1; 0,5; 0,1; 0,01; 0,001 và h âm | Tính theo cặp, nêu xu hướng |
| 22–30 | Concept | Chiếu Hình 1 và Lab L13; hỏi "Q về gần P thì sao?" | Mô tả cát tuyến xoay |
| 30–38 | Concept | Rút gọn (2h + h²) : h = 2 + h cùng lớp | Giải thích vì sao không thay h = 0 ngay |
| 38–45 | Conclusion | Chốt v(1) = s'(1) = 2 m/s; giao v(2), v(3) | Phiếu ra cửa |

Lỗi khi dạy: GV nói "đạo hàm là 2t" ngay ở phút 9. Sửa: để HS tự thấy 2 từ bảng.

**Bước 5. Storyboard video 60 giây** (hoạt hình đồ thị, không quay HS): (1) bi lăn, bảng s = 0; 1; 4; 9 – "Bi lăn nhanh dần."; (2) cát tuyến P–Q(2; 4) – "Tốc độ TB trên [1; 2] là 3 m/s."; (3) Q trượt về t = 1,5 rồi 1,1 – "2,5… 2,1…"; (4) cát tuyến trùng tiếp tuyến – "Tiến về 2 m/s."; (5) chữ s'(1) = 2 – "Đạo hàm là tốc độ ngay lúc đó."

## 6. Thực hành có hướng dẫn

GV tự điền phiếu, so đáp án mục 7, rồi nhập hai đường thẳng vào Lab L13 và đối chiếu với Hình 1.

**Phiếu học tập – Tốc độ của viên bi** (bản in A4, dùng được khi không có màn hình). Mô hình: s(t) = t² (m).

Bài 1. Điền bảng:

| h | 1 + h | s(1 + h) | Tốc độ TB = [s(1 + h) − 1] : h |
|---|---|---|---|
| 1 | | | |
| 0,5 | | | |
| 0,1 | | | |
| 0,01 | | | |
| 0,001 | | | |
| −0,1 | | | |
| −0,01 | | | |

Bài 2. Dãy tốc độ TB tiến về số nào? Viết một câu giải thích.
Bài 3. Rút gọn [(1 + h)² − 1] : h với h ≠ 0. Vì sao không thay h = 0 ngay từ đầu?
Bài 4. Vẽ s = t² trên giấy kẻ ô (0 ≤ t ≤ 3), vẽ cát tuyến qua P(1; 1), Q(2; 4) và tiếp tuyến tại P. Viết phương trình tiếp tuyến.
Bài 5. Tính tốc độ tức thời tại t = 2 s và t = 3 s.
Phiếu ra cửa: "Đạo hàm s'(1) = 2 nghĩa là …"

## 7. Kiểm tra sản phẩm

| h | s(1 + h) | Tốc độ TB (m/s) |
|---|---|---|
| 1 | 4 | 3 |
| 0,5 | 2,25 | 2,5 |
| 0,1 | 1,21 | 2,1 |
| 0,01 | 1,0201 | 2,01 |
| 0,001 | 1,002001 | 2,001 |
| −0,1 | 0,81 | 1,9 |
| −0,01 | 0,9801 | 1,99 |

Bài 2: tiến về 2 từ cả hai phía. Bài 3: [(1 + h)² − 1] : h = (2h + h²) : h = 2 + h; thay h = 0 trước khi rút gọn được 0/0, không có nghĩa. Bài 4: s = 2t − 1. Bài 5: v(2) = 4 m/s, v(3) = 6 m/s.

Lỗi thường gặp: ghi s(1 + h) vào cột tốc độ; quên trừ s(1) = 1; với h âm ra số âm vì chia sai dấu; vẽ tiếp tuyến "cắt ngang" đồ thị tại hai điểm; nói "tốc độ là 2" không có đơn vị.

Checklist GV:
- [ ] Mọi số trên phiếu và đáp án đã tính lại bằng máy tính cầm tay.
- [ ] Hình dùng đúng tỉ lệ; tiếp tuyến qua (0,5; 0) và (1; 1).
- [ ] Ghi rõ giả thiết mô hình s(t) = t², 0 ≤ t ≤ 3.
- [ ] Cát tuyến và tiếp tuyến phân biệt bằng kiểu nét khi in đen trắng.

Ca kiểm thử: Lab L13 với a = 2, b = −1 → cắt trục hoành tại (0,5; 0); a = 3, b = −2 → qua (1; 1) và (2; 4).

## 8. Vận dụng sáng tạo

Biến thể: thể tích nước trong bể V(t) = 3t² (lít), hỏi tốc độ chảy vào lúc t = 2 phút (đáp án 12 lít/phút). Lớp mạnh: so sánh tốc độ TB trên [1; 1 + h] với h > 0 và h < 0 cho s(t) = t³ (tiến về 3).

Không máy chiếu: bỏ Lab, GV vẽ Hình 1 trên bảng bằng lưới; mọi bài làm trên bản in. HS cần hỗ trợ: phát bảng đã điền sẵn cột 1 + h và s(1 + h), em chỉ tính cột cuối.

Đánh giá theo TT 22/2021 đã được sửa đổi bởi TT 89/2026; bài không nêu thang điểm. AI không chấm phiếu. Trích dẫn chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút TTCM tập huấn tổ Toán:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu kết quả giả lập mục 1 | "17 em trả lời 1 m/s đã tính gì?" |
| 5–15 | GV tự điền bảng, rút gọn 2 + h | "Vì sao cần cả h âm?" |
| 15–22 | Lab L13 hai đường thẳng, so Hình 1 | "Hệ số góc tiếp tuyến bằng gì?" |
| 22–28 | Mỗi GV soạn một bối cảnh mới (bể nước, nhiệt độ), đổi chéo kiểm số | "Đơn vị tốc độ là gì?" |
| 28–30 | Thống nhất tiêu chí dự giờ | "Quan sát HS nói gì, không đếm gì?" |

Bản 15 phút: phút 0–15. Bản 45 phút: thêm 15 phút thử prompt `p-k36-cb` và tìm số AI tính sai. Đồng đẳng: dự giờ chéo, ghi câu HS giải thích "tiến về 2". Hỗ trợ 1:1: GV chưa dùng lab chỉ cần giấy kẻ ô.

## 10. Đánh giá

GV tự đánh giá theo rubric (mức 0–3), làm 2 câu hỏi có phản hồi. Minh chứng: **P5** – prompt `p-k36-cb` đã điền, ghi chú số GV tính lại; **P7** – ảnh phiếu bảng tốc độ và phiếu ra cửa đã che tên. Tiếp theo: dùng đạo hàm để tìm thời điểm tốc độ đạt một giá trị cho trước.
