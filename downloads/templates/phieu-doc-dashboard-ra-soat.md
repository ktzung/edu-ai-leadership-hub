# Phiếu đọc dashboard chất lượng và bảng hành động rà soát

Trường: ______________________ · Kỳ dữ liệu: ______________ · Ngày xuất dữ liệu: ____/____/______ · Người lập: ____________

Ví dụ điền sẵn là dữ liệu giả lập (Trường Minh Họa, khối 9, giữa học kỳ I). Dashboard dùng để rà soát và hỗ trợ; **không xếp hạng lớp, giáo viên; không dùng cho thi đua, khen thưởng**. Không ghi tên học sinh vào phiếu này.

## 1. Quy ước của trường (điền một lần, HT duyệt)

| Quy ước | Giá trị của trường | Ví dụ |
|---|---|---|
| Ngưỡng nhóm nhỏ (ẩn số liệu) | | Dưới 5 học sinh |
| Ngưỡng rà soát tỷ lệ dưới 5 | | Từ 20% (sàng lọc nội bộ, không phải quy tắc xếp loại) |
| Ngưỡng rà soát tỷ lệ thiếu điểm | | Từ 5% |
| Người được xem dashboard | | BGH, tổ trưởng (quyền xem) |
| Người được sửa dữ liệu | | Nhân viên phụ trách dữ liệu, PHT |

## 2. Định nghĩa chỉ số

| Chỉ số | Tử số | Mẫu số | Kỳ | Nguồn | Hạn chế |
|---|---|---|---|---|---|
| Điểm trung bình | Tổng điểm | Số học sinh **có điểm** | | | Không cho biết phân bố |
| Tỷ lệ dưới 5 | Số học sinh có điểm dưới 5 | Số học sinh có điểm | | | Một lần kiểm tra |
| Tỷ lệ thiếu điểm | Số học sinh chưa có điểm | Sĩ số | | | Cần lý do thiếu |
| | | | | | |

## 3. Công thức (Google Trang tính, ngôn ngữ Việt Nam; Excel đổi `;` thành `,` nếu cần)

Cột: A ky · B lop · C mon · D si_so · E so_co_diem · F so_thieu_diem · G tong_diem · H so_duoi_5

```
Kiểm tra       =IF(E2+F2<>D2;"LỖI sĩ số";IF(H2>E2;"LỖI dưới 5 > có điểm";""))
Điểm TB        =IF(D2<5;"mẫu quá nhỏ";ROUND(G2/E2;2))
Tỷ lệ dưới 5   =IF(D2<5;"mẫu quá nhỏ";H2/E2)
Tỷ lệ thiếu    =IF(D2<5;"mẫu quá nhỏ";F2/D2)
Rà soát        =IF(D2<5;"";IF(OR(H2/E2>=0,2;F2/D2>=0,05);"CẦN RÀ SOÁT";""))
TB khối (≥5)   =SUMIFS(G:G;C:C;"Toán";D:D;">=5")/SUMIFS(E:E;C:C;"Toán";D:D;">=5")
```

Kết quả kiểm tra với dữ liệu mẫu: 9A2 Toán 5,70 · 9/35 = 25,7% · CẦN RÀ SOÁT; khối Toán (4 lớp) 6,40 · 24/151 = 15,9%.

## 4. Đọc dashboard theo 4 cấp

| Cấp | Câu hỏi | Ghi của người đọc |
|---|---|---|
| Mô tả | Số liệu nói gì? (ghi kèm mẫu số) | |
| Chẩn đoán | Giả thuyết nào cần kiểm? Kiểm bằng nguồn nào? | |
| Dự báo | Có đủ căn cứ để dự báo không? (thường là chưa) | |
| Đề xuất | Hành động gì, ai làm, hạn nào? | |

Kiểm tra lời văn trước khi trình (đánh dấu khi đạt):

- [ ] Mọi tỷ lệ có tử số/mẫu số.
- [ ] Không có câu gán nguyên nhân chưa kiểm ("do giáo viên…", "do học sinh lười…").
- [ ] Khi so hai chỉ số cùng chiều, có câu "tương quan không chứng minh nhân quả".
- [ ] Nhóm nhỏ đã ẩn; dòng khối ghi rõ phạm vi tính.
- [ ] Không có bảng xếp hạng.

## 5. Bảng hành động rà soát

| Nhóm | Dấu hiệu (có mẫu số) | Câu hỏi cần trả lời | Người phụ trách | Hạn | Kết quả rà soát | Ngày ghi |
|---|---|---|---|---|---|---|
| 9A2 – Toán (ví dụ) | Dưới 5: 9/35 = 25,7%; thiếu 3/38 | Lịch kiểm tra bù cho 3 em? Câu sai nhiều nhất? Lịch dạy có gián đoạn? | TTCM Toán, GVCN | 2 tuần | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

## 6. SOP sau mỗi kỳ kiểm tra

| # | Việc | R | A | Hạn |
|---|---|---|---|---|
| 1 | Xuất dữ liệu tổng hợp theo lớp, không tên học sinh | NV dữ liệu | PHT | |
| 2 | Chạy cột kiểm tra, hỏi lại dòng LỖI (không tự sửa số) | NV dữ liệu | PHT | |
| 3 | Cập nhật chỉ số, kiểm nhóm nhỏ đã ẩn | PHT | PHT | |
| 4 | Lập bảng hành động rà soát | PHT, TTCM | PHT | |
| 5 | Viết nhận xét (AI chỉ viết nháp từ bảng tổng hợp) | PHT | PHT | |
| 6 | Duyệt trước khi trình hội đồng | PHT | HT | |
| 7 | Ghi kết quả rà soát, so kỳ trước | TTCM | PHT | |

## 7. Đo hiệu quả (theo tổ, khối)

| Kỳ | Thời gian chuẩn bị số liệu (giờ) | Nhận xét có mẫu số / tổng nhận xét | Nhóm rà soát có kết quả đúng hạn | Lần công bố nhóm nhỏ |
|---|---|---|---|---|
| Baseline | | | | |
| Kỳ 1 | | | | |
| Kỳ 2 | | | | |

Người duyệt: ____________________ Ngày: ____/____/______
