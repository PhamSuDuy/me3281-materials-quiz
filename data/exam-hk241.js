window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "hk241";
  const EXAM_LABEL = "HK241 • Mã đề 2411";

  window.XSTK_DATA.exams.push({
    id: EXAM_ID,
    code: "2411",
    semester: "HK1 2024–2025 (26/12/2024)",
    title: "Đề thi Cuối kỳ HK241 — Mã đề 2411",
    durationMinutes: 70,
    totalQuestions: 22,
    highlights: "Chuẩn + Nhị thức (quả lê), t-test 1 mẫu vi mạch, Hồi quy tương quan âm (tiếng ồn – huyết áp), ANOVA 15 hộp thịt & z-test mẫu cặp biết σ_D."
  });

  const ctx1 =
    "Xét một mẫu ngẫu nhiên gồm cân nặng của 17 quả lê được chọn từ tổng thể có phân phối chuẩn với trung bình μ = 500 gam và độ lệch chuẩn σ = 30 gam.";

  const ctx2 =
    "Một hãng điện tử tuyên bố rằng các vi mạch do họ sản xuất có tuổi thọ trung bình nhỏ hơn 549 giờ. Một mẫu ngẫu nhiên gồm 8 vi mạch có tuổi thọ (giờ): 559.1, 528.5, 533.4, 516.8, 552.7, 572.2, 523.5, 548.1. Kiểm định tuyên bố của hãng ở mức ý nghĩa α = 0.01, biết tuổi thọ vi mạch có phân phối chuẩn.";

  const ctx3 =
    "Mô hình hồi quy tuyến tính đơn nghiên cứu mối quan hệ giữa tiếp xúc tiếng ồn x (dB) và độ tăng huyết áp y (mmHg). Kết quả từ n = 19 quan trắc: Σxᵢ = 1490, Σyᵢ = −282.1, Σxᵢ² = 120012, Σyᵢ² = 4328.6652 và Σxᵢyᵢ = −22778.68.";

  const ctx4 =
    "Nghiên cứu so sánh hàm lượng protein trung bình (%/g) của 3 nhãn hiệu thịt đóng hộp. 15 hộp được chọn ngẫu nhiên (mỗi nhãn hiệu 5 hộp) như bảng bên dưới. Xét mô hình ANOVA một nhân tố với mức ý nghĩa α = 0.05.";
  const tbl4 = {
    headers: ["Nhãn hiệu", "Hộp 1", "Hộp 2", "Hộp 3", "Hộp 4", "Hộp 5"],
    rows: [
      ["Nhãn hiệu 1", "23.1", "28.6", "33.6", "34.5", "34.4"],
      ["Nhãn hiệu 2", "27.2", "21.7", "25.0", "25.0", "24.7"],
      ["Nhãn hiệu 3", "18.9", "14.8", "21.8", "17.2", "21.1"]
    ]
  };

  const ctx5 =
    "5 lập trình viên chuyên nghiệp quen thuộc với cả hai ngôn ngữ được yêu cầu viết một hàm tiêu chuẩn bằng cả hai ngôn ngữ. Thời gian (phút) được ghi lại trong bảng sau. Giả sử thời gian chênh lệch D = X − Y tuân theo phân phối chuẩn với độ lệch chuẩn ĐÃ BIẾT σ_D = 1.4 phút. Với mức ý nghĩa α = 0.05, dữ liệu có đủ khẳng định ngôn ngữ 1 cần ít thời gian hơn ngôn ngữ 2 không?";
  const tbl5 = {
    headers: ["Ngôn ngữ", "LTV 1", "LTV 2", "LTV 3", "LTV 4", "LTV 5"],
    rows: [
      ["Ngôn ngữ 1 (X)", "15.6", "15.5", "16.0", "16.3", "15.1"],
      ["Ngôn ngữ 2 (Y)", "15.6", "17.5", "17.3", "17.1", "18.3"]
    ]
  };

  const questions = [
    {
      id: "hk241-q01",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 1,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 3 • Nhận diện phân phối Nhị thức",
      context: ctx1,
      question:
        "Số lượng những quả lê có cân nặng nhỏ hơn 410 gam trong mẫu 17 quả này có phân phối gì?",
      options: [
        "Phân phối chuẩn.",
        "Không biết phân phối.",
        "Phân phối nhị thức.",
        "Phân phối Poisson.",
        "Các đáp án còn lại đều sai."
      ],
      answer: 2,
      explanation:
        "Mỗi quả lê độc lập có cùng xác suất p = P(X < 410). Do đó số lượng quả lê thỏa điều kiện trong 17 phép thử Bernoulli độc lập tuân theo phân phối Nhị thức B(17, p)."
    },
    {
      id: "hk241-q02",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 2,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 3 • Tổng các biến ngẫu nhiên Chuẩn độc lập",
      context: ctx1,
      question: "Tổng cân nặng của 17 quả lê trong mẫu ngẫu nhiên này có phân phối gì?",
      options: [
        "Không biết phân phối phải xấp xỉ bằng định lý giới hạn trung tâm.",
        "Phân phối chuẩn với trung bình là 8500 và phương sai là 510.",
        "Phân phối chuẩn với trung bình là 8500 và phương sai là 15300.",
        "Các đáp án khác đều sai.",
        "Phân phối chuẩn với trung bình là 8500 và phương sai là 900."
      ],
      answer: 2,
      explanation:
        "Tổng của 17 biến độc lập cùng phân phối N(500, 30²) có phân phối CHÍNH XÁC là phân phối Chuẩn:\n• Kỳ vọng: 17 × 500 = 8500.\n• Phương sai: 17 × 30² = 17 × 900 = 15300."
    },
    {
      id: "hk241-q03",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 3,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 3 • Xác suất kết hợp Chuẩn & Nhị thức",
      context: ctx1,
      question:
        "Tính xác suất để trong mẫu 17 quả này có ít nhất 2 quả lê có cân nặng nhỏ hơn 410 gam.",
      options: ["0.1113", "0.5557", "Các đáp án khác đều sai.", "0.0002", "0.2224"],
      answer: 3,
      explanation:
        "• p = P(X < 410) = Φ((410 − 500)/30) = Φ(−3) ≈ 0.0013499.\n• Gọi K ~ B(17, p):\nP(K ≥ 2) = 1 − P(K = 0) − P(K = 1) = 1 − (1 − p)¹⁷ − 17·p·(1 − p)¹⁶ ≈ 0.00024 ≈ 0.0002."
    },
    {
      id: "hk241-q04",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 4,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 4 – Câu 8 • Kiểm định 1 mẫu (tuổi thọ vi mạch)",
      context: ctx2,
      question: "Chọn cặp giả thuyết không và giả thuyết đối phù hợp cho bài toán trên.",
      options: [
        "H₀: μ = 549, H₁: μ ≠ 549.",
        "H₀: μ > 549, H₁: μ ≤ 549.",
        "Các đáp án khác đều sai.",
        "H₀: μ = 549, H₁: μ < 549.",
        "H₀: μ ≤ 549, H₁: μ > 549."
      ],
      answer: 3,
      explanation:
        "Tuyên bố cần kiểm định là \"tuổi thọ trung bình nhỏ hơn 549 giờ\" ⇒ đặt vào H₁: μ < 549, còn H₀: μ = 549."
    },
    {
      id: "hk241-q05",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 5,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 4 – Câu 8 • Phân phối của thống kê kiểm định",
      context: ctx2,
      question: "Phân phối của thống kê kiểm định trong bài toán kiểm định trên là gì?",
      options: [
        "Phân phối Student với 7 bậc tự do.",
        "Phân phối chuẩn với độ lệch chuẩn là 6.7998.",
        "Phân phối chuẩn với độ lệch chuẩn là không biết.",
        "Phân phối chuẩn với trung bình là 541.7875 và độ lệch chuẩn là không biết.",
        "Các đáp án khác đều sai."
      ],
      answer: 0,
      explanation:
        "Tổng thể phân phối chuẩn, chưa biết σ, cỡ mẫu n = 8 ⇒ T = (X̄ − 549)/(S/√8) tuân theo phân phối Student với df = n − 1 = 7 bậc tự do."
    },
    {
      id: "hk241-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 4 – Câu 8 • Giá trị thống kê kiểm định T",
      context: ctx2,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["Các đáp án khác đều sai.", "-23.2832", "-51.0607", "-1.0607", "-45.5052"],
      answer: 3,
      explanation:
        "Từ 8 số liệu mẫu: x̄ = 4334.3 / 8 = 541.7875; độ lệch chuẩn mẫu s ≈ 19.2328.\nSE = s / √8 ≈ 6.7998.\nT = (541.7875 − 549) / 6.7998 ≈ −1.0607."
    },
    {
      id: "hk241-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 4 – Câu 8 • KTC 99% cho tuổi thọ trung bình",
      context: ctx2,
      question:
        "Xác định khoảng tin cậy với độ tin cậy 99% cho tuổi thọ trung bình của các vi mạch sản xuất bởi công ty này.",
      options: [
        "Các đáp án khác đều sai.",
        "[533.1565, 564.8435]",
        "[517.9882, 565.5868]",
        "[521.4017, 562.1733]",
        "[524.244, 559.331]"
      ],
      answer: 2,
      explanation:
        "Với độ tin cậy 99% và df = 7: t(0.005; 7) = 3.4995.\nε = 3.4995 × 6.7998 ≈ 23.7993.\nKTC 99%: 541.7875 ± 23.7993 = [517.9882, 565.5868]."
    },
    {
      id: "hk241-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 4 – Câu 8 • Cỡ mẫu tối thiểu (KTC 99%)",
      context: ctx2,
      question:
        "Biết thêm độ lệch chuẩn tuổi thọ vi mạch là σ = 17.84 giờ. Cần kiểm tra tối thiểu bao nhiêu vi mạch để sai số ước lượng của KTC 99% cho μ không quá 7 giờ?",
      options: ["44", "49", "84", "9", "Các đáp án khác đều sai."],
      answer: 0,
      explanation:
        "Với độ tin cậy 99%, bảng Z chuẩn dùng z(0.005) = 2.58.\nn ≥ (2.58 × 17.84 / 7)² = (6.5753)² = 43.235 ⇒ làm tròn lên n = 44."
    },
    {
      id: "hk241-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 9 – Câu 13 • Hồi quy tiếng ồn và huyết áp (r âm)",
      context: ctx3,
      question: "Tính hệ số tương quan mẫu r cho dữ liệu này.",
      options: ["-0.9849", "-0.8028", "Các đáp án khác đều sai.", "-0.9916", "-0.6203"],
      answer: 0,
      explanation:
        "• Sₓₓ = 120012 − 1490²/19 = 3164.6316.\n• Sᵧᵧ = 4328.6652 − (−282.1)²/19 = 140.2226.\n• Sₓᵧ = −22778.68 − (1490 × −282.1)/19 = −656.1011.\n• r = −656.1011 / √(3164.6316 × 140.2226) ≈ −0.9849."
    },
    {
      id: "hk241-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 9 – Câu 13 • Ý nghĩa hệ số góc β̂₁ âm",
      context: ctx3,
      question: "Nếu tiếng ồn tăng 1 dB thì huyết áp được kỳ vọng sẽ:",
      options: [
        "tăng khoảng 1.4111 đơn vị.",
        "Các đáp án khác đều sai.",
        "giảm khoảng 0.2073 đơn vị.",
        "tăng khoảng 0.2073 đơn vị.",
        "giảm khoảng 1.4111 đơn vị."
      ],
      answer: 2,
      explanation:
        "β̂₁ = Sₓᵧ / Sₓₓ = −656.1011 / 3164.6316 ≈ −0.207323.\nVì β̂₁ < 0 nên khi x tăng 1 dB, y được kỳ vọng GIẢM khoảng 0.2073 đơn vị."
    },
    {
      id: "hk241-q11",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 11,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 9 – Câu 13 • Phương sai mẫu của sai số (MSE)",
      context: ctx3,
      question: "Tính phương sai mẫu cho sai số ngẫu nhiên của mô hình hồi quy.",
      options: ["0.5055", "0.547", "0.2469", "Các đáp án khác đều sai.", "0.406"],
      answer: 2,
      explanation:
        "• SSE = Sᵧᵧ − β̂₁·Sₓᵧ = 140.2226 − (−0.207323)(−656.1011) = 4.1977.\n• MSE = SSE / (n − 2) = 4.1977 / 17 ≈ 0.2469."
    },
    {
      id: "hk241-q12",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 12,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 9 – Câu 13 • KTC 99% cho hệ số góc β₁",
      context: ctx3,
      question: "Tìm khoảng tin cậy với độ tin cậy 99% cho hệ số góc β₁ của mô hình hồi quy.",
      options: [
        "Các đáp án khác đều sai.",
        "[-0.2673, -0.1473]",
        "[-0.2329, -0.1817]",
        "[-0.2323, -0.1823]",
        "[-0.2273, -0.1873]"
      ],
      answer: 2,
      explanation:
        "• SE(β̂₁) = √(0.24692 / 3164.6316) ≈ 0.008833.\n• Với độ tin cậy 99% và df = 17: t(0.005; 17) = 2.8982.\n• KTC 99%: −0.20732 ± 2.8982 × 0.008833 = [−0.2329, −0.1817]."
    },
    {
      id: "hk241-q13",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 13,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 9 – Câu 13 • Hệ số chặn β̂₀",
      context: ctx3,
      question: "Tìm ước lượng bình phương bé nhất cho hệ số chặn của đường thẳng hồi quy.",
      options: ["1.1209", "1.5985", "1.4111", "Các đáp án khác đều sai.", "1.7337"],
      answer: 2,
      explanation:
        "x̄ = 1490 / 19 ≈ 78.4211; ȳ = −282.1 / 19 ≈ −14.8474.\nβ̂₀ = ȳ − β̂₁x̄ = −14.8474 − (−0.207323)(78.4211) ≈ 1.4111."
    },
    {
      id: "hk241-q14",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 14,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • ANOVA 3 nhãn hiệu thịt (N = 15)",
      context: ctx4,
      table: tbl4,
      question: "Tính biến thiên toàn phần (tổng bình phương SST) cho dữ liệu này.",
      options: ["410.7294", "511.7293", "Các đáp án khác đều sai.", "364.8373", "146.892"],
      answer: 1,
      explanation:
        "T₁ = 154.2, T₂ = 123.6, T₃ = 93.8 ⇒ T = 371.6, N = 15.\nΣΣyᵢⱼ² = 9717.5.\nSST = 9717.5 − 371.6² / 15 = 9717.5 − 9205.7707 = 511.7293."
    },
    {
      id: "hk241-q15",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 15,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • Thống kê F",
      context: ctx4,
      table: tbl4,
      question: "Tính giá trị kiểm định thống kê F cho bài toán kiểm định.",
      options: ["Các đáp án khác đều sai.", "10.9023", "14.9023", "18.9019", "8.9024"],
      answer: 2,
      explanation:
        "• SSB = (154.2² + 123.6² + 93.8²)/5 − 371.6²/15 = 364.8373 ⇒ MSB = 182.4187.\n• SSE = 511.7293 − 364.8373 = 146.892 ⇒ MSE = 146.892 / 12 = 12.241.\n• F = 182.4187 / 12.241 ≈ 14.9023."
    },
    {
      id: "hk241-q16",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 16,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • Giá trị Fisher LSD",
      context: ctx4,
      table: tbl4,
      question:
        "Ước tính giá trị chênh lệch nhỏ nhất có ý nghĩa (LSD) của phương pháp so sánh bội Fisher.",
      options: ["Các đáp án khác đều sai.", "4.5267", "4.8216", "6.1317", "5.5767"],
      answer: 2,
      explanation:
        "Với α = 0.05 và dfE = 12: t(0.025; 12) = 2.1788.\nLSD = 2.1788 × √[12.241 × (1/5 + 1/5)] = 2.1788 × √4.8964 ≈ 4.8216."
    },
    {
      id: "hk241-q17",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 17,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • KTC 95% hiệu trung bình Loại 1 − Loại 2",
      context: ctx4,
      table: tbl4,
      question:
        "Tìm khoảng tin cậy 95% cho chênh lệch hàm lượng protein trung bình giữa loại 1 và loại 2.",
      options: [
        "[-7.38, 19.62]",
        "[-8.755, 20.995]",
        "Các đáp án khác đều sai.",
        "[1.2984, 10.9416]",
        "[5.445, 6.795]"
      ],
      answer: 3,
      explanation:
        "x̄₁ = 154.2 / 5 = 30.84; x̄₂ = 123.6 / 5 = 24.72 ⇒ x̄₁ − x̄₂ = 6.12.\nKTC 95%: 6.12 ± 4.8216 = [1.2984, 10.9416]."
    },
    {
      id: "hk241-q18",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 18,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 18 – Câu 22 • BẪY ĐỌC ĐỀ: z-test mẫu cặp biết σ_D",
      context: ctx5,
      table: tbl5,
      question: "Xác định phương pháp kiểm định phù hợp.",
      options: [
        "t-test cho bài toán so sánh kỳ vọng của hai tổng thể độc lập.",
        "t-test cho bài toán so sánh kỳ vọng của hai tổng thể không độc lập, mẫu cặp.",
        "Các đáp án còn lại đều sai.",
        "z-test cho bài toán so sánh kỳ vọng của hai tổng thể độc lập.",
        "z-test cho bài toán so sánh kỳ vọng của hai tổng thể không độc lập, mẫu cặp."
      ],
      answer: 4,
      explanation:
        "ĐỌC KỸ ĐỀ: Cùng 5 lập trình viên viết cả 2 ngôn ngữ ⇒ mẫu cặp đôi (không độc lập). Đề cho sẵn \"thời gian chênh lệch tuân theo phân phối chuẩn với độ lệch chuẩn là 1.4 phút\" (ĐÃ BIẾT σ_D) ⇒ dùng z-test mẫu cặp!"
    },
    {
      id: "hk241-q19",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 19,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 18 – Câu 22 • Độ lệch chuẩn của hiệu trung bình D̄",
      context: ctx5,
      table: tbl5,
      question:
        "Gọi thời gian chênh lệch trung bình (X − Y) của 5 lập trình viên là biến ngẫu nhiên D̄. Tính độ lệch chuẩn của D̄.",
      options: ["0.5437", "0.8951", "Các đáp án khác đều sai.", "1.0991", "0.6261"],
      answer: 4,
      explanation:
        "Vì σ_D = 1.4 và n = 5:\nSD(D̄) = σ_D / √n = 1.4 / √5 ≈ 0.6261."
    },
    {
      id: "hk241-q20",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 20,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 18 – Câu 22 • Giá trị thống kê kiểm định Z",
      context: ctx5,
      table: tbl5,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["-3.2509", "-2.9249", "-1.8969", "Các đáp án khác đều sai.", "-2.3319"],
      answer: 4,
      explanation:
        "Hiệu dᵢ = Xᵢ − Yᵢ: {0.0, −2.0, −1.3, −0.8, −3.2}.\nTrung bình mẫu: d̄ = −7.3 / 5 = −1.46.\nZ = d̄ / (σ_D / √5) = −1.46 / 0.6261 ≈ −2.3319."
    },
    {
      id: "hk241-q21",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 21,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 18 – Câu 22 • Miền bác bỏ kiểm định Z một phía trái",
      context: ctx5,
      table: tbl5,
      question: "Xác định miền bác bỏ của bài toán kiểm định.",
      options: [
        "(−∞, −2.132)",
        "Các đáp án còn lại đều sai.",
        "(−∞, −1.64)",
        "(1.86, ∞)",
        "(2.132, ∞)"
      ],
      answer: 2,
      explanation:
        "Kiểm định H₁: μ_D < 0 (ngôn ngữ 1 ít thời gian hơn ngôn ngữ 2) dùng z-test với α = 0.05 ⇒ −z(0.05) = −1.64 (hoặc −1.645).\nMiền bác bỏ: (−∞, −1.64). (Chú ý: −2.132 là bẫy của t(0.05; 4) nếu quên biết σ_D!)."
    },
    {
      id: "hk241-q22",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 22,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 18 – Câu 22 • KTC 95% cho trung bình chênh lệch μ_D",
      context: ctx5,
      table: tbl5,
      question:
        "Xác định khoảng tin cậy 95% cho trung bình chênh lệch thời gian viết hàm giữa hai ngôn ngữ.",
      options: [
        "(-3.1981, 0.2781)",
        "(-3.9249, 1.0049)",
        "(-2.6872, -0.2328)",
        "Các đáp án còn lại đều sai.",
        "(-2.3937, -0.5263)"
      ],
      answer: 2,
      explanation:
        "Với z(0.025) = 1.96 và SE = 0.6261:\nε = 1.96 × 0.6261 ≈ 1.2272.\nKTC 95%: −1.46 ± 1.2272 = (−2.6872, −0.2328)."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
