import { describe, expect, it } from 'vitest';
import {
  EXERCISES,
  MINUS,
  analyzeLine,
  binarySearch,
  binaryWorstCase,
  checkExercise,
  clipLine,
  coefError,
  compareFractions,
  equation,
  explainComparison,
  fractionError,
  lengthError,
  linearSearch,
  parseNum,
  period,
  periodCurve,
  periodRatio,
  periodText,
  resizeMask,
  sampleArray,
  sectorPath,
  shadeFirst,
  valueTable,
  xInterceptExact,
} from '../../src/lib/labs/teachingLab';

const ex = (id: string) => EXERCISES.find((e) => e.id === id)!;

describe('L13 – phân số', () => {
  it('1/2 = 2/4 < 3/4', () => {
    expect(compareFractions({ num: 1, den: 2 }, { num: 2, den: 4 })).toBe('=');
    expect(compareFractions({ num: 2, den: 4 }, { num: 3, den: 4 })).toBe('<');
    expect(compareFractions({ num: 3, den: 4 }, { num: 1, den: 2 })).toBe('>');
    expect(compareFractions({ num: 2, den: 3 }, { num: 3, den: 4 })).toBe('<');
  });

  it('mẫu số 0 bị từ chối', () => {
    expect(fractionError({ num: 1, den: 0 })).toContain('không thể bằng 0');
    expect(fractionError({ num: '1', den: '0' })).toContain('không thể bằng 0');
    expect(() => compareFractions({ num: 1, den: 0 }, { num: 1, den: 2 })).toThrow(RangeError);
  });

  it('kiểm tra phạm vi mẫu 2–12 và tử số', () => {
    expect(fractionError({ num: 1, den: 2 })).toBeNull();
    expect(fractionError({ num: 12, den: 12 })).toBeNull();
    expect(fractionError({ num: 1, den: 13 })).toContain('từ 2 đến 12');
    expect(fractionError({ num: 1, den: 1 })).toContain('từ 2 đến 12');
    expect(fractionError({ num: 5, den: 4 })).toContain('từ 0 đến 4');
    expect(fractionError({ num: 1.5, den: 4 })).toContain('số tự nhiên');
  });

  it('giải thích có quy đồng', () => {
    expect(explainComparison({ num: 1, den: 2 }, { num: 2, den: 4 })).toContain('1/2 = 2/4');
    expect(explainComparison({ num: 1, den: 2 }, { num: 2, den: 4 })).toContain('mẫu chung 4');
    expect(explainComparison({ num: 2, den: 3 }, { num: 3, den: 4 })).toContain('8/12');
  });

  it('bài tập 3 mức có phản hồi', () => {
    expect(new Set(EXERCISES.map((e) => e.level))).toEqual(new Set([1, 2, 3]));
    expect(checkExercise(ex('m1-1'), { num: 3, den: 4 }).correct).toBe(true);
    expect(checkExercise(ex('m1-1'), { num: 2, den: 4 }).feedback).toContain('tô 2 phần');
    expect(checkExercise(ex('m1-1'), { num: 3, den: 6 }).correct).toBe(false);
    expect(checkExercise(ex('m3-1'), '=').correct).toBe(true);
    expect(checkExercise(ex('m3-1'), '<').correct).toBe(false);
    expect(checkExercise(ex('m2-2'), '>').correct).toBe(true);
    expect(checkExercise(ex('m3-3'), 3).correct).toBe(true);
    expect(checkExercise(ex('m3-3'), 2).correct).toBe(false);
  });

  it('tô và đổi số phần', () => {
    expect(shadeFirst(4, 2)).toEqual([true, true, false, false]);
    expect(resizeMask([true, false, true, true], 2)).toEqual([true, true]);
    expect(sectorPath(0, 4, 50, 50, 40)).toBe('M 50 50 L 50 10 A 40 40 0 0 1 90 50 Z');
  });
});

describe('L13 – đồ thị y = ax + b', () => {
  it('giao điểm với hai trục', () => {
    expect(analyzeLine(2, 1)).toMatchObject({ yIntercept: [0, 1], xIntercept: [-0.5, 0], kind: 'cat' });
    expect(analyzeLine(-1, 3).xIntercept).toEqual([3, 0]);
    expect(analyzeLine(1.5, 1).xIntercept![0]).toBeCloseTo(-2 / 3, 12);
    expect(xInterceptExact(1.5, 1)).toBe(`${MINUS}2/3`);
    expect(xInterceptExact(-0.5, 2)).toBe('4');
    expect(xInterceptExact(2, 0)).toBe('0');
    expect(analyzeLine(2, 0).xIntercept).toEqual([0, 0]);
  });

  it('a = 0: song song trục hoành, không có giao điểm trục hoành', () => {
    expect(analyzeLine(0, 3)).toMatchObject({ xIntercept: null, kind: 'song-song', yIntercept: [0, 3] });
    expect(analyzeLine(0, 0).kind).toBe('trung-truc-hoanh');
    expect(xInterceptExact(0, 3)).toBeNull();
  });

  it('bảng giá trị x = −2..2', () => {
    expect(valueTable(2, 1)).toEqual([{ x: -2, y: -3 }, { x: -1, y: -1 }, { x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }]);
    expect(valueTable(-0.5, 0).map((r) => r.y)).toEqual([1, 0.5, 0, -0.5, -1]);
  });

  it('phương trình và kiểm tra hệ số', () => {
    expect(equation(2, 1)).toBe('y = 2x + 1');
    expect(equation(-0.5, -3)).toBe(`y = ${MINUS}0,5x ${MINUS} 3`);
    expect(equation(1, 0)).toBe('y = x');
    expect(equation(0, 3)).toBe('y = 3');
    expect(coefError(0.5, 'a')).toBeNull();
    expect(coefError(5.5, 'a')).toContain('từ');
    expect(coefError(0.3, 'b')).toContain('bước 0,5');
    expect(parseNum('−1,5')).toBe(-1.5);
    expect(Number.isNaN(parseNum('abc'))).toBe(true);
  });

  it('cắt đoạn thẳng trong khung vẽ', () => {
    expect(clipLine(0, 3)).toEqual([[-10, 3], [10, 3]]);
    expect(clipLine(5, 0)).toEqual([[-2, -10], [2, 10]]);
  });
});

describe('L13 – con lắc đơn', () => {
  it('T = 2π√(L/g), g = 9,81', () => {
    expect(periodText(1)).toBe('2,01');
    expect(periodText(0.25)).toBe('1,00');
    expect(period(1)).toBeCloseTo(2.006, 3);
    expect(period(2.5) / period(0.625)).toBeCloseTo(2, 12);
    expect(periodRatio(4)).toBe(2);
  });

  it('kiểm tra L trong 0,1–3 m', () => {
    expect(lengthError(0.1)).toBeNull();
    expect(lengthError(3)).toBeNull();
    expect(lengthError(0.05)).toContain('0,1 m');
    expect(lengthError(3.5)).toContain('3 m');
    expect(() => period(0)).toThrow(RangeError);
  });

  it('đường T theo L đi từ 0,1 đến 3 m', () => {
    const c = periodCurve();
    expect(c).toHaveLength(30);
    expect(c[0].L).toBe(0.1);
    expect(c.at(-1)!.L).toBe(3);
  });
});

describe('L13 – tìm kiếm tuần tự và nhị phân', () => {
  const A16 = Array.from({ length: 16 }, (_, i) => 2 * (i + 1)); // 2, 4, ..., 32

  it('đếm số bước so sánh khi tìm thấy', () => {
    expect(linearSearch(A16, 32)).toMatchObject({ foundIndex: 15, comparisons: 16 });
    expect(binarySearch(A16, 32)).toMatchObject({ foundIndex: 15, comparisons: 5 });
    expect(linearSearch(A16, 2)).toMatchObject({ foundIndex: 0, comparisons: 1 });
    expect(binarySearch(A16, 2).comparisons).toBe(4);
    expect(binarySearch(A16, 16)).toMatchObject({ foundIndex: 7, comparisons: 1 });
  });

  it('không tìm thấy → −1 và số bước đúng', () => {
    expect(linearSearch(A16, 5)).toMatchObject({ foundIndex: -1, comparisons: 16 });
    const b = binarySearch(A16, 5);
    expect(b).toMatchObject({ foundIndex: -1, comparisons: 4 });
    expect(b.steps.map((s) => s.mid)).toEqual([7, 3, 1, 2]);
    expect(b.steps.map((s) => s.rel)).toEqual(['>', '>', '<', '>']);
  });

  it('nhị phân không vượt ⌊log₂n⌋ + 1 bước', () => {
    for (let n = 8; n <= 16; n++) {
      const a = sampleArray(n);
      for (const t of [...a, 0, 1000]) expect(binarySearch(a, t).comparisons).toBeLessThanOrEqual(binaryWorstCase(n));
    }
    expect(binaryWorstCase(16)).toBe(5);
    expect(binaryWorstCase(8)).toBe(4);
  });

  it('dãy mẫu tăng dần 8–16 phần tử; dãy chưa sắp xếp bị từ chối', () => {
    expect(sampleArray(8)).toEqual([3, 8, 12, 15, 20, 24, 27, 32]);
    expect(() => sampleArray(7)).toThrow(RangeError);
    expect(() => sampleArray(17)).toThrow(RangeError);
    expect(() => binarySearch([3, 1, 2], 1)).toThrow(RangeError);
  });
});
