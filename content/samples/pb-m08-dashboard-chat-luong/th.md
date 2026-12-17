---
id: smp-pb-m08-dashboard-chat-luong--th
lessonId: pb-m08-dashboard-chat-luong
level: TH
title: "Dashboard đánh giá định kỳ khối 5 có mẫu số – Trường Tiểu học Sơn Ca"
productType: "Dashboard bảng tính + Bảng hành động rà soát + Quy chế phân quyền (P6)"
summary: "Sản phẩm P6 cho trường tiểu học hư cấu 16 lớp: dashboard theo dõi kết quả kiểm tra định kỳ môn Toán lớp 5 theo TT 27/2020 (đã sửa đổi bởi TT 89/2026), tách học sinh chưa dự kiểm tra khỏi điểm 0 và ẩn lớp ghép 4 học sinh."
sessionIds: [b6]
portfolioId: P6
aiLevel: 2
school: "Trường Tiểu học Sơn Ca, xã Xuân Hòa (hư cấu), 16 lớp, 486 học sinh, 29 giáo viên"
roles: [PHT, HT, TTCM]
legalRefs:
  - id: tt27-2020
  - id: tt89-2026
  - id: ct37-2026
    article: "không lấy riêng tỷ lệ khá giỏi, tốt nghiệp để khen thưởng"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
  - id: nd356-2025
    article: "Đ4 danh mục dữ liệu nhạy cảm; k2 phân quyền giới hạn truy cập"
reviewChecklist:
  - "Chỉ số môn Toán lớp 5 có đủ tử số, mẫu số (số học sinh có bài kiểm tra), kỳ dữ liệu và nguồn trích xuất."
  - "Ba học sinh lớp 5B nghỉ ốm chưa dự kiểm tra được tách riêng, không tính là 0 điểm hay gộp vào nhóm dưới 5."
  - "Lớp ghép 5G ở điểm lẻ Bản Đá có 4 học sinh được ẩn số liệu và không cộng vào dòng tổng khối 5 để chặn suy ngược."
  - "Không quy đổi kết quả nhận xét thường xuyên thành điểm số và không dùng dashboard để xếp hạng lớp hay giáo viên."
  - "Đoạn nhận xét phân biệt rõ tương quan với nhân quả và ghi rõ phần chỉnh sửa từ bản nháp AI."
commonMistakes:
  - "Tự đặt thang điểm quy đổi cho các môn đánh giá bằng nhận xét như Đạo đức, Tự nhiên và Xã hội để vẽ biểu đồ chung."
  - "Chia tổng điểm lớp 5B cho sĩ số 32 thay vì 29 em có bài, làm tụt điểm trung bình giả tạo."
  - "Công khai danh sách điểm từng học sinh trên bảng tin hoặc bật quyền 'Bất kỳ ai có liên kết' cho tệp dashboard."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu; sử dụng trợ lý soạn thảo (Mức 2) theo prompt p-m08 để viết nháp nhận xét từ bảng tổng hợp rồi PHT chỉnh sửa lại."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Sơn Ca (hư cấu, xã Xuân Hòa) có 16 lớp với 486 học sinh và 29 giáo viên, gồm điểm chính và 1 điểm lẻ Bản Đá có lớp ghép 5G (chỉ 4 học sinh lớp 5). Sau kỳ kiểm tra định kỳ cuối học kỳ I môn Toán lớp 5 theo quy định đánh giá học sinh tiểu học (TT 27/2020, đã được sửa đổi bởi TT 89/2026), một số ý kiến trong cuộc họp tổ cho rằng lớp 5B "sút phong độ" vì điểm trung bình trong bảng tổng hợp nháp chỉ còn 6,16. Kiểm tra lại, PHT chuyên môn phát hiện 3 học sinh lớp 5B nghỉ ốm chưa làm bài kiểm tra bổ sung nhưng bảng nháp lại chia tổng điểm cho cả 32 học sinh. PHT dựng lại dashboard bảng tính chuẩn có mẫu số, tách dữ liệu thiếu, ẩn lớp ghép nhỏ và lập bảng rà soát nộp minh chứng P6. Dữ liệu dưới đây là giả lập theo lớp, không có tên học sinh.

## 2. Sản phẩm mẫu

**HỒ SƠ P6 – DASHBOARD CHẤT LƯỢNG KIỂM TRA ĐỊNH KỲ MÔN TOÁN KHỐI 5 (CUỐI HỌC KỲ I)**
Trường Tiểu học Sơn Ca (hư cấu) · Người lập: PHT chuyên môn · Nguồn: Tổng hợp bài kiểm tra định kỳ cuối học kỳ I (xuất ngày 15/12/2026) · Quyền chia sẻ: BGH và TTCM khối 4–5 ở chế độ **Người xem**

### Phần A. Định nghĩa chỉ số và quy ước sàng lọc nội bộ

| Tên chỉ số | Tử số | Mẫu số | Kỳ dữ liệu | Nguồn & Nguyên tắc |
|---|---|---|---|---|
| Điểm TB bài KT định kỳ | Tổng điểm các bài đã chấm | Số học sinh **có bài kiểm tra** | Cuối học kỳ I | Sổ tổng hợp điểm lớp; không quy đổi nhận xét thành điểm |
| Tỷ lệ bài dưới 5 điểm | Số bài có điểm dưới 5 | Số học sinh **có bài kiểm tra** | Cuối học kỳ I | Chỉ dùng sàng lọc hỗ trợ học sinh, không xếp loại GV |
| Tỷ lệ chưa dự kiểm tra | Số học sinh vắng có lý do | Tổng sĩ số lớp | Cuối học kỳ I | Tách riêng để lên lịch kiểm tra bổ sung |

Ngưỡng rà soát nội bộ (quy ước tự đặt của trường, không phải quy định xét hoàn thành chương trình): Tỷ lệ bài dưới 5 điểm **từ 15,0% trở lên** hoặc tỷ lệ chưa dự kiểm tra **từ 5,0% trở lên**.

### Phần B. Bảng tổng hợp dữ liệu khối 5 (môn Toán)

| Lớp | Sĩ số | Có bài KT | Chưa dự KT | Tổng điểm | Điểm TB | Bài dưới 5 | Tỷ lệ dưới 5 | Tỷ lệ chưa dự | Ký sổ LLĐT đúng hạn (giả lập) | Trạng thái |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 5A | 34 | 34 | 0 | 265,2 | 7,80 | 2 | 5,9% | 0,0% | 94,1% | |
| 5B | 32 | 29 | 3 | 197,2 | 6,80 | 6 | 20,7% | 9,4% | 75,0% | CẦN RÀ SOÁT |
| 5C | 35 | 34 | 1 | 255,0 | 7,50 | 3 | 8,8% | 2,9% | 88,6% | |
| 5D | 31 | 31 | 0 | 223,2 | 7,20 | 4 | 12,9% | 0,0% | 83,9% | |
| 5G (điểm lẻ) | 4 | – | – | – | mẫu quá nhỏ | – | mẫu quá nhỏ | mẫu quá nhỏ | mẫu quá nhỏ | |
| **Khối 5 (4 lớp ≥ 5 HS)** | **132** | **128** | **4** | **940,6** | **7,35** | **15** | **11,7%** | **3,0%** | **85,6%** | **1 lớp rà soát** |

*Kiểm chứng lỗi cũ*: Nếu chia nhầm `197,2 / 32` thì điểm TB 5B tụt thành `6,16`; khi chia đúng mẫu số `29` học sinh có bài, điểm TB thực tế là `6,80` (ghi rõ 3 em chờ kiểm tra bổ sung). Dòng khối 5 tính bằng `SUMIFS` với điều kiện `">=5"` trên 4 lớp điểm chính (128 bài) để không thể dùng phép trừ suy ngược điểm của 4 học sinh lớp ghép 5G.

### Phần C. Bảng hành động rà soát (gắn minh chứng bài làm học sinh)

| Nhóm cần rà soát | Dấu hiệu (có mẫu số) | Câu hỏi cần kiểm chứng từ bài làm | Người phụ trách | Hạn | Kết quả rà soát |
|---|---|---|---|---|---|
| 5B – Toán | Dưới 5: 6/29 = 20,7%; chưa dự KT: 3/32 = 9,4% | Ba học sinh nghỉ ốm đã có lịch kiểm tra bổ sung trong tuần tới chưa? Sáu bài dưới 5 đang vướng ở dạng bài số thập phân hay giải toán có lời văn? Cần tổ chức kèm cặp tại lớp thế nào? | GVCN 5B, TTCM khối 4–5 | 24/12/2026 | Chờ cập nhật sau kiểm tra bổ sung |
| 5D – Toán | Dưới 5: 4/31 = 12,9% (dưới ngưỡng 15%) | GVCN tự đối chiếu minh chứng bài làm của 4 em để hỗ trợ thường xuyên trong giờ tự học | GVCN 5D | Đầu HK II | Theo dõi định kỳ |

### Phần D. Nhận xét trình hội đồng (có đối chiếu bản nháp AI)

**Bản nháp do trợ lý AI gợi ý từ bảng tổng hợp trên** (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình):
"Lớp 5A dẫn đầu khối với điểm TB 7,80 nhờ tỷ lệ phụ huynh ký sổ liên lạc điện tử cao nhất (94,1%), còn lớp 5B đứng cuối khối (6,80) do phụ huynh ít quan tâm (75,0%). Trường cần bắt buộc 100% phụ huynh 5B ký sổ điện tử để kéo điểm Toán lên."

**Bản PHT đã chỉnh sửa trước khi trình Hiệu trưởng duyệt:**
"Cuối học kỳ I khối 5 (tính trên 4 lớp từ 5 học sinh trở lên, gồm 128/132 em đã làm bài): điểm TB Toán đạt 7,35; tỷ lệ bài dưới 5 là 15/128 = 11,7%; còn 4 em (3,0%) nghỉ ốm sẽ kiểm tra bổ sung. Lớp 5B vượt ngưỡng rà soát nội bộ ở cả hai chỉ số (6/29 = 20,7% dưới 5; 3/32 = 9,4% chưa dự kiểm tra). Dù tỷ lệ ký sổ liên lạc điện tử của 4 lớp cùng chiều với điểm trung bình, **tương quan không chứng minh nhân quả** (có thể do điều kiện thiết bị gia đình hoặc yếu tố khác). TTCM khối 4–5 và GVCN 5B sẽ rà soát trực tiếp minh chứng bài làm trong 1 tuần để lên kế hoạch phụ đạo phù hợp; lớp ghép 5G (4 học sinh) được ẩn số liệu và theo dõi trực tiếp cùng GV phụ trách điểm lẻ. Dashboard chỉ phục vụ hỗ trợ học sinh, không xếp hạng lớp hay đánh giá thi đua giáo viên (Chỉ thị 37/CT-TTg)."

## 3. Vì sao mẫu này đạt

Mẫu đáp ứng trọn vẹn bốn tiêu chí rubric của bài M08 và bám sát đặc thù Tiểu học. Chỉ số được định nghĩa rõ ràng với mẫu số là số học sinh có bài kiểm tra, đồng thời tuân thủ TT 27/2020 (đã sửa đổi bởi TT 89/2026) khi không tự ý quy đổi nhận xét thường xuyên thành điểm số. Lỗi chia nhầm sĩ số ở lớp 5B được chỉ rõ bằng con số kiểm chứng (6,16 so với 6,80), nhóm 4 học sinh lớp ghép điểm lẻ được ẩn sạch và chặn suy ngược ở dòng khối. Bảng hành động gắn liền với việc xem minh chứng bài làm thực tế của học sinh thay vì phán xét cảm tính. Đoạn nhận xét đã sửa loại bỏ suy diễn nhân quả sai lầm từ bản nháp AI về sổ liên lạc điện tử. Để đạt mức vượt trội hơn nữa, trường có thể bổ sung thêm trang chỉ số tương tự cho môn Tiếng Việt khối 5 và ghi lại kết quả rà soát sau khi 3 học sinh lớp 5B hoàn thành kiểm tra bổ sung.

## 4. Điều chỉnh cho trường của bạn

Với khối lớp 1, 2, 3, giáo viên có thể giữ nguyên cấu trúc bảng tính này nhưng điều chỉnh ngưỡng rà soát nội bộ phù hợp đặc điểm đầu cấp và tập trung rà soát kỹ kỹ năng đọc trôi chảy, viết chính tả thay vì chỉ nhìn vào điểm số. Ở những trường tiểu học không có lớp ghép dưới 5 học sinh, vẫn nên giữ nguyên công thức `IF(B2<5;"mẫu quá nhỏ";...)` trong mẫu để phòng trường hợp lọc theo nhóm đối tượng nhỏ hơn (như nhóm học sinh hòa nhập). Nếu phòng họp không có máy chiếu, PHT in duy nhất bảng tổng hợp đã ẩn lớp ghép và bảng hành động rà soát trên một tờ A4.
