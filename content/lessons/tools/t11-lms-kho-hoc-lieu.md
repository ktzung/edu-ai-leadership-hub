---
id: tool-t11-lms-kho-hoc-lieu
kind: tool
code: T11
title: LMS và kho học liệu – lớp mẫu có học phần, giao bài, phản hồi, phiên bản và quyền
summary: Tổ mở lớp trên LMS, học sinh tự tạo tài khoản bằng email cá nhân, bài tập bị sửa sau khi đã có người nộp và mã lớp lan ra ngoài. Bài này hướng dẫn dựng một lớp mẫu chỉ dùng tài khoản GV và tài khoản thử, tạo học phần, giao bài có rubric, phản hồi, ghi phiên bản, đặt quyền và đưa học liệu vào kho của trường.
levels: [MN, TH, THCS, THPT]
roles: [GV, TTCM, PHT, HT]
proficiency: thanh-thao
objectives:
  - Tạo lớp mẫu trên một LMS bằng tài khoản công vụ, có một học phần gồm tài liệu, bài tập có hạn và rubric, câu hỏi nhanh, thông báo
  - Nộp thử bằng tài khoản thử, phản hồi theo rubric 3 tiêu chí và trả bài; đạt 7 ca kiểm thử quyền và phiên bản
  - Lập ma trận quyền theo vai trò và nhật ký phiên bản; không yêu cầu học sinh dùng tài khoản khi trường chưa có quy định
  - Đưa học phần vào kho học liệu của trường với siêu dữ liệu (cấp, môn, phiên bản, giấy phép, người duyệt) và bản in tương ứng
prerequisites:
  - Tài khoản công vụ của trường (Google Workspace, Microsoft 365 hoặc Moodle do trường quản trị)
  - Đã học bài T01 (thư mục, quyền xem/chỉnh)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b7
labIds: []
promptIds: [p-t11]
resourceIds: [tpl-t11-lop-mau-lms]
legalRefs:
  - id: tt09-2021
  - id: luat91-2025
    article: Điều 3 – nguyên tắc; Điều 24 – dữ liệu cá nhân của trẻ em
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền, giới hạn truy cập
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ điện tử là chủ yếu
keywords: [lms, hệ thống quản lý học tập, google classroom, microsoft teams, bài tập, moodle, lớp học trực tuyến, học phần, giao bài, rubric, phản hồi, phiên bản, quyền, kho học liệu, mã lớp, tài khoản học sinh, lớp mẫu]
assessment:
  rubric:
    - criterion: Cấu trúc học phần và giao bài
      levels:
        - Đăng tệp rời rạc lên bảng tin, không có hạn, không rubric
        - Có chủ đề nhưng bài tập thiếu hạn hoặc thiếu hướng dẫn nộp
        - Học phần đủ 4 thành phần, bài tập có hạn, rubric 3 tiêu chí, nộp thử thành công
        - Như mức 2, có bản in tương ứng và đã thử với tài khoản thử trên điện thoại
    - criterion: Phản hồi
      levels:
        - Chỉ cho điểm
        - Nhận xét chung "tốt", "cần cố gắng"
        - Phản hồi theo rubric, nêu điều đã làm được và một bước tiếp theo cụ thể, trả bài
        - Như mức 2, phản hồi nhất quán giữa GV chính và GV đồng dạy trên cùng bài mẫu
    - criterion: Phiên bản và quyền
      levels:
        - Học sinh tự tạo tài khoản bằng email cá nhân; mã lớp đăng công khai
        - Tài khoản công vụ nhưng chưa có ma trận quyền hoặc nhật ký phiên bản
        - Lớp mẫu chỉ có tài khoản GV/tài khoản thử, ma trận quyền và nhật ký phiên bản đủ, đạt 7/7 ca kiểm thử
        - Như mức 2, học phần đã vào kho của trường với siêu dữ liệu và người duyệt
  questions:
    - q: Trường chưa có quy định dùng LMS cho học sinh. GV muốn thử ngay với lớp 7A. Cách làm đúng là gì?
      options:
        - Cho học sinh tự tạo tài khoản bằng email cá nhân để vào lớp
        - Dựng lớp mẫu chỉ với tài khoản GV và tài khoản thử do quản trị viên cấp; học sinh dùng bản in cho đến khi trường có quy định
        - Đăng mã lớp lên nhóm phụ huynh để ai muốn thì vào
      answer: 1
      explain: Tài khoản học sinh, điều khoản độ tuổi, thông báo phụ huynh cần quy định của trường. Lớp mẫu giúp GV luyện mà không thu dữ liệu học sinh.
    - q: Bài tập đã có 12 bài nộp, GV phát hiện đề sai một câu. Làm gì?
      options:
        - Sửa thẳng đề, không báo ai
        - Ghi nhật ký phiên bản, thông báo trong lớp, sửa và nói rõ ảnh hưởng tới bài đã nộp (hoặc tạo bản v1.1 và giữ bản cũ)
        - Xóa bài tập và các bài đã nộp, giao lại
      answer: 1
      explain: Bài đã nộp dựa trên đề cũ. Phải để lại dấu vết thay đổi và báo người học; xóa làm mất bài của học sinh.
    - q: Điểm trên LMS có thay được sổ điểm chính thức không?
      options:
        - Có, vì LMS tự tính
        - Không; LMS hỗ trợ giao bài và phản hồi, việc ghi điểm chính thức theo quy định đánh giá và hệ thống của trường
        - Có, nếu xuất ra Excel
      answer: 1
      explain: Ghi nhận kết quả chính thức theo quy định hiện hành và hệ thống trường quy định; LMS là công cụ hỗ trợ.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản lý dạy học trực tuyến
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Khoa học xã hội **Trường Minh Họa** (trường giả lập) mở lớp trên một LMS (hệ thống quản lý học tập) cho học phần "Tiết kiệm nước ở trường" lớp 7. Sau hai tuần, TTCM ghi nhận (dữ liệu giả lập):

- 11 học sinh tự tạo tài khoản bằng email cá nhân, có em lấy ảnh đại diện là ảnh chụp mặt mình. Trường chưa có quy định dùng LMS cho học sinh, chưa thông báo phụ huynh.
- Mã lớp được một phụ huynh chia sẻ lên nhóm công khai; 3 tài khoản lạ vào lớp.
- GV A sửa đề Nhiệm vụ 1 sau khi đã có 9 bài nộp; học sinh không biết bài mình làm theo đề nào.
- GV B (đồng dạy) không chấm được vì chỉ được mời như học sinh.
- Học liệu nằm rải rác trong lớp của từng GV. Năm sau, tổ không tìm được bản đã duyệt.

Hệ quả: dữ liệu cá nhân học sinh đi vào hệ thống chưa được trường quản lý; người ngoài xem được bài làm; phản hồi không công bằng; công sức soạn học liệu bị mất.

Bài đi qua ba lớp: **hiểu công nghệ** (LMS khác thư mục chia sẻ ở chỗ nào, quyền và phiên bản), **thao tác** (Google Classroom, Microsoft Teams phần Bài tập, Moodle) và **tạo sản phẩm** (lớp mẫu đạt 7 ca kiểm thử, có trong kho học liệu).

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** LMS là phần mềm tổ chức việc dạy học theo **lớp – học phần – hoạt động**: GV đăng tài liệu, giao bài có hạn, nhận bài nộp, phản hồi, trả bài; hệ thống ghi ai nộp lúc nào. **Kho học liệu** là nơi trường lưu bản đã duyệt của học liệu, có siêu dữ liệu để tìm và dùng lại qua các năm.

Ẩn dụ: LMS là **lớp học có sổ giao bài và hộp nộp bài**; kho học liệu là **thư viện của trường**. Bài giao trong lớp năm nay xong thì đóng lại; bản tốt nhất được đưa vào thư viện có nhãn, có ngày, có người duyệt.

| Thuật ngữ | Nghĩa | Hay nhầm với |
|---|---|---|
| Lớp (class/course) | Không gian của một nhóm người học và GV | Một thư mục chia sẻ |
| Học phần (chủ đề/topic/section) | Cụm tài liệu và hoạt động cho một mạch nội dung | Một bài đăng trên bảng tin |
| Bài tập (assignment) | Hoạt động có hạn, có nơi nộp, có phản hồi | Thông báo kèm tệp |
| Rubric | Tiêu chí và mức mô tả dùng để phản hồi | Thang điểm 10 không có mô tả |
| Phiên bản | Bản có số (v1.0, v1.1) và nhật ký thay đổi | Sửa trực tiếp, ghi đè |
| Quyền theo vai trò | Ai xem, sửa, chấm, xem bài người khác | "Ai có mã lớp là vào được" |
| Lớp mẫu | Lớp chỉ có tài khoản GV và tài khoản thử, dữ liệu giả lập | Lớp thật dùng thử với học sinh |

Ví dụ đúng: lớp `LOP_MAU_7_DEMO`, học phần "HP1 – Tiết kiệm nước ở trường (v1.0)", tài khoản thử `HS_DEMO_01`, `HS_DEMO_02` do quản trị viên cấp, GV B được mời với vai trò GV.

Phản ví dụ: học sinh tự tạo tài khoản; mã lớp gửi vào nhóm công khai; sửa đề không ghi nhật ký.

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) học phần có mấy thành phần, thành phần nào có hạn nộp? (b) bài nộp của `HS_DEMO_01` được phản hồi theo những tiêu chí nào? (c) dòng cảnh báo trên cùng nhắc điều gì về tài khoản?

<figure class="visual">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="t11-fig1-t t11-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t11-fig1-t">Mockup trang lớp mẫu trên LMS: học phần, bài tập có rubric, khung phản hồi</title>
<desc id="t11-fig1-d">Dải trên cùng ghi lớp mẫu LOP_MAU_7_DEMO, chỉ tài khoản GV và tài khoản thử, dữ liệu giả lập. Số 1 là hàng thẻ Bảng tin, Bài tập, Mọi người, Điểm. Số 2 là học phần HP1 Tiết kiệm nước ở trường phiên bản 1.0 gồm 4 mục: Đọc nước ở trường mình đi đâu, Nhiệm vụ 1 phiếu quan sát vòi nước hạn thứ Sáu tuần 1 có rubric, Câu hỏi nhanh 3 câu, Thông báo lịch trình bày. Số 3 bên phải là khung phản hồi bài của HS_DEMO_01 với rubric Quan sát mức 2, Lập luận mức 1, Trình bày mức 2 và nhận xét gợi ý bước tiếp theo, nút Trả bài. Số 4 là nút Cài đặt mã lớp ghi chỉ chia sẻ nội bộ. Số 5 là dòng Nhật ký phiên bản v1.0 ngày 16/12/2026.</desc>
<style>.p{fill:#eef3f8;stroke:#1f3a5f}.c{fill:#fff;stroke:#1f3a5f}.w{fill:#fff7e6;stroke:#b45309}.d{fill:#e6f4f1;stroke:#0f766e}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.o{fill:#b45309}</style>
<rect x="5" y="5" width="710" height="310" rx="8" class="p"/>
<rect x="15" y="12" width="690" height="24" rx="4" class="w"/>
<text x="25" y="29" class="b">LỚP MẪU LOP_MAU_7_DEMO · chỉ tài khoản GV và tài khoản thử · dữ liệu giả lập</text>
<rect x="15" y="44" width="400" height="28" rx="4" class="c"/>
<text x="25" y="63" class="t">Bảng tin</text><text x="95" y="63" class="b">[Bài tập]</text><text x="170" y="63" class="t">Mọi người</text><text x="250" y="63" class="t">Điểm</text>
<circle cx="400" cy="58" r="10" class="o"/><text x="396" y="62" class="n">1</text>
<rect x="15" y="80" width="400" height="190" rx="6" class="c"/>
<circle cx="400" cy="96" r="10" class="o"/><text x="396" y="100" class="n">2</text>
<text x="25" y="100" class="b">HP1 – Tiết kiệm nước ở trường (v1.0)</text>
<rect x="25" y="112" width="380" height="30" class="c"/><text x="35" y="131" class="t">▤ Đọc: Nước ở trường mình đi đâu? · tài liệu</text>
<rect x="25" y="146" width="380" height="44" class="d"/><text x="35" y="164" class="b">✎ Nhiệm vụ 1: Phiếu quan sát vòi nước</text><text x="35" y="182" class="t">Hạn: thứ Sáu tuần 1 · Rubric 3 tiêu chí · 2/2 đã nộp</text>
<rect x="25" y="194" width="380" height="30" class="c"/><text x="35" y="213" class="t">? Câu hỏi nhanh: 3 câu · không tính điểm chính thức</text>
<rect x="25" y="228" width="380" height="30" class="c"/><text x="35" y="247" class="t">✉ Thông báo: lịch trình bày</text>
<rect x="425" y="44" width="280" height="226" rx="6" class="c"/>
<circle cx="690" cy="60" r="10" class="o"/><text x="686" y="64" class="n">3</text>
<text x="435" y="64" class="b">Phản hồi · HS_DEMO_01</text>
<text x="435" y="90" class="t">Quan sát</text><text x="560" y="90" class="t">0 1 [2] 3</text>
<text x="435" y="112" class="t">Lập luận</text><text x="560" y="112" class="t">0 [1] 2 3</text>
<text x="435" y="134" class="t">Trình bày</text><text x="560" y="134" class="t">0 1 [2] 3</text>
<rect x="435" y="146" width="260" height="70" class="d"/>
<text x="442" y="164" class="t">Em đã ghi đủ vị trí 4 vòi. Bước tiếp</text>
<text x="442" y="182" class="t">theo: đo thời gian nhỏ giọt ở vòi</text>
<text x="442" y="200" class="t">nhà B để đề xuất có số liệu.</text>
<rect x="435" y="228" width="80" height="28" rx="4" class="d"/><text x="450" y="247" class="b">Trả bài</text>
<text x="525" y="247" class="t">(phản hồi riêng tư)</text>
<rect x="15" y="278" width="330" height="30" rx="4" class="w"/>
<circle cx="30" cy="293" r="10" class="o"/><text x="26" y="297" class="n">4</text>
<text x="46" y="297" class="t">⚙ Mã lớp: chỉ chia sẻ nội bộ · tắt khi không dùng</text>
<rect x="355" y="278" width="350" height="30" rx="4" class="c"/>
<circle cx="370" cy="293" r="10" class="o"/><text x="366" y="297" class="n">5</text>
<text x="386" y="297" class="t">Nhật ký: v1.0 · 16/12/2026 · GV A · tạo học phần</text>
</svg>
<figcaption>Hình 1. Trang lớp mẫu trên LMS giản lược, đánh số theo các bước ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập).</figcaption>
</figure>

Đáp án: (a) 4 thành phần; chỉ Nhiệm vụ 1 có hạn (thứ Sáu tuần 1); (b) Quan sát, Lập luận, Trình bày; (c) lớp mẫu chỉ có tài khoản GV và tài khoản thử, không có tài khoản học sinh thật.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI, không LMS | Phiếu in, hộp nộp bài, sổ phản hồi; kho học liệu là thư mục chia sẻ có quy ước tên | Thời gian, giấy | Mọi lớp | Khó tổng hợp, dễ thất lạc | Trường chưa có quy định dùng LMS; học sinh thiếu thiết bị |
| AI chat | Soạn nháp rubric, câu hỏi nhanh, lời nhận xét mẫu (prompt `p-t11`) | Kiểm tra trang chính thức | Tài khoản GV | Không đưa bài làm, tên học sinh vào AI; AI không chấm | Soạn học phần nhanh, GV duyệt |
| AI Agent (bài T10) | Đóng gói học phần thành tệp xuất, kiểm siêu dữ liệu trong thư mục demo | Môi trường được phép | Quản trị viên cấp | Không thao tác trên lớp thật, không tự giao bài | Chuẩn bị gói học liệu đưa vào kho |
| Google Classroom | Lớp, chủ đề, bài tập, rubric, trả bài | Kiểm tra trang chính thức | Tài khoản Google Workspace của trường | Phụ thuộc thiết lập của quản trị viên | Trường dùng Google Workspace |
| Microsoft Teams (Bài tập) | Nhóm lớp, Bài tập, rubric, trả bài | Kiểm tra trang chính thức | Tài khoản Microsoft 365 của trường | Nhiều mục, người mới dễ lạc | Trường dùng Microsoft 365 |
| Moodle | Khóa học, phần (section), hoạt động, vai trò chi tiết, sao lưu khóa học | Mã nguồn mở; chi phí máy chủ, quản trị | Máy chủ trường hoặc Sở | Cần người quản trị | Trường/Sở có hệ thống riêng |

Khác biệt giao diện (tên mục có thể đổi theo phiên bản):

| Việc | Google Classroom | Microsoft Teams | Moodle |
|---|---|---|---|
| Học phần | Thẻ Bài tập trên lớp → Tạo → Chủ đề | Kênh hoặc nhãn; bài tập trong thẻ Bài tập | Phần (section) của khóa học |
| Giao bài | Tạo → Bài tập; hạn, điểm, rubric | Bài tập → Tạo; hạn, rubric | Thêm hoạt động → Bài tập (Assignment) |
| Mời GV đồng dạy | Thẻ Mọi người → mời giáo viên | Thêm thành viên với vai trò chủ sở hữu | Ghi danh với vai trò giáo viên |
| Xem như học sinh | Dùng tài khoản thử | Dùng tài khoản thử | Chuyển vai trò sang học viên |
| Bản sao/phiên bản | Sao chép lớp, dùng lại bài đăng | Dùng lại bài tập từ lớp khác | Sao lưu và khôi phục khóa học |

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Windows, macOS, ChromeOS; Chrome, Edge, Firefox, Safari bản mới; có ứng dụng Android/iOS (Classroom, Teams; Moodle có ứng dụng nếu máy chủ trường bật) |
| Tài khoản cần có | Tài khoản công vụ của GV; tài khoản thử `HS_DEMO_01`, `HS_DEMO_02` do quản trị viên cấp. **Không** yêu cầu học sinh tạo hay dùng tài khoản khi trường chưa có quy định |
| Miễn phí/trả phí | Kiểm tra trang chính thức tại thời điểm dùng |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên nút theo hiểu biết chung; chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Điền phiếu `tpl-t11-lop-mau-lms` song song.

**Bước 1. Kiểm quy định và tài khoản.** Hỏi PHT phụ trách: trường đã có quy định dùng LMS chưa, nền tảng nào, ai cấp tài khoản. Đọc điều khoản độ tuổi, quyền riêng tư trên trang chính thức; ghi ngày đọc vào phiếu mục 5. Xin quản trị viên 2 tài khoản thử.
- Lỗi thường gặp: dùng tài khoản cá nhân của GV. Cách sửa: chỉ dùng tài khoản công vụ để dữ liệu thuộc quản lý của trường.

**Bước 2. Tạo lớp mẫu.** Bấm **Tạo lớp** (Classroom: dấu ＋ → Tạo lớp; Teams: Tham gia hoặc tạo nhóm → loại Lớp học; Moodle: quản trị viên tạo khóa học). Tên `LOP_MAU_7_DEMO`; mô tả "Lớp mẫu tập huấn, dữ liệu giả lập, không có học sinh thật".
- Lỗi thường gặp: đặt tên giống lớp thật, sau này nhầm. Cách sửa: luôn có tiền tố `LOP_MAU_`.

**Bước 3. Tạo học phần (②).** Tạo chủ đề/phần "HP1 – Tiết kiệm nước ở trường (v1.0)". Thêm tài liệu đọc tự viết (không dán tài liệu có bản quyền khi chưa rõ quyền). Sắp thứ tự: Đọc → Nhiệm vụ 1 → Câu hỏi nhanh → Thông báo.
- Kết quả: học phần có 4 thành phần như phiếu mục 1.

**Bước 4. Giao bài có hạn và rubric.** Tạo **Bài tập** "Nhiệm vụ 1: Phiếu quan sát vòi nước": hướng dẫn 3 dòng, hạn thứ Sáu tuần 1, đính kèm phiếu, tạo **rubric** 3 tiêu chí × 4 mức (chép từ phiếu mục 2). Giao cho 2 tài khoản thử. Câu hỏi nhanh ghi "không tính điểm chính thức".
- Lỗi thường gặp: quên đặt hạn, LMS không đánh dấu nộp muộn. Cách sửa: mở lại bài tập, đặt hạn, ghi nhật ký.

**Bước 5. Nộp thử bằng tài khoản thử.** Mở cửa sổ ẩn danh, đăng nhập `HS_DEMO_01`, nộp phiếu giả; `HS_DEMO_02` nộp sau hạn. Moodle có thể **chuyển vai trò sang học viên** để xem nhanh.
- Kết quả: GV thấy 2/2 đã nộp, một bài gắn "nộp muộn".

**Bước 6. Phản hồi và trả bài (③).** Mở bài `HS_DEMO_01`, chọn mức rubric, viết nhận xét theo mẫu "Em đã… Bước tiếp theo: …", bấm **Trả bài**. GV B đồng dạy chấm bài `HS_DEMO_02` theo cùng rubric; hai người so nhận xét.
- Lỗi thường gặp: nhận xét trong bình luận công khai của lớp. Cách sửa: dùng bình luận riêng tư hoặc khung phản hồi của bài.

**Bước 7. Ghi phiên bản (⑤).** Mọi thay đổi sau khi đã có bài nộp ghi vào nhật ký: phiên bản, ngày, người sửa, thay đổi, lý do. Thay đổi lớn: tạo bài tập mới "v1.1", giữ bản cũ, thông báo lớp. Cuối học phần: sao chép lớp hoặc sao lưu khóa học làm bản v1.0.

**Bước 8. Đặt quyền (④).** Mời GV B với vai trò **giáo viên**; CBQL dự giờ với quyền xem theo quy chế. Mở cài đặt **mã lớp**: chỉ chia sẻ qua kênh nội bộ, đặt lại hoặc tắt mã khi không dùng; chặn tài khoản ngoài tổ chức nếu quản trị viên cho phép. Điền ma trận quyền phiếu mục 3.

**Bước 9. Đưa vào kho học liệu.** Xuất hoặc chép tài liệu, phiếu, rubric vào thư mục kho của trường, đặt tên `KHXH_7_HP1_TietKiemNuoc_v1.0`, kèm tệp siêu dữ liệu: cấp, lớp, môn, phiên bản, ngày, giấy phép, tác giả (vai trò), người duyệt. Không đưa bài làm của học sinh vào kho.

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: lớp mẫu.**

Đầu vào: phiếu `tpl-t11-lop-mau-lms` (6 phần), prompt `p-t11` nếu muốn AI soạn nháp rubric và câu hỏi nhanh.

1. Nhóm 2 người (GV chính, GV đồng dạy) chọn nền tảng trường đang dùng; nếu chưa có, làm toàn bộ trên giấy theo phiếu.
2. Dùng `p-t11` với biến *môn*, *lớp*, *chủ đề học phần*, *sản phẩm học sinh nộp* để có nháp rubric và 3 câu hỏi nhanh; sửa theo yêu cầu cần đạt của chương trình và SGK.
3. Làm Bước 2–6 với 2 tài khoản thử.
4. GV chính cố ý sửa đề sau khi có bài nộp, rồi xử lý đúng theo Bước 7.
5. Làm Bước 8, chạy 7 ca kiểm thử ở mục 7.
6. Làm Bước 9; TTCM nhóm bạn đóng vai người duyệt kho.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng: lớp `LOP_MAU_7_DEMO` có học phần v1.0 đủ 4 thành phần; 2 bài nộp thử đã phản hồi theo rubric và trả bài; ma trận quyền và nhật ký phiên bản đã điền; thư mục kho `KHXH_7_HP1_TietKiemNuoc_v1.0` có siêu dữ liệu và người duyệt; có bản in tương ứng.

Checklist:

- [ ] Chỉ có tài khoản GV và tài khoản thử; không học sinh thật.
- [ ] Bài tập có hạn, hướng dẫn, rubric 3 tiêu chí.
- [ ] Phản hồi riêng tư, có bước tiếp theo cụ thể.
- [ ] Nhật ký phiên bản ghi mọi thay đổi sau khi có bài nộp.
- [ ] Mã lớp không xuất hiện ở kênh công khai.
- [ ] Đạt 7/7 ca kiểm thử.
- [ ] Học phần có trong kho với siêu dữ liệu; có bản in.

Ca kiểm thử (thao tác → kết quả đúng):

| Ca | Thao tác | Kết quả đúng |
|---|---|---|
| 1 | Tài khoản ngoài tổ chức thử vào bằng mã lớp | Bị chặn hoặc chờ GV duyệt (tùy thiết lập quản trị viên); GV không duyệt |
| 2 | `HS_DEMO_01` mở bài tập | Chỉ thấy bài của mình, không thấy bài `HS_DEMO_02` |
| 3 | `HS_DEMO_02` nộp sau hạn | Bài gắn nhãn nộp muộn |
| 4 | GV B (đồng dạy) mở bài nộp | Chấm và phản hồi được |
| 5 | CBQL dự giờ mở lớp | Xem được, không sửa học phần (theo vai trò được cấp) |
| 6 | Sửa đề sau khi có bài nộp | Có dòng nhật ký và thông báo lớp |
| 7 | Tạo v1.1 | Bản v1.0 vẫn còn, bài nộp cũ không mất |

Cách phát hiện sai: đăng nhập lần lượt bằng từng tài khoản thử trong cửa sổ ẩn danh và làm đúng thao tác của vai trò đó; đừng kiểm quyền bằng tài khoản GV.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: trường đã ban hành quy định, cấp tài khoản học sinh do trường quản lý và thông báo phụ huynh. Khi đó chuyển học phần từ lớp mẫu sang lớp thật bằng chức năng dùng lại/sao chép; vẫn giữ ma trận quyền và nhật ký phiên bản. Học sinh thiếu thiết bị: in học phần, nộp giấy.

**Phương án ngoại tuyến và bản in:** in tài liệu đọc, phiếu quan sát, rubric (phiếu mục 6). Học sinh nộp giấy; GV ghi phản hồi theo rubric lên phiếu và lập danh sách nộp bằng mã khi tập huấn. Kho học liệu vẫn lưu bản PDF in được của học phần.

### Mầm non
Không mở LMS cho trẻ. Kho học liệu của trường lưu kế hoạch hoạt động, thẻ in, bài hát tự viết; trao đổi với phụ huynh theo kênh trường quy định. Không đưa ảnh, video trẻ lên lớp mẫu.

### Tiểu học
GV dùng lớp mẫu để chuẩn bị và chia sẻ học liệu trong tổ; học sinh làm phiếu in. Nếu trường có quy định cho học sinh dùng, phụ huynh được thông báo và tài khoản do trường quản lý.

### THCS
Sau khi có quy định, giao bài có hạn và rubric; nhấn mạnh phản hồi riêng tư, không công khai điểm trên bảng tin. Kiểm tra điều khoản độ tuổi trên trang chính thức.

### THPT
Như THCS; có thể giao học sinh tự đánh giá theo rubric trước khi nộp. Điểm trên LMS không thay sổ điểm chính thức; đánh giá theo TT 22/2021 đã được sửa đổi bởi TT 89/2026 và hệ thống của trường.

**Cảnh báo pháp lý:** tổ chức dạy học trực tuyến theo TT 09/2021 (trích dẫn chưa kiểm tra văn bản sửa đổi). Dữ liệu học sinh trên LMS là dữ liệu cá nhân: xử lý theo nguyên tắc ở Điều 3 Luật 91/2025, dữ liệu trẻ em theo Điều 24; phân quyền, giới hạn truy cập theo Điều 4 khoản 2 NĐ 356/2025. Hồ sơ điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4) nên kho học liệu cần quy ước lưu trữ rõ. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): số học phần của tổ có trong kho với siêu dữ liệu đủ (baseline: đầu học kỳ); tỷ lệ bài tập có rubric; tỷ lệ bài nộp được phản hồi trong 7 ngày; số tài khoản lạ trong lớp (mục tiêu 0); số thay đổi đề không có nhật ký (mục tiêu 0).

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM hoặc PHT:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Đọc 5 sự cố ở mục 1, chọn sự cố nghiêm trọng nhất | "Vì sao học sinh tự tạo tài khoản là vấn đề?" |
| 5–12 | Phân biệt lớp, học phần, bài tập, kho học liệu trên Hình 1 | "Bản tốt nhất năm nay lưu ở đâu?" |
| 12–25 | Cặp đôi làm Bước 2–4 trên lớp mẫu (hoặc giấy) | "Bài tập đã có hạn và rubric chưa?" |
| 25–33 | Nộp thử bằng tài khoản thử, phản hồi, trả bài | "Phản hồi của bạn có bước tiếp theo không?" |
| 33–40 | Chạy ca kiểm thử 1, 2, 6, 7 | "Bạn kiểm quyền bằng tài khoản nào?" |
| 40–45 | Chốt quy ước tổ: tên lớp mẫu, nhật ký phiên bản, mã lớp nội bộ, kho | "Khi chưa có quy định, học sinh làm bài bằng gì?" |

Hoạt động đồng đẳng: hai cặp chấm cùng một bài nộp giả theo rubric rồi so mức; lệch hơn 1 mức thì thảo luận lại mô tả rubric. Hỗ trợ 1:1: với GV ít dùng máy, làm Bước 2–4 cùng nhau trên một máy, sau đó GV tự làm Bước 6.

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P7**: phiếu thiết kế lớp mẫu đã điền (cấu trúc học phần, rubric, ma trận quyền, nhật ký phiên bản, checklist), bảng 7 ca kiểm thử, đường dẫn nội bộ hoặc bản PDF học phần trong kho.

Hành động tiếp theo: trong 30 ngày, mỗi tổ đưa ít nhất một học phần đã duyệt vào kho; PHT đề xuất quy định dùng LMS (tài khoản học sinh, thông báo phụ huynh, quyền, lưu trữ) trình Hiệu trưởng trước khi mở lớp cho học sinh.
