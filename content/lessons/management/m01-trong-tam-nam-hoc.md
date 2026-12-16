---
id: pb-m01-trong-tam-nam-hoc
kind: playbook
code: M01
title: Chọn trọng tâm năm học bằng SWOT có minh chứng
summary: Kế hoạch năm học có 14 mục tiêu ngang nhau và không đo được mục tiêu nào. Bài này hướng dẫn đi từ SWOT có nguồn đến tối đa 3 trọng tâm, mục tiêu SMART có số đầu kỳ, ngân sách dự kiến có trần và RACI mỗi việc một người chịu trách nhiệm cuối.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM]
proficiency: thanh-thao
objectives:
  - Lập bảng SWOT trong đó mỗi nhận định có dữ kiện và nguồn, tách được dòng cần kiểm tra
  - Chấm điểm phương án theo công thức có trọng số và chọn tối đa 3 trọng tâm, xử lý được trường hợp hòa điểm
  - Viết 3 mục tiêu SMART có chỉ số, mẫu số, giá trị đầu kỳ, giá trị đích và hạn
  - Lập ngân sách dự kiến có dự phòng 10%, so với trần và RACI có đúng một A mỗi dòng
prerequisites:
  - Có số liệu tổng hợp của trường (đã bỏ tên người) hoặc dùng dữ liệu giả lập trong bài
  - Biết nhập công thức đơn giản trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b8
labIds: [L02, L12]
promptIds: [p-m01, p-r01]
resourceIds: [tpl-ke-hoach-trong-tam, ds-ngan-sach-du-kien]
legalRefs:
  - id: qd131-2022
    article: Đề án tăng cường ứng dụng CNTT và chuyển đổi số trong GD&ĐT (định hướng, không trích điều khoản)
  - id: qd4725-2022
    article: Bộ chỉ số, tiêu chí đánh giá CĐS phổ thông/GDTX (không trích tiêu chí cụ thể)
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: tt89-2026
    article: Điều 20 khoản 5 – Sở ra đề chung cuối kỳ một số môn lớp 9, 12
  - id: ct37-2026
    article: Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng
keywords: [kế hoạch năm học, chiến lược, swot, smart, trọng tâm năm học, ngân sách dự kiến, raci, mục tiêu đo được, baseline, hiệu trưởng]
assessment:
  rubric:
    - criterion: SWOT có minh chứng
      levels:
        - Chưa có SWOT hoặc chỉ liệt kê cảm nhận
        - Có đủ 4 ô nhưng lẫn bên trong với bên ngoài, ít dòng có nguồn
        - Mỗi dòng có dữ kiện và nguồn; dòng chưa có số được tách sang "Cần kiểm tra"
        - Như mức 2, có bảng TOWS nối SWOT với phương án
    - criterion: Chọn trọng tâm
      levels:
        - Giữ nguyên toàn bộ mục tiêu cũ
        - Chọn trọng tâm theo cảm tính, không có lý do ghi lại
        - Chấm điểm theo công thức, chọn ≤ 3 trọng tâm, phép tính đúng
        - Như mức 2, xử lý đúng ca hòa điểm và ghi biên bản lý do chọn
    - criterion: Mục tiêu SMART
      levels:
        - Mục tiêu chung chung, không đo được
        - Có chỉ số nhưng thiếu đầu kỳ hoặc thiếu hạn
        - Đủ chỉ số, mẫu số, đầu kỳ, đích, hạn, nguồn đo
        - Như mức 2, có người đo và lịch đo giữa kỳ
    - criterion: Ngân sách và RACI
      levels:
        - Không có ngân sách hoặc RACI
        - Có nhưng cộng sai, hoặc có dòng RACI thiếu/nhiều A
        - Cộng đúng, có dự phòng và so trần; mỗi dòng RACI đúng một A
        - Như mức 2, kế toán đã ghi nguồn chi cần đối chiếu, RACI có cột C và I hợp lý
  questions:
    - q: Phương án có điểm tác động 3, khả thi 2, cấp thiết 3. Điểm theo công thức 0,5 × tác động + 0,3 × khả thi + 0,2 × cấp thiết là bao nhiêu?
      options: ["2,7", "2,5", "8,0"]
      answer: 0
      explain: 0,5 × 3 + 0,3 × 2 + 0,2 × 3 = 1,5 + 0,6 + 0,6 = 2,7. Con số 8 là cộng thẳng ba điểm, không có trọng số.
    - q: "Mục tiêu nào viết đúng kiểu SMART?"
      options:
        - "Nâng cao chất lượng ứng dụng CNTT trong toàn trường"
        - "Đến 28/02/2027, dòng lỗi trong danh sách học sinh giảm từ 46/620 xuống tối đa 10/620, văn thư đo bằng cùng bộ quy tắc"
        - "100% giáo viên sử dụng thành thạo AI"
      answer: 1
      explain: Phương án 2 có chỉ số, mẫu số, đầu kỳ, đích, hạn và người đo. "Thành thạo" và "nâng cao chất lượng" không đo được.
    - q: Một dòng RACI có cả HT và PHT cùng là A. Nên xử lý thế nào?
      options:
        - Giữ nguyên để hai người cùng chịu trách nhiệm cho chắc
        - Chọn một người là A, người kia chuyển thành C hoặc R
        - Xóa cả hai, để tổ trưởng là A
      answer: 1
      explain: Mỗi việc chỉ có một người chịu trách nhiệm cuối. Hai A dễ dẫn tới đùn đẩy; người còn lại vẫn tham gia với vai trò R hoặc C.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập, 34 giáo viên, 5 tổ A–E, khoảng 620 học sinh) có kế hoạch năm học 2026–2027 dài 22 trang với **14 mục tiêu**. Mục tiêu nào cũng bắt đầu bằng "nâng cao", "đẩy mạnh", "tăng cường". Không mục tiêu nào có số đầu kỳ.

Tháng 12/2026, khi sơ kết học kỳ I, Ban Giám hiệu không trả lời được câu hỏi đơn giản: "Học kỳ I mình đã tiến bộ ở đâu?". Mỗi tổ báo cáo theo cách hiểu riêng. Kinh phí đã chi gần hết cho một đợt mua thiết bị, trong khi việc giáo viên kêu nhiều nhất là nhập dữ liệu hai lần và báo cáo tuần mất thời gian.

Hệ quả khi làm sai:

- Nguồn lực rải đều cho 14 việc, việc nào cũng làm dở.
- Không có số đầu kỳ nên cuối năm không chứng minh được tiến bộ, chỉ còn nhận xét cảm tính.
- Một việc có hai người "cùng chịu trách nhiệm", đến hạn thì mỗi người nghĩ người kia đã làm.
- Mua sắm vượt khả năng sử dụng: thiết bị có nhưng thiếu người vận hành và học liệu.

Mục tiêu của bài: trong 90 phút, Ban Giám hiệu đi từ dữ kiện có nguồn đến **tối đa 3 trọng tâm** cho học kỳ II, mỗi trọng tâm có một mục tiêu đo được, ngân sách dự kiến không vượt trần và bảng phân công rõ người chịu trách nhiệm cuối. Mọi số liệu trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

Chiến lược năm học là **chọn việc không làm** cũng nhiều như chọn việc sẽ làm. Bốn công cụ trong bài nối với nhau thành một chuỗi:

1. **SWOT** trả lời "mình đang ở đâu" bằng dữ kiện.
2. **Chấm điểm phương án** trả lời "làm gì trước" bằng một công thức mọi người cùng thấy.
3. **SMART** biến trọng tâm thành con số kiểm tra được.
4. **Ngân sách dự kiến và RACI** trả lời "lấy gì để làm, ai làm, ai chịu trách nhiệm".

Ẩn dụ: một gia đình có 10 việc muốn làm trong năm nhưng chỉ một khoản tiết kiệm. Họ không chia đều mỗi việc một ít. Họ xem nhà đang hỏng chỗ nào (SWOT), chọn sửa mái trước (trọng tâm), ghi rõ "trước mùa mưa, hết dột ở 3 phòng" (SMART), tính tiền thợ cộng dự phòng (ngân sách), và một người đứng ra giám sát (A trong RACI).

Phân biệt các thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Điểm mạnh / điểm yếu (S/W) | Điều **bên trong** trường kiểm soát được: con người, quy trình, dữ liệu, cơ sở vật chất | Chính sách của cấp trên |
| Cơ hội / thách thức (O/T) | Điều **bên ngoài**: chủ trương, lớp bồi dưỡng của cấp trên, biến động dân số, xu hướng công nghệ | Việc trường tự quyết |
| Baseline (giá trị đầu kỳ) | Con số đo **trước** khi bắt đầu, có ngày đo | Con số ước lượng "khoảng chừng" |
| Mẫu số | Tổng dùng để chia khi tính tỷ lệ (ví dụ 620 dòng dữ liệu) | Luôn là 100% |
| Ngân sách dự kiến | Bảng ước tính để Ban Giám hiệu cân nhắc | Dự toán đã được duyệt |
| A (Accountable) | Người chịu trách nhiệm cuối, ký nhận kết quả | Người làm nhiều nhất |

Ví dụ đúng: "W – 46/620 dòng dữ liệu học sinh có lỗi (7,4%), văn thư kiểm ngày 15/9/2026." Có số, mẫu số, ngày, người đo.

Phản ví dụ: "W – giáo viên còn ngại công nghệ." Không có dữ kiện, dễ biến thành nhận xét về con người, và không gợi ra việc cần làm. Nếu muốn giữ ý này, đưa vào cột "Cần kiểm tra" rồi đo bằng khảo sát tự đánh giá ở bài M05.

## 3. Quan sát trực quan

Ban Giám hiệu đã chấm 6 phương án theo thang 1–3 (dữ liệu giả lập):

| # | Phương án | Tác động | Khả thi | Cấp thiết | Điểm |
|---|---|---:|---:|---:|---:|
| PA1 | Giảm thời gian báo cáo lặp | 2 | 3 | 3 | 2,5 |
| PA2 | Bồi dưỡng GV dùng học liệu số có kiểm chứng | 3 | 2 | 2 | 2,5 |
| PA3 | Mua 10 màn hình tương tác | 2 | 1 | 1 | 1,5 |
| PA4 | Chuẩn hóa dữ liệu học sinh trước khi dùng học bạ số | 3 | 2 | 3 | 2,7 |
| PA5 | Xây phòng STEM | 2 | 1 | 1 | 1,5 |
| PA6 | Quy ước kênh liên lạc phụ huynh | 2 | 3 | 2 | 2,3 |

Điểm = 0,5 × tác động + 0,3 × khả thi + 0,2 × cấp thiết. Ví dụ PA1: 1,0 + 0,9 + 0,6 = 2,5.

<figure class="visual">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="m01-fig1-t m01-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m01-fig1-t">Điểm có trọng số của 6 phương án và ngưỡng chọn 3 trọng tâm</title>
  <desc id="m01-fig1-d">Biểu đồ thanh ngang, trục điểm từ 0 đến 3. PA4 đạt 2,7; PA1 2,5; PA2 2,5; PA6 2,3; PA3 1,5; PA5 1,5. Đường gạch đứng tại 2,4 tách ba phương án được chọn (PA4, PA1, PA2, thanh tô đậm có chữ "Chọn") với ba phương án không chọn (thanh nhạt viền gạch).</desc>
  <style>
    .m01l{font:13px system-ui,sans-serif;fill:#10233f}
    .m01s{font:12px system-ui,sans-serif;fill:#334}
    .m01h{font:700 14px system-ui,sans-serif;fill:#10233f}
    .m01on{fill:#1f3a5f}
    .m01off{fill:#e8edf3;stroke:#1f3a5f;stroke-width:1.5;stroke-dasharray:5 3}
    .m01ax{stroke:#334;stroke-width:1}
  </style>
  <text x="10" y="22" class="m01h">Điểm có trọng số (thang 1–3)</text>
  <line x1="200" y1="40" x2="200" y2="270" class="m01ax"/>
  <line x1="200" y1="270" x2="660" y2="270" class="m01ax"/>
  <text x="196" y="288" class="m01s">0</text><text x="346" y="288" class="m01s">1</text><text x="496" y="288" class="m01s">2</text><text x="646" y="288" class="m01s">3</text>
  <line x1="350" y1="266" x2="350" y2="274" class="m01ax"/><line x1="500" y1="266" x2="500" y2="274" class="m01ax"/><line x1="650" y1="266" x2="650" y2="274" class="m01ax"/>
  <text x="10" y="66" class="m01l">PA4 Dữ liệu học sinh</text><rect x="200" y="50" width="405" height="24" class="m01on"/><text x="612" y="67" class="m01l">2,7 Chọn</text>
  <text x="10" y="102" class="m01l">PA1 Báo cáo lặp</text><rect x="200" y="86" width="375" height="24" class="m01on"/><text x="582" y="103" class="m01l">2,5 Chọn</text>
  <text x="10" y="138" class="m01l">PA2 Học liệu số</text><rect x="200" y="122" width="375" height="24" class="m01on"/><text x="582" y="139" class="m01l">2,5 Chọn</text>
  <text x="10" y="174" class="m01l">PA6 Kênh phụ huynh</text><rect x="200" y="158" width="345" height="24" class="m01off"/><text x="566" y="175" class="m01s">2,3</text>
  <text x="10" y="210" class="m01l">PA3 Màn hình</text><rect x="200" y="194" width="225" height="24" class="m01off"/><text x="432" y="211" class="m01s">1,5</text>
  <text x="10" y="246" class="m01l">PA5 Phòng STEM</text><rect x="200" y="230" width="225" height="24" class="m01off"/><text x="432" y="247" class="m01s">1,5</text>
  <line x1="560" y1="40" x2="560" y2="262" stroke="#a33" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="470" y="36" class="m01s">ngưỡng 2,4</text>
  <text x="10" y="310" class="m01s">Thanh tô đậm có chữ "Chọn" = trọng tâm; thanh nhạt viền gạch = để sau. Mỗi đơn vị điểm dài 150 điểm ảnh.</text>
</svg>
<figcaption>Hình 1. Điểm có trọng số của 6 phương án, ba trọng tâm nằm bên phải ngưỡng (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát ba điều:

- Hai phương án mua sắm (PA3, PA5) có tác động không thấp nhưng **khả thi** chỉ 1 vì thiếu kinh phí và người vận hành. Công thức không loại bỏ chúng mãi mãi; chúng được để sang đề án trung hạn.
- PA1 và PA2 bằng điểm nhau nhưng lý do khác nhau: PA1 dễ làm, PA2 tác động lớn. Đọc từng cột, không chỉ đọc tổng.
- PA6 chỉ kém ngưỡng 0,1 điểm và lại **chưa có số đầu kỳ** (xem SWOT ở mục 5). Việc đầu tiên cho PA6 là đo, chưa phải làm.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: giấy A3 + bảng tính | Họp Ban Giám hiệu, điền bộ mẫu in, nhập điểm vào bảng tính có công thức | Thấp | Mọi trường, không cần mạng khi họp | Mất công gõ lại nếu ghi giấy | **Mặc định**; đủ để làm toàn bộ bài |
| AI chat | Dán dữ kiện tổng hợp để AI xếp SWOT, tính điểm, viết nháp SMART bằng câu lệnh `p-m01` | Miễn phí/trả phí tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được trường cho phép | Có thể bịa số đầu kỳ hoặc thêm văn bản; phải kiểm từng số | Khi đã có dữ kiện đúng, cần bản nháp lời văn nhanh |
| AI Agent | Đọc tệp CSV ngân sách giả, tạo bảng tính có công thức, xuất bản Markdown | Cần môi trường Agent được cấp quyền | Ít trường có sẵn | Không được để Agent tự gửi hay tự nộp kế hoạch | Khi lặp lại cho nhiều trường trong cụm, có người kiểm |
| Nền tảng sẵn có | Lab L02 (RACI) và Lab L12 (phân bổ nguồn lực 4 trụ cột) của website; phần mềm quản lý trường nếu đã có chức năng kế hoạch | Không phát sinh | Chạy trên trình duyệt | Lab là mô phỏng, không lưu lên máy chủ | Khi tập huấn hoặc muốn kiểm tra nhanh RACI và phân bổ |

Phần cốt lõi **không cần AI**: chấm điểm, cộng ngân sách và kiểm RACI là phép tính bảng tính làm chính xác hơn. AI hữu ích nhất ở bước viết lại mục tiêu cho gọn và gợi ý dòng TOWS, sau khi người làm đã có dữ kiện đúng.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Excel làm tương tự, khác biệt ghi ở cuối mục. Tải bộ mẫu in được `tpl-ke-hoach-trong-tam` trước khi bắt đầu.

**Bước 1. Thu dữ kiện tổng hợp.** PHT gom số liệu đã có, **bỏ tên người**, ghi nguồn và ngày đo. Dữ kiện mẫu của Trường Minh Họa:

| Dữ kiện | Nguồn, ngày |
|---|---|
| 28/34 GV dùng tài khoản công vụ hằng tuần | Khảo sát nội bộ, 10/2026 |
| 46/620 dòng danh sách học sinh có lỗi (trùng mã, thiếu lớp, sai ngày, khoảng trắng thừa) | Văn thư kiểm, 15/9/2026 |
| PHT mất trung bình 180 phút/tuần tổng hợp báo cáo | Đo 2 tuần, 11/2026 |
| 0/5 tổ có học liệu số đã qua phản biện tổ | Rà kho học liệu, 11/2026 |
| Cấp trên mở lớp bồi dưỡng năng lực số học kỳ II | Thông báo nội bộ (giả lập) |
| Phụ huynh nhắn tin ngoài giờ "tăng" | **Chưa có số liệu** |

- Kết quả nhìn thấy: một bảng 2 cột, mỗi dòng có nguồn.
- Lỗi thường gặp: chép nguyên báo cáo có tên giáo viên. Cách sửa: chỉ giữ số tổng hợp theo trường hoặc theo tổ.

**Bước 2. Xếp vào SWOT.** Hỏi cho mỗi dòng: "Trường có tự thay đổi được điều này không?" Có → S hoặc W. Không → O hoặc T.

| Ô | Nhận định | Dữ kiện |
|---|---|---|
| S | Đa số GV đã quen tài khoản công vụ | 28/34 (82,4%) |
| W | Dữ liệu học sinh chưa sạch | 46/620 dòng lỗi (7,4%) |
| W | Báo cáo tuần tốn thời gian | 180 phút/tuần |
| W | Học liệu số chưa qua phản biện | 0/5 tổ |
| O | Lớp bồi dưỡng năng lực số học kỳ II | Thông báo của cấp trên |
| T | Học bạ số cần dữ liệu đúng từ đầu | Yêu cầu của học bạ số (phổ thông) |
| Cần kiểm tra | Tin nhắn phụ huynh ngoài giờ | Chưa đo |

- Lỗi thường gặp: ghi "thiếu kinh phí" vào T. Kinh phí phân bổ cho trường là điều kiện bên ngoài, nhưng cách chi là việc bên trong. Ghi rõ hai ý tách nhau.

**Bước 3. Ghép TOWS để ra phương án.** S + O: dùng thói quen tài khoản công vụ để tham gia lớp bồi dưỡng → PA2. W + T: dữ liệu chưa sạch gặp yêu cầu học bạ số → PA4 (phòng ngừa ngay). W + O: báo cáo tuần chậm → áp SOP bài M04 → PA1. Kết quả: danh sách 6 phương án như bảng ở mục 3.

**Bước 4. Chấm điểm bằng bảng tính.** Tạo trang "ChamDiem": cột A tên phương án, B tác động, C khả thi, D cấp thiết. Ô E2:

```
=0,5*B2+0,3*C2+0,2*D2
```

Bảng tính đặt ngôn ngữ Việt Nam dùng dấu phẩy thập phân và dấu `;` phân cách. Nếu báo lỗi, đổi thành `=0.5*B2+0.3*C2+0.2*D2`. Ô F2 xếp hạng: `=RANK(E2;E$2:E$7)`. Ô G2:

```
=IF(F2>3;"";IF(COUNTIF(F$2:F$7;"<="&F2)>3;"HÒA – Ban Giám hiệu chọn";"Chọn"))
```

Công thức đếm xem có bao nhiêu phương án xếp hạng bằng hoặc cao hơn dòng đang xét. Nếu con số đó vượt 3, nghĩa là có hòa điểm ở ranh giới, bảng không tự chọn.

- Kết quả nhìn thấy: PA4 hạng 1 (2,7), PA1 và PA2 cùng hạng 2 (2,5), PA6 hạng 4 (2,3). Đúng 3 dòng "Chọn".
- Lỗi thường gặp: cộng thẳng ba cột (PA4 thành 8). Kiểm nhanh: điểm luôn nằm trong khoảng 1,0–3,0.

**Bước 5. Viết mục tiêu SMART.** Mỗi trọng tâm một mục tiêu, lấy đầu kỳ từ Bước 1:

| Mã | Mục tiêu | Đầu kỳ | Đích | Hạn | Người đo |
|---|---|---|---|---|---|
| G1 (PA4) | Giảm dòng lỗi danh sách học sinh, đo bằng cùng 4 quy tắc kiểm | 46/620 (7,4%) | ≤ 10/620 (≤ 1,6%) | 28/02/2027 | Văn thư |
| G2 (PA1) | Giảm thời gian PHT tổng hợp báo cáo tuần theo SOP bài M04 | 180 phút/tuần | ≤ 144 phút/tuần (giảm 20%) | Sau 4 tuần, 29/01/2027 | PHT tự ghi |
| G3 (PA2) | Mỗi tổ có ít nhất 2 học liệu số đã qua phản biện tổ, có ghi nguồn | 0/5 tổ | 5/5 tổ | 15/5/2027 | Tổ trưởng báo, PHT kiểm |

Kiểm tra số: 10/620 = 1,6%; 180 × 0,8 = 144. Nếu sĩ số thay đổi, ghi lại mẫu số tại ngày đo.

- Lỗi thường gặp: viết đích theo cá nhân ("mỗi GV có 2 học liệu"). G3 đo theo tổ để không biến thành xếp hạng người.

**Bước 6. Lập ngân sách dự kiến.** Mở tệp `ds-ngan-sach-du-kien` (CSV, đơn vị nghìn đồng) bằng bảng tính. Cột G là thành tiền = số lượng × đơn giá, ví dụ G2 `=E2*F2`. Thêm 4 ô bên dưới:

| Ô | Ý nghĩa | Công thức | Kết quả mẫu |
|---|---|---|---:|
| G7 | Cộng | `=SUM(G2:G6)` | 9.000 |
| G8 | Dự phòng 10% | `=ROUND(G7*10%;0)` | 900 |
| G9 | Tổng | `=G7+G8` | 9.900 |
| G10 | Trần (giả lập) | nhập tay | 12.000 |
| G11 | Còn lại | `=G10-G9` | 2.100 |

- Kết quả nhìn thấy: còn lại dương, kế hoạch nằm trong trần.
- Lỗi thường gặp: coi bảng này là dự toán đã duyệt. Đây là ước tính; nguồn chi và định mức do kế toán đối chiếu quy chế chi tiêu nội bộ và quy định tài chính hiện hành (cần kiểm tra văn bản). Dòng NS04 cố ý ghi "Chưa xác định" để kế toán phải trả lời.

**Bước 7. Lập RACI và tự kiểm A.** Mở Lab L02 hoặc tạo bảng:

| Việc | HT | PHT | Tổ trưởng | Kế toán | Văn thư | GVCN |
|---|---|---|---|---|---|---|
| Rà, sửa dữ liệu học sinh theo 4 quy tắc (G1) | I | A | | | R | C |
| Vận hành SOP báo cáo tuần (G2) | I | A | R | | | |
| Tổ chức phiên phản biện học liệu (G3) | I | A | R | | | C |
| Lập và đối soát ngân sách dự kiến | A | C | | R | I | |
| Đo chỉ số giữa kỳ, báo cáo hội đồng | A | R | C | I | I | I |

Thêm cột kiểm ở cuối mỗi dòng: `=IF(COUNTIF(B2:G2;"A")<>1;"LỖI: cần đúng một A";"")`.

- Lỗi thường gặp: để HT là A cho mọi việc. HT vẫn là người phê duyệt kế hoạch chung, nhưng từng việc nên giao A cho người gần công việc nhất để quyết nhanh.

**Bước 8. Lấy ý kiến, duyệt và công bố nội bộ.** PHT gửi bản dự thảo cho tổ trưởng góp ý trong 3 ngày làm việc, tổng hợp ý kiến, sửa, trình HT duyệt theo quy chế dân chủ của trường. Bản AI (nếu có) phải gắn nhãn "BẢN NHÁP" cho đến khi HT duyệt. Không công bố ra ngoài trường bảng ngân sách chưa duyệt.

Khác biệt Excel: công thức `RANK`, `COUNTIF`, `ROUND`, `SUM` giống nhau. Nếu dùng Excel tiếng Anh, dấu phân cách là `,`. Lab L12 của website cho phép nhập ngân sách và xem cảnh báo khi phần thiết bị vượt 60% trong lúc trụ cột con người còn yếu.

**SOP lập kế hoạch trọng tâm (bản tóm tắt):**

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Thu dữ kiện tổng hợp, bỏ tên người | PHT | HT | Tuần 1 tháng 12 |
| 2 | Lập SWOT có nguồn, tách dòng "Cần kiểm tra" | PHT, tổ trưởng | HT | Tuần 2 |
| 3 | Họp chấm điểm, chọn ≤ 3 trọng tâm, ghi lý do | Ban Giám hiệu | HT | Tuần 2 |
| 4 | Viết SMART có baseline | PHT | HT | Tuần 3 |
| 5 | Lập ngân sách dự kiến, so trần | Kế toán | HT | Tuần 3 |
| 6 | Lập RACI, kiểm mỗi dòng một A | PHT | HT | Tuần 3 |
| 7 | Lấy ý kiến tổ, sửa, duyệt | PHT | HT | Tuần 4 |
| 8 | Đo giữa kỳ, điều chỉnh | Người đo từng mục tiêu | HT | Giữa học kỳ II |

## 6. Thực hành có hướng dẫn

Đầu vào: bộ mẫu `tpl-ke-hoach-trong-tam` (in hoặc mở trên máy), tệp `ds-ngan-sach-du-kien`, Lab L02 và Lab L12.

1. Mở Lab L02, chọn cấp học của mình, bấm nạp mẫu. Lab có 2 lỗi cố ý. Sửa đến khi mỗi nhiệm vụ có đúng một A.
2. Trên bảng tính, nhập 6 phương án ở mục 3, gõ công thức Bước 4. Đối chiếu kết quả với Hình 1.
3. Đổi PA6 thành tác động 2, khả thi 3, cấp thiết 3. Đọc cột G: PA4 vẫn "Chọn"; PA1, PA2, PA6 hiện "HÒA – Ban Giám hiệu chọn" vì có 4 phương án cùng nằm trong nhóm hạng ≤ 2. Đổi lại như cũ.
4. Mở tệp ngân sách, thêm 4 ô ở Bước 6. Kết quả phải là 9.000 / 900 / 9.900 / còn 2.100.
5. Mở thư viện Prompt, chọn `p-m01`. Điền các biến: *truong*, *cap_hoc*, *nam_hoc*, *du_kien_swot*, *phuong_an*, *tran_ngan_sach*, *vai_tro*, *hang_muc_ngan_sach*. Dùng ví dụ giả lập có sẵn. Dán vào công cụ AI được trường cho phép (nếu có).
6. So bản nháp AI với bảng tính của mình theo checklist mục 7. Đánh dấu mọi số khác nhau.
7. Mở Lab L12, nhập trần 12 (triệu đồng) và thử dồn phần lớn cho thiết bị. Đọc cảnh báo đánh đổi rồi chép một câu kết luận vào phần ghi chú kế hoạch.

Thay bằng số liệu thật của trường chỉ khi làm trên tài khoản công vụ, đã bỏ tên người, và không dán bảng ngân sách thật lên AI công cộng.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (tóm tắt một trang):

> Học kỳ II 2026–2027, Trường Minh Họa tập trung 3 việc: G1 dữ liệu học sinh từ 46/620 dòng lỗi xuống ≤ 10/620 trước 28/02/2027 (A: PHT); G2 báo cáo tuần từ 180 xuống ≤ 144 phút sau 4 tuần (A: PHT); G3 5/5 tổ có ≥ 2 học liệu đã phản biện trước 15/5/2027 (A: PHT). Ngân sách dự kiến 9.900 nghìn đồng gồm dự phòng 10%, trong trần 12.000. Việc kênh phụ huynh chưa có số đầu kỳ, giao đo trong tháng 1. Hai phương án mua sắm chuyển sang đề án trung hạn.

Checklist trước khi trình duyệt:

- [ ] Mỗi dòng SWOT có dữ kiện và nguồn; dòng chưa có số nằm ở "Cần kiểm tra".
- [ ] Không quá 3 trọng tâm; nếu hòa điểm có biên bản lý do chọn.
- [ ] Mỗi mục tiêu có chỉ số, mẫu số, đầu kỳ có ngày đo, đích, hạn, người đo.
- [ ] Ngân sách có cộng, dự phòng, tổng, trần, còn lại; không có định mức do AI tự thêm.
- [ ] Mỗi dòng RACI đúng một A.
- [ ] Không có tên giáo viên, học sinh; không có mục tiêu xếp hạng cá nhân.
- [ ] Căn cứ trích dẫn đều có trong sổ tay pháp lý của trường và còn hiệu lực.
- [ ] Bản nháp AI (nếu có) đã gắn nhãn và đối chiếu từng số.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | 6 phương án như mục 3 | PA4 2,7; PA1 2,5; PA2 2,5; PA6 2,3; PA3 và PA5 1,5; chọn PA4, PA1, PA2 |
| 2 | PA6 đổi thành (2, 3, 3) | PA6 = 2,5, cùng hạng 2 với PA1, PA2; PA4 vẫn "Chọn", ba dòng PA1, PA2, PA6 hiện "HÒA – Ban Giám hiệu chọn", không tự chọn 4 |
| 3 | PA3 đổi khả thi từ 1 lên 3 | PA3 = 1,0 + 0,9 + 0,2 = 2,1; vẫn không được chọn |
| 4 | Tệp ngân sách mẫu | Cộng 9.000; dự phòng 900; tổng 9.900; còn lại 2.100 |
| 5 | Thêm dòng 10 màn hình × 25.000 | Cộng 259.000; dự phòng 25.900; tổng 284.900; còn lại −272.900 → báo vượt trần |
| 6 | Dòng G2 trong RACI có cả HT và PHT là A | Cột kiểm báo "LỖI: cần đúng một A" |
| 7 | Mục tiêu kênh phụ huynh không có số đầu kỳ | Ghi "CHƯA CÓ BASELINE – cần đo", không đặt đích |

Cách phát hiện sai nhanh: nếu có điểm lớn hơn 3, công thức đang cộng thẳng. Nếu "còn lại" bằng trần trừ cộng (2.100 + 900 = 3.000), bảng quên dự phòng. Nếu một mục tiêu có đích nhưng không có ngày đo đầu kỳ, mục tiêu đó chưa SMART.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: giữa học kỳ, trường nhận thêm một khoản kinh phí nhỏ. Không thêm trọng tâm thứ tư ngay. Chạy lại Bước 4 với khả thi mới; nếu một phương án vượt ngưỡng, Ban Giám hiệu cân nhắc thay thế, ghi lý do. Trường không có mạng khi họp: dùng bộ mẫu in khổ A3, chấm điểm bằng máy tính cầm tay, PHT nhập vào bảng tính một lần sau họp.

### Mầm non
Trọng tâm thường gặp: dữ liệu suất ăn bán trú, kết nối phụ huynh minh bạch, hoạt động chơi mà học không lạm dụng màn hình. SWOT lấy từ số liệu suất ăn, khảo sát hài lòng phụ huynh (dữ liệu tổng hợp). Mức độ chuyển đổi số chỉ dùng "bộ tự đánh giá nội bộ", không lấy QĐ 1904 làm chuẩn. Điều lệ trường mầm non là văn bản riêng, không dùng TT 15/2026. RACI gồm Ban Giám hiệu, kế toán, nhân viên y tế, tổ bếp, giáo viên. Không đưa dữ liệu sức khỏe từng trẻ vào bảng SWOT.

### Tiểu học
Trọng tâm thường gặp: dữ liệu học sinh trước học bạ số, nhận xét học sinh, bồi dưỡng đồng đẳng 15 phút/tuần. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; mục tiêu không đặt theo tỷ lệ học sinh đạt mức nào. Khi dùng bộ chỉ số CĐS (QĐ 4725), chỉ ghi "tham chiếu QĐ 4725, cần đối chiếu bản gốc", không tự gán mức đạt. Mục tiêu đo theo khối, không theo từng giáo viên.

### THCS
Trọng tâm thường gặp: kiểm tra đánh giá, kế hoạch bài dạy điện tử, tư vấn ôn tập lớp 9. Khi lập lịch và nguồn lực cho cuối kỳ, lưu ý TT 89/2026 (Điều 20 khoản 5) có nội dung Sở ra đề chung cuối kỳ một số môn lớp 9; đọc nguyên văn trước khi đặt mục tiêu. Đánh giá học sinh theo TT 22/2021 đã được TT 89/2026 sửa đổi. Không đặt mục tiêu kiểu "tỷ lệ đỗ vào lớp 10 đạt X%" làm chỉ tiêu ép tổ.

### THPT
Trọng tâm thường gặp: quản trị dữ liệu, ôn tập lớp 12, hướng nghiệp có thông tin kiểm duyệt. Chỉ thị 37/CT-TTg nêu không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng; vì vậy mục tiêu nên đo quá trình (số buổi ôn đúng kế hoạch, số học sinh được tư vấn một-một theo nhu cầu) thay vì chỉ một tỷ lệ kết quả. Không dùng dự báo của AI làm căn cứ phân lớp hay quyết định tự động.

**Cảnh báo pháp lý:** kế hoạch năm học phải căn cứ văn bản còn hiệu lực đã kiểm tra. QĐ 131/QĐ-TTg (2022) là đề án định hướng chuyển đổi số ngành, có một quyết định khác cùng số năm 2026, không nhầm. QĐ 4725/QĐ-BGDĐT là bộ chỉ số CĐS phổ thông/GDTX; bài này không trích tiêu chí cụ thể. Dữ kiện SWOT có thông tin về người phải xử lý đúng mục đích, tối thiểu (Luật 91/2025, Điều 3); NĐ 13/2023 đã hết hiệu lực, không dùng làm căn cứ. Định mức chi và thủ tục dự toán theo quy định hiện hành (cần kiểm tra văn bản). Các trích dẫn trong bài chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo ở cấp trường và tổ, không xếp hạng cá nhân; baseline lấy từ kế hoạch cũ): số mục tiêu có giá trị đầu kỳ / tổng số mục tiêu (cũ: 0/14; mới: 3/3); số mục tiêu đo được ở giữa kỳ; số dòng RACI lỗi khi kiểm (đích 0); số hạng mục ngân sách đã có kế toán xác nhận nguồn / tổng hạng mục; thời gian họp chốt trọng tâm (phút). Mục tiêu ví dụ: giữa học kỳ II có số đo cho cả 3 mục tiêu; không hứa trước mức tiến bộ.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho HT hoặc PHT hướng dẫn tổ trưởng (người được hướng dẫn tự thao tác, người hướng dẫn đặt câu hỏi, không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu 14 mục tiêu cũ, hỏi "mục tiêu nào đo được?" | "Nếu cuối năm hỏi tiến bộ, ta lấy số ở đâu?" |
| 5–13 | Bản chất: phân biệt bên trong/bên ngoài, có nguồn/chưa có nguồn bằng 6 thẻ dữ kiện | "Thẻ 'GV ngại công nghệ' thuộc ô nào? Sai ở đâu?" |
| 13–23 | Demo: chấm 2 phương án trên bảng tính, cho tổ trưởng đọc kết quả | "Vì sao PA3 tác động 2 mà vẫn để sau?" |
| 23–38 | Thực hành theo cặp: mỗi cặp viết 1 mục tiêu SMART cho tổ mình và 1 dòng RACI | "Đầu kỳ của mục tiêu này đo ngày nào? Ai là A?" |
| 38–45 | Phản hồi: hai cặp đổi bài, kiểm bằng checklist mục 7 | "Khi nào không nên dùng AI ở bài này? Ai duyệt?" |

Hoạt động đồng đẳng: hai tổ trưởng kiểm mục tiêu của nhau bằng 5 câu S-M-A-R-T, mỗi câu trả lời "có/chưa" kèm chỗ cần sửa. Hỗ trợ 1:1: với người chưa quen bảng tính, in sẵn bảng chấm điểm, để họ tính bằng máy tính cầm tay rồi tự gõ công thức cho một dòng; người hỗ trợ chỉ hỏi "ô nào là tác động?".

Phiên 15 phút (khi ít thời gian): 3 phút vấn đề, 4 phút demo chấm điểm, 5 phút mỗi người sửa một mục tiêu cũ thành SMART, 3 phút kiểm bằng checklist.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Rubric chỉ dùng để tự cải tiến, không quy đổi thành xếp loại người.

Minh chứng nộp:

- **P2**: bảng RACI đã kiểm (ảnh Lab L02 hoặc tệp CSV), không có dòng lỗi A.
- **P7** (đề án cuối khóa): SWOT có nguồn, bảng chấm điểm, 3 mục tiêu SMART, ngân sách dự kiến có trần, phần rủi ro gồm "phương án mua sắm để sau và lý do".

Hành động tiếp theo: trong 2 tuần, đo baseline còn thiếu (kênh phụ huynh); trong 30 ngày, họp Ban Giám hiệu đọc số giữa chừng của G2 (vì G2 có hạn sớm nhất) và quyết định giữ hay điều chỉnh.
