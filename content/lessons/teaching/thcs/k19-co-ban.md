---
id: kit-k19-co-ban
kind: kit
code: K19
title: Nhân vật và bằng chứng văn bản – Lan và hộp giấy tái sử dụng
summary: Học sinh lớp 6 hay nhận xét nhân vật bằng cảm tính ("Lan tốt bụng") mà không dẫn chi tiết. Kit 45 phút dùng đoạn văn tự viết về Lan, sơ đồ chi tiết → nhận định → lý giải và phiếu in để học sinh viết 3 câu có bằng chứng.
levels: [THCS]
grades: ["6"]
subject: Ngữ văn
topic: Nhận xét đặc điểm nhân vật qua hành động, lời nói và dẫn bằng chứng từ văn bản
pedagogicalProblem: Học sinh nêu nhận xét về nhân vật nhưng không chỉ ra chi tiết trong văn bản, lẫn chi tiết quan sát được với suy luận của mình và đôi khi thêm sự việc không có trong văn bản.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh gạch chân đúng ít nhất 2 chi tiết hành động hoặc lời nói của nhân vật trong đoạn văn
  - Học sinh viết được 3 câu theo cấu trúc ý kiến – bằng chứng – lý giải, bằng chứng lấy đúng từ văn bản
  - Học sinh phân biệt được câu quan sát (có trong văn bản) và câu suy luận (do người đọc rút ra)
prerequisites:
  - Học sinh đã đọc một truyện ngắn có nhân vật và biết khái niệm chi tiết
  - GV in đoạn văn và phiếu học tập; không cần máy tính cho học sinh
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
promptIds: [p-k19-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Đánh giá học sinh THCS – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [ngữ văn 6, nhân vật, bằng chứng văn bản, chi tiết, nhận định, lý giải, ý kiến bằng chứng lý giải, đọc hiểu, phản hồi theo rubric, THCS, thẻ chi tiết]
assessment:
  rubric:
    - criterion: Ý kiến về nhân vật
      levels:
        - Không nêu đặc điểm hoặc chỉ kể lại sự việc
        - Nêu đặc điểm chung chung ("Lan tốt")
        - Nêu một đặc điểm cụ thể, đúng với văn bản
        - Nêu đặc điểm cụ thể và giới hạn rõ ("trong đoạn này, Lan…")
    - criterion: Bằng chứng từ văn bản
      levels:
        - Không có bằng chứng hoặc dùng sự việc không có trong văn bản
        - Có bằng chứng nhưng chép cả đoạn, không chọn lọc
        - Trích đúng một chi tiết phù hợp, có ngoặc kép
        - Trích đúng hai chi tiết phù hợp, nêu vị trí câu
    - criterion: Lý giải nối bằng chứng với ý kiến
      levels:
        - Không có lý giải
        - Lý giải lặp lại bằng chứng
        - Lý giải cho thấy vì sao chi tiết thể hiện đặc điểm
        - Lý giải có so sánh hoặc loại trừ cách hiểu khác
  questions:
    - q: Câu nào là chi tiết có trong văn bản (quan sát), không phải suy luận?
      options:
        - "Lan đặt một hộp giấy tái sử dụng cạnh bàn."
        - "Lan muốn được cô giáo khen."
        - "Lan là người cẩn thận nhất lớp."
      answer: 0
      explain: Chỉ câu đầu viết đúng như trong văn bản. Hai câu sau là suy luận; câu "muốn được khen" còn không có căn cứ.
    - q: Một học sinh viết "Lan chủ động vì Lan là lớp trưởng". Lỗi chính là gì?
      options:
        - Bằng chứng không có trong văn bản
        - Thiếu dấu ngoặc kép
        - Ý kiến quá ngắn
      answer: 0
      explain: Văn bản không nói Lan là lớp trưởng. Bằng chứng phải lấy từ đoạn văn, ví dụ việc Lan tự đặt hộp giấy.
    - q: AI được dùng thế nào trong tiết này?
      options:
        - Viết thay đoạn văn mẫu cho từng học sinh
        - Gợi ý phản hồi cho GV theo rubric ý kiến – bằng chứng – lý giải, GV đọc lại và quyết định
        - Chấm điểm và xếp loại bài viết
      answer: 1
      explain: AI chỉ gợi ý phản hồi để GV tham khảo; không viết thay, không chấm điểm, không thêm sự việc ngoài văn bản.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Ngữ văn THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 6B của **Trường Minh Họa** (trường giả lập) có 36 học sinh, mã `HS_DEMO_01` đến `HS_DEMO_36`. GV B giao câu hỏi: "Em có nhận xét gì về nhân vật trong truyện? Dẫn chứng." Kết quả bài làm (dữ liệu giả lập):

| Kiểu câu trả lời | Số bài | Ví dụ |
|---|---:|---|
| Chỉ nêu nhận xét, không dẫn chứng | 15 | "Nhân vật rất tốt bụng." |
| Kể lại cả đoạn thay cho dẫn chứng | 9 | Chép 5–6 câu, không nói chi tiết nào chứng minh |
| Dẫn sự việc không có trong truyện | 5 | "Bạn ấy được cả lớp bầu làm lớp trưởng" |
| Có ý kiến, chi tiết đúng, có giải thích | 7 | — |

Chỉ 7/36 bài đủ ba phần. Nếu GV chỉ ghi "thiếu dẫn chứng" bên lề, học sinh không biết sửa thế nào. Nếu GV nhờ AI viết "đoạn văn mẫu" rồi cho chép, học sinh học thuộc câu chữ người khác, còn kỹ năng tìm chi tiết thì không có. AI có thể thêm sự việc không có trong văn bản, làm hỏng chính điều bài cần dạy.

## 2. Hiểu bản chất

**Bằng chứng văn bản** là chi tiết có thật trong văn bản (hành động, lời nói, suy nghĩ được kể) mà người đọc chỉ ra để chứng minh một nhận xét. **Nhận định** là điều người đọc rút ra về nhân vật. **Lý giải** là câu nối: vì sao chi tiết ấy cho thấy đặc điểm ấy.

Ẩn dụ đời thường: giống kể chuyện bạn cùng bàn với mẹ. Nói "bạn ấy tử tế" thì mẹ hỏi "sao con biết?". Con kể "bạn cho con mượn bút khi con quên" – đó là bằng chứng. "Bạn không đợi con xin" – đó là lý giải.

Đoạn văn dùng trong tiết (câu 1–2 lấy từ đặc tả khóa học, câu 3–5 nhóm biên soạn viết thêm; toàn bộ là văn bản tự viết, không trích tác phẩm):

> (1) Lan thấy nhóm bạn bỏ giấy sau giờ học. (2) Lan đặt một hộp giấy tái sử dụng cạnh bàn và mời các bạn góp ý. (3) Hôm sau, Lan dán lên hộp một mẩu giấy: "Mặt sau còn trắng thì để lại đây nhé." (4) Khi Minh bảo hộp chiếm chỗ, Lan dời hộp xuống gầm bàn giáo viên. (5) Cuối tuần, hộp đầy một nửa; Lan chia giấy cho các bạn làm nháp.

Ví dụ đúng: "Lan là người chủ động (ý kiến). Lan tự 'đặt một hộp giấy tái sử dụng cạnh bàn' (bằng chứng, câu 2). Không ai giao việc, Lan tự nghĩ cách xử lý chuyện bỏ giấy (lý giải)."

Phản ví dụ: "Lan chủ động vì Lan là lớp trưởng." Văn bản không nói điều này. Hoặc: "Lan thấy nhóm bạn bỏ giấy sau giờ học" – câu đúng văn bản nhưng chưa chứng minh được đặc điểm nào nếu không có lý giải.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Chi tiết (quan sát) | Điều văn bản kể trực tiếp | Điều em đoán về nhân vật |
| Nhận định (suy luận) | Đặc điểm em rút ra | Một sự việc mới em tự thêm |
| Bằng chứng | Chi tiết được chọn để chứng minh | Chép lại cả đoạn |
| Lý giải | Vì sao chi tiết chứng minh nhận định | Nhắc lại bằng chứng bằng lời khác |

**Yêu cầu cần đạt** bài hướng tới: nhận biết đặc điểm nhân vật qua hành động, lời nói; nêu được ý kiến và dẫn bằng chứng từ văn bản. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Ngữ văn lớp 6 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C:

| Bước | Nội dung | Minh chứng học sinh hiểu |
|---|---|---|
| Context – Bối cảnh | Một hành động nhỏ: Lan đặt hộp giấy | Học sinh kể lại việc Lan làm, không thêm thắt |
| Challenge – Thử thách | "Lan là người thế nào? Chứng minh bằng chữ trong đoạn văn." | Mỗi nhóm ghi một nhận định lên thẻ |
| Concept – Khái niệm | Phân biệt quan sát – suy luận; sơ đồ chi tiết → nhận định → lý giải | Học sinh xếp thẻ đúng cột |
| Conclusion – Kết luận | Viết 3 câu có bằng chứng | Câu viết đạt mức 2 trở lên ở cả ba tiêu chí rubric |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài không dạy học sinh khen chê nhân vật. Bài dạy "nói có sách, mách có chứng" khi đọc. Dấu hiệu GV làm đúng: học sinh cầm bút chỉ vào câu số mấy; GV hỏi "chữ nào trong đoạn cho em biết?"; câu tự thêm bị bạn phát hiện. Dấu hiệu chưa đúng: GV đọc đáp án mẫu cho chép, chấp nhận mọi nhận xét "nghe hay", phát đoạn văn do AI viết mà chưa đọc lại.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Em nào lúc đầu dẫn sự việc không có trong văn bản, sau đó tự sửa thế nào?"
2. "Thầy cô dùng tiêu chí nào để biết một câu là lý giải chứ không phải nhắc lại?"
3. "Nếu dùng AI gợi ý phản hồi, thầy cô bỏ đi những gợi ý nào và vì sao?"

## 3. Quan sát trực quan

Quan sát: ba cột nối bằng mũi tên. Mỗi chi tiết ghi số câu trong đoạn văn. Hàng cuối có dấu ✗: chi tiết ấy lấy từ đâu?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k19cb-fig1-t k19cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k19cb-fig1-t">Sơ đồ chi tiết, nhận định, lý giải về nhân vật Lan</title>
  <desc id="k19cb-fig1-d">Ba cột: Chi tiết trong văn bản, Nhận định, Lý giải. Hàng 1: câu 2, Lan đặt hộp giấy và mời góp ý, dẫn tới nhận định Lan chủ động và biết lắng nghe, lý giải: không ai giao việc, Lan còn hỏi ý bạn. Hàng 2: câu 4, Lan dời hộp khi Minh phàn nàn, dẫn tới nhận định Lan biết điều chỉnh, lý giải: Lan sửa cách làm thay vì cãi. Hàng 3 có dấu gạch chéo: chi tiết "Lan là lớp trưởng" không có trong văn bản nên không được dùng.</desc>
  <style>.k19a{fill:#fff;stroke:#10233f;stroke-width:2}.k19b{fill:#eef3f8;stroke:#10233f;stroke-width:2;stroke-dasharray:6 4}.k19h{font:700 15px system-ui,sans-serif;fill:#10233f}.k19t{font:13px system-ui,sans-serif;fill:#10233f}.k19r{stroke:#10233f;stroke-width:2;marker-end:url(#k19cb-ar)}</style>
  <defs><marker id="k19cb-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#10233f"/></marker></defs>
  <text x="20" y="28" class="k19h">Chi tiết trong văn bản</text><text x="270" y="28" class="k19h">Nhận định</text><text x="490" y="28" class="k19h">Lý giải</text>
  <rect x="20" y="42" width="210" height="64" class="k19a"/><text x="30" y="66" class="k19t">Câu 2: "đặt một hộp giấy…</text><text x="30" y="86" class="k19t">và mời các bạn góp ý"</text>
  <rect x="270" y="42" width="180" height="64" class="k19a"/><text x="280" y="66" class="k19t">Lan chủ động,</text><text x="280" y="86" class="k19t">biết lắng nghe</text>
  <rect x="490" y="42" width="210" height="64" class="k19a"/><text x="500" y="66" class="k19t">Không ai giao việc;</text><text x="500" y="86" class="k19t">Lan còn hỏi ý các bạn</text>
  <rect x="20" y="126" width="210" height="64" class="k19a"/><text x="30" y="150" class="k19t">Câu 4: Minh chê chiếm chỗ,</text><text x="30" y="170" class="k19t">Lan "dời hộp xuống gầm bàn"</text>
  <rect x="270" y="126" width="180" height="64" class="k19a"/><text x="280" y="150" class="k19t">Lan biết điều chỉnh</text><text x="280" y="170" class="k19t">cách làm</text>
  <rect x="490" y="126" width="210" height="64" class="k19a"/><text x="500" y="150" class="k19t">Lan sửa cách đặt hộp</text><text x="500" y="170" class="k19t">thay vì cãi lại bạn</text>
  <path d="M230 74H266M450 74H486M230 158H266M450 158H486" class="k19r"/>
  <rect x="20" y="214" width="210" height="52" class="k19b"/><text x="30" y="245" class="k19t">✗ "Lan là lớp trưởng"</text>
  <path d="M20 214L230 266M230 214L20 266" stroke="#a33" stroke-width="2"/>
  <text x="250" y="236" class="k19t">Không có trong câu nào của đoạn văn → không dùng làm bằng chứng.</text>
  <text x="250" y="256" class="k19t">Khung viền đứt + dấu ✗ = chi tiết bị loại.</text>
  <text x="20" y="292" class="k19t">Mũi tên đọc từ trái sang phải: chi tiết → nhận định → lý giải.</text>
</svg>
<figcaption>Hình 1. Sơ đồ chi tiết → nhận định → lý giải với đoạn văn tự viết về Lan (minh họa nguyên bản).</figcaption>
</figure>

Khi chiếu hoặc vẽ lên bảng, GV che cột "Lý giải" và hỏi: "Vì sao câu 2 lại cho thấy Lan chủ động?". Học sinh tự điền, sau đó mới mở. Hàng có dấu ✗ dùng để hỏi: "Em tìm thấy chữ 'lớp trưởng' ở câu nào?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thẻ giấy, bút màu | In đoạn văn, cắt thẻ chi tiết/nhận định/lý giải cho nhóm xếp | Rẻ, không cần mạng | GV mất thời gian cắt thẻ | **Mặc định** cho tiết học |
| AI chat (cho GV) | Prompt `p-k19-cb` gợi ý phản hồi cho đoạn viết đã bỏ tên, theo rubric 3 tiêu chí | Tùy dịch vụ, kiểm tra trang chính thức | Có thể khen sai, bịa chi tiết, viết lại cả đoạn | Khi GV cần phản hồi nhanh cho nhiều bài |
| AI Agent | Gom phản hồi nháp vào bảng cho cả lớp | Cần môi trường được phép | Không tự gửi học sinh, không lưu tên | Tổ thử nghiệm, có người duyệt |
| Nền tảng sẵn có | Trình chiếu sơ đồ, bảng tương tác có sẵn của trường | Theo thiết bị trường | Phụ thuộc máy chiếu | Lớp có màn hình chung |

Học sinh không cần dùng AI trong tiết này. Kit không gắn mô phỏng; đồ dùng là thẻ giấy và đoạn văn in.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước 1 ngày).** In đoạn văn có đánh số câu (1 bản/học sinh) và phiếu học tập mục 6. Cắt bộ thẻ cho 9 nhóm 4 em: 5 thẻ chi tiết (mỗi câu một thẻ), 4 thẻ nhận định, 4 thẻ lý giải, 2 thẻ "bẫy" ("Lan là lớp trưởng", "Lan được cô khen"). Lỗi thường gặp: quên đánh số câu, học sinh không chỉ được vị trí. Cách sửa: in số câu đậm trong ngoặc.

**Bước 2. Tự làm trước phiếu.** GV tự viết 3 câu ý kiến – bằng chứng – lý giải, so với đáp án mục 7. Nếu câu của mình có chữ "chắc là", "có lẽ" mà không chỉ câu nào, sửa lại trước khi dạy.

**Bước 3. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Đọc to đoạn văn; hỏi "Lan đã làm những việc gì?" | Kể lại theo thứ tự câu 1–5 |
| 5–10 | Challenge | Hỏi "Lan là người thế nào? Chữ nào trong đoạn chứng minh?"; không nhận xét đúng sai | Nhóm ghi một nhận định lên thẻ trắng |
| 10–20 | Concept | Phát thẻ; yêu cầu chia hai cột "có trong văn bản" / "em suy ra" | Xếp thẻ, loại 2 thẻ bẫy, nói lý do |
| 20–27 | Concept | Vẽ sơ đồ Hình 1, che cột lý giải | Nối chi tiết → nhận định, đề xuất lý giải |
| 27–40 | Conclusion | Đi quanh lớp, hỏi "câu số mấy?" | Viết 3 câu trên phiếu, đổi phiếu với bạn để đối chiếu rubric |
| 40–45 | Conclusion | Mời 2 cặp đọc câu đã sửa sau góp ý | Phiếu ra cửa: một câu ý kiến có bằng chứng |

Lỗi thường gặp khi dạy: GV nói ngay "Lan chủ động" ở phút 5. Cách sửa: chờ mọi nhóm có thẻ nhận định, rồi mới so sánh.

**Bước 4. Dùng prompt `p-k19-cb` để gợi ý phản hồi (sau giờ, tùy chọn).** Chọn 3–5 bài, gõ lại thành văn bản và **xóa tên, mã học sinh**. Dán đoạn văn gốc và bài viết vào biến của prompt. Đọc gợi ý: gạch mọi câu AI thêm sự việc ngoài văn bản, mọi câu viết lại thay học sinh. GV tự viết phản hồi cuối bằng lời của mình. AI không cho điểm.

**Bước 5. Storyboard video (khoảng 60 giây) cho học sinh vắng hoặc ôn tập.** Quay tay và thẻ giấy, không quay mặt học sinh.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Đoạn văn in, ngón tay chỉ câu 2 | "Lan đặt hộp giấy và mời các bạn góp ý." |
| 2 | Hai cột thẻ "có trong văn bản" / "em suy ra" | "Điều văn bản kể và điều em nghĩ là hai việc khác nhau." |
| 3 | Thẻ "Lan là lớp trưởng" bị gạch | "Không có trong đoạn văn thì không dùng làm bằng chứng." |
| 4 | Ba thẻ nối mũi tên | "Ý kiến – bằng chứng – lý giải." |
| 5 | Bàn tay viết câu hoàn chỉnh | "Lan chủ động, vì Lan tự đặt hộp giấy khi không ai giao việc." |

## 6. Thực hành có hướng dẫn

GV tự làm, sau đó dùng với lớp:

1. Đọc đoạn văn, gạch chân mọi động từ chỉ hành động của Lan (thấy, đặt, mời, dán, dời, chia).
2. Viết hai nhận định khác nhau về Lan, mỗi nhận định dựa trên câu khác nhau.
3. Điền prompt `p-k19-cb`: *doan_van_goc* = đoạn văn trên, *bai_viet_hs* = một bài đã bỏ tên, *lop* = 6. Kiểm tra xem gợi ý có giữ nguyên câu chữ học sinh không.
4. In phiếu, tự làm, so với đáp án mục 7.

**Phiếu học tập – Nhân vật và bằng chứng** (in A4; bản giấy dùng được khi không có màn hình)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Bài 1. Đọc đoạn văn về Lan (đã đánh số câu). Gạch chân 2 chi tiết cho thấy Lan quan tâm đến việc chung.

Bài 2. Đánh dấu Q (quan sát – có trong văn bản) hoặc S (suy luận – em rút ra):
a) Lan dán mẩu giấy lên hộp. …  b) Lan không thích lãng phí. …  c) Lan chia giấy cho các bạn làm nháp. …  d) Lan biết lắng nghe. …

Bài 3. Câu "Lan tốt bụng vì Lan là lớp trưởng" sai ở đâu? Sửa lại bằng một chi tiết có trong đoạn văn.

Bài 4. Hoàn thành sơ đồ:
Chi tiết (câu số …): "……………" → Nhận định: …………… → Lý giải: ……………

Bài 5. Viết 3 câu: câu 1 nêu ý kiến, câu 2 dẫn bằng chứng có ngoặc kép và số câu, câu 3 lý giải.

Phiếu ra cửa: "Em biết Lan là người …… vì trong câu …… có chi tiết ……"

## 7. Kiểm tra sản phẩm

Đáp án:

| Bài | Đáp án | Ghi chú |
|---|---|---|
| 1 | Hai chi tiết trong các câu 2, 3, 4, 5 | Câu 1 mới là "thấy", chưa là hành động vì việc chung |
| 2 | a) Q; b) S; c) Q; d) S | b và d phải dựa vào chi tiết khác mới có căn cứ |
| 3 | Văn bản không nói Lan là lớp trưởng; ví dụ sửa: "…vì Lan chia giấy cho các bạn làm nháp (câu 5)" | Chấp nhận nhận định khác nếu có chi tiết đúng |
| 4 | Ví dụ: câu 4 "dời hộp xuống gầm bàn giáo viên" → biết điều chỉnh → Lan sửa cách làm khi bạn góp ý | |
| 5 | Mẫu: "Lan là người chủ động. Lan tự 'đặt một hộp giấy tái sử dụng cạnh bàn' (câu 2). Không ai giao việc, Lan tự tìm cách giảm bỏ giấy." | Không yêu cầu đúng câu chữ mẫu |

Lỗi thường gặp và cách hỗ trợ:

- Dẫn sự việc ngoài văn bản: hỏi "câu số mấy?", cho em tự dò lại đoạn văn.
- Chép cả đoạn: yêu cầu chọn đúng một cụm từ, đặt trong ngoặc kép.
- Lý giải lặp lại bằng chứng: hỏi "điều đó cho thấy gì về Lan?".
- Nhận định quá rộng ("Lan hoàn hảo"): hỏi "trong đoạn này, em thấy Lan thế nào?".

Checklist GV trước khi dùng gợi ý AI:

- [ ] Đã xóa tên, mã học sinh trong bài viết dán vào AI.
- [ ] Gợi ý không thêm nhân vật, sự việc ngoài đoạn văn.
- [ ] Gợi ý không viết lại cả đoạn thay học sinh.
- [ ] Gợi ý bám đúng ba tiêu chí rubric, không cho điểm.
- [ ] Phản hồi cuối do GV viết, có một việc cụ thể để học sinh sửa.

Ca kiểm thử khi đọc phản hồi AI:

| Bài viết đầu vào | Phản hồi đúng phải |
|---|---|
| "Lan tốt bụng." | Chỉ ra thiếu bằng chứng và lý giải, gợi ý tìm câu 2 hoặc 5 |
| "Lan chủ động vì Lan là lớp trưởng." | Nói rõ chi tiết không có trong văn bản |
| Bài đủ ba phần | Ghi nhận cụ thể, không đòi thêm sự việc mới |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: học sinh tự viết đoạn văn 4–5 câu về một nhân vật tưởng tượng làm một việc nhỏ ở trường, đổi cho bạn, bạn viết 3 câu có bằng chứng. Người viết kiểm tra bạn có "thêm thắt" không. Nhóm khá áp dụng cùng sơ đồ cho một văn bản trong sách giáo khoa; GV kiểm tra trích dẫn trong SGK trước khi dùng.

Không có máy chiếu, không có mạng: toàn bộ tiết làm bằng bản in và thẻ giấy; sơ đồ vẽ phấn ba cột trên bảng. Lớp đông: mỗi bàn một bộ thẻ, GV chỉ thu phiếu ra cửa.

Nhận xét theo hướng giúp tiến bộ: "`HS_DEMO_14` đã trích đúng câu 2. Em thêm một câu giải thích vì sao việc đó cho thấy Lan chủ động." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu mức hay ngưỡng. AI không chấm, không xếp loại. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 40 phút để TTCM tập huấn tổ Ngữ văn (mỗi GV tự làm, TTCM không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng kết quả giả lập mục 1; GV kể lỗi tương tự ở lớp mình | "Vì sao 'thiếu dẫn chứng' bên lề chưa đủ?" |
| 5–12 | TTCM demo Context – Challenge với đoạn văn Lan; tổ đóng vai học sinh | "GV có nên nêu nhận định trước không?" |
| 12–20 | Mỗi GV xếp bộ thẻ, loại thẻ bẫy, viết 3 câu | "Thẻ nào là suy luận có căn cứ?" |
| 20–32 | TTCM demo cách kiểm tra câu trích sai: dán bài giả có chi tiết bịa vào prompt `p-k19-cb`, cả tổ soát gợi ý AI theo checklist mục 7 | "AI đã thêm sự việc nào ngoài văn bản?" |
| 32–40 | Góp ý đồng đẳng theo cặp; thống nhất lịch dự giờ và minh chứng | "Dự giờ quan sát điều gì?" |

Bản 15 phút: giữ phút 0–5 và 20–32, phần thẻ GV tự làm ở nhà. Hoạt động đồng đẳng: dự giờ chéo, người dự ghi lại hai câu học sinh nói có số câu trong văn bản. Hỗ trợ 1:1: GV chưa dùng AI chỉ làm phần thẻ và rubric; TTCM ngồi cạnh khi GV soát gợi ý AI lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ dùng tiêu chí "Bằng chứng từ văn bản" để quan sát, không đếm số học sinh dùng máy.

Minh chứng nộp: **P5** – prompt `p-k19-cb` đã điền với bài viết bỏ tên và bản phản hồi GV đã sửa; **P7** – phiếu dự giờ có ghi câu nói học sinh, ảnh phiếu ra cửa đã che tên.

Hành động tiếp theo: trong ba tuần, dùng cùng sơ đồ cho một văn bản trong SGK; tổ so tỷ lệ bài có đủ ba phần ở đầu và cuối chủ đề.
