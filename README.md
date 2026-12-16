# EDU AI Leadership Hub

Website bồi dưỡng chuyển đổi số và AI cho cán bộ quản lý, giáo viên mầm non, tiểu học, THCS, THPT. Bản tự học chạy tĩnh: không máy chủ, không đăng nhập, không gọi dịch vụ AI. Tiến độ và ghi chú lưu trong trình duyệt.

Đặc tả: `../Tap huan HVQLGD/EDU_AI_LEADERSHIP_HUB_SUPER_MASTER_PROMPT_V2.md`. Tiến độ theo mốc: `docs/milestones/`. Ma trận truy vết: `docs/requirements-traceability.csv`.

## Cài và chạy

Cần Node.js ≥ 22.23.

```bash
npm install
npm run dev        # http://127.0.0.1:4321, sửa nội dung thấy ngay
npm run build      # kiểm học liệu → build dist/ → kiểm liên kết
npm run preview    # chạy bản build
```

Build vào thư mục con (ví dụ GitHub Pages): `BASE_PATH=/edu-ai-leadership-hub/ SITE_URL=https://<tai-khoan>.github.io npm run build`.

## Kiểm thử

```bash
npm test                 # unit (Vitest): công thức, rubric, chặn dữ liệu nhận dạng, lưu trữ, pháp lý
npm run build && npx playwright test   # E2E desktop + 360 px (Playwright, cần: npx playwright install chromium)
npm run check            # kiểm kiểu TypeScript/Astro
npm run trace            # sinh lại ma trận truy vết, kiểm bằng chứng
node scripts/screenshots.mjs <thư mục>   # chụp màn hình rà soát (cần preview đang chạy)
```

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `content/sessions/` | 8 buổi học (nhập từ kịch bản DOCX bằng `scripts/import/kichban_to_sessions.py`) |
| `content/lessons/` | Bài 10 cấu phần: playbook nghiệp vụ, lesson kit, hướng dẫn công cụ, bài lãnh đạo |
| `content/prompts/`, `content/skills/` | Thư viện prompt, AI Skill blueprint |
| `content/labs/labs.json` | Danh mục 14 lab và trạng thái |
| `content/legal/records.json` | Kho văn bản pháp quy có mức kiểm |
| `content/resources/` + `public/downloads/` | Siêu dữ liệu và tệp tải về |
| `content/teaching/catalog.json`, `content/management/tasks.json` | 50 hàng môn/hoạt động, 20 nghiệp vụ |
| `src/lib/` | Logic thuần có unit test (tìm kiếm bỏ dấu, rubric, chặn PII, báo cáo tuần, lưu trữ, pháp lý) |
| `src/components/labs/` | Giao diện lab |
| `scripts/` | Kiểm học liệu, kiểm liên kết, ma trận truy vết, nhập dữ liệu, chụp màn hình |

## Viết học liệu

Mỗi bài trong `content/lessons/**.md` có frontmatter theo schema ở `src/content.config.ts` và đúng 10 mục `## 1. Vấn đề thực` … `## 10. Đánh giá`. `npm run validate` chặn bài thiếu mục, mục quá ngắn, thiếu hình có chú thích, thiếu bước, thiếu ca kiểm thử, thiếu kịch bản hướng dẫn lại, playbook thiếu 4 biến thể cấp học, trích văn bản hết hiệu lực, tham chiếu tới prompt/lab/tài nguyên không tồn tại, hoặc kit trùng nội dung.

Quy trình duyệt: `reviewStatus` draft → review → published → archived. Chỉ đổi sang `published` khi người duyệt chuyên môn (và pháp lý nếu có trích dẫn) đã xác nhận; ghi tên vào `reviewers`.

## Quy tắc dữ liệu và an toàn

- Chỉ dùng dữ liệu hư cấu (Trường Minh Họa, mã HS_DEMO). Không commit dữ liệu cá nhân thật, khóa API, mật khẩu.
- Trích pháp lý chỉ từ `content/legal/records.json`; bản ghi `reviewer: null` hiển thị "chưa có người duyệt pháp lý".
- Không gọi mô hình AI từ trình duyệt. Nếu sau này tích hợp API, gọi phía máy chủ qua biến môi trường (xem `.env.example`).

## Giới hạn hiện tại

Xem mục "Còn lại" trong báo cáo mốc mới nhất ở `docs/milestones/`.
