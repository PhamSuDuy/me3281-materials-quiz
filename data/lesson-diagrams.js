window.PLC_LESSON_DIAGRAMS = (function () {
  "use strict";

  // Helper: authentic TIA Portal styled SVG wrapper
  function wrapSvg(w, h, title, body) {
    return `
<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
  <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff" rx="8" />
  <rect x="0" y="0" width="${w}" height="28" fill="#f1f5f9" rx="8" />
  <rect x="0" y="20" width="${w}" height="8" fill="#f1f5f9" />
  <line x1="0" y1="28" x2="${w}" y2="28" stroke="#cbd5e1" stroke-width="1" />
  <text x="12" y="19" fill="#0f4c81" font-size="12" font-weight="700">${title}</text>
  ${body}
</svg>`;
  }

  // Ladder drawing helpers
  function rail(x, y1, y2) {
    return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#16a34a" stroke-width="3" />`;
  }
  function wire(x1, y1, x2, y2, color) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color || "#1d4ed8"}" stroke-width="2" />`;
  }
  function contact(cx, cy, topLabel, subLabel, type) {
    // type: 'NO' | 'NC' | 'P'
    const slash =
      type === "NC"
        ? `<line x1="${cx - 6}" y1="${cy + 9}" x2="${cx + 6}" y2="${cy - 9}" stroke="#dc2626" stroke-width="2" />`
        : type === "P"
          ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#b45309" font-size="11" font-weight="800">P</text>`
          : "";
    return `
      <line x1="${cx - 8}" y1="${cy - 10}" x2="${cx - 8}" y2="${cy + 10}" stroke="#0f172a" stroke-width="2.2" />
      <line x1="${cx + 8}" y1="${cy - 10}" x2="${cx + 8}" y2="${cy + 10}" stroke="#0f172a" stroke-width="2.2" />
      ${slash}
      <text x="${cx}" y="${cy - 15}" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">${topLabel}</text>
      ${subLabel ? `<text x="${cx}" y="${cy + 23}" text-anchor="middle" fill="#475569" font-size="10">${subLabel}</text>` : ""}
    `;
  }
  function coil(cx, cy, topLabel, subLabel, mark) {
    return `
      <path d="M${cx - 8},${cy - 10} Q${cx - 14},${cy} ${cx - 8},${cy + 10}" fill="none" stroke="#0f172a" stroke-width="2.2" />
      <path d="M${cx + 8},${cy - 10} Q${cx + 14},${cy} ${cx + 8},${cy + 10}" fill="none" stroke="#0f172a" stroke-width="2.2" />
      ${mark ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#15803d" font-size="11" font-weight="800">${mark}</text>` : ""}
      <text x="${cx}" y="${cy - 15}" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">${topLabel}</text>
      ${subLabel ? `<text x="${cx}" y="${cy + 23}" text-anchor="middle" fill="#475569" font-size="10">${subLabel}</text>` : ""}
    `;
  }
  function box(x, y, w, h, header, topTag, color, rowsHtml) {
    const c = color || "#0f4c81";
    return `
      ${topTag ? `<text x="${x + w / 2}" y="${y - 6}" text-anchor="middle" fill="#0f4c81" font-size="10.5" font-weight="700">${topTag}</text>` : ""}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#f8fafc" stroke="${c}" stroke-width="1.8" />
      <rect x="${x}" y="${y}" width="${w}" height="22" rx="3" fill="${c}" />
      <text x="${x + w / 2}" y="${y + 15}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">${header}</text>
      ${rowsHtml}
    `;
  }

  return {
    /* ===== CHƯƠNG 1 ===== */
    c1_scan_latch: wrapSvg(
      620,
      250,
      "C1 — Vòng quét (Scan Cycle) & Network tự giữ Start NO / Stop NC / OL NC",
      `
      <!-- Top: Scan cycle flow -->
      <rect x="16" y="42" width="90" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <text x="61" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">OB100</text>
      <text x="61" y="71" text-anchor="middle" font-size="9.5" fill="#92400e">Chạy 1 lần</text>
      <line x1="106" y1="60" x2="132" y2="60" stroke="#64748b" stroke-width="1.8" />
      <polygon points="132,56 140,60 132,64" fill="#64748b" />

      <rect x="142" y="40" width="106" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
      <text x="195" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. Đọc PII (I)</text>
      <text x="195" y="71" text-anchor="middle" font-size="9.5" fill="#475569">Ngõ vào vật lý</text>
      <line x1="248" y1="60" x2="270" y2="60" stroke="#0f4c81" stroke-width="1.8" />
      <polygon points="270,56 278,60 270,64" fill="#0f4c81" />

      <rect x="280" y="40" width="128" height="40" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5" />
      <text x="344" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">2. Chạy OB1</text>
      <text x="344" y="71" text-anchor="middle" font-size="9.5" fill="#475569">Từ trên xuống, gọi FC/FB</text>
      <line x1="408" y1="60" x2="430" y2="60" stroke="#0f4c81" stroke-width="1.8" />
      <polygon points="430,56 438,60 430,64" fill="#0f4c81" />

      <rect x="440" y="40" width="160" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5" />
      <text x="520" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3-4. Chẩn đoán &amp; Ghi PIQ</text>
      <text x="520" y="71" text-anchor="middle" font-size="9.5" fill="#475569">Xuất ra ngõ ra Q</text>
      <polyline points="520,80 520,94 195,94 195,84" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,2" />
      <polygon points="191,86 195,79 199,86" fill="#16a34a" />
      <text x="355" y="106" text-anchor="middle" font-size="10" fill="#15803d" font-weight="600">Lặp liên tục mỗi chu kỳ quét (Scan Time)</text>

      <!-- Divider -->
      <line x1="16" y1="118" x2="604" y2="118" stroke="#e2e8f0" stroke-width="1" />
      <text x="20" y="135" fill="#334155" font-size="11.5" font-weight="700">Network ví dụ (C1-VD2): Mạch tự giữ (Stop &amp; OL đấu NC ngoài thực tế → vẽ -| |- trong LAD)</text>

      <!-- Ladder network -->
      ${rail(26, 146, 236)}
      ${wire(26, 168, 92, 168)}
      ${contact(100, 168, "%I0.0", "Start (NO)", "NO")}
      ${wire(108, 168, 174, 168)}
      <!-- Latch branch -->
      ${wire(54, 168, 54, 214)}
      ${wire(54, 214, 92, 214)}
      ${contact(100, 214, "%Q0.0", "Tự giữ", "NO")}
      ${wire(108, 214, 154, 214)}
      ${wire(154, 214, 154, 168)}
      <!-- Stop NC (drawn as NO) & OL NC (drawn as NO) -->
      ${wire(174, 168, 232, 168)}
      ${contact(240, 168, "%I0.1", "Stop (NC→NO)", "NO")}
      ${wire(248, 168, 352, 168)}
      ${contact(360, 168, "%I0.2", "OL (NC→NO)", "NO")}
      ${wire(368, 168, 502, 168)}
      ${coil(514, 168, "%Q0.0", "Motor", "")}
      ${wire(526, 168, 588, 168)}
      `
    ),

    c1_big_endian: wrapSvg(
      620,
      155,
      "C1 — Cấu trúc vùng nhớ Big-Endian (ID 8 / MW 10) & Tránh trùng byte",
      `
      <text x="20" y="50" fill="#0f172a" font-size="11.5" font-weight="700">ID 8 (DWord — 32 bit = 4 Byte):</text>
      <rect x="20" y="60" width="140" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5" />
      <text x="90" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">IB 8 (MSB)</text>
      <text x="90" y="96" text-anchor="middle" font-size="10" fill="#475569">I8.7 ... I8.0</text>
      <rect x="160" y="60" width="140" height="44" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
      <text x="230" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">IB 9</text>
      <text x="230" y="96" text-anchor="middle" font-size="10" fill="#475569">I9.7 ... I9.0</text>
      <rect x="300" y="60" width="140" height="44" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
      <text x="370" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">IB 10</text>
      <text x="370" y="96" text-anchor="middle" font-size="10" fill="#475569">I10.7 ... I10.0</text>
      <rect x="440" y="60" width="150" height="44" fill="#dcfce7" stroke="#15803d" stroke-width="1.5" />
      <text x="515" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">IB 11 (LSB)</text>
      <text x="515" y="96" text-anchor="middle" font-size="10" fill="#475569">I11.7 ... I11.0</text>

      <line x1="20" y1="114" x2="300" y2="114" stroke="#1d4ed8" stroke-width="2" />
      <text x="160" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">IW 8 (Word cao: IB8 | IB9)</text>
      <line x1="300" y1="114" x2="590" y2="114" stroke="#15803d" stroke-width="2" />
      <text x="445" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">IW 10 (Word thấp: IB10 | IB11)</text>
      <text x="305" y="147" text-anchor="middle" font-size="10.5" fill="#b91c1c" font-weight="600">⚠ Quy tắc: Word cách nhau 2 (MW0, MW2, MW4...); DWord cách nhau 4 (MD0, MD4, MD8...)</text>
      `
    ),

    /* ===== CHƯƠNG 2 ===== */
    c2_sr_edge: wrapSvg(
      620,
      270,
      "C2 — Flip-Flop SR vs RS (Siemens) & Network 1 nút nhấn 2 tác động (-|P|-)",
      `
      <!-- Top: SR vs RS side by side -->
      ${box(
        30,
        52,
        118,
        74,
        "SR (Ưu tiên R)",
        "M0.0",
        "#b91c1c",
        `
        <line x1="10" y1="88" x2="30" y2="88" stroke="#1d4ed8" stroke-width="2" />
        <text x="36" y="92" font-size="10.5" font-weight="700" fill="#0f172a">S</text>
        <line x1="10" y1="112" x2="30" y2="112" stroke="#dc2626" stroke-width="2" />
        <text x="36" y="116" font-size="10.5" font-weight="700" fill="#dc2626">R1</text>
        <text x="142" y="92" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">Q</text>
        <line x1="148" y1="88" x2="178" y2="88" stroke="#15803d" stroke-width="2" />
        <text x="192" y="92" font-size="10.5" fill="#b91c1c" font-weight="700">S=1, R=1 ⇒ Q=0</text>
        `
      )}

      ${box(
        330,
        52,
        118,
        74,
        "RS (Ưu tiên S)",
        "M0.0",
        "#15803d",
        `
        <line x1="310" y1="88" x2="330" y2="88" stroke="#dc2626" stroke-width="2" />
        <text x="336" y="92" font-size="10.5" font-weight="700" fill="#0f172a">R</text>
        <line x1="310" y1="112" x2="330" y2="112" stroke="#15803d" stroke-width="2" />
        <text x="336" y="116" font-size="10.5" font-weight="700" fill="#15803d">S1</text>
        <text x="442" y="92" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">Q</text>
        <line x1="448" y1="88" x2="478" y2="88" stroke="#15803d" stroke-width="2" />
        <text x="488" y="92" font-size="10.5" fill="#15803d" font-weight="700">S=1, R=1 ⇒ Q=1</text>
        `
      )}

      <line x1="16" y1="138" x2="604" y2="138" stroke="#e2e8f0" stroke-width="1" />
      <text x="20" y="155" fill="#334155" font-size="11.5" font-weight="700">Network ví dụ (C2 Trang 16): 1 nút nhấn 2 tác động (Toggle) — Bắt buộc dùng bit trung gian M0.1</text>

      <!-- NW1 -->
      ${rail(26, 166, 258)}
      ${wire(26, 190, 82, 190)}
      ${contact(90, 190, "%I0.0", "M0.0", "P")}
      ${wire(98, 190, 192, 190)}
      ${contact(200, 190, "%Q0.0", "Đang tắt", "NC")}
      ${wire(208, 190, 312, 190)}
      ${coil(324, 190, "%M0.1", "Set trung gian", "S")}
      ${wire(336, 190, 376, 190)}

      <!-- Branch down for R -->
      ${wire(142, 190, 142, 238)}
      ${wire(142, 238, 192, 238)}
      ${contact(200, 238, "%Q0.0", "Đang sáng", "NO")}
      ${wire(208, 238, 312, 238)}
      ${coil(324, 238, "%M0.1", "Reset trung gian", "R")}
      ${wire(336, 238, 376, 238)}

      <!-- NW2 on right -->
      <line x1="398" y1="166" x2="398" y2="258" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3" />
      <text x="412" y="178" fill="#475569" font-size="10.5" font-weight="700">NW2: Xuất ra đèn</text>
      ${rail(416, 190, 240)}
      ${wire(416, 214, 466, 214)}
      ${contact(474, 214, "%M0.1", "", "NO")}
      ${wire(482, 214, 542, 214)}
      ${coil(554, 214, "%Q0.0", "Đèn", "")}
      ${wire(566, 214, 600, 214)}
      `
    ),

    /* ===== CHƯƠNG 3 ===== */
    c3_compare_net: wrapSvg(
      620,
      190,
      "C3 — Network ví dụ Lệnh So sánh CMP (Kiểm tra dải 10 <= %MW0 <= 50 & Bằng == 25)",
      `
      <text x="20" y="48" fill="#475569" font-size="11" font-weight="700">Network 1: Bật %Q0.1 khi 10 &lt;= %MW0 &lt;= 50 (mắc nối tiếp 2 tiếp điểm so sánh kiểu Int)</text>
      ${rail(26, 56, 114)}
      ${wire(26, 86, 72, 86)}
      ${contact(80, 86, "%I0.0", "Enable", "NO")}
      ${wire(88, 86, 150, 86)}

      <rect x="150" y="60" width="96" height="52" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8" />
      <text x="198" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">%MW0</text>
      <text x="198" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">&gt;= Int</text>
      <text x="198" y="105" text-anchor="middle" font-size="10.5" fill="#475569">10</text>

      ${wire(246, 86, 300, 86)}
      <rect x="300" y="60" width="96" height="52" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8" />
      <text x="348" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">%MW0</text>
      <text x="348" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">&lt;= Int</text>
      <text x="348" y="105" text-anchor="middle" font-size="10.5" fill="#475569">50</text>

      ${wire(396, 86, 514, 86)}
      ${coil(526, 86, "%Q0.1", "Vùng TB", "")}
      ${wire(538, 86, 594, 86)}

      <text x="20" y="138" fill="#475569" font-size="11" font-weight="700">Network 2: Bật %Q0.3 khi %MW0 == 25 (2 toán hạng bắt buộc cùng kiểu dữ liệu)</text>
      ${rail(26, 144, 182)}
      ${wire(26, 164, 150, 164)}
      <rect x="150" y="144" width="120" height="38" rx="4" fill="#f0fdf4" stroke="#15803d" stroke-width="1.8" />
      <text x="210" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">%MW0 == 25</text>
      <text x="210" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">(Int)</text>
      ${wire(270, 164, 514, 164)}
      ${coil(526, 164, "%Q0.3", "Đúng ngưỡng", "")}
      ${wire(538, 164, 594, 164)}
      `
    ),

    /* ===== CHƯƠNG 4 ===== */
    c4_s5time_star_delta: wrapSvg(
      620,
      305,
      "C4 — Cấu trúc 16-bit S5TIME (BI vs BCD) & Mạch Sao – Tam giác có trễ 40ms",
      `
      <!-- Top: S5TIME 16-bit breakdown -->
      <text x="16" y="47" font-size="11" font-weight="700" fill="#0f172a">Ví dụ: S_ODT còn 6s 600ms (= 66 × 0,1s) → BCD = 16#1066 | BI = 16#0042 (66₁₀ = 42₁₆)</text>
      <rect x="16" y="56" width="110" height="38" fill="#e2e8f0" stroke="#64748b" />
      <text x="71" y="72" text-anchor="middle" font-size="10.5" font-weight="700">Bit 15..14</text>
      <text x="71" y="87" text-anchor="middle" font-size="10" fill="#475569">00 (không dùng)</text>
      <rect x="126" y="56" width="130" height="38" fill="#fef3c7" stroke="#d97706" />
      <text x="191" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Bit 13..12 (Base)</text>
      <text x="191" y="87" text-anchor="middle" font-size="10" fill="#92400e">01 = 0,1s (mã 1)</text>
      <rect x="256" y="56" width="114" height="38" fill="#dbeafe" stroke="#1d4ed8" />
      <text x="313" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Bit 11..8 (Trăm)</text>
      <text x="313" y="87" text-anchor="middle" font-size="10" fill="#1e3a8a">0000 (0)</text>
      <rect x="370" y="56" width="114" height="38" fill="#dbeafe" stroke="#1d4ed8" />
      <text x="427" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Bit 7..4 (Chục)</text>
      <text x="427" y="87" text-anchor="middle" font-size="10" fill="#1e3a8a">0110 (6)</text>
      <rect x="484" y="56" width="120" height="38" fill="#dbeafe" stroke="#1d4ed8" />
      <text x="544" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Bit 3..0 (Đơn vị)</text>
      <text x="544" y="87" text-anchor="middle" font-size="10" fill="#1e3a8a">0110 (6)</text>

      <line x1="16" y1="106" x2="604" y2="106" stroke="#e2e8f0" stroke-width="1" />
      <text x="16" y="123" font-size="11.5" font-weight="700" fill="#334155">Mạch Sao – Tam giác có trễ chuyển đổi 40ms (T1 cắt Sao sau 8s → T2 chờ 40ms → đóng Tam giác)</text>

      ${rail(24, 134, 294)}
      <!-- Row 1: T1 & T2 -->
      ${wire(24, 166, 62, 166)}
      ${contact(70, 166, "%Q0.0", "Main", "NO")}
      ${wire(78, 166, 120, 166)}
      ${box(
        120,
        142,
        104,
        54,
        "TON (T1)",
        "8s chạy Sao",
        "#0f4c81",
        `
        <text x="126" y="170" font-size="10" font-weight="700">IN</text>
        <text x="126" y="188" font-size="10" fill="#1d4ed8">PT: T#8s</text>
        <text x="218" y="170" text-anchor="end" font-size="10" font-weight="700">Q</text>
        `
      )}
      ${wire(224, 166, 280, 166)}
      <text x="252" y="159" text-anchor="middle" font-size="9.5" fill="#0f4c81" font-weight="700">T1_Done</text>
      ${box(
        280,
        142,
        112,
        54,
        "TON (T2)",
        "Trễ 40ms",
        "#0d9488",
        `
        <text x="286" y="170" font-size="10" font-weight="700">IN</text>
        <text x="286" y="188" font-size="10" fill="#0f766e">PT: T#40ms</text>
        <text x="386" y="170" text-anchor="end" font-size="10" font-weight="700">Q</text>
        `
      )}
      ${wire(392, 166, 480, 166)}
      ${coil(492, 166, "T2_Done", "Đóng Δ", "")}
      ${wire(504, 166, 594, 166)}

      <!-- Row 2: Star -->
      ${wire(24, 226, 82, 226)}
      ${contact(90, 226, "%Q0.0", "Main", "NO")}
      ${wire(98, 226, 192, 226)}
      ${contact(200, 226, "T1_Done", "Chưa hết 8s", "NC")}
      ${wire(208, 226, 322, 226)}
      ${contact(330, 226, "%Q0.2", "Khóa chéo Δ", "NC")}
      ${wire(338, 226, 480, 226)}
      ${coil(492, 226, "%Q0.1", "Star (Y)", "")}
      ${wire(504, 226, 594, 226)}

      <!-- Row 3: Delta -->
      ${wire(24, 274, 82, 274)}
      ${contact(90, 274, "%Q0.0", "Main", "NO")}
      ${wire(98, 274, 192, 274)}
      ${contact(200, 274, "T2_Done", "Sau 8s+40ms", "NO")}
      ${wire(208, 274, 322, 274)}
      ${contact(330, 274, "%Q0.1", "Khóa chéo Y", "NC")}
      ${wire(338, 274, 480, 274)}
      ${coil(492, 274, "%Q0.2", "Delta (Δ)", "")}
      ${wire(504, 274, 594, 274)}
      `
    ),

    /* ===== CHƯƠNG 5 ===== */
    c5_counter_compare: wrapSvg(
      620,
      225,
      "C5 — So sánh trực quan IEC CTU (đếm đủ 10 tự bật Q) vs SIMATIC S_CU (phải thêm CMP)",
      `
      <!-- Left: IEC CTU -->
      <text x="16" y="48" font-size="11.5" font-weight="700" fill="#15803d">Cách 1 (Khuyên dùng): IEC CTU — CV &gt;= PV ⇒ Q=1</text>
      ${rail(22, 58, 134)}
      ${wire(22, 82, 56, 82)}
      ${contact(64, 82, "%I0.2", "Sensor", "NO")}
      ${wire(72, 82, 112, 82)}
      ${wire(22, 108, 56, 108)}
      ${contact(64, 108, "%I0.3", "Reset", "NO")}
      ${wire(72, 108, 112, 108)}
      ${box(
        112,
        62,
        100,
        74,
        "CTU (DB1)",
        "",
        "#15803d",
        `
        <text x="118" y="96" font-size="10" font-weight="700">CU</text>
        <text x="118" y="112" font-size="10" font-weight="700">R</text>
        <text x="118" y="128" font-size="10" fill="#1d4ed8">PV: 10</text>
        <text x="206" y="96" text-anchor="end" font-size="10" font-weight="700">Q</text>
        <text x="206" y="124" text-anchor="end" font-size="10" fill="#475569">CV</text>
        `
      )}
      ${wire(212, 92, 258, 92)}
      ${coil(270, 92, "%Q0.1", "Đủ 10", "")}

      <!-- Divider -->
      <line x1="305" y1="38" x2="305" y2="215" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3" />

      <!-- Right: SIMATIC S_CU + CMP -->
      <text x="318" y="48" font-size="11.5" font-weight="700" fill="#b45309">Cách 2: SIMATIC S_CU — Q=1 ngay từ CV=1!</text>
      ${rail(322, 58, 206)}
      ${wire(322, 86, 366, 86)}
      ${box(
        366,
        62,
        104,
        82,
        "S_CU (C0)",
        "",
        "#b45309",
        `
        <text x="372" y="94" font-size="10">CU: %I0.2</text>
        <text x="372" y="109" font-size="10">S: FALSE</text>
        <text x="372" y="124" font-size="10">PV: C#0</text>
        <text x="372" y="138" font-size="10">R: %I0.3</text>
        <text x="464" y="94" text-anchor="end" font-size="9.5" fill="#dc2626">Q(CV&gt;0)</text>
        <text x="464" y="122" text-anchor="end" font-size="10" font-weight="700">CV</text>
        `
      )}
      ${wire(470, 118, 514, 118)}
      <text x="548" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">%MW12</text>

      <!-- CMP row -->
      ${wire(322, 180, 366, 180)}
      <rect x="366" y="160" width="118" height="40" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6" />
      <text x="425" y="176" text-anchor="middle" font-size="10.5" font-weight="700">%MW12 &gt;= 10</text>
      <text x="425" y="191" text-anchor="middle" font-size="10" fill="#1d4ed8">(Int)</text>
      ${wire(484, 180, 540, 180)}
      ${coil(552, 180, "%Q0.1", "Đủ 10", "")}

      <text x="155" y="175" text-anchor="middle" font-size="10.5" fill="#15803d" font-weight="600">✔ Q tự bật khi CV &gt;= 10</text>
      <text x="155" y="194" text-anchor="middle" font-size="10" fill="#475569">Dải: 0..32767 (CTU) / -32768..32767 (CTD)</text>
      `
    ),

    /* ===== CHƯƠNG 6 ===== */
    c6_analog_chain: wrapSvg(
      620,
      235,
      "C6 — Chuỗi xử lý Analog: PIW → SCALE (FC105) → Xử lý → UNSCALE (FC106) → PQW",
      `
      <!-- Sensor -->
      <rect x="14" y="76" width="84" height="54" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" />
      <text x="56" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Cảm biến</text>
      <text x="56" y="110" text-anchor="middle" font-size="10" fill="#92400e">4..20 mA</text>
      <text x="56" y="123" text-anchor="middle" font-size="9.5" fill="#475569">→ PIW (0..27648)</text>
      <line x1="98" y1="103" x2="122" y2="103" stroke="#0f4c81" stroke-width="2" />
      <polygon points="122,99 130,103 122,107" fill="#0f4c81" />

      <!-- SCALE box -->
      ${box(
        132,
        54,
        142,
        112,
        "SCALE (FC105)",
        "INT → REAL",
        "#0f4c81",
        `
        <text x="138" y="92" font-size="10">IN: %IW800:P</text>
        <text x="138" y="108" font-size="10">HI_LIM: 10.0</text>
        <text x="138" y="124" font-size="10">LO_LIM: 0.0</text>
        <text x="138" y="140" font-size="10">BIPOLAR: M0.1</text>
        <text x="268" y="92" text-anchor="end" font-size="9.5" fill="#b45309">RET_VAL</text>
        <text x="268" y="124" text-anchor="end" font-size="10.5" font-weight="700" fill="#15803d">OUT</text>
        `
      )}

      <!-- Middle REAL -->
      <line x1="274" y1="120" x2="338" y2="120" stroke="#15803d" stroke-width="2.2" />
      <polygon points="338,116 346,120 338,124" fill="#15803d" />
      <rect x="282" y="88" width="52" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" />
      <text x="308" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">%MD4</text>
      <text x="308" y="136" text-anchor="middle" font-size="9.5" fill="#475569">0..10.0</text>

      <!-- UNSCALE box -->
      ${box(
        348,
        54,
        148,
        112,
        "UNSCALE (FC106)",
        "REAL → INT",
        "#0d9488",
        `
        <text x="354" y="92" font-size="10">IN: %MD4</text>
        <text x="354" y="108" font-size="10">HI_LIM: 10.0</text>
        <text x="354" y="124" font-size="10">LO_LIM: 0.0</text>
        <text x="354" y="140" font-size="10">BIPOLAR: M0.1</text>
        <text x="490" y="92" text-anchor="end" font-size="9.5" fill="#b45309">RET_VAL</text>
        <text x="490" y="124" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">OUT</text>
        `
      )}

      <!-- Actuator -->
      <line x1="496" y1="120" x2="518" y2="120" stroke="#1d4ed8" stroke-width="2" />
      <polygon points="518,116 526,120 518,124" fill="#1d4ed8" />
      <rect x="528" y="82" width="78" height="58" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6" />
      <text x="567" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Biến tần/Van</text>
      <text x="567" y="116" text-anchor="middle" font-size="9.5" fill="#475569">%QW2:P</text>
      <text x="567" y="130" text-anchor="middle" font-size="9.5" fill="#1d4ed8">(0..27648)</text>

      <!-- Bottom quick reference -->
      <rect x="14" y="180" width="592" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="310" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">BIPOLAR=0: K1=0, K2=27648  |  BIPOLAR=1: K1=-27648, K2=27648  |  Pt100: Đọc trực tiếp (°C × 10)</text>
      <text x="310" y="215" text-anchor="middle" font-size="10.5" fill="#b91c1c" font-weight="600">Vượt giới hạn (VD: SCALE IN=30000 hoặc UNSCALE IN=15.0) ⇒ Kẹp tại biên, RET_VAL = 16#0008, ENO = 0</text>
      `
    ),

    /* ===== CHƯƠNG 7 ===== */
    c7_conv_dt: wrapSvg(
      620,
      250,
      "C7 — Task 2 ghép Byte BCD (%MB5 → %MW14 → INT) & Cấu trúc 8 Byte Date_And_Time",
      `
      <!-- Top: Task 2 flow -->
      <text x="16" y="48" font-size="11" font-weight="700" fill="#0f172a">Task 2 (Trang 8): Đổi 1 byte BCD %MB5 → INT %MW24 (Big-Endian: Byte cao = 0, Byte thấp = %MB5)</text>
      ${box(
        18,
        58,
        122,
        54,
        "MOVE (Byte thấp)",
        "",
        "#0f4c81",
        `<text x="79" y="96" text-anchor="middle" font-size="10.5" font-weight="700">%MB5 ──► %MB15</text>`
      )}
      <line x1="140" y1="85" x2="168" y2="85" stroke="#15803d" stroke-width="2" />
      <polygon points="168,81 176,85 168,89" fill="#15803d" />
      ${box(
        178,
        58,
        122,
        54,
        "MOVE (Byte cao)",
        "",
        "#0f4c81",
        `<text x="239" y="96" text-anchor="middle" font-size="10.5" font-weight="700">0 ──► %MB14</text>`
      )}
      <line x1="300" y1="85" x2="328" y2="85" stroke="#15803d" stroke-width="2" />
      <polygon points="328,81 336,85 328,89" fill="#15803d" />
      ${box(
        338,
        58,
        142,
        54,
        "CONV (Bcd16→Int)",
        "",
        "#0d9488",
        `<text x="409" y="96" text-anchor="middle" font-size="10.5" font-weight="700">%MW14 ──► %MW24</text>`
      )}
      <rect x="494" y="64" width="112" height="44" rx="5" fill="#fef3c7" stroke="#d97706" />
      <text x="550" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">%MW14 = 16#00xx</text>
      <text x="550" y="98" text-anchor="middle" font-size="9.5" fill="#92400e">MB14(0) | MB15(xx)</text>

      <line x1="16" y1="126" x2="604" y2="126" stroke="#e2e8f0" stroke-width="1" />
      <text x="16" y="144" font-size="11" font-weight="700" fill="#0f172a">Kiểu Date_And_Time (#OB1_DATE_TIME = 8 byte BCD từ LB12 đến LB19) + SHR có dấu:</text>

      ${[
        ["LB12", "Năm", "00..99"],
        ["LB13", "Tháng", "01..12"],
        ["LB14", "Ngày", "01..31"],
        ["LB15", "Giờ", "00..23"],
        ["LB16", "Phút", "00..59"],
        ["LB17", "Giây", "00..59"],
        ["LB18", "ms", "trăm/chục"],
        ["LB19", "ms | Thứ", "1=CN..7=T7"]
      ]
        .map((c, i) => {
          const x = 16 + i * 74;
          const fill = i === 7 ? "#dcfce7" : "#eff6ff";
          const st = i === 7 ? "#16a34a" : "#2563eb";
          return `
          <rect x="${x}" y="154" width="71" height="48" rx="4" fill="${fill}" stroke="${st}" stroke-width="1.3" />
          <text x="${x + 35}" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${c[0]}</text>
          <text x="${x + 35}" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="${st}">${c[1]}</text>
          <text x="${x + 35}" y="197" text-anchor="middle" font-size="9" fill="#475569">${c[2]}</text>
          `;
        })
        .join("")}

      <rect x="16" y="212" width="588" height="28" rx="5" fill="#fef2f2" stroke="#fca5a5" />
      <text x="310" y="230" text-anchor="middle" font-size="10.5" fill="#991b1b" font-weight="600">SHR (Int, N=3) trên số âm 1010_0000_0000_1001 ⇒ 1111_0100_0000_0001 (giữ bit dấu = 1)</text>
      `
    ),

    /* ===== CHƯƠNG 8 ===== */
    c8_fc_fb_arch: wrapSvg(
      620,
      250,
      "C8 — Ví dụ FC1 (2 Motor 1 Timer 16s) & FB1 + Multi-instance TONR (3 Motor bảo trì)",
      `
      <!-- Left: FC1 2-motor -->
      <text x="16" y="47" font-size="11" font-weight="700" fill="#0f4c81">Mẫu FC1 ("Motor") — Không có DB riêng</text>
      ${box(
        18,
        66,
        134,
        104,
        "FC1 (Motor)",
        "Gọi 2 lần trong OB1",
        "#0f4c81",
        `
        <text x="24" y="102" font-size="10">Timer: Timer.ET</text>
        <text x="24" y="117" font-size="10">ON_1:  T#2s (1s)</text>
        <text x="24" y="132" font-size="10">OFF_1: T#4s (9s)</text>
        <text x="24" y="147" font-size="10">ON_2:  T#8s (13s)</text>
        <text x="24" y="162" font-size="10">OFF_2: T#12s(14s)</text>
        `
      )}
      <line x1="152" y1="115" x2="180" y2="115" stroke="#15803d" stroke-width="2" />
      <rect x="180" y="92" width="110" height="46" rx="5" fill="#f0fdf4" stroke="#16a34a" />
      <text x="235" y="111" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Q0.0 (Motor 1)</text>
      <text x="235" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Q0.1 (Motor 2)</text>
      <text x="155" y="192" text-anchor="middle" font-size="10" fill="#475569">Bên trong FC1: (ET≥ON1 &amp; ET≤OFF1)</text>
      <text x="155" y="206" text-anchor="middle" font-size="10" fill="#475569">OR (ET≥ON2 &amp; ET≤OFF2) → #Motor</text>
      <text x="155" y="228" text-anchor="middle" font-size="10" fill="#0f4c81" font-weight="700">1 Timer TON 16s tự lặp bằng NOT Timer.Q</text>

      <!-- Divider -->
      <line x1="306" y1="38" x2="306" y2="238" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3" />

      <!-- Right: FB1 3-motor TONR -->
      <text x="320" y="47" font-size="11" font-weight="700" fill="#0d9488">Mẫu FB1 ("Motor") — Có Instance DB + Static TONR</text>
      ${box(
        320,
        66,
        134,
        96,
        "FB1 (Motor)",
        "Static: #TimerTONR",
        "#0d9488",
        `
        <text x="326" y="102" font-size="10">Start / Stop</text>
        <text x="326" y="118" font-size="10">Reset (xóa TONR)</text>
        <text x="326" y="134" font-size="10">MaxTime (Time)</text>
        <text x="448" y="118" text-anchor="end" font-size="10" font-weight="700" fill="#15803d">MotorOut</text>
        `
      )}

      <line x1="454" y1="90" x2="486" y2="76" stroke="#0d9488" stroke-width="1.6" />
      <line x1="454" y1="114" x2="486" y2="114" stroke="#0d9488" stroke-width="1.6" />
      <line x1="454" y1="138" x2="486" y2="152" stroke="#0d9488" stroke-width="1.6" />

      <rect x="486" y="60" width="120" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7" />
      <text x="546" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Motor_DB_1</text>
      <text x="546" y="87" text-anchor="middle" font-size="9.5" fill="#475569">Max = 15s → Q0.0</text>

      <rect x="486" y="98" width="120" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7" />
      <text x="546" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Motor_DB_2</text>
      <text x="546" y="125" text-anchor="middle" font-size="9.5" fill="#475569">Max = 20s → Q0.1</text>

      <rect x="486" y="136" width="120" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7" />
      <text x="546" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Motor_DB_3</text>
      <text x="546" y="163" text-anchor="middle" font-size="9.5" fill="#475569">Max = 30s → Q0.2</text>

      <text x="462" y="194" text-anchor="middle" font-size="10" fill="#475569">Mỗi Instance DB lưu riêng biến đếm TONR</text>
      <text x="462" y="210" text-anchor="middle" font-size="10" fill="#0d9488" font-weight="700">Đạt MaxTime → tự ngắt, chờ Reset</text>
      `
    ),

    /* ===== CHƯƠNG 9 ===== */
    c9_ob_map: wrapSvg(
      620,
      205,
      "C9 — Bản đồ thực thi các Khối OB (S7-300) & Giải thuật hẹn giờ OB10 (5h T2 – 9h T6)",
      `
      <rect x="16" y="42" width="132" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <text x="82" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">OB100 (Startup)</text>
      <text x="82" y="76" text-anchor="middle" font-size="9.5" fill="#475569">First Scan (1 lần)</text>

      <rect x="164" y="42" width="132" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
      <text x="230" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">OB1 (Main)</text>
      <text x="230" y="76" text-anchor="middle" font-size="9.5" fill="#475569">Chạy vòng lặp nền</text>

      <rect x="312" y="42" width="142" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5" />
      <text x="383" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">OB10..17 / OB30..38</text>
      <text x="383" y="76" text-anchor="middle" font-size="9.5" fill="#475569">Ngắt lịch / Ngắt chu kỳ</text>

      <rect x="468" y="42" width="136" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5" />
      <text x="536" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">OB40 / OB80..122</text>
      <text x="536" y="76" text-anchor="middle" font-size="9.5" fill="#475569">Ngắt cứng / Xử lý lỗi</text>

      <!-- Bottom: OB10 weekly flow -->
      <line x1="16" y1="100" x2="604" y2="100" stroke="#e2e8f0" />
      <text x="16" y="118" font-size="11" font-weight="700" fill="#0f4c81">Bài tập OB10 (Trang 5): Bật đèn 5h sáng T2 — Tắt 9h sáng T6</text>

      <rect x="16" y="128" width="136" height="58" rx="6" fill="#f8fafc" stroke="#0f4c81" stroke-width="1.5" />
      <text x="84" y="146" text-anchor="middle" font-size="10.5" font-weight="700">1. Nhấn Start (OB1)</text>
      <text x="84" y="161" text-anchor="middle" font-size="9.5" fill="#475569">RD_SYS_T + T_CONV</text>
      <text x="84" y="175" text-anchor="middle" font-size="9.5" fill="#0f4c81">SET_TINT + ACT_TINT</text>

      <line x1="152" y1="157" x2="178" y2="157" stroke="#0f4c81" stroke-width="1.8" />
      <polygon points="178,153 186,157 178,161" fill="#0f4c81" />

      <rect x="188" y="128" width="196" height="58" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5" />
      <text x="286" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">2. CPU tự gọi OB10 đúng giờ</text>
      <text x="286" y="161" text-anchor="middle" font-size="9.5" fill="#0f172a">T2 (Day=2) → (S) Q0.0, hẹn 9h T6</text>
      <text x="286" y="175" text-anchor="middle" font-size="9.5" fill="#0f172a">T6 (Day=6) → (R) Q0.0, hẹn 5h T2</text>

      <line x1="384" y1="157" x2="412" y2="157" stroke="#dc2626" stroke-width="1.8" />
      <polygon points="412,153 420,157 412,161" fill="#dc2626" />

      <rect x="422" y="128" width="182" height="58" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5" />
      <text x="513" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">3. Nhấn Stop (OB1)</text>
      <text x="513" y="161" text-anchor="middle" font-size="9.5" fill="#475569">Gọi CAN_TINT (hủy ngắt)</text>
      <text x="513" y="175" text-anchor="middle" font-size="9.5" fill="#991b1b">&amp; Reset đèn (R) Q0.0</text>
      `
    ),

    /* ===== CHƯƠNG 10 ===== */
    c10_bottle_lad: wrapSvg(
      620,
      245,
      "C10 — Network mẫu GRAFCET: Hệ thống chiết rót chai (T1-2, T2-3, M1, SLN)",
      `
      <!-- NW1 & NW2 side by side -->
      <text x="20" y="45" font-size="10.5" font-weight="700" fill="#475569">NW1 &amp; NW2: Tính 2 bit chuyển tiếp T1-2 và T2-3</text>
      ${rail(22, 52, 92)}
      ${wire(22, 72, 62, 72)}
      ${contact(70, 72, "%Q0.0", "M1", "NO")}
      ${wire(78, 72, 132, 72)}
      ${contact(140, 72, "%I0.2", "LS", "NO")}
      ${wire(148, 72, 224, 72)}
      ${coil(236, 72, "%M0.0", "T1-2", "")}
      ${wire(248, 72, 286, 72)}

      ${rail(322, 52, 92)}
      ${wire(322, 72, 362, 72)}
      ${contact(370, 72, "%Q0.2", "SLN", "NO")}
      ${wire(378, 72, 432, 72)}
      ${contact(440, 72, "%I0.3", "PD", "NO")}
      ${wire(448, 72, 524, 72)}
      ${coil(536, 72, "%M0.1", "T2-3", "")}
      ${wire(548, 72, 594, 72)}

      <line x1="16" y1="104" x2="604" y2="104" stroke="#e2e8f0" />
      <text x="20" y="120" font-size="10.5" font-weight="700" fill="#0f4c81">NW3: M1 = (START + T2-3 + M1) · NOT(T1-2) · NOT(STOP)</text>
      ${rail(22, 128, 228)}
      ${wire(22, 146, 82, 146)}
      ${contact(90, 146, "%I0.0", "START", "NO")}
      ${wire(98, 146, 200, 146)}

      ${wire(48, 146, 48, 212)}
      ${wire(48, 180, 82, 180)}
      ${contact(90, 180, "%M0.1", "T2-3", "NO")}
      ${wire(98, 180, 156, 180)}

      ${wire(48, 212, 82, 212)}
      ${contact(90, 212, "%Q0.0", "Tự giữ M1", "NO")}
      ${wire(98, 212, 156, 212)}
      ${wire(156, 212, 156, 146)}

      ${wire(200, 146, 242, 146)}
      ${contact(250, 146, "%M0.0", "Ngắt T1-2", "NC")}
      ${wire(258, 146, 352, 146)}
      ${contact(360, 146, "%I0.1", "STOP", "NC")}
      ${wire(368, 146, 492, 146)}
      ${coil(504, 146, "%Q0.0", "Động cơ M1", "")}
      ${wire(516, 146, 594, 146)}

      <!-- Bottom caption for NW4 & NW5 -->
      <rect x="200" y="186" width="396" height="46" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="212" y="204" font-size="10.5" fill="#0f172a" font-weight="700">NW4 (M2): (START + M2) · NOT(STOP) → %Q0.1</text>
      <text x="212" y="222" font-size="10.5" fill="#0f172a" font-weight="700">NW5 (SLN): (T1-2 + SLN) · NOT(T2-3) · NOT(STOP) → %Q0.2</text>
      `
    )
  };
})();
