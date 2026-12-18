import { describe, it, expect } from 'vitest';
import { PORTFOLIO_TRACKS, LEVEL_ORDER } from '../../src/lib/portfolioTracks';
import { STAGES } from '../../src/lib/agentProject';

describe('Phiếu theo dõi sản phẩm 4 cấp học', () => {
  it('có đủ 4 cấp học, mỗi cấp đủ 8 buổi từ SP1 đến SP7', () => {
    expect(LEVEL_ORDER).toEqual(['MN', 'TH', 'THCS', 'THPT']);
    const stageIds = new Set(STAGES.map((s) => s.id));
    for (const lv of LEVEL_ORDER) {
      const tr = PORTFOLIO_TRACKS[lv];
      expect(tr.rows.length).toBe(8);
      expect(tr.legalBasis.length).toBeGreaterThan(20);
      expect(tr.focus.length).toBeGreaterThan(20);
      for (const r of tr.rows) {
        expect(stageIds.has(r.projectStage), `${lv} ${r.id}`).toBe(true);
        expect(r.standardFormat.length).toBeGreaterThan(5);
        expect(r.equivalentFormats.length).toBeGreaterThan(5);
      }
    }
  });

  it('không dẫn văn bản hết hiệu lực (NĐ 13/2023)', () => {
    for (const lv of LEVEL_ORDER) {
      const tr = PORTFOLIO_TRACKS[lv];
      expect(tr.legalBasis).not.toMatch(/13\/2023/);
      for (const r of tr.rows) expect(r.requirement).not.toMatch(/13\/2023/);
    }
  });
});
