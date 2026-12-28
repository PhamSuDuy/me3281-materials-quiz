window.XSTK_DATA = window.XSTK_DATA || { exams: [], questions: [] };

(function () {
  const EXAM_ID = "hk251";
  const EXAM_LABEL = "HK251 • Mã đề 5121";

  window.XSTK_DATA.exams.push({
    id: EXAM_ID,
    code: "5121",
    semester: "HK1 2025–2026 (15/12/2025)",
    title: "Đề thi Cuối kỳ HK251 — Mã đề 5121",
    durationMinutes: 50,
    totalQuestions: 22,
    highlights: "PMF đồng thời (X, Y), Poisson, CLT, t-test 1 mẫu, t-test gộp 2 mẫu, KTC 2 tỷ lệ, ANOVA 3 lô cây giống & Hồi quy cảm biến."
  });

  const ctx1 =
    "Một cửa hàng bán lẻ phân tích hành vi mua sắm của mỗi khách hàng trong một lượt ghé thăm đối với hai sản phẩm khác nhau. Giả sử biến ngẫu nhiên X biểu thị việc khách hàng mua sản phẩm A (X = 0 nếu không mua, X = 1 nếu có mua), và Y biểu thị số lượng sản phẩm B mà cùng khách hàng đó mua (Y = 0, 1, 2). Hàm xác suất đồng thời (PMF) của X và Y được cho trong bảng sau:";
  const tbl1 = {
    headers: ["X \\ Y", "0", "1", "2"],
    rows: [
      ["0", "0.39", "0.04", "0.18"],
      ["1", "0.05", "0.12", "c"]
    ]
  };

  const ctx2 =
    "Để đánh giá hiệu suất của một vật liệu lò xo cơ học mới, các kỹ sư thử nghiệm một mẫu ngẫu nhiên gồm 5 lò xo. Lò xo được sản xuất bởi vật liệu này được cho là có khả năng chịu tải tối đa trung bình lớn hơn 29 N. Khả năng chịu tải tối đa đo được (N) của mẫu là: 27, 27, 37, 28, 27. Giả sử khả năng chịu tải tối đa tuân theo phân phối chuẩn. Kiểm định nhận định trên với mức ý nghĩa α = 0.1.";

  const ctx3 =
    "Một kỹ sư xây dựng nghiên cứu hiệu quả của hai phương pháp bảo dưỡng bê tông trong việc tăng cường độ nén. Nhóm 1 gồm n₁ = 8 mẫu có trung bình x̄₁ = 33 MPa, độ lệch chuẩn mẫu s₁ = 4.9 MPa; Nhóm 2 gồm n₂ = 11 mẫu có trung bình x̄₂ = 34 MPa, độ lệch chuẩn mẫu s₂ = 3.4 MPa. Giả sử cường độ nén tuân theo phân phối chuẩn và các quan sát độc lập (dùng kiểm định t gộp theo chuẩn đáp án MT2013). Với mức ý nghĩa α = 0.05, có đủ cơ sở kết luận Phương pháp 1 cho cường độ nén trung bình nhỏ hơn Phương pháp 2 không?";

  const ctx4 =
    "Một nghiên cứu so sánh số lượng cây giống nảy mầm trung bình trong các mẫu đất nhỏ thu thập từ 3 lô đất xanh đô thị khác nhau. Số lượng cây giống nảy mầm trong mỗi mẫu được ghi lại như bảng bên dưới. Xét mô hình ANOVA một yếu tố với mức ý nghĩa α = 0.05.";
  const tbl4 = {
    headers: ["Nhóm", "Mẫu 1", "Mẫu 2", "Mẫu 3", "Mẫu 4", "Mẫu 5"],
    rows: [
      ["Lô 1", "15", "13", "12", "12", "11"],
      ["Lô 2", "2", "9", "2", "4", "1"],
      ["Lô 3", "8", "9", "7", "8", "13"]
    ]
  };

  const ctx5 =
    "Một nhóm kỹ sư điện – điện tử xây dựng mô hình hồi quy tuyến tính đơn giữa điện áp kích thích x (mV) và mức tín hiệu đầu ra y của cảm biến. Kết quả thống kê từ n = 19 phép đo: Σxᵢ = 999, Σyᵢ = 913.7, Σxᵢ² = 66579, Σyᵢ² = 54091.75 và Σxᵢyᵢ = 57209.7.";

  const questions = [
    {
      id: "hk251-q01",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 1,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Phân phối xác suất đồng thời (X, Y)",
      context: ctx1,
      table: tbl1,
      question: "Tìm giá trị c.",
      options: ["0.37", "0.33", "0.22", "0.14", "Đáp án khác."],
      answer: 2,
      explanation:
        "Tổng tất cả xác suất trong bảng PMF đồng thời phải bằng 1:\n0.39 + 0.04 + 0.18 + 0.05 + 0.12 + c = 1\n⇒ 0.78 + c = 1 ⇒ c = 0.22."
    },
    {
      id: "hk251-q02",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 2,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Xác suất có điều kiện từ bảng PMF",
      context: ctx1,
      table: tbl1,
      question:
        "Nếu một khách hàng mua sản phẩm A trong một lượt ghé thăm, hãy tìm xác suất người đó cũng mua ít nhất 1 sản phẩm B trong lần đó.",
      options: ["0.3728", "Đáp án khác.", "0.9728", "0.7728", "0.8718"],
      answer: 4,
      explanation:
        "Với c = 0.22, ta có P(X = 1) = 0.05 + 0.12 + 0.22 = 0.39.\nXác suất mua A và ít nhất 1 sản phẩm B: P(X = 1, Y ≥ 1) = P(1, 1) + P(1, 2) = 0.12 + 0.22 = 0.34.\nDo đó P(Y ≥ 1 | X = 1) = 0.34 / 0.39 ≈ 0.8718."
    },
    {
      id: "hk251-q03",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 3,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Kỳ vọng tích E(XY)",
      context: ctx1,
      table: tbl1,
      question: "Tính E(XY).",
      options: ["Đáp án khác.", "0.261", "0.56", "0.661", "0.461"],
      answer: 2,
      explanation:
        "Chỉ các ô có x ≠ 0 và y ≠ 0 mới đóng góp vào E(XY):\nE(XY) = 1×1×P(1, 1) + 1×2×P(1, 2) = 1×0.12 + 2×0.22 = 0.12 + 0.44 = 0.56."
    },
    {
      id: "hk251-q04",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 4,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Phân phối Nhị thức B(n, p)",
      context: ctx1,
      table: tbl1,
      question:
        "Nếu có 12 khách hàng đến cửa hàng, hãy tìm xác suất để có ít nhất 11 khách sẽ mua sản phẩm A.",
      options: ["0.0002", "0.1012", "Đáp án khác.", "0.3012", "0.4012"],
      answer: 0,
      explanation:
        "Xác suất mỗi khách mua sản phẩm A là p = P(X = 1) = 0.39. Gọi K ~ B(12, 0.39) là số khách mua A.\nP(K ≥ 11) = P(K = 11) + P(K = 12)\n= C(12, 11)·(0.39)¹¹·(0.61) + (0.39)¹² ≈ 0.000237 + 0.000013 = 0.00025 ≈ 0.0002."
    },
    {
      id: "hk251-q05",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 5,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Quan hệ Poisson – Phân phối Mũ",
      context: ctx1,
      question:
        "Giả sử rằng số lượt khách mua sản phẩm A tuân theo phân phối Poisson với trung bình 2.5 khách hàng/giờ. Hãy tìm xác suất để lượt mua kế tiếp của sản phẩm A sẽ xảy ra trong 30 phút tới.",
      options: ["0.5145", "0.6145", "0.7135", "0.9145", "Đáp án khác."],
      answer: 2,
      explanation:
        "Đổi 30 phút = 0.5 giờ. Trong 0.5 giờ, số lượt mua N ~ Poisson(λt = 2.5 × 0.5 = 1.25).\nLượt mua kế tiếp xảy ra trong 30 phút ⇔ thời gian chờ T ≤ 0.5 (T ~ Exp(2.5)) ⇔ N ≥ 1:\nP(T ≤ 0.5) = 1 − e^(−1.25) ≈ 1 − 0.2865 = 0.7135."
    },
    {
      id: "hk251-q06",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 6,
      topic: "phan-phoi",
      topicName: "Phân phối xác suất",
      contextTitle: "Câu 1 – Câu 6 • Định lý Giới hạn Trung tâm (CLT)",
      context: ctx1,
      question:
        "Nếu số sản phẩm bán được hàng ngày của sản phẩm B có trung bình μ = 41.4 đơn vị và độ lệch chuẩn σ = 4.1 đơn vị, hãy ước tính xác suất để số sản phẩm bán được trung bình hàng ngày trong 57 ngày nhỏ hơn 42 đơn vị.",
      options: ["0.6664", "0.7664", "Đáp án khác.", "0.3664", "0.8654"],
      answer: 4,
      explanation:
        "Với n = 57 lớn, theo Định lý Giới hạn Trung tâm: X̄ ~ xấp xỉ N(41.4, 4.1² / 57).\nZ = (42 − 41.4) / (4.1 / √57) = 0.6 / 0.543058 ≈ 1.1049.\nP(X̄ < 42) ≈ Φ(1.1049) ≈ 0.8654."
    },
    {
      id: "hk251-q07",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 7,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Kiểm định trung bình 1 mẫu (lò xo)",
      context: ctx2,
      question: "Hãy xác định giả thuyết không và giả thuyết đối.",
      options: [
        "H₀: μ ≤ 29, H₁: μ > 29.",
        "H₀: μ = 29, H₁: μ < 29.",
        "H₀: μ ≥ 29, H₁: μ < 29.",
        "H₀: μ = 29, H₁: μ ≠ 29.",
        "H₀: μ < 29, H₁: μ ≥ 29."
      ],
      answer: 0,
      explanation:
        "Nhận định cần kiểm chứng là \"khả năng chịu tải tối đa trung bình lớn hơn 29 N\" → đặt ở giả thuyết đối H₁: μ > 29.\nDo đó cặp giả thuyết phù hợp là H₀: μ ≤ 29 (hoặc μ = 29) và H₁: μ > 29."
    },
    {
      id: "hk251-q08",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 8,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Thống kê kiểm định t một mẫu",
      context: ctx2,
      question: "Tính giá trị thống kê cho bài toán kiểm định giả thuyết.",
      options: ["5.1021", "4.1021", "2.1021", "0.1021", "1.1021"],
      answer: 3,
      explanation:
        "Từ mẫu {27, 27, 37, 28, 27} (n = 5):\n• Trung bình mẫu: x̄ = 146 / 5 = 29.2.\n• Phương sai hiệu chỉnh: s² = [(−2.2)² + (−2.2)² + (7.8)² + (−1.2)² + (−2.2)²] / 4 = 76.8 / 4 = 19.2 ⇒ s = √19.2 ≈ 4.3818.\n• Thống kê t: T = (29.2 − 29) / (4.3818 / √5) = 0.2 / 1.9596 ≈ 0.1021."
    },
    {
      id: "hk251-q09",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 9,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Khoảng tin cậy 90% cho μ (chưa biết σ)",
      context: ctx2,
      question:
        "Tìm khoảng tin cậy 90% cho khả năng chịu tải tối đa trung bình tổng thể của lò xo được sản xuất bằng vật liệu mới.",
      options: [
        "[25.9863 , 32.4137]",
        "[26.4917 , 31.5083]",
        "[25.0222 , 33.3778]",
        "[27.7459 , 30.2541]",
        "[26.1959 , 32.2041]"
      ],
      answer: 2,
      explanation:
        "Với độ tin cậy 90% (α = 0.1) và df = n − 1 = 4, tra bảng Student: t(0.05; 4) = 2.1318.\nSai số ước lượng: ε = 2.1318 × (√19.2 / √5) = 2.1318 × 1.9596 ≈ 4.1778.\nKTC 90%: 29.2 ± 4.1778 = [25.0222 , 33.3778]."
    },
    {
      id: "hk251-q10",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 10,
      topic: "mot-mau",
      topicName: "Ước lượng & Kiểm định 1 mẫu",
      contextTitle: "Câu 7 – Câu 10 • Cỡ mẫu tối thiểu cho ước lượng μ",
      context: ctx2,
      question:
        "Giả sử độ lệch chuẩn tổng thể về khả năng chịu tải tối đa của lò xo là σ = 2.4 N. Hãy tìm số lượng lò xo tối thiểu cần thử nghiệm để biên độ sai số cho khoảng tin cậy 90% đối với trung bình tổng thể không vượt quá 0.2 N?",
      options: ["348", "408", "388", "363", "373"],
      answer: 2,
      explanation:
        "Theo quy ước bảng Z 2 chữ số của đề thi MT2013 Bách Khoa: độ tin cậy 90% dùng z(0.05) = 1.64.\nCông thức: n ≥ (z·σ / ε)² = (1.64 × 2.4 / 0.2)² = (19.68)² = 387.3024 ⇒ làm tròn lên n = 388.\n(Lưu ý bẫy: nếu dùng z = 1.645 sẽ ra 390 không nằm trong phương án)."
    },
    {
      id: "hk251-q11",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 11,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • So sánh 2 phương pháp bảo dưỡng bê tông",
      context: ctx3,
      question:
        "Tính sai số chuẩn của hiệu trung bình mẫu cường độ nén giữa hai phương pháp bảo dưỡng.",
      options: ["1.8981", "2.013", "1.0681", "0.9981", "2.1981"],
      answer: 0,
      explanation:
        "Áp dụng công thức phương sai gộp (pooled variance) với df = n₁ + n₂ − 2 = 8 + 11 − 2 = 17:\nsₚ² = [(8 − 1)×4.9² + (11 − 1)×3.4²] / 17 = (168.07 + 115.6) / 17 = 16.68647.\nSai số chuẩn: SE = √[sₚ² × (1/8 + 1/11)] = √[16.68647 × (19/88)] ≈ 1.8981."
    },
    {
      id: "hk251-q12",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 12,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Thống kê kiểm định t gộp",
      context: ctx3,
      question: "Tìm giá trị thống kê cho bài toán kiểm định giả thuyết.",
      options: ["-0.8068", "-0.3268", "-0.2868", "-0.5268", "-0.6868"],
      answer: 3,
      explanation:
        "Thống kê kiểm định t gộp:\nT = (x̄₁ − x̄₂) / SE = (33 − 34) / 1.8981 ≈ −0.5268."
    },
    {
      id: "hk251-q13",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 13,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Miền bác bỏ kiểm định một phía trái",
      context: ctx3,
      question: "Tìm miền bác bỏ cho bài toán kiểm định.",
      options: [
        "(−∞, −1.74)",
        "(−∞, −2.093)",
        "(1.753, ∞)",
        "(2.093, ∞)",
        "(−∞, −2.11)"
      ],
      answer: 0,
      explanation:
        "Kiểm định H₁: μ₁ < μ₂ (một phía trái) với mức ý nghĩa α = 0.05 và bậc tự do df = n₁ + n₂ − 2 = 17.\nTra bảng Student: t(0.05; 17) = 1.7396 ≈ 1.74.\nMiền bác bỏ: (−∞, −1.74)."
    },
    {
      id: "hk251-q14",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 14,
      topic: "hai-mau",
      topicName: "So sánh 2 mẫu",
      contextTitle: "Câu 11 – Câu 14 • Chiều dài KTC 95% cho hiệu 2 tỷ lệ",
      context: ctx3,
      question:
        "Kỹ sư thu thập mẫu lớn hơn: 35 mẫu theo Phương pháp 1 (có 25 mẫu đạt chuẩn) và 47 mẫu theo Phương pháp 2 (có 40 mẫu đạt chuẩn). Hãy xác định chiều dài khoảng tin cậy 95% cho hiệu số về tỷ lệ đạt tiêu chuẩn giữa hai phương pháp.",
      options: ["0.372", "0.312", "0.362", "0.432", "0.402"],
      answer: 2,
      explanation:
        "Tỷ lệ mẫu: p̂₁ = 25/35 ≈ 0.7143; p̂₂ = 40/47 ≈ 0.8511.\nSai số chuẩn không gộp: SE = √[p̂₁(1 − p̂₁)/35 + p̂₂(1 − p̂₂)/47] = √[0.005831 + 0.002696] ≈ 0.09234.\nChiều dài KTC 95% = 2 × z(0.025) × SE = 2 × 1.96 × 0.09234 ≈ 0.3620."
    },
    {
      id: "hk251-q15",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 15,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • ANOVA một nhân tố (3 lô cây giống)",
      context: ctx4,
      table: tbl4,
      question:
        "Tính tổng của biến thiên giữa các nhóm và biến thiên trong các nhóm đối với dữ liệu này (tổng bình phương SST).",
      options: ["317.6", "232.6", "277.6", "252.6", "327.6"],
      answer: 2,
      explanation:
        "Tổng các nhóm: T₁ = 63, T₂ = 18, T₃ = 45 ⇒ tổng chung T = 126, N = 15.\nTổng bình phương các giá trị: ΣΣyᵢⱼ² = 1336.\nBiến thiên toàn phần: SST = SSB + SSE = ΣΣyᵢⱼ² − T²/N = 1336 − 126²/15 = 1336 − 1058.4 = 277.6."
    },
    {
      id: "hk251-q16",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 16,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • Thống kê kiểm định F",
      context: ctx4,
      table: tbl4,
      question: "Tính giá trị thống kê kiểm định F của bài toán đã cho.",
      options: ["13.0055", "17.0055", "21.0051", "19.0052", "15.0054"],
      answer: 1,
      explanation:
        "• SSB = (63² + 18² + 45²)/5 − 126²/15 = 1263.6 − 1058.4 = 205.2 ⇒ MSB = 205.2 / (3 − 1) = 102.6.\n• SSE = SST − SSB = 277.6 − 205.2 = 72.4 ⇒ MSE = 72.4 / (15 − 3) = 6.0333.\n• F = MSB / MSE = 102.6 / 6.0333 ≈ 17.0055."
    },
    {
      id: "hk251-q17",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 17,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • Giá trị Fisher LSD",
      context: ctx4,
      table: tbl4,
      question:
        "Ước tính giá trị sai khác nhỏ nhất có ý nghĩa (LSD) bằng phương pháp so sánh bội của Fisher.",
      options: ["3.8997", "4.2517", "3.3851", "3.5447", "1.6227"],
      answer: 2,
      explanation:
        "Với α = 0.05, dfE = N − k = 12 ⇒ t(0.025; 12) = 2.1788.\nLSD = t(0.025; 12) × √[MSE × (1/5 + 1/5)] = 2.1788 × √(6.0333 × 0.4) = 2.1788 × 1.5535 ≈ 3.3851."
    },
    {
      id: "hk251-q18",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 18,
      topic: "anova",
      topicName: "ANOVA & So sánh bội LSD",
      contextTitle: "Câu 15 – Câu 18 • KTC 95% hiệu trung bình Lô 1 − Lô 2",
      context: ctx4,
      table: tbl4,
      question:
        "Tìm khoảng tin cậy với độ tin cậy 95% cho mức chênh lệch về số lượng cây con nảy mầm trung bình giữa Lô 1 và Lô 2.",
      options: [
        "[5.6149, 12.3851]",
        "[7.7217, 10.2783]",
        "[8.4285, 9.5715]",
        "[-1.0532, 19.0532]",
        "[8.6948, 9.3052]"
      ],
      answer: 0,
      explanation:
        "Trung bình mẫu: x̄₁ = 63/5 = 12.6; x̄₂ = 18/5 = 3.6 ⇒ hiệu x̄₁ − x̄₂ = 9.0.\nKTC 95% cho μ₁ − μ₂ là (x̄₁ − x̄₂) ± LSD = 9.0 ± 3.3851 = [5.6149, 12.3851]."
    },
    {
      id: "hk251-q19",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 19,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Hồi quy tuyến tính đơn (cảm biến)",
      context: ctx5,
      question: "Tính hệ số xác định (R²) cho mô hình này.",
      options: ["0.913", "0.3154", "0.7053", "0.9769", "0.5892"],
      answer: 4,
      explanation:
        "• Sₓₓ = 66579 − 999²/19 = 14052.6316.\n• Sᵧᵧ = 54091.75 − 913.7²/19 = 10152.3979.\n• Sₓᵧ = 57209.7 − (999×913.7)/19 = 9168.3158.\n• R² = r² = Sₓᵧ² / (Sₓₓ · Sᵧᵧ) = 9168.3158² / (14052.6316 × 10152.3979) ≈ 0.5892."
    },
    {
      id: "hk251-q20",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 20,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Hệ số chặn β̂₀",
      context: ctx5,
      question: "Tính hệ số chặn của đường hồi quy.",
      options: ["13.6104", "13.8271", "14.1577", "13.3637", "13.7856"],
      answer: 4,
      explanation:
        "• Hệ số góc: β̂₁ = Sₓᵧ / Sₓₓ = 9168.3158 / 14052.6316 ≈ 0.652427.\n• Trung bình mẫu: x̄ = 999/19 ≈ 52.5789; ȳ = 913.7/19 ≈ 48.0895.\n• Hệ số chặn: β̂₀ = ȳ − β̂₁x̄ = 48.0895 − 0.652427 × 52.5789 ≈ 13.7856."
    },
    {
      id: "hk251-q21",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 21,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • KTC 90% cho hệ số góc β₁",
      context: ctx5,
      question: "Tìm khoảng tin cậy 90% cho hệ số góc của mô hình hồi quy.",
      options: [
        "[-23.3289, 24.6338]",
        "[0.4226, 0.8823]",
        "[0.4357, 0.8691]",
        "[0.4762, 0.8286]",
        "[0.4833, 0.8216]"
      ],
      answer: 1,
      explanation:
        "• SSE = Sᵧᵧ − β̂₁·Sₓᵧ = 10152.3979 − 0.652427 × 9168.3158 = 4170.7429.\n• MSE = SSE / (n − 2) = 4170.7429 / 17 ≈ 245.3378.\n• SE(β̂₁) = √(MSE / Sₓₓ) = √(245.3378 / 14052.6316) ≈ 0.13213.\n• Với độ tin cậy 90% và df = 17: t(0.05; 17) = 1.7396.\n• KTC 90%: 0.6524 ± 1.7396 × 0.13213 = [0.4226, 0.8823]."
    },
    {
      id: "hk251-q22",
      examId: EXAM_ID,
      examLabel: EXAM_LABEL,
      qNum: 22,
      topic: "hoi-quy",
      topicName: "Tương quan & Hồi quy đơn",
      contextTitle: "Câu 19 – Câu 22 • Phần dư e = y − ŷ",
      context: ctx5,
      question:
        "Sử dụng đường hồi quy, ước tính phần dư cho giá trị quan sát y = 69.9 tại x = 51.",
      options: ["23.1177", "22.5494", "23.088", "22.5763", "22.8407"],
      answer: 4,
      explanation:
        "Giá trị dự báo tại x = 51:\nŷ = β̂₀ + β̂₁ × 51 = 13.78555 + 0.652427 × 51 ≈ 47.0593.\nPhần dư (sai số quan sát): e = y − ŷ = 69.9 − 47.0593 ≈ 22.8407."
    }
  ];

  window.XSTK_DATA.questions.push(...questions);
})();
