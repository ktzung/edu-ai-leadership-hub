---
id: pb-m14-an-ninh-phan-quyen
kind: playbook
code: M14
title: Chia sẻ sai quyền – ma trận quyền, MFA, sao lưu 3-2-1 và diễn tập sự cố 6 bước
summary: Một liên kết danh sách lớp kèm ngày sinh và tên cha mẹ được gửi vào nhóm chat ở chế độ "bất kỳ ai có liên kết – chỉnh sửa". Bài này dựng ma trận quyền theo loại dữ liệu, rà 10 tệp giả bằng công thức, thu hồi liên kết theo mức ưu tiên, kiểm MFA, thử phục hồi sao lưu 3-2-1 và diễn tập xử lý sự cố đúng 6 bước.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV, GV]
proficiency: thanh-thao
objectives:
  - Phân loại tệp theo 4 loại dữ liệu và chấm đúng phạm vi, quyền chia sẻ của 10 tệp giả theo đặc quyền tối thiểu
  - Thu hồi liên kết theo 3 mức ưu tiên, lập checklist MFA và nhật ký thử phục hồi sao lưu 3-2-1
  - Diễn tập xử lý sự cố đúng thứ tự 6 bước, ghi giờ và bằng chứng từng bước, nêu đúng nghĩa vụ thông báo theo Luật 91/2025
prerequisites:
  - Có tài khoản công vụ trên bộ công cụ văn phòng trực tuyến (hoặc chỉ dùng lab và tệp giả)
  - Đã học phần quyền riêng tư của Buổi 4
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b4
labIds: [L06]
promptIds: [p-m14]
resourceIds: [ds-ra-soat-chia-se, tpl-checklist-an-ninh]
legalRefs:
  - id: luat91-2025
    article: Điều 23 khoản 1 – thông báo cơ quan chuyên trách chậm nhất 72 giờ khi vi phạm có thể gây tổn hại
  - id: nd356-2025
    article: Điều 28 và Mẫu 08 – nội dung thông báo vi phạm
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 phân quyền, giới hạn truy cập
  - id: luat91-2025
    article: Điều 33 khoản 2 – chỉ định bộ phận, nhân sự bảo vệ dữ liệu
  - id: luat91-2025
    article: Điều 24 – dữ liệu trẻ em
  - id: tt70-2026
    article: Điều 22 khoản 6 – quy chế nội bộ phân quyền
  - id: luat116-2025
keywords: [an ninh, phân quyền, chia sẻ sai quyền, mfa, 2fa, xác minh 2 bước, sự cố, lộ dữ liệu, thu hồi liên kết, sao lưu 3-2-1, phục hồi, đặc quyền tối thiểu, google drive, onedrive]
assessment:
  rubric:
    - criterion: Ma trận quyền và rà soát
      levels:
        - Chưa phân loại dữ liệu, chia sẻ theo thói quen
        - Phân loại được nhưng chấm sai tệp nhạy cảm mở trong tổ chức
        - Chấm đúng 10 tệp (4 ĐÚNG, 5 QUÁ RỘNG, 1 QUÁ CHẶT) và có ma trận vai trò
        - Như mức 2, giải thích được vì sao QUÁ CHẶT cũng là rủi ro và có lịch rà soát định kỳ
    - criterion: MFA và sao lưu
      levels:
        - Chưa bật MFA, chưa có bản sao lưu
        - Có sao lưu nhưng chưa từng thử phục hồi, hoặc MFA chỉ cho một vài người
        - Checklist MFA theo nhóm tài khoản có tỷ lệ; sao lưu 3-2-1 có một lần thử phục hồi đạt
        - Như mức 2, thử phục hồi định kỳ có ghi thời gian, mã dự phòng cất đúng nơi
    - criterion: Diễn tập sự cố
      levels:
        - Không có quy trình, xóa tệp ngay khi phát hiện
        - Có bước nhưng sai thứ tự hoặc bỏ bước đánh giá nghĩa vụ
        - Đủ 6 bước đúng thứ tự, có người làm, giờ, bằng chứng
        - Như mức 2, có phiếu sự cố, nguyên nhân gốc và biện pháp phòng ngừa đã giao việc
    - criterion: Đúng luật, không bịa
      levels:
        - Đưa thời hạn, mức phạt không có căn cứ hoặc trích NĐ 13/2023 đã hết hiệu lực làm căn cứ
        - Trích đúng văn bản nhưng tự thêm chi tiết
        - Nêu đúng nghĩa vụ thông báo theo Điều 23 Luật 91/2025, nội dung theo Điều 28, Mẫu 08 NĐ 356/2025; HT quyết định
        - Như mức 2, có đầu mối bảo vệ dữ liệu được chỉ định và quy chế nội bộ dự thảo
  questions:
    - q: Tệp "Ghi chú tư vấn học sinh" (nhạy cảm) đang chia sẻ "Trong tổ chức – Người nhận xét", GVCN chỉ cần người cụ thể xem. Kết luận?
      options:
        - "ĐÚNG, vì không mở cho người ngoài trường"
        - "QUÁ RỘNG cả phạm vi và quyền; ưu tiên 2, xử lý trong ngày"
        - "QUÁ CHẶT"
      answer: 1
      explain: Dữ liệu nhạy cảm chỉ chia sẻ cho người cụ thể. "Trong tổ chức" cho mọi tài khoản của trường mở được, và quyền nhận xét cao hơn quyền xem cần thiết.
    - q: Phát hiện liên kết danh sách lớp bị mở công khai. Việc làm đầu tiên sau khi ghi giờ phát hiện là gì?
      options:
        - "Xóa tệp để không ai thấy nữa"
        - "Chủ sở hữu thu hồi liên kết, hạ quyền trong phạm vi quyền của mình, rồi báo đầu mối"
        - "Nhắn vào nhóm hỏi ai đã mở tệp"
      answer: 1
      explain: Xóa tệp làm mất bằng chứng và lịch sử phiên bản. Hỏi trong nhóm làm lan rộng thêm. Ngăn chặn trong phạm vi quyền rồi báo đầu mối.
    - q: Câu nào nêu đúng nghĩa vụ thông báo khi vi phạm dữ liệu cá nhân?
      options:
        - "Chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025; nội dung theo Điều 28, Mẫu 08 NĐ 356/2025)"
        - "Trong 24 giờ, gửi Sở GD&ĐT theo NĐ 13/2023"
        - "Không cần thông báo nếu đã thu hồi liên kết"
      answer: 0
      explain: NĐ 13/2023 đã hết hiệu lực từ 01/01/2026. Căn cứ hiện hành là Luật 91/2025 và NĐ 356/2025; việc có thuộc trường hợp phải thông báo hay không do HT quyết định sau đánh giá.
    - q: Sao lưu 3-2-1 chỉ được coi là đạt khi nào?
      options:
        - "Khi có 3 bản sao trên cùng một ổ cứng"
        - "Khi có 3 bản, trên 2 loại phương tiện, 1 bản ở nơi khác hoặc ngoại tuyến, và đã thử phục hồi thành công"
        - "Khi phần mềm báo sao lưu xong"
      answer: 1
      explain: Bản sao chưa từng phục hồi thử thì chưa biết có dùng được không. Thử phục hồi là phần bắt buộc của quy tắc.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn an toàn thông tin
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập). 08:15 sáng thứ Hai, một phụ huynh nhắn cho giáo viên chủ nhiệm 6A: "Cô ơi, tôi bấm vào liên kết cô gửi trong nhóm lớp, thấy cả danh sách lớp có ngày sinh và tên bố mẹ các cháu, mà tôi còn sửa được." Tệp `TEP_03` được chia sẻ ở chế độ **Bất kỳ ai có liên kết – Người chỉnh sửa** từ đầu năm học, khi cô cần các phụ huynh tự điền số liên lạc.

Đầu mối bảo vệ dữ liệu của trường rà nhanh thư mục chung và thấy thêm: ảnh hoạt động ngoại khóa có mặt học sinh mở công khai; ghi chú tư vấn học sinh mở cho mọi tài khoản trong trường; sổ theo dõi thiết bị tổ C lại khóa quá chặt, khiến người cập nhật phải tạo bản sao riêng. Phần lớn email công vụ chưa bật xác minh 2 bước. Ổ cứng sao lưu có, nhưng chưa ai thử khôi phục.

Hệ quả khi làm sai:

- Xóa ngay tệp `TEP_03` cho "an toàn": mất lịch sử phiên bản, không biết dữ liệu có bị sửa không, không còn bằng chứng.
- Nhắn vào nhóm "ai đã mở tệp thì xóa đi": liên kết lan thêm, nhiều người biết hơn.
- Báo cáo theo một văn bản đã hết hiệu lực, hoặc tự đặt thời hạn không có căn cứ.
- Một tài khoản bị chiếm (không có MFA) mở được toàn bộ tệp chia sẻ "trong tổ chức".

Mục tiêu của bài: mỗi tệp chia sẻ đúng người, đúng quyền; tài khoản có lớp bảo vệ thứ hai; bản sao lưu đã thử phục hồi; và khi có sự cố, cả trường làm theo cùng 6 bước. Mọi tệp, giờ giấc, vai trò trong bài là giả lập.

## 2. Hiểu bản chất

**Đặc quyền tối thiểu** là cấp cho mỗi người đúng phần họ cần để làm việc, không hơn. Quyền gồm hai chiều: **phạm vi** (ai mở được: người cụ thể, mọi tài khoản trong tổ chức, bất kỳ ai có liên kết) và **mức quyền** (xem, nhận xét, chỉnh sửa). Phạm vi tối đa phụ thuộc **loại dữ liệu**; mức quyền phụ thuộc **việc người nhận cần làm**.

Ẩn dụ: chùm chìa khóa của trường. Bảo vệ có chìa cổng, kế toán có chìa két, y tế có chìa tủ thuốc. Không ai cần cả chùm. Liên kết "bất kỳ ai có liên kết" giống như treo chìa khóa ở cổng: ai nhặt được cũng mở được, và không biết ai đã nhặt.

Ba lớp bảo vệ đi cùng nhau:

- **MFA/2FA – xác thực nhiều lớp**: ngoài mật khẩu còn cần mã từ ứng dụng hoặc khóa bảo mật. Mật khẩu lộ, kẻ xấu vẫn chưa vào được.
- **Sao lưu 3-2-1**: 3 bản, trên 2 loại phương tiện, 1 bản ở nơi khác hoặc ngoại tuyến. Chỉ đạt khi **đã thử phục hồi**.
- **Quy trình sự cố 6 bước**: phát hiện → ngăn chặn trong phạm vi quyền → báo đầu mối → đánh giá ảnh hưởng và nghĩa vụ pháp lý → khắc phục/khôi phục → ghi nhận và rút kinh nghiệm.

Thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa | Không phải là |
|---|---|---|
| Trong tổ chức | Mọi tài khoản thuộc trường mở được | An toàn cho dữ liệu nhạy cảm |
| Thu hồi liên kết | Đổi quyền truy cập chung về "bị hạn chế", liên kết cũ hết tác dụng với người ngoài danh sách | Xóa tệp |
| QUÁ CHẶT | Người cần sửa không sửa được | An toàn hơn (họ sẽ tạo bản sao riêng, sinh dữ liệu trùng ngoài kiểm soát) |
| Sao lưu | Bản sao độc lập có thể phục hồi | Đồng bộ (xóa ở máy thì bản đồng bộ cũng mất) |
| Ngăn chặn trong phạm vi quyền | Làm những gì quyền của mình cho phép: thu hồi liên kết, hạ quyền, gỡ tin | Tự "điều tra" tài khoản người khác |

Ví dụ đúng: "Ảnh ngoại khóa có mặt học sinh – Người cụ thể – Người xem; ảnh chọn lọc để đăng trang trường phải có sự đồng ý theo Điều 24 Luật 91/2025." Phản ví dụ: "Ảnh hoạt động của trường là công khai nên mở bất kỳ ai có liên kết."

## 3. Quan sát trực quan

Quan sát ma trận: mỗi tệp nằm ở ô giao giữa loại dữ liệu (hàng) và phạm vi đang chia sẻ (cột). Ô gạch chéo là vùng cấm. Đếm xem có bao nhiêu tệp đang nằm trong vùng cấm, và tệp nào nằm ở ô cho phép nhưng vẫn có vấn đề.

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="m14-fig1-t m14-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m14-fig1-t">Ma trận loại dữ liệu và phạm vi chia sẻ với vị trí 10 tệp</title>
  <desc id="m14-fig1-d">Bốn hàng loại dữ liệu: Công khai, Nội bộ, Cá nhân, Nhạy cảm. Ba cột phạm vi: Người cụ thể, Trong tổ chức, Bất kỳ ai có liên kết. Ô được phép ghi chữ được phép; ô cấm ghi chữ cấm và có gạch chéo. Công khai được phép ở cả ba cột, chứa TEP_01 và TEP_10 ở cột Bất kỳ ai. Nội bộ cấm ở cột Bất kỳ ai, nơi có TEP_02; TEP_06 ở Trong tổ chức đúng; TEP_08 ở Người cụ thể, phạm vi đúng nhưng quyền quá chặt. Cá nhân chỉ được phép ở Người cụ thể; TEP_04 ở Trong tổ chức bị cấm; TEP_03 và TEP_09 ở Bất kỳ ai bị cấm. Nhạy cảm chỉ được phép ở Người cụ thể, nơi có TEP_05 đúng; TEP_07 ở Trong tổ chức bị cấm. Tổng: 5 tệp quá rộng, 1 quá chặt, 4 đúng.</desc>
  <defs><pattern id="m14-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#d9a3a3" stroke-width="3"/></pattern></defs>
  <style>.h{font:700 13px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#10233f}.f{font:700 12px system-ui,sans-serif;fill:#10233f}.c{stroke:#334;stroke-width:1}</style>
  <text x="200" y="24" class="h">Người cụ thể</text><text x="380" y="24" class="h">Trong tổ chức</text><text x="545" y="24" class="h">Bất kỳ ai có liên kết</text>
  <text x="10" y="64" class="h">Công khai</text><text x="10" y="124" class="h">Nội bộ</text><text x="10" y="184" class="h">Cá nhân</text><text x="10" y="244" class="h">Nhạy cảm</text>
  <rect x="180" y="34" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="355" y="34" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="530" y="34" width="180" height="60" fill="#e6f4f1" class="c"/>
  <rect x="180" y="94" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="355" y="94" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="530" y="94" width="180" height="60" fill="url(#m14-hatch)" class="c"/>
  <rect x="180" y="154" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="355" y="154" width="170" height="60" fill="url(#m14-hatch)" class="c"/><rect x="530" y="154" width="180" height="60" fill="url(#m14-hatch)" class="c"/>
  <rect x="180" y="214" width="170" height="60" fill="#e6f4f1" class="c"/><rect x="355" y="214" width="170" height="60" fill="url(#m14-hatch)" class="c"/><rect x="530" y="214" width="180" height="60" fill="url(#m14-hatch)" class="c"/>
  <text x="188" y="52" class="t">được phép</text><text x="363" y="52" class="t">được phép</text><text x="538" y="52" class="t">được phép (chỉ xem)</text>
  <text x="538" y="76" class="f">✓ TEP_01 ✓ TEP_10</text>
  <text x="188" y="112" class="t">được phép</text><text x="363" y="112" class="t">được phép</text><text x="538" y="112" class="f">CẤM</text>
  <text x="188" y="136" class="f">△ TEP_08 (quyền chặt)</text><text x="363" y="136" class="f">✓ TEP_06</text><text x="538" y="136" class="f">✗ TEP_02</text>
  <text x="188" y="172" class="t">được phép</text><text x="363" y="172" class="f">CẤM</text><text x="538" y="172" class="f">CẤM</text>
  <text x="363" y="196" class="f">✗ TEP_04</text><text x="538" y="196" class="f">✗ TEP_03 ✗ TEP_09</text>
  <text x="188" y="232" class="t">được phép, tối thiểu người</text><text x="363" y="232" class="f">CẤM</text><text x="538" y="232" class="f">CẤM</text>
  <text x="188" y="256" class="f">✓ TEP_05</text><text x="363" y="256" class="f">✗ TEP_07</text>
  <text x="10" y="292" class="t">✓ đúng (4) · ✗ quá rộng (5) · △ quá chặt (1). Ô cấm có gạch chéo và chữ CẤM, không chỉ dựa vào màu.</text>
</svg>
<figcaption>Hình 1. Ma trận phạm vi chia sẻ tối đa theo loại dữ liệu và vị trí 10 tệp đang chia sẻ (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Bảng 10 tệp (tệp tải về `ds-ra-soat-chia-se`):

| Mã | Tệp | Loại | Phạm vi hiện tại | Quyền hiện tại | Quyền cần | Kết luận |
|---|---|---|---|---|---|---|
| TEP_01 | Thông báo lịch họp phụ huynh | Công khai | Bất kỳ ai | Xem | Xem | ĐÚNG |
| TEP_02 | Dự thảo kế hoạch năm học | Nội bộ | Bất kỳ ai | Chỉnh sửa | Nhận xét | QUÁ RỘNG |
| TEP_03 | Danh sách lớp 6A kèm ngày sinh, tên cha mẹ | Cá nhân | Bất kỳ ai | Chỉnh sửa | Xem | QUÁ RỘNG |
| TEP_04 | Bảng điểm lớp 7B | Cá nhân | Trong tổ chức | Xem | Xem | QUÁ RỘNG |
| TEP_05 | Sổ theo dõi sức khỏe | Nhạy cảm | Người cụ thể | Chỉnh sửa | Chỉnh sửa | ĐÚNG |
| TEP_06 | Biên bản họp tổ B | Nội bộ | Trong tổ chức | Xem | Xem | ĐÚNG |
| TEP_07 | Ghi chú tư vấn học sinh | Nhạy cảm | Trong tổ chức | Nhận xét | Xem | QUÁ RỘNG |
| TEP_08 | Sổ theo dõi thiết bị tổ C | Nội bộ | Người cụ thể | Xem | Chỉnh sửa | QUÁ CHẶT |
| TEP_09 | Ảnh ngoại khóa có mặt học sinh | Cá nhân | Bất kỳ ai | Xem | Xem | QUÁ RỘNG |
| TEP_10 | Mẫu đơn xin nghỉ học (trống) | Công khai | Bất kỳ ai | Xem | Xem | ĐÚNG |

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bảng rà soát + thao tác chia sẻ | Lập bảng siêu dữ liệu tệp, công thức chấm, thu hồi liên kết bằng tay, checklist MFA, thử phục hồi | Không phát sinh với tài khoản công vụ | Mọi giáo viên làm được với tệp của mình | Rà bằng tay mất thời gian khi tệp nhiều | **Mặc định**; mỗi chủ sở hữu tự rà tệp của mình |
| Công cụ quản trị của nền tảng | Báo cáo chia sẻ toàn miền, chặn chia sẻ ra ngoài, bắt buộc 2 bước (nếu nền tảng có và trường được cấp quyền quản trị) | Theo gói dịch vụ, kiểm tra trang chính thức | Chỉ quản trị viên | Tên chức năng khác nhau giữa các nền tảng; cần người có kỹ năng | Khi trường có quản trị viên CNTT |
| Lab L06 của website | Luyện phân loại 10 loại dữ liệu, chọn quyền chia sẻ, nhận diện lừa đảo | Không | Trình duyệt, ngoại tuyến | Không thao tác trên tệp thật | Tập huấn trước khi rà thật |
| AI chat | Dán bảng siêu dữ liệu (không nội dung tệp) để chấm nháp và viết kịch bản diễn tập | Tùy dịch vụ | Tài khoản được phép | Có thể tự thêm thời hạn, mức phạt; phải kiểm từng câu | Khi cần nháp kịch bản diễn tập |
| AI Agent | Đọc tệp CSV giả, tạo báo cáo rà soát | Môi trường Agent được phép | Người có kỹ năng | Tuyệt đối không cấp cho Agent quyền đổi chia sẻ hay đọc tệp thật | Khi rà soát định kỳ trên bản xuất siêu dữ liệu |

Phần cốt lõi **không cần AI**: thu hồi liên kết, bật MFA và thử phục hồi đều là thao tác của con người trên tài khoản của mình.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Drive và Google Trang tính. Đợt này chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. OneDrive/SharePoint ghi khác biệt ở cuối mục.

**Bước 1. Lập bảng rà soát.** Với dữ liệu thật: mở Drive → **Được chia sẻ** hoặc thư mục của mình, ghi từng tệp có dữ liệu học sinh vào bảng gồm cột mã, tên chung, phân loại, phạm vi, quyền, quyền cần. **Không chép nội dung tệp.** Khi luyện tập: nhập tệp `ds-ra-soat-chia-se` vào Trang tính (**Tệp → Nhập → Tải lên**).
- Kết quả: 10 dòng, cột A `ma_tep` đến G `chu_so_huu`.
- Lỗi thường gặp: phân loại "Nội bộ" cho danh sách lớp có ngày sinh. Có dữ liệu cá nhân của học sinh thì là "Cá nhân".

**Bước 2. Công thức chấm.** Thêm 4 cột hạng (H–K) rồi cột kết luận L. Dòng 2:

| Cột | Ý nghĩa | Công thức |
|---|---|---|
| H | Hạng phạm vi hiện tại | `=IF(D2="Người cụ thể";0;IF(D2="Trong tổ chức";1;2))` |
| I | Phạm vi tối đa theo loại | `=IF(C2="Công khai";2;IF(C2="Nội bộ";1;0))` |
| J | Hạng quyền hiện tại | `=IF(E2="Người xem";0;IF(E2="Người nhận xét";1;2))` |
| K | Hạng quyền cần | `=IF(F2="Người xem";0;IF(F2="Người nhận xét";1;2))` |
| L | Kết luận | `=IF(OR(H2>I2;J2>K2);"QUÁ RỘNG";IF(J2<K2;"QUÁ CHẶT";"ĐÚNG"))` |

Gõ sai chữ ở cột D sẽ được tính là phạm vi rộng nhất (hạng 2): công thức chủ động nghi ngờ thay vì bỏ qua.
- Kết quả: `=COUNTIF(L2:L11;"QUÁ RỘNG")` = 5; "QUÁ CHẶT" = 1; "ĐÚNG" = 4.

**Bước 3. Mức ưu tiên.** M2:

```
=IF(L2<>"QUÁ RỘNG";IF(L2="QUÁ CHẶT";"3";"");IF(AND(H2=2;OR(C2="Cá nhân";C2="Nhạy cảm"));"1";IF(OR(C2="Cá nhân";C2="Nhạy cảm");"2";"3")))
```

- Kết quả: ưu tiên 1 = TEP_03, TEP_09 (thu hồi ngay); ưu tiên 2 = TEP_04, TEP_07 (trong ngày); ưu tiên 3 = TEP_02, TEP_08 (trong tuần).

**Bước 4. Thu hồi liên kết, sửa quyền.** Chủ sở hữu mở tệp → **Chia sẻ** → mục **Quyền truy cập chung** chọn **Bị hạn chế** → thêm đúng người cần (email công vụ) với quyền **Người xem**/**Người nhận xét**/**Người chỉnh sửa** theo cột "quyền cần" → **Xong**. Với TEP_08: cấp **Người chỉnh sửa** cho người cập nhật, rồi gom các bản sao riêng về một tệp.
- Kết quả: mở liên kết cũ bằng trình duyệt ẩn danh (không đăng nhập) thấy yêu cầu xin quyền truy cập.
- Lỗi thường gặp: xóa tệp thay vì thu hồi. Cách sửa: khôi phục từ **Thùng rác** trong thời gian nền tảng còn lưu, rồi làm lại đúng cách.

**Bước 5. Checklist MFA.** Mỗi người vào trang quản lý tài khoản → **Bảo mật** → **Xác minh 2 bước** → bật, ưu tiên ứng dụng xác thực hoặc khóa bảo mật. In **mã dự phòng**, cất tủ có khóa. Đầu mối ghi tỷ lệ theo nhóm tài khoản (không ghi mật khẩu): ví dụ giả lập email công vụ 30/42 = 71,4%, tài khoản quản trị 3/3 = 100%.
- Lỗi thường gặp: chụp mã dự phòng gửi qua tin nhắn cho "khỏi mất". Cách sửa: tạo lại mã mới, hủy bộ cũ.

**Bước 6. Sao lưu 3-2-1 và thử phục hồi.** Xác định 3 bản của thư mục quan trọng (ví dụ hồ sơ kế toán, dữ liệu khảo thí): bản làm việc trên đám mây, bản sao trên ổ cứng ngoài, bản thứ ba cất ngoài trường hoặc ngắt kết nối. Mỗi tháng chọn ngẫu nhiên một tệp, khôi phục vào thư mục "THU_PHUC_HOI" (không ghi đè bản đang dùng), so số dòng và 3 ô ngẫu nhiên, ghi thời gian.
- Ví dụ giả lập: "Sổ điểm giả lập" 245 dòng; bản phục hồi 245 dòng, 3 ô khớp, mất 12 phút → **Đạt**. Nếu bản phục hồi chỉ 240 dòng → **Không đạt**, báo đầu mối kiểm tra lịch sao lưu.

**Bước 7. Diễn tập sự cố trên bàn (30 phút).** Dùng tình huống `TEP_03`. Mỗi người giữ một vai, đọc tình huống, ghi giờ từng bước vào bảng diễn tập trong tài nguyên `tpl-checklist-an-ninh`.

<figure class="visual">
<svg viewBox="0 0 720 200" role="img" aria-labelledby="m14-fig2-t m14-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m14-fig2-t">Sáu bước xử lý sự cố chia sẻ sai quyền</title>
  <desc id="m14-fig2-d">Sáu ô nối bằng mũi tên theo thứ tự: 1 phát hiện, ghi giờ và không xóa tệp; 2 ngăn chặn trong phạm vi quyền, thu hồi liên kết; 3 báo đầu mối và hiệu trưởng; 4 đánh giá ảnh hưởng và nghĩa vụ pháp lý, hiệu trưởng quyết định; 5 khắc phục, khôi phục phiên bản, rà tệp khác; 6 ghi nhận và rút kinh nghiệm.</desc>
  <style>.b{fill:#fff;stroke:#1f3a5f;stroke-width:2}.n{font:700 14px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.a{stroke:#334;stroke-width:2;marker-end:url(#m14-arr)}</style>
  <defs><marker id="m14-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <rect x="8" y="20" width="105" height="120" rx="8" class="b"/><text x="16" y="42" class="n">1 Phát hiện</text><text x="16" y="64" class="s">ghi giờ, nguồn</text><text x="16" y="82" class="s">chụp phần</text><text x="16" y="100" class="s">cài đặt chia sẻ</text><text x="16" y="118" class="s">không xóa tệp</text>
  <rect x="128" y="20" width="105" height="120" rx="8" class="b"/><text x="136" y="42" class="n">2 Ngăn chặn</text><text x="136" y="64" class="s">trong phạm vi</text><text x="136" y="82" class="s">quyền: thu hồi</text><text x="136" y="100" class="s">liên kết, hạ</text><text x="136" y="118" class="s">quyền, gỡ tin</text>
  <rect x="248" y="20" width="105" height="120" rx="8" class="b"/><text x="256" y="42" class="n">3 Báo đầu mối</text><text x="256" y="64" class="s">đầu mối bảo vệ</text><text x="256" y="82" class="s">dữ liệu và HT</text>
  <rect x="368" y="20" width="105" height="120" rx="8" class="b"/><text x="376" y="42" class="n">4 Đánh giá</text><text x="376" y="64" class="s">loại dữ liệu,</text><text x="376" y="82" class="s">số người, bị sửa?</text><text x="376" y="100" class="s">nghĩa vụ pháp lý</text><text x="376" y="118" class="s">HT quyết định</text>
  <rect x="488" y="20" width="105" height="120" rx="8" class="b"/><text x="496" y="42" class="n">5 Khắc phục</text><text x="496" y="64" class="s">khôi phục phiên</text><text x="496" y="82" class="s">bản, rà tệp khác</text><text x="496" y="100" class="s">cùng chủ sở hữu</text>
  <rect x="608" y="20" width="105" height="120" rx="8" class="b"/><text x="616" y="42" class="n">6 Rút kinh</text><text x="616" y="60" class="n">nghiệm</text><text x="616" y="82" class="s">phiếu sự cố,</text><text x="616" y="100" class="s">nguyên nhân gốc,</text><text x="616" y="118" class="s">giao việc</text>
  <line x1="113" y1="80" x2="126" y2="80" class="a"/><line x1="233" y1="80" x2="246" y2="80" class="a"/><line x1="353" y1="80" x2="366" y2="80" class="a"/><line x1="473" y1="80" x2="486" y2="80" class="a"/><line x1="593" y1="80" x2="606" y2="80" class="a"/>
  <text x="8" y="172" class="s">Không đảo thứ tự: chưa ngăn chặn thì chưa đánh giá; chưa đánh giá thì chưa thông báo ra ngoài.</text>
</svg>
<figcaption>Hình 2. Quy trình sự cố 6 bước áp vào tình huống TEP_03 (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

| # | Bước | Ai | Việc làm trong tình huống TEP_03 | Bằng chứng lưu |
|---|---|---|---|---|
| 1 | Phát hiện | GVCN 6A | Ghi 08:15, nguồn tin (phụ huynh báo), tên tệp | Ảnh chụp phần cài đặt chia sẻ |
| 2 | Ngăn chặn trong phạm vi quyền | GVCN 6A | Chuyển "Bị hạn chế", bỏ quyền chỉnh sửa; quản trị nhóm lớp gỡ tin chứa liên kết | Giờ thao tác |
| 3 | Báo đầu mối | GVCN 6A | Báo đầu mối bảo vệ dữ liệu và HT qua kênh nội bộ, không qua nhóm lớp | Tin báo có giờ |
| 4 | Đánh giá ảnh hưởng và nghĩa vụ pháp lý | Đầu mối + HT | Loại dữ liệu (ngày sinh, tên cha mẹ của học sinh), số học sinh trong danh sách, xem **Lịch sử phiên bản** để biết có bị sửa không; HT kết luận vi phạm có thể gây tổn hại hay không | Biên bản đánh giá |
| 5 | Khắc phục/khôi phục | Đầu mối | Khôi phục phiên bản trước nếu bị sửa; rà mọi tệp khác của GVCN 6A bằng bảng rà soát; thông báo gia đình liên quan theo quyết định HT | Bảng rà soát sau xử lý |
| 6 | Ghi nhận, rút kinh nghiệm | Đầu mối | Phiếu sự cố; nguyên nhân gốc: dùng liên kết chỉnh sửa công khai để thu thông tin; biện pháp: thu thông tin bằng biểu mẫu chỉ ghi vào bảng nội bộ | Phiếu sự cố đã duyệt |

Ở bước 4, nghĩa vụ thông báo: chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025; nội dung theo Điều 28, Mẫu 08 NĐ 356/2025). HT quyết định sau khi đánh giá; trong diễn tập, ghi chính xác giờ phát hiện và giờ từng bước để có căn cứ.

**Bước 8. Nháp kịch bản bằng AI (tùy chọn).** Dán bảng siêu dữ liệu (không có nội dung tệp, không đường liên kết thật) vào công cụ AI được phép với câu lệnh `p-m14`. Kiểm: bước 4 chỉ có đúng câu nghĩa vụ trên, không có thời hạn hay mức phạt nào khác.

**Bước 9. Duyệt và ban hành.** Đầu mối tổng hợp bảng rà soát sau xử lý, tỷ lệ MFA, nhật ký thử phục hồi, phiếu diễn tập; HT duyệt và đưa vào quy chế bảo vệ dữ liệu nội bộ. Chỉ định bộ phận, nhân sự bảo vệ dữ liệu theo Luật 91/2025 (Điều 33 khoản 2).

Khác biệt OneDrive/SharePoint: chọn tệp → **Quản lý quyền truy cập** → ở mục liên kết, chọn **Dừng chia sẻ** hoặc xóa liên kết "Bất kỳ ai"; thêm người cụ thể ở mục **Người**. Xác minh 2 bước bật trong trang bảo mật tài khoản Microsoft. Kiểm tra lại tên nút trên tài khoản của trường.

**SOP an ninh hằng học kỳ:**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Mỗi chủ sở hữu rà tệp có dữ liệu học sinh | GV, NV | Tổ trưởng | Tuần 2 mỗi học kỳ |
| 2 | Tổng hợp bảng rà soát, chấm, xếp ưu tiên | Đầu mối | PHT | Tuần 3 |
| 3 | Thu hồi ưu tiên 1 ngay, ưu tiên 2 trong ngày, ưu tiên 3 trong tuần | Chủ sở hữu | Đầu mối | Theo mức |
| 4 | Kiểm tỷ lệ MFA theo nhóm tài khoản | Đầu mối | HT | Tuần 3 |
| 5 | Thử phục hồi sao lưu | Kế toán/quản trị hệ thống | Đầu mối | Hằng tháng |
| 6 | Diễn tập sự cố trên bàn | Toàn bộ vai trò liên quan | HT | Mỗi học kỳ một lần |
| 7 | Duyệt báo cáo, cập nhật quy chế | Đầu mối | HT | Cuối học kỳ |

## 6. Thực hành có hướng dẫn

Phần A – Lab L06 (20 phút). Mở Lab L06, bấm **Nạp dữ liệu mẫu**. Lab điền sẵn một bài làm có câu sai cố ý:

1. Bấm **Kiểm tra phân loại**: kết quả "Đúng 5/10 (đã xếp 7/10)". Đọc phản hồi: "Danh sách lớp kèm ngày sinh và tên cha mẹ" bị xếp Công khai; "Ghi chú của GVCN về hoàn cảnh gia đình" bị xếp Nội bộ, đúng ra là Riêng tư – nhạy cảm. Sửa đến 10/10.
2. Bấm **Chấm quyền chia sẻ**: 2/4 đúng. "Dự thảo kế hoạch giáo dục nhà trường" báo Quá rộng; "Sổ theo dõi sức khỏe học sinh" báo Quá chặt vì nhân viên y tế cần chỉnh sửa. Sửa đến 4/4.
3. Bấm **Chấm các tin**: 1/5 đạt. Chọn đúng 3 tin lừa đảo (Tin 1, 2, 3), mỗi tin ít nhất 2 dấu hiệu; Tin 4, 5 là hợp lệ. Bấm **Mở liên kết trong thư (mô phỏng an toàn)** ở Tin 1 để thấy trang đăng nhập giả; không gõ mật khẩu thật.
4. Ở phần **Bốn nguyên tắc vàng**, đánh dấu những gì trường bạn đã thực hiện và kiểm chứng được. Bấm **Tải kết quả Markdown**.

Phần B – Rà 10 tệp giả (25 phút). Làm Bước 1–3 mục 5 với tệp `ds-ra-soat-chia-se`. Đối chiếu Hình 1. Sau đó tự sửa cột D, E, F theo hướng xử lý và chấm lại đến khi 10/10 ĐÚNG.

Phần C – Diễn tập (25 phút). Chia vai: GVCN 6A, quản trị nhóm lớp, đầu mối bảo vệ dữ liệu, HT. Chạy Bước 7. Dùng câu lệnh `p-m14` nếu muốn có bản nháp kịch bản; biến cần điền: *trường*, *nền tảng*, *tình huống*, *bảng tệp*.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):

> Rà soát chia sẻ 10 tệp giả lập: ĐÚNG 4/10, QUÁ RỘNG 5/10, QUÁ CHẶT 1/10. Ưu tiên 1 (đã thu hồi lúc 08:20): TEP_03, TEP_09. Ưu tiên 2 (trong ngày): TEP_04, TEP_07 chuyển về người cụ thể, quyền xem. Ưu tiên 3: TEP_02 chuyển trong tổ chức, quyền nhận xét; TEP_08 cấp chỉnh sửa cho người cập nhật. MFA email công vụ 30/42 = 71,4%. Thử phục hồi "Sổ điểm giả lập": 245/245 dòng, đạt. Diễn tập 6 bước hoàn thành; HT kết luận ở bước 4. Người duyệt: HT.

Checklist:

- [ ] Mọi tệp có dữ liệu cá nhân hoặc nhạy cảm chỉ chia sẻ người cụ thể.
- [ ] Không còn liên kết "Bất kỳ ai có liên kết" cho tệp không phải công khai.
- [ ] Tệp QUÁ CHẶT đã được cấp đúng quyền, bản sao riêng đã gom về.
- [ ] Tỷ lệ MFA ghi theo nhóm tài khoản, có mẫu số; không ghi mật khẩu, mã dự phòng.
- [ ] Có ít nhất một lần thử phục hồi đạt, ghi ngày và thời gian.
- [ ] Diễn tập đủ 6 bước đúng thứ tự, có giờ và bằng chứng.
- [ ] Câu về nghĩa vụ thông báo đúng nguyên văn căn cứ Luật 91/2025, NĐ 356/2025; không có thời hạn tự thêm.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Tệp mẫu 10 dòng | ĐÚNG 4, QUÁ RỘNG 5, QUÁ CHẶT 1 |
| 2 | TEP_03 | QUÁ RỘNG, ưu tiên 1 |
| 3 | TEP_07 (nhạy cảm, trong tổ chức) | QUÁ RỘNG, ưu tiên 2 |
| 4 | TEP_08 (quyền xem, cần chỉnh sửa) | QUÁ CHẶT, ưu tiên 3 |
| 5 | Sửa TEP_03 thành Người cụ thể – Người xem | ĐÚNG; QUÁ RỘNG còn 4; ưu tiên 1 còn TEP_09 |
| 6 | Gõ nhầm phạm vi "Trong to chuc" ở TEP_06 | Hạng 2 → QUÁ RỘNG (công thức nghi ngờ khi chữ lạ) |
| 7 | Bản phục hồi 240/245 dòng | Không đạt, báo đầu mối |
| 8 | Lab L06: nạp mẫu, chấm phân loại | "Đúng 5/10 (đã xếp 7/10)" |
| 9 | Bản nháp kịch bản có câu "phải báo Sở trong 24 giờ" | Loại bỏ: không có căn cứ trong kho văn bản |

Cách phát hiện sai nhanh: đếm số tệp có chữ "Bất kỳ ai" ở cột D và phân loại khác "Công khai"; con số này phải bằng 0 sau xử lý. Nếu thử phục hồi mà không so số dòng, bạn chưa biết bản sao có đủ.

## 8. Vận dụng sáng tạo

### Mầm non
Dữ liệu nhạy cảm nhất là sức khỏe, dị ứng, tiêm chủng và ảnh trẻ. Ma trận quyền tách rõ: nhân viên y tế sửa sổ sức khỏe; giáo viên lớp chỉ xem danh sách "trẻ cần lưu ý khi ăn" (không chi tiết bệnh); kế toán không xem. Ảnh trẻ trong thư mục chung để chế độ người cụ thể; ảnh chọn đăng trang trường cần sự đồng ý của cha mẹ theo Điều 24 Luật 91/2025. Diễn tập: ảnh lớp bị gửi nhầm vào nhóm công khai.

### Tiểu học
Rủi ro lớn là danh sách liên lạc phụ huynh bị lộ, kéo theo lừa đảo giả mạo "con cấp cứu" hay "nộp học phí gấp". Ngoài thu hồi liên kết, nhà trường thông báo trước cho phụ huynh kênh liên lạc chính thức và câu "nhà trường không yêu cầu chuyển tiền qua tin nhắn". Luyện Tin 3 của Lab L06 với tổ trưởng các khối.

### THCS
Học sinh bắt đầu tự tạo và chia sẻ tệp trong học tập. Giáo viên chủ nhiệm hướng dẫn học sinh không chia sẻ "chỉnh sửa công khai" bài nhóm có ảnh bạn bè. Khi học sinh chuyển trường: thu hồi quyền vào thư mục lớp, khóa tài khoản theo quy chế. Diễn tập: ảnh chụp màn hình nhóm lớp có nội dung bắt nạt bị lan ra; quy trình 6 bước kết hợp phối hợp GVCN – tư vấn – gia đình (xem bài M16).

### THPT
Ma trận quyền mở rộng cho hệ thống quản lý học sinh, LMS, văn phòng điện tử: tài khoản quản trị tách khỏi tài khoản dùng hằng ngày; ngân hàng câu hỏi, dữ liệu khảo thí và hồ sơ kế toán sao lưu 3-2-1, thử phục hồi trước mỗi đợt kiểm tra. Học bạ số phân quyền theo quy chế nội bộ (TT 70/2026, Điều 22 khoản 6).

Điều kiện khó khăn: không có quản trị viên CNTT thì mỗi chủ sở hữu tự rà tệp của mình theo bảng in, tổ trưởng kiểm ngẫu nhiên 3 tệp mỗi người. Không có ổ cứng ngoài thì tối thiểu có hai nơi lưu khác nhau và một bản xuất định kỳ cất ngoài phòng máy; ghi rõ là chưa đạt đủ 3-2-1. Không có mạng khi diễn tập: dùng thẻ giấy ghi 6 bước, các nhóm xếp thứ tự và đóng vai.

**Cảnh báo pháp lý:** nghĩa vụ thông báo: chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025; nội dung theo Điều 28, Mẫu 08 NĐ 356/2025). NĐ 13/2023 đã hết hiệu lực từ 01/01/2026, không dùng làm căn cứ. Danh mục dữ liệu nhạy cảm và yêu cầu phân quyền, giới hạn truy cập theo NĐ 356/2025 (Điều 4); dữ liệu trẻ em theo Luật 91/2025 (Điều 24); trường chỉ định bộ phận, nhân sự bảo vệ dữ liệu (Điều 33 khoản 2). Luật An ninh mạng 116/2025/QH15 có hiệu lực từ 01/7/2026; đọc văn bản khi cập nhật quy chế. Bài chỉ mô phỏng nhận diện lừa đảo, không thực hành tấn công. Các trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ/nhóm tài khoản, không xếp hạng cá nhân; lần rà đầu tiên là baseline): số tệp không công khai còn mở "Bất kỳ ai có liên kết"; tỷ lệ tệp ĐÚNG trên tổng tệp đã rà; tỷ lệ bật MFA theo nhóm tài khoản; số lần thử phục hồi đạt/tổng lần thử; thời gian từ phát hiện đến ngăn chặn trong diễn tập. Mục tiêu ví dụ: sau một học kỳ, không còn tệp cá nhân/nhạy cảm mở công khai và tài khoản quản trị bật MFA đầy đủ. Không hứa trước kết quả.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho đầu mối bảo vệ dữ liệu hướng dẫn tổ trưởng và nhân viên (mỗi người thao tác trên tài khoản của mình, người hướng dẫn không cầm máy):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: kể tình huống TEP_03 | "Nếu là GVCN, việc đầu tiên bạn làm là gì?" |
| 5–13 | Bản chất: phạm vi × quyền, ma trận Hình 1 | "Vì sao 'trong tổ chức' vẫn chưa đủ an toàn cho ghi chú tư vấn?" |
| 13–23 | Demo: thu hồi liên kết một tệp giả, mở bằng trình duyệt ẩn danh để kiểm | "Thu hồi khác xóa ở chỗ nào?" |
| 23–38 | Thực hành: mỗi người rà 5 tệp của mình theo bảng; bật xác minh 2 bước; xếp thẻ 6 bước | "Tệp nào của bạn là ưu tiên 1?" |
| 38–45 | Phản hồi: chốt hạn thu hồi, lịch thử phục hồi; đọc đúng câu nghĩa vụ thông báo | "Ai quyết định có phải thông báo? Căn cứ ở đâu?" |

Hoạt động đồng đẳng: hai người đổi máy, người này mở thử liên kết của người kia bằng trình duyệt ẩn danh; nếu mở được tệp không công khai thì cùng sửa. Hỗ trợ 1:1 cho người chưa từng bật xác minh 2 bước: ngồi cạnh, để họ tự bấm từng bước trên điện thoại của mình, người hỗ trợ không cầm điện thoại và không nhìn mã.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 4 câu hỏi có phản hồi. Minh chứng nộp vào **P4**: bảng rà soát trước/sau (dữ liệu giả), ma trận quyền theo vai trò, tỷ lệ MFA theo nhóm, một dòng nhật ký thử phục hồi, phiếu diễn tập 6 bước có giờ, tệp kết quả Lab L06.

Hành động tiếp theo: trong 7 ngày, mỗi tổ rà xong tệp ưu tiên 1 của mình; trong 30 ngày, đầu mối tổ chức một lần thử phục hồi thật và một buổi diễn tập trên bàn, báo cáo HT.
