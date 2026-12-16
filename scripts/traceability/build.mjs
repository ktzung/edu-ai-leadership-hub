// Ghép danh mục yêu cầu với trạng thái, kiểm tra bằng chứng và xuất docs/requirements-traceability.csv.
// Quy tắc: trạng thái DONE bắt buộc có evidence trỏ tới file tồn tại (đường dẫn trước dấu "#" hoặc " ").
// Chạy: node scripts/traceability/build.mjs [--check]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import requirements from './requirements.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const statusPath = path.join(root, 'scripts/traceability/status.json');
const status = existsSync(statusPath) ? JSON.parse(readFileSync(statusPath, 'utf8')) : {};
const STATES = new Set(['TODO', 'IN_PROGRESS', 'PARTIAL', 'DONE', 'BLOCKED', 'DEFERRED']);

const errors = [];
const ids = new Set();
for (const r of requirements) {
  if (ids.has(r.id)) errors.push(`Trùng id ${r.id}`);
  ids.add(r.id);
}
for (const id of Object.keys(status)) if (!ids.has(id)) errors.push(`status.json có id không tồn tại: ${id}`);

const rows = requirements.map((r) => {
  const s = status[r.id] ?? {};
  const state = s.status ?? 'TODO';
  if (!STATES.has(state)) errors.push(`${r.id}: trạng thái không hợp lệ ${state}`);
  const evidence = s.evidence ?? [];
  if (state === 'DONE' && evidence.length === 0) errors.push(`${r.id}: DONE nhưng không có bằng chứng`);
  for (const e of evidence) {
    const file = e.split(/[#\s]/)[0];
    if (file && !existsSync(path.join(root, file))) errors.push(`${r.id}: bằng chứng không tồn tại ${file}`);
  }
  return { ...r, status: state, test: s.test ?? '', evidence: evidence.join(' | '), reviewer: s.reviewer ?? '', date: s.date ?? '', note: s.note ?? '' };
});

const cols = ['id', 'section', 'tag', 'milestone', 'text', 'target', 'test', 'status', 'evidence', 'reviewer', 'date', 'note'];
const esc = (v) => `"${String(v).replaceAll('"', '""')}"`;
const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n') + '\n';

const counts = {};
for (const r of rows) counts[r.status] = (counts[r.status] ?? 0) + 1;
const byMilestone = {};
for (const r of rows) {
  byMilestone[r.milestone] ??= { total: 0, DONE: 0 };
  byMilestone[r.milestone].total++;
  if (r.status === 'DONE') byMilestone[r.milestone].DONE++;
}

if (process.argv.includes('--check')) {
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`traceability OK: ${rows.length} yêu cầu`, counts);
} else {
  writeFileSync(path.join(root, 'docs/requirements-traceability.csv'), '\uFEFF' + csv);
  console.log(`Đã ghi ${rows.length} yêu cầu`, counts, byMilestone);
  if (errors.length) {
    console.error('LỖI:\n' + errors.join('\n'));
    process.exit(1);
  }
}
