# Ôn thi Tự luận PLC — Siemens S7-300 / S7-1200 & TIA Portal

Ứng dụng web tĩnh hỗ trợ ôn thi **tự luận môn PLC** tổng hợp đầy đủ lý thuyết trọng tâm, **29 bài tập & ví dụ điển hình** từ toàn bộ 11 bài giảng Chương 1–10 (TS. Trần Ngọc Huy — ĐH Bách Khoa TP.HCM), tối ưu cho cả máy tính và điện thoại.

## Tính năng chính
1. **Bài học trực quan C1–C10 (Mới):**
   - 10 bài học theo từng chương bám sát slide giảng dạy, tích hợp **sơ đồ SVG minh họa Network LAD & khối hàm điển hình** (Vòng quét OB100 + Mạch tự giữ Start/Stop/OL, Big-Endian `ID8`, Flip-Flop `SR/RS` & 1 nút nhấn `-|P|-`, Bìa Karnaugh, So sánh `CMP`, `S5TIME` + Mạch Sao–Tam giác có trễ `40ms`, Giản đồ 5 SIMATIC & 3 IEC Timer, `IEC CTU` vs `SIMATIC S_CU`, Chuỗi Analog `SCALE/UNSCALE`, Ghép byte `CONV` + `Date_And_Time`, `FC1`/`FB1` Multi-instance `TONR`, Bản đồ `OB` + `OB10`, `GRAFCET` & `State Diagram`), kèm nút nhảy nhanh sang luyện bài tập cùng chương.
2. **Bài tập & Ví dụ Tự luận (29 bài, C1–C10):**
   - Bao phủ đủ: Địa chỉ Rack/Slot & Big-Endian, Mạch tự giữ Start NO / Stop NC / OL NC, Bìa Karnaugh 2–3–4 biến, Tiếp điểm NO/NC, Flip-Flop `SR/RS`, Double Coil, 1 nút nhấn 2 tác động `-|P|-`, Word Logic & Clock Memory, Lệnh so sánh, `S5TIME` (`BI` vs `BCD`), Giản đồ sóng 5 SIMATIC Timer & 3 IEC Timer, Khởi động Sao–Tam giác có trễ `40ms`, Counter SIMATIC/IEC, Analog `SCALE (FC105)` / `UNSCALE (FC106)`, `BLKMOV/FILL/CONV/SHR/Date_And_Time`, Lập trình cấu trúc `FC/FB/DB/UDT` (`Math 1`, 2 Motor 1 Timer 16s, `Mode_Selection`, 3 Motor `TONR`), Khối ngắt `OB100`/`OB10–17`, `GRAFCET` (3 cấu trúc L.O.2.1, Chiết rót chai, Kẹp–Khoan 4 xi lanh), `State Diagram` (Đèn giao thông nút đi bộ, Prioritization, 3 Piston) và `ISA-S88` (Bồn gia nhiệt).
   - Có **ô tự nháp** (tự lưu `localStorage`), **gợi ý mở từng bước**, **lời giải chuẩn kèm sơ đồ LAD/SVG**, **bẫy hay mất điểm** và **đánh dấu tiến độ**.
2. **Thi thử Tự luận (5 câu — 10 điểm — 90 phút):**
   - Sinh ngẫu nhiên đề 5 câu phủ đủ 5 nhóm kiến thức, đếm ngược `90:00`, nộp bài mở đáp án chuẩn và tự chấm điểm từng câu.
3. **Công cụ & Mô phỏng nhanh:**
   - Máy tính `SCALE (FC105)` / `UNSCALE (FC106)` (có sẵn 6 bộ test slide).
   - Quy đổi `S5TIME` 16-bit (`W#16#...`, `BI`, 16 bit) & Tra cứu địa chỉ mặc định S7-300 theo Rack/Slot.
   - Bộ xem giản đồ sóng 5 SIMATIC Timers + 3 IEC Timers.
4. **Sổ tay Công thức C1–C10:** Tra cứu nhanh theo từ khóa.

## Import lên Google AI Studio / Chạy cục bộ
- **Google AI Studio:** Vào **Build** → `+` → **Import from GitHub** → chọn repository này (hoặc nhấn **Pull** nếu đã kết nối trước đó).
- **Chạy cục bộ:** Mở trực tiếp `index.html` trên trình duyệt (không cần cài đặt hay build).
- **Kiểm tra & đóng gói:** Chạy `node scripts/package.js`.

*(Phiên bản môn Vật liệu học ME3281 trước đó vẫn được lưu nguyên vẹn tại git tag `archive-materials-quiz`).*
