# Bộ mẫu tài chính – Dự toán, đối soát, tách quyền, SOP (giả lập, không giao dịch)

Đơn vị: ______________________ · Đợt thu/hoạt động: ______________ · Người lập: ____________ · Phiên bản: ____

Ví dụ điền sẵn là dữ liệu giả lập (Trường Minh Họa, chuyến trải nghiệm khối 4). Bộ mẫu **không thay thế quy chế thu chi nội bộ** và không trích văn bản tài chính nào: mức thu, cách thu, chi, hoàn trả, hạch toán, công khai, lưu trữ làm theo quy định tài chính hiện hành của đơn vị. Không dán sao kê thật, tên người chuyển, số tài khoản lên công cụ AI. AI không giao dịch.

## 1. Dự toán và so sánh thực chi

| # | Nội dung | SL dự toán | Đơn giá | Dự toán (= SL × ĐG) | SL thực tế | Thực chi | Chênh | Giải thích chênh |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |
| 5 | Dự phòng | | | | | | | |
| | **Cộng** | | | | | | | |

Ví dụ: dự toán 18.000.000; thực chi 17.160.000; chênh 840.000 = 600.000 dự phòng chưa dùng + 4 học sinh vắng × (40.000 vé + 20.000 ăn nhẹ). Tỷ lệ thực hiện 95,3%.

```
Kiểm dự toán   =IF(C2*D2<>E2;"LỖI thành tiền";"")
Kiểm thực chi  =IF(F2*D2<>G2;"LỖI thực chi";"")
Chênh          =E2-G2
Tỷ lệ thực hiện =G7/E7
```

## 2. Đối soát sổ thu – sao kê (từng mã)

Mẫu nội dung chuyển khoản thống nhất trong thông báo thu: `[MÃ HỌC SINH] [mã khoản]` (ví dụ `HS_DEMO_03 trai nghiem`).

Trang SaoKe (A ma_gd · B ngay · C so_tien · D noi_dung):

```
E  Mã tách được   =IFERROR(MID(D2;SEARCH("HS_DEMO_";D2);10);"")
F  Cảnh báo       =IF(E2="";"CHƯA XÁC ĐỊNH MÃ";IF(COUNTIF(E:E;E2)>1;"KIỂM TRA TRÙNG";""))
```

Trang SoThu (A ma_hs · B phai_thu · C so_ghi_thu):

```
E  Sao kê có mã   =SUMIF(SaoKe!E:E;A2;SaoKe!C:C)
F  Chênh          =E2-C2
G  Trạng thái     =IF(E2>B2;"THỪA/TRÙNG";IF(E2<C2;"SỔ GHI > SAO KÊ";IF(E2<B2;"CÒN PHẢI THU";"KHỚP")))
H  Còn phải thu   =MAX(0;B2-E2)
I  Thừa           =MAX(0;E2-B2)
Chưa xác định mã  =SUM(SaoKe!C:C)-SUM(E2:E13)
```

Kiểm tra chéo: Tổng phải thu − Tổng sao kê có mã = Tổng còn phải thu − Tổng thừa.

| Mã | Trạng thái | Chênh | Xử lý (không sửa số gốc) | Người xác minh | Hạn | Kết quả |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

Quy tắc:

- [ ] Đối soát theo từng mã, không chỉ so tổng.
- [ ] Giao dịch chưa xác định mã không gán cho ai khi chưa có xác nhận.
- [ ] Liên hệ **riêng** từng gia đình; không đăng danh sách còn phải nộp trên nhóm chung.
- [ ] Mọi điều chỉnh sổ làm theo quy định tài chính hiện hành của đơn vị, ghi lý do.

## 3. Bảng tách quyền

| Việc | Chức danh được giao | Người thay thế khi vắng | Kiểm tra |
|---|---|---|---|
| Lập dự toán | | | |
| Kiểm dự toán | | | |
| Duyệt dự toán | | | |
| Ghi sổ thu | | | |
| Đối soát sổ thu – sao kê | | | |
| Duyệt kết quả đối soát | | | |
| Thực hiện chi (trên hệ thống được cấp phép) | | | |
| Công khai | | | |

```
=IF(OR(B2=B4;B2=B3);"XUNG ĐỘT: người lập tự kiểm/duyệt";"")
=IF(B5=B6;"XUNG ĐỘT: người ghi sổ tự đối soát";"")
=IF(B6=B7;"XUNG ĐỘT: người đối soát tự duyệt";"")
```

Không có ô nào ghi "AI", "Agent" hay "công cụ" ở cột chức danh.

## 4. SOP đối soát mỗi đợt thu

| # | Việc | R | A | Hạn | Đã làm |
|---|---|---|---|---|---|
| 1 | Lập dự toán, mức thu, mẫu nội dung chuyển khoản | Kế toán | HT | Trước thông báo thu | ☐ |
| 2 | Kiểm dự toán | PHT | HT | +2 ngày | ☐ |
| 3 | Ghi sổ thu theo chứng từ | Kế toán | Kế toán | Hằng ngày | ☐ |
| 4 | Đối soát từng mã | Người thứ hai | HT | Cuối mỗi tuần thu | ☐ |
| 5 | Xác minh dòng lệch, liên hệ riêng | Kế toán, GVCN | HT | +3 ngày làm việc | ☐ |
| 6 | Duyệt kết quả đối soát | HT | HT | Sau bước 5 | ☐ |
| 7 | So dự toán – thực chi, thuyết minh | Kế toán | HT | Theo quy định đơn vị | ☐ |
| 8 | Công khai theo quy chế | HT | HT | Theo quy chế | ☐ |

Tệp đối soát: lưu thư mục giới hạn quyền (kế toán sửa; HT, người đối soát xem), bật lịch sử phiên bản.

## 5. Đo hiệu quả (theo đợt thu)

| Đợt | Giờ đối soát | Dòng lệch phát hiện trước khi công khai / tổng | Giao dịch chưa xác định mã | Ô XUNG ĐỘT |
|---|---|---|---|---|
| Baseline | | | | |
| Đợt 1 áp dụng | | | | |
| Đợt 2 áp dụng | | | | |

Người đối soát: ____________ · HT duyệt: ____________ · Ngày: ____/____/______
