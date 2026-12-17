// Sinh 16 gói "full" (4 cấp × M1, M2, M3, Workshop) từ 8 buổi gốc. Idempotent: chạy lại ghi đè đúng các file *--full-v1.json.
// Không đụng gói condensed (biên soạn tay). Mapping buổi → module lấy từ content/curriculum/modules.json (B1→M1, B2–4→M2, B5–7→M3, B8→Workshop).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (p) => JSON.parse(readFileSync(path.join(root, p), 'utf8'));
const modules = read('content/curriculum/modules.json');
const sessions = Object.fromEntries(['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'].map((id) => [id, read(`content/sessions/${id}.json`)]));
const LEVEL = { mn: 'MN', th: 'TH', thcs: 'THCS', thpt: 'THPT' };
const LEVEL_NAME = { mn: 'Mầm non', th: 'Tiểu học', thcs: 'THCS', thpt: 'THPT' };
const KIND = { lecture: 'concept', practice: 'practice', discussion: 'discussion', break: 'break', survey: 'diagnostic', presentation: 'assessment' };

// Bài buổi gốc (kind session) theo sessionId
const lessonDir = path.join(root, 'content/lessons/sessions');
const sessionLesson = {};
for (const f of readdirSync(lessonDir)) {
  const m = readFileSync(path.join(lessonDir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const fm = parseYaml(m[1]);
  sessionLesson[fm.sessionId] = fm.id;
}

const outDir = path.join(root, 'content/curriculum/bundles');
mkdirSync(outDir, { recursive: true });
let n = 0;
for (const level of Object.keys(LEVEL)) {
  for (const mod of modules) {
    const id = `${level}--${mod.id}--full-v1`;
    const slots = mod.sessionIds.map((sid) => {
      const s = sessions[sid];
      return {
        id: sid,
        label: `Buổi ${s.order} · Ngày ${s.day} ${s.slot === 'sang' ? 'sáng' : 'chiều'} (${s.timeRange})`,
        durationMinutes: s.agenda.reduce((t, a) => t + a.minutes, 0),
        blocks: s.agenda.map((a, i) => ({
          id: `${sid}-${i + 1}`,
          kind: KIND[a.kind] ?? 'concept',
          minutes: a.minutes,
          title: a.title,
          lessonIds: a.kind === 'break' ? [] : [sessionLesson[sid]].filter(Boolean),
          labIds: a.kind === 'practice' ? s.labIds : [],
          promptIds: [],
          resourceIds: [],
          activity: a.kind === 'break' ? '' : (a.kind === 'practice' ? s.variants[LEVEL[level]].task : a.learner.join(' ')),
          script: a.trainer.join(' '),
          evidence: a.kind === 'practice' ? [s.portfolioId] : [],
          deckSlideIds: [],
        })),
      };
    });
    const bundle = {
      id,
      level,
      moduleId: mod.id,
      profile: 'modular',
      scope: 'full',
      sourceSessionIds: mod.sessionIds,
      title: `${LEVEL_NAME[level]} · ${mod.officialLabel}: ${mod.title}`,
      summary: `Gói đầy đủ ${mod.sessionIds.length} buổi gốc (${mod.sessionIds.map((x) => x.toUpperCase()).join(', ')}) cho ${LEVEL_NAME[level]}, giữ nguyên giờ và hoạt động của kịch bản; bài tập, tình huống và dữ liệu theo cấp ${LEVEL_NAME[level]}.`,
      bridgeMinutes: mod.id === 'm1' ? 0 : 15,
      slots,
      linkedProducts: mod.productIds.map((p) => ({ productId: p, scope: 'full', label: `${p} đầy đủ theo tiêu chí V2` })),
      coverage: mod.sessionIds.map((sid) => ({ originalSessionId: sid, state: 'covered', lessonIds: [sessionLesson[sid]].filter(Boolean) })),
      caseLessonId: `case-${level}-${mod.id}`,
      deckId: id,
      version: '1.0.0',
      updatedAt: '2026-12-17',
      reviewStatus: 'review',
    };
    writeFileSync(path.join(outDir, `${id}.json`), JSON.stringify(bundle, null, 2) + '\n');
    n++;
  }
}
console.log(`Đã sinh ${n} gói full`);
