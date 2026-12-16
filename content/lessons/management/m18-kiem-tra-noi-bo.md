---
id: pb-m18-kiem-tra-noi-bo
kind: playbook
code: M18
title: Kiểm tra nội bộ bằng bảng liên kết minh chứng
summary: Mỗi đợt kiểm tra nội bộ, tổ chuyên môn mất nhiều buổi in, chụp, gom hồ sơ vào cặp; ban kiểm tra lại không biết bản nào là gốc. Bài này thay bằng kế hoạch có tiêu chí rõ, checklist minh chứng tự nhiên, một bảng liên kết tới bản gốc trên hệ thống, phiếu phản hồi riêng từng tổ và bảng theo dõi khắc phục.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM]
proficiency: co-ban
objectives:
  - Lập kế hoạch đợt kiểm tra nội bộ có tiêu chí, minh chứng chấp nhận và không chấp nhận cho từng tiêu chí
  - Dùng bảng liên kết minh chứng trỏ tới bản gốc trên hệ thống thay cho ảnh chụp, bản in làm lại
  - Tính tỷ lệ đạt trên số đã kiểm tra, tách riêng minh chứng thiếu và minh chứng chưa kiểm tra
  - Viết phiếu phản hồi riêng cho từng tổ có việc khắc phục, hạn, người làm và theo dõi đến khi xong
prerequisites:
  - Có tài khoản Google Workspace hoặc Microsoft 365 công vụ, biết chia sẻ tệp ở quyền chỉ xem
  - Nhà trường đã có thư mục lưu hồ sơ tổ trên hệ thống (Drive, OneDrive, eOffice hoặc LMS)
  - Biết lọc và đếm trong bảng tính
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L01, L03]
promptIds: [p-m18]
resourceIds: [ds-m18-lien-ket-minh-chung, tpl-m18-kiem-tra-noi-bo]
legalRefs:
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu; Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, có kiểm soát
  - id: tt70-2026
    article: Điều 22 khoản 6 – quy chế nội bộ phân quyền; khoản 8 – sửa sai sót trong 10 ngày làm việc
  - id: tt89-2026
    article: Điều 21 – nhà trường coi, chấm, chịu trách nhiệm
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: ct37-2026
    article: Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng
keywords: [kiểm tra nội bộ, minh chứng, checklist, hồ sơ điện tử, hồ sơ tổ chuyên môn, bảng minh chứng, kiểm tra hồ sơ, phản hồi kiểm tra, khắc phục]
assessment:
  rubric:
    - criterion: Kế hoạch và tiêu chí
      levels:
        - Chưa có kế hoạch, kiểm tra theo trí nhớ người kiểm tra
        - Có kế hoạch nhưng tiêu chí chung chung, không nói minh chứng nào được chấp nhận
        - Có kế hoạch được duyệt; mỗi tiêu chí có minh chứng chấp nhận, không chấp nhận và nơi lưu gốc
        - Như mức 2, có lịch kiểm tra bổ sung và người kiểm tra không kiểm tra tổ mình
    - criterion: Minh chứng tự nhiên
      levels:
        - Yêu cầu tổ in, chụp, làm lại hồ sơ cho đợt kiểm tra
        - Có liên kết nhưng trộn ảnh chụp, tệp tạo sau ngày công bố mà không đánh dấu
        - Liên kết tới bản gốc ở quyền chỉ xem; ảnh chụp tạo sau ngày công bố được đánh dấu cần xác minh
        - Như mức 2, có số đo minh chứng phải tạo mới giảm qua các đợt
    - criterion: Tính đúng
      levels:
        - Không có số tổng hợp
        - Có tỷ lệ nhưng coi chưa kiểm tra là không đạt hoặc không ghi mẫu số
        - Tỷ lệ hoàn thành kiểm tra và tỷ lệ đạt đúng, ghi mẫu số, tách thiếu với chưa kiểm tra
        - Như mức 2, có cột cờ tự động và giải thích được từng cờ
    - criterion: Phản hồi và khắc phục
      levels:
        - Không có phản hồi hoặc phản hồi công khai so sánh các tổ
        - Có phản hồi chung nhưng không có việc cụ thể, hạn, người làm
        - Phiếu riêng từng tổ có mã minh chứng, việc, hạn, người làm; có ý kiến của tổ
        - Như mức 2, có bảng theo dõi đến khi xong và kiểm tra lại có ghi tên người kiểm tra
  questions:
    - q: Đợt kiểm tra có 20 minh chứng, Đạt 13, Cần bổ sung 2, Thiếu 2, Chưa kiểm tra 3. Báo cáo tỷ lệ đạt thế nào là đúng?
      options:
        - "13/17 = 76,5% trên 17 minh chứng đã kiểm tra; ghi riêng 3 chưa kiểm tra"
        - "13/20 = 65%, coi 3 minh chứng chưa kiểm tra là không đạt"
        - "13/13 = 100% vì chỉ tính minh chứng đạt"
      answer: 0
      explain: Chưa kiểm tra là việc của ban kiểm tra chưa làm xong, không phải lỗi của tổ. Mẫu số là số đã kiểm tra; số chưa kiểm tra báo riêng để có lịch bổ sung.
    - q: Tổ B nộp ảnh chụp biên bản sinh hoạt chuyên môn, ảnh tạo ngày 08/12, sau ngày công bố kế hoạch 01/12. Ban kiểm tra nên ghi gì?
      options:
        - Ghi "làm đối phó" và trừ điểm thi đua của tổ
        - Đánh dấu "cần xác minh nguồn gốc", hỏi tổ bản gốc lưu ở đâu, đề nghị lưu bản quét của biên bản giấy gốc vào thư mục tổ
        - Chấp nhận vì có ảnh là đủ
      answer: 1
      explain: Ngày tạo muộn chỉ là dấu hiệu cần hỏi lại, chưa phải kết luận. Biên bản giấy gốc quét lại là minh chứng hợp lệ; ảnh rời trong nhóm tin nhắn thì không thay được bản lưu.
    - q: Thông tư 15/2026 Điều 21 khoản 4 nói hồ sơ quản lý dùng dạng điện tử là chủ yếu. Điều này có nghĩa trường được bỏ ngay mọi sổ giấy không?
      options:
        - Có, bỏ ngay toàn bộ sổ giấy
        - Không; mỗi loại hồ sơ vẫn phải theo quy định riêng của loại đó, chỉ bỏ giấy khi quy định cho phép
        - Không, vì Điều lệ bắt buộc giữ cả hai bản
      answer: 1
      explain: Khoản 4 là định hướng chung. Học bạ số, chứng từ tài chính, hồ sơ khảo thí… có văn bản riêng; phải đối chiếu từng loại trước khi bỏ bản giấy.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị trường học
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường THCS giả lập) có 5 tổ chuyên môn A, B, C, D, E. Tháng 12, Ban Giám hiệu tổ chức kiểm tra nội bộ hồ sơ chuyên môn của tổ. Thông báo gửi qua nhóm tin nhắn: "Các tổ chuẩn bị đầy đủ hồ sơ, nộp về phòng Hiệu phó trước thứ Sáu".

Những gì xảy ra (tình huống giả lập):

- Tổ trưởng tổ B mất hai buổi tối in lại kế hoạch, chụp ảnh biên bản, đóng thành cặp. Kế hoạch bản gốc đã ký số trên eOffice từ tháng 9, nhưng tổ vẫn in ra vì "sợ thiếu".
- Tổ C gửi 3 tệp Word cùng tên "KHBD góp ý", ban kiểm tra không biết bản nào là bản đã góp ý.
- Tổ E chưa kịp nộp. Báo cáo cuối đợt ghi "tổ E không đạt", trong khi ban kiểm tra chưa xem hồ sơ của tổ.
- Một thành viên ban kiểm tra tải bảng điểm có tên học sinh từ phần mềm, gửi qua tin nhắn cho cả ban "để tiện xem".
- Phản hồi kiểm tra được đọc trong họp hội đồng, so sánh tổ này với tổ kia. Không có ai theo dõi việc khắc phục.

Hệ quả: tổ mất thời gian làm hồ sơ để kiểm tra thay vì làm chuyên môn; minh chứng bị làm lại nên không còn phản ánh công việc thật; số liệu báo cáo sai vì trộn "thiếu" với "chưa kiểm tra"; dữ liệu học sinh đi ra ngoài hệ thống; tổ ngại kiểm tra. Mục tiêu của bài: kiểm tra trên **bản gốc đã có sẵn**, đếm đúng, phản hồi riêng, có theo dõi khắc phục. Dữ liệu trong bài là hư cấu.

## 2. Hiểu bản chất

Kiểm tra nội bộ là **đối chiếu công việc đã làm với tiêu chí đã công bố**, để hỗ trợ khắc phục. Minh chứng tốt nhất là **minh chứng tự nhiên**: sản phẩm sinh ra khi làm việc, lưu ở nơi làm việc. Kế hoạch tổ đã duyệt trên eOffice, biên bản sinh hoạt chuyên môn (SHCM) trong thư mục tổ, kết quả đánh giá trên phần mềm quản lý. Ban kiểm tra chỉ cần **đường dẫn** tới bản gốc và **quyền chỉ xem**.

Ẩn dụ đời thường: khi kiểm tra một bếp ăn, người ta vào bếp xem sổ nhập hàng đang dùng, không bảo bếp chép lại sổ cho đẹp. Sổ chép lại thì đẹp, nhưng không còn cho biết bếp vận hành thế nào.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Minh chứng tự nhiên | Sản phẩm sinh ra trong công việc, lưu ở hệ thống làm việc | Hồ sơ tạo mới hay in lại cho đợt kiểm tra |
| Bảng liên kết minh chứng | Bảng mỗi dòng là một minh chứng: mã, tiêu chí, nơi lưu, liên kết, ngày tạo gốc, trạng thái | Thư mục chứa bản sao mọi tệp |
| Bản quét của bản giấy gốc | Biên bản viết tay đã ký, quét lại để lưu điện tử | Ảnh chụp rời gửi trong nhóm tin nhắn |
| Thiếu | Tổ chưa có minh chứng cho tiêu chí | Chưa kiểm tra |
| Chưa kiểm tra | Ban kiểm tra chưa xem được (chưa có quyền, lùi lịch) | Không đạt |
| Phản hồi | Phiếu riêng gửi tổ trưởng: điểm tốt, việc cần làm, hạn | Xếp hạng tổ trước hội đồng |

Ví dụ đúng: "MC14 – tổ D – TC2 – bản quét của biên bản SHCM giấy tháng 9–11 – Drive tổ D – ngày tạo 25/11 – Đạt". Phản ví dụ: "Tổ D: có biên bản (ảnh kèm theo)", ảnh chụp ngày 08/12, không nói bản gốc ở đâu.

Không phải mọi ảnh chụp đều sai. Biên bản giấy gốc được quét lại vẫn là minh chứng hợp lệ. Điều cần tránh là **tạo ra** minh chứng sau khi có thông báo kiểm tra, hoặc dùng ảnh rời thay cho bản lưu chính thức.

## 3. Quan sát trực quan

Quan sát ma trận 5 tổ × 4 tiêu chí dưới đây. Đếm số ô "Chưa KT" và xem chúng làm thay đổi mẫu số thế nào. Ô có cờ ⚑ là minh chứng cần xác minh nguồn gốc.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="m18-fig1-t m18-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m18-fig1-t">Ma trận trạng thái minh chứng 5 tổ nhân 4 tiêu chí và hai cách tính tỷ lệ</title>
  <desc id="m18-fig1-d">Ma trận có 5 hàng là tổ A đến E, 4 cột là tiêu chí TC1 đến TC4. Tổ A: cả 4 ô Đạt. Tổ B: Đạt, Bổ sung có cờ xác minh nguồn gốc, Đạt, Đạt. Tổ C: Đạt, Đạt, Thiếu, Đạt. Tổ D: Đạt, Đạt, Đạt, Chưa kiểm tra. Tổ E: Bổ sung, Thiếu, Chưa kiểm tra, Chưa kiểm tra. Bên phải: tổng 20 ô gồm 13 Đạt, 2 Bổ sung, 2 Thiếu, 3 Chưa kiểm tra. Đã kiểm tra 17 trên 20 bằng 85 phần trăm. Tỷ lệ đạt đúng 13 trên 17 bằng 76,5 phần trăm. Cách sai 13 trên 20 bằng 65 phần trăm vì coi ô chưa kiểm tra là không đạt.</desc>
  <style>.m18t{font:600 13px system-ui,sans-serif;fill:#10233f}.m18s{font:12px system-ui,sans-serif;fill:#10233f}.m18d{fill:#e6f4f1;stroke:#0f766e;stroke-width:1.5}.m18b{fill:#fff7e6;stroke:#8a5a00;stroke-width:1.5}.m18m{fill:#fdecea;stroke:#a33;stroke-width:1.5}.m18u{fill:#fff;stroke:#556;stroke-width:1.5;stroke-dasharray:5 3}</style>
  <text x="96" y="38" class="m18t">TC1</text><text x="180" y="38" class="m18t">TC2</text><text x="264" y="38" class="m18t">TC3</text><text x="348" y="38" class="m18t">TC4</text>
  <text x="30" y="72" class="m18t">Tổ A</text><text x="30" y="112" class="m18t">Tổ B</text><text x="30" y="152" class="m18t">Tổ C</text><text x="30" y="192" class="m18t">Tổ D</text><text x="30" y="232" class="m18t">Tổ E</text>
  <rect x="90" y="50" width="80" height="34" class="m18d"/><text x="98" y="72" class="m18s">Đạt</text><rect x="174" y="50" width="80" height="34" class="m18d"/><text x="182" y="72" class="m18s">Đạt</text><rect x="258" y="50" width="80" height="34" class="m18d"/><text x="266" y="72" class="m18s">Đạt</text><rect x="342" y="50" width="80" height="34" class="m18d"/><text x="350" y="72" class="m18s">Đạt</text>
  <rect x="90" y="90" width="80" height="34" class="m18d"/><text x="98" y="112" class="m18s">Đạt</text><rect x="174" y="90" width="80" height="34" class="m18b"/><text x="182" y="112" class="m18s">Bổ sung ⚑</text><rect x="258" y="90" width="80" height="34" class="m18d"/><text x="266" y="112" class="m18s">Đạt</text><rect x="342" y="90" width="80" height="34" class="m18d"/><text x="350" y="112" class="m18s">Đạt</text>
  <rect x="90" y="130" width="80" height="34" class="m18d"/><text x="98" y="152" class="m18s">Đạt</text><rect x="174" y="130" width="80" height="34" class="m18d"/><text x="182" y="152" class="m18s">Đạt</text><rect x="258" y="130" width="80" height="34" class="m18m"/><text x="266" y="152" class="m18s">Thiếu</text><rect x="342" y="130" width="80" height="34" class="m18d"/><text x="350" y="152" class="m18s">Đạt</text>
  <rect x="90" y="170" width="80" height="34" class="m18d"/><text x="98" y="192" class="m18s">Đạt</text><rect x="174" y="170" width="80" height="34" class="m18d"/><text x="182" y="192" class="m18s">Đạt</text><rect x="258" y="170" width="80" height="34" class="m18d"/><text x="266" y="192" class="m18s">Đạt</text><rect x="342" y="170" width="80" height="34" class="m18u"/><text x="350" y="192" class="m18s">Chưa KT</text>
  <rect x="90" y="210" width="80" height="34" class="m18b"/><text x="98" y="232" class="m18s">Bổ sung</text><rect x="174" y="210" width="80" height="34" class="m18m"/><text x="182" y="232" class="m18s">Thiếu</text><rect x="258" y="210" width="80" height="34" class="m18u"/><text x="266" y="232" class="m18s">Chưa KT</text><rect x="342" y="210" width="80" height="34" class="m18u"/><text x="350" y="232" class="m18s">Chưa KT</text>
  <rect x="456" y="50" width="292" height="194" rx="8" fill="#f6f8fb" stroke="#1f3a5f" stroke-width="1.5"/>
  <text x="470" y="74" class="m18t">20 ô: 13 Đạt · 2 Bổ sung · 2 Thiếu · 3 Chưa KT</text>
  <text x="470" y="104" class="m18s">Đã kiểm tra = 20 − 3 = 17 → 17/20 = 85%</text>
  <text x="470" y="134" class="m18t">✓ Tỷ lệ đạt = 13/17 = 76,5%</text>
  <text x="470" y="154" class="m18s">mẫu số là số đã kiểm tra</text>
  <text x="470" y="186" class="m18t">✗ 13/20 = 65%</text>
  <text x="470" y="206" class="m18s">sai: coi 3 ô chưa kiểm tra là không đạt</text>
  <text x="470" y="230" class="m18s">⚑ MC06: ảnh tạo 08/12, sau ngày công bố 01/12</text>
  <text x="30" y="282" class="m18s">Mỗi ô có chữ ghi trạng thái; viền nét đứt là Chưa KT. Màu chỉ hỗ trợ, không mang thông tin riêng. Dữ liệu giả lập.</text>
</svg>
<figcaption>Hình 1. Ma trận trạng thái minh chứng và hai cách tính tỷ lệ đạt (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Tổng hợp theo tổ (dùng để soạn phiếu phản hồi riêng, **không** để xếp hạng):

| Tổ | Đạt | Cần bổ sung | Thiếu | Chưa kiểm tra | Đã kiểm tra |
|---|---:|---:|---:|---:|---:|
| A | 4 | 0 | 0 | 0 | 4 |
| B | 3 | 1 | 0 | 0 | 4 |
| C | 3 | 0 | 1 | 0 | 4 |
| D | 3 | 0 | 0 | 1 | 3 |
| E | 0 | 1 | 1 | 2 | 2 |
| **Cộng** | **13** | **2** | **2** | **3** | **17** |

Quan sát: tổ E có 2 ô chưa kiểm tra vì tổ đề nghị lùi lịch. Nếu ghi "tổ E: 0/4 đạt" là sai, vì ban kiểm tra mới xem 2/4 minh chứng của tổ.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: thư mục chuẩn + bảng liên kết | Thư mục tổ trên Drive/OneDrive/eOffice; bảng liên kết trên Trang tính/Excel có cột cờ; Kanban theo dõi khắc phục | Dùng tài khoản công vụ sẵn có | Phải thống nhất cây thư mục và quyền chỉ xem trước đợt | **Mặc định** |
| Không AI: hồ sơ giấy + danh mục | Hồ sơ giấy giữ tại tổ; ban kiểm tra xem tại chỗ, ghi trạng thái vào danh mục in sẵn (Mẫu 3) | Thấp | Không xem từ xa được; dễ thất lạc | Trường thiếu thiết bị hoặc loại hồ sơ bắt buộc giữ giấy |
| AI chat | Dán bảng trạng thái và nhận xét (không có tên học sinh, không có nội dung hồ sơ) để soạn nháp phiếu phản hồi, prompt `p-m18` | Miễn phí hoặc trả phí tùy dịch vụ | Có thể đếm sai, có thể viết lời quy kết; phải kiểm từng số và từng câu | Khi bảng đã chấm xong, cần lời văn phiếu phản hồi |
| AI Agent | Trong môi trường được phép, đọc bảng liên kết, thử mở từng liên kết ở quyền chỉ xem, báo liên kết hỏng, đối chiếu ngày tạo | Cần môi trường Agent nhà trường cho phép | Không cho Agent sửa, xóa tệp của tổ hay gửi phiếu; không cho đọc học bạ, bảng điểm | Trường có nhiều đợt kiểm tra, bảng liên kết dài |
| Nền tảng sẵn có | Chức năng hồ sơ, phê duyệt của eOffice, LMS, phần mềm quản lý trường (nếu đã có) | Theo hợp đồng | Không chắc có cột trạng thái như bài; phân quyền ban kiểm tra cần cấu hình | Khi trường đã dùng và cấp được quyền chỉ xem cho ban kiểm tra |

Phần cốt lõi **không cần AI**: chỉ cần thống nhất nơi lưu và dùng bảng liên kết là đã bỏ được việc in, chụp lại hồ sơ. AI chỉ giúp viết nháp phiếu phản hồi. AI **không** chấm minh chứng, không kết luận tổ đạt hay không đạt, không xếp loại thi đua.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Drive và Google Trang tính. Bài chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Khác biệt Microsoft 365 ghi cuối mục.

**Bước 1. Viết kế hoạch đợt kiểm tra (Mẫu 1).** PHT điền mục đích, đối tượng, tiêu chí, thời gian, lực lượng, phương pháp, sản phẩm. Ví dụ đợt tháng 12: công bố 01/12/2026, kiểm tra 09–11/12, kiểm tra bổ sung 16/12.
- Kết quả: một trang kế hoạch có chữ ký Hiệu trưởng (ký số trên eOffice nếu trường dùng).
- Lỗi thường gặp: thành viên ban kiểm tra được phân kiểm tra chính tổ mình. Cách sửa: phân chéo, ghi rõ trong kế hoạch.

**Bước 2. Viết checklist tiêu chí (Mẫu 2).** Với mỗi tiêu chí, ghi 3 cột: minh chứng tự nhiên được chấp nhận, không được chấp nhận, nơi lưu gốc.
- Ví dụ TC2: chấp nhận "biên bản điện tử gốc hoặc bản quét của biên bản giấy gốc"; không chấp nhận "ảnh rời trong nhóm tin nhắn thay cho bản lưu"; nơi lưu "thư mục tổ/Biên bản SHCM".
- Lỗi thường gặp: tiêu chí "hồ sơ đầy đủ". Cách sửa: tách thành từng loại hồ sơ đếm được.

**Bước 3. Tạo bảng liên kết và chia sẻ đúng quyền.** Tạo Trang tính "KTNB_2026-12" với 12 cột như tệp `ds-m18-lien-ket-minh-chung`. Bấm **Chia sẻ** → thêm tài khoản các tổ trưởng ở quyền **Người chỉnh sửa** chỉ cho các dòng của tổ mình (dùng **Dữ liệu** → **Bảo vệ trang tính và dải ô** để khóa dòng của tổ khác), ban kiểm tra ở quyền **Người chỉnh sửa** cho cột Trạng thái, Nhận xét, Người kiểm tra.
- Kết quả: tổ trưởng A không sửa được dòng của tổ B.
- Lỗi thường gặp: để "Bất kỳ ai có đường liên kết". Cách sửa: chuyển về **Bị hạn chế** hoặc trong tổ chức.

**Bước 4. Tổ trưởng điền liên kết tới bản gốc.** Mở tệp gốc trên Drive → **Chia sẻ** → **Sao chép đường liên kết**, quyền trong tổ chức ở mức **Người xem**. Dán vào cột liên kết, ghi ngày tạo gốc (xem ở **Thông tin chi tiết** của tệp), loại minh chứng.
- Không tải lại, không đổi tên tệp gốc, không tạo bản sao mới cho đợt kiểm tra.
- Phần mềm quản lý điểm, học bạ: không dán liên kết tải về; ghi "xem trên hệ thống bằng quyền chỉ xem" và đề nghị cấp quyền cho ban kiểm tra.

**Bước 5. Thêm cột cờ tự động.** Tạo trang `TongHop`, ô B2 ghi ngày công bố kế hoạch (01/12/2026, định dạng Ngày). Ở trang minh chứng, cột M dòng 2 (giả sử E = loại, G = liên kết, H = ngày tạo gốc, J = trạng thái):

```
=IF(AND(J2="Đạt";G2="");"LỖI: Đạt nhưng không có liên kết";IF(AND(E2="Ảnh chụp";H2>TongHop!$B$2);"XÁC MINH NGUỒN GỐC";IF(AND(J2="Thiếu";G2<>"");"XEM LẠI: có liên kết mà ghi Thiếu";"")))
```

Dấu `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; nếu báo lỗi, đổi thành `,`. Kéo công thức xuống đến dòng 21. Với dữ liệu mẫu, chỉ MC06 hiện "XÁC MINH NGUỒN GỐC".

**Bước 6. Ban kiểm tra xem và ghi trạng thái.** Mở từng liên kết, đối chiếu với checklist. Chỉ dùng 4 trạng thái: Đạt, Cần bổ sung, Thiếu, Chưa kiểm tra. Nhận xét viết về hồ sơ, không về con người ("thiếu biên bản tháng 11", không viết "tổ trưởng cẩu thả").
- Liên kết không mở được: ghi "Chưa kiểm tra" và lý do (ví dụ MC16 chưa được cấp quyền), không ghi "Thiếu".
- Lỗi thường gặp: tải tệp về máy cá nhân để xem. Cách sửa: xem trực tiếp trên hệ thống.

**Bước 7. Tổng hợp có mẫu số.** Trên trang TongHop:

| Ô | Ý nghĩa | Công thức |
|---|---|---|
| B4 | Tổng minh chứng | `=COUNTA(MinhChung!A2:A21)` → 20 |
| B5 | Đạt | `=COUNTIF(MinhChung!J:J;"Đạt")` → 13 |
| B6 | Cần bổ sung | `=COUNTIF(MinhChung!J:J;"Cần bổ sung")` → 2 |
| B7 | Thiếu | `=COUNTIF(MinhChung!J:J;"Thiếu")` → 2 |
| B8 | Chưa kiểm tra | `=COUNTIF(MinhChung!J:J;"Chưa kiểm tra")` → 3 |
| B9 | Đã kiểm tra | `=B4-B8` → 17 |
| B10 | Tỷ lệ hoàn thành kiểm tra | `=B9/B4` → 85% |
| B11 | Tỷ lệ đạt | `=B5/B9` → 76,5% |
| B12 | Kiểm tra tổng | `=B5+B6+B7+B8=B4` → TRUE |

Bảng theo tổ: `=COUNTIFS(MinhChung!B:B;"A";MinhChung!J:J;"Đạt")`, thay "A" và "Đạt" cho từng ô. Ô B12 ra FALSE nghĩa là có dòng ghi trạng thái ngoài 4 giá trị (ví dụ "đạt " có dấu cách); dùng **Xác thực dữ liệu** dạng danh sách thả xuống ở cột J để chặn.

**Bước 8. Phiếu phản hồi riêng, theo dõi khắc phục, lưu hồ sơ.** PHT soạn Mẫu 4 cho từng tổ (có thể nhờ AI viết nháp bằng prompt `p-m18`, chỉ dán bảng trạng thái), đọc lại, ký, gửi riêng tổ trưởng. Tổ trưởng ghi ý kiến. Việc khắc phục đưa vào Mẫu 5 hoặc bảng Kanban (Lab L03: mỗi việc một thẻ, có người phụ trách và hạn). Khi kết thúc đợt, văn thư lưu kế hoạch, bảng liên kết đã chấm, phiếu phản hồi, bảng khắc phục vào thư mục "KTNB/2026-12".

Khác biệt Microsoft 365: chia sẻ bằng OneDrive/SharePoint, chọn **Những người trong tổ chức** → **Có thể xem**. Khóa dải ô trong Excel trực tuyến dùng **Xem lại** → **Quản lý bảo vệ** (tên nút có thể khác theo phiên bản). Công thức COUNTIF, COUNTIFS, IF, AND dùng như trên.

**SOP 8 bước (bản tóm tắt dùng ngay):**

| # | Việc | R | A | Hạn (quy ước ví dụ) |
|---|---|---|---|---|
| 1 | Lập kế hoạch năm học và kế hoạch đợt | PHT | Hiệu trưởng | Đầu năm học; mỗi đợt |
| 2 | Công bố kế hoạch, checklist, bảng liên kết trống | PHT | Hiệu trưởng | Trước đợt ít nhất 7 ngày |
| 3 | Điền liên kết tới bản gốc | Tổ trưởng | Tổ trưởng | Trước đợt 2 ngày |
| 4 | Xem, ghi trạng thái, nhận xét | Thành viên ban kiểm tra | Trưởng ban | Trong đợt |
| 5 | Tổng hợp, soạn phiếu phản hồi từng tổ | PHT | Hiệu trưởng | 5 ngày làm việc sau đợt |
| 6 | Trao đổi, tổ ghi ý kiến | Tổ trưởng | PHT | 3 ngày làm việc sau khi nhận phiếu |
| 7 | Theo dõi khắc phục, kiểm tra lại | PHT | Hiệu trưởng | Theo hạn từng việc |
| 8 | Lưu hồ sơ điện tử của đợt | Văn thư | Hiệu trưởng | Khi kết thúc đợt |

Hạn trong SOP là quy ước nội bộ ví dụ; nhà trường đối chiếu hướng dẫn kiểm tra nội bộ hiện hành của cấp quản lý (cần kiểm tra văn bản). Tải bộ mẫu: tài nguyên `tpl-m18-kiem-tra-noi-bo`.

## 6. Thực hành có hướng dẫn

Tệp đầu vào: `ds-m18-lien-ket-minh-chung` (CSV UTF-8, 20 dòng, dữ liệu giả lập; cột liên kết là chuỗi giả, không mở được thật). Nhập vào bảng tính, đặt tên trang `MinhChung`.

1. Tạo trang TongHop, nhập ngày công bố 01/12/2026 ở B2. Làm Bước 5 và Bước 7. Kiểm tra: 13, 2, 2, 3; 17/20 = 85%; 13/17 = 76,5%.
2. Lọc cột cờ: chỉ MC06 hiện "XÁC MINH NGUỒN GỐC". Viết một câu hỏi lịch sự gửi tổ trưởng B về bản gốc.
3. Thử xóa liên kết ở MC09 (đang Đạt): cột cờ phải hiện "LỖI: Đạt nhưng không có liên kết". Hoàn tác.
4. Ngày 16/12 kiểm tra bổ sung: đổi MC19 thành Đạt, MC20 thành Đạt, MC16 thành Đạt (đã được cấp quyền). Tính lại: Đạt 16, Chưa kiểm tra 0, đã kiểm tra 20, tỷ lệ đạt 16/20 = 80%.
5. Mở prompt `p-m18` trong thư viện, điền biến *bảng minh chứng* bằng các cột Mã, Tổ, Tiêu chí, Loại, Ngày tạo gốc, Liên kết (ghi "có"/"không"), Trạng thái, Nhận xét; *tổ cần phản hồi* là Tổ B. Dán vào công cụ AI được nhà trường cho phép. Đối chiếu bản nháp với checklist mục 7.
6. Mở **Lab L01**, chọn cấp học của trường, gắn trạng thái Có/Thiếu/Chưa kiểm tra cho 10 minh chứng giả lập. Lab dùng cùng nguyên tắc tách "thiếu" và "chưa kiểm tra". Sau đó mở **Lab L03**, tạo 3 thẻ khắc phục (MC06, MC11, MC18) có người phụ trách và hạn, lọc việc quá hạn.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (báo cáo tổng hợp cấp trường, sau khi duyệt): "Đợt kiểm tra nội bộ tháng 12/2026, hồ sơ chuyên môn 5 tổ, 4 tiêu chí, 20 minh chứng. Đã kiểm tra 17/20 (85%); 3 minh chứng chưa kiểm tra (MC16 chờ cấp quyền; MC19, MC20 tổ E đề nghị lùi lịch), kiểm tra bổ sung ngày 16/12. Tỷ lệ đạt 13/17 = 76,5% trên số đã kiểm tra. 2 minh chứng cần bổ sung, 2 minh chứng thiếu; đã gửi phiếu phản hồi riêng cho từng tổ, có hạn khắc phục. Kiến nghị: thống nhất thư mục lưu biên bản SHCM; cấp quyền chỉ xem phần mềm quản lý cho ban kiểm tra."

Checklist trước khi gửi phiếu phản hồi và báo cáo:

- [ ] Kế hoạch có chữ ký, có checklist minh chứng chấp nhận và không chấp nhận.
- [ ] Mỗi minh chứng Đạt đều có liên kết tới bản gốc ở quyền chỉ xem, không có liên kết công khai.
- [ ] "Thiếu" và "Chưa kiểm tra" được tách; tỷ lệ đạt có mẫu số là số đã kiểm tra.
- [ ] Ô B12 (kiểm tra tổng) ra TRUE.
- [ ] Mọi cờ "XÁC MINH NGUỒN GỐC" đã được hỏi lại tổ, không ghi kết luận quy kết.
- [ ] Phiếu phản hồi gửi riêng từng tổ, không có so sánh, xếp hạng tổ; không nhận xét cá nhân giáo viên.
- [ ] Không có bảng điểm, học bạ hay tệp có tên học sinh trong thư mục kiểm tra hoặc trong tin nhắn của ban.
- [ ] Mỗi việc khắc phục có người làm, hạn, người kiểm tra lại.

Ca kiểm thử (làm trên tệp `ds-m18-lien-ket-minh-chung`):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Dữ liệu mẫu | Đạt 13, Bổ sung 2, Thiếu 2, Chưa KT 3; 17/20 = 85%; 13/17 = 76,5% |
| 2 | Lọc cột cờ | Chỉ MC06: XÁC MINH NGUỒN GỐC |
| 3 | Xóa liên kết MC09 (Đạt) | LỖI: Đạt nhưng không có liên kết |
| 4 | Ghi MC11 là Thiếu nhưng dán một liên kết | XEM LẠI: có liên kết mà ghi Thiếu |
| 5 | MC14 bản quét biên bản giấy gốc, ngày 25/11 | Không có cờ; Đạt hợp lệ |
| 6 | Gõ trạng thái MC01 là "đạt " (chữ thường, có dấu cách) | B5 còn 12; B12 ra FALSE |
| 7 | Kiểm tra bổ sung: MC16, MC19, MC20 thành Đạt | Đạt 16; đã kiểm tra 20; 16/20 = 80% |
| 8 | Tổ E trước kiểm tra bổ sung | Ghi "đã kiểm tra 2/4, đạt 0/2, chưa kiểm tra 2", không ghi "0/4 đạt" |

Cách phát hiện sai nhanh: nếu tỷ lệ đạt giảm khi ban kiểm tra **chưa làm xong** thì công thức đang chia cho tổng thay vì số đã kiểm tra. Nếu tỷ lệ đạt bằng 100% thì có thể đang chia Đạt cho Đạt.

## 8. Vận dụng sáng tạo

### Mầm non
Kiểm tra nội bộ hồ sơ nhóm/lớp, kế hoạch giáo dục, công tác bán trú (nối với bài M17). TT 15/2026 là Điều lệ trường tiểu học, THCS, THPT, **không** áp dụng cho trường mầm non; trường mầm non đối chiếu Điều lệ trường mầm non và hướng dẫn hiện hành (cần kiểm tra văn bản). Hồ sơ sức khỏe của trẻ chỉ người có quyền xem tại chỗ; bảng liên kết chung ghi "đã kiểm tra tại chỗ, người kiểm tra: …", không dán liên kết tới hồ sơ y tế. Ảnh trẻ không dùng làm minh chứng gửi nhóm.

### Tiểu học
Thêm tiêu chí học bạ số. TT 70/2026 Điều 22 khoản 6 yêu cầu quy chế nội bộ phân quyền: ban kiểm tra chỉ có quyền xem. Phát hiện sai sót trong học bạ số, ban kiểm tra ghi vào phiếu phản hồi và chuyển người có thẩm quyền sửa theo quy trình; TT 70/2026 Điều 22 khoản 8 có quy định sửa sai sót trong 10 ngày làm việc (đọc nguyên văn để biết mốc tính). Đánh giá học sinh theo TT 27/2020 đã được sửa đổi bởi TT 89/2026; kiểm tra nội bộ không chấm lại nhận xét của giáo viên.

### THCS
Tiêu chí như ví dụ trong bài (kế hoạch tổ, biên bản SHCM, kế hoạch bài dạy có góp ý, đánh giá thường xuyên). Đánh giá học sinh theo TT 22/2021 đã được sửa đổi bởi TT 89/2026. Có thể thêm tiêu chí "đề kiểm tra định kỳ có ma trận, đặc tả, đáp án đã phản biện"; minh chứng là thư mục đề của tổ có lịch sử phiên bản, không phải bản in lại.

### THPT
Thêm tiêu chí khảo thí. TT 89/2026 Điều 21: nhà trường coi, chấm, chịu trách nhiệm; minh chứng tự nhiên là biên bản coi, chấm, nhật ký hệ thống (nếu kiểm tra trên máy tính). Không tải bài làm, điểm cá nhân học sinh vào thư mục kiểm tra. Báo cáo kiểm tra nội bộ không dùng tỷ lệ khá giỏi, tỷ lệ tốt nghiệp làm thước đo riêng để khen thưởng tổ (Chỉ thị 37/CT-TTg có nội dung về việc này; trích dẫn chưa qua người duyệt pháp lý).

Điều kiện khó khăn: hồ sơ còn ở dạng giấy hoặc mạng yếu, ban kiểm tra xem tại tổ, ghi trạng thái vào Mẫu 3 bản in, nhập một lần vào bảng tính sau; vẫn tách thiếu với chưa kiểm tra. Hệ thống quá tải trong đợt: kiểm tra theo lịch từng tổ, không yêu cầu tất cả nộp cùng giờ.

**Cảnh báo pháp lý:** Điều lệ trường (TT 15/2026, Điều 21 khoản 4) định hướng hồ sơ quản lý dùng dạng điện tử là chủ yếu, nhưng từng loại hồ sơ (học bạ, sổ điểm, hồ sơ khảo thí, chứng từ tài chính) vẫn phải theo quy định riêng của loại đó; không tự bỏ bản giấy khi chưa đối chiếu. Dùng AI để soạn nháp phiếu phản hồi phải an toàn, có kiểm soát (TT 15/2026, Điều 17 khoản 5). Học bạ số: phân quyền theo quy chế nội bộ và sửa sai sót theo TT 70/2026 Điều 22. Dữ liệu cá nhân học sinh trong hồ sơ chỉ xử lý đúng phạm vi, mục đích (Luật 91/2025, Điều 3); không gửi bảng điểm có tên qua tin nhắn. Hướng dẫn kiểm tra nội bộ cụ thể của cấp quản lý chưa có trong kho văn bản của khóa (cần kiểm tra văn bản). Các trích dẫn trong bài chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo tổ và trường, không xếp hạng cá nhân): tổng số giờ các tổ chuẩn bị hồ sơ cho một đợt; số giờ ban kiểm tra làm việc; số minh chứng phải tạo mới cho đợt (mục tiêu giảm dần); số liên kết không mở được; số việc khắc phục xong đúng hạn trên tổng số việc. Baseline là đợt kiểm tra gần nhất trước khi áp dụng (ước lượng có ghi cách ước lượng). Mục tiêu ví dụ: giảm 30% giờ chuẩn bị của tổ sau 2 đợt; không hứa trước kết quả.

## 9. Hướng dẫn lại

Phiên 45 phút cho PHT hướng dẫn tổ trưởng và thành viên ban kiểm tra (người được hướng dẫn tự thao tác trên máy của mình):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu cặp hồ sơ in lại của đợt trước và bảng liên kết của đợt mới | "Bản nào cho biết tổ làm việc thật thế nào?" |
| 5–13 | Bản chất: minh chứng tự nhiên; thiếu khác chưa kiểm tra; ví dụ bản quét hợp lệ và ảnh rời | "MC14 và MC06 khác nhau ở đâu?" |
| 13–23 | Demo: sao chép liên kết ở quyền chỉ xem, dán vào bảng, xem cột cờ | "Vì sao không dùng liên kết công khai?" |
| 23–38 | Thực hành: mỗi tổ trưởng điền 4 dòng của tổ mình; thành viên ban kiểm tra chấm chéo 4 dòng của tổ khác; cả nhóm đọc TongHop | "Tỷ lệ đạt hiện tại có mẫu số là bao nhiêu? Ai sửa dòng sai?" |
| 38–45 | Phản hồi: đọc một phiếu phản hồi mẫu, sửa câu quy kết thành câu mô tả; chốt lịch đợt | "Khi nào không dùng AI để soạn phiếu? Ai ký phiếu?" |

Bản 15 phút (cho tổ trưởng mới): 3 phút vấn đề, 4 phút demo dán liên kết, 5 phút tự điền 2 dòng, 3 phút kiểm tra cột cờ.

Hoạt động đồng đẳng: hai tổ trưởng đổi bảng, kiểm tra quyền chia sẻ của mọi liên kết trong bảng của nhau. Hỗ trợ 1:1 cho tổ trưởng chưa quen Drive: ngồi cạnh, để họ tự mở **Thông tin chi tiết** của tệp để tìm ngày tạo gốc, tự đổi quyền chia sẻ; người hướng dẫn chỉ hỏi "tệp gốc đang ở đâu?".

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức bên dưới (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Nếu tiêu chí "Minh chứng tự nhiên" ở mức 0, sửa kế hoạch trước khi công bố đợt kiểm tra thật.

Minh chứng nộp vào **P3** (bảng công việc, biểu mẫu, SOP, KPI trước/sau): kế hoạch đợt kiểm tra với dữ liệu giả, checklist tiêu chí, bảng liên kết đã chấm (dữ liệu mẫu), một phiếu phản hồi đã sửa, bảng theo dõi khắc phục, số đo giờ chuẩn bị của đợt trước làm baseline. Ma trận quyền chia sẻ của bảng liên kết có thể đưa thêm vào **P4**.

Hành động tiếp theo: áp dụng cho đợt kiểm tra nội bộ kế tiếp ở 2 tổ, đo giờ chuẩn bị, sau đó nhân rộng. Rà lại cây thư mục tổ để mọi loại hồ sơ có một nơi lưu gốc duy nhất.
