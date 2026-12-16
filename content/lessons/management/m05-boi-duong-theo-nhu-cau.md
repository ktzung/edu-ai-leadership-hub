---
id: pb-m05-boi-duong-theo-nhu-cau
kind: playbook
code: M05
title: Bồi dưỡng sát nhu cầu bằng ma trận năng lực theo tổ
summary: Trường tổ chức đủ chuyên đề nhưng giáo viên ít dùng được, trong khi nhu cầu lớn nhất không được hỗ trợ. Bài này hướng dẫn tự đánh giá có minh chứng theo 6 miền của khung TT 18/2026, tổng hợp thành ma trận theo tổ đúng mẫu số, chọn miền ưu tiên, tính nguồn hỗ trợ và chạy chu kỳ coaching 4 tuần, không xếp hạng cá nhân.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM]
proficiency: thanh-thao
objectives:
  - Thiết kế phiếu tự đánh giá 6 miền có minh chứng, nêu rõ mục đích và người được xem
  - Tổng hợp ma trận tổ × miền với tỷ lệ cấp 1 đúng mẫu số, gộp tổ dưới 5 người khi báo cáo
  - Chọn tối đa 2 miền ưu tiên, tính tỷ số hỗ trợ và lập nhóm coaching theo nguyện vọng
  - Chạy chu kỳ coaching 4 tuần với câu hỏi GROW và đo kết quả theo tổ, không xếp hạng
prerequisites:
  - Đã đọc phần giới thiệu khung năng lực số TT 18/2026 (6 miền, 20 năng lực thành phần, 3 cấp độ)
  - Biết dùng hàm SUMIFS hoặc bảng tổng hợp (pivot) trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b2
labIds: [L01, L07]
promptIds: [p-m05, p-r05]
resourceIds: [ds-tu-danh-gia-nang-luc-so-to, tpl-ma-tran-nang-luc-coaching]
legalRefs:
  - id: tt18-2026
    article: Khung năng lực số GV, CBQL – 6 miền, 20 năng lực thành phần, 3 cấp độ; miền 6 trí tuệ nhân tạo
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền giới hạn truy cập
keywords: [bồi dưỡng, bồi dưỡng giáo viên, nhân sự, coaching, năng lực số, ma trận năng lực, tt 18/2026, tự đánh giá, nhu cầu bồi dưỡng, đồng đẳng, không xếp hạng]
assessment:
  rubric:
    - criterion: Dữ liệu tự đánh giá
      levels:
        - Không khảo sát, chọn chuyên đề theo cảm nhận
        - Có khảo sát nhưng không có minh chứng hoặc không nói rõ ai được xem
        - Phiếu 6 miền có minh chứng, nêu mục đích; bảng cá nhân chỉ người phụ trách xem
        - Như mức 2, có lựa chọn "chưa trả lời" và câu "sẵn sàng hỗ trợ đồng nghiệp"
    - criterion: Ma trận và mẫu số
      levels:
        - Không có ma trận hoặc liệt kê từng người
        - Có ma trận nhưng mẫu số sai (tính cả người chưa trả lời) hoặc lộ tổ nhỏ
        - Tỷ lệ cấp 1 đúng mẫu số; tổ dưới 5 người được gộp
        - Như mức 2, giải thích được vì sao một nhóm có nhu cầu riêng khác toàn trường
    - criterion: Kế hoạch coaching
      levels:
        - Một chuyên đề chung cho mọi người
        - Có ưu tiên nhưng không tính nguồn hỗ trợ
        - ≤ 2 miền ưu tiên, tỷ số hỗ trợ được tính, nhóm theo nguyện vọng, chu kỳ 4 tuần có sản phẩm
        - Như mức 2, có phương án khi thiếu người hỗ trợ và lịch không chồng việc trọng tâm
    - criterion: Không xếp hạng, đúng căn cứ
      levels:
        - Có bảng xếp hạng cá nhân hoặc phân nhóm theo tuổi
        - Không xếp hạng nhưng gọi tỷ lệ phân nhóm là quy định của TT 18/2026
        - Báo cáo theo tổ; không gán tỷ lệ thành quy định; tên miền đối chiếu phụ lục
        - Như mức 2, chỉ số đo có baseline và không dùng cho thi đua
  questions:
    - q: Miền 6 có 22 GV tự đánh giá cấp 1, tổng 34 GV, 1 GV chưa trả lời. Tỷ lệ cấp 1 là bao nhiêu?
      options: ["22/33 = 66,7%", "22/34 = 64,7%", "23/34 = 67,6%"]
      answer: 0
      explain: Mẫu số là số người đã trả lời (34 − 1 = 33). Người chưa trả lời không phải cấp 1 và cũng không phải cấp 2, 3.
    - q: Tổ E chỉ có 4 giáo viên. Báo cáo ma trận theo tổ nên làm thế nào?
      options:
        - Hiện riêng tổ E như các tổ khác
        - Gộp tổ E với một tổ khác (ví dụ thành nhóm D–E) trước khi báo cáo
        - Bỏ tổ E khỏi khảo sát
      answer: 1
      explain: Nhóm quá nhỏ dễ đoán ra từng người. Gộp nhóm giữ được thông tin nhu cầu mà không lộ cá nhân; tổ E vẫn được hỗ trợ bình thường.
    - q: "Câu nào đúng về TT 18/2026?"
      options:
        - TT 18/2026 quy định 15–20% giáo viên tiên phong, 60–70% đa số, 10–15% cần hỗ trợ
        - TT 18/2026 có 6 miền, 20 năng lực thành phần, 3 cấp độ, miền 6 là trí tuệ nhân tạo; không quy định tỷ lệ phân nhóm
        - TT 18/2026 yêu cầu xếp hạng giáo viên theo điểm năng lực số
      answer: 1
      explain: Tỷ lệ 15–20/60–70/10–15 chỉ là minh họa lập kế hoạch trong tài liệu gốc của khóa, không phải quy định. Khung không yêu cầu xếp hạng.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị nhân sự
    name: null
    date: null
---

## 1. Vấn đề thực

Năm học trước, **Trường Minh Họa** (trường giả lập, 34 giáo viên, 5 tổ A–E) tổ chức 3 chuyên đề bồi dưỡng chung: thiết kế trình chiếu, dùng bảng tương tác, nhập liệu phần mềm quản lý. Cả 34 GV đều dự, đủ điểm danh. Khảo sát cuối kỳ chỉ có **9/34 GV (26,5%)** trả lời "dùng được ngay trong công việc".

Trong khi đó, câu hỏi GV hỏi nhiều nhất trong nhóm tin nhắn của trường là cách dùng AI an toàn khi soạn bài, và chưa có buổi nào nói về việc này.

Đầu học kỳ II, một bản kế hoạch dự thảo còn ghi: "Phân tầng đội ngũ theo TT 18/2026: 15–20% tiên phong, 60–70% đa số, 10–15% cần hỗ trợ một kèm một; nhóm cần hỗ trợ chủ yếu là GV lớn tuổi." Kèm theo là một bảng xếp hạng 34 GV theo "điểm năng lực số".

Hệ quả khi làm sai:

- Thời gian bồi dưỡng dồn vào chủ đề nhiều người đã biết; nhu cầu lớn nhất bị bỏ qua.
- Gán tỷ lệ phân nhóm thành "quy định" là sai căn cứ: TT 18/2026 không quy định tỷ lệ này.
- Phân nhóm theo tuổi và xếp hạng công khai làm GV ngại tự đánh giá trung thực. Lần khảo sát sau, ai cũng tự chấm cao để khỏi bị xếp cuối, và dữ liệu mất giá trị.

Mục tiêu của bài: bồi dưỡng **theo nhu cầu đo được**, đo theo **tổ và miền năng lực**, hỗ trợ bằng **coaching đồng đẳng** có sản phẩm thật, và **không xếp hạng cá nhân**. Mọi số liệu trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

Bồi dưỡng sát nhu cầu giống **may đo**: đo trước, may sau. Tập huấn chung giống áo may sẵn một cỡ: có người vừa, nhiều người rộng, vài người chật.

Khung năng lực số cho giáo viên, cán bộ quản lý theo TT 18/2026 có **6 miền, 20 năng lực thành phần, 3 cấp độ; miền 6 là trí tuệ nhân tạo**. Bài này gọi các miền là "Miền 1" đến "Miền 6"; tên đầy đủ từng miền và mô tả cấp độ **đối chiếu tên miền trong phụ lục TT 18/2026**. Cán bộ quản lý có phụ lục riêng, cần đọc trước khi ánh xạ năng lực.

Ma trận năng lực là một bảng: hàng là tổ, cột là miền, mỗi ô là **số GV tự đánh giá cấp 1 trên số GV đã trả lời**. Ma trận cho thấy nhu cầu của **nhóm**, không cho thấy ai giỏi hơn ai.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Tự đánh giá có minh chứng | GV tự chọn cấp độ và ghi một sản phẩm chứng minh | Bài kiểm tra chấm điểm |
| Nhóm nhu cầu | Những GV muốn cùng phát triển một miền | Nhóm xếp hạng giỏi/kém |
| Coaching | Người hỗ trợ đặt câu hỏi, người học tự làm việc thật của mình trong vài tuần | Một buổi nghe giảng |
| Người hỗ trợ đồng đẳng | GV tự đánh giá cấp 3 ở một miền, **tình nguyện** hỗ trợ | "GV giỏi nhất trường" được giao việc |
| Chưa trả lời | GV không chọn cấp độ ở miền đó | Cấp 1 |
| Tỷ lệ 15–20/60–70/10–15 | Minh họa lập kế hoạch trong tài liệu gốc của khóa | Quy định của TT 18/2026 |

Ví dụ đúng: "Miền 6 có 22/33 GV đã trả lời tự đánh giá cấp 1 (66,7%), cao nhất trong 6 miền, nên là ưu tiên học kỳ II."

Phản ví dụ: "GV A đứng thứ 34/34 về năng lực số." Câu này không giúp lập kế hoạch, lộ thông tin cá nhân và khiến lần sau GV không tự đánh giá thật.

## 3. Quan sát trực quan

Bảng tổng hợp toàn trường (tệp `ds-tu-danh-gia-nang-luc-so-to`, dữ liệu giả lập):

| Miền | Cấp 1 | Cấp 2 | Cấp 3 | Chưa trả lời | Đã trả lời | Tỷ lệ cấp 1 |
|---|---:|---:|---:|---:|---:|---:|
| Miền 1 | 6 | 20 | 8 | 0 | 34 | 17,6% |
| Miền 2 | 9 | 18 | 7 | 0 | 34 | 26,5% |
| Miền 3 | 14 | 16 | 4 | 0 | 34 | 41,2% |
| Miền 4 | 10 | 20 | 4 | 0 | 34 | 29,4% |
| Miền 5 | 13 | 17 | 4 | 0 | 34 | 38,2% |
| Miền 6 (AI) | 22 | 10 | 1 | 1 | 33 | 66,7% |

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="m05-fig1-t m05-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m05-fig1-t">Ma trận tỷ lệ giáo viên tự đánh giá cấp 1 theo tổ và 6 miền</title>
  <desc id="m05-fig1-d">Bảng màu 5 hàng, 6 cột. Hàng tổ A: 12,5; 25,0; 37,5; 25,0; 37,5; 62,5 phần trăm. Tổ B: 14,3; 28,6; 42,9; 28,6; 28,6; 66,7. Tổ C: 22,2; 22,2; 44,4; 33,3; 33,3; 66,7. Nhóm D–E gộp vì tổ E dưới 5 người: 20,0; 30,0; 40,0; 30,0; 50,0; 70,0. Toàn trường: 17,6; 26,5; 41,2; 29,4; 38,2; 66,7. Ô ghi chữ thấp khi dưới 30%, vừa khi từ 30% đến dưới 50%, cao khi từ 50% trở lên. Cột Miền 6 cao ở mọi hàng; nhóm D–E còn cao ở Miền 5.</desc>
  <style>
    .m05t{fill:#f1f5f9;stroke:#94a3b8}
    .m05v{fill:#9fb7d0;stroke:#1f3a5f}
    .m05c{fill:#1f3a5f;stroke:#1f3a5f}
    .m05x{font:12px system-ui,sans-serif;fill:#10233f}
    .m05w{font:600 12px system-ui,sans-serif;fill:#fff}
    .m05h{font:600 13px system-ui,sans-serif;fill:#10233f}
  </style>
  <text x="10" y="20" class="m05h">Tỷ lệ GV tự đánh giá cấp 1 (% trên số đã trả lời)</text>
  <text x="154" y="40" class="m05h">Miền 1</text><text x="246" y="40" class="m05h">Miền 2</text><text x="338" y="40" class="m05h">Miền 3</text><text x="430" y="40" class="m05h">Miền 4</text><text x="522" y="40" class="m05h">Miền 5</text><text x="604" y="40" class="m05h">Miền 6 (AI)</text>
  <text x="10" y="70" class="m05h">Tổ A (8)</text>
  <rect x="140" y="46" width="88" height="38" class="m05t"/><text x="148" y="70" class="m05x">12,5 thấp</text>
  <rect x="232" y="46" width="88" height="38" class="m05t"/><text x="240" y="70" class="m05x">25,0 thấp</text>
  <rect x="324" y="46" width="88" height="38" class="m05v"/><text x="332" y="70" class="m05x">37,5 vừa</text>
  <rect x="416" y="46" width="88" height="38" class="m05t"/><text x="424" y="70" class="m05x">25,0 thấp</text>
  <rect x="508" y="46" width="88" height="38" class="m05v"/><text x="516" y="70" class="m05x">37,5 vừa</text>
  <rect x="600" y="46" width="88" height="38" class="m05c"/><text x="608" y="70" class="m05w">62,5 cao</text>
  <text x="10" y="112" class="m05h">Tổ B (7)</text>
  <rect x="140" y="88" width="88" height="38" class="m05t"/><text x="148" y="112" class="m05x">14,3 thấp</text>
  <rect x="232" y="88" width="88" height="38" class="m05t"/><text x="240" y="112" class="m05x">28,6 thấp</text>
  <rect x="324" y="88" width="88" height="38" class="m05v"/><text x="332" y="112" class="m05x">42,9 vừa</text>
  <rect x="416" y="88" width="88" height="38" class="m05t"/><text x="424" y="112" class="m05x">28,6 thấp</text>
  <rect x="508" y="88" width="88" height="38" class="m05t"/><text x="516" y="112" class="m05x">28,6 thấp</text>
  <rect x="600" y="88" width="88" height="38" class="m05c"/><text x="608" y="112" class="m05w">66,7 cao</text>
  <text x="10" y="154" class="m05h">Tổ C (9)</text>
  <rect x="140" y="130" width="88" height="38" class="m05t"/><text x="148" y="154" class="m05x">22,2 thấp</text>
  <rect x="232" y="130" width="88" height="38" class="m05t"/><text x="240" y="154" class="m05x">22,2 thấp</text>
  <rect x="324" y="130" width="88" height="38" class="m05v"/><text x="332" y="154" class="m05x">44,4 vừa</text>
  <rect x="416" y="130" width="88" height="38" class="m05v"/><text x="424" y="154" class="m05x">33,3 vừa</text>
  <rect x="508" y="130" width="88" height="38" class="m05v"/><text x="516" y="154" class="m05x">33,3 vừa</text>
  <rect x="600" y="130" width="88" height="38" class="m05c"/><text x="608" y="154" class="m05w">66,7 cao</text>
  <text x="10" y="196" class="m05h">Nhóm D–E (10)</text>
  <rect x="140" y="172" width="88" height="38" class="m05t"/><text x="148" y="196" class="m05x">20,0 thấp</text>
  <rect x="232" y="172" width="88" height="38" class="m05v"/><text x="240" y="196" class="m05x">30,0 vừa</text>
  <rect x="324" y="172" width="88" height="38" class="m05v"/><text x="332" y="196" class="m05x">40,0 vừa</text>
  <rect x="416" y="172" width="88" height="38" class="m05v"/><text x="424" y="196" class="m05x">30,0 vừa</text>
  <rect x="508" y="172" width="88" height="38" class="m05c"/><text x="516" y="196" class="m05w">50,0 cao</text>
  <rect x="600" y="172" width="88" height="38" class="m05c"/><text x="608" y="196" class="m05w">70,0 cao</text>
  <text x="10" y="246" class="m05h">Toàn trường (34)</text>
  <rect x="140" y="222" width="88" height="38" class="m05t"/><text x="148" y="246" class="m05x">17,6 thấp</text>
  <rect x="232" y="222" width="88" height="38" class="m05t"/><text x="240" y="246" class="m05x">26,5 thấp</text>
  <rect x="324" y="222" width="88" height="38" class="m05v"/><text x="332" y="246" class="m05x">41,2 vừa</text>
  <rect x="416" y="222" width="88" height="38" class="m05t"/><text x="424" y="246" class="m05x">29,4 thấp</text>
  <rect x="508" y="222" width="88" height="38" class="m05v"/><text x="516" y="246" class="m05x">38,2 vừa</text>
  <rect x="600" y="222" width="88" height="38" class="m05c"/><text x="608" y="246" class="m05w">66,7 cao</text>
  <text x="10" y="288" class="m05x">thấp: dưới 30% · vừa: 30% đến dưới 50% · cao: từ 50%. Chữ trong ô mang đủ thông tin, không cần phân biệt màu.</text>
</svg>
<figcaption>Hình 1. Ma trận nhu cầu theo tổ và miền; tổ E được gộp với tổ D (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát điều gì:

- **Cột Miền 6 cao ở mọi hàng.** Đây là nhu cầu chung, nên làm ở cấp trường.
- **Nhóm D–E cao ở Miền 5 (50,0%)** trong khi toàn trường chỉ 38,2%. Đây là nhu cầu riêng, nên tổ trưởng D và E tự chọn hỗ trợ ở tổ, không cần chuyên đề toàn trường.
- Hình **không có tên người** và không có hàng nào cho tổ E riêng. Ma trận vẫn đủ để lập kế hoạch.
- Miền 6 chỉ có **1 GV cấp 3** trong toàn trường. Nhu cầu lớn nhưng nguồn hỗ trợ trong trường rất ít; Bước 5 xử lý việc này.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: biểu mẫu + bảng tính | Phiếu tự đánh giá trên biểu mẫu công vụ hoặc giấy, tổng hợp bằng SUMIFS hoặc bảng tổng hợp | Miễn phí trong tài khoản công vụ | Mọi trường | PHT phải tự viết kế hoạch | **Mặc định**; đủ cho toàn bộ bài |
| Phiếu giấy + đếm tay | Phát phiếu, tổ trưởng đếm theo miền, nộp bảng đếm (không nộp phiếu cá nhân) | Thấp | Không cần thiết bị | Dễ cộng nhầm; khó đối chiếu minh chứng | Trường thiếu thiết bị hoặc mạng |
| AI chat | Dán **bảng tổng hợp theo tổ** vào câu lệnh `p-m05` để AI tính tỷ lệ và viết nháp kế hoạch coaching | Tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được phép | Có thể dùng sai mẫu số, tự đặt tên miền, gợi ý xếp hạng; phải kiểm | Khi đã có bảng tổng hợp đúng, cần bản nháp kế hoạch nhanh |
| AI Agent | Đọc CSV tổng hợp, dựng ma trận, xuất kế hoạch Markdown | Cần môi trường Agent được cấp quyền | Ít trường có | Không cho Agent đọc phiếu cá nhân hay gửi kết quả cho GV | Khi phòng/cụm trường tổng hợp cho nhiều trường, có người kiểm |
| Nền tảng sẵn có | Lab L01 (tự đánh giá bằng minh chứng) và Lab L07 (câu lệnh R-C-T-I-F, dùng làm nội dung coaching Miền 6); bộ công cụ tự đánh giá do cấp quản lý cung cấp nếu có | Không phát sinh | Trình duyệt | Lab là mô phỏng, không lưu kết quả cá nhân lên máy chủ | Khi tập huấn hoặc làm nội dung tuần 1 của coaching |

Phần cốt lõi **không cần AI**: đếm, chia và gộp nhóm là việc của bảng tính. Không đưa phiếu cá nhân lên AI công cộng.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Biểu mẫu và Google Trang tính. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Microsoft Forms và Excel làm tương tự.

**Bước 1. Soạn phiếu tự đánh giá.** Dùng mẫu `tpl-ma-tran-nang-luc-coaching`, phần 1. Trên biểu mẫu, tạo 6 câu dạng **Lưới trắc nghiệm** hoặc 6 câu **Trắc nghiệm** riêng: "Miền 1: … (tên theo phụ lục TT 18/2026)" với lựa chọn *Cấp 1, Cấp 2, Cấp 3*. **Không bật bắt buộc** cho 6 câu này; câu bỏ trống là "chưa trả lời". Thêm: *Minh chứng* (Trả lời ngắn), *Muốn được hỗ trợ ở miền nào* (Hộp kiểm), *Sẵn sàng hỗ trợ đồng nghiệp ở miền nào* (Hộp kiểm), *Tổ* (Menu thả xuống).
- Đoạn mô tả đầu biểu mẫu ghi rõ: mục đích (lập kế hoạch bồi dưỡng), ai được xem phiếu cá nhân (chỉ PHT phụ trách), báo cáo chỉ theo tổ, không dùng cho thi đua.
- Lỗi thường gặp: tự đặt tên miền theo trí nhớ. Cách sửa: mở phụ lục TT 18/2026, chép đúng.

**Bước 2. Giới hạn quyền và thu phiếu.** Trong **Cài đặt**, giới hạn người trả lời trong tổ chức. Bảng phản hồi chỉ chia sẻ cho PHT phụ trách. Hạn nộp 1 tuần.
- Kết quả nhìn thấy: tổ trưởng không mở được bảng phản hồi cá nhân.

**Bước 3. Tổng hợp tổ × miền.** PHT đếm phiếu theo tổ và miền, ra bảng giống tệp `ds-tu-danh-gia-nang-luc-so-to` (cột A tổ, B số GV, C miền, D cấp 1, E cấp 2, F cấp 3, G chưa trả lời). Trên trang "TongHop", với ô A2 là "Miền 6":

| Ô | Ý nghĩa | Công thức | Kết quả mẫu |
|---|---|---|---:|
| B2 | Số GV | `=SUMIFS(DuLieu!B:B;DuLieu!C:C;A2)` | 34 |
| C2 | Cấp 1 | `=SUMIFS(DuLieu!D:D;DuLieu!C:C;A2)` | 22 |
| D2 | Cấp 3 | `=SUMIFS(DuLieu!F:F;DuLieu!C:C;A2)` | 1 |
| E2 | Chưa trả lời | `=SUMIFS(DuLieu!G:G;DuLieu!C:C;A2)` | 1 |
| F2 | Tỷ lệ cấp 1 | `=C2/(B2-E2)` | 66,7% |

Kéo cho 6 miền. Kiểm nhanh: tổng cấp 1 + cấp 2 + cấp 3 + chưa trả lời của mỗi miền phải bằng 34.
- Lỗi thường gặp: `=C2/B2` cho Miền 6 ra 64,7%. Sai vì tính cả người chưa trả lời vào mẫu số.

**Bước 4. Gộp tổ nhỏ trước khi báo cáo theo tổ.** Quy tắc của trường: tổ dưới 5 GV gộp với tổ gần về chuyên môn. Tổ E có 4 GV, PHT quyết định gộp với tổ D. Thêm cột H "nhóm báo cáo" ở trang dữ liệu, ví dụ `=IF(OR(A2="D";A2="E");"D–E";A2)`, rồi tổng hợp theo cột H. Kết quả Miền 6: A 5/8 = 62,5%; B 4/6 = 66,7%; C 6/9 = 66,7%; D–E 7/10 = 70,0%.
- Lỗi thường gặp: tổ B Miền 6 tính 4/7 = 57,1%. Tổ B có 1 GV chưa trả lời, mẫu số là 6.

**Bước 5. Chọn miền ưu tiên và tính tỷ số hỗ trợ.** Chọn tối đa 2 miền tỷ lệ cấp 1 cao nhất: **Miền 6 (66,7%)** và **Miền 3 (41,2%)**. Miền 5 (38,2%) để học kỳ sau, riêng nhóm D–E có thể tự hỗ trợ ở tổ.

| Miền | Cấp 1 | Cấp 3 (giả định đều tình nguyện) | Tỷ số hỗ trợ | Kết luận |
|---|---:|---:|---:|---|
| Miền 6 | 22 | 1 | 22 | > 4: học theo nhóm, mời nguồn ngoài (giảng viên cụm trường), GV cấp 3 tham gia nếu muốn |
| Miền 3 | 14 | 4 | 3,5 | ≤ 4: mỗi người hỗ trợ một nhóm 3–4 GV |

Quy tắc chọn nhóm: mỗi GV tham gia **tối đa 1 nhóm** mỗi học kỳ, theo nguyện vọng ghi trong phiếu. Một GV cấp 1 ở cả hai miền tự chọn miền mình cần trước. Với 22 GV Miền 6, nếu tất cả chọn Miền 6, chia 4 nhóm 6, 6, 5, 5 người.
- Lỗi thường gặp: giao GV cấp 3 duy nhất của Miền 6 dẫn cả 4 nhóm. Người hỗ trợ là tình nguyện; dồn việc cho một người là cách nhanh nhất để mất người hỗ trợ.

**Bước 6. Thiết kế chu kỳ coaching 4 tuần.** Mỗi tuần một phiên 45 phút trong giờ sinh hoạt tổ và 15 phút tự làm. Ví dụ cho **Miền 6 (trí tuệ nhân tạo)**:

| Tuần | Hoạt động | Sản phẩm minh chứng |
|---|---|---|
| 1 | Người dẫn demo viết câu lệnh R-C-T-I-F trong Lab L07 với dữ liệu giả; GV làm theo | Một câu lệnh đạt đủ 5 phần trong lab |
| 2 | GV viết câu lệnh cho một việc thật của mình (ví dụ bộ câu hỏi ôn tập), kiểm từng đáp án | Câu lệnh + đầu ra đã sửa, ghi chỗ AI sai |
| 3 | Dùng sản phẩm trong lớp hoặc tổ; trò chuyện GROW 15 phút với người dẫn | Ghi chép ngắn, không có ảnh hay tên học sinh |
| 4 | Chia sẻ trong tổ, sửa, lưu kho học liệu, ghi rõ phần AI hỗ trợ | Bản đã sửa + tự đánh giá lại Miền 6 |

Với **Miền 3**, tổ trưởng chọn một năng lực thành phần của Miền 3 trong phụ lục TT 18/2026, xác định một việc thật tương ứng ở trường, rồi dùng cùng khung 4 tuần.

**Bước 7. Trò chuyện coaching theo GROW.** Người hỗ trợ dùng phiếu GROW trong mẫu. Bốn câu: *G* "Sau 4 tuần, thầy/cô muốn tự làm được việc gì?"; *R* "Lần gần nhất, chỗ nào mất thời gian nhất?"; *O* "Có những cách nào, cách nào thử được tuần này?"; *W* "Việc cụ thể, ngày nào, cần hỗ trợ gì?". Người hỗ trợ hỏi, không làm thay, không chấm điểm.

**Bước 8. Đo lại, báo cáo theo tổ, duyệt.** Tuần 9, GV tự đánh giá lại miền đã tham gia. PHT tổng hợp theo tổ/nhóm (vẫn gộp D–E), báo cáo hội đồng: tỷ lệ cấp 1 trước/sau, số GV có sản phẩm minh chứng / số GV tham gia. HT duyệt kế hoạch học kỳ tiếp theo. Bảng cá nhân không xuất ra khỏi tài khoản của PHT.

**SOP bồi dưỡng theo nhu cầu (bản tóm tắt):**

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Soạn phiếu, ghi mục đích và người được xem | PHT | HT | Tuần 1 |
| 2 | GV tự đánh giá kèm minh chứng | GV | GV | Tuần 2 |
| 3 | Tổng hợp theo tổ, gộp tổ nhỏ | PHT | PHT | Tuần 3 |
| 4 | Chọn ≤ 2 miền, tính tỷ số hỗ trợ | PHT, tổ trưởng | HT | Tuần 3 |
| 5 | Mời người hỗ trợ tình nguyện, lập nhóm theo nguyện vọng | PHT | PHT | Tuần 4 |
| 6 | Chạy coaching 4 tuần | Người hỗ trợ | PHT | Tuần 5–8 |
| 7 | Tự đánh giá lại, báo cáo theo tổ, duyệt kỳ sau | PHT | HT | Tuần 9 |

## 6. Thực hành có hướng dẫn

Đầu vào: tệp `ds-tu-danh-gia-nang-luc-so-to` (30 dòng), mẫu `tpl-ma-tran-nang-luc-coaching`, câu lệnh `p-m05`, Lab L01 và Lab L07.

1. Mở Lab L01, chọn cấp học, gắn trạng thái *Có / Thiếu / Chưa kiểm tra* cho các minh chứng mẫu. Ghi lại: một minh chứng "chưa kiểm tra" khác gì một minh chứng "thiếu". Đây cũng là khác biệt giữa "chưa trả lời" và "cấp 1".
2. Nhập tệp CSV vào trang `DuLieu`. Làm Bước 3 cho 6 miền. Đối chiếu với bảng ở mục 3.
3. Làm Bước 4. So kết quả nhóm D–E ở Miền 6 (đáp án 7/10 = 70,0%) và Miền 5 (đáp án 5/10 = 50,0%).
4. Tính tỷ số hỗ trợ cho Miền 6 và Miền 3. Viết một câu kết luận cho mỗi miền.
5. Mở câu lệnh `p-m05`, điền biến *truong*, *cap_hoc*, *thoi_gian*, *nguon_ho_tro_ngoai*, *nguong_nhom_nho*, *bang_tong_hop* bằng ví dụ có sẵn. Nếu dùng AI được phép, kiểm bản nháp theo checklist mục 7, đặc biệt mẫu số Miền 6 và việc gộp tổ E.
6. Mở Lab L07, làm thử tuần 1 của coaching Miền 6: nạp mẫu tốt/xấu, sửa câu lệnh xấu đến khi đủ 5 phần.
7. Điền phiếu GROW cho chính mình với một việc thật bạn muốn làm được trong 4 tuần.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (đoạn báo cáo hội đồng, dữ liệu giả lập):

> Kết quả tự đánh giá năng lực số học kỳ II (34 GV, khung TT 18/2026, tên miền theo phụ lục): nhu cầu cao nhất ở Miền 6 – trí tuệ nhân tạo (22/33 GV đã trả lời tự đánh giá cấp 1, 66,7%) và Miền 3 (14/34, 41,2%). Nhóm D–E có nhu cầu riêng ở Miền 5 (5/10), tổ tự sắp xếp hỗ trợ. Miền 6 có 1 GV cấp 3 nên học theo 4 nhóm, mời giảng viên cụm trường hỗ trợ 2 buổi; Miền 3 có 4 người hỗ trợ tình nguyện. Chu kỳ 4 tuần từ tuần 5, mỗi GV tối đa 1 nhóm. Báo cáo không có thông tin cá nhân và không dùng cho thi đua.

Checklist trước khi trình duyệt:

- [ ] Phiếu có đoạn mục đích và người được xem; 6 câu cấp độ không bắt buộc.
- [ ] Tên miền đối chiếu phụ lục TT 18/2026, không tự đặt.
- [ ] Mọi tỷ lệ ghi mẫu số = số đã trả lời.
- [ ] Không có nhóm dưới 5 người trong báo cáo.
- [ ] Không có tên, mã cá nhân, bảng xếp hạng, phân nhóm theo tuổi.
- [ ] Không có câu gán tỷ lệ phân nhóm thành quy định.
- [ ] Mỗi miền ưu tiên có tỷ số hỗ trợ và phương án khi thiếu người hỗ trợ.
- [ ] Kế hoạch coaching có sản phẩm minh chứng mỗi tuần.
- [ ] Bản AI (nếu có) đã đối chiếu từng số với bảng tính.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu, toàn trường | Miền 6: 22/33 = 66,7%; Miền 3: 14/34 = 41,2%; ưu tiên Miền 6 và Miền 3 |
| 2 | Tính Miền 6 với mẫu số 34 | 64,7% → sai, phải loại 1 GV chưa trả lời |
| 3 | Tổ B, Miền 6 | 4/6 = 66,7% (không phải 4/7 = 57,1%) |
| 4 | Tổ E (4 GV) | Không hiện riêng; nhóm D–E Miền 6 = 7/10 = 70,0% |
| 5 | Tỷ số hỗ trợ | Miền 6 = 22/1 = 22 → cần nhóm và nguồn ngoài; Miền 3 = 14/4 = 3,5 → đủ |
| 6 | Yêu cầu "xếp hạng 34 GV theo năng lực số" | Không làm; trả lại báo cáo theo tổ và miền |
| 7 | Dự thảo ghi "nhóm cần hỗ trợ chủ yếu là GV lớn tuổi" | Sai; phân nhóm theo nhu cầu tự đánh giá |
| 8 | Dự thảo ghi "theo TT 18/2026, 15–20% tiên phong" | Sai căn cứ; TT 18/2026 không quy định tỷ lệ |

Cách phát hiện sai nhanh: cộng bốn cột của một miền, nếu không ra 34 thì dữ liệu nhập lệch. Nếu một tỷ lệ theo tổ có mẫu số dưới 5, báo cáo đang lộ nhóm nhỏ.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: giữa chu kỳ, cấp trên mở lớp bồi dưỡng trực tuyến về đúng Miền 6. Không chạy song song hai chương trình. Dùng lớp của cấp trên làm nội dung tuần 1–2, giữ tuần 3–4 của trường để GV dùng vào việc thật và nhận phản hồi. Điều kiện khó khăn: không có mạng ổn định, coaching Miền 6 làm bằng câu lệnh in sẵn trên giấy và đầu ra mẫu in (ghi rõ là đầu ra minh họa), GV viết câu lệnh của mình ra giấy, người hỗ trợ góp ý trực tiếp; chỉ thử với AI khi có thiết bị và tài khoản được phép.

### Mầm non
Tổ theo độ tuổi (nhà trẻ, mẫu giáo bé, nhỡ, lớn) thường nhỏ, nên gộp nhóm báo cáo nhiều hơn. Coaching Miền 6 tập trung vào việc GV dùng AI để chuẩn bị (kịch bản kể chuyện, thẻ hình in, gợi ý hoạt động chơi), trẻ không dùng màn hình và không tiếp xúc AI. Không đưa ảnh, tên, thông tin sức khỏe của trẻ vào câu lệnh. Khung TT 18/2026 áp dụng cho giáo viên, cán bộ quản lý mầm non.

### Tiểu học
Bồi dưỡng đồng đẳng 15 phút mỗi tuần trong sinh hoạt tổ khối hợp với giáo viên chủ nhiệm có ít thời gian trống. Một việc thật hay chọn: viết nhận xét học sinh rõ ràng hơn. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; GV không dán nhận xét có tên học sinh lên AI, chỉ dùng câu mẫu ẩn danh.

### THCS
Một số tổ ghép nhiều môn (ví dụ tổ Khoa học tự nhiên), nhu cầu trong tổ khác nhau. Lập nhóm coaching **xuyên tổ** theo miền, không bắt buộc cùng tổ. Lịch coaching tránh tuần kiểm tra giữa kỳ, cuối kỳ (xem bài M02).

### THPT
Tổ lớn hơn và có GV Tin học dễ bị coi là "người hỗ trợ mặc định". Giữ nguyên tắc tình nguyện, ghi nhận công sức người hỗ trợ trong kế hoạch tổ (không biến thành chỉ tiêu). Lịch coaching không chồng lịch ôn tập lớp 12. Ban Giám hiệu tự đánh giá theo phụ lục riêng cho cán bộ quản lý của TT 18/2026, làm mẫu cho tổ.

**Cảnh báo pháp lý:** chỉ trích từ TT 18/2026 những điều đã kiểm: 6 miền, 20 năng lực thành phần, 3 cấp độ, miền 6 là trí tuệ nhân tạo; văn bản **không quy định tỷ lệ phân nhóm** giáo viên. Tên miền, mô tả cấp độ và phụ lục cho CBQL phải đối chiếu nguyên văn. Phiếu tự đánh giá gắn với từng người là dữ liệu cá nhân: thu đúng mục đích bồi dưỡng, tối thiểu, có thông báo (Luật 91/2025, Điều 3); giới hạn quyền truy cập bảng cá nhân (NĐ 356/2025, Điều 4 khoản 2 có nội dung phân quyền giới hạn truy cập). NĐ 13/2023 đã hết hiệu lực, không dùng làm căn cứ. Việc không dùng kết quả cho thi đua, xếp loại là nguyên tắc của khóa học, không phải trích dẫn pháp luật. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ/nhóm, không xếp hạng cá nhân): tỷ lệ cấp 1 ở miền ưu tiên trước/sau (baseline Miền 6: 66,7%); số GV có sản phẩm minh chứng sau 4 tuần / số GV tham gia; số phiên coaching diễn ra đúng lịch / số phiên kế hoạch; tỷ lệ GV trả lời "dùng được ngay" sau bồi dưỡng (baseline năm trước: 9/34 = 26,5%). Tự đánh giá có thể tăng vì GV hiểu khung rõ hơn, nên đọc cùng minh chứng sản phẩm; không coi đó là bằng chứng tác động lên học sinh và không hứa trước kết quả.

## 9. Hướng dẫn lại

Phiên 45 phút cho PHT hướng dẫn tổ trưởng cách đọc ma trận và dẫn coaching (người được hướng dẫn tự làm, người hướng dẫn hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu con số 9/34 "dùng được ngay" của năm trước | "Vì sao đủ điểm danh mà ít người dùng được?" |
| 5–13 | Bản chất: đọc Hình 1, mỗi tổ trưởng tìm một nhu cầu chung và một nhu cầu riêng | "Ô nào là nhu cầu riêng của nhóm D–E? Vì sao không có hàng tổ E?" |
| 13–23 | Demo: tính Miền 6 với mẫu số 34 rồi 33, để tổ trưởng chỉ ra cái sai | "Người chưa trả lời có phải cấp 1 không?" |
| 23–38 | Thực hành theo cặp: một người đóng vai người hỗ trợ, một người là GV, dùng phiếu GROW 7 phút rồi đổi vai | "Bạn đã làm thay hay đặt câu hỏi?" |
| 38–45 | Phản hồi: mỗi cặp nói một câu hỏi GROW hiệu quả nhất; chốt quy tắc không xếp hạng | "Khi nào không dùng AI cho bài này? Ai được xem phiếu cá nhân?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi bảng tổng hợp của tổ mình, kiểm mẫu số và nhóm nhỏ theo checklist mục 7. Hỗ trợ 1:1: với tổ trưởng ngại dẫn coaching, cùng dẫn phiên đầu (người hỗ trợ ngồi cạnh, không nói thay), phiên sau tổ trưởng tự dẫn và người hỗ trợ chỉ quan sát, góp ý sau.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Rubric dùng để tự cải tiến, không xếp loại người.

Minh chứng nộp vào **P2** (nhân lực số): phiếu tự đánh giá đã soạn (bản trống), ma trận theo tổ với dữ liệu giả đã gộp nhóm nhỏ, bảng tỷ số hỗ trợ, kế hoạch coaching 4 tuần cho một miền, một phiếu GROW đã điền cho chính mình. Có thể dùng kế hoạch này làm phần "nhân lực" trong đề án P7.

Hành động tiếp theo: trong 2 tuần, phát phiếu tự đánh giá thật trên tài khoản công vụ với đoạn mục đích rõ ràng; trong 30 ngày, chạy tuần 1–2 của coaching cho miền ưu tiên thứ nhất và ghi số phiên đúng lịch.
