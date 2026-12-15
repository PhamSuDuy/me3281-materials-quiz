window.PLC_PROBLEMS = (window.PLC_PROBLEMS || []).concat([
  {
    id: "C8-1",
    chapter: "C8",
    chapterTitle: "Lập trình có cấu trúc (FC/FB/DB/UDT)",
    examGroup: 4,
    priority: "high",
    source: "C8 Structured Programming — Trang 4–6, 19–24",
    title: "So sánh FC vs FB vs DB/UDT & Viết hàm toán học Math 1 [FC1]",
    summary: "Phân biệt rõ FC (không có DB riêng, bắt buộc nối đủ tham số) vs FB (có Instance DB & biến Static) và hiện thực hóa công thức CV trong FC1.",
    promptHtml: `
      <p><strong>Đề bài (Example 1 FC – C8 Trang 6 &amp; 19):</strong></p>
      <ol>
        <li>Lập bảng so sánh giữa <strong><code>FC (Function)</code></strong> và <strong><code>FB (Function Block)</code></strong> về: bộ nhớ đi kèm (Instance DB), biến lưu trữ (<code>Temp</code> vs <code>Static</code>), yêu cầu kết nối ngõ vào/ra và ứng dụng điển hình.</li>
        <li>Khởi tạo hàm chức năng <strong><code>Math 1 [FC1]</code></strong> thực hiện tính toán biểu thức số thực (<code>Real</code>):
          <div class="formula-box">CV = 4X + 5X²Y + (2Y / 3Z) + 2(X + Z)</div>
          Khai báo đầy đủ bảng biến giao diện (<code>Input, Output, Temp</code>), viết các Network LAD trong <code>FC1</code> và lời gọi trong <code>Main [OB1]</code> với <code>X=%MD2 (1.0), Y=%MD6 (2.0), Z=%MD10 (3.0) → CV=%MD14</code>.
        </li>
      </ol>
    `,
    hints: [
      "FC không có Instance DB nên chỉ có biến Temp (mất giá trị khi thoát khối) và khi gọi trong OB1 bắt buộc phải nối đủ toàn bộ tham số Input/Output.",
      "Trong FC1, tách từng hạng tử thành các phép MUL, DIV, ADD kiểu Real nối tiếp nhau qua biến cục bộ #Temp_1..#Temp_11 (không truy cập trực tiếp M/I/Q bên trong FC)."
    ],
    solutionHtml: `
      <h4>1. So sánh FC và FB</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tiêu chí</th><th>FB (Function Block)</th><th>FC (Function)</th></tr></thead>
          <tbody>
            <tr><td>DB đi kèm</td><td><strong>Có</strong> (Instance DB)</td><td><strong>Không</strong></td></tr>
            <tr><td>Biến nội</td><td>Có cả <strong><code>Static</code></strong> (lưu dài hạn) và <code>Temp</code></td><td>Chỉ có <code>Temp</code> (mất khi thoát khối)</td></tr>
            <tr><td>Kết nối tham số khi gọi</td><td>Không bắt buộc nối đủ chân</td><td><strong>Bắt buộc nối đầy đủ</strong> mọi chân</td></tr>
            <tr><td>Ứng dụng điển hình</td><td>Điều khiển nhiều motor/băng tải giống nhau, PID, Fuzzy, khối có Timer/Counter nội</td><td>Hàm tính toán toán học, quy đổi đơn vị, hàm logic không cần nhớ trạng thái</td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Khai báo giao diện &amp; Mạch LAD trong Math 1 [FC1]</h4>
      <ul>
        <li><strong>Input:</strong> <code>#X, #Y, #Z</code> (<code>Real</code>) | <strong>Output:</strong> <code>#CV</code> (<code>Real</code>) | <strong>Temp:</strong> <code>#Temp_1 .. #Temp_11</code> (<code>Real</code>).</li>
      </ul>
      <div class="lad-block">NW1: MUL (4.0 * #X → #Temp_1) ──ENO──► MUL (5.0 * #X → #Temp_2)
NW2: MUL (#Y * #X → #Temp_3)  ──ENO──► MUL (#Temp_2 * #Temp_3 → #Temp_4)  [= 5X²Y]
NW3: MUL (2.0 * #Y → #Temp_5) ──ENO──► MUL (3.0 * #Z → #Temp_6)
NW4: DIV (#Temp_5 / #Temp_6 → #Temp_7) [= 2Y/3Z] ──► ADD (#X + #Z → #Temp_8)
NW5: MUL (#Temp_8 * 2.0 → #Temp_9)     [= 2(X+Z)]
NW6: ADD (#Temp_1 + #Temp_4 → #Temp_10) ──► ADD (#Temp_7 + #Temp_9 → #Temp_11)
     ──► ADD (#Temp_11 + #Temp_10 → #CV)</div>
      <h4>3. Gọi hàm trong Main [OB1] &amp; Kiểm tra kết quả</h4>
      <div class="lad-block">Main [OB1]:
   %M0.0 ("Start")    +--- "Math 1" [FC1] ---+
  ---| |--------------| EN               ENO |---
        %MD2 (1.0) ---| X                 CV |--- %MD14 (= 22.44444)
        %MD6 (2.0) ---| Y                    |
       %MD10 (3.0) ---| Z                    |</div>
      <p>Kiểm chứng số học: <code>4(1) + 5(1²)(2) + 4/9 + 2(1+3) = 4 + 10 + 0,44444 + 8 = <strong>22,44444</strong></code>.</p>
    `,
    pitfalls: "Trong FC không nên dùng trực tiếp địa chỉ toàn cục (%MD...) mà phải dùng biến cục bộ có dấu # để hàm tái sử dụng được nhiều lần; chú ý số hằng Real phải viết có dấu chấm thập phân (4.0, 5.0)."
  },
  {
    id: "C8-2",
    chapter: "C8",
    chapterTitle: "Lập trình có cấu trúc (FC/FB/DB/UDT)",
    examGroup: 4,
    priority: "high",
    source: "C8 Structured Programming — Trang 7–12 (Example 2 FC)",
    title: "Điều khiển 2 Motor theo giản đồ thời gian chu kỳ 16s chỉ dùng 1 Timer bằng FC",
    summary: "Bài tập cấu trúc cực hay ra thi: dùng 1 Timer TON tự lặp 16s kết hợp hàm con FC1 ('Motor') gọi 2 lần trong OB1.",
    promptHtml: `
      <p><strong>Đề bài (Example 2 FC – C8 Trang 7–12):</strong> Lập trình có cấu trúc (sử dụng <code>FC</code>) điều khiển 2 động cơ hoạt động lặp lại theo chu kỳ <strong><code>16 giây</code></strong>, yêu cầu <strong>chỉ dùng duy nhất 1 Timer</strong>:</p>
      <ul>
        <li>Nhấn <code>Start (%I0.0)</code> hệ thống chạy tuần hoàn (<code>%M0.0 "Running"</code>); nhấn <code>Stop (%I0.1)</code> dừng toàn bộ.</li>
        <li><strong>Motor 1 (<code>%Q0.0</code>):</strong> Bật trong khoảng <code>[2s – 4s]</code> và <code>[8s – 12s]</code>.</li>
        <li><strong>Motor 2 (<code>%Q0.1</code>):</strong> Bật trong khoảng <code>[1s – 9s]</code> và <code>[13s – 14s]</code>.</li>
      </ul>
    `,
    promptDiagram: "motor2Timing",
    hints: [
      "Tạo bộ định thời tự lặp chu kỳ 16s: mắc nối tiếp %M0.0 ('Running') với tiếp điểm thường đóng 'Timer'.Q đưa vào chân IN của khối TON (PT = T#16s).",
      "Cả 2 Motor đều có đúng 2 khoảng thời gian ON trong chu kỳ → thiết kế hàm FC1 ('Motor') có 5 ngõ vào kiểu Time: #Timer, #ON_1, #OFF_1, #ON_2, #OFF_2 và 1 ngõ ra Bool #Motor.",
      "Trong FC1, mắc 2 nhánh OR: (#Timer >= #ON_1 AND #Timer <= #OFF_1) OR (#Timer >= #ON_2 AND #Timer <= #OFF_2)."
    ],
    solutionHtml: `
      <h4>1. Thiết kế hàm con Motor [FC1]</h4>
      <ul>
        <li><strong>Input (Time):</strong> <code>#Timer</code>, <code>#ON_1</code>, <code>#OFF_1</code>, <code>#ON_2</code>, <code>#OFF_2</code> | <strong>Output (Bool):</strong> <code>#Motor</code>.</li>
      </ul>
      <div class="lad-block">FC1 ("Motor") — Network 1:
   [#Timer &gt;= #ON_1]     [#Timer &lt;= #OFF_1]          #Motor
  -------| &gt;= |---------------| &lt;= |---------+--------( )---
         (Time)               (Time)         |
                                             |
   [#Timer &gt;= #ON_2]     [#Timer &lt;= #OFF_2]  |
  -------| &gt;= |---------------| &lt;= |---------+
         (Time)               (Time)</div>
      <h4>2. Chương trình chính Main [OB1]</h4>
      <div class="lad-block">OB1 — Network 1: Tự giữ Running &amp; Timer chu kỳ tự lặp 16s
   %I0.0 (Start)       %I0.1 (Stop)       %M0.0 ("Running")
  ---| |----------+--------|/|-----------------( )---
                  |
   %M0.0          |
  ---| |----------+

   %M0.0 ("Running")   "Timer".Q        +--- TON ("Timer" %DB1) ---+
  ---| |------------------|/|-----------| IN                     Q |---
                               T#16s ---| PT                    ET |---

OB1 — Network 2: Gọi FC1 ("Motor") 2 lần (có thể thêm điều kiện %M0.0 ở chân EN)
   %M0.0      +--- FC1 ("Motor") ---+       +--- FC1 ("Motor") ---+
  ---| |------| EN              ENO |-------| EN              ENO |---
  "Timer".ET -| Timer         Motor |-Q0.0  |"Timer".ET     Motor |-Q0.1
     T#2s ----| ON_1                |       | T#1s  → ON_1        |
     T#4s ----| OFF_1               |       | T#9s  → OFF_1       |
     T#8s ----| ON_2                |       | T#13s → ON_2        |
    T#12s ----| OFF_2               |       | T#14s → OFF_2       |</div>
    `,
    pitfalls: "Quên tiếp điểm thường đóng 'Timer'.Q trước chân IN của TON thì Timer chỉ chạy đúng 1 chu kỳ 16s rồi đứng im không tự lặp! Ngoài ra, nên gắn điều kiện %M0.0 vào chân EN (hoặc AND với #Motor) để khi Stop thì cả 2 Motor tắt hẳn."
  },
  {
    id: "C8-3",
    chapter: "C8",
    chapterTitle: "Lập trình có cấu trúc (FC/FB/DB/UDT)",
    examGroup: 4,
    priority: "normal",
    source: "C8 Structured Programming — Trang 15–16 (Example 1 FB)",
    title: "Tạo khối FB Mode_Selection [FB1] điều khiển ON/OFF & chọn chế độ Auto / Manual",
    summary: "Thiết kế Function Block có Instance DB cho dây chuyền chiết rót: ưu tiên Stop, chuyển chế độ Auto/Manual khi có xung OM_activate.",
    promptHtml: `
      <p><strong>Đề bài (Example 1 FB – C8 Trang 15–16):</strong> Tạo khối <strong><code>Mode_Selection [FB1]</code></strong> (Instance DB: <code>DB1</code>) điều khiển trạng thái chạy/dừng và chọn chế độ cho dây chuyền chiết rót chai:</p>
      <ul>
        <li><code>#Start</code> (In, Bool): Khởi động dây chuyền khi = 1.</li>
        <li><code>#Stop</code> (In, Bool): Dừng dây chuyền khi = 1 (<strong>được ưu tiên</strong>).</li>
        <li><code>#Auto_Man</code> (In, Bool): <code>0 = Manual</code>, <code>1 = Auto</code> (chọn khi dây chuyền đang bật).</li>
        <li><code>#OM_activate</code> (In, Bool): Xung kích hoạt chuyển chế độ hoạt động.</li>
        <li><code>#Plan_on</code> (Out, Bool): Báo dây chuyền đang bật (<code>%Q0.0</code>).</li>
        <li><code>#OM_Man</code> (Out, Bool): Đèn báo chế độ Manual (<code>%Q0.1</code>).</li>
        <li><code>#OM_Auto</code> (Out, Bool): Đèn báo chế độ Auto (<code>%Q0.2</code>).</li>
      </ul>
      <p>Viết mạch LAD bên trong <code>FB1</code> và lời gọi khối <code>Mode_Selection_DB [DB1]</code> trong <code>OB1</code>.</p>
    `,
    hints: [
      "NW1: Mạch tự giữ #Plan_on với #Start và ưu tiên #Stop (đưa NOT #Stop nối tiếp sau nhánh OR tự giữ).",
      "NW2–NW5: Dùng Set/Reset cho #OM_Man và #OM_Auto. Khi #Plan_on = 0 (dây chuyền tắt) hoặc kích hoạt chế độ kia thì phải Reset chế độ đang bật!"
    ],
    solutionHtml: `
      <h4>1. Mạch LAD bên trong Mode_Selection [FB1]</h4>
      <div class="lad-block">NW1: Bật / Tắt dây chuyền (ưu tiên Stop)
    #Start          #Stop            #Plan_on
  ---| |----+--------|/|---------------( )---
            |
   #Plan_on |
  ---| |----+

NW2: Kích hoạt chế độ Manual (#Auto_Man = 0)
   #Plan_on     #Auto_Man    #OM_activate       #OM_Man
  ---| |-----------|/|-----------| |--------------(S)---

NW3: Tắt chế độ Manual (khi tắt hệ thống HOẶC chuyển sang Auto)
   #Plan_on                                     #OM_Man
  ---|/|-------------------------+----------------(R)---
                                 |
   #Auto_Man    #OM_activate     |
  ---| |-----------| |-----------+

NW4: Kích hoạt chế độ Auto (#Auto_Man = 1)
   #Plan_on     #Auto_Man    #OM_activate       #OM_Auto
  ---| |-----------| |-----------| |--------------(S)---

NW5: Tắt chế độ Auto (khi tắt hệ thống HOẶC chuyển sang Manual)
   #Plan_on                                     #OM_Auto
  ---|/|-------------------------+----------------(R)---
                                 |
   #OM_activate   #Auto_Man      |
  ---| |-------------|/|---------+</div>
      <h4>2. Gọi khối trong Main [OB1]</h4>
      <div class="lad-block">         %DB1 ("Mode_Selection_DB")
         +--- Mode_Selection [FB1] ---+
  %I0.0 -| Start              Plan_on |- %Q0.0 ("Plant_on")
  %I0.1 -| Stop                OM_Man |- %Q0.1 ("Man_indicator")
  %I0.2 -| Auto_Man           OM_Auto |- %Q0.2 ("Auto_indicator")
  %I0.3 -| OM_activate                |</div>
    `,
    pitfalls: "Vì biến Output của FB được lưu trong Instance DB nên ta có thể đọc lại trạng thái #Plan_on để tự giữ và làm điều kiện Set/Reset (nếu dùng FC thì đọc lại biến Output sẽ gây cảnh báo/lỗi lưu trạng thái)."
  },
  {
    id: "C8-4",
    chapter: "C8",
    chapterTitle: "Lập trình có cấu trúc (FC/FB/DB/UDT)",
    examGroup: 4,
    priority: "high",
    source: "C8 Structured Programming — Trang 17–18, 25–26",
    title: "Hệ thống 3 động cơ đếm thời gian bảo trì tích lũy (FB + Multi-instance TONR) & Bài tập UDT/DB",
    summary: "Dùng FB1 + TONR quản lý 3 động cơ tự ngắt bảo trì sau 15s, 20s, 30s tích lũy và thiết kế UDT Motor_UDT, Pump cho Plant A/B.",
    promptHtml: `
      <p><strong>Đề bài (Example 2 FB &amp; Bài tập UDT/DB – C8 Trang 17–18, 25–26):</strong></p>
      <ol>
        <li><strong>Phần A (FB + TONR):</strong> Lập trình có cấu trúc điều khiển <strong>3 động cơ</strong>:
          <ul>
            <li>Mỗi động cơ có <code>Start, Stop, Reset</code> riêng và thời gian chạy tối đa tích lũy lần lượt: <strong>Motor 1 = 15s</strong>, <strong>Motor 2 = 20s</strong>, <strong>Motor 3 = 30s</strong>.</li>
            <li>Động cơ có thể chạy/dừng nhiều lần; khi <strong>tổng thời gian chạy tích lũy</strong> đạt ngưỡng tối đa thì tự dừng để bảo trì. Sau khi bảo trì, nhấn <code>Reset</code> để xóa bộ đếm thời gian và cho phép chạy lại.</li>
          </ul>
        </li>
        <li><strong>Phần B (UDT &amp; Data Block):</strong> Định nghĩa kiểu dữ liệu <code>Motor_UDT</code> (<code>Status, Error: Bool; Speed, Temperature: Real</code>) và <code>Pump</code> (<code>Setpoint, Actual: Real; Run, Trip: Bool; Time: Int</code>), tạo <code>DB1</code> cho <code>Plant A</code> (mỗi loại 6 thiết bị <code>0..5</code>) và <code>Plant B</code> (mỗi loại 4 thiết bị <code>0..3</code>), rồi viết lệnh gán <code>Plant A – Motor[4].Speed = 1000.0</code> và <code>Plant B – Pump[2].Setpoint = 50.0</code>.</li>
      </ol>
    `,
    hints: [
      "Để đếm thời gian tích lũy qua nhiều lần bật/tắt, dùng Timer TONR (Time accumulator) khai báo dạng Multi-instance trong vùng Static của FB1!",
      "Trong FB1: NW1 tự giữ #MotorOut có thêm điều kiện khóa NOT #TimerTONR.Q; NW2 đưa #MotorOut vào chân IN, #Reset vào chân R và #MaxTime vào chân PT của #TimerTONR."
    ],
    solutionHtml: `
      <h4>Phần A: Khối Motor [FB1] với Multi-instance TONR</h4>
      <ul>
        <li><strong>Input:</strong> <code>#Start, #Stop, #Reset</code> (Bool), <code>#MaxTime</code> (Time) | <strong>Output:</strong> <code>#MotorOut</code> (Bool) | <strong>Static:</strong> <code>#TimerTONR</code> (kiểu <code>TONR_TIME</code> — Multi-instance).</li>
      </ul>
      <div class="lad-block">FB1 ("Motor") — Network 1: Tự giữ &amp; tự ngắt khi hết thời gian bảo trì
    #Start          #Stop     #TimerTONR.Q        #MotorOut
  ---| |-------+-----|/|----------|/|----------------( )---
               |
   #MotorOut   |
  ---| |-------+

FB1 ("Motor") — Network 2: Bộ định thời tích lũy TONR
   #MotorOut        +--- #TimerTONR (TONR) ---+
  ---| |------------| IN                    Q |---
   #Reset           |                         |
  ---| |------------| R                    ET |---
   #MaxTime --------| PT                      |

Main [OB1]: Gọi FB1 3 lần với 3 Instance DB riêng biệt:
  • Motor_DB_1 (FB1): Start=%I0.0, Stop=%I0.1, Reset=%I0.2, MaxTime=T#15s → %Q0.0
  • Motor_DB_2 (FB1): Start=%I0.3, Stop=%I0.4, Reset=%I0.5, MaxTime=T#20s → %Q0.1
  • Motor_DB_3 (FB1): Start=%I0.6, Stop=%I0.7, Reset=%I1.0, MaxTime=T#30s → %Q0.2</div>
      <h4>Phần B: Cấu trúc UDT &amp; truy cập biến trong DB1</h4>
      <div class="lad-block">UDT "Motor_UDT": { Status: Bool, Error: Bool, Speed: Real, Temperature: Real }
UDT "Pump":      { Setpoint: Real, Actual: Real, Run: Bool, Trip: Bool, Time: Int }

DB1 ("My Data block"):
  - "Plant A" (Struct): Motor: Array[0..5] of "Motor_UDT"; Pump: Array[0..5] of "Pump"
  - "Plant B" (Struct): Motor: Array[0..3] of "Motor_UDT"; Pump: Array[0..3] of "Pump"

Lệnh MOVE cài thông số (Bài tập 3b):
  MOVE (1000.0 ──► "My Data block"."Plant A".Motor[4].Speed)
  MOVE (50.0   ──► "My Data block"."Plant B".Pump[2].Setpoint)</div>
    `,
    pitfalls: "Nhầm TON thành TONR sẽ làm thời gian bị reset về 0 mỗi khi nhấn Stop (không tích lũy được!). Ngoài ra, mỗi lần gọi FB cho 1 động cơ phải gán 1 Instance DB khác nhau (Motor_DB_1, Motor_DB_2, Motor_DB_3)."
  },
  {
    id: "C9-1",
    chapter: "C9",
    chapterTitle: "Khối tổ chức (Organization Blocks)",
    examGroup: 4,
    priority: "high",
    source: "C9 Organization Blocks — Trang 3–5",
    title: "Phân loại các khối OB (S7-300), Ví dụ OB100 & Bài tập bật/tắt đèn lịch tuần bằng OB10",
    summary: "Thuộc bảng các khối OB quan trọng (OB1, OB10–17, OB20–23, OB30–38, OB40–47, OB80–87, OB100, OB121–122) và giải bài toán bật đèn 5h sáng T2 / tắt 9h sáng T6.",
    promptHtml: `
      <p><strong>Đề bài (Chương 9 – Trang 3–5):</strong></p>
      <ol>
        <li>Nêu chức năng của các nhóm khối OB sau trong S7-300: <code>OB1</code>, <code>OB10–OB17</code>, <code>OB20–OB23</code>, <code>OB30–OB38</code>, <code>OB40–OB47</code>, <code>OB100</code>, <code>OB80 / OB82 / OB86 / OB121 / OB122</code>.</li>
        <li><strong>Ví dụ OB100:</strong> Viết chương trình đặt sẵn <code>%Q0.0 = 1</code> ngay khi PLC khởi động (<code>OB100</code>) và cho phép Reset bằng <code>%M0.1</code>, Set lại bằng <code>%M0.2</code> trong <code>OB1</code>.</li>
        <li><strong>Bài tập ứng dụng OB10–OB17 (Trang 5):</strong> Điều khiển hệ thống gồm <strong>1 đèn chiếu sáng</strong> (<code>Q0.0</code>), 2 nút <code>Start, Stop</code> và 1 đèn báo lỗi sao cho đèn <strong>bật vào 5h sáng Thứ 2</strong> và <strong>tắt vào 9h sáng Thứ 6</strong> trên PLC S7-300. Trình bày lưu đồ giải thuật và tập lệnh sử dụng.</li>
      </ol>
    `,
    hints: [
      "Nhớ 4 lệnh ngắt thời gian thực: SET_TINT (cài thời điểm ngắt), ACT_TINT (kích hoạt), CAN_TINT (hủy ngắt), QRY_TINT (kiểm tra trạng thái).",
      "Trong bài toán T2 (5h sáng bật) – T6 (9h sáng tắt): đọc giờ hiện tại (RD_SYS_T + T_CONV lấy thứ 1..7) để tính thời điểm ngắt gần nhất và cài OB10; mỗi khi OB10 kích, bật/tắt đèn rồi cài tiếp lần ngắt kế tiếp (hoặc dùng 2 khối riêng: OB10 đặt định kỳ hàng tuần 5h T2 để Set Q0.0, OB11 đặt hàng tuần 9h T6 để Reset Q0.0!)."
    ],
    solutionHtml: `
      <h4>1. Bảng các khối OB trọng tâm (S7-300)</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Khối OB</th><th>Loại ngắt / Chức năng</th><th>Tập lệnh / Ứng dụng chính</th></tr></thead>
          <tbody>
            <tr><td><code>OB1</code></td><td>Chương trình chính (chạy vòng lặp liên tục)</td><td>Gọi các FC, FB chính</td></tr>
            <tr><td><code>OB10–OB17</code></td><td>Ngắt thời gian thực (Time-of-day)</td><td><code>SET_TINT, ACT_TINT, CAN_TINT, QRY_TINT</code> (bật/tắt theo lịch ngày giờ)</td></tr>
            <tr><td><code>OB20–OB23</code></td><td>Ngắt trì hoãn (Time-delay)</td><td><code>SRT_DINT, CAN_DINT, QRY_DINT</code></td></tr>
            <tr><td><code>OB30–OB38</code></td><td>Ngắt chu kỳ (Cyclic interrupt, hay dùng <code>OB35</code>)</td><td>Lấy mẫu chu kỳ cố định (VD: bộ điều khiển PID mỗi 100ms)</td></tr>
            <tr><td><code>OB40–OB47</code></td><td>Ngắt phần cứng (Hardware interrupt)</td><td>Đáp ứng sự kiện cảm biến/cạnh xung tức thời</td></tr>
            <tr><td><code>OB100</code></td><td>Khởi động hoàn chỉnh (Complete Restart)</td><td>Chạy <strong>1 lần duy nhất</strong> lúc cấp nguồn (First Scan)</td></tr>
            <tr><td><code>OB80, 82, 86</code></td><td>Lỗi bất đồng bộ (Vượt Scan time, Chẩn đoán I/O, Lỗi Rack/DP)</td><td>Chống CPU tự nhảy sang STOP khi gặp lỗi phần cứng</td></tr>
            <tr><td><code>OB121, OB122</code></td><td>Lỗi đồng bộ (Lỗi lập trình / Lỗi truy cập I/O)</td><td><code>MSK_FLT, DMSK_FLT, READ_ERR</code></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Ví dụ OB100 (First Scan)</h4>
      <div class="lad-block">Trong OB100 (chạy 1 lần lúc khởi động):
   %M0.0             %Q0.0
  ---|/|--------------(S)---   (Khởi tạo Q0.0 = 1 ngay khi bật nguồn)

Trong OB1:
   NW1: ---|%M0.1|---(R) %Q0.0
   NW2: ---|%M0.2|---(S) %Q0.0</div>
      <h4>3. Giải thuật Bài tập bật đèn 5h sáng Thứ 2, tắt 9h sáng Thứ 6 (OB10–OB17)</h4>
      <ul>
        <li><strong>Bước 1 — Nhấn <code>Start</code> (trong OB1):</strong>
          <ul>
            <li>Gọi <code>RD_SYS_T</code> đọc thời gian hiện tại của CPU và <code>T_CONV</code> lấy thứ trong tuần (<code>2 = Thứ 2, ..., 6 = Thứ 6</code>).</li>
            <li>So sánh ngày/giờ hiện tại để xác định sự kiện kế tiếp rơi vào <strong>5h00 Thứ 2</strong> hay <strong>9h00 Thứ 6</strong> (nếu đang nằm giữa 5h T2 và 9h T6 thì bật đèn <code>Q0.0</code> ngay và hẹn ngắt lúc 9h T6; ngược lại tắt đèn và hẹn ngắt lúc 5h T2).</li>
            <li>Gọi <code>SET_TINT (OB_NR = 10, SDT = thời điểm hẹn, PERIOD = W#16#0000 hoặc lặp tuần)</code> rồi gọi <code>ACT_TINT (OB_NR = 10)</code> để kích hoạt. Nếu <code>RET_VAL &lt;&gt; 0</code> → bật đèn báo lỗi.</li>
          </ul>
        </li>
        <li><strong>Bước 2 — Khi <code>OB10</code> được CPU gọi đúng giờ:</strong>
          <ul>
            <li>Kiểm tra lại thứ trong tuần (<code>T_CONV</code> từ <code>#OB10_DATE_TIME</code>):
              <ul>
                <li>Nếu là <strong>Thứ 2 (<code>Day == 2</code>)</strong> → <code>(S) Q0.0</code> (bật đèn), sau đó gọi <code>SET_TINT + ACT_TINT</code> cài lịch tiếp theo cho <strong>9h00 Thứ 6</strong>.</li>
                <li>Nếu là <strong>Thứ 6 (<code>Day == 6</code>)</strong> → <code>(R) Q0.0</code> (tắt đèn), sau đó cài lịch tiếp theo cho <strong>5h00 Thứ 2</strong> tuần sau.</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><strong>Bước 3 — Nhấn <code>Stop</code>:</strong> Gọi <code>CAN_TINT (OB_NR = 10)</code> để hủy ngắt và <code>(R) Q0.0</code> tắt đèn.</li>
      </ul>
      <p><em>Ghi chú phương án 2 (rất gọn nếu PLC cho phép dùng 2 OB):</em> Dùng <code>OB10</code> (chu kỳ hàng tuần <code>W#16#1201</code> lúc 5h00 T2) để <code>Set Q0.0</code> và <code>OB11</code> (lúc 9h00 T6) để <code>Reset Q0.0</code>; nhấn Stop gọi <code>CAN_TINT</code> cho cả OB10 và OB11.</p>
    `,
    pitfalls: "Cần nêu đủ cả 3 lệnh quản lý ngắt (SET_TINT, ACT_TINT, CAN_TINT) và lưu ý lỗi gõ trên slide 3 ghi OB30-OB80 (thực tế Cyclic Interrupt là OB30–OB38, còn OB80 là lỗi quá thời gian vòng quét)."
  },
  {
    id: "C10-1",
    chapter: "C10",
    chapterTitle: "Phương pháp lập trình tuần tự (GRAFCET / State / S88)",
    examGroup: 5,
    priority: "high",
    source: "C10 Program Method — Trang 7 (Bài tập L.O.2.1)",
    title: "Bài tập L.O.2.1: Hiện thực hóa 3 cấu trúc GRAFCET (Tuần tự, Rẽ nhánh OR, Đồng thời AND) bằng LAD",
    summary: "Kỹ năng nền tảng bắt buộc của Chương 10: viết đúng mạch Ladder tự giữ/Set-Reset cho 3 cấu trúc điều khiển tuần tự chuẩn IEC 848.",
    promptHtml: `
      <p><strong>Đề bài (Bài tập L.O.2.1 – C10 Trang 7):</strong> Cho biết <code>FS</code> = First Scan (tạo từ <code>OB100</code>), <code>Sx</code> = Bước x (dùng bit nhớ <code>M</code>), <code>Tx</code> = điều kiện chuyển tiếp x. Hiện thực hóa bằng <strong>Ladder (LAD)</strong> cả 3 cấu trúc GRAFCET sau (với bảng ngõ ra: <code>S1→Q0.0, S2→Q0.1, S3→Q0.2, S4→Q0.3</code>):</p>
      <ol>
        <li><strong>a) Điều khiển tuần tự nhánh đơn:</strong> <code>FS → S1 → T1 → S2 → T2 → S3 → T3 → S4 → T4 → quay về S1</code>.</li>
        <li><strong>b) Rẽ nhánh &amp; hợp nhánh lựa chọn (OR — gạch đơn):</strong> Từ <code>S1</code> rẽ 2 nhánh lựa chọn <code>(T21→S21→T22→S22→T23)</code> HOẶC <code>(T31→S31→T32→S32→T33)</code> rồi hợp vào <code>S4 → T4 → S5</code>.</li>
        <li><strong>c) Rẽ nhánh &amp; hợp nhánh đồng thời (AND — gạch đôi):</strong> Từ <code>S1 → T1</code> kích đồng thời 2 nhánh <code>(S21→T22→S22)</code> VÀ <code>(S31→T32→S32)</code>, chỉ khi cả <code>S22</code> VÀ <code>S32</code> đều xong kèm <code>T3</code> mới chuyển sang <code>S4 → T4 → S5</code>.</li>
      </ol>
    `,
    promptDiagram: "grafcetStructures",
    hints: [
      "Nguyên tắc vàng GRAFCET: Bước sau được Set khi (Bước trước = 1 AND Điều kiện chuyển tiếp = 1), đồng thời Reset ngay bước trước!",
      "Ở rẽ nhánh OR: tại S1 nếu T21 kích → Set S21, Reset S1; nếu T31 kích → Set S31, Reset S1 (thêm khóa chéo nếu muốn ưu tiên). Hợp OR vào S4: (S22·T23) OR (S32·T33) → Set S4 và Reset nhánh tương ứng.",
      "Ở rẽ nhánh AND: S1·T1 → Set ĐỒNG THỜI cả S21 và S31, Reset S1. Hợp AND vào S4: S22 AND S32 AND T3 → Set S4, Reset ĐỒNG THỜI cả S22 và S32!"
    ],
    solutionHtml: `
      <h4>a) Tuần tự nhánh đơn (dùng Set/Reset theo từng chuyển tiếp)</h4>
      <div class="lad-block">Khởi tạo (OB100 / FS): ---|FS|---(S) S1
Chuyển T1: ---|S1|---|T1|---+---(S) S2
                            +---(R) S1
Chuyển T2: ---|S2|---|T2|---+---(S) S3
                            +---(R) S2
Chuyển T3: ---|S3|---|T3|---+---(S) S4
                            +---(R) S3
Chuyển T4: ---|S4|---|T4|---+---(S) S1
                            +---(R) S4
Ngõ ra: ---|S1|---(Q0.0) | ---|S2|---(Q0.1) | ---|S3|---(Q0.2) | ---|S4|---(Q0.3)</div>

      <h4>b) Rẽ nhánh &amp; Hợp nhánh lựa chọn (OR)</h4>
      <div class="lad-block">--- Rẽ nhánh OR từ S1 ---
  Nhánh 2 (ưu tiên): ---|S1|---|T21|---+---(S) S21
                                       +---(R) S1
  Nhánh 3:           ---|S1|---|T31|---|/T21|---+---(S) S31
                                                +---(R) S1
  (Bên trong nhánh 2: S21·T22 → S S22, R S21; nhánh 3: S31·T32 → S S32, R S31)

--- Hợp nhánh OR vào S4 ---
  ---|S22|---|T23|---+---(S) S4
                     +---(R) S22
  ---|S32|---|T33|---+---(S) S4
                     +---(R) S32</div>

      <h4>c) Rẽ nhánh &amp; Hợp nhánh đồng thời (AND)</h4>
      <div class="lad-block">--- Rẽ nhánh AND từ S1 qua T1 (kích cả 2 nhánh) ---
  ---|S1|---|T1|---+---(S) S21
                   +---(S) S31
                   +---(R) S1

  (Nhánh trái: S21·T22 → S S22, R S21;  Nhánh phải: S31·T32 → S S32, R S31)

--- Hợp nhánh AND vào S4 qua T3 (chờ CẢ S22 VÀ S32 đều hoàn thành) ---
  ---|S22|---|S32|---|T3|---+---(S) S4
                            +---(R) S22
                            +---(R) S32</div>
    `,
    pitfalls: "Cực dễ sai ở hợp nhánh AND: chỉ kiểm tra S22·T3 mà quên mắc nối tiếp S32, hoặc quên Reset cả hai bước S22 và S32 khi bước sang S4."
  },
  {
    id: "C10-2",
    chapter: "C10",
    chapterTitle: "Phương pháp lập trình tuần tự (GRAFCET / State / S88)",
    examGroup: 5,
    priority: "high",
    source: "C10 Program Method — Trang 9–15 (Bài tập vận dụng 1)",
    title: "Bài tập vận dụng 1 (GRAFCET): Hệ thống chiết rót chai (Bottle-Filling System)",
    summary: "Từ mô tả công nghệ băng tải M1, M2, van Solenoid, LS, PD → vẽ GRAFCET, lập phương trình trạng thái và viết đủ 5 Network LAD.",
    promptHtml: `
      <p><strong>Đề bài (Bài tập vận dụng 1 – C10 Trang 9–15):</strong> Hệ thống chiết rót chai gồm băng tải cấp chai vào <code>M1 (%Q0.0)</code>, băng tải ra <code>M2 (%Q0.1)</code>, van điện từ chiết rót <code>SOLENOID (%Q0.2)</code>, nút <code>START (%I0.0)</code>, <code>STOP (%I0.1)</code>, công tắc hành trình phát hiện chai <code>Limit Switch — LS (%I0.2)</code> và cảm biến quang báo đầy <code>Photoeye Detector — PD (%I0.3)</code>.</p>
      <p><strong>Quy trình hoạt động:</strong></p>
      <ol>
        <li>Nhấn <code>START</code> → bật <code>M1</code> và <code>M2</code> (băng tải ra <code>M2</code> chạy liên tục trong suốt quá trình hoạt động).</li>
        <li>Chai chạm <code>LS</code> → tắt <code>M1</code>, bật van <code>SOLENOID</code> chiết rót.</li>
        <li>Cảm biến quang <code>PD</code> báo chai đầy → tắt <code>SOLENOID</code>, bật lại <code>M1</code> đưa chai mới vào lặp lại chu trình.</li>
        <li>Nhấn <code>STOP</code> bất kỳ lúc nào → tắt toàn bộ hệ thống.</li>
      </ol>
      <p>Hãy: (1) Vẽ sơ đồ <strong>GRAFCET</strong>; (2) Lập <strong>phương trình trạng thái</strong> (với biến trung gian chuyển tiếp <code>T1-2 = %M0.0</code>, <code>T2-3 = %M0.1</code>); (3) Vẽ <strong>mạch LAD đầy đủ 5 Network</strong>.</p>
    `,
    hints: [
      "Tạo 2 điều kiện chuyển tiếp: T1-2 = M1 · LS (đang cấp chai và gặp LS → chuyển sang chiết); T2-3 = SLN · PD (đang chiết và chai đầy → chuyển sang cấp chai mới).",
      "M1 được bật khi START hoặc T2-3 (hoặc tự giữ M1) và ngắt khi T1-2 hoặc STOP. SLN được bật khi T1-2 (hoặc tự giữ SLN) và ngắt khi T2-3 hoặc STOP."
    ],
    solutionDiagram: "grafcetBottle",
    solutionHtml: `
      <h4>1. Phương trình chuyển tiếp &amp; Phương trình trạng thái (Trang 11)</h4>
      <div class="formula-box">T1-2 = M1 · LS        (%M0.0 = %Q0.0 · %I0.2)
T2-3 = SLN · PD       (%M0.1 = %Q0.2 · %I0.3)

M1  = (START + T2-3 + M1) · NOT(T1-2) · NOT(STOP)
M2  = (START + M2) · NOT(STOP)
SLN = (T1-2 + SLN) · NOT(T2-3) · NOT(STOP)</div>
      <h4>2. Chương trình Ladder đầy đủ 5 Network (Trang 13–15)</h4>
      <div class="lad-block">NW1: Chuyển tiếp T1-2
   %Q0.0 ("M1")      %I0.2 ("LS")                       %M0.0 ("T1-2")
  ---| |-----------------| |--------------------------------( )---

NW2: Chuyển tiếp T2-3
   %Q0.2 ("SLN")     %I0.3 ("PD")                       %M0.1 ("T2-3")
  ---| |-----------------| |--------------------------------( )---

NW3: Điều khiển ĐỘNG CƠ 1 (%Q0.0)
   %I0.0 ("START")         %M0.0 ("T1-2")  %I0.1 ("STOP")  %Q0.0 ("M1")
  ---| |--------+---------------|/|-------------|/|-----------( )---
   %M0.1 (T2-3) |
  ---| |--------+
   %Q0.0 ("M1") |
  ---| |--------+

NW4: Điều khiển ĐỘNG CƠ 2 (%Q0.1 — chạy liên tục cho đến khi STOP)
   %I0.0 ("START")                        %I0.1 ("STOP")   %Q0.1 ("M2")
  ---| |--------+-------------------------------|/|-----------( )---
   %Q0.1 ("M2") |
  ---| |--------+

NW5: Điều khiển van SOLENOID (%Q0.2)
   %M0.0 (T1-2)            %M0.1 ("T2-3")  %I0.1 ("STOP")  %Q0.2 ("SLN")
  ---| |--------+---------------|/|-------------|/|-----------( )---
   %Q0.2 ("SLN")|
  ---| |--------+</div>
    `,
    pitfalls: "Cần chú ý trình tự NW1, NW2 đặt TRƯỚC NW3, NW5 để các bit chuyển tiếp T1-2 và T2-3 có giá trị chính xác trong cùng vòng quét."
  },
  {
    id: "C10-3",
    chapter: "C10",
    chapterTitle: "Phương pháp lập trình tuần tự (GRAFCET / State / S88)",
    examGroup: 5,
    priority: "high",
    source: "C10 Program Method — Trang 16–20 (Bài tập vận dụng 2)",
    title: "Bài tập vận dụng 2 (GRAFCET 10 bước): Hệ thống Kẹp và Khoan phôi (4 Xi lanh + Khoan)",
    summary: "Bài tự luận lớn chuẩn đề thi: lập GRAFCET 10 trạng thái S0..S9, 10 phương trình trạng thái và 5 phương trình ngõ ra XLA, XLD, XLB, XLK, KHOAN.",
    promptHtml: `
      <p><strong>Đề bài (Bài tập vận dụng 2 – C10 Trang 16–20):</strong> Hệ thống kẹp &amp; khoan phôi gồm 4 xi lanh (van đơn) và 1 động cơ khoan:</p>
      <ul>
        <li><code>XLA</code> (Xylanh A kẹp phôi đầu A — CB: <code>CKA</code> lùi/A−, <code>KA</code> kẹp/A+).</li>
        <li><code>XLD</code> (Xylanh đẩy cụm A sang B — CB: <code>DA</code> đầu A, <code>DB</code> đầu B).</li>
        <li><code>XLB</code> (Xylanh B kẹp phôi đầu B — CB: <code>CKB</code> lùi/B−, <code>KB</code> kẹp/B+).</li>
        <li><code>XLK</code> (Xylanh đẩy khoan xuống — CB: <code>TK</code> ở trên/K−, <code>DK</code> ở dưới/K+) và <code>KHOAN</code> (động cơ khoan).</li>
      </ul>
      <p><strong>Chu trình (nhấn <code>START</code> khi đầu khoan ở trên <code>TK</code>, A mở <code>CKA</code>, đang ở đầu A <code>DA</code>):</strong></p>
      <p><code>S1 (A+)</code> Kẹp A (đến <code>KA</code>) → <code>S2 (D+)</code> Đẩy sang B (đến <code>DB·CKB</code>) → <code>S3 (B+)</code> Kẹp B (đến <code>KB</code>) → <code>S4 (K+)</code> Đẩy khoan xuống &amp; bật khoan (đến <code>DK</code>) → <code>S5</code> Khoan <strong>3s</strong> → <code>S6 (K−)</code> Kéo khoan lên (đến <code>TK</code>, vẫn bật khoan khi rút mũi) → <code>S7 (B−)</code> Nhả B (chờ <strong>3s</strong>) → <code>S8 (D−)</code> Lùi về A (chờ <strong>3s</strong>) → <code>S9 (A−)</code> Nhả A (chờ <strong>3s</strong>) → về <code>S0</code>. Nhấn <code>STOP</code> dừng khẩn cấp.</p>
      <p>Hãy viết <strong>10 phương trình trạng thái (S0..S9)</strong> và <strong>5 phương trình tổ hợp ngõ ra</strong> (<code>XLA, XLD, XLB, XLK, KHOAN</code>).</p>
    `,
    hints: [
      "Mọi bước tuần tự S_i đều có dạng chuẩn: S_i = (S_{i-1} · T_i + S_i) · NOT(S_{i+1}) · NOT(STOP), riêng S0 có thêm First Scan (FS).",
      "Với ngõ ra: xem mỗi xi lanh đang BẬT ở những bước nào rồi OR lại (hoặc lấy phần bù NOT của các bước nó TẮT để biểu thức ngắn gọn hơn như slide Trang 20!)."
    ],
    solutionHtml: `
      <h4>1. Chuỗi GRAFCET 10 bước (S0 → S9)</h4>
      <div class="lad-block">FS → [S0: Tắt] ──(START·TK·CKA·DA)──► [S1: XLA+] ──(KA)──► [S2: XLD+]
  ──(DB·CKB)──► [S3: XLB+] ──(KB)──► [S4: XLK+ &amp; Khoan] ──(DK)──► [S5: Khoan 3s]
  ──(TON 3s)──► [S6: XLK− &amp; Khoan] ──(TK)──► [S7: XLB−] ──(TON 3s)──►
  [S8: XLD−] ──(TON 3s)──► [S9: XLA−] ──(TON 3s)──► quay về [S0]</div>
      <h4>2. 10 Phương trình trạng thái (Slide Trang 19)</h4>
      <div class="formula-box">S0 = (FS + S9 · TON(3s) + S0) · NOT(S1) · NOT(STOP)
S1 = (S0 · START · TK · CKA · DA + S1) · NOT(S2) · NOT(STOP)
S2 = (S1 · KA + S2) · NOT(S3) · NOT(STOP)
S3 = (S2 · DB · CKB + S3) · NOT(S4) · NOT(STOP)
S4 = (S3 · KB + S4) · NOT(S5) · NOT(STOP)
S5 = (S4 · DK + S5) · NOT(S6) · NOT(STOP)
S6 = (S5 · TON(3s) + S6) · NOT(S7) · NOT(STOP)
S7 = (S6 · TK + S7) · NOT(S8) · NOT(STOP)
S8 = (S7 · TON(3s) + S8) · NOT(S9) · NOT(STOP)
S9 = (S8 · TON(3s) + S9) · NOT(S0) · NOT(STOP)</div>
      <h4>3. 5 Phương trình tổ hợp ngõ ra (Slide Trang 20)</h4>
      <div class="formula-box">XLA   = NOT(S0) · NOT(S9)                  [Bật từ S1 đến S8]
XLD   = NOT(S0) · NOT(S1) · NOT(S8) · NOT(S9)   [Bật từ S2 đến S7]
XLB   = S3 + S4 + S5 + S6                  [Bật từ S3 đến S6]
XLK   = S4 + S5                            [Đẩy khoan xuống &amp; giữ khi khoan]
KHOAN = S4 + S5 + S6                       [Quay mũi khoan cả khi xuống, khoan &amp; rút lên]</div>
    `,
    pitfalls: "Chú ý 2 chi tiết nhỏ trên slide: (1) Mũi KHOAN vẫn quay ở bước S6 lúc rút khoan lên (KHOAN = S4 + S5 + S6) để tránh gãy mũi khoan; (2) XLA và XLD viết theo dạng phủ định (NOT S0·NOT S9) gọn hơn rất nhiều so với OR 8 trạng thái."
  },
  {
    id: "C10-4",
    chapter: "C10",
    chapterTitle: "Phương pháp lập trình tuần tự (GRAFCET / State / S88)",
    examGroup: 5,
    priority: "high",
    source: "C10 Program Method — Trang 21–24",
    title: "Biểu đồ trạng thái (State Equations): Đèn giao thông có nút đi bộ (S1, S2), Ưu tiên & 3 Piston A, B, C",
    summary: "Thuộc công thức tổng quát viết phương trình trạng thái, khai triển De Morgan sang LAD, xử lý ưu tiên chuyển tiếp đồng thời và bài toán 3 piston.",
    promptHtml: `
      <p><strong>Đề bài (C10 Trang 21–24):</strong></p>
      <ol>
        <li>Viết <strong>công thức tổng quát</strong> lập phương trình trạng thái <code>STATE_i</code> từ Biểu đồ trạng thái (State Diagram).</li>
        <li><strong>Đèn giao thông ngã tư có nút người đi bộ (Trang 22–23):</strong>
          <ul>
            <li><code>ST1 (FS)</code>: Xanh Bắc–Nam (<code>L3=1, L4=1</code>) → nhấn nút đi bộ <code>S1</code> (và <code>S2=0</code>) chuyển sang <code>ST2</code>.</li>
            <li><code>ST2</code>: Vàng Bắc–Nam (<code>L2=1, L4=1</code>) → sau <code>TON1 (4s)</code> chuyển sang <code>ST3</code>.</li>
            <li><code>ST3</code>: Xanh Đông–Tây (<code>L1=1, L6=1</code>) → nhấn nút đi bộ <code>S2</code> (và <code>S1=0</code>) chuyển sang <code>ST4</code>.</li>
            <li><code>ST4</code>: Vàng Đông–Tây (<code>L1=1, L5=1</code>) → sau <code>TON2 (4s)</code> quay về <code>ST1</code>.</li>
          </ul>
          Hãy lập 4 phương trình trạng thái <code>ST1..ST4</code> (cả dạng chuẩn và dạng khai triển <strong>De Morgan</strong> sẵn sàng vẽ LAD).
        </li>
        <li><strong>Xử lý ưu tiên (Trang 24):</strong> Từ trạng thái <code>STB</code> có thể rẽ sang <code>STA</code> (điều kiện <code>A</code>) hoặc <code>STC</code> (điều kiện <code>C</code>). Viết phương trình để <strong>ưu tiên A hơn C</strong> khi cả A và C cùng = 1.</li>
      </ol>
    `,
    promptDiagram: "stateTraffic",
    hints: [
      "Công thức tổng quát: STATE_i = (STATE_i + ∑(T_{j,i} · STATE_j)) · ∏ NOT(T_{i,k} · STATE_i) [+ FS nếu là trạng thái đầu].",
      "Áp dụng De Morgan vào phần ngắt: NOT(ST1 · S1 · NOT(S2)) = NOT(ST1) + NOT(S1) + S2 → dễ dàng vẽ thành 3 tiếp điểm mắc song song nối tiếp vào mạch tự giữ!",
      "Để ưu tiên A hơn C tại STB: điều kiện vào STC phải khóa thêm NOT(A), tức STC nhận nhánh STB · C · NOT(A)."
    ],
    solutionHtml: `
      <h4>1. Công thức tổng quát phương trình trạng thái (Trang 23)</h4>
      <div class="formula-box">STATE_i = ( STATE_i + ∑ [T_{j→i} · STATE_j] ) · ∏ NOT(T_{i→k} · STATE_i)   [+ FS]</div>
      <h4>2. Phương trình Đèn giao thông ngã tư (ST1..ST4)</h4>
      <p><strong>Dạng chuẩn:</strong></p>
      <div class="formula-box">ST1 = (ST1 + ST4 · TON2(ST4, 4s)) · NOT(ST1 · S1 · S2') + FS
ST2 = (ST2 + ST1 · S1 · S2')      · NOT(ST2 · TON1(ST2, 4s))
ST3 = (ST3 + ST2 · TON1(ST2, 4s)) · NOT(ST3 · S1' · S2)
ST4 = (ST4 + ST3 · S1' · S2)      · NOT(ST4 · TON2(ST4, 4s))</div>
      <p><strong>Dạng khai triển De Morgan (để vẽ trực tiếp mạch LAD):</strong></p>
      <div class="formula-box">ST1 = (ST1 + ST4 · TON2) · (ST1' + S1' + S2) + FS
ST2 = (ST2 + ST1 · S1 · S2') · (ST2' + TON1')
ST3 = (ST3 + ST2 · TON1) · (ST3' + S1 + S2')
ST4 = (ST4 + ST3 · S1' · S2) · (ST4' + TON2')</div>
      <p><strong>Tổ hợp 6 đèn ngõ ra:</strong> <code>L1 (Đỏ NS) = ST3 + ST4</code> | <code>L2 (Vàng NS) = ST2</code> | <code>L3 (Xanh NS) = ST1</code> | <code>L4 (Đỏ EW) = ST1 + ST2</code> | <code>L5 (Vàng EW) = ST4</code> | <code>L6 (Xanh EW) = ST3</code>.</p>
      <h4>3. Xử lý ưu tiên A hơn C (Prioritization – Trang 24)</h4>
      <div class="formula-box">STA = (STA + STB · A) · NOT(STA · B)
STB = (STB + STA · B + STC · D) · NOT(STB · A) · NOT(STB · C) + FS
STC = (STC + STB · C · NOT(A)) · NOT(STC · D)</div>
      <p><em>Mở rộng — Hệ thống 3 Piston A, B, C (Trang 21):</em> Chu trình <code>FS→V1.0 (Chờ) →(START)→ V0.0 (A+) →(S2)→ V0.1 (B+ kẹp) →(S4)→ song song [V0.6 (A−) →(S1)→ V0.4] VÀ [V0.2 (C+ dập) →(S6)] → V0.3 (C−) →(S5)→ V0.5 (B−) →(S3)→ V1.0</code>.</p>
    `,
    pitfalls: "Khi dùng De Morgan phá dấu phủ định tích NOT(A·B·C'), nhớ đổi TẤT CẢ dấu nhân thành dấu cộng và đảo dấu từng phần tử: A' + B' + C (đừng quên phá phủ định kép của S2' thành S2)."
  },
  {
    id: "C10-5",
    chapter: "C10",
    chapterTitle: "Phương pháp lập trình tuần tự (GRAFCET / State / S88)",
    examGroup: 5,
    priority: "normal",
    source: "C10 Program Method — Trang 25–26",
    title: "Chuẩn điều khiển mẻ ISA-S88 & Ví dụ Bồn gia nhiệt chất lỏng (Pump In → Heating → Pump Out)",
    summary: "Trình bày mô hình phân cấp vật lý 4 cấp, 3 nhóm trạng thái thủ tục chuẩn ISA-S88 và lưu đồ hoạt động bồn gia nhiệt 50cm / 100°.",
    promptHtml: `
      <p><strong>Đề bài (C10 Trang 25–26):</strong></p>
      <ol>
        <li>Trình bày <strong>4 cấp phân cấp vật lý</strong> và <strong>3 nhóm trạng thái</strong> (Transient, Quiescent, Final) trong mô hình điều khiển mẻ chuẩn <strong>ISA-S88</strong>.</li>
        <li><strong>Ví dụ Bồn gia nhiệt chất lỏng (Trang 26):</strong> Bồn chứa gồm van cấp liệu <code>Valve_In</code>, điện trở gia nhiệt <code>Heater</code>, van xả <code>Valve_Out</code>, cảm biến mức <code>Level (cm)</code> và nhiệt độ <code>Temp (°C)</code>.
          <ul>
            <li>Trạng thái ban đầu: <code>IDLE (State = 0)</code>.</li>
            <li>Nhấn <code>Start</code> → vào <code>RUNNING (State = 1)</code> thực hiện 3 bước:
              <ul>
                <li><strong>Step 1 (Pump In):</strong> Mở <code>Valve_In = 1</code> đến khi <code>Level &gt;= 50 cm</code> → đóng <code>Valve_In = 0</code>.</li>
                <li><strong>Step 2 (Heating):</strong> Bật <code>Heater = 1</code> đến khi <code>Temp &gt;= 100°C</code> → tắt <code>Heater = 0</code>.</li>
                <li><strong>Step 3 (Pump Out):</strong> Mở <code>Valve_Out = 1</code> đến khi <code>Level &lt;= 0 cm</code> → đóng <code>Valve_Out = 0</code>.</li>
              </ul>
            </li>
            <li>Hoàn thành Step 3 → chuyển <code>COMPLETE (State = 6)</code> → nhấn <code>Reset</code> quay về <code>IDLE (State = 0)</code>.</li>
          </ul>
          Viết cấu trúc chương trình điều khiển theo máy trạng thái <code>State</code> / <code>Step</code> (mã cấu trúc hoặc LAD).
        </li>
      </ol>
    `,
    hints: [
      "4 cấp vật lý ISA-S88 từ lớn đến nhỏ: Process Cell → Unit → Equipment Module → Control Module.",
      "Có thể dùng biến nguyên %MW0 ('State') theo chuẩn mã trạng thái ISA-S88 (0=IDLE, 1=RUNNING, 6=COMPLETE) và %MW2 ('Step': 1, 2, 3) bên trong trạng thái RUNNING."
    ],
    solutionHtml: `
      <h4>1. Mô hình chuẩn ISA-S88</h4>
      <ul>
        <li><strong>Phân cấp vật lý (4 cấp):</strong> <code>Process Cell</code> (Phân xưởng) → <code>Unit</code> (Cụm thiết bị/Bồn phản ứng) → <code>Equipment Module</code> (Cụm chấp hành con) → <code>Control Module</code> (Van, bơm, cảm biến đơn lẻ).</li>
        <li><strong>3 nhóm trạng thái thủ tục:</strong>
          <ul>
            <li><em>Transient (Chuyển tiếp/đang chạy):</em> <code>IDLE (0)</code>, <code>RUNNING (1)</code>, <code>RESTARTING</code>, <code>HOLDING (12)</code>, <code>PAUSING (13)</code>, <code>ABORTING (14)</code>, <code>STOPPING (15)</code>.</li>
            <li><em>Quiescent (Tạm dừng chờ):</em> <code>HELD (2)</code>, <code>PAUSED (3)</code>.</li>
            <li><em>Final (Kết thúc):</em> <code>ABORTED (4)</code>, <code>STOPPED (5)</code>, <code>COMPLETE (6)</code>.</li>
          </ul>
        </li>
      </ul>
      <h4>2. Lập trình Bồn gia nhiệt theo máy trạng thái ISA-S88</h4>
      <div class="lad-block">--- Quản lý State chính (%MW0 = State, %MW2 = Step) ---
• State = 0 (IDLE):
    Tất cả ngõ ra = 0 (Valve_In=0, Heater=0, Valve_Out=0).
    Nếu Start = 1 ──► MOVE 1 → State; MOVE 1 → Step.

• State = 1 (RUNNING):
    - Step = 1 (Pump In):  Valve_In := 1;
        Nếu Level &gt;= 50.0 ──► Valve_In := 0; MOVE 2 → Step.
    - Step = 2 (Heating):  Heater := 1;
        Nếu Temp &gt;= 100.0 ──► Heater := 0; MOVE 3 → Step.
    - Step = 3 (Pump Out): Valve_Out := 1;
        Nếu Level &lt;= 0.0  ──► Valve_Out := 0; MOVE 6 → State; MOVE 0 → Step.

• State = 6 (COMPLETE):
    Bật đèn báo hoàn tất mẻ; nếu Reset = 1 ──► MOVE 0 → State.

• Xử lý Stop / Abort bất kỳ lúc nào:
    Tắt ngay Valve_In, Heater, Valve_Out ──► chuyển State = 5 (STOPPED) / 4 (ABORTED).</div>
    `,
    pitfalls: "Đừng quên đảm bảo khi rời khỏi mỗi Step (hoặc khi Stop/Abort) phải tắt các ngõ ra cũ (Valve_In, Heater, Valve_Out) để tránh van mở đồng thời hoặc cháy điện trở khi cạn bồn!"
  }
]);
