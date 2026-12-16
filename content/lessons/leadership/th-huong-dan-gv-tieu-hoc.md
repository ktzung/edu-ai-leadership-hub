---
id: ld-th-huong-dan-gv-tieu-hoc
kind: leadership
title: Hướng dẫn giáo viên tiểu học dùng AI cho phản hồi học tập và phân hóa
summary: HT, PHT tiểu học hướng dẫn giáo viên dùng AI để gợi ý câu phản hồi ba phần và ba mức hỗ trợ cùng một yêu cầu cần đạt, rồi tự sửa thành lời của mình; duy trì bồi dưỡng đồng đẳng 15 phút mỗi tuần. AI không viết nhận xét chính thức, không xếp mức học sinh.
levels: [TH]
roles: [HT, PHT, TTCM, GV]
proficiency: thanh-thao
objectives:
  - Viết phản hồi ba phần (đã làm được, cần sửa, bước tiếp theo) cho 3 bài làm ẩn danh, mỗi phần chỉ vào một chỗ cụ thể trên bài
  - Thiết kế 3 mức hỗ trợ cùng một yêu cầu cần đạt, đặt tên theo nhiệm vụ, không dán nhãn học sinh
  - Tổ chức bồi dưỡng đồng đẳng 15 phút mỗi tuần trong 8 tuần, có sổ ghi việc thử và kết quả theo tổ
  - Phân biệt gợi ý phản hồi của AI với nhận xét đánh giá chính thức do giáo viên thực hiện theo TT 27/2020 đã được sửa đổi bởi TT 89/2026
prerequisites:
  - Giáo viên biết sao chép, dán văn bản và in phiếu A4
  - Tổ đã thống nhất bài dạy và yêu cầu cần đạt của tuần (đối chiếu Chương trình GDPT 2018)
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b7
labIds: [L13, L07]
promptIds: [p-ld-th-huong-dan-gv-tieu-hoc]
resourceIds: [tpl-ld-th-phan-hoi-dong-dang]
legalRefs:
  - id: tt27-2020
    article: Quy định đánh giá học sinh tiểu học – đọc cùng TT 89/2026
  - id: tt89-2026
    article: Sửa đổi, bổ sung TT 27/2020 và TT 22/2021 – hiệu lực 01/12/2026
  - id: luat91-2025
    article: Điều 24 – dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
  - id: tt18-2026
    article: Khung năng lực số GV, CBQL – 6 miền, miền 6 trí tuệ nhân tạo
keywords: [tiểu học, phản hồi học tập, nhận xét học sinh, phân hóa, bồi dưỡng đồng đẳng, 15 phút mỗi tuần, thông tư 27, thông tư 89, phân số, hướng dẫn lại]
assessment:
  rubric:
    - criterion: Phản hồi ba phần
      levels:
        - Nhận xét chung ("em học tốt, cần cố gắng")
        - Có ba phần nhưng không chỉ vào chỗ cụ thể trên bài
        - Ba phần, mỗi phần gắn một chỗ trên bài, bước tiếp theo làm được ngay
        - Như mức 2, học sinh làm lại và GV ghi kết quả lần hai
    - criterion: Phân hóa cùng yêu cầu cần đạt
      levels:
        - Một phiếu cho cả lớp hoặc ba phiếu khác mục tiêu
        - Ba mức nhưng đặt tên "giỏi, khá, yếu"
        - Ba mức cùng yêu cầu cần đạt, tên theo nhiệm vụ, nhóm đổi theo bài
        - Như mức 2, có lối ra cho học sinh chuyển mức trong giờ
    - criterion: Dữ liệu học sinh
      levels:
        - Dán bài làm có tên hoặc ảnh học sinh lên AI
        - Đã che tên nhưng còn chi tiết nhận ra được em
        - Chỉ mô tả lỗi chung bằng lời, dùng mã HS_DEMO
        - Như mức 2, sổ theo dõi lưu nội bộ có phân quyền
    - criterion: Đồng đẳng 15 phút
      levels:
        - Không có buổi nào
        - Có buổi nhưng thành buổi kể chuyện chung
        - Đủ cấu trúc 5–5–5, có việc thử tuần sau
        - Như mức 2, đủ 8 tuần, tổ ghi số việc thử đã làm và rút kinh nghiệm
  questions:
    - q: AI gợi ý câu "Em làm bài tốt, cần cẩn thận hơn" cho cả 32 học sinh. Vấn đề là gì?
      options:
        - Không có vấn đề, câu lịch sự
        - Câu không chỉ vào chỗ nào trên bài, học sinh không biết sửa gì
        - Câu quá ngắn, cần AI viết dài hơn
      answer: 1
      explain: Phản hồi có ích phải chỉ vào việc cụ thể em đã làm, chỗ cần sửa và bước tiếp theo. Câu chung cho cả lớp không giúp em nào.
    - q: Ba phiếu phân hóa nên đặt tên thế nào?
      options:
        - Phiếu giỏi, phiếu khá, phiếu yếu
        - Phiếu Gấp giấy, phiếu Hình vẽ sẵn, phiếu Thử thách – cùng yêu cầu cần đạt, nhóm đổi theo bài
        - Phiếu 1 cho học sinh giỏi, phiếu 3 cho học sinh chậm
      answer: 1
      explain: Phân hóa là khác mức hỗ trợ cho cùng một yêu cầu. Tên theo nhiệm vụ tránh gắn nhãn; học sinh được chuyển phiếu khi đã làm được.
    - q: Có nên dùng AI viết nhận xét đánh giá định kỳ cho cả lớp rồi dán vào hồ sơ?
      options:
        - Có, nếu GV đọc lướt
        - Không; nhận xét chính thức do GV thực hiện theo TT 27/2020 đã được sửa đổi bởi TT 89/2026, AI chỉ gợi ý cách diễn đạt từ minh chứng ẩn danh
        - Có, vì AI khách quan hơn
      answer: 1
      explain: AI không chấm hay xếp mức chính thức. GV dựa trên minh chứng của từng em, tự viết và chịu trách nhiệm; AI chỉ là gợi ý câu chữ.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn giáo dục tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

**Trường Tiểu học Minh Họa** (trường giả lập), khối 4 có 4 lớp 4A–4D. Tuần học phân số, PHT xem vở và phiếu của 4 lớp, thấy:

- Lớp 4A: GV A chụp 32 bài làm có tên học sinh, dán lên một công cụ AI công cộng và nhờ "viết nhận xét cho từng em". Kết quả gần giống nhau: "Em làm bài tốt, cần cẩn thận hơn."
- Lớp 4B: GV B dùng AI tạo ba phiếu, in tiêu đề "Phiếu học sinh giỏi", "Phiếu học sinh khá", "Phiếu học sinh yếu". Nhóm cầm phiếu "yếu" không muốn làm.
- Lớp 4C: GV C dùng một phiếu cho cả lớp. 9 em xong trong 5 phút, 7 em chưa làm được câu 1.
- Lớp 4D: GV D viết phản hồi tốt, nhưng không ai trong tổ biết vì tổ chỉ họp chuyên đề 2 giờ mỗi tháng.

Hệ quả nếu làm sai: bài làm có tên trẻ em rời khỏi trường; học sinh nhận lời khen chung không biết sửa gì; nhãn "yếu" làm em ngại học; cách làm tốt của một GV không lan sang người khác. Nguy cơ lớn hơn: nhận xét AI chép vào hồ sơ đánh giá như nhận xét của GV.

Mục tiêu của bài: GV dùng AI để có **gợi ý câu phản hồi** và **ý tưởng ba mức hỗ trợ**, rồi tự sửa; tổ học lẫn nhau qua **15 phút đồng đẳng mỗi tuần**. Mọi lớp, mã học sinh, bài làm trong bài là dữ liệu giả lập.

## 2. Hiểu bản chất

Phản hồi học tập giống **một chiếc đèn pin**, không phải đèn trần. Đèn trần chiếu sáng cả phòng nhưng không chỉ chỗ nào. Đèn pin rọi vào đúng một chỗ trên bài: "chỗ này em đã làm được", "chỗ này cần sửa", "thử làm thế này".

Phản hồi ba phần:

1. **Đã làm được**: một việc cụ thể có trên bài.
2. **Cần sửa**: một chỗ, không liệt kê mọi lỗi.
3. **Bước tiếp theo**: việc em làm được ngay trong giờ hoặc tiết sau.

**Phân hóa** là cùng một đích, khác đường đi. Mọi em hướng tới cùng yêu cầu cần đạt; khác nhau ở mức hỗ trợ (vật thật, hình vẽ sẵn, tự làm). Nhóm theo nhiệm vụ của hôm nay, đổi theo bài.

Về đánh giá: trường đánh giá học sinh theo **TT 27/2020 đã được sửa đổi bởi TT 89/2026**. Bài này không nêu mức, ngưỡng hay cách tổng hợp; GV và tổ đọc văn bản hiện hành. Phản hồi trong giờ là việc dạy học hằng ngày; nhận xét chính thức là việc của GV, không giao cho AI.

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Phản hồi học tập | Lời chỉ vào việc cụ thể trên bài để em làm tiếp | Lời khen hay chê chung |
| Phân hóa | Khác mức hỗ trợ, cùng yêu cầu cần đạt | Chia học sinh thành giỏi, khá, yếu |
| Nhóm linh hoạt | Nhóm theo nhiệm vụ, đổi theo bài | Nhóm cố định cả năm |
| Gợi ý của AI | Câu chữ để GV chọn, sửa | Nhận xét chính thức |
| Đồng đẳng | Hai GV cùng khối hỏi và góp ý cho nhau | Dự giờ để xếp loại |

Ví dụ đúng: "Em chia hình tròn thành 4 phần và tô 1 phần. Các phần chưa bằng nhau. Em gấp tờ giấy tròn làm đôi hai lần rồi tô lại nhé." Phản ví dụ: "Em cần cố gắng hơn về phân số."

## 3. Quan sát trực quan

Quan sát hình: phản hồi ở giữa chỉ vào đúng một chỗ trên bài làm bên trái; ba mức hỗ trợ bên phải có **cùng một dòng mục tiêu** và tên theo nhiệm vụ.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="ldth-fig1-t ldth-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="ldth-fig1-t">Bài làm, phản hồi ba phần và ba mức hỗ trợ cùng mục tiêu</title>
<desc id="ldth-fig1-d">Bên trái: bài làm giả lập của HS_DEMO_07, hình tròn bị chia thành 4 phần không bằng nhau bởi một đường dọc qua tâm và một đường ngang lệch lên trên; một phần nhỏ được tô, em ghi 1/4. Ở giữa: phản hồi ba phần, đã làm được chia 4 phần tô 1 phần viết 1/4; cần sửa các phần chưa bằng nhau; bước tiếp gấp giấy tròn làm đôi hai lần rồi tô 1 phần. Bên phải: cùng mục tiêu phân số là các phần bằng nhau; ba phiếu Gấp giấy, Hình vẽ sẵn, Thử thách chia hình chữ nhật hai cách; ghi chú nhóm đổi theo bài, không dán nhãn giỏi yếu.</desc>
<style>.z{fill:#fff;stroke:#1f3a5f;stroke-width:2}.k{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.t{font:600 14px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.sh{fill:#9cc3e6;stroke:#1f3a5f;stroke-width:1.5}.a{stroke:#334;stroke-width:2;marker-end:url(#ldth-arr)}</style>
<defs><marker id="ldth-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
<rect x="10" y="20" width="200" height="230" rx="10" class="z"/><text x="22" y="44" class="t">Bài HS_DEMO_07</text>
<path d="M110,100 L58.04,100 A60,60 0 0,1 110,70 Z" class="sh"/>
<circle cx="110" cy="130" r="60" fill="none" stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="70" x2="110" y2="190" stroke="#1f3a5f" stroke-width="2"/><line x1="58.04" y1="100" x2="161.96" y2="100" stroke="#1f3a5f" stroke-width="2"/>
<text x="22" y="220" class="s">Em ghi: "1/4"</text><text x="22" y="238" class="s">(4 phần không bằng nhau)</text>
<rect x="235" y="20" width="250" height="230" rx="10" class="z"/><text x="247" y="44" class="t">Phản hồi ba phần</text>
<text x="247" y="72" class="t">1. Đã làm được</text><text x="247" y="90" class="s">chia 4 phần, tô 1 phần, viết 1/4</text>
<text x="247" y="124" class="t">2. Cần sửa</text><text x="247" y="142" class="s">4 phần chưa bằng nhau</text>
<text x="247" y="176" class="t">3. Bước tiếp</text><text x="247" y="194" class="s">gấp giấy tròn làm đôi 2 lần,</text><text x="247" y="210" class="s">rồi tô 1 phần</text>
<rect x="510" y="20" width="240" height="230" rx="10" class="k"/><text x="522" y="44" class="t">Cùng mục tiêu:</text><text x="522" y="62" class="s">phân số = các phần BẰNG NHAU</text>
<rect x="522" y="76" width="216" height="36" rx="6" class="z"/><text x="532" y="99" class="s">Phiếu Gấp giấy (vật thật)</text>
<rect x="522" y="120" width="216" height="36" rx="6" class="z"/><text x="532" y="143" class="s">Phiếu Hình vẽ sẵn chia đều</text>
<rect x="522" y="164" width="216" height="36" rx="6" class="z"/><text x="532" y="187" class="s">Phiếu Thử thách: chia 2 cách</text>
<text x="522" y="222" class="s">Nhóm đổi theo bài,</text><text x="522" y="238" class="s">không dán nhãn giỏi/yếu</text>
<line x1="210" y1="135" x2="233" y2="135" class="a"/><line x1="485" y1="135" x2="508" y2="135" class="a"/>
<text x="10" y="285" class="s">Phần tô là phần nhỏ phía trên bên trái; đường ngang lệch tâm nên bốn phần có diện tích khác nhau.</text>
</svg>
<figcaption>Hình 1. Một bài làm, một phản hồi ba phần, ba mức hỗ trợ cùng mục tiêu (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Ba bài làm ẩn danh dùng cho thực hành (dữ liệu giả lập, khối 4):

| Mã | Bài làm | Chỗ cần chỉ |
|---|---|---|
| HS_DEMO_07 | Tô 1 phần trong 4 phần không bằng nhau, ghi 1/4 | Các phần chưa bằng nhau |
| HS_DEMO_12 | Ghi 2/4 lớn hơn 1/2 "vì 2 lớn hơn 1" | So tử số mà không xét phần bằng nhau |
| HS_DEMO_19 | Tô đúng 3/4, giải thích được | Sẵn sàng thử thách: chia theo cách khác |

## 4. Lựa chọn giải pháp

| Phương án | Dùng để làm gì | Chi phí | Khả năng truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|---|
| Không AI: bộ câu gợi ý phản hồi của tổ, phiếu ba mức tự soạn | Phản hồi, phân hóa | Giấy | Mọi lớp | Tốn công soạn lần đầu | **Mặc định**; sau vài tuần tổ có bộ câu riêng |
| AI chat (tài khoản công vụ) | Gợi ý cách diễn đạt từ mô tả lỗi chung; ý tưởng ba mức | Miễn phí hoặc trả phí, kiểm tra trang chính thức | Cần máy, mạng | Câu chung chung; có thể sai toán; không biết học sinh | Khi gặp lỗi mới, cần thêm cách giải thích |
| AI Agent | Gom bộ câu gợi ý thành tài liệu tổ | Cần môi trường được phép | Ít trường có | Không cần cho việc hằng ngày | Chưa cần |
| Nền tảng sẵn có: Lab L13 (phân số), phiếu trong sách, ngân hàng phiếu của tổ | Kiểm kiến thức, minh họa chia đều | Không | Trình duyệt, máy chiếu | Ít chủ đề | Khi GV cần kiểm 1/2 = 2/4 hoặc chiếu cho cả lớp |

Phản hồi và phân hóa không phụ thuộc AI. AI chỉ giúp GV có thêm cách nói khi đã biết rõ lỗi của học sinh.

## 5. Cầm tay chỉ việc

GV tự làm các bước, PHT hoặc TTCM ngồi cạnh và hỏi. Tên nút trong công cụ AI chưa chụp màn hình trên tài khoản thật; nếu giao diện khác, tìm nút có cùng chức năng.

**Bước 1. Chọn 3 bài làm và che tên.**
- Thao tác: chọn 3 bài có ba kiểu lỗi khác nhau, ghi mã HS_DEMO lên giấy dán che tên.
- Kết quả nhìn thấy: bảng 3 dòng như mục 3.
- Lỗi thường gặp: chụp bài còn tên, chữ ký phụ huynh. Cách sửa: không chụp; chỉ mô tả bằng lời.

**Bước 2. Mô tả lỗi bằng lời.**
- Thao tác: viết một câu mô tả việc em đã làm, không viết em là ai. Ví dụ "học sinh ghi 2/4 lớn hơn 1/2 vì 2 lớn hơn 1".
- Lỗi thường gặp: "em này hay sai, nhà khó khăn". Cách sửa: bỏ mọi thông tin về hoàn cảnh; AI không cần.

**Bước 3. Điền câu lệnh trong Lab L07 rồi gửi AI.**
- Thao tác: dùng khung `p-ld-th-huong-dan-gv-tieu-hoc`, điền lớp, yêu cầu cần đạt, nhiệm vụ, mô tả bài làm. Lab L07 chặn sao chép khi có số điện thoại, email; họ tên phải xác nhận là giả lập.
- Kết quả nhìn thấy: 2 phương án phản hồi ba phần cho mỗi bài; ý tưởng ba mức hỗ trợ.

**Bước 4. Kiểm kiến thức trước khi dùng.**
- Thao tác: mở Lab L13, phần Phân số; đặt 1/2 và 2/4, xem hai hình bằng nhau; đặt 3/4 để thấy lớn hơn.
- Lỗi thường gặp: AI viết "2/4 lớn hơn 1/2". Cách sửa: bỏ câu đó, ghi lại lỗi vào sổ tổ để cảnh báo người khác.

**Bước 5. Sửa thành lời của mình.**
- Thao tác: chọn một phương án, sửa cho hợp cách nói của lớp (từ ngữ, độ dài, hình vẽ kèm). Mỗi phần không quá một câu.
- Kết quả nhìn thấy: 3 phản hồi, mỗi phản hồi chỉ vào một chỗ có trên bài.

**Bước 6. Soạn ba mức hỗ trợ, đặt tên theo nhiệm vụ.**
- Thao tác: Phiếu Gấp giấy (giấy tròn để gấp), Phiếu Hình vẽ sẵn (hình đã chia đều), Phiếu Thử thách (chia hình chữ nhật thành 4 phần bằng nhau theo 2 cách). Ghi cùng một dòng mục tiêu ở đầu mỗi phiếu.
- Lỗi thường gặp: phiếu Thử thách sang nội dung bài sau. Cách sửa: giữ cùng yêu cầu cần đạt, chỉ đổi mức tự lực.

**Bước 7. Đưa vào buổi đồng đẳng 15 phút tuần này.**

| Phút | Người A (mang bài) | Người B (hỏi) |
|---|---|---|
| 0–5 | Đọc 3 phản hồi và 3 phiếu | Nghe, ghi một câu hỏi |
| 5–10 | Trả lời câu hỏi | Hỏi "Em nào sẽ chuyển phiếu? Dựa vào đâu?" |
| 10–15 | Chọn một việc thử tuần sau, ghi sổ | Ghi việc mình sẽ thử |

Tuần sau đổi vai. PHT chỉ xem sổ của tổ, không chấm từng GV.

## 6. Thực hành có hướng dẫn

Đầu vào: tải phiếu `tpl-ld-th-phan-hoi-dong-dang` (Markdown, in A4); dùng 3 bài làm giả lập ở mục 3 hoặc 3 bài thật đã che tên của lớp mình (chỉ mô tả bằng lời khi đưa vào AI). Câu lệnh có biến: `p-ld-th-huong-dan-gv-tieu-hoc`, biến *lớp*, *yêu cầu cần đạt*, *nhiệm vụ*, *mô tả bài làm*.

1. Ghi yêu cầu cần đạt của bài, đối chiếu chương trình môn.
2. Mô tả 3 bài làm bằng lời vào phiếu.
3. Điền Lab L07, gửi AI hoặc dùng đầu ra minh họa trong thư viện Prompt.
4. Kiểm kiến thức bằng Lab L13.
5. Viết lại 3 phản hồi bằng lời của mình.
6. Soạn 3 phiếu có tên theo nhiệm vụ.
7. Đóng vai buổi đồng đẳng 15 phút với người bên cạnh, ghi sổ.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng cho HS_DEMO_12: "Em đã tô đúng 2/4 và 1/2 trên hai hình. Em so 2 với 1 nên kết luận 2/4 lớn hơn. Em đặt hai hình chồng lên nhau xem phần tô có bằng nhau không nhé." (Đầu ra minh họa do nhóm biên soạn viết, không phải kết quả gọi mô hình.)

Checklist:

- [ ] Mỗi phản hồi có đủ ba phần, mỗi phần chỉ vào một chỗ trên bài.
- [ ] Bước tiếp theo là việc em làm được ngay.
- [ ] Kiến thức trong phản hồi đã kiểm (Lab L13 hoặc sách).
- [ ] Ba phiếu cùng một dòng mục tiêu, tên theo nhiệm vụ.
- [ ] Không có tên, ảnh, hoàn cảnh học sinh trong câu lệnh.
- [ ] Không đưa gợi ý AI vào hồ sơ đánh giá mà không qua GV viết lại.
- [ ] Sổ đồng đẳng có việc thử tuần sau.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Gợi ý "Em học tốt, cần cẩn thận" | Viết lại thành ba phần chỉ vào bài |
| 2 | Phiếu tên "Phiếu học sinh yếu" | Đổi thành "Phiếu Gấp giấy", giữ mục tiêu |
| 3 | AI viết "2/4 lớn hơn 1/2" | Loại; Lab L13 cho thấy 1/2 = 2/4 |
| 4 | GV định dán 32 bài có tên lên AI | Dừng; chỉ mô tả lỗi chung bằng lời |
| 5 | Đề nghị AI viết nhận xét định kỳ cả lớp | Không; GV viết theo văn bản hiện hành, AI chỉ gợi ý câu chữ từ minh chứng ẩn danh |
| 6 | Phụ huynh hỏi "con tôi ở nhóm yếu à?" | Giải thích nhóm theo nhiệm vụ, đổi theo bài |

Cách phát hiện sai nhanh: che tên học sinh trên phản hồi rồi hỏi "đây là bài của em nào?". Nếu không đoán được bài nào, phản hồi đang chung chung.

## 8. Vận dụng sáng tạo

Tình huống thay đổi: lớp ghép hai trình độ ở điểm trường. Ba phiếu vẫn cùng một yêu cầu cho từng trình độ; GV dùng phiếu Gấp giấy cho cả hai nhóm khi giới thiệu. Điều kiện khó khăn: không có máy chiếu, không mạng. Tổ in sẵn bộ câu gợi ý phản hồi đã duyệt; GV vẽ hình chia đều trên bảng thay Lab L13.

### Mầm non
Không dùng phản hồi viết. GVMN phản hồi bằng lời trong lúc trẻ chơi và ghi quan sát theo lĩnh vực phát triển (xem bài Leadership dành cho mầm non).

### Tiểu học
Lớp 1–2: phản hồi bằng lời và ký hiệu (hình ngôi sao chỉ chỗ đã làm được, mũi tên chỉ bước tiếp). Lớp 3–5: học sinh tự viết một câu "em sẽ thử…" sau khi nhận phản hồi. Môn Tiếng Việt: phản hồi chỉ vào một câu trong bài viết, không sửa hết.

### THCS
Phản hồi gắn với một mục tiêu trong ma trận đề; đánh giá theo TT 22/2021 đã được sửa đổi bởi TT 89/2026, không lấy gợi ý AI làm nhận xét chính thức.

### THPT
Học sinh phản hồi đồng đẳng theo rubric ba phần trước khi GV xem; GV kiểm nguồn và nội dung chuyên môn.

**Cảnh báo pháp lý:** bài làm có tên, ảnh, chữ viết tay của học sinh là dữ liệu cá nhân của trẻ em. Luật 91/2025 Điều 24 quy định với trẻ từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư; không đăng bài làm lên nhóm chung khi chưa có sự đồng ý. Đánh giá học sinh theo TT 27/2020 đã được sửa đổi bởi TT 89/2026 (hiệu lực 01/12/2026); bài không nêu mức hay ngưỡng, GV đọc văn bản hiện hành. Điều lệ trường (TT 15/2026, Điều 17 khoản 5) yêu cầu ứng dụng AI an toàn, hiệu quả, có kiểm soát. Trích dẫn chưa qua người duyệt pháp lý.

**Chỉ số hiệu quả** (theo tổ, không xếp hạng cá nhân; baseline 2 tuần đầu): tỷ lệ phản hồi ba phần trên tổng phản hồi trong 10 vở chọn ngẫu nhiên mỗi lớp; số em làm lại đúng sau phản hồi trên số em nhận phản hồi; số buổi đồng đẳng đã họp trên 8 tuần; số việc thử được ghi sổ. Không hứa trước mức tăng kết quả học tập.

## 9. Hướng dẫn lại

Nguyên tắc: **GV tự làm, người hướng dẫn đặt câu hỏi, không viết hộ phản hồi.** Khi GV viết câu chung, người hướng dẫn hỏi "câu này chỉ vào chỗ nào trên bài?".

Kịch bản 15 phút (họp khối, kỹ năng: phản hồi ba phần):

| Phút | Hoạt động | Người hướng dẫn hỏi | GV làm |
|---|---|---|---|
| 0–3 | Vấn đề: đọc câu "Em làm bài tốt, cần cẩn thận hơn" dán trên 3 vở khác nhau | "Em nào biết phải sửa gì?" | Nêu điều thiếu |
| 3–7 | Demo: một GV đã quen đọc bài HS_DEMO_12 và viết phản hồi ba phần | "Phần 3 học sinh làm được ngay không?" | Quan sát, ghi ba phần |
| 7–12 | Mỗi GV viết phản hồi cho HS_DEMO_07 | "Câu này chỉ vào chỗ nào?" | Viết 3 câu |
| 12–15 | Kiểm tra: đổi phiếu, che mã, đoán bài | "Ai duyệt phản hồi trước khi đến học sinh?" | Trả lời 4 câu kiểm chứng |

Kịch bản 45 phút (sinh hoạt chuyên môn):

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: 3 phản hồi, 3 phiếu, 1 lịch đồng đẳng | "Cuối buổi mình mang về lớp cái gì?" |
| 5–13 | Bản chất: đèn pin, phân hóa cùng đích, xem Hình 1 | "Ba phiếu giống nhau ở dòng nào?" |
| 13–23 | Demo Bước 2–4: mô tả lỗi, Lab L07, kiểm bằng Lab L13 | "AI sai ở câu nào?" |
| 23–38 | Thực hành Bước 5–6 với bài của lớp mình | "Tên phiếu này có làm em nào ngại không?" |
| 38–45 | Phản hồi: đóng vai đồng đẳng 5 phút, chốt lịch 8 tuần | "Khi nào không dùng AI?" |

Kịch bản 90 phút (workshop đầu học kỳ):

| Phút | Hoạt động | Sản phẩm |
|---|---|---|
| 0–10 | Mục tiêu, bốn lớp ở mục 1 | GV ghi lớp mình giống lớp nào |
| 10–25 | Bản chất: phản hồi ba phần, phân hóa, ranh giới với nhận xét chính thức | Bảng thuật ngữ điền ví dụ của tổ |
| 25–45 | Demo đầy đủ Bước 1–7 do GV lớp 4D làm, PHT chỉ hỏi | Bộ mẫu 3 phản hồi, 3 phiếu |
| 45–80 | Thực hành theo cặp, đổi vai ở phút 63; mỗi người một bộ | Phiếu nhiệm vụ đã điền |
| 80–90 | Kiểm theo ca kiểm thử mục 7, ký lịch đồng đẳng và hỗ trợ 1:1 | Lịch 8 tuần của tổ |

Câu hỏi kiểm chứng và đáp án: *Tại sao dùng?* Để có thêm cách diễn đạt và ý tưởng phiếu khi đã biết rõ lỗi. *Khi nào không dùng?* Khi cần thông tin về em cụ thể; khi viết nhận xét chính thức; khi bộ câu của tổ đã đủ. *Sai ở đâu?* Câu chung, kiến thức sai, phiếu gắn nhãn, phiếu lệch mục tiêu. *Ai duyệt?* GV viết lại và chịu trách nhiệm; TTCM xem bộ phiếu của khối; không có gì AI tự gửi cho học sinh hay phụ huynh.

Lời dẫn giảng viên mẫu: "Mình không thi viết phản hồi hay. Mình thử xem học sinh có biết sửa gì không. Nếu che tên mà đoán được bài của em nào, phản hồi đó dùng được."

Phiếu nhiệm vụ: (1) ghi yêu cầu cần đạt; (2) mô tả 3 bài bằng lời; (3) viết 3 phản hồi ba phần; (4) soạn 3 phiếu tên theo nhiệm vụ; (5) ghi một việc thử tuần sau. Sản phẩm mẫu: phản hồi HS_DEMO_12 ở mục 7 và ba phiếu ở Hình 1. Đáp án: HS_DEMO_07 cần chỉ "các phần chưa bằng nhau"; HS_DEMO_12 cần chỉ "so tử số mà chưa xét phần bằng nhau"; HS_DEMO_19 nhận phiếu Thử thách.

Kế hoạch hỗ trợ 1:1:

| Tuần | GV tự làm | Người hỗ trợ hỏi |
|---|---|---|
| 1 | Viết phản hồi ba phần cho 3 vở | "Phần nào khó viết nhất?" |
| 2 | Soạn 3 phiếu cho một bài | "Tên phiếu có gắn nhãn không?" |
| 3 | Dùng Lab L13 kiểm một gợi ý AI | "Câu nào em đã bỏ? Vì sao?" |
| 4 | Dẫn một buổi đồng đẳng 15 phút | "Việc thử tuần sau là gì?" |

Câu hỏi phản tư: Phản hồi nào của tôi tuần này khiến một em làm lại được? Em nào đã chuyển phiếu, dựa vào bằng chứng gì? Có câu nào tôi viết mà thực ra chỉ là lời khen chung?

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và 3 câu hỏi có giải thích. Rubric để trao đổi trong tổ, không cộng điểm xếp loại GV.

Minh chứng nộp vào **P7** (lộ trình và hướng dẫn lại của Buổi 7): phiếu nhiệm vụ đã điền với dữ liệu giả lập, sổ đồng đẳng 8 tuần của tổ (chỉ số theo tổ), kịch bản đã dùng. Câu lệnh đã sửa kèm ví dụ tốt và xấu đưa vào **P5**.

Hành động tiếp theo: chạy 8 buổi đồng đẳng 15 phút; tuần thứ 4 TTCM tổng hợp bộ câu gợi ý phản hồi đã dùng được thành tài liệu chung của khối.
