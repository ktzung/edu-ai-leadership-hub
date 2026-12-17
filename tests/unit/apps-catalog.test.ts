import { describe, expect, it } from 'vitest';
import rawCatalog from '../../content/apps/catalog49.json';
import {
  exportProgressCsv,
  filterApps,
  getDeadlineState,
  summarizeCatalogProgress,
  validateProgressUpdate,
  type AppCatalogItem,
  type AppProgressEntry,
} from '../../src/lib/appsCatalog';

const catalog = rawCatalog as AppCatalogItem[];

describe('appsCatalog – dữ liệu gốc 49 sản phẩm', () => {
  it('có đủ 49 sản phẩm, 15 ưu tiên, 19 sẵn sàng và 30 kế hoạch', () => {
    expect(catalog).toHaveLength(49);
    const summary = summarizeCatalogProgress(catalog, {}, '2026-06-01');
    expect(summary.total).toBe(49);
    expect(summary.priority15).toBe(15);
    expect(summary.ready).toBe(19);
    expect(summary.planned).toBe(30);
    expect(summary.doneCount).toBe(0);
    expect(summary.avgPercent).toBe(0);
    expect(summary.overdueCount).toBe(0);
    expect(summary.reviewCount).toBe(0);
    expect(Object.keys(summary.byDay).map(Number).sort()).toEqual([1, 2, 3, 4]);
  });
});

describe('filterApps', () => {
  it('tìm kiếm không phân biệt dấu tiếng Việt và chữ hoa/thường', () => {
    const resNoAccent = filterApps(catalog, { query: 'diem danh' });
    const resWithAccent = filterApps(catalog, { query: 'ĐIỂM DANH' });
    expect(resNoAccent.map((i) => i.code)).toEqual(['D1.03', 'D1.04']);
    expect(resWithAccent.map((i) => i.code)).toEqual(resNoAccent.map((i) => i.code));
  });

  it('hỗ trợ tìm nhiều từ khóa kết hợp mã sản phẩm hoặc mô tả', () => {
    const res = filterApps(catalog, { query: 'd2.03 kanban' });
    expect(res).toHaveLength(1);
    expect(res[0].code).toBe('D2.03');
  });

  it('lọc đúng theo ngày, mục, SP, nhóm ưu tiên và trạng thái hệ thống', () => {
    expect(filterApps(catalog, { day: 1 })).toHaveLength(10);
    expect(filterApps(catalog, { day: 2 })).toHaveLength(12);
    expect(filterApps(catalog, { day: 3 })).toHaveLength(15);
    expect(filterApps(catalog, { day: 4 })).toHaveLength(12);

    const sec4 = filterApps(catalog, { section: 4 });
    expect(sec4.every((i) => i.section === 4)).toBe(true);
    expect(sec4.length).toBeGreaterThan(0);

    // D1.02 có cả SP1 và SP2
    const sp2 = filterApps(catalog, { sp: 'SP2' });
    expect(sp2.some((i) => i.code === 'D1.02')).toBe(true);

    expect(filterApps(catalog, { priority: 'priority-15' })).toHaveLength(15);
    expect(filterApps(catalog, { priority: 'extended' })).toHaveLength(34);
    expect(filterApps(catalog, { status: 'ready' })).toHaveLength(19);
    expect(filterApps(catalog, { status: 'planned' })).toHaveLength(30);
  });

  it('kết hợp nhiều bộ lọc cùng lúc', () => {
    const res = filterApps(catalog, {
      day: 2,
      priority: 'priority-15',
      status: 'ready',
      sp: 'SP3',
    });
    expect(res.map((i) => i.code)).toEqual(['D2.02', 'D2.03', 'D2.04']);
  });
});

describe('validateProgressUpdate – cổng kiểm soát hoàn thành', () => {
  it('chặn Hoàn thành khi tiến độ < 100% dù đã có minh chứng', () => {
    const res = validateProgressUpdate({
      assignee: 'PHT A',
      dueDate: '2026-07-01',
      percent: 95,
      status: 'done',
      evidence: 'https://drive.google.com/file/d/demo',
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain('100%');
    }
  });

  it('chặn Hoàn thành khi thiếu minh chứng dù tiến độ = 100%', () => {
    const res = validateProgressUpdate({
      assignee: 'PHT A',
      dueDate: '2026-07-01',
      percent: 100,
      status: 'done',
      evidence: '   ',
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.toLowerCase()).toContain('minh chứng');
    }
  });

  it('chặn Hoàn thành khi vừa < 100% vừa thiếu minh chứng', () => {
    const res = validateProgressUpdate({
      assignee: 'PHT A',
      dueDate: '',
      percent: 50,
      status: 'done',
      evidence: '',
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain('100%');
      expect(res.error.toLowerCase()).toContain('minh chứng');
    }
  });

  it('cho phép Hoàn thành khi tiến độ = 100% và có minh chứng hợp lệ', () => {
    const res = validateProgressUpdate({
      assignee: '  Hiệu trưởng  ',
      dueDate: '2026-07-15',
      percent: 100,
      status: 'done',
      evidence: '  Biên bản nghiệm thu số 12/BB-MN  ',
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.normalized.assignee).toBe('Hiệu trưởng');
      expect(res.normalized.evidence).toBe('Biên bản nghiệm thu số 12/BB-MN');
      expect(res.normalized.percent).toBe(100);
    }
  });

  it('cho phép các trạng thái chưa hoàn thành mà chưa cần minh chứng', () => {
    const res = validateProgressUpdate({
      assignee: 'Tổ trưởng CM',
      dueDate: '2026-07-20',
      percent: 40,
      status: 'in_progress',
      evidence: '',
    });
    expect(res.ok).toBe(true);
  });

  it('từ chối phần trăm ngoài [0, 100] hoặc ngày không hợp lệ', () => {
    expect(
      validateProgressUpdate({
        assignee: '',
        dueDate: '',
        percent: 120,
        status: 'in_progress',
        evidence: '',
      }).ok,
    ).toBe(false);

    expect(
      validateProgressUpdate({
        assignee: '',
        dueDate: '2026-02-30',
        percent: 20,
        status: 'in_progress',
        evidence: '',
      }).ok,
    ).toBe(false);
  });
});

describe('getDeadlineState – cảnh báo thời hạn', () => {
  const today = '2026-06-10';

  it('trả về none (không cảnh báo) khi chưa có dueDate', () => {
    expect(getDeadlineState(undefined, today)).toBe('none');
    expect(getDeadlineState({ dueDate: '', status: 'in_progress' }, today)).toBe('none');
  });

  it('trả về overdue khi quá hạn và chưa hoàn thành', () => {
    expect(getDeadlineState({ dueDate: '2026-06-09', status: 'in_progress' }, today)).toBe('overdue');
    expect(getDeadlineState({ dueDate: '2026-06-01', status: 'review' }, today)).toBe('overdue');
  });

  it('trả về ok khi đã hoàn thành dù dueDate đã qua', () => {
    expect(getDeadlineState({ dueDate: '2026-06-01', status: 'done' }, today)).toBe('ok');
  });

  it('trả về due_soon khi còn từ 0 đến 7 ngày', () => {
    expect(getDeadlineState({ dueDate: '2026-06-10', status: 'in_progress' }, today)).toBe('due_soon');
    expect(getDeadlineState({ dueDate: '2026-06-17', status: 'not_started' }, today)).toBe('due_soon');
  });

  it('trả về ok khi hạn còn hơn 7 ngày', () => {
    expect(getDeadlineState({ dueDate: '2026-06-18', status: 'in_progress' }, today)).toBe('ok');
  });
});

describe('summarizeCatalogProgress', () => {
  it('tổng hợp chính xác KPI toàn cục và theo ngày', () => {
    const progress: Record<string, AppProgressEntry> = {
      'D1.01': {
        assignee: 'HT',
        dueDate: '2026-06-01',
        percent: 100,
        status: 'done',
        evidence: 'Hồ sơ DTI đã ký',
      },
      'D1.02': {
        assignee: 'PHT',
        dueDate: '2026-06-05',
        percent: 60,
        status: 'review',
        evidence: 'Dự thảo bảng năng lực số',
      },
      'D2.02': {
        assignee: 'VP',
        dueDate: '2026-06-08',
        percent: 40,
        status: 'in_progress',
        evidence: '',
      },
    };

    const summary = summarizeCatalogProgress(catalog, progress, '2026-06-10');
    expect(summary.doneCount).toBe(1);
    expect(summary.reviewCount).toBe(1);
    // D1.02 và D2.02 quá hạn; D1.01 đã hoàn thành nên không tính quá hạn
    expect(summary.overdueCount).toBe(2);
    // (100 + 60 + 40) / 49 = 4.0816... -> 4.1
    expect(summary.avgPercent).toBe(4.1);
    expect(summary.byDay[1]).toEqual({
      total: 10,
      ready: 4,
      done: 1,
      avgPercent: 16,
    });
    expect(summary.byDay[2].total).toBe(12);
    expect(summary.byDay[2].done).toBe(0);
    expect(summary.byDay[2].avgPercent).toBe(3.3);
  });
});

describe('exportProgressCsv', () => {
  it('xuất UTF-8 CSV có BOM, đủ 49 dòng dữ liệu và escape đúng ký tự đặc biệt', () => {
    const progress: Record<string, AppProgressEntry> = {
      'D1.01': {
        assignee: 'Nguyễn Văn A, Hiệu trưởng',
        dueDate: '2026-06-01',
        percent: 100,
        status: 'done',
        evidence: 'Báo cáo "DTI 2026", đã ký duyệt',
      },
      'D1.03': {
        assignee: 'Phó HT',
        dueDate: '2026-06-02',
        percent: 50,
        status: 'in_progress',
        evidence: 'Đang thử nghiệm',
      },
    };

    const csv = exportProgressCsv(catalog, progress, '2026-06-10');
    expect(csv.startsWith('\uFEFF')).toBe(true);

    const lines = csv.slice(1).split('\r\n');
    expect(lines).toHaveLength(50); // 1 header + 49 products
    expect(lines[0]).toContain('Mã,Tên sản phẩm,Ngày,Mục');
    expect(lines[1]).toContain('D1.01,DTI Assessment,Ngày 1,Mục 3,SP1,Ưu tiên 15,Sẵn sàng');
    expect(lines[1]).toContain('"Nguyễn Văn A, Hiệu trưởng"');
    expect(lines[1]).toContain('"Báo cáo ""DTI 2026"", đã ký duyệt"');
    expect(lines[1]).toContain('Hoàn thành');
    expect(lines[3]).toContain('D1.03,EduAttendance');
    expect(lines[3]).toContain('Quá hạn');
  });
});
