import { describe, expect, it } from 'vitest';
import {
  CRISIS_CORRECT, CRISIS_START, EVIDENCE, INFO_ITEMS, LEVELS, MN_LABEL, PT_LABEL,
  gradeChannels, gradeCrisis, levelLabel, moveItem, moveTo, privacyAlert, summarizeAssessment, toMarkdownP1,
  type Channel, type Status,
} from '../../src/lib/labs/selfAssessment';

describe('L01 – danh mục minh chứng', () => {
  it('mỗi cấp có đúng 10 minh chứng, mã không trùng', () => {
    for (const { id } of LEVELS) {
      expect(EVIDENCE[id]).toHaveLength(10);
      expect(new Set(EVIDENCE[id].map((e) => e.id)).size).toBe(10);
    }
  });
  it('mầm non có dinh dưỡng, y tế/sức khỏe, thu chi, phụ huynh, chơi mà học', () => {
    const t = EVIDENCE.MN.map((e) => e.text).join(' ');
    for (const k of ['dinh dưỡng', 'sức khỏe', 'thu chi', 'phụ huynh', 'chơi mà học']) expect(t).toContain(k);
  });
  it('phổ thông có kế hoạch CĐS được duyệt và hồ sơ điện tử tổ chuyên môn', () => {
    for (const lv of ['TH', 'THCS', 'THPT'] as const) {
      const t = EVIDENCE[lv].map((e) => e.text).join(' ');
      expect(t).toMatch(/kế hoạch chuyển đổi số năm học được duyệt/i);
      expect(t).toContain('Hồ sơ điện tử của tổ chuyên môn');
    }
  });
});

describe('L01 – nhãn theo cấp học', () => {
  it('MN luôn mang nhãn bộ tự đánh giá nội bộ, QĐ 1904 không dùng làm chuẩn', () => {
    expect(levelLabel('MN')).toBe(MN_LABEL);
    expect(MN_LABEL).toContain('Bộ tự đánh giá nội bộ – không phải chuẩn mức độ CĐS');
    expect(MN_LABEL).toContain('QĐ 1904/QĐ-BGDĐT là quy định kỹ thuật dữ liệu, không dùng làm chuẩn');
    expect(summarizeAssessment('MN', {}).label).toBe(MN_LABEL);
  });
  it('phổ thông tham chiếu QĐ 4725 và yêu cầu đối chiếu bản gốc', () => {
    for (const lv of ['TH', 'THCS', 'THPT'] as const) {
      expect(levelLabel(lv)).toBe(PT_LABEL);
      expect(PT_LABEL).toContain('tham chiếu QĐ 4725/QĐ-BGDĐT, cần đối chiếu bản gốc trước khi chấm');
    }
  });
});

describe('L01 – tổng hợp minh chứng', () => {
  const ids = EVIDENCE.THCS.map((e) => e.id);
  it('chưa gắn trạng thái = chưa kiểm tra', () => {
    const s = summarizeAssessment('THCS', {});
    expect([s.co, s.thieu, s.chua, s.total]).toEqual([0, 0, 10, 10]);
  });
  it('đếm đúng có/thiếu/chưa kiểm; ưu tiên thiếu trước rồi chưa kiểm, tối đa 3', () => {
    const st: Record<string, Status> = {};
    ids.forEach((id, i) => (st[id] = i < 6 ? 'co' : 'chua'));
    st[ids[8]] = 'thieu';
    const s = summarizeAssessment('THCS', st);
    expect([s.co, s.thieu, s.chua]).toEqual([6, 1, 3]);
    expect(s.priorities.map((p) => p.id)).toEqual([ids[8], ids[6], ids[7]]);
    expect(s.priorities[0].status).toBe('thieu');
  });
  it('nhiều mục thiếu: 3 ưu tiên đều là mục thiếu theo thứ tự danh mục', () => {
    const st: Record<string, Status> = { [ids[9]]: 'thieu', [ids[2]]: 'thieu', [ids[5]]: 'thieu', [ids[7]]: 'thieu', [ids[0]]: 'chua' };
    expect(summarizeAssessment('THCS', st).priorities.map((p) => p.id)).toEqual([ids[2], ids[5], ids[7]]);
  });
  it('đủ minh chứng thì không còn ưu tiên', () => {
    const st = Object.fromEntries(ids.map((id) => [id, 'co' as Status]));
    expect(summarizeAssessment('THCS', st).priorities).toEqual([]);
  });
  it('không xuất điểm hay mức độ chính thức', () => {
    const s = summarizeAssessment('THPT', {}) as unknown as Record<string, unknown>;
    for (const k of ['score', 'diem', 'level_official', 'muc', 'percent', 'grade']) expect(s).not.toHaveProperty(k);
    const md = toMarkdownP1({ level: 'THPT', statuses: {}, notes: {}, channels: {}, crisisOrder: CRISIS_START });
    expect(md).not.toMatch(/điểm\s*:|đạt mức|mức độ\s*\d|\d+\s*%/i);
    expect(md).toContain('không tính điểm');
  });
});

describe('L01 – phần 2: kênh thông tin', () => {
  const correct = Object.fromEntries(INFO_ITEMS.map((i) => [i.id, i.correct])) as Record<string, Channel>;
  it('có 6–8 loại thông tin, đủ 3 kênh', () => {
    expect(INFO_ITEMS.length).toBeGreaterThanOrEqual(6);
    expect(INFO_ITEMS.length).toBeLessThanOrEqual(8);
    expect(new Set(INFO_ITEMS.map((i) => i.correct))).toEqual(new Set(['cong-khai', 'noi-bo', 'rieng-tu']));
  });
  it('thực đơn tuần → công khai; danh sách HS kèm SĐT phụ huynh → riêng tư', () => {
    expect(INFO_ITEMS.find((i) => i.text.includes('Thực đơn tuần'))!.correct).toBe('cong-khai');
    const ds = INFO_ITEMS.find((i) => i.text.includes('số điện thoại phụ huynh'))!;
    expect(ds.correct).toBe('rieng-tu');
    expect(ds.personal).toBe(true);
  });
  it('chọn đúng hết: 8/8, không lỗi', () => {
    const g = gradeChannels(correct);
    expect(g.correctCount).toBe(g.total);
    expect(g.privacyErrors).toEqual([]);
    expect(g.results.every((r) => r.message.startsWith('Đúng.'))).toBe(true);
  });
  it('thông tin cá nhân vào kênh công khai → lỗi rõ ràng', () => {
    const g = gradeChannels({ ...correct, i4: 'cong-khai' });
    const r = g.results.find((x) => x.id === 'i4')!;
    expect(r.verdict).toBe('lo-du-lieu');
    expect(r.message).toMatch(/^LỖI: .*thông tin cá nhân, không được đưa lên kênh công khai/);
    expect(g.privacyErrors).toEqual(['i4']);
    expect(privacyAlert('i4', 'cong-khai')).toContain('LỖI');
    expect(privacyAlert('i4', 'noi-bo')).toBeNull();
    expect(privacyAlert('i1', 'cong-khai')).toBeNull();
  });
  it('sai thường có giải thích và gợi ý kênh đúng; chưa chọn được báo', () => {
    const g = gradeChannels({ ...correct, i7: 'cong-khai', i1: undefined });
    const i7 = g.results.find((x) => x.id === 'i7')!;
    expect(i7.verdict).toBe('sai');
    expect(i7.message).toContain('nên chọn Nội bộ');
    expect(g.results.find((x) => x.id === 'i1')!.verdict).toBe('chua-chon');
    expect(g.unanswered).toBe(1);
  });
  it('thông tin cá nhân để nội bộ: sai nhưng không phải lỗi lộ dữ liệu công khai', () => {
    const g = gradeChannels({ ...correct, i5: 'noi-bo' });
    expect(g.results.find((x) => x.id === 'i5')!.verdict).toBe('sai');
    expect(g.privacyErrors).toEqual([]);
  });
});

describe('L01 – phần 3: khủng hoảng truyền thông', () => {
  it('thứ tự đúng 5 bước', () => {
    expect(CRISIS_CORRECT).toEqual(['xac-minh', 'bao-ve', 'dau-moi', 'thong-tin', 'theo-doi']);
    const g = gradeCrisis(CRISIS_CORRECT);
    expect(g.allCorrect).toBe(true);
    expect(g.correctCount).toBe(5);
  });
  it('thứ tự ban đầu bị xáo trộn, phản hồi từng vị trí và nhắc xác minh trước', () => {
    const g = gradeCrisis(CRISIS_START);
    expect(g.allCorrect).toBe(false);
    expect(g.items[0]).toMatchObject({ id: 'thong-tin', position: 1, expected: 4, ok: false });
    expect(g.message).toContain('xác minh trước');
  });
  it('thiếu hoặc trùng bước → không hợp lệ', () => {
    expect(gradeCrisis(['xac-minh', 'xac-minh', 'dau-moi', 'thong-tin', 'theo-doi']).valid).toBe(false);
    expect(gradeCrisis(['xac-minh']).valid).toBe(false);
  });
  it('di chuyển bằng nút lên/xuống và kéo thả', () => {
    expect(moveItem(['a', 'b', 'c'], 1, -1)).toEqual(['b', 'a', 'c']);
    expect(moveItem(['a', 'b', 'c'], 0, -1)).toEqual(['a', 'b', 'c']);
    expect(moveItem(['a', 'b', 'c'], 2, 1)).toEqual(['a', 'b', 'c']);
    expect(moveTo(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c']);
    expect(moveTo(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd']);
  });
});

describe('L01 – xuất P1 Markdown', () => {
  it('MN: có nhãn nội bộ, bảng minh chứng, ghi chú được thoát ký tự |', () => {
    const md = toMarkdownP1({
      level: 'MN',
      statuses: { 'mn-02': 'co', 'mn-07': 'thieu' },
      notes: { 'mn-02': 'Ảnh chụp màn hình | tháng 9\nđã xem' },
      channels: { i4: 'cong-khai' },
      crisisOrder: CRISIS_CORRECT,
      date: '16/12/2026',
    });
    expect(md).toContain(MN_LABEL);
    expect(md).toContain('Cấp học: Mầm non');
    expect(md).toContain('Có: 1 · Thiếu: 1 · Chưa kiểm tra: 8');
    expect(md).toContain('Ảnh chụp màn hình \\| tháng 9 đã xem');
    expect(md).toMatch(/1\. Phiếu đồng ý.*\(Thiếu\)/);
    expect(md).toContain('lỗi đưa thông tin cá nhân lên kênh công khai');
    expect(md).toContain('Thứ tự đúng');
    expect(md).not.toMatch(/\n\n\n/);
  });
});
