window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "bo-tro";
  const EXAM_LABEL = "Bổ trợ trọng tâm • HK231 & Hướng dẫn MT2013";

  const ctx231 =
    "Hai loại máy in 3D được khảo sát chất lượng (máy tốt hơn nếu tỷ lệ sản phẩm hỏng ít hơn). Chọn ngẫu nhiên n₁ = 148 sản phẩm từ máy loại 1 thấy x₁ = 13 sản phẩm hỏng; chọn n₂ = 414 sản phẩm từ máy loại 2 thấy x₂ = 12 sản phẩm hỏng. Liệu dữ liệu có đủ chứng cứ để chọn máy in loại 2 (p₁ > p₂) ở mức ý nghĩa α = 0.01 không?";

  const questions = [
    {
      id: "botro-q01",
      examId: EXAM_ID,
      examLabel: "HK231 • Mã đề 2311 (Câu 16)",
      qNum: 16,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "HK231 (Câu 16 – 20) • Sai số chuẩn gộp khi so sánh 2 tỷ lệ",
      context: ctx231,
      question:
        "Với giả thuyết H₀: p₁ = p₂ là đúng, hãy ước lượng độ lệch chuẩn (sai số chuẩn) của chênh lệch tỷ lệ sản phẩm kém chất lượng giữa hai mẫu.",
      options: ["0.0197", "0.5196", "0.0752", "Các đáp án còn lại đều sai.", "0.1863"],
      answer: 0,
      explanation:
        "Khi kiểm định H₀: p₁ = p₂, ta dùng tỷ lệ gộp:\np̂ = (x₁ + x₂) / (n₁ + n₂) = (13 + 12) / (148 + 414) = 25 / 562 ≈ 0.044484.\nSai số chuẩn gộp: SE₀ = √[p̂(1 − p̂)(1/148 + 1/414)] = √[0.042505 × 0.009172] ≈ 0.0197."
    },
    {
      id: "botro-q02",
      examId: EXAM_ID,
      examLabel: "HK231 • Mã đề 2311 (Câu 17)",
      qNum: 17,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "HK231 (Câu 16 – 20) • Phương pháp kiểm định 2 tỷ lệ",
      context: ctx231,
      question: "Xác định phương pháp kiểm định phù hợp.",
      options: [
        "Kiểm định z vì so sánh hai kỳ vọng.",
        "Kiểm định t vì phương sai tổng thể chưa biết.",
        "Kiểm định t vì không biết phân phối của tổng thể.",
        "Kiểm định z vì tỷ lệ mẫu xấp xỉ phân phối chuẩn.",
        "Kiểm định z vì tỷ lệ mẫu có phân phối chuẩn."
      ],
      answer: 3,
      explanation:
        "Chú ý sự khác biệt tinh tế giữa D và E: tỷ lệ mẫu chỉ XẤP XỈ phân phối chuẩn khi cỡ mẫu lớn (n·p̂ ≥ 5 và n(1 − p̂) ≥ 5), không phải có phân phối chuẩn chính xác ⇒ Chọn D."
    },
    {
      id: "botro-q03",
      examId: EXAM_ID,
      examLabel: "HK231 • Mã đề 2311 (Câu 18)",
      qNum: 18,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "HK231 (Câu 16 – 20) • Thống kê kiểm định Z hai tỷ lệ",
      context: ctx231,
      question: "Tính giá trị thống kê của bài toán kiểm định.",
      options: ["4.8691", "1.5361", "2.9806", "0.9806", "Các đáp án khác đều sai."],
      answer: 2,
      explanation:
        "• p̂₁ = 13 / 148 ≈ 0.087838; p̂₂ = 12 / 414 ≈ 0.028986.\n• Z = (p̂₁ − p̂₂) / SE₀ = (0.087838 − 0.028986) / 0.019745 ≈ 2.9806."
    },
    {
      id: "botro-q04",
      examId: EXAM_ID,
      examLabel: "HK231 • Mã đề 2311 (Câu 19)",
      qNum: 19,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "HK231 (Câu 16 – 20) • Ra quyết định kiểm định",
      context: ctx231,
      question: "Chọn khẳng định đúng nhất cho bài toán kiểm định (α = 0.01).",
      options: [
        "Chọn sử dụng máy in 2 vì p̂₂ < p̂₁.",
        "Chọn sử dụng máy in 2 vì giả thuyết H₀ được bác bỏ.",
        "Chọn sử dụng máy in 1 vì giả thuyết H₀ được bác bỏ.",
        "Chọn sử dụng máy in 1 vì giả thuyết H₀ KHÔNG được bác bỏ.",
        "Các câu còn lại đều sai."
      ],
      answer: 1,
      explanation:
        "Kiểm định H₁: p₁ > p₂ với α = 0.01 ⇒ giá trị tới hạn z(0.01) = 2.33.\nVì Z = 2.9806 > 2.33 ⇒ bác bỏ H₀ ⇒ đủ bằng chứng kết luận máy in 2 có tỷ lệ hỏng thấp hơn nên chọn máy in 2."
    },
    {
      id: "botro-q05",
      examId: EXAM_ID,
      examLabel: "HK231 • Mã đề 2311 (Câu 20)",
      qNum: 20,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "HK231 (Câu 16 – 20) • KTC 99% hiệu 2 tỷ lệ (SE không gộp)",
      context: ctx231,
      question:
        "Xây dựng khoảng tin cậy (hai phía) với độ tin cậy 99% cho chênh lệch tỷ lệ sản phẩm kém chất lượng giữa máy in loại 1 và máy in loại 2.",
      options: [
        "Các đáp án khác đều sai.",
        "[-0.0048 , 0.1225]",
        "[0.0013 , 0.1164]",
        "[0.0079 , 0.1098]",
        "[0.0078 , 0.1099]"
      ],
      answer: 1,
      explanation:
        "NHỚ KỸ: KTC cho hiệu hai tỷ lệ dùng sai số chuẩn KHÔNG GỘP:\nSE = √[p̂₁(1 − p̂₁)/148 + p̂₂(1 − p̂₂)/414] = √[0.0005414 + 0.0000680] ≈ 0.024685.\nVới z(0.005) = 2.5758 (hoặc 2.58): (0.087838 − 0.028986) ± 2.5758 × 0.024685 = [−0.0048 , 0.1225]."
    },
    {
      id: "botro-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Bổ trợ Hướng dẫn MT2013 • Tính không nhớ của Phân phối Mũ",
      context:
        "Thời gian phục vụ một khách hàng tại trạm bảo trì là biến ngẫu nhiên X tuân theo phân phối Mũ với thời gian trung bình 40 phút (tốc độ λ = 1/40 phút⁻¹).",
      question:
        "Biết một khách hàng đã được phục vụ hơn 20 phút mà chưa xong, tính xác suất tổng thời gian phục vụ người này lớn hơn 60 phút: P(X > 60 | X > 20).",
      options: ["0.2231", "0.3679", "0.6065", "0.5000", "Đáp án khác."],
      answer: 1,
      explanation:
        "Phân phối Mũ có tính chất không nhớ (memoryless): P(X > s + t | X > s) = P(X > t) = e^(−λt).\nDo đó P(X > 60 | X > 20) = P(X > 40) = e^(−(1/40)×40) = e^(−1) ≈ 0.3679."
    },
    {
      id: "botro-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Bổ trợ Hướng dẫn MT2013 • Phân vị của Phân phối Mũ",
      context:
        "Thời gian hoạt động liên tục giữa hai lần lỗi của một máy chủ tuân theo phân phối Mũ với tốc độ λ = 0.05 lỗi/giờ.",
      question: "Tìm trung vị (phân vị mức p = 0.5) của thời gian hoạt động giữa hai lần lỗi (đơn vị: giờ).",
      options: ["20.0000", "10.0000", "13.8629", "16.0944", "Đáp án khác."],
      answer: 2,
      explanation:
        "Theo Hướng dẫn Ôn tập MT2013, phân vị mức p của phân phối Mũ Exp(λ) là:\nt = −ln(1 − p) / λ.\nVới p = 0.5 và λ = 0.05: t = −ln(0.5) / 0.05 = ln(2) / 0.05 ≈ 13.8629 giờ."
    },
    {
      id: "botro-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Bổ trợ Hướng dẫn MT2013 • Kết hợp Phân phối Mũ và Nhị thức",
      context:
        "Tuổi thọ X của một linh kiện tuân theo phân phối Mũ với kỳ vọng 5 năm (λ = 0.2 năm⁻¹). Chọn ngẫu nhiên 6 linh kiện hoạt động độc lập.",
      question:
        "Tính xác suất có ít nhất 5 linh kiện hoạt động tốt hơn 3 năm.",
      options: ["0.1621", "0.2450", "0.0894", "0.3112", "Đáp án khác."],
      answer: 0,
      explanation:
        "• Xác suất 1 linh kiện hoạt động > 3 năm: p = P(X > 3) = e^(−0.2 × 3) = e^(−0.6) ≈ 0.548812.\n• Số linh kiện thỏa điều kiện Y ~ B(6, p).\n• P(Y ≥ 5) = C(6, 5)·p⁵·(1 − p) + p⁶ ≈ 0.13479 + 0.02732 = 0.1621."
    },
    {
      id: "botro-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Bổ trợ Hướng dẫn MT2013 • Kiểm định & KTC Phương sai 1 mẫu (χ²)",
      context:
        "Đo điện trở của một mẫu ngẫu nhiên n = 16 điện trở từ dây chuyền chuẩn thu được độ lệch chuẩn mẫu s = 2.4 Ω. Biết χ²(0.05; 15) = 24.9958, χ²(0.025; 15) = 27.4884, χ²(0.975; 15) = 6.2621.",
      question:
        "Kiểm định H₀: σ² = 4 với H₁: σ² > 4 ở mức α = 0.05 và xây dựng KTC 95% cho σ². Kết quả đúng là:",
      options: [
        "Q = 21.6000 (chưa đủ cơ sở bác bỏ H₀); KTC 95% cho σ² là [3.1431, 13.7973].",
        "Q = 21.6000 (bác bỏ H₀); KTC 95% cho σ² là [3.1431, 13.7973].",
        "Q = 23.0400 (chưa đủ cơ sở bác bỏ H₀); KTC 95% cho σ² là [3.3527, 14.7171].",
        "Q = 21.6000 (chưa đủ cơ sở bác bỏ H₀); KTC 95% cho σ² là [1.7729, 3.7145].",
        "Đáp án khác."
      ],
      answer: 0,
      explanation:
        "• Thống kê Chi-bình phương (df = n − 1 = 15): Q = (n − 1)s² / σ₀² = 15 × 2.4² / 4 = 86.4 / 4 = 21.6000.\n• Vì Q = 21.6 < χ²(0.05; 15) = 24.9958 ⇒ chưa đủ cơ sở bác bỏ H₀.\n• KTC 95% cho σ²: [(n−1)s² / χ²(0.025; 15) , (n−1)s² / χ²(0.975; 15)] = [86.4 / 27.4884 , 86.4 / 6.2621] = [3.1431, 13.7973]."
    },
    {
      id: "botro-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Bổ trợ Hướng dẫn MT2013 • So sánh 2 phương sai (F-test)",
      context:
        "So sánh độ đồng đều của hai máy tiện (giả sử chuẩn, độc lập): Máy 1 lấy n₁ = 11 chi tiết có s₁ = 3.2; Máy 2 lấy n₂ = 13 chi tiết có s₂ = 2.1. Kiểm định hai phía H₀: σ₁² = σ₂² với α = 0.05. Biết f(0.025; 10, 12) = 3.3736 và f(0.025; 12, 10) = 3.6209.",
      question:
        "Giá trị thống kê F và cận dưới miền chấp nhận f(0.975; 10, 12) lần lượt là:",
      options: [
        "F = 1.5238 và f(0.975; 10, 12) = 0.2964.",
        "F = 2.3220 và f(0.975; 10, 12) = 0.2762 (chưa đủ cơ sở bác bỏ H₀).",
        "F = 2.3220 và f(0.975; 10, 12) = 0.2964 (bác bỏ H₀).",
        "F = 0.4307 và f(0.975; 10, 12) = 0.2762.",
        "Đáp án khác."
      ],
      answer: 1,
      explanation:
        "• Thống kê F (u = n₁ − 1 = 10, v = n₂ − 1 = 12): F = s₁² / s₂² = 3.2² / 2.1² = 10.24 / 4.41 ≈ 2.3220.\n• Công thức đảo bậc tự do tìm cận trái: f(1 − α/2; u, v) = 1 / f(α/2; v, u) = 1 / f(0.025; 12, 10) = 1 / 3.6209 ≈ 0.2762.\n• Do 0.2762 < 2.3220 < 3.3736 ⇒ chưa đủ cơ sở bác bỏ H₀."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
