/**
 * Trình tạo tệp Word (.docx) thuần TypeScript (không phụ thuộc thư viện ngoài, chạy ngoại tuyến).
 * Đóng gói ZIP (phương thức Store) hợp chuẩn OOXML, mở được trên Microsoft Word, Google Docs và LibreOffice.
 */

export type DocBlock =
  | { kind: 'h1' | 'h2' | 'h3' | 'p' | 'li' | 'pre'; text: string }
  | { kind: 'table'; rows: string[][] };

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function xmlEsc(s: string): string {
  return s
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Đóng gói danh sách tệp thành mảng byte ZIP chuẩn (Store, cờ UTF-8). */
export function buildZip(entries: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;

  for (const e of entries) {
    const nameBytes = enc.encode(e.name);
    const crc = crc32(e.data);
    const len = e.data.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8
    lv.setUint16(8, 0, true); // Store
    lv.setUint32(14, crc, true);
    lv.setUint32(18, len, true);
    lv.setUint32(22, len, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    locals.push(lh, e.data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, len, true);
    cv.setUint32(24, len, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centrals.push(ch);

    offset += lh.length + len;
  }

  const centralSize = centrals.reduce((a, b) => a + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const out = new Uint8Array(offset + centralSize + 22);
  let pos = 0;
  for (const part of [...locals, ...centrals, eocd]) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}

function paragraphXml(text: string, opts: { bold?: boolean; sizeHalfPt?: number; color?: string; spaceAfter?: number; bullet?: boolean } = {}): string {
  const rPr: string[] = ['<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>'];
  if (opts.bold) rPr.push('<w:b/>');
  if (opts.sizeHalfPt) rPr.push(`<w:sz w:val="${opts.sizeHalfPt}"/><w:szCs w:val="${opts.sizeHalfPt}"/>`);
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  const pPr = `<w:pPr><w:spacing w:after="${opts.spaceAfter ?? 120}" w:line="276" w:lineRule="auto"/>${opts.bullet ? '<w:ind w:left="360"/>' : ''}</w:pPr>`;
  const lines = text.split(/\r?\n/);
  const runs = lines.map((ln, idx) => `${idx > 0 ? '<w:br/>' : ''}<w:t xml:space="preserve">${xmlEsc(ln)}</w:t>`).join('');
  return `<w:p>${pPr}<w:r><w:rPr>${rPr.join('')}</w:rPr>${runs}</w:r></w:p>`;
}

function tableXml(rows: string[][]): string {
  if (!rows.length) return '';
  const colCount = Math.max(...rows.map((r) => r.length), 1);
  const trXml = rows.map((row, rIdx) => {
    const cells = Array.from({ length: colCount }, (_, cIdx) => {
      const val = (row[cIdx] ?? '').trim();
      const shd = rIdx === 0 ? '<w:shd w:val="clear" w:color="auto" w:fill="E8F1FA"/>' : '';
      return `<w:tc><w:tcPr>${shd}<w:tcMar><w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tcMar></w:tcPr>${paragraphXml(val || ' ', { bold: rIdx === 0, sizeHalfPt: 20, spaceAfter: 40 })}</w:tc>`;
    }).join('');
    return `<w:tr>${cells}</w:tr>`;
  }).join('');
  const borders = '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:color="CBD5E1"/></w:tblBorders>';
  return `<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/>${borders}</w:tblPr>${trXml}</w:tbl><w:p><w:pPr><w:spacing w:after="120"/></w:pPr></w:p>`;
}

/** Tạo mảng byte tệp `.docx` hoàn chỉnh từ danh sách khối nội dung. */
export function buildDocxBytes(title: string, subtitle: string, blocks: DocBlock[]): Uint8Array {
  const bodyParts: string[] = [
    paragraphXml(title, { bold: true, sizeHalfPt: 32, color: '0F294A', spaceAfter: 80 }),
    paragraphXml(subtitle, { sizeHalfPt: 20, color: '475569', spaceAfter: 200 }),
  ];

  for (const b of blocks) {
    if (!('rows' in b) && !b.text.trim()) continue;
    if (b.kind === 'h1') bodyParts.push(paragraphXml(b.text, { bold: true, sizeHalfPt: 28, color: '0F294A', spaceAfter: 120 }));
    else if (b.kind === 'h2') bodyParts.push(paragraphXml(b.text, { bold: true, sizeHalfPt: 24, color: '0F294A', spaceAfter: 100 }));
    else if (b.kind === 'h3') bodyParts.push(paragraphXml(b.text, { bold: true, sizeHalfPt: 22, color: '0D9488', spaceAfter: 80 }));
    else if (b.kind === 'li') bodyParts.push(paragraphXml(`• ${b.text}`, { sizeHalfPt: 22, spaceAfter: 80, bullet: true }));
    else if (b.kind === 'pre') bodyParts.push(paragraphXml(b.text, { sizeHalfPt: 20, color: '1E293B', spaceAfter: 140 }));
    else if (b.kind === 'table') bodyParts.push(tableXml(b.rows));
    else bodyParts.push(paragraphXml(b.text, { sizeHalfPt: 22, spaceAfter: 100 }));
  }

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyParts.join('\n    ')}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>
  </w:body>
</w:document>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const wordRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>`;

  const enc = new TextEncoder();
  return buildZip([
    { name: '[Content_Types].xml', data: enc.encode(contentTypes) },
    { name: '_rels/.rels', data: enc.encode(rels) },
    { name: 'word/_rels/document.xml.rels', data: enc.encode(wordRels) },
    { name: 'word/document.xml', data: enc.encode(documentXml) },
  ]);
}

function isHidden(el: Element): boolean {
  if (el.hasAttribute('hidden') || el.classList.contains('no-print')) return true;
  if (el instanceof HTMLElement) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return true;
  }
  return false;
}

function readCellText(cell: Element): string {
  const ctrl = cell.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea');
  if (ctrl) {
    if (ctrl instanceof HTMLInputElement && (ctrl.type === 'checkbox' || ctrl.type === 'radio')) return ctrl.checked ? '☑' : '☐';
    if (ctrl instanceof HTMLSelectElement) return ctrl.options[ctrl.selectedIndex]?.text || ctrl.value;
    return ctrl.value || '';
  }
  return (cell.textContent || '').replace(/\s+/g, ' ').trim();
}

/** Trích xuất nội dung đang hiển thị trong vùng Lab thành các khối văn bản & bảng. */
export function extractLabBlocks(root: Element): DocBlock[] {
  const blocks: DocBlock[] = [];

  const walk = (el: Element) => {
    if (isHidden(el)) return;
    const tag = el.tagName.toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'button' || tag === 'svg') return;

    if (tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) blocks.push({ kind: tag === 'h2' ? 'h2' : 'h3', text: t });
      return;
    }
    if (tag === 'table') {
      const rows: string[][] = [];
      el.querySelectorAll('tr').forEach((tr) => {
        if (isHidden(tr)) return;
        const cells = Array.from(tr.children).map(readCellText);
        if (cells.some(Boolean)) rows.push(cells);
      });
      if (rows.length) blocks.push({ kind: 'table', rows });
      return;
    }
    if (tag === 'pre' || tag === 'textarea') {
      const txt = tag === 'textarea' ? (el as HTMLTextAreaElement).value : (el.textContent || '');
      if (txt.trim()) blocks.push({ kind: 'pre', text: txt.trim() });
      return;
    }
    if (tag === 'li') {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) blocks.push({ kind: 'li', text: t });
      return;
    }
    if (tag === 'p') {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) blocks.push({ kind: 'p', text: t });
      return;
    }
    if (tag === 'label') {
      const ctrl = el.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea');
      if (ctrl) {
        const lbl = (el.textContent || '').replace(/\s+/g, ' ').trim();
        let val = '';
        if (ctrl instanceof HTMLInputElement && (ctrl.type === 'checkbox' || ctrl.type === 'radio')) val = ctrl.checked ? '☑ Đã chọn' : '☐ Chưa chọn';
        else if (ctrl instanceof HTMLSelectElement) val = ctrl.options[ctrl.selectedIndex]?.text || ctrl.value;
        else val = ctrl.value;
        if (lbl || val) blocks.push({ kind: 'p', text: `${lbl}${lbl && val ? ': ' : ''}${val}` });
        return;
      }
    }
    for (const child of Array.from(el.children)) walk(child);
  };

  walk(root);
  return blocks;
}

export function downloadDocx(filename: string, title: string, subtitle: string, root: Element) {
  const blocks = extractLabBlocks(root);
  const bytes = buildDocxBytes(title, subtitle, blocks);
  const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
