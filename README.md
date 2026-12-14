# Ôn thi Trắc nghiệm — Vật liệu học và xử lý (ME3281)

Ứng dụng web tĩnh hỗ trợ ôn thi trắc nghiệm **370 câu trọng tâm** môn **Vật liệu học và xử lý (ME3281)** (đã lọc theo 7 chuyên đề ôn thi, bỏ các câu ngoài trọng tâm), tối ưu giao diện cho cả máy tính và điện thoại.

## Cấu trúc dự án
- `index.html`, `styles.css`, `app.js`: Giao diện và logic làm bài.
- `data/questions-1.js` … `questions-6.js`: Ngân hàng 370 câu hỏi kèm giải thích theo 7 chủ đề.
- `scripts/validate.js`: Kiểm tra tính hợp lệ của bộ câu hỏi (`node scripts/validate.js`).
- `scripts/package.js`: Đóng gói bản 1 file HTML và file `.zip` vào `dist/` (`node scripts/package.js`).

## Import lên Google AI Studio
1. Mở [Google AI Studio](https://aistudio.google.com/) và vào mục **Build**.
2. Nhấn nút **`+`** ở khung nhập liệu → chọn **Import from GitHub**.
3. Kết nối tài khoản GitHub (`PhamSuDuy`) và chọn repository này để import và xem trước / chỉnh sửa / triển khai ứng dụng.

## Chạy cục bộ
- Mở trực tiếp `index.html` trên trình duyệt, hoặc chạy:
  ```bash
  python -m http.server 8765
  ```
  rồi truy cập `http://localhost:8765/index.html`.
