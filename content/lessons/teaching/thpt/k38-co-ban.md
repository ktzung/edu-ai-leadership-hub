---
id: kit-k38-co-ban
kind: kit
code: K38
title: Viên sủi và giấm – ba yếu tố làm phản ứng nhanh hơn, đo bằng thời gian và thể tích khí
summary: "HS lớp 10 thuộc 'tăng nồng độ, nhiệt độ, diện tích bề mặt thì tốc độ tăng' nhưng không thiết kế được thí nghiệm công bằng và không giải thích bằng va chạm hạt. Kit cho HS đo thời gian sủi hết của viên sủi và thể tích CO₂ từ giấm với baking soda, xử lý bảng số liệu giả lập đối chiếu, giải thích bằng mô hình hạt."
levels: [THPT]
grades: ["10"]
subject: Hóa học
topic: Tốc độ phản ứng, tốc độ trung bình, các yếu tố ảnh hưởng (nồng độ, nhiệt độ, diện tích bề mặt) và thuyết va chạm
pedagogicalProblem: "HS học thuộc các yếu tố ảnh hưởng nhưng thay nhiều yếu tố cùng lúc khi làm thí nghiệm, nhầm 'thời gian dài' với 'tốc độ lớn', và giải thích bằng câu 'vì chất mạnh hơn' thay vì số va chạm hiệu quả."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - "HS thiết kế 3 thí nghiệm, mỗi thí nghiệm chỉ thay một yếu tố, ghi rõ biến thay đổi, biến đo, biến giữ cố định"
  - "HS tính tốc độ thoát khí trung bình (mL/s) và tốc độ tương đối 1/t từ bảng số liệu"
  - "HS giải thích ảnh hưởng của mỗi yếu tố bằng số va chạm và va chạm hiệu quả giữa các hạt"
prerequisites:
  - HS biết đọc thể tích trên ống đong, dùng đồng hồ bấm giây, viết phương trình hóa học đơn giản
  - GV chuẩn bị viên sủi vitamin C loại thường, giấm ăn, baking soda (NaHCO₃), nước ở ba nhiệt độ, kính bảo hộ
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k38-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [tốc độ phản ứng, yếu tố ảnh hưởng, nồng độ, nhiệt độ, diện tích bề mặt, thuyết va chạm, viên sủi, giấm, baking soda, CO2, hóa học 10, thí nghiệm an toàn]
assessment:
  rubric:
    - criterion: Thiết kế thí nghiệm công bằng
      levels:
        - "Thay nhiều yếu tố cùng lúc"
        - "Thay một yếu tố nhưng không ghi biến giữ cố định"
        - "Ba thí nghiệm, mỗi cái chỉ thay một yếu tố, ghi đủ ba loại biến"
        - "Như mức 2, đề xuất lặp lại và nêu sai số hệ thống (CO₂ tan một phần trong nước)"
    - criterion: Xử lý số liệu và giải thích
      levels:
        - "Kết luận 'thời gian dài thì phản ứng nhanh'"
        - "Đọc đúng xu hướng nhưng không tính tốc độ"
        - "Tính đúng mL/s hoặc 1/t; giải thích bằng va chạm"
        - "Như mức 2, phân biệt số va chạm với tỉ lệ va chạm hiệu quả khi tăng nhiệt độ"
  questions:
    - q: "Trong 20 s đầu, cốc giấm nguyên thu được 62 mL CO₂. Tốc độ thoát khí trung bình là"
      options:
        - "3,1 mL/s"
        - "0,32 mL/s"
        - "1240 mL/s"
      answer: 0
      explain: "Tốc độ trung bình = ΔV : Δt = 62 : 20 = 3,1 mL/s. 0,32 là 20 : 62 (đảo ngược), 1240 là phép nhân."
    - q: Nghiền viên sủi thành bột thì sủi hết nhanh hơn vì
      options:
        - Diện tích tiếp xúc tăng, nhiều hạt va chạm cùng lúc hơn
        - Khối lượng chất tăng lên
        - Nhiệt độ của nước tăng lên
      answer: 0
      explain: "Khối lượng và nhiệt độ giữ nguyên; chỉ diện tích bề mặt tiếp xúc với nước tăng, nên số va chạm trong mỗi giây tăng."
    - q: "Viên sủi sủi hết trong 80 s ở 15 °C và 40 s ở 25 °C. Tốc độ ở 25 °C so với 15 °C"
      options:
        - "Gấp 2 lần"
        - "Bằng một nửa"
        - "Không so được"
      answer: 0
      explain: "Tốc độ tương đối tỉ lệ nghịch với thời gian: 80 : 40 = 2. Thời gian ngắn hơn nghĩa là nhanh hơn."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Hóa học THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 10A3 của **Trường Minh Họa** (giả lập), 40 HS. GV G giao: "Chứng minh nhiệt độ ảnh hưởng đến tốc độ phản ứng bằng viên sủi". Kết quả nộp của 10 nhóm (dữ liệu giả lập):

| Cách làm của nhóm | Số nhóm |
|---|---:|
| Nước nóng hơn **và** viên to hơn ở cốc thứ hai | 4 |
| Cốc nóng dùng nửa viên bẻ vụn, cốc lạnh dùng nửa viên nguyên | 2 |
| Chỉ thay nhiệt độ, giữ lượng nước và mẩu viên như nhau | 3 |
| Không ghi thời gian, chỉ ghi "cốc nóng sủi mạnh hơn" | 1 |

Ba nhóm còn kết luận "cốc lạnh mất 80 giây nên phản ứng nhanh hơn". Nếu chỉ đọc kết luận trong SGK, HS không phân biệt được ảnh hưởng của từng yếu tố. Khi làm bài tập đồ thị nồng độ theo thời gian, các em đọc ngược xu hướng.

## 2. Hiểu bản chất

**Tốc độ phản ứng** cho biết lượng chất tham gia giảm hoặc lượng sản phẩm tăng trong một đơn vị thời gian. Trong bài, đo bằng **tốc độ thoát khí trung bình** ΔV : Δt (mL/s), hoặc **tốc độ tương đối** 1 : t khi đo thời gian phản ứng hết. Thời gian càng ngắn, tốc độ càng lớn.

**Thuyết va chạm** (mô hình): phản ứng xảy ra khi các hạt va chạm với nhau đủ năng lượng và đúng hướng – gọi là **va chạm hiệu quả**.

- Tăng **nồng độ**: nhiều hạt hơn trong cùng thể tích, số va chạm mỗi giây tăng.
- Tăng **diện tích bề mặt** chất rắn: nhiều hạt ở bề mặt được tiếp xúc cùng lúc.
- Tăng **nhiệt độ**: hạt chuyển động nhanh hơn, va chạm nhiều hơn và tỉ lệ va chạm đủ năng lượng tăng mạnh.

Ẩn dụ: một quầy bán vé. Nhiều người xếp hàng hơn (nồng độ), mở thêm cửa (diện tích bề mặt), mọi người đi nhanh và nhanh nhẹn hơn (nhiệt độ) – vé bán ra mỗi phút đều tăng, mỗi cách vì một lý do khác.

Phản ứng dùng trong bài (GV kiểm tra lại với SGK):

- Viên sủi: 3NaHCO₃ + C₆H₈O₇ → Na₃C₆H₅O₇ + 3CO₂ + 3H₂O (natri hiđrocacbonat với axit citric, chỉ xảy ra khi có nước).
- Giấm với baking soda: NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O.

**Ví dụ đúng**: cùng 1/4 viên sủi nguyên, cùng 100 mL nước, chỉ đổi nhiệt độ 15 °C, 25 °C, 35 °C. **Phản ví dụ**: cốc nóng thả viên bẻ vụn, cốc lạnh thả viên nguyên rồi nói "nhiệt độ làm nhanh" – không biết do nhiệt độ hay diện tích.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Tốc độ phản ứng | Lượng chất biến đổi mỗi giây | Thời gian phản ứng (tỉ lệ nghịch) |
| Va chạm hiệu quả | Va chạm đủ năng lượng, đúng hướng, gây phản ứng | Mọi va chạm |
| Diện tích bề mặt | Phần chất rắn tiếp xúc với chất lỏng | Khối lượng chất rắn |
| Biến giữ cố định | Yếu tố giữ như nhau giữa các cốc | Biến thay đổi |
| Số liệu giả lập | Số nhóm biên soạn đặt để đối chiếu | Số đo của lớp |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): nêu được khái niệm tốc độ phản ứng, tính tốc độ trung bình; trình bày và giải thích ảnh hưởng của nồng độ, nhiệt độ, diện tích bề mặt bằng thí nghiệm và mô hình va chạm. GV đối chiếu nguyên văn yêu cầu cần đạt môn Hóa học lớp 10 (chủ đề Tốc độ phản ứng hóa học) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Viên sủi trong cốc nước đá và cốc nước ấm; giấm chua và giấm pha loãng |
| Challenge – Thử thách | "Chứng minh riêng từng yếu tố, mỗi lần chỉ thay một thứ" |
| Concept – Khái niệm | Đo t hoặc V; tính tốc độ; vẽ mô hình hạt cho từng yếu tố |
| Conclusion – Kết luận | Mỗi yếu tố tăng tốc độ theo một cơ chế va chạm riêng; số liệu lớp khớp xu hướng |

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS học cách chứng minh một nguyên nhân bằng thí nghiệm công bằng, rồi giải thích bằng mô hình hạt. Dấu hiệu GV làm đúng: mỗi nhóm có bảng "thay – đo – giữ cố định"; HS tự tính mL/s; GV hỏi "vì sao cốc nóng nhanh hơn, hạt làm gì khác?". Dấu hiệu chưa đúng: GV làm thí nghiệm một mình, HS chép kết luận; HS kết luận "lâu hơn là nhanh hơn" mà không ai sửa; HS không đeo kính, đứng sát cốc.

Ba câu hỏi trao đổi với GV:

1. "Bao nhiêu nhóm giữ đúng biến cố định ở lần đầu, sau khi hỗ trợ là bao nhiêu?"
2. "Số đo của lớp lệch bảng giả lập bao nhiêu, HS giải thích ra sao?"
3. "Hóa chất, nước ấm được kiểm soát thế nào để an toàn?"

## 3. Quan sát trực quan

Quan sát bên trái: hai cốc cùng thể tích, cốc nào có nhiều hạt axit chạm vào lớp bột đáy cốc hơn trong mỗi giây? Bên phải: cột càng thấp nghĩa là nhanh hay chậm? Từ 15 °C lên 25 °C, chiều cao cột thay đổi mấy lần?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k38cb-fig1-t k38cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k38cb-fig1-t">Mô hình hạt theo nồng độ và biểu đồ thời gian sủi hết theo nhiệt độ, diện tích bề mặt</title>
  <desc id="k38cb-fig1-d">Bên trái: hai cốc vẽ mô hình hạt. Cốc giấm pha 1 phần giấm 3 phần nước có 4 hạt axit, cốc giấm nguyên có 16 hạt axit, đáy cốc là lớp bột baking soda; cốc đặc hơn có nhiều hạt chạm bề mặt hơn. Bên phải: biểu đồ cột thời gian sủi hết của một phần tư viên sủi (dữ liệu giả lập). Nhóm nhiệt độ, viên nguyên: 15 độ C 80 s, 25 độ C 40 s, 35 độ C 21 s. Nhóm diện tích bề mặt ở 25 độ C: nguyên mảnh 40 s, 4 mảnh 31 s, nghiền bột 14 s. Cột càng thấp thì phản ứng càng nhanh.</desc>
  <style>.k38at{font:13px system-ui,sans-serif;fill:#10233f}.k38ab{font:700 13px system-ui,sans-serif;fill:#10233f}.k38ad{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <path d="M20 40V230H150V40" fill="none" stroke="#10233f" stroke-width="2"/>
  <path d="M22 214H148" stroke="#10233f" stroke-width="10" stroke-dasharray="3 3"/>
  <circle cx="67" cy="75" r="6" fill="#10233f"/><circle cx="100" cy="64" r="6" fill="#10233f"/><circle cx="89" cy="104" r="6" fill="#10233f"/><circle cx="40" cy="123" r="6" fill="#10233f"/>
  <text x="85" y="252" class="k38ab" text-anchor="middle">Pha 1:3</text><text x="85" y="270" class="k38at" text-anchor="middle">4 hạt axit</text>
  <path d="M170 40V230H300V40" fill="none" stroke="#10233f" stroke-width="2"/>
  <path d="M172 214H298" stroke="#10233f" stroke-width="10" stroke-dasharray="3 3"/>
  <circle cx="188" cy="113" r="6" fill="#10233f"/><circle cx="191" cy="66" r="6" fill="#10233f"/><circle cx="227" cy="166" r="6" fill="#10233f"/><circle cx="248" cy="183" r="6" fill="#10233f"/><circle cx="243" cy="108" r="6" fill="#10233f"/><circle cx="284" cy="60" r="6" fill="#10233f"/><circle cx="272" cy="93" r="6" fill="#10233f"/><circle cx="202" cy="133" r="6" fill="#10233f"/><circle cx="240" cy="63" r="6" fill="#10233f"/><circle cx="265" cy="149" r="6" fill="#10233f"/><circle cx="232" cy="144" r="6" fill="#10233f"/><circle cx="190" cy="158" r="6" fill="#10233f"/><circle cx="197" cy="88" r="6" fill="#10233f"/><circle cx="268" cy="172" r="6" fill="#10233f"/><circle cx="212" cy="110" r="6" fill="#10233f"/><circle cx="186" cy="183" r="6" fill="#10233f"/>
  <text x="235" y="252" class="k38ab" text-anchor="middle">Giấm nguyên</text><text x="235" y="270" class="k38at" text-anchor="middle">16 hạt axit</text>
  <text x="20" y="292" class="k38at">● hạt axit; vạch đáy: bột NaHCO₃ (mô hình)</text>
  <path d="M350 240H710M350 240V30" stroke="#10233f" stroke-width="2"/>
  <path d="M350 200H710" stroke="#c9d3df"/><text x="342" y="204" class="k38at" text-anchor="end">20</text>  <path d="M350 160H710" stroke="#c9d3df"/><text x="342" y="164" class="k38at" text-anchor="end">40</text>  <path d="M350 120H710" stroke="#c9d3df"/><text x="342" y="124" class="k38at" text-anchor="end">60</text>  <path d="M350 80H710" stroke="#c9d3df"/><text x="342" y="84" class="k38at" text-anchor="end">80</text>
  <text x="342" y="244" class="k38at" text-anchor="end">0</text><text x="330" y="22" class="k38ab">Thời gian sủi hết (s)</text>
  <rect x="358" y="80" width="34" height="160" fill="#4a6385"/><text x="375" y="75" class="k38ab" text-anchor="middle">80</text><text x="375" y="257" class="k38at" text-anchor="middle">15 °C</text>
  <rect x="408" y="160" width="34" height="80" fill="#4a6385"/><text x="425" y="155" class="k38ab" text-anchor="middle">40</text><text x="425" y="257" class="k38at" text-anchor="middle">25 °C</text>
  <rect x="458" y="198" width="34" height="42" fill="#4a6385"/><text x="475" y="193" class="k38ab" text-anchor="middle">21</text><text x="475" y="257" class="k38at" text-anchor="middle">35 °C</text>
  <rect x="543" y="160" width="34" height="80" fill="#4a6385"/><text x="560" y="155" class="k38ab" text-anchor="middle">40</text><text x="560" y="257" class="k38at" text-anchor="middle">Nguyên</text>
  <rect x="593" y="178" width="34" height="62" fill="#4a6385"/><text x="610" y="173" class="k38ab" text-anchor="middle">31</text><text x="610" y="257" class="k38at" text-anchor="middle">4 mảnh</text>
  <rect x="643" y="212" width="34" height="28" fill="#4a6385"/><text x="660" y="207" class="k38ab" text-anchor="middle">14</text><text x="660" y="257" class="k38at" text-anchor="middle">Bột</text>
  <text x="425" y="278" class="k38ab" text-anchor="middle">Nhiệt độ (viên nguyên)</text><text x="610" y="278" class="k38ab" text-anchor="middle">Bề mặt (25 °C)</text>
  <path d="M517 40V280" class="k38ad"/>
</svg>
<figcaption>Hình 1. Mô hình hạt theo nồng độ và thời gian sủi hết của 1/4 viên sủi trong 100 mL nước (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Mô hình hạt chỉ là hình ảnh tượng trưng: hạt không vẽ đúng kích thước, số hạt chỉ thể hiện tỉ lệ nồng độ 1 : 4. Cột dùng một màu, nhãn số ghi trên đầu cột, in đen trắng vẫn đọc được.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: viên sủi, giấm, baking soda, ống đong, đồng hồ | Đo thời gian và thể tích khí | Rẻ, mua ở chợ, hiệu thuốc | Sai số bấm giờ, CO₂ tan một phần trong nước | **Bắt buộc có** – HS phải đo thật |
| Thí nghiệm SGK trong phòng thí nghiệm (ví dụ đá vôi với axit loãng) | GV tổ chức theo nội quy phòng thí nghiệm | Cần hóa chất, phòng thí nghiệm | Cần người phụ trách thiết bị, quy trình an toàn | Khi trường có phòng thí nghiệm đủ điều kiện |
| AI chat (cho GV) | Prompt `p-k38-cb` soạn câu hỏi, bảng biến, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể đưa phương trình sai, số liệu như thật | Khi cần câu hỏi phân hóa |
| Nền tảng sẵn có: mô phỏng tốc độ phản ứng trực tuyến | Thay nhiệt độ, nồng độ, xem hạt va chạm | Kiểm tra trang chính thức; cần mạng | Chưa kiểm thử trên tài khoản thật | Minh họa thuyết va chạm sau khi đo |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (10 nhóm × 4 HS).** Mỗi nhóm: 3 cốc nhựa trong 200 mL; viên sủi vitamin C cắt sẵn thành phần tư (GV cắt bằng dao ở bàn GV); đồng hồ bấm giây; nhiệt kế; kính bảo hộ. Ba bình nước ở khoảng 15 °C (thêm đá), 25 °C (nước phòng), 35 °C (pha nước ấm, **không dùng nước sôi**). Bộ đo khí: chai nhựa 500 mL, nút có ống dẫn mềm, ống đong 100 mL úp ngược trong chậu nước; 1 g baking soda gói sẵn; giấm ăn nguyên, giấm pha 1 : 1 và 1 : 3 với nước. Lỗi thường gặp: mẩu viên sủi to nhỏ khác nhau. Cách sửa: cân hoặc cắt từ cùng một vỉ, cùng một người cắt.

**Bước 2. An toàn.** Đeo kính; không nếm, không uống dung dịch thí nghiệm; viên sủi dùng cho thí nghiệm không dùng lại để uống. Nước ấm tối đa khoảng 40 °C. Giấm có thể làm cay mắt: nếu bắn vào mắt, rửa ngay bằng nhiều nước sạch và báo GV. Lau ngay nước đổ trên sàn. Đổ dung dịch sau thí nghiệm vào bồn rửa, xả nhiều nước.

**Bước 3. Thí nghiệm A – nhiệt độ.** Ba cốc, mỗi cốc 100 mL nước ở 15, 25, 35 °C. Thả cùng lúc 1/4 viên nguyên, bấm giờ đến khi hết sủi bọt. Lỗi thường gặp: dừng giờ khi còn bọt nhỏ, mỗi cốc một tiêu chí. Cách sửa: thống nhất "dừng khi không còn mảnh rắn nhìn thấy".

**Bước 4. Thí nghiệm B – diện tích bề mặt.** Cùng nước 25 °C: 1/4 viên nguyên; 1/4 viên bẻ 4 mảnh; 1/4 viên nghiền bột trong túi nilon. Đo thời gian như bước 3.

**Bước 5. Thí nghiệm C – nồng độ.** Cho 1 g baking soda vào chai, đổ 20 mL giấm, đậy nút ngay, đọc thể tích khí trong ống đong sau 20 s. Làm lần lượt với giấm nguyên, pha 1 : 1, pha 1 : 3. Lỗi thường gặp: đậy nút chậm, mất khí. Cách sửa: một HS đổ giấm qua phễu, một HS đậy nút và bấm giờ cùng lúc.

**Bước 6. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Thả viên sủi vào cốc đá và cốc ấm trước lớp | Quan sát, nêu khác biệt |
| 4–8 | Challenge | Giao nhiệm vụ "mỗi lần chỉ thay một thứ" | Điền bảng biến cho 3 thí nghiệm |
| 8–30 | Concept | Chia: nhóm 1–4 làm A, nhóm 5–7 làm B, nhóm 8–10 làm C; kiểm an toàn | Đo, ghi số, tính tốc độ |
| 30–37 | Concept | Ghi số của lớp cạnh bảng giả lập | So xu hướng; vẽ mô hình hạt cho yếu tố nhóm mình làm |
| 37–45 | Conclusion | Mời mỗi thí nghiệm một nhóm trình bày cơ chế | Phiếu ra cửa |

**Bước 7. Prompt `p-k38-cb` (cho GV).** Điền lớp, đồ dùng có, các mức của từng yếu tố. Kiểm phương trình AI đưa ra với SGK; gạch số liệu AI trình bày như số đo thật.

**Bước 8. Storyboard video (khoảng 60 giây)** để chiếu khi không làm được thí nghiệm. Quay tay, cốc, đồng hồ; không quay mặt HS.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Hai cốc: đá và ấm, thả viên sủi | "Cốc nào hết sủi trước?" |
| 2 | Đồng hồ và nhiệt kế ba cốc | "Chỉ đổi nhiệt độ: 80 giây, 40 giây, 21 giây." |
| 3 | Viên nguyên, 4 mảnh, bột | "Cùng khối lượng, bột hết nhanh nhất." |
| 4 | Ống đong úp ngược, khí đẩy nước | "Giấm đặc hơn: khí thoát ra nhanh hơn." |
| 5 | Hình hạt va chạm | "Nhiều va chạm hiệu quả mỗi giây thì phản ứng nhanh hơn." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: chạy thử thí nghiệm A một lần để biết thời gian thật của loại viên sủi trường mua; điền prompt `p-k38-cb` với *lop* = 10, *do_dung* = viên sủi, giấm, baking soda, ống đong, *cac_muc* = 15, 25, 35 °C; nguyên, 4 mảnh, bột; giấm nguyên, 1 : 1, 1 : 3. So câu hỏi AI với đáp án mục 7.

**Phiếu học tập – Ba yếu tố ảnh hưởng tốc độ phản ứng** (in A4; bản giấy dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…` – Nhóm: …… – Thí nghiệm: A / B / C

Bài 1. Biến thay đổi: …… Biến đo: …… Biến giữ cố định (ít nhất 3): ……

Bài 2. Dự đoán trước khi đo: ……

Bài 3. Bảng đo:

| Mức | t (s) hoặc V sau 20 s (mL) | Tốc độ: 1/t (s⁻¹) hoặc V : 20 (mL/s) |
|---|---|---|
| | | |
| | | |
| | | |

Bài 4. Vẽ hai khung mô hình hạt: mức thấp và mức cao của yếu tố nhóm em làm.

Bài 5. So số của nhóm với bảng giả lập của GV. Nêu 2 lý do chênh lệch.

Bài 6. Tăng nhiệt độ làm tăng tốc độ vì hai lý do. Viết ra.

Phiếu ra cửa: "Khi tăng …… thì tốc độ tăng, vì các hạt ……"

## 7. Kiểm tra sản phẩm

Bảng số liệu giả lập (nhóm biên soạn đặt để đối chiếu xu hướng; số lớp thật phụ thuộc loại viên sủi, giấm):

| Thí nghiệm | Mức | Kết quả | Tốc độ |
|---|---|---:|---:|
| A – nhiệt độ | 15 °C / 25 °C / 35 °C | 80 s / 40 s / 21 s | 0,0125 / 0,025 / 0,048 s⁻¹ |
| B – bề mặt (25 °C) | Nguyên / 4 mảnh / bột | 40 s / 31 s / 14 s | 0,025 / 0,032 / 0,071 s⁻¹ |
| C – nồng độ | Nguyên / 1 : 1 / 1 : 3 | 62 / 33 / 17 mL sau 20 s | 3,1 / 1,65 / 0,85 mL/s |

- Bài 1 (A): thay nhiệt độ; đo thời gian; cố định thể tích nước, kích thước mẩu, dạng mẩu (nguyên), cách thả.
- Thí nghiệm A: mỗi lần tăng 10 °C, tốc độ tăng khoảng 2 lần (2,0 và 1,9) – xu hướng phù hợp quy tắc kinh nghiệm Van't Hoff trong SGK; GV nhắc đây là số giả lập.
- Thí nghiệm C: nồng độ giảm còn 1/2, 1/4 thì tốc độ còn khoảng 0,53 và 0,27 lần.
- Bài 5: bấm giờ, tiêu chí "hết sủi", CO₂ tan một phần trong nước, đậy nút chậm, mẩu viên không đều.
- Bài 6: hạt chuyển động nhanh nên va chạm nhiều hơn; tỉ lệ va chạm đủ năng lượng (va chạm hiệu quả) tăng.

Lỗi thường gặp và cách hỗ trợ: kết luận "lâu hơn là nhanh hơn" – hỏi "mỗi giây phản ứng được bao nhiêu?"; nói "bột nhiều chất hơn" – cho cân hai mẩu; dùng 1/t với thí nghiệm C – nhắc C đo thể tích sau thời gian cố định.

Checklist GV:

- [ ] Mỗi thí nghiệm chỉ thay một yếu tố.
- [ ] Bảng giả lập ghi rõ "dữ liệu giả lập", không trình bày như số đo.
- [ ] Phương trình hóa học đã kiểm với SGK.
- [ ] Kính bảo hộ, nước ấm ≤ 40 °C, không nếm.
- [ ] HS đo thật trước khi xem mô phỏng hoặc video.

Ca kiểm thử (kiểm đầu ra AI và phiếu):

| Đầu vào | Kết quả đúng |
|---|---|
| 62 mL trong 20 s | 3,1 mL/s |
| 80 s và 40 s | Tốc độ gấp 2 |
| Nghiền bột, cùng khối lượng | Nhanh hơn do diện tích bề mặt |
| Giấm pha 1 : 3 so với nguyên | Nồng độ còn 1/4, tốc độ nhỏ hơn |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: vì sao than tổ ong cháy nhanh hơn than cục cùng khối lượng; vì sao thức ăn để tủ lạnh lâu hỏng. HS chọn một tình huống, chỉ ra yếu tố và giải thích bằng va chạm. Nhóm khá đề xuất cách giảm sai số do CO₂ tan trong nước (thu khí qua dầu ăn hoặc dùng bơm tiêm lớn).

Phương án ngoại tuyến, bản in: không có điện vẫn làm được toàn bộ thí nghiệm A, B; không có ống đong thì dùng bóng bay trùm miệng chai và so kích thước bóng sau 20 s (định tính). Không đủ đồ cho 10 nhóm: GV làm thí nghiệm C trước lớp, HS ghi số và tính. Trường không có phòng thí nghiệm: kit vẫn chạy với vật dụng gia đình.

Nhận xét theo hướng tiến bộ: "Nhóm `HS_DEMO_05`–`HS_DEMO_08` đã giữ cố định thể tích nước và mẩu viên. Lần sau nhóm thống nhất tiêu chí dừng giờ trước khi đo." Đánh giá HS THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Hóa – Sinh:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng cách làm của 10 nhóm (mục 1) | "Nhóm nào chứng minh được ảnh hưởng của nhiệt độ?" |
| 4–14 | Tổ chia 3 cặp, mỗi cặp làm nhanh một thí nghiệm A, B hoặc C | "Biến nào cặp mình giữ cố định?" |
| 14–20 | Ghép số lên bảng chung, so bảng giả lập | "Vì sao số tổ lệch bảng giả lập?" |
| 20–26 | TTCM đóng vai HS nói "lâu hơn là nhanh hơn"; GV khác hỗ trợ bằng câu hỏi | "Câu hỏi nào giúp HS tự sửa?" |
| 26–30 | Thống nhất phiếu dự giờ: bảng biến và lời giải thích bằng va chạm | "Dự giờ không chấm điều gì?" (số bọt, độ đẹp của thí nghiệm) |

Bản 15 phút: phút 0–4 và 14–26 (dùng số tổ đo sẵn). Bản 45 phút: thêm 15 phút chạy prompt `p-k38-cb`, kiểm phương trình và gạch số liệu trình bày như thật. Hoạt động đồng đẳng: dự giờ chéo, người dự ghi một câu HS giải thích bằng hạt. Hỗ trợ 1:1: TTCM cùng GV mới chạy thử bộ thu khí trước tiết.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Thiết kế thí nghiệm công bằng".

Minh chứng nộp: **P5** – prompt `p-k38-cb` đã điền và ghi chú phần đã sửa; **P7** – phiếu dự giờ, ảnh bảng số của lớp (không có mặt HS).

Hành động tiếp theo: dùng cùng bảng "thay – đo – giữ cố định" cho bài chất xúc tác (men nấu ăn với nước oxi già loãng do GV làm); tổ ghi tỉ lệ nhóm thiết kế đúng ngay lần đầu.
