window.PLC_CHEATSHEET = [
  {
    chapter: "C1",
    title: "Vùng nhớ, Kích thước & Địa chỉ mặc định S7-300",
    keywords: "rack slot piw pqw pii piq big endian word dword scan cycle ob100 sinking sourcing led",
    html: `
      <ul>
        <li><strong>Vòng quét (Scan Cycle):</strong> Chạy <code>OB100</code> 1 lần lúc bật nguồn → lặp: Đọc ngõ vào vào <code>PII (I)</code> → Chạy <code>OB1</code> (FC/FB/ngắt) → Chẩn đoán/Truyền thông → Ghi <code>PIQ (Q)</code> ra ngõ ra.</li>
        <li><strong>Địa chỉ mặc định theo Slot (Slot 1=PS, 2=CPU, 3=IM, 4..11=SM):</strong>
          <ul>
            <li><strong>DI/DO (4 byte/slot):</strong> <code>Byte = Rack×32 + (Slot−4)×4</code> (Rack 0 Slot 4: <code>0.0–3.7</code>).</li>
            <li><strong>AI/AO (16 byte/slot):</strong> <code>Byte = 256 + Rack×128 + (Slot−4)×16</code> (Rack 0 Slot 4: <code>256–270</code>).</li>
          </ul>
        </li>
        <li><strong>Big-Endian:</strong> <code>MW10 = MB10 (MSB) | MB11 (LSB)</code>; <code>ID8 = IB8 | IB9 | IB10 | IB11</code>. Luôn chọn bước nhảy 2 cho Word, 4 cho DWord để tránh chồng lấn byte.</li>
        <li><strong>Sinking vs Sourcing:</strong> <code>Sink</code> = nối về cực chung âm <code>COM (−)</code>; <code>Source</code> = nối về cực nguồn dương <code>+24V (+)</code>.</li>
      </ul>
    `
  },
  {
    chapter: "C2",
    title: "Bìa Karnaugh & 18 hệ thức Logic trọng tâm",
    keywords: "karnaugh gray de morgan logic sop toi uu nhom thua",
    html: `
      <ul>
        <li><strong>De Morgan (hay dùng nhất):</strong> <code>NOT(A + B) = A' · B'</code> | <code>NOT(A · B) = A' + B'</code>.</li>
        <li><strong>Hấp thụ:</strong> <code>A + AB = A</code> | <code>A(A + B) = A</code> | <code>AB + AB' = A</code>.</li>
        <li><strong>Quy tắc Bìa Karnaugh (≤ 5 biến):</strong>
          <ul>
            <li>Sắp hàng/cột theo <strong>mã Gray</strong>: <code>00, 01, 11, 10</code> (chỉ đổi 1 bit giữa 2 ô kề nhau; biên trên kề biên dưới, biên trái kề biên phải).</li>
            <li>Khoanh nhóm hình chữ nhật số ô bằng <code>2ⁿ</code> (8, 4, 2, 1) lớn nhất có thể → loại được <code>n</code> biến đổi dấu.</li>
            <li>Kiểm tra loại bỏ <strong>nhóm thừa</strong> (nhóm mà mọi ô 1 đều đã bị các nhóm khác phủ kín).</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    chapter: "C2",
    title: "Tiếp điểm NO/NC, SR vs RS, Cạnh -|P|- & Clock Memory",
    keywords: "no nc sr rs dominant set reset edge p_trig n_trig double coil clock memory mb0 word logic deco enco sel",
    html: `
      <ul>
        <li><strong>Quy tắc tiếp điểm cho cảm biến phần cứng:</strong>
          <ul>
            <li>Muốn kiểm tra bit = <code>1</code> → dùng <code>-| |-</code> (<code>A</code>). Muốn kiểm tra bit = <code>0</code> → dùng <code>-|/|-</code> (<code>AN</code>).</li>
            <li>Nút <code>Stop (NC)</code> / <code>OL (NC)</code> ngoài phần cứng bình thường đang bằng <code>1</code> → trong LAD phải vẽ <strong><code>-| |-</code></strong>!</li>
          </ul>
        </li>
        <li><strong>Siemens Flip-Flop (chữ sau ưu tiên):</strong> <code>SR</code> = <strong>Ưu tiên Reset</strong> (<code>1,1 → 0</code>); <code>RS</code> = <strong>Ưu tiên Set</strong> (<code>1,1 → 1</code>). Với coil rời <code>(S)/(R)</code>, Network viết sau ưu tiên.</li>
        <li><strong>Double Coil (Fault 1):</strong> Không dùng trùng <code>-(Q0.0)-</code> ở nhiều Network → tách ra <code>M0.0, M0.1</code> rồi <code>OR</code> ra <code>Q0.0</code>.</li>
        <li><strong>Clock Memory (VD <code>MB0</code>):</strong> <code>M0.7=0.5Hz (2s)</code> | <code>M0.6=0.625Hz (1.6s)</code> | <code>M0.5=1Hz (1s)</code> | <code>M0.4=1.25Hz (0.8s)</code> | <code>M0.3=2Hz (0.5s)</code> | <code>M0.2=2.5Hz (0.4s)</code> | <code>M0.1=5Hz (0.2s)</code> | <code>M0.0=10Hz (0.1s)</code>.</li>
      </ul>
    `
  },
  {
    chapter: "C3",
    title: "6 lệnh so sánh (Comparison Operations)",
    keywords: "cmp equal not equal greater less int dint real time",
    html: `
      <ul>
        <li>6 phép toán: <code>==</code>, <code>&lt;&gt;</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>.</li>
        <li>Kiểu dữ liệu hỗ trợ: <code>Int, DInt, Real, Word, DWord, Time</code> (2 toán hạng bắt buộc cùng kiểu).</li>
        <li>Vùng nhớ: <code>I, Q, M, D, L, Const</code>. Thường kết hợp với <code>Timer.ET</code> hoặc <code>Counter.CV</code> để phân vùng tác động.</li>
      </ul>
    `
  },
  {
    chapter: "C4",
    title: "5 SIMATIC Timer (S5TIME) & 3 IEC Timer (TIME)",
    keywords: "s5time bcd bi s_pulse s_pext s_odt s_odts s_offdt sp se sd ss sf tp ton tof time base",
    html: `
      <ul>
        <li><strong>S5TIME (16-bit):</strong> <code>Bit 13..12</code> = Time base (<code>00=10ms, 01=100ms, 10=1s, 11=10s</code>); <code>Bit 11..0</code> = 3 chữ số BCD (<code>0..999</code>, max <code>2h46m30s</code>). VD: <code>S5T#10s = W#16#1100 = W#16#2010 = W#16#3001</code>.</li>
        <li><strong>BI vs BCD:</strong> <code>BI</code> = số bước còn lại dạng nhị phân thuần (bỏ time base); <code>BCD</code> = kèm mã time base ở 4 bit cao nhất.</li>
        <li><strong>Nhớ nhanh 5 SIMATIC Timer (đếm lùi, R=1 luôn cắt Q=0):</strong>
          <ul>
            <li><code>S_PULSE (SP)</code>: Xung độ rộng max TV, tắt ngay nếu S=0 sớm.</li>
            <li><code>S_PEXT (SE)</code>: Xung đủ TV dù S tắt sớm; <strong>có re-trigger</strong> khi gặp cạnh lên S mới.</li>
            <li><code>S_ODT (SD)</code>: Trễ đóng, S phải giữ 1 đủ TV → Q=1; S=0 → Q=0.</li>
            <li><code>S_ODTS (SS)</code>: Trễ đóng có nhớ, chỉ cần cạnh lên S → sau TV Q=1 và <strong>tự giữ đến khi R=1</strong>.</li>
            <li><code>S_OFFDT (SF)</code>: S=1 → Q=1 ngay; S=0 → giữ thêm đúng TV mới tắt.</li>
          </ul>
        </li>
        <li><strong>3 IEC Timer (<code>TIME</code> 32-bit, đếm tiến <code>ET: 0→PT</code>, dùng Instance DB):</strong> <code>TP</code> (xung cố định, <strong>KHÔNG re-trigger</strong>), <code>TON</code> (trễ đóng), <code>TOF</code> (trễ ngắt).</li>
      </ul>
    `
  },
  {
    chapter: "C5",
    title: "SIMATIC Counter vs IEC Counter",
    keywords: "s_cu s_cd s_cud ctu ctd ctud pv cv qu qd ld",
    html: `
      <ul>
        <li><strong>SIMATIC (<code>S_CU, S_CD, S_CUD</code>):</strong> Dải <code>0..999</code> (BCD); <code>S=1 → CV=PV</code>; <code>R=1 → CV=0, Q=0</code>; <strong>Bẫy: <code>CV &gt; 0 → Q=1</code>, <code>CV = 0 → Q=0</code></strong> (Q không so với PV!).</li>
        <li><strong>IEC <code>CTU</code>:</strong> Dải <code>0..32767</code>; <code>R=1 → CV=0</code>; <strong><code>CV &gt;= PV → Q=1</code></strong>.</li>
        <li><strong>IEC <code>CTD</code>:</strong> Dải <code>-32768..32767</code>; <code>LD=1 → CV=PV</code>; <strong><code>CV &lt;= 0 → Q=1</code></strong>.</li>
        <li><strong>IEC <code>CTUD</code>:</strong> Gộp cả <code>QU (CV &gt;= PV)</code> và <code>QD (CV &lt;= 0)</code>.</li>
      </ul>
    `
  },
  {
    chapter: "C6",
    title: "Analog 0–27648, SCALE (FC105) & UNSCALE (FC106)",
    keywords: "analog piw pqw 27648 scale unscale fc105 fc106 bipolar unipolar 16#0008 pt100 4-20ma",
    html: `
      <div class="formula-box">SCALE   (INT→REAL): OUT = [(FLOAT(IN) − K1)/(K2 − K1)] × (HI − LO) + LO
UNSCALE (REAL→INT): OUT = [(IN − LO)/(HI − LO)] × (K2 − K1) + K1
• BIPOLAR = 0: K1 = 0, K2 = 27648   |   BIPOLAR = 1: K1 = −27648, K2 = 27648</div>
      <ul>
        <li><strong>Lỗi vượt dải:</strong> Khi <code>IN</code> vượt giới hạn trên/dưới → kẹp tại biên, <strong><code>RET_VAL = 16#0008</code></strong>, <strong><code>ENO = 0</code></strong>.</li>
        <li><strong>Dải số chuẩn:</strong> <code>0..10V</code> / <code>4..20mA</code> → <code>0..27648</code> (nửa dải = <code>13824</code>, 75% = <code>20736</code>); <code>±10V</code> → <code>-27648..+27648</code>; <strong><code>Pt100</code></strong> → đọc trực tiếp <strong>Nhiệt độ × 10</strong> (<code>-2000..+8500</code> cho <code>-200..+850°C</code>).</li>
      </ul>
    `
  },
  {
    chapter: "C7",
    title: "Chuyển đổi kiểu, Dịch bit & Date_And_Time (LB12..LB19)",
    keywords: "blkmov fill conv bcd round ceil floor trunc shr shl ror rol rd_sys_t wr_sys_t t_conv t_combine lb12",
    html: `
      <ul>
        <li><strong>Chuyển đổi S7-300:</strong> <code>BCD16 → INT → DINT → REAL</code> (không có INT → REAL trực tiếp). Đổi 1 byte BCD <code>MB5</code> → <code>INT</code>: chép <code>MB5 → MB15</code>, <code>0 → MB14</code> rồi <code>CONV MW14</code>.</li>
        <li><strong>Làm tròn <code>REAL → DINT</code>:</strong> <code>ROUND</code> (gần nhất), <code>CEIL</code> (lên), <code>FLOOR</code> (xuống), <code>TRUNC</code> (cắt phần lẻ về 0).</li>
        <li><strong>Dịch phải <code>SHR</code>:</strong> Kiểu <code>Word/DWord</code> điền <code>0</code>; kiểu <code>Int/DInt</code> (có dấu) giữ nguyên <strong>bit dấu</strong> (sign extension).</li>
        <li><strong><code>Date_And_Time</code> (8 byte BCD tại <code>LB12..LB19</code>):</strong> <code>LB12=Năm, LB13=Tháng, LB14=Ngày, LB15=Giờ, LB16=Phút, LB17=Giây, LB18=ms(100,10), LB19=(ms 1 | Thứ 1..7)</code> với <code>1 = Chủ nhật .. 7 = Thứ Bảy</code>.</li>
      </ul>
    `
  },
  {
    chapter: "C8 & C9",
    title: "Lập trình cấu trúc (FC/FB/DB/UDT) & Bảng khối OB",
    keywords: "fc fb instance db global db udt optimized block access ob1 ob10 ob20 ob35 ob40 ob80 ob82 ob86 ob100 ob121 ob122",
    html: `
      <ul>
        <li><strong>FC vs FB:</strong> <code>FC</code> không có Instance DB, chỉ có <code>Temp</code>, bắt buộc nối đủ chân. <code>FB</code> có Instance DB &amp; biến <code>Static</code> (giữ trạng thái giữa các vòng quét, hỗ trợ Multi-instance Timer/Counter).</li>
        <li><strong>Hiện Offset trong DB (TIA Portal):</strong> Properties → Attributes → bỏ chọn <strong>Optimized block access</strong> → Compile. Địa chỉ: <code>DB1.DBX0.1, DB1.DBB1, DB1.DBW2, DB1.DBD4</code>.</li>
        <li><strong>Các khối OB chính:</strong> <code>OB1</code> (Main) | <code>OB10–17</code> (Ngắt thời gian thực: <code>SET_TINT, ACT_TINT, CAN_TINT</code>) | <code>OB20–23</code> (Ngắt trễ) | <code>OB30–38</code> (Ngắt chu kỳ, VD <code>OB35</code>) | <code>OB40–47</code> (Ngắt phần cứng) | <code>OB100</code> (First Scan) | <code>OB80/82/86/121/122</code> (Xử lý lỗi).</li>
      </ul>
    `
  },
  {
    chapter: "C10",
    title: "Phương pháp tuần tự: GRAFCET, State Equations & ISA-S88",
    keywords: "grafcet sfc state diagram equations de morgan prioritization isa s88 idle running held complete",
    html: `
      <ul>
        <li><strong>Chọn phương pháp:</strong> Nhỏ/rõ → <em>Sequence Bits</em>; có vài nhánh → <em>Flow Chart</em>; lớn 1 tiến trình → <em>State Diagram</em>; lớn nhiều tiến trình → <em>SFC/GRAFCET</em> hoặc <em>Petri Net</em>.</li>
        <li><strong>GRAFCET (IEC 848):</strong> Sơ đồ kín. Bước sau bật khi <code>(Bước trước = 1) AND (Chuyển tiếp = 1)</code> và tự cắt bước trước. Rẽ <strong>OR</strong> = gạch đơn; Rẽ <strong>AND</strong> (đồng thời) = gạch đôi.</li>
        <li><strong>Phương trình trạng thái tổng quát:</strong>
          <div class="formula-box">STATE_i = (STATE_i + ∑ T_{j,i}·STATE_j) · ∏ NOT(T_{i,k}·STATE_i) [+ FS]</div>
          Dùng <strong>De Morgan</strong> biến phần <code>NOT(...)</code> thành tổng song song để vẽ LAD. Nếu 2 nhánh <code>A</code> và <code>C</code> xuất phát cùng trạng thái, ưu tiên <code>A</code> bằng cách thêm <code>· NOT(A)</code> vào điều kiện <code>C</code>.
        </li>
        <li><strong>ISA-S88:</strong> 4 cấp vật lý (<code>Process Cell → Unit → Equipment Module → Control Module</code>); trạng thái chính: <code>IDLE (0) → RUNNING (1) → COMPLETE (6) / STOPPED (5) / ABORTED (4)</code>.</li>
      </ul>
    `
  }
];
