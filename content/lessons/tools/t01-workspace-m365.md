---
id: tool-t01-workspace-m365
kind: tool
code: T01
title: Google Workspace và Microsoft 365 cho việc chung của trường
summary: Thư mục chung mỗi người tạo một kiểu, liên kết mở cho "bất kỳ ai", báo cáo nằm trong Gmail cá nhân. Bài này dựng một cây thư mục công vụ, phân quyền xem/chỉnh theo vai trò, đặt lịch nhắc, nối biểu mẫu với bảng tính và chốt thành SOP báo cáo tuần.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM, NV]
proficiency: co-ban
objectives:
  - Dựng cây thư mục công vụ 3 cấp có quy tắc đặt tên và chủ sở hữu là tài khoản của trường
  - Lập ma trận quyền xem/nhận xét/chỉnh sửa cho 5 vai trò và kiểm thử bằng ít nhất 4 ca truy cập
  - Đặt lịch nhắc lặp hằng tuần, nối biểu mẫu với bảng tính, khóa vùng tổng hợp và ghi vào SOP báo cáo tuần
prerequisites:
  - Tài khoản công vụ Google Workspace hoặc Microsoft 365 do trường/Phòng/Sở cấp (không dùng tài khoản cá nhân)
  - Máy tính Windows, macOS hoặc ChromeOS; trình duyệt Chrome, Edge, Firefox hoặc Safari bản mới
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L04]
promptIds: [p-r02]
resourceIds: [tpl-t01-thu-muc-phan-quyen, tpl-sop-bao-cao-tuan, ds-bao-cao-tuan]
legalRefs:
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: nd356-2025
    article: Điều 4 khoản 2 – phân quyền, giới hạn truy cập
keywords: [google drive, onedrive, sharepoint, teams, thư mục chung, phân quyền, chia sẻ, người xem, người chỉnh sửa, google lịch, outlook, biểu mẫu, bảng tính, tài khoản công vụ, workspace, microsoft 365]
assessment:
  rubric:
    - criterion: Cây thư mục và tên tệp
      levels:
        - Tệp rải rác, không có thư mục chung
        - Có thư mục chung nhưng đặt tên tùy người, chủ sở hữu là tài khoản cá nhân
        - Cây 3 cấp, quy tắc tên thống nhất, chủ sở hữu là tài khoản công vụ
        - Như mức 2, có người phụ trách từng nhánh và lịch rà soát cuối học kỳ
    - criterion: Phân quyền
      levels:
        - Liên kết mở cho bất kỳ ai
        - Giới hạn trong trường nhưng mọi người đều chỉnh sửa được
        - Quyền theo vai trò, tối thiểu cần thiết, có ma trận ghi lại
        - Như mức 2, đã kiểm thử bằng tài khoản thử và tắt quyền chia sẻ lại của người chỉnh sửa
    - criterion: Lịch, biểu mẫu, bảng tính
      levels:
        - Chưa dùng
        - Có biểu mẫu hoặc lịch nhưng rời rạc
        - Lịch nhắc lặp, biểu mẫu nối bảng tính, vùng tổng hợp được khóa
        - Như mức 2, các liên kết được ghi đủ vào SOP và có người dự phòng
  questions:
    - q: Thư mục "02_BaoCaoTuan" đặt chế độ "Bất kỳ ai có đường liên kết đều có thể xem". Rủi ro chính là gì?
      options:
        - Không có rủi ro vì chỉ xem, không sửa được
        - Liên kết bị chuyển tiếp thì người ngoài trường đọc được, kể cả tệp thêm vào sau
        - Chỉ làm chậm tốc độ mở tệp
      answer: 1
      explain: Quyền xem vẫn là lộ thông tin. Quyền đặt ở thư mục được tệp con kế thừa, nên tệp thêm sau cũng lộ. Đặt "Bị hạn chế" hoặc "trong tổ chức".
    - q: GV A tạo thư mục tổ bằng Gmail cá nhân rồi chia sẻ cho cả tổ. Khi GV A chuyển công tác, điều gì dễ xảy ra?
      options:
        - Thư mục tự chuyển sang tài khoản trường
        - Không ảnh hưởng gì
        - Trường có thể mất quyền kiểm soát hoặc mất cả thư mục vì chủ sở hữu là cá nhân
      answer: 2
      explain: Chủ sở hữu quyết định xóa, chuyển, chia sẻ. Thư mục công vụ phải do tài khoản trường hoặc Drive dùng chung/nhóm Teams sở hữu.
    - q: Tổ trưởng cần gửi số liệu nhưng không được sửa bảng tổng hợp. Cách nào đúng?
      options:
        - Tổ trưởng điền biểu mẫu; bảng tính chỉ PHT sửa, BGH xem
        - Cho tổ trưởng quyền Người chỉnh sửa bảng tính
        - Gửi bảng tính qua tin nhắn cho mọi người tự cập nhật
      answer: 0
      explain: Biểu mẫu là cửa vào dữ liệu; bảng tính là nơi tổng hợp. Tách hai việc thì không ai vô tình xóa công thức.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị và CNTT
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường giả lập) đã có tài khoản công vụ cho cán bộ, giáo viên. Nhưng sau một học kỳ, thư mục chung trông như thế này:

- Có ba thư mục cùng tên "Báo cáo", do ba người tạo, không ai biết bản nào đúng.
- Tổ C để thư mục ở chế độ "bất kỳ ai có đường liên kết", liên kết được dán vào nhóm tin nhắn có cả người ngoài trường.
- Tổ trưởng tổ B có quyền chỉnh sửa bảng tổng hợp và vô tình xóa cột công thức; Phó hiệu trưởng (PHT) mất một buổi dựng lại.
- Kế hoạch tổ A nằm trong Gmail cá nhân của GV A. GV A chuyển trường, kế hoạch đi theo.
- Hạn nộp báo cáo chỉ nhắc miệng, mỗi tuần có một tổ quên.

Hệ quả: dữ liệu nội bộ có thể lộ ra ngoài, hồ sơ mất khi người đi, PHT làm lại việc đã làm. Phần mềm không có lỗi; lỗi nằm ở cách tổ chức thư mục, quyền và nhịp nhắc việc.

Bài đi qua ba lớp: **hiểu công nghệ** (tài khoản, chủ sở hữu, quyền kế thừa), **thao tác** (tạo cây thư mục, chia sẻ, lịch, biểu mẫu, bảng tính) và **tạo sản phẩm** (SOP báo cáo tuần có đủ liên kết và ma trận quyền). Mọi tên người, tổ, số liệu trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

**Lớp 1 – Hiểu công nghệ.** Google Workspace và Microsoft 365 là hai "văn phòng trên mạng". Mỗi bộ gồm thư điện tử, lưu trữ tệp, lịch, biểu mẫu, bảng tính, soạn thảo. Tài khoản **công vụ** do tổ chức quản lý: quản trị viên tạo, khóa, chuyển giao được. Tài khoản **cá nhân** do một người giữ, trường không can thiệp được.

Ẩn dụ: cây thư mục chung là **tủ hồ sơ của trường**. Chủ sở hữu là người giữ chìa khóa tủ. Quyền chia sẻ là danh sách ai được mở ngăn nào, chỉ đọc hay được viết vào. Đặt quyền ở ngăn lớn thì mọi tập hồ sơ trong ngăn theo cùng quyền đó (gọi là **kế thừa**).

| Thuật ngữ | Nghĩa | Hay nhầm với |
|---|---|---|
| Chủ sở hữu (Owner) | Tài khoản có quyền cao nhất, xóa hoặc chuyển được tệp | Người tạo ra nội dung |
| Người xem (Viewer) / Có thể xem | Đọc, tải về (nếu không bị tắt) | "Không ảnh hưởng gì": xem vẫn là đọc được dữ liệu |
| Người nhận xét (Commenter) | Đọc và ghi nhận xét, không sửa nội dung | Người chỉnh sửa |
| Người chỉnh sửa (Editor) / Có thể chỉnh sửa | Sửa, xóa, thường chia sẻ lại được | Quyền "an toàn vì cùng trường" |
| Drive dùng chung / Thư viện SharePoint, nhóm Teams | Kho thuộc tổ chức, người rời đi thì tệp ở lại | Thư mục "Được chia sẻ với tôi" |
| Biểu mẫu → bảng tính | Mỗi lần gửi biểu mẫu thành một dòng trong bảng | Gửi tệp bảng tính cho mọi người cùng điền |

Ví dụ đúng: thư mục "03_To_A" thuộc Drive dùng chung của trường, tổ A có quyền chỉnh sửa, BGH có quyền xem, quyền truy cập chung "Bị hạn chế".

Phản ví dụ: thư mục "Tổ A" trong Drive cá nhân của GV A, chia sẻ "bất kỳ ai có đường liên kết đều có thể chỉnh sửa". Ai cầm liên kết cũng xóa được, và trường không thu hồi được khi GV A nghỉ.

Nguyên tắc **đặc quyền tối thiểu**: mỗi người chỉ nhận quyền vừa đủ để làm việc. Đây cũng là tinh thần phân quyền, giới hạn truy cập dữ liệu (NĐ 356/2025, Điều 4 khoản 2) và nguyên tắc xử lý dữ liệu đúng mục đích (Luật 91/2025, Điều 3).

## 3. Quan sát trực quan

Quan sát hình dưới và trả lời: (a) quyền đặt ở bước nào sẽ áp cho mọi tệp con? (b) ô nào phải đổi để người ngoài trường không mở được? (c) vai trò nào cho tổ trưởng khi chỉ cần đọc bản phát hành?

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="t01-fig1-t t01-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="t01-fig1-t">Mockup kho tệp và hộp thoại chia sẻ, đánh số theo bước</title>
<desc id="t01-fig1-d">Bên trái là kho tệp giản lược: nút Mới (số 1), cây thư mục 00_TruongMinhHoa gồm 01_BanGiamHieu, 02_BaoCaoTuan, 03_To_A đến 07_To_E, 08_VanThu (số 2). Thư mục 02_BaoCaoTuan được chọn, nút Chia sẻ ở trên (số 3). Bên phải là hộp thoại chia sẻ: ô thêm nhóm (số 4), danh sách người có quyền với vai trò Người chỉnh sửa cho PHT, Người xem cho BGH (số 5), phần Quyền truy cập chung đặt Bị hạn chế (số 6).</desc>
<style>.f{fill:#fff;stroke:#1f3a5f;stroke-width:1.5}.g{fill:#eef3f8;stroke:#1f3a5f}.s{fill:#e6f4f1;stroke:#0f766e;stroke-width:1.5}.t{font:13px system-ui,sans-serif;fill:#10233f}.b{font:600 13px system-ui,sans-serif;fill:#10233f}.n{font:700 12px system-ui,sans-serif;fill:#fff}.c{fill:#b45309}</style>
<rect x="5" y="5" width="710" height="290" rx="8" class="g"/>
<rect x="15" y="15" width="300" height="270" rx="6" class="f"/>
<rect x="25" y="25" width="70" height="26" rx="13" class="s"/><text x="40" y="43" class="b">+ Mới</text>
<circle cx="105" cy="38" r="10" class="c"/><text x="101" y="42" class="n">1</text>
<text x="25" y="75" class="b">00_TruongMinhHoa_2026-2027</text>
<text x="40" y="97" class="t">01_BanGiamHieu</text>
<rect x="35" y="104" width="190" height="22" rx="4" class="s"/><text x="40" y="120" class="b">02_BaoCaoTuan</text>
<text x="40" y="145" class="t">03_To_A … 07_To_E</text>
<text x="40" y="168" class="t">08_VanThu</text>
<text x="40" y="191" class="t">09_ChiaSeToanTruong</text>
<circle cx="250" cy="145" r="10" class="c"/><text x="246" y="149" class="n">2</text>
<rect x="235" y="25" width="70" height="26" rx="4" class="f"/><text x="246" y="43" class="b">Chia sẻ</text>
<circle cx="225" cy="38" r="10" class="c"/><text x="221" y="42" class="n">3</text>
<text x="25" y="250" class="t">Tên tệp: 2027-03-12_BaoCao_T10_v1</text>
<rect x="335" y="15" width="370" height="270" rx="6" class="f"/>
<text x="350" y="40" class="b">Chia sẻ "02_BaoCaoTuan"</text>
<rect x="350" y="52" width="300" height="28" rx="4" class="f"/><text x="358" y="71" class="t">Thêm người hoặc nhóm…</text>
<circle cx="668" cy="66" r="10" class="c"/><text x="664" y="70" class="n">4</text>
<text x="350" y="105" class="b">Người có quyền truy cập</text>
<text x="350" y="128" class="t">Nhóm PHT (tài khoản trường)</text><text x="560" y="128" class="t">Người chỉnh sửa ▾</text>
<text x="350" y="150" class="t">Nhóm BGH</text><text x="560" y="150" class="t">Người xem ▾</text>
<circle cx="668" cy="139" r="10" class="c"/><text x="664" y="143" class="n">5</text>
<text x="350" y="185" class="b">Quyền truy cập chung</text>
<rect x="350" y="195" width="300" height="28" rx="4" class="s"/><text x="358" y="214" class="t">Bị hạn chế (chỉ người được thêm)</text>
<circle cx="668" cy="209" r="10" class="c"/><text x="664" y="213" class="n">6</text>
<text x="350" y="250" class="t">Tránh: "Bất kỳ ai có đường liên kết"</text>
<text x="350" y="272" class="t">Vòng cam đánh số = thứ tự thao tác ở mục 5</text>
</svg>
<figcaption>Hình 1. Kho tệp và hộp thoại chia sẻ, đánh số theo bước 1–6 ở mục 5 (mockup minh họa, không phải ảnh chụp màn hình; dữ liệu giả lập).</figcaption>
</figure>

Đáp án: (a) bước 3, chia sẻ ở thư mục cha thì tệp con kế thừa; (b) ô số 6; (c) Người xem. Microsoft 365 có cùng ý tưởng nhưng chọn quyền ở mục "Cài đặt liên kết" và hai mức "Có thể xem"/"Có thể chỉnh sửa".

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: thư mục, quyền, lịch, biểu mẫu thủ công | Làm theo mục 5 | Tùy gói tài khoản của trường; kiểm tra trang chính thức tại thời điểm dùng | Trình duyệt, ứng dụng di động | Phải tự rà quyền định kỳ | **Mặc định**, làm một lần dùng cả năm |
| AI chat | Gợi ý cây thư mục, quy tắc đặt tên từ danh sách tổ (không dán tên người, email) | Miễn phí/trả phí tùy dịch vụ | Cần mạng | Không biết cấu hình thật của trường | Khi cần bản nháp cấu trúc |
| AI Agent / trợ lý tích hợp trong bộ ứng dụng | Tóm tắt tệp, gợi ý công thức nếu trường được bật | Tùy gói; kiểm tra trang chính thức | Do quản trị viên bật/tắt | Có thể đọc tệp trong phạm vi quyền của người dùng | Chỉ khi quản trị viên đã đánh giá và cho phép |
| Nền tảng sẵn có của ngành (phần mềm quản lý trường) | Lưu hồ sơ theo chức năng có sẵn | Theo hợp đồng | Theo phân quyền hệ thống | Không thay được thư mục làm việc chung | Hồ sơ đã có chức năng chuyên biệt |

Chọn Google Workspace hay Microsoft 365 không phải việc của bài này: dùng bộ mà trường đã được cấp. Khác biệt chính cần biết:

| Việc | Google Workspace | Microsoft 365 |
|---|---|---|
| Kho tệp chung | Drive dùng chung (nếu gói có) | Nhóm Teams / thư viện SharePoint; OneDrive cho tệp cá nhân |
| Mức quyền | Người xem, Người nhận xét, Người chỉnh sửa | Có thể xem, Có thể chỉnh sửa (thêm "Có thể xem xét" ở một số nơi) |
| Biểu mẫu → bảng | Google Biểu mẫu → Liên kết với Trang tính | Microsoft Forms → Mở trong Excel |
| Lịch | Google Lịch | Lịch Outlook / lịch nhóm Teams |
| Khóa vùng | Bảo vệ trang tính và dải ô | Bảo vệ trang tính / Cho phép chỉnh sửa phạm vi |

## 5. Cầm tay chỉ việc

**Lớp 2 – Thao tác.**

| Thông tin công cụ | Nội dung |
|---|---|
| Hệ điều hành, trình duyệt | Windows 10/11, macOS, ChromeOS; Chrome, Edge, Firefox, Safari bản mới. Điện thoại chỉ dùng để xem, không dựng quyền trên điện thoại |
| Tài khoản cần có | Tài khoản công vụ; một tài khoản thử (do quản trị viên cấp) để kiểm thử quyền |
| Miễn phí/trả phí | Tùy gói trường được cấp (ví dụ gói cho giáo dục); kiểm tra trang chính thức tại thời điểm dùng |
| Ngày kiểm | Ngày kiểm: chưa kiểm trên tài khoản thật (biên soạn 16/12/2026) |

Tên nút theo hiểu biết chung về giao diện tiếng Việt; chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Số trong ngoặc ứng với vòng cam ở Hình 1.

**Bước 1. Tạo thư mục gốc (①).** Mở Google Drive → **Drive dùng chung** → **Mới** → đặt tên `00_TruongMinhHoa_2026-2027`. Microsoft 365: trong Teams tạo nhóm "Trường Minh Họa – Điều hành", mở thẻ **Tệp**.
- Kết quả: thư mục gốc hiện tên trường và năm học, chủ sở hữu là kho chung.
- Lỗi thường gặp: không thấy mục Drive dùng chung. Cách sửa: gói hoặc quyền chưa bật; hỏi quản trị viên, tạm tạo trong tài khoản công vụ của PHT (không phải Gmail cá nhân) và ghi vào SOP để chuyển sau.

**Bước 2. Dựng cây 3 cấp (②).** Trong thư mục gốc, tạo: `01_BanGiamHieu`, `02_BaoCaoTuan` (bên trong `BieuMau`, `DuLieu`, `PhatHanh`), `03_To_A` … `07_To_E`, `08_VanThu`, `09_ChiaSeToanTruong`. Quy tắc tên tệp: `NămThángNgày_Loại_NộiDung_vSố`, ví dụ `2027-03-12_BaoCao_T10_v1`.
- Kết quả: sắp xếp theo tên thì thư mục đúng thứ tự số.
- Lỗi thường gặp: dùng dấu "/" hoặc ":" trong tên, đồng bộ về máy bị lỗi. Cách sửa: chỉ dùng chữ, số, gạch dưới, gạch nối.

**Bước 3. Chia sẻ thư mục theo nhóm (③ ④).** Chọn `02_BaoCaoTuan` → **Chia sẻ** → ô **Thêm người hoặc nhóm** → nhập tên nhóm do quản trị viên tạo (ví dụ nhóm PHT, nhóm BGH). Thêm theo nhóm thay vì từng người để khi đổi nhân sự chỉ sửa nhóm.
- Microsoft 365: **Chia sẻ** → **Cài đặt liên kết** → "Những người cụ thể", hoặc thêm vào nhóm Teams.
- Lỗi thường gặp: chia sẻ ở từng tệp lẻ, sau này không biết ai có quyền gì. Cách sửa: chia sẻ ở thư mục, tệp con kế thừa; ghi vào ma trận quyền.

**Bước 4. Chọn vai trò (⑤) và tắt chia sẻ lại.** Nhóm PHT: **Người chỉnh sửa**; nhóm BGH: **Người xem** ở `DuLieu`, **Người chỉnh sửa** ở `PhatHanh`; tổ trưởng: không có quyền ở `DuLieu`, **Người xem** ở `PhatHanh`. Mở biểu tượng bánh răng trong hộp thoại, bỏ chọn "Người chỉnh sửa có thể thay đổi quyền và chia sẻ" (nếu có).
- Kết quả: danh sách quyền khớp ma trận ở tài nguyên `tpl-t01-thu-muc-phan-quyen`.
- Lỗi thường gặp: cho tổ trưởng chỉnh sửa `DuLieu` "cho tiện". Cách sửa: tổ trưởng chỉ gửi qua biểu mẫu (Bước 7).

**Bước 5. Quyền truy cập chung (⑥).** Ở phần **Quyền truy cập chung**, chọn **Bị hạn chế**. Với `09_ChiaSeToanTruong`, chọn "trong tổ chức" + **Người xem**. Microsoft 365: chọn "Những người trong [tổ chức] có liên kết".
- Kết quả: tài khoản ngoài trường mở liên kết thì bị yêu cầu xin quyền.
- Lỗi thường gặp: để "Bất kỳ ai có đường liên kết". Cách sửa: đổi ngay, rồi rà mục "Hoạt động" xem ai đã mở.

**Bước 6. Lịch nhắc lặp.** Google Lịch → **Tạo** → **Sự kiện** "Hạn nộp báo cáo tuần", thứ Sáu 15:00–15:15 → chọn **Hằng tuần vào thứ Sáu** → thêm nhóm tổ trưởng làm khách → **Thêm thông báo** 60 phút trước → dán liên kết biểu mẫu vào mô tả. Outlook: **Sự kiện mới** → **Lặp lại** → Hằng tuần.
- Kết quả: mọi tổ trưởng thấy sự kiện lặp trên lịch của mình.
- Lỗi thường gặp: tạo sự kiện riêng mỗi tuần, tuần nghỉ lễ vẫn nhắc. Cách sửa: một chuỗi lặp, xóa riêng lần rơi vào ngày nghỉ.

**Bước 7. Biểu mẫu nối bảng tính.** Tạo biểu mẫu trong `02_BaoCaoTuan/BieuMau` theo bài M04 (Tuần, Tổ, Kế hoạch, Hoàn thành, Vướng mắc). **Cài đặt** → bật giới hạn người dùng trong tổ chức. Thẻ **Câu trả lời** → **Liên kết với Trang tính** → lưu bảng vào `DuLieu`. Microsoft Forms: **Cài đặt** → "Chỉ những người trong tổ chức của tôi mới có thể trả lời"; **Câu trả lời** → **Mở trong Excel** (tệp nằm cùng nơi lưu biểu mẫu nhóm).
- Lỗi thường gặp: biểu mẫu tạo trong tài khoản cá nhân, bảng phản hồi ở chỗ khác. Cách sửa: tạo biểu mẫu ngay trong thư mục chung.

**Bước 8. Khóa vùng tổng hợp.** Trong bảng tính: **Dữ liệu** → **Bảo vệ trang tính và dải ô** → chọn trang "TongHop" → **Hạn chế người có thể chỉnh sửa** → chỉ PHT. Excel: **Xem lại** → **Bảo vệ trang tính** (hoặc **Quản lý bảo vệ** trên bản web).
- Kết quả: người khác bấm vào ô công thức thì bị chặn hoặc cảnh báo.

**Bước 9. Kiểm thử bằng tài khoản thử.** Đăng nhập tài khoản thử ở cửa sổ ẩn danh, thử mở từng thư mục theo bảng ca kiểm thử ở mục 7. Ghi kết quả.

## 6. Thực hành có hướng dẫn

**Lớp 3 – Tạo sản phẩm: SOP báo cáo tuần.**

Đầu vào:
- Tài nguyên `tpl-t01-thu-muc-phan-quyen` (Markdown in được): cây thư mục mẫu, ma trận quyền để điền, checklist lịch/biểu mẫu/bảng tính.
- Tài nguyên `tpl-sop-bao-cao-tuan`: SOP 7 bước của bài M04, còn trống phần liên kết và quyền.
- Dữ liệu giả `ds-bao-cao-tuan` để thử bảng tính.

Các bước tự làm:

1. Điền cây thư mục của trường mình vào tài nguyên `tpl-t01-thu-muc-phan-quyen` (thay tổ A–E bằng tổ thật, không ghi tên người).
2. Điền ma trận quyền: 5 vai trò (BGH, PHT, tổ trưởng, GV, văn thư) × các thư mục. Ô nào để trống nghĩa là không có quyền.
3. Dựng trên tài khoản công vụ theo mục 5, hoặc nếu chưa có tài khoản, mở **Lab L04** để chạy thử phần biểu mẫu–tổng hợp với dữ liệu mẫu.
4. Nhập dữ liệu giả `ds-bao-cao-tuan` qua biểu mẫu 5 lần (mỗi tổ một lần, tổ E bỏ qua), xem bảng tính.
5. Dán vị trí (đường dẫn thư mục, không dán liên kết mở công khai) của biểu mẫu, bảng tính, thư mục phát hành và lịch nhắc vào SOP.
6. (Tùy chọn) Dùng prompt `p-r02` để viết nháp nhận xét tuần từ bảng tổng hợp; biến cần điền là *tuần*, *trường*, *danh sách tổ*, *bảng dữ liệu*.

Sản phẩm nộp: SOP báo cáo tuần đã có liên kết nội bộ, ma trận quyền, kết quả 6 ca kiểm thử.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (rút gọn):

| Thư mục | BGH | PHT | Tổ trưởng | GV | Văn thư | Truy cập chung |
|---|---|---|---|---|---|---|
| 01_BanGiamHieu | Chỉnh sửa | Chỉnh sửa | — | — | — | Bị hạn chế |
| 02_BaoCaoTuan/DuLieu | Xem | Chỉnh sửa | — (gửi qua biểu mẫu) | — | — | Bị hạn chế |
| 02_BaoCaoTuan/PhatHanh | Chỉnh sửa | Chỉnh sửa | Xem | Xem | Xem | Bị hạn chế |
| 03_To_A | Xem | Xem | Chỉnh sửa (tổ A) | Chỉnh sửa (tổ A) | — | Bị hạn chế |
| 08_VanThu | Xem | Xem | — | — | Chỉnh sửa | Bị hạn chế |
| 09_ChiaSeToanTruong | Chỉnh sửa | Chỉnh sửa | Xem | Xem | Xem | Trong tổ chức, xem |

Checklist:

- [ ] Thư mục gốc thuộc kho chung hoặc tài khoản công vụ, không thuộc tài khoản cá nhân.
- [ ] Không thư mục nào ở chế độ "bất kỳ ai có đường liên kết".
- [ ] Chia sẻ theo nhóm, không theo từng người lẻ (trừ ngoại lệ có ghi lý do).
- [ ] Tổ trưởng không có quyền chỉnh sửa bảng dữ liệu tổng hợp.
- [ ] Lịch nhắc là chuỗi lặp, có liên kết biểu mẫu trong mô tả.
- [ ] Trang tổng hợp đã khóa, chỉ PHT sửa.
- [ ] SOP ghi người dự phòng khi PHT vắng.

Ca kiểm thử (dùng tài khoản thử):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Tài khoản GV tổ B mở `03_To_A` | Không mở được, hiện nút xin quyền |
| 2 | Tài khoản ngoài tổ chức mở biểu mẫu | Bị yêu cầu đăng nhập tài khoản trường |
| 3 | Tổ trưởng sửa ô B8 trang TongHop | Bị chặn hoặc cảnh báo |
| 4 | Tổ trưởng mở `PhatHanh` | Xem được, không có nút chỉnh sửa |
| 5 | Xem lịch tuần có ngày nghỉ lễ | Lần nhắc đó đã xóa, chuỗi còn lại giữ nguyên |
| 6 | Kiểm tra chủ sở hữu tệp bảng tính | Tài khoản/kho của trường |

Cách phát hiện sai: mở hộp thoại chia sẻ của thư mục con. Nếu thấy dòng "được kế thừa từ…" với quyền rộng hơn ma trận, lỗi nằm ở thư mục cha.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: giữa năm có PHT mới. Nếu chia sẻ theo nhóm, chỉ cần đổi thành viên nhóm PHT; nếu chia sẻ theo người, phải rà từng thư mục. Đây là phép thử chất lượng cây quyền.

### Mầm non
Cây thư mục theo nhóm/lớp độ tuổi (nhà trẻ, mẫu giáo bé, nhỡ, lớn), thêm nhánh bán trú và y tế. Ảnh hoạt động của trẻ, phiếu sức khỏe là dữ liệu cá nhân của trẻ em: đặt trong nhánh riêng, chỉ người phụ trách xem, không đặt ở nhánh chia sẻ toàn trường.

### Tiểu học
Nhánh theo khối 1–5. Lịch nhắc thêm mốc nhận xét giữa kỳ, cuối kỳ. Không lưu bảng nhận xét từng học sinh trong thư mục chia sẻ toàn trường; tệp đánh giá học sinh theo phân quyền của phần mềm quản lý (TT 27/2020 đã được TT 89/2026 sửa đổi).

### THCS
Nhánh theo tổ chuyên môn; trong mỗi tổ có `KeHoach`, `ChuyenDe`, `DeKiemTra`. Thư mục đề kiểm tra chưa dùng: chỉ tổ trưởng và người ra đề có quyền, đặt hạn rà quyền sau mỗi kỳ.

### THPT
Thêm nhánh hồ sơ tư vấn hướng nghiệp và ôn thi lớp 12 với quyền hẹp. Đề kiểm tra chung do Sở ra (nếu có) không lưu ở thư mục chia sẻ của trường trước thời điểm dùng.

**Phương án ngoại tuyến và bản in:** khi mất mạng, dùng bản in của tài nguyên `tpl-t01-thu-muc-phan-quyen` làm sổ quyền; tổ trưởng nộp mẫu giấy cùng cột với biểu mẫu, PHT nhập một lần khi có mạng. Bản sao lưu ngoại tuyến (nếu cần) lưu trên thiết bị của trường có mật khẩu, không trên máy cá nhân.

**Cảnh báo pháp lý:** hồ sơ quản lý dùng dạng điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4), nhưng từng loại hồ sơ cụ thể vẫn theo quy định hiện hành. Thư mục chứa dữ liệu cá nhân phải phân quyền, giới hạn truy cập (NĐ 356/2025, Điều 4 khoản 2) và chỉ dùng đúng mục đích (Luật 91/2025, Điều 3). Các trích dẫn này chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo tổ/trường, không xếp hạng cá nhân): số thư mục có quyền "bất kỳ ai" (baseline đếm trước khi làm, mục tiêu 0); số lần phải dựng lại tệp do bị sửa nhầm mỗi tháng; tỷ lệ tổ nộp đúng hạn sau khi có lịch nhắc; thời gian bàn giao khi đổi nhân sự.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT hoặc cán bộ phụ trách CNTT hướng dẫn tổ trưởng (người học tự bấm trên máy mình):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Chiếu Hình 1, kể tình huống tổ C để liên kết "bất kỳ ai" | "Quyền xem có làm lộ dữ liệu không?" |
| 5–15 | Demo Bước 1–2: tạo cây, đặt tên theo quy tắc | "Tên tệp này cho biết những gì?" |
| 15–25 | Từng người chia sẻ thư mục tổ mình theo ma trận (Bước 3–5) | "Tệp con nhận quyền từ đâu?" |
| 25–33 | Tạo lịch nhắc lặp, gắn liên kết biểu mẫu (Bước 6–7) | "Tuần nghỉ lễ xử lý thế nào?" |
| 33–40 | Cặp đôi dùng tài khoản thử chạy ca 1–4 của mục 7 | "Ca nào sai? Sửa ở thư mục nào?" |
| 40–45 | Chốt: điền ma trận quyền của tổ vào SOP | "Ai là người dự phòng?" |

Hoạt động đồng đẳng: hai tổ trưởng đổi vai, người này đóng vai "người ngoài trường" thử mở thư mục của người kia. Hỗ trợ 1:1: với người chưa quen, chỉ làm Bước 3–5 trên một thư mục, người hướng dẫn ngồi cạnh và chỉ hỏi "nút nào đổi quyền truy cập chung?".

## 10. Đánh giá

Tự đánh giá theo rubric 3 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P3**: ảnh cây thư mục (che tên người), ma trận quyền đã điền, bảng 6 ca kiểm thử có kết quả, SOP báo cáo tuần có liên kết nội bộ.

Hành động tiếp theo: trong 30 ngày, rà quyền toàn bộ thư mục chung hiện có, đếm số thư mục mở "bất kỳ ai" trước và sau, rồi áp cùng cấu trúc cho một hồ sơ lặp khác (lịch công tác, biên bản họp).
