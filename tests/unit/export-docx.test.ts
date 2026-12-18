import { describe, it, expect } from 'vitest';
import { buildDocxBytes, buildZip } from '../../src/lib/exportDocx';

describe('Xuất sản phẩm Word (.docx) thuần TypeScript', () => {
  it('tạo tệp ZIP hợp lệ có chữ ký PK và các tệp OOXML bắt buộc', () => {
    const bytes = buildDocxBytes(
      'Sản phẩm thực hành L02: Ma trận RACI',
      'Xuất từ Phòng thực hành · Dữ liệu mẫu ẩn danh',
      [
        { kind: 'h2', text: '1. Bảng phân công RACI' },
        { kind: 'p', text: 'Kiểm tra quy tắc: mỗi bước có đúng 1 A & ít nhất 1 R < 100%.' },
        { kind: 'li', text: 'Bước 1: Tiếp nhận thông tin' },
        { kind: 'table', rows: [['Bước', 'Hiệu trưởng', 'Văn thư'], ['Bước 1', 'A', 'R']] },
      ]
    );
    // Chữ ký Local File Header PK\x03\x04
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
    expect(bytes[2]).toBe(0x03);
    expect(bytes[3]).toBe(0x04);

    const text = new TextDecoder().decode(bytes);
    expect(text).toContain('[Content_Types].xml');
    expect(text).toContain('_rels/.rels');
    expect(text).toContain('word/document.xml');
    expect(text).toContain('Sản phẩm thực hành L02: Ma trận RACI');
    expect(text).toContain('1 A &amp; ít nhất 1 R &lt; 100%.');
    expect(text).toContain('<w:tbl>');
  });

  it('buildZip tạo được End of Central Directory (PK\\x05\\x06)', () => {
    const z = buildZip([{ name: 'a.txt', data: new TextEncoder().encode('xin chào') }]);
    const eocdOffset = z.length - 22;
    expect(z[eocdOffset]).toBe(0x50);
    expect(z[eocdOffset + 1]).toBe(0x4b);
    expect(z[eocdOffset + 2]).toBe(0x05);
    expect(z[eocdOffset + 3]).toBe(0x06);
  });
});
