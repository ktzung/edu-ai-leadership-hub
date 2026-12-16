import { fold, tokens } from './normalize';

export interface SearchDoc {
  id: string;
  type: string;
  title: string;
  url: string;
  summary: string;
  tags: string[];
  levels: string[];
  text: string;
}

export interface IndexedDoc extends SearchDoc {
  _title: string;
  _all: string;
}

export function indexDocs(docs: SearchDoc[]): IndexedDoc[] {
  return docs.map((d) => ({
    ...d,
    _title: fold(`${d.id} ${d.title}`),
    _all: fold(`${d.id} ${d.title} ${d.tags.join(' ')} ${d.summary} ${d.text}`),
  }));
}

export interface SearchOptions {
  type?: string;
  level?: string;
  limit?: number;
}

/**
 * Mọi từ trong câu tìm phải xuất hiện (khớp đầu từ hoặc chuỗi con dài ≥ 3) trong tài liệu.
 * Điểm: khớp cả cụm trong tiêu đề > từ trong tiêu đề > từ trong nội dung.
 */
export function search(index: IndexedDoc[], query: string, opts: SearchOptions = {}) {
  const q = tokens(query);
  const phrase = fold(query);
  if (q.length === 0) return [];
  const results: { doc: IndexedDoc; score: number }[] = [];
  for (const doc of index) {
    if (opts.type && doc.type !== opts.type) continue;
    if (opts.level && doc.levels.length && !doc.levels.includes(opts.level)) continue;
    let score = 0;
    let ok = true;
    for (const t of q) {
      const inTitle = hasToken(doc._title, t);
      const inAll = inTitle || hasToken(doc._all, t);
      if (!inAll) {
        ok = false;
        break;
      }
      score += inTitle ? 5 : 1;
    }
    if (!ok) continue;
    if (doc._title.includes(phrase)) score += 10;
    else if (doc._all.includes(phrase)) score += 3;
    results.push({ doc, score });
  }
  results.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'vi'));
  return results.slice(0, opts.limit ?? 50);
}

function hasToken(haystack: string, token: string): boolean {
  if (token.length >= 3) return haystack.includes(token);
  return new RegExp(`(^|[\\s/._-])${escapeRe(token)}`).test(haystack);
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
