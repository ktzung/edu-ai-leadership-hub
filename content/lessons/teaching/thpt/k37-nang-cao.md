---
id: kit-k37-nang-cao
kind: kit
code: K37
title: Lập bản đồ điện trường bằng điện tích thử – E = F/q, chồng chất và đường sức
summary: "HS lớp 11 viết đúng E = F/q nhưng tin cường độ điện trường thay đổi khi đổi điện tích thử và vẽ đường sức cắt nhau. Kit cho HS tính, vẽ vectơ E trên giấy kẻ ô quanh một điện tích điểm và một cặp điện tích trái dấu, rồi kiểm tra hình đường sức bằng số liệu."
levels: [THPT]
grades: ["11"]
subject: Vật lý
topic: Điện trường, cường độ điện trường E = F/q, điện trường của điện tích điểm, nguyên lý chồng chất, đường sức điện
pedagogicalProblem: "HS coi E = F/q là 'E phụ thuộc q'; cộng độ lớn thay vì cộng vectơ khi có hai điện tích; hiểu đường sức là quỹ đạo của điện tích và vẽ đường sức cắt nhau."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - "HS tính đúng E của điện tích điểm Q = +4,0 nC tại r = 0,10 m; 0,20 m; 0,30 m và nêu quy luật tỉ lệ nghịch với r²"
  - "HS chứng minh bằng số liệu rằng đổi điện tích thử q thì F đổi nhưng E = F/q không đổi"
  - "HS cộng vectơ để tìm E tại ít nhất 2 điểm của hệ hai điện tích trái dấu và đối chiếu với hình đường sức"
prerequisites:
  - HS đã học định luật Coulomb, biết cộng hai vectơ bằng quy tắc hình bình hành
  - GV in giấy kẻ ô A3, chuẩn bị thước nhựa, giấy vụn cho thí nghiệm nhiễm điện an toàn
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k37-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [điện trường, cường độ điện trường, E = F/q, điện tích thử, đường sức điện, chồng chất điện trường, lưỡng cực điện, Coulomb, vật lý 11, vectơ]
assessment:
  rubric:
    - criterion: Hiểu E là đại lượng của điện trường
      levels:
        - "Cho rằng E tăng khi q tăng"
        - "Tính đúng E nhưng không giải thích vì sao không phụ thuộc q"
        - "Dùng bảng F, q chứng minh E = F/q không đổi; nêu chiều lực với q âm"
        - "Như mức 2, liên hệ với E = k|Q|/r² chỉ chứa Q và r"
    - criterion: Chồng chất và đường sức
      levels:
        - "Cộng độ lớn, vẽ đường sức cắt nhau"
        - "Vẽ đúng chiều từng vectơ thành phần nhưng cộng sai"
        - "Cộng vectơ đúng tại I và P; vectơ tổng tiếp tuyến với đường sức"
        - "Như mức 2, giải thích vì sao hai đường sức không thể cắt nhau"
  questions:
    - q: "Điện tích điểm Q = +4,0 nC trong không khí (k = 9,0 × 10⁹ N·m²/C²). Cường độ điện trường tại điểm cách Q 0,20 m là"
      options:
        - "900 V/m"
        - "1800 V/m"
        - "3600 V/m"
      answer: 0
      explain: "E = kQ/r² = 9,0 × 10⁹ × 4,0 × 10⁻⁹ : 0,04 = 900 V/m. 3600 V/m là giá trị tại 0,10 m; r gấp đôi thì E giảm 4 lần."
    - q: "Tại M1, thay điện tích thử 1,0 nC bằng 2,0 nC thì"
      options:
        - "F gấp đôi, E không đổi"
        - "F và E cùng gấp đôi"
        - "F không đổi, E giảm một nửa"
      answer: 0
      explain: "E do Q tạo ra, không phụ thuộc q. F = qE nên q gấp đôi thì F gấp đôi; F/q vẫn bằng 3600 V/m."
    - q: "Hai điện tích +4,0 nC đặt cách nhau 0,20 m. Cường độ điện trường tại trung điểm là"
      options:
        - "0 V/m"
        - "7200 V/m"
        - "3600 V/m"
      answer: 0
      explain: "Hai vectơ 3600 V/m cùng độ lớn, ngược chiều nên triệt tiêu. Chỉ với hai điện tích trái dấu thì E tại trung điểm mới bằng 7200 V/m."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Vật lý THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Vật lý **Trường Minh Họa** (giả lập) chấm bài kiểm tra 15 phút của lớp 11A5 (38 HS) về điện trường. Thống kê lỗi (dữ liệu giả lập):

| Lỗi | Số HS |
|---|---:|
| Ghi "q tăng gấp đôi thì E tăng gấp đôi" | 16 |
| Tính E tại trung điểm hai điện tích trái dấu bằng 0 (trừ độ lớn) | 12 |
| Vẽ hai đường sức cắt nhau | 9 |
| Cho rằng điện tích dương thả ra sẽ chạy đúng theo đường sức cong | 21 |

GV E nhận xét: HS thuộc công thức nhưng không có "hình ảnh" về điện trường. Nếu tiếp tục dạy bằng bài tập thay số, lỗi chuyển sang bài tụ điện, điện thế và từ trường ở các chủ đề sau. Phòng thí nghiệm không có thiết bị tạo điện trường đo được bằng số, nên bài dùng mô hình tính toán và vẽ có kiểm chứng.

## 2. Hiểu bản chất

**Điện trường** là môi trường đặc biệt bao quanh điện tích, tác dụng lực lên điện tích khác đặt trong nó. Để "dò" điện trường, đặt một **điện tích thử** q nhỏ tại điểm cần xét và đo lực F. **Cường độ điện trường** E = F/q (vectơ): cùng chiều F nếu q > 0, ngược chiều F nếu q < 0. Đơn vị V/m (bằng N/C).

Tỉ số F/q không đổi khi đổi q, vì F tỉ lệ với q. Với điện tích điểm Q: E = k|Q|/r², chỉ chứa Q và r. Ẩn dụ: nhiệt độ phòng không phụ thuộc chiếc nhiệt kế; nhiệt kế nhỏ chỉ để đo mà không làm phòng nóng lên. Điện tích thử phải nhỏ để không làm thay đổi điện trường cần đo.

**Nguyên lý chồng chất**: điện trường của nhiều điện tích là tổng vectơ các điện trường thành phần. **Đường sức điện** là đường mà tiếp tuyến tại mỗi điểm trùng phương của vectơ E; chiều đi ra từ điện tích dương, đi vào điện tích âm; nơi đường sức dày thì E lớn. Tại mỗi điểm E chỉ có một hướng, nên hai đường sức không cắt nhau. Đường sức không phải quỹ đạo: điện tích có vận tốc ban đầu hoặc có quán tính sẽ không bám theo đường cong.

Giả thiết mô hình: điện tích điểm đứng yên trong không khí (coi như chân không, ε ≈ 1), k = 9,0 × 10⁹ N·m²/C²; điện tích thử đủ nhỏ; số liệu là tính toán, không phải số đo.

**Ví dụ đúng**: tại M1 (r = 0,10 m), q = 1,0 nC chịu F = 3,6 × 10⁻⁶ N; q = 2,0 nC chịu F = 7,2 × 10⁻⁶ N; cả hai cho E = 3600 V/m. **Phản ví dụ**: "điện tích thử lớn hơn thì điện trường mạnh hơn"; hoặc lấy 3600 − 3600 = 0 cho trung điểm hai điện tích trái dấu (hai vectơ cùng chiều, phải cộng).

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Lực điện F | Tác dụng lên một điện tích cụ thể | Cường độ điện trường E |
| Cường độ E | Đặc trưng của điện trường tại một điểm | Đại lượng phụ thuộc q |
| Đường sức | Đường có tiếp tuyến theo E | Quỹ đạo chuyển động |
| Chồng chất | Cộng vectơ | Cộng độ lớn |
| Điện tích thử | Nhỏ, dùng để dò | Điện tích tạo trường |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): nêu được khái niệm điện trường, định nghĩa cường độ điện trường; vận dụng E của điện tích điểm và nguyên lý chồng chất; dùng đường sức để mô tả điện trường. GV đối chiếu nguyên văn yêu cầu cần đạt môn Vật lý lớp 11 (chủ đề Trường điện – điện trường) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Thước nhựa cọ xát hút mẩu giấy từ xa: có "cái gì đó" quanh thước |
| Challenge – Thử thách | "Vẽ bản đồ của 'cái gì đó' quanh một điện tích và quanh hai điện tích trái dấu" |
| Concept – Khái niệm | Dò bằng điện tích thử, tính E = F/q; cộng vectơ; nối vectơ thành đường sức |
| Conclusion – Kết luận | E là của điện trường; chồng chất là cộng vectơ; đường sức không cắt nhau, không phải quỹ đạo |

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS học cách "nhìn thấy" một thứ không nhìn thấy bằng cách đo lực tại nhiều điểm rồi vẽ mũi tên. Dấu hiệu GV làm đúng: HS tự tính, tự vẽ mũi tên có tỉ lệ trên giấy kẻ ô; GV hỏi "mũi tên tổng có nằm dọc đường sức trên hình không?". Dấu hiệu chưa đúng: GV chiếu hình đường sức đẹp rồi cho chép; bài tập chỉ thay số vào E = kQ/r²; không ai hỏi vì sao đổi q mà E không đổi.

Ba câu hỏi trao đổi với GV:

1. "Bao nhiêu nhóm cộng đúng vectơ tại trung điểm, nhóm sai sửa nhờ câu hỏi nào?"
2. "HS kiểm hình đường sức với số liệu bằng cách nào?"
3. "Thí nghiệm nhiễm điện trong lớp có an toàn, có ai dùng thiết bị cao áp không?"

## 3. Quan sát trực quan

Quan sát bên trái: r tăng từ 0,10 m lên 0,20 m thì mũi tên E ngắn đi mấy lần? Bên phải: tại trung điểm I, hai vectơ thành phần cùng chiều hay ngược chiều? Mũi tên tổng có tiếp tuyến với đường sức đi qua I không?

<figure class="visual">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="k37nc-fig1-t k37nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k37nc-fig1-t">Vectơ cường độ điện trường của một điện tích điểm và đường sức của hai điện tích trái dấu</title>
  <desc id="k37nc-fig1-d">Bên trái: điện tích điểm Q = +4,0 nC ở tâm. Ba hàng, mỗi hàng vẽ Q và một điểm M1, M2, M3 cách Q lần lượt 0,10 m, 0,20 m, 0,30 m, theo tỉ lệ 500 px bằng 1 m. Vectơ E tại mỗi điểm hướng ra xa Q, dài tỉ lệ với độ lớn: 3600 V/m, 900 V/m, 400 V/m; khoảng cách gấp đôi thì E giảm 4 lần. Bên phải: hai điện tích +4,0 nC và −4,0 nC cách nhau 0,20 m, các đường sức tính theo nguyên lý chồng chất đi ra từ điện tích dương và vào điện tích âm, không cắt nhau. Tại trung điểm I, E tổng = 7200 V/m hướng về điện tích âm.</desc>
  <style>.k37ct{font:13px system-ui,sans-serif;fill:#10233f}.k37cb{font:700 13px system-ui,sans-serif;fill:#10233f}.k37cd{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <defs><marker id="k37nc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a33"/></marker></defs>
  <text x="20" y="30" class="k37cb">Q = +4,0 nC; E = k|Q| : r²</text>
  <path d="M53 80H194" stroke="#9aa7b8" stroke-width="1.5"/><circle cx="40" cy="80" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="40" y="85" class="k37cb" text-anchor="middle">+</text><circle cx="90" cy="80" r="4" fill="#10233f"/><path d="M90 80H180" stroke="#a33" stroke-width="3" marker-end="url(#k37nc-ar)"/>
  <text x="90" y="68" class="k37cb" text-anchor="middle">M1</text><text x="60" y="104" class="k37ct">r = 0,10 m; E = 3600 V/m</text>
  <path d="M53 160H176.5" stroke="#9aa7b8" stroke-width="1.5"/><circle cx="40" cy="160" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="40" y="165" class="k37cb" text-anchor="middle">+</text><circle cx="140" cy="160" r="4" fill="#10233f"/><path d="M140 160H162.5" stroke="#a33" stroke-width="3" marker-end="url(#k37nc-ar)"/>
  <text x="140" y="148" class="k37cb" text-anchor="middle">M2</text><text x="60" y="184" class="k37ct">r = 0,20 m; E = 900 V/m</text>
  <path d="M53 240H214" stroke="#9aa7b8" stroke-width="1.5"/><circle cx="40" cy="240" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="40" y="245" class="k37cb" text-anchor="middle">+</text><circle cx="190" cy="240" r="4" fill="#10233f"/><path d="M190 240H200" stroke="#a33" stroke-width="3" marker-end="url(#k37nc-ar)"/>
  <text x="190" y="228" class="k37cb" text-anchor="middle">M3</text><text x="60" y="264" class="k37ct">r = 0,30 m; E = 400 V/m</text>
  <text x="20" y="300" class="k37ct">Trái: tỉ lệ 500 px = 1 m; mũi tên 1 px = 40 V/m.</text>
  <polyline points="472.1,153 483.5,146.7 495.2,141 507.3,136.3 519.9,133.3 532.9,132.5 545.8,134.2 558.2,137.9 570.1,143.1 581.6,149.2 588.5,153.2" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="472.1,167 483.5,173.3 495.2,179 507.3,183.7 519.9,186.7 532.9,187.5 545.8,185.8 558.2,182.1 570.1,176.9 581.6,170.8 588.5,166.8" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="467,147.9 473.8,136.8 481.3,126.2 489.8,116.3 499.6,107.8 510.8,101.3 523.2,97.7 536.2,97.5 548.7,100.7 560.1,107 570.1,115.3 578.6,125.1 586,135.8 592.7,146.9 593.2,147.8" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="467,172.1 473.8,183.2 481.3,193.8 489.8,203.7 499.6,212.2 510.8,218.7 523.2,222.3 536.2,222.5 548.7,219.3 560.1,213 570.1,204.7 578.6,194.9 586,184.2 592.7,173.1 593.2,172.2" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="458.8,146.1 458,133.1 457.7,120.1 458.3,107.1 460,94.2 462.8,81.5 467.1,69.2 472.8,57.6 480.1,46.9 489.1,37.4 499.5,29.8 511.3,24.3 523.9,21.4 536.9,21.4 549.6,24.2 561.4,29.7 571.8,37.4 580.8,46.8 588.1,57.5 593.8,69.2 597.9,81.5 600.7,94.2 602.3,107.1 602.8,120.1 602.4,133.1 601.5,146.1 601.4,147" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="458.8,173.9 458,186.9 457.7,199.9 458.3,212.9 460,225.8 462.8,238.5 467.1,250.8 472.8,262.4 480.1,273.1 489.1,282.6 499.5,290.2 511.3,295.7 523.9,298.6 536.9,298.6 549.6,295.8 561.4,290.3 571.8,282.6 580.8,273.2 588.1,262.5 593.8,250.8 597.9,238.5 600.7,225.8 602.3,212.9 602.8,199.9 602.4,186.9 601.5,173.9 601.4,173" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="450.1,150.1 441,140.8 432.2,131.3 423.6,121.5 415.3,111.5 407.4,101.2 399.8,90.6 392.6,79.8 385.8,68.7 379.4,57.4 373.5,45.8 368,34 363,22.1 361.1,17.4" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <polyline points="450.1,169.9 441,179.2 432.2,188.7 423.6,198.5 415.3,208.5 407.4,218.8 399.8,229.4 392.6,240.2 385.8,251.3 379.4,262.6 373.5,274.2 368,286 363,297.9 361.1,302.6" fill="none" stroke="#10233f" stroke-width="1.6"/>
  <path d="M474 160H586" stroke="#10233f" stroke-width="1.6"/><path d="M446 160H372M614 160H710" stroke="#10233f" stroke-width="1.6"/>
  <circle cx="460" cy="160" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="460" y="165" class="k37cb" text-anchor="middle">+</text>
  <circle cx="600" cy="160" r="13" fill="#10233f"/><text x="600" y="165" class="k37cb" text-anchor="middle" style="fill:#fff">−</text>
  <circle cx="530.0" cy="160" r="4" fill="#a33"/><path d="M530.0 160H570.0" stroke="#a33" stroke-width="3" marker-end="url(#k37nc-ar)"/>
  <rect x="468.0" y="184" width="124" height="20" fill="#fff"/><text x="530.0" y="199" class="k37cb" text-anchor="middle">I: E = 7200 V/m</text>
  <text x="380" y="300" class="k37ct">Phải: +4,0 nC và −4,0 nC cách 0,20 m (khác tỉ lệ).</text>
</svg>
<figcaption>Hình 1. Vectơ E của điện tích điểm +4,0 nC và đường sức của cặp ±4,0 nC tính theo nguyên lý chồng chất (minh họa nguyên bản, mô hình điện tích điểm trong không khí).</figcaption>
</figure>

Hình phải được tính bằng cách đi từng bước nhỏ theo hướng E tổng, nên đường cong đúng hình dạng của mô hình. Đường sức thưa dần khi ra xa: E nhỏ dần. Câu hỏi thêm cho HS: "Gần điện tích nào đường sức dày nhất? Có chỗ nào hai đường chạm nhau không?". Hai bên dùng tỉ lệ khác nhau, GV nhắc HS không so độ dài mũi tên giữa hai bên.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: giấy kẻ ô, thước, máy tính cầm tay | Tính E, vẽ vectơ theo tỉ lệ, nối đường sức | Rẻ, in được | Tốn thời gian tính; chỉ vài điểm | **Bắt buộc có** – HS phải tự cộng vectơ |
| AI chat (cho GV) | Prompt `p-k37-nc` sinh bảng điểm dò, đáp án, câu hỏi gợi mở | Tùy dịch vụ, kiểm tra trang chính thức | Hay sai lũy thừa 10, cộng độ lớn thay vì vectơ | Khi cần nhiều bộ số cho các nhóm |
| AI Agent | Viết bảng tính tự tính E tại lưới điểm | Cần môi trường được phép; GV xem công thức | Phải chạy thử với số đã biết | Tổ muốn dùng lại nhiều năm |
| Nền tảng sẵn có: bảng tính hoặc mô phỏng điện trường trực tuyến (ví dụ PhET) | Đặt điện tích, xem vectơ, đường sức | Miễn phí hay không: kiểm tra trang chính thức; cần mạng | Chưa kiểm thử trên tài khoản thật; HS dễ chỉ "xem" | Đối chiếu sau khi HS đã vẽ tay |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** Mỗi nhóm 4 HS: giấy kẻ ô A3 in sẵn hai điện tích, máy tính cầm tay, thước, bút hai màu. Quy ước tỉ lệ: 1 ô (1 cm) = 0,02 m; mũi tên 1 cm = 1000 V/m. Cả lớp: một thước nhựa, khăn len khô, giấy vụn. Lỗi thường gặp: quên đổi nC sang C (4,0 nC = 4,0 × 10⁻⁹ C) hoặc cm sang m. Cách sửa: ô "đổi đơn vị" đầu phiếu, kiểm trước khi tính.

**Bước 2. An toàn.** Chỉ làm thí nghiệm nhiễm điện do cọ xát (thước nhựa, khăn khô) – điện tích rất nhỏ, an toàn. Không dùng điện lưới, không tự chế bộ tạo điện áp cao. Máy phát tĩnh điện của phòng thí nghiệm (nếu có) chỉ do GV vận hành theo hướng dẫn thiết bị; người dùng thiết bị y tế cấy ghép đứng xa; không chạm quả cầu.

**Bước 3. Tính bảng E của một điện tích.** Q = +4,0 nC, các điểm M1, M2, M3 ở r = 0,10; 0,20; 0,30 m. HS tính kQ/r², rồi với q = 1,0 nC và 2,0 nC tính F = qE. Kết quả đúng: 3600, 900, 400 V/m. Lỗi thường gặp: bình phương quên r (ra 360 V/m). Hỏi lại: "r gấp đôi, E giảm mấy lần?".

**Bước 4. Chồng chất cho cặp trái dấu.** +4,0 nC tại A, −4,0 nC tại B, AB = 0,20 m. Điểm I (trung điểm), N (trên đường AB, ngoài đoạn, cách B 0,10 m), P (trên trung trực, cách I 0,10 m). HS vẽ hai vectơ thành phần rồi cộng.

**Bước 5. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Cọ thước, hút giấy vụn ở 1–2 cm | Quan sát; trả lời "lực truyền qua gì?" |
| 5–8 | Challenge | Giao nhiệm vụ "bản đồ điện trường" | Dự đoán: đổi q thì E đổi không? |
| 8–18 | Concept | Kiểm đổi đơn vị từng nhóm | Bước 3: bảng E và F; vẽ 3 vectơ theo tỉ lệ |
| 18–32 | Concept | Gợi mở bằng câu hỏi chiều vectơ | Bước 4: cộng vectơ tại I, N, P trên giấy kẻ ô |
| 32–38 | Concept | Chiếu hình 1 (hoặc phát bản in) | Đặt vectơ tổng lên hình đường sức, kiểm tiếp tuyến |
| 38–45 | Conclusion | Chốt bốn ý ở khung 4C | Phiếu ra cửa |

**Bước 6. Prompt `p-k37-nc` (cho GV).** Điền độ lớn điện tích, khoảng cách, tọa độ điểm dò. Tự tính lại từng E; gạch kết quả nào cộng độ lớn tại I của hai điện tích cùng dấu.

**Bước 7. Storyboard video (khoảng 60 giây)** cho lớp vắng hoặc ôn tập.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Thước hút giấy vụn | "Thước chưa chạm giấy mà giấy vẫn bị hút." |
| 2 | Điện tích thử 1 nC rồi 2 nC tại M1 | "Lực gấp đôi, nhưng F chia q vẫn là 3600 V/m." |
| 3 | Ba mũi tên ở 0,1; 0,2; 0,3 m | "Xa gấp đôi, điện trường yếu đi bốn lần." |
| 4 | Cặp ± và hai vectơ tại I | "Hai vectơ cùng chiều, cộng lại 7200 V/m." |
| 5 | Đường sức cặp ± | "Đường sức đi ra từ dương, vào âm, không bao giờ cắt nhau." |

## 6. Thực hành có hướng dẫn

GV tự làm trước tiết:

1. Tính lại bảng mục 7 bằng máy tính cầm tay, ghi riêng phần số và phần lũy thừa 10.
2. Vẽ một bản mẫu trên giấy kẻ ô với tỉ lệ 1 cm = 1000 V/m: M1 dài 3,6 cm, M2 0,9 cm, M3 0,4 cm; tại I mũi tên tổng dài 7,2 cm.
3. Điền prompt `p-k37-nc`: *lop* = 11, *dien_tich* = +4,0 nC tại A và −4,0 nC tại B, *khoang_cach* = 0,20 m, *diem_do* = I, N, P. So từng số với đáp án; đánh dấu chỗ AI làm tròn sai hoặc cộng độ lớn.
4. Chuẩn bị ba câu hỏi gợi mở cho lỗi tại I, tại P và lỗi "đường sức là quỹ đạo".

HS tự làm theo nhóm: mỗi nhóm nhận phiếu dưới đây, làm Bài 1–3 cá nhân trong 10 phút, rồi chia vai cho Bài 4: một em tính, một em vẽ, một em kiểm đơn vị, một em đối chiếu với hình đường sức.

**Phiếu học tập – Bản đồ điện trường** (in A3 hoặc A4; bản giấy dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Đổi đơn vị: 4,0 nC = …… C; 10 cm = …… m.

Bài 2. Điện tích Q = +4,0 nC.

| Điểm | r (m) | E (V/m) | F với q = 1,0 nC (N) | F với q = 2,0 nC (N) | F/q (V/m) |
|---|---|---|---|---|---|
| M1 | 0,10 | | | | |
| M2 | 0,20 | | | | |
| M3 | 0,30 | | | | |

Bài 3. Đặt q = −1,0 nC tại M1. Vẽ chiều E và chiều F.

Bài 4. Cặp +4,0 nC (A) và −4,0 nC (B), AB = 0,20 m. Tính và vẽ E tổng tại I, N, P.

Bài 5. Đặt ba vectơ tổng lên hình đường sức. Vectơ có tiếp tuyến với đường sức không?

Bài 6. Vì sao hai đường sức không thể cắt nhau? Trả lời trong 2 câu.

Phiếu ra cửa: "Đổi điện tích thử thì …… thay đổi, còn …… giữ nguyên, vì ……"

## 7. Kiểm tra sản phẩm

Đáp án (tính theo mô hình, k = 9,0 × 10⁹ N·m²/C²):

| Điểm | E (V/m) | F, q = 1,0 nC | F, q = 2,0 nC | F/q |
|---|---:|---:|---:|---:|
| M1 (0,10 m) | 3600 | 3,6 × 10⁻⁶ N | 7,2 × 10⁻⁶ N | 3600 |
| M2 (0,20 m) | 900 | 9,0 × 10⁻⁷ N | 1,8 × 10⁻⁶ N | 900 |
| M3 (0,30 m) | 400 | 4,0 × 10⁻⁷ N | 8,0 × 10⁻⁷ N | 400 |

- Bài 1: 4,0 × 10⁻⁹ C; 0,10 m.
- Bài 3: E hướng ra xa Q; F trên điện tích âm hướng về phía Q, độ lớn 3,6 × 10⁻⁶ N.
- Bài 4: tại I hai vectơ 3600 V/m cùng hướng từ A sang B, tổng 7200 V/m hướng về B. Tại N: E do A là 400 V/m (rA = 0,30 m) hướng ra xa A, E do B là 3600 V/m hướng về B (ngược lại), tổng 3200 V/m hướng về B. Tại P: mỗi điện tích cách P = √0,02 ≈ 0,141 m, mỗi vectơ 1800 V/m; thành phần dọc trung trực triệt tiêu, tổng ≈ 2550 V/m (1800 × √2), song song AB, hướng từ phía A sang phía B.
- Bài 6: tại giao điểm sẽ có hai hướng E, trái với việc E tại một điểm chỉ có một hướng.

Lỗi thường gặp và cách hỗ trợ:

- Tại I ghi 0: hỏi "vectơ do điện tích âm hướng về đâu?".
- Tại P cộng 1800 + 1800 = 3600: cho vẽ hình bình hành trên giấy kẻ ô.
- Sai lũy thừa: viết riêng phần số và phần 10ⁿ.

Checklist GV:

- [ ] Mọi số trong phiếu khớp bảng đáp án.
- [ ] Giả thiết điện tích điểm, không khí, điện tích thử nhỏ được nói và ghi.
- [ ] HS vẽ tay trước khi xem hình hoặc mô phỏng.
- [ ] Không dùng thiết bị cao áp khi không có người vận hành được giao.

Ca kiểm thử (dùng để kiểm đầu ra AI hoặc bảng tính):

| Đầu vào | Kết quả đúng |
|---|---|
| Q = 4,0 nC, r = 0,10 m | 3600 V/m |
| Q = 4,0 nC, r = 0,30 m | 400 V/m |
| ±4,0 nC, AB = 0,20 m, trung điểm | 7200 V/m, hướng về điện tích âm |
| +4,0 nC và +4,0 nC, trung điểm | 0 V/m |
| ±4,0 nC, điểm P trên trung trực cách I 0,10 m | ≈ 2550 V/m, song song AB |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tìm điểm trên đường AB mà E = 0 khi đặt +4,0 nC tại A và +1,0 nC tại B (AB = 0,30 m): HS lập phương trình và tìm được điểm cách A 0,20 m. Nhóm khá giải thích vì sao với hai điện tích trái dấu bằng nhau không có điểm E = 0 trên đoạn AB. Liên hệ thực tế có kiểm soát: vì sao màn hình, quần áo len hút bụi; vì sao xe chở xăng có dây nối đất (chỉ nêu nguyên tắc, GV kiểm tra nguồn trong SGK).

Phương án ngoại tuyến, bản in: không máy chiếu thì phát hình 1 in đen trắng (nét liền, mũi tên, ký hiệu + và − đọc được không cần màu). Không có máy tính cầm tay: chia việc, mỗi nhóm tính một điểm, dán kết quả lên bảng lớp. Phân hóa: nhóm cần hỗ trợ làm M1–M3 và điểm I; nhóm khá làm N, P và bài tìm E = 0.

Nhận xét theo hướng tiến bộ: "Nhóm `HS_DEMO_31`–`HS_DEMO_34` đã vẽ đúng tỉ lệ và nhận ra E tại I là tổng. Lần sau nhóm kiểm chiều vectơ của điện tích âm trước khi cộng." Đánh giá HS THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Vật lý:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng lỗi giả lập mục 1, tổ đoán nguyên nhân | "Vì sao 16 em nghĩ E phụ thuộc q?" |
| 5–15 | Từng GV làm Bài 2 và Bài 4 (điểm I) trên phiếu | "Tại I, vì sao cộng chứ không trừ?" |
| 15–25 | Cặp GV làm điểm P, so hình bình hành trên giấy kẻ ô | "Thành phần nào triệt tiêu?" |
| 25–35 | Dùng prompt `p-k37-nc`, kiểm đầu ra bằng bảng ca kiểm thử mục 7 | "AI sai ở ca nào, phát hiện bằng gì?" |
| 35–45 | Thống nhất phiếu dự giờ: HS có tự cộng vectơ và kiểm với đường sức không | "Dấu hiệu nào cho thấy HS hiểu, không chỉ chép hình?" |

Bản 15 phút: phút 0–5, 5–15. Bản 30 phút: bỏ phần prompt. Hoạt động đồng đẳng: hai GV dự giờ chéo, ghi số nhóm cộng đúng tại I. Hỗ trợ 1:1: TTCM cùng GV chưa quen vẽ đường sức làm lại điểm P trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Chồng chất và đường sức", xem bản vẽ của HS chứ không đếm thời gian xem mô phỏng.

Minh chứng nộp: **P5** – prompt `p-k37-nc` đã điền và ghi chú các số đã sửa; **P7** – phiếu dự giờ, ảnh bản đồ điện trường của nhóm (không có mặt HS).

Hành động tiếp theo: dùng cùng giấy kẻ ô cho bài điện thế (đường đẳng thế vuông góc đường sức); tổ so số HS cộng đúng vectơ ở bài kiểm tra trước và sau chủ đề.
