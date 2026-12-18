import { LEVEL_DEFAULTS, STAGE_LEVEL_PARAMS } from './agentProject';
import type { LevelKey } from './schoolSystems';

/** Mã phía trình duyệt cho khu Dự án tác tử AI: lưu thông tin chung, thay tham số, sao chép, theo dõi nghiệm thu. */
const STORE = 'agent-project-v1';
const LEVEL_TEXT: Record<string, string> = { MN: 'cấp Mầm non', TH: 'cấp Tiểu học', THCS: 'cấp THCS', THPT: 'cấp THPT' };
const KNOWN_DEFAULTS = new Set(Object.values(LEVEL_DEFAULTS).flatMap((d) => [d.ten_truong, d.khau_hieu, d.mau_chu_dao]));

type Saved = { level?: string; globals?: Record<string, string>; checks?: Record<string, number[]> };

export function loadState(): Saved {
  try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { return {}; }
}
function saveState(s: Saved) {
  try { localStorage.setItem(STORE, JSON.stringify(s)); } catch { /* bộ nhớ bị chặn */ }
}

export async function copyText(btn: HTMLButtonElement, text: string) {
  const old = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Đã sao chép'; }
  catch { btn.textContent = 'Hãy bôi đen và nhấn Ctrl+C'; }
  setTimeout(() => { btn.textContent = old; }, 1800);
}

/** Gắn ô thông tin chung; gọi onChange mỗi khi thay đổi. */
export function bindSettings(onChange: () => void) {
  const state = loadState();
  const level = document.querySelector<HTMLSelectElement>('[data-proj-level]');
  const globals = Array.from(document.querySelectorAll<HTMLInputElement>('[data-proj-global]'));
  if (level && state.level) level.value = state.level;
  globals.forEach((g) => { const v = state.globals?.[g.dataset.projGlobal || '']; if (v) g.value = v; });
  const notifySync = (lv: string) => window.dispatchEvent(new CustomEvent('proj-level-sync', { detail: lv }));
  notifySync(level?.value || 'THCS');
  const persist = (fromLevelChange = false) => {
    const lv = (level?.value || 'THCS') as LevelKey;
    if (fromLevelChange && LEVEL_DEFAULTS[lv]) {
      const def = LEVEL_DEFAULTS[lv] as Record<string, string>;
      globals.forEach((g) => {
        const k = g.dataset.projGlobal || '';
        if (def[k] && (KNOWN_DEFAULTS.has(g.value.trim()) || !g.value.trim())) g.value = def[k];
      });
    }
    const s = loadState();
    s.level = lv;
    s.globals = Object.fromEntries(globals.map((g) => [g.dataset.projGlobal || '', g.value]));
    saveState(s);
    notifySync(lv);
    onChange();
  };
  level?.addEventListener('change', () => persist(true));
  globals.forEach((g) => g.addEventListener('input', () => persist(false)));
  return {
    level: () => level?.value || 'THCS',
    fill: (raw: string, extra: Record<string, string>, levelNotes: Record<string, string>) => {
      let out = raw;
      for (const [k, v] of Object.entries(extra)) out = out.split(`{{${k}}}`).join(v);
      globals.forEach((g) => { out = out.split(`{{${g.dataset.projGlobal}}}`).join(g.value.trim() || `[${g.dataset.projGlobal}]`); });
      const lv = level?.value || 'THCS';
      return out.split('{{cap_hoc}}').join(LEVEL_TEXT[lv] || lv).split('{{yeu_cau_cap_hoc}}').join(`- ${levelNotes[lv] || ''}`);
    },
  };
}

export function applyStageLevelDefaults(stageId: string, lv: string, inputs: HTMLInputElement[]) {
  const allByStage = STAGE_LEVEL_PARAMS[stageId];
  const target = allByStage?.[lv as LevelKey];
  inputs.forEach((inp) => {
    const k = inp.dataset.stageParam || '';
    const known = new Set<string>([inp.defaultValue]);
    if (allByStage) Object.values(allByStage).forEach((m) => { if (m?.[k]) known.add(m[k]); });
    if (known.has(inp.value.trim()) || !inp.value.trim()) {
      inp.value = target?.[k] ?? inp.defaultValue;
    }
  });
}

export function getChecks(stageId: string): number[] { return loadState().checks?.[stageId] ?? []; }
export function setChecks(stageId: string, idx: number[]) {
  const s = loadState();
  s.checks = { ...(s.checks || {}), [stageId]: idx };
  saveState(s);
}
