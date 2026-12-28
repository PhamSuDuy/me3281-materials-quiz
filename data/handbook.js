window.XSTK_HANDBOOK = [
  {
    id: "phan-phoi",
    badge: "Tờ A4 số 1",
    title: "Phân phối Xác suất & Định lý Giới hạn Trung tâm",
    summary: "Bảng PMF đồng thời, hàm phân phối CDF liên tục (Logistic, từng mảnh), phân phối Mũ – Poisson – Nhị thức – Đều và xấp xỉ CLT.",
    formulas: [
      {
        name: "PMF đồng thời (X, Y) — Dạng Đề HK251",
        expr: "ΣΣ p(x, y) = 1  |  P(Y ∈ B | X = x) = P(X = x, Y ∈ B) / P(X = x)  |  E(XY) = ΣΣ x·y·p(x, y)",
        note: "Chỉ cộng các ô có x ≠ 0 và y ≠ 0 khi tính E(XY). Xác suất biên P(X = x) là tổng theo hàng."
      },
      {
        name: "Biến ngẫu nhiên liên tục từ CDF F(x) — Dạng HK243 & HK242",
        expr: "Trung vị m: F(m) = 0.5  |  f(x) = F'(x)  |  P(X > b | X > a) = [1 − F(b)] / [1 − F(a)] (b > a)",
        note: "Hàm Logistic F(x) = 1/(1 + e^(-(x−μ)/s)) có trung vị = kỳ vọng = μ và phương sai V(X) = s²·π² / 3."
      },
      {
        name: "Phân phối Mũ Exp(λ) & Poisson(λt)",
        expr: "E(X) = SD(X) = 1/λ  |  P(X ≤ t) = 1 − e^(−λt)  |  Phân vị mức p: t = −ln(1 − p)/λ",
        note: "Tính không nhớ: P(X > s + t | X > s) = e^(−λt). Nếu số sự kiện ~ Poisson(λ/giờ) thì thời gian chờ đến sự kiện kế tiếp ~ Exp(λ)."
      },
      {
        name: "Phân phối Đều U(a, b) & Nhị thức B(n, p)",
        expr: "U(a, b): μ = (a+b)/2, σ² = (b−a)²/12, F(x) = (x−a)/(b−a)  |  B(n, p): P(K = k) = C(n, k)·p^k·(1−p)^(n−k)",
        note: "Hay kết hợp: tính p = P(X < c) từ U/Exp/Normal/CDF, sau đó đưa p vào B(n, p) để tính xác suất có k sản phẩm đạt/hỏng."
      },
      {
        name: "Định lý Giới hạn Trung tâm (CLT) & Tổng chuẩn",
        expr: "X̄ ≈ N(μ, σ²/n) ⇒ Z = (X̄ − μ) / (σ/√n)  |  Tổng S = ΣXᵢ ~ N(nμ, nσ²)",
        note: "Nếu Xᵢ ~ N(μ, σ²) thì tổng S có phân phối Chuẩn CHÍNH XÁC với phương sai nσ² (không phải σ² hay √n·σ²!)."
      }
    ]
  },
  {
    id: "mot-mau",
    badge: "Tờ A4 số 2",
    title: "Ước lượng & Kiểm định Một Mẫu",
    summary: "Phân biệt Z-test vs t-test, kiểm định tỷ lệ p, kiểm định phương sai χ² và công thức cỡ mẫu tối thiểu theo chuẩn bảng Z Bách Khoa.",
    formulas: [
      {
        name: "Trung bình μ — Chưa biết σ (tổng thể chuẩn)",
        expr: "T = (x̄ − μ₀) / (s / √n) ~ t(n − 1)  |  KTC: x̄ ± t(α/2; n − 1)·(s / √n)",
        note: "Phương sai hiệu chỉnh chia (n − 1): s² = Σ(xᵢ − x̄)² / (n − 1). Trên Casio fx-580VN X lấy Sx (KHÔNG lấy σx!)."
      },
      {
        name: "Trung bình μ — Đã biết σ (hoặc mẫu lớn)",
        expr: "Z = (x̄ − μ₀) / (σ / √n)  |  KTC: x̄ ± z(α/2)·(σ / √n)  |  Cỡ mẫu tối thiểu: n = ⌈(z(α/2)·σ / ε)²⌉",
        note: "QUY ƯỚC BẢNG Z BÁCH KHOA khi tính n: 90% → z = 1.64; 95% → z = 1.96; 99% → z = 2.58. Luôn làm tròn LÊN số nguyên!"
      },
      {
        name: "Tỷ lệ p (một mẫu lớn)",
        expr: "Z = (p̂ − p₀) / √[p₀(1 − p₀)/n]  |  KTC: p̂ ± z(α/2)√[p̂(1 − p̂)/n]  |  n_min = ⌈0.25·(z(α/2)/ε)²⌉",
        note: "BẪY: Kiểm định dùng p₀ trong mẫu số SE; KTC dùng p̂. Phân phối CHÍNH XÁC của p̂ KHÔNG phải Chuẩn và KHÔNG phải B(n, p₀)!"
      },
      {
        name: "Phương sai σ² (mẫu chuẩn, χ²)",
        expr: "Q = (n − 1)s² / σ₀² ~ χ²(n − 1)  |  KTC: [(n−1)s² / χ²(α/2; n−1) , (n−1)s² / χ²(1−α/2; n−1)]",
        note: "Đuôi χ² không đối xứng: chia giá trị lớn χ²(α/2) để ra cận dưới, chia giá trị nhỏ χ²(1−α/2) để ra cận trên."
      }
    ]
  },
  {
    id: "hai-mau",
    badge: "Tờ A4 số 3",
    title: "So sánh Hai Mẫu (Độc lập, Cặp đôi, 2 Tỷ lệ & 2 Phương sai)",
    summary: "Phân loại nhanh sơ đồ chọn kiểm định cho 2 mẫu — điểm rơi dễ nhầm nhất giữa t-gộp, t-Welch, t-cặp và z-cặp.",
    formulas: [
      {
        name: "2 mẫu độc lập — Chưa biết σ, giả thiết σ₁ = σ₂ (t gộp)",
        expr: "sₚ² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2)  |  SE = sₚ√(1/n₁ + 1/n₂)  |  T = (x̄₁ − x̄₂) / SE, df = n₁ + n₂ − 2",
        note: "Kiểm tra đề HK251 Q11–13: đôi khi đề không ghi rõ σ₁ = σ₂ nhưng đáp án vẫn dùng t gộp. Tính thử SE_gộp đối chiếu ngay với các đáp án."
      },
      {
        name: "2 mẫu độc lập — Giả thiết σ₁ ≠ σ₂ (t Welch)",
        expr: "SE = √(s₁²/n₁ + s₂²/n₂)  |  df = (s₁²/n₁ + s₂²/n₂)² / [(s₁²/n₁)²/(n₁−1) + (s₂²/n₂)²/(n₂−1)]",
        note: "Làm tròn xuống phần nguyên cho bậc tự do Welch–Satterthwaite khi tra bảng."
      },
      {
        name: "Mẫu cặp đôi (không độc lập): dᵢ = Xᵢ − Yᵢ",
        expr: "Chưa biết σ_D: T = d̄ / (s_d / √n) ~ t(n−1)  |  ĐÃ BIẾT σ_D (HK241!): Z = d̄ / (σ_D / √n)",
        note: "Luôn đọc kỹ đề xem có cho sẵn độ lệch chuẩn chênh lệch σ_D hay không. Nếu cho sẵn σ_D → dùng z-test mẫu cặp!"
      },
      {
        name: "So sánh 2 tỷ lệ (p₁ − p₂)",
        expr: "Kiểm định (H₀: p₁=p₂): p̂ = (x₁+x₂)/(n₁+n₂), Z = (p̂₁−p̂₂)/√[p̂(1−p̂)(1/n₁+1/n₂)]",
        note: "KTC cho (p₁ − p₂) dùng SE KHÔNG GỘP: √[p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂]. Chiều dài KTC = 2 · z(α/2) · SE."
      },
      {
        name: "So sánh 2 phương sai (F-test)",
        expr: "F = s₁² / s₂² ~ F(u = n₁−1, v = n₂−1)  |  Cận trái: f(1 − α; u, v) = 1 / f(α; v, u)",
        note: "Đừng đảo ngược bậc tự do (u, v) khi tra bảng F!"
      }
    ]
  },
  {
    id: "anova-hoiquy",
    badge: "Tờ A4 số 4",
    title: "ANOVA Một Nhân tố, Fisher LSD & Hồi quy Tuyến tính Đơn",
    summary: "8 câu ăn điểm chắc chắn nhất trong đề thi MT2013 (4 câu ANOVA + 4–5 câu Hồi quy).",
    formulas: [
      {
        name: "Bảng ANOVA một nhân tố (k nhóm, tổng N quan sát)",
        expr: "SST = ΣΣyᵢⱼ² − T²/N  |  SSB = Σ(Tⱼ²/nⱼ) − T²/N  |  SSE = SST − SSB",
        note: "dfB = k − 1; dfE = N − k; dfT = N − 1. MSB = SSB / (k − 1); MSE = SSE / (N − k); F = MSB / MSE. Miền bác bỏ luôn ở đuôi PHẢI: [f(α; k−1, N−k), +∞)."
      },
      {
        name: "So sánh bội Fisher LSD & KTC hiệu 2 nhóm",
        expr: "LSD = t(α/2; N − k)·√[MSE·(1/nᵢ + 1/nⱼ)]  |  KTC cho (μᵢ − μⱼ): (x̄ᵢ − x̄ⱼ) ± LSD",
        note: "Nếu 0 KHÔNG thuộc KTC (tức |x̄ᵢ − x̄ⱼ| > LSD) thì 2 nhóm có sự khác biệt trung bình có ý nghĩa thống kê."
      },
      {
        name: "Tương quan & Hồi quy tuyến tính đơn (ŷ = β̂₀ + β̂₁x)",
        expr: "Sₓₓ = Σxᵢ² − (Σxᵢ)²/n  |  Sᵧᵧ = Σyᵢ² − (Σyᵢ)²/n  |  Sₓᵧ = Σxᵢyᵢ − (Σxᵢ)(Σyᵢ)/n",
        note: "r = Sₓᵧ / √(Sₓₓ·Sᵧᵧ); R² = r²; β̂₁ = Sₓᵧ / Sₓₓ; β̂₀ = ȳ − β̂₁x̄. Nếu x tăng 1 đơn vị thì y kỳ vọng thay đổi β̂₁ đơn vị."
      },
      {
        name: "Sai số hồi quy (SSE, MSE, sₑ), KTC cho β₁ & Phần dư",
        expr: "SSE = Sᵧᵧ − β̂₁·Sₓᵧ  |  MSE = SSE/(n − 2)  |  sₑ = √MSE  |  SE(β̂₁) = √(MSE / Sₓₓ)",
        note: "KTC cho β₁: β̂₁ ± t(α/2; n − 2)·SE(β̂₁). Phần dư tại (x₀, y₀): e = y₀ − (β̂₀ + β̂₁x₀) (lấy y quan sát TRỪ ŷ dự báo!)."
      }
    ]
  },
  {
    id: "tra-bang-casio",
    badge: "Tờ A4 số 5",
    title: "Bảng Tra Nhanh, Mẹo Casio fx-580VN X & 6 Bẫy Trừ 20% Điểm",
    summary: "Các mốc phân vị xuất hiện lặp lại liên tục trong đề thi 2023–2025 và hướng dẫn bấm máy không làm tròn trung gian.",
    formulas: [
      {
        name: "Giá trị tới hạn Z chuẩn (Quy ước bảng Z Bách Khoa)",
        expr: "α/2 = 0.05 (90%): z = 1.64 (1.645)  |  α/2 = 0.025 (95%): z = 1.96  |  α/2 = 0.005 (99%): z = 2.58 (2.576)  |  α = 0.01 (1 phía): z = 2.33",
        note: "Khi tính cỡ mẫu tối thiểu n, ưu tiên z = 1.64 (90%) và z = 2.58 (99%) trước để khớp đáp án đề Bách Khoa."
      },
      {
        name: "Các giá trị Student t(α; df) thường gặp nhất trong đề thật",
        expr: "t(0.025; 2) = 4.3027  |  t(0.05; 4) = 2.1318  |  t(0.025; 4) = 2.7764  |  t(0.005; 7) = 3.4995  |  t(0.025; 9) = 2.2622",
        note: "Thêm: t(0.05; 10) = 1.8125; t(0.025; 12) = 2.1788; t(0.05; 15) = 1.7531; t(0.025; 16) = 2.1199; t(0.05; 17) = 1.7396; t(0.005; 17) = 2.8982; t(0.01; 23) = 2.4999."
      },
      {
        name: "Bấm nhanh Casio fx-580VN X cho 1 mẫu & Mẫu cặp",
        expr: "MENU → 6 (Statistics) → 1 (1-Variable) → nhập xᵢ (hoặc dᵢ = Xᵢ − Yᵢ) → OPTN → 2 (1-Variable Calc)",
        note: "Đọc ngay x̄, Σx, Σx², và ĐẶC BIỆT lấy Sx (độ lệch chuẩn mẫu chia n−1), tuyệt đối không lấy σx! Lưu kết quả vào biến A, B, C để tránh làm tròn trung gian."
      },
      {
        name: "Chiến thuật tránh trừ 20% điểm (1/5 điểm câu sai)",
        expr: "Không khoanh = 0 điểm (không bị trừ)  |  Khoanh sai = −20% điểm câu đó  |  Chỉ đoán khi loại được ≥ 2 phương án",
        note: "6 bẫy cần soi kỹ: (1) p̂ không có phân phối chính xác Chuẩn hay B(n,p); (2) H₀/H₁ viết cho μ, p không viết x̄, p̂; (3) Phần dư e = y − ŷ (đừng đảo ngược dấu); (4) Phân biệt sₑ = √MSE với MSE; (5) ANOVA hỏi SSB hay SST; (6) Mẫu cặp có cho sẵn σ_D không."
      }
    ]
  }
];
