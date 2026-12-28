window.XSTK_PATTERNS = {
  chapters: [
    {
      id: "ch1",
      code: "Chương 1",
      title: "Phân phối Xác suất & Định lý Giới hạn Trung tâm",
      examWeight: "5 – 6 câu / đề thi",
      summary: "Bao phủ toàn bộ câu 1–6 của các đề thật: bảng PMF đồng thời, hàm CDF liên tục (Logistic, từng mảnh), phân phối Đều – Nhị thức – Poisson – Mũ và xấp xỉ CLT."
    },
    {
      id: "ch2",
      code: "Chương 2",
      title: "Ước lượng & Kiểm định Một Mẫu",
      examWeight: "4 – 5 câu / đề thi",
      summary: "Lập cặp giả thuyết H₀/H₁, bấm nhanh x̄ và Sx từ mẫu thô, tính T/Z, xây dựng KTC 90%/95%/99%, tìm cỡ mẫu tối thiểu n và kiểm định phương sai χ²."
    },
    {
      id: "ch3",
      code: "Chương 3",
      title: "So sánh Hai Mẫu (Độc lập, Cặp đôi, 2 Tỷ lệ & 2 Phương sai)",
      examWeight: "4 – 5 câu / đề thi",
      summary: "Nhận diện nhanh 4 kịch bản 2 mẫu: t-gộp vs Welch, mẫu cặp đôi (t-cặp vs Z-cặp biết σ_D), 2 tỷ lệ (SE gộp khi kiểm định, SE không gộp khi KTC) và F-test."
    },
    {
      id: "ch4",
      code: "Chương 4",
      title: "ANOVA Một Nhân Tố & So sánh bội Fisher LSD",
      examWeight: "4 – 5 câu / đề thi",
      summary: "Cụm câu dễ ăn trọn điểm nhất: nhập nhanh 3 nhóm trên Casio để lấy Σx, Σx², tính SST, SSB, SSE, F, miền bác bỏ, Fisher LSD và KTC cho μ₁ − μ₂."
    },
    {
      id: "ch5",
      code: "Chương 5",
      title: "Tương quan & Hồi quy Tuyến tính Đơn",
      examWeight: "4 – 5 câu / đề thi",
      summary: "Từ 6 tổng thống kê đề cho sẵn (n, Σx, Σy, Σx², Σy², Σxy), lưu 3 đại lượng Sₓₓ, Sᵧᵧ, Sₓᵧ vào ô nhớ A, B, C của Casio để bấm trọn gói r, R², β̂₁, β̂₀, MSE, KTC β₁ và phần dư e."
    }
  ],

  patterns: [
    // ==================== CHƯƠNG 1 ====================
    {
      id: "c1-d1",
      chapterId: "ch1",
      code: "Dạng 1.1",
      title: "Bảng PMF đồng thời (X, Y), Xác suất có điều kiện & E(XY)",
      frequency: "Ra ở HK251 (Câu 1–3)",
      recognize: "Đề cho bảng xác suất 2 chiều theo hàng X và cột Y có ẩn số c, hỏi tìm c, P(Y ≥ 1 | X = 1) và kỳ vọng tích E(XY).",
      steps: [
        "Bước 1 (Tìm ẩn c): Tổng tất cả các ô trong bảng bằng 1 ⇒ c = 1 − (tổng các ô đã biết).",
        "Bước 2 (Xác suất biên & có điều kiện): Tính xác suất biên theo hàng P(X = x) = Σ_y p(x, y). Sau đó dùng P(A | X = x) = P(A ∩ {X = x}) / P(X = x).",
        "Bước 3 (Kỳ vọng tích): E(XY) = ΣΣ x·y·p(x, y). Bỏ qua toàn bộ các ô có x = 0 hoặc y = 0."
      ],
      casio580: [
        "Vào [MENU] → [1] (Calculate) để tính cộng trừ thông thường.",
        "Lưu ngay c vào ô nhớ A: bấm `1 - (0.39 + 0.04 + 0.18 + 0.05 + 0.12)` → [STO] [A] (được 0.22).",
        "Tính P(X = 1) rồi lưu vào B: bấm `0.05 + 0.12 + A` → [STO] [B] (được 0.39).",
        "Tính P(Y ≥ 1 | X = 1): bấm `(0.12 + A) ÷ B` [=] → 0.8718.",
        "Tính E(XY): bấm `1×1×0.12 + 1×2×A` [=] → 0.56."
      ],
      casio570: "fx-570VN PLUS: lưu biến bằng [SHIFT] [RCL] (STO) rồi bấm phím chữ A, B tương ứng.",
      example: "HK251 (Câu 1–3): c = 1 − 0.78 = 0.22; P(Y ≥ 1 | X = 1) = (0.12 + 0.22) / 0.39 = 0.8718; E(XY) = 1×1×0.12 + 1×2×0.22 = 0.56.",
      trap: "Đừng quên cộng lại c vào tổng hàng P(X = 1) khi tính mẫu số của xác suất có điều kiện.",
      questionIds: ["hk251-q01", "hk251-q02", "hk251-q03"]
    },
    {
      id: "c1-d2",
      chapterId: "ch1",
      code: "Dạng 1.2",
      title: "Biến liên tục từ hàm CDF F(x): Trung vị, P(A|B) & Phương sai",
      frequency: "Ra dày ở HK243 (Câu 1–3) & HK242 (Câu 1–3)",
      recognize: "Đề cho hàm phân phối tích lũy F(x) dạng Logistic 1/(1 + e^(-(x−μ)/s)) hoặc hàm từng mảnh (như x²/100 trên [0, 10]), hỏi trung vị, xác suất có điều kiện và phương sai V(X) hoặc V(aX + b).",
      steps: [
        "Bước 1 (Trung vị m): Giải phương trình F(m) = 0.5. (Với Logistic, m = μ ngay lập tức; với x²/100 = 0.5 ⇒ m = √50).",
        "Bước 2 (Xác suất có điều kiện): P(X > b | X > a) = [1 − F(b)] / [1 − F(a)] (b > a); P(X < b | X > a) = [F(b) − F(a)] / [1 − F(a)].",
        "Bước 3 (Phương sai): Đạo hàm tìm mật độ f(x) = F'(x), sau đó E(X) = ∫ x·f(x)dx, E(X²) = ∫ x²·f(x)dx, V(X) = E(X²) − [E(X)]², và V(aX + b) = a²·V(X). Riêng Logistic(μ, s): nhớ công thức V(X) = s²·π² / 3."
      ],
      casio580: [
        "Tính nhanh F(x) nhiều lần: nhập biểu thức `1 ÷ (1 + e^(-(X - 1) ÷ 10))` → bấm [CALC], nhập `X = 11` [=] rồi [STO] [A]; bấm [CALC] tiếp `X = 9` [=] rồi [STO] [B].",
        "Tính P(X > 11 | X > 9): bấm `(1 - A) ÷ (1 - B)` [=] → 0.8675.",
        "Tính tích phân E(X), E(X²) trên máy (dạng hàm từng mảnh như f(x) = x/50): bấm phím tích phân [∫] → nhập `X × (X ÷ 50)` cận `0` đến `10` [=] → [STO] [A] (E(X) = 20/3).",
        "Bấm tiếp [∫] `X² × (X ÷ 50)` cận `0` đến `10` [=] → 50. Sau đó bấm `4 × (50 - A²)` [=] → 22.2222."
      ],
      casio570: "fx-570VN PLUS dùng y hệt phím [CALC] và phím tích phân [∫] ở chế độ COMP ([MODE] [1]).",
      example: "HK242 (Câu 1–3): F(x) = x²/100 ⇒ m = √50 = 7.0711; P(X < 3.8 | X > 2.2) = (0.1444 − 0.0484)/(1 − 0.0484) = 0.1009; V(2X − 1) = 4 × (50/9) = 22.2222.",
      trap: "Nhớ quy tắc V(aX + b) = a²·V(X) (hệ số a phải BÌNH PHƯƠNG, hằng số b bị triệt tiêu!). Với Logistic, đừng quên hệ số s² trong s²·π²/3.",
      questionIds: ["hk243-q01", "hk243-q02", "hk243-q03", "hk242-q01", "hk242-q02", "hk242-q03"]
    },
    {
      id: "c1-d3",
      chapterId: "ch1",
      code: "Dạng 1.3",
      title: "Phân phối Đều U(a, b) & Tổng các biến Chuẩn độc lập",
      frequency: "Ra ở HK241 (Câu 2) & HK233 (Câu 3–4)",
      recognize: "Đề cho X ~ U(a, b) hỏi E(X̄), phân vị t₀ ứng với p%, hoặc cho n biến độc lập Xᵢ ~ N(μ, σ²) hỏi phân phối của tổng S = ΣXᵢ.",
      steps: [
        "Với X ~ U(a, b): E(X̄) = E(X) = (a + b) / 2; V(X) = (b − a)² / 12.",
        "Tìm phân vị mức p của U(a, b): giải (t₀ − a) / (b − a) = p ⇒ t₀ = a + p·(b − a).",
        "Tổng n biến độc lập cùng phân phối Chuẩn N(μ, σ²): S = ΣXᵢ ~ N(n·μ, n·σ²) (CHÍNH XÁC, không cần xấp xỉ CLT)."
      ],
      casio580: [
        "Phân phối đều U(0, 20), tìm t₀ mức 80%: bấm `0 + 0.8 × (20 - 0)` [=] → 16.",
        "Tổng 17 quả lê N(500, 30²): kỳ vọng `17 × 500 = 8500`; phương sai `17 × 30² = 15300` (KHÔNG nhân 30, phải bình phương σ trước rồi nhân n!)."
      ],
      casio570: "Tính trực tiếp trên chế độ [MODE] [1] (COMP).",
      example: "HK241 (Câu 2): Tổng 17 quả lê từ N(500, 30²) có phân phối chuẩn N(8500, 15300). HK233 (Câu 4): U(0, 20), 80% đi trễ ít hơn t₀ = 0.8 × 20 = 16 phút.",
      trap: "Bẫy hay nhầm nhất ở câu tổng chuẩn: phương sai của tổng là n·σ² = 17 × 900 = 15300, rất nhiều bạn chọn nhầm 17 × 30 = 510 hoặc giữ nguyên 900!",
      questionIds: ["hk241-q02", "hk233-q03", "hk233-q04"]
    },
    {
      id: "c1-d4",
      chapterId: "ch1",
      code: "Dạng 1.4",
      title: "Phân phối Nhị thức B(n, p) kết hợp CDF / Chuẩn / Mũ",
      frequency: "Xuất hiện ở 4/5 đề thật (HK251, HK243, HK242, HK241)",
      recognize: "Khảo sát n đối tượng độc lập (khách hàng, phép đo, sinh viên, quả lê, linh kiện), hỏi xác suất có đúng k, từ a đến b, hoặc ít nhất k đối tượng thỏa tính chất nào đó.",
      steps: [
        "Bước 1 (Tìm xác suất thành công p của 1 phép thử): Tính p từ bảng PMF, từ F(x), từ phân phối Chuẩn Φ((c−μ)/σ), hoặc từ phân phối Mũ e^(−λt). Lưu p vào biến A (không làm tròn!).",
        "Bước 2 (Đặt biến nhị thức): Số đối tượng thỏa mãn K ~ B(n, p).",
        "Bước 3 (Tính xác suất): P(K = k) = C(n, k)·p^k·(1 − p)^(n−k). Với \"từ a đến b\" cộng tổng Σ_{k=a}^{b}; với \"ít nhất 2\" dùng biến cố đối 1 − P(K = 0) − P(K = 1)."
      ],
      casio580: [
        "CÁCH 1 (Nhanh nhất — dùng phím tổng Σ trên mọi máy): Lưu p vào [A]. Bấm [SHIFT] [x] (hoặc phím [Σ] — [SHIFT] [log] trên 580VN X).",
        "Ví dụ HK242 Câu 4 (n = 6, 1 ≤ k ≤ 3): nhập `Σ( 6 [nCr] X × A^X × (1 - A)^(6 - X) , 1 , 3 )` [=] → 0.0020.",
        "CÁCH 2 (Chế độ Distribution trên fx-580VN X): [MENU] → [7] (Distribution) → [4] (Binomial PD cho P(K=k)) hoặc bấm mũi tên xuống → [1] (Binomial CD cho P(K ≤ k)) → [2] (Variable) → nhập x, N, p [=].",
        "Mẹo tính p từ Chuẩn (HK241 Câu 3, P(X < 410)): [MENU] → [7] → [2] (Normal CD) → Lower = `-1E99`, Upper = `410`, σ = `30`, μ = `500` [=] → 0.0013499."
      ],
      casio570: "fx-570VN PLUS không có menu Distribution 7, nhưng tính cực nhanh bằng phím tổng [SHIFT] [log] (Σ) và tổ hợp [SHIFT] [÷] (nCr). Để tính Φ(z) trên 570VN PLUS: [MODE] [3] (STAT) → [AC] → [SHIFT] [1] → [5] (Distr) → [1] (P() nhập z [=].",
      example: "HK251 (Câu 4): p = 0.39, n = 12, P(K ≥ 11) = Σ_{X=11}^{12} C(12, X)·0.39^X·0.61^(12−X) = 0.0002.",
      trap: "Đọc thật kỹ \"ít hơn / lớn hơn\" (P(K ≥ 2) = 1 − P(K ≤ 1), KHÔNG phải 1 − P(K ≤ 2)!) và tuyệt đối không làm tròn p khi đưa vào lũy thừa cao như p¹¹ hay (1−p)¹⁷.",
      questionIds: ["hk251-q04", "hk243-q04", "hk242-q04", "hk241-q01", "hk241-q03", "botro-q08"]
    },
    {
      id: "c1-d5",
      chapterId: "ch1",
      code: "Dạng 1.5",
      title: "Phân phối Poisson – Mũ Exp(λ) & Định lý Giới hạn Trung tâm (CLT)",
      frequency: "Xuất hiện ở 4/5 đề thật (HK251, HK243, HK242, HK233)",
      recognize: "(a) Poisson/Mũ: có tốc độ λ sự kiện/giờ, hỏi xác suất không có sự kiện trong t phút hoặc sự kiện kế tiếp xảy ra trong t phút. (b) CLT: cho cỡ mẫu lớn n (35, 39, 57, 85), hỏi xác suất trung bình mẫu X̄ lớn/nhỏ hơn một ngưỡng c.",
      steps: [
        "Poisson – Mũ: QUY ĐỔI CÙNG ĐƠN VỊ THỜI GIAN (phút → giờ: chia 60) để tính μ_t = λ·t. P(N = 0) = e^(−λt); P(chờ ≤ t) = 1 − e^(−λt); tính không nhớ P(X > s+t | X > s) = e^(−λt); phân vị mức p của Exp(λ): t = −ln(1 − p)/λ.",
        "Định lý Giới hạn Trung tâm (CLT): Xác định kỳ vọng μ và phương sai σ² của 1 cá thể.",
        "Chuẩn hóa: Z = (c − μ) / (σ / √n) = (c − μ) / √(σ² / n). Sau đó P(X̄ < c) = Φ(Z) và P(X̄ > c) = 1 − Φ(Z)."
      ],
      casio580: [
        "Tính Mũ/Poisson: bấm `1 - e^(-2.5 × 0.5)` [=] → 0.7135 (dùng [SHIFT] [ln] cho e^□).",
        "Tính CLT trực tiếp không cần tra bảng Z trên fx-580VN X: [MENU] → [7] (Distribution) → [2] (Normal CD).",
        "Ví dụ HK251 Câu 6 (P(X̄ < 42), n = 57, μ = 41.4, σ = 4.1): nhập Lower = `-1E99`, Upper = `42`, σ = `4.1 ÷ √57`, μ = `41.4` [=] → 0.8654 ngay lập tức!",
        "Ví dụ HK243 Câu 5 (P(X̄ > 5), n = 85, μ = 1, σ² = 100π²/3): nhập Lower = `5`, Upper = `1E99`, σ = `√(100×π²÷3÷85)`, μ = `1` [=] → 0.0210."
      ],
      casio570: "fx-570VN PLUS: tính Z lưu vào [A], sau đó vào [MODE] [3] → [AC] → [SHIFT] [1] → [5] (Distr) → [1] `P(A)` cho P(X̄ < c) hoặc [3] `R(A)` cho P(X̄ > c).",
      example: "HK251 (Câu 5–6): 30 phút = 0.5h ⇒ 1 − e^(−1.25) = 0.7135; CLT n = 57 ⇒ Z = 1.1049 ⇒ Φ(Z) = 0.8654.",
      trap: "2 lỗi cực kỳ phổ biến: (1) Quên đổi phút sang giờ khi nhân λ·t; (2) Quên chia √n trong mẫu số σ/√n của công thức CLT.",
      questionIds: ["hk251-q05", "hk251-q06", "hk243-q05", "hk243-q06", "hk242-q05", "hk233-q05", "botro-q06", "botro-q07"]
    },

    // ==================== CHƯƠNG 2 ====================
    {
      id: "c2-d1",
      chapterId: "ch2",
      code: "Dạng 2.1",
      title: "Kiểm định & KTC Trung bình 1 mẫu từ dữ liệu thô (t-test)",
      frequency: "Ra ở HK251 (Câu 7–9), HK243 (Câu 7–9), HK241 (Câu 4–7)",
      recognize: "Đề liệt kê trực tiếp n số liệu thô (n = 3, 5, 8...), tổng thể phân phối chuẩn, CHƯA BIẾT σ, hỏi lập giả thuyết H₀/H₁, phân phối thống kê (Student df = n − 1), tính T và KTC cho μ.",
      steps: [
        "Bước 1 (Giả thuyết): Đọc câu khẳng định/tuyên bố để đặt H₁ (> / < / ≠), dấu = luôn nằm ở H₀. Luôn viết tham số μ (không viết x̄).",
        "Bước 2 (Tính x̄ và s bằng máy tính): Nhập n số vào chế độ Thống kê 1 biến, đọc x̄ và Sx (độ lệch chuẩn mẫu hiệu chỉnh chia n − 1).",
        "Bước 3 (Thống kê T): T = (x̄ − μ₀) / (Sx / √n), có phân phối Student với bậc tự do df = n − 1.",
        "Bước 4 (Khoảng tin cậy): Tra bảng Student giá trị t(α/2; n − 1). KTC = [x̄ − t·(Sx/√n) , x̄ + t·(Sx/√n)]."
      ],
      casio580: [
        "Bấm [MENU] → [6] (Statistics) → [1] (1-Variable). Nhập từng số liệu mẫu, mỗi số bấm [=].",
        "Bấm [OPTN] → [2] (1-Variable Calc) để xem x̄ và Sx (QUAN TRỌNG: lấy Sx, tuyệt đối KHÔNG lấy σx!).",
        "Bấm [AC] để ra màn hình tính toán ngay trong chế độ STAT (dữ liệu vẫn còn lưu).",
        "Tính T không làm tròn trung gian: bấm phím phân số → tử số: [OPTN] → [↓] → [2] (Variable) → [2] (`x̄`) trừ `μ₀`; mẫu số: [OPTN] → [↓] → [2] → [4] (`Sx`) `÷ √n` [=].",
        "Tính cận dưới/cận trên KTC: bấm `x̄ - t_crit × Sx ÷ √n` [=], rồi đổi dấu `-` thành `+` [=]."
      ],
      casio570: "fx-570VN PLUS: [MODE] [3] (STAT) → [1] (1-VAR) → nhập số liệu → [AC] → [SHIFT] [1] → [4] (Var) → chọn `2` (x̄) và `4` (sx) để tính trực tiếp.",
      example: "HK251 (Câu 7–9): Mẫu {27, 27, 37, 28, 27} ⇒ x̄ = 29.2, Sx = 4.3818 ⇒ T = (29.2 − 29)/(4.3818/√5) = 0.1021; KTC 90% (df = 4, t = 2.132): [25.0222, 33.3778].",
      trap: "Bấm nhầm σx (chia n) thay vì Sx (chia n − 1) là lỗi phổ biến nhất khiến T và KTC lệch hoàn toàn so với đáp án!",
      questionIds: [
        "hk251-q07", "hk251-q08", "hk251-q09",
        "hk243-q07", "hk243-q08", "hk243-q09",
        "hk241-q04", "hk241-q05", "hk241-q06", "hk241-q07"
      ]
    },
    {
      id: "c2-d2",
      chapterId: "ch2",
      code: "Dạng 2.2",
      title: "Kiểm định Tỷ lệ 1 mẫu (Z-test) & Bẫy phân phối CHÍNH XÁC p̂",
      frequency: "Ra ở HK242 (Câu 6–8) & HK233 (Câu 6–8)",
      recognize: "Đề cho tỷ lệ chuẩn p₀ và mẫu lớn gồm n quan sát có x đối tượng thỏa điều kiện (VD: 90/349 hoặc 285/495). Thường kèm câu hỏi lý thuyết: \"Phân phối CHÍNH XÁC của tỷ lệ mẫu p̂ là gì?\".",
      steps: [
        "Bước 1 (Giả thuyết): Dùng tham số p (KHÔNG dùng p̂!). H₀: p = p₀ và H₁: p > p₀ (hoặc < p₀, ≠ p₀).",
        "Bước 2 (Câu bẫy lý thuyết): Tỷ lệ mẫu p̂ = X/n KHÔNG có phân phối chuẩn chính xác (chỉ XẤP XỈ chuẩn) và cũng KHÔNG phải Nhị thức B(n, p₀) (vì B(n, p₀) là của X, không phải X/n) ⇒ Chọn \"Các câu còn lại đều sai\".",
        "Bước 3 (Thống kê Z): Tính p̂ = x / n. Dưới H₀, mẫu số PHẢI dùng p₀: Z = (p̂ − p₀) / √[p₀(1 − p₀) / n]."
      ],
      casio580: [
        "Vào [MENU] → [1] (Calculate).",
        "Nhập nguyên 1 biểu thức phân số không làm tròn: `(90 ÷ 349 - 0.25) ÷ √(0.25 × 0.75 ÷ 349)` [=] → 0.3400.",
        "Với HK233 Câu 8: `(285 ÷ 495 - 0.762) ÷ √(0.762 × (1 - 0.762) ÷ 495)` [=] → −9.7301."
      ],
      casio570: "Bấm tương tự trên chế độ [MODE] [1] (COMP) bằng phím phân số.",
      example: "HK242 (Câu 6–8): H₀: p = 0.25, H₁: p > 0.25; Phân phối CHÍNH XÁC của p̂ → Các câu còn lại đều sai; Z = 0.34.",
      trap: "3 bẫy liên tiếp: (1) Viết H₀ dùng p̂ thay vì p; (2) Chọn nhầm B(n, p₀) hoặc Normal cho \"phân phối CHÍNH XÁC của p̂\"; (3) Thay nhầm p̂ vào mẫu số SE khi tính Z kiểm định (kiểm định bắt buộc dùng p₀!).",
      questionIds: ["hk242-q06", "hk242-q07", "hk242-q08", "hk233-q06", "hk233-q07", "hk233-q08"]
    },
    {
      id: "c2-d3",
      chapterId: "ch2",
      code: "Dạng 2.3",
      title: "Tìm Cỡ mẫu tối thiểu n (Trung bình & Tỷ lệ — Bảng Z Bách Khoa)",
      frequency: "XUẤT HIỆN 5/5 ĐỀ THẬT (100% có trong đề thi!)",
      recognize: "Đề hỏi \"Cần khảo sát/kiểm tra tối thiểu bao nhiêu... để sai số ước lượng của KTC (90%/95%/99%) không vượt quá ε?\".",
      steps: [
        "Trường hợp 1 (Ước lượng trung bình μ, biết σ): n ≥ (z(α/2) · σ / ε)².",
        "Trường hợp 2 (Ước lượng tỷ lệ p, chưa có p*): dùng cận an toàn p(1 − p) ≤ 0.25 ⇒ n ≥ 0.25 · (z(α/2) / ε)².",
        "Làm tròn: LUÔN LÀM TRÒN LÊN số nguyên gần nhất (VD: 387.30 → 388; 43.23 → 44; 665.64 → 666)."
      ],
      casio580: [
        "QUY ƯỚC VÀNG BẢNG Z BÁCH KHOA (2 chữ số thập phân): 90% → z = 1.64; 95% → z = 1.96; 99% → z = 2.58.",
        "Bài toán trung bình (HK251 Câu 10, 90%, σ = 2.4, ε = 0.2): bấm `(1.64 × 2.4 ÷ 0.2)²` [=] → 387.3024 ⇒ chọn 388.",
        "Bài toán tỷ lệ (HK242 Câu 9, 99%, ε = 0.05): bấm `0.25 × (2.58 ÷ 0.05)²` [=] → 665.64 ⇒ chọn 666."
      ],
      casio570: "Bấm trực tiếp trên [MODE] [1] (COMP). Nếu kết quả chênh 1–2 đơn vị với đáp án, kiểm tra ngay giữa z = 1.64 vs 1.645 (90%) và z = 2.58 vs 2.576 (99%).",
      example: "HK233 (Câu 9): 90%, ε = 0.01 ⇒ 0.25 × (1.64 / 0.01)² = 6724 (khớp chính xác đáp án A; nếu dùng 1.645 sẽ ra 6764 sai!).",
      trap: "Dùng z chính xác 1.6449 / 2.5758 thay vì bảng Z 2 chữ số (1.64 / 2.58) của Khoa KHƯD sẽ bị lệch đáp án ở đề HK251, HK242 và HK233!",
      questionIds: ["hk251-q10", "hk243-q10", "hk242-q09", "hk241-q08", "hk233-q09"]
    },
    {
      id: "c2-d4",
      chapterId: "ch2",
      code: "Dạng 2.4",
      title: "Kiểm định & KTC Phương sai 1 mẫu (Chi-bình phương χ²)",
      frequency: "Trọng tâm củng cố trong Hướng dẫn Ôn tập MT2013",
      recognize: "Đề cho cỡ mẫu n, độ lệch chuẩn mẫu s từ tổng thể chuẩn, kiểm định H₀: σ² = σ₀² hoặc xây dựng KTC cho σ² (hoặc σ).",
      steps: [
        "Bước 1 (Thống kê Q): Q = (n − 1)·s² / σ₀², tuân theo phân phối χ²(df = n − 1).",
        "Bước 2 (Miền bác bỏ không đối xứng): Đuôi phải Q > χ²(α; n − 1); đuôi trái Q < χ²(1 − α; n − 1); hai phía Q < χ²(1 − α/2) hoặc Q > χ²(α/2).",
        "Bước 3 (KTC cho σ²): [(n − 1)·s² / χ²(α/2; n − 1) , (n − 1)·s² / χ²(1 − α/2; n − 1)]. Nếu đề hỏi KTC cho độ lệch chuẩn σ thì lấy căn bậc hai 2 cận."
      ],
      casio580: [
        "Tính tử số (n − 1)·s² rồi lưu vào [A]: VD `15 × 2.4²` → [STO] [A] (= 86.4).",
        "Thống kê kiểm định: bấm `A ÷ 4` [=] → 21.6.",
        "KTC 95%: cận dưới `A ÷ 27.4884` [=] → 3.1431; cận trên `A ÷ 6.2621` [=] → 13.7973."
      ],
      casio570: "Tính tương tự trên chế độ [MODE] [1].",
      example: "Bổ trợ (Câu 9): n = 16, s = 2.4, σ₀² = 4 ⇒ Q = 21.6 < 24.9958 (chưa bác bỏ H₀); KTC 95% cho σ²: [3.1431, 13.7973].",
      trap: "Cẩn thận thứ tự chia: chia cho giá trị χ² LỚN hơn χ²(α/2) để ra cận DƯỚI, chia cho giá trị χ² NHỎ hơn χ²(1 − α/2) để ra cận TRÊN; và nhớ đọc kỹ đề hỏi σ² hay σ!",
      questionIds: ["botro-q09"]
    },

    // ==================== CHƯƠNG 3 ====================
    {
      id: "c3-d1",
      chapterId: "ch3",
      code: "Dạng 3.1",
      title: "So sánh 2 Trung bình Độc lập (t-gộp & t-Welch)",
      frequency: "Ra ở HK251 (Câu 11–13) & HK243 (Câu 11–14)",
      recognize: "Hai nhóm đối tượng hoàn toàn tách biệt (n₁, x̄₁, s₁ và n₂, x̄₂, s₂), chưa biết σ₁, σ₂. Hỏi sai số chuẩn SE của hiệu trung bình, loại kiểm định, thống kê T và miền bác bỏ.",
      steps: [
        "Bước 1 (Phương sai gộp — khi giả thiết σ₁ = σ₂ hoặc theo chuẩn t-gộp MT2013): sₚ² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²] / (n₁ + n₂ − 2).",
        "Bước 2 (Sai số chuẩn & Thống kê T): SE = √[sₚ² · (1/n₁ + 1/n₂)]; T = (x̄₁ − x̄₂) / SE, bậc tự do df = n₁ + n₂ − 2.",
        "Bước 3 (Miền bác bỏ): Nếu H₁: μ₁ < μ₂ ⇒ (−∞, −t(α; df)); nếu H₁: μ₁ > μ₂ ⇒ (t(α; df), +∞). (Trường hợp không bằng nhau dùng Welch: SE = √(s₁²/n₁ + s₂²/n₂))."
      ],
      casio580: [
        "Tính sₚ² và lưu ngay vào [A] (VD HK251: n₁=8, s₁=4.9, n₂=11, s₂=3.4): bấm `(7 × 4.9² + 10 × 3.4²) ÷ 17` → [STO] [A].",
        "Tính SE và lưu vào [B]: bấm `√(A × (1 ÷ 8 + 1 ÷ 11))` → [STO] [B] (= 1.8981).",
        "Tính thống kê T: bấm `(33 - 34) ÷ B` [=] → −0.5268."
      ],
      casio570: "Bấm y hệt bằng [SHIFT] [RCL] (STO) lưu vào biến A và B để không bị sai số làm tròn trung gian.",
      example: "HK243 (Câu 11–14): n₁=15, x̄₁=18, s₁=7.2; n₂=10, x̄₂=16, s₂=7.4 ⇒ SE = 2.9716, T = 0.6730, df = 23, α = 0.01 (1 phía phải) ⇒ miền bác bỏ (2.5, ∞).",
      trap: "Nhớ giữ đúng thứ tự (x̄₁ − x̄₂) theo đúng chiều đề bài hỏi để không bị ngược dấu T và ngược đuôi miền bác bỏ. Kiểm tra cả SE gộp nếu đề không ghi rõ σ₁ = σ₂ (như HK251).",
      questionIds: ["hk251-q11", "hk251-q12", "hk251-q13", "hk243-q11", "hk243-q12", "hk243-q13", "hk243-q14"]
    },
    {
      id: "c3-d2",
      chapterId: "ch3",
      code: "Dạng 3.2",
      title: "So sánh 2 Trung bình Mẫu Cặp đôi (t-cặp & Z-cặp biết σ_D)",
      frequency: "Ra dày ở 3 đề liên tiếp: HK242, HK241 & HK233!",
      recognize: "Đo 2 lần trên CÙNG một nhóm đối tượng (Trước – Sau trên cùng 8 người; 5 lập trình viên cùng viết 2 ngôn ngữ). CỰC KỲ CHÚ Ý xem đề có cho sẵn độ lệch chuẩn chênh lệch σ_D hay không!",
      steps: [
        "Bước 1 (Tạo dãy hiệu): Tính dᵢ = Xᵢ − Yᵢ cho từng cặp i = 1..n (nhập thẳng biểu thức trừ vào bảng STAT của Casio!).",
        "Bước 2 (Phân nhánh t-cặp hay Z-cặp):",
        "• Nếu CHƯA BIẾT σ_D (HK242, HK233): Dùng t-test mẫu cặp (df = n − 1). SE = S_d / √n; T = d̄ / SE; KTC = d̄ ± t(α/2; n − 1)·SE.",
        "• Nếu ĐÃ BIẾT σ_D (HK241: cho σ_D = 1.4): Dùng Z-test mẫu cặp! SE = σ_D / √n; Z = d̄ / SE; KTC = d̄ ± z(α/2)·SE."
      ],
      casio580: [
        "MẸO CỰC NHANH — KHÔNG CẦN NHẨM HIỆU dᵢ BẰNG TAY: Vào [MENU] → [6] (Statistics) → [1] (1-Variable).",
        "Ở mỗi dòng i, nhập thẳng `Xᵢ - Yᵢ` rồi bấm [=] (VD dòng 1: `162.9 - 127.8` [=], máy tự lưu 35.1!). Nhập đủ n dòng.",
        "Bấm [OPTN] → [2] (1-Variable Calc) để đọc ngay `x̄` (chính là d̄) và `Sx` (chính là s_d).",
        "Bấm [AC], tính `T = x̄ ÷ (Sx ÷ √n)` (nếu t-cặp) hoặc `Z = x̄ ÷ (σ_D ÷ √n)` (nếu Z-cặp).",
        "Tính KTC ngay bằng `x̄ ± t_crit × Sx ÷ √n` (hoặc `x̄ ± z_crit × σ_D ÷ √n`)."
      ],
      casio570: "fx-570VN PLUS: [MODE] [3] → [1] (1-VAR) → nhập thẳng `Xᵢ - Yᵢ` [=] cho từng dòng → [AC] → [SHIFT] [1] → [4] (Var) lấy `x̄` và `sx`.",
      example: "So sánh HK241 vs HK233: cùng bài toán 5 lập trình viên 2 ngôn ngữ, nhưng HK241 cho σ_D = 1.4 ⇒ Z-test cặp (SE = 1.4/√5 = 0.6261, miền bác bỏ (−∞, −1.64)), còn HK233 không cho σ_D ⇒ t-test cặp (df = 4, miền bác bỏ (−∞, −2.132)).",
      trap: "BẪY ĐỌC LƯỚT: Đừng thấy \"mẫu cặp n = 5 nhỏ\" là chọn ngay t-test mà quên kiểm tra câu \"với độ lệch chuẩn chênh lệch là 1.4 phút\" (HK241 Câu 18–22)!",
      questionIds: [
        "hk242-q10", "hk242-q11", "hk242-q12", "hk242-q13",
        "hk241-q18", "hk241-q19", "hk241-q20", "hk241-q21", "hk241-q22",
        "hk233-q14", "hk233-q15", "hk233-q16", "hk233-q17"
      ]
    },
    {
      id: "c3-d3",
      chapterId: "ch3",
      code: "Dạng 3.3",
      title: "So sánh 2 Tỷ lệ (Z-test gộp) & KTC / Chiều dài KTC (SE không gộp)",
      frequency: "Ra ở HK251 (Câu 14) & HK231 (Câu 16–20)",
      recognize: "Hai mẫu lớn độc lập cho (x₁/n₁) và (x₂/n₂) (VD: 25/35 vs 40/47 hoặc 13/148 vs 12/414). Hỏi SE dưới H₀, thống kê Z, KTC hoặc chiều dài KTC cho p₁ − p₂.",
      steps: [
        "Bước 1 (Tính tỷ lệ mẫu): p̂₁ = x₁ / n₁; p̂₂ = x₂ / n₂.",
        "Bước 2 (Khi KIỂM ĐỊNH H₀: p₁ = p₂ → DÙNG SE GỘP): p̂ = (x₁ + x₂)/(n₁ + n₂); SE₀ = √[p̂(1 − p̂)(1/n₁ + 1/n₂)]; Z = (p̂₁ − p̂₂) / SE₀.",
        "Bước 3 (Khi XÂY DỰNG KTC hoặc CHIỀU DÀI KTC → DÙNG SE KHÔNG GỘP): SE_CI = √[p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂]. KTC = (p̂₁ − p̂₂) ± z(α/2)·SE_CI; Chiều dài KTC = 2·z(α/2)·SE_CI."
      ],
      casio580: [
        "Lưu p̂₁ vào [A], p̂₂ vào [B], p̂ gộp vào [C]: `13 ÷ 148` [STO] [A]; `12 ÷ 414` [STO] [B]; `(13 + 12) ÷ (148 + 414)` [STO] [C].",
        "Tính SE₀ (kiểm định) lưu vào [D]: `√(C × (1 - C) × (1 ÷ 148 + 1 ÷ 414))` [STO] [D] (= 0.0197).",
        "Tính Z: `(A - B) ÷ D` [=] → 2.9806.",
        "Tính SE_CI (KTC) lưu vào [E]: `√(A(1 - A) ÷ 148 + B(1 - B) ÷ 414)` [STO] [E]. Sau đó bấm `A - B - 2.576 × E` và `+` để ra 2 cận KTC 99% (hoặc `2 × 1.96 × E` để ra chiều dài KTC 95%)."
      ],
      casio570: "Dùng [SHIFT] [RCL] (STO) lưu lần lượt vào A, B, C, D, E tương tự.",
      example: "HK251 (Câu 14): 25/35 và 40/47 ⇒ chiều dài KTC 95% = 2 × 1.96 × 0.09234 = 0.3620. HK231 (Câu 16–20): SE₀ = 0.0197, Z = 2.9806, KTC 99% = [−0.0048, 0.1225].",
      trap: "NHẦM LẪN CHÍ MẠNG: Dùng SE gộp cho KTC (hoặc ngược lại dùng SE không gộp cho kiểm định H₀) đều cho ra phương án bẫy đã được gài sẵn trong đề!",
      questionIds: ["hk251-q14", "botro-q01", "botro-q02", "botro-q03", "botro-q04", "botro-q05"]
    },
    {
      id: "c3-d4",
      chapterId: "ch3",
      code: "Dạng 3.4",
      title: "So sánh 2 Phương sai (F-test & Công thức đảo bậc tự do)",
      frequency: "Nội dung củng cố trong Hướng dẫn Ôn tập MT2013",
      recognize: "Hai mẫu chuẩn độc lập cho (n₁, s₁) và (n₂, s₂), kiểm định độ đồng đều / phương sai bằng nhau H₀: σ₁² = σ₂².",
      steps: [
        "Bước 1 (Thống kê F): F = s₁² / s₂², tuân theo phân phối Fisher F(u = n₁ − 1, v = n₂ − 1).",
        "Bước 2 (Tra cận trái bằng công thức đảo bậc tự do): f(1 − α/2; u, v) = 1 / f(α/2; v, u).",
        "Bước 3 (Kết luận): Với kiểm định hai phía, bác bỏ H₀ nếu F < f(1 − α/2; u, v) hoặc F > f(α/2; u, v)."
      ],
      casio580: [
        "Tính F: bấm `3.2² ÷ 2.1²` [=] → 2.3220 (NHỚ BÌNH PHƯƠNG nếu đề cho độ lệch chuẩn s₁, s₂!).",
        "Tính cận dưới: bấm `1 ÷ 3.6209` [=] → 0.2762 (lấy f(α/2; v, u) đã đảo cặp bậc tự do!)."
      ],
      casio570: "Bấm trực tiếp trên chế độ [MODE] [1].",
      example: "Bổ trợ (Câu 10): n₁ = 11, s₁ = 3.2; n₂ = 13, s₂ = 2.1 ⇒ F = 2.3220; f(0.975; 10, 12) = 1 / f(0.025; 12, 10) = 0.2762.",
      trap: "Đừng quên bình phương s₁, s₂ (lấy s₁/s₂ là sai ngay!), và đừng đảo nhầm thứ tự bậc tự do (u, v) khi tra bảng F.",
      questionIds: ["botro-q10"]
    },

    // ==================== CHƯƠNG 4 ====================
    {
      id: "c4-d1",
      chapterId: "ch4",
      code: "Dạng 4.1",
      title: "Lập bảng ANOVA từ dữ liệu thô / bảng khuyết, tính SST, SSB, F",
      frequency: "XUẤT HIỆN 5/5 ĐỀ THẬT (2–3 câu/đề)",
      recognize: "Đề cho bảng số liệu 3 nhóm (Lô 1–3, Nhãn hiệu 1–3, Thuật toán 1–3) HOẶC bảng ANOVA bị khuyết một vài ô (như HK243). Hỏi SST (hoặc SSB), thống kê F và miền bác bỏ.",
      steps: [
        "Bước 1 (Từ dữ liệu thô): Nhập từng nhóm j vào Casio để lấy tổng nhóm Tⱼ và tổng bình phương nhóm Σyⱼ² (hoặc cộng tổng chung T = ΣTⱼ và ΣΣyᵢⱼ²).",
        "Bước 2 (Công thức tách tổng bình phương): SST = ΣΣyᵢⱼ² − T²/N; SSB = Σ(Tⱼ² / nⱼ) − T²/N; SSE = SST − SSB.",
        "Bước 3 (Bảng ANOVA): dfB = k − 1, dfE = N − k, dfT = N − 1; MSB = SSB / dfB; MSE = SSE / dfE; F = MSB / MSE.",
        "Bước 4 (Miền bác bỏ): ANOVA luôn là kiểm định đuôi PHẢI: [f(α; k − 1, N − k), +∞)."
      ],
      casio580: [
        "QUY TRÌNH BẤM ANOVA SIÊU TỐC KHÔNG NHẦM (3 nhóm, lưu 6 biến):",
        "Vào [MENU] → [6] → [1] (1-Variable), nhập Nhóm 1 → [OPTN] → [2] → ghi lại `Σx` (= T₁) và `Σx²` (= Q₁). Lưu T₁ vào [A], Q₁ vào [D].",
        "Xóa dữ liệu ([OPTN] → [3] Data → nhập đè), làm tương tự Nhóm 2 (lưu T₂ vào [B], cộng dồn Q₂ vào [D]) và Nhóm 3 (lưu T₃ vào [C], cộng dồn Q₃ vào [D]).",
        "Hoặc nhanh hơn: nhập TẤT CẢ N số vào 1 lần để đọc ngay `Σx` (= T) và `Σx²` (= ΣΣy²), rồi tự cộng nhẩm T₁, T₂, T₃.",
        "Bấm: `SST = ΣΣy² - T² ÷ N` → lưu [E]; `SSB = (T₁² + T₂² + T₃²) ÷ nⱼ - T² ÷ N` → lưu [F]; `MSE = (E - F) ÷ (N - k)` → lưu [M]; `F = (F ÷ (k - 1)) ÷ M` [=]!"
      ],
      casio570: "fx-570VN PLUS: [MODE] [3] → [1] (1-VAR) → nhập toàn bộ N số → [AC] → [SHIFT] [1] → [3] (Sum) lấy `1` (Σx²) và `2` (Σx). Sau đó tính T₁, T₂, T₃ để ra SSB, SSE và F.",
      example: "HK251 (Câu 15–16): T₁ = 63, T₂ = 18, T₃ = 45, T = 126, ΣΣy² = 1336 ⇒ SST = 277.6, SSB = 205.2, SSE = 72.4, MSE = 6.0333 ⇒ F = 17.0055.",
      trap: "ĐỌC KỸ ĐỀ HỎI SST HAY SSB! HK251/243/242/241 hỏi SST (biến thiên toàn phần), nhưng HK233 Câu 18 hỏi SSB (biến thiên giữa các nhóm = 37.684, còn SST = 55.92 cũng nằm ngay ở phương án D làm bẫy!).",
      questionIds: [
        "hk233-q01",
        "hk251-q15", "hk251-q16",
        "hk243-q15", "hk243-q16",
        "hk242-q14", "hk242-q15",
        "hk241-q14", "hk241-q15",
        "hk233-q18", "hk233-q19", "hk233-q20"
      ]
    },
    {
      id: "c4-d2",
      chapterId: "ch4",
      code: "Dạng 4.2",
      title: "Tính Fisher LSD & Khoảng tin cậy cho hiệu trung bình (μ₁ − μ₂)",
      frequency: "XUẤT HIỆN 5/5 ĐỀ THẬT (2 câu cuối mỗi cụm ANOVA!)",
      recognize: "Ngay sau câu tính F của bảng ANOVA, đề hỏi giá trị sai khác nhỏ nhất có ý nghĩa (LSD) và khoảng tin cậy 95% cho hiệu trung bình giữa Nhóm 1 và Nhóm 2.",
      steps: [
        "Bước 1 (Tra Student hai phía): Lấy bậc tự do sai số dfE = N − k (KHÔNG phải N − 1!). Tra t(α/2; dfE) (thường α = 0.05 ⇒ tra cột 0.025).",
        "Bước 2 (Công thức Fisher LSD): LSD = t(α/2; dfE) · √[MSE · (1/n₁ + 1/n₂)]. (Nếu các nhóm cùng cỡ n₀: LSD = t · √(2·MSE / n₀)).",
        "Bước 3 (KTC cho μ₁ − μ₂): Tính x̄₁ = T₁ / n₁ và x̄₂ = T₂ / n₂. KTC 95% = [(x̄₁ − x̄₂) − LSD , (x̄₁ − x̄₂) + LSD]."
      ],
      casio580: [
        "Giữ nguyên giá trị MSE đã lưu ở ô nhớ [M] từ Dạng 4.1 (không làm tròn!).",
        "Bấm LSD và lưu vào [Y]: `t_crit × √(M × (1 ÷ n₁ + 1 ÷ n₂))` → [STO] [Y].",
        "Tính KTC cho μ₁ − μ₂: bấm `(T₁ ÷ n₁ - T₂ ÷ n₂) - Y` [=] (cận dưới), rồi đổi `- Y` thành `+ Y` [=] (cận trên)."
      ],
      casio570: "Dùng chính giá trị MSE đang lưu trong [M] (bấm [ALPHA] [M]) để tránh sai số ở chữ số thập phân thứ 4.",
      example: "HK251 (Câu 17–18): dfE = 12 ⇒ t(0.025; 12) = 2.179; MSE = 6.0333 ⇒ LSD = 3.3851; x̄₁ − x̄₂ = 12.6 − 3.6 = 9 ⇒ KTC 95% = [5.6149, 12.3851].",
      trap: "3 bẫy hay gặp: (1) Tra nhầm t(α; dfE) một phía thay vì t(α/2; dfE) hai phía; (2) Dùng nhầm dfT = N − 1 thay vì dfE = N − k; (3) Quên nhân 2 trong 1/n₁ + 1/n₂ = 2/n₀.",
      questionIds: [
        "hk251-q17", "hk251-q18",
        "hk243-q17", "hk243-q18",
        "hk242-q16", "hk242-q17",
        "hk241-q16", "hk241-q17",
        "hk233-q21", "hk233-q22"
      ]
    },

    // ==================== CHƯƠNG 5 ====================
    {
      id: "c5-d1",
      chapterId: "ch5",
      code: "Dạng 5.1",
      title: "Tính Sₓₓ, Sᵧᵧ, Sₓᵧ, Hệ số r / R², Hệ số góc β̂₁ & Hệ số chặn β̂₀",
      frequency: "XUẤT HIỆN 5/5 ĐỀ THẬT (2–3 câu/đề)",
      recognize: "Đề cho sẵn 6 con số: n, Σxᵢ, Σyᵢ, Σxᵢ², Σyᵢ², Σxᵢyᵢ. Hỏi hệ số tương quan r, hệ số xác định R², ý nghĩa khi x tăng 1 đơn vị (β̂₁), và hệ số chặn β̂₀.",
      steps: [
        "Bước 1 (Tính & lưu 3 tổng bình phương hiệu — GỐC CỦA MỌI CÂU HỒI QUY): Sₓₓ = Σxᵢ² − (Σxᵢ)²/n; Sᵧᵧ = Σyᵢ² − (Σyᵢ)²/n; Sₓᵧ = Σxᵢyᵢ − (Σxᵢ)(Σyᵢ)/n.",
        "Bước 2 (Tương quan & Xác định): r = Sₓᵧ / √(Sₓₓ · Sᵧᵧ) (giữ đúng dấu của Sₓᵧ!); R² = r² = Sₓᵧ² / (Sₓₓ · Sᵧᵧ).",
        "Bước 3 (Phương trình hồi quy): β̂₁ = Sₓᵧ / Sₓₓ; β̂₀ = (Σyᵢ / n) − β̂₁ · (Σxᵢ / n). Khi x tăng 1 đơn vị, y kỳ vọng tăng (nếu β̂₁ > 0) hoặc giảm (nếu β̂₁ < 0) một lượng |β̂₁|."
      ],
      casio580: [
        "CHIẾN THUẬT LƯU 5 Ô NHỚ A, B, C, D, E TRÊN CASIO (giải sạch 4–5 câu Hồi quy trong 90 giây!):",
        "1. Bấm `Σx² - (Σx)² ÷ n` → [STO] [A]  (A = Sₓₓ).",
        "2. Bấm `Σy² - (Σy)² ÷ n` → [STO] [B]  (B = Sᵧᵧ).",
        "3. Bấm `Σxy - (Σx × Σy) ÷ n` → [STO] [C]  (C = Sₓᵧ).",
        "4. Tính r = `C ÷ √(A × B)` [=]  |  Tính R² = `C² ÷ (A × B)` [=].",
        "5. Tính β̂₁ = `C ÷ A` → [STO] [D]; Tính β̂₀ = `Σy ÷ n - D × Σx ÷ n` → [STO] [E]."
      ],
      casio570: "fx-570VN PLUS dùng [SHIFT] [RCL] (STO) lưu đúng 5 biến A (Sₓₓ), B (Sᵧᵧ), C (Sₓᵧ), D (β̂₁), E (β̂₀). Sau đó chuyển thẳng sang Dạng 5.2 mà không cần gõ lại số lớn!",
      example: "HK241 (Câu 9–10, 13): A = 3164.6316, B = 140.2226, C = −656.1011 ⇒ r = −0.9849; D = β̂₁ = −0.2073 (giảm 0.2073 đơn vị khi x tăng 1 dB); E = β̂₀ = 1.4111.",
      trap: "Chú ý dấu ÂM của Σyᵢ và Σxᵢyᵢ (như đề HK241) — luôn đặt số âm trong ngoặc khi bình phương và nhân. Đừng nhầm r với R² (R² luôn dương, còn r có thể âm!).",
      questionIds: [
        "hk233-q02",
        "hk251-q19", "hk251-q20",
        "hk243-q19",
        "hk242-q18", "hk242-q19",
        "hk241-q09", "hk241-q10", "hk241-q13",
        "hk233-q10", "hk233-q13"
      ]
    },
    {
      id: "c5-d2",
      chapterId: "ch5",
      code: "Dạng 5.2",
      title: "Tính MSE / sₑ, KTC cho hệ số góc β₁, Dự báo ŷ & Phần dư e",
      frequency: "XUẤT HIỆN 5/5 ĐỀ THẬT (2–3 câu cuối cùng mỗi đề!)",
      recognize: "Tiếp nối Dạng 5.1, hỏi phương sai sai số MSE (hoặc độ lệch chuẩn phần dư sₑ = √MSE), khoảng tin cậy (90%/95%/99%) cho β₁, dự báo ŷ(x₀) và phần dư e tại (x₀, y₀).",
      steps: [
        "Bước 1 (Sai số bình phương & MSE): SSE = Sᵧᵧ − β̂₁ · Sₓᵧ; MSE = SSE / (n − 2); Độ lệch chuẩn mẫu của phần dư sₑ = √MSE.",
        "Bước 2 (KTC cho hệ số góc β₁): SE(β̂₁) = √(MSE / Sₓₓ). Tra bảng Student với df = n − 2 (KHÔNG phải n − 1!). KTC = β̂₁ ± t(α/2; n − 2) · SE(β̂₁).",
        "Bước 3 (Dự báo & Phần dư): Giá trị dự báo ŷ = β̂₀ + β̂₁ · x₀. Phần dư e = y₀ − ŷ (lấy y quan sát TRỪ ŷ dự báo!)."
      ],
      casio580: [
        "Dùng ngay 5 biến đã lưu ở Dạng 5.1: A = Sₓₓ, B = Sᵧᵧ, C = Sₓᵧ, D = β̂₁, E = β̂₀.",
        "Tính MSE và lưu vào [F]: `(B - D × C) ÷ (n - 2)` → [STO] [F]. (Nếu đề hỏi độ lệch chuẩn phần dư sₑ thì bấm `√F` [=]).",
        "Tính SE(β̂₁) lưu vào [M]: `√(F ÷ A)` → [STO] [M].",
        "Tính KTC cho β₁: bấm `D - t_crit × M` [=] (cận dưới) và `D + t_crit × M` [=] (cận trên).",
        "Tính dự báo & phần dư tại (x₀, y₀): bấm `E + D × x₀` [=] (ra ŷ); tính ngay phần dư `y₀ - (E + D × x₀)` [=]."
      ],
      casio570: "Bấm y hệt nhờ 6 ô nhớ A, B, C, D, E, F đã lưu liên hoàn — bảo đảm sai số = 0.0000!",
      example: "HK243 (Câu 20–22): MSE = 6.4605 ⇒ sₑ = √6.4605 = 2.5417; KTC 95% β₁ (df = 16, t = 2.120): [1.3322, 1.4575]; tại x = 51, y = 103.21 ⇒ e = 103.21 − 99.7002 = 3.5098.",
      trap: "3 bẫy kinh điển: (1) Chia nhầm (n − 1) thay vì (n − 2) khi tính MSE và tra t(α/2; n − 2); (2) Quên lấy căn khi đề hỏi ĐỘ LỆCH CHUẨN phần dư sₑ (HK243 Câu 20) thay vì PHƯƠNG SAI MSE (HK242 Câu 20); (3) Lấy ŷ − y₀ bị ngược dấu phần dư!",
      questionIds: [
        "hk251-q21", "hk251-q22",
        "hk243-q20", "hk243-q21", "hk243-q22",
        "hk242-q20", "hk242-q21", "hk242-q22",
        "hk241-q11", "hk241-q12",
        "hk233-q11", "hk233-q12"
      ]
    }
  ],

  // 29 linked real-exam mini-sets (2-6 questions sharing one scenario/table, 100% of 120 questions)
  cases: [
    // Chương 1 (6 cụm bài = 26 câu)
    {
      id: "case-c1-1",
      chapterId: "ch1",
      source: "HK251 • Câu 1–6",
      tag: "PMF đồng thời + Nhị thức + Poisson + CLT",
      title: "Hành vi mua sắm 2 sản phẩm A, B (Bảng PMF)",
      flow: "Tìm c → P(Y ≥ 1 | X = 1) → E(XY) → Nhị thức (12 khách) → Poisson/Mũ (30') → CLT (57 ngày)",
      questionIds: ["hk251-q01", "hk251-q02", "hk251-q03", "hk251-q04", "hk251-q05", "hk251-q06"]
    },
    {
      id: "case-c1-2",
      chapterId: "ch1",
      source: "HK243 • Câu 1–6",
      tag: "CDF Logistic + Nhị thức + CLT + Poisson",
      title: "Mức tiếng ồn phòng thí nghiệm (Hàm Logistic)",
      flow: "Trung vị → P(X > 11 | X > 9) → V(X) → Nhị thức (5 đo) → CLT (85 đo) → Poisson (15')",
      questionIds: ["hk243-q01", "hk243-q02", "hk243-q03", "hk243-q04", "hk243-q05", "hk243-q06"]
    },
    {
      id: "case-c1-3",
      chapterId: "ch1",
      source: "HK242 • Câu 1–5",
      tag: "CDF từng mảnh x²/100 + Nhị thức + CLT",
      title: "Thời gian tự học sinh viên (Hàm F(x) = x²/100)",
      flow: "Trung vị → P(X < 3.8 | X > 2.2) → V(2X − 1) → Nhị thức (6 SV) → CLT (35 SV)",
      questionIds: ["hk242-q01", "hk242-q02", "hk242-q03", "hk242-q04", "hk242-q05"]
    },
    {
      id: "case-c1-4",
      chapterId: "ch1",
      source: "HK241 • Câu 1–3",
      tag: "Chuẩn + Tổng chuẩn + Nhị thức",
      title: "Cân nặng mẫu 17 quả lê N(500, 30²)",
      flow: "Nhận diện B(17, p) → Phân phối tổng 17 quả → P(có ít nhất 2 quả < 410g)",
      questionIds: ["hk241-q01", "hk241-q02", "hk241-q03"]
    },
    {
      id: "case-c1-5",
      chapterId: "ch1",
      source: "HK233 • Câu 3–5",
      tag: "Phân phối đều U(0, 20) + CLT",
      title: "Thời gian đi trễ của 39 nhân viên",
      flow: "Kỳ vọng E(X̄) → Ngưỡng 80% (t₀) → Xác suất CLT P(X̄ > 10.2)",
      questionIds: ["hk233-q03", "hk233-q04", "hk233-q05"]
    },
    {
      id: "case-c1-6",
      chapterId: "ch1",
      source: "Bổ trợ Đề cương MT2013",
      tag: "Phân phối Mũ Exp(λ) & Nhị thức",
      title: "Trọn bộ Phân phối Mũ (Không nhớ, Phân vị, Kết hợp B(n,p))",
      flow: "P(X > 60 | X > 20) → Trung vị t = −ln(0.5)/λ → Kết hợp 6 linh kiện độc lập",
      questionIds: ["botro-q06", "botro-q07", "botro-q08"]
    },

    // Chương 2 (6 cụm bài = 22 câu)
    {
      id: "case-c2-1",
      chapterId: "ch2",
      source: "HK251 • Câu 7–10",
      tag: "1 mẫu trung bình (t-test, n = 5)",
      title: "Kiểm định khả năng chịu tải lò xo mới",
      flow: "Lập H₀/H₁ → Bấm máy tính T → KTC 90% (df = 4) → Cỡ mẫu tối thiểu n (90%)",
      questionIds: ["hk251-q07", "hk251-q08", "hk251-q09", "hk251-q10"]
    },
    {
      id: "case-c2-2",
      chapterId: "ch2",
      source: "HK243 • Câu 7–10",
      tag: "1 mẫu trung bình (t-test, n = 3)",
      title: "Kiểm định điện áp đánh thủng tụ điện 1250 V",
      flow: "Lập H₀/H₁ (2 phía) → Tính T → KTC 95% (df = 2) → Cỡ mẫu tối thiểu n (95%)",
      questionIds: ["hk243-q07", "hk243-q08", "hk243-q09", "hk243-q10"]
    },
    {
      id: "case-c2-3",
      chapterId: "ch2",
      source: "HK241 • Câu 4–8",
      tag: "1 mẫu trung bình (t-test, n = 8)",
      title: "Kiểm định tuổi thọ vi mạch điện tử (< 549h)",
      flow: "Lập H₀/H₁ → Phân phối Student df = 7 → Tính T → KTC 99% → Cỡ mẫu n (99%)",
      questionIds: ["hk241-q04", "hk241-q05", "hk241-q06", "hk241-q07", "hk241-q08"]
    },
    {
      id: "case-c2-4",
      chapterId: "ch2",
      source: "HK242 • Câu 6–9",
      tag: "1 mẫu tỷ lệ (Z-test + Bẫy p̂)",
      title: "Tỷ lệ học sinh con một ở trường chuyên (90/349)",
      flow: "Lập H₀/H₁ → Bẫy phân phối CHÍNH XÁC p̂ → Tính Z → Cỡ mẫu n (99%, ε = 0.05)",
      questionIds: ["hk242-q06", "hk242-q07", "hk242-q08", "hk242-q09"]
    },
    {
      id: "case-c2-5",
      chapterId: "ch2",
      source: "HK233 • Câu 6–9",
      tag: "1 mẫu tỷ lệ (Z-test + Bẫy p̂)",
      title: "Tỷ lệ khách hàng hài lòng dịch vụ (285/495)",
      flow: "Lập H₀/H₁ → Bẫy phân phối CHÍNH XÁC p̂ → Tính Z → Cỡ mẫu n (90%, ε = 0.01)",
      questionIds: ["hk233-q06", "hk233-q07", "hk233-q08", "hk233-q09"]
    },
    {
      id: "case-c2-6",
      chapterId: "ch2",
      source: "Bổ trợ Đề cương MT2013",
      tag: "1 mẫu phương sai (χ²)",
      title: "Kiểm định & KTC 95% phương sai điện trở (n = 16)",
      flow: "Thống kê Q = (n−1)s²/σ₀² → So sánh χ²(0.05; 15) → KTC 95% cho σ²",
      questionIds: ["botro-q09"]
    },

    // Chương 3 (7 cụm bài = 27 câu)
    {
      id: "case-c3-1",
      chapterId: "ch3",
      source: "HK251 • Câu 11–14",
      tag: "2 mẫu độc lập t-gộp + Chiều dài KTC 2 tỷ lệ",
      title: "So sánh 2 phương pháp bảo dưỡng bê tông",
      flow: "Tính SE gộp (df = 17) → Thống kê T → Miền bác bỏ 1 phía trái → Chiều dài KTC 95% hiệu 2 tỷ lệ",
      questionIds: ["hk251-q11", "hk251-q12", "hk251-q13", "hk251-q14"]
    },
    {
      id: "case-c3-2",
      chapterId: "ch3",
      source: "HK243 • Câu 11–14",
      tag: "2 mẫu độc lập t-gộp (σ₁ = σ₂)",
      title: "So sánh 2 phương pháp điều trị hạ huyết áp",
      flow: "Tính SE gộp (df = 23) → Chọn loại kiểm định → Thống kê T → Miền bác bỏ (α = 0.01)",
      questionIds: ["hk243-q11", "hk243-q12", "hk243-q13", "hk243-q14"]
    },
    {
      id: "case-c3-3",
      chapterId: "ch3",
      source: "HK242 • Câu 10–13",
      tag: "Mẫu cặp đôi (t-test, n = 8)",
      title: "Chương trình giảm mỡ máu (Trước – Sau 3 tháng)",
      flow: "Nhận diện t-cặp → Bấm Casio dᵢ tính T → Kết luận (α = 0.01) → KTC 99% cho μ_D",
      questionIds: ["hk242-q10", "hk242-q11", "hk242-q12", "hk242-q13"]
    },
    {
      id: "case-c3-4",
      chapterId: "ch3",
      source: "HK241 • Câu 18–22",
      tag: "Mẫu cặp đôi Z-test (ĐÃ BIẾT σ_D = 1.4!)",
      title: "So sánh 2 ngôn ngữ lập trình (5 LTV — biết σ_D)",
      flow: "Bẫy chọn Z-cặp → SE = σ_D/√5 → Thống kê Z → Miền bác bỏ (−∞, −1.64) → KTC 95%",
      questionIds: ["hk241-q18", "hk241-q19", "hk241-q20", "hk241-q21", "hk241-q22"]
    },
    {
      id: "case-c3-5",
      chapterId: "ch3",
      source: "HK233 • Câu 14–17",
      tag: "Mẫu cặp đôi t-test (CHƯA BIẾT σ_D)",
      title: "So sánh 2 ngôn ngữ lập trình (5 LTV — chưa biết σ_D)",
      flow: "Chọn t-cặp (df = 4) → Thống kê T → Miền bác bỏ (−∞, −2.132) → KTC 95%",
      questionIds: ["hk233-q14", "hk233-q15", "hk233-q16", "hk233-q17"]
    },
    {
      id: "case-c3-6",
      chapterId: "ch3",
      source: "HK231 • Câu 16–20",
      tag: "So sánh 2 tỷ lệ (13/148 vs 12/414)",
      title: "Chọn máy in 3D ít sản phẩm hỏng hơn",
      flow: "SE gộp dưới H₀ → Chọn Z-test xấp xỉ chuẩn → Tính Z → Kết luận (α = 0.01) → KTC 99% không gộp",
      questionIds: ["botro-q01", "botro-q02", "botro-q03", "botro-q04", "botro-q05"]
    },
    {
      id: "case-c3-7",
      chapterId: "ch3",
      source: "Bổ trợ Đề cương MT2013",
      tag: "So sánh 2 phương sai (F-test)",
      title: "Kiểm định độ đồng đều 2 máy tiện (n₁ = 11, n₂ = 13)",
      flow: "F = s₁²/s₂² → Tính cận dưới đảo bậc tự do f(0.975; 10, 12) → Kết luận",
      questionIds: ["botro-q10"]
    },

    // Chương 4 (5 cụm bài = 22 câu)
    {
      id: "case-c4-1",
      chapterId: "ch4",
      source: "HK251 • Câu 15–18",
      tag: "ANOVA dữ liệu thô (N = 15) + Fisher LSD",
      title: "So sánh cây giống nảy mầm ở 3 lô đất đô thị",
      flow: "Tính SST → Thống kê F (df: 2, 12) → Fisher LSD → KTC 95% cho Lô 1 − Lô 2",
      questionIds: ["hk251-q15", "hk251-q16", "hk251-q17", "hk251-q18"]
    },
    {
      id: "case-c4-2",
      chapterId: "ch4",
      source: "HK243 • Câu 15–18",
      tag: "Bảng ANOVA khuyết (N = 12) + Fisher LSD",
      title: "So sánh nồng độ nitơ mặt nước ở 3 con sông",
      flow: "Điền bảng khuyết tính SST → Tính F (df: 2, 9) → Fisher LSD → KTC 95% cho Sông 1 − Sông 2",
      questionIds: ["hk243-q15", "hk243-q16", "hk243-q17", "hk243-q18"]
    },
    {
      id: "case-c4-3",
      chapterId: "ch4",
      source: "HK242 • Câu 14–17",
      tag: "ANOVA dữ liệu thô (N = 12) + Fisher LSD",
      title: "So sánh hàm lượng protein 3 nhãn hiệu thịt (12 hộp)",
      flow: "Tính SST → Thống kê F (df: 2, 9) → Fisher LSD → KTC 95% cho Loại 1 − Loại 2",
      questionIds: ["hk242-q14", "hk242-q15", "hk242-q16", "hk242-q17"]
    },
    {
      id: "case-c4-4",
      chapterId: "ch4",
      source: "HK241 • Câu 14–17",
      tag: "ANOVA dữ liệu thô (N = 15) + Fisher LSD",
      title: "So sánh hàm lượng protein 3 nhãn hiệu thịt (15 hộp)",
      flow: "Tính SST → Thống kê F (df: 2, 12) → Fisher LSD → KTC 95% cho Loại 1 − Loại 2",
      questionIds: ["hk241-q14", "hk241-q15", "hk241-q16", "hk241-q17"]
    },
    {
      id: "case-c4-5",
      chapterId: "ch4",
      source: "HK233 • Câu 1 & Câu 18–22",
      tag: "Lý thuyết ANOVA + Bẫy SSB + Miền bác bỏ F + LSD",
      title: "So sánh tốc độ thực thi 3 thuật toán (15 dự án)",
      flow: "Mục tiêu ANOVA → Tính SSB (coi chừng nhầm SST!) → Tính F → Miền bác bỏ [3.89, +∞) → LSD → KTC 95%",
      questionIds: ["hk233-q01", "hk233-q18", "hk233-q19", "hk233-q20", "hk233-q21", "hk233-q22"]
    },

    // Chương 5 (5 cụm bài = 23 câu)
    {
      id: "case-c5-1",
      chapterId: "ch5",
      source: "HK251 • Câu 19–22",
      tag: "Hồi quy đơn (n = 19, R², KTC 90%, Phần dư)",
      title: "Điện áp kích thích (x) & Tín hiệu cảm biến (y)",
      flow: "Lưu A,B,C → Tính R² → Hệ số chặn β̂₀ → KTC 90% cho β₁ (df = 17) → Phần dư tại x = 51",
      questionIds: ["hk251-q19", "hk251-q20", "hk251-q21", "hk251-q22"]
    },
    {
      id: "case-c5-2",
      chapterId: "ch5",
      source: "HK243 • Câu 19–22",
      tag: "Hồi quy đơn (n = 18, R², sₑ = √MSE, KTC 95%)",
      title: "Liều lượng thuốc (x) & Hoạt động enzyme (y)",
      flow: "Tính R² → Độ lệch chuẩn phần dư sₑ = √MSE → KTC 95% cho β₁ (df = 16) → Phần dư tại x = 51",
      questionIds: ["hk243-q19", "hk243-q20", "hk243-q21", "hk243-q22"]
    },
    {
      id: "case-c5-3",
      chapterId: "ch5",
      source: "HK242 • Câu 18–22",
      tag: "Hồi quy đơn (n = 17, r, β̂₁, MSE, KTC 90%)",
      title: "Nhiệt độ (x) & Độ võng mặt đường (y)",
      flow: "Tính r → Diễn giải β̂₁ → Phương sai sai số MSE → KTC 90% cho β₁ (df = 15) → Phần dư tại x = 41",
      questionIds: ["hk242-q18", "hk242-q19", "hk242-q20", "hk242-q21", "hk242-q22"]
    },
    {
      id: "case-c5-4",
      chapterId: "ch5",
      source: "HK241 • Câu 9–13",
      tag: "Hồi quy tương quan ÂM (n = 19, KTC 99%)",
      title: "Tiếp xúc tiếng ồn (x) & Huyết áp (y)",
      flow: "Tính r (âm) → Diễn giải β̂₁ giảm → Phương sai MSE → KTC 99% cho β₁ → Hệ số chặn β̂₀",
      questionIds: ["hk241-q09", "hk241-q10", "hk241-q11", "hk241-q12", "hk241-q13"]
    },
    {
      id: "case-c5-5",
      chapterId: "ch5",
      source: "HK233 • Câu 2 & Câu 10–13",
      tag: "Giả định hồi quy + Dự báo ŷ(35) + KTC 90%",
      title: "Độ tuổi (x) & Thu nhập nhân viên (y)",
      flow: "5 giả định hồi quy → Tìm β̂₁, β̂₀ → Dự báo thu nhập ở tuổi 35 → KTC 90% β₁ (df = 10) → Tính R²",
      questionIds: ["hk233-q02", "hk233-q10", "hk233-q11", "hk233-q12", "hk233-q13"]
    }
  ]
};
