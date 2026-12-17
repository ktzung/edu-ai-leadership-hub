---
id: kit-k41-co-ban
kind: kit
code: K41
title: Bản đồ mật độ dân số tổng hợp – Tỉnh Minh Họa, vì sao nơi đông dân nhất chưa chắc là nơi dày dân nhất
summary: Kit giúp GV lớp 10 tổ chức tiết 45 phút để học sinh tính mật độ dân số 5 khu vực của Tỉnh Minh Họa (số liệu giả lập), chia lớp và tô bản đồ theo chú giải, so tỉ trọng diện tích với tỉ trọng dân số, rồi viết nhận xét phân bố dân cư có số liệu.
levels: [THPT]
grades: ["10"]
subject: Địa lý
topic: Phân bố dân cư và mật độ dân số – bản đồ phân tầng (choropleth) kết hợp biểu đồ tỉ trọng
pedagogicalProblem: Học sinh lấy trung bình cộng các mật độ làm mật độ chung, nhầm "đông dân" với "mật độ cao", đọc bản đồ theo cảm giác màu mà không đọc ranh giới lớp trong chú giải, và nhận xét phân bố dân cư không có số liệu.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh tính đúng mật độ dân số 5 khu vực và mật độ chung của tỉnh bằng tổng dân số chia tổng diện tích
  - Học sinh xếp đúng mỗi khu vực vào lớp mật độ theo chú giải và tô bản đồ bằng ký hiệu đọc được khi in đen trắng
  - Học sinh viết nhận xét phân bố dân cư gồm ít nhất 2 số liệu và 1 nhân tố giải thích được ghi là diễn giải
prerequisites:
  - Học sinh biết tính tỉ số, phần trăm và làm tròn
  - GV đọc mục 1 về số liệu giả lập; nếu dùng số liệu thật, chuẩn bị nguồn có năm và đơn vị
durationMinutes: 45
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L14]
promptIds: [p-k41-cb]
legalRefs:
  - id: tt32-2018
  - id: tt17-2025
  - id: tt22-2021
    article: Quy định đánh giá học sinh THCS, THPT – đọc cùng TT 89/2026
  - id: tt89-2026
keywords: [mật độ dân số, phân bố dân cư, bản đồ dân số, choropleth, chú giải, địa lý 10, tỉ trọng, Tỉnh Minh Họa, số liệu giả lập, Atlat, L14, địa lý THPT]
assessment:
  rubric:
    - criterion: Tính mật độ và tỉ trọng
      levels:
        - "Sai công thức hoặc sai đơn vị ở phần lớn khu vực"
        - "Đúng mật độ từng khu vực, sai mật độ chung (lấy trung bình cộng)"
        - "Đúng mật độ từng khu vực, mật độ chung và tỉ trọng, có đơn vị"
        - "Như mức 2 và tự giải thích vì sao trung bình cộng các mật độ cho kết quả sai"
    - criterion: Bản đồ theo chú giải
      levels:
        - "Tô tùy ý, không theo chú giải"
        - "Theo chú giải nhưng sai lớp ở ranh giới (mật độ 500)"
        - "Đúng lớp cả 5 khu vực, ký hiệu đọc được khi in đen trắng"
        - "Như mức 2 và có tên bản đồ, nguồn số liệu, năm, ghi chú số liệu giả lập"
    - criterion: Nhận xét có số liệu
      levels:
        - "Nhận xét chung chung, không có số"
        - "Có số liệu nhưng nhầm đông dân với mật độ cao"
        - "Ít nhất 2 số liệu đúng, phân biệt số dân và mật độ"
        - "Như mức 2 và nêu nhân tố giải thích, ghi rõ đó là diễn giải cần kiểm chứng"
  questions:
    - q: Khu vực Hồ Sen rộng 480 km², có 336 000 người. Mật độ dân số là bao nhiêu?
      options: ["70 người/km²", "700 người/km²", "7 000 người/km²"]
      answer: 1
      explain: 336 000 chia 480 bằng 700 người/km².
    - q: Mật độ dân số chung của Tỉnh Minh Họa (1 000 000 người, 3 500 km²) tính thế nào?
      options:
        - Trung bình cộng 5 mật độ, được 686 người/km²
        - Tổng dân số chia tổng diện tích, được khoảng 286 người/km²
        - Bằng mật độ khu vực đông dân nhất
      answer: 1
      explain: Mật độ là tỉ số; khu vực rộng ít dân phải được tính theo diện tích của nó. 1 000 000 chia 3 500 xấp xỉ 285,7, làm tròn 286.
    - q: Khu vực đông dân nhất có phải khu vực có mật độ cao nhất không?
      options:
        - Có, luôn luôn
        - Không; Hồ Sen đông dân nhất (336 nghìn) nhưng Minh Tâm có mật độ cao nhất (2 000 người/km²)
        - Không xác định được
      answer: 1
      explain: Số dân là tổng; mật độ còn phụ thuộc diện tích. Minh Tâm ít dân hơn Hồ Sen nhưng diện tích chỉ 120 km².
    - q: Chú giải chia lớp "100–499" và "500–999". Khu vực Ven Biển có mật độ đúng 500 người/km² thuộc lớp nào?
      options: [Lớp II, Lớp III]
      answer: 1
      explain: Lớp III bắt đầu từ 500; phải đọc ranh giới lớp trong chú giải, không đoán theo màu.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Địa lý THPT
    name: null
    date: null
---

## 1. Vấn đề thực

Tổ Sử – Địa **Trường Minh Họa** (trường giả lập) chấm bài thực hành lớp 10C (40 học sinh `HS_DEMO_01`–`HS_DEMO_40`): "Tính mật độ dân số các khu vực và cả tỉnh, nhận xét sự phân bố dân cư."

| Kết quả (dữ liệu giả lập) | Số HS |
|---|---:|
| Đúng mật độ 5 khu vực và mật độ chung | 10 |
| Đúng 5 khu vực, mật độ chung lấy trung bình cộng (686) | 16 |
| Ghi "Hồ Sen mật độ cao nhất vì đông dân nhất" | 8 |
| Sai đơn vị (người/km² ghi thành nghìn người) | 4 |
| Bỏ trống phần nhận xét | 2 |

Hệ quả: một tờ báo cáo ghi mật độ tỉnh 686 người/km² sẽ gấp hơn hai lần thực tế, dẫn tới so sánh sai với tỉnh khác. Nhận xét không có số thì không kiểm chứng được.

**Số liệu giả lập.** Tỉnh Minh Họa là vùng tưởng tượng (cùng vùng trong Lab L14 phần Bản đồ: núi ở tây bắc, biển ở phía đông). Năm khu vực và mọi con số dưới đây do nhóm biên soạn đặt ra để tính chẵn, **không phải số liệu thống kê thật**.

| Khu vực (giả lập) | Diện tích (km²) | Dân số (người) |
|---|---:|---:|
| Minh Tâm (đô thị) | 120 | 240 000 |
| Hồ Sen (đồng bằng) | 480 | 336 000 |
| Ven Biển | 360 | 180 000 |
| Đồi Chè (trung du) | 900 | 162 000 |
| Núi Mây (miền núi) | 1 640 | 82 000 |
| **Cả tỉnh** | **3 500** | **1 000 000** |

Muốn dùng số liệu thật: GV lấy từ niên giám thống kê của cơ quan thống kê nhà nước (Tổng cục Thống kê trước đây; kiểm tra tên cơ quan hiện hành) hoặc Atlat Địa lí Việt Nam, ghi rõ năm, đơn vị, trang. Số liệu các năm trước có thể theo địa giới hành chính trước khi sắp xếp; ghi rõ phạm vi để không so lệch.

## 2. Hiểu bản chất

**Mật độ dân số** = số dân : diện tích, đơn vị người/km². Nó cho biết trung bình mỗi km² có bao nhiêu người, không cho biết tổng số người.

Ẩn dụ: hai phòng học. Phòng A 40 học sinh, rộng 80 m²; phòng B 30 học sinh, rộng 30 m². A đông người hơn, nhưng B chật hơn (1 người/m² so với 0,5 người/m²). Muốn biết chật hay rộng, phải chia cho diện tích.

**Mật độ chung không phải trung bình cộng các mật độ.** Núi Mây chiếm gần một nửa diện tích tỉnh; nếu cộng 5 mật độ rồi chia 5, mỗi khu vực được tính nặng như nhau, Minh Tâm nhỏ bé kéo con số lên 686. Đúng: 1 000 000 : 3 500 ≈ 286 người/km².

| Dễ nhầm | Phân biệt |
|---|---|
| Số dân | Tổng số người (Hồ Sen 336 000) |
| Mật độ | Người trên mỗi km² (Minh Tâm 2 000) |
| Tỉ trọng dân số | Phần trăm dân của khu vực trong tỉnh (Hồ Sen 33,6%) |
| Bản đồ phân tầng | Tô theo lớp giá trị mật độ; một lớp là một khoảng, có ranh giới |
| Nhận xét | "Núi Mây chiếm 46,9% diện tích nhưng chỉ 8,2% dân số" – có số, kiểm chứng được |
| Giải thích | "Do địa hình núi, giao thông khó" – diễn giải, cần dẫn kiến thức SGK |

Ví dụ đúng: "Minh Tâm có mật độ 2 000 người/km², gấp 40 lần Núi Mây (50)." Phản ví dụ: "Dân cư phân bố không đều" – đúng nhưng không có số, không ai kiểm được.

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): trình bày được đặc điểm phân bố dân cư, các nhân tố ảnh hưởng; tính toán, đọc và thể hiện mật độ dân số trên bản đồ, biểu đồ. GV đối chiếu nguyên văn yêu cầu cần đạt môn Địa lý lớp 10 trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT, sửa đổi bởi TT 17/2025/TT-BGDĐT); bài không gán mã.

| 4C | Trong tiết |
|---|---|
| Context | Báo cáo giả lập ghi "mật độ tỉnh 686 người/km²". Có tin được không? |
| Challenge | "Khu vực đông dân nhất có phải chật nhất?" Dự đoán trước khi tính |
| Concept | Tính mật độ, chia lớp, tô bản đồ, so tỉ trọng diện tích – dân số |
| Conclusion | Viết 3 câu nhận xét có số, 1 câu giải thích ghi rõ là diễn giải |

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy học sinh **phân biệt tổng số với tỉ số**, kỹ năng cần cho cả đọc báo cáo của trường (ví dụ tỉ lệ chuyên cần phải có mẫu số). Dấu hiệu GV làm đúng: học sinh tự tính, không chép số; bản đồ có chú giải ghi rõ ranh giới lớp và ghi "số liệu giả lập"; nhận xét có số. Dấu hiệu chưa đúng: dùng bản đồ tải trên mạng không ghi nguồn, năm; nhận xét chỉ có tính từ; để AI tính thay mà không kiểm lại.

Ba câu hỏi trao đổi với GV:

1. "Bao nhiêu em còn lấy trung bình cộng các mật độ? Thầy cô sửa cho em ấy thế nào?"
2. "Nếu dùng số liệu thật, nguồn ghi năm nào, đơn vị hành chính nào?"
3. "Câu nhận xét nào của học sinh có số, câu nào là giải thích?"

## 3. Quan sát trực quan

Quan sát Hình 1: khu vực nào thuộc lớp IV? Hai khu vực nào cùng lớp III dù mật độ khác nhau? Lớp được nhận ra nhờ chữ số La Mã, không cần màu.

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k41cb-fig1-t k41cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k41cb-fig1-t">Bản đồ mật độ dân số Tỉnh Minh Họa, số liệu giả lập</title>
  <desc id="k41cb-fig1-d">Sơ đồ tỉnh tưởng tượng gồm 5 khu vực, không theo tỉ lệ diện tích. Phía tây là Núi Mây, mật độ 50 người trên km², lớp I. Phía bắc giữa là Đồi Chè, 180, lớp II. Phía nam giữa là Hồ Sen, 700, lớp III. Khu vực nhỏ Minh Tâm ở giữa phía đông, 2000, lớp IV. Dải phía đông giáp biển là Ven Biển, 500, lớp III. Chú giải: lớp I dưới 100, lớp II từ 100 đến 499, lớp III từ 500 đến 999, lớp IV từ 1000 trở lên.</desc>
  <style>.k41a{font:12px system-ui,sans-serif;fill:#10233f}.k41b{font:700 13px system-ui,sans-serif;fill:#10233f}.k41w{font:700 12px system-ui,sans-serif;fill:#fff}</style>
  <g stroke="#10233f" stroke-width="2">
  <path d="M20 20 L190 20 L170 150 L120 280 L20 280 Z" fill="#ffffff"/>
  <path d="M190 20 L330 20 L300 120 L170 150 Z" fill="#dfe4eb"/>
  <path d="M170 150 L300 120 L330 205 L250 280 L120 280 Z" fill="#9aa7ba"/>
  <path d="M330 20 L430 20 L430 280 L250 280 L330 205 L390 185 L380 105 L300 120 Z" fill="#9aa7ba"/>
  <path d="M300 120 L380 105 L390 185 L330 205 Z" fill="#2d3e57"/>
  </g>
  <text x="90" y="140" text-anchor="middle" class="k41b">Núi Mây</text><text x="90" y="158" text-anchor="middle" class="k41a">50 · I</text><text x="60" y="60" class="k41a">▲ ▲</text>
  <text x="250" y="70" text-anchor="middle" class="k41b">Đồi Chè</text><text x="250" y="88" text-anchor="middle" class="k41a">180 · II</text>
  <text x="225" y="210" text-anchor="middle" class="k41b">Hồ Sen</text><text x="225" y="228" text-anchor="middle" class="k41a">700 · III</text>
  <text x="345" y="152" text-anchor="middle" class="k41w">Minh Tâm</text><text x="345" y="170" text-anchor="middle" class="k41w">2000 · IV</text>
  <text x="392" y="60" text-anchor="middle" class="k41b">Ven Biển</text><text x="392" y="78" text-anchor="middle" class="k41a">500 · III</text>
  <text x="436" y="150" class="k41a">Biển</text>
  <text x="480" y="34" class="k41b">Mật độ (người/km²)</text>
  <g stroke="#10233f"><rect x="480" y="48" width="28" height="20" fill="#ffffff"/><rect x="480" y="78" width="28" height="20" fill="#dfe4eb"/><rect x="480" y="108" width="28" height="20" fill="#9aa7ba"/><rect x="480" y="138" width="28" height="20" fill="#2d3e57"/></g>
  <text x="518" y="63" class="k41a">I: dưới 100</text><text x="518" y="93" class="k41a">II: 100 – 499</text><text x="518" y="123" class="k41a">III: 500 – 999</text><text x="518" y="153" class="k41a">IV: từ 1000 trở lên</text>
  <text x="480" y="190" class="k41a">Mật độ chung cả tỉnh:</text><text x="480" y="208" class="k41b">≈ 286 người/km²</text>
  <text x="480" y="240" class="k41a">Sơ đồ, không theo tỉ lệ diện tích.</text><text x="480" y="258" class="k41a">Số liệu giả lập, vùng tưởng tượng.</text>
</svg>
<figcaption>Hình 1. Bản đồ phân tầng mật độ dân số Tỉnh Minh Họa (minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Quan sát Hình 2: khu vực nào có cột diện tích dài hơn hẳn cột dân số? Khu vực nào ngược lại?

<figure class="visual">
<svg viewBox="0 0 720 250" role="img" aria-labelledby="k41cb-fig2-t k41cb-fig2-d" xmlns="http://www.w3.org/2000/svg">
  <title id="k41cb-fig2-t">Tỉ trọng diện tích và tỉ trọng dân số 5 khu vực, số liệu giả lập</title>
  <desc id="k41cb-fig2-d">Biểu đồ thanh ngang ghép đôi, mỗi 10 phần trăm dài 80 đơn vị. Minh Tâm: diện tích 3,4%, dân số 24,0%. Hồ Sen: 13,7% và 33,6%. Ven Biển: 10,3% và 18,0%. Đồi Chè: 25,7% và 16,2%. Núi Mây: 46,9% và 8,2%. Thanh diện tích viền rỗng, thanh dân số tô đặc.</desc>
  <style>.k41c{font:12px system-ui,sans-serif;fill:#10233f}</style>
  <rect x="180" y="12" width="20" height="10" fill="#fff" stroke="#10233f"/><text x="206" y="21" class="k41c">Diện tích (%)</text><rect x="320" y="12" width="20" height="10" fill="#2d3e57"/><text x="346" y="21" class="k41c">Dân số (%)</text>
  <g class="k41c" text-anchor="end"><text x="170" y="56">Minh Tâm</text><text x="170" y="96">Hồ Sen</text><text x="170" y="136">Ven Biển</text><text x="170" y="176">Đồi Chè</text><text x="170" y="216">Núi Mây</text></g>
  <g fill="#fff" stroke="#10233f"><rect x="180" y="40" width="27.2" height="12"/><rect x="180" y="80" width="109.6" height="12"/><rect x="180" y="120" width="82.4" height="12"/><rect x="180" y="160" width="205.6" height="12"/><rect x="180" y="200" width="375.2" height="12"/></g>
  <g fill="#2d3e57"><rect x="180" y="53" width="192" height="12"/><rect x="180" y="93" width="268.8" height="12"/><rect x="180" y="133" width="144" height="12"/><rect x="180" y="173" width="129.6" height="12"/><rect x="180" y="213" width="65.6" height="12"/></g>
  <g class="k41c"><text x="213" y="50">3,4</text><text x="378" y="64">24,0</text><text x="296" y="90">13,7</text><text x="455" y="104">33,6</text><text x="268" y="130">10,3</text><text x="330" y="144">18,0</text><text x="392" y="170">25,7</text><text x="316" y="184">16,2</text><text x="561" y="210">46,9</text><text x="252" y="224">8,2</text></g>
  <line x1="180" y1="32" x2="180" y2="232" stroke="#10233f" stroke-width="2"/>
  <text x="180" y="246" class="k41c">0%</text><text x="580" y="246" text-anchor="middle" class="k41c">50%</text><line x1="580" y1="228" x2="580" y2="234" stroke="#10233f"/>
</svg>
<figcaption>Hình 2. So sánh tỉ trọng diện tích và tỉ trọng dân số (minh họa nguyên bản, số liệu giả lập).</figcaption>
</figure>

Đọc kết hợp hai hình: Núi Mây thanh diện tích dài nhất nhưng thanh dân số ngắn nhất, và ở lớp I trên bản đồ. Hồ Sen có thanh dân số dài nhất nhưng chỉ ở lớp III.

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: phiếu in, máy tính cầm tay, bút chì | Tính, tô bản đồ bằng ký hiệu (trắng, chấm, gạch, tô kín) | Phiếu A4, máy tính | Mất thời gian tính tay | **Mặc định** |
| Bảng tính (Excel/Sheets) | Công thức mật độ = dân số / diện tích, tỉ trọng = phần / tổng | Máy tính phòng tin; kiểm tra trang chính thức về tài khoản | Học sinh có thể kéo sai công thức | Khi có phòng máy, để học sinh tự kiểm |
| AI chat (cho GV) | Soạn câu hỏi biến thể, lỗi thường gặp qua prompt `p-k41-cb` | Kiểm tra trang chính thức tại thời điểm dùng | Có thể tính sai, tự bịa số liệu "thật" | Cần thêm bài luyện; GV tính lại mọi số |
| AI Agent | Tự lấy số liệu trên mạng, vẽ bản đồ | Cần môi trường được phép | Dễ lấy số liệu sai năm, sai địa giới, không rõ giấy phép | Không dùng cho tiết này |
| Nền tảng sẵn có: Lab L14 | Phần Bản đồ: đọc hướng, độ cao, chú giải Tỉnh Minh Họa | Trình duyệt, chạy cục bộ | Không có lớp dân số | Khởi động 4 phút, liên hệ địa hình |

## 5. Cầm tay chỉ việc

**Bước 1. Chuẩn bị.** In phiếu (mục 6) và Hình 1 bản trống (chỉ có đường ranh giới, chưa tô). Mỗi nhóm có máy tính cầm tay. Nếu dùng số liệu thật, thay bảng ở mục 1, ghi nguồn, năm, đơn vị, và tự tính lại đáp án.

**Bước 2. Khởi động Lab L14 phần Bản đồ (4 phút).** Trả lời câu hỏi về vùng núi và hướng sông. Hỏi: "Theo em, người dân sẽ sống nhiều ở vùng núi tây bắc hay đồng bằng giữa tỉnh?" Ghi dự đoán lên bảng. Lỗi: biến dự đoán thành kết luận. Sửa: ghi chữ "dự đoán" cạnh câu.

**Bước 3. Tính mật độ.** Mật độ = dân số : diện tích. Đáp án:

| Khu vực | Phép tính | Mật độ (người/km²) | Lớp |
|---|---|---:|---|
| Minh Tâm | 240 000 : 120 | 2 000 | IV |
| Hồ Sen | 336 000 : 480 | 700 | III |
| Ven Biển | 180 000 : 360 | 500 | III |
| Đồi Chè | 162 000 : 900 | 180 | II |
| Núi Mây | 82 000 : 1 640 | 50 | I |
| Cả tỉnh | 1 000 000 : 3 500 | ≈ 286 | II |

Lỗi thường gặp: (a) chia ngược diện tích cho dân số, ra 0,0005; sửa: hỏi "mỗi km² có bao nhiêu người?"; (b) cộng 5 mật độ chia 5, ra 686; sửa: cho tính lại bằng tổng – tổng và so hai con số.

Bảng tính (tùy chọn): cột B dân số, cột C diện tích, ô D2 gõ `=B2/C2` rồi kéo xuống; ô tổng dùng `=SUM(B2:B6)/SUM(C2:C6)`, không dùng `=AVERAGE(D2:D6)`. Chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm ô công thức có cùng chức năng.

**Bước 4. Tô bản đồ.** Theo chú giải 4 lớp. Bản in đen trắng: lớp I để trắng, II chấm thưa, III gạch chéo, IV tô kín bút chì. Kết quả nhìn thấy: dải sáng phía tây, đậm dần về Minh Tâm. Lỗi: Ven Biển (500) xếp lớp II. Sửa: đọc lại "500 – 999".

**Bước 5. Tỉ trọng.** Tỉ trọng = giá trị khu vực : tổng × 100. Đáp án diện tích: 3,4 – 13,7 – 10,3 – 25,7 – 46,9 (%); dân số: 24,0 – 33,6 – 18,0 – 16,2 – 8,2 (%). Kiểm tra: mỗi cột cộng lại bằng 100. Lỗi: chia cho tổng sai (chia dân số cho 3 500). Sửa: tỉ trọng dân số chia cho tổng dân số.

**Bước 6. Dạy 45 phút.**

| Phút | 4C | GV làm | HS làm |
|---|---|---|---|
| 0–4 | Context | Chiếu câu "mật độ tỉnh 686" | Đoán đúng hay sai |
| 4–8 | Concept | Lab L14 phần Bản đồ | Trả lời, ghi dự đoán phân bố |
| 8–10 | Challenge | "Đông dân nhất có chật nhất?" | Giơ thẻ Có/Không |
| 10–22 | Concept | Đi kiểm phép tính từng nhóm | Bài 1, Bài 2 |
| 22–30 | Concept | Phát bản đồ trống | Bài 3: tô theo lớp |
| 30–37 | Concept | Chiếu Hình 2 sau khi nhóm tính xong | Bài 4: tỉ trọng, so với Hình 2 |
| 37–45 | Conclusion | Gọi 2 nhóm đọc nhận xét | Bài 5, phiếu ra cửa |

**Bước 7. Storyboard.** Không cần video: các thao tác là tính và tô trên giấy, Hình 1 và Hình 2 đủ cho trình chiếu. Nếu cần video 60 giây cho học sinh vắng, dùng 4 khung: (1) hai phòng học ẩn dụ, phụ đề "Đông người khác chật"; (2) phép tính 336 000 : 480, phụ đề "người trên mỗi km²"; (3) gạch bỏ "686", phụ đề "tổng dân : tổng diện tích"; (4) bản đồ đã tô, phụ đề "Đọc ranh giới lớp trong chú giải".

## 6. Thực hành có hướng dẫn

GV tự làm trước: tính lại bảng Bước 3, tô một bản đồ mẫu; chạy prompt `p-k41-cb` với *lop* = 10, *ten_vung* = "Tỉnh Minh Họa (giả lập)", *bang_so_lieu* = bảng mục 1, *nguon_so_lieu* = "số liệu giả lập do nhóm biên soạn đặt"; tính lại mọi đáp án AI đưa ra.

**Phiếu học tập – Mật độ dân số Tỉnh Minh Họa** (bản in A4, dùng được khi không có màn hình; số liệu giả lập)

Mã HS: `HS_DEMO_…` – Nhóm: ……

Bài 1. Tính mật độ 5 khu vực (bảng mục 1). Ghi phép tính và đơn vị.

Bài 2. Tính mật độ cả tỉnh. Bạn `HS_DEMO_33` ra 686 người/km². Bạn làm sai ở đâu?

Bài 3. Tô bản đồ theo chú giải I–IV (trắng, chấm, gạch, tô kín). Ghi tên bản đồ, nguồn và dòng "số liệu giả lập".

Bài 4. Tính tỉ trọng diện tích và tỉ trọng dân số của Núi Mây và Minh Tâm.

Bài 5. Viết 3 câu nhận xét có số liệu và 1 câu giải thích bắt đầu bằng "Có thể do …, theo SGK …".

Phiếu ra cửa: "Khu vực đông dân nhất là …, nhưng khu vực dày dân nhất là …, vì …"

## 7. Kiểm tra sản phẩm

| Bài | Đáp án |
|---|---|
| 1 | Theo bảng Bước 3 |
| 2 | 1 000 000 : 3 500 ≈ 285,7, làm tròn 286 người/km². Bạn lấy trung bình cộng 5 mật độ (3 430 : 5 = 686), coi khu vực 120 km² nặng như khu vực 1 640 km² |
| 3 | Núi Mây I; Đồi Chè II; Hồ Sen III; Ven Biển III; Minh Tâm IV |
| 4 | Núi Mây: 46,9% diện tích, 8,2% dân số. Minh Tâm: 3,4% diện tích, 24,0% dân số |
| 5 | Ví dụ: "Mật độ cao nhất ở Minh Tâm (2 000), thấp nhất ở Núi Mây (50), chênh 40 lần." "Hồ Sen đông dân nhất (33,6% dân số) nhưng mật độ 700, thấp hơn Minh Tâm." Câu giải thích (địa hình, đô thị, giao thông) chấp nhận khi ghi là diễn giải theo SGK |

Lỗi thường gặp: nhầm số dân với mật độ; ghi mật độ không đơn vị; tỉ trọng cộng lại 99,9 hoặc 100,1 do làm tròn (chấp nhận, ghi chú làm tròn); tô theo cảm giác "màu đậm là đông dân".

- [ ] Bảng số liệu ghi rõ "giả lập" hoặc có nguồn, năm, đơn vị.
- [ ] Đáp án tính lại bằng máy tính, cột tỉ trọng cộng ≈ 100%.
- [ ] Bản đồ có tên, chú giải ghi ranh giới lớp, đọc được khi in đen trắng.
- [ ] Đầu ra AI không chứa số liệu "thật" không nguồn.

| Ca kiểm thử | Kết quả đúng |
|---|---|
| Mật độ 500 | Lớp III |
| Mật độ 99 | Lớp I |
| Dùng `=AVERAGE` cho mật độ chung | Ra 686, sai; phải là ≈ 286 |
| Đổi Núi Mây thành 1 640 km², 164 000 người | Mật độ 100, chuyển sang lớp II |

## 8. Vận dụng sáng tạo

Tình huống mới: Tỉnh Minh Họa giả định mở khu công nghiệp ở Ven Biển, dân số khu vực tăng thêm 36 000 người. Học sinh tính mật độ mới (216 000 : 360 = 600, vẫn lớp III) và mật độ chung mới (1 036 000 : 3 500 ≈ 296). Nhóm khá đề xuất cách chia lớp khác (3 lớp) và giải thích bản đồ thay đổi thế nào – cho thấy cách chia lớp cũng là một lựa chọn của người vẽ.

Không có máy chiếu (phương án ngoại tuyến): toàn bộ bài làm trên phiếu in và bản đồ trống; bỏ Lab L14, khởi động bằng câu hỏi hai phòng học. Thiếu máy tính cầm tay: số liệu đã chọn để chia nhẩm được. Học sinh cần hỗ trợ: phát bảng đã điền sẵn phép tính, chỉ yêu cầu ra kết quả và xếp lớp.

Dùng số liệu thật ở tiết sau: chọn 5 tỉnh trong Atlat hoặc niên giám, ghi năm; nhắc học sinh không trộn số liệu khác năm hoặc khác địa giới.

Nhận xét theo hướng tiến bộ: "`HS_DEMO_33` đã tính đúng mật độ từng khu vực; lần sau kiểm tra mật độ chung bằng tổng – tổng." Đánh giá học sinh THPT theo TT 22/2021/TT-BGDĐT đã được sửa đổi bởi TT 89/2026/TT-BGDĐT; bài không nêu điểm hay mức. AI không chấm bài. Trích dẫn văn bản chưa qua người duyệt pháp lý.

## 9. Hướng dẫn lại

Kịch bản 30 phút cho TTCM tập huấn tổ Địa lý:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | Mỗi GV tính nhanh mật độ chung | "Ai ra 686? Vì sao hấp dẫn?" |
| 4–12 | Cặp GV tính 5 khu vực, xếp lớp, tô bản đồ trống | "Ven Biển thuộc lớp nào?" |
| 12–18 | So với Hình 1, Hình 2 và đáp án mục 7 | "Hình nào giúp học sinh thấy đông dân khác dày dân?" |
| 18–25 | Thảo luận thay bằng số liệu thật: nguồn, năm, địa giới | "Ghi nguồn thế nào cho đủ?" |
| 25–30 | Thống nhất tiêu chí dự giờ | "Dự giờ đếm gì: số nhận xét có số liệu" |

Bản 15 phút: phút 0–12 và 3 phút thống nhất dự giờ. Bản 45 phút: thêm 15 phút chạy prompt `p-k41-cb`, GV tính lại từng đáp án AI và ghi lỗi (nếu có).

Đồng đẳng: dự giờ chéo, đếm số học sinh còn dùng trung bình cộng ở phiếu ra cửa. Hỗ trợ 1:1: GV ngại bảng tính dùng phương án tính tay.

## 10. Đánh giá

GV tự chấm theo rubric 3 tiêu chí (0–3) và 4 câu hỏi có phản hồi. Người dự giờ ưu tiên tiêu chí "Nhận xét có số liệu".

Minh chứng: **P5** – prompt `p-k41-cb` đã điền, bảng đáp án GV tính lại; **P7** – ảnh bản đồ học sinh tô (không có mặt, không có tên), phiếu dự giờ.

Tiếp theo: dùng cùng quy trình (tính – chia lớp – tô – nhận xét có số) cho bài đô thị hóa; tổ so tỉ lệ học sinh tính đúng mật độ chung đầu và cuối học kỳ.
