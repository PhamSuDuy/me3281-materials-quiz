window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "hk233";
  const EXAM_LABEL = "HK233 • Mã đề 2331";

  window.XSTK_DATA.exams.push({
    id: EXAM_ID,
    code: "2331",
    semester: "HK3 2023–2024 (22/08/2024)",
    title: "Đề thi Cuối kỳ HK233 — Mã đề 2331",
    durationMinutes: 70,
    totalQuestions: 22,
    highlights: "Lý thuyết ANOVA & Giả định Hồi quy, Phân phối đều U(0, 20) + CLT, Kiểm định tỷ lệ 1 mẫu, Hồi quy tuổi – thu nhập, t-test cặp đôi & ANOVA 3 thuật toán."
  });

  const ctx3 =
    "Một công ty thống kê thời gian đi trễ của 39 nhân viên. Giả sử thời gian đi trễ X của mỗi nhân viên là biến ngẫu nhiên có phân phối đều U(0, 20) (từ 0 đến 20 phút).";

  const ctx4 =
    "Phòng dịch vụ khách hàng của một công ty nghi ngờ rằng có ít hơn 76.2% khách hàng hài lòng với dịch vụ. Khảo sát 495 khách hàng ghi nhận 285 khách hàng hài lòng. Với mức ý nghĩa α = 0.1, dữ liệu có đủ khẳng định nghi ngờ trên đúng hay không?";

  const ctx5 =
    "Để nghiên cứu mối quan hệ tuyến tính giữa thu nhập y (triệu đồng/tháng) và độ tuổi x của nhân viên, thu thập số liệu từ n = 12 nhân viên:";
  const tbl5 = {
    headers: ["Đại lượng", "Tuổi (x)", "Thu nhập (y)"],
    rows: [
      ["Tổng quan trắc (Σxᵢ, Σyᵢ)", "237", "366.99"],
      ["Tổng bình phương (Σxᵢ², Σyᵢ²)", "4829", "11252.5301"],
      ["Tổng tích chéo (Σxᵢyᵢ)", "7299.23", "—"]
    ]
  };

  const ctx6 =
    "Một nhà khoa học máy tính nghiên cứu 2 ngôn ngữ thiết kế. 5 lập trình viên chuyên nghiệp viết cùng một hàm tiêu chuẩn bằng cả 2 ngôn ngữ, thời gian (phút) được ghi trong bảng dưới. Giả sử thời gian viết hàm của cả 2 ngôn ngữ tuân theo phân phối chuẩn (CHƯA BIẾT phương sai). Với mức ý nghĩa α = 0.05, dữ liệu có đủ khẳng định ngôn ngữ 1 cần ít thời gian hơn ngôn ngữ 2 không?";
  const tbl6 = {
    headers: ["Ngôn ngữ", "LTV 1", "LTV 2", "LTV 3", "LTV 4", "LTV 5"],
    rows: [
      ["Ngôn ngữ 1 (X)", "10.2", "10.9", "8.7", "11.6", "9.7"],
      ["Ngôn ngữ 2 (Y)", "18.8", "17.4", "14.5", "15.3", "16.5"]
    ]
  };

  const ctx7 =
    "Một bài báo khoa học so sánh tốc độ thực thi (giờ) của 3 thuật toán trên 15 dự án độc lập (mỗi thuật toán 5 dự án). Giả sử dữ liệu thỏa các giả định ANOVA một nhân tố với mức ý nghĩa α = 0.05:";
  const tbl7 = {
    headers: ["Nhóm", "Dự án 1", "Dự án 2", "Dự án 3", "Dự án 4", "Dự án 5"],
    rows: [
      ["Thuật toán 1", "1.5", "2.9", "2.9", "2.3", "5.4"],
      ["Thuật toán 2", "7.1", "8.5", "7.3", "4.8", "6.7"],
      ["Thuật toán 3", "5.4", "4.5", "5.9", "4.2", "4.1"]
    ]
  };

  const questions = [
    {
      id: "hk233-q01",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 1,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 1 • Lý thuyết mục tiêu của ANOVA một nhân tố",
      context:
        "Xét biến phụ thuộc liên tục Y là điểm thi cuối kỳ và biến phân loại X là mã đề thi gồm 3 nhóm (111, 222, 333). Áp dụng mô hình ANOVA một nhân tố.",
      question:
        "Phát biểu nào sau đây là đúng về mục tiêu chính khi thực thi mô hình ANOVA?\n(I) Tìm mã đề có điểm thi cao nhất.\n(II) Tìm nhân tố ảnh hưởng đến điểm thi cuối kỳ.\n(III) Đánh giá xem có sự khác biệt về điểm số trung bình giữa 3 mã đề hay không.\n(IV) Đánh giá xem mã đề thi có ảnh hưởng đến điểm số của sinh viên hay không.\n(V) So sánh điểm số trung bình giữa từng cặp mã đề.",
      options: [
        "(III) và (IV).",
        "Chỉ có (IV).",
        "Chỉ có (III).",
        "Tất cả phát biểu đều đúng.",
        "Các đáp án khác đều sai."
      ],
      answer: 0,
      explanation:
        "ANOVA một nhân tố chỉ kiểm định tổng quát H₀: μ₁ = μ₂ = μ₃ (có sự khác biệt trung bình giữa các nhóm hay không — tức nhân tố X có ảnh hưởng đến Y hay không) ⇒ (III) và (IV) đúng.\nViệc so sánh từng cặp (V) hay tìm nhóm cao nhất (I) thuộc bước so sánh bội sau ANOVA (như Fisher LSD)."
    },
    {
      id: "hk233-q02",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 2,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 2 • Lý thuyết giả định mô hình Hồi quy tuyến tính đơn",
      context: "Xét mô hình hồi quy tuyến tính đơn với n giá trị quan trắc: Yᵢ = a·xᵢ + b + εᵢ.",
      question:
        "Xét các phát biểu:\n(I) εᵢ ~ N(0, σ²).\n(II) Yᵢ ~ N(a·xᵢ + b, σ²).\n(III) E(Yᵢ | xᵢ) = a·xᵢ + b.\n(IV) Yᵢ độc lập với Yⱼ (i ≠ j).\n(V) Phương sai thành phần sai số ngẫu nhiên σ² là hằng số.\nPhát biểu nào đúng về các giả định của mô hình?",
      options: [
        "Các đáp án khác đều sai.",
        "Chỉ có (II).",
        "Tất cả các phát biểu đều đúng.",
        "(I) và (III).",
        "Chỉ có (I)."
      ],
      answer: 2,
      explanation:
        "Trong mô hình hồi quy tuyến tính cổ điển (LINE): các sai số εᵢ độc lập và phân phối N(0, σ²) với σ² không đổi. Khi cố định xᵢ, ta suy ra ngay Yᵢ ~ N(a·xᵢ + b, σ²), E(Yᵢ | xᵢ) = a·xᵢ + b và các Yᵢ độc lập nhau ⇒ cả 5 phát biểu đều đúng."
    },
    {
      id: "hk233-q03",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 3,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 3 – Câu 5 • Phân phối đều U(0, 20)",
      context: ctx3,
      question:
        "Thời gian đi trễ trung bình của 39 nhân viên được khảo sát là biến ngẫu nhiên X̄. Tính kỳ vọng E(X̄).",
      options: ["4", "10", "390", "15", "Các đáp án khác đều sai."],
      answer: 1,
      explanation:
        "Với X ~ U(a, b) = U(0, 20), kỳ vọng E(X) = (0 + 20) / 2 = 10.\nTính chất trung bình mẫu: E(X̄) = E(X) = 10."
    },
    {
      id: "hk233-q04",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 4,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 3 – Câu 5 • Phân vị mức 80% của U(0, 20)",
      context: ctx3,
      question: "Tìm ngưỡng giá trị t₀ (phút) mà 80% nhân viên đi trễ ít hơn t₀ phút.",
      options: ["3", "Các đáp án khác đều sai.", "1", "6", "16"],
      answer: 4,
      explanation:
        "Với X ~ U(0, 20), F(t₀) = t₀ / 20 = 0.80 ⇒ t₀ = 0.80 × 20 = 16 phút."
    },
    {
      id: "hk233-q05",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 5,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 3 – Câu 5 • Định lý Giới hạn Trung tâm trên U(0, 20)",
      context: ctx3,
      question:
        "Tính xác suất để thời gian đi trễ trung bình của 39 nhân viên này lớn hơn 10.2 phút.",
      options: ["0.0744", "0.6644", "0.5844", "0.4144", "Các đáp án khác đều sai."],
      answer: 3,
      explanation:
        "Với U(0, 20): μ = 10, σ² = (20 − 0)² / 12 = 400 / 12 ≈ 33.3333.\nVới n = 39, theo CLT: σ_X̄ = √((400/12) / 39) ≈ 0.9245.\nZ = (10.2 − 10) / 0.9245 ≈ 0.2163.\nP(X̄ > 10.2) = 1 − Φ(0.2163) ≈ 0.4144."
    },
    {
      id: "hk233-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Kiểm định tỷ lệ 1 mẫu (hài lòng KH)",
      context: ctx4,
      question: "Chọn cặp giả thuyết không và giả thuyết đối phù hợp cho bài toán trên.",
      options: [
        "H₀: p > 0.762, H₁: p ≤ 0.762.",
        "H₀: p = 0.762, H₁: p ≠ 0.762.",
        "H₀: p̂ ≥ 0.762, H₁: p̂ < 0.762.",
        "Các đáp án khác đều sai.",
        "H₀: p = 0.762, H₁: p < 0.762."
      ],
      answer: 4,
      explanation:
        "Nghi ngờ \"ít hơn 76.2%\" đặt ở giả thuyết đối H₁: p < 0.762, còn H₀: p = 0.762. (Tránh bẫy C dùng p̂ thay vì p)."
    },
    {
      id: "hk233-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • BẪY LÝ THUYẾT: Phân phối CHÍNH XÁC của p̂",
      context: ctx4,
      question: "Phân phối CHÍNH XÁC của tỷ lệ mẫu trong bài toán kiểm định trên là gì?",
      options: [
        "Phân phối chuẩn với trung bình là 0.576 và độ lệch chuẩn là 0.0222.",
        "Phân phối chuẩn với trung bình là 0.762 và độ lệch chuẩn là 0.0191.",
        "Phân phối chuẩn với trung bình là 0.762 và độ lệch chuẩn là 0.0222.",
        "Các câu còn lại đều sai.",
        "Phân phối nhị thức B(495, 0.762)."
      ],
      answer: 3,
      explanation:
        "BẪY QUEN THUỘC: Phân phối Chuẩn chỉ là xấp xỉ của p̂, còn Nhị thức B(495, 0.762) là phân phối của số khách hài lòng X chứ không phải tỷ lệ p̂ = X / 495 ⇒ Chọn \"Các câu còn lại đều sai.\""
    },
    {
      id: "hk233-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Thống kê kiểm định Z tỷ lệ",
      context: ctx4,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["-9.7301", "-10.8301", "Các đáp án khác đều sai.", "-7.7301", "-10.7301"],
      answer: 0,
      explanation:
        "p̂ = 285 / 495 ≈ 0.57576; p₀ = 0.762.\nSE₀ = √[0.762 × 0.238 / 495] ≈ 0.019141.\nZ = (0.57576 − 0.762) / 0.019141 ≈ −9.7301."
    },
    {
      id: "hk233-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Cỡ mẫu tối thiểu cho ước lượng tỷ lệ (90%)",
      context: ctx4,
      question:
        "Cần khảo sát tối thiểu bao nhiêu khách hàng để sai số ước lượng của khoảng tin cậy 90% cho tỷ lệ p không quá 0.01?",
      options: ["6724", "6721", "Các đáp án khác đều sai.", "6733", "6727"],
      answer: 0,
      explanation:
        "Với độ tin cậy 90%, quy ước bảng Z Bách Khoa dùng z(0.05) = 1.64 và cận an toàn p(1 − p) ≤ 0.25:\nn ≥ 0.25 × (1.64 / 0.01)² = 0.25 × 26896 = 6724."
    },
    {
      id: "hk233-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 10 – Câu 13 • Đường hồi quy Thu nhập theo Tuổi",
      context: ctx5,
      table: tbl5,
      question: "Tính hệ số góc β̂₁ và hệ số chặn β̂₀.",
      options: [
        "β̂₁ = 1.3452; β̂₀ = 24.6646",
        "β̂₁ = 0.3452; β̂₀ = 23.7646",
        "β̂₁ = 0.8452; β̂₀ = 23.5646",
        "β̂₁ = 0.6452; β̂₀ = 24.5646",
        "Các đáp án khác đều sai."
      ],
      answer: 1,
      explanation:
        "• Sₓₓ = 4829 − 237²/12 = 148.25.\n• Sₓᵧ = 7299.23 − (237×366.99)/12 = 51.1775.\n• β̂₁ = 51.1775 / 148.25 ≈ 0.34521.\n• x̄ = 237/12 = 19.75; ȳ = 366.99/12 = 30.5825.\n• β̂₀ = 30.5825 − 0.34521 × 19.75 ≈ 23.7646."
    },
    {
      id: "hk233-q11",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 11,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 10 – Câu 13 • Dự báo từ phương trình hồi quy",
      context: ctx5,
      table: tbl5,
      question:
        "Sử dụng mô hình này để ước lượng thu nhập trung bình (triệu đồng/tháng) của một nhân viên có độ tuổi là 35 tuổi.",
      options: ["35.847", "23.547", "18.597", "Các đáp án khác đều sai.", "20.247"],
      answer: 0,
      explanation:
        "Thay x = 35 vào đường hồi quy:\nŷ(35) = 23.76459 + 0.34521 × 35 ≈ 35.8470 triệu đồng/tháng."
    },
    {
      id: "hk233-q12",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 12,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 10 – Câu 13 • KTC hai phía 90% cho hệ số góc β₁",
      context: ctx5,
      table: tbl5,
      question: "Xây dựng khoảng tin cậy hai phía 90% cho hệ số góc β₁:",
      options: [
        "[-0.2437; 0.9441]",
        "Các đáp án khác đều sai.",
        "[0.1863; 0.5041]",
        "[-0.3537; 0.4141]",
        "[0.2063; 0.6141]"
      ],
      answer: 2,
      explanation:
        "• Sᵧᵧ = 11252.5301 − 366.99²/12 = 29.0584.\n• SSE = 29.0584 − 0.34521 × 51.1775 = 11.3914 ⇒ MSE = 11.3914 / 10 = 1.13914.\n• SE(β̂₁) = √(1.13914 / 148.25) ≈ 0.08766.\n• Với df = 10 và độ tin cậy 90%: t(0.05; 10) = 1.8125.\n• KTC 90%: 0.34521 ± 1.8125 × 0.08766 = [0.1863; 0.5041]."
    },
    {
      id: "hk233-q13",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 13,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 10 – Câu 13 • Hệ số xác định R²",
      context: ctx5,
      table: tbl5,
      question: "Tính hệ số xác định R².",
      options: ["0.608", "Các đáp án khác đều sai.", "0.31", "0.38", "0.33"],
      answer: 0,
      explanation:
        "R² = Sₓᵧ² / (Sₓₓ · Sᵧᵧ) = 51.1775² / (148.25 × 29.0584) ≈ 0.6080."
    },
    {
      id: "hk233-q14",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 14,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 14 – Câu 17 • Kiểm định mẫu cặp chưa biết σ",
      context: ctx6,
      table: tbl6,
      question: "Xác định phương pháp kiểm định phù hợp.",
      options: [
        "t-test vì so sánh kỳ vọng của hai tổng thể độc lập và không biết phương sai.",
        "z-test vì sử dụng định lý giới hạn trung tâm.",
        "z-test vì so sánh kỳ vọng của hai tổng thể độc lập và đã biết phương sai.",
        "t-test vì so sánh kỳ vọng của hai tổng thể không độc lập và không biết phương sai.",
        "Các đáp án còn lại đều sai."
      ],
      answer: 3,
      explanation:
        "Cùng 5 lập trình viên viết cả 2 ngôn ngữ ⇒ hai mẫu phụ thuộc (mẫu cặp đôi). Đề bài KHÔNG cho độ lệch chuẩn σ_D như đề HK241 ⇒ dùng t-test mẫu cặp (df = n − 1 = 4)."
    },
    {
      id: "hk233-q15",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 15,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 14 – Câu 17 • Thống kê T mẫu cặp đôi",
      context: ctx6,
      table: tbl6,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["-5.9828", "Các đáp án khác đều sai.", "-11.9278", "-7.9158", "-1.7168"],
      answer: 3,
      explanation:
        "Hiệu dᵢ = Xᵢ − Yᵢ: {−8.6, −6.5, −5.8, −3.7, −6.8}.\n• d̄ = −31.4 / 5 = −6.28.\n• s_d ≈ 1.7740 ⇒ SE = 1.7740 / √5 ≈ 0.7933.\n• T = −6.28 / 0.7933 ≈ −7.9158."
    },
    {
      id: "hk233-q16",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 16,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 14 – Câu 17 • Miền bác bỏ t-test một phía trái",
      context: ctx6,
      table: tbl6,
      question: "Xác định miền bác bỏ của bài toán kiểm định.",
      options: [
        "(−∞, −2.776)",
        "(−∞, −2.132)",
        "(1.86, ∞)",
        "(−∞, −1.86)",
        "Các đáp án còn lại đều sai."
      ],
      answer: 1,
      explanation:
        "Kiểm định H₁: μ_D < 0 với α = 0.05 và df = 5 − 1 = 4.\nTra bảng Student: t(0.05; 4) = 2.1318 ≈ 2.132.\nMiền bác bỏ: (−∞, −2.132)."
    },
    {
      id: "hk233-q17",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 17,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 14 – Câu 17 • KTC 95% cho hiệu trung bình mẫu cặp",
      context: ctx6,
      table: tbl6,
      question:
        "Xác định khoảng tin cậy 95% cho trung bình chênh lệch thời gian viết hàm giữa hai ngôn ngữ.",
      options: [
        "Các đáp án còn lại đều sai.",
        "(-8.7201, -3.8399)",
        "(-6.9507, -5.6093)",
        "(-8.4823, -4.0777)",
        "(-8.1095, -4.4505)"
      ],
      answer: 3,
      explanation:
        "Với độ tin cậy 95% và df = 4: t(0.025; 4) = 2.7764.\nε = 2.7764 × 0.7933 ≈ 2.2023.\nKTC 95%: −6.28 ± 2.2023 = (−8.4823, −4.0777)."
    },
    {
      id: "hk233-q18",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 18,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 18 – Câu 22 • Biến thiên giữa các nhóm SSB",
      context: ctx7,
      table: tbl7,
      question: "Tính độ biến thiên giữa các nhóm (tổng bình phương SSB) cho dữ liệu này.",
      options: ["18.236", "Các đáp án khác đều sai.", "308.6829", "55.92", "37.684"],
      answer: 4,
      explanation:
        "ĐỌC KỸ ĐỀ: Câu này hỏi biến thiên GIỮA các nhóm (SSB), không phải toàn phần SST!\nT₁ = 15.0, T₂ = 34.4, T₃ = 24.1 ⇒ T = 73.5, N = 15.\nSSB = (15.0² + 34.4² + 24.1²)/5 − 73.5²/15 = 397.834 − 360.15 = 37.684."
    },
    {
      id: "hk233-q19",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 19,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 18 – Câu 22 • Thống kê F",
      context: ctx7,
      table: tbl7,
      question: "Tính giá trị kiểm định thống kê F cho bài toán kiểm định.",
      options: ["14.3985", "16.3984", "10.3987", "Các đáp án khác đều sai.", "12.3988"],
      answer: 4,
      explanation:
        "• ΣΣyᵢⱼ² = 416.07 ⇒ SST = 416.07 − 360.15 = 55.92.\n• SSE = 55.92 − 37.684 = 18.236 ⇒ MSE = 18.236 / 12 = 1.51967.\n• MSB = 37.684 / 2 = 18.842.\n• F = 18.842 / 1.51967 ≈ 12.3988."
    },
    {
      id: "hk233-q20",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 20,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 18 – Câu 22 • Miền bác bỏ kiểm định F",
      context: ctx7,
      table: tbl7,
      question: "Tìm miền bác bỏ cho bài toán kiểm định ANOVA (α = 0.05).",
      options: [
        "[3.89, +∞)",
        "(−∞, 3.89]",
        "Các đáp án khác đều sai.",
        "[5.1, +∞)",
        "[2.53, +∞)"
      ],
      answer: 0,
      explanation:
        "Kiểm định ANOVA luôn là kiểm định đuôi PHẢI với dfB = k − 1 = 2 và dfE = N − k = 12.\nTra bảng Fisher: f(0.05; 2, 12) = 3.8853 ≈ 3.89.\nMiền bác bỏ: [3.89, +∞)."
    },
    {
      id: "hk233-q21",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 21,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 18 – Câu 22 • Tính Fisher LSD",
      context: ctx7,
      table: tbl7,
      question: "Tính giá trị LSD cho bài toán so sánh bội.",
      options: ["1.6989", "2.144", "1.889", "Các đáp án khác đều sai.", "2.314"],
      answer: 0,
      explanation:
        "Với α = 0.05 và dfE = 12: t(0.025; 12) = 2.1788.\nLSD = 2.1788 × √[1.51967 × (1/5 + 1/5)] = 2.1788 × √0.60787 ≈ 1.6989."
    },
    {
      id: "hk233-q22",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 22,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 18 – Câu 22 • KTC 95% hiệu trung bình Thuật toán 1 − Thuật toán 2",
      context: ctx7,
      table: tbl7,
      question:
        "Xác định khoảng tin cậy 95% cho chênh lệch trung bình thời gian thực thi giữa thuật toán 1 và thuật toán 2.",
      options: [
        "[-3.5793, -0.1815]",
        "Các đáp án khác đều sai.",
        "[-6.9123, -3.5145]",
        "[-7.4678, -4.07]",
        "[-5.5789, -2.1811]"
      ],
      answer: 4,
      explanation:
        "x̄₁ = 15.0 / 5 = 3.00; x̄₂ = 34.4 / 5 = 6.88 ⇒ x̄₁ − x̄₂ = −3.88.\nKTC 95%: −3.88 ± 1.6989 = [−5.5789, −2.1811]."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
