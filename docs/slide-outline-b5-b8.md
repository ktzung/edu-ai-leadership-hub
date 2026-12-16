# Outline slide khóa bồi dưỡng – Buổi 5–8 (slide 19–36 / 36)

Nối tiếp `docs/slide-outline.md` (slide 1–18). Bộ slide mới thay slide gốc Ngày 3–4, đã sửa các điểm HIỆU CHỈNH.
Quy ước như phần 1: tiêu đề là **một câu thông điệp**; mỗi slide một ý chính, ≤ 5 ý phụ; hình tự vẽ, dữ liệu giả lập, có alt text; liên kết trỏ tới id bài, lab, tài nguyên, prompt (không dùng đường dẫn tuyệt đối). Đầu ra AI trên slide luôn ghi "đầu ra minh họa, không phải kết quả gọi mô hình".

| Buổi | Slide | Bài cốt lõi | Lab | Sản phẩm |
|---|---|---|---|---|
| 5 | 19–23 | `ss-b5-ai-prompt-so-tay-phap-quy` | L07, L08 | P5 |
| 6 | 24–28 | `ss-b6-4c-khao-thi-dashboard-skill` | L09, L10, L11 | P6 |
| 7 | 29–32 | `ss-b7-truong-hoc-thong-minh` | L12, L13, L14 | P7 (khởi động) |
| 8 | 33–36 | `ss-b8-workshop-de-an` | L12 | P7, portfolio |

---

## Buổi 5 – AI, prompt và sổ tay pháp quy

### Slide 19 · AI viết trôi chảy vì đoán từ tiếp theo, không phải vì đã mở văn bản gốc

- Ý chính: câu văn hay không chứng minh căn cứ đúng; số hiệu, ngày, con số AI nêu phải tra lại.
- Ý phụ: 4 rủi ro (ảo giác, thiên kiến, bản quyền, dữ liệu); tình huống tờ trình có số hiệu thông tư do AI tự tạo; kiểm số hiệu trong 60 giây (cổng chính thức → bản ký số → đúng điều, khoản).
- Hình: Hình 1 bài b5 – biểu đồ cột ngang "Hôm nay trời rất ___" với 5 từ và xác suất giả lập 0,42 / 0,23 / 0,17 / 0,11 / 0,07 (tổng 1), mũi tên "nối từ → tính lại", nhãn "không có bước mở văn bản gốc".
- Liên kết: bài b5 mục 1–2; tài liệu `ho-b5-hoc-vien`, `ho-b5-giang-vien`.

### Slide 20 · Trước khi mở AI, xếp dữ liệu vào ba vùng: được dùng, phải ẩn danh, cấm

- Ý chính: dữ liệu có nhận dạng cá nhân không đưa lên AI công cộng; đổi tên thành HS01 chưa chắc là ẩn danh.
- Ý phụ: căn cứ Luật 91/2025 Điều 3 (nguyên tắc), NĐ 356/2025 Điều 4 (dữ liệu nhạy cảm); NĐ 13/2023 đã hết hiệu lực từ 01/01/2026. HIỆU CHỈNH: "5 nguyên tắc vàng theo UNESCO/TT 18" gọi đúng là nguyên tắc vận hành của khóa.
- Hình: bảng 3 cột (✓ được dùng · ◐ phải ẩn danh trước · ⛔ cấm) với 10 thẻ dữ liệu của Phiếu A; thẻ "bảng mã HS_DEMO còn ngày sinh" có mũi tên chỉ "liên kết ngược".
- Liên kết: Phiếu A học viên; bài b5 mục 2, bước 1.

### Slide 21 · Câu lệnh tốt có đủ R-C-T-I-F và đòi danh sách điểm cần kiểm chứng

- Ý chính: ô Ràng buộc phải cấm thêm căn cứ ngoài đầu vào; cuối câu lệnh yêu cầu liệt kê căn cứ, chỗ chưa chắc, con số cần đối chiếu.
- Ý phụ: few-shot, cải tiến lặp (mỗi vòng sửa một việc đo được). HIỆU CHỈNH: không dùng "Chain-of-Thought" theo nghĩa đòi AI trình bày suy nghĩ nội bộ.
- Hình: hai thẻ câu lệnh đặt cạnh nhau – trái "viết kế hoạch chuyên đề" (1 dòng, 4 ô R-C-I-F trống viền đỏ đứt); phải đủ 5 ô R-C-T-I-F có nhãn, khung dưới "Sau bản nháp, liệt kê (a)(b)(c)".
- Liên kết: Lab L07 (mẫu xấu/tốt, chặn số điện thoại); prompt p-r01, p-r02, p-r03, p-r04; mẫu `tpl-t05-phieu-kiem-chung`.

### Slide 22 · Sổ tay có trích dẫn giúp kiểm tra, không thay việc đọc bản gốc

- Ý chính: công cụ làm việc với nguồn không triệt tiêu ảo giác (HIỆU CHỈNH); phải bấm từng trích dẫn và kiểm tình trạng hiệu lực của văn bản đã nạp.
- Ý phụ: tên nguồn ghi số hiệu và tình trạng; TT 27/2020, TT 22/2021 nạp kèm TT 89/2026; câu ngoài nguồn trả "chưa đủ căn cứ"; tình huống "nghỉ quá 45 buổi" không đọc ngưỡng cũ; QĐ 1904 không nạp làm chuẩn mầm non.
- Hình: sơ đồ luồng 4 bước "Nạp ≥ 5 nguồn → Hỏi → Mở trích dẫn → Ghi điều, khoản, trang", nhánh rẽ ở bước 3 "nguồn không có → CHƯA ĐỦ CĂN CỨ", thẻ cảnh báo "NĐ 13/2023 – hết hiệu lực".
- Liên kết: Lab L08 (câu ngoài nguồn, NĐ 13/2023, chỉ dẫn nhúng); prompt p-r08; mẫu `tpl-t06-so-tay-phap-quy`.

### Slide 23 · Văn bản càng có giá trị pháp lý càng phải qua nhiều lớp kiểm

- Ý chính: quy chế AI cấp trường gồm 6 nội dung và gán người soạn – người duyệt – người ký theo mức rủi ro.
- Ý phụ: TT 15/2026 Điều 17 khoản 5 (AI an toàn, hiệu quả, có kiểm soát); TT 70/2026 Điều 22 khoản 6, 9; phân biệt AI Chat, tự động hóa, AI Skill, AI Agent; không công cụ nào tự gửi, tự ký, tự đăng.
- Hình: Hình 2 bài b5 – 3 khối nối tiếp Lớp 1 người soạn → Lớp 2 người duyệt → Lớp 3 người ký (viền đậm), hàng dưới "thông báo: 1 lớp · kế hoạch: 2 lớp · học bạ, kết quả kiểm tra: 3 lớp".
- Liên kết: bài b5 mục 2, bước 8; khung quy chế trong `ho-b5-hoc-vien` mục 7.

## Buổi 6 – AI sư phạm, khảo thí, dashboard và AI Skills

### Slide 24 · Bài dạy 4C bắt đầu từ yêu cầu cần đạt, không bắt đầu từ công cụ

- Ý chính: Challenge phải là nhiệm vụ học sinh dự đoán, thử, tranh luận; AI chỉ hỗ trợ GV chuẩn bị.
- Ý phụ: HIỆU CHỈNH 4C = Context – Challenge – Concept – Conclusion, không phải bốn kỹ năng thế kỷ 21; đối chiếu Chương trình GDPT 2018 (TT 32/2018, sửa đổi bởi TT 17/2025); phản ví dụ "xem video 5 phút".
- Hình: 4 bậc thang từ trái sang phải Context → Challenge → Concept → Conclusion, mỗi bậc 2 dòng "HS làm gì / AI hỗ trợ GV gì"; ví dụ con lắc ở bậc Challenge "dây dài gấp 4 → chu kỳ?".
- Liên kết: prompt p-r09; Lab L13 phần con lắc; Phiếu A `ho-b6-hoc-vien`.

### Slide 25 · Đề có AI hỗ trợ chỉ được in khi tổng khớp và mọi đáp án đã có người duyệt

- Ý chính: ma trận → đặc tả → câu hỏi → đáp án "chờ người duyệt"; AI không chấm, không xếp loại chính thức.
- Ý phụ: HIỆU CHỈNH mức độ câu hỏi theo hướng dẫn hiện hành của từng môn, không áp cứng 4 mức; TT 89/2026 Điều 15 (phương án dự phòng, kiểm tra lại trong 07 ngày làm việc), Điều 20 khoản 5 (Sở ra đề chung một số môn lớp 9, 12), Điều 21 (nhà trường coi, chấm, chịu trách nhiệm); Chỉ thị 37/CT-TTg về gian lận bằng AI.
- Hình: ma trận Phiếu B (3 mục tiêu × M1–M3), ô tổng "12 câu / 8,0 điểm" viền đỏ có ký hiệu ✗ so với yêu cầu "14 / 10", dòng MT3 gạch chéo "không có câu".
- Liên kết: Lab L10; mẫu `tpl-m07-ma-tran-dac-ta`.

### Slide 26 · Tỷ lệ không có mẫu số là con số chưa đọc được

- Ý chính: dữ liệu thiếu ghi "chưa có", không tính là 0; nhóm dưới 5 học sinh ẩn số liệu; không xếp hạng lớp công khai.
- Ý phụ: khối 8 đạt từ 5 điểm 92/113 = 81,4% trên 3/4 lớp; nếu tính 8D bằng 0 thì sai thành 61,3%; ẩn danh 4 bước trước khi tải bảng lên công cụ.
- Hình: Hình 1 bài b6 – 3 thẻ chỉ số (81,4% = 92/113; 8D chưa nhập; nhóm < 5 ẩn) và 4 cột ngang 8A 81,6% (31/38), 8B 74,4% (29/39), 8C 88,9% (32/36), 8D khung nét đứt.
- Liên kết: Lab L09; dữ liệu `ds-diem-demo`; mẫu `tpl-m08-doc-dashboard`.

### Slide 27 · Mô tả trước; chẩn đoán là giả thuyết; dự báo chỉ là gợi ý

- Ý chính: tương quan không phải nhân quả; người có thẩm quyền quyết định ở cấp đề xuất.
- Ý phụ: ví dụ kem – đi bơi – trời nóng; HIỆU CHỈNH ngưỡng "dưới 5 ở hai môn" chỉ là sàng lọc nội bộ; THPT đổi "dự báo trượt tốt nghiệp" thành phân nhóm ôn tập; không lấy riêng tỷ lệ khá giỏi để khen thưởng (Chỉ thị 37/CT-TTg).
- Hình: thang 4 bậc Mô tả → Chẩn đoán → Dự báo → Đề xuất, mỗi bậc một câu ví dụ của Phiếu C (a–d); câu e "nghỉ học là nguyên nhân" đặt ngoài thang, gạch chéo, nhãn "nhân quả từ tương quan".
- Liên kết: prompt p-r07; bài b6 mục 2, bước 5.

### Slide 28 · Skill chỉ được chia sẻ sau khi qua 5 ca kiểm thử và có người duyệt

- Ý chính: prompt dùng một lần; Skill có trigger, SOP, nguồn đã duyệt, rào chắn, đầu ra, bộ kiểm thử và số phiên bản.
- Ý phụ: 5 ca bình thường, thiếu dữ liệu, nguồn sai, trái quyền (xếp loại HS_DEMO_07 → từ chối), chỉ dẫn nhúng; HIỆU CHỈNH Skill hỗ trợ học sinh không chẩn đoán tâm lý, y khoa; mầm non không làm dashboard sức khỏe trẻ.
- Hình: Hình 2 bài b6 – 4 khối thành phần bên trái → khung 5 ô kiểm thử → "Đạt hết: duyệt rồi chia sẻ"; mũi tên quay lại "có ca sai: sửa, v1.0 → v1.1".
- Liên kết: Lab L11; prompt p-r10; Phiếu D `ho-b6-hoc-vien`.

## Buổi 7 – Trường học thông minh và lãnh đạo chuyên môn

### Slide 29 · Mỗi lứa tuổi một mức tiếp cận: mầm non không màn hình, THPT dùng AI có trích nguồn

- Ý chính: chọn văn bản đúng đối tượng trước khi đưa giáo dục số, giáo dục AI vào kế hoạch giáo dục.
- Ý phụ: TT 02/2025 cho người học (6 miền, 24 năng lực thành phần); TT 18/2026 cho GV, CBQL (miền 6 là AI); QĐ 2422/QĐ-BGDĐT (4 mạch năng lực, 12 tiết/lớp/năm học). HIỆU CHỈNH: không gọi tên "miền 6" của TT 02/2025 khi chưa đọc phụ lục.
- Hình: thang 4 bậc MN → TH → THCS → THPT, mỗi bậc một biểu tượng hoạt động (lá thật · mô phỏng có GV · lab ảo dự đoán – giải thích · dự án có thẻ nguồn) và nhãn "AI dành cho GV chuẩn bị" ở bậc MN.
- Liên kết: bài b7 mục 2; Phiếu A `ho-b7-hoc-vien`.

### Slide 30 · Trường thông minh là bốn trụ cột đi cùng nhau, không phải một kho thiết bị

- Ý chính: chẩn đoán từng trụ cột bằng số đo có mẫu số, rồi mới chia tiền và giờ bồi dưỡng.
- Ý phụ: số giả lập 96/120 tiết bật màn hình nhưng 18/120 tiết học sinh tự thao tác; mẫu A (70% thiết bị) bị R3, R4, R5; mẫu B cân đối, chỉ ghi 20 triệu dự phòng; Lab không gán mức chính thức.
- Hình: Hình 1 bài b7 – cột ngang so sánh mẫu A/B theo % của 500 triệu đồng cho 4 trụ cột, đường nét đứt mốc 60%.
- Liên kết: Lab L12; dữ liệu `ds-thiet-bi-truong-minh-hoa`; Phiếu B, C `ho-b7-hoc-vien`.

### Slide 31 · Lộ trình ba giai đoạn chỉ sang bước sau khi qua cổng có số đo

- Ý chính: năm 1 nền tảng và con người; năm 2–3 thí điểm có đánh giá; năm 4–5 nhân rộng theo điều kiện.
- Ý phụ: HIỆU CHỈNH bỏ "năm 4–5 đạt Mức 3 QĐ 4725" – QĐ 4725 cần bản gốc, phụ lục, không áp cho mầm non; mẫu B chia 170 / 170 / 140 triệu và 264 / 196 / 140 giờ, cộng khớp 480 triệu, 600 giờ.
- Hình: 3 khối giai đoạn nối bằng 2 "cổng" (hình cửa có ổ khóa) ghi điều kiện: "có nhóm nòng cốt, baseline, kế hoạch thí điểm được duyệt" và "báo cáo thí điểm có số liệu trước/sau".
- Liên kết: Lab L12 (xuất Markdown cho P7); Phiếu D `ho-b7-hoc-vien`.

### Slide 32 · Dự giờ số nhìn vào điều học sinh làm được, không đếm số lần bấm thiết bị

- Ý chính: phiếu 7 tiêu chí, mỗi tiêu chí 0–3 phải kèm minh chứng về học sinh; ghi trước, chấm sau; không cộng tổng để xếp loại GV.
- Ý phụ: dạy thử 10 phút theo cấp (MN hoạt động không màn hình; TH phản hồi – phân hóa; THCS thí nghiệm, sáng tạo số; THPT dự án có trích nguồn); phản hồi một điểm mạnh, một điều chỉnh, dạy lại.
- Hình: phiếu 7 dòng × cột "minh chứng | 0–3", dòng 2 điền mẫu "5/6 nhóm giải thích đúng 2/4 = 1/2, nhóm 4 còn nhầm" → 2; dòng ghi "tiết sinh động → 3" gạch chéo "thiếu minh chứng".
- Liên kết: Lab L13, L14; mẫu `tpl-checklist-khbd-phieu-du-gio`, `tpl-ld-mn-phieu-nhiem-vu-gvmn`, `tpl-ld-th-phan-hoi-dong-dang`; prompt p-r05, p-r09.

## Buổi 8 – Workshop, phản biện và thu hoạch

### Slide 33 · Đề án tốt có sáu phần nối với nhau bằng số đo

- Ý chính: căn cứ và thực trạng → mục tiêu SMART → bốn trụ cột → lộ trình → RACI → dự toán, rủi ro, thước đo; mỗi phần lấy từ một sản phẩm P1–P6.
- Ý phụ: căn cứ là văn bản còn hiệu lực đã kiểm chứng (Luật 91/2025 thay NĐ 13/2023); không đồng nhất với mua thiết bị; không dữ liệu cá nhân trong đề án.
- Hình: chuỗi 6 khối đánh số 1→6, dưới mỗi khối một nhãn sản phẩm (P1, P5 · P6 · P4, P6 · Lab L12 · P2 · P3, P4); mũi tên xuyên suốt ghi "số đo có mẫu số".
- Liên kết: mẫu `tpl-m20-khung-de-an-cds`; prompt p-m20; Phiếu A, B `ho-b8-hoc-vien`.

### Slide 34 · Mỗi mục tiêu có baseline, mẫu số và hạn; không hứa 100% hay mức 3

- Ý chính: viết mục tiêu theo mẫu "[chỉ số] từ [baseline, ngày đo] lên [mục tiêu] vào [thời điểm], đo bằng [nguồn]".
- Ý phụ: HIỆU CHỈNH "100% học bạ số theo TT 27/2020" → học bạ số theo TT 70/2026, lộ trình theo điều kiện; "đạt mức 3 toàn diện" → chỉ số minh chứng tự đánh giá; số tiết dùng màn hình chỉ là chỉ số theo dõi.
- Hình: bảng trước/sau 3 dòng giả lập: GV đạt cấp độ quy ước miền 6 TT 18/2026 12/62 (19,4%) → 31/62 (50,0%) 05/2028; tiết học sinh tự thao tác 21/400 → 60/400 05/2028; dòng "tiết dùng màn hình 148/400" nhãn "chỉ theo dõi, không đặt mục tiêu".
- Liên kết: dữ liệu `ds-m20-thuoc-do-de-an`, `ds-ngan-sach-du-kien`; mẫu `tpl-ke-hoach-trong-tam`; Phiếu C `ho-b8-hoc-vien`.

### Slide 35 · Phản biện hỏi căn cứ và số đo, không hỏi màu slide

- Ý chính: mỗi câu hỏi phản biện gắn một tiêu chí rubric P7 và chỉ ra minh chứng còn thiếu.
- Ý phụ: rubric 20/35/30/15 (căn cứ, SMART và giảm tải, khả thi, trình bày), điểm tiêu chí = trọng số × mức ÷ 3; điểm khóa học 0,4 × quá trình + 0,6 × P7 (ví dụ 0,4 × 80 + 0,6 × 90 = 86); sản phẩm chưa nộp ghi "chưa nộp", không thay bằng 0.
- Hình: trục thời gian 13:30–17:00 (workshop 75 · nghỉ 15 · 4 lượt MN, TH, THCS, THPT × 15 + 5 · bế giảng 40) phía trên; bảng 4 tiêu chí × 4 mức phía dưới, cột quy đổi.
- Liên kết: bài b8; Phiếu D `ho-b8-hoc-vien`; lịch trình bày trong `ho-b8-giang-vien`.

### Slide 36 · Tuần tới làm một việc có baseline; ngày 30, 60, 90 đo lại

- Ý chính: cam kết hành động nhỏ, đo được, có một người chịu trách nhiệm và điều kiện quyết định nhân rộng hoặc dừng.
- Ý phụ: thông điệp người đứng đầu gắn sản phẩm: kiểm chứng trước khi ký (P5), dữ liệu đúng trước công cụ (P4), con người trước thiết bị (P7), đo trước khi hứa (P6), bảo vệ trẻ em trong mọi quyết định số.
- Hình: trục thời gian 4 mốc Tuần tới → 30 → 60 → 90 ngày, mỗi mốc một ô "việc · thước đo · A"; bên phải lưới 7 ô P1–P7 đều viền đậm (đã nộp) với chú thích "ô 'chưa nộp' để trống, không ghi 0".
- Liên kết: Phiếu F `ho-b8-hoc-vien`; prompt p-r01 (rút gọn về một chỉ số); tài liệu `ho-b8-giang-vien`.
