export interface SessionPlain {
  problem: string;
  tangibleOutput: string;
  demoLessonId: string;
  primaryLabId: string;
  extraLabIds?: string[];
}

/**
 * Tóm tắt ngắn gọn bằng ngôn ngữ đời thường cho 8 buổi học,
 * giúp học viên hình dung ngay trong 30 giây: giải quyết việc gì & cầm tay sản phẩm nào.
 */
export const SESSION_PLAIN: Record<string, SessionPlain> = {
  b1: {
    problem: 'Trường muốn chuyển đổi số nhưng chưa rõ mình đang ở mức nào, nhóm Zalo phụ huynh dễ loạn thông tin và lộ ảnh/dữ liệu trẻ.',
    tangibleOutput: '1 Phiếu tự đánh giá CĐS kèm 3 việc ưu tiên 30 ngày + 1 Bảng quy ước kênh liên lạc phụ huynh (P1).',
    demoLessonId: 'ss-b1-nang-luc-so-ket-noi-phu-huynh',
    primaryLabId: 'L01',
    extraLabIds: ['L15', 'L16'],
  },
  b2: {
    problem: 'Triển khai việc mới hay bị đùn đẩy vì không rõ ai chịu trách nhiệm cuối, một bộ phận giáo viên ngại đổi mới.',
    tangibleOutput: '1 Bảng phân vai RACI (mỗi việc đúng 1 người chốt A) + 1 Quy tắc văn hóa số + 1 Việc thắng nhanh 30 ngày (P2).',
    demoLessonId: 'ss-b2-quan-tri-hien-dai-dan-dat-thay-doi',
    primaryLabId: 'L02',
    extraLabIds: ['L15'],
  },
  b3: {
    problem: 'Báo cáo tuần lặp đi lặp lại trên nhiều nhóm chat, phó hiệu trưởng và văn thư mất hàng giờ chép lại số liệu bằng tay.',
    tangibleOutput: '1 Bảng việc Kanban + 1 Biểu mẫu báo cáo chuẩn không nhập lại + 1 Quy trình SOP có đo thời gian trước/sau (P3).',
    demoLessonId: 'ss-b3-dieu-hanh-so-tinh-gon',
    primaryLabId: 'L04',
    extraLabIds: ['L03', 'L17'],
  },
  b4: {
    problem: 'Danh sách học sinh/giáo viên bị trùng mã, sai định dạng, chia sẻ file tùy tiện dễ vi phạm Luật Bảo vệ dữ liệu cá nhân 91/2025.',
    tangibleOutput: '1 Bộ dữ liệu đã làm sạch có nhật ký sửa + 1 Ma trận phân quyền xem/sửa + 1 Quy chế an toàn dữ liệu dự thảo (P4).',
    demoLessonId: 'ss-b4-quan-tri-du-lieu-an-toan',
    primaryLabId: 'L05',
    extraLabIds: ['L06'],
  },
  b5: {
    problem: 'Hỏi AI chung chung cho ra văn bản sáo rỗng hoặc bịa số hiệu thông tư đã hết hiệu lực (như NĐ 13/2023).',
    tangibleOutput: '10 câu lệnh mẫu (Prompt R-C-T-I-F) dùng được ngay + 1 Sổ tay tra cứu pháp quy có dẫn nguồn kiểm chứng (P5).',
    demoLessonId: 'ss-b5-ai-prompt-so-tay-phap-quy',
    primaryLabId: 'L07',
    extraLabIds: ['L08'],
  },
  b6: {
    problem: 'Tổng hợp chất lượng cuối kỳ, ra đề kiểm tra và rà soát kế hoạch mất nhiều công mà vẫn dễ sai mẫu số hoặc bỏ sót lỗi.',
    tangibleOutput: '1 Dashboard theo dõi chất lượng có mẫu số rõ ràng + 1 AI Skill đóng gói có rào chắn kiểm thử (P6).',
    demoLessonId: 'ss-b6-4c-khao-thi-dashboard-skill',
    primaryLabId: 'L09',
    extraLabIds: ['L10', 'L11', 'L16'],
  },
  b7: {
    problem: 'Đầu tư thiết bị tốn kém nhưng giáo viên ít dùng, dự giờ còn nặng hình thức chấm điểm thay vì hỗ trợ đổi mới thực chất.',
    tangibleOutput: '1 Lộ trình 3 giai đoạn xây dựng trường học thông minh + 1 Phiếu dự giờ số theo minh chứng & kế hoạch bồi dưỡng GV (P7).',
    demoLessonId: 'ss-b7-truong-hoc-thong-minh',
    primaryLabId: 'L12',
    extraLabIds: ['L18', 'L13', 'L14'],
  },
  b8: {
    problem: 'Nhiều đề án chuyển đổi số viết dài nhưng thiếu số liệu gốc, thiếu dự toán duy trì hằng năm và không có người chịu trách nhiệm.',
    tangibleOutput: '1 Bản Đề án CĐS & AI giai đoạn 2026–2030 hoàn chỉnh 6 phần (SWOT, SMART, RACI, Dự toán, Rủi ro) sẵn sàng trình duyệt (P7).',
    demoLessonId: 'ss-b8-workshop-de-an',
    primaryLabId: 'L19',
    extraLabIds: ['L12', 'L18'],
  },
};
