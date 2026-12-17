---
id: kit-k28-nang-cao
kind: kit
code: K28
title: Bảng tính có dữ liệu sai – phát hiện lỗi, giữ bản gốc, không tự đoán giá trị thiếu
summary: Học sinh lớp 8 nhận bảng tính thu gom giấy vụn (dữ liệu hư cấu) có 8 dòng cần xem lại (7 loại lỗi). Kit hướng dẫn GV tổ chức tiết 45 phút để học sinh dùng hàm kiểm tra, định dạng có điều kiện và nhật ký sửa, tách lỗi sửa chắc chắn với lỗi phải hỏi lại, rồi báo cáo tổng số trung thực.
levels: [THCS]
grades: ["8"]
subject: Tin học
topic: Kiểm tra và làm sạch dữ liệu trong bảng tính trước khi tính toán
pedagogicalProblem: Học sinh tin ngay con số hàm SUM trả về, không thấy ô trống, ô chữ, dòng trùng hay giá trị bất thường; khi phát hiện thiếu thì tự điền số cho "đẹp" thay vì đánh dấu và hỏi người có dữ liệu.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh phát hiện đủ 8 dòng cần xem lại (7 loại lỗi) trong bảng 12 dòng bằng cột kiểm tra (LEN, TRIM, ISNUMBER, COUNTIF) và định dạng có điều kiện
  - Học sinh phân loại đúng lỗi sửa chắc chắn (khoảng trắng, định dạng ngày, số ghi kèm đơn vị) và lỗi chờ xác minh (thiếu, bất thường, trùng, mã lạ)
  - Học sinh viết câu báo cáo có tổng đã xác nhận 81,5 kg kèm số dòng chờ xác minh, không điền giá trị đoán
prerequisites:
  - Học sinh đã biết nhập công thức, sao chép công thức, dùng hàm SUM trong bảng tính
  - GV có bảng tính (Excel, Google Sheets hoặc phần mềm tương đương) hoặc bản in bảng dữ liệu trong mục 6
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L05]
promptIds: [p-k28-nc]
resourceIds: [ds-hs-demo-loi]
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Tin học (cấp THCS)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
  - id: tt22-2021
    article: Đánh giá học sinh THCS, đọc cùng TT 89/2026
  - id: luat91-2025
    article: Điều 3 – nguyên tắc bảo vệ dữ liệu cá nhân
keywords: [bảng tính, dữ liệu sai, làm sạch dữ liệu, kiểm tra dữ liệu, TRIM, COUNTIF, ISNUMBER, định dạng có điều kiện, xác thực dữ liệu, tin học lớp 8, giá trị thiếu, dòng trùng, Lab L05]
assessment:
  rubric:
    - criterion: Phát hiện lỗi bằng công cụ bảng tính
      levels:
        - Chỉ nhìn bằng mắt, bỏ sót quá nửa số lỗi
        - Tìm được lỗi dễ thấy (ô trống, 95) nhưng không dùng hàm kiểm tra
        - Dùng cột kiểm tra và định dạng có điều kiện, tìm đủ 8 dòng cần xem lại
        - Như mức 2 và đề xuất quy tắc xác thực dữ liệu để lỗi không lặp lại
    - criterion: Xử lý lỗi đúng nguyên tắc
      levels:
        - Xóa dòng hoặc điền số đoán vào ô thiếu, không giữ bản gốc
        - Giữ bản gốc nhưng sửa cả lỗi cần xác minh
        - Chỉ sửa lỗi chắc chắn, đánh dấu chờ xác minh, ghi nhật ký
        - Như mức 2 và viết được câu hỏi xác minh cụ thể gửi người cân
    - criterion: Báo cáo trung thực
      levels:
        - Báo cáo 181,5 kg từ SUM hoặc kết luận 8B dẫn đầu
        - Báo cáo tổng khác nhưng không giải thích
        - Báo cáo 81,5 kg đã xác nhận và nêu 4 dòng chờ xác minh
        - Như mức 2 và nêu tổng theo lớp, giải thích chênh lệch 100 kg
  questions:
    - q: Ô khối lượng của 8D ngày 02/12/2026 bị trống. Cách xử lý đúng là gì?
      options:
        - Điền 0 vì không có số
        - Điền trung bình của các lớp khác cho đủ
        - Đánh dấu chờ xác minh, hỏi người cân, chưa tính vào tổng đã xác nhận
      answer: 2
      explain: Ô trống không có nghĩa là 0 kg. Điền trung bình là tạo ra số không ai đo. Chỉ người cân mới biết giá trị đúng.
    - q: SUM cột khối lượng ra 181,5 kg, tổng đã xác nhận là 81,5 kg. Chênh 100 kg do đâu?
      options:
        - Do SUM tính sai
        - Do 3 dòng chờ xác minh có số (95; 8,5 trùng; 6,5 của 8E) cộng 110 kg, trừ 10 kg của ô "10 kg" mà SUM bỏ qua vì là chữ
        - Do khoảng trắng trong mã lớp làm tăng tổng
      answer: 1
      explain: SUM cộng mọi ô là số, kể cả số đáng ngờ, và bỏ qua ô chữ. 110 − 10 = 100 kg. Khoảng trắng không đổi tổng chung nhưng làm sai tổng theo lớp.
    - q: Ô ghi "10 kg" (chữ). Sửa thành số 10 có được không?
      options:
        - Được, vì giá trị đã ghi rõ, chỉ đổi kiểu dữ liệu; phải ghi nhật ký trước/sau
        - Không được sửa bất cứ ô nào
        - Được, và sửa luôn 95 thành 9,5 cho hợp lý
      answer: 0
      explain: Đổi "10 kg" thành 10 không thay đổi thông tin. Đổi 95 thành 9,5 là đoán, phải hỏi người cân.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tin học THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Khối 8 của **Trường Minh Họa** (trường giả lập) có bốn lớp 8A–8D tham gia thu gom giấy vụn trong ba đợt. GV A và GV B ghi số cân vào một bảng tính chung. Lớp 8A (mã `HS_DEMO_01`–`HS_DEMO_32`) được giao tổng hợp để báo cáo trước toàn trường.

Nhóm `HS_DEMO_05` gõ `=SUM(D2:D13)` và được 181,5 kg. Nhóm này dùng thêm SUMIF theo lớp và kết luận "8B dẫn đầu với 104 kg". Một nhóm khác thấy ô trống của 8D nên điền 9,6 kg, "lấy trung bình cho công bằng".

Thực tế bảng có 8/12 dòng cần xem lại (dữ liệu giả lập, chi tiết ở mục 6): mã lớp thừa khoảng trắng, ô trống, số 95 kg khác hẳn các đợt khác, hai dòng giống hệt nhau, ngày ghi kiểu khác, ô "10 kg" là chữ và mã lớp 8E không có trong khối. Nếu tin ngay kết quả SUM, trường sẽ khen nhầm lớp, còn 9,6 kg là số không ai cân.

## 2. Hiểu bản chất

**Dữ liệu sai** là dữ liệu không đúng kiểu, không đúng định dạng, thiếu, trùng hoặc vô lý so với thực tế. Bảng tính chỉ tính đúng trên dữ liệu đúng: hàm SUM cộng mọi ô là số, kể cả số nhập nhầm, và lặng lẽ bỏ qua ô chứa chữ. **Làm sạch dữ liệu** gồm ba việc: phát hiện, phân loại, xử lý có ghi lại. Có hai loại lỗi:

- **Lỗi sửa chắc chắn**: thông tin đúng đã có, chỉ sai hình thức. Ví dụ "8C " thừa khoảng trắng, "2026-12-09" thay cho "09/12/2026", "10 kg" thay cho số 10.
- **Lỗi chờ xác minh**: không thể biết giá trị đúng nếu không hỏi người có dữ liệu. Ví dụ ô trống, 95 kg, hai dòng trùng, mã 8E.

Ẩn dụ: sổ cân hàng ở chợ. Chữ xấu thì chép lại cho rõ; dòng bỏ trống thì không được tự ghi số, phải hỏi người bán.

Ví dụ đúng: đổi "10 kg" thành 10, ghi nhật ký "dòng 11, trước: '10 kg', sau: 10, lý do: đổi kiểu chữ sang số". Phản ví dụ: xóa dòng 8 vì "trùng dòng 7". Có thể 8C nộp hai bao cùng nặng 8,5 kg trong một ngày; xóa đi là mất dữ liệu thật. Sửa 95 thành 9,5 "cho hợp lý" cũng là đoán; chỉ GV A biết.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Ô trống | Chưa có dữ liệu | Số 0 |
| Giá trị bất thường | Khác xa phần còn lại, cần hỏi | Giá trị chắc chắn sai |
| Dòng trùng | Hai dòng giống hệt, cần xác minh | Lỗi phải xóa ngay |
| Ô chữ trông như số | "10 kg" là văn bản, hàm số bỏ qua | Ô số 10 |
| Xác thực dữ liệu | Quy tắc chặn nhập sai từ đầu | Sửa dữ liệu sau khi nhập |

**Yêu cầu cần đạt** bài hướng tới: sử dụng được bảng tính để kiểm tra, xử lý và tính toán trên dữ liệu; nhận biết dữ liệu không hợp lệ và trình bày kết quả trung thực. Đây là cách diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Tin học lớp 8 (hoặc lớp 9 nếu dùng thêm hàm điều kiện) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và sách giáo khoa trường đang dùng; bài không gán mã yêu cầu cần đạt.

Khung 4C của tiết học:

| Bước | Nội dung | Minh chứng học sinh hiểu |
|---|---|---|
| Context – Bối cảnh | Hai báo cáo "8B dẫn đầu 104 kg" và "điền 9,6 kg cho đủ" | Học sinh nêu báo cáo dùng để làm gì |
| Challenge – Thử thách | "Có tin được 181,5 kg không? Tìm bằng chứng trong bảng" | Mỗi nhóm khoanh ít nhất 3 dòng nghi ngờ |
| Concept – Khái niệm | Cột kiểm tra bằng hàm, phân loại sửa chắc chắn / chờ xác minh, nhật ký | Bảng phân loại 8 dòng đúng |
| Conclusion – Kết luận | Báo cáo 81,5 kg đã xác nhận và 4 dòng chờ xác minh; đề xuất quy tắc nhập | Câu báo cáo và một quy tắc xác thực dữ liệu |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy thói quen "kiểm trước, tính sau, không bịa số", không chỉ dạy hàm. Dấu hiệu GV làm đúng: học sinh làm trên bản sao, bản gốc giữ nguyên; có nhật ký sửa; báo cáo cuối ghi rõ phần chờ xác minh; GV khen nhóm phát hiện lỗi chứ không khen nhóm có tổng "đẹp". Dấu hiệu chưa đúng: GV cho xóa dòng lỗi, cho điền trung bình, hoặc dùng AI "sửa giúp" bảng.

Ba câu hỏi trao đổi với GV sau giờ dự:

1. "Nhóm nào định điền số vào ô trống, và thầy cô xử lý thế nào?"
2. "Bản gốc của bảng còn nguyên không, xem ở đâu?"
3. "Học sinh đề xuất quy tắc nhập nào để lần sau không lặp lỗi?"

## 3. Quan sát trực quan

Quan sát: những dòng nền cam có ký hiệu ⚠ thuộc loại lỗi nào? Dòng nào chỉ sai hình thức, dòng nào phải hỏi người cân? Cột "Kiểm tra" do công thức tạo ra, không phải học sinh gõ tay.

<figure class="visual">
<svg viewBox="0 0 720 360" role="img" aria-labelledby="k28nc-fig1-t k28nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k28nc-fig1-t">Bảng tính thu gom giấy vụn có 8 dòng bị đánh dấu</title>
  <desc id="k28nc-fig1-d">Mockup bảng tính 12 dòng dữ liệu giả lập. Bốn dòng hợp lệ (1, 2, 5, 10). Tám dòng cảnh báo: dòng 3 khoảng trắng thừa, dòng 4 thiếu khối lượng, dòng 6 giá trị 95 bất thường, dòng 7 và 8 trùng nhau, dòng 9 ngày khác định dạng, dòng 11 ghi chữ 10 kg, dòng 12 mã lớp 8E không có.</desc>
  <style>.k28nc-h{font:700 13px system-ui,sans-serif;fill:#fff}.k28nc-t{font:13px system-ui,sans-serif;fill:#10233f}.k28nc-w{font:700 13px system-ui,sans-serif;fill:#7a2b00}.k28nc-g{stroke:#9aa7b8;stroke-width:1}</style>
  <rect x="30" y="10" width="660" height="26" fill="#1f3a5f"/>
  <text x="40" y="28" class="k28nc-h">Dòng</text>
  <text x="110" y="28" class="k28nc-h">Mã lớp</text>
  <text x="200" y="28" class="k28nc-h">Ngày nộp</text>
  <text x="330" y="28" class="k28nc-h">Khối lượng (kg)</text>
  <text x="450" y="28" class="k28nc-h">Kiểm tra</text>
  <line x1="30" y1="60" x2="690" y2="60" class="k28nc-g"/>
  <text x="40" y="53" class="k28nc-t">1</text><text x="110" y="53" class="k28nc-t">8A</text><text x="200" y="53" class="k28nc-t">02/12/2026</text><text x="330" y="53" class="k28nc-t">12,5</text><text x="450" y="53" class="k28nc-t">✓</text>
  <line x1="30" y1="84" x2="690" y2="84" class="k28nc-g"/>
  <text x="40" y="77" class="k28nc-t">2</text><text x="110" y="77" class="k28nc-t">8B</text><text x="200" y="77" class="k28nc-t">02/12/2026</text><text x="330" y="77" class="k28nc-t">9,0</text><text x="450" y="77" class="k28nc-t">✓</text>
  <rect x="30" y="84" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="108" x2="690" y2="108" class="k28nc-g"/>
  <text x="40" y="101" class="k28nc-t">3</text><text x="110" y="101" class="k28nc-t">"8C␣"</text><text x="200" y="101" class="k28nc-t">02/12/2026</text><text x="330" y="101" class="k28nc-t">11,0</text><text x="450" y="101" class="k28nc-w">⚠ khoảng trắng thừa</text>
  <rect x="30" y="108" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="132" x2="690" y2="132" class="k28nc-g"/>
  <text x="40" y="125" class="k28nc-t">4</text><text x="110" y="125" class="k28nc-t">8D</text><text x="200" y="125" class="k28nc-t">02/12/2026</text><text x="330" y="125" class="k28nc-t">(trống)</text><text x="450" y="125" class="k28nc-w">⚠ thiếu số liệu</text>
  <line x1="30" y1="156" x2="690" y2="156" class="k28nc-g"/>
  <text x="40" y="149" class="k28nc-t">5</text><text x="110" y="149" class="k28nc-t">8A</text><text x="200" y="149" class="k28nc-t">09/12/2026</text><text x="330" y="149" class="k28nc-t">10,5</text><text x="450" y="149" class="k28nc-t">✓</text>
  <rect x="30" y="156" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="180" x2="690" y2="180" class="k28nc-g"/>
  <text x="40" y="173" class="k28nc-t">6</text><text x="110" y="173" class="k28nc-t">8B</text><text x="200" y="173" class="k28nc-t">09/12/2026</text><text x="330" y="173" class="k28nc-t">95</text><text x="450" y="173" class="k28nc-w">⚠ bất thường</text>
  <rect x="30" y="180" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="204" x2="690" y2="204" class="k28nc-g"/>
  <text x="40" y="197" class="k28nc-t">7</text><text x="110" y="197" class="k28nc-t">8C</text><text x="200" y="197" class="k28nc-t">09/12/2026</text><text x="330" y="197" class="k28nc-t">8,5</text><text x="450" y="197" class="k28nc-w">⚠ trùng dòng 8</text>
  <rect x="30" y="204" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="228" x2="690" y2="228" class="k28nc-g"/>
  <text x="40" y="221" class="k28nc-t">8</text><text x="110" y="221" class="k28nc-t">8C</text><text x="200" y="221" class="k28nc-t">09/12/2026</text><text x="330" y="221" class="k28nc-t">8,5</text><text x="450" y="221" class="k28nc-w">⚠ trùng dòng 7</text>
  <rect x="30" y="228" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="252" x2="690" y2="252" class="k28nc-g"/>
  <text x="40" y="245" class="k28nc-t">9</text><text x="110" y="245" class="k28nc-t">8D</text><text x="200" y="245" class="k28nc-t">2026-12-09</text><text x="330" y="245" class="k28nc-t">7,0</text><text x="450" y="245" class="k28nc-w">⚠ sai định dạng ngày</text>
  <line x1="30" y1="276" x2="690" y2="276" class="k28nc-g"/>
  <text x="40" y="269" class="k28nc-t">10</text><text x="110" y="269" class="k28nc-t">8A</text><text x="200" y="269" class="k28nc-t">16/12/2026</text><text x="330" y="269" class="k28nc-t">13,0</text><text x="450" y="269" class="k28nc-t">✓</text>
  <rect x="30" y="276" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="300" x2="690" y2="300" class="k28nc-g"/>
  <text x="40" y="293" class="k28nc-t">11</text><text x="110" y="293" class="k28nc-t">8B</text><text x="200" y="293" class="k28nc-t">16/12/2026</text><text x="330" y="293" class="k28nc-t">10 kg</text><text x="450" y="293" class="k28nc-w">⚠ chữ, không phải số</text>
  <rect x="30" y="300" width="660" height="24" fill="#fff4e0"/>
  <line x1="30" y1="324" x2="690" y2="324" class="k28nc-g"/>
  <text x="40" y="317" class="k28nc-t">12</text><text x="110" y="317" class="k28nc-t">8E</text><text x="200" y="317" class="k28nc-t">16/12/2026</text><text x="330" y="317" class="k28nc-t">6,5</text><text x="450" y="317" class="k28nc-w">⚠ mã lớp không có</text>
  <rect x="30" y="10" width="660" height="314" fill="none" stroke="#10233f" stroke-width="1.5"/>
  <text x="30" y="346" class="k28nc-t">Mockup minh họa, không phải ảnh chụp màn hình. ⚠ nền cam: cần xác minh; ✓: hợp lệ.</text>
</svg>
<figcaption>Hình 1. Bảng thu gom giấy vụn khối 8 sau khi thêm cột kiểm tra (mockup minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Ký hiệu ⚠ / ✓ kèm chữ nên in đen trắng vẫn đọc được. GV hỏi: "Nếu chỉ nhìn cột khối lượng, em có thấy lỗi dòng 3 và dòng 12 không?". Hai lỗi này không nằm ở cột khối lượng nhưng làm sai tổng theo lớp.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bảng tính + hàm kiểm tra | Cột LEN/TRIM, ISNUMBER, COUNTIF, định dạng có điều kiện, nhật ký | Phần mềm có sẵn ở phòng máy | Cần thời gian lập cột kiểm tra | **Mặc định** |
| AI chat (cho GV) | Gợi ý thêm loại lỗi, câu hỏi bằng prompt `p-k28-nc` | Tùy dịch vụ, kiểm tra trang chính thức | Hay "đề xuất điền giá trị hợp lý" | GV chuẩn bị thêm bảng luyện tập |
| AI Agent | Tạo nhiều bảng giả có lỗi cài sẵn | Cần môi trường Agent được phép | Phải kiểm đủ lỗi, không dùng dữ liệu thật | Tổ cần đề luyện nhiều phiên bản |
| Nền tảng sẵn có: Lab L05 | GV trình diễn nguyên tắc: bản gốc song song, chỉ tự TRIM, không đoán, xuất log | Trình duyệt, chạy cục bộ | Dữ liệu mẫu là danh sách HS_DEMO, không phải bảng giấy vụn | Mở đầu cho GV hoặc tổ chuyên môn |

Học sinh không dùng AI để sửa bảng; không đưa dữ liệu thật có thông tin cá nhân vào AI (nguyên tắc tại Điều 3 Luật 91/2025/QH15).

## 5. Cầm tay chỉ việc

Tên menu ghi theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Tùy cài đặt ngôn ngữ, dấu ngăn đối số trong hàm là `,` hoặc `;`.

**Bước 1. Chuẩn bị (trước tiết).** Nhập 12 dòng ở mục 6 vào trang tính tên `Goc`, cột A Dòng, B Mã lớp, C Ngày nộp (nhập dạng văn bản), D Khối lượng, E Người cân. Ở dòng 3 gõ "8C" kèm một dấu cách. In bảng cho phương án không máy. Lỗi thường gặp: phần mềm tự đổi "2026-12-09" thành ngày; định dạng cột C là văn bản trước khi gõ.

**Bước 2. Giữ bản gốc.** Nhân bản trang `Goc` thành `Lam_sach`, khóa hoặc ẩn `Goc`. Chỉ làm việc trên `Lam_sach`. Kết quả: hai trang, bản gốc không đổi.

**Bước 3. Thêm cột kiểm tra** (từ cột F, chép công thức xuống dòng 13):
- F – thừa khoảng trắng: `=LEN(B2)<>LEN(TRIM(B2))` → TRUE ở dòng 3.
- G – không phải số: `=NOT(ISNUMBER(D2))` → TRUE ở dòng 4 (trống) và dòng 11 ("10 kg").
- H – khóa trùng: `=TRIM(B2)&"|"&C2&"|"&D2`; I – trùng: `=COUNTIF($H$2:$H$13,H2)>1` → TRUE ở dòng 7 và 8.
- J – mã lớp lạ: `=ISNA(MATCH(TRIM(B2),{"8A","8B","8C","8D"},0))` → TRUE ở dòng 12. Nếu phần mềm không nhận mảng trong ngoặc nhọn, ghi danh sách lớp ra vùng riêng và thay mảng bằng vùng đó.
- K – bất thường: `=AND(ISNUMBER(D2),D2>30)` → TRUE ở dòng 6. Ngưỡng 30 kg/lớp/đợt là giả thiết lớp thống nhất cho bài này, không phải quy định.
- Ngày khác định dạng: lọc cột C, dòng 9 hiện riêng giá trị "2026-12-09".
Lỗi thường gặp: quên dấu `$` nên COUNTIF đếm sai vùng khi chép xuống.

**Bước 4. Tô màu bằng định dạng có điều kiện.** Chọn vùng A2:E13, tạo quy tắc theo công thức `=OR($F2,$G2,$I2,$J2,$K2)`, chọn nền nhạt và **chữ đậm** để không chỉ dựa vào màu. Kết quả: 7 dòng được tô; dòng 9 đánh dấu tay sau khi lọc, đủ 8 dòng.

**Bước 5. Sửa lỗi chắc chắn và ghi nhật ký.** Dòng 3: thay bằng "8C". Dòng 9: "09/12/2026". Dòng 11: số 10. Mỗi lần sửa ghi một dòng vào trang `Nhat_ky`: dòng, lỗi, trước, sau, người sửa, lý do. Bốn dòng 4, 6, 8, 12 ghi trạng thái "chờ xác minh" và câu hỏi gửi người cân. Không xóa dòng, không điền số.

**Bước 6. Tính và báo cáo.** Thêm cột L "Trạng thái" (xác nhận / chờ). Dùng `=SUMIF(L2:L13,"xác nhận",D2:D13)` → 81,5 kg. Câu báo cáo mẫu: "Đã xác nhận 81,5 kg từ 8 dòng; 4 dòng chờ xác minh (8D 02/12 thiếu số, 8B 09/12 ghi 95 kg, 8C 09/12 có hai dòng giống nhau, mã 8E). Chưa xếp thứ tự các lớp."

**Bước 7. Dạy theo tiến trình 45 phút.**

| Phút | Bước 4C | GV làm | HS làm |
|---|---|---|---|
| 0–6 | Context | Chiếu hai báo cáo "8B dẫn đầu" và "điền 9,6 kg" | Nêu ai sẽ dùng báo cáo, sai thì sao |
| 6–12 | Challenge | "Tìm bằng chứng để tin hoặc không tin 181,5 kg" | Nhóm khoanh dòng nghi ngờ trên bản in |
| 12–27 | Concept | Hướng dẫn Bước 2–4, làm mẫu cột F và G, để nhóm tự làm cột I, J, K | Lập cột kiểm tra, tô màu |
| 27–36 | Concept | Phát phiếu phân loại; hỏi "dòng này có thể biết giá trị đúng mà không hỏi ai không?" | Phân loại 8 dòng, sửa 3 dòng, ghi nhật ký |
| 36–42 | Conclusion | Mời hai nhóm đọc câu báo cáo; so với 181,5 kg | Tính 81,5 kg, viết câu báo cáo |
| 42–45 | Conclusion | Hỏi "lần sau chặn lỗi từ đầu bằng cách nào?" | Ghi một quy tắc xác thực dữ liệu |

**Bước 8. Storyboard video quay màn hình (khoảng 90 giây)**, dùng đúng bảng dữ liệu giả lập, không lộ tài khoản hay tệp khác.

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Bảng 12 dòng, ô SUM = 181,5 | "Con số này đáng tin không?" |
| 2 | Nhân bản trang Goc thành Lam_sach | "Luôn giữ bản gốc." |
| 3 | Cột F, G, I hiện TRUE ở các dòng lỗi | "Để công thức tìm lỗi thay mắt." |
| 4 | Trang Nhat_ky có 3 dòng sửa | "Chỉ sửa điều chắc chắn, ghi lại trước và sau." |
| 5 | Câu báo cáo 81,5 kg và 4 dòng chờ | "Báo cáo cả điều đã biết và điều chưa biết." |

## 6. Thực hành có hướng dẫn

GV tự làm trước:

1. Mở Lab L05, nạp dữ liệu mẫu, đọc danh sách lỗi; lab chỉ tự TRIM, trùng mã thì chờ xác minh, không tự đoán. Học sinh áp dụng cùng nguyên tắc.
2. Làm Bước 1–6 trên bảng dưới đây; đối chiếu kết quả với mục 7.
3. Điền prompt `p-k28-nc` với *lop* = 8, *thoi_luong* = 45 phút, *mo_ta_bang* = cấu trúc 5 cột, *loai_loi* = 7 loại ở mục 2. Kiểm tra AI có đề xuất điền giá trị không; nếu có, gạch bỏ.

**Phiếu học tập – Bảng tính có dữ liệu sai** (in A4, dùng được khi không có máy; dữ liệu giả lập)

Mã học sinh: `HS_DEMO_…` – Nhóm: ……

Khối 8 có bốn lớp 8A, 8B, 8C, 8D. Bảng thu gom giấy vụn:

| Dòng | Mã lớp | Ngày nộp | Khối lượng (kg) | Người cân |
|---:|---|---|---|---|
| 1 | 8A | 02/12/2026 | 12,5 | GV A |
| 2 | 8B | 02/12/2026 | 9,0 | GV A |
| 3 | 8C␣ (có dấu cách) | 02/12/2026 | 11,0 | GV B |
| 4 | 8D | 02/12/2026 | (trống) | GV B |
| 5 | 8A | 09/12/2026 | 10,5 | GV A |
| 6 | 8B | 09/12/2026 | 95 | GV A |
| 7 | 8C | 09/12/2026 | 8,5 | GV B |
| 8 | 8C | 09/12/2026 | 8,5 | GV B |
| 9 | 8D | 2026-12-09 | 7,0 | GV B |
| 10 | 8A | 16/12/2026 | 13,0 | GV A |
| 11 | 8B | 16/12/2026 | 10 kg | GV A |
| 12 | 8E | 16/12/2026 | 6,5 | GV B |

Bài 1. Khoanh mọi dòng có vấn đề. Ghi loại lỗi cạnh mỗi dòng.

Bài 2. Xếp các dòng đã khoanh vào hai cột: **Sửa chắc chắn** (ghi giá trị sau khi sửa) và **Chờ xác minh** (ghi câu hỏi gửi người cân).

Bài 3. Viết công thức kiểm tra cho dòng 2: thừa khoảng trắng ở B2; D2 không phải số.

Bài 4. Tính tổng khối lượng đã xác nhận. Vì sao khác 181,5 kg?

Bài 5. Viết một câu báo cáo trung thực và một quy tắc xác thực dữ liệu để lần sau không lặp lỗi.

## 7. Kiểm tra sản phẩm

Đáp án:

| Dòng | Lỗi | Xử lý đúng |
|---:|---|---|
| 3 | Thừa khoảng trắng | Sửa chắc chắn → "8C"; ghi nhật ký |
| 4 | Thiếu khối lượng | Chờ xác minh: "GV B, 8D nộp ngày 02/12 nặng bao nhiêu?" |
| 6 | 95 kg bất thường | Chờ xác minh: "GV A, 95 kg hay 9,5 kg?" |
| 7, 8 | Trùng nhau | Giữ dòng 7, dòng 8 chờ xác minh: "8C nộp một hay hai bao?" |
| 9 | Ngày khác định dạng | Sửa chắc chắn → 09/12/2026 |
| 11 | Chữ "10 kg" | Sửa chắc chắn → số 10 |
| 12 | Mã lớp 8E không có | Chờ xác minh: "Dòng này của lớp nào?" |

Bài 3: `=LEN(B2)<>LEN(TRIM(B2))`, `=NOT(ISNUMBER(D2))`. Bài 4: đã xác nhận 81,5 kg (8A 36,0; 8B 19,0; 8C 19,5; 8D 7,0). SUM ra 181,5 vì cộng cả 95; 8,5 (dòng trùng); 6,5 (8E) = 110 kg và bỏ qua ô chữ 10 kg: 81,5 + 110 − 10 = 181,5. Bài 5: như câu mẫu Bước 6; quy tắc ví dụ: cột Mã lớp chọn từ danh sách 8A–8D, cột Khối lượng chỉ nhận số từ 0 đến 30.

Lỗi thường gặp của học sinh và cách hỗ trợ:

- Coi ô trống là 0: hỏi "8D có thật nộp 0 kg không? Ai biết?".
- Xóa dòng trùng: chỉ cho em nhật ký, hỏi "xóa rồi thì lấy lại bằng chứng ở đâu?".
- Sửa 95 thành 9,5: hỏi "em chắc chắn hay đoán?".
- Không thấy "8C " vì nhìn giống nhau: cho em xem cột LEN.

Checklist GV:

- [ ] Bản gốc giữ nguyên, có trang nhật ký.
- [ ] Đủ 8 dòng được đánh dấu: 3 dòng sửa (3, 9, 11), 4 dòng chờ (4, 6, 8, 12), dòng 7 giữ.
- [ ] Không ô nào được điền giá trị đoán.
- [ ] Định dạng có điều kiện có chữ đậm, không chỉ màu.
- [ ] Bảng dùng dữ liệu hư cấu; không dùng bảng thật có tên học sinh.
- [ ] Đầu ra AI (nếu có) không chứa đề xuất "điền giá trị hợp lý".

Ca kiểm thử công thức:

| Đầu vào | Kết quả đúng |
|---|---|
| B = "8C " | Cột F = TRUE |
| D trống | Cột G = TRUE |
| D = "10 kg" | Cột G = TRUE; sau khi sửa thành 10 → FALSE |
| Dòng 7 và 8 | Cột I = TRUE ở cả hai |
| B = "8E" | Cột J = TRUE |
| D = 95 | Cột K = TRUE |
| SUMIF trạng thái "xác nhận" | 81,5 |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: GV A trả lời "dòng 6 là 9,5 kg", GV B cho biết "8C chỉ nộp một bao". Học sinh cập nhật hai dòng, ghi nhật ký có nguồn xác minh, tính lại: 81,5 + 9,5 = 91,0 kg, dòng 8 chuyển trạng thái "loại vì trùng, đã xác minh"; dòng 4 và 12 vẫn chờ. Lớp 9 có thể lập tổng theo lớp bằng SUMIFS, chỉ xếp thứ tự khi hết dòng chờ.

Không có phòng máy: làm trên bản in với bút và ký hiệu ⚠ / ✓; học sinh "chạy tay" công thức trên dòng 2 và 3. Nhóm cần hỗ trợ làm bài 1, 2 với 6 dòng đầu; nhóm nhanh cài thêm 2 lỗi cho nhóm bạn tìm.

Nhận xét học sinh nêu hành vi cụ thể: "`HS_DEMO_21` đã không điền số vào ô trống và viết được câu hỏi gửi GV B; lần sau em thử đặt quy tắc xác thực dữ liệu". Đánh giá học sinh THCS theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm, GV đọc văn bản hiện hành. AI không chấm bài. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ Tin học:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu báo cáo "8B dẫn đầu 104 kg"; hỏi tổ đã gặp báo cáo sai vì dữ liệu chưa | "Bảng này có mấy chỗ cần xem lại?" |
| 5–12 | TTCM trình diễn Lab L05: bản gốc song song, chỉ tự TRIM, không đoán | "Lab không tự làm việc gì?" |
| 12–27 | Từng GV làm Bước 2–5 trên bảng giấy vụn | "Vì sao dòng 8 chờ mà dòng 11 sửa được?" |
| 27–35 | Hai GV đổi tệp, kiểm theo checklist mục 7 | "Nhật ký của bạn có đủ trước/sau không?" |
| 35–41 | Mỗi GV viết câu báo cáo và một quy tắc xác thực | "Câu báo cáo có nêu phần chưa biết không?" |
| 41–45 | Thống nhất dự giờ chéo, minh chứng là phiếu phân loại đã che tên | "Dự giờ quan sát điều gì?" |

Bản 15 phút: phút 0–5, Bước 3 trên bản in 7 phút, chốt 3 phút. Đồng đẳng: người dự ghi lại khi học sinh nói "chờ xác minh". Hỗ trợ 1:1: TTCM ngồi cạnh khi GV gõ COUNTIF lần đầu.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (mức 0–3) và làm 3 câu hỏi có phản hồi. Người dự giờ dùng tiêu chí "Xử lý lỗi đúng nguyên tắc", không chấm theo nhóm xong nhanh nhất.

Minh chứng nộp: **P5** – prompt `p-k28-nc` đã điền và đầu ra AI có đánh dấu chỗ GV loại bỏ; **P6** – tệp bảng tính có trang gốc, trang làm sạch, nhật ký (dữ liệu giả lập); **P7** – phiếu dự giờ.

Hành động tiếp theo: tổ ghi số dòng chờ xác minh trước và sau khi áp dụng quy tắc xác thực dữ liệu.
