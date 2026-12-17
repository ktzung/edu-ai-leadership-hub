---
id: kit-k25-nang-cao
kind: kit
code: K25
title: Vẽ và phân tích biểu đồ khí hậu cột–đường từ bảng số liệu của trạm giả lập
summary: Học sinh lớp 8 thường đọc nhầm trục, lẫn đơn vị mm với °C và nhận xét khí hậu không có số liệu. Kit hướng dẫn GV tổ chức tiết 45 phút để học sinh tự vẽ biểu đồ nhiệt độ – lượng mưa của Trạm Minh Họa (số liệu giả lập), tính chỉ số và kiểm lỗi một nhận xét mẫu.
levels: [THCS]
grades: ["8"]
subject: Lịch sử và Địa lý – Địa lý
topic: Biểu đồ nhiệt độ và lượng mưa – vẽ từ bảng số liệu, tính chỉ số, nhận xét có bằng chứng
pedagogicalProblem: Học sinh đọc giá trị theo trục sai, so sánh cột mưa với đường nhiệt như cùng một đại lượng và viết nhận xét khí hậu chung chung, không dẫn số liệu, không hỏi nguồn dữ liệu.
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - Học sinh vẽ đúng biểu đồ cột (lượng mưa) kết hợp đường (nhiệt độ) với hai trục có đơn vị, sai lệch mỗi giá trị không quá nửa ô lưới
  - Học sinh tính đúng nhiệt độ trung bình năm, biên độ nhiệt năm, tổng lượng mưa và xác định mùa mưa theo quy ước đã nêu
  - Học sinh viết nhận xét 3 câu, mỗi câu có ít nhất một số liệu, và phát hiện ít nhất 2 lỗi trong nhận xét mẫu
prerequisites:
  - Học sinh biết đọc biểu đồ cột và tính trung bình cộng
  - GV có giấy kẻ ô li hoặc giấy kẻ ô vuông cho học sinh
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k25-nc]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
keywords: [biểu đồ khí hậu, nhiệt độ, lượng mưa, biểu đồ cột đường, mùa mưa, biên độ nhiệt, dữ liệu mở, Atlat, địa lý lớp 8, trạm khí tượng giả lập]
assessment:
  rubric:
    - criterion: Biểu đồ đúng số liệu và quy ước
      levels:
        - "Thiếu trục hoặc đơn vị, nhiều giá trị sai"
        - "Có hai trục nhưng thang chia không đều"
        - "Hai trục có đơn vị, thang đều, cột và đường đúng số liệu"
        - "Như mức 2, có tên biểu đồ, nguồn dữ liệu, chú giải không dựa riêng vào màu"
    - criterion: Nhận xét có bằng chứng
      levels:
        - "Nhận xét chung chung, không có số"
        - "Có số nhưng đọc nhầm trục hoặc đơn vị"
        - "Mỗi câu có số liệu đúng và đơn vị"
        - "Như mức 2, chỉ ra lỗi trong nhận xét mẫu và giải thích cách sửa"
  questions:
    - q: Tổng lượng mưa năm của Trạm Minh Họa (số liệu giả lập) là bao nhiêu?
      options:
        - "1685 mm"
        - "1430 mm"
        - "320 mm"
      answer: 0
      explain: Cộng 12 tháng được 1685 mm. 1430 mm chỉ là lượng mưa các tháng 5–10; 320 mm là tháng 8.
    - q: Theo quy ước tháng mưa có lượng mưa từ 100 mm trở lên, tháng 4 (90 mm) có thuộc mùa mưa không?
      options:
        - "Có, vì gần 100 mm"
        - "Không, vì 90 mm nhỏ hơn 100 mm"
        - "Có, vì nhiệt độ tháng 4 trên 24 °C"
      answer: 1
      explain: Quy ước so lượng mưa với 100 mm, không làm tròn và không dùng nhiệt độ để xét tháng mưa.
    - q: Học sinh nói "Tháng 7 mưa nhiều nhất vì đường cao nhất". Lỗi chính là gì?
      options:
        - "Đọc đường nhiệt độ như lượng mưa"
        - "Tính sai tổng lượng mưa"
        - "Không có lỗi"
      answer: 0
      explain: Đường biểu thị nhiệt độ (°C, trục phải). Lượng mưa đọc ở cột theo trục trái; cột cao nhất là tháng 8.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Địa lý THCS
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Lịch sử và Địa lý của **Trường Minh Họa** (trường giả lập) chấm thử bài vẽ biểu đồ khí hậu của lớp 8B (34 học sinh, `HS_DEMO_01`–`HS_DEMO_34`). Kết quả rà soát (dữ liệu giả lập):

| Lỗi | Số bài |
|---|---:|
| Thang chia trục không đều (0, 50, 200, 300…) | 12 |
| Chỉ có một trục, nhiệt độ và lượng mưa dùng chung số | 9 |
| Nhận xét "khí hậu nóng ẩm" không có số liệu | 21 |
| Không ghi tên trạm, nguồn số liệu | 30 |

GV B còn kể: một em chép số liệu "trên mạng" cho một thành phố, không có năm, không có đơn vị. Khi hỏi nguồn, em không biết. Nếu tổ bỏ qua, học sinh quen nhận xét theo cảm giác và tin mọi bảng số tìm được. Với dữ liệu mở, học sinh cần biết hỏi: trạm nào, giai đoạn nào, đơn vị gì, ai công bố.

## 2. Hiểu bản chất

**Biểu đồ khí hậu** của một trạm thường gộp hai đại lượng: **lượng mưa** từng tháng (mm, vẽ cột) và **nhiệt độ trung bình** từng tháng (°C, vẽ đường). Hai đại lượng có hai trục riêng. Đọc giá trị nào thì nhìn trục của đại lượng đó.

Ẩn dụ: một tờ phiếu sức khỏe ghi cả chiều cao (cm) và cân nặng (kg). Không ai nói "cao 40 kg". Biểu đồ khí hậu cũng vậy: không so "cột cao hơn đường" như so cùng một thứ.

Ví dụ đúng: "Tháng 8 mưa nhiều nhất, 320 mm (cột cao nhất, trục trái)."

Phản ví dụ: "Tháng 7 mưa nhiều nhất vì đường cao nhất" – đọc nhầm đường nhiệt độ. Hoặc: "Tháng 1 nhiệt độ thấp vì cột thấp" – cột là mưa, không phải nhiệt.

| Thuật ngữ | Nghĩa | Dễ nhầm với |
|---|---|---|
| Nhiệt độ trung bình năm | Trung bình cộng 12 tháng | Nhiệt độ tháng nóng nhất |
| Biên độ nhiệt năm | Tháng cao nhất trừ tháng thấp nhất | Tổng nhiệt độ |
| Tổng lượng mưa năm | Cộng mưa 12 tháng | Lượng mưa tháng lớn nhất |
| Tháng mưa (quy ước trong bài) | Tháng có lượng mưa từ 100 mm | Tháng nóng |
| Dữ liệu mở | Số liệu công bố công khai, có nguồn, giấy phép | Số chép từ trang không rõ nguồn |

Quy ước 100 mm là quy ước thường gặp trong sách Địa lý; GV kiểm tra SGK đang dùng và giữ một quy ước thống nhất trong tổ.

**Yêu cầu cần đạt** bài hướng tới: vẽ và phân tích được biểu đồ nhiệt độ, lượng mưa của một trạm; rút ra đặc điểm khí hậu có dẫn số liệu. Đây là diễn đạt của nhóm biên soạn. GV đối chiếu nguyên văn phần Địa lý lớp 8 (và lớp 6 nếu dùng cho lớp 6) trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

Khung 4C:

| Bước | Trong tiết | Minh chứng hiểu |
|---|---|---|
| Context – Bối cảnh | Câu lạc bộ du lịch của trường chọn tháng đi dã ngoại ở vùng có Trạm Minh Họa | Học sinh nêu cần biết gì về thời tiết |
| Challenge – Thử thách | "Tháng nào nên tránh? Lấy số nào làm bằng chứng?" | Dự đoán ghi trên phiếu |
| Concept – Khái niệm | Vẽ cột–đường, hai trục; tính 4 chỉ số | Biểu đồ trên giấy ô li |
| Conclusion – Kết luận | Nhận xét 3 câu có số; sửa nhận xét mẫu có lỗi | Phiếu nhận xét |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy đọc và kiểm tra số liệu, không dạy thuộc "khí hậu nhiệt đới gió mùa". Dấu hiệu GV làm đúng: bảng số có tên trạm, giai đoạn, đơn vị, nguồn (hoặc ghi giả lập); học sinh tự vẽ và tự tính; nhận xét câu nào cũng có số. Dấu hiệu chưa đúng: GV chiếu biểu đồ có sẵn rồi đọc kết luận; dùng số tải mạng không nguồn; để AI viết nhận xét cho học sinh chép.

Ba câu hỏi trao đổi với GV:

1. "Số liệu thầy cô dùng của trạm nào, giai đoạn nào, lấy ở đâu?"
2. "Học sinh nào đọc nhầm trục, em ấy tự sửa thế nào?"
3. "Nhận xét mẫu có lỗi giúp học sinh phát hiện được gì?"

## 3. Quan sát trực quan

Bảng số liệu **Trạm Minh Họa – số liệu giả lập do nhóm biên soạn đặt, không phải trạm thật**:

| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nhiệt độ (°C) | 16,5 | 17,8 | 20,4 | 24,1 | 27,6 | 29,3 | 29,6 | 29,0 | 27,8 | 25,2 | 21,6 | 18,0 |
| Lượng mưa (mm) | 20 | 28 | 45 | 90 | 190 | 240 | 290 | 320 | 260 | 130 | 50 | 22 |

Quan sát: cột cao nhất ở tháng nào? Điểm cao nhất của đường ở tháng nào? Hai tháng đó có trùng nhau không? Những cột nào vượt vạch đứt 100 mm?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k25nc-fig1-t k25nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k25nc-fig1-t">Biểu đồ nhiệt độ và lượng mưa Trạm Minh Họa (số liệu giả lập)</title>
  <desc id="k25nc-fig1-d">Mười hai cột gạch chéo là lượng mưa theo trục trái từ 0 đến 350 mm: tháng 1 đến 12 lần lượt 20, 28, 45, 90, 190, 240, 290, 320, 260, 130, 50, 22 mm. Đường có chấm tròn là nhiệt độ theo trục phải từ 0 đến 35 độ C: 16,5; 17,8; 20,4; 24,1; 27,6; 29,3; 29,6; 29,0; 27,8; 25,2; 21,6; 18,0. Vạch đứt ở mức 100 mm; các cột tháng 5 đến 10 vượt vạch. Cột cao nhất là tháng 8, điểm cao nhất của đường là tháng 7.</desc>
  <defs><pattern id="k25nc-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#cfe3f5"/><line x1="0" y1="0" x2="0" y2="7" stroke="#1f3a5f" stroke-width="2"/></pattern></defs>
  <style>.k25nc-t{font:12px system-ui,sans-serif;fill:#10233f}.k25nc-g{stroke:#c9d1da;stroke-width:1}</style>
  <line x1="80" y1="197.1" x2="640" y2="197.1" class="k25nc-g"/><line x1="80" y1="134.3" x2="640" y2="134.3" class="k25nc-g"/><line x1="80" y1="71.4" x2="640" y2="71.4" class="k25nc-g"/>
  <g fill="url(#k25nc-h)" stroke="#10233f"><rect x="77.3" y="247.4" width="26" height="12.6"/><rect x="124" y="242.4" width="26" height="17.6"/><rect x="170.7" y="231.7" width="26" height="28.3"/><rect x="217.3" y="203.4" width="26" height="56.6"/><rect x="264" y="140.6" width="26" height="119.4"/><rect x="310.7" y="109.1" width="26" height="150.9"/><rect x="357.3" y="77.7" width="26" height="182.3"/><rect x="404" y="58.9" width="26" height="201.1"/><rect x="450.7" y="96.6" width="26" height="163.4"/><rect x="497.3" y="178.3" width="26" height="81.7"/><rect x="544" y="228.6" width="26" height="31.4"/><rect x="590.7" y="246.2" width="26" height="13.8"/></g>
  <line x1="80" y1="197.1" x2="640" y2="197.1" stroke="#a33" stroke-width="2" stroke-dasharray="7 5"/><text x="560" y="191" class="k25nc-t">100 mm</text>
  <polyline points="103.3,156.3 150,148.1 196.7,131.8 243.3,108.5 290,86.5 336.7,75.8 383.3,73.9 430,77.7 476.7,85.3 523.3,101.6 570,124.2 616.7,146.9" fill="none" stroke="#7a1f1f" stroke-width="3"/>
  <g fill="#fff" stroke="#7a1f1f" stroke-width="2"><circle cx="103.3" cy="156.3" r="4"/><circle cx="150" cy="148.1" r="4"/><circle cx="196.7" cy="131.8" r="4"/><circle cx="243.3" cy="108.5" r="4"/><circle cx="290" cy="86.5" r="4"/><circle cx="336.7" cy="75.8" r="4"/><circle cx="383.3" cy="73.9" r="4"/><circle cx="430" cy="77.7" r="4"/><circle cx="476.7" cy="85.3" r="4"/><circle cx="523.3" cy="101.6" r="4"/><circle cx="570" cy="124.2" r="4"/><circle cx="616.7" cy="146.9" r="4"/></g>
  <line x1="80" y1="40" x2="80" y2="260" stroke="#10233f"/><line x1="640" y1="40" x2="640" y2="260" stroke="#10233f"/><line x1="80" y1="260" x2="640" y2="260" stroke="#10233f"/>
  <g class="k25nc-t" text-anchor="end"><text x="74" y="264">0</text><text x="74" y="201">100</text><text x="74" y="138">200</text><text x="74" y="75">300</text></g>
  <g class="k25nc-t"><text x="646" y="264">0</text><text x="646" y="201">10</text><text x="646" y="138">20</text><text x="646" y="75">30</text></g>
  <text x="8" y="28" class="k25nc-t">Lượng mưa (mm) – cột gạch chéo</text><text x="470" y="28" class="k25nc-t">Nhiệt độ (°C) – đường chấm tròn</text>
  <g class="k25nc-t" text-anchor="middle"><text x="103.3" y="278">1</text><text x="150" y="278">2</text><text x="196.7" y="278">3</text><text x="243.3" y="278">4</text><text x="290" y="278">5</text><text x="336.7" y="278">6</text><text x="383.3" y="278">7</text><text x="430" y="278">8</text><text x="476.7" y="278">9</text><text x="523.3" y="278">10</text><text x="570" y="278">11</text><text x="616.7" y="278">12</text><text x="360" y="296">Tháng</text></g>
</svg>
<figcaption>Hình 1. Biểu đồ cột–đường Trạm Minh Họa, vẽ đúng theo bảng số liệu giả lập (minh họa nguyên bản; thang 10 mm ứng với 1 °C để hai trục cùng vạch lưới).</figcaption>
</figure>

Cột cao nhất là tháng 8 (320 mm), điểm cao nhất của đường là tháng 7 (29,6 °C): hai đại lượng khác nhau nên không bắt buộc trùng tháng. Cột có gạch chéo, đường có chấm tròn, nên bản in đen trắng vẫn phân biệt được.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: giấy ô li, bút chì | Học sinh tự chia trục, vẽ cột, chấm điểm, nối đường | Không cần mạng | Chậm, dễ chia trục lệch | **Mặc định** cho lần vẽ đầu tiên |
| Bảng tính (Excel/Google Sheets) | Biểu đồ kết hợp cột–đường, trục phụ | Cần máy; kiểm tra điều kiện tài khoản tại trang chính thức | Máy tự chọn thang trục; học sinh không hiểu trục phụ | Sau khi đã vẽ tay, để kiểm tra |
| AI chat (cho GV) | Soạn câu hỏi phân tích, nhận xét mẫu có lỗi cài sẵn qua prompt `p-k25-nc` | Kiểm tra trang chính thức | AI có thể cộng sai, bịa số liệu trạm thật | Khi cần thêm câu hỏi phân hóa |
| AI Agent | Tạo nhiều bộ số giả lập kèm đáp án | Môi trường được phép | Phải tính lại từng đáp án | Tổ cần đề nhiều mã |

Chưa chụp màn hình bảng tính trên tài khoản thật; nếu giao diện khác, tìm chức năng "biểu đồ kết hợp" và "trục phụ". Học sinh không cần dùng AI.

## 5. Cầm tay chỉ việc

**Bước 1. Chọn số liệu.** Dùng bảng Trạm Minh Họa (giả lập). Nếu muốn số liệu thật, lấy bảng của một trạm trong SGK hoặc Atlat Địa lý Việt Nam trường đang có; ghi tên trạm, giai đoạn, đơn vị, nguồn trên phiếu. Lỗi thường gặp: chép số từ trang không rõ nguồn. Cách sửa: không có nguồn thì không dùng.

**Bước 2. Tự tính đáp án.** Nhiệt độ trung bình năm = 286,9 : 12 ≈ 23,9 °C. Biên độ = 29,6 − 16,5 = 13,1 °C. Tổng mưa = 1685 mm. Tháng mưa (≥ 100 mm): 5, 6, 7, 8, 9, 10; cộng 1430 mm, khoảng 85% tổng năm. Lỗi: quên tháng 10 (130 mm) hoặc tính tháng 4 (90 mm).

**Bước 3. Chuẩn bị giấy ô li** với gợi ý thang: 1 ô = 20 mm (trục trái), 1 ô = 2 °C (trục phải), cùng vạch lưới. Lỗi: học sinh tự chọn thang mỗi trục một kiểu, biểu đồ méo. Nhóm khá được tự chọn thang nhưng phải giải thích.

**Bước 4. Prompt `p-k25-nc` (tùy chọn)** để có nhận xét mẫu cài 3 lỗi. Tính lại mọi số AI đưa ra bằng máy tính cầm tay.

**Bước 5. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Nêu nhiệm vụ chọn tháng dã ngoại; chiếu bảng số | Đọc tên trạm, đơn vị, dòng "giả lập" |
| 4–8 | Challenge | "Tháng nào nên tránh? Bằng chứng?" | Ghi dự đoán |
| 8–23 | Concept | Hướng dẫn chia hai trục, vẽ 2 cột mẫu, chấm 2 điểm mẫu | Vẽ biểu đồ trên giấy ô li |
| 23–31 | Concept | Giao tính 4 chỉ số; kiểm 3 bài ngẫu nhiên | Tính, đối chiếu cặp đôi |
| 31–38 | Conclusion | Phát nhận xét mẫu có lỗi | Gạch lỗi, sửa có số |
| 38–45 | Conclusion | Mời 2 nhóm trả lời Challenge | Viết nhận xét 3 câu có số |

**Bước 6. Storyboard video 60 giây** (quay tay vẽ trên giấy ô li):

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Bảng số, khoanh dòng "giả lập", đơn vị | "Đọc tên trạm, đơn vị, nguồn trước." |
| 2 | Kẻ trục trái mm, trục phải °C | "Hai đại lượng, hai trục." |
| 3 | Vẽ cột tháng 8 cao 320 mm | "Lượng mưa vẽ cột, đọc trục trái." |
| 4 | Chấm điểm tháng 7, nối đường | "Nhiệt độ vẽ đường, đọc trục phải." |
| 5 | Kẻ vạch 100 mm, tô dấu tháng 5–10 | "Tháng từ 100 mm trở lên là tháng mưa." |
| 6 | Viết "Tháng 8 mưa nhiều nhất, 320 mm" | "Mỗi nhận xét có một con số." |

## 6. Thực hành có hướng dẫn

GV tự vẽ biểu đồ một lần, so với Hình 1. Sau đó điền prompt `p-k25-nc` với *lop* = 8, *bang_so_lieu* = bảng trên, *quy_uoc_thang_mua* = "từ 100 mm". Đối chiếu đầu ra với đáp án mục 7.

**Phiếu học tập – Biểu đồ khí hậu Trạm Minh Họa** (in A4; số liệu giả lập)

Mã học sinh: `HS_DEMO_…`

Bài 1. Vẽ biểu đồ cột (lượng mưa) và đường (nhiệt độ) từ bảng. Ghi tên biểu đồ, hai đơn vị, nguồn "số liệu giả lập".

Bài 2. Tính: nhiệt độ trung bình năm ……; biên độ nhiệt năm ……; tổng lượng mưa ……; các tháng mưa …… (ghi phép tính).

Bài 3. Nhận xét mẫu dưới đây có lỗi. Gạch dưới câu sai, viết lại có số đúng:
"(a) Trạm Minh Họa nóng nhất vào tháng 8. (b) Mùa mưa kéo dài từ tháng 4 đến tháng 10. (c) Tổng lượng mưa năm là 1430 mm. (d) Tháng 1 lạnh nhất, 16,5 °C."

Bài 4. Câu lạc bộ nên tránh những tháng nào nếu muốn ít mưa? Trả lời 2 câu, có số liệu.

Bài 5 (mở rộng). Một bạn tìm được bảng khí hậu "của một thành phố" trên mạng, không có năm và nguồn. Em sẽ hỏi bạn 3 câu gì trước khi dùng?

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 2 | ≈ 23,9 °C; 13,1 °C; 1685 mm; tháng 5–10 |
| 3 | (a) sai: nóng nhất tháng 7, 29,6 °C. (b) sai: tháng 4 có 90 mm, mùa mưa tháng 5–10. (c) sai: 1430 mm là mùa mưa, cả năm 1685 mm. (d) đúng |
| 4 | Tránh tháng 6–9 (240–320 mm); chọn tháng 11–3 (dưới 60 mm) |
| 5 | Số liệu của trạm nào? Giai đoạn năm nào? Đơn vị và ai công bố? |

Lỗi thường gặp và cách hỗ trợ:

- Một trục cho hai đại lượng: hỏi "29,6 là mm hay °C?", cho kẻ thêm trục phải.
- Thang không đều: đếm ô giữa các vạch, mỗi khoảng phải bằng nhau.
- Đọc đường như cột: che đường bằng giấy, chỉ đọc cột.
- Chia trung bình cho 10 tháng: đếm lại số cột.

Checklist GV:

- [ ] Bảng số có tên trạm, đơn vị, ghi "giả lập" hoặc nguồn SGK/Atlat.
- [ ] Biểu đồ mẫu đúng từng giá trị; hai trục có đơn vị, thang đều.
- [ ] Cột và đường phân biệt bằng hình dạng, không chỉ màu.
- [ ] Mọi số AI đưa ra đã được tính lại.

Ca kiểm thử nhanh khi chấm:

| Đầu vào học sinh viết | Kết quả đúng |
|---|---|
| Biên độ = 29,6 − 16,5 | 13,1 °C |
| Mưa tháng 10 = 130 mm | Thuộc mùa mưa |
| Trung bình năm = 286,9 : 12 | ≈ 23,9 °C |
| Mùa mưa tháng 5–10 | 1430 mm ≈ 85% tổng năm |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: GV đưa bảng thứ hai "Trạm Minh Họa 2" (giả lập), mưa nhiều vào tháng 9–12. Học sinh so sánh hai biểu đồ cạnh nhau, viết 2 câu so sánh có số. Nhóm khá lấy số liệu một trạm trong SGK/Atlat, ghi nguồn và vẽ lại.

Phương án ngoại tuyến (không máy, không máy chiếu): in bảng số và phiếu; GV vẽ khung trục lên bảng. Lớp ghép trình độ: nhóm cần hỗ trợ nhận khung trục đã kẻ sẵn, chỉ vẽ cột và chấm điểm; nhóm khá tự chọn thang.

Nhận xét theo hướng tiến bộ: "`HS_DEMO_19` đã đọc đúng trục trái khi nhận xét mưa. Lần sau em ghi thêm đơn vị sau mỗi số." Đánh giá theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu thang điểm. AI không chấm bài học sinh.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tổ Lịch sử và Địa lý:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu bảng lỗi mục 1 | "Lỗi nào nhiều nhất ở lớp mình?" |
| 5–17 | Mỗi GV vẽ tay biểu đồ trên giấy ô li | "Thang 1 ô = 20 mm và 2 °C có cùng vạch không?" |
| 17–25 | Cặp GV đổi bài, đối chiếu Hình 1 | "Cột tháng 10 có vượt vạch 100 mm không?" |
| 25–37 | Điền prompt `p-k25-nc`, tính lại số AI đưa | "AI có cộng sai hay thêm trạm thật không?" |
| 37–45 | Thống nhất quy ước tháng mưa, nguồn số liệu dùng chung tổ | "Dự giờ quan sát nhận xét có số hay không?" |

Bản 15 phút: phút 0–5 và 17–25, GV tự vẽ ở nhà. Đồng đẳng: dự giờ chéo, đếm số câu nhận xét có số liệu ở 5 bài ngẫu nhiên. Hỗ trợ 1:1: GV chưa dùng bảng tính chỉ cần dạy bản vẽ tay.

## 10. Đánh giá

GV tự đánh giá theo rubric 2 tiêu chí (mức 0–3) và 3 câu hỏi. Người dự giờ dùng tiêu chí "Nhận xét có bằng chứng".

Minh chứng: **P5** – prompt `p-k25-nc` đã điền, ghi rõ chỗ AI sai và cách GV sửa; **P7** – ảnh 3 biểu đồ học sinh đã che mã, phiếu dự giờ.

Tiếp theo: dùng cùng quy trình cho bảng số liệu một trạm trong SGK (GV kiểm tra nguồn), so sánh với Trạm Minh Họa.
