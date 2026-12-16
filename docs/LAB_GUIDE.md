# Hướng dẫn xây lab

Lab mẫu: `src/components/labs/L04.astro` + `src/lib/weeklyReport.ts` + test trong `tests/unit/core.test.ts`. Danh mục và điều kiện kiểm tra: `content/labs/labs.json` và bảng mục 12 đặc tả (`../Tap huan HVQLGD/EDU_AI_LEADERSHIP_HUB_SUPER_MASTER_PROMPT_V2.md`).

## Cách đăng ký

- Tạo `src/components/labs/Lxx.astro` (đúng tên mã lab). Trang `/lab/Lxx/` tự sinh (xem `src/lib/labsReady.ts`). Không sửa `src/pages/lab/[id].astro`, `content/labs/labs.json` hay file dùng chung khác; người tích hợp sẽ cập nhật `labs.json` (status, instructions, checks, datasetIds) theo báo cáo của bạn.
- Logic thuần đặt ở `src/lib/labs/<ten>.ts` (không đụng DOM), có unit test `tests/unit/labs-<ten>.test.ts` (Vitest). Giao diện chỉ gọi logic.
- Dữ liệu mẫu: hằng số trong file logic, và nếu cần tải về thì thêm `public/downloads/datasets/<file>` + `content/resources/<id>.json` (xem `content/resources/ds-bao-cao-tuan.json`).

## Yêu cầu giao diện

- Bắt đầu component bằng `<section class="lab" id="lab-lxx" aria-labelledby="lxx-h"><h2 id="lxx-h">Thực hành</h2>` và một `<p class="note" role="note">` ghi **Chế độ ngoại tuyến – dữ liệu giả lập** và lab có/không dùng AI.
- Có: hướng dẫn ngắn trước thao tác, nút **Nạp dữ liệu mẫu** (nếu phù hợp), **Làm lại từ đầu**, kết quả chính xác, thông báo lỗi có giải thích, kết quả xuất được (CSV/JSON/Markdown tải về, hoặc bản in).
- Lưu trạng thái: `import { load, update } from '../../lib/storage'`, khóa `s.labs['Lxx']`.
- Chỉ dùng class CSS sẵn có trong `src/styles/global.css`: `card`, `grid`, `field`, `field-row`, `btn`, `btn secondary`, `btn small`, `note`, `warn`, `ok-box`, `badge ok|warn|muted`, `table-wrap`, `stat`, `toolbar`, `empty`, `hint`, `kv`, `opt`, `sr-only`, `visual`. Nếu cần CSS riêng, dùng `<style>` trong component (Astro tự giới hạn phạm vi), giữ màu theo biến `var(--teal)`, `var(--navy)`, `var(--line)`, `var(--surface)`, `var(--warn-border)`.
- Tiếp cận: mọi ô nhập có `<label>`; mọi thao tác kéo thả có cách làm bằng bàn phím/nút bấm; vùng kết quả `aria-live="polite"`; không dựa vào màu duy nhất (kèm chữ/ký hiệu); SVG có `<title>`/`aria-label`. Hoạt động ở 360 px không cuộn ngang (dùng `table-wrap`, `viewBox` co giãn).
- Bảo mật: không `innerHTML` với chuỗi người dùng nhập mà chưa thoát ký tự (dùng hàm `esc` như L04 hoặc `textContent`); không gọi mạng; không thu mật khẩu (lab phishing chỉ mô phỏng, ô mật khẩu giả không lưu).
- Không giả kết quả AI. Nếu lab có bước "AI", ghi rõ là mô phỏng theo quy tắc, hoặc chỉ tạo prompt để người dùng tự dán.
- Script trong component dùng `<script>` của Astro (TypeScript, được bundle). Thẻ `<script>` không có `is:inline`.

## Kiểm tra trước khi xong

```bash
npx vitest run tests/unit/labs-<ten>.test.ts
npx tsc --noEmit -p . 2>&1 | grep "src/lib/labs/<ten>\|labs-<ten>" || true
```

Không chạy `astro build`/`npm run build` (dùng chung thư mục build). Người tích hợp sẽ build và viết E2E. Báo lại: file đã tạo, nội dung đề xuất cho `labs.json` (instructions, checks, datasetIds), ca kiểm thử chính.
