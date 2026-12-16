---
id: tool-t08-looker-studio
kind: tool
code: T08
title: Looker Studio và công cụ web – dashboard có mẫu số, đúng quyền xem
summary: Dashboard đầu tiên của PHT báo Ngữ văn tuần T15 chỉ đạt 63,5% vì lớp chưa báo cáo bị tính như 0, và ai có đường liên kết cũng xem được. Bài này hướng dẫn kết nối Google Sheets dữ liệu giả, định nghĩa chỉ số có mẫu số, thêm bộ lọc, xử lý dữ liệu thiếu và đặt quyền chia sẻ trước khi gửi dashboard.
levels: [MN, TH, THCS, THPT]
roles: [PHT, HT, TTCM]
proficiency: thanh-thao
objectives:
  - Kết nối bảng tính dữ liệu giả với Looker Studio và kiểm kiểu dữ liệu từng trường
  - Tạo chỉ số tính toán SUM/SUM có ghi mẫu số, phân biệt với trung bình của tỷ lệ, không biến dữ liệu thiếu thành 0
  - Thêm bộ lọc tuần, khối, môn và đạt đủ 7 ca kiểm thử với kết quả đúng cho trước
  - Đặt thông tin đăng nhập nguồn dữ liệu và quyền chia sẻ chỉ trong tổ chức, quyền xem
prerequisites:
  - Tài khoản Google (công vụ nếu có) đã dùng được Google Trang tính
  - Đã học bài T02 Excel/Sheets hoặc làm Lab L05
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L09]
resourceIds: [ds-t08-nop-bai-truc-tuyen, tpl-t08-phieu-thiet-ke-dashboard]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền, giới hạn truy cập
  - id: ct37-2026
    article: Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng
keywords: [looker studio, google data studio, dashboard, bảng điều khiển, biểu đồ, chỉ số, metric, bộ lọc, filter, mẫu số, dữ liệu thiếu, trường tính toán, chia sẻ báo cáo, thông tin đăng nhập nguồn dữ liệu, power bi]
assessment:
  rubric:
    - criterion: Chỉ số có mẫu số
      levels:
        - Dùng trung bình cột tỷ lệ hoặc không ghi mẫu số
        - Dùng SUM/SUM nhưng dòng chưa báo cáo vẫn nằm trong mẫu số
        - SUM/SUM chỉ trên lớp-môn đã báo cáo, ghi "x/y" trên dashboard, liệt kê lớp-môn thiếu
        - Như mức 2, giải thích được cho đồng nghiệp vì sao 79,4% khác 81,3%
    - criterion: Bộ lọc và kiểm thử
      levels:
        - Không có bộ lọc
        - Có bộ lọc nhưng chưa kiểm kết quả
        - Đủ bộ lọc tuần, khối, môn; đạt 7/7 ca kiểm thử
        - Như mức 2, có ô ghi nguồn, ngày cập nhật, "dữ liệu giả lập"
    - criterion: Quyền chia sẻ
      levels:
        - Bất kỳ ai có đường liên kết đều xem được
        - Giới hạn trong tổ chức nhưng chưa xem thông tin đăng nhập nguồn dữ liệu
        - Chia sẻ trong tổ chức, quyền xem; hiểu và chọn đúng chế độ thông tin đăng nhập
        - Như mức 2, đã thử mở bằng tài khoản ngoài và ghi kết quả vào phiếu
  questions:
    - q: Bốn lớp có tỷ lệ nộp 75%, 95%, 75%, 80% với số lượt được giao 40, 20, 36, 30. Tỷ lệ chung đúng là bao nhiêu?
      options:
        - "81,3% = trung bình bốn tỷ lệ"
        - "79,4% = 100/126 (tổng lượt nộp chia tổng lượt được giao)"
        - "95% = lớp cao nhất"
      answer: 1
      explain: Lớp 6B chỉ 20 lượt nhưng bị tính nặng như lớp 40 lượt khi lấy trung bình tỷ lệ. Tỷ lệ chung phải là tổng tử số chia tổng mẫu số.
    - q: Lớp 7B chưa báo cáo Ngữ văn tuần T15 (ô số lượt nộp để trống). Dashboard báo 63,5%. Lỗi ở đâu?
      options:
        - Dòng 7B vẫn góp 30 lượt vào mẫu số nên bị tính như nộp 0
        - Looker Studio cộng sai
        - Không có lỗi, 7B phải chịu 0
      answer: 0
      explain: SUM bỏ qua ô trống ở tử số nhưng mẫu số vẫn cộng 30. Lọc chỉ lấy dòng đã báo cáo (80/96 = 83,3%) và liệt kê 7B là chưa báo cáo.
    - q: Nguồn dữ liệu đặt thông tin đăng nhập của chủ sở hữu. Điều đó có nghĩa gì khi chia sẻ báo cáo?
      options:
        - Người xem chỉ thấy dữ liệu nếu chính họ có quyền mở bảng tính
        - Người được chia sẻ báo cáo xem được dữ liệu qua quyền của chủ sở hữu, dù không có quyền mở bảng tính
        - Không ai ngoài chủ sở hữu mở được báo cáo
      answer: 1
      explain: Vì vậy quyền chia sẻ báo cáo phải chặt như quyền của chính bảng dữ liệu; chế độ người xem buộc mỗi người dùng quyền của mình.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn dữ liệu giáo dục
    name: null
    date: null
---

## 1. Vấn đề thực

PHT **Trường Minh Họa** (trường giả lập, cấp THCS) theo dõi lượt nộp bài tập trực tuyến của 4 lớp 6A, 6B, 7A, 7B ở hai môn Toán, Ngữ văn. Mỗi tuần, giáo viên ghi số lượt được giao và số lượt đã nộp vào một bảng tính chung (tài nguyên `ds-t08-nop-bai-truc-tuyen`, dữ liệu giả lập, không có tên học sinh). PHT dựng thử một dashboard và gửi đường liên kết vào nhóm trao đổi của trường.

Hiệu trưởng đọc và hỏi:

- "Ngữ văn tuần T15 chỉ 63,5%? Tuần trước 81,7% mà." Thực ra lớp 7B chưa báo cáo, ô số lượt nộp để trống nhưng 30 lượt được giao vẫn nằm trong mẫu số.
- "Toán 81,3% hay 79,4%? Bảng tính của tổ ghi 79,4%." Dashboard lấy trung bình cột tỷ lệ tính sẵn, lớp 20 lượt bị tính nặng như lớp 40 lượt.
- "Sao phụ huynh lớp 6A cũng mở được?" Báo cáo đặt "bất kỳ ai có đường liên kết" và nguồn dữ liệu dùng quyền của chủ sở hữu.

Nếu dashboard sai mẫu số được dùng để họp, tổ Ngữ văn bị hiểu là "kém đi" trong khi chỉ thiếu một báo cáo. Nếu dùng để so sánh, xếp hạng giáo viên, hệ quả còn nặng hơn.

Bài đi qua ba lớp: **hiểu công nghệ** (dashboard đọc dữ liệu thế nào, chỉ số, phương diện, bộ lọc, quyền), **thao tác** trên Looker Studio và lựa chọn thay thế, **tạo sản phẩm**: "Dashboard" lượt nộp bài có mẫu số, lọc tuần/khối/môn, đúng quyền xem.

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** Dashboard không chứa dữ liệu; nó là **cửa sổ** nhìn vào một bảng dữ liệu (nguồn dữ liệu). Mỗi lần mở, công cụ đọc bảng, cộng, chia theo công thức đã đặt rồi vẽ biểu đồ. Sai công thức thì cửa sổ đẹp đến mấy cũng cho thấy cảnh sai.

Ẩn dụ: bảng tính là kho hàng, dashboard là bảng điện tử ở cổng kho. Bảng điện tử ghi "còn 80%" thì phải ghi rõ 80% của cái gì, và nếu một gian kho chưa kiểm kê, phải ghi "chưa kiểm kê" chứ không ghi "trống".

| Thuật ngữ | Nghĩa trong bài | Hay nhầm với |
|---|---|---|
| Nguồn dữ liệu (data source) | Kết nối tới bảng tính, có danh sách trường và quyền đọc | Bản sao dữ liệu nằm trong dashboard |
| Phương diện (dimension) | Trường để chia nhóm: tuần, khối, lớp, môn | Con số |
| Chỉ số (metric) | Con số được tính: tổng, đếm, tỷ lệ | Cột số bất kỳ trong bảng |
| Trường tính toán | Công thức mới, ví dụ SUM(so_luot_da_nop) / SUM(so_luot_duoc_giao) | Cột tỷ lệ gõ sẵn trong bảng |
| Mẫu số | Phần đem chia, phải ghi trên dashboard | "Tổng số lớp" cố định |
| Dữ liệu thiếu | Lớp-môn chưa báo cáo | Số 0 |
| Thông tin đăng nhập nguồn dữ liệu | Dashboard đọc bảng bằng quyền của ai (chủ sở hữu hay người xem) | Quyền chia sẻ báo cáo |

Ví dụ đúng: "Tỷ lệ lượt nộp T15: 81,1% (180/222 lượt, tính trên 7/8 lớp-môn đã báo cáo; chưa báo cáo: 7B Ngữ văn)".

Phản ví dụ: "Tỷ lệ nộp trung bình 81,9%" (trung bình 7 tỷ lệ của các lớp-môn đã báo cáo) hoặc "71,4%" (180/252, coi 7B Ngữ văn nộp 0), không ghi mẫu số.

## 3. Quan sát trực quan

Quan sát hình và trả lời: (a) con số lớn tính trên bao nhiêu lớp-môn? (b) bộ lọc nào loại dòng chưa báo cáo ra khỏi mẫu số? (c) cột lớp 6B cao hơn vì sao, và có nên kết luận "6B tốt nhất" không?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t08-fig1-t t08-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t08-fig1-t">Mockup trình chỉnh sửa dashboard, đánh số theo bước</title>
<desc id="t08-fig1-d">Thanh trên: số 1 Thêm dữ liệu, số 3 Thêm biểu đồ, số 5 Thêm chế độ kiểm soát, số 7 Chia sẻ. Hai hộp thả xuống: Tuần T15, Môn Tất cả. Thẻ điểm: 81,1 phần trăm, 180 trên 222 lượt, 7 trên 8 lớp-môn đã báo cáo. Thẻ thứ hai: chưa báo cáo 1, 7B Ngữ văn. Biểu đồ cột tỷ lệ lượt nộp T15 theo lớp: 6A 80,0 phần trăm, 6B 87,5 phần trăm, 7A 79,2 phần trăm, 7B 80,0 phần trăm chỉ có Toán. Bảng bên phải: số 4 Phương diện lop, Chỉ số ty_le_nop_dung; số 2 công thức SUM so_luot_da_nop chia SUM so_luot_duoc_giao; số 6 Bộ lọc trang_thai bằng da_bao_cao.</desc>
<style>.p{fill:#eef3f8;stroke:#1f3a5f}.c{fill:#fff;stroke:#1f3a5f}.g{fill:#e6f4f1;stroke:#0f766e}.w{fill:#fdecea;stroke:#a33}.t{font:12px system-ui,sans-serif;fill:#10233f}.b{font:600 12px system-ui,sans-serif;fill:#10233f}.k{font:700 26px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.o{fill:#b45309}.bar{fill:#1f3a5f}</style>
<rect x="5" y="5" width="710" height="290" rx="8" class="p"/>
<rect x="15" y="12" width="96" height="24" rx="5" class="c"/><text x="23" y="29" class="b">+ Thêm dữ liệu</text><circle cx="121" cy="24" r="10" class="o"/><text x="117" y="28" class="n">1</text>
<rect x="138" y="12" width="104" height="24" rx="5" class="c"/><text x="146" y="29" class="b">Thêm biểu đồ ▾</text><circle cx="252" cy="24" r="10" class="o"/><text x="248" y="28" class="n">3</text>
<rect x="268" y="12" width="140" height="24" rx="5" class="c"/><text x="276" y="29" class="b">Thêm chế độ kiểm soát</text><circle cx="418" cy="24" r="10" class="o"/><text x="414" y="28" class="n">5</text>
<rect x="626" y="12" width="64" height="24" rx="5" class="g"/><text x="638" y="29" class="b">Chia sẻ</text><circle cx="700" cy="24" r="10" class="o"/><text x="696" y="28" class="n">7</text>
<rect x="15" y="46" width="110" height="22" rx="4" class="c"/><text x="22" y="61" class="t">Tuần: T15 ▾</text>
<rect x="132" y="46" width="120" height="22" rx="4" class="c"/><text x="139" y="61" class="t">Môn: Tất cả ▾</text>
<rect x="15" y="76" width="200" height="80" rx="6" class="c"/><text x="25" y="94" class="t">Tỷ lệ lượt nộp</text><text x="25" y="124" class="k">81,1%</text><text x="25" y="146" class="t">180/222 lượt · 7/8 lớp-môn</text>
<rect x="225" y="76" width="200" height="80" rx="6" class="w"/><text x="235" y="94" class="t">Chưa báo cáo</text><text x="235" y="124" class="k">1</text><text x="235" y="146" class="t">7B Ngữ văn (không tính là 0)</text>
<rect x="15" y="164" width="410" height="122" rx="6" class="c"/>
<text x="25" y="180" class="b">Tỷ lệ lượt nộp T15 theo lớp (đã báo cáo)</text>
<line x1="40" y1="272" x2="410" y2="272" stroke="#334"/>
<rect x="60" y="192" width="50" height="80" class="bar"/><text x="62" y="188" class="t">80,0%</text><text x="76" y="284" class="t">6A</text>
<rect x="150" y="184.5" width="50" height="87.5" class="bar"/><text x="152" y="181" class="t">87,5%</text><text x="166" y="284" class="t">6B</text>
<rect x="240" y="192.8" width="50" height="79.2" class="bar"/><text x="242" y="189" class="t">79,2%</text><text x="256" y="284" class="t">7A</text>
<rect x="330" y="192" width="50" height="80" fill="#fff" stroke="#1f3a5f" stroke-width="2" stroke-dasharray="5 3"/><text x="332" y="188" class="t">80,0%*</text><text x="346" y="284" class="t">7B</text>
<rect x="438" y="46" width="266" height="240" rx="6" class="g"/>
<text x="448" y="66" class="b">Thiết lập biểu đồ</text><circle cx="690" cy="62" r="10" class="o"/><text x="686" y="66" class="n">4</text>
<text x="448" y="90" class="t">Phương diện: lop</text>
<text x="448" y="110" class="t">Chỉ số: ty_le_nop_dung (%)</text>
<rect x="446" y="122" width="250" height="44" rx="4" class="c"/>
<text x="452" y="140" class="t">SUM(so_luot_da_nop) /</text><text x="452" y="158" class="t">SUM(so_luot_duoc_giao)</text>
<circle cx="680" cy="144" r="10" class="o"/><text x="676" y="148" class="n">2</text>
<text x="448" y="190" class="b">Bộ lọc</text>
<rect x="446" y="198" width="250" height="26" rx="4" class="c"/><text x="452" y="215" class="t">Bao gồm trang_thai = da_bao_cao</text>
<circle cx="680" cy="211" r="10" class="o"/><text x="676" y="215" class="n">6</text>
<text x="448" y="248" class="t">* 7B: chỉ có Toán (24/30);</text>
<text x="448" y="266" class="t">Ngữ văn chưa báo cáo</text>
</svg>
<figcaption>Hình 1. Trình chỉnh sửa dashboard giản lược với chỉ số có mẫu số, bộ lọc dữ liệu thiếu và quyền chia sẻ; số 1–7 khớp với các bước ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập).</figcaption>
</figure>

Đáp án: (a) 7/8 lớp-môn, 222 lượt được giao; (b) bộ lọc ⑥ "trang_thai = da_bao_cao"; (c) 6B có ít lượt hơn (40 lượt cả hai môn); chênh vài phần trăm với nhóm nhỏ chưa đủ để kết luận, và dashboard này không dùng để xếp hạng lớp hay giáo viên.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bảng tính | Bảng tổng hợp (pivot), biểu đồ, bộ lọc trong Sheets/Excel | Có sẵn trong tài khoản công vụ | Có bản cài Excel dùng không mạng | Khó cho nhiều người xem cùng bộ lọc | Ít chỉ số, một người dùng |
| AI chat | Giải thích chỉ số, viết nhận xét từ bảng tổng hợp đã kiểm (không dán dữ liệu cá nhân) | Kiểm tra trang chính thức | Cần mạng | Có thể tính sai, bịa xu hướng | Cần lời văn cho báo cáo |
| AI Agent | Đọc CSV giả, dựng trang HTML dashboard chạy ngoại tuyến (cách làm ở bài T10) | Môi trường được phép | Cần cài đặt | Phải xem diff, kiểm từng con số | Cần dashboard không phụ thuộc tài khoản |
| Nền tảng: Looker Studio | Kết nối Sheets, chỉ số tính toán, bộ lọc, chia sẻ | Kiểm tra trang chính thức tại thời điểm dùng | Trình duyệt, tài khoản Google | Cần mạng; quyền chia sẻ dễ đặt sai | Trường dùng Google Workspace |
| Nền tảng: Power BI | Tương tự, hệ Microsoft | Kiểm tra trang chính thức (chia sẻ có thể cần giấy phép) | Bản máy tính chạy trên Windows; dịch vụ web | Cài đặt, giấy phép | Trường dùng Microsoft 365 |
| Lab L09 trong website | Lọc cấp/khối/lớp/môn, chỉ số có mẫu số, bảng hành động | Miễn phí | Mọi trình duyệt, dữ liệu giả | Không nối dữ liệu thật | Tập huấn, luyện đọc dashboard |

Khác biệt giao diện chính giữa Looker Studio và Power BI: Looker Studio làm toàn bộ trên web, tạo chỉ số bằng "trường được tính toán"; Power BI thường dựng trên ứng dụng máy tính rồi xuất bản lên dịch vụ web, chỉ số viết bằng biểu thức riêng (DAX). Cả hai đều có khái niệm phương diện/chỉ số và bộ lọc; tên nút khác nhau.

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Mọi hệ điều hành có Chrome, Edge, Firefox, Safari bản mới; nên dùng máy tính, màn hình rộng khi dựng |
| Tài khoản cần có | Tài khoản Google (công vụ nếu trường dùng Google Workspace; quản trị viên có thể tắt Looker Studio). Người xem cần tài khoản trong tổ chức nếu giới hạn chia sẻ |
| Miễn phí/trả phí | Kiểm tra trang chính thức tại thời điểm dùng (có bản trả phí khác bản thường) |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên nút dưới đây theo hiểu biết chung về giao diện tiếng Việt; chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 0. Chuẩn bị bảng tính.** Tạo Google Trang tính mới → **Tệp → Nhập → Tải lên** tệp CSV `t08-nop-bai-truc-tuyen-demo.csv` → **Thay thế trang tính**. Kiểm: 16 dòng dữ liệu, dòng 1 là tiêu đề, ô `so_luot_da_nop` của 7B Ngữ văn T15 **để trống** (không gõ 0).
- Lỗi thường gặp: cột `ty_le_nop_tinh_san` căn trái (dấu chấm thập phân bị hiểu là chữ khi bảng tính đặt ngôn ngữ Việt Nam). Bài này không dùng cột đó; để nguyên, không sửa tay.

**Bước 1. Thêm dữ liệu (①).** Mở Looker Studio → **Tạo → Báo cáo** → chọn trình kết nối **Google Trang tính** → chọn bảng tính, trang tính → giữ **Sử dụng hàng đầu tiên làm tiêu đề** → **Thêm**.
- Kết quả: bảng mẫu tự hiện trên trang với vài trường.
- Lỗi thường gặp: chọn nhầm bảng tính thật của trường. Cách sửa: đặt tên bảng tập huấn bắt đầu bằng "DEMO_".

**Bước 2. Kiểm trường và tạo chỉ số tính toán (②).** Mở **Tài nguyên → Quản lý nguồn dữ liệu đã thêm → Chỉnh sửa**. Đặt `so_luot_duoc_giao`, `so_luot_da_nop` là **Số**, tổng hợp **Tổng**. Bấm **Thêm trường**, đặt tên `ty_le_nop_dung`, công thức:

```
SUM(so_luot_da_nop) / SUM(so_luot_duoc_giao)
```

Định dạng **Phần trăm**. Không dùng `AVG(ty_le_nop_tinh_san)`.
- Kết quả: trường mới có biểu tượng chỉ số.
- Lỗi thường gặp: công thức báo lỗi vì tên trường có dấu cách hoặc dấu tiếng Việt. Cách sửa: dùng đúng tên cột không dấu như trong CSV.

**Bước 3. Thêm biểu đồ (③).** **Thêm biểu đồ → Thẻ điểm**: chỉ số `ty_le_nop_dung`. Thêm Thẻ điểm thứ hai: chỉ số **Số bản ghi** (Record Count). Thêm **Biểu đồ cột**: phương diện `lop`. Thêm **Bảng**: phương diện `lop`, `mon`; chỉ số `so_luot_da_nop`, `so_luot_duoc_giao`, `ty_le_nop_dung`.

**Bước 4. Chọn phương diện, chỉ số (④).** Bấm từng biểu đồ, xem bảng **Thiết lập** bên phải. Kiểm: biểu đồ cột có phương diện `lop`, chỉ số `ty_le_nop_dung`.
- Lỗi thường gặp: kéo `so_luot_da_nop` vào làm chỉ số chính, cột chỉ là số lượt, lớp đông luôn cao hơn. Cách sửa: dùng chỉ số tỷ lệ.

**Bước 5. Thêm bộ lọc cho người xem (⑤).** **Thêm chế độ kiểm soát → Danh sách thả xuống**, trường `tuan`; lặp lại cho `khoi`, `mon`. Đặt giá trị mặc định tuần T15.
- Kết quả: chọn Môn = Toán, cả thẻ điểm và biểu đồ đổi theo.

**Bước 6. Xử lý dữ liệu thiếu (⑥).** Với thẻ điểm tỷ lệ, biểu đồ cột, bảng: trong **Thiết lập → Bộ lọc → Thêm bộ lọc**: **Bao gồm** `trang_thai` **Bằng** `da_bao_cao`. Với thẻ điểm "Số bản ghi" và một bảng nhỏ liệt kê `lop`, `mon`: bộ lọc **Bao gồm** `trang_thai` **Bằng** `chua_bao_cao`, đặt tên "Chưa báo cáo". Thêm hộp văn bản: "Tỷ lệ = tổng lượt đã nộp / tổng lượt được giao, chỉ tính lớp-môn đã báo cáo. Dữ liệu giả lập."
- Kết quả: Ngữ văn T15 hiện 83,3%; thẻ "Chưa báo cáo" hiện 1.
- Lỗi thường gặp: chỉ lọc ở thẻ điểm, quên biểu đồ cột. Cách sửa: kiểm lại ca 3 ở mục 7 trên từng biểu đồ.

**Bước 7. Đặt quyền (⑦).** Trong trình chỉnh sửa nguồn dữ liệu, xem **Thông tin đăng nhập**: chế độ chủ sở hữu cho phép người được chia sẻ báo cáo thấy dữ liệu qua quyền của chủ sở hữu; chế độ người xem buộc mỗi người phải có quyền mở bảng tính. Bấm **Chia sẻ**: chỉ thêm người hoặc nhóm trong tổ chức, quyền **Người xem**; không chọn "bất kỳ ai có đường liên kết", không dùng tính năng công khai trên web.
- Kiểm: mở đường liên kết bằng trình duyệt ẩn danh hoặc tài khoản ngoài tổ chức, phải bị từ chối.
- Lỗi thường gặp: cho TTCM quyền **Người chỉnh sửa** báo cáo. Cách sửa: chỉ người dựng sửa; người khác xem.

**Bước 8. Kiểm thử và duyệt.** Chạy 7 ca ở mục 7, ghi vào phiếu `tpl-t08-phieu-thiet-ke-dashboard`. PHT phụ trách duyệt rồi mới gửi đường liên kết qua kênh nội bộ.

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: Dashboard.**

Đầu vào: `ds-t08-nop-bai-truc-tuyen` (CSV UTF-8, 16 dòng giả lập), phiếu `tpl-t08-phieu-thiet-ke-dashboard`, Lab L09.

1. Khởi động bằng **Lab L09**: bấm **Nạp dữ liệu mẫu**, chọn cấp, khối, lớp, môn; đọc chỉ số có mẫu số và bấm **Đặt lại bộ lọc**. Ghi một câu "mẫu số của chỉ số này là gì".
2. Điền mục 1–3 của phiếu thiết kế trước khi mở Looker Studio: câu hỏi quản trị, định nghĩa chỉ số, bộ lọc.
3. Làm Bước 0–7 với tệp CSV giả.
4. Thử lỗi có chủ đích: tạm xóa bộ lọc ở Bước 6, ghi con số Ngữ văn T15 (63,5%), rồi đặt lại (83,3%).
5. Thử lỗi thứ hai: tạo tạm chỉ số `AVG(ty_le_nop_tinh_san)`, so với `ty_le_nop_dung` khi lọc Toán T15 (81,3% so với 79,4%), rồi xóa chỉ số tạm.
6. Điền ca kiểm thử vào phiếu; nhờ một đồng nghiệp mở bằng tài khoản ngoài để thử quyền.

Không có tài khoản Google: làm toàn bộ phần đọc chỉ số trên Lab L09 và dựng biểu đồ bằng bảng tính (bài T02).

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng: thẻ điểm "81,1% (180/222 lượt · 7/8 lớp-môn)", thẻ "Chưa báo cáo: 1 – 7B Ngữ văn", biểu đồ cột theo lớp, ba bộ lọc, hộp ghi công thức và "dữ liệu giả lập", chia sẻ trong tổ chức với quyền xem.

Checklist:

- [ ] Chỉ số tỷ lệ là SUM/SUM, không phải trung bình cột tỷ lệ.
- [ ] Dòng chưa báo cáo không nằm trong mẫu số; có thẻ liệt kê lớp-môn thiếu.
- [ ] Mọi tỷ lệ trên dashboard có ghi "x/y".
- [ ] Không có tên học sinh, mã định danh, số điện thoại trong nguồn dữ liệu.
- [ ] Đã xem thông tin đăng nhập nguồn dữ liệu; chia sẻ trong tổ chức, quyền xem.
- [ ] Đã thử mở bằng tài khoản ngoài: bị từ chối.

Ca kiểm thử (đọc trên dashboard, so với kết quả đúng):

| Ca | Bộ lọc | Kết quả đúng |
|---|---|---|
| 1 | T15, tất cả | 180/222 = 81,1%; chưa báo cáo 1 (7B Ngữ văn) |
| 2 | T15, Toán | 100/126 = 79,4% (sai nếu thấy 81,3%) |
| 3 | T15, Ngữ văn | 80/96 = 83,3% (sai nếu thấy 63,5%) |
| 4 | T15, khối 6, Toán | 49/60 = 81,7% |
| 5 | T14, Toán | 97/126 = 77,0% |
| 6 | T14, Ngữ văn | 103/126 = 81,7% |
| 7 | T15, biểu đồ cột theo lớp | 6A 80,0%; 6B 87,5%; 7A 79,2%; 7B 80,0% (chỉ Toán) |

Cách phát hiện sai nhanh: chọn tuần T15 rồi bỏ chọn môn; nếu tỷ lệ chung là 71,4% thì dòng chưa báo cáo đang bị tính như 0; nếu là 81,9% thì đang lấy trung bình tỷ lệ.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tổ muốn thêm chỉ số "tỷ lệ bài được phản hồi trong 3 ngày". Trước khi thêm, điền một dòng mới ở mục 2 của phiếu: công thức, mẫu số, loại trừ. Không có mạng trong buổi họp: xuất dashboard thành PDF trước (menu tải xuống của báo cáo) và in; hoặc dùng bảng tính có biểu đồ trên máy.

### Mầm non
Dashboard nội bộ cho ban giám hiệu: tỷ lệ nhóm/lớp đã cập nhật kế hoạch tuần, tỷ lệ suất ăn đã chốt đúng hạn. Không đưa thông tin sức khỏe, cân nặng của từng trẻ lên dashboard chia sẻ.

### Tiểu học
Theo dõi tiến độ theo khối 1–5 (ví dụ tỷ lệ lớp đã cập nhật nhận xét định kỳ). Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; dashboard chỉ theo dõi tiến độ công việc, không hiển thị nhận xét từng học sinh.

### THCS
Như ví dụ của bài. Thêm bộ lọc môn; luôn kèm thẻ "chưa báo cáo". Không dùng dashboard để xếp hạng giáo viên.

### THPT
Có thể theo dõi tiến độ tổ chức ôn tập theo khối. Đánh giá theo TT 22/2021 đã được TT 89/2026 sửa đổi; không đưa ngưỡng xếp loại lên dashboard, không dùng tỷ lệ riêng lẻ để khen thưởng.

**Phương án ngoại tuyến và bản in:** Lab L09 chạy trong trình duyệt với dữ liệu giả; phiếu thiết kế dashboard in A4; bảng tính có biểu đồ lưu trên máy; bản PDF của dashboard để họp không cần mạng.

**Cảnh báo pháp lý:** chỉ đưa vào nguồn dữ liệu những trường cần cho mục đích theo dõi (nguyên tắc xử lý dữ liệu, Luật 91/2025, Điều 3); phân quyền, giới hạn truy cập (NĐ 356/2025, Điều 4 khoản 2). Chỉ thị 37/CT-TTg yêu cầu không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng; dashboard là công cụ rà soát, không phải bảng thi đua. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân): số chỉ số trên dashboard có ghi mẫu số / tổng số chỉ số; số ca kiểm thử đạt trước khi chia sẻ; thời gian chuẩn bị số liệu họp giao ban (baseline: 2 tuần trước khi dùng dashboard); số lần phải đính chính số liệu sau họp.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT hướng dẫn TTCM:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu hai con số 63,5% và 83,3% cho cùng một tuần | "Con số nào đúng? Thiếu thông tin gì để biết?" |
| 5–12 | Lab L09: nạp mẫu, lọc, đọc mẫu số | "Mẫu số của chỉ số này là gì?" |
| 12–20 | Tính tay ca 2: trung bình tỷ lệ và tổng/tổng | "Vì sao lớp 20 lượt làm lệch trung bình?" |
| 20–35 | Theo cặp: Bước 1–6 trên Looker Studio với CSV giả | "Bộ lọc nào đưa 7B ra khỏi mẫu số?" |
| 35–42 | Bước 7: xem thông tin đăng nhập, chia sẻ, thử mở bằng tài khoản ngoài | "Chế độ chủ sở hữu nghĩa là gì?" |
| 42–45 | Chốt: dashboard không dùng để xếp hạng | "Câu hỏi quản trị dashboard này trả lời là gì?" |

Hoạt động đồng đẳng: hai người đổi dashboard, mỗi người chạy 7 ca kiểm thử trên dashboard của bạn. Hỗ trợ 1:1: với người chưa dùng Looker Studio, làm trước toàn bộ trên Lab L09 và bảng tính, chỉ chuyển sang công cụ khi đã nói được "mẫu số là gì".

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0–3) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P6**: phiếu thiết kế dashboard đã điền 7 ca kiểm thử, ảnh chụp dashboard với dữ liệu giả, ảnh cài đặt chia sẻ (che địa chỉ email).

Hành động tiếp theo: trong 30 ngày, chọn một báo cáo tuần đang cộng tay và chuyển thành dashboard có mẫu số; giữ thẻ "chưa báo cáo" ở mọi trang.
