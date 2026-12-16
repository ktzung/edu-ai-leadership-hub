# Quy trình chuyển người phụ trách khi học sinh cần hỗ trợ

Áp dụng cho: Trường ______________________ · Năm học: ________ · Phiên bản: 1.0 · Người ban hành: ____________

Ví dụ dùng dữ liệu giả lập (Trường Minh Họa, mã CS_DEMO_01…). Quy trình này giúp **chuyển đúng người, đúng lúc, giữ bí mật**. Giáo viên, nhân viên và công cụ AI **không chẩn đoán** tâm lý hay y khoa. Công tác tư vấn trong trường học thực hiện theo quy định hiện hành (cần kiểm tra văn bản).

## 1. Ba mức và ba tầng

| Mức | Dấu hiệu (ví dụ quan sát được) | Tầng xử lý | Hạn chuyển (quy ước nội bộ, trường tự điều chỉnh) |
|---|---|---|---|
| Theo dõi | Thay đổi nhỏ, ngắn hạn: mệt, buồn sau một sự việc cụ thể | Tầng 1 – GVCN | Rà lại sau 2 tuần |
| Cần hỗ trợ | Thay đổi kéo dài trên 2 tuần, ảnh hưởng học tập, quan hệ bạn bè; học sinh chủ động xin giúp | Tầng 2 – Tổ tư vấn, BGH phụ trách | Trong 2 ngày làm việc |
| Khẩn cấp | Học sinh nói về ý định làm hại bản thân hoặc người khác; dấu hiệu bị xâm hại, bạo lực; nguy hiểm tức thời đến sức khỏe, tính mạng | Tầng 3 – HT, chuyên gia, cơ sở y tế, cơ quan chức năng | **Ngay trong ngày** |

Khẩn cấp:
- Không để học sinh ở một mình khi có nguy hiểm tức thời; báo HT ngay.
- Nguy hiểm đến sức khỏe, tính mạng: gọi cấp cứu 115.
- Dấu hiệu trẻ em bị xâm hại, bạo lực: báo cơ quan chức năng; có thể gọi Tổng đài 111 (bảo vệ trẻ em).
- Liên hệ gia đình theo quy trình; nếu nghi ngờ nguy cơ đến từ trong gia đình, HT trao đổi với cơ quan chức năng trước.
- Không hứa với học sinh "thầy cô giữ bí mật tuyệt đối" khi có nguy cơ về an toàn; nói rõ sẽ báo người có thể giúp em.

## 2. Phiếu ghi nhận ban đầu (GVCN điền; lưu hồ sơ riêng có phân quyền)

| Mục | Ghi chú cách viết |
|---|---|
| Mã ca | Mã nội bộ, không ghi tên trong sổ theo dõi chung |
| Ngày, giờ, bối cảnh | Ví dụ: giờ ra chơi, sân trường |
| Điều quan sát được | Hành vi cụ thể, số lần, khoảng thời gian. **Không ghi nhãn bệnh, không suy đoán nguyên nhân** |
| Lời học sinh nói (nếu em chủ động chia sẻ) | Ngắn, nguyên văn, trong ngoặc kép |
| Việc đã làm ngay | Ví dụ: lắng nghe, hỏi em cần gì, báo tổ tư vấn |
| Mức đề xuất | Theo dõi / Cần hỗ trợ / Khẩn cấp |
| Người nhận chuyển, ngày giờ | Vai trò |

Ví dụ đúng: "Trong 2 tuần, em ngồi một mình giờ ra chơi 6/10 buổi; 3 lần không nộp bài; ngày 09/12 em nói: 'em không muốn đến lớp nữa'."
Phản ví dụ: "Em bị trầm cảm", "em có vấn đề tâm lý", "do bố mẹ không quan tâm".

## 3. Sổ theo dõi tiến độ (tách khỏi nội dung)

Sổ chỉ có: mã ca, mức, ngày ghi nhận, tầng hiện tại, vai trò phụ trách, ngày tầng 2 nhận, đã phản hồi GVCN (có/không), trạng thái. **Không có mô tả vấn đề.**

Quy tắc tính (ngày tham chiếu ví dụ 16/12/2026):
- Số ngày làm việc đã trôi = NETWORKDAYS(ngày ghi nhận; ngày tầng 2 nhận hoặc ngày tham chiếu) − 1.
- Đã có người nhận: ≤ hạn → ĐÚNG HẠN; > hạn → TRỄ.
- Chưa có người nhận: > hạn → QUÁ HẠN – CHƯA CÓ NGƯỜI NHẬN; ≤ hạn → ĐANG CHỜ – CÒN TRONG HẠN.
- Ca đang chờ không tính vào tỷ lệ đúng hạn.

Kết quả mẫu: 6 ca cần tầng 2/3; 4 ca đã chuyển, đúng hạn 3/4 = 75%; CS_DEMO_06 quá hạn (5 ngày làm việc); CS_DEMO_08 còn trong hạn (2 ngày); phản hồi GVCN 2/4 = 50%.

## 4. Ma trận quyền truy cập

| Hồ sơ | GVCN của em | Tổ tư vấn | HT/PHT phụ trách | Nhân viên y tế | GV bộ môn | Người khác |
|---|---|---|---|---|---|---|
| Phiếu ghi nhận ban đầu | Sửa | Xem | Xem | — | — | — |
| Hồ sơ tư vấn | — (chỉ nhận phản hồi đã tiếp nhận) | Sửa | Xem khi cần | — | — | — |
| Thông tin sức khỏe liên quan | Xem phần cần cho lớp | Xem khi được đồng ý theo quy định | Xem | Sửa | — | — |
| Sổ theo dõi tiến độ | Xem ca của lớp mình | Sửa | Xem | — | — | — |

Dữ liệu sức khỏe là dữ liệu nhạy cảm (NĐ 356/2025, Điều 4); phân quyền, giới hạn truy cập (Điều 4 khoản 2). Không đưa phiếu ghi nhận, hồ sơ tư vấn lên công cụ AI. Không thảo luận ca trong nhóm chat chung.

## 5. Quy trình

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Quan sát, lắng nghe, ghi phiếu ghi nhận | GVCN | GVCN | Trong ngày |
| 2 | Xác định mức theo bảng mục 1 | GVCN | Tổ trưởng tư vấn | Trong ngày |
| 3 | Khẩn cấp: báo HT, gọi hỗ trợ khẩn cấp khi cần | Người phát hiện | HT | Ngay |
| 4 | Cần hỗ trợ: chuyển tổ tư vấn, ghi sổ tiến độ | GVCN | PHT phụ trách | 2 ngày làm việc |
| 5 | Tầng 2 tiếp nhận, phản hồi GVCN "đã tiếp nhận" (không kể chi tiết) | Tổ tư vấn | Tổ trưởng tư vấn | Khi nhận |
| 6 | Cần chuyên môn ngoài trường: HT quyết định, phối hợp gia đình, chuyên gia, cơ quan chức năng | Tổ tư vấn | HT | Theo ca |
| 7 | Rà sổ tiến độ hằng tuần, nhắc ca quá hạn | PHT | HT | Thứ Sáu |

## 6. Đo hiệu quả (theo khối/toàn trường, không theo cá nhân; nhóm dưới 5 ca không công bố số)

| Tháng | Ca cần tầng 2/3 | Tỷ lệ chuyển đúng hạn | Ca quá hạn chưa có người nhận | Tỷ lệ phản hồi GVCN | Số lần hồ sơ bị chia sẻ sai quyền |
|---|---|---|---|---|---|
| Baseline | | | | | |
| Tháng 1 | | | | | |
| Tháng 3 | | | | | |

Người duyệt quy trình: ____________________ Ngày: ____/____/________
