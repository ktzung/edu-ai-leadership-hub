// Kiểm tra liên kết nội bộ và neo (#id) trong bản build dist/. Liên kết ngoài không kiểm ở đây.
// Chạy sau astro build. BASE_PATH phải trùng lúc build. Exit 1 nếu có liên kết hỏng.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(dist);
// Bản mẫu chạy thử (project-demo) dùng điều hướng bằng dấu # trong JavaScript, không phải neo HTML: bỏ qua khi quét.
const html = files.filter((f) => f.endsWith('.html') && !f.split(path.sep).includes('project-demo'));
const idCache = new Map();
function idsOf(file) {
  if (!idCache.has(file)) {
    const t = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}
function resolveTarget(urlPath) {
  let p = decodeURIComponent(urlPath);
  if (base && p.startsWith(base)) p = p.slice(base.length) || '/';
  const candidates = [path.join(dist, p), path.join(dist, p, 'index.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

const errors = [];
let checked = 0;
for (const file of html) {
  const t = readFileSync(file, 'utf8');
  const pageUrl = '/' + path.relative(dist, file).replace(/index\.html$/, '').split(path.sep).join('/');
  for (const m of t.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|blob:|javascript:)/.test(raw)) continue;
    checked++;
    const [beforeHash, hash] = raw.split('#');
    const [p] = beforeHash.split('?');
    let target;
    if (p === '') target = file;
    else {
      const abs = p.startsWith('/') ? p : path.posix.join(pageUrl, p);
      target = resolveTarget(abs);
    }
    if (!target) {
      errors.push(`${path.relative(dist, file)} → ${raw} (không tồn tại)`);
      continue;
    }
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) errors.push(`${path.relative(dist, file)} → ${raw} (không có neo #${hash})`);
  }
}
// Mọi bài trong content/lessons phải có trang đã build (Astro bỏ qua im lặng bài có frontmatter YAML hỏng).
const { parse: parseYaml } = await import('yaml');
const lessonDir = path.join(root, 'content/lessons');
const lessonFiles = (function w(d) { return readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? w(p) : p.endsWith('.md') ? [p] : []; }); })(lessonDir);
const routeOf = (fm) => ({ playbook: `management/${fm.code}`, kit: `teaching/${fm.id}`, tool: `lab/tools/${fm.code ?? fm.id}`, leadership: `leadership/${fm.id}`, session: `academy/lesson/${fm.id}` })[fm.kind];
for (const f of lessonFiles) {
  const m = readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const fm = m ? parseYaml(m[1]) : {};
  const page = path.join(dist, routeOf(fm) ?? '__none__', 'index.html');
  if (!existsSync(page)) errors.push(`${path.relative(root, f)} → không có trang build ${routeOf(fm)} (frontmatter có thể sai kiểu với schema)`);
}
if (errors.length) {
  console.error(`check-links: ${errors.length} liên kết hỏng\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`check-links OK: ${html.length} trang, ${checked} liên kết nội bộ`);
