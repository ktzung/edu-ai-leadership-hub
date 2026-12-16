---
id: kit-k13-co-ban
kind: kit
code: K13
title: Xếp lệnh dẫn robot trên lưới – "Rô-bốt đi đúng đường"
summary: Học sinh lớp 3–4 xếp thẻ mũi tên để dẫn một rô-bốt giấy trên lưới 5 × 5 tránh ô đá tới thư viện, rồi tìm lệnh sai trong một chương trình có lỗi. Bài chạy hoàn toàn "rút phích" bằng thẻ và lưới in; máy tính chỉ là phần mở rộng.
levels: [TH]
grades: ["3", "4"]
subject: Tin học
topic: Trình tự lệnh và tìm lỗi trong chương trình đơn giản
pedagogicalProblem: Học sinh kéo thả khối lệnh trên máy theo kiểu thử–sai cho tới khi nhân vật "chạy được", không dự đoán trước từng bước nên không giải thích được vì sao chương trình đúng hay sai.
roles: [GV, TTCM]
proficiency: co-ban
objectives:
  - Học sinh viết được dãy 5–6 thẻ lệnh mũi tên đưa rô-bốt từ ô xuất phát tới đích mà không đi vào ô đá, kiểm chứng bằng cách cho bạn "chạy" từng thẻ
  - Học sinh chỉ ra được số thứ tự của lệnh sai đầu tiên trong một chương trình có lỗi và sửa bằng cách đổi chỗ hai thẻ cạnh nhau
  - Học sinh nói được câu "máy làm đúng từng lệnh theo thứ tự, không tự đoán ý người viết"
prerequisites:
  - Học sinh phân biệt được trái, phải, lên, xuống trên tờ giấy đặt trước mặt
  - GV in phiếu lưới A4 và cắt thẻ lệnh trước giờ học
durationMinutes: 35
sourceTag: MỞ RỘNG
sessionId: b6
labIds: []
promptIds: [p-k13-cb]
resourceIds: []
legalRefs:
  - id: tt32-2018
    article: Chương trình GDPT 2018, Chương trình môn Tin học (cấp tiểu học)
  - id: tt17-2025
    article: Văn bản sửa đổi, bổ sung Chương trình GDPT 2018
keywords: [xếp lệnh, rô-bốt, robot, thuật toán, trình tự, tin học lớp 3, tin học lớp 4, rút phích, unplugged, lưới ô vuông, gỡ lỗi]
assessment:
  rubric:
    - criterion: Chương trình đúng
      levels:
        - Chưa xếp được dãy lệnh hoặc rô-bốt đi ra ngoài lưới
        - Rô-bốt tới đích nhưng đi qua ô đá hoặc dư lệnh không cần thiết mà không nhận ra
        - Dãy 6 lệnh tới đích, không qua ô đá, bạn chạy thử xác nhận
        - Như mức 2 và tìm được cách đi thứ hai cũng 6 lệnh
    - criterion: Tìm và sửa lỗi
      levels:
        - Không chỉ ra được lệnh sai
        - Biết chương trình sai nhưng chỉ sai lệnh cuối hoặc viết lại toàn bộ
        - Chỉ đúng lệnh sai đầu tiên (lệnh thứ 4) và sửa bằng cách đổi chỗ thẻ 4 và thẻ 5
        - Như mức 2 và giải thích bằng lời vì sao các lệnh trước đó vẫn đúng
    - criterion: Giải thích bằng lời
      levels:
        - Không nói được
        - Đọc tên mũi tên nhưng không nói rô-bốt đang ở ô nào
        - Vừa chạy vừa nói được tên ô sau mỗi lệnh
        - Nói được rô-bốt làm theo đúng thứ tự và không tự sửa lỗi cho người viết
  questions:
    - q: "Rô-bốt ở A5, chạy chương trình ↑ ↑ ↑ → → → trên lưới của bài. Điều gì xảy ra?"
      options:
        - Rô-bốt tới đích D2
        - "Rô-bốt đi A4, A3, A2, B2 rồi lệnh thứ 5 đưa vào ô đá C2"
        - Rô-bốt đi ra ngoài lưới
      answer: 1
      explain: Ba lệnh lên đưa rô-bốt từ A5 tới A2, lệnh thứ tư tới B2, lệnh thứ năm sang C2 là ô đá. Chương trình sai từ lệnh thứ 5.
    - q: Vì sao không được "đổi chỗ" hai thẻ trong chương trình đúng → → → ↑ ↑ ↑ một cách tùy ý?
      options:
        - Vì đổi thứ tự có thể đưa rô-bốt qua ô khác, kể cả ô đá
        - Vì số thẻ sẽ thay đổi
        - Vì rô-bốt chỉ hiểu thẻ màu đỏ
      answer: 0
      explain: "Số thẻ không đổi nhưng đường đi đổi. Ví dụ → → ↑ ↑ ↑ → đi qua C3 là ô đá. Thứ tự là một phần của chương trình."
version: 1.0.0
updatedAt: 2026-12-16
reviewStatus: review
reviewers:
  - role: Chuyên môn Tin học tiểu học
    name: null
    date: null
---

## 1. Vấn đề thực

Lớp 3A ở **Trường Minh Họa** (trường giả lập) học Tin học tại phòng máy 20 máy cho 34 học sinh. GV A quan sát một tiết lập trình kéo thả: nhóm HS_DEMO_04 và HS_DEMO_05 bấm "chạy" 17 lần, mỗi lần thêm hoặc bớt một khối, cuối cùng nhân vật tới đích. Khi GV hỏi "khối thứ ba làm gì?", hai em không trả lời được. Ba máy hỏng, sáu em ngồi xem bạn bấm.

Hệ quả nếu cứ dạy theo cách này:

- Học sinh tưởng lập trình là "bấm thử cho tới khi được", không hình thành thói quen dự đoán từng bước.
- Khi chương trình sai, các em xóa hết làm lại thay vì tìm lệnh sai đầu tiên.
- Lớp thiếu máy thì một phần ba học sinh không được thực hành.

Bài này đưa phần cốt lõi ra khỏi màn hình: mỗi nhóm có một lưới giấy, một rô-bốt giấy và một bộ thẻ mũi tên. Dữ liệu và tên trong bài là hư cấu.

## 2. Hiểu bản chất

**Chương trình** là một dãy lệnh có thứ tự. Máy (ở đây là "rô-bốt") làm đúng từng lệnh, từ trái sang phải, không bỏ qua và không tự đoán ý người viết. Ẩn dụ đời thường: chỉ đường cho bạn mới chuyển tới bằng mảnh giấy "đi thẳng 2 nhà, rẽ phải"; nếu viết nhầm một dòng, bạn sẽ đi nhầm dù các dòng khác đúng.

**Khung 4C của bài:**

- **Context** (bối cảnh): rô-bốt thủ thư của trường cần mang sách từ cổng (ô A5) tới thư viện (ô D2), trên đường có ba ô đá.
- **Challenge** (thử thách): viết dãy thẻ ngắn nhất để rô-bốt tới thư viện mà không đâm vào đá; sau đó tìm lỗi trong chương trình của "bạn rô-bốt tập sự".
- **Concept** (khái niệm): lệnh, thứ tự lệnh, chạy thử từng bước, lỗi đầu tiên.
- **Conclusion** (kết luận): HS tự nói "đổi thứ tự là đổi đường đi; sửa lỗi bắt đầu từ lệnh sai đầu tiên".

**Yêu cầu cần đạt** bài hướng tới (diễn đạt của nhóm biên soạn): HS thực hiện được một việc theo đúng trình tự các bước, biểu diễn các bước bằng dãy lệnh đơn giản và nhận ra bước sai. GV đối chiếu nguyên văn trong Chương trình môn Tin học cấp tiểu học thuộc Chương trình GDPT 2018 (TT 32/2018, đã sửa đổi bởi TT 17/2025), mạch nội dung về giải quyết vấn đề với sự trợ giúp của máy tính, đúng lớp mình dạy. Bài không ghi mã yêu cầu vì nhóm biên soạn chưa đối chiếu từng dòng.

| Thuật ngữ | Nghĩa trong bài | Dễ nhầm với |
|---|---|---|
| Lệnh | Một thẻ mũi tên, rô-bốt đi đúng 1 ô | Một "bước chân" tùy ý dài ngắn |
| Chương trình | Cả dãy thẻ, đọc từ trái sang phải | Đích đến |
| Lỗi (bug) | Lệnh làm rô-bốt đi sai, ra khỏi lưới hoặc vào đá | Cả chương trình hỏng hết |

Ví dụ đúng: → → → ↑ ↑ ↑ (A5 → D5 → D2). Phản ví dụ: → → ↑ ↑ ↑ → cũng 6 thẻ, cũng "3 phải 3 lên" nhưng lệnh thứ 4 đưa rô-bốt vào ô đá C3.

## 3. Quan sát trực quan

Cho HS nhìn hình, đặt ngón tay lên ô R, đi theo đường nét đứt và đếm số ô. Câu hỏi quan sát: "Vì sao đường nét đứt không đi thẳng lên trước?" (vì đi lên từ A5 rồi sang phải sẽ gặp đá B4 hoặc C2).

<figure class="visual">
<svg viewBox="0 0 720 300" role="img" aria-labelledby="k13cb-fig1-t k13cb-fig1-d" xmlns="http://www.w3.org/2000/svg">
<title id="k13cb-fig1-t">Lưới 5 × 5 dẫn rô-bốt tới thư viện</title>
<desc id="k13cb-fig1-d">Lưới 5 cột A đến E, 5 hàng 1 đến 5 tính từ trên xuống. Rô-bốt R ở ô A5 góc dưới trái. Đích thư viện ở ô D2. Ba ô đá có chữ Đá ở B4, C2, C3. Đường nét đứt đi từ A5 sang phải tới D5 rồi lên tới D2, ứng với chương trình phải, phải, phải, lên, lên, lên. Bên phải là bảng 4 thẻ lệnh.</desc>
<style>.g{fill:#fff;stroke:#1f3a5f;stroke-width:1.5}.r{fill:#d9d9d9;stroke:#1f3a5f;stroke-width:1.5}.l{font:13px system-ui,sans-serif;fill:#10233f}.b{font:700 14px system-ui,sans-serif;fill:#10233f}</style>
<g transform="translate(40,40)">
<rect class="g" x="0" y="0" width="44" height="44"/><rect class="g" x="44" y="0" width="44" height="44"/><rect class="g" x="88" y="0" width="44" height="44"/><rect class="g" x="132" y="0" width="44" height="44"/><rect class="g" x="176" y="0" width="44" height="44"/>
<rect class="g" x="0" y="44" width="44" height="44"/><rect class="g" x="44" y="44" width="44" height="44"/><rect class="r" x="88" y="44" width="44" height="44"/><rect class="g" x="132" y="44" width="44" height="44" stroke-width="3"/><rect class="g" x="176" y="44" width="44" height="44"/>
<rect class="g" x="0" y="88" width="44" height="44"/><rect class="g" x="44" y="88" width="44" height="44"/><rect class="r" x="88" y="88" width="44" height="44"/><rect class="g" x="132" y="88" width="44" height="44"/><rect class="g" x="176" y="88" width="44" height="44"/>
<rect class="g" x="0" y="132" width="44" height="44"/><rect class="r" x="44" y="132" width="44" height="44"/><rect class="g" x="88" y="132" width="44" height="44"/><rect class="g" x="132" y="132" width="44" height="44"/><rect class="g" x="176" y="132" width="44" height="44"/>
<rect class="g" x="0" y="176" width="44" height="44" stroke-width="3"/><rect class="g" x="44" y="176" width="44" height="44"/><rect class="g" x="88" y="176" width="44" height="44"/><rect class="g" x="132" y="176" width="44" height="44"/><rect class="g" x="176" y="176" width="44" height="44"/>
<text class="l" x="17" y="-8">A</text><text class="l" x="61" y="-8">B</text><text class="l" x="105" y="-8">C</text><text class="l" x="149" y="-8">D</text><text class="l" x="193" y="-8">E</text>
<text class="l" x="-18" y="27">1</text><text class="l" x="-18" y="71">2</text><text class="l" x="-18" y="115">3</text><text class="l" x="-18" y="159">4</text><text class="l" x="-18" y="203">5</text>
<text class="b" x="98" y="71">Đá</text><text class="b" x="98" y="115">Đá</text><text class="b" x="54" y="159">Đá</text>
<text class="b" x="138" y="64">Đích</text><text class="l" x="137" y="80">thư viện</text>
<text class="b" x="10" y="196">R</text><text class="l" x="4" y="212">xuất phát</text>
<polyline points="30,198 154,198 154,72" fill="none" stroke="#0f766e" stroke-width="3" stroke-dasharray="7 5"/>
</g>
<text class="b" x="330" y="50">Thẻ lệnh (mỗi thẻ đi đúng 1 ô)</text>
<rect class="g" x="330" y="64" width="160" height="34"/><text class="l" x="342" y="86">→  sang phải 1 ô</text>
<rect class="g" x="500" y="64" width="160" height="34"/><text class="l" x="512" y="86">←  sang trái 1 ô</text>
<rect class="g" x="330" y="108" width="160" height="34"/><text class="l" x="342" y="130">↑  lên 1 ô</text>
<rect class="g" x="500" y="108" width="160" height="34"/><text class="l" x="512" y="130">↓  xuống 1 ô</text>
<text class="b" x="330" y="180">Đường nét đứt = chương trình</text>
<text class="l" x="330" y="202">→ → → ↑ ↑ ↑  (A5 → B5 → C5 → D5 → D4 → D3 → D2)</text>
<text class="l" x="330" y="230">Ô xám có chữ "Đá": rô-bốt không được đi vào.</text>
<text class="l" x="330" y="250">Ô viền đậm: xuất phát và đích.</text>
</svg>
<figcaption>Hình 1. Lưới rô-bốt thủ thư và một chương trình đúng (minh họa nguyên bản, dữ liệu giả lập).</figcaption>
</figure>

## 4. Lựa chọn giải pháp

| Phương án | Làm gì | Chi phí | Hạn chế | Khi nào chọn |
|---|---|---|---|---|
| Không AI, "rút phích" | Lưới in, rô-bốt giấy, thẻ mũi tên | Giấy in, kéo | GV phải cắt thẻ trước | **Mặc định** cho tiết đầu |
| AI chat (GV dùng) | Nháp thêm lưới và chương trình lỗi theo prompt `p-k13-cb` | Tùy dịch vụ, kiểm tra trang chính thức | Có thể ra lưới không có đường đi hoặc đáp án sai; GV phải tự chạy lại | Cần thêm đề luyện cho nhóm nhanh |
| AI Agent | Tạo trang web lưới có kéo thả thẻ | Cần môi trường Agent được phép | Phải kiểm thử từng ca; HS không dùng Agent | Tổ muốn có bản trình chiếu dùng lại |
| Nền tảng sẵn có | Môi trường lập trình kéo thả cho trẻ mà trường đang dùng | Thường miễn phí, kiểm tra trang chính thức | Dễ quay lại thử–sai | Tiết sau, khi HS đã quen dự đoán trên giấy |

Lab L13 của khóa có phần thuật toán tìm kiếm, không có lưới rô-bốt, nên bài này dùng đồ dùng thật.

## 5. Cầm tay chỉ việc

**Chuẩn bị (trước giờ 15 phút):** mỗi nhóm 3 HS một phiếu lưới A4 (in từ mục 6), một rô-bốt giấy (hình vuông 3 cm có mũi nhọn chỉ hướng), 6 thẻ → , 4 thẻ ↑, 3 thẻ ←, 3 thẻ ↓ cắt từ giấy bìa; một băng giấy dài làm "khay chương trình". Nếu lớp có sân gạch ô vuông, kẻ phấn lưới 5 × 5 để chơi "rô-bốt người".

**Bước 1. Khởi động "rô-bốt người" (phút 0–5).** GV đóng vai rô-bốt, HS đọc to lệnh. GV cố tình làm đúng từng chữ: HS nói "đi tới cửa" thì GV hỏi "tới là mấy bước?".
- Kết quả nhìn thấy: HS bật cười và tự chuyển sang nói "sang phải 1 ô".
- Lỗi thường gặp: GV "hiểu ý" và làm luôn. Cách sửa: GV chỉ làm khi lệnh có trong 4 thẻ.

**Bước 2. Giới thiệu lưới và luật (phút 5–9).** Chiếu hoặc dán Hình 1 lên bảng. Luật: một thẻ là một ô; đọc thẻ từ trái sang phải; vào ô đá hoặc ra khỏi lưới là chương trình dừng và có lỗi.
- Lỗi thường gặp: HS đếm luôn ô xuất phát là ô thứ nhất. Cách sửa: đặt rô-bốt lên A5, nói "chưa đi bước nào", rồi mới đặt thẻ đầu.

**Bước 3. Nhóm viết chương trình Bài 1 (phút 9–17).** Mỗi nhóm có ba vai, đổi vai sau mỗi bài: *người viết* xếp thẻ lên khay, *người chạy* đẩy rô-bốt theo thẻ và nói tên ô, *người kiểm* đối chiếu với luật. GV đi quanh, chỉ hỏi "rô-bốt đang ở ô nào?".
- Kết quả: khay có 6 thẻ; người chạy nói "B5, C5, D5, D4, D3, D2".
- Lỗi thường gặp: nhóm đặt 7 thẻ vì đi vòng. Gợi ý: "có cách nào bớt một thẻ không?".

**Bước 4. Bài 2 – đổi đích (phút 17–22).** Rô-bốt xuất phát ở E1 mang sách tới B3. Nhóm viết, đổi phiếu với nhóm bên cạnh để chạy thử.

**Bước 5. Bài 3 – tìm lỗi của rô-bốt tập sự (phút 22–29).** Chương trình dán sẵn trên phiếu: → → ↑ ↑ → ↑. Nhóm chạy từng thẻ, khoanh lệnh sai đầu tiên, sửa bằng cách đổi chỗ **hai thẻ cạnh nhau**.
- Lỗi thường gặp: HS gạch lệnh cuối vì "rô-bốt không tới đích". Cách sửa: yêu cầu ghi tên ô sau mỗi lệnh vào hàng ô trống dưới chương trình.

**Bước 6. Chốt Conclusion (phút 29–33).** Hai nhóm có cách khác nhau cho Bài 1 lên bảng. GV hỏi: "cùng 6 thẻ, cùng 3 phải 3 lên, sao một cách đúng một cách sai?" HS nói kết luận bằng lời của mình.

**Bước 7. Phiếu thoát (phút 33–35).** Mỗi HS làm câu 4 của phiếu, nộp cho GV.

**Storyboard video** (GV tự quay bằng điện thoại, 60–90 giây, không quay mặt HS, dùng cho HS vắng hoặc tổ khác xem):

| Khung | Hình | Lời thoại / phụ đề |
|---|---|---|
| 1 | Cận cảnh lưới giấy, rô-bốt ở A5 | "Rô-bốt thủ thư cần tới thư viện. Mỗi thẻ là một ô." |
| 2 | Tay GV đặt lần lượt 6 thẻ lên khay | "Đọc thẻ từ trái sang phải." |
| 3 | Rô-bốt đi theo thẻ, chữ tên ô hiện ở góc | "B5, C5, D5, D4, D3, D2. Tới nơi." |
| 4 | Đổi thứ tự thẻ, rô-bốt dừng ở ô đá C3 | "Cùng số thẻ, khác thứ tự: rô-bốt đâm vào đá ở lệnh thứ 4." |
| 5 | Màn hình chữ trắng nền xanh | "Đổi thứ tự là đổi đường đi. Sửa từ lệnh sai đầu tiên." |

## 6. Thực hành có hướng dẫn

**Phiếu học tập – Rô-bốt thủ thư** (in A4, dùng lưới như Hình 1; ô đá B4, C2, C3)

Họ tên hoặc mã nhóm: ............ Lớp: ......

1. Rô-bốt ở A5. Xếp thẻ để rô-bốt tới thư viện D2, không vào ô đá, dùng ít thẻ nhất. Vẽ mũi tên vào 6 ô: ☐ ☐ ☐ ☐ ☐ ☐
2. Rô-bốt ở E1. Viết chương trình để tới ô B3: ☐ ☐ ☐ ☐ ☐
3. Chương trình của rô-bốt tập sự, xuất phát A5, muốn tới D2: → → ↑ ↑ → ↑. Ghi tên ô sau mỗi lệnh: ..... ..... ..... ..... ..... ..... Lệnh sai đầu tiên là lệnh thứ ..... Đổi chỗ hai thẻ cạnh nhau để sửa: .....................
4. (Phiếu thoát) Điền vào chỗ trống: "Rô-bốt làm đúng từng lệnh theo ..........., không tự ........... ý người viết."

Câu lệnh cho GV soạn thêm đề: `p-k13-cb` trong thư viện Prompt, biến *lớp*, *kích thước lưới*, *vị trí ô đá*, *số bài*. Tự làm: GV dùng prompt tạo một lưới mới, rồi **tự chạy tay** đáp án AI đưa trước khi in. Nhóm xong sớm: viết chương trình cho bạn khác chạy, đích do bạn chọn.

## 7. Kiểm tra sản phẩm

**Đáp án:**

- Câu 1: có đúng hai chương trình 6 lệnh: → → → ↑ ↑ ↑ hoặc → → ↑ → ↑ ↑ (A5, B5, C5, C4, D4, D3, D2). Không có cách nào ít hơn 6 thẻ vì cần 3 ô sang phải và 3 ô lên.
- Câu 2: ← ← ← ↓ ↓ (E1, D1, C1, B1, B2, B3). Đây là cách 5 lệnh duy nhất; đi xuống trước sẽ gặp đá C2 hoặc C3.
- Câu 3: tên ô B5, C5, C4, rồi lệnh thứ 4 (↑) đưa vào C3 là ô đá. Lệnh sai đầu tiên là **lệnh thứ 4**. Sửa: đổi chỗ thẻ 4 và thẻ 5 thành → → ↑ → ↑ ↑ (B5, C5, C4, D4, D3, D2), trùng cách thứ hai của câu 1.
- Câu 4: "thứ tự", "đoán".

Ghi chú cho GV: khi soạn đề lỗi mới, **tự chạy tay** cả chương trình lỗi lẫn bản sửa. Một yêu cầu nghe hợp lý như "sửa đúng một thẻ" có thể không có lời giải trên lưới có nhiều ô đá; nhóm biên soạn đã gặp trường hợp này khi thử chương trình ↑ ↑ → → ↑ → (sai ở lệnh 4, ô C3) và phải đổi đề.

Checklist trước khi in phiếu:

- [ ] Mỗi bài có ít nhất một đường đi, đã chạy tay bằng rô-bốt giấy.
- [ ] Ô đá, xuất phát, đích phân biệt bằng chữ, không chỉ bằng màu (in đen trắng vẫn đọc được).
- [ ] Đáp án ghi cả dãy tên ô, không chỉ dãy mũi tên.
- [ ] Không dùng tên HS thật trên phiếu mẫu.

| Ca kiểm thử | Đầu vào | Kết quả đúng |
|---|---|---|
| 1 | A5: → → → ↑ ↑ ↑ | Tới D2 sau 6 lệnh |
| 2 | A5: → → ↑ ↑ ↑ → | Dừng ở lệnh 4, ô đá C3 |
| 3 | A5: ↑ ↑ ↑ → → → | Dừng ở lệnh 5, ô đá C2 |
| 4 | E1: ← ← ← ↓ ↓ | Tới B3 |
| 5 | A5: ← | Ra khỏi lưới ngay lệnh 1 |

Cách phát hiện HS hiểu sai: HS đúng đáp án nhưng không nói được tên ô sau lệnh thứ 3 là đang chép của nhóm khác.

## 8. Vận dụng sáng tạo

**Lớp 3:** giữ lưới 4 × 4, một ô đá, tối đa 4 thẻ; HS chơi "rô-bốt người" trên sân trước khi làm phiếu.

**Lớp 4:** thêm thẻ lặp "× 3" đặt trước một mũi tên: → × 3, ↑ × 3 chạy giống ca 1. HS so sánh số thẻ (2 thẻ lặp thay 6 thẻ đơn). Sau đó chuyển sang môi trường kéo thả của trường, viết lại đúng chương trình đã chạy trên giấy rồi mới bấm chạy.

**Phương án ngoại tuyến/bản in:** toàn bộ bài chạy bằng lưới giấy và thẻ lệnh, không dùng màn hình; mất điện hoặc phòng máy hỏng không ảnh hưởng. Hình 1 in đen trắng vẫn đọc được vì ô đá có chữ. Thiếu giấy bìa: HS vẽ mũi tên lên vở, dùng cục tẩy làm rô-bốt. Lớp đông 40 em: chơi "rô-bốt người" theo dãy bàn, mỗi bàn là một ô.

**Hòa nhập:** HS khó phân biệt trái–phải đeo dây buộc tóc ở tay phải; thẻ có thêm chữ "phải", "trái".

**Không dùng AI với HS:** HS tiểu học không vào công cụ AI trong bài này. GV chỉ dùng AI để nháp đề, không nhập tên HS hay kết quả bài làm.

## 9. Hướng dẫn lại

### Dành cho CBQL không chuyên môn môn này

Bản chất: bài dạy tư duy "dự đoán trước, chạy sau", không dạy dùng máy. Dấu hiệu GV làm đúng: HS nói to tên ô khi đẩy rô-bốt; GV hỏi nhiều hơn chỉ; nhóm có ba vai và đổi vai. Dấu hiệu chưa đúng: GV đọc đáp án cho cả lớp chép; HS chỉ đếm "3 phải 3 lên" mà không chạy thử; tiết học chờ sửa máy. Ba câu hỏi để trao đổi với GV sau dự giờ: (1) "Em nào sai ở Bài 3, và em đã sửa từ lệnh thứ mấy?" (2) "Thầy cô đã chạy tay đáp án trước khi in chưa, có bài nào không có lời giải không?" (3) "Tiết sau trên máy, thầy cô làm gì để HS không quay lại bấm thử–sai?"

### Kịch bản TTCM tập huấn tổ (35 phút)

| Phút | Hoạt động | Câu hỏi kiểm tra hiểu |
|---|---|---|
| 0–4 | TTCM đóng rô-bốt người, GV trong tổ ra lệnh mơ hồ | "Vì sao rô-bốt không làm theo ý mình?" |
| 4–12 | GV tự giải Bài 1–3 trên phiếu, không xem đáp án | "Câu 1 có mấy cách 6 lệnh?" |
| 12–20 | Đổi phiếu chạy thử chéo, tìm ca sai trong bảng mục 7 | "Bài 3 sai từ lệnh thứ mấy?" |
| 20–28 | Mỗi GV dùng prompt `p-k13-cb` nháp một lưới mới và tự chạy đáp án | "Đáp án AI có đi qua ô đá không?" |
| 28–35 | Thống nhất lịch dạy, chọn người dạy mẫu, phiếu dự giờ dùng rubric | "Khi nào không cần máy tính?" |

Hoạt động đồng đẳng: hai GV đổi lưới tự tạo, mỗi người chạy đề của người kia. Hỗ trợ 1:1: GV mới ngồi cùng TTCM dạy thử Bước 3 với 3 HS trong giờ ra chơi.

## 10. Đánh giá

GV tự đánh giá theo rubric 3 tiêu chí (0 = chưa thấy, 1 = đang hình thành, 2 = đạt, 3 = tốt) dựa trên phiếu của 5 nhóm ngẫu nhiên. Nhận xét HS bằng lời, ghi điều em làm được và bước tiếp theo, theo Quy định đánh giá học sinh tiểu học (TT 27/2020 đã được sửa đổi bởi TT 89/2026); không chấm điểm số cho phiếu này. Trích dẫn văn bản trong bài chưa qua người duyệt pháp lý.

Minh chứng nộp vào **P6**: ảnh phiếu đã làm (che tên HS), lưới tự tạo kèm đáp án đã chạy tay, ghi chép 3 câu hỏi CBQL. Hành động tiếp theo: tiết sau chuyển đúng chương trình Bài 1 sang môi trường kéo thả và so sánh số lần bấm chạy với tiết trước.
