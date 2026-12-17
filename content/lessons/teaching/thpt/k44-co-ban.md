---
id: kit-k44-co-ban
kind: kit
code: K44
title: Sắp xếp nổi bọt và biểu đồ cột – đếm phép so sánh, sắp đúng cả dòng, vẽ trục từ 0
summary: "HS lớp 11 viết được vòng lặp sắp xếp nhưng không đếm đúng số phép so sánh, sắp một cột làm lệch dữ liệu và vẽ biểu đồ cột có trục không bắt đầu từ 0. Kit dùng dãy 6 số lượt mượn sách giả lập, thẻ số, mã Python ngắn và phiếu in để HS vết từng lượt, kiểm bằng ca biên và đọc biểu đồ trung thực."
levels: [THPT]
grades: ["11"]
subject: Tin học
topic: Thuật toán sắp xếp nổi bọt, đếm phép so sánh và đổi chỗ, trực quan dữ liệu bằng biểu đồ cột từ dữ liệu giả lập
pedagogicalProblem: "HS chép được mã sắp xếp nổi bọt nhưng không vết được trạng thái sau mỗi lượt, đếm sai số phép so sánh, không thử ca biên; khi làm biểu đồ thì sắp một cột làm lệch nhãn và để trục bắt đầu khác 0 làm phóng đại chênh lệch."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - HS vết đúng trạng thái dãy sau mỗi lượt nổi bọt trên dãy 6 số và đếm đúng 14 phép so sánh, 8 lần đổi chỗ
  - HS dự đoán và kiểm bằng mã số phép so sánh của ca dãy đã sắp xếp, dãy ngược và dãy có giá trị bằng nhau
  - HS vẽ biểu đồ cột đã sắp xếp, trục bắt đầu từ 0, và chỉ ra lỗi ở biểu đồ sắp một cột hoặc trục bắt đầu từ 5
prerequisites:
  - HS biết vòng lặp for, câu lệnh if, danh sách trong Python
  - GV có phòng máy chạy Python hoặc dùng thẻ số và phiếu in khi không có máy
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k44-cb]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Tin học (cấp THPT)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THPT, đọc cùng TT 89/2026
keywords: [sắp xếp nổi bọt, bubble sort, thuật toán sắp xếp, đếm phép so sánh, đổi chỗ, ca biên, Python, tin học 11, biểu đồ cột, trực quan dữ liệu, trục từ 0, sắp xếp bảng tính, L13]
assessment:
  rubric:
    - criterion: Vết thuật toán
      levels:
        - "Chỉ ghi dãy kết quả cuối"
        - "Ghi được các lượt nhưng sai thứ tự sau lượt 1 hoặc 2"
        - "Ghi đúng dãy sau mỗi lượt, đếm đúng 14 so sánh, 8 đổi chỗ"
        - "Như mức 2, giải thích vì sao lượt 4 không đổi chỗ thì dừng"
    - criterion: Kiểm thử bằng ca biên
      levels:
        - "Chỉ chạy một dãy mẫu"
        - "Chạy thêm ca nhưng không dự đoán trước"
        - "Dự đoán đúng số so sánh cho dãy đã sắp, dãy ngược, dãy rỗng rồi kiểm bằng mã"
        - "Như mức 2, phát hiện dùng >= làm đổi chỗ thừa với giá trị bằng nhau"
    - criterion: Biểu đồ trung thực
      levels:
        - "Biểu đồ sai nhãn hoặc sai số liệu"
        - "Đúng số liệu nhưng trục bắt đầu khác 0"
        - "Sắp giảm dần, trục từ 0, có tiêu đề, đơn vị, ghi dữ liệu giả lập"
        - "Như mức 2, giải thích được vì sao biểu đồ trục từ 5 gây hiểu nhầm"
  questions:
    - q: Nổi bọt có dừng sớm trên dãy 42, 17, 35, 8, 51, 23 cần bao nhiêu phép so sánh?
      options: ["5", "14", "15", "8"]
      answer: 1
      explain: "Các lượt so sánh 5, 4, 3, 2 lần; lượt thứ 4 không đổi chỗ nên dừng. Tổng 14. Con số 8 là số lần đổi chỗ, 15 là khi không dừng sớm."
    - q: Dãy đã sắp xếp tăng dần 6 phần tử, nổi bọt có dừng sớm cần bao nhiêu phép so sánh?
      options: ["0", "5", "15"]
      answer: 1
      explain: "Lượt đầu so sánh 5 cặp, không đổi chỗ lần nào nên dừng ngay. Đây là ca tốt nhất."
    - q: Biểu đồ cột có trục tung bắt đầu từ 5. Cột 51 trông cao gấp khoảng 15 lần cột 8. Tỉ số thật là bao nhiêu?
      options: ["Khoảng 15 lần", "Khoảng 6,4 lần", "Bằng nhau"]
      answer: 1
      explain: "51 : 8 ≈ 6,4. Trục bắt đầu từ 5 cắt mất phần đáy của mọi cột nên cột nhỏ trông nhỏ hơn thật nhiều: (51 − 5) : (8 − 5) ≈ 15."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tin học THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Thư viện **Trường Minh Họa** (trường giả lập) muốn một biểu đồ "CLB nào mượn sách nhiều nhất tháng 10". Dữ liệu giả lập: CLB A 42 lượt, B 17, C 35, D 8, E 51, F 23. GV B giao lớp 11A hai việc: viết hàm sắp xếp nổi bọt có đếm bước, rồi vẽ biểu đồ cột.

Kết quả lần nộp đầu (dữ liệu giả lập, 38 HS):

| Lỗi | Số HS | Hậu quả |
|---|---:|---|
| Ghi "15 phép so sánh" cho mọi dãy | 17 | Không thấy tác dụng của dừng sớm |
| Đếm số đổi chỗ thay cho số so sánh | 8 | Nhầm hai đại lượng |
| Sắp riêng cột số trong bảng tính | 6 | CLB F hiện 51 lượt, sai sự thật |
| Trục tung bắt đầu từ 5 | 9 | CLB D trông như không mượn gì |
| Không thử dãy rỗng, dãy đã sắp | 30 | Không biết mã có chạy đúng ca biên |

Biểu đồ sai được dán lên bảng tin sẽ khiến CLB D bị nhắc nhở oan. Nếu GV chỉ cho chép mã mẫu, HS chạy ra đúng dãy cuối nhưng không hiểu thuật toán đi qua những trạng thái nào và không biết kiểm.

## 2. Hiểu bản chất

**Sắp xếp nổi bọt**: duyệt dãy từ trái sang phải, so sánh từng cặp kề nhau, nếu số trước lớn hơn số sau thì đổi chỗ. Sau mỗi **lượt**, số lớn nhất còn lại "nổi" về cuối và đứng cố định. Nếu một lượt không đổi chỗ lần nào thì dãy đã sắp xong, dừng sớm. **Phép so sánh** là một lần xét cặp `a[j] > a[j+1]`; **đổi chỗ** chỉ xảy ra khi phép so sánh đúng.

Ẩn dụ: xếp hàng theo chiều cao, mỗi lần chỉ được đổi chỗ hai bạn đứng cạnh nhau. Bạn cao nhất sẽ dần dồn về cuối hàng.

Ví dụ đúng với dãy 42, 17, 35, 8, 51, 23: lượt 1 so sánh 5 cặp, đổi 4 lần; lượt 2 so sánh 4, đổi 2; lượt 3 so sánh 3, đổi 2; lượt 4 so sánh 2, không đổi, dừng. Tổng 14 so sánh, 8 đổi chỗ. Số đổi chỗ đúng bằng số cặp đứng sai thứ tự ban đầu (8 cặp), dùng để tự kiểm.

Phản ví dụ 1: viết `if a[j] >= a[j+1]`. Với dãy 3, 3, 1, hai số 3 bị đổi chỗ thừa; dãy vẫn tăng dần nhưng mất tính ổn định (hai bản ghi bằng nhau đổi thứ tự), và sai lệch số đổi chỗ khi đếm. Phản ví dụ 2: trong bảng tính, chọn riêng cột "Lượt" rồi sắp xếp. Cột tên CLB đứng yên nên dòng CLB F nhận số 51 của CLB E. Dữ liệu một dòng phải đi cùng nhau.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Lượt | Một lần duyệt từ đầu đến phần chưa cố định | Một phép so sánh |
| Phép so sánh | Một lần xét cặp kề nhau | Một lần đổi chỗ |
| Ca biên | Dãy rỗng, 1 phần tử, đã sắp, ngược, có số bằng nhau | Dãy "khó" bất kỳ |
| Trục từ 0 | Chiều cao cột tỉ lệ với giá trị | Trục "cho đẹp" |

**Yêu cầu cần đạt** bài hướng tới: HS mô tả và cài đặt được một thuật toán sắp xếp đơn giản, đánh giá được số bước trên ví dụ, biết kiểm thử chương trình, trình bày được dữ liệu bằng biểu đồ phù hợp (cách diễn đạt của nhóm biên soạn). GV đối chiếu nguyên văn yêu cầu cần đạt môn Tin học lớp 11 (định hướng tương ứng) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã yêu cầu cần đạt.

| Bước 4C | Nội dung | Minh chứng HS hiểu |
|---|---|---|
| Context – Bối cảnh | Thư viện cần biểu đồ 6 CLB, dữ liệu chưa sắp | Nêu được vì sao cần sắp trước khi vẽ |
| Challenge – Thử thách | "Bao nhiêu phép so sánh? Dãy đã sắp thì sao?" | Dự đoán ghi trên bảng con |
| Concept – Khái niệm | Lượt, so sánh, đổi chỗ, dừng sớm, ca biên, trục từ 0 | Bảng vết đúng, mã in đúng 14 và 8 |
| Conclusion – Kết luận | Số bước phụ thuộc dữ liệu; kiểm bằng ca biên; biểu đồ trung thực | Biểu đồ đạt checklist, phiếu ra cửa |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy thuộc mã. Bài dạy HS nhìn thấy máy làm từng bước, đếm được công việc, tự kiểm bằng ca đặc biệt, và trình bày số liệu không đánh lừa người xem. Dấu hiệu GV làm đúng: HS dự đoán trước khi chạy, vết bằng thẻ số, chạy mã với ca biên; GV đưa biểu đồ sai để HS tìm lỗi. Dấu hiệu chưa đúng: GV chiếu mã cho chép, chấm theo "chạy ra kết quả", hoặc cho AI viết mã rồi nộp.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Em nào dự đoán 15 rồi tự sửa thành 14, em giải thích thế nào?"
2. "Lớp đã thử ca dãy rỗng và dãy có số bằng nhau chưa?"
3. "HS phát hiện biểu đồ trục từ 5 sai bằng cách nào?"

## 3. Quan sát trực quan

Quan sát Hình 1: sau mỗi lượt, ô nào được tô đậm viền (đã cố định)? Lượt nào không đổi chỗ? Cộng cột "so sánh" và "đổi chỗ".

<figure class="visual">
<svg viewBox="0 0 720 270" role="img" aria-labelledby="k44cb-fig1-t k44cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k44cb-fig1-t">Trạng thái dãy sau từng lượt nổi bọt</title>
  <desc id="k44cb-fig1-d">Dãy ban đầu 42, 17, 35, 8, 51, 23. Sau lượt 1: 17, 35, 8, 42, 23, 51, so sánh 5, đổi 4, số 51 cố định. Sau lượt 2: 17, 8, 35, 23, 42, 51, so sánh 4, đổi 2. Sau lượt 3: 8, 17, 23, 35, 42, 51, so sánh 3, đổi 2. Lượt 4: so sánh 2, đổi 0, dừng. Tổng 14 so sánh, 8 đổi chỗ. Ô cố định có viền đậm và gạch chéo.</desc>
  <defs><pattern id="k44cb-fig1-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e3f4e8"/><line x1="0" y1="0" x2="0" y2="6" stroke="#1d6b3a" stroke-width="1.5"/></pattern></defs>
  <style>.k44cb-fig1-c{fill:#fff;stroke:#10233f;stroke-width:1.2}.k44cb-fig1-f{fill:url(#k44cb-fig1-h);stroke:#1d6b3a;stroke-width:3}.k44cb-fig1-v{font:700 15px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.k44cb-fig1-n{font:13px system-ui,sans-serif;fill:#10233f}</style>
  <text x="530" y="24" class="k44cb-fig1-n">so sánh / đổi chỗ</text>
  <text x="10" y="55" class="k44cb-fig1-n">Ban đầu</text>
  <g><rect x="180" y="35" width="50" height="32" class="k44cb-fig1-c"/><rect x="230" y="35" width="50" height="32" class="k44cb-fig1-c"/><rect x="280" y="35" width="50" height="32" class="k44cb-fig1-c"/><rect x="330" y="35" width="50" height="32" class="k44cb-fig1-c"/><rect x="380" y="35" width="50" height="32" class="k44cb-fig1-c"/><rect x="430" y="35" width="50" height="32" class="k44cb-fig1-c"/></g>
  <g class="k44cb-fig1-v"><text x="205" y="57">42</text><text x="255" y="57">17</text><text x="305" y="57">35</text><text x="355" y="57">8</text><text x="405" y="57">51</text><text x="455" y="57">23</text></g>
  <text x="10" y="105" class="k44cb-fig1-n">Sau lượt 1</text>
  <g><rect x="180" y="85" width="50" height="32" class="k44cb-fig1-c"/><rect x="230" y="85" width="50" height="32" class="k44cb-fig1-c"/><rect x="280" y="85" width="50" height="32" class="k44cb-fig1-c"/><rect x="330" y="85" width="50" height="32" class="k44cb-fig1-c"/><rect x="380" y="85" width="50" height="32" class="k44cb-fig1-c"/><rect x="430" y="85" width="50" height="32" class="k44cb-fig1-f"/></g>
  <g class="k44cb-fig1-v"><text x="205" y="107">17</text><text x="255" y="107">35</text><text x="305" y="107">8</text><text x="355" y="107">42</text><text x="405" y="107">23</text><text x="455" y="107">51</text></g>
  <text x="560" y="107" class="k44cb-fig1-n">5 / 4</text>
  <text x="10" y="155" class="k44cb-fig1-n">Sau lượt 2</text>
  <g><rect x="180" y="135" width="50" height="32" class="k44cb-fig1-c"/><rect x="230" y="135" width="50" height="32" class="k44cb-fig1-c"/><rect x="280" y="135" width="50" height="32" class="k44cb-fig1-c"/><rect x="330" y="135" width="50" height="32" class="k44cb-fig1-c"/><rect x="380" y="135" width="50" height="32" class="k44cb-fig1-f"/><rect x="430" y="135" width="50" height="32" class="k44cb-fig1-f"/></g>
  <g class="k44cb-fig1-v"><text x="205" y="157">17</text><text x="255" y="157">8</text><text x="305" y="157">35</text><text x="355" y="157">23</text><text x="405" y="157">42</text><text x="455" y="157">51</text></g>
  <text x="560" y="157" class="k44cb-fig1-n">4 / 2</text>
  <text x="10" y="205" class="k44cb-fig1-n">Sau lượt 3</text>
  <g><rect x="180" y="185" width="50" height="32" class="k44cb-fig1-c"/><rect x="230" y="185" width="50" height="32" class="k44cb-fig1-c"/><rect x="280" y="185" width="50" height="32" class="k44cb-fig1-c"/><rect x="330" y="185" width="50" height="32" class="k44cb-fig1-f"/><rect x="380" y="185" width="50" height="32" class="k44cb-fig1-f"/><rect x="430" y="185" width="50" height="32" class="k44cb-fig1-f"/></g>
  <g class="k44cb-fig1-v"><text x="205" y="207">8</text><text x="255" y="207">17</text><text x="305" y="207">23</text><text x="355" y="207">35</text><text x="405" y="207">42</text><text x="455" y="207">51</text></g>
  <text x="560" y="207" class="k44cb-fig1-n">3 / 2</text>
  <text x="10" y="250" class="k44cb-fig1-n">Lượt 4: so sánh 8–17, 17–23, không đổi chỗ → dừng sớm</text>
  <text x="560" y="250" class="k44cb-fig1-n">2 / 0</text>
  <text x="640" y="250" class="k44cb-fig1-n">= 14 / 8</text>
</svg>
<figcaption>Hình 1. Bảng vết sắp xếp nổi bọt có dừng sớm trên dãy lượt mượn sách (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát Hình 2: hai biểu đồ cùng số liệu. Cột CLB D bên phải trông cao bằng mấy phần cột CLB E?

<figure class="visual">
<svg viewBox="0 0 720 280" role="img" aria-labelledby="k44cb-fig2-t k44cb-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k44cb-fig2-t">Cùng số liệu, trục từ 0 và trục từ 5</title>
  <desc id="k44cb-fig2-d">Hai biểu đồ cột sắp giảm dần: E 51, A 42, C 35, F 23, B 17, D 8 lượt mượn. Bên trái trục tung từ 0 đến 60, cột E cao khoảng 6,4 lần cột D, đúng tỉ số. Bên phải trục từ 5 đến 60, cột D chỉ còn rất thấp, cột E trông cao khoảng 15 lần cột D, gây hiểu nhầm.</desc>
  <style>.k44cb-fig2-a{stroke:#10233f;stroke-width:1.5}.k44cb-fig2-b{fill:#1f3a5f}.k44cb-fig2-t{font:12px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.k44cb-fig2-h{font:700 13px system-ui,sans-serif;fill:#10233f}</style>
  <text x="40" y="22" class="k44cb-fig2-h">Đúng: trục từ 0</text><text x="400" y="22" class="k44cb-fig2-h">Gây hiểu nhầm: trục từ 5</text>
  <line x1="40" y1="240" x2="320" y2="240" class="k44cb-fig2-a"/><line x1="40" y1="40" x2="40" y2="240" class="k44cb-fig2-a"/>
  <g class="k44cb-fig2-t" style="text-anchor:end"><text x="34" y="244">0</text><text x="34" y="144">30</text><text x="34" y="44">60</text></g>
  <rect x="55" y="70" width="30" height="170" class="k44cb-fig2-b"/><rect x="100" y="100" width="30" height="140" class="k44cb-fig2-b"/><rect x="145" y="123.3" width="30" height="116.7" class="k44cb-fig2-b"/><rect x="190" y="163.3" width="30" height="76.7" class="k44cb-fig2-b"/><rect x="235" y="183.3" width="30" height="56.7" class="k44cb-fig2-b"/><rect x="280" y="213.3" width="30" height="26.7" class="k44cb-fig2-b"/>
  <g class="k44cb-fig2-t"><text x="70" y="256">E 51</text><text x="115" y="256">A 42</text><text x="160" y="256">C 35</text><text x="205" y="256">F 23</text><text x="250" y="256">B 17</text><text x="295" y="256">D 8</text></g>
  <line x1="400" y1="240" x2="680" y2="240" class="k44cb-fig2-a"/><line x1="400" y1="40" x2="400" y2="240" class="k44cb-fig2-a"/>
  <g class="k44cb-fig2-t" style="text-anchor:end"><text x="394" y="244">5</text><text x="394" y="44">60</text></g>
  <rect x="415" y="72.7" width="30" height="167.3" class="k44cb-fig2-b"/><rect x="460" y="105.5" width="30" height="134.5" class="k44cb-fig2-b"/><rect x="505" y="130.9" width="30" height="109.1" class="k44cb-fig2-b"/><rect x="550" y="174.5" width="30" height="65.5" class="k44cb-fig2-b"/><rect x="595" y="196.4" width="30" height="43.6" class="k44cb-fig2-b"/><rect x="640" y="229.1" width="30" height="10.9" class="k44cb-fig2-b"/>
  <g class="k44cb-fig2-t"><text x="430" y="256">E 51</text><text x="475" y="256">A 42</text><text x="520" y="256">C 35</text><text x="565" y="256">F 23</text><text x="610" y="256">B 17</text><text x="655" y="256">D 8</text></g>
  <text x="40" y="276" class="k44cb-fig2-t" style="text-anchor:start">Đơn vị: lượt mượn sách tháng 10, dữ liệu giả lập.</text>
</svg>
<figcaption>Hình 2. Cùng dữ liệu, trục tung bắt đầu từ 0 (trái) và từ 5 (phải) (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Hình 2 phân biệt bằng tiêu đề và mốc trục, không dựa vào màu. Đo bằng thước trên bản in: bên trái cột E cao 170, cột D 26,7 (tỉ số 6,4); bên phải 167,3 và 10,9 (tỉ số khoảng 15).

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: 6 thẻ số và giấy kẻ ô | Nhóm đổi chỗ thẻ, ghi bảng vết, vẽ biểu đồ tay | Bìa, bút | Chậm với dãy dài | **Mặc định** cho phần vết |
| AI chat (cho GV) | Prompt `p-k44-cb` tạo dãy mới kèm bảng vết, ca biên | Tùy dịch vụ, kiểm tra trang chính thức | Hay đếm sai số so sánh, bỏ dừng sớm | Cần thêm đề luyện |
| AI Agent | Sinh bộ tệp bài tập và mã kiểm | Cần môi trường trường cho phép | Phải chạy lại mọi mã | Tổ làm ngân hàng bài |
| Nền tảng sẵn có: Python, bảng tính, Lab L13 | Chạy mã đếm bước; vẽ biểu đồ; Lab L13 phần Thuật toán nhắc vì sao cần dãy đã sắp | Có sẵn trên máy trường; lab chạy trên trình duyệt | Lab L13 minh họa tìm kiếm, không minh họa sắp xếp | Kiểm chứng sau khi vết tay |

HS không dùng AI viết mã trong tiết. Mọi bảng vết do AI tạo, GV chạy lại bằng mã.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** Mỗi nhóm 4 HS: 6 thẻ ghi 42, 17, 35, 8, 51, 23 và 3 thẻ 3, 3, 1 (hai thẻ 3 ghi thêm chữ a, b để thấy thứ tự). In phiếu mục 6. Kiểm phòng máy chạy được Python.

**Bước 2. Khởi động bằng Lab L13 (3 phút).** Mở Lab L13, phần Thuật toán, chạy một lần tìm nhị phân. Hỏi: "Tìm nhị phân cần dãy thế nào?" (đã sắp xếp). Đây là lý do cần học sắp xếp.

**Bước 3. Chạy mã có đếm bước.** Gõ hoặc phát tệp:

```python
def noi_bot(a):
    a = a[:]                      # sao chép, không sửa dữ liệu gốc
    so_sanh = doi_cho = 0
    n = len(a)
    for i in range(n - 1):
        da_doi = False
        for j in range(n - 1 - i):
            so_sanh += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                doi_cho += 1
                da_doi = True
        if not da_doi:            # lượt không đổi chỗ: đã sắp xong
            break
    return a, so_sanh, doi_cho

print(noi_bot([42, 17, 35, 8, 51, 23]))
```

Kết quả nhìn thấy: `([8, 17, 23, 35, 42, 51], 14, 8)`.
- Lỗi thường gặp: thụt lề `if not da_doi` vào trong vòng `for j`, chương trình dừng sau phép so sánh đầu tiên không đổi chỗ. Cách sửa: `if not da_doi` thẳng hàng với `for j`.
- Lỗi khác: quên `a = a[:]`, danh sách gốc bị sắp theo, biểu đồ sau đó mất thứ tự ban đầu.

**Bước 4. Vẽ biểu đồ trong bảng tính.** Nhập cột A "CLB", cột B "Lượt". Chọn **cả vùng A1:B7**, dùng chức năng sắp xếp theo cột B giảm dần (có dòng tiêu đề). Chèn biểu đồ cột, mở định dạng trục tung, đặt giá trị nhỏ nhất là 0. Thêm tiêu đề, đơn vị, dòng "dữ liệu giả lập". (Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.)
- Lỗi thường gặp: chỉ chọn cột B rồi sắp; phần mềm có thể hỏi "mở rộng vùng chọn", HS bấm bỏ qua. Cách sửa: hoàn tác, chọn cả hai cột.

**Bước 5. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Nêu yêu cầu của thư viện, chạy Lab L13 | Nêu vì sao cần sắp trước |
| 5–8 | Challenge | "Bao nhiêu phép so sánh? Dãy đã sắp thì sao?" | Ghi dự đoán |
| 8–18 | Concept | Phát thẻ, làm mẫu lượt 1 | Vết lượt 2–4, đếm (bài 1) |
| 18–28 | Concept | Chiếu mã, cho chạy ca biên | Dự đoán rồi chạy bài 2 |
| 28–38 | Concept | Chiếu Hình 2, phát bảng sắp sai | Làm bài 3, 4 |
| 38–45 | Conclusion | Chốt: số bước phụ thuộc dữ liệu, kiểm ca biên, trục từ 0 | Phiếu ra cửa |

**Bước 6. Storyboard video (khoảng 60 giây).** Quay tay và thẻ số, phụ đề chữ to.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | 6 thẻ chưa sắp | "Đổi chỗ hai thẻ cạnh nhau nếu thẻ trước lớn hơn." |
| 2 | 51 trượt về cuối | "Hết lượt 1, số lớn nhất về cuối: 5 so sánh, 4 đổi chỗ." |
| 3 | Lượt 4 không đổi chỗ | "Không đổi lần nào: dừng. Tổng 14 so sánh." |
| 4 | Hai biểu đồ cạnh nhau | "Trục từ 5 làm cột nhỏ trông nhỏ hơn thật." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: chạy mã với 5 ca ở mục 7; điền prompt `p-k44-cb` với *lop* = 11, *day_so* = "60, 12, 45, 12, 30, 7, 51", *chu_de_du_lieu* = "số phút đọc sách mỗi tuần của 7 nhóm (giả lập)"; chạy lại mọi bảng vết AI đưa ra.

**Phiếu học tập – Nổi bọt và biểu đồ** (in A4, dùng được khi không có màn hình; dữ liệu giả lập)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Dữ liệu: A 42, B 17, C 35, D 8, E 51, F 23 (lượt mượn sách tháng 10).

Bài 1. Vết nổi bọt tăng dần trên dãy 42, 17, 35, 8, 51, 23. Ghi dãy sau mỗi lượt, số so sánh, số đổi chỗ từng lượt.

Bài 2. Dự đoán số so sánh và đổi chỗ, rồi kiểm bằng mã: (a) 8, 17, 23, 35, 42, 51; (b) 51, 42, 35, 23, 17, 8; (c) dãy rỗng; (d) 3a, 3b, 1. Với (d), thứ tự 3a, 3b sau khi sắp là gì?

Bài 3. Bạn `HS_DEMO_14` sắp riêng cột "Lượt" tăng dần, được bảng: A 8, B 17, C 23, D 35, E 42, F 51. Chỉ ra hai dòng sai so với dữ liệu gốc. Vì sao sai?

Bài 4. Vẽ biểu đồ cột giảm dần trên giấy kẻ ô (1 ô = 5 lượt), trục từ 0. Với biểu đồ trục từ 5 ở Hình 2, cột E trông gấp bao nhiêu lần cột D? Tỉ số thật?

Bài 5 (thử thách). Sắp xếp chọn trên dãy bài 1 cần bao nhiêu phép so sánh? Có phụ thuộc dữ liệu không?

Phiếu ra cửa: "Số phép so sánh của nổi bọt có dừng sớm phụ thuộc vào ……"

## 7. Kiểm tra sản phẩm

Đáp án (đã chạy lại bằng mã ở Bước 3):

| Bài | Đáp án |
|---|---|
| 1 | Lượt 1: 17, 35, 8, 42, 23, 51 (5/4). Lượt 2: 17, 8, 35, 23, 42, 51 (4/2). Lượt 3: 8, 17, 23, 35, 42, 51 (3/2). Lượt 4: 2/0, dừng. Tổng 14/8 |
| 2 | (a) 5 so sánh, 0 đổi; (b) 15 so sánh, 15 đổi; (c) 0, 0; (d) 3 so sánh, 2 đổi, kết quả 1, 3a, 3b (giữ thứ tự) |
| 3 | Sai dòng A (thật 42, ghi 8) và các dòng khác; ví dụ D thật 8 nhưng ghi 35, F thật 23 nhưng ghi 51. Do tên CLB không di chuyển cùng số |
| 4 | Trục từ 5: (51 − 5) : (8 − 5) ≈ 15 lần; tỉ số thật 51 : 8 ≈ 6,4 |
| 5 | 5 + 4 + 3 + 2 + 1 = 15, không phụ thuộc dữ liệu |

Bài 3 chỉ B 17 là trùng ngẫu nhiên với dữ liệu gốc; 5 dòng còn lại đều sai. Chấp nhận khi HS chỉ ra ít nhất hai dòng sai và nêu đúng nguyên nhân.

Lỗi thường gặp và cách hỗ trợ:

- Đếm đổi chỗ thay so sánh: cho em đặt một viên phấn mỗi lần "nhìn" một cặp, một viên khác mỗi lần đổi.
- Quên dừng sớm: hỏi "lượt 4 có đổi lần nào không?".
- Ca (d) dùng `>=`: chạy lại với thẻ 3a, 3b để thấy chúng đổi chỗ.
- Biểu đồ thiếu đơn vị: đối chiếu checklist.

Checklist sản phẩm:

- [ ] Hàm không sửa danh sách gốc; in đúng `([8, 17, 23, 35, 42, 51], 14, 8)`.
- [ ] Đã chạy đủ ca biên (rỗng, đã sắp, ngược, bằng nhau).
- [ ] Biểu đồ sắp giảm dần, trục từ 0, có tiêu đề, đơn vị, "dữ liệu giả lập".
- [ ] Tên CLB đi cùng số khi sắp.

Ca kiểm thử (đầu vào → kết quả đúng):

| Đầu vào | Kết quả đúng (dãy, so sánh, đổi chỗ) |
|---|---|
| [42, 17, 35, 8, 51, 23] | [8, 17, 23, 35, 42, 51], 14, 8 |
| [8, 17, 23, 35, 42, 51] | không đổi, 5, 0 |
| [51, 42, 35, 23, 17, 8] | tăng dần, 15, 15 |
| [] | [], 0, 0 |
| [5] | [5], 0, 0 |
| [3, 3, 1] | [1, 3, 3], 3, 2 |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: thư viện có 30 CLB. HS dự đoán số so sánh tối đa (30 × 29 : 2 = 435) và tối thiểu (29), rồi chạy mã với dãy ngẫu nhiên giả lập để thấy số thật nằm giữa. Nhóm khá sửa hàm để sắp giảm dần và in trạng thái sau mỗi lượt; nhóm cần hỗ trợ làm lại bài 1 với thẻ.

Không có phòng máy: phần vết dùng thẻ, phần mã thay bằng "chạy tay" theo bảng biến `i, j, so_sanh, doi_cho` trên bản in; biểu đồ vẽ trên giấy kẻ ô. Đánh giá HS THPT thực hiện theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm. AI không chấm bài. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Tin học (GV tự làm, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng lỗi giả lập mục 1 | "Vì sao 17 em ghi 15?" |
| 4–12 | Cặp GV vết bài 1 bằng thẻ | "Lượt nào không đổi chỗ?" |
| 12–20 | Chạy mã với 6 ca ở mục 7, thử đổi `>` thành `>=` | "Ca nào lộ lỗi `>=`?" |
| 20–26 | Mỗi GV tìm lỗi trong Hình 2 và bài 3 | "Đo tỉ số trên bản in thế nào?" |
| 26–30 | Thống nhất dự giờ: quan sát HS dự đoán trước khi chạy | "Không chấm theo điều gì?" |

Bản 15 phút: phút 0–4, chạy 3 ca (mẫu, đã sắp, bằng nhau) trong 7 phút, chốt 4 phút. Đồng đẳng: người dự ghi câu HS nói có chữ "lượt", "dừng", "trục". Hỗ trợ 1:1: GV ít dạy Python dùng phần thẻ và bảng biến; TTCM ngồi cạnh khi GV chạy mã lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Kiểm thử bằng ca biên", không chấm theo tốc độ gõ mã.

Minh chứng nộp: **P5** – prompt `p-k44-cb` đã điền và một bảng vết AI đưa ra mà GV đã sửa; **P7** – phiếu dự giờ, ảnh biểu đồ HS đạt checklist đã che mã.

Hành động tiếp theo: tiết sau so sánh nổi bọt với sắp xếp chọn trên cùng ca biên; tổ ghi số HS dự đoán đúng ca dãy đã sắp ở đầu và cuối chủ đề.
