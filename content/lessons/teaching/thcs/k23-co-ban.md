---
id: kit-k23-co-ban
kind: kit
code: K23
title: Tế bào động vật và tế bào thực vật – vảy hành có lục lạp không?
summary: Kit giúp GV lớp 6 tổ chức tiết 45 phút quan sát tế bào vảy hành, đối chiếu với tế bào lá và tế bào động vật trên Lab L14 phần Tế bào, để học sinh phân biệt màng, thành, nhân, lục lạp, không bào và sửa quan niệm "tế bào thực vật nào cũng có lục lạp".
levels: [THCS]
grades: ["6"]
subject: Khoa học tự nhiên – Sinh học
topic: Cấu tạo tế bào động vật và tế bào thực vật, chức năng các thành phần chính
pedagogicalProblem: Học sinh học thuộc hình vẽ tế bào trong sách nhưng nhầm màng với thành tế bào, cho rằng tế bào động vật có thành, mọi tế bào thực vật đều có lục lạp và không liên hệ được hình vẽ với tế bào thật dưới kính hiển vi.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh chỉ và gọi tên đúng thành tế bào, nhân, tế bào chất, không bào trên tiêu bản vảy hành hoặc ảnh tự vẽ
  - Học sinh xếp đúng 6 thành phần vào nhóm có ở cả hai loại tế bào hoặc chỉ ở tế bào thực vật, kèm một chức năng
  - Học sinh giải thích được vì sao tế bào vảy hành không có lục lạp dù là tế bào thực vật
prerequisites:
  - Học sinh đã biết tế bào là đơn vị cấu tạo của cơ thể sống
  - Trường có kính hiển vi quang học hoặc GV dùng Lab L14 và hình in nếu không có
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k23-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [tế bào, tế bào động vật, tế bào thực vật, lục lạp, thành tế bào, màng tế bào, vảy hành, kính hiển vi, KHTN 6, sinh học THCS, L14]
assessment:
  rubric:
    - criterion: Nhận biết thành phần tế bào
      levels:
        - Nhầm màng với thành, gọi sai nhân
        - Gọi đúng tên trên hình sách, chưa nhận ra trên tiêu bản
        - Chỉ đúng thành, nhân, không bào trên tiêu bản hoặc hình tự vẽ
        - Như mức 2 và nêu đúng chức năng từng thành phần
    - criterion: So sánh hai loại tế bào
      levels:
        - Cho rằng tế bào động vật có thành hoặc lục lạp
        - Xếp đúng 3–4 trên 6 thành phần
        - Xếp đúng cả 6 thành phần
        - Như mức 2 và giải thích được trường hợp vảy hành không có lục lạp
    - criterion: Tổ chức quan sát
      levels:
        - Chỉ chiếu hình sách, học sinh chép
        - Có kính hiển vi nhưng GV tự chỉnh, học sinh nhìn lướt
        - Học sinh tự quan sát, vẽ lại những gì thấy, rồi mới đối chiếu Lab L14
        - Như mức 2, có câu hỏi phân biệt "thấy được" và "biết từ sách"
  questions:
    - q: Thành phần nào có ở cả tế bào động vật và tế bào thực vật?
      options: [Thành tế bào, Lục lạp, Màng tế bào, Không bào trung tâm lớn]
      answer: 2
      explain: Màng, tế bào chất và nhân có ở cả hai; thành tế bào, lục lạp và không bào trung tâm lớn là đặc điểm của tế bào thực vật.
    - q: Vì sao trên tiêu bản vảy hành không thấy lục lạp?
      options:
        - Vì vảy hành là tế bào động vật
        - Vì vảy hành nằm trong củ, không nhận ánh sáng nên tế bào không có lục lạp
        - Vì kính hiển vi chưa đủ mạnh
      answer: 1
      explain: Lục lạp chỉ có ở tế bào thực vật, nhưng không phải tế bào thực vật nào cũng có; tế bào ở phần không quang hợp như vảy hành, rễ thường không có lục lạp.
    - q: Chức năng chính của thành tế bào là gì?
      options:
        - Điều khiển mọi hoạt động sống
        - Bảo vệ và giữ hình dạng ổn định cho tế bào thực vật
        - Thực hiện quang hợp
      answer: 1
      explain: Điều khiển là chức năng của nhân; quang hợp diễn ra ở lục lạp.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn KHTN THCS (Sinh học)
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 6C **Trường Minh Họa** (trường giả lập, 35 học sinh `HS_DEMO_01`–`HS_DEMO_35`) vừa học bài tế bào bằng hình trong sách. Tiết thực hành, GV C cho xem tiêu bản vảy hành và hỏi: "Đây là tế bào gì? Em thấy những phần nào?".

| Câu trả lời (dữ liệu giả lập) | Số HS |
|---|---:|
| "Tế bào thực vật vì có thành" và chỉ đúng thành, nhân | 7 |
| "Tế bào thực vật" nhưng tìm mãi không thấy lục lạp, cho là kính hỏng | 12 |
| "Tế bào động vật vì không có màu xanh" | 9 |
| Gọi đường viền ngoài là "màng" và nói tế bào động vật cũng có | 5 |
| Không nhìn được qua kính | 2 |

Học sinh nhớ hình chứ chưa hiểu tế bào. Nếu GV chỉ chiếu lại hình sách, các em sẽ giữ quy tắc sai "thực vật = có màu xanh", và sang bài quang hợp sẽ khó hiểu vì sao rễ cây không quang hợp.

## 2. Hiểu bản chất

**Tế bào** là đơn vị cấu tạo và chức năng của cơ thể sống. Tế bào động vật và thực vật đều có **màng tế bào**, **tế bào chất** và **nhân**. Tế bào thực vật có thêm **thành tế bào** bên ngoài màng, thường có **không bào trung tâm lớn**, và tế bào ở phần xanh của cây có **lục lạp** để quang hợp.

Ẩn dụ: một ngôi nhà. Hàng rào cứng quanh nhà là thành tế bào; tường có cửa ra vào là màng (chọn cho thứ gì vào, ra); phòng điều hành là nhân; khoảng trong nhà là tế bào chất; tấm pin mặt trời trên mái là lục lạp. Nhà trong hầm (vảy hành, rễ) không lắp pin mặt trời vì không có nắng, nhưng vẫn có hàng rào.

Ví dụ đúng: tế bào lá cây có thành, màng, nhân, lục lạp, không bào. Phản ví dụ: "Tế bào vảy hành không có màu xanh nên là tế bào động vật" – sai, vảy hành vẫn có thành tế bào; thiếu lục lạp vì không quang hợp.

| Thành phần | Có ở | Chức năng | Dễ nhầm |
|---|---|---|---|
| Màng tế bào | Cả hai | Bao bọc, kiểm soát trao đổi chất | Thành tế bào |
| Thành tế bào | Chỉ thực vật | Bảo vệ, giữ hình dạng | "Màng dày" |
| Nhân | Cả hai | Chứa vật chất di truyền, điều khiển hoạt động | Không bào |
| Tế bào chất | Cả hai | Nơi diễn ra phần lớn hoạt động sống | Nước trong tế bào |
| Lục lạp | Chỉ thực vật, ở phần xanh | Quang hợp | "Mọi tế bào cây đều có" |
| Không bào trung tâm lớn | Đặc trưng thực vật | Chứa nước, chất hòa tan | Nhân |

Sơ đồ trong bài và Lab L14 là hình đơn giản hóa, không theo tỉ lệ. Tế bào nhân sơ (vi khuẩn) học ở phần khác; bài này chỉ so hai loại tế bào nhân thực.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): nêu được cấu tạo, chức năng các thành phần chính của tế bào; phân biệt tế bào động vật và thực vật; quan sát được tế bào bằng kính hiển vi. GV đối chiếu nguyên văn yêu cầu cần đạt môn KHTN lớp 6 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và SGK đang dùng; bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Củ hành trắng và lá hành xanh cùng một cây |
| Challenge | "Tế bào vảy hành có lục lạp không?" Dự đoán, rồi quan sát |
| Concept | Tiêu bản vảy hành, Lab L14 phần Tế bào, bảng so sánh 6 thành phần |
| Conclusion | Lục lạp chỉ có ở tế bào thực vật, nhưng không phải tế bào thực vật nào cũng có |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài nối hình trong sách với vật thật, dạy học sinh phân biệt "điều em thấy" với "điều em đã biết từ sách". Dấu hiệu đúng: học sinh tự nhìn kính và vẽ lại; GV hỏi "em thấy gì, chưa thấy gì?"; bảng so sánh có lý do. Dấu hiệu chưa đúng: chỉ chiếu hình đẹp; học sinh tô màu xanh cho mọi tế bào thực vật; nói "tế bào động vật có thành mỏng".

Ba câu hỏi trao đổi với GV:

1. "Bao nhiêu em nhìn được tế bào qua kính, các em vẽ lại được những phần nào?"
2. "Khi học sinh hỏi 'sao không có lục lạp', thầy cô dẫn dắt thế nào?"
3. "Lớp không đủ kính thì thay bằng gì để học sinh vẫn quan sát?"

## 3. Quan sát trực quan

Quan sát: ba tế bào. Tế bào nào có thành? Tế bào nào có lục lạp? Tế bào vảy hành giống tế bào nào hơn?

<figure class="visual">
<svg viewBox="0 0 720 260" role="img" aria-labelledby="k23cb-fig1-t k23cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k23cb-fig1-t">So sánh tế bào động vật, tế bào vảy hành và tế bào lá</title>
  <desc id="k23cb-fig1-d">Ba sơ đồ. Tế bào động vật hình gần tròn: một đường viền mảnh là màng, nhân ở giữa, không có thành. Tế bào vảy hành hình chữ nhật dài: viền ngoài dày là thành, bên trong viền mảnh là màng, nhân nằm sát thành, không bào lớn chiếm giữa, không có lục lạp. Tế bào lá hình chữ nhật: có thành, màng, nhân, không bào và nhiều lục lạp hình bầu dục có gạch ngang. Chú thích ghi tên từng thành phần.</desc>
  <style>.k23cb-w{fill:none;stroke:#10233f;stroke-width:6}.k23cb-m{fill:#fff;stroke:#10233f;stroke-width:1.5}.k23cb-v{fill:#e3eef9;stroke:#10233f;stroke-width:1;stroke-dasharray:4 3}.k23cb-n{fill:#b9c6d6;stroke:#10233f;stroke-width:1.5}.k23cb-l{fill:#cde8c4;stroke:#1e4d16;stroke-width:1.5}.k23cb-t{font:700 14px system-ui,sans-serif;fill:#10233f}.k23cb-s{font:12px system-ui,sans-serif;fill:#334}</style>
  <defs><g id="k23cb-cl"><ellipse rx="11" ry="6" class="k23cb-l"/><line x1="-7" y1="0" x2="7" y2="0" stroke="#1e4d16"/></g></defs>
  <ellipse cx="120" cy="115" rx="85" ry="70" class="k23cb-m"/><circle cx="120" cy="115" r="20" class="k23cb-n"/>
  <text x="120" y="215" text-anchor="middle" class="k23cb-t">Tế bào động vật</text><text x="120" y="233" text-anchor="middle" class="k23cb-s">màng, tế bào chất, nhân; không thành</text>
  <rect x="270" y="45" width="180" height="140" class="k23cb-w"/><rect x="276" y="51" width="168" height="128" class="k23cb-m"/><rect x="308" y="65" width="124" height="100" rx="12" class="k23cb-v"/><circle cx="290" cy="80" r="11" class="k23cb-n"/>
  <text x="360" y="215" text-anchor="middle" class="k23cb-t">Tế bào vảy hành</text><text x="360" y="233" text-anchor="middle" class="k23cb-s">có thành, không bào lớn; không lục lạp</text>
  <rect x="510" y="45" width="180" height="140" class="k23cb-w"/><rect x="516" y="51" width="168" height="128" class="k23cb-m"/><rect x="560" y="75" width="90" height="80" rx="12" class="k23cb-v"/><circle cx="538" cy="160" r="11" class="k23cb-n"/>
  <use href="#k23cb-cl" x="535" y="70"/><use href="#k23cb-cl" x="580" y="62"/><use href="#k23cb-cl" x="630" y="64"/><use href="#k23cb-cl" x="668" y="90"/><use href="#k23cb-cl" x="668" y="135"/><use href="#k23cb-cl" x="625" y="168"/><use href="#k23cb-cl" x="535" y="115"/>
  <text x="600" y="215" text-anchor="middle" class="k23cb-t">Tế bào lá</text><text x="600" y="233" text-anchor="middle" class="k23cb-s">có thành, không bào, nhiều lục lạp</text>
  <text x="360" y="120" text-anchor="middle" class="k23cb-s">không bào</text><text x="360" y="38" text-anchor="middle" class="k23cb-s">thành (viền dày) – màng (viền mảnh)</text>
  <text x="360" y="254" text-anchor="middle" class="k23cb-s">Lục lạp vẽ hình bầu dục có gạch ngang; nhân vẽ hình tròn đặc.</text>
</svg>
<figcaption>Hình 1. Ba tế bào đơn giản hóa, không theo tỉ lệ; tế bào vảy hành có thành nhưng không có lục lạp (minh họa nguyên bản).</figcaption>
</figure>

Lục lạp phân biệt bằng hình dạng (bầu dục có gạch), thành phân biệt bằng nét dày, nên in đen trắng vẫn đọc được. Sau đó mở Lab L14 phần Tế bào, bấm từng bào quan để đọc chức năng.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: kính hiển vi, vảy hành | Học sinh làm tiêu bản, vẽ lại | Cần kính hiển vi; hành rẻ | Ít kính thì phải chia lượt | **Mặc định** khi có kính |
| AI chat (cho GV) | Gợi ý ẩn dụ, câu hỏi phân hóa qua prompt `p-k23-cb` | Kiểm tra trang chính thức | Có thể nói "mọi tế bào thực vật có lục lạp", bịa bào quan | Cần thêm câu hỏi |
| AI Agent | Tạo nhiều bộ thẻ ghép tên – chức năng | Cần môi trường được phép | Phải soát từng thẻ | Tổ làm bộ ôn tập |
| Nền tảng sẵn có: Lab L14 | Phần Tế bào: bấm bào quan, đọc chức năng, bài so sánh có phản hồi | Trình duyệt, không gửi dữ liệu | Hình đơn giản hóa, không thay kính hiển vi | Đối chiếu sau khi quan sát thật |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị (trước 1 ngày).** Mỗi nhóm: 1 kính hiển vi, lam kính, lamen, ống nhỏ giọt, nước sạch, kim mũi mác hoặc tăm, một miếng vảy hành tây (GV cắt sẵn, học sinh không dùng dao). Nếu phòng thí nghiệm có dung dịch iốt loãng để nhuộm, GV nhỏ giúp. Lỗi thường gặp: lớp vảy dày, chồng nhiều lớp tế bào nên nhìn tối. Sửa: bóc lớp màng mỏng trong suốt ở mặt trong vảy.

**Bước 2. Làm thử tiêu bản.** Nhỏ một giọt nước lên lam kính, trải phẳng lớp biểu bì mỏng, đặt lamen nghiêng một cạnh rồi hạ từ từ để không có bọt khí. Quan sát vật kính 10×, thị kính 10× (phóng đại 100 lần). Thấy các ô gần chữ nhật xếp sát nhau, mỗi ô có chấm nhân. Lỗi: nhầm bọt khí (tròn, viền đen dày) với tế bào. Sửa: cho học sinh xem riêng một bọt khí để so.

**Bước 3. Thử Lab L14 phần Tế bào.** Bấm **Thành tế bào**: hình tế bào động vật báo không có. Bấm **Lục lạp**: chỉ tế bào thực vật có. Làm bài so sánh 6 đặc điểm, bấm **Kiểm tra so sánh**, đọc phản hồi; bấm **Làm lại hoạt động 3** trước giờ dạy.

**Bước 4. Prompt `p-k23-cb` (tùy chọn).** Điền lớp, thiết bị, lỗi đã gặp. Soát đầu ra: gạch câu nào nói tế bào động vật có thành, hay mọi tế bào thực vật có lục lạp.

**Bước 5. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Đưa củ hành và lá hành: "cùng một cây, khác màu – tế bào có khác?" | Nêu dự đoán |
| 5–8 | Challenge | "Tế bào vảy hành có lục lạp không?" | Ghi Có/Không và lý do |
| 8–25 | Concept | Hướng dẫn làm tiêu bản, đi từng nhóm chỉnh nét | Làm tiêu bản, vẽ lại 3–4 tế bào |
| 25–33 | Concept | Chiếu Hình 1, so với hình học sinh vẽ | Gọi tên thành, nhân, không bào |
| 33–40 | Concept | Mở Lab L14 phần Tế bào, gọi 2 em lên bấm | Làm phiếu bài 3 |
| 40–45 | Conclusion | Mời nhóm dự đoán "Có" giải thích lại | Phiếu ra cửa |

**Bước 6. Storyboard video 60 giây** (dùng khi lớp ít kính hoặc để ôn; chỉ quay tay và màn hình kính):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Củ hành và lá hành | "Cùng một cây hành." |
| 2 | Bóc lớp biểu bì mỏng | "Lớp vảy mỏng, trong suốt." |
| 3 | Đặt lamen nghiêng | "Hạ lamen chậm để tránh bọt khí." |
| 4 | Hình qua kính: các ô chữ nhật, có nhân | "Thấy thành tế bào và nhân." |
| 5 | Đặt cạnh sơ đồ tế bào lá | "Vảy hành không có lục lạp." |

## 6. Thực hành có hướng dẫn

GV tự làm một tiêu bản và vẽ lại; làm bài so sánh trên Lab L14 phần Tế bào; chạy prompt `p-k23-cb` với *lop* = 6, *thiet_bi* = "4 kính hiển vi, lam kính", *loi_thuong_gap* = "nghĩ vảy hành là tế bào động vật", và giữ lại một câu hỏi tốt hơn phiếu dưới đây.

**Phiếu học tập – Tế bào vảy hành** (bản in A4 đen trắng; lớp không có kính dùng Hình 1 in kèm; dữ liệu giả lập)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Vẽ 3 tế bào vảy hành em quan sát được. Ghi tên các phần em **thấy được**.

Bài 2. Những phần nào em biết có trong tế bào nhưng **chưa thấy rõ** qua kính?

Bài 3. Đánh dấu ✓:

| Thành phần | Cả hai loại | Chỉ tế bào thực vật | Chức năng |
|---|---|---|---|
| Màng tế bào | | | |
| Thành tế bào | | | |
| Nhân | | | |
| Tế bào chất | | | |
| Lục lạp | | | |
| Không bào trung tâm lớn | | | |

Bài 4. `HS_DEMO_18` nói: "Vảy hành không xanh nên là tế bào động vật." Khoanh **Đúng**/**Sai** và giải thích.

Bài 5. Tế bào rễ cây có lục lạp không? Vì sao?

Phiếu ra cửa: "Tế bào vảy hành là tế bào thực vật vì …… nhưng không có lục lạp vì ……"

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 1 | Các ô gần chữ nhật xếp sát nhau; thấy thành (viền), nhân (chấm đậm, rõ hơn khi nhuộm) |
| 2 | Màng tế bào (sát thành, khó tách), không bào, tế bào chất |
| 3 | Cả hai: màng (bao bọc, trao đổi chất), nhân (điều khiển), tế bào chất (nơi diễn ra hoạt động sống). Chỉ thực vật: thành (bảo vệ, giữ hình dạng), lục lạp (quang hợp), không bào trung tâm lớn (chứa nước, chất hòa tan) |
| 4 | Sai – có thành tế bào; không xanh vì không có lục lạp |
| 5 | Thường không, vì rễ ở trong đất, không quang hợp |

Lỗi thường gặp: nhầm bọt khí với tế bào (so hình bọt khí riêng); gọi viền ngoài là màng (chỉ nét dày – thành, nét mảnh bên trong – màng); tô xanh mọi tế bào thực vật (hỏi "phần này của cây có nắng không?"); nhầm không bào với nhân (nhân nhỏ, đậm; không bào lớn, trong).

- [ ] Vảy hành đã cắt sẵn; học sinh không dùng dao.
- [ ] Kính hiển vi đã thử, có ít nhất một tiêu bản mẫu chuẩn.
- [ ] Đầu ra AI không có câu "tế bào động vật có thành" hay "mọi tế bào thực vật có lục lạp".
- [ ] Hình vẽ học sinh dùng làm minh chứng đã che tên.

| Ca kiểm thử Lab L14 phần Tế bào | Kết quả đúng |
|---|---|
| Bấm Thành tế bào, xem tế bào động vật | Báo không có |
| Bài so sánh: Màng tế bào → Chỉ tế bào thực vật | Báo chưa đúng, giải thích có ở cả hai |
| Không bào trung tâm lớn → Chỉ tế bào thực vật | Đúng |

## 8. Vận dụng sáng tạo

Tình huống mới: so tế bào lá rong đuôi chó (nếu có) với vảy hành – học sinh dự đoán trước có lục lạp không. Nhóm khá làm mô hình tế bào thực vật bằng hộp nhựa (thành), túi nilon kéo khóa (màng), túi nước nhỏ (không bào), viên bi (nhân), hạt đậu xanh (lục lạp), rồi giải thích từng vật thay cho phần nào.

Không có kính hiển vi: dùng Hình 1 in và Lab L14 nếu có máy chiếu; nếu không có điện, phát phiếu kèm hình in đen trắng và bộ thẻ "tên – chức năng" để ghép. Lớp nhiều trình độ: nhóm cần hỗ trợ chỉ làm bài 3 với thẻ; nhóm khá làm bài 5 và mô hình.

Nhận xét theo hướng tiến bộ: "`HS_DEMO_04` vẽ rõ thành và nhân; lần sau ghi thêm phần em chưa thấy được." Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm, mức. AI không chấm hình vẽ học sinh. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 40 phút cho TTCM tổ KHTN, buổi sinh hoạt chuyên môn tại phòng thí nghiệm:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng trả lời giả lập mục 1 | "Quy tắc sai nào học sinh đang dùng?" |
| 5–20 | Mỗi GV làm một tiêu bản vảy hành, chụp qua thị kính bằng điện thoại (không có người) | "Bọt khí khác tế bào thế nào?" |
| 20–28 | GV làm bài so sánh trên Lab L14 phần Tế bào, cố ý chọn sai một ô để đọc phản hồi | "Phản hồi của lab có đủ để học sinh tự sửa không?" |
| 28–35 | Cặp GV đổi phiếu, soát bằng checklist mục 7 | "Câu nào trong phiếu dễ gây hiểu sai?" |
| 35–40 | Chọn lớp dự giờ; minh chứng là hình vẽ tiêu bản che tên | "Dự giờ quan sát học sinh nói gì khi nhìn kính?" |

Bản 15 phút: chỉ phút 0–5 và 20–28. Bản 45 phút: thêm 5 phút chạy prompt `p-k23-cb` và sửa đầu ra.

Đồng đẳng: GV vững thực hành ghép cặp với GV mới, cùng chỉnh kính cho từng nhóm. Hỗ trợ 1:1: TTCM ngồi cạnh khi GV làm tiêu bản lần đầu, để GV tự tay làm.

## 10. Đánh giá

GV tự chấm theo rubric 3 tiêu chí (0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Tổ chức quan sát": học sinh có tự nhìn và vẽ không.

Minh chứng: **P5** – prompt `p-k23-cb` đã điền và câu hỏi GV giữ lại; **P7** – phiếu dự giờ, ảnh tiêu bản qua thị kính (không có người).

Tiếp theo: dùng hình vẽ tiêu bản của học sinh làm điểm xuất phát cho bài từ tế bào đến mô, cơ quan; tổ ghi số học sinh giải thích đúng bài 4 ở đầu và cuối chủ đề.
