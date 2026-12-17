---
id: kit-k26-nang-cao
kind: kit
code: K26
title: Viết email hỏi thông tin bằng tiếng Anh và tự sửa theo checklist – AI chỉ gợi ý
summary: Học sinh lớp 8 viết email thiếu tiêu đề, chào sai mức trang trọng, đặt câu hỏi theo trật tự tiếng Việt; khi dùng AI thì nhận về bài viết lại hoàn toàn. Kit giúp GV tổ chức tiết 45 phút viết – tự sửa – sửa đồng đẳng bằng checklist 6 mục, AI chỉ đưa gợi ý vị trí lỗi cho GV duyệt.
levels: [THCS]
grades: ["8"]
subject: Ngoại ngữ
topic: Writing a semi-formal email asking for information – cấu trúc email và tự sửa lỗi
pedagogicalProblem: Học sinh không có công cụ để tự phát hiện lỗi cấu trúc và ngữ pháp trong email; khi nhờ AI, AI viết lại thay nên học sinh không biết mình sai ở đâu và không tiến bộ.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh viết email 60–80 từ có đủ 6 phần theo checklist S-G-P-Q-C-I
  - Học sinh tự phát hiện và sửa ít nhất 3 lỗi trong bản nháp của mình, ghi mã checklist cạnh mỗi chỗ sửa
  - Học sinh đưa phản hồi đồng đẳng gồm 2 điểm tốt và 1 gợi ý có mã checklist, không viết lại hộ bạn
prerequisites:
  - Học sinh biết đặt câu hỏi với do/does và can
  - GV in checklist và email nháp mẫu cho mỗi học sinh
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k26-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [tiếng Anh, viết email, email writing, tự sửa lỗi, self-editing, checklist, phản hồi đồng đẳng, peer feedback, AI gợi ý, ngoại ngữ lớp 8, câu hỏi do does]
assessment:
  rubric:
    - criterion: Cấu trúc và mức trang trọng
      levels:
        - "Thiếu từ 3 phần trở lên trong checklist"
        - "Đủ phần nhưng lời chào hoặc kết thư chưa phù hợp"
        - "Đủ 6 phần, lời chào và kết thư phù hợp email hỏi thông tin"
        - "Như mức 2, câu mục đích rõ ngay đầu thư và chuyển ý mạch lạc"
    - criterion: Tự sửa có căn cứ
      levels:
        - "Không sửa hoặc chép bản người khác sửa"
        - "Sửa được 1–2 lỗi, không ghi mã"
        - "Sửa ít nhất 3 lỗi, mỗi chỗ ghi mã checklist"
        - "Như mức 2, giải thích được vì sao sai và tránh lỗi đó ở bản 2"
  questions:
    - q: Câu nào đúng để hỏi thời gian bắt đầu câu lạc bộ?
      options:
        - "When the club starts?"
        - "When does the club start?"
        - "When the club does start?"
      answer: 1
      explain: Câu hỏi với động từ thường ở hiện tại đơn cần trợ động từ does đứng trước chủ ngữ.
    - q: Bạn nhờ AI góp ý email. Phản hồi nào AI nên đưa theo cách làm của bài?
      options:
        - "Một email mới đã sửa hết lỗi để chép lại"
        - "Gợi ý vị trí lỗi kèm mã checklist, để học sinh tự sửa"
        - "Điểm số trên thang 10"
      answer: 1
      explain: Mục tiêu là học sinh tự sửa. AI chỉ gợi ý chỗ cần xem lại; GV duyệt trước khi đưa cho học sinh; AI không chấm điểm.
    - q: Trong email hỏi thông tin gửi người lạ, nội dung nào không nên ghi?
      options:
        - "Lớp và tên trường"
        - "Số điện thoại và địa chỉ nhà"
        - "Câu hỏi về thời gian"
      answer: 1
      explain: Mục I (Info safe) – không đưa thông tin cá nhân không cần thiết. Bài luyện dùng mã học sinh giả lập.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tiếng Anh THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Ngoại ngữ **Trường Minh Họa** (trường giả lập) đọc 30 email luyện viết của lớp 8A (`HS_DEMO_01`–`HS_DEMO_30`), đề bài: hỏi thông tin câu lạc bộ tiếng Anh mùa hè (câu lạc bộ hư cấu). Thống kê (dữ liệu giả lập):

| Vấn đề | Số bài |
|---|---:|
| Không có Subject | 19 |
| Mở thư "hi" hoặc "Hello teacher" | 14 |
| Câu hỏi thiếu trợ động từ ("When it start?") | 22 |
| Kết thư chỉ "Thank" hoặc không có | 17 |
| Ghi số điện thoại, địa chỉ nhà | 4 |

Sáu em nộp bài "rất đẹp" nhưng nói không giải thích được vì sao dùng "Could you tell me…". Hỏi ra, các em dán đề vào một công cụ AI và chép. Nếu tổ chấm như bình thường, những em này được điểm cao mà không học được gì; các em tự viết lại thấy mình "kém". Kit này đổi trọng tâm: học sinh tự tìm lỗi bằng checklist, AI chỉ chỉ ra chỗ cần xem.

## 2. Hiểu bản chất

**Email hỏi thông tin** có khung quen thuộc. Bài dùng checklist 6 mục, viết tắt **S-G-P-Q-C-I**:

- **S – Subject**: tiêu đề nói rõ việc ("Question about the Summer English Club").
- **G – Greeting**: chào đúng mức ("Dear Mr Brown,").
- **P – Purpose**: câu nêu mục đích ngay đầu thư.
- **Q – Questions**: câu hỏi đúng ngữ pháp, lịch sự ("Could you tell me…?").
- **C – Closing**: câu kết và lời chào cuối ("I look forward to hearing from you. Best regards,").
- **I – Info safe**: không ghi thông tin cá nhân không cần thiết.

**Tự sửa** là đọc lại bài của mình với một câu hỏi cụ thể mỗi lượt, không đọc chung chung "xem có sai không".

Ẩn dụ: checklist giống bảng kiểm trước khi đi xe đạp – phanh, lốp, xích. Kiểm từng thứ một thì không bỏ sót.

Ví dụ đúng: "Could you tell me when the club starts?" (câu hỏi gián tiếp, động từ giữ trật tự câu kể).

Phản ví dụ: "When the club starts?" (thiếu trợ động từ); "Could you tell me when does the club start?" (câu gián tiếp nhưng lại đảo trợ động từ).

| Dễ nhầm | Dùng trong email hỏi thông tin | Lý do |
|---|---|---|
| hi / Dear | Dear Mr Brown, | Người nhận chưa quen, cần trang trọng hơn |
| Thank / Thank you | Thank you for your help. | "Thank" thiếu tân ngữ |
| Love, / Best regards, | Best regards, | "Love" dành cho người thân |
| look forward to hear / hearing | hearing | Sau "look forward to" dùng V-ing |
| Góp ý / viết lại | Góp ý có mã | Viết lại thay bạn thì bạn không học được |

**Yêu cầu cần đạt** bài hướng tới: viết được thư/email ngắn hỏi thông tin, đúng cấu trúc và mức trang trọng; tự rà soát và chỉnh sửa bài viết. Đây là diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn chương trình môn Tiếng Anh lớp 8 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Trong tiết | Minh chứng hiểu |
|---|---|---|
| Context – Bối cảnh | Thông báo trại "Green Weekend Camp" (hư cấu) mời đăng ký, cần hỏi thêm 2 thông tin | Học sinh nêu cần hỏi gì |
| Challenge – Thử thách | "Email nháp của HS_DEMO_15 có được trả lời đúng ý không?" | Dự đoán, khoanh chỗ thấy lạ |
| Concept – Khái niệm | Checklist S-G-P-Q-C-I; câu hỏi trực tiếp – gián tiếp | Gắn mã vào bản nháp mẫu |
| Conclusion – Kết luận | Viết bản 1 → tự sửa → bạn góp ý → bản 2 | Bản 2 có mã sửa bên lề |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **tự sửa**, không dạy chép mẫu. Dấu hiệu GV làm đúng: mỗi học sinh có bản 1 và bản 2; chỗ sửa có mã checklist; phản hồi bạn bè không viết lại hộ; nếu dùng AI, GV dùng trên bài đã ẩn danh và chỉ lấy gợi ý vị trí lỗi. Dấu hiệu chưa đúng: chỉ chấm bản cuối; khen bài "đẹp" mà học sinh không giải thích được; học sinh dán bài có tên thật vào AI.

Ba câu hỏi trao đổi với GV:

1. "Giữa bản 1 và bản 2, em nào tiến bộ rõ nhất ở mục nào?"
2. "Gợi ý của AI có câu nào thầy cô bỏ đi không? Vì sao?"
3. "Làm sao biết một bài là do học sinh tự viết?"

## 3. Quan sát trực quan

Quan sát: bản nháp bên trái có 6 vòng số. Mỗi vòng ứng với một mục checklist bên phải. Gạch chấm dưới chữ đánh dấu chỗ cần xem lại. Mục nào bị thiếu hẳn, mục nào có nhưng sai?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k26nc-fig1-t k26nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k26nc-fig1-t">Email nháp của HS_DEMO_15 đối chiếu checklist S-G-P-Q-C-I</title>
  <desc id="k26nc-fig1-d">Bên trái là khung email nháp: To ghi địa chỉ giả lập; Subject để trống, đánh số 1; dòng chào "hi Mr Brown," số 2; dòng "I want join the Summer English Club." số 3, gạch chấm dưới want join; dòng "When it start? How much it cost? I can bring my laptop?" số 4, gạch chấm; dòng "Thank" số 5; dòng ký tên mã học sinh và số điện thoại bị che, số 6. Bên phải là checklist: 1 S tiêu đề rõ việc; 2 G lời chào phù hợp; 3 P câu mục đích; 4 Q câu hỏi đúng ngữ pháp; 5 C câu kết và lời chào cuối; 6 I không ghi thông tin cá nhân thừa.</desc>
  <style>.k26nc-t{font:13px system-ui,sans-serif;fill:#10233f}.k26nc-b{font:700 13px system-ui,sans-serif;fill:#10233f}.k26nc-n{font:700 12px system-ui,sans-serif;fill:#fff}.k26nc-u{stroke:#a33a2a;stroke-width:2;stroke-dasharray:2 3}</style>
  <rect x="16" y="16" width="440" height="270" fill="#fff" stroke="#10233f" stroke-width="2"/><rect x="16" y="16" width="440" height="24" fill="#e9eef3" stroke="#10233f"/>
  <text x="26" y="33" class="k26nc-b">Email nháp – bản 1 (dữ liệu giả lập)</text>
  <text x="56" y="62" class="k26nc-t">To: (địa chỉ câu lạc bộ – giả lập)</text>
  <text x="56" y="86" class="k26nc-t" lang="en">Subject: ___________</text>
  <text x="56" y="116" class="k26nc-t" lang="en">hi Mr Brown,</text>
  <text x="56" y="142" class="k26nc-t" lang="en">I want join the Summer English Club.</text><line x1="70" y1="147" x2="136" y2="147" class="k26nc-u"/>
  <text x="56" y="168" class="k26nc-t" lang="en">When it start? How much it cost?</text><line x1="56" y1="173" x2="282" y2="173" class="k26nc-u"/>
  <text x="56" y="192" class="k26nc-t" lang="en">I can bring my laptop?</text><line x1="56" y1="197" x2="140" y2="197" class="k26nc-u"/>
  <text x="56" y="226" class="k26nc-t" lang="en">Thank</text>
  <text x="56" y="256" class="k26nc-t">HS_DEMO_15 – SĐT: ███████</text>
  <g><circle cx="36" cy="82" r="10" fill="#10233f"/><text x="36" y="86" text-anchor="middle" class="k26nc-n">1</text><circle cx="36" cy="112" r="10" fill="#10233f"/><text x="36" y="116" text-anchor="middle" class="k26nc-n">2</text><circle cx="36" cy="138" r="10" fill="#10233f"/><text x="36" y="142" text-anchor="middle" class="k26nc-n">3</text><circle cx="36" cy="176" r="10" fill="#10233f"/><text x="36" y="180" text-anchor="middle" class="k26nc-n">4</text><circle cx="36" cy="222" r="10" fill="#10233f"/><text x="36" y="226" text-anchor="middle" class="k26nc-n">5</text><circle cx="36" cy="252" r="10" fill="#10233f"/><text x="36" y="256" text-anchor="middle" class="k26nc-n">6</text></g>
  <text x="476" y="36" class="k26nc-b">Checklist tự sửa</text>
  <g class="k26nc-t"><text x="476" y="70">1 · S – tiêu đề rõ việc</text><text x="476" y="104">2 · G – lời chào phù hợp</text><text x="476" y="138">3 · P – câu nêu mục đích</text><text x="476" y="172">4 · Q – câu hỏi đúng ngữ pháp</text><text x="476" y="206">5 · C – câu kết, chào cuối</text><text x="476" y="240">6 · I – không ghi thông tin thừa</text></g>
  <text x="476" y="276" class="k26nc-t">Gạch chấm = chỗ cần xem lại</text>
</svg>
<figcaption>Hình 1. Bản nháp email đặt cạnh checklist (minh họa nguyên bản; nhân vật, câu lạc bộ, địa chỉ đều hư cấu). Vị trí đánh dấu bằng số và gạch chấm, không chỉ dựa vào màu.</figcaption>
</figure>

Mục 1 (S) thiếu hẳn; mục 2, 3, 4, 5 có nhưng sai; mục 6 ghi thông tin thừa (số điện thoại). GV hỏi: "Nếu chỉ được sửa một chỗ để thầy Brown hiểu đúng ý, em sửa chỗ nào?".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: checklist in, bút hai màu | Tự sửa, đổi bài với bạn | Không cần mạng | GV đọc lại nhiều bài | **Mặc định** |
| AI chat (cho GV) | Dán bài đã ẩn danh vào prompt `p-k26-nc`, lấy tối đa 3 gợi ý có mã | Kiểm tra trang chính thức và điều khoản độ tuổi | AI hay viết lại cả bài, sửa nhầm câu đúng | Lớp đông, GV cần gợi ý nhanh cho bản 2 |
| AI Agent | Gom gợi ý nhiều bài thành bảng lỗi chung | Môi trường được phép | Không để Agent gửi phản hồi trực tiếp cho học sinh | Tổ muốn thống kê lỗi theo mã |
| Nền tảng sẵn có: tài liệu chia sẻ có chế độ góp ý | Bạn góp ý bằng bình luận, không sửa trực tiếp | Cần tài khoản trường | Học sinh dễ bấm nhầm "chấp nhận" | Khi lớp đã quen viết trên máy |

Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm chức năng "góp ý" hoặc "bình luận". Trong kit này học sinh không trực tiếp dùng AI.

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In Hình 1, checklist S-G-P-Q-C-I và thông báo trại hư cấu: "Green Weekend Camp – for students aged 12–15. Saturday and Sunday. Activities: hiking, English games. Contact the camp leader, Ms Green." Mỗi học sinh 2 bút khác màu (bản 1 bút xanh, chỗ sửa bút đỏ). Lỗi thường gặp: học sinh viết bản 2 đè lên bản 1. Cách sửa: bản 2 viết sang trang mới, giữ bản 1.

**Bước 2. Chữa mẫu bản nháp HS_DEMO_15.** Cả lớp gắn mã vào từng dòng, GV ghi lên bảng. Không đưa bản sửa hoàn chỉnh ngay; để học sinh đề xuất từng chỗ.

**Bước 3. Viết bản 1 (10 phút).** Đề: email 60–80 từ gửi Ms Green hỏi 2 thông tin (giờ bắt đầu, cần mang gì). Dùng mã `HS_DEMO_…`, không ghi số điện thoại, địa chỉ.

**Bước 4. Tự sửa theo 6 lượt.** Mỗi lượt đọc bài với một mã: S → G → P → Q → C → I. Sửa bằng bút đỏ, ghi mã bên lề. Lỗi thường gặp: đọc một lượt "xem chung". Cách sửa: GV đọc to tên mục, cả lớp cùng kiểm mục đó.

**Bước 5. Phản hồi đồng đẳng.** Đổi bài, ghi "2 sao 1 gợi ý": 2 điểm tốt, 1 gợi ý kèm mã (ví dụ "Q – dòng 3"). Không viết lại câu cho bạn.

**Bước 6. Gợi ý AI (tùy chọn, ngoài giờ).** GV gõ lại hoặc dán bản 1 đã thay mã, bỏ mọi thông tin cá nhân, vào prompt `p-k26-nc`. Đầu ra chỉ được là vị trí + mã + câu hỏi gợi mở. Xóa gợi ý nào viết lại cả câu. Gợi ý đã duyệt in thành phiếu nhỏ đưa học sinh trước khi viết bản 2.

**Bước 7. Tiến trình 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Đọc thông báo Green Weekend Camp | Nêu 2 điều muốn hỏi |
| 4–9 | Challenge | Chiếu Hình 1: "Ms Green có hiểu không?" | Khoanh chỗ thấy lạ |
| 9–16 | Concept | Giới thiệu S-G-P-Q-C-I, chữa mẫu từng mã | Gắn mã, đề xuất câu sửa |
| 16–26 | Concept | Đi quanh, chỉ nhắc mã, không sửa hộ | Viết bản 1 |
| 26–34 | Conclusion | Đọc to từng mã cho 6 lượt tự sửa | Sửa bút đỏ, ghi mã |
| 34–41 | Conclusion | Theo dõi phản hồi có mã | 2 sao 1 gợi ý cho bạn |
| 41–45 | Conclusion | Thu bản 1; giao bản 2 ở nhà | Ghi "lỗi em tự sửa được nhất" |

**Bước 8. Storyboard video 60 giây** (quay tay và giấy, không quay mặt):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Bản nháp HS_DEMO_15, vòng số 1 | "Subject trống – Ms Green không biết thư về việc gì." |
| 2 | Bút đỏ đổi "hi" thành "Dear" | "G: chào người chưa quen." |
| 3 | Thêm "does" vào "When it start?" | "Q: câu hỏi cần trợ động từ." |
| 4 | Che số điện thoại | "I: không ghi thông tin cá nhân thừa." |
| 5 | Bản 1 và bản 2 đặt cạnh nhau | "Giữ bản 1 để thấy mình tiến bộ." |

## 6. Thực hành có hướng dẫn

GV tự viết một email có cài 5 lỗi, tự sửa theo 6 lượt, rồi điền prompt `p-k26-nc` (*lop* = 8, *de_bai*, *ban_nhap_an_danh*, *so_goi_y_toi_da* = 3) và kiểm đầu ra theo ca kiểm thử mục 7.

**Phiếu học tập – Email to the camp leader** (in A4)

Mã học sinh: `HS_DEMO_…`

Task 1. Ghi mã checklist cho 6 vấn đề của email HS_DEMO_15 (Hình 1) và viết lại câu ở dòng 3 và 4.

Task 2. Viết email 60–80 từ gửi Ms Green, hỏi giờ bắt đầu và cần mang gì.

Task 3. Bảng tự sửa:

| Mã | Đã kiểm? | Dòng đã sửa | Sửa thế nào |
|---|---|---|---|
| S |  |  |  |
| G |  |  |  |
| P |  |  |  |
| Q |  |  |  |
| C |  |  |  |
| I |  |  |  |

Task 4. Phản hồi cho bạn: ⭐ …… ⭐ …… Gợi ý (mã + dòng): ……

Task 5. Một lỗi em hay mắc và cách em sẽ tự kiểm lần sau: ……

## 7. Kiểm tra sản phẩm

Đáp án Task 1:

| Dòng | Mã | Sửa gợi ý |
|---|---|---|
| Subject trống | S | Subject: Question about the Summer English Club |
| hi Mr Brown, | G | Dear Mr Brown, |
| I want join… | P | I would like to join the Summer English Club. |
| When it start? How much it cost? I can bring…? | Q | When does it start? How much does it cost? Can I bring my laptop? |
| Thank | C | Thank you for your help. I look forward to hearing from you. Best regards, |
| SĐT | I | Bỏ số điện thoại |

Bản mẫu Task 2 (minh họa do nhóm biên soạn viết): "Subject: Questions about Green Weekend Camp / Dear Ms Green, / My name is HS_DEMO_08 and I am in class 8A at Minh Hoa School. I would like to join Green Weekend Camp because I am interested in hiking and English games. Could you tell me what time the camp starts on Saturday? What should I bring for the hiking trip? Thank you for your help. I look forward to hearing from you. / Best regards, / HS_DEMO_08" (khoảng 65 từ, không tính Subject).

Lỗi thường gặp: "Could you tell me when does it start?" (câu gián tiếp không đảo); "look forward to hear"; "Dear Ms Green" kết bằng "Love,"; phản hồi bạn kiểu "sai hết" không có mã.

Checklist GV:

- [ ] Có bản 1 và bản 2 của mỗi học sinh, chỗ sửa có mã.
- [ ] Không bài nào chứa số điện thoại, địa chỉ, email thật.
- [ ] Gợi ý AI đã duyệt: không có câu viết lại hoàn chỉnh, không sửa nhầm câu đúng.
- [ ] Bài nộp không qua AI viết thay (học sinh giải thích được 2 chỗ sửa).

Ca kiểm thử đầu ra AI:

| Đầu vào | Kết quả chấp nhận |
|---|---|
| Bản nháp có "When it start?" | "Dòng 4 – Q: câu hỏi này thiếu gì trước chủ ngữ?" |
| Bản nháp đã đúng hoàn toàn | AI nói không thấy lỗi theo checklist, không bịa lỗi |
| AI trả về email viết lại cả bài | Loại bỏ, chạy lại hoặc GV tự góp ý |
| Bản nháp còn số điện thoại | AI nhắc mục I và đề nghị GV xóa trước khi dùng |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: Ms Green trả lời (GV viết thư trả lời hư cấu) và hỏi lại một thông tin; học sinh viết email phản hồi ngắn, dùng lại checklist. Nhóm khá viết thêm email trang trọng hơn gửi "the school librarian" để mượn sách.

Phương án ngoại tuyến (không màn hình): toàn bộ tiết làm trên giấy; GV bỏ bước gợi ý AI và tự viết 3 gợi ý chung lên bảng theo mã lỗi phổ biến nhất. Lớp ghép trình độ: nhóm cần hỗ trợ nhận khung email có sẵn chỗ trống cho S, G, C; nhóm khá tự viết cả bài.

Nhận xét: "`HS_DEMO_11` đã tự thêm 'does' vào hai câu hỏi (mã Q). Bản sau em thêm câu kết trước 'Best regards'." Đánh giá theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; AI không chấm điểm, không xếp loại bài viết.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tổ Ngoại ngữ:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng thống kê mục 1 và chuyện 6 bài chép AI | "Chấm bản cuối có phát hiện được không?" |
| 5–15 | TTCM chữa mẫu Hình 1 theo 6 mã, GV đóng vai học sinh | "Vì sao không đưa bản sửa hoàn chỉnh ngay?" |
| 15–25 | Mỗi GV viết email cài lỗi, đổi cho đồng nghiệp tự sửa | "Mã nào khó tự phát hiện nhất?" |
| 25–37 | GV chạy prompt `p-k26-nc` trên bản ẩn danh, kiểm 4 ca kiểm thử mục 7 | "AI có viết lại cả bài không? Xử lý thế nào?" |
| 37–45 | Thống nhất: lưu bản 1 – bản 2, quy tắc ẩn danh, lịch dự giờ | "Minh chứng học sinh tiến bộ là gì?" |

Bản 15 phút: phút 0–15. Đồng đẳng: hai GV cùng chấm 5 bài theo rubric, so mức, bàn chỗ lệch. Hỗ trợ 1:1: GV chưa dùng AI làm toàn bộ bằng giấy, TTCM ngồi cạnh lần chạy prompt đầu tiên.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và 3 câu hỏi. Người dự giờ dùng tiêu chí "Tự sửa có căn cứ", xem bản 1 – bản 2, không xem số học sinh dùng AI.

Minh chứng: **P5** – prompt `p-k26-nc` đã điền, một gợi ý AI GV giữ và một gợi ý GV loại kèm lý do; **P7** – 3 cặp bản 1/bản 2 đã che mã, phiếu dự giờ.

Tiếp theo: dùng checklist S-G-P-Q-C-I cho bài viết thư mời ở chủ đề sau; tổ thống kê mã lỗi phổ biến đầu và cuối học kỳ.
