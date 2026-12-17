import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DECK_HASHES, PPTX_SLIDES } from '../../src/lib/pptxSlides';

describe('Đồng bộ PowerPoint và trình chiếu', () => {
  for (const [day, total, afternoon] of [[1,45,26], [2,55,20], [3,59,27], [4,58,35]]) {
    it(`ngày ${day} đủ trang, đúng thứ tự và có ảnh trình chiếu cùng ảnh thu nhỏ`, () => {
      const file = readFileSync(`public/slides/ngay-${day}.pptx`);
      expect(createHash('sha256').update(file).digest('hex')).toBe(DECK_HASHES[day]);
      const am = PPTX_SLIDES['b' + (2 * day - 1)];
      const pm = PPTX_SLIDES['b' + 2 * day];
      expect(pm[0].page).toBe(afternoon);
      const slides = am.concat(pm);
      expect(slides).toHaveLength(total);
      slides.forEach((slide, i) => {
        expect(slide.page).toBe(i + 1);
        expect(slide.title.trim()).not.toBe('');
        expect(slide.note.trim()).not.toBe('');
        for (const suffix of ['', '-sm']) {
          const data = readFileSync(`public/slides/day-${day}/${slide.page}${suffix}.webp`);
          expect(data.toString('ascii',8,12)).toBe('WEBP');
        }
      });
    });
  }

  it('Ngày 4 Final giữ tiêu đề, bảng và ranh giới hai buổi theo lộ trình', () => {
    const { b7, b8 } = PPTX_SLIDES;
    expect(b7[0].title).toBe('Giáo dục số, AI và trường học thông minh');
    expect(b7.at(-1)?.title).toContain('THỰC HÀNH 2');
    expect(b8[0].kicker).toBe('03 / WORKSHOP');
    expect(b8[0].title).toBe('Đề án CĐS và AI 2026–2030');
    expect(b8.at(-1)?.kicker).toBe('NGÀY 4 / BẾ GIẢNG');
    expect([...b7, ...b8].filter(s => s.table)).toHaveLength(21);
  });
});
