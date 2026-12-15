window.PLC_DIAGRAMS = (function () {
  "use strict";

  function buildTimerSvg(title, sPath, rPath, qPath, labels, showReset) {
    const gridLines = [];
    for (let x = 70; x <= 550; x += 48) {
      gridLines.push(
        `<line x1="${x}" y1="24" x2="${x}" y2="${showReset ? 195 : 150}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3" />`
      );
    }
    const ticks = [];
    for (let i = 0; i <= 10; i++) {
      const x = 70 + i * 48;
      ticks.push(`<text x="${x}" y="${showReset ? 212 : 168}" text-anchor="middle" fill="#64748b" font-size="11">${i * 5}s</text>`);
    }
    const h = showReset ? 225 : 180;
    const qY = showReset ? 148 : 102;
    return `
<svg viewBox="0 0 580 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
  <rect x="0" y="0" width="580" height="${h}" fill="#ffffff" rx="8" />
  <text x="12" y="18" fill="#0f4c81" font-size="13" font-weight="700">${title} (mỗi ô lưới = TV = 5s)</text>
  ${gridLines.join("")}
  <text x="14" y="64" fill="#0f172a" font-size="12" font-weight="700">${showReset ? "S (I0.7)" : "IN"}</text>
  <path d="${sPath}" fill="none" stroke="#1d4ed8" stroke-width="2.4" />
  ${
    showReset
      ? `<text x="14" y="112" fill="#0f172a" font-size="12" font-weight="700">R (I0.5)</text>
         <path d="${rPath}" fill="none" stroke="#dc2626" stroke-width="2.2" />`
      : ""
  }
  <text x="14" y="${qY + 20}" fill="#0f172a" font-size="12" font-weight="700">Q (OUT)</text>
  <path d="${qPath}" fill="none" stroke="#15803d" stroke-width="2.8" />
  ${labels || ""}
  ${ticks.join("")}
</svg>`;
  }

  const timerWaveforms = {
    S_PULSE: {
      name: "S_PULSE / -(SP) (Xung thường)",
      svg: buildTimerSvg(
        "SIMATIC S_PULSE (TV = 5s)",
        "M70,74 H94 V46 H190 V74 H238 V46 H268 V74 H334 V46 H430 V74 H550",
        "M70,122 H368 V96 H386 V122 H550",
        "M70,178 H94 V148 H142 V178 H238 V148 H268 V178 H334 V148 H368 V178 H550",
        `<text x="118" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">5s</text>
         <text x="253" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">&lt;5s</text>
         <text x="351" y="142" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="600">Bị R cắt</text>`,
        true
      ),
      desc: "<strong>S_PULSE:</strong> S lên 1 → Q = 1 tối đa bằng <code>TV = 5s</code>. Nếu S về 0 sớm (xung 2) hoặc R lên 1 (xung 3), Q lập tức về 0."
    },
    S_PEXT: {
      name: "S_PEXT / -(SE) (Xung kéo dài)",
      svg: buildTimerSvg(
        "SIMATIC S_PEXT (TV = 5s)",
        "M70,74 H94 V46 H118 V74 H214 V46 H238 V74 H246 V46 H270 V74 H358 V46 H382 V74 H550",
        "M70,122 H388 V96 H406 V122 H550",
        "M70,178 H94 V148 H142 V178 H214 V148 H294 V178 H358 V148 H388 V178 H550",
        `<text x="118" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Đủ 5s</text>
         <text x="254" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Re-trigger +5s</text>
         <text x="373" y="142" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="600">Bị R cắt</text>`,
        true
      ),
      desc: "<strong>S_PEXT:</strong> Chỉ cần cạnh lên S → Q = 1 đủ <code>5s</code> dù S tắt sớm. Nếu có cạnh lên S mới khi đang đếm (xung 3), bộ định thời nạp lại <code>TV</code> (kéo dài xung). R = 1 cắt Q ngay."
    },
    S_ODT: {
      name: "S_ODT / -(SD) (Trễ đóng)",
      svg: buildTimerSvg(
        "SIMATIC S_ODT (TV = 5s)",
        "M70,74 H94 V46 H190 V74 H238 V46 H270 V74 H334 V46 H430 V74 H550",
        "M70,122 H366 V96 H386 V122 H550",
        "M70,178 H142 V148 H190 V178 H550",
        `<text x="118" y="142" text-anchor="middle" fill="#475569" font-size="11">Đợi 5s</text>
         <text x="166" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Q=1</text>
         <text x="254" y="168" text-anchor="middle" fill="#64748b" font-size="11">S&lt;5s → 0</text>
         <text x="376" y="168" text-anchor="middle" fill="#dc2626" font-size="11">R reset → 0</text>`,
        true
      ),
      desc: "<strong>S_ODT:</strong> S phải giữ <code>1</code> liên tục đủ <code>5s</code> thì Q mới lên <code>1</code> và giữ đến khi S về 0. Xung 2 quá ngắn (&lt;5s) và xung 3 bị R reset sớm nên Q đều bằng 0."
    },
    S_ODTS: {
      name: "S_ODTS / -(SS) (Trễ đóng có nhớ)",
      svg: buildTimerSvg(
        "SIMATIC S_ODTS (TV = 5s)",
        "M70,74 H94 V46 H118 V74 H238 V46 H262 V74 H382 V46 H406 V74 H550",
        "M70,122 H190 V96 H208 V122 H334 V96 H352 V122 H412 V96 H430 V122 H550",
        "M70,178 H142 V148 H190 V178 H286 V148 H334 V178 H550",
        `<text x="166" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Tự giữ tới R</text>
         <text x="310" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Tự giữ tới R</text>
         <text x="421" y="168" text-anchor="middle" fill="#dc2626" font-size="11">R sớm → 0</text>`,
        true
      ),
      desc: "<strong>S_ODTS:</strong> Chỉ cần 1 xung cạnh lên S (dù rất ngắn), sau <code>5s</code> Q lên <code>1</code> và <strong>tự giữ</strong> cho tới khi có xung <code>R = 1</code> mới tắt."
    },
    S_OFFDT: {
      name: "S_OFFDT / -(SF) (Trễ ngắt)",
      svg: buildTimerSvg(
        "SIMATIC S_OFFDT (TV = 5s)",
        "M70,74 H94 V46 H130 V74 H220 V46 H250 V74 H276 V46 H306 V74 H400 V46 H430 V74 H550",
        "M70,122 H454 V96 H472 V122 H550",
        "M70,178 H94 V148 H178 V178 H220 V148 H354 V178 H400 V148 H454 V178 H550",
        `<text x="154" y="142" text-anchor="middle" fill="#15803d" font-size="11">+5s</text>
         <text x="287" y="142" text-anchor="middle" fill="#15803d" font-size="11">Liên tục (+5s sau xung 3)</text>
         <text x="454" y="142" text-anchor="middle" fill="#dc2626" font-size="11">R cắt</text>`,
        true
      ),
      desc: "<strong>S_OFFDT:</strong> S lên 1 → Q = 1 ngay. Khi S xuống 0, Q vẫn giữ <code>1</code> thêm <code>5s</code> mới tắt. Nếu S bật lại trong lúc đếm (xung 3), bộ đếm hủy và Q giữ 1 liên tục. R = 1 cắt Q ngay."
    },
    IEC_TP: {
      name: "IEC TP (Pulse — Không re-trigger)",
      svg: buildTimerSvg(
        "IEC TP (PT = T#5s — Không nạp lại khi đang chạy)",
        "M70,74 H94 V46 H120 V74 H190 V46 H212 V74 H222 V46 H252 V74 H334 V46 H430 V74 H550",
        "",
        "M70,132 H94 V102 H142 V132 H190 V102 H238 V132 H334 V102 H382 V132 H550",
        `<text x="118" y="96" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">5s</text>
         <text x="214" y="96" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">Bỏ qua cạnh mới!</text>
         <text x="358" y="96" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Đúng 5s</text>`,
        false
      ),
      desc: "<strong>IEC TP:</strong> Tạo xung độ rộng cố định <code>PT = 5s</code> từ cạnh lên <code>IN</code>. <strong>Khác với S_PEXT:</strong> khi Q đang = 1, mọi cạnh lên mới của IN đều bị bỏ qua (không kéo dài xung)."
    },
    IEC_TON: {
      name: "IEC TON (On-Delay)",
      svg: buildTimerSvg(
        "IEC TON (PT = T#5s — Đếm tiến ET: 0 → 5s)",
        "M70,74 H94 V46 H190 V74 H238 V46 H270 V74 H334 V46 H450 V74 H550",
        "",
        "M70,132 H142 V102 H190 V132 H382 V102 H450 V132 H550",
        `<text x="166" y="96" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Q=1</text>
         <text x="254" y="122" text-anchor="middle" fill="#64748b" font-size="11">&lt;5s → ET=0</text>
         <text x="416" y="96" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Q=1</text>`,
        false
      ),
      desc: "<strong>IEC TON:</strong> Giống S_ODT nhưng không có chân R riêng và đếm tiến <code>ET: 0 → PT</code>. <code>IN = 0</code> lập tức reset <code>Q = 0, ET = 0</code>."
    },
    IEC_TOF: {
      name: "IEC TOF (Off-Delay)",
      svg: buildTimerSvg(
        "IEC TOF (PT = T#5s — Trễ ngắt)",
        "M70,74 H94 V46 H142 V74 H238 V46 H266 V74 H286 V46 H318 V74 H550",
        "",
        "M70,132 H94 V102 H190 V132 H238 V102 H366 V132 H550",
        `<text x="166" y="96" text-anchor="middle" fill="#15803d" font-size="11">+5s</text>
         <text x="302" y="96" text-anchor="middle" fill="#15803d" font-size="11">Giữ 1 liên tục +5s</text>`,
        false
      ),
      desc: "<strong>IEC TOF:</strong> <code>IN = 1 → Q = 1, ET = 0</code>. Khi <code>IN</code> xuống 0, <code>ET</code> đếm tiến từ 0 đến <code>PT</code> rồi mới tắt <code>Q = 0</code>."
    }
  };

  const karnaugh3 = `
<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bìa Karnaugh 3 biến">
  <rect width="420" height="220" fill="#fff" rx="8" />
  <text x="16" y="22" fill="#0f4c81" font-size="13" font-weight="700">Bìa Karnaugh 3 biến: F(A,B,C) = A'B + AC' (bỏ nhóm thừa BC')</text>
  <line x1="80" y1="36" x2="120" y2="64" stroke="#334155" stroke-width="1.2" />
  <text x="86" y="58" fill="#334155" font-size="11" font-weight="700">BC</text>
  <text x="108" y="47" fill="#334155" font-size="11" font-weight="700">A</text>
  <text x="150" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">0</text>
  <text x="210" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
  <text x="100" y="85" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">00</text>
  <text x="100" y="120" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">01</text>
  <text x="100" y="155" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">11</text>
  <text x="100" y="190" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">10</text>
  <rect x="120" y="64" width="120" height="140" fill="none" stroke="#334155" stroke-width="1.5" />
  <line x1="180" y1="64" x2="180" y2="204" stroke="#334155" stroke-width="1.2" />
  <line x1="120" y1="99" x2="240" y2="99" stroke="#334155" stroke-width="1.2" />
  <line x1="120" y1="134" x2="240" y2="134" stroke="#334155" stroke-width="1.2" />
  <line x1="120" y1="169" x2="240" y2="169" stroke="#334155" stroke-width="1.2" />
  <!-- Values -->
  <text x="150" y="86" text-anchor="middle" fill="#94a3b8" font-size="14">0</text>
  <text x="210" y="86" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">1</text>
  <text x="150" y="121" text-anchor="middle" fill="#94a3b8" font-size="14">0</text>
  <text x="210" y="121" text-anchor="middle" fill="#94a3b8" font-size="14">0</text>
  <text x="150" y="156" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">1</text>
  <text x="210" y="156" text-anchor="middle" fill="#94a3b8" font-size="14">0</text>
  <text x="150" y="191" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">1</text>
  <text x="210" y="191" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">1</text>
  <!-- Group green A'B -->
  <rect x="128" y="139" width="44" height="60" rx="10" fill="#16a34a" fill-opacity="0.18" stroke="#15803d" stroke-width="2" />
  <!-- Group purple wrap AC' -->
  <path d="M188,64 V92 Q188,96 210,96 Q232,96 232,92 V64" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="2" />
  <path d="M188,204 V176 Q188,172 210,172 Q232,172 232,176 V204" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="2" />
  <!-- Redundant BC' dashed -->
  <rect x="126" y="175" width="108" height="23" rx="8" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3" />
  <!-- Legend -->
  <text x="262" y="95" fill="#15803d" font-size="12" font-weight="700">■ Nhóm xanh: A'B</text>
  <text x="262" y="122" fill="#7c3aed" font-size="12" font-weight="700">■ Nhóm tím (cuộn): AC'</text>
  <text x="262" y="149" fill="#dc2626" font-size="12">┅ Nhóm đỏ BC': THỪA</text>
  <text x="262" y="182" fill="#0f4c81" font-size="13" font-weight="700">⇒ F = A'B + AC'</text>
</svg>`;

  const karnaugh4 = `
<svg viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bìa Karnaugh 4 biến">
  <rect width="460" height="225" fill="#fff" rx="8" />
  <text x="16" y="22" fill="#0f4c81" font-size="13" font-weight="700">Bìa Karnaugh 4 biến (Ví dụ 3 — C2): F = d' + a'b + ac</text>
  <text x="58" y="55" fill="#334155" font-size="11" font-weight="700">cd \ ab</text>
  <text x="125" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">00</text>
  <text x="175" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">01</text>
  <text x="225" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">11</text>
  <text x="275" y="55" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">10</text>
  <text x="80" y="85" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">00</text>
  <text x="80" y="120" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">01</text>
  <text x="80" y="155" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">11</text>
  <text x="80" y="190" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">10</text>
  <rect x="100" y="64" width="200" height="140" fill="none" stroke="#334155" stroke-width="1.5" />
  <line x1="150" y1="64" x2="150" y2="204" stroke="#334155" stroke-width="1" />
  <line x1="200" y1="64" x2="200" y2="204" stroke="#334155" stroke-width="1" />
  <line x1="250" y1="64" x2="250" y2="204" stroke="#334155" stroke-width="1" />
  <line x1="100" y1="99" x2="300" y2="99" stroke="#334155" stroke-width="1" />
  <line x1="100" y1="134" x2="300" y2="134" stroke="#334155" stroke-width="1" />
  <line x1="100" y1="169" x2="300" y2="169" stroke="#334155" stroke-width="1" />
  <!-- Group 1: 8 cells wrap top & bottom (d') -->
  <rect x="103" y="66" width="194" height="29" rx="6" fill="#16a34a" fill-opacity="0.16" stroke="#15803d" stroke-width="2" />
  <rect x="103" y="172" width="194" height="29" rx="6" fill="#16a34a" fill-opacity="0.16" stroke="#15803d" stroke-width="2" />
  <!-- Group 2: 4 cells col ab=01 (a'b) -->
  <rect x="155" y="68" width="40" height="132" rx="8" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="2" />
  <!-- Group 3: 4 cells bottom-right (ac) -->
  <rect x="204" y="138" width="92" height="62" rx="8" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626" stroke-width="2" />
  <!-- Cell values -->
  <g font-size="14" text-anchor="middle" font-weight="700" fill="#0f172a">
    <text x="125" y="86">1</text><text x="175" y="86">1</text><text x="225" y="86">1</text><text x="275" y="86">1</text>
    <text x="125" y="121" fill="#94a3b8" font-weight="400">0</text><text x="175" y="121">1</text><text x="225" y="121" fill="#94a3b8" font-weight="400">0</text><text x="275" y="121" fill="#94a3b8" font-weight="400">0</text>
    <text x="125" y="156" fill="#94a3b8" font-weight="400">0</text><text x="175" y="156">1</text><text x="225" y="156">1</text><text x="275" y="156">1</text>
    <text x="125" y="191">1</text><text x="175" y="191">1</text><text x="225" y="191">1</text><text x="275" y="191">1</text>
  </g>
  <text x="316" y="92" fill="#15803d" font-size="12" font-weight="700">■ 8 ô (cuộn): d'</text>
  <text x="316" y="120" fill="#7c3aed" font-size="12" font-weight="700">■ 4 ô (cột 01): a'b</text>
  <text x="316" y="148" fill="#dc2626" font-size="12" font-weight="700">■ 4 ô (góc phải): ac</text>
  <text x="316" y="182" fill="#0f4c81" font-size="13" font-weight="700">⇒ F = d' + a'b + ac</text>
</svg>`;

  const motor2Timing = `
<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Giản đồ thời gian 2 motor chu kỳ 16s">
  <rect width="560" height="175" fill="#fff" rx="8" />
  <text x="14" y="20" fill="#0f4c81" font-size="13" font-weight="700">Giản đồ thời gian 2 Motor (Chu kỳ lặp 16s — chỉ dùng 1 Timer TON 16s)</text>
  ${Array.from({ length: 17 }, (_, i) => {
    const x = 80 + i * 28;
    return `<line x1="${x}" y1="30" x2="${x}" y2="146" stroke="#e2e8f0" stroke-width="1" />
            <text x="${x}" y="162" text-anchor="middle" fill="#64748b" font-size="11">${i}</text>`;
  }).join("")}
  <text x="14" y="64" fill="#0f172a" font-size="12" font-weight="700">Motor 1</text>
  <path d="M80,74 H136 V44 H192 V74 H304 V44 H416 V74 H528" fill="none" stroke="#1d4ed8" stroke-width="2.8" />
  <rect x="136" y="44" width="56" height="30" fill="#1d4ed8" fill-opacity="0.14" />
  <rect x="304" y="44" width="112" height="30" fill="#1d4ed8" fill-opacity="0.14" />
  <text x="164" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">2–4s</text>
  <text x="360" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">8–12s</text>

  <text x="14" y="124" fill="#0f172a" font-size="12" font-weight="700">Motor 2</text>
  <path d="M80,134 H108 V104 H332 V134 H444 V104 H472 V134 H528" fill="none" stroke="#0d9488" stroke-width="2.8" />
  <rect x="108" y="104" width="224" height="30" fill="#0d9488" fill-opacity="0.14" />
  <rect x="444" y="104" width="28" height="30" fill="#0d9488" fill-opacity="0.14" />
  <text x="220" y="123" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">1–9s</text>
  <text x="458" y="123" text-anchor="middle" fill="#0f766e" font-size="10" font-weight="700">13-14</text>
  <text x="544" y="162" fill="#475569" font-size="11">(s)</text>
</svg>`;

  const grafcetStructures = `
<svg viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3 cấu trúc GRAFCET">
  <rect width="600" height="230" fill="#fff" rx="8" />
  <!-- Col 1: Linear -->
  <text x="80" y="20" text-anchor="middle" fill="#0f4c81" font-size="12" font-weight="700">a) Tuần tự nhánh đơn</text>
  <rect x="60" y="34" width="40" height="26" fill="#eff6ff" stroke="#0f4c81" stroke-width="2" />
  <rect x="63" y="37" width="34" height="20" fill="none" stroke="#0f4c81" stroke-width="1" />
  <text x="80" y="51" text-anchor="middle" font-size="12" font-weight="700">S1</text>
  <line x1="80" y1="60" x2="80" y2="86" stroke="#334155" stroke-width="1.5" />
  <line x1="70" y1="73" x2="90" y2="73" stroke="#0f172a" stroke-width="2" />
  <text x="96" y="77" font-size="11" fill="#475569">T1</text>
  <rect x="60" y="86" width="40" height="26" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="80" y="103" text-anchor="middle" font-size="12" font-weight="700">S2</text>
  <line x1="80" y1="112" x2="80" y2="138" stroke="#334155" stroke-width="1.5" />
  <line x1="70" y1="125" x2="90" y2="125" stroke="#0f172a" stroke-width="2" />
  <text x="96" y="129" font-size="11" fill="#475569">T2</text>
  <rect x="60" y="138" width="40" height="26" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="80" y="155" text-anchor="middle" font-size="12" font-weight="700">S3</text>
  <line x1="80" y1="164" x2="80" y2="196" stroke="#334155" stroke-width="1.5" />
  <line x1="70" y1="180" x2="90" y2="180" stroke="#0f172a" stroke-width="2" />
  <text x="96" y="184" font-size="11" fill="#475569">T3/T4</text>
  <polyline points="80,196 36,196 36,47 60,47" fill="none" stroke="#0f4c81" stroke-width="1.3" stroke-dasharray="3,2" />

  <!-- Col 2: OR -->
  <text x="295" y="20" text-anchor="middle" fill="#0f4c81" font-size="12" font-weight="700">b) Rẽ nhánh lựa chọn (OR - nét đơn)</text>
  <rect x="275" y="34" width="40" height="24" fill="#eff6ff" stroke="#0f4c81" stroke-width="2" />
  <text x="295" y="50" text-anchor="middle" font-size="12" font-weight="700">S1</text>
  <line x1="295" y1="58" x2="295" y2="70" stroke="#334155" stroke-width="1.5" />
  <line x1="245" y1="70" x2="345" y2="70" stroke="#0f172a" stroke-width="1.8" />
  <line x1="245" y1="70" x2="245" y2="96" stroke="#334155" stroke-width="1.5" />
  <line x1="236" y1="83" x2="254" y2="83" stroke="#0f172a" stroke-width="2" />
  <text x="218" y="87" font-size="11" fill="#475569">T21</text>
  <line x1="345" y1="70" x2="345" y2="96" stroke="#334155" stroke-width="1.5" />
  <line x1="336" y1="83" x2="354" y2="83" stroke="#0f172a" stroke-width="2" />
  <text x="358" y="87" font-size="11" fill="#475569">T31</text>
  <rect x="225" y="96" width="40" height="24" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="245" y="112" text-anchor="middle" font-size="11" font-weight="700">S21</text>
  <rect x="325" y="96" width="40" height="24" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="345" y="112" text-anchor="middle" font-size="11" font-weight="700">S31</text>
  <line x1="245" y1="120" x2="245" y2="146" stroke="#334155" stroke-width="1.5" />
  <line x1="236" y1="133" x2="254" y2="133" stroke="#0f172a" stroke-width="2" />
  <text x="218" y="137" font-size="11" fill="#475569">T23</text>
  <line x1="345" y1="120" x2="345" y2="146" stroke="#334155" stroke-width="1.5" />
  <line x1="336" y1="133" x2="354" y2="133" stroke="#0f172a" stroke-width="2" />
  <text x="358" y="137" font-size="11" fill="#475569">T33</text>
  <line x1="245" y1="146" x2="345" y2="146" stroke="#0f172a" stroke-width="1.8" />
  <line x1="295" y1="146" x2="295" y2="162" stroke="#334155" stroke-width="1.5" />
  <rect x="275" y="162" width="40" height="24" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="295" y="178" text-anchor="middle" font-size="12" font-weight="700">S4</text>

  <!-- Col 3: AND -->
  <text x="500" y="20" text-anchor="middle" fill="#0f4c81" font-size="12" font-weight="700">c) Đồng thời (AND - nét đôi)</text>
  <rect x="480" y="34" width="40" height="24" fill="#eff6ff" stroke="#0f4c81" stroke-width="2" />
  <text x="500" y="50" text-anchor="middle" font-size="12" font-weight="700">S1</text>
  <line x1="500" y1="58" x2="500" y2="80" stroke="#334155" stroke-width="1.5" />
  <line x1="490" y1="68" x2="510" y2="68" stroke="#0f172a" stroke-width="2" />
  <text x="515" y="72" font-size="11" fill="#475569">T1</text>
  <line x1="452" y1="80" x2="548" y2="80" stroke="#0f172a" stroke-width="2" />
  <line x1="452" y1="84" x2="548" y2="84" stroke="#0f172a" stroke-width="2" />
  <line x1="462" y1="84" x2="462" y2="98" stroke="#334155" stroke-width="1.5" />
  <line x1="538" y1="84" x2="538" y2="98" stroke="#334155" stroke-width="1.5" />
  <rect x="442" y="98" width="40" height="24" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5" />
  <text x="462" y="114" text-anchor="middle" font-size="11" font-weight="700">S21</text>
  <rect x="518" y="98" width="40" height="24" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5" />
  <text x="538" y="114" text-anchor="middle" font-size="11" font-weight="700">S31</text>
  <line x1="462" y1="122" x2="462" y2="142" stroke="#334155" stroke-width="1.5" />
  <line x1="538" y1="122" x2="538" y2="142" stroke="#334155" stroke-width="1.5" />
  <line x1="452" y1="142" x2="548" y2="142" stroke="#0f172a" stroke-width="2" />
  <line x1="452" y1="146" x2="548" y2="146" stroke="#0f172a" stroke-width="2" />
  <line x1="500" y1="146" x2="500" y2="170" stroke="#334155" stroke-width="1.5" />
  <line x1="490" y1="158" x2="510" y2="158" stroke="#0f172a" stroke-width="2" />
  <text x="515" y="162" font-size="11" fill="#475569">T3</text>
  <rect x="480" y="170" width="40" height="24" fill="#f8fafc" stroke="#334155" stroke-width="1.5" />
  <text x="500" y="186" text-anchor="middle" font-size="12" font-weight="700">S4</text>
</svg>`;

  const grafcetBottle = `
<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GRAFCET chiết rót chai">
  <rect width="560" height="215" fill="#fff" rx="8" />
  <text x="14" y="20" fill="#0f4c81" font-size="13" font-weight="700">Sơ đồ GRAFCET — Hệ thống chiết rót chai (Bottle-Filling)</text>
  <g stroke="#334155" stroke-width="1.5">
    <rect x="30" y="42" width="110" height="32" rx="4" fill="#eff6ff" stroke="#0f4c81" stroke-width="2" />
    <text x="85" y="62" text-anchor="middle" stroke="none" fill="#0f172a" font-size="12" font-weight="700">STEP 0: TẮT</text>
    <line x1="140" y1="58" x2="205" y2="58" />
    <line x1="172" y1="48" x2="172" y2="68" stroke="#0f172a" stroke-width="2.2" />
    <text x="172" y="42" text-anchor="middle" stroke="none" fill="#1d4ed8" font-size="11" font-weight="700">START</text>

    <rect x="205" y="42" width="140" height="32" rx="4" fill="#f0fdf4" stroke="#15803d" stroke-width="1.8" />
    <text x="275" y="62" text-anchor="middle" stroke="none" fill="#0f172a" font-size="12" font-weight="700">STEP 1: BẬT M1, M2</text>

    <line x1="275" y1="74" x2="275" y2="112" />
    <line x1="262" y1="93" x2="288" y2="93" stroke="#0f172a" stroke-width="2.2" />
    <text x="295" y="97" stroke="none" fill="#1d4ed8" font-size="11" font-weight="700">LS (T1-2 = M1·LS)</text>

    <rect x="190" y="112" width="170" height="32" rx="4" fill="#fffbeb" stroke="#b45309" stroke-width="1.8" />
    <text x="275" y="132" text-anchor="middle" stroke="none" fill="#0f172a" font-size="12" font-weight="700">STEP 2: TẮT M1, BẬT SLN</text>

    <line x1="275" y1="144" x2="275" y2="178" />
    <line x1="262" y1="161" x2="288" y2="161" stroke="#0f172a" stroke-width="2.2" />
    <text x="295" y="165" stroke="none" fill="#1d4ed8" font-size="11" font-weight="700">PD (T2-3 = SLN·PD)</text>

    <rect x="190" y="178" width="170" height="28" rx="4" fill="#f0fdf4" stroke="#15803d" stroke-width="1.6" />
    <text x="275" y="196" text-anchor="middle" stroke="none" fill="#0f172a" font-size="11" font-weight="700">STEP 3: TẮT SLN, BẬT M1</text>

    <polyline points="360,192 505,192 505,58 345,58" fill="none" stroke="#15803d" stroke-width="1.6" stroke-dasharray="4,3" />
    <text x="488" y="128" text-anchor="end" stroke="none" fill="#15803d" font-size="11" font-weight="700">Lặp chai mới</text>

    <polyline points="190,128 85,128 85,74" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3" />
    <text x="128" y="122" text-anchor="middle" stroke="none" fill="#dc2626" font-size="11" font-weight="700">STOP → Về STEP 0</text>
  </g>
</svg>`;

  const stateTraffic = `
<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biểu đồ trạng thái đèn giao thông ngã tư">
  <rect width="560" height="205" fill="#fff" rx="8" />
  <text x="14" y="20" fill="#0f4c81" font-size="13" font-weight="700">Biểu đồ trạng thái — Đèn giao thông ngã tư có nút đi bộ (S1, S2)</text>
  <rect x="35" y="48" width="135" height="44" rx="22" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2" />
  <text x="102" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">ST1 (FS)</text>
  <text x="102" y="83" text-anchor="middle" font-size="11" fill="#0f172a">Xanh NS / Đỏ EW</text>

  <rect x="370" y="48" width="150" height="44" rx="22" fill="#fffbeb" stroke="#d97706" stroke-width="2.2" />
  <text x="445" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">ST2</text>
  <text x="445" y="83" text-anchor="middle" font-size="11" fill="#0f172a">Vàng NS / Đỏ EW</text>

  <rect x="370" y="142" width="150" height="44" rx="22" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2" />
  <text x="445" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">ST3</text>
  <text x="445" y="177" text-anchor="middle" font-size="11" fill="#0f172a">Đỏ NS / Xanh EW</text>

  <rect x="35" y="142" width="135" height="44" rx="22" fill="#fffbeb" stroke="#d97706" stroke-width="2.2" />
  <text x="102" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">ST4</text>
  <text x="102" y="177" text-anchor="middle" font-size="11" fill="#0f172a">Đỏ NS / Vàng EW</text>

  <line x1="170" y1="70" x2="368" y2="70" stroke="#0f4c81" stroke-width="1.8" />
  <text x="270" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f4c81">S1 · NOT(S2) →</text>

  <line x1="445" y1="92" x2="445" y2="140" stroke="#0f4c81" stroke-width="1.8" />
  <text x="454" y="121" font-size="11" font-weight="700" fill="#0f4c81">TON1 (4s) ↓</text>

  <line x1="370" y1="164" x2="172" y2="164" stroke="#0f4c81" stroke-width="1.8" />
  <text x="270" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0f4c81">← NOT(S1) · S2</text>

  <line x1="102" y1="142" x2="102" y2="94" stroke="#0f4c81" stroke-width="1.8" />
  <text x="112" y="121" font-size="11" font-weight="700" fill="#0f4c81">↑ TON2 (4s)</text>
</svg>`;

  return {
    timerWaveforms,
    karnaugh3,
    karnaugh4,
    motor2Timing,
    grafcetStructures,
    grafcetBottle,
    stateTraffic
  };
})();
