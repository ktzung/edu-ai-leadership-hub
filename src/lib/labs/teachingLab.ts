/**
 * Logic Lab L13 – Teaching Lab (mục 07, 10, 12 Master Prompt V2): phân số, đồ thị bậc nhất, con lắc đơn, tìm kiếm.
 * Hàm thuần, không đụng DOM; giao diện ở src/components/labs/L13.astro.
 */

// ===== Định dạng số kiểu Việt Nam (dấu phẩy thập phân, dấu trừ U+2212) =====
export const MINUS = '−';
export function vn(n: number, maxDigits = 2, minDigits = 0): string {
  const z = Object.is(n, -0) || Math.abs(n) < 10 ** -(maxDigits + 1) ? 0 : n;
  return z.toLocaleString('vi-VN', { minimumFractionDigits: minDigits, maximumFractionDigits: maxDigits, useGrouping: false }).replace('-', MINUS);
}

// ===== 1. Phân số =====
export const DEN_MIN = 2;
export const DEN_MAX = 12;
export interface Fraction {
  num: number;
  den: number;
}
export type Cmp = '<' | '=' | '>';

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
export const lcm = (a: number, b: number) => Math.abs(a * b) / gcd(a, b);

/** Trả thông báo lỗi tiếng Việt, hoặc null nếu hợp lệ cho mô phỏng (mẫu 2–12, tử 0..mẫu). */
export function fractionError(f: { num: unknown; den: unknown }): string | null {
  const den = typeof f.den === 'string' ? Number(f.den.trim() || NaN) : f.den;
  const num = typeof f.num === 'string' ? Number(f.num.trim() || NaN) : f.num;
  if (typeof den !== 'number' || !Number.isFinite(den)) return 'Mẫu số phải là một số.';
  if (den === 0) return 'Mẫu số không thể bằng 0: không thể chia một hình thành 0 phần bằng nhau.';
  if (!Number.isInteger(den) || den < DEN_MIN || den > DEN_MAX) return `Mẫu số phải là số tự nhiên từ ${DEN_MIN} đến ${DEN_MAX} trong mô phỏng này.`;
  if (typeof num !== 'number' || !Number.isInteger(num)) return 'Tử số phải là số tự nhiên.';
  if (num < 0 || num > den) return `Tử số phải từ 0 đến ${den} (không tô quá số phần đã chia).`;
  return null;
}

/** So sánh bằng nhân chéo. Mẫu số 0 → RangeError. */
export function compareFractions(a: Fraction, b: Fraction): Cmp {
  if (a.den === 0 || b.den === 0) throw new RangeError('Mẫu số không thể bằng 0.');
  const l = a.num * b.den * Math.sign(b.den) * Math.sign(a.den);
  const r = b.num * a.den * Math.sign(a.den) * Math.sign(b.den);
  return l === r ? '=' : l < r ? '<' : '>';
}

export function simplify(f: Fraction): Fraction {
  if (f.den === 0) throw new RangeError('Mẫu số không thể bằng 0.');
  const g = gcd(f.num, f.den);
  return { num: f.num / g, den: f.den / g };
}

export const fStr = (f: Fraction) => `${f.num}/${f.den}`;

/** Lời giải thích bằng hình và bằng quy đồng mẫu số. */
export function explainComparison(a: Fraction, b: Fraction): string {
  const c = compareFractions(a, b);
  const m = lcm(a.den, b.den);
  const an = (a.num * m) / a.den;
  const bn = (b.num * m) / b.den;
  const word = c === '=' ? 'bằng' : c === '<' ? 'bé hơn' : 'lớn hơn';
  const pic = c === '=' ? 'Hai hình cùng kích thước có phần tô bằng nhau.' : `Phần tô của hình thứ nhất ${c === '<' ? 'ít' : 'nhiều'} hơn phần tô của hình thứ hai (hai hình cùng kích thước).`;
  const conv = a.den === b.den ? `Cùng mẫu số ${a.den}: so sánh tử số ${a.num} và ${b.num}.` : `Quy đồng về mẫu chung ${m}: ${fStr(a)} = ${an}/${m}, ${fStr(b)} = ${bn}/${m}; so sánh ${an} và ${bn}.`;
  return `${fStr(a)} ${c} ${fStr(b)} (${word}). ${pic} ${conv}`;
}

export type ShadeMask = boolean[];
export const shadeFirst = (den: number, num: number): ShadeMask => Array.from({ length: den }, (_, i) => i < num);
export const countShaded = (m: ShadeMask) => m.filter(Boolean).length;
/** Đổi mẫu số: giữ số phần đã tô (cắt nếu vượt). */
export function resizeMask(m: ShadeMask, den: number): ShadeMask {
  return shadeFirst(den, Math.min(countShaded(m), den));
}

/** Đường SVG của phần thứ i trong hình tròn chia n phần bằng nhau, bắt đầu từ 12 giờ, theo chiều kim đồng hồ. */
export function sectorPath(i: number, n: number, cx: number, cy: number, r: number): string {
  const a0 = (2 * Math.PI * i) / n - Math.PI / 2;
  const a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2;
  const p = (a: number) => `${round3(cx + r * Math.cos(a))} ${round3(cy + r * Math.sin(a))}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${p(a0)} A ${r} ${r} 0 ${large} 1 ${p(a1)} Z`;
}
const round3 = (n: number) => Math.round(n * 1000) / 1000;

export type ExerciseKind = 'shade' | 'compare' | 'equivalent';
export interface Exercise {
  id: string;
  level: 1 | 2 | 3;
  kind: ExerciseKind;
  prompt: string;
  a: Fraction;
  b?: Fraction;
}
export const EXERCISE_LEVELS: Record<1 | 2 | 3, string> = {
  1: 'Mức 1 – Tô đúng phân số',
  2: 'Mức 2 – So sánh cùng mẫu số',
  3: 'Mức 3 – So sánh khác mẫu, tìm phân số bằng nhau',
};
export const EXERCISES: Exercise[] = [
  { id: 'm1-1', level: 1, kind: 'shade', prompt: 'Tô hình thứ nhất để biểu diễn 3/4.', a: { num: 3, den: 4 } },
  { id: 'm1-2', level: 1, kind: 'shade', prompt: 'Tô hình thứ nhất để biểu diễn 2/5.', a: { num: 2, den: 5 } },
  { id: 'm2-1', level: 2, kind: 'compare', prompt: 'So sánh 2/5 và 4/5.', a: { num: 2, den: 5 }, b: { num: 4, den: 5 } },
  { id: 'm2-2', level: 2, kind: 'compare', prompt: 'So sánh 5/8 và 3/8.', a: { num: 5, den: 8 }, b: { num: 3, den: 8 } },
  { id: 'm3-1', level: 3, kind: 'compare', prompt: 'So sánh 1/2 và 2/4.', a: { num: 1, den: 2 }, b: { num: 2, den: 4 } },
  { id: 'm3-2', level: 3, kind: 'compare', prompt: 'So sánh 2/3 và 3/4.', a: { num: 2, den: 3 }, b: { num: 3, den: 4 } },
  { id: 'm3-3', level: 3, kind: 'equivalent', prompt: 'Điền tử số: 1/2 = ?/6.', a: { num: 1, den: 2 }, b: { num: 3, den: 6 } },
];

export interface CheckResult {
  correct: boolean;
  feedback: string;
}
/** answer: với shade là {num, den} người học tô; compare là '<'|'='|'>'; equivalent là tử số. */
export function checkExercise(ex: Exercise, answer: Fraction | Cmp | number): CheckResult {
  if (ex.kind === 'shade') {
    const f = answer as Fraction;
    if (f.den !== ex.a.den) return { correct: false, feedback: `Hình cần chia thành ${ex.a.den} phần bằng nhau (mẫu số ${ex.a.den}); hiện đang chia ${f.den} phần.` };
    if (f.num !== ex.a.num) return { correct: false, feedback: `Bạn đang tô ${f.num} phần. Tử số ${ex.a.num} nghĩa là tô ${ex.a.num} trong ${ex.a.den} phần.` };
    return { correct: true, feedback: `Đúng: tô ${ex.a.num} trong ${ex.a.den} phần bằng nhau là ${fStr(ex.a)}.` };
  }
  if (ex.kind === 'compare') {
    const right = compareFractions(ex.a, ex.b!);
    return answer === right
      ? { correct: true, feedback: `Đúng. ${explainComparison(ex.a, ex.b!)}` }
      : { correct: false, feedback: `Chưa đúng. ${explainComparison(ex.a, ex.b!)}` };
  }
  const n = answer as number;
  const ok = Number.isInteger(n) && compareFractions(ex.a, { num: n, den: ex.b!.den }) === '=';
  return ok
    ? { correct: true, feedback: `Đúng: ${fStr(ex.a)} = ${n}/${ex.b!.den} vì nhân cả tử và mẫu với ${ex.b!.den / ex.a.den}.` }
    : { correct: false, feedback: `Chưa đúng. Mẫu số ${ex.a.den} nhân ${ex.b!.den / ex.a.den} thành ${ex.b!.den}, nên tử số cũng nhân ${ex.b!.den / ex.a.den}: ${ex.a.num} × ${ex.b!.den / ex.a.den} = ${ex.b!.num}.` };
}

// ===== 2. Hàm số bậc nhất y = ax + b =====
export const COEF_MIN = -5;
export const COEF_MAX = 5;
export const COEF_STEP = 0.5;
export const GRAPH_RANGE = 10; // khung vẽ x, y ∈ [−10; 10]

export function coefError(v: number, name: 'a' | 'b'): string | null {
  if (!Number.isFinite(v)) return `Hệ số ${name} phải là một số.`;
  if (v < COEF_MIN || v > COEF_MAX) return `Hệ số ${name} phải từ ${vn(COEF_MIN)} đến ${vn(COEF_MAX)}.`;
  if (Math.abs(v * 2 - Math.round(v * 2)) > 1e-9) return `Hệ số ${name} đi theo bước 0,5 (ví dụ 1; 1,5; ${MINUS}0,5).`;
  return null;
}

/** Đọc số người dùng nhập (chấp nhận dấu phẩy, dấu trừ U+2212). */
export function parseNum(s: string): number {
  const t = s.trim().replace(',', '.').replace(MINUS, '-');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

export interface Line {
  a: number;
  b: number;
  yIntercept: [number, number];
  /** null khi a = 0 (song song hoặc trùng trục hoành). */
  xIntercept: [number, number] | null;
  kind: 'cat' | 'song-song' | 'trung-truc-hoanh';
}

export function analyzeLine(a: number, b: number): Line {
  const yIntercept: [number, number] = [0, b];
  if (a === 0) return { a, b, yIntercept, xIntercept: null, kind: b === 0 ? 'trung-truc-hoanh' : 'song-song' };
  const x0 = -b / a;
  return { a, b, yIntercept, xIntercept: [x0 === 0 ? 0 : x0, 0], kind: 'cat' };
}

/** Phân số tối giản dạng chuỗi của −b/a (a, b bội của 0,5 nên đổi về số nguyên). */
export function xInterceptExact(a: number, b: number): string | null {
  if (a === 0) return null;
  let p = Math.round(-b * 2);
  let q = Math.round(a * 2);
  if (q < 0) {
    p = -p;
    q = -q;
  }
  if (p === 0) return '0';
  const g = gcd(p, q);
  p /= g;
  q /= g;
  const s = q === 1 ? `${Math.abs(p)}` : `${Math.abs(p)}/${q}`;
  return p < 0 ? `${MINUS}${s}` : s;
}

export function equation(a: number, b: number): string {
  let ax = '';
  if (a !== 0) ax = a === 1 ? 'x' : a === -1 ? `${MINUS}x` : `${vn(a, 1)}x`;
  if (!ax) return `y = ${vn(b, 1)}`;
  if (b === 0) return `y = ${ax}`;
  return `y = ${ax} ${b > 0 ? '+' : MINUS} ${vn(Math.abs(b), 1)}`;
}

export const valueTable = (a: number, b: number, xs = [-2, -1, 0, 1, 2]) => xs.map((x) => ({ x, y: a * x + b }));

/** Đoạn thẳng của đồ thị nằm trong khung [−R; R]², hoặc null nếu không cắt khung. */
export function clipLine(a: number, b: number, R = GRAPH_RANGE): [[number, number], [number, number]] | null {
  if (a === 0) return Math.abs(b) <= R ? [[-R, b], [R, b]] : null;
  const xA = Math.max(-R, Math.min((-R - b) / a, (R - b) / a));
  const xB = Math.min(R, Math.max((-R - b) / a, (R - b) / a));
  if (xA > xB) return null;
  return [[xA, a * xA + b], [xB, a * xB + b]];
}

export function describeLine(l: Line): string {
  if (l.kind === 'trung-truc-hoanh') return 'a = 0 và b = 0: y = 0 với mọi x, đồ thị trùng trục hoành.';
  if (l.kind === 'song-song') return `a = 0: y luôn bằng ${vn(l.b, 1)} với mọi x, nên đồ thị là đường thẳng song song với trục hoành, cắt trục tung tại (0; ${vn(l.b, 1)}) và không cắt trục hoành.`;
  return `a ${l.a > 0 ? '> 0: hàm số đồng biến, đồ thị đi lên từ trái sang phải' : '< 0: hàm số nghịch biến, đồ thị đi xuống từ trái sang phải'}. Khi x tăng 1 đơn vị, y thay đổi ${vn(l.a, 1)} đơn vị.`;
}

export const SLOPE_QUESTION = {
  q: 'Giữ nguyên b, tăng a (ví dụ từ 1 lên 2) thì đồ thị thay đổi thế nào?',
  options: [
    { id: 'quay', text: 'Đường thẳng quay quanh điểm (0; b), dốc hơn khi a > 0', correct: true, feedback: 'Đúng. Điểm cắt trục tung (0; b) không đổi vì b giữ nguyên; a là hệ số góc nên a lớn hơn thì đồ thị dốc hơn (với a > 0). Thử kéo a để kiểm chứng.' },
    { id: 'tinh-tien', text: 'Đường thẳng tịnh tiến lên trên, giữ nguyên độ dốc', correct: false, feedback: 'Chưa đúng. Tịnh tiến lên trên là khi tăng b. Thử giữ b, tăng a và quan sát điểm (0; b).' },
    { id: 'cat-truc-tung', text: 'Điểm cắt trục tung dịch chuyển theo a', correct: false, feedback: 'Chưa đúng. Tại x = 0 thì y = b, không phụ thuộc a. Điểm cắt trục hoành (−b/a; 0) mới thay đổi khi b ≠ 0.' },
  ],
};

// ===== 3. Con lắc đơn =====
export const G_DEFAULT = 9.81;
export const L_MIN = 0.1;
export const L_MAX = 3;
export const PENDULUM_ASSUMPTION = 'Giả thiết: góc lệch nhỏ, không ma sát, dây không giãn và khối lượng dây không đáng kể – mô hình lý tưởng.';

export function lengthError(L: number): string | null {
  if (!Number.isFinite(L)) return 'Chiều dài L phải là một số (mét).';
  if (L < L_MIN || L > L_MAX) return `Chiều dài L phải từ ${vn(L_MIN, 1)} m đến ${vn(L_MAX, 1)} m trong mô phỏng này.`;
  return null;
}

/** Chu kỳ dao động nhỏ T = 2π√(L/g), giây. */
export function period(L: number, g = G_DEFAULT): number {
  if (!(L > 0) || !(g > 0)) throw new RangeError('L và g phải dương.');
  return 2 * Math.PI * Math.sqrt(L / g);
}
export const periodText = (L: number, g = G_DEFAULT) => vn(period(L, g), 2, 2);
/** Tăng L lên k lần thì T tăng √k lần. */
export const periodRatio = (k: number) => Math.sqrt(k);
/** Góc lệch theo thời gian (rad), dao động điều hòa góc nhỏ. */
export const angleAt = (t: number, theta0: number, T: number) => theta0 * Math.cos((2 * Math.PI * t) / T);

export function periodCurve(g = G_DEFAULT, from = L_MIN, to = L_MAX, step = 0.1): { L: number; T: number }[] {
  const out: { L: number; T: number }[] = [];
  for (let i = 0; ; i++) {
    const L = Math.round((from + i * step) * 1000) / 1000;
    if (L > to + 1e-9) break;
    out.push({ L, T: period(L, g) });
  }
  return out;
}

export const PENDULUM_QUESTION = {
  q: 'Trong mô hình này, tăng chiều dài dây lên 4 lần thì chu kỳ T thay đổi thế nào?',
  options: [
    { id: 'x2', text: 'T gấp đôi', correct: true, feedback: 'Đúng. T tỉ lệ với √L, nên L gấp 4 thì T gấp √4 = 2. Kiểm chứng: L = 0,25 m → T ≈ 1,00 s; L = 1 m → T ≈ 2,01 s.' },
    { id: 'x4', text: 'T gấp 4 lần', correct: false, feedback: 'Chưa đúng. T không tỉ lệ thuận với L mà với √L. Thử L = 0,25 m rồi L = 1 m và so sánh T.' },
    { id: 'x16', text: 'T gấp 16 lần', correct: false, feedback: 'Chưa đúng. 16 là 4²; công thức có căn bậc hai của L, không phải bình phương.' },
    { id: 'x1', text: 'T không đổi', correct: false, feedback: 'Chưa đúng. T phụ thuộc chiều dài dây (không phụ thuộc khối lượng quả nặng trong mô hình này).' },
  ],
};

// ===== 4. Tìm kiếm tuần tự và nhị phân =====
export const ARR_MIN = 8;
export const ARR_MAX = 16;

/** Dãy tăng dần cố định, không trùng (hư cấu, tái lập được). */
export function sampleArray(n: number): number[] {
  if (!Number.isInteger(n) || n < ARR_MIN || n > ARR_MAX) throw new RangeError(`Số phần tử phải từ ${ARR_MIN} đến ${ARR_MAX}.`);
  return Array.from({ length: n }, (_, i) => 3 + 4 * i + ((i * i) % 3));
}

export function isSortedAsc(arr: number[]): boolean {
  return arr.every((v, i) => i === 0 || arr[i - 1] < v);
}

export interface LinearStep {
  index: number;
  value: number;
  match: boolean;
  comparisons: number;
}
export interface BinaryStep {
  lo: number;
  hi: number;
  mid: number;
  value: number;
  rel: Cmp; // quan hệ giữa giá trị ô giữa và giá trị cần tìm
  comparisons: number;
}
export interface SearchRun<S> {
  steps: S[];
  foundIndex: number; // −1 nếu không thấy
  comparisons: number;
}

/** Tìm tuần tự: xét lần lượt từng ô, mỗi ô là 1 bước so sánh. */
export function linearSearch(arr: number[], target: number): SearchRun<LinearStep> {
  const steps: LinearStep[] = [];
  for (let i = 0; i < arr.length; i++) {
    const match = arr[i] === target;
    steps.push({ index: i, value: arr[i], match, comparisons: i + 1 });
    if (match) return { steps, foundIndex: i, comparisons: i + 1 };
  }
  return { steps, foundIndex: -1, comparisons: arr.length };
}

/** Tìm nhị phân trên dãy tăng dần: mỗi lần xét ô giữa là 1 bước so sánh. */
export function binarySearch(arr: number[], target: number): SearchRun<BinaryStep> {
  if (!isSortedAsc(arr)) throw new RangeError('Tìm nhị phân cần dãy đã sắp xếp tăng dần.');
  const steps: BinaryStep[] = [];
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const v = arr[mid];
    const rel: Cmp = v === target ? '=' : v < target ? '<' : '>';
    steps.push({ lo, hi, mid, value: v, rel, comparisons: steps.length + 1 });
    if (rel === '=') return { steps, foundIndex: mid, comparisons: steps.length };
    if (rel === '<') lo = mid + 1;
    else hi = mid - 1;
  }
  return { steps, foundIndex: -1, comparisons: steps.length };
}

/** Số bước tối đa của tìm nhị phân với n phần tử: ⌊log2 n⌋ + 1. */
export const binaryWorstCase = (n: number) => Math.floor(Math.log2(n)) + 1;

export function describeLinearStep(s: LinearStep, target: number): string {
  return s.match
    ? `Bước ${s.comparisons}: xét ô ${s.index} (giá trị ${s.value}) = ${target}. Tìm thấy.`
    : `Bước ${s.comparisons}: xét ô ${s.index} (giá trị ${s.value}) ≠ ${target}, chuyển sang ô kế tiếp.`;
}
export function describeBinaryStep(s: BinaryStep, target: number): string {
  const range = `khoảng còn lại ô ${s.lo}–${s.hi}`;
  if (s.rel === '=') return `Bước ${s.comparisons}: ${range}, ô giữa ${s.mid} có giá trị ${s.value} = ${target}. Tìm thấy.`;
  if (s.rel === '<') return `Bước ${s.comparisons}: ${range}, ô giữa ${s.mid} có giá trị ${s.value} < ${target}, bỏ nửa trái (ô ${s.lo}–${s.mid}).`;
  return `Bước ${s.comparisons}: ${range}, ô giữa ${s.mid} có giá trị ${s.value} > ${target}, bỏ nửa phải (ô ${s.mid}–${s.hi}).`;
}

export const SEARCH_QUESTION = {
  q: 'Với dãy đã sắp xếp 16 phần tử, tìm nhị phân cần nhiều nhất bao nhiêu bước so sánh?',
  options: [
    { id: '4', text: '4 bước', correct: false, feedback: 'Chưa đúng. 16 → 8 → 4 → 2 → 1: sau 4 lần chia đôi vẫn còn 1 ô phải xét, nên cần thêm 1 bước.' },
    { id: '5', text: '5 bước', correct: true, feedback: 'Đúng. ⌊log₂16⌋ + 1 = 5. Tìm tuần tự có thể cần tới 16 bước. Thử tìm giá trị lớn nhất của dãy 16 phần tử để kiểm chứng.' },
    { id: '8', text: '8 bước', correct: false, feedback: 'Chưa đúng. Mỗi bước bỏ đi một nửa khoảng còn lại, không phải bỏ 2 ô.' },
    { id: '16', text: '16 bước', correct: false, feedback: 'Chưa đúng. 16 bước là trường hợp xấu nhất của tìm tuần tự.' },
  ],
};
