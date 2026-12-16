---
id: pb-m06-giao-an-ai-co-dieu-chinh
kind: playbook
code: M06
title: Kế hoạch bài dạy có AI hỗ trợ nhưng vẫn là bài của lớp mình
summary: Tổ nhận 7 kế hoạch bài dạy gần giống nhau do chép bản nháp AI, có bản lệch yêu cầu cần đạt, có bản dẫn nguồn không có thật. Bài này hướng dẫn tổ trưởng rà bằng checklist yêu cầu cần đạt, xếp nhóm để trao đổi (không chấm điểm), dự giờ bằng phiếu 7 tiêu chí mức 0–3 theo minh chứng và phản hồi để giáo viên tự điều chỉnh.
levels: [MN, TH, THCS, THPT]
roles: [TTCM, PHT, HT, GV]
proficiency: thanh-thao
objectives:
  - Rà một kế hoạch bài dạy theo checklist 10 câu gắn yêu cầu cần đạt và xếp đúng một trong 4 nhóm Chờ kiểm, Dừng, Bổ sung, Dùng được
  - Giải thích được vì sao tỷ lệ câu giống khung chung không dùng để kết luận chất lượng hay "do AI viết"
  - Dự giờ bằng phiếu 7 tiêu chí, mỗi mức 0–3 ghi kèm minh chứng quan sát được, không cộng thành điểm xếp hạng
  - Viết phản hồi Ghi nhận – Câu hỏi – Đề xuất thử trong 2 ngày làm việc
prerequisites:
  - Biết tìm yêu cầu cần đạt của môn, lớp trong chương trình
  - Đã xem bài khung 4C và câu lệnh p-r09 (soạn khung bài dạy) trong thư viện
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b6
labIds: [L07, L13]
promptIds: [p-m06, p-r09]
resourceIds: [tpl-checklist-khbd-phieu-du-gio, ds-ra-soat-khbd]
legalRefs:
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: tt32-2018
    article: Chương trình GDPT 2018 (đối chiếu yêu cầu cần đạt; đọc cùng văn bản sửa đổi)
  - id: tt17-2025
    article: Sửa đổi, bổ sung Chương trình GDPT ban hành kèm TT 32/2018
  - id: tt51-2020
    article: Sửa đổi Chương trình Giáo dục mầm non (rà bản hợp nhất)
  - id: luat91-2025
    article: Điều 3 – nguyên tắc; Điều 23 khoản 1 – thông báo chậm nhất 72 giờ khi vi phạm có thể gây tổn hại
  - id: ct37-2026
    article: Gian lận bằng AI, thiết bị công nghệ cao trong kiểm tra, đánh giá
keywords: [giáo án, kế hoạch bài dạy, giáo án ai, chuyên môn, dự giờ, phiếu dự giờ, yêu cầu cần đạt, tổ trưởng chuyên môn, phản hồi, sao chép, khai báo ai]
assessment:
  rubric:
    - criterion: Rà theo yêu cầu cần đạt
      levels:
        - Rà theo cảm nhận hoặc theo độ dài giáo án
        - Có đối chiếu yêu cầu cần đạt nhưng không xem bằng chứng học sinh
        - Đủ 10 câu checklist, xếp đúng nhóm theo quy tắc, ghi minh chứng
        - Như mức 2, chỉ ra được lỗi hay gặp của tổ để đưa vào sinh hoạt chuyên môn
    - criterion: Đối xử công bằng với việc dùng AI
      levels:
        - Kết luận "giáo án AI" và phê bình giáo viên
        - Cấm dùng AI hoặc dùng tỷ lệ trùng để xếp loại
        - Cho phép dùng AI có khai báo; không dùng tỷ lệ trùng làm căn cứ
        - Như mức 2, hướng dẫn được cách khai báo và cách sửa bản nháp AI cho lớp
    - criterion: Dự giờ theo minh chứng
      levels:
        - Nhận xét chung, không có minh chứng
        - Có mức 0–3 nhưng minh chứng là cảm nhận
        - Mỗi tiêu chí có minh chứng quan sát được; không cộng tổng để xếp hạng
        - Như mức 2, minh chứng có số (số nhóm, số học sinh) và lời học sinh
    - criterion: Phản hồi
      levels:
        - Không phản hồi hoặc chỉ gửi điểm
        - Phản hồi muộn hoặc liệt kê nhiều lỗi cùng lúc
        - Đủ Ghi nhận – Câu hỏi – Đề xuất thử trong 2 ngày làm việc
        - Như mức 2, giáo viên tự chọn việc thử và có lịch gặp lại
  questions:
    - q: KHBD_05 giống khung chung của tổ 85% nhưng đạt cả 10 câu checklist. Xếp nhóm nào?
      options:
        - Dừng, vì giống khung quá nhiều
        - Dùng được, vì tỷ lệ giống khung không phải tiêu chí xếp nhóm
        - Bổ sung, để giáo viên viết lại cho khác
      answer: 1
      explain: Dùng chung khung của tổ là bình thường. Điều cần xem là yêu cầu cần đạt, bằng chứng học sinh, điều chỉnh theo lớp, nguồn và an toàn dữ liệu.
    - q: Một kế hoạch có ghi tài liệu tham khảo nhưng tổ trưởng tìm không thấy tài liệu đó. Xử lý thế nào?
      options:
        - Bỏ qua vì không ảnh hưởng tiết dạy
        - Xếp nhóm Dừng – sửa trước khi dùng, trao đổi với giáo viên để thay nguồn có thật
        - Ghi chú để cuối năm xem lại
      answer: 1
      explain: Nguồn không có thật có thể đưa nội dung sai vào lớp. Đây là lỗi phải sửa trước khi dạy, không phải lỗi trình bày.
    - q: "Phiếu dự giờ có 7 tiêu chí, mức 2, 1, 1, 2, 3, 1, 0. Cách dùng đúng là gì?"
      options:
        - Cộng 10/21 điểm rồi xếp giáo viên vào nhóm trung bình
        - Dùng từng tiêu chí và minh chứng để chọn 1 ghi nhận, 1 câu hỏi, 1 việc thử
        - So với giáo viên khác trong tổ để thi đua
      answer: 1
      explain: Phiếu dự giờ để phản hồi theo minh chứng, không tự động xếp hạng. Tiêu chí 0 (thử điều chỉnh) gợi ý việc thử ở tiết sau.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản lý chuyên môn
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ C của **Trường Minh Họa** (trường giả lập) nhận **7 kế hoạch bài dạy (KHBD)** cho cùng một bài của khối 7, mỗi giáo viên dạy một lớp từ L1 đến L7. Tổ trưởng đọc thấy nhiều đoạn giống hệt nhau, câu chữ trơn tru nhưng chung chung: "học sinh tích cực, chủ động", "giáo viên tổ chức hoạt động nhóm hiệu quả".

Khi rà kỹ (dữ liệu giả lập):

- KHBD_03 chép yêu cầu cần đạt của một lớp khác.
- KHBD_04 ghi một cuốn sách tham khảo mà tổ trưởng tìm không thấy ở đâu.
- KHBD_06 có hoạt động "chạy thử trên AI bảng điểm của lớp để phân nhóm", nghĩa là danh sách học sinh kèm điểm đã được dán lên một công cụ AI công cộng.
- KHBD_02 có hoạt động luyện tập cần máy tính cho mỗi học sinh, trong khi lớp L2 không có phòng máy.

Phản ứng đầu tiên trong tổ là "cấm dùng AI soạn bài" và "ai trùng trên 70% phải viết lại". Cả hai đều không giải quyết đúng vấn đề: KHBD_05 trùng khung 85% nhưng là bài tốt; KHBD_06 chỉ trùng 60% nhưng có lỗi nghiêm trọng nhất.

Hệ quả khi làm sai: học sinh học theo yêu cầu cần đạt của lớp khác; nội dung sai từ nguồn không có thật; dữ liệu học sinh bị đưa ra ngoài; giáo viên giấu việc dùng AI thay vì khai báo. Mục tiêu của bài: tổ trưởng rà theo **yêu cầu cần đạt và bằng chứng học sinh**, xếp nhóm để **trao đổi**, dự giờ và phản hồi theo **minh chứng**, không chấm điểm, không kết luận "giáo án do AI viết".

## 2. Hiểu bản chất

Bản nháp AI giống **một bộ quần áo may sẵn**: có thể dùng làm điểm xuất phát, nhưng phải sửa cho vừa từng học sinh của lớp mình. Vấn đề không nằm ở chỗ áo may sẵn, mà ở chỗ không ai thử áo trước khi mặc.

Ba câu hỏi gốc khi đọc bất kỳ KHBD nào:

1. **Học sinh cần làm được gì?** (yêu cầu cần đạt đúng chương trình của môn, lớp)
2. **Nhìn vào đâu để biết học sinh đã làm được?** (sản phẩm, lời nói, bài làm trong giờ)
3. **Bài này là của lớp nào?** (điều chỉnh cho học sinh, thiết bị, bối cảnh của lớp đó)

Điều lệ trường (TT 15/2026, Điều 17 khoản 5) có nội dung **ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát**. Bài này hiểu "có kiểm soát" là: có khai báo, có người rà, có minh chứng, có giới hạn dữ liệu đưa vào AI.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Yêu cầu cần đạt | Điều học sinh làm được sau bài, chép đúng từ chương trình | Mục tiêu chung kiểu "học sinh tích cực" |
| Bằng chứng học sinh | Sản phẩm, lời nói, bài làm quan sát được trong giờ | Lời giáo viên giảng |
| Khung chung của tổ | Cấu trúc hoạt động tổ thống nhất, ai cũng dùng | Bằng chứng sao chép |
| Khai báo AI | Một dòng ghi công cụ, việc AI làm, phần giáo viên đã sửa | Lời thú nhận |
| Tỷ lệ giống khung | Số câu giống bản nháp/khung trên tổng số câu, để gợi chuyện | Tiêu chí xếp nhóm hay xếp loại |
| Phiếu dự giờ 0–3 | Mức theo minh chứng từng tiêu chí, để phản hồi | Điểm cộng tổng để thi đua |

Ví dụ đúng: "HĐ3 hướng tới YCCĐ2; bằng chứng: mỗi nhóm nộp bảng số liệu của lớp mình; có phiếu gợi ý cho 6 em cần hỗ trợ đọc bảng. Khai báo: AI gợi ý 4 câu hỏi, GV bỏ 1 câu sai, thay số liệu bằng số liệu lớp."

Phản ví dụ: "Giáo án này do AI viết, đề nghị làm lại." Câu này không chỉ ra lỗi nào, không giúp giáo viên sửa, và các công cụ tự nhận "phát hiện văn bản do AI viết" có thể báo sai, không dùng làm căn cứ kết luận về giáo viên.

## 3. Quan sát trực quan

Kết quả rà 7 KHBD (tệp `ds-ra-soat-khbd`, dữ liệu giả lập):

| KHBD | YCCĐ khớp | HĐ gắn/tổng | SP học sinh | Điều chỉnh theo lớp | Nguồn kiểm được | Khai báo AI | Dữ liệu HS trên AI | Không thiết bị | Giống khung | Nhóm |
|---|---|---|---|---|---|---|---|---|---:|---|
| 01 | Có | 4/4 | Có | Có | Có | Có | Không | Có | 35% | Dùng được |
| 02 | Có | 3/4 | Có | Không | Có | Có | Không | Không | 88% | Bổ sung |
| 03 | Không | 4/4 | Có | Có | Có | Có | Không | Có | 90% | Dừng |
| 04 | Có | 4/4 | Có | Có | Không | Không | Không | Có | 72% | Dừng |
| 05 | Có | 4/4 | Có | Có | Có | Có | Không | Có | 85% | Dùng được |
| 06 | Có | 2/4 | Không | Không | Có | Có | **Có** | Không | 60% | Dừng |
| 07 | Chưa kiểm | 3/3 | Có | Có | Có | Có | Không | Có | 40% | Chờ kiểm |

<figure class="visual">
<svg viewBox="0 0 720 290" role="img" aria-labelledby="m06-fig1-t m06-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m06-fig1-t">Tỷ lệ giống khung và nhóm xếp theo checklist của 7 kế hoạch bài dạy</title>
  <desc id="m06-fig1-d">Trục ngang là tỷ lệ câu giống khung từ 0 đến 100 phần trăm. Bốn hàng là nhóm xếp theo checklist. Hàng Dùng được có KHBD 01 ở 35% và 05 ở 85%. Hàng Bổ sung có 02 ở 88%. Hàng Dừng có 06 ở 60%, 04 ở 72%, 03 ở 90%. Hàng Chờ kiểm có 07 ở 40%. Bài giống khung nhiều nằm ở cả hàng Dùng được và hàng Dừng, nên tỷ lệ giống khung không quyết định nhóm.</desc>
  <style>
    .m06h{font:600 13px system-ui,sans-serif;fill:#10233f}
    .m06s{font:12px system-ui,sans-serif;fill:#334}
    .m06g{stroke:#c8d0da;stroke-width:1}
    .m06p{fill:#1f3a5f}
    .m06r{fill:#fdecea;stroke:#a33;stroke-width:2}
  </style>
  <text x="10" y="22" class="m06h">Giống khung nhiều không có nghĩa là bài kém, giống ít không có nghĩa là bài tốt</text>
  <line x1="170" y1="40" x2="170" y2="240" class="m06g"/><line x1="295" y1="40" x2="295" y2="240" class="m06g"/><line x1="420" y1="40" x2="420" y2="240" class="m06g"/><line x1="545" y1="40" x2="545" y2="240" class="m06g"/><line x1="670" y1="40" x2="670" y2="240" class="m06g"/>
  <text x="164" y="258" class="m06s">0%</text><text x="285" y="258" class="m06s">25%</text><text x="410" y="258" class="m06s">50%</text><text x="535" y="258" class="m06s">75%</text><text x="652" y="258" class="m06s">100%</text>
  <text x="10" y="74" class="m06h">Dùng được (●)</text>
  <circle cx="345" cy="70" r="8" class="m06p"/><text x="330" y="56" class="m06s">01 (35%)</text>
  <circle cx="595" cy="70" r="8" class="m06p"/><text x="568" y="56" class="m06s">05 (85%)</text>
  <text x="10" y="124" class="m06h">Bổ sung (■)</text>
  <rect x="602" y="112" width="16" height="16" class="m06p"/><text x="575" y="106" class="m06s">02 (88%)</text>
  <text x="10" y="174" class="m06h">Dừng – sửa (▲)</text>
  <path d="M470,160 L479,177 L461,177 Z" class="m06r"/><text x="446" y="154" class="m06s">06 (60%)</text>
  <path d="M530,160 L539,177 L521,177 Z" class="m06r"/><text x="508" y="154" class="m06s">04 (72%)</text>
  <path d="M620,160 L629,177 L611,177 Z" class="m06r"/><text x="604" y="154" class="m06s">03 (90%)</text>
  <text x="10" y="224" class="m06h">Chờ kiểm (◆)</text>
  <path d="M370,210 L379,220 L370,230 L361,220 Z" class="m06p"/><text x="355" y="204" class="m06s">07 (40%)</text>
  <text x="10" y="282" class="m06s">Trục ngang: tỷ lệ câu giống khung chung (5 điểm ảnh cho 1%). Mỗi hàng có hình dạng riêng, không cần phân biệt màu.</text>
</svg>
<figcaption>Hình 1. Tỷ lệ giống khung của 7 KHBD so với nhóm xếp theo checklist (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát điều gì:

- Bài giống khung nhiều nhất (03, 90%) và bài giống khung nhiều thứ ba (05, 85%) nằm ở **hai hàng đối nghịch**. Nếu xếp theo tỷ lệ giống, tổ sẽ bắt sửa bài tốt và có thể bỏ sót bài có lỗi.
- KHBD_06 giống khung chỉ 60% nhưng có lỗi nặng nhất: dữ liệu học sinh đã ra ngoài.
- KHBD_07 chưa được xếp vì yêu cầu cần đạt chưa kiểm. "Chưa kiểm" không được tự hiểu là "đạt".

Tóm lại: Dùng được 2, Bổ sung 1, Dừng 3, Chờ kiểm 1, tổng 7.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: checklist in + bảng tính xếp nhóm | Tổ trưởng rà 10 câu, nhập Có/Không/Chưa kiểm, công thức xếp nhóm | Thấp | Mọi trường | Mất khoảng 10–15 phút mỗi KHBD lần đầu | **Mặc định** |
| So sánh tài liệu trong trình soạn thảo | Dùng chức năng so sánh hai tài liệu để thấy phần GV đã sửa so với khung tổ | Có sẵn trong phần mềm soạn thảo phổ biến | Cần bản điện tử | Chỉ cho thấy khác biệt chữ, không cho biết bài có tốt không | Khi trao đổi "phần nào là của lớp mình" |
| AI chat | Dán KHBD đã bỏ thông tin học sinh vào câu lệnh `p-m06` để có bản rà nháp và 3 câu hỏi phản hồi | Tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được phép | Không biết nguồn có thật không; có thể tự thêm yêu cầu cần đạt | Khi tổ trưởng cần gợi ý câu hỏi phản hồi, đã tự rà phần nguồn |
| AI Agent | Đọc nhiều tệp KHBD giả, điền bảng rà, xuất báo cáo theo tổ | Cần môi trường Agent được cấp quyền | Ít trường có | Không cho Agent gửi nhận xét cho GV hay ghi vào hồ sơ | Khi thử nghiệm quy trình với dữ liệu giả |
| Nền tảng sẵn có | Kho học liệu/LMS có bước duyệt của tổ; Lab L07 để GV luyện câu lệnh có khai báo; Lab L13 để thử xem mô phỏng có thêm giá trị so với không dùng | Theo nền tảng | Tùy cấu hình | Bước duyệt trên nền tảng không thay checklist | Khi trường đã có kho học liệu có phân quyền |

Phần cốt lõi **không cần AI**: đối chiếu yêu cầu cần đạt, mở kiểm nguồn và xem bằng chứng học sinh là việc chuyên môn của tổ trưởng. Không dùng công cụ "phát hiện AI" để kết luận về giáo viên.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính và trình soạn thảo. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Tải mẫu `tpl-checklist-khbd-phieu-du-gio` trước khi bắt đầu.

**Bước 1. Thống nhất quy ước của tổ.** Họp tổ 15 phút, chốt 4 điều và ghi vào biên bản sinh hoạt chuyên môn:
- Được dùng AI để soạn, **phải khai báo**.
- Dùng chung khung của tổ là được; điều bắt buộc là yêu cầu cần đạt đúng và điều chỉnh theo lớp.
- Không dán tên, ảnh, điểm học sinh vào công cụ AI.
- Nộp KHBD trước tiết dạy 5 ngày làm việc để kịp rà.
- Lỗi thường gặp: chỉ thông báo "cấm AI". GV vẫn dùng nhưng không khai báo, tổ mất khả năng kiểm soát.

**Bước 2. Giáo viên thêm dòng khai báo AI.** Cuối KHBD, một dòng theo mẫu:

```
Khai báo AI: Công cụ: [tên công cụ được trường cho phép]. AI làm: gợi ý 4 câu hỏi HĐ3.
GV đã sửa: bỏ 1 câu sai đáp án, thay số liệu bằng số liệu giả lập của lớp L1, thêm phiếu gợi ý cho nhóm cần hỗ trợ.
Dữ liệu đã đưa vào AI: không có thông tin học sinh.
```

- Kết quả nhìn thấy: tổ trưởng biết phần nào cần đọc kỹ.

**Bước 3. Tổ trưởng rà theo checklist 10 câu.** Mở KHBD và chương trình môn song song. Với từng câu, chọn *Có / Không / Chưa kiểm* và ghi minh chứng:
- Câu 1: đặt yêu cầu cần đạt trong KHBD cạnh yêu cầu cần đạt trong chương trình của **đúng môn, đúng lớp** (Chương trình GDPT 2018 – TT 32/2018, sửa đổi bởi TT 17/2025). Không chắc thì ghi "Chưa kiểm", không đoán.
- Câu 2: đếm số hoạt động có ghi yêu cầu cần đạt / tổng số hoạt động.
- Câu 5: mở từng nguồn. Tìm không thấy thì ghi "Không".
- Câu 7: đọc kỹ hoạt động có chữ "AI", "chạy thử", "nhập dữ liệu". Có dấu hiệu dán dữ liệu học sinh thì ghi "Có".
- Lỗi thường gặp: chấm câu 4 "Có" vì KHBD ghi tên lớp. Điều chỉnh theo lớp nghĩa là có **một chi tiết riêng** (nhóm cần hỗ trợ, thiết bị, tình huống của lớp), không phải chỉ đổi tên lớp.

**Bước 4. Nhập bảng tính và xếp nhóm bằng công thức.** Mở tệp `ds-ra-soat-khbd`. Cột: A mã, B tổ, C lớp, D YCCĐ khớp, E HĐ gắn, F HĐ tổng, G sản phẩm HS, H điều chỉnh theo lớp, I nguồn kiểm được, J khai báo AI, K dữ liệu HS trên AI, L không thiết bị, M giống khung. Ô N2:

```
=IF(OR(D2="Chưa kiểm";I2="Chưa kiểm");"Chờ kiểm";
 IF(OR(D2="Không";I2="Không";K2="Có");"Dừng – sửa trước khi dùng";
 IF(OR(E2<F2;G2="Không";H2="Không";J2="Không";L2="Không");"Bổ sung";"Dùng được")))
```

Gõ liền một dòng nếu bảng tính không nhận xuống dòng trong công thức. Kéo xuống 7 dòng. Kết quả: 01 và 05 Dùng được; 02 Bổ sung; 03, 04, 06 Dừng; 07 Chờ kiểm. Cột M **không có trong công thức**, đúng chủ ý.

Ô đếm: `=COUNTIF(N2:N8;"Dừng – sửa trước khi dùng")` ra 3. Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam.

**Bước 5. Trao đổi với giáo viên theo nhóm.**

| Nhóm | Cách trao đổi | Hạn |
|---|---|---|
| Dừng | Gặp trực tiếp trước tiết dạy, chỉ đúng lỗi (YCCĐ, nguồn, dữ liệu học sinh), GV sửa rồi tổ trưởng xác nhận | Trước tiết dạy |
| Bổ sung | Bình luận trên tệp, mỗi bình luận một việc cụ thể | 2 ngày làm việc |
| Chờ kiểm | Tổ trưởng hoặc GV đối chiếu chương trình xong mới xếp | 1 ngày làm việc |
| Dùng được | Ghi nhận một điểm tốt, xin phép đưa vào kho của tổ làm mẫu | Khi rà xong |

Riêng KHBD_06: báo PHT ngay. Đầu mối bảo vệ dữ liệu của trường đánh giá sự việc theo quy chế. Nếu xác định là vi phạm có thể gây tổn hại, việc thông báo thực hiện chậm nhất 72 giờ, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025). Tổ trưởng không tự xử lý thay quy trình này.

**Bước 6. Dự giờ theo phiếu 7 tiêu chí.** Ví dụ dự giờ lớp L2 sau khi KHBD_02 đã bổ sung (dữ liệu giả lập):

| # | Tiêu chí | Mức | Minh chứng quan sát được |
|---|---|---:|---|
| 1 | Yêu cầu cần đạt | 2 | GV viết mục tiêu bằng lời học sinh lên bảng; hỏi 3 em, 2 em nói lại được |
| 2 | Hoạt động và bằng chứng học sinh hiểu | 1 | 4/9 nhóm hoàn thành bảng phân loại đúng; 5 nhóm chép từ màn chiếu |
| 3 | Giá trị của công nghệ/AI so với không dùng | 1 | Video khởi động 5 phút, nội dung không được dùng lại ở hoạt động sau |
| 4 | Phân hóa và tiếp cận | 2 | Có phiếu gợi ý cho nhóm cần hỗ trợ; 2 nhóm dùng |
| 5 | Nguồn và quyền riêng tư | 3 | Nguồn ghi rõ; số liệu giả lập của lớp, không có tên học sinh |
| 6 | Phản hồi cho học sinh trong giờ | 1 | GV chữa bài chung cuối giờ, chưa phản hồi khi các nhóm đang làm |
| 7 | Thử điều chỉnh trong giờ | 0 | Phút 25 còn 5/9 nhóm chưa xong, GV giữ nguyên kế hoạch |

Không cộng tổng. Mỗi mức phải có minh chứng; không có minh chứng thì để trống và ghi "chưa quan sát được".

**Bước 7. Phản hồi trong 2 ngày làm việc.** Dùng mẫu 3 phần:
- *Ghi nhận*: "Phần nguồn và số liệu rất rõ, học sinh làm việc với số liệu của chính lớp mình (tiêu chí 5)."
- *Câu hỏi*: "Ở phút 25 còn 5/9 nhóm chưa xong bảng, thầy/cô thấy có những cách nào?"
- *Đề xuất thử*: "Tiết sau thử dừng 1 phút giữa hoạt động để các nhóm giơ thẻ tiến độ." GV tự chọn có thử hay không.
- Lỗi thường gặp: liệt kê cả 7 tiêu chí với lời chê. GV không biết bắt đầu từ đâu.

**Bước 8. Tổng hợp theo tổ hằng tháng.** Tổ trưởng điền bảng đo trong mẫu: số KHBD đã rà, số mỗi nhóm, lỗi hay gặp nhất. Lỗi hay gặp (ví dụ "hoạt động chưa gắn yêu cầu cần đạt") thành nội dung sinh hoạt chuyên môn tháng sau. PHT duyệt báo cáo; không công bố theo tên giáo viên.

**SOP rà KHBD có AI hỗ trợ (bản tóm tắt):**

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Soạn KHBD, khai báo phần AI hỗ trợ | GV | GV | Trước tiết dạy 5 ngày làm việc |
| 2 | Rà theo checklist, xếp nhóm | Tổ trưởng | Tổ trưởng | 2 ngày làm việc |
| 3 | Trao đổi theo nhóm; báo PHT nếu có dữ liệu học sinh trên AI | Tổ trưởng | Tổ trưởng | Trước tiết dạy |
| 4 | GV sửa, tổ trưởng xác nhận | GV | Tổ trưởng | Trước tiết dạy |
| 5 | Dự giờ theo phiếu 7 tiêu chí | Tổ trưởng/BGH | PHT | Theo lịch |
| 6 | Phản hồi Ghi nhận – Câu hỏi – Đề xuất thử | Người dự giờ | PHT | 2 ngày làm việc |
| 7 | Tổng hợp theo tổ, chọn chủ đề sinh hoạt chuyên môn | Tổ trưởng | PHT | Cuối tháng |

## 6. Thực hành có hướng dẫn

Đầu vào: tệp `ds-ra-soat-khbd`, mẫu `tpl-checklist-khbd-phieu-du-gio`, câu lệnh `p-m06` (rà) và `p-r09` (soạn khung 4C), Lab L07 và Lab L13.

1. Nhập tệp CSV, gõ công thức Bước 4. Đối chiếu kết quả với bảng ở mục 3: 2 – 1 – 3 – 1.
2. Sửa KHBD_02 thành: HĐ gắn 4/4, điều chỉnh theo lớp "Có", không thiết bị "Có". Kết quả phải chuyển sang "Dùng được". Đổi lại.
3. Đổi KHBD_07 cột D từ "Chưa kiểm" sang "Có". Kết quả phải là "Dùng được". Đổi sang "Không": phải là "Dừng".
4. Mở câu lệnh `p-m06`, điền biến *truong*, *to*, *mon*, *lop*, *yeu_cau_can_dat*, *dac_diem_lop*, *ke_hoach_bai_day* bằng ví dụ có sẵn (yêu cầu cần đạt trong ví dụ là câu giả lập để luyện tập). Nếu dùng AI được phép, kiểm bản rà: không có câu chấm điểm, không có yêu cầu cần đạt mới, mọi nguồn ghi "GV cần mở kiểm".
5. Mở Lab L07, viết một câu lệnh soạn hoạt động luyện tập có đủ 5 phần R-C-T-I-F, trong phần ràng buộc ghi "không dùng tên học sinh". Thêm dòng khai báo AI theo mẫu Bước 2.
6. Mở Lab L13, chọn một mô phỏng gần môn của mình. Viết 2 câu cho tiêu chí 3 của phiếu dự giờ: mô phỏng giúp học sinh thấy điều gì mà không dùng thì khó thấy; khi nào không cần dùng.
7. Viết một phản hồi 3 phần cho ví dụ dự giờ ở Bước 6, chọn tiêu chí khác với ví dụ mẫu.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (báo cáo tháng của tổ C, dữ liệu giả lập):

> Tháng 1/2027, tổ C rà 7 KHBD: Dùng được 2, Bổ sung 1, Dừng 3, Chờ kiểm 1. Lỗi hay gặp: yêu cầu cần đạt không khớp lớp (1), nguồn không kiểm được (1), dữ liệu học sinh đưa lên AI (1, đã báo PHT theo quy trình). 6/7 KHBD có dòng khai báo AI. Tỷ lệ giống khung không dùng để xếp nhóm. Chủ đề sinh hoạt chuyên môn tháng 2: "Gắn mỗi hoạt động với một bằng chứng học sinh". Báo cáo không nêu tên giáo viên.

Checklist trước khi gửi báo cáo hoặc phản hồi:

- [ ] Mỗi KHBD có đủ 10 câu checklist với minh chứng.
- [ ] Yêu cầu cần đạt đã đối chiếu đúng chương trình môn, lớp.
- [ ] Mọi nguồn đã được mở kiểm.
- [ ] Không có KHBD nào xếp nhóm theo tỷ lệ giống khung.
- [ ] Trường hợp có dữ liệu học sinh trên AI đã báo PHT, không tự xử lý.
- [ ] Phiếu dự giờ có minh chứng cho mỗi mức, không có tổng điểm.
- [ ] Phản hồi đủ 3 phần, gửi trong 2 ngày làm việc.
- [ ] Báo cáo theo tổ, không có tên giáo viên, không có câu "do AI viết".

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu 7 KHBD | Dùng được 2 (01, 05); Bổ sung 1 (02); Dừng 3 (03, 04, 06); Chờ kiểm 1 (07) |
| 2 | KHBD_05: giống khung 85%, đạt cả 10 câu | Dùng được |
| 3 | KHBD_03: yêu cầu cần đạt của lớp khác | Dừng – sửa trước khi dùng |
| 4 | KHBD_06: dữ liệu học sinh trên AI "Có" | Dừng; báo PHT, đầu mối dữ liệu đánh giá theo quy trình |
| 5 | KHBD_07: YCCĐ "Chưa kiểm" | Chờ kiểm, không phải Dùng được |
| 6 | KHBD_02 bổ sung 4/4, điều chỉnh "Có", không thiết bị "Có" | Dùng được |
| 7 | KHBD_01 đổi nguồn thành "Không" | Dừng |
| 8 | Phiếu dự giờ 2, 1, 1, 2, 3, 1, 0 được cộng thành 10/21 để xếp hạng | Sai cách dùng; phiếu chỉ để phản hồi theo tiêu chí |

Cách phát hiện sai nhanh: nếu kết quả nhóm thay đổi khi chỉ sửa cột M (giống khung), công thức đang dùng sai cột. Nếu một phản hồi không chỉ ra được minh chứng nào, đó là nhận xét cảm tính.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tổ dùng chung một khung soạn bằng AI cho cả học kỳ. Tổ trưởng chỉ cần rà kỹ khung một lần (yêu cầu cần đạt, nguồn), sau đó checklist mỗi KHBD tập trung vào câu 3, 4, 8 (bằng chứng, điều chỉnh, không thiết bị). Điều kiện khó khăn: lớp không có máy chiếu, mất điện; KHBD phải có phương án phiếu in và bảng phấn. Tổ trưởng rà bản giấy bằng checklist in, ghi kết quả vào sổ sinh hoạt tổ, nhập bảng tính sau.

### Mầm non
Dùng "kế hoạch hoạt động" thay cho KHBD; mục tiêu, kết quả mong đợi đối chiếu Chương trình Giáo dục mầm non (TT 51/2020 sửa đổi, rà bản hợp nhất). Trẻ không dùng màn hình, không tiếp xúc AI; AI chỉ hỗ trợ giáo viên chuẩn bị kịch bản, thẻ hình in. Tiêu chí 3 của phiếu dự giờ đổi thành "giá trị của đồ dùng thật, hoạt động trải nghiệm"; minh chứng là lời nói, thao tác, cảm xúc của trẻ. TT 15/2026 không áp dụng cho trường mầm non, trường theo điều lệ riêng.

### Tiểu học
Giáo viên chủ nhiệm dạy nhiều môn nên dùng bản nháp AI nhiều nhất; checklist câu 4 (điều chỉnh theo lớp) là trọng tâm. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; không để AI viết nhận xét từng học sinh từ dữ liệu có tên. Sinh hoạt tổ khối 15 phút có thể dùng để cùng sửa một bản nháp AI thành bài của từng lớp.

### THCS
Môn tích hợp có nhiều mạch nội dung; câu 1 cần đối chiếu đúng mạch của bài. Khi bài có mô phỏng (Lab L13), tiêu chí 3 hỏi: học sinh có dự đoán, quan sát, giải thích không, hay chỉ xem. Với Lịch sử và Địa lí, không chấp nhận sự kiện, số liệu do AI viết mà không có nguồn trong sách giáo khoa hoặc tài liệu đã kiểm.

### THPT
Học sinh cũng dùng AI, nên KHBD cần ghi học sinh được dùng AI ở hoạt động nào và phải khai báo thế nào. Hoạt động kiểm tra, đánh giá trong KHBD cần cách phòng gian lận; Chỉ thị 37/CT-TTg có nội dung về gian lận bằng AI, thiết bị công nghệ cao. Dự án, nghiên cứu nhỏ: tiêu chí 5 kiểm học sinh có trích nguồn và đánh giá nguồn không.

**Cảnh báo pháp lý:** Điều lệ trường (TT 15/2026, Điều 17 khoản 5) có nội dung ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát; áp dụng cho trường tiểu học, THCS, THPT. Yêu cầu cần đạt đối chiếu Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025; cần rà thêm văn bản sửa đổi khác) hoặc Chương trình Giáo dục mầm non (TT 51/2020 sửa đổi, rà bản hợp nhất). Dữ liệu học sinh chỉ xử lý đúng mục đích, tối thiểu (Luật 91/2025, Điều 3); khi có vi phạm có thể gây tổn hại, thông báo chậm nhất 72 giờ cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025). NĐ 13/2023 đã hết hiệu lực, không dùng làm căn cứ. Đánh giá học sinh theo TT 22/2021 và TT 27/2020 đã được TT 89/2026 sửa đổi. Quy tắc xếp 4 nhóm là công cụ nội bộ của tổ, không phải quy định. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng giáo viên; baseline lấy từ đợt rà đầu tiên): số KHBD nhóm Dừng / số KHBD đã rà (đợt đầu: 3/7); số KHBD có khai báo AI / số KHBD đã rà (đợt đầu: 6/7); số trường hợp dữ liệu học sinh trên AI (đích: 0); số phản hồi gửi trong 2 ngày làm việc / số tiết dự giờ; số tiêu chí 2 (bằng chứng học sinh hiểu) đạt mức 2 trở lên qua các đợt dự giờ của tổ. Không suy ra rằng dùng AI làm điểm học sinh tăng hay giảm; không hứa trước kết quả.

## 9. Hướng dẫn lại

Workshop 90 phút cho PHT hướng dẫn tổ trưởng chuyên môn (người được hướng dẫn tự rà, người hướng dẫn đặt câu hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–10 | Vấn đề: chiếu Hình 1, hỏi "nếu cấm bài giống khung trên 70%, bài nào bị oan, bài nào lọt?" | "Vì sao KHBD_06 nguy hiểm nhất?" |
| 10–25 | Bản chất: ba câu hỏi gốc; phân biệt khung chung và sao chép; đọc Điều 17 khoản 5 TT 15/2026 | "Có kiểm soát nghĩa là những gì ở tổ mình?" |
| 25–45 | Demo: PHT rà KHBD_02 theo 10 câu, dừng ở câu 4 để tổ trưởng tự quyết | "Ghi tên lớp có phải là điều chỉnh theo lớp không?" |
| 45–80 | Thực hành theo cặp: mỗi cặp rà 2 KHBD mẫu, gõ công thức xếp nhóm, viết 1 phản hồi 3 phần cho ví dụ dự giờ | "Minh chứng của mức này là gì? Ai duyệt báo cáo?" |
| 80–90 | Phản hồi: hai cặp đổi phản hồi, kiểm có câu chấm điểm hay "do AI viết" không | "Khi nào không cần dùng AI để rà?" |

Hoạt động đồng đẳng: trong sinh hoạt tổ, hai giáo viên đổi KHBD, rà cho nhau bằng checklist, mỗi người chỉ được nêu 1 ghi nhận và 1 đề xuất. Hỗ trợ 1:1: với giáo viên có KHBD nhóm Dừng, tổ trưởng ngồi cạnh khi giáo viên mở chương trình và tự sửa yêu cầu cần đạt; tổ trưởng hỏi "câu nào trong chương trình khớp với hoạt động này?" thay vì sửa hộ.

Phiên rút gọn 15 phút: 3 phút Hình 1, 4 phút demo công thức xếp nhóm, 5 phút mỗi người rà 1 KHBD mẫu, 3 phút kiểm đáp án.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Rubric dùng để tự cải tiến, không xếp loại người.

Minh chứng nộp:

- **P6**: bảng rà 7 KHBD mẫu có công thức xếp nhóm và kết quả 2 – 1 – 3 – 1; một bản rà nháp bằng `p-m06` (nếu có) kèm ghi chú những chỗ đã sửa.
- **P7** (phiếu dự giờ của Buổi 7): phiếu 7 tiêu chí đã điền cho một tiết dạy thử, có minh chứng từng mức, và một phản hồi 3 phần.

Hành động tiếp theo: trong 2 tuần, tổ họp chốt quy ước khai báo AI và áp checklist cho các KHBD tháng tới; trong 30 ngày, dự giờ ít nhất một tiết theo phiếu 7 tiêu chí và đưa lỗi hay gặp nhất vào sinh hoạt chuyên môn.
