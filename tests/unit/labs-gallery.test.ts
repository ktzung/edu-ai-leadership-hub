import { describe, expect, it } from 'vitest';
import {
  CHAIN_EXPECTED, CHAIN_QUESTIONS, CHAIN_START, COMPARE_FEATURES, DIALOG_STEPS, LEAVES, MAP_PLACES, MAP_QUESTIONS, STATEMENTS,
  STORY_EXPECTED, STORY_START, TIMELINE_EVENTS, TIMELINE_EXPECTED, TIMELINE_START,
  chainText, checkChain, checkChoices, checkCompare, checkDialog, checkLeaves, checkOrder, checkStatements, checkStory, checkTimeline,
  describeOrganelle, dialogScript, direction, initialState, moveItem, moveTo, reportMarkdown, restoreState, storyKey,
} from '../../src/lib/labs/gallery';

describe('L14 – tiện ích sắp xếp', () => {
  it('moveItem đổi chỗ lên/xuống, giữ nguyên khi ở biên', () => {
    expect(moveItem(['a', 'b', 'c'], 1, -1)).toEqual(['b', 'a', 'c']);
    expect(moveItem(['a', 'b', 'c'], 1, 1)).toEqual(['a', 'c', 'b']);
    expect(moveItem(['a', 'b', 'c'], 0, -1)).toEqual(['a', 'b', 'c']);
    expect(moveItem(['a', 'b', 'c'], 2, 1)).toEqual(['a', 'b', 'c']);
  });
  it('moveTo chuyển vị trí (kéo thả)', () => {
    expect(moveTo(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c']);
    expect(moveTo(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd']);
    expect(moveTo(['a', 'b'], 0, 5)).toEqual(['a', 'b']);
  });
  it('checkOrder báo lỗi khi thiếu/trùng thẻ', () => {
    expect(checkOrder(['a', 'a'], ['a', 'b']).error).toBeTruthy();
    expect(checkOrder(['a'], ['a', 'b']).correct).toBe(false);
  });
});

describe('L14 – timeline', () => {
  it('có 6 sự kiện, mỗi thẻ nguồn nhắc GV kiểm tra trong SGK', () => {
    expect(TIMELINE_EVENTS).toHaveLength(6);
    for (const e of TIMELINE_EVENTS) expect(e.source).toContain('GV kiểm tra nguồn trong SGK');
  });
  it('thứ tự đúng theo năm: 938 → 1010 → 1945 → 1954 → 1975 → 1986', () => {
    expect(TIMELINE_EXPECTED).toEqual(['e938', 'e1010', 'e1945', 'e1954', 'e1975', 'e1986']);
    expect(checkTimeline(TIMELINE_EXPECTED).correct).toBe(true);
  });
  it('thứ tự ban đầu bị xáo, chưa đúng; đổi chỗ 2 thẻ cuối thì sai 2 vị trí', () => {
    expect(checkTimeline(TIMELINE_START).correct).toBe(false);
    const r = checkTimeline(moveItem(TIMELINE_EXPECTED, 4, 1));
    expect(r.correct).toBe(false);
    expect(r.correctCount).toBe(4);
    expect(r.positions).toEqual([true, true, true, true, false, false]);
  });
  it('phân loại câu sự kiện/chú giải/giả thuyết', () => {
    const all = Object.fromEntries(STATEMENTS.map((s) => [s.id, s.kind]));
    expect(checkStatements(all).correctCount).toBe(STATEMENTS.length);
    const r = checkStatements({ s1: 'gia-thuyet', s3: 'gia-thuyet' });
    expect(r.results.find((x) => x.id === 's1')!.status).toBe('sai');
    expect(r.results.find((x) => x.id === 's1')!.feedback).toContain('Sự kiện');
    expect(r.results.find((x) => x.id === 's3')!.status).toBe('dung');
    expect(r.results.find((x) => x.id === 's2')!.status).toBe('chua-chon');
    expect(new Set(STATEMENTS.map((s) => s.kind))).toEqual(new Set(['su-kien', 'chu-giai', 'gia-thuyet']));
  });
});

describe('L14 – bản đồ Tỉnh Minh Họa', () => {
  it('hướng tính từ tọa độ khớp đáp án câu 1 (Hồ Sen ở phía nam Minh Tâm)', () => {
    expect(direction(MAP_PLACES.minhTam, MAP_PLACES.hoSen)).toBe('nam');
    expect(direction(MAP_PLACES.minhTam, MAP_PLACES.nuiMay)).toBe('tây bắc');
    expect(direction({ x: 0, y: 0 }, { x: 10, y: 0 })).toBe('đông');
    expect(MAP_QUESTIONS.find((q) => q.id === 'm1')!.answer).toBe('nam');
  });
  it('chấm đúng/sai/chưa chọn', () => {
    const r = checkChoices(MAP_QUESTIONS, { m1: 'nam', m2: 'bien', m3: 'tb-dn' });
    expect(r.correctCount).toBe(2);
    expect(r.answered).toBe(3);
    expect(r.results[1].status).toBe('sai');
    expect(r.results[3].status).toBe('chua-chon');
    expect(checkChoices(MAP_QUESTIONS, { m1: 'khong-co' }).results[0].status).toBe('chua-chon');
  });
  it('phản hồi sai có giải thích riêng', () => {
    const r = checkChoices(MAP_QUESTIONS, { m3: 'dn-tb' });
    expect(r.results[2].feedback).toContain('Nước không chảy từ biển lên núi cao');
  });
});

describe('L14 – tế bào', () => {
  it('thành tế bào, lục lạp, không bào trung tâm lớn chỉ ở tế bào thực vật', () => {
    const by = Object.fromEntries(COMPARE_FEATURES.map((f) => [f.id, f.answer]));
    expect(by).toEqual({ mang: 'ca-hai', nhan: 'ca-hai', chat: 'ca-hai', thanh: 'thuc-vat', lucLap: 'thuc-vat', khongBao: 'thuc-vat' });
  });
  it('mô tả bào quan theo loại tế bào', () => {
    expect(describeOrganelle('lucLap', 'thuc-vat')).toContain('quang hợp');
    expect(describeOrganelle('lucLap', 'dong-vat')).toContain('không có ở tế bào động vật');
    expect(describeOrganelle('nhan', 'dong-vat')).toContain('vật chất di truyền');
    expect(describeOrganelle('xyz', 'dong-vat')).toContain('Không tìm thấy');
  });
  it('chấm bài so sánh', () => {
    const r = checkCompare({ mang: 'ca-hai', thanh: 'ca-hai', lucLap: 'dong-vat' });
    expect(r.correctCount).toBe(1);
    expect(r.results.find((x) => x.id === 'thanh')!.feedback).toContain('chỉ có ở tế bào thực vật');
    expect(r.results.find((x) => x.id === 'nhan')!.status).toBe('chua-chon');
  });
});

describe('L14 – chuỗi thức ăn', () => {
  it('cỏ → châu chấu → ếch → rắn → đại bàng', () => {
    expect(chainText(CHAIN_EXPECTED)).toBe('Cỏ → Châu chấu → Ếch → Rắn → Đại bàng');
    expect(checkChain(CHAIN_EXPECTED).correct).toBe(true);
    expect(checkChain(CHAIN_START).correct).toBe(false);
  });
  it('câu hỏi "nếu số ếch giảm" và vai trò vi khuẩn', () => {
    expect(checkChoices(CHAIN_QUESTIONS, { c1: 'a', c2: 'b' }).correctCount).toBe(2);
    const r = checkChoices(CHAIN_QUESTIONS, { c1: 'b' });
    expect(r.results[0].status).toBe('sai');
    expect(r.results[0].feedback).toContain('châu chấu bị ăn ít hơn');
  });
});

describe('L14 – hội thoại hỏi đường', () => {
  it('mỗi lượt có đúng 3 lựa chọn, chỉ một đáp án lịch sự', () => {
    for (const s of DIALOG_STEPS) {
      expect(s.options).toHaveLength(3);
      expect(s.options.filter((o) => o.id === s.answer)).toHaveLength(1);
    }
  });
  it('chấm lựa chọn', () => {
    expect(checkDialog({ d1: 'a', d2: 'c', d3: 'b' }).correctCount).toBe(3);
    const r = checkDialog({ d1: 'b', d3: 'a' });
    expect(r.correctCount).toBe(0);
    expect(r.results[0].feedback).toContain('thiếu lịch sự');
    expect(r.results[1].status).toBe('chua-chon');
  });
  it('bản hội thoại mẫu ghép câu đúng', () => {
    const s = dialogScript();
    expect(s).toContain("You: You're welcome. Have a nice day!");
    expect(s.split('\n')).toHaveLength(6);
  });
});

describe('L14 – thẻ tranh mầm non', () => {
  it('xếp 4 khung câu chuyện bạn thỏ nhặt lá', () => {
    expect(STORY_EXPECTED).toHaveLength(4);
    expect(checkStory(STORY_EXPECTED).correct).toBe(true);
    expect(checkStory(STORY_START).correct).toBe(false);
    // Mã in trên thẻ đã xáo, đáp án GV không phải A → B → C → D.
    expect(storyKey()).toBe('B → D → A → C');
  });
  it('phân loại lá theo màu và theo kích thước', () => {
    const byColor = Object.fromEntries(LEAVES.map((l) => [l.id, l.color]));
    const bySize = Object.fromEntries(LEAVES.map((l) => [l.id, l.size]));
    expect(checkLeaves('mau', byColor).correctCount).toBe(6);
    expect(checkLeaves('kich-thuoc', bySize).correctCount).toBe(6);
    // Dùng nhóm màu khi tiêu chí là kích thước: báo sai, có giải thích.
    const r = checkLeaves('kich-thuoc', byColor);
    expect(r.correctCount).toBe(0);
    expect(r.results[0].feedback).toContain('nhóm không thuộc tiêu chí');
    const r2 = checkLeaves('mau', { l1: 'xanh' });
    expect(r2.results[0].status).toBe('sai');
    expect(r2.results[0].feedback).toContain('nhóm lá vàng');
    expect(r2.results[1].status).toBe('chua-chon');
  });
});

describe('L14 – trạng thái và xuất', () => {
  it('restoreState bỏ phần hỏng, giữ phần hợp lệ', () => {
    const s = restoreState({ timeline: ['e938'], chain: CHAIN_EXPECTED, map: { m1: 'nam' }, dialog: { d1: 5 }, leafCriterion: 'x' });
    expect(s.timeline).toEqual(TIMELINE_START);
    expect(s.chain).toEqual(CHAIN_EXPECTED);
    expect(s.map).toEqual({ m1: 'nam' });
    expect(s.dialog).toEqual({});
    expect(s.leafCriterion).toBe('mau');
    expect(restoreState(null)).toEqual(initialState());
  });
  it('báo cáo Markdown có số đúng', () => {
    const s = initialState();
    s.timeline = [...TIMELINE_EXPECTED];
    s.map = { m1: 'nam', m2: 'tb' };
    const md = reportMarkdown(s);
    expect(md).toContain('| Timeline | 6/6 thẻ đúng vị trí');
    expect(md).toContain('| Bản đồ Tỉnh Minh Họa | 2/4 câu đúng |');
    expect(md).toContain('GV kiểm tra nguồn trong SGK');
  });
});
