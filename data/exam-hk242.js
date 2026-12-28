window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "hk242";
  const EXAM_LABEL = "HK242 • Mã đề 2425";

  window.XSTK_DATA.exams.push({
    id: EXAM_ID,
    code: "2425",
    semester: "HK2 2024–2025 (15/05/2025)",
    title: "Đề thi Cuối kỳ HK242 — Mã đề 2425",
    durationMinutes: 70,
    totalQuestions: 22,
    highlights: "Hàm CDF từng mảnh x²/100, Kiểm định tỷ lệ 1 mẫu & bẫy phân phối CHÍNH XÁC p̂, t-test cặp đôi (mỡ máu), ANOVA protein & Hồi quy độ võng mặt đường."
  });

  const ctx1 =
    "Giả sử thời gian tự học trong ngày của sinh viên (giờ) là biến ngẫu nhiên X có hàm phân phối xác suất (CDF): F(x) = 0 khi x < 0; F(x) = x² / 100 khi 0 ≤ x < 10; F(x) = 1 khi x ≥ 10.";

  const ctx2 =
    "Trong một hệ thống các trường tiểu học ở thành phố A, ghi nhận 25% tổng số học sinh đến từ gia đình có một con. Khi khảo sát trong các trường chuyên, có 90 trong tổng số 349 học sinh là con một. Với mức ý nghĩa α = 0.01, dữ liệu có đủ cơ sở kết luận tỷ lệ học sinh là con một ở các trường chuyên lớn hơn tỷ lệ toàn hệ thống không?";

  const ctx3 =
    "Nhóm tình nguyện viên gồm 8 người trưởng thành (35–50 tuổi) tham gia chương trình tập thể dục và ăn kiêng ít chất béo trong 3 tháng nhằm giảm hàm lượng mỡ trong máu (mg/dL). Dữ liệu trước và sau chương trình được ghi trong bảng sau. Giả sử hàm lượng mỡ máu tuân theo phân phối chuẩn. Kiểm định hiệu quả chương trình với mức ý nghĩa α = 0.01.";
  const tbl3 = {
    headers: ["Thời điểm", "Người 1", "Người 2", "Người 3", "Người 4", "Người 5", "Người 6", "Người 7", "Người 8"],
    rows: [
      ["Trước", "162.9", "160.6", "165.4", "167.9", "155.5", "159.3", "167.6", "162.4"],
      ["Sau", "127.8", "133.5", "133.6", "124.0", "131.7", "133.8", "131.1", "134.4"]
    ]
  };

  const ctx4 =
    "Một nghiên cứu so sánh hàm lượng protein trung bình (%/g) của 3 nhãn hiệu thịt đóng hộp. 12 hộp thịt được chọn ngẫu nhiên (mỗi nhãn hiệu 4 hộp) với kết quả như bảng dưới. Xét mô hình ANOVA một nhân tố với mức ý nghĩa α = 0.05.";
  const tbl4 = {
    headers: ["Nhãn hiệu", "Hộp 1", "Hộp 2", "Hộp 3", "Hộp 4"],
    rows: [
      ["Nhãn hiệu 1", "48.0", "47.8", "33.9", "45.0"],
      ["Nhãn hiệu 2", "28.1", "25.4", "22.2", "25.4"],
      ["Nhãn hiệu 3", "33.4", "39.1", "32.5", "35.7"]
    ]
  };

  const ctx5 =
    "Mô hình hồi quy tuyến tính đơn nghiên cứu mối quan hệ giữa nhiệt độ mặt đường x (°F) và độ võng mặt đường y. Kết quả tính toán thực nghiệm từ n = 17 quan trắc: Σxᵢ = 727, Σyᵢ = 93.772, Σxᵢ² = 42737, Σyᵢ² = 802.2544 và Σxᵢyᵢ = 5631.132.";

  const questions = [
    {
      id: "hk242-q01",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 1,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 5 • Biến ngẫu nhiên liên tục từ CDF",
      context: ctx1,
      question: "Tìm giá trị trung vị của X.",
      options: ["7.8721", "7.0711", "7.1721", "Các đáp án khác đều sai.", "6.3721"],
      answer: 1,
      explanation:
        "Trung vị m ∈ [0, 10] thỏa F(m) = 0.5 ⇔ m² / 100 = 0.5 ⇔ m² = 50 ⇒ m = √50 ≈ 7.0711."
    },
    {
      id: "hk242-q02",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 2,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 5 • Xác suất có điều kiện",
      context: ctx1,
      question: "Tính P(X < 3.8 | X > 2.2).",
      options: ["0.6019", "0.1009", "Các đáp án khác đều sai.", "0.2019", "0.5019"],
      answer: 1,
      explanation:
        "P(X < 3.8 | X > 2.2) = P(2.2 < X < 3.8) / P(X > 2.2) = [F(3.8) − F(2.2)] / [1 − F(2.2)].\n• F(3.8) = 3.8² / 100 = 0.1444; F(2.2) = 2.2² / 100 = 0.0484.\n⇒ (0.1444 − 0.0484) / (1 − 0.0484) = 0.0960 / 0.9516 ≈ 0.1009."
    },
    {
      id: "hk242-q03",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 3,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 5 • Phương sai hàm tuyến tính V(aX + b)",
      context: ctx1,
      question: "Tính phương sai V(2X − 1).",
      options: ["22.6232", "22.3232", "21.8232", "22.2222", "Các đáp án khác đều sai."],
      answer: 3,
      explanation:
        "Mật độ xác suất trên [0, 10]: f(x) = F'(x) = x / 50.\n• E(X) = ∫₀¹⁰ (x² / 50) dx = 1000 / 150 = 20 / 3.\n• E(X²) = ∫₀¹⁰ (x³ / 50) dx = 10000 / 200 = 50.\n• V(X) = 50 − (20/3)² = 50 / 9.\n⇒ V(2X − 1) = 4·V(X) = 200 / 9 ≈ 22.2222."
    },
    {
      id: "hk242-q04",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 4,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 5 • Kết hợp CDF và Nhị thức",
      context: ctx1,
      question:
        "Giả sử thời gian tự học của sinh viên độc lập với nhau. Khảo sát 6 sinh viên, tính xác suất để có từ 1 đến 3 sinh viên có thời gian tự học lớn hơn 2.2 giờ.",
      options: ["0.903", "0.002", "0.403", "0.703", "Các đáp án khác đều sai."],
      answer: 1,
      explanation:
        "Xác suất mỗi sinh viên tự học > 2.2 giờ là p = 1 − F(2.2) = 1 − 0.0484 = 0.9516.\nSố sinh viên đạt điều kiện K ~ B(6, 0.9516).\nP(1 ≤ K ≤ 3) = P(K = 1) + P(K = 2) + P(K = 3)\n= 6·p·(1−p)⁵ + 15·p²·(1−p)⁴ + 20·p³·(1−p)³ ≈ 0.000002 + 0.000075 + 0.001955 ≈ 0.0020."
    },
    {
      id: "hk242-q05",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 5,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 5 • Định lý Giới hạn Trung tâm (n = 35)",
      context: ctx1,
      question:
        "Khảo sát 35 sinh viên độc lập, tính xác suất để thời gian tự học trung bình của 35 sinh viên này lớn hơn 7 giờ.",
      options: ["Các đáp án khác đều sai.", "0.0024", "0.2014", "0.9024", "0.4024"],
      answer: 2,
      explanation:
        "Với μ = 20/3 ≈ 6.6667, σ² = 50/9 và n = 35, theo CLT:\nσ_X̄ = √((50/9) / 35) = √(10 / 63) ≈ 0.39841.\nZ = (7 − 20/3) / 0.39841 = (1/3) / 0.39841 ≈ 0.8367.\nP(X̄ > 7) = 1 − Φ(0.8367) ≈ 0.2014."
    },
    {
      id: "hk242-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Kiểm định tỷ lệ 1 mẫu",
      context: ctx2,
      question: "Chọn cặp giả thuyết không và giả thuyết đối phù hợp cho bài toán trên.",
      options: [
        "H₀: p̂ ≤ 0.25, H₁: p̂ > 0.25.",
        "H₀: p = 0.25, H₁: p > 0.25.",
        "Các đáp án còn lại đều sai.",
        "H₀: p < 0.25, H₁: p ≥ 0.25.",
        "H₀: p > 0.25, H₁: p ≤ 0.25."
      ],
      answer: 1,
      explanation:
        "Giả thuyết luôn phát biểu cho tham số tổng thể p (KHÔNG dùng thống kê mẫu p̂ như phương án A!). Cần kiểm định \"lớn hơn 25%\" ⇒ H₀: p = 0.25, H₁: p > 0.25."
    },
    {
      id: "hk242-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • BẪY LÝ THUYẾT: Phân phối CHÍNH XÁC của p̂",
      context: ctx2,
      question: "Phân phối CHÍNH XÁC của tỷ lệ mẫu p̂ trong bài toán kiểm định trên là gì?",
      options: [
        "Phân phối chuẩn với trung bình là 0.25 và độ lệch chuẩn là 0.0234.",
        "Phân phối chuẩn với trung bình là 0.25 và độ lệch chuẩn là 0.0232.",
        "Phân phối chuẩn với trung bình là 0.258 và độ lệch chuẩn là 0.0234.",
        "Phân phối nhị thức B(349, 0.25).",
        "Các câu còn lại đều sai."
      ],
      answer: 4,
      explanation:
        "BẪY KINH ĐIỂN MT2013:\n• Phân phối Chuẩn chỉ là phân phối XẤP XỈ của p̂ (nhờ CLT), không phải phân phối chính xác.\n• Phân phối Nhị thức B(349, 0.25) là phân phối chính xác của SỐ LƯỢNG X, chứ KHÔNG phải tỷ lệ mẫu p̂ = X / 349 (nhận giá trị 0, 1/349, ..., 1).\n⇒ Chọn \"Các câu còn lại đều sai.\""
    },
    {
      id: "hk242-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Thống kê Z kiểm định tỷ lệ",
      context: ctx2,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["0.5214", "Các đáp án khác đều sai.", "0.6201", "0.0493", "0.34"],
      answer: 4,
      explanation:
        "Tỷ lệ mẫu: p̂ = 90 / 349 ≈ 0.25788.\nDưới H₀: p₀ = 0.25 ⇒ SE₀ = √[0.25 × 0.75 / 349] ≈ 0.023179.\nZ = (0.25788 − 0.25) / 0.023179 ≈ 0.3400."
    },
    {
      id: "hk242-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 6 – Câu 9 • Cỡ mẫu tối thiểu cho ước lượng tỷ lệ",
      context: ctx2,
      question:
        "Cần khảo sát tối thiểu bao nhiêu học sinh để sai số ước lượng của khoảng tin cậy 99% cho tỷ lệ p không quá 0.05?",
      options: ["690", "Các đáp án khác đều sai.", "80", "695", "666"],
      answer: 4,
      explanation:
        "Dùng cận an toàn p(1 − p) ≤ 0.25 và giá trị bảng Z Bách Khoa z(0.005) = 2.58 cho độ tin cậy 99%:\nn ≥ 0.25 × (z / ε)² = 0.25 × (2.58 / 0.05)² = 0.25 × 2662.56 = 665.64 ⇒ n = 666."
    },
    {
      id: "hk242-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 10 – Câu 13 • Nhận diện kiểm định mẫu cặp đôi",
      context: ctx3,
      table: tbl3,
      question: "Xác định phương pháp kiểm định phù hợp.",
      options: [
        "z-test cho bài toán so sánh kỳ vọng của hai tổng thể độc lập.",
        "Các đáp án còn lại đều sai.",
        "t-test cho bài toán so sánh kỳ vọng của hai tổng thể không độc lập, mẫu cặp.",
        "z-test cho bài toán so sánh kỳ vọng của hai tổng thể không độc lập, mẫu cặp.",
        "t-test cho bài toán so sánh kỳ vọng của hai tổng thể độc lập."
      ],
      answer: 2,
      explanation:
        "Đo cùng 8 người Trước và Sau chương trình ⇒ hai mẫu phụ thuộc (mẫu cặp đôi), cỡ mẫu nhỏ (n = 8) và chưa biết phương sai hiệu σ_D ⇒ dùng t-test mẫu cặp."
    },
    {
      id: "hk242-q11",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 11,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 10 – Câu 13 • Thống kê t cho mẫu cặp đôi",
      context: ctx3,
      table: tbl3,
      question: "Tính giá trị kiểm định thống kê cho bài toán trên.",
      options: ["Các đáp án khác đều sai.", "17.1256", "13.1886", "25.8516", "3.0536"],
      answer: 2,
      explanation:
        "Tính dᵢ = Trướcᵢ − Sauᵢ cho 8 người: {35.1, 27.1, 31.8, 43.9, 23.8, 25.5, 36.5, 28.0}.\n• d̄ = 251.7 / 8 = 31.4625.\n• s_d ≈ 6.7479.\n• T = d̄ / (s_d / √8) = 31.4625 / 2.3857 ≈ 13.1886."
    },
    {
      id: "hk242-q12",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 12,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 10 – Câu 13 • Kết luận kiểm định (α = 0.01)",
      context: ctx3,
      table: tbl3,
      question:
        "Chọn tất cả kết luận phù hợp cho bài toán kiểm định:\n(I) Chương trình tập luyện và ăn kiêng trên là hiệu quả.\n(II) Chương trình tập luyện và ăn kiêng trên là không hiệu quả.\n(III) Chưa đủ chứng cứ để khẳng định chương trình hiệu quả.\n(IV) Trung bình hàm lượng mỡ trong máu (mg/dL) giảm sau khi thực hiện chương trình.\n(V) Trung bình hàm lượng mỡ trong máu không khác biệt sau chương trình.",
      options: [
        "Chỉ có (III).",
        "Chỉ có (IV).",
        "Chỉ có (I) và (IV).",
        "Chỉ có (I).",
        "Các đáp án còn lại đều sai."
      ],
      answer: 2,
      explanation:
        "Kiểm định H₁: μ_D > 0 (Trước > Sau, tức mỡ máu giảm) với α = 0.01, df = 7 ⇒ t(0.01; 7) = 2.998.\nVì T = 13.1886 > 2.998 ⇒ bác bỏ H₀.\nKết luận: chương trình hiệu quả (I) và trung bình mỡ máu giảm sau chương trình (IV)."
    },
    {
      id: "hk242-q13",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 13,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 10 – Câu 13 • KTC 99% cho hiệu trung bình mẫu cặp",
      context: ctx3,
      table: tbl3,
      question:
        "Xác định khoảng tin cậy 99% cho chênh lệch giữa trung bình hàm lượng mỡ trong máu (mg/dL) trước và sau khi thực hiện chương trình.",
      options: [
        "(16.0196, 46.9054)",
        "Các đáp án còn lại đều sai.",
        "(23.1129, 39.8121)",
        "(25.3077, 37.6173)",
        "(-1.6969, 64.6219)"
      ],
      answer: 2,
      explanation:
        "Với độ tin cậy 99% (α/2 = 0.005) và df = 7: t(0.005; 7) = 3.4995.\nε = 3.4995 × (6.7479 / √8) = 3.4995 × 2.3857 ≈ 8.3496.\nKTC 99%: 31.4625 ± 8.3496 = (23.1129, 39.8121)."
    },
    {
      id: "hk242-q14",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 14,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • ANOVA 3 nhãn hiệu thịt đóng hộp",
      context: ctx4,
      table: tbl4,
      question: "Tính biến thiên toàn phần (tổng bình phương SST) cho dữ liệu này.",
      options: ["176.4825", "Các đáp án khác đều sai.", "784.9092", "854.9092", "678.4267"],
      answer: 3,
      explanation:
        "Tổng nhóm: T₁ = 174.7, T₂ = 101.1, T₃ = 140.7 ⇒ T = 416.5, N = 12.\nΣΣyᵢⱼ² = 15310.93.\nSST = 15310.93 − 416.5² / 12 = 15310.93 − 14456.0208 = 854.9092."
    },
    {
      id: "hk242-q15",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 15,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • Thống kê F",
      context: ctx4,
      table: tbl4,
      question: "Tính giá trị kiểm định thống kê F cho bài toán kiểm định.",
      options: ["13.2987", "19.2984", "23.2982", "17.2987", "Các đáp án khác đều sai."],
      answer: 3,
      explanation:
        "• SSB = (174.7² + 101.1² + 140.7²)/4 − 416.5²/12 = 678.4267 ⇒ MSB = 678.4267 / 2 = 339.2133.\n• SSE = 854.9092 − 678.4267 = 176.4825 ⇒ MSE = 176.4825 / 9 = 19.6092.\n• F = 339.2133 / 19.6092 ≈ 17.2987."
    },
    {
      id: "hk242-q16",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 16,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 14 – Câu 17 • Tính Fisher LSD",
      context: ctx4,
      table: tbl4,
      question:
        "Ước tính giá trị chênh lệch nhỏ nhất có ý nghĩa (LSD) của phương pháp so sánh bội Fisher.",
      options: ["7.0828", "6.5379", "8.7579", "Các đáp án khác đều sai.", "6.3979"],
      answer: 0,
      explanation:
        "Với α = 0.05 và dfE = 9: t(0.025; 9) = 2.2622.\nLSD = 2.2622 × √[19.6092 × (1/4 + 1/4)] = 2.2622 × √9.8046 ≈ 7.0828."
    },
    {
      id: "hk242-q17",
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
        "Các đáp án khác đều sai.",
        "[-9.93, 46.73]",
        "[-2.72, 39.52]",
        "[11.3172, 25.4828]",
        "[-2.365, 39.165]"
      ],
      answer: 3,
      explanation:
        "x̄₁ = 174.7 / 4 = 43.675; x̄₂ = 101.1 / 4 = 25.275 ⇒ x̄₁ − x̄₂ = 18.40.\nKTC 95%: 18.40 ± 7.0828 = [11.3172, 25.4828]."
    },
    {
      id: "hk242-q18",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 18,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 18 – Câu 22 • Hệ số tương quan r (mặt đường)",
      context: ctx5,
      question: "Tính hệ số tương quan mẫu r cho dữ liệu này.",
      options: ["0.6133", "Các đáp án khác đều sai.", "0.4637", "0.8897", "0.8742"],
      answer: 3,
      explanation:
        "• Sₓₓ = 42737 − 727²/17 = 11647.0588.\n• Sᵧᵧ = 802.2544 − 93.772²/17 = 285.0081.\n• Sₓᵧ = 5631.132 − (727×93.772)/17 = 1621.000.\n• r = Sₓᵧ / √(Sₓₓ · Sᵧᵧ) = 1621 / √(11647.0588 × 285.0081) ≈ 0.8897."
    },
    {
      id: "hk242-q19",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 19,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 18 – Câu 22 • Diễn giải hệ số góc β̂₁",
      context: ctx5,
      question: "Nếu nhiệt độ mặt đường tăng 1 °F thì độ võng của mặt đường được kỳ vọng sẽ:",
      options: [
        "giảm khoảng 0.4359 đơn vị",
        "Các đáp án khác đều sai.",
        "tăng khoảng 0.4359 đơn vị",
        "giảm khoảng 0.1392 đơn vị",
        "tăng khoảng 0.1392 đơn vị"
      ],
      answer: 4,
      explanation:
        "Hệ số góc: β̂₁ = Sₓᵧ / Sₓₓ = 1621 / 11647.0588 ≈ +0.139177.\nVì β̂₁ > 0 nên khi x tăng 1 °F, y được kỳ vọng tăng khoảng 0.1392 đơn vị."
    },
    {
      id: "hk242-q20",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 20,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 18 – Câu 22 • Phương sai mẫu sai số MSE",
      context: ctx5,
      question: "Tính phương sai mẫu cho sai số ngẫu nhiên (MSE) của mô hình hồi quy.",
      options: ["3.7031", "Các đáp án khác đều sai.", "4.2956", "3.9602", "3.5656"],
      answer: 3,
      explanation:
        "• SSE = Sᵧᵧ − β̂₁·Sₓᵧ = 285.0081 − 0.139177 × 1621 = 59.4026.\n• Phương sai mẫu của sai số: MSE = SSE / (n − 2) = 59.4026 / 15 ≈ 3.9602."
    },
    {
      id: "hk242-q21",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 21,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 18 – Câu 22 • KTC 90% cho hệ số góc β₁",
      context: ctx5,
      question: "Tìm khoảng tin cậy với độ tin cậy 90% cho hệ số góc β₁ của mô hình hồi quy.",
      options: [
        "[0.9032, -0.6249]",
        "[0.1069, 0.1715]",
        "Các đáp án khác đều sai.",
        "[0.1089, 0.1694]",
        "[0.1145, 0.1639]"
      ],
      answer: 1,
      explanation:
        "• SE(β̂₁) = √(MSE / Sₓₓ) = √(3.9602 / 11647.0588) ≈ 0.01844.\n• Với độ tin cậy 90% và df = 15: t(0.05; 15) = 1.7531.\n• KTC 90%: 0.13918 ± 1.7531 × 0.01844 = [0.1069, 0.1715]."
    },
    {
      id: "hk242-q22",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 22,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 18 – Câu 22 • Thành phần sai số (phần dư)",
      context: ctx5,
      question:
        "Từ đường thẳng hồi quy, hãy ước lượng thành phần sai số (phần dư) cho giá trị quan trắc y = 6.08 tại x = 41.",
      options: ["0.4394", "0.8096", "0.6803", "0.5635", "Các đáp án khác đều sai."],
      answer: 1,
      explanation:
        "• x̄ = 727 / 17 ≈ 42.7647; ȳ = 93.772 / 17 ≈ 5.5160.\n• β̂₀ = 5.5160 − 0.139177 × 42.7647 ≈ −0.43586.\n• Tại x = 41: ŷ = −0.43586 + 0.139177 × 41 ≈ 5.2704.\n• Phần dư: e = y − ŷ = 6.08 − 5.2704 ≈ 0.8096."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
