window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "hk243";
  const EXAM_LABEL = "HK243 • Mã đề 1115";

  window.XSTK_DATA.exams.push({
    id: EXAM_ID,
    code: "1115",
    semester: "HK3 2024–2025 (21/08/2025)",
    title: "Đề thi Cuối kỳ HK243 — Mã đề 1115",
    durationMinutes: 70,
    totalQuestions: 22,
    highlights: "Hàm CDF Logistic, Nhị thức, CLT, Poisson, t-test tụ điện (n = 3), t-test 2 mẫu phương sai bằng nhau, Bảng ANOVA khuyết & Hồi quy y sinh."
  });

  const ctx1 =
    "Trong một phòng thí nghiệm điện tử, các kỹ sư đo mức độ tiếng ồn X (đơn vị: decibel, có thể nhận giá trị âm) của một thiết bị có hàm phân phối tích lũy (CDF) dạng Logistic: F(x) = 1 / (1 + e^(-(x − 1)/10)), với mọi x ∈ ℝ. (Biết phân phối Logistic(μ, s) có kỳ vọng E(X) = μ và phương sai V(X) = s²·π² / 3).";

  const ctx2 =
    "Một nhóm kỹ sư thử nghiệm một loại vật liệu tụ điện mới, được cho là có điện áp đánh thủng trung bình là 1250 V. Một mẫu ngẫu nhiên gồm 3 tụ điện có điện áp đánh thủng (V) là: 1218, 1258, 1294. Giả sử điện áp đánh thủng tuân theo phân phối chuẩn. Kiểm định tuyên bố của nhà sản xuất với mức ý nghĩa α = 0.05.";

  const ctx3 =
    "Thử nghiệm hiệu quả hạ huyết áp của hai phương pháp điều trị: Nhóm 1 (n₁ = 15) có mức giảm trung bình x̄₁ = 18 mmHg, độ lệch chuẩn mẫu s₁ = 7.2 mmHg; Nhóm 2 (n₂ = 10) có mức giảm trung bình x̄₂ = 16 mmHg, độ lệch chuẩn mẫu s₂ = 7.4 mmHg. Giả sử mức giảm huyết áp của hai phương pháp phân phối chuẩn, độc lập và có phương sai bằng nhau. Kiểm định xem Phương pháp 1 có độ giảm trung bình cao hơn Phương pháp 2 không ở mức ý nghĩa α = 0.01.";

  const ctx4 =
    "Một nghiên cứu so sánh nồng độ nitơ trung bình (%/L) trong nước bề mặt thu thập từ 3 con sông khác nhau (cùng số lượng mẫu từ mỗi con sông). Áp dụng ANOVA một nhân tố với mức ý nghĩa α = 0.05, thu được bảng ANOVA khuyết sau:";
  const tbl4 = {
    headers: ["Nguồn", "Bậc tự do (df)", "Tổng bình phương (SS)", "Trung bình BP (MS)", "F"],
    rows: [
      ["Nghiệm thức", "?", "?", "43.44", "?"],
      ["Sai số", "?", "32.25", "?", ""],
      ["Tổng", "11", "?", "", ""]
    ]
  };

  const ctx5 =
    "Nhóm nghiên cứu y sinh sử dụng hồi quy tuyến tính đơn phân tích mối quan hệ giữa liều lượng thuốc x (mg) và mức hoạt động enzyme y ở bệnh nhân. Số liệu tổng hợp từ n = 18 bệnh nhân: Σxᵢ = 1098, Σyᵢ = 2045.68, Σxᵢ² = 74378, Σyᵢ² = 246990.4218 và Σxᵢyᵢ = 135108.48.";

  const questions = [
    {
      id: "hk243-q01",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 1,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Hàm phân phối tích lũy Logistic",
      context: ctx1,
      question: "Tìm trung vị của mức độ tiếng ồn X.",
      options: ["7", "Đáp án khác.", "6", "1", "11"],
      answer: 3,
      explanation:
        "Trung vị m thỏa F(m) = 0.5 ⇔ 1 / (1 + e^(−(m − 1)/10)) = 0.5 ⇔ e^(−(m − 1)/10) = 1 ⇔ −(m − 1)/10 = 0 ⇒ m = 1."
    },
    {
      id: "hk243-q02",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 2,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Xác suất có điều kiện từ CDF",
      context: ctx1,
      question:
        "Biết rằng mức độ của một tiếng ồn lớn hơn 9, hãy tính xác suất có điều kiện để nó lớn hơn 11.",
      options: ["Đáp án khác.", "0.9685", "0.5685", "0.3685", "0.8675"],
      answer: 4,
      explanation:
        "P(X > 11 | X > 9) = P(X > 11) / P(X > 9) = [1 − F(11)] / [1 − F(9)].\nTa có 1 − F(x) = e^(−(x−1)/10) / (1 + e^(−(x−1)/10)) = 1 / (1 + e^((x−1)/10)).\n• 1 − F(11) = 1 / (1 + e^1) ≈ 0.268941.\n• 1 − F(9) = 1 / (1 + e^0.8) ≈ 0.310026.\n⇒ P(X > 11 | X > 9) = 0.268941 / 0.310026 ≈ 0.8675."
    },
    {
      id: "hk243-q03",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 3,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Phương sai phân phối Logistic",
      context: ctx1,
      question: "Tính phương sai của mức độ tiếng ồn X.",
      options: ["329.0878", "328.9868", "329.2878", "329.1878", "Đáp án khác."],
      answer: 1,
      explanation:
        "X tuân theo phân phối Logistic(μ = 1, s = 10).\nPhương sai: V(X) = s² · π² / 3 = 100 × π² / 3 ≈ 328.9868."
    },
    {
      id: "hk243-q04",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 4,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Kết hợp CDF & Nhị thức",
      context: ctx1,
      question:
        "Kết quả một phép đo được coi là \"chấp nhận được\" nếu mức độ tiếng ồn nhỏ hơn 9. Thực hiện 5 phép đo độc lập, tính xác suất có đúng 1 phép đo chấp nhận được.",
      options: ["0.6329", "0.3329", "0.0319", "0.1329", "Đáp án khác."],
      answer: 2,
      explanation:
        "Xác suất một phép đo chấp nhận được: p = P(X < 9) = F(9) = 1 / (1 + e^(−0.8)) ≈ 0.689974.\nSố phép đo chấp nhận được Y ~ B(5, p).\nP(Y = 1) = C(5, 1)·p¹·(1 − p)⁴ = 5 × 0.689974 × (0.310026)⁴ ≈ 0.0319."
    },
    {
      id: "hk243-q05",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 5,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Định lý Giới hạn Trung tâm (n = 85)",
      context: ctx1,
      question:
        "Thực hiện 85 phép đo độc lập về mức độ tiếng ồn của thiết bị. Tính xác suất mức độ tiếng ồn trung bình của 85 phép đo này vượt quá 5 decibel.",
      options: ["0.322", "0.021", "0.122", "0.422", "Đáp án khác."],
      answer: 1,
      explanation:
        "Với μ = 1, σ² = 328.9868 và n = 85, theo CLT: X̄ ~ N(1, 328.9868 / 85).\nĐộ lệch chuẩn của X̄: σ_X̄ = √(328.9868 / 85) ≈ 1.96734.\nZ = (5 − 1) / 1.96734 ≈ 2.0332.\nP(X̄ > 5) = 1 − Φ(2.0332) ≈ 0.0210."
    },
    {
      id: "hk243-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Phân phối Poisson",
      context: ctx1,
      question:
        "Giả sử các tiếng ồn lớn đột biến (> 40 dB) xảy ra theo phân phối Poisson với tần suất trung bình 4 lần/giờ. Xác suất không có tiếng ồn lớn đột biến nào xảy ra trong 15 phút là bao nhiêu?",
      options: ["0.2689", "0.3679", "0.7689", "0.0689", "Đáp án khác."],
      answer: 1,
      explanation:
        "15 phút = 0.25 giờ ⇒ trung bình trong 15 phút là λt = 4 × 0.25 = 1.\nP(N = 0) = e^(−1) · 1⁰ / 0! = e^(−1) ≈ 0.3679."
    },
    {
      id: "hk243-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Kiểm định trung bình 1 mẫu (tụ điện)",
      context: ctx2,
      question: "Xác định giả thuyết không và giả thuyết đối.",
      options: [
        "Đáp án khác.",
        "H₀: μ > 1250, H₁: μ ≤ 1250.",
        "H₀: μ = 1250, H₁: μ < 1250.",
        "H₀: μ = 1250, H₁: μ ≠ 1250.",
        "H₀: μ ≠ 1250, H₁: μ = 1250."
      ],
      answer: 3,
      explanation:
        "Tuyên bố của nhà sản xuất là \"điện áp đánh thủng trung bình bằng 1250 V\" (không nêu chiều lớn hơn hay nhỏ hơn) → kiểm định hai phía: H₀: μ = 1250, H₁: μ ≠ 1250."
    },
    {
      id: "hk243-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Thống kê kiểm định t (n = 3)",
      context: ctx2,
      question: "Tính thống kê kiểm định cho giả thuyết.",
      options: ["0.3037", "16.9697", "33.6362", "44.7472", "Đáp án khác."],
      answer: 0,
      explanation:
        "Mẫu {1218, 1258, 1294} (n = 3):\n• x̄ = 3770 / 3 ≈ 1256.6667.\n• s² = [(−38.6667)² + (1.3333)² + (37.3333)²] / 2 = 2890.6667 / 2 = 1445.3333 ⇒ s ≈ 38.0175.\n• T = (1256.6667 − 1250) / (38.0175 / √3) = 6.6667 / 21.9494 ≈ 0.3037."
    },
    {
      id: "hk243-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • KTC 95% cho điện áp trung bình",
      context: ctx2,
      question:
        "Tìm khoảng tin cậy 95% cho điện áp đánh thủng trung bình của các tụ điện do công ty sản xuất.",
      options: [
        "[1162.2182 , 1351.1151]",
        "Đáp án khác.",
        "[1213.6458 , 1299.6876]",
        "[1192.5743 , 1320.759]",
        "[1214.0029 , 1285.9971]"
      ],
      answer: 0,
      explanation:
        "Với df = n − 1 = 2 và độ tin cậy 95%, tra bảng Student: t(0.025; 2) = 4.3027.\nε = 4.3027 × 21.9494 ≈ 94.4485.\nKTC 95%: 1256.6667 ± 94.4485 = [1162.2182 , 1351.1151]."
    },
    {
      id: "hk243-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Cỡ mẫu tối thiểu (KTC 95%)",
      context: ctx2,
      question:
        "Giả sử độ lệch chuẩn của điện áp đánh thủng là σ = 44 V. Cần kiểm tra ít nhất bao nhiêu tụ điện để biên độ sai số ε trong khoảng tin cậy 95% không lớn hơn 7 V?",
      options: ["Đáp án khác.", "172", "152", "117", "122"],
      answer: 2,
      explanation:
        "Với độ tin cậy 95%, z(0.025) = 1.96.\nn ≥ (1.96 × 44 / 7)² = (12.32)² = 151.7824 ⇒ lấy số nguyên nhỏ nhất lớn hơn: n = 152."
    },
    {
      id: "hk243-q11",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 11,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • So sánh 2 phương pháp hạ huyết áp",
      context: ctx3,
      question:
        "Tính độ lệch chuẩn của chênh lệch trung bình (sai số chuẩn của x̄₁ − x̄₂) giữa hai phương pháp điều trị.",
      options: ["3.4316", "Đáp án khác.", "2.9716", "5.7016", "2.9886"],
      answer: 2,
      explanation:
        "Hai tổng thể chuẩn độc lập có phương sai bằng nhau ⇒ tính phương sai gộp với df = 15 + 10 − 2 = 23:\nsₚ² = [14×7.2² + 9×7.4²] / 23 = (725.76 + 492.84) / 23 = 52.9826.\nSE = √[52.9826 × (1/15 + 1/10)] = √(52.9826 × 1/6) = √8.83043 ≈ 2.9716."
    },
    {
      id: "hk243-q12",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 12,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Chọn loại kiểm định 2 mẫu",
      context: ctx3,
      question: "Xác định loại kiểm định giả thuyết phù hợp.",
      options: [
        "z-test với phương sai đã biết.",
        "t-test với phương sai khác nhau.",
        "z-test do sử dụng Định lý Giới hạn trung tâm.",
        "t-test với phương sai bằng nhau.",
        "Đáp án khác."
      ],
      answer: 3,
      explanation:
        "Hai mẫu độc lập (2 nhóm bệnh nhân khác nhau), cỡ mẫu nhỏ, chưa biết phương sai tổng thể nhưng đề bài nêu rõ \"có phương sai bằng nhau\" → dùng t-test hai mẫu độc lập với phương sai bằng nhau (t gộp)."
    },
    {
      id: "hk243-q13",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 13,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Thống kê kiểm định t gộp",
      context: ctx3,
      question: "Tìm thống kê cho bài toán kiểm định giả thuyết.",
      options: ["Đáp án khác.", "0.453", "0.393", "0.673", "0.793"],
      answer: 3,
      explanation:
        "T = (x̄₁ − x̄₂) / SE = (18 − 16) / 2.9716 = 2 / 2.9716 ≈ 0.6730."
    },
    {
      id: "hk243-q14",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 14,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Miền bác bỏ kiểm định một phía phải",
      context: ctx3,
      question: "Xác định miền bác bỏ cho bài toán kiểm định giả thuyết.",
      options: [
        "(2.5, ∞)",
        "(2.831, ∞)",
        "(−∞, −2.492)",
        "(−∞, −2.831)",
        "Đáp án khác."
      ],
      answer: 0,
      explanation:
        "Kiểm định H₁: μ₁ > μ₂ (một phía phải) với α = 0.01 và df = 15 + 10 − 2 = 23.\nTra bảng Student: t(0.01; 23) = 2.4999 ≈ 2.500.\nMiền bác bỏ: (2.5, ∞)."
    },
    {
      id: "hk243-q15",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 15,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • Hoàn thiện bảng ANOVA khuyết",
      context: ctx4,
      table: tbl4,
      question: "Tính tổng bình phương tổng thể (SST) cho dữ liệu này.",
      options: ["119.13", "Đáp án khác.", "159.13", "259.13", "39.13"],
      answer: 0,
      explanation:
        "Có k = 3 con sông ⇒ dfB = k − 1 = 2.\nDo MSB = SSB / dfB = 43.44 ⇒ SSB = 2 × 43.44 = 86.88.\nBiết SSE = 32.25 ⇒ SST = SSB + SSE = 86.88 + 32.25 = 119.13."
    },
    {
      id: "hk243-q16",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 16,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • Thống kê F từ bảng ANOVA",
      context: ctx4,
      table: tbl4,
      question: "Tính thống kê kiểm định F cho bài toán đã cho.",
      options: ["14.1225", "10.1227", "8.1228", "Đáp án khác.", "12.1228"],
      answer: 4,
      explanation:
        "Bậc tự do tổng N − 1 = 11 ⇒ N = 12 ⇒ dfE = N − k = 12 − 3 = 9.\nMSE = SSE / dfE = 32.25 / 9 = 3.58333.\nF = MSB / MSE = 43.44 / 3.58333 ≈ 12.1228."
    },
    {
      id: "hk243-q17",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 17,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • Tính Fisher LSD khi cùng cỡ nhóm",
      context: ctx4,
      table: tbl4,
      question: "Tính LSD bằng phương pháp so sánh bội của Fisher.",
      options: ["3.4129", "2.8979", "2.3829", "Đáp án khác.", "3.0278"],
      answer: 4,
      explanation:
        "Vì N = 12 và 3 con sông lấy cùng số mẫu ⇒ mỗi nhóm có nⱼ = 12 / 3 = 4 mẫu.\nVới α = 0.05 và dfE = 9: t(0.025; 9) = 2.2622.\nLSD = 2.2622 × √[3.58333 × (1/4 + 1/4)] = 2.2622 × √1.79167 ≈ 3.0278."
    },
    {
      id: "hk243-q18",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 18,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • KTC 95% hiệu trung bình Sông 1 − Sông 2",
      context: ctx4,
      table: tbl4,
      question:
        "Tìm khoảng tin cậy 95% cho chênh lệch nồng độ nitơ trung bình giữa Sông 1 và Sông 2, biết trung bình mẫu của Sông 1 là 2.15 %/L và Sông 2 là 8.6 %/L.",
      options: [
        "[-9.405, -3.495]",
        "[-9.4778, -3.4222]",
        "[-15.52, 2.62]",
        "[-16.195, 3.295]",
        "Đáp án khác."
      ],
      answer: 1,
      explanation:
        "Hiệu trung bình mẫu: x̄₁ − x̄₂ = 2.15 − 8.6 = −6.45.\nKTC 95% cho μ₁ − μ₂: −6.45 ± LSD = −6.45 ± 3.0278 = [−9.4778, −3.4222]."
    },
    {
      id: "hk243-q19",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 19,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Hệ số xác định R² (nghiên cứu y sinh)",
      context: ctx5,
      question: "Tính hệ số xác định (R²) cho dữ liệu này.",
      options: ["0.7556", "0.9929", "0.8504", "Đáp án khác.", "0.6306"],
      answer: 1,
      explanation:
        "• Sₓₓ = 74378 − 1098²/18 = 7400.\n• Sᵧᵧ = 246990.4218 − 2045.68²/18 = 14501.1626.\n• Sₓᵧ = 135108.48 − (1098×2045.68)/18 = 10322.\n• R² = Sₓᵧ² / (Sₓₓ · Sᵧᵧ) = 10322² / (7400 × 14501.1626) ≈ 0.9929."
    },
    {
      id: "hk243-q20",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 20,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Độ lệch chuẩn mẫu của phần dư sₑ = √MSE",
      context: ctx5,
      question: "Tính độ lệch chuẩn mẫu của phần dư trong mô hình hồi quy.",
      options: ["2.4911", "Đáp án khác.", "2.1132", "2.5417", "2.6915"],
      answer: 3,
      explanation:
        "• β̂₁ = 10322 / 7400 ≈ 1.394865.\n• SSE = Sᵧᵧ − β̂₁·Sₓᵧ = 14501.1626 − 1.394865 × 10322 = 103.3673.\n• MSE = SSE / (n − 2) = 103.3673 / 16 ≈ 6.46046.\n• Độ lệch chuẩn mẫu của phần dư: sₑ = √MSE = √6.46046 ≈ 2.5417."
    },
    {
      id: "hk243-q21",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 21,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • KTC 95% cho hệ số góc β₁",
      context: ctx5,
      question: "Tìm khoảng tin cậy 95% cho hệ số góc của mô hình hồi quy.",
      options: [
        "[1.337, 1.4528]",
        "Đáp án khác.",
        "[1.3322, 1.4575]",
        "[-59.154, 61.9437]",
        "[1.3433, 1.4465]"
      ],
      answer: 2,
      explanation:
        "• SE(β̂₁) = √(MSE / Sₓₓ) = √(6.46046 / 7400) ≈ 0.029547.\n• Với df = n − 2 = 16 và độ tin cậy 95%: t(0.025; 16) = 2.1199.\n• KTC 95%: 1.394865 ± 2.1199 × 0.029547 = [1.3322, 1.4575]."
    },
    {
      id: "hk243-q22",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 22,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Phần dư e tại x = 51",
      context: ctx5,
      question:
        "Sử dụng đường hồi quy, hãy ước tính phần dư cho giá trị quan sát y = 103.21 tại x = 51.",
      options: ["3.5098", "3.7316", "3.377", "3.8079", "Đáp án khác."],
      answer: 0,
      explanation:
        "• x̄ = 1098 / 18 = 61; ȳ = 2045.68 / 18 ≈ 113.6489.\n• β̂₀ = ȳ − β̂₁x̄ = 113.6489 − 1.394865 × 61 ≈ 28.5621.\n• Giá trị dự báo tại x = 51: ŷ = 28.5621 + 1.394865 × 51 ≈ 99.7002.\n• Phần dư: e = y − ŷ = 103.21 − 99.7002 ≈ 3.5098."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
