/**
 * Logic Lab L12 – Smart School (mục 04 Buổi 7, 12 Master Prompt V2).
 * Phân bổ ngân sách giả định (triệu đồng) và giờ bồi dưỡng cho 4 trụ cột; đánh đổi theo quy tắc minh bạch;
 * lộ trình 3 giai đoạn tự đề xuất. KHÔNG gán mức độ chuyển đổi số chính thức.
 */
export type PillarId = 'thiet-bi' | 'lms' | 'hoc-lieu' | 'phuong-phap';
export type Status = 'yeu' | 'trung-binh' | 'kha';

export const PILLARS: { id: PillarId; no: number; name: string }[] = [
  { id: 'thiet-bi', no: 1, name: 'Hạ tầng thiết bị' },
  { id: 'lms', no: 2, name: 'Nền tảng LMS' },
  { id: 'hoc-lieu', no: 3, name: 'Học liệu số & AI sư phạm' },
  { id: 'phuong-phap', no: 4, name: 'Phương pháp sư phạm số & quản trị' },
];
export const PILLAR_IDS = PILLARS.map((p) => p.id);
export const pillarName = (id: PillarId) => PILLARS.find((p) => p.id === id)!.name;
export const STATUS_LABEL: Record<Status, string> = { yeu: 'Yếu', 'trung-binh': 'Trung bình', kha: 'Khá' };

export const DISCLAIMER = 'Không gán mức độ chuyển đổi số chính thức; đối chiếu QĐ 4725/QĐ-BGDĐT bản gốc khi đánh giá.';

export interface Plan {
  /** Ngân sách giả định cho cả giai đoạn 5 năm, triệu đồng. */
  budget: number;
  /** Tổng giờ bồi dưỡng có thể huy động (giờ·người). */
  hours: number;
  money: Record<PillarId, number>;
  hrs: Record<PillarId, number>;
  status: Record<PillarId, Status>;
}

const rec = <T>(v: T): Record<PillarId, T> => ({ 'thiet-bi': v, lms: v, 'hoc-lieu': v, 'phuong-phap': v });

export function emptyPlan(budget = 500, hours = 600): Plan {
  return { budget, hours, money: rec(0), hrs: rec(0), status: rec<Status>('trung-binh') };
}

/** Mẫu A: dồn tiền mua thiết bị khi học liệu và phương pháp còn yếu – để thấy đánh đổi. */
export const SAMPLE_A: Plan = {
  budget: 500,
  hours: 600,
  money: { 'thiet-bi': 350, lms: 60, 'hoc-lieu': 50, 'phuong-phap': 40 },
  hrs: { 'thiet-bi': 60, lms: 120, 'hoc-lieu': 100, 'phuong-phap': 80 },
  status: { 'thiet-bi': 'trung-binh', lms: 'trung-binh', 'hoc-lieu': 'yeu', 'phuong-phap': 'yeu' },
};
/** Mẫu B: cân đối, ưu tiên con người ở năm đầu. */
export const SAMPLE_B: Plan = {
  budget: 500,
  hours: 600,
  money: { 'thiet-bi': 180, lms: 80, 'hoc-lieu': 130, 'phuong-phap': 90 },
  hrs: { 'thiet-bi': 40, lms: 120, 'hoc-lieu': 200, 'phuong-phap': 240 },
  status: { 'thiet-bi': 'trung-binh', lms: 'trung-binh', 'hoc-lieu': 'yeu', 'phuong-phap': 'yeu' },
};

export const clonePlan = (p: Plan): Plan => ({ budget: p.budget, hours: p.hours, money: { ...p.money }, hrs: { ...p.hrs }, status: { ...p.status } });

/** Đọc số từ ô nhập (chấp nhận dấu phẩy thập phân). Trả null nếu không hợp lệ hoặc âm. */
export function parseAmount(v: unknown): number | null {
  if (typeof v === 'number') return Number.isFinite(v) && v >= 0 ? v : null;
  if (typeof v !== 'string') return null;
  const s = v.trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  return Number(s);
}

const sum = (r: Record<PillarId, number>) => PILLAR_IDS.reduce((a, k) => a + r[k], 0);
const round1 = (n: number) => Math.round(n * 10) / 10;

export interface Totals {
  money: number;
  hrs: number;
  moneyShare: Record<PillarId, number>; // 0..1 trên ngân sách
  hrsShare: Record<PillarId, number>; // 0..1 trên tổng giờ
  moneyLeft: number;
  hrsLeft: number;
}

export function totals(p: Plan): Totals {
  const money = round1(sum(p.money));
  const hrs = round1(sum(p.hrs));
  const moneyShare = rec(0);
  const hrsShare = rec(0);
  for (const k of PILLAR_IDS) {
    moneyShare[k] = p.budget > 0 ? p.money[k] / p.budget : 0;
    hrsShare[k] = p.hours > 0 ? p.hrs[k] / p.hours : 0;
  }
  return { money, hrs, moneyShare, hrsShare, moneyLeft: round1(p.budget - money), hrsLeft: round1(p.hours - hrs) };
}

export type Level = 'error' | 'warning' | 'info';
export interface Finding {
  rule: string;
  level: Level;
  message: string;
}

/** Quy tắc minh bạch – hiển thị nguyên văn cho người học. */
export const RULES: { id: string; level: Level; text: string }[] = [
  { id: 'R1', level: 'error', text: 'Tổng tiền phân bổ lớn hơn ngân sách giả định → lỗi.' },
  { id: 'R2', level: 'error', text: 'Tổng giờ phân bổ lớn hơn số giờ bồi dưỡng có thể huy động → lỗi.' },
  { id: 'R3', level: 'warning', text: 'Trụ cột 1 nhận hơn 60% ngân sách trong khi trụ cột 3 hoặc 4 tự đánh giá "Yếu" → cảnh báo mua thiết bị nhưng thiếu học liệu và kỹ năng vận hành.' },
  { id: 'R4', level: 'warning', text: 'Trụ cột tự đánh giá "Yếu" nhận dưới 15% ngân sách và dưới 15% giờ bồi dưỡng → cảnh báo bỏ quên điểm yếu.' },
  { id: 'R5', level: 'warning', text: 'Trụ cột 4 nhận dưới 25% giờ bồi dưỡng → cảnh báo công nghệ không tự thay đổi cách dạy và cách quản trị.' },
  { id: 'R6', level: 'warning', text: 'Có tiền cho LMS nhưng trụ cột 3 không có tiền và không có giờ → cảnh báo nền tảng rỗng nội dung.' },
  { id: 'R7', level: 'warning', text: 'Trụ cột không nhận tiền cũng không nhận giờ → cảnh báo bốn trụ cột cần đi cùng nhau.' },
  { id: 'R8', level: 'info', text: 'Còn tiền hoặc giờ chưa phân bổ → ghi nhận là dự phòng.' },
];

const pct = (r: number) => `${Math.round(r * 100)}%`;
export const fmtNum = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 1 });

export function validatePlan(p: Plan): Finding[] {
  const out: Finding[] = [];
  if (!(p.budget > 0)) out.push({ rule: 'R0', level: 'error', message: 'Ngân sách giả định phải lớn hơn 0 triệu đồng.' });
  if (!(p.hours >= 0)) out.push({ rule: 'R0', level: 'error', message: 'Số giờ bồi dưỡng không được âm.' });
  for (const k of PILLAR_IDS) {
    if (!(p.money[k] >= 0) || !Number.isFinite(p.money[k])) out.push({ rule: 'R0', level: 'error', message: `Tiền cho "${pillarName(k)}" phải là số không âm.` });
    if (!(p.hrs[k] >= 0) || !Number.isFinite(p.hrs[k])) out.push({ rule: 'R0', level: 'error', message: `Giờ cho "${pillarName(k)}" phải là số không âm.` });
  }
  return out;
}

export function analyze(p: Plan): Finding[] {
  const out = validatePlan(p);
  if (out.length) return out;
  const t = totals(p);
  if (t.money > p.budget)
    out.push({ rule: 'R1', level: 'error', message: `Tổng phân bổ ${fmtNum(t.money)} triệu đồng vượt ngân sách ${fmtNum(p.budget)} triệu đồng (thừa ${fmtNum(round1(t.money - p.budget))} triệu). Giảm bớt trước khi xuất lộ trình.` });
  if (t.hrs > p.hours)
    out.push({ rule: 'R2', level: 'error', message: `Tổng ${fmtNum(t.hrs)} giờ bồi dưỡng vượt khả năng huy động ${fmtNum(p.hours)} giờ (thừa ${fmtNum(round1(t.hrs - p.hours))} giờ).` });
  const weak34 = (['hoc-lieu', 'phuong-phap'] as PillarId[]).filter((k) => p.status[k] === 'yeu');
  if (t.moneyShare['thiet-bi'] > 0.6 && weak34.length)
    out.push({ rule: 'R3', level: 'warning', message: `Dồn ${pct(t.moneyShare['thiet-bi'])} ngân sách vào thiết bị trong khi ${weak34.map((k) => `"${pillarName(k)}"`).join(' và ')} đang yếu: mua thiết bị nhưng thiếu học liệu và kỹ năng vận hành.` });
  for (const k of PILLAR_IDS) {
    if (p.status[k] === 'yeu' && t.moneyShare[k] < 0.15 && t.hrsShare[k] < 0.15)
      out.push({ rule: 'R4', level: 'warning', message: `"${pillarName(k)}" tự đánh giá Yếu nhưng chỉ nhận ${pct(t.moneyShare[k])} ngân sách và ${pct(t.hrsShare[k])} giờ: điểm yếu dễ bị bỏ quên.` });
  }
  if (p.hours > 0 && t.hrsShare['phuong-phap'] < 0.25)
    out.push({ rule: 'R5', level: 'warning', message: `Trụ cột 4 chỉ nhận ${pct(t.hrsShare['phuong-phap'])} giờ bồi dưỡng: công nghệ không tự thay đổi cách dạy và cách quản trị.` });
  if (p.money.lms > 0 && p.money['hoc-lieu'] === 0 && p.hrs['hoc-lieu'] === 0)
    out.push({ rule: 'R6', level: 'warning', message: 'Có tiền cho LMS nhưng không đầu tư học liệu: nền tảng sẽ thiếu nội dung để dùng.' });
  for (const k of PILLAR_IDS) {
    if (p.money[k] === 0 && p.hrs[k] === 0)
      out.push({ rule: 'R7', level: 'warning', message: `"${pillarName(k)}" chưa nhận tiền và giờ: bốn trụ cột cần đi cùng nhau, trường thông minh không chỉ là một trụ cột.` });
  }
  if (t.moneyLeft > 0 || t.hrsLeft > 0) {
    const parts = [t.moneyLeft > 0 ? `${fmtNum(t.moneyLeft)} triệu đồng` : '', t.hrsLeft > 0 ? `${fmtNum(t.hrsLeft)} giờ` : ''].filter(Boolean);
    out.push({ rule: 'R8', level: 'info', message: `Còn ${parts.join(' và ')} chưa phân bổ, ghi là dự phòng.` });
  }
  return out;
}

export const hasErrors = (f: Finding[]) => f.some((x) => x.level === 'error');

// ----- Lộ trình 3 giai đoạn -----
export const PHASES = [
  { id: 'gd1', title: 'Giai đoạn 1 – Năm 1: nền tảng và con người' },
  { id: 'gd2', title: 'Giai đoạn 2 – Năm 2–3: thí điểm có đánh giá' },
  { id: 'gd3', title: 'Giai đoạn 3 – Năm 4–5: nhân rộng theo điều kiện' },
] as const;

/**
 * Quy tắc chia nguồn lực theo giai đoạn (%, minh bạch):
 * - Trụ cột "Yếu": 50 / 30 / 20 – ưu tiên khắc phục sớm.
 * - "Trung bình": 30 / 40 / 30.
 * - "Khá": 20 / 40 / 40 – duy trì, nhân rộng sau.
 * - Riêng thiết bị chưa "Yếu": 20 / 40 / 40 – mua theo kết quả thí điểm, không mua trước.
 */
export function phaseSplit(id: PillarId, s: Status): [number, number, number] {
  if (id === 'thiet-bi' && s !== 'yeu') return [20, 40, 40];
  if (s === 'yeu') return [50, 30, 20];
  if (s === 'kha') return [20, 40, 40];
  return [30, 40, 30];
}

/** Chia một lượng theo tỷ lệ, làm tròn 0,1; phần dư dồn vào giai đoạn cuối để tổng khớp. */
export function splitAmount(total: number, split: [number, number, number]): [number, number, number] {
  const a = round1((total * split[0]) / 100);
  const b = round1((total * split[1]) / 100);
  return [a, b, round1(total - a - b)];
}

export interface PhaseLine {
  pillar: PillarId;
  money: number;
  hrs: number;
  action: string;
}
export interface Phase {
  id: (typeof PHASES)[number]['id'];
  title: string;
  lines: PhaseLine[];
  money: number;
  hrs: number;
  focus: string;
  gate: string;
}

const ACTIONS: Record<PillarId, Record<Status, [string, string, string]>> = {
  'thiet-bi': {
    yeu: ['Khắc phục hạ tầng tối thiểu: mạng, thiết bị trình chiếu cho phòng thí điểm.', 'Bổ sung thiết bị cho lớp thí điểm theo nhu cầu đã đo.', 'Mở rộng thiết bị khi thí điểm đạt tiêu chí; lập lịch bảo trì.'],
    'trung-binh': ['Kiểm kê, bảo trì thiết bị hiện có; lập danh mục và lịch sử dụng.', 'Bổ sung có chọn lọc cho lớp thí điểm.', 'Đầu tư theo kết quả đánh giá hiệu quả sử dụng.'],
    kha: ['Tối ưu lịch sử dụng thiết bị hiện có.', 'Bổ sung có chọn lọc cho lớp thí điểm.', 'Thay thế theo vòng đời, dựa trên số liệu sử dụng.'],
  },
  lms: {
    yeu: ['Chọn một nền tảng LMS, cấp tài khoản công vụ, phân quyền.', 'Thí điểm học phần mẫu ở 1–2 tổ, thu phản hồi.', 'Nhân rộng học phần đạt yêu cầu ra các tổ.'],
    'trung-binh': ['Chuẩn hóa cấu trúc lớp và quy ước đặt tên trên LMS.', 'Thí điểm giao bài – phản hồi trên LMS ở khối được chọn.', 'Nhân rộng quy trình đã kiểm chứng.'],
    kha: ['Rà soát quyền truy cập và sao lưu.', 'Thí điểm tích hợp dữ liệu học tập giả lập vào dashboard.', 'Nhân rộng theo điều kiện và chuẩn áp dụng.'],
  },
  'hoc-lieu': {
    yeu: ['Lập kho học liệu có phiên bản, giấy phép; bồi dưỡng GV tạo học liệu và dùng AI sư phạm có kiểm chứng.', 'Thí điểm học liệu số ở bài dạy được chọn, PLC phản biện.', 'Nhân rộng học liệu đã qua phản biện.'],
    'trung-binh': ['Rà soát học liệu hiện có theo yêu cầu cần đạt và quyền sử dụng.', 'Thí điểm học liệu số có đánh giá trước/sau.', 'Nhân rộng học liệu đạt yêu cầu.'],
    kha: ['Duy trì kho học liệu, cập nhật phiên bản.', 'Thí điểm học liệu nâng cao, mô phỏng tương tác.', 'Chia sẻ học liệu qua cộng đồng chuyên môn.'],
  },
  'phuong-phap': {
    yeu: ['Bồi dưỡng phương pháp sư phạm số và quản trị dữ liệu cho cán bộ quản lý, tổ trưởng; lập nhóm nòng cốt.', 'Dự giờ có phiếu tiêu chí, coaching cho GV thí điểm.', 'Nhân rộng qua bồi dưỡng đồng đẳng do nhóm nòng cốt dẫn.'],
    'trung-binh': ['Bồi dưỡng theo nhu cầu tự đánh giá; thống nhất quy trình quản trị số.', 'Thí điểm dạy học kết hợp, dự giờ – phản hồi.', 'Nhân rộng mô hình đã đánh giá.'],
    kha: ['Duy trì sinh hoạt chuyên môn theo nghiên cứu bài học.', 'Thí điểm mô hình mới (lớp học đảo ngược, STEM phù hợp lứa tuổi).', 'Nhân rộng và đánh giá tác động.'],
  },
};

const FOCUS = [
  'Ưu tiên con người: bồi dưỡng, quy trình, chọn nền tảng; khắc phục trụ cột yếu. Đo baseline trước khi đầu tư lớn.',
  'Thí điểm ở phạm vi nhỏ (1–2 tổ/khối), có tiêu chí đánh giá, baseline và mẫu đo; ghi minh chứng.',
  'Chỉ nhân rộng phần đã đạt tiêu chí ở giai đoạn 2, theo điều kiện và chuẩn áp dụng; phần chưa đạt thì điều chỉnh.',
];
const GATE = [
  'Điều kiện chuyển giai đoạn: có nhóm nòng cốt, có baseline, có kế hoạch thí điểm được duyệt.',
  'Điều kiện chuyển giai đoạn: báo cáo đánh giá thí điểm có số liệu trước/sau và ý kiến người dùng.',
  'Điều kiện duy trì: theo dõi hiệu quả sử dụng hằng năm; đối chiếu văn bản hướng dẫn hiện hành.',
];

export function roadmap(p: Plan): Phase[] {
  const order = [...PILLARS].sort((a, b) => {
    const w = (s: Status) => (s === 'yeu' ? 0 : s === 'trung-binh' ? 1 : 2);
    return w(p.status[a.id]) - w(p.status[b.id]) || a.no - b.no;
  });
  return PHASES.map((ph, i) => {
    const lines: PhaseLine[] = (i === 0 ? order : PILLARS).map((pl) => {
      const split = phaseSplit(pl.id, p.status[pl.id]);
      return {
        pillar: pl.id,
        money: splitAmount(p.money[pl.id], split)[i],
        hrs: splitAmount(p.hrs[pl.id], split)[i],
        action: ACTIONS[pl.id][p.status[pl.id]][i],
      };
    });
    return {
      id: ph.id,
      title: ph.title,
      lines,
      money: round1(lines.reduce((a, l) => a + l.money, 0)),
      hrs: round1(lines.reduce((a, l) => a + l.hrs, 0)),
      focus: FOCUS[i],
      gate: GATE[i],
    };
  });
}

const cell = (s: string) => s.replace(/\|/g, '\\|');

/** Khung lộ trình Markdown để đưa vào đề án P7 (phần nội dung trụ cột, lộ trình, dự toán). */
export function toMarkdown(p: Plan, school = 'Trường Minh Họa'): string {
  const t = totals(p);
  const f = analyze(p);
  const L: string[] = [];
  L.push(`# Khung lộ trình trường học thông minh 2026–2030 – ${school} (giả lập)`, '');
  L.push(`> ${DISCLAIMER}`, '> Bản nháp từ Lab L12, dữ liệu giả định; số liệu cần người lập đề án thay bằng số thật và người có thẩm quyền duyệt.', '');
  L.push('## 1. Hiện trạng tự đánh giá và phân bổ nguồn lực', '');
  L.push(`Ngân sách giả định: ${fmtNum(p.budget)} triệu đồng. Giờ bồi dưỡng có thể huy động: ${fmtNum(p.hours)} giờ.`, '');
  L.push('| Trụ cột | Hiện trạng (tự đánh giá) | Ngân sách (triệu đồng) | Tỷ lệ ngân sách | Giờ bồi dưỡng | Tỷ lệ giờ |', '|---|---|---:|---:|---:|---:|');
  for (const pl of PILLARS)
    L.push(`| (${pl.no}) ${pl.name} | ${STATUS_LABEL[p.status[pl.id]]} | ${fmtNum(p.money[pl.id])} | ${pct(t.moneyShare[pl.id])} | ${fmtNum(p.hrs[pl.id])} | ${pct(t.hrsShare[pl.id])} |`);
  L.push(`| **Tổng** | | **${fmtNum(t.money)}** | ${pct(p.budget > 0 ? t.money / p.budget : 0)} | **${fmtNum(t.hrs)}** | ${pct(p.hours > 0 ? t.hrs / p.hours : 0)} |`, '');
  L.push('## 2. Đánh đổi và rủi ro (theo quy tắc của lab)', '');
  if (!f.length) L.push('- Không có cảnh báo theo bộ quy tắc.');
  const lv: Record<Level, string> = { error: 'LỖI', warning: 'CẢNH BÁO', info: 'GHI NHẬN' };
  f.forEach((x) => L.push(`- **${lv[x.level]} (${x.rule}):** ${x.message}`));
  L.push('', '## 3. Lộ trình 3 giai đoạn', '');
  for (const ph of roadmap(p)) {
    L.push(`### ${ph.title}`, '', `Trọng tâm: ${ph.focus}`, '');
    L.push('| Trụ cột | Hoạt động đề xuất | Ngân sách (triệu đồng) | Giờ bồi dưỡng |', '|---|---|---:|---:|');
    ph.lines.forEach((l) => L.push(`| ${cell(pillarName(l.pillar))} | ${cell(l.action)} | ${fmtNum(l.money)} | ${fmtNum(l.hrs)} |`));
    L.push(`| **Cộng giai đoạn** | | **${fmtNum(ph.money)}** | **${fmtNum(ph.hrs)}** |`, '', `${ph.gate}`, '');
  }
  L.push('## 4. Việc cần làm tiếp khi đưa vào đề án P7', '');
  L.push('- Bổ sung căn cứ đã kiểm chứng (số hiệu, ngày, hiệu lực) và thực trạng có minh chứng.');
  L.push('- Viết mục tiêu SMART cho từng giai đoạn; gắn RACI cho từng hoạt động.');
  L.push('- Thay số giả định bằng dự toán thật; nêu rủi ro và phương án dự phòng.');
  L.push('', '---', '', 'Quy tắc chia theo giai đoạn: trụ cột Yếu 50/30/20%; Trung bình 30/40/30%; Khá 20/40/40%; thiết bị chưa Yếu 20/40/40% (mua theo kết quả thí điểm).', '');
  return L.join('\n');
}

/** Kiểm tra cấu trúc khi khôi phục từ bộ nhớ trình duyệt. */
export function restorePlan(v: unknown): Plan | null {
  if (typeof v !== 'object' || v === null) return null;
  const o = v as Record<string, unknown>;
  const num = (x: unknown) => typeof x === 'number' && Number.isFinite(x) && x >= 0;
  const r = (x: unknown) => typeof x === 'object' && x !== null && PILLAR_IDS.every((k) => num((x as Record<string, unknown>)[k]));
  const st = (x: unknown) => typeof x === 'object' && x !== null && PILLAR_IDS.every((k) => ['yeu', 'trung-binh', 'kha'].includes((x as Record<string, unknown>)[k] as string));
  if (!num(o.budget) || !num(o.hours) || !r(o.money) || !r(o.hrs) || !st(o.status)) return null;
  return clonePlan(o as unknown as Plan);
}
