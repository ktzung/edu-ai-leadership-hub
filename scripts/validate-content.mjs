// Kiểm tra chất lượng học liệu trước khi build (mục 03, 07, 12, 15, 18 Master Prompt V2).
// Schema kiểu dữ liệu do Astro (Zod) kiểm; script này kiểm phần Astro không làm:
//  - Bài học đủ 10 cấu phần theo đúng thứ tự, mỗi phần có nội dung thực chất.
//  - Playbook có 4 biến thể cấp học, SOP, phương án không AI, cảnh báo pháp lý, chỉ số hiệu quả, người duyệt.
//  - Lesson kit không sao chép nhau (độ trùng nội dung).
//  - Tham chiếu chéo tồn tại: prompt, tài nguyên, lab, văn bản pháp quy, buổi học.
//  - Không trích văn bản hết hiệu lực làm căn cứ.
//  - Tài nguyên tải về tồn tại và không rỗng.
//  - Biến trong prompt khai báo đầy đủ.
// Chạy: node scripts/validate-content.mjs  (exit 1 nếu có lỗi)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.relative(root, p);
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);

export const PARTS = [
  'Vấn đề thực',
  'Hiểu bản chất',
  'Quan sát trực quan',
  'Lựa chọn giải pháp',
  'Cầm tay chỉ việc',
  'Thực hành có hướng dẫn',
  'Kiểm tra sản phẩm',
  'Vận dụng sáng tạo',
  'Hướng dẫn lại',
  'Đánh giá',
];
const MIN_CHARS = { 'Vấn đề thực': 250, 'Hiểu bản chất': 250, 'Quan sát trực quan': 150, 'Lựa chọn giải pháp': 200, 'Cầm tay chỉ việc': 500, 'Thực hành có hướng dẫn': 200, 'Kiểm tra sản phẩm': 200, 'Vận dụng sáng tạo': 200, 'Hướng dẫn lại': 200, 'Đánh giá': 120 };

function walk(dir, ext) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const legal = readJson(path.join(root, 'content/legal/records.json'));
const legalById = new Map(legal.map((r) => [r.id, r]));
const labs = readJson(path.join(root, 'content/labs/labs.json'));
const labIds = new Set(labs.map((l) => l.id));
const promptFiles = walk(path.join(root, 'content/prompts'), '.json');
const prompts = promptFiles.map((p) => ({ file: p, data: readJson(p) }));
const promptIds = new Set(prompts.map((p) => p.data.id));
const resourceFiles = walk(path.join(root, 'content/resources'), '.json');
const resources = resourceFiles.map((p) => ({ file: p, data: readJson(p) }));
const resourceIds = new Set(resources.map((r) => r.data.id));
const sessionFiles = walk(path.join(root, 'content/sessions'), '.json');
const sessions = sessionFiles.map((p) => ({ file: p, data: readJson(p) }));
const sessionIds = new Set(sessions.map((s) => s.data.id));
const catalogById = new Map(readJson(path.join(root, 'content/teaching/catalog.json')).map((c) => [c.id, c]));
const tasksById = new Map(readJson(path.join(root, 'content/management/tasks.json')).map((t) => [t.id, t]));
const kitSlots = new Map();
const labComponents = new Set(readdirSync(path.join(root, 'src/components/labs')).filter((f) => /^L\d\d\.astro$/.test(f)).map((f) => f.slice(0, 3)));
const skillFiles = walk(path.join(root, 'content/skills'), '.json');
const skills = skillFiles.map((p) => ({ file: p, data: readJson(p) }));

function checkLegalRefs(file, refs = []) {
  for (const ref of refs) {
    const r = legalById.get(ref.id);
    if (!r) err(file, `legalRefs trỏ tới văn bản không có trong kho: ${ref.id}`);
    else if (r.status === 'expired') err(file, `trích văn bản hết hiệu lực làm căn cứ: ${r.number}`);
  }
}

// ----- Bài học -----
export function splitSections(body) {
  const re = /^## (\d+)\. (.+)$/gm;
  const heads = [...body.matchAll(re)];
  return heads.map((m, i) => ({
    n: Number(m[1]),
    title: m[2].trim(),
    text: body.slice(m.index + m[0].length, i + 1 < heads.length ? heads[i + 1].index : body.length),
  }));
}

const visibleLen = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[|#*`\-\[\]()>]/g, ' ').replace(/\s+/g, ' ').trim().length;

function shingles(text) {
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 5 <= words.length; i++) set.add(words.slice(i, i + 5).join(' '));
  return set;
}
function jaccard(a, b) {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter || 1);
}

const lessonFiles = walk(path.join(root, 'content/lessons'), '.md');
const lessonIds = new Set();
const lessonMeta = new Map();
const kits = [];
for (const file of lessonFiles) {
  const f = rel(file);
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) {
    err(f, 'thiếu frontmatter');
    continue;
  }
  const fm = parseYaml(m[1]);
  const body = m[2];
  if (lessonIds.has(fm.id)) err(f, `trùng id ${fm.id}`);
  lessonIds.add(fm.id);
  lessonMeta.set(fm.id, { kind: fm.kind, levels: fm.levels ?? [], sessionId: fm.sessionId, file: f });

  const secs = splitSections(body);
  const titles = secs.map((s) => s.title);
  if (secs.length !== 10 || PARTS.some((p, i) => titles[i] !== p || secs[i].n !== i + 1))
    err(f, `phải có đúng 10 mục "## 1. ${PARTS[0]}" … "## 10. ${PARTS[9]}" theo thứ tự; đang có: ${titles.join(' | ')}`);
  for (const s of secs) {
    const min = MIN_CHARS[s.title];
    if (min && visibleLen(s.text) < min) err(f, `mục "${s.title}" quá ngắn (${visibleLen(s.text)} < ${min} ký tự)`);
  }
  const sec = (t) => secs.find((s) => s.title === t)?.text ?? '';
  if (!/<figure[\s\S]*?(<svg[\s\S]*?<title|<img[^>]+alt=")[\s\S]*?<figcaption>/i.test(sec('Quan sát trực quan')))
    err(f, 'mục Quan sát trực quan cần ít nhất một hình có tiêu đề/alt và chú thích (<figure> … <figcaption>)');
  if (!/\*\*Bước \d|^\d+\. /m.test(sec('Cầm tay chỉ việc'))) err(f, 'mục Cầm tay chỉ việc cần các bước đánh số');
  if (!/(- \[ \]|\|.*\|)/.test(sec('Kiểm tra sản phẩm'))) err(f, 'mục Kiểm tra sản phẩm cần checklist hoặc bảng ca kiểm thử');
  if (!/\|.*(phút|Phút).*\|/.test(sec('Hướng dẫn lại'))) err(f, 'mục Hướng dẫn lại cần kịch bản có mốc phút');
  if (!fm.promptIds?.length && fm.kind !== 'tool') warnings.push(`${f}: chưa gắn prompt`);

  if (fm.kind === 'playbook') {
    for (const lv of ['Mầm non', 'Tiểu học', 'THCS', 'THPT']) if (!new RegExp(`^### ${lv}`, 'm').test(sec('Vận dụng sáng tạo'))) err(f, `playbook thiếu biến thể "### ${lv}" trong mục Vận dụng sáng tạo`);
    const need = [['SOP', /SOP/], ['phương án không AI', /không AI|Không AI/], ['cảnh báo pháp lý', /Cảnh báo pháp lý/], ['chỉ số hiệu quả', /Chỉ số hiệu quả/], ['người duyệt', /duyệt/i]];
    for (const [label, re] of need) if (!re.test(body)) err(f, `playbook thiếu ${label}`);
  }
  if (fm.kind === 'kit') {
    kits.push({ f, id: fm.id, sh: shingles(body) });
    const row = catalogById.get(fm.code);
    if (!row) err(f, `kit phải có code là mã hàng danh mục K01–K50, đang là ${fm.code}`);
    else {
      if (!fm.levels?.length || fm.levels.length !== 1 || fm.levels[0] !== row.level) err(f, `levels phải là [${row.level}] theo hàng ${row.id}`);
      if (!['co-ban', 'nang-cao'].includes(fm.proficiency)) err(f, 'kit dùng proficiency co-ban hoặc nang-cao');
      const key = `${fm.code}/${fm.proficiency}`;
      if (kitSlots.has(key)) err(f, `trùng kit ${key} với ${kitSlots.get(key)}`);
      kitSlots.set(key, f);
      for (const g of fm.grades ?? []) if (!row.grades.includes(String(g))) err(f, `lớp/độ tuổi "${g}" không thuộc hàng ${row.id} (${row.grades.join(', ')})`);
      if (!fm.grades?.length) err(f, 'kit phải ghi grades');
      if (!fm.subject || !fm.topic || !fm.pedagogicalProblem) err(f, 'kit phải có subject, topic, pedagogicalProblem');
    }
    for (const c of ['Context', 'Challenge', 'Concept', 'Conclusion']) if (!body.includes(c)) err(f, `kit thiếu bước 4C "${c}"`);
    if (!/yêu cầu cần đạt/i.test(body)) err(f, 'kit phải nêu yêu cầu cần đạt và nhắc GV đối chiếu chương trình');
    if (!/(không dùng màn hình|ngoại tuyến|bản in|bản giấy|offline)/i.test(body)) err(f, 'kit phải có phương án ngoại tuyến/bản in');
    if (!/storyboard/i.test(body)) err(f, 'kit phải có storyboard video (hoặc ghi lý do không cần)');
  }
  if (fm.kind === 'playbook' && !tasksById.has(fm.code)) err(f, `playbook code ${fm.code} không có trong M01–M20`);
  if (fm.kind === 'tool' && !/^T(0[1-9]|1[01])$/.test(fm.code ?? '')) err(f, 'hướng dẫn công cụ phải có code T01–T11');
  if (['playbook', 'tool'].includes(fm.kind)) {
    const key = `${fm.kind}/${fm.code}`;
    if (kitSlots.has(key)) err(f, `trùng ${key} với ${kitSlots.get(key)}`);
    kitSlots.set(key, f);
  }
  if (/\]\(\//.test(body)) err(f, 'không dùng liên kết tuyệt đối "/..." trong thân bài (hỏng khi build vào thư mục con); gắn qua labIds/promptIds/resourceIds');

  for (const id of fm.promptIds ?? []) if (!promptIds.has(id)) err(f, `promptIds không tồn tại: ${id}`);
  for (const id of fm.resourceIds ?? []) if (!resourceIds.has(id)) err(f, `resourceIds không tồn tại: ${id}`);
  for (const id of fm.labIds ?? []) if (!labIds.has(id)) err(f, `labIds không tồn tại: ${id}`);
  if (fm.sessionId && !sessionIds.has(fm.sessionId)) err(f, `sessionId không tồn tại: ${fm.sessionId}`);
  checkLegalRefs(f, fm.legalRefs);
  if (/Nghị định 13\/2023|NĐ 13\/2023/.test(body) && !/(hết hiệu lực|thay thế|thay NĐ)/.test(body)) err(f, 'nhắc NĐ 13/2023 mà không nói đã hết hiệu lực');
}

for (let i = 0; i < kits.length; i++)
  for (let j = i + 1; j < kits.length; j++) {
    const s = jaccard(kits[i].sh, kits[j].sh);
    if (s > 0.35) err(kits[i].f, `nội dung trùng ${(s * 100).toFixed(0)}% với ${kits[j].f} (kit phải khác nhau thực sự)`);
  }

// ----- Buổi học -----
for (const { file, data } of sessions) {
  const f = rel(file);
  const total = data.agenda.reduce((s, a) => s + a.minutes, 0);
  if (total !== 210) err(f, `tổng thời lượng ${total} phút, khung gốc là 210 phút (3 giờ 30)`);
  for (const id of data.labIds) if (!labIds.has(id)) err(f, `labIds không tồn tại: ${id}`);
  for (const id of data.lessonIds) if (!lessonIds.has(id)) err(f, `lessonIds không tồn tại: ${id}`);
  checkLegalRefs(f, data.legalRefs);
}

// ----- Prompt -----
for (const { file, data } of prompts) {
  const f = rel(file);
  const used = new Set([...data.template.matchAll(/\{\{([a-z_]+)\}\}/g)].map((m) => m[1]));
  const declared = new Set(data.variables.map((v) => v.name));
  for (const u of used) if (!declared.has(u)) err(f, `biến {{${u}}} chưa khai báo`);
  for (const d of declared) if (!used.has(d)) err(f, `biến ${d} khai báo nhưng không dùng`);
  if (!/không phải kết quả gọi mô hình|minh họa/i.test(data.sampleOutput)) err(f, 'sampleOutput phải ghi rõ là đầu ra minh họa, không phải kết quả gọi mô hình');
}

// ----- Tài nguyên -----
for (const { file, data } of resources) {
  const f = rel(file);
  const p = path.join(root, 'public', data.localPath);
  if (!existsSync(p)) err(f, `tệp tải về không tồn tại: public/${data.localPath}`);
  else if (statSync(p).size < 50) err(f, `tệp tải về gần như rỗng: public/${data.localPath}`);
}

// ----- Lab -----
for (const l of labs) {
  for (const s of l.sessionIds) if (!sessionIds.has(s)) err('content/labs/labs.json', `${l.id} trỏ buổi không tồn tại ${s}`);
  for (const d of l.datasetIds ?? []) if (!resourceIds.has(d)) err('content/labs/labs.json', `${l.id} trỏ dữ liệu không tồn tại ${d}`);
  if (labComponents.has(l.id) !== (l.status === 'ready')) warnings.push(`labs.json: ${l.id} status=${l.status} nhưng component ${labComponents.has(l.id) ? 'đã' : 'chưa'} có`);
}

// ----- Skill -----
const promptOrLesson = new Set([...promptIds, ...lessonIds, ...tasksById.keys()]);
for (const { file, data } of skills) {
  const f = rel(file);
  const names = data.tests.map((t) => t.name.toLowerCase()).join(' | ');
  for (const need of ['bình thường', 'thiếu', 'nguồn', 'quyền']) if (!names.includes(need)) err(f, `bộ test Skill cần ca "${need}" (bình thường, thiếu dữ liệu, nguồn sai, yêu cầu trái quyền)`);
  for (const r of data.related ?? []) if (!promptOrLesson.has(r) && !/^L\d\d$/.test(r)) err(f, `related không tồn tại: ${r}`);
}
// Prompt phủ nghiệp vụ
for (const { file, data } of prompts) for (const r of data.related) if (!promptOrLesson.has(r) && !/^L\d\d$/.test(r) && !sessionIds.has(r)) err(rel(file), `related không tồn tại: ${r}`);

// ----- Quy tắc pháp lý chung cho văn bản tự do (mẫu, bài tập) -----
function checkLegalText(f, text) {
  if (/Nghị định 13\/2023|NĐ 13\/2023/.test(text) && !/(hết hiệu lực|thay thế|thay NĐ)/.test(text)) err(f, 'nhắc NĐ 13/2023 mà không nói đã hết hiệu lực');
  if (/QĐ 1904|1904\/QĐ/.test(text) && !/không phải/.test(text)) err(f, 'QĐ 1904/QĐ-BGDĐT là quy định kỹ thuật dữ liệu, không dùng làm chuẩn CĐS mầm non (mầm non: QĐ 3276/2024)');
  if (/(TT|Thông tư) ?18/.test(text) && /\d+\s*[–-]\s*\d+\s*%/.test(text) && /(Nhóm|nhóm) [123]/.test(text)) err(f, 'TT 18/2026 không quy định tỉ lệ phân nhóm GV; bỏ các tỉ lệ % gán cho nhóm');
  if (/\b0\d{9}\b|\b\d{12}\b/.test(text)) err(f, 'có dãy số giống SĐT/CCCD; dùng dữ liệu giả không có dạng số thật');
  for (const m of text.matchAll(/[\w.+-]+@([\w-]+\.)+[a-z]{2,}/gi)) if (!/example|minhhoa|demo/i.test(m[0])) err(f, `email thật hoặc giống thật: ${m[0]}; dùng tên miền example`);
}
const tt18 = readJson(path.join(root, 'content/legal/tt18-khung.json'));
const tt18Codes = new Set(tt18.domains.flatMap((d) => d.competencies.map((c) => c.code)));
const skillIds = new Set(skills.map((s) => s.data.id));
const LV = { MN: 'mn', TH: 'th', THCS: 'thcs', THPT: 'thpt' };

// ----- Kho sản phẩm mẫu -----
const SAMPLE_PARTS = ['Bối cảnh', 'Sản phẩm mẫu', 'Vì sao mẫu này đạt', 'Điều chỉnh cho trường của bạn'];
const SAMPLE_MIN = { 'Bối cảnh': 200, 'Sản phẩm mẫu': 1200, 'Vì sao mẫu này đạt': 200, 'Điều chỉnh cho trường của bạn': 150 };
const sampleDir = path.join(root, 'content/samples');
const sampleFiles = existsSync(sampleDir) ? walk(sampleDir, '.md') : [];
const samplesByLesson = new Map();
const sampleIds = new Set();
for (const file of sampleFiles) {
  const f = rel(file);
  const m = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { err(f, 'thiếu frontmatter'); continue; }
  let fm;
  try { fm = parseYaml(m[1]); } catch (e) { err(f, `YAML lỗi: ${e.message.split('\n')[0]}`); continue; }
  const body = m[2];
  const [dirName, base] = [path.basename(path.dirname(file)), path.basename(file, '.md')];
  const lv = LV[fm.level];
  if (fm.lessonId !== dirName) err(f, `lessonId (${fm.lessonId}) phải trùng tên thư mục ${dirName}`);
  if (lv !== base) err(f, `level ${fm.level} phải trùng tên tệp ${base}.md`);
  if (fm.id !== `smp-${fm.lessonId}--${lv}`) err(f, `id phải là smp-${fm.lessonId}--${lv}`);
  if (sampleIds.has(fm.id)) err(f, `trùng id ${fm.id}`);
  sampleIds.add(fm.id);
  const lesson = lessonMeta.get(fm.lessonId);
  if (!lesson) err(f, `lessonId không tồn tại: ${fm.lessonId}`);
  else {
    if (!lesson.levels.includes(fm.level)) err(f, `bài ${fm.lessonId} không dành cho cấp ${fm.level}`);
    if (lesson.sessionId && !(fm.sessionIds ?? []).includes(lesson.sessionId)) err(f, `sessionIds phải có ${lesson.sessionId} (buổi của bài)`);
  }
  for (const s of fm.sessionIds ?? []) if (!sessionIds.has(s)) err(f, `sessionIds không tồn tại: ${s}`);
  checkLegalRefs(f, fm.legalRefs);
  const secs = splitSections(body);
  const titles = secs.map((s) => s.title);
  if (titles.join('|') !== SAMPLE_PARTS.join('|')) err(f, `phải có đúng 4 mục "## ${SAMPLE_PARTS.join('", "## ')}" theo thứ tự; đang có: ${titles.join(' | ')}`);
  for (const s of secs) if (SAMPLE_MIN[s.title] && visibleLen(s.text) < SAMPLE_MIN[s.title]) err(f, `mục "${s.title}" quá ngắn (${visibleLen(s.text)} < ${SAMPLE_MIN[s.title]} ký tự)`);
  if (!/(hư cấu|giả lập)/i.test(body + fm.school)) err(f, 'phải ghi rõ trường/dữ liệu hư cấu hoặc giả lập');
  if ((fm.aiLevel ?? 0) > 0 && !/không phải kết quả gọi mô hình/.test(body)) err(f, 'mẫu có dùng AI phải ghi "(… không phải kết quả gọi mô hình)" ở phần đầu ra AI');
  if (/\]\(\//.test(body)) err(f, 'không dùng liên kết tuyệt đối "/..." trong thân mẫu');
  checkLegalText(f, body);
  const product = secs.find((s) => s.title === 'Sản phẩm mẫu')?.text ?? '';
  if (!samplesByLesson.has(fm.lessonId)) samplesByLesson.set(fm.lessonId, []);
  samplesByLesson.get(fm.lessonId).push({ f, level: fm.level, sh: shingles(product) });
}
for (const [id, list] of samplesByLesson) {
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) {
      const s = jaccard(list[i].sh, list[j].sh);
      if (s > 0.5) err(list[i].f, `sản phẩm mẫu trùng ${(s * 100).toFixed(0)}% với ${list[j].f}; mỗi cấp học phải có sản phẩm riêng`);
    }
}
// Độ phủ: bài buổi học, playbook, công cụ, lãnh đạo cần mẫu cho mọi cấp của bài.
const missingSamples = [];
for (const [id, l] of lessonMeta) {
  if (!['session', 'playbook', 'tool', 'leadership'].includes(l.kind)) continue;
  const have = new Set((samplesByLesson.get(id) ?? []).map((s) => s.level));
  for (const lvName of l.levels) if (!have.has(lvName)) missingSamples.push(`${id}/${LV[lvName]}`);
}
if (missingSamples.length) (process.argv.includes('--require-samples') ? (m) => err('content/samples', m) : (m) => warnings.push(m))(`còn thiếu ${missingSamples.length} sản phẩm mẫu theo cấp: ${missingSamples.slice(0, 12).join(', ')}${missingSamples.length > 12 ? ', …' : ''}`);

// ----- Bài tập 5 mức độ AI theo buổi -----
const practiceDir = path.join(root, 'content/practice');
const practiceFiles = existsSync(practiceDir) ? walk(practiceDir, '.json') : [];
for (const file of practiceFiles) {
  const f = rel(file);
  let data;
  try { data = readJson(file); } catch (e) { err(f, `JSON lỗi: ${e.message}`); continue; }
  if (path.basename(file, '.json') !== data.sessionId) err(f, `tên tệp phải là ${data.sessionId}.json`);
  if (!sessionIds.has(data.sessionId)) err(f, `sessionId không tồn tại: ${data.sessionId}`);
  checkLegalRefs(f, data.legalRefs);
  (data.levels ?? []).forEach((lv, i) => {
    const at = `${f} mức ${lv.level}`;
    if (lv.level !== i + 1) err(f, `mức thứ ${i + 1} phải có level ${i + 1}`);
    const used = new Set([...lv.templateBody.matchAll(/\{\{([a-z_]+)\}\}/g)].map((m) => m[1]));
    const declared = new Set(lv.params.map((p) => p.key));
    for (const k of used) if (!declared.has(k)) err(at, `biến {{${k}}} chưa khai báo trong params`);
    for (const k of declared) if (!used.has(k)) err(at, `tham số ${k} khai báo nhưng không dùng trong templateBody`);
    for (const [cap, v] of Object.entries(lv.variants ?? {})) for (const k of Object.keys(v.params ?? {})) if (!declared.has(k)) err(at, `biến thể ${cap} đặt tham số lạ: ${k}`);
    const ctx = Object.values(lv.variants ?? {}).map((v) => v.context);
    if (new Set(ctx).size !== ctx.length) err(at, 'ngữ cảnh 4 cấp học phải khác nhau');
    for (const id of lv.linked?.labIds ?? []) if (!labIds.has(id)) err(at, `labIds không tồn tại: ${id}`);
    for (const id of lv.linked?.promptIds ?? []) if (!promptIds.has(id)) err(at, `promptIds không tồn tại: ${id}`);
    for (const id of lv.linked?.skillIds ?? []) if (!skillIds.has(id)) err(at, `skillIds không tồn tại: ${id}`);
    for (const c of lv.linked?.tt18 ?? []) if (!tt18Codes.has(c)) err(at, `năng lực TT 18 không tồn tại: ${c}`);
    checkLegalText(at, [lv.task, lv.templateBody, lv.verify, ...lv.steps, ...ctx].join('\n'));
  });
}

// --only <tiền tố đường dẫn> (lặp được): chỉ báo lỗi của file mình đang làm, khi nhiều người viết song song.
const only = process.argv.flatMap((a, i, arr) => (a === '--only' ? [arr[i + 1]] : []));
if (only.length) {
  const keep = (e) => only.some((p) => e.startsWith(p));
  errors.splice(0, errors.length, ...errors.filter(keep));
  warnings.splice(0, warnings.length, ...warnings.filter(keep));
}
if (warnings.length) console.warn('Cảnh báo:\n  ' + warnings.join('\n  '));
if (errors.length) {
  console.error(`validate-content: ${errors.length} lỗi\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`validate-content OK: ${lessonFiles.length} bài, ${sessions.length} buổi, ${prompts.length} prompt, ${resources.length} tài nguyên, ${labs.length} lab, ${legal.length} văn bản`);
