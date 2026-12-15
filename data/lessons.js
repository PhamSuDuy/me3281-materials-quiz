window.PLC_LESSONS = [
  {
    chapter: "C1",
    shortName: "C1: Tổng quan & Scan",
    title: "Chương 1: Tổng quan PLC S7-300, Vòng quét & Định địa chỉ",
    subtitle: "Slide Bài giảng Chương 1 (TS. Trần Ngọc Huy)",
    summary:
      "Nắm chắc chu kỳ quét (Scan Cycle), cách CPU ánh xạ vùng nhớ Big-Endian, bảng địa chỉ mặc định theo Rack/Slot của S7-300 và quy tắc đấu nối nút nhấn NC ngoài thực tế vào chương trình LAD.",
    blocks: [
      {
        heading: "1. Vòng quét (Scan Cycle) & Mạch tự giữ chuẩn (Start NO / Stop NC / OL NC)",
        bodyHtml: `
          <p>Khi chuyển CPU từ <code>STOP → RUN</code>, hệ điều hành chạy <strong><code>OB100</code> đúng 1 lần duy nhất</strong> để khởi tạo trạng thái ban đầu, sau đó lặp vô tận chu kỳ quét 4 bước: <strong>(1) Đọc ngõ vào vật lý vào bộ đệm PII (<code>I</code>) → (2) Thực thi <code>OB1</code> từ trên xuống dưới, từ trái sang phải → (3) Tự chẩn đoán &amp; truyền thông → (4) Ghi bộ đệm PIQ ra ngõ ra vật lý (<code>Q</code>)</strong>.</p>
          <p><strong>Quy tắc vàng cho nút Stop / Rơ-le nhiệt (OL):</strong> Vì lý do an toàn đứt dây (fail-safe), ngoài tủ điện nút Stop và tiếp điểm rơ-le nhiệt luôn đấu kiểu <strong>thường đóng (NC)</strong>. Do đó lúc bình thường ngõ vào PLC <code>%I0.1 = 1</code>, <code>%I0.2 = 1</code>. Để mạch cho phép chạy khi bình thường và ngắt khi nhấn Stop/đứt dây, trong chương trình LAD ta phải vẽ chúng là tiếp điểm <strong>thường hở <code>-| |-</code></strong>!</p>
        `,
        diagramKey: "c1_scan_latch",
        caption: "Hình 1.1: Chu kỳ quét PLC với OB100 và Network mạch tự giữ an toàn (Start NO, Stop NC, OL NC)."
      },
      {
        heading: "2. Vùng nhớ Big-Endian & Định địa chỉ mặc định S7-300 theo Rack / Slot",
        bodyHtml: `
          <p>PLC Siemens S7-300 lưu trữ theo chuẩn <strong>Big-Endian</strong>: Byte có địa chỉ nhỏ hơn nằm ở <strong>trọng số cao (MSB)</strong>. Ví dụ <code>ID 8</code> chiếm 4 byte liên tiếp <code>IB8, IB9, IB10, IB11</code>, trong đó <code>IB8</code> là byte cao nhất và <code>IB11</code> là byte thấp nhất.</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Vị trí trên Rack 0 (S7-300)</th>
                  <th>Loại module</th>
                  <th>Địa chỉ mặc định (Slot 4 → Slot 11)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Slot 1 / 2 / 3</td>
                  <td>PS (Nguồn) / CPU / IM (Mở rộng Rack)</td>
                  <td>Cố định vị trí (không gán I/O)</td>
                </tr>
                <tr>
                  <td>Slot 4 → Slot 11 (DI / DO)</td>
                  <td>Signal Module số (4 byte / slot)</td>
                  <td><code>Byte = Rack × 32 + (Slot − 4) × 4</code> (VD: Slot 4 = <code>0..3</code>, Slot 5 = <code>4..7</code>)</td>
                </tr>
                <tr>
                  <td>Slot 4 → Slot 11 (AI / AO)</td>
                  <td>Signal Module tương tự (16 byte / slot)</td>
                  <td><code>PIW/PQW = 256 + Rack × 128 + (Slot − 4) × 16</code> (VD: Slot 4 = <code>256..270</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        diagramKey: "c1_big_endian",
        caption: "Hình 1.2: Cách ghép Byte → Word → DWord theo chuẩn Big-Endian để tránh lỗi chồng lấn địa chỉ."
      }
    ],
    keyPoints: [
      "Không bao giờ dùng chồng byte: nếu đã dùng %MW0 (gồm MB0, MB1) thì biến Word tiếp theo phải là %MW2; DWord nhảy bước 4 (%MD0, %MD4, %MD8).",
      "Mạch Sinking / Sourcing: Ngõ vào Sinking (chân COM nối 0V) ghép với cảm biến PNP (Sourcing); ngõ vào Sourcing (COM nối +24V) ghép với cảm biến NPN.",
      "Đầu bài cho nút Stop hoặc OL là NC (thường đóng phần cứng) ⇒ trong LAD luôn vẽ tiếp điểm thường hở -| |-."
    ]
  },

  {
    chapter: "C2",
    shortName: "C2: Bit Logic & K-Map",
    title: "Chương 2: Bit Logic, Flip-Flop SR/RS, Xung cạnh & Bìa Karnaugh",
    subtitle: "Slide Bài giảng Chương 2 (2 phần — TS. Trần Ngọc Huy)",
    summary:
      "Làm chủ thiết kế mạch logic tối giản bằng bìa Karnaugh, phân biệt ưu tiên SR vs RS của Siemens, xử lý lỗi Double Coil, bài toán 1 nút nhấn 2 tác động bằng xung cạnh lên -|P|- và Word Logic.",
    blocks: [
      {
        heading: "1. Flip-Flop SR vs RS (Siemens) & Ví dụ 1 nút nhấn 2 tác động (-|P|-)",
        bodyHtml: `
          <p>Trong TIA Portal / Step 7 của Siemens, <strong>chân nào có số 1 (<code>R1</code> hoặc <code>S1</code> — nằm bên dưới) là chân được ưu tiên</strong> khi cả hai ngõ vào đồng thời bằng 1:</p>
          <ul>
            <li><strong>Khối <code>SR</code> (Ưu tiên Reset — chân <code>R1</code>):</strong> Khi <code>S=1, R1=1 ⇒ Q=0</code>. Luôn dùng cho mạch dừng an toàn (động cơ, máy ép).</li>
            <li><strong>Khối <code>RS</code> (Ưu tiên Set — chân <code>S1</code>):</strong> Khi <code>R=1, S1=1 ⇒ Q=1</code>. Dùng cho báo động bắt buộc chốt tín hiệu.</li>
          </ul>
          <p><strong>Tại sao mạch 1 nút nhấn 2 tác động (Toggle) phải dùng bit trung gian <code>%M0.1</code>?</strong> Nếu dùng trực tiếp <code>(S) %Q0.0</code> ở nhánh trên và <code>(R) %Q0.0</code> ở nhánh dưới trong cùng 1 vòng quét, khi <code>%Q0.0</code> đang tắt, nhánh trên lập tức bật <code>%Q0.0 = 1</code> khiến điều kiện nhánh dưới (<code>-| |- %Q0.0</code>) cũng đúng ngay trong cùng vòng quét đó và Reset ngược lại về 0! Tách ra <code>%M0.1</code> ở NW1 rồi mới xuất ra <code>%Q0.0</code> ở NW2 giúp giữ nguyên giá trị cũ của <code>%Q0.0</code> suốt NW1.</p>
        `,
        diagramKey: "c2_sr_edge",
        caption: "Hình 2.1: Quy tắc ưu tiên chân R1/S1 của khối SR/RS Siemens và Network chuẩn 1 nút nhấn 2 tác động."
      },
      {
        heading: "2. Rút gọn hàm logic bằng Bìa Karnaugh (3 biến & 4 biến) ra LAD",
        bodyHtml: `
          <p>Khi đề cho bảng chân trị hoặc biểu thức chuẩn tắc tuyển (tổng các minterm), ta sắp thứ tự cột/hàng theo <strong>mã Gray (<code>00, 01, 11, 10</code>)</strong> rồi gom nhóm hình chữ nhật có kích thước lũy thừa của 2 (<code>1, 2, 4, 8</code> ô, được phép gấp mép trái–phải, trên–dưới).</p>
          <ul>
            <li><strong>Ví dụ 3 biến (Trang 28):</strong> Bảng chân trị cho <code>m2, m3, m4, m6</code> → gom 2 nhóm 2 ô ra <code>F = A'·B + A·C'</code> (2 nhánh song song, mỗi nhánh 2 tiếp điểm nối tiếp).</li>
            <li><strong>Ví dụ 4 biến (Trang 29):</strong> Gom nhóm 8 ô cột <code>d=0</code> (<code>d'</code>), nhóm 4 ô <code>a'·b</code> và nhóm 4 ô <code>a·c</code> → <code>F = d' + a'·b + a·c</code>.</li>
          </ul>
        `,
        diagramKey: "karnaugh4",
        caption: "Hình 2.2: Minh họa bìa Karnaugh 4 biến (Slide Trang 29) rút gọn tối giản còn 3 nhánh song song."
      },
      {
        heading: "3. Lỗi Double Coil, Word Logic & Byte xung đồng hồ (Clock Memory MB0)",
        bodyHtml: `
          <ul>
            <li><strong>Lỗi Double Coil (Cuộn dây kép):</strong> Nếu cùng một ngõ ra <code>%Q0.0</code> có 2 cuộn dây thường <code>-( )-</code> ở NW1 và NW2, CPU thực thi từ trên xuống dưới nên <strong>NW cuối cùng sẽ ghi đè kết quả</strong> trước khi xuất ra PIQ. Khắc phục: gom chung điều kiện bằng nhánh OR vào 1 cuộn dây duy nhất hoặc dùng cặp <code>(S)</code>/<code>(R)</code>.</li>
            <li><strong>Word Logic hay hỏi:</strong> <code>DECO</code> (bật bit thứ <code>N</code> lên 1, VD <code>IN=3 → 2#0000_1000</code>), <code>ENCO</code> (trả về vị trí bit 1 thấp nhất), <code>SEL</code> (chọn <code>IN0</code> khi <code>G=0</code>, chọn <code>IN1</code> khi <code>G=1</code>), <code>INV</code> (đảo toàn bộ bit).</li>
            <li><strong>Clock Memory (VD cấu hình tại <code>MB0</code>):</strong> <code>M0.7 = 0.5Hz (2s)</code>, <code>M0.6 = 0.625Hz (1.6s)</code>, <code>M0.5 = 1Hz (1s)</code>, <code>M0.4 = 1.25Hz</code>, <code>M0.3 = 2Hz (0.5s)</code>, <code>M0.2 = 2.5Hz</code>, <code>M0.1 = 5Hz</code>, <code>M0.0 = 10Hz (0.1s)</code>.</li>
          </ul>
        `
      }
    ],
    keyPoints: [
      "Mẹo nhớ SR vs RS Siemens: chữ cái viết SAU nằm ở DƯỚI và là chân ƯU TIÊN (SR → R1 ưu tiên Reset; RS → S1 ưu tiên Set).",
      "Mỗi tiếp điểm bắt cạnh -|P|- hoặc -|N|- phải cấp một bit nhớ riêng không dùng chung (VD: M0.0).",
      "Cẩn thận bẫy bảng mã Gray ở bìa Karnaugh: cột thứ 3 là 11, cột thứ 4 là 10 (không phải 10 rồi 11)."
    ]
  },

  {
    chapter: "C3",
    shortName: "C3: Lệnh So sánh",
    title: "Chương 3: Lệnh So sánh (Compare — CMP)",
    subtitle: "Slide Bài giảng Chương 3 (TS. Trần Ngọc Huy)",
    summary:
      "Sử dụng 6 phép so sánh trong TIA Portal để kiểm tra ngưỡng, kết hợp thành vùng giá trị với Timer, Counter và giá trị Analog đã quy đổi.",
    blocks: [
      {
        heading: "1. 6 phép toán CMP & Network kiểm tra khoảng giá trị",
        bodyHtml: `
          <p>Trong ngôn ngữ LAD, lệnh so sánh (<code>CMP</code>) đóng vai trò như một <strong>tiếp điểm thông minh</strong>: nếu điều kiện đúng thì cho dòng năng lượng (RLO = 1) đi qua để kích cuộn dây phía sau.</p>
          <p>Gồm 6 phép: <code>==</code> (bằng), <code>&lt;&gt;</code> (khác), <code>&gt;</code> (lớn hơn), <code>&gt;=</code> (lớn hơn hoặc bằng), <code>&lt;</code> (nhỏ hơn), <code>&lt;=</code> (nhỏ hơn hoặc bằng). Để kiểm tra <code>a &lt;= X &lt;= b</code>, ta <strong>mắc nối tiếp</strong> hai tiếp điểm so sánh <code>X &gt;= a</code> và <code>X &lt;= b</code> trên cùng một nhánh.</p>
        `,
        diagramKey: "c3_compare_net",
        caption: "Hình 3.1: Network kiểm tra dải giá trị 10 <= %MW0 <= 50 (mắc nối tiếp) và kiểm tra bằng == 25."
      }
    ],
    keyPoints: [
      "Hai toán hạng đưa vào cùng một khối CMP bắt buộc phải CÙNG KIỂU DỮ LIỆU (Int với Int, Real với Real, Time với Time).",
      "Muốn so sánh ngoài khoảng (X < 10 HOẶC X > 50) thì mắc SONG SONG (nhánh OR) hai tiếp điểm CMP.",
      "Trong thực tế đề thi, CMP đi liền với: chân CV của Counter SIMATIC (C5), giá trị OUT của SCALE (C6) và Timer.ET trong bài 2 Motor 1 Timer (C8)."
    ]
  },

  {
    chapter: "C4",
    shortName: "C4: Timer & Sao–Δ",
    title: "Chương 4: Bộ định thời Timer (SIMATIC & IEC) & Mạch Sao – Tam giác",
    subtitle: "Slide Bài giảng Chương 4 (TS. Trần Ngọc Huy)",
    summary:
      "Hiểu sâu cấu trúc 16-bit S5TIME (BI vs BCD), vẽ chính xác giản đồ sóng cho đủ 5 SIMATIC Timer và 3 IEC Timer, và lập trình chuẩn mạch Sao–Tam giác có thời gian trễ chống ngắn mạch 40ms.",
    blocks: [
      {
        heading: "1. Định dạng S5TIME (BI vs BCD) & Mạch Sao – Tam giác có trễ 40ms",
        bodyHtml: `
          <p>Timer SIMATIC đếm <strong>lùi</strong> từ giá trị đặt <code>TV</code> kiểu <code>S5TIME</code> (16-bit): <strong>Bit 13..12</strong> là cơ sở thời gian (<code>00 = 10ms</code>, <code>01 = 100ms</code>, <code>10 = 1s</code>, <code>11 = 10s</code>), còn <strong>Bit 11..0</strong> chứa 3 chữ số BCD (<code>000..999</code>).</p>
          <ul>
            <li><strong>Chân <code>BCD</code>:</strong> Xuất giá trị còn lại kèm mã time base ở bit 13..12 (VD còn <code>6s 600ms = 66 × 0,1s</code> → <code>16#1066</code>).</li>
            <li><strong>Chân <code>BI</code>:</strong> Xuất số nguyên nhị phân thuần không kèm time base (<code>66₁₀ = 16#0042</code>).</li>
          </ul>
          <p><strong>Mạch Sao – Tam giác an toàn:</strong> Sau 8s chạy Sao (<code>T1_Done = 1</code>), cắt ngay contactor Sao (<code>%Q0.1</code>) nhưng <strong>chưa đóng Tam giác ngay</strong> mà kích tiếp <code>TON T2 = 40ms</code> để dập hồ quang. Hết 40ms (<code>T2_Done = 1</code>) mới đóng Tam giác (<code>%Q0.2</code>), kèm tiếp điểm khóa chéo NC giữa <code>%Q0.1</code> và <code>%Q0.2</code>.</p>
        `,
        diagramKey: "c4_s5time_star_delta",
        caption: "Hình 4.1: Giải mã 16-bit S5TIME (16#1066 vs 16#0042) và sơ đồ LAD mạch Sao – Tam giác có trễ 40ms."
      },
      {
        heading: "2. Giản đồ thời gian chuẩn của 5 loại SIMATIC Timer",
        bodyHtml: `
          <p>Đây là dạng câu hỏi cực hay ra thi tự luận (cho trước sóng vào <code>S</code>, <code>R</code> và yêu cầu vẽ sóng <code>Q</code>):</p>
          <ul>
            <li><strong><code>S_PULSE (SP)</code>:</strong> Tạo xung dài tối đa <code>TV</code>; nếu <code>S</code> tụt về 0 sớm thì <code>Q</code> tắt ngay theo <code>S</code>.</li>
            <li><strong><code>S_PEXT (SE)</code>:</strong> Tạo xung kéo dài đúng <code>TV</code> kể cả khi <code>S</code> mất sớm; có cạnh lên mới của <code>S</code> khi đang đếm sẽ <strong>nạp lại (re-trigger)</strong> từ đầu.</li>
            <li><strong><code>S_ODT (SD)</code>:</strong> Trễ bật — <code>S</code> phải giữ liên tục đủ <code>TV</code> thì <code>Q</code> mới lên 1; mất <code>S</code> thì <code>Q</code> về 0 ngay.</li>
            <li><strong><code>S_ODTS (SS)</code>:</strong> Trễ bật có nhớ — chỉ cần 1 xung cạnh lên của <code>S</code> là đếm đủ <code>TV</code> rồi bật và <strong>giữ nguyên <code>Q = 1</code></strong> cho tới khi có <code>R = 1</code>.</li>
            <li><strong><code>S_OFFDT (SF)</code>:</strong> Trễ tắt — khi <code>S = 1</code> thì <code>Q = 1</code> ngay lập tức; khi <code>S</code> xuống 0 bắt đầu đếm <code>TV</code> rồi mới tắt <code>Q</code>.</li>
          </ul>
        `,
        diagramKey: "all_simatic_timers",
        caption: "Hình 4.2: Bộ giản đồ thời gian của cả 5 SIMATIC Timer (bạn có thể tương tác thêm ở tab Công cụ & Mô phỏng)."
      },
      {
        heading: "3. So sánh nhanh 3 IEC Timer (TP, TON, TOF)",
        bodyHtml: `
          <p>IEC Timer (<code>TP, TON, TOF, TONR</code>) đếm <strong>tăng</strong> từ <code>0 → PT</code> (kiểu <code>TIME</code>, lên tới <code>24d 20h 31m 23s 647ms</code>) và cần <strong>Instance DB</strong>. Điểm khác biệt dễ nhầm nhất khi đi thi: <strong><code>IEC TP</code> KHÔNG re-trigger</strong> khi có xung <code>IN</code> mới trong lúc đang đếm (ngược lại hoàn toàn với <code>S_PEXT</code> của SIMATIC!).</p>
        `,
        diagramKey: "iec_tp_compare",
        caption: "Hình 4.3: Dạng sóng 3 IEC Timer cơ bản (TP không nạp lại khi đang chạy, TON và TOF)."
      }
    ],
    keyPoints: [
      "Điểm hay mất điểm nhất Chương 4: S_PEXT (SIMATIC) CÓ re-trigger khi gặp cạnh lên mới, còn TP (IEC) KHÔNG re-trigger.",
      "Nhớ kiểm tra kỹ thời gian chết (dead-time 40ms) và tiếp điểm khóa chéo NC giữa Star (%Q0.1) và Delta (%Q0.2).",
      "Đầu ra BI là số nhị phân thuần (đổi sang thập phân đọc trực tiếp), đầu ra BCD chứa thêm 2 bit time base ở bit 13..12."
    ]
  },

  {
    chapter: "C5",
    shortName: "C5: Counter",
    title: "Chương 5: Bộ đếm Counter (SIMATIC vs IEC)",
    subtitle: "Slide Bài giảng Chương 5 (TS. Trần Ngọc Huy)",
    summary:
      "Phân biệt rạch ròi điều kiện bật ngõ ra Q giữa bộ đếm SIMATIC (S_CU, S_CD, S_CUD) và bộ đếm IEC (CTU, CTD, CTUD) để không viết sai mạch đếm sản phẩm.",
    blocks: [
      {
        heading: "1. Bẫy kinh điển: IEC CTU vs SIMATIC S_CU khi đếm đủ 10 sản phẩm",
        bodyHtml: `
          <p>Sự khác biệt cốt tử giữa 2 họ Counter:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tiêu chí</th>
                  <th>SIMATIC (<code>S_CU / S_CD / S_CUD</code>)</th>
                  <th>IEC (<code>CTU / CTD / CTUD</code>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dải giá trị đếm</td>
                  <td><code>0 .. 999</code> (kiểu BCD <code>C#0..C#999</code>)</td>
                  <td><code>0 .. 32767</code> (<code>CTU</code>) hoặc <code>-32768 .. 32767</code> (<code>Int</code>)</td>
                </tr>
                <tr>
                  <td>Điều kiện <code>Q = 1</code></td>
                  <td><strong><code>CV &gt; 0</code></strong> (ngay khi đếm từ 0 lên 1 là <code>Q = 1</code>!)</td>
                  <td><code>CTU</code>: <strong><code>CV &gt;= PV</code></strong> • <code>CTD</code>: <strong><code>CV &lt;= 0</code></strong></td>
                </tr>
                <tr>
                  <td>Chân <code>PV</code> dùng để làm gì?</td>
                  <td>Chỉ nạp vào <code>CV</code> khi có cạnh lên ở chân <code>S</code></td>
                  <td>Là <strong>ngưỡng so sánh trực tiếp</strong> với <code>CV</code> (<code>CTU</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Do đó, nếu đề yêu cầu <em>"Đếm đủ 10 sản phẩm thì bật đèn <code>%Q0.1</code>"</em>: dùng <strong><code>IEC CTU</code></strong> với <code>PV = 10</code> thì nối thẳng <code>Q → %Q0.1</code>; còn nếu buộc phải dùng <strong><code>SIMATIC S_CU</code></strong> thì <strong>không được lấy chân <code>Q</code></strong> mà phải đọc chân <code>CV</code> ra <code>%MW12</code> rồi qua khối so sánh <code>%MW12 &gt;= 10</code>!</p>
        `,
        diagramKey: "c5_counter_compare",
        caption: "Hình 5.1: So sánh trực tiếp Network đếm 10 sản phẩm bằng IEC CTU và SIMATIC S_CU + CMP."
      }
    ],
    keyPoints: [
      "Mọi bộ đếm chỉ tăng/giảm khi có CẠNH LÊN (0 → 1) tại chân CU hoặc CD.",
      "Ưu tiên dùng IEC CTU/CTD/CTUD khi thi tự luận trừ khi đề chỉ định rõ dùng SIMATIC Counter (C0..C255).",
      "Trong bài đếm thùng/bãi giữ xe (tăng khi vào, giảm khi ra): dùng CTUD (hoặc S_CUD), chốt giới hạn đầy bằng Q (QU) và rỗng bằng QD."
    ]
  },

  {
    chapter: "C6",
    shortName: "C6: Analog SCALE",
    title: "Chương 6: Xử lý tín hiệu Analog — SCALE (FC105) & UNSCALE (FC106)",
    subtitle: "Slide Bài giảng Chương 6 (TS. Trần Ngọc Huy)",
    summary:
      "Nắm trọn công thức tuyến tính chuẩn của FC105 / FC106, quy ước dải số nguyên 0..27648 (Unipolar) và -27648..27648 (Bipolar), cơ chế kẹp biên + mã lỗi 16#0008, và ngoại lệ cảm biến nhiệt Pt100.",
    blocks: [
      {
        heading: "1. Chuỗi xử lý Analog chuẩn từ cảm biến (PIW) tới cơ cấu chấp hành (PQW)",
        bodyHtml: `
          <p>Module Analog Input biến đổi tín hiệu dòng/áp (<code>4–20mA</code>, <code>0–10V</code>, <code>±10V</code>) thành số nguyên 16-bit (<code>INT</code>) đọc tại ngoại vi <code>PIW</code> (hoặc <code>%IW...:P</code> trong TIA Portal). Chương trình dùng <strong><code>SCALE (FC105)</code></strong> để đổi về đơn vị vật lý (<code>REAL</code>: bar, °C, m³/h), tính toán điều khiển, rồi dùng <strong><code>UNSCALE (FC106)</code></strong> đổi ngược thành <code>INT</code> xuất ra <code>PQW</code> (<code>%QW...:P</code>).</p>
          <div class="formula-box">
            <strong>SCALE (FC105):</strong> OUT = [(FLOAT(IN) − K1) / (K2 − K1)] × (HI_LIM − LO_LIM) + LO_LIM<br />
            <strong>UNSCALE (FC106):</strong> OUT = ROUND( [(IN − LO_LIM) / (HI_LIM − LO_LIM)] × (K2 − K1) + K1 )
          </div>
          <ul>
            <li><strong><code>BIPOLAR = FALSE (0)</code>:</strong> <code>K1 = 0</code>, <code>K2 = 27648</code> (dải chia <code>27648</code>).</li>
            <li><strong><code>BIPOLAR = TRUE (1)</code>:</strong> <code>K1 = -27648</code>, <code>K2 = 27648</code> (dải chia <code>55296</code>).</li>
            <li><strong>Bẫy lỗi tràn dải:</strong> Nếu <code>IN</code> vượt ngoài <code>[K1, K2]</code> (SCALE) hoặc <code>[LO_LIM, HI_LIM]</code> (UNSCALE) ⇒ khối <strong>kẹp giá trị OUT tại biên tương ứng</strong>, trả về <strong><code>RET_VAL = 16#0008</code></strong> và đặt <strong><code>ENO = 0</code></strong>.</li>
          </ul>
        `,
        diagramKey: "c6_analog_chain",
        caption: "Hình 6.1: Sơ đồ chuỗi xử lý tín hiệu Analog PIW → SCALE (FC105) → %MD4 → UNSCALE (FC106) → PQW."
      }
    ],
    keyPoints: [
      "Ví dụ mẫu Slide rất hay hỏi lại: IN=13824, LO=0, HI=10 ⇒ Unipolar ra OUT = 5.0; Bipolar ra OUT = 7.5; IN=30000 ⇒ kẹp OUT = 10.0, RET_VAL = 16#0008, ENO = 0.",
      "Cảm biến nhiệt RTD (Pt100 chuẩn) trả trực tiếp giá trị nhiệt độ nhân 10 (VD: PIW = 255 ⇒ 25,5 °C), chỉ cần đổi sang REAL rồi chia 10.0 (KHÔNG dùng SCALE 0..27648).",
      "Mẹo tính nhanh: có thể luyện bấm lại các ví dụ ở tab Công cụ & Mô phỏng → Máy tính SCALE/UNSCALE."
    ]
  },

  {
    chapter: "C7",
    shortName: "C7: MOVE, CONV & RTC",
    title: "Chương 7: Di chuyển dữ liệu, Chuyển đổi kiểu, Dịch bit & Thời gian thực",
    subtitle: "Slide Bài giảng Chương 7 (TS. Trần Ngọc Huy)",
    summary:
      "Thành thạo các hàm MOVE / BLKMOV / FILL, bài toán kinh điển ghép Byte BCD sang Word (Task 2), phân biệt dịch phải SHR có dấu vs không dấu, và giải mã cấu trúc 8 byte Date_And_Time.",
    blocks: [
      {
        heading: "1. Task 2 (Đổi 1 byte BCD → INT), Cấu trúc Date_And_Time & Dịch bit SHR",
        bodyHtml: `
          <p><strong>Tại sao Task 2 (Trang 8) không thể đưa thẳng <code>%MB5</code> vào khối <code>CONV (Bcd16 → Int)</code>?</strong> Vì lệnh <code>Bcd16</code> yêu cầu ngõ vào kiểu <strong>16-bit (Word)</strong>. Do CPU theo chuẩn <strong>Big-Endian</strong>, ta phải dựng 1 Word trung gian <code>%MW14</code> (gồm <code>%MB14</code> là byte cao và <code>%MB15</code> là byte thấp):</p>
          <ol>
            <li><code>MOVE</code> giá trị <code>%MB5</code> vào <code>%MB15</code> (byte thấp).</li>
            <li><code>MOVE</code> hằng số <code>0</code> vào <code>%MB14</code> (xóa sạch byte cao tránh rác).</li>
            <li>Gọi <code>CONV (Bcd16 → Int)</code> đọc <code>%MW14</code> và xuất ra <code>%MW24</code>.</li>
          </ol>
          <p><strong>Cấu trúc 8 byte <code>Date_And_Time</code> (<code>LB12..LB19</code> trong OB1):</strong> Toàn bộ lưu theo mã BCD. Đặc biệt chú ý byte cuối <code>LB19</code>: 4 bit cao là chữ số hàng đơn vị của mili-giây, <strong>4 bit thấp là Thứ trong tuần</strong> theo quy ước <strong><code>1 = Chủ nhật, 2 = Thứ 2, ..., 7 = Thứ 7</code></strong>.</p>
          <p><strong>Dịch bit <code>SHR</code> (Trang 23):</strong> Nếu toán hạng là <strong><code>Int</code> (có dấu)</strong> và bit dấu MSB = 1 (số âm), khi dịch phải <code>N</code> bit sẽ <strong>chèn bit <code>1</code> vào bên trái</strong> (mở rộng dấu). Nếu là <strong><code>Word</code> (không dấu)</strong> thì luôn chèn bit <code>0</code>.</p>
        `,
        diagramKey: "c7_conv_dt",
        caption: "Hình 7.1: Lưu đồ Task 2 ghép Byte BCD, bản đồ 8 byte Date_And_Time (LB12..LB19) và ví dụ SHR có dấu."
      },
      {
        heading: "2. Tổng hợp các hàm quan trọng khác trong Chương 7",
        bodyHtml: `
          <ul>
            <li><strong>Làm tròn số thực (REAL → DINT):</strong> <code>ROUND</code> (làm tròn gần nhất, <code>x.5</code> về số chẵn gần nhất theo IEC), <code>TRUNC</code> (cắt phần thập phân hướng về 0), <code>CEIL</code> (làm tròn lên +∞), <code>FLOOR</code> (làm tròn xuống −∞).</li>
            <li><strong>Sao chép &amp; Xóa khối nhớ:</strong> <code>BLKMOV (SFC20)</code> chép cả mảng/vùng nhớ (dùng con trỏ ANY, VD: <code>P#DB1.DBX0.0 BYTE 10</code>); <code>FILL (SFC21)</code> điền đồng loạt 1 giá trị vào cả vùng đích.</li>
            <li><strong>Đọc/ghi thời gian thực:</strong> <code>RD_SYS_T (SFC1)</code> đọc đồng hồ hệ thống; <code>WR_SYS_T (SFC0)</code> ghi giờ mới; <code>T_CONV</code> tách <code>DATE</code>/<code>TOD</code>; <code>T_COMBINE</code> ghép <code>DATE + TOD → DT</code>.</li>
          </ul>
        `
      }
    ],
    keyPoints: [
      "Khi tách/ghép Byte trong Word (%MW14 = %MB14 | %MB15): byte chẵn (14) luôn là byte cao, byte lẻ (15) là byte thấp.",
      "Nhớ quy ước ngày trong tuần của Siemens DT: 1 = Sunday, 2 = Monday, ..., 6 = Friday, 7 = Saturday (dùng trực tiếp trong bài hẹn giờ OB10 Chương 9).",
      "Phân biệt kỹ kiểu Int vs Word trong bài tập tính tay kết quả SHR (Int âm điền 1, Word điền 0)."
    ]
  },

  {
    chapter: "C8",
    shortName: "C8: FC, FB & DB",
    title: "Chương 8: Lập trình có cấu trúc — FC, FB, Instance DB & UDT",
    subtitle: "Slide Bài giảng Chương 8 (TS. Trần Ngọc Huy)",
    summary:
      "Phân biệt chính xác khi nào dùng FC vs FB, thiết kế Interface (Input / Output / InOut / Static / Temp), áp dụng kỹ thuật Multi-instance Timer và làm chủ 2 bài mẫu kinh điển: 2 Motor 1 Timer 16s (FC1) và 3 Motor bảo trì TONR (FB1).",
    blocks: [
      {
        heading: "1. So sánh FC vs FB & Hai mẫu lập trình trọng tâm (FC1 và FB1 Multi-instance)",
        bodyHtml: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Đặc điểm</th>
                  <th>FC (Function)</th>
                  <th>FB (Function Block)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Bộ nhớ riêng (Instance DB)</td>
                  <td><strong>Không có</strong> (chỉ có biến <code>Temp</code>, mất sau mỗi vòng quét)</td>
                  <td><strong>Có Instance DB</strong> (lưu biến <code>Static</code> qua nhiều vòng quét)</td>
                </tr>
                <tr>
                  <td>Gắn chân khi gọi ở OB1</td>
                  <td><strong>Bắt buộc</strong> gán đủ mọi chân Input/Output</td>
                  <td>Có thể bỏ trống (lấy giá trị cũ trong Instance DB)</td>
                </tr>
                <tr>
                  <td>Khi nào dùng?</td>
                  <td>Tính toán thuần (<code>Math 1</code>), so sánh ngưỡng (<code>2 Motor 1 Timer</code>)</td>
                  <td>Cần nhớ trạng thái / chứa Timer, Counter nội bộ (<code>3 Motor TONR</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>Kỹ thuật Multi-instance trong FB1:</strong> Khi khai báo <code>#TimerTONR</code> kiểu <code>TONR</code> nằm trong vùng <code>Static</code> của <code>FB1</code>, mỗi lần gọi <code>FB1</code> trong <code>OB1</code> ta chỉ cần tạo 1 Instance DB riêng (<code>Motor_DB_1, Motor_DB_2, Motor_DB_3</code>) thì mỗi động cơ tự có bộ nhớ tích lũy thời gian chạy độc lập mà không cần tạo hàng chục DB rời cho từng Timer.</p>
        `,
        diagramKey: "c8_fc_fb_arch",
        caption: "Hình 8.1: Kiến trúc mẫu FC1 (2 Motor dùng chung 1 Timer 16s) và FB1 (3 Motor dùng Multi-instance TONR)."
      },
      {
        heading: "2. Giản đồ thời gian bài 2 Motor 1 Timer chu kỳ 16s (Slide C8)",
        bodyHtml: `
          <p>Ở OB1 ta dùng <strong>duy nhất 1 Timer <code>TON</code> đặt <code>PT = T#16s</code></strong> với chân <code>IN</code> mắc nối tiếp tiếp điểm NC <code>Timer.Q</code> để tự động Reset mỗi 16 giây. Sau đó gọi <code>FC1</code> 2 lần với cùng <code>Timer.ET</code> nhưng truyền các mốc <code>ON_1, OFF_1, ON_2, OFF_2</code> khác nhau:</p>
          <ul>
            <li><strong>Motor 1 (<code>%Q0.0</code>):</strong> Chạy từ <code>2s → 4s</code> và <code>8s → 12s</code>.</li>
            <li><strong>Motor 2 (<code>%Q0.1</code>):</strong> Chạy từ <code>1s → 9s</code> và <code>13s → 14s</code>.</li>
          </ul>
        `,
        diagramKey: "motor2Timing",
        caption: "Hình 8.2: Giản đồ thời gian chạy lặp chu kỳ 16s của Motor 1 và Motor 2 dùng chung 1 Timer."
      }
    ],
    keyPoints: [
      "Biến Temp trong FC/FB KHÔNG giữ giá trị giữa các vòng quét — luôn phải ghi giá trị cho Temp trước khi đọc!",
      "Nếu 1 chân vừa cần đọc trạng thái cũ vừa cần ghi lại (VD: mạch tự giữ bên trong FC) thì phải khai báo vào mục InOut (không để ở Output).",
      "Trong TIA Portal, để xem được cột Offset địa chỉ tuyệt đối của DB (VD: DB1.DBW0) phải bỏ chọn thuộc tính Optimized block access."
    ]
  },

  {
    chapter: "C9",
    shortName: "C9: Khối ngắt OB",
    title: "Chương 9: Các khối tổ chức chương trình (Organization Blocks — OB)",
    subtitle: "Slide Bài giảng Chương 9 (TS. Trần Ngọc Huy)",
    summary:
      "Phân loại chức năng các khối OB trên S7-300 (khởi động, vòng lặp chính, ngắt theo lịch, ngắt chu kỳ, ngắt phần cứng, ngắt lỗi) và nắm vững thuật toán hẹn giờ hàng tuần dùng OB10.",
    blocks: [
      {
        heading: "1. Bản đồ các khối OB & Bài tập hẹn giờ chiếu sáng theo tuần bằng OB10",
        bodyHtml: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Số hiệu OB</th>
                  <th>Loại khối</th>
                  <th>Chức năng &amp; Ứng dụng điển hình</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>OB100</code></td>
                  <td>Startup (Warm Restart)</td>
                  <td>Chạy 1 lần khi <code>STOP → RUN</code> để khởi tạo biến/trạng thái ban đầu</td>
                </tr>
                <tr>
                  <td><code>OB1</code></td>
                  <td>Main Program Cycle</td>
                  <td>Chương trình chính chạy lặp liên tục theo vòng quét</td>
                </tr>
                <tr>
                  <td><code>OB10 – OB17</code></td>
                  <td>Time-of-Day Interrupt</td>
                  <td>Ngắt đúng ngày/giờ (dùng <code>SET_TINT, ACT_TINT, CAN_TINT, QRY_TINT</code>)</td>
                </tr>
                <tr>
                  <td><code>OB20 – OB23</code></td>
                  <td>Time-Delay Interrupt</td>
                  <td>Ngắt sau khoảng thời gian trễ đặt trước (<code>SRT_DINT</code>)</td>
                </tr>
                <tr>
                  <td><code>OB30 – OB38</code></td>
                  <td>Cyclic Interrupt</td>
                  <td>Ngắt đều đặn theo chu kỳ cố định (VD <code>OB35 = 100ms</code> cho bộ điều khiển PID)</td>
                </tr>
                <tr>
                  <td><code>OB40 – OB47</code></td>
                  <td>Hardware Interrupt</td>
                  <td>Ngắt tức thời theo cạnh tín hiệu phần cứng / cảm biến tốc độ cao</td>
                </tr>
                <tr>
                  <td><code>OB80..87, OB121, OB122</code></td>
                  <td>Error OBs</td>
                  <td>Ngăn CPU chuyển sang <code>STOP</code> khi xảy ra lỗi quá thời gian quét, mất nguồn, lỗi lập trình/truy cập I/O</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>Thuật toán chuẩn bài đèn 5h sáng Thứ 2 – 9h sáng Thứ 6 (<code>OB10</code>):</strong> Trong <code>OB1</code> khi nhấn Start, đọc giờ hiện tại (<code>RD_SYS_T</code>), tính thời điểm kích tiếp theo rồi gọi <code>SET_TINT</code> + <code>ACT_TINT</code>. Khi đến giờ CPU tự nhảy vào <code>OB10</code>: nếu đang là Thứ 2 (<code>Day=2</code>) thì bật đèn <code>(S) Q0.0</code> và tự hẹn tiếp cho 9h Thứ 6; nếu là Thứ 6 (<code>Day=6</code>) thì tắt đèn <code>(R) Q0.0</code> và hẹn lại cho 5h Thứ 2 tuần sau. Khi nhấn Stop thì gọi <code>CAN_TINT</code> và <code>(R) Q0.0</code>.</p>
        `,
        diagramKey: "c9_ob_map",
        caption: "Hình 9.1: Phân nhóm các khối OB trên S7-300 và chu trình điều khiển đèn hàng tuần bằng OB10."
      }
    ],
    keyPoints: [
      "Lưu ý lỗi in nhỏ trên Slide 3 Chương 9 ghi 'OB30–OB80': thực tế Cyclic Interrupt trên S7-300 là OB30–OB38 (OB35 mặc định 100ms), còn OB80 là Time Error!",
      "Chỉ gọi SET_TINT là chưa đủ — bắt buộc phải gọi thêm ACT_TINT để kích hoạt ngắt OB10.",
      "Nạp các khối lỗi OB80, OB82, OB85, OB86, OB121, OB122 (dù bên trong để trống) giúp CPU giữ trạng thái RUN khi gặp sự cố không nghiêm trọng."
    ]
  },

  {
    chapter: "C10",
    shortName: "C10: GRAFCET & S88",
    title: "Chương 10: Thiết kế điều khiển tuần tự — GRAFCET, State Diagram & ISA-S88",
    subtitle: "Slide Bài giảng Chương 10 (TS. Trần Ngọc Huy)",
    summary:
      "Nắm trọn 3 phương pháp thiết kế hệ thống tuần tự hay ra câu chốt 2 điểm: chuyển GRAFCET sang LAD bằng phương trình bước/chuyển tiếp, phương pháp phương trình trạng thái + De Morgan + Prioritization, và chuẩn ISA-S88.",
    blocks: [
      {
        heading: "1. Ba cấu trúc chuẩn GRAFCET (IEC 848): Tuần tự, Rẽ nhánh OR & Song song AND",
        bodyHtml: `
          <p>Khi vẽ GRAFCET luôn tuân thủ nguyên tắc <strong>xen kẽ Bước (Step — hình vuông, bước đầu vẽ 2 viền) và Chuyển tiếp (Transition — gạch ngang kèm điều kiện)</strong>:</p>
          <ul>
            <li><strong>Cấu trúc tuyến tính:</strong> Thực hiện tuần tự từng bước <code>S0 → S1 → S2</code>.</li>
            <li><strong>Phân nhánh có điều kiện (OR — 1 gạch đơn):</strong> Chỉ 1 nhánh được thực thi tùy điều kiện nào thỏa trước (các điều kiện rẽ nhánh nên loại trừ nhau).</li>
            <li><strong>Phân nhánh đồng thời (AND — 2 gạch song song):</strong> Kích hoạt song song nhiều nhánh và chỉ hợp nhất đi tiếp khi <strong>tất cả các nhánh đã hoàn thành</strong> bước cuối.</li>
          </ul>
        `,
        diagramKey: "grafcetStructures",
        caption: "Hình 10.1: Ba cấu trúc cơ bản trong GRAFCET / SFC (L.O.2.1 — Tuyến tính, Rẽ nhánh OR và Đồng thời AND)."
      },
      {
        heading: "2. Chuyển GRAFCET sang Ladder (Ví dụ Hệ thống chiết rót chai 5 Network)",
        bodyHtml: `
          <p>Công thức tổng quát dịch bất kỳ sơ đồ GRAFCET nào sang LAD không bao giờ nhầm:</p>
          <div class="formula-box">
            <strong>Bit chuyển tiếp T<sub>i→j</sub>:</strong> Step<sub>i</sub> AND Điều_kiện_chuyển<br />
            <strong>Mạch tự giữ của Bước S<sub>k</sub>:</strong> S<sub>k</sub> = (Σ T<sub>vào</sub> + S<sub>k</sub>) · NOT(Σ T<sub>ra</sub>) · NOT(STOP)
          </div>
          <p>Áp dụng cho hệ thống chiết rót chai: <code>M1</code> chạy băng tải chai vào gặp cảm biến <code>LS</code> (chuyển tiếp <code>T1-2</code>) → dừng <code>M1</code>, mở van rót <code>SLN</code> cho tới khi cảm biến đầy <code>PD</code> tác động (chuyển tiếp <code>T2-3</code>) → đóng <code>SLN</code>, bật lại <code>M1</code> đưa chai mới vào. Băng tải ra <code>M2</code> chạy liên tục khi nhấn <code>START</code> tới khi nhấn <code>STOP</code>.</p>
        `,
        diagramKey: "c10_bottle_lad",
        caption: "Hình 10.2: Chuyển đổi 1-1 từ GRAFCET Hệ thống chiết rót chai sang 5 Network LAD hoàn chỉnh."
      },
      {
        heading: "3. Sơ đồ trạng thái (State Diagram), Prioritization & Chuẩn ISA-S88",
        bodyHtml: `
          <p><strong>Phương pháp phương trình trạng thái (Đèn giao thông có nút đi bộ <code>S1, S2</code>):</strong> Viết phương trình dạng <code>State_i = (Điều_kiện_vào + State_i) · NOT(Điều_kiện_ra)</code>, áp dụng định lý <strong>De Morgan</strong> khi cần phủ định tổng và đặt <strong>ưu tiên (Prioritization)</strong> để tránh 2 trạng thái bật cùng lúc.</p>
          <p><strong>Chuẩn điều khiển mẻ ISA-S88:</strong> Chia nhà máy thành 4 cấp vật lý (<code>Process Cell → Unit → Equipment Module → Control Module</code>) và mô hình hóa thiết bị theo các trạng thái chuẩn (<code>IDLE → RUNNING → COMPLETE</code>, kèm nhánh xử lý lỗi <code>HOLDING/HELD</code>, <code>ABORTING/ABORTED</code> — VD: Bồn gia nhiệt bơm đủ <code>50 cm</code>, khuấy &amp; gia nhiệt đến <code>100 °C</code>, sau đó xả cạn).</p>
        `,
        diagramKey: "stateTraffic",
        caption: "Hình 10.3: Sơ đồ chuyển trạng thái đèn giao thông có nút xin qua đường S1, S2 (Chương 10)."
      }
    ],
    keyPoints: [
      "Khi trình bày câu GRAFCET tự luận, luôn viết đủ 4 phần: (1) Bảng địa chỉ I/O, (2) Sơ đồ GRAFCET đánh số bước rõ ràng, (3) Biểu thức chuyển tiếp & phương trình bước, (4) Các Network LAD.",
      "Đừng quên bước khởi tạo ban đầu S0 (kích bằng OB100 hoặc khi tất cả các bước khác bằng 0) để hệ thống tự về trạng thái chờ khi mới bật điện.",
      "Kiểm tra điều kiện dừng khẩn cấp / STOP luôn nằm ở cuối nhánh cắt toàn bộ cuộn dây cơ cấu chấp hành."
    ]
  }
];
