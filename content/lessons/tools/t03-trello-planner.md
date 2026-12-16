---
id: tool-t03-trello-planner
kind: tool
code: T03
title: Trello và Microsoft Planner – bảng Kanban cho việc của tổ
summary: Việc sau họp tổ trôi trong nhóm tin nhắn, không ai biết việc nào trễ. Bài này dựng bảng Kanban 4 cột trên Trello hoặc Planner với thẻ có người phụ trách, hạn, checklist, lọc việc quá hạn và rà soát 10 phút mỗi tuần.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM, GV]
proficiency: co-ban
objectives:
  - Dựng bảng Kanban 4 cột với 7 thẻ, mỗi thẻ có đúng một người phụ trách, hạn và checklist 2–4 bước
  - Lọc đúng 2 việc quá hạn tại ngày giả lập 15/03/2027 và giải thích vì sao việc đã xong không tính quá hạn
  - Đặt quy tắc giới hạn việc đang làm, quyền xem bảng và lịch rà soát tuần cho tổ
prerequisites:
  - Biết đăng nhập tài khoản công vụ và mở trình duyệt
  - Có danh sách việc đã thống nhất sau họp (hoặc dùng dữ liệu giả của bài)
durationMinutes: 60
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L03]
promptIds: [p-t03]
resourceIds: [ds-t03-nhiem-vu, tpl-t03-kanban-ban-in]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
keywords: [trello, planner, microsoft planner, kanban, bảng việc, giao việc, theo dõi tiến độ, quá hạn, checklist, người phụ trách, hạn, teams, quản lý công việc tổ]
assessment:
  rubric:
    - criterion: Cấu trúc thẻ
      levels:
        - Thẻ chỉ có tiêu đề
        - Có người phụ trách hoặc hạn nhưng không đủ cả hai
        - Mọi thẻ có một người phụ trách, hạn, checklist; tiêu đề bắt đầu bằng động từ
        - Như mức 2, thẻ cần duyệt ghi người duyệt và đi qua cột Chờ duyệt
    - criterion: Theo dõi tiến độ
      levels:
        - Không cập nhật cột
        - Cập nhật nhưng không lọc quá hạn
        - Lọc đúng việc quá hạn và theo người phụ trách
        - Như mức 2, có phiếu rà soát tuần và giới hạn việc đang làm
    - criterion: Quyền và dữ liệu
      levels:
        - Bảng công khai hoặc có thông tin học sinh trên thẻ
        - Bảng giới hạn nhưng mọi người đều là quản trị
        - Bảng riêng của tổ/nhóm, không có dữ liệu cá nhân học sinh
        - Như mức 2, có người giữ bảng và người dự phòng
  questions:
    - q: Ngày hôm nay giả lập 15/03/2027. Thẻ "Báo cáo tuần T10" hạn 07/03/2027 đang ở cột Xong. Thẻ này có quá hạn không?
      options:
        - Không, vì việc đã xong; quá hạn chỉ tính việc chưa xong có hạn trước hôm nay
        - Có, vì hạn đã qua
        - Chỉ quá hạn nếu chưa có checklist
      answer: 0
      explain: Quá hạn là chưa xong và đã qua hạn. Việc xong trễ (nếu có) theo dõi riêng, không lẫn vào danh sách cần gỡ.
    - q: Trong Planner, cột (bộ chứa) và trường Tiến độ khác nhau thế nào?
      options:
        - Giống hệt nhau
        - Bộ chứa do người dùng tự đặt; Tiến độ là trường có sẵn của mỗi nhiệm vụ (chưa bắt đầu, đang tiến hành, đã hoàn thành)
        - Tiến độ chỉ có trong Trello
      answer: 1
      explain: Nếu dùng bộ chứa làm cột trạng thái, nhớ cập nhật cả Tiến độ cho khớp, hoặc xem bảng theo Nhóm theo Tiến độ.
    - q: Thẻ "Hỗ trợ HS_DEMO_05 có hoàn cảnh khó khăn" nên ghi thế nào?
      options:
        - Ghi đầy đủ hoàn cảnh để mọi người hiểu
        - Đính kèm ảnh giấy xác nhận
        - Ghi "Rà hồ sơ hỗ trợ học sinh – xem hồ sơ trong hệ thống được phân quyền", không ghi chi tiết cá nhân
      answer: 2
      explain: Bảng việc nhiều người xem; thông tin cá nhân của học sinh để ở hệ thống có phân quyền, thẻ chỉ nhắc việc.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị
    name: null
    date: null
---

## 1. Vấn đề thực

Sau họp tổ đầu tháng 3, tổ trưởng tổ A của **Trường Minh Họa** (trường giả lập) gõ biên bản và gửi vào nhóm tin nhắn. Đến ngày 15/03/2027:

- Việc "Cập nhật kế hoạch ôn tập lớp 9" hạn 10/03 vẫn chưa ai làm, vì biên bản ghi "tổ D lo".
- PHT hỏi "rà hồ sơ tổ C đến đâu rồi", ba người trả lời ba kiểu.
- GV A đang ôm năm việc cùng lúc, việc nào cũng dở.
- Một tin nhắn nhắc việc có ghi hoàn cảnh gia đình của một học sinh, bị chuyển tiếp sang nhóm khác.

Hệ quả: việc trễ không ai thấy cho đến khi cấp trên hỏi, người làm nhiều bị quá tải, thông tin học sinh lọt ra ngoài phạm vi cần biết.

Bài đi qua ba lớp: **hiểu công nghệ** (Kanban là gì, thẻ gồm những gì, Trello và Planner khác nhau ở đâu), **thao tác** (tạo bảng, cột, thẻ, người phụ trách, hạn, checklist, lọc) và **tạo sản phẩm** (bảng Kanban học kỳ II của tổ với 7 thẻ, bộ lọc quá hạn, quy tắc rà soát tuần). Tất cả việc, vai trò, ngày trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** **Kanban** (tiếng Nhật: "bảng tín hiệu") là cách nhìn việc bằng **cột trạng thái**. Mỗi việc là một **thẻ**; thẻ đi từ trái sang phải: Cần làm → Đang làm → Chờ duyệt → Xong. Nhìn bảng là biết việc đang ở đâu, kẹt ở đâu, ai đang ôm nhiều.

Ẩn dụ: bảng gỗ phòng giáo viên dán giấy nhớ. Trello và Planner là bảng gỗ đó trên mạng, có thêm hạn tự đổi màu, nhắc việc và bộ lọc.

| Thuật ngữ | Nghĩa | Hay nhầm với |
|---|---|---|
| Bảng (Board) / Kế hoạch (Plan) | Toàn bộ việc của một nhóm hoặc dự án | Một việc lớn |
| Cột: Danh sách (List – Trello) / Bộ chứa (Bucket – Planner) | Nhóm thẻ; trong bài dùng làm trạng thái | Trường Tiến độ của Planner |
| Thẻ (Card) / Nhiệm vụ (Task) | Một việc có kết quả rõ | Một chủ đề chung chung ("Chuyên môn") |
| Người phụ trách | Một người chịu trách nhiệm làm (R) | Cả tổ |
| Checklist | Các bước nhỏ trong một thẻ | Thẻ con độc lập |
| Quá hạn | Chưa xong và đã qua hạn | Mọi thẻ có hạn đã qua |
| Giới hạn việc đang làm (WIP) | Số thẻ tối đa một người để ở cột Đang làm | Chỉ tiêu thi đua |

Ví dụ đúng: thẻ "Rà hồ sơ điện tử tổ C" – phụ trách PHT – hạn 12/03/2027 – checklist: mở thư mục tổ C; đối chiếu danh mục; ghi nhận xét.

Phản ví dụ: thẻ "Hồ sơ" – phụ trách "tổ C, PHT" – không hạn. Không biết làm gì, ai làm, khi nào xong.

Khác biệt cốt lõi giữa hai sản phẩm: Trello coi cột là trạng thái, kéo thẻ sang cột khác là đổi trạng thái. Planner có cả **bộ chứa** (tự đặt) và **Tiến độ** (trường có sẵn: chưa bắt đầu, đang tiến hành, đã hoàn thành). Nếu dùng bộ chứa làm cột trạng thái, phải cập nhật Tiến độ cho khớp, vì bộ lọc "trễ hạn" của Planner dựa vào Tiến độ và ngày đến hạn.

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) thẻ nào đang quá hạn tại ngày 15/03/2027? (b) vì sao thẻ T-07 hạn 07/03 không có dấu cảnh báo? (c) mở thẻ thì phần nào cho biết việc còn bao nhiêu bước?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t03-fig1-t t03-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t03-fig1-t">Mockup bảng Kanban 4 cột và thẻ đang mở, đánh số theo bước</title>
<desc id="t03-fig1-d">Bốn cột Cần làm, Đang làm, Chờ duyệt, Xong. Số 1 ở nút thêm cột. Cần làm có T-05 hạn 28/03 và T-06 hạn 10/03 có dấu QUÁ HẠN. Đang làm có T-02 hạn 20/03 và T-03 hạn 12/03 có dấu QUÁ HẠN. Chờ duyệt có T-04 hạn 18/03. Xong có T-01 và T-07 có dấu XONG. Số 2 ở nút Thêm thẻ. Bên phải là thẻ T-03 đang mở: số 3 Người phụ trách PHT, số 4 Hạn 12/03/2027, số 5 Checklist 1 trên 3 bước. Số 6 ở nút Lọc: quá hạn, ngày hôm nay giả lập 15/03/2027.</desc>
<style>.p{fill:#eef3f8;stroke:#1f3a5f}.c{fill:#fff;stroke:#1f3a5f}.w{fill:#fdecea;stroke:#a33;stroke-width:2}.d{fill:#e6f4f1;stroke:#0f766e}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.o{fill:#b45309}</style>
<rect x="5" y="5" width="710" height="290" rx="8" class="p"/>
<text x="15" y="26" class="b">Bảng: Tổ A – Học kỳ II (giả lập)</text>
<rect x="300" y="12" width="150" height="22" rx="4" class="c"/><text x="308" y="28" class="t">Lọc: quá hạn · 15/03</text>
<circle cx="462" cy="23" r="10" class="o"/><text x="458" y="27" class="n">6</text>
<g class="t">
<rect x="15" y="42" width="105" height="238" rx="6" class="c"/><text x="22" y="60" class="b">Cần làm</text>
<rect x="22" y="68" width="91" height="40" rx="4" class="c"/><text x="27" y="84">T-05 Họp PH 6</text><text x="27" y="100">28/03</text>
<rect x="22" y="114" width="91" height="40" rx="4" class="w"/><text x="27" y="130">T-06 Ôn tập 9</text><text x="27" y="146" class="b">10/03 QUÁ HẠN</text>
<text x="22" y="176">+ Thêm thẻ</text>
<rect x="128" y="42" width="105" height="238" rx="6" class="c"/><text x="135" y="60" class="b">Đang làm</text>
<rect x="135" y="68" width="91" height="40" rx="4" class="c"/><text x="140" y="84">T-02 Chuyên đề</text><text x="140" y="100">20/03</text>
<rect x="135" y="114" width="91" height="40" rx="4" class="w"/><text x="140" y="130">T-03 Rà HS tổ C</text><text x="140" y="146" class="b">12/03 QUÁ HẠN</text>
<rect x="241" y="42" width="105" height="238" rx="6" class="c"/><text x="248" y="60" class="b">Chờ duyệt</text>
<rect x="248" y="68" width="91" height="40" rx="4" class="c"/><text x="253" y="84">T-04 Đề GK NV9</text><text x="253" y="100">18/03</text>
<rect x="354" y="42" width="105" height="238" rx="6" class="c"/><text x="361" y="60" class="b">Xong</text>
<rect x="361" y="68" width="91" height="40" rx="4" class="d"/><text x="366" y="84">T-01 Lịch CĐ</text><text x="366" y="100">05/03 XONG</text>
<rect x="361" y="114" width="91" height="40" rx="4" class="d"/><text x="366" y="130">T-07 BC tuần</text><text x="366" y="146">07/03 XONG</text>
</g>
<circle cx="100" cy="172" r="10" class="o"/><text x="96" y="176" class="n">2</text>
<text x="370" y="200" class="t">+ Thêm cột</text>
<circle cx="440" cy="196" r="10" class="o"/><text x="436" y="200" class="n">1</text>
<rect x="475" y="42" width="232" height="238" rx="6" class="c"/>
<text x="485" y="62" class="b">T-03 Rà hồ sơ điện tử tổ C</text>
<text x="485" y="90" class="t">Người phụ trách: PHT</text>
<circle cx="690" cy="86" r="10" class="o"/><text x="686" y="90" class="n">3</text>
<text x="485" y="116" class="t">Hạn: 12/03/2027</text>
<circle cx="690" cy="112" r="10" class="o"/><text x="686" y="116" class="n">4</text>
<text x="485" y="144" class="b">Checklist 1/3</text>
<circle cx="690" cy="140" r="10" class="o"/><text x="686" y="144" class="n">5</text>
<text x="485" y="166" class="t">☑ Mở thư mục tổ C</text>
<text x="485" y="186" class="t">☐ Đối chiếu danh mục</text>
<text x="485" y="206" class="t">☐ Ghi nhận xét</text>
<text x="485" y="240" class="t">Khung đỏ + chữ QUÁ HẠN;</text>
<text x="485" y="258" class="t">khung xanh + chữ XONG</text>
</svg>
<figcaption>Hình 1. Bảng Kanban tổ A và thẻ T-03 đang mở, đánh số theo bước 1–6 ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập).</figcaption>
</figure>

Đáp án: (a) T-03 và T-06; (b) T-07 đã xong, quá hạn chỉ tính việc chưa xong; (c) dòng "Checklist 1/3".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bảng giấy/bảng tính | Bảng in A3 (`tpl-t03-kanban-ban-in`) hoặc bảng tính 4 cột | Gần như không | Không cần mạng | Không tự nhắc hạn, khó xem từ xa | Tổ nhỏ, thiếu thiết bị, họp trực tiếp |
| Nền tảng sẵn có: Planner | Trong Microsoft 365, gắn với nhóm Teams | Tùy gói trường được cấp; kiểm tra trang chính thức | Trình duyệt, Teams, ứng dụng di động | Cần tài khoản Microsoft 365 công vụ | Trường đã dùng Microsoft 365 |
| Nền tảng sẵn có: Trello | Bảng độc lập, tài khoản Atlassian | Có gói miễn phí và trả phí; giới hạn cụ thể kiểm tra trang chính thức tại thời điểm dùng | Trình duyệt, ứng dụng di động | Tài khoản thường gắn email người dùng, trường khó quản lý tập trung | Trường dùng Google Workspace hoặc cần bảng gọn |
| AI chat | Tách đoạn việc sau họp thành thẻ (prompt `p-t03`) | Miễn phí/trả phí tùy dịch vụ | Cần mạng | Có thể tự thêm việc hoặc đoán người phụ trách | Khi danh sách việc dài, đã thống nhất |
| AI Agent / tự động hóa | Tạo thẻ hàng loạt, nhắc hạn theo quy tắc | Cần môi trường được phép | Do quản trị viên cấu hình | Không được tự giao việc khi chưa duyệt | Khi quy trình đã ổn định, có người duyệt |

Khác biệt giao diện cần nhớ:

| Việc | Trello | Planner |
|---|---|---|
| Thêm cột | **Thêm danh sách khác** (Add another list) | **Thêm bộ chứa mới** (Add new bucket) |
| Thêm việc | **Thêm thẻ** (Add a card) | **Thêm nhiệm vụ** (Add task) |
| Người phụ trách | **Thành viên** (Members) | **Gán** (Assign) |
| Hạn | **Ngày** → Ngày hết hạn (Dates → Due date) | **Ngày đến hạn** (Due date) |
| Checklist | **Danh sách công việc** (Checklist) | **Danh sách kiểm tra** (Checklist) |
| Lọc quá hạn | **Lọc** → Quá hạn (Filter → Overdue) | **Bộ lọc** → Đến hạn → Trễ hạn (Filter → Late) |
| Quyền xem bảng | Riêng tư / Không gian làm việc / Công khai | Theo thành viên nhóm Microsoft 365 |

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Windows, macOS, ChromeOS; Chrome, Edge, Firefox, Safari bản mới; có ứng dụng di động để xem và đánh dấu checklist |
| Tài khoản cần có | Planner: tài khoản Microsoft 365 công vụ, thuộc một nhóm. Trello: tài khoản Atlassian đăng ký bằng email công vụ |
| Miễn phí/trả phí | Kiểm tra trang chính thức tại thời điểm dùng; không giả định gói miễn phí có đủ tính năng |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên nút theo hiểu biết chung; Trello có thể hiện tiếng Anh tùy thiết lập ngôn ngữ, nên bài ghi cả hai. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Tạo bảng và 4 cột (①).** Trello: **Tạo** → **Tạo bảng** → tên "Tổ A – Học kỳ II" → **Quyền xem: Riêng tư** hoặc **Không gian làm việc**. Đổi tên các danh sách mặc định, thêm bằng **Thêm danh sách khác** cho đủ: Cần làm, Đang làm, Chờ duyệt, Xong. Planner: trong Teams nhóm tổ A → **Thêm thẻ (tab)** → Planner → **Tạo kế hoạch mới**; đổi "Cần làm" mặc định và **Thêm bộ chứa mới** cho đủ 4 cột.
- Kết quả: 4 cột từ trái sang phải đúng thứ tự.
- Lỗi thường gặp: Trello để quyền xem **Công khai**, ai tìm được liên kết cũng đọc. Cách sửa: menu bảng → đổi quyền xem.

**Bước 2. Thêm 7 thẻ (②).** Mở `ds-t03-nhiem-vu` bằng bảng tính để đọc. Ở cột tương ứng bấm **Thêm thẻ** / **Thêm nhiệm vụ**, gõ tiêu đề bắt đầu bằng động từ, ví dụ "Rà hồ sơ điện tử tổ C". Gõ tay từng thẻ; tính năng nhập từ tệp (nếu có) kiểm tra trang chính thức.
- Kết quả: Cần làm 2 thẻ (T-05, T-06), Đang làm 2 (T-02, T-03), Chờ duyệt 1 (T-04), Xong 2 (T-01, T-07).
- Lỗi thường gặp: gộp nhiều việc vào một thẻ ("Chuyên đề + đề kiểm tra"). Cách sửa: một thẻ một kết quả.

**Bước 3. Gán người phụ trách (③).** Mở thẻ → **Thành viên** (Trello) / **Gán** (Planner) → chọn đúng một người. Khi luyện tập, dùng tài khoản thử đặt tên vai trò (GV A, TT tổ A, PHT).
- Lỗi thường gặp: gán cả tổ cho chắc. Cách sửa: một người phụ trách chính; người hỗ trợ ghi trong mô tả.

**Bước 4. Đặt hạn (④).** Trello: **Ngày** → chọn **Ngày hết hạn** → 12/03/2027 → **Lưu**. Planner: ô **Ngày đến hạn**.
- Kết quả: thẻ có hạn đã qua mà chưa xong đổi màu cảnh báo.
- Lỗi thường gặp: chọn nhầm năm 2026 khi lịch mở mặc định ở tháng hiện tại. Cách sửa: đọc lại cả ngày/tháng/năm trên thẻ.

**Bước 5. Checklist (⑤).** Trello: **Danh sách công việc** → tên "Các bước" → thêm 2–4 mục. Planner: **Danh sách kiểm tra** → thêm mục; có thể chọn "hiển thị trên thẻ". Đánh dấu mục đầu của T-03.
- Kết quả: thẻ T-03 hiện 1/3.
- Lỗi thường gặp: đánh dấu hết checklist nhưng quên chuyển thẻ sang Chờ duyệt/Xong. Cách sửa: rà soát tuần (Bước 7).

**Bước 6. Lọc quá hạn và theo người (⑥).** Trello: **Lọc** → **Quá hạn**; thêm điều kiện thành viên "PHT". Planner: **Bộ lọc** → **Đến hạn: Trễ hạn**; **Được giao cho: PHT**; hoặc **Nhóm theo → Tiến độ**.
- Kết quả: tại ngày 15/03/2027, lọc quá hạn còn T-03 và T-06. Lọc theo PHT còn T-03, T-07.
- Lỗi thường gặp ở Planner: T-01 và T-07 nằm ở bộ chứa "Xong" nhưng Tiến độ vẫn "chưa bắt đầu", nên vẫn bị báo trễ hạn. Cách sửa: đặt Tiến độ = **Đã hoàn thành** khi chuyển sang Xong.

**Bước 7. Quy tắc tổ và rà soát tuần.** Ghi vào mô tả bảng (Trello: **Giới thiệu về bảng này**; Planner: ghi chú của nhóm): tối đa 3 thẻ Đang làm mỗi người, thẻ cần duyệt qua cột Chờ duyệt, không ghi thông tin cá nhân học sinh. Đặt lịch nhắc 10 phút mỗi thứ Hai (xem T01).

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: bảng Kanban học kỳ II của tổ.**

Đầu vào: `ds-t03-nhiem-vu` (CSV 7 thẻ), `tpl-t03-kanban-ban-in` (bản in và phiếu rà soát), prompt `p-t03` (biến: *đơn vị*, *ngày hôm nay*, *vai trò*, *đoạn việc*).

1. Mở **Lab L03**, bấm nạp Kanban học kỳ II mẫu. Chuyển thẻ bằng kéo thả, rồi thử lại bằng nút ←/→ (cách dùng bàn phím).
2. Trong Lab L03, đặt ngày hôm nay giả lập, bật "Chỉ hiện việc quá hạn" và lọc theo người phụ trách. Đọc số thẻ quá hạn ở dòng thống kê. Lab có 3 cột; cột Chờ duyệt thêm khi dựng trên công cụ thật.
3. Dựng 7 thẻ của `ds-t03-nhiem-vu` trên Trello hoặc Planner theo mục 5.
4. Lấy một đoạn việc thật sau họp tổ (đã bỏ thông tin cá nhân), điền prompt `p-t03`, đối chiếu bảng nháp với đoạn gốc rồi mới tạo thẻ.
5. Điền phiếu rà soát tuần lần đầu trong bản in.

Sản phẩm nộp: bảng Kanban (ảnh chụp với dữ liệu giả), kết quả bộ lọc quá hạn, quy tắc tổ, phiếu rà soát tuần.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (ngày giả lập 15/03/2027): "Bảng tổ A có 7 thẻ: 2 cần làm, 2 đang làm, 1 chờ duyệt, 2 xong. Quá hạn 2 thẻ: T-06 (TT tổ D, hạn 10/03) và T-03 (PHT, hạn 12/03). Đến hạn trong 7 ngày tới: T-04 (18/03), T-02 (20/03)."

Checklist:

- [ ] 4 cột đúng thứ tự.
- [ ] Mọi thẻ có đúng một người phụ trách và một hạn.
- [ ] Mọi thẻ có checklist 2–4 bước; tiêu đề bắt đầu bằng động từ.
- [ ] Quyền xem bảng: riêng tư/nhóm, không công khai.
- [ ] Không có tên, điểm, hoàn cảnh của học sinh trên thẻ.
- [ ] Planner: Tiến độ của thẻ ở cột Xong là "Đã hoàn thành".

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Lọc quá hạn tại 15/03/2027 | Đúng 2 thẻ: T-03, T-06 |
| 2 | Chuyển T-03 sang Xong | Quá hạn còn 1 (T-06) |
| 3 | Lọc theo PHT (dữ liệu gốc) | T-03, T-07 |
| 4 | Thêm thẻ thứ 4 vào Đang làm của cùng một người | Vi phạm quy tắc 3 thẻ, nêu ra ở rà soát tuần |
| 5 | Đổi ngày giả lập sang 19/03/2027 | Quá hạn thêm T-04 (hạn 18/03, Chờ duyệt): 3 thẻ |
| 6 | Mở bảng bằng tài khoản ngoài nhóm | Không xem được |

Cách phát hiện sai: nếu số thẻ quá hạn lớn hơn số thẻ chưa xong có hạn trước hôm nay, công cụ đang tính cả thẻ đã xong (thường do Tiến độ Planner chưa cập nhật).

## 8. Vận dụng sáng tạo

Tình huống thay đổi: một GV nghỉ ốm hai tuần. Lọc theo người đó, chuyển từng thẻ cho người khác và ghi lý do trong bình luận thẻ; không xóa thẻ cũ.

### Mầm non
Bảng chuẩn bị ngày hội theo nhóm/lớp độ tuổi: trang trí, đồ dùng, an toàn, phối hợp phụ huynh. Thẻ "Kiểm tra an toàn khu vui chơi" có checklist cụ thể và người duyệt là PHT phụ trách bán trú. Không đăng ảnh trẻ lên thẻ.

### Tiểu học
Bảng của tổ khối: chuyên đề, sinh hoạt chuyên môn, chuẩn bị kiểm tra định kỳ. Thẻ ra đề đi qua cột Chờ duyệt trước khi Xong.

### THCS
Bảng theo tổ chuyên môn như bài mẫu. PHT xem bảng của các tổ để thấy việc trễ, không dùng số thẻ hoàn thành để xếp loại giáo viên.

### THPT
Bảng ôn thi lớp 12 theo môn: mỗi thẻ là một chủ đề ôn, hạn theo kế hoạch của trường. Bảng tư vấn hướng nghiệp không ghi nguyện vọng cá nhân học sinh trên thẻ.

**Phương án ngoại tuyến và bản in:** in `tpl-t03-kanban-ban-in` khổ A3, dùng giấy nhớ làm thẻ, phiếu rà soát tuần ghi tay. Khi có mạng, người giữ bảng chụp lại (không có thông tin cá nhân) hoặc nhập lên công cụ. Ứng dụng di động có thể xem bảng đã tải gần nhất, nhưng đồng bộ cần mạng.

**Cảnh báo pháp lý:** bảng việc nhiều người xem; không đưa dữ liệu cá nhân của học sinh, phụ huynh lên thẻ vì vượt mục đích nhắc việc (Luật 91/2025, Điều 3). Hồ sơ cần lưu theo quy định vẫn lưu ở hệ thống chính thức; bảng Kanban không thay hồ sơ. Trích dẫn chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): số thẻ quá hạn tại mỗi lần rà soát (baseline: tuần đầu dùng bảng); số việc bị "rơi" (phát hiện khi cấp trên hỏi) mỗi tháng; thời gian họp tổ dành cho hỏi tiến độ.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM hướng dẫn giáo viên trong tổ:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Đọc to biên bản họp dạng đoạn văn, hỏi "việc nào trễ?" | "Mất bao lâu mới tìm ra?" |
| 5–12 | Chiếu Hình 1, giải thích 4 cột và thẻ | "Quá hạn khác hạn đã qua thế nào?" |
| 12–22 | Lab L03: mỗi người nạp mẫu, chuyển thẻ bằng nút ←/→, lọc quá hạn | "Vì sao T-07 không bị đánh dấu?" |
| 22–35 | Dựng bảng tổ trên Trello/Planner: mỗi người tạo 1–2 thẻ của mình đủ người, hạn, checklist | "Thẻ của bạn có đúng một người phụ trách chưa?" |
| 35–42 | Rà soát thử theo phiếu: quá hạn, đứng yên, quá 3 thẻ | "Ai đang ôm nhiều việc?" |
| 42–45 | Chốt quy tắc tổ, người giữ bảng, người dự phòng | "Thông tin nào không ghi lên thẻ?" |

Hoạt động đồng đẳng: hai người đổi máy, kiểm thẻ của nhau theo checklist mục 7. Hỗ trợ 1:1: với người lần đầu dùng, chỉ làm Bước 2–4 trên một thẻ; người hướng dẫn hỏi "nút nào để đặt hạn?" thay vì bấm hộ.

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P3**: ảnh bảng Kanban (dữ liệu giả), ảnh kết quả lọc quá hạn, quy tắc tổ, phiếu rà soát tuần đầu.

Hành động tiếp theo: dùng bảng cho kế hoạch tổ trong 30 ngày, ghi số thẻ quá hạn mỗi lần rà soát; sau 4 tuần so với tuần đầu và quyết định giữ, sửa hay bỏ quy tắc giới hạn 3 thẻ.
