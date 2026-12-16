---
id: pb-m09-quy-uoc-lien-lac-phu-huynh
kind: playbook
code: M09
title: Quy ước liên lạc với phụ huynh – đúng kênh, đúng giờ, có FAQ
summary: Giáo viên chủ nhiệm nhận tin nhắn lúc 23:10, phụ huynh hỏi điểm của con trên nhóm lớp, câu hỏi lặp lại cả tuần. Bài này dùng nhật ký tin nhắn giả lập để đo vấn đề, rồi xây quy ước liên lạc, bảng phân kênh công khai – nhóm lớp – riêng tư, mẫu thông báo và FAQ có người duyệt.
levels: [MN, TH, THCS, THPT]
roles: [GV, PHT, HT]
proficiency: co-ban
objectives:
  - Đo tỷ lệ tin ngoài giờ, tin có thông tin cá nhân trên nhóm chung và câu hỏi lặp từ nhật ký tin nhắn, ghi rõ mẫu số
  - Viết quy ước liên lạc gồm kênh, mục đích, khung giờ, thời gian phản hồi, việc khẩn và điều không làm trên nhóm chung
  - Soạn một thông báo chung và một tin nhắn riêng cho cùng tình huống, không lộ thông tin của học sinh
  - Lập FAQ 7 câu có nguồn, người duyệt, ngày cập nhật
prerequisites:
  - Là GVCN hoặc người phụ trách kênh liên lạc với phụ huynh (hoặc dùng dữ liệu giả lập của bài)
  - Biết lọc và đếm trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b1
labIds: [L01]
promptIds: [p-m09]
resourceIds: [tpl-m09-quy-uoc-lien-lac, ds-m09-nhat-ky-tin-nhan]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: luat91-2025
    article: Điều 24 – dữ liệu cá nhân của trẻ em
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền giới hạn truy cập
  - id: tt15-2026
    article: Điều 38 – điện thoại trong giờ học
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
keywords: [phụ huynh, zalo, nhóm lớp, tin nhắn ngoài giờ, quy ước liên lạc, sổ liên lạc điện tử, faq, thông báo phụ huynh, kênh riêng tư, giáo viên chủ nhiệm]
assessment:
  rubric:
    - criterion: Đo vấn đề
      levels:
        - Chỉ nêu cảm nhận "phụ huynh nhắn nhiều"
        - Có đếm nhưng không ghi mẫu số hoặc định nghĩa ngoài giờ
        - Ba tỷ lệ có mẫu số và định nghĩa rõ, khớp nhật ký
        - Như mức 2, có số đo lại sau 4 tuần áp dụng
    - criterion: Quy ước liên lạc
      levels:
        - Không có quy ước hoặc chỉ là lời nhắc miệng
        - Có khung giờ nhưng thiếu kênh riêng tư, việc khẩn hoặc thời gian phản hồi
        - Đủ kênh, mục đích, giờ, phản hồi, việc khẩn, điều không làm; được duyệt
        - Như mức 2, được phụ huynh góp ý và có lịch rà soát
    - criterion: Bảo vệ thông tin học sinh
      levels:
        - Đăng điểm, vi phạm, sức khỏe hoặc nợ phí của học sinh lên nhóm chung
        - Không đăng nhưng không xử lý khi phụ huynh đăng
        - Chuyển trao đổi cá nhân sang kênh riêng, có câu trả lời mẫu
        - Như mức 2, quản trị viên nhóm được giao và có quy trình ẩn/gỡ tin
    - criterion: FAQ
      levels:
        - Không có FAQ
        - Có câu trả lời nhưng không có nguồn hoặc người duyệt
        - FAQ có nguồn, người duyệt, ngày cập nhật, ghim ở nơi dễ tìm
        - Như mức 2, đo được số câu hỏi lặp giảm
  questions:
    - q: Trong 24 tin nhắn của tuần, 9 tin gửi trước 07:00 hoặc sau 17:30. Cách ghi đúng là gì?
      options:
        - "Phụ huynh nhắn ngoài giờ rất nhiều"
        - "9/24 = 37,5% tin ngoài khung 07:00–17:30 (tuần giả lập, một lớp)"
        - "37,5% phụ huynh vi phạm quy định"
      answer: 1
      explain: Ghi tử số, mẫu số, định nghĩa và phạm vi. Mẫu số là số tin nhắn, không phải số phụ huynh; và chưa có quy ước thì chưa thể gọi là vi phạm.
    - q: Phụ huynh hỏi trên nhóm lớp "con tôi được mấy điểm?". GVCN nên làm gì?
      options:
        - Trả lời điểm ngay trên nhóm cho nhanh
        - Trả lời ngắn trên nhóm rằng sẽ nhắn riêng, rồi nhắn riêng cho phụ huynh đó
        - Im lặng không trả lời
      answer: 1
      explain: Điểm của một học sinh là thông tin cá nhân, trao đổi một-một. Một câu trả lời ngắn trên nhóm giúp phụ huynh biết đã được tiếp nhận.
    - q: Ai duyệt FAQ trước khi ghim lên nhóm lớp?
      options:
        - Công cụ AI đã soạn FAQ
        - Người được phân công (ví dụ PHT hoặc HT) đối chiếu nguồn rồi duyệt
        - Phụ huynh trưởng ban đại diện
      answer: 1
      explain: AI chỉ soạn nháp. Mỗi câu trả lời phải khớp thông báo hoặc kế hoạch đã ban hành và có người có trách nhiệm duyệt.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị – công tác phối hợp gia đình
    name: null
    date: null
---

## 1. Vấn đề thực

GV A là giáo viên chủ nhiệm lớp 4A ở **Trường Minh Họa** (trường tiểu học giả lập). Lớp có một nhóm chat phụ huynh khoảng 35 thành viên. GV A ghi lại mọi tin nhắn liên lạc trong một tuần (thứ Hai đến thứ Sáu) và đếm được **24 tin**:

| Dấu hiệu | Đếm | Tỷ lệ (mẫu số 24 tin) |
|---|---:|---:|
| Gửi trước 07:00 hoặc sau 17:30 | 9 | 37,5% |
| Có thông tin cá nhân của một học sinh nhưng gửi lên **nhóm lớp** | 5 | 20,8% |
| Câu hỏi lặp lại (đã có thông báo hoặc hỏi lại nhiều lần) | 7 | 29,2% |

Năm tin sai kênh gồm: hỏi điểm của con, phàn nàn về một bạn có nêu tên, hỏi con đã nộp tiền ăn chưa, đăng ảnh con bị trầy tay hỏi lý do, hỏi con có bị ghi tên vi phạm không. Một tin khác chia sẻ lại thông tin chưa xác minh về việc nghỉ học.

Hệ quả nếu cứ để vậy:

- GV A trả lời đến khuya, mệt mỏi, dễ trả lời vội và sai.
- Thông tin của học sinh (điểm, sức khỏe, vi phạm, tài chính gia đình) hiện trước 35 gia đình; bạn bị nêu tên chịu áp lực.
- Phụ huynh không biết hỏi ở đâu, hỏi ai, bao lâu được trả lời, nên hỏi lặp và hỏi trên nhóm.
- Tin chưa xác minh lan trong nhóm trước khi nhà trường kịp thông báo.

Mục tiêu: một quy ước liên lạc ngắn, được Ban Giám hiệu duyệt, phụ huynh được thông báo; mẫu trả lời để chuyển trao đổi cá nhân sang kênh riêng; FAQ cho các câu hỏi lặp. Toàn bộ tin nhắn là **dữ liệu giả lập** do nhóm biên soạn viết; không có tên, số điện thoại thật.

## 2. Hiểu bản chất

Liên lạc với phụ huynh có ba loại thông tin, mỗi loại cần một **kênh** khác nhau. Kênh là nơi tin nhắn đến và những ai đọc được.

Ẩn dụ: nhà trường như một tòa nhà. Bảng tin ở cổng (ai đi qua cũng đọc), phòng họp lớp (chỉ phụ huynh lớp đó), phòng tiếp phụ huynh (chỉ gia đình một em). Không ai mang hồ sơ sức khỏe của một em ra dán ở phòng họp lớp; tin nhắn cũng vậy.

| Kênh | Ai đọc được | Dùng cho | Không dùng cho |
|---|---|---|---|
| Công khai (trang thông tin điện tử, Fanpage của trường) | Bất kỳ ai | Lịch nghỉ lễ, tuyển sinh, thực đơn, thông báo chung đã duyệt | Mọi thông tin về một học sinh cụ thể |
| Nhóm lớp (nhóm chat phụ huynh, sổ liên lạc điện tử – mục thông báo lớp) | Phụ huynh một lớp | Lịch họp, kế hoạch tuần, nhắc chuẩn bị đồ dùng | Điểm, nhận xét, sức khỏe, vi phạm, nợ phí, ảnh của một em |
| Riêng tư (nhắn riêng, gọi điện, gặp trực tiếp, tin nhắn riêng trên sổ liên lạc điện tử) | Một gia đình và người được phân công | Kết quả học tập, sức khỏe, xin nghỉ, sự việc liên quan đến một em | Thông báo chung cho cả lớp |
| Nội bộ (nhóm công vụ, văn phòng điện tử) | Cán bộ, giáo viên | Phân công, dự thảo chưa duyệt | Gửi trực tiếp cho phụ huynh |

Ba khái niệm hay nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Quy ước liên lạc | Thỏa thuận chung về kênh, giờ, thời gian phản hồi, được duyệt và thông báo | Lệnh cấm phụ huynh nhắn tin |
| Ngoài giờ | Ngoài khung giờ trường tự quy ước (ví dụ 07:00–17:30 ngày làm việc) | Vi phạm, khi chưa có quy ước |
| Việc khẩn | Việc cần xử lý ngay vì an toàn của học sinh | Câu hỏi mà phụ huynh muốn có trả lời nhanh |

Ví dụ đúng: phụ huynh hỏi điểm trên nhóm → GV trả lời trên nhóm "Cô đã nhận câu hỏi, cô sẽ nhắn riêng anh/chị trong giờ làm việc ngày mai" → nhắn riêng. Phản ví dụ: GV trả lời "Con anh được 6 điểm, bạn cần cố thêm" ngay trên nhóm, hoặc đăng "Danh sách các em chưa nộp tiền ăn" để nhắc chung.

## 3. Quan sát trực quan

Mỗi dấu là một tin nhắn của tuần giả lập, xếp theo ngày (hàng) và giờ (trục ngang). Đếm số dấu nằm ngoài vùng có viền liền (khung 07:00–17:30) và số dấu hình tròn tô đặc (thông tin cá nhân đăng lên nhóm lớp).

<figure class="visual">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="m09-fig1-t m09-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m09-fig1-t">Nhật ký 24 tin nhắn phụ huynh theo giờ trong một tuần</title>
  <desc id="m09-fig1-d">Trục ngang từ 0 giờ đến 24 giờ, năm hàng thứ Hai đến thứ Sáu. Vùng có viền là khung 07:00 đến 17:30. Chín tin nằm ngoài khung: 06:40 và 20:45, 21:30 thứ Hai; 18:05, 22:15 thứ Ba; 19:20, 23:10 thứ Tư; 20:00 thứ Năm; 21:50 thứ Sáu. Năm tin là hình tròn tô đặc, nghĩa là thông tin cá nhân của học sinh đăng lên nhóm lớp: 20:45 thứ Hai, 18:05 thứ Ba, 19:20 thứ Tư, 20:00 thứ Năm, 15:30 thứ Sáu. Hình tròn rỗng là tin chung trên nhóm lớp, hình vuông là tin nhắn riêng, hình tam giác là cuộc gọi.</desc>
  <style>.w{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.ax{stroke:#334;stroke-width:1.5}.ln{stroke:#ccc;stroke-width:1}.o{fill:#fff;stroke:#1f3a5f;stroke-width:2}.f{fill:#a33;stroke:#a33;stroke-width:2}.q{fill:#1f3a5f}.t{font:12px system-ui,sans-serif;fill:#334}.h{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
  <text x="20" y="22" class="h">Một tuần, một lớp, 24 tin nhắn (dữ liệu giả lập)</text>
  <rect x="236" y="48" width="294" height="180" class="w"/>
  <text x="240" y="44" class="t">07:00</text><text x="500" y="44" class="t">17:30</text>
  <line x1="40" y1="70" x2="712" y2="70" class="ln"/><line x1="40" y1="105" x2="712" y2="105" class="ln"/><line x1="40" y1="140" x2="712" y2="140" class="ln"/><line x1="40" y1="175" x2="712" y2="175" class="ln"/><line x1="40" y1="210" x2="712" y2="210" class="ln"/>
  <text x="8" y="74" class="t">T2</text><text x="8" y="109" class="t">T3</text><text x="8" y="144" class="t">T4</text><text x="8" y="179" class="t">T5</text><text x="8" y="214" class="t">T6</text>
  <line x1="40" y1="240" x2="712" y2="240" class="ax"/>
  <text x="34" y="256" class="t">0h</text><text x="200" y="256" class="t">6h</text><text x="366" y="256" class="t">12h</text><text x="534" y="256" class="t">18h</text><text x="698" y="256" class="t">24h</text>
  <circle cx="226.7" cy="70" r="6" class="o"/><rect x="237" y="64" width="12" height="12" class="q"/><circle cx="380.7" cy="70" r="6" class="o"/><circle cx="621" cy="70" r="7" class="f"/><rect x="636" y="64" width="12" height="12" class="q"/>
  <circle cx="259.3" cy="105" r="6" class="o"/><rect x="323.3" y="99" width="12" height="12" class="q"/><circle cx="546.3" cy="105" r="7" class="f"/><rect x="657" y="99" width="12" height="12" class="q"/><circle cx="506.7" cy="105" r="6" class="o"/>
  <circle cx="238.3" cy="140" r="6" class="o"/><rect x="356" y="134" width="12" height="12" class="q"/><circle cx="581.3" cy="140" r="7" class="f"/><path d="M432,133 L439,146 L425,146 z" class="q"/><rect x="682.7" y="134" width="12" height="12" class="q"/>
  <circle cx="278" cy="175" r="6" class="o"/><circle cx="411" cy="175" r="6" class="o"/><rect x="514.7" y="169" width="12" height="12" class="q"/><circle cx="600" cy="175" r="7" class="f"/>
  <rect x="248.7" y="204" width="12" height="12" class="q"/><circle cx="292" cy="210" r="6" class="o"/><circle cx="474" cy="210" r="7" class="f"/><circle cx="651.3" cy="210" r="6" class="o"/><rect x="491.3" y="204" width="12" height="12" class="q"/>
  <circle cx="50" cy="282" r="6" class="o"/><text x="62" y="286" class="t">nhóm lớp, tin chung</text>
  <circle cx="210" cy="282" r="7" class="f"/><text x="222" y="286" class="t">nhóm lớp, có thông tin cá nhân (sai kênh)</text>
  <rect x="474" y="276" width="12" height="12" class="q"/><text x="492" y="286" class="t">nhắn riêng</text>
  <path d="M590,275 L597,288 L583,288 z" class="q"/><text x="604" y="286" class="t">gọi điện</text>
  <text x="20" y="316" class="t">Ngoài khung: 9/24 tin. Sai kênh: 5/24 tin, trong đó 4 tin vừa sai kênh vừa ngoài khung. Hình dạng dấu mang thông tin, không cần phân biệt màu.</text>
</svg>
<figcaption>Hình 1. Nhật ký tin nhắn một tuần của lớp 4A (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Điều cần thấy: tin ngoài giờ dồn vào buổi tối (18:00–23:30), và 4 trong 5 tin sai kênh cũng rơi vào buổi tối – lúc phụ huynh lo lắng và GV khó trả lời cẩn thận. Quy ước cần giải quyết cả hai: giờ nào trả lời, và chuyện của một em thì nói ở đâu.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: quy ước + mẫu trả lời + FAQ in/ghim | GVCN đếm nhật ký, PHT soạn quy ước chung, ghim FAQ lên nhóm, gửi bản giấy trong họp phụ huynh | Không tốn thêm | Mất thời gian soạn lần đầu | **Mặc định**, làm được ở mọi trường |
| Sổ liên lạc điện tử nhà trường đang dùng | Dùng mục thông báo lớp cho tin chung, tin riêng cho từng gia đình | Theo hợp đồng của trường | Phụ huynh có thể chưa quen; vẫn cần quy ước | Khi trường đã có và phụ huynh đã cài |
| AI chat | Soạn nháp quy ước, mẫu trả lời, FAQ từ thông báo đã ban hành (không dán tin nhắn thật có tên) | Miễn phí/trả phí tùy dịch vụ, kiểm tra trang chính thức | Có thể bịa giờ, bịa thủ tục; phải đối chiếu nguồn | Khi đã có thông báo gốc, cần viết lại dễ hiểu |
| Trả lời tự động trong ứng dụng chat (nếu có) | Tin nhắn tự động ngoài giờ: "Cô sẽ trả lời trong giờ làm việc…" | Tùy ứng dụng, kiểm tra trang chính thức | Không phân biệt việc khẩn | Bổ sung, sau khi có quy ước |
| AI Agent | Đọc nhật ký giả, tạo bảng đếm và bản nháp FAQ | Cần môi trường Agent được phép | Không để Agent tự gửi tin cho phụ huynh | Khi trường muốn chuẩn hóa cho nhiều lớp |

Cốt lõi là quy ước và thói quen chuyển kênh – **không cần AI**. AI chỉ giúp viết lại cho dễ hiểu, và tuyệt đối không tự gửi tin.

## 5. Cầm tay chỉ việc

Bảng tính dùng tên nút Google Trang tính giao diện tiếng Việt. Tên nút ứng dụng chat (ghim, ẩn tin, quyền quản trị) khác nhau theo ứng dụng và phiên bản; chưa chụp màn hình trên tài khoản thật, nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Ghi nhật ký một tuần (baseline).** Mở tệp `ds-m09-nhat-ky-tin-nhan` để xem mẫu cột. Với lớp thật, GVCN ghi **không chép nội dung tin**, chỉ ghi: mã tin, thứ, giờ, kênh, chủ đề tóm tắt (không tên), có thông tin cá nhân không, có phải câu hỏi lặp không.
- Kết quả nhìn thấy: bảng 7 cột, mỗi tin một dòng.
- Lỗi thường gặp: chụp màn hình cả nhóm chat làm "minh chứng". Cách sửa: chỉ ghi dòng tóm tắt; ảnh chụp có tên, số điện thoại là dữ liệu cá nhân.

**Bước 2. Đếm ba dấu hiệu có mẫu số.** Nhập tệp vào bảng tính (**Tệp → Nhập → Tải lên**). Thêm cột H và I:

```
H2  Ngoài giờ   =IF(OR(C2<TIME(7;0;0);C2>TIME(17;30;0));"có";"không")
I2  Sai kênh    =IF(AND(F2="có";D2="nhom_lop");"SAI KÊNH";"")
```

Ở ô tổng hợp:

```
Tỷ lệ ngoài giờ    =COUNTIF(H2:H25;"có")/COUNTA(A2:A25)        → 9/24 = 37,5%
Tỷ lệ sai kênh     =COUNTIF(I2:I25;"SAI KÊNH")/COUNTA(A2:A25)  → 5/24 = 20,8%
Tỷ lệ câu hỏi lặp  =COUNTIF(G2:G25;"có")/COUNTA(A2:A25)        → 7/24 = 29,2%
```

- Lỗi thường gặp: cột giờ bị đọc thành chữ nên công thức ra "không" hết. Cách sửa: chọn cột C, **Định dạng → Số → Thời gian**.
- Khung 07:00–17:30 là ví dụ; dùng khung trường quyết định ở Bước 3.

**Bước 3. Soạn quy ước liên lạc (1 trang).** Dùng mẫu `tpl-m09-quy-uoc-lien-lac`. Tám mục bắt buộc:

1. Các kênh chính thức và mục đích từng kênh (bảng ở mục 2).
2. Khung giờ liên lạc thường ngày (ví dụ 07:00–17:30, thứ Hai–thứ Sáu).
3. Thời gian phản hồi (ví dụ trong 1 ngày làm việc; trường tự quyết).
4. **Việc khẩn** liên quan đến an toàn học sinh: gọi số trực của trường (ghi số trực ban của trường trong bản chính thức), không chờ nhắn tin.
5. Những điều không làm trên nhóm lớp: không hỏi, không đăng điểm, nhận xét, sức khỏe, vi phạm, khoản nộp, ảnh của một em; không nêu tên học sinh khác để phàn nàn.
6. Ảnh và video: chỉ nhà trường đăng ảnh hoạt động trên kênh chính thức khi đã có đồng ý theo quy trình của trường (xem bài M10).
7. Quản trị viên nhóm và việc ẩn/gỡ tin sai kênh.
8. Ngày hiệu lực, người duyệt, lịch rà soát.

- Lỗi thường gặp: viết quy ước như lệnh cấm ("Phụ huynh KHÔNG được nhắn sau 17:30"). Cách sửa: viết theo hướng dẫn ("Sau 17:30, cô sẽ trả lời vào sáng hôm sau. Việc khẩn về an toàn của con, xin gọi số trực của trường.").

**Bước 4. Viết mẫu trả lời chuyển kênh.** Ba câu dùng nhiều nhất:

| Tình huống trên nhóm lớp | Trả lời trên nhóm (ngắn) | Việc làm tiếp |
|---|---|---|
| Hỏi điểm, nhận xét của con | "Cảm ơn anh/chị. Cô sẽ nhắn riêng về kết quả của con trong giờ làm việc." | Nhắn riêng; ẩn tin hỏi nếu có điểm hoặc tên |
| Phàn nàn có nêu tên học sinh khác | "Cô đã nhận thông tin. Để bảo vệ các con, cô xin trao đổi riêng với anh/chị." | Ẩn/gỡ tin theo quyền quản trị; báo GVCN, Ban Giám hiệu nếu liên quan an toàn |
| Đăng ảnh con bị thương | "Cô đã thấy, cô gọi anh/chị ngay để trao đổi." | Gọi điện; báo y tế trường, Ban Giám hiệu theo quy trình của trường; gỡ ảnh khỏi nhóm khi phụ huynh đồng ý |

**Bước 5. Lập FAQ từ câu hỏi lặp.** Lọc cột G = "có", gom 7 câu hỏi thành 7 mục FAQ. Mỗi mục có 5 cột: Câu hỏi | Trả lời ngắn | Nguồn (thông báo, kế hoạch đã ban hành) | Người duyệt | Ngày cập nhật. Có thể dùng prompt `p-m09` để viết nháp câu trả lời **từ thông báo gốc**; mọi giờ, ngày, thủ tục phải đối chiếu nguồn.

**Bước 6. Duyệt và công bố.** PHT đọc quy ước và FAQ, đối chiếu với kế hoạch năm học; HT duyệt. GVCN ghim quy ước và FAQ lên nhóm lớp, gửi bản in trong buổi họp phụ huynh, giải thích trực tiếp vì sao có quy ước (bảo vệ các con, trả lời cẩn thận hơn).

**Bước 7. Đo lại sau 4 tuần.** Ghi nhật ký thêm một tuần với cùng cột, tính lại ba tỷ lệ, so với baseline. Ghi kết quả theo lớp/khối, không xếp hạng giáo viên.

**SOP 7 bước:**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Ghi nhật ký baseline một tuần (không chép nội dung tin) | GVCN | GVCN | Tuần 1 |
| 2 | Đếm ba tỷ lệ có mẫu số | GVCN | PHT | Cuối tuần 1 |
| 3 | Soạn quy ước chung cho trường | PHT | HT | Tuần 2 |
| 4 | Soạn mẫu trả lời chuyển kênh và FAQ lớp | GVCN | PHT | Tuần 2 |
| 5 | Duyệt quy ước, FAQ | PHT | HT | Đầu tuần 3 |
| 6 | Công bố: ghim nhóm, bản in, giải thích trong họp phụ huynh | GVCN | GVCN | Tuần 3 |
| 7 | Đo lại, báo cáo theo khối | GVCN | PHT | Tuần 7 |

## 6. Thực hành có hướng dẫn

1. Mở **Lab L01**, phần xếp 8 loại thông tin vào kênh Công khai/Nội bộ/Riêng tư. Thử đưa "Danh sách học sinh kèm số điện thoại phụ huynh" vào Công khai: lab báo lỗi ngay. Xếp đúng cả 8 loại rồi bấm chấm.
2. Tải tệp `ds-m09-nhat-ky-tin-nhan`, làm Bước 2. Kết quả phải là 9/24, 5/24, 7/24.
3. Lọc các tin SAI KÊNH (TN04, TN08, TN13, TN19, TN22). Với mỗi tin, viết một câu trả lời ngắn trên nhóm và một tin nhắn riêng.
4. Mở prompt `p-m09`. Biến cần điền: cấp học và lớp, khung giờ, thời gian phản hồi, danh sách kênh, câu hỏi lặp, thông báo gốc làm nguồn. Chỉ dán chủ đề tóm tắt, không dán tin nhắn thật.
5. Đọc bản nháp AI: gạch mọi giờ, ngày, thủ tục không có trong thông báo gốc.
6. Ghép thành bản quy ước 1 trang và FAQ 7 câu theo mẫu tải về; nhờ một đồng nghiệp đọc với vai phụ huynh và ghi chỗ khó hiểu.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (thông báo chung ghim nhóm lớp): "Kính gửi quý phụ huynh lớp 4A. Từ thứ Hai tuần sau, lớp áp dụng quy ước liên lạc đã được Ban Giám hiệu duyệt (đính kèm). Cô trả lời tin nhắn trong giờ 07:00–17:30 các ngày làm việc; tin gửi sau giờ, cô trả lời sáng hôm sau. Việc liên quan đến một con, xin nhắn riêng hoặc gọi cô. Việc khẩn về an toàn của con, xin gọi số trực của trường. Các câu hỏi thường gặp ở tệp FAQ ghim bên trên."

Mẫu tin riêng đúng (cùng tình huống TN13): "Chào anh/chị, cô là GVCN lớp 4A. Về câu hỏi tiền ăn của con: theo sổ của bộ phận kế toán, khoản tháng này của con đã được ghi nhận ngày …; nếu anh/chị thấy chưa khớp, cô chuyển bộ phận kế toán kiểm tra và báo lại."

Checklist trước khi công bố:

- [ ] Quy ước có đủ 8 mục; khung giờ, thời gian phản hồi do trường quyết định.
- [ ] Có cách liên lạc khi khẩn về an toàn học sinh, không dựa vào tin nhắn.
- [ ] Không có câu mang tính đe dọa, cấm đoán phụ huynh.
- [ ] Mỗi câu FAQ có nguồn, người duyệt, ngày cập nhật.
- [ ] Không có tên, ảnh, điểm, sức khỏe, khoản nộp của học sinh trong bất kỳ tin chung nào.
- [ ] Quản trị viên nhóm được ghi tên; biết cách ẩn/gỡ tin sai kênh.
- [ ] Bản nháp AI (nếu có) đã được đối chiếu thông báo gốc; HT đã duyệt.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Nhật ký mẫu 24 tin | Ngoài giờ 9/24 = 37,5%; sai kênh 5/24 = 20,8%; lặp 7/24 = 29,2% |
| 2 | TN18 lúc 17:10 | "không" ngoài giờ (trong khung 07:00–17:30) |
| 3 | TN22 lúc 15:30, hỏi về vi phạm trên nhóm lớp | Trong giờ nhưng SAI KÊNH |
| 4 | TN09 lúc 22:15, nhắn riêng hỏi nhận xét | Ngoài giờ nhưng đúng kênh; trả lời sáng hôm sau |
| 5 | Lab L01: danh sách học sinh kèm số điện thoại vào Công khai | Báo lỗi ngay, gợi ý chuyển Riêng tư |
| 6 | FAQ "Giờ họp phụ huynh" không ghi nguồn | Không đạt; phải dẫn thông báo của GVCN ngày ban hành |
| 7 | Đổi khung thành 06:30–18:00 | Ngoài giờ còn 8/24 = 33,3% (chỉ TN01 lúc 06:40 vào trong khung; TN08 lúc 18:05 vẫn ngoài khung) |

Cách phát hiện sai nhanh: nếu tổng số tin ngoài giờ cộng tin trong giờ khác 24, có ô giờ bị đọc thành chữ.

## 8. Vận dụng sáng tạo

### Mầm non
Trẻ chưa dùng điện thoại; mọi liên lạc qua phụ huynh. Thêm vào quy ước: thông tin đón, trả trẻ và người đón thay (chỉ trao đổi riêng, xác nhận trực tiếp); ăn uống, giấc ngủ, sức khỏe trong ngày (riêng tư). Thực đơn tuần đăng kênh chung. Ảnh hoạt động của trẻ chỉ đăng khi có đồng ý của cha mẹ theo quy trình của trường; điều lệ trường mầm non là văn bản riêng, cần kiểm tra quy định hiện hành.

### Tiểu học
Như ví dụ lớp 4A. Kết quả đánh giá học sinh theo quy định đánh giá tiểu học hiện hành (TT 27/2020, đã được sửa đổi bởi TT 89/2026) chỉ trao đổi riêng với từng gia đình. Nhắc phụ huynh không gọi con trong giờ học; trường áp dụng quy định về điện thoại trong giờ học (Điều lệ trường, TT 15/2026, Điều 38) và quy định nội bộ.

### THCS
Học sinh có thể ở trong nhóm chat của lớp. Tách nhóm phụ huynh và nhóm học sinh; quy ước riêng cho nhóm học sinh (không đăng ảnh bạn, không chế giễu). Tình huống bắt nạt hoặc mâu thuẫn giữa học sinh không xử lý trên nhóm; chuyển GVCN, người phụ trách tư vấn và Ban Giám hiệu theo quy trình phối hợp.

### THPT
Học sinh đã lớn, nhiều việc trao đổi trực tiếp với học sinh. Quy ước nêu rõ việc nào thông báo cho cả phụ huynh và học sinh (lịch thi, hồ sơ tuyển sinh), việc nào trao đổi một-một. Tư vấn chọn môn, hướng nghiệp là thông tin riêng, không đăng kết quả tư vấn hay nguyện vọng của một em lên nhóm.

Điều kiện khó khăn: phụ huynh không dùng điện thoại thông minh hoặc không có mạng thì dùng sổ liên lạc giấy, bản in quy ước và FAQ phát trong họp; giữ nguyên quy tắc "chuyện của một em nói riêng". Lớp có phụ huynh không đọc thạo tiếng Việt: nhờ người hỗ trợ được phân công, không nhờ phụ huynh khác dịch chuyện riêng.

**Cảnh báo pháp lý:** Điểm, nhận xét, sức khỏe, vi phạm, khoản nộp của một học sinh là dữ liệu cá nhân; chỉ xử lý đúng mục đích, tối thiểu (Luật 91/2025, Điều 3). Dữ liệu của trẻ em có quy định riêng tại Điều 24 Luật 91/2025; với trẻ từ đủ 07 tuổi, việc công bố thông tin riêng tư cần cả trẻ và người đại diện đồng ý. NĐ 356/2025 Điều 4 có danh mục dữ liệu nhạy cảm và nội dung phân quyền giới hạn truy cập; người phụ trách đối chiếu danh mục trước khi trao đổi thông tin sức khỏe. Điều lệ trường (TT 15/2026) Điều 38 có quy định về điện thoại trong giờ học; Điều 17 khoản 5 yêu cầu ứng dụng công nghệ số và AI an toàn, có kiểm soát. Khung giờ, thời gian phản hồi trong bài là ví dụ, không phải quy định. Các trích dẫn trên chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo lớp/khối, không xếp hạng giáo viên; baseline là tuần ghi nhật ký đầu tiên):

| Chỉ số | Baseline (giả lập) | Đo lại |
|---|---|---|
| Tỷ lệ tin ngoài khung giờ | 9/24 = 37,5% | Tuần 7 |
| Tỷ lệ tin có thông tin cá nhân trên nhóm lớp | 5/24 = 20,8% | Tuần 7, mục tiêu tiến tới 0 |
| Tỷ lệ câu hỏi lặp | 7/24 = 29,2% | Tuần 7 |
| Số lần thông tin của học sinh bị đăng lên kênh chung bởi nhà trường | Mục tiêu 0 | Hằng tháng |

Không hứa trước mức giảm; số tin nhắn còn phụ thuộc thời điểm trong năm học (đầu năm, kỳ kiểm tra thường nhiều hơn).

## 9. Hướng dẫn lại

Kịch bản 15 phút cho PHT hướng dẫn GVCN trong buổi sinh hoạt (người được hướng dẫn tự làm, người hướng dẫn hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–3 | Vấn đề: chiếu Hình 1, đếm dấu ngoài khung và dấu tô đặc | "Tin nào vừa sai kênh vừa ngoài giờ?" |
| 3–7 | Demo: lọc nhật ký mẫu, ra 9/24, 5/24, 7/24 | "Mẫu số ở đây là gì?" |
| 7–12 | GVCN tự viết trả lời trên nhóm và tin riêng cho TN04 (hỏi điểm) | "Câu trả lời trên nhóm có lộ gì không?" |
| 12–15 | Chốt: GVCN ghi nhật ký baseline tuần tới; ai duyệt quy ước | "Việc khẩn thì liên lạc bằng cách nào? Khi nào không dùng AI?" |

Hoạt động đồng đẳng: hai GVCN đóng vai, một người là phụ huynh nhắn tin lúc 21:00 về chuyện con bị bạn trêu, người kia trả lời theo quy ước; đổi vai, rồi đối chiếu checklist mục 7. Hỗ trợ 1:1 cho GV chưa quen bảng tính: ghi nhật ký trên giấy kẻ sẵn 7 cột, cuối tuần cùng đếm bằng tay, sau đó mới nhập bảng tính.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P1**: bảng đếm ba tỷ lệ từ nhật ký (giả lập hoặc đã bỏ mọi thông tin nhận dạng), quy ước liên lạc 1 trang có tên người duyệt, FAQ 7 câu có nguồn, ảnh kết quả phần xếp kênh của Lab L01.

Hành động tiếp theo: áp dụng quy ước cho một lớp thử trong 4 tuần, đo lại, rồi PHT quyết định nhân rộng cho cả khối.
