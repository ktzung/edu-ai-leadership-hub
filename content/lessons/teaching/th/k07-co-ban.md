---
id: kit-k07-co-ban
kind: kit
code: K07
title: Phân số bằng nhau qua chia bánh – 1/2 = 2/4 < 3/4
summary: Học sinh lớp 4 hay nói "2/4 lớn hơn 1/2 vì 2 lớn hơn 1". Kit này giúp GV tổ chức tiết 35 phút với băng giấy chia đều, Lab L13 phần Phân số và phiếu in để học sinh tự thấy 1/2 = 2/4 < 3/4 và giải thích bằng hình.
levels: [TH]
grades: ["4"]
subject: Toán
topic: Phân số bằng nhau và so sánh phân số cùng mẫu số bằng hình chia đều
pedagogicalProblem: Học sinh so sánh phân số bằng cách so riêng tử số hoặc mẫu số, không hiểu phân số là số phần trong các phần bằng nhau của cùng một cái nguyên.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh tô đúng 1/2, 2/4, 3/4 trên các băng giấy cùng chiều dài đã chia đều
  - Học sinh giải thích bằng hình vì sao 1/2 = 2/4 và vì sao 2/4 < 3/4, nói được ít nhất một câu có chữ "phần bằng nhau"
  - GV kiểm tra được hình minh họa (chia đều, cùng kích thước) trước khi in hoặc chiếu
prerequisites:
  - Học sinh đã biết đọc, viết phân số và gọi tên tử số, mẫu số
  - GV biết mở Lab L13 trên trình duyệt hoặc chuẩn bị băng giấy nếu không có máy chiếu
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k07-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt27-2020
    article: Quy định đánh giá học sinh tiểu học – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [phân số, phân số bằng nhau, chia bánh, 1/2 bằng 2/4, so sánh phân số, toán lớp 4, băng giấy, Teaching Lab, L13, hình chia đều, tiểu học]
assessment:
  rubric:
    - criterion: Hình minh họa đúng
      levels:
        - Hình chia không đều hoặc hai hình so sánh khác kích thước
        - Chia đều nhưng chỉ dùng màu để phân biệt phần tô
        - Chia đều, cùng kích thước, phần tô có gạch hoặc ký hiệu kèm màu
        - Như mức 2, có thêm vạch đối chiếu giữa các hình và GV đã tự đo kiểm
    - criterion: Học sinh giải thích bằng hình
      levels:
        - Học sinh chỉ đọc đáp án
        - Học sinh nêu quy tắc nhưng không chỉ vào hình
        - Học sinh chỉ vào hình và nói "phần tô dài bằng nhau"
        - Học sinh tự vẽ hình mới (ví dụ 4/8) để chứng minh và sửa lỗi của bạn
    - criterion: Tổ chức tiết học theo 4C
      levels:
        - Không có bối cảnh, vào thẳng quy tắc
        - Có bối cảnh nhưng Challenge do GV tự trả lời
        - Đủ 4 bước, học sinh dự đoán rồi kiểm chứng bằng băng giấy
        - Đủ 4 bước, có phiếu ra cửa và GV dùng kết quả để chia nhóm hỗ trợ tiết sau
  questions:
    - q: Một học sinh nói "2/4 lớn hơn 1/2 vì 2 lớn hơn 1". GV nên phản hồi thế nào trước tiên?
      options:
        - Nói ngay quy tắc nhân cả tử và mẫu với cùng một số
        - Đưa hai băng giấy cùng chiều dài, nhờ em tô 1/2 và 2/4 rồi so phần tô
        - Cho em làm thêm 10 bài so sánh để nhớ
      answer: 1
      explain: Lỗi đến từ việc so riêng tử số. Băng giấy cùng chiều dài cho em tự thấy phần tô dài bằng nhau; quy tắc đến sau khi em đã hiểu bằng hình.
    - q: Hình nào biểu diễn đúng 1/2?
      options:
        - Hình vuông chia 2 phần không bằng nhau, tô phần nhỏ
        - Hình tròn chia 4 phần bằng nhau, tô 2 phần
        - Hình tròn chia 3 phần bằng nhau, tô 1 phần
      answer: 1
      explain: 2 trong 4 phần bằng nhau đúng bằng một nửa hình. Hình chia không đều thì không dùng để biểu diễn phân số được.
    - q: Sắp xếp 3/4, 1/2, 2/4 theo thứ tự từ bé đến lớn.
      options:
        - "1/2 = 2/4 < 3/4"
        - "1/2 < 2/4 < 3/4"
        - "3/4 < 2/4 < 1/2"
      answer: 0
      explain: 1/2 và 2/4 có phần tô dài bằng nhau; 3/4 hơn 2/4 một phần tư cùng loại nên lớn nhất.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 4A của **Trường Minh Họa** (trường giả lập) có 30 học sinh, mã từ `HS_DEMO_01` đến `HS_DEMO_30`. Sau tiết giới thiệu phân số, GV A cho một câu khởi động: "Bạn Nam ăn 1/2 cái bánh, bạn Mai ăn 2/4 cái bánh cùng loại. Ai ăn nhiều hơn?".

Kết quả trên bảng con (dữ liệu giả lập):

| Câu trả lời | Số học sinh | Lý do học sinh nói |
|---|---:|---|
| Mai ăn nhiều hơn | 14 | "Vì 2 lớn hơn 1" |
| Nam ăn nhiều hơn | 5 | "Vì chia 2 thì miếng to hơn" |
| Bằng nhau | 9 | 4 em giải thích được, 5 em "đoán" |
| Không trả lời | 2 | — |

Chỉ 4/30 em nói được lý do đúng. Nếu GV chuyển ngay sang quy tắc "nhân cả tử và mẫu với cùng một số", nhiều em sẽ thuộc quy tắc mà vẫn tin 2/4 lớn hơn. Sang bài cộng phân số, các em dễ cộng tử với tử, mẫu với mẫu (1/2 + 1/2 = 2/4), vì chưa bao giờ nhìn phân số như một lượng.

Một rủi ro khác: GV tải ảnh bánh pizza trên mạng làm minh họa. Ảnh có thể cắt miếng không đều và có thể vướng bản quyền. Hình không chia đều sẽ dạy sai ngay từ đầu.

## 2. Hiểu bản chất

**Phân số** cho biết lấy bao nhiêu phần trong các phần **bằng nhau** của **cùng một cái nguyên**. Mẫu số là số phần bằng nhau được chia; tử số là số phần được lấy. Hai phân số **bằng nhau** khi chúng chỉ cùng một lượng, dù tên gọi khác nhau.

Ẩn dụ đời thường: cùng một chiếc bánh chưng, cắt đôi lấy một nửa, hay cắt tư lấy hai miếng, phần trên đĩa vẫn y như nhau. Chỉ có số nhát dao khác.

Ví dụ đúng: băng giấy dài 24 cm gấp đôi, tô 1 phần (12 cm); băng thứ hai cùng dài 24 cm gấp làm 4, tô 2 phần (2 × 6 = 12 cm). Phần tô dài bằng nhau nên 1/2 = 2/4.

Phản ví dụ: băng 24 cm tô 1/2 (12 cm) đặt cạnh băng 16 cm tô 2/4 (8 cm). Phần tô của băng ngắn nhỏ hơn, nhưng không chứng minh được 1/2 > 2/4, vì hai cái nguyên khác nhau. Một hình vuông chia 2 phần không đều cũng không biểu diễn được 1/2.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Phần bằng nhau | Các phần có cùng kích thước | Các phần có cùng màu |
| Cái nguyên | Cả chiếc bánh, cả băng giấy | Một miếng bánh |
| Phân số bằng nhau | Cùng một lượng, khác cách chia | Phân số có tử số bằng nhau |
| So sánh cùng mẫu số | Cùng loại phần, so số phần lấy | So hai phân số khác mẫu bằng tử số |

**Yêu cầu cần đạt** bài hướng tới: nhận biết phân số bằng nhau qua hình ảnh trực quan, so sánh được hai phân số cùng mẫu số. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Toán lớp 4 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C của tiết học:

| Bước | Nội dung trong tiết | Minh chứng học sinh hiểu |
|---|---|---|
| Context – Bối cảnh | Hai nhóm chia hai chiếc bánh giấy cùng cỡ | Học sinh kể lại cách mỗi nhóm cắt |
| Challenge – Thử thách | "1/2 và 2/4 cái bánh, phần nào nhiều hơn?" Dự đoán trước, kiểm chứng sau | Bảng con ghi dự đoán |
| Concept – Khái niệm | Tô 1 trong 2 phần, 2 trong 4 phần trên băng cùng chiều dài; thêm 3/4 | Học sinh chỉ vạch giữa trên băng giấy |
| Conclusion – Kết luận | Giải thích bằng hình, không chỉ nhớ quy tắc: 1/2 = 2/4 < 3/4 | Phiếu ra cửa một câu có hình |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy mẹo đổi số. Bài giúp trẻ thấy "cùng một lượng có nhiều tên". Dấu hiệu GV làm đúng: hình chia đều, các hình so sánh cùng kích thước, học sinh được dự đoán trước, học sinh nói "phần tô dài bằng nhau" và chỉ tay vào hình. Dấu hiệu chưa đúng: GV đọc quy tắc trước, dùng ảnh bánh cắt lệch, chỉ khen học sinh nhanh, đo thành công bằng số lượt bấm trên máy.

Ba câu hỏi để trao đổi với GV sau giờ dự:

1. "Em nào đổi ý sau khi so băng giấy, và em ấy nói gì?"
2. "Thầy cô kiểm tra hình chia đều bằng cách nào trước khi in?"
3. "Những em còn tin 2/4 lớn hơn sẽ được hỗ trợ gì ở tiết sau?"

## 3. Quan sát trực quan

Quan sát: ba thanh dài bằng nhau. Nhìn vạch đứt ở giữa. Phần tô của thanh nào dừng đúng ở vạch, phần tô của thanh nào vượt qua vạch?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k07cb-fig1-t k07cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k07cb-fig1-t">Ba thanh bánh cùng chiều dài biểu diễn 1/2, 2/4 và 3/4</title>
  <desc id="k07cb-fig1-d">Ba thanh dài bằng nhau xếp thẳng hàng. Thanh thứ nhất chia 2 phần bằng nhau, tô 1 phần. Thanh thứ hai chia 4 phần bằng nhau, tô 2 phần. Thanh thứ ba chia 4 phần bằng nhau, tô 3 phần. Vạch đứt dọc đánh dấu chính giữa: phần tô của 1/2 và 2/4 cùng dừng ở vạch, phần tô của 3/4 vượt qua vạch thêm một phần tư thanh.</desc>
  <defs><pattern id="k07cb-h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#cfe3f5"/><line x1="0" y1="0" x2="0" y2="8" stroke="#1f3a5f" stroke-width="2"/></pattern></defs>
  <style>.k07cb-o{fill:#fff;stroke:#10233f;stroke-width:2}.k07cb-s{fill:url(#k07cb-h);stroke:#10233f;stroke-width:2}.k07cb-l{font:700 22px system-ui,sans-serif;fill:#10233f}.k07cb-n{font:13px system-ui,sans-serif;fill:#334}</style>
  <text x="40" y="73" class="k07cb-l">1/2</text>
  <rect x="150" y="40" width="240" height="50" class="k07cb-s"/><rect x="390" y="40" width="240" height="50" class="k07cb-o"/>
  <text x="150" y="108" class="k07cb-n">tô 1 trong 2 phần bằng nhau</text>
  <text x="40" y="153" class="k07cb-l">2/4</text>
  <rect x="150" y="120" width="120" height="50" class="k07cb-s"/><rect x="270" y="120" width="120" height="50" class="k07cb-s"/><rect x="390" y="120" width="120" height="50" class="k07cb-o"/><rect x="510" y="120" width="120" height="50" class="k07cb-o"/>
  <text x="150" y="188" class="k07cb-n">tô 2 trong 4 phần bằng nhau</text>
  <text x="40" y="233" class="k07cb-l">3/4</text>
  <rect x="150" y="200" width="120" height="50" class="k07cb-s"/><rect x="270" y="200" width="120" height="50" class="k07cb-s"/><rect x="390" y="200" width="120" height="50" class="k07cb-s"/><rect x="510" y="200" width="120" height="50" class="k07cb-o"/>
  <text x="150" y="268" class="k07cb-n">tô 3 trong 4 phần bằng nhau</text>
  <line x1="390" y1="28" x2="390" y2="256" stroke="#a33" stroke-width="3" stroke-dasharray="7 5"/>
  <text x="398" y="24" class="k07cb-n">vạch giữa thanh</text>
  <text x="150" y="292" class="k07cb-n">Phần có gạch chéo là phần được tô. 1/2 và 2/4 dừng ở vạch giữa; 3/4 vượt qua vạch.</text>
</svg>
<figcaption>Hình 1. 1/2 = 2/4 &lt; 3/4 trên ba thanh cùng chiều dài, chia đều (minh họa nguyên bản).</figcaption>
</figure>

Mỗi phần của thanh 2/4 và 3/4 rộng đúng bằng một nửa phần của thanh 1/2. Phần tô có gạch chéo, nên học sinh nhìn khó phân biệt màu hoặc phiếu in đen trắng vẫn đọc được. Khi chiếu, GV hỏi: "Nếu cắt thanh 1/2 theo vạch mảnh ở giữa phần tô, ta được thanh nào?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: băng giấy, bánh giấy | Gấp đôi, gấp tư băng giấy A4 cắt dọc | Gần như không tốn; không cần mạng | Học sinh gấp lệch thì phần không đều | **Mặc định**, mọi lớp |
| AI chat (cho GV) | Nhờ gợi ý tình huống, câu hỏi, lỗi thường gặp bằng prompt `p-k07-cb` | Tùy dịch vụ, kiểm tra trang chính thức | Có thể vẽ hình sai, đưa đáp án sai; không tự vẽ hình chính xác | Khi GV cần thêm câu hỏi phân hóa |
| AI Agent | Tạo phiếu nhiều phiên bản từ mẫu | Cần môi trường Agent được phép | Phải kiểm từng hình; không để tự gửi phụ huynh | Tổ cần nhiều đề luyện tập giống cấu trúc |
| Nền tảng sẵn có: Lab L13 | Phần Phân số: chọn mẫu số 2–12, tô tử số, so hai hình cùng kích thước, in phiếu | Chạy trên trình duyệt, không gửi dữ liệu | Cần máy chiếu hoặc máy tính | Khi lớp có màn hình chung |

Học sinh tiểu học không cần dùng AI trong tiết này. AI chỉ hỗ trợ GV chuẩn bị; hình và đáp án do GV kiểm.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị đồ dùng (trước tiết 1 ngày).**
- Mỗi nhóm 4 học sinh: 3 băng giấy cùng khổ 24 cm × 4 cm, bút chì, thước. Hai "chiếc bánh" giấy hình tròn cùng bán kính 8 cm cho phần Context.
- GV đánh dấu sẵn vạch 12 cm và 6 cm bằng bút chì mờ ở mặt sau băng, để nhóm gấp lệch vẫn sửa được.
- Lỗi thường gặp: cắt băng bằng tay nên dài ngắn khác nhau. Cách sửa: chồng ba băng, cắt một lần.

**Bước 2. Mở Lab L13, phần Phân số.**
- Chọn **Thanh chia đều**, bấm **Mẫu: 1/2 và 2/4**. Hình 1 hiện 1 trong 2 phần tô, Hình 2 hiện 2 trong 4 phần tô; dòng so sánh báo hai phân số bằng nhau.
- Bấm **Mẫu: 2/4 và 3/4**. Kết quả: 2/4 < 3/4.
- Thử nhập mẫu số 0: lab báo lỗi. Bấm **Làm lại phần phân số** trước khi vào tiết.
- Lỗi thường gặp: chọn **Hình tròn** cho học sinh mới học; với nhiều em, băng thẳng dễ so hơn. Dùng hình tròn ở phần luyện tập.

**Bước 3. Dùng prompt `p-k07-cb` để có câu hỏi phân hóa (tùy chọn).** Điền lớp, thời lượng, đồ dùng có sẵn, phân số mục tiêu. Không dán tên hay bài làm có tên học sinh. Đọc lại đầu ra: mọi hình AI mô tả phải "chia đều"; nếu AI đề xuất ảnh tải trên mạng, bỏ qua.

**Bước 4. In phiếu học tập.** Dùng phiếu ở mục 6 hoặc nút **In phiếu bài tập** trong lab. Kiểm tra bản in: đo bằng thước, các ô của cùng một băng phải dài bằng nhau.

**Bước 5. Dạy theo tiến trình 35 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Đưa hai bánh giấy cùng cỡ; nhóm Nam cắt đôi lấy 1 miếng, nhóm Mai cắt tư lấy 2 miếng | Quan sát, kể lại cách cắt |
| 5–10 | Challenge | Hỏi "Ai được nhiều hơn?"; không nhận xét đúng sai | Ghi dự đoán trên bảng con, giơ lên |
| 10–17 | Concept | Phát băng giấy; hướng dẫn gấp đôi tô 1 phần, gấp tư tô 2 phần | Gấp, tô, chồng hai băng lên nhau |
| 17–22 | Concept | Chiếu Lab L13 mẫu 1/2 và 2/4, rồi 2/4 và 3/4; hỏi "vạch giữa ở đâu?" | Chỉ vạch giữa, nói "phần tô dài bằng nhau" |
| 22–30 | Luyện tập | Đi quanh lớp, ghi lại câu nói của học sinh (không chấm điểm) | Làm phiếu học tập bài 1–4 |
| 30–35 | Conclusion | Mời 2–3 em có dự đoán ban đầu khác nhau giải thích; chốt 1/2 = 2/4 < 3/4 | Viết phiếu ra cửa: "Em biết 1/2 = 2/4 vì…" kèm hình |

Lỗi thường gặp khi dạy: GV tự trả lời Challenge khi lớp im lặng. Cách sửa: chờ 10 giây, cho nhóm thảo luận 1 phút.

**Bước 6. Storyboard video ngắn (khoảng 60 giây) để chiếu lại hoặc gửi GV vắng.** Video quay tay GV và băng giấy, không quay mặt học sinh.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Hai bánh giấy cùng cỡ đặt cạnh nhau | "Hai chiếc bánh giống hệt nhau." |
| 2 | Bánh trái cắt đôi, nhấc 1 miếng | "Nhóm Nam lấy 1 trong 2 phần bằng nhau: 1/2." |
| 3 | Bánh phải cắt tư, nhấc 2 miếng | "Nhóm Mai lấy 2 trong 4 phần bằng nhau: 2/4." |
| 4 | Đặt 2 miếng tư chồng lên miếng nửa | "Khít nhau. 1/2 bằng 2/4." |
| 5 | Thêm 1 miếng tư nữa bên cạnh | "Ba miếng tư nhiều hơn: 3/4 lớn hơn 2/4." |

Phụ đề in chữ to, có thể tắt tiếng vẫn hiểu.

## 6. Thực hành có hướng dẫn

GV tự làm trước, sau đó dùng với lớp:

1. Mở Lab L13, phần Phân số. Đặt Hình 1 mẫu số 2, tử số 1; Hình 2 mẫu số 4, tử số 2. Ghi lại dòng so sánh.
2. Đổi Hình 2 thành tử số 3. Kết quả phải là 1/2 < 3/4.
3. Đặt Hình 2 mẫu số 8, tử số 4. Dự đoán trước, rồi kiểm tra: 4/8 = 1/2.
4. Điền prompt `p-k07-cb` với biến *lop* = 4, *thoi_luong* = 35 phút, *phan_so_muc_tieu* = 1/2, 2/4, 3/4. So câu hỏi AI gợi ý với phiếu dưới đây, giữ câu nào tốt hơn.
5. In phiếu, tự làm và so với đáp án ở mục 7.

**Phiếu học tập – Phân số bằng nhau** (in A4, bản giấy dùng được khi không có màn hình; dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Bài 1. Hai băng dưới đây dài bằng nhau. Tô 1/2 băng A và 2/4 băng B. Điền dấu >, <, = : 1/2 … 2/4.

```
A  |---------|---------|
B  |----|----|----|----|
```

Bài 2. Tô 3/4 băng C (dài bằng băng A). Điền dấu: 2/4 … 3/4 ; 3/4 … 1/2.

```
C  |----|----|----|----|
```

Bài 3. Bạn `HS_DEMO_07` nói: "2/4 lớn hơn 1/2 vì 2 lớn hơn 1." Khoanh **Đúng** / **Sai**. Vẽ hình để giải thích cho bạn.

Bài 4. Hình nào đã tô 1/2? Khoanh chữ cái.
(a) Hình vuông chia 2 phần bằng nhau, tô 1 phần. (b) Hình vuông chia 2 phần, một phần to một phần nhỏ, tô phần nhỏ. (c) Hình tròn chia 4 phần bằng nhau, tô 2 phần.

Bài 5 (thử thách). Sắp xếp 3/4, 1/2, 2/4 từ bé đến lớn. Vẽ một băng biểu diễn 4/8 và so với 1/2.

Phiếu ra cửa: "Em biết 1/2 = 2/4 vì ……" (vẽ thêm hình nếu cần).

## 7. Kiểm tra sản phẩm

Đáp án phiếu:

| Bài | Đáp án | Học sinh cần nói hoặc vẽ được |
|---|---|---|
| 1 | 1/2 = 2/4 | Phần tô của A và B dừng ở cùng một vạch |
| 2 | 2/4 < 3/4; 3/4 > 1/2 | Cùng loại phần tư, 3 phần nhiều hơn 2 phần |
| 3 | Sai | Hình hai băng cùng dài, phần tô bằng nhau |
| 4 | (a) và (c) | (b) chia không đều nên không phải 1/2 |
| 5 | 1/2 = 2/4 < 3/4; 4/8 = 1/2 | Băng 8 phần, tô 4 phần, dừng ở vạch giữa |

Lỗi thường gặp của học sinh và cách hỗ trợ:

- So riêng tử số ("2 > 1 nên 2/4 lớn hơn"): đưa lại hai băng, nhờ em chồng lên nhau.
- So riêng mẫu số ("chia 4 thì nhiều miếng hơn nên nhiều hơn"): hỏi "miếng nào to hơn, miếng nào nhiều hơn?", rồi cho em đo.
- Gấp băng lệch, kết luận "2/4 hơi to hơn": cho em đo bằng thước, nhắc "phần phải bằng nhau".
- Đếm phần không tô làm tử số: chỉ vào phần có gạch, hỏi "em đã lấy mấy phần?".
- So hai hình khác kích thước: đặt hai hình cạnh nhau, hỏi "hai cái bánh có bằng nhau không?".

Checklist GV trước khi dùng phiếu và hình:

- [ ] Mỗi băng/hình chia đều; đã đo lại bằng thước trên bản in.
- [ ] Các hình đem so sánh có cùng kích thước.
- [ ] Phần tô có gạch hoặc ký hiệu, không chỉ dựa vào màu.
- [ ] Không dùng ảnh tải trên mạng không rõ quyền sử dụng.
- [ ] Đầu ra AI (nếu có) đã đối chiếu đáp án; không có hình chia lệch.
- [ ] Phiếu không ghi họ tên thật khi dùng làm minh chứng tập huấn.

Ca kiểm thử trên Lab L13 (phần Phân số):

| Đầu vào | Kết quả đúng |
|---|---|
| 1/2 và 2/4 | Hai phân số bằng nhau |
| 2/4 và 3/4 | 2/4 < 3/4 |
| 1/2 và 4/8 | Bằng nhau |
| Mẫu số 0 | Báo lỗi, không vẽ hình |
| Mẫu số 4, tử số 5 | Báo lỗi "không tô quá số phần đã chia"; GV nói lớp chưa học phân số lớn hơn 1 |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: lớp đã vững 1/2 = 2/4. GV đưa "bánh" hình chữ nhật chia 3 và 6 phần, hỏi 1/3 và 2/6. Học sinh tự gấp băng và nêu điều giống với bài trước. Nhóm nhanh làm thêm 3/6 so với 1/2.

Không có điện hoặc máy chiếu: bỏ phần Lab, dùng băng giấy và một băng to 1 m dán bảng. Phiếu in đen trắng vẫn dùng được vì phần tô có gạch. Lớp ghép nhiều trình độ: nhóm cần hỗ trợ chỉ làm bài 1 và 4 với băng thật; nhóm khá làm bài 5 và tự đặt câu hỏi cho bạn.

Nhận xét học sinh theo hướng hỗ trợ tiến bộ: nhận xét nói điều em đã làm được, điều cần làm tiếp và một gợi ý cụ thể. Ví dụ: "`HS_DEMO_12` đã chồng hai băng và nói được phần tô dài bằng nhau. Lần sau em thử vẽ 4/8 để kiểm tra với 1/2." Tránh câu chung như "em cần cố gắng". Đánh giá học sinh tiểu học thực hiện theo TT 27/2020/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài này không nêu mức hay ngưỡng, GV đọc văn bản hiện hành. AI không viết nhận xét chính thức và không xếp mức học sinh. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ khối 4 (mỗi GV tự thao tác, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng dự đoán giả lập ở mục 1; hỏi tổ lớp mình có lỗi tương tự không | "Vì sao 14 em chọn Mai?" |
| 5–12 | TTCM làm mẫu Context và Challenge bằng hai bánh giấy; GV đóng vai học sinh dự đoán | "Lúc này GV có nên nói đáp án không?" |
| 12–20 | Từng GV gấp băng, mở Lab L13 phần Phân số, kiểm tra ba ca ở mục 7 | "Hình thế nào thì không được dùng?" |
| 20–26 | Hai GV đổi phiếu, kiểm tra theo checklist mục 7 và góp ý một điểm | "Phần tô có đọc được khi in đen trắng không?" |
| 26–30 | Thống nhất lịch dự giờ chéo; chọn minh chứng là phiếu ra cửa đã che tên | "Dự giờ quan sát điều gì, không đếm điều gì?" |

Bản 15 phút: bỏ phút 12–20, mỗi GV về tự làm Lab và gửi lại checklist. Bản 45 phút: thêm 15 phút mỗi GV dùng prompt `p-k07-cb`, so đầu ra AI với phiếu của bài và sửa ít nhất một câu.

Hoạt động đồng đẳng: dự giờ chéo, người dự ghi lại ba câu nói của học sinh có chữ "bằng nhau" hoặc "phần". Hỗ trợ 1:1: GV chưa quen máy chỉ dùng băng giấy; TTCM ngồi cạnh khi GV mở lab lần đầu, để GV tự bấm.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí trong bài (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Học sinh giải thích bằng hình" để quan sát, không chấm theo số học sinh làm đúng hết phiếu.

Minh chứng nộp: **P5** – prompt `p-k07-cb` đã điền và một ví dụ đầu ra GV sửa lại; **P7** – phiếu dự giờ có ghi câu nói học sinh, ảnh phiếu ra cửa đã che tên.

Hành động tiếp theo: trong hai tuần, dùng cùng cách băng giấy cho 1/3 = 2/6 và so sánh phân số cùng mẫu số khác; tổ ghi lại số học sinh giải thích được bằng hình ở đầu và cuối chủ đề.
