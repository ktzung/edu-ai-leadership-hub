# Tô phân số – web mini mẫu (bài T10)

Web một trang giúp giáo viên cho học sinh làm bài tập phân số bằng cách tô phần hình. Đây là **bản mẫu nhóm biên soạn chuẩn bị để đối chiếu** khi thầy cô giao Agent làm sản phẩm tương tự trong bài T10 – AI Agent môi trường làm việc. Không phải bằng chứng rằng một Agent cụ thể sẽ tạo ra đúng như vậy.

- Tệp: `index.html` (HTML, CSS, JavaScript trong cùng một tệp).
- Không gọi mạng, không cần API, không đăng nhập, không lưu dữ liệu học sinh (không dùng cookie hay bộ nhớ trình duyệt).
- Hình tự vẽ bằng SVG ngay trong trang. Giấy phép CC BY 4.0 – nhóm biên soạn EDU AI Leadership Hub. Phiên bản 1.0.0 (16/12/2026).

## Cách chạy

1. Tải `index.html` về máy (hoặc chép cả thư mục `phan-so` vào USB).
2. Bấm đúp vào `index.html`. Trang mở bằng trình duyệt mặc định (Chrome, Edge, Firefox, Safari bản mới).
3. Không cần cài gì, không cần mạng. Có thể tắt Wi-Fi để thử.

Trên máy chiếu lớp học: mở trang, phóng to bằng Ctrl và dấu + (macOS: Cmd và dấu +).

## Chức năng

| Chức năng | Cách dùng |
|---|---|
| 3 mức bài tập | Mức 1 tô theo phân số (hình chia sẵn đúng mẫu số); Mức 2 phân số bằng nhau (ví dụ tô 1/2 trên hình 4 phần); Mức 3 tự chọn số phần chia hình rồi tô |
| Tô phần | Bấm từng phần, hoặc giữ và kéo qua nhiều phần (chuột, bút, ngón tay) |
| Bàn phím | Tab đến hình; phím mũi tên chuyển phần; Home/End về phần đầu/cuối; Enter hoặc Space để tô/bỏ tô |
| Giải thích khi sai | Nêu đang tô bao nhiêu phần, cần bao nhiêu phần và vì sao (nhân cả tử và mẫu) |
| Mẫu số 0 | Bị từ chối ở Mức 3 và ở phần So sánh, kèm lý do "không thể chia hình thành 0 phần bằng nhau" |
| So sánh hai phân số | Nhập hai phân số; trang so sánh tích chéo (1/2 = 2/4 vì 1 × 4 = 2 × 2) và vẽ hai hình khi mẫu số ≤ 12 |
| Làm lại | "Xóa phần tô" xóa bài đang làm; "Làm lại từ đầu" về Mức 1, bài 1 và xóa phần So sánh |
| In phiếu | Tạo phiếu đen trắng cho mức đang chọn (hình trống để tô bằng bút chì) và đáp án cho GV ở cuối phiếu |
| Không chỉ dựa vào màu | Phần đã tô có màu và vạch chéo; dòng chữ "Đã tô x trên y phần" đọc được bằng trình đọc màn hình |

## Kiểm thử

Mở phần **Kiểm thử tích hợp (dành cho GV duyệt)** ở cuối trang, bấm **Chạy kiểm thử**; hoặc mở `index.html#tu-kiem` để tự chạy.

Kết quả lần chạy của nhóm biên soạn (16/12/2026, Chrome không giao diện trên macOS): **18/18 ca đạt**, gồm:

- 1/2 và 2/4 tương đương; 3/4 và 6/8 tương đương; 1/2 và 2/3 không tương đương.
- Mẫu số 0 bị từ chối ở phần So sánh và ở Mức 3; ô trống, số âm, số thập phân bị từ chối.
- Mức 3: chia 6 phần cho 3/4 bị từ chối kèm giải thích "4,5 phần"; chia 8 phần được chấp nhận.
- Mức 1, Mức 2: tô đúng/sai được chấm đúng; tô 1/4 cho 1/2 có gợi ý "tô thêm 1 phần".
- Bàn phím Enter/Space tô được phần, `aria-pressed` cập nhật; Kiểm tra, Xóa phần tô hoạt động.
- Ngân hàng bài: số phần là bội của mẫu số.

Kiểm thử thủ công thầy cô nên tự làm (bảng đầy đủ trong bài T10, mục 7):

| Ca | Thao tác | Kết quả đúng |
|---|---|---|
| Điện thoại | Mở trên điện thoại, kéo ngón tay qua 3 phần | Trang không cuộn khi kéo trên hình; 3 phần được tô |
| Ngoại tuyến | Tắt mạng, tải lại trang | Trang vẫn chạy đầy đủ |
| In | Bấm In phiếu, chọn Lưu thành PDF | Phiếu chỉ có đề, hình trống và đáp án; không có nút bấm |

## Hạn chế còn lại

- Chưa thử trên điện thoại, máy tính bảng thật; ảnh chụp kiểm tra chỉ làm ở cửa sổ trình duyệt rộng 600 px.
- Chưa thử với trình đọc màn hình thật (NVDA, VoiceOver); nhãn ARIA đã có nhưng cần người kiểm.
- Ngân hàng bài cố định (14 bài). Muốn thêm bài, sửa mảng `LEVELS` trong tệp và chạy lại kiểm thử.
- Hình chỉ chia tối đa 12 phần; phân số lớn hơn 1 chưa hỗ trợ.
- Trang không lưu kết quả học sinh. Nếu cần ghi nhận, giáo viên dùng phiếu in hoặc hệ thống của trường.
- Không triển khai lên mạng khi chưa được tổ trưởng chuyên môn hoặc phó hiệu trưởng duyệt.
