import { describe, it, expect } from 'vitest';
import { SYSTEMS, GLOBAL_PARAMS, AUTO_KEYS, buildPrompt, promptKeys, levelNoteText } from '../../src/lib/schoolSystems';

describe('Danh mục hệ thống số nhà trường', () => {
  it('có 16 hệ thống, mã không trùng', () => {
    expect(SYSTEMS.length).toBe(16);
    expect(new Set(SYSTEMS.map((s) => s.id)).size).toBe(16);
  });

  it('mọi tham số {{...}} trong câu lệnh tổng đều có ô nhập hoặc được tự điền', () => {
    const globals = new Set([...GLOBAL_PARAMS.map((p) => p.key), ...AUTO_KEYS]);
    for (const s of SYSTEMS) {
      const own = new Set(s.params.map((p) => p.key));
      for (const k of promptKeys(buildPrompt(s))) {
        expect(own.has(k) || globals.has(k), `${s.id} thiếu tham số ${k}`).toBe(true);
      }
      for (const p of s.params) expect(buildPrompt(s).includes(`{{${p.key}}}`), `${s.id} thừa tham số ${p.key}`).toBe(true);
    }
  });

  it('có ghi chú cho từng cấp học áp dụng và đủ 13 mục', () => {
    for (const s of SYSTEMS) {
      for (const l of s.levels) expect(s.levelNotes[l], `${s.id} ${l}`).toBeTruthy();
      expect(levelNoteText(s, 'LC').split('\n').length).toBe(s.levels.length);
      expect(buildPrompt(s)).toContain('13. SẢN PHẨM BÀN GIAO');
    }
  });

  it('không dùng căn cứ đã hết hiệu lực', () => {
    for (const s of SYSTEMS) expect(buildPrompt(s)).not.toMatch(/13\/2023\/NĐ-CP/);
  });
});
