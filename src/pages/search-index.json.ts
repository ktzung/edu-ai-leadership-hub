import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { SearchDoc } from '../lib/search';
import { u, lessonPath } from '../lib/url';
import { isLabReady } from '../lib/labsReady';
import { RACI_MATRICES, ADKAR_CASES, KOTTER_PLANS } from '../lib/handbooksData';
import catalog49 from '../../content/apps/catalog49.json';
import { SYSTEMS, DOMAINS } from '../lib/schoolSystems';
import { STAGES } from '../lib/agentProject';

/** Chỉ mục tìm kiếm tĩnh, sinh khi build. Không chứa dữ liệu người dùng. */
export const GET: APIRoute = async () => {
  const docs: SearchDoc[] = [];
  const strip = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/[#*|`>-]/g, ' ').replace(/\s+/g, ' ').slice(0, 4000);

  for (const s of await getCollection('sessions')) {
    const d = s.data;
    docs.push({ id: d.id.toUpperCase(), type: 'session', title: `Buổi ${d.order}: ${d.title}`, url: u(`/academy/session/${d.id}`), summary: d.focus, tags: [d.module, d.portfolioId, d.product], levels: [], text: d.objectives.join(' ') + ' ' + Object.values(d.variants).map((v) => v.task).join(' ') });
  }
  for (const l of await getCollection('lessons')) {
    const d = l.data;
    docs.push({ id: d.code ?? d.id, type: d.kind, title: d.title, url: u(lessonPath(d)), summary: d.summary, tags: d.keywords, levels: d.levels, text: strip(l.body ?? '') });
  }
  const lessons = await getCollection('lessons');
  for (const t of await getCollection('tasks')) {
    if (lessons.some((l) => l.data.code === t.data.id)) continue;
    docs.push({ id: t.data.id, type: 'task', title: `${t.data.id} ${t.data.name}`, url: u(`/management#${t.data.id}`), summary: `${t.data.problem} → ${t.data.output}`, tags: t.data.keywords, levels: [], text: '' });
  }
  for (const p of await getCollection('prompts')) {
    docs.push({ id: p.data.id, type: 'prompt', title: p.data.title, url: u(`/prompts#${p.data.id}`), summary: p.data.problem, tags: p.data.related, levels: p.data.levels, text: p.data.template });
  }
  for (const r of await getCollection('resources')) {
    docs.push({ id: r.data.id, type: 'resource', title: r.data.title, url: u(`/resources#${r.data.id}`), summary: r.data.description, tags: [r.data.type, r.data.format], levels: r.data.levels, text: '' });
  }
  for (const l of await getCollection('labs')) {
    docs.push({ id: l.data.id, type: 'lab', title: `${l.data.id} ${l.data.title}`, url: u(isLabReady(l.data.id) ? `/lab/${l.data.id}` : `/lab#${l.data.id}`), summary: l.data.purpose, tags: [isLabReady(l.data.id) ? 'chạy được' : 'đang xây dựng'], levels: [], text: l.data.instructions.join(' ') });
  }
  for (const g of await getCollection('legal')) {
    docs.push({ id: g.data.number, type: 'legal', title: `${g.data.number} – ${g.data.title}`, url: u(`/legal#${g.data.id}`), summary: g.data.scope, tags: [g.data.status], levels: [], text: g.data.articleRefs.join(' ') + ' ' + g.data.notes });
  }
  for (const k of await getCollection('catalog')) {
    docs.push({ id: k.data.id, type: 'catalog', title: `${k.data.level} ${k.data.subject}`, url: u(`/teaching?row=${k.data.id}`), summary: `${k.data.exampleBasic}; ${k.data.exampleAdvanced}`, tags: k.data.grades, levels: [k.data.level], text: '' });
  }
  for (const g of await getCollection('glossary')) {
    docs.push({ id: g.data.id, type: 'glossary', title: `${g.data.term}${g.data.en ? ` (${g.data.en})` : ''}`, url: u(`/resources/glossary#${g.data.id}`), summary: g.data.definition, tags: [], levels: [], text: g.data.example ?? '' });
  }
  for (const app of catalog49) {
    docs.push({
      id: app.code,
      type: 'resource',
      title: `${app.code} – ${app.name}`,
      url: u(app.href ?? `/apps#${app.code}`),
      summary: `${app.description} (Ngày ${app.day}, Mục ${app.section}, ${app.sp.join(', ')})`,
      tags: [app.priorityLabel, app.status === 'ready' ? 'Sẵn sàng' : 'Kế hoạch', ...app.sp],
      levels: ['MN', 'TH', 'THCS', 'THPT'],
      text: `${app.code} ${app.name} ${app.description}`,
    });
  }
  for (const m of RACI_MATRICES) {
    docs.push({ id: m.id.toUpperCase(), type: 'resource', title: `Ma trận RACI: ${m.title}`, url: u('/handbooks/raci'), summary: `${m.domain} · ${m.legalRef}`, tags: ['RACI', 'sổ tay', m.domain], levels: [m.level], text: m.rows.map((r) => r.step).join(' ') + ' ' + m.note });
  }
  for (const st of STAGES) {
    docs.push({ id: `CHANG-${st.order}`, type: 'lab', title: `Dự án tác tử AI · Chặng ${st.order}: ${st.title}`, url: u(`/project/${st.id}`), summary: st.goal, tags: ['tác tử AI', 'AI Studio', ...(st.portfolio ? [st.portfolio] : [])], levels: [], text: st.modules.join(' ') + ' ' + st.steps.map((x) => x.title).join(' ') });
  }
  for (const s of SYSTEMS) {
    docs.push({ id: s.id, type: 'resource', title: `Hệ thống số: ${s.name}`, url: u(`/systems#${s.id}`), summary: `${s.purpose} (${DOMAINS[s.domain].label}, giai đoạn ${s.wave})`, tags: ['hệ thống số', 'câu lệnh tổng', DOMAINS[s.domain].label], levels: [...s.levels], text: s.mvp.join(' ') + ' ' + s.goals.join(' ') });
  }
  docs.push({ id: 'RACI', type: 'resource', title: 'Cẩm nang ma trận RACI toàn trường', url: u('/cam-nang-raci/'), summary: 'Sổ tay RACI cho bốn cấp: 14 chương tra theo vai trò, công việc và minh chứng bàn giao.', tags: ['RACI', 'phân công', 'sổ tay', 'cẩm nang', 'ma trận trách nhiệm'], levels: ['MN', 'TH', 'THCS', 'THPT'], text: 'sổ tay RACI ma trận trách nhiệm ma trận phân công ai chịu trách nhiệm nhân sự dạy thay điểm danh đầu tiết mua sắm văn thư' });
  docs.push({ id: 'RACI-16-MAU', type: 'resource', title: '16 ma trận minh họa RACI', url: u('/handbooks/raci'), summary: 'Kho ví dụ và khung tự lập, khác với cẩm nang trách nhiệm toàn trường.', tags: ['RACI', 'phân công', 'mẫu'], levels: ['MN', 'TH', 'THCS', 'THPT'], text: 'ma trận RACI mẫu' });
  docs.push({ id: 'SO-TAY-ADKAR', type: 'resource', title: 'Sổ tay Mô hình ADKAR (dùng độc lập cho cá nhân)', url: u('/handbooks/adkar'), summary: 'Phiếu chẩn đoán 5 bậc, 4 kịch bản đối thoại 1-1 và kế hoạch đồng hành 7 ngày cho 4 cấp học.', tags: ['ADKAR', 'dẫn dắt thay đổi', 'sổ tay'], levels: ['MN', 'TH', 'THCS', 'THPT'], text: ADKAR_CASES.map((c) => c.title + ' ' + c.context).join(' ') });
  docs.push({ id: 'SO-TAY-KOTTER', type: 'resource', title: 'Sổ tay Mô hình Kotter 8 bước (dùng độc lập cho toàn trường)', url: u('/handbooks/kotter'), summary: 'Khung 3 giai đoạn – 8 bước, 4 kế hoạch toàn trường 30–60–90 ngày và 12 thắng lợi ngắn hạn.', tags: ['Kotter', 'dẫn dắt thay đổi', 'sổ tay'], levels: ['MN', 'TH', 'THCS', 'THPT'], text: KOTTER_PLANS.map((k) => k.initiative + ' ' + k.quickWins.join(' ')).join(' ') });
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
