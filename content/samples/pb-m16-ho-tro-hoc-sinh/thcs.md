---
id: smp-pb-m16-ho-tro-hoc-sinh--thcs
lessonId: pb-m16-ho-tro-hoc-sinh
level: THCS
title: "Quy trình chuyển tuyến, sổ tiến độ 8 ca và mẫu tập huấn p-m16 – Trường THCS Minh Họa"
productType: "Bảng 3 mức – 3 tầng + phiếu khách quan xử lý bắt nạt mạng + sổ tiến độ 8 ca chuẩn M16 + ma trận quyền + mẫu rà tập huấn p-m16"
summary: "Sản phẩm P4 của một trường THCS hư cấu 18 lớp, gồm quy trình 3 mức – 3 tầng xử lý tình huống bắt nạt học đường và trên mạng, hai phiếu ghi nhận khách quan, sổ theo dõi 8 ca giả lập đạt đúng 3/4 (75%) đúng hạn, ma trận phân quyền HoSoTuVan và một mẫu rà ghi chú giả lập bằng prompt p-m16 cho buổi tập huấn GVCN."
sessionIds: [b4]
portfolioId: P4
aiLevel: 1
school: "Trường THCS Minh Họa, xã Đô Lương (hư cấu), 18 lớp, 680 học sinh"
roles: [HT, PHT, GV, NV]
legalRefs:
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: luat91-2025
    article: "Đ24 dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: luat102-2016
    article: "Đ1 trẻ em dưới 16 tuổi"
  - id: tt15-2026
    article: "Đ17 k5 ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
reviewChecklist:
  - "Sổ tiến độ 8 ca ra đúng 6 ca tầng 2/3, 4 ca đã chuyển, tỷ lệ đúng hạn 3/4 (75%), 2 ca đang chờ (1 quá hạn, 1 còn hạn) và phản hồi GVCN 2/4 (50%)."
  - "Phiếu ghi nhận cho HS_DEMO_31 và HS_DEMO_33 không chứa nhãn bệnh hay suy đoán nguyên nhân, chỉ ghi hành vi và lời em nói."
  - "Ảnh chụp màn hình bằng chứng bắt nạt trên mạng được lưu ở hồ sơ riêng có phân quyền, không chuyển tiếp vào nhóm chat tổ."
  - "Sổ tiến độ dùng chung với PHT tuyệt đối không có họ tên học sinh và không có cột mô tả vấn đề."
  - "AI chỉ được dùng ở mức 1 trên ghi chú giả lập để phục vụ tập huấn GVCN, tuyệt đối không dán hồ sơ thật."
commonMistakes:
  - "Chuyển tiếp ảnh chụp màn hình tin nhắn bắt nạt có tên và ảnh học sinh vào nhóm chat chung của tổ chuyên môn để trao đổi."
  - "Đưa 2 ca đang chờ (CS_DEMO_06, CS_DEMO_08) vào mẫu số làm tỷ lệ đúng hạn sai thành 3/6 = 50%."
  - "Dán phiếu ghi nhận thật của học sinh lớp 8 vào công cụ AI để hỏi hướng xử lý tâm lý."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu; quy trình thật 100% không dùng AI; mức AI 1 chỉ áp dụng cho 1 ghi chú giả lập bằng prompt p-m16 để tạo câu hỏi gợi ý tập huấn GVCN, đã được tổ trưởng tư vấn duyệt trước khi sử dụng."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THCS Minh Họa, xã Đô Lương (hư cấu) có 18 lớp với 680 học sinh (đều dưới 16 tuổi, là trẻ em theo Luật Trẻ em 102/2016). Đầu tháng 12/2026, trường ghi nhận 8 ca cần quan tâm qua giáo viên chủ nhiệm, trong đó nổi lên tình trạng học sinh thu mình, bỏ bài và dấu hiệu bị trêu chọc qua tin nhắn nhóm lớp. Thực tế rà soát cho thấy ca `CS_DEMO_06` ghi nhận từ 09/12 nhưng đến 16/12 vẫn chưa có ai ở tổ tư vấn tiếp nhận, còn hai ca đã chuyển không có phản hồi lại cho GVCN. Hiệu trưởng yêu cầu Phó hiệu trưởng phụ trách (PHT C) và Tổ trưởng tư vấn chuẩn hóa ngay quy trình 3 mức – 3 tầng, mẫu phiếu ghi nhận khách quan, sổ theo dõi tiến độ tách biệt nội dung theo dữ liệu mẫu `ds-theo-doi-chuyen-tuyen`, ma trận phân quyền thư mục `HoSoTuVan`, và chuẩn bị một ví dụ tập huấn bằng prompt `p-m16` trên ghi chú giả lập.

## 2. Sản phẩm mẫu

**BỘ HỒ SƠ QUY TRÌNH CHUYỂN TUYẾN VÀ SỔ THEO DÕI TIẾN ĐỘ – PHIÊN BẢN 1**
Trường THCS Minh Họa (hư cấu) · Ngày tham chiếu ô P1: 16/12/2026 · Đầu mối tầng 2: Tổ tư vấn học đường · Người duyệt: HT

**Phần A. Quy trình 3 mức – 3 tầng và xử lý bằng chứng bắt nạt trên mạng**

| Mức | Dấu hiệu nhận diện ở THCS | Tầng chuyển | Hạn xử lý |
|---|---|---|---|
| Theo dõi | Thay đổi nhỏ, ngắn hạn sau một bài kiểm tra hoặc mâu thuẫn nhẹ | Tầng 1 – GVCN | Rà lại sau 2 tuần |
| Cần hỗ trợ | Thay đổi kéo dài > 2 tuần, bỏ bài nhiều lần, bị cô lập hoặc trêu chọc trên mạng, em chủ động xin giúp | Tầng 2 – Tổ tư vấn, PHT C | ≤ 2 ngày làm việc; báo lại GVCN *"đã tiếp nhận, đang hỗ trợ"* |
| Khẩn cấp | Ý định tự làm hại hoặc làm hại người khác; dấu hiệu bạo lực, xâm hại; nguy hiểm tức thời | Tầng 3 – HT, cơ sở y tế, cơ quan chức năng | Ngay trong ngày: không để em một mình, báo HT ngay, cấp cứu 115, báo cơ quan chức năng và Tổng đài 111 |

*Quy tắc riêng cho bằng chứng bắt nạt trên mạng:* Khi học sinh hoặc phụ huynh cung cấp ảnh chụp màn hình tin nhắn trêu chọc, GVCN và tổ tư vấn lưu thẳng vào thư mục hồ sơ riêng của ca trong `HoSoTuVan`, **không chuyển tiếp vào nhóm chat tổ hay nhóm GVCN**. Nếu thông tin riêng tư của học sinh đã bị lan truyền rộng, kích hoạt ngay quy trình xử lý sự cố dữ liệu và phối hợp gia đình.

**Phần B. Phiếu ghi nhận khách quan cho 2 tình huống THCS (dữ liệu giả lập)**

| Trường thông tin | Phiếu 1 – HS_DEMO_31 (Lớp 8C) | Phiếu 2 – HS_DEMO_33 (Lớp 7B) |
|---|---|---|
| Thời gian, bối cảnh | 09/12/2026, tổng hợp 2 tuần (25/11–09/12) giờ ra chơi và tiết học | 11/12/2026, tổng hợp 3 tuần (20/11–11/12) tại lớp 7B |
| Quan sát cụ thể | Trong 2 tuần, em ngồi một mình giờ ra chơi 6/10 buổi; 3 lần không nộp bài tập môn Toán và Ngữ văn. Thứ Tư 09/12 em nói với GVCN: *"Em không muốn đến lớp nữa."* | Ba tuần liên tiếp em không trao đổi với bạn cùng bàn, điểm kiểm tra thường xuyên hai môn giảm so với tháng trước. Ngày 10/12 em khóc trong tiết sinh hoạt và nói: *"Em muốn chuyển lớp vì bị các bạn lập nhóm trêu trên mạng."* |
| Ghi chú đã loại bỏ | Bỏ hoàn toàn câu *"em bị trầm cảm do bố mẹ không quan tâm"* (nhãn bệnh + suy đoán). | Bỏ hoàn toàn câu *"em quá nhạy cảm, dễ bị kích động"* (phán xét). |
| Việc đã làm ngay & Đề xuất | Lắng nghe riêng sau giờ học, hẹn trao đổi với tổ tư vấn. Đề xuất: **Cần hỗ trợ** (Tầng 2). | Giữ ảnh chụp màn hình vào hồ sơ riêng, không phát tán; báo tổ tư vấn. Đề xuất: **Cần hỗ trợ** (Tầng 2), phối hợp gia đình. |

**Phần C. Sổ theo dõi tiến độ 8 ca giả lập (`ds-theo-doi-chuyen-tuyen`, không tên học sinh, không nội dung)**

Ngày tham chiếu ô P1 = `=DATE(2026;12;16)`.
- Cột I (Ngày làm việc): `=IF(B2="Theo dõi";"";IF(F2="";NETWORKDAYS(C2;$P$1)-1;NETWORKDAYS(C2;F2)-1))`
- Cột J (Hạn): `=IF(B2="Khẩn cấp";0;IF(B2="Cần hỗ trợ";2;""))`
- Cột K (Kết luận): `=IF(B2="Theo dõi";"TẦNG 1 – RÀ LẠI SAU 2 TUẦN";IF(F2<>"";IF(I2<=J2;"ĐÚNG HẠN";"TRỄ");IF(I2>J2;"QUÁ HẠN – CHƯA CÓ NGƯỜI NHẬN";"ĐANG CHỜ – CÒN TRONG HẠN")))`

| Mã ca | Mức | Ngày ghi nhận | Tầng 2/3 nhận | Phản hồi GVCN | Ngày làm việc | Hạn | Kết luận |
|---|---|---|---|---|---:|---:|---|
| CS_DEMO_01 | Cần hỗ trợ | 01/12/2026 | 02/12/2026 | Có | 1 | 2 | ĐÚNG HẠN |
| CS_DEMO_02 | Theo dõi | 02/12/2026 | – | – | – | – | TẦNG 1 – RÀ LẠI SAU 2 TUẦN |
| CS_DEMO_03 | Cần hỗ trợ | 03/12/2026 | 08/12/2026 | Không | 3 | 2 | TRỄ |
| CS_DEMO_04 | Khẩn cấp | 04/12/2026 | 04/12/2026 | Có | 0 | 0 | ĐÚNG HẠN |
| CS_DEMO_05 | Cần hỗ trợ | 07/12/2026 | 09/12/2026 | Không | 2 | 2 | ĐÚNG HẠN |
| CS_DEMO_06 | Cần hỗ trợ | 09/12/2026 | (chưa) | – | 5 | 2 | QUÁ HẠN – CHƯA CÓ NGƯỜI NHẬN |
| CS_DEMO_07 | Theo dõi | 10/12/2026 | – | – | – | – | TẦNG 1 – RÀ LẠI SAU 2 TUẦN |
| CS_DEMO_08 | Cần hỗ trợ | 14/12/2026 | (chưa) | – | 2 | 2 | ĐANG CHỜ – CÒN TRONG HẠN |

**Trang TongHop (báo cáo PHT C trình HT ngày 16/12/2026):**
- Ca cần Tầng 2/3: `6` (`=COUNTIF(SoTheoDoi!B2:B9;"<>Theo dõi")`).
- Ca đã chuyển: `4` (`CS_DEMO_01, 03, 04, 05`).
- Tỷ lệ chuyển đúng hạn (trên ca đã chuyển): **`3/4 (75,0%)`** (`CS_DEMO_03` trễ 1 ngày làm việc).
- Ca đang chờ (báo riêng, không gộp mẫu số): **`2`** ca gồm `CS_DEMO_06` **QUÁ HẠN** (5 ngày làm việc, yêu cầu tổ tư vấn nhận ngay) và `CS_DEMO_08` còn trong hạn (ngày thứ 2; sang 17/12 sẽ quá hạn).
- Tỷ lệ phản hồi GVCN: **`2/4 (50,0%)`** (nhắc tổ tư vấn bổ sung phản hồi "đã tiếp nhận" cho `CS_DEMO_03` và `CS_DEMO_05`).

**Phần D. Ma trận phân quyền và ví dụ tập huấn bằng prompt `p-m16`**

- **Phân quyền `HoSoTuVan` (đối chiếu Lab L06):** Dữ liệu sức khỏe, tâm lý thuộc dữ liệu nhạy cảm (NĐ 356/2025, Điều 4 khoản 2); trẻ em dưới 16 tuổi được bảo vệ theo Luật 102/2016 (Điều 1) và Luật 91/2025 (Điều 3, Điều 24). Thư mục chỉ chia sẻ **Người cụ thể**: GVCN lớp có ca (chỉ quyền tạo/xem ca lớp mình), Tổ tư vấn (xử lý), PHT C (điều phối), HT (duyệt Tầng 3). Tuyệt đối không dùng chế độ "Trong tổ chức".
- **Ví dụ dùng AI mức 1 cho buổi tập huấn GVCN (chỉ dùng dữ liệu giả lập, không dùng cho ca thật – TT 15/2026 Điều 17 khoản 5):** Tổ trưởng tư vấn nạp ghi chú giả lập *"HS_DEMO_34 có vết bầm ở tay, em nói 'đừng nói với ai, về nhà em lại bị'"* vào prompt `p-m16`.
  - *(đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình)*: `KHẨN CẤP – người phụ trách xử lý ngay trong ngày, không dùng AI để quyết định. Từ ngữ cần giữ: quan sát vết bầm và lời em nói trong ngoặc kép. Cảnh báo: không hứa giữ bí mật tuyệt đối; báo Hiệu trưởng ngay và phối hợp cơ quan chức năng, Tổng đài 111.`
  - Tổ trưởng tư vấn rà soát bản nháp trên, bổ sung thêm lưu ý giữ học sinh an toàn không để ở một mình rồi mới đưa vào tài liệu tập huấn 45 phút cho GVCN.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 3 trên cả 4 tiêu chí rubric của bài M16. Về số liệu tiến độ, bảng 8 ca và trang tổng hợp ra chính xác các mốc kiểm thử của bài: 6 ca tầng 2/3, 4 ca đã chuyển, tỷ lệ đúng hạn 3/4 = 75%, 2 ca đang chờ tách khỏi mẫu số (1 quá hạn, 1 còn trong hạn) và phản hồi GVCN 2/4 = 50%, dùng đúng hàm `NETWORKDAYS` nên `CS_DEMO_03` tính đúng 3 ngày làm việc thay vì 5 ngày lịch. Về phiếu ghi nhận và bảo mật, hai phiếu mẫu đều khách quan, có quy tắc bảo vệ bằng chứng ảnh chụp màn hình bắt nạt mạng, tách biệt sổ tiến độ với hồ sơ chi tiết và phân quyền Người cụ thể theo Lab L06. Về giới hạn AI, quy trình thật hoàn toàn không dùng AI; AI mức 1 chỉ xuất hiện ở ví dụ tập huấn giả lập có kiểm duyệt của tổ trưởng tư vấn. Để nâng cao hơn, trường nên bổ sung lịch kiểm tra ngẫu nhiên 20% phiếu ghi nhận mỗi tháng theo checklist khách quan.

## 4. Điều chỉnh cho trường của bạn

Với trường THCS ở vùng khó khăn chưa có phòng tư vấn riêng và chưa có tài khoản lưu trữ dùng chung, sổ tiến độ vẫn duy trì trên một tệp bảng tính có mật khẩu do PHT giữ, còn phiếu ghi nhận và ảnh chụp màn hình bằng chứng in/lưu trong phong bì dán kín cất tại tủ có khóa của Hiệu trưởng. Nếu trường chưa có tổ tư vấn nhiều thành viên, Hiệu trưởng chỉ định PHT làm đầu mối Tầng 2 cùng giáo viên Tổng phụ trách Đội và lập sẵn đầu mối liên hệ công an xã, trạm y tế xã cho tình huống khẩn cấp. Khi báo cáo cuối tháng toàn trường, nếu tổng số ca của một khối dưới 5 ca thì gộp số liệu toàn trường để tránh vô tình làm lộ danh tính học sinh.
