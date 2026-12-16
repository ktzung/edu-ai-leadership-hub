---
id: pb-m17-suat-an-ban-tru
kind: playbook
code: M17
title: Chốt suất ăn bán trú hằng ngày không rời rạc
summary: Bếp nhận số suất ăn qua tin nhắn của từng lớp, cuối tuần không khớp với kế toán. Bài này thay bằng một biểu mẫu chỉ ghi số lượng, một bảng tự kiểm tra, một phiếu chốt có người phụ trách ký và một bước đối chiếu tuần; thông tin sức khỏe của trẻ giữ riêng ở nhân viên y tế.
levels: [MN, TH, THCS, THPT]
roles: [PHT, HT, NV, GV]
proficiency: co-ban
objectives:
  - Thiết kế biểu mẫu báo số suất ăn chỉ chứa số lượng, có quy tắc kiểm tra có mặt không vượt đăng ký
  - Chốt số gửi bếp đúng giờ, xử lý lớp chưa báo bằng nhãn tạm tính thay vì đoán hoặc coi là 0
  - Đối chiếu tuần giữa số chốt và số bếp chia, tính đúng tỷ lệ có mặt có mẫu số
  - Tách dữ liệu sức khỏe của từng trẻ khỏi biểu mẫu chung và phân quyền đúng người
prerequisites:
  - Có tài khoản Google Workspace hoặc Microsoft 365 công vụ (hoặc dùng bản giấy và Lab L04 để luyện)
  - Biết mở bảng tính, lọc cột và nhập công thức đơn giản
  - Nắm quy chế bán trú, quy định an toàn thực phẩm hiện hành của trường (cần kiểm tra văn bản)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b3
labIds: [L04]
promptIds: [p-m17]
resourceIds: [ds-m17-suat-an-ban-tru, tpl-m17-phieu-chot-suat-an]
legalRefs:
  - id: luat91-2025
    article: Điều 3 – nguyên tắc; Điều 24 – dữ liệu trẻ em
  - id: nd356-2025
    article: Điều 4 – danh mục dữ liệu nhạy cảm; khoản 2 – phân quyền giới hạn truy cập
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
keywords: [bán trú, suất ăn, dinh dưỡng, báo ăn, chốt suất ăn, bếp ăn, nội trú, đối chiếu suất ăn, mầm non, phiếu báo ăn]
assessment:
  rubric:
    - criterion: Tính đúng
      levels:
        - Chưa có số tổng hợp hoặc cộng sai
        - Có tổng nhưng lấy số đăng ký làm số suất, hoặc coi lớp chưa báo là 0
        - Tổng ngày, tổng tuần và tỷ lệ có mặt đúng, ghi mẫu số
        - Như mức 2, có cột kiểm tra tự động và giải thích được từng chênh lệch với bếp
    - criterion: Bảo vệ dữ liệu sức khỏe
      levels:
        - Biểu mẫu chung có tên trẻ, bệnh hoặc dị ứng
        - Không có tên nhưng ghi chú vẫn chứa thông tin sức khỏe, chưa có cách phát hiện
        - Biểu mẫu chỉ có số lượng; thông tin sức khỏe lưu riêng ở nhân viên y tế có phân quyền
        - Như mức 2, có cột cảnh báo ghi chú và nhật ký xóa khi phát hiện vi phạm
    - criterion: SOP và người phụ trách
      levels:
        - Chưa có quy trình, mỗi lớp tự nhắn bếp
        - Có giờ chốt nhưng không có người ký phiếu
        - Đủ 8 bước, mỗi bước có R, A và hạn; phiếu chốt có chữ ký người phụ trách
        - Như mức 2, có xử lý ngoại lệ (báo muộn, gửi trùng, mất mạng) và đối chiếu tuần với kế toán
    - criterion: Đo hiệu quả
      levels:
        - Không đo
        - Có số đo nhưng không có baseline
        - Có 2 tuần baseline và số đo sau 4 tuần theo trường, không xếp hạng cá nhân
        - Như mức 2, dùng số đo để điều chỉnh giờ chốt hoặc biểu mẫu
  questions:
    - q: Thứ Ba, đến giờ tạm tính lớp MGL2 (đăng ký 31) vẫn chưa báo. 5 lớp còn lại có 130 trẻ, người lớn 14 suất. Phiếu gửi bếp nên ghi thế nào?
      options:
        - "144 suất, coi MGL2 là 0 vì chưa báo"
        - "175 suất, ghi TẠM TÍNH, MGL2 tính theo đăng ký 31, sửa khi lớp báo số"
        - "Lấy số MGL2 hôm qua là 30, ghi 174 suất chính thức"
      answer: 1
      explain: Lớp chưa báo là thiếu dữ liệu, không phải 0 trẻ. Bếp vẫn cần nấu nên tạm tính theo số đăng ký, ghi rõ nhãn TẠM TÍNH và sửa khi có số thật. Lấy số hôm qua là đoán.
    - q: GV lớp NT1 ghi vào ô ghi chú "1 trẻ dị ứng hải sản – đổi món cá". Người phụ trách nên làm gì?
      options:
        - Giữ nguyên vì không có tên trẻ
        - Chuyển thông tin cho nhân viên y tế qua kênh riêng, xóa nội dung khỏi biểu mẫu và bảng tính, ghi nhật ký
        - Dán ghi chú vào AI để hỏi thực đơn thay thế
      answer: 1
      explain: Lớp nhà trẻ ít trẻ, một dòng như vậy vẫn có thể nhận ra trẻ. Thông tin sức khỏe chỉ người có phân quyền giữ; AI không tư vấn thực đơn bệnh lý.
    - q: Tuần có 803 suất trẻ, mỗi ngày 168 trẻ đăng ký, 5 ngày. Tỷ lệ có mặt bán trú đúng là bao nhiêu?
      options:
        - "803/840 = 95,6%"
        - "803/873 = 92,0%"
        - "160/168 = 95,2%"
      answer: 0
      explain: Mẫu số là tổng lượt đăng ký trong tuần, 168 × 5 = 840. 873 là tổng chốt có cả người lớn; 160/168 chỉ là một ngày.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị bán trú
    name: null
    date: null
  - role: Pháp lý dữ liệu cá nhân
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Minh Họa** (trường mầm non giả lập) có 6 lớp bán trú: NT1 (nhà trẻ 24–36 tháng), MGB1, MGB2 (mẫu giáo bé), MGN1 (mẫu giáo nhỡ), MGL1, MGL2 (mẫu giáo lớn). Tổng đăng ký bán trú 168 trẻ. Mỗi sáng, giáo viên (GV) từng lớp nhắn số trẻ vào nhóm tin nhắn của bếp, có lớp nhắn riêng cho bếp trưởng, có lớp gọi điện. Bếp trưởng ghi vào sổ tay, cuối tuần kế toán cộng lại để đối chiếu tiền ăn.

Những việc đã xảy ra trong một tháng (tình huống giả lập):

- Lớp MGN1 nhắn "38" thay vì "28". Bếp nấu thừa 10 suất, không ai biết số nào đúng.
- Lớp MGL2 quên nhắn. Bếp trưởng lấy số hôm qua, hôm đó lớp có 2 trẻ nghỉ, thừa 2 suất.
- Một GV nhắn "bé ... lớp NT1 dị ứng hải sản" kèm tên trẻ vào nhóm có cả nhân viên hợp đồng ngắn hạn.
- Cuối tháng, tổng suất trong sổ bếp chênh 11 suất so với bảng kế toán. Không còn tin nhắn nào để đối chiếu vì nhóm đã trôi tin.

Hệ quả: lãng phí thực phẩm, kế toán phải giải trình số chênh mà không có căn cứ, thông tin sức khỏe của trẻ bị lan ra ngoài người cần biết. Mục tiêu của bài: mỗi ngày có **một con số được chốt, có người ký**, bếp nhận đúng giờ, cuối tuần đối chiếu được từng ngày, và biểu mẫu chung không chứa dữ liệu sức khỏe của từng trẻ.

Bài này **không** bàn khẩu phần, thực đơn, định lượng dinh dưỡng hay chế độ ăn bệnh lý. Những việc đó thuộc người có chuyên môn dinh dưỡng, y tế và quy định hiện hành về an toàn thực phẩm (cần kiểm tra văn bản). Dữ liệu trong bài là hư cấu.

## 2. Hiểu bản chất

Báo suất ăn là **một phép đếm có giờ chốt**. Mỗi ngày có ba con số khác nhau, người ta hay gộp làm một:

1. **Số đăng ký bán trú**: trẻ đã đăng ký ăn tại trường trong tháng. Số này ít thay đổi, lấy từ danh mục.
2. **Số có mặt lúc chốt**: trẻ thực sự ở trường và ăn hôm nay. Đây mới là số suất trẻ.
3. **Số bếp đã chia**: số suất thực tế bếp chia ra. Số này dùng để đối chiếu.

Ẩn dụ đời thường: giống đặt cơm cho một cuộc họp. Danh sách mời là số đăng ký, người đến là số có mặt, số hộp cơm phát ra là số bếp chia. Nhà hàng cần con số chốt trước giờ nấu và cần biết ai chốt.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Suất trẻ | Số trẻ bán trú có mặt lúc chốt | Số đăng ký bán trú |
| Tạm tính | Lớp chưa báo đến giờ tạm tính, lấy số đăng ký, ghi nhãn, sửa sau | Số chính thức, hay số đoán từ hôm qua |
| Thiếu dữ liệu | Lớp chưa báo | Lớp có 0 trẻ |
| Suất thay thế món | Số suất cần đổi món theo chỉ định đã có hồ sơ ở nhân viên y tế | Danh sách trẻ dị ứng, tên bệnh |
| Chênh lệch | Bếp chia − tổng chốt | Lỗi của bếp (chênh có thể có lý do hợp lệ) |

Ví dụ đúng: "Thứ Ba 15/12: 160 suất trẻ (6/6 lớp đã báo) + 14 suất người lớn = 174. Bếp chia 174, chênh 0. Có 3 suất thay thế món, chi tiết do nhân viên y tế giữ."

Phản ví dụ: "Thứ Ba: 168 suất" (lấy số đăng ký, thừa 8 suất), hoặc "Thứ Ba: 130 suất" (coi lớp MGL2 chưa báo là 0, thiếu cơm cho 30 trẻ), hoặc ghi chú "bé lớp NT1 dị ứng tôm" trong biểu mẫu chung.

Nguyên tắc dữ liệu tối thiểu: biểu mẫu chung chỉ cần **số**, vì bếp chỉ cần số để nấu. Ai cần biết trẻ nào đổi món (nhân viên y tế, GV lớp) thì có kênh riêng, có phân quyền.

## 3. Quan sát trực quan

Quan sát hình dưới: số đi theo một đường từ lớp đến bếp rồi đến đối chiếu; thông tin sức khỏe đi đường riêng có khóa, và chỉ một **con số** "suất thay thế" đi vào biểu mẫu chung.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="m17-fig1-t m17-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m17-fig1-t">Luồng chốt suất ăn bán trú và luồng thông tin sức khỏe tách riêng</title>
  <desc id="m17-fig1-d">Hàng trên có 5 bước nối bằng mũi tên: 6 lớp báo số lúc 8 giờ 30; bảng tự kiểm báo lỗi, trùng, muộn, ghi chú cần xem lại; người phụ trách chốt và ký lúc 8 giờ 45, ví dụ 160 suất trẻ cộng 14 người lớn bằng 174; bếp nấu và ghi số đã chia 174, chênh 0; đối chiếu tuần 873 suất chốt với 875 suất bếp chia, chênh cộng 2 cần giải trình. Hàng dưới là hộp nét đứt có biểu tượng khóa: hồ sơ sức khỏe riêng do nhân viên y tế giữ, chỉ gửi thẻ suất thay thế cho bếp, không đi qua biểu mẫu chung. Một mũi tên bị gạch chéo từ lớp xuống biểu mẫu ghi: không ghi tên trẻ, bệnh, dị ứng vào biểu mẫu chung.</desc>
  <style>.m17b{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.m17p{fill:#fff7e6;stroke:#8a5a00;stroke-width:2;stroke-dasharray:6 4}.m17t{font:600 13px system-ui,sans-serif;fill:#10233f}.m17s{font:12px system-ui,sans-serif;fill:#334}.m17a{stroke:#334;stroke-width:2;marker-end:url(#m17-arr)}.m17x{stroke:#a33;stroke-width:3}</style>
  <defs><marker id="m17-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <rect x="8" y="20" width="128" height="92" rx="8" class="m17b"/><text x="18" y="44" class="m17t">1. 6 lớp báo số</text><text x="18" y="64" class="m17s">trước 08:30</text><text x="18" y="82" class="m17s">có mặt, suất</text><text x="18" y="98" class="m17s">thay thế (chỉ số)</text>
  <rect x="160" y="20" width="132" height="92" rx="8" class="m17b"/><text x="170" y="44" class="m17t">2. Bảng tự kiểm</text><text x="170" y="64" class="m17s">LỖI: có mặt &gt; ĐK</text><text x="170" y="82" class="m17s">TRÙNG · MUỘN</text><text x="170" y="98" class="m17s">XEM LẠI ghi chú</text>
  <rect x="316" y="20" width="140" height="92" rx="8" class="m17b"/><text x="326" y="44" class="m17t">3. Người phụ trách</text><text x="326" y="64" class="m17s">chốt, ký 08:45</text><text x="326" y="82" class="m17s">160 trẻ + 14 NL</text><text x="326" y="98" class="m17s">= 174 suất</text>
  <rect x="480" y="20" width="124" height="92" rx="8" class="m17b"/><text x="490" y="44" class="m17t">4. Bếp nấu, chia</text><text x="490" y="64" class="m17s">ghi số đã chia</text><text x="490" y="82" class="m17s">174 · chênh 0</text>
  <rect x="628" y="20" width="124" height="92" rx="8" class="m17b"/><text x="638" y="44" class="m17t">5. Đối chiếu tuần</text><text x="638" y="64" class="m17s">chốt 873</text><text x="638" y="82" class="m17s">bếp 875</text><text x="638" y="98" class="m17s">chênh +2: giải trình</text>
  <line x1="136" y1="66" x2="158" y2="66" class="m17a"/><line x1="292" y1="66" x2="314" y2="66" class="m17a"/><line x1="456" y1="66" x2="478" y2="66" class="m17a"/><line x1="604" y1="66" x2="626" y2="66" class="m17a"/>
  <rect x="316" y="182" width="288" height="80" rx="8" class="m17p"/><rect x="330" y="200" width="18" height="14" fill="#8a5a00"/><path d="M333,200 v-6 a6,6 0 0 1 12,0 v6" fill="none" stroke="#8a5a00" stroke-width="2"/><text x="356" y="212" class="m17t">Hồ sơ sức khỏe riêng (NV y tế)</text><text x="330" y="234" class="m17s">chỉ người được phân quyền xem</text><text x="330" y="252" class="m17s">gửi bếp thẻ suất thay thế (mã, món đổi)</text>
  <line x1="540" y1="182" x2="540" y2="114" class="m17a"/>
  <line x1="72" y1="114" x2="72" y2="180" stroke="#a33" stroke-width="2" stroke-dasharray="4 3"/><line x1="58" y1="140" x2="86" y2="164" class="m17x"/><line x1="86" y1="140" x2="58" y2="164" class="m17x"/>
  <text x="8" y="200" class="m17s">✗ Không ghi tên trẻ, bệnh,</text><text x="8" y="216" class="m17s">dị ứng vào biểu mẫu chung</text>
  <text x="8" y="290" class="m17s">Khung liền: luồng số lượng. Khung nét đứt có khóa: luồng sức khỏe tách riêng. Dấu ✗: đường không được đi. Dữ liệu giả lập.</text>
</svg>
<figcaption>Hình 1. Luồng chốt suất ăn và luồng thông tin sức khỏe tách riêng (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Dữ liệu mẫu ngày Thứ Ba 15/12/2026 (trích từ tệp `ds-m17-suat-an-ban-tru`):

| Lớp | Đăng ký | Có mặt (suất trẻ) | Suất thay thế | Giờ báo | Trạng thái |
|---|---:|---:|---:|---|---|
| NT1 | 20 | 18 | 0 | 08:10 | Đúng giờ |
| MGB1 | 28 | 27 | 1 | 08:14 | Đúng giờ |
| MGB2 | 27 | 25 | 0 | 08:19 | Đúng giờ |
| MGN1 | 30 | 29 | 0 | 08:21 | Đúng giờ |
| MGL1 | 32 | 31 | 2 | 08:24 | Đúng giờ |
| MGL2 | 31 | 30 | 0 | 09:05 | MUỘN |
| **Cộng** | **168** | **160** | **3** | | 6/6 lớp |

Quan sát: lúc 08:45 mới có 5/6 lớp với 130 suất trẻ. Đến 09:00 vẫn thiếu MGL2 nên phiếu ghi TẠM TÍNH 130 + 31 + 14 = 175. Lúc 09:05 MGL2 báo 30, phiếu sửa thành 160 + 14 = 174 và ghi lịch sử sửa.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: biểu mẫu + bảng tính | Google Biểu mẫu/Trang tính hoặc Microsoft Forms/Excel; cột kiểm tra; phiếu chốt in hoặc chiếu | Dùng tài khoản công vụ sẵn có; kiểm tra điều khoản trang chính thức tại thời điểm dùng | Phải tự viết công thức; GV cần điện thoại có mạng lúc báo | **Mặc định** cho trường có mạng ổn định |
| Không AI: phiếu giấy + bảng tính | Mẫu 2 in sẵn, GV ghi vào bảng treo ở bếp hoặc báo qua điện thoại nội bộ; người phụ trách nhập một lần | Thấp | Vẫn nhập tay một lần; dễ thất lạc phiếu | Điểm trường lẻ, mất mạng, thiếu thiết bị |
| AI chat | Dán bảng tổng hợp theo ngày (không tên, không sức khỏe) để viết nháp nhận xét đối chiếu tuần (prompt `p-m17`) | Miễn phí hoặc trả phí tùy dịch vụ | Có thể cộng sai, có thể "khuyên" thực đơn nếu không chặn; phải kiểm từng số | Khi bảng đã đúng, cần lời văn báo cáo tuần |
| AI Agent | Đọc tệp CSV giả, tạo bảng đối chiếu và biểu đồ, xuất tài liệu nháp | Cần môi trường Agent được nhà trường cho phép | Không được để Agent tự gửi bếp, kế toán hay phụ huynh; không cho đọc hồ sơ y tế | Trường đã quen bảng tính, muốn tự động hóa báo cáo tháng |
| Phần mềm quản lý bán trú/dinh dưỡng có sẵn | Dùng chức năng báo ăn, chấm ăn nếu trường đã ký hợp đồng | Theo hợp đồng | Không chắc có cột kiểm tra như bài; phải rà phân quyền dữ liệu sức khỏe | Khi trường đã dùng và được phân quyền rõ |

Phần cốt lõi **không cần AI**: biểu mẫu, cột kiểm tra và phiếu chốt đã bỏ được tin nhắn rời rạc. AI chỉ dùng ở bước viết nháp báo cáo tuần. AI **không** được dùng để tính khẩu phần, gợi ý thực đơn cho trẻ dị ứng hay đánh giá tình trạng dinh dưỡng của trẻ.

## 5. Cầm tay chỉ việc

Tên nút dưới đây theo giao diện tiếng Việt phổ biến của Google Biểu mẫu và Google Trang tính. Bài chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng. Khác biệt với Microsoft 365 ghi ở cuối mục.

**Bước 1. Lập danh mục lớp.** Tạo bảng tính "BanTru_2026-2027". Trang thứ nhất đặt tên `DanhMucLop`: cột A là mã lớp (NT1, MGB1, MGB2, MGN1, MGL1, MGL2) ở A2:A7, cột B là số đăng ký bán trú (20, 28, 27, 30, 32, 31) ở B2:B7.
- Kết quả nhìn thấy: ô B8 gõ `=SUM(B2:B7)` ra 168.
- Lỗi thường gặp: mỗi người gõ tên lớp một kiểu ("MG lớn 1", "Lá 1"). Cách sửa: thống nhất mã lớp, dùng đúng mã này ở biểu mẫu.

**Bước 2. Tạo biểu mẫu báo số.** Vào Google Biểu mẫu, chọn **Trống**, đặt tiêu đề "Báo số bán trú – Trường Minh Họa". Thêm 4 câu: *Ngày* (Ngày), *Lớp* (Menu thả xuống, dán 6 mã lớp), *Số trẻ bán trú có mặt* (Trả lời ngắn), *Số suất thay thế món* (Trả lời ngắn), và *Ghi chú* (Đoạn).
- Ở mô tả câu Ghi chú, gõ: "Không ghi tên trẻ, bệnh, dị ứng. Việc sức khỏe báo riêng nhân viên y tế."
- Không có câu "số đăng ký": bảng tính tự tra ở Bước 5.
- Lỗi thường gặp: thêm câu "Tên trẻ nghỉ" để tiện điểm danh. Cách sửa: bỏ câu này; điểm danh chi tiết làm ở sổ hoặc hệ thống điểm danh có phân quyền, không ở biểu mẫu báo ăn.

**Bước 3. Bắt buộc và kiểm tra từng câu.** Bật **Bắt buộc** cho 4 câu đầu. Ở hai câu số, mở menu ba chấm → **Xác thực câu trả lời** → **Số** → **Giữa** → 0 và 40.
- Kết quả: gõ "-1", "ba mươi" hoặc "45" thì biểu mẫu báo lỗi.
- Giới hạn: biểu mẫu không so được "có mặt ≤ đăng ký của lớp đó". Việc này làm ở Bước 5.

**Bước 4. Giới hạn người điền.** Trong **Cài đặt**, bật giới hạn người trả lời trong tổ chức và thu thập địa chỉ email công vụ. Gửi liên kết cho GV qua kênh nội bộ, không dán vào nhóm có người ngoài trường.
- Kết quả: tài khoản ngoài trường không mở được biểu mẫu.
- Lỗi thường gặp: GV dùng điện thoại đăng nhập tài khoản cá nhân. Cách sửa: hướng dẫn đăng nhập tài khoản công vụ một lần trên trình duyệt điện thoại.

**Bước 5. Liên kết bảng tính và thêm cột kiểm tra.** Ở thẻ **Câu trả lời**, chọn **Liên kết với Trang tính** → chọn bảng "BanTru_2026-2027". Trang phản hồi (đổi tên thành `PhanHoi`) có: A = Dấu thời gian, B = Ngày, C = Lớp, D = Có mặt, E = Suất thay thế, F = Ghi chú. Thêm các cột sau, nhập ở dòng 2 rồi kéo xuống:

| Cột | Tên | Công thức ở dòng 2 |
|---|---|---|
| G | Đăng ký | `=IFERROR(VLOOKUP(C2;DanhMucLop!A:B;2;FALSE);"KHÔNG CÓ LỚP")` |
| H | Xử lý | (người phụ trách gõ "Bỏ" khi dòng bị thay thế; không xóa dòng) |
| I | Kiểm tra | `=IF(H2="Bỏ";"đã bỏ";IF(D2>G2;"LỖI: có mặt > đăng ký";IF(E2>D2;"LỖI: thay thế > có mặt";IF(COUNTIFS(B:B;B2;C:C;C2;H:H;"<>Bỏ")>1;"TRÙNG";""))))` |
| J | Giờ | `=IF(MOD(A2;1)>TIME(8;45;0);"MUỘN";"")` |
| K | Ghi chú | `=IF(REGEXMATCH(LOWER(F2);"dị ứng\|bệnh\|sốt\|thuốc\|ốm\|tiêm");"XEM LẠI: thông tin sức khỏe";"")` |

Dấu phân cách `;` dùng khi bảng tính đặt ngôn ngữ Việt Nam; nếu báo lỗi, đổi thành `,`. Cột K chỉ bắt được từ khóa có sẵn, không thay được việc người phụ trách đọc ghi chú.

**Bước 6. Tạo trang chốt ngày.** Tạo trang `ChotNgay`. Ô B1 nhập ngày cần chốt (ví dụ 15/12/2026), ô B7 nhập số suất người lớn đăng ký (14).

| Ô | Ý nghĩa | Công thức |
|---|---|---|
| B3 | Số lớp đã báo | `=COUNTUNIQUE(FILTER(PhanHoi!C:C;PhanHoi!B:B=B1;PhanHoi!H:H<>"Bỏ"))` |
| B4 | Tổng số lớp | `=COUNTA(DanhMucLop!A2:A7)` |
| B5 | Suất trẻ đã báo | `=SUMIFS(PhanHoi!D:D;PhanHoi!B:B;B1;PhanHoi!H:H;"<>Bỏ")` |
| B6 | Tạm tính lớp chưa báo (theo đăng ký) | `=SUMPRODUCT((COUNTIFS(PhanHoi!B:B;B1;PhanHoi!C:C;DanhMucLop!A2:A7;PhanHoi!H:H;"<>Bỏ")=0)*DanhMucLop!B2:B7)` |
| B8 | Tổng gửi bếp | `=B5+B6+B7` |
| B9 | Nhãn | `=IF(B6>0;"TẠM TÍNH – còn lớp chưa báo";"CHÍNH THỨC")` |
| B10 | Suất thay thế | `=SUMIFS(PhanHoi!E:E;PhanHoi!B:B;B1;PhanHoi!H:H;"<>Bỏ")` |
| B11 | Lớp chưa báo | `=FILTER(DanhMucLop!A2:A7;COUNTIFS(PhanHoi!B:B;B1;PhanHoi!C:C;DanhMucLop!A2:A7;PhanHoi!H:H;"<>Bỏ")=0)` |
| B12 | Dòng cần xử lý | `=COUNTIFS(PhanHoi!B:B;B1;PhanHoi!I:I;"LỖI*")+COUNTIFS(PhanHoi!B:B;B1;PhanHoi!I:I;"TRÙNG")` |

- Kết quả nhìn thấy với ngày 15/12 lúc 08:45: B3 = 5, B5 = 130, B6 = 31, B8 = 175, B9 = TẠM TÍNH, B11 = MGL2.
- Lỗi thường gặp: B1 gõ dạng chữ "15/12" nên mọi ô ra 0. Cách sửa: định dạng B1 là Ngày, gõ đủ ngày/tháng/năm.
- Nếu ô B11 trống thì FILTER báo lỗi "không tìm thấy"; bọc lại bằng `=IFERROR(FILTER(...);"Đủ lớp")`.

**Bước 7. Người phụ trách kiểm tra và chốt.** Lúc 08:40, người phụ trách bán trú (PHT phụ trách bán trú hoặc người được phân công bằng văn bản) đọc cột I, J, K của ngày hôm nay:
- LỖI hoặc TRÙNG: gọi GV lớp hỏi số đúng; GV gửi lại biểu mẫu; người phụ trách gõ "Bỏ" ở dòng sai. Không tự sửa số của GV.
- XEM LẠI: chuyển nội dung cho nhân viên y tế qua kênh riêng; xóa nội dung ghi chú ở bảng tính **và** ở phần câu trả lời của biểu mẫu; ghi nhật ký "đã xóa thông tin sức khỏe khỏi biểu mẫu chung, ngày, người xóa".
- Lớp chưa báo: gọi nhắc. Đến 09:00 (quy ước ví dụ) vẫn chưa có thì in phiếu TẠM TÍNH.
- Điền Mẫu 2 (phiếu chốt) từ trang ChotNgay, ký, gửi bếp. Bếp ký nhận.

**Bước 8. Bếp ghi số đã chia và đối chiếu tuần.** Sau bữa trưa, bếp trưởng ghi Mẫu 3: số suất đã chia, chênh lệch, lý do. Thứ Sáu, kế toán và người phụ trách điền Mẫu 4. Tạo trang `DoiChieuTuan` với cột Ngày, Suất trẻ (lấy từ ChotNgay từng ngày), Người lớn, Tổng chốt, Bếp chia, Chênh = Bếp chia − Tổng chốt. Mọi dòng chênh khác 0 phải có lý do và người xác nhận trước khi Hiệu trưởng xem.

Khác biệt Microsoft 365: tạo bằng Microsoft Forms, ở **Câu trả lời** chọn **Mở trong Excel**. Excel không có `COUNTUNIQUE`; dùng `=ROWS(UNIQUE(FILTER(C:C;(B:B=B1)*(H:H<>"Bỏ"))))`. Excel có thể không có `REGEXMATCH`; thay cột K bằng **Bộ lọc** → **Bộ lọc văn bản** → **Chứa** "dị ứng", "bệnh"… Kiểm tra lại tên nút trên tài khoản của trường.

**SOP 8 bước (bản tóm tắt dùng ngay):**

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Cập nhật danh mục lớp, số đăng ký | Nhân viên văn phòng | PHT phụ trách bán trú | Đầu tháng hoặc khi có thay đổi |
| 2 | Báo số có mặt, số suất thay thế | GV lớp | GV lớp | 08:30 |
| 3 | Đọc cột kiểm tra | Người phụ trách bán trú | PHT phụ trách bán trú | 08:40 |
| 4 | Gọi lớp chưa báo, hỏi lại dòng lỗi | Người phụ trách bán trú | PHT phụ trách bán trú | 08:45 |
| 5 | Chốt phiếu, ký, gửi bếp (TẠM TÍNH nếu cần) | Người phụ trách bán trú | PHT phụ trách bán trú | 08:45 / 09:00 |
| 6 | Ghi số đã chia, chênh lệch | Bếp trưởng | Người phụ trách bán trú | Sau bữa trưa |
| 7 | Đối chiếu tuần với kế toán | Kế toán | Hiệu trưởng | 16:00 thứ Sáu |
| 8 | Ghi chỉ số đo, lưu hồ sơ điện tử | Người phụ trách bán trú | PHT phụ trách bán trú | Thứ Sáu |

Tải bộ biểu mẫu đầy đủ (7 mẫu in được): tài nguyên `tpl-m17-phieu-chot-suat-an`.

## 6. Thực hành có hướng dẫn

Tệp đầu vào: `ds-m17-suat-an-ban-tru` (CSV UTF-8, 31 dòng, 6 lớp, 14–18/12/2026, dữ liệu giả lập). Nhập tệp vào bảng tính (**Tệp** → **Nhập** → **Tải lên**), đặt tên trang là `PhanHoi`. Trong tệp, cột `dang_ky_ban_tru` đã có sẵn số tra cứu, cột `xu_ly` để trống cho thầy cô điền.

1. Lọc ngày 2026-12-15. Đếm số lớp báo trước 08:45 (5 lớp) và cộng có mặt (130). Tính phiếu tạm tính lúc 09:00: 130 + 31 + 14 = 175.
2. Thêm dòng MGL2 lúc 09:05 (đã có trong tệp). Phiếu chính thức: 160 + 14 = 174. Cột Giờ của dòng MGL2 phải hiện MUỘN.
3. Lọc ngày 2026-12-16. Lớp MGN1 có hai dòng (38 và 28). Dòng 38 phải hiện LỖI. Gõ "Bỏ" vào cột xử lý của dòng 38; tổng ngày phải thành 157.
4. Lọc ngày 2026-12-17. Dòng NT1 có ghi chú về dị ứng. Cột Ghi chú phải hiện XEM LẠI. Thực hiện quy trình ở Bước 7 trên bản sao.
5. Lập trang DoiChieuTuan với số bếp chia giả lập: 177, 174, 171, 174, 179. Tìm ngày chênh.
6. (Tùy chọn, có AI) Mở prompt `p-m17` trong thư viện, điền biến *bảng dữ liệu* bằng bảng tổng hợp theo ngày (không phải tệp phản hồi gốc), *danh sách lớp*, *tuần*, *suất người lớn*. Dán vào công cụ AI được nhà trường cho phép. Tự tính lại mọi số trước khi dùng bản nháp.

Luyện nhanh trên trình duyệt: mở **Lab L04**. Lab được thiết kế cho báo cáo tuần của 5 tổ, nhưng cùng quy tắc: coi mỗi "tổ" là một lớp, "kế hoạch" là số đăng ký, "hoàn thành" là số có mặt. Thử nhập có mặt lớn hơn đăng ký để thấy lab từ chối; để trống một lớp để thấy lớp đó vẫn ở trạng thái thiếu, không thành 0.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (báo cáo tuần, sau khi người phụ trách duyệt): "Tuần 14–18/12/2026: suất trẻ 163, 160, 157, 160, 163, cộng 803; suất người lớn 70; tổng chốt 873; bếp chia 875; chênh +2 ngày thứ Sáu (2 suất khách chưa đăng ký, bếp trưởng đã ghi lý do). Tỷ lệ có mặt bán trú 803/840 = 95,6%. Trong tuần có 1 lần báo muộn (MGL2, thứ Ba), 1 lần gửi lại do gõ nhầm (MGN1, thứ Tư), 1 ghi chú có thông tin sức khỏe đã chuyển nhân viên y tế và xóa (NT1, thứ Năm)."

Checklist trước khi gửi phiếu và báo cáo:

- [ ] Phiếu chốt có chữ ký người phụ trách, giờ chốt và nhãn CHÍNH THỨC hoặc TẠM TÍNH.
- [ ] Không lớp nào chưa báo bị tính là 0; lớp tạm tính được ghi tên.
- [ ] Không còn dòng LỖI hoặc TRÙNG chưa xử lý; dòng sai được ghi "Bỏ", không bị xóa.
- [ ] Biểu mẫu, bảng tính, phiếu chốt không có tên trẻ, bệnh, dị ứng, thuốc, kết quả cân đo.
- [ ] Mọi chênh lệch bếp/chốt khác 0 có lý do và người xác nhận.
- [ ] Mọi tỷ lệ ghi mẫu số.
- [ ] Bản nháp AI (nếu dùng) đã được đối chiếu từng số và không có lời khuyên dinh dưỡng, y khoa.

Ca kiểm thử (làm trên tệp `ds-m17-suat-an-ban-tru`):

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Ngày 15/12, chỉ tính dòng báo trước 08:45 | 5/6 lớp; 130 suất trẻ; lớp chưa báo: MGL2 |
| 2 | Ngày 15/12 lúc 09:00, MGL2 vẫn chưa báo | Phiếu TẠM TÍNH 130 + 31 + 14 = 175 |
| 3 | Ngày 15/12, đủ 6 dòng | 6/6 lớp; 160 suất trẻ; tổng 174; dòng MGL2 hiện MUỘN |
| 4 | Ngày 16/12, chưa xử lý hai dòng MGN1 | Dòng 38 hiện LỖI (38 > 30); hai dòng MGN1 không được cộng cả hai |
| 5 | Ngày 16/12, ghi "Bỏ" ở dòng MGN1 = 38 | 157 suất trẻ; tổng 171; không còn TRÙNG |
| 6 | Ngày 17/12, dòng NT1 | Ghi chú hiện XEM LẠI; suất thay thế cả ngày = 4 |
| 7 | Cả tuần | Suất trẻ 803; tổng chốt 873; suất thay thế 16; tỷ lệ có mặt 803/840 = 95,6% |
| 8 | Bếp chia 177, 174, 171, 174, 179 | Chênh 0, 0, 0, 0, +2; tổng bếp 875 |
| 9 | Nhập thử MGL1 có mặt 33 (đăng ký 32) | LỖI: có mặt > đăng ký |

Cách phát hiện sai nhanh: nếu tổng ngày bằng đúng 168 thì có thể đang cộng số đăng ký thay vì số có mặt. Nếu tổng tuần là 841 thì dòng MGN1 = 38 đã bị cộng (803 + 38 = 841). Nếu tỷ lệ có mặt là 92,0% thì đang chia cho 873 (có cả người lớn).

## 8. Vận dụng sáng tạo

### Mầm non
Đây là cấp học trọng tâm của bài. Tách lớp theo độ tuổi (nhà trẻ, mẫu giáo bé, nhỡ, lớn) vì bếp có thể chia khẩu phần khác nhau theo độ tuổi; biểu mẫu vẫn chỉ ghi số. Theo dõi cân nặng, chiều cao của trẻ **không** đưa vào biểu mẫu báo ăn; việc này thuộc hồ sơ y tế/sức khỏe có phân quyền. Không chụp ảnh trẻ ăn để làm "minh chứng" gửi nhóm. Ảnh khay suất ăn (không có trẻ) nếu cần cho công khai thực đơn thì do người được giao chụp, duyệt trước khi đăng. Điều lệ trường mầm non và quy định về nuôi dưỡng, chăm sóc là văn bản riêng, bài này chưa trích (cần kiểm tra văn bản hiện hành).

### Tiểu học
Bán trú tiểu học thường tính theo lớp 1–5, có học sinh ăn bán trú nhưng không ngủ trưa. Thêm cột "Khối" để bếp chuẩn bị theo khối. GV chủ nhiệm báo số trước giờ chốt; nếu trường có phần mềm điểm danh, chỉ lấy **số có mặt bán trú** sang biểu mẫu, không chép danh sách học sinh nghỉ. Học sinh từ đủ 7 tuổi: khi công bố thông tin riêng tư cần đồng ý của trẻ và người đại diện (Luật 91/2025, Điều 24); bài báo ăn không cần công bố gì về cá nhân học sinh. Điều lệ TT 15/2026 áp dụng cho trường tiểu học.

### THCS
Áp dụng khi trường có bán trú hoặc là trường phổ thông dân tộc bán trú (nếu trường thuộc loại hình này). Thêm cột "Bữa" (trưa, tối) nếu học sinh ở lại trường. Chế độ hỗ trợ tiền ăn, gạo cho học sinh thuộc diện chính sách do kế toán quản lý theo quy định hiện hành (cần kiểm tra văn bản); biểu mẫu báo ăn không chứa diện chính sách của từng học sinh, chỉ đối chiếu tổng số với danh sách do kế toán giữ.

### THPT
Áp dụng cho trường phổ thông dân tộc nội trú hoặc trường có khu nội trú (nếu có). Báo ba bữa (sáng, trưa, tối) và ngày nghỉ cuối tuần có học sinh ở lại. Người báo số là cán bộ quản lý nội trú hoặc GV trực, không phải học sinh. Học sinh về nhà cuối tuần, ốm phải nghỉ: chỉ ghi số "vắng bữa", lý do sức khỏe báo riêng bộ phận y tế. Đối chiếu tuần thêm cột "Bữa" để kế toán đối chiếu đúng định mức theo quy chế nội bộ.

Điều kiện khó khăn: điểm trường lẻ không có mạng dùng Mẫu 2 bản giấy, GV báo qua điện thoại nội bộ, người phụ trách nhập một lần vào bảng tính khi có mạng; vẫn giữ quy tắc "chưa báo ≠ 0" và "không ghi sức khỏe vào phiếu chung". Mất điện, không in được: chép phiếu chốt vào bảng viết tại bếp, chụp ảnh bảng (không có người) lưu làm minh chứng nội bộ.

**Cảnh báo pháp lý:** thông tin sức khỏe, dị ứng của trẻ phải được xử lý theo nguyên tắc đúng phạm vi, mục đích, tối thiểu (Luật 91/2025, Điều 3). Đối chiếu danh mục dữ liệu nhạy cảm tại Điều 4 NĐ 356/2025 trước khi thu thập bất kỳ thông tin sức khỏe nào; khoản 2 Điều 4 yêu cầu phân quyền giới hạn truy cập. Dữ liệu trẻ em có quy định riêng tại Điều 24 Luật 91/2025. Nếu thông tin sức khỏe của trẻ bị lộ ra ngoài người được phép và có thể gây tổn hại, phải thông báo chậm nhất 72 giờ cho cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025). Với trường TH, THCS, THPT, hồ sơ quản lý dùng dạng điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4), nhưng sổ sách bán trú, lưu mẫu thức ăn, chứng từ tài chính vẫn phải theo quy định hiện hành của từng loại (cần kiểm tra văn bản). Các trích dẫn này chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo trường, không xếp hạng lớp hay cá nhân): số phút từ giờ báo đến khi bếp nhận phiếu; số lần người phụ trách phải gọi nhắc; số dòng lỗi phát hiện trước khi chốt; tổng chênh lệch bếp/chốt trong tuần (suất); số lần ghi chú có thông tin sức khỏe. Ghi 2 tuần trước khi áp dụng làm baseline. Mục tiêu ví dụ: tổng chênh lệch tuần giảm dần về 0 có giải trình, số ghi chú sức khỏe về 0 sau 4 tuần; không hứa trước kết quả.

## 9. Hướng dẫn lại

Kịch bản 15 phút cho người phụ trách bán trú hướng dẫn GV lớp và bếp trưởng (người được hướng dẫn tự thao tác trên điện thoại, người hướng dẫn không bấm thay):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–3 | Vấn đề: chiếu bảng chênh 11 suất của tháng trước, chỉ tin nhắn "38" | "Số nào đúng? Ai biết?" |
| 3–7 | Demo: gửi biểu mẫu một lần, xem dòng mới và cột kiểm tra | "Vì sao không có ô số đăng ký?" |
| 7–12 | GV tự gửi một báo cáo giả, cố ý nhập có mặt > đăng ký; một GV khác viết ghi chú có chữ "dị ứng" | "Bảng báo gì? Ai xử lý? Thông tin dị ứng đi đâu?" |
| 12–15 | Bếp trưởng đọc phiếu chốt, tập ghi số đã chia và chênh lệch; chốt giờ báo, người ký | "Lớp chưa báo thì bếp nấu theo số nào? Khi nào không dùng AI?" |

Phiên 45 phút cho Ban Giám hiệu và kế toán: 5 phút mục tiêu; 8 phút bản chất ba con số (đăng ký, có mặt, bếp chia); 10 phút demo trang ChotNgay và DoiChieuTuan; 15 phút tự làm ca kiểm thử 5, 7, 8 trên tệp CSV; 7 phút thống nhất giờ chốt, người phụ trách, quy trình xử lý ghi chú sức khỏe.

Hoạt động đồng đẳng: hai GV đổi điện thoại, kiểm tra biểu mẫu của nhau có còn câu nào hỏi tên trẻ hay bệnh không. Hỗ trợ 1:1 cho GV chưa quen biểu mẫu: lưu liên kết lên màn hình chính điện thoại, để GV tự gửi 3 ngày liên tiếp với người hướng dẫn đứng cạnh, chỉ hỏi "bước tiếp theo là gì?". Với bếp trưởng không dùng máy tính: giữ phiếu giấy Mẫu 3, người phụ trách nhập một lần cuối ngày.

## 10. Đánh giá

Tự đánh giá theo rubric 4 mức bên dưới (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Mức 0 ở tiêu chí "Bảo vệ dữ liệu sức khỏe" phải sửa trước khi dùng thật, dù các tiêu chí khác đạt.

Minh chứng nộp vào **P3** (biểu mẫu và báo cáo tự động): liên kết biểu mẫu báo số (chế độ xem), ảnh trang ChotNgay và DoiChieuTuan với dữ liệu giả, SOP đã điền người phụ trách, số đo baseline. Phần phân quyền (ai xem bảng phản hồi, ai xem hồ sơ sức khỏe) có thể đưa thêm vào **P4**.

Hành động tiếp theo: chạy thử 2 tuần ở 2 lớp, đo chênh lệch bếp/chốt, sau đó áp dụng toàn trường trong 30 ngày. Rà lại danh mục lớp mỗi đầu tháng.
