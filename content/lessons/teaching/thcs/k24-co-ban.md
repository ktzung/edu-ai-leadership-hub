---
id: kit-k24-co-ban
kind: kit
code: K24
title: Timeline có tỉ lệ một giai đoạn – từ chiến thắng Bạch Đằng 938 đến khi nhà Trần thay nhà Lý 1226
summary: Kit giúp GV lớp 7 tổ chức tiết 45 phút dựng băng thời gian có tỉ lệ cho 8 mốc phổ biến từ năm 938 đến năm 1226, có thẻ nguồn GV kiểm tra trong SGK, để học sinh xếp đúng thứ tự, xác định thế kỷ, tính khoảng cách thời gian và nhận ra nhịp của giai đoạn.
levels: [THCS]
grades: ["7"]
subject: Lịch sử và Địa lý – Lịch sử
topic: Trục thời gian giai đoạn Ngô – Đinh – Tiền Lê – Lý (938–1226)
pedagogicalProblem: Học sinh học các mốc năm rời rạc, xếp thẻ cách đều nhau bất kể khoảng cách thời gian, tính sai thế kỷ (cho năm 938 thuộc thế kỷ IX) và không phân biệt mốc sự kiện với tên triều đại hay nhân vật.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh xếp đúng 8 mốc theo thứ tự và đặt đúng vị trí trên băng thời gian tỉ lệ 1 cm = 5 năm
  - Học sinh xác định đúng thế kỷ của các mốc và tính được khoảng thời gian giữa hai mốc
  - Học sinh ghi nguồn SGK cho từng thẻ và nêu một nhận xét về nhịp thời gian của giai đoạn
prerequisites:
  - Học sinh đã biết cách tính năm, thập kỷ, thế kỷ ở lớp 6
  - GV có SGK Lịch sử và Địa lý 7 bộ sách trường đang dùng để điền trang nguồn cho thẻ
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k24-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [timeline, trục thời gian, băng thời gian, lịch sử 7, nhà Lý, Bạch Đằng 938, Thăng Long 1010, thế kỷ, thẻ nguồn, L14, lịch sử THCS]
assessment:
  rubric:
    - criterion: Thứ tự và tỉ lệ
      levels:
        - Sai thứ tự từ 2 mốc trở lên
        - Đúng thứ tự nhưng thẻ đặt cách đều nhau
        - Đúng thứ tự, đúng vị trí theo tỉ lệ (sai lệch không quá 0,5 cm)
        - Như mức 2 và tự nhận xét được đoạn dày, đoạn thưa mốc
    - criterion: Thế kỷ và khoảng thời gian
      levels:
        - Tính sai thế kỷ của phần lớn các mốc
        - Đúng thế kỷ, sai phép tính khoảng thời gian
        - Đúng thế kỷ và khoảng thời gian
        - Như mức 2, tự đặt và giải được một câu hỏi tính thời gian mới
    - criterion: Nguồn của thẻ
      levels:
        - Thẻ không có nguồn
        - Có ghi "SGK" nhưng không có trang
        - Mỗi thẻ có tên sách, bài, trang
        - Như mức 2 và phát hiện được thẻ có nội dung khác với SGK
  questions:
    - q: Năm 938 thuộc thế kỷ nào?
      options: [Thế kỷ IX, Thế kỷ X, Thế kỷ XI]
      answer: 1
      explain: Thế kỷ X gồm các năm từ 901 đến 1000, nên năm 938 thuộc thế kỷ X.
    - q: Trên băng thời gian tỉ lệ 1 cm = 5 năm, bắt đầu từ năm 938, mốc 1010 cách điểm đầu bao nhiêu?
      options: ["7,2 cm", "14,4 cm", "72 cm"]
      answer: 1
      explain: 1010 − 938 = 72 năm; 72 chia 5 bằng 14,4 cm.
    - q: Vì sao không nên đặt các thẻ sự kiện cách đều nhau trên trục thời gian?
      options:
        - Vì như vậy khó đọc chữ
        - Vì khoảng cách trên trục phải thể hiện độ dài thời gian thật giữa các mốc
        - Vì SGK quy định
      answer: 1
      explain: Mốc 1009 và 1010 chỉ cách 1 năm, còn 1077 và 1226 cách 149 năm; cách đều sẽ làm mất thông tin này.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Lịch sử THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Sử – Địa **Trường Minh Họa** (trường giả lập) chấm bài 15 phút lớp 7A (40 học sinh `HS_DEMO_01`–`HS_DEMO_40`): "Sắp xếp các sự kiện sau theo thứ tự thời gian và cho biết mỗi sự kiện thuộc thế kỷ nào."

| Kết quả (dữ liệu giả lập) | Số HS |
|---|---:|
| Đúng thứ tự và đúng thế kỷ | 9 |
| Đúng thứ tự, ghi 938 là thế kỷ IX | 14 |
| Đảo 1009 và 1010, hoặc nhầm năm dời đô | 8 |
| Ghi "nhà Lý" là một sự kiện có một năm duy nhất | 6 |
| Bỏ trống phần thế kỷ | 3 |

Khi vẽ trục thời gian, gần như cả lớp đặt thẻ cách đều nhau. Học sinh không thấy rằng giữa hai mốc 1009 và 1010 chỉ có một năm, còn sau 1077 có một khoảng dài hơn một thế kỷ. Lịch sử thành dãy số phải thuộc, dễ quên và dễ nhầm.

## 2. Hiểu bản chất

**Trục thời gian (timeline) có tỉ lệ** là đường thẳng trên đó mỗi đoạn dài như nhau ứng với cùng một số năm. Vị trí của mốc cho biết nó xảy ra khi nào; khoảng cách giữa hai mốc cho biết chúng cách nhau bao lâu.

Ẩn dụ: thước dây may đo. Mỗi vạch cách đều 1 cm, không ai kéo giãn chỗ này, ép chặt chỗ kia. Trục thời gian cũng vậy: 5 năm luôn dài 1 cm.

Ví dụ đúng: với tỉ lệ 1 cm = 5 năm, bắt đầu từ năm 938, mốc 1009 ở 14,2 cm và mốc 1010 ở 14,4 cm, gần như chồng lên nhau. Phản ví dụ: 8 thẻ dán cách nhau 7 cm, trông gọn nhưng làm học sinh nghĩ các triều đại kéo dài như nhau.

**Thế kỷ**: thế kỷ X gồm năm 901–1000, thế kỷ XI gồm 1001–1100. Mẹo kiểm tra: bỏ hai chữ số cuối rồi cộng 1 (938 → 9 + 1 = X), trừ năm tròn trăm (năm 1000 vẫn thuộc thế kỷ X).

| Dễ nhầm | Phân biệt |
|---|---|
| Mốc sự kiện | Việc xảy ra vào một thời điểm (năm 1010 dời đô) |
| Triều đại | Một khoảng thời gian (nhà Lý 1009–1226), vẽ thành đoạn, không phải điểm |
| Nhân vật | Người gắn với sự kiện, không phải mốc |
| Năm và thế kỷ | 938 là năm; thế kỷ X là khoảng 100 năm chứa nó |

Tám mốc dùng trong bài là sự kiện phổ biến, có trong chương trình Lịch sử. **GV kiểm tra nguồn trong SGK** Lịch sử và Địa lý 7 trường đang dùng, điền tên bài và trang vào từng thẻ; nếu cách diễn đạt hoặc năm trong SGK khác thẻ, dùng theo SGK.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): sắp xếp các sự kiện theo trình tự thời gian, xác định thời gian và tính khoảng cách thời gian, sử dụng trục thời gian. GV đối chiếu nguyên văn yêu cầu cần đạt môn Lịch sử và Địa lý lớp 7 (phân môn Lịch sử) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Năm 2010 cả nước kỷ niệm 1000 năm Thăng Long – Hà Nội. Vì sao là 1000? |
| Challenge | "Từ chiến thắng Bạch Đằng đến khi nhà Trần lên, mốc nào gần nhau nhất, xa nhau nhất?" Dự đoán trước |
| Concept | Khởi động trên Lab L14 phần Timeline, rồi dựng băng giấy tỉ lệ 1 cm = 5 năm |
| Conclusion | Đọc nhịp thời gian từ trục; mỗi thẻ có nguồn SGK |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **đo thời gian**, không chỉ thuộc năm. Dấu hiệu đúng: thẻ đặt theo thước, không cách đều; mỗi thẻ có ghi trang SGK; học sinh nói được "nhà Lý kéo dài hơn 200 năm". Dấu hiệu chưa đúng: GV chiếu sẵn trục cho chép; thẻ lấy từ trang mạng không rõ nguồn; dùng tranh "minh họa lịch sử" tải trên mạng như ảnh thật.

Ba câu hỏi trao đổi với GV:

1. "Học sinh phát hiện đoạn nào trên trục dày mốc, đoạn nào trống?"
2. "Thẻ nào thầy cô đã sửa sau khi đối chiếu SGK?"
3. "Em còn tính sai thế kỷ sẽ được luyện thêm thế nào?"

## 3. Quan sát trực quan

Quan sát: trục có tỉ lệ đều. Tìm hai mốc gần nhau nhất và đoạn trống dài nhất. Mỗi thế kỷ dài bao nhiêu trên hình?

<figure class="visual">
<svg viewBox="0 0 720 250" role="img" aria-labelledby="k24cb-fig1-t k24cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k24cb-fig1-t">Trục thời gian có tỉ lệ từ năm 938 đến năm 1226</title>
  <desc id="k24cb-fig1-d">Trục ngang từ năm 938 đến năm 1226, mỗi năm dài bằng nhau. Tám mốc: 938 Bạch Đằng, 968 Đại Cồ Việt, 981 thắng Tống, 1009 nhà Lý, 1010 Thăng Long, 1054 Đại Việt, 1077 Như Nguyệt, 1226 nhà Trần. Vạch đứt ở năm 1000, 1100, 1200 chia các thế kỷ X, XI, XII, XIII. Mốc 1009 và 1010 gần như trùng nhau; từ 1077 đến 1226 là đoạn trống dài nhất.</desc>
  <style>.k24cb-t{font:13px system-ui,sans-serif;fill:#10233f}.k24cb-c{font:700 13px system-ui,sans-serif;fill:#334}.k24cb-l{stroke:#10233f;stroke-width:1.5}</style>
  <line x1="40" y1="120" x2="680" y2="120" stroke="#10233f" stroke-width="4"/>
  <g stroke="#666" stroke-dasharray="5 4"><line x1="176" y1="40" x2="176" y2="205"/><line x1="396" y1="40" x2="396" y2="205"/><line x1="616" y1="40" x2="616" y2="205"/></g>
  <g fill="#10233f"><circle cx="40" cy="120" r="6"/><circle cx="106" cy="120" r="6"/><circle cx="135" cy="120" r="6"/><circle cx="196" cy="120" r="6"/><rect x="194" y="108" width="8" height="8"/><circle cx="295" cy="120" r="6"/><circle cx="346" cy="120" r="6"/><circle cx="674" cy="120" r="6"/></g>
  <g class="k24cb-l"><line x1="40" y1="114" x2="40" y2="100"/><line x1="106" y1="126" x2="106" y2="138"/><line x1="135" y1="114" x2="135" y2="70"/><line x1="196" y1="126" x2="196" y2="166"/><line x1="198" y1="108" x2="198" y2="100"/><line x1="295" y1="126" x2="295" y2="138"/><line x1="346" y1="114" x2="346" y2="100"/><line x1="674" y1="114" x2="674" y2="100"/></g>
  <text x="40" y="95" class="k24cb-t">938 Bạch Đằng</text><text x="106" y="153" text-anchor="middle" class="k24cb-t">968 Đại Cồ Việt</text><text x="135" y="64" text-anchor="middle" class="k24cb-t">981 thắng Tống</text><text x="196" y="181" text-anchor="middle" class="k24cb-t">1009 nhà Lý</text><text x="210" y="95" text-anchor="middle" class="k24cb-t">1010 Thăng Long</text><text x="295" y="153" text-anchor="middle" class="k24cb-t">1054 Đại Việt</text><text x="336" y="95" class="k24cb-t">1077 Như Nguyệt</text><text x="674" y="95" text-anchor="end" class="k24cb-t">1226 nhà Trần</text>
  <text x="108" y="225" text-anchor="middle" class="k24cb-c">thế kỷ X</text><text x="286" y="225" text-anchor="middle" class="k24cb-c">thế kỷ XI</text><text x="506" y="225" text-anchor="middle" class="k24cb-c">thế kỷ XII</text><text x="650" y="225" text-anchor="middle" class="k24cb-c">XIII</text>
  <text x="506" y="150" text-anchor="middle" class="k24cb-t">149 năm không có mốc trong thẻ</text>
  <text x="360" y="245" text-anchor="middle" class="k24cb-t">Mỗi 100 năm dài như nhau. Ô vuông nhỏ là mốc 1010, nằm sát chấm 1009.</text>
</svg>
<figcaption>Hình 1. Trục thời gian có tỉ lệ 938–1226; GV kiểm tra nguồn trong SGK cho từng mốc (minh họa nguyên bản).</figcaption>
</figure>

Mốc 1010 vẽ bằng ô vuông, các mốc khác là chấm tròn, nên không cần màu vẫn phân biệt được. Hỏi thêm: "Đoạn trống 1077–1226 có nghĩa là không có gì xảy ra không?" – Không; chỉ là bộ thẻ chưa chọn sự kiện nào ở đoạn đó.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: băng giấy, thẻ in | Dán thẻ trên băng giấy 60 cm theo thước | Giấy, thước, băng dính | Mất 10 phút đo | **Mặc định** |
| AI chat (cho GV) | Gợi ý câu hỏi tính thời gian, câu hỏi thảo luận qua prompt `p-k24-cb` | Kiểm tra trang chính thức | Có thể sai năm, bịa sự kiện hoặc trích dẫn | Cần thêm câu hỏi; mọi năm phải đối chiếu SGK |
| AI Agent | Sinh bộ thẻ cho các giai đoạn khác | Cần môi trường được phép | Rủi ro sai lặp lại hàng loạt | Chỉ khi tổ có người duyệt từng thẻ |
| Nền tảng sẵn có: Lab L14 | Phần Timeline: xếp 6 thẻ dài hạn, mở thẻ nguồn, bấm Kiểm tra thứ tự | Trình duyệt, không gửi dữ liệu | Không có tỉ lệ, phạm vi rộng hơn giai đoạn | Khởi động 5 phút |

## 5. Cầm tay chỉ việc

**Bước 1. Làm thẻ và điền nguồn.** In 8 thẻ cỡ 6 × 4 cm. Mỗi thẻ ghi năm, nội dung ngắn và dòng "Nguồn: SGK …, bài …, trang …". Nội dung:

| Năm | Thẻ |
|---|---|
| 938 | Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng |
| 968 | Sau khi dẹp loạn 12 sứ quân, Đinh Bộ Lĩnh lên ngôi hoàng đế, đặt quốc hiệu Đại Cồ Việt |
| 981 | Lê Hoàn lãnh đạo kháng chiến chống Tống thắng lợi |
| 1009 | Lý Công Uẩn lên ngôi, nhà Lý thành lập |
| 1010 | Dời đô từ Hoa Lư về Đại La, đổi tên Thăng Long |
| 1054 | Nhà Lý đổi quốc hiệu là Đại Việt |
| 1077 | Chiến thắng trên phòng tuyến sông Như Nguyệt (kháng chiến chống Tống 1075–1077) |
| 1226 | Nhà Trần thay nhà Lý |

GV kiểm tra nguồn trong SGK từng thẻ. Lỗi thường gặp: chép thêm chi tiết từ trang mạng (số quân, lời nói nhân vật). Sửa: chỉ giữ thông tin có trong SGK.

**Bước 2. Chuẩn bị băng giấy.** Mỗi nhóm một băng dài 60 cm. Kẻ trục, đánh vạch mỗi 2 cm (10 năm). Điểm đầu là năm 938. Vị trí (cm) = (năm − 938) : 5. Bảng tra cho GV: 968 → 6; 981 → 8,6; 1009 → 14,2; 1010 → 14,4; 1054 → 23,2; 1077 → 27,8; 1226 → 57,6. Lỗi: quên lấy năm trừ 938 mà chia thẳng năm cho 5. Sửa: nhắc "đo từ điểm đầu".

**Bước 3. Thử Lab L14 phần Timeline.** Xếp 6 thẻ (938 đến 1986) bằng nút ↑ ↓, mở **Thẻ nguồn**, bấm **Kiểm tra thứ tự**, rồi **Làm lại hoạt động 1**. Dùng để khởi động: "Hai thẻ nào thuộc giai đoạn hôm nay học?" (938 và 1010).

**Bước 4. Prompt `p-k24-cb` (tùy chọn).** Điền lớp, giai đoạn, danh sách mốc đã kiểm. Yêu cầu AI chỉ dùng mốc GV đưa; gạch bỏ mọi năm hoặc sự kiện mới AI tự thêm.

**Bước 5. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | "Năm 2010 kỷ niệm 1000 năm Thăng Long. Vì sao?" | Tính 2010 − 1010 |
| 4–9 | Concept | Lab L14 phần Timeline, 1 em lên xếp | Cả lớp góp ý thứ tự |
| 9–12 | Challenge | Phát thẻ, hỏi dự đoán cặp mốc gần nhất, xa nhất | Ghi dự đoán |
| 12–27 | Concept | Hướng dẫn đo, đi kiểm từng nhóm | Đo, dán thẻ, ghi thế kỷ |
| 27–37 | Concept | Chiếu Hình 1 để so | Làm phiếu bài 2–4 |
| 37–45 | Conclusion | Gọi 2 nhóm trình bày nhịp thời gian | Phiếu ra cửa |

**Bước 6. Storyboard.** Không cần quay video cho bài này: hoạt động chính là đo và dán bằng tay, Hình 1 và Lab L14 đã đủ cho phần trình chiếu. Nếu tổ cần video ngắn cho GV vắng, dùng 4 khung: (1) băng giấy trống, phụ đề "1 cm = 5 năm"; (2) tay đo vị trí 1010 = 14,4 cm; (3) thẻ 1009 và 1010 sát nhau, phụ đề "chỉ cách 1 năm"; (4) toàn trục, phụ đề "Kiểm tra nguồn trong SGK". Không dùng tranh nhân vật tải trên mạng.

## 6. Thực hành có hướng dẫn

GV tự làm trước: điền trang SGK vào 8 thẻ; dựng một băng mẫu và đo lại bằng thước; chạy prompt `p-k24-cb` với *lop* = 7, *giai_doan* = "938–1226", *danh_sach_moc* = 8 mốc ở Bước 1; giữ lại câu hỏi tính thời gian không sai năm.

**Phiếu học tập – Trục thời gian 938–1226** (bản in A4, dùng được khi không có màn hình; số liệu là năm theo SGK, GV kiểm tra)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Dán 8 thẻ lên băng giấy theo tỉ lệ 1 cm = 5 năm, điểm đầu là năm 938. Ghi nguồn SGK trên mỗi thẻ.

Bài 2. Điền thế kỷ: 938 → ……; 1010 → ……; 1077 → ……; 1226 → ……

Bài 3. Tính: (a) Nhà Lý tồn tại bao nhiêu năm (1009–1226)? (b) Từ chiến thắng Bạch Đằng đến khi dời đô Thăng Long là bao nhiêu năm?

Bài 4. Bạn `HS_DEMO_22` đặt 8 thẻ cách đều 7 cm. Chỉ ra một điều sai mà trục của bạn làm người đọc hiểu nhầm.

Bài 5. Thẻ nào là một **khoảng thời gian** chứ không phải một mốc? Vẽ nó thành đoạn trên trục.

Phiếu ra cửa: "Nhìn trục thời gian, em thấy đoạn …… có nhiều mốc gần nhau, vì ……"

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 1 | Vị trí theo bảng Bước 2; sai lệch chấp nhận ≤ 0,5 cm |
| 2 | X; XI; XI; XIII |
| 3 | (a) 1226 − 1009 = 217 năm; (b) 1010 − 938 = 72 năm |
| 4 | Ví dụ: 1009–1010 (1 năm) trông xa như 1077–1226 (149 năm) |
| 5 | Kháng chiến chống Tống 1075–1077 (thẻ 1077); thời nhà Lý 1009–1226 nếu vẽ đoạn |

Lỗi thường gặp: ghi 938 là thế kỷ IX (cho đọc lại "thế kỷ X: 901–1000"); đo từ số 0 thay vì từ 938; lẫn 1009 (lên ngôi) với 1010 (dời đô); coi đoạn trống là "không có lịch sử".

- [ ] Mỗi thẻ đã đối chiếu SGK, có tên bài, trang.
- [ ] Không có chi tiết ngoài SGK (số quân, lời nói, ngày tháng không có trong sách).
- [ ] Băng mẫu đo đúng tỉ lệ.
- [ ] Đầu ra AI không thêm năm hay sự kiện mới chưa kiểm.

| Ca kiểm thử Lab L14 phần Timeline | Kết quả đúng |
|---|---|
| Xếp 938, 1010, 1945, 1954, 1975, 1986 | Báo đúng thứ tự |
| Đổi chỗ 1010 và 938 | Báo sai 2 vị trí |
| Mở Thẻ nguồn thẻ 1010 | Có dòng nhắc GV kiểm tra nguồn trong SGK |

## 8. Vận dụng sáng tạo

Tình huống mới: nhóm khá dựng trục cho giai đoạn tiếp theo (nhà Trần) với các mốc lấy từ SGK, tự chọn tỉ lệ để vừa băng 60 cm và giải thích lựa chọn. Nhóm khác làm trục "cuộc đời em" với 5 mốc giả định để luyện tỉ lệ.

Không có máy chiếu: bỏ Lab L14, khởi động bằng 3 thẻ in. Thiếu băng giấy: nối 3 tờ A4 khổ ngang theo chiều dài (khoảng 89 cm, đủ cho 60 cm) hoặc kẻ trục trên nền lớp bằng phấn. Lớp nhiều trình độ: nhóm cần hỗ trợ dùng băng đã đánh sẵn vạch năm.

Nhận xét theo hướng tiến bộ: "`HS_DEMO_31` đặt đúng tỉ lệ và ghi đủ nguồn; lần sau tự nhận xét đoạn nào dày mốc." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm, mức. AI không chấm. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 25 phút cho TTCM tổ Sử – Địa:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng kết quả giả lập mục 1 | "Vì sao 14 em ghi 938 là thế kỷ IX?" |
| 4–10 | Mỗi GV đối chiếu 2 thẻ với SGK, ghi trang | "Thẻ nào diễn đạt khác SGK?" |
| 10–18 | Cặp GV dựng băng 60 cm, đo theo bảng Bước 2 | "Mốc 1054 nằm ở bao nhiêu cm?" |
| 18–22 | Thử Lab L14 phần Timeline, mở Thẻ nguồn | "Lab có thay được SGK không?" |
| 22–25 | Thống nhất dự giờ; minh chứng là băng giấy của nhóm | "Dự giờ nhìn gì trên băng?" |

Bản 15 phút: bỏ phút 10–18, GV tự dựng băng ở nhà. Bản 45 phút: thêm 20 phút chạy prompt `p-k24-cb`, so từng năm AI dùng với SGK, ghi lại lỗi AI nếu có.

Đồng đẳng: GV dự giờ đếm số nhóm đặt thẻ theo thước. Hỗ trợ 1:1: GV chưa quen tính tỉ lệ dùng bảng tra ở Bước 2.

## 10. Đánh giá

GV tự chấm theo rubric 3 tiêu chí (0–3) và 3 câu hỏi có phản hồi. Người dự giờ ưu tiên tiêu chí "Nguồn của thẻ".

Minh chứng: **P5** – prompt `p-k24-cb` đã điền và danh sách năm đã đối chiếu SGK; **P7** – ảnh băng thời gian của nhóm (không có mặt học sinh), phiếu dự giờ.

Tiếp theo: giữ băng trên tường lớp, mỗi bài mới dán thêm mốc từ SGK; tổ so tỉ lệ học sinh tính đúng thế kỷ đầu và cuối học kỳ.
