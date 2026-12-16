---
id: ss-b4-quan-tri-du-lieu-an-toan
kind: session
title: "Buổi 4 – Quản trị dữ liệu và an toàn"
summary: Cán bộ quản lý đi qua vòng đời dữ liệu, kiểm tra dữ liệu học sinh giả lập theo bốn tiêu chí đúng – đủ – sạch – sống mà không ghi đè bản gốc, đặt dữ liệu vào kiến trúc SIS → hồ sơ/học bạ → LMS → tương tác, lập ma trận phân quyền theo đặc quyền tối thiểu và dự thảo quy chế bảo vệ dữ liệu cá nhân theo Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV, GV]
proficiency: co-ban
objectives:
  - Gọi đúng tên 5 giai đoạn vòng đời dữ liệu và chỉ ra người chịu trách nhiệm ở từng giai đoạn tại trường mình
  - Phát hiện đủ 7 lỗi trong tệp HS_DEMO, chỉ tự sửa khoảng trắng, đưa 5 lỗi còn lại vào danh sách xác minh và xuất log
  - Đặt 5 loại dữ liệu vào đúng lớp của kiến trúc 4 lớp và giải thích "nhập một lần, dùng nhiều nơi đúng quyền"
  - Lập ma trận phân quyền 4 vai trò theo đặc quyền tối thiểu, chấm đúng 4/4 tình huống chia sẻ trong Lab L06
  - Nhận diện đúng 5/5 tin trong Lab L06 và viết checklist xử lý sự cố 6 bước có nội dung thông báo đúng Điều 23 Luật 91/2025
prerequisites:
  - Đã làm P3 Buổi 3 (biết quy trình nào tạo ra dữ liệu)
  - Biết mở tệp CSV bằng bảng tính; có tài khoản công vụ để tự bật xác thực hai lớp (không dùng mật khẩu thật trong lab)
durationMinutes: 210
sourceTag: HIỆU CHỈNH
sessionId: b4
labIds: [L05, L06]
promptIds: [p-m13, p-m14, p-t02]
resourceIds: [ho-b4-hoc-vien, ho-b4-giang-vien, ds-hs-demo-loi, tpl-quy-tac-du-lieu-sach, ds-ra-soat-chia-se, tpl-checklist-an-ninh]
legalRefs:
  - id: luat91-2025
    article: Điều 3 nguyên tắc; Điều 23 khoản 1 thông báo chậm nhất 72 giờ; Điều 24 dữ liệu trẻ em; Điều 33 khoản 2 chỉ định bộ phận, nhân sự bảo vệ dữ liệu; Điều 37 khoản 2 điểm a thỏa thuận với bên xử lý
  - id: nd356-2025
    article: Điều 4 danh mục dữ liệu nhạy cảm, khoản 2 phân quyền giới hạn truy cập; Điều 28 và Mẫu 08 nội dung thông báo vi phạm; Điều 39 cơ quan chuyên trách thuộc Bộ Công an; Điều 42 khoản 2 NĐ 13/2023 hết hiệu lực
  - id: tt70-2026
    article: Điều 17 bảo mật; Điều 22 khoản 8 sửa sai sót trong 10 ngày làm việc
  - id: qd06-2022
    article: Đề án 06 – dữ liệu dân cư, định danh và xác thực điện tử (chỉ mô tả)
  - id: luat102-2016
    article: Điều 1 – trẻ em là người dưới 16 tuổi
  - id: tt42-2021
    article: Quy định về cơ sở dữ liệu giáo dục và đào tạo
keywords: [quản trị dữ liệu, đúng đủ sạch sống, làm sạch dữ liệu, trùng mã định danh, TRIM, data validation, SIS, học bạ số, LMS, nhập một lần dùng nhiều nơi, đề án 06, luật 91/2025, nghị định 356/2025, bảo vệ dữ liệu cá nhân, dữ liệu trẻ em, phân quyền, đặc quyền tối thiểu, 2FA, MFA, sao lưu 3-2-1, lừa đảo, phishing, ransomware, buổi 4]
assessment:
  rubric:
    - criterion: Làm sạch dữ liệu
      levels:
        - Sửa trực tiếp trên bản gốc hoặc xóa dòng trùng
        - Phát hiện được lỗi nhưng tự đoán giá trị thiếu
        - Giữ bản gốc, chỉ TRIM tự động, 5 lỗi còn lại vào danh sách xác minh, có log
        - Như mức 2, thêm quy tắc kiểm tra khi nhập để lỗi không lặp lại
    - criterion: Phân quyền
      levels:
        - Chia sẻ công khai hoặc mọi người cùng quyền sửa
        - Giới hạn trong trường nhưng quyền rộng hơn nhu cầu
        - Ma trận đủ vai trò theo đặc quyền tối thiểu; dữ liệu nhạy cảm chỉ người cụ thể
        - Như mức 2, có lịch rà quyền và thu hồi khi nghỉ việc, chuyển công tác
    - criterion: Căn cứ pháp lý
      levels:
        - Trích NĐ 13/2023 làm căn cứ hiện hành hoặc tự thêm thời hạn
        - Dùng Luật 91/2025 nhưng sai điều hoặc sai điều kiện 72 giờ
        - Trích đúng điều có trong kho; 72 giờ ghi đúng điều kiện và nơi nhận
        - Như mức 2, quy chế có người phụ trách bảo vệ dữ liệu và thỏa thuận với bên xử lý
    - criterion: An toàn thông tin
      levels:
        - Chưa có biện pháp
        - Có mật khẩu mạnh nhưng chưa có xác thực hai lớp hoặc sao lưu
        - Đủ 4 nguyên tắc; sao lưu 3-2-1 có lịch thử phục hồi
        - Như mức 2, có diễn tập sự cố 6 bước và ghi nhận rút kinh nghiệm
  questions:
    - q: Tệp HS_DEMO có hai dòng HS_DEMO_02 giống hệt nhau. Làm gì?
      options:
        - Xóa ngay một dòng cho gọn
        - Đánh dấu chờ xác minh, hỏi người nhập và đối chiếu hồ sơ, không tự xóa
        - Đổi mã một dòng thành HS_DEMO_09
      answer: 1
      explain: Dòng trùng có thể là nhập hai lần, nhưng cũng có thể là hai học sinh bị gán nhầm cùng mã. Xóa trước khi xác minh có thể làm mất một học sinh khỏi danh sách.
    - q: Căn cứ bảo vệ dữ liệu cá nhân hiện hành tại trường là gì?
      options:
        - NĐ 13/2023/NĐ-CP
        - Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP
        - Chỉ Luật An ninh mạng
      answer: 1
      explain: NĐ 13/2023 hết hiệu lực từ 01/01/2026 theo khoản 2 Điều 42 NĐ 356/2025. Luật 91/2025 và NĐ 356/2025 có hiệu lực từ 01/01/2026.
    - q: Khi nào phải thông báo vi phạm dữ liệu cá nhân chậm nhất 72 giờ, và gửi ai?
      options:
        - Mọi sự cố nhỏ, gửi Phòng GDĐT
        - Khi vi phạm có thể gây tổn hại; gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025)
        - Trong 24 giờ, gửi phụ huynh
      answer: 1
      explain: Điều 23 khoản 1 Luật 91/2025. Nội dung thông báo theo Điều 28 và Mẫu 08 NĐ 356/2025. Vẫn báo đầu mối nội bộ và cơ quan quản lý theo quy định hiện hành.
    - q: Tệp "Bảng điểm lớp 8A" trên Drive nên chia sẻ thế nào?
      options:
        - Bất kỳ ai có liên kết – Người xem
        - Trong tổ chức – Người chỉnh sửa
        - Người cụ thể – Người xem
      answer: 2
      explain: Theo đặc quyền tối thiểu, chỉ người cần dùng và chỉ quyền cần thiết. Bảng điểm gắn với từng học sinh không để ai có liên kết cũng mở được.
    - q: Sao lưu 3-2-1 nghĩa là gì?
      options:
        - 3 bản sao, trên 2 loại phương tiện, 1 bản ở ngoài trường; và phải thử phục hồi định kỳ
        - 3 người giữ mật khẩu, 2 máy chủ, 1 USB
        - Sao lưu 3 lần mỗi ngày
      answer: 0
      explain: Sao lưu chỉ có giá trị khi phục hồi được. Ghi lịch thử phục hồi và người kiểm.
    - q: Email "[KHẨN] xác thực CSDL ngành" từ tên miền edu-vn.top yêu cầu đăng nhập ngay. Dấu hiệu nào cho thấy lừa đảo?
      options:
        - Tên miền người gửi lạ, giục gấp, đòi thông tin đăng nhập, có liên kết lạ
        - Thư có tiêu đề tiếng Việt
        - Thư gửi trong giờ hành chính
      answer: 0
      explain: Đây là 4 dấu hiệu Lab L06 yêu cầu chỉ ra. Không bấm liên kết; báo đầu mối CNTT; xác minh qua kênh chính thức.
    - q: Trường muốn dùng phần mềm quản lý bán trú của một công ty, công ty sẽ nhận dữ liệu trẻ. Cần gì trước?
      options:
        - Chỉ cần công ty cam kết miệng
        - Thỏa thuận, hợp đồng xử lý dữ liệu với bên xử lý (Luật 91/2025, Điều 37 khoản 2 điểm a), phân quyền và thu thập tối thiểu
        - Không cần gì vì là dữ liệu trẻ mầm non
      answer: 1
      explain: Bên thứ ba nhận dữ liệu cá nhân phải có thỏa thuận, hợp đồng. Dữ liệu trẻ em còn có quy định riêng tại Điều 24.
    - q: Đề án 06 được dùng thế nào trong lab?
      options:
        - Truy vấn thử cơ sở dữ liệu dân cư thật bằng mã học sinh
        - Chỉ mô tả mục tiêu định danh và xác thực; lab dùng mã giả, không truy vấn dữ liệu dân cư thật
        - Nhập số định danh thật của học sinh để luyện tập
      answer: 1
      explain: Không tự tích hợp hay truy vấn cơ sở dữ liệu quốc gia; mọi thực hành dùng mã HS_DEMO.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn dữ liệu và an toàn thông tin
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (giả lập, THCS) chuẩn bị đồng bộ danh sách học sinh lên cơ sở dữ liệu ngành. Trong một tuần:

- Tệp danh sách 9 dòng của khối 8 có mã " HS_DEMO_01 " thừa khoảng trắng, HS_DEMO_02 xuất hiện hai lần, HS_DEMO_03 thiếu lớp, HS_DEMO_04 ghi ngày "2026-12-05", HS_DEMO_05 chuyên cần 105%. Nhân viên định "xóa dòng trùng, điền lớp đoán theo tên".
- GV A chia sẻ "Danh sách lớp kèm ngày sinh và tên cha mẹ" ở chế độ "Bất kỳ ai có liên kết", rồi dán liên kết vào nhóm phụ huynh.
- Kế toán nhận email "[KHẨN] Sở GD&ĐT yêu cầu xác thực CSDL ngành trước 17:00", gần bấm liên kết đăng nhập.
- Quy chế bảo vệ dữ liệu cũ của trường vẫn ghi căn cứ "NĐ 13/2023/NĐ-CP".

Hệ quả nếu làm sai: xóa nhầm một học sinh khỏi danh sách, đoán sai lớp làm học bạ lệch; dữ liệu cá nhân lan ra ngoài, rất khó thu hồi; mất tài khoản quản trị; quy chế dựa trên văn bản đã hết hiệu lực. Bài này dạy kiểm dữ liệu không phá bản gốc, phân quyền tối thiểu, nhận diện lừa đảo và dự thảo quy chế đúng căn cứ. Mọi dữ liệu là hư cấu; không dùng mã định danh thật.

## 2. Hiểu bản chất

**Vòng đời dữ liệu (5 giai đoạn).** Ẩn dụ: hồ sơ bệnh án ở trạm y tế. Ghi đúng khi tiếp nhận, cất đúng tủ, chỉ người có phận sự được xem, cập nhật khi tái khám, lưu hoặc hủy theo quy định.

| Giai đoạn | Việc ở trường | Người chịu trách nhiệm (ví dụ) |
|---|---|---|
| 1. Thu thập hợp pháp | Biểu mẫu nhập học, chỉ thu trường cần thiết, có mục đích rõ | HT duyệt biểu mẫu |
| 2. Lưu và kiểm tra | Một nguồn (SIS), kiểm tra định dạng khi nhập | Nhân viên phụ trách dữ liệu |
| 3. Sử dụng, chia sẻ | Phân quyền theo vị trí việc làm, có thỏa thuận với bên xử lý | PHT, HT |
| 4. Cập nhật | Chuyển trường, đổi lớp, sửa sai sót có log | GVCN đề nghị, người được giao sửa |
| 5. Lưu trữ, xóa | Theo quy định lưu trữ hiện hành (cần kiểm tra văn bản) | HT |

**Bốn tiêu chí đúng – đủ – sạch – sống:**

| Tiêu chí | Nghĩa | Lỗi trong tệp HS_DEMO | Cách kiểm |
|---|---|---|---|
| Đúng | Khớp hồ sơ gốc, đúng định dạng | HS_DEMO_04 ngày 2026-12-05 không phải DD/MM/YYYY; HS_DEMO_05 chuyên cần 105% | Quy tắc kiểm tra khi nhập (data validation) |
| Đủ | Có mọi trường bắt buộc | HS_DEMO_03 thiếu lớp | Lọc ô trống, COUNTBLANK |
| Sạch | Không trùng, không rác | HS_DEMO_02 hai dòng; " HS_DEMO_01 " thừa khoảng trắng | Đánh dấu trùng, TRIM |
| Sống | Được cập nhật, phản ánh hiện tại | HS_DEMO_07 trạng thái "Chuyển trường" nhưng còn trong danh sách lớp | Ngày cập nhật, quy trình chuyển đi/đến |

Phản ví dụ "làm sạch": dùng **Remove duplicates** xóa thẳng dòng trùng; điền lớp theo phỏng đoán; cắt 105 thành 100. Ví dụ đúng: chỉ tự TRIM; các lỗi khác vào danh sách "chờ xác minh" có người xử lý.

**Kiến trúc 4 lớp và "nhập một lần, dùng nhiều nơi đúng quyền":** (1) SIS – hệ thống quản lý thông tin học sinh, nguồn gốc; (2) hồ sơ, sổ điểm, học bạ số kế thừa từ SIS; (3) LMS – hệ thống quản lý học tập, nhận danh sách lớp; (4) cổng tương tác với phụ huynh. Dữ liệu chỉ nhập ở lớp 1; lớp trên đọc lại theo quyền. SMAS, VnEdu, MISA EMIS, eNetViet trong slide gốc là ví dụ phổ biến; bài này không giả định chúng đã kết nối với nhau.

**Đề án 06 (QĐ 06/QĐ-TTg)** về ứng dụng dữ liệu dân cư, định danh và xác thực điện tử. Bài chỉ mô tả mục tiêu: mỗi người học được định danh duy nhất. Trường đối soát qua hệ thống ngành được cấp quyền theo hướng dẫn hiện hành; lab **không** truy vấn cơ sở dữ liệu dân cư thật. TT 42/2021/TT-BGDĐT quy định về cơ sở dữ liệu GDĐT (cần kiểm tra văn bản sửa đổi).

**Bảo vệ dữ liệu cá nhân (HIỆU CHỈNH căn cứ).** NĐ 13/2023/NĐ-CP **đã hết hiệu lực** từ 01/01/2026 (khoản 2 Điều 42 NĐ 356/2025). Căn cứ hiện hành là Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP:

| Nội dung | Căn cứ | Áp dụng ở trường |
|---|---|---|
| Nguyên tắc | Luật 91, Điều 3 | Thu thập, xử lý đúng phạm vi, mục đích |
| Dữ liệu nhạy cảm | NĐ 356, Điều 4; khoản 2 về phân quyền giới hạn truy cập | Đối chiếu từng loại (sức khỏe, sinh trắc học…) với danh mục tại Điều 4; giới hạn người truy cập |
| Dữ liệu trẻ em | Luật 91, Điều 24; Luật Trẻ em Điều 1 (trẻ em dưới 16 tuổi) | Công bố thông tin riêng tư của trẻ từ đủ 07 tuổi cần trẻ và người đại diện đồng ý |
| Người phụ trách | Luật 91, Điều 33 khoản 2 | Chỉ định bộ phận, nhân sự bảo vệ dữ liệu |
| Bên xử lý | Luật 91, Điều 37 khoản 2 điểm a | Thỏa thuận, hợp đồng với nhà cung cấp phần mềm |
| Thông báo vi phạm | Luật 91, Điều 23 khoản 1; NĐ 356 Điều 28, Mẫu 08, Điều 39 | Chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an |

**Bốn kịch bản tấn công** (chỉ nhận diện, không thực hành tấn công): giả mạo (phishing) qua email, tin nhắn mạo danh cơ quan; mã độc tống tiền (ransomware) qua phần mềm bẻ khóa, USB lạ; chiếm kênh truyền thông (Fanpage, nhóm Zalo); tệp chia sẻ công khai bị lộ. **Bốn nguyên tắc vàng:** xác thực nhiều lớp (MFA/2FA); đặc quyền tối thiểu; sao lưu 3-2-1 và thử phục hồi; tách Wi-Fi nội bộ với Wi-Fi khách, học sinh. Luật An ninh mạng 116/2025/QH15 có hiệu lực từ 01/07/2026; nghĩa vụ cụ thể cần kiểm tra văn bản.

| Dễ nhầm | Nghĩa |
|---|---|
| Ẩn danh và mã hóa tên | Đổi tên thành HS01 chưa chắc ẩn danh nếu còn ngày sinh, lớp để suy ngược |
| Nội bộ và công khai | "Trong tổ chức" vẫn là hàng trăm người; dữ liệu nhạy cảm cần "người cụ thể" |
| Sao lưu và đồng bộ | Đồng bộ đám mây xóa theo khi bản gốc bị mã hóa; sao lưu là bản tách rời |

## 3. Quan sát trực quan

Quan sát Hình 1: dữ liệu học sinh chỉ được nhập ở lớp nào, và mỗi lớp trên đọc lại dữ liệu theo quyền của ai.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="ssb4-fig1-t ssb4-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ssb4-fig1-t">Kiến trúc 4 lớp: nhập một lần, dùng nhiều nơi đúng quyền</title>
  <desc id="ssb4-fig1-d">Bốn tầng xếp chồng từ dưới lên. Lớp 1 SIS – hệ thống quản lý thông tin học sinh, nguồn gốc, chỉ nơi này được nhập và sửa, người sửa là nhân viên dữ liệu được giao. Lớp 2 hồ sơ, sổ điểm, học bạ số, kế thừa từ lớp 1, GV nhập điểm và nhận xét, ký số đúng thẩm quyền. Lớp 3 LMS nhận danh sách lớp, GV và học sinh của lớp đó. Lớp 4 cổng tương tác phụ huynh, chỉ xem thông tin của con mình. Mũi tên đi lên từ lớp 1 ghi "đọc lại, không nhập lại". Bên phải ghi đặc quyền tối thiểu cho từng lớp.</desc>
  <style>.l{fill:#fff;stroke:#1f3a5f;stroke-width:2}.k{fill:#e6f4f1;stroke:#0f766e;stroke-width:3}.h{font:700 14px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#223}.a{stroke:#0f766e;stroke-width:3;marker-end:url(#ssb4a)}</style>
  <defs><marker id="ssb4a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0f766e"/></marker></defs>
  <rect x="80" y="10" width="440" height="56" rx="8" class="l"/><text x="94" y="34" class="h">Lớp 4 · Cổng tương tác phụ huynh</text><text x="94" y="54" class="t">Thông báo, kết quả của con mình, phản hồi hai chiều</text>
  <rect x="80" y="76" width="440" height="56" rx="8" class="l"/><text x="94" y="100" class="h">Lớp 3 · LMS – hệ thống quản lý học tập</text><text x="94" y="120" class="t">Nhận danh sách lớp; bài tập, học liệu</text>
  <rect x="80" y="142" width="440" height="56" rx="8" class="l"/><text x="94" y="166" class="h">Lớp 2 · Hồ sơ, sổ điểm, học bạ số</text><text x="94" y="186" class="t">Kế thừa từ lớp 1; nhập điểm, nhận xét; ký số đúng thẩm quyền</text>
  <rect x="80" y="208" width="440" height="60" rx="8" class="k"/><text x="94" y="232" class="h">Lớp 1 · SIS – nguồn gốc duy nhất</text><text x="94" y="252" class="t">CHỈ NHẬP, SỬA Ở ĐÂY · có kiểm tra định dạng · có log</text>
  <line x1="40" y1="262" x2="40" y2="20" class="a"/><text x="10" y="286" class="t">Đọc lại, không nhập lại</text>
  <text x="540" y="38" class="t">Phụ huynh: chỉ con mình</text>
  <text x="540" y="104" class="t">GV, học sinh của lớp</text>
  <text x="540" y="170" class="t">GV bộ môn, GVCN, HT ký</text>
  <text x="540" y="236" class="t">Nhân viên dữ liệu được giao</text>
  <text x="540" y="286" class="t">Cột phải: đặc quyền tối thiểu</text>
</svg>
<figcaption>Hình 1. Kiến trúc 4 lớp và quyền truy cập từng lớp (minh họa nguyên bản, không mô tả một phần mềm cụ thể).</figcaption>
</figure>

Quan sát Hình 2: quy trình xử lý sự cố 6 bước. Tìm vị trí của việc "đánh giá nghĩa vụ thông báo 72 giờ".

<figure class="visual">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="ssb4-fig2-t ssb4-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ssb4-fig2-t">Sáu bước xử lý sự cố dữ liệu</title>
  <desc id="ssb4-fig2-d">Sáu khối nối tiếp: 1 phát hiện; 2 ngăn chặn trong phạm vi quyền, ví dụ tắt liên kết công khai; 3 báo đầu mối; 4 đánh giá ảnh hưởng và nghĩa vụ pháp lý, ghi chú: nếu vi phạm có thể gây tổn hại thì thông báo chậm nhất 72 giờ cho cơ quan chuyên trách thuộc Bộ Công an theo Điều 23 Luật 91/2025; 5 khắc phục, khôi phục từ bản sao lưu; 6 ghi nhận, rút kinh nghiệm.</desc>
  <style>.b{fill:#fff;stroke:#1f3a5f;stroke-width:2}.k{fill:#fff4d6;stroke:#8a5a00;stroke-width:3}.h{font:700 13px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#223}</style>
  <rect x="10" y="10" width="115" height="70" rx="8" class="b"/><text x="18" y="34" class="h">1 Phát hiện</text><text x="18" y="54" class="t">ai thấy, lúc nào</text>
  <rect x="135" y="10" width="115" height="70" rx="8" class="b"/><text x="143" y="34" class="h">2 Ngăn chặn</text><text x="143" y="54" class="t">tắt liên kết,</text><text x="143" y="70" class="t">đổi mật khẩu</text>
  <rect x="260" y="10" width="115" height="70" rx="8" class="b"/><text x="268" y="34" class="h">3 Báo đầu mối</text><text x="268" y="54" class="t">người phụ trách</text><text x="268" y="70" class="t">bảo vệ dữ liệu</text>
  <rect x="385" y="10" width="115" height="70" rx="8" class="k"/><text x="393" y="34" class="h">4 Đánh giá</text><text x="393" y="54" class="t">ảnh hưởng và</text><text x="393" y="70" class="t">nghĩa vụ pháp lý</text>
  <rect x="510" y="10" width="115" height="70" rx="8" class="b"/><text x="518" y="34" class="h">5 Khắc phục</text><text x="518" y="54" class="t">khôi phục từ</text><text x="518" y="70" class="t">bản sao lưu</text>
  <rect x="635" y="10" width="115" height="70" rx="8" class="b"/><text x="643" y="34" class="h">6 Ghi nhận</text><text x="643" y="54" class="t">rút kinh nghiệm</text>
  <text x="10" y="112" class="t">Bước 4 (viền đậm): nếu vi phạm có thể gây tổn hại, thông báo chậm nhất 72 giờ cho cơ quan chuyên trách</text>
  <text x="10" y="130" class="t">bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025); nội dung theo Điều 28, Mẫu 08 NĐ 356/2025.</text>
  <text x="10" y="156" class="t">Các bước đánh số; không cần phân biệt màu để đọc thứ tự.</text>
</svg>
<figcaption>Hình 2. Sáu bước xử lý sự cố dữ liệu (minh họa nguyên bản).</figcaption>
</figure>

Tệp mẫu của Lab L05 (`ds-hs-demo-loi`, dữ liệu giả lập): 9 dòng, 8 mã HS_DEMO_01–08. Lab phát hiện 7 lỗi: 2 ô khoảng trắng thừa (tự sửa được) và 5 lỗi cần xác minh (2 dòng trùng HS_DEMO_02, thiếu lớp HS_DEMO_03, ngày sai HS_DEMO_04, chuyên cần 105 của HS_DEMO_05). Quan sát: sau khi TRIM, số dòng vẫn là 9.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: bảng tính + quy tắc kiểm tra | TRIM, đánh dấu trùng, lọc trống, kiểm định dạng ngày, data validation | Có trong bảng tính | Phải tự viết công thức | **Mặc định** |
| Lab L05 | Phát hiện lỗi, xem trước, áp dụng TRIM, hoàn tác, log, xuất CSV ngoại lệ | Chạy trên trình duyệt, dữ liệu không gửi đi | Chỉ tệp CSV nhỏ | Luyện quy trình làm sạch an toàn |
| Lab L06 | Phân loại dữ liệu, quyền Drive, nhận diện lừa đảo | Chạy trên trình duyệt | Mô phỏng | Tập huấn đội ngũ |
| AI chat | Viết công thức kiểm tra (p-t02), phân loại lỗi đối soát (p-m13), rà quyền chia sẻ và kịch bản diễn tập (p-m14) | Tùy dịch vụ | **Không dán dữ liệu học sinh thật**; chỉ mô tả cột hoặc dữ liệu giả | Khi cần công thức hoặc khung văn bản |
| AI Agent | Chạy kiểm tra trên tệp giả, đề xuất thay đổi dạng diff | Môi trường được phép | Không tự sửa SIS, học bạ; không tự xóa | Có người duyệt từng thay đổi |
| Nền tảng sẵn có (SIS, hệ thống ngành, quản trị tài khoản) | Kiểm tra trùng, phân quyền, bật xác thực hai lớp | Theo hệ thống được cấp | Không tự tích hợp cơ sở dữ liệu quốc gia | Dữ liệu thật, đúng quyền |

## 5. Cầm tay chỉ việc

Lab L05, L06 chạy trong trình duyệt; tên nút theo lab. Bảng tính, Google Drive, cài đặt xác thực hai lớp: chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Giữ bản gốc.** Tải `ds-hs-demo-loi`. Tạo bản sao tên `..._lam_viec`; bản gốc đặt chỉ đọc.
- Lỗi thường gặp: sửa thẳng trên tệp gốc. Cách sửa: luôn làm trên bản sao; Lab L05 hiển thị bản gốc song song, không đổi.

**Bước 2. Nạp vào Lab L05.** Bấm **Nạp dữ liệu mẫu** (hoặc dán CSV, **Đọc dữ liệu**). Lab báo "9 dòng, phát hiện 7 lỗi".
- Kết quả: bảng **Lỗi phát hiện trên bản làm việc** với nhãn "✎ Tự sửa" hoặc "⚠ Cần xác minh".

**Bước 3. Áp dụng TRIM có người xử lý.** Nhập **Người xử lý** (ví dụ PHT_DEMO). Ở **Xem trước thay đổi**, tích 2 ô khoảng trắng, bấm **Áp dụng thay đổi đã chọn**.
- Lỗi thường gặp: quên nhập người xử lý; lab không áp dụng và nhắc. Thử **Hoàn tác bước gần nhất**: log ghi cả lần áp dụng và hoàn tác.
- Trên bảng tính: cột mới `=TRIM(A2)`, rồi dán giá trị.

**Bước 4. Không tự xóa trùng.** HS_DEMO_02 ở dòng 3 và 4: giữ cả hai, trạng thái "⏳ Chờ xác minh". Trên bảng tính, cột kiểm tra `=IF(COUNTIF(A:A;A2)>1;"TRÙNG – xác minh";"")`. Dấu `;` khi bảng tính đặt ngôn ngữ Việt Nam; báo lỗi thì đổi sang `,`.

**Bước 5. Đưa lỗi khác vào danh sách xác minh.** Thiếu lớp, ngày sai, chuyên cần ngoài 0–100: không đoán, không cắt về 100. Ghi người cần hỏi (GVCN), hạn. Bấm **Xuất CSV ngoại lệ** và **Xuất log thay đổi**.
- Với học bạ số đã khóa, sửa sai sót theo quy trình tại TT 70/2026 Điều 22 khoản 8 (sửa trong 10 ngày làm việc) và quy chế nội bộ.

**Bước 6. Chặn lỗi từ đầu.** Trên bảng tính công vụ, đặt **Xác thực dữ liệu** (data validation): cột ngày chỉ nhận ngày hợp lệ; chuyên cần chỉ nhận số 0–100; lớp chọn từ danh sách. Câu lệnh p-t02 giúp viết công thức; chỉ mô tả cột, không dán dữ liệu.

**Bước 7. Lab L06, Phần 1: phân loại 10 loại dữ liệu.** Đặt vào **Công khai**, **Nội bộ theo phân quyền**, **Riêng tư – nhạy cảm**. Bấm **Kiểm tra phân loại**.
- Kết quả đúng: 2 công khai (thông báo tuyển sinh đã duyệt, thực đơn), 3 nội bộ (bảng điểm 8A, danh sách lớp kèm ngày sinh và tên cha mẹ, biên bản họp tổ), 5 riêng tư – nhạy cảm (hồ sơ sức khỏe, dị ứng; ghi chú hoàn cảnh gia đình; ảnh thẻ căn cước phụ huynh; vân tay, khuôn mặt; vị trí xe đưa đón).

**Bước 8. Lab L06, Phần 2: quyền chia sẻ Drive.** Chọn phạm vi và quyền cho 4 tình huống, bấm **Chấm quyền chia sẻ**. Lab báo "Quá rộng" hoặc "Quá chặt" theo đặc quyền tối thiểu.
- Đáp án: lịch họp phụ huynh – Bất kỳ ai có liên kết, Người xem; dự thảo kế hoạch giáo dục – Trong tổ chức, Người nhận xét; bảng điểm 8A – Người cụ thể, Người xem; sổ theo dõi sức khỏe – Người cụ thể, Người chỉnh sửa (y tế).

**Bước 9. Lab L06, Phần 3: nhận diện lừa đảo.** Với 5 tin, chọn Lừa đảo/Hợp lệ và tích dấu hiệu, bấm **Chấm các tin**. Tin 1, 2, 3 là lừa đảo; tin 4, 5 hợp lệ. Nút "Mở liên kết trong thư (mô phỏng an toàn)" mở trang đăng nhập giả: **không gõ mật khẩu thật**; lab không đọc, không lưu ký tự và hiện cảnh báo bẫy.

**Bước 10. Bật xác thực hai lớp trên tài khoản công vụ.** Vào phần cài đặt bảo mật tài khoản, bật xác thực 2 bước bằng ứng dụng xác thực; lưu mã dự phòng ở nơi an toàn. Làm trên thiết bị của chính mình, giảng viên không thao tác hộ, không ai nhìn mật khẩu.

**Bước 11. Lập ma trận phân quyền và dự thảo quy chế.** Ma trận: hàng là loại dữ liệu, cột là vai trò (BGH, y tế, kế toán, GV), ô ghi Xem/Sửa/Không. Quy chế dự thảo 8 mục: phạm vi; căn cứ (Luật 91/2025, NĐ 356/2025); phân loại dữ liệu; người phụ trách bảo vệ dữ liệu; phân quyền và thu hồi; bên xử lý và thỏa thuận; sao lưu 3-2-1 và thử phục hồi; xử lý sự cố 6 bước. Dùng mẫu `tpl-checklist-an-ninh`. Nộp P4.

## 6. Thực hành có hướng dẫn

Hai phần (45 phút làm sạch, 45 phút an toàn). Đầu vào: Lab L05, Lab L06, `ds-hs-demo-loi`, `ds-ra-soat-chia-se` (10 tệp giả cần rà quyền), bộ quy tắc `tpl-quy-tac-du-lieu-sach`, checklist `tpl-checklist-an-ninh`, phiếu nhiệm vụ `ho-b4-hoc-vien`.

1. Làm sạch tệp HS_DEMO theo Bước 1–6; nộp CSV đã sạch, CSV ngoại lệ, log.
2. Lập danh mục hồ sơ điện tử của cấp mình; cột "quy định cho phép thay sổ giấy chưa" ghi "đã kiểm tra văn bản…" hoặc "cần kiểm tra".
3. Rà 10 tệp trong `ds-ra-soat-chia-se`: đánh dấu ĐÚNG, QUÁ RỘNG, QUÁ CHẶT.
4. (Tùy chọn, có AI) Câu lệnh p-m14 với bảng tệp giả; biến: trường, nền tảng, tình huống, bảng tệp. Câu lệnh p-m13 cho bảng đối soát giả; biến: trường, hệ thống, ngày đối soát, danh mục lớp, ngưỡng ngày, bảng đối soát. Kiểm tra AI không đề xuất xóa dòng.
5. Làm Lab L06, bật xác thực hai lớp, hoàn thiện ma trận quyền và quy chế theo cấp (mục 8).

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (trích log và quy chế):

> Log: 15/12 09:12, PHT_DEMO, dòng 2, cột id, " HS_DEMO_01 " → "HS_DEMO_01" (TRIM). Ngoại lệ: HS_DEMO_02 dòng 3–4 trùng, chờ GVCN 8A xác minh trước 18/12; HS_DEMO_03 thiếu lớp; HS_DEMO_04 ngày sai định dạng; HS_DEMO_05 chuyên cần 105. Quy chế, mục Sự cố: "Khi vi phạm dữ liệu cá nhân có thể gây tổn hại, người phụ trách bảo vệ dữ liệu trình HT thông báo chậm nhất 72 giờ cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025), nội dung theo Mẫu 08 NĐ 356/2025."

Checklist P4:

- [ ] Bản gốc không đổi; có bản làm việc, CSV sạch, CSV ngoại lệ, log.
- [ ] Không xóa dòng trùng, không đoán giá trị, không cắt số về ngưỡng.
- [ ] Có quy tắc kiểm tra khi nhập cho ngày, chuyên cần, lớp.
- [ ] Ma trận quyền theo đặc quyền tối thiểu; dữ liệu nhạy cảm chỉ người cụ thể.
- [ ] Quy chế dùng Luật 91/2025, NĐ 356/2025; không trích NĐ 13/2023 làm căn cứ.
- [ ] Mốc 72 giờ ghi đúng điều kiện (có thể gây tổn hại) và nơi nhận.
- [ ] Có người phụ trách bảo vệ dữ liệu, thỏa thuận với bên xử lý, sao lưu 3-2-1 có lịch thử phục hồi.
- [ ] Không có mã định danh, số điện thoại, mật khẩu thật.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Lab L05, nạp mẫu | 9 dòng, 7 lỗi: 2 tự sửa, 5 cần xác minh |
| 2 | Áp dụng TRIM | Còn 0 lỗi tự sửa, 5 cần xác minh, vẫn 9 dòng |
| 3 | Áp dụng khi chưa nhập người xử lý | Bị từ chối |
| 4 | Hoàn tác | Log ghi cả áp dụng và hoàn tác |
| 5 | Lab L06, bảng điểm 8A chọn "Bất kỳ ai – Người chỉnh sửa" | Báo quá rộng |
| 6 | Lab L06, tin 4 (lịch họp hội đồng) chọn Lừa đảo | Báo cảnh giác quá mức |
| 7 | Quy chế ghi "báo trong 24 giờ cho Phòng GDĐT theo luật" | Sai: không đúng Điều 23 Luật 91/2025 |

Cách phát hiện sai nhanh: nếu số dòng sau làm sạch ít hơn số dòng gốc mà không có biên bản xác minh, đã có dòng bị xóa sai.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: máy văn phòng bị mã độc tống tiền khóa thư mục kế toán. Ngắt mạng máy đó, không trả tiền chuộc, báo đầu mối, đánh giá có dữ liệu cá nhân bị lộ không, khôi phục từ bản sao ngoài trường, ghi nhận. Trường không có NAS: dùng ổ cứng rời cất tủ khóa + bản đám mây của tài khoản trường; vẫn thử phục hồi mỗi học kỳ.

### Mầm non
Làm sạch danh sách trẻ giả lập (mã, nhóm lớp, dị ứng thực phẩm, lịch tiêm chủng); dữ liệu sức khỏe chỉ y tế và GV lớp được xem. Ma trận quyền BGH, y tế, kế toán, GVMN. Quy định hình ảnh trẻ: phiếu đồng ý của cha mẹ (người đại diện) trước khi đăng Fanpage/Zalo (Luật 91/2025, Điều 24); ảnh không thấy rõ mặt trẻ khi chưa có đồng ý.

### Tiểu học
Chuẩn hóa mã giả, danh mục hồ sơ điện tử theo đúng thẩm quyền (học bạ số ký theo TT 70/2026). Quy định bảo mật danh sách số điện thoại phụ huynh: không dán vào nhóm; quy trình xác minh khi phụ huynh nhận tin "con cấp cứu, chuyển tiền gấp" hoặc "đóng học phí qua tài khoản lạ": gọi lại số trường, không chuyển tiền theo tin nhắn.

### THCS
Mô phỏng chuyển đi/chuyển đến: HS_DEMO_07 "Chuyển trường" phải ra khỏi danh sách lớp đang học, giữ lịch sử, không xóa. Khóa học bạ số và sửa sai sót theo TT 70/2026 Điều 22 khoản 8. Quy trình phối hợp GVCN – tổ tư vấn – gia đình phòng bắt nạt trực tuyến; khi cần, hướng dẫn gia đình liên hệ Tổng đài 111. Không chẩn đoán tâm lý; chuyển người có chuyên môn.

### THPT
Chuẩn hóa dữ liệu định danh giả của học sinh lớp 12 phục vụ đăng ký thi tốt nghiệp: đối soát qua hệ thống ngành được cấp quyền, không tự truy vấn dữ liệu dân cư. Ma trận đặc quyền tối thiểu trên SIS, LMS, eOffice, Fanpage; sao lưu 3-2-1 cho dữ liệu khảo thí và kế toán, có biên bản thử phục hồi.

**Cảnh báo pháp lý:** NĐ 13/2023/NĐ-CP đã hết hiệu lực từ 01/01/2026 (Điều 42 khoản 2 NĐ 356/2025). Thông báo vi phạm: chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025). Dữ liệu nhạy cảm đối chiếu Điều 4 NĐ 356/2025; dữ liệu trẻ em theo Điều 24 Luật 91/2025. Không yêu cầu thay thế hoàn toàn sổ giấy khi chưa rà quy định từng loại hồ sơ. Các trích dẫn chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (theo trường/bộ phận, có baseline): số lỗi dữ liệu phát hiện trước khi đồng bộ; số tệp chia sẻ "bất kỳ ai có liên kết" chứa dữ liệu cá nhân (mục tiêu 0); tỷ lệ tài khoản quản trị đã bật xác thực hai lớp; số lần thử phục hồi thành công mỗi học kỳ; thời gian từ phát hiện đến ngăn chặn sự cố diễn tập. Không xếp hạng cá nhân.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT tập huấn lại nhân viên, GVCN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu Hình 1; mỗi người nói mình nhập dữ liệu ở lớp nào | "Vì sao không nhập lại ở LMS?" |
| 5–20 | Lab L05: nạp mẫu, TRIM, đưa 5 lỗi vào danh sách xác minh | "Vì sao không xóa dòng trùng?" |
| 20–30 | Lab L06 Phần 1–2 theo cặp | "Trong tổ chức có đủ an toàn cho hồ sơ sức khỏe không?" |
| 30–38 | Lab L06 Phần 3; mỗi người tự bật xác thực hai lớp | "Dấu hiệu nào ở tin 3?" |
| 38–45 | Diễn tập sự cố: liên kết công khai bị lộ, đi 6 bước Hình 2 | "Khi nào phải thông báo 72 giờ, gửi ai?" |

Hoạt động đồng đẳng: hai người đổi máy, rà quyền chia sẻ 5 tệp của nhau theo checklist. Hỗ trợ 1:1: người kèm ngồi cạnh khi bật xác thực hai lớp, không cầm máy hộ, không nhìn mật khẩu.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0–3) và làm 8 câu hỏi trước, sau buổi. Minh chứng nộp vào **P4**: CSV trước/sau, CSV ngoại lệ, log thay đổi, ma trận phân quyền, dự thảo quy chế bảo vệ dữ liệu, checklist xử lý sự cố 6 bước, kết quả Lab L06 (Markdown). Sản phẩm trích NĐ 13/2023 làm căn cứ hoặc ghi sai điều kiện 72 giờ phải sửa trước khi được chấp nhận.

Hành động tiếp theo: trong 30 ngày, rà quyền chia sẻ toàn bộ thư mục có dữ liệu học sinh, bật xác thực hai lớp cho mọi tài khoản quản trị, thử phục hồi một bản sao lưu, chỉ định người phụ trách bảo vệ dữ liệu. Buổi 5 dùng các quy tắc dữ liệu này khi đưa văn bản vào công cụ AI.
