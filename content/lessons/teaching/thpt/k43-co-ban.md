---
id: kit-k43-co-ban
kind: kit
code: K43
title: Ngân sách cá nhân giả định – lập kế hoạch thu, chi, tiết kiệm và tính đúng tỉ lệ
summary: "HS lớp 10 lập được bảng ngân sách nhưng hay cộng sai, tính tỉ lệ tiết kiệm trên tổng chi và không so kế hoạch với thực tế. Kit dùng ngân sách giả định của HS_DEMO_07, phiếu in và bảng tính để HS tự tìm vì sao \"kế hoạch dư tiền mà cuối tháng hết tiền\"."
levels: [THPT]
grades: ["10"]
subject: Giáo dục kinh tế và pháp luật
topic: Lập kế hoạch tài chính cá nhân – thu, chi thiết yếu, chi mong muốn, tiết kiệm, so sánh kế hoạch với thực tế
pedagogicalProblem: "HS chép được các bước lập kế hoạch tài chính nhưng không tính đúng: chia tiết kiệm cho tổng chi thay vì tổng thu, quên khoản phát sinh, coi tiết kiệm là phần còn thừa cuối tháng và không đối chiếu sổ chi thực tế với kế hoạch."
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - HS tính đúng tổng thu, tổng chi, số dư và tỉ lệ tiết kiệm trên tổng thu của một ngân sách giả định 8 khoản
  - HS phân loại các khoản thành chi thiết yếu và chi mong muốn, giải thích được ít nhất một khoản có thể xếp theo hai cách
  - HS so sánh kế hoạch với sổ chi thực tế, chỉ ra khoản gây thâm hụt và đề xuất kế hoạch tháng sau cân đối, có tiết kiệm và dự phòng
prerequisites:
  - HS cộng, trừ, tính phần trăm với số tròn nghìn
  - GV in phiếu học tập mục 6; có máy tính cầm tay hoặc bảng tính nếu dùng phòng máy
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k43-cb]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Giáo dục kinh tế và pháp luật
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THPT, đọc cùng TT 89/2026
keywords: [ngân sách cá nhân, kế hoạch tài chính cá nhân, thu chi, tiết kiệm, tỉ lệ tiết kiệm, chi thiết yếu, chi mong muốn, quỹ dự phòng, GDKT&PL 10, giáo dục kinh tế và pháp luật, bảng tính, SUMIF]
assessment:
  rubric:
    - criterion: Tính toán ngân sách
      levels:
        - "Cộng sai tổng hoặc không tính số dư"
        - "Tổng thu, tổng chi đúng nhưng tỉ lệ tiết kiệm chia cho tổng chi"
        - "Tổng, số dư và tỉ lệ trên tổng thu đều đúng, có ghi phép tính"
        - "Như mức 2, tự kiểm bằng cách cộng lại các nhóm bằng tổng thu"
    - criterion: Đối chiếu kế hoạch và thực tế
      levels:
        - "Không so sánh, chỉ chép sổ chi"
        - "Thấy tổng chi vượt nhưng không chỉ ra khoản nào"
        - "Tính chênh lệch từng khoản, nêu đúng 3 khoản gây thâm hụt 25.000 đ"
        - "Như mức 2, đề xuất kế hoạch tháng sau cân đối có tiết kiệm trước và dự phòng"
    - criterion: Tổ chức tiết học theo 4C
      levels:
        - "GV đọc các bước lập kế hoạch cho HS chép"
        - "Có ngân sách giả định nhưng GV tự trả lời câu hỏi thử thách"
        - "HS dự đoán vì sao hết tiền, tự tính trên phiếu rồi đối chiếu"
        - "Như mức 2, không hỏi tiền thật của gia đình HS, dùng phiếu ra cửa để phân nhóm tiết sau"
  questions:
    - q: Thu 1.000.000 đ, chi 900.000 đ. Tỉ lệ tiết kiệm đúng là bao nhiêu?
      options: ["10%", "11,1%", "90%", "100.000%"]
      answer: 0
      explain: "Tỉ lệ tiết kiệm tính trên tổng thu: 100.000 : 1.000.000 = 10%. Con số 11,1% là chia cho tổng chi, sai mẫu số."
    - q: Kế hoạch dư 100.000 đ nhưng sổ chi thực tế là 1.025.000 đ với tổng thu 1.000.000 đ. Kết luận nào đúng?
      options:
        - "Vẫn tiết kiệm được 100.000 đ vì kế hoạch đã ghi"
        - "Thâm hụt 25.000 đ; cần tìm khoản vượt và khoản phát sinh"
        - "Thâm hụt 125.000 đ"
      answer: 1
      explain: "Số dư thực tế = 1.000.000 − 1.025.000 = −25.000 đ. Con số 125.000 đ là tổng chênh lệch chi so với kế hoạch, không phải số dư."
    - q: Cách nào giúp đạt mục tiêu tiết kiệm ổn định hơn?
      options:
        - "Chi trước, cuối tháng còn bao nhiêu thì để dành"
        - "Ngày nhận tiền, để riêng khoản tiết kiệm đã định rồi mới chi"
        - "Không ghi sổ chi để đỡ mất thời gian"
      answer: 1
      explain: "Để riêng tiết kiệm trước giúp khoản này không bị các khoản phát sinh ăn mất. Ghi sổ chi là cách duy nhất để biết kế hoạch lệch ở đâu."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Giáo dục kinh tế và pháp luật THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 10C của **Trường Minh Họa** (trường giả lập) học lập kế hoạch tài chính cá nhân. GV B phát cùng một ngân sách giả định của `HS_DEMO_07`: mỗi tháng có 1.000.000 đ, muốn mua bộ sách 450.000 đ sau 3 tháng. Kế hoạch tháng 9 chi 900.000 đ, dư 100.000 đ. Cuối tháng bạn ấy hết tiền, phải vay 25.000 đ.

GV hỏi: "Tỉ lệ tiết kiệm là bao nhiêu? Vì sao kế hoạch dư mà thực tế thiếu?". Kết quả bảng con (dữ liệu giả lập, 36 HS):

| Câu trả lời về tỉ lệ tiết kiệm | Số HS | Cách tính HS nêu |
|---|---:|---|
| 10% | 12 | 100.000 chia 1.000.000 |
| 11,1% | 9 | 100.000 chia 900.000 |
| 100.000 đ (không ra tỉ lệ) | 8 | "Tiết kiệm là số tiền còn lại" |
| Khác hoặc bỏ trống | 7 | Cộng sai tổng chi |

Với câu "vì sao thiếu tiền", 20 em trả lời "do tiêu hoang", không em nào chỉ ra khoản cụ thể. Nếu GV chỉ giảng các bước lập kế hoạch rồi cho chép, HS vẫn tính sai mẫu số, không biết đối chiếu sổ chi và coi tiết kiệm là "phần thừa nếu có". Rủi ro khác: bắt HS kê thu nhập thật của gia đình làm em có hoàn cảnh khó khăn ngại và lộ thông tin riêng. Bài chỉ dùng ngân sách giả định.

## 2. Hiểu bản chất

**Ngân sách cá nhân** là bảng dự kiến một tháng: tiền vào (**thu**), định tiêu gì (**chi**), để riêng bao nhiêu (**tiết kiệm**). **Sổ chi** ghi những gì đã tiêu thật. Đặt hai bảng cạnh nhau mới thấy lệch ở đâu.

Ẩn dụ: ngân sách là bản đồ vẽ trước chuyến đi, sổ chi là vết bánh xe đã đi. Không nhìn vết đường thì không biết lạc từ ngã rẽ nào.

Ba phép tính cốt lõi:

- Số dư = tổng thu − tổng chi.
- Tỉ lệ tiết kiệm = tiền tiết kiệm : **tổng thu** × 100%.
- Chênh lệch từng khoản = thực tế − kế hoạch (dương là vượt, âm là tiêu ít hơn dự kiến).

Ví dụ đúng: tiết kiệm 100.000 : 1.000.000 = 10%. Kiểm: 590.000 (thiết yếu) + 310.000 (mong muốn) + 100.000 = 1.000.000 đ.

Phản ví dụ 1: 100.000 : 900.000 ≈ 11,1%. Phép chia đúng nhưng sai mẫu số; con số này là "tiết kiệm bằng bao nhiêu phần trăm số đã chi". Phản ví dụ 2: "tiết kiệm là số còn lại cuối tháng". Theo cách này, tháng 9 tiết kiệm 0 đ và còn thâm hụt, vì khoản phát sinh đã ăn hết phần để dành.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Chi thiết yếu | Cần cho học tập, sinh hoạt cơ bản | Mọi khoản "em thấy cần" |
| Chi mong muốn | Giảm được mà không ảnh hưởng việc học | Khoản "lãng phí" |
| Tiết kiệm | Khoản để riêng có chủ đích | Số dư cuối tháng |
| Quỹ dự phòng | Khoản nhỏ cho việc bất ngờ | Tiết kiệm cho mục tiêu |
| Thâm hụt | Chi thực tế lớn hơn thu | Chênh lệch chi so với kế hoạch |

Gói data là thiết yếu nếu chủ yếu dùng học trực tuyến, là mong muốn nếu chủ yếu giải trí. GV chấp nhận cả hai khi HS nêu lý do và tính lại đúng.

**Yêu cầu cần đạt** bài hướng tới: HS lập được kế hoạch tài chính cá nhân đơn giản, tính được thu, chi, tiết kiệm và điều chỉnh kế hoạch theo thực tế (cách diễn đạt của nhóm biên soạn). GV đối chiếu nguyên văn yêu cầu cần đạt môn Giáo dục kinh tế và pháp luật lớp 10 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C của tiết:

| Bước | Nội dung | Minh chứng HS hiểu |
|---|---|---|
| Context – Bối cảnh | 1.000.000 đ/tháng, mục tiêu bộ sách 450.000 đ sau 3 tháng | Nêu lại thu, mục tiêu |
| Challenge – Thử thách | "Kế hoạch dư 100.000 đ, vì sao cuối tháng thiếu 25.000 đ?" | Dự đoán trên bảng con |
| Concept – Khái niệm | Số dư, tỉ lệ trên tổng thu, chênh lệch, thiết yếu – mong muốn | Bài 1–3 đúng, có phép tính |
| Conclusion – Kết luận | Tiết kiệm trước rồi mới chi; ghi sổ, so với kế hoạch | Kế hoạch tháng 10 cân đối |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy "tiêu ít là tốt". Bài dạy HS đo được tiền đi đâu, thấy lệch giữa dự định và thực tế, rồi sửa kế hoạch bằng con số. Dấu hiệu GV làm đúng: cả lớp dùng ngân sách giả định; HS tự tính, viết phép tính, chỉ ra khoản vượt; GV đưa phản ví dụ chia sai mẫu số. Dấu hiệu chưa đúng: hỏi thu nhập thật của gia đình, đọc định nghĩa cho chép, phê phán khoản "mong muốn" là hư, hoặc dùng AI "tư vấn tài chính" cho từng HS.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Bao nhiêu em chia cho tổng chi, em nào tự phát hiện ra?"
2. "Em nào chỉ ra đủ ba khoản gây thâm hụt?"
3. "Làm sao để HS không phải công khai hoàn cảnh gia đình?"

## 3. Quan sát trực quan

Quan sát: hai thanh dài bằng nhau không? Thanh nào vượt qua vạch đứt "Tổng thu"? Phần chấm (tiết kiệm) trên thanh thực tế đi đâu? Phần gạch chéo (mong muốn) dài thêm bao nhiêu?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k43cb-fig1-t k43cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k43cb-fig1-t">Ngân sách tháng 9 của HS_DEMO_07: kế hoạch so với thực tế</title>
  <desc id="k43cb-fig1-d">Hai thanh ngang cùng tỉ lệ. Kế hoạch: thiết yếu 590.000 đ, mong muốn 310.000 đ, tiết kiệm 100.000 đ, dừng đúng vạch tổng thu 1.000.000 đ. Thực tế: thiết yếu 645.000 đ (có sửa xe 40.000 đ), mong muốn 380.000 đ, tổng 1.025.000 đ, vượt vạch 25.000 đ, không còn tiết kiệm.</desc>
  <defs><pattern id="k43cb-fig1-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#fde7c8"/><line x1="0" y1="0" x2="0" y2="7" stroke="#7a3e00" stroke-width="2"/></pattern><pattern id="k43cb-fig1-p" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e3f4e8"/><circle cx="4" cy="4" r="1.8" fill="#1d6b3a"/></pattern></defs>
  <style>.k43cb-fig1-n{font:13px system-ui,sans-serif;fill:#10233f}.k43cb-fig1-b{font:700 14px system-ui,sans-serif;fill:#10233f}.k43cb-fig1-s{font:12px system-ui,sans-serif;fill:#334}</style>
  <text x="10" y="96" class="k43cb-fig1-b">Kế hoạch</text>
  <rect x="150" y="70" width="295" height="40" fill="#1f3a5f"/>
  <rect x="445" y="70" width="155" height="40" fill="url(#k43cb-fig1-h)" stroke="#7a3e00"/>
  <rect x="600" y="70" width="50" height="40" fill="url(#k43cb-fig1-p)" stroke="#1d6b3a"/>
  <text x="155" y="128" class="k43cb-fig1-s">Thiết yếu 590.000</text><text x="450" y="128" class="k43cb-fig1-s">Mong muốn 310.000</text><text x="590" y="62" class="k43cb-fig1-s">Tiết kiệm 100.000</text>
  <text x="10" y="196" class="k43cb-fig1-b">Thực tế</text>
  <rect x="150" y="170" width="322.5" height="40" fill="#1f3a5f"/>
  <rect x="472.5" y="170" width="190" height="40" fill="url(#k43cb-fig1-h)" stroke="#7a3e00"/>
  <text x="155" y="228" class="k43cb-fig1-s">Thiết yếu 645.000 (có sửa xe 40.000)</text><text x="477" y="228" class="k43cb-fig1-s">Mong muốn 380.000</text>
  <line x1="650" y1="40" x2="650" y2="240" stroke="#b00020" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="560" y="34" class="k43cb-fig1-n">Tổng thu 1.000.000 đ</text>
  <text x="600" y="258" class="k43cb-fig1-n">vượt 25.000 đ →</text>
  <rect x="150" y="270" width="18" height="14" fill="#1f3a5f"/><text x="174" y="282" class="k43cb-fig1-s">Thiết yếu (tô đặc)</text>
  <rect x="300" y="270" width="18" height="14" fill="url(#k43cb-fig1-h)" stroke="#7a3e00"/><text x="324" y="282" class="k43cb-fig1-s">Mong muốn (gạch chéo)</text>
  <rect x="480" y="270" width="18" height="14" fill="url(#k43cb-fig1-p)" stroke="#1d6b3a"/><text x="504" y="282" class="k43cb-fig1-s">Tiết kiệm (chấm)</text>
</svg>
<figcaption>Hình 1. Thanh kế hoạch và thanh thực tế cùng tỉ lệ, 1.000.000 đ dài 500 điểm ảnh (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Ba kiểu nền kèm chữ nên in đen trắng vẫn đọc được. Hỏi: "Phần tiết kiệm biến mất vì đâu?" HS thấy phần mong muốn (ăn vặt) và thiết yếu (sửa xe) dài ra, đẩy thanh vượt vạch tổng thu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: phiếu in, máy tính cầm tay | HS điền bảng, tính tay, vẽ thanh trên giấy kẻ ô | Giấy, bút; không cần điện | Dễ cộng sai | **Mặc định**, mọi lớp |
| AI chat (cho GV) | Prompt `p-k43-cb` tạo thêm ngân sách khác mức thu | Tùy dịch vụ, kiểm tra trang chính thức | Hay cộng sai, chèn lời khuyên đầu tư | Cần nhiều phiên bản đề |
| AI Agent | Sinh loạt tệp bảng tính cho từng nhóm | Cần môi trường trường cho phép | Phải mở từng tệp kiểm công thức | Tổ cần đề nhiều mã |
| Nền tảng sẵn có: bảng tính (Excel/Sheets) | SUM, SUMIF, phép trừ, định dạng % | Có sẵn trên máy trường | Cần phòng máy; dấu phân cách khác theo máy | HS tự kiểm phép tính |

HS không cần dùng AI trong tiết. AI không tư vấn tài chính cho HS, không chấm phiếu; GV cộng lại mọi con số AI đưa ra.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước tiết 1 ngày).**
- In phiếu mục 6 (mỗi HS 1 bản), Hình 1 khổ A3; 6 bộ thẻ khoản chi (tên khoản, số tiền kế hoạch).
- Lỗi thường gặp: in số không có dấu chấm (1000000), HS đọc nhầm. Cách sửa: viết 1.000.000 đ.

**Bước 2. Dựng bảng tính kiểm tra (nếu có máy).**
- Hàng 1: A "Khoản", B "Nhóm", C "Kế hoạch", D "Thực tế", E "Chênh lệch". Hàng 2–9: tám khoản của phiếu ("Sửa xe" kế hoạch 0). E2 nhập `=D2-C2`, kéo xuống E9.
- C10 `=SUM(C2:C9)` hiện 900000; D10 hiện 1025000. C12, D12 nhập tổng thu 1000000; C13 `=C12-C10` hiện 100000; D13 `=D12-D10` hiện -25000; C14 `=C13/C12` định dạng % hiện 10%.
- Tổng nhóm: `=SUMIF(B2:B9;"Thiết yếu";C2:C9)` hiện 590000.
- Lỗi thường gặp: máy báo lỗi công thức vì máy dùng dấu phẩy thay dấu chấm phẩy để ngăn tham số; đổi dấu rồi thử lại. Gõ "Thiết yếu " có dấu cách thừa thì SUMIF bỏ sót dòng; kiểm bằng cách cộng hai nhóm phải bằng tổng chi.

**Bước 3. Dùng prompt `p-k43-cb` (tùy chọn).** Điền lớp, mức thu, mục tiêu, số khoản. Cộng lại mọi tổng, kiểm tỉ lệ trên tổng thu, bỏ lời khuyên vay, đầu tư, tiền ảo.

**Bước 4. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Kể tình huống, nói rõ "ngân sách giả định" | Nêu lại thu, mục tiêu, thời hạn |
| 4–8 | Challenge | Hỏi tỉ lệ tiết kiệm và "vì sao thiếu 25.000 đ?"; chưa nhận xét | Ghi dự đoán lên bảng con |
| 8–16 | Concept | Phát thẻ khoản chi, hỏi lý do xếp khoản data | Xếp hai cột, cộng tổng (bài 2) |
| 16–24 | Concept | Đưa hai kết quả 10% và 11,1%: "chia cho cái gì?" | Làm bài 1, 5, tranh luận mẫu số |
| 24–32 | Concept | Phát sổ chi thực tế; chiếu Hình 1 sau khi HS tính | Làm bài 3, chỉ ra ba khoản lệch |
| 32–40 | Luyện tập | Đi quanh lớp, ghi câu nói HS | Làm bài 4: kế hoạch tháng 10 |
| 40–45 | Conclusion | Hai nhóm trình bày; chốt ba phép tính, tiết kiệm trước | Viết phiếu ra cửa |

Lỗi thường gặp khi dạy: nhận xét "em này tiêu hoang". Cách sửa: chỉ nói về khoản và con số ("ăn vặt vượt 70.000 đ").

**Bước 5. Storyboard video ngắn (khoảng 60 giây)** cho HS vắng. Quay tay GV với thẻ, không quay mặt HS; phụ đề chữ to.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Phong bì "1.000.000 đ – tháng 9 (giả định)" | "Có 1 triệu mỗi tháng, muốn mua bộ sách 450 nghìn." |
| 2 | Xếp 7 thẻ vào hai cột | "Chi 900 nghìn, để dành 100 nghìn, tức 10% tổng thu." |
| 3 | Sổ chi cạnh kế hoạch, khoanh 3 dòng | "Ăn sáng thêm 15, ăn vặt thêm 70, sửa xe 40. Thiếu 25 nghìn." |
| 4 | Gạch phép chia 100.000 : 900.000 | "Tỉ lệ tiết kiệm chia cho tổng thu." |
| 5 | Tách 150.000 vào phong bì "Tiết kiệm" | "Tháng 10: để riêng tiết kiệm trước, thêm dự phòng." |

## 6. Thực hành có hướng dẫn

GV tự làm trước: (1) làm phiếu bằng tay, kiểm bằng bảng tính Bước 2; (2) điền prompt `p-k43-cb` với *lop* = 10, *muc_thu_gia_dinh* = 800.000 đ/tháng, *muc_tieu* = máy tính cầm tay 360.000 đ sau 4 tháng, *so_khoan_chi* = 7, cộng lại mọi tổng AI đưa ra; (3) xếp data sang nhóm mong muốn, tính lại hai tổng nhóm.

**Phiếu học tập – Ngân sách tháng của HS_DEMO_07** (in A4, dùng được khi không có màn hình; dữ liệu giả lập)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Thu tháng 9: gia đình cho 700.000 đ; phụ giúp bán hàng cuối tuần (giả định) 300.000 đ.

| Khoản chi | Kế hoạch (đ) | Thực tế (đ) | Nhóm (TY/MM) |
|---|---:|---:|---|
| Ăn sáng | 330.000 | 345.000 | |
| Gửi xe, đi lại | 100.000 | 100.000 | |
| Đồ dùng học tập | 90.000 | 90.000 | |
| Gói data điện thoại | 70.000 | 70.000 | |
| Ăn vặt, trà sữa | 140.000 | 210.000 | |
| Giải trí | 120.000 | 120.000 | |
| Quà sinh nhật bạn | 50.000 | 50.000 | |
| Sửa xe (phát sinh) | 0 | 40.000 | |

Bài 1. Tính tổng thu, tổng chi kế hoạch, tiền tiết kiệm kế hoạch và tỉ lệ tiết kiệm. Ghi phép tính.

Bài 2. Ghi TY (thiết yếu) hoặc MM (mong muốn) cho 7 khoản kế hoạch. Tính tổng từng nhóm và tỉ lệ trên tổng thu. Khoản nào em thấy xếp được theo hai cách? Vì sao?

Bài 3. Tính chênh lệch từng khoản (thực tế − kế hoạch), tổng chi thực tế và số dư thực tế. Ba khoản nào gây thâm hụt?

Bài 4. Để mua bộ sách 450.000 đ sau 3 tháng, mỗi tháng cần tiết kiệm bao nhiêu? Lập kế hoạch tháng 10 có tiết kiệm đủ và quỹ dự phòng, tổng đúng 1.000.000 đ. Chỉ giảm khoản mong muốn.

Bài 5. Bạn `HS_DEMO_12` viết: "Tỉ lệ tiết kiệm tháng 9 là 11,1%". Bạn đúng hay sai? Bạn đã chia cho số nào?

Phiếu ra cửa: "Tiết kiệm khác số dư cuối tháng ở chỗ ……"

## 7. Kiểm tra sản phẩm

Đáp án (đã cộng lại bằng tay và bằng bảng tính):

| Bài | Đáp án |
|---|---|
| 1 | Thu 1.000.000 đ; chi 900.000 đ; tiết kiệm 100.000 đ; tỉ lệ 100.000 : 1.000.000 = 10% |
| 2 | TY: ăn sáng, đi lại, đồ dùng, data = 590.000 đ (59%). MM: ăn vặt, giải trí, quà = 310.000 đ (31%). Nếu xếp data vào MM có lý do: TY 520.000 đ (52%), MM 380.000 đ (38%). Kiểm: hai nhóm + tiết kiệm = 1.000.000 đ |
| 3 | Chênh lệch: ăn sáng +15.000, ăn vặt +70.000, sửa xe +40.000, các khoản khác 0. Tổng chi thực tế 1.025.000 đ; số dư −25.000 đ (thâm hụt) |
| 4 | Cần 450.000 : 3 = 150.000 đ/tháng. Một kế hoạch đúng: TY 590.000; ăn vặt 70.000; giải trí 90.000; quà 50.000 (MM 210.000); tiết kiệm 150.000; dự phòng 50.000; tổng 1.000.000 đ |
| 5 | Sai. 100.000 : 900.000 ≈ 11,1% là chia cho tổng chi; tỉ lệ tiết kiệm chia cho tổng thu, bằng 10% |

Bài 4 nhiều đáp án đúng nếu: tổng đúng 1.000.000 đ, tiết kiệm ≥ 150.000 đ, có dự phòng, không cắt khoản thiết yếu.

Lỗi thường gặp của HS và cách hỗ trợ:

- Nhầm 125.000 đ (tổng chênh lệch) với số dư: hỏi "tổng thu trừ tổng chi thực tế được bao nhiêu?".
- Chia cho tổng chi: cho em đọc to "tiết kiệm bằng bao nhiêu phần **số tiền có**".
- Quên dòng sửa xe vì kế hoạch ghi 0: cộng cột thực tế đủ 8 dòng.
- Cắt ăn sáng để có tiết kiệm: hỏi "cắt khoản này ảnh hưởng gì đến việc học?".

Checklist GV trước khi dùng:

- [ ] Số liệu ghi "dữ liệu giả lập", không hỏi thu nhập thật của gia đình.
- [ ] Tổng nhóm + tiết kiệm bằng tổng thu trong mọi đáp án; tỉ lệ tính trên tổng thu.
- [ ] Đầu ra AI đã cộng lại, bỏ lời khuyên vay, đầu tư.
- [ ] Hình 1 và phiếu đọc được khi in đen trắng.

Ca kiểm thử bảng tính (nhập → kết quả đúng):

| Ô / thao tác | Kết quả đúng |
|---|---|
| D13 `=D12-D10` | -25000 |
| C14 `=C13/C12`, định dạng % | 10% |
| Đổi data sang "Mong muốn" | SUMIF thiết yếu còn 520000 |
| "Thiết yếu " có dấu cách thừa ở B2 | SUMIF giảm 330000: dữ liệu bẩn |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tháng 11 không còn tiền làm thêm, `HS_DEMO_07` chỉ có 700.000 đ. HS lập lại kế hoạch, quyết định giữ hay lùi hạn mua sách, giải thích bằng số. Nhóm khá tính: giữ 150.000 đ tiết kiệm thì tỉ lệ khoảng 21,4% và phải cắt khoản nào. Nhóm cần hỗ trợ làm lại bài 1 và 3 với thẻ khoản chi.

Không có phòng máy hoặc mất điện: cả tiết dùng phiếu bản in, máy tính cầm tay và thẻ; HS vẽ hai thanh trên giấy kẻ ô, 1 ô = 50.000 đ (tổng thu dài 20 ô).

Nhận xét nêu điều em làm được và bước tiếp theo. Đánh giá HS THPT thực hiện theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm hay ngưỡng, GV đọc văn bản hiện hành. AI không chấm bài, không xếp loại HS. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ (tổ có GV Giáo dục kinh tế và pháp luật). Mỗi GV tự tính, TTCM không làm thay:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng giả lập mục 1; GV chia sẻ lỗi ở lớp mình | "Vì sao 9 em ra 11,1%?" |
| 5–13 | TTCM làm mẫu Context, Challenge; GV đóng vai HS | "Lúc này có nên nói đáp án?" |
| 13–23 | Từng GV làm bài 1–3, đổi chéo kiểm | "Số dư là −25.000 hay −125.000?" |
| 23–31 | Cặp GV dựng bảng tính Bước 2, thử ca dấu cách thừa | "HS phát hiện SUMIF sai bằng cách nào?" |
| 31–39 | GV điền prompt `p-k43-cb`, gạch chỗ cần sửa trong đầu ra | "Câu nào là lời khuyên không phù hợp HS?" |
| 39–45 | Thống nhất dự giờ chéo, minh chứng là phiếu bài 4 đã che mã | "Dự giờ quan sát gì, không đếm gì?" |

Bản 15 phút: giữ phút 0–5, làm bài 1 và 5 trong 6 phút, chốt lịch dự giờ 4 phút; GV về tự làm bài 3–4. Đồng đẳng: người dự ghi ba câu HS nói có chữ "tổng thu", "vượt" hoặc "để riêng trước". Hỗ trợ 1:1: GV chưa quen bảng tính dùng phiếu là chính; TTCM ngồi cạnh khi GV tự gõ công thức SUM lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Đối chiếu kế hoạch và thực tế" để quan sát HS, không chấm theo việc HS tiết kiệm nhiều hay ít.

Minh chứng nộp: **P5** – prompt `p-k43-cb` đã điền và một ngân sách AI tạo mà GV đã sửa lỗi cộng; **P7** – phiếu dự giờ có câu nói HS, ảnh phiếu bài 4 đã che mã.

Hành động tiếp theo: tiết sau dùng tình huống tháng 11; tổ ghi số HS tính đúng tỉ lệ trên tổng thu ở đầu và cuối chủ đề.
