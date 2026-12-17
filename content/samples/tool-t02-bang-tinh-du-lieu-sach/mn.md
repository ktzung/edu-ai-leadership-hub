---
id: smp-tool-t02-bang-tinh-du-lieu-sach--mn
lessonId: tool-t02-bang-tinh-du-lieu-sach
level: MN
title: "Bảng bán trú tháng 01/2027 đã làm sạch, tách tệp sức khỏe hạn chế – Trường Mầm non Minh Họa"
productType: Bảng tính dữ liệu sạch (suất ăn, đón trả) + tệp sức khỏe hạn chế + tổng hợp có mẫu số + nhật ký + ca kiểm thử (P4)
summary: Sản phẩm P4 của một trường mầm non hư cấu 7 nhóm/lớp, gồm từ điển dữ liệu, bảng bán trú đã làm sạch có 4 cột kiểm tra, công thức cho cả Trang tính và Excel, tệp dị ứng thực phẩm tách riêng có giới hạn quyền, trang tổng hợp suất ăn có mẫu số, nhật ký làm sạch và 8 ca kiểm thử.
sessionIds: [b4]
portfolioId: P4
aiLevel: 0
school: "Trường Mầm non Minh Họa, phường Đông Hòa (hư cấu), 7 nhóm/lớp, 215 trẻ, bán trú"
roles: [PHT, NV]
legalRefs:
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc"
  - id: luat91-2025
    article: "Điều 24 – dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư"
  - id: nd356-2025
    article: "Điều 4 – danh mục dữ liệu nhạy cảm"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Tệp bán trú chung không còn cột hay ghi chú nào nêu loại dị ứng, bệnh hay thuốc của trẻ."
  - "Tệp sức khỏe hạn chế chỉ có 2 người được chia sẻ, đúng như bảng phân quyền ở Phần A."
  - "Trang TongHop có dòng đối chiếu 209 hợp lệ + 6 ngoại lệ = 215 trẻ, công thức đếm cột K."
  - "Mỗi tỉ lệ suất ăn ghi kèm mẫu số dạng 3412/3768."
  - "Không ô trống nào ở cột ngày ăn bị thay bằng 0; dòng thiếu nằm trong bảng ngoại lệ."
  - "Bảng ngoại lệ có người hỏi lại, hạn xác minh và người duyệt cho từng dòng."
commonMistakes:
  - "Ghi 'dị ứng tôm' vào cột ghi chú của bảng bán trú chung mà giáo viên các nhóm và kế toán đều mở được."
  - "Dùng trang được bảo vệ để 'giấu' dữ liệu sức khỏe; bảo vệ trang chỉ chặn sửa, người có quyền xem tệp vẫn đọc được."
  - "Điền 20 ngày cho trẻ thiếu số ngày đăng ký để bảng tổng hợp 'đủ', làm sai tiền ăn của gia đình."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên menu theo hiểu biết chung, chưa kiểm trên tài khoản thật.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Mầm non Minh Họa (hư cấu) có 7 nhóm/lớp: nhà trẻ NT1, mẫu giáo M1, M2, C1, C2, L1, L2, tổng 215 trẻ. Mỗi tháng, giáo viên các nhóm gửi số ngày đăng ký ăn bán trú, số ngày trẻ thực ăn và số người được gia đình đăng ký đón trẻ. Bảng tháng 12/2026 có 218 dòng cho 215 trẻ, tên nhóm viết năm kiểu, và bốn dòng ghi "dị ứng tôm", "kiêng sữa bò" ngay trong cột ghi chú mà cả kế toán lẫn giáo viên đều xem được. PHT phụ trách bán trú giao nhân viên văn phòng (NV văn phòng) làm sạch bảng tháng 01/2027 theo bài T02, cùng NV y tế tách dữ liệu sức khỏe ra tệp riêng. Hạn chốt: 05/02/2027 để kế toán tính tiền ăn. Toàn bộ mã trẻ, số liệu là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P4 – BẢNG BÁN TRÚ THÁNG 01/2027 ĐÃ LÀM SẠCH**
Trường Mầm non Minh Họa (hư cấu) · Người làm: NV văn phòng · Phối hợp: NV y tế · Người duyệt: PHT phụ trách bán trú · Ngày chốt: 04/02/2027 · Trạng thái: đã duyệt, còn 6 ngoại lệ chờ xác minh

Tên menu theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Công thức ghi hai dạng: Google Trang tính đặt ngôn ngữ Việt Nam (dấu `;`) và Excel trên máy đặt vùng Hoa Kỳ (dấu `,`).

**Phần A. Hai tệp và quyền truy cập**

| Tệp | Trang | Ai được mở | Quyền |
|---|---|---|---|
| `MN_MinhHoa_BanTru_T01-2027` | `Goc`, `LamSach`, `DanhMuc`, `TongHop`, `NhatKy`, `NgoaiLe` | PHT bán trú, NV văn phòng, kế toán, bếp trưởng | NV văn phòng chỉnh sửa; ba người còn lại chỉ xem |
| `MN_MinhHoa_SucKhoe_HanChe` | `SucKhoe`, `DS_Ma` | NV y tế, PHT bán trú | NV y tế chỉnh sửa; PHT chỉ xem; tắt chia sẻ lại, tắt tải xuống với người xem (nếu gói có tùy chọn này) |

Lý do tách tệp: trong cả Trang tính và Excel, bảo vệ trang hay ẩn trang chỉ chặn sửa, không chặn người có quyền xem tệp đọc nội dung. Thông tin dị ứng, bệnh của trẻ là dữ liệu sức khỏe nên phải nằm ở tệp riêng, giới hạn người mở. Bếp trưởng không mở tệp này; mỗi thứ Hai NV y tế in phiếu suất ăn riêng chỉ gồm mã trẻ, nhóm, món không dùng và món thay, giao tay cho bếp.

**Phần B. Từ điển dữ liệu (trang `LamSach`, tệp chung)**

| Cột | Tên | Kiểu dữ liệu | Quy tắc hợp lệ |
|---|---|---|---|
| A | ma_tre | Chữ | Dạng HS_DEMO_nn, không có dấu cách đầu cuối, không trùng |
| B | nhom_lop | Chữ, danh sách | Một trong 7 mã ở `DanhMuc!$A$2:$A$8`: NT1, M1, M2, C1, C2, L1, L2 |
| C | ban_tru | Chữ, danh sách | Có hoặc Không |
| D | loai_suat | Chữ, danh sách | Thường hoặc Riêng; để trống nếu C là Không |
| E | ngay_dk | Số nguyên | 0 đến 20 (tháng 01/2027 có 20 ngày học theo lịch trường, giả lập); để trống nếu C là Không |
| F | ngay_an | Số nguyên | 0 đến E; để trống nếu C là Không |
| G | so_nguoi_don | Số nguyên | 1 đến 3, khớp phiếu đăng ký đón trả giấy do giáo viên nhóm giữ |
| H–K | KT_trùng, KT_thiếu, KT_ngoài_khoảng, KT_tổng | Công thức | Rỗng là hợp lệ; K ghi HỢP LỆ hoặc NGOẠI LỆ |

Họ tên trẻ, tên và giấy tờ người đón không có trong tệp. Phiếu đón trả giấy lưu ở tủ khóa của từng nhóm.

**Phần C. Mẫu dòng sau làm sạch (8/215 dòng, nhóm M2 và lân cận)**

| Dòng | A ma_tre | B | C | D | E | F | G | H KT_trùng | I KT_thiếu | J KT_ngoài_khoảng | K KT_tổng |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | HS_DEMO_01 | M2 | Có | Thường | 20 | 18 | 2 | | | | HỢP LỆ |
| 3 | HS_DEMO_02 | M2 | Có | Riêng | 20 | 19 | 1 | | | | HỢP LỆ |
| 4 | HS_DEMO_03 | M2 | Không | (trống) | (trống) | (trống) | 2 | | | | HỢP LỆ |
| 5 | HS_DEMO_04 | M2 | Có | Thường | 18 | 19 | 2 | | | ĂN > ĐĂNG KÝ | NGOẠI LỆ |
| 6 | HS_DEMO_05 | (trống) | Có | Thường | 20 | 17 | 1 | | THIẾU | | NGOẠI LỆ |
| 7 | HS_DEMO_06 | M2 | Có | Thường | 20 | 20 | 4 | | | NGOÀI KHOẢNG | NGOẠI LỆ |
| 8 | HS_DEMO_07 | M2 | Có | (trống) | 20 | 16 | 2 | | THIẾU SUẤT | | NGOẠI LỆ |
| 9 | HS_DEMO_08 | C1 | Không | Thường | (trống) | (trống) | 1 | | | KHÔNG BÁN TRÚ MÀ CÓ SUẤT | NGOẠI LỆ |

**Phần D. Cột kiểm tra (gõ ở dòng 2, kéo xuống hết dữ liệu)**

H2 – KT_trùng. Vùng `A$2:A2` mở rộng dần, nên chỉ lần xuất hiện thứ hai bị đánh dấu.
```
Trang tính: =IF(COUNTIF(A$2:A2;A2)>1;"TRÙNG";"")
Excel:      =IF(COUNTIF(A$2:A2,A2)>1,"TRÙNG","")
```

I2 – KT_thiếu. ISBLANK chỉ đúng với ô nhập tay thật sự trống; ô có một dấu cách thì ISBLANK trả FALSE, vì vậy bước TRIM phải làm trước.
```
Trang tính: =IF(OR(ISBLANK(B2);ISBLANK(C2);ISBLANK(G2));"THIẾU";IF(AND(C2="Có";OR(ISBLANK(D2);ISBLANK(E2)));"THIẾU SUẤT";""))
Excel:      =IF(OR(ISBLANK(B2),ISBLANK(C2),ISBLANK(G2)),"THIẾU",IF(AND(C2="Có",OR(ISBLANK(D2),ISBLANK(E2))),"THIẾU SUẤT",""))
```

J2 – KT_ngoài_khoảng. Điều kiện `G2<>""` giữ cho ô G trống chỉ bị báo ở cột I, không bị báo nhầm "ngoài khoảng".
```
Trang tính: =IF(AND(C2="Không";OR(D2<>"";E2<>""));"KHÔNG BÁN TRÚ MÀ CÓ SUẤT";IF(AND(F2<>"";F2>E2);"ĂN > ĐĂNG KÝ";IF(OR(E2>20;AND(G2<>"";OR(G2<1;G2>3)));"NGOÀI KHOẢNG";"")))
Excel:      =IF(AND(C2="Không",OR(D2<>"",E2<>"")),"KHÔNG BÁN TRÚ MÀ CÓ SUẤT",IF(AND(F2<>"",F2>E2),"ĂN > ĐĂNG KÝ",IF(OR(E2>20,AND(G2<>"",OR(G2<1,G2>3))),"NGOÀI KHOẢNG","")))
```

K2 – KT_tổng.
```
Trang tính: =IF(H2&I2&J2="";"HỢP LỆ";"NGOẠI LỆ")
Excel:      =IF(H2&I2&J2="","HỢP LỆ","NGOẠI LỆ")
```

**Xác thực dữ liệu cho lần nhập tháng sau**

| Vùng | Trang tính (Dữ liệu → Xác thực dữ liệu) | Excel (Dữ liệu → Xác thực Dữ liệu) |
|---|---|---|
| A2:A300 | Công thức tùy chỉnh `=AND(A2=TRIM(A2);COUNTIF($A$2:$A$300;A2)=1)`, từ chối dữ liệu nhập | Tùy chỉnh `=AND(A2=TRIM(A2),COUNTIF($A$2:$A$300,A2)=1)` |
| B2:B300 | Trình đơn thả xuống từ dải ô `DanhMuc!A2:A8` | Danh sách, nguồn `=DanhMuc!$A$2:$A$8` |
| C2:C300 | Trình đơn thả xuống: Có, Không | Danh sách, nguồn `Có,Không` (dấu tách danh sách theo thiết lập vùng của máy) |
| D2:D300 | Trình đơn thả xuống: Thường, Riêng | Danh sách, nguồn `Thường,Riêng` |
| E2:E300 | Tùy chỉnh `=AND(ISNUMBER(E2);E2>=0;E2<=20)` | Số nguyên từ 0 đến 20 |
| F2:F300 | Tùy chỉnh `=AND(ISNUMBER(F2);F2>=0;F2<=E2)` | Tùy chỉnh `=AND(ISNUMBER(F2),F2>=0,F2<=E2)` |
| G2:G300 | Số từ 1 đến 3 | Số nguyên từ 1 đến 3 |

**Phần E. Tệp sức khỏe hạn chế (`MN_MinhHoa_SucKhoe_HanChe`)**

Trang `SucKhoe`: A ma_tre, B nhom_lop, C thực phẩm cần tránh, D món thay, E nguồn xác nhận (phiếu cha mẹ, giấy của cơ sở y tế), F ngày cập nhật. Trang `DS_Ma`: NV y tế dán giá trị (Dán đặc biệt → Chỉ giá trị) cột A đến D của trang `LamSach` mỗi thứ Hai. Dữ liệu chỉ đi một chiều từ tệp chung sang tệp hạn chế, không đi ngược lại.

G2 trong `SucKhoe` – kiểm mã trẻ có trong danh sách bán trú và đã ghi suất Riêng:
```
Trang tính:      =IF(COUNTIF(DS_Ma!$A$2:$A$300;A2)=0;"KHÔNG CÓ TRONG DS BÁN TRÚ";IF(XLOOKUP(A2;DS_Ma!$A$2:$A$300;DS_Ma!$D$2:$D$300;"")<>"Riêng";"DS CHUNG CHƯA GHI RIÊNG";""))
Excel 365/2021:  =IF(COUNTIF(DS_Ma!$A$2:$A$300,A2)=0,"KHÔNG CÓ TRONG DS BÁN TRÚ",IF(XLOOKUP(A2,DS_Ma!$A$2:$A$300,DS_Ma!$D$2:$D$300,"")<>"Riêng","DS CHUNG CHƯA GHI RIÊNG",""))
Excel 2016/2019: =IF(COUNTIF(DS_Ma!$A$2:$A$300,A2)=0,"KHÔNG CÓ TRONG DS BÁN TRÚ",IF(IFERROR(VLOOKUP(A2,DS_Ma!$A$2:$D$300,4,FALSE),"")<>"Riêng","DS CHUNG CHƯA GHI RIÊNG",""))
```

E2 trong `DS_Ma` – chiều ngược lại, trẻ ghi suất Riêng mà chưa có hồ sơ sức khỏe:
```
Trang tính: =IF(AND(D2="Riêng";COUNTIF(SucKhoe!$A$2:$A$60;A2)=0);"THIẾU HỒ SƠ SK";"")
Excel:      =IF(AND(D2="Riêng",COUNTIF(SucKhoe!$A$2:$A$60,A2)=0),"THIẾU HỒ SƠ SK","")
```

Kết quả ngày 04/02/2027: 9 trẻ suất Riêng ở tệp chung, 9 dòng ở `SucKhoe`, cả hai cột kiểm tra rỗng.

**Phần F. Trang `TongHop` (chỉ dòng HỢP LỆ, trẻ có bán trú)**

Ô A3:A9 ghi mã nhóm. Gõ ở dòng 3 rồi kéo xuống:
```
B3 số trẻ:   =COUNTIFS(LamSach!$B$2:$B$300;$A3;LamSach!$C$2:$C$300;"Có";LamSach!$K$2:$K$300;"HỢP LỆ")
C3 ngày ĐK:  =SUMIFS(LamSach!$E$2:$E$300;LamSach!$B$2:$B$300;$A3;LamSach!$C$2:$C$300;"Có";LamSach!$K$2:$K$300;"HỢP LỆ")
D3 ngày ăn:  =SUMIFS(LamSach!$F$2:$F$300;LamSach!$B$2:$B$300;$A3;LamSach!$C$2:$C$300;"Có";LamSach!$K$2:$K$300;"HỢP LỆ")
E3 mẫu số:   =D3&"/"&C3
F3 tỉ lệ:    =IF(C3=0;"";D3/C3)        (định dạng phần trăm, 1 chữ số thập phân)
```
Bản Excel thay `;` bằng `,`.

| Nhóm | Trẻ bán trú hợp lệ | Ngày ăn / ngày đăng ký | Tỉ lệ |
|---|---|---|---|
| NT1 | 22 | 361/418 | 86,4% |
| M1 | 28 | 497/552 | 90,0% |
| M2 | 27 | 478/532 | 89,8% |
| C1 | 29 | 524/576 | 91,0% |
| C2 | 28 | 499/550 | 90,7% |
| L1 | 30 | 539/590 | 91,4% |
| L2 | 28 | 514/550 | 93,5% |
| Toàn trường | 192 | 3412/3768 | 90,6% |

Dòng đối chiếu: hợp lệ `=COUNTIF(LamSach!$K$2:$K$300;"HỢP LỆ")` = 209 (192 có bán trú, 17 không); ngoại lệ `=COUNTIF(LamSach!$K$2:$K$300;"NGOẠI LỆ")` = 6; tổng `=COUNTA(LamSach!$A$2:$A$300)` = 215. Suất Riêng chỉ ghi số toàn trường: `=COUNTIFS(LamSach!$D$2:$D$300;"Riêng";LamSach!$K$2:$K$300;"HỢP LỆ")` = 9/192. Không chia suất Riêng theo nhóm trên trang này, vì nhóm có 1–2 trẻ thì con số đủ để đoán là bé nào.

**Phần G. Nhật ký làm sạch (trang `NhatKy`)**

| # | Lỗi gốc | Cách sửa | Số dòng | Người xử lý, ngày |
|---|---|---|---|---|
| 1 | Mã trẻ có dấu cách đầu/cuối (" HS_DEMO_14") | Cột phụ `=TRIM(A2)`, dán giá trị vào cột A | 11 | NV văn phòng, 02/02 |
| 2 | Tên nhóm viết lẫn "m2", "Mầm 2", "M 2" | Bảng ánh xạ ở `DanhMuc!C:D`, cột phụ `=XLOOKUP(UPPER(TRIM(B2));DanhMuc!$C$2:$C$30;DanhMuc!$D$2:$D$30;"?")`, dòng ra "?" để hỏi giáo viên | 14 | NV văn phòng, 02/02 |
| 3 | Cột bán trú ghi "co", "có ", "x" | Chuẩn về Có/Không theo phiếu đăng ký tháng của nhóm | 9 | NV văn phòng, 02/02 |
| 4 | Dòng trùng hoàn toàn do hai giáo viên cùng nhập nhóm C2 | Đánh dấu bằng KT_trùng, đối chiếu từng ô giống hệt, rồi mới loại | 3 | NV văn phòng, 03/02; PHT xác nhận |
| 5 | Ghi chú dị ứng, kiêng sữa nằm trong tệp chung | Chuyển sang `SucKhoe` ở tệp hạn chế, xóa cột ghi chú khỏi tệp chung, kiểm tra lịch sử phiên bản không còn chia sẻ ra ngoài | 4 | NV y tế, 03/02 |
| 6 | Còn 6 dòng sai không được tự sửa | Đưa vào `NgoaiLe`, hỏi giáo viên nhóm | 6 | NV văn phòng, 03/02 |

Kiểm đếm: 218 dòng gốc − 3 trùng = 215 dòng; 209 hợp lệ + 6 ngoại lệ = 215. Trang `Goc` giữ nguyên 218 dòng.

**Ngoại lệ chờ xác minh (trang `NgoaiLe`)**

| Mã | Lỗi | Hỏi ai | Hạn | Người duyệt |
|---|---|---|---|---|
| HS_DEMO_04 | Ăn 19 > đăng ký 18 | Giáo viên nhóm M2 (GV A) | 06/02/2027 | PHT bán trú |
| HS_DEMO_05 | Thiếu nhóm | NV văn phòng tra sổ nhập học | 05/02/2027 | PHT bán trú |
| HS_DEMO_06 | 4 người đón, phiếu chỉ cho tối đa 3 | GV A đối chiếu phiếu đón trả giấy | 06/02/2027 | PHT bán trú |
| HS_DEMO_07 | Có bán trú, thiếu loại suất | GV A, NV y tế | 05/02/2027 | PHT bán trú |
| HS_DEMO_08 | Không bán trú nhưng có loại suất | Giáo viên nhóm C1 (GV B) | 06/02/2027 | PHT bán trú |
| HS_DEMO_19 | Thiếu số người đón | Giáo viên nhóm L1 (GV C) | 06/02/2027 | PHT bán trú |

Kế toán tạm tính tiền ăn cho 192 trẻ hợp lệ, 6 trẻ còn lại tính sau khi có xác minh.

**Phần H. Ca kiểm thử (chạy ngày 04/02/2027 trên bản sao)**

| Ca | Đầu vào | Kết quả đúng | Kết quả |
|---|---|---|---|
| 1 | Gõ "m2" vào B10 | Bị từ chối | Đạt |
| 2 | Gõ 21 vào E10 | Bị từ chối | Đạt |
| 3 | Dán " HS_DEMO_01" (có dấu cách) vào dòng mới | Bị từ chối ở cột A | Lần 1 không đạt: KT_trùng không bắt vì máy coi là mã khác; đã thêm xác thực `A2=TRIM(A2)`; lần 2 Đạt |
| 4 | Dòng mới C = Không, D = Thường | J báo KHÔNG BÁN TRÚ MÀ CÓ SUẤT | Đạt |
| 5 | Xóa G của dòng hợp lệ | I báo THIẾU, J rỗng | Đạt |
| 6 | Sửa F5 của HS_DEMO_04 thành 17 sau khi GV A xác nhận | K thành HỢP LỆ; TongHop M2 thành 28 trẻ, toàn trường 193 | Đạt |
| 7 | Tài khoản giáo viên nhóm M1 mở tệp hạn chế | Không mở được, yêu cầu cấp quyền | Đạt |
| 8 | Xuất `LamSach` ra CSV UTF-8, nhập lại bằng Dữ liệu → Từ Văn bản/CSV | Chữ "Không", "Thường", "Riêng" đúng dấu, 215 dòng | Đạt |

## 3. Vì sao mẫu này đạt

Theo rubric bài T02, tiêu chí "Bảo toàn và truy vết" đạt mức 3: trang `Goc` giữ nguyên 218 dòng, nhật ký ghi lỗi, cách sửa, số dòng, người và ngày; mỗi ngoại lệ có người được hỏi, hạn và người duyệt. Tiêu chí "Công thức và xác thực" đạt mức 3: bốn cột kiểm tra bắt đủ 6 ngoại lệ, có hai dạng dấu phân cách, xác thực chặn lỗi mới; mẫu giải thích được vì sao ô trống không phải 0 và vì sao ISBLANK cần TRIM trước. Ca 3 cho thấy kiểm thử tìm ra lỗ hổng thật và đã vá. Tiêu chí "Tổng hợp và trình bày" đạt mức 2: tổng hợp chỉ dùng dòng hợp lệ, có mẫu số, có dòng đối chiếu 209 + 6 = 215, không chia suất Riêng theo nhóm nhỏ, CSV UTF-8 được kiểm lại. Phần riêng của cấp mầm non là tách dữ liệu sức khỏe ra tệp hạn chế theo nguyên tắc phân quyền, giới hạn truy cập (NĐ 356/2025, Điều 4 khoản 2; trích dẫn chưa qua người duyệt pháp lý). Để vượt yêu cầu, cần thêm biểu đồ tỉ lệ ăn theo tuần có ghi n và dùng Lab L09 để so cách trình bày. Có thể khởi động bằng Lab L05 với CSV mẫu trước khi làm tệp thật.

## 4. Điều chỉnh cho trường của bạn

Trường có điểm trường lẻ thì thêm cột `diem_truong` sau cột B và thêm điều kiện điểm trường vào COUNTIFS, SUMIFS ở `TongHop`; mỗi điểm trường có một giáo viên đầu mối gửi số liệu. Trường nhỏ dưới 100 trẻ vẫn giữ tệp sức khỏe riêng, vì nhóm càng nhỏ càng dễ nhận ra trẻ. Trường chưa có tài khoản công vụ thì dùng Excel cài máy ở phòng y tế cho tệp hạn chế, đặt mật khẩu mở tệp, không gửi qua nhóm chat. Không có máy tính ở nhóm lớp thì giáo viên ghi phiếu giấy theo đúng 7 cột của từ điển dữ liệu, NV văn phòng nhập một lần. Nếu trường dùng phần mềm quản lý bán trú có sẵn, vẫn dùng các cột kiểm tra này trên tệp xuất ra trước khi gửi kế toán.
