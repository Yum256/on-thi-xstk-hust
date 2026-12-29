# Ngân hàng Đề thi Cuối kỳ Xác suất Thống kê (HUST - MI2020 / MI2021)

**Mở web ôn thi trực tiếp (GitHub Pages):** https://yum256.github.io/on-thi-xstk-hust/

Dữ liệu tổng hợp từ khóa học Ôn thi EZ (gồm 2 đề đại diện năm 2025 và **đầy đủ toàn bộ 5 đề** của mục **Giải đề thi cuối kỳ 2024 và 2023**), có đầy đủ đề bài, công thức LaTeX, bảng số liệu, hình ảnh và hướng dẫn giải chi tiết — định dạng sẵn để tích hợp làm web ôn thi.

## Danh sách 7 đề thi đã tổng hợp (31 câu hỏi)

| STT | Học kỳ | Đề thi | Mã HP | Số câu | File Markdown riêng |
| --- | --- | --- | --- | --- | --- |
| 1 | 2025.1 | Đề 1 MI2020 (2025.1) | MI2020 | 4 | `exams/2025.1-mi2020-de1.md` |
| 2 | 2025.2 | Đề 3 MI2020 (2025.2) | MI2020 | 4 | `exams/2025.2-mi2020-de3.md` |
| 3 | 2024.2 | Đề 1 - 20242 - MI2020 | MI2020 | 5 | `exams/2024.2-mi2020-de1.md` |
| 4 | 2024.2 | Đề 2 - 20242 - MI2021 | MI2021 | 4 | `exams/2024.2-mi2021-de2.md` |
| 5 | 2024.1 | Đề 3 - 20241 - MI2020 | MI2020 | 5 | `exams/2024.1-mi2020-de3.md` |
| 6 | 2024.1 | Đề 4 - 20241 - MI2020 | MI2020 | 5 | `exams/2024.1-mi2020-de4.md` |
| 7 | 2023.2 | Đề 5 - 2023.2 - MI2021 | MI2021 | 4 | `exams/2023.2-mi2021-de5.md` |

## Cấu trúc thư mục

- `index.html` (+ `styles.css`, `app.js`, `icons.js`, `data.js`, `study-content.js`): **Trang web ôn thi tương tác** (giao diện chuẩn Swiss Modernism 2.0 + Bento Grid, mở trực tiếp `index.html` bằng trình duyệt không cần cài server; hỗ trợ luyện theo 5 dạng bài, thi thử 90 phút, sổ tay công thức, máy tính kiểm tra Casio và 20 flashcards 3D).
- `exams.json`: Dữ liệu đầy đủ phân cấp theo từng đề thi (`exams[] -> questions[]`), kèm phụ lục bảng giá trị tới hạn.
- `questions.json`: Danh sách phẳng toàn bộ 31 câu hỏi (kèm `semester`, `courseCode`, `topics`, `finalAnswer`) — tiện dùng để lọc theo chủ đề, tìm kiếm hoặc tạo đề ngẫu nhiên trên web.
- `tong-hop-de-thi-cuoi-ky.md`: Bản tổng hợp đầy đủ cả 7 đề dưới dạng Markdown + LaTeX.
- `exams/`: 7 file Markdown tách riêng theo từng đề thi.
- `images/`: Ảnh sơ đồ và bảng số liệu gốc đã cắt gọn viền:
  - `images/2025.1-q1.png`: Sơ đồ hệ thống trạm biến áp $H$–$K$ (2025.1 - Câu 1)
  - `images/2025.2-q4.png`: Bảng trọng lượng 100 sản phẩm (2025.2 - Câu 4)
  - `images/2024.2-q3.png`: Bảng phân phối đồng thời $(X, Y)$ (2024.2 - Đề 1 - Câu 3)

## Gợi ý tích hợp Web

- **Render công thức toán:** Toàn bộ công thức dùng chuẩn LaTeX (`$...$` cho inline, `$$...$$` cho block), dùng trực tiếp với **KaTeX** hoặc **MathJax**.
- **Lọc & tìm kiếm:** Dùng `topics`, `semester`, `courseCode` trong `questions.json`.
- **Render bảng số liệu:** Mỗi câu có bảng đều cung cấp sẵn mảng `tables` (`headers`, `rows`) để render trực tiếp bằng HTML `<table>` hoặc hiển thị ảnh trong `images/`.
