---
id: kit-k35-nang-cao
kind: kit
code: K35
title: Đối chiếu nguồn và sửa bài nghị luận – nhật ký sửa và khai báo dùng AI
summary: "HS lớp 11 hay dẫn \"theo khảo sát\", \"chuyên gia khẳng định\" mà số liệu lệch, ý bị cắt khỏi ngữ cảnh. Kit cho HS đối chiếu từng câu của một bài nháp giả lập với hai nguồn, phân loại sai lệch, sửa bài kèm nhật ký sửa và khai báo dùng AI."
levels: [THPT]
grades: ["11"]
subject: Ngữ văn
topic: Kiểm tra trích dẫn và số liệu trong bài nghị luận xã hội, sửa bài có nhật ký, liêm chính khi dùng AI
pedagogicalProblem: "HS dẫn nguồn theo trí nhớ hoặc theo câu AI gợi ý, làm tròn số liệu theo hướng có lợi, cắt ý chuyên gia khỏi ngữ cảnh; khi sửa bài chỉ chữa chính tả, không kiểm lại căn cứ."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS đối chiếu 5 câu của bài nháp với nguồn và phân loại đúng ít nhất 4 câu (khớp, lệch số, sai ngữ cảnh, không nguồn)
  - HS sửa bài và ghi nhật ký sửa ít nhất 3 dòng, mỗi dòng nêu nguồn đã đối chiếu
  - HS hoàn thành phiếu khai báo dùng AI trung thực
prerequisites:
  - HS đã học lập luận có luận đề, lí lẽ, bằng chứng (ví dụ kit K35 cơ bản)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L08]
promptIds: [p-k35-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: ct37-2026
    article: Phòng, chống gian lận bằng AI, thiết bị công nghệ cao
keywords: [ngữ văn 11, nghị luận xã hội, đối chiếu nguồn, trích dẫn, sửa bài, nhật ký sửa, liêm chính học thuật, khai báo AI]
assessment:
  rubric:
    - criterion: Đối chiếu nguồn
      levels:
        - "Không mở nguồn, giữ nguyên câu"
        - "Thấy lệch số nhưng bỏ qua sai ngữ cảnh"
        - "Phân loại đúng 4–5 câu, chỉ ra chỗ lệch trong nguồn"
        - "Như mức 2, nhận ra giới hạn mẫu khảo sát tự nguyện"
    - criterion: Sửa bài và nhật ký
      levels:
        - "Chỉ sửa chính tả"
        - "Sửa câu nhưng không ghi nguồn"
        - "Nhật ký ≥ 3 dòng, câu mới khớp nguồn"
        - "Như mức 2, kết luận được điều chỉnh cho tương xứng căn cứ"
    - criterion: Liêm chính
      levels:
        - "Không khai báo dù có dùng AI"
        - "Khai báo chung chung"
        - "Khai báo rõ công cụ, việc dùng, đoạn liên quan"
        - "Như mức 2, tự kiểm chứng mọi gợi ý AI với nguồn"
  questions:
    - q: Nguồn ghi 64/120 HS (khoảng 53%) ngủ muộn vì điện thoại. Bài viết "hơn 80% học sinh". Đây là
      options:
        - "Làm tròn chấp nhận được"
        - "Lệch số liệu, phải sửa theo nguồn"
        - "Sai ngữ cảnh"
      answer: 1
      explain: 53% khác xa 80%. Ngoài ra mẫu tự nguyện 120 em không đại diện "học sinh" nói chung.
    - q: Chuyên gia nói "điện thoại không xấu tự nó; dùng sát giờ ngủ có thể làm ngủ muộn". Bài viết "chuyên gia khẳng định điện thoại gây hại". Đây là
      options:
        - "Trích đúng"
        - "Trích sai ngữ cảnh, phóng đại ý người nói"
      answer: 1
      explain: Bài bỏ phần "không xấu tự nó" và đổi "có thể" thành "khẳng định gây hại".
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Ngữ văn THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 11B **Trường Minh Họa** (giả lập) viết đoạn nghị luận "Nên có một giờ không điện thoại trước khi ngủ". Bài nháp của `HS_DEMO_14` (nhóm biên soạn tự viết, dữ liệu giả lập):

> [C1] Theo khảo sát của CLB Truyền thông trường, hơn 80% học sinh ngủ muộn vì điện thoại. [C2] Khảo sát có 120 bạn tham gia. [C3] Chuyên gia tâm lý của trường khẳng định điện thoại gây hại cho học sinh. [C4] Theo báo, học sinh dùng điện thoại 8 giờ mỗi ngày. [C5] Vì vậy, mỗi bạn nên có một giờ không điện thoại trước khi ngủ.

Đoạn văn trôi chảy, nhưng ba trong năm câu không khớp nguồn. Em cho biết đã "hỏi AI cho nhanh" con số 8 giờ. Nếu chỉ chấm diễn đạt, HS học được rằng dẫn nguồn là trang trí.

## 2. Hiểu bản chất

**Đối chiếu nguồn** là đặt câu mình viết cạnh câu gốc và hỏi: *số có giống không, ý có giống không, ngữ cảnh có giữ không, nguồn có thật không*. **Sửa bài** là sửa căn cứ và kết luận, không chỉ sửa chữ.

Ẩn dụ: chép công thức nấu ăn của bà – ghi "2 thìa muối" khi bà dặn "nửa thìa" thì món hỏng.

Bốn loại kết quả đối chiếu:

| Ký hiệu | Loại | Ví dụ trong bài |
|---|---|---|
| ✓ | Khớp | C2: 120 bạn tham gia |
| ≠ | Lệch số liệu | C1: 80% so với 53% |
| ⚠ | Sai ngữ cảnh, phóng đại | C3: "khẳng định gây hại" |
| ✕ | Không có nguồn | C4: "theo báo" không tên, không ngày |

Phản ví dụ khi sửa: đổi "hơn 80%" thành "rất nhiều" – mơ hồ hơn, vẫn không khớp nguồn.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): viết văn bản nghị luận xã hội có bằng chứng xác thực, biết chỉnh sửa bài viết. GV đối chiếu nguyên văn yêu cầu cần đạt môn Ngữ văn lớp 11 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C: **Context** – bài nháp trôi chảy về điện thoại và giấc ngủ; **Challenge** – "Câu nào em dám ký tên bảo đảm là đúng nguồn?"; **Concept** – đối chiếu từng câu, phân loại ✓ ≠ ⚠ ✕; **Conclusion** – sửa bài, ghi nhật ký sửa, khai báo dùng AI.

**Liêm chính:** AI không viết bài thay HS. HS được dùng AI để gợi ý câu hỏi tự kiểm, nhưng phải khai báo và tự kiểm mọi thông tin AI đưa ra. Chỉ thị 37/CT-TTg yêu cầu tăng cường phòng, chống gian lận thi cử, kiểm tra, đánh giá, trong đó có gian lận bằng AI, thiết bị công nghệ cao (trích dẫn chưa qua người duyệt pháp lý).

### Dành cho CBQL không chuyên môn môn này

Bản chất: HS học chịu trách nhiệm với từng câu mình viết. GV làm đúng: HS mở nguồn thật, bài sửa có nhật ký, kết luận được điều chỉnh, phiếu khai báo AI được đọc để hiểu chứ không để phạt. Chưa đúng: chỉ sửa chính tả; cấm tuyệt đối mà không dạy cách dùng; dùng công cụ "phát hiện AI" để kết luận gian lận.

Ba câu hỏi trao đổi với GV:
1. "Loại sai lệch nào HS hay bỏ sót nhất?"
2. "Kết luận C5 của bài sau sửa thay đổi thế nào?"
3. "Phiếu khai báo AI cho thầy cô biết điều gì về cách HS học?"

## 3. Quan sát trực quan

Quan sát: mỗi câu nối với nguồn nào? Câu nào không nối được?

<figure class="visual">
<svg viewBox="0 0 720 260" role="img" aria-labelledby="k35nc-fig1-t k35nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k35nc-fig1-t">Đối chiếu 4 câu của bài nháp với nguồn</title>
  <desc id="k35nc-fig1-d">C1 hơn 80 phần trăm nối nguồn A (64 trên 120, khoảng 53 phần trăm): lệch số. C2 120 bạn nối nguồn A: khớp. C3 khẳng định gây hại nối nguồn B (không xấu tự nó, có thể làm ngủ muộn): sai ngữ cảnh. C4 theo báo 8 giờ, không nối nguồn nào: không có nguồn.</desc>
  <style>.k35c{font:13px system-ui,sans-serif;fill:#10233f}.k35d{font:700 15px system-ui,sans-serif;fill:#10233f}.k35e{fill:#fff;stroke:#10233f;stroke-width:2}</style>
  <text x="20" y="22" class="k35d">Câu trong bài</text><text x="300" y="22" class="k35d">Nguồn</text><text x="560" y="22" class="k35d">Kết quả</text>
  <rect x="20" y="35" width="230" height="44" class="k35e"/><text x="30" y="62" class="k35c">C1 "hơn 80% học sinh"</text>
  <rect x="20" y="90" width="230" height="44" class="k35e"/><text x="30" y="117" class="k35c">C2 "120 bạn tham gia"</text>
  <rect x="20" y="145" width="230" height="44" class="k35e"/><text x="30" y="172" class="k35c">C3 "khẳng định gây hại"</text>
  <rect x="20" y="200" width="230" height="44" class="k35e" stroke-dasharray="6 4"/><text x="30" y="227" class="k35c">C4 "theo báo, 8 giờ"</text>
  <rect x="300" y="40" width="210" height="88" class="k35e"/><text x="310" y="64" class="k35c">A. Khảo sát CLB: 120 HS</text><text x="310" y="84" class="k35c">tự nguyện; 64 em ≈ 53%</text><text x="310" y="104" class="k35c">ngủ muộn vì điện thoại</text>
  <rect x="300" y="145" width="210" height="44" class="k35e"/><text x="310" y="164" class="k35c">B. GV tư vấn: "không xấu</text><text x="310" y="181" class="k35c">tự nó; có thể ngủ muộn"</text>
  <g stroke="#10233f" stroke-width="2"><line x1="250" y1="57" x2="300" y2="70"/><line x1="250" y1="112" x2="300" y2="100"/><line x1="250" y1="167" x2="300" y2="167"/></g>
  <text x="300" y="227" class="k35c">(không tìm thấy nguồn)</text>
  <text x="560" y="62" class="k35d">≠ Lệch số</text><text x="560" y="117" class="k35d">✓ Khớp</text><text x="560" y="172" class="k35d">⚠ Sai ngữ cảnh</text><text x="560" y="227" class="k35d">✕ Không nguồn</text>
</svg>
<figcaption>Hình 1. Bảng đối chiếu câu – nguồn của bài nháp giả lập (nguồn A, B do nhóm biên soạn viết).</figcaption>
</figure>

Kết quả có ký hiệu và chữ, không dựa vào màu. Chiếu sau khi nhóm tự đối chiếu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bản in và ký hiệu | Ghi ✓ ≠ ⚠ ✕ cạnh câu | Thấp, không mạng | Tốn thời gian khi bài dài | **Mặc định** |
| AI chat (cho GV) | Prompt `p-k35-nc` soạn bài nháp luyện, câu hỏi đối chiếu | Kiểm tra trang chính thức | Có thể tự "sửa" số liệu | Cần thêm bài luyện |
| AI Agent | Đánh dấu câu nghi ngờ so với tệp nguồn | Cần môi trường được phép | Không dùng để kết luận gian lận | Nhiều bài cần rà |
| Nền tảng sẵn có: Lab L08 | Thiếu nguồn thì ghi thiếu căn cứ | Trình duyệt | Không phải bài HS | Minh họa câu C4 |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In bài nháp, nguồn A, B và phiếu khai báo AI (mục 6). Lỗi thường gặp: dùng bài thật có tên HS. Sửa: dùng bài giả lập hoặc bài đã che tên, được em đồng ý.

**Bước 2. Mở Lab L08.** Bỏ chọn nguồn để thấy lab ghi thiếu căn cứ; dùng làm ví dụ cho câu C4.

**Bước 3. Prompt `p-k35-nc` (tùy chọn).** Dán bài nháp giả lập và nguồn; yêu cầu câu hỏi đối chiếu, không viết lại bài. Kiểm số liệu AI nêu với nguồn A.

**Bước 4. Dạy 2 tiết.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–10 | Context | Chiếu bài nháp | Đọc, chấm điểm thuyết phục 1–5 |
| 10–15 | Challenge | "Câu nào em dám ký bảo đảm?" | Chọn 1 câu, ghi lý do |
| 15–40 | Concept | Phát nguồn A, B; nhắc 4 câu hỏi đối chiếu | Đối chiếu C1–C5, ghi ký hiệu |
| 40–45 | Concept | Chiếu Hình 1, chốt 4 loại | So, sửa |
| 45–70 | Conclusion | Giao sửa bài, ghi nhật ký | Viết bản 2, nhật ký ≥ 3 dòng |
| 70–80 | Conclusion | Tổ chức phản hồi đồng đẳng | Đổi bài, kiểm theo checklist mục 7 |
| 80–90 | Conclusion | Thu phiếu khai báo AI | Khai báo, phiếu ra cửa |

Lỗi khi dạy: GV sửa hộ C1. Sửa: hỏi "nguồn A ghi bao nhiêu?".

**Bước 5. Storyboard video 45 giây** (quay tay và giấy): (1) bài nháp – "Đọc rất trôi."; (2) nguồn A cạnh C1 – "80% hay 53%?"; (3) nguồn B cạnh C3 – "'Có thể', không phải 'khẳng định'."; (4) C4 – "Không nguồn thì không dùng."; (5) bản 2 – "Sửa căn cứ, không chỉ sửa chữ."

## 6. Thực hành có hướng dẫn

GV tự đối chiếu, sửa bài, so với mục 7, rồi dùng prompt `p-k35-nc` soạn bài nháp luyện chủ đề khác.

**Phiếu học tập – Đối chiếu nguồn và sửa bài** (bản in A4; dữ liệu giả lập)

Nguồn A. Tóm tắt khảo sát CLB Truyền thông Trường Minh Họa, tháng 10: 120 HS khối 10–12 tự nguyện tham gia; 64 em chọn "thường ngủ sau 23 giờ vì dùng điện thoại". Ghi chú: mẫu tự nguyện, không đại diện toàn trường.

Nguồn B. Biên bản buổi nói chuyện của GV tư vấn tâm lý trường: "Điện thoại không xấu tự nó. Dùng điện thoại sát giờ ngủ có thể làm nhiều bạn ngủ muộn hơn. Mỗi người nên tự đặt giờ dừng."

Bài 1. Với C1–C5, trả lời: số có giống không? ý có giống không? ngữ cảnh có giữ không? nguồn có thật không? Ghi ✓ ≠ ⚠ ✕.

Bài 2. Viết bản 2 của đoạn văn.

Bài 3. Nhật ký sửa:

| Câu cũ | Nguồn đối chiếu | Vấn đề | Câu mới |
|---|---|---|---|
| | | | |

Phiếu khai báo dùng AI: Em có dùng AI không? Công cụ nào? Dùng để làm gì? Đoạn nào chịu ảnh hưởng? Em đã kiểm lại bằng nguồn nào?

## 7. Kiểm tra sản phẩm

| Câu | Kết quả | Hướng sửa |
|---|---|---|
| C1 | ≠ | "Trong khảo sát tự nguyện 120 HS của CLB, 64 em (khoảng 53%) cho biết thường ngủ sau 23 giờ vì điện thoại." |
| C2 | ✓ | Giữ, nêu thêm "tự nguyện" |
| C3 | ⚠ | "GV tư vấn tâm lý của trường cho rằng điện thoại không xấu tự nó, nhưng dùng sát giờ ngủ có thể làm nhiều bạn ngủ muộn." |
| C4 | ✕ | Bỏ, hoặc chỉ dùng khi tìm được nguồn có tên, ngày |
| C5 | Cần chỉnh | "Vì vậy, mỗi bạn có thể thử tự đặt một giờ dừng dùng điện thoại trước khi ngủ." (khớp nguồn B, mức độ vừa với căn cứ) |

Lỗi thường gặp: giữ C1 vì "53% cũng hơn một nửa"; sửa C3 nhưng giữ "khẳng định"; đổi C4 thành "nhiều giờ"; giữ C5 dạng mệnh lệnh dù căn cứ đã yếu đi.

- [ ] Mọi số liệu trong bản 2 có trong nguồn A.
- [ ] Ý của nguồn B giữ đủ cả phần "không xấu tự nó".
- [ ] Không còn câu "theo báo" không tên.
- [ ] Kết luận tương xứng căn cứ.
- [ ] Có nhật ký ≥ 3 dòng và phiếu khai báo AI.

Ca kiểm thử: HS khai "AI gợi ý con số 8 giờ" → ghi nhận trung thực, hướng dẫn bỏ câu; không coi là gian lận trong bài luyện đã khai báo.

## 8. Vận dụng sáng tạo

Biến thể: HS lấy bài nghị luận gần nhất của mình, tìm 2 câu có số liệu hoặc trích ý người khác để đối chiếu lại. Lớp mạnh: viết đoạn nhượng bộ dựa vào câu "không xấu tự nó" của nguồn B.

Không máy chiếu, không mạng: dùng bản in, kẻ bảng đối chiếu lên bảng. HS cần hỗ trợ: chỉ đối chiếu C1 và C3.

Đánh giá theo TT 22/2021 đã được sửa đổi bởi TT 89/2026; bài không nêu thang điểm. Công cụ phát hiện AI không dùng làm căn cứ duy nhất để kết luận gian lận; mọi xử lý theo quy chế của nhà trường.

## 9. Hướng dẫn lại

Kịch bản 45 phút TTCM tập huấn tổ Ngữ văn:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bài nháp, mỗi GV chấm điểm thuyết phục | "Đọc lần đầu có thấy lỗi không?" |
| 5–17 | Cặp GV đối chiếu với nguồn A, B | "C3 sai ở chữ nào?" |
| 17–25 | So với Hình 1, mục 7 | "Vì sao phải sửa cả C5?" |
| 25–37 | Mỗi GV tự viết bài nháp luyện có đủ 4 loại lỗi, đổi chéo | "Có số liệu thật nào chưa kiểm?" |
| 37–45 | Thống nhất phiếu khai báo AI của tổ | "Khai báo để học, không để phạt là gì?" |

Bản 15 phút: phút 0–17. Đồng đẳng: dự giờ chéo, đếm nhật ký sửa có ghi nguồn. Hỗ trợ 1:1: GV chưa quen dùng nguyên bài nháp giả lập.

## 10. Đánh giá

GV tự đánh giá theo rubric (mức 0–3), làm 2 câu hỏi. Minh chứng: **P5** – prompt `p-k35-nc` đã điền, bài nháp luyện GV soạn; **P7** – bản 1, bản 2, nhật ký sửa của một HS đã che tên, phiếu khai báo AI. Tiếp theo: dùng nhật ký sửa cho bài viết cuối kỳ.
