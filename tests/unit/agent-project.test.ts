import { describe, it, expect } from 'vitest';
import { STAGES, PROJECT_GLOBALS, AUTO_STAGE_KEYS, stagePrompt } from '../../src/lib/agentProject';
import { promptKeys } from '../../src/lib/schoolSystems';
import { STAGE_BRIEF, standalonePrompt, desktopAgentPrompt } from '../../src/lib/agentProjectBrief';

describe('Dự án tác tử AI 9 chặng', () => {
  it('có 11 chặng liên tiếp, chặng 1–8 gắn buổi b1–b8', () => {
    expect(STAGES.map((s) => s.order)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    STAGES.filter((s) => s.order >= 1 && s.order <= 8).forEach((s) => expect(s.session).toBe(`b${s.order}`));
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

  it('bản độc lập: đủ đầu vào, mục tiêu, đầu ra; giữ mọi tham số; không phụ thuộc chặng trước', () => {
    const globals = new Set([...PROJECT_GLOBALS.map((p) => p.key), ...AUTO_STAGE_KEYS]);
    for (const s of STAGES) {
      const b = STAGE_BRIEF[s.id];
      expect(b, s.id).toBeTruthy();
      expect(b.inputs.length && b.objectives.length && b.outputs.length).toBeTruthy();
      const t = standalonePrompt(s);
      expect(t).toContain('một tệp HTML duy nhất');
      expect(t).toContain('CÁCH TRẢ LỜI');
      expect(t).not.toMatch(/Tiếp tục phát triển|Giữ nguyên toàn bộ chức năng đã có|RANG_BUOC/);
      const own = new Set(s.params.map((p) => p.key));
      for (const k of promptKeys(t)) expect(own.has(k) || globals.has(k), `${s.id}: ${k}`).toBe(true);
      for (const p of s.params) expect(t.includes(`{{${p.key}}}`), `${s.id} mất ${p.key}`).toBe(true);
    }
  });

  it('bản tác tử máy tính (Antigravity, Claude, ChatGPT): đủ 9 chặng và giữ mọi tham số', () => {
    const globals = new Set([...PROJECT_GLOBALS.map((p) => p.key), ...AUTO_STAGE_KEYS]);
    for (const s of STAGES) {
      const d = desktopAgentPrompt(s);
      expect(d).toContain('Antigravity, Claude');
      expect(d).not.toMatch(/RANG_BUOC|Hãy đọc các tệp hiện có|Tiếp tục phát triển/);
      const own = new Set(s.params.map((p) => p.key));
      for (const k of promptKeys(d)) expect(own.has(k) || globals.has(k), `${s.id} desktop: ${k}`).toBe(true);
      for (const p of s.params) expect(d.includes(`{{${p.key}}}`), `${s.id} desktop mất ${p.key}`).toBe(true);
    }
  });
});
