/**
 * Lưu tiến độ, ghi chú, đánh dấu và hồ sơ người học trong trình duyệt (chế độ tự học, mục 14).
 * Không gửi dữ liệu đi đâu. Có xuất/nhập JSON kiểm tra cấu trúc và xóa toàn bộ.
 */
export const SCHEMA = 'edu-ai-hub/v1';
const KEY = 'edu-ai-hub:v1';

export interface Profile {
  level?: 'MN' | 'TH' | 'THCS' | 'THPT';
  role?: string;
  proficiency?: 'co-ban' | 'thanh-thao' | 'nang-cao';
  goal?: string;
  minutes?: number;
  skipped?: boolean;
}

export interface Store {
  schema: typeof SCHEMA;
  profile: Profile;
  progress: Record<string, { done: boolean; at: string }>;
  notes: Record<string, string>;
  bookmarks: string[];
  evidence: Record<string, { links: string[]; checklist: Record<string, boolean>; note: string; at: string }>;
  labs: Record<string, unknown>;
}

export function emptyStore(): Store {
  return { schema: SCHEMA, profile: {}, progress: {}, notes: {}, bookmarks: [], evidence: {}, labs: {} };
}

export interface StorageLike {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

function backend(): StorageLike | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function load(store: StorageLike | null = backend()): Store {
  if (!store) return emptyStore();
  const raw = store.getItem(KEY);
  if (!raw) return emptyStore();
  const parsed = parseStore(raw);
  return parsed.ok ? parsed.value : emptyStore();
}

export function save(data: Store, store: StorageLike | null = backend()): void {
  store?.setItem(KEY, JSON.stringify(data));
}

export function update(fn: (s: Store) => void, store: StorageLike | null = backend()): Store {
  const s = load(store);
  fn(s);
  save(s, store);
  return s;
}

export function clearAll(store: StorageLike | null = backend()): void {
  store?.removeItem(KEY);
}

export function exportJson(s: Store): string {
  return JSON.stringify({ ...s, exportedAt: new Date().toISOString() }, null, 2);
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Kiểm tra cấu trúc khi nhập tệp; từ chối tệp sai schema thay vì ghi đè dữ liệu hiện có. */
export function parseStore(raw: string): Result<Store> {
  let v: unknown;
  try {
    v = JSON.parse(raw);
  } catch {
    return { ok: false, error: 'Tệp không phải JSON hợp lệ.' };
  }
  if (!isObj(v)) return { ok: false, error: 'Tệp không đúng cấu trúc.' };
  if (v.schema !== SCHEMA) return { ok: false, error: `Tệp không phải bản sao lưu của Hub (cần schema "${SCHEMA}").` };
  const out = emptyStore();
  if (isObj(v.profile)) out.profile = v.profile as Profile;
  if (isObj(v.progress)) {
    for (const [k, p] of Object.entries(v.progress)) {
      if (isObj(p) && typeof p.done === 'boolean' && typeof p.at === 'string') out.progress[k] = { done: p.done, at: p.at };
      else return { ok: false, error: `Tiến độ của "${k}" không hợp lệ.` };
    }
  }
  if (isObj(v.notes)) {
    for (const [k, n] of Object.entries(v.notes)) {
      if (typeof n !== 'string') return { ok: false, error: `Ghi chú của "${k}" không hợp lệ.` };
      out.notes[k] = n;
    }
  }
  if (Array.isArray(v.bookmarks)) {
    if (!v.bookmarks.every((b) => typeof b === 'string')) return { ok: false, error: 'Danh sách đánh dấu không hợp lệ.' };
    out.bookmarks = v.bookmarks as string[];
  }
  if (isObj(v.evidence)) out.evidence = v.evidence as Store['evidence'];
  if (isObj(v.labs)) out.labs = v.labs;
  return { ok: true, value: out };
}
