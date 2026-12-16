---
id: pb-m03-du-thao-mot-ban
kind: playbook
code: M03
title: Một dự thảo, một luồng duyệt, một bản đã ký
summary: Một kế hoạch có 7 bản dự thảo gửi qua tin nhắn và email, phần sửa của PHT bị mất, bản "đã ký" là ảnh chụp chữ ký. Bài này thay bằng một tệp dùng chung, quy tắc đặt tên phiên bản, phiếu luân chuyển, luồng duyệt có người chịu trách nhiệm và cách phân biệt chữ ký ảnh với chữ ký số.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV, TTCM]
proficiency: co-ban
objectives:
  - Đặt tên tệp dự thảo theo quy tắc ngày – loại – tên ngắn – phiên bản – trạng thái và kiểm tên bằng công thức
  - Dựng cây phiên bản từ nhật ký gửi, chỉ ra nhánh rẽ và phần sửa có nguy cơ bị mất
  - Vận hành phiếu luân chuyển 7 bước từ soạn đến lưu, có người chịu trách nhiệm và hạn từng bước
  - Phân biệt chữ ký ảnh với chữ ký số và biết cách kiểm chữ ký số trên tệp giả lập
prerequisites:
  - Có tài khoản công vụ có thư mục dùng chung (Google Drive hoặc OneDrive) hoặc dùng mẫu in
  - Biết mở tệp văn bản trực tuyến và thêm bình luận
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L03]
promptIds: [p-m03]
resourceIds: [tpl-phieu-luan-chuyen-du-thao, ds-nhat-ky-du-thao]
legalRefs:
  - id: nd30-2020
    article: Văn bản về công tác văn thư (không trích điều khoản trong bài)
  - id: tt70-2026
    article: Điều 9 – ký số (học bạ số)
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
  - id: luat91-2025
    article: Điều 3 – xử lý dữ liệu cá nhân đúng phạm vi, mục đích
keywords: [văn thư, dự thảo, phiên bản, đặt tên tệp, phiếu luân chuyển, luồng duyệt, chữ ký số, chữ ký ảnh, eoffice, lưu trữ, final2]
assessment:
  rubric:
    - criterion: Một nguồn dự thảo
      levels:
        - Dự thảo gửi qua nhiều kênh, mỗi người giữ một bản
        - Có thư mục chung nhưng vẫn tải về sửa rồi gửi lại
        - Một tệp dùng chung; góp ý bằng bình luận/đề xuất; lịch sử phiên bản có tên
        - Như mức 2, quyền đúng vai trò (soạn sửa, góp ý bình luận, bản đã ký chỉ xem)
    - criterion: Phiên bản và nhánh rẽ
      levels:
        - Tên tệp kiểu final, final2, moi nhat
        - Có số phiên bản nhưng không theo quy tắc chung
        - Tên đúng quy tắc, nhật ký liền mạch, không còn nhánh rẽ chưa gộp
        - Như mức 2, có cột kiểm tên tự động và xử lý được ca bị trả lại
    - criterion: Luồng duyệt và lưu
      levels:
        - Không rõ ai duyệt, ai ký
        - Có người ký nhưng bỏ bước rà thể thức hoặc không ghi hạn
        - Đủ 7 bước có người chịu trách nhiệm và hạn; bản đã ký lưu đúng thư mục
        - Như mức 2, có bảng đo số tệp gửi và số ngày xử lý trước/sau
    - criterion: Chữ ký
      levels:
        - Dùng ảnh chữ ký làm bản phát hành
        - Biết ảnh chữ ký không đủ nhưng chưa biết kiểm chữ ký số
        - Phân biệt đúng; kiểm được thông tin chữ ký số trên tệp giả
        - Như mức 2, hướng dẫn lại được cho đồng nghiệp và chỉ ra ca tệp bị sửa sau ký
  questions:
    - q: Tên tệp nào đúng quy tắc của bài?
      options:
        - "KH boi duong final2.docx"
        - "20270105_KH_BoiDuongCDS_v0.3_DuThao.docx"
        - "20270105_KH_BoiDuongCDS_v0.3_Final.docx"
      answer: 1
      explain: Quy tắc là ngày_Loại_TênNgắn_vX.Y_TrạngThái; trạng thái chỉ gồm DuThao, TrinhKy, DaKy. "Final" không phải trạng thái hợp lệ.
    - q: Một tệp Word có chèn hình chữ ký của hiệu trưởng. Đó có phải văn bản đã ký số không?
      options:
        - Có, vì nhìn giống hệt chữ ký thật
        - Không; ảnh chữ ký ai có tệp ảnh cũng chèn được, không kiểm được người ký hay tệp có bị sửa
        - Có, nếu gửi qua email công vụ
      answer: 1
      explain: Chữ ký số là dữ liệu gắn với chứng thư số, trình đọc kiểm được người ký và việc tệp có bị sửa sau khi ký. Ảnh chữ ký không làm được điều đó.
    - q: V03 và V04 cùng được sửa từ V02. Việc nên làm trước khi đi tiếp là gì?
      options:
        - Lấy bản có giờ gửi muộn hơn làm bản chính
        - Gộp thay đổi của cả hai nhánh vào một phiên bản mới, người sửa xác nhận
        - Gửi cả hai bản cho hiệu trưởng chọn
      answer: 1
      explain: Đây là nhánh rẽ. Chọn theo giờ gửi sẽ làm mất thay đổi của nhánh kia. Gộp vào một bản, ghi nhật ký, rồi mới trình.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị – văn thư
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) soạn "Kế hoạch bồi dưỡng chuyển đổi số học kỳ II". Từ 04/01 đến 07/01/2027, GV A (người soạn) và PHT gửi qua lại **7 tệp** bằng hai kênh: nhóm tin nhắn và email công vụ.

| Mã | Tên tệp gửi đi | Người gửi | Kênh | Sửa từ bản |
|---|---|---|---|---|
| V01 | KH boi duong.docx | GV A | Tin nhắn | — |
| V02 | KH boi duong (1).docx | GV A | Email | V01 |
| V03 | KH boi duong final.docx | GV A | Tin nhắn | V02 |
| V04 | KH boi duong final - PHT sua.docx | PHT | Tin nhắn | V02 |
| V05 | KH boi duong final2.docx | GV A | Tin nhắn | V03 |
| V06 | KH boi duong moi nhat.docx | GV A | Email | V05 |
| V07 | KH boi duong ky.jpg | GV A | Tin nhắn | V06 |

Hệ quả khi làm sai:

- PHT sửa mục tiêu ở V04, nhưng V04 được sửa từ V02, không phải bản mới nhất. GV A tiếp tục từ V03, nên **phần sửa của PHT biến mất** từ V05.
- Tổ trưởng in nhầm bản "final" (V03) để họp, thảo luận trên nội dung đã cũ.
- V07 là ảnh chụp trang cuối có chèn hình chữ ký hiệu trưởng. Có người chuyển ảnh này cho cấp trên như "bản đã ký". Ảnh không chứng minh được ai ký và văn bản có bị sửa hay không.
- Khi cần tra lại sau một tháng, không ai biết tệp nào là bản chính.

Mục tiêu của bài: một văn bản chỉ có **một tệp dự thảo dùng chung**, mỗi phiên bản có tên theo quy tắc, có phiếu luân chuyển ghi ai đã xem bản nào, có người duyệt và người ký đúng thẩm quyền, bản phát hành ký số qua hệ thống được cấp phép và lưu đúng chỗ. Dữ liệu trong bài là hư cấu.

## 2. Hiểu bản chất

Một dự thảo giống **một cuốn sổ ghi chép chung của tổ**. Nếu mỗi người photo một bản rồi ghi vào bản của mình, cuối tuần có năm cuốn sổ khác nhau và không ai gộp được. Nếu cả tổ ghi vào cùng một cuốn, mỗi người ký tên bên lề, cuốn sổ tự là lịch sử.

Bốn ý cốt lõi:

1. **Một nguồn.** Gửi **liên kết** đến tệp dùng chung, không gửi tệp đính kèm. Góp ý bằng bình luận hoặc chế độ đề xuất ngay trên tệp.
2. **Phiên bản liền mạch.** Mỗi phiên bản chỉ sửa từ phiên bản liền trước. Hai bản cùng sửa từ một bản cũ gọi là **nhánh rẽ**, phải gộp trước khi đi tiếp.
3. **Luồng duyệt rõ người.** Soạn → góp ý → gộp → rà thể thức → duyệt nội dung → ký → phát hành, lưu. Mỗi bước có một người chịu trách nhiệm và một hạn.
4. **Chữ ký kiểm được.** Bản phát hành dùng chữ ký số qua hệ thống được cấp phép. Ảnh chữ ký không thay được chữ ký số.

Phân biệt các thuật ngữ dễ nhầm:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Dự thảo | Bản đang soạn, còn sửa, trạng thái `DuThao` | Bản đã ban hành |
| Phiên bản (v0.3) | Một mốc được đặt tên trong lịch sử của **cùng một tệp** | Một tệp mới gửi đi |
| Nhánh rẽ | Hai bản cùng sửa từ một bản cũ | Hai bản khác nhau về ngày |
| Chữ ký ảnh | Hình chữ ký chèn vào tệp; ai có ảnh cũng chèn được | Chữ ký số |
| Chữ ký số | Dữ liệu mã hóa gắn với chứng thư số của người ký; trình đọc kiểm được người ký và tệp có bị sửa sau ký | Hình chữ ký đẹp, rõ nét |
| Ký nháy/xác nhận | Người duyệt xác nhận đã xem nội dung ở bước trước | Chữ ký ban hành |

Ví dụ đúng: `20270105_KH_BoiDuongCDS_v0.3_DuThao.docx`, trong lịch sử ghi "v0.3 – thêm lịch bồi dưỡng, GV A, sửa từ v0.2".

Phản ví dụ: `KH boi duong final2.docx` gửi vào nhóm tin nhắn. Không có ngày, không có phiên bản, "final2" ngầm nói đã có "final" và sẽ có "final3".

Về căn cứ: thể thức, số và ký hiệu, đăng ký và lưu văn bản đi theo văn bản về công tác văn thư (NĐ 30/2020/NĐ-CP) và hướng dẫn hiện hành; bài này không trích điều khoản cụ thể của văn bản đó. Giá trị của chữ ký số theo quy định hiện hành về giao dịch điện tử và chữ ký số (cần kiểm tra văn bản).

## 3. Quan sát trực quan

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="m03-fig1-t m03-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m03-fig1-t">Cây phiên bản trước và sau khi dùng một tệp dùng chung</title>
  <desc id="m03-fig1-d">Hàng trên, trước: V01 sang V02, từ V02 tách hai nhánh. Nhánh trên V03, V05, V06 rồi V07 là ảnh chữ ký, khung viền gạch đỏ. Nhánh dưới V04 do PHT sửa, dừng lại, dấu nhân và chú thích phần sửa mục tiêu bị mất. Hàng dưới, sau: một đường thẳng v0.1, v0.2, v0.3, v0.4 gộp phần sửa của PHT, v1.0 trình ký, v1.0 đã ký số dạng PDF.</desc>
  <style>
    .m03b{fill:#fff;stroke:#1f3a5f;stroke-width:2}
    .m03bad{fill:#fdecea;stroke:#a33;stroke-width:2;stroke-dasharray:6 3}
    .m03ok{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}
    .m03t{font:600 13px system-ui,sans-serif;fill:#10233f}
    .m03s{font:12px system-ui,sans-serif;fill:#334}
    .m03h{font:700 14px system-ui,sans-serif;fill:#10233f}
    .m03a{stroke:#334;stroke-width:2;fill:none;marker-end:url(#m03arr)}
  </style>
  <defs><marker id="m03arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <text x="10" y="20" class="m03h">TRƯỚC: 7 tệp, 2 kênh, 1 nhánh rẽ</text>
  <rect x="10" y="34" width="80" height="36" class="m03b"/><text x="20" y="50" class="m03t">V01</text><text x="20" y="64" class="m03s">bản đầu</text>
  <rect x="105" y="34" width="80" height="36" class="m03b"/><text x="115" y="50" class="m03t">V02</text><text x="115" y="64" class="m03s">"(1)"</text>
  <rect x="200" y="34" width="80" height="36" class="m03b"/><text x="210" y="50" class="m03t">V03</text><text x="210" y="64" class="m03s">"final"</text>
  <rect x="295" y="34" width="80" height="36" class="m03b"/><text x="305" y="50" class="m03t">V05</text><text x="305" y="64" class="m03s">"final2"</text>
  <rect x="390" y="34" width="80" height="36" class="m03b"/><text x="400" y="50" class="m03t">V06</text><text x="400" y="64" class="m03s">"moi nhat"</text>
  <rect x="485" y="34" width="110" height="36" class="m03bad"/><text x="495" y="50" class="m03t">V07 ảnh .jpg</text><text x="495" y="64" class="m03s">ảnh chữ ký</text>
  <rect x="200" y="96" width="80" height="36" class="m03bad"/><text x="210" y="112" class="m03t">V04</text><text x="210" y="126" class="m03s">PHT sửa</text>
  <line x1="90" y1="52" x2="103" y2="52" class="m03a"/><line x1="185" y1="52" x2="198" y2="52" class="m03a"/><line x1="280" y1="52" x2="293" y2="52" class="m03a"/><line x1="375" y1="52" x2="388" y2="52" class="m03a"/><line x1="470" y1="52" x2="483" y2="52" class="m03a"/>
  <path d="M185,62 L192,62 L192,114 L198,114" class="m03a"/>
  <text x="290" y="112" class="m03t">✕ dừng ở đây</text><text x="290" y="128" class="m03s">phần sửa mục tiêu của PHT bị mất từ V05</text>
  <line x1="10" y1="160" x2="710" y2="160" stroke="#c8d0da" stroke-width="1"/>
  <text x="10" y="184" class="m03h">SAU: một tệp dùng chung, lịch sử phiên bản liền mạch</text>
  <rect x="10" y="198" width="100" height="44" class="m03ok"/><text x="20" y="216" class="m03t">v0.1</text><text x="20" y="232" class="m03s">DuThao</text>
  <rect x="125" y="198" width="100" height="44" class="m03ok"/><text x="135" y="216" class="m03t">v0.2</text><text x="135" y="232" class="m03s">góp ý tổ A</text>
  <rect x="240" y="198" width="100" height="44" class="m03ok"/><text x="250" y="216" class="m03t">v0.3</text><text x="250" y="232" class="m03s">thêm lịch</text>
  <rect x="355" y="198" width="100" height="44" class="m03ok"/><text x="365" y="216" class="m03t">v0.4</text><text x="365" y="232" class="m03s">gộp PHT, tổ B</text>
  <rect x="470" y="198" width="100" height="44" class="m03ok"/><text x="480" y="216" class="m03t">v1.0</text><text x="480" y="232" class="m03s">TrinhKy</text>
  <rect x="585" y="198" width="125" height="44" class="m03ok"/><text x="595" y="216" class="m03t">v1.0 DaKy</text><text x="595" y="232" class="m03s">PDF ký số</text>
  <line x1="110" y1="220" x2="123" y2="220" class="m03a"/><line x1="225" y1="220" x2="238" y2="220" class="m03a"/><line x1="340" y1="220" x2="353" y2="220" class="m03a"/><line x1="455" y1="220" x2="468" y2="220" class="m03a"/><line x1="570" y1="220" x2="583" y2="220" class="m03a"/>
  <text x="10" y="280" class="m03s">Khung viền gạch đỏ = tệp không được dùng làm bản chính. Khung xanh = mốc trong lịch sử của cùng một tệp.</text>
</svg>
<figcaption>Hình 1. Cây phiên bản của một kế hoạch trước và sau khi chuẩn hóa (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Quan sát điều gì:

- Ở hàng trên, chỉ nhìn tên tệp thì không thấy nhánh rẽ. Phải có cột "sửa từ bản nào" mới phát hiện V04 tách ra từ V02.
- V07 nằm ở cuối chuỗi nên dễ bị coi là "bản cuối cùng". Nó là ảnh, không phải văn bản, càng không phải bản ký số.
- Ở hàng dưới, v0.4 là nơi gộp lại phần sửa của PHT. Số phiên bản tăng đều, không có tệp nào rời khỏi đường thẳng.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: thư mục chung + quy tắc tên + phiếu luân chuyển | Một tệp trực tuyến, góp ý bằng bình luận, đặt tên phiên bản trong lịch sử, phiếu luân chuyển in hoặc điện tử | Miễn phí trong tài khoản công vụ | Cần mạng khi sửa | Phải có kỷ luật "không gửi tệp đính kèm" | **Mặc định** cho mọi văn bản nội bộ |
| Bản giấy có phiếu luân chuyển | Một bản in kẹp phiếu, chuyển tay theo thứ tự | Thấp | Trường thiếu thiết bị | Chậm, khó tra lại | Khi mất mạng hoặc văn bản ngắn |
| Hệ thống quản lý văn bản (eOffice) sẵn có | Tiếp nhận, phân công, xử lý, duyệt, ký số, phát hành, lưu trong một hệ thống | Theo hợp đồng của đơn vị | Theo tài khoản được cấp | Chức năng và tên nút tùy hệ thống; kiểm tra với quản trị | Khi trường đã được cấp và phân quyền |
| AI chat | Dán nhật ký tên tệp (không dán toàn văn có dữ liệu cá nhân) vào câu lệnh `p-m03` để dựng cây phiên bản, gợi ý tên mới | Tùy dịch vụ, kiểm tra trang chính thức tại thời điểm dùng | Cần tài khoản được phép | Không kiểm được chữ ký; có thể đoán sai nội dung thay đổi | Khi phải dọn một hồ sơ cũ có nhiều tệp |
| AI Agent | Đổi tên hàng loạt tệp trong thư mục demo, tạo bảng nhật ký | Cần môi trường Agent được cấp quyền | Ít trường có | Không được để Agent xóa tệp, ký hay gửi; xem danh sách thay đổi trước khi chấp nhận | Khi chuẩn hóa thư mục lưu trữ cũ, có người duyệt |

Phần cốt lõi **không cần AI**: quy tắc tên, lịch sử phiên bản và phiếu luân chuyển là thói quen làm việc. AI chỉ giúp dọn hồ sơ cũ nhanh hơn.

## 5. Cầm tay chỉ việc

Tên nút theo giao diện tiếng Việt phổ biến của Google Drive/Google Tài liệu. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Microsoft 365 làm tương tự, khác biệt ghi ở cuối mục. Hệ thống eOffice của từng đơn vị có tên nút riêng; hỏi quản trị hệ thống.

**Bước 1. Lập mã hồ sơ và cây thư mục.** Văn thư cấp mã, ví dụ `2027-KH-03`. Tạo thư mục:

```
VanBan/2027/2027-KH-03/
  01_DuThao/
  02_TrinhKy/
  03_DaKy/
```

- Chia sẻ `01_DuThao` cho người soạn (quyền **Người chỉnh sửa**) và người góp ý (quyền **Người nhận xét**). `03_DaKy` chỉ để quyền **Người xem**, văn thư quản lý.
- Lỗi thường gặp: chia sẻ "bất kỳ ai có đường liên kết". Cách sửa: giới hạn trong tổ chức.

**Bước 2. Tạo một tệp dự thảo duy nhất.** Trong `01_DuThao`, tạo tệp tên `20270104_KH_BoiDuongCDS_v0.1_DuThao`. Dán liên kết tệp vào phiếu luân chuyển (tài nguyên `tpl-phieu-luan-chuyen-du-thao`). Từ giờ chỉ gửi **liên kết**, không gửi tệp đính kèm.
- Kết quả nhìn thấy: mọi người mở cùng một địa chỉ.

**Bước 3. Góp ý trên tệp, không tải về.** Người góp ý bật chế độ **Đề xuất** (góc phải thanh công cụ) hoặc chọn đoạn văn → **Chèn → Nhận xét**. Hạn góp ý ghi trong phiếu (ví dụ 2 ngày làm việc).
- Lỗi thường gặp: tải về sửa bằng Word rồi gửi lại. Đây là nguồn gốc nhánh rẽ. Cách sửa: nhắc lại quy ước ngay từ lần đầu, và người soạn không nhận tệp gửi riêng.

**Bước 4. Gộp góp ý và đặt tên phiên bản.** Người soạn chấp nhận hoặc từ chối từng đề xuất (từ chối thì trả lời lý do trong nhận xét). Sau mỗi đợt gộp, vào **Tệp → Lịch sử phiên bản → Đặt tên cho phiên bản hiện tại**, gõ `v0.2 – gộp góp ý tổ A`. Đổi tên tệp thành `..._v0.2_DuThao`.
- Kết quả nhìn thấy: trong lịch sử có các mốc v0.1, v0.2 kèm người sửa và thời gian.

**Bước 5. Kiểm tên tệp bằng công thức.** Khi dọn hồ sơ cũ, mở tệp `ds-nhat-ky-du-thao` (tên tệp ở cột C) và thêm ba cột H, I, J:

```
H2 (tên đúng quy tắc?):
=REGEXMATCH(C2;"^\d{8}_[A-Z]{2,3}_[A-Za-z0-9]+_v\d+\.\d+_(DuThao|TrinhKy|DaKy)\.[a-z]+$")

I2 (số phiên bản):
=IFERROR(REGEXEXTRACT(C2;"_v(\d+\.\d+)_");"không có")

J2 (có chữ cấm?):
=IF(REGEXMATCH(LOWER(C2);"final|moi nhat|\(\d\)");"ĐỔI TÊN";"")
```

Với 7 tệp mẫu, cột H ra FALSE cả 7 dòng (0/7 đúng); cột J báo "ĐỔI TÊN" ở 5 tệp (V02, V03, V04, V05, V06). V01 và V07 không có chữ cấm nhưng vẫn sai quy tắc. Excel bản mới có thể có hàm biểu thức chính quy; nếu không có, kiểm bằng checklist mục 7.

**Bước 6. Dựng cây phiên bản và gộp nhánh rẽ.** Cột F (`dua_tren`) ghi mỗi tệp được sửa từ bản nào; khi dọn hồ sơ thật, hỏi người gửi để điền cột này. Ở cột K, đếm số tệp cùng sửa từ một bản: `=COUNTIF(F:F;A2)`. Bản có số ≥ 2 là điểm rẽ nhánh. Với dữ liệu mẫu: V02 có 2 (V03, V04). Mở V04, chép phần "sửa mục tiêu" vào tệp chung, đề nghị PHT xác nhận bằng nhận xét, đặt tên phiên bản `v0.4 – gộp phần sửa mục tiêu của PHT và ý kiến tổ B`.

| Tệp cũ | Xử lý | Tên mới |
|---|---|---|
| V01 | Giữ làm mốc | `20270104_KH_BoiDuongCDS_v0.1_DuThao` |
| V02 | Giữ làm mốc | `20270104_KH_BoiDuongCDS_v0.2_DuThao` |
| V03 | Giữ làm mốc | `20270105_KH_BoiDuongCDS_v0.3_DuThao` |
| V04 | Gộp vào v0.4, không giữ tên riêng | — |
| V05, V06 | Là nền của v0.4 | `20270107_KH_BoiDuongCDS_v0.4_DuThao` |
| V07 | Không dùng; ảnh chữ ký | — |

**Bước 7. Rà thể thức, trình và ký số.** Văn thư rà thể thức theo văn bản về công tác văn thư và hướng dẫn của cấp quản lý. PHT duyệt nội dung. Đặt `v1.0`, đổi trạng thái `TrinhKy`, xuất PDF, chuyển vào `02_TrinhKy`. Hiệu trưởng (hoặc người được giao thẩm quyền) ký số qua hệ thống được cấp phép của đơn vị: thiết bị ký hoặc dịch vụ ký từ xa.
- Không chèn hình chữ ký vào tệp rồi gọi là "đã ký".
- Bị trả lại: sửa thành v1.1, v1.2 ở `01_DuThao`; trình lại thành v2.0.

**Bước 8. Kiểm chữ ký số, phát hành và lưu.** Mở PDF đã ký bằng trình đọc có chức năng kiểm chữ ký, mở bảng **Chữ ký**. Cần thấy: tên người ký trong chứng thư, thời điểm ký, thông báo tài liệu chưa bị thay đổi sau khi ký. Văn thư đăng ký văn bản đi theo quy định, chuyển tệp `20270108_KH_BoiDuongCDS_v1.0_DaKy.pdf` vào `03_DaKy`, gửi **liên kết chỉ xem**. Xóa ảnh V07 khỏi nhóm tin nhắn theo quy chế của trường và ghi chú lý do.
- Lỗi thường gặp: chỉ thấy hình chữ ký trên trang mà không có bảng chữ ký. Đó là ảnh, không phải chữ ký số.

Khác biệt Microsoft 365: dùng Word trực tuyến trên OneDrive/SharePoint; góp ý bằng **Theo dõi thay đổi** và **Chú thích**; lịch sử ở **Tệp → Thông tin → Lịch sử phiên bản**. Tên nút có thể khác theo phiên bản.

**SOP luồng dự thảo (bản tóm tắt):**

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Cấp mã hồ sơ, tạo thư mục, phân quyền | Văn thư | PHT | Trong ngày nhận yêu cầu |
| 2 | Soạn v0.1 trên tệp dùng chung | Người soạn | Tổ trưởng/bộ phận | Theo kế hoạch |
| 3 | Góp ý bằng bình luận/đề xuất | Người góp ý | Tổ trưởng | 2 ngày làm việc |
| 4 | Gộp góp ý, đặt tên phiên bản, xử lý nhánh rẽ | Người soạn | Tổ trưởng | 1 ngày làm việc |
| 5 | Rà thể thức | Văn thư | Văn thư | 1 ngày làm việc |
| 6 | Duyệt nội dung, chốt v1.0_TrinhKy | PHT | PHT | 1 ngày làm việc |
| 7 | Ký số, phát hành, đăng ký, lưu `03_DaKy` | HT (ký), văn thư | HT | Theo thẩm quyền |

## 6. Thực hành có hướng dẫn

Đầu vào: tệp `ds-nhat-ky-du-thao` (7 dòng), mẫu `tpl-phieu-luan-chuyen-du-thao`, câu lệnh `p-m03`, Lab L03.

1. Mở tệp CSV bằng bảng tính. Thêm 3 cột kiểm tên ở Bước 5. Ghi kết quả: số tên đúng (đáp án 0/7), số tệp cần đổi tên vì chữ cấm (đáp án 5).
2. Thêm cột đếm `=COUNTIF(F:F;A2)`. Tìm bản rẽ nhánh (đáp án V02). Viết một câu: phần sửa nào có nguy cơ mất (đáp án: phần sửa mục tiêu của PHT ở V04).
3. Tự lập bảng tên mới như Bước 6, so với đáp án.
4. Tạo một tệp văn bản giả trong thư mục thử nghiệm, đặt tên theo quy tắc, nhờ một đồng nghiệp góp ý bằng chế độ đề xuất, rồi đặt tên phiên bản v0.2.
5. Điền phiếu luân chuyển cho văn bản giả: đủ 7 bước, mỗi bước một người chịu trách nhiệm và hạn.
6. Mở câu lệnh `p-m03`, điền biến *truong*, *ten_van_ban*, *ma_ho_so*, *loai_van_ban*, *ten_ngan*, *nhat_ky* bằng ví dụ có sẵn. Nếu dùng AI được phép, đối chiếu cây phiên bản AI đưa ra với kết quả bước 2.
7. Mở Lab L03, làm bài nhận diện 7 lãng phí: xếp "gửi lại bản sửa qua tin nhắn" vào **làm lại**, "đi tìm bản mới nhất" vào **tìm hồ sơ**, "chờ hiệu trưởng về ký giấy" vào **chờ ký**.

Chỉ thực hành ký số trên tệp giả, bằng tài khoản thử nghiệm do đơn vị cung cấp (nếu có). Không thử ký bằng chứng thư thật của người khác.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (dòng ghi trong sổ/hệ thống văn bản đi, dữ liệu giả lập):

> Hồ sơ 2027-KH-03 – Kế hoạch bồi dưỡng chuyển đổi số học kỳ II. Lịch sử: v0.1 (04/01) → v0.2 góp ý tổ A → v0.3 thêm lịch → v0.4 gộp phần sửa của PHT và tổ B → v1.0 trình ký (07/01) → ký số 08/01. Tệp phát hành: `20270108_KH_BoiDuongCDS_v1.0_DaKy.pdf` trong `03_DaKy`, liên kết chỉ xem. Tệp V01–V07 cũ đã được thay bằng liên kết này; ảnh chữ ký V07 đã gỡ khỏi nhóm tin nhắn.

Checklist trước khi trình ký:

- [ ] Chỉ có một tệp dự thảo, mọi người góp ý trên tệp đó.
- [ ] Tên tệp đúng quy tắc; trạng thái `TrinhKy`.
- [ ] Lịch sử phiên bản liền mạch; không còn nhánh rẽ chưa gộp.
- [ ] Mọi đề xuất đã được chấp nhận hoặc trả lời lý do.
- [ ] Phiếu luân chuyển đã ghi người xem và phiên bản đã xem ở từng bước.
- [ ] Văn thư đã rà thể thức.
- [ ] Không có ảnh chữ ký trong tệp.
- [ ] Dữ liệu cá nhân (nếu có) ở mức cần thiết, đúng người xem.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Nhật ký 7 tệp mẫu | 0/7 tên đúng; 5 tệp có chữ cấm; 1 điểm rẽ nhánh ở V02; V07 bị loại vì là ảnh |
| 2 | `KH boi duong final2.docx` | Cột H: FALSE; cột J: ĐỔI TÊN |
| 3 | `20270105_KH_BoiDuongCDS_v0.3_DuThao.docx` | Cột H: TRUE; cột I: 0.3 |
| 4 | `20270105_KH_BoiDuongCDS_v0.3_Final.docx` | Cột H: FALSE (trạng thái không hợp lệ); cột J: ĐỔI TÊN |
| 5 | HT trả lại bản v1.0 | Bản sửa là v1.1_DuThao; trình lại là v2.0_TrinhKy |
| 6 | Tệp Word có chèn hình chữ ký | Trình đọc không có bảng chữ ký → không phải chữ ký số, không phát hành |
| 7 | PDF ký số giả lập bị sửa một chữ sau khi ký | Trình đọc báo chữ ký không còn hợp lệ hoặc tài liệu đã thay đổi |
| 8 | Hai người cùng sửa tệp trực tuyến một lúc | Lịch sử ghi cả hai người; không sinh nhánh rẽ |

Cách phát hiện sai nhanh: nếu một người hỏi "bản nào mới nhất?", hồ sơ đang có nhiều hơn một nguồn. Nếu số phiên bản nhảy lùi (v0.4 rồi v0.3), có người sửa trên bản cũ.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: văn bản cần ý kiến của nhiều bộ phận cùng lúc. Mở góp ý song song trên cùng tệp với một hạn chung, giao một người gộp. Điều kiện khó khăn: mất mạng nhiều ngày, dùng bản giấy kẹp phiếu luân chuyển, mỗi người góp ý bằng bút màu khác và ký nháy ở lề; người soạn gộp vào bản điện tử khi có mạng và ghi "v0.x – gộp góp ý bản giấy ngày …".

### Mầm non
Văn bản thường gặp: kế hoạch tổ chức ngày hội, thông báo thực đơn, kế hoạch thu chi. Thông báo gửi phụ huynh cũng đi qua luồng dự thảo – duyệt, không gửi bản nháp vào nhóm phụ huynh. Không đính ảnh trẻ vào dự thảo. Thể thức theo văn bản về công tác văn thư và hướng dẫn của cấp quản lý; điều lệ trường mầm non là văn bản riêng.

### Tiểu học
Văn bản thường gặp: kế hoạch dạy học của tổ khối, kế hoạch bồi dưỡng, biên bản sinh hoạt chuyên môn. Học bạ số ký số trên hệ thống học bạ theo TT 70/2026 (Điều 9 – ký số); đó là hồ sơ riêng, không đi qua luồng dự thảo văn bản này và không lưu ở thư mục `01_DuThao`. Đánh giá học sinh theo TT 27/2020 đã được TT 89/2026 sửa đổi; dự thảo kế hoạch không ghi nhận xét từng học sinh.

### THCS
Văn bản thường gặp: biên bản họp hội đồng, quyết định thành lập ban/hội đồng, kế hoạch kiểm tra nội bộ. Biên bản họp cần phân biệt "quyết định đã thống nhất" với "ý kiến đề xuất" trước khi trình ký (có thể dùng câu lệnh p-r03 cho bước này). Tổ trưởng chuyên môn là người góp ý (C), không phải người ký.

### THPT
Văn bản thường gặp: giấy xác nhận học sinh, kế hoạch ôn tập lớp 12, quy chế nội bộ. Giấy xác nhận có dữ liệu cá nhân học sinh: chỉ người soạn và người ký xem được thư mục, không đưa lên AI công cộng. Quy trình không giấy tờ qua eOffice và ký số chỉ thực hiện trên hệ thống được cấp phép; không gửi ảnh chụp giấy xác nhận có hình chữ ký cho phụ huynh như bản chính.

**Cảnh báo pháp lý:** NĐ 30/2020/NĐ-CP là văn bản về công tác văn thư; bài không trích điều khoản và người làm văn thư đối chiếu nguyên văn khi rà thể thức, đăng ký, lưu. Giá trị pháp lý của văn bản điện tử và chữ ký số theo quy định hiện hành về giao dịch điện tử và chữ ký số (cần kiểm tra văn bản). TT 70/2026 (Điều 9) có nội dung ký số học bạ. Điều lệ trường (TT 15/2026, Điều 21 khoản 4) hướng hồ sơ quản lý dạng điện tử là chủ yếu, áp dụng cho tiểu học, THCS, THPT. Dự thảo có dữ liệu cá nhân chỉ chia sẻ đúng phạm vi, mục đích (Luật 91/2025, Điều 3). Thời hạn lưu dự thảo và bản chính theo quy định về lưu trữ hiện hành (cần kiểm tra văn bản). Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (đo theo bộ phận, không xếp hạng người soạn; baseline lấy từ 2 văn bản gần nhất): số tệp dự thảo gửi qua tin nhắn/email cho một văn bản (mẫu: 7); số nhánh rẽ (mẫu: 1); số ngày từ v0.1 đến bản đã ký; số lần bị trả lại vì thể thức; số văn bản phát hành bằng ảnh chữ ký (đích: 0). Mục tiêu ví dụ: sau 4 văn bản, số tệp gửi đính kèm về 0; không hứa trước số ngày rút ngắn.

## 9. Hướng dẫn lại

Kịch bản 15 phút cho văn thư hoặc PHT hướng dẫn tổ trưởng (người được hướng dẫn tự thao tác, người hướng dẫn chỉ hỏi):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–3 | Vấn đề: chiếu bảng 7 tệp, hỏi "bản nào là bản chính?" | "Phần sửa của PHT đang ở đâu?" |
| 3–7 | Demo: mở một tệp dùng chung, bật chế độ đề xuất, đặt tên phiên bản v0.2 | "Vì sao không tải về sửa?" |
| 7–12 | Người học tự góp ý một câu trên tệp giả, người soạn chấp nhận, đặt tên v0.3 | "Tên tệp mới phải đổi ở chỗ nào?" |
| 12–15 | Kiểm: so một PDF ký số giả với một tệp có ảnh chữ ký trong trình đọc | "Nhìn vào đâu để biết là chữ ký số? Ai ký bản này?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi danh sách tên tệp trong thư mục tổ mình, kiểm bằng ba cột công thức Bước 5, đánh dấu tệp cần đổi tên. Hỗ trợ 1:1: với người quen gửi tệp qua tin nhắn, ngồi cạnh và cùng gửi **liên kết** lần đầu; người hỗ trợ hỏi "người nhận sẽ sửa ở đâu?" thay vì tự bấm.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức trong bài (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Rubric dùng để tự cải tiến, không xếp loại người.

Minh chứng nộp vào **P3**: ảnh cây thư mục 3 tầng (dữ liệu giả), ảnh lịch sử phiên bản có ít nhất 3 mốc đặt tên, phiếu luân chuyển đã điền đủ 7 bước, bảng kiểm tên tệp trước/sau của 7 tệp mẫu, một dòng ghi chú bạn đã kiểm bảng chữ ký trên PDF giả.

Hành động tiếp theo: trong 2 tuần, áp quy tắc cho văn bản kế tiếp của trường và ghi số tệp gửi đính kèm; trong 30 ngày, đề xuất Ban Giám hiệu ban hành quy tắc đặt tên và cây thư mục chung.
