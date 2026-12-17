// Chuẩn hóa thuật ngữ thuần Việt và gỡ ghi chú nội bộ trên chữ hiển thị của toàn bộ trang HTML sau khi build.
// Chỉ xử lý nút văn bản; bỏ qua <script>, <style>, <textarea>, <pre>, <code> và mọi thuộc tính/đường dẫn.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const L = '(?<![\\p{L}\\p{N}_-])';
const R = '(?![\\p{L}\\p{N}_-])';
const w = (src, to) => [new RegExp(L + src + R, 'gu'), to];
const p = (src, to) => [new RegExp(src, 'gu'), to];

// Thứ tự quan trọng: cụm dài và ghi chú nội bộ trước, từ đơn sau.
export const RULES = [
  // Ghi chú nội bộ của người biên soạn
  p(' ?\\(giữ theo slide gốc, sửa cách dùng TT 18\\)', ''),
  p('được nhắc trong slide gốc', 'được nêu'),
  p(' trong slide gốc', ''),
  p('HIỆU CHỈNH so với slide gốc', 'Lưu ý chuyên môn so với cách làm thường gặp'),
  p('Hiệu chỉnh:', 'Lưu ý:'),
  p('Kịch bản gốc ghi', 'Một số tài liệu ghi'),
  p('kịch bản gốc', 'tài liệu tham khảo'),
  p('Kịch bản gốc', 'Tài liệu tham khảo'),
  p('[Ss]lide gốc', 'một số tài liệu'),
  p('tình huống gốc', 'tình huống thường gặp'),
  p('Master Prompt V[0-9]+( mục [0-9]+)?', 'kế hoạch biên soạn'),
  p('Master Prompt', 'kế hoạch biên soạn'),
  p('HIỆU CHỈNH', 'Cập nhật'),
  w('localStorage', 'bộ nhớ trình duyệt'),
  // Khẩu ngữ mô tả hiện tượng ảo giác AI
  w('[Bb]ịa đặt', 'sai sự thật'),
  w('tự bịa', 'tự tạo'),
  w('Tự bịa', 'Tự tạo'),
  p('(?<![\\p{L}])bịa(?= [\\p{L}])', 'tự tạo'),
  w('bịa', 'không có thật'),
  // Cụm thuật ngữ trùng nghĩa khi đã có tiếng Việt đứng trước
  p(' ?\\((AI Skills?|Portfolio|Dashboard|Checklist|Rubric|Quick [Ww]in|Playbook|Prompt|Lab)\\)', ''),
  // Thuật ngữ
  w('App Center', 'Danh mục ứng dụng'),
  w('Resource Center', 'Sổ tay & Tài liệu'),
  w('AI Lab', 'Phòng thực hành'),
  w('Teaching Studio', 'Kho bài dạy'),
  w('Evidence & Portfolio', 'Hồ sơ sản phẩm'),
  w('AI Skills?', 'Kỹ năng AI'),
  w('Skills?', 'Kỹ năng AI'),
  w('skills?', 'kỹ năng AI'),
  w('Playbooks?', 'Quy trình mẫu'),
  w('playbooks?', 'quy trình mẫu'),
  w('[Ll]esson kits?', 'bộ học liệu bài dạy'),
  w('Kits?', 'Bộ học liệu'),
  w('kits?', 'bộ học liệu'),
  w('Quick [Ww]ins?', 'Thắng lợi nhanh'),
  w('quick wins?', 'thắng lợi nhanh'),
  w('Checklists?', 'Bảng kiểm'),
  w('checklists?', 'bảng kiểm'),
  w('Rubrics?', 'Tiêu chí đánh giá'),
  w('rubrics?', 'tiêu chí đánh giá'),
  w('Dashboards?', 'Bảng điều khiển'),
  w('dashboards?', 'bảng điều khiển'),
  w('Prompts?', 'Câu lệnh'),
  w('prompts?', 'câu lệnh'),
  w('Portfolio', 'Hồ sơ sản phẩm'),
  w('portfolio', 'hồ sơ sản phẩm'),
  w('Demo', 'Minh họa'),
  w('demo', 'minh họa'),
  w('Labs?', 'Phòng thực hành'),
  w('labs?', 'phòng thực hành'),
  w('Hub', 'Cổng học liệu'),
  w('hub', 'cổng học liệu'),
  w('Modules?', 'Mô-đun'),
  w('modules?', 'mô-đun'),
  w('Templates?', 'Mẫu'),
  w('templates?', 'mẫu'),
  // Gộp cụm lặp sinh ra sau thay thế (ví dụ "Phòng thực hành phòng thực hành")
  p('(Phòng thực hành|Câu lệnh|Kỹ năng AI|Bảng kiểm|Hồ sơ sản phẩm|Bảng điều khiển)\\s+\\1', '$1'),
  p('(Phòng thực hành|Câu lệnh|Kỹ năng AI|Bảng kiểm|Hồ sơ sản phẩm|Bảng điều khiển)\\s+(phòng thực hành|câu lệnh|kỹ năng AI|bảng kiểm|hồ sơ sản phẩm|bảng điều khiển)(?=\\s|$|[.,:;)])', (m, a, b) => (a.toLowerCase() === b ? a : m)),
  p('Kỹ năng AI AI', 'Kỹ năng AI'),
  p('AI Kỹ năng AI', 'Kỹ năng AI'),
];

export function normalizeText(t) {
  let out = t;
  for (const [re, to] of RULES) out = out.replace(re, to);
  return out;
}

const SKIP_BLOCK = /<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;

export function normalizeHtml(html) {
  const kept = [];
  const masked = html.replace(SKIP_BLOCK, (m) => {
    kept.push(m);
    return `\u0000${kept.length - 1}\u0000`;
  });
  const parts = masked.split(/(<[^>]+>)/);
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    if (!seg || seg[0] === '<') continue;
    parts[i] = seg
      .split(/(\u0000\d+\u0000)/)
      .map((x) => (x.startsWith('\u0000') ? x : normalizeText(x)))
      .join('');
  }
  return parts.join('').replace(/\u0000(\d+)\u0000/g, (_, n) => kept[Number(n)]);
}

async function walk(dir, files = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(full, files);
    else if (e.name.endsWith('.html')) files.push(full);
  }
  return files;
}

export default function viTerms() {
  return {
    name: 'vi-terms',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await walk(root);
        let changed = 0;
        for (const f of files) {
          const src = await readFile(f, 'utf8');
          const out = normalizeHtml(src);
          if (out !== src) {
            await writeFile(f, out);
            changed++;
          }
        }
        logger.info(`Chuẩn hóa thuật ngữ thuần Việt: ${changed}/${files.length} trang`);
      },
    },
  };
}
