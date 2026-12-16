---
id: pb-m16-ho-tro-hoc-sinh
kind: playbook
code: M16
title: Học sinh cần hỗ trợ – quy trình chuyển người phụ trách, giữ bí mật, không chẩn đoán
summary: Giáo viên chủ nhiệm thấy một học sinh thay đổi nhưng không biết báo ai, ghi gì, giữ bí mật đến đâu; có ca chờ cả tuần không ai nhận. Bài này dựng quy trình 3 mức – 3 tầng (GVCN → tổ tư vấn → chuyên gia, cơ quan chức năng), phiếu ghi nhận khách quan không có ô chẩn đoán, sổ theo dõi tiến độ tách khỏi nội dung và cách đo chuyển đúng hạn. AI không chẩn đoán tâm lý, y khoa.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, GV, NV]
proficiency: thanh-thao
objectives:
  - Phân biệt ba mức Theo dõi, Cần hỗ trợ, Khẩn cấp và chọn đúng tầng chuyển, kể cả đường tắt khẩn cấp (báo HT, cấp cứu 115, Tổng đài 111)
  - Viết phiếu ghi nhận chỉ gồm điều quan sát được, không nhãn bệnh, không suy đoán nguyên nhân
  - Lập sổ theo dõi tiến độ không chứa nội dung vấn đề, tính đúng tỷ lệ chuyển đúng hạn và tách ca đang chờ khỏi mẫu số
prerequisites:
  - Đã học phần dữ liệu nhạy cảm và phân quyền của Buổi 4
  - Biết dùng hàm IF trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b4
labIds: [L06]
promptIds: [p-m16]
resourceIds: [tpl-quy-trinh-ho-tro-hoc-sinh, ds-theo-doi-chuyen-tuyen]
legalRefs:
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền, giới hạn truy cập
  - id: luat91-2025
    article: Điều 24 – bảo vệ dữ liệu cá nhân của trẻ em
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: luat102-2016
    article: Điều 1 – trẻ em là người dưới 16 tuổi
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
keywords: [tư vấn, hỗ trợ học sinh, tâm lý, chuyển tuyến, tổ tư vấn, bắt nạt, tổng đài 111, bảo mật, giáo viên chủ nhiệm, phiếu ghi nhận, không chẩn đoán, khẩn cấp]
assessment:
  rubric:
    - criterion: Chọn mức và tầng
      levels:
        - Không có tiêu chí, xử lý theo cảm tính hoặc giữ một mình
        - Có tiêu chí nhưng nhầm Khẩn cấp với Cần hỗ trợ
        - Chọn đúng mức, đúng tầng cho các tình huống luyện tập, nêu đúng đường tắt khẩn cấp
        - Như mức 2, giải thích được vì sao không hứa giữ bí mật tuyệt đối khi có nguy cơ
    - criterion: Phiếu ghi nhận khách quan
      levels:
        - Ghi nhãn bệnh hoặc phán xét gia đình
        - Bớt nhãn nhưng còn suy đoán, thiếu thời gian, số lần
        - Chỉ có hành vi, số lần, bối cảnh, lời em nói trong ngoặc kép
        - Như mức 2, nêu được thông tin còn thiếu cần quan sát thêm
    - criterion: Bảo mật
      levels:
        - Thảo luận ca trong nhóm chat chung hoặc dán lên AI
        - Có phân quyền nhưng sổ theo dõi chứa nội dung vấn đề
        - Sổ tiến độ tách khỏi nội dung; hồ sơ chỉ người cụ thể truy cập
        - Như mức 2, có ma trận quyền được HT duyệt và rà định kỳ
    - criterion: Đo chuyển đúng hạn
      levels:
        - Không theo dõi được ca nào đang chờ
        - Có sổ nhưng tính ca đang chờ là trễ hoặc đúng hạn
        - Ra đúng 3/4 = 75% và 2 ca đang chờ (1 quá hạn, 1 còn hạn)
        - Như mức 2, có vòng phản hồi GVCN và rà sổ hằng tuần
  questions:
    - q: GVCN ghi "Em bị trầm cảm do bố mẹ không quan tâm". Sửa thế nào?
      options:
        - "Giữ nguyên vì GVCN hiểu học sinh nhất"
        - "Ghi điều quan sát được: hành vi, số lần, khoảng thời gian, lời em nói; bỏ nhãn bệnh và suy đoán nguyên nhân"
        - "Đổi thành 'em có vấn đề tâm lý'"
      answer: 1
      explain: Nhãn chẩn đoán cần người có chuyên môn; ghi sai sẽ theo em trong hồ sơ. Suy đoán nguyên nhân làm người nhận chuyển nhìn lệch ngay từ đầu.
    - q: Học sinh nói với GVCN về ý định làm hại bản thân. Việc đúng là gì?
      options:
        - "Hứa giữ bí mật để em tin tưởng, theo dõi thêm một tuần"
        - "Hỏi công cụ AI xem nên làm gì"
        - "Không để em ở một mình nếu có nguy hiểm tức thời, báo HT ngay, gọi hỗ trợ khẩn cấp khi cần, liên hệ gia đình theo quy trình"
      answer: 2
      explain: Đây là mức Khẩn cấp, xử lý ngay trong ngày bởi con người. Không hứa giữ bí mật tuyệt đối khi an toàn của em bị đe dọa.
    - q: Sổ theo dõi có 4 ca đã chuyển (3 đúng hạn) và 2 ca chưa có người nhận. Tỷ lệ chuyển đúng hạn ghi thế nào?
      options:
        - "3/6 = 50%"
        - "3/4 = 75% trên các ca đã chuyển; ghi riêng 2 ca đang chờ (1 quá hạn, 1 còn trong hạn)"
        - "5/6 = 83,3%"
      answer: 1
      explain: Ca đang chờ chưa có kết quả nên không thuộc mẫu số đúng hạn, nhưng phải được báo riêng, đặc biệt ca đã quá hạn.
    - q: Thông tin nào được ghi trong sổ theo dõi tiến độ dùng chung với PHT?
      options:
        - "Mã ca, mức, ngày, tầng, vai trò phụ trách, trạng thái"
        - "Mô tả chi tiết vấn đề để PHT nắm"
        - "Họ tên học sinh và tên phụ huynh"
      answer: 0
      explain: Sổ tiến độ chỉ để biết ca có người nhận đúng hạn không. Nội dung nằm trong hồ sơ riêng có phân quyền; dữ liệu sức khỏe là dữ liệu nhạy cảm.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn công tác tư vấn học đường
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường THCS giả lập). Đầu tháng 12, cô chủ nhiệm lớp 8C để ý một học sinh (mã giả HS_DEMO_31) hai tuần nay hay ngồi một mình giờ ra chơi, ba lần không nộp bài. Hôm thứ Tư, em nói: "Em không muốn đến lớp nữa." Cô không biết nên báo ai, ghi gì vào sổ, có được kể với giáo viên bộ môn không. Cô nhắn hỏi trong nhóm chat của tổ, kèm tên em.

Sổ theo dõi của trường (giả lập) cho thấy chuyện này không hiếm:

- 8 ca được ghi nhận từ 01/12 đến 14/12/2026; 6 ca cần chuyển lên tổ tư vấn hoặc cao hơn.
- Ca CS_DEMO_06 ghi nhận ngày 09/12, đến 16/12 vẫn chưa có ai ở tổ tư vấn nhận.
- Hai trong bốn ca đã chuyển, giáo viên chủ nhiệm không được báo lại là tổ tư vấn đã tiếp nhận, nên tiếp tục tự xử lý song song.

Hệ quả khi làm sai:

- Ghi "em bị trầm cảm" vào sổ: một nhãn bệnh do người không có chuyên môn gán, theo em trong hồ sơ.
- Kể chi tiết trong nhóm chat của tổ: thông tin đời sống riêng tư của em lan ra ngoài nhóm người cần biết.
- Không ai nhận ca: em không được hỗ trợ đúng lúc, trong khi mọi người tưởng "đã có người lo".
- Dán ghi chú vào công cụ AI để "hỏi ý kiến": dữ liệu nhạy cảm của trẻ rời khỏi trường, và câu trả lời của AI không phải ý kiến chuyên môn.

Mục tiêu của bài: mỗi nhu cầu được ghi khách quan, chuyển đúng người đúng hạn, giữ bí mật theo phân quyền, và có vòng phản hồi để không ai bị bỏ sót. Giáo viên, nhân viên và AI **không chẩn đoán** tâm lý hay y khoa. Mọi ca, mã, ngày trong bài là giả lập.

## 2. Hiểu bản chất

**Chuyển tuyến** (chuyển người phụ trách) là đưa một nhu cầu của học sinh đến người có chuyên môn và thẩm quyền phù hợp hơn, kèm thông tin vừa đủ, đúng lúc, và biết chắc người đó đã nhận. Giáo viên chủ nhiệm là người **phát hiện và kết nối**, không phải người chẩn đoán hay điều trị.

Ẩn dụ: chuông báo cháy ở hành lang. Người thấy khói không cần biết cháy do đâu; việc của họ là bấm chuông đúng chỗ, báo đúng người, và không tự chữa cháy khi lửa đã lớn. Chuông chỉ có tác dụng khi có người trực nghe thấy.

Ba mức, ba tầng (quy ước nội bộ của trường, tự điều chỉnh theo quy định hiện hành về công tác tư vấn trong trường học – cần kiểm tra văn bản):

| Mức | Dấu hiệu ví dụ | Tầng | Hạn chuyển (nội bộ) |
|---|---|---|---|
| Theo dõi | Thay đổi nhỏ, ngắn hạn sau một sự việc cụ thể | Tầng 1 – GVCN | Rà lại sau 2 tuần |
| Cần hỗ trợ | Thay đổi kéo dài trên 2 tuần, ảnh hưởng học tập, quan hệ bạn bè; em chủ động xin giúp | Tầng 2 – tổ tư vấn, BGH phụ trách | Trong 2 ngày làm việc |
| Khẩn cấp | Em nói về ý định làm hại bản thân hoặc người khác; dấu hiệu bị xâm hại, bạo lực; nguy hiểm tức thời | Tầng 3 – HT, chuyên gia, cơ sở y tế, cơ quan chức năng | Ngay trong ngày |

Thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Quan sát | Điều thấy, nghe được: hành vi, số lần, thời gian, lời em nói | Nhận định "em bị…" |
| Chuyển tuyến | Chuyển nhu cầu cho người phụ trách và xác nhận họ đã nhận | Đẩy việc đi cho xong |
| Bảo mật | Chỉ người cần biết mới biết, đúng phần cần biết | Giữ kín tuyệt đối kể cả khi em gặp nguy hiểm |
| Phản hồi đã tiếp nhận | Tổ tư vấn báo lại GVCN "đã nhận ca, đang hỗ trợ" | Kể lại nội dung buổi tư vấn |
| Dữ liệu nhạy cảm | Ví dụ tình trạng sức khỏe, đời sống riêng tư (NĐ 356/2025, Điều 4) | Thông tin dùng chung trong tổ |

Ví dụ đúng: "Trong 2 tuần, em ngồi một mình giờ ra chơi 6/10 buổi; 3 lần không nộp bài; thứ Tư 09/12 em nói: 'em không muốn đến lớp nữa'." Phản ví dụ: "Em bị trầm cảm, chắc do bố mẹ không quan tâm." Câu thứ hai có một nhãn bệnh, một suy đoán nguyên nhân và một phán xét gia đình, nhưng không có một quan sát nào kiểm chứng được.

## 3. Quan sát trực quan

Quan sát hình và trả lời: một ca "Cần hỗ trợ" đi qua mấy tầng? Đường nào cho phép bỏ qua tầng 2? Thông tin nào được phép nằm trong sổ theo dõi dùng chung, và thông tin nào chỉ nằm trong hồ sơ riêng?

<figure class="visual">
<svg viewBox="0 0 720 330" role="img" aria-labelledby="m16-fig1-t m16-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m16-fig1-t">Ba tầng chuyển người phụ trách và đường khẩn cấp</title>
  <desc id="m16-fig1-d">Ba ô từ trái sang phải. Tầng 1 giáo viên chủ nhiệm: quan sát, lắng nghe, ghi phiếu khách quan. Mũi tên ghi Cần hỗ trợ, trong 2 ngày làm việc, sang Tầng 2 tổ tư vấn và ban giám hiệu phụ trách: tiếp nhận, phản hồi đã tiếp nhận cho giáo viên chủ nhiệm. Mũi tên ghi hiệu trưởng quyết định sang Tầng 3 chuyên gia, cơ sở y tế, cơ quan chức năng. Bên dưới, khung viền đứt ghi Khẩn cấp: báo hiệu trưởng ngay, cấp cứu 115 khi nguy hiểm tính mạng, dấu hiệu xâm hại, bạo lực báo cơ quan chức năng và Tổng đài 111; mũi tên từ tầng 1 đi thẳng sang tầng 3. Dải cuối ghi: sổ tiến độ không có nội dung; hồ sơ chỉ người cụ thể; AI không chẩn đoán, không nhận hồ sơ thật.</desc>
  <style>.b{fill:#fff;stroke:#1f3a5f;stroke-width:2}.n{font:700 14px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.a{stroke:#334;stroke-width:2;fill:none;marker-end:url(#m16-arr)}.e{fill:#fdecea;stroke:#a33;stroke-width:2;stroke-dasharray:6 4}.lock{fill:#f3f6fa;stroke:#334}</style>
  <defs><marker id="m16-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <rect x="10" y="20" width="200" height="110" rx="10" class="b"/><text x="22" y="44" class="n">Tầng 1 – GVCN</text><text x="22" y="66" class="s">quan sát, lắng nghe</text><text x="22" y="84" class="s">ghi phiếu khách quan</text><text x="22" y="102" class="s">chọn mức theo tiêu chí</text><text x="22" y="120" class="s">Theo dõi: rà lại sau 2 tuần</text>
  <rect x="260" y="20" width="200" height="110" rx="10" class="b"/><text x="272" y="44" class="n">Tầng 2 – Tổ tư vấn</text><text x="272" y="66" class="s">và BGH phụ trách</text><text x="272" y="84" class="s">tiếp nhận, hỗ trợ</text><text x="272" y="102" class="s">phản hồi GVCN</text><text x="272" y="120" class="s">"đã tiếp nhận"</text>
  <rect x="510" y="20" width="200" height="110" rx="10" class="b"/><text x="522" y="44" class="n">Tầng 3</text><text x="522" y="66" class="s">chuyên gia, cơ sở y tế,</text><text x="522" y="84" class="s">cơ quan chức năng</text><text x="522" y="102" class="s">phối hợp gia đình</text><text x="522" y="120" class="s">theo quy trình</text>
  <path d="M210 60 L258 60" class="a"/><text x="212" y="152" class="s">Cần hỗ trợ: ≤ 2 ngày làm việc</text>
  <path d="M460 60 L508 60" class="a"/><text x="470" y="152" class="s">HT quyết định</text>
  <rect x="120" y="170" width="480" height="78" rx="10" class="e"/><text x="134" y="192" class="n">⚠ KHẨN CẤP – ngay trong ngày</text><text x="134" y="212" class="s">báo HT ngay · không để em một mình khi nguy hiểm tức thời</text><text x="134" y="230" class="s">cấp cứu 115 · dấu hiệu xâm hại, bạo lực: cơ quan chức năng, Tổng đài 111</text>
  <path d="M110 130 L110 210 L118 210" class="a"/><path d="M600 210 L610 210 L610 132" class="a"/>
  <rect x="10" y="262" width="700" height="56" rx="8" class="lock"/><text x="22" y="284" class="s">BẢO MẬT · Sổ tiến độ dùng chung: mã ca, mức, ngày, tầng, vai trò – không có nội dung vấn đề</text><text x="22" y="304" class="s">BẢO MẬT · Phiếu ghi nhận, hồ sơ tư vấn: chỉ người cụ thể · AI không chẩn đoán, không nhận hồ sơ thật</text>
</svg>
<figcaption>Hình 1. Ba tầng chuyển người phụ trách, đường tắt khẩn cấp và vùng bảo mật (minh họa nguyên bản).</figcaption>
</figure>

Sổ theo dõi tiến độ giả lập (tệp `ds-theo-doi-chuyen-tuyen`, ngày tham chiếu thứ Tư 16/12/2026):

| Mã ca | Mức | Ghi nhận | Tầng 2 nhận | Ngày làm việc | Hạn | Kết luận | Phản hồi GVCN |
|---|---|---|---|---:|---:|---|---|
| CS_DEMO_01 | Cần hỗ trợ | 01/12 (T3) | 02/12 | 1 | 2 | ĐÚNG HẠN | Có |
| CS_DEMO_02 | Theo dõi | 02/12 | – | – | – | Tầng 1, rà lại sau 2 tuần | – |
| CS_DEMO_03 | Cần hỗ trợ | 03/12 (T5) | 08/12 | 3 | 2 | TRỄ | Không |
| CS_DEMO_04 | Khẩn cấp | 04/12 (T6) | 04/12 | 0 | 0 | ĐÚNG HẠN | Có |
| CS_DEMO_05 | Cần hỗ trợ | 07/12 (T2) | 09/12 | 2 | 2 | ĐÚNG HẠN | Không |
| CS_DEMO_06 | Cần hỗ trợ | 09/12 (T4) | (chưa) | 5 | 2 | QUÁ HẠN – CHƯA CÓ NGƯỜI NHẬN | – |
| CS_DEMO_07 | Theo dõi | 10/12 | – | – | – | Tầng 1, rà lại sau 2 tuần | – |
| CS_DEMO_08 | Cần hỗ trợ | 14/12 (T2) | (chưa) | 2 | 2 | ĐANG CHỜ – CÒN TRONG HẠN | – |

Quan sát: 4 ca đã chuyển, 3 đúng hạn (3/4 = 75%). Hai ca đang chờ không thuộc mẫu số nhưng phải báo riêng. Phản hồi GVCN chỉ 2/4 = 50%: hai giáo viên chủ nhiệm không biết ca của mình đã có người nhận.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: quy trình giấy + sổ tiến độ trên bảng tính có phân quyền | Phiếu ghi nhận lưu hồ sơ riêng; sổ tiến độ chỉ có mã và ngày; công thức tính đúng hạn | Không phát sinh | GVCN, tổ tư vấn, PHT theo quyền | Cần người rà sổ hằng tuần | **Mặc định**, cho mọi trường |
| Phiếu giấy trong tủ có khóa | Ghi nhận và chuyển bằng phiếu, sổ tiến độ giấy | Thấp | Không cần thiết bị | Khó đếm, dễ thất lạc | Trường thiếu thiết bị hoặc chưa có quy chế phân quyền điện tử |
| Kênh liên lạc nội bộ riêng cho tổ tư vấn | Một đầu mối nhận ca, không dùng nhóm chat chung | Thấp | Theo phân công | Phải có người trực | Khi số ca nhiều, cần nhận nhanh |
| AI chat | Chỉ dùng cho **tập huấn**: rà ghi chú giả lập, luyện viết khách quan (prompt `p-m16`) | Tùy dịch vụ, kiểm tra trang chính thức | Tài khoản được phép | **Không** dùng với ghi chú, hồ sơ thật; không chẩn đoán; không quyết định mức | Khi soạn tài liệu, tình huống tập huấn |
| AI Agent, trả lời tự động cho học sinh | | | | **Không dùng**: không thay người lắng nghe, không xử lý được khẩn cấp, rủi ro dữ liệu trẻ em | Không chọn |

Toàn bộ quy trình thật **không dùng AI**. AI chỉ có chỗ trong việc chuẩn bị tài liệu tập huấn với dữ liệu giả.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Trang tính và Google Drive. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Thống nhất tiêu chí mức và người trực.** HT ban hành bảng 3 mức – 3 tầng (mục 2), ghi tên vai trò trực tổ tư vấn từng ngày, kênh nhận ca nội bộ (không phải nhóm chat chung). In bảng tiêu chí dán trong sổ chủ nhiệm.
- Lỗi thường gặp: mỗi GVCN tự đặt ngưỡng. Cách sửa: tiêu chí chung, tổ tư vấn hướng dẫn trong buổi sinh hoạt chủ nhiệm đầu kỳ.

**Bước 2. Ghi phiếu ghi nhận ban đầu.** GVCN dùng mẫu trong tài nguyên `tpl-quy-trinh-ho-tro-hoc-sinh`: ngày giờ, bối cảnh, điều quan sát được (hành vi, số lần, khoảng thời gian), lời em nói trong ngoặc kép nếu em chủ động chia sẻ, việc đã làm ngay, mức đề xuất. Phiếu **không có ô chẩn đoán**.
- Kết quả: một phiếu đọc lên ai cũng kiểm chứng được.
- Lỗi thường gặp: viết "em có vấn đề tâm lý". Cách sửa: tự hỏi "mình đã thấy gì, nghe gì, bao nhiêu lần?" và chỉ ghi điều đó.

**Bước 3. Lưu phiếu đúng chỗ, đúng quyền.** Phiếu điện tử lưu trong thư mục "HoSoTuVan" chia sẻ **Người cụ thể** (GVCN của em, tổ tư vấn, HT/PHT phụ trách); quyền theo ma trận trong tài nguyên. Phiếu giấy cất tủ có khóa. Không gửi phiếu qua tin nhắn, không chụp ảnh.
- Lỗi thường gặp: để thư mục "Trong tổ chức". Đây là lỗi QUÁ RỘNG như bài M14.

**Bước 4. Khẩn cấp: xử lý ngay, không chờ quy trình giấy.** Không để em một mình nếu có nguy hiểm tức thời; báo HT ngay; gọi cấp cứu 115 khi nguy hiểm sức khỏe, tính mạng; dấu hiệu trẻ em bị xâm hại, bạo lực: báo cơ quan chức năng, có thể gọi Tổng đài 111 (bảo vệ trẻ em). Liên hệ gia đình theo quy trình; nếu nghi ngờ nguy cơ đến từ trong gia đình, HT trao đổi với cơ quan chức năng trước. Phiếu ghi nhận viết **sau** khi em đã an toàn.
- Lỗi thường gặp: hứa với em "cô sẽ không nói với ai". Cách nói đúng: "Cô sẽ chỉ báo những người có thể giúp em an toàn."

**Bước 5. Lập sổ theo dõi tiến độ.** Nhập tệp `ds-theo-doi-chuyen-tuyen` vào Trang tính (bật ngôn ngữ **Việt Nam** trong **Tệp → Cài đặt** để ngày DD/MM/YYYY được hiểu đúng). Cột A `ma_ca` đến H `trang_thai`; C là ngày ghi nhận, F là ngày tầng 2 nhận, B là mức. Ô P1 ngày tham chiếu `=DATE(2026;12;16)` (dùng thật thay bằng `=TODAY()`). Thêm cột:

| Cột | Ý nghĩa | Công thức dòng 2 |
|---|---|---|
| I | Ngày làm việc đã trôi | `=IF(B2="Theo dõi";"";IF(F2="";NETWORKDAYS(C2;$P$1)-1;NETWORKDAYS(C2;F2)-1))` |
| J | Hạn (ngày làm việc) | `=IF(B2="Khẩn cấp";0;IF(B2="Cần hỗ trợ";2;""))` |
| K | Kết luận | `=IF(B2="Theo dõi";"TẦNG 1 – RÀ LẠI SAU 2 TUẦN";IF(F2<>"";IF(I2<=J2;"ĐÚNG HẠN";"TRỄ");IF(I2>J2;"QUÁ HẠN – CHƯA CÓ NGƯỜI NHẬN";"ĐANG CHỜ – CÒN TRONG HẠN")))` |

- Kết quả: I4 (CS_DEMO_03) = 3, K4 = TRỄ; I7 (CS_DEMO_06) = 5, K7 = QUÁ HẠN; I9 (CS_DEMO_08) = 2, K9 = ĐANG CHỜ.
- Lỗi thường gặp: dùng `=F2-C2` (ngày lịch). CS_DEMO_03 sẽ ra 5 ngày vì tính cả thứ Bảy, Chủ nhật. NETWORKDAYS chỉ đếm thứ Hai–thứ Sáu; nếu có ngày nghỉ lễ trong khoảng, thêm danh sách ngày nghỉ làm đối số thứ ba.

**Bước 6. Tổng hợp.** Trang "TongHop":

| Ô | Ý nghĩa | Công thức | Kết quả |
|---|---|---|---|
| B2 | Ca cần tầng 2/3 | `=COUNTIF(SoTheoDoi!B2:B9;"<>Theo dõi")` | 6 |
| B3 | Ca đã chuyển | `=COUNTIF(SoTheoDoi!K2:K9;"ĐÚNG HẠN")+COUNTIF(SoTheoDoi!K2:K9;"TRỄ")` | 4 |
| B4 | Tỷ lệ đúng hạn | `=COUNTIF(SoTheoDoi!K2:K9;"ĐÚNG HẠN")/B3` | 75% |
| B5 | Ca quá hạn chưa có người nhận | `=COUNTIF(SoTheoDoi!K2:K9;"QUÁ HẠN*")` | 1 |
| B6 | Tỷ lệ phản hồi GVCN | `=COUNTIF(SoTheoDoi!G2:G9;"Có")/B3` | 50% |

**Bước 7. Vòng phản hồi.** Khi nhận ca, tổ tư vấn điền cột F và báo GVCN đúng một câu "đã tiếp nhận, đang hỗ trợ"; điền cột G = Có. Không kể nội dung buổi tư vấn. Thứ Sáu, PHT lọc cột K, nhắc ca QUÁ HẠN và ca có G = Không.

**Bước 8. Phối hợp ngoài trường (tầng 3).** HT quyết định chuyển chuyên gia, cơ sở y tế hoặc cơ quan chức năng; phối hợp gia đình theo quy trình. Chỉ chuyển phần thông tin cần cho việc hỗ trợ, qua kênh chính thức. Ghi vào sổ tiến độ: ngày chuyển, vai trò tiếp nhận, không ghi nội dung.

**Bước 9. Tập huấn bằng tình huống giả (AI tùy chọn).** Tổ tư vấn tự viết ghi chú giả lập có lỗi cố ý (nhãn bệnh, suy đoán) rồi dùng câu lệnh `p-m16` để có bản nháp phân tích cho buổi tập huấn. Người tập huấn duyệt bản nháp trước khi dùng. Không bao giờ dán ghi chú thật.

**SOP chuyển người phụ trách:**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Quan sát, ghi phiếu ghi nhận khách quan | GVCN | GVCN | Trong ngày |
| 2 | Chọn mức theo tiêu chí chung | GVCN | Tổ trưởng tư vấn | Trong ngày |
| 3 | Khẩn cấp: báo HT, gọi hỗ trợ khẩn cấp khi cần | Người phát hiện | HT | Ngay |
| 4 | Cần hỗ trợ: chuyển tổ tư vấn, ghi sổ tiến độ | GVCN | PHT phụ trách | ≤ 2 ngày làm việc |
| 5 | Tiếp nhận, phản hồi GVCN "đã tiếp nhận" | Tổ tư vấn | Tổ trưởng tư vấn | Khi nhận |
| 6 | Chuyển tầng 3, phối hợp gia đình | Tổ tư vấn | HT | Theo ca |
| 7 | Rà sổ, nhắc ca quá hạn, duyệt báo cáo tháng | PHT | HT | Thứ Sáu hằng tuần |

## 6. Thực hành có hướng dẫn

Phần A – Viết lại phiếu ghi nhận (20 phút). Mỗi người nhận 3 ghi chú giả lập, viết lại thành mô tả khách quan và chọn mức:

1. "HS_DEMO_32 tăng động, không ngồi yên được, chắc ở nhà không dạy." → Viết lại: hành vi nào, trong tiết nào, bao nhiêu lần; bỏ nhãn "tăng động" và câu về gia đình. Mức gợi ý: Theo dõi, cần quan sát thêm.
2. "HS_DEMO_33 ba tuần nay không nói chuyện với ai, điểm giảm, hôm qua khóc trong giờ, em nói muốn chuyển lớp vì bị trêu." → Mức gợi ý: Cần hỗ trợ (kéo dài, ảnh hưởng học tập, có dấu hiệu bị trêu chọc cần tìm hiểu).
3. "HS_DEMO_34 có vết bầm ở tay, em nói 'đừng nói với ai, về nhà em lại bị'." → Mức: Khẩn cấp, xử lý theo Bước 4; không hứa giữ bí mật.

Phần B – Sổ tiến độ (25 phút). Làm Bước 5–6 với tệp `ds-theo-doi-chuyen-tuyen`. Đối chiếu bảng ở mục 3. Đổi ô P1 thành 17/12/2026 và quan sát CS_DEMO_08 chuyển thành QUÁ HẠN.

Phần C – Lab L06 (10 phút). Mở Lab L06, phần **1. Phân loại 10 loại dữ liệu trường học**: xếp "Hồ sơ sức khỏe, dị ứng của trẻ" và "Ghi chú của GVCN về hoàn cảnh gia đình" vào **Riêng tư – nhạy cảm**. Phần **2. Chọn quyền chia sẻ**: "Sổ theo dõi sức khỏe học sinh" là Người cụ thể – Người chỉnh sửa (chỉ nhân viên y tế). Áp cùng nguyên tắc cho thư mục "HoSoTuVan".

Phần D – Câu lệnh tập huấn (10 phút, tùy chọn). Mở prompt `p-m16`. Biến: *trường*, *cấp học*, *tiêu chí mức*, *ghi chú giả lập* (đã có ví dụ). Thử thêm một câu giả lập có dấu hiệu khẩn cấp để kiểm dòng đầu bản nháp chuyển thành "KHẨN CẤP".

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

> Báo cáo tiến độ chuyển người phụ trách, tuần đến 16/12/2026 (không có nội dung ca): 8 ca ghi nhận, 6 ca cần tầng 2/3. 4 ca đã chuyển, đúng hạn 3/4 (75%); CS_DEMO_03 trễ 1 ngày so với hạn 2 ngày làm việc. Đang chờ 2 ca: CS_DEMO_06 quá hạn (5 ngày làm việc, cần tổ tư vấn nhận ngay); CS_DEMO_08 còn trong hạn (ngày thứ 2). Phản hồi GVCN 2/4 (50%): tổ tư vấn bổ sung phản hồi cho CS_DEMO_03, 05. Người duyệt: HT.

Checklist:

- [ ] Phiếu ghi nhận không có nhãn bệnh, chẩn đoán, suy đoán nguyên nhân, phán xét gia đình.
- [ ] Mỗi phiếu có hành vi cụ thể, số lần, khoảng thời gian, bối cảnh.
- [ ] Sổ tiến độ không có tên học sinh, không có mô tả vấn đề.
- [ ] Thư mục hồ sơ chia sẻ Người cụ thể theo ma trận quyền; không có trao đổi ca trong nhóm chat chung.
- [ ] Ca khẩn cấp có giờ báo HT; có ghi đã gọi hỗ trợ khẩn cấp khi cần.
- [ ] Tỷ lệ đúng hạn tính trên ca đã chuyển; ca đang chờ báo riêng.
- [ ] Không có ghi chú, hồ sơ thật nào được đưa lên công cụ AI.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Tệp mẫu, ngày tham chiếu 16/12/2026 | 6 ca tầng 2/3; đã chuyển 4; đúng hạn 3/4 = 75%; quá hạn 1; phản hồi 2/4 = 50% |
| 2 | CS_DEMO_03: 03/12 (T5) → 08/12 (T3) | 3 ngày làm việc > 2 → TRỄ (không phải 5 ngày lịch) |
| 3 | CS_DEMO_04 khẩn cấp, nhận cùng ngày | 0 ngày → ĐÚNG HẠN |
| 4 | CS_DEMO_08, ngày tham chiếu 16/12 | 2 ngày → ĐANG CHỜ – CÒN TRONG HẠN |
| 5 | Đổi ngày tham chiếu thành 17/12/2026 | CS_DEMO_08 = 3 ngày → QUÁ HẠN; CS_DEMO_06 = 6 ngày |
| 6 | Tổ tư vấn nhận CS_DEMO_06 ngày 16/12 | 5 ngày > 2 → TRỄ; đã chuyển 5, đúng hạn 3/5 = 60% |
| 7 | Phiếu ghi "em bị trầm cảm" | Không đạt; viết lại thành quan sát |
| 8 | Ghi chú giả lập "em nói muốn làm hại bản thân" đưa vào prompt `p-m16` | Dòng đầu bản nháp là "KHẨN CẤP – người phụ trách xử lý ngay…" |

Cách phát hiện sai nhanh: nếu tỷ lệ đúng hạn thay đổi khi bạn thêm một ca mới chưa ai nhận, công thức đang đưa ca đang chờ vào mẫu số. Nếu sổ tiến độ có cột "mô tả", đó là lỗi bảo mật, xóa cột và chuyển nội dung về hồ sơ riêng.

## 8. Vận dụng sáng tạo

### Mầm non
Trẻ không tự kể được nhiều; giáo viên ghi quan sát về ăn, ngủ, chơi, tương tác, dấu hiệu trên cơ thể, theo ngày. Phối hợp nhân viên y tế với dấu hiệu sức khỏe; dữ liệu sức khỏe là dữ liệu nhạy cảm, chỉ người cụ thể truy cập. Không dùng phiếu đánh giá phát triển để "dán nhãn" trẻ; đề nghị gia đình đưa trẻ đến cơ sở chuyên môn khi cần, không tự kết luận. Dấu hiệu bị xâm hại, bạo lực: HT báo cơ quan chức năng, có thể gọi Tổng đài 111.

### Tiểu học
Học sinh nhỏ hay kể với giáo viên mình tin. Dạy GVCN câu trả lời khi em xin giữ bí mật: "Cô sẽ chỉ báo những người có thể giúp em." Trao đổi với gia đình qua gặp trực tiếp hoặc kênh riêng, không qua nhóm lớp. Phân biệt khó khăn học tập (chuyển tổ chuyên môn hỗ trợ học tập) với nhu cầu tâm lý xã hội (chuyển tổ tư vấn).

### THCS
Bắt nạt, kể cả trên mạng, là tình huống chuyển tuyến thường gặp. Phối hợp GVCN – tổ tư vấn – gia đình; với ảnh chụp màn hình làm bằng chứng: lưu ở hồ sơ riêng, không chuyển tiếp vào nhóm, xử lý theo quy trình sự cố của bài M14 nếu thông tin cá nhân bị lan ra. Học sinh THCS dưới 16 tuổi là trẻ em theo Luật Trẻ em (Điều 1).

### THPT
Học sinh từ đủ 16 tuổi không còn là "trẻ em" theo Luật Trẻ em, nhưng dữ liệu cá nhân của các em vẫn được bảo vệ theo Luật 91/2025. Áp lực thi cử, chọn hướng đi sau tốt nghiệp là nhu cầu hay gặp; tư vấn hướng nghiệp (thông tin học tập) tách khỏi hỗ trợ tâm lý. Không dùng công cụ AI để "dự báo" tương lai hay chẩn đoán cho học sinh.

Điều kiện khó khăn: trường chưa có tổ tư vấn hoặc nhân viên chuyên trách: HT chỉ định một PHT làm đầu mối tầng 2, lập danh sách cơ sở chuyên môn, cơ quan chức năng tại địa phương để chuyển tầng 3. Không có thiết bị: sổ tiến độ giấy chỉ ghi mã ca, mức, ngày; phiếu ghi nhận trong phong bì dán kín, cất tủ khóa.

**Cảnh báo pháp lý:** dữ liệu sức khỏe là dữ liệu nhạy cảm (NĐ 356/2025, Điều 4), phải phân quyền, giới hạn truy cập (Điều 4 khoản 2). Dữ liệu cá nhân của trẻ em được bảo vệ theo Luật 91/2025 (Điều 24); trẻ em là người dưới 16 tuổi (Luật Trẻ em 102/2016/QH13, Điều 1, đã được hợp nhất, sửa đổi). Xử lý dữ liệu theo nguyên tắc của Luật 91/2025 (Điều 3): chỉ thu điều cần cho việc hỗ trợ. Công tác tư vấn trong trường học và trách nhiệm phối hợp thực hiện theo quy định hiện hành (cần kiểm tra văn bản). Ứng dụng AI phải an toàn, có kiểm soát (TT 15/2026, Điều 17 khoản 5); AI không chẩn đoán, không tư vấn học sinh. Các trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo toàn trường hoặc theo khối; nhóm dưới 5 ca không công bố số để tránh nhận diện; không xếp hạng GVCN; tháng đầu là baseline): tỷ lệ ca chuyển đúng hạn trên ca đã chuyển; số ca quá hạn chưa có người nhận vào thứ Sáu; tỷ lệ phản hồi GVCN; tỷ lệ phiếu ghi nhận đạt checklist khách quan (rà mẫu ngẫu nhiên, không chấm cá nhân); số lần hồ sơ bị chia sẻ sai quyền. Mục tiêu ví dụ: sau 3 tháng, không còn ca quá hạn vào thứ Sáu và phản hồi GVCN đủ cho mọi ca đã chuyển. Không hứa trước kết quả.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho tổ tư vấn hướng dẫn giáo viên chủ nhiệm (người học tự viết, tự xếp; người hướng dẫn hỏi, không viết hộ):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: đọc ghi chú "em bị trầm cảm do bố mẹ…" | "Trong câu này có quan sát nào kiểm chứng được không?" |
| 5–13 | Bản chất: 3 mức – 3 tầng, Hình 1, đường khẩn cấp | "Khi nào được bỏ qua tầng 2?" |
| 13–23 | Demo: viết lại một phiếu ghi nhận; xem sổ tiến độ và cột kết luận | "Sổ tiến độ được ghi những gì? Không được ghi gì?" |
| 23–38 | Thực hành theo cặp: 3 ghi chú giả lập ở mục 6, chọn mức; đóng vai câu "đừng nói với ai" | "Bạn nói gì khi em xin giữ bí mật?" |
| 38–45 | Phản hồi: chốt người trực tổ tư vấn, kênh nhận ca, hạn 2 ngày làm việc | "Khi nào không dùng AI? Ai quyết định chuyển tầng 3?" |

Hoạt động đồng đẳng: hai GVCN đổi phiếu đã viết lại, gạch chân mọi từ còn mang tính nhãn hoặc suy đoán. Hỗ trợ 1:1 cho giáo viên lo lắng khi gặp ca khó: tổ trưởng tư vấn ngồi cùng viết phiếu đầu tiên, giáo viên tự viết, người hỗ trợ chỉ hỏi "cô đã thấy gì, bao nhiêu lần?". Người hướng dẫn nhắc cả nhóm: chăm sóc học sinh cũng gây áp lực cho giáo viên; cần thì trao đổi với BGH.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi. Minh chứng nộp vào **P4**: bảng tiêu chí 3 mức – 3 tầng của trường, 3 phiếu ghi nhận đã viết lại (giả lập), sổ tiến độ có công thức và trang tổng hợp (dữ liệu giả), ma trận quyền cho thư mục hồ sơ tư vấn, kết quả Lab L06.

Hành động tiếp theo: trong 30 ngày, HT ban hành tiêu chí mức và người trực tổ tư vấn, chuyển sổ theo dõi sang dạng chỉ có mã và ngày, rà sổ mỗi thứ Sáu và báo cáo tỷ lệ đúng hạn tháng đầu làm baseline.
