---
id: kit-k28-co-ban
kind: kit
code: K28
title: Tìm kiếm tuần tự và nhị phân – đếm đúng số bước so sánh trên dãy 16 số
summary: Học sinh lớp 7 hay tin "nhị phân lúc nào cũng nhanh hơn" và dùng nhị phân cả cho dãy chưa sắp xếp. Kit hướng dẫn GV tổ chức tiết 45 phút với 16 thẻ số úp, Lab L13 phần Thuật toán và phiếu in để học sinh tự đếm bước so sánh và nêu điều kiện dùng mỗi thuật toán.
levels: [THCS]
grades: ["7"]
subject: Tin học
topic: Thuật toán tìm kiếm tuần tự và tìm kiếm nhị phân trên dãy số
pedagogicalProblem: Học sinh học thuộc tên thuật toán nhưng không đếm đúng số bước so sánh, không nhận ra tìm nhị phân chỉ đúng khi dãy đã sắp xếp và không phải lúc nào cũng ít bước hơn tìm tuần tự.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh mô phỏng đúng từng bước tìm tuần tự và tìm nhị phân trên dãy 16 số tăng dần, ghi đúng ô được xét ở mỗi bước
  - Học sinh đếm đúng số bước so sánh, nêu được với 16 phần tử tìm tuần tự tối đa 16 bước, tìm nhị phân tối đa 5 bước
  - Học sinh chỉ ra một ví dụ tìm nhị phân cho kết luận sai khi dãy chưa sắp xếp
prerequisites:
  - Học sinh đã biết khái niệm thuật toán, đầu vào, đầu ra
  - GV mở được Lab L13 trên trình duyệt hoặc chuẩn bị bộ 16 thẻ số nếu không có máy chiếu
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k28-cb]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Tin học (cấp THCS)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THCS, đọc cùng TT 89/2026
keywords: [tìm kiếm tuần tự, tìm kiếm nhị phân, thuật toán tìm kiếm, tin học lớp 7, bước so sánh, dãy đã sắp xếp, ô giữa, Teaching Lab, L13, thẻ số, dạy học không máy tính, unplugged]
assessment:
  rubric:
    - criterion: Mô phỏng thuật toán từng bước
      levels:
        - Chỉ ghi đáp án tìm thấy hay không, không ghi bước
        - Ghi được các ô đã xét nhưng chọn sai ô giữa hoặc sai khoảng còn lại
        - Ghi đúng ô giữa, phép so sánh và khoảng còn lại ở mọi bước
        - Như mức 2 và tự kiểm lại bằng Lab L13 hoặc bằng thẻ, sửa được lỗi của bạn
    - criterion: Hiểu điều kiện và số bước
      levels:
        - Cho rằng nhị phân luôn nhanh hơn và dùng được với mọi dãy
        - Biết nhị phân cần dãy sắp xếp nhưng đếm sai số bước tối đa
        - Nêu đúng 16 và 5 bước tối đa và điều kiện dãy tăng dần
        - Như mức 2, nêu được ca tuần tự ít bước hơn (tìm 3) và giải thích vì sao
    - criterion: Tổ chức tiết học theo 4C
      levels:
        - GV giảng định nghĩa rồi cho chép
        - Có tình huống nhưng GV tự trả lời Challenge
        - Học sinh dự đoán số bước, kiểm chứng bằng thẻ rồi bằng lab
        - Như mức 2, GV dùng phiếu ra cửa để chia nhóm hỗ trợ tiết sau
  questions:
    - q: Dãy 16 số đã sắp xếp tăng dần. Tìm nhị phân cần tối đa bao nhiêu bước so sánh?
      options: ["4 bước", "5 bước", "8 bước", "16 bước"]
      answer: 1
      explain: Mỗi bước loại ít nhất một nửa khoảng còn lại, 16 → 8 → 4 → 2 → 1 nên bước thứ 5 xét ô cuối cùng. Tuần tự mới cần tối đa 16 bước.
    - q: Tìm số 3 (ở ô 0) trong dãy 3, 8, 12, …, 63 gồm 16 số. Kết luận nào đúng?
      options:
        - Nhị phân 1 bước, tuần tự 4 bước
        - Tuần tự 1 bước, nhị phân 4 bước
        - Cả hai đều 1 bước
      answer: 1
      explain: Tuần tự xét ô 0 ngay bước đầu. Nhị phân xét lần lượt ô 7, 3, 1, 0 nên cần 4 bước. Nhị phân ít bước hơn trong trường hợp xấu nhất, không phải mọi lần.
    - q: Vì sao không dùng tìm nhị phân cho dãy 27, 3, 56, 12, 44, 8, 63, 20?
      options:
        - Vì dãy có ít hơn 16 phần tử
        - Vì dãy chưa sắp xếp nên việc loại nửa dãy có thể bỏ sót giá trị cần tìm
        - Vì nhị phân chỉ dùng cho số chẵn
      answer: 1
      explain: Nhị phân dựa vào thứ tự tăng dần để loại nửa dãy. Dãy chưa sắp xếp thì loại sai, ví dụ tìm 44 sẽ kết luận "không có" dù 44 ở ô 4.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tin học THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 7A của **Trường Minh Họa** (trường giả lập) có 32 học sinh, mã `HS_DEMO_01` đến `HS_DEMO_32`. Đầu tiết, GV A dán lên bảng 16 thẻ úp, sau mỗi thẻ là một số, các số đã xếp tăng dần. GV hỏi: "Cần lật nhiều nhất bao nhiêu thẻ để chắc chắn tìm được số 51 hoặc biết chắc không có?".

Câu trả lời trên bảng con (dữ liệu giả lập):

| Câu trả lời | Số học sinh | Lý do học sinh nói |
|---|---:|---|
| 16 thẻ | 11 | "Phải lật hết mới chắc" |
| 8 thẻ | 9 | "Chia đôi thì còn một nửa" |
| 4 hoặc 5 thẻ | 5 | 2 em giải thích được bằng cách chia đôi nhiều lần |
| 1 thẻ | 3 | "Đoán trúng là xong" |
| Không trả lời | 4 | — |

Chỉ 2/32 em giải thích được. Hỏi thêm "nếu thẻ không xếp theo thứ tự thì sao?", gần hết lớp vẫn nói "cứ lật thẻ giữa". Nếu GV chỉ đọc định nghĩa cho chép, học sinh làm được trắc nghiệm nhưng không đếm đúng bước và dùng nhị phân cho cả dãy chưa sắp xếp.

## 2. Hiểu bản chất

**Tìm kiếm tuần tự**: xét lần lượt từng phần tử từ đầu dãy; gặp giá trị cần tìm thì dừng; xét hết mà không gặp thì kết luận "không có". **Tìm kiếm nhị phân**: chỉ dùng khi dãy **đã sắp xếp**; mỗi bước xét phần tử ở giữa khoảng còn lại, so với giá trị cần tìm rồi bỏ đi nửa không thể chứa nó. Mỗi lần xét một phần tử là **một bước so sánh**.

Ẩn dụ đời thường: tìm trang 120 trong cuốn sách 200 trang. Lật từng trang từ đầu là tuần tự. Mở giữa sách, thấy trang 100 thì bỏ nửa đầu, mở giữa phần còn lại là nhị phân. Cách mở giữa chỉ dùng được vì số trang đã đánh theo thứ tự.

Với dãy 16 số trong Lab L13: 3, 8, 12, 15, 20, 24, 27, 32, 36, 39, 44, 48, 51, 56, 60, 63 (ô 0 đến ô 15). Ô giữa lấy theo quy tắc (đầu + cuối) chia 2, làm tròn xuống.

Ví dụ đúng: tìm 51. Nhị phân xét ô 7 (32), ô 11 (48), ô 13 (56), ô 12 (51): 4 bước. Tuần tự xét ô 0 đến ô 12: 13 bước.

Phản ví dụ: dãy chưa sắp xếp 27, 3, 56, 12, 44, 8, 63, 20, tìm 44. Nhị phân xét ô 3 (12 < 44, bỏ ô 0–3), ô 5 (8 < 44, bỏ ô 4–5), ô 6 (63 > 44), khoảng rỗng, kết luận "không có". Sai, vì 44 nằm ở ô 4. Phản ví dụ thứ hai: tìm 3 trong dãy 16 số; tuần tự 1 bước, nhị phân 4 bước. Nhị phân không phải lần nào cũng ít bước hơn.

Vì sao tối đa 5 bước với 16 phần tử: sau mỗi bước, khoảng còn lại không quá một nửa (16 → 8 → 4 → 2 → 1); bước thứ 5 xét phần tử cuối cùng. Ca 63 và ca 70 (không có) cần đúng 5 bước.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Bước so sánh | Một lần xét một phần tử với giá trị cần tìm | Một lần chia đôi dãy hoặc một dòng lệnh |
| Khoảng còn lại | Các ô có thể còn chứa giá trị cần tìm | Các ô chưa nhìn tới |
| Trường hợp xấu nhất | Số bước nhiều nhất có thể xảy ra | Số bước của một lần thử cụ thể |
| Dãy đã sắp xếp | Mỗi số không nhỏ hơn số đứng trước | Dãy "trông có vẻ đều" |

**Yêu cầu cần đạt** bài hướng tới: mô tả và mô phỏng được thuật toán tìm kiếm tuần tự và tìm kiếm nhị phân, giải thích được điều kiện và hiệu quả của từng thuật toán qua ví dụ. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Tin học lớp 7 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C của tiết học:

| Bước | Nội dung | Minh chứng học sinh hiểu |
|---|---|---|
| Context – Bối cảnh | 16 thẻ úp đã xếp tăng dần, cần tìm số 51 | Học sinh nhắc lại "thẻ đã xếp tăng dần" |
| Challenge – Thử thách | "Lật nhiều nhất bao nhiêu thẻ?" Dự đoán, rồi hai nhóm thi lật theo hai cách | Bảng con ghi dự đoán và số thẻ đã lật thật |
| Concept – Khái niệm | Ghi bảng vết: ô giữa, so sánh, khoảng còn lại; kiểm bằng Lab L13 | Bảng vết đúng cho ca 51 và ca 40 |
| Conclusion – Kết luận | Tuần tự tối đa 16, nhị phân tối đa 5; nhị phân cần dãy sắp xếp | Phiếu ra cửa nêu một ca tuần tự nhanh hơn |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy thuộc lòng tên thuật toán. Bài giúp học sinh thấy "biết thứ tự thì bỏ được nửa việc", và biết khi nào mẹo đó không dùng được. Dấu hiệu GV làm đúng: học sinh được dự đoán trước, tự lật thẻ, ghi bảng vết từng bước và đếm bước; GV đưa cả ca nhị phân thua (tìm 3) và ca dãy chưa sắp xếp. Dấu hiệu chưa đúng: GV chỉ chiếu lab cho cả lớp xem, kết luận "nhị phân luôn tốt hơn", chấm theo việc chép định nghĩa, hoặc dùng số lượt bấm máy làm thước đo.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Em nào đổi dự đoán sau khi tự lật thẻ, và em ấy giải thích gì?"
2. "Lớp đã gặp ca nào tìm tuần tự ít bước hơn chưa?"
3. "Những em ghi sai ô giữa sẽ được hỗ trợ thế nào ở tiết sau?"

## 3. Quan sát trực quan

Quan sát: thanh xanh (khoảng còn lại) ngắn đi thế nào sau mỗi bước? Ô gạch chéo (ô giữa) nằm ở đâu trong thanh? Đếm số thanh để có số bước so sánh.

<figure class="visual">
<svg viewBox="0 0 720 360" role="img" aria-labelledby="k28cb-fig1-t k28cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k28cb-fig1-t">Bốn bước tìm nhị phân giá trị 51 trong dãy 16 số tăng dần</title>
  <desc id="k28cb-fig1-d">Dãy 16 ô đánh số từ 0 đến 15 chứa các số 3, 8, 12, 15, 20, 24, 27, 32, 36, 39, 44, 48, 51, 56, 60, 63. Bên dưới là bốn thanh khoảng còn lại. Bước 1: khoảng ô 0 đến 15, ô giữa là ô 7 giá trị 32, nhỏ hơn 51 nên loại ô 0 đến 7. Bước 2: khoảng ô 8 đến 15, ô giữa ô 11 giá trị 48, nhỏ hơn 51 nên loại ô 8 đến 11. Bước 3: khoảng ô 12 đến 15, ô giữa ô 13 giá trị 56, lớn hơn 51 nên loại ô 13 đến 15. Bước 4: khoảng chỉ còn ô 12, giá trị 51, tìm thấy. Tìm tuần tự cùng giá trị cần 13 bước.</desc>
  <defs><pattern id="k28cb-fig1-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fde7c8"/><line x1="0" y1="0" x2="0" y2="6" stroke="#7a3e00" stroke-width="2"/></pattern></defs>
  <style>.k28cb-fig1-c{fill:#fff;stroke:#10233f;stroke-width:1.5}.k28cb-fig1-v{font:700 14px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.k28cb-fig1-i{font:12px system-ui,sans-serif;fill:#445;text-anchor:middle}.k28cb-fig1-r{fill:#dbe9f6;stroke:#1f3a5f;stroke-width:1.5}.k28cb-fig1-m{fill:url(#k28cb-fig1-h);stroke:#7a3e00;stroke-width:2}.k28cb-fig1-n{font:13px system-ui,sans-serif;fill:#10233f}.k28cb-fig1-b{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
  <text x="79" y="36" class="k28cb-fig1-i">0</text><rect x="60" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="79" y="70" class="k28cb-fig1-v">3</text>
  <text x="117" y="36" class="k28cb-fig1-i">1</text><rect x="98" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="117" y="70" class="k28cb-fig1-v">8</text>
  <text x="155" y="36" class="k28cb-fig1-i">2</text><rect x="136" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="155" y="70" class="k28cb-fig1-v">12</text>
  <text x="193" y="36" class="k28cb-fig1-i">3</text><rect x="174" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="193" y="70" class="k28cb-fig1-v">15</text>
  <text x="231" y="36" class="k28cb-fig1-i">4</text><rect x="212" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="231" y="70" class="k28cb-fig1-v">20</text>
  <text x="269" y="36" class="k28cb-fig1-i">5</text><rect x="250" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="269" y="70" class="k28cb-fig1-v">24</text>
  <text x="307" y="36" class="k28cb-fig1-i">6</text><rect x="288" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="307" y="70" class="k28cb-fig1-v">27</text>
  <text x="345" y="36" class="k28cb-fig1-i">7</text><rect x="326" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="345" y="70" class="k28cb-fig1-v">32</text>
  <text x="383" y="36" class="k28cb-fig1-i">8</text><rect x="364" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="383" y="70" class="k28cb-fig1-v">36</text>
  <text x="421" y="36" class="k28cb-fig1-i">9</text><rect x="402" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="421" y="70" class="k28cb-fig1-v">39</text>
  <text x="459" y="36" class="k28cb-fig1-i">10</text><rect x="440" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="459" y="70" class="k28cb-fig1-v">44</text>
  <text x="497" y="36" class="k28cb-fig1-i">11</text><rect x="478" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="497" y="70" class="k28cb-fig1-v">48</text>
  <text x="535" y="36" class="k28cb-fig1-i">12</text><rect x="516" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="535" y="70" class="k28cb-fig1-v">51</text>
  <text x="573" y="36" class="k28cb-fig1-i">13</text><rect x="554" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="573" y="70" class="k28cb-fig1-v">56</text>
  <text x="611" y="36" class="k28cb-fig1-i">14</text><rect x="592" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="611" y="70" class="k28cb-fig1-v">60</text>
  <text x="649" y="36" class="k28cb-fig1-i">15</text><rect x="630" y="45" width="38" height="40" class="k28cb-fig1-c"/><text x="649" y="70" class="k28cb-fig1-v">63</text>
  <text x="8" y="36" class="k28cb-fig1-i" style="text-anchor:start">ô</text><text x="8" y="70" class="k28cb-fig1-n">giá trị</text>
  <text x="8" y="122" class="k28cb-fig1-b">B1</text><rect x="60" y="105" width="608" height="24" class="k28cb-fig1-r"/><rect x="326" y="105" width="38" height="24" class="k28cb-fig1-m"/><text x="60" y="145" class="k28cb-fig1-n">B1: khoảng ô 0–15, ô giữa 7 = 32 &lt; 51 → loại ô 0–7</text>
  <text x="8" y="177" class="k28cb-fig1-b">B2</text><rect x="364" y="160" width="304" height="24" class="k28cb-fig1-r"/><rect x="478" y="160" width="38" height="24" class="k28cb-fig1-m"/><text x="60" y="200" class="k28cb-fig1-n">B2: khoảng ô 8–15, ô giữa 11 = 48 &lt; 51 → loại ô 8–11</text>
  <text x="8" y="232" class="k28cb-fig1-b">B3</text><rect x="516" y="215" width="152" height="24" class="k28cb-fig1-r"/><rect x="554" y="215" width="38" height="24" class="k28cb-fig1-m"/><text x="60" y="255" class="k28cb-fig1-n">B3: khoảng ô 12–15, ô giữa 13 = 56 &gt; 51 → loại ô 13–15</text>
  <text x="8" y="287" class="k28cb-fig1-b">B4</text><rect x="516" y="270" width="38" height="24" class="k28cb-fig1-r"/><rect x="516" y="270" width="38" height="24" class="k28cb-fig1-m"/><text x="60" y="310" class="k28cb-fig1-n">B4: khoảng chỉ còn ô 12 = 51 → tìm thấy sau 4 bước so sánh</text>
  <text x="60" y="350" class="k28cb-fig1-n">Thanh xanh: khoảng còn lại. Ô gạch chéo: ô giữa đang so. Tìm tuần tự giá trị 51 cần 13 bước (ô 0 đến ô 12).</text>
</svg>
<figcaption>Hình 1. Bảng vết tìm nhị phân giá trị 51 trên dãy 16 số của Lab L13 (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Hình dùng thanh và gạch chéo kèm chữ, không chỉ dựa vào màu, nên in đen trắng vẫn đọc được. GV hỏi thêm: "Sau bước 1 còn mấy ô? Sau bước 2 còn mấy ô?" (8, rồi 4). Đây là chỗ học sinh tự thấy vì sao số bước ít.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: 16 thẻ số úp | Nhóm lật thẻ theo hai cách, ghi bảng vết | Bìa cứng, bút; không cần điện | Dễ lộ số nếu thẻ mỏng | **Mặc định**, mọi lớp |
| AI chat (cho GV) | Gợi ý thêm dãy số, câu hỏi phân hóa bằng prompt `p-k28-cb` | Tùy dịch vụ, kiểm tra trang chính thức | Hay đếm sai bước, chọn ô giữa không theo một quy tắc | Khi GV cần thêm bài luyện |
| AI Agent | Sinh nhiều phiếu bảng vết khác dãy | Cần môi trường Agent được phép | Phải chạy lại từng ca để kiểm | Tổ cần đề luyện nhiều phiên bản |
| Nền tảng sẵn có: Lab L13 | Phần Thuật toán: chọn 8–16 phần tử, nhập giá trị, chạy hai thuật toán song song | Chạy trên trình duyệt, không gửi dữ liệu | Chỉ dãy tăng dần cố định; cần máy chiếu | Để kiểm chứng sau khi học sinh làm tay |

Học sinh không cần dùng AI trong tiết. AI chỉ hỗ trợ GV chuẩn bị; mọi số bước phải kiểm lại bằng tay hoặc bằng lab.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị đồ dùng (trước tiết 1 ngày).**
- Mỗi nhóm 4 học sinh: 16 thẻ bìa cỡ 6 cm × 8 cm, mặt trong ghi số của dãy Lab L13, mặt ngoài ghi số ô 0–15. Thêm 8 thẻ cho dãy chưa sắp xếp 27, 3, 56, 12, 44, 8, 63, 20.
- Lỗi thường gặp: thẻ mỏng nhìn xuyên thấy số. Cách sửa: dán hai lớp bìa hoặc dùng phong bì.

**Bước 2. Mở Lab L13, phần Thuật toán.**
- Chọn **Số phần tử (8–16)** là 16, nhập **Giá trị cần tìm** 51, bấm **Bắt đầu**, rồi bấm **Bước tiếp** nhiều lần. Ô đang xét có dấu ▼, ô tìm thấy có ✓, ô đã loại có ✗. Khi xong, dòng kết quả báo tuần tự 13 bước, nhị phân 4 bước, tối đa với 16 phần tử là 5.
- Thử thêm: 63 (tuần tự 16, nhị phân 5), 3 (tuần tự 1, nhị phân 4), 40 (không có; tuần tự 16, nhị phân 4).
- Nhập chữ hoặc số 5 chữ số: lab báo lỗi "Giá trị cần tìm phải là số nguyên". Bấm **Làm lại phần thuật toán** trước khi vào tiết.
- Lỗi thường gặp: bấm **Chạy đến hết** ngay; học sinh không kịp thấy từng bước. Dùng **Bước tiếp** và dừng hỏi sau mỗi bước.

**Bước 3. Dùng prompt `p-k28-cb` (tùy chọn).** Điền lớp, thời lượng, dãy số, các giá trị cần tìm. Đọc lại đầu ra: chạy tay từng bảng vết AI đưa ra; AI hay chọn ô giữa làm tròn lên ở bước này và làm tròn xuống ở bước khác. Bỏ mọi câu "nhị phân luôn nhanh hơn".

**Bước 4. In phiếu học tập ở mục 6.** Tự làm trước, đối chiếu đáp án mục 7.

**Bước 5. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Dán 16 thẻ úp, nói "các số đã xếp tăng dần", cần tìm 51 | Nghe, nhắc lại điều kiện |
| 5–10 | Challenge | Hỏi "lật nhiều nhất bao nhiêu thẻ?"; không nhận xét đúng sai | Ghi dự đoán lên bảng con |
| 10–20 | Concept | Nhóm chẵn lật từ đầu, nhóm lẻ lật thẻ giữa; phát mẫu bảng vết | Lật thẻ, ghi ô, giá trị, so sánh, khoảng còn lại |
| 20–27 | Concept | Chiếu Lab L13 ca 51 và 63, bấm **Bước tiếp**, hỏi trước mỗi bước "ô giữa tiếp theo là ô nào?" | Đối chiếu bảng vết của nhóm, sửa chỗ sai |
| 27–32 | Concept | Đưa ca 3 và ca dãy chưa sắp xếp tìm 44 | Chạy tay, phát hiện nhị phân thua và nhị phân sai |
| 32–40 | Luyện tập | Đi quanh lớp, ghi câu nói của học sinh, không chấm điểm | Làm phiếu bài 1–4 |
| 40–45 | Conclusion | Mời hai nhóm có dự đoán khác nhau trình bày; chốt 16 và 5 bước, điều kiện sắp xếp | Viết phiếu ra cửa |

Lỗi thường gặp khi dạy: GV chọn ô giữa theo cảm tính (ô 8 thay vì ô 7). Cách sửa: viết quy tắc "(đầu + cuối) : 2, làm tròn xuống" lên góc bảng và dùng suốt tiết.

**Bước 6. Storyboard video ngắn (khoảng 60 giây)** để chiếu lại hoặc gửi học sinh vắng. Quay tay GV và thẻ, không quay mặt học sinh.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | 16 thẻ úp xếp hàng, ghi số ô 0–15 | "Các số đã xếp tăng dần. Tìm 51." |
| 2 | Lật thẻ ô 7: 32 | "Bước 1: ô giữa là 32, nhỏ hơn 51. Bỏ ô 0 đến 7." |
| 3 | Gạt 8 thẻ sang bên, lật ô 11: 48 | "Bước 2: 48 nhỏ hơn 51. Còn ô 12 đến 15." |
| 4 | Lật ô 13: 56, rồi ô 12: 51 | "Bước 3: 56 lớn hơn. Bước 4: tìm thấy 51." |
| 5 | Xáo 8 thẻ khác, lật giữa | "Thẻ chưa xếp thì cách lật giữa có thể bỏ sót." |

Phụ đề chữ to, tắt tiếng vẫn hiểu.

## 6. Thực hành có hướng dẫn

GV tự làm trước khi dùng với lớp:

1. Mở Lab L13, phần Thuật toán, chạy bốn ca ở Bước 2; ghi số bước vào bảng ca kiểm thử mục 7.
2. Đổi **Số phần tử** thành 8, tìm 63 ở dãy mới (dãy 8 số đầu không có 63). Dự đoán trước: nhị phân tối đa 4 bước.
3. Điền prompt `p-k28-cb` với *lop* = 7, *thoi_luong* = 45 phút, *day_so* = dãy 16 số, *gia_tri_can_tim* = 24, 60, 40. Chạy tay lại mọi bảng vết AI đưa ra.
4. In phiếu dưới đây, tự làm, so đáp án.

**Phiếu học tập – Tìm tuần tự và tìm nhị phân** (in A4, dùng được khi không có màn hình; dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Dãy A (đã sắp xếp tăng dần):

```
ô     0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
số    3  8 12 15 20 24 27 32 36 39 44 48 51 56 60 63
```

Quy tắc ô giữa: (đầu + cuối) : 2, làm tròn xuống.

Bài 1. Tìm 24 trong dãy A. Tuần tự cần mấy bước? Ghi bảng vết nhị phân (ô giữa – giá trị – so sánh – khoảng còn lại).

Bài 2. Tìm 60 trong dãy A bằng hai cách. Cách nào ít bước hơn, ít hơn mấy bước?

Bài 3. Tìm 40 trong dãy A. Mỗi cách cần mấy bước để kết luận "không có"?

Bài 4. Bạn `HS_DEMO_09` dùng nhị phân tìm 44 trong dãy B: 27, 3, 56, 12, 44, 8, 63, 20 (ô 0–7). Ghi bảng vết. Kết luận của bạn đúng hay sai? Vì sao?

Bài 5 (thử thách). Dãy 16 phần tử: nhị phân tối đa mấy bước? Dãy 32 phần tử thì sao? Giải thích bằng cách chia đôi.

Phiếu ra cửa: "Một lần tìm tuần tự ít bước hơn nhị phân là khi ……"

## 7. Kiểm tra sản phẩm

Đáp án phiếu (đã chạy lại bằng tay và đối chiếu Lab L13):

| Bài | Đáp án | Bảng vết nhị phân |
|---|---|---|
| 1 | Tuần tự 6 bước; nhị phân 3 bước | ô 7 = 32 > 24 → ô 0–6; ô 3 = 15 < 24 → ô 4–6; ô 5 = 24, tìm thấy |
| 2 | Tuần tự 15, nhị phân 4; nhị phân ít hơn 11 bước | ô 7 = 32; ô 11 = 48; ô 13 = 56; ô 14 = 60 |
| 3 | Tuần tự 16, nhị phân 4 | ô 7 = 32; ô 11 = 48 > 40 → ô 8–10; ô 9 = 39 < 40 → ô 10; ô 10 = 44 > 40 → rỗng |
| 4 | Sai; 3 bước rồi kết luận "không có" | ô 3 = 12 < 44 → ô 4–7; ô 5 = 8 < 44 → ô 6–7; ô 6 = 63 > 44 → rỗng. Dãy B chưa sắp xếp nên bỏ sót ô 4 |
| 5 | 5 bước; 6 bước | 16 → 8 → 4 → 2 → 1; 32 → 16 → 8 → 4 → 2 → 1 |

Lỗi thường gặp của học sinh và cách hỗ trợ:

- Đếm "số lần chia đôi" thay vì số ô đã xét (ghi 3 thay vì 4 ở ca 51): cho em đặt bút lên từng thẻ đã lật và đếm thẻ.
- Chọn ô giữa làm tròn lên (ô 8 ở bước 1): chỉ lại quy tắc ở đầu phiếu, chạy lại bằng thẻ.
- Quên bỏ ô giữa khỏi khoảng mới (ghi "ô 7–15" sau khi 32 < 51): hỏi "ô 7 còn có thể là 51 không?".
- Dùng nhị phân cho dãy B rồi tin kết luận: cho em lật hết 8 thẻ để thấy 44.

Checklist GV trước khi dùng:

- [ ] Mọi dãy dùng cho nhị phân đã sắp xếp tăng dần; dãy chưa sắp xếp ghi rõ "dãy chưa sắp xếp".
- [ ] Cả lớp dùng một quy tắc ô giữa duy nhất.
- [ ] Đáp án số bước đã chạy lại bằng tay hoặc Lab L13.
- [ ] Bảng vết và hình đọc được khi in đen trắng.
- [ ] Đầu ra AI (nếu có) đã kiểm từng bước, bỏ câu khẳng định "luôn nhanh hơn".
- [ ] Phiếu dùng làm minh chứng đã che tên thật.

Ca kiểm thử trên Lab L13 (16 phần tử):

| Giá trị cần tìm | Kết quả đúng |
|---|---|
| 51 | Ô 12; tuần tự 13, nhị phân 4 |
| 32 | Ô 7; tuần tự 8, nhị phân 1 |
| 63 | Ô 15; tuần tự 16, nhị phân 5 |
| 3 | Ô 0; tuần tự 1, nhị phân 4 |
| 40 | Không có; tuần tự 16, nhị phân 4 |
| 70 | Không có; tuần tự 16, nhị phân 5 |
| "abc" | Báo lỗi, không chạy |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: thủ thư giả lập cần tìm mã sách trong danh sách 16 mã đã xếp tăng dần, và trong một hộp phiếu mượn chưa sắp xếp. Học sinh chọn thuật toán cho từng trường hợp và giải thích. Nhóm khá tự lập dãy 12 phần tử, tính số bước tối đa (4) rồi kiểm bằng lab.

Không có máy chiếu hoặc mất điện: bỏ lab, dùng thẻ và bảng vết to trên bảng lớp; bản in phiếu đủ cho cả tiết. Nhóm cần hỗ trợ làm bài 1 và 4 với thẻ thật; nhóm nhanh làm bài 5 và tự ra một ca nhị phân thua cho bạn.

Nhận xét nói rõ điều em làm được và bước tiếp theo, ví dụ: "`HS_DEMO_15` ghi đúng ô giữa ở cả ba bước; lần sau ghi thêm khoảng còn lại". Đánh giá học sinh THCS thực hiện theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm hay ngưỡng, GV đọc văn bản hiện hành. AI không chấm bài và không xếp loại học sinh. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Tin học (mỗi GV tự thao tác, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng dự đoán giả lập ở mục 1; tổ chia sẻ lớp mình có lỗi tương tự không | "Vì sao 9 em trả lời 8 thẻ?" |
| 5–15 | TTCM làm mẫu Context, Challenge với 16 thẻ; GV đóng vai học sinh lật thẻ | "Lúc này có nên nói đáp án không?" |
| 15–25 | Từng GV ghi bảng vết ca 51 và ca 40, rồi kiểm trên Lab L13 | "Ô giữa bước 2 của ca 40 là ô nào?" |
| 25–33 | GV chạy tay dãy B tìm 44, thảo luận cách đưa phản ví dụ vào lớp | "Học sinh cần thấy điều gì ở ca này?" |
| 33–40 | Hai GV đổi phiếu, kiểm theo checklist mục 7, góp ý một điểm | "Phiếu có ghi quy tắc ô giữa chưa?" |
| 40–45 | Thống nhất lịch dự giờ chéo, chọn minh chứng là phiếu ra cửa đã che tên | "Dự giờ quan sát điều gì, không đếm điều gì?" |

Bản 15 phút: giữ phút 0–5, 15–25 (rút còn 7 phút) và 40–45; GV về tự chạy dãy B và gửi lại bảng vết. Hoạt động đồng đẳng: người dự ghi lại ba câu học sinh nói có chữ "loại", "còn lại" hoặc "đã sắp xếp". Hỗ trợ 1:1: GV chưa quen lab dùng thẻ là chính; TTCM ngồi cạnh khi GV bấm **Bước tiếp** lần đầu, để GV tự bấm.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Hiểu điều kiện và số bước" để quan sát học sinh, không chấm theo tốc độ hoàn thành phiếu.

Minh chứng nộp: **P5** – prompt `p-k28-cb` đã điền và một bảng vết AI đưa ra mà GV đã sửa; **P7** – phiếu dự giờ có ghi câu nói học sinh, ảnh phiếu ra cửa đã che tên.

Hành động tiếp theo: tiết sau cho học sinh sắp xếp dãy B rồi tìm nhị phân lại; tổ ghi số học sinh nêu đúng điều kiện "dãy đã sắp xếp" ở đầu và cuối chủ đề.
