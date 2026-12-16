---
id: pb-m12-tai-san-thiet-bi
kind: playbook
code: M12
title: Thiết bị có mà không dùng – danh mục, bảo trì, phân bổ và đo hiệu quả sử dụng
summary: Trường có máy chiếu, màn hình tương tác, bộ thí nghiệm nhưng không ai biết cái nào đang dùng, cái nào hỏng, cái nào quá hạn bảo trì. Bài này dựng một danh mục có nhật ký sử dụng, một cách tính tỷ lệ khai thác không biến "chưa có số" thành 0%, và một vòng rà soát nguyên nhân theo tổ trước khi HT quyết định.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM, NV]
proficiency: co-ban
objectives:
  - Lập danh mục thiết bị có cột tình trạng, tiết hỏng, nhật ký sử dụng và hạn bảo trì, kiểm tra được bằng công thức
  - Tính đúng tỷ lệ khai thác từng thiết bị, theo tổ và toàn trường, ghi mẫu số, tách riêng thiết bị chưa có dữ liệu và thiết bị hỏng cả kỳ
  - Vận hành SOP 9 bước từ kiểm kê đến đề xuất xử lý có HT duyệt, đo chỉ số theo tổ có baseline
prerequisites:
  - Biết mở tệp CSV bằng Google Trang tính hoặc Excel
  - Có danh sách thiết bị hiện có của trường (bản đã bỏ tên người) hoặc dùng dữ liệu giả lập của bài
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L12]
promptIds: [p-m12]
resourceIds: [ds-thiet-bi-truong-minh-hoa, tpl-sop-tai-san-thiet-bi]
legalRefs:
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ điện tử là chủ yếu
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: tt89-2026
    article: Điều 15 – kiểm tra trên máy tính, phương án dự phòng
  - id: qd4725-2022
keywords: [tài sản, thiết bị, bảo trì, thiết bị không dùng, tỷ lệ sử dụng, kiểm kê, máy chiếu, phòng thí nghiệm, đăng ký mượn, cơ sở vật chất, trường học thông minh]
assessment:
  rubric:
    - criterion: Danh mục và dữ liệu
      levels:
        - Chưa có danh mục hoặc danh mục chỉ có tên thiết bị
        - Có danh mục nhưng thiếu tình trạng, hạn bảo trì hoặc nhật ký
        - Đủ cột, có danh sách thả xuống, ghi rõ kỳ đo và thiết bị chưa có nhật ký
        - Như mức 2, nhật ký sử dụng lấy tự động từ phiếu đăng ký có xác nhận, có kiểm tra trùng lịch
    - criterion: Tính tỷ lệ khai thác
      levels:
        - Không tính hoặc tính sai phép chia
        - Có tỷ lệ nhưng coi thiết bị chưa có nhật ký là 0% hoặc chia cho thiết bị hỏng cả kỳ
        - Đúng cho từng thiết bị, theo tổ và toàn trường, có mẫu số
        - Như mức 2, có cột lỗi tự động và giải thích được vì sao 196/760 khác trung bình cộng các tỷ lệ
    - criterion: Rà soát nguyên nhân và đề xuất
      levels:
        - Kết luận "giáo viên lười dùng" hoặc không rà soát
        - Có danh sách thiết bị ít dùng nhưng chưa hỏi nguyên nhân
        - Mỗi thiết bị dưới ngưỡng có phiếu rà soát 5 câu hỏi và đề xuất xử lý
        - Như mức 2, đề xuất có người chịu trách nhiệm, hạn, chỉ số theo dõi và HT duyệt
    - criterion: An toàn và đúng thẩm quyền
      levels:
        - Đưa nhật ký có tên giáo viên lên AI công cộng hoặc dùng để xếp loại
        - Bỏ tên nhưng để AI đề xuất như quyết định mua sắm, thanh lý
        - AI chỉ viết nháp từ bảng mã; quyết định do HT theo quy định hiện hành
        - Như mức 2, có lịch sử phiên bản, người duyệt ghi tên và lịch bảo trì có người phụ trách
  questions:
    - q: Bộ tai nghe TB_DEMO_08 chưa có nhật ký sử dụng trong kỳ. Ghi thế nào trong bảng tổng hợp?
      options:
        - "Ghi 0% và đưa vào mẫu số toàn trường"
        - "Ghi CHƯA CÓ DỮ LIỆU, không đưa vào mẫu số, nhắc tổ E ghi nhật ký"
        - "Ghi 100% vì thiết bị còn tốt"
      answer: 1
      explain: Chưa có nhật ký nghĩa là chưa biết, không phải không dùng. Ghi 0% sẽ kéo tỷ lệ toàn trường xuống và quy oan cho tổ E.
    - q: Kính hiển vi TB_DEMO_04 có 100 tiết trong kỳ, hỏng 40 tiết, đã dùng 9 tiết. Tỷ lệ khai thác là bao nhiêu?
      options:
        - "9/100 = 9%"
        - "9/60 = 15%"
        - "9/40 = 22,5%"
      answer: 1
      explain: Mẫu số là tiết khả dụng = 100 − 40 = 60. Tiết thiết bị hỏng không thể dùng nên không tính vào cơ hội sử dụng.
    - q: Tỷ lệ toàn trường nên tính theo cách nào?
      options:
        - "Lấy trung bình cộng tỷ lệ các thiết bị"
        - "Tổng tiết đã dùng chia tổng tiết khả dụng của các thiết bị tính được (196/760)"
        - "Đếm số thiết bị trên 20% chia cho 10"
      answer: 1
      explain: Trung bình cộng các tỷ lệ cho thiết bị khả dụng 60 tiết nặng ngang thiết bị 100 tiết. Cộng tử, cộng mẫu rồi mới chia cho kết quả 25,8% đúng nghĩa "tỷ lệ cơ hội sử dụng đã khai thác".
    - q: Ai quyết định điều chuyển màn hình tương tác TB_DEMO_02 sang phòng khác?
      options:
        - "Công cụ AI sau khi phân tích bảng"
        - "Tổ trưởng tổ A"
        - "Hiệu trưởng, theo quy định hiện hành về quản lý tài sản công, sau khi có đề xuất và rà soát"
      answer: 2
      explain: AI và tổ trưởng chỉ đề xuất. Điều chuyển tài sản là quyết định của người có thẩm quyền theo quy định hiện hành.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị cơ sở vật chất
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) được trang bị thêm màn hình tương tác, máy in 3D, bộ thí nghiệm mạch điện. Cuối học kỳ, Hiệu trưởng (HT) hỏi: "Thiết bị mua về có được dùng không?". Phó hiệu trưởng (PHT) phụ trách cơ sở vật chất chỉ có sổ tài sản ghi tên và năm nhận. Không ai trả lời được thiết bị nào dùng nhiều, thiết bị nào nằm trong kho, thiết bị nào hỏng từ bao giờ.

Dữ liệu giả lập kỳ 16/11/2026–11/12/2026 (4 tuần, mỗi thiết bị bố trí được 100 tiết):

- Màn hình tương tác phòng 202 (TB_DEMO_02) chỉ được dùng 8 tiết.
- Máy in 3D (TB_DEMO_09) hỏng cả kỳ, hạn bảo trì đã qua từ 15/10/2026.
- Bộ tai nghe phòng ngoại ngữ (TB_DEMO_08) không có nhật ký, không ai biết có dùng hay không.
- Máy chiếu phòng 105 (TB_DEMO_10) chưa từng có lịch bảo trì.

Hệ quả khi làm sai:

- Ghi tai nghe là 0% rồi kết luận "tổ E không dùng thiết bị", trong khi thực tế chỉ là chưa ghi nhật ký.
- Chia máy in 3D cho 100 tiết ra 0%, lẫn với thiết bị còn tốt mà không ai dùng. Hai vấn đề này cần hai cách xử lý khác nhau.
- Đề xuất mua thêm màn hình tương tác trong khi cái đang có chỉ dùng 8%.
- Dùng nhật ký mượn có tên giáo viên để phê bình cá nhân, làm giáo viên ngại đăng ký và nhật ký càng thiếu.

Mục tiêu của bài: mỗi thiết bị có một dòng dữ liệu đáng tin, tỷ lệ khai thác tính đúng mẫu số, thiết bị ít dùng được rà soát nguyên nhân theo tổ, và HT quyết định xử lý trên số liệu đã duyệt. Toàn bộ số liệu trong bài là hư cấu.

## 2. Hiểu bản chất

**Quản lý thiết bị** gồm bốn việc nối nhau: biết mình có gì (danh mục), giữ cho nó dùng được (bảo trì), đưa nó đến đúng nơi cần (phân bổ, đăng ký mượn), và biết nó có tạo ra giá trị không (đo hiệu quả sử dụng). Thiếu một việc, ba việc còn lại mất tác dụng. Danh mục không có nhật ký thì không đo được. Đo được mà không rà soát nguyên nhân thì chỉ ra một con số để phê bình.

Ẩn dụ: thiết bị giống sách trong thư viện. Thư viện tốt không đo bằng số sách mua về, mà bằng số lượt mượn, sách nào rách cần sửa, sách nào nằm sai giá khiến không ai tìm thấy.

Các thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Tiết trong kỳ | Số tiết thiết bị có thể được bố trí trong kỳ đo (ở đây 4 tuần × 25 tiết = 100) | Tổng số tiết của cả trường |
| Tiết khả dụng | Tiết trong kỳ trừ tiết thiết bị hỏng/chờ sửa | Tiết trong kỳ |
| Tỷ lệ khai thác | Tiết đã dùng / tiết khả dụng | Thước đo năng lực giáo viên |
| Chưa có dữ liệu | Thiết bị chưa có nhật ký trong kỳ | 0% |
| Hỏng cả kỳ | Tiết khả dụng bằng 0, không chia được | 0% |
| Ngưỡng rà soát | Mức nội bộ (ví dụ 20%) để chọn thiết bị cần hỏi nguyên nhân | Quy định của Bộ hay chuẩn xếp loại |

Ví dụ đúng: "Kính hiển vi TB_DEMO_04 khai thác 9/60 tiết khả dụng = 15% (40 tiết chờ sửa); cần rà soát." Phản ví dụ: "Kính hiển vi dùng 9%", vì đã chia cho 100 tiết, kể cả 40 tiết thiết bị không thể dùng.

Một điều hay bị bỏ qua: tỷ lệ khai thác cao không phải lúc nào cũng tốt. Màn hình ở lớp mầm non bật cả ngày là dấu hiệu cần xem lại, không phải thành tích. Con số chỉ là điểm bắt đầu cho câu hỏi "thiết bị đang phục vụ hoạt động học nào?".

## 3. Quan sát trực quan

Quan sát hình dưới và trả lời ba câu: thiết bị nào nằm bên trái đường ngưỡng 20%? Vì sao TB_DEMO_08 và TB_DEMO_09 không có thanh? Vì sao tỷ lệ của TB_DEMO_04 ghi 9/60 chứ không phải 9/100?

<figure class="visual">
<svg viewBox="0 0 720 330" role="img" aria-labelledby="m12-fig1-t m12-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m12-fig1-t">Tỷ lệ khai thác 10 thiết bị trong kỳ 4 tuần</title>
  <desc id="m12-fig1-d">Biểu đồ thanh ngang, thang 0 đến 100 phần trăm, đường nét đứt ở 20 phần trăm là ngưỡng rà soát nội bộ. TB_DEMO_01 62 phần trăm; TB_DEMO_02 8 phần trăm, rà soát; TB_DEMO_03 14 phần trăm, rà soát; TB_DEMO_04 15 phần trăm tính trên 60 tiết khả dụng, rà soát; TB_DEMO_05 35 phần trăm; TB_DEMO_06 21 phần trăm; TB_DEMO_07 0 phần trăm, rà soát; TB_DEMO_08 chưa có dữ liệu, không vẽ thanh; TB_DEMO_09 hỏng cả kỳ, không tính; TB_DEMO_10 47 phần trăm. Toàn trường 196 trên 760 tiết khả dụng bằng 25,8 phần trăm.</desc>
  <style>.l{font:12px system-ui,sans-serif;fill:#10233f}.v{font:12px system-ui,sans-serif;fill:#334}.h{font:700 14px system-ui,sans-serif;fill:#10233f}.ok{fill:#0f766e}.low{fill:#b45309}.ax{stroke:#334;stroke-width:1}</style>
  <text x="10" y="22" class="h">Tỷ lệ khai thác = tiết đã dùng / tiết khả dụng (kỳ 16/11–11/12/2026)</text>
  <line x1="250" y1="40" x2="250" y2="292" class="ax"/>
  <line x1="330" y1="36" x2="330" y2="292" stroke="#a33" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="336" y="48" class="v">ngưỡng rà soát 20% (nội bộ)</text>
  <text x="10" y="68" class="l">TB_DEMO_01 Máy chiếu P201</text><rect x="250" y="56" width="248" height="16" class="ok"/><text x="504" y="68" class="v">62% (62/100)</text>
  <text x="10" y="92" class="l">TB_DEMO_02 Màn hình tương tác</text><rect x="250" y="80" width="32" height="16" class="low"/><text x="288" y="92" class="v">8% – rà soát</text>
  <text x="10" y="116" class="l">TB_DEMO_03 Bộ mạch điện</text><rect x="250" y="104" width="56" height="16" class="low"/><text x="312" y="116" class="v">14% – rà soát</text>
  <text x="10" y="140" class="l">TB_DEMO_04 Kính hiển vi</text><rect x="250" y="128" width="60" height="16" class="low"/><text x="316" y="140" class="v">15% (9/60) – rà soát</text>
  <text x="10" y="164" class="l">TB_DEMO_05 Máy tính xách tay</text><rect x="250" y="152" width="140" height="16" class="ok"/><text x="396" y="164" class="v">35% (35/100)</text>
  <text x="10" y="188" class="l">TB_DEMO_06 Loa, micro</text><rect x="250" y="176" width="84" height="16" class="ok"/><text x="340" y="188" class="v">21% (21/100)</text>
  <text x="10" y="212" class="l">TB_DEMO_07 Máy chiếu vật thể</text><text x="256" y="212" class="v">0% (0/100) – rà soát</text>
  <text x="10" y="236" class="l">TB_DEMO_08 Tai nghe ngoại ngữ</text><text x="256" y="236" class="v">— CHƯA CÓ DỮ LIỆU (không phải 0%)</text>
  <text x="10" y="260" class="l">TB_DEMO_09 Máy in 3D</text><text x="256" y="260" class="v">✕ HỎNG CẢ KỲ (khả dụng 0, không chia)</text>
  <text x="10" y="284" class="l">TB_DEMO_10 Máy chiếu P105</text><rect x="250" y="272" width="188" height="16" class="ok"/><text x="444" y="284" class="v">47% (47/100)</text>
  <text x="10" y="318" class="h">Toàn trường: 196/760 tiết khả dụng = 25,8% (8/10 thiết bị tính được)</text>
</svg>
<figcaption>Hình 1. Tỷ lệ khai thác thiết bị, chữ "rà soát" đánh dấu thiết bị dưới ngưỡng (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Bảng dữ liệu đầy đủ (tệp tải về `ds-thiet-bi-truong-minh-hoa`):

| Mã | Tổ | Tình trạng | Tiết trong kỳ | Tiết hỏng | Tiết đã dùng | Hạn bảo trì |
|---|---|---|---:|---:|---:|---|
| TB_DEMO_01 | A | Tốt | 100 | 0 | 62 | 10/01/2027 |
| TB_DEMO_02 | A | Tốt | 100 | 0 | 8 | 05/02/2027 |
| TB_DEMO_03 | C | Tốt | 100 | 0 | 14 | 20/03/2027 |
| TB_DEMO_04 | C | Chờ sửa | 100 | 40 | 9 | 30/11/2026 |
| TB_DEMO_05 | B | Tốt | 100 | 0 | 35 | 01/03/2027 |
| TB_DEMO_06 | B | Tốt | 100 | 0 | 21 | 15/02/2027 |
| TB_DEMO_07 | D | Tốt | 100 | 0 | 0 | 12/04/2027 |
| TB_DEMO_08 | E | Tốt | 100 | 0 | (trống) | 02/05/2027 |
| TB_DEMO_09 | A | Hỏng | 100 | 100 | 0 | 15/10/2026 |
| TB_DEMO_10 | D | Tốt | 100 | 0 | 47 | (trống) |

Quan sát thêm: TB_DEMO_07 có nhật ký và ghi 0 tiết, đó là số 0 thật. TB_DEMO_08 để trống, đó là chưa biết. Hai ô nhìn giống nhau trên giấy nhưng nghĩa hoàn toàn khác.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bảng tính + biểu mẫu đăng ký | Danh mục trên Trang tính/Excel, phiếu mượn bằng biểu mẫu, công thức tính tỷ lệ và hạn bảo trì | Không phát sinh nếu trường đã có tài khoản công vụ | Mọi máy có trình duyệt | Phải tự viết công thức; cần người xác nhận "đã dùng" | **Mặc định** cho mọi trường |
| Sổ giấy cùng cột | Sổ mượn đặt ở kho, cuối tuần nhân viên thiết bị nhập một lần | Thấp | Không cần mạng | Nhập tay một lần mỗi tuần; dễ bỏ sót | Trường thiếu mạng hoặc thiết bị |
| AI chat | Dán bảng mã thiết bị (không tên người) để viết nháp nhận xét, câu hỏi rà soát | Tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được trường cho phép | Có thể tính sai hoặc coi ô trống là 0; phải kiểm từng số | Khi bảng đã đúng, cần nháp lời văn |
| AI Agent | Đọc tệp CSV giả, tạo biểu đồ, xuất báo cáo tháng | Cần môi trường Agent được phép | Người có kỹ năng thiết lập | Không được để Agent tự gửi hay sửa danh mục gốc | Khi báo cáo lặp hằng tháng, có người kiểm |
| Phần mềm quản lý tài sản/thiết bị có sẵn | Dùng chức năng kiểm kê, khấu hao, báo hỏng nếu trường đã có | Theo hợp đồng | Theo phân quyền | Chưa chắc có nhật ký sử dụng theo tiết | Khi trường đã triển khai và được phân quyền |

Phần cốt lõi **không cần AI**: một bảng tính có công thức đúng đã trả lời được câu hỏi của HT. AI chỉ giúp viết nháp nhận xét và gợi ý câu hỏi rà soát.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính và Google Biểu mẫu. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Khác biệt với Excel ghi ở cuối mục.

**Bước 1. Đặt ngôn ngữ và nhập danh mục.** Tạo bảng tính mới. Vào **Tệp → Cài đặt**, chọn ngôn ngữ **Việt Nam** để ngày dạng DD/MM/YYYY được hiểu đúng. Vào **Tệp → Nhập → Tải lên**, chọn tệp `thiet-bi-truong-minh-hoa.csv`, chọn **Thay thế bảng tính**, dấu phân cách **Dấu phẩy**.
- Kết quả: 10 dòng dữ liệu, cột A `ma_tb` đến cột J `han_bao_tri`.
- Lỗi thường gặp: ngày bị căn trái (là chữ, không phải ngày). Cách sửa: kiểm tra lại ngôn ngữ bảng tính rồi nhập lại, hoặc thêm cột phụ `=DATE(VALUE(RIGHT(J2;4));VALUE(MID(J2;4;2));VALUE(LEFT(J2;2)))`.

**Bước 2. Khóa cách nhập tình trạng.** Chọn cột E (`tinh_trang`) → **Dữ liệu → Xác thực dữ liệu → Thêm quy tắc** → **Thả xuống** với 4 giá trị: Tốt, Chờ sửa, Hỏng, Chờ thanh lý. Chọn cột F–H → quy tắc **Số lớn hơn hoặc bằng** 0.
- Kết quả: gõ "hư" thay cho "Hỏng" sẽ bị từ chối.
- Lỗi thường gặp: áp quy tắc cho cả dòng tiêu đề. Cách sửa: chọn từ dòng 2.

**Bước 3. Thêm cột tiết khả dụng và tỷ lệ khai thác.** Ở K1 ghi `kha_dung`, K2 nhập `=F2-G2`. Ở L1 ghi `ty_le`, L2 nhập công thức dưới đây rồi kéo xuống dòng 11:

```
=IF(H2="";"CHƯA CÓ DỮ LIỆU";IF(K2<=0;"HỎNG CẢ KỲ";IF(H2>K2;"LỖI: dùng > khả dụng";H2/K2)))
```

Định dạng cột L kiểu %. Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; báo lỗi công thức thì đổi thành `,`.
- Kết quả: L5 = 15%, L9 = CHƯA CÓ DỮ LIỆU, L10 = HỎNG CẢ KỲ.
- Lỗi thường gặp: viết `=H2/F2`, chia cho tiết trong kỳ. L5 sẽ ra 9% thay vì 15%.

**Bước 4. Cảnh báo bảo trì.** Ô P1 nhập ngày tham chiếu `=DATE(2026;12;16)` (khi dùng thật thay bằng `=TODAY()`). Ở M2:

```
=IF(J2="";"THIẾU LỊCH";IF(J2<$P$1;"QUÁ HẠN "&($P$1-J2)&" ngày";""))
```

- Kết quả: M5 = QUÁ HẠN 16 ngày, M10 = QUÁ HẠN 62 ngày, M11 = THIẾU LỊCH.
- Lỗi thường gặp: quên dấu `$` ở P1, kéo xuống thì công thức so với ô trống.

**Bước 5. Đánh dấu thiết bị cần rà soát.** Ở N2: `=IF(ISNUMBER(L2);IF(L2<20%;"RÀ SOÁT";"");"")`. Chọn cột N → **Định dạng → Định dạng có điều kiện** → văn bản chứa "RÀ SOÁT" → tô nền cam. Chữ "RÀ SOÁT" vẫn hiện, nên người không phân biệt màu vẫn đọc được.
- Kết quả: 4 dòng RÀ SOÁT (TB_DEMO_02, 03, 04, 07).

**Bước 6. Tổng hợp toàn trường và theo tổ.** Tạo trang "TongHop":

| Ô | Ý nghĩa | Công thức (trang dữ liệu tên `DanhMuc`) |
|---|---|---|
| B2 | Số thiết bị tính được | `=SUMPRODUCT(--ISNUMBER(DanhMuc!L2:L11))` |
| B3 | Tổng tiết đã dùng | `=SUMPRODUCT(ISNUMBER(DanhMuc!L2:L11)*DanhMuc!H2:H11)` |
| B4 | Tổng tiết khả dụng | `=SUMPRODUCT(ISNUMBER(DanhMuc!L2:L11)*DanhMuc!K2:K11)` |
| B5 | Tỷ lệ toàn trường | `=B3/B4` (định dạng %) |
| B7 | Tỷ lệ tổ A (thay "A" cho tổ khác) | `=IFERROR(SUMPRODUCT((DanhMuc!D2:D11="A")*ISNUMBER(DanhMuc!L2:L11)*DanhMuc!H2:H11)/SUMPRODUCT((DanhMuc!D2:D11="A")*ISNUMBER(DanhMuc!L2:L11)*DanhMuc!K2:K11);"CHƯA CÓ DỮ LIỆU")` |

- Kết quả: B2 = 8, B3 = 196, B4 = 760, B5 = 25,8%. Tổ A 35%, tổ B 28%, tổ C 14,4%, tổ D 23,5%, tổ E CHƯA CÓ DỮ LIỆU.
- Lỗi thường gặp: dùng `AVERAGE(L2:L11)`. Hàm này bỏ qua ô chữ nhưng tính trung bình các tỷ lệ, ra (62+8+14+15+35+21+0+47)/8 = 25,25%. Số này không đúng nghĩa vì TB_DEMO_04 chỉ có 60 tiết khả dụng nhưng nặng ngang thiết bị 100 tiết.

**Bước 7. Phiếu đăng ký mượn để nhật ký tự sinh.** Tạo Google Biểu mẫu "Đăng ký sử dụng thiết bị" với các câu: Mã thiết bị (thả xuống), Ngày dùng, Tiết (thả xuống 1–10), Lớp/nhóm, Mục đích trong bài dạy. Liên kết với trang tính "DangKy". Thêm cột G "Đã dùng" (Có/Không) cho nhân viên thiết bị xác nhận sau tiết. Thêm cột kiểm tra trùng lịch:

```
=IF(COUNTIFS(B:B;B2;C:C;C2;D:D;D2)>1;"TRÙNG LỊCH";"")
```

Từ kỳ sau, cột H của danh mục lấy tự động: `=IF(COUNTIF(DangKy!B:B;A2)=0;"";COUNTIFS(DangKy!B:B;A2;DangKy!G:G;"Có"))`. Thiết bị chưa ai đăng ký sẽ để trống, đúng nghĩa "chưa có dữ liệu".
- Lỗi thường gặp: để giáo viên tự đánh dấu "Đã dùng". Cách sửa: người phụ trách kho xác nhận, giáo viên chỉ đăng ký.

**Bước 8. Rà soát nguyên nhân, viết nháp đề xuất (AI tùy chọn).** Với mỗi dòng RÀ SOÁT, tổ trưởng điền phiếu rà soát trong tài nguyên `tpl-sop-tai-san-thiet-bi`. Nếu cần nháp nhận xét, dán bảng mã thiết bị (không có tên người) vào công cụ AI được phép, dùng câu lệnh `p-m12`. Đánh dấu "BẢN NHÁP".

**Bước 9. Duyệt và lưu.** PHT đối chiếu từng số trong bản nháp với trang TongHop, ghi tên người duyệt, trình HT. HT quyết định xử lý (bồi dưỡng, điều chuyển, sửa, đề nghị thanh lý) theo quy định hiện hành về quản lý tài sản công (cần kiểm tra văn bản). Lưu bảng tính và biên bản vào thư mục hồ sơ điện tử có phân quyền.

Khác biệt Excel: nhập CSV bằng **Dữ liệu → Từ Văn bản/CSV**, chọn mã hóa **65001: Unicode (UTF-8)**. Excel dùng `TODAY()` và `SUMPRODUCT` giống Trang tính; danh sách thả xuống ở **Dữ liệu → Xác thực Dữ liệu → Danh sách**. Kiểm tra lại tên nút trên phiên bản của trường.

**SOP 9 bước (tóm tắt dùng ngay):**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Kiểm kê, cập nhật danh mục | Nhân viên thiết bị | PHT phụ trách CSVC | Đầu học kỳ |
| 2 | Lập lịch bảo trì, điền hạn còn thiếu | Nhân viên thiết bị | PHT | Đầu học kỳ |
| 3 | Mở phiếu đăng ký, công bố giờ mở kho | Nhân viên thiết bị | PHT | Tuần 1 |
| 4 | Xác nhận "đã dùng" sau mỗi lượt | Nhân viên thiết bị | Nhân viên thiết bị | Trong ngày |
| 5 | Báo hỏng, ghi tiết hỏng, theo dõi sửa | Tổ quản lý | PHT | Khi phát hiện |
| 6 | Tính tỷ lệ, lọc thiết bị cần rà soát | PHT | PHT | Cuối tháng |
| 7 | Họp tổ tìm nguyên nhân | Tổ trưởng | Tổ trưởng | 1 tuần sau bước 6 |
| 8 | Đề xuất xử lý | PHT | HT | Kỳ họp gần nhất |
| 9 | Duyệt, lưu hồ sơ điện tử | HT | HT | Sau bước 8 |

## 6. Thực hành có hướng dẫn

Phần A – bảng tính (30 phút):

1. Tải tệp `ds-thiet-bi-truong-minh-hoa` (CSV UTF-8) và mẫu `tpl-sop-tai-san-thiet-bi`.
2. Làm Bước 1–6 ở mục 5. Đối chiếu: 8 thiết bị tính được, 196/760 = 25,8%, tổ C 23/160 = 14,4%.
3. Tự thêm một dòng TB_DEMO_11 "Bộ cảm biến nhiệt độ", tổ C, 100 tiết, hỏng 0, đã dùng 30. Dự đoán trước rồi kiểm: tổ C thành 53/260 = 20,4%, toàn trường 226/860 = 26,3%.
4. Xóa dòng TB_DEMO_11 để trở về dữ liệu gốc.

Phần B – Lab L12 (15 phút). Mở Lab L12, bấm **Nạp mẫu A – dồn tiền vào thiết bị**. Lab báo 350/500 triệu (70%) cho thiết bị trong khi học liệu và phương pháp tự đánh giá Yếu, kèm cảnh báo R3 (mua thiết bị nhưng thiếu học liệu và kỹ năng vận hành), R4 (trụ cột phương pháp chỉ nhận 8% ngân sách và 13% giờ), R5 và ghi nhận còn 240 giờ chưa phân bổ. Nối với bài: màn hình tương tác dùng 8% chính là hậu quả của kiểu phân bổ mẫu A. Sửa thiết bị từ 350 thành 300 và học liệu từ 50 thành 100: cảnh báo R3 tắt vì quy tắc là "hơn 60%" và 300/500 vừa đúng 60%. Bấm **Nạp mẫu B – cân đối** để so sánh: chỉ còn ghi nhận 20 triệu đồng chưa phân bổ.

Phần C – câu lệnh (15 phút). Mở prompt `p-m12` trong thư viện. Điền biến: *trường* "Trường Minh Họa", *cấp học*, *kỳ đo*, *ngày tham chiếu* 16/12/2026, *ngưỡng* 20%, *bảng thiết bị* (đã có ví dụ). Dán vào công cụ AI được trường cho phép, rồi kiểm bản nháp theo checklist mục 7. Không dán nhật ký mượn có tên giáo viên.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

> Kỳ 16/11–11/12/2026: 8/10 thiết bị có số liệu tính được. Tỷ lệ khai thác toàn trường 196/760 tiết khả dụng = 25,8%. Tổ A 35%, tổ B 28%, tổ C 14,4%, tổ D 23,5%; tổ E chưa có nhật ký (TB_DEMO_08). Máy in 3D TB_DEMO_09 hỏng cả kỳ, quá hạn bảo trì 62 ngày. Bốn thiết bị dưới ngưỡng rà soát 20%: TB_DEMO_02 (8%), 03 (14%), 04 (15%, 9/60 tiết khả dụng), 07 (0%). TB_DEMO_10 chưa có lịch bảo trì. Đề xuất để HT xem xét: các tổ A, C, D rà soát nguyên nhân trong 1 tuần; sửa kính hiển vi và máy in 3D theo quy định hiện hành; tổ E ghi nhật ký từ tuần sau.

Checklist trước khi trình HT:

- [ ] Mọi tỷ lệ có phân số kèm theo (tử/mẫu).
- [ ] Thiết bị chưa có nhật ký ghi "chưa có dữ liệu", không ghi 0%.
- [ ] Thiết bị hỏng cả kỳ không bị chia, được liệt kê riêng.
- [ ] Không còn dòng "LỖI" hoặc "TRÙNG LỊCH" chưa xử lý.
- [ ] Không có tên giáo viên trong báo cáo; số liệu chỉ theo tổ.
- [ ] Đề xuất ghi "để HT xem xét theo quy định hiện hành", không viết như quyết định.
- [ ] Người duyệt đã đối chiếu bản nháp AI (nếu có) với trang TongHop và ghi tên.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu | 8/10 tính được; 196/760 = 25,8%; 4 thiết bị RÀ SOÁT |
| 2 | TB_DEMO_04: hỏng 40, đã dùng 9 | 9/60 = 15%, không phải 9% |
| 3 | TB_DEMO_08 để trống tiết đã dùng | CHƯA CÓ DỮ LIỆU; tổ E "chưa có dữ liệu"; tổng toàn trường không đổi |
| 4 | TB_DEMO_09 hỏng 100/100 | HỎNG CẢ KỲ, không lỗi chia cho 0 |
| 5 | Nhập TB_DEMO_04 đã dùng 70 | "LỖI: dùng > khả dụng" (70 > 60) |
| 6 | Sửa TB_DEMO_02 từ 8 thành 28 | TB_DEMO_02 = 28%, hết RÀ SOÁT; toàn trường 216/760 = 28,4%; tổ A 90/200 = 45% |
| 7 | Ngày tham chiếu 16/12/2026 | TB_DEMO_04 QUÁ HẠN 16 ngày; TB_DEMO_09 QUÁ HẠN 62 ngày; TB_DEMO_10 THIẾU LỊCH |
| 8 | Hai phiếu cùng TB_DEMO_01, cùng ngày, cùng tiết 3 | Cả hai dòng báo TRÙNG LỊCH |

Cách phát hiện sai nhanh: nếu tỷ lệ toàn trường giảm khi bạn thêm một thiết bị chưa có nhật ký, công thức đang tính ô trống là 0. Nếu có ô báo `#DIV/0!`, công thức đang chia cho thiết bị hỏng cả kỳ.

## 8. Vận dụng sáng tạo

### Mầm non
Đơn vị đo là **buổi hoạt động**, không phải tiết. Danh mục gồm đồ chơi ngoài trời, đồ dùng các góc hoạt động, thiết bị bếp ăn, tivi/loa lớp. Với đồ chơi ngoài trời, cột quan trọng nhất là "ngày kiểm tra an toàn gần nhất" chứ không phải tỷ lệ khai thác. Với tivi và thiết bị có màn hình, **không đặt mục tiêu dùng nhiều hơn**; chỉ số phù hợp là "hoạt động có dùng màn hình có mục đích rõ và thời lượng theo kế hoạch". Trường mầm non có điều lệ riêng; quy định cụ thể về hồ sơ và thiết bị theo văn bản hiện hành (cần kiểm tra văn bản).

### Tiểu học
Năm tổ khối 1–5 dùng chung phòng tin học và bộ đồ dùng Toán, Tự nhiên và Xã hội, Khoa học. Thêm cột "khối dùng chính" để thấy khối nào chưa được bố trí. Phiếu rà soát hỏi thêm: "học sinh có được tự thao tác không, hay chỉ xem giáo viên làm?". Thiết bị không dùng ở khối 1–2 có thể do chưa phù hợp lứa tuổi, không phải do giáo viên.

### THCS
Phòng thí nghiệm KHTN là nơi nhiều thiết bị nằm kho nhất. Tách **thiết bị** (kính hiển vi, bộ mạch điện) khỏi **vật tư tiêu hao, hóa chất** (theo dõi hạn dùng và an toàn theo nội quy phòng thí nghiệm, không tính tỷ lệ khai thác). Đối chiếu danh mục thiết bị dạy học tối thiểu theo quy định hiện hành (cần kiểm tra văn bản) để biết thiếu gì trước khi đề xuất mua.

### THPT
Thêm phòng thực hành theo môn lựa chọn và phòng máy dùng cho kiểm tra. Khi tổ chức kiểm tra trên máy tính, TT 89/2026 (Điều 15) yêu cầu có phương án dự phòng; vì vậy cột "máy dự phòng sẵn sàng" và lịch bảo trì phòng máy trước đợt kiểm tra là bắt buộc trong danh mục THPT. Không đo tỷ lệ khai thác phòng máy bằng số lượt đăng nhập của giáo viên.

Điều kiện khó khăn: trường không có mạng ổn định dùng sổ mượn giấy cùng cột với phiếu đăng ký, nhân viên thiết bị nhập một lần vào cuối tuần. Thiếu nhân viên thiết bị: mỗi tổ cử một người xác nhận "đã dùng" cho thiết bị tổ quản lý, PHT kiểm tra ngẫu nhiên 5 dòng mỗi tháng.

**Cảnh báo pháp lý:** việc điều chuyển, sửa chữa, thanh lý tài sản thực hiện theo quy định hiện hành về quản lý, sử dụng tài sản công (cần kiểm tra văn bản); bài này không thay thế quy trình đó và AI không ra quyết định. Điều lệ trường phổ thông (TT 15/2026, Điều 21 khoản 4) cho phép hồ sơ dạng điện tử là chủ yếu; mầm non có điều lệ riêng. Nhật ký mượn có tên giáo viên là dữ liệu cá nhân, chỉ dùng cho mục đích quản lý mượn trả và đo theo tổ (Luật 91/2025, Điều 3). Ứng dụng AI phải an toàn, có kiểm soát (TT 15/2026, Điều 17 khoản 5). Khi xây lộ trình trường học thông minh, QĐ 4725/QĐ-BGDĐT là bộ chỉ số CĐS phổ thông/GDTX, cần đối chiếu bản gốc, không tự gán mức. Các trích dẫn trong bài chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân; ghi tháng trước khi áp dụng làm baseline): tỷ lệ khai thác toàn trường và theo tổ có mẫu số; số thiết bị chưa có nhật ký; số thiết bị quá hạn bảo trì; thời gian trung bình từ báo hỏng đến sửa xong; số lần trùng lịch. Mục tiêu ví dụ: sau 3 tháng, không còn thiết bị điện tử thiếu lịch bảo trì và số thiết bị chưa có nhật ký giảm một nửa so với baseline. Không hứa trước kết quả.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT hướng dẫn tổ trưởng và nhân viên thiết bị (người học tự thao tác, người hướng dẫn chỉ hỏi, không bấm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu Hình 1, hỏi tổ nào có thiết bị dưới ngưỡng | "Vì sao TB_DEMO_08 không có thanh?" |
| 5–13 | Bản chất: phân biệt tiết khả dụng, 0 thật và chưa có dữ liệu | "9/100 hay 9/60, vì sao?" |
| 13–23 | Demo: nhập CSV, công thức cột L và M, trang TongHop | "Nếu thấy #DIV/0! thì sai ở đâu?" |
| 23–38 | Thực hành theo cặp: thêm TB_DEMO_11, đọc lại tổ C; thử ca kiểm thử 5 và 6 | "Tổ C bây giờ là bao nhiêu, mẫu số là gì?" |
| 38–45 | Phản hồi: điền phiếu rà soát cho 1 thiết bị của tổ mình; chốt người xác nhận "đã dùng" | "Khi nào không dùng AI cho việc này? Ai duyệt đề xuất?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi phiếu rà soát, kiểm tra xem phiếu của bạn có câu nào đang quy lỗi cá nhân không, sửa thành câu hỏi về điều kiện (biết dùng, dễ mượn, có học liệu). Hỗ trợ 1:1 cho nhân viên thiết bị chưa quen bảng tính: bắt đầu từ sổ giấy cùng cột, cùng nhập 3 dòng đầu, để họ tự kéo công thức.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi. Minh chứng nộp vào **P7** (phần thực trạng và dự toán của đề án) hoặc **P3** nếu dùng làm SOP điều hành: ảnh trang TongHop với dữ liệu giả, SOP đã điền người phụ trách, một phiếu rà soát nguyên nhân, bảng chỉ số baseline.

Hành động tiếp theo: trong 30 ngày, chạy phiếu đăng ký cho 3 thiết bị đắt nhất của trường; cuối tháng tính tỷ lệ khai thác và đưa vào cuộc họp tổ, trước khi đề xuất mua sắm mới.
