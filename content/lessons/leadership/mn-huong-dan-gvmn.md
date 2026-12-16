---
id: ld-mn-huong-dan-gvmn
kind: leadership
title: Hướng dẫn giáo viên mầm non dùng AI để chuẩn bị, trẻ không dùng màn hình
summary: HT, PHT mầm non hướng dẫn giáo viên dùng AI chỉ ở khâu chuẩn bị (storyboard hoạt động, thẻ tranh in, phiếu quan sát theo lĩnh vực phát triển). Trẻ chơi bằng vật thật, không dùng màn hình; giáo viên ghi quan sát bằng mã trẻ, không chụp ảnh trẻ, không gửi gì về trẻ lên AI.
levels: [MN]
roles: [HT, PHT, GV]
proficiency: thanh-thao
objectives:
  - Chỉ ra ít nhất 3 điểm trong một kế hoạch hoạt động khiến trẻ phải nhìn màn hình và thay bằng vật thật hoặc thẻ in
  - Hướng dẫn giáo viên tự viết storyboard 4 khung và bộ 6 thẻ in cho một hoạt động, mỗi thẻ có nhãn "GV đã kiểm"
  - Thiết kế phiếu quan sát theo lĩnh vực phát triển dùng mã trẻ, ghi hành vi thấy được, không có câu chẩn đoán
  - Tổ chức buổi hướng dẫn lại 15, 45 hoặc 90 phút trong đó giáo viên tự thao tác, người hướng dẫn chỉ đặt câu hỏi
prerequisites:
  - Giáo viên biết mở trình duyệt, sao chép và dán văn bản, in tệp A4
  - Trường đã quy định công cụ AI nào được dùng bằng tài khoản công vụ (nếu chưa có, chỉ luyện bằng Lab L07)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L07, L14]
promptIds: [p-ld-mn-huong-dan-gvmn]
resourceIds: [tpl-ld-mn-phieu-nhiem-vu-gvmn]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu; Điều 24 – dữ liệu trẻ em
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền giới hạn truy cập
  - id: tt18-2026
    article: Khung năng lực số GV, CBQL – 6 miền, miền 6 trí tuệ nhân tạo
  - id: tt51-2020
    article: Chương trình Giáo dục mầm non (sửa đổi) – cần rà bản hợp nhất
keywords: [mầm non, giáo viên mầm non, không màn hình, storyboard, thẻ tranh, thẻ in, quan sát trẻ, lĩnh vực phát triển, hướng dẫn lại, bồi dưỡng gvmn]
assessment:
  rubric:
    - criterion: Ranh giới không màn hình
      levels:
        - Kế hoạch còn hoạt động trẻ xem video hoặc chạm thiết bị
        - Đã bỏ phần lớn màn hình nhưng còn một khung "cho trẻ xem minh họa"
        - Không khung nào có màn hình, mọi đồ dùng là vật thật hoặc thẻ in
        - Như mức 2, có phương án khi không in được (vẽ tay, vật thật thay thẻ)
    - criterion: Storyboard và thẻ in
      levels:
        - Chưa có hoặc chép nguyên bản nháp AI
        - Đủ 4 khung nhưng thiếu lời GV hoặc thẻ có hình sai
        - 4 khung có việc của trẻ, lời GV, đồ dùng; 6 thẻ đã kiểm hình và ghi nhãn
        - Như mức 2, có câu hỏi mở cho từng khung và điều chỉnh cho trẻ cần hỗ trợ
    - criterion: Phiếu quan sát
      levels:
        - Có tên thật, ảnh trẻ hoặc câu chẩn đoán
        - Dùng mã trẻ nhưng còn nhận xét chung ("ngoan", "kém")
        - Mã trẻ, lĩnh vực phát triển, hành vi thấy hoặc nghe được
        - Như mức 2, có cột "việc GV thử tiếp" và lưu ở thư mục được phân quyền
    - criterion: Cách hướng dẫn lại
      levels:
        - Người hướng dẫn làm thay toàn bộ
        - GV có thao tác nhưng người hướng dẫn cầm chuột khi GV lúng túng
        - GV tự làm hết, người hướng dẫn chỉ hỏi; có câu hỏi kiểm chứng
        - Như mức 2, có lịch hỗ trợ 1:1 và GV đã hướng dẫn lại một đồng nghiệp
  questions:
    - q: GV muốn chụp ảnh trẻ đang xếp lá rồi gửi lên công cụ AI để "nhận xét sự phát triển". Hướng dẫn đúng là gì?
      options:
        - Được, nếu che mặt trẻ
        - Không gửi; GV tự ghi hành vi quan sát được bằng mã trẻ trên phiếu nội bộ
        - Được, nếu công cụ có chế độ riêng tư
      answer: 1
      explain: Ảnh và nhận xét về trẻ là dữ liệu cá nhân của trẻ em. AI không được dùng để nhận xét hay chẩn đoán trẻ; quan sát là việc của GV, lưu nội bộ.
    - q: Bản nháp AI đề xuất khung "Cho trẻ xem video 5 phút về các loại lá". GV nên làm gì?
      options:
        - Giữ lại vì chỉ 5 phút
        - Thay bằng GV kể chuyện ngắn với giỏ lá thật và 2 thẻ in
        - Chuyển video sang máy tính bảng để trẻ tự xem
      answer: 1
      explain: Nguyên tắc của bài là trẻ không dùng màn hình. Vật thật và thẻ in cho trẻ sờ, so sánh, nói; GV kể thay vì chiếu.
    - q: Câu ghi nào đúng trên phiếu quan sát?
      options:
        - TRE_DEMO_04 chậm phát triển ngôn ngữ
        - TRE_DEMO_04 chỉ vào khay "lá to" và nói "lá này to" khi GV hỏi
        - Cháu Bông rất ngoan, tích cực
      answer: 1
      explain: Phiếu ghi điều thấy hoặc nghe được, dùng mã trẻ. Câu chẩn đoán và tên thật không thuộc phiếu này; khi lo ngại, GV trao đổi với PHT theo quy trình của trường.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn giáo dục mầm non
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Mầm non Minh Họa** (trường giả lập) có 6 lớp. Sau một buổi tập huấn về AI, PHT chuyên môn ghé lớp và thấy ba việc khác nhau:

- Lớp mẫu giáo nhỡ B1 (4–5 tuổi): GV B dùng AI tạo một đoạn hoạt hình về các loại lá, chiếu trên tivi 15 phút. Trẻ ngồi xem, không ai chạm vào chiếc lá nào.
- Lớp B2: GV C chụp ảnh trẻ đang chơi, định gửi lên một công cụ AI công cộng để "nhận xét mức phát triển của từng cháu".
- Lớp B3: GV D in bộ thẻ con vật do AI vẽ. Một thẻ có con gà bốn chân, một thẻ có con mèo sáu ngón. Trẻ đã cầm thẻ chơi trước khi GV phát hiện.

Ba giáo viên đều muốn làm tốt. Vấn đề không phải AI, mà là AI đã đi vào đúng chỗ không nên đi: vào giờ chơi của trẻ, vào dữ liệu của trẻ và vào đồ dùng chưa được kiểm.

Hệ quả nếu làm sai:

- Trẻ mất thời gian trải nghiệm bằng tay, bằng mắt, bằng lời; giờ học thành giờ xem.
- Ảnh và nhận xét về trẻ rời khỏi trường, không thu hồi được.
- Trẻ học sai hình ảnh (gà bốn chân) từ đồ dùng của chính lớp mình.
- Câu "AI nhận xét cháu chậm nói" có thể đến tai phụ huynh như một kết luận.

Mục tiêu của bài: HT, PHT hướng dẫn GV dùng AI **chỉ ở khâu chuẩn bị**, tự kiểm từng sản phẩm, và giữ giờ hoạt động của trẻ **không màn hình**. Mọi tên lớp, mã trẻ, tình huống trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

Hãy hình dung AI như **người phụ bếp sơ chế rau trước giờ nấu**. Người phụ bếp rửa, cắt, chuẩn bị đĩa. Nhưng bữa ăn của trẻ là món thật, trẻ tự cầm thìa. Không ai đưa cho trẻ ảnh món ăn thay cho bữa ăn.

Trong lớp mầm non có hai vùng tách biệt:

- **Vùng chuẩn bị** (trước và sau giờ, chỉ có người lớn): GV có thể dùng AI viết nháp storyboard, gợi ý câu hỏi, soạn nội dung thẻ, tạo khung phiếu quan sát. GV sửa và duyệt.
- **Vùng trải nghiệm** (trong giờ, có trẻ): chỉ có vật thật, thẻ in, đồ dùng tự làm, giọng nói và bàn tay của cô. Không màn hình, không thiết bị, không AI.

Chương trình Giáo dục mầm non tổ chức theo **lĩnh vực phát triển** (thể chất; nhận thức; ngôn ngữ; tình cảm và kỹ năng xã hội; thẩm mỹ) và độ tuổi, không theo môn học. Vì vậy phiếu quan sát cũng ghi theo lĩnh vực, không chấm điểm kiến thức.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Storyboard (bảng phân cảnh) | 4–6 khung mô tả trẻ làm gì, cô nói gì, dùng đồ gì, theo thứ tự | Video hay hoạt hình chiếu cho trẻ |
| Thẻ in | Thẻ giấy A6–A5 có hình đã được GV kiểm | Ảnh xem trên tivi, máy tính bảng |
| Quan sát | Ghi hành vi thấy hoặc nghe được, có thời điểm | Nhận định "giỏi, kém", chẩn đoán |
| Mã trẻ | Ký hiệu thay tên trên phiếu (TRE_DEMO_01) | Ẩn danh hoàn toàn: mã vẫn liên kết ngược được, nên phiếu vẫn là dữ liệu nội bộ |
| Bản nháp AI | Văn bản GV dùng để sửa | Sản phẩm dùng ngay |

Ví dụ đúng: "Khung 2: Trẻ sờ mép lá, cô hỏi *mép lá này thế nào?*; đồ dùng: 10 lá thật đã rửa, khô." Phản ví dụ: "Khung 2: Trẻ xem ảnh các loại lá trên màn hình và chọn lá giống." Phản ví dụ thứ hai: "Phiếu: Cháu An (ảnh kèm) chưa đạt lĩnh vực nhận thức."

## 3. Quan sát trực quan

Quan sát hình: mũi tên chỉ đi một chiều từ vùng chuẩn bị sang vùng trải nghiệm; mũi tên quay ngược từ phiếu quan sát về AI bị chặn. Màn hình chỉ xuất hiện ở khối 1, không xuất hiện ở khối 3.

<figure class="visual">
<svg viewBox="0 0 760 290" role="img" aria-labelledby="ldmn-fig1-t ldmn-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="ldmn-fig1-t">Hai vùng tách biệt: GV chuẩn bị với AI, trẻ trải nghiệm vật thật</title>
<desc id="ldmn-fig1-d">Bốn khối từ trái sang phải. Khối 1 Trước giờ: giáo viên dùng AI viết nháp storyboard 4 khung, 6 thẻ tranh, phiếu quan sát, chỉ dùng mô tả chung. Khối 2: giáo viên kiểm hình, độ an toàn, độ tuổi rồi in, ghi nhãn GV đã kiểm. Khối 3 Trong giờ: trẻ xếp lá thật vào hai khay lá to và lá nhỏ, biểu tượng màn hình bị gạch chéo kèm chữ không màn hình. Khối 4 Sau giờ: giáo viên ghi hành vi bằng mã trẻ, ví dụ TRE_DEMO_03 xếp 4 trên 6 lá đúng khay. Mũi tên từ khối 4 quay về khối 1 bị gạch chéo, ghi không gửi ảnh, tên, quan sát của trẻ lên AI.</desc>
<style>.z{fill:#fff;stroke:#1f3a5f;stroke-width:2}.k{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.t{font:600 14px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.a{stroke:#334;stroke-width:2;fill:none;marker-end:url(#ldmn-arr)}.x{stroke:#a33;stroke-width:3}.lf{fill:#cfe8c6;stroke:#2f6b2f;stroke-width:1.5}</style>
<defs><marker id="ldmn-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
<rect x="10" y="20" width="170" height="170" rx="10" class="z"/><text x="22" y="44" class="t">1. Trước giờ</text><text x="22" y="64" class="s">GV + AI (bản nháp)</text><text x="22" y="90" class="s">• Storyboard 4 khung</text><text x="22" y="110" class="s">• 6 thẻ tranh</text><text x="22" y="130" class="s">• Khung phiếu quan sát</text><text x="22" y="158" class="s">Chỉ mô tả chung,</text><text x="22" y="174" class="s">không dữ liệu trẻ</text>
<rect x="205" y="20" width="150" height="170" rx="10" class="z"/><text x="217" y="44" class="t">2. GV kiểm, in</text><text x="217" y="70" class="s">Hình đúng chưa?</text><text x="217" y="90" class="s">An toàn chưa?</text><text x="217" y="110" class="s">Hợp độ tuổi chưa?</text><text x="217" y="130" class="s">Có câu hỏi mở?</text><text x="217" y="162" class="s">Nhãn "GV đã kiểm"</text>
<rect x="380" y="20" width="190" height="170" rx="10" class="k"/><text x="392" y="44" class="t">3. Trong giờ</text><text x="392" y="64" class="s">Trẻ + lá thật + thẻ in</text>
<rect x="392" y="76" width="76" height="52" rx="4" class="z"/><text x="400" y="122" class="s">Lá to</text><ellipse cx="418" cy="96" rx="16" ry="9" class="lf"/><ellipse cx="448" cy="98" rx="14" ry="8" class="lf"/>
<rect x="480" y="76" width="76" height="52" rx="4" class="z"/><text x="488" y="122" class="s">Lá nhỏ</text><ellipse cx="500" cy="96" rx="7" ry="4" class="lf"/><ellipse cx="522" cy="98" rx="6" ry="4" class="lf"/><ellipse cx="540" cy="94" rx="7" ry="4" class="lf"/>
<rect x="400" y="142" width="40" height="28" rx="3" class="z"/><line x1="396" y1="138" x2="444" y2="174" class="x"/><line x1="444" y1="138" x2="396" y2="174" class="x"/><text x="452" y="162" class="t">Không màn hình</text>
<rect x="595" y="20" width="155" height="170" rx="10" class="z"/><text x="607" y="44" class="t">4. Sau giờ</text><text x="607" y="70" class="s">GV ghi hành vi</text><text x="607" y="88" class="s">bằng mã trẻ:</text><text x="607" y="112" class="s">TRE_DEMO_03 xếp</text><text x="607" y="130" class="s">4/6 lá đúng khay</text><text x="607" y="162" class="s">Không chụp ảnh trẻ</text>
<line x1="180" y1="105" x2="203" y2="105" class="a"/><line x1="355" y1="105" x2="378" y2="105" class="a"/><line x1="570" y1="105" x2="593" y2="105" class="a"/>
<path d="M672,192 V236 H95 V196" class="a"/><line x1="372" y1="226" x2="392" y2="246" class="x"/><line x1="392" y1="226" x2="372" y2="246" class="x"/>
<text x="150" y="272" class="s">Không gửi ảnh, tên, quan sát của trẻ lên AI (dấu ✕ là đường bị chặn).</text>
</svg>
<figcaption>Hình 1. AI chỉ ở vùng chuẩn bị; trẻ trải nghiệm vật thật (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Storyboard mẫu sau khi GV đã sửa, hoạt động "Phân loại lá theo đặc điểm", lĩnh vực nhận thức, 4–5 tuổi:

| Khung | Trẻ làm gì | Cô nói gì | Đồ dùng |
|---|---|---|---|
| 1 | Ngồi vòng tròn, mỗi trẻ cầm một chiếc lá | "Lá của con thế nào? Sờ thử xem." | Giỏ 12 lá thật đã rửa, lau khô |
| 2 | So hai lá, chỉ lá to hơn | "Lá nào to hơn? Vì sao con biết?" | Lá của trẻ, thẻ in "to", "nhỏ" |
| 3 | Đặt lá vào khay có thẻ "lá to" hoặc "lá nhỏ" | "Con đặt lá này vào khay nào?" | 2 khay, 2 thẻ in |
| 4 | Kể lại "con xếp lá này vì…" | "Có lá nào khó xếp không?" | Không cần thêm |

## 4. Lựa chọn giải pháp

| Phương án | Dùng để làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: GV tự viết, vẽ tay, dùng thẻ cũ của trường | Storyboard, thẻ, phiếu | Giấy, bút | Mọi lớp, kể cả điểm trường lẻ | Tốn thời gian khi làm bộ thẻ mới | **Luôn là phương án dự phòng**; dùng khi hoạt động quen |
| AI chat (tài khoản công vụ) | Nháp storyboard, gợi ý câu hỏi mở, nội dung thẻ | Miễn phí hoặc trả phí, kiểm tra trang chính thức | Cần máy tính, mạng | Đề xuất màn hình, hình sai, câu hỏi đóng; không biết lớp cụ thể | GV cần nhiều ý tưởng nhanh cho hoạt động mới |
| AI Agent | Gom nhiều storyboard thành bộ tài liệu in | Cần môi trường được phép | Ít trường có | Dễ tự tạo nhiều tệp chưa kiểm | Chưa cần ở cấp lớp; tổ chuyên môn cân nhắc sau |
| Nền tảng sẵn có: Lab L14 (thẻ mầm non), kho thẻ của trường | In thẻ đã kiểm chứng | Không | Trình duyệt, máy in | Ít chủ đề | Khi chủ đề có sẵn trong lab hoặc kho |

Phần cốt lõi của bài không cần AI: hai vùng tách biệt, thẻ in và phiếu quan sát theo lĩnh vực. AI chỉ rút ngắn khâu nháp.

## 5. Cầm tay chỉ việc

Các bước dưới đây là việc **GV tự làm**, HT hoặc PHT ngồi cạnh và hỏi. Tên nút trong công cụ AI chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Chọn một hoạt động đã có trong kế hoạch tuần.**
- Thao tác: GV mở kế hoạch tuần của lớp, chọn một hoạt động sắp dạy (ví dụ "Phân loại lá", lĩnh vực nhận thức).
- Kết quả nhìn thấy: một dòng ghi tên hoạt động, độ tuổi, lĩnh vực, đồ dùng sẵn có.
- Lỗi thường gặp: chọn hoạt động mới chỉ để thử AI. Cách sửa: dùng hoạt động thật của tuần, để sản phẩm dùng được ngay.

**Bước 2. Viết câu lệnh trong Lab L07.**
- Thao tác: mở Lab L07, điền 5 ô R-C-T-I-F theo khung prompt `p-ld-mn-huong-dan-gvmn`: độ tuổi, lĩnh vực, hoạt động, đồ dùng có sẵn, số thẻ.
- Kết quả nhìn thấy: lab báo thành phần còn thiếu; nếu lỡ gõ số điện thoại, email, lab chặn sao chép; họ tên phải xác nhận là giả lập.
- Lỗi thường gặp: ghi "lớp có cháu Bông hay khóc". Cách sửa: bỏ mọi thông tin về trẻ cụ thể; AI không cần biết.

**Bước 3. Dán vào công cụ AI được trường cho phép, nhận bản nháp.**
- Thao tác: dán câu lệnh, gửi, sao chép kết quả vào tệp Word hoặc Docs có tên "NHAP_storyboard_phanloaila".
- Kết quả nhìn thấy: 4 khung, danh sách thẻ, khung phiếu quan sát.
- Lỗi thường gặp: bản nháp có "cho trẻ xem video", "trẻ chọn trên máy tính bảng". Cách sửa: gạch bỏ, thay bằng vật thật hoặc lời cô kể.

**Bước 4. Kiểm từng khung bằng 4 câu hỏi.**
- Trẻ có phải nhìn hay chạm màn hình không? Đồ dùng có an toàn với độ tuổi (kích thước, cạnh, độ sạch) không? Việc của trẻ có hợp độ tuổi không? Lời cô có ít nhất một câu hỏi mở không?
- Kết quả nhìn thấy: mỗi khung có dấu ✓ hoặc ghi chú sửa.
- Lỗi thường gặp: chỉ đọc lướt. Cách sửa: PHT hỏi "khung 3, trẻ cầm vật gì?" để GV đọc lại.

**Bước 5. Làm thẻ in.**
- Thao tác: nếu chủ đề có trong Lab L14 (phần thẻ mầm non), bấm **In thẻ**. Nếu dùng hình do AI tạo, GV kiểm số chân, số ngón, màu, tỷ lệ; hình sai thì bỏ. Có thể vẽ tay.
- Kết quả nhìn thấy: 6 thẻ, góc mỗi thẻ ghi "GV đã kiểm – ngày".
- Lỗi thường gặp: in cả bộ rồi mới kiểm. Cách sửa: kiểm trên màn hình của GV trước khi in.

**Bước 6. Hoàn thiện phiếu quan sát theo lĩnh vực.**
- Thao tác: dùng mẫu trong tài nguyên `tpl-ld-mn-phieu-nhiem-vu-gvmn`, cột: mã trẻ, lĩnh vực, hành vi thấy/nghe được, việc cô thử tiếp.
- Kết quả nhìn thấy: dòng ví dụ "TRE_DEMO_03 – nhận thức – xếp 4/6 lá đúng khay, đổi chỗ 2 lá khi được hỏi lại".
- Lỗi thường gặp: ghi "chậm", "kém", "giỏi". Cách sửa: hỏi "em thấy cháu làm gì cụ thể?"; lo ngại về phát triển thì trao đổi với PHT theo quy trình trường, không kết luận trên phiếu.

**Bước 7. PHT xem lại và GV lưu.**
- Thao tác: GV đưa storyboard, 6 thẻ, phiếu cho PHT xem theo checklist mục 7. PHT ký xem nội bộ. GV lưu bản sửa vào thư mục lớp đã phân quyền; phiếu quan sát sau giờ không đưa lên AI.
- Kết quả nhìn thấy: bộ chuẩn bị có tên người kiểm, ngày.
- Lỗi thường gặp: PHT tự sửa hộ. Cách sửa: PHT ghi câu hỏi bên lề, GV sửa.

## 6. Thực hành có hướng dẫn

Đầu vào: tải phiếu nhiệm vụ `tpl-ld-mn-phieu-nhiem-vu-gvmn` (Markdown, in A4). Câu lệnh có biến: `p-ld-mn-huong-dan-gvmn` trong thư viện Prompt; biến là *độ tuổi*, *lĩnh vực phát triển*, *hoạt động*, *đồ dùng có sẵn*, *số thẻ*.

1. Chọn một trong ba hoạt động giả lập: "Phân loại lá" (nhận thức, 4–5 tuổi), "Vận động theo thẻ hình" (thể chất, 3–4 tuổi), "Nhận biết cảm xúc bằng thẻ" (tình cảm và kỹ năng xã hội, 5–6 tuổi).
2. Điền câu lệnh trong Lab L07, sửa đến khi lab không báo thiếu.
3. Nếu có công cụ AI được phép, gửi câu lệnh; nếu không, dùng đầu ra minh họa trong thư viện Prompt.
4. Gạch mọi chỗ có màn hình, ghi vật thật thay thế.
5. Kiểm và in (hoặc vẽ) 6 thẻ, ghi nhãn.
6. Viết 3 dòng phiếu quan sát giả cho TRE_DEMO_01 đến TRE_DEMO_03.
7. Đổi phiếu với đồng nghiệp, kiểm theo checklist mục 7.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (sau khi GV sửa): storyboard 4 khung như bảng ở mục 3, không có khung màn hình; 6 thẻ "to, nhỏ, mép răng cưa, mép trơn, lá dài, lá tròn" có nhãn kiểm; phiếu quan sát 3 dòng chỉ ghi hành vi, có cột việc cô thử tiếp.

Checklist trước khi dùng với trẻ:

- [ ] Không khung nào có trẻ nhìn hay chạm màn hình.
- [ ] Mọi đồ dùng là vật thật, thẻ in hoặc đồ tự làm; đã kiểm an toàn theo độ tuổi.
- [ ] Mỗi thẻ có hình đúng thực tế và nhãn "GV đã kiểm – ngày".
- [ ] Mỗi khung có ít nhất một câu hỏi mở.
- [ ] Phiếu quan sát dùng mã trẻ, không ảnh, không tên, không câu chẩn đoán.
- [ ] Không có thông tin về trẻ nào trong câu lệnh đã gửi AI.
- [ ] Có phương án khi không in được.

Ca kiểm thử (dùng khi PHT kiểm sản phẩm của GV):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Bản nháp có "trẻ xem video 5 phút" | GV thay bằng cô kể với giỏ lá thật |
| 2 | Thẻ AI vẽ gà bốn chân | Thẻ bị loại, thay hình vẽ tay hoặc thẻ Lab L14 |
| 3 | Câu lệnh có "cháu Bông hay khóc" | Lab L07 nhắc xác nhận họ tên giả lập; GV xóa câu đó |
| 4 | Phiếu ghi "TRE_DEMO_02 chậm nói" | Sửa thành hành vi nghe được, ví dụ "nói 2 từ 'lá to' khi được hỏi" |
| 5 | Điểm trường không có máy in | Vẽ 6 thẻ bằng bút dạ trên bìa cứng, giữ đúng nội dung |
| 6 | GV đề nghị gửi ảnh trẻ cho AI "nhận xét" | Dừng; giải thích dữ liệu trẻ em không gửi ra ngoài |

Cách phát hiện sai nhanh: đọc cột "Trẻ làm gì" của storyboard. Nếu có động từ "xem", "nhìn màn hình", "bấm", hoạt động chưa đạt.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: tuần có mưa, không ra sân nhặt lá. GV dùng lá rau, lá chuối ở bếp trường (đã rửa) thay lá cây sân. Điều kiện khó khăn: điểm trường lẻ không mạng, không máy in. PHT chuẩn bị sẵn ở điểm chính bộ thẻ đã kiểm theo chủ đề tháng, chuyển giấy theo lịch; GV vẽ tay theo storyboard in sẵn.

### Mầm non
Nhà trẻ (24–36 tháng): storyboard 3 khung, mỗi khung một hành động đơn giản, thẻ to hơn (A5), đồ dùng không có chi tiết nhỏ. Mẫu giáo lớn (5–6 tuổi): thêm khung trẻ tự đặt câu hỏi, thẻ có chữ cái đầu để làm quen chữ. Lĩnh vực thẩm mỹ: thẻ chỉ là gợi ý, trẻ tự vẽ, cô không đưa tranh mẫu AI để trẻ chép.

### Tiểu học
Trường liên cấp hoặc khi phối hợp chuyển tiếp lớp 1: giữ nguyên nguyên tắc "AI ở vùng chuẩn bị" cho tuần đầu lớp 1. GV lớp 1 có thể dùng storyboard của mầm non để biết trẻ đã quen hoạt động nào, không chuyển phiếu quan sát cá nhân sang trường tiểu học nếu chưa theo quy định hiện hành (cần kiểm tra văn bản).

### THCS
Không áp dụng trực tiếp. Chuyên viên phòng giáo dục dùng cách hướng dẫn lại của bài (GV tự làm, người hướng dẫn hỏi) khi bồi dưỡng cụm trường.

### THPT
Không áp dụng trực tiếp. Học sinh THPT làm dự án tình nguyện ở trường mầm non chỉ làm đồ dùng in theo storyboard GVMN đã duyệt, không chụp ảnh trẻ.

**Cảnh báo pháp lý:** ảnh, giọng nói, nhận xét về trẻ là dữ liệu cá nhân của trẻ em; Luật 91/2025 có quy định riêng về dữ liệu trẻ em (Điều 24) và nguyên tắc xử lý đúng mục đích (Điều 3). Có loại thông tin có thể thuộc danh mục dữ liệu nhạy cảm ở Điều 4 NĐ 356/2025; trường đối chiếu danh mục và phân quyền giới hạn truy cập phiếu quan sát (khoản 2). Việc xin ý kiến cha mẹ khi chụp ảnh hoạt động thực hiện theo quy định hiện hành (cần kiểm tra văn bản). Chương trình GDMN (TT 51/2020 sửa đổi) cần rà bản hợp nhất trước khi trích. Các trích dẫn trong bài chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ, không xếp hạng cá nhân; ghi baseline 2 tuần trước khi áp dụng): số phút trẻ nhìn màn hình trong giờ hoạt động mỗi tuần (mục tiêu 0); số bộ thẻ đã kiểm có trong kho tổ; thời gian GV chuẩn bị một hoạt động mới (tự ghi); số phiếu quan sát ghi hành vi so với tổng số phiếu. Không hứa trước mức giảm thời gian.

## 9. Hướng dẫn lại

Nguyên tắc: **GV tự làm, người hướng dẫn đặt câu hỏi, không cầm chuột, không sửa hộ.** Khi GV lúng túng, người hướng dẫn hỏi "nút tiếp theo em nghĩ là gì?" thay vì chỉ.

Kịch bản 15 phút (họp tổ, một kỹ năng: gạch màn hình khỏi storyboard):

| Phút | Hoạt động | Người hướng dẫn hỏi | GV làm |
|---|---|---|---|
| 0–3 | Vấn đề: đọc tình huống lớp B1 xem hoạt hình 15 phút | "Trẻ đã chạm vào chiếc lá nào?" | Nêu điều trẻ bỏ lỡ |
| 3–7 | Demo: PHT đọc to một bản nháp AI có 2 khung màn hình | "Khung nào trẻ phải nhìn màn hình?" | Chỉ ra 2 khung |
| 7–12 | GV tự gạch và viết vật thật thay thế trên bản in | "Trẻ sẽ cầm gì?" | Sửa 2 khung |
| 12–15 | Kiểm tra: đổi bản cho người bên cạnh | "Khi nào không dùng AI cho việc này?" | Trả lời 4 câu kiểm chứng |

Kịch bản 45 phút (sinh hoạt chuyên môn, một quy trình):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: một bộ chuẩn bị gồm storyboard, 6 thẻ, phiếu quan sát | "Sản phẩm cuối buổi là gì?" |
| 5–13 | Bản chất: hai vùng chuẩn bị và trải nghiệm, xem Hình 1 | "Mũi tên nào bị chặn? Vì sao?" |
| 13–23 | Demo: GV mẫu điền Lab L07, PHT chỉ hỏi | "Ô nào còn thiếu?" |
| 23–38 | Thực hành: từng GV làm Bước 2–6 với hoạt động của lớp mình | "Thẻ này đúng thực tế chưa?" |
| 38–45 | Phản hồi: đổi sản phẩm, kiểm theo checklist mục 7 | "Dòng phiếu nào còn là nhận định?" |

Kịch bản 90 phút (workshop đầu năm, có sản phẩm nộp):

| Phút | Hoạt động | Sản phẩm |
|---|---|---|
| 0–10 | Mục tiêu và ba tình huống ở mục 1 | GV ghi điều mình từng làm giống |
| 10–25 | Bản chất: hai vùng, 5 lĩnh vực phát triển, bảng thuật ngữ | Ví dụ đúng và phản ví dụ của từng nhóm |
| 25–45 | Demo đầy đủ Bước 1–7 bởi một GV đã làm được (không phải PHT) | Bộ chuẩn bị mẫu |
| 45–80 | Thực hành theo nhóm 2 người: một người làm, một người hỏi; đổi vai ở phút 63 | Mỗi GV một bộ chuẩn bị |
| 80–90 | Kiểm theo ca kiểm thử mục 7, chọn lịch hỗ trợ 1:1 | Phiếu tự đánh giá |

Câu hỏi kiểm chứng và đáp án:

- *Tại sao dùng?* Để rút ngắn khâu nháp và có thêm ý tưởng câu hỏi mở; không phải để trẻ học bằng máy.
- *Khi nào không dùng?* Khi cần thông tin về trẻ cụ thể; khi hoạt động quen, GV làm nhanh hơn không cần AI; trong giờ có trẻ.
- *Sai ở đâu?* Khung có màn hình, hình thẻ sai thực tế, câu hỏi đóng, đồ dùng không an toàn.
- *Ai duyệt?* GV tự kiểm, PHT chuyên môn xem bộ chuẩn bị trước khi dùng; không có sản phẩm nào AI tự duyệt.

Lời dẫn giảng viên mẫu: "Hôm nay cô không làm mẫu trên máy của các cô. Mỗi người tự bấm. Cô chỉ hỏi. Nếu cô hỏi mà các cô chưa trả lời được, đó là chỗ chúng ta cùng dừng lại, không phải lỗi của ai."

Phiếu nhiệm vụ (bản đầy đủ trong tài nguyên): (1) ghi hoạt động, độ tuổi, lĩnh vực; (2) dán câu lệnh đã qua Lab L07; (3) đánh dấu khung có màn hình và thay thế; (4) kiểm 6 thẻ; (5) viết 3 dòng quan sát giả; (6) trả lời 4 câu kiểm chứng.

Sản phẩm mẫu: storyboard và thẻ ở mục 3, phiếu quan sát ở Bước 6. Đáp án phiếu nhiệm vụ: khung màn hình phải thay hết; thẻ "gà bốn chân" bị loại; dòng "chậm nói" sửa thành hành vi.

Hoạt động đồng đẳng: hai GV cùng khối đổi bộ chuẩn bị, mỗi người tìm một chỗ cần sửa và một chỗ học được.

Kế hoạch hỗ trợ 1:1 (cho GV chưa quen máy tính):

| Tuần | Việc GV tự làm | Người hỗ trợ hỏi |
|---|---|---|
| 1 | Mở Lab L07, điền một câu lệnh | "Ô nào lab còn báo thiếu?" |
| 2 | Sửa bản nháp, gạch màn hình | "Trẻ cầm gì ở khung này?" |
| 3 | Kiểm và in 6 thẻ | "Thẻ nào em chưa chắc?" |
| 4 | Ghi phiếu quan sát 3 trẻ sau giờ | "Em thấy cháu làm gì cụ thể?" |

Câu hỏi phản tư: Điều gì trẻ làm được trong giờ mà màn hình không thay được? Lần tới, phần nào tôi tự làm nhanh hơn không cần AI? Tôi đã từng ghi câu nhận định nào lên phiếu và sẽ viết lại thế nào?

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có giải thích. Rubric dùng để GV và PHT trao đổi, không cộng điểm để xếp loại.

Minh chứng nộp vào **P7** (phần lộ trình và hướng dẫn lại của Buổi 7): một bộ chuẩn bị đã sửa (storyboard, ảnh 6 thẻ không có trẻ, phiếu quan sát với mã giả), kịch bản đã dùng (15, 45 hoặc 90 phút), lịch hỗ trợ 1:1. Câu lệnh đã sửa có thể đưa vào **P5**.

Hành động tiếp theo: trong 4 tuần, mỗi tổ làm 4 bộ chuẩn bị cho 4 lĩnh vực khác nhau, lưu vào kho thẻ đã kiểm của trường; PHT ghi số phút màn hình trong giờ hoạt động trước và sau.
