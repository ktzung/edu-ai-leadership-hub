#!/usr/bin/env python3
"""Nhập khung 8 buổi [GỐC] từ Kịch bản DOCX sang content/sessions/b1..b8.json.

Giữ nguyên giờ, nội dung, hoạt động GV/HV, học liệu và bài tập 4 cấp của kịch bản.
Các điểm [HIỆU CHỈNH] theo Master Prompt V2 (mục 04, 15) ghi vào trường `corrections`
và nhãn sourceTag của từng dòng; không sửa lời kịch bản gốc.

Chạy (cần python-docx):
  python3 scripts/import/kichban_to_sessions.py "../Tap huan HVQLGD/Kich_Ban_Giang_Day_4_Ngay_CDS_AI_CBQL_Cac_Cap.docx"
"""
import json
import re
import sys
from pathlib import Path

import docx

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'content' / 'sessions'

AGENDA_TABLE = {'b1': 2, 'b2': 4, 'b3': 6, 'b4': 8, 'b5': 10, 'b6': 12, 'b7': 14, 'b8': 15}
VARIANT_TABLE = {'b1': 3, 'b2': 5, 'b3': 7, 'b4': 9, 'b5': 11, 'b6': 13, 'b8': 16}
OVERVIEW_ROW = {'b1': 1, 'b2': 2, 'b3': 3, 'b4': 4, 'b5': 5, 'b6': 6, 'b7': 7, 'b8': 8}

META = {
    'b1': dict(order=1, day=1, slot='sang', timeRange='08:00–11:30', portfolioId='P1', labIds=['L01'],
               title='Năng lực số và kết nối nhà trường – gia đình', slides='Ngày 1, slide 1–15',
               focus='Năng lực số trong quản trị, dữ liệu lớn (5V), hệ sinh thái kết nối phụ huynh'),
    'b2': dict(order=2, day=1, slot='chieu', timeRange='13:30–17:00', portfolioId='P2', labIds=['L02'],
               title='Quản trị hiện đại và dẫn dắt thay đổi', slides='Ngày 1, slide 16–26',
               focus='Năm trụ cột quản trị, bốn rào cản, ADKAR và Kotter, nhân lực số, RACI'),
    'b3': dict(order=3, day=2, slot='sang', timeRange='08:00–11:30', portfolioId='P3', labIds=['L03', 'L04'],
               title='Điều hành số tinh gọn', slides='Ngày 2, slide 1–10',
               focus='Bảy lãng phí hành chính, eOffice và chữ ký số, KPI gắn minh chứng, Kanban và biểu mẫu'),
    'b4': dict(order=4, day=2, slot='chieu', timeRange='13:30–17:00', portfolioId='P4', labIds=['L05', 'L06'],
               title='Quản trị dữ liệu và an toàn', slides='Ngày 2, slide 11–25',
               focus='Dữ liệu đúng–đủ–sạch–sống, liên thông, an toàn thông tin, bảo vệ dữ liệu cá nhân'),
    'b5': dict(order=5, day=3, slot='sang', timeRange='08:00–11:30', portfolioId='P5', labIds=['L07', 'L08'],
               title='AI, prompt và sổ tay pháp quy', slides='Ngày 3, slide 1–17',
               focus='Bản chất AI tạo sinh, an toàn, câu lệnh R-C-T-I-F, AI làm việc với nguồn'),
    'b6': dict(order=6, day=3, slot='chieu', timeRange='13:30–17:00', portfolioId='P6', labIds=['L09', 'L10', 'L11'],
               title='AI sư phạm, khảo thí, dashboard và AI Skills', slides='Ngày 3, slide 18–30',
               focus='Bài dạy 4C, khảo thí, phân tích dữ liệu và dashboard, đóng gói AI Skill'),
    'b7': dict(order=7, day=4, slot='sang', timeRange='08:00–11:30', portfolioId='P7', labIds=['L12'],
               title='Trường học thông minh và lãnh đạo chuyên môn', slides='Ngày 4, slide 1–22',
               focus='Giáo dục số và giáo dục AI, bốn trụ cột lớp học thông minh, lộ trình, dự giờ số'),
    'b8': dict(order=8, day=4, slot='chieu', timeRange='13:30–17:00', portfolioId='P7', labIds=[],
               title='Workshop, phản biện và thu hoạch', slides='Ngày 4, slide 23–29',
               focus='Hoàn thiện Đề án 2026–2030, trình bày, phản biện, đánh giá và cam kết hành động'),
}

OBJECTIVES = {
    'b1': ['Phân biệt số hóa thông tin, số hóa quy trình và chuyển đổi số bằng ví dụ của trường mình',
           'Tự đánh giá mức độ chuyển đổi số bằng minh chứng, chỉ ra ít nhất 3 tiêu chí cần ưu tiên',
           'Thiết kế kênh kết nối phụ huynh có phân loại công khai, nội bộ, riêng tư và người chịu trách nhiệm'],
    'b2': ['Nhận diện rào cản chuyển đổi số tại trường và chọn một thắng lợi ngắn hạn trong 30 ngày',
           'Vận dụng ADKAR cho từng cá nhân và tám bước Kotter cho toàn trường',
           'Lập ma trận RACI có đúng một người chịu trách nhiệm cuối (A) cho mỗi nhiệm vụ'],
    'b3': ['Nhận diện bảy lãng phí hành chính và chuẩn hóa quy trình trước khi số hóa',
           'Mô tả luồng xử lý văn bản điện tử và giá trị pháp lý của chữ ký số theo thẩm quyền',
           'Tạo bảng Kanban và biểu mẫu báo cáo tự động, KPI có định nghĩa, nguồn và kỳ báo cáo'],
    'b4': ['Áp dụng bốn tiêu chí đúng–đủ–sạch–sống để làm sạch một tệp dữ liệu giả mà không ghi đè bản gốc',
           'Lập ma trận phân quyền theo đặc quyền tối thiểu và dự thảo quy chế bảo vệ dữ liệu theo Luật 91/2025',
           'Nhận diện bốn kịch bản tấn công phổ biến và áp dụng MFA, sao lưu 3-2-1 có kiểm tra phục hồi'],
    'b5': ['Giải thích vì sao AI tạo sinh có thể viết trôi chảy mà vẫn sai, và dữ liệu nào không được đưa lên AI công cộng',
           'Viết câu lệnh R-C-T-I-F, kiểm chứng và chỉnh sửa kết quả cho văn bản quản trị',
           'Xây sổ tay pháp quy từ ít nhất 5 nguồn công khai, mở trích dẫn và trả lời "chưa đủ căn cứ" khi thiếu nguồn'],
    'b6': ['Thiết kế khung bài dạy 4C theo yêu cầu cần đạt và kiểm tra đáp án, độ khó, tính công bằng',
           'Đọc dashboard có mẫu số và dữ liệu thiếu, phân biệt tương quan với nhân quả',
           'Đặc tả và kiểm thử một AI Skill với tình huống bình thường, thiếu dữ liệu và rủi ro'],
    'b7': ['Phân tích bốn trụ cột lớp học thông minh và tránh đồng nhất trường thông minh với mua thiết bị',
           'Lập lộ trình ba giai đoạn có điều kiện và thước đo',
           'Dùng phiếu dự giờ tập trung vào hoạt động và minh chứng hiểu của học sinh'],
    'b8': ['Hoàn thiện Đề án 2026–2030 đủ sáu phần với căn cứ đã kiểm chứng',
           'Trình bày, phản biện chéo theo rubric và tiếp nhận góp ý',
           'Cam kết kế hoạch hành động 30–60–90 ngày có baseline'],
}

CORRECTIONS = {
    'b1': ['Bộ tự đánh giá mầm non dùng nhãn "nội bộ". Theo Master Prompt V2 mục 15, QĐ 1904/QĐ-BGDĐT là quy định kỹ thuật dữ liệu và đã bị QĐ 4998 thay thế, không phải chuẩn mức độ chuyển đổi số mầm non (chưa mở bản gốc để xác nhận).',
           'Checklist QĐ 4725/QĐ-BGDĐT chỉ dùng trong phạm vi đã xác minh; phải lấy bản gốc và phụ lục trước khi chấm điểm.',
           'Không gọi một tệp dữ liệu nhỏ là hệ thống Big Data; 5V chỉ minh họa bằng dữ liệu chuyên cần giả lập.',
           'THPT: không dùng dự báo làm quyết định tự động.'],
    'b2': ['Kịch bản gốc ghi "phân tầng đội ngũ 3 nhóm theo TT 18/2026 (15–20% / 60–70% / 10–15%)". TT 18/2026 không quy định tỷ lệ này; các tỷ lệ chỉ là minh họa lập kế hoạch, không dùng để xếp hạng cá nhân.',
           'Phân nhóm hỗ trợ theo nhu cầu tự đánh giá, không gán theo tuổi tác. Tình huống đóng vai đổi thành "GV phải nhập hai hệ thống".',
           'THCS: chỉ bỏ sổ giấy khi quy định cho phép.'],
    'b3': ['SMAS, VnEdu, eOffice, LMS chỉ là ví dụ minh họa, không giả định có kết nối thật.',
           'Không lấy số văn bản hay số lượt đăng nhập làm thước đo chất lượng giáo viên.',
           'Ký số thật chỉ thực hiện qua hệ thống được cấp phép; lab dùng hồ sơ giả.'],
    'b4': ['Căn cứ bảo vệ dữ liệu cá nhân: Luật 91/2025/QH15 và NĐ 356/2025/NĐ-CP; NĐ 13/2023/NĐ-CP hết hiệu lực từ 01/01/2026 (Đ42 k2 NĐ 356).',
           'Thông báo chậm nhất 72 giờ (Đ23 k1 Luật 91) áp dụng khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an.',
           'Không tự xóa dòng trùng trước khi xác minh; không yêu cầu thay thế hoàn toàn sổ giấy khi chưa rà quy định.',
           'Mô tả Đề án 06, không truy vấn cơ sở dữ liệu dân cư thật; mô phỏng lừa đảo, không thực hành tấn công.'],
    'b5': ['Yêu cầu AI giải thích và kiểm chứng kết quả thay vì đòi trình bày suy nghĩ nội bộ.',
           'NotebookLM giúp mở trích dẫn để kiểm tra, không triệt tiêu ảo giác.',
           'TT 27/2020 và TT 22/2021 phải đọc cùng TT 89/2026 (hiệu lực 01/12/2026). Tình huống "HS nghỉ quá 45 buổi" của nhóm THCS phải tra theo văn bản cập nhật, không dùng ngưỡng cũ.',
           'Không đăng tài liệu nội bộ lên dịch vụ công cộng khi chưa được phép.'],
    'b6': ['4C trong khóa này là Context–Challenge–Concept–Conclusion, không nhầm với bốn kỹ năng thế kỷ 21.',
           'Mức độ câu hỏi theo quy định và hướng dẫn hiện hành, không áp cứng 4 mức cho mọi môn.',
           'Ngưỡng "dưới 5 ở hai môn" chỉ là ví dụ sàng lọc nội bộ, không phải quy tắc xếp loại.',
           'Skill hỗ trợ học sinh không chẩn đoán tâm lý hay y khoa, không dự báo định mệnh; chuyển người có chuyên môn khi cần.'],
    'b7': ['Không đồng nhất trường thông minh với mua thiết bị.',
           'Lộ trình năm 4–5 nhân rộng theo điều kiện và chuẩn áp dụng; không cam kết đạt mức 3 nếu thiếu minh chứng.'],
    'b8': ['Không cam kết 100% hồ sơ hay đạt mức 3 nếu thiếu điều kiện minh chứng hoặc pháp lý.',
           'Căn cứ pháp lý trong đề án phải là văn bản còn hiệu lực đã kiểm chứng (ví dụ Luật 91/2025 thay NĐ 13/2023).'],
}

B7_VARIANTS = {
    'MN': ('Quan sát một hoạt động trải nghiệm không dùng màn hình: GV chuẩn bị đồ dùng thật, trẻ thao tác, người dự giờ ghi minh chứng về ngôn ngữ, cảm xúc và sự tham gia của trẻ.', 'Phiếu dự giờ hoạt động trải nghiệm + lộ trình mầm non'),
    'TH': ('Chọn một bài Teaching Studio có phản hồi và phân hóa, dạy thử 10 phút, ghi lại cách GV phản hồi từng nhóm và điều chỉnh nhiệm vụ cho học sinh cần hỗ trợ.', 'Phiếu dự giờ phản hồi – phân hóa + lộ trình tiểu học'),
    'THCS': ('Dạy thử 10 phút một hoạt động thí nghiệm hoặc sáng tạo số (lab ảo, đo đạc, mô hình), tập trung vào việc học sinh dự đoán, quan sát và giải thích.', 'Phiếu dự giờ thí nghiệm/sáng tạo số + lộ trình THCS'),
    'THPT': ('Dạy thử 10 phút một nhiệm vụ học theo dự án hoặc nghiên cứu nhỏ có trích nguồn; người dự giờ kiểm tra cách học sinh đánh giá nguồn và phần AI hỗ trợ.', 'Phiếu dự giờ dự án/nghiên cứu có nguồn + lộ trình THPT'),
}


def clean(s):
    return re.sub(r'[ \t]+', ' ', s.replace('\u00a0', ' ')).strip()


def unique_cells(row):
    out, seen = [], []
    for c in row.cells:
        if any(c._tc is x for x in seen):
            continue
        seen.append(c._tc)
        out.append(c)
    return out


def lines(text):
    parts = [clean(x) for x in re.split(r'\n|(?:^|\s)- (?=[A-ZÀ-Ỹ0-9Đ])', text)]
    return [re.sub(r'^[-•]\s*', '', p) for p in parts if p and p != '—']


def kind_of(title):
    t = title.lower()
    if 'giải lao' in t:
        return 'break'
    if 'thực hành' in t or 'workshop' in t:
        return 'practice'
    if 'khảo sát' in t or 'khởi động' in t:
        return 'survey'
    if 'trình bày' in t or 'phản biện' in t:
        return 'presentation'
    return 'lecture'


def parse_agenda(table):
    items = []
    for row in table.rows[1:]:
        cells = [c.text for c in unique_cells(row)]
        if len(cells) < 5:
            continue
        time_txt = clean(cells[0].split('\n')[0])
        m = re.search(r'(\d+)\s*phút', cells[0])
        title = clean(cells[1]).replace('\n', ' ')
        items.append({
            'time': time_txt.replace(' – ', '–'),
            'minutes': int(m.group(1)) if m else 0,
            'title': title,
            'kind': kind_of(title),
            'trainer': lines(cells[2]),
            'learner': lines(cells[3]),
            'materials': [clean(x) for x in cells[4].split(';') if clean(x) and clean(x) != '—'],
            'sourceTag': 'GỐC',
        })
    return items


LEVEL_KEYS = {'MN': 'Mầm non', 'TH': 'Tiểu học', 'THCS': 'THCS', 'THPT': 'THPT'}


def parse_variants(table):
    text = table.rows[0].cells[0].text
    out = {}
    for key, label in LEVEL_KEYS.items():
        m = re.search(r'•\s*(?:Nhóm|Cấp)\s+' + re.escape(label) + r'\s*:\s*(.+?)(?=\n•|\Z)', text, re.S)
        if not m:
            raise SystemExit(f'Không tìm thấy biến thể {label}')
        out[key] = clean(m.group(1).replace('\n', ' '))
    return out


def main(path):
    d = docx.Document(path)
    overview = d.tables[1]
    OUT.mkdir(parents=True, exist_ok=True)
    for sid, meta in META.items():
        ov = [clean(c.text) for c in unique_cells(overview.rows[OVERVIEW_ROW[sid]])]
        module = re.search(r'\(Module \d\)', ov[1])
        agenda = parse_agenda(d.tables[AGENDA_TABLE[sid]])
        if sid in VARIANT_TABLE:
            raw = parse_variants(d.tables[VARIANT_TABLE[sid]])
            variants = {k: {'task': v, 'product': ov[3], 'cautions': []} for k, v in raw.items()}
        else:
            variants = {k: {'task': t, 'product': p, 'cautions': []} for k, (t, p) in B7_VARIANTS.items()}
        data = {
            'id': sid, **{k: meta[k] for k in ('order', 'day', 'slot', 'timeRange', 'title', 'focus')},
            'sourceTag': 'GỐC',
            'module': (module.group(0).strip('()') if module else ''),
            'objectives': OBJECTIVES[sid],
            'agenda': agenda,
            'variants': variants,
            'portfolioId': meta['portfolioId'],
            'product': ov[3],
            'labIds': meta['labIds'],
            'lessonIds': [],
            'slides': meta['slides'],
            'corrections': CORRECTIONS[sid],
            'legalRefs': [],
        }
        total = sum(a['minutes'] for a in agenda)
        (OUT / f'{sid}.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(sid, len(agenda), 'mục', total, 'phút')


if __name__ == '__main__':
    main(sys.argv[1])
