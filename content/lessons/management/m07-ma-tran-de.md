---
id: pb-m07-ma-tran-de
kind: playbook
code: M07
title: Đề kiểm tra bám mục tiêu – ma trận, đặc tả, đáp án và phản biện
summary: Tổ trưởng nhận đề do AI soạn nháp có 7/13 câu dồn vào một mục tiêu, tổng 10,5 điểm và một đáp án sai. Bài này thay bằng quy trình ma trận → đặc tả → câu hỏi → đáp án → phản biện độc lập → duyệt, có bảng tính tự báo lỗi tổng câu, tổng điểm và mục tiêu bị bỏ trống.
levels: [MN, TH, THCS, THPT]
roles: [TTCM, GV, PHT]
proficiency: thanh-thao
objectives:
  - Lập ma trận đề có tổng số câu, tổng điểm và tỷ lệ điểm theo mức khớp khung tổ đã thống nhất
  - Viết bản đặc tả nêu rõ mỗi câu đo yêu cầu cần đạt nào, ở mức nào, bao nhiêu điểm
  - Tổ chức phản biện độc lập phát hiện được đáp án sai, câu ngoài phạm vi và câu gắn sai mức trước khi duyệt
  - Viết SOP 8 bước có người làm, người chịu trách nhiệm, hạn và quy tắc bảo mật đề
prerequisites:
  - Biết nhập ô và công thức SUM trong bảng tính
  - Có kế hoạch dạy học của tổ và danh sách yêu cầu cần đạt của phần kiến thức cần kiểm tra
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L10]
promptIds: [p-m07]
resourceIds: [tpl-m07-ma-tran-dac-ta, ds-m07-ma-tran-de]
legalRefs:
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đã được sửa đổi bởi TT 89/2026
  - id: tt89-2026
    article: Điều 15 – kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc
  - id: tt89-2026
    article: Điều 20 khoản 5 – Sở ra đề chung cuối kỳ một số môn lớp 9, 12
  - id: tt89-2026
    article: Điều 21 – nhà trường coi, chấm, chịu trách nhiệm
  - id: ct37-2026
    article: Phòng, chống gian lận bằng AI, thiết bị công nghệ cao
  - id: tt27-2020
    article: Quy định đánh giá học sinh tiểu học – đã được sửa đổi bởi TT 89/2026
keywords: [ma trận đề, bản đặc tả, đề kiểm tra, khảo thí, đáp án, phản biện đề, câu hỏi lệch mục tiêu, mức độ câu hỏi, ngân hàng câu hỏi, exam studio]
assessment:
  rubric:
    - criterion: Ma trận khớp khung
      levels:
        - Chưa có ma trận hoặc ma trận không có tổng
        - Có ma trận nhưng tổng câu hoặc tổng điểm lệch khung
        - Tổng câu, tổng điểm khớp; mọi mục tiêu đều có câu
        - Như mức 2, có cột kiểm tra tự động và giải thích được tỷ lệ điểm theo mức
    - criterion: Bản đặc tả
      levels:
        - Không có đặc tả
        - Có đặc tả chung chung, không chỉ ra câu nào đo yêu cầu nào
        - Mỗi câu gắn một yêu cầu cần đạt, một mức, số điểm khớp ma trận
        - Như mức 2, có mô tả minh chứng mong đợi và lỗi thường gặp của học sinh
    - criterion: Đáp án và phản biện
      levels:
        - Đáp án chưa ai kiểm
        - Người soạn tự kiểm lại đáp án của mình
        - Người thứ hai giải độc lập, ghi phiếu phản biện, người soạn sửa
        - Như mức 2, có phân tích câu hỏi sau kiểm tra và cập nhật ngân hàng câu hỏi
    - criterion: Bảo mật và quy trình
      levels:
        - Dán đề hoàn chỉnh lên công cụ AI công cộng hoặc gửi qua nhóm chat
        - Có hạn nộp nhưng không rõ ai duyệt, ai giữ đề
        - SOP 8 bước có R/A, hạn, người giữ đề
        - Như mức 2, có phương án dự phòng khi kiểm tra trên máy tính và nhật ký phiên bản đề
  questions:
    - q: Bản nháp đề có 13 câu, tổng 10,5 điểm, khung tổ là 12 câu, 10 điểm. Việc đầu tiên cần làm là gì?
      options:
        - Chia lại điểm cho đủ 10 rồi in đề
        - Quay lại ma trận, sửa phân bố câu và điểm theo khung trước khi sửa từng câu
        - Bỏ câu cuối cùng cho đủ 12 câu
      answer: 1
      explain: Lỗi nằm ở phân bố, không ở một câu riêng lẻ. Sửa ma trận trước, rồi đặc tả, rồi mới chọn hoặc viết lại câu hỏi.
    - q: Đề kiểm tra nên dùng mấy mức độ câu hỏi?
      options:
        - Luôn đúng 4 mức cho mọi môn
        - Theo quy định và hướng dẫn hiện hành áp dụng cho môn, cấp học; tổ thống nhất tên và số mức
        - Bao nhiêu mức cũng được, miễn đủ 10 điểm
      answer: 1
      explain: Không áp cứng 4 mức cho tất cả môn. Tổ đối chiếu văn bản hiện hành và hướng dẫn chuyên môn rồi ghi rõ trong ma trận.
    - q: Ai nên phản biện đáp án của GV A?
      options:
        - Công cụ AI đã soạn đề
        - GV A tự đọc lại
        - GV B cùng tổ giải độc lập khi chưa xem đáp án, sau đó mới so sánh
      answer: 2
      explain: Người thứ hai giải độc lập mới phát hiện được đáp án sai và câu hai đáp án. AI có thể mắc cùng lỗi với bản nháp nó đã viết.
    - q: Cuối học kỳ, Sở ra đề chung cho một số môn lớp 9. Trường làm gì với ma trận của tổ?
      options:
        - Vẫn tự ra đề riêng thay cho đề của Sở
        - Không tự ra đề thay cho các môn đó; nhà trường vẫn tổ chức coi, chấm và chịu trách nhiệm theo quy định
        - Gửi ma trận của tổ để Sở dùng
      answer: 1
      explain: TT 89/2026 có nội dung Sở ra đề chung cuối kỳ một số môn lớp 9, 12 và nhà trường coi, chấm, chịu trách nhiệm. Ma trận tổ dùng cho các bài kiểm tra do trường ra.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn khảo thí
    name: null
    date: null
  - role: Chuyên môn Toán THCS
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường THCS giả lập) chuẩn bị bài kiểm tra giữa học kỳ I môn Toán 8. Khung tổ Toán–Tin đã thống nhất: **12 câu, 10 điểm, 4 mục tiêu**. GV A dùng công cụ AI soạn nháp cả đề trong 15 phút và gửi tổ trưởng (TTCM) lúc 21:00 để kịp in.

Tổ trưởng đếm lại bản nháp và thấy:

| Kiểm tra | Bản nháp AI | Khung tổ |
|---|---:|---:|
| Tổng số câu | 13 | 12 |
| Tổng điểm | 10,5 | 10 |
| Câu thuộc mục tiêu 1 (đa thức) | 7/13 = 53,8% | 4/12 = 33,3% |
| Câu thuộc mục tiêu 4 (bài toán thực tế) | 0 | 1 |
| Câu đáp án sai | 1 ("(x − 3)² = x² − 9") | 0 |
| Câu ngoài phạm vi kiểm tra | 1 (giải phương trình bậc hai) | 0 |

Hệ quả nếu in đề như vậy:

- Học sinh làm tốt phần đa thức được điểm cao dù chưa biết vận dụng vào bài toán thực tế. Điểm không còn cho biết học sinh đạt yêu cầu nào.
- Đáp án sai làm chấm sai cả lớp; sửa sau khi trả bài mất thời gian và mất niềm tin của phụ huynh.
- Đề hoàn chỉnh đã dán lên một công cụ AI công cộng và gửi qua tin nhắn: nguy cơ lộ đề.

Mục tiêu của bài: mỗi câu hỏi có lý do tồn tại (đo một yêu cầu cần đạt cụ thể), tổng câu và tổng điểm khớp khung, đáp án được một người thứ hai kiểm độc lập, và đề được duyệt trước khi in. Toàn bộ đề, mục tiêu và số liệu trong bài là **dữ liệu giả lập** do nhóm biên soạn viết; GV đối chiếu yêu cầu cần đạt trong Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025) trước khi dùng cho lớp thật.

## 2. Hiểu bản chất

Một đề kiểm tra là **một dụng cụ đo**. Ma trận là bản vẽ của dụng cụ đó: đo cái gì (mục tiêu), đo sâu đến đâu (mức độ), nặng bao nhiêu (điểm). Khi không có bản vẽ, người soạn – hoặc AI – sẽ viết những câu dễ viết nhất, thường là câu nhận biết, và bỏ qua phần khó viết như bài toán thực tế.

Ẩn dụ: đề kiểm tra như một chiếc cân. Nếu một đĩa cân nặng hơn từ trước khi đặt hàng, mọi lần cân đều sai, dù từng quả cân đều chuẩn.

Bốn sản phẩm hay bị gộp làm một:

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Ma trận đề | Bảng mục tiêu × mức độ, mỗi ô ghi số câu và số điểm, có tổng hàng, tổng cột | Danh sách câu hỏi |
| Bản đặc tả | Mỗi ô (hoặc mỗi câu) ghi yêu cầu cần đạt, minh chứng mong đợi, dạng câu | Ma trận viết dài hơn |
| Đáp án và hướng dẫn chấm | Đáp án đúng, các bước được điểm, cách cho điểm khi làm đúng một phần | Chỉ ghi kết quả cuối |
| Phản biện chuyên môn | Người thứ hai giải đề **không xem đáp án**, rồi so và ghi phiếu | Người soạn tự đọc lại |

**Mức độ câu hỏi**: dùng theo quy định và hướng dẫn hiện hành áp dụng cho môn và cấp học; **không áp cứng 4 mức cho mọi môn**. Ví dụ trong bài dùng 3 mức "Biết – Hiểu – Vận dụng" giống mặc định của Lab L10; tổ có thể đổi tên và số mức sau khi đối chiếu văn bản. Quy định đánh giá THCS, THPT là TT 22/2021, **đã được sửa đổi bởi TT 89/2026**; tiểu học là TT 27/2020, cũng đã được TT 89/2026 sửa đổi.

Ví dụ đúng: "Câu 12 (2,0 điểm) đo mục tiêu 4 – vận dụng hằng đẳng thức để viết biểu thức diện tích tăng thêm; minh chứng: học sinh viết được (x + 2)² − x² và rút gọn thành 4x + 4."

Phản ví dụ: "Câu 12: bài toán khó, 2 điểm." Không nói đo mục tiêu nào, không nói thế nào là đạt, người chấm thứ hai sẽ cho điểm khác.

## 3. Quan sát trực quan

Quan sát hai ma trận dưới đây. Đếm số câu từng hàng và tìm hàng nào trống hoàn toàn. Sau đó so tổng ở dòng cuối với khung 12 câu, 10 điểm.

<figure class="visual">
<svg viewBox="0 0 760 310" role="img" aria-labelledby="m07-fig1-t m07-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m07-fig1-t">Ma trận đề Toán 8: bản nháp AI và bản đã sửa</title>
  <desc id="m07-fig1-d">Hai bảng 4 mục tiêu nhân 3 mức Biết, Hiểu, Vận dụng, mỗi ô ghi số câu. Bản nháp AI: mục tiêu 1 có 5, 2, 0 câu; mục tiêu 2 có 2, 2, 0; mục tiêu 3 có 1, 0, 1; mục tiêu 4 không có câu nào. Tổng 13 câu, 10,5 điểm, lệch khung 12 câu, 10 điểm. Bản đã sửa: mục tiêu 1 có 3, 1, 0; mục tiêu 2 có 2, 1, 1; mục tiêu 3 có 1, 2, 0; mục tiêu 4 có 0, 0, 1. Tổng 12 câu, 10 điểm, khớp khung.</desc>
  <style>.g{fill:#fff;stroke:#1f3a5f;stroke-width:1.5}.z{fill:#fdecea;stroke:#a33;stroke-width:2;stroke-dasharray:5 3}.h{font:700 15px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.c{font:13px system-ui,sans-serif;fill:#334;text-anchor:middle}.n{font:700 16px system-ui,sans-serif;fill:#10233f;text-anchor:middle}</style>
  <text x="20" y="28" class="h">Bản nháp AI (chưa có ma trận)</text>
  <text x="400" y="28" class="h">Bản đã sửa theo ma trận</text>
  <g transform="translate(20,0)">
    <text x="125" y="58" class="c">Biết</text><text x="195" y="58" class="c">Hiểu</text><text x="265" y="58" class="c">Vận dụng</text>
    <text x="0" y="95" class="s">MT1 đa thức</text><text x="0" y="135" class="s">MT2 HĐT</text><text x="0" y="175" class="s">MT3 nhân tử</text><text x="0" y="215" class="s">MT4 thực tế</text>
    <rect x="90" y="70" width="70" height="40" class="g"/><rect x="160" y="70" width="70" height="40" class="g"/><rect x="230" y="70" width="70" height="40" class="g"/>
    <rect x="90" y="110" width="70" height="40" class="g"/><rect x="160" y="110" width="70" height="40" class="g"/><rect x="230" y="110" width="70" height="40" class="g"/>
    <rect x="90" y="150" width="70" height="40" class="g"/><rect x="160" y="150" width="70" height="40" class="g"/><rect x="230" y="150" width="70" height="40" class="g"/>
    <rect x="90" y="190" width="210" height="40" class="z"/>
    <text x="125" y="96" class="n">5</text><text x="195" y="96" class="n">2</text><text x="265" y="96" class="n">0</text>
    <text x="125" y="136" class="n">2</text><text x="195" y="136" class="n">2</text><text x="265" y="136" class="n">0</text>
    <text x="125" y="176" class="n">1</text><text x="195" y="176" class="n">0</text><text x="265" y="176" class="n">1</text>
    <text x="195" y="216" class="n">0 câu – mục tiêu bị bỏ</text>
    <text x="0" y="262" class="s">Cộng: 13 câu · 10,5 điểm → LỆCH khung (12 câu, 10 điểm)</text>
  </g>
  <g transform="translate(400,0)">
    <text x="125" y="58" class="c">Biết</text><text x="195" y="58" class="c">Hiểu</text><text x="265" y="58" class="c">Vận dụng</text>
    <text x="0" y="95" class="s">MT1 đa thức</text><text x="0" y="135" class="s">MT2 HĐT</text><text x="0" y="175" class="s">MT3 nhân tử</text><text x="0" y="215" class="s">MT4 thực tế</text>
    <rect x="90" y="70" width="70" height="40" class="g"/><rect x="160" y="70" width="70" height="40" class="g"/><rect x="230" y="70" width="70" height="40" class="g"/>
    <rect x="90" y="110" width="70" height="40" class="g"/><rect x="160" y="110" width="70" height="40" class="g"/><rect x="230" y="110" width="70" height="40" class="g"/>
    <rect x="90" y="150" width="70" height="40" class="g"/><rect x="160" y="150" width="70" height="40" class="g"/><rect x="230" y="150" width="70" height="40" class="g"/>
    <rect x="90" y="190" width="70" height="40" class="g"/><rect x="160" y="190" width="70" height="40" class="g"/><rect x="230" y="190" width="70" height="40" class="g"/>
    <text x="125" y="96" class="n">3</text><text x="195" y="96" class="n">1</text><text x="265" y="96" class="n">0</text>
    <text x="125" y="136" class="n">2</text><text x="195" y="136" class="n">1</text><text x="265" y="136" class="n">1</text>
    <text x="125" y="176" class="n">1</text><text x="195" y="176" class="n">2</text><text x="265" y="176" class="n">0</text>
    <text x="125" y="216" class="n">0</text><text x="195" y="216" class="n">0</text><text x="265" y="216" class="n">1</text>
    <text x="0" y="262" class="s">Cộng: 12 câu · 10 điểm → KHỚP khung</text>
  </g>
  <text x="20" y="296" class="s">Khung viền nét đứt đánh dấu hàng không có câu nào; chữ trong ô và dòng cộng mang đủ thông tin, không cần phân biệt màu.</text>
</svg>
<figcaption>Hình 1. Cùng 4 mục tiêu, hai cách phân bố câu hỏi (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Điều cần thấy: bản nháp không sai ở một câu riêng lẻ mà sai ở **phân bố**. Mục tiêu 1 chiếm 7/13 câu, mục tiêu 4 bị bỏ trống. Sửa từng câu sẽ không chữa được lỗi này; phải sửa ma trận trước.

Ma trận đã sửa, ghi cả số câu và số điểm mỗi ô (số điểm là **tổng điểm của ô**, không phải điểm mỗi câu):

| Mục tiêu | Biết | Hiểu | Vận dụng | Cộng câu | Cộng điểm |
|---|---|---|---|---:|---:|
| MT1 Thu gọn, cộng, trừ, nhân đa thức | 3 câu · 1,5 đ | 1 câu · 1,0 đ | – | 4 | 2,5 |
| MT2 Hằng đẳng thức đáng nhớ | 2 câu · 1,0 đ | 1 câu · 1,0 đ | 1 câu · 1,0 đ | 4 | 3,0 |
| MT3 Phân tích đa thức thành nhân tử | 1 câu · 0,5 đ | 2 câu · 2,0 đ | – | 3 | 2,5 |
| MT4 Vận dụng vào bài toán thực tế | – | – | 1 câu · 2,0 đ | 1 | 2,0 |
| **Cộng** | 6 câu · 3,0 đ | 4 câu · 4,0 đ | 2 câu · 3,0 đ | **12** | **10,0** |
| Tỷ lệ điểm | 30% | 40% | 30% | | 100% |

Tỷ lệ 30/40/30 là lựa chọn ví dụ của tổ giả lập, không phải quy định.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: ma trận trên bảng tính + phiếu giấy | TTCM giao khung, GV điền ma trận, đặc tả, câu hỏi; người thứ hai phản biện bằng phiếu | Không tốn thêm; làm được ngoại tuyến | Soạn câu hỏi mất thời gian hơn | **Mặc định** cho mọi đề chính thức |
| Lab L10 (Exam Studio) của website | Nhập mục tiêu, mức, số câu, điểm; lab báo lỗi tổng, tạo đặc tả và câu hỏi khung; đáp án chờ duyệt | Chạy trên trình duyệt, không gửi dữ liệu đi | Câu hỏi khung chỉ là gợi ý cấu trúc | Luyện tập, kiểm tra nhanh ma trận |
| AI chat | Gợi ý **câu hỏi nháp** cho một ô đặc tả (không dán cả đề) | Miễn phí/trả phí tùy dịch vụ, kiểm tra trang chính thức | Đáp án có thể sai, câu có thể ngoài phạm vi; lộ đề nếu dán đề hoàn chỉnh | Khi cần nhiều phương án để GV chọn và sửa |
| AI Agent | Đọc tệp ma trận giả, sinh bảng đặc tả, xuất Markdown/LaTeX | Cần môi trường Agent được nhà trường cho phép | Không để Agent tự gửi đề, tự in, tự đưa lên kho | Tổ có nhiều đề lặp cấu trúc, có người kiểm |
| Phần mềm ngân hàng câu hỏi có sẵn | Rút câu theo ma trận từ kho đã duyệt | Theo hợp đồng của trường | Chất lượng phụ thuộc kho; phải rà câu cũ | Khi trường đã có kho và phân quyền |

Phần quyết định chất lượng – ma trận, đặc tả, phản biện – **không cần AI**. AI chỉ rút ngắn bước viết câu nháp, và chỉ khi người soạn đã có đặc tả để kiểm từng câu.

## 5. Cầm tay chỉ việc

Tên nút dưới đây theo Google Trang tính giao diện tiếng Việt; Excel làm tương tự. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Có thể tải sẵn mẫu `tpl-m07-ma-tran-dac-ta` và dữ liệu `ds-m07-ma-tran-de` để làm theo.

**Bước 1. Ghi khung đề.** Tạo trang tính "Khung". Ô B1 ghi tổng số câu (12), B2 ghi tổng điểm (10), B3 ghi tên mức (Biết; Hiểu; Vận dụng).
- Dữ liệu nhập: lấy từ kế hoạch kiểm tra tổ đã thống nhất, không tự đặt.
- Kết quả nhìn thấy: ba ô khung, mọi kiểm tra phía sau đều so với ba ô này.
- Lỗi thường gặp: mỗi GV tự đặt khung khác nhau. Cách sửa: TTCM khóa trang "Khung" (menu **Dữ liệu → Bảo vệ trang tính và dải ô**).

**Bước 2. Lập ma trận số câu và số điểm.** Tạo trang "MaTran". Hàng 1 là tiêu đề; A2:A5 là 4 mục tiêu; B–D là số câu theo 3 mức; F–H là **tổng điểm của ô** theo 3 mức. Thêm cột tổng:

```
E2  =SUM(B2:D2)        tổng câu của mục tiêu
I2  =SUM(F2:H2)        tổng điểm của mục tiêu
B6  =SUM(B2:B5)        kéo sang C6:D6 và F6:I6
E6  =SUM(E2:E5)
```

- Kết quả: với ma trận đã sửa, E6 = 12 và I6 = 10.
- Lỗi thường gặp: ghi điểm mỗi câu thay vì tổng điểm của ô, dẫn tới I6 sai. Cách sửa: thống nhất "ô điểm = tổng điểm các câu trong ô", ghi chú ngay dưới bảng.

**Bước 3. Thêm cột kiểm tra tự động.** Ở J2 rồi kéo xuống J5:

```
=IF(E2=0;"CẢNH BÁO: mục tiêu không có câu";IF(AND(E2>0;I2=0);"LỖI: có câu nhưng 0 điểm";""))
```

Ở trang "Khung", thêm bốn ô kiểm tra toàn đề:

```
B5  =IF(MaTran!E6<>B1;"LỖI tổng câu: "&MaTran!E6&"/"&B1;"Đủ câu")
B6  =IF(ABS(MaTran!I6-B2)>0,001;"LỖI tổng điểm: "&MaTran!I6;"Đủ điểm")
B7  =IF(COUNTIF(MaTran!F2:H5;"<0")>0;"LỖI: có điểm âm";"Không có điểm âm")
B8  =IF(SUMPRODUCT((MaTran!B2:D5>0)*(MaTran!F2:H5=0))>0;"LỖI: ô có câu nhưng 0 điểm";"Ô điểm hợp lệ")
```

- Kết quả: nhập bản nháp AI (13 câu, 10,5 điểm, MT4 trống) thì B5, B6 báo lỗi và J5 báo "mục tiêu không có câu".
- Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; nếu báo lỗi công thức, đổi `;` thành `,` và `0,001` thành `0.001`.

**Bước 4. Tính tỷ lệ điểm theo mức.** Ở F7 nhập `=F6/$I$6`, kéo sang H7, định dạng %. Ma trận đã sửa cho 30% – 40% – 30%. So với tỷ lệ tổ đã thống nhất; nếu lệch, sửa ma trận chứ không sửa câu.

**Bước 5. Viết bản đặc tả.** Tạo trang "DacTa", mỗi dòng một câu: Câu | Mục tiêu | Mức | Yêu cầu cần đạt (GV chép từ chương trình) | Minh chứng mong đợi | Dạng câu | Điểm. Thêm cột kiểm tra cộng điểm theo ô:

```
=SUMIFS(DacTa!G:G;DacTa!B:B;"MT2";DacTa!C:C;"Hiểu")     phải bằng MaTran!G3
```

Ví dụ ba dòng đặc tả:

| Câu | MT | Mức | Minh chứng mong đợi | Điểm |
|---|---|---|---|---:|
| 7 | MT2 | Hiểu | Viết 99² = (100 − 1)² và tính được 9801 | 1,0 |
| 11 | MT3 | Hiểu | Đặt nhân tử chung rồi dùng hiệu hai bình phương: x³ − 4x = x(x − 2)(x + 2) | 1,0 |
| 12 | MT4 | Vận dụng | Viết (x + 2)² − x², rút gọn 4x + 4; với x = 10 tính được 44 m² | 2,0 |

- Lỗi thường gặp: cột "Yêu cầu cần đạt" ghi lại tên bài học. Cách sửa: viết bằng động từ đo được ("phân tích được…", "tính được…").

**Bước 6. Viết câu hỏi, đáp án và hướng dẫn chấm.** Mỗi câu viết từ một dòng đặc tả. Có thể dùng AI để gợi ý câu nháp cho **một dòng đặc tả** bằng prompt `p-m07` (chỉ dán mục tiêu và đặc tả, không dán đề hoàn chỉnh). Hướng dẫn chấm ghi điểm từng bước, ví dụ câu 12: viết đúng biểu thức (x + 2)² − x² được 0,75 đ; rút gọn đúng 4x + 4 được 0,75 đ; thay x = 10 tính đúng 44 m² được 0,5 đ.
- Lỗi thường gặp: đáp án AI ghi "(x − 3)² = x² − 9". Đúng là x² − 6x + 9. Đây là lý do cần Bước 7.

**Bước 7. Phản biện độc lập.** TTCM gửi GV B **đề không kèm đáp án** qua thư mục tổ có phân quyền. GV B giải toàn bộ, ghi thời gian làm, rồi mới mở đáp án để so. Ghi phiếu phản biện (có trong mẫu tải về): câu nào sai đáp án, câu nào hai đáp án đúng, câu nào ngoài phạm vi, câu nào gắn sai mức, câu nào lời dẫn khó hiểu.
- Kết quả nhìn thấy: phiếu có danh sách lỗi theo số câu, GV A sửa và ghi phiên bản (v1 → v2).
- Lỗi thường gặp: phản biện chỉ ghi "đề ổn". Cách sửa: phiếu bắt buộc ghi đáp án GV B tự giải cho từng câu.

**Bước 8. Duyệt, bảo mật và lưu.** TTCM duyệt nội dung (ghi tên, ngày); PHT phụ trách chuyên môn phê duyệt và quyết định người giữ đề, in sao. Đề chính thức lưu ở thư mục giới hạn quyền, không gửi qua nhóm chat, không dán lên công cụ AI công cộng. Sau kiểm tra, tổ phân tích câu hỏi (câu nào hầu hết học sinh sai, câu nào ai cũng đúng) và đưa câu đã duyệt vào ngân hàng.

**SOP 8 bước (N = ngày kiểm tra):**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Gửi khung đề (tổng câu, tổng điểm, mức, tỷ lệ) | TTCM | TTCM | N − 15 |
| 2 | Lập ma trận, cột kiểm tra không còn lỗi | GV soạn | TTCM | N − 12 |
| 3 | Viết bản đặc tả từng câu | GV soạn | TTCM | N − 11 |
| 4 | Viết câu hỏi, đáp án, hướng dẫn chấm (AI chỉ gợi ý nháp từng dòng đặc tả) | GV soạn | GV soạn | N − 9 |
| 5 | Phản biện độc lập, ghi phiếu | GV phản biện | TTCM | N − 7 |
| 6 | Sửa theo phiếu, ghi phiên bản, TTCM duyệt | GV soạn, TTCM | TTCM | N − 5 |
| 7 | Phê duyệt, giao người giữ đề, in sao | PHT | HT | N − 3 |
| 8 | Phân tích câu hỏi sau kiểm tra, cập nhật ngân hàng | Tổ | TTCM | N + 7 |

Tải SOP, mẫu ma trận, đặc tả và phiếu phản biện: tài nguyên `tpl-m07-ma-tran-dac-ta` (Markdown, in được A4).

## 6. Thực hành có hướng dẫn

Làm trong **Lab L10 (Exam Studio)** của website (chạy trên trình duyệt, không gửi dữ liệu đi) hoặc trên bảng tính.

1. Mở tệp `ds-m07-ma-tran-de` (CSV). Tệp có hai bản: `nhap_AI` và `ban_sua`, mỗi dòng là một ô ma trận (mục tiêu, mức, số câu, tổng điểm của ô).
2. Lọc bản `nhap_AI`, cộng cột số câu và cột điểm. Kết quả đúng: 13 câu, 10,5 điểm; MT4 không có dòng nào có số câu lớn hơn 0.
3. Mở Lab L10, nhập 4 mục tiêu của bài, 3 mức Biết – Hiểu – Vận dụng, khung 12 câu – 10 điểm. Nhập số câu và điểm của bản `nhap_AI`. Đọc các lỗi lab báo.
4. Sửa ô theo bản `ban_sua` cho đến khi lab hết lỗi. Bấm **Tạo đặc tả và câu hỏi khung**.
5. Duyệt từng đáp án. Thử sửa một đáp án sau khi đã duyệt: trạng thái phải quay về "Chờ người duyệt".
6. Dùng prompt `p-m07` để xin gợi ý câu nháp cho **một** dòng đặc tả (ví dụ MT4 – Vận dụng). Biến cần điền: môn và lớp, mục tiêu, mức, minh chứng mong đợi, số điểm, phạm vi kiến thức đã dạy. Tự giải lại câu AI gợi ý trước khi dùng.
7. Đổi vai với một đồng nghiệp: giải đề của nhau khi chưa xem đáp án, điền phiếu phản biện.

Có thể nạp mẫu Toán 9 có sẵn trong Lab L10 để luyện thêm một bộ mục tiêu khác.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (tóm tắt trình TTCM): "Đề Toán 8 giữa kỳ I, phiên bản v2: 12 câu, 10 điểm; 4/4 mục tiêu có câu; tỷ lệ điểm Biết 30%, Hiểu 40%, Vận dụng 30%. Phản biện GV B: 3 lỗi ở v1 (đáp án sai câu 5, câu 9 ngoài phạm vi, câu 3 gắn sai mức), đã sửa. Chờ PHT phê duyệt."

Checklist trước khi trình duyệt:

- [ ] Tổng số câu và tổng điểm khớp khung tổ; ô kiểm tra không còn chữ LỖI.
- [ ] Mọi mục tiêu đều có ít nhất một câu.
- [ ] Mỗi câu có một dòng đặc tả với minh chứng mong đợi; tổng điểm theo ô khớp ma trận.
- [ ] Đáp án có hướng dẫn chấm từng bước cho câu tự luận.
- [ ] Người phản biện đã tự giải khi chưa xem đáp án; phiếu phản biện có chữ ký hoặc tên.
- [ ] Không có câu nào ngoài phạm vi kiến thức đã dạy theo kế hoạch tổ.
- [ ] Đề chính thức không nằm trong lịch sử chat của công cụ AI công cộng, không gửi qua nhóm tin nhắn.
- [ ] Ghi số phiên bản và người duyệt.

Ca kiểm thử (làm trên bảng tính của Bước 3 hoặc trong Lab L10):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Ma trận `ban_sua` | 12 câu, 10 điểm, không lỗi; tỷ lệ 30% – 40% – 30% |
| 2 | Ma trận `nhap_AI` | Báo "LỖI tổng câu: 13/12" và "LỖI tổng điểm: 10,5"; MT4 cảnh báo không có câu |
| 3 | `ban_sua` nhưng ô MT2–Vận dụng: 1 câu, 0 điểm | Báo "có câu nhưng 0 điểm"; tổng điểm 9 → lỗi tổng điểm |
| 4 | `ban_sua` nhưng ô MT1–Biết điểm −0,5 | Báo "có điểm âm" |
| 5 | Câu 5 đáp án "(x − 3)² = x² − 9" | Phản biện ghi sai; đáp án đúng x² − 6x + 9 |
| 6 | Câu "Tính nhanh 99²", đáp án 9801 | Đúng: (100 − 1)² = 10000 − 200 + 1 = 9801 |
| 7 | Câu 12 với x = 10 | (10 + 2)² − 10² = 144 − 100 = 44 m²; khớp 4·10 + 4 = 44 |
| 8 | Sửa đáp án đã duyệt trong Lab L10 | Trạng thái về "Chờ người duyệt"; nút xuất đề bị khóa |

Cách phát hiện sai nhanh: nếu tỷ lệ điểm mức Biết vượt xa khung mà tổng điểm vẫn đúng 10, đề đang "dễ hóa" – thường do AI viết nhiều câu nhận biết. Nếu một mục tiêu có điểm 0, đề không đo mục tiêu đó dù tổng đúng.

## 8. Vận dụng sáng tạo

### Mầm non
Mầm non không tổ chức đề kiểm tra, không chấm điểm trẻ. Dùng cùng tư duy ma trận cho **phiếu quan sát**: hàng là mục tiêu của chủ đề theo Chương trình GDMN, cột là tình huống quan sát (chơi tự do, hoạt động học, sinh hoạt). Mỗi ô ghi số lần quan sát dự kiến. Kiểm tra mục tiêu nào chưa có lần quan sát nào. Không đưa ảnh, tên trẻ lên công cụ AI; AI chỉ gợi ý tình huống quan sát cho giáo viên.

### Tiểu học
Bài kiểm tra định kỳ của các môn có bài kiểm tra theo quy định đánh giá tiểu học (TT 27/2020, đã được sửa đổi bởi TT 89/2026). Mức độ câu hỏi theo văn bản hiện hành của cấp tiểu học; tổ đối chiếu văn bản, không chép mức của THCS. Lời dẫn câu hỏi ngắn, có hình minh họa tự vẽ; phản biện thêm tiêu chí "học sinh lớp này đọc hiểu được lời dẫn không".

### THCS
Áp dụng như ví dụ Toán 8 trong bài. Với bài kiểm tra cuối kỳ của **một số môn lớp 9 do Sở ra đề chung** (TT 89/2026, Điều 20 khoản 5), trường không tự ra đề thay; nhà trường tổ chức coi, chấm và chịu trách nhiệm theo Điều 21. Ma trận của tổ dùng cho các bài do trường ra và cho đề ôn tập.

### THPT
Tương tự THCS; lớp 12 có môn Sở ra đề chung cuối kỳ (Điều 20 khoản 5). Khi kiểm tra **trên máy tính**, chuẩn bị phương án dự phòng (máy dự phòng, đề giấy cùng ma trận) và quy trình kiểm tra lại trong 07 ngày làm việc theo Điều 15 TT 89/2026; đọc nguyên văn điều này để biết trường hợp áp dụng. Phòng kiểm tra kiểm soát thiết bị có kết nối AI.

Điều kiện khó khăn: không có máy tính trong buổi họp tổ thì in ma trận trống (trong mẫu tải về), cộng bằng tay theo hàng và cột, ghi tổng vào ô viền đậm; phản biện bằng bút khác màu. Không có mạng thì bỏ qua bước AI; quy trình vẫn đủ.

**Cảnh báo pháp lý:** Quy định đánh giá học sinh THCS, THPT (TT 22/2021) và tiểu học (TT 27/2020) **đã được sửa đổi bởi TT 89/2026**; bài này không nêu ngưỡng điểm hay số bài kiểm tra cụ thể, tổ đọc văn bản hiện hành. TT 89/2026 có nội dung: kiểm tra trên máy tính có phương án dự phòng và kiểm tra lại trong 07 ngày làm việc (Điều 15); Sở ra đề chung cuối kỳ một số môn lớp 9, 12 (Điều 20 khoản 5); nhà trường coi, chấm và chịu trách nhiệm (Điều 21). Chỉ thị 37/CT-TTg yêu cầu tăng cường phòng, chống gian lận thi cử, kiểm tra, đánh giá, trong đó có gian lận bằng AI và thiết bị công nghệ cao: không dán đề hoàn chỉnh lên AI công cộng trước giờ kiểm tra, kiểm soát thiết bị trong phòng. AI không chấm điểm chính thức. Các trích dẫn trên chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân; baseline lấy từ đề học kỳ trước):

| Chỉ số | Cách tính | Baseline (giả lập) | Mục tiêu ví dụ |
|---|---|---|---|
| Đề khớp khung | Số đề khớp tổng câu, tổng điểm, đủ mục tiêu / số đề của tổ | 3/6 | 6/6 |
| Lỗi đáp án phát hiện trước khi in | Số lỗi do phản biện tìm ra / tổng lỗi đáp án cả kỳ | 1/4 | Phần lớn lỗi được tìm trước khi in |
| Đáp án phải sửa sau khi trả bài | Số lần | 3 | Giảm so với baseline |
| Thời gian soạn một đề | Phút, tự ghi | 240 | Không tăng khi thêm bước phản biện |

Không hứa trước kết quả; ghi số thật sau mỗi kỳ.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM hướng dẫn tổ (người được hướng dẫn tự thao tác, người hướng dẫn hỏi chứ không làm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu bảng so sánh bản nháp AI và khung tổ | "Đề này sai ở câu nào hay sai ở đâu?" |
| 5–13 | Bản chất: ma trận, đặc tả, đáp án, phản biện là 4 sản phẩm khác nhau | "Đặc tả trả lời câu hỏi gì mà ma trận không trả lời?" |
| 13–23 | Demo: nhập bản nháp vào bảng tính hoặc Lab L10, xem lỗi tự báo | "Ô nào báo lỗi? Vì sao?" |
| 23–38 | Thực hành theo cặp: GV sửa ma trận đến hết lỗi, viết 3 dòng đặc tả; đổi đề với cặp bên cạnh để phản biện | "Bạn tự giải câu 12 được bao nhiêu? Đáp án ghi bao nhiêu?" |
| 38–45 | Phản hồi: thống nhất hạn SOP, người giữ đề | "Khi nào không dùng AI? Ai duyệt đề cuối cùng?" |

Hoạt động đồng đẳng: hai GV cùng môn đổi vai soạn – phản biện cho hai đề liên tiếp, để ai cũng trải qua cả hai vai. Hỗ trợ 1:1 cho GV chưa quen công thức: dùng mẫu in, cộng bằng tay, sau đó cùng gõ công thức `=SUM` cho một hàng và để GV tự kéo các hàng còn lại.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi bên dưới. Minh chứng nộp vào **P6**: ảnh ma trận không còn lỗi (dữ liệu giả lập), 3 dòng đặc tả, một phiếu phản biện đã điền, SOP có tên người phụ trách và hạn theo lịch kiểm tra của tổ.

Hành động tiếp theo: áp dụng SOP cho bài kiểm tra kế tiếp của tổ, ghi số lỗi phát hiện ở bước phản biện so với kỳ trước, và đưa 5 câu hỏi đã duyệt đầu tiên vào ngân hàng câu hỏi của tổ.
