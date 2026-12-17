---
id: kit-k20-co-ban
kind: kit
code: K20
title: Hàm số bậc nhất y = ax + b – thay hệ số, quan sát đồ thị, tìm giao điểm
summary: Học sinh lớp 8 thuộc công thức y = ax + b nhưng không biết a, b làm đồ thị thay đổi thế nào. Kit 45 phút dùng tình huống hai bình nước, Lab L13 phần Đồ thị hàm số để thay a, b và phiếu in vẽ hai đường thẳng cắt nhau tại (1; 3).
levels: [THCS]
grades: ["8"]
subject: Toán
topic: Hàm số bậc nhất y = ax + b, đồ thị, hệ số góc và giao điểm hai đường thẳng
pedagogicalProblem: Học sinh vẽ đồ thị theo thủ tục lấy hai điểm nhưng không hiểu vai trò của a (độ dốc, chiều tăng giảm) và b (điểm cắt trục tung), nên không dự đoán được đồ thị và đọc giao điểm bằng mắt mà không kiểm bằng tính toán.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh lập bảng giá trị và vẽ đúng đồ thị y = 2x + 1 và y = −x + 4 trên cùng hệ trục
  - Học sinh dự đoán đúng thay đổi của đồ thị khi chỉ đổi a hoặc chỉ đổi b, rồi kiểm chứng trên Lab L13
  - Học sinh tìm giao điểm (1; 3) bằng cả đồ thị và phương trình 2x + 1 = −x + 4
prerequisites:
  - Học sinh biết mặt phẳng tọa độ, biểu diễn điểm (x; y) và khái niệm hàm số
  - GV mở được Lab L13 trên trình duyệt hoặc chuẩn bị giấy kẻ ô nếu không có máy chiếu
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L13]
promptIds: [p-k20-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THCS – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [hàm số bậc nhất, y = ax + b, đồ thị hàm số, hệ số góc, giao điểm, đường thẳng song song, toán 8, Teaching Lab, L13, đồ thị đổi hệ số, THCS]
assessment:
  rubric:
    - criterion: Đồ thị đúng
      levels:
        - Trục chia không đều hoặc điểm đặt sai tọa độ
        - Đặt đúng điểm nhưng nối thành đoạn ngắn, không kéo dài đường thẳng
        - Đường thẳng đúng, đi qua (0; b) và một điểm khác đã kiểm
        - Như mức 2, ghi tên đồ thị và kiểm thêm một điểm thứ ba
    - criterion: Hiểu vai trò hệ số a và b
      levels:
        - Không nêu được a, b ảnh hưởng gì
        - Nêu đúng b là tung độ điểm cắt trục tung nhưng nhầm vai trò a
        - Dự đoán đúng khi đổi a hoặc đổi b và kiểm chứng trên lab
        - Giải thích được vì sao cùng a thì song song, a < 0 thì đồ thị đi xuống
    - criterion: Tìm giao điểm
      levels:
        - Không tìm được giao điểm
        - Đọc giao điểm trên hình nhưng không kiểm
        - Tìm đúng (1; 3) bằng phương trình
        - Tìm bằng cả hình và phương trình, thay ngược vào hai hàm để kiểm
  questions:
    - q: Giữ nguyên b = 1, đổi a từ 2 thành 0,5. Đồ thị thay đổi thế nào?
      options:
        - "Vẫn đi qua (0; 1), thoải hơn"
        - "Tịnh tiến xuống dưới 1,5 đơn vị"
        - "Đi qua (0; 0,5)"
      answer: 0
      explain: Tại x = 0 thì y = b = 1 nên điểm cắt trục tung không đổi; a nhỏ hơn (vẫn dương) nên đường thẳng thoải hơn.
    - q: Giao điểm của y = 2x + 1 và y = −x + 4 là
      options:
        - "(1; 3)"
        - "(3; 1)"
        - "(−0,5; 0)"
      answer: 0
      explain: 2x + 1 = −x + 4 cho 3x = 3, x = 1; thay vào được y = 3. (−0,5; 0) là giao điểm của y = 2x + 1 với trục hoành.
    - q: Đường thẳng nào song song với y = 2x + 1?
      options:
        - "y = 2x − 2"
        - "y = −2x + 1"
        - "y = x + 1"
      answer: 0
      explain: Cùng hệ số a = 2 và khác b nên hai đường thẳng song song. Hai phương án còn lại có a khác 2 nên cắt y = 2x + 1 tại (0; 1).
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Toán THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 8A của **Trường Minh Họa** (trường giả lập) có 38 học sinh, mã `HS_DEMO_01` đến `HS_DEMO_38`. Sau bài khái niệm hàm số, GV B cho câu khởi động: "Đồ thị y = 2x + 1 và y = 2x + 3 khác nhau thế nào?". Kết quả trên giấy (dữ liệu giả lập):

| Câu trả lời | Số học sinh |
|---|---:|
| "Đường thứ hai dốc hơn vì 3 lớn hơn 1" | 13 |
| "Không biết, phải vẽ mới biết" | 12 |
| "Song song, đường thứ hai cao hơn 2 đơn vị" | 8 |
| Vẽ nhưng trục chia không đều, kết luận sai | 5 |

Chỉ 8/38 em trả lời đúng. Nhiều em vẽ được đồ thị theo thủ tục "cho x = 0, cho y = 0" nhưng không biết a, b nói gì về đường thẳng. Hệ quả: sang bài toán thực tế (cước phí, quãng đường), các em không đọc được ý nghĩa của hệ số, đọc giao điểm "na ná" trên hình rồi ghi kết quả sai. Nếu GV dùng hình đồ thị tải trên mạng, hình có thể vẽ lệch tỉ lệ và dạy sai.

## 2. Hiểu bản chất

**Hàm số bậc nhất** là hàm số có dạng y = ax + b với a ≠ 0. Đồ thị là một đường thẳng. **b** là tung độ của điểm cắt trục tung (0; b). **a** là **hệ số góc**: x tăng 1 đơn vị thì y thay đổi a đơn vị; a > 0 đồ thị đi lên từ trái sang phải, a < 0 đi xuống. Khi a = 0, y = b là hàm hằng, không phải hàm bậc nhất, đồ thị song song với trục hoành.

Ẩn dụ đời thường: bình nước có sẵn b lít, vòi chảy thêm a lít mỗi phút. b là "điểm xuất phát", a là "tốc độ". Đổi lượng nước ban đầu thì cả đường nâng lên hay hạ xuống; đổi tốc độ vòi thì đường dốc hơn hay thoải hơn.

Ví dụ đúng: y = 2x + 1 và y = 2x − 2 cùng a = 2 nên song song; y = 2x − 2 thấp hơn 3 đơn vị. Phản ví dụ: "y = 2x + 3 dốc hơn y = 2x + 1 vì 3 > 1" – sai, b không đổi độ dốc. "y = 3 là hàm bậc nhất" – sai, a = 0.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Hệ số góc a | Độ dốc, chiều tăng/giảm | Điểm cắt trục tung |
| Tung độ gốc b | y khi x = 0 | Điểm cắt trục hoành |
| Điểm cắt trục hoành | (−b/a; 0) khi a ≠ 0 | (b; 0) |
| Giao điểm hai đồ thị | Điểm có tọa độ thỏa cả hai hàm | Điểm "trông giống" chỗ cắt trên hình |

**Yêu cầu cần đạt** bài hướng tới: vẽ đồ thị hàm số bậc nhất; nhận biết vai trò hệ số góc; vận dụng vào bài toán thực tế đơn giản. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Toán lớp 8 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C:

| Bước | Nội dung | Minh chứng |
|---|---|---|
| Context – Bối cảnh | Bình A có 1 lít, vòi chảy vào 2 lít/phút; bình B có 4 lít, chảy ra 1 lít/phút | Học sinh viết y = 2x + 1 và y = −x + 4 |
| Challenge – Thử thách | "Sau mấy phút hai bình có lượng nước bằng nhau?" – dự đoán | Bảng con ghi dự đoán |
| Concept – Khái niệm | Thay a, b trên Lab L13; vẽ hai đồ thị trên giấy kẻ ô | Học sinh nói "a đổi thì quay quanh (0; b), b đổi thì tịnh tiến" |
| Conclusion – Kết luận | Giao điểm (1; 3): sau 1 phút, mỗi bình 3 lít; kiểm bằng phương trình | Phiếu ra cửa |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy thêm một thủ tục vẽ. Bài giúp học sinh "đọc" được công thức: con số nào là điểm xuất phát, con số nào là tốc độ. Dấu hiệu GV làm đúng: học sinh dự đoán trước khi bấm lab; GV hỏi "vì sao?" sau mỗi lần đổi hệ số; giao điểm được kiểm bằng phép tính. Dấu hiệu chưa đúng: GV kéo thanh trượt cho cả lớp xem mà học sinh không dự đoán; trục vẽ không chia đều; chấp nhận giao điểm đọc bằng mắt.

Ba câu hỏi trao đổi với GV:

1. "Sau tiết, em nào còn nghĩ b làm đường thẳng dốc hơn? Thầy cô biết bằng cách nào?"
2. "Học sinh kiểm giao điểm bằng cách nào ngoài nhìn hình?"
3. "Nếu phòng không có máy chiếu, phần thay hệ số làm bằng gì?"

## 3. Quan sát trực quan

Quan sát: ba đường thẳng trên cùng lưới, mỗi ô 1 đơn vị. Hai đường nào không bao giờ gặp nhau? Đường nào đi xuống từ trái sang phải? Đọc tọa độ chấm tròn đặc.

<figure class="visual">
<svg viewBox="0 0 720 340" role="img" aria-labelledby="k20cb-fig1-t k20cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k20cb-fig1-t">Đồ thị y = 2x + 1, y = −x + 4 và y = 2x − 2</title>
  <desc id="k20cb-fig1-d">Hệ trục tọa độ, x từ −4 đến 6, y từ −3 đến 6, mỗi ô một đơn vị. Đường liền y = 2x + 1 đi qua (−2; −3), (0; 1) và (2,5; 6). Đường gạch dài y = −x + 4 đi qua (−2; 6), (0; 4), (4; 0) và (6; −2). Hai đường cắt nhau tại chấm tròn đặc (1; 3). Đường chấm y = 2x − 2 đi qua (0; −2) và (1; 0), song song với y = 2x + 1.</desc>
  <style>.k20g{stroke:#c9d3df;stroke-width:1}.k20t{font:13px system-ui,sans-serif;fill:#10233f}.k20b{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
  <path class="k20g" d="M140 50V320M170 50V320M200 50V320M230 50V320M290 50V320M320 50V320M350 50V320M380 50V320M410 50V320M440 50V320M140 50H440M140 80H440M140 110H440M140 140H440M140 170H440M140 200H440M140 260H440M140 290H440M140 320H440"/>
  <path d="M130 230H452M260 330V42" stroke="#10233f" stroke-width="2"/>
  <path d="M452 225L462 230L452 235zM255 42L260 32L265 42z" fill="#10233f"/>
  <text x="458" y="250" class="k20b">x</text><text x="270" y="40" class="k20b">y</text><text x="246" y="246" class="k20t">O</text>
  <text x="192" y="246" class="k20t">−2</text><text x="294" y="246" class="k20t">1</text><text x="384" y="246" class="k20t">4</text>
  <text x="248" y="205" class="k20t" text-anchor="end">1</text><text x="248" y="145" class="k20t" text-anchor="end">3</text><text x="248" y="115" class="k20t" text-anchor="end">4</text><text x="248" y="295" class="k20t" text-anchor="end">−2</text>
  <path d="M200 320L335 50" stroke="#10233f" stroke-width="3"/>
  <path d="M200 50L440 290" stroke="#1f5fa8" stroke-width="3" stroke-dasharray="12 6"/>
  <path d="M245 320L380 50" stroke="#6b4e16" stroke-width="2.5" stroke-dasharray="3 5"/>
  <circle cx="290" cy="140" r="6" fill="#a33"/><text x="300" y="160" class="k20b">(1; 3)</text>
  <circle cx="260" cy="200" r="4" fill="#fff" stroke="#10233f" stroke-width="2"/><rect x="256" y="106" width="8" height="8" fill="#fff" stroke="#1f5fa8" stroke-width="2"/>
  <path d="M480 70H530" stroke="#10233f" stroke-width="3"/><text x="540" y="75" class="k20t">y = 2x + 1 (nét liền)</text>
  <path d="M480 100H530" stroke="#1f5fa8" stroke-width="3" stroke-dasharray="12 6"/><text x="540" y="105" class="k20t">y = −x + 4 (gạch dài)</text>
  <path d="M480 130H530" stroke="#6b4e16" stroke-width="2.5" stroke-dasharray="3 5"/><text x="540" y="135" class="k20t">y = 2x − 2 (chấm)</text>
  <circle cx="505" cy="162" r="6" fill="#a33"/><text x="540" y="167" class="k20t">giao điểm (1; 3)</text>
  <text x="480" y="200" class="k20t">○ (0; 1)  □ (0; 4): điểm cắt trục tung</text>
  <text x="480" y="230" class="k20t">Cùng a = 2 → song song</text>
  <text x="480" y="252" class="k20t">a = −1 &lt; 0 → đi xuống</text>
  <text x="480" y="290" class="k20t">Mỗi ô lưới = 1 đơn vị</text>
</svg>
<figcaption>Hình 1. Ba đồ thị hàm số bậc nhất trên cùng hệ trục; tọa độ vẽ đúng tỉ lệ (minh họa nguyên bản).</figcaption>
</figure>

Đường y = 2x − 2 cắt trục hoành tại (1; 0), ngay dưới giao điểm (1; 3). Ba đường phân biệt bằng kiểu nét, in đen trắng vẫn đọc được. GV hỏi: "Từ (0; 1), đi sang phải 1 ô thì đường liền lên mấy ô? Đường gạch dài xuống mấy ô?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: giấy kẻ ô, thước, que tre | Vẽ tay; dùng que tre đặt lên lưới để "quay" và "tịnh tiến" đường thẳng | Rẻ, không cần mạng | Chậm, khó thử nhiều hệ số | **Luôn có** cho phần vẽ và phiếu |
| AI chat (cho GV) | Prompt `p-k20-cb` gợi ý bối cảnh thực tế, câu hỏi dự đoán, lỗi thường gặp | Tùy dịch vụ, kiểm tra trang chính thức | Có thể tính sai giao điểm, mô tả đồ thị sai | Khi cần thêm bối cảnh cho lớp |
| AI Agent | Sinh nhiều đề cùng cấu trúc, kèm đáp án | Cần môi trường được phép | Phải tự tính lại từng đáp án | Tổ cần đề luyện tập |
| Nền tảng sẵn có: Lab L13 | Phần Đồ thị hàm số: thanh trượt a, b từ −5 đến 5 (bước 0,5), bảng giá trị, điểm cắt trục | Chạy trên trình duyệt, không gửi dữ liệu | Mỗi lần một đường; cần màn hình | Phần Concept thay hệ số |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In phiếu học tập mục 6 (có lưới 10 × 9 ô). Mỗi bàn một que tre hoặc thước dài làm "đường thẳng di động". Lỗi thường gặp: lưới in bị co giãn khi in "vừa trang". Cách sửa: in 100%, đo lại 5 ô bằng thước.

**Bước 2. Mở Lab L13, phần Đồ thị hàm số.** Bấm **Làm lại phần đồ thị**: lab đặt về y = 2x + 1, hiện điểm cắt trục tung (0; 1) và trục hoành (−0,5; 0). Thử trước các ca:
- a = 1,5, b = 1: điểm cắt trục hoành (−2/3; 0).
- a = 0: lab báo y luôn bằng b, đồ thị song song trục hoành. GV nhắc thêm: lúc này không còn là hàm bậc nhất.
- a = −1, b = 4: điểm cắt trục hoành (4; 0).
Lỗi thường gặp: nhập 0,3 – lab báo hệ số đi theo bước 0,5; chọn số như 0,5 hoặc 1,5. Kéo quá nhanh làm học sinh không kịp dự đoán: mỗi lần chỉ đổi một hệ số.

**Bước 3. Hướng dẫn học sinh thay hệ số (theo lượt, mỗi lượt: dự đoán → bấm → giải thích).**
1. Giữ b = 1, đổi a: 2 → 1 → 0,5. Hỏi "điểm nào đứng yên?".
2. Đổi a = −1. Hỏi "đồ thị đi lên hay đi xuống?".
3. Giữ a = 2, đổi b: 1 → −2 → 3. Hỏi "đường có dốc hơn không?".
4. Đặt a = 0. Hỏi "còn là hàm bậc nhất không?".

**Bước 4. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–6 | Context | Kể tình huống hai bình nước, vẽ hai bình lên bảng | Viết công thức lượng nước sau x phút cho mỗi bình |
| 6–10 | Challenge | Hỏi "sau mấy phút bằng nhau?"; không nói đáp án | Ghi dự đoán trên bảng con |
| 10–22 | Concept | Chiếu Lab L13, tổ chức 4 lượt thay hệ số ở Bước 3 | Dự đoán, giơ que tre mô phỏng đường thẳng, giải thích |
| 22–35 | Concept | Đi quanh lớp, kiểm trục chia đều | Làm phiếu bài 1–3: bảng giá trị, vẽ hai đồ thị, đọc giao điểm |
| 35–42 | Conclusion | Mời học sinh giải 2x + 1 = −x + 4 trên bảng | Kiểm giao điểm (1; 3), nói ý nghĩa: sau 1 phút mỗi bình 3 lít |
| 42–45 | Conclusion | Thu phiếu ra cửa | Viết một câu về vai trò của a và một câu về b |

**Bước 5. Prompt `p-k20-cb` (tùy chọn).** Điền lớp, hai hàm số, bối cảnh. Tự giải lại giao điểm AI đưa ra; nếu AI mô tả "đồ thị đi qua…", thay tọa độ vào để kiểm.

**Bước 6. Storyboard video (khoảng 60 giây).** Quay màn hình Lab L13 và tay vẽ trên giấy, không quay học sinh.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Hai bình nước vẽ tay, 1 lít và 4 lít | "Bình A thêm 2 lít mỗi phút, bình B bớt 1 lít mỗi phút." |
| 2 | Lab: kéo a từ 2 xuống 0,5 | "Đổi a: đường quay quanh điểm (0; 1)." |
| 3 | Lab: kéo b từ 1 xuống −2 | "Đổi b: đường tịnh tiến, độ dốc giữ nguyên." |
| 4 | Giấy kẻ ô, hai đường cắt nhau | "Hai đường gặp nhau tại (1; 3)." |
| 5 | Phép tính 2x + 1 = −x + 4 | "Kiểm bằng tính: x = 1, y = 3. Sau 1 phút, mỗi bình 3 lít." |

## 6. Thực hành có hướng dẫn

GV tự làm trước:

1. Trên Lab L13, ghi lại điểm cắt hai trục của y = 2x + 1, y = −x + 4, y = 1,5x + 1.
2. Vẽ tay ba đồ thị ở Hình 1, so với hình.
3. Điền prompt `p-k20-cb` với *lop* = 8, *ham_so_mot* = y = 2x + 1, *ham_so_hai* = y = −x + 4, *boi_canh* = hai bình nước. Tự kiểm mọi đáp án AI gợi ý.

**Phiếu học tập – Hàm số bậc nhất** (in A4 tỉ lệ 100%; bản giấy dùng được khi không có màn hình)

Mã học sinh: `HS_DEMO_…`

Bài 1. Hoàn thành bảng giá trị:

| x | −2 | 0 | 1 | 2 |
|---|---|---|---|---|
| y = 2x + 1 | … | … | … | … |
| y = −x + 4 | … | … | … | … |

Bài 2. Vẽ hai đồ thị trên cùng lưới (x từ −4 đến 6, y từ −3 đến 6). Ghi tên mỗi đường.

Bài 3. Đọc giao điểm trên hình, rồi kiểm bằng cách giải 2x + 1 = −x + 4. Giải thích ý nghĩa trong tình huống hai bình nước.

Bài 4. Dự đoán, rồi kiểm trên lab hoặc bằng bảng giá trị: a) y = 0,5x + 1 so với y = 2x + 1? b) y = 2x − 2 so với y = 2x + 1?

Bài 5. Tìm điểm cắt trục hoành của y = 1,5x + 1.

Bài 6 (thử thách). Viết hàm số có đồ thị song song với y = 2x + 1 và đi qua (0; −2). Đồ thị đó cắt trục hoành tại đâu?

Phiếu ra cửa: "Hệ số a cho biết …; hệ số b cho biết …"

## 7. Kiểm tra sản phẩm

Đáp án:

| Bài | Đáp án |
|---|---|
| 1 | y = 2x + 1: −3; 1; 3; 5. y = −x + 4: 6; 4; 3; 2 |
| 2 | Hai đường như Hình 1: đường thứ nhất qua (0; 1), (1; 3); đường thứ hai qua (0; 4), (4; 0) |
| 3 | (1; 3); 3x = 3, x = 1, y = 3. Sau 1 phút, mỗi bình có 3 lít |
| 4 | a) Cùng qua (0; 1), thoải hơn. b) Song song, thấp hơn 3 đơn vị |
| 5 | 1,5x + 1 = 0 nên x = −2/3; điểm (−2/3; 0) |
| 6 | y = 2x − 2; cắt trục hoành tại (1; 0) |

Lỗi thường gặp và cách hỗ trợ:

- Nhầm a là điểm cắt trục tung: cho thay x = 0 vào công thức, hỏi "y bằng mấy?".
- Nghĩ đổi b làm đường dốc hơn: chiếu lab, giữ a, đổi b; đặt que tre song song.
- Sai dấu khi tính điểm cắt trục hoành (ghi (0,5; 0)): thay ngược x = 0,5 vào, thấy y = 2 ≠ 0.
- Trục chia không đều: cho đo 5 ô bằng thước.
- Đọc giao điểm bằng mắt rồi ghi (1; 3,5): yêu cầu thay vào cả hai hàm.
- Coi y = 3 là hàm bậc nhất: nhắc điều kiện a ≠ 0.

Checklist GV:

- [ ] Hình và lưới in đúng tỉ lệ, mỗi ô bằng nhau.
- [ ] Mọi tọa độ trên hình đã thay vào hàm số để kiểm.
- [ ] Các đường phân biệt bằng kiểu nét, không chỉ bằng màu.
- [ ] Đáp án giao điểm kiểm bằng phép tính, không chỉ đọc hình.
- [ ] Đầu ra AI (nếu có) đã tự giải lại.

Ca kiểm thử trên Lab L13 (phần Đồ thị hàm số):

| Đầu vào | Kết quả đúng |
|---|---|
| a = 2, b = 1 | Cắt Oy tại (0; 1), cắt Ox tại (−0,5; 0) |
| a = 1,5, b = 1 | Cắt Ox tại (−2/3; 0) |
| a = −1, b = 4 | Đi xuống; cắt Ox tại (4; 0) |
| a = 0, b = 3 | Song song trục hoành; không phải hàm bậc nhất |
| Bấm Làm lại | Trở về y = 2x + 1 |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: cước taxi giả lập 10 nghìn đồng mở cửa và 12 nghìn đồng mỗi km (y = 12x + 10). Học sinh nói a, b nghĩa là gì, so với hãng thứ hai 20 nghìn mở cửa, 10 nghìn mỗi km; tìm quãng đường hai hãng bằng tiền (12x + 10 = 10x + 20, x = 5 km, 70 nghìn đồng). Phần này vẽ trên giấy vì hệ số vượt khung −5 đến 5 của lab.

Không có điện hoặc máy chiếu: bỏ lab; mỗi nhóm đặt que tre lên lưới in, GV đọc lệnh "giữ b, tăng a", nhóm xoay que quanh điểm (0; b). Lớp nhiều trình độ: nhóm cần hỗ trợ chỉ làm bài 1, 2, 3 với bảng giá trị in sẵn hai cột; nhóm khá làm bài 6 và tự đặt bài cho bạn.

Nhận xét theo hướng giúp tiến bộ: "`HS_DEMO_09` đã vẽ đúng hai đồ thị. Lần sau em thay tọa độ giao điểm vào cả hai hàm để kiểm." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Toán:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng câu trả lời giả lập mục 1 | "Vì sao 13 em nói đường thứ hai dốc hơn?" |
| 4–12 | Mỗi GV mở Lab L13 phần Đồ thị hàm số, chạy 5 ca kiểm thử mục 7 | "a = 0 thì lab báo gì?" |
| 12–20 | TTCM làm mẫu một lượt "dự đoán → bấm → giải thích"; tổ đóng vai học sinh | "GV nên nói gì khi học sinh đoán sai?" |
| 20–26 | GV vẽ tay Hình 1 trên giấy kẻ ô, đổi cho bạn kiểm tọa độ | "Thay (1; 3) vào hai hàm được gì?" |
| 26–30 | Thống nhất phiếu dự giờ: quan sát số lượt học sinh dự đoán và giải thích | "Không đếm điều gì khi dự giờ?" |

Bản 15 phút: phút 0–12 và 26–30. Bản 45 phút: thêm 15 phút dùng prompt `p-k20-cb`, mỗi GV tự giải lại giao điểm trong đầu ra AI và sửa ít nhất một chỗ. Hoạt động đồng đẳng: dự giờ chéo, người dự ghi hai câu giải thích của học sinh về a và b. Hỗ trợ 1:1: GV chưa quen lab dùng que tre và lưới in; TTCM ngồi cạnh khi GV mở lab lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Hiểu vai trò hệ số a và b", không đo bằng số lần học sinh kéo thanh trượt.

Minh chứng nộp: **P5** – prompt `p-k20-cb` đã điền, đầu ra đã tự giải lại; **P7** – phiếu dự giờ có câu nói học sinh, ảnh phiếu ra cửa đã che tên.

Hành động tiếp theo: dùng cùng cách "dự đoán → thay hệ số → giải thích" cho bài toán thực tế ở tiết sau; tổ ghi số học sinh trả lời đúng câu khởi động ở đầu và cuối chủ đề.
