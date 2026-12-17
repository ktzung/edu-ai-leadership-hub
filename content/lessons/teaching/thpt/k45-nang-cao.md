---
id: kit-k45-nang-cao
kind: kit
code: K45
title: Dự án tưới nhỏ giọt mô hình cho vườn rau trường – đo lưu lượng, độ đồng đều và cải tiến an toàn
summary: "HS lớp 11 làm mô hình tưới nhỏ giọt bằng chai nhựa nhưng chỉ nhìn \"có nước nhỏ ra\" là coi như xong, không đo lưu lượng từng chậu, không thấy chậu gần nguồn bị úng, chậu xa bị thiếu. Kit hướng dẫn GV tổ chức dự án 90 phút: đo, tính độ đồng đều, thời gian tưới, cải tiến rồi đo lại, có quy tắc an toàn nước và điện."
levels: [THPT]
grades: ["11"]
subject: Công nghệ
topic: Dự án công nghệ định hướng nông nghiệp – mô hình tưới nhỏ giọt trọng lực cho 4 chậu rau, đo lưu lượng, tính độ đồng đều, cải tiến và lập hồ sơ kỹ thuật
pedagogicalProblem: "HS làm mô hình theo hướng dẫn trên mạng nhưng không đặt tiêu chí, không đo lưu lượng từng đầu nhỏ giọt, không tính được thời gian tưới và lượng nước, không nêu giả thiết của mô hình; dễ dùng điện lưới gần nước."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS đo lưu lượng 4 đầu nhỏ giọt trong 10 phút, tính đúng lưu lượng trung bình và độ đồng đều (nhỏ nhất chia trung bình)
  - HS tính thời gian để chậu xa nhất đủ 250 mL, lượng nước chậu gần nguồn nhận được và tổng nước dùng, nêu giả thiết lưu lượng không đổi
  - HS đề xuất ít nhất 2 cải tiến, đo lại, so sánh độ đồng đều và tổng nước trước – sau, tuân thủ đủ quy tắc an toàn
prerequisites:
  - HS đã làm quen quy trình thiết kế kỹ thuật (ví dụ kit K45 cơ bản)
  - GV lắp sẵn một mô hình mẫu và kiểm không rò nước; có cốc đong hoặc xi lanh nhựa không kim chia vạch 5 mL
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k45-nc]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Công nghệ (cấp THPT)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THPT, đọc cùng TT 89/2026
keywords: [tưới nhỏ giọt, dự án công nghệ, định hướng nông nghiệp, lưu lượng, độ đồng đều, vườn trường, mô hình trọng lực, chai nhựa tái sử dụng, công nghệ 11, an toàn điện nước, hồ sơ kỹ thuật, hướng nghiệp]
assessment:
  rubric:
    - criterion: Đo và tính toán
      levels:
        - "Chỉ ghi có nước hay không"
        - "Đo được nhưng tính sai trung bình hoặc độ đồng đều"
        - "Đo 4 chậu, tính đúng trung bình, độ đồng đều, thời gian tưới, tổng nước"
        - "Như mức 2, nêu giả thiết lưu lượng không đổi và đo lại khi bình còn nửa để kiểm"
    - criterion: Cải tiến có căn cứ
      levels:
        - "Thay đổi ngẫu nhiên, không đo lại"
        - "Có cải tiến nhưng không so sánh trước – sau"
        - "Có 2 cải tiến, đo lại, so độ đồng đều và tổng nước bằng số"
        - "Như mức 2, giải thích cơ chế (chênh cao, cấp nước hai đầu)"
    - criterion: An toàn và hồ sơ
      levels:
        - "Dùng điện lưới gần nước hoặc vật sắc không giám sát"
        - "An toàn nhưng hồ sơ thiếu sơ đồ hoặc số đo"
        - "Đủ quy tắc an toàn; hồ sơ có sơ đồ, tiêu chí, bảng đo, kết luận"
        - "Như mức 2, có kế hoạch vận hành, vệ sinh nước đọng sau buổi"
  questions:
    - q: "Đo trong 10 phút: 62, 55, 48, 35 mL. Độ đồng đều (nhỏ nhất chia trung bình) là bao nhiêu?"
      options: ["56%", "70%", "35%", "100%"]
      answer: 1
      explain: "Trung bình (62 + 55 + 48 + 35) : 4 = 50 mL. Độ đồng đều 35 : 50 = 70%. Con số 56% là 35 : 62, chia cho giá trị lớn nhất."
    - q: "Chậu xa nhất nhận 3,5 mL/phút, cần 250 mL. Cần tưới khoảng bao lâu (coi lưu lượng không đổi)?"
      options: ["50 phút", "Khoảng 72 phút", "250 phút"]
      answer: 1
      explain: "250 : 3,5 ≈ 71,4 phút, làm tròn lên 72 phút. Khi đó chậu gần nguồn (6,2 mL/phút) nhận khoảng 446 mL, gần gấp đôi nhu cầu."
    - q: Cách nào an toàn khi muốn thêm bơm nhỏ cho mô hình?
      options:
        - "Cắm bơm 220 V vào ổ điện cạnh chậu nước"
        - "Ưu tiên trọng lực; nếu cần bơm, dùng loại điện áp thấp từ pin, đặt xa nước, GV kiểm trước"
        - "Dùng dây điện nối tạm, quấn băng dính"
      answer: 1
      explain: "Nước và điện lưới gần nhau có nguy cơ điện giật. Mô hình trọng lực không cần điện; bơm điện áp thấp chỉ dùng khi GV kiểm."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Công nghệ THPT (định hướng nông nghiệp)
    name: null
    date: null
---

## 1. Vấn đề thực

Vườn rau của **Trường Minh Họa** (trường giả lập) có 4 chậu cải trồng thử ở hành lang. Kỳ nghỉ 5 ngày không ai tưới. Nhóm lớp 11B làm mô hình tưới nhỏ giọt: chai nhựa 1,5 L treo cao 60 cm, một ống mềm chạy qua 4 chậu, mỗi chậu một đầu nhỏ giọt. Nhóm thấy "nước nhỏ đều" và báo xong.

GV D cho đo bằng cốc đong trong 10 phút (dữ liệu giả lập):

| Chậu | Khoảng cách tới nguồn | Nước nhận trong 10 phút |
|---|---|---:|
| C1 | Gần nhất | 62 mL |
| C2 | | 55 mL |
| C3 | | 48 mL |
| C4 | Xa nhất | 35 mL |

Mỗi chậu cần khoảng 250 mL/ngày (giả định của bài). Nếu tưới đủ cho C4, C1 nhận gần gấp đôi, dễ úng rễ; nếu tưới theo C1, C4 thiếu nước. Lần trước một nhóm khác còn định dùng bơm cắm điện lưới đặt cạnh chậu nước. Nếu GV chỉ cho làm theo video hướng dẫn, HS có mô hình "chạy được" nhưng không biết nó chạy tốt đến đâu và không an toàn.

## 2. Hiểu bản chất

**Tưới nhỏ giọt** đưa nước chậm, trực tiếp vào gốc cây qua đầu nhỏ giọt, ít thất thoát hơn tưới phun. Trong mô hình trọng lực, nước chảy nhờ **chênh cao** giữa mặt nước trong bình và đầu nhỏ giọt. **Lưu lượng** là lượng nước chảy ra trong một đơn vị thời gian (mL/phút). **Độ đồng đều** trong bài này tính đơn giản bằng lưu lượng nhỏ nhất chia lưu lượng trung bình; đây là chỉ số của bài học, không phải tiêu chuẩn kỹ thuật.

Ẩn dụ: một vòi nước chia cho 4 cốc đặt dọc bàn dài. Cốc gần vòi đầy trước, cốc cuối bàn nhận ít hơn vì nước phải đi xa, mất áp dọc đường.

Ví dụ đúng: trung bình (62 + 55 + 48 + 35) : 4 = 50 mL/10 phút = 5 mL/phút; độ đồng đều 35 : 50 = 70%.

Phản ví dụ 1: lấy 35 : 62 ≈ 56% làm độ đồng đều. Phép chia đúng nhưng sai định nghĩa của bài (chia cho giá trị lớn nhất). Phản ví dụ 2: "tưới 50 phút là đủ vì trung bình 5 mL/phút". Trung bình che mất C4: trong 50 phút C4 chỉ nhận 175 mL.

**Giả thiết mô hình:** bài coi lưu lượng không đổi trong lần tưới. Thực tế, khi mực nước trong bình hạ xuống, chênh cao giảm và lưu lượng giảm dần. Kết quả tính là ước lượng; nhóm khá đo lại khi bình còn nửa để thấy chênh lệch.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Lưu lượng | mL nước chảy ra mỗi phút | Tổng lượng nước |
| Độ đồng đều | Nhỏ nhất : trung bình | Lớn nhất : nhỏ nhất |
| Chênh cao | Độ cao mặt nước trong bình so với đầu nhỏ giọt | Chiều cao chai |
| Giả thiết | Điều mô hình coi là đúng để tính | Kết quả đo |

**Yêu cầu cần đạt** bài hướng tới: HS vận dụng quy trình thiết kế kỹ thuật vào một dự án công nghệ gắn với sản xuất nông nghiệp, đo đạc và đánh giá được sản phẩm, đề xuất cải tiến, thực hiện an toàn lao động và tìm hiểu nghề liên quan (cách diễn đạt của nhóm biên soạn). GV đối chiếu nguyên văn yêu cầu cần đạt môn Công nghệ lớp 11 theo định hướng trường đang dạy trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã yêu cầu cần đạt.

| Bước 4C | Nội dung | Minh chứng HS hiểu |
|---|---|---|
| Context – Bối cảnh | 4 chậu rau, nghỉ 5 ngày, không điện lưới ở hành lang | Nêu nhu cầu 250 mL/chậu/ngày, ràng buộc |
| Challenge – Thử thách | "Mỗi chậu đủ nước, không úng, ít tốn nước, không dùng điện lưới" | Dự đoán chậu nào thiếu |
| Concept – Khái niệm | Lưu lượng, độ đồng đều, chênh cao, giả thiết, an toàn | Bảng đo và phép tính đúng |
| Conclusion – Kết luận | Đo – tính – cải tiến – đo lại; hồ sơ kỹ thuật | So sánh trước – sau bằng số |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy làm đồ chơi tưới cây. Bài dạy HS làm một hệ thống kỹ thuật thật nhỏ: đặt yêu cầu bằng số, đo, phát hiện chỗ chưa đều, cải tiến có căn cứ và làm việc an toàn; đồng thời giới thiệu công việc của kỹ thuật viên nông nghiệp, thủy lợi. Dấu hiệu GV làm đúng: mỗi nhóm có cốc đong và bảng đo; HS tính và so sánh trước – sau; không có ổ điện gần nước; nước đọng được đổ sau buổi. Dấu hiệu chưa đúng: chấm theo mô hình đẹp, không có số đo, dùng điện lưới, dùng kim tiêm hoặc vật sắc không giám sát, hoặc dùng phân bón, thuốc bảo vệ thực vật trong mô hình.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Độ đồng đều của nhóm tăng từ bao nhiêu lên bao nhiêu, nhờ thay đổi gì?"
2. "Nhóm nào nêu được giả thiết của phép tính thời gian tưới?"
3. "Quy tắc an toàn điện, nước, vật sắc được kiểm ra sao?"

## 3. Quan sát trực quan

Quan sát: chậu nào gần bình nhất? Cột gạch chéo (trước cải tiến) và cột đặc (sau cải tiến) của C4 chênh nhau bao nhiêu? Đường đứt là trung bình trước cải tiến.

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k45nc-fig1-t k45nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k45nc-fig1-t">Sơ đồ mô hình tưới nhỏ giọt và lưu lượng 4 chậu trước, sau cải tiến</title>
  <desc id="k45nc-fig1-d">Bên trái: bình nước treo cao 60 cm, ống chính chạy ngang qua 4 nhánh xuống chậu C1 đến C4, C1 gần bình nhất. Bên phải: biểu đồ cột, mỗi chậu hai cột. Trước cải tiến, gạch chéo: C1 62, C2 55, C3 48, C4 35 mL trong 10 phút, trung bình 50. Sau cải tiến, tô đặc: C1 52, C2 50, C3 49, C4 47 mL.</desc>
  <defs><pattern id="k45nc-fig1-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fde7c8"/><line x1="0" y1="0" x2="0" y2="6" stroke="#7a3e00" stroke-width="2"/></pattern></defs>
  <style>.k45nc-fig1-l{stroke:#1f3a5f;stroke-width:4;fill:none}.k45nc-fig1-n{font:12px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.k45nc-fig1-b{font:700 13px system-ui,sans-serif;fill:#10233f}</style>
  <rect x="40" y="40" width="50" height="80" fill="#dbe9f6" stroke="#10233f" stroke-width="2"/><text x="65" y="34" class="k45nc-fig1-n">Bình 1,5 L</text>
  <line x1="20" y1="120" x2="20" y2="215" stroke="#10233f" stroke-dasharray="4 3"/><text x="24" y="170" class="k45nc-fig1-b">60 cm</text>
  <path d="M65 120 V200 H340" class="k45nc-fig1-l"/>
  <path d="M120 200 V218 M190 200 V218 M260 200 V218 M330 200 V218" class="k45nc-fig1-l"/>
  <g fill="#fff" stroke="#10233f" stroke-width="2"><rect x="98" y="228" width="44" height="34"/><rect x="168" y="228" width="44" height="34"/><rect x="238" y="228" width="44" height="34"/><rect x="308" y="228" width="44" height="34"/></g>
  <g class="k45nc-fig1-n"><text x="120" y="250">C1</text><text x="190" y="250">C2</text><text x="260" y="250">C3</text><text x="330" y="250">C4</text><text x="225" y="284">gần bình → xa bình</text></g>
  <line x1="410" y1="260" x2="710" y2="260" stroke="#10233f"/>
  <line x1="410" y1="160" x2="710" y2="160" stroke="#10233f" stroke-dasharray="6 4"/><text x="690" y="154" class="k45nc-fig1-n">TB 50</text>
  <rect x="430" y="136" width="22" height="124" fill="url(#k45nc-fig1-h)" stroke="#7a3e00"/><rect x="454" y="156" width="22" height="104" fill="#1f3a5f"/>
  <rect x="500" y="150" width="22" height="110" fill="url(#k45nc-fig1-h)" stroke="#7a3e00"/><rect x="524" y="160" width="22" height="100" fill="#1f3a5f"/>
  <rect x="570" y="164" width="22" height="96" fill="url(#k45nc-fig1-h)" stroke="#7a3e00"/><rect x="594" y="162" width="22" height="98" fill="#1f3a5f"/>
  <rect x="640" y="190" width="22" height="70" fill="url(#k45nc-fig1-h)" stroke="#7a3e00"/><rect x="664" y="166" width="22" height="94" fill="#1f3a5f"/>
  <g class="k45nc-fig1-n"><text x="441" y="130">62</text><text x="465" y="150">52</text><text x="511" y="144">55</text><text x="535" y="154">50</text><text x="581" y="158">48</text><text x="605" y="156">49</text><text x="651" y="184">35</text><text x="675" y="160">47</text><text x="453" y="276">C1</text><text x="523" y="276">C2</text><text x="593" y="276">C3</text><text x="663" y="276">C4</text></g>
  <rect x="420" y="20" width="16" height="12" fill="url(#k45nc-fig1-h)" stroke="#7a3e00"/><text x="442" y="31" class="k45nc-fig1-b">Trước</text><rect x="500" y="20" width="16" height="12" fill="#1f3a5f"/><text x="522" y="31" class="k45nc-fig1-b">Sau (mL/10 phút)</text>
</svg>
<figcaption>Hình 1. Sơ đồ mô hình và lưu lượng đo trong 10 phút trước, sau cải tiến (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Cột trước và sau khác nhau bằng gạch chéo và tô đặc, in đen trắng vẫn phân biệt. Hỏi: "Vì sao C4 thấp nhất trước cải tiến?" và "Sau cải tiến, cột nào còn dưới đường trung bình cũ?"

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: mô hình trọng lực, cốc đong | Lắp, đo, tính tay, vẽ biểu đồ trên giấy | Chai, ống tái sử dụng; không cần điện | Đo mất thời gian | **Mặc định** |
| AI chat (cho GV) | Prompt `p-k45-nc` tạo bộ số đo luyện tập, câu hỏi | Tùy dịch vụ, kiểm tra trang chính thức | Hay tính sai, gợi ý bơm điện lưới | Cần thêm dữ liệu luyện |
| AI Agent | Không cần cho bài này | — | — | — |
| Nền tảng sẵn có: bảng tính, bộ tưới nhỏ giọt mini bán sẵn | Tính trung bình, độ đồng đều, biểu đồ; dùng đầu nhỏ giọt có kẹp chỉnh | Bảng tính có sẵn; giá bộ tưới kiểm tra tại thời điểm mua | Bộ bán sẵn tốn tiền | Trường muốn dùng lâu dài ở vườn |

HS không cần AI trong tiết. Bài đo bằng dụng cụ thật, AI không thay số đo.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (GV, trước 2 ngày).** Mỗi nhóm: chai nhựa 1,5 L, 2 m ống mềm, 4 đầu nhỏ giọt (hoặc lỗ dùi sẵn trên ống, có tăm để chỉnh), 4 cốc nhựa đặt dưới đầu nhỏ giọt thay chậu khi đo, cốc đong hoặc xi lanh nhựa không kim chia vạch 5 mL, đồng hồ, giá treo cao 60 cm và 90 cm. GV tự đục lỗ chai và ống; HS không dùng dùi, kim, dao.
- Lỗi thường gặp: chỗ nối ống rò nước, số đo thấp giả. Cách sửa: quấn băng tan hoặc thít dây, thử 2 phút trước khi đo.

**Bước 2. Quy tắc an toàn (đọc to, dán lên bàn).**
- Không dùng thiết bị cắm điện lưới gần nước. Nếu thử bơm, chỉ dùng bơm điện áp thấp từ pin, đặt xa nước, GV kiểm trước.
- Lau sàn ướt ngay, chống trượt ngã. Không đứng lên ghế để treo bình; GV treo.
- Không dùng phân bón, thuốc bảo vệ thực vật trong mô hình. Rửa tay sau khi chạm đất.
- Cuối buổi đổ hết nước đọng trong chai, cốc để tránh muỗi.

**Bước 3. Đo lần 1.** Đổ đầy bình, mở nước, chờ 1 phút cho ổn định, đặt cốc, bấm giờ 10 phút, đọc vạch từng cốc. Ghi vào phiếu.
- Lỗi thường gặp: đọc vạch nghiêng mắt, sai 5–10 mL. Cách sửa: đặt cốc trên mặt phẳng, mắt ngang vạch.

**Bước 4. Tính.** Trung bình, độ đồng đều, thời gian để chậu thấp nhất đủ 250 mL, lượng nước chậu cao nhất nhận khi đó, tổng nước dùng. Dùng bảng tính nếu có: `=AVERAGE(B2:B5)`, `=MIN(B2:B5)/AVERAGE(B2:B5)`.

**Bước 5. Cải tiến và đo lần 2.** Gợi ý: nâng bình lên 90 cm; nối thêm ống từ bình tới đầu cuối để cấp nước hai đầu; chỉnh tăm ở đầu C1. Mỗi nhóm thay **một hoặc hai** yếu tố, ghi lại, đo như Bước 3.
- Lỗi thường gặp: thay nhiều thứ một lúc, không biết thay đổi nào có tác dụng. Cách sửa: ghi bảng "thay gì – dự đoán – kết quả".

**Bước 6. Dùng prompt `p-k45-nc` (tùy chọn, cho GV).** Tạo bộ số đo luyện tập khác. Tính lại mọi phép tính; xóa mọi gợi ý dùng điện lưới, kim tiêm, hóa chất.

**Bước 7. Tiến trình 90 phút (2 tiết).**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–8 | Context | Nêu tình huống vườn, nhu cầu 250 mL/chậu/ngày | Ghi ràng buộc |
| 8–14 | Challenge | "Chậu nào sẽ thiếu? Vì sao?" | Dự đoán, giải thích |
| 14–20 | Concept | Đọc quy tắc an toàn, kiểm bàn | Ký nhận quy tắc |
| 20–35 | Concept | Hướng dẫn đo lần 1 | Đo 10 phút, ghi số |
| 35–48 | Concept | Hướng dẫn tính, chiếu Hình 1 | Bài 1–2 |
| 48–68 | Luyện tập | Duyệt đề xuất cải tiến từng nhóm | Cải tiến, đo lần 2 |
| 68–80 | Luyện tập | Hỏi "thay đổi nào có tác dụng?" | Bài 3, vẽ biểu đồ trước – sau |
| 80–90 | Conclusion | Hai nhóm trình bày; dọn nước đọng | Hồ sơ 1 trang, phiếu ra cửa |

**Storyboard video (khoảng 75 giây, 5 khung)**; quay tay và mô hình, không quay mặt HS, phụ đề chữ to.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Bình treo 60 cm, 4 cốc | "Mỗi chậu cần 250 mL mỗi ngày." |
| 2 | Đọc vạch 4 cốc | "Đo 10 phút: 62, 55, 48, 35 mL." |
| 3 | Viết 35 : 50 = 70% | "Độ đồng đều 70%. Chậu cuối thiếu nước." |
| 4 | Nâng bình 90 cm, nối ống hai đầu | "Thay một yếu tố, đo lại." |
| 5 | Biểu đồ trước – sau, đổ nước đọng | "95%. Dọn nước đọng sau buổi." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: lắp mô hình mẫu, đo 2 lần; điền prompt `p-k45-nc` với *lop* = 11, *so_chau* = 4, *nhu_cau_nuoc* = "250 mL/chậu/ngày", *rang_buoc* = "không điện lưới, vật liệu tái sử dụng"; tính lại bộ số AI đưa ra.

**Phiếu học tập – Dự án tưới nhỏ giọt** (in A4, dùng được khi không có màn hình; dữ liệu giả lập)

Nhóm: …… – Thành viên: `HS_DEMO_…`

Tiêu chí của dự án: mỗi chậu 250 ± 25 mL/ngày; độ đồng đều ≥ 90%; không dùng điện lưới; chi phí ≤ 50.000 đ; tổng nước một lần tưới ≤ 1,2 L.

| Chậu | Lần 1 (mL/10 phút) | Lần 2 (mL/10 phút) |
|---|---:|---:|
| C1 | 62 | 52 |
| C2 | 55 | 50 |
| C3 | 48 | 49 |
| C4 | 35 | 47 |

Bài 1. Lần 1: tính lưu lượng trung bình (mL/10 phút và mL/phút) và độ đồng đều.

Bài 2. Lần 1: cần tưới bao lâu để C4 đủ 250 mL? Khi đó C1 nhận bao nhiêu mL? Tổng nước dùng bao nhiêu? Giả thiết của phép tính là gì?

Bài 3. Lần 2 (sau khi nâng bình 90 cm và cấp nước hai đầu): tính lại như bài 1, 2. Dự án đạt những tiêu chí nào? Tiết kiệm được bao nhiêu nước so với lần 1?

Bài 4. Tình huống: nhóm bạn đặt ổ cắm kéo dài cạnh chậu nước để cắm bơm. Nêu nguy cơ và cách làm đúng.

Bài 5. Vẽ sơ đồ hệ thống của nhóm, ghi chênh cao, vị trí chậu, chỗ đã cải tiến.

Phiếu ra cửa: "Nếu chỉ nhìn 'nước có nhỏ ra', em sẽ bỏ sót ……"

## 7. Kiểm tra sản phẩm

Đáp án (đã tính lại bằng tay):

| Bài | Đáp án |
|---|---|
| 1 | TB 200 : 4 = 50 mL/10 phút = 5 mL/phút; đồng đều 35 : 50 = 70% |
| 2 | 250 : 3,5 ≈ 71,4 → 72 phút; C1: 6,2 × 72 ≈ 446 mL; tổng 20 mL/phút × 72 = 1.440 mL. Giả thiết: lưu lượng không đổi khi mực nước hạ |
| 3 | TB 198 : 4 = 49,5 mL/10 phút; đồng đều 47 : 49,5 ≈ 95%; 250 : 4,7 ≈ 53,2 → 54 phút; C1: 5,2 × 54 ≈ 281 mL; tổng 19,8 × 54 ≈ 1.069 mL. Đạt đồng đều ≥ 90% và tổng nước ≤ 1,2 L; C1 vượt 275 mL nên chưa đạt 250 ± 25 – cần chỉnh tăm ở C1. Tiết kiệm 1.440 − 1.069 = 371 mL (≈ 26%) |
| 4 | Nguy cơ điện giật khi nước bắn vào ổ cắm. Dùng trọng lực; nếu cần bơm thì điện áp thấp từ pin, đặt xa nước, GV kiểm |
| 5 | Sơ đồ có bình, chênh cao, ống chính, 4 nhánh, ghi rõ ống cấp hai đầu |

Bài 3 cho thấy cải tiến chưa xong: còn một tiêu chí chưa đạt. Đây là chỗ HS thấy vòng lặp "đo – sửa – đo".

Lỗi thường gặp và cách hỗ trợ:

- Chia cho giá trị lớn nhất: đọc lại định nghĩa trong phiếu.
- Tính thời gian theo trung bình: hỏi "trong 50 phút C4 nhận bao nhiêu?" (175 mL).
- Làm tròn 71,4 xuống 71 phút: hỏi "71 phút C4 đã đủ 250 mL chưa?" (248,5 mL).
- Quên giả thiết: hỏi "khi bình còn nửa, nước chảy nhanh hơn hay chậm hơn?".

Checklist sản phẩm:

- [ ] Bảng đo 2 lần, mỗi lần 10 phút, đọc vạch đúng cách.
- [ ] Phép tính trung bình, đồng đều, thời gian, tổng nước có ghi phép tính và giả thiết.
- [ ] Cải tiến ghi "thay gì – dự đoán – kết quả".
- [ ] Không điện lưới, không vật sắc trong tay HS, nước đọng đã đổ.
- [ ] Hồ sơ 1 trang: sơ đồ, tiêu chí, bảng đo, kết luận đạt hoặc chưa đạt.

Ca kiểm thử nhanh (số đo → kết luận):

| Số đo 10 phút | Kết luận |
|---|---|
| 50, 50, 50, 50 | Đồng đều 100%; 50 phút cho 250 mL |
| 62, 55, 48, 35 | 70%, không đạt |
| 52, 50, 49, 47 | ≈ 95%, đạt đồng đều |
| 0 ở một chậu | Tắc đầu nhỏ giọt, kiểm tra trước khi tính |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: vườn trường mở rộng 8 chậu xếp hai hàng. HS dự đoán độ đồng đều thay đổi thế nào nếu giữ một ống chính, đề xuất bố trí ống vòng hoặc hai nhánh, đo và so sánh. Phương án định hướng công nghiệp: nhóm thích kỹ thuật cơ khí làm mô hình băng chuyền phân loại vật theo kích thước bằng bìa và con lăn, cùng quy trình đặt tiêu chí – đo – cải tiến. Giới thiệu nghề: kỹ thuật viên nông nghiệp, thủy lợi; HS tự tìm hiểu từ nguồn hướng nghiệp nhà trường cung cấp.

Thiếu dụng cụ hoặc không có máy chiếu: dùng bản in Hình 1 và bộ số đo giả lập trong phiếu; nếu thiếu cốc đong, dùng chai nhỏ đã đánh dấu vạch 50 mL bằng xi lanh không kim. Đánh giá HS THPT thực hiện theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm. AI không chấm sản phẩm. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Công nghệ (GV tự lắp, tự đo, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng đo giả lập mục 1, đọc quy tắc an toàn | "Vì sao 'nước có nhỏ ra' chưa đủ?" |
| 5–17 | Cặp GV lắp mô hình mẫu, đo 5 phút (rút gọn) | "Đọc vạch thế nào cho đúng?" |
| 17–27 | Từng GV làm bài 1–2 với số liệu phiếu | "Vì sao làm tròn lên 72 phút?" |
| 27–37 | Nâng bình, đo lại, làm bài 3 | "Tiêu chí nào vẫn chưa đạt?" |
| 37–41 | Đọc đầu ra minh họa của `p-k45-nc`, gạch gợi ý không an toàn | "Gợi ý nào phải xóa?" |
| 41–45 | Thống nhất dự giờ: quan sát bảng đo, an toàn, dọn nước đọng | "Không chấm theo điều gì?" |

Bản 15 phút: phút 0–5, làm bài 1–2 với số liệu phiếu trong 7 phút, chốt 3 phút; GV về tự lắp và đo. Đồng đẳng: người dự ghi câu HS nói có chữ "đo", "đồng đều", "giả thiết". Hỗ trợ 1:1: GV chưa tự tin lắp ống làm cùng TTCM mô hình mẫu; GV tự cầm cốc đọc vạch lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Cải tiến có căn cứ", không chấm theo độ đẹp của mô hình.

Minh chứng nộp: **P5** – prompt `p-k45-nc` đã điền và bộ số AI tạo mà GV đã tính lại; **P7** – phiếu dự giờ, ảnh bảng đo và hồ sơ 1 trang của nhóm (không có mặt HS).

Hành động tiếp theo: nhóm chỉnh C1, đo lại lần 3; nếu đạt đủ tiêu chí, nhà trường cân nhắc thử ở vườn thật dưới sự giám sát của GV; tổ ghi số nhóm có số đo và phép tính đúng ở đầu và cuối dự án.
