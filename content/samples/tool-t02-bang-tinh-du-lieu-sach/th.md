---
id: smp-tool-t02-bang-tinh-du-lieu-sach--th
lessonId: tool-t02-bang-tinh-du-lieu-sach
level: TH
title: "Bảng mức đạt học kỳ I lớp 3A đã làm sạch trước khi nhập học bạ số – Trường Tiểu học Hoa Sen"
productType: Bảng tính dữ liệu sạch (mức đạt theo môn, nhận xét) + cột kiểm tra + tổng hợp có mẫu số + nhật ký + ca kiểm thử (P4)
summary: Sản phẩm P4 của GVCN lớp 3A ở một trường tiểu học hư cấu, gồm từ điển dữ liệu, bảng mức đạt 6 môn và nhận xét của 32 học sinh mã HS_DEMO, công thức ghép dữ liệu giáo viên bộ môn bằng XLOOKUP thay vì dán theo thứ tự dòng, 6 cột kiểm tra, trang tổng hợp có mẫu số, nhật ký làm sạch và 7 ca kiểm thử.
sessionIds: [b4]
portfolioId: P4
aiLevel: 0
school: "Trường Tiểu học Hoa Sen, xã Tân Lập (hư cấu), 18 lớp, 610 học sinh; lớp 3A có 32 học sinh"
roles: [GV, PHT]
legalRefs:
  - id: tt70-2026
    article: "Điều 17 – bảo mật"
  - id: tt70-2026
    article: "Điều 22 khoản 6 – quy chế nội bộ phân quyền"
  - id: tt70-2026
    article: "Điều 22 khoản 8 – sửa sai sót trong 10 ngày làm việc"
  - id: tt27-2020
  - id: luat91-2025
    article: "Điều 3 – nguyên tắc"
reviewChecklist:
  - "Cột Tiếng Anh và Giáo dục thể chất lấy bằng XLOOKUP theo mã học sinh, không dán theo thứ tự dòng."
  - "Trang TongHop có hàng mẫu số 28 và mỗi cột môn cộng T + H + C đúng bằng 28."
  - "Không có cột xếp hạng, điểm trung bình hay danh hiệu nào trong bảng."
  - "Bốn dòng ngoại lệ có người hỏi lại, hạn và người duyệt; không dòng nào được tự điền mức."
  - "Giáo viên bộ môn nhập trên tệp riêng, không được mở tệp có nhận xét của GVCN."
  - "Không nhận xét nào nhắc đến học sinh khác hoặc hoàn cảnh gia đình."
commonMistakes:
  - "Dán cột mức đạt Tiếng Anh theo thứ tự dòng trong khi danh sách của giáo viên bộ môn thiếu một em, làm lệch mức đạt từ dòng đó trở xuống."
  - "Tin rằng COUNTIF phân biệt chữ hoa, nên để lọt mức 'h' viết thường vào học bạ số."
  - "Thêm cột 'xếp thứ trong lớp' hoặc tính tỉ lệ để so sánh các lớp, trái với cách đánh giá bằng nhận xét ở tiểu học."
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu, không dùng AI (Mức 0). Tên menu theo hiểu biết chung, chưa kiểm trên tài khoản thật.
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Hoa Sen (hư cấu) có 18 lớp, 610 học sinh. Cuối học kỳ I, GVCN lớp 3A (GV A) dạy Tiếng Việt, Toán, Đạo đức, Tự nhiên và Xã hội; GV B dạy Tiếng Anh; GV C dạy Giáo dục thể chất. GV A phải tổng hợp mức đạt từng môn và nhận xét chung của 32 học sinh để nhập vào học bạ số trước 15/01/2027. Học kỳ trước, GV A dán cột Tiếng Anh theo thứ tự dòng; danh sách của GV B thiếu một em nên mức đạt của 19 em bị lệch, phát hiện sau khi đã nhập. PHT chuyên môn yêu cầu các GVCN khối 3 làm sạch bảng theo bài T02 trước khi nhập. Mức đạt ghi theo cách đánh giá của TT 27/2020 (đã được sửa đổi bởi TT 89/2026; cần đối chiếu văn bản hiện hành), mẫu này không đặt ngưỡng nào. Mã học sinh và nội dung là dữ liệu giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ P4 – BẢNG MỨC ĐẠT HỌC KỲ I LỚP 3A ĐÃ LÀM SẠCH**
Trường Tiểu học Hoa Sen (hư cấu) · Người làm: GVCN 3A (GV A) · Phối hợp: GV B (Tiếng Anh), GV C (Giáo dục thể chất) · Người duyệt: PHT chuyên môn · Ngày chốt: 12/01/2027 · Trạng thái: 28/32 dòng sẵn sàng nhập học bạ số, 4 dòng chờ xác minh

Tên menu theo hiểu biết chung, chưa chụp màn hình trên tài khoản thật; giao diện có thể khác, tìm nút cùng chức năng. Công thức ghi hai dạng: Google Trang tính đặt ngôn ngữ Việt Nam (dấu `;`) và Excel đặt vùng Hoa Kỳ (dấu `,`).

**Phần A. Tệp, trang và quyền**

| Tệp | Trang | Ai mở | Ghi chú |
|---|---|---|---|
| `TH_HoaSen_3A_MucDat_HK1` | `Goc`, `MucDat`, `TA_GVB`, `GDTC_GVC`, `DSLop`, `DanhMuc`, `TongHop`, `NhatKy` | GV A chỉnh sửa; PHT chuyên môn xem | Có nhận xét của GVCN, không chia sẻ cho giáo viên bộ môn |
| `TH_HoaSen_3A_TiengAnh` | `MucDat` | GV B chỉnh sửa; GV A xem | Chỉ có mã học sinh và mức Tiếng Anh |
| `TH_HoaSen_3A_GDTC` | `MucDat` | GV C chỉnh sửa; GV A xem | Chỉ có mã học sinh và mức GDTC |

GV A chép giá trị từ hai tệp bộ môn vào trang `TA_GVB`, `GDTC_GVC` (Trang tính có thể dùng IMPORTRANGE; Excel dùng sao chép rồi dán giá trị). Trang `DSLop` là danh sách mã học sinh lớp 3A xuất từ phần mềm quản lý ngày 02/01/2027.

**Phần B. Từ điển dữ liệu (trang `MucDat`)**

| Cột | Tên | Kiểu dữ liệu | Quy tắc hợp lệ |
|---|---|---|---|
| A | ma_hs | Chữ | Dạng HS_DEMO_nn, có trong `DSLop`, không trùng |
| B | tieng_viet | Chữ, danh sách | T, H hoặc C (mã nội bộ cho ba mức đánh giá; tên mức đầy đủ theo văn bản hiện hành) |
| C | toan | Chữ, danh sách | T, H hoặc C |
| D | tieng_anh | Công thức | Lấy từ `TA_GVB` theo mã; T, H hoặc C |
| E | dao_duc | Chữ, danh sách | T, H hoặc C |
| F | tnxh | Chữ, danh sách | T, H hoặc C |
| G | gdtc | Công thức | Lấy từ `GDTC_GVC` theo mã; T, H hoặc C |
| H | nhan_xet | Chữ | Không trống; tối đa 250 ký tự (quy ước của tổ khối 3 để vừa ô nhập, kiểm tra lại trên phần mềm học bạ số của trường); không nhắc học sinh khác |
| I–N | KT_trùng, KT_khớp_DS, KT_thiếu, KT_mức, KT_độ_dài, KT_tổng | Công thức | Rỗng là hợp lệ; N ghi HỢP LỆ hoặc NGOẠI LỆ |

Mẫu hiện 6 môn để dễ đọc; tệp thật có đủ các môn và hoạt động giáo dục của lớp 3.

**Phần C. Ghép dữ liệu giáo viên bộ môn theo mã (D2, G2)**

`&""` ở cuối giúp ô nguồn trống hiện thành ô rỗng, không hiện thành 0 trong Excel.
```
D2 Trang tính:      =XLOOKUP(A2;TA_GVB!$A$2:$A$40;TA_GVB!$B$2:$B$40;"")&""
D2 Excel 365/2021:  =XLOOKUP(A2,TA_GVB!$A$2:$A$40,TA_GVB!$B$2:$B$40,"")&""
D2 Excel 2016/2019: =IFERROR(VLOOKUP(A2,TA_GVB!$A$2:$B$40,2,FALSE),"")&""
G2: như D2, thay TA_GVB bằng GDTC_GVC
```

**Phần D. Mẫu dòng sau làm sạch (9/32 dòng)**

| Dòng | A ma_hs | B TV | C Toán | D TA | E ĐĐ | F TNXH | G GDTC | H nhan_xet (rút gọn) | Cột báo lỗi | N KT_tổng |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | HS_DEMO_11 | T | T | H | T | T | H | Đọc to, rõ; hay phát biểu. Cần cẩn thận khi đặt tính. | | HỢP LỆ |
| 3 | HS_DEMO_12 | H | H | H | T | H | T | Chăm chỉ, giúp bạn trong nhóm. Luyện thêm viết hoa tên riêng. | | HỢP LỆ |
| 4 | HS_DEMO_13 | H | T | T | H | H | H | Tính nhẩm nhanh. Cần mạnh dạn hơn khi kể chuyện. | | HỢP LỆ |
| 5 | HS_DEMO_14 | H | C | H | H | H | T | Tiến bộ khi đọc hiểu. Cần ôn bảng nhân 7, 8 cùng gia đình. | | HỢP LỆ |
| 6 | HS_DEMO_17 | T | H | (trống) | T | T | T | Viết đẹp, trình bày sạch. | K: THIẾU | NGOẠI LỆ |
| 7 | HS_DEMO_19 | H | H | H | T | H | HT | Biết giữ gìn đồ dùng chung. | L: SAI MÃ MỨC | NGOẠI LỆ |
| 8 | HS_DEMO_25 | H | H | H | H | T | H | Hòa nhập nhanh với lớp mới. | J: KHÔNG CÓ TRONG DS LỚP | NGOẠI LỆ |
| 9 | HS_DEMO_28 | T | T | T | T | T | T | (263 ký tự) | M: NHẬN XÉT QUÁ DÀI | NGOẠI LỆ |
| 10 | HS_DEMO_29 | H | H | T | H | H | H | Thích đọc sách ở thư viện lớp. Cần luyện đọc ngắt nghỉ đúng dấu câu. | | HỢP LỆ |

**Phần E. Cột kiểm tra (gõ ở dòng 2, kéo xuống dòng 33)**

I2 – KT_trùng
```
Trang tính: =IF(COUNTIF(A$2:A2;A2)>1;"TRÙNG";"")
Excel:      =IF(COUNTIF(A$2:A2,A2)>1,"TRÙNG","")
```

J2 – KT_khớp_DS (mã phải có trong danh sách lớp chính thức)
```
Trang tính: =IF(COUNTIF(DSLop!$A$2:$A$40;A2)=0;"KHÔNG CÓ TRONG DS LỚP";"")
Excel:      =IF(COUNTIF(DSLop!$A$2:$A$40,A2)=0,"KHÔNG CÓ TRONG DS LỚP","")
```

K2 – KT_thiếu. Dùng `COUNTIF(B2:G2;"")` thay cho ISBLANK, vì cột D, G là công thức trả chuỗi rỗng; ISBLANK coi ô đó là không trống.
```
Trang tính: =IF(OR(COUNTIF(B2:G2;"")>0;LEN(TRIM(H2))=0);"THIẾU";"")
Excel:      =IF(OR(COUNTIF(B2:G2,"")>0,LEN(TRIM(H2))=0),"THIẾU","")
```

L2 – KT_mức. Mỗi dòng có 6 ô môn; số ô là T, H, C hoặc trống phải đủ 6. COUNTIF không phân biệt hoa thường, nên "h" vẫn được đếm là H; vì vậy bước `UPPER(TRIM())` ở nhật ký phải làm trước khi nhập học bạ số.
```
Trang tính: =IF(COUNTIF(B2:G2;"T")+COUNTIF(B2:G2;"H")+COUNTIF(B2:G2;"C")+COUNTIF(B2:G2;"")<6;"SAI MÃ MỨC";"")
Excel:      =IF(COUNTIF(B2:G2,"T")+COUNTIF(B2:G2,"H")+COUNTIF(B2:G2,"C")+COUNTIF(B2:G2,"")<6,"SAI MÃ MỨC","")
```

M2 – KT_độ_dài và N2 – KT_tổng
```
Trang tính: =IF(LEN(H2)>250;"NHẬN XÉT QUÁ DÀI";"")
            =IF(I2&J2&K2&L2&M2="";"HỢP LỆ";"NGOẠI LỆ")
Excel:      =IF(LEN(H2)>250,"NHẬN XÉT QUÁ DÀI","")
            =IF(I2&J2&K2&L2&M2="","HỢP LỆ","NGOẠI LỆ")
```

**Xác thực dữ liệu**

| Vùng | Trang tính | Excel |
|---|---|---|
| `MucDat!B2:C33`, `E2:F33` và cột mức ở hai tệp bộ môn | Dữ liệu → Xác thực dữ liệu → Trình đơn thả xuống từ dải ô `DanhMuc!A2:A4` (T, H, C), từ chối dữ liệu nhập | Dữ liệu → Xác thực Dữ liệu → Danh sách, nguồn `=DanhMuc!$A$2:$A$4` |
| `MucDat!H2:H33` | Công thức tùy chỉnh `=LEN(H2)<=250`, chỉ hiện cảnh báo | Độ dài văn bản nhỏ hơn hoặc bằng 250, kiểu Cảnh báo |

**Phần F. Trang `TongHop` (chỉ dòng HỢP LỆ, không công bố ra ngoài tổ khối)**

Cột B đến G của `TongHop` trùng thứ tự môn với cột B đến G của `MucDat`, nên một công thức kéo được sang phải và xuống dưới. Ô A3:A5 ghi T, H, C.
```
B3 Trang tính: =COUNTIFS(MucDat!B$2:B$33;$A3;MucDat!$N$2:$N$33;"HỢP LỆ")
B3 Excel:      =COUNTIFS(MucDat!B$2:B$33,$A3,MucDat!$N$2:$N$33,"HỢP LỆ")
B6 mẫu số:     =COUNTIF(MucDat!$N$2:$N$33;"HỢP LỆ")        (Excel dùng dấu ,)
B7 đối chiếu:  =SUM(B3:B5)=B6                               (phải ra TRUE)
```

| Mức | Tiếng Việt | Toán | Tiếng Anh | Đạo đức | TNXH | GDTC |
|---|---|---|---|---|---|---|
| T | 11/28 | 13/28 | 9/28 | 15/28 | 12/28 | 14/28 |
| H | 16/28 | 14/28 | 18/28 | 13/28 | 16/28 | 14/28 |
| C | 1/28 | 1/28 | 1/28 | 0/28 | 0/28 | 0/28 |
| Đối chiếu | TRUE | TRUE | TRUE | TRUE | TRUE | TRUE |

Dòng đối chiếu chung: 28 hợp lệ + 4 ngoại lệ = 32 dòng ở `MucDat`. `DSLop` cũng có 32 mã nhưng lệch hai em: HS_DEMO_25 chuyển đến sau ngày xuất danh sách, HS_DEMO_31 chuyển đi ngày 05/01/2027 (GV A đã xóa khỏi `MucDat` sau khi PHT xác nhận). Bảng này chỉ để GVCN và tổ khối rà dữ liệu trước khi nhập; không dùng để xếp hạng học sinh hay so sánh lớp.

**Phần G. Nhật ký làm sạch (trang `NhatKy`)**

| # | Lỗi gốc | Cách sửa | Số dòng | Người xử lý, ngày |
|---|---|---|---|---|
| 1 | Mức viết thường hoặc có dấu cách ("h", "T ") | Cột phụ `=UPPER(TRIM(B2))`, dán giá trị đè lên sau khi so từng ô | 11 dòng (23 ô) | GV A, 08/01 |
| 2 | GV C ghi chữ đầy đủ "Hoàn thành tốt", "Hoàn thành" | Bảng ánh xạ `DanhMuc!C2:D4`, XLOOKUP sang T, H; chữ không có trong bảng giữ nguyên để báo lỗi | 6 | GV A, 08/01 |
| 3 | Cột Tiếng Anh dán theo thứ tự dòng, lệch từ HS_DEMO_14 | Thay bằng XLOOKUP theo mã (Phần C), GV B đối chiếu lại 32 mã | 19 | GV A, GV B, 09/01 |
| 4 | Nhận xét quá 250 ký tự | GVCN tự rút gọn, không cắt tự động bằng hàm LEFT | 3 | GV A, 09/01 |
| 5 | Một nhận xét nhắc tên một bạn khác cùng lớp | GVCN viết lại, chỉ nói về học sinh được nhận xét | 1 | GV A, 09/01 |
| 6 | Em đã chuyển đi vẫn còn trong bảng | Xóa khỏi `MucDat` sau khi PHT xác nhận; `Goc` còn nguyên | 1 | GV A, 10/01; PHT xác nhận |
| 7 | Còn 4 dòng không tự sửa được | Đưa vào bảng ngoại lệ bên dưới | 4 | GV A, 10/01 |

**Ngoại lệ chờ xác minh**

| Mã | Lỗi | Hỏi ai | Hạn | Người duyệt |
|---|---|---|---|---|
| HS_DEMO_17 | Chưa có mức Tiếng Anh | GV B | 13/01/2027 | PHT chuyên môn |
| HS_DEMO_19 | GDTC ghi "HT", không rõ mức nào | GV C | 13/01/2027 | PHT chuyên môn |
| HS_DEMO_25 | Chuyển đến 04/01/2027, chưa có trong danh sách xuất | NV văn phòng cập nhật phần mềm quản lý | 12/01/2027 | PHT chuyên môn |
| HS_DEMO_28 | Nhận xét 263 ký tự | GV A rút gọn | 12/01/2027 | PHT chuyên môn |

Sau khi nhập học bạ số, nếu phát hiện sai sót thì sửa theo TT 70/2026, Điều 22 khoản 8 (sửa sai sót trong 10 ngày làm việc); làm sạch trước để không phải đi đường này.

**Phần H. Ca kiểm thử (chạy ngày 11/01/2027 trên bản sao)**

| Ca | Đầu vào | Kết quả đúng | Kết quả |
|---|---|---|---|
| 1 | Gõ "K" vào C5 | Bị từ chối (xác thực) | Đạt |
| 2 | Xóa mức của HS_DEMO_12 ở `TA_GVB` | D3 rỗng, K3 báo THIẾU | Lần 1 trên Excel: D3 hiện 0, K3 rỗng, L3 báo SAI MÃ MỨC; đã thêm `&""`; lần 2 Đạt |
| 3 | Đảo thứ tự hai dòng trong `TA_GVB` | Cột D không đổi vì lấy theo mã | Đạt |
| 4 | Dán "h" vào F2 bằng Dán đặc biệt (bỏ qua xác thực) | L2 rỗng vì COUNTIF không phân biệt hoa thường; phải bắt bằng bước UPPER | Đạt, đã ghi chú trong nhật ký |
| 5 | Thêm mã HS_DEMO_99 không có trong `DSLop` | J báo KHÔNG CÓ TRONG DS LỚP | Đạt |
| 6 | Sửa mức của HS_DEMO_19 ở `GDTC_GVC` thành H sau khi GV C xác nhận | N7 thành HỢP LỆ; mẫu số thành 29; đối chiếu vẫn TRUE | Đạt |
| 7 | Tài khoản GV B mở `TH_HoaSen_3A_MucDat_HK1` | Không mở được | Đạt |

## 3. Vì sao mẫu này đạt

Đối chiếu rubric bài T02: "Bảo toàn và truy vết" đạt mức 3, vì `Goc` còn nguyên, nhật ký ghi 7 loại lỗi có số dòng, người và ngày; 4 ngoại lệ có người được hỏi, hạn và người duyệt. "Công thức và xác thực" đạt mức 3: các cột kiểm tra bắt đủ 4 ngoại lệ, công thức có hai dạng dấu phân cách và bản VLOOKUP cho Excel cũ; mẫu giải thích được vì sao dùng `COUNTIF(...;"")` thay ISBLANK và vì sao ô nguồn trống không được thành 0 (ca 2). "Tổng hợp và trình bày" đạt mức 2: chỉ đếm dòng hợp lệ, mọi ô có mẫu số 28, có dòng đối chiếu TRUE. Phần riêng của tiểu học: GVCN ghép dữ liệu của nhiều giáo viên theo mã, giữ đánh giá bằng mức và nhận xét, không có xếp hạng, và tách quyền theo tinh thần TT 70/2026, Điều 22 khoản 6 (quy chế nội bộ phân quyền; trích dẫn chưa qua người duyệt pháp lý). Để vượt yêu cầu, cần xuất CSV UTF-8 và nhập thử vào môi trường thử của phần mềm học bạ số (nếu có) để kiểm tra khớp cột.

## 4. Điều chỉnh cho trường của bạn

Lớp ghép hoặc điểm trường lẻ có một giáo viên dạy hai lớp thì thêm cột `lop` và tách trang `TongHop` theo lớp, giữ mẫu số riêng. Trường có nhiều giáo viên bộ môn (Âm nhạc, Mĩ thuật, Tin học và Công nghệ) thì mỗi người một tệp nhỏ chỉ có mã và mức, GVCN ghép bằng XLOOKUP như Phần C. Nếu phần mềm học bạ số cho tải mẫu nhập từ tệp, dùng đúng thứ tự cột của mẫu đó thay cho thứ tự ở đây và giữ nguyên các cột kiểm tra ở trang riêng. Giáo viên chưa quen công thức có thể luyện bằng Lab L05 trước, sau đó chỉ làm cột KT_thiếu và KT_mức. Không có máy ở nhà, GVCN in trang `MucDat` kèm cột kiểm tra, rà bằng bút rồi sửa một lần tại trường.
