/**
 * Logic Lab L01 – Tự đánh giá chuyển đổi số bằng minh chứng (Buổi 1, mục 04 + mục 12 Master Prompt V2).
 * Quy tắc: chỉ đếm Có / Thiếu / Chưa kiểm tra và chỉ ra minh chứng cần ưu tiên; KHÔNG tính điểm, KHÔNG gán mức độ chính thức.
 * Mầm non luôn mang nhãn bộ tự đánh giá nội bộ (QĐ 1904 là quy định kỹ thuật dữ liệu, không phải chuẩn mức độ).
 * Không đụng DOM; giao diện ở src/components/labs/L01.astro.
 */
export type Level = 'MN' | 'TH' | 'THCS' | 'THPT';
export type Status = 'co' | 'thieu' | 'chua';

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'MN', label: 'Mầm non' },
  { id: 'TH', label: 'Tiểu học' },
  { id: 'THCS', label: 'Trung học cơ sở' },
  { id: 'THPT', label: 'Trung học phổ thông' },
];

export const STATUS_LABEL: Record<Status, string> = { co: 'Có', thieu: 'Thiếu', chua: 'Chưa kiểm tra' };

export const isLevel = (v: unknown): v is Level => v === 'MN' || v === 'TH' || v === 'THCS' || v === 'THPT';
export const isStatus = (v: unknown): v is Status => v === 'co' || v === 'thieu' || v === 'chua';

export interface Evidence {
  id: string;
  text: string;
}

/** 10 minh chứng giả lập cho mỗi cấp học (Trường Minh Họa). */
export const EVIDENCE: Record<Level, Evidence[]> = {
  MN: [
    { id: 'mn-01', text: 'Có kế hoạch ứng dụng công nghệ và chuyển đổi số năm học được hiệu trưởng duyệt' },
    { id: 'mn-02', text: 'Phần mềm quản lý dinh dưỡng, khẩu phần ăn bán trú được cập nhật hằng ngày' },
    { id: 'mn-03', text: 'Sổ theo dõi sức khỏe, cân đo của trẻ lưu trên phần mềm, có phân quyền' },
    { id: 'mn-04', text: 'Sổ thu chi, thu phí không dùng tiền mặt có đối soát hằng tháng' },
    { id: 'mn-05', text: 'Kênh kết nối phụ huynh chính thức có quy ước giờ liên hệ và người trả lời' },
    { id: 'mn-06', text: 'Thực đơn tuần được thông báo cho phụ huynh đúng hạn trên kênh chính thức' },
    { id: 'mn-07', text: 'Phiếu đồng ý của phụ huynh về việc chia sẻ hình ảnh trẻ' },
    { id: 'mn-08', text: 'Kho học liệu số "chơi mà học" sắp theo chủ đề và độ tuổi' },
    { id: 'mn-09', text: 'Hồ sơ điện tử của tổ chuyên môn nhà trẻ, mẫu giáo' },
    { id: 'mn-10', text: 'Danh sách giáo viên, nhân viên đã được bồi dưỡng kỹ năng số trong năm học' },
  ],
  TH: [
    { id: 'th-01', text: 'Có kế hoạch chuyển đổi số năm học được duyệt' },
    { id: 'th-02', text: 'Hồ sơ điện tử của tổ chuyên môn (kế hoạch tổ, biên bản sinh hoạt chuyên môn)' },
    { id: 'th-03', text: 'Học bạ số của học sinh được ký số và lưu trữ theo hướng dẫn' },
    { id: 'th-04', text: 'Sổ liên lạc điện tử với phụ huynh, có quy ước giờ liên hệ' },
    { id: 'th-05', text: 'Cơ sở dữ liệu ngành cập nhật đủ học sinh, giáo viên, lớp học' },
    { id: 'th-06', text: 'Kho học liệu số các khối lớp 1–5 có phân quyền truy cập' },
    { id: 'th-07', text: 'Cây thư mục dùng chung cho 5 khối theo quy ước đặt tên thống nhất' },
    { id: 'th-08', text: 'Danh sách giáo viên đã được bồi dưỡng năng lực số trong năm học' },
    { id: 'th-09', text: 'Quy định bảo vệ dữ liệu cá nhân của học sinh đã được phổ biến cho giáo viên' },
    { id: 'th-10', text: 'Báo cáo sơ kết chuyển đổi số học kỳ I có số liệu và mẫu số rõ ràng' },
  ],
  THCS: [
    { id: 'thcs-01', text: 'Có kế hoạch chuyển đổi số năm học được duyệt' },
    { id: 'thcs-02', text: 'Hồ sơ điện tử của tổ chuyên môn' },
    { id: 'thcs-03', text: 'Sổ điểm điện tử và học bạ số khối 6–9 được cập nhật đúng hạn' },
    { id: 'thcs-04', text: 'Kế hoạch bài dạy điện tử lưu theo tổ, có tổ trưởng xem duyệt' },
    { id: 'thcs-05', text: 'Dữ liệu chuyên cần, rèn luyện cập nhật hằng tuần trên phần mềm quản lý' },
    { id: 'thcs-06', text: 'Quy tắc nhóm công vụ và nhóm lớp, có điều khoản không phê bình học sinh công khai' },
    { id: 'thcs-07', text: 'Quy trình phối hợp với gia đình phòng ngừa bắt nạt, có đầu mối tiếp nhận' },
    { id: 'thcs-08', text: 'Kế hoạch ứng phó sự cố truyền thông của nhà trường' },
    { id: 'thcs-09', text: 'Bảng kiểm kê phòng học có thiết bị trình chiếu và mạng ổn định' },
    { id: 'thcs-10', text: 'Biên bản kiểm tra nội bộ hồ sơ tổ thực hiện trên môi trường số' },
  ],
  THPT: [
    { id: 'thpt-01', text: 'Có kế hoạch chuyển đổi số năm học được duyệt' },
    { id: 'thpt-02', text: 'Hồ sơ điện tử của tổ chuyên môn' },
    { id: 'thpt-03', text: 'Học bạ số liên thông, ký số đúng thẩm quyền' },
    { id: 'thpt-04', text: 'Hướng dẫn tuyển sinh lớp 10 trực tuyến cho phụ huynh, học sinh' },
    { id: 'thpt-05', text: 'Bản đồ dữ liệu kết quả học tập và tư vấn hướng nghiệp (ai được xem, xem gì)' },
    { id: 'thpt-06', text: 'Hệ thống học tập trực tuyến có lớp học đang hoạt động' },
    { id: 'thpt-07', text: 'Công khai tài chính, cơ sở vật chất trên trang thông tin điện tử đúng hạn' },
    { id: 'thpt-08', text: 'Kênh giao tiếp một-một với phụ huynh, học sinh có quy ước' },
    { id: 'thpt-09', text: 'Quy chế an toàn thông tin và phân quyền tài khoản' },
    { id: 'thpt-10', text: 'Báo cáo chỉ số ôn thi tốt nghiệp có định nghĩa chỉ số và nguồn dữ liệu' },
  ],
};

export const MN_LABEL =
  'Bộ tự đánh giá nội bộ – không phải chuẩn mức độ CĐS; QĐ 1904/QĐ-BGDĐT là quy định kỹ thuật dữ liệu, không dùng làm chuẩn.';
export const PT_LABEL = 'Danh mục minh chứng tham chiếu QĐ 4725/QĐ-BGDĐT, cần đối chiếu bản gốc trước khi chấm.';
export const NO_SCORE_NOTE = 'Kết quả chỉ dùng để lập kế hoạch cải tiến nội bộ; lab không tính điểm và không xếp mức độ chính thức.';

/** Nhãn bắt buộc theo cấp học. */
export function levelLabel(level: Level): string {
  return level === 'MN' ? MN_LABEL : PT_LABEL;
}

export interface AssessmentSummary {
  level: Level;
  total: number;
  co: number;
  thieu: number;
  chua: number;
  /** Tối đa 3 minh chứng cần ưu tiên: thiếu trước, rồi chưa kiểm tra (giữ thứ tự danh mục). */
  priorities: (Evidence & { status: Status })[];
  label: string;
  note: string;
}

/** Tổng hợp tự đánh giá. Minh chứng chưa gắn trạng thái được tính là "Chưa kiểm tra". Không có điểm hay mức độ. */
export function summarizeAssessment(level: Level, statuses: Record<string, Status | undefined>): AssessmentSummary {
  const list = EVIDENCE[level];
  const withStatus = list.map((e) => ({ ...e, status: (isStatus(statuses[e.id]) ? statuses[e.id] : 'chua') as Status }));
  const count = (s: Status) => withStatus.filter((e) => e.status === s).length;
  const priorities = [...withStatus.filter((e) => e.status === 'thieu'), ...withStatus.filter((e) => e.status === 'chua')].slice(0, 3);
  return {
    level,
    total: list.length,
    co: count('co'),
    thieu: count('thieu'),
    chua: count('chua'),
    priorities,
    label: levelLabel(level),
    note: NO_SCORE_NOTE,
  };
}

/* ---------- Phần 2: kênh thông tin Công khai / Nội bộ / Riêng tư ---------- */
export type Channel = 'cong-khai' | 'noi-bo' | 'rieng-tu';
export const CHANNELS: { id: Channel; label: string; desc: string }[] = [
  { id: 'cong-khai', label: 'Công khai', desc: 'Trang thông tin điện tử, Fanpage, bảng tin – ai cũng xem được' },
  { id: 'noi-bo', label: 'Nội bộ', desc: 'Nhóm công vụ, hệ thống văn phòng điện tử – chỉ cán bộ, giáo viên' },
  { id: 'rieng-tu', label: 'Riêng tư', desc: 'Kênh một-một với phụ huynh hoặc người được phân quyền' },
];
export const CHANNEL_LABEL: Record<Channel, string> = { 'cong-khai': 'Công khai', 'noi-bo': 'Nội bộ', 'rieng-tu': 'Riêng tư' };
export const isChannel = (v: unknown): v is Channel => v === 'cong-khai' || v === 'noi-bo' || v === 'rieng-tu';

export interface InfoItem {
  id: string;
  text: string;
  correct: Channel;
  /** Có dữ liệu cá nhân của học sinh/phụ huynh → tuyệt đối không đưa lên kênh công khai. */
  personal: boolean;
  explain: string;
}

export const INFO_ITEMS: InfoItem[] = [
  { id: 'i1', text: 'Thực đơn tuần của bếp ăn bán trú', correct: 'cong-khai', personal: false, explain: 'Thông tin chung, phụ huynh cần biết, không chứa dữ liệu cá nhân nên đăng công khai.' },
  { id: 'i2', text: 'Lịch nghỉ lễ và lịch tựu trường', correct: 'cong-khai', personal: false, explain: 'Thông báo chung cho mọi gia đình; công khai giúp giảm câu hỏi lặp lại.' },
  { id: 'i3', text: 'Báo cáo công khai tài chính năm học (dự toán, quyết toán)', correct: 'cong-khai', personal: false, explain: 'Nội dung nhà trường phải công khai theo quy định; đăng đúng kênh, đúng hạn.' },
  { id: 'i4', text: 'Danh sách học sinh kèm số điện thoại phụ huynh', correct: 'rieng-tu', personal: true, explain: 'Dữ liệu cá nhân có thể dùng để liên hệ trực tiếp; chỉ người được phân quyền mới được xem.' },
  { id: 'i5', text: 'Kết quả khám sức khỏe của từng học sinh', correct: 'rieng-tu', personal: true, explain: 'Thông tin sức khỏe là dữ liệu nhạy cảm; chỉ gửi riêng cho gia đình và nhân viên y tế được giao.' },
  { id: 'i6', text: 'Nhận xét, điểm số của một học sinh', correct: 'rieng-tu', personal: true, explain: 'Trao đổi một-một với phụ huynh; không phê bình hay so sánh học sinh trên nhóm chung.' },
  { id: 'i7', text: 'Kế hoạch dự giờ của tổ chuyên môn', correct: 'noi-bo', personal: false, explain: 'Thông tin điều hành dành cho giáo viên; chia sẻ trong nhóm công vụ là đủ.' },
  { id: 'i8', text: 'Dự thảo biên bản họp hội đồng chưa phát hành', correct: 'noi-bo', personal: false, explain: 'Văn bản chưa duyệt chỉ lưu hành nội bộ; công bố khi đã ký và được phép phát hành.' },
];

export type Verdict = 'dung' | 'sai' | 'lo-du-lieu' | 'chua-chon';

export interface ChannelResult {
  id: string;
  text: string;
  chosen?: Channel;
  correct: Channel;
  verdict: Verdict;
  message: string;
}

/** Cảnh báo ngay khi một thông tin cá nhân bị đặt vào kênh công khai; trả null nếu không vi phạm. */
export function privacyAlert(itemId: string, channel: Channel | undefined): string | null {
  const it = INFO_ITEMS.find((x) => x.id === itemId);
  if (!it || !it.personal || channel !== 'cong-khai') return null;
  return `LỖI: "${it.text}" là thông tin cá nhân, không được đưa lên kênh công khai. Hãy chuyển sang kênh Riêng tư.`;
}

export function gradeChannels(assign: Record<string, Channel | undefined>) {
  const results: ChannelResult[] = INFO_ITEMS.map((it) => {
    const chosen = isChannel(assign[it.id]) ? assign[it.id] : undefined;
    const base = { id: it.id, text: it.text, chosen, correct: it.correct };
    if (!chosen) return { ...base, verdict: 'chua-chon' as Verdict, message: `Chưa chọn kênh. Gợi ý: ${CHANNEL_LABEL[it.correct]}.` };
    if (chosen === it.correct) return { ...base, verdict: 'dung' as Verdict, message: `Đúng. ${it.explain}` };
    const alert = privacyAlert(it.id, chosen);
    if (alert) return { ...base, verdict: 'lo-du-lieu' as Verdict, message: `${alert} ${it.explain}` };
    return { ...base, verdict: 'sai' as Verdict, message: `Chưa đúng: nên chọn ${CHANNEL_LABEL[it.correct]}. ${it.explain}` };
  });
  return {
    results,
    total: results.length,
    correctCount: results.filter((r) => r.verdict === 'dung').length,
    unanswered: results.filter((r) => r.verdict === 'chua-chon').length,
    privacyErrors: results.filter((r) => r.verdict === 'lo-du-lieu').map((r) => r.id),
  };
}

/* ---------- Phần 3: phản hồi khủng hoảng truyền thông 5 bước ---------- */
export interface CrisisStep {
  id: string;
  text: string;
  why: string;
}

export const CRISIS_SCENARIO =
  'Tối thứ Sáu, một tài khoản mạng xã hội đăng bài cho rằng nhiều học sinh Trường Minh Họa bị đau bụng sau bữa trưa bán trú, kèm ảnh chụp nhóm lớp. Bài viết đang được chia sẻ nhanh.';

/** Thứ tự đúng: xác minh → bảo vệ người liên quan → đầu mối → thông tin đã xác minh → theo dõi, điều chỉnh. */
export const CRISIS_STEPS: CrisisStep[] = [
  { id: 'xac-minh', text: 'Xác minh sự việc: ai, ở đâu, khi nào, bao nhiêu học sinh, nguồn tin từ đâu', why: 'Chưa xác minh thì mọi phát ngôn đều có thể sai và làm khủng hoảng lớn hơn.' },
  { id: 'bao-ve', text: 'Bảo vệ người liên quan: chăm sóc học sinh, báo gia đình, không lan truyền ảnh và tên học sinh', why: 'An toàn và quyền riêng tư của học sinh đặt trước chuyện hình ảnh nhà trường.' },
  { id: 'dau-moi', text: 'Chỉ định một đầu mối phát ngôn, các kênh khác không tự trả lời', why: 'Một đầu mối giúp thông tin thống nhất, tránh mỗi người nói một kiểu.' },
  { id: 'thong-tin', text: 'Đăng thông tin đã xác minh trên kênh chính thức: điều đã biết, việc đang làm, thời điểm cập nhật', why: 'Chỉ công bố điều đã kiểm chứng; nói rõ phần còn đang xác minh.' },
  { id: 'theo-doi', text: 'Theo dõi phản hồi, cập nhật và điều chỉnh; rút kinh nghiệm sau sự việc', why: 'Khủng hoảng chưa kết thúc khi đăng bài; cần theo dõi và cải tiến quy trình.' },
];
export const CRISIS_CORRECT = CRISIS_STEPS.map((s) => s.id);
/** Thứ tự xáo trộn ban đầu (cố định để kiểm thử được). */
export const CRISIS_START = ['thong-tin', 'dau-moi', 'theo-doi', 'xac-minh', 'bao-ve'];

export function isPermutation(order: string[]): boolean {
  return order.length === CRISIS_CORRECT.length && CRISIS_CORRECT.every((id) => order.includes(id));
}

/** Đổi chỗ phần tử tại vị trí i theo hướng dir (−1 lên, +1 xuống). Ra ngoài biên thì giữ nguyên. */
export function moveItem<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (i < 0 || i >= arr.length || j < 0 || j >= arr.length) return [...arr];
  const out = [...arr];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

/** Chuyển phần tử từ vị trí from sang vị trí to (dùng cho kéo thả). */
export function moveTo<T>(arr: T[], from: number, to: number): T[] {
  if (from < 0 || from >= arr.length || to < 0 || to >= arr.length) return [...arr];
  const out = [...arr];
  const [x] = out.splice(from, 1);
  out.splice(to, 0, x);
  return out;
}

export function gradeCrisis(order: string[]) {
  if (!isPermutation(order)) {
    return { valid: false, allCorrect: false, correctCount: 0, total: CRISIS_CORRECT.length, items: [], message: 'Thứ tự không hợp lệ: cần đủ 5 bước, mỗi bước một lần.' };
  }
  const items = order.map((id, i) => {
    const step = CRISIS_STEPS.find((s) => s.id === id)!;
    const expected = CRISIS_CORRECT.indexOf(id) + 1;
    const ok = expected === i + 1;
    return {
      id,
      text: step.text,
      position: i + 1,
      expected,
      ok,
      message: ok ? `Đúng vị trí ${i + 1}. ${step.why}` : `Đang ở vị trí ${i + 1}, nên ở vị trí ${expected}. ${step.why}`,
    };
  });
  const correctCount = items.filter((x) => x.ok).length;
  const allCorrect = correctCount === items.length;
  return {
    valid: true,
    allCorrect,
    correctCount,
    total: items.length,
    items,
    message: allCorrect
      ? 'Thứ tự đúng: xác minh → bảo vệ người liên quan → đầu mối → thông tin đã xác minh → theo dõi, điều chỉnh.'
      : order[0] !== 'xac-minh'
        ? `Mới đúng ${correctCount}/${items.length} vị trí. Lưu ý: luôn xác minh trước khi phát ngôn.`
        : `Mới đúng ${correctCount}/${items.length} vị trí. Xem gợi ý từng bước và sắp xếp lại.`,
  };
}

/* ---------- Xuất P1 dạng Markdown ---------- */
export interface P1Input {
  level: Level;
  statuses: Record<string, Status | undefined>;
  notes: Record<string, string | undefined>;
  channels: Record<string, Channel | undefined>;
  crisisOrder: string[];
  school?: string;
  date?: string;
}

const cell = (s: string) => s.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();

export function toMarkdownP1(p: P1Input): string {
  const school = p.school ?? 'Trường Minh Họa';
  const lv = LEVELS.find((x) => x.id === p.level)!;
  const sum = summarizeAssessment(p.level, p.statuses);
  const ch = gradeChannels(p.channels);
  const cr = gradeCrisis(p.crisisOrder);
  const L: string[] = [
    `# P1 – Tự đánh giá chuyển đổi số bằng minh chứng`,
    '',
    `- Đơn vị: ${school} (dữ liệu giả lập)`,
    `- Cấp học: ${lv.label}`,
    p.date ? `- Ngày lập: ${p.date}` : '',
    '',
    `> ${sum.label}`,
    `> ${sum.note}`,
    '',
    '## 1. Minh chứng',
    '',
    `Có: ${sum.co} · Thiếu: ${sum.thieu} · Chưa kiểm tra: ${sum.chua} (trên ${sum.total} minh chứng)`,
    '',
    '| # | Minh chứng | Trạng thái | Ghi chú minh chứng |',
    '|---|---|---|---|',
    ...EVIDENCE[p.level].map((e, i) => {
      const st = isStatus(p.statuses[e.id]) ? (p.statuses[e.id] as Status) : 'chua';
      return `| ${i + 1} | ${cell(e.text)} | ${STATUS_LABEL[st]} | ${cell(p.notes[e.id] ?? '')} |`;
    }),
    '',
    '### Minh chứng cần ưu tiên',
    '',
    ...(sum.priorities.length
      ? sum.priorities.map((e, i) => `${i + 1}. ${e.text} (${STATUS_LABEL[e.status]})`)
      : ['Không còn minh chứng thiếu hoặc chưa kiểm tra.']),
    '',
    '## 2. Kênh kết nối nhà trường – gia đình',
    '',
    `Đúng ${ch.correctCount}/${ch.total}${ch.privacyErrors.length ? ` · ${ch.privacyErrors.length} lỗi đưa thông tin cá nhân lên kênh công khai` : ''}`,
    '',
    '| Thông tin | Kênh đã chọn | Kênh phù hợp | Nhận xét |',
    '|---|---|---|---|',
    ...ch.results.map((r) => `| ${cell(r.text)} | ${r.chosen ? CHANNEL_LABEL[r.chosen] : '(chưa chọn)'} | ${CHANNEL_LABEL[r.correct]} | ${cell(r.message)} |`),
    '',
    '## 3. Phản hồi khủng hoảng truyền thông',
    '',
    `Tình huống: ${CRISIS_SCENARIO}`,
    '',
    ...(cr.valid ? cr.items.map((x) => `${x.position}. ${x.text} – ${x.ok ? 'đúng vị trí' : `nên ở vị trí ${x.expected}`}`) : [cr.message]),
    '',
    cr.message,
    '',
    'Người lập: ____________  Người duyệt: ____________',
  ];
  return L.filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n') + '\n';
}
