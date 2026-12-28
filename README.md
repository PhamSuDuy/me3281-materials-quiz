# Ôn Thi Cuối Kỳ Xác Suất & Thống Kê — MT2013 (ĐH Bách Khoa TP.HCM)

Ứng dụng web tĩnh ôn thi cuối kỳ môn **Xác suất và Thống kê (MT2013)** xây dựng từ bộ đề thi thật và Hướng dẫn Ôn tập Cuối kỳ chính thức của Khoa Khoa học Ứng dụng — ĐH Bách Khoa TP.HCM.

## Nội dung ngân hàng đề (120 câu hỏi đã kiểm chứng bằng Python)

| Bộ đề / Chuyên đề | Số câu | Nội dung nổi bật |
| :--- | :---: | :--- |
| **Đề HK251 (Mã đề 5121 • 50')** | 22 | PMF đồng thời `(X, Y)`, Poisson, CLT, t-test 1 mẫu, t-gộp 2 mẫu, KTC 2 tỷ lệ, ANOVA 3 lô cây giống, Hồi quy cảm biến |
| **Đề HK243 (Mã đề 1115 • 70')** | 22 | Hàm CDF Logistic, Nhị thức, CLT, Poisson, t-test tụ điện (`n = 3`), t-test 2 mẫu, Bảng ANOVA khuyết, Hồi quy y sinh |
| **Đề HK242 (Mã đề 2425 • 70')** | 22 | CDF từng mảnh `x²/100`, Kiểm định tỷ lệ 1 mẫu & bẫy phân phối chính xác `p̂`, t-test cặp đôi (mỡ máu), ANOVA protein, Hồi quy mặt đường |
| **Đề HK241 (Mã đề 2411 • 70')** | 22 | Chuẩn + Nhị thức, t-test vi mạch, Hồi quy tương quan âm, ANOVA 15 hộp thịt, z-test mẫu cặp biết `σ_D` |
| **Đề HK233 (Mã đề 2331 • 70')** | 22 | Lý thuyết ANOVA & Giả định Hồi quy, Phân phối đều `U(0, 20)`, Kiểm định tỷ lệ, Hồi quy tuổi – thu nhập, t-test cặp đôi, ANOVA 3 thuật toán |
| **Chuyên đề Bổ trợ (HK231 & Đề cương)** | 10 | 5 câu HK231 (Mã đề 2311, Câu 16–20) so sánh 2 tỷ lệ + 5 câu Phân phối Mũ, `χ²` phương sai 1 mẫu & `F` so sánh 2 phương sai |

## Tính năng chính

- **Thi thử chuẩn phòng thi MT2013:** Đếm ngược 50/70 phút, 5 phương án `A–E`, cơ chế **trừ 20% điểm câu sai (bỏ trống = 0 điểm)** có nút **Bỏ chọn đáp án** để luyện chiến thuật tránh trừ điểm.
- **Luyện tập theo 5 chuyên đề trọng tâm:** Mỗi câu hỏi đều hiển thị đầy đủ bảng số liệu đề bài và lời giải từng bước chính xác đến 4 chữ số thập phân.
- **Sổ tay 5 tờ A4:** Toàn bộ công thức trọng tâm, bảng giá trị tới hạn thường gặp (`z, t, F, χ²`), hướng dẫn bấm máy Casio fx-580VN X và 6 bẫy hay mất điểm.
- **Máy tính XSTK 4 tab:** Hỗ trợ tính 1 mẫu & cỡ mẫu `n` (có quy ước bảng Z Bách Khoa `1.64 / 1.96 / 2.58`), So sánh 2 mẫu (`t`-gộp/Welch, cặp đôi, 2 tỷ lệ), Bảng ANOVA & Fisher LSD, và Hồi quy tuyến tính đơn.

## Chạy và đóng gói

```bash
# Kiểm tra toàn vẹn dữ liệu và đóng gói single-file HTML + ZIP
node scripts/package.js
```

Sau khi chạy lệnh trên, có thể mở trực tiếp `index.html` hoặc file đóng gói độc lập `dist/xstk-mt2013-single.html` trên bất kỳ trình duyệt nào (máy tính hoặc điện thoại).
