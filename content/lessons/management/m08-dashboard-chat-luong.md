---
id: pb-m08-dashboard-chat-luong
kind: playbook
code: M08
title: Từ nhận xét cảm tính đến dashboard chất lượng có mẫu số
summary: Hội đồng nhận xét "lớp 9A2 học kém" chỉ dựa vào ấn tượng. Bài này dựng một dashboard nhỏ trên bảng tính với chỉ số có tử số, mẫu số, kỳ dữ liệu; tách dữ liệu thiếu khỏi số 0; ẩn nhóm dưới 5 học sinh; lập bảng nhóm cần rà soát có người phụ trách thay cho xếp hạng.
levels: [MN, TH, THCS, THPT]
roles: [PHT, HT, TTCM]
proficiency: thanh-thao
objectives:
  - Định nghĩa mỗi chỉ số bằng tử số, mẫu số, kỳ dữ liệu và nguồn, tính đúng trên bảng tính
  - Phát hiện và sửa ba lỗi thường gặp - tính dữ liệu thiếu là 0, công bố nhóm dưới 5 học sinh, suy ngược nhóm nhỏ bằng phép trừ
  - Lập bảng nhóm cần rà soát có câu hỏi, người phụ trách, hạn; không xếp hạng lớp hay giáo viên
  - Phân biệt tương quan và nhân quả khi viết nhận xét cho hội đồng
prerequisites:
  - Biết lọc và dùng hàm SUM, SUMIFS trong bảng tính
  - Đã học bài M04 (mẫu số, dữ liệu thiếu) hoặc tương đương
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L09]
promptIds: [p-m08]
resourceIds: [ds-m08-chat-luong-khoi9, tpl-m08-doc-dashboard]
legalRefs:
  - id: ct37-2026
    article: Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền giới hạn truy cập
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đã được sửa đổi bởi TT 89/2026
keywords: [dashboard, chỉ số chất lượng, mẫu số, nhóm cần rà soát, tỷ lệ dưới 5, phổ điểm, looker studio, phân tích điểm, nhận xét cảm tính, tương quan nhân quả]
assessment:
  rubric:
    - criterion: Định nghĩa chỉ số
      levels:
        - Chỉ có con số, không có công thức
        - Có công thức nhưng thiếu mẫu số hoặc kỳ dữ liệu
        - Mỗi chỉ số có tử số, mẫu số, kỳ dữ liệu, nguồn
        - Như mức 2, có ghi hạn chế của chỉ số và cách cập nhật
    - criterion: Xử lý dữ liệu thiếu và nhóm nhỏ
      levels:
        - Tính dữ liệu thiếu là 0 hoặc công bố nhóm dưới 5 học sinh
        - Tách dữ liệu thiếu nhưng vẫn hiện nhóm nhỏ
        - Tách dữ liệu thiếu, ẩn nhóm dưới 5 học sinh
        - Như mức 2, chặn được suy ngược nhóm nhỏ từ tổng khối
    - criterion: Nhóm cần rà soát và hành động
      levels:
        - Xếp hạng lớp hoặc giáo viên
        - Liệt kê nhóm cần chú ý nhưng không có hành động
        - Mỗi nhóm có câu hỏi rà soát, người phụ trách, hạn
        - Như mức 2, có kết quả rà soát được ghi lại và so sánh kỳ sau
    - criterion: Diễn giải
      levels:
        - Kết luận nguyên nhân từ một con số
        - Có thận trọng nhưng vẫn ngầm quy lỗi cho lớp, giáo viên
        - Tách mô tả với chẩn đoán, nêu giả thuyết cần kiểm
        - Như mức 2, ghi rõ tương quan không phải nhân quả và nguồn kiểm chứng
  questions:
    - q: Lớp 9A2 có 38 học sinh, 35 em có điểm Toán, tổng điểm 199,5. Điểm trung bình đúng là bao nhiêu?
      options:
        - "199,5/38 = 5,25"
        - "199,5/35 = 5,70, ghi rõ 3 em thiếu điểm"
        - "Không tính được vì thiếu điểm"
      answer: 1
      explain: Mẫu số là số học sinh có điểm. Ba em thiếu điểm là dữ liệu thiếu, không phải điểm 0; ghi số thiếu bên cạnh để người đọc biết.
    - q: Nhóm 9CĐ có 4 học sinh. Dashboard trình hội đồng nên hiển thị thế nào?
      options:
        - Hiện điểm trung bình 7,5 như các lớp khác
        - Ghi "mẫu quá nhỏ", không hiện điểm và tỷ lệ; tổng khối tính trên các lớp từ 5 học sinh trở lên và ghi chú điều đó
        - Xóa nhóm khỏi dữ liệu gốc
      answer: 1
      explain: Nhóm dưới 5 học sinh dễ nhận diện cá nhân. Nếu tổng khối gồm nhóm nhỏ còn 4 lớp kia hiện đủ, người đọc trừ ra được điểm của nhóm nhỏ.
    - q: Lớp truy cập kho bài tập nhiều hơn có điểm trung bình cao hơn. Nhận xét nào đúng?
      options:
        - Kho bài tập làm tăng điểm, nên bắt mọi lớp truy cập
        - Hai chỉ số cùng chiều; chưa biết nguyên nhân, cần tìm hiểu thêm trước khi kết luận
        - Lớp điểm thấp lười học
      answer: 1
      explain: Tương quan không chứng minh nhân quả. Có thể lớp học tốt truy cập nhiều hơn, hoặc cả hai cùng phụ thuộc yếu tố khác như thiết bị ở nhà.
    - q: Có nên dùng tỷ lệ dưới 5 của từng lớp để xếp loại giáo viên dạy lớp đó?
      options:
        - Có, vì là số liệu khách quan
        - Không; dashboard dùng để rà soát và hỗ trợ, không xếp hạng lớp hay giáo viên
        - Có, nếu đã ẩn tên học sinh
      answer: 1
      explain: Một chỉ số không phản ánh đủ bối cảnh lớp. Chỉ thị 37/CT-TTg cũng nêu không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị chất lượng
    name: null
    date: null
---

## 1. Vấn đề thực

Họp hội đồng sau kiểm tra giữa học kỳ I ở **Trường Minh Họa** (trường THCS giả lập). Một thành viên phát biểu: "Lớp 9A2 năm nay học kém hẳn, Toán chắc phải xem lại người dạy." Người khác nói "9CĐ học tốt nhất khối". Không ai có số liệu trước mặt; bảng điểm nằm rải rác trong 5 tệp của 5 giáo viên chủ nhiệm.

Khi PHT gom tệp lại, thấy:

- Lớp 9A2 có 3 học sinh **chưa có điểm** Toán (nghỉ dài ngày, chưa kiểm tra bù). Một tệp đã ghi 3 ô này là 0, làm điểm trung bình lớp tụt từ 5,70 xuống 5,25.
- Nhóm 9CĐ chỉ có **4 học sinh**. Nói "9CĐ đạt trung bình 7,5" trước hội đồng gần như là công bố điểm của từng em.
- Không ai nói đến 9A4, nơi tỷ lệ dưới 5 môn Toán là 16,7%, chỉ thấp hơn 9A2.

Hệ quả khi làm sai: kết luận về một giáo viên dựa trên số tính sai; học sinh trong nhóm nhỏ bị lộ kết quả; nhóm thật sự cần hỗ trợ bị bỏ sót; và một cuộc họp trôi qua bằng tranh luận ấn tượng thay vì quyết định hỗ trợ.

Mục tiêu của bài: một dashboard nhỏ (bảng tính hoặc Lab L09) trả lời ba câu: số liệu nói gì, mẫu số là gì, nhóm nào cần rà soát và ai làm. Toàn bộ số liệu là **dữ liệu giả lập**, tổng hợp theo lớp, không có tên học sinh.

## 2. Hiểu bản chất

**Dashboard** (bảng điều khiển) là một trang gom các chỉ số quan trọng để người quản lý nhìn nhanh và đặt câu hỏi đúng. Dashboard không trả lời "vì sao"; nó chỉ cho biết **nên hỏi ở đâu**.

Ẩn dụ: dashboard giống bảng đồng hồ trên ô tô. Đèn báo nhiệt độ sáng không có nghĩa là động cơ hỏng; nó nghĩa là cần dừng xe và kiểm tra. Đập vỡ đèn báo (giấu số liệu) hay mắng người lái (quy lỗi) đều không sửa được xe.

Mỗi chỉ số phải có đủ 4 phần:

| Phần | Ví dụ với "tỷ lệ dưới 5 môn Toán" |
|---|---|
| Tử số | Số học sinh có điểm Toán dưới 5 |
| Mẫu số | Số học sinh **có điểm** Toán (không phải sĩ số) |
| Kỳ dữ liệu | Kiểm tra giữa học kỳ I |
| Nguồn | Sổ điểm điện tử, tổng hợp theo lớp, xuất ngày ghi trên trang |

Bảng phân biệt thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Dữ liệu thiếu | Học sinh chưa có điểm | Điểm 0 |
| Mẫu quá nhỏ | Nhóm dưới 5 học sinh, ẩn số liệu khi trình bày | Nhóm "giỏi" hay "kém" |
| Nhóm cần rà soát | Nhóm có dấu hiệu theo ngưỡng nội bộ, cần người phụ trách tìm hiểu | Danh sách xếp hạng, danh sách kỷ luật |
| Tương quan | Hai chỉ số cùng tăng/giảm | Nhân quả (cái này gây ra cái kia) |

Bốn cấp độ phân tích, áp vào 9A2:

1. **Mô tả**: tỷ lệ dưới 5 môn Toán 9A2 là 9/35 = 25,7%, cao nhất khối.
2. **Chẩn đoán**: đặt giả thuyết và kiểm (3 em thiếu điểm vì sao, lịch dạy có bị gián đoạn, đề có khác lớp khác không). Chưa kết luận khi chưa kiểm.
3. **Dự báo**: dùng thận trọng; không dán nhãn học sinh hay lớp từ một lần kiểm tra.
4. **Đề xuất**: hành động có người phụ trách và hạn, ví dụ tổ Toán rà soát bài làm câu sai nhiều nhất và tổ chức kiểm tra bù cho 3 em.

Ví dụ đúng: "Tỷ lệ dưới 5 môn Toán 9A2: 9/35 = 25,7% (giữa kỳ I; 3 học sinh chưa có điểm, chưa tính). Đề nghị tổ Toán rà soát trước 20/11." Phản ví dụ: "9A2 có 25,7% học sinh yếu Toán do giáo viên dạy chưa tốt." Câu này dùng sai mẫu số (học sinh có điểm chứ không phải cả lớp), gọi "yếu" là xếp loại, và gán nguyên nhân không có căn cứ.

## 3. Quan sát trực quan

Quan sát biểu đồ: cột nào vượt đường nét đứt, cột nào bị thay bằng khung "ẩn". Đọc mẫu số dưới mỗi cột và so 9A2 với 9A4.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="m08-fig1-t m08-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m08-fig1-t">Tỷ lệ điểm Toán dưới 5 theo lớp khối 9, giữa học kỳ I</title>
  <desc id="m08-fig1-d">Biểu đồ cột, trục dọc từ 0 đến 30 phần trăm. 9A1: 4 trên 39, 10,3 phần trăm. 9A2: 9 trên 35, 25,7 phần trăm, vượt đường ngưỡng rà soát ví dụ 20 phần trăm. 9A3: 5 trên 41, 12,2 phần trăm. 9A4: 6 trên 36, 16,7 phần trăm. Nhóm 9CĐ có 4 học sinh nên ẩn số liệu, chỉ ghi mẫu quá nhỏ.</desc>
  <style>.ax{stroke:#334;stroke-width:1.5}.gr{stroke:#bbb;stroke-width:1}.th{stroke:#a33;stroke-width:2;stroke-dasharray:6 4}.b{fill:#1f3a5f}.bh{fill:#fff;stroke:#a33;stroke-width:3}.hid{fill:#f3f3f3;stroke:#666;stroke-width:1.5;stroke-dasharray:4 3}.t{font:12px system-ui,sans-serif;fill:#334}.v{font:700 13px system-ui,sans-serif;fill:#10233f;text-anchor:middle}.c{font:12px system-ui,sans-serif;fill:#334;text-anchor:middle}.h{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
  <text x="20" y="24" class="h">Tỷ lệ dưới 5 môn Toán (mẫu số: học sinh có điểm)</text>
  <line x1="90" y1="50" x2="640" y2="50" class="gr"/><line x1="90" y1="170" x2="640" y2="170" class="gr"/>
  <line x1="90" y1="110" x2="640" y2="110" class="th"/>
  <line x1="90" y1="230" x2="640" y2="230" class="ax"/><line x1="90" y1="40" x2="90" y2="230" class="ax"/>
  <text x="80" y="234" class="t" text-anchor="end">0%</text><text x="80" y="174" class="t" text-anchor="end">10%</text><text x="80" y="114" class="t" text-anchor="end">20%</text><text x="80" y="54" class="t" text-anchor="end">30%</text>
  <rect x="110" y="168.4" width="70" height="61.6" class="b"/><text x="145" y="162" class="v">10,3%</text>
  <rect x="220" y="75.7" width="70" height="154.3" class="bh"/><text x="255" y="69" class="v">25,7% ▲</text>
  <rect x="330" y="156.8" width="70" height="73.2" class="b"/><text x="365" y="150" class="v">12,2%</text>
  <rect x="440" y="130" width="70" height="100" class="b"/><text x="475" y="124" class="v">16,7%</text>
  <rect x="550" y="150" width="70" height="80" class="hid"/><text x="585" y="185" class="c">ẩn</text><text x="585" y="201" class="c">mẫu &lt; 5</text>
  <text x="145" y="250" class="c">9A1</text><text x="255" y="250" class="c">9A2</text><text x="365" y="250" class="c">9A3</text><text x="475" y="250" class="c">9A4</text><text x="585" y="250" class="c">9CĐ</text>
  <text x="145" y="266" class="c">4/39</text><text x="255" y="266" class="c">9/35</text><text x="365" y="266" class="c">5/41</text><text x="475" y="266" class="c">6/36</text><text x="585" y="266" class="c">4 HS</text>
  <text x="650" y="106" class="t">ngưỡng rà</text><text x="650" y="122" class="t">soát ví dụ 20%</text>
  <text x="20" y="292" class="t">Cột viền đỏ có dấu ▲ vượt ngưỡng nội bộ; đây là tín hiệu cần rà soát, không phải xếp loại. Ngưỡng 20% do trường tự đặt, không phải quy định.</text>
</svg>
<figcaption>Hình 1. Một chỉ số, năm nhóm, một ngưỡng rà soát (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Bảng số đứng sau biểu đồ (môn Toán, giữa học kỳ I):

| Lớp | Sĩ số | Có điểm | Thiếu điểm | Tổng điểm | Điểm TB | Dưới 5 | Tỷ lệ dưới 5 | Tỷ lệ thiếu |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 9A1 | 40 | 39 | 1 | 265,2 | 6,80 | 4 | 10,3% | 2,5% |
| 9A2 | 38 | 35 | 3 | 199,5 | 5,70 | 9 | 25,7% | 7,9% |
| 9A3 | 41 | 41 | 0 | 274,7 | 6,70 | 5 | 12,2% | 0% |
| 9A4 | 36 | 36 | 0 | 226,8 | 6,30 | 6 | 16,7% | 0% |
| 9CĐ | 4 | – | – | – | mẫu quá nhỏ | – | – | – |
| **Khối (4 lớp ≥ 5 HS)** | 155 | 151 | 4 | 966,2 | 6,40 | 24 | 15,9% | 2,6% |

Quan sát thêm: nếu dashboard hiện "Khối, gồm 9CĐ: tổng điểm 996,2 trên 155 lượt có điểm" bên cạnh 4 lớp, ai cũng trừ được 996,2 − 966,2 = 30 điểm cho 4 em, tức trung bình 7,5. Vì vậy dòng khối ghi rõ "tính trên 4 lớp từ 5 học sinh trở lên".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bảng tính có công thức | Một trang dữ liệu tổng hợp theo lớp, một trang chỉ số, một trang hành động | Có sẵn trong tài khoản công vụ hoặc máy tính | Biểu đồ đơn giản; phải tự cập nhật | **Mặc định** cho trường |
| Lab L09 (Dashboard chất lượng) | Lọc cấp, khối, lớp, môn; tự ẩn nhóm dưới 5; xuất CSV hành động | Chạy trên trình duyệt, dữ liệu giả có sẵn | Không nạp dữ liệu thật | Luyện đọc dashboard trước khi làm thật |
| Công cụ dashboard (Looker Studio, Power BI…) | Nối bảng tính, tạo thẻ chỉ số, bộ lọc | Kiểm tra trang chính thức về gói và quyền | Dễ chia sẻ nhầm quyền xem công khai | Khi trường có người phụ trách dữ liệu và quy chế phân quyền |
| AI chat | Dán **bảng tổng hợp theo lớp** để viết nháp nhận xét, câu hỏi rà soát | Miễn phí/trả phí tùy dịch vụ | Có thể suy diễn nguyên nhân, tính sai tỷ lệ | Khi đã có bảng đúng, cần bản nháp lời văn |
| AI Agent | Đọc tệp CSV giả, vẽ biểu đồ, xuất trang tóm tắt | Cần môi trường Agent được phép | Không cho Agent đọc sổ điểm thật hay tự gửi báo cáo | Báo cáo lặp nhiều kỳ, có người kiểm |

Phần cốt lõi – định nghĩa chỉ số, tách dữ liệu thiếu, ẩn nhóm nhỏ, chọn nhóm rà soát – **không cần AI**. Không dán bảng điểm từng học sinh lên AI công cộng, kể cả khi đã thay tên bằng mã.

## 5. Cầm tay chỉ việc

Tên nút theo Google Trang tính giao diện tiếng Việt; Excel có hàm cùng tên. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Dữ liệu dùng tệp `ds-m08-chat-luong-khoi9`.

**Bước 1. Nạp dữ liệu tổng hợp.** Tạo bảng tính mới, chọn **Tệp → Nhập → Tải lên**, chọn tệp CSV, chọn **Thay thế trang tính hiện tại**. Đổi tên trang thành "DuLieu".
- Kết quả nhìn thấy: 10 dòng (5 nhóm × 2 môn), cột A–H: ky, lop, mon, si_so, so_co_diem, so_thieu_diem, tong_diem, so_duoi_5.
- Lỗi thường gặp: số thập phân 265.2 bị đọc thành chữ hoặc thành 2652 khi bảng tính đặt ngôn ngữ Việt Nam. Cách sửa: khi nhập, đặt **Chuyển đổi văn bản thành số** và kiểm cột G; hoặc tạm đặt ngôn ngữ bảng tính là Hoa Kỳ trong **Tệp → Cài đặt**, nhập xong đổi lại.

**Bước 2. Kiểm tra dữ liệu trước khi tính.** Ở I2 rồi kéo xuống:

```
=IF(E2+F2<>D2;"LỖI sĩ số";IF(H2>E2;"LỖI dưới 5 > có điểm";""))
```

- Kết quả: dữ liệu mẫu không có lỗi. Nếu sửa 9A1 Toán `so_thieu_diem` từ 1 thành 2, ô báo "LỖI sĩ số" vì 39 + 2 = 41 ≠ 40.
- Quy tắc: thấy LỖI thì hỏi lại người nhập, không tự sửa số.

**Bước 3. Tính chỉ số, ẩn nhóm nhỏ.** Thêm các cột:

```
J2  Điểm TB        =IF(D2<5;"mẫu quá nhỏ";ROUND(G2/E2;2))
K2  Tỷ lệ dưới 5   =IF(D2<5;"mẫu quá nhỏ";H2/E2)
L2  Tỷ lệ thiếu    =IF(D2<5;"mẫu quá nhỏ";F2/D2)
```

Định dạng K và L là %. Kết quả đúng với 9A2 Toán: J = 5,7; K = 25,7%; L = 7,9%.
- Lỗi thường gặp: dùng `G2/D2` (chia cho sĩ số). Cách nhận ra: 9A2 ra 5,25 thay vì 5,70.

**Bước 4. Đánh dấu nhóm cần rà soát.** Trường tự đặt ngưỡng nội bộ và ghi vào trang "QuyUoc". Ví dụ trong bài: tỷ lệ dưới 5 từ 20% trở lên **hoặc** tỷ lệ thiếu điểm từ 5% trở lên. Ở M2:

```
=IF(D2<5;"";IF(OR(H2/E2>=0,2;F2/D2>=0,05);"CẦN RÀ SOÁT";""))
```

- Kết quả: chỉ 9A2 Toán được đánh dấu (25,7% và 7,9%). Ngữ văn không lớp nào vượt ngưỡng.
- Lưu ý: ngưỡng là quy ước sàng lọc của trường, không phải quy tắc xếp loại, không dùng để ra quyết định về học sinh.

**Bước 5. Tính dòng khối, chặn suy ngược.** Tạo trang "ChiSo":

```
Toán – lượt có điểm (≥ 5 HS)   =SUMIFS(DuLieu!E:E;DuLieu!C:C;"Toán";DuLieu!D:D;">=5")          → 151
Toán – điểm TB khối            =SUMIFS(DuLieu!G:G;DuLieu!C:C;"Toán";DuLieu!D:D;">=5")/B2       → 6,40
Toán – tỷ lệ dưới 5 khối       =SUMIFS(DuLieu!H:H;DuLieu!C:C;"Toán";DuLieu!D:D;">=5")/B2       → 24/151 = 15,9%
```

Ghi chú ngay dưới: "Khối tính trên 4 lớp có từ 5 học sinh; nhóm nhỏ do GV phụ trách theo dõi riêng."
- Lỗi thường gặp: bỏ điều kiện `">=5"`, khối thành 6,43 và 15,5%; khi đặt cạnh 4 lớp, nhóm 4 em bị suy ngược.

**Bước 6. Tạo thẻ chỉ số và biểu đồ.** Chọn cột lớp và cột K của môn Toán (bỏ dòng 9CĐ), **Chèn → Biểu đồ → Biểu đồ cột**. Thêm một chuỗi hằng số 20% làm đường ngưỡng nếu muốn. Mỗi thẻ ghi: tên chỉ số, giá trị, tử số/mẫu số, kỳ dữ liệu, ngày xuất.
- Muốn có bộ lọc theo môn: chọn bảng, **Dữ liệu → Tạo chế độ xem bộ lọc**. Bỏ lọc phải trả lại đủ 10 dòng.

**Bước 7. Lập bảng hành động rà soát.** Trang "HanhDong": Nhóm | Dấu hiệu (có mẫu số) | Câu hỏi cần trả lời | Người phụ trách | Hạn | Kết quả rà soát. Ví dụ:

| Nhóm | Dấu hiệu | Câu hỏi cần trả lời | Người phụ trách | Hạn |
|---|---|---|---|---|
| 9A2 – Toán | Dưới 5: 9/35 = 25,7%; thiếu 3/38 | Ba em thiếu điểm đã có lịch kiểm tra bù chưa? Câu nào sai nhiều nhất? Lịch dạy có gián đoạn? | TTCM Toán, GVCN 9A2 | 2 tuần |
| 9A4 – Toán | Dưới 5: 6/36 = 16,7% (dưới ngưỡng) | Theo dõi ở kỳ sau, không hành động riêng | TTCM Toán | Kỳ sau |

**Bước 8. Viết nhận xét và duyệt.** Có thể dán **trang ChiSo và HanhDong** (không có dòng học sinh) vào AI với prompt `p-m08` để viết nháp. PHT đối chiếu từng con số với bảng tính, xóa mọi câu gán nguyên nhân chưa kiểm, rồi trình HT. Dashboard chia sẻ cho Ban Giám hiệu và tổ trưởng ở quyền **Người xem**, không bật "Bất kỳ ai có đường liên kết".

**SOP 7 bước sau mỗi kỳ kiểm tra:**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Xuất dữ liệu tổng hợp theo lớp (không tên học sinh) | Nhân viên phụ trách dữ liệu | PHT | 3 ngày sau khi nhập điểm xong |
| 2 | Chạy cột kiểm tra, hỏi lại dòng LỖI | Nhân viên dữ liệu | PHT | +1 ngày |
| 3 | Cập nhật trang chỉ số, kiểm tra nhóm nhỏ đã ẩn | PHT | PHT | +2 ngày |
| 4 | Lập bảng hành động rà soát | PHT, TTCM | PHT | +3 ngày |
| 5 | Viết nhận xét (AI chỉ viết nháp từ bảng tổng hợp) | PHT | PHT | +4 ngày |
| 6 | Duyệt trước khi trình hội đồng | PHT | HT | Trước họp 2 ngày |
| 7 | Ghi kết quả rà soát vào cột cuối, so với kỳ trước | TTCM | PHT | Theo hạn từng dòng |

## 6. Thực hành có hướng dẫn

Làm trong **Lab L09** (dữ liệu giả có sẵn, chạy trên trình duyệt) rồi dựng lại trên bảng tính bằng tệp `ds-m08-chat-luong-khoi9`.

1. Mở Lab L09, chọn cấp THCS, khối 9. Đọc các thẻ chỉ số: mỗi thẻ ghi mẫu số gì?
2. Lọc đến một lớp có dưới 5 học sinh (nếu dữ liệu lab có): thẻ phải hiện "Mẫu quá nhỏ". Bấm đặt lại bộ lọc: số liệu trở về ban đầu.
3. Đọc nhóm cần rà soát của lab, ghi một hành động rà soát và xuất CSV.
4. Chuyển sang bảng tính: làm Bước 1–5 với tệp tải về. Đối chiếu kết quả của bạn với bảng ở mục 3.
5. Dùng prompt `p-m08`. Biến cần điền: kỳ dữ liệu, cấp và khối, bảng tổng hợp theo lớp (không có tên học sinh), ngưỡng rà soát nội bộ, ngưỡng nhóm nhỏ.
6. Đọc bản nháp AI, đánh dấu mọi câu gán nguyên nhân. Viết lại bằng câu hỏi cần kiểm.
7. Thử bài tập tương quan: thêm cột giả lập "lượt truy cập kho bài tập" (9A1: 312; 9A2: 148; 9A3: 290; 9A4: 205). Thứ tự giống hệt thứ tự điểm TB Toán. Viết một câu nhận xét đúng.

## 7. Kiểm tra sản phẩm

Mẫu nhận xét đúng: "Giữa học kỳ I, khối 9 (4 lớp từ 5 học sinh): điểm TB Toán 6,40 trên 151 học sinh có điểm, 4 em chưa có điểm; tỷ lệ dưới 5 là 24/151 = 15,9%. Lớp 9A2 vượt ngưỡng rà soát nội bộ (dưới 5: 9/35 = 25,7%; thiếu điểm 3/38). Tổ Toán và GVCN 9A2 rà soát trong 2 tuần. Ngữ văn không có lớp vượt ngưỡng. Dashboard dùng để hỗ trợ, không xếp hạng lớp hay giáo viên."

Checklist trước khi trình hội đồng:

- [ ] Mọi tỷ lệ có tử số/mẫu số; mọi trung bình ghi số học sinh có điểm.
- [ ] Dữ liệu thiếu ghi riêng, không thành 0.
- [ ] Nhóm dưới 5 học sinh hiện "mẫu quá nhỏ"; dòng khối không cho phép trừ ra nhóm nhỏ.
- [ ] Ghi kỳ dữ liệu, nguồn, ngày xuất.
- [ ] Không có bảng xếp hạng lớp, giáo viên; không có tên học sinh.
- [ ] Mỗi nhóm cần rà soát có câu hỏi, người phụ trách, hạn.
- [ ] Không có câu kết luận nguyên nhân chưa kiểm; có câu "tương quan không chứng minh nhân quả" nếu so hai chỉ số.
- [ ] Quyền chia sẻ: chỉ người được giao, quyền xem.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | 9A2 Toán | TB 199,5/35 = 5,70; dưới 5: 9/35 = 25,7%; thiếu 3/38 = 7,9%; CẦN RÀ SOÁT |
| 2 | Cố ý chia 9A2 cho sĩ số | 5,25 và (9+3)/38 = 31,6% → sai, vì coi 3 em thiếu là dưới 5 |
| 3 | 9CĐ (4 học sinh) | "mẫu quá nhỏ" ở TB, tỷ lệ; không có cờ rà soát |
| 4 | Khối Toán, điều kiện ≥ 5 HS | 966,2/151 = 6,40; 24/151 = 15,9% |
| 5 | Khối Toán, quên điều kiện | 996,2/155 = 6,43 → suy ngược được 9CĐ = 7,5 → sai quy tắc |
| 6 | 9A1 Toán sửa thiếu điểm thành 2 | "LỖI sĩ số" (39 + 2 ≠ 40) |
| 7 | Khối Ngữ văn (4 lớp) | 1012,8/154 = 6,58; dưới 5: 14/154 = 9,1%; không lớp nào cần rà soát |
| 8 | Bỏ bộ lọc sau khi lọc 9A2 | Hiện lại đủ 10 dòng, số khối không đổi |

Cách phát hiện sai nhanh: điểm TB lớp nào thấp bất thường so với kỳ trước, xem ngay cột thiếu điểm; nếu tổng khối khác tổng các lớp đang hiển thị, kiểm điều kiện nhóm nhỏ.

## 8. Vận dụng sáng tạo

### Mầm non
Không có điểm số. Dashboard dùng chỉ số chuyên cần (số ngày trẻ có mặt / số ngày học dự kiến của nhóm lớp) và khảo sát hài lòng của phụ huynh (số phiếu chọn "hài lòng" / số phiếu đã trả lời, ghi số phiếu chưa trả lời). Không đưa dữ liệu sức khỏe, cân nặng từng trẻ lên dashboard chung; không dùng dashboard để chẩn đoán. Nhóm dưới 5 trẻ ẩn số liệu.

### Tiểu học
Chỉ số dựa trên kết quả đánh giá định kỳ môn Toán, Tiếng Việt theo quy định đánh giá tiểu học hiện hành (TT 27/2020, đã được sửa đổi bởi TT 89/2026); không tự quy đổi kết quả nhận xét thành điểm số. Nhóm cần hỗ trợ do GV rà soát cùng minh chứng bài làm; dashboard chỉ gợi ý nơi cần xem.

### THCS
Như ví dụ trong bài. Có thể thêm chỉ số theo môn ở khối 9 trước kỳ cuối học kỳ; với các môn lớp 9 Sở ra đề chung cuối kỳ (nếu có), so sánh kết quả giữa các lớp vẫn chỉ dùng để rà soát, không đánh giá giáo viên.

### THPT
Phổ điểm thi thử theo môn cho lớp 12: dùng biểu đồ phân bố (bao nhiêu bài trong từng khoảng điểm), ghi mẫu số là số bài dự thi. Không dự báo đỗ/trượt cho từng học sinh, không công bố danh sách theo điểm. Nhóm học tự chọn có ít học sinh gộp lại hoặc ẩn.

Điều kiện khó khăn: không có máy tính trong phòng họp thì in trang ChiSo và HanhDong (một trang A4), không in dữ liệu từng lớp nếu có nhóm nhỏ. Không có mạng thì dashboard bảng tính vẫn chạy ngoại tuyến trên máy.

**Cảnh báo pháp lý:** Chỉ thị 37/CT-TTg yêu cầu không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng; dashboard này không dùng cho thi đua, khen thưởng hay xếp loại giáo viên. Quy định đánh giá học sinh THCS, THPT (TT 22/2021) đã được sửa đổi bởi TT 89/2026; bài không nêu ngưỡng xếp loại hay xét lên lớp, ngưỡng 20% chỉ là quy ước sàng lọc nội bộ. Dữ liệu điểm gắn với học sinh là dữ liệu cá nhân: xử lý đúng mục đích, tối thiểu (Luật 91/2025, Điều 3); phân quyền giới hạn truy cập (NĐ 356/2025, Điều 4 khoản 2). Ẩn nhóm dưới 5 học sinh là biện pháp nội bộ của khóa học. Các trích dẫn trên chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ, khối; không xếp hạng cá nhân; baseline là kỳ kiểm tra trước khi áp dụng):

| Chỉ số | Baseline (giả lập) | Cách đo |
|---|---|---|
| Thời gian chuẩn bị số liệu cho họp hội đồng | 6 giờ | PHT tự ghi |
| Số nhận xét trong biên bản có mẫu số | 2/9 | Đếm trong biên bản |
| Số nhóm cần rà soát có kết quả rà soát ghi lại đúng hạn | Chưa có | Cột cuối trang HanhDong |
| Số lần công bố nhóm dưới 5 học sinh | 1 | Mục tiêu 0 |

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT hướng dẫn tổ trưởng (người được hướng dẫn tự bấm, người hướng dẫn hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: đọc câu "9A2 học kém" và bảng số mục 3 | "Câu nhận xét ban đầu thiếu những gì?" |
| 5–13 | Bản chất: 4 phần của chỉ số; dữ liệu thiếu; nhóm nhỏ; tương quan | "Mẫu số của tỷ lệ dưới 5 là gì?" |
| 13–23 | Demo: Lab L09 lọc khối 9, xem thẻ mẫu quá nhỏ, đặt lại bộ lọc | "Vì sao lab không hiện điểm nhóm này?" |
| 23–38 | Thực hành: mỗi tổ trưởng làm Bước 2–5 trên tệp tải về, rồi viết 1 dòng hành động | "Nếu chia cho sĩ số, 9A2 ra bao nhiêu? Vì sao sai?" |
| 38–45 | Phản hồi: đọc chéo nhận xét của nhau, gạch câu gán nguyên nhân | "Ai duyệt trước khi trình hội đồng? Khi nào không dùng AI?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi bảng tính, chạy ca kiểm thử 2, 5, 6 trên bảng của nhau. Hỗ trợ 1:1 cho người chưa quen hàm SUMIFS: viết công thức một lần cùng nhau với từng điều kiện tách dòng, để họ tự thêm điều kiện thứ hai.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi. Minh chứng nộp vào **P6**: ảnh trang ChiSo có mẫu số (dữ liệu giả lập), bảng hành động rà soát, một đoạn nhận xét đã sửa (có cả bản nháp ban đầu để thấy chỗ sửa), ảnh cài đặt chia sẻ ở quyền xem.

Hành động tiếp theo: dùng cùng cấu trúc cho kỳ kiểm tra cuối học kỳ I; trước khi họp, ghi kết quả rà soát của 9A2 (hoặc nhóm tương ứng ở trường) vào cột cuối và so với kỳ này.
