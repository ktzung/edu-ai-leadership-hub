---
id: kit-k41-nang-cao
kind: kit
code: K41
title: Phân tích khí hậu theo vùng – ba trạm giả lập Bắc, Trung, Nam và câu hỏi "mưa nhiều có phải mùa mưa dài?"
summary: Kit giúp GV lớp 12 tổ chức tiết 45 phút để học sinh tính chỉ số khí hậu (nhiệt độ trung bình, biên độ, tháng lạnh, tổng mưa, độ dài và thời gian mùa mưa) cho ba trạm giả lập, đọc biểu đồ đường nhiệt độ và dải mùa mưa, rồi viết phân tích phân hóa khí hậu theo cấu trúc nhận định – số liệu – giải thích.
levels: [THPT]
grades: ["12"]
subject: Địa lý
topic: Sự phân hóa khí hậu theo vùng – so sánh chỉ số nhiệt, ẩm của ba trạm (số liệu giả lập)
pedagogicalProblem: 'Học sinh so sánh khí hậu các vùng bằng cảm nhận ("miền Nam nóng hơn") thay vì chỉ số, tính nhiệt độ trung bình năm bằng (cao nhất + thấp nhất) : 2, đồng nhất tổng lượng mưa lớn với mùa mưa dài và không tách nhận định có số liệu với phần giải thích nguyên nhân.'
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh tính đúng 6 chỉ số khí hậu cho mỗi trạm (nhiệt độ trung bình năm, biên độ nhiệt năm, số tháng dưới 18 °C, tổng mưa, số tháng mùa mưa, thời gian mùa mưa)
  - Học sinh đọc đúng biểu đồ đường nhiệt độ và dải mùa mưa, chỉ ra trạm có mùa mưa lệch về thu – đông
  - Học sinh viết đoạn phân tích phân hóa khí hậu gồm ít nhất 3 nhận định, mỗi nhận định có số liệu, phần giải thích ghi rõ là diễn giải theo SGK
prerequisites:
  - Học sinh đã đọc biểu đồ nhiệt độ – lượng mưa ở THCS và biết tính trung bình cộng
  - GV đọc mục 1 về số liệu giả lập; nếu dùng trạm thật, chuẩn bị số liệu từ Atlat Địa lí Việt Nam hoặc SGK có ghi trang
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k41-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [khí hậu, phân hóa khí hậu, biên độ nhiệt, mùa mưa, lượng mưa, nhiệt độ trung bình, địa lý 12, trạm khí tượng giả lập, biểu đồ khí hậu, Atlat, địa lý THPT]
assessment:
  rubric:
    - criterion: Tính chỉ số khí hậu
      levels:
        - "Sai phần lớn chỉ số hoặc thiếu đơn vị"
        - "Đúng tổng mưa và biên độ, sai nhiệt độ trung bình năm hoặc số tháng mùa mưa"
        - "Đúng 6 chỉ số cho cả ba trạm, có đơn vị"
        - "Như mức 2 và tự phát hiện ca ranh giới (tháng 18,0 °C, tháng 90 mm)"
    - criterion: Đọc biểu đồ và so sánh vùng
      levels:
        - "Mô tả từng trạm riêng, không so sánh"
        - "So sánh được nhiệt độ, bỏ qua mùa mưa"
        - "So sánh cả nhiệt và mưa, chỉ ra trạm có mùa mưa lệch thu – đông"
        - "Như mức 2 và chỉ ra tổng mưa lớn không đồng nghĩa mùa mưa dài, có số liệu"
    - criterion: Phân tích nhận định – số liệu – giải thích
      levels:
        - "Chỉ có nhận định chung"
        - "Có số liệu nhưng giải thích viết như sự thật đã chứng minh"
        - "Ít nhất 3 nhận định có số liệu, giải thích ghi là diễn giải theo SGK"
        - "Như mức 2 và nêu giới hạn của số liệu (một trạm, số liệu giả lập)"
  questions:
    - q: Trạm Bắc có nhiệt độ tháng cao nhất 29,5 °C, thấp nhất 16,5 °C. Biên độ nhiệt năm là bao nhiêu?
      options: ["13,0 °C", "23,8 °C", "46,0 °C"]
      answer: 0
      explain: Biên độ nhiệt năm = nhiệt độ tháng cao nhất − nhiệt độ tháng thấp nhất = 29,5 − 16,5 = 13,0 °C.
    - q: Trạm nào có tổng lượng mưa năm lớn nhất nhưng mùa mưa ngắn nhất?
      options: [Trạm Bắc, Trạm Trung, Trạm Nam]
      answer: 1
      explain: Trạm Trung 2 050 mm nhưng chỉ 5 tháng mùa mưa (VIII–XII); Trạm Nam 1 890 mm với 7 tháng.
    - q: Tháng XII của Trạm Bắc có nhiệt độ 18,0 °C. Theo quy ước "tháng lạnh là tháng dưới 18 °C", tháng này có tính không?
      options: [Có, Không]
      answer: 1
      explain: 18,0 không nhỏ hơn 18; Trạm Bắc chỉ có 2 tháng lạnh (I, II).
    - q: Nhiệt độ trung bình năm của một trạm tính thế nào?
      options:
        - (Tháng cao nhất + tháng thấp nhất) chia 2
        - Tổng nhiệt độ 12 tháng chia 12
        - Lấy nhiệt độ tháng VII
      answer: 1
      explain: Trạm Bắc 285 chia 12 bằng 23,75 °C; cách lấy (29,5 + 16,5) chia 2 ra 23,0 °C là sai.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Địa lý THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Địa lý **Trường Minh Họa** (trường giả lập) đọc 38 bài luyện đề lớp 12A (`HS_DEMO_01`–`HS_DEMO_38`) với câu: "So sánh và giải thích sự khác nhau về chế độ nhiệt, mưa giữa các trạm." Tổng hợp lỗi (dữ liệu giả lập):

| Hiện tượng | Số bài |
|---|---:|
| So sánh có đủ chỉ số và số liệu | 8 |
| Tính nhiệt độ trung bình năm bằng (cao nhất + thấp nhất) : 2 | 12 |
| Viết "trạm mưa nhiều nhất nên mùa mưa dài nhất" | 10 |
| Chỉ mô tả từng trạm, không so sánh | 5 |
| Giải thích nguyên nhân nhưng không có số liệu nào | 3 |

Hệ quả: bài viết dài nhưng không kiểm chứng được; học sinh bỏ sót đặc điểm quan trọng nhất là **thời gian** mùa mưa khác nhau giữa các vùng.

**Số liệu giả lập.** Ba trạm "Bắc Minh Họa", "Trung Minh Họa", "Nam Minh Họa" thuộc một vùng lãnh thổ tưởng tượng trải dài theo hướng bắc – nam, giáp biển phía đông. Số liệu do nhóm biên soạn đặt để học sinh luyện kỹ năng, **không phải số đo của trạm khí tượng thật**. Muốn dùng trạm thật, GV lấy số liệu từ Atlat Địa lí Việt Nam hoặc bảng số liệu trong SGK Địa lí 12, ghi tên trạm, nguồn, trang, rồi tự tính lại đáp án.

| Tháng | I | II | III | IV | V | VI | VII | VIII | IX | X | XI | XII |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bắc – nhiệt (°C) | 16,5 | 17,5 | 20,0 | 24,0 | 27,5 | 29,0 | 29,5 | 29,0 | 27,5 | 25,0 | 21,5 | 18,0 |
| Bắc – mưa (mm) | 20 | 30 | 45 | 90 | 190 | 240 | 290 | 320 | 250 | 130 | 45 | 20 |
| Trung – nhiệt (°C) | 21,0 | 22,0 | 24,0 | 26,5 | 28,5 | 29,5 | 29,5 | 29,0 | 27,5 | 26,0 | 24,0 | 21,5 |
| Trung – mưa (mm) | 90 | 30 | 25 | 30 | 60 | 80 | 85 | 120 | 350 | 600 | 380 | 200 |
| Nam – nhiệt (°C) | 26,0 | 27,0 | 28,0 | 29,0 | 28,5 | 27,5 | 27,0 | 27,0 | 27,0 | 26,5 | 26,5 | 26,0 |
| Nam – mưa (mm) | 10 | 5 | 15 | 50 | 210 | 300 | 290 | 270 | 330 | 260 | 110 | 40 |

## 2. Hiểu bản chất

**Phân tích khí hậu theo vùng** là so sánh các trạm bằng cùng một bộ chỉ số, rồi mới giải thích. Không có chỉ số chung thì "nóng hơn", "mưa nhiều hơn" chỉ là cảm nhận.

Ẩn dụ: so sánh ba học sinh qua sổ điểm cả năm. Không ai chỉ nhìn điểm cao nhất; ta xem điểm trung bình, độ dao động, và điểm cao rơi vào học kỳ nào. Khí hậu cũng vậy: trung bình, biên độ, và **mùa** của mưa.

Sáu chỉ số dùng trong bài:

| Chỉ số | Cách tính |
|---|---|
| Nhiệt độ trung bình năm | Tổng 12 tháng : 12 |
| Biên độ nhiệt năm | Tháng nóng nhất − tháng lạnh nhất |
| Số tháng lạnh | Số tháng dưới 18 °C (quy ước thường dùng; GV đối chiếu SGK) |
| Tổng lượng mưa năm | Cộng 12 tháng |
| Số tháng mùa mưa | Tháng có lượng mưa từ 100 mm trở lên (quy ước của bài; GV đối chiếu cách xác định trong SGK đang dùng) |
| Thời gian mùa mưa | Từ tháng nào đến tháng nào; tháng mưa lớn nhất |

| Dễ nhầm | Phân biệt |
|---|---|
| Tổng mưa và độ dài mùa mưa | Trạm Trung 2 050 mm nhưng 5 tháng; Trạm Nam 1 890 mm nhưng 7 tháng |
| Trung bình năm và trung bình hai cực | 285 : 12 = 23,75 khác (29,5 + 16,5) : 2 = 23,0 |
| Nhận định | "Biên độ nhiệt giảm dần từ bắc vào nam" – có số liệu, kiểm chứng được |
| Giải thích | "Do vĩ độ và ảnh hưởng của gió mùa mùa đông" – diễn giải, cần dẫn kiến thức SGK |

Ví dụ đúng: "Biên độ nhiệt giảm từ 13,0 °C (Bắc) xuống 8,5 °C (Trung) và 3,0 °C (Nam)." Phản ví dụ: "Miền Nam nóng quanh năm vì gần xích đạo" – có giải thích nhưng không có số, và với số liệu giả lập thì chưa được gắn với vùng thật.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): phân tích được sự phân hóa của khí hậu, thiên nhiên; khai thác bảng số liệu, biểu đồ để so sánh, giải thích. GV đối chiếu nguyên văn yêu cầu cần đạt môn Địa lý lớp 12 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Câu viết giả lập: "Trạm Trung mưa nhiều nhất nên mùa mưa dài nhất." Đúng không? |
| Challenge | "Dự đoán trạm có biên độ nhiệt lớn nhất và trạm có mùa mưa lệch nhất" |
| Concept | Tính 6 chỉ số, đọc Hình 1 và Hình 2, lập bảng so sánh |
| Conclusion | Viết đoạn phân tích nhận định – số liệu – giải thích (N–S–G) |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **so sánh bằng cùng một thước đo** rồi mới giải thích nguyên nhân. Dấu hiệu GV làm đúng: bảng chỉ số chung cho ba trạm; học sinh đọc được "mùa mưa" từ biểu đồ; phần giải thích được tách khỏi số liệu. Dấu hiệu chưa đúng: chép nhận xét mẫu; dùng số liệu tải trên mạng không ghi trạm, năm, nguồn; biểu đồ trục sai đơn vị.

Ba câu hỏi trao đổi với GV:

1. "Học sinh có tự phát hiện trạm mưa nhiều nhất lại có mùa mưa ngắn nhất không?"
2. "Số liệu này giả lập hay thật? Nếu thật, nguồn ghi ở đâu?"
3. "Trong đoạn phân tích, phần nào là số liệu, phần nào là giải thích?"

## 3. Quan sát trực quan

Quan sát Hình 1: đường nào dốc nhất (dao động lớn), đường nào gần như phẳng? Đường nào có điểm nằm dưới đường 18 °C, ở tháng nào?

<figure class="visual">
<svg viewBox="0 0 720 280" role="img" aria-labelledby="k41nc-fig1-t k41nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k41nc-fig1-t">Nhiệt độ trung bình tháng của ba trạm giả lập</title>
  <desc id="k41nc-fig1-d">Biểu đồ đường, trục ngang 12 tháng, trục đứng từ 15 đến 30 độ C. Trạm Bắc, nét liền, chấm tròn: từ 16,5 độ tháng I lên 29,5 độ tháng VII rồi xuống 18,0 độ tháng XII; tháng I và II nằm dưới đường đứt 18 độ. Trạm Trung, nét gạch, ô vuông: từ 21,0 lên 29,5 độ ở tháng VI và VII, xuống 21,5 độ tháng XII. Trạm Nam, nét chấm, tam giác: dao động hẹp từ 26,0 đến 29,0 độ, cao nhất tháng IV.</desc>
  <style>.k41t{font:12px system-ui,sans-serif;fill:#10233f}</style>
  <defs><marker id="k41nc-mc" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="4" refY="4"><circle cx="4" cy="4" r="3.2" fill="#10233f"/></marker><marker id="k41nc-ms" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="4" refY="4"><rect x="1" y="1" width="6" height="6" fill="#10233f"/></marker><marker id="k41nc-mt" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5"><path d="M4.5 0.5 L8.5 8 L0.5 8 Z" fill="#10233f"/></marker></defs>
  <g stroke="#d0d6df"><line x1="80" y1="50" x2="680" y2="50"/><line x1="80" y1="110" x2="680" y2="110"/><line x1="80" y1="170" x2="680" y2="170"/></g>
  <line x1="80" y1="194" x2="680" y2="194" stroke="#10233f" stroke-dasharray="6 4"/><text x="684" y="198" class="k41t">18</text>
  <line x1="80" y1="230" x2="680" y2="230" stroke="#10233f" stroke-width="2"/><line x1="80" y1="50" x2="80" y2="230" stroke="#10233f" stroke-width="2"/>
  <g class="k41t" text-anchor="end"><text x="72" y="234">15</text><text x="72" y="174">20</text><text x="72" y="114">25</text><text x="72" y="54">30</text><text x="72" y="36">°C</text></g>
  <g class="k41t" text-anchor="middle"><text x="105" y="248">I</text><text x="155" y="248">II</text><text x="205" y="248">III</text><text x="255" y="248">IV</text><text x="305" y="248">V</text><text x="355" y="248">VI</text><text x="405" y="248">VII</text><text x="455" y="248">VIII</text><text x="505" y="248">IX</text><text x="555" y="248">X</text><text x="605" y="248">XI</text><text x="655" y="248">XII</text></g>
  <g fill="none" stroke="#10233f" stroke-width="2">
  <polyline points="105,212 155,200 205,170 255,122 305,80 355,62 405,56 455,62 505,80 555,110 605,152 655,194" marker-start="url(#k41nc-mc)" marker-mid="url(#k41nc-mc)" marker-end="url(#k41nc-mc)"/>
  <polyline points="105,158 155,146 205,122 255,92 305,68 355,56 405,56 455,62 505,80 555,98 605,122 655,152" stroke-dasharray="8 5" marker-start="url(#k41nc-ms)" marker-mid="url(#k41nc-ms)" marker-end="url(#k41nc-ms)"/>
  <polyline points="105,98 155,86 205,74 255,62 305,68 355,80 405,86 455,86 505,86 555,92 605,92 655,98" stroke-dasharray="2 4" marker-start="url(#k41nc-mt)" marker-mid="url(#k41nc-mt)" marker-end="url(#k41nc-mt)"/>
  </g>
  <g class="k41t"><text x="96" y="20">● nét liền: Trạm Bắc</text><text x="286" y="20">■ nét gạch: Trạm Trung</text><text x="486" y="20">▲ nét chấm: Trạm Nam</text></g>
  <text x="360" y="272" text-anchor="middle" class="k41t">Số liệu giả lập. Đường đứt: 18 °C (quy ước tháng lạnh).</text>
</svg>
<figcaption>Hình 1. Nhiệt độ trung bình tháng ba trạm (minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Quan sát Hình 2: ô tô đậm là tháng mùa mưa. Mùa mưa của trạm nào bắt đầu muộn nhất? Trạm nào có tháng mưa lớn nhất, rơi vào tháng mấy?

<figure class="visual">
<svg viewBox="0 0 720 190" role="img" aria-labelledby="k41nc-fig2-t k41nc-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k41nc-fig2-t">Dải lượng mưa tháng và mùa mưa của ba trạm giả lập</title>
  <desc id="k41nc-fig2-d">Bảng dải 3 hàng, 12 cột tháng, mỗi ô ghi lượng mưa mm. Ô tô đậm là tháng từ 100 mm trở lên. Trạm Bắc: mùa mưa tháng V đến X, tổng 1670 mm. Trạm Trung: mùa mưa tháng VIII đến XII, tháng X 600 mm, tổng 2050 mm. Trạm Nam: mùa mưa tháng V đến XI, tổng 1890 mm; tháng I đến III rất ít mưa.</desc>
  <style>.k41r{font:12px system-ui,sans-serif;fill:#10233f}.k41q{font:700 12px system-ui,sans-serif;fill:#fff}</style>
  <g class="k41r" text-anchor="middle"><text x="180" y="40">I</text><text x="220" y="40">II</text><text x="260" y="40">III</text><text x="300" y="40">IV</text><text x="340" y="40">V</text><text x="380" y="40">VI</text><text x="420" y="40">VII</text><text x="460" y="40">VIII</text><text x="500" y="40">IX</text><text x="540" y="40">X</text><text x="580" y="40">XI</text><text x="620" y="40">XII</text></g>
  <g class="k41r" text-anchor="end"><text x="152" y="70">Trạm Bắc</text><text x="152" y="108">Trạm Trung</text><text x="152" y="146">Trạm Nam</text></g>
  <g stroke="#10233f" fill="#fff"><rect x="160" y="48" width="480" height="34"/><rect x="160" y="86" width="480" height="34"/><rect x="160" y="124" width="480" height="34"/></g>
  <g fill="#2d3e57"><rect x="320" y="48" width="240" height="34"/><rect x="440" y="86" width="200" height="34"/><rect x="320" y="124" width="280" height="34"/></g>
  <g class="k41r" text-anchor="middle"><text x="180" y="70">20</text><text x="220" y="70">30</text><text x="260" y="70">45</text><text x="300" y="70">90</text><text x="580" y="70">45</text><text x="620" y="70">20</text><text x="180" y="108">90</text><text x="220" y="108">30</text><text x="260" y="108">25</text><text x="300" y="108">30</text><text x="340" y="108">60</text><text x="380" y="108">80</text><text x="420" y="108">85</text><text x="180" y="146">10</text><text x="220" y="146">5</text><text x="260" y="146">15</text><text x="300" y="146">50</text><text x="620" y="146">40</text></g>
  <g class="k41q" text-anchor="middle"><text x="340" y="70">190</text><text x="380" y="70">240</text><text x="420" y="70">290</text><text x="460" y="70">320</text><text x="500" y="70">250</text><text x="540" y="70">130</text><text x="460" y="108">120</text><text x="500" y="108">350</text><text x="540" y="108">600</text><text x="580" y="108">380</text><text x="620" y="108">200</text><text x="340" y="146">210</text><text x="380" y="146">300</text><text x="420" y="146">290</text><text x="460" y="146">270</text><text x="500" y="146">330</text><text x="540" y="146">260</text><text x="580" y="146">110</text></g>
  <g class="k41r"><text x="648" y="70">1670 mm</text><text x="648" y="108">2050 mm</text><text x="648" y="146">1890 mm</text></g>
  <text x="360" y="180" text-anchor="middle" class="k41r">Ô đậm chữ trắng: tháng từ 100 mm trở lên (mùa mưa theo quy ước bài). Số liệu giả lập.</text>
</svg>
<figcaption>Hình 2. Lượng mưa tháng và mùa mưa ba trạm (minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Đọc kết hợp: Trạm Trung có đường nhiệt cao vào tháng VI–VII nhưng mùa mưa dồn vào VIII–XII, tức mưa lệch về thu – đông. Trạm Nam có ba tháng đầu năm gần như không mưa.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: phiếu in, máy tính cầm tay | Tính 6 chỉ số, tô dải mùa mưa bằng bút chì | Phiếu A4 | Mất thời gian cộng 36 số | **Mặc định** |
| Bảng tính | `=AVERAGE`, `=MAX−MIN`, `=SUM`, `=COUNTIF(dải;">=100")` cho từng trạm | Phòng máy | Gõ sai ô, sai dấu phân cách | Lớp có phòng máy, để tự kiểm |
| AI chat (cho GV) | Soạn câu hỏi phân tích, kiểm tra đáp án qua prompt `p-k41-nc` | Kiểm tra trang chính thức tại thời điểm dùng | Có thể cộng sai, gắn số liệu giả lập với vùng thật | Cần câu hỏi phân hóa; GV tính lại |
| AI Agent | Tự tải số liệu trạm, vẽ biểu đồ | Cần môi trường được phép | Số liệu không rõ năm, nguồn, giấy phép | Không dùng cho tiết này |
| Nền tảng sẵn có: Lab L14 | Phần Bản đồ: hướng, độ cao Tỉnh Minh Họa | Trình duyệt, chạy cục bộ | Không có số liệu khí hậu | Chỉ dùng khi liên hệ địa hình với mưa |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In bảng số liệu mục 1, Hình 1, Hình 2 bản trống (dải chưa tô). Nhóm 3 người, mỗi người phụ trách một trạm, sau đó ghép bảng.

**Bước 2. Tính chỉ số.** Đáp án cho GV:

| Chỉ số | Trạm Bắc | Trạm Trung | Trạm Nam |
|---|---|---|---|
| Tổng nhiệt 12 tháng | 285,0 | 309,0 | 326,0 |
| Nhiệt độ TB năm (°C) | 23,75 ≈ 23,8 | 25,75 ≈ 25,8 | 27,17 ≈ 27,2 |
| Biên độ nhiệt năm (°C) | 29,5 − 16,5 = 13,0 | 29,5 − 21,0 = 8,5 | 29,0 − 26,0 = 3,0 |
| Số tháng dưới 18 °C | 2 (I, II) | 0 | 0 |
| Tổng mưa (mm) | 1 670 | 2 050 | 1 890 |
| Mùa mưa (từ 100 mm) | V–X, 6 tháng | VIII–XII, 5 tháng | V–XI, 7 tháng |
| Tháng mưa lớn nhất | VIII (320) | X (600) | IX (330) |

Lỗi thường gặp: (a) (cao nhất + thấp nhất) : 2; sửa: cho tính cả hai cách với Trạm Bắc, thấy 23,0 khác 23,75; (b) tính tháng XII (18,0) là tháng lạnh; sửa: đọc lại "dưới 18"; (c) tính tháng I Trạm Trung (90 mm) vào mùa mưa; sửa: 90 mm chưa tới 100 mm.

**Bước 3. Tô dải mùa mưa.** Học sinh tô ô từ 100 mm trở lên trên Hình 2 bản trống, so với bản đáp án. Kết quả nhìn thấy: ba dải lệch nhau, dải Trung dịch sang phải.

**Bước 4. Đọc Hình 1.** Hỏi: "Đường nào có điểm dưới đường 18 °C?" (Bắc, tháng I, II). "Đường nào gần phẳng?" (Nam, biên độ 3,0). Lỗi: đọc đường nét chấm thành Trạm Bắc. Sửa: dựa vào ký hiệu tam giác trong chú giải, không dựa vào vị trí.

**Bước 5. Viết N–S–G.** Mỗi nhận định một dòng: **N**hận định – **S**ố liệu – **G**iải thích (ghi "theo SGK …"). Lỗi: viết G trước, rồi chọn số liệu cho hợp. Sửa: điền cột N và S trước, G sau cùng.

**Bước 6. Prompt `p-k41-nc` (GV làm trước, tùy chọn).** Dán bảng số liệu, nguồn, quy ước mùa mưa và tháng lạnh. AI soạn câu hỏi phân tích và bảng chỉ số; GV tính lại toàn bộ.

**Bước 7. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Chiếu câu "mưa nhiều nhất nên mùa mưa dài nhất" | Đoán đúng/sai |
| 4–7 | Challenge | Hỏi dự đoán biên độ, mùa mưa lệch | Ghi dự đoán |
| 7–20 | Concept | Đi kiểm phép tính | Mỗi em tính 6 chỉ số một trạm, ghép bảng nhóm |
| 20–27 | Concept | Phát Hình 2 trống, rồi chiếu Hình 1 | Tô dải mùa mưa, trả lời câu đọc biểu đồ |
| 27–33 | Concept | Đối chiếu đáp án Bước 2 | Sửa bảng, so dự đoán |
| 33–42 | Conclusion | Mẫu một dòng N–S–G | Viết 3 dòng N–S–G |
| 42–45 | Conclusion | Thu phiếu ra cửa | Trả lời câu Context bằng số |

**Bước 8. Storyboard video (tùy chọn, 90 giây, cho tiết ôn).**

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Câu "mưa nhiều nên mùa mưa dài" bị gạch dấu hỏi | "Đúng không? Kiểm bằng số" |
| 2 | Tay cộng 12 tháng nhiệt Trạm Bắc | "Trung bình năm = tổng : 12" |
| 3 | Hình 1, khoanh hai điểm dưới đường 18 °C | "Tháng lạnh: dưới 18 °C" |
| 4 | Hình 2, ba dải lệch nhau | "Tổng mưa khác độ dài mùa mưa" |
| 5 | Bảng N–S–G điền dần | "Số liệu trước, giải thích sau" |

## 6. Thực hành có hướng dẫn

GV tự làm trước: tính bảng Bước 2 bằng tay hoặc bảng tính; chạy prompt `p-k41-nc` với *lop* = 12, *bang_khi_hau* = bảng mục 1, *nguon_so_lieu* = "số liệu giả lập", *quy_uoc* = "tháng lạnh dưới 18 °C; tháng mùa mưa từ 100 mm"; tính lại mọi đáp án AI đưa ra.

**Phiếu học tập – Phân tích khí hậu ba trạm** (bản in A4, dùng được khi không có màn hình; số liệu giả lập)

Mã HS: `HS_DEMO_…` – Trạm phụ trách: ……

Bài 1. Tính 6 chỉ số cho trạm của em, ghi phép tính và đơn vị.

Bài 2. Ghép bảng nhóm. Trạm nào có biên độ lớn nhất, nhỏ nhất? Chênh nhau bao nhiêu độ?

Bài 3. Tô dải mùa mưa. Trạm nào có mùa mưa bắt đầu muộn nhất? Trạm nào có mùa khô rõ nhất (nêu tháng, số liệu)?

Bài 4. Câu "Trạm Trung mưa nhiều nhất nên mùa mưa dài nhất" đúng hay sai? Chứng minh bằng 2 số liệu.

Bài 5. Viết 3 dòng N–S–G:

| Nhận định | Số liệu | Giải thích (theo SGK …, ghi là diễn giải) |
|---|---|---|
| | | |

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 1 | Theo bảng Bước 2 |
| 2 | Lớn nhất Bắc 13,0 °C, nhỏ nhất Nam 3,0 °C, chênh 10,0 °C |
| 3 | Trung bắt đầu muộn nhất (VIII). Nam có mùa khô rõ: I–III chỉ 10, 5, 15 mm |
| 4 | Sai. Trung 2 050 mm nhưng 5 tháng mùa mưa; Nam 1 890 mm nhưng 7 tháng |
| 5 | Ví dụ: N "Biên độ nhiệt giảm dần từ bắc vào nam" – S "13,0; 8,5; 3,0 °C" – G "liên quan vĩ độ và gió mùa mùa đông, theo SGK …". N "Mưa tập trung trong mùa mưa" – S "Bắc 85,0%, Trung 80,5%, Nam 93,7% tổng mưa năm" – G tùy SGK |

Kiểm tra tỉ lệ mưa mùa mưa: Bắc 1 420 : 1 670 ≈ 85,0%; Trung 1 650 : 2 050 ≈ 80,5%; Nam 1 770 : 1 890 ≈ 93,7%.

Lỗi thường gặp: dùng cụm "miền Bắc, miền Nam" như thể số liệu giả lập là số liệu thật (sửa: gọi đúng "Trạm Bắc Minh Họa"); viết giải thích không có số; đọc trục nhiệt độ bắt đầu từ 0 trong khi Hình 1 bắt đầu từ 15 °C.

- [ ] Bảng số liệu ghi "giả lập" hoặc có tên trạm thật, nguồn, trang.
- [ ] Hình 1 đúng giá trị (mỗi 1 °C = 12 đơn vị trên trục), trục ghi đơn vị.
- [ ] Đáp án Bước 2 tính lại, khớp bảng tính.
- [ ] Giải thích trong N–S–G có dẫn SGK, ghi là diễn giải.

| Ca kiểm thử | Kết quả đúng |
|---|---|
| Tháng 18,0 °C | Không tính là tháng lạnh |
| Tháng 90 mm | Không thuộc mùa mưa |
| `=COUNTIF` dải mưa Trạm Nam với ">=100" | 7 |
| `=AVERAGE` nhiệt Trạm Trung | 25,75 |

## 8. Vận dụng sáng tạo

Tình huống mới: thêm "Trạm Cao Nguyên Minh Họa" giả lập ở độ cao 1 500 m, mỗi tháng nhiệt độ thấp hơn Trạm Nam 9,0 °C, lượng mưa giữ nguyên. Học sinh tính lại: nhiệt độ TB năm ≈ 18,2 °C (27,17 − 9,0), biên độ vẫn 3,0 °C, mùa mưa vẫn 7 tháng, và nhận ra độ cao làm giảm nhiệt nhưng không đổi biên độ khi trừ đều. Nhóm khá thảo luận: giả thiết "trừ đều 9 °C mỗi tháng" có hợp lý với thực tế không – đây là giới hạn của mô hình.

Dùng trạm thật: ở tiết sau, chọn ba trạm trong Atlat hoặc SGK, giữ nguyên quy trình 6 chỉ số và N–S–G; ghi nguồn từng con số.

Không có máy chiếu (phương án ngoại tuyến): in Hình 1, Hình 2 khổ A4; bảng số liệu đủ để làm toàn bài. Không có máy tính cầm tay: cho mỗi nhóm cộng một trạm, nhóm khác kiểm chéo. Học sinh cần hỗ trợ: chỉ tính 4 chỉ số (trung bình, biên độ, tổng mưa, số tháng mùa mưa).

Nhận xét theo hướng tiến bộ: "`HS_DEMO_25` có số liệu cho cả 3 nhận định; lần sau ghi nguồn SGK cho phần giải thích." Đánh giá học sinh THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm hay mức. AI không chấm bài. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Địa lý:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu câu Context, mỗi GV trả lời bằng số | "Cần chỉ số nào để bác câu này?" |
| 5–15 | Cặp GV tính 6 chỉ số một trạm | "Tháng XII Trạm Bắc có tính tháng lạnh không?" |
| 15–22 | Đọc Hình 1, Hình 2, kiểm tọa độ vài điểm | "Điểm tháng IV Trạm Bắc nằm ở đâu trên trục?" |
| 22–32 | Mỗi GV viết 2 dòng N–S–G, đổi chéo nhận xét | "Dòng nào giải thích trước khi có số?" |
| 32–40 | Thảo luận chuyển sang trạm thật: nguồn, năm, quy ước SGK | "Quy ước mùa mưa SGK đang dùng ghi thế nào?" |
| 40–45 | Thống nhất phiếu dự giờ | "Đếm số dòng N–S–G có đủ ba phần" |

Bản 15 phút: phút 0–15. Đồng đẳng: hai GV cùng khối chấm chung 5 bài N–S–G theo rubric, so độ lệch. Hỗ trợ 1:1: GV ngại bảng tính dùng đáp án Bước 2.

## 10. Đánh giá

GV tự chấm theo rubric 3 tiêu chí (0–3) và 4 câu hỏi có phản hồi. Người dự giờ ưu tiên tiêu chí "Phân tích nhận định – số liệu – giải thích".

Minh chứng: **P5** – prompt `p-k41-nc` đã điền, bảng chỉ số GV tính lại; **P7** – ảnh dải mùa mưa học sinh tô, 3 phiếu N–S–G (che mã HS), phiếu dự giờ.

Tiếp theo: áp dụng N–S–G cho các bài phân hóa thiên nhiên khác; tổ so tỉ lệ dòng phân tích có số liệu đầu và cuối học kỳ.
