window.PLC_PROBLEMS = (window.PLC_PROBLEMS || []).concat([
  {
    id: "C1-1",
    chapter: "C1",
    chapterTitle: "Tổng quan & Phần cứng S7-300",
    examGroup: 1,
    priority: "normal",
    source: "C1 Introduction — Trang 18–34",
    title: "Định vị địa chỉ phần cứng S7-300, Big-Endian (Byte/Word/DWord) & Vòng quét (Scan Cycle)",
    summary: "Xác định địa chỉ mặc định DI/DO, AI/AO theo Rack/Slot, phân bố bit trong ID8/MW/MD và giải thích 4 bước vòng quét PLC.",
    promptHtml: `
      <p><strong>Yêu cầu tự luận:</strong></p>
      <ol>
        <li>Trình bày <strong>4 giai đoạn của một vòng quét (Scan Cycle)</strong> trong PLC S7-300 và vai trò của khối <code>OB100</code>.</li>
        <li>Trên tủ PLC S7-300, xác định <strong>địa chỉ mặc định</strong> của:
          <ul>
            <li>Module Digital I/O cắm tại <strong>Rack 0 – Slot 6</strong> và <strong>Rack 1 – Slot 4</strong>.</li>
            <li>Module Analog I/O cắm tại <strong>Rack 0 – Slot 9</strong> (lấy ví dụ lệnh đọc/ghi ngoại vi <code>PIW/PQW</code>).</li>
          </ul>
        </li>
        <li>Giải thích sự chồng lấn vùng nhớ (Big-Endian) của <code>ID 8</code> và <code>MW 10</code>. Tại sao không nên dùng đồng thời <code>MW10</code> và <code>MW11</code>?</li>
        <li>Phân biệt nhanh <strong>Sinking</strong> và <strong>Sourcing</strong> trên module Digital I/O 24VDC.</li>
      </ol>
    `,
    hints: [
      "Mỗi slot S7-300 (từ Slot 4 đến Slot 11) được cấp mặc định 4 byte cho DI/DO và 16 byte cho Analog (bắt đầu từ 256).",
      "Theo chuẩn Big-Endian của Siemens: Word(n) = Byte(n) [MSB] + Byte(n+1) [LSB]; DWord(n) chiếm 4 byte liên tiếp n, n+1, n+2, n+3."
    ],
    solutionHtml: `
      <h4>1. Chu kỳ quét (Scan Cycle) &amp; OB100</h4>
      <ul>
        <li>Khi mới cấp nguồn / chuyển STOP → RUN: CPU chạy <strong>duy nhất 1 lần</strong> khối khởi động <code>OB100 (Complete Restart)</code>.</li>
        <li>Sau đó lặp vô hạn 4 bước: <strong>(1)</strong> Đọc ngõ vào vật lý vào vùng đệm <code>PII (I)</code> → <strong>(2)</strong> Thực thi chương trình trong <code>OB1</code> (gọi FC/FB và các ngắt OB) → <strong>(3)</strong> Chẩn đoán &amp; truyền thông → <strong>(4)</strong> Ghi vùng đệm <code>PIQ (Q)</code> ra ngõ ra vật lý.</li>
      </ul>
      <h4>2. Địa chỉ mặc định theo Rack &amp; Slot (Slot 1=PS, 2=CPU, 3=IM, 4..11=SM)</h4>
      <div class="formula-box">DI/DO: Byte đầu = Rack × 32 + (Slot − 4) × 4  (mỗi slot chiếm 4 byte)
AI/AO: Byte đầu = 256 + Rack × 128 + (Slot − 4) × 16  (mỗi slot chiếm 16 byte)</div>
      <ul>
        <li><strong>DI/DO Rack 0 – Slot 6:</strong> <code>0 + (6−4)×4 = 8</code> → chiếm <code>8.0 ÷ 11.7</code> (4 byte: Byte 8, 9, 10, 11).</li>
        <li><strong>DI/DO Rack 1 – Slot 4:</strong> <code>32 + 0 = 32</code> → chiếm <code>32.0 ÷ 35.7</code>.</li>
        <li><strong>Analog Rack 0 – Slot 9:</strong> <code>256 + (9−4)×16 = 336</code> → chiếm <code>336 ÷ 350</code> (mỗi kênh 2 byte: <code>PIW336, PIW338...</code>). Lệnh đọc/ghi ngoại vi: <code>L PIW 352</code> / <code>T PQW 368</code>.</li>
      </ul>
      <h4>3. Phân chia vùng nhớ Big-Endian</h4>
      <ul>
        <li><code>ID 8</code> (32 bit) gồm 4 byte: <code>IB 8</code> (MSB) | <code>IB 9</code> | <code>IB 10</code> | <code>IB 11</code> (LSB).</li>
        <li><code>MW 10</code> gồm <code>MB 10</code> + <code>MB 11</code>; còn <code>MW 11</code> gồm <code>MB 11</code> + <code>MB 12</code> → bị <strong>trùng byte MB 11</strong> nên ghi vào <code>MW11</code> sẽ phá hỏng dữ liệu của <code>MW10</code>. Quy tắc an toàn: dùng địa chỉ chẵn cách nhau 2 cho Word (<code>MW0, MW2, MW4...</code>) và cách nhau 4 cho DWord (<code>MD0, MD4, MD8...</code>).</li>
      </ul>
      <h4>4. Sinking vs Sourcing (24VDC)</h4>
      <ul>
        <li><strong>Sinking (hút dòng):</strong> Tạo đường dẫn về cực chung âm <code>COM (−)</code>.</li>
        <li><strong>Sourcing (cấp dòng):</strong> Tạo đường dẫn từ cực nguồn dương <code>+24V (+)</code>.</li>
      </ul>
    `,
    pitfalls: "Lỗi hay mất điểm: ghi nhầm Slot bắt đầu là 1 thay vì Slot 4 (Slot 1=PS, Slot 2=CPU, Slot 3=IM), hoặc quên khoảng cách địa chỉ 2 byte cho Word và 4 byte cho DWord."
  },
  {
    id: "C1-2",
    chapter: "C1",
    chapterTitle: "Tổng quan & Phần cứng S7-300",
    examGroup: 1,
    priority: "high",
    source: "C1 Introduction — Trang 37 (Ví dụ 2)",
    title: "Mạch khởi động – dừng động cơ có tự giữ & bảo vệ quá tải (Start NO, Stop NC, OL NC)",
    summary: "Lập trình mạch tự giữ động cơ 3 ngõ vào vật lý với nút Stop và tiếp điểm quá tải đấu thường đóng (NC) ngoài phần cứng.",
    promptHtml: `
      <p><strong>Đề bài (Ví dụ 2 – Chương 1):</strong> Thiết kế chương trình LAD điều khiển khởi động và dừng một động cơ điện theo cấu hình đấu nối phần cứng sau:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Địa chỉ</th><th>Thiết bị phần cứng</th><th>Loại tiếp điểm ngoài thực tế</th></tr></thead>
          <tbody>
            <tr><td><code>I0.0</code></td><td>Nút nhấn <strong>Start</strong></td><td>Thường hở (<strong>NO</strong>)</td></tr>
            <tr><td><code>I0.1</code></td><td>Nút nhấn <strong>Stop</strong></td><td>Thường đóng (<strong>NC</strong>)</td></tr>
            <tr><td><code>I0.2</code></td><td>Tiếp điểm rơle quá tải <strong>OL</strong></td><td>Thường đóng (<strong>NC</strong>)</td></tr>
            <tr><td><code>Q0.0</code></td><td>Cuộn hút khởi động từ <strong>Motor Starter</strong></td><td>Ngõ ra điều khiển Motor</td></tr>
          </tbody>
        </table>
      </div>
      <p>Yêu cầu: Nhấn <code>Start</code> động cơ chạy và tự giữ; nhấn <code>Stop</code> hoặc xảy ra quá tải (<code>OL</code> tác động) thì động cơ dừng ngay lập tức. Giải thích rõ vì sao trong LAD lại chọn tiếp điểm thường hở cho <code>I0.1</code> và <code>I0.2</code>.</p>
    `,
    hints: [
      "Khi chưa nhấn Stop và chưa quá tải, nút Stop (NC) và rơle OL (NC) đang đóng mạch → có 24VDC vào chân I0.1 và I0.2 → trạng thái bit trong PLC đang bằng 1.",
      "Để mạch LAD thông khi bình thường và ngắt khi nhấn Stop/OL (bit về 0), ta phải dùng tiếp điểm thường hở -| |- cho I0.1 và I0.2."
    ],
    solutionHtml: `
      <h4>1. Phân tích trạng thái tín hiệu phần cứng</h4>
      <ul>
        <li><code>I0.0 (Start – NO)</code>: chưa nhấn = <code>0</code>, nhấn = <code>1</code> → dùng <code>-| |-</code>.</li>
        <li><code>I0.1 (Stop – NC)</code>: chưa nhấn = <code>1</code> (có điện áp), nhấn = <code>0</code> → dùng <strong><code>-| |-</code></strong> để bình thường dẫn dòng và nhấn sẽ ngắt.</li>
        <li><code>I0.2 (OL – NC)</code>: bình thường = <code>1</code>, quá tải = <code>0</code> → dùng <strong><code>-| |-</code></strong>.</li>
      </ul>
      <h4>2. Chương trình Ladder (LAD) &amp; STL</h4>
      <div class="lad-block">Network 1: Mạch tự giữ động cơ (Start NO, Stop NC, OL NC)
     I0.0        I0.1        I0.2        Q0.0
  ---| |----+----| |---------| |---------( )---
            |
     Q0.0   |
  ---| |----+

--- Mã STL tương đương ---
  O   I 0.0
  O   Q 0.0
  A   I 0.1
  A   I 0.2
  =   Q 0.0</div>
      <p><strong>Lưu ý an toàn (Fail-safe):</strong> Thực tế công nghiệp luôn đấu <code>Stop</code> và <code>OL</code> bằng tiếp điểm phần cứng <strong>NC</strong> để khi đứt dây tín hiệu, ngõ vào mất 24V (về <code>0</code>) thì động cơ tự động dừng an toàn.</p>
    `,
    pitfalls: "Bẫy kinh điển trong đề thi: thấy chữ Stop/OL là vẽ theo thói quen tiếp điểm thường đóng -|/|- mà không đọc kỹ phần cứng là NO hay NC!"
  },
  {
    id: "C2K-1",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "high",
    source: "C2 Karnaugh — Trang 3–4 (Ví dụ 1 & 2)",
    title: "Rút gọn hàm Logic bằng Bìa Karnaugh 2 biến & 3 biến (Nhận diện nhóm thừa)",
    summary: "Lập bìa Karnaugh theo mã Gray từ bảng chân trị, tìm nhóm cuộn tối ưu và loại bỏ nhóm dư thừa.",
    promptHtml: `
      <p><strong>Đề bài (Ví dụ 2 – C2 Karnaugh):</strong> Cho hàm logic 3 biến <code>F(A, B, C)</code> có bảng chân trị sau:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>ABC</th><th>000</th><th>001</th><th>010</th><th>011</th><th>100</th><th>101</th><th>110</th><th>111</th></tr></thead>
          <tbody><tr><td><strong>F</strong></td><td>0</td><td>0</td><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td><td>0</td><td class="cell-hi">1</td><td>0</td></tr></tbody>
        </table>
      </div>
      <ol>
        <li>Viết biểu thức dạng tổng các tích chuẩn (SOP) của <code>F</code>.</li>
        <li>Lập <strong>Bìa Karnaugh 3 biến</strong> (thứ tự mã Gray <code>00, 01, 11, 10</code>), khoanh nhóm và rút gọn về biểu thức <strong>tối ưu nhất</strong>.</li>
        <li>Chỉ rõ vì sao biểu thức <code>F = A'B + AC' + BC'</code> là <em>chưa tối ưu</em>, và vẽ mạch LAD cho biểu thức tối ưu.</li>
      </ol>
    `,
    hints: [
      "4 minterm bằng 1 là: 010 (A'BC'), 011 (A'BC), 100 (AB'C'), 110 (ABC').",
      "Chú ý hàng BC=00 (trên cùng) kề với hàng BC=10 (dưới cùng) theo tính chất cuộn tròn của bìa Karnaugh!",
      "Hai ô 010 và 110 đã được phủ hết bởi hai nhóm thiết yếu A'B và AC', nên nhóm BC' là nhóm thừa."
    ],
    solutionDiagram: "karnaugh3",
    solutionHtml: `
      <h4>1. Biểu thức chưa rút gọn</h4>
      <div class="formula-box">F = A'BC' + A'BC + AB'C' + ABC'</div>
      <h4>2. Khoanh nhóm trên Bìa Karnaugh</h4>
      <ul>
        <li><strong>Nhóm xanh (2 ô: 011 &amp; 010):</strong> Biến <code>C</code> thay đổi (1→0) nên bị loại → còn <strong><code>A'B</code></strong>.</li>
        <li><strong>Nhóm tím cuộn trên–dưới (2 ô: 100 &amp; 110):</strong> Biến <code>B</code> thay đổi (0→1) nên bị loại → còn <strong><code>AC'</code></strong>.</li>
        <li><strong>Nhóm đỏ (2 ô: 010 &amp; 110 → <code>BC'</code>):</strong> Cả 2 ô đều đã nằm trong nhóm xanh và nhóm tím nên <strong>THỪA</strong> → loại bỏ.</li>
      </ul>
      <div class="formula-box">Biểu thức tối ưu:  F = A'B + AC'</div>
      <h4>3. Mạch Ladder (LAD) tương ứng (gán A=I0.0, B=I0.1, C=I0.2, F=Q0.0)</h4>
      <div class="lad-block">Network 1: F = A'B + AC'
     I0.0 (A)   I0.1 (B)          Q0.0 (F)
  ---|/|--------| |---------+-------( )---
                            |
     I0.0 (A)   I0.2 (C)    |
  ---| |--------|/|---------+</div>
    `,
    pitfalls: "Rất dễ quên quy tắc cuộn biên trên–dưới (hàng 00 kề hàng 10) hoặc khoanh dư nhóm phủ trùng toàn bộ ô 1."
  },
  {
    id: "C2K-2",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "high",
    source: "C2 Karnaugh — Trang 5 (Ví dụ 3)",
    title: "Rút gọn hàm Logic bằng Bìa Karnaugh 4 biến (11 ô bằng 1) & vẽ mạch LAD",
    summary: "Khoanh nhóm 8 ô cuộn biên + 2 nhóm 4 ô trên bìa Karnaugh 4 biến (a, b, c, d) để ra biểu thức tối giản nhất.",
    promptHtml: `
      <p><strong>Đề bài (Ví dụ 3 – C2 Karnaugh):</strong> Cho bìa Karnaugh 4 biến <code>F(a, b, c, d)</code> như bảng sau:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>cd \ ab</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
          <tbody>
            <tr><th>00</th><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td></tr>
            <tr><th>01</th><td>0</td><td class="cell-hi">1</td><td>0</td><td>0</td></tr>
            <tr><th>11</th><td>0</td><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td></tr>
            <tr><th>10</th><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td><td class="cell-hi">1</td></tr>
          </tbody>
        </table>
      </div>
      <p>Hãy khoanh nhóm tối ưu, rút gọn hàm <code>F(a, b, c, d)</code> và vẽ mạch LAD thực thi trên PLC (gán <code>a..d = I0.0..I0.3</code>, <code>F = Q0.0</code>).</p>
    `,
    hints: [
      "Luôn tìm nhóm lớn nhất trước (2³ = 8 ô): toàn bộ hàng trên cùng (cd=00) kết hợp cuộn với toàn bộ hàng dưới cùng (cd=10) tạo thành nhóm 8 ô!",
      "Sau khi phủ nhóm 8 ô, còn 3 ô 1 chưa phủ ở giữa: ô (01,01) nằm trên cột ab=01 (ghép cả cột 4 ô); hai ô (11,11) và (10,11) ghép thành hình vuông 2×2 ở góc dưới phải."
    ],
    solutionDiagram: "karnaugh4",
    solutionHtml: `
      <h4>1. Phân tích 3 nhóm khoanh tối ưu</h4>
      <ul>
        <li><strong>Nhóm 1 (8 ô — hàng <code>cd=00</code> cuộn với hàng <code>cd=10</code>):</strong> <code>a, b, c</code> đều đổi trạng thái, chỉ còn <code>d = 0</code> cố định → <strong><code>d'</code></strong> (loại 3 biến).</li>
        <li><strong>Nhóm 2 (4 ô — cả cột <code>ab=01</code>):</strong> <code>c, d</code> đổi trạng thái, chỉ còn <code>a=0, b=1</code> → <strong><code>a'b</code></strong> (loại 2 biến).</li>
        <li><strong>Nhóm 3 (4 ô — khối 2×2 góc dưới phải <code>ab∈{11,10}, cd∈{11,10}</code>):</strong> <code>b, d</code> đổi trạng thái, còn <code>a=1, c=1</code> → <strong><code>ac</code></strong> (loại 2 biến).</li>
      </ul>
      <div class="formula-box">F(a, b, c, d) = d' + a'b + ac</div>
      <h4>2. Mạch Ladder (LAD) tương ứng</h4>
      <div class="lad-block">Network 1: F = d' + a'b + ac
     I0.3 (d)                      Q0.0 (F)
  ---|/|--------------------+--------( )---
                            |
     I0.0 (a)   I0.1 (b)    |
  ---|/|--------| |---------+
                            |
     I0.0 (a)   I0.2 (c)    |
  ---| |--------| |---------+</div>
    `,
    pitfalls: "Nếu tách hàng 00 và hàng 10 thành hai nhóm 4 ô riêng biệt (c'd' + cd') thì sẽ không tối ưu bằng ghép cuộn thành 1 nhóm 8 ô (d')."
  },
  {
    id: "C2L-1",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "high",
    source: "C2 Logic Operations — Trang 5–6 (Exercise & Solution)",
    title: "Lập trình tiếp điểm NO/NC với 3 tổ hợp cảm biến phần cứng S1, S2",
    summary: "Bật đèn Q4.0 khi S1 được tác động và S2 KHÔNG được tác động cho cả 3 trường hợp đấu dây phần cứng (NO/NO, NO/NC, NC/NC).",
    promptHtml: `
      <p><strong>Đề bài (Exercise – C2 Logic trang 5):</strong> <em>"In all three examples the light (<code>Q4.0</code>) should be ON when <code>S1 (I1.0)</code> is activated and <code>S2 (I1.1)</code> is NOT activated!"</em></p>
      <p>Viết chương trình bằng cả <strong>LAD</strong> và <strong>STL</strong> cho 3 cấu hình cảm biến phần cứng sau:</p>
      <ol>
        <li><strong>Trường hợp 1:</strong> S1 là <strong>NO</strong>, S2 là <strong>NO</strong>.</li>
        <li><strong>Trường hợp 2:</strong> S1 là <strong>NO</strong>, S2 là <strong>NC</strong>.</li>
        <li><strong>Trường hợp 3:</strong> S1 là <strong>NC</strong>, S2 là <strong>NC</strong>.</li>
      </ol>
    `,
    hints: [
      "Cảm biến NO: tác động → bit = 1; không tác động → bit = 0.",
      "Cảm biến NC: tác động → bit = 0; không tác động → bit = 1.",
      "Trong LAD: muốn kiểm tra bit = 1 thì dùng -| |- (A); muốn kiểm tra bit = 0 thì dùng -|/|- (AN)."
    ],
    solutionHtml: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Trường hợp</th><th>Điều kiện mong muốn</th><th>Bit cần kiểm tra</th><th>LAD</th><th>STL</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>TH1</strong>: S1=NO, S2=NO</td>
              <td>S1 tác động &amp; S2 không tác động</td>
              <td><code>I1.0 = 1</code> &amp; <code>I1.1 = 0</code></td>
              <td><code>-|I1.0|- -|/I1.1|- (Q4.0)</code></td>
              <td><code>A I1.0 / AN I1.1 / = Q4.0</code></td>
            </tr>
            <tr>
              <td><strong>TH2</strong>: S1=NO, S2=NC</td>
              <td>S1 tác động &amp; S2 không tác động</td>
              <td><code>I1.0 = 1</code> &amp; <code>I1.1 = 1</code></td>
              <td><code>-|I1.0|- -|I1.1|- (Q4.0)</code></td>
              <td><code>A I1.0 / A I1.1 / = Q4.0</code></td>
            </tr>
            <tr>
              <td><strong>TH3</strong>: S1=NC, S2=NC</td>
              <td>S1 tác động &amp; S2 không tác động</td>
              <td><code>I1.0 = 0</code> &amp; <code>I1.1 = 1</code></td>
              <td><code>-|/I1.0|- -|I1.1|- (Q4.0)</code></td>
              <td><code>AN I1.0 / A I1.1 / = Q4.0</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="lad-block">TH1 (NO, NO):   ---|I1.0|---|/I1.1|---(Q4.0)---
TH2 (NO, NC):   ---|I1.0|---|I1.1|----(Q4.0)---
TH3 (NC, NC):   ---|/I1.0|--|I1.1|----(Q4.0)---</div>
    `,
    pitfalls: "Cực kỳ dễ nhầm TH2 & TH3: luôn lập bảng trung gian 'Tác động vật lý → Trạng thái bit (0/1) → Chọn -| |- (nếu cần 1) hay -|/|- (nếu cần 0)'."
  },
  {
    id: "C2L-2",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "high",
    source: "C2 Logic Operations — Trang 13–14, 17",
    title: "Phân biệt Flip-Flop SR vs RS (Siemens), Thứ tự Set/Reset & Sửa lỗi Double Coil (Fault 1)",
    summary: "Hiểu đúng quy ước ưu tiên đặc thù của Siemens (SR = ưu tiên Reset, RS = ưu tiên Set) và cách khắc phục lỗi trùng cuộn dây ngõ ra.",
    promptHtml: `
      <p><strong>Yêu cầu tự luận:</strong></p>
      <ol>
        <li>Lập bảng chân trị so sánh khối <strong><code>SR</code></strong> và khối <strong><code>RS</code></strong> trong PLC Siemens khi cả 2 chân <code>S=1</code> và <code>R=1</code> đồng thời. Viết mã STL tương ứng với biến nhớ <code>M0.0</code>, <code>S=I1.2</code>, <code>R=I1.3</code>, ngõ ra <code>Q9.3</code>.</li>
        <li>Cho 2 Network dùng coil rời: NW1 <code>I0.0 → (S) Q0.0</code>; NW2 <code>I0.1 → (R) Q0.0</code>. Khi <code>I0.0 = 1</code> và <code>I0.1 = 1</code> cùng lúc, <code>Q0.0</code> bằng mấy? Giải thích theo vòng quét.</li>
        <li>Chỉ ra lỗi trong đoạn mạch sau (<strong>Fault 1 – Trang 17</strong>) và vẽ lại mạch đúng:
          <div class="lad-block">NW1: ---|I0.0|---|/I0.1|---(Q0.0)---
NW2: ---(|I0.2| || |Q0.1|)---|/I0.3|---(Q0.1)---
NW3: ---|I0.4|---|/I0.5|---(Q0.0)---</div>
        </li>
      </ol>
    `,
    hints: [
      "Mẹo nhớ Siemens: chữ đứng SAU (hoặc chân nằm DƯỚI) là chân ĐƯỢC ƯU TIÊN! SR → R đứng sau → Ưu tiên Reset (Q=0); RS → S đứng sau → Ưu tiên Set (Q=1).",
      "Với lỗi Double Coil (cùng cuộn -(Q0.0)- ở NW1 và NW3): tách thành 2 bit trung gian M0.0 và M0.1 rồi OR ra Q0.0 ở NW4."
    ],
    solutionHtml: `
      <h4>1. So sánh SR và RS trên Siemens S7-300/TIA Portal</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>S (I1.2)</th><th>R (I1.3)</th><th>SR (Dominant Reset)</th><th>RS (Dominant Set)</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>Giữ nguyên (NO change)</td><td>Giữ nguyên (NO change)</td></tr>
            <tr><td>1</td><td>0</td><td>1</td><td>1</td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>0</td></tr>
            <tr><td><strong>1</strong></td><td><strong>1</strong></td><td class="cell-hi"><strong>0 (Ưu tiên Reset)</strong></td><td class="cell-hi"><strong>1 (Ưu tiên Set)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="lad-block">--- STL khối SR (ưu tiên R) ---     --- STL khối RS (ưu tiên S) ---
  A  I 1.2                            A  I 1.3
  S  M 0.0                            R  M 0.0
  A  I 1.3                            A  I 1.2
  R  M 0.0    (viết sau → thắng)      S  M 0.0    (viết sau → thắng)
  A  M 0.0                            A  M 0.0
  =  Q 9.3                            =  Q 9.3</div>
      <h4>2. Thứ tự quét khi dùng coil (S) và (R)</h4>
      <p>Khi <code>I0.0=1</code> và <code>I0.1=1</code> đồng thời: NW1 đặt <code>Q0.0=1</code> trong PIQ, ngay sau đó NW2 xóa <code>Q0.0=0</code> trong PIQ trước khi kết thúc vòng quét xuất ra ngõ ra vật lý ⇒ <strong><code>Q0.0 = 0</code> (lệnh viết sau ưu tiên)</strong>.</p>
      <h4>3. Sửa lỗi Fault 1 (Double Coil trên Q0.0)</h4>
      <p><strong>Lỗi:</strong> Dùng lặp cuộn gán <code>-(Q0.0)-</code> tại cả NW1 và NW3 làm NW3 luôn ghi đè kết quả của NW1.</p>
      <div class="lad-block">NW1: ---|I0.0|---|/I0.1|---------------(M0.0)---
NW2: ---(|I0.2| || |Q0.1|)---|/I0.3|---(Q0.1)---
NW3: ---|I0.4|---|/I0.5|---------------(M0.1)---
NW4: ---|M0.0|---+---------------------(Q0.0)---
                 |
     ---|M0.1|---+</div>
    `,
    pitfalls: "Cẩn thận: trong PLC Siemens, tên khối SR nghĩa là Reset-dominant (chữ sau ưu tiên), ngược với nhiều sách điện tử số!"
  },
  {
    id: "C2L-3",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "high",
    source: "C2 Logic Operations — Trang 16 (Exercise)",
    title: "Điều khiển 1 nút nhấn 2 tác động (Toggle ON/OFF) bằng phát hiện cạnh lên -|P|-",
    summary: "Bài tập kinh điển dùng 1 nút nhấn I0.0 để bật/tắt luân phiên đèn Q0.0 thông qua tiếp điểm phát hiện cạnh lên và bit trung gian.",
    promptHtml: `
      <p><strong>Đề bài (Exercise – C2 Logic trang 16):</strong> Lập trình điều khiển <strong>1 nút nhấn 2 tác động</strong>:</p>
      <ul>
        <li>Ban đầu đèn <code>%Q0.0 ("OUT_0")</code> tắt.</li>
        <li>Khi tác động nút nhấn <code>%I0.0 ("BUT_0")</code> lần 1 → đèn sáng (dù nhả nút đèn vẫn sáng).</li>
        <li>Khi tác động nút nhấn <code>%I0.0</code> lần tiếp theo → đèn tắt.</li>
        <li>Trạng thái tiếp tục lặp lại luân phiên như trên.</li>
      </ul>
      <p>Vẽ mạch LAD chuẩn (dùng <code>-|P|-</code>, bit nhớ cạnh <code>%M0.0</code>, bit trung gian <code>%M0.1</code>) và giải thích vì sao <strong>không được</strong> đưa trực tiếp <code>(S) Q0.0</code> và <code>(R) Q0.0</code> nối tiếp ngay nhau mà không có <code>M0.1</code>.</p>
    `,
    hints: [
      "Cần tiếp điểm phát hiện cạnh lên -|P|- (bit nhớ M0.0) để mỗi lần nhấn chỉ tạo xung đúng 1 vòng quét.",
      "Dùng bit trung gian M0.1 để Set/Reset trong Network 1 theo trạng thái hiện tại của Q0.0, rồi mới cập nhật Q0.0 ở Network 2."
    ],
    solutionHtml: `
      <h4>1. Mạch Ladder chuẩn (theo slide Trang 16)</h4>
      <div class="lad-block">Network 1: Đảo trạng thái bit trung gian M0.1 tại cạnh lên I0.0
      %I0.0
     "BUT_0"         %Q0.0              %M0.1
   ----|P|-----+-----|/|-----------------(S)---
     %M0.0     |     "OUT_0"           "M_Temp1"
   ("M_Temp0") |
               |     %Q0.0              %M0.1
               +-----| |-----------------(R)---
                     "OUT_0"           "M_Temp1"

Network 2: Xuất trạng thái ra đèn Q0.0
     %M0.1                              %Q0.0
   ----| |-------------------------------( )---
   "M_Temp1"                           "OUT_0"</div>
      <h4>2. Giải thích nguyên lý từng vòng quét</h4>
      <ul>
        <li><strong>Lần nhấn 1 (đang tắt, <code>Q0.0 = 0</code>):</strong> Cạnh lên <code>I0.0</code> xuất xung 1 scan. Nhánh trên <code>|/Q0.0|</code> đúng → <code>Set M0.1 = 1</code>; nhánh dưới <code>|Q0.0|</code> sai nên không Reset. Sang NW2: <code>Q0.0 = M0.1 = 1</code> (đèn sáng).</li>
        <li><strong>Lần nhấn 2 (đang sáng, <code>Q0.0 = 1</code>):</strong> Cạnh lên <code>I0.0</code> xuất xung 1 scan. Nhánh trên <code>|/Q0.0|</code> sai; nhánh dưới <code>|Q0.0|</code> đúng → <code>Reset M0.1 = 0</code>. Sang NW2: <code>Q0.0 = M0.1 = 0</code> (đèn tắt).</li>
      </ul>
      <p><strong>Tại sao phải dùng <code>M0.1</code>?</strong> Nếu nhánh trên Set trực tiếp <code>Q0.0 = 1</code>, thì ngay trong cùng vòng quét đó khi CPU quét xuống nhánh dưới, <code>|Q0.0|</code> lập tức trở thành <code>1</code> và Reset <code>Q0.0</code> về <code>0</code> ngay → đèn không bao giờ bật được!</p>
    `,
    pitfalls: "Quên tách bit trung gian M0.1 hoặc quên khai báo bit nhớ cạnh M0.0 cho tiếp điểm -|P|- là hai lỗi phổ biến nhất."
  },
  {
    id: "C2L-4",
    chapter: "C2",
    chapterTitle: "Bìa Karnaugh & Logic",
    examGroup: 1,
    priority: "normal",
    source: "C2 Logic Operations — Trang 18–20 & C1 Trang 38",
    title: "Lệnh Word Logic (AND/OR/XOR/INV/DECO/ENCO/SEL) & Clock Memory (MB0)",
    summary: "Tính toán kết quả các lệnh thao tác trên Word/DWord và dùng Clock Memory tạo đèn chớp 0.5Hz, 1Hz, 2Hz.",
    promptHtml: `
      <p><strong>Đề bài:</strong></p>
      <ol>
        <li>Tính kết quả đầu ra <code>OUT</code> của các lệnh Word Logic sau (theo số liệu slide C2 trang 18–19):
          <ul>
            <li><code>AND / OR / XOR (WORD)</code> với <code>IN1 = 2#0101_0101_0101_0101</code>, <code>IN2 = 2#0000_0000_0000_1111</code>.</li>
            <li><code>INV (INT)</code> với <code>IN = W#16#000F</code>.</li>
            <li><code>DECO</code> với <code>IN = 3</code> và <code>ENCO</code> với <code>IN = 2#0000_1111_0000_0101_0000_1001_0000_1000</code>.</li>
            <li><code>SEL (WORD)</code> khi <code>G = 1</code>, <code>IN0 = W#16#4C</code>, <code>IN1 = W#16#5E</code>.</li>
          </ul>
        </li>
        <li>Cấu hình <strong>Clock Memory</strong> tại <code>MB0</code>. Hãy nêu đúng địa chỉ bit xung và viết mạch LAD điều khiển 1 đèn <code>Q0.0</code> chớp ở 3 tần số <code>0.5Hz (2s)</code>, <code>1Hz (1s)</code>, <code>2Hz (0.5s)</code> tương ứng khi bật <code>I0.0, I0.1, I0.2</code> (C1 Ví dụ 3).</li>
      </ol>
    `,
    hints: [
      "DECO đặt bit thứ N (đếm từ bit 0) lên 1; ENCO trả về vị trí bit '1' thấp nhất (từ phải sang trái, bắt đầu từ 0).",
      "Bảng Clock Memory MB0: M0.7=0.5Hz (2.0s), M0.5=1Hz (1.0s), M0.3=2Hz (0.5s), M0.0=10Hz (0.1s)."
    ],
    solutionHtml: `
      <h4>1. Kết quả Word Logic Operations</h4>
      <ul>
        <li><code>AND</code>: <code>0000_0000_0000_0101</code> (<code>16#0005</code>)</li>
        <li><code>OR</code>: <code>0101_0101_0101_1111</code> (<code>16#555F</code>)</li>
        <li><code>XOR</code>: <code>0101_0101_0101_1010</code> (<code>16#555A</code>)</li>
        <li><code>INV (bù 1 — đảo từng bit)</code>: <code>W#16#000F</code> → <strong><code>W#16#FFF0</code></strong></li>
        <li><code>DECO (3)</code>: đặt bit số 3 lên 1 → <code>DW#2#...0000_1000</code> (<code>16#0000_0008</code>)</li>
        <li><code>ENCO (...0000_1000)</code>: bit 1 thấp nhất nằm ở vị trí <strong><code>3</code></strong> → <code>OUT = 3</code></li>
        <li><code>SEL (G=1)</code>: chọn <code>IN1</code> → <strong><code>W#16#5E</code></strong> (nếu <code>G=0</code> chọn <code>IN0</code>).</li>
      </ul>
      <h4>2. Ứng dụng Clock Memory (MB0)</h4>
      <p>Các bit cần dùng: <code>0.5Hz = M0.7</code>, <code>1Hz = M0.5</code>, <code>2Hz = M0.3</code> (lưu ý không dùng lại bất kỳ bit nào của <code>MB0</code> cho mục đích khác).</p>
      <div class="lad-block">Network 1: Điều khiển đèn Q0.0 chớp theo 3 tần số chọn
   I0.0 (0.5Hz)    M0.7 (0.5Hz)        Q0.0
  ---| |-------------| |---------+-----( )---
                                 |
   I0.1 (1Hz)      M0.5 (1Hz)    |
  ---| |-------------| |---------+
                                 |
   I0.2 (2Hz)      M0.3 (2Hz)    |
  ---| |-------------| |---------+</div>
    `,
    pitfalls: "Nhầm vị trí bit của Clock Memory (Bit 7 chậm nhất 0.5Hz/2.0s → Bit 0 nhanh nhất 10Hz/0.1s) hoặc nhầm INV (đảo bit bù 1) với NEG (đổi dấu bù 2)."
  },
  {
    id: "C3-1",
    chapter: "C3",
    chapterTitle: "Lệnh so sánh (Comparison)",
    examGroup: 1,
    priority: "normal",
    source: "C3 Comparison Operations — Trang 2–3",
    title: "6 lệnh so sánh (==, <>, >, >=, <, <=) & Phân vùng giá trị theo ngưỡng",
    summary: "Nắm kiểu dữ liệu hỗ trợ của lệnh so sánh trong TIA Portal và ứng dụng chia dải giá trị MW thành nhiều vùng ngõ ra.",
    promptHtml: `
      <p><strong>Đề bài (Chương 3):</strong></p>
      <ol>
        <li>Nêu 6 lệnh so sánh chuẩn trong PLC S7-300/TIA Portal, các kiểu dữ liệu được hỗ trợ và điều kiện để tiếp điểm so sánh đóng (RLO = 1).</li>
        <li>Cho giá trị số nguyên <code>%MW0 ("Level")</code>. Viết mạch LAD sử dụng lệnh so sánh khi có tín hiệu cho phép <code>%I0.0 ("Enable")</code>:
          <ul>
            <li>Bật đèn Thấp <code>%Q0.0</code> nếu <code>Level &lt; 10</code>.</li>
            <li>Bật đèn Trung bình <code>%Q0.1</code> nếu <code>10 &lt;= Level &lt;= 50</code>.</li>
            <li>Bật đèn Cao <code>%Q0.2</code> nếu <code>Level &gt; 50</code>.</li>
            <li>Bật đèn Báo đúng ngưỡng <code>%Q0.3</code> nếu <code>Level == 25</code>.</li>
          </ul>
        </li>
      </ol>
    `,
    hints: [
      "Kiểu dữ liệu hợp lệ cho toán hạng 1 và 2: Int, DInt, Real, Word, DWord, Time (2 toán hạng phải CÙNG kiểu dữ liệu).",
      "Điều kiện kép 10 <= Level <= 50 được mắc nối tiếp 2 tiếp điểm so sánh >= Int và <= Int."
    ],
    solutionHtml: `
      <h4>1. Tập lệnh so sánh &amp; kiểu dữ liệu</h4>
      <ul>
        <li>6 phép so sánh: <code>==</code> (Equal), <code>&lt;&gt;</code> (Not Equal), <code>&gt;</code> (Greater), <code>&gt;=</code> (Greater or Equal), <code>&lt;</code> (Less), <code>&lt;=</code> (Less or Equal).</li>
        <li>Kiểu dữ liệu: <code>Int, DInt, Real, Word, DWord, Time</code>. Vùng nhớ: <code>I, Q, M, D, L, Const</code>. Hai toán hạng phải đồng nhất kiểu dữ liệu.</li>
      </ul>
      <h4>2. Chương trình LAD</h4>
      <div class="lad-block">Network 1: Level &lt; 10
   %I0.0     [%MW0 &lt; 10 (Int)]                %Q0.0
  ---| |----------|  &lt;  |----------------------( )---

Network 2: 10 &lt;= Level &lt;= 50
   %I0.0     [%MW0 &gt;= 10 (Int)]  [%MW0 &lt;= 50 (Int)]   %Q0.1
  ---| |----------| &gt;=  |------------| &lt;=  |-----------( )---

Network 3: Level &gt; 50
   %I0.0     [%MW0 &gt; 50 (Int)]                %Q0.2
  ---| |----------|  &gt;  |----------------------( )---

Network 4: Level == 25
   %I0.0     [%MW0 == 25 (Int)]               %Q0.3
  ---| |----------| ==  |----------------------( )---</div>
    `,
    pitfalls: "Quên chọn đúng kiểu dữ liệu (VD: so sánh biến Real hoặc Time mà lại để mặc định Int) sẽ gây sai kết quả hoàn toàn."
  }
]);
