---
id: smp-tool-t02-bang-tinh-du-lieu-sach--thpt
lessonId: tool-t02-bang-tinh-du-lieu-sach
level: THPT
title: "Bảng xếp ca kiểm tra cuối kỳ I trên máy tính môn Tin học 11 đã làm sạch – Trường THPT Hoa Sen"
productType: Bảng tính dữ liệu sạch (xếp ca, phòng máy, số máy, tài khoản kiểm tra) + cột kiểm tra + tổng hợp sức chứa + nhật ký + ca kiểm thử (P4)
summary: Sản phẩm P4 của tổ Tin học một trường THPT hư cấu, gồm từ điển dữ liệu, bảng xếp 236 học sinh mã HS_DEMO vào 3 ca và 2 phòng máy, 5 cột kiểm tra bắt trùng máy, trùng tài khoản, máy dự phòng bị xếp, phòng quá tải, công thức COUNTIFS và XLOOKUP cho cả Trang tính và Excel, một công thức có gợi ý từ prompt p-t02 đã được sửa, trang tổng hợp sức chứa có mẫu số, nhật ký và 7 ca kiểm thử.
sessionIds: [b4]
portfolioId: P4
aiLevel: 1
school: "Trường THPT Hoa Sen, phường Trung Tâm (hư cấu), 30 lớp, 1.260 học sinh; 6 lớp 11 học môn Tin học, 236 học sinh; 2 phòng máy"
roles: [PHT, TTCM, GV]
legalRefs:
  - id: tt89-2026
    article: "Điều 15 – kiểm tra trên máy tính, phương án dự phòng, kiểm tra lại trong 07 ngày làm việc"
  - id: ct37-2026
    article: "gian lận bằng AI, thiết bị công nghệ cao"
  - id: tt15-2026
    article: "Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát"
  - id: nd356-2025
    article: "Điều 4 khoản 2 – phân quyền, giới hạn truy cập"
reviewChecklist:
  - "Không có cột mật khẩu trong tệp xếp ca; mật khẩu nằm ở phiếu in niêm phong theo phòng."
  - "Trang TongHop ghi số hợp lệ trên số máy chính cho từng ca, phòng, ví dụ 40/42, và không ô nào vượt số máy chính."
  - "Máy dự phòng (TIN1 máy 43–45, TIN2 máy 39–40) không có học sinh nào trong ca chính."
  - "Cột KT_trùng_máy đánh dấu cả hai dòng của một cặp trùng, không chỉ dòng thứ hai."
  - "Khối gợi ý của AI có nhãn đầu ra minh họa và ghi rõ người đã sửa gì."
  - "Có ca dự phòng và ngày kiểm tra lại ghi trong trang TongHop, có người phụ trách."
commonMistakes:
  - "Dùng COUNTIFS vùng mở rộng dần cho trùng máy như AI gợi ý, nên chỉ dòng thứ hai bị báo và em ở dòng đầu vẫn được coi là ổn."
  - "Để cột mật khẩu tài khoản kiểm tra trong bảng chia sẻ cho cả 6 GVCN."
  - "Xếp kín cả máy dự phòng cho đủ chỗ, đến khi một máy hỏng thì không còn chỗ chuyển học sinh."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu (Mức 1). Một công thức trùng máy có gợi ý từ prompt p-t02; khối gợi ý là đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình; GV tổ Tin đổi vùng đếm và bỏ đề xuất xóa dòng trùng. Tên menu theo hiểu biết chung, chưa kiểm trên tài khoản thật.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường THPT Hoa Sen (hư cấu) có 30 lớp, 1.260 học sinh. Năm học 2026–2027, 6 lớp 11A1 đến 11A6 học môn Tin học, tổng 236 học sinh. Bài kiểm tra cuối kỳ I môn Tin học 11 làm trên máy tính ngày 13/01/2027 tại hai phòng máy: TIN1 có 42 máy chính và 3 máy dự phòng, TIN2 có 38 máy chính và 2 máy dự phòng. Kế hoạch phải có phương án dự phòng và lịch kiểm tra lại khi có sự cố (TT 89/2026, Điều 15). GVCN gửi danh sách qua biểu mẫu; bảng gốc có 238 dòng, hai em bị xếp cùng một máy, có dòng ghi phòng TIN3 không tồn tại, và một cột mật khẩu tài khoản kiểm tra. TTCM tổ Tin giao GV D làm sạch bảng theo bài T02, hạn 08/01/2027, PHT chuyên môn duyệt. Mã học sinh, mã tài khoản là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P4 – BẢNG XẾP CA KIỂM TRA TRÊN MÁY TÍNH, TIN HỌC 11, CUỐI KỲ I**
Trường THPT Hoa Sen (hư cấu) · Người làm: GV D (tổ Tin) · Kiểm tra chéo: TTCM tổ Tin · Người duyệt: PHT chuyên môn · Ngày chốt: 07/01/2027 · Trạng thái: 230/236 dòng hợp lệ, 6 ngoại lệ chờ xếp lại

Tên menu theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. GVCN xem bảng trên Google Trang tính đặt ngôn ngữ Việt Nam (dấu `;`); tổ Tin làm trên Excel 365 vùng Hoa Kỳ (dấu `,`). Công thức ghi cả hai dạng; với Excel 2016/2019 không có XLOOKUP, dùng dạng VLOOKUP ghi kèm.

**Phần A. Tệp, trang và quyền**

Tệp `THPT_HoaSen_KTMT_Tin11_HK1`. Trang: `Goc` (khóa), `XepCa`, `Phong`, `DS_Tin`, `DanhMuc`, `TongHop`, `NgoaiLe`, `NhatKy`. GV D và TTCM chỉnh sửa; PHT chuyên môn và 6 GVCN lớp 11A1 đến 11A6 chỉ xem. Mật khẩu tài khoản kiểm tra không có trong tệp: tổ Tin in phiếu theo phòng, niêm phong, mở tại phòng máy đầu ca. Sơ đồ máy cố định và tài khoản riêng từng em là một phần biện pháp chống gian lận bằng thiết bị công nghệ cao mà CT 37/2026 nêu.

**Phần B. Từ điển dữ liệu (trang `XepCa`)**

| Cột | Tên | Kiểu dữ liệu | Quy tắc hợp lệ |
|---|---|---|---|
| A | ma_hs | Chữ | Dạng HS_DEMO_nn, có trong `DS_Tin`, không trùng, không dấu cách đầu cuối |
| B | lop | Chữ, danh sách | 11A1 đến 11A6 |
| C | ca | Số nguyên, danh sách | 1, 2 hoặc 3 |
| D | phong | Chữ, danh sách | Mã có trong `Phong!$A$2:$A$3`: TIN1, TIN2 |
| E | so_may | Số nguyên | 1 đến số máy chính của phòng (TIN1: 42, TIN2: 38); máy dự phòng không xếp trong ca chính |
| F | ma_tk | Chữ | Dạng KT-nnnn, không trùng |
| G–L | KT_trùng, KT_thiếu, KT_ngoài_khoảng, KT_trùng_máy, KT_quá_tải, KT_tổng | Công thức | Rỗng là hợp lệ; L ghi HỢP LỆ hoặc NGOẠI LỆ |

Trang `Phong`: A ma_phong, B may_chinh, C may_du_phong. Dòng 2: TIN1, 42, 3. Dòng 3: TIN2, 38, 2.

**Phần C. Mẫu dòng sau làm sạch (8/236 dòng)**

| Dòng | A ma_hs | B | C | D | E | F | Cột báo lỗi | L KT_tổng |
|---|---|---|---|---|---|---|---|---|
| 2 | HS_DEMO_31 | 11A2 | 1 | TIN1 | 1 | KT-0101 | | HỢP LỆ |
| 3 | HS_DEMO_32 | 11A2 | 1 | TIN1 | 7 | KT-0102 | J: TRÙNG MÁY | NGOẠI LỆ |
| 4 | HS_DEMO_33 | 11A4 | 1 | TIN1 | 7 | KT-0177 | J: TRÙNG MÁY | NGOẠI LỆ |
| 5 | HS_DEMO_34 | 11A4 | 2 | TIN2 | 39 | KT-0178 | I: MÁY NGOÀI KHOẢNG | NGOẠI LỆ |
| 6 | HS_DEMO_35 | 11A5 | (trống) | TIN2 | 12 | KT-0203 | H: THIẾU | NGOẠI LỆ |
| 7 | HS_DEMO_36 | 11A5 | 3 | TIN3 | 15 | KT-0204 | I: SAI MÃ PHÒNG | NGOẠI LỆ |
| 8 | HS_DEMO_37 | 11A6 | 3 | TIN2 | 16 | KT-0204 | G: TRÙNG TÀI KHOẢN | NGOẠI LỆ |
| 9 | HS_DEMO_38 | 11A6 | 3 | TIN2 | 17 | KT-0233 | | HỢP LỆ |

**Phần D. Cột kiểm tra (gõ ở dòng 2, kéo xuống dòng 237; vùng đếm để đến dòng 300 cho dư)**

G2 – KT_trùng (học sinh, rồi tài khoản)
```
Trang tính: =IF(COUNTIF(A$2:A2;A2)>1;"TRÙNG HS";IF(COUNTIF(F$2:F2;F2)>1;"TRÙNG TÀI KHOẢN";""))
Excel:      =IF(COUNTIF(A$2:A2,A2)>1,"TRÙNG HS",IF(COUNTIF(F$2:F2,F2)>1,"TRÙNG TÀI KHOẢN",""))
```

H2 – KT_thiếu. `COUNTIF(B2:F2;"")` đếm ô trống trong 5 cột bắt buộc.
```
Trang tính: =IF(COUNTIF(B2:F2;"")>0;"THIẾU";"")
Excel:      =IF(COUNTIF(B2:F2,"")>0,"THIẾU","")
```

I2 – KT_ngoài_khoảng. Dòng đã báo THIẾU thì bỏ qua, để ô ca trống không bị so như số 0.
```
Trang tính:      =IF(H2<>"";"";IF(COUNTIF(Phong!$A$2:$A$3;D2)=0;"SAI MÃ PHÒNG";IF(OR(C2<1;C2>3);"CA NGOÀI 1–3";IF(OR(E2<1;E2>XLOOKUP(D2;Phong!$A$2:$A$3;Phong!$B$2:$B$3;0));"MÁY NGOÀI KHOẢNG";""))))
Excel 365/2021:  =IF(H2<>"","",IF(COUNTIF(Phong!$A$2:$A$3,D2)=0,"SAI MÃ PHÒNG",IF(OR(C2<1,C2>3),"CA NGOÀI 1–3",IF(OR(E2<1,E2>XLOOKUP(D2,Phong!$A$2:$A$3,Phong!$B$2:$B$3,0)),"MÁY NGOÀI KHOẢNG",""))))
Excel 2016/2019: thay XLOOKUP(D2,Phong!$A$2:$A$3,Phong!$B$2:$B$3,0) bằng VLOOKUP(D2,Phong!$A$2:$B$3,2,FALSE)
```

J2 – KT_trùng_máy. Vùng cố định cả cột, nên cả hai em ngồi cùng máy đều bị đánh dấu.
```
Trang tính: =IF(H2<>"";"";IF(COUNTIFS(C$2:C$300;C2;D$2:D$300;D2;E$2:E$300;E2)>1;"TRÙNG MÁY";""))
Excel:      =IF(H2<>"","",IF(COUNTIFS(C$2:C$300,C2,D$2:D$300,D2,E$2:E$300,E2)>1,"TRÙNG MÁY",""))
```

K2 – KT_quá_tải (số em trong cùng ca, cùng phòng vượt số máy chính)
```
Trang tính: =IF(OR(H2<>"";COUNTIF(Phong!$A$2:$A$3;D2)=0);"";IF(COUNTIFS(C$2:C$300;C2;D$2:D$300;D2)>XLOOKUP(D2;Phong!$A$2:$A$3;Phong!$B$2:$B$3;0);"PHÒNG QUÁ TẢI";""))
Excel:      =IF(OR(H2<>"",COUNTIF(Phong!$A$2:$A$3,D2)=0),"",IF(COUNTIFS(C$2:C$300,C2,D$2:D$300,D2)>XLOOKUP(D2,Phong!$A$2:$A$3,Phong!$B$2:$B$3,0),"PHÒNG QUÁ TẢI",""))
```

L2 – KT_tổng
```
Trang tính: =IF(G2&H2&I2&J2&K2="";"HỢP LỆ";"NGOẠI LỆ")
Excel:      =IF(G2&H2&I2&J2&K2="","HỢP LỆ","NGOẠI LỆ")
```

Trang `DS_Tin` (danh sách 236 em học Tin học, xuất từ phần mềm quản lý), cột B kiểm em nào chưa được xếp:
```
Trang tính: =IF(COUNTIF(XepCa!$A$2:$A$300;A2)=0;"CHƯA XẾP CA";"")
Excel:      =IF(COUNTIF(XepCa!$A$2:$A$300,A2)=0,"CHƯA XẾP CA","")
```

**Gợi ý từ prompt p-t02 cho cột J và phần người sửa**

GV D điền prompt p-t02 chỉ với tên cột, không dán dữ liệu: công cụ "Microsoft Excel 365"; dấu phân cách ","; cột "A ma_hs, B lop, C ca, D phong, E so_may, F ma_tk"; quy tắc "không có hai học sinh cùng ca, cùng phòng, cùng số máy".

> BẢN NHÁP – tự chạy thử trên dữ liệu giả trước khi dùng. J2 `=IF(COUNTIFS(C$2:C2,C2,D$2:D2,D2,E$2:E2,E2)>1,"TRÙNG MÁY","")` – đánh dấu lần xuất hiện thứ hai. Sau khi đánh dấu, có thể dùng Dữ liệu → Loại bỏ Trùng lặp để làm gọn bảng.
>
> (Đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình.)

Người sửa: GV D đổi vùng `C$2:C2` thành `C$2:C$300` (và tương tự cho D, E), vì trùng máy là lỗi của cả cặp, cả hai em đều phải được xếp lại máy; bỏ câu gợi ý Loại bỏ Trùng lặp vì hai dòng là hai học sinh khác nhau, xóa đi là mất một em khỏi danh sách; thêm điều kiện `H2<>""`. TTCM chạy lại ca 3 ở Phần G để kiểm.

**Xác thực dữ liệu**

| Vùng | Trang tính | Excel |
|---|---|---|
| A2:A300 | Tùy chỉnh `=AND(A2=TRIM(A2);COUNTIF($A$2:$A$300;A2)=1)` | Tùy chỉnh `=AND(A2=TRIM(A2),COUNTIF($A$2:$A$300,A2)=1)` |
| B2:B300 | Trình đơn thả xuống: 11A1 đến 11A6 | Danh sách, nguồn `=DanhMuc!$A$2:$A$7` |
| C2:C300 | Trình đơn thả xuống: 1, 2, 3 | Danh sách, nguồn `1,2,3` |
| D2:D300 | Trình đơn thả xuống từ dải ô `Phong!A2:A3` | Danh sách, nguồn `=Phong!$A$2:$A$3` |
| E2:E300 | Số từ 1 đến 42 (giới hạn theo từng phòng do cột I kiểm) | Số nguyên từ 1 đến 42 |
| F2:F300 | Tùy chỉnh `=COUNTIF($F$2:$F$300;F2)=1` | Tùy chỉnh `=COUNTIF($F$2:$F$300,F2)=1` |

**Phần E. Trang `TongHop` (chỉ dòng HỢP LỆ)**

Ô A3:A8 ghi ca, B3:B8 ghi phòng. Gõ ở dòng 3 rồi kéo xuống:
```
C3 hợp lệ:    =COUNTIFS(XepCa!$C$2:$C$300;$A3;XepCa!$D$2:$D$300;$B3;XepCa!$L$2:$L$300;"HỢP LỆ")
D3 máy chính: =XLOOKUP($B3;Phong!$A$2:$A$3;Phong!$B$2:$B$3;0)
E3 mẫu số:    =C3&"/"&D3
F3 dự phòng:  =XLOOKUP($B3;Phong!$A$2:$A$3;Phong!$C$2:$C$3;0)
```
Bản Excel thay `;` bằng `,`; Excel 2016/2019 dùng VLOOKUP với cột 2 (máy chính) và cột 3 (dự phòng).

| Ca (13/01/2027) | Phòng | Hợp lệ / máy chính | Máy dự phòng để trống |
|---|---|---|---|
| Ca 1, 7 giờ 30 – 8 giờ 15 | TIN1 | 40/42 | 3 |
| Ca 1 | TIN2 | 38/38 | 2 |
| Ca 2, 8 giờ 45 – 9 giờ 30 | TIN1 | 42/42 | 3 |
| Ca 2 | TIN2 | 37/38 | 2 |
| Ca 3, 10 giờ 00 – 10 giờ 45 | TIN1 | 38/42 | 3 |
| Ca 3 | TIN2 | 35/38 | 2 |
| Tổng | | 230/236 học sinh học Tin học | |

Dòng đối chiếu: hợp lệ `=COUNTIF(XepCa!$L$2:$L$300;"HỢP LỆ")` = 230; ngoại lệ = 6; tổng `=COUNTA(XepCa!$A$2:$A$300)` = 236 = số dòng của `DS_Tin`; số em CHƯA XẾP CA ở `DS_Tin` = 0. Còn trống 4 máy chính ở TIN1 ca 3 và 2 máy ở TIN2 ca 3 (HS_DEMO_37 vẫn giữ máy 16) để xếp lại các ngoại lệ.

Phương án dự phòng: máy hỏng trong ca thì chuyển em sang máy dự phòng cùng phòng; mất điện hoặc mạng cả phòng thì kiểm tra ở ca dự phòng 14 giờ 00 – 14 giờ 45 cùng ngày (TTCM phụ trách); em vắng có lý do hoặc gặp sự cố không làm xong thì kiểm tra lại ngày 19/01/2027, trong 07 ngày làm việc theo Điều 15 TT 89/2026 (cách tính ngày cần đối chiếu văn bản gốc; trích dẫn chưa qua người duyệt pháp lý). PHT chuyên môn duyệt danh sách kiểm tra lại.

**Phần F. Nhật ký làm sạch (trang `NhatKy`)**

| # | Lỗi gốc | Cách sửa | Số dòng | Người xử lý, ngày |
|---|---|---|---|---|
| 1 | Bảng gốc có cột mật khẩu tài khoản kiểm tra | Xóa cột khỏi tệp chia sẻ, chuyển sang phiếu in niêm phong; kiểm tra lịch sử phiên bản và gỡ phiên bản cũ có mật khẩu nếu công cụ cho phép | 238 (cả cột) | GV D, 05/01; TTCM xác nhận |
| 2 | Mã phòng ghi "Tin1", "P.TIN1", " tin2" | `=UPPER(TRIM(D2))` rồi bảng ánh xạ `DanhMuc!C:D`, dán giá trị | 41 | GV D, 05/01 |
| 3 | Ca ghi "Ca 1", "1 " (dạng chữ) | Cột phụ `=VALUE(TRIM(SUBSTITUTE(C2;"Ca";"")))` (dạng Trang tính), dán giá trị | 23 | GV D, 05/01 |
| 4 | GVCN 11A3 gửi biểu mẫu hai lần | Đánh dấu bằng KT_trùng, so từng ô giống hệt, rồi mới loại | 2 | GV D, 06/01; PHT xác nhận |
| 5 | Ghi phòng TIN3 theo kế hoạch năm trước | Không tự đổi; đưa vào ngoại lệ hỏi người xếp | 1 | GV D, 06/01 |
| 6 | Còn 6 dòng sai (trùng máy, máy dự phòng, thiếu ca, sai phòng, trùng tài khoản) | Đưa vào `NgoaiLe` | 6 | GV D, 06/01 |

Kiểm đếm: 238 dòng gốc − 2 trùng = 236; 230 hợp lệ + 6 ngoại lệ = 236.

**Ngoại lệ chờ xếp lại (trang `NgoaiLe`)**

| Mã | Lỗi | Cách xử lý đề xuất | Người làm | Hạn | Người duyệt |
|---|---|---|---|---|---|
| HS_DEMO_32, HS_DEMO_33 | Cùng ca 1, TIN1, máy 7 | Giữ một em ở máy 7, chuyển em kia sang máy trống của ca 3 TIN1 sau khi hỏi GVCN về lịch học | GV D | 08/01/2027 | PHT chuyên môn |
| HS_DEMO_34 | Xếp vào máy dự phòng 39 | Chuyển sang máy chính còn trống ở ca 3 TIN2 | GV D | 08/01/2027 | PHT chuyên môn |
| HS_DEMO_35 | Thiếu ca | Hỏi GVCN 11A5 | GV D | 08/01/2027 | PHT chuyên môn |
| HS_DEMO_36 | Phòng TIN3 không tồn tại | Hỏi GVCN 11A5, xếp lại ca 3 | GV D | 08/01/2027 | PHT chuyên môn |
| HS_DEMO_37 | Trùng tài khoản KT-0204 với HS_DEMO_36 | Tổ Tin cấp tài khoản mới, cập nhật phiếu in | TTCM | 08/01/2027 | PHT chuyên môn |

**Phần G. Ca kiểm thử (chạy ngày 07/01/2027 trên bản sao)**

| Ca | Đầu vào | Kết quả đúng | Kết quả |
|---|---|---|---|
| 1 | Gõ 4 vào C10 | Bị từ chối | Đạt |
| 2 | Gõ 40 vào E10 với phòng TIN2 | I10 báo MÁY NGOÀI KHOẢNG (xác thực cho qua vì ≤ 42) | Đạt |
| 3 | Chép dòng HS_DEMO_31 xuống cuối bảng | Dòng mới: G báo TRÙNG HS; J báo TRÙNG MÁY ở cả dòng 2 và dòng mới | Với công thức AI gợi ý: chỉ dòng mới báo TRÙNG MÁY, không đạt; sau khi GV D sửa vùng: Đạt |
| 4 | Dán từ tệp khác một dòng thứ 43 vào ca 1 TIN1, máy 43 (thao tác dán có thể vượt qua xác thực) | I báo MÁY NGOÀI KHOẢNG ở dòng mới; K báo PHÒNG QUÁ TẢI ở cả 43 dòng của ca 1 TIN1 | Đạt; báo nhiều dòng nhưng giữ, để người xếp xem lại cả ca |
| 5 | Xóa ô ca của một dòng hợp lệ | H báo THIẾU; I, J, K rỗng | Lần 1 không đạt: I báo CA NGOÀI 1–3 vì ô trống bị so như 0; đã thêm `H2<>""`; lần 2 Đạt |
| 6 | Xóa HS_DEMO_38 khỏi `XepCa` | `DS_Tin` báo CHƯA XẾP CA ở dòng của em đó | Đạt |
| 7 | Xuất `XepCa` cột A–F ra CSV UTF-8, nhập lại bằng Dữ liệu → Từ Văn bản/CSV | 236 dòng, mã KT-nnnn giữ nguyên số 0 đầu | Đạt; nếu phần mềm kiểm tra cần định dạng khác, kiểm tra hướng dẫn của nhà cung cấp |

## 3. Vì sao mẫu này đạt

Theo rubric bài T02, "Bảo toàn và truy vết" đạt mức 3: `Goc` khóa với 238 dòng, nhật ký ghi lỗi, cách sửa, số dòng, người và ngày; mỗi ngoại lệ có người làm, hạn và người duyệt. "Công thức và xác thực" đạt mức 3: các cột kiểm tra bắt đủ 6 ngoại lệ, có hai dạng dấu phân cách và bản VLOOKUP; ca 5 cho thấy vì sao ô trống không phải 0; ca 3 cho thấy gợi ý từ prompt p-t02 phải chạy thử trên dữ liệu giả, đúng như nhãn BẢN NHÁP của prompt. "Tổng hợp và trình bày" đạt mức 2: chỉ đếm dòng hợp lệ, mọi ô ghi mẫu số theo máy chính, có dòng đối chiếu với `DS_Tin`, CSV UTF-8 được kiểm lại. Phần riêng của THPT là kiểm tra trên máy tính: sức chứa phòng, máy dự phòng để trống, tài khoản riêng, ca dự phòng và lịch kiểm tra lại. Mức dùng AI là 1: AI chỉ gợi ý công thức từ mô tả cột, người kiểm và sửa, đúng tinh thần ứng dụng AI có kiểm soát (TT 15/2026, Điều 17 khoản 5). Để vượt yêu cầu, cần thêm sơ đồ phòng (biểu đồ hoặc bảng lưới máy) ghi n từng ca và chạy thử Lab L05 với CSV xuất ra.

## 4. Điều chỉnh cho trường của bạn

Trường có một phòng máy thì bỏ cột phòng, tăng số ca, và tính lại giờ để học sinh không phải chờ quá lâu giữa các ca. Trường có nhiều môn kiểm tra trên máy tính cùng ngày thì thêm cột `mon`, thêm kiểm tra một học sinh không có hai môn cùng ca bằng `COUNTIFS(A$2:A$300;A2;C$2:C$300;C2)>1`. Trường nhiều điểm trường thêm cột `diem_truong` vào COUNTIFS của trang `TongHop`. Nếu phòng máy không có mạng, vẫn làm bảng trên Excel cài máy, in sơ đồ máy và danh sách từng ca dán ở cửa phòng. Trường dùng bảng này cho đăng ký môn học lựa chọn thì giữ cấu trúc kiểm tra trùng, thiếu, vượt sức chứa, thay phòng máy bằng lớp học và số chỗ.
