---
id: kit-k36-nang-cao
kind: kit
code: K36
title: Xác suất và tần suất qua mô phỏng tung hai xúc xắc – vì sao tổng 7 hay gặp nhất
summary: "HS lớp 10 hay cho rằng 11 tổng điểm của hai xúc xắc đều có khả năng như nhau, hoặc thấy nhóm mình tung lệch lý thuyết thì cho là lý thuyết sai. Kit cho cả lớp tung 360 lần, gộp dữ liệu, mô phỏng thêm bằng bảng tính và so tần suất với xác suất 6/36."
levels: [THPT]
grades: ["10"]
subject: Toán
topic: Không gian mẫu, xác suất cổ điển, tần suất thực nghiệm và biểu đồ tần số khi tung hai xúc xắc
pedagogicalProblem: "HS liệt kê không gian mẫu thiếu (coi (3; 4) và (4; 3) là một), tin 11 tổng đồng khả năng, mắc ngụy biện con bạc và kết luận lý thuyết sai từ một mẫu nhỏ."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS lập bảng 36 kết quả đồng khả năng và tính đúng P(tổng 7) = 6/36 = 1/6, P(tổng 2) = 1/36
  - "HS tính tần suất từ dữ liệu lớp (360 lần) và so với xác suất, giải thích chênh lệch bằng cỡ mẫu"
  - HS nhận ra và bác bỏ được ngụy biện con bạc bằng một câu có lý do
prerequisites:
  - HS biết quy tắc nhân, đã học khái niệm biến cố
  - GV có 20 xúc xắc (2 con mỗi nhóm) hoặc thẻ số 1–6 thay thế
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k36-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [xác suất, tần suất, mô phỏng, xúc xắc, không gian mẫu, toán 10, thống kê]
assessment:
  rubric:
    - criterion: Không gian mẫu và xác suất
      levels:
        - "Coi 11 tổng đồng khả năng, P(7) = 1/11"
        - "Lập bảng nhưng thiếu cặp đảo (21 kết quả)"
        - "Đủ 36 kết quả, tính đúng P(7), P(2), P(tổng ≥ 10)"
        - "Như mức 2, giải thích vì sao bảng phải phân biệt hai con"
    - criterion: Diễn giải tần suất
      levels:
        - "Kết luận lý thuyết sai vì nhóm lệch"
        - "So số nhưng không nói đến cỡ mẫu"
        - "Nêu dữ liệu lớp gần xác suất hơn dữ liệu nhóm vì mẫu lớn hơn"
        - "Như mức 2, bác bỏ được ngụy biện con bạc"
  questions:
    - q: Xác suất tổng hai xúc xắc bằng 7 là
      options:
        - "1/11"
        - "6/36 = 1/6"
        - "7/36"
      answer: 1
      explain: "36 kết quả đồng khả năng; tổng 7 có 6 cặp (1;6), (2;5), (3;4), (4;3), (5;2), (6;1)."
    - q: Nhóm tung 36 lần chỉ được 4 lần tổng 7. Kết luận đúng là
      options:
        - "Xác suất 1/6 sai"
        - "Mẫu 36 lần nhỏ nên tần suất dao động; gộp nhiều lần hơn mới so được"
        - "Xúc xắc của nhóm chắc chắn hỏng"
      answer: 1
      explain: "Kỳ vọng khoảng 6 lần; 4 lần vẫn có thể xảy ra. Dữ liệu cả lớp 360 lần cho 63/360 = 0,175, gần 1/6 ≈ 0,167."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 10D **Trường Minh Họa** (giả lập) chơi "đoán tổng hai xúc xắc". GV D hỏi: "Nên chọn tổng nào?". Kết quả bỏ phiếu (dữ liệu giả lập, 40 HS): 18 em nói "tổng nào cũng như nhau", 12 em chọn 12 "vì lớn nhất", 10 em chọn 7. Một em nói thêm: "Vừa ra 7 ba lần liền thì lần sau khó ra 7."

Nếu chỉ đọc công thức, HS thuộc P = n(A)/n(Ω) nhưng đếm sai n(Ω) và vẫn tin ngụy biện khi gặp trò may rủi ngoài đời.

## 2. Hiểu bản chất

**Xác suất cổ điển**: khi các kết quả đồng khả năng, P(A) = số kết quả thuận lợi : số kết quả có thể. **Tần suất** là tỉ lệ số lần A xảy ra trong n lần thử thật. Khi n lớn, tần suất thường dao động quanh xác suất; với n nhỏ, chênh lệch lớn là bình thường.

Ẩn dụ: hai cửa, mỗi cửa 6 lối, đi qua cả hai có 6 × 6 = 36 con đường; "tổng 7" có 6 đường dẫn tới, "tổng 2" chỉ có 1.

Giả thiết mô hình: xúc xắc cân đối, hai con độc lập.

| Dễ nhầm | Phân biệt |
|---|---|
| (3; 4) và (4; 3) | Hai kết quả khác nhau (con đỏ, con xanh) |
| 11 tổng | Không đồng khả năng; phải đếm trên 36 cặp |
| Tần suất và xác suất | Đo từ dữ liệu và tính từ mô hình |
| "Lâu chưa ra thì sắp ra" | Ngụy biện con bạc: các lần tung độc lập |

Ví dụ đúng: P(tổng ≥ 10) = (3 + 2 + 1) : 36 = 1/6. Phản ví dụ: "P(tổng 12) = 1/11 vì có 11 tổng."

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): tính xác suất cổ điển bằng cách lập không gian mẫu, nhận biết mối liên hệ giữa tần suất thực nghiệm và xác suất. GV đối chiếu nguyên văn yêu cầu cần đạt môn Toán lớp 10 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C: **Context** – trò đoán tổng hai xúc xắc; **Challenge** – "Nên đặt vào tổng nào? Kiểm chứng thế nào?"; **Concept** – tung thật, gộp dữ liệu lớp, lập bảng 36 ô, mô phỏng bảng tính; **Conclusion** – P(7) = 1/6, tần suất lớp 0,175, cỡ mẫu lớn thì gần xác suất hơn.

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS phân biệt "điều mô hình dự đoán" với "điều dữ liệu cho thấy", hiểu vì sao mẫu nhỏ dễ đánh lừa. GV làm đúng: HS tung thật, ghi dữ liệu trước khi học công thức; lớp gộp dữ liệu; GV hỏi "vì sao nhóm em lệch?". Chưa đúng: chỉ giải trên giấy; bỏ dữ liệu nhóm lệch; khuyến khích áp dụng vào cá cược.

Ba câu hỏi trao đổi với GV:
1. "Nhóm nào lệch nhiều nhất, lớp giải thích thế nào?"
2. "Cuối giờ còn bao nhiêu em nói 11 tổng như nhau?"
3. "Mô phỏng bảng tính có thay được tung thật không?"

## 3. Quan sát trực quan

Quan sát: cột nét đứt (kỳ vọng) và cột đặc (dữ liệu lớp) cao nhất ở tổng nào? Tổng nào lệch nhiều nhất?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k36nc-fig1-t k36nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k36nc-fig1-t">Tần số tổng hai xúc xắc: kỳ vọng và dữ liệu lớp 360 lần</title>
  <desc id="k36nc-fig1-d">Cột ghép cho tổng 2 đến 12. Cột nét đứt, kỳ vọng trong 360 lần: 10, 20, 30, 40, 50, 60, 50, 40, 30, 20, 10. Cột đặc, dữ liệu lớp giả lập: 9, 22, 28, 41, 47, 63, 52, 37, 33, 18, 10. Cả hai cao nhất ở tổng 7.</desc>
  <style>.k36t{font:12px system-ui,sans-serif;fill:#10233f}.k36e{fill:#fff;stroke:#10233f;stroke-width:1.5;stroke-dasharray:4 3}.k36s{fill:#1f5fa8}</style>
  <line x1="60" y1="250" x2="670" y2="250" stroke="#10233f" stroke-width="2"/><line x1="60" y1="250" x2="60" y2="50" stroke="#10233f" stroke-width="2"/>
  <g class="k36t"><text x="36" y="254">0</text><text x="30" y="194">20</text><text x="30" y="134">40</text><text x="30" y="74">60</text></g>
  <g stroke="#ccc"><line x1="60" y1="190" x2="670" y2="190"/><line x1="60" y1="130" x2="670" y2="130"/><line x1="60" y1="70" x2="670" y2="70"/></g>
  <g class="k36e"><rect x="70" y="220" width="20" height="30"/><rect x="125" y="190" width="20" height="60"/><rect x="180" y="160" width="20" height="90"/><rect x="235" y="130" width="20" height="120"/><rect x="290" y="100" width="20" height="150"/><rect x="345" y="70" width="20" height="180"/><rect x="400" y="100" width="20" height="150"/><rect x="455" y="130" width="20" height="120"/><rect x="510" y="160" width="20" height="90"/><rect x="565" y="190" width="20" height="60"/><rect x="620" y="220" width="20" height="30"/></g>
  <g class="k36s"><rect x="90" y="223" width="20" height="27"/><rect x="145" y="184" width="20" height="66"/><rect x="200" y="166" width="20" height="84"/><rect x="255" y="127" width="20" height="123"/><rect x="310" y="109" width="20" height="141"/><rect x="365" y="61" width="20" height="189"/><rect x="420" y="94" width="20" height="156"/><rect x="475" y="139" width="20" height="111"/><rect x="530" y="151" width="20" height="99"/><rect x="585" y="196" width="20" height="54"/><rect x="640" y="220" width="20" height="30"/></g>
  <g class="k36t" text-anchor="middle"><text x="90" y="268">2</text><text x="145" y="268">3</text><text x="200" y="268">4</text><text x="255" y="268">5</text><text x="310" y="268">6</text><text x="365" y="268">7</text><text x="420" y="268">8</text><text x="475" y="268">9</text><text x="530" y="268">10</text><text x="585" y="268">11</text><text x="640" y="268">12</text><text x="365" y="288">Tổng hai xúc xắc</text><text x="375" y="55">63</text></g>
  <rect x="440" y="18" width="16" height="12" class="k36e"/><text x="462" y="29" class="k36t">Kỳ vọng = 360 × xác suất</text>
  <rect x="440" y="36" width="16" height="12" class="k36s"/><text x="462" y="47" class="k36t">Dữ liệu lớp (giả lập)</text>
</svg>
<figcaption>Hình 1. Kỳ vọng và tần số thực nghiệm của tổng hai xúc xắc, 10 nhóm × 36 lần = 360 lần (dữ liệu giả lập, tỉ lệ cột đúng).</figcaption>
</figure>

Hai loại cột khác nhau bằng kiểu viền và tô, không chỉ màu. Lệch lớn nhất là 3 lần (tổng 6, 7, 9, 10) – bình thường với 360 lần.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: xúc xắc thật hoặc thẻ 1–6 | Mỗi nhóm tung 36 lần, ghi bảng kiểm | Thấp, không mạng | Tốn 10–12 phút | **Mặc định**, luôn làm trước |
| AI chat (cho GV) | Prompt `p-k36-nc` soạn tình huống ngụy biện, câu phân hóa | Kiểm tra trang chính thức | Có thể đếm sai số cặp | Cần thêm bài luyện |
| AI Agent | Gộp bảng kiểm thành bảng lớp | Cần môi trường được phép | Phải kiểm tổng = 360 | Nhiều lớp |
| Nền tảng sẵn có: bảng tính | Hàm RANDBETWEEN mô phỏng 3600 lần, COUNTIF đếm | Có sẵn trên máy trường | Số giả ngẫu nhiên, đổi mỗi lần tính lại | Sau khi đã tung thật |

Trò chơi chỉ để học xác suất, không khuyến khích cá cược.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** 10 nhóm, mỗi nhóm 2 xúc xắc khác màu (đỏ, xanh) để phân biệt (3; 4) với (4; 3); thiếu xúc xắc thì bốc thẻ 1–6 có hoàn lại. Lỗi thường gặp: hai con cùng màu, HS ghi gộp. Sửa: dán chấm màu lên một con.

**Bước 2. Bảng tính mô phỏng.** Cột A, B: =RANDBETWEEN(1;6); cột C: =A2+B2; kéo xuống 3600 dòng; ô đếm: =COUNTIF(C2:C3601;7)/3600 (một số máy dùng dấu phẩy). Mỗi lần tính lại kết quả đổi, thường quanh 0,167. (Chưa chụp màn hình; tên hàm có thể khác theo phần mềm, tìm hàm "số ngẫu nhiên giữa".)

**Bước 3. Prompt `p-k36-nc` (tùy chọn).** Đếm lại số cặp AI nêu bằng bảng 6 × 6.

**Bước 4. Tiến trình 2 tiết.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–8 | Context | Kể trò đoán tổng; bỏ phiếu | Chọn tổng |
| 8–12 | Challenge | "Kiểm chứng thế nào?" | Đề xuất |
| 12–27 | Concept | Phát xúc xắc, nhắc ghi đỏ trước xanh sau | Tung 36 lần, ghi bảng kiểm |
| 27–37 | Concept | Gộp dữ liệu 10 nhóm lên bảng | Tính tần suất tổng 7 của nhóm và lớp |
| 37–55 | Concept | Giao bảng 6 × 6 | Tính P(7), P(2), P(≥ 10) |
| 55–65 | Concept | Chiếu Hình 1 | So kỳ vọng với dữ liệu |
| 65–78 | Concept | Chạy bảng tính vài lần | Ghi tần suất, nhận xét |
| 78–90 | Conclusion | Chốt; tình huống "ra 7 ba lần liền" | Phiếu ra cửa |

Lỗi khi dạy: bỏ dữ liệu nhóm lệch. Sửa: giữ hết, hỏi "vì sao lệch?".

**Bước 5. Storyboard video 60 giây** (quay tay và xúc xắc): (1) con đỏ, con xanh – "Đỏ 3 xanh 4 khác đỏ 4 xanh 3."; (2) bảng 6 × 6, đường chéo tổng 7 – "6 trên 36 ô."; (3) bảng kiểm một nhóm – "36 lần: 4 lần ra 7."; (4) dữ liệu lớp – "360 lần: 63, gần 60."; (5) "Xúc xắc không nhớ."

## 6. Thực hành có hướng dẫn

GV tự tung 36 lần trước giờ, so với mục 7.

**Phiếu học tập – Tổng hai xúc xắc** (bản in A4, dùng được khi không có máy tính)

Bài 1. Bảng kiểm 36 lần: ghi gạch cho từng tổng 2…12. Tổng số gạch phải là 36.
Bài 2. Lập bảng 6 × 6 (hàng: con đỏ, cột: con xanh), ghi tổng vào ô. Tính P(tổng 7), P(tổng 2), P(tổng ≥ 10).
Bài 3. Dữ liệu lớp (giả lập): tổng 2…12 lần lượt 9, 22, 28, 41, 47, 63, 52, 37, 33, 18, 10. Tính tần suất tổng 7 và so với xác suất. Tính số trung bình của tổng.
Bài 4. Số lần ra tổng 7 của 10 nhóm (36 lần/nhóm): 4, 9, 6, 7, 5, 8, 6, 7, 4, 7. Nhóm nào lệch nhiều nhất so với kỳ vọng 6? Vì sao dữ liệu lớp tin hơn?
Bài 5. Bạn A nói: "Vừa ra 7 ba lần liền, lần sau khó ra 7." Đúng hay sai? Giải thích.
Phiếu ra cửa: "Xác suất khác tần suất ở …"

## 7. Kiểm tra sản phẩm

| Tổng | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Số cặp (trên 36) | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |
| Kỳ vọng / 360 | 10 | 20 | 30 | 40 | 50 | 60 | 50 | 40 | 30 | 20 | 10 |
| Dữ liệu lớp | 9 | 22 | 28 | 41 | 47 | 63 | 52 | 37 | 33 | 18 | 10 |

Bài 2: P(7) = 6/36 = 1/6 ≈ 0,167; P(2) = 1/36 ≈ 0,028; P(≥ 10) = 6/36 = 1/6. Bài 3: 63/360 = 0,175; trung bình = 2521 : 360 ≈ 7,00 (lý thuyết 7). Bài 4: nhóm 2 (9 lần, lệch 3); 10 nhóm cộng lại 63 trên 360, mẫu lớn nên gần xác suất hơn. Bài 5: sai, các lần tung độc lập, lần sau vẫn có xác suất 1/6.

Lỗi thường gặp: P(7) = 1/11; bảng 21 ô; tần suất 63/36; bảng kiểm khác 36; "tần suất phải đúng bằng 1/6".

Checklist GV:
- [ ] Tổng dữ liệu lớp = 360, mỗi nhóm = 36.
- [ ] Đáp án xác suất kiểm lại bằng bảng 6 × 6.
- [ ] Biểu đồ đúng tỉ lệ, phân biệt hai loại cột không chỉ bằng màu.
- [ ] Số liệu bảng tính ghi "mỗi lần chạy khác nhau".

Ca kiểm thử bảng tính: đếm 11 tổng cộng lại = 3600; cột C không có giá trị ngoài 2–12.

## 8. Vận dụng sáng tạo

Biến thể: mỗi HS tung đồng xu 10 lần, gộp cả lớp 400 lần; vẽ tần suất mặt ngửa sau 10, 50, 100, 400 lần để thấy dao động hẹp dần. Lớp mạnh: P(tích hai xúc xắc chẵn) = 27/36 = 3/4, kiểm bằng bảng tính.

Không máy tính, không điện: bỏ bảng tính, gộp dữ liệu tung thật của nhiều lớp để có mẫu lớn hơn; mọi bài làm trên bản in. HS cần hỗ trợ: phát bảng 6 × 6 kẻ sẵn.

Đánh giá theo TT 22/2021 đã được sửa đổi bởi TT 89/2026; bài không nêu thang điểm. AI không chấm phiếu.

## 9. Hướng dẫn lại

Kịch bản 45 phút TTCM tập huấn tổ Toán:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu kết quả bỏ phiếu giả lập | "Vì sao 18 em nói tổng nào cũng như nhau?" |
| 5–15 | Mỗi cặp GV tung 36 lần | "Lệch có sao không?" |
| 15–25 | Gộp dữ liệu tổ, so Hình 1 | "Mẫu lớn thì sao?" |
| 25–35 | Cùng chạy bảng tính 3600 lần vài lần | "Vì sao mỗi lần một khác?" |
| 35–45 | Mỗi GV soạn một tình huống ngụy biện, đổi chéo | "Đã nhắc tính độc lập chưa?" |

Bản 15 phút: phút 0–15. Đồng đẳng: dự giờ chéo, ghi câu HS giải thích chênh lệch bằng cỡ mẫu. Hỗ trợ 1:1: GV chưa dùng bảng tính chỉ làm phần tung thật.

## 10. Đánh giá

GV tự đánh giá theo rubric (mức 0–3), làm 2 câu hỏi. Minh chứng: **P5** – prompt `p-k36-nc` đã điền, chỗ GV đếm lại; **P7** – ảnh bảng dữ liệu lớp, phiếu ra cửa đã che tên. Tiếp theo: mô phỏng tương tự cho biến cố hợp, giao.
