---
id: kit-k22-nang-cao
kind: kit
code: K22
title: Bảo toàn khối lượng – vì sao chai mở nắp nhẹ đi còn chai đóng kín thì không
summary: Kit giúp GV lớp 8 tổ chức tiết 45 phút so sánh phản ứng giấm và baking soda trong chai kín và chai mở, kèm lab ảo đếm nguyên tử trên giấy hoặc bảng tính, để học sinh giải thích định luật bảo toàn khối lượng bằng số liệu và mô hình.
levels: [THCS]
grades: ["8"]
subject: Khoa học tự nhiên – Hóa học
topic: Định luật bảo toàn khối lượng trong phản ứng hóa học, hệ kín và hệ hở
pedagogicalProblem: Học sinh thuộc phát biểu định luật nhưng khi thấy cân giảm thì kết luận "chất bị mất"; không phân biệt hệ kín, hệ hở, nghĩ chất khí không có khối lượng và nhầm bảo toàn số phân tử với bảo toàn số nguyên tử.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh dùng số liệu cân của chai kín và chai mở để giải thích vì sao tổng khối lượng không đổi trong hệ kín
  - Học sinh đếm đúng số nguyên tử mỗi nguyên tố ở hai vế và tính được khối lượng khí thoát ra từ số liệu
  - GV tổ chức thí nghiệm biểu diễn an toàn với lượng chất đã tính trước và giải thích được sai số
prerequisites:
  - Học sinh đã học phản ứng hóa học, chất tham gia, sản phẩm, công thức hóa học đơn giản
  - "GV có cân điện tử độ chia 0,01 g, chai nhựa cứng 1,5 L loại đựng nước có ga, giấm ăn, baking soda"
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
promptIds: [p-k22-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [bảo toàn khối lượng, định luật bảo toàn khối lượng, hệ kín, hệ hở, giấm baking soda, lab ảo, đếm nguyên tử, KHTN 8, hóa học THCS, phương trình hóa học]
assessment:
  rubric:
    - criterion: Lập luận từ số liệu
      levels:
        - Kết luận "chất bị mất" khi cân giảm
        - Nêu định luật nhưng không dùng số liệu cân
        - So hai chai, chỉ ra khí thoát ra ở chai mở
        - Tính khối lượng khí thoát ra và giải thích sai số so với lý thuyết
    - criterion: Mô hình nguyên tử
      levels:
        - Đếm phân tử thay cho nguyên tử
        - Đếm đúng một vài nguyên tố
        - Đếm đúng mọi nguyên tố hai vế
        - Đếm đúng và nối với tổng khối lượng hai vế bằng nhau
    - criterion: An toàn và tổ chức
      levels:
        - Dùng lượng chất tùy ý hoặc chai thủy tinh
        - Đúng lượng chất nhưng HS đứng sát không kính
        - GV biểu diễn đúng lượng, kính bảo hộ, chai nhựa cứng
        - Như mức 2, HS dự đoán trước và ghi số liệu độc lập
  questions:
    - q: "Chai mở nắp: trước 112,46 g, sau 112,07 g. Kết luận nào đúng?"
      options:
        - "Phản ứng làm mất 0,39 g chất"
        - "Khoảng 0,39 g khí cacbon đioxit đã thoát ra ngoài; tổng khối lượng các chất vẫn bảo toàn"
        - Cân bị hỏng
      answer: 1
      explain: Chai mở là hệ hở; khí sinh ra bay ra ngoài nên không còn trên cân. Định luật nói về tổng khối lượng các chất, kể cả khí.
    - q: Trong phản ứng hóa học, đại lượng nào luôn được bảo toàn?
      options:
        - Số phân tử
        - Số nguyên tử của mỗi nguyên tố
        - Khối lượng của từng chất
      answer: 1
      explain: Nguyên tử chỉ sắp xếp lại thành phân tử mới; số phân tử và khối lượng từng chất có thể thay đổi.
    - q: Vì sao bài dùng chai nhựa cứng có nắp thay cho chai buộc bóng bay?
      options:
        - Bóng bay phồng to bị không khí đẩy lên, số chỉ cân giảm dù khối lượng không đổi
        - Bóng bay có thể hút khí cacbon đioxit
        - Chai nhựa cứng rẻ hơn
      answer: 0
      explain: Bóng phồng chiếm chỗ của không khí, chịu lực đẩy lên nên cân chỉ nhẹ đi; chai cứng giữ thể tích gần như không đổi.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn KHTN THCS (Hóa học)
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ KHTN **Trường Minh Họa** (trường giả lập) thấy năm trước lớp 8A làm thí nghiệm giấm và baking soda trong cốc hở. Cân giảm, 21/34 học sinh viết vào phiếu "khối lượng không bảo toàn" hoặc "chất biến mất". GV A phải nói "thí nghiệm bị sai", học sinh càng hoang mang.

Bài kiểm tra cuối chủ đề (dữ liệu giả lập, 34 học sinh `HS_DEMO_01`–`HS_DEMO_34`):

| Câu | Làm đúng |
|---|---:|
| Phát biểu định luật | 30 |
| Giải thích cân giảm khi đốt nến, mở nắp nước có ga | 9 |
| Đếm nguyên tử hai vế một phương trình | 14 |
| Tính khối lượng khí thoát ra từ số liệu | 6 |

Học sinh thuộc câu chữ nhưng không dùng được. Rủi ro thứ hai: để học sinh tự pha "cho nhiều bọt", dùng chai thủy tinh đậy kín hoặc lượng chất lớn có thể gây bật nắp.

## 2. Hiểu bản chất

**Định luật bảo toàn khối lượng**: trong một phản ứng hóa học, tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia. Lý do: nguyên tử không mất đi, không sinh ra, chỉ liên kết lại theo cách khác.

Ẩn dụ: tháo một mô hình lắp ghép 20 khối để lắp thành mô hình khác. Hình dạng đổi, số khối và tổng khối lượng không đổi; nếu thấy thiếu, có khối rơi ra ngoài bàn.

Ví dụ đúng (phản ứng trong chai kín):

NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂

84 g + 60 g = 82 g + 18 g + 44 g = 144 g. Với 0,84 g NaHCO₃ (0,01 mol) sinh tối đa 0,44 g CO₂ khi giấm dư.

Phản ví dụ: cốc hở trên cân nhẹ đi 0,39 g. Đây không phải định luật sai, mà cân không còn "thấy" khí đã bay đi. Phản ví dụ thứ hai: buộc bóng bay lên miệng chai, cân có thể giảm khoảng 0,3 g dù khí còn trong bóng, vì bóng phồng bị không khí đẩy lên.

| Dễ nhầm | Đúng là |
|---|---|
| Bảo toàn số phân tử | Bảo toàn số nguyên tử mỗi nguyên tố |
| Khối lượng từng chất không đổi | Tổng khối lượng không đổi |
| Khí không có khối lượng | 0,01 mol CO₂ nặng 0,44 g |
| Hệ kín = có nắp | Hệ kín = không chất nào ra, vào |

Giả thiết: cân 0,01 g; bỏ qua lượng nhỏ hơi nước bay hơi trong vài phút; số liệu trong bài là dữ liệu giả lập hợp lý, không phải kết quả đo của nhóm biên soạn.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): phát biểu và vận dụng định luật bảo toàn khối lượng, tiến hành hoặc quan sát thí nghiệm chứng minh. GV đối chiếu nguyên văn yêu cầu cần đạt môn KHTN lớp 8 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và SGK đang dùng; bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Chai nước ngọt mở nắp lâu thì "hết ga" và nhẹ đi |
| Challenge | "Chai kín và chai mở: sau phản ứng, số chỉ cân thay đổi thế nào?" Dự đoán trước |
| Concept | Thí nghiệm biểu diễn, lab ảo đếm nguyên tử, tính khí thoát ra |
| Conclusion | Hệ kín: tổng khối lượng không đổi; hệ hở: phần giảm chính là khí bay ra |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **đọc số liệu như bằng chứng**, phân biệt "chất mất đi" với "chất đi ra ngoài". Dấu hiệu GV làm đúng: có cả chai kín và chai mở; học sinh ghi số trước khi GV giải thích; lượng chất nhỏ, đã tính trước; GV, học sinh gần bàn đeo kính. Dấu hiệu chưa đúng: GV nói "thí nghiệm hỏng" khi cân giảm; cho học sinh tự pha nhiều; dùng chai thủy tinh vặn chặt.

Ba câu hỏi trao đổi với GV:

1. "Học sinh giải thích 0,39 g giảm đi bằng câu nào?"
2. "Thầy cô chọn lượng 0,84 g baking soda dựa trên tính toán gì?"
3. "Em nào còn đếm phân tử thay nguyên tử, tiết sau hỗ trợ ra sao?"

## 3. Quan sát trực quan

Quan sát: hai chai giống nhau, cùng lượng chất. So số chỉ cân trước và sau ở mỗi chai. Phần chênh lệch ở chai mở đã đi đâu?

<figure class="visual">
<svg viewBox="0 0 720 250" role="img" aria-labelledby="k22nc-fig1-t k22nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k22nc-fig1-t">Số chỉ cân của chai kín và chai mở trước, sau phản ứng</title>
  <desc id="k22nc-fig1-d">Bốn hình chai trên bốn cân. Chai kín có nắp: trước phản ứng 112,46 gam, sau phản ứng 112,46 gam. Chai mở nắp: trước 112,46 gam, sau 112,07 gam, có mũi tên chỉ khí cacbon đioxit bay ra khỏi miệng chai. Dòng chú thích: chênh lệch 0,39 gam là khí thoát ra.</desc>
  <style>.k22nc-c{fill:#fff;stroke:#10233f;stroke-width:2}.k22nc-l{fill:#cfe3f5;stroke:none}.k22nc-s{fill:#e8e8e8;stroke:#10233f;stroke-width:2}.k22nc-t{font:700 15px system-ui,sans-serif;fill:#10233f}.k22nc-n{font:13px system-ui,sans-serif;fill:#334}.k22nc-d{font:700 15px ui-monospace,monospace;fill:#10233f}</style>
  <defs><marker id="k22nc-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10Z" fill="#a33"/></marker><g id="k22nc-b"><rect x="20" y="60" width="60" height="110" rx="10" class="k22nc-c"/><rect x="22" y="140" width="56" height="28" class="k22nc-l"/><rect x="38" y="40" width="24" height="22" class="k22nc-c"/><rect x="0" y="172" width="100" height="40" class="k22nc-s"/></g></defs>
  <text x="170" y="22" text-anchor="middle" class="k22nc-t">Chai kín (vặn nắp)</text><text x="530" y="22" text-anchor="middle" class="k22nc-t">Chai mở nắp</text>
  <use href="#k22nc-b" x="40"/><use href="#k22nc-b" x="200"/><use href="#k22nc-b" x="400"/><use href="#k22nc-b" x="560"/>
  <rect x="78" y="34" width="24" height="8" fill="#10233f"/><rect x="238" y="34" width="24" height="8" fill="#10233f"/>
  <text x="90" y="198" text-anchor="middle" class="k22nc-d">112,46 g</text><text x="250" y="198" text-anchor="middle" class="k22nc-d">112,46 g</text><text x="450" y="198" text-anchor="middle" class="k22nc-d">112,46 g</text><text x="610" y="198" text-anchor="middle" class="k22nc-d">112,07 g</text>
  <text x="90" y="232" text-anchor="middle" class="k22nc-n">trước</text><text x="250" y="232" text-anchor="middle" class="k22nc-n">sau</text><text x="450" y="232" text-anchor="middle" class="k22nc-n">trước</text><text x="610" y="232" text-anchor="middle" class="k22nc-n">sau</text>
  <path d="M610 38 l40 -20" stroke="#a33" stroke-width="2" marker-end="url(#k22nc-m)"/><text x="655" y="40" class="k22nc-n">CO₂ bay ra</text>
  <text x="360" y="248" text-anchor="middle" class="k22nc-n">Chênh lệch ở chai mở: 112,46 − 112,07 = 0,39 g (dữ liệu giả lập)</text>
</svg>
<figcaption>Hình 1. Chai kín giữ nguyên số chỉ; chai mở nhẹ đi bằng phần khí thoát ra (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Hỏi thêm: "Vì sao 0,39 g nhỏ hơn 0,44 g tính theo lý thuyết?" (một phần CO₂ còn tan trong dung dịch hoặc còn đọng trong chai vì nặng hơn không khí). Số liệu ghi bằng chữ số, không dựa vào màu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thí nghiệm biểu diễn + thẻ nguyên tử | GV làm hai chai; HS đếm nguyên tử bằng thẻ giấy | Giấm, baking soda rẻ; cần cân 0,01 g | Không có cân chính xác thì chênh 0,39 g khó thấy | **Mặc định** |
| AI chat (cho GV) | Gợi ý câu hỏi, bài tính qua prompt `p-k22-nc` | Kiểm tra trang chính thức | Có thể tính sai khối lượng mol, đề xuất hóa chất không an toàn | Cần bài tập phân hóa |
| AI Agent | Sinh nhiều bộ số liệu giả lập cho bảng tính | Cần môi trường được phép | Số liệu phải kiểm lại bằng tay | Tổ làm ngân hàng bài |
| Lab ảo | Bảng tính tự lập hoặc mô phỏng cân bằng phương trình bên ngoài | Kiểm tra trang chính thức; Lab L13/L14 chưa có phần hóa | Không thay được cảm nhận thí nghiệm thật | Lớp không có cân, hoặc ôn tập |

## 5. Cầm tay chỉ việc

**Bước 1. Tính lượng chất (an toàn trước hết).** Dùng 0,84 g baking soda (NaHCO₃, 0,01 mol) và 50 g giấm ăn (đọc nhãn, khoảng 4–5% axit axetic; chỉ cần khoảng 12 g giấm 5% là đủ, phần còn lại là dư). Khí sinh ra khoảng 0,24 L ở nhiệt độ phòng, trong chai 1,5 L chỉ làm áp suất tăng ít. **Không tăng lượng, không dùng chai thủy tinh, không dùng hóa chất nào khác.** GV và học sinh bàn đầu đeo kính bảo hộ.

**Bước 2. Lắp chai.** Đổ 50 g giấm vào chai nhựa cứng. Gói 0,84 g baking soda trong mẩu giấy ăn nhỏ, kẹp ở cổ chai bằng nắp vặn để gói chưa rơi xuống. Làm hai chai giống nhau. Lỗi thường gặp: gói rơi sớm khi vặn nắp. Sửa: nghiêng chai, giữ gói sát thành cổ chai.

**Bước 3. Cân và cho phản ứng.** Cân chai kín, ghi m₁. Lắc nhẹ cho gói rơi, chờ hết sủi bọt (khoảng 1–2 phút), cân lại, ghi m₂. Chai thứ hai: cân, mở nắp, thả gói, để mở 2 phút, cân lại. Số liệu mẫu ở Hình 1. Nếu chai kín lệch 0,01 g: đó là sai số cân, không kết luận vội.

**Bước 4. Lab ảo đếm nguyên tử.** Phát mỗi nhóm thẻ giấy: 1 Na, 5 H, 3 C, 5 O. Ghép thành NaHCO₃ và CH₃COOH ở vế trái, tháo ra ghép lại thành CH₃COONa, H₂O, CO₂ ở vế phải. Không thừa, không thiếu thẻ. Bản bảng tính: cột A tên nguyên tố, cột B số nguyên tử vế trái, cột C vế phải, cột D công thức `=B2-C2` phải bằng 0.

**Bước 5. Prompt `p-k22-nc` (tùy chọn).** Điền lớp, lượng chất, thiết bị. Kiểm lại mọi khối lượng mol AI đưa ra (Na 23, H 1, C 12, O 16) và gạch bỏ mọi đề xuất hóa chất khác.

**Bước 6. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Kể chuyện chai nước ngọt "hết ga" | Nêu ví dụ khí thoát ra |
| 5–10 | Challenge | Giới thiệu hai chai, hỏi dự đoán | Ghi dự đoán m₂ so với m₁ |
| 10–22 | Concept | Biểu diễn hai chai, đọc to số cân | Ghi số liệu vào phiếu bài 1 |
| 22–32 | Concept | Phát thẻ nguyên tử | Ghép, đếm, làm bài 2 |
| 32–40 | Concept | Hướng dẫn tính khí thoát ra | Làm bài 3, 4 |
| 40–45 | Conclusion | Mời 2 nhóm dự đoán khác nhau giải thích | Phiếu ra cửa |

**Bước 7. Storyboard video 75 giây** (quay tay GV, cân và chai):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Hai chai giống nhau, cân 0,01 g | "Cùng giấm, cùng 0,84 g baking soda." |
| 2 | Chai kín: số cân 112,46 g | "Đóng nắp, cân trước." |
| 3 | Sủi bọt trong chai kín, số cân không đổi | "Có chất mới, tổng khối lượng không đổi." |
| 4 | Chai mở: bọt sủi, số cân giảm dần đến 112,07 g | "Khí bay ra, cân không còn tính khí." |
| 5 | Thẻ nguyên tử hai vế | "Nguyên tử chỉ sắp xếp lại." |
| 6 | Chữ kết | "Hệ kín: khối lượng bảo toàn." |

## 6. Thực hành có hướng dẫn

GV làm thử hai chai với cân của trường, ghi số thật vào phiếu thay cho số giả lập; ghép thẻ nguyên tử; chạy prompt `p-k22-nc` với *lop* = 8, *luong_chat* = "0,84 g NaHCO₃ và 50 g giấm", *thiet_bi* = "cân 0,01 g, chai nhựa 1,5 L", đối chiếu đáp số với mục 7.

**Phiếu học tập – Khối lượng đi đâu?** (bản in A4; lớp không có cân dùng số liệu giả lập dưới đây)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Điền và tính chênh lệch:

| Chai | Dự đoán | Trước (g) | Sau (g) | Chênh lệch (g) |
|---|---|---|---|---|
| Kín | | 112,46 | 112,46 | |
| Mở | | 112,46 | 112,07 | |

Bài 2. Đếm số nguyên tử mỗi nguyên tố ở hai vế: NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂.

Bài 3. Tính khối lượng CO₂ tối đa sinh ra từ 0,84 g NaHCO₃ (cho Na = 23, H = 1, C = 12, O = 16).

Bài 4. Vì sao chai mở chỉ giảm 0,39 g chứ không phải đúng số ở bài 3?

Bài 5 (mô hình, không làm thí nghiệm). Phản ứng 2H₂ + O₂ → 2H₂O. 4 g hiđro phản ứng vừa đủ với 32 g oxi. Tính khối lượng nước. Số phân tử hai vế có bằng nhau không?

Phiếu ra cửa: "Chai mở nhẹ đi vì ……, còn tổng khối lượng các chất ……"

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 1 | Kín: 0,00 g; mở: 0,39 g |
| 2 | Hai vế đều có Na 1, H 5, C 3, O 5 |
| 3 | 0,84 : 84 = 0,01 mol NaHCO₃ → 0,01 mol CO₂ × 44 = 0,44 g |
| 4 | Một phần CO₂ còn tan trong dung dịch hoặc đọng lại trong chai; có thể có sai số cân |
| 5 | 36 g nước; vế trái 3 phân tử, vế phải 2 phân tử – số phân tử không bảo toàn, số nguyên tử thì có (4 H, 2 O) |

Lỗi thường gặp và cách hỗ trợ: "chất biến mất" (chỉ vào chai kín cùng lượng chất); đếm phân tử (cho ghép lại thẻ, đếm từng loại); nhầm 0,39 với 0,44 là "sai" (hỏi "khí có ra hết không?"); quên khối lượng chai trong phép tính (nhắc: chỉ lấy hiệu hai lần cân).

- [ ] Đúng lượng 0,84 g và 50 g giấm; chai nhựa cứng; kính bảo hộ.
- [ ] Đã thử trước, số chai kín không đổi quá 0,01 g.
- [ ] Đầu ra AI: khối lượng mol đúng, không đề xuất hóa chất khác.
- [ ] Số liệu trên phiếu ghi rõ "giả lập" hoặc "đo tại lớp".

| Ca kiểm thử bảng tính lab ảo | Kết quả đúng |
|---|---|
| Na: trái 1, phải 1 | Cột D = 0 |
| O: trái 5, phải 4 (HS quên O trong H₂O) | Cột D = 1 → báo đếm lại |
| Chai mở: 112,46 và 112,07 | Chênh 0,39 |

## 8. Vận dụng sáng tạo

Tình huống mới: đốt nến trên cân thì nhẹ dần; nung nóng bùi nhùi sắt ngoài không khí thì nặng thêm. Nhóm khá giải thích cả hai bằng "chất nào đi ra, chất nào đi vào" (khí sinh ra bay đi; oxi trong không khí kết hợp vào). GV chỉ mô tả hoặc chiếu video đã quay, không cho học sinh tự đốt.

Không có cân 0,01 g: dùng số liệu giả lập ở phiếu, nhấn mạnh phần lab ảo đếm nguyên tử. Không có máy chiếu: vẽ bảng số liệu lên bảng, phát thẻ nguyên tử in sẵn. Không có giấm, baking soda: chỉ làm phần thẻ và bài 5.

Nhận xét hướng tới tiến bộ: "`HS_DEMO_09` đã tính 0,44 g; lần sau giải thích thêm vì sao số đo nhỏ hơn." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm, mức. AI không chấm bài. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tổ KHTN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng kết quả giả lập mục 1 | "Vì sao 30 em phát biểu đúng mà chỉ 6 em tính được?" |
| 5–15 | TTCM biểu diễn hai chai, nhấn mạnh Bước 1 an toàn | "Tăng gấp 10 lần baking soda thì rủi ro gì?" |
| 15–25 | Mỗi GV ghép thẻ nguyên tử, lập bảng tính lab ảo | "Cột D khác 0 nghĩa là gì?" |
| 25–35 | Cặp GV chạy prompt `p-k22-nc`, soát khối lượng mol | "AI có đề xuất hóa chất ngoài danh sách không?" |
| 35–45 | Thống nhất dự giờ; minh chứng là phiếu bài 1, 4 che tên | "Dự giờ nghe HS giải thích chênh lệch thế nào?" |

Bản 15 phút: chỉ làm phút 5–15 và phát thẻ về nhà. Bản 30 phút: bỏ phần prompt.

Đồng đẳng: GV dự giờ ghi số học sinh dùng chữ "thoát ra" hoặc "hệ kín" khi giải thích. Hỗ trợ 1:1: GV chưa tự tin làm thí nghiệm làm cùng TTCM ở phòng thí nghiệm trước một buổi.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và 3 câu hỏi có phản hồi. Người dự giờ ưu tiên tiêu chí "An toàn và tổ chức" và "Lập luận từ số liệu".

Minh chứng: **P5** – prompt `p-k22-nc` đã điền, ghi chú các lỗi đã sửa trong đầu ra AI; **P7** – phiếu dự giờ, ảnh bảng số liệu lớp (không có mặt học sinh).

Tiếp theo: dùng lại thẻ nguyên tử ở bài lập phương trình hóa học; tổ so tỉ lệ học sinh tính được khối lượng khí thoát ra trước và sau chủ đề.
