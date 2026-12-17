import { detectPii, type PiiFinding } from './pii';

export interface SchoolProfile {
  schoolName: string;
  location: string;
  scale: string;
  authorName: string;
  approverName: string;
  dateStr: string;
  extraContext: string;
}

export interface SampleMetaForPersonalize {
  id: string;
  title: string;
  level: string;
  levelLabel: string;
  productType: string;
  school: string;
  aiLevel: number;
  aiLevelLabel: string;
  portfolioId?: string;
  roles: string[];
  reviewChecklist: string[];
  commonMistakes: string[];
}

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  schoolName: '',
  location: '',
  scale: '',
  authorName: '',
  approverName: 'Hiệu trưởng',
  dateStr: '',
  extraContext: '',
};

/**
 * Lấy tên trường hư cấu đứng đầu chuỗi `school` (trước dấu phẩy đầu tiên)
 * để thay thế chính xác bằng tên trường của học viên.
 */
export function extractSampleSchoolName(schoolField: string): string {
  const first = schoolField.split(',')[0]?.trim() ?? '';
  return first.replace(/\s*\((?:hư cấu|giả lập)\)\s*/gi, '').trim();
}

/**
 * Quét dữ liệu nhạy cảm (SĐT, CCCD, email thật) trong thông tin trường học viên nhập.
 */
export function checkProfilePii(profile: SchoolProfile): {
  blocking: PiiFinding[];
  warnings: PiiFinding[];
} {
  const combined = [
    profile.schoolName,
    profile.location,
    profile.scale,
    profile.authorName,
    profile.approverName,
    profile.extraContext,
  ].join('\n');
  const findings = detectPii(combined);
  return {
    blocking: findings.filter((f) => f.blocking),
    warnings: findings.filter((f) => !f.blocking),
  };
}

/**
 * Trích phần thân sản phẩm chính (`## 2. Sản phẩm mẫu` đến trước `## 3.`) từ Markdown gốc.
 */
export function extractProductSection(rawBody: string): string {
  const m = rawBody.match(/##\s*2\.\s*Sản phẩm mẫu([\s\S]*?)(?=\n##\s*3\.|$)/i);
  return m ? m[1].trim() : rawBody.trim();
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceSchoolName(text: string, sampleSchoolName: string, userSchoolName: string): string {
  if (!sampleSchoolName || !userSchoolName.trim()) return text;
  const re = new RegExp(escapeRegExp(sampleSchoolName), 'gi');
  return text.replace(re, userSchoolName.trim());
}

/**
 * Tạo tệp Markdown cá nhân hóa sẵn cho trường của học viên.
 */
export function buildPersonalizedMarkdown(
  meta: SampleMetaForPersonalize,
  rawBody: string,
  profile: SchoolProfile,
): string {
  const schoolName = profile.schoolName.trim() || '[Điền tên trường của bạn]';
  const location = profile.location.trim() || '[Điền địa bàn / số điểm trường]';
  const scale = profile.scale.trim() || '[Điền quy mô lớp, học sinh/trẻ, giáo viên]';
  const author = profile.authorName.trim() || '[Điền người lập]';
  const approver = profile.approverName.trim() || 'Hiệu trưởng';
  const dateStr = profile.dateStr.trim() || new Date().toLocaleDateString('vi-VN');
  const extra = profile.extraContext.trim();

  const sampleSchool = extractSampleSchoolName(meta.school);
  const productBody = replaceSchoolName(extractProductSection(rawBody), sampleSchool, schoolName);

  const lines: string[] = [
    `# ${meta.productType.toUpperCase()} – ${schoolName.toUpperCase()}`,
    '',
    `- **Đơn vị:** ${schoolName} (${location})`,
    `- **Cấp học:** ${meta.levelLabel}`,
    `- **Quy mô:** ${scale}`,
    `- **Người lập:** ${author} · **Người duyệt:** ${approver} · **Ngày lập:** ${dateStr}`,
    meta.portfolioId ? `- **Sản phẩm đầu ra:** ${meta.portfolioId}` : '',
    extra ? `- **Đặc thù đơn vị:** ${extra}` : '',
    '- **Trạng thái:** Bản dự thảo cá nhân hóa (cần điền số liệu thật của đơn vị và trình duyệt trước khi ban hành)',
    '',
    '---',
    '',
    '## Nội dung sản phẩm (thay số liệu giả lập bằng số liệu thật của trường bạn)',
    '',
    productBody,
    '',
    '---',
    '',
    '## Checklist tự kiểm tra trước khi nộp / trình duyệt',
    '',
    ...meta.reviewChecklist.map((c) => `- [ ] ${c}`),
    '',
    '## Lỗi thường gặp cần tránh',
    '',
    ...meta.commonMistakes.map((m) => `- ${m}`),
    '',
    '---',
    '',
    `**Người lập:** ${author}  |  **Người duyệt:** ${approver}  |  **Ngày:** ${dateStr}`,
  ];

  return lines.filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Tạo tài liệu HTML tương thích Microsoft Word (.doc) với bảng có viền,
 * căn đều hai bên (justify), cỡ chữ 13pt Times New Roman, khung ký duyệt.
 */
export function buildPersonalizedWordHtml(
  meta: SampleMetaForPersonalize,
  renderedHtml: string,
  profile: SchoolProfile,
): string {
  const schoolName = profile.schoolName.trim() || '[Điền tên trường của bạn]';
  const location = profile.location.trim() || '[Điền địa bàn / số điểm trường]';
  const scale = profile.scale.trim() || '[Điền quy mô lớp, học sinh/trẻ, giáo viên]';
  const author = profile.authorName.trim() || '[Điền người lập]';
  const approver = profile.approverName.trim() || 'Hiệu trưởng';
  const dateStr = profile.dateStr.trim() || new Date().toLocaleDateString('vi-VN');
  const extra = profile.extraContext.trim();

  const sampleSchool = extractSampleSchoolName(meta.school);
  const personalizedBody = replaceSchoolName(renderedHtml, sampleSchool, schoolName);

  const checklistHtml = meta.reviewChecklist
    .map((c) => `<li>☐ ${escapeHtml(c)}</li>`)
    .join('\n');

  return `\uFEFF<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="vi">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(meta.productType)} – ${escapeHtml(schoolName)}</title>
<style>
  @page { size: A4; margin: 2cm 2cm 2cm 2.5cm; }
  body { font-family: "Times New Roman", serif; font-size: 13pt; line-height: 1.45; color: #111; }
  h1 { font-size: 15pt; text-align: center; text-transform: uppercase; margin: 0 0 8pt; color: #0f2242; }
  h2 { font-size: 13.5pt; margin: 14pt 0 6pt; color: #0f2242; }
  h3 { font-size: 13pt; margin: 10pt 0 4pt; }
  p, li { text-align: justify; margin: 4pt 0; }
  table { border-collapse: collapse; width: 100%; margin: 8pt 0; font-size: 11.5pt; }
  th, td { border: 1px solid #333; padding: 5pt 6pt; text-align: left; vertical-align: top; }
  th { background: #e6f4f1; font-weight: bold; }
  .meta-box { border: 1px solid #0f766e; background: #f4fbfa; padding: 8pt 10pt; margin: 8pt 0 12pt; font-size: 12pt; }
  .meta-box p { margin: 2pt 0; text-align: left; }
  .sig-table { border: 0; margin-top: 20pt; }
  .sig-table td { border: 0; text-align: center; width: 50%; padding-top: 8pt; }
  .note-foot { font-size: 11pt; font-style: italic; color: #444; margin-top: 12pt; }
</style>
</head>
<body>
  <h1>${escapeHtml(meta.productType)}</h1>
  <div class="meta-box">
    <p><strong>Đơn vị:</strong> ${escapeHtml(schoolName)} (${escapeHtml(location)}) · <strong>Cấp học:</strong> ${escapeHtml(meta.levelLabel)}</p>
    <p><strong>Quy mô:</strong> ${escapeHtml(scale)}</p>
    <p><strong>Người lập:</strong> ${escapeHtml(author)} · <strong>Người duyệt:</strong> ${escapeHtml(approver)} · <strong>Ngày lập:</strong> ${escapeHtml(dateStr)}${meta.portfolioId ? ` · <strong>Hồ sơ:</strong> ${escapeHtml(meta.portfolioId)}` : ''}</p>
    ${extra ? `<p><strong>Đặc thù đơn vị:</strong> ${escapeHtml(extra)}</p>` : ''}
    <p><em>Trạng thái: Bản dự thảo cá nhân hóa – cần thay số liệu giả lập bằng số liệu thật của trường và trình duyệt trước khi ban hành.</em></p>
  </div>

  ${personalizedBody}

  <h2>Tự kiểm tra trước khi nộp / trình duyệt</h2>
  <ul style="list-style:none;padding-left:0">${checklistHtml}</ul>

  <table class="sig-table">
    <tr>
      <td><strong>NGƯỜI LẬP</strong><br /><em>(Ký, ghi rõ họ tên)</em><br /><br /><br />${escapeHtml(author)}</td>
      <td><em>Ngày ${escapeHtml(dateStr)}</em><br /><strong>NGƯỜI PHÊ DUYỆT</strong><br /><em>(Ký, đóng dấu)</em><br /><br /><br />${escapeHtml(approver)}</td>
    </tr>
  </table>
  <p class="note-foot">Xuất từ EDU AI Leadership Hub – Bản dự thảo cá nhân hóa, không chứa dữ liệu cá nhân thật của học sinh/trẻ em.</p>
</body>
</html>`;
}

/**
 * Sinh câu lệnh Prompt R-C-T-I-F cá nhân hóa để học viên dán vào công cụ AI được phép
 * tạo nhanh bản nháp theo đúng trường của mình.
 */
export function buildPersonalizedPrompt(
  meta: SampleMetaForPersonalize,
  rawBody: string,
  profile: SchoolProfile,
): string {
  const schoolName = profile.schoolName.trim() || '[Điền tên trường của bạn]';
  const location = profile.location.trim() || '[Điền địa bàn / số điểm trường]';
  const scale = profile.scale.trim() || '[Điền quy mô lớp, học sinh/trẻ, giáo viên]';
  const author = profile.authorName.trim() || 'Cán bộ quản lý / Tổ trưởng chuyên môn';
  const approver = profile.approverName.trim() || 'Hiệu trưởng';
  const extra = profile.extraContext.trim() || 'Chưa ghi chú thêm (nếu thiếu thông tin nào, hãy hỏi tôi trước khi bịa số liệu).';

  const productExcerpt = extractProductSection(rawBody).slice(0, 1400);
  const aiCaution =
    meta.aiLevel === 0
      ? '[LƯU Ý AN TOÀN: Sản phẩm này khuyến nghị làm trực tiếp không dùng AI nếu có dữ liệu nhạy cảm. Chỉ dán prompt này khi đã ẩn danh hoàn toàn, dùng AI để gợi ý cấu trúc/bố cục, không nhập tên hay số liệu cá nhân học sinh.]\n\n'
      : '';

  return `${aiCaution}R (Vai trò): Bạn là trợ lý soạn thảo văn bản quản trị giáo dục hỗ trợ ${author} tại ${schoolName} (cấp ${meta.levelLabel}).

C (Bối cảnh trường của tôi):
- Tên trường: ${schoolName}
- Địa bàn / điểm trường: ${location}
- Quy mô: ${scale}
- Người phê duyệt cuối cùng: ${approver}
- Đặc thù riêng của trường: ${extra}

T (Nhiệm vụ):
Hãy soạn bản dự thảo "${meta.productType}"${meta.portfolioId ? ` (phục vụ Hồ sơ ${meta.portfolioId})` : ''} phù hợp thực tế trường tôi, bám sát cấu trúc mẫu chuẩn dưới đây nhưng điều chỉnh toàn bộ bối cảnh, bảng biểu, người phụ trách và tiến độ cho khớp quy mô trường tôi.

I (Ràng buộc bắt buộc):
1. KHÔNG bịa số liệu thật, tên người thật, số điện thoại, CCCD hay văn bản pháp quy hết hiệu lực (lưu ý: Nghị định 13/2023 đã hết hiệu lực từ 01/01/2026, dùng Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP). Nếu thiếu dữ kiện nào, đánh dấu rõ [CẦN TRƯỜNG ĐIỀN].
2. Bảo đảm đạt đủ các tiêu chí kiểm tra sau:
${meta.reviewChecklist.map((c, i) => `   ${i + 1}. ${c}`).join('\n')}
3. Tránh tuyệt đối các lỗi thường gặp sau:
${meta.commonMistakes.map((m) => `   - ${m}`).join('\n')}
4. Đầu ra chỉ là BẢN DỰ THẢO để ${approver} rà soát và phê duyệt, không tự ký duyệt hay tự gửi.

F (Định dạng đầu ra):
Trình bày bằng tiếng Việt rõ ràng, câu ngắn, bảng Markdown đầy đủ cột (có mẫu số với mọi tỷ lệ %), kèm phần ký duyệt cho ${author} và ${approver}.

---
KHUNG MẪU CHUẨN THAM KHẢO (trích từ sản phẩm mẫu cấp ${meta.levelLabel}):
${productExcerpt}${extractProductSection(rawBody).length > 1400 ? '\n...(giữ nguyên cấu trúc các bảng và phần tiếp theo)...' : ''}`;
}
