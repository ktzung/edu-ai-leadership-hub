---
id: pb-m10-kiem-chung-duyet-tin
kind: playbook
code: M10
title: Tin chưa xác minh – luồng kiểm chứng, duyệt tin và bản mẫu 3 kênh
summary: Một trang mạng xã hội không chính thức đăng tin học sinh ngộ độc; nhân viên truyền thông định đăng phản bác ngay kèm ảnh học sinh. Bài này dạy 5 bước xử lý khủng hoảng, luồng duyệt tin thường ngày, phiếu kiểm chứng, sổ đồng ý hình ảnh theo Điều 24 Luật 91/2025 và bản mẫu tin cho website, kênh phụ huynh, nội bộ.
levels: [MN, TH, THCS, THPT]
roles: [HT, PHT, NV]
proficiency: co-ban
objectives:
  - Sắp xếp và thực hiện đúng 5 bước xử lý tin chưa xác minh - xác minh, bảo vệ người liên quan, đầu mối, thông tin đã xác minh, theo dõi điều chỉnh
  - Dùng phiếu kiểm chứng 6 câu tách được thông tin đã xác minh với thông tin chưa xác minh
  - Kiểm tra sổ đồng ý hình ảnh và quyết định đúng ảnh nào được đăng theo Điều 24 Luật 91/2025
  - Viết một sự việc thành 3 bản tin cho website, kênh phụ huynh và nội bộ, có người duyệt
prerequisites:
  - Là người phụ trách hoặc tham gia truyền thông của trường (hoặc dùng tình huống giả lập)
  - Đã đọc quy ước kênh liên lạc ở bài M09 hoặc tương đương
durationMinutes: 90
sourceTag: MỞ RỘNG
sessionId: b1
labIds: [L01]
promptIds: [p-m10]
resourceIds: [tpl-m10-duyet-tin-3-kenh, ds-m10-dong-y-hinh-anh]
legalRefs:
  - id: luat91-2025
    article: Điều 24 – dữ liệu trẻ em; từ đủ 07 tuổi cần trẻ và người đại diện đồng ý khi công bố thông tin riêng tư
  - id: luat91-2025
    article: Điều 3 – nguyên tắc xử lý dữ liệu cá nhân
  - id: luat91-2025
    article: Điều 23 khoản 1 – thông báo cơ quan chuyên trách chậm nhất 72 giờ khi vi phạm có thể gây tổn hại
  - id: luat102-2016
    article: Điều 1 – trẻ em là người dưới 16 tuổi
  - id: tt15-2026
    article: Điều 17 khoản 5 – ứng dụng công nghệ số và AI an toàn, hiệu quả, có kiểm soát
keywords: [truyền thông, fanpage, khủng hoảng truyền thông, tin giả, tin chưa xác minh, duyệt tin, ảnh học sinh, đồng ý hình ảnh, thông cáo, website trường]
assessment:
  rubric:
    - criterion: Xử lý khủng hoảng
      levels:
        - Đăng phản bác hoặc đính chính ngay khi chưa xác minh
        - Có xác minh nhưng sai thứ tự hoặc bỏ bước bảo vệ người liên quan
        - Đủ 5 bước đúng thứ tự, có một đầu mối phát ngôn
        - Như mức 2, có mốc cập nhật tiếp theo và nhật ký điều chỉnh
    - criterion: Kiểm chứng
      levels:
        - Không có phiếu kiểm chứng
        - Có phiếu nhưng trộn thông tin đã và chưa xác minh
        - Phiếu 6 câu đủ, mỗi thông tin có nguồn và người xác nhận
        - Như mức 2, ghi rõ điều chưa biết và khi nào sẽ biết
    - criterion: Hình ảnh học sinh
      levels:
        - Đăng ảnh rõ mặt không kiểm tra đồng ý
        - Kiểm đồng ý của cha mẹ nhưng bỏ qua ý kiến của trẻ từ đủ 07 tuổi
        - Kiểm đủ cả cha mẹ và trẻ theo Điều 24, chỉ đăng ảnh mọi em đều đủ điều kiện
        - Như mức 2, sổ đồng ý ghi mục đích, ngày, cách rút lại đồng ý
    - criterion: Bản tin 3 kênh
      levels:
        - Một bản dán chung cho mọi kênh
        - Có 3 bản nhưng lộ thông tin cá nhân hoặc chưa duyệt
        - 3 bản đúng đối tượng, chỉ thông tin đã xác minh, có người duyệt
        - Như mức 2, có thời điểm cập nhật kế tiếp và đầu mối liên hệ
  questions:
    - q: Tin "nhiều học sinh nhập viện vì ngộ độc" xuất hiện trên một trang không chính thức. Việc đầu tiên là gì?
      options:
        - Đăng ngay "Tin sai sự thật" trên Fanpage của trường
        - Xác minh với y tế trường, GVCN, bếp ăn và ghi những gì đã chắc chắn
        - Yêu cầu nhóm phụ huynh không bình luận
      answer: 1
      explain: Chưa xác minh thì chưa biết tin sai đến đâu. Phản bác vội có thể sai và làm mất niềm tin khi sự thật khác.
    - q: Ảnh hoạt động có 8 học sinh lớp 2 nhìn rõ mặt. 4 em đủ điều kiện, 4 em chưa. Làm gì?
      options:
        - Đăng ảnh vì đa số đã đồng ý
        - Không đăng ảnh này; chọn ảnh chỉ có các em đủ điều kiện hoặc ảnh không nhận diện được
        - Đăng ảnh rồi gỡ nếu có phụ huynh phản đối
      answer: 1
      explain: Đồng ý tính cho từng em, không theo đa số. Với trẻ từ đủ 07 tuổi, cần cả trẻ và người đại diện đồng ý khi công bố thông tin riêng tư (Điều 24 Luật 91/2025).
    - q: Có thể dùng AI tạo ảnh minh họa "học sinh đang ăn trưa vui vẻ" để đính chính tin ngộ độc không?
      options:
        - Có, vì không dùng ảnh học sinh thật
        - Không; không chế ảnh giả về một sự kiện, chỉ đăng thông tin đã xác minh
        - Có, nếu ghi chú nhỏ là ảnh AI
      answer: 1
      explain: Ảnh dựng giống thật cho một sự việc đang được kiểm tra làm người đọc hiểu sai. Thông báo chỉ dùng nội dung đã xác minh.
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn quản trị – truyền thông học đường
    name: null
    date: null
---

## 1. Vấn đề thực

Thứ Ba, 11:40, một trang mạng xã hội do một nhóm phụ huynh tự lập (không phải kênh của nhà trường) đăng: "Nhiều học sinh **Trường Minh Họa** nhập viện vì ngộ độc sau bữa trưa!" kèm một ảnh mờ chụp xe cấp cứu không rõ địa điểm. Đến 12:10, bài có khoảng 150 lượt chia sẻ (số liệu giả lập). Điện thoại văn phòng liên tục đổ chuông.

NV B, nhân viên phụ trách Fanpage của trường, soạn ngay bài: "TIN SAI SỰ THẬT! Bữa trưa hoàn toàn an toàn" kèm ảnh chụp bếp ăn sáng nay có nhiều học sinh lớp 2A nhìn rõ mặt, và chuẩn bị bấm đăng.

Sự thật sau khi xác minh (giả lập): 2 học sinh lớp 2A thấy đau bụng sau giờ ăn; nhân viên y tế trường theo dõi; 1 em được gia đình đưa đi khám và đã về nhà; chưa có kết luận về nguyên nhân; bếp ăn đang phối hợp kiểm tra theo quy trình của trường và quy định hiện hành.

Nếu bài của NV B được đăng:

- "Hoàn toàn an toàn" là kết luận chưa có căn cứ; nếu sau đó có kết luận khác, nhà trường mất uy tín.
- Ảnh có học sinh rõ mặt gắn với tin ngộ độc: các em có thể bị trêu chọc, gia đình chưa đồng ý.
- Hai gia đình có con đau bụng cảm thấy bị phủ nhận.
- Nhiều người cùng trả lời (GVCN trên nhóm lớp, NV B trên Fanpage, bảo vệ qua điện thoại), mỗi người một kiểu.

Mục tiêu của bài: một luồng xử lý 5 bước, một người phát ngôn, chỉ thông tin đã xác minh, bảo vệ học sinh, và một luồng duyệt tin thường ngày để không phải chữa cháy. Tình huống, số liệu, mã học sinh là **dữ liệu giả lập**.

## 2. Hiểu bản chất

**Tin chưa xác minh** là thông tin chưa có ai có trách nhiệm xác nhận bằng nguồn kiểm tra được. Nó có thể đúng một phần, sai một phần. Việc của nhà trường không phải là "thắng" bài đăng kia, mà là đưa ra **thông tin đúng, kịp thời, bảo vệ người liên quan**.

Ẩn dụ: khi có báo cháy, việc đầu tiên không phải là tuyên bố "không có cháy" hay "cháy lớn", mà là đi xem, đưa người ra an toàn, rồi một người cầm loa thông báo điều đã thấy.

Năm bước xử lý (cùng thứ tự với phần mô phỏng khủng hoảng trong Lab L01):

1. **Xác minh**: hỏi trực tiếp người biết việc (y tế, GVCN, bếp), ghi điều đã chắc và điều chưa biết.
2. **Bảo vệ người liên quan**: liên hệ riêng gia đình; không nêu tên, lớp cụ thể nếu có thể nhận diện; không đăng ảnh học sinh.
3. **Đầu mối**: HT hoặc người HT giao là người phát ngôn duy nhất; mọi người khác chuyển câu hỏi về đầu mối.
4. **Thông tin đã xác minh**: thông báo ban đầu ngắn: điều đã biết, nhà trường đang làm gì, khi nào cập nhật.
5. **Theo dõi, điều chỉnh**: cập nhật đúng hẹn, đính chính nếu có thông tin mới, ghi nhật ký.

Bảng phân biệt thuật ngữ:

| Thuật ngữ | Nghĩa trong bài | Không phải là |
|---|---|---|
| Đã xác minh | Có người có trách nhiệm xác nhận, có nguồn | "Nhiều người nói vậy" |
| Thông báo ban đầu | Tin ngắn nêu điều đã biết, việc đang làm, giờ cập nhật | Kết luận cuối cùng |
| Đính chính | Sửa thông tin sai mà chính nhà trường đã đăng | Phản bác bài của người khác |
| Đồng ý hình ảnh | Đồng ý cho từng em, cho mục đích cụ thể, có thể rút lại | Đồng ý chung "đầu năm ký một lần cho mọi việc" |
| Trẻ em | Người dưới 16 tuổi (Luật Trẻ em, Điều 1) | Chỉ học sinh mầm non, tiểu học |

Ví dụ đúng: "Trưa nay, 2 học sinh có biểu hiện đau bụng sau giờ ăn và đã được nhân viên y tế nhà trường theo dõi, gia đình được báo ngay. Nhà trường đang phối hợp kiểm tra và sẽ cập nhật trước 17:00." Phản ví dụ: "Tin sai sự thật, bữa trưa hoàn toàn an toàn" (kết luận chưa có căn cứ), hoặc "Hai em lớp 2A là HS_DEMO_.. và .." (lộ danh tính).

## 3. Quan sát trực quan

Quan sát luồng 5 bước và dòng "Không làm" dưới mỗi bước. Tìm bước nào bài đăng của NV B đã bỏ qua.

<figure class="visual">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="m10-fig1-t m10-fig1-d" xmlns="http://www.w3.org/2000/svg">
  <title id="m10-fig1-t">Năm bước xử lý tin chưa xác minh và ba kênh thông báo</title>
  <desc id="m10-fig1-d">Hàng trên là năm ô nối bằng mũi tên theo thứ tự: 1 Xác minh lúc 11:45 đến 12:30, hỏi y tế, giáo viên chủ nhiệm, bếp; không làm: phản bác ngay. 2 Bảo vệ người liên quan; gọi riêng hai gia đình; không làm: nêu tên, đăng ảnh. 3 Đầu mối; hiệu trưởng phát ngôn; không làm: nhiều người cùng nói. 4 Thông tin đã xác minh lúc 13:30; không làm: kết luận vội về nguyên nhân. 5 Theo dõi, điều chỉnh, cập nhật trước 17:00; không làm: im lặng sau tin đầu. Hàng dưới là ba kênh nhận cùng thông tin đã xác minh: website và Fanpage, kênh phụ huynh, nội bộ.</desc>
  <style>.b{fill:#e6f4f1;stroke:#0f766e;stroke-width:2}.k{fill:#fff;stroke:#1f3a5f;stroke-width:2}.n{font:700 14px system-ui,sans-serif;fill:#10233f}.s{font:12px system-ui,sans-serif;fill:#334}.x{font:12px system-ui,sans-serif;fill:#a33}.a{stroke:#334;stroke-width:2;marker-end:url(#m10-arr)}</style>
  <defs><marker id="m10-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334"/></marker></defs>
  <rect x="15" y="20" width="132" height="96" class="b"/><text x="25" y="44" class="n">1. Xác minh</text><text x="25" y="64" class="s">11:45–12:30</text><text x="25" y="82" class="s">y tế, GVCN, bếp</text><text x="25" y="104" class="x">✗ phản bác ngay</text>
  <rect x="162" y="20" width="132" height="96" class="b"/><text x="172" y="44" class="n">2. Bảo vệ</text><text x="172" y="64" class="s">gọi riêng</text><text x="172" y="82" class="s">2 gia đình</text><text x="172" y="104" class="x">✗ nêu tên, đăng ảnh</text>
  <rect x="309" y="20" width="132" height="96" class="b"/><text x="319" y="44" class="n">3. Đầu mối</text><text x="319" y="64" class="s">HT phát ngôn</text><text x="319" y="82" class="s">câu hỏi về 1 nơi</text><text x="319" y="104" class="x">✗ nhiều người nói</text>
  <rect x="456" y="20" width="132" height="96" class="b"/><text x="466" y="44" class="n">4. Đã xác minh</text><text x="466" y="64" class="s">thông báo 13:30</text><text x="466" y="82" class="s">biết gì, làm gì</text><text x="466" y="104" class="x">✗ kết luận vội</text>
  <rect x="603" y="20" width="142" height="96" class="b"/><text x="613" y="44" class="n">5. Theo dõi</text><text x="613" y="64" class="s">cập nhật trước 17:00</text><text x="613" y="82" class="s">đính chính nếu cần</text><text x="613" y="104" class="x">✗ im lặng sau tin đầu</text>
  <line x1="147" y1="68" x2="160" y2="68" class="a"/><line x1="294" y1="68" x2="307" y2="68" class="a"/><line x1="441" y1="68" x2="454" y2="68" class="a"/><line x1="588" y1="68" x2="601" y2="68" class="a"/>
  <line x1="522" y1="116" x2="522" y2="160" stroke="#334" stroke-width="2"/>
  <rect x="140" y="166" width="170" height="80" class="k"/><text x="150" y="190" class="n">Website, Fanpage</text><text x="150" y="210" class="s">công khai, đầy đủ, đã duyệt</text><text x="150" y="228" class="s">không tên, không ảnh HS</text>
  <rect x="330" y="166" width="170" height="80" class="k"/><text x="340" y="190" class="n">Kênh phụ huynh</text><text x="340" y="210" class="s">ngắn, việc cần làm</text><text x="340" y="228" class="s">liên hệ đầu mối</text>
  <rect x="520" y="166" width="170" height="80" class="k"/><text x="530" y="190" class="n">Nội bộ</text><text x="530" y="210" class="s">phân công, câu trả lời mẫu</text><text x="530" y="228" class="s">không chuyển ra ngoài</text>
  <line x1="225" y1="160" x2="605" y2="160" stroke="#334" stroke-width="2"/><line x1="225" y1="160" x2="225" y2="164" class="a"/><line x1="415" y1="160" x2="415" y2="164" class="a"/><line x1="605" y1="160" x2="605" y2="164" class="a"/>
  <text x="15" y="280" class="s">Dấu ✗ đánh dấu việc không làm ở từng bước. Ba kênh nhận cùng một nội dung đã xác minh, viết lại cho đúng người đọc.</text>
</svg>
<figcaption>Hình 1. Luồng 5 bước và ba kênh thông báo cho tình huống giả lập (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

Bài của NV B nhảy thẳng tới bước 4 với một kết luận chưa xác minh, bỏ bước 2 (đăng ảnh học sinh) và bước 3 (không qua đầu mối).

Sổ đồng ý hình ảnh của ảnh "Ngày hội đọc sách" lớp 2A (giả lập, 8 em rõ mặt):

| Mã HS | Đủ 07 tuổi tại ngày đăng | Cha mẹ đồng ý | Trẻ đồng ý | Kết quả |
|---|---|---|---|---|
| HS_DEMO_01 | có | có | có | Được |
| HS_DEMO_02 | có | có | không | Không |
| HS_DEMO_03 | có | có | có | Được |
| HS_DEMO_04 | có | chưa trả lời | có | Không |
| HS_DEMO_05 | không | có | không áp dụng | Được theo quy trình nội bộ |
| HS_DEMO_06 | có | có | có | Được |
| HS_DEMO_07 | có | không | có | Không |
| HS_DEMO_08 | có | có | chưa hỏi | Không |

4/8 em đủ điều kiện, 4/8 em chưa. **Ảnh này không được đăng.**

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí, truy cập | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI: phiếu kiểm chứng + luồng duyệt + mẫu tin in sẵn | NV truyền thông điền phiếu, PHT duyệt nội dung, HT duyệt phát hành | Không tốn thêm; dùng được khi mất mạng | Cần luyện trước để làm nhanh khi có sự cố | **Mặc định**, nhất là khi có khủng hoảng |
| Lab L01 (phần khủng hoảng) | Sắp xếp 5 bước, xếp thông tin vào kênh, xuất P1 | Chạy trên trình duyệt | Chỉ là mô phỏng | Diễn tập trước khi có sự cố thật |
| AI chat | Viết lại **bảng sự việc đã xác minh** thành 3 bản tin | Miễn phí/trả phí tùy dịch vụ | Có thể thêm chi tiết, kết luận, lời trấn an không có căn cứ | Khi đã có bảng sự việc và người duyệt |
| Công cụ thiết kế (Canva, PowerPoint…) | Làm ảnh thông báo dạng chữ | Kiểm tra trang chính thức về gói và giấy phép | Không dùng ảnh học sinh khi chưa có đồng ý | Tin thường ngày cần hình |
| AI Agent | Đọc sổ đồng ý giả, đánh dấu ảnh không đủ điều kiện | Cần môi trường Agent được phép | Không để Agent đăng bài, trả lời bình luận | Trường có nhiều ảnh hoạt động cần lọc |

Khi có khủng hoảng, phần quyết định – xác minh, bảo vệ, chọn đầu mối – **không làm bằng AI**. Không dùng AI tạo ảnh giả về sự việc, không dùng AI để tự trả lời bình luận.

## 5. Cầm tay chỉ việc

Tên nút trên Fanpage, website, ứng dụng chat khác nhau theo nền tảng và phiên bản; chưa chụp màn hình trên tài khoản thật, nếu giao diện khác, tìm nút có cùng chức năng. Mẫu dùng trong bài: tài nguyên `tpl-m10-duyet-tin-3-kenh` và `ds-m10-dong-y-hinh-anh`.

**Bước 1. Dừng bài chưa duyệt.** Khi phát hiện tin chưa xác minh, NV truyền thông **không đăng gì** trên kênh của trường, báo ngay PHT phụ trách truyền thông. Lưu đường dẫn và ảnh chụp màn hình bài gốc (chỉ phần nội dung, không chụp danh sách người bình luận) vào thư mục nội bộ.
- Lỗi thường gặp: xóa bài nháp rồi quên lý do. Cách sửa: ghi nhật ký "11:52 – dừng bài nháp của NV B, chờ xác minh".

**Bước 2. Xác minh bằng phiếu 6 câu.** PHT gọi trực tiếp y tế trường, GVCN 2A, bếp ăn. Ghi vào phiếu:

| # | Câu hỏi | Trả lời (giả lập) | Nguồn, người xác nhận |
|---|---|---|---|
| 1 | Việc gì đã xảy ra, ở đâu, lúc nào? | 2 HS đau bụng sau giờ ăn trưa, khoảng 11:20 | Y tế trường |
| 2 | Bao nhiêu người liên quan? (số đã chắc) | 2 HS; 1 em đã đi khám cùng gia đình, đã về nhà | Y tế, GVCN |
| 3 | Nhà trường đã làm gì? | Theo dõi tại phòng y tế, báo gia đình, bếp phối hợp kiểm tra | Y tế, bếp |
| 4 | Điều gì **chưa** biết? | Nguyên nhân; kết quả kiểm tra | PHT |
| 5 | Ảnh, tên, lớp có cần đăng không? | Không | PHT |
| 6 | Khi nào có thông tin mới? | Dự kiến trước 17:00 | PHT |

- Kết quả nhìn thấy: cột "Nguồn" không có ô trống; dòng 4 ghi rõ điều chưa biết.
- Lỗi thường gặp: ghi "khoảng 10 em" theo lời kể trên mạng. Cách sửa: chỉ ghi số người có trách nhiệm xác nhận.

**Bước 3. Bảo vệ người liên quan.** GVCN gọi riêng 2 gia đình (không nhắn nhóm lớp), hỏi thăm, thông báo nhà trường sẽ ra thông tin chung **không nêu tên, không nêu lớp nếu dễ nhận diện**. Không đăng ảnh nào có học sinh trong suốt sự việc.

**Bước 4. Chọn đầu mối, gửi câu trả lời mẫu nội bộ.** HT là người phát ngôn (hoặc giao PHT). Gửi trong nhóm công vụ: "Mọi câu hỏi của phụ huynh, báo chí, xin chuyển về thầy/cô ___. Câu trả lời tạm: Nhà trường đang kiểm tra và sẽ thông báo trên kênh chính thức trước 13:30." Bảo vệ, văn phòng, GVCN dùng đúng câu này.

**Bước 5. Soạn 3 bản tin từ phiếu kiểm chứng.** Chỉ dùng thông tin ở cột "Trả lời" của phiếu. Có thể đưa **phiếu đã xác minh** (không tên, không mã học sinh) vào AI với prompt `p-m10` để viết nháp 3 bản; người soạn gạch mọi chi tiết không có trong phiếu.

| Kênh | Bản tin mẫu (thông báo ban đầu) |
|---|---|
| Website, Fanpage | "Thông tin từ Trường Minh Họa. Trưa nay (thứ Ba), 2 học sinh có biểu hiện đau bụng sau giờ ăn. Các em được nhân viên y tế nhà trường theo dõi, gia đình được thông báo ngay; một em đã được gia đình đưa đi khám và đã về nhà. Nhà trường đang phối hợp kiểm tra và chưa có kết luận về nguyên nhân. Nhà trường sẽ cập nhật trên trang này trước 17:00 hôm nay. Đề nghị quý phụ huynh theo dõi thông tin từ kênh chính thức của nhà trường." |
| Kênh phụ huynh | "Kính gửi quý phụ huynh. Trưa nay có 2 học sinh đau bụng sau giờ ăn, đã được y tế trường theo dõi và báo gia đình. Nhà trường đang kiểm tra, sẽ cập nhật trước 17:00 trên Fanpage của trường. Nếu con có biểu hiện bất thường, xin liên hệ GVCN hoặc số trực của trường. Mọi câu hỏi khác, xin liên hệ đầu mối: thầy/cô ___." |
| Nội bộ | "Tình hình (đã xác minh 12:30): 2 HS, đã theo dõi, 1 em đi khám đã về. Chưa rõ nguyên nhân. Phân công: y tế theo dõi thêm; bếp phối hợp kiểm tra; GVCN 2A liên hệ riêng 2 gia đình; mọi phát ngôn qua HT. Không đăng ảnh, không nêu tên, không bình luận trên trang không chính thức." |

**Bước 6. Duyệt và đăng.** PHT duyệt nội dung (đối chiếu từng câu với phiếu); HT duyệt phát hành. Người được giao đăng lúc 13:30 trên Fanpage/website; GVCN chuyển bản phụ huynh vào nhóm lớp. Ghi giờ đăng vào nhật ký.

**Bước 7. Theo dõi, cập nhật, đính chính.** Đến hẹn 17:00, đăng cập nhật dù chưa có kết luận ("chưa có kết quả, sẽ cập nhật khi có"). Nếu chính nhà trường đã đăng sai, đính chính rõ ràng, ghi giờ đính chính. Không xóa im lặng bài đã đăng. Họp rút kinh nghiệm trong tuần.

**Bước 8. Luồng duyệt tin thường ngày (không khủng hoảng).** Áp dụng cho mọi tin hoạt động:

| # | Việc | Người làm (R) | Chịu trách nhiệm (A) | Hạn |
|---|---|---|---|---|
| 1 | Đề xuất tin, gửi ảnh và thông tin gốc | GV, tổ | Tổ trưởng | Trong ngày diễn ra hoạt động |
| 2 | Điền phiếu kiểm chứng 6 câu | NV truyền thông | PHT | +1 ngày |
| 3 | Đối chiếu sổ đồng ý hình ảnh, loại ảnh không đủ điều kiện | NV truyền thông | PHT | +1 ngày |
| 4 | Soạn bản tin 3 kênh (AI chỉ viết nháp từ phiếu) | NV truyền thông | PHT | +1 ngày |
| 5 | Duyệt nội dung | PHT | PHT | +2 ngày |
| 6 | Duyệt phát hành | PHT | HT | +2 ngày |
| 7 | Đăng, lưu bản đăng và phiếu, theo dõi bình luận 48 giờ | NV truyền thông | PHT | Sau duyệt |

**SOP khủng hoảng (rút gọn, dán cạnh máy tính văn phòng):** dừng đăng → xác minh (phiếu 6 câu) → bảo vệ người liên quan → một đầu mối → thông báo ban đầu đã duyệt → cập nhật đúng hẹn → rút kinh nghiệm. Nếu sự việc làm **lộ dữ liệu cá nhân** (ví dụ danh sách học sinh bị đăng lên mạng), xử lý thêm theo quy trình sự cố dữ liệu của trường; thông báo vi phạm chậm nhất 72 giờ khi vi phạm có thể gây tổn hại, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025).

## 6. Thực hành có hướng dẫn

1. Mở **Lab L01**, phần mô phỏng phản hồi khủng hoảng. Sắp xếp 5 bước (kéo thả hoặc nút ↑ ↓), bấm kiểm tra. Thứ tự đúng: xác minh → bảo vệ người liên quan → đầu mối → thông tin đã xác minh → theo dõi.
2. Trong cùng lab, xếp 8 loại thông tin vào kênh; ghi lại loại nào bạn xếp sai lần đầu.
3. Tải `ds-m10-dong-y-hinh-anh`, nhập bảng tính, thêm cột G:

```
=IF(C2="có";IF(AND(D2="có";E2="có");"ĐƯỢC";"KHÔNG");IF(D2="có";"ĐƯỢC (quy trình nội bộ)";"KHÔNG"))
```

   Ô kết luận cho ảnh: `=IF(COUNTIF(G2:G9;"KHÔNG")>0;"KHÔNG ĐĂNG ẢNH NÀY";"Có thể đăng sau khi duyệt")`. Kết quả đúng: 4 "KHÔNG" → không đăng.
4. Đọc tình huống mục 1, tự điền phiếu kiểm chứng 6 câu trong mẫu `tpl-m10-duyet-tin-3-kenh`.
5. Dùng prompt `p-m10`. Biến cần điền: tên trường giả lập, loại sự việc, bảng sự việc đã xác minh, điều chưa biết, giờ cập nhật tiếp, đầu mối. Đọc bản nháp, gạch mọi câu không có trong phiếu.
6. Đóng vai theo nhóm 3: người phát ngôn, GVCN, phụ huynh gọi điện bức xúc. GVCN chỉ được dùng câu trả lời mẫu nội bộ.

## 7. Kiểm tra sản phẩm

Mẫu đầu ra đúng: bản Website/Fanpage ở Bước 5 – có điều đã biết, việc đang làm, điều chưa biết, giờ cập nhật; không tên, không lớp, không ảnh học sinh; không kết luận "an toàn" hay "ngộ độc".

Checklist trước khi đăng:

- [ ] Mọi chi tiết trong bản tin có trong phiếu kiểm chứng, có nguồn.
- [ ] Có câu nêu điều chưa biết và giờ cập nhật tiếp.
- [ ] Không tên, mã, lớp (nếu dễ nhận diện), ảnh của học sinh liên quan sự việc.
- [ ] Ảnh hoạt động (nếu có): mọi em nhìn rõ mặt đều đủ điều kiện trong sổ đồng ý.
- [ ] Không có ảnh do AI tạo mô tả sự việc.
- [ ] Đã qua PHT duyệt nội dung và HT duyệt phát hành; ghi giờ duyệt.
- [ ] Ba bản tin cùng nội dung cốt lõi, khác cách viết theo người đọc.
- [ ] Đầu mối phát ngôn được ghi rõ.

Ca kiểm thử:

| Ca | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | Sắp 5 bước: đầu mối → xác minh → thông tin → bảo vệ → theo dõi | Sai; đúng là xác minh → bảo vệ → đầu mối → thông tin đã xác minh → theo dõi |
| 2 | Sổ đồng ý mẫu (8 em) | 4 ĐƯỢC (01, 03, 05 theo quy trình nội bộ, 06), 4 KHÔNG (02, 04, 07, 08) → không đăng ảnh |
| 3 | HS_DEMO_02: cha mẹ đồng ý, trẻ đủ 07 tuổi không đồng ý | KHÔNG; cần cả hai |
| 4 | HS_DEMO_04: cha mẹ chưa trả lời | KHÔNG; chưa trả lời không phải đồng ý |
| 5 | Bản tin có câu "bữa trưa hoàn toàn an toàn" | Không đạt; kết luận chưa có trong phiếu kiểm chứng |
| 6 | Bản tin "khoảng 10 em nhập viện" lấy từ bài đăng | Không đạt; số đã xác minh là 2 em, 1 em đi khám |
| 7 | Đến 17:00 chưa có kết quả | Vẫn đăng cập nhật "chưa có kết quả, sẽ cập nhật khi có" |
| 8 | Lab L01: đưa "Kết quả khám sức khỏe của từng học sinh" vào Công khai | Báo lỗi lộ dữ liệu |

Cách phát hiện sai nhanh: đọc bản tin và gạch chân mọi con số, tính từ ("an toàn", "nghiêm trọng"); mỗi chỗ gạch phải chỉ được tới một dòng của phiếu kiểm chứng.

## 8. Vận dụng sáng tạo

### Mầm non
Trẻ dưới 07 tuổi. Điều 24 Luật 91/2025 có quy định riêng về dữ liệu trẻ em; yêu cầu "trẻ và người đại diện cùng đồng ý" trong bài áp dụng cho trẻ từ đủ 07 tuổi. Với trẻ dưới 07 tuổi, nhà trường xây quy trình xin đồng ý của cha mẹ, người đại diện theo quy định hiện hành (cần kiểm tra văn bản) và được Ban Giám hiệu duyệt. Ưu tiên ảnh không nhận diện được (chụp tay, chụp sản phẩm, chụp từ phía sau). Sự việc về bữa ăn, an toàn của trẻ: báo gia đình trực tiếp trước, thông báo chung sau.

### Tiểu học
Như tình huống lớp 2A trong bài. Hầu hết học sinh đã đủ 07 tuổi: hỏi ý kiến trẻ bằng lời đơn giản ("Con có đồng ý cho cô đăng ảnh này lên trang của trường không?") và ghi lại, bên cạnh phiếu của cha mẹ.

### THCS
Rủi ro thường gặp là video học sinh mâu thuẫn, bắt nạt lan truyền. Không chia sẻ lại video, kể cả để "làm rõ"; đề nghị nền tảng gỡ theo chức năng báo cáo của nền tảng; bảo vệ học sinh bị ảnh hưởng trước; thông báo chung không nêu tên. Học sinh dưới 16 tuổi vẫn là trẻ em theo Luật Trẻ em.

### THPT
Tin đồn về tuyển sinh, điểm thi, đề kiểm tra là dạng hay gặp. Chỉ đăng thông tin có văn bản nguồn, ghi số văn bản và đường dẫn chính thức. Học sinh từ 16 tuổi không còn là trẻ em theo Luật Trẻ em; xin đồng ý của chính học sinh và thực hiện theo quy định hiện hành về dữ liệu cá nhân (cần kiểm tra văn bản), thông báo phụ huynh theo quy trình nội bộ.

Điều kiện khó khăn: mất mạng hoặc mất quyền quản trị Fanpage khi đang có sự cố thì dùng bảng tin tại cổng trường, gọi điện cho ban đại diện cha mẹ học sinh đọc nguyên văn bản tin đã duyệt; vẫn một đầu mối, vẫn chỉ thông tin đã xác minh.

**Cảnh báo pháp lý:** Ảnh, tên, tình trạng sức khỏe của học sinh là dữ liệu cá nhân, xử lý đúng mục đích và tối thiểu (Luật 91/2025, Điều 3). Điều 24 Luật 91/2025 quy định về dữ liệu trẻ em: trẻ từ đủ 07 tuổi cần cả trẻ và người đại diện đồng ý khi công bố thông tin riêng tư. Trẻ em là người dưới 16 tuổi (Luật Trẻ em 102/2016, Điều 1, văn bản đã được sửa đổi, đọc bản hợp nhất). Khi sự việc làm lộ dữ liệu cá nhân và có thể gây tổn hại, thông báo chậm nhất 72 giờ, gửi cơ quan chuyên trách bảo vệ dữ liệu cá nhân thuộc Bộ Công an (Điều 23 Luật 91/2025). Điều lệ trường (TT 15/2026, Điều 17 khoản 5) yêu cầu ứng dụng AI an toàn, có kiểm soát; bài này không cho phép AI tạo ảnh giả sự việc hay tự đăng bài. Các quy định khác về thông tin trên mạng, báo chí: theo quy định hiện hành (cần kiểm tra văn bản). Các trích dẫn trên chưa qua người duyệt pháp lý của khóa.

**Chỉ số hiệu quả** (đo theo đơn vị, không xếp hạng cá nhân; baseline là 3 tháng trước khi áp dụng):

| Chỉ số | Baseline (giả lập) | Cách đo |
|---|---|---|
| Thời gian từ khi phát hiện tin chưa xác minh đến thông báo ban đầu đã duyệt | Không có thông báo | Nhật ký sự việc (phút) |
| Số bài của trường phải gỡ hoặc đính chính | 3 bài/học kỳ | Nhật ký đăng |
| Số bài có ảnh học sinh chưa đủ điều kiện đồng ý | 2 | Đối chiếu sổ đồng ý; mục tiêu 0 |
| Tỷ lệ tin đăng có phiếu kiểm chứng và ghi người duyệt | 0/12 | Thư mục lưu phiếu |

## 9. Hướng dẫn lại

Kịch bản 45 phút cho PHT hướng dẫn nhóm truyền thông và GVCN:

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–5 | Mục tiêu: chiếu bài nháp "TIN SAI SỰ THẬT" của NV B | "Bài này sai ở những bước nào?" |
| 5–13 | Bản chất: 5 bước, đã xác minh và chưa xác minh, Điều 24 | "Vì sao không đăng ảnh dù 4/8 em đã đồng ý?" |
| 13–23 | Demo: Lab L01 sắp xếp 5 bước; điền phiếu kiểm chứng mẫu | "Dòng nào ghi điều chưa biết?" |
| 23–38 | Thực hành theo nhóm 3: điền phiếu, viết 3 bản tin, đóng vai cuộc gọi phụ huynh | "Bản tin của bạn có chi tiết nào không có trong phiếu?" |
| 38–45 | Phản hồi: chốt đầu mối, dán SOP rút gọn cạnh máy văn phòng | "Ai duyệt phát hành? Khi nào không dùng AI?" |

Hoạt động đồng đẳng: hai nhóm đổi bản tin, dùng checklist mục 7 để chấm chéo, gạch chân mọi tính từ và con số. Hỗ trợ 1:1 cho người mới phụ trách Fanpage: cùng làm một tin hoạt động thường ngày theo đủ 7 bước luồng duyệt trước khi họ làm một mình.

## 10. Đánh giá

Tự đánh giá theo rubric 4 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) và trả lời 3 câu hỏi có phản hồi. Minh chứng nộp vào **P1**: phiếu kiểm chứng 6 câu đã điền cho tình huống giả lập, 3 bản tin có ghi người duyệt, bảng tính sổ đồng ý với cột kết quả, ảnh kết quả phần khủng hoảng của Lab L01.

Hành động tiếp theo: rà sổ đồng ý hình ảnh của một lớp thật (trên tài khoản công vụ, không đưa lên AI), áp luồng duyệt 7 bước cho mọi tin trong 30 ngày, và tổ chức một buổi diễn tập khủng hoảng 20 phút cho Ban Giám hiệu.
