---
id: kit-k38-nang-cao
kind: kit
code: K38
title: Vì sao H₂O gấp khúc còn CO₂ thẳng – dựng mô hình phân tử bằng bóng bay và kiểm góc liên kết
summary: "HS lớp 10 vẽ CH₄ thành hình chữ thập phẳng, vẽ H₂O thẳng như CO₂ và nghĩ cứ có liên kết phân cực thì phân tử phân cực. Kit cho HS dựng mô hình 3D bằng bóng bay và que, đối chiếu góc gần đúng 180°, 104,5°, 109,5°, rồi kiểm tính phân cực bằng thí nghiệm dòng nước lệch gần thước nhiễm điện."
levels: [THPT]
grades: ["10"]
subject: Hóa học
topic: Hình học phân tử theo mô hình đẩy nhau của các cặp electron (VSEPR), góc liên kết gần đúng, tính phân cực của phân tử CO₂, H₂O, CH₄
pedagogicalProblem: "HS học hình dạng phân tử bằng cách nhớ tên, đọc góc trên hình chiếu 2D (90° cho CH₄), bỏ qua cặp electron không liên kết và đồng nhất 'liên kết phân cực' với 'phân tử phân cực'."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - "HS xác định số vùng electron và số cặp không liên kết quanh nguyên tử trung tâm của CO₂, H₂O, CH₄, NH₃ và dự đoán đúng hình học"
  - "HS giải thích vì sao góc H–O–H khoảng 104,5° nhỏ hơn góc tứ diện khoảng 109,5°"
  - "HS lập luận tính phân cực của phân tử bằng tổng vectơ lưỡng cực và kiểm bằng thí nghiệm dòng nước"
prerequisites:
  - HS đã học liên kết cộng hóa trị, công thức Lewis, độ âm điện
  - GV chuẩn bị bóng bay hai cỡ, bơm tay, que tre đầu tù, đất nặn, thước nhựa, khăn len khô
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k38-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [hình học phân tử, VSEPR, góc liên kết, CO2, H2O, CH4, NH3, tứ diện, gấp khúc, phân tử phân cực, lai hóa, hóa học 10, mô hình phân tử]
assessment:
  rubric:
    - criterion: Dự đoán hình học từ cặp electron
      levels:
        - "Đoán hình theo công thức, H₂O thẳng như CO₂"
        - "Đếm đúng liên kết nhưng bỏ qua cặp không liên kết"
        - "Đếm đủ vùng electron, dự đoán đúng 4 phân tử và góc gần đúng"
        - "Như mức 2, giải thích thứ tự góc 109,5° > 107° > 104,5° bằng lực đẩy của cặp không liên kết"
    - criterion: Lập luận tính phân cực
      levels:
        - "Có liên kết phân cực là phân tử phân cực"
        - "Nêu đúng kết luận nhưng không có lập luận"
        - "Dùng tổng vectơ lưỡng cực giải thích CO₂, CH₄ không phân cực, H₂O phân cực"
        - "Như mức 2, liên hệ đúng với thí nghiệm dòng nước và nêu giới hạn của giải thích"
  questions:
    - q: Phân tử CO₂ có hình học và tính phân cực là
      options:
        - "Thẳng, góc 180°, không phân cực"
        - "Gấp khúc, phân cực như H₂O"
        - "Thẳng, phân cực vì liên kết C=O phân cực"
      answer: 0
      explain: "C có 2 vùng electron (hai liên kết đôi), không có cặp riêng nên thẳng hàng; hai lưỡng cực C=O ngược chiều, bằng nhau nên triệt tiêu."
    - q: "Góc H–O–H khoảng 104,5°, nhỏ hơn 109,5° vì"
      options:
        - Hai cặp electron không liên kết trên O đẩy mạnh hơn, ép hai liên kết O–H lại gần
        - Nguyên tử H nhỏ nên hút nhau
        - Phân tử nước có liên kết đôi
      answer: 0
      explain: "Quanh O có 4 vùng electron như CH₄, nhưng 2 vùng là cặp không liên kết, chiếm không gian lớn hơn nên góc liên kết bị thu hẹp."
    - q: "Trong mô hình tứ diện, hai liên kết C–H có vectơ (1; 1; 1) và (1; −1; −1). Góc giữa chúng có cos bằng"
      options:
        - "−1/3, tức khoảng 109,5°"
        - "0, tức 90°"
        - "−1/2, tức 120°"
      answer: 0
      explain: "Tích vô hướng 1 − 1 − 1 = −1; độ dài mỗi vectơ √3; cos = −1/3, góc ≈ 109,47°. 90° là góc đọc sai trên hình chữ thập phẳng."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Hóa học THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Hóa **Trường Minh Họa** (giả lập) rà bài kiểm tra của lớp 10A1 (42 HS) phần hình học phân tử. Lỗi (dữ liệu giả lập):

| Lỗi | Số HS |
|---|---:|
| Vẽ CH₄ hình chữ thập phẳng, ghi góc 90° | 23 |
| Vẽ H₂O thẳng hàng như CO₂ | 15 |
| Kết luận "CO₂ phân cực vì C=O phân cực" | 18 |
| Không đếm cặp electron không liên kết khi dự đoán hình | 20 |

Hệ quả: lên các bài sau, HS không giải thích được vì sao nước hòa tan muối ăn còn CO₂ ít tan, vì sao nước có nhiệt độ sôi cao so với phân tử cùng cỡ. GV H nhận thấy HS chỉ nhìn hình in phẳng trong sách nên tin góc trên giấy là góc thật.

## 2. Hiểu bản chất

**Hình học phân tử** là cách các nguyên tử sắp xếp trong không gian. Mô hình **VSEPR** (đẩy nhau của các cặp electron hóa trị): quanh nguyên tử trung tâm, các **vùng electron** (một liên kết đơn, đôi hay ba tính là một vùng; mỗi cặp electron không liên kết là một vùng) đẩy nhau để ra xa nhau nhất. Cặp không liên kết chiếm không gian lớn hơn, đẩy mạnh hơn.

| Số vùng | Sắp xếp vùng | Ví dụ | Cặp riêng | Hình phân tử | Góc gần đúng |
|---|---|---|---|---|---|
| 2 | Thẳng | CO₂ | 0 | Thẳng | 180° |
| 4 | Tứ diện | CH₄ | 0 | Tứ diện | 109,5° |
| 4 | Tứ diện | NH₃ | 1 | Chóp tam giác | khoảng 107° |
| 4 | Tứ diện | H₂O | 2 | Gấp khúc | khoảng 104,5° |

Góc là giá trị gần đúng theo tài liệu tham khảo phổ biến; GV kiểm tra lại với SGK đang dùng. Độ dài liên kết gần đúng: C=O khoảng 0,116 nm, O–H khoảng 0,096 nm, C–H khoảng 0,109 nm.

Ẩn dụ: buộc 4 quả bóng bay cùng cỡ vào một điểm, chúng tự đẩy nhau thành hình tứ diện, không nằm phẳng. Thay 2 quả bằng 2 quả to hơn (cặp riêng), hai quả nhỏ còn lại bị ép lại gần nhau.

**Phân cực**: liên kết giữa hai nguyên tử khác độ âm điện là liên kết phân cực (một lưỡng cực, vẽ mũi tên về phía nguyên tử âm điện hơn). Phân tử phân cực khi **tổng vectơ** các lưỡng cực khác 0. CO₂: hai lưỡng cực bằng nhau, ngược chiều, tổng bằng 0. CH₄: bốn lưỡng cực đối xứng tứ diện, tổng bằng 0. H₂O: hai lưỡng cực tạo góc khoảng 104,5°, tổng hướng về phía O.

**Ví dụ đúng**: H₂O có 4 vùng electron quanh O, 2 là cặp riêng, nên gấp khúc và phân cực. **Phản ví dụ**: "CO₂ có hai liên kết phân cực nên phân tử phân cực" – bỏ qua hình học; "CH₄ góc 90°" – đọc trên hình chiếu.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Vùng electron | Liên kết (đơn, đôi, ba) hoặc cặp riêng | Số nguyên tử liên kết |
| Hình học vùng electron | Cách sắp mọi vùng, kể cả cặp riêng | Hình phân tử (chỉ nhìn nguyên tử) |
| Liên kết phân cực | Một liên kết lệch electron | Phân tử phân cực |
| Góc thật 3D | Góc trong không gian | Góc đo trên hình chiếu |

**Yêu cầu cần đạt** bài hướng tới (nhóm biên soạn diễn đạt): dự đoán và giải thích hình học của một số phân tử đơn giản; liên hệ hình học với tính phân cực. Nội dung mô hình VSEPR và lai hóa orbital có thể nằm ở phần chuyên đề học tập của Hóa học 10. GV đối chiếu nguyên văn yêu cầu cần đạt môn Hóa học lớp 10 (chủ đề Liên kết hóa học và chuyên đề liên quan) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Nội dung |
|---|---|
| Context – Bối cảnh | Dòng nước nhỏ từ vòi bị hút lệch khi đưa thước nhựa nhiễm điện lại gần |
| Challenge – Thử thách | "Nước và CO₂ đều có liên kết phân cực. Vì sao nước bị hút còn CO₂ được coi là không phân cực?" |
| Concept – Khái niệm | Đếm vùng electron, dựng bóng bay, đo góc, cộng vectơ lưỡng cực |
| Conclusion – Kết luận | Hình học quyết định phân cực; cặp riêng làm hẹp góc; góc trên giấy không phải góc thật |

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS học rằng hình dạng 3D của phân tử, không chỉ loại liên kết, quyết định tính chất như tan trong nước. Dấu hiệu GV làm đúng: HS cầm mô hình 3D, xoay, đo góc và đếm cặp electron trước khi xem bảng; GV hỏi "vì sao hai phân tử đều có liên kết phân cực mà chỉ một phân tử phân cực?". Dấu hiệu chưa đúng: HS chép bảng hình dạng; chỉ xem hình phẳng; GV chấp nhận câu "vì nước phân cực" mà không có hình học.

Ba câu hỏi trao đổi với GV:

1. "Sau tiết, bao nhiêu em còn vẽ CH₄ phẳng?"
2. "HS dùng mô hình bóng bay để giải thích góc 104,5° thế nào?"
3. "Thí nghiệm dòng nước và bóng bay có điểm an toàn nào cần chú ý?"

## 3. Quan sát trực quan

Quan sát: ba phân tử vẽ cùng tỉ lệ độ dài liên kết. Với CO₂, hai mũi tên lưỡng cực có cộng lại bằng 0 không? Với H₂O, cặp electron không liên kết nằm ở đâu? Với CH₄, góc 109,5° ghi giữa hai liên kết nào – vì sao không đo được góc thật của liên kết nét nêm trên giấy?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k38nc-fig1-t k38nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k38nc-fig1-t">Hình học gần đúng của phân tử CO2, H2O và CH4</title>
  <desc id="k38nc-fig1-d">Ba phân tử vẽ cùng tỉ lệ độ dài liên kết, 600 px bằng 1 nm. CO2: O, C, O thẳng hàng, góc 180 độ, mỗi liên kết C=O khoảng 0,116 nm, có hai mũi tên phân cực ngược chiều triệt tiêu nhau. H2O: dạng gấp khúc, góc H–O–H khoảng 104,5 độ vẽ đúng trên giấy, liên kết O–H khoảng 0,096 nm, có hai cặp electron không liên kết trên O, phân tử phân cực. CH4: tứ diện, hai liên kết C–H nằm trên mặt giấy tạo góc 109,5 độ, một liên kết nét đậm hình nêm hướng ra phía trước, một liên kết nét đứt hướng ra sau; góc nhìn trên giấy của hai liên kết này không phải góc thật.</desc>
  <style>.k38bt{font:13px system-ui,sans-serif;fill:#10233f}.k38bb{font:700 13px system-ui,sans-serif;fill:#10233f}.k38bd{stroke:#10233f;stroke-width:1.5;stroke-dasharray:5 4;fill:none}</style>
  <path d="M50.4 116H189.6M50.4 124H189.6" stroke="#10233f" stroke-width="2.5"/>
  <circle cx="50.4" cy="120" r="17" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="50.4" y="125" class="k38bb" text-anchor="middle" style="fill:#10233f">O</text><circle cx="120" cy="120" r="17" fill="#10233f" stroke="#10233f" stroke-width="2"/><text x="120" y="125" class="k38bb" text-anchor="middle" style="fill:#fff">C</text><circle cx="189.6" cy="120" r="17" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="189.6" y="125" class="k38bb" text-anchor="middle" style="fill:#10233f">O</text>
  <text x="120" y="70" class="k38bb" text-anchor="middle">CO₂ – thẳng, 180°</text>
  <path d="M106 160H50.4" stroke="#a33" stroke-width="2" marker-end="url(#k38nc-ar)"/><path d="M134 160H189.6" stroke="#a33" stroke-width="2" marker-end="url(#k38nc-ar)"/>
  <defs><marker id="k38nc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a33"/></marker></defs>
  <text x="120" y="185" class="k38bt" text-anchor="middle">Hai lưỡng cực ngược chiều</text><text x="120" y="202" class="k38bt" text-anchor="middle">→ tổng bằng 0, không phân cực</text>
  <text x="120" y="230" class="k38bt" text-anchor="middle">C=O ≈ 0,116 nm</text>
  <path d="M314.5 145.3L360 110L405.5 145.3" fill="none" stroke="#10233f" stroke-width="2.5"/>
  <path d="M339.4 125.9A26 26 0 0 0 380.6 125.9" fill="none" stroke="#a33" stroke-width="2"/>
  <circle cx="360" cy="110" r="17" fill="#10233f" stroke="#10233f" stroke-width="2"/><text x="360" y="115" class="k38bb" text-anchor="middle" style="fill:#fff">O</text><circle cx="314.5" cy="145.3" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="314.5" y="150.3" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text><circle cx="405.5" cy="145.3" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="405.5" y="150.3" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text>
  <circle cx="336" cy="98" r="3" fill="#10233f"/><circle cx="343" cy="89" r="3" fill="#10233f"/><circle cx="377" cy="89" r="3" fill="#10233f"/><circle cx="384" cy="98" r="3" fill="#10233f"/>
  <text x="360" y="70" class="k38bb" text-anchor="middle">H₂O – gấp khúc</text>
  <text x="360" y="185.3" class="k38bb" text-anchor="middle">H–O–H ≈ 104,5°</text><text x="360" y="203.3" class="k38bt" text-anchor="middle">O–H ≈ 0,096 nm; phân cực</text>
  <text x="360" y="221.3" class="k38bt" text-anchor="middle">• • : hai cặp e không liên kết</text>
  <path d="M536.6 102.2L590 140L643.4 102.2" fill="none" stroke="#10233f" stroke-width="2.5"/>
  <path d="M590 140L559.7 193.2L548.4 184.9z" fill="#10233f"/>
  <path d="M590 140L626 189.1" stroke="#10233f" stroke-width="2.5" stroke-dasharray="4 4"/>
  <path d="M572 127.3A22 22 0 0 1 608 127.3" fill="none" stroke="#a33" stroke-width="2"/>
  <circle cx="590" cy="140" r="17" fill="#10233f" stroke="#10233f" stroke-width="2"/><text x="590" y="145" class="k38bb" text-anchor="middle" style="fill:#fff">C</text><circle cx="536.6" cy="102.2" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="536.6" y="107.2" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text><circle cx="643.4" cy="102.2" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="643.4" y="107.2" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text><circle cx="554" cy="189.1" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="554" y="194.1" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text><circle cx="626" cy="189.1" r="13" fill="#fff" stroke="#10233f" stroke-width="2"/><text x="626" y="194.1" class="k38bb" text-anchor="middle" style="fill:#10233f">H</text>
  <text x="590" y="50" class="k38bb" text-anchor="middle">CH₄ – tứ diện, ≈ 109,5°</text>
  <text x="590" y="227.1" class="k38bt" text-anchor="middle">▲ nêm: ra trước; - - -: ra sau</text><text x="590" y="245.1" class="k38bt" text-anchor="middle">C–H ≈ 0,109 nm; không phân cực</text>
  <text x="20" y="292" class="k38bt">Cùng tỉ lệ độ dài liên kết: 600 px = 1 nm. Kích thước nguyên tử chỉ là ký hiệu. Góc là giá trị gần đúng.</text>
</svg>
<figcaption>Hình 1. CO₂ thẳng 180°, H₂O gấp khúc khoảng 104,5°, CH₄ tứ diện khoảng 109,5°; độ dài liên kết cùng tỉ lệ, góc gần đúng (minh họa nguyên bản).</figcaption>
</figure>

Liên kết nêm (ra trước) và nét đứt (ra sau) là quy ước vẽ 3D trên giấy. Hai liên kết C–H nằm trên mặt giấy thì góc vẽ đúng 109,5°; hai liên kết còn lại chỉ là phối cảnh.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bóng bay, que, đất nặn | Dựng mô hình, đo góc gần đúng | Rẻ, mua dễ | Góc đo chỉ gần đúng ±10° | **Bắt buộc có** – HS phải cầm mô hình 3D |
| Bộ mô hình phân tử của phòng thí nghiệm | Lắp quả cầu và thanh nối | Có sẵn ở nhiều trường | Số bộ ít, có thể thiếu chi tiết | Khi đủ bộ cho nhóm |
| AI chat (cho GV) | Prompt `p-k38-nc` soạn bảng đếm vùng electron, câu hỏi, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể nêu góc sai, quên cặp riêng | Khi cần thêm phân tử luyện tập |
| Nền tảng sẵn có: mô phỏng hình dạng phân tử trực tuyến | Xoay mô hình 3D, thêm cặp riêng | Kiểm tra trang chính thức; cần mạng | Chưa kiểm thử trên tài khoản thật | Đối chiếu sau khi dựng mô hình thật |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (nhóm 4 HS).** Mỗi nhóm: 6 bóng bay cỡ nhỏ một màu, 2 bóng cỡ to màu khác (cặp riêng); bơm tay; dây chun; 4 que tre đầu tù dài 15 cm; một viên đất nặn to (nguyên tử trung tâm); thước đo góc giấy; khuôn tứ diện in sẵn. Cả lớp: thước nhựa, khăn len khô, một vòi nước chảy dòng nhỏ hoặc chai nhựa đục lỗ nhỏ. Lỗi thường gặp: bơm bóng to nhỏ khác nhau, hình bị méo. Cách sửa: đo chu vi bóng bằng sợi dây đánh dấu sẵn.

**Bước 2. An toàn.** Dùng bơm tay, không thổi bóng chung bằng miệng. Hỏi trước HS có dị ứng cao su; nếu có, dùng đất nặn và que. Que tre đầu tù, không chỉ vào mặt bạn. Thí nghiệm dòng nước: lau khô sàn, không đặt gần ổ điện. Bóng nổ: thu gom mảnh vụn ngay.

**Bước 3. Thí nghiệm mở đầu.** Cọ thước nhựa vào khăn len, đưa lại gần (không chạm) dòng nước nhỏ: dòng nước lệch về phía thước. Ghi lại, chưa giải thích. Giải thích ở cuối tiết là đơn giản hóa: phân tử nước phân cực, định hướng và bị hút trong điện trường của thước.

**Bước 4. Dựng mô hình bóng bay.** Buộc 2 bóng nhỏ tại cuống: thẳng hàng (CO₂). Buộc 4 bóng nhỏ: tứ diện (CH₄). Buộc 2 bóng nhỏ và 2 bóng to: hai bóng nhỏ bị ép lại (H₂O). Buộc 3 bóng nhỏ và 1 bóng to: chóp (NH₃). Lỗi thường gặp: ép bốn bóng xuống mặt bàn thành hình chữ thập. Cách sửa: cầm lên không trung, để bóng tự đẩy nhau.

**Bước 5. Đo góc gần đúng.** Dựng CH₄ bằng đất nặn và 4 que theo khuôn tứ diện; đặt thước đo góc giấy vào mặt phẳng chứa hai que, đọc góc. Kết quả chấp nhận được: khoảng 100°–120°. Nhóm khá kiểm bằng vectơ (1; 1; 1) và (1; −1; −1): cos = −1/3, góc ≈ 109,47°.

**Bước 6. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Làm thí nghiệm dòng nước | Ghi quan sát, đặt câu hỏi |
| 5–8 | Challenge | Nêu thử thách nước và CO₂ | Dự đoán hình học, chưa xem hình |
| 8–14 | Concept | Hướng dẫn đếm vùng electron từ công thức Lewis | Điền cột "số vùng", "cặp riêng" trên phiếu |
| 14–28 | Concept | Đi quanh nhóm, hỏi "bóng to tượng trưng gì?" | Bước 4 và 5; ghi góc đo được |
| 28–36 | Concept | Chiếu hình 1 hoặc phát bản in | Vẽ vectơ lưỡng cực, kết luận phân cực |
| 36–45 | Conclusion | Quay lại dòng nước, chốt 3 ý | Giải thích thí nghiệm; phiếu ra cửa |

**Bước 7. Prompt `p-k38-nc` (cho GV).** Điền danh sách phân tử luyện tập, đồ dùng có. Kiểm từng góc AI đưa ra với SGK; gạch câu nào nói CO₂ phân cực hoặc CH₄ góc 90°.

**Bước 8. Storyboard video (khoảng 60 giây)** cho lớp không đủ bóng bay.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Dòng nước lệch gần thước | "Nước bị hút. Vì sao?" |
| 2 | Hai bóng buộc lại | "Hai vùng electron: thẳng hàng, như CO₂." |
| 3 | Bốn bóng tự xếp tứ diện, xoay chậm | "Bốn vùng: tứ diện, góc khoảng 109,5 độ." |
| 4 | Hai bóng to thay vào | "Cặp riêng chiếm chỗ hơn: H₂O gấp khúc, khoảng 104,5 độ." |
| 5 | Mũi tên lưỡng cực trên CO₂ và H₂O | "CO₂ triệt tiêu, H₂O cộng lại: nước phân cực." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: dựng bốn mô hình, đo góc CH₄ trên khuôn tứ diện; chạy thí nghiệm dòng nước với vòi của phòng học; điền prompt `p-k38-nc` với *lop* = 10, *phan_tu* = CO₂, H₂O, CH₄, NH₃, *do_dung* = bóng bay hai cỡ, que, đất nặn, và so bảng AI với đáp án mục 7.

**Phiếu học tập – Hình dạng phân tử** (in A4; bản giấy dùng được khi không có màn hình)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Hoàn thành bảng:

| Phân tử | Số vùng electron quanh nguyên tử trung tâm | Số cặp riêng | Hình phân tử | Góc gần đúng | Phân cực? |
|---|---|---|---|---|---|
| CO₂ | | | | | |
| H₂O | | | | | |
| CH₄ | | | | | |
| NH₃ | | | | | |

Bài 2. Góc em đo được trên mô hình CH₄: …… Vì sao khác 109,5°?

Bài 3. Vẽ mũi tên lưỡng cực cho CO₂ và H₂O. Tổng của mỗi phân tử bằng 0 hay khác 0?

Bài 4. Xếp các góc theo thứ tự giảm dần: CH₄, NH₃, H₂O. Giải thích.

Bài 5. Giải thích thí nghiệm dòng nước bằng 2 câu.

Bài 6 (nâng cao). Tính cos của góc giữa (1; 1; 1) và (1; −1; −1).

Phiếu ra cửa: "Phân tử có liên kết phân cực vẫn có thể không phân cực khi ……"

## 7. Kiểm tra sản phẩm

Đáp án Bài 1:

| Phân tử | Vùng | Cặp riêng | Hình | Góc | Phân cực |
|---|---:|---:|---|---|---|
| CO₂ | 2 | 0 | Thẳng | 180° | Không |
| H₂O | 4 | 2 | Gấp khúc | khoảng 104,5° | Có |
| CH₄ | 4 | 0 | Tứ diện | khoảng 109,5° | Không |
| NH₃ | 4 | 1 | Chóp tam giác | khoảng 107° | Có |

- Bài 2: ví dụ 112°; lệch do que cắm lệch, khuôn giấy, đặt thước đo góc chưa đúng mặt phẳng.
- Bài 3: CO₂ hai mũi tên ngược chiều, tổng 0; H₂O tổng hướng về phía O, khác 0.
- Bài 4: CH₄ (109,5°) > NH₃ (khoảng 107°) > H₂O (khoảng 104,5°): càng nhiều cặp riêng, góc liên kết càng hẹp.
- Bài 5: nước gồm phân tử phân cực; trong điện trường của thước, phân tử định hướng và bị hút, dòng nước lệch.
- Bài 6: −1/3; góc ≈ 109,47°.

Lỗi thường gặp và cách hỗ trợ: đếm liên kết đôi thành 2 vùng (CO₂ ra 4 vùng) – nhắc "một liên kết, dù đôi, là một vùng"; quên cặp riêng của O – yêu cầu vẽ lại công thức Lewis đủ 8 electron; đo góc trên hình phẳng – đưa mô hình 3D cho xoay.

Checklist GV:

- [ ] Góc trong phiếu, slide ghi "gần đúng", khớp SGK đang dùng.
- [ ] Phân biệt rõ liên kết phân cực và phân tử phân cực.
- [ ] HS cầm mô hình 3D trước khi xem hình chiếu hoặc mô phỏng.
- [ ] Không thổi bóng chung; đã hỏi dị ứng cao su.

Ca kiểm thử (kiểm đầu ra AI):

| Đầu vào | Kết quả đúng |
|---|---|
| CO₂ | Thẳng, 180°, không phân cực |
| H₂O | Gấp khúc, khoảng 104,5°, phân cực |
| CH₄ | Tứ diện, khoảng 109,5°, không phân cực |
| "CH₄ góc 90°" | Sai – góc hình chiếu |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: dự đoán hình học và phân cực của BF₃ (3 vùng, không cặp riêng: tam giác phẳng 120°, không phân cực) và so với NH₃ (chóp, phân cực) – hai phân tử cùng 4 nguyên tử nhưng khác hình. Nhóm khá giải thích vì sao dầu ăn không trộn lẫn với nước.

Phương án ngoại tuyến, bản in: không bóng bay thì dùng đất nặn và que, hoặc gấp khuôn tứ diện giấy in sẵn; không vòi nước thì dùng chai nhựa đục lỗ nhỏ. Không máy chiếu: phát hình 1 in đen trắng. Lớp đông: GV dựng một bộ mẫu lớn ở bàn GV, các nhóm dựng bộ nhỏ bằng đất nặn.

Nhận xét theo hướng tiến bộ: "Nhóm `HS_DEMO_17`–`HS_DEMO_20` đã đếm đúng cặp riêng của O. Lần sau nhóm vẽ vectơ lưỡng cực trước khi kết luận phân cực." Đánh giá HS THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 20 phút cho TTCM tập huấn tổ Hóa:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–3 | Thí nghiệm dòng nước trước tổ | "Câu hỏi nào HS sẽ đặt ra?" |
| 3–10 | Mỗi GV buộc bóng cho CO₂, CH₄, H₂O | "Bóng to tượng trưng cho gì, vì sao to hơn?" |
| 10–15 | TTCM đóng vai HS nói "CO₂ phân cực"; GV khác hỗ trợ bằng vectơ | "Câu hỏi gợi mở nào hiệu quả nhất?" |
| 15–20 | Thống nhất phiếu dự giờ: HS có giải thích hình học bằng cặp electron không | "Không đánh giá tiết qua độ đẹp của mô hình, vậy đánh giá qua gì?" |

Bản 45 phút: thêm 15 phút chạy prompt `p-k38-nc` và kiểm bằng ca kiểm thử mục 7; thêm 10 phút tính góc tứ diện bằng vectơ. Hoạt động đồng đẳng: dự giờ chéo, ghi một lời giải thích của HS về góc 104,5°. Hỗ trợ 1:1: TTCM cùng GV mới chuẩn bị khuôn tứ diện và chạy thử thí nghiệm dòng nước.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Lập luận tính phân cực".

Minh chứng nộp: **P5** – prompt `p-k38-nc` đã điền, ghi chú các góc đã sửa; **P7** – phiếu dự giờ, ảnh mô hình bóng bay của nhóm (không có mặt HS).

Hành động tiếp theo: dùng cùng mô hình cho bài liên kết hiđro và nhiệt độ sôi; tổ so số HS vẽ CH₄ đúng không gian trước và sau chủ đề.
