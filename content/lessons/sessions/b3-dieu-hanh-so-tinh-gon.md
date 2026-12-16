---
id: ss-b3-dieu-hanh-so-tinh-gon
kind: session
title: "Buổi 3 – Điều hành số tinh gọn"
summary: Cán bộ quản lý nhận diện 7 lãng phí hành chính, tinh giản và chuẩn hóa quy trình trước khi số hóa, mô tả luồng văn bản điện tử 4 khâu có ký đúng thẩm quyền, dựng bảng Kanban và biểu mẫu báo cáo tự động, viết KPI có định nghĩa, nguồn và kỳ báo cáo thay cho đếm số văn bản.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, TTCM, NV]
proficiency: co-ban
objectives:
  - Gọi đúng tên ít nhất 8/9 tình huống lãng phí trong Lab L03 và nêu cách giảm cho từng loại
  - Vẽ một quy trình hiện tại, đếm số bước và thời gian chờ, rồi thiết kế lại theo Simplify – Standardize – Digitize
  - Mô tả luồng văn bản điện tử 4 khâu và chỉ ra ai ký theo thẩm quyền ở từng loại văn bản
  - Lập bảng Kanban có người phụ trách, hạn, lọc đúng việc quá hạn và biểu mẫu báo cáo tuần tính tỷ lệ có mẫu số
  - Viết 3 KPI, mỗi KPI có định nghĩa, công thức, mẫu số, nguồn, kỳ báo cáo, người chịu trách nhiệm và điều không dùng KPI để làm
prerequisites:
  - Đã làm P2 Buổi 2 (RACI, quy trình trùng đã tìm được)
  - Có tài khoản Google Workspace hoặc Microsoft 365 công vụ, hoặc chỉ dùng lab của khóa
durationMinutes: 210
sourceTag: GỐC
sessionId: b3
labIds: [L03, L04]
promptIds: [p-r06, p-t03, p-r02, p-r07]
resourceIds: [ho-b3-hoc-vien, ho-b3-giang-vien, ds-t03-nhiem-vu, tpl-t03-kanban-ban-in, ds-bao-cao-tuan, tpl-sop-bao-cao-tuan, tpl-t04-ho-so-van-ban-gia]
legalRefs:
  - id: nd30-2020
    article: Về công tác văn thư (chưa trích điều; rà quy định chữ ký số và thẩm quyền trước khi dạy)
  - id: tt15-2026
    article: Điều 21 khoản 4 – hồ sơ quản lý dùng dạng điện tử là chủ yếu
  - id: tt70-2026
    article: Điều 9 – ký số học bạ số
  - id: ct37-2026
    article: Không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng
keywords: [lean, quản trị tinh gọn, 7 lãng phí, simplify standardize digitize, chuẩn hóa quy trình, eoffice, văn bản điện tử, chữ ký số, kanban, trello, planner, google forms, báo cáo tự động, kpi, minh chứng số, cây thư mục drive, buổi 3]
assessment:
  rubric:
    - criterion: Nhận diện lãng phí
      levels:
        - Chưa gọi tên được lãng phí trong quy trình của trường
        - Gọi tên đúng một phần, chưa có cách giảm
        - Gọi đúng ít nhất 8/9 tình huống, mỗi loại có cách giảm
        - Như mức 2, đo được thời gian lãng phí trong một quy trình thật (đã bỏ dữ liệu cá nhân)
    - criterion: Thiết kế lại quy trình
      levels:
        - Số hóa nguyên quy trình cũ
        - Có cắt bước nhưng chưa chuẩn hóa biểu mẫu, đầu mối
        - Đủ 3 bước tinh giản, chuẩn hóa, số hóa; có SOP và số bước trước/sau
        - Như mức 2, có xử lý ngoại lệ và ký đúng thẩm quyền
    - criterion: Kanban và biểu mẫu
      levels:
        - Chưa có bảng hoặc thẻ không có người phụ trách
        - Có bảng nhưng thiếu hạn hoặc lọc quá hạn sai
        - Mọi thẻ có người, hạn; lọc quá hạn đúng; báo cáo có mẫu số
        - Như mức 2, có cột Chờ duyệt và quy tắc dùng chung
    - criterion: KPI
      levels:
        - Đếm số văn bản, lượt đăng nhập
        - Có công thức nhưng thiếu mẫu số, nguồn hoặc kỳ
        - 3 KPI đủ định nghĩa, công thức, mẫu số, nguồn, kỳ, người chịu trách nhiệm
        - Như mức 2, ghi rõ điều không dùng KPI để làm và có baseline
  questions:
    - q: Giấy xác nhận học sinh chờ 3 ngày vì PHT đi công tác. Đây là lãng phí gì?
      options:
        - In trùng
        - Chờ ký
        - Làm lại
      answer: 1
      explain: Hồ sơ đứng yên chờ người duyệt. Cách giảm là ủy quyền theo quy định hoặc duyệt, ký số qua hệ thống được cấp phép.
    - q: Vì sao phải tinh giản và chuẩn hóa trước khi số hóa?
      options:
        - Vì phần mềm không chạy được quy trình dài
        - Số hóa một quy trình thừa bước chỉ làm việc thừa chạy nhanh hơn; phải cắt bước và thống nhất biểu mẫu trước
        - Vì quy định cấm số hóa khi chưa chuẩn hóa
      answer: 1
      explain: Simplify – Standardize – Digitize. Ví dụ kế hoạch dự giờ qua 3 người duyệt, nếu đưa lên eOffice nguyên trạng vẫn 3 lần chờ.
    - q: Thứ tự 4 khâu xử lý văn bản điện tử nào đúng?
      options:
        - Tiếp nhận và phân công → xử lý → duyệt, ký đúng thẩm quyền → phát hành và lưu
        - Xử lý → tiếp nhận → phát hành → ký
        - Tiếp nhận → ký → xử lý → lưu
      answer: 0
      explain: Văn bản đến được tiếp nhận, giao người chủ trì; người xử lý soạn; người có thẩm quyền duyệt và ký; văn thư phát hành và lưu hồ sơ.
    - q: KPI nào phù hợp để đánh giá công tác điều hành?
      options:
        - Số văn bản mỗi GV tải lên eOffice trong tháng
        - Số lượt đăng nhập LMS của từng GV
        - Thời gian trung bình xử lý giấy xác nhận học sinh, tính theo tháng, nguồn sổ theo dõi văn thư
      answer: 2
      explain: Số văn bản, lượt đăng nhập đo hoạt động chứ không đo chất lượng, và dễ bị làm cho đẹp. KPI tốt đo kết quả của quy trình, có mẫu số và nguồn.
    - q: Lab L03 đặt ngày hôm nay giả lập 15/03/2027. Thẻ "Phân công giáo viên dạy ôn vào 10" hạn 20/02/2027 đã ở cột Xong. Thẻ này có quá hạn không?
      options:
        - Có, vì hạn đã qua
        - Không, việc đã xong không tính quá hạn
      answer: 1
      explain: Quá hạn chỉ áp cho việc chưa xong mà hạn đã qua. Bảng mẫu có 3 việc quá hạn, đều ở cột Cần làm hoặc Đang làm.
    - q: Chữ ký số học bạ trong bài thực hành được làm thế nào?
      options:
        - Học viên ký thử bằng chứng thư thật của mình trên hồ sơ giả
        - Chỉ mô phỏng luồng trên hồ sơ giả; ký thật chỉ qua hệ thống được cấp phép, đúng thẩm quyền
        - Dùng ảnh chụp chữ ký dán vào PDF
      answer: 1
      explain: Ký số thật có hệ quả pháp lý. Lab chỉ dùng hồ sơ giả; ảnh chữ ký không phải chữ ký số.
    - q: Báo cáo tuần có tổ E chưa nộp. Tỷ lệ hoàn thành ghi thế nào?
      options:
        - "31/36 = 86,1% trên 4 tổ đã nộp; tổ E chưa nộp"
        - "Tính tổ E là 0"
        - Chờ đủ 5 tổ mới tính
      answer: 0
      explain: Chưa nộp là thiếu dữ liệu, không phải 0. Ghi mẫu số và liệt kê tổ thiếu (Lab L04).
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị hành chính và văn thư
    name: null
    date: null
---

## 1. Vấn đề thực

Một tuần ở **Trường Minh Họa** (giả lập, THPT):

- Thứ Hai: phụ huynh xin giấy xác nhận học sinh để làm hồ sơ. Văn thư ghi sổ, chờ GVCN xác nhận, in, chờ PHT ký. PHT đi tập huấn 3 ngày, giấy nằm trên bàn.
- Thứ Ba: kế hoạch dự giờ của tổ Ngữ văn qua 3 người duyệt (tổ phó, tổ trưởng, PHT), mỗi người in một bản để ghi ý kiến.
- Thứ Năm: họp hội đồng 90 phút, 60 phút đọc lại văn bản đã gửi trước.
- Thứ Sáu: PHT cộng tay báo cáo 5 tổ; báo cáo bị trả lại vì dùng mẫu năm trước.
- Cuối tháng: phòng thi đua đề xuất xếp loại GV theo "số văn bản tải lên eOffice".

Hệ quả nếu làm sai: số hóa nguyên quy trình thừa bước thì vẫn chờ, chỉ chờ trên máy; việc không có người phụ trách và hạn thì trôi; đo bằng số văn bản thì GV tải lên nhiều tệp vô ích, còn chất lượng không đổi. Ký số sai thẩm quyền hoặc ký thử bằng chứng thư thật gây hệ quả pháp lý. Bài này dạy cắt lãng phí trước, chuẩn hóa, rồi mới số hóa và đo. Dữ liệu là hư cấu.

## 2. Hiểu bản chất

**Lean (tinh gọn)** là bỏ những bước không tạo giá trị cho người nhận (học sinh, phụ huynh, giáo viên). Ẩn dụ: dọn bếp trước khi mua máy rửa bát. Máy mới không giúp gì nếu bát đĩa vẫn chất đống sai chỗ.

**Bảy lãng phí hành chính trong trường học:**

| Lãng phí | Ví dụ ở trường | Cách giảm |
|---|---|---|
| In trùng | In 12 bản kế hoạch tuần cho từng tổ | Một bản điện tử dùng chung, chỉ in khi quy định yêu cầu |
| Chờ ký | Giấy xác nhận chờ 3 ngày | Ủy quyền theo quy định; duyệt, ký số đúng thẩm quyền trên hệ thống được cấp phép |
| Nhập lặp | Nhập điểm phần mềm rồi chép sang bảng tổ | Một nguồn dữ liệu; bảng tổ đọc từ nguồn đó |
| Cộng tay | Cộng sĩ số bán trú 28 lớp bằng máy tính cầm tay | Biểu mẫu → bảng tính tự cộng (Lab L04) |
| Tìm hồ sơ | Lục ổ chung 30 phút tìm biên bản | Cây thư mục chuẩn, quy tắc đặt tên |
| Họp một chiều | 60 phút đọc lại văn bản | Gửi trước, họp chỉ để quyết định |
| Làm lại | Báo cáo trả về vì sai mẫu | Một biểu mẫu chuẩn, có kiểm tra |

**Simplify – Standardize – Digitize (tinh giản – chuẩn hóa – số hóa):**

| Bước | Câu hỏi | Ví dụ giấy xác nhận học sinh |
|---|---|---|
| Tinh giản | Bước nào bỏ được? | Bỏ bước GVCN xác nhận lại thông tin đã có trong hồ sơ học sinh |
| Chuẩn hóa | Một mẫu, một đầu mối, một hạn? | Một mẫu giấy xác nhận; văn thư là đầu mối; trả trong 1 ngày làm việc (hạn nội bộ giả định) |
| Số hóa | Công cụ nào làm phần lặp lại? | Phụ huynh gửi yêu cầu qua biểu mẫu; văn thư soạn từ mẫu; người có thẩm quyền ký |

Phản ví dụ: đưa nguyên 3 người duyệt kế hoạch dự giờ lên eOffice. Ví dụ đúng: bỏ tổ phó khỏi luồng duyệt (chuyển thành C), tổ trưởng là A, PHT là I.

**Luồng văn bản điện tử 4 khâu (eOffice – văn phòng điện tử):** (1) tiếp nhận và phân công: văn thư nhận, nhập trích yếu, trình; lãnh đạo giao người chủ trì, hạn; (2) xử lý: người chủ trì soạn, phối hợp; (3) duyệt và ký đúng thẩm quyền; (4) phát hành và lưu hồ sơ. NĐ 30/2020/NĐ-CP là nghị định về công tác văn thư. Giá trị pháp lý của văn bản ký số và chữ ký số từ xa thực hiện theo quy định hiện hành về giao dịch điện tử và chữ ký số (cần kiểm tra văn bản); bài này không khẳng định "tương đương con dấu đỏ" như slide gốc khi chưa trích điều khoản. Với học bạ số, TT 70/2026 có Điều 9 về ký số.

**KPI (chỉ số hiệu quả chính).** Một KPI dùng được phải có 7 phần:

| Phần | Ví dụ: thời gian xử lý giấy xác nhận |
|---|---|
| Định nghĩa | Số giờ làm việc từ khi nhận yêu cầu đến khi trả giấy |
| Công thức | Tổng giờ xử lý / số giấy đã trả |
| Mẫu số | Số giấy đã trả trong kỳ (giấy chưa trả liệt kê riêng) |
| Nguồn | Sổ theo dõi văn thư hoặc nhật ký hệ thống |
| Kỳ báo cáo | Tháng |
| Người chịu trách nhiệm | Văn thư (R), PHT (A) |
| Không dùng để | Xếp loại cá nhân văn thư |

| Dễ nhầm | KPI kết quả | Chỉ số hoạt động |
|---|---|---|
| Ví dụ | % tổ nộp báo cáo đúng hạn | Số lượt đăng nhập LMS |
| Đo gì | Quy trình có chạy tốt không | Có bấm vào hệ thống không |
| Dùng để | Điều chỉnh quy trình | Chỉ để chẩn đoán kỹ thuật |

SMAS, VnEdu, eOffice, LMS, eNetViet trong slide gốc chỉ là ví dụ minh họa nguồn dữ liệu; bài này không giả định các hệ thống đã kết nối với nhau.

## 3. Quan sát trực quan

Quan sát Hình 1: quy trình giấy xác nhận học sinh trước và sau. Đếm số bước chờ (khung có viền đứt) ở mỗi hàng.

<figure class="visual">
<svg viewBox="0 0 760 290" role="img" aria-labelledby="ssb3-fig1-t ssb3-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ssb3-fig1-t">Giấy xác nhận học sinh trước và sau tinh gọn</title>
  <desc id="ssb3-fig1-d">Hàng trên, trước: 6 bước gồm phụ huynh đến trường, văn thư ghi sổ, chờ GVCN xác nhận, in giấy, chờ PHT ký, đóng dấu và trả; có 2 bước chờ, tổng khoảng 3 đến 4 ngày (giả lập). Hàng dưới, sau: 4 khâu gồm tiếp nhận yêu cầu qua biểu mẫu và phân công, văn thư soạn từ mẫu chuẩn và kiểm tra hồ sơ, người có thẩm quyền duyệt và ký, phát hành và lưu; không còn bước chờ GVCN; mục tiêu nội bộ 1 ngày làm việc.</desc>
  <style>.b{fill:#fff;stroke:#1f3a5f;stroke-width:2}.w{fill:#fdecea;stroke:#a33;stroke-width:2;stroke-dasharray:6 4}.o{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.h{font:700 14px system-ui,sans-serif;fill:#10233f}.t{font:12px system-ui,sans-serif;fill:#223}.a{stroke:#334;stroke-width:2;marker-end:url(#ssb3a)}</style>
  <defs><marker id="ssb3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <text x="10" y="20" class="h">TRƯỚC: 6 bước, 2 lần chờ, khoảng 3–4 ngày (giả lập)</text>
  <rect x="10" y="32" width="105" height="60" class="b"/><text x="18" y="56" class="t">Phụ huynh</text><text x="18" y="74" class="t">đến trường</text>
  <rect x="135" y="32" width="105" height="60" class="b"/><text x="143" y="56" class="t">Văn thư</text><text x="143" y="74" class="t">ghi sổ</text>
  <rect x="260" y="32" width="105" height="60" class="w"/><text x="268" y="56" class="t">CHỜ GVCN</text><text x="268" y="74" class="t">xác nhận lại</text>
  <rect x="385" y="32" width="105" height="60" class="b"/><text x="393" y="56" class="t">In giấy</text><text x="393" y="74" class="t">2 bản</text>
  <rect x="510" y="32" width="105" height="60" class="w"/><text x="518" y="56" class="t">CHỜ PHT ký</text><text x="518" y="74" class="t">(đi công tác)</text>
  <rect x="635" y="32" width="115" height="60" class="b"/><text x="643" y="56" class="t">Đóng dấu,</text><text x="643" y="74" class="t">trả giấy</text>
  <line x1="115" y1="62" x2="133" y2="62" class="a"/><line x1="240" y1="62" x2="258" y2="62" class="a"/><line x1="365" y1="62" x2="383" y2="62" class="a"/><line x1="490" y1="62" x2="508" y2="62" class="a"/><line x1="615" y1="62" x2="633" y2="62" class="a"/>
  <text x="10" y="140" class="h">SAU: 4 khâu văn bản điện tử, mục tiêu 1 ngày làm việc (hạn nội bộ)</text>
  <rect x="10" y="152" width="170" height="74" class="o"/><text x="18" y="176" class="t">1. Tiếp nhận qua</text><text x="18" y="194" class="t">biểu mẫu, phân công</text><text x="18" y="212" class="t">người chủ trì</text>
  <rect x="200" y="152" width="170" height="74" class="o"/><text x="208" y="176" class="t">2. Văn thư soạn từ</text><text x="208" y="194" class="t">mẫu chuẩn, đối chiếu</text><text x="208" y="212" class="t">hồ sơ học sinh</text>
  <rect x="390" y="152" width="170" height="74" class="o"/><text x="398" y="176" class="t">3. Người có thẩm quyền</text><text x="398" y="194" class="t">duyệt, ký trên hệ thống</text><text x="398" y="212" class="t">được cấp phép</text>
  <rect x="580" y="152" width="170" height="74" class="o"/><text x="588" y="176" class="t">4. Phát hành,</text><text x="588" y="194" class="t">lưu hồ sơ điện tử</text>
  <line x1="180" y1="189" x2="198" y2="189" class="a"/><line x1="370" y1="189" x2="388" y2="189" class="a"/><line x1="560" y1="189" x2="578" y2="189" class="a"/>
  <text x="10" y="258" class="t">Khung viền đứt kèm chữ CHỜ là bước gây lãng phí; khung viền liền là bước tạo giá trị.</text>
  <text x="10" y="278" class="t">Bước GVCN xác nhận lại bị bỏ vì thông tin đã có trong hồ sơ học sinh (tinh giản).</text>
</svg>
<figcaption>Hình 1. Quy trình giấy xác nhận học sinh trước và sau tinh gọn (minh họa nguyên bản, thời gian giả lập).</figcaption>
</figure>

Bảng Kanban mẫu của Lab L03 (ngày hôm nay giả lập 15/03/2027):

| Cột | Thẻ (người phụ trách, hạn) | Quá hạn? |
|---|---|---|
| Cần làm | Lập đề cương ôn vào 10 môn Toán (TTCM Toán, 10/03) | Có |
| Cần làm | Gửi lịch ôn tập cho phụ huynh khối 9 (GVCN 9A, 20/03) | Không |
| Đang làm | Ra đề kiểm tra giữa kỳ II khối 6–8 (TTCM KHTN, 12/03) | Có |
| Đang làm | Kiểm tra nội bộ hồ sơ tổ Ngữ văn (PHT, 14/03) | Có |
| Xong | Phân công giáo viên dạy ôn vào 10 (HT, 20/02) | Không – đã xong |

Quan sát: 3 thẻ quá hạn đều chưa xong; thẻ hạn đúng hôm nay không tính quá hạn.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: vẽ quy trình trên giấy, Kanban bản in A3 | Đếm bước, dán thẻ, họp tổ không cần màn hình | Thấp | Không tự lọc quá hạn | Trường thiếu thiết bị; luôn làm bước vẽ quy trình trước |
| Bảng tính + biểu mẫu (Forms/Sheets hoặc Microsoft Forms/Excel) | Báo cáo tuần tự tổng hợp, KPI có công thức | Thường có trong tài khoản công vụ; kiểm tra trang chính thức | Phải tự viết công thức kiểm tra | **Mặc định** cho báo cáo lặp |
| Trello hoặc Planner | Kanban nhiều người, nhắc hạn | Tùy gói, kiểm tra trang chính thức | Không thay quy định văn thư | Tổ, BGH theo dõi tiến độ |
| eOffice và chữ ký số của đơn vị | Luồng văn bản 4 khâu, ký đúng thẩm quyền | Theo hệ thống được cấp | Không giả định kết nối với phần mềm khác | Văn bản hành chính chính thức |
| AI chat | Rà quy trình tìm bước trùng (p-r06), chuyển việc thành thẻ (p-t03), nháp báo cáo (p-r02), nháp bảng KPI (p-r07) | Tùy dịch vụ | Có thể đề xuất bỏ bước bắt buộc theo quy định; phải kiểm | Khi đã có mô tả quy trình không chứa dữ liệu cá nhân |
| AI Agent | Tạo thẻ hàng loạt từ biên bản giả | Cần môi trường được phép | Không tự giao việc, không tự gửi | Khi có người kiểm diff trước khi áp dụng |

## 5. Cầm tay chỉ việc

Lab L03, L04 chạy trong trình duyệt; tên nút theo lab. Google Drive, Biểu mẫu, Trello, Planner: chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Vẽ quy trình hiện tại.** Chọn một quy trình trùng tìm được ở Buổi 2 (ví dụ giấy xác nhận, duyệt kế hoạch dự giờ). Viết mỗi bước lên một thẻ: ai làm, mất bao lâu, có chờ không.
- Kết quả: dãy thẻ như hàng trên Hình 1; ghi tổng số bước, số lần chờ, tổng thời gian.
- Lỗi thường gặp: vẽ quy trình "như quy định" thay vì như đang làm thật. Cách sửa: hỏi người trực tiếp làm (văn thư, GV).

**Bước 2. Gọi tên lãng phí.** Mở Lab L03, **Phần 2. Nhận diện 7 lãng phí hành chính**. Chọn loại cho 9 tình huống, bấm **Chấm bài**. Áp cách gọi tên đó vào quy trình ở Bước 1.
- Kết quả: "Đúng x/9 tình huống"; mỗi câu sai có giải thích và cách giảm.
- Lỗi thường gặp: nhầm "nhập lặp" với "cộng tay". Nhập lặp là gõ lại cùng thông tin; cộng tay là tính tổng thủ công.

**Bước 3. Tinh giản và chuẩn hóa.** Gạch bước không tạo giá trị; với mỗi bước còn lại, ghi một biểu mẫu, một đầu mối, một hạn. Viết SOP 5–7 dòng (bước, R, A, hạn).
- Lỗi thường gặp: bỏ bước mà quy định bắt buộc (ví dụ ký của người có thẩm quyền). Cách sửa: đánh dấu "giữ theo quy định" và chỉ rút ngắn thời gian chờ.

**Bước 4. Dựng cây thư mục chuẩn.** Trên Drive/OneDrive công vụ, tạo: `01_BGH`, `02_To_chuyen_mon/To_A…To_E`, `03_Van_thu/Van_ban_den`, `03_Van_thu/Van_ban_di`, `04_Bao_cao_tuan`. Quy tắc tên tệp: `2027-03-15_KeHoach_DuGio_ToNguVan_v2`.
- Phân quyền: tổ trưởng sửa thư mục tổ mình; BGH xem tất cả; không chia sẻ "bất kỳ ai có liên kết" cho thư mục nội bộ.
- Lỗi thường gặp: mỗi người tạo thư mục riêng rồi chia sẻ chéo. Cách sửa: một chủ sở hữu (tài khoản trường), người khác được cấp quyền.

**Bước 5. Kanban trong Lab L03.** Bấm **Nạp dữ liệu mẫu**. Lab báo 8 thẻ, ngày giả lập 15/03/2027, 3 việc quá hạn.
- Thêm thẻ ở **Thêm thẻ việc**: Tiêu đề việc, Người phụ trách, Hạn → **Thêm thẻ**. Thiếu người phụ trách thì lab báo "Việc không có người phụ trách dễ bị bỏ quên".
- Chuyển cột bằng kéo thả hoặc nút ← →. Tích **Chỉ hiện việc quá hạn**, chọn **Người phụ trách** để lọc.
- Bấm **Xuất CSV bảng việc** làm minh chứng.

**Bước 6. Biểu mẫu báo cáo tuần trong Lab L04.** Bấm **Nạp dữ liệu mẫu**. Đọc tỷ lệ nộp 4/5 = 80% và tỷ lệ hoàn thành 31/36 = 86,1%. Thử nhập hoàn thành lớn hơn kế hoạch: lab từ chối. Chi tiết công thức bảng tính ở bài M04 (báo cáo tuần không nhập lại) và mẫu `tpl-sop-bao-cao-tuan`.

**Bước 7. Viết 3 KPI.** Dùng bảng 7 phần ở mục 2. Một KPI về thời gian quy trình, một về đúng hạn, một về chất lượng dữ liệu (ví dụ số dòng lỗi phát hiện trước khi phát hành).
- Lỗi thường gặp: KPI "100% GV nộp đúng hạn" không có mẫu số khi có GV nghỉ phép. Cách sửa: ghi mẫu số là số GV phải nộp trong kỳ.

**Bước 8. Mô phỏng luồng văn bản 4 khâu.** Dùng bộ hồ sơ giả `tpl-t04-ho-so-van-ban-gia`: đánh dấu ai tiếp nhận, ai chủ trì, ai ký theo thẩm quyền, ai phát hành, lưu ở đâu. Không ký thật.

**Bước 9. Đo trước/sau và xuất P3.** Ghi số bước, số lần chờ, thời gian trước và mục tiêu sau. Nộp LMS: CSV Kanban, CSV báo cáo, SOP, bảng 3 KPI, bảng đo.

## 6. Thực hành có hướng dẫn

Hands-on theo cấp (65 phút). Đầu vào: Lab L03, Lab L04, `ds-t03-nhiem-vu` (7 nhiệm vụ học kỳ II, ngày giả lập 15/03/2027, đúng 2 việc quá hạn), `ds-bao-cao-tuan`, Kanban bản in `tpl-t03-kanban-ban-in`, phiếu nhiệm vụ `ho-b3-hoc-vien`.

1. Vẽ quy trình cấp mình (gợi ý ở mục 8), đếm bước và chờ.
2. Nạp `ds-t03-nhiem-vu` vào Trello/Planner hoặc nhập vào Lab L03; kiểm tra đúng 2 việc quá hạn.
3. Tạo biểu mẫu báo cáo theo cấp; kiểm tra bằng Lab L04 hoặc bảng tính.
4. (Tùy chọn, có AI) Câu lệnh p-r06 với mô tả quy trình (không có tên người). Biến: trường, quy trình, vai trò, mô tả bước. Kiểm tra AI không đề xuất bỏ bước ký theo quy định. Câu lệnh p-t03 để chuyển biên bản giả thành thẻ; biến: đơn vị, ngày hôm nay, vai trò, đoạn việc.
5. Viết 3 KPI, dán đường dẫn sản phẩm (chế độ xem) lên LMS.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng (trích, Mầm non):

> Quy trình báo sĩ số ăn bán trú: trước 5 bước (GV ghi giấy → gửi ảnh → kế toán cộng tay → báo bếp → đối chiếu cuối ngày), 2 lần chờ. Sau: GV điền biểu mẫu trước 8:30, bảng tự cộng theo lớp, bếp xem trang tổng hợp, kế toán đối soát cuối tuần. KPI: tỷ lệ lớp báo sĩ số trước 8:30 = số lớp báo đúng giờ / số lớp có trẻ đi học trong ngày; nguồn bảng biểu mẫu; kỳ tuần; R: GV lớp, A: PHT bán trú; không dùng để xếp loại GV.

Checklist P3:

- [ ] Có sơ đồ quy trình trước/sau, ghi số bước và số lần chờ.
- [ ] SOP có bước, R, A, hạn; bước ký giữ đúng thẩm quyền.
- [ ] Mọi thẻ Kanban có người phụ trách và hạn; lọc quá hạn đúng.
- [ ] Báo cáo có mẫu số; tổ/lớp chưa nộp không tính là 0.
- [ ] 3 KPI đủ 7 phần, có baseline.
- [ ] Không KPI nào đếm số văn bản hay lượt đăng nhập để đánh giá GV.
- [ ] Không ký thật trên hồ sơ giả; không dữ liệu cá nhân trong biểu mẫu thử.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Lab L03, nạp mẫu | 8 thẻ: 3 cần làm, 3 đang làm, 2 xong, 3 quá hạn |
| 2 | Chuyển "Ra đề kiểm tra giữa kỳ II" sang Xong | Còn 2 quá hạn |
| 3 | Thêm thẻ không có người phụ trách | Bị từ chối, có giải thích |
| 4 | Lab L04, tổ C hoàn thành 12, kế hoạch 10 | Bị từ chối |
| 5 | `ds-t03-nhiem-vu`, ngày 15/03/2027 | Đúng 2 việc quá hạn (T-03, T-06) |
| 6 | KPI "số văn bản GV tải lên" | Bị loại khi rà theo rubric |

Cách phát hiện sai nhanh: nếu quy trình sau có cùng số lần chờ như trước, mới chỉ số hóa, chưa tinh gọn.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: mất mạng cả tuần ở điểm trường lẻ. Dùng Kanban bản in A3 và biểu mẫu giấy cùng cột; cuối tuần một người nhập một lần. Văn bản cần ký gấp: theo quy định ủy quyền hiện hành của đơn vị, không ký hộ.

### Mầm non
Biểu mẫu sĩ số ăn bán trú hằng ngày (dữ liệu giả), theo dõi cân nặng/chiều cao định kỳ chỉ ở mức tổng hợp theo nhóm lớp, phiếu kiểm tra vệ sinh an toàn thực phẩm. Kanban chuẩn bị ngày hội cho trẻ: thẻ "trang trí sân", "phân công đón trả trẻ", "kiểm tra đồ chơi an toàn", mỗi thẻ một người phụ trách.

### Tiểu học
Cây thư mục nộp kế hoạch bài dạy theo 5 khối; biểu mẫu báo cáo tuần của GVCN; bảng theo dõi tiến độ nhập nhận xét học bạ theo lớp (đã xong/chưa xong, không ghi nội dung nhận xét). KPI: tỷ lệ lớp hoàn thành nhận xét trước hạn nội bộ, mẫu số là số lớp của khối. Đánh giá theo TT 27/2020 đã được TT 89/2026 sửa đổi.

### THCS
Kanban học kỳ II: ôn thi vào 10, kiểm tra giữa kỳ, hoạt động trải nghiệm, mỗi việc một đầu mối (dùng mẫu Lab L03). Biểu mẫu tự tổng hợp kết quả kiểm tra nội bộ và tiến độ hồ sơ điện tử các tổ. Không lấy số tệp tải lên làm thước đo chất lượng tổ.

### THPT
Tái cấu trúc quy trình duyệt kế hoạch dạy học và cấp giấy xác nhận học sinh theo hướng không giấy khi quy định cho phép (Hình 1). Bảng KPI ôn thi tốt nghiệp và học sinh giỏi đo tiến độ tổ chức (số buổi ôn đã dạy/kế hoạch, tỷ lệ học sinh tham gia), không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng (CT 37/CT-TTg). Ký thật chỉ qua hệ thống được cấp phép.

**Cảnh báo pháp lý:** NĐ 30/2020/NĐ-CP về công tác văn thư; giá trị pháp lý chữ ký số, ký số từ xa và thẩm quyền ký phải rà văn bản chuyên ngành hiện hành (cần kiểm tra văn bản). Hồ sơ quản lý dùng dạng điện tử là chủ yếu (TT 15/2026, Điều 21 khoản 4) nhưng việc bỏ từng loại sổ giấy phải theo quy định của loại hồ sơ đó. Ký số học bạ số theo TT 70/2026, Điều 9. Các trích dẫn chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (theo tổ/bộ phận, có baseline 2 tuần): số bước và số lần chờ của quy trình đã chọn; thời gian xử lý trung bình; tỷ lệ tổ nộp báo cáo đúng hạn; số lần báo cáo bị trả lại vì sai mẫu; số việc quá hạn trên Kanban mỗi tuần. Không xếp hạng cá nhân, không hứa trước mức giảm.

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT tập huấn lại tổ trưởng và văn thư:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–8 | Lab L03 Phần 2, làm 9 tình huống lãng phí theo cặp | "Lãng phí nào tốn nhất ở tổ mình?" |
| 8–18 | Vẽ một quy trình của tổ trên giấy, đếm chờ | "Bước nào không tạo giá trị cho học sinh?" |
| 18–28 | Kanban: nạp mẫu, lọc quá hạn, thêm 2 thẻ của tổ | "Vì sao thẻ đã xong không tính quá hạn?" |
| 28–38 | Viết 1 KPI đủ 7 phần cho tổ | "Mẫu số là gì? Không dùng KPI này để làm gì?" |
| 38–45 | Chốt cây thư mục và quy tắc đặt tên | "Tệp này lưu ở đâu, ai sửa được?" |

Hoạt động đồng đẳng: hai tổ đổi KPI, kiểm tra 7 phần. Hỗ trợ 1:1: với người chưa quen bảng tính, làm Kanban bản in trước, rồi người kèm ngồi cạnh để họ tự nhập lên Trello/Planner.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0–3) và làm 7 câu hỏi trước, sau buổi. Minh chứng nộp vào **P3**: liên kết (chế độ xem) hoặc CSV bảng Kanban, biểu mẫu báo cáo và bảng tổng hợp có mẫu số, SOP quy trình đã tinh gọn, bảng 3 KPI có baseline, bảng đo trước/sau. KPI đếm số văn bản hoặc lượt đăng nhập phải thay trước khi sản phẩm được chấp nhận.

Hành động tiếp theo: trong 30 ngày, chạy quy trình mới ở một bộ phận, đo hai lần, điều chỉnh SOP. Buổi 4 kiểm tra dữ liệu chảy qua quy trình này có đúng, đủ, sạch, sống và được bảo vệ.
