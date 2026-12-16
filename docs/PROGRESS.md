# Nhật ký tiến độ (dùng để nối lại công việc)

Đặc tả: `../Tap huan HVQLGD/EDU_AI_LEADERSHIP_HUB_SUPER_MASTER_PROMPT_V2.md`. Trạng thái từng yêu cầu: `scripts/traceability/status.json` → `node scripts/traceability/build.mjs`.

## Quy ước làm việc
- Repo git cục bộ, nhánh `main`; commit theo mốc; không push, không deploy khi chưa được đồng ý.
- Dữ liệu demo hư cấu ("Trường Minh Họa", mã HS_DEMO_xx); không dùng dữ liệu thật.
- Pháp lý: chỉ trích từ `content/legal/records.json`; bản ghi `reviewer: null` hiển thị nhãn "chưa duyệt".
- DONE chỉ khi có bằng chứng file + test.

## Nhật ký
- 2026-12-16 M0: discovery, kho pháp quy 29 bản ghi, ma trận 250 yêu cầu. Xem `docs/milestones/M0.md`.
- 2026-12-16 M1: nền tảng Astro, schema, validator, tìm kiếm, lưu cục bộ, PII, rubric, 8 buổi nhập từ kịch bản, M04 + L04 + p-r02. 26 unit + 30 E2E pass. Xem docs/milestones/M1.md.
