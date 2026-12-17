---
id: smp-ss-b3-dieu-hanh-so-tinh-gon--th
lessonId: ss-b3-dieu-hanh-so-tinh-gon
level: TH
title: "Kanban 5 khối, biểu mẫu báo cáo tuần GVCN và bảng tiến độ nhận xét học bạ – Trường Tiểu học Minh Họa"
productType: Kanban khối + biểu mẫu báo cáo tuần + bảng tiến độ nhận xét + cây thư mục kế hoạch bài dạy (P3)
summary: Sản phẩm P3 của một trường tiểu học hư cấu 20 lớp cuối học kỳ I, gồm cây thư mục nộp kế hoạch bài dạy theo 5 khối, biểu mẫu báo cáo tuần của GVCN, trang tiến độ nhập nhận xét có mẫu số, Kanban khối và 3 KPI.
sessionIds: [b3]
portfolioId: P3
aiLevel: 2
school: "Trường Tiểu học Minh Họa, xã Hòa Bình (hư cấu), 20 lớp, 640 học sinh, 34 giáo viên"
roles: [HT, PHT, TTCM]
legalRefs:
  - id: tt27-2020
  - id: tt89-2026
  - id: tt70-2026
    article: Đ9 ký số
  - id: tt15-2026
    article: Đ21 k4 hồ sơ điện tử là chủ yếu
reviewChecklist:
  - Bảng tiến độ chỉ ghi đã xong hoặc chưa xong, không chứa nội dung nhận xét của học sinh nào.
  - Tỉ lệ hoàn thành ghi tử số/mẫu số và nêu khối chưa báo cáo.
  - Cây thư mục có một chủ sở hữu là tài khoản trường và quy tắc đặt tên tệp.
  - Mọi thẻ Kanban có người phụ trách, hạn và minh chứng; thẻ quá hạn được lọc đúng.
  - Đoạn do trợ lý soạn thảo gợi ý được ghi rõ nguồn gốc và người sửa.
commonMistakes:
  - Dán nhận xét của từng học sinh vào biểu mẫu báo cáo tuần để "tiện theo dõi", làm thông tin riêng của trẻ lộ cho cả khối.
  - Đo tiến độ bằng số lần GVCN đăng nhập phần mềm học bạ thay vì số học sinh đã có nhận xét.
  - Ghi căn cứ đánh giá là TT 27/2020 mà không nói đã được sửa đổi bởi TT 89/2026.
authorship: Mẫu minh họa do nhóm biên soạn viết với dữ liệu hư cấu; dùng trợ lý soạn thảo (mức 2) cho bản nháp SOP, người lập đã sửa hạn và bỏ một bước AI tự thêm.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Minh Họa (hư cấu) có 20 lớp ở 5 khối, mỗi khối 4 lớp, 640 học sinh. Cuối học kỳ I, giáo viên chủ nhiệm vừa phải nhập nhận xét học bạ, vừa nộp báo cáo tuần và kế hoạch bài dạy. Mỗi người gửi một kiểu tệp qua tin nhắn; tổ trưởng khối chép lại; phó hiệu trưởng (PHT A) cộng tay 5 khối mất khoảng 75 phút mỗi tuần và không biết lớp nào chậm nhập nhận xét đến khi sát hạn. PHT A được giao làm P3 trong tuần 04–08/01/2027 để chạy thử ngay trước hạn nội bộ 13/01/2027. Dữ liệu là giả lập.

## 2. Sản phẩm mẫu

**SẢN PHẨM P3 – ĐIỀU HÀNH CUỐI HỌC KỲ I THEO KHỐI**
Trường Tiểu học Minh Họa (hư cấu) · Người lập: PHT A · Ngày lập: 06/01/2027 · Người duyệt: Hiệu trưởng · Trạng thái: chạy thử

**Phần A. Cây thư mục kế hoạch bài dạy và báo cáo (chủ sở hữu: tài khoản trường)**

```
01_BGH
02_Ke_hoach_bai_day/Khoi_1, Khoi_2, Khoi_3, Khoi_4, Khoi_5 (mỗi khối có Tuan_18)
04_Bao_cao_tuan/2027-01-08
05_Hoc_ba_tien_do (chỉ PHT A và tổ trưởng khối xem)
```

Quy tắc tên tệp: `2027-01-08_KHBD_Khoi3_Lop3B_v1`. Tổ trưởng khối sửa thư mục khối mình; GVCN tải lên thư mục lớp mình; Ban giám hiệu xem tất cả; không bật "bất kỳ ai có liên kết".

**Phần B. SOP báo cáo tuần GVCN**

| Bước | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Điền biểu mẫu báo cáo tuần | GVCN | Tổ trưởng khối | 16:00 thứ Sáu |
| 2 | Rà số liệu khối, ghi ngoại lệ | Tổ trưởng khối | PHT A | 10:00 thứ Hai |
| 3 | Xem trang TongHop, đánh dấu lớp cần hỗ trợ | PHT A | Hiệu trưởng | thứ Hai |
| 4 | Đưa việc cần làm lên Kanban khối | PHT A | Hiệu trưởng | thứ Hai |

Ngoại lệ: GVCN nghỉ phép thì giáo viên dạy thay điền thay, ghi vào ô Ghi chú; số liệu mâu thuẫn thì tổ trưởng hỏi lại, không tự sửa.

Đoạn nháp do trợ lý soạn thảo gợi ý, đã sửa (đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình): "Báo cáo tuần được nộp một lần qua biểu mẫu chuẩn; tổ trưởng khối chỉ rà và ghi ngoại lệ, không chép lại." Người lập đã đổi hạn AI đề xuất "12:00 thứ Sáu" thành 16:00 cho khớp giờ dạy, và xóa bước AI tự thêm "Hiệu trưởng ký từng báo cáo khối" vì báo cáo tuần nội bộ không cần ký.

**Phần C. Biểu mẫu "Báo cáo tuần GVCN – Tiểu học Minh Họa"**

1. Lớp (thả xuống 20 lớp, bắt buộc)
2. Tuần (ngày thứ Hai, bắt buộc)
3. Sĩ số lớp (số, bắt buộc)
4. Số học sinh đã có nhận xét cuối học kỳ I trên phần mềm học bạ (số, không lớn hơn câu 3)
5. Số buổi học sinh nghỉ trong tuần, tính cả lớp (số)
6. Việc cần Ban giám hiệu hỗ trợ (tối đa 40 từ; không ghi tên, nhận xét, hoàn cảnh của học sinh)

**Phần D. Trang tiến độ nhận xét, cập nhật 08/01/2027 (dữ liệu giả lập)**

| Khối | Số lớp đã báo | Sĩ số | Đã có nhận xét | Tỉ lệ | Ghi chú |
|---|---|---|---|---|---|
| Khối 1 | 4/4 | 132 | 120 | 90,9% | Lớp 1C, 1D còn 12 em |
| Khối 2 | 4/4 | 128 | 128 | 100% | Xong |
| Khối 3 | 4/4 | 130 | 96 | 73,8% | Lớp 3B, 3D cần hỗ trợ |
| Khối 4 | 0/4 | – | – | – | Chưa báo |
| Khối 5 | 4/4 | 124 | 110 | 88,7% | |
| **Toàn trường** | **16/20 lớp** | **514** | **454** | **88,3% trên 16 lớp đã báo** | Khối 4 thiếu dữ liệu |

Công thức (trang Phản hồi: B lớp, C tuần, D sĩ số, E đã nhận xét; trang TongHop: A khối, cột phụ K chứa khối của từng lớp):
- Số lớp đã báo: `=COUNTIFS('Phản hồi'!K:K; A2; 'Phản hồi'!C:C; $H$1)&"/4"`
- Đã có nhận xét: `=SUMIFS('Phản hồi'!E:E; 'Phản hồi'!K:K; A2; 'Phản hồi'!C:C; $H$1)`
- Tỉ lệ: `=IF(C2=0; "Chưa báo"; D2/C2)`
- Kiểm tra: tô đỏ khi số đã nhận xét lớn hơn sĩ số.

**Phần E. Kanban khối (ngày hôm nay 06/01/2027)**

| Mã | Việc | Người phụ trách | Hạn | Trạng thái | Minh chứng |
|---|---|---|---|---|---|
| K-01 | Thống nhất mẫu báo cáo tuần | PHT A | 04/01 | Hoàn thành | Biểu mẫu đã duyệt |
| K-02 | Nộp kế hoạch bài dạy tuần 18 | Tổ trưởng 5 khối | 05/01 | Đang làm | Thư mục Tuan_18 (**quá hạn**) |
| K-03 | Hỗ trợ lớp 3B, 3D nhập nhận xét | Tổ trưởng Khối 3 | 11/01 | Đang làm | Trang tiến độ |
| K-04 | Nhắc Khối 4 nộp báo cáo tuần | Tổ trưởng Khối 4 | 07/01 | Cần làm | Phản hồi biểu mẫu |
| K-05 | Rà học bạ trước khi trình ký số | PHT A | 13/01 | Cần làm | Biên bản rà |
| K-06 | Họp phụ huynh cuối học kỳ I khối 5 | Tổ trưởng Khối 5 | 16/01 | Cần làm | Kế hoạch họp |

Học bạ số chỉ ký số khi đã rà xong, đúng người có thẩm quyền, trên hệ thống được cấp phép (TT 70/2026, Điều 9).

**Phần F. Ba KPI (theo khối, không xếp loại giáo viên)**

| Phần | KPI 1 – Nhận xét đúng hạn | KPI 2 – Báo cáo đúng hạn | KPI 3 – Thời gian tổng hợp |
|---|---|---|---|
| Định nghĩa | Lớp có đủ nhận xét trước hạn nội bộ | Lớp nộp báo cáo trước 16:00 thứ Sáu | Phút PHT dùng để tổng hợp |
| Công thức | lớp xong / lớp của khối | lớp nộp đúng hạn / lớp phải nộp | tổng phút / tuần |
| Mẫu số | 4 lớp mỗi khối; 20 toàn trường | 20 lớp (trừ lớp được miễn trong tuần) | 1 tuần |
| Nguồn | Phần mềm học bạ, đối chiếu biểu mẫu | Dấu thời gian biểu mẫu | PHT tự ghi |
| Kỳ | Tuần, chốt 13/01 | Tuần | Tuần |
| R / A | GVCN / Tổ trưởng khối | Tổ trưởng khối / PHT A | PHT A / Hiệu trưởng |
| Baseline | chưa có (lần đầu đo) | 11/20 lớp (2 tuần trước) | 75 phút |
| Không dùng để | Đánh giá nội dung nhận xét | Xếp loại GVCN | Đánh giá cá nhân |

Đánh giá học sinh tiểu học thực hiện theo TT 27/2020, đã được sửa đổi bởi TT 89/2026; bảng này chỉ theo dõi tiến độ, không đánh giá học sinh.

## 3. Vì sao mẫu này đạt

Mẫu đạt mức 2 ở tiêu chí thiết kế lại quy trình, Kanban và KPI. Quy trình bỏ bước tổ trưởng chép lại tệp, giữ bước rà số liệu và bước ký số học bạ đúng thẩm quyền. Trang tiến độ ghi 88,3% kèm mẫu số 514 học sinh của 16 lớp đã báo, khối 4 hiện "Chưa báo" chứ không thành 0. Kanban có thẻ quá hạn K-02 và thẻ đã xong K-01 không bị tô. KPI đo tiến độ theo lớp, khối, không dùng lượt đăng nhập. Phần AI có dấu vết người sửa. Để vượt yêu cầu, cần đo lại thời gian tổng hợp sau 2 tuần và thêm cột "Chờ duyệt" cho thẻ trình ký.

## 4. Điều chỉnh cho trường của bạn

Trường có điểm lẻ thì thêm câu "Điểm trường" và tách thư mục theo điểm. Trường ít lớp mỗi khối có thể gộp Kanban theo tổ chuyên môn thay vì theo khối. Nếu phần mềm học bạ đã xuất được báo cáo tiến độ, bỏ câu 4 trong biểu mẫu và trích xuất đúng quyền để không nhập lặp. Giáo viên chưa quen biểu mẫu trên điện thoại có thể dùng phiếu giấy cùng cột, tổ trưởng nhập một lần.
