---
id: smp-pb-m03-du-thao-mot-ban--th
lessonId: pb-m03-du-thao-mot-ban
level: TH
title: "Hồ sơ dự thảo một bản: Kế hoạch bồi dưỡng ghi nhận xét và quy trình học bạ số – Trường Tiểu học Bình Minh"
productType: "Cây thư mục phân quyền + bảng kiểm tên tệp + biên bản gộp nhánh rẽ + phiếu luân chuyển 7 bước + kết quả kiểm chứng thư số"
summary: "Hồ sơ hoàn chỉnh của một kế hoạch sinh hoạt chuyên môn và bồi dưỡng học bạ số ở trường tiểu học hư cấu, xử lý nhánh rẽ của tổ khối 4, xử lý ca bị Hiệu trưởng trả lại từ v1.0 sang v2.0 và tách bạch thư mục dự thảo khỏi hệ thống học bạ số."
sessionIds: [b3]
portfolioId: P3
aiLevel: 0
school: "Trường Tiểu học Bình Minh, xã Tân Lập (hư cấu), 20 lớp, 640 học sinh, 28 giáo viên"
roles: [HT, PHT, TTCM, NV]
legalRefs:
  - id: nd30-2020
  - id: tt15-2026
    article: "Đ21 k4 hồ sơ điện tử là chủ yếu"
  - id: tt70-2026
    article: "Đ9 ký số"
  - id: luat91-2025
    article: "Đ3 nguyên tắc"
reviewChecklist:
  - "Toàn bộ tên tệp hợp lệ tuân theo cấu trúc YYYYMMDD_Loại_TênNgắn_vX.Y_TrạngThái và công thức kiểm tên trả về TRUE."
  - "Nhánh rẽ do tổ trưởng khối 4 tải tệp về sửa đã được gộp vào v0.4 có xác nhận bằng nhận xét của người sửa."
  - "Ca bị Hiệu trưởng trả lại ở v1.0 đã được sửa thành v1.1_DuThao và trình lại đúng quy ước v2.0_TrinhKy."
  - "Dự thảo không chứa nhận xét cá nhân học sinh và không lưu tệp học bạ số chung thư mục với kế hoạch."
  - "Bản phát hành PDF đã được văn thư kiểm bảng Chữ ký trên trình đọc, không dùng ảnh chụp chữ ký."
commonMistakes:
  - "Đính kèm bảng nhận xét thử có tên thật học sinh tiểu học vào phụ lục kế hoạch bồi dưỡng."
  - "Tải bản dự thảo học bạ số về lưu chung trong thư mục 01_DuThao thay vì ký số trên phần mềm học bạ riêng."
  - "Khi Hiệu trưởng yêu cầu bổ sung nội dung ở v1.0 lại ghi đè tên cũ thay vì nâng lên v1.1_DuThao rồi v2.0_TrinhKy."
authorship: "Mẫu minh họa do nhóm biên soạn viết tay hoàn toàn bằng dữ liệu giả lập, không sử dụng AI (Mức 0); công thức kiểm tên và đếm nhánh rẽ áp dụng trực tiếp theo Playbook M03."
updatedAt: 2026-12-17
reviewStatus: review
---

## 1. Bối cảnh

Trường Tiểu học Bình Minh (hư cấu, xã Tân Lập) có 20 lớp học 2 buổi/ngày, chia thành 5 tổ khối từ khối 1 đến khối 5. Học kỳ I năm học 2026–2027, khi soạn kế hoạch hội giảng cấp trường, 5 tổ trưởng và Phó hiệu trưởng gửi qua lại 9 bản Word qua email công vụ và nhóm tin nhắn, dẫn đến lịch dạy minh họa của khối 3 bị thiếu mất một tiết ở bản in cuối cùng. Bước sang tháng 02/2027, Phó hiệu trưởng phụ trách chuyên môn (PHT A) được giao chủ trì soạn "Kế hoạch sinh hoạt chuyên môn cụm và bồi dưỡng quy trình học bạ số học kỳ II". Văn thư cấp mã hồ sơ `2027-KH-08` ngày 08/02/2027, thời hạn trình Hiệu trưởng ký số là ngày 16/02/2027 để kịp triển khai trước kỳ đánh giá giữa học kỳ. Toàn bộ số liệu, nhân sự và tình huống đều là giả lập.

## 2. Sản phẩm mẫu

**HỒ SƠ MÃ 2027-KH-08 – KẾ HOẠCH SINH HOẠT CHUYÊN MÔN VÀ BỒI DƯỠNG HỌC BẠ SỐ HKII**
Đơn vị: Trường Tiểu học Bình Minh (hư cấu) · Chủ trì soạn thảo: PHT A · Quản lý luồng hồ sơ: Văn thư · Thẩm quyền ký: Hiệu trưởng

**1. Phân tầng thư mục và quyền truy cập trên Google Drive công vụ**

| Đường dẫn thư mục | Nhóm tài khoản được cấp quyền | Phạm vi quyền | Quy định tách biệt nghiệp vụ |
|---|---|---|---|
| `VanBan/2027/2027-KH-08/01_DuThao` | PHT A; 5 tổ trưởng khối 1–5; GV phụ trách CNTT | PHT A chỉnh sửa; 6 người còn lại nhận xét | Chỉ chứa dự thảo kế hoạch; không lưu tệp xuất từ hệ thống học bạ số |
| `VanBan/2027/2027-KH-08/02_TrinhKy` | PHT A; Văn thư; Hiệu trưởng | Văn thư quản trị tệp PDF trình; Hiệu trưởng xem và tải lên cổng ký số | Không cho phép chỉnh sửa trực tiếp nội dung văn bản tại đây |
| `VanBan/2027/2027-KH-08/03_DaKy` | Toàn bộ 28 giáo viên và nhân viên qua nhóm `@example.edu.vn` | Chỉ xem và tải bản đọc | Văn thư lưu bản PDF đã ký số, phát hành bằng liên kết nội bộ |

Chế độ chia sẻ khóa cứng trong miền tổ chức (`@example.edu.vn`), tắt tùy chọn chia sẻ công khai qua đường dẫn.

**2. Nhật ký kiểm tên và phát hiện nhánh rẽ (đối chiếu công thức bước 5–6 của Playbook M03)**

| Mã mốc | Ngày | Người thực hiện | Tóm tắt thay đổi | Sửa từ mốc | Tên tệp ghi nhận | Công thức H (đúng quy tắc) | Công thức J (chữ cấm) | Đếm K (`COUNTIF`) |
|---|---|---|---|---|---|---|---|---:|
| v0.1 | 08/02 | PHT A | Dựng khung mục tiêu, thời gian bồi dưỡng 2 buổi cho 5 tổ khối | — | `20270208_KH_BoiDuongHocBa_v0.1_DuThao.docx` | TRUE | | 1 |
| v0.2 | 09/02 | PHT A | Tiếp nhận 14 nhận xét của tổ khối 1, 2, 3 và GV CNTT; chốt khung thực hành | v0.1 | `20270209_KH_BoiDuongHocBa_v0.2_DuThao.docx` | TRUE | | 2 |
| N4 | 10/02 | Tổ trưởng khối 4 | Tải v0.2 về máy tính cá nhân sửa lịch dạy minh họa Tiếng Việt, gửi email `to4@example.edu.vn` | v0.2 | `KH SHCM khoi 4 final.docx` | FALSE | ĐỔI TÊN | 0 |
| v0.3 | 10/02 | PHT A | Bổ sung nội dung góp ý khối 5 và tách mục ký số học bạ theo TT 70/2026 | v0.2 | `20270210_KH_BoiDuongHocBa_v0.3_DuThao.docx` | TRUE | | 1 |
| v0.4 | 11/02 | PHT A | Gộp lịch dạy minh họa từ nhánh N4; gỡ mẫu nhận xét có tên giả học sinh khối 2 | v0.3 | `20270211_KH_BoiDuongHocBa_v0.4_DuThao.docx` | TRUE | | 1 |
| v1.0 | 12/02 | PHT A | Văn thư rà thể thức xong, xuất PDF trình ký lần 1 | v0.4 | `20270212_KH_BoiDuongHocBa_v1.0_TrinhKy.pdf` | TRUE | | 1 |
| v1.1 | 13/02 | PHT A | Hiệu trưởng trả lại bản v1.0 vì thiếu phân công hỗ trợ điểm trường lẻ; bổ sung mục 4.2 | v1.0 | `20270213_KH_BoiDuongHocBa_v1.1_DuThao.docx` | TRUE | | 1 |
| v2.0 | 14/02 | PHT A | Rà lại thể thức bảng phân công, xuất PDF trình ký lần 2 | v1.1 | `20270214_KH_BoiDuongHocBa_v2.0_TrinhKy.pdf` | TRUE | | 1 |
| v2.0 | 16/02 | Hiệu trưởng | Ký số chính thức qua chứng thư số được cấp phép | v2.0 | `20270216_KH_BoiDuongHocBa_v2.0_DaKy.pdf` | TRUE | | 0 |

Giải thích cột đếm: `v0.2` đạt giá trị 2 (cả `v0.3` và `N4` đều tách ra từ `v0.2`), xác định đúng điểm rẽ nhánh cần hợp nhất. Bản `N4` đồng thời vi phạm quy tắc tên và chứa từ cấm `final`.

**3. Biên bản xử lý nhánh rẽ và ca trả lại bản trình ký**

- **Xử lý nhánh rẽ N4 (ngày 11/02):** PHT A mở song song `N4` và `v0.3`, phát hiện Tổ trưởng khối 4 đổi giờ dạy minh họa môn Tiếng Việt từ tiết 2 sang tiết 3 để tránh trùng lịch thể dục. PHT A đưa thay đổi vào tệp dùng chung, gắn thẻ nhận xét yêu cầu Tổ trưởng khối 4 xác nhận. Tổ trưởng khối 4 phản hồi "Đã đúng lịch khối 4" lúc 14:20 cùng ngày. Văn thư nhắc qua email nội bộ không gửi tệp đính kèm và lưu lưu ý vào phiếu luân chuyển.
- **Xử lý ca trả lại từ v1.0 sang v2.0 (ngày 13–14/02):** Hiệu trưởng nhận xét tại mục duyệt: cần ghi rõ ai hướng dẫn 3 giáo viên chủ nhiệm ở điểm trường lẻ nhập nhận xét học bạ khi mạng yếu. Theo đúng quy ước Playbook M03, PHT A không ghi đè tệp `v1.0_TrinhKy.pdf` mà mở lại tệp dùng chung tại `01_DuThao`, bổ sung mục 4.2, đặt mốc `v1.1_DuThao`, chuyển văn thư kiểm tra lại căn lề bảng rồi mới xuất `v2.0_TrinhKy.pdf`.

**4. Phiếu luân chuyển 7 bước đã hoàn tất**

| Bước | Nội dung công việc | Người thực hiện (R) | Người chịu trách nhiệm (A) | Hạn dự kiến | Ngày hoàn thành | Mốc phiên bản đã kiểm |
|---|---|---|---|---|---|---|
| 1 | Cấp mã hồ sơ `2027-KH-08`, tạo 3 thư mục, phân quyền nhóm | Văn thư | PHT A | 08/02 | 08/02 | Khung thư mục |
| 2 | Soạn bản đầu tiên trên tệp dùng chung, gửi liên kết | PHT A | PHT A | 08/02 | 08/02 | v0.1 |
| 3 | 5 tổ khối và GV CNTT góp ý bằng chế độ Đề xuất/Nhận xét | 5 tổ trưởng, GV CNTT | PHT A | 10/02 | 10/02 | v0.1–v0.2 |
| 4 | Gộp góp ý, hợp nhất nhánh N4, loại bỏ dữ liệu học sinh thử | PHT A | PHT A | 11/02 | 11/02 | v0.3–v0.4 |
| 5 | Rà thể thức theo NĐ 30/2020/NĐ-CP và hướng dẫn hiện hành | Văn thư | Văn thư | 12/02 (lần 2: 14/02) | 12/02 và 14/02 | v0.4 và v1.1 |
| 6 | Duyệt nội dung chuyên môn, chốt bản trình ký | PHT A | PHT A | 12/02 (lần 2: 14/02) | 12/02 và 14/02 | v1.0 và v2.0 |
| 7 | Ký số, cấp số văn bản đi, chuyển tệp vào `03_DaKy` | Hiệu trưởng (ký), Văn thư | Hiệu trưởng | 16/02 | 16/02 | v2.0_DaKy |

**5. Kết quả kiểm tra chữ ký số và bảo vệ dữ liệu (ngày 16/02/2027)**

- Mở `20270216_KH_BoiDuongHocBa_v2.0_DaKy.pdf` bằng phần mềm đọc PDF có bảng Chữ ký (Signature Panel): hiển thị đầy đủ tên người ký (Hiệu trưởng Trường Tiểu học Bình Minh – hư cấu), thời điểm đóng dấu thời gian `16/02/2027 08:45`, trạng thái tài liệu nguyên vẹn chưa chỉnh sửa sau khi ký.
- Kiểm tra ranh giới nghiệp vụ tiểu học: kế hoạch ghi rõ việc ký số học bạ của giáo viên chủ nhiệm và Hiệu trưởng thực hiện trên phần mềm học bạ số theo TT 70/2026 (Điều 9 – ký số), không đi qua thư mục văn bản này. Mẫu phụ lục hướng dẫn cách viết nhận xét theo TT 27/2020 đã được TT 89/2026 sửa đổi chỉ dùng câu mẫu tổng quát, đã gỡ hoàn toàn bảng thử chứa 5 dòng dữ liệu học sinh (`HS_DEMO_01` đến `HS_DEMO_05`) do giáo viên khối 2 đề xuất chèn vào v0.3.

**6. Dòng ghi sổ đăng ký văn bản đi và đối chiếu hiệu quả**

> Hồ sơ `2027-KH-08` – Kế hoạch sinh hoạt chuyên môn và bồi dưỡng học bạ số HKII. Chuỗi phiên bản: v0.1 (08/02) → v0.2 → v0.3 → v0.4 (gộp nhánh N4 khối 4, gỡ dữ liệu học sinh thử) → v1.0 trình ký (12/02, trả lại bổ sung điểm trường lẻ) → v1.1 (13/02) → v2.0 trình ký (14/02) → ký số 16/02. Bản chính: `20270216_KH_BoiDuongHocBa_v2.0_DaKy.pdf` lưu tại `03_DaKy`, phát hành bằng liên kết chỉ xem.

| Chỉ số theo dõi (đo theo đơn vị, không xếp hạng cá nhân) | Kế hoạch hội giảng HKI (baseline) | Kế hoạch `2027-KH-08` |
|---|---:|---:|
| Số tệp đính kèm gửi qua email/tin nhắn | 9 | 1 (nhánh N4) |
| Số nhánh rẽ bị bỏ quên không gộp | 2 | 0 |
| Số lần văn bản bị trả lại vì sai thể thức | 2 | 0 (1 lần trả lại do bổ sung nội dung) |
| Số văn bản phát hành bằng ảnh chụp chữ ký | 1 | 0 |

## 3. Vì sao mẫu này đạt

Đối chiếu rubric 4 tiêu chí của Playbook M03, sản phẩm đạt mức 3 (Tốt) ở cả bốn mặt. Về một nguồn dự thảo, 3 thư mục phân quyền đúng vai trò và chặn chia sẻ công khai. Về phiên bản và nhánh rẽ, mẫu vận dụng đủ công thức kiểm tên, cột đếm nhánh rẽ và thể hiện trọn vẹn cả hai tình huống khó: gộp nhánh rẽ của tổ khối 4 và xử lý ca bị Hiệu trưởng trả lại từ `v1.0` sang `v1.1_DuThao` rồi `v2.0_TrinhKy`. Về luồng duyệt, phiếu 7 bước ghi rõ R, A, hạn, ngày thực hiện và bảng đo baseline trước/sau. Về chữ ký và pháp lý tiểu học, văn thư kiểm bảng chứng thư số, phân tách rành mạch kế hoạch với phần mềm học bạ số (TT 70/2026) và không đưa nhận xét cá nhân học sinh vào dự thảo. Để nâng lên mức lan tỏa toàn trường, Ban Giám hiệu cần đưa quy ước đặt tên này vào quy chế văn thư nội bộ đầu năm học.

## 4. Điều chỉnh cho trường của bạn

Với trường tiểu học quy mô nhỏ (dưới 12 lớp) chưa có văn thư chuyên trách, giáo viên kiêm nhiệm văn thư vẫn giữ nguyên 3 thư mục nhưng rút gọn hạn góp ý xuống 1 ngày làm việc. Nếu trường có điểm trường lẻ vùng khó khăn không ổn định đường truyền internet, tổ trưởng khối in một bản v0.2 kèm phiếu góp ý giấy gửi giáo viên điểm lẻ ghi bằng bút màu, sau đó PHT gộp nội dung vào tệp dùng chung và ghi rõ trong lịch sử phiên bản "gộp góp ý bản giấy điểm lẻ". Trường hợp chưa được trang bị chữ ký số cho Hiệu trưởng, vẫn giữ đủ bước 1 đến bước 6, bước 7 ký trực tiếp trên bản in, quét PDF lưu vào `03_DaKy` kèm ghi chú rõ ràng là bản scan văn bản ký tay.
