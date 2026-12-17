# Viết sản phẩm mẫu theo cấp học và bài tập 5 mức độ AI

Đọc cùng `docs/CONTENT_GUIDE.md` (quy tắc chung: tiếng Việt dễ hiểu, dữ liệu hư cấu, pháp lý chỉ theo `content/legal/records.json`, không giả kết quả AI). Schema: `samples` và `practice` trong `src/content.config.ts`. Bộ kiểm tra: `scripts/validate-content.mjs`.

Mẫu chuẩn phải đọc trước khi viết:
- Sản phẩm mẫu: `content/samples/ss-b1-nang-luc-so-ket-noi-phu-huynh/thcs.md`
- Bài tập 5 mức: `content/practice/b1.json`

## A. Sản phẩm mẫu đầu ra (`content/samples/<lessonId>/<mn|th|thcs|thpt>.md`)

Một tệp = một sản phẩm hoàn chỉnh mà học viên của cấp học đó sẽ nộp sau bài học. Không phải tóm tắt bài, không phải hướng dẫn: là chính sản phẩm đã làm xong (phiếu, bảng, SOP, kế hoạch, thông báo, đặc tả Skill, dashboard mô tả bằng bảng, biên bản…), với trường hư cấu.

### Frontmatter

```yaml
---
id: smp-<lessonId>--<mn|th|thcs|thpt>
lessonId: <id bài trong content/lessons>
level: MN | TH | THCS | THPT          # phải thuộc levels của bài
title: "<Tên sản phẩm> – <Tên trường hư cấu>"
productType: <ngắn, ví dụ "SOP báo cáo tuần + bảng tổng hợp">
summary: <≥ 40 ký tự: sản phẩm gồm gì, cho trường nào>
sessionIds: [b3]                      # bắt buộc có sessionId của bài nếu bài có
portfolioId: P3                       # nếu sản phẩm nộp vào P1–P7
aiLevel: 0..5                         # 0 = làm không dùng AI; 1–5 theo 5 mức của khóa
school: "Trường Tiểu học Minh Họa, xã Hòa Bình (hư cấu), 15 lớp, 520 học sinh"
roles: [HT, PHT]                      # HT PHT TTCM GV CV NV GVBD
legalRefs:                            # chỉ id có trong records.json; article chỉ chép từ articleRefs
  - id: luat91-2025
reviewChecklist:                      # ≥ 4 câu, mỗi câu ≥ 10 ký tự, kiểm được bằng mắt
  - …
commonMistakes:                       # ≥ 2
  - …
authorship: Mẫu minh họa do nhóm biên soạn viết tay với dữ liệu hư cấu…   # nếu aiLevel > 0 nói rõ AI làm phần nào, người sửa gì
updatedAt: 2026-12-17
reviewStatus: review
---
```

Chuỗi có dấu `:` hoặc dấu phẩy thập phân phải đặt trong ngoặc kép.

### Thân bài: đúng 4 mục, đúng tên, đúng thứ tự

```
## 1. Bối cảnh                         (≥ 200 ký tự) trường hư cấu, quy mô, vấn đề, ai làm, hạn
## 2. Sản phẩm mẫu                     (≥ 1200 ký tự; nên 2500–5000) toàn văn sản phẩm đã hoàn chỉnh
## 3. Vì sao mẫu này đạt               (≥ 200 ký tự) đối chiếu rubric của bài: đạt ở đâu, thiếu gì để "vượt yêu cầu"
## 4. Điều chỉnh cho trường của bạn    (≥ 150 ký tự) thay gì khi trường khác quy mô, thiếu thiết bị, nhiều điểm trường
```

### Bắt buộc

1. **Mỗi cấp học là một sản phẩm khác thật**: khác bối cảnh, dữ liệu, chi tiết nghiệp vụ, rủi ro. Bộ kiểm tra chặn hai cấp cùng bài trùng > 50%. Gợi ý khác biệt:
   - Mầm non: bán trú, dinh dưỡng, sức khỏe, đón trả trẻ, phối hợp gia đình; **trẻ không dùng màn hình, không vào AI**; ảnh trẻ cần cha mẹ đồng ý; bộ chỉ số CĐS mầm non là **QĐ 3276/QĐ-BGDĐT (2024)** (kho ghi "nguồn thứ cấp, cần kiểm tra bản gốc").
   - Tiểu học: giáo viên chủ nhiệm dạy nhiều môn, học bạ số, nhận xét thay điểm số, thói quen số an toàn.
   - THCS: tổ chuyên môn theo môn, kiểm tra định kỳ, học sinh dưới 16 tuổi, chuyên cần.
   - THPT: kiểm tra trên máy tính, hướng nghiệp, tuyển sinh, dự án/nghiên cứu, AI trong học tập của học sinh.
2. **Sản phẩm thật sự dùng được**: bảng có số liệu giả hợp lý (ghi mẫu số khi có tỉ lệ), có người chịu trách nhiệm, hạn, người duyệt. Không để ô "…", "[điền]".
3. **Gắn bài học**: dùng đúng khái niệm, quy trình, biểu mẫu, lab, prompt của bài (đọc bài trong `content/lessons/...` trước khi viết). Nhắc lab bằng tên ("Lab L04"), không dùng liên kết `](/...)`.
4. **AI**: nếu `aiLevel > 0`, phần nào do AI gợi ý phải ghi ngay cạnh: "(đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình)" và nói người dùng đã sửa gì. AI không chấm điểm/xếp loại chính thức, không phê duyệt, không tự gửi/đăng.
5. **Dữ liệu**: trường "Minh Họa"/"Hoa Sen" (hư cấu), học sinh `HS_DEMO_01`, giáo viên "GV A", tổ A–E. Không SĐT (dãy 0 + 9 số), không 12 chữ số liền, email chỉ dạng `@example.edu.vn`.
6. **Pháp lý** (theo CONTENT_GUIDE mục 1.3): QĐ 4725 chỉ nói là bộ chỉ số CĐS phổ thông/GDTX, không trích tiêu chí cụ thể (dùng mã nội bộ, ghi "đối chiếu phụ lục gốc"); QĐ 1904 không phải chuẩn mầm non; TT 18/2026 không quy định tỉ lệ phân nhóm GV; NĐ 13/2023 đã hết hiệu lực (dùng Luật 91/2025, NĐ 356/2025); TT 27/2020, TT 22/2021 "đã được sửa đổi bởi TT 89/2026", không đưa ngưỡng điểm/số buổi nghỉ. Tên 20 năng lực TT 18 lấy đúng từ `content/legal/tt18-khung.json`.

## B. Bài tập 5 mức độ AI theo buổi (`content/practice/<bX>.json`)

Mỗi buổi một tệp, đúng 5 mức, theo `LEVEL_META` trong `src/lib/sessionKits.ts`:
1. Hỏi – đáp gợi ý · 2. Trợ lý soạn thảo tại chỗ · 3. Tự động hóa quy trình (biểu mẫu, bảng tính, công thức) · 4. Trợ lý tự lập kế hoạch (AI Skill 4 thành phần: Trigger, SOP, Knowledge, Guardrails + 5 ca kiểm thử) · 5. Phối hợp nhiều tác tử AI có điểm dừng người duyệt.

Yêu cầu:
1. **Một sợi chỉ nội dung** (`thread`) nối 5 mức bằng chính nội dung và sản phẩm của buổi (xem `content/sessions/<bX>.json`: objectives, agenda, product, variants; bài `content/lessons/sessions/<bX>-*.md`; tiêu đề slide trong `src/lib/pptxSlides.ts` khóa `bX`, trường `page`). Không dùng tình huống chung chung không có trong buổi.
2. `linked.slides` ghi đúng số trang slide của buổi ("Ngày 2, slide 12–14"); `linked.content` nêu nội dung buổi; `labIds`, `promptIds`, `skillIds` chỉ dùng id đã tồn tại (`content/labs/labs.json`, `content/prompts/`, `content/skills/`); `tt18` là mã năng lực 1.1–6.4; `portfolioId` khi mức đó tạo một phần sản phẩm P.
3. `templateBody` là câu lệnh/khung/công thức cho người học dùng, biến `{{khoa}}` khai báo trong `params` (và ngược lại). Không viết sẵn "kết quả AI".
4. `variants` đủ MN, TH, THCS, THPT: `context` khác nhau thật cho từng cấp; `params` ghi đè giá trị mặc định cho cấp đó (khóa phải có trong `params`). THCS có thể để `{}` nếu mặc định đã là THCS.
5. `verify` nêu cách kiểm chứng cụ thể (đối chiếu gì, với nguồn nào, ai duyệt). `output` nêu sản phẩm nộp.
6. Có thể khai thác ý trong `aiExercises` cũ của `src/lib/sessionKits.ts` nhưng **không sửa tệp đó**, và phải sửa lỗi: bỏ tỉ lệ "Nhóm 1 15–20% / Nhóm 2 60–70% / Nhóm 3 10–15%" gán cho TT 18; không dùng QĐ 1904 làm chuẩn; không gán AI chấm điểm/xếp loại.

## C. Kiểm tra

```bash
node scripts/validate-content.mjs --only content/samples/<lessonId> --only content/practice/<bX>.json
```

Phải hết lỗi trong phạm vi tệp của mình. Không chạy `astro build`/`npm run build` (máy chủ dev đang chạy ở cổng 4321, người tích hợp sẽ build). Không sửa tệp ngoài phạm vi được giao.
