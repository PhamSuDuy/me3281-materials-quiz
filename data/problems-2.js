window.PLC_PROBLEMS = (window.PLC_PROBLEMS || []).concat([
  {
    id: "C4-1",
    chapter: "C4",
    chapterTitle: "Timer Operations",
    examGroup: 2,
    priority: "high",
    source: "C4 Timer Operations — Trang 3, 5",
    title: "Cấu trúc 16-bit S5TIME, quy đổi BCD/Hex & phân biệt ngõ ra BI vs BCD của SIMATIC Timer",
    summary: "Giải mã cấu trúc 16 bit của S5TIME (Bit 13..12 = Time base, Bit 11..0 = 3 chữ số BCD) và tính giá trị BI, BCD khi Timer đang chạy.",
    promptHtml: `
      <p><strong>Đề bài (Chương 4 – Trang 3 &amp; 5):</strong></p>
      <ol>
        <li>Trình bày cấu trúc 16 bit của kiểu dữ liệu <code>S5TIME</code> (Time base và giá trị BCD) và giá trị lớn nhất của nó.</li>
        <li>Biểu diễn <code>S5T#10s</code> dưới 3 dạng mã Hex (<code>W#16#...</code>) khác nhau tương ứng với 3 độ phân giải khác nhau.</li>
        <li>Một khối <code>S_ODT</code> đặt <code>TV = S5T#10s</code> đang đếm lùi đến thời điểm còn lại <strong><code>S5T#6S_600MS</code></strong> (time base tự động chuyển sang <code>0,1s</code>). Hãy tính giá trị hiển thị ở 2 ngõ ra <strong><code>BI (%MW0)</code></strong> và <strong><code>BCD (%MW2)</code></strong> theo mã Hex.</li>
      </ol>
    `,
    hints: [
      "Bit 15..14 = 00; Bit 13..12 (Time base): 00=10ms, 01=100ms, 10=1s, 11=10s; Bit 11..0 = 3 chữ số BCD (000..999).",
      "6s 600ms = 66 bước × 0,1s (time base = 1). BI lưu số 66 ở dạng nhị phân/Hex thuần (không có time base); BCD lưu mã time base ở nibble cao nhất + 3 chữ số BCD của 066."
    ],
    solutionHtml: `
      <h4>1. Cấu trúc 16-bit của S5TIME</h4>
      <div class="formula-box">[Bit 15..14: 00] | [Bit 13..12: Time Base] | [Bit 11..8: Trăm] [Bit 7..4: Chục] [Bit 3..0: Đơn vị]</div>
      <ul>
        <li>Time base: <code>00 = 10ms (0,01s)</code> | <code>01 = 100ms (0,1s)</code> | <code>10 = 1s</code> | <code>11 = 10s</code>.</li>
        <li>Giá trị lớn nhất: <code>999 × 10s = 9990s = S5T#2H_46M_30S_0MS</code> (<code>W#16#3999</code>).</li>
      </ul>
      <h4>2. Ba cách viết Hex của S5T#10s</h4>
      <ul>
        <li>Độ phân giải <code>0,1s</code> (mã <code>1</code>): <code>10s = 100 × 0,1s</code> → <strong><code>W#16#1100</code></strong>.</li>
        <li>Độ phân giải <code>1s</code> (mã <code>2</code>): <code>10s = 10 × 1s</code> → <strong><code>W#16#2010</code></strong>.</li>
        <li>Độ phân giải <code>10s</code> (mã <code>3</code>): <code>10s = 1 × 10s</code> → <strong><code>W#16#3001</code></strong>.</li>
      </ul>
      <h4>3. Giá trị BI và BCD khi còn S5T#6S_600MS</h4>
      <ul>
        <li>Số bước còn lại = <code>6,6s / 0,1s = 66</code> bước (mã Time base = <code>1</code>).</li>
        <li><strong>Ngõ ra <code>BI (%MW0)</code></strong> (nhị phân thuần, bỏ time base): <code>66₁₀ = 4×16 + 2 = <strong>16#0042</strong></code>.</li>
        <li><strong>Ngõ ra <code>BCD (%MW2)</code></strong> (kèm 4 bit time base ở nibble cao nhất): Time base <code>1</code> + BCD <code>066</code> → <strong><code>16#1066</code></strong>.</li>
      </ul>
    `,
    pitfalls: "Rất hay quên 4 bit Time Base ở đầu ngõ ra BCD (viết nhầm thành 16#0066 thay vì 16#1066) hoặc quên chuyển 66 sang hệ 16 (16#0042) ở ngõ ra BI."
  },
  {
    id: "C4-2",
    chapter: "C4",
    chapterTitle: "Timer Operations",
    examGroup: 2,
    priority: "high",
    source: "C4 Timer Operations — Trang 4–10 (Exercise Trang 10)",
    title: "Vẽ giản đồ thời gian (Timing Diagram) cho 5 SIMATIC Timer: S_PULSE, S_PEXT, S_ODT, S_ODTS, S_OFFDT",
    summary: "Bài tập cốt lõi của Chương 4: cho dạng sóng S (I0.7) và R (I0.5) với TV = S5T#5s, vẽ chính xác dạng sóng ngõ ra Q8.0 cho cả 5 loại Timer.",
    promptHtml: `
      <p><strong>Đề bài (Exercise – C4 Trang 10):</strong> Cho khối Timer <code>T4</code> với <code>S = I0.7</code>, <code>TV = S5T#5s</code>, <code>R = I0.5</code>, <code>Q = Q8.0</code> (trục thời gian chia vạch mỗi khoảng bằng <code>5s</code>).</p>
      <p>Hãy trình bày nguyên lý và <strong>vẽ giản đồ thời gian ngõ ra <code>Q8.0</code></strong> tương ứng với cả 5 loại SIMATIC Timer:</p>
      <ol>
        <li><code>S_PULSE</code> (<code>-(SP)</code> — Pulse Timer)</li>
        <li><code>S_PEXT</code> (<code>-(SE)</code> — Extended Pulse Timer)</li>
        <li><code>S_ODT</code> (<code>-(SD)</code> — On-Delay Timer)</li>
        <li><code>S_ODTS</code> (<code>-(SS)</code> — Retentive On-Delay Timer)</li>
        <li><code>S_OFFDT</code> (<code>-(SF)</code> — Off-Delay Timer)</li>
      </ol>
    `,
    hints: [
      "Cặp xung (S_PULSE, S_PEXT): Q lên 1 NGAY khi có cạnh lên S; S_PULSE tắt sớm nếu S về 0, còn S_PEXT giữ đủ TV và re-trigger nếu có cạnh lên S mới.",
      "Cặp trễ đóng (S_ODT, S_ODTS): Q chỉ lên 1 SAU KHI đếm đủ TV; S_ODT đòi hỏi S giữ liên tục và tắt khi S=0, còn S_ODTS tự giữ sau khi xong đến tận khi R=1.",
      "S_OFFDT: Q lên 1 ngay khi S=1, và giữ thêm đúng TV tính từ cạnh XUỐNG của S. Ở cả 5 loại, R=1 luôn kéo Q về 0 ngay lập tức."
    ],
    solutionDiagram: "all_simatic_timers",
    solutionHtml: `
      <h4>Bảng tổng kết quy tắc vẽ nhanh 5 SIMATIC Timer (đi thi không bị nhầm)</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Khối / Coil</th><th>Khi S: 0→1</th><th>Khi S: 1→0 sớm</th><th>Có cạnh 0→1 mới lúc đang đếm</th><th>Khi hết TV</th><th>Khi R = 1</th></tr></thead>
          <tbody>
            <tr><td><code>S_PULSE / SP</code></td><td><code>Q=1</code>, bắt đầu đếm</td><td><code>Q=0</code> ngay</td><td>Bắt đầu chu kỳ mới</td><td><code>Q=0</code></td><td><code>Q=0</code>, dừng</td></tr>
            <tr><td><code>S_PEXT / SE</code></td><td><code>Q=1</code>, bắt đầu đếm</td><td>Vẫn đếm, <code>Q=1</code></td><td><strong>Nạp lại TV</strong> (kéo dài)</td><td><code>Q=0</code></td><td><code>Q=0</code>, dừng</td></tr>
            <tr><td><code>S_ODT / SD</code></td><td>Bắt đầu đếm, <code>Q=0</code></td><td>Dừng, <code>Q=0</code></td><td>Bắt đầu đếm lại</td><td><code>Q=1</code> (khi S=1)</td><td><code>Q=0</code>, dừng</td></tr>
            <tr><td><code>S_ODTS / SS</code></td><td>Bắt đầu đếm, <code>Q=0</code></td><td>Vẫn đếm tiếp!</td><td><strong>Nạp lại TV</strong></td><td><code>Q=1</code> (<strong>tự giữ</strong>)</td><td><code>Q=0</code>, xóa nhớ</td></tr>
            <tr><td><code>S_OFFDT / SF</code></td><td><code>Q=1</code> ngay</td><td>Bắt đầu đếm, <code>Q=1</code></td><td>Hủy đếm, <code>Q=1</code></td><td><code>Q=0</code></td><td><code>Q=0</code>, dừng</td></tr>
          </tbody>
        </table>
      </div>
      <p><em>Gợi ý học nhanh:</em> Bạn có thể mở thêm tab <strong>Công cụ &amp; Mô phỏng</strong> để xem phóng to từng sóng riêng lẻ và so sánh trực tiếp với 3 IEC Timer (<code>TP, TON, TOF</code>).</p>
    `,
    pitfalls: "Hay nhầm nhất là 2 chỗ: (1) S_PEXT nạp lại TV khi có thêm cạnh lên S; (2) S_ODTS tự giữ Q=1 sau khi hết thời gian, kể cả khi S đã về 0, chỉ tắt khi R=1."
  },
  {
    id: "C4-3",
    chapter: "C4",
    chapterTitle: "Timer Operations",
    examGroup: 2,
    priority: "normal",
    source: "C4 Timer Operations — Trang 11–13",
    title: "3 khối IEC Timer (TP, TON, TOF) & Khác biệt cốt lõi giữa IEC TP và SIMATIC S_PEXT",
    summary: "Kiểu dữ liệu TIME (32-bit), tham số IN/PT/Q/ET (đếm tiến), Instance DB và phân tích điểm khác nhau khi re-trigger.",
    promptHtml: `
      <p><strong>Đề bài (Chương 4 – Trang 11–13):</strong></p>
      <ol>
        <li>Nêu đặc điểm kiểu dữ liệu <code>TIME</code> và ý nghĩa 4 tham số <code>IN, PT, Q, ET</code> của nhóm IEC Timer (<code>TP, TON, TOF</code>).</li>
        <li>So sánh ít nhất <strong>4 điểm khác nhau</strong> giữa SIMATIC Timer và IEC Timer.</li>
        <li>Phân tích sự khác biệt quan trọng giữa <strong><code>IEC TP</code></strong> và <strong><code>SIMATIC S_PEXT</code></strong> khi ngõ vào có thêm một xung cạnh lên mới trong lúc Timer đang phát xung.</li>
      </ol>
    `,
    hints: [
      "SIMATIC dùng S5TIME (16-bit BCD, đếm lùi, dùng vùng nhớ T cố định); IEC dùng TIME (32-bit ms, đếm tiến ET: 0 → PT, dùng Instance DB).",
      "TP KHÔNG cho phép nạp lại (re-trigger) trong lúc Q=1; S_PEXT CÓ nạp lại TV khi gặp cạnh lên S mới."
    ],
    solutionDiagram: "iec_tp_compare",
    solutionHtml: `
      <h4>1. Kiểu TIME &amp; tham số IEC Timer</h4>
      <ul>
        <li><code>TIME</code>: 32 bit, độ phân giải <code>1ms</code>, dải <code>T#-24D_20H_31M_23S_648MS</code> → <code>T#24D_20H_31M_23S_647MS</code>.</li>
        <li><code>IN</code> (Bool): kích hoạt; <code>PT</code> (Time): thời gian đặt dương; <code>Q</code> (Bool): ngõ ra; <code>ET</code> (Time): thời gian đã trôi qua (<strong>đếm tiến</strong> <code>0 → PT</code>).</li>
      </ul>
      <h4>2. So sánh SIMATIC Timer vs IEC Timer</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tiêu chí</th><th>SIMATIC Timer</th><th>IEC Timer (TP, TON, TOF)</th></tr></thead>
          <tbody>
            <tr><td>Kiểu thời gian &amp; max</td><td><code>S5TIME</code> (16 bit), max <code>2h46m30s</code></td><td><code>TIME</code> (32 bit), max <code>~24 ngày</code></td></tr>
            <tr><td>Chiều đếm</td><td>Đếm lùi (<code>TV → 0</code>)</td><td>Đếm tiến (<code>0 → PT</code>)</td></tr>
            <tr><td>Vùng nhớ lưu trữ</td><td>Vùng nhớ <code>T0..T255</code> giới hạn</td><td><code>Instance DB</code> (không bị giới hạn bởi số T)</td></tr>
            <tr><td>Chân Reset</td><td>Có chân <code>R</code> độc lập</td><td>Không có chân <code>R</code> riêng (phụ thuộc <code>IN</code>)</td></tr>
          </tbody>
        </table>
      </div>
      <h4>3. Khác biệt cốt lõi: IEC TP vs SIMATIC S_PEXT</h4>
      <p>Khi ngõ ra <code>Q</code> đang ở mức <code>1</code> và xuất hiện thêm 1 cạnh lên ở ngõ vào: <strong><code>S_PEXT</code> nạp lại thời gian <code>TV</code></strong> (kéo dài xung), còn <strong><code>IEC TP</code> bỏ qua mọi thay đổi của <code>IN</code></strong> cho đến khi phát hết đúng độ rộng <code>PT</code>.</p>
    `,
    pitfalls: "Đừng quên IEC Timer đòi hỏi mỗi khối phải có 1 Instance DB riêng (hoặc Multi-instance trong FB) để lưu biến thời gian."
  },
  {
    id: "C4-4",
    chapter: "C4",
    chapterTitle: "Timer Operations",
    examGroup: 2,
    priority: "high",
    source: "C4 Timer — Trang 14 & C2 Logic — Trang 22",
    title: "Mạch khởi động động cơ Sao – Tam giác (Star – Delta) có thời gian chuyển đổi 40ms",
    summary: "Bài tập Practice & Homework trọng tâm: điều khiển Main, Star, Delta Contactor (chuyển sau 8s) và mở rộng thêm trễ 40ms chống ngắn mạch pha.",
    promptHtml: `
      <p><strong>Đề bài (C4 Trang 14 &amp; C2 Trang 22):</strong> Thiết kế chương trình LAD điều khiển mạch khởi động động cơ <strong>Sao – Tam giác (Star – Delta)</strong> gồm các nút <code>Start (%I0.0)</code>, <code>Stop (%I0.1)</code>, bảo vệ quá tải <code>OL (%I0.2)</code> và 3 công tắc tơ <code>Main (%Q0.0)</code>, <code>Star (%Q0.1)</code>, <code>Delta (%Q0.2)</code>:</p>
      <ol>
        <li><strong>Yêu cầu (1):</strong> Nhấn <code>Start</code> → đóng <code>Main</code> và <code>Star</code> chạy chế độ Sao trong <strong><code>8s</code></strong>, sau đó ngắt <code>Star</code> và đóng <code>Delta</code> chạy chế độ Tam giác. Nhấn <code>Stop</code> hoặc quá tải <code>OL</code> → tắt toàn bộ.</li>
        <li><strong>Yêu cầu (2 — Nâng cao hay ra thi):</strong> Thời gian khởi động Sao là <strong><code>8s</code></strong>, sau đó ngắt <code>Star</code>, <strong>chờ thời gian chuyển đổi <code>40ms</code></strong> (cả Star và Delta đều hở để dập hồ quang, tránh ngắn mạch pha), rồi mới đóng <code>Delta</code>.</li>
      </ol>
    `,
    hints: [
      "Yêu cầu (1): dùng 1 TON (PT = T#8s) kích bởi Main_Contactor; Star = Main AND NOT Delta; Delta = T1.Q (và khóa chéo NOT Star).",
      "Yêu cầu (2): dùng 2 Timer nối tiếp (hoặc 1 TON 8040ms + so sánh ET): T1 (TON, 8s) ngắt Star; khi T1.Q = 1 kích T2 (TON, 40ms) → T2.Q đóng Delta!"
    ],
    solutionHtml: `
      <h4>1. Lời giải Yêu cầu (1) — Chuyển thẳng sau 8s (theo slide C4 trang 14)</h4>
      <div class="lad-block">Network 1: Tự giữ Main_Contactor (giả sử Stop, OL đấu NO; nếu đấu NC đổi thành | |)
     %I0.0 (Start)      %I0.1 (Stop)   %I0.2 (OL)      %Q0.0 (Main)
  ---| |-----------+--------|/|------------|/|-------------( )---
                   |
     %Q0.0 (Main)  |
  ---| |-----------+

Network 2: Cuộn dây Star_Contactor (khóa chéo với Delta)
     %Q0.0 (Main)       %Q0.2 (Delta)                  %Q0.1 (Star)
  ---| |--------------------|/|----------------------------( )---

Network 3: Timer 8s đóng Delta_Contactor
     %Q0.0 (Main)      +---- TON ----+                 %Q0.2 (Delta)
  ---| |---------------| IN        Q |---------------------( )---
             T#8s -----| PT       ET |---</div>

      <h4>2. Lời giải Yêu cầu (2) — Có trễ chuyển đổi 40ms chống ngắn mạch</h4>
      <p><strong>Cách tối ưu (2 Timer TON):</strong> <code>T1</code> đếm <code>8s</code> để ngắt Sao; sau khi <code>T1.Q = 1</code>, <code>T2</code> đếm tiếp <code>40ms</code> rồi mới đóng Tam giác (kèm khóa chéo phần mềm <code>NOT Star</code> / <code>NOT Delta</code>):</p>
      <div class="lad-block">Network 1: Tự giữ Main_Contactor (%Q0.0) — giống Yêu cầu (1)

Network 2: T1 (TON, PT = T#8s) — Hết thời gian chạy Sao
     %Q0.0 (Main)      +---- TON (T1) ----+
  ---| |---------------| IN             Q |---("T1_Done")
             T#8s -----| PT            ET |---

Network 3: T2 (TON, PT = T#40ms) — Thời gian trễ chuyển mạch 40ms
     "T1_Done"         +---- TON (T2) ----+
  ---| |---------------| IN             Q |---("T2_Done")
            T#40ms ----| PT            ET |---

Network 4: Đóng Star_Contactor (%Q0.1) khi Main=1, chưa hết 8s và Delta=0
     %Q0.0 (Main)    "T1_Done"     %Q0.2 (Delta)       %Q0.1 (Star)
  ---| |----------------|/|-------------|/|----------------( )---

Network 5: Đóng Delta_Contactor (%Q0.2) sau 8s + 40ms và Star=0
     %Q0.0 (Main)    "T2_Done"     %Q0.1 (Star)        %Q0.2 (Delta)
  ---| |----------------| |-------------|/|----------------( )---</div>
      <p><em>Cách thay thế (chỉ dùng 1 TON):</em> Đặt <code>T1</code> với <code>PT = T#8s40ms</code>; <code>Star = Main AND (T1.ET &lt; T#8s) AND NOT Delta</code>; <code>Delta = Main AND T1.Q AND NOT Star</code>.</p>
    `,
    pitfalls: "Lỗi nặng khi thi tự luận: thiếu khóa chéo giữa Star (%Q0.1) và Delta (%Q0.2) hoặc để Star chỉ tắt khi Delta đã đóng (như vậy sẽ trùng dẫn 2 contactor khi có trễ 40ms)."
  },
  {
    id: "C5-1",
    chapter: "C5",
    chapterTitle: "Counter Operations",
    examGroup: 2,
    priority: "high",
    source: "C5 Counter Operations — Trang 3–8 & C1 Trang 38",
    title: "Phân biệt SIMATIC Counter (S_CU/S_CD/S_CUD) vs IEC Counter (CTU/CTD/CTUD) & Băng tải đếm thùng",
    summary: "Nắm chắc điểm bẫy điều kiện ngõ ra Q (CV > 0 ở SIMATIC vs CV >= PV ở IEC CTU) và lập trình băng tải đếm đủ 10 sản phẩm tự dừng.",
    promptHtml: `
      <p><strong>Đề bài (Chương 5):</strong></p>
      <ol>
        <li>Lập bảng so sánh điều kiện bật ngõ ra <code>Q</code> (<code>QU, QD</code>), dải đếm <code>CV</code> và chân nạp/xóa (<code>S, LD, R</code>) giữa <strong>SIMATIC Counter</strong> (<code>S_CU, S_CD, S_CUD</code>) và <strong>IEC Counter</strong> (<code>CTU, CTD, CTUD</code>).</li>
        <li><strong>Bài tập ứng dụng (Băng tải đếm sản phẩm – C1 VD3 &amp; C5):</strong>
          <ul>
            <li>Nhấn <code>Start (%I0.0)</code> → băng tải <code>%Q0.0</code> chạy vận chuyển sản phẩm.</li>
            <li>Cảm biến quang <code>%I0.2</code> ở cuối băng tải đếm số thùng đi qua.</li>
            <li>Khi đếm đủ <strong>10 thùng</strong> → băng tải tự động dừng và bật đèn báo đầy <code>%Q0.1</code>.</li>
            <li>Nhấn <code>Reset (%I0.3)</code> → xóa bộ đếm về 0, tắt đèn báo đầy để cho phép chạy chu kỳ mới. Nhấn <code>Stop (%I0.1)</code> dừng khẩn cấp.</li>
          </ul>
          Hãy viết chương trình LAD theo <strong>2 cách</strong>: dùng <code>IEC CTU</code> và dùng <code>SIMATIC S_CU</code> + so sánh.
        </li>
      </ol>
    `,
    hints: [
      "Cực kỳ chú ý: Ở SIMATIC Counter (S_CU/S_CD/S_CUD), Q = 1 hễ CV > 0 (KHÔNG phụ thuộc PV! PV chỉ dùng khi kích chân S=1 để nạp CV=PV).",
      "Ngược lại, ở IEC CTU: Q = 1 khi CV >= PV (chỉ cần đặt PV = 10 là Q tự lên 1 khi đếm đủ 10!)."
    ],
    solutionHtml: `
      <h4>1. Bảng so sánh SIMATIC Counter vs IEC Counter</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Loại Counter</th><th>Dải CV</th><th>Nạp PV / Reset</th><th>Điều kiện ngõ ra Q = 1</th></tr></thead>
          <tbody>
            <tr><td><code>S_CU / S_CD / S_CUD</code></td><td><code>0 .. 999</code> (BCD)</td><td><code>S=1 → CV=PV</code>; <code>R=1 → CV=0, Q=0</code></td><td><strong><code>CV &gt; 0 → Q=1</code></strong>; <code>CV = 0 → Q=0</code></td></tr>
            <tr><td><code>IEC CTU</code></td><td><code>0 .. 32767</code> (INT)</td><td><code>R=1 → CV=0, Q=0</code></td><td><strong><code>CV &gt;= PV → Q=1</code></strong></td></tr>
            <tr><td><code>IEC CTD</code></td><td><code>-32768 .. 32767</code></td><td><code>LD=1 → CV=PV, Q=0</code></td><td><strong><code>CV &lt;= 0 → Q=1</code></strong></td></tr>
            <tr><td><code>IEC CTUD</code></td><td><code>-32768 .. 32767</code></td><td><code>R=1→CV=0</code>; <code>LD=1→CV=PV</code></td><td><code>CV &gt;= PV → QU=1</code>; <code>CV &lt;= 0 → QD=1</code></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Lời giải Cách 1 — Dùng IEC CTU (gọn nhất)</h4>
      <div class="lad-block">Network 1: Điều khiển băng tải %Q0.0 (tự dừng khi đủ 10 thùng)
   %I0.0 (Start)   %I0.1 (Stop)   %Q0.1 (Full)      %Q0.0 (Conveyor)
  ---| |-------+-------|/|-------------|/|---------------( )---
               |
   %Q0.0       |
  ---| |-------+

Network 2: Bộ đếm IEC CTU (DB1) đếm 10 thùng
   %I0.2 (Sensor)      +---- CTU (DB1) ----+       %Q0.1 (Full)
  ---| |---------------| CU              Q |---------( )---
   %I0.3 (Reset)       |                   |
  ---| |---------------| R              CV |--- %MW10
            10 --------| PV                |</div>
      <h4>3. Lời giải Cách 2 — Dùng SIMATIC S_CU + So sánh (hoặc S_CD nạp PV=10)</h4>
      <div class="lad-block">Network 2 (SIMATIC): Đếm lên C0, so sánh CV >= 10 để bật đèn đầy %Q0.1
   %I0.2 (Sensor)      +--- S_CU (C0) ---+
  ---| |---------------| CU            Q |--- (lưu ý: Q=1 ngay từ thùng 1!)
            FALSE -----| S            CV |--- %MW12
           C#0 --------| PV       CV_BCD |---
   %I0.3 (Reset)       |                 |
  ---| |---------------| R               |

Network 3: So sánh đủ 10 sản phẩm
   [%MW12 &gt;= 10 (Int)]                             %Q0.1 (Full)
  ---------| &gt;= |------------------------------------( )---</div>
    `,
    pitfalls: "BẪY THI KINH ĐIỂN: Lấy thẳng chân Q của SIMATIC S_CU đi ngắt băng tải → vừa qua sản phẩm thứ 1 (CV=1 > 0) là Q đã lên 1 và dừng ngay! Nếu dùng SIMATIC Counter để đếm đủ 10, phải dùng S_CU + lệnh so sánh (CV >= 10), hoặc dùng S_CD nạp PV=C#10 rồi kiểm tra NOT Q (khi CV đếm lùi về 0 thì Q=0)."
  },
  {
    id: "C6-1",
    chapter: "C6",
    chapterTitle: "Analog Operations",
    examGroup: 3,
    priority: "high",
    source: "C6 Analog Operation — Trang 7, 9",
    title: "Chuẩn hóa tín hiệu Analog Input bằng SCALE (FC105) & Giải 3 trường hợp số liệu",
    summary: "Áp dụng công thức SCALE (FC105) cho Unipolar/Bipolar, xử lý lỗi vượt dải 16#0008 và tính toán thực tế với cảm biến 4–20mA / Pt100.",
    promptHtml: `
      <p><strong>Đề bài (Chương 6 – Trang 7 &amp; 9):</strong></p>
      <ol>
        <li>Viết công thức chuẩn hóa của khối <strong><code>SCALE (FC105)</code></strong> và nêu rõ giá trị cặp hằng số <code>(K1, K2)</code> khi <code>BIPOLAR = FALSE</code> và <code>BIPOLAR = TRUE</code>.</li>
        <li>Cho khối <code>SCALE</code> với <code>IN = %IW800:P</code>, <code>HI_LIM = 10.0</code>, <code>LO_LIM = 0.0</code>, <code>RET_VAL = %MW6</code>, <code>OUT = %MD2</code>. Hãy tính chính xác <code>OUT</code>, <code>RET_VAL</code> và trạng thái <code>ENO</code> trong 3 trường hợp:
          <ul>
            <li><strong>TH1:</strong> <code>IN = 13824</code>, <code>BIPOLAR = FALSE</code>.</li>
            <li><strong>TH2:</strong> <code>IN = 13824</code>, <code>BIPOLAR = TRUE</code>.</li>
            <li><strong>TH3:</strong> <code>IN = 30000</code>, <code>BIPOLAR = TRUE</code>.</li>
          </ul>
        </li>
        <li><strong>Mở rộng thực tế:</strong> Cảm biến áp suất <code>4..20mA</code> đo dải <code>0..100 bar</code> nối vào <code>PIW256</code>. Khi đồng hồ dòng đo được <strong><code>16 mA</code></strong>, hỏi giá trị số <code>PIW256</code> và ngõ ra <code>OUT</code> của <code>SCALE</code> bằng bao nhiêu? Nếu dùng cảm biến nhiệt độ <strong><code>Pt100</code></strong> đọc về <code>PIW258 = 1255</code> thì nhiệt độ thực là bao nhiêu °C?</li>
      </ol>
    `,
    hints: [
      "OUT = [(FLOAT(IN) - K1) / (K2 - K1)] × (HI_LIM - LO_LIM) + LO_LIM.",
      "Unipolar: K1=0, K2=27648; Bipolar: K1=-27648, K2=27648. Khi IN > K2: OUT bị kẹp tại HI_LIM, RET_VAL = 16#0008, ENO = 0.",
      "Với cảm biến Pt100 chuẩn Siemens: giá trị số đọc về bằng Nhiệt độ (°C) × 10."
    ],
    solutionHtml: `
      <h4>1. Công thức khối SCALE (FC105)</h4>
      <div class="formula-box">OUT = [ (FLOAT(IN) − K1) / (K2 − K1) ] × (HI_LIM − LO_LIM) + LO_LIM
• BIPOLAR = 0 (FALSE): K1 = 0,       K2 = +27648
• BIPOLAR = 1 (TRUE):  K1 = −27648,  K2 = +27648</div>
      <h4>2. Tính toán 3 trường hợp (HI_LIM = 10.0, LO_LIM = 0.0)</h4>
      <ul>
        <li><strong>TH1 (<code>IN=13824, BIPOLAR=FALSE</code>):</strong><br>
          <code>OUT = (13824 − 0) / 27648 × 10.0 + 0 = <strong>5.0</strong></code> | <code>RET_VAL = 16#0000</code> | <code>ENO = 1</code>.</li>
        <li><strong>TH2 (<code>IN=13824, BIPOLAR=TRUE</code>):</strong><br>
          <code>OUT = (13824 − (−27648)) / 55296 × 10.0 = 41472 / 55296 × 10.0 = <strong>7.5</strong></code> | <code>RET_VAL = 16#0000</code> | <code>ENO = 1</code>.</li>
        <li><strong>TH3 (<code>IN=30000 &gt; 27648, BIPOLAR=TRUE</code>):</strong><br>
          Do vượt ngưỡng trên <code>K2 = 27648</code> → <strong><code>OUT = 10.0</code></strong> (kẹp tại <code>HI_LIM</code>), báo lỗi <strong><code>RET_VAL = 16#0008</code></strong>, <strong><code>ENO = 0</code></strong>.</li>
      </ul>
      <h4>3. Mở rộng 4–20mA &amp; Pt100</h4>
      <ul>
        <li><strong>Áp suất 4..20mA tại 16 mA:</strong> Tỷ lệ = <code>(16 − 4) / (20 − 4) = 12 / 16 = 0,75</code> ⇒ <code>PIW256 = 0,75 × 27648 = <strong>20736</strong></code>; qua <code>SCALE (LO=0.0, HI=100.0, BIPOLAR=0)</code> → <strong><code>OUT = 75.0 bar</code></strong>.</li>
        <li><strong>Cảm biến Pt100 (<code>PIW258 = 1255</code>):</strong> Module Pt100 trả trực tiếp giá trị nhân 10 ⇒ Nhiệt độ thực = <code>1255 / 10 = <strong>125,5°C</strong></code> (chỉ cần chuyển <code>INT → DINT → REAL</code> rồi chia <code>10.0</code>, không dùng SCALE 27648).</li>
      </ul>
    `,
    pitfalls: "Quên mã lỗi 16#0008 (và ENO=0) khi IN nằm ngoài [K1, K2], hoặc dùng sai công thức 27648 cho cảm biến Pt100 (Pt100 chia 10!)."
  },
  {
    id: "C6-2",
    chapter: "C6",
    chapterTitle: "Analog Operations",
    examGroup: 3,
    priority: "high",
    source: "C6 Analog Operation — Trang 2, 8, 10",
    title: "Giải chuẩn hóa Analog Output bằng UNSCALE (FC106) & Chuỗi đọc–ghi PIW → PQW",
    summary: "Áp dụng công thức UNSCALE (FC106), xử lý 3 trường hợp số liệu (gồm kẹp biên 16#0008) và vẽ mạch ghép SCALE + UNSCALE.",
    promptHtml: `
      <p><strong>Đề bài (Chương 6 – Trang 2 &amp; 10):</strong></p>
      <ol>
        <li>Viết công thức giải chuẩn hóa của khối <strong><code>UNSCALE (FC106)</code></strong> để xuất tín hiệu ra module Analog Output (<code>PQW / %QW...:P</code>).</li>
        <li>Cho khối <code>UNSCALE</code> với <code>IN = %MD14</code>, <code>HI_LIM = 10.0</code>, <code>LO_LIM = 0.0</code>, <code>RET_VAL = %MW18</code>, <code>OUT = %QW2:P</code>. Tính <code>OUT (INT)</code>, <code>RET_VAL</code> và <code>ENO</code> cho 3 trường hợp:
          <ul>
            <li><strong>TH1:</strong> <code>IN = 5.0</code>, <code>BIPOLAR = FALSE</code>.</li>
            <li><strong>TH2:</strong> <code>IN = 5.0</code>, <code>BIPOLAR = TRUE</code>.</li>
            <li><strong>TH3:</strong> <code>IN = 15.0</code>, <code>BIPOLAR = FALSE</code>.</li>
          </ul>
        </li>
        <li>Viết mạch LAD nhận tốc độ đặt <code>0..50 Hz</code> từ biến <code>%MD20</code> (Real) xuất ra biến tần qua ngõ ra Analog <code>4..20mA</code> tại địa chỉ <code>%QW272:P</code> (<code>PQW272</code>). Tại <code>35 Hz</code>, dòng điện xuất ra và giá trị <code>PQW272</code> bằng bao nhiêu?</li>
      </ol>
    `,
    hints: [
      "OUT = [ (IN - LO_LIM) / (HI_LIM - LO_LIM) ] × (K2 - K1) + K1.",
      "Nếu IN > HI_LIM: OUT bị kẹp tại K2 (27648), RET_VAL = 16#0008, ENO = 0. Nếu IN < LO_LIM: OUT bị kẹp tại K1, RET_VAL = 16#0008, ENO = 0."
    ],
    solutionHtml: `
      <h4>1. Công thức khối UNSCALE (FC106)</h4>
      <div class="formula-box">OUT = ROUND( [ (IN − LO_LIM) / (HI_LIM − LO_LIM) ] × (K2 − K1) + K1 )</div>
      <h4>2. Tính toán 3 trường hợp (LO_LIM = 0.0, HI_LIM = 10.0)</h4>
      <ul>
        <li><strong>TH1 (<code>IN = 5.0, BIPOLAR = FALSE</code>):</strong> <code>OUT = (5/10) × 27648 + 0 = <strong>13824</strong></code> | <code>RET_VAL = 16#0000</code> | <code>ENO = 1</code>.</li>
        <li><strong>TH2 (<code>IN = 5.0, BIPOLAR = TRUE</code>):</strong> <code>OUT = (5/10) × 55296 + (−27648) = <strong>0</strong></code> | <code>RET_VAL = 16#0000</code> | <code>ENO = 1</code>.</li>
        <li><strong>TH3 (<code>IN = 15.0 &gt; 10.0, BIPOLAR = FALSE</code>):</strong> Vượt <code>HI_LIM</code> → kẹp <strong><code>OUT = 27648</code></strong> | <strong><code>RET_VAL = 16#0008</code></strong> | <strong><code>ENO = 0</code></strong>.</li>
      </ul>
      <h4>3. Mạch LAD điều khiển biến tần 0..50 Hz → 4..20mA (PQW272)</h4>
      <div class="lad-block">Network 1: Giải chuẩn hóa tần số đặt (%MD20) ra PQW272
                +------ UNSCALE (FC106) ------+
  --------------| EN                      ENO |---
     %MD20 -----| IN                  RET_VAL |--- %MW24
     50.0 ------| HI_LIM                  OUT |--- %QW272:P
     0.0 -------| LO_LIM                      |
     FALSE -----| BIPOLAR                     |</div>
      <p>Tại <strong><code>35 Hz</code></strong>: <code>PQW272 = (35/50) × 27648 = <strong>19354</strong></code>; dòng điện xuất ra = <code>4 + (35/50) × (20 − 4) = <strong>15,2 mA</strong></code>.</p>
    `,
    pitfalls: "Nhầm chiều kiểu dữ liệu: SCALE là INT → REAL (Input), còn UNSCALE là REAL → INT (Output)."
  },
  {
    id: "C7-1",
    chapter: "C7",
    chapterTitle: "Basic & Advanced Operations",
    examGroup: 3,
    priority: "high",
    source: "C7 Basic Operations — Trang 3–8 (Task 1 & Task 2)",
    title: "SET/RESET Bit Array, MOVE/BLKMOV/FILL & Task chuyển đổi BCD16/Byte sang INT/REAL",
    summary: "Thực hành BLKMOV, FILL dùng con trỏ ANY và giải trọn vẹn Task 1 (BCD16 → REAL) & Task 2 (1 byte BCD MB5 → INT) trên S7-300.",
    promptHtml: `
      <p><strong>Đề bài (Chương 7 – Trang 3–8):</strong></p>
      <ol>
        <li>Giải thích hoạt động của các lệnh sau:
          <ul>
            <li><code>SET (S_BIT = P#M0.0, N = 9)</code></li>
            <li><code>BLKMOV (SRCBLK = P#M10.0 WORD 4, DSTBLK = P#DB10.DBX4.0 WORD 4)</code></li>
            <li><code>FILL (BVAL = P#M14.0 WORD 4, BLK = P#M100.0 WORD 10)</code></li>
          </ul>
        </li>
        <li><strong>Task 1 (Trang 8):</strong> Chuyển số BCD 16-bit tại <code>%MW12</code> sang số thực <code>REAL</code> lưu tại <code>%MD58</code> trên PLC S7-300.</li>
        <li><strong>Task 2 (Trang 8 — Rất hay ra thi):</strong> Chuyển một số BCD nằm trong <strong>vùng nhớ 1 byte <code>%MB5</code></strong> sang số nguyên <strong><code>INT</code></strong> lưu tại <code>%MW24</code>.</li>
      </ol>
    `,
    hints: [
      "Trên S7-300, không có lệnh chuyển trực tiếp INT → REAL mà phải đi qua chuỗi 3 bước: Bcd16 → Int → DInt → Real.",
      "Lệnh CONV (Bcd16 to Int) yêu cầu ngõ vào là WORD (2 byte). Với 1 byte %MB5, phải MOVE %MB5 vào byte thấp (%MB15) và MOVE 0 vào byte cao (%MB14) để ghép thành %MW14!"
    ],
    solutionHtml: `
      <h4>1. Phân tích các lệnh truyền dữ liệu</h4>
      <ul>
        <li><code>SET (P#M0.0, N=9)</code>: Đặt đồng thời 9 bit liên tiếp từ <code>M0.0..M0.7</code> và <code>M1.0</code> lên <code>1</code>.</li>
        <li><code>BLKMOV</code>: Sao chép khối 4 word <code>MW10, MW12, MW14, MW16</code> sang <code>DB10.DBW4, DBW6, DBW8, DBW10</code>.</li>
        <li><code>FILL</code>: Điền lặp tuần hoàn 4 word nguồn <code>MW14..MW20</code> cho kín vùng đích 10 word <code>MW100..MW118</code>.</li>
      </ul>
      <h4>2. Lời giải Task 1 (BCD16 → INT → DINT → REAL)</h4>
      <div class="lad-block">NW1: CONV (Bcd16 → Int) :  %MW12 ──► %MW22
NW2: CONV (Int   → DInt):  %MW22 ──► %MD34
NW3: CONV (DInt  → Real):  %MD34 ──► %MD58</div>
      <h4>3. Lời giải Task 2 (1 byte BCD %MB5 → INT %MW24)</h4>
      <p>Nhớ quy tắc Big-Endian: <code>%MW14 = %MB14 (byte cao) | %MB15 (byte thấp)</code>. Ta xóa byte cao về 0 và chép <code>%MB5</code> vào byte thấp:</p>
      <div class="lad-block">NW1: MOVE (%MB5 → %MB15) ──ENO──► MOVE (0 → %MB14)
     (Lúc này %MW14 có dạng 16#00xx hợp lệ chuẩn BCD16)
NW2: CONV (Bcd16 → Int): %MW14 ──► %MW24 ("Int_1")</div>
    `,
    pitfalls: "Lỗi ngược Big-Endian ở Task 2: nhiều bạn MOVE %MB5 vào %MB14 (byte cao) làm giá trị bị nhân lên 100 lần (16#xx00)!"
  },
  {
    id: "C7-2",
    chapter: "C7",
    chapterTitle: "Basic & Advanced Operations",
    examGroup: 3,
    priority: "normal",
    source: "C7 Basic Operations — Trang 9–11",
    title: "Lệnh làm tròn (ROUND/CEIL/FLOOR/TRUNC), LIMIT & Dịch/Xoay bit (SHR có dấu vs không dấu)",
    summary: "Phân biệt 4 lệnh chuyển REAL→DINT, hàm giới hạn LIMIT và đặc biệt là dịch phải số học (sign extension) của SHR kiểu Int.",
    promptHtml: `
      <p><strong>Đề bài (Chương 7 – Trang 9–11):</strong></p>
      <ol>
        <li>Tính kết quả đầu ra <code>DINT</code> của các phép chuyển đổi sau: <code>ROUND(7.3)</code>, <code>ROUND(3.5)</code>, <code>CEIL(2.1)</code>, <code>FLOOR(3.9)</code>, <code>TRUNC(346.9988)</code>, <code>TRUNC(-2.9)</code>.</li>
        <li>Cho khối <code>LIMIT (MN = 10, MX = 50)</code>: tính <code>OUT</code> khi <code>IN = 5</code>, <code>IN = 32</code>, <code>IN = 80</code>.</li>
        <li>Tính chuỗi nhị phân kết quả của các phép dịch/xoay sau (theo ví dụ trang 11):
          <ul>
            <li><code>SHR (Int, N = 3)</code> với <code>IN = 2#1010_0000_0000_1001</code> (số âm) và <code>IN = 2#0110_0000_0000_1101</code> (số dương).</li>
            <li><code>SHL (Word, N = 2)</code> và <code>SHR (Word, N = 2)</code> với <code>IN = 2#1110_0000_0000_0001</code>.</li>
            <li><code>ROL (DWord, N = 4)</code> với 4 bit cao nhất là <code>1011</code> và 4 bit thấp nhất là <code>0011</code>.</li>
          </ul>
        </li>
      </ol>
    `,
    hints: [
      "CEIL luôn làm tròn lên số nguyên lớn hơn/bằng; FLOOR luôn làm tròn xuống; TRUNC cắt thẳng phần thập phân về phía 0.",
      "SHR kiểu Word (không dấu): điền bit 0 từ trái vào. SHR kiểu Int (có dấu): điền lặp lại BIT DẤU (bit 15) từ trái vào!"
    ],
    solutionHtml: `
      <h4>1. Kết quả các lệnh làm tròn</h4>
      <ul>
        <li><code>ROUND(7.3) = 7</code> | <code>ROUND(3.5) = 4</code></li>
        <li><code>CEIL(2.1) = 3</code> | <code>FLOOR(3.9) = 3</code></li>
        <li><code>TRUNC(346.9988) = 346</code> | <code>TRUNC(-2.9) = -2</code> (khác với <code>FLOOR(-2.9) = -3</code>!)</li>
      </ul>
      <h4>2. Kết quả LIMIT (MN=10, MX=50)</h4>
      <p><code>IN = 5 → OUT = 10</code> | <code>IN = 32 → OUT = 32</code> | <code>IN = 80 → OUT = 50</code>.</p>
      <h4>3. Kết quả Dịch &amp; Xoay bit</h4>
      <ul>
        <li><code>SHR (Int, N=3)</code> trên <code>1010_0000_0000_1001</code> (bit dấu = <code>1</code> → chèn ba bit <code>1</code> bên trái):<br>
          ⇒ <strong><code>1111_0100_0000_0001</code></strong></li>
        <li><code>SHR (Int, N=3)</code> trên <code>0110_0000_0000_1101</code> (bit dấu = <code>0</code> → chèn ba bit <code>0</code>):<br>
          ⇒ <strong><code>0000_1100_0000_0001</code></strong></li>
        <li><code>SHL (Word, N=2)</code> trên <code>1110_0000_0000_0001</code> ⇒ <strong><code>1000_0000_0000_0100</code></strong></li>
        <li><code>SHR (Word, N=2)</code> trên <code>1110_0000_0000_0001</code> ⇒ <strong><code>0011_1000_0000_0000</code></strong></li>
        <li><code>ROL (DWord, N=4)</code>: 4 bit cao <code>1011</code> xoay vòng xuống 4 bit thấp nhất ⇒ kết thúc bằng <strong><code>...0011_1011</code></strong>.</li>
      </ul>
    `,
    pitfalls: "Cực dễ mất điểm ở SHR (Int) với số âm (bit 15 = 1): nếu điền số 0 vào bên trái như SHR (Word) sẽ bị sai hoàn toàn!"
  },
  {
    id: "C7-3",
    chapter: "C7",
    chapterTitle: "Basic & Advanced Operations",
    examGroup: 3,
    priority: "high",
    source: "C7 Basic Operations — Trang 12–17 (Exercise 1)",
    title: "Đọc/ghi thời gian thực CPU (Date_And_Time 8 byte, RD_SYS_T, WR_SYS_T, T_CONV, T_COMBINE)",
    summary: "Giải cấu trúc 8 byte BCD của kiểu Date_And_Time (LB12..LB19 trong OB1) và giải Exercise 1 tách Năm/Tháng/Ngày/Giờ/Thứ + ghi lại giờ CPU.",
    promptHtml: `
      <p><strong>Đề bài (Exercise 1 – C7 Trang 12–17):</strong></p>
      <ol>
        <li>Trình bày cấu trúc <strong>8 byte (dạng BCD)</strong> của kiểu dữ liệu <code>Date_And_Time (DT)</code> khi lưu tại biến tạm <code>#OB1_DATE_TIME</code> (bắt đầu từ <code>LB12</code>).</li>
        <li>Viết chương trình LAD đọc thời gian thực CPU bằng <code>RD_SYS_T</code> vào <code>#OB1_DATE_TIME</code>, sau đó:
          <ul>
            <li>Tách riêng Năm, Tháng, Ngày, Giờ lưu vào <code>%MB4, %MB18, %MB19, %MB20</code>.</li>
            <li>Lấy thứ trong tuần (kiểu <code>Int</code>: <code>1 = Chủ nhật .. 7 = Thứ Bảy</code>) lưu vào <code>%MW26 ("Day")</code> bằng <code>T_CONV</code>.</li>
          </ul>
        </li>
        <li>Trình bày cách cài đặt lại giờ CPU thành <code>2015-01-01 11:11:00</code> từ chương trình bằng <code>T_COMBINE</code> và <code>WR_SYS_T</code> (dùng <code>DB2</code>).</li>
      </ol>
    `,
    hints: [
      "LB12=Năm, LB13=Tháng, LB14=Ngày, LB15=Giờ, LB16=Phút, LB17=Giây, LB18=ms (trăm+chục), LB19=(4 bit cao: ms đơn vị | 4 bit thấp: Thứ 1..7).",
      "Nếu lưu DT vào DB1 tại offset 0.0 (bỏ Optimized block access), ta dùng con trỏ P#DB1.DBX0.0 và đọc các byte bằng DB1.DBB0, DB1.DBB1..."
    ],
    solutionHtml: `
      <h4>1. Cấu trúc 8 byte BCD của Date_And_Time (#OB1_DATE_TIME = LB12..LB19)</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Byte</th><th>Địa chỉ OB1</th><th>Ý nghĩa (BCD)</th><th>Dải giá trị</th></tr></thead>
          <tbody>
            <tr><td>Byte 0</td><td><code>LB12</code></td><td>Năm (2 số cuối)</td><td><code>00..99</code> (VD: <code>16#20</code> = 2020)</td></tr>
            <tr><td>Byte 1</td><td><code>LB13</code></td><td>Tháng</td><td><code>01..12</code></td></tr>
            <tr><td>Byte 2</td><td><code>LB14</code></td><td>Ngày</td><td><code>01..31</code></td></tr>
            <tr><td>Byte 3</td><td><code>LB15</code></td><td>Giờ</td><td><code>00..23</code></td></tr>
            <tr><td>Byte 4</td><td><code>LB16</code></td><td>Phút</td><td><code>00..59</code></td></tr>
            <tr><td>Byte 5</td><td><code>LB17</code></td><td>Giây</td><td><code>00..59</code></td></tr>
            <tr><td>Byte 6</td><td><code>LB18</code></td><td>Mili-giây (hàng trăm &amp; chục)</td><td><code>00..99</code></td></tr>
            <tr><td>Byte 7</td><td><code>LB19</code></td><td>4 MSB: ms đơn vị | <strong>4 LSB: Thứ</strong></td><td>Thứ: <code>1=CN, 2=T2..7=T7</code></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Mạch LAD đọc &amp; tách thời gian thực (Exercise 1)</h4>
      <div class="lad-block">NW1: Đọc giờ hệ thống
   %M3.0 ("Always_On")     +--- RD_SYS_T ---+
  ---| |-------------------| EN     RET_VAL |--- %MW16 (0 = OK)
                           |            OUT |--- #OB1_DATE_TIME

NW2: Tách Năm, Tháng, Ngày, Giờ (mỗi byte ở dạng BCD)
   MOVE (%LB12 → %MB4)  ──► MOVE (%LB13 → %MB18) ──►
   MOVE (%LB14 → %MB19) ──► MOVE (%LB15 → %MB20)

NW3: Tách Thứ trong tuần ra kiểu INT
   %M3.0                   +--- T_CONV (DT → Int) ---+
  ---| |-------------------| EN                  OUT |--- %MW26 ("Day")
        #OB1_DATE_TIME ----| IN                      |</div>
      <h4>3. Ghi giờ mới vào CPU (T_COMBINE + WR_SYS_T với DB2)</h4>
      <div class="lad-block">Khai báo DB2 ("Write_Real_Time", bỏ Optimized):
  DB2.DBW0 (Date), DB2.DBD2 (TOD), DB2.DBX6.0 (DT - 8 byte), DB2.DBW14 (Ret_val)

NW1 (%M3.1 kích):
  MOVE (D#2015-01-01 → %DB2.DBW0) ──► MOVE (TOD#11:11:00 → %DB2.DBD2)
NW2: T_COMBINE (IN1 = %DB2.DBW0, IN2 = %DB2.DBD2 ──► OUT = P#DB2.DBX6.0)
NW3: WR_SYS_T  (IN = P#DB2.DBX6.0 ──► RET_VAL = %DB2.DBW14)</div>
    `,
    pitfalls: "Chú ý 2 chi tiết hay hỏi: (1) Các byte LB12..LB19 lưu ở dạng BCD (muốn so sánh số học INT phải chuyển qua CONV); (2) Chủ nhật = 1, Thứ Hai = 2 ... Thứ Sáu = 6, Thứ Bảy = 7."
  }
]);
