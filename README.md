# Ôn thi Trắc nghiệm — Con người và Môi trường (CNMT)

Ứng dụng web tĩnh (không cần build, chạy trực tiếp offline) dùng để ôn thi trắc nghiệm toàn bộ 4 chương môn **Con người và Môi trường**.

## Tính năng chính

- **Ngân hàng 160 câu hỏi trắc nghiệm** bám sát slide bài giảng 4 chương:
  - **Chương 1 (35 câu):** Khí hậu, môi trường địa hóa, 3 học thuyết dân số (Malthus, Quá độ dân số, Mác–Lênin), động học dân số, bài tập tính dân số 2 dạng công thức, đô thị hóa và Dấu chân sinh thái (`Gha`).
  - **Chương 2 (45 câu):** Khái niệm – 5 chức năng – 3 thành phần môi trường, 4 quyển Trái Đất, Phát triển bền vững (WCED 1987), Sinh thái học & quy tắc 10%, 5 chu trình sinh–địa–hóa, Tài nguyên thiên nhiên & 3 Luật tiêu biểu.
  - **Chương 3 (50 câu):** Tương tác CN–MT & vượt ngưỡng sinh thái, phá rừng & sinh vật ngoại lai (Mai dương, Ốc bươu vàng), cạn kiệt khoáng sản – nước – đất, ô nhiễm không khí & thang AQI, 5 hiện tượng khí quyển đặc biệt (so sánh London smog vs Los Angeles smog), ô nhiễm đất/biển/nước lục địa & phú dưỡng hóa, bệnh lý kim loại nặng (Itai-Itai, Minamata, Arsen, Chì) và vi sinh vật đường nước.
  - **Chương 4 (30 câu):** Trình tự triển khai & chu trình chính sách 4 bước, 3 nguyên tắc (Phòng ngừa, PPP, Hợp tác), 4 nhóm công cụ quản lý MT&TN (CAC, Kinh tế, Truyền thông, KH&CN) và Hệ thống QLNN về TN&MT Việt Nam (VEPA, C49, PC49, Sở TN&MT, TP.HCM).
- **4 chế độ làm bài:** Luyện tập theo chương/chuyên đề, Thi thử 50 câu / 45 phút (phân bổ đều 4 chương), Ôn câu hay sai và Ôn câu đánh dấu ⭐ (lưu tự động trong `localStorage`).
- **Sổ tay 4 chương:** Tóm tắt trọng tâm, bảng so sánh London smog vs Los Angeles smog và tìm kiếm tức thì không phân biệt dấu.
- **Máy tính Dân số:** Hỗ trợ kiểm tra nhanh cả 2 công thức dự báo dân số của Chương 1 kèm nút nạp bài tập mẫu từ slide.

## Cách sử dụng

- Mở trực tiếp `index.html` trên trình duyệt, hoặc mở bản đóng gói 1 tệp `dist/cnmt-quiz-single.html`.
- Kiểm thử dữ liệu và đóng gói lại bản phân phối:
  ```powershell
  node scripts/package.js
  ```
