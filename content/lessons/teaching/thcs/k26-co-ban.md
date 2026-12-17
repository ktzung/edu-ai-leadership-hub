---
id: kit-k26-co-ban
kind: kit
code: K26
title: Hội thoại du lịch tiếng Anh – hỏi và chỉ đường lịch sự trên bản đồ phố
summary: Học sinh thuộc từng cụm "turn left", "go straight" nhưng lúng túng khi phải chỉ đường thật và hay đáp cụt lủn. Kit giúp GV tổ chức tiết 45 phút với bản đồ phố tưởng tượng, thẻ vai du khách – người địa phương, Lab L14 phần Hội thoại và phiếu in, không ghi âm giọng học sinh.
levels: [THCS]
grades: ["6", "7"]
subject: Ngoại ngữ
topic: Asking for and giving directions – hội thoại du lịch có ngữ cảnh bản đồ
pedagogicalProblem: Học sinh học cụm từ chỉ đường rời rạc, dịch từng chữ, không gắn với bản đồ và không có câu mở – đóng lịch sự nên hội thoại cứng, dễ gây hiểu lầm.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh chỉ đúng đường từ điểm xuất phát tới 2 địa điểm trên bản đồ phố bằng ít nhất 3 cụm từ chỉ đường
  - Học sinh dùng câu mở và câu đáp lời cảm ơn lịch sự trong hội thoại đóng vai 6 lượt
  - Học sinh chọn đúng 3/3 lượt trong Lab L14 phần Hội thoại và giải thích vì sao phương án còn lại chưa phù hợp
prerequisites:
  - Học sinh biết tên một số địa điểm trong thành phố bằng tiếng Anh
  - GV in bản đồ phố (Hình 1) và thẻ vai cho mỗi cặp
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k26-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [tiếng Anh, hỏi đường, chỉ đường, giving directions, hội thoại du lịch, đóng vai, role-play, bản đồ phố, L14, ngoại ngữ THCS, không ghi âm]
assessment:
  rubric:
    - criterion: Chỉ đường đúng bản đồ
      levels:
        - "Chỉ đường sai hướng hoặc không theo bản đồ"
        - "Đúng hướng nhưng chỉ dùng một cụm từ, thiếu mốc"
        - "Đúng đường, có ít nhất 3 cụm từ và một mốc (opposite, next to)"
        - "Như mức 2, tự sửa khi bạn hỏi lại và đổi được điểm đến khác"
    - criterion: Lịch sự và phù hợp ngữ cảnh
      levels:
        - "Không có câu mở hoặc đáp thiếu lịch sự"
        - "Có câu mở nhưng đáp lời cảm ơn chưa phù hợp"
        - "Mở, đáp và kết thúc hội thoại lịch sự"
        - "Như mức 2, hỏi lại để xác nhận (Sorry, could you say that again?)"
  questions:
    - q: Du khách nói "Thank you so much!". Câu đáp nào phù hợp nhất?
      options:
        - "You're welcome. Enjoy your visit!"
        - "Thank you so much!"
        - "Yes, it is."
      answer: 0
      explain: You're welcome là câu đáp lời cảm ơn; Enjoy your visit! kết thúc thân thiện. Lặp lại lời cảm ơn là chưa phù hợp.
    - q: Trên Hình 1, đi từ ngôi sao dọc Main Street, cửa hàng sách ở đâu?
      options:
        - "On your left, next to the bank"
        - "On your right, opposite the hotel"
        - "At the end of Park Road"
      answer: 1
      explain: Đi về phía đông, phía nam phố nằm bên phải. Bookshop ở phía nam, đối diện Hotel.
    - q: Vì sao bài không ghi âm giọng học sinh rồi gửi lên công cụ AI để chấm phát âm?
      options:
        - "Vì giọng nói là dữ liệu cá nhân của học sinh, không gửi lên AI theo mặc định"
        - "Vì AI không hiểu tiếng Anh"
        - "Vì ghi âm làm tiết học quá vui"
      answer: 0
      explain: Giọng nói là dữ liệu cá nhân. GV nghe và sửa trực tiếp trên lớp; chỉ ghi âm khi có sự đồng ý và lưu cục bộ.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tiếng Anh THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 7C của **Trường Minh Họa** (trường giả lập, 38 học sinh, `HS_DEMO_01`–`HS_DEMO_38`) vừa học các cụm chỉ đường. GV B đóng vai du khách, chỉ vào bản đồ: "Excuse me, where is the bookshop?". Kết quả quan sát 10 cặp (dữ liệu giả lập):

| Hành vi | Số cặp |
|---|---:|
| Đáp đúng đường, có mốc, lịch sự | 2 |
| Nói "Go straight, turn left" nhưng sai hướng trên bản đồ | 4 |
| Đáp một từ ("There!") hoặc chỉ tay | 3 |
| Im lặng, dịch sang tiếng Việt | 1 |

Hệ quả nếu bỏ qua: học sinh thuộc cụm từ nhưng không dùng được khi gặp khách thật, và quen đáp cụt, nghe thiếu lịch sự. Một rủi ro khác: GV định cho học sinh ghi âm bằng điện thoại rồi gửi lên một ứng dụng AI để chấm phát âm. Giọng nói của học sinh là dữ liệu cá nhân; kit này không làm vậy.

## 2. Hiểu bản chất

**Chỉ đường** là nối ba thứ: **hướng đi** (go straight, turn left/right), **mốc** (the bank, the park) và **vị trí** (on your right, opposite, next to). Thiếu mốc, người nghe dễ lạc. **Hội thoại lịch sự** có ba phần: mở (Excuse me…), nội dung, đóng (Thank you – You're welcome).

Ẩn dụ: chỉ đường giống đọc công thức nấu ăn. Chỉ nói "cho muối" mà không nói lúc nào, bao nhiêu thì món hỏng. Phải có thứ tự và mốc.

Ví dụ đúng: "Go straight along Main Street and take the second turning on the left. The gallery is on your right, opposite the park."

Phản ví dụ: "Left, left, there." – không có mốc, không rõ lần rẽ thứ mấy. "On your left" khi người nghe đang quay mặt ngược chiều với người nói – trái/phải tính theo người đi.

| Cụm từ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| opposite | đối diện, bên kia đường | next to (ngay cạnh) |
| take the second turning on the left | rẽ trái ở lối rẽ thứ hai | turn left twice (rẽ trái hai lần) |
| on your right | bên phải của người đi | bên phải trên tờ bản đồ |
| go past | đi qua (không dừng) | go to (đi đến) |
| You're welcome | đáp lời cảm ơn | Welcome! (chào mừng) |

**Yêu cầu cần đạt** bài hướng tới: hỏi và chỉ đường trong tình huống quen thuộc, dùng cụm từ đơn giản và phép lịch sự cơ bản. Đây là diễn đạt của nhóm biên soạn; GV đối chiếu nguyên văn chương trình môn Tiếng Anh cấp THCS trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và đơn vị bài trong SGK trường dùng. Bài không gán mã.

Khung 4C:

| Bước | Trong tiết | Minh chứng hiểu |
|---|---|---|
| Context – Bối cảnh | Du khách lạc đường ở "Minh Hoa Town" (phố tưởng tượng) | Học sinh nêu du khách cần gì |
| Challenge – Thử thách | "Chỉ đường tới Art Gallery sao cho khách không cần hỏi lại" | Câu chỉ đường nháp |
| Concept – Khái niệm | Hướng + mốc + vị trí; câu mở – đóng | Gạch chân 3 phần trong hội thoại mẫu |
| Conclusion – Kết luận | Đóng vai, đổi điểm đến, đổi vai | Cặp đôi trình bày trước lớp |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài luyện giao tiếp có mục đích, không luyện dịch từng câu. Dấu hiệu GV làm đúng: học sinh nói nhiều hơn GV; mỗi câu chỉ đường khớp bản đồ; GV sửa lỗi sau lượt nói, không ngắt giữa câu; không ghi âm gửi AI. Dấu hiệu chưa đúng: cả tiết đọc đồng thanh, học sinh chỉ chép hội thoại, GV dùng ứng dụng thu giọng học sinh khi chưa có đồng ý.

Ba câu hỏi trao đổi với GV:

1. "Có bao nhiêu cặp được nói trọn hội thoại ít nhất một lần?"
2. "Lỗi nào thầy cô sửa ngay, lỗi nào để cuối lượt?"
3. "Học sinh nhút nhát được hỗ trợ thế nào để nói?"

## 3. Quan sát trực quan

Quan sát: đứng ở ngôi sao, mặt hướng về phía đông (sang phải tờ giấy). Lối rẽ thứ hai bên trái là đường nào? Khi đi lên đường đó, Art Gallery ở bên tay nào của em?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k26cb-fig1-t k26cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k26cb-fig1-t">Bản đồ phố tưởng tượng Minh Hoa Town và đường tới Art Gallery</title>
  <desc id="k26cb-fig1-d">Main Street chạy ngang dưới bản đồ. Ngôi sao You are here ở đầu phía tây Main Street. Đi về phía đông: bên trái là Bank, sau đó là lối rẽ thứ nhất Lotus Road, rồi Hotel và Café, tiếp theo là lối rẽ thứ hai Park Road. Bên phải Main Street có Bookshop đối diện Hotel và Bus Station sau Park Road. Trên Park Road, Park ở bên trái, Art Gallery ở bên phải, đối diện Park. Mũi tên nét đứt chỉ đường: đi thẳng Main Street, rẽ trái ở Park Road, Art Gallery ở bên phải.</desc>
  <defs><marker id="k26cb-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#a33a2a"/></marker></defs>
  <style>.k26cb-t{font:12px system-ui,sans-serif;fill:#10233f}.k26cb-b{font:700 12px system-ui,sans-serif;fill:#10233f}.k26cb-s{fill:#d9dde2}</style>
  <rect x="20" y="200" width="680" height="36" class="k26cb-s"/><rect x="250" y="20" width="32" height="180" class="k26cb-s"/><rect x="480" y="20" width="32" height="180" class="k26cb-s"/>
  <text x="560" y="222" class="k26cb-b" lang="en">Main Street</text>
  <text x="270" y="110" class="k26cb-b" transform="rotate(-90 270 110)" text-anchor="middle" lang="en">Lotus Road</text>
  <text x="500" y="150" class="k26cb-b" transform="rotate(-90 500 150)" text-anchor="middle" lang="en">Park Road</text>
  <g stroke="#10233f" fill="#fff"><rect x="110" y="150" width="120" height="44"/><rect x="292" y="150" width="88" height="44"/><rect x="386" y="150" width="86" height="44"/><rect x="300" y="242" width="100" height="44"/><rect x="540" y="242" width="140" height="44"/><rect x="522" y="40" width="130" height="70" stroke-width="3"/></g>
  <rect x="292" y="30" width="180" height="110" fill="#dcefd2" stroke="#10233f"/>
  <g class="k26cb-b" text-anchor="middle" lang="en"><text x="170" y="177">BANK</text><text x="336" y="177">HOTEL</text><text x="429" y="177">CAFÉ</text><text x="350" y="269">BOOKSHOP</text><text x="610" y="269">BUS STATION</text><text x="587" y="80">◆ ART GALLERY</text><text x="382" y="90">♣ PARK ♣</text></g>
  <text x="40" y="224" class="k26cb-b">★</text><text x="24" y="256" class="k26cb-t" lang="en">You are here</text>
  <path d="M60,212 L490,212 L490,80 L516,80" fill="none" stroke="#a33a2a" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#k26cb-a)"/>
  <text x="200" y="16" class="k26cb-t" lang="en">1st turning on the left</text><text x="520" y="16" class="k26cb-t" lang="en">2nd turning on the left</text>
  <text x="530" y="128" class="k26cb-t" lang="en">opposite the park</text>
</svg>
<figcaption>Hình 1. Bản đồ phố Minh Hoa Town (địa điểm tưởng tượng; minh họa nguyên bản). Đường đi là nét đứt có mũi tên, không chỉ dựa vào màu.</figcaption>
</figure>

Học sinh tự trả lời: lối rẽ thứ hai bên trái là Park Road; Art Gallery ở bên phải, đối diện công viên. GV hỏi thêm: "Nếu đi từ Bus Station về ngôi sao, Bank ở bên nào?" (bên phải, vì đổi chiều đi).

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bản đồ in, thẻ vai | Cặp đôi đóng vai, đổi điểm đến, đổi vai | Không cần mạng | GV phải đi quanh nghe nhiều cặp | **Mặc định** |
| AI chat (cho GV) | Gợi ý biến thể hội thoại theo trình độ qua prompt `p-k26-cb` | Kiểm tra trang chính thức | Có thể dùng từ quá khó, chỉ đường không khớp bản đồ | Cần thêm thẻ vai phân hóa |
| AI Agent | Sinh nhiều bộ thẻ vai từ một bản đồ | Môi trường được phép | Phải kiểm từng tuyến đường | Tổ dùng cho nhiều lớp |
| Nền tảng sẵn có: Lab L14 | Phần Hội thoại: 3 lượt chọn câu đáp, có giải thích, bản hội thoại mẫu | Trình duyệt, không ghi âm | Chỉ luyện chọn, không luyện nói | Khởi động hoặc củng cố |

Không ghi âm giọng học sinh để gửi lên công cụ AI. Nếu tổ muốn ghi âm làm minh chứng, cần sự đồng ý của học sinh và cha mẹ, lưu trên thiết bị nhà trường, xóa sau khi dùng.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In Hình 1 (mỗi cặp một tờ) và 2 bộ thẻ vai. Thẻ A – Tourist: "You want to go to the Art Gallery / the Bookshop / the Bus Station. You have no map." Thẻ B – Local: "You have the map. Help the tourist politely." Lỗi thường gặp: cả hai bạn cùng nhìn bản đồ, mất "khoảng trống thông tin". Cách sửa: du khách úp bản đồ.

**Bước 2. Mở Lab L14, phần Hội thoại.** Đọc ngữ cảnh, làm 3 lượt, bấm **Kiểm tra hội thoại**, đọc giải thích. Bấm **Hiện bản hội thoại mẫu** để in nếu cần. Bấm **Làm lại hoạt động 5** trước giờ dạy. Lưu ý: lab dùng tuyến đường khác Hình 1 (rẽ trái ở ngân hàng tới bảo tàng); dùng lab để luyện câu đáp lịch sự, dùng Hình 1 để luyện chỉ đường.

**Bước 3. Viết sẵn hội thoại mẫu** (nhóm biên soạn tự viết):

> Tourist: Excuse me. I'm looking for the Art Gallery. Is it near here?
> You: Yes, it is. Go straight along Main Street and take the second turning on the left. That's Park Road.
> Tourist: The second turning on the left. And then?
> You: Walk for about two minutes. The gallery is on your right, opposite the park.
> Tourist: Thank you so much!
> You: You're welcome. Enjoy your visit!

Lỗi thường gặp: học sinh đọc "turning" thành "turn". GV làm mẫu, cả lớp nhắc lại hai lần.

**Bước 4. Prompt `p-k26-cb` (tùy chọn)** để có thẻ vai cho nhóm khá (thêm "go past", "between"). Tự đi lại từng tuyến trên Hình 1 xem AI chỉ đúng không.

**Bước 5. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–5 | Context | Đóng vai du khách lạc đường | Nghe, nói du khách cần gì |
| 5–10 | Challenge | Giao viết nháp câu chỉ tới Art Gallery | Viết nháp cá nhân |
| 10–18 | Concept | Đọc hội thoại mẫu, gạch 3 phần: hướng – mốc – vị trí | Gạch chân, nhắc lại |
| 18–23 | Concept | Chiếu Lab L14 phần Hội thoại, cả lớp chọn lượt 1–3 | Giơ thẻ A/B/C, giải thích |
| 23–35 | Luyện tập | Đi quanh nghe, ghi lỗi chung (không ngắt câu) | Đóng vai với thẻ, đổi điểm đến, đổi vai |
| 35–40 | Conclusion | Mời 2 cặp trình bày; lớp kiểm trên bản đồ | Nói "Correct route?" và chỉ trên giấy |
| 40–45 | Conclusion | Chữa 3 lỗi chung | Phiếu ra cửa |

**Bước 6. Storyboard video 45 giây** (quay tay chỉ trên bản đồ, giọng GV, không quay mặt học sinh):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Ngón tay đặt ở ngôi sao | "Excuse me. I'm looking for the Art Gallery." |
| 2 | Ngón tay đi dọc Main Street | "Go straight along Main Street." |
| 3 | Dừng ở Lotus Road, đếm "one" | "First turning – not this one." |
| 4 | Rẽ vào Park Road | "Take the second turning on the left." |
| 5 | Chỉ Art Gallery và Park | "On your right, opposite the park." |

## 6. Thực hành có hướng dẫn

GV tự làm: Lab L14 phần Hội thoại (đáp án ở mục 7); viết chỉ đường cho 3 điểm đến; điền prompt `p-k26-cb` với *lop* = 7, *trinh_do* = A1–A2, *dia_diem* theo Hình 1.

**Phiếu học tập – Asking for directions** (in A4; địa điểm tưởng tượng)

Mã học sinh: `HS_DEMO_…`

Part A. Nối cụm từ với nghĩa: (1) opposite (2) next to (3) go past (4) on your right — (a) đi qua (b) bên phải của bạn (c) đối diện (d) ngay cạnh.

Part B. Điền từ (along, second, opposite, welcome): "Go straight …… Main Street and take the …… turning on the left. The gallery is on your right, …… the park." – "You're ……."

Part C. Nhìn Hình 1, viết chỉ đường từ ★ tới: (1) Bookshop; (2) Bus Station.

Part D. Khoanh câu lịch sự hơn: (1) "What?" / "Sorry, could you say that again?" (2) "Go!" / "It's about ten minutes on foot."

Phiếu ra cửa: viết một câu chỉ đường có cả hướng, mốc và vị trí.

## 7. Kiểm tra sản phẩm

| Phần | Đáp án |
|---|---|
| A | 1-c, 2-d, 3-a, 4-b |
| B | along, second, opposite, welcome |
| C1 | Go straight along Main Street and cross Lotus Road. The bookshop is on your right, opposite the hotel. |
| C2 | Go straight along Main Street, go past Park Road. The bus station is on your right. |
| D | Sorry, could you say that again?; It's about ten minutes on foot. |

Đáp án Lab L14 phần Hội thoại: lượt 1 "Sure. Go straight ahead and turn left at the bank."; lượt 2 "No, it's about five minutes on foot."; lượt 3 "You're welcome. Have a nice day!".

Lỗi thường gặp và cách hỗ trợ:

- Trái/phải theo tờ giấy: cho học sinh đứng dậy, quay mặt theo chiều đi.
- "Turn left twice" thay cho "second turning": đếm lối rẽ bằng ngón tay trên bản đồ.
- Thiếu câu đóng: thẻ nhắc "Thank you – You're welcome" đặt trên bàn.
- Phát âm "opposite": GV tách âm, cả lớp nhắc; không dùng ứng dụng thu giọng.

Checklist GV:

- [ ] Hội thoại mẫu tự viết, đã đi lại từng tuyến trên Hình 1.
- [ ] Bản đồ ghi rõ địa điểm tưởng tượng; nét đứt và ký hiệu, không chỉ màu.
- [ ] Không ghi âm, không gửi giọng hay ảnh học sinh lên AI.
- [ ] Biến thể do AI gợi ý đã kiểm từ vựng đúng trình độ.

Ca kiểm thử với Lab L14:

| Đầu vào | Kết quả đúng |
|---|---|
| Lượt 1 chọn "Find it yourself" | Báo thiếu lịch sự |
| Lượt 3 chọn "OK." | Báo cụt, chưa lịch sự |
| Bấm Hiện bản hội thoại mẫu | Hiện đủ 6 dòng để in |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: du khách hỏi lại vì không nghe rõ – học sinh luyện "Sorry, could you say that again?" và nói chậm hơn. Nhóm khá tự vẽ bản đồ trường giả lập, viết thẻ vai cho nhóm khác.

Phương án ngoại tuyến (không màn hình): bỏ phần lab, GV đọc 3 lượt của lab, học sinh giơ thẻ A/B/C; bản đồ và thẻ vai đều là bản in. Lớp đông: xếp "hàng đối diện", mỗi 2 phút dịch một chỗ để đổi bạn.

Nhận xét: "`HS_DEMO_05` đã dùng 'opposite' đúng chỗ. Lần sau em thêm câu đóng 'You're welcome'." Đánh giá theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm. AI không chấm nói.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tổ Ngoại ngữ (mục tiêu → trình diễn → GV thử → đối chiếu → điều chỉnh):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Chiếu bảng quan sát mục 1 | "Vì sao 4 cặp nói đúng cụm từ mà sai đường?" |
| 4–10 | TTCM và một GV đóng vai mẫu với Hình 1 | "Khoảng trống thông tin ở đâu?" |
| 10–18 | GV làm Lab L14 phần Hội thoại, ghi giải thích của lượt 2 | "Vì sao 'Why do you ask?' chưa lịch sự?" |
| 18–25 | Cặp GV viết thẻ vai mới, đổi cặp chạy thử | "Tuyến đường có khớp bản đồ không?" |
| 25–30 | Thống nhất quy tắc không ghi âm, lịch dự giờ chéo | "Dự giờ đếm gì: số lượt học sinh nói hay số lỗi?" |

Bản 15 phút: phút 0–10 và 25–30. Bản 45 phút: thêm 15 phút dùng prompt `p-k26-cb`, kiểm tuyến AI gợi ý. Hỗ trợ 1:1: GV ít dùng máy chỉ cần bản in thẻ vai.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và làm 3 câu hỏi. Người dự giờ quan sát "Lịch sự và phù hợp ngữ cảnh", ghi số cặp nói trọn hội thoại.

Minh chứng: **P5** – prompt `p-k26-cb` đã điền và thẻ vai GV sửa; **P7** – phiếu dự giờ, ảnh phiếu Part C đã che mã (không nộp ghi âm).

Tiếp theo: tuần sau đổi bối cảnh sang hỏi giờ tàu xe ở Bus Station, giữ khung hướng – mốc – vị trí.
