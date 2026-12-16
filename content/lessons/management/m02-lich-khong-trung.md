---
id: pb-m02-lich-khong-trung
kind: playbook
code: M02
title: Lịch tuần không trùng họp, không chồng kiểm tra
summary: Lịch họp, lịch kiểm tra và lịch sinh hoạt nằm ở bốn nơi nên trùng phòng, trùng người, một lớp làm ba bài kiểm tra trong ngày. Bài này gom lịch về một bảng, dùng công thức cảnh báo xung đột, xử lý theo thứ tự ưu tiên và theo dõi bằng Kanban có người duyệt.
levels: [MN, TH, THCS, THPT]
roles: [PHT, HT, TTCM, NV]
proficiency: co-ban
objectives:
  - Phân biệt trùng giờ với chạm giờ và viết đúng điều kiện trùng giờ cho hai sự kiện
  - Dựng bảng sự kiện và bảng người tham gia, có công thức báo trùng phòng, trùng người, trùng lớp và vượt mật độ kiểm tra
  - Xử lý xung đột theo thứ tự ưu tiên, chạy lại kiểm tra đến khi hết cảnh báo và ghi số đo trước/sau
prerequisites:
  - Biết mở tệp CSV bằng bảng tính và kéo công thức xuống
  - Có lịch công tác tuần (hoặc dùng dữ liệu giả lập của bài)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L03]
promptIds: [p-m02]
resourceIds: [ds-lich-tuan-su-kien, ds-lich-tuan-tham-gia, tpl-lich-mau-dieu-hanh]
legalRefs:
  - id: tt89-2026
    article: Điều 15 – kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc; Điều 20 khoản 5 – Sở ra đề chung cuối kỳ một số môn lớp 9, 12
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
  - id: luat91-2025
    article: Điều 3 – xử lý dữ liệu cá nhân đúng phạm vi, mục đích
keywords: [lịch, trùng lịch, lịch họp, lịch kiểm tra, xung đột lịch, kanban, điều hành, lịch công tác tuần, đặt phòng, phó hiệu trưởng]
assessment:
  rubric:
    - criterion: Phát hiện xung đột
      levels:
        - Chưa kiểm, phát hiện khi đã diễn ra
        - Kiểm bằng mắt, bỏ sót hoặc báo nhầm cặp chạm giờ
        - Công thức báo đúng trùng phòng, người, lớp; cặp chạm giờ không bị báo
        - Như mức 2, có cảnh báo mật độ và cột báo thiếu dữ liệu
    - criterion: Xử lý xung đột
      levels:
        - Dời lịch tùy ý, không báo người liên quan
        - Có dời nhưng không theo thứ tự ưu tiên hoặc không chạy lại kiểm tra
        - Dời theo thứ tự ưu tiên, chạy lại đến khi hết cảnh báo phải xử lý
        - Như mức 2, ghi lý do dời và người duyệt cho từng thay đổi
    - criterion: Lịch mẫu và Kanban
      levels:
        - Không có khung cố định
        - Có khung cố định nhưng không ai giữ
        - Khung cố định được ban hành; Kanban có đủ 5 cột, mỗi thẻ có người duyệt
        - Như mức 2, có giới hạn số thẻ đang kiểm và bảng đo trước/sau
  questions:
    - q: Họp tổ kết thúc 10:00, tập huấn bắt đầu 10:00 cùng một giáo viên. Có phải xung đột không?
      options:
        - Có, vì cùng một mốc giờ
        - Không, đây là chạm giờ; điều kiện trùng là bắt đầu A < kết thúc B và bắt đầu B < kết thúc A
        - Chỉ xung đột nếu khác phòng
      answer: 1
      explain: 10:00 < 10:00 là sai nên không trùng. Nếu trường muốn có thời gian di chuyển, đặt quy ước đệm 10 phút riêng và ghi rõ.
    - q: Dời họp tổ A (E02) sang 09:00–10:30 thì điều gì xảy ra với dữ liệu mẫu?
      options:
        - Hết mọi xung đột
        - GV A hết trùng, nhưng Phòng họp 1 trùng E03 trong 60 phút và GV B trùng E04 trong 30 phút
        - GV A vẫn trùng 30 phút
      answer: 1
      explain: E01 kết thúc 09:00 nên GV A chỉ chạm giờ. Nhưng E03 dùng Phòng họp 1 từ 09:30 (trùng 09:30–10:30) và GV B có tập huấn E04 từ 10:00 (trùng 10:00–10:30). Sửa một chỗ sinh hai chỗ mới, vì vậy phải chạy lại kiểm tra sau mỗi lần dời.
    - q: Ai quyết định dời một bài kiểm tra đã thông báo cho học sinh?
      options:
        - Công cụ AI chọn khung trống gần nhất rồi gửi thông báo
        - Phó hiệu trưởng phụ trách duyệt, sau khi trao đổi với giáo viên bộ môn
        - Người đăng ký sau cùng
      answer: 1
      explain: AI chỉ phát hiện và gợi ý. Lịch có học sinh ưu tiên giữ; nếu phải dời, người có thẩm quyền duyệt và thông báo qua kênh chính thức.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) lưu lịch ở bốn nơi: sổ lịch công tác giấy của văn thư, nhóm tin nhắn của Ban Giám hiệu, bảng tin phòng giáo viên và lịch kiểm tra riêng của từng tổ. Không ai nhìn thấy toàn bộ.

Tuần 12–15/01/2027 (dữ liệu giả lập) xảy ra bốn việc:

- **Thứ Ba 12/01, 08:30.** GV A đang coi bài kiểm tra Toán lớp L1 (07:30–09:00) thì được nhắc vào họp tổ A. GV A rời phòng thi 30 phút trước khi hết giờ hoặc vắng họp.
- **09:30 cùng ngày.** Ban đại diện cha mẹ học sinh đến Phòng họp 1 theo lịch, nhưng tổ A còn họp đến 10:00. Khách đứng chờ ở hành lang.
- **Chiều 12/01.** Lớp L1 làm thêm hai bài kiểm tra (Ngữ văn, Tiếng Anh). Cả ngày ba bài; học sinh và phụ huynh phản ánh.
- **Thứ Tư 13/01, 15:00.** GV D chủ trì câu lạc bộ lớp L2 nhưng họp hội đồng kéo dài đến 16:00. Câu lạc bộ không có người phụ trách trong một giờ.

Hệ quả khi làm sai: bài kiểm tra mất người coi, khách của trường bị chờ, học sinh quá tải, hoạt động có học sinh không có người phụ trách. Mỗi lần xử lý gấp lại sinh thêm một tin nhắn "đổi lịch" lúc tối muộn.

Mục tiêu của bài: mọi lịch vào **một bảng**, bảng **tự báo** xung đột trước khi duyệt, PHT xử lý theo **thứ tự ưu tiên** đã thống nhất, lịch tuần được duyệt và thông báo một lần. Dữ liệu dùng mã người (HT, PHT, GV A–E), mã lớp (L1–L3), không có tên thật.

## 2. Hiểu bản chất

Lịch là một bảng mà mỗi dòng là một sự kiện có 4 thứ: **thời gian, nơi, người, đối tượng** (lớp, nhóm học sinh). Xung đột xảy ra khi hai dòng cùng dùng một thứ "chỉ có một" (một phòng, một người, một lớp) trong cùng một khoảng thời gian.

Ẩn dụ: phòng khám đặt lịch. Một bác sĩ không khám hai người cùng lúc, một phòng không chứa hai ca, một bệnh nhân không ở hai phòng. Phòng khám không đợi bệnh nhân đến rồi mới phát hiện trùng; họ kiểm ngay lúc nhận đặt lịch.

Điều kiện trùng giờ (cùng ngày) chỉ có một dòng:

```
bắt đầu A < kết thúc B  VÀ  bắt đầu B < kết thúc A
```

Ví dụ đúng: E01 07:30–09:00 và E02 08:30–10:00 → 07:30 < 10:00 và 08:30 < 09:00 → trùng 30 phút (08:30–09:00).

Phản ví dụ: E02 kết thúc 10:00 và E04 bắt đầu 10:00 → 10:00 < 10:00 là sai → **không trùng**, chỉ chạm giờ. Nhiều người kiểm bằng mắt gọi đây là trùng và dời lịch không cần thiết.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Trùng giờ | Hai khoảng thời gian có phần chung dài hơn 0 phút | Chạm giờ (kết thúc = bắt đầu) |
| Xung đột cứng | Trùng phòng, trùng người, trùng lớp; phải xử lý | Cảnh báo mềm |
| Cảnh báo mềm | Không trùng giờ nhưng vi phạm quy ước, ví dụ lớp có hơn 2 bài kiểm tra/ngày | Quy định pháp luật (đây là quy ước nội bộ) |
| Khung cố định | Lịch lặp lại cả học kỳ (họp hội đồng, sinh hoạt tổ) | Lịch phát sinh |
| Lịch | Bố trí theo **thời gian** | Kanban, bố trí theo **trạng thái** (đề xuất, đang kiểm, đã duyệt) |

Vì sao cần hai bảng: một sự kiện có thể có 7 người (họp hội đồng). Nếu ghi cả 7 người vào một ô, bảng tính không so được từng người. Bảng "người tham gia" ghi mỗi người một dòng, nhờ vậy công thức kiểm được trùng người.

## 3. Quan sát trực quan

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="m02-fig1-t m02-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m02-fig1-t">Dòng thời gian thứ Ba 12/01: chỗ trùng phòng, trùng người, mật độ kiểm tra và một cặp chỉ chạm giờ</title>
  <desc id="m02-fig1-d">Trục giờ từ 07:00 đến 16:00. Hàng Phòng họp 1: E02 08:30–10:00 và E03 09:30–11:00, vùng gạch chéo 09:30–10:00 là trùng 30 phút. Hàng GV A: E01 07:30–09:00 và E02 08:30–10:00, vùng gạch chéo 08:30–09:00 trùng 30 phút. Hàng lớp L1: ba bài kiểm tra E01 07:30–09:00, E05 13:30–14:15, E06 14:30–15:15, không trùng giờ nhưng vượt quy ước 2 bài mỗi ngày. Hàng GV B: E02 kết thúc 10:00, E04 bắt đầu 10:00, chạm giờ, hợp lệ.</desc>
  <style>
    .m02l{font:600 13px system-ui,sans-serif;fill:#10233f}
    .m02s{font:12px system-ui,sans-serif;fill:#334}
    .m02b{fill:#dbe7f3;stroke:#1f3a5f;stroke-width:1.5}
    .m02x{fill:url(#m02hatch);stroke:#a33;stroke-width:2}
    .m02g{stroke:#c8d0da;stroke-width:1}
  </style>
  <defs><pattern id="m02hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fdecea"/><line x1="0" y1="0" x2="0" y2="6" stroke="#a33" stroke-width="2"/></pattern></defs>
  <line x1="150" y1="30" x2="150" y2="262" class="m02g"/><line x1="210" y1="30" x2="210" y2="262" class="m02g"/><line x1="270" y1="30" x2="270" y2="262" class="m02g"/><line x1="330" y1="30" x2="330" y2="262" class="m02g"/><line x1="390" y1="30" x2="390" y2="262" class="m02g"/><line x1="450" y1="30" x2="450" y2="262" class="m02g"/><line x1="510" y1="30" x2="510" y2="262" class="m02g"/><line x1="570" y1="30" x2="570" y2="262" class="m02g"/><line x1="630" y1="30" x2="630" y2="262" class="m02g"/><line x1="690" y1="30" x2="690" y2="262" class="m02g"/>
  <text x="137" y="22" class="m02s">07</text><text x="197" y="22" class="m02s">08</text><text x="257" y="22" class="m02s">09</text><text x="317" y="22" class="m02s">10</text><text x="377" y="22" class="m02s">11</text><text x="437" y="22" class="m02s">12</text><text x="497" y="22" class="m02s">13</text><text x="557" y="22" class="m02s">14</text><text x="617" y="22" class="m02s">15</text><text x="677" y="22" class="m02s">16</text>
  <text x="8" y="62" class="m02l">Phòng họp 1</text>
  <rect x="240" y="38" width="90" height="20" class="m02b"/><text x="244" y="53" class="m02s">E02</text>
  <rect x="300" y="60" width="90" height="20" class="m02b"/><text x="352" y="75" class="m02s">E03</text>
  <rect x="300" y="38" width="30" height="42" class="m02x"/><text x="396" y="62" class="m02s">trùng 30 phút</text>
  <text x="8" y="122" class="m02l">GV A</text>
  <rect x="180" y="98" width="90" height="20" class="m02b"/><text x="184" y="113" class="m02s">E01</text>
  <rect x="240" y="120" width="90" height="20" class="m02b"/><text x="292" y="135" class="m02s">E02</text>
  <rect x="240" y="98" width="30" height="42" class="m02x"/><text x="336" y="122" class="m02s">trùng 30 phút</text>
  <text x="8" y="182" class="m02l">Lớp L1</text>
  <rect x="180" y="168" width="90" height="22" class="m02b"/><text x="184" y="184" class="m02s">E01 KT</text>
  <rect x="540" y="168" width="45" height="22" class="m02b"/><text x="543" y="184" class="m02s">E05</text>
  <rect x="600" y="168" width="45" height="22" class="m02b"/><text x="603" y="184" class="m02s">E06</text>
  <text x="290" y="184" class="m02s">3 bài kiểm tra/ngày &gt; quy ước 2</text>
  <text x="8" y="242" class="m02l">GV B</text>
  <rect x="240" y="228" width="90" height="22" class="m02b"/><text x="244" y="244" class="m02s">E02</text>
  <rect x="330" y="228" width="90" height="22" class="m02b"/><text x="334" y="244" class="m02s">E04</text>
  <text x="430" y="244" class="m02s">chạm 10:00 – hợp lệ</text>
  <text x="8" y="290" class="m02s">Vùng gạch chéo viền đỏ = phần trùng phải xử lý. Mỗi giờ rộng 60 điểm ảnh, mốc 07:00 ở x = 150.</text>
</svg>
<figcaption>Hình 1. Dòng thời gian thứ Ba 12/01/2027 theo phòng, người, lớp (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát điều gì:

- Cùng sự kiện E02 xuất hiện ở hai hàng (Phòng họp 1 và GV A). Một lần dời E02 hợp lý có thể gỡ **hai** xung đột.
- Hàng lớp L1 không có vùng gạch chéo nhưng vẫn có vấn đề. Đó là cảnh báo mềm, cần quy ước của trường.
- Hàng GV B trông "sát nhau" nhưng không trùng. Bảng tính phải xử lý đúng ca này.

Toàn tuần có 11 sự kiện, 22 lượt người tham gia. Kết quả đúng: 1 trùng phòng, 2 trùng người (GV A ngày 12/01; GV D ngày 13/01, trùng 60 phút), 0 trùng lớp, 1 cảnh báo mật độ.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: biểu mẫu đăng ký + bảng tính có công thức | Mọi lịch vào một bảng, công thức báo xung đột, PHT duyệt | Miễn phí trong tài khoản công vụ | Mọi trường có máy tính | Phải giữ kỷ luật "không đăng ký thì không có lịch" | **Mặc định** |
| Bảng giấy khổ lớn + thẻ màu | Lịch tuần dán ở phòng giáo viên, mỗi phòng một hàng | Rất thấp | Trường thiếu thiết bị | Không tự báo trùng người; dễ bỏ sót | Trường không có mạng ổn định |
| AI chat | Dán bảng sự kiện (mã, không tên) vào câu lệnh `p-m02` để phát hiện và gợi ý dời | Tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được phép | Có thể nhầm chạm giờ thành trùng hoặc bịa khung trống | Khi cần gợi ý phương án dời nhanh, đã có công thức để đối chiếu |
| AI Agent | Đọc hai tệp CSV, chạy kiểm tra, xuất bảng cảnh báo | Cần môi trường Agent được cấp quyền | Ít trường có | Không được để Agent sửa lịch thật hay gửi thông báo | Khi lập lịch cho nhiều điểm trường, có người kiểm |
| Nền tảng sẵn có | Lịch dùng chung của tài khoản tổ chức (có thể có chức năng đặt phòng như một tài nguyên nếu quản trị đã bật); Lab L03 Kanban của website | Theo gói tài khoản của trường | Tùy cấu hình | Lịch dùng chung thường không có cảnh báo mật độ kiểm tra theo lớp | Khi trường đã dùng lịch chung; vẫn giữ bảng kiểm mật độ |

Phần cốt lõi **không cần AI**: điều kiện trùng giờ là phép so sánh, bảng tính làm chính xác và lặp lại được. AI chỉ có ích ở bước gợi ý nhiều phương án dời khi lịch dày.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Excel làm tương tự, khác biệt ghi ở cuối mục.

**Bước 1. Gom lịch vào trang "SuKien".** Tạo bảng tính mới, vào **Tệp → Nhập → Tải lên**, chọn tệp `ds-lich-tuan-su-kien`, chọn **Thay thế trang tính hiện tại**. Đổi tên trang thành `SuKien`. Cột: A mã, B ngày, C bắt đầu, D kết thúc, E loại, F nội dung, G phòng, H lớp, I chủ trì.
- Bôi đen cột C, D → **Định dạng → Số → Thời gian**. Kết quả nhìn thấy: giờ căn phải (là số), không căn trái (là chữ).
- Thêm cột M "Kiểm dữ liệu", ô M2: `=IF(OR(C2="";D2="");"THIẾU DỮ LIỆU";IF(D2<=C2;"LỖI: kết thúc không sau bắt đầu";""))`.
- Lỗi thường gặp: giờ nhập "7h30" thành chữ, công thức so sánh sai. Cách sửa: nhập `07:30`.

**Bước 2. Nhập trang "ThamGia" và kéo giờ sang.** Thêm trang mới, nhập tệp `ds-lich-tuan-tham-gia`, đổi tên `ThamGia`. Cột A mã sự kiện, B người. Thêm C ngày, D bắt đầu, E kết thúc:

```
C2: =XLOOKUP(A2;SuKien!A:A;SuKien!B:B)
D2: =XLOOKUP(A2;SuKien!A:A;SuKien!C:C)
E2: =XLOOKUP(A2;SuKien!A:A;SuKien!D:D)
```

Kéo xuống đến dòng 23 (22 lượt tham gia). Định dạng D, E là thời gian.

**Bước 3. Báo trùng phòng.** Ở `SuKien`, ô J2 rồi kéo xuống:

```
=COUNTIFS(B:B;B2;G:G;G2;C:C;"<"&D2;D:D;">"&C2)-1
```

Công thức đếm số sự kiện cùng ngày, cùng phòng, có bắt đầu trước giờ kết thúc của dòng này và kết thúc sau giờ bắt đầu của dòng này. Trừ 1 vì dòng nào cũng tự thỏa với chính nó. Kết quả nhìn thấy: E02 và E03 có số 1; các dòng khác 0.
- Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; báo lỗi thì đổi thành `,`.

**Bước 4. Báo trùng lớp và mật độ kiểm tra.** Ô K2 (trùng lớp): `=IF(H2="";"";COUNTIFS(B:B;B2;H:H;H2;C:C;"<"&D2;D:D;">"&C2)-1)`. Ô L2 (mật độ, quy ước nội bộ tối đa 2 bài/lớp/ngày):

```
=IF(AND(E2="Kiểm tra";COUNTIFS(B:B;B2;H:H;H2;E:E;"Kiểm tra")>2);"MẬT ĐỘ: lớp quá 2 bài/ngày";"")
```

Kết quả: cột K toàn 0; cột L báo ở E01, E05, E06.

**Bước 5. Báo trùng người.** Ở `ThamGia`, ô F2: `=COUNTIFS(B:B;B2;C:C;C2;D:D;"<"&E2;E:E;">"&D2)-1`. Kết quả: 4 dòng có số 1 (GV A ở E01, E02; GV D ở E07, E08). Dòng GV B ở E02 và E04 là 0 vì chỉ chạm 10:00.

**Bước 6. Trang "CanhBao" đếm và liệt kê.**

| Ô | Ý nghĩa | Công thức | Kết quả mẫu |
|---|---|---|---:|
| B2 | Số cặp trùng phòng | `=SUM(SuKien!J2:J)/2` | 1 |
| B3 | Số cặp trùng người | `=SUM(ThamGia!F2:F)/2` | 2 |
| B4 | Số cặp trùng lớp | `=SUM(SuKien!K2:K)/2` | 0 |
| B5 | Số lớp-ngày vượt mật độ | `=COUNTUNIQUE(FILTER(SuKien!B2:B&" "&SuKien!H2:H;SuKien!L2:L<>""))` | 1 |
| A8 | Danh sách dòng cần xử lý | `=FILTER(SuKien!A2:I;(SuKien!J2:J>0)+(SuKien!L2:L<>""))` | E01, E02, E03, E05, E06 |

Chia 2 vì mỗi cặp trùng được đếm ở cả hai dòng. Nếu ô B5 báo lỗi mảng, bọc công thức trong `ARRAYFORMULA(...)`.

**Bước 7. Xử lý theo thứ tự ưu tiên và chạy lại.** Thứ tự ví dụ (Ban Giám hiệu thống nhất trước): (1) lịch có học sinh đã thông báo; (2) lịch theo văn bản cấp trên; (3) họp hội đồng; (4) họp tổ; (5) sinh hoạt, tập huấn nội bộ. Áp vào dữ liệu mẫu:

| Xung đột | Giữ | Dời | Giờ mới | Lý do |
|---|---|---|---|---|
| GV A E01–E02 và Phòng họp 1 E02–E03 | E01 (kiểm tra), E03 (khách đã hẹn) | E02 họp tổ A | 12/01 15:30–17:00, Phòng họp 1 | Ưu tiên 4; giờ mới không vướng ai trong tổ A |
| GV D E07–E08 | E07 họp hội đồng | E08 sinh hoạt CLB | 13/01 16:00–17:00, P105 | Ưu tiên 5; chạm giờ hợp lệ |
| L1 có 3 bài ngày 12/01 | E01, E05 | E06 Tiếng Anh | 13/01 07:30–08:15, P101 | Cần PHT duyệt vì có học sinh; thông báo lại cho lớp |

Ngày 12/01 là thứ Ba tuần 2 của tháng, không thuộc khung sinh hoạt tổ cố định (tuần 1 và 3), nên giờ mới của E02 không vướng khung. Sửa giờ trong `SuKien`; công thức tự tính lại. Kết quả: trang `CanhBao` về 0 ở cả 4 ô.
- Lỗi thường gặp: dời E02 sang 09:00–10:30 vì "chỉ cần qua giờ coi thi". GV A hết trùng, nhưng Phòng họp 1 trùng E03 trong 60 phút và GV B (có mặt ở E02) trùng tập huấn E04 trong 30 phút. Luôn đọc lại trang `CanhBao` sau mỗi lần sửa.

**Bước 8. Theo dõi bằng Kanban, duyệt và thông báo.** Mở Lab L03 hoặc bảng Kanban của trường, tạo 5 cột: *Đề xuất → Đang kiểm xung đột → Cần điều chỉnh → Đã duyệt → Đã thông báo*. Mỗi lịch mới là một thẻ (mã, nội dung, ngày giờ, phòng, người duyệt). Cột "Đang kiểm" giữ tối đa 5 thẻ để PHT không ôm quá nhiều việc dở. PHT chuyển thẻ sang "Đã duyệt" khi trang `CanhBao` về 0; văn thư thông báo lịch tuần một lần qua kênh nội bộ.

Khác biệt Excel: `XLOOKUP` có ở Excel bản mới; bản cũ dùng `=VLOOKUP(A2;SuKien!A:D;2;FALSE)` (đổi số cột 2, 3, 4). Excel không có `COUNTUNIQUE`; dùng `=ROWS(UNIQUE(FILTER(...)))`.

**SOP lịch tuần (bản tóm tắt):**

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Ban hành khung lịch cố định học kỳ | PHT | HT | Tuần đầu học kỳ |
| 2 | Đăng ký lịch qua biểu mẫu | Người tổ chức | Tổ trưởng | Trước 10 ngày (kiểm tra), 3 ngày (họp) |
| 3 | Chạy kiểm xung đột | PHT | PHT | Thứ Năm |
| 4 | Dời lịch theo thứ tự ưu tiên, trao đổi người liên quan | PHT | PHT | Thứ Năm |
| 5 | Chạy lại đến khi hết xung đột cứng | PHT | PHT | Thứ Năm |
| 6 | Duyệt lịch tuần sau | PHT | HT | Thứ Sáu 10:00 |
| 7 | Thông báo một lần qua kênh nội bộ | Văn thư | PHT | Thứ Sáu 15:00 |
| 8 | Ghi số đo tuần | PHT | PHT | Thứ Sáu |

Tải bản đầy đủ: `tpl-lich-mau-dieu-hanh` (có khung cố định, biểu mẫu đăng ký, bảng đo).

## 6. Thực hành có hướng dẫn

Đầu vào: hai tệp `ds-lich-tuan-su-kien` và `ds-lich-tuan-tham-gia`, Lab L03, câu lệnh `p-m02`.

1. Làm Bước 1–6 trên bảng tính. Đối chiếu trang `CanhBao` với kết quả mẫu: 1 – 2 – 0 – 1.
2. Thử ca bẫy: đổi E02 thành 09:00–10:30. Ghi lại: ô B2 = ?, ô B3 = ? (đúng: B2 = 1, B3 = 2 vì GV A hết trùng nhưng GV B trùng mới, GV D vẫn trùng). Đổi lại 08:30–10:00.
3. Áp ba phương án dời ở Bước 7. Trang `CanhBao` phải về 0 – 0 – 0 – 0.
4. Mở Lab L03, bấm nạp mẫu Kanban, thêm 3 thẻ "Dời E02", "Dời E06", "Dời E08", người phụ trách PHT, hạn 11/01/2027. Chuyển thẻ "Dời E02" sang cột cuối. Đặt "ngày hôm nay giả lập" là 12/01/2027, lọc quá hạn: chỉ hai thẻ E06, E08 hiện ra, vì việc đã xong không tính quá hạn.
5. Mở câu lệnh `p-m02` trong thư viện, điền biến *truong*, *tuan*, *khung_co_dinh*, *quy_uoc_mat_do*, *thu_tu_uu_tien*, *su_kien*, *nguoi_tham_gia* bằng ví dụ có sẵn. Nếu dùng AI, so kết quả với trang `CanhBao`. AI báo E02–E04 là trùng thì đánh dấu bản nháp sai.
6. Làm bài nhận diện 7 lãng phí trong Lab L03: chọn lãng phí nào tương ứng "thông báo đổi lịch nhiều lần" (làm lại) và "đi tìm lịch ở bốn nơi" (tìm hồ sơ).

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (thông báo lịch tuần sau khi duyệt):

> Lịch tuần 12–15/01/2027 đã kiểm xung đột: 0 trùng phòng, 0 trùng người, 0 trùng lớp; mỗi lớp tối đa 2 bài kiểm tra/ngày. Thay đổi so với đăng ký: họp tổ A chuyển 15:30–17:00 thứ Ba; sinh hoạt CLB L2 chuyển 16:00–17:00 thứ Tư; kiểm tra Tiếng Anh L1 chuyển 07:30 thứ Tư. Người duyệt: PHT (ký tên). Bản này thay mọi tin nhắn đổi lịch trước đó.

Checklist trước khi duyệt:

- [ ] Mọi sự kiện có ngày, giờ bắt đầu, giờ kết thúc; cột "Kiểm dữ liệu" trống.
- [ ] Trang `CanhBao` bằng 0 ở trùng phòng, trùng người, trùng lớp.
- [ ] Cảnh báo mật độ đã xử lý hoặc có lý do giữ được ghi lại.
- [ ] Mỗi thay đổi có lý do theo thứ tự ưu tiên và đã báo người liên quan.
- [ ] Lịch có học sinh bị dời đã có PHT duyệt và kế hoạch thông báo lại.
- [ ] Không có tên học sinh trong lịch chung.
- [ ] Bản AI (nếu có) đã đối chiếu với công thức.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu | Trùng phòng 1 (E02–E03, 30 phút); trùng người 2 (GV A 30 phút, GV D 60 phút); trùng lớp 0; mật độ 1 (L1 ngày 12/01) |
| 2 | GV B ở E02 (đến 10:00) và E04 (từ 10:00) | Không báo trùng |
| 3 | E02 đổi thành 09:00–10:30 | GV A hết trùng (chạm 09:00); sinh trùng mới GV B E02–E04 (30 phút); trùng phòng vẫn 1 (E02–E03, 60 phút); trang `CanhBao` 1 – 2 – 0 – 1 |
| 4 | E02 đổi thành 15:30–17:00 | Hết trùng phòng và trùng GV A |
| 5 | E08 đổi thành 16:00–17:00 | Hết trùng GV D |
| 6 | E06 chuyển sang 13/01 07:30–08:15 | L1 còn 2 bài ngày 12/01, hết cảnh báo mật độ |
| 7 | Xóa giờ kết thúc của E09 | Cột "Kiểm dữ liệu" báo THIẾU DỮ LIỆU |
| 8 | Sau ca 4, 5, 6 | Trang `CanhBao` 0 – 0 – 0 – 0 |

Cách phát hiện sai nhanh: nếu trùng phòng ra số lẻ (0,5; 1,5), có dòng bị lệch định dạng giờ hoặc phòng ghi khác nhau ("Phòng họp 1" và "phòng họp 1 "). Dùng danh sách thả xuống cho phòng trong biểu mẫu đăng ký để tránh.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: một buổi họp đột xuất của cấp trên rơi vào thứ Tư. Thêm dòng mới, đặt ưu tiên 2, chạy lại; các lịch ưu tiên thấp hơn tự hiện trong danh sách cần dời. Điều kiện khó khăn: mất mạng hoặc thiếu máy, dùng bảng giấy khổ A1 kẻ cột giờ, mỗi phòng một hàng và mỗi người tổ chức một màu thẻ; PHT kiểm trùng người bằng danh sách người tham gia in kèm. Sau đó nhập một lần vào bảng tính khi có mạng.

### Mầm non
Khung cố định là giờ đón trẻ, giờ ăn, giờ ngủ; không đặt họp giáo viên trong các khung này. Xung đột hay gặp: phòng đa năng, sân chơi chung, nhân viên y tế vừa khám định kỳ vừa họp. Khi giáo viên đi họp, lớp vẫn phải đủ người trông trẻ theo quy định hiện hành (cần kiểm tra văn bản); thêm cột "người trông thay" vào bảng sự kiện. Dùng Kanban cho ngày hội, lễ hội. Lịch chung không có ảnh hay tên trẻ.

### Tiểu học
Giáo viên bộ môn (Tiếng Anh, Tin học, Âm nhạc, Mĩ thuật) dạy nhiều khối nên dễ trùng người nhất; ưu tiên kiểm trang `ThamGia`. Thêm lịch nhập nhận xét học bạ vào bảng để tránh đặt tập huấn đúng tuần cao điểm. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; số bài kiểm tra định kỳ và thời điểm làm theo văn bản hiện hành, không dùng quy ước "2 bài/ngày" của bài này thay cho quy định.

### THCS
Lịch kiểm tra giữa kỳ, cuối kỳ dày nhất. Với lớp 9, TT 89/2026 (Điều 20 khoản 5) có nội dung Sở ra đề chung cuối kỳ một số môn; khóa các khung đó theo lịch của Sở trước, rồi mới xếp môn khác. Nếu tổ chức kiểm tra trên máy tính, TT 89/2026 (Điều 15) có nội dung về phương án dự phòng và kiểm tra lại trong 07 ngày làm việc; đặt sẵn phòng máy dự phòng và một khung trống trong thời hạn đó, đọc nguyên văn để áp đúng. Kanban học kỳ II: ôn tập lớp 9, giữa kỳ, hoạt động trải nghiệm.

### THPT
Học sinh học theo cụm môn lựa chọn nên "lớp" trong lịch có thể là **nhóm học** chứ không phải lớp hành chính. Thêm cột "nhóm học" và kiểm trùng theo nhóm, nếu không một học sinh có thể có hai lịch cùng giờ mà bảng không báo. Lớp 12 có môn cuối kỳ theo đề chung của Sở (TT 89/2026, Điều 20 khoản 5); khóa lịch trước. Lịch ôn tập, thi thử đặt vào khung cố định để giáo viên không bị gọi họp chen ngang.

**Cảnh báo pháp lý:** quy ước "tối đa 2 bài kiểm tra/lớp/ngày" và thứ tự ưu tiên trong bài là ví dụ nội bộ, không phải quy định. Thời điểm, hình thức kiểm tra, đánh giá học sinh theo TT 22/2021 và TT 27/2020 đã được TT 89/2026 sửa đổi; các nội dung về kiểm tra trên máy tính (Điều 15) và đề chung của Sở (Điều 20 khoản 5) phải đọc nguyên văn trước khi đặt lịch. Lịch công tác điện tử phù hợp hướng hồ sơ quản lý dạng điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4), áp dụng cho trường tiểu học, THCS, THPT; trường mầm non theo điều lệ riêng. Lịch chung chỉ ghi mã lớp, không ghi thông tin cá nhân học sinh (Luật 91/2025, Điều 3). Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo trường và tổ, không xếp hạng người đăng ký; baseline ghi 2 tuần trước khi áp dụng): số xung đột lọt đến ngày diễn ra; số lịch đổi trong vòng 24 giờ; số tin nhắn "đổi lịch" gửi toàn trường mỗi tuần; thời gian PHT lập lịch tuần (phút); tỷ lệ sự kiện đăng ký đúng hạn trên tổng sự kiện. Mục tiêu ví dụ: sau 4 tuần, xung đột lọt bằng 0 và số lịch đổi sát giờ giảm so với baseline; không hứa trước con số.

## 9. Hướng dẫn lại

Workshop 90 phút cho PHT hướng dẫn tổ trưởng và văn thư (người được hướng dẫn tự thao tác trên máy của mình):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–10 | Vấn đề: kể bốn sự cố tuần 12/01, hỏi người học đã gặp tình huống nào | "Nếu kiểm trước, sự cố nào tránh được?" |
| 10–25 | Bản chất: vẽ hai đoạn thời gian lên bảng, cả lớp quyết định trùng hay chạm | "10:00–10:00 có trùng không? Vì sao?" |
| 25–45 | Demo: PHT làm Bước 1–3 trên màn chiếu, dừng lại để người học đoán kết quả cột J | "Vì sao công thức phải trừ 1?" |
| 45–80 | Thực hành theo cặp: Bước 4–7, mỗi cặp tự giải ca nguy cơ E02 09:00–10:30 rồi áp phương án dời | "Sửa xong, bạn kiểm lại bằng gì? Ai duyệt?" |
| 80–90 | Phản hồi: hai cặp đổi bảng, kiểm theo checklist mục 7; chốt khung cố định của trường mình | "Khi nào không cần dùng AI cho việc này?" |

Hoạt động đồng đẳng: mỗi tổ trưởng mang lịch kiểm tra của tổ, cùng ghép vào một bảng chung và tự tìm xung đột giữa các tổ. Hỗ trợ 1:1: với người chưa quen bảng tính, in sẵn Hình 1 và để họ tô vùng trùng bằng bút trước, rồi mới gõ công thức cho một dòng; người hỗ trợ chỉ hỏi "ô nào là giờ kết thúc?".

Phiên rút gọn 15 phút: 3 phút vấn đề, 4 phút demo cột J, 5 phút người học tự làm cột F trang `ThamGia`, 3 phút kiểm ca GV B.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Rubric dùng để tự cải tiến, không xếp loại người.

Minh chứng nộp vào **P3**: ảnh trang `CanhBao` trước (1 – 2 – 0 – 1) và sau (0 – 0 – 0 – 0) với dữ liệu giả; tệp JSON/CSV Kanban xuất từ Lab L03; khung lịch cố định của trường mình (bản dự thảo); số đo baseline 2 tuần.

Hành động tiếp theo: trong 2 tuần, chuyển mọi đăng ký lịch kiểm tra của các tổ về biểu mẫu chung; trong 30 ngày, áp dụng thêm cho đặt phòng máy hoặc phòng đa năng và đo số xung đột lọt.
