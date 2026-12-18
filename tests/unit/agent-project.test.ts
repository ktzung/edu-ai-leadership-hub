import { describe, it, expect } from 'vitest';
import { STAGES, PROJECT_GLOBALS, AUTO_STAGE_KEYS, stagePrompt } from '../../src/lib/agentProject';
import { promptKeys } from '../../src/lib/schoolSystems';

describe('Dự án tác tử AI 9 chặng', () => {
  it('có 9 chặng liên tiếp, chặng 1–8 gắn buổi b1–b8', () => {
    expect(STAGES.map((s) => s.order)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    STAGES.filter((s) => s.order > 0).forEach((s) => expect(s.session).toBe(`b${s.order}`));
  });

  it('mọi tham số trong câu lệnh đều có ô nhập; không có tham số thừa', () => {
    const globals = new Set([...PROJECT_GLOBALS.map((p) => p.key), ...AUTO_STAGE_KEYS]);
    for (const s of STAGES) {
      const text = stagePrompt(s);
      expect(text).not.toContain('RANG_BUOC_CHUNG');
      const own = new Set(s.params.map((p) => p.key));
      for (const k of promptKeys(text)) expect(own.has(k) || globals.has(k), `${s.id}: ${k}`).toBe(true);
      for (const p of s.params) expect(text.includes(`{{${p.key}}}`), `${s.id} thừa ${p.key}`).toBe(true);
    }
  });

  it('chặng 1–8 có ràng buộc chung, yêu cầu theo cấp học và đủ nội dung hướng dẫn', () => {
    for (const s of STAGES.filter((x) => x.order > 0)) {
      const t = stagePrompt(s);
      expect(t).toContain('RÀNG BUỘC CHUNG');
      expect(t).toContain('{{yeu_cau_cap_hoc}}');
      expect(s.steps.length).toBeGreaterThanOrEqual(3);
      expect(s.acceptance.length).toBeGreaterThanOrEqual(3);
      expect(s.troubles.length).toBeGreaterThanOrEqual(1);
    }
  });
});
