const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const patternsPath = path.join(rootDir, "data", "patterns.js");
const tablesHtmlPath = path.join(rootDir, "to-cong-thuc-5-a4.html");

// 1. Load exact 17 patterns from data/patterns.js
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(patternsPath, "utf8"), sandbox);
const { patterns } = sandbox.window.XSTK_PATTERNS;

const byId = {};
patterns.forEach((p) => {
  byId[p.id] = p;
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCasio(raw) {
  let s = escapeHtml(raw);
  // Remove redundant prefix if present in casio570
  s = s.replace(/^fx-570VN PLUS:\s*/i, "");
  s = s.replace(/`([^`]+)`/g, '<code class="ce">$1</code>');
  s = s.replace(/\[([^\]]+)\]/g, '<kbd class="ck">$1</kbd>');
  return s;
}

function renderCard(p) {
  const stepsHtml = p.steps
    .map((st, idx) => `<li><b>${idx + 1}.</b> ${escapeHtml(st.replace(/^Bước\s*\d+\s*/i, (m) => m))}</li>`)
    .join("");
  const casioHtml = p.casio580.map((line) => `<li>${formatCasio(line)}</li>`).join("");

  return `
    <article class="p-card">
      <div class="p-head">
        <div class="p-title">${escapeHtml(p.code)} — ${escapeHtml(p.title)}</div>
        <span class="p-freq">${escapeHtml(p.frequency)}</span>
      </div>
      <div class="p-cols">
        <div class="p-col p-col-steps">
          <div class="p-col-h">QUY TRÌNH GIẢI</div>
          <ul class="p-steps">${stepsHtml}</ul>
        </div>
        <div class="p-col p-col-casio">
          <div class="p-col-h">BẤM MÁY CASIO FX-580VN X</div>
          <ul class="p-casio">${casioHtml}</ul>
          <div class="p-570"><b>fx-570VN+:</b> ${formatCasio(p.casio570)}</div>
        </div>
      </div>
      <div class="p-foot">
        <span class="p-ex"><b>VD:</b> ${escapeHtml(p.example)}</span>
        <span class="p-trap"><b>⚠ Bẫy:</b> ${escapeHtml(p.trap)}</span>
      </div>
    </article>
  `;
}

function sheetHeader(num, subtitle) {
  return `
    <header class="sheet-header">
      <div class="sh-left">
        <span class="sh-tag">MT2013 • QUY TRÌNH GIẢI &amp; CASIO</span>
        <span class="sh-title">TỜ A4 SỐ ${num}/5 — ${subtitle}</span>
      </div>
      <div class="sh-student">
        Họ tên SV: <span class="blank-lg"></span> MSSV: <span class="blank-sm"></span>
      </div>
    </header>
  `;
}

// 2. Extract verified Sheet 4 & Sheet 5 (Z, t, chi2, F tables) from to-cong-thuc-5-a4.html
const tablesHtml = fs.readFileSync(tablesHtmlPath, "utf8");
const mSheet4 = tablesHtml.match(/<section class="a4-sheet" id="sheet-4">[\s\S]*?<\/section>/);
const mSheet5 = tablesHtml.match(/<section class="a4-sheet" id="sheet-5">[\s\S]*?<\/section>/);
if (!mSheet4 || !mSheet5) {
  throw new Error("Could not extract sheet-4 and sheet-5 from to-cong-thuc-5-a4.html");
}

// Organize 17 patterns cleanly across Sheets 1, 2, 3 (5 + 6 + 6 = 17 cards)
const sheet1Cards = ["c1-d1", "c1-d2", "c1-d3", "c1-d4", "c1-d5"].map((id) => renderCard(byId[id])).join("\n");
const sheet2Cards = ["c2-d1", "c2-d2", "c2-d3", "c2-d4", "c3-d1", "c3-d2"].map((id) => renderCard(byId[id])).join("\n");
const sheet3Cards = ["c3-d3", "c3-d4", "c4-d1", "c4-d2", "c5-d1", "c5-d2"].map((id) => renderCard(byId[id])).join("\n");

const outHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Trọn Bộ 5 Tờ A4: 17 Dạng Quy Trình Giải + Bấm Máy Casio &amp; 4 Bảng Tra — MT2013</title>
  <style>
    :root {
      --ink: #0f2230;
      --muted: #455c6d;
      --teal: #0f5c6e;
      --teal-bg: #eaf5f8;
      --teal-bd: #b7dce6;
      --green: #0f6b56;
      --green-bg: #eefaf5;
      --green-bd: #b7e2cf;
      --amber: #92400e;
      --amber-bg: #fffbeb;
      --amber-bd: #fde68a;
      --line: #cbd9e2;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #dce5ec;
      color: var(--ink);
      font-family: "Segoe UI", Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar {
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
    }
    .tb-left { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .tb-title { font-weight: 800; font-size: 0.94rem; }
    .tb-note { font-size: 0.78rem; color: #b7d3e0; }
    .tb-actions { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; }
    .tb-btn {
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
    }
    .tb-btn:hover { background: rgba(255,255,255,0.2); }
    .tb-btn.primary {
      background: #f59e0b;
      border-color: #f59e0b;
      color: #1c1917;
    }
    .tb-btn.primary:hover { background: #d97706; color: #fff; }

    .sheets-wrap {
      padding: 16px 10px 36px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    .a4-sheet {
      width: 210mm;
      height: 297mm;
      background: #fff;
      padding: 5mm 6mm 4.5mm;
      box-shadow: 0 8px 24px rgba(16, 35, 49, 0.18);
      display: flex;
      flex-direction: column;
      gap: 4px;
      overflow: hidden;
      font-size: 6.7pt;
      line-height: 1.18;
    }

    .sheet-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.7px solid var(--teal);
      padding-bottom: 2.5px;
      margin-bottom: 1px;
      gap: 8px;
    }
    .sh-left { display: flex; align-items: center; gap: 5px; }
    .sh-tag {
      background: var(--teal);
      color: #fff;
      font-weight: 800;
      font-size: 6.8pt;
      padding: 1.5px 5.5px;
      border-radius: 4px;
    }
    .sh-title { font-weight: 800; font-size: 7.9pt; color: var(--teal); }
    .sh-student { font-size: 7pt; color: var(--muted); white-space: nowrap; }
    .blank-lg { display: inline-block; width: 31mm; border-bottom: 1px dotted #556b7a; margin-right: 5px; }
    .blank-sm { display: inline-block; width: 16mm; border-bottom: 1px dotted #556b7a; }

    /* Pattern 2-column cards (matching user's exact preferred screenshot layout!) */
    .p-card {
      background: #f2f9fc;
      border: 1px solid #bae0f0;
      border-left: 3px solid #0284c7;
      border-radius: 6px;
      padding: 3.5px 5.5px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .p-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
    }
    .p-title {
      font-weight: 800;
      font-size: 7.25pt;
      color: #035f8a;
    }
    .p-freq {
      font-size: 6.2pt;
      font-weight: 700;
      background: #fef3c7;
      color: #92400e;
      padding: 1px 5px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .p-cols {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
      gap: 5px;
    }
    .p-col {
      border-radius: 5px;
      padding: 3.5px 5px;
      min-width: 0;
    }
    .p-col-steps {
      background: #ffffff;
      border: 0.8px solid #cfe2ec;
    }
    .p-col-casio {
      background: #f2fbf7;
      border: 0.8px solid #b5e3cf;
    }
    .p-col-h {
      font-weight: 800;
      font-size: 6.6pt;
      letter-spacing: 0.02em;
      margin-bottom: 2px;
    }
    .p-col-steps .p-col-h { color: var(--teal); }
    .p-col-casio .p-col-h { color: var(--green); }

    ul.p-steps, ul.p-casio {
      margin: 0;
      padding-left: 11px;
    }
    ul.p-steps { list-style: none; padding-left: 0; }
    ul.p-steps li, ul.p-casio li {
      margin-bottom: 1.3px;
      overflow-wrap: anywhere;
    }
    .p-570 {
      margin-top: 2px;
      padding-top: 2px;
      border-top: 0.7px dashed #a9dac4;
      font-size: 6.25pt;
      color: #164e3e;
    }

    .ck {
      display: inline-block;
      font-family: Consolas, monospace;
      font-size: 6.05pt;
      font-weight: 800;
      background: #102331;
      color: #fff;
      padding: 0 3.2px;
      border-radius: 3px;
      border-bottom: 1px solid #040d13;
      margin: 0 0.5px;
    }
    .ce {
      display: inline;
      font-family: Consolas, monospace;
      font-size: 6.2pt;
      background: #fff;
      color: #083344;
      border: 0.6px solid #c5dce6;
      border-radius: 3px;
      padding: 0 2.5px;
    }

    .p-foot {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 5px;
      font-size: 6.2pt;
      line-height: 1.15;
    }
    .p-ex {
      background: #e9f5fa;
      border: 0.6px solid #c3dfec;
      border-radius: 4px;
      padding: 2px 4.5px;
      color: #113548;
    }
    .p-trap {
      background: #fffbeb;
      border: 0.6px solid #fde68a;
      border-radius: 4px;
      padding: 2px 4.5px;
      color: #78350f;
    }

    /* Styles needed for Sheet 4 & Sheet 5 statistical lookup tables */
    h2.sec-title {
      margin: 2px 0 3px;
      font-size: 8.4pt;
      font-weight: 800;
      color: #fff;
      background: var(--teal);
      padding: 2.5px 7px;
      border-radius: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    h2.sec-title span.sub { font-weight: 600; font-size: 7.2pt; opacity: 0.92; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
    table.stat-tbl {
      width: 100%;
      border-collapse: collapse;
      font-family: Consolas, "Courier New", monospace;
      font-size: 6.55pt;
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }
    table.stat-tbl th, table.stat-tbl td {
      border: 0.7px solid #c3d3de;
      padding: 1.55px 2px;
      text-align: center;
    }
    table.stat-tbl thead th { background: #0f5c6e; color: #fff; font-weight: 800; }
    table.stat-tbl tbody th { background: #e8f4f7; color: #0d3d4c; font-weight: 800; }
    table.stat-tbl tbody tr:nth-child(even) td { background: #f7fafc; }
    table.stat-tbl.compact { font-size: 6.15pt; line-height: 1.1; }
    table.stat-tbl.compact th, table.stat-tbl.compact td { padding: 1.25px 1.6px; }
    .rule-note {
      font-size: 7.1pt;
      color: #1c3a4b;
      background: #f2f8fb;
      border: 1px solid #c8e0eb;
      border-radius: 4px;
      padding: 3px 6px;
    }

    .sheet-footer {
      margin-top: auto;
      padding-top: 2px;
      border-top: 0.8px solid #d7e3eb;
      display: flex;
      justify-content: space-between;
      font-size: 6.45pt;
      color: var(--muted);
    }

    /* Compact tuning for 6-card sheets (Sheet 2 & Sheet 3) so all 6 cards fit 100% cleanly */
    #sheet-2, #sheet-3 {
      font-size: 6.2pt;
      line-height: 1.13;
      gap: 3px;
      padding: 4.5mm 5.5mm 4mm;
    }
    #sheet-2 .p-card, #sheet-3 .p-card { padding: 2.8px 4.5px; gap: 2px; }
    #sheet-2 .p-title, #sheet-3 .p-title { font-size: 6.75pt; }
    #sheet-2 .p-col, #sheet-3 .p-col { padding: 2.5px 4.5px; }
    #sheet-2 .p-col-h, #sheet-3 .p-col-h { font-size: 6.2pt; margin-bottom: 1.5px; }
    #sheet-2 ul.p-steps li, #sheet-2 ul.p-casio li,
    #sheet-3 ul.p-steps li, #sheet-3 ul.p-casio li { margin-bottom: 1px; }
    #sheet-2 .p-foot, #sheet-3 .p-foot { font-size: 5.85pt; }
    #sheet-2 .ck, #sheet-3 .ck { font-size: 5.65pt; padding: 0 2.6px; }
    #sheet-2 .ce, #sheet-3 .ce { font-size: 5.8pt; }
    #sheet-2 .p-570, #sheet-3 .p-570 { font-size: 5.85pt; margin-top: 1.5px; padding-top: 1.5px; }

    @media (max-width: 820px) {
      .sheets-wrap { align-items: flex-start; overflow-x: auto; }
    }

    @media print {
      @page { size: A4 portrait; margin: 0; }
      html, body { background: #fff; }
      .toolbar { display: none !important; }
      .sheets-wrap { padding: 0; gap: 0; display: block; }
      .a4-sheet {
        margin: 0;
        box-shadow: none;
        width: 210mm;
        height: 297mm;
        page-break-after: always;
        break-after: page;
      }
      .a4-sheet:last-child { page-break-after: auto; break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="tb-left">
      <span class="tb-title">TRỌN BỘ 5 TỜ A4: 17 DẠNG QUY TRÌNH GIẢI + BẤM MÁY CASIO &amp; 4 BẢNG TRA (Z, t, χ², F)</span>
      <span class="tb-note">Đúng layout 2 cột trực quan (Quy trình giải | Bấm máy Casio) — In 1 phát trọn 5 tờ A4 mang vào phòng thi!</span>
    </div>
    <div class="tb-actions">
      <a class="tb-btn" href="#sheet-1">Tờ 1 (Ch.1)</a>
      <a class="tb-btn" href="#sheet-2">Tờ 2 (Ch.2 &amp; 3A)</a>
      <a class="tb-btn" href="#sheet-3">Tờ 3 (Ch.3B, 4 &amp; 5)</a>
      <a class="tb-btn" href="#sheet-4">Tờ 4 (Z &amp; t)</a>
      <a class="tb-btn" href="#sheet-5">Tờ 5 (χ² &amp; F)</a>
      <a class="tb-btn" href="index.html">← Web Ôn Thi</a>
      <button class="tb-btn primary" type="button" onclick="window.print()">🖨️ In / Lưu PDF (Trọn 5 tờ A4)</button>
    </div>
  </div>

  <div class="sheets-wrap">
    <!-- ==================== SHEET 1/5: CHAPTER 1 (5 PATTERNS) ==================== -->
    <section class="a4-sheet" id="sheet-1">
      ${sheetHeader(1, "CHƯƠNG 1: PHÂN PHỐI XÁC SUẤT & CLT (5 DẠNG: 1.1 – 1.5)")}
      ${sheet1Cards}
      <footer class="sheet-footer">
        <span>MT2013 • Xác suất &amp; Thống kê (ĐH Bách Khoa TP.HCM) — Quy trình giải + Phím bấm Casio fx-580VN X / 570VN+</span>
        <span>Tờ 1/5 — Chương 1 (Dạng 1.1 – 1.5)</span>
      </footer>
    </section>

    <!-- ==================== SHEET 2/5: CHAPTER 2 (4) + CHAPTER 3 (2) ==================== -->
    <section class="a4-sheet" id="sheet-2">
      ${sheetHeader(2, "CHƯƠNG 2: 1 MẪU (2.1 – 2.4) & CHƯƠNG 3: 2 MẪU TRUNG BÌNH (3.1 – 3.2)")}
      ${sheet2Cards}
      <footer class="sheet-footer">
        <span>MT2013 • Lưu ý vàng: Cỡ mẫu n dùng bảng Z Bách Khoa (90%→1.64, 95%→1.96, 99%→2.58); lấy Sx (KHÔNG lấy σx)!</span>
        <span>Tờ 2/5 — Chương 2 (2.1 – 2.4) &amp; Chương 3 (3.1 – 3.2)</span>
      </footer>
    </section>

    <!-- ==================== SHEET 3/5: CHAPTER 3 (2) + CHAPTER 4 (2) + CHAPTER 5 (2) ==================== -->
    <section class="a4-sheet" id="sheet-3">
      ${sheetHeader(3, "CHƯƠNG 3 (3.3 – 3.4) • CHƯƠNG 4: ANOVA & LSD (4.1 – 4.2) • CHƯƠNG 5: HỒI QUY (5.1 – 5.2)")}
      ${sheet3Cards}
      <footer class="sheet-footer">
        <span>MT2013 • Ghép cùng Tờ 4 (Z, t) và Tờ 5 (χ², F) phía sau là đủ tròn 5 tờ A4 phòng thi Bách Khoa!</span>
        <span>Tờ 3/5 — Chương 3 (3.3 – 3.4), Chương 4 &amp; Chương 5</span>
      </footer>
    </section>

    <!-- ==================== SHEET 4/5: Z & STUDENT-T TABLES ==================== -->
    ${mSheet4[0]}

    <!-- ==================== SHEET 5/5: CHI-SQUARE & FISHER F TABLES ==================== -->
    ${mSheet5[0]}
  </div>
</body>
</html>
`;

const outPath = path.join(rootDir, "to-casio-5-a4.html");
fs.writeFileSync(outPath, outHtml, "utf8");
console.log(`Generated: ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
console.log("CASIO_PACK_OK");
