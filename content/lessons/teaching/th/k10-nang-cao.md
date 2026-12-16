---
id: kit-k10-nang-cao
kind: kit
code: K10
title: "Thám tử mạch hở: lắp mạch điện bằng thẻ giấy và mô phỏng, không chạm điện lưới"
summary: HS lớp 5 lắp mạch điện đơn giản trên thẻ giấy và phần mềm mô phỏng để tìm vì sao đèn không sáng, phân biệt vật dẫn điện và cách điện, rồi tự viết quy tắc an toàn điện ở nhà. Không có thao tác nào với ổ cắm hay điện lưới.
levels: [TH]
grades: ["5"]
subject: Khoa học
topic: Mạch điện đơn giản, vật dẫn điện và vật cách điện, an toàn điện
pedagogicalProblem: "HS nghĩ chỉ cần một dây từ pin đến đèn là sáng, nhầm \"công tắc mở\" với \"mở đèn\", và tò mò muốn thử với ổ cắm; GV cần một cách cho HS tự kiểm chứng mạch kín mà không có rủi ro điện giật."
roles: [GV, TTCM]
proficiency: nang-cao
objectives:
  - HS dự đoán đúng đèn sáng hay tắt ở ít nhất 5/6 mạch trên phiếu và giải thích bằng khái niệm mạch kín, mạch hở
  - HS phân loại đúng 6 vật liệu thành vật dẫn điện và vật cách điện, nêu lý do dây điện có lõi kim loại và vỏ nhựa
  - HS chỉ ra ít nhất 3 chỗ có thể làm đèn pin không sáng và viết 3 quy tắc an toàn điện ở nhà
  - GV tổ chức được mô phỏng bằng thẻ giấy khi không có máy, và dò được lỗi an toàn trong bản nháp AI
prerequisites:
  - HS biết đọc kí hiệu cực dương (+), cực âm (−) trên pin
  - GV đã in và cắt bộ thẻ mạch giấy; nếu dùng phần mềm, đã thử trên máy của lớp
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b7
labIds: []
promptIds: [p-k10-nc]
resourceIds: []
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018 – môn Khoa học lớp 5 (GV đối chiếu yêu cầu cần đạt; đọc cùng văn bản sửa đổi)
  - id: tt17-2025
    article: Sửa đổi, bổ sung một số nội dung trong Chương trình GDPT ban hành kèm TT 32/2018
keywords: [mạch điện, mạch kín, mạch hở, công tắc, vật dẫn điện, vật cách điện, an toàn điện, khoa học lớp 5, mô phỏng mạch điện, thẻ giấy, đoản mạch]
assessment:
  rubric:
    - criterion: Giải thích mạch kín – mạch hở
      levels:
        - Đoán sáng/tắt ngẫu nhiên, không nêu lý do
        - Đoán đúng phần lớn nhưng giải thích bằng "có dây là sáng"
        - Chỉ được chỗ hở trong mạch, dùng từ mạch kín/mạch hở đúng
        - Như mức 2, giải thích được mạch hai dây cùng chạm một điểm của đèn
    - criterion: Vật dẫn và cách điện
      levels:
        - Chưa phân loại được
        - Phân loại đúng dưới 4/6 vật
        - Đúng 6/6, nêu vật kim loại dẫn điện
        - Như mức 2, giải thích cấu tạo dây điện lõi đồng vỏ nhựa
    - criterion: An toàn điện
      levels:
        - Quy tắc sai hoặc khuyến khích thử với ổ cắm
        - Có 1–2 quy tắc đúng, còn chung chung
        - Ba quy tắc đúng, cụ thể (tay ướt, ổ cắm, dây đứt)
        - Như mức 2, biết báo người lớn và tránh xa khi thấy dây đứt
    - criterion: Tổ chức mô phỏng (dành cho GV)
      levels:
        - Dạy chay bằng lời, không có mô phỏng
        - Chỉ GV thao tác trên máy, HS xem
        - Mỗi nhóm lắp mạch bằng thẻ giấy và tự kiểm tra
        - Như mức 2, đối chiếu thêm phần mềm mô phỏng và có đáp án ghi sẵn
  questions:
    - q: Mạch có pin, dây, bóng đèn và một công tắc đang ở trạng thái mở. Đèn thế nào?
      options:
        - "Đèn sáng, vì công tắc đã mở"
        - "Đèn tắt, vì công tắc mở làm mạch hở"
        - "Đèn sáng yếu"
      answer: 1
      explain: Công tắc mở nghĩa là có khe hở trong mạch, dòng điện không chạy hết vòng. Trong đời sống ta nói "mở đèn", nhưng với công tắc trong mạch, "mở" là ngắt.
    - q: Chỗ hở trong mạch được nối bằng vật nào thì đèn sáng?
      options:
        - "Thước nhựa"
        - "Tẩy cao su"
        - "Kẹp giấy kim loại"
      answer: 2
      explain: Kim loại là vật dẫn điện. Nhựa, cao su là vật cách điện nên mạch vẫn hở.
    - q: Bạn Bin muốn biết bóng đèn nhỏ có sáng với ổ cắm trong nhà không. Bạn nên làm gì?
      options:
        - "Không thử; điện lưới trong nhà có thể gây điện giật nguy hiểm, hỏi thầy cô hoặc người lớn"
        - "Thử nhanh bằng dây có vỏ nhựa"
        - "Đeo găng tay vải rồi thử"
      answer: 0
      explain: Điện lưới khác hẳn pin nhỏ. HS không tự cắm thử dưới bất kỳ hình thức nào; câu hỏi tò mò được trả lời bằng mô phỏng và lời giải thích.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Khoa học tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 5B **Trường Minh Họa** (trường giả lập, 30 HS, mã `HS_DEMO_01` đến `HS_DEMO_30`) làm phiếu khảo sát đầu chủ đề Năng lượng điện. Kết quả (dữ liệu giả lập):

| Câu hỏi khảo sát | Số HS chọn sai | Tổng |
|---|---:|---:|
| Một dây từ cực + của pin chạm vào đèn thì đèn sáng | 17 | 30 |
| Công tắc "mở" thì đèn sáng | 21 | 30 |
| Có thể cắm thử bóng đèn nhỏ vào ổ điện để xem sáng không | 11 | 30 |

Cùng tuần, bác bảo vệ báo đèn pin của phòng trực không sáng. Một HS nói "để em mang về cắm điện thử". Đây là lúc dạy bài mạch điện, nhưng trường không có đủ bộ thiết bị cho 8 nhóm.

Hệ quả nếu làm sai:

- Dạy chay bằng lời, HS thuộc "mạch kín là mạch kín" mà không biết tìm chỗ hở.
- Cho HS thử với nguồn điện không an toàn là rủi ro điện giật, không thể khắc phục.
- Không gỡ nhầm lẫn "công tắc mở", HS mang lỗi này lên THCS khi học vẽ sơ đồ mạch.

## 2. Hiểu bản chất

**Mạch điện đơn giản** gồm nguồn điện (pin), dây dẫn, vật dùng điện (bóng đèn) và có thể có công tắc. Đèn chỉ sáng khi dòng điện đi được **một vòng liền**: từ một cực của pin, qua dây, qua đèn, về cực còn lại. Vòng liền là **mạch kín**. Đứt ở bất kỳ chỗ nào là **mạch hở**, đèn tắt.

Ẩn dụ: đường ray tàu đồ chơi khép thành vòng. Thiếu một đoạn ray, tàu không chạy hết vòng. Công tắc giống chiếc cầu bắc qua chỗ đứt: hạ cầu (đóng) thì tàu qua được; nhấc cầu (mở) thì tàu dừng.

Ví dụ đúng: pin – dây – đèn – dây – về pin, đèn sáng. Phản ví dụ: chỉ một dây từ cực + đến đèn, đèn không sáng vì không có đường về cực −.

| Dễ nhầm | Nghĩa trong mạch | Lời nói hằng ngày |
|---|---|---|
| Công tắc **đóng** | Thanh nối chạm hai đầu, mạch kín, đèn sáng | "Bật đèn" |
| Công tắc **mở** | Có khe hở, mạch hở, đèn tắt | Dễ nhầm với "mở đèn" |
| Vật dẫn điện | Cho dòng điện đi qua: kim loại (đồng, nhôm, sắt) | — |
| Vật cách điện | Không cho dòng điện đi qua: nhựa, cao su, gỗ khô, giấy khô, thủy tinh | Gỗ ướt, tay ướt không còn an toàn với điện lưới |
| Nối tắt (đoản mạch) | Dây nối thẳng hai cực pin, không qua đèn: đèn không sáng, pin nóng, hao nhanh | Không phải "mạch mạnh hơn" |

Dây điện trong nhà có lõi kim loại (dẫn điện) bọc vỏ nhựa (cách điện) để dòng điện đi trong lõi và người dùng không chạm vào lõi.

**Giả thiết mô hình:** thẻ giấy và phần mềm chỉ mô tả mạch pin nhỏ (pin 1,5 V). Mô hình không áp dụng cho điện lưới trong nhà (220 V), nơi dòng điện có thể gây nguy hiểm đến tính mạng.

**Khung 4C:**

- **Context:** đèn pin phòng trực không sáng (GV đã tháo pin ra trước tiết, cầm lên lớp).
- **Challenge:** "Đèn cần những gì, nối thế nào thì sáng? Vì sao đèn pin này không sáng?"
- **Concept:** nhóm lắp 6 mạch bằng thẻ giấy, dùng phép thử "ngón tay đi một vòng", thử 6 vật liệu chèn vào chỗ hở, đối chiếu phần mềm mô phỏng nếu có máy.
- **Conclusion:** nhóm chỉ ra 3 chỗ có thể làm đèn pin hở mạch và viết 3 quy tắc an toàn điện ở nhà.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): HS lắp hoặc mô tả được mạch điện đơn giản, phân biệt vật dẫn điện và vật cách điện, nêu được cách sử dụng điện an toàn. GV đối chiếu nguyên văn yêu cầu cần đạt môn Khoa học lớp 5 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT) và SGK lớp đang dùng; không tự đặt mã. Trích dẫn chưa qua người duyệt pháp lý.

**Dành cho CBQL không chuyên môn môn này**

- Bản chất: bài dạy một ý duy nhất là "vòng liền". Mọi hoạt động đều để HS tự tìm chỗ đứt. An toàn điện là nội dung học, không phải lời dặn cuối giờ.
- Dấu hiệu GV làm đúng: mỗi nhóm tự lắp mạch giấy; GV hỏi "chỗ nào đứt?" thay vì nói đáp án; có câu hỏi riêng về "công tắc mở"; nói rõ mô hình chỉ đúng với pin nhỏ.
- Dấu hiệu chưa đúng: chỉ GV bấm trên máy chiếu; dùng ắc quy, pin sạc tháo từ thiết bị, ổ cắm, hoặc cho HS mang đồ điện từ nhà; nói "nhựa không bao giờ dẫn điện" mà không nhắc tay ướt.
- Ba câu hỏi để trao đổi với GV: (1) "Em nào còn nhầm công tắc mở, thầy cô phát hiện bằng câu nào?" (2) "Mô phỏng này không đúng với trường hợp nào ngoài đời?" (3) "Nếu mất điện, không có máy chiếu, tiết học còn những gì?"

## 3. Quan sát trực quan

Cho HS đặt ngón tay lên cực + của pin ở từng mạch, đi theo dây. Hỏi: tay có đi qua đèn và về được cực − mà không nhấc lên không? Ở mạch nào tay phải dừng lại, dừng ở đâu?

<figure class="visual">
<svg viewBox="0 0 720 250" role="img" aria-labelledby="k10nc-fig1-t k10nc-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="k10nc-fig1-t">Bốn mạch pin – đèn: một mạch kín và ba mạch hở</title>
<desc id="k10nc-fig1-d">Mạch A: pin, dây, đèn, công tắc đóng, vòng liền, đèn sáng. Mạch B: giống A nhưng công tắc mở, có khe hở, đèn tắt. Mạch C: chỉ một dây từ cực dương đến đèn, không có dây về cực âm, đèn tắt. Mạch D: chỗ hở được nối bằng thước nhựa, nhựa cách điện nên đèn tắt.</desc>
<defs>
<g id="k10nc-bat"><rect x="15" y="85" width="30" height="60" rx="4" fill="#fff" stroke="#334" stroke-width="2"/><rect x="24" y="79" width="12" height="6" fill="#334"/><text x="24" y="104" font-size="16">+</text><text x="25" y="138" font-size="16">−</text></g>
<g id="k10nc-top"><path d="M30,79 V45 H76 M104,45 H150 V150 H110" fill="none" stroke="#334" stroke-width="3"/><path d="M70,150 H30 V145" fill="none" stroke="#334" stroke-width="3"/></g>
</defs>
<g font-family="system-ui,sans-serif" fill="#10233f" font-size="12">
<g><use href="#k10nc-bat"/><use href="#k10nc-top"/><circle cx="90" cy="45" r="14" fill="#fff59d" stroke="#334" stroke-width="2"/><path d="M90,22 V14 M108,30 l6,-6 M72,30 l-6,-6" stroke="#a67c00" stroke-width="2"/><line x1="70" y1="150" x2="110" y2="150" stroke="#334" stroke-width="4"/><circle cx="70" cy="150" r="3"/><circle cx="110" cy="150" r="3"/><text x="60" y="170">công tắc đóng</text><text x="10" y="200" font-size="14" font-weight="700">A. SÁNG ✓</text><text x="10" y="218">vòng liền</text></g>
<g transform="translate(180 0)"><use href="#k10nc-bat"/><use href="#k10nc-top"/><circle cx="90" cy="45" r="14" fill="#fff" stroke="#334" stroke-width="2"/><line x1="70" y1="150" x2="104" y2="130" stroke="#334" stroke-width="4"/><circle cx="70" cy="150" r="3"/><circle cx="110" cy="150" r="3"/><text x="60" y="170">công tắc mở</text><text x="10" y="200" font-size="14" font-weight="700">B. TẮT ✗</text><text x="10" y="218">hở ở công tắc</text></g>
<g transform="translate(360 0)"><use href="#k10nc-bat"/><path d="M30,79 V45 H76" fill="none" stroke="#334" stroke-width="3"/><circle cx="90" cy="45" r="14" fill="#fff" stroke="#334" stroke-width="2"/><text x="60" y="110">không có dây</text><text x="60" y="125">về cực −</text><text x="10" y="200" font-size="14" font-weight="700">C. TẮT ✗</text><text x="10" y="218">chỉ một dây</text></g>
<g transform="translate(540 0)"><use href="#k10nc-bat"/><use href="#k10nc-top"/><circle cx="90" cy="45" r="14" fill="#fff" stroke="#334" stroke-width="2"/><rect x="68" y="143" width="44" height="14" fill="#d7ccc8" stroke="#5d4037"/><text x="48" y="175">thước nhựa nối</text><text x="10" y="200" font-size="14" font-weight="700">D. TẮT ✗</text><text x="10" y="218">nhựa cách điện</text></g>
<text x="10" y="244">Chữ SÁNG/TẮT và dấu ✓/✗ mang thông tin, không chỉ dựa vào màu. Mạch pin nhỏ, mô phỏng; không áp dụng cho điện lưới.</text>
</g>
</svg>
<figcaption>Hình 1. Bốn mạch pin – đèn để luyện phép thử "ngón tay đi một vòng" (minh họa nguyên bản, mô phỏng).</figcaption>
</figure>

Kết luận HS cần nói được: A là mạch kín; B hở ở công tắc; C thiếu đường về; D có vật nối nhưng là vật cách điện. Ba mạch tắt vì ba lý do khác nhau.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: thẻ mạch giấy | In, cắt thẻ pin, đèn, công tắc, dây, vật liệu; HS ghép trên bàn | Giấy in | Mọi lớp, không điện, không mạng | Không thấy đèn sáng thật; GV phải có đáp án | **Mặc định**, mỗi nhóm một bộ |
| Phần mềm mô phỏng mạch (ví dụ PhET "Circuit Construction Kit: DC") | Kéo pin, dây, đèn, công tắc; thấy đèn sáng | Kiểm tra trang chính thức về điều kiện sử dụng | Cần máy tính/máy chiếu; có thể cần tải bản ngoại tuyến trước | Giao diện tiếng Anh hoặc bản dịch chưa đầy đủ; chưa kiểm thử trên máy của trường | Đối chiếu sau khi nhóm lắp thẻ giấy |
| AI chat (GV dùng) | Soạn thêm thẻ tình huống "thám tử mạch hở", câu hỏi an toàn | Miễn phí/trả phí, kiểm tra trang chính thức | Cần tài khoản | Có thể gợi ý thí nghiệm không an toàn, nhầm công tắc mở | Khi cần thêm tình huống theo đời sống địa phương |
| AI Agent | Đóng gói thẻ in, đáp án, slide | Môi trường được trường cho phép | Hạn chế | Không cần cho một tiết | Khi tổ làm cả chủ đề Năng lượng điện |
| Bộ thiết bị dạy học có pin (nếu trường có) | GV trình diễn một mạch pin 1,5 V | Có sẵn | Thường ít bộ | Chỉ GV thao tác; không thay mô phỏng của nhóm | Trình diễn 2 phút cuối, khi đã kiểm tra thiết bị |

Không dùng ổ cắm, dây điện nhà, ắc quy, pin sạc tháo từ điện thoại hay thiết bị khác trong bất kỳ phương án nào.

## 5. Cầm tay chỉ việc

**Bước 1. In và cắt bộ thẻ mạch giấy (8 bộ cho 8 nhóm).** Mỗi bộ: 1 thẻ pin (vẽ chấm tiếp xúc ở cực + và −), 1 thẻ bóng đèn (2 chấm: đáy và vỏ ren), 1 thẻ công tắc hai mặt ("ĐÓNG" có thanh nối, "MỞ" có khe hở), 4 dải dây có chấm ở hai đầu, 6 thẻ vật liệu (kẹp giấy kim loại, thước nhựa, giấy bạc nhôm, tẩy cao su, đũa gỗ khô, chìa khóa kim loại), 1 thẻ "tia sáng" màu vàng có chữ SÁNG.
- Quy tắc ghép: chỉ nối chấm với chấm. Dòng điện đi vào đèn ở chấm này, ra ở chấm kia.
- Lỗi thường gặp: thẻ đèn chỉ vẽ một chấm, HS không thấy mạch M4. Cách sửa: vẽ rõ hai chấm có chữ "đáy" và "vỏ".

**Bước 2. Chuẩn bị mô phỏng trên máy (nếu có).** Mở phần mềm mô phỏng mạch trên máy của lớp một ngày trước. Thử lắp mạch A và B ở Hình 1. Đợt này chưa chụp màn hình trên tài khoản thật; tên nút có thể khác, tìm khu vực chứa linh kiện pin, dây, bóng đèn, công tắc. Nếu phần mềm cần mạng, tải bản ngoại tuyến (nếu nhà cung cấp cho phép) hoặc bỏ qua, dùng thẻ giấy.

**Bước 3. Soạn thẻ tình huống bằng prompt `p-k10-nc`.** Điền lớp 5, yêu cầu cần đạt (chép nguyên văn), số thẻ tình huống, vật liệu có sẵn, hình thức mô phỏng. Ví dụ đầu vào: "đèn pin của bác bảo vệ", "đèn trang trí bàn học dùng pin".
- Kết quả: bản nháp các thẻ "Thám tử mạch hở" có đáp án.

**Bước 4. Dò lỗi an toàn và kiến thức trong bản nháp.** Loại ngay bất kỳ câu nào: gợi ý thử với ổ cắm, dây điện nhà, ắc quy; nói "công tắc mở thì đèn sáng"; nói "gỗ, nước luôn cách điện"; khuyên HS tự tháo pin từ đồ điện tử. Thêm câu nhắc: "mô phỏng chỉ đúng với pin nhỏ".

**Bước 5. Viết đáp án cho 6 mạch trước khi in phiếu** (xem mục 7). Tự ghép từng mạch bằng thẻ để chắc đáp án đúng với bộ thẻ đã in.

**Bước 6. Tổ chức tiết học theo phút.**

| Phút | GV | HS |
|---|---|---|
| 0–3 | Context: cầm đèn pin không sáng, hỏi "vì sao?" | Nêu dự đoán (hết pin, hỏng bóng, công tắc…) |
| 3–5 | Nêu luật an toàn của tiết: chỉ làm trên giấy và trên máy, không chạm ổ cắm | Nhắc lại luật |
| 5–13 | Challenge → Concept: phát thẻ, giao mạch M1–M3; hỏi "tay dừng ở đâu?" | Ghép mạch, làm phép thử ngón tay, ghi phiếu phần 1 |
| 13–19 | Giao M4 (hai dây cùng chạm đáy đèn), M2 với công tắc lật mặt | Tranh luận nhóm, ghi lý do |
| 19–25 | Thẻ vật liệu: chèn từng vật vào chỗ hở | Phân loại dẫn/cách điện, ghi phần 2 |
| 25–28 | Chiếu mô phỏng (nếu có): đối chiếu M1, M2, M5 | So với kết quả thẻ giấy |
| 28–32 | Conclusion: nhóm làm phần 3, phần 4 | Chỉ 3 chỗ hở của đèn pin, viết 3 quy tắc an toàn |
| 32–35 | Đánh giá nhanh 3 câu bằng thẻ A/B/C | Giơ thẻ, nghe nhận xét |

## 6. Thực hành có hướng dẫn

**Phiếu học tập (in A4) – THÁM TỬ MẠCH HỞ**

Nhóm: ……… Lớp: 5B

*Phần 1. Đèn sáng hay tắt? Dự đoán trước, ghép thẻ để kiểm tra.*

| Mạch | Mô tả | Dự đoán | Kết quả | Tay dừng ở đâu / lý do |
|---|---|---|---|---|
| M1 | Pin → dây → đèn → dây → về pin | | | |
| M2 | Như M1, thêm công tắc đang MỞ | | | |
| M3 | Chỉ một dây từ cực + đến đèn | | | |
| M4 | Hai dây từ hai cực pin cùng chạm vào đáy đèn | | | |
| M5 | Mạch kín, nhưng chỗ nối là thước nhựa | | | |
| M6 | Mạch kín, chỗ nối là kẹp giấy kim loại | | | |

*Phần 2. Vật dẫn điện hay cách điện?* Kẹp giấy kim loại · thước nhựa · giấy bạc nhôm · tẩy cao su · đũa gỗ khô · chìa khóa kim loại. Ghi D (dẫn) hoặc C (cách) dưới mỗi vật.

*Phần 3.* Đèn pin phòng trực không sáng. Ghi 3 chỗ có thể làm mạch hở.

*Phần 4.* Viết 3 quy tắc an toàn điện ở nhà.

GV tự làm phiếu trước. Prompt `p-k10-nc` có biến *lớp*, *yêu cầu cần đạt*, *số thẻ tình huống*, *vật liệu có sẵn*, *hình thức mô phỏng*; thử đổi hình thức "chỉ thẻ giấy" để xem bản nháp có bỏ phần máy chiếu không.

## 7. Kiểm tra sản phẩm

**Đáp án.** M1 sáng (vòng liền). M2 tắt (hở ở công tắc mở). M3 tắt (không có đường về cực −). M4 tắt: dòng điện không đi qua bên trong đèn; đây còn là nối tắt, pin nóng và hao nhanh. M5 tắt (nhựa cách điện). M6 sáng (kim loại dẫn điện). Phần 2: dẫn điện – kẹp giấy, giấy bạc nhôm, chìa khóa; cách điện – thước nhựa, tẩy cao su, đũa gỗ khô. Phần 3 (chấp nhận 3 ý): pin hết hoặc chưa lắp pin; công tắc hỏng không chạm; bóng đèn hỏng (dây tóc đứt); chỗ tiếp xúc bị gỉ, lỏng. Phần 4 (chấp nhận 3 ý đúng): không chạm ổ cắm, dây điện hở; không dùng tay ướt chạm đồ điện; không chọc vật kim loại vào ổ cắm; thấy dây điện đứt thì tránh xa, báo người lớn; rút phích cắm bằng cách cầm phích, không kéo dây.

Checklist:

- [ ] Không phương án nào dùng ổ cắm, ắc quy, pin sạc tháo từ thiết bị.
- [ ] Phiếu có câu riêng về công tắc mở (M2).
- [ ] Thẻ đèn có hai chấm tiếp xúc rõ.
- [ ] Đã nói giả thiết mô hình: chỉ đúng với pin nhỏ.
- [ ] Đáp án do GV tự ghép thẻ kiểm tra, không chép từ AI.

| Câu trả lời của HS | Nhận định | GV hỏi tiếp |
|---|---|---|
| "M2 sáng vì công tắc mở rồi" | Nhầm nghĩa "mở" | "Nhìn thẻ công tắc: có khe hở không? Tay đi qua được không?" |
| "M4 sáng vì có đủ hai dây" | Chưa thấy đường qua đèn | "Hai dây chạm cùng một chấm thì dòng điện có đi qua đèn không?" |
| "Gỗ cách điện nên cầm dây điện bằng que gỗ là an toàn" | Nguy hiểm | "Gỗ ướt thì sao? Với điện trong nhà, em chỉ làm gì?" (báo người lớn) |
| "M6 sáng vì kẹp giấy bằng kim loại" | Đúng | "Tìm thêm một vật dẫn điện trong hộp bút." |

## 8. Vận dụng sáng tạo

Tình huống thay đổi: nhóm khá được thêm một thẻ pin thứ hai và câu hỏi mở "nối thế nào để vẫn là vòng liền?" (GV không yêu cầu kết luận về độ sáng). Lớp có HS khiếm thị: dùng dây len dán keo trên bìa, HS sờ theo vòng để tìm chỗ hở. Liên môn Tiếng Việt: viết đoạn 3 câu "Thư gửi em nhỏ về an toàn điện".

**Phương án ngoại tuyến, bản in:** toàn bộ phần lõi là thẻ giấy và phiếu in; không cần điện, không cần mạng. Phần mềm chỉ là bước đối chiếu, có thể bỏ.

**Storyboard video (5 khung, làm bằng hình vẽ và thẻ giấy, không quay thao tác điện thật):**

| Khung | Hình | Phụ đề |
|---|---|---|
| 1 | Đèn pin không sáng trên bàn trực | "Vì sao đèn không sáng?" |
| 2 | Bàn tay ghép thẻ pin, dây, đèn | "Đèn cần một vòng liền." |
| 3 | Ngón tay đi theo dây, dừng ở công tắc mở | "Công tắc mở: vòng bị đứt." |
| 4 | Thẻ thước nhựa và thẻ kẹp giấy đặt vào chỗ hở | "Kim loại dẫn điện, nhựa cách điện." |
| 5 | Hình ổ cắm có dấu cấm và người lớn đang được gọi | "Điện trong nhà: không thử. Báo người lớn." |

**Cảnh báo an toàn:** điện lưới có thể gây chết người. Kit không có bất kỳ thao tác nào với điện lưới; HS không mang đồ điện từ nhà đến lớp.

**Chỉ số hiệu quả** (theo lớp, không xếp hạng): tỷ lệ HS chọn sai câu "công tắc mở" trước tiết (21/30 trong dữ liệu giả lập) và sau tiết; số nhóm tự tìm được chỗ hở ở M4.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho TTCM tập huấn tổ khối 5:

| Phút | Hoạt động | Sản phẩm |
|---|---|---|
| 0–5 | TTCM nêu ba số khảo sát giả lập (17, 21, 11 trên 30) và hỏi tổ: con số nào đáng lo nhất? | Thống nhất ưu tiên an toàn |
| 5–15 | Trình diễn: TTCM đóng vai HS nhầm "công tắc mở", tổ đặt câu hỏi gợi mở | 3 câu hỏi gợi mở hay nhất |
| 15–27 | GV tự tạo: từng cặp dùng `p-k10-nc` soạn 4 thẻ tình huống, dò lỗi an toàn | Thẻ đã sửa, danh sách lỗi đã loại |
| 27–35 | Phản hồi đồng đẳng: hai cặp đổi thẻ, ghép thử bằng bộ thẻ giấy | Đáp án được kiểm chứng |
| 35–41 | Điều chỉnh: thống nhất phiếu chung, phương án không máy | Phiếu in chung của khối |
| 41–45 | Lên lịch dự giờ, chọn minh chứng HS hiểu (phần 3 của phiếu) | Lịch dự giờ |

Câu hỏi kiểm tra hiểu: "Vì sao M4 là câu khó nhất?" "Mô phỏng này không dùng để trả lời câu hỏi nào?" (mọi câu về điện lưới). Hoạt động đồng đẳng: GV đã dạy cho GV khác mượn bộ thẻ đã cắt. Hỗ trợ 1:1: GV ngại phần mềm chỉ cần dùng thẻ giấy; TTCM ngồi cùng ghép 6 mạch một lần.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức (0–3). Ba tiêu chí đầu quan sát qua phiếu của HS, tiêu chí thứ tư GV tự soi. Trả lời 3 câu hỏi có phản hồi bên dưới.

Minh chứng nộp vào **P7**: bộ thẻ in (tệp hoặc ảnh), phiếu HS đã ẩn tên (dữ liệu giả lập khi luyện tập), danh sách câu AI đã loại vì không an toàn. Prompt đã chỉnh nộp vào **P5**.

Hành động tiếp theo: dạy thử, so tỷ lệ nhầm "công tắc mở" trước và sau, gửi bộ thẻ cho tổ dùng chung.
