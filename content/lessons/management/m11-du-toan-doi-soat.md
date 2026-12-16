---
id: pb-m11-du-toan-doi-soat
kind: playbook
code: M11
title: Thu chi minh bạch – dự toán, đối soát giả lập và tách quyền lập, duyệt, chi
summary: Sổ thu ghi 1.200.000 đồng nhưng sao kê giả lập có 1.300.000 đồng, không ai biết lệch ở đâu. Bài này dựng dự toán và bảng đối soát trên bảng tính với dữ liệu giả, phân loại từng chênh lệch, tách quyền lập – kiểm – duyệt – chi, và tuyệt đối không thực hiện giao dịch.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV]
proficiency: thanh-thao
objectives:
  - Lập dự toán có số lượng, đơn giá, thành tiền, dự phòng và so với thực chi, giải thích được từng khoản chênh
  - Đối soát sổ thu với sao kê giả lập, phân loại đúng khớp, thừa hoặc trùng, sổ ghi lớn hơn sao kê, còn phải thu, chưa xác định mã
  - Lập bảng tách quyền lập – kiểm – duyệt – chi – công khai và phát hiện được xung đột khi một người giữ hai vai
  - Viết SOP đối soát có người phụ trách, hạn, và quy tắc không đưa dữ liệu tài chính thật lên AI, không để AI giao dịch
prerequisites:
  - Biết dùng SUM, SUMIF, IF trong bảng tính
  - Hiểu quy chế thu chi nội bộ của đơn vị mình (bài không thay thế quy chế)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b2
labIds: []
promptIds: [p-m11]
resourceIds: [tpl-m11-du-toan-doi-soat, ds-m11-so-thu, ds-m11-sao-ke, ds-m11-du-toan]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền giới hạn truy cập
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dạng điện tử là chủ yếu
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
keywords: [tài chính, thu chi, đối soát, sao kê, minh bạch, dự toán, công khai tài chính, thu không tiền mặt, tách quyền, kế toán trường học]
assessment:
  rubric:
    - criterion: Dự toán
      levels:
        - Chỉ có tổng tiền, không có số lượng, đơn giá
        - Có số lượng, đơn giá nhưng thành tiền hoặc tổng sai
        - Đúng thành tiền, tổng, dự phòng; so được với thực chi
        - Như mức 2, giải thích từng khoản chênh bằng số liệu (ví dụ 4 học sinh vắng)
    - criterion: Đối soát
      levels:
        - Không đối soát hoặc chỉ so tổng
        - So tổng và thấy lệch nhưng không tìm được dòng lệch
        - Phân loại đúng từng mã học sinh và giao dịch chưa xác định mã
        - Như mức 2, có cột trạng thái xử lý, người xác minh, ngày; không tự sửa số
    - criterion: Tách quyền
      levels:
        - Một người làm từ lập đến chi
        - Có phân vai nhưng còn người vừa lập vừa duyệt hoặc vừa ghi sổ vừa đối soát
        - Mỗi bước một người khác nhau, có ô kiểm tra xung đột
        - Như mức 2, có người thay thế khi vắng mà vẫn không xung đột
    - criterion: An toàn dữ liệu và giao dịch
      levels:
        - Dán sao kê thật hoặc cho công cụ đăng nhập tài khoản ngân hàng
        - Không dán dữ liệu thật nhưng chưa có quy tắc bằng văn bản
        - SOP ghi rõ chỉ dùng dữ liệu giả hoặc tổng hợp; AI không giao dịch
        - Như mức 2, phân quyền xem tệp đối soát và có nhật ký chỉnh sửa
  questions:
    - q: Sổ ghi thu 1.200.000 đồng, sao kê 1.300.000 đồng. Kết luận nào đúng?
      options:
        - Thừa 100.000 đồng, ghi thêm vào sổ cho khớp
        - Tổng chỉ báo có lệch; phải đối soát từng dòng mới biết lệch do trùng, ghi sai hay chưa xác định mã
        - Sao kê sai, bỏ qua
      answer: 1
      explain: 100.000 là kết quả cộng của nhiều chênh lệch ngược chiều (+120.000 trùng, −20.000 ghi sai, −120.000 ghi khống, +120.000 chưa rõ mã). Chỉnh tổng cho khớp sẽ che lỗi.
    - q: HS_DEMO_06 có trong sổ ghi đã thu 120.000 nhưng sao kê không có giao dịch nào. Xử lý thế nào?
      options:
        - Coi như đã thu vì sổ đã ghi
        - Đánh dấu "sổ ghi lớn hơn sao kê", người ghi sổ và người đối soát cùng xác minh chứng từ, không tự xóa dòng
        - Nhắn nhóm lớp hỏi ai chưa nộp
      answer: 1
      explain: Có thể ghi nhầm mã hoặc ghi trước khi tiền về. Xác minh bằng chứng từ, trao đổi riêng nếu cần; không nêu tên học sinh trên nhóm chung.
    - q: Có nên cho AI Agent đăng nhập tài khoản ngân hàng của trường để tự đối soát và chuyển tiền hoàn trả?
      options:
        - Có, nếu Agent làm nhanh hơn
        - Không; bài chỉ dùng bảng tính giả lập, AI không giao dịch, không truy cập tài khoản thật
        - Có, nếu hiệu trưởng đồng ý bằng tin nhắn
      answer: 1
      explain: Giao dịch tài chính chỉ do người có thẩm quyền thực hiện trên hệ thống được cấp phép, theo quy định tài chính hiện hành của đơn vị.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị tài chính trường học
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường tiểu học giả lập) tổ chức chuyến trải nghiệm cho khối 4 với 150 học sinh. Dự toán 18.000.000 đồng, tương ứng 120.000 đồng/học sinh, nguồn kinh phí và cách thu thực hiện theo quy định tài chính hiện hành của đơn vị (trong bài là giả lập, thu qua chuyển khoản vào tài khoản của trường, nội dung ghi mã học sinh).

Để luyện tập, bài lấy **12 học sinh đầu danh sách một lớp**. Cuối tuần, kế toán (NV A) báo: "Sổ ghi đã thu 1.200.000 đồng, sao kê có 1.300.000 đồng, thừa 100.000 đồng." Một thành viên Ban đại diện cha mẹ học sinh hỏi: "Thừa thì tiền đó của ai?" Không ai trả lời được.

Khi đối soát từng dòng mới thấy:

| Mã | Sổ ghi | Sao kê | Vấn đề |
|---|---:|---:|---|
| HS_DEMO_03 | 120.000 | 240.000 | Phụ huynh chuyển 2 lần |
| HS_DEMO_04 | 120.000 | 100.000 | Sổ ghi đủ nhưng tiền về thiếu 20.000 |
| HS_DEMO_06 | 120.000 | 0 | Sổ ghi đã thu nhưng không có giao dịch |
| HS_DEMO_08 | 0 | 0 (có mã) | Có giao dịch 120.000 nội dung "CK tien trai nghiem", không ghi mã |
| HS_DEMO_12 | 0 | 0 | Chưa nộp |

Hệ quả khi làm sai:

- Chỉnh sổ "thêm 100.000" cho khớp tổng sẽ che cả 4 lỗi; HS_DEMO_03 không được hoàn phần chuyển trùng, HS_DEMO_06 bị coi là đã nộp.
- Nhắc "các em chưa nộp" trên nhóm lớp làm lộ thông tin gia đình.
- Một người vừa ghi sổ vừa tự đối soát vừa duyệt thì lỗi không ai phát hiện, và người đó cũng không được bảo vệ khi có nghi ngờ.

Mục tiêu: dự toán và đối soát trên bảng tính với **dữ liệu giả lập**, mỗi chênh lệch có tên loại, người xác minh, hạn; quyền lập – kiểm – duyệt – chi tách cho người khác nhau. Bài **không thực hiện giao dịch**, không dùng tài khoản thật, không trích văn bản tài chính nào; mọi thủ tục thu, chi, hoàn trả, công khai làm theo quy định tài chính hiện hành của đơn vị.

## 2. Hiểu bản chất

**Dự toán** là kế hoạch tiền: làm gì, bao nhiêu, đơn giá bao nhiêu. **Đối soát** là so hai nguồn ghi độc lập về cùng một dòng tiền (sổ của trường và sao kê của ngân hàng) để tìm chỗ không khớp. **Tách quyền** là để người khác nhau làm các bước, sao cho một lỗi (hay một việc sai) của một người sẽ được người kế tiếp nhìn thấy.

Ẩn dụ: hai người đếm cùng một túi bi, mỗi người ghi một tờ. Nếu hai tờ khớp, khả năng cao là đúng. Nếu một người vừa đếm vừa ghi cả hai tờ, khớp cũng chẳng chứng minh được gì.

Bảng phân biệt thuật ngữ:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Phải thu | Số tiền theo dự toán cho từng học sinh (120.000) | Số đã thu |
| Sổ ghi thu | Số kế toán đã ghi nhận | Số tiền thật đã về tài khoản |
| Sao kê (giả lập) | Danh sách giao dịch ngân hàng ghi nhận | Sổ của trường |
| Chênh lệch | Sao kê có mã − sổ ghi, tính **từng mã** | Hiệu hai tổng |
| Chưa xác định mã | Giao dịch có tiền nhưng không biết của ai | Tiền thừa |
| Dự phòng | Khoản để sẵn cho phát sinh, có quy định dùng | Tiền dư để chi tùy ý |

Ví dụ đúng: "Chênh lệch tổng +100.000 gồm: +120.000 HS_DEMO_03 chuyển trùng; −20.000 HS_DEMO_04 thiếu; −120.000 HS_DEMO_06 sổ ghi khi chưa có giao dịch; +120.000 giao dịch GD08 chưa xác định mã. Đang xác minh, hạn thứ Tư." Phản ví dụ: "Thừa 100.000, đã ghi bổ sung cho khớp."

## 3. Quan sát trực quan

Quan sát ba thanh: thanh nào dài nhất, thanh nào có phần nét đứt. So độ dài thanh "Sổ ghi thu" và phần liền của thanh "Sao kê": vì sao chúng gần bằng nhau nhưng vẫn có 4 dòng lệch?

<figure class="visual">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="m11-fig1-t m11-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m11-fig1-t">Phải thu, sổ ghi thu và sao kê của 12 học sinh; chuỗi tách quyền</title>
  <desc id="m11-fig1-d">Ba thanh ngang cùng tỉ lệ. Phải thu 1.440.000 đồng cho 12 học sinh. Sổ ghi thu 1.200.000 đồng cho 10 học sinh. Sao kê 1.300.000 đồng, gồm 1.180.000 đồng có mã học sinh (phần liền) và 120.000 đồng chưa xác định mã (phần nét đứt). Bên dưới là chuỗi bốn ô: Lập do kế toán, Kiểm và đối soát do người thứ hai, Duyệt do hiệu trưởng, Chi do người được giao trên hệ thống ngân hàng được cấp phép. Một ô AI có mũi tên tới ô Chi bị gạch chéo, ghi không giao dịch.</desc>
  <style>.p{fill:#d9e2ef;stroke:#1f3a5f;stroke-width:1.5}.s{fill:#1f3a5f}.k{fill:#0f766e}.u{fill:#fff;stroke:#a33;stroke-width:2;stroke-dasharray:5 3}.t{font:12px system-ui,sans-serif;fill:#334}.l{font:600 13px system-ui,sans-serif;fill:#10233f}.w{font:600 12px system-ui,sans-serif;fill:#fff}.h{font:700 14px system-ui,sans-serif;fill:#10233f}.bx{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.ai{fill:#fdecea;stroke:#a33;stroke-width:2}.a{stroke:#334;stroke-width:2;marker-end:url(#m11-arr)}</style>
  <defs><marker id="m11-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <text x="20" y="22" class="h">Đối soát 12 học sinh (tỉ lệ: 100 px = 250.000 đồng)</text>
  <text x="20" y="54" class="l">Phải thu</text><rect x="160" y="36" width="576" height="28" class="p"/><text x="170" y="55" class="t">1.440.000 = 12 × 120.000</text>
  <text x="20" y="99" class="l">Sổ ghi thu</text><rect x="160" y="81" width="480" height="28" class="s"/><text x="170" y="100" class="w">1.200.000 (10 em)</text>
  <text x="20" y="144" class="l">Sao kê</text><rect x="160" y="126" width="472" height="28" class="k"/><rect x="632" y="126" width="48" height="28" class="u"/><text x="170" y="145" class="w">1.180.000 có mã học sinh</text><text x="686" y="145" class="t">+120.000</text>
  <text x="160" y="174" class="t">Phần nét đứt: GD08 chưa xác định mã. Tổng sao kê 1.300.000 − sổ 1.200.000 = +100.000, nhưng có 4 dòng lệch bên trong.</text>
  <rect x="20" y="210" width="130" height="62" class="bx"/><text x="30" y="234" class="l">Lập</text><text x="30" y="254" class="t">Kế toán</text>
  <rect x="190" y="210" width="150" height="62" class="bx"/><text x="200" y="234" class="l">Kiểm, đối soát</text><text x="200" y="254" class="t">người thứ hai</text>
  <rect x="380" y="210" width="120" height="62" class="bx"/><text x="390" y="234" class="l">Duyệt</text><text x="390" y="254" class="t">Hiệu trưởng</text>
  <rect x="540" y="210" width="200" height="62" class="bx"/><text x="550" y="234" class="l">Chi</text><text x="550" y="254" class="t">người được giao, hệ thống</text><text x="550" y="268" class="t">được cấp phép</text>
  <line x1="150" y1="241" x2="188" y2="241" class="a"/><line x1="340" y1="241" x2="378" y2="241" class="a"/><line x1="500" y1="241" x2="538" y2="241" class="a"/>
  <rect x="560" y="290" width="70" height="30" class="ai"/><text x="572" y="310" class="l">AI</text>
  <line x1="630" y1="305" x2="660" y2="276" stroke="#a33" stroke-width="2"/><line x1="636" y1="280" x2="656" y2="300" stroke="#a33" stroke-width="3"/><line x1="656" y1="280" x2="636" y2="300" stroke="#a33" stroke-width="3"/><text x="670" y="310" class="t">không giao dịch</text>
</svg>
<figcaption>Hình 1. Ba nguồn số liệu và chuỗi tách quyền (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Dự toán và thực chi của cả chuyến (150 học sinh, 146 em đi thực tế):

| # | Nội dung | SL dự toán | Đơn giá | Dự toán | SL thực tế | Thực chi | Chênh |
|---|---|---:|---:|---:|---:|---:|---:|
| 1 | Thuê xe | 2 xe | 3.600.000 | 7.200.000 | 2 | 7.200.000 | 0 |
| 2 | Vé tham quan | 150 | 40.000 | 6.000.000 | 146 | 5.840.000 | 160.000 |
| 3 | Ăn nhẹ | 150 | 20.000 | 3.000.000 | 146 | 2.920.000 | 80.000 |
| 4 | Bảo hiểm chuyến đi | 150 | 8.000 | 1.200.000 | 150 | 1.200.000 | 0 |
| 5 | Dự phòng | 1 | 600.000 | 600.000 | 0 | 0 | 600.000 |
| | **Cộng** | | | **18.000.000** | | **17.160.000** | **840.000** |

Quan sát: 840.000 = 600.000 dự phòng chưa dùng + 4 em vắng × (40.000 + 20.000) = 240.000. Tỷ lệ thực hiện 17.160.000/18.000.000 = 95,3%. Bảo hiểm mua trước cho 150 em nên không đổi. Xử lý số còn lại theo quy định tài chính hiện hành của đơn vị và công khai theo quy chế của trường.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bảng tính dự toán + đối soát + bảng tách quyền | Kế toán lập, người thứ hai đối soát bằng công thức, HT duyệt | Có sẵn | Cần thống nhất mã nội dung chuyển khoản từ đầu | **Mặc định** |
| Phần mềm kế toán, phần mềm thu phí đơn vị đang dùng | Dùng chức năng đối soát nếu có | Theo hợp đồng | Không phải phần mềm nào cũng tách được từng mã | Khi đã có và được phân quyền |
| AI chat | Giải thích công thức, gợi ý cột kiểm tra, viết nháp thuyết minh chênh lệch từ **bảng tổng hợp đã bỏ thông tin cá nhân** | Miễn phí/trả phí tùy dịch vụ | Có thể cộng sai, có thể "đề xuất" cách hạch toán không đúng quy định | Khi cần hiểu công thức hoặc nháp lời văn |
| AI Agent | Chạy công thức trên tệp CSV **giả lập** trong thư mục thử | Cần môi trường Agent được phép | Không cho truy cập tài khoản, sao kê thật, phần mềm kế toán; không tạo lệnh chi | Chỉ để luyện tập hoặc kiểm thử mẫu bảng tính |
| Bản giấy hai người ký | In sổ thu và sao kê, hai người dò từng dòng, ký tên | Thấp | Chậm với danh sách dài | Khi không có máy hoặc cần đối chứng |

Toàn bộ nghiệp vụ trong bài **không cần AI**. Dữ liệu tài chính thật (sao kê có tên người chuyển, số tài khoản) không đưa lên công cụ AI công cộng. AI và Agent **không thực hiện giao dịch** dưới bất kỳ hình thức nào.

## 5. Cầm tay chỉ việc

Tên nút theo Google Trang tính giao diện tiếng Việt; Excel có các hàm cùng tên. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Tải `ds-m11-du-toan`, `ds-m11-so-thu`, `ds-m11-sao-ke` và mẫu `tpl-m11-du-toan-doi-soat`.

**Bước 1. Lập dự toán có công thức.** Nhập tệp dự toán vào trang "DuToan" (**Tệp → Nhập → Tải lên → Chèn trang tính mới**). Thêm cột kiểm tra và cột chênh:

```
H2  Kiểm dự toán   =IF(C2*D2<>E2;"LỖI thành tiền";"")
I2  Kiểm thực chi  =IF(F2*D2<>G2;"LỖI thực chi";"")
J2  Chênh          =E2-G2
E7  Tổng dự toán   =SUM(E2:E6)        → 18.000.000
G7  Tổng thực chi  =SUM(G2:G6)        → 17.160.000
J7  Tổng chênh     =SUM(J2:J6)        → 840.000
K7  Tỷ lệ thực hiện =G7/E7            → 95,3%
```

- Kết quả: không dòng nào báo LỖI; J7 = 840.000.
- Lỗi thường gặp: gõ số tiền có dấu chấm "7.200.000" thành chữ. Cách sửa: nhập số không dấu, định dạng **Định dạng → Số → Số** để hiện dấu phân cách.

**Bước 2. Nạp sổ thu và sao kê.** Trang "SoThu" (A ma_hs, B phai_thu, C so_ghi_thu, D ngay_ghi) và "SaoKe" (A ma_gd, B ngay, C so_tien, D noi_dung). Ở SaoKe thêm cột E tách mã học sinh từ nội dung:

```
E2  =IFERROR(MID(D2;SEARCH("HS_DEMO_";D2);10);"")
```

- Kết quả: GD08 có E trống vì nội dung "CK tien trai nghiem" không có mã.
- Lỗi thường gặp: mã thật của trường dài khác 10 ký tự. Cách sửa: đổi số 10 cho đúng độ dài mã, hoặc thống nhất mẫu nội dung chuyển khoản từ đầu (ví dụ "MÃHS_khoản").

**Bước 3. Đánh dấu giao dịch cần xem.** Ở SaoKe cột F:

```
F2  =IF(E2="";"CHƯA XÁC ĐỊNH MÃ";IF(COUNTIF(E:E;E2)>1;"KIỂM TRA TRÙNG";""))
```

- Kết quả: GD03 và GD04 "KIỂM TRA TRÙNG"; GD08 "CHƯA XÁC ĐỊNH MÃ".

**Bước 4. Đối soát từng mã.** Ở SoThu thêm:

```
E2  Sao kê có mã    =SUMIF(SaoKe!E:E;A2;SaoKe!C:C)
F2  Chênh (SK − sổ) =E2-C2
G2  Trạng thái      =IF(E2>B2;"THỪA/TRÙNG";IF(E2<C2;"SỔ GHI > SAO KÊ";IF(E2<B2;"CÒN PHẢI THU";"KHỚP")))
H2  Còn phải thu    =MAX(0;B2-E2)
I2  Thừa            =MAX(0;E2-B2)
```

Dòng tổng (hàng 14): `=SUM(B2:B13)` … và ô "Sao kê chưa xác định mã" `=SUM(SaoKe!C:C)-SUM(E2:E13)`.
- Kết quả đúng: KHỚP 7 mã; THỪA/TRÙNG 1 (03); SỔ GHI > SAO KÊ 2 (04, 06); CÒN PHẢI THU 2 (08, 12). Tổng: phải thu 1.440.000; sổ ghi 1.200.000; sao kê có mã 1.180.000; chưa xác định mã 120.000; còn phải thu 380.000; thừa 120.000.
- Kiểm tra chéo: 1.440.000 − 1.180.000 = 260.000 = 380.000 − 120.000.

**Bước 5. Ghi việc xác minh, không sửa số gốc.** Thêm cột J "Xử lý", K "Người xác minh", L "Hạn", M "Kết quả". Ví dụ:

| Mã | Trạng thái | Xử lý | Người xác minh |
|---|---|---|---|
| HS_DEMO_03 | THỪA/TRÙNG 120.000 | Liên hệ riêng phụ huynh xác nhận chuyển trùng; xử lý hoàn hoặc ghi nhận theo quy định tài chính hiện hành của đơn vị | Kế toán + người đối soát |
| HS_DEMO_04 | SỔ GHI > SAO KÊ 20.000 | Kiểm chứng từ; sửa sổ bằng bút toán điều chỉnh theo quy định, ghi lý do; báo riêng phụ huynh còn thiếu | Kế toán |
| HS_DEMO_06 | SỔ GHI > SAO KÊ 120.000 | Tìm chứng từ; kiểm tra có ghi nhầm mã không; chưa có chứng từ thì sổ không được ghi là đã thu | Người đối soát, báo HT |
| GD08 | CHƯA XÁC ĐỊNH MÃ | Đối chiếu ngày, số tiền với danh sách còn phải thu (08, 12); xác nhận riêng với phụ huynh trước khi gán | Kế toán |
| HS_DEMO_12 | CÒN PHẢI THU | GVCN nhắc **riêng** gia đình | GVCN |

- Lỗi thường gặp: gán GD08 cho HS_DEMO_08 chỉ vì "đoán". Cách sửa: chỉ gán sau khi phụ huynh xác nhận; ghi ngày xác nhận.
- Mọi thay đổi số gốc làm theo quy định tài chính hiện hành của đơn vị; bảng đối soát chỉ ghi trạng thái và việc xác minh.

**Bước 6. Bảng tách quyền và ô kiểm tra xung đột.** Trang "TachQuyen": hàng là việc, cột là người được giao. Ví dụ đúng:

| Việc | Người được giao |
|---|---|
| Lập dự toán | Kế toán (NV A) |
| Kiểm dự toán | PHT |
| Duyệt dự toán | HT |
| Ghi sổ thu | Kế toán (NV A) |
| Đối soát sổ thu – sao kê | Thủ quỹ (NV B) |
| Duyệt kết quả đối soát | HT |
| Thực hiện chi trên hệ thống được cấp phép | Người được HT giao theo quy định của đơn vị |
| Công khai | HT, theo quy chế công khai của trường |

Ô kiểm tra (giả sử B2 lập dự toán, B3 kiểm, B4 duyệt, B5 ghi sổ, B6 đối soát, B7 duyệt đối soát):

```
=IF(OR(B2=B4;B2=B3);"XUNG ĐỘT: người lập tự kiểm/duyệt";"")
=IF(B5=B6;"XUNG ĐỘT: người ghi sổ tự đối soát";"")
=IF(B6=B7;"XUNG ĐỘT: người đối soát tự duyệt";"")
```

- Kết quả: bảng ví dụ không có xung đột. Đổi B6 thành "Kế toán (NV A)": ô thứ hai báo XUNG ĐỘT.

**Bước 7. Thuyết minh, duyệt, lưu.** Viết thuyết minh chênh lệch (có thể dùng prompt `p-m11` với **bảng tổng hợp trạng thái đã bỏ mã học sinh**). HT duyệt kết quả đối soát. Lưu tệp ở thư mục giới hạn quyền (kế toán sửa, HT và người đối soát xem), bật lịch sử phiên bản. Hồ sơ lưu trữ theo quy định tài chính hiện hành của đơn vị.

**SOP đối soát (mỗi đợt thu):**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Lập dự toán, mức thu, mẫu nội dung chuyển khoản | Kế toán | HT | Trước thông báo thu |
| 2 | Kiểm dự toán (công thức, đơn giá) | PHT | HT | +2 ngày |
| 3 | Ghi sổ thu theo chứng từ | Kế toán | Kế toán | Hằng ngày trong đợt thu |
| 4 | Xuất sao kê, đối soát từng mã | Thủ quỹ (người thứ hai) | HT | Cuối mỗi tuần thu |
| 5 | Xác minh từng dòng lệch, liên hệ riêng phụ huynh | Kế toán, GVCN | HT | +3 ngày làm việc |
| 6 | Duyệt kết quả đối soát, quyết định xử lý theo quy định | HT | HT | Sau bước 5 |
| 7 | So dự toán – thực chi sau hoạt động, thuyết minh chênh | Kế toán | HT | Theo quy định của đơn vị |
| 8 | Công khai theo quy chế của trường | HT | HT | Theo quy chế |

## 6. Thực hành có hướng dẫn

Bài này không có lab riêng; thực hành hoàn toàn trên bảng tính với 3 tệp giả lập.

1. Làm Bước 1 với `ds-m11-du-toan`. Đối chiếu: 18.000.000 – 17.160.000 – 840.000 – 95,3%.
2. Sửa số lượng thực tế của vé từ 146 thành 150 nhưng không sửa thực chi: cột kiểm tra phải báo "LỖI thực chi". Trả lại 146.
3. Làm Bước 2–4 với `ds-m11-so-thu` và `ds-m11-sao-ke`. Đếm trạng thái bằng `=COUNTIF(G2:G13;"KHỚP")`…; kết quả 7 – 1 – 2 – 2.
4. Làm Bước 5: điền cột xử lý cho 5 dòng không khớp, không sửa cột số gốc.
5. Làm Bước 6, thử tạo một xung đột và xem ô báo.
6. Dùng prompt `p-m11` để nhờ AI rà công thức và viết nháp thuyết minh. Biến cần điền: tên đợt thu, mức thu, bảng tổng hợp trạng thái (không mã học sinh), bảng tách quyền theo chức danh, công thức đang dùng. Tự tính lại mọi tổng AI đưa ra.
7. Đổi tệp với đồng nghiệp, chạy ca kiểm thử mục 7 trên bảng của nhau.

## 7. Kiểm tra sản phẩm

Mẫu thuyết minh đúng: "Đợt thu chuyến trải nghiệm khối 4, trích 12 học sinh (dữ liệu giả lập). Phải thu 1.440.000; sổ ghi 1.200.000; sao kê 1.300.000 gồm 1.180.000 có mã và 120.000 chưa xác định mã (GD08). 7/12 mã khớp. Lệch: HS_DEMO_03 chuyển trùng 120.000; HS_DEMO_04 sổ ghi hơn sao kê 20.000; HS_DEMO_06 sổ ghi 120.000 chưa có giao dịch; HS_DEMO_08 và HS_DEMO_12 còn phải thu (GD08 đang xác minh với HS_DEMO_08). Chưa sửa số gốc; đang xác minh, hạn thứ Tư. Người đối soát: Thủ quỹ; người duyệt: HT."

Checklist trước khi trình HT:

- [ ] Dự toán: mọi dòng số lượng × đơn giá = thành tiền; tổng đúng.
- [ ] Đối soát theo từng mã, không chỉ so tổng.
- [ ] Giao dịch chưa xác định mã được liệt kê riêng, chưa gán cho ai.
- [ ] Không có số gốc nào bị sửa để "cho khớp"; mọi xử lý ghi ở cột riêng.
- [ ] Bảng tách quyền không có ô XUNG ĐỘT.
- [ ] Không nêu mã, tên học sinh còn phải thu trên kênh chung; nhắc riêng từng gia đình.
- [ ] Không có dữ liệu tài chính thật trên công cụ AI; không có bước nào AI giao dịch.
- [ ] Tệp ở thư mục giới hạn quyền, có lịch sử phiên bản.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dự toán mẫu | Dự toán 18.000.000; thực chi 17.160.000; chênh 840.000; thực hiện 95,3% |
| 2 | Chênh 840.000 | = 600.000 dự phòng + 4 × (40.000 + 20.000) |
| 3 | Đối soát mẫu | KHỚP 7, THỪA/TRÙNG 1, SỔ GHI > SAO KÊ 2, CÒN PHẢI THU 2 |
| 4 | Tổng | Còn phải thu 380.000; thừa 120.000; chưa xác định mã 120.000 |
| 5 | Kiểm tra chéo | 1.440.000 − 1.180.000 = 260.000 = 380.000 − 120.000 |
| 6 | Xác nhận GD08 là của HS_DEMO_08 (sửa nội dung GD08 có mã) | HS_DEMO_08 thành KHỚP; còn phải thu 260.000; chưa xác định mã 0 |
| 7 | Đặt đối soát = Kế toán (NV A) | Ô kiểm tra báo "XUNG ĐỘT: người ghi sổ tự đối soát" |
| 8 | Gõ "7.200.000" dạng chữ ở thành tiền | Cột kiểm tra báo LỖI hoặc tổng sai → phát hiện |

Cách phát hiện sai nhanh: nếu tổng chênh khớp nhưng vẫn có dòng trạng thái khác KHỚP, các lỗi đang bù trừ nhau; luôn đọc từng dòng.

## 8. Vận dụng sáng tạo

### Mầm non
Khoản tiền ăn bán trú theo ngày ăn thực tế là trường hợp hay gặp. Phải thu mỗi trẻ = số ngày ăn × đơn giá (ví dụ giả lập 22 ngày × 25.000 = 550.000; nếu quy chế thu chi nội bộ của trường cho phép trừ ngày nghỉ có báo trước, trẻ nghỉ 3 ngày còn 19 × 25.000 = 475.000). Đối soát thêm cột số ngày ăn từ sổ điểm danh bán trú. Không đưa thông tin sức khỏe của trẻ vào bảng thu.

### Tiểu học
Như ví dụ trong bài. GVCN không thu hộ tiền mặt nếu đơn vị đã thu qua tài khoản; nhắc riêng gia đình còn phải nộp, không đăng danh sách trên nhóm lớp (xem bài M09).

### THCS
Khoản thu theo đăng ký tự nguyện (nếu đơn vị được phép, theo quy định tài chính hiện hành) như đồng phục, tài liệu: đối soát thêm số lượng đăng ký – số lượng đã nhận – số tiền. Một lớp có thể có nhiều mức tiền theo cỡ, loại: thay cột "phải thu" cố định bằng công thức số lượng × đơn giá theo từng dòng đăng ký.

### THPT
Học sinh có thể tự chuyển khoản. Thống nhất mẫu nội dung chuyển khoản có mã học sinh và mã khoản ngay trong thông báo. Khoản thu, mức thu và cách hoàn trả làm theo quy định tài chính hiện hành của đơn vị; bài chỉ luyện kỹ thuật đối soát trên dữ liệu giả.

Điều kiện khó khăn: không có máy tính hoặc mạng thì in sổ thu và sao kê, hai người dò từng dòng bằng bút khác màu, ghi trạng thái theo đúng 4 loại, cùng ký. Trường nhỏ chỉ có một kế toán: HT hoặc PHT làm người đối soát; không để một người làm cả hai vai.

**Cảnh báo pháp lý:** Bài không trích văn bản tài chính nào. Mức thu, cách thu, chi, hoàn trả, hạch toán, công khai và lưu trữ làm **theo quy định tài chính hiện hành của đơn vị** và quy chế nội bộ đã được duyệt. Sao kê thật có tên người chuyển, số tài khoản là dữ liệu cá nhân; chỉ xử lý đúng mục đích, tối thiểu (Luật 91/2025, Điều 3). NĐ 356/2025 Điều 4 có danh mục dữ liệu nhạy cảm và nội dung phân quyền giới hạn truy cập; kế toán đối chiếu danh mục để xác định mức bảo vệ cho tệp đối soát. Điều lệ trường (TT 15/2026) cho phép hồ sơ quản lý dạng điện tử là chủ yếu (Điều 21 khoản 4) và yêu cầu ứng dụng AI an toàn, có kiểm soát (Điều 17 khoản 5). AI không phê duyệt, không giao dịch. Các trích dẫn trên chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo đợt thu, không xếp hạng cá nhân; baseline là đợt thu gần nhất trước khi áp dụng):

| Chỉ số | Baseline (giả lập) | Cách đo |
|---|---|---|
| Thời gian đối soát một đợt (giờ) | 6 | Người đối soát tự ghi |
| Số dòng lệch phát hiện trước khi công khai / tổng dòng lệch phát hiện | 1/4 | Bảng đối soát |
| Số giao dịch chưa xác định mã | 9 trên một khối | Cột CHƯA XÁC ĐỊNH MÃ |
| Số ô XUNG ĐỘT trong bảng tách quyền | 2 | Mục tiêu 0 |

Mẫu nội dung chuyển khoản thống nhất thường giảm số giao dịch chưa xác định mã; không hứa trước mức giảm.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho HT hoặc PHT hướng dẫn kế toán, thủ quỹ, GVCN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: "thừa 100.000, tiền đó của ai?" | "Tổng khớp có chứng minh từng dòng khớp không?" |
| 5–13 | Bản chất: phải thu, sổ ghi, sao kê; 4 loại chênh; tách quyền | "Vì sao người ghi sổ không tự đối soát?" |
| 13–23 | Demo: Bước 2–4 trên tệp giả, đếm 7 – 1 – 2 – 2 | "GD08 nên gán cho ai? Khi nào được gán?" |
| 23–38 | Thực hành theo cặp: kế toán làm dự toán, thủ quỹ làm đối soát, đổi vai kiểm tra; điền bảng tách quyền | "Nếu đổi người đối soát thành kế toán, ô nào báo?" |
| 38–45 | Phản hồi: chốt mẫu nội dung chuyển khoản và SOP | "Bước nào AI tuyệt đối không làm? Ai duyệt?" |

Hoạt động đồng đẳng: hai trường (hoặc hai tổ văn phòng) đổi tệp đối soát giả lập, chạy ca kiểm thử 3–7 trên tệp của nhau. Hỗ trợ 1:1 cho người chưa quen SUMIF: dò tay 3 mã đầu cùng nhau trên bản in, rồi để họ tự viết công thức cho mã thứ tư và so kết quả.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P2**: ảnh trang dự toán có cột kiểm tra (dữ liệu giả lập), bảng đối soát với cột trạng thái và cột xử lý, bảng tách quyền không có xung đột, SOP đối soát có chức danh người phụ trách.

Hành động tiếp theo: thống nhất mẫu nội dung chuyển khoản cho đợt thu tới, áp bảng tách quyền cho văn phòng, và đo thời gian đối soát của đợt đầu tiên áp dụng để so với baseline.
