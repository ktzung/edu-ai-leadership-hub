---
id: kit-k06-nang-cao
kind: kit
code: K06
title: Phân biệt ý chính và chi tiết bằng phiếu đọc "Vườn rau trên sân thượng"
summary: Học sinh lớp 4 hay chọn câu thú vị nhất làm ý chính hoặc chép cả đoạn khi tóm tắt. Kit dùng bài đọc hai đoạn do nhóm biên soạn tự viết, ẩn dụ "mặt bàn – chân bàn", phiếu đọc ba mức phân hóa có đáp án và mẫu nhận xét hỗ trợ tiến bộ; chạy được hoàn toàn bằng bản in.
levels: [TH]
grades: ["4"]
subject: Tiếng Việt
topic: Ý chính của đoạn văn và các chi tiết làm rõ ý chính
pedagogicalProblem: HS nhầm chi tiết gây ấn tượng với ý chính, và mặc định ý chính luôn ở câu đầu; khi ý chính nằm cuối đoạn hoặc có chi tiết ngoài lề, HS chọn sai và không giải thích được.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS xác định đúng câu nêu ý chính của hai đoạn văn, trong đó một đoạn có ý chính ở cuối
  - HS chỉ ra 3 chi tiết làm rõ ý chính và một chi tiết không làm rõ ý chính, có giải thích
  - HS viết lại ý chính một đoạn bằng lời của mình trong một câu
prerequisites:
  - HS đã học khái niệm đoạn văn và câu
  - GV in phiếu đọc theo ba mức cho cả lớp
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k06-nc]
resourceIds: []
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt27-2020
  - id: tt89-2026
keywords: [tiếng việt lớp 4, ý chính, chi tiết, đọc hiểu, phiếu đọc, tóm tắt đoạn văn, câu chủ đề, phân hóa]
assessment:
  rubric:
    - criterion: Bài đọc và phiếu
      levels:
        - Chép đoạn văn có bản quyền hoặc đoạn không có ý chính rõ
        - Đoạn tự viết nhưng ý chính luôn ở câu đầu, không có chi tiết ngoài lề
        - Hai đoạn tự viết, một đoạn ý chính ở cuối, có một chi tiết ngoài lề
        - Như mức 2, có phiếu ba mức phân hóa dùng cùng bài đọc
    - criterion: Dẫn dắt HS kiểm chi tiết
      levels:
        - GV đọc đáp án
        - GV hỏi "ý chính là câu nào" nhưng không hỏi kiểm chứng
        - HS dùng câu hỏi "chi tiết này có đỡ cho ý chính không?" với từng câu
        - Như mức 2, HS tự sửa lựa chọn sau khi kiểm
    - criterion: Nhận xét học sinh
      levels:
        - Chấm đúng/sai, công bố bảng xếp hạng
        - Nhận xét chung chung
        - Nhận xét nêu điều HS làm được và câu hỏi giúp HS tự sửa
        - Như mức 2, GV ghi tiến bộ của HS giữa hai lần làm phiếu
  questions:
    - q: Trong đoạn 1, câu "Bạn Na rất thích ngắm những chú chuồn chuồn đậu trên hàng rào" là gì?
      options:
        - Ý chính của đoạn
        - Chi tiết làm rõ ý chính
        - Chi tiết không làm rõ ý chính "lớp học được nhiều điều"
      answer: 2
      explain: Câu này hay nhưng không nói lớp học được điều gì từ vườn rau, nên không đỡ cho ý chính.
    - q: Ý chính của đoạn 2 nằm ở đâu?
      options:
        - Câu cuối "Thành quả của vườn rau đã được lớp dùng và chia sẻ thật chu đáo"
        - Câu đầu "Sáng thứ Hai, rau cải được thu hoạch"
        - Đoạn 2 không có ý chính
      answer: 0
      explain: Các câu 7–10 kể việc chia rau, cất hạt; câu cuối gom lại thành ý chung. Câu đầu chỉ nêu thời điểm.
    - q: Mẫu nhận xét nào phù hợp hướng hỗ trợ tiến bộ?
      options:
        - "Em sai câu 3, được 6 điểm"
        - "Em tìm đúng ý chính đoạn 1. Ở đoạn 2, em thử hỏi: câu đầu có gom được các việc chia rau, cất hạt không?"
        - "Em làm kém hơn bạn"
      answer: 1
      explain: Nhận xét chỉ điều làm được và đưa câu hỏi để HS tự kiểm, không so sánh với bạn.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tiếng Việt tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ khối 4 của **Trường Tiểu học Minh Họa** (trường giả lập) rà phiếu đọc hiểu giữa kỳ của lớp 4A (30 HS). Kết quả giả lập: với đoạn văn có ý chính ở câu đầu, 22/30 HS chọn đúng; với đoạn có ý chính ở câu cuối, chỉ 9/30 HS chọn đúng, 15 em chọn câu đầu "vì ý chính luôn ở đầu đoạn". Ở câu hỏi tóm tắt, nhiều em chép lại gần như cả đoạn.

GV F định dùng AI để "chấm nhanh câu tóm tắt" bằng cách dán bài làm có tên HS vào công cụ chat.

Hệ quả nếu làm sai:

- HS học mẹo "câu đầu là ý chính" và sai khi gặp đoạn văn khác cấu trúc.
- HS chọn chi tiết gây ấn tượng (con vật, màu sắc) làm ý chính.
- Dán bài có tên HS lên AI: lộ dữ liệu cá nhân của trẻ em, và AI không phải người đánh giá HS.
- Nhận xét bằng điểm số không cho HS biết vì sao sai.

## 2. Hiểu bản chất

**Ý chính** là điều cả đoạn muốn nói, gom được mọi chi tiết quan trọng. **Chi tiết** là những câu làm rõ, chứng minh, kể cụ thể cho ý chính. Có chi tiết hay, sinh động nhưng **không làm rõ ý chính**; gặp câu ấy, HS cần biết để ra ngoài khi tóm tắt. Ý chính có thể ở đầu, giữa hoặc cuối đoạn, có khi không có câu nào nêu thẳng.

Ẩn dụ đời thường: cái bàn. Mặt bàn là ý chính. Các chân bàn là chi tiết, chân nào cũng phải đỡ mặt bàn. Một chân bàn rời nằm dưới sàn, dù đẹp, cũng không đỡ được gì. Muốn biết một câu là chân bàn hay không, hỏi: "Câu này có đỡ cho mặt bàn không?"

Ví dụ đúng: HS gạch câu (1) là ý chính đoạn 1 và nói "Câu 2, 3, 4 đều kể điều lớp học được, nên đỡ cho câu 1; câu 5 kể bạn Na ngắm chuồn chuồn, không nói học được gì". Phản ví dụ: HS chọn câu (5) làm ý chính "vì con thích chuồn chuồn", hoặc chọn câu (6) cho đoạn 2 "vì nó đứng đầu".

| Thuật ngữ | Nghĩa trong kit | Dễ nhầm với |
|---|---|---|
| Ý chính | Điều cả đoạn muốn nói, gom được các chi tiết | Câu đứng đầu đoạn |
| Chi tiết làm rõ | Câu kể cụ thể, chứng minh cho ý chính | Mọi câu trong đoạn |
| Chi tiết ngoài lề | Câu đúng, hay nhưng không đỡ cho ý chính | Câu sai |
| Tóm tắt | Nói lại ý chính bằng lời mình, ngắn | Chép lại cả đoạn |

**Khung 4C của kit**

- **Context**: lớp 4A giả lập có vườn rau trên sân thượng; bài đọc kể chuyện vườn rau.
- **Challenge**: "Một bạn nói: ý chính luôn ở câu đầu. Đoạn 2 có đúng thế không? Chứng minh bằng các câu trong đoạn."
- **Concept**: mặt bàn – chân bàn; câu hỏi kiểm "câu này có đỡ cho ý chính không?"; ý chính có thể ở cuối đoạn.
- **Conclusion**: HS viết lại ý chính đoạn 2 bằng lời mình và nêu một quy tắc tự kiểm dùng cho bài đọc khác.

**Yêu cầu cần đạt** kit hướng tới (diễn đạt của nhóm biên soạn): HS xác định được ý chính của đoạn văn và các chi tiết thể hiện ý chính; tóm tắt được đoạn văn ngắn. GV đối chiếu yêu cầu cần đạt phần Đọc hiểu văn bản thông tin và văn bản văn học của lớp 4 trong Chương trình môn Tiếng Việt, Chương trình GDPT 2018 (ban hành kèm TT 32/2018, sửa đổi, bổ sung bởi TT 17/2025). Kit không gán mã yêu cầu cần đạt; trích dẫn chưa qua người duyệt pháp lý.

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS học **cách kiểm** một câu có phải ý chính không, thay vì học mẹo vị trí. Dấu hiệu GV làm đúng: bài đọc có một đoạn ý chính ở cuối và một chi tiết ngoài lề; HS phải giải thích bằng các câu trong đoạn; có phiếu ba mức để HS nào cũng làm được; nhận xét kèm câu hỏi giúp HS tự sửa. Dấu hiệu chưa đúng: GV dạy "ý chính là câu đầu"; chép đoạn văn trong sách tham khảo không rõ nguồn; dán bài HS có tên lên AI; công bố điểm cả lớp.

Ba câu hỏi để trao đổi với GV:

1. "Đoạn nào trong bài có ý chính không ở câu đầu? HS phản ứng thế nào?"
2. "Bao nhiêu HS chỉ ra được chi tiết ngoài lề và giải thích được?"
3. "HS ở mức phiếu hỗ trợ đã tiến lên được bước nào so với lần trước?"

## 3. Quan sát trực quan

Quan sát điều gì: mặt bàn ghi ý chính đoạn 1 (câu 1). Ba chân bàn là câu 2, 3, 4, mỗi chân có nhãn ngắn cho biết nó đỡ ý chính thế nào. Câu 5 là chân bàn **nằm rời dưới sàn**: đúng, hay, nhưng không đỡ mặt bàn. Bên phải là đoạn 2: mặt bàn nằm ở **cuối**, các chân là câu 7–10.

<figure class="visual">
<svg viewBox="0 0 720 270" role="img" aria-labelledby="k06nc-fig1-t k06nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="k06nc-fig1-t">Ẩn dụ mặt bàn và chân bàn cho hai đoạn văn</title>
<desc id="k06nc-fig1-d">Bên trái: cái bàn của đoạn 1. Mặt bàn ghi "Câu 1: lớp học được nhiều điều". Ba chân bàn ghi "Câu 2: gieo hạt thưa", "Câu 3: đo và ghi sổ", "Câu 4: bắt sâu bằng tay". Một chân bàn nằm ngang dưới sàn, tách rời, ghi "Câu 5: ngắm chuồn chuồn – không đỡ ý chính". Bên phải: cái bàn của đoạn 2. Mặt bàn ghi "Câu 11 (cuối đoạn): dùng và chia sẻ chu đáo". Bốn chân ghi câu 7, 8, 9, 10. Câu 6 "Sáng thứ Hai thu hoạch" ghi bên cạnh là câu mở đầu nêu thời điểm.</desc>
<style>.k6m{fill:#e0f2fe;stroke:#1f3a5f;stroke-width:2}.k6c{fill:#fff;stroke:#1f3a5f;stroke-width:2}.k6x{fill:#fee2e2;stroke:#991b1b;stroke-width:2;stroke-dasharray:6 3}.k6t{font:600 13px system-ui,sans-serif;fill:#10233f}.k6s{font:12px system-ui,sans-serif;fill:#334}</style>
<text x="20" y="20" class="k6t">Đoạn 1 – ý chính ở đầu</text>
<rect x="20" y="30" width="320" height="34" rx="4" class="k6m"/><text x="32" y="52" class="k6t">Câu 1: lớp học được nhiều điều</text>
<rect x="34" y="64" width="80" height="120" class="k6c"/><rect x="140" y="64" width="80" height="120" class="k6c"/><rect x="246" y="64" width="80" height="120" class="k6c"/>
<text x="42" y="96" class="k6s">Câu 2</text><text x="42" y="114" class="k6s">gieo hạt</text><text x="42" y="130" class="k6s">thưa</text>
<text x="148" y="96" class="k6s">Câu 3</text><text x="148" y="114" class="k6s">đo và</text><text x="148" y="130" class="k6s">ghi sổ</text>
<text x="254" y="96" class="k6s">Câu 4</text><text x="254" y="114" class="k6s">bắt sâu</text><text x="254" y="130" class="k6s">bằng tay</text>
<path d="M14 184 H346" stroke="#334" stroke-width="3"/>
<rect x="40" y="196" width="290" height="30" rx="4" class="k6x"/><text x="50" y="216" class="k6s">Câu 5: ngắm chuồn chuồn – chân rời, không đỡ ý chính</text>
<text x="380" y="20" class="k6t">Đoạn 2 – ý chính ở cuối</text>
<text x="380" y="44" class="k6s">Câu 6 (mở đầu): Sáng thứ Hai thu hoạch</text>
<rect x="380" y="56" width="320" height="34" rx="4" class="k6m"/><text x="390" y="78" class="k6t">Câu 11: dùng và chia sẻ chu đáo</text>
<rect x="392" y="90" width="64" height="94" class="k6c"/><rect x="468" y="90" width="64" height="94" class="k6c"/><rect x="544" y="90" width="64" height="94" class="k6c"/><rect x="620" y="90" width="64" height="94" class="k6c"/>
<text x="398" y="120" class="k6s">Câu 7</text><text x="398" y="138" class="k6s">buộc bó</text><text x="474" y="120" class="k6s">Câu 8</text><text x="474" y="138" class="k6s">bếp ăn</text><text x="550" y="120" class="k6s">Câu 9</text><text x="550" y="138" class="k6s">tặng bác</text><text x="626" y="120" class="k6s">Câu 10</text><text x="626" y="138" class="k6s">cất hạt</text>
<path d="M374 184 H706" stroke="#334" stroke-width="3"/>
<text x="20" y="258" class="k6s">Khung nét đứt, nền đỏ nhạt = chi tiết ngoài lề; nền xanh = ý chính; nhãn chữ mang đủ thông tin, không cần dựa vào màu.</text>
</svg>
<figcaption>Hình 1. Mặt bàn – chân bàn cho hai đoạn của bài đọc (minh họa nguyên bản, bài đọc do nhóm biên soạn tự viết).</figcaption>
</figure>

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bài đọc + phiếu in ba mức | Dùng bài đọc, phiếu, đáp án viết sẵn trong bài | Giấy in | Mọi lớp | GV phải tự viết đoạn mới cho lần luyện sau | **Mặc định** |
| AI chat (GV chuẩn bị) | Viết thêm đoạn văn mới có ý chính ở vị trí chỉ định và một chi tiết ngoài lề; soạn phiếu ba mức | Kiểm tra trang chính thức | Cần tài khoản được phép | Có thể viết đoạn mà ý chính không rõ, hoặc chi tiết ngoài lề vẫn liên quan; GV kiểm bằng "mặt bàn – chân bàn" | Khi cần ngân hàng đoạn luyện tập |
| AI Agent | Tạo bộ phiếu nhiều đoạn, xuất tệp in kèm đáp án | Cần môi trường được phép | Ít trường có | Không nhận bài làm có tên HS, không chấm thay GV | Tổ khối xây ngân hàng phiếu |
| Phần mềm trắc nghiệm có sẵn của trường | Chuyển câu 1–2 của phiếu thành câu chọn | Theo hợp đồng | Lớp có thiết bị | Câu giải thích (câu 3, 5) không chấm tự động được | Ôn tập sau khi đã làm phiếu giấy |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị bài đọc (tự viết, đánh số câu).**

> **Vườn rau trên sân thượng** (bài đọc do nhóm biên soạn tự viết; lớp, trường, nhân vật đều giả lập)
> **Đoạn 1.** (1) Vườn rau nhỏ trên sân thượng đã giúp lớp 4A học được nhiều điều. (2) Các bạn biết gieo hạt cải thưa ra để cây có chỗ lớn. (3) Mỗi sáng, hai bạn trực nhật đo chiều cao cây và ghi vào sổ theo dõi. (4) Khi lá cải bị sâu ăn thủng, cả lớp cùng bắt sâu bằng tay thay vì phun thuốc. (5) Bạn Na rất thích ngắm những chú chuồn chuồn đậu trên hàng rào.
> **Đoạn 2.** (6) Sáng thứ Hai, rau cải được thu hoạch. (7) Các bạn buộc rau thành từng bó nhỏ. (8) Một nửa số bó được gửi xuống bếp ăn bán trú của trường. (9) Nửa còn lại, lớp tặng các bác bảo vệ và cô lao công. (10) Hạt giống còn thừa được cất vào lọ để mùa sau gieo tiếp. (11) Thành quả của vườn rau đã được lớp dùng và chia sẻ thật chu đáo.

**Bước 2. Đồ dùng.** Phiếu đọc ba mức (mỗi HS một phiếu theo mức GV chọn trước, HS được đổi mức nếu muốn); 6 bộ "chân bàn" bằng que kem hoặc dải giấy cho nhóm; một chiếc bàn thật của lớp để làm mẫu ẩn dụ.

**Bước 3. Phiếu đọc mức chuẩn (in được).**

> **PHIẾU ĐỌC – Vườn rau trên sân thượng** · Lớp: …… · Mã HS: ……
> **Câu 1.** Gạch một gạch dưới câu nêu ý chính đoạn 1; gạch hai gạch dưới câu nêu ý chính đoạn 2.
> **Câu 2.** Ghi số của 3 câu làm rõ ý chính đoạn 1 vào ba "chân bàn": ☐ ☐ ☐
> **Câu 3.** Câu nào trong đoạn 1 hay nhưng không làm rõ ý chính? Câu số ……, vì ……………………
> **Câu 4.** Một bạn nói "ý chính luôn ở câu đầu". Đoạn 2 có đúng vậy không? Em dẫn số câu để chứng minh.
> **Câu 5.** Viết lại ý chính đoạn 2 bằng lời của em (một câu, không quá 15 chữ).

Mức hỗ trợ (cùng bài đọc): Câu 1 đổi thành chọn A/B/C ("Đoạn 1 chủ yếu nói về: A. chuồn chuồn; B. những điều lớp học được từ vườn rau; C. cách đo cây"); Câu 2 cho sẵn hai chân, HS tìm chân thứ ba; bỏ Câu 4.
Mức mở rộng: thêm Câu 6 "Viết một đoạn 4 câu về góc đọc sách của lớp em, đặt ý chính ở câu cuối và cài một chi tiết ngoài lề; đổi cho bạn tìm".

**Bước 4. Hoạt động GV–HS theo phút (35 phút).**

| Phút | GV làm | HS làm |
|---|---|---|
| 0–5 | Làm mẫu với chiếc bàn thật: mặt bàn, chân bàn, đặt một que kem rời dưới sàn | Gọi tên phần nào đỡ, phần nào không |
| 5–10 | Đọc đoạn 1; hỏi "câu nào là mặt bàn?"; với từng câu 2–5 hỏi "có đỡ không?" | Trả lời, giơ que kem "đỡ" hoặc đặt xuống sàn |
| 10–18 | Nêu Challenge về đoạn 2; nhóm 4–5 HS lắp "bàn" bằng dải giấy ghi số câu | Thử đặt câu 6 làm mặt bàn, kiểm chân, đổi sang câu 11 |
| 18–21 | Mời 2 nhóm có kết quả khác nhau trình bày | So sánh, nêu bằng chứng từ số câu |
| 21–31 | Phát phiếu theo mức; đi vòng hỗ trợ bằng câu hỏi "câu này có đỡ cho ý chính không?" | Làm phiếu cá nhân |
| 31–35 | Conclusion: HS nêu quy tắc tự kiểm; GV nhận xét 3–4 bài theo mẫu mục 7 | Đọc câu tóm tắt, tự sửa |

**Bước 5. Storyboard video ngắn "Mặt bàn và chân bàn" (4 khung, khoảng 75 giây).** Dùng cho HS ôn ở nhà hoặc HS vắng; quay bàn thật và tay GV, không quay HS. Phương án ngoại tuyến: GV làm trực tiếp với bàn của lớp như phút 0–5.

| Khung | Hình | Lời thoại/phụ đề |
|---|---|---|
| 1 | Cận mặt bàn có tờ giấy ghi "Ý chính" | "Mặt bàn là điều cả đoạn muốn nói." |
| 2 | Ba chân bàn, mỗi chân dán số câu | "Chân bàn là chi tiết. Chân nào cũng phải đỡ mặt bàn." |
| 3 | Một que kem nằm rời dưới sàn | "Chi tiết hay mà không đỡ mặt bàn thì để ra ngoài khi tóm tắt." |
| 4 | Đoạn 2 trên giấy, câu cuối được khoanh | "Mặt bàn không phải lúc nào cũng ở trên cùng. Hãy kiểm từng chân." |

## 6. Thực hành có hướng dẫn

GV tự soạn một đoạn luyện tập thứ hai, ý chính ở giữa đoạn.

1. Chọn chủ đề gần với HS (buổi lao động, chuyến tham quan tưởng tượng, góc thư viện).
2. Mở câu lệnh **p-k06-nc**. Điền *lớp*, *chủ đề*, *vị trí ý chính*, *số câu*, *chi tiết ngoài lề gợi ý*.
3. Kiểm bản nháp bằng "mặt bàn – chân bàn": mỗi chi tiết làm rõ phải đỡ được ý chính; chi tiết ngoài lề phải đúng và hay nhưng thật sự không đỡ.
4. Kiểm đoạn văn không trích từ sách, báo; địa danh, nhân vật đều giả lập.
5. Làm phiếu ba mức theo mẫu Bước 3, nhờ một đồng nghiệp làm thử mức chuẩn và đo thời gian.

Bản in là phương án chính của kit; không cần máy chiếu. Nếu thiếu giấy, chép bài đọc lên bảng và HS làm phiếu vào vở.

## 7. Kiểm tra sản phẩm

Đáp án phiếu mức chuẩn:

- Câu 1: đoạn 1 – câu (1); đoạn 2 – câu (11).
- Câu 2: (2), (3), (4).
- Câu 3: câu (5); vì câu này kể bạn Na thích ngắm chuồn chuồn, không nói lớp học được điều gì từ vườn rau.
- Câu 4: không đúng; câu (6) chỉ nêu thời điểm thu hoạch, các câu (7)–(10) kể việc chia rau, cất hạt và được câu (11) gom lại.
- Câu 5: ví dụ "Lớp 4A dùng và chia rau rất chu đáo." Chấp nhận câu khác nếu gom được việc dùng và chia sẻ.
- Mức hỗ trợ, câu chọn: B. Mức mở rộng: GV kiểm bằng mặt bàn – chân bàn.

Mẫu nhận xét theo hướng hỗ trợ tiến bộ (đánh giá HS tiểu học theo TT 27/2020, đã được sửa đổi bởi TT 89/2026; GV đối chiếu văn bản):

| Bài làm của HS | Nhận xét gợi ý |
|---|---|
| Chọn câu (6) cho đoạn 2 | "Em tìm đúng ý chính đoạn 1. Ở đoạn 2, em thử đặt câu 6 làm mặt bàn: câu 8, 9 có đỡ được nó không?" |
| Chọn câu (5) cho câu 3 nhưng không giải thích | "Em đã nhận ra câu 5 khác các câu còn lại. Em viết thêm: câu 5 có nói lớp học được gì không?" |
| Câu 5 chép nguyên câu (11) | "Em chọn đúng ý chính. Em thử nói lại bằng từ của em, bắt đầu bằng "Lớp 4A…"." |

Checklist của GV:

- [ ] Bài đọc tự viết, có một đoạn ý chính không ở câu đầu.
- [ ] Có đúng một chi tiết ngoài lề, đúng nội dung nhưng không đỡ ý chính.
- [ ] Phiếu ba mức dùng chung bài đọc, HS được đổi mức.
- [ ] Đáp án có giải thích, chấp nhận diễn đạt khác.
- [ ] Không đưa bài làm có tên HS vào AI.

Ca kiểm thử:

| Đầu vào | Kết quả đúng |
|---|---|
| HS chọn câu (3) làm ý chính đoạn 1 | Hỏi "câu 4 có đỡ cho việc đo cây không?" → HS thấy câu 3 chỉ là một chân |
| HS cho câu (10) là ngoài lề | Thảo luận: cất hạt để gieo tiếp là "dùng chu đáo", nên vẫn đỡ ý chính |
| HS tóm tắt bằng cả đoạn | Giới hạn 15 chữ, gợi ý bắt đầu bằng chủ ngữ "Lớp 4A" |

## 8. Vận dụng sáng tạo

- Lớp 3: chỉ dùng đoạn 1, ý chính ở đầu, giữ chi tiết ngoài lề; HS chọn A/B/C.
- Lớp 5: thêm đoạn không có câu nêu thẳng ý chính; HS tự viết câu ý chính rồi kiểm bằng chân bàn.
- Liên môn: dùng cùng cách kiểm với đoạn văn trong bài Khoa học hoặc Lịch sử và Địa lý (GV kiểm nội dung trong SGK).
- HS đọc chậm: GV đọc to, HS chỉ cần giơ que kem "đỡ/không đỡ" cho từng câu.
- HS học tiếng Việt là ngôn ngữ thứ hai: thêm tranh nhỏ bên cạnh mỗi câu của đoạn 1.
- Không điện, thiếu thiết bị: toàn bộ kit chạy bằng phiếu giấy, que kem và bàn thật.

## 9. Hướng dẫn lại

Kịch bản TTCM tập huấn tổ khối 4 trong 45 phút; GV tự làm, TTCM đặt câu hỏi.

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu và số liệu giả lập 22/30 – 9/30 | "Vì sao HS sai nhiều ở đoạn có ý chính cuối?" |
| 5–13 | Bản chất: mặt bàn – chân bàn, chi tiết ngoài lề; xem Hình 1 | "Chi tiết ngoài lề có phải câu sai không?" |
| 13–23 | TTCM dạy mẫu phút 5–18, GV làm HS | "Câu hỏi nào giúp HS tự kiểm?" |
| 23–37 | Từng cặp GV viết một đoạn có ý chính ở giữa, làm phiếu ba mức, đổi cặp làm thử | "Đoạn của bạn có chân bàn nào chưa đỡ chắc?" |
| 37–45 | Viết nhận xét cho 3 bài làm mẫu; thống nhất dự giờ chéo | "Nhận xét nào giúp HS tự sửa mà không đưa đáp án?" |

Hoạt động đồng đẳng: hai GV dạy cùng bài đọc ở hai lớp, đổi phiếu và so số HS tìm đúng ý chính đoạn 2 (theo lớp, không theo tên). Hỗ trợ 1:1: GV mới làm cùng TTCM bước kiểm "mặt bàn – chân bàn" với một đoạn trong SGK trước khi tự viết đoạn mới.

## 10. Đánh giá

GV tự đánh giá theo rubric 4 mức, trả lời 3 câu hỏi có phản hồi. HS được nhận xét theo hướng hỗ trợ tiến bộ; không công bố điểm, không xếp hạng, không dùng AI chấm hay nhận xét bài có tên HS.

Minh chứng nộp vào **P6**: đoạn văn tự viết thứ hai, phiếu ba mức kèm đáp án, 3 lời nhận xét mẫu, tỷ lệ HS tìm đúng ý chính đoạn có ý chính không ở đầu trước và sau bài (theo lớp). Hành động tiếp theo: sau 2 tuần, dùng một đoạn mới có ý chính ở giữa để xem HS còn dùng mẹo "câu đầu" không.
