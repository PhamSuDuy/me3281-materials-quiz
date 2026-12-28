import math
import os

# ==================== EXACT PURE-PYTHON STATISTICAL FUNCTIONS ====================
def gammaln(x):
    return math.lgamma(x)

def gammainc_lower(a, x):
    if x <= 0:
        return 0.0
    if x < a + 1.0:
        ap = a
        s = 1.0 / a
        d = s
        for _ in range(300):
            ap += 1.0
            d *= x / ap
            s += d
            if abs(d) < abs(s) * 1e-14:
                break
        return s * math.exp(-x + a * math.log(x) - gammaln(a))
    b = x + 1.0 - a
    c = 1e30
    d = 1.0 / b
    h = d
    for i in range(1, 300):
        an = -i * (i - a)
        b += 2.0
        d = an * d + b
        if abs(d) < 1e-30:
            d = 1e-30
        c = b + an / c
        if abs(c) < 1e-30:
            c = 1e-30
        d = 1.0 / d
        del_ = d * c
        h *= del_
        if abs(del_ - 1.0) < 1e-14:
            break
    return 1.0 - math.exp(-x + a * math.log(x) - gammaln(a)) * h

def betacf(a, b, x):
    qab = a + b
    qap = a + 1.0
    qam = a - 1.0
    c = 1.0
    d = 1.0 - qab * x / qap
    if abs(d) < 1e-30:
        d = 1e-30
    d = 1.0 / d
    h = d
    for m in range(1, 300):
        m2 = 2 * m
        aa = m * (b - m) * x / ((qam + m2) * (a + m2))
        d = 1.0 + aa * d
        if abs(d) < 1e-30:
            d = 1e-30
        c = 1.0 + aa / c
        if abs(c) < 1e-30:
            c = 1e-30
        d = 1.0 / d
        h *= d * c
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2))
        d = 1.0 + aa * d
        if abs(d) < 1e-30:
            d = 1e-30
        c = 1.0 + aa / c
        if abs(c) < 1e-30:
            c = 1e-30
        d = 1.0 / d
        del_ = d * c
        h *= del_
        if abs(del_ - 1.0) < 1e-14:
            break
    return h

def betainc(a, b, x):
    if x <= 0:
        return 0.0
    if x >= 1:
        return 1.0
    bt = math.exp(gammaln(a + b) - gammaln(a) - gammaln(b) + a * math.log(x) + b * math.log(1.0 - x))
    if x < (a + 1.0) / (a + b + 2.0):
        return bt * betacf(a, b, x) / a
    return 1.0 - bt * betacf(b, a, 1.0 - x) / b

def norm_cdf(z):
    return 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))

def chi2_sf(x, df):
    return 1.0 - gammainc_lower(df / 2.0, x / 2.0)

def f_sf(x, d1, d2):
    if x <= 0:
        return 1.0
    return 1.0 - betainc(d1 / 2.0, d2 / 2.0, (d1 * x) / (d1 * x + d2))

def t_sf(x, df):
    return 0.5 * betainc(df / 2.0, 0.5, df / (df + x * x))

def inv_upper(sf_fn, alpha, lo=0.0, hi=1.0):
    while sf_fn(hi) > alpha:
        hi *= 2.0
    for _ in range(100):
        mid = 0.5 * (lo + hi)
        if sf_fn(mid) > alpha:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)

# ==================== TABLE BUILDERS ====================
def build_z_table():
    rows = []
    # 0.0 to 3.4 in steps of 0.1 -> compact 35 rows
    for tenth in range(35):
        z0 = tenth / 10.0
        cells = "".join(f"<td>{norm_cdf(z0 + h / 100.0):.4f}</td>" for h in range(10))
        rows.append(f"<tr><th>{z0:.1f}</th>{cells}</tr>")
    return "\n".join(rows)

def build_t_table():
    alphas = [0.10, 0.05, 0.025, 0.01, 0.005, 0.001]
    dfs = list(range(1, 31)) + [40, 60, 120]
    # Split into 2 side-by-side halves (17 rows each) so Sheet 4 fits cleanly on ONE A4 page!
    left_dfs = dfs[:17]
    right_dfs = dfs[17:] + [None]  # None = infinity

    def fmt_row(df):
        if df is None:
            vals = [inv_upper(lambda z: 1.0 - norm_cdf(z), a) for a in alphas]
            return "<tr><th>&infin; (Z)</th>" + "".join(f"<td><b>{v:.4f}</b></td>" for v in vals) + "</tr>"
        vals = [inv_upper(lambda x: t_sf(x, df), a) for a in alphas]
        return f"<tr><th>{df}</th>" + "".join(f"<td>{v:.4f}</td>" for v in vals) + "</tr>"

    left_html = "\n".join(fmt_row(d) for d in left_dfs)
    right_html = "\n".join(fmt_row(d) for d in right_dfs)
    return left_html, right_html

def build_chi2_table():
    alphas = [0.995, 0.99, 0.975, 0.95, 0.90, 0.10, 0.05, 0.025, 0.01, 0.005]
    dfs = list(range(1, 26)) + [30]
    rows = []
    for df in dfs:
        vals = [inv_upper(lambda x: chi2_sf(x, df), a) for a in alphas]
        cells = "".join(f"<td>{v:.3f}</td>" for v in vals)
        rows.append(f"<tr><th>{df}</th>{cells}</tr>")
    return "\n".join(rows)

def build_f_table(alpha, u_list, v_list, digits=2):
    rows = []
    for v in v_list:
        cells = []
        for u in u_list:
            val = inv_upper(lambda x: f_sf(x, u, v), alpha)
            cells.append(f"<td>{val:.{digits}f}</td>")
        rows.append(f"<tr><th>{v}</th>" + "".join(cells) + "</tr>")
    return "\n".join(rows)

z_rows = build_z_table()
t_left, t_right = build_t_table()
chi2_rows = build_chi2_table()

u_f = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]
v_f05 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 24, 30, 40, 60, 120]
f05_rows = build_f_table(0.05, u_f, v_f05, digits=2)

u_f_sub = [1, 2, 3, 4, 5, 6, 8, 10, 12]
v_f025 = [4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 24, 30, 60]
f025_rows = build_f_table(0.025, u_f_sub, v_f025, digits=2)
f01_rows = build_f_table(0.01, u_f_sub, v_f025, digits=2)

u_headers = "".join(f"<th>u={u}</th>" for u in u_f)
u_sub_headers = "".join(f"<th>{u}</th>" for u in u_f_sub)

def sheet_header(num, subtitle):
    return f"""
    <header class="sheet-header">
      <div class="sh-left">
        <span class="sh-tag">MT2013 • XÁC SUẤT &amp; THỐNG KÊ</span>
        <span class="sh-title">TỜ A4 SỐ {num}/5 — {subtitle}</span>
      </div>
      <div class="sh-student">
        Họ tên SV: <span class="blank-lg"></span> MSSV: <span class="blank-sm"></span>
      </div>
    </header>
    """

html_doc = rf"""<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bộ 5 Tờ Công Thức &amp; Bảng Tra A4 — XSTK MT2013 (ĐH Bách Khoa TP.HCM)</title>
  <style>
    :root {{
      --ink: #0f2230;
      --muted: #455c6d;
      --teal: #0f5c6e;
      --teal-bg: #eaf5f8;
      --teal-bd: #b7dce6;
      --amber: #92400e;
      --amber-bg: #fffbeb;
      --amber-bd: #fcd34d;
      --green: #0f6b56;
      --green-bg: #eefaf5;
      --line: #cbd9e2;
    }}
    * {{ box-sizing: border-box; }}
    html, body {{
      margin: 0;
      padding: 0;
      background: #dce5ec;
      color: var(--ink);
      font-family: "Segoe UI", Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }}
    /* Screen toolbar (hidden when printing) */
    .toolbar {{
      position: sticky;
      top: 0;
      z-index: 50;
      background: #102331;
      color: #fff;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      box-shadow: 0 3px 12px rgba(0,0,0,0.2);
    }}
    .tb-left {{
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }}
    .tb-title {{
      font-weight: 800;
      font-size: 0.95rem;
    }}
    .tb-note {{
      font-size: 0.78rem;
      color: #b7d3e0;
    }}
    .tb-actions {{
      display: flex;
      gap: 7px;
      flex-wrap: wrap;
      align-items: center;
    }}
    .tb-btn {{
      appearance: none;
      border: 1px solid rgba(255,255,255,0.25);
      background: rgba(255,255,255,0.1);
      color: #fff;
      padding: 6px 11px;
      border-radius: 7px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
    }}
    .tb-btn:hover {{ background: rgba(255,255,255,0.2); }}
    .tb-btn.primary {{
      background: #f59e0b;
      border-color: #f59e0b;
      color: #1c1917;
    }}
    .tb-btn.primary:hover {{ background: #d97706; color: #fff; }}

    .sheets-wrap {{
      padding: 16px 10px 36px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }}

    /* Strict A4 sheet */
    .a4-sheet {{
      width: 210mm;
      height: 297mm;
      background: #fff;
      padding: 6.5mm 7.5mm 6mm;
      box-shadow: 0 8px 24px rgba(16, 35, 49, 0.18);
      display: flex;
      flex-direction: column;
      gap: 5.5px;
      overflow: hidden;
      position: relative;
      font-size: 8.2pt;
      line-height: 1.28;
    }}

    .sheet-header {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.8px solid var(--teal);
      padding-bottom: 4px;
      margin-bottom: 2px;
      gap: 8px;
    }}
    .sh-left {{ display: flex; align-items: center; gap: 6px; }}
    .sh-tag {{
      background: var(--teal);
      color: #fff;
      font-weight: 800;
      font-size: 7.4pt;
      padding: 2px 6px;
      border-radius: 4px;
      letter-spacing: 0.02em;
    }}
    .sh-title {{
      font-weight: 800;
      font-size: 8.6pt;
      color: var(--teal);
    }}
    .sh-student {{
      font-size: 7.5pt;
      color: var(--muted);
      white-space: nowrap;
    }}
    .blank-lg {{
      display: inline-block;
      width: 34mm;
      border-bottom: 1px dotted #556b7a;
      margin-right: 6px;
    }}
    .blank-sm {{
      display: inline-block;
      width: 18mm;
      border-bottom: 1px dotted #556b7a;
    }}

    h2.sec-title {{
      margin: 2px 0 3px;
      font-size: 8.6pt;
      font-weight: 800;
      color: #fff;
      background: var(--teal);
      padding: 2.5px 7px;
      border-radius: 4px;
      letter-spacing: 0.01em;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }}
    h2.sec-title span.sub {{
      font-weight: 600;
      font-size: 7.3pt;
      opacity: 0.92;
    }}

    table.ref-tbl {{
      width: 100%;
      border-collapse: collapse;
      font-size: 7.6pt;
      line-height: 1.24;
    }}
    table.ref-tbl th, table.ref-tbl td {{
      border: 1px solid var(--line);
      padding: 3px 4.5px;
      vertical-align: top;
      text-align: left;
    }}
    table.ref-tbl th {{
      background: var(--teal-bg);
      color: var(--teal);
      font-weight: 800;
    }}
    table.ref-tbl td.c-form {{
      font-family: Consolas, "Courier New", monospace;
      font-size: 7.3pt;
      color: #0b2d3b;
      background: #fbfdfe;
    }}

    .grid-2 {{
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }}
    .grid-3 {{
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 5.5px;
    }}

    .box {{
      border: 1px solid var(--line);
      border-radius: 5px;
      padding: 4.5px 6px;
      background: #fff;
    }}
    .box-teal {{
      background: var(--teal-bg);
      border-color: var(--teal-bd);
    }}
    .box-green {{
      background: var(--green-bg);
      border-color: #a9dec7;
    }}
    .box-amber {{
      background: var(--amber-bg);
      border-color: var(--amber-bd);
    }}
    .box-h {{
      font-weight: 800;
      font-size: 7.9pt;
      color: var(--teal);
      margin-bottom: 2px;
    }}
    .box-green .box-h {{ color: var(--green); }}
    .box-amber .box-h {{ color: var(--amber); }}

    .f-line {{
      font-family: Consolas, "Courier New", monospace;
      font-size: 7.35pt;
      background: #fff;
      border: 1px solid #d4e3ec;
      border-radius: 3px;
      padding: 2px 4px;
      margin: 2px 0;
      color: #082736;
    }}
    .k {{
      display: inline-block;
      font-family: Consolas, monospace;
      font-size: 6.9pt;
      font-weight: 800;
      background: #102331;
      color: #fff;
      padding: 0 3.5px;
      border-radius: 3px;
    }}
    ul.tight {{
      margin: 2px 0 0;
      padding-left: 13px;
    }}
    ul.tight li {{
      margin-bottom: 1.8px;
    }}

    /* Statistical lookup tables (Sheets 4 & 5) */
    table.stat-tbl {{
      width: 100%;
      border-collapse: collapse;
      font-family: Consolas, "Courier New", monospace;
      font-size: 6.55pt;
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }}
    table.stat-tbl th, table.stat-tbl td {{
      border: 0.7px solid #c3d3de;
      padding: 1.55px 2px;
      text-align: center;
    }}
    table.stat-tbl thead th {{
      background: #0f5c6e;
      color: #fff;
      font-weight: 800;
    }}
    table.stat-tbl tbody th {{
      background: #e8f4f7;
      color: #0d3d4c;
      font-weight: 800;
    }}
    table.stat-tbl tbody tr:nth-child(even) td {{
      background: #f7fafc;
    }}

    table.stat-tbl.compact {{
      font-size: 6.15pt;
      line-height: 1.1;
    }}
    table.stat-tbl.compact th, table.stat-tbl.compact td {{
      padding: 1.25px 1.6px;
    }}

    .rule-note {{
      font-size: 7.15pt;
      color: #1c3a4b;
      background: #f2f8fb;
      border: 1px solid #c8e0eb;
      border-radius: 4px;
      padding: 3px 6px;
    }}

    .sheet-footer {{
      margin-top: auto;
      padding-top: 3px;
      border-top: 0.8px solid #d7e3eb;
      display: flex;
      justify-content: space-between;
      font-size: 6.8pt;
      color: var(--muted);
    }}

    @media (max-width: 820px) {{
      .sheets-wrap {{
        align-items: flex-start;
        overflow-x: auto;
      }}
    }}

    @media print {{
      @page {{
        size: A4 portrait;
        margin: 0;
      }}
      html, body {{
        background: #fff;
      }}
      .toolbar {{
        display: none !important;
      }}
      .sheets-wrap {{
        padding: 0;
        gap: 0;
        display: block;
      }}
      .a4-sheet {{
        margin: 0;
        box-shadow: none;
        width: 210mm;
        height: 297mm;
        page-break-after: always;
        break-after: page;
      }}
      .a4-sheet:last-child {{
        page-break-after: auto;
        break-after: auto;
      }}
    }}
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="tb-left">
      <span class="tb-title">BỘ 5 TỜ A4 CÔNG THỨC + NHẬN DIỆN DẠNG + BẢNG TRA MT2013</span>
      <span class="tb-note">In trực tiếp 5 trang A4 dọc (Margins: None, bật Background graphics) — Đúng quy định 5 tờ A4 phòng thi BK</span>
    </div>
    <div class="tb-actions">
      <a class="tb-btn" href="#sheet-1">Tờ 1</a>
      <a class="tb-btn" href="#sheet-2">Tờ 2</a>
      <a class="tb-btn" href="#sheet-3">Tờ 3</a>
      <a class="tb-btn" href="#sheet-4">Tờ 4 (Z &amp; t)</a>
      <a class="tb-btn" href="#sheet-5">Tờ 5 (χ² &amp; F)</a>
      <a class="tb-btn" href="index.html">← Web Ôn Thi</a>
      <button class="tb-btn primary" type="button" onclick="window.print()">🖨️ In / Lưu PDF (5 tờ A4)</button>
    </div>
  </div>

  <div class="sheets-wrap">
    <!-- ==================== SHEET 1: DECISION MAP & CHAPTER 1 ==================== -->
    <section class="a4-sheet" id="sheet-1">
      {sheet_header(1, "SƠ ĐỒ NHẬN DIỆN ĐỀ THI & CHƯƠNG 1: PHÂN PHỐI XÁC SUẤT")}

      <h2 class="sec-title">1. SƠ ĐỒ 3 GIÂY NHẬN DIỆN NHANH 5 PHẦN ĐỀ THI MT2013 (22 CÂU) <span class="sub">Đọc từ khóa → Biết ngay công thức</span></h2>
      <table class="ref-tbl">
        <thead>
          <tr>
            <th style="width:16%">Phần / Chương</th>
            <th style="width:36%">Dấu hiệu nhận biết ngay khi đọc đề</th>
            <th style="width:30%">Dạng câu hỏi luôn xuất hiện</th>
            <th style="width:18%">Xem chi tiết</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Ch.1: Phân phối XS</b><br/>(5–6 câu đầu)</td>
            <td>Có bảng 2 chiều <b>X\Y</b> (ẩn c); hoặc hàm <b>F(x)</b> (Logistic / x²/100); hoặc <b>U(a,b)</b>, <b>N(μ,σ²)</b>, <b>Exp(λ)</b>, <b>Poisson</b> + mẫu lớn n (35..85).</td>
            <td>Tìm c / Trung vị / P(A|B) / E(XY) hoặc V(aX+b) / Nhị thức B(n,p) / Poisson-Mũ / CLT cho X̄.</td>
            <td>Bên dưới <b>Tờ 1</b></td>
          </tr>
          <tr>
            <td><b>Ch.2: 1 Mẫu</b><br/>(4–5 câu)</td>
            <td>1 nhóm dữ liệu thô (n = 3..10) <b>HOẶC</b> 1 tỷ lệ x/n (VD 90/349) + câu hỏi <b>"cần tối thiểu bao nhiêu mẫu n..."</b>.</td>
            <td>Lập H₀/H₁ → Phân phối (Student n−1 / bẫy p̂) → Tính T hoặc Z → KTC → Cỡ mẫu tối thiểu n.</td>
            <td>Nửa trên <b>Tờ 2</b></td>
          </tr>
          <tr>
            <td><b>Ch.3: 2 Mẫu</b><br/>(4–5 câu)</td>
            <td>So sánh <b>2 nhóm tách biệt</b> (n₁,x̄₁,s₁ vs n₂,x̄₂,s₂) <b>HOẶC</b> đo Trước–Sau <b>cùng n đối tượng</b> (mẫu cặp) <b>HOẶC</b> 2 tỷ lệ x₁/n₁ vs x₂/n₂.</td>
            <td>Chọn kiểm định (t-gộp / Welch / t-cặp / <b>Z-cặp biết σ_D!</b> / Z 2 tỷ lệ) → SE → T/Z → Miền bác bỏ → KTC.</td>
            <td>Nửa dưới <b>Tờ 2</b></td>
          </tr>
          <tr>
            <td><b>Ch.4: ANOVA &amp; LSD</b><br/>(4–5 câu)</td>
            <td>So sánh trung bình <b>k ≥ 3 nhóm</b> (bảng số liệu thô 3 hàng <b>HOẶC</b> bảng ANOVA khuyết ô như HK243).</td>
            <td>Tính SST (hoặc <b>bẫy SSB!</b>) → F → Miền bác bỏ [f, ∞) → Fisher LSD → KTC 95% cho μ₁ − μ₂.</td>
            <td>Nửa trên <b>Tờ 3</b></td>
          </tr>
          <tr>
            <td><b>Ch.5: Hồi quy đơn</b><br/>(4–5 câu)</td>
            <td>Cho sẵn <b>6 tổng</b>: n, Σx, Σy, Σx², Σy², Σxy để mô hình hóa y theo x.</td>
            <td>r hoặc R² → β̂₁ &amp; diễn giải → β̂₀ → MSE hoặc sₑ=√MSE → KTC cho β₁ (df=n−2) → Dự báo ŷ &amp; phần dư e.</td>
            <td>Nửa dưới <b>Tờ 3</b></td>
          </tr>
        </tbody>
      </table>

      <h2 class="sec-title">2. CHƯƠNG 1 — PHÂN PHỐI XÁC SUẤT, BIẾN NGẪU NHIÊN &amp; ĐỊNH LÝ GIỚI HẠN TRUNG TÂM <span class="sub">Chi tiết nhận diện • Công thức • Casio 580</span></h2>
      <table class="ref-tbl">
        <thead>
          <tr>
            <th style="width:20%">Dạng bài &amp; Dấu hiệu</th>
            <th style="width:45%">Công thức chính xác &amp; Quy trình giải</th>
            <th style="width:35%">Bấm Casio fx-580VN X &amp; Bẫy trừ 20%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1.1 Bảng PMF đồng thời (X, Y)</b><br/><i>Dấu hiệu:</i> Bảng xác suất rời rạc 2 chiều X\Y có ẩn c (HK251).</td>
            <td class="c-form">• Tìm c: ΣΣ p(x, y) = 1 ⇒ c = 1 − tổng các ô đã biết.<br/>• Biên hàng: P(X=x) = Σ_y p(x,y); Biên cột: P(Y=y) = Σ_x p(x,y).<br/>• Có ĐK: P(Y≥1 | X=1) = [P(1,1)+P(1,2)] / P(X=1).<br/>• Kỳ vọng tích: E(XY) = ΣΣ x·y·p(x,y) (chỉ lấy ô x≠0, y≠0!).<br/>• Cov(X,Y) = E(XY) − E(X)E(Y). Độc lập ⇔ p(x,y)=p_X(x)p_Y(y).</td>
            <td>Lưu c vào <span class="k">STO</span> <span class="k">A</span>, P(X=1) vào <span class="k">B</span> để không làm tròn.<br/><b>Bẫy:</b> Quên cộng c vào tổng biên P(X=1) ở mẫu số xác suất có điều kiện.</td>
          </tr>
          <tr>
            <td><b>1.2 Biến liên tục từ CDF F(x)</b><br/><i>Dấu hiệu:</i> Cho F(x) dạng Logistic hoặc từng mảnh x²/100 (HK243, HK242).</td>
            <td class="c-form">• Trung vị m: giải F(m) = 0.5. Phân vị p: giải F(x_p) = p.<br/>• P(a&lt;X&lt;b) = F(b)−F(a); P(X&gt;a) = 1−F(a).<br/>• P(X&gt;b|X&gt;a) = [1−F(b)]/[1−F(a)] (b&gt;a).<br/>• P(X&lt;b|X&gt;a) = [F(b)−F(a)]/[1−F(a)].<br/>• Mật độ f(x) = F'(x); E(X)=∫xf(x)dx; V(X)=E(X²)−[E(X)]².<br/>• <b>Hàm tuyến tính:</b> E(aX+b)=aE(X)+b; <b>V(aX+b) = a²·V(X)</b>.<br/>• <b>Logistic</b> F(x)=1/(1+e^(-(x−μ)/s)): <b>E(X)=m=μ; V(X)=s²π²/3</b>.</td>
            <td>Nhập F(X) rồi dùng <span class="k">CALC</span> tính nhanh nhiều mốc và lưu <span class="k">A</span>, <span class="k">B</span>.<br/>Hàm từng mảnh: bấm tích phân <span class="k">∫</span> cho E(X), E(X²).<br/><b>Bẫy:</b> Quên bình phương a trong V(aX+b) = a²V(X)!</td>
          </tr>
          <tr>
            <td><b>1.3 Phân phối Đều U(a,b) &amp; Tổng Chuẩn</b><br/><i>Dấu hiệu:</i> "phân phối đều từ a đến b" hoặc tổng n biến N(μ,σ²) (HK241, HK233).</td>
            <td class="c-form">• <b>U(a, b):</b> f(x)=1/(b−a); F(x)=(x−a)/(b−a) trên [a,b].<br/>  E(X) = E(X̄) = (a+b)/2;  V(X) = (b−a)² / 12.<br/>  Phân vị mức p: t₀ = a + p·(b−a).<br/>• <b>Tổng n biến Chuẩn độc lập</b> Xᵢ~N(μ,σ²):<br/>  <b>S = ΣXᵢ ~ N(n·μ, n·σ²)</b> (CHÍNH XÁC, không cần CLT!).<br/>  Trung bình mẫu: <b>X̄ ~ N(μ, σ²/n)</b>.</td>
            <td><b>Bẫy kinh điển (HK241 Câu 2):</b> Phương sai của tổng 17 quả lê là <b>17×σ² = 17×900 = 15300</b> (rất hay nhầm thành 17×30 = 510 hoặc giữ 900!).</td>
          </tr>
          <tr>
            <td><b>1.4 Phân phối Nhị thức B(n, p) kết hợp</b><br/><i>Dấu hiệu:</i> Khảo sát n đối tượng độc lập, hỏi có đúng k / từ a→b / ít nhất k cái đạt (4/5 đề).</td>
            <td class="c-form">• Bước 1: Tìm xác suất p của 1 đối tượng (từ PMF / F(x) / Chuẩn / Mũ) → lưu p vào biến A.<br/>• Bước 2: K ~ B(n,p): E(K)=np; V(K)=np(1−p).<br/>  P(K=k) = C(n,k)·p^k·(1−p)^(n−k).<br/>• P(K ≥ 2) = 1 − P(K=0) − P(K=1).<br/>• P(a ≤ K ≤ b) = Σ_{{k=a}}^b C(n,k)·p^k·(1−p)^(n−k).</td>
            <td><span class="k">MENU</span> <span class="k">7</span> <span class="k">4</span> (Binomial PD) hoặc <span class="k">↓</span> <span class="k">1</span> (CD).<br/>Hoặc nhanh nhất ở <span class="k">MENU</span> <span class="k">1</span>: dùng phím tổng <span class="k">Σ</span> nhập `nCr(n,X)·A^X·(1−A)^(n−X)` từ a đến b.<br/><b>Bẫy:</b> Không làm tròn p trước khi mũ cao!</td>
          </tr>
          <tr>
            <td><b>1.5 Poisson(λt), Mũ Exp(λ) &amp; CLT</b><br/><i>Dấu hiệu:</i> Tốc độ λ/giờ hỏi trong t phút; hoặc cỡ mẫu lớn n hỏi P(X̄ &gt; c) / P(X̄ &lt; c).</td>
            <td class="c-form">• <b>Poisson:</b> Đổi t cùng đơn vị λ → μ_t = λ·t.<br/>  P(N=k) = e^(−μ_t)·(μ_t)^k / k!;  P(N=0) = e^(−λt).<br/>• <b>Mũ Exp(λ):</b> E(X)=SD(X)=1/λ; P(X≤t) = 1−e^(−λt).<br/>  <b>Không nhớ:</b> P(X&gt;s+t | X&gt;s) = e^(−λt).<br/>  <b>Phân vị p:</b> t = −ln(1−p)/λ (trung vị = ln(2)/λ).<br/>• <b>CLT (n lớn):</b> X̄ ≈ N(μ, σ²/n) ⇒ Z = (c−μ)/(σ/√n).<br/>  P(X̄ &lt; c) = Φ(Z);  P(X̄ &gt; c) = 1 − Φ(Z).</td>
            <td><b>CLT trực tiếp (580):</b> <span class="k">MENU</span> <span class="k">7</span> <span class="k">2</span> (Normal CD): nhập Lower (`-1E99` hoặc c), Upper (c hoặc `1E99`), `σ = σ÷√n`, `μ`.<br/><b>570VN+:</b> Tính Z → <span class="k">MODE</span> <span class="k">3</span> <span class="k">AC</span> <span class="k">SHIFT</span> <span class="k">1</span> <span class="k">5</span> → `P(Z)` / `R(Z)`.<br/><b>Bẫy:</b> Quên đổi phút→giờ; quên chia √n!</td>
          </tr>
        </tbody>
      </table>

      <div class="grid-2">
        <div class="box box-teal">
          <div class="box-h">Bổ sung Xác suất cơ bản (khi cần)</div>
          <div class="f-line">P(A∪B) = P(A)+P(B)−P(A∩B)  |  P(A|B) = P(A∩B)/P(B)</div>
          <div class="f-line">Xác suất đầy đủ: P(A) = Σ P(Bᵢ)P(A|Bᵢ)  |  Bayes: P(Bₖ|A) = P(Bₖ)P(A|Bₖ)/P(A)</div>
        </div>
        <div class="box box-amber">
          <div class="box-h">Quy tắc làm tròn &amp; Chống trừ 20% điểm</div>
          <ul class="tight">
            <li><b>Không làm tròn trung gian</b> (lưu biến A, B, C, D, E, F); kết quả cuối làm tròn 4 chữ số thập phân (chọn đáp án gần nhất ±0.0005).</li>
            <li>Sai bị trừ <b>20% (1/5)</b> điểm câu đó; bỏ trống = <b>0đ</b> (chỉ khoanh khi chắc hoặc loại được ≥ 2 phương án).</li>
          </ul>
        </div>
      </div>

      <footer class="sheet-footer">
        <span>MT2013 • Xác suất và Thống kê (ĐH Bách Khoa TP.HCM)</span>
        <span>Tờ 1/5 — Sơ đồ nhận diện &amp; Chương 1</span>
      </footer>
    </section>

    <!-- ==================== SHEET 2: CHAPTER 2 & CHAPTER 3 ==================== -->
    <section class="a4-sheet" id="sheet-2">
      {sheet_header(2, "CHƯƠNG 2 (1 MẪU) & CHƯƠNG 3 (SO SÁNH 2 MẪU)")}

      <h2 class="sec-title">3. CHƯƠNG 2 — ƯỚC LƯỢNG &amp; KIỂM ĐỊNH MỘT MẪU <span class="sub">Dấu hiệu nhận diện → Thống kê → KTC → Cỡ mẫu n</span></h2>
      <table class="ref-tbl">
        <thead>
          <tr>
            <th style="width:20%">Dạng bài &amp; Dấu hiệu</th>
            <th style="width:28%">Thống kê kiểm định &amp; Phân phối</th>
            <th style="width:28%">Khoảng tin cậy (1 − α)</th>
            <th style="width:24%">Cỡ mẫu n &amp; Lưu ý bẫy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>2.1 Trung bình μ — CHƯA biết σ</b><br/><i>Dấu hiệu:</i> Mẫu thô n nhỏ, tổng thể chuẩn, không cho σ (HK251, 243, 241).</td>
            <td class="c-form">T = (x̄ − μ₀) / (s / √n)<br/>~ <b>Student t(df = n − 1)</b><br/>s² = Σ(xᵢ−x̄)² / (n−1)</td>
            <td class="c-form">x̄ ± t(α/2; n−1)·(s / √n)<br/><i>(Tra bảng t cột α/2, dòng n−1)</i></td>
            <td>Casio <span class="k">MENU</span> <span class="k">6</span> <span class="k">1</span> nhập mẫu → lấy <b>Sx</b> (KHÔNG lấy σx!).</td>
          </tr>
          <tr>
            <td><b>2.2 Trung bình μ — ĐÃ biết σ</b><br/><i>Dấu hiệu:</i> Đề cho rõ độ lệch chuẩn tổng thể σ (hoặc mẫu lớn n ≥ 30).</td>
            <td class="c-form">Z = (x̄ − μ₀) / (σ / √n)<br/>~ <b>Chuẩn tắc N(0, 1)</b></td>
            <td class="c-form">x̄ ± z(α/2)·(σ / √n)<br/>Chiều dài KTC = 2·z(α/2)·σ/√n</td>
            <td class="c-form"><b>Cỡ mẫu tối thiểu (sai số ≤ ε):</b><br/>n = ⌈ (z(α/2)·σ / ε)² ⌉<br/><b>Luôn làm tròn LÊN!</b></td>
          </tr>
          <tr>
            <td><b>2.3 Tỷ lệ p (1 mẫu lớn)</b><br/><i>Dấu hiệu:</i> Cho x đạt trên n khảo sát so với tỷ lệ p₀ (HK242, HK233).</td>
            <td class="c-form">p̂ = x / n<br/>Z = (p̂ − p₀) / √[<b>p₀(1−p₀)</b>/n]<br/>(Mẫu số kiểm định dùng <b>p₀</b>!)</td>
            <td class="c-form">p̂ ± z(α/2)·√[<b>p̂(1−p̂)</b>/n]<br/>(Mẫu số KTC dùng <b>p̂</b>!)</td>
            <td class="c-form">n = ⌈ 0.25·(z(α/2) / ε)² ⌉<br/><b>BẪY:</b> Phân phối CHÍNH XÁC của p̂ ≠ Chuẩn và ≠ B(n,p₀) → chọn <b>"Các câu còn lại sai"</b>!</td>
          </tr>
          <tr>
            <td><b>2.4 Phương sai σ² (1 mẫu)</b><br/><i>Dấu hiệu:</i> Mẫu chuẩn, kiểm định hoặc KTC cho σ² hoặc σ.</td>
            <td class="c-form">Q = (n − 1)·s² / σ₀²<br/>~ <b>Chi-bình phương χ²(n−1)</b></td>
            <td class="c-form">[(n−1)s² / χ²(α/2; n−1) ,<br/> (n−1)s² / χ²(1−α/2; n−1)]</td>
            <td>Chia số LỚN χ²(α/2) ra cận DƯỚI; chia số NHỎ χ²(1−α/2) ra cận TRÊN. Hỏi σ thì lấy căn!</td>
          </tr>
        </tbody>
      </table>

      <div class="grid-2">
        <div class="box box-teal">
          <div class="box-h">Quy tắc lập giả thuyết &amp; Miền bác bỏ (Áp dụng cho MỌI bài)</div>
          <ul class="tight">
            <li>Giả thuyết viết cho <b>tham số tổng thể (μ, p, σ²)</b>, KHÔNG viết cho x̄, p̂!</li>
            <li><b>H₁: θ &gt; θ₀</b> (phải) → bác bỏ khi TK ∈ (q(α), +∞).</li>
            <li><b>H₁: θ &lt; θ₀</b> (trái) → bác bỏ khi TK ∈ (−∞, −q(α)) (với Z/t) hoặc (0, q(1−α)) (với χ²/F).</li>
            <li><b>H₁: θ ≠ θ₀</b> (2 phía) → bác bỏ khi |TK| &gt; q(α/2) (Z/t) hoặc ngoài [q(1−α/2), q(α/2)] (χ²/F).</li>
          </ul>
        </div>
        <div class="box box-amber">
          <div class="box-h">QUY ƯỚC BẢNG Z BÁCH KHOA KHI TÍNH CỠ MẪU n</div>
          <div class="f-line">KTC 90% → z(0.05) = <b>1.64</b>  |  95% → z(0.025) = <b>1.96</b>  |  99% → z(0.005) = <b>2.58</b></div>
          <ul class="tight">
            <li>Ưu tiên bấm <b>1.64 / 1.96 / 2.58</b> trước để khớp 100% đáp án đề thật (HK251 → 388; HK242 → 666; HK233 → 6724; HK243 → 152; HK241 → 44).</li>
            <li>1 phía α = 0.01: z(0.01) = <b>2.33</b>; 1 phía α = 0.05: z(0.05) = <b>1.64</b> (hoặc 1.645).</li>
          </ul>
        </div>
      </div>

      <h2 class="sec-title">4. CHƯƠNG 3 — SO SÁNH HAI MẪU (ĐỘC LẬP, CẶP ĐÔI, 2 TỶ LỆ &amp; 2 PHƯƠNG SAI) <span class="sub">Nhận diện đúng là ăn trọn 4–5 câu!</span></h2>
      <table class="ref-tbl">
        <thead>
          <tr>
            <th style="width:23%">Kịch bản &amp; Dấu hiệu nhận diện</th>
            <th style="width:45%">Sai số chuẩn (SE) • Thống kê kiểm định • Bậc tự do</th>
            <th style="width:32%">Khoảng tin cậy &amp; Bẫy hay gặp</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>3.1 Hai mẫu ĐỘC LẬP — Đã biết σ₁, σ₂</b><br/><i>Dấu hiệu:</i> 2 nhóm tách biệt, đề cho sẵn σ₁, σ₂ (hoặc n₁, n₂ ≥ 30).</td>
            <td class="c-form">SE = √(σ₁²/n₁ + σ₂²/n₂)<br/>Z = [(x̄₁ − x̄₂) − Δ₀] / SE ~ N(0, 1)</td>
            <td class="c-form">(x̄₁ − x̄₂) ± z(α/2)·SE<br/>Giữ nhất quán thứ tự (1 − 2) suốt bài.</td>
          </tr>
          <tr>
            <td><b>3.2 Hai mẫu ĐỘC LẬP — Chưa biết σ, giả thiết σ₁ = σ₂ (t gộp)</b><br/><i>Dấu hiệu:</i> 2 nhóm tách biệt, n nhỏ, ghi "phương sai bằng nhau" (HK243, HK251).</td>
            <td class="c-form">sₚ² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2)<br/>SE = √[sₚ² · (1/n₁ + 1/n₂)]<br/>T = (x̄₁ − x̄₂) / SE  ~  <b>t(df = n₁ + n₂ − 2)</b></td>
            <td class="c-form">(x̄₁ − x̄₂) ± t(α/2; n₁+n₂−2)·SE<br/><b>Lưu ý HK251:</b> Đề không ghi rõ σ₁=σ₂ nhưng đáp án vẫn dùng t-gộp → tính thử SE_gộp đối chiếu ngay!</td>
          </tr>
          <tr>
            <td><b>3.3 Hai mẫu ĐỘC LẬP — Phương sai KHÁC nhau (t Welch)</b><br/><i>Dấu hiệu:</i> Ghi rõ "phương sai không bằng nhau / khác nhau".</td>
            <td class="c-form">SE = √(s₁²/n₁ + s₂²/n₂);  T = (x̄₁ − x̄₂) / SE<br/>df = (s₁²/n₁ + s₂²/n₂)² / [(s₁²/n₁)²/(n₁−1) + (s₂²/n₂)²/(n₂−1)]</td>
            <td class="c-form">(x̄₁ − x̄₂) ± t(α/2; ⌊df⌋)·SE<br/>Làm tròn xuống phần nguyên cho df khi tra bảng t.</td>
          </tr>
          <tr>
            <td><b>3.4 Mẫu CẶP ĐÔI — CHƯA biết σ_D (t-cặp)</b><br/><i>Dấu hiệu:</i> Đo Trước–Sau trên CÙNG n người/vật, không cho σ_D (HK242, HK233).</td>
            <td class="c-form">Đặt dᵢ = Xᵢ − Yᵢ (i = 1..n) → tính d̄ và s_d (chia n−1)<br/>SE = s_d / √n;  T = d̄ / SE  ~  <b>t(df = n − 1)</b></td>
            <td class="c-form">d̄ ± t(α/2; n−1)·(s_d / √n)<br/><b>Casio:</b> <span class="k">MENU</span> <span class="k">6</span> <span class="k">1</span> nhập thẳng `Xᵢ - Yᵢ` [=] từng dòng!</td>
          </tr>
          <tr>
            <td><b>3.5 Mẫu CẶP ĐÔI — ĐÃ BIẾT σ_D (Z-cặp)</b><br/><i>Dấu hiệu:</i> Đo cùng n đối tượng NHƯNG đề cho sẵn "chênh lệch có độ lệch chuẩn σ_D" (<b>HK241!</b>).</td>
            <td class="c-form">dᵢ = Xᵢ − Yᵢ → tính trung bình hiệu d̄<br/><b>SE = σ_D / √n</b> (KHÔNG tính s_d!)<br/><b>Z = d̄ / (σ_D / √n) ~ N(0, 1)</b></td>
            <td class="c-form">d̄ ± z(α/2)·(σ_D / √n)<br/><b>BẪY LỚN (HK241):</b> Miền bác bỏ 1 phía α=0.05 là <b>(−∞, −1.64)</b> chứ KHÔNG phải (−∞, −2.132)!</td>
          </tr>
          <tr>
            <td><b>3.6 So sánh 2 TỶ LỆ (p₁ − p₂)</b><br/><i>Dấu hiệu:</i> 2 mẫu lớn (x₁/n₁) và (x₂/n₂) (HK251 Q14, HK231 Q16–20).</td>
            <td class="c-form">p̂₁ = x₁/n₁; p̂₂ = x₂/n₂; Tỷ lệ gộp: p̂ = (x₁+x₂)/(n₁+n₂)<br/><b>Kiểm định (SE gộp):</b> SE₀ = √[p̂(1−p̂)(1/n₁ + 1/n₂)]<br/>Z = (p̂₁ − p̂₂) / SE₀ ~ N(0, 1) (xấp xỉ chuẩn)</td>
            <td class="c-form"><b>KTC (SE KHÔNG GỘP!):</b><br/>SE_CI = √[p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂]<br/>KTC: (p̂₁−p̂₂) ± z(α/2)·SE_CI<br/><b>Chiều dài KTC = 2·z(α/2)·SE_CI</b></td>
          </tr>
          <tr>
            <td><b>3.7 So sánh 2 PHƯƠNG SAI (F-test)</b><br/><i>Dấu hiệu:</i> Kiểm định độ đồng đều σ₁² = σ₂² (2 mẫu chuẩn độc lập).</td>
            <td class="c-form">F = s₁² / s₂² ~ <b>F(u = n₁−1, v = n₂−1)</b><br/>Cận trái: <b>f(1 − α; u, v) = 1 / f(α; v, u)</b></td>
            <td class="c-form">KTC cho σ₁²/σ₂²:<br/>[(s₁²/s₂²)/f(α/2; u,v), (s₁²/s₂²)/f(1−α/2; u,v)]<br/><b>Bẫy:</b> Nhớ bình phương s₁, s₂!</td>
          </tr>
        </tbody>
      </table>

      <div class="box box-green">
        <div class="box-h">Mẹo bấm Casio nhanh Chương 2 &amp; 3 (Không làm tròn trung gian)</div>
        <ul class="tight">
          <li><b>1 mẫu &amp; Mẫu cặp:</b> <span class="k">MENU</span> <span class="k">6</span> <span class="k">1</span> → nhập số (hoặc `Xᵢ - Yᵢ`) → <span class="k">OPTN</span> <span class="k">2</span> xem `x̄`, `Sx` → bấm <span class="k">AC</span> → gọi lại biến bằng <span class="k">OPTN</span> <span class="k">↓</span> <span class="k">2</span> để tính thẳng `T` và KTC.</li>
          <li><b>2 mẫu t-gộp:</b> Lưu sₚ² vào <span class="k">STO</span> <span class="k">A</span>, lưu SE vào <span class="k">STO</span> <span class="k">B</span>, sau đó bấm `(x̄₁ − x̄₂) ÷ B` [=].</li>
          <li><b>2 tỷ lệ:</b> Lưu p̂₁ → <span class="k">A</span>, p̂₂ → <span class="k">B</span>, p̂ gộp → <span class="k">C</span>, SE₀ → <span class="k">D</span> (tính Z), SE_CI → <span class="k">E</span> (tính KTC / chiều dài KTC).</li>
        </ul>
      </div>

      <footer class="sheet-footer">
        <span>MT2013 • Xác suất và Thống kê (ĐH Bách Khoa TP.HCM)</span>
        <span>Tờ 2/5 — Chương 2 (1 Mẫu) &amp; Chương 3 (2 Mẫu)</span>
      </footer>
    </section>

    <!-- ==================== SHEET 3: CHAPTER 4, CHAPTER 5, CASIO & TRAPS ==================== -->
    <section class="a4-sheet" id="sheet-3">
      {sheet_header(3, "CHƯƠNG 4 (ANOVA & LSD) • CHƯƠNG 5 (HỒI QUY ĐƠN) • 8 BẪY PHÒNG THI")}

      <h2 class="sec-title">5. CHƯƠNG 4 — ANOVA MỘT NHÂN TỐ &amp; SO SÁNH BỘI FISHER LSD <span class="sub">5/5 đề đều có (4–5 câu ăn điểm chắc chắn)</span></h2>
      <div class="grid-2">
        <div class="box">
          <div class="box-h">Dấu hiệu nhận diện &amp; Công thức cốt lõi</div>
          <div style="font-size:7.4pt;margin-bottom:3px;"><b>Nhận diện:</b> So sánh trung bình <b>k ≥ 3 nhóm</b> (bảng số thô từng nhóm <b>HOẶC</b> bảng ANOVA khuyết ô). H₀: μ₁ = … = μₖ; H₁: có ít nhất 1 cặp khác nhau.</div>
          <div class="f-line">Gọi Tⱼ = tổng nhóm j; T = ΣTⱼ; N = Σnⱼ (tổng số mẫu)</div>
          <div class="f-line"><b>SST</b> (toàn phần) = ΣΣyᵢⱼ² − T²/N</div>
          <div class="f-line"><b>SSB</b> (giữa nhóm) = Σ(Tⱼ² / nⱼ) − T²/N</div>
          <div class="f-line"><b>SSE</b> (sai số / trong nhóm) = SST − SSB</div>
          <div class="f-line"><b>Miền bác bỏ (luôn đuôi PHẢI):</b> [f(α; k−1, N−k), +∞)</div>
          <div class="f-line"><b>Fisher LSD</b> = t(α/2; N−k) · √[MSE · (1/nᵢ + 1/nⱼ)]</div>
          <div class="f-line"><b>KTC (1−α) cho μᵢ − μⱼ:</b> (x̄ᵢ − x̄ⱼ) ± LSD</div>
        </div>
        <div class="box">
          <div class="box-h">Bảng ANOVA chuẩn (điền nhanh bảng khuyết như HK243)</div>
          <table class="ref-tbl" style="margin-bottom:4px;">
            <thead><tr><th>Nguồn</th><th>SS</th><th>df</th><th>MS = SS/df</th><th>F</th></tr></thead>
            <tbody>
              <tr><td><b>Giữa nhóm</b></td><td>SSB</td><td>k − 1</td><td>MSB = SSB/(k−1)</td><td><b>MSB/MSE</b></td></tr>
              <tr><td><b>Sai số</b></td><td>SSE</td><td>N − k</td><td>MSE = SSE/(N−k)</td><td>—</td></tr>
              <tr><td><b>Tổng</b></td><td><b>SST</b></td><td>N − 1</td><td>—</td><td>—</td></tr>
            </tbody>
          </table>
          <div class="box-green" style="padding:3.5px 5px;border-radius:4px;border:1px solid #a9dec7;font-size:7.3pt;">
            <b>Bấm Casio siêu tốc:</b> Nhập <b>TẤT CẢ N số</b> vào <span class="k">MENU</span> <span class="k">6</span> <span class="k">1</span> → đọc ngay `Σx` (= T) &amp; `Σx²` (= ΣΣy²). Cộng từng dòng ra T₁, T₂, T₃ → tính SST, SSB → lưu <b>MSE</b> vào <span class="k">M</span>, lưu <b>LSD</b> vào <span class="k">Y</span> → KTC = `(T₁÷n₁ − T₂÷n₂) ± Y`.
          </div>
          <div style="font-size:7.2pt;margin-top:3px;color:var(--amber);"><b>Lý thuyết (HK233 Q1):</b> ANOVA chỉ kiểm tra có khác biệt chung (nhân tố X có ảnh hưởng Y), KHÔNG tìm nhóm lớn nhất hay so từng cặp (việc đó của LSD!).</div>
        </div>
      </div>

      <h2 class="sec-title">6. CHƯƠNG 5 — TƯƠNG QUAN &amp; HỒI QUY TUYẾN TÍNH ĐƠN <span class="sub">Chiến thuật Casio lưu 6 biến A–F giải trong 90 giây</span></h2>
      <div class="grid-2">
        <div class="box">
          <div class="box-h">Dấu hiệu nhận diện &amp; Công thức đầy đủ</div>
          <div style="font-size:7.4pt;margin-bottom:3px;"><b>Nhận diện:</b> Đề cho 6 tổng `n, Σx, Σy, Σx², Σy², Σxy` để xét quan hệ tuyến tính y theo x.</div>
          <div class="f-line">Sₓₓ = Σx² − (Σx)²/n  |  Sᵧᵧ = Σy² − (Σy)²/n  |  Sₓᵧ = Σxy − (Σx)(Σy)/n</div>
          <div class="f-line"><b>Tương quan:</b> r = Sₓᵧ / √(Sₓₓ·Sᵧᵧ) (giữ dấu Sₓᵧ!)  |  <b>Xác định:</b> R² = r²</div>
          <div class="f-line"><b>Đường hồi quy ŷ = β̂₀ + β̂₁x:</b>  β̂₁ = Sₓᵧ / Sₓₓ;  β̂₀ = ȳ − β̂₁x̄</div>
          <div class="f-line"><b>Sai số:</b> SSE = Sᵧᵧ − β̂₁·Sₓᵧ  |  <b>MSE = SSE/(n−2)</b>  |  <b>sₑ = √MSE</b></div>
          <div class="f-line"><b>KTC cho β₁:</b> SE(β̂₁)=√(MSE/Sₓₓ) ⇒ β̂₁ ± t(α/2; <b>n−2</b>)·SE(β̂₁)</div>
          <div class="f-line"><b>Kiểm định H₀: β₁=0:</b> T = β̂₁ / SE(β̂₁) ~ t(n − 2)</div>
          <div class="f-line"><b>Dự báo &amp; Phần dư tại (x₀, y₀):</b> ŷ₀ = β̂₀ + β̂₁x₀  |  <b>e = y₀ − ŷ₀</b></div>
          <div style="font-size:7.2pt;margin-top:2px;"><b>5 Giả định (HK233 Q2):</b> εᵢ~N(0,σ²) độc lập, σ² hằng số ⇒ Yᵢ~N(axᵢ+b,σ²) độc lập, E(Yᵢ|xᵢ)=axᵢ+b.</div>
        </div>
        <div class="box box-green">
          <div class="box-h">Chiến thuật bấm Casio fx-580VN X / 570VN+ lưu 6 biến A–F</div>
          <ul class="tight">
            <li><span class="k">A</span> = Sₓₓ : bấm `Σx² - (Σx)² ÷ n` → <span class="k">STO</span> <span class="k">A</span></li>
            <li><span class="k">B</span> = Sᵧᵧ : bấm `Σy² - (Σy)² ÷ n` → <span class="k">STO</span> <span class="k">B</span></li>
            <li><span class="k">C</span> = Sₓᵧ : bấm `Σxy - (Σx × Σy) ÷ n` → <span class="k">STO</span> <span class="k">C</span></li>
            <li><b>r</b> = `C ÷ √(A × B)`  |  <b>R²</b> = `C² ÷ (A × B)`</li>
            <li><span class="k">D</span> = β̂₁ : bấm `C ÷ A` → <span class="k">STO</span> <span class="k">D</span> <i>(x tăng 1 ⇒ y thay đổi D đơn vị)</i></li>
            <li><span class="k">E</span> = β̂₀ : bấm `Σy ÷ n - D × Σx ÷ n` → <span class="k">STO</span> <span class="k">E</span></li>
            <li><span class="k">F</span> = MSE : bấm `(B - D × C) ÷ (n - 2)` → <span class="k">STO</span> <span class="k">F</span> <i>(hỏi sₑ thì bấm `√F`!)</i></li>
            <li><b>SE(β̂₁)</b> = `√(F ÷ A)` → <span class="k">STO</span> <span class="k">M</span> ⇒ KTC β₁: `D ± t(α/2; n−2) × M`</li>
            <li><b>Dự báo &amp; Phần dư:</b> ŷ = `E + D × x₀`;  <b>e = `y₀ - (E + D × x₀)`</b></li>
          </ul>
          <div style="font-size:7.2pt;margin-top:3px;color:var(--amber);"><b>Chú ý số âm (HK241):</b> Khi Σy, Σxy âm luôn đóng ngoặc khi bình phương &amp; nhân!</div>
        </div>
      </div>

      <h2 class="sec-title">7. HƯỚNG DẪN TRA PHÂN PHỐI BẰNG CASIO &amp; 8 BẪY MẤT ĐIỂM (TRỪ 20%) <span class="sub">Đọc kỹ trước khi khoanh</span></h2>
      <div class="grid-2">
        <div class="box box-teal">
          <div class="box-h">Bấm máy Casio fx-580VN X (Thay bảng Z, Nhị thức, Poisson)</div>
          <ul class="tight">
            <li><b>Normal CD (Φ(z), CLT):</b> <span class="k">MENU</span> <span class="k">7</span> <span class="k">2</span> → Lower (`-1E99` nếu đuôi trái), Upper (`1E99` nếu đuôi phải), `σ`, `μ`.</li>
            <li><b>Inverse Normal (tìm z_α):</b> <span class="k">MENU</span> <span class="k">7</span> <span class="k">3</span> → `Area = <b>1 − α</b>` (diện tích TRÁI!), `σ=1, μ=0`.</li>
            <li><b>Binomial PD / CD:</b> <span class="k">MENU</span> <span class="k">7</span> <span class="k">4</span> (P=k) hoặc <span class="k">↓</span> <span class="k">1</span> (P≤k) → <span class="k">2</span> Variable.</li>
            <li><b>Poisson PD / CD:</b> <span class="k">MENU</span> <span class="k">7</span> <span class="k">↓</span> <span class="k">2</span> (P=k) hoặc <span class="k">3</span> (P≤k).</li>
            <li><b>Bảng t, χ², F:</b> Casio KHÔNG có sẵn → tra ngay trên <b>Tờ 4 &amp; Tờ 5</b>! (Cứu nguy bảng t khi ν≥5: `t ≈ z + (z³+z)/(4ν) + (5z⁵+16z³+3z)/(96ν²)`).</li>
          </ul>
        </div>
        <div class="box box-amber">
          <div class="box-h">8 Bẫy kinh điển đề MT2013 (tránh bị trừ 20% điểm!)</div>
          <ul class="tight">
            <li><b>Bẫy 1:</b> "Phân phối CHÍNH XÁC của p̂" → KHÔNG phải Chuẩn, KHÔNG phải B(n,p₀) → chọn <b>"Các câu còn lại sai"</b>!</li>
            <li><b>Bẫy 2:</b> H₀/H₁ luôn dùng μ, p (thấy x̄, p̂ là loại ngay!).</li>
            <li><b>Bẫy 3:</b> Casio thống kê lấy <b>Sx</b> (chia n−1), cấm lấy σx (chia n)!</li>
            <li><b>Bẫy 4:</b> Mẫu cặp có cho sẵn σ_D không? Có → <b>Z-cặp</b> (HK241), không → <b>t-cặp</b> (HK233/242).</li>
            <li><b>Bẫy 5:</b> ANOVA hỏi <b>SSB</b> (HK233) hay <b>SST</b> (HK251/243/242/241)? Đọc kỹ!</li>
            <li><b>Bẫy 6:</b> Hồi quy hỏi phương sai sai số <b>MSE</b> hay độ lệch chuẩn phần dư <b>sₑ = √MSE</b>? Bậc tự do luôn là <b>n − 2</b>!</li>
            <li><b>Bẫy 7:</b> Phần dư là <b>e = y₀ − ŷ₀</b> (lấy quan sát trừ dự báo, coi chừng ngược dấu!).</li>
            <li><b>Bẫy 8:</b> Cỡ mẫu n dùng bảng Z BK (<b>1.64 / 1.96 / 2.58</b>) và luôn làm tròn LÊN.</li>
          </ul>
        </div>
      </div>

      <footer class="sheet-footer">
        <span>MT2013 • Xác suất và Thống kê (ĐH Bách Khoa TP.HCM)</span>
        <span>Tờ 3/5 — Chương 4 (ANOVA), Chương 5 (Hồi quy) &amp; Bẫy phòng thi</span>
      </footer>
    </section>

    <!-- ==================== SHEET 4: Z TABLE & STUDENT-T TABLE ==================== -->
    <section class="a4-sheet" id="sheet-4">
      {sheet_header(4, "BẢNG TRA PHÂN PHỐI CHUẨN TẮC (Z) & STUDENT (t)")}

      <h2 class="sec-title">BẢNG 1: PHÂN PHỐI CHUẨN TẮC Φ(z) = P(Z ≤ z) (z ≥ 0) <span class="sub">Đối xứng: Φ(−z) = 1 − Φ(z)  |  P(Z &gt; z) = 1 − Φ(z)</span></h2>
      <table class="stat-tbl compact">
        <thead>
          <tr><th>z</th><th>.00</th><th>.01</th><th>.02</th><th>.03</th><th>.04</th><th>.05</th><th>.06</th><th>.07</th><th>.08</th><th>.09</th></tr>
        </thead>
        <tbody>
          {z_rows}
        </tbody>
      </table>

      <div class="rule-note">
        <b>Mốc Z chuẩn hay dùng nhất:</b>
        z(0.10)=1.2816 (1.28) | <b>z(0.05)=1.6449 (BK: 1.64)</b> | <b>z(0.025)=1.9600 (1.96)</b> | z(0.01)=2.3263 (2.33) | <b>z(0.005)=2.5758 (BK: 2.58)</b> | z(0.001)=3.0902.
      </div>

      <h2 class="sec-title">BẢNG 2: PHÂN PHỐI STUDENT t(α; df) — QUY ƯỚC ĐUÔI PHẢI P(T &gt; t) = α <span class="sub">KTC (1−α) &amp; 2 phía: tra cột α/2  |  1 phía: tra cột α</span></h2>
      <div class="grid-2">
        <table class="stat-tbl">
          <thead>
            <tr><th>df</th><th>0.10</th><th>0.05</th><th>0.025</th><th>0.01</th><th>0.005</th><th>0.001</th></tr>
          </thead>
          <tbody>
            {t_left}
          </tbody>
        </table>
        <table class="stat-tbl">
          <thead>
            <tr><th>df</th><th>0.10</th><th>0.05</th><th>0.025</th><th>0.01</th><th>0.005</th><th>0.001</th></tr>
          </thead>
          <tbody>
            {t_right}
          </tbody>
        </table>
      </div>

      <div class="rule-note">
        <b>Nhớ nhanh cột tra bảng t:</b> KTC <b>90%</b> → cột <b>0.05</b> | KTC <b>95%</b> (và Fisher LSD α=0.05) → cột <b>0.025</b> | KTC <b>99%</b> → cột <b>0.005</b>.
        Bậc tự do: 1 mẫu / Cặp đôi = <b>n−1</b>; 2 mẫu t-gộp = <b>n₁+n₂−2</b>; ANOVA/LSD = <b>N−k</b>; Hồi quy = <b>n−2</b>.
      </div>

      <footer class="sheet-footer">
        <span>MT2013 • Bảng tra tính chính xác bằng Python (đến 4 chữ số thập phân)</span>
        <span>Tờ 4/5 — Bảng Chuẩn tắc Z &amp; Student t</span>
      </footer>
    </section>

    <!-- ==================== SHEET 5: CHI-SQUARE & FISHER F TABLES ==================== -->
    <section class="a4-sheet" id="sheet-5">
      {sheet_header(5, "BẢNG TRA CHI-BÌNH PHƯƠNG (χ²) & FISHER (F)")}

      <h2 class="sec-title">BẢNG 3: PHÂN PHỐI CHI-BÌNH PHƯƠNG χ²(α; df) — ĐUÔI PHẢI P(χ² &gt; c) = α <span class="sub">KTC 95% σ²: dùng cột 0.025 (mẫu cận dưới) &amp; 0.975 (mẫu cận trên)</span></h2>
      <table class="stat-tbl compact">
        <thead>
          <tr><th>df</th><th>0.995</th><th>0.99</th><th>0.975</th><th>0.95</th><th>0.90</th><th>0.10</th><th>0.05</th><th>0.025</th><th>0.01</th><th>0.005</th></tr>
        </thead>
        <tbody>
          {chi2_rows}
        </tbody>
      </table>

      <h2 class="sec-title">BẢNG 4A: PHÂN PHỐI FISHER F(0.05; u, v) — ĐUÔI PHẢI α = 0.05 <span class="sub">ANOVA α=0.05: u = k−1 (cột ngang), v = N−k (hàng dọc)</span></h2>
      <table class="stat-tbl compact">
        <thead>
          <tr><th>v \ u</th>{u_headers}</tr>
        </thead>
        <tbody>
          {f05_rows}
        </tbody>
      </table>

      <h2 class="sec-title">BẢNG 4B: FISHER F(0.025; u, v) (Kiểm định 2 phía α=0.05) &amp; F(0.01; u, v) (ANOVA α=0.01) <span class="sub">Cận trái: f(1−α; u,v) = 1 / f(α; v,u)</span></h2>
      <div class="grid-2">
        <div>
          <div style="font-size:7pt;font-weight:800;color:var(--teal);margin-bottom:2px;">F(0.025; u, v) — Đuôi phải α/2 = 0.025 (KTC 95% tỷ số σ₁²/σ₂²)</div>
          <table class="stat-tbl compact">
            <thead><tr><th>v\u</th>{u_sub_headers}</tr></thead>
            <tbody>{f025_rows}</tbody>
          </table>
        </div>
        <div>
          <div style="font-size:7pt;font-weight:800;color:var(--teal);margin-bottom:2px;">F(0.01; u, v) — Đuôi phải α = 0.01 (ANOVA &amp; 1 phía α = 0.01)</div>
          <table class="stat-tbl compact">
            <thead><tr><th>v\u</th>{u_sub_headers}</tr></thead>
            <tbody>{f01_rows}</tbody>
          </table>
        </div>
      </div>

      <div class="rule-note">
        <b>Ví dụ tra bảng F:</b> ANOVA 3 nhóm, N=15 (HK233 Q20): u = 3−1 = 2, v = 15−3 = 12 → Bảng 4A giao (u=2, v=12) = <b>3.89</b>.
        So sánh 2 phương sai 2 phía α=0.05 với u=10, v=12: cận phải f(0.025; 10, 12) = <b>3.37</b>; cận trái f(0.975; 10, 12) = 1 / f(0.025; 12, 10) = 1 / 3.62 = <b>0.276</b>.
      </div>

      <footer class="sheet-footer">
        <span>MT2013 • Bảng tra tính chính xác bằng Python (không đảo u, v!)</span>
        <span>Tờ 5/5 — Bảng Chi-bình phương χ² &amp; Fisher F</span>
      </footer>
    </section>
  </div>
</body>
</html>
"""

out_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "to-cong-thuc-5-a4.html")
with open(out_path, "w", encoding="utf-8") as f:
    f.write(html_doc)

print(f"Generated: {out_path} ({os.path.getsize(out_path)/1024:.1f} KB)")
print("CHEATSHEET_OK")
