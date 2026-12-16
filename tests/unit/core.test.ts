import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fold, tokens } from '../../src/lib/normalize';
import { indexDocs, search, type SearchDoc } from '../../src/lib/search';
import { finalScore, productScore, P7_CRITERIA } from '../../src/lib/rubric';
import { detectPii, gate } from '../../src/lib/pii';
import { SAMPLE, SAMPLE_TEAMS, SAMPLE_WEEK, draftReport, pct, summarize, toCsv, validateSubmission } from '../../src/lib/weeklyReport';
import { emptyStore, exportJson, load, parseStore, save, type StorageLike } from '../../src/lib/storage';
import { findByNumber, warningFor, type LegalLike } from '../../src/lib/legal';

describe('normalize – tìm có/không dấu', () => {
  it('bỏ dấu, đ thành d', () => {
    expect(fold('Báo cáo tuần ĐỦ – SẠCH')).toBe('bao cao tuan du sach');
    expect(tokens('Nghị định 13/2023')).toEqual(['nghi', 'dinh', '13', '2023']);
  });
});

describe('search', () => {
  const docs: SearchDoc[] = [
    { id: 'M04', type: 'playbook', title: 'Báo cáo tuần không nhập lại', url: '/management/M04/', summary: 'Tổng hợp 5 tổ', tags: ['báo cáo tuần lặp'], levels: ['TH'], text: '' },
    { id: 'M14', type: 'playbook', title: 'An ninh và phân quyền', url: '/management/M14/', summary: 'MFA', tags: [], levels: ['THPT'], text: 'sao lưu' },
  ];
  const idx = indexDocs(docs);
  it('tìm không dấu ra bài có dấu', () => {
    expect(search(idx, 'bao cao tuan')[0].doc.id).toBe('M04');
  });
  it('tìm có dấu', () => {
    expect(search(idx, 'giảm báo cáo tuần lặp').length).toBe(0); // "giảm" không có trong tài liệu → mọi từ phải khớp
    expect(search(idx, 'báo cáo tuần lặp')[0].doc.id).toBe('M04');
  });
  it('lọc theo cấp và loại; không kết quả trả mảng rỗng', () => {
    expect(search(idx, 'sao luu', { level: 'TH' })).toEqual([]);
    expect(search(idx, 'sao luu', { level: 'THPT' })[0].doc.id).toBe('M14');
    expect(search(idx, '')).toEqual([]);
  });
});

describe('rubric – mục 17', () => {
  it('80 và 90 cho 86', () => {
    expect(finalScore({ process: [80, 80, 80, 80, 80, 80], p7: 90 }).total).toBe(86);
  });
  it('chưa nộp không bị tính là 0', () => {
    const r = finalScore({ process: [80, null, 80, 80, 80, 80], p7: 90 });
    expect(r.total).toBeNull();
    expect(r.missing).toEqual(['P2']);
  });
  it('quy đổi mức 0–3 theo trọng số', () => {
    const rows = P7_CRITERIA.map((c) => ({ ...c, level: 3 as const }));
    expect(productScore(rows).score).toBe(100);
    const mixed = P7_CRITERIA.map((c, i) => ({ ...c, level: (i === 0 ? 0 : 2) as 0 | 2 }));
    // (0*20 + 2/3*(35+30+15)) = 53.3
    expect(productScore(mixed).score).toBe(53.3);
    expect(productScore([{ criterion: 'x', weight: 100, level: null }]).missing).toEqual(['x']);
  });
  it('từ chối điểm ngoài 0–100', () => {
    expect(() => finalScore({ process: [101, 80, 80, 80, 80, 80], p7: 90 })).toThrow();
  });
});

describe('pii – chặn dữ liệu nhận dạng (chuỗi giả)', () => {
  it('phát hiện CCCD, điện thoại, email và chặn', () => {
    const t = 'HS Nguyễn Văn An, CCCD 001234567890, SĐT 0912 345 678, email an.demo@example.com';
    const types = detectPii(t).map((f) => f.type);
    expect(types).toEqual(expect.arrayContaining(['cccd', 'phone', 'email', 'name']));
    expect(gate(t).allowed).toBe(false);
  });
  it('họ tên chỉ cảnh báo; xác nhận giả lập thì cho phép', () => {
    const t = 'Giáo viên Trần Thị Bình phụ trách tổ A';
    expect(gate(t).allowed).toBe(false);
    expect(gate(t, true).allowed).toBe(true);
  });
  it('không nhầm địa danh và văn bản thường', () => {
    expect(detectPii('Trường Minh Họa ở Hà Nội, tổ A hoàn thành 31/36 việc tuần T15').length).toBe(0);
    expect(gate('Tổ | Kế hoạch | Hoàn thành\nA | 12 | 10').allowed).toBe(true);
  });
});

describe('Lab L04 – báo cáo tuần (mục 08)', () => {
  it('dữ liệu mẫu: 4/5 = 80%, 31/36 = 86,1%, E thiếu', () => {
    const s = summarize(SAMPLE, SAMPLE_TEAMS, SAMPLE_WEEK);
    expect(s.submittedTeams.length).toBe(4);
    expect(s.missingTeams).toEqual(['E']);
    expect([s.completedSum, s.plannedSum]).toEqual([31, 36]);
    expect(pct(s.submissionRate)).toBe('80,0%');
    expect(pct(s.completionRate)).toBe('86,1%');
  });
  it('hoàn thành > kế hoạch bị từ chối', () => {
    const e = validateSubmission({ week: 'T15', team: 'C', planned: '10', completed: '12' }, SAMPLE_TEAMS);
    expect(e.map((x) => x.field)).toContain('completed');
  });
  it('số âm, chữ, tổ lạ bị từ chối', () => {
    expect(validateSubmission({ week: 'T15', team: 'Z', planned: '-1', completed: 'mười' }, SAMPLE_TEAMS).length).toBe(3);
  });
  it('sửa A từ 10 thành 11 → 32/36', () => {
    const edited = SAMPLE.map((x) => (x.team === 'A' ? { ...x, completed: 11 } : x));
    const s = summarize(edited, SAMPLE_TEAMS, SAMPLE_WEEK);
    expect([s.completedSum, s.plannedSum]).toEqual([32, 36]);
    expect(pct(s.completionRate)).toBe('88,9%');
  });
  it('nộp trùng lấy lần sau cùng và báo trùng', () => {
    const s = summarize([...SAMPLE, { week: 'T15', team: 'B', planned: 8, completed: 7 }], SAMPLE_TEAMS, SAMPLE_WEEK);
    expect(s.duplicateTeams).toEqual(['B']);
    expect(s.completedSum).toBe(30);
  });
  it('CSV giữ tổ thiếu là ô trống, không phải 0', () => {
    const csv = toCsv(SAMPLE, SAMPLE_TEAMS, SAMPLE_WEEK);
    expect(csv.split('\n')[5]).toBe('T15,E,,,Chưa nộp,');
    expect(csv).not.toMatch(/T15,E,0/);
  });
  it('bản nháp ghi mẫu số và nhãn chưa duyệt', () => {
    const d = draftReport(summarize(SAMPLE, SAMPLE_TEAMS, SAMPLE_WEEK));
    expect(d).toContain('BẢN NHÁP – chưa duyệt');
    expect(d).toContain('31/36 việc = 86,1%');
    expect(d).toContain('Tổ chưa nộp: E');
  });
  it('khớp tệp CSV tải về của bài M04', () => {
    const csv = readFileSync('public/downloads/datasets/bao-cao-tuan-truong-minh-hoa.csv', 'utf8').trim().split('\n').slice(1);
    const subs = csv.map((l) => l.split(',')).filter((c) => c[5] === 'Đã nộp').map((c) => ({ week: c[0], team: c[1], planned: +c[2], completed: +c[3] }));
    const s = summarize(subs, SAMPLE_TEAMS, 'T15');
    expect([s.completedSum, s.plannedSum, s.submittedTeams.length]).toEqual([31, 36, 4]);
  });
});

describe('storage – export/import có kiểm tra', () => {
  const mem = (): StorageLike => {
    const m = new Map<string, string>();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
  };
  it('lưu và đọc lại', () => {
    const st = mem();
    const s = emptyStore();
    s.progress['pb-m04'] = { done: true, at: '2026-12-16' };
    save(s, st);
    expect(load(st).progress['pb-m04'].done).toBe(true);
  });
  it('từ chối tệp sai schema', () => {
    expect(parseStore('{"schema":"khac"}').ok).toBe(false);
    expect(parseStore('không phải json').ok).toBe(false);
    expect(parseStore(JSON.stringify({ schema: 'edu-ai-hub/v1', progress: { x: { done: 'yes' } } })).ok).toBe(false);
  });
  it('xuất rồi nhập lại giữ nguyên dữ liệu', () => {
    const s = emptyStore();
    s.notes['b1'] = 'Ghi chú';
    s.bookmarks = ['b1'];
    const r = parseStore(exportJson(s));
    expect(r.ok && r.value.notes['b1']).toBe('Ghi chú');
  });
});

describe('legal – cảnh báo văn bản hết hiệu lực', () => {
  const all = JSON.parse(readFileSync('content/legal/records.json', 'utf8')) as LegalLike[];
  it('NĐ 13/2023 có cảnh báo và dẫn sang Luật 91/2025, NĐ 356/2025', () => {
    const nd13 = findByNumber('nđ 13/2023', all)[0];
    expect(nd13.id).toBe('nd13-2023');
    const w = warningFor(nd13, all)!;
    expect(w).toContain('hết hiệu lực từ 01/01/2026');
    expect(w).toContain('91/2025/QH15');
    expect(w).toContain('356/2025/NĐ-CP');
  });
  it('tìm theo cách gõ thường gặp', () => {
    expect(findByNumber('Luật 91/2025', all).map((r) => r.id)).toEqual(['luat91-2025']);
    expect(findByNumber('TT 22', all).map((r) => r.id)).toEqual(['tt22-2021']);
    expect(findByNumber('nd13', all).map((r) => r.id)).toEqual(['nd13-2023']);
    expect(findByNumber('QĐ 4725', all).map((r) => r.id)).toEqual(['qd4725-2022']);
  });
  it('văn bản sửa đổi nhắc đọc cùng TT 89/2026', () => {
    const tt22 = all.find((x) => x.id === 'tt22-2021')!;
    expect(warningFor(tt22, all)).toContain('89/2026/TT-BGDĐT');
  });
  it('mọi bản ghi có mức kiểm và chưa có người duyệt thì hiển thị đúng', () => {
    expect(all.length).toBeGreaterThanOrEqual(29);
    for (const r of all) expect(['official_text', 'official_metadata', 'secondary', 'spec_link']).toContain(r.verification);
  });
});
