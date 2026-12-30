// Auto-generated from exams.json (27 exams, 120 questions)
window.XSTK_DATA = {
  "course": "Xác suất Thống kê (MI2020 / MI2020E / MI2020Q / MI2021) - HUST",
  "source": "Ôn thi EZ & Tuyển tập đề thi cuối kỳ XSTK HUST (2021.3 – 2025.2)",
  "compiledAt": "2026-12-30",
  "selectionPolicy": "Tổng hợp đầy đủ 27 đề thi cuối kỳ (90 phút) đã loại trùng từ Ôn thi EZ và Tuyển tập PDF HUST (không gồm 3 đề giữa kỳ 60 phút)",
  "totalExams": 27,
  "totalQuestions": 120,
  "exams": [
    {
      "id": "2025.2-mi2020-de3",
      "semester": "2025.2",
      "courseCode": "MI2020",
      "title": "Đề 3 MI2020 (2025.2)",
      "section": "Giải đề thi cuối kỳ 2025",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.22159",
      "fileSlug": "2025.2-mi2020-de3",
      "questions": [
        {
          "id": "2025.2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": null,
          "topics": [
            "Xác suất toàn phần",
            "Công thức Bayes"
          ],
          "statement": "Một dây chuyền sản xuất có $4\\%$ sản phẩm bị lỗi. Một máy kiểm tra sản phẩm hoạt động như sau: nếu sản phẩm bị lỗi thì máy báo \"lỗi\" với xác suất $90\\%$; nếu sản phẩm không bị lỗi thì máy báo \"lỗi\" với xác suất $5\\%$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Chọn ngẫu nhiên một sản phẩm từ dây chuyền. Tính xác suất sản phẩm được máy báo \"lỗi\"."
            },
            {
              "label": "b",
              "text": "Một sản phẩm được kiểm tra hai lần độc lập bởi máy kiểm tra nói trên và cả hai lần đều bị báo \"lỗi\". Tính xác suất sản phẩm đó thực sự bị lỗi."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A$ là biến cố \"Sản phẩm chọn ra bị lỗi\" $\\implies \\overline{A}$ là biến cố \"Sản phẩm không bị lỗi\".\nTheo đề bài: $P(A) = 0,04 \\implies P(\\overline{A}) = 1 - 0,04 = 0,96$.\n\n**a)** Gọi $L_1$ là biến cố \"Máy báo lỗi ở lần kiểm tra thứ 1\".\nTa có $P(L_1 \\mid A) = 0,90$ và $P(L_1 \\mid \\overline{A}) = 0,05$.\nÁp dụng công thức xác suất toàn phần:\n$$P(L_1) = P(A) \\cdot P(L_1 \\mid A) + P(\\overline{A}) \\cdot P(L_1 \\mid \\overline{A}) = 0,04 \\cdot 0,90 + 0,96 \\cdot 0,05 = 0,0360 + 0,0480 = 0,0840$$\n\n**b)** Gọi $L_2$ là biến cố \"Máy báo lỗi ở lần kiểm tra thứ 2\", và $L = L_1 \\cap L_2$.\nDo hai lần kiểm tra độc lập nhau:\n$$P(L \\mid A) = 0,90^2 = 0,81, \\quad P(L \\mid \\overline{A}) = 0,05^2 = 0,0025$$\nÁp dụng công thức xác suất toàn phần cho $L$:\n$$P(L) = 0,04 \\cdot 0,81 + 0,96 \\cdot 0,0025 = 0,0324 + 0,0024 = 0,0348$$\nÁp dụng công thức Bayes:\n$$P(A \\mid L) = \\frac{P(A) \\cdot P(L \\mid A)}{P(L)} = \\frac{0,0324}{0,0348} = \\frac{27}{29} \\approx 0,9310$$",
          "finalAnswer": "a) $P(L_1) = 0,0840$; b) $P(A \\mid L) = \\frac{27}{29} \\approx 0,9310$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2025.2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": null,
          "topics": [
            "Phân phối đều",
            "Kỳ vọng và phương sai",
            "Định lý giới hạn trung tâm"
          ],
          "statement": "Thời gian hoàn thành một bài kiểm tra trắc nghiệm của sinh viên (đơn vị: phút) là biến ngẫu nhiên $X$ có phân phối đều trên đoạn $[2; 8]$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Giáo viên áp dụng công thức chuyển đổi điểm số $Y = 2X + 5$. Tính $E(Y)$ và $V(Y)$."
            },
            {
              "label": "b",
              "text": "Gọi $X_1, X_2, \\dots, X_{50}$ là thời gian hoàn thành bài kiểm tra trắc nghiệm của $50$ sinh viên được chọn ngẫu nhiên, độc lập và có cùng phân phối với $X$. Đặt $\\overline{X} = \\frac{1}{50}\\sum_{i=1}^{50} X_i$. Sử dụng định lý giới hạn trung tâm, tính $P(4,5102 < \\overline{X} < 5,4898)$."
            }
          ],
          "givenValues": null,
          "solution": "Vì $X \\sim U[2; 8]$ nên:\n$$E(X) = \\frac{2+8}{2} = 5, \\quad V(X) = \\frac{(8-2)^2}{12} = \\frac{36}{12} = 3$$\n\n**a)** Với $Y = 2X + 5$:\n$$E(Y) = 2E(X) + 5 = 2 \\cdot 5 + 5 = 15$$\n$$V(Y) = 2^2 \\cdot V(X) = 4 \\cdot 3 = 12$$\n\n**b)** Với $n = 50$, theo Định lý Giới hạn Trung tâm (CLT), $\\overline{X}$ có phân phối xấp xỉ chuẩn:\n$$\\overline{X} \\approx N\\left(5,\\; \\frac{3}{50}\\right) = N(5;\\; 0,06)$$\nĐộ lệch chuẩn $\\sigma_{\\overline{X}} = \\sqrt{0,06} \\approx 0,244949$. Chuẩn hóa $Z = \\frac{\\overline{X} - 5}{\\sqrt{0,06}} \\sim N(0, 1)$:\n$$P(4,5102 < \\overline{X} < 5,4898) = P\\left(\\frac{-0,4898}{\\sqrt{0,06}} < Z < \\frac{0,4898}{\\sqrt{0,06}}\\right) = P(-2 < Z < 2)$$\n$$= 2\\Phi(2) - 1 = 2 \\cdot 0,9772 - 1 = 0,9544$$",
          "finalAnswer": "a) $E(Y) = 15,\\; V(Y) = 12$; b) $0,9544$",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2025.2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": null,
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Hàm mật độ biên",
            "Kỳ vọng có điều kiện"
          ],
          "statement": "Cho $(X, Y)$ là cặp biến ngẫu nhiên liên tục có hàm mật độ xác suất đồng thời:\n$$f(x, y) = \\begin{cases} kx^2 & \\text{nếu } 0 < y < x < 3, \\\\ 0 & \\text{nếu trái lại.} \\end{cases}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tìm hằng số $k$."
            },
            {
              "label": "b",
              "text": "Tính $E(Y \\mid X = x)$ với $0 < x < 3$."
            }
          ],
          "givenValues": null,
          "solution": "**a)** Điều kiện chuẩn hóa trên miền $D = \\{(x, y) \\mid 0 < x < 3,\\; 0 < y < x\\}$:\n$$\\iint_{D} kx^2\\,dx\\,dy = \\int_0^3 \\left(\\int_0^x kx^2\\,dy\\right)dx = \\int_0^3 kx^3\\,dx = k\\left[\\frac{x^4}{4}\\right]_0^3 = \\frac{81k}{4} = 1 \\implies k = \\frac{4}{81}$$\n\n**b)** Hàm mật độ biên của $X$ với $0 < x < 3$:\n$$f_X(x) = \\int_0^x \\frac{4}{81}x^2\\,dy = \\frac{4}{81}x^3$$\nHàm mật độ có điều kiện của $Y$ khi biết $X = x$ ($0 < y < x$):\n$$f_{Y \\mid X}(y \\mid x) = \\frac{f(x, y)}{f_X(x)} = \\frac{\\frac{4}{81}x^2}{\\frac{4}{81}x^3} = \\frac{1}{x}$$\n(Tức là $Y \\mid (X = x) \\sim U[0, x]$). Kỳ vọng có điều kiện:\n$$E(Y \\mid X = x) = \\int_0^x y \\cdot \\frac{1}{x}\\,dy = \\frac{1}{x}\\left[\\frac{y^2}{2}\\right]_0^x = \\frac{x}{2}$$",
          "finalAnswer": "a) $k = \\frac{4}{81}$; b) $E(Y \\mid X = x) = \\frac{x}{2}$ ($0 < x < 3$)",
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d"
        },
        {
          "id": "2025.2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": null,
          "topics": [
            "Khoảng tin cậy một phía",
            "Kích thước mẫu tối thiểu",
            "Kiểm định kỳ vọng",
            "Kiểm định tỷ lệ"
          ],
          "statement": "Để khảo sát trọng lượng sản phẩm do một nhà máy sản xuất, người ta cân thử $100$ sản phẩm và thu được bảng số liệu sau. Sản phẩm có trọng lượng lớn hơn $20$ gam được xếp vào loại A.",
          "images": [
            {
              "localPath": "images/2025.2-q4.png",
              "sourceUrl": "https://onthiez.com/public/images/course/297/lesson/1791531103_image.png",
              "alt": "Bảng tần số trọng lượng 100 sản phẩm"
            }
          ],
          "tables": [
            {
              "caption": "Bảng số liệu trọng lượng sản phẩm (n = 100)",
              "headers": [
                "Trọng lượng ($X$ gam)",
                "12",
                "14",
                "16",
                "18",
                "20",
                "22",
                "24"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "11",
                  "12",
                  "16",
                  "20",
                  "14",
                  "18",
                  "9"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Với độ tin cậy $95\\%$, xác định cận trên của khoảng tin cậy một phía cho trọng lượng trung bình của sản phẩm."
            },
            {
              "label": "b",
              "text": "Với độ tin cậy $95\\%$, cần khảo sát thêm bao nhiêu sản phẩm để xây dựng khoảng tin cậy đối xứng cho tỷ lệ sản phẩm loại A với sai số không vượt quá $0,06$?"
            },
            {
              "label": "c",
              "text": "Có ý kiến cho rằng trọng lượng trung bình của sản phẩm lớn hơn $20$ gam. Hãy kết luận về ý kiến này với mức ý nghĩa $1\\%$."
            },
            {
              "label": "d",
              "text": "Hãy kết luận xem tỷ lệ sản phẩm loại A của nhà máy có bằng $20\\%$ hay không, với mức ý nghĩa $5\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Tính các đặc trưng mẫu với $n = 100$:\n- Trung bình mẫu:\n  $$\\overline{x} = \\frac{12\\cdot 11 + 14\\cdot 12 + 16\\cdot 16 + 18\\cdot 20 + 20\\cdot 14 + 22\\cdot 18 + 24\\cdot 9}{100} = \\frac{1780}{100} = 17,8 \\text{ gam}$$\n- Phương sai và độ lệch chuẩn mẫu hiệu chỉnh:\n  $$\\sum n_i x_i^2 = 34008 \\implies s^2 = \\frac{34008 - 100(17,8)^2}{99} = \\frac{2324}{99} \\approx 23,4747 \\implies s \\approx 4,8451 \\text{ gam}$$\n- Số sản phẩm loại A (trọng lượng $> 20$ gam): $m = 18 + 9 = 27 \\implies \\hat{p} = \\frac{27}{100} = 0,27$.\n\n**a)** Cận trên khoảng tin cậy một phía $95\\%$ cho $\\mu$ ($\\alpha = 0,05 \\implies z_{0,05} = 1,645$):\n$$\\mu_{\\max} = \\overline{x} + z_{0,05} \\cdot \\frac{s}{\\sqrt{n}} = 17,8 + 1,645 \\cdot \\frac{4,8451}{10} \\approx 18,5970 \\text{ gam}$$\n\n**b)** Với độ tin cậy $95\\%$ ($z_{0,025} = 1,960$) và $\\varepsilon \\le 0,06$:\n$$N \\ge \\frac{z_{\\alpha/2}^2 \\cdot \\hat{p}(1 - \\hat{p})}{\\varepsilon^2} = \\frac{(1,960)^2 \\cdot 0,27 \\cdot 0,73}{(0,06)^2} \\approx 210,33 \\implies N = 211$$\nSố sản phẩm cần khảo sát thêm: $n_{\\text{thêm}} = 211 - 100 = 111$ sản phẩm.\n\n**c)** Kiểm định $H_0: \\mu = 20$ với $H_1: \\mu > 20$ ở mức ý nghĩa $\\alpha = 0,01$ ($z_{0,01} = 2,326$):\n$$Z_{qs} = \\frac{17,8 - 20}{4,8451 / \\sqrt{100}} \\approx -4,5407$$\nMiền bác bỏ $W_{0,01} = (2,326; +\\infty)$. Vì $Z_{qs} = -4,5407 \\notin W_{0,01}$ nên chưa có cơ sở bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $1\\%$, không thể cho rằng trọng lượng trung bình lớn hơn $20$ gam.\n\n**d)** Kiểm định $H_0: p = 0,20$ với $H_1: p \\ne 0,20$ ở mức ý nghĩa $\\alpha = 0,05$ ($z_{0,025} = 1,960$):\n$$Z_{qs} = \\frac{0,27 - 0,20}{\\sqrt{\\frac{0,20 \\cdot 0,80}{100}}} = \\frac{0,07}{0,04} = 1,75$$\nMiền bác bỏ $W_{0,05} = (-\\infty; -1,960) \\cup (1,960; +\\infty)$. Vì $Z_{qs} = 1,75 \\notin W_{0,05}$ nên chưa bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $5\\%$, có thể chấp nhận tỷ lệ sản phẩm loại A bằng $20\\%$.",
          "finalAnswer": "a) $\\mu_{\\max} = 18,5970$ gam; b) Thêm $111$ sản phẩm; c) Không chấp nhận $\\mu > 20$ ($Z_{qs} \\approx -4,5407$); d) Chấp nhận $p = 20\\%$ ($Z_{qs} = 1,75$)",
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation"
        }
      ],
      "appendix": null
    },
    {
      "id": "2025.1-mi2020-de1",
      "semester": "2025.1",
      "courseCode": "MI2020",
      "title": "Đề 1 MI2020 (2025.1)",
      "section": "Giải đề thi cuối kỳ 2025",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.15252",
      "fileSlug": "2025.1-mi2020-de1",
      "questions": [
        {
          "id": "2025.1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": null,
          "topics": [
            "Xác suất biến cố",
            "Hệ thống độc lập",
            "Công thức Bayes"
          ],
          "statement": "Trong một hệ thống, điện được đưa từ $H$ tới $K$ thông qua các trạm biến áp $A, B, C, D$ và $E$ như hình vẽ. Biết các trạm này hoạt động độc lập và xác suất để mỗi trạm $A$ hoặc $B$ xảy ra sự cố là $0,02$; xác suất để mỗi trạm $C, D$ hoặc $E$ xảy ra sự cố là $0,01$.",
          "images": [
            {
              "localPath": "images/2025.1-q1.png",
              "sourceUrl": "https://onthiez.com/public/images/course/297/lesson/1773041226_image-20260309142810-1.jpeg",
              "alt": "Sơ đồ hệ thống truyền tải điện từ H đến K gồm nhánh trên (A nối tiếp B) song song với nhánh dưới (C nối tiếp D nối tiếp E)"
            }
          ],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để hệ hoạt động bình thường (điện đưa được từ $H$ đến $K$)."
            },
            {
              "label": "b",
              "text": "Nếu biết hệ đang xảy ra sự cố, xác suất để trạm $A$ xảy ra sự cố là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A, B, C, D, E$ lần lượt là biến cố các trạm tương ứng bị sự cố. Ta có $P(A) = P(B) = 0,02$ và $P(C) = P(D) = P(E) = 0,01$.\n\n- Gọi $T$ là biến cố nhánh trên hoạt động bình thường (gồm $A$ và $B$ nối tiếp nên cả hai đều không hỏng):\n  $$P(T) = (1 - 0,02)(1 - 0,02) = 0,98^2 = 0,9604 \\implies P(\\overline{T}) = 1 - 0,9604 = 0,0396$$\n- Gọi $D$ là biến cố nhánh dưới hoạt động bình thường (gồm $C, D, E$ nối tiếp):\n  $$P(D) = (1 - 0,01)^3 = 0,99^3 = 0,970299 \\implies P(\\overline{D}) = 1 - 0,970299 = 0,029701$$\n\n**a)** Hệ hoạt động bình thường (biến cố $H$) khi ít nhất một nhánh hoạt động. Xác suất hệ bị hỏng (cả 2 nhánh đều hỏng):\n$$P(\\overline{H}) = P(\\overline{T}) \\cdot P(\\overline{D}) = 0,0396 \\times 0,029701 \\approx 0,00117616$$\nVậy xác suất hệ hoạt động bình thường là:\n$$P(H) = 1 - P(\\overline{H}) = 1 - 0,00117616 = 0,998824 \\approx 0,9988$$\n\n**b)** Tính xác suất trạm $A$ xảy ra sự cố khi biết hệ đang có sự cố: $P(A \\mid \\overline{H})$.\nÁp dụng công thức Bayes:\n$$P(A \\mid \\overline{H}) = \\frac{P(A \\cap \\overline{H})}{P(\\overline{H})}$$\nVì $A$ hỏng thì chắc chắn nhánh trên hỏng, nên $A \\cap \\overline{H} = A \\cap \\overline{D}$. Do tính độc lập:\n$$P(A \\cap \\overline{D}) = P(A) \\cdot P(\\overline{D}) = 0,02 \\times 0,029701 = 0,00059402$$\nSuy ra:\n$$P(A \\mid \\overline{H}) = \\frac{0,00059402}{0,00117616} \\approx 0,50505$$",
          "finalAnswer": "a) $P(H) \\approx 0,9988$; b) $P(A \\mid \\overline{H}) \\approx 0,50505$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2025.1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": null,
          "topics": [
            "Biến ngẫu nhiên liên tục",
            "Hàm mật độ xác suất",
            "Phân phối nhị thức"
          ],
          "statement": "Thời gian lắp ráp một linh kiện ở một nhà máy (đơn vị: phút) là biến ngẫu nhiên $X$ có hàm mật độ xác suất $f(x) = k(4x - 2x^2)$ với $0 < x < 2$ và $f(x) = 0$ khi $x \\notin (0, 2)$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính thời gian trung bình để lắp ráp xong một linh kiện tại nhà máy."
            },
            {
              "label": "b",
              "text": "Trong số $1000$ linh kiện sản xuất từ nhà máy, khả năng cao nhất có bao nhiêu sản phẩm được lắp xong trong vòng dưới $1$ phút?"
            }
          ],
          "givenValues": null,
          "solution": "Tìm hằng số $k$ từ điều kiện chuẩn hóa:\n$$\\int_{0}^{2} k(4x - 2x^2)\\,dx = 1 \\iff k\\left[2x^2 - \\frac{2x^3}{3}\\right]_{0}^{2} = k\\left(8 - \\frac{16}{3}\\right) = k \\cdot \\frac{8}{3} = 1 \\implies k = \\frac{3}{8}$$\nDo đó $f(x) = \\frac{3}{8}(4x - 2x^2) = \\frac{3}{4}(2x - x^2)$ trên khoảng $(0, 2)$.\n\n**a)** Thời gian trung bình để lắp ráp xong một linh kiện:\n$$E(X) = \\int_{0}^{2} x \\cdot \\frac{3}{4}(2x - x^2)\\,dx = \\frac{3}{4}\\int_{0}^{2}(2x^2 - x^3)\\,dx = \\frac{3}{4}\\left[\\frac{2x^3}{3} - \\frac{x^4}{4}\\right]_{0}^{2} = \\frac{3}{4}\\left(\\frac{16}{3} - 4\\right) = 1 \\text{ (phút)}$$\n\n**b)** Xác suất để $1$ linh kiện lắp xong dưới $1$ phút:\n$$p = P(X < 1) = \\int_{0}^{1} \\frac{3}{4}(2x - x^2)\\,dx = \\frac{3}{4}\\left[x^2 - \\frac{x^3}{3}\\right]_{0}^{1} = \\frac{3}{4}\\left(1 - \\frac{1}{3}\\right) = \\frac{1}{2} = 0,5$$\nGọi $Y$ là số linh kiện lắp xong dưới $1$ phút trong $1000$ linh kiện, ta có $Y \\sim B(1000; 0,5)$.\nSố sản phẩm khả năng cao nhất ($Y_0$) thỏa mãn:\n$$np - q \\le Y_0 \\le np + p \\iff 1000 \\cdot 0,5 - 0,5 \\le Y_0 \\le 1000 \\cdot 0,5 + 0,5 \\iff 499,5 \\le Y_0 \\le 500,5$$\nChọn $Y_0 = 500$ sản phẩm.",
          "finalAnswer": "a) $E(X) = 1$ phút; b) $500$ sản phẩm",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2025.1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": null,
          "topics": [
            "Biến ngẫu nhiên hai chiều rời rạc",
            "Tính độc lập",
            "Xác suất tổng"
          ],
          "statement": "Để thiết kế hoạt động của đèn giao thông tại một nút giao giữa hai tuyến đường, người ta đếm số lượng phương tiện đi vào hai tuyến đường đó trong một khoảng thời gian cố định. Ký hiệu $X$ và $Y$ là số phương tiện đi vào mỗi tuyến đường trong khoảng thời gian đó và giả sử hàm xác suất đồng thời của $(X, Y)$ là:\n$$p_{X,Y}(x, y) = \\frac{9}{16} \\cdot \\frac{1}{4^{x+y}} \\quad \\text{với } x, y \\in \\mathbb{N}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Hỏi $X$ và $Y$ có độc lập không? Vì sao?"
            },
            {
              "label": "b",
              "text": "Tính xác suất để có ít hơn $4$ phương tiện đi vào hai tuyến đường trong thời gian đó."
            }
          ],
          "givenValues": null,
          "solution": "Hàm xác suất đồng thời: $p_{X,Y}(x, y) = \\frac{9}{16} \\cdot \\frac{1}{4^x} \\cdot \\frac{1}{4^y}$.\n\n**a)** Tính hàm xác suất biên (lề) của $X$:\n$$P(X = x) = \\sum_{y=0}^{\\infty} \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{1}{4^y} = \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{1}{1 - 1/4} = \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{4}{3} = \\frac{3}{4}\\left(\\frac{1}{4}\\right)^x$$\nTương tự cho $Y$:\n$$P(Y = y) = \\frac{3}{4}\\left(\\frac{1}{4}\\right)^y$$\nNhận thấy $p_{X,Y}(x, y) = P(X = x) \\cdot P(Y = y)$ với mọi $x, y \\in \\mathbb{N}$. Do đó, $X$ và $Y$ độc lập.\n\n**b)** Cần tính xác suất $P(X + Y < 4)$. Vì $X, Y \\in \\mathbb{N}$, điều kiện $X + Y < 4$ tương đương $X + Y = k \\in \\{0, 1, 2, 3\\}$.\nVới mỗi tổng $X + Y = k$, có $k + 1$ cặp nghiệm nguyên không âm $(x, y)$:\n- $k = 0$: $1$ cặp $(0,0) \\implies P(X+Y=0) = 1 \\cdot \\frac{9}{16} \\cdot 1 = \\frac{9}{16}$\n- $k = 1$: $2$ cặp $(1,0), (0,1) \\implies P(X+Y=1) = 2 \\cdot \\frac{9}{16} \\cdot \\frac{1}{4} = \\frac{18}{64}$\n- $k = 2$: $3$ cặp $(2,0), (1,1), (0,2) \\implies P(X+Y=2) = 3 \\cdot \\frac{9}{16} \\cdot \\frac{1}{16} = \\frac{27}{256}$\n- $k = 3$: $4$ cặp $(3,0), (2,1), (1,2), (0,3) \\implies P(X+Y=3) = 4 \\cdot \\frac{9}{16} \\cdot \\frac{1}{64} = \\frac{36}{1024}$\n\nTổng xác suất:\n$$P(X + Y < 4) = \\frac{9}{16} + \\frac{18}{64} + \\frac{27}{256} + \\frac{36}{1024} = \\frac{576 + 288 + 108 + 36}{1024} = \\frac{1008}{1024} = \\frac{63}{64} = 0,984375$$",
          "finalAnswer": "a) $X$ và $Y$ độc lập; b) $P(X+Y < 4) = \\frac{63}{64} = 0,984375$",
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d"
        },
        {
          "id": "2025.1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": null,
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy cho tỷ lệ",
            "Kích thước mẫu tối thiểu",
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Một công ty công nghệ vừa ra mắt dòng pin laptop mới thế hệ \"X-Power\". Để đánh giá chất lượng thực tế, phòng kỹ thuật đã tiến hành kiểm tra ngẫu nhiên $100$ viên pin và ghi lại thời gian sử dụng (tính bằng giờ) như bảng dưới đây. Từ mẫu quan sát này, hãy giải quyết các bài toán:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng phân bố thời gian sử dụng pin X-Power (n = 100)",
              "headers": [
                "Thời gian (giờ)",
                "[6-8)",
                "[8-10)",
                "[10-12)",
                "[12-14]"
              ],
              "rows": [
                [
                  "Số viên pin",
                  "8",
                  "32",
                  "37",
                  "23"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy đối xứng với độ tin cậy $95\\%$ cho thời gian sử dụng trung bình của dòng pin mới (sử dụng giá trị giữa các khoảng làm giá trị đại diện)."
            },
            {
              "label": "b",
              "text": "Tìm khoảng tin cậy đối xứng với độ tin cậy $98\\%$ cho tỷ lệ các viên pin đạt tiêu chuẩn \"siêu bền\" (thời gian sử dụng trên $10$ giờ) của dòng pin đó."
            },
            {
              "label": "c",
              "text": "Xác định kích thước mẫu tối thiểu để với độ tin cậy $99\\%$, sai số khi ước lượng thời gian sử dụng pin trung bình không vượt quá $0,25$ giờ."
            },
            {
              "label": "d",
              "text": "Nhà sản xuất quảng cáo rằng thời gian sử dụng trung bình của dòng pin này lớn hơn $10$ giờ. Với mức ý nghĩa $5\\%$, hãy kiểm định xem lời quảng cáo này có cơ sở thống kê hay không?"
            }
          ],
          "givenValues": "Cho các giá trị của hàm phân phối chuẩn tắc $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$: $\\Phi(1,645) = 0,95;\\; \\Phi(1,960) = 0,975;\\; \\Phi(2,326) = 0,99;\\; \\Phi(2,576) = 0,995$.",
          "solution": "Xử lý mẫu số liệu với kích thước $n = 100$ (giá trị đại diện các khoảng là $7, 9, 11, 13$):\n- Trung bình mẫu:\n  $$\\bar{x} = \\frac{7 \\times 8 + 9 \\times 32 + 11 \\times 37 + 13 \\times 23}{100} = \\frac{1050}{100} = 10,5 \\text{ (giờ)}$$\n- Độ lệch chuẩn mẫu hiệu chỉnh:\n  $$s = \\sqrt{\\frac{1}{99}\\left[8(7 - 10,5)^2 + 32(9 - 10,5)^2 + 37(11 - 10,5)^2 + 23(13 - 10,5)^2\\right]} = \\sqrt{\\frac{323}{99}} \\approx 1,8063 \\text{ (giờ)}$$\n\n**a)** Khoảng tin cậy $95\\%$ cho thời gian trung bình:\n$\\gamma = 0,95 \\implies \\alpha/2 = 0,025$. Tra bảng $\\Phi(1,960) = 0,975 \\implies z_{\\alpha/2} = 1,960$.\nSai số giới hạn: $E = 1,960 \\times \\frac{1,8063}{\\sqrt{100}} \\approx 0,3540$.\nKhoảng tin cậy là $(10,5 - 0,3540;\\; 10,5 + 0,3540) = (10,146;\\; 10,854)$ giờ.\n\n**b)** Khoảng tin cậy $98\\%$ cho tỷ lệ pin \"siêu bền\" ($> 10$ giờ):\nSố pin siêu bền $n_A = 37 + 23 = 60 \\implies$ tỷ lệ mẫu $f = \\frac{60}{100} = 0,6$.\n$\\gamma = 0,98 \\implies \\alpha/2 = 0,01$. Tra bảng $\\Phi(2,326) = 0,99 \\implies z_{\\alpha/2} = 2,326$.\nSai số giới hạn: $\\varepsilon = 2,326 \\times \\sqrt{\\frac{0,6 \\times 0,4}{100}} \\approx 0,1140$.\nKhoảng tin cậy là $(0,6 - 0,1140;\\; 0,6 + 0,1140) = (0,486;\\; 0,714)$.\n\n**c)** Kích thước mẫu tối thiểu để sai số $\\le 0,25$ giờ với độ tin cậy $99\\%$:\n$\\gamma = 0,99 \\implies \\alpha/2 = 0,005$. Tra bảng $\\Phi(2,576) = 0,995 \\implies z_{\\alpha/2} = 2,576$.\n$$n \\ge \\left(\\frac{z_{\\alpha/2} \\cdot s}{E}\\right)^2 = \\left(\\frac{2,576 \\times 1,8063}{0,25}\\right)^2 \\approx (18,6117)^2 \\approx 346,4$$\nVậy cần lấy mẫu tối thiểu là $347$ viên pin.\n\n**d)** Kiểm định giả thuyết $H_0: \\mu = 10$ với đối thuyết $H_1: \\mu > 10$, mức ý nghĩa $\\alpha = 0,05 \\implies z_\\alpha = 1,645$.\nGiá trị quan sát:\n$$U_{qs} = \\frac{\\bar{x} - 10}{s}\\sqrt{n} = \\frac{10,5 - 10}{1,8063} \\times 10 \\approx 2,768$$\nVì $U_{qs} = 2,768 > 1,645$ nên bác bỏ $H_0$, chấp nhận $H_1$.\nKết luận: Lời quảng cáo của nhà sản xuất có cơ sở thống kê ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "a) $(10,146;\\; 10,854)$ giờ; b) $(0,486;\\; 0,714)$; c) $347$ viên pin; d) Có cơ sở thống kê ($U_{qs} \\approx 2,768 > 1,645$)",
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation"
        }
      ],
      "appendix": null
    },
    {
      "id": "2025.1-mi2020-de2",
      "semester": "2025.1",
      "courseCode": "MI2020",
      "title": "Đề 2 - 2025.1 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2020-de2",
      "questions": [
        {
          "id": "2025.1-mi2020-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất biến cố",
            "Hệ thống độc lập",
            "Công thức Bayes"
          ],
          "statement": "Trong một hệ thống, điện được đưa từ $H$ tới $K$ thông qua các trạm biến áp $A, B, C, D$ và $E$ như hình vẽ. Biết các trạm này hoạt động độc lập và xác suất để mỗi trạm $A$ hoặc $B$ xảy ra sự cố là $0,03$; xác suất để mỗi trạm $C, D$ hoặc $E$ xảy ra sự cố là $0,01$.",
          "images": [
            {
              "localPath": "images/2025.1-q1.png",
              "sourceUrl": "",
              "alt": "Sơ đồ hệ thống truyền tải điện từ H đến K gồm nhánh trên (A nối tiếp B) song song với nhánh dưới (C nối tiếp D nối tiếp E)"
            }
          ],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để hệ hoạt động bình thường (điện đưa được từ $H$ đến $K$)."
            },
            {
              "label": "b",
              "text": "Nếu biết hệ đang xảy ra sự cố, xác suất để trạm $B$ xảy ra sự cố là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A, B, C, D, E$ là biến cố các trạm tương ứng bị sự cố ($P(A) = P(B) = 0,03$; $P(C) = P(D) = P(E) = 0,01$).\n- Nhánh trên ($T$) bình thường: $P(T) = (1 - 0,03)^2 = 0,9409 \\implies P(\\overline{T}) = 0,0591$.\n- Nhánh dưới ($D$) bình thường: $P(D) = (1 - 0,01)^3 = 0,970299 \\implies P(\\overline{D}) = 0,029701$.\n\n**(a)** Xác suất hệ xảy ra sự cố (cả 2 nhánh đều sự cố):\n$$P(\\overline{H}) = P(\\overline{T})P(\\overline{D}) = 0,0591 \\times 0,029701 \\approx 0,001755 \\implies P(H) = 1 - P(\\overline{H}) \\approx 0,9982$$\n\n**(b)** Vì $B$ sự cố kéo theo nhánh trên sự cố ($\\overline{T}$), nên $B \\cap \\overline{H} = B \\cap \\overline{D}$:\n$$P(B \\mid \\overline{H}) = \\frac{P(B)P(\\overline{D})}{P(\\overline{T})P(\\overline{D})} = \\frac{P(B)}{P(\\overline{T})} = \\frac{0,03}{0,0591} = \\frac{100}{197} \\approx 0,5076$$",
          "finalAnswer": "(a) $P(H) \\approx 0,9982$; (b) $\\frac{100}{197} \\approx 0,5076$"
        },
        {
          "id": "2025.1-mi2020-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Biến ngẫu nhiên liên tục",
            "Hàm mật độ xác suất",
            "Phân phối nhị thức"
          ],
          "statement": "Thời gian lắp ráp một linh kiện ở một nhà máy (đơn vị: phút) là biến ngẫu nhiên $X$ có hàm mật độ xác suất $f(x) = k(4x - x^2)$ với $0 < x < 4$ và $f(x) = 0$ khi $x \\notin (0, 4)$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính thời gian trung bình để lắp ráp xong một linh kiện tại nhà máy."
            },
            {
              "label": "b",
              "text": "Trong số $1000$ linh kiện sản xuất từ nhà máy, khả năng cao nhất có bao nhiêu sản phẩm được lắp xong trong khoảng thời gian trên $1$ phút."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Tìm hằng số $k$:\n$$\\int_0^4 k(4x - x^2)\\,dx = k\\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = \\frac{32}{3}k = 1 \\implies k = \\frac{3}{32}$$\nThời gian trung bình:\n$$E(X) = \\frac{3}{32}\\int_0^4 (4x^2 - x^3)\\,dx = \\frac{3}{32}\\left[\\frac{4x^3}{3} - \\frac{x^4}{4}\\right]_0^4 = \\frac{3}{32}\\cdot\\frac{64}{3} = 2 \\text{ (phút)}$$\n\n**(b)** Xác suất $1$ linh kiện lắp xong trên $1$ phút:\n$$p = P(X > 1) = \\frac{3}{32}\\int_1^4 (4x - x^2)\\,dx = \\frac{3}{32}\\left[2x^2 - \\frac{x^3}{3}\\right]_1^4 = \\frac{27}{32}$$\nGọi $Y$ là số linh kiện lắp xong trên $1$ phút trong $1000$ linh kiện $\\implies Y \\sim B\\!\\left(1000;\\; \\frac{27}{32}\\right)$.\nSố sản phẩm có khả năng cao nhất ($Y_0 = \\mathrm{Mod}(Y)$) thỏa:\n$$np - q \\le Y_0 \\le np + p \\iff 1000\\cdot\\frac{27}{32} - \\frac{5}{32} \\le Y_0 \\le 1000\\cdot\\frac{27}{32} + \\frac{27}{32} \\iff 843,59 \\le Y_0 \\le 844,59 \\implies Y_0 = 844$$",
          "finalAnswer": "(a) $E(X) = 2$ phút; (b) $844$ sản phẩm"
        },
        {
          "id": "2025.1-mi2020-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều rời rạc",
            "Tính độc lập",
            "Xác suất tổng"
          ],
          "statement": "Để thiết kế hoạt động của đèn giao thông tại một nút giao giữa hai tuyến đường, người ta đếm số lượng phương tiện đi vào hai tuyến đường đó trong một khoảng thời gian cố định. Ký hiệu $X$ và $Y$ là số phương tiện đi vào mỗi tuyến đường trong khoảng thời gian đó và giả sử hàm xác suất đồng thời của $(X, Y)$ là $p_{X,Y}(x, y) = \\frac{16}{25}\\cdot\\frac{1}{5^{x+y}}$ với $x, y \\in \\mathbb{N}$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Hỏi $X$ và $Y$ có độc lập không? Vì sao?"
            },
            {
              "label": "b",
              "text": "Tính xác suất để có ít hơn $4$ phương tiện đi vào hai tuyến đường trong thời gian đó."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Phân phối biên của $X$:\n$$p_X(x) = \\sum_{y=0}^{\\infty} \\frac{16}{25}\\cdot\\frac{1}{5^x}\\cdot\\frac{1}{5^y} = \\frac{16}{25}\\cdot\\frac{1}{5^x}\\cdot\\frac{1}{1 - 1/5} = \\frac{4}{5}\\cdot\\frac{1}{5^x}$$\nTương tự $p_Y(y) = \\frac{4}{5}\\cdot\\frac{1}{5^y}$. Vì $p_{X,Y}(x, y) = p_X(x)p_Y(y)$ với mọi $x, y \\in \\mathbb{N}$ nên $X$ và $Y$ **độc lập**.\n\n**(b)** Với mỗi $n = X + Y \\in \\{0, 1, 2, 3\\}$ có đúng $n + 1$ cặp $(x, y) \\in \\mathbb{N}^2$:\n$$P(X + Y < 4) = \\sum_{n=0}^{3} (n + 1)\\frac{16}{25}\\cdot\\frac{1}{5^n} = \\frac{16}{25}\\left(1 + \\frac{2}{5} + \\frac{3}{25} + \\frac{4}{125}\\right) = \\frac{3104}{3125} = 0,99328$$",
          "finalAnswer": "(a) $X$ và $Y$ độc lập; (b) $\\frac{3104}{3125} = 0,99328$"
        },
        {
          "id": "2025.1-mi2020-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 4,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy cho tỷ lệ",
            "Kích thước mẫu tối thiểu",
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Bộ phận kiểm định chất lượng của một nhà máy sản xuất bóng đèn LED muốn đánh giá tuổi thọ trung bình của một loại bóng đèn mới sản xuất. Họ tiến hành thử nghiệm ngẫu nhiên trên $100$ bóng đèn mới và ghi lại tuổi thọ (đơn vị: nghìn giờ) như sau. Từ mẫu quan sát này, hãy giải quyết các bài toán dưới đây.",
          "images": [],
          "tables": [
            {
              "caption": "Bảng tuổi thọ 100 bóng đèn LED (nghìn giờ)",
              "headers": [
                "Tuổi thọ (nghìn giờ)",
                "[12-16)",
                "[16-20)",
                "[20-24)",
                "[24-28]"
              ],
              "rows": [
                [
                  "Số bóng đèn",
                  "10",
                  "35",
                  "40",
                  "15"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy đối xứng với độ tin cậy $95\\%$ của tuổi thọ trung bình của loại bóng đèn mới (sử dụng giá trị giữa các khoảng làm giá trị đại diện để tính toán các tham số mẫu)."
            },
            {
              "label": "b",
              "text": "Những bóng đèn có tuổi thọ từ $20$ nghìn giờ trở lên được xếp loại A. Tìm khoảng tin cậy đối xứng với độ tin cậy $99\\%$ của tỷ lệ bóng đèn đạt loại A của loại bóng đèn mới."
            },
            {
              "label": "c",
              "text": "Cần phải lấy số lượng mẫu ít nhất là bao nhiêu để với độ tin cậy $96\\%$, sai số khi ước lượng tuổi thọ trung bình của bóng đèn mới không vượt quá $500$ giờ ($0,5$ nghìn giờ)?"
            },
            {
              "label": "d",
              "text": "Giám đốc kỹ thuật khẳng định rằng tuổi thọ trung bình của loại bóng đèn này lớn hơn $20$ nghìn giờ. Với mức ý nghĩa $5\\%$, hãy kiểm định xem khẳng định này có cơ sở thống kê hay không?"
            }
          ],
          "givenValues": "Cho các giá trị của hàm phân phối chuẩn tắc $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$: $\\Phi(1,645) = 0,95;\\; \\Phi(1,96) = 0,975;\\; \\Phi(2,054) = 0,98;\\; \\Phi(2,576) = 0,995$.",
          "solution": "Giá trị đại diện các khoảng là $14,\\; 18,\\; 22,\\; 26$ ($n = 100$):\n- $\\overline{x} = \\frac{10(14) + 35(18) + 40(22) + 15(26)}{100} = 20,4$ (nghìn giờ).\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s \\approx 3,458$ (nghìn giờ).\n\n**(a)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{3,458}{10} \\approx 0,678 \\implies (19,722;\\; 21,078) \\text{ nghìn giờ}$$\n\n**(b)** Tỷ lệ bóng loại A ($\\ge 20$ nghìn giờ): $\\hat{f} = \\frac{40 + 15}{100} = 0,55$. Độ tin cậy $99\\%$ ($z_{0,005} = 2,576$):\n$$\\varepsilon_p = 2,576\\sqrt{\\frac{0,55 \\cdot 0,45}{100}} \\approx 0,1282 \\implies (0,4218;\\; 0,6782)$$\n\n**(c)** Độ tin cậy $96\\% \\implies \\alpha/2 = 0,02 \\implies z_{0,02} = 2,054$; sai số $\\varepsilon = 0,5$ nghìn giờ (= $500$ giờ; *bản PDF gốc in nhầm thành \"500 nghìn giờ\"*):\n$$n \\ge \\left(\\frac{2,054 \\times 3,458}{0,5}\\right)^2 \\approx 201,83 \\implies n \\ge 202 \\text{ bóng đèn}$$\n\n**(d)** Kiểm định $H_0: \\mu = 20$ với $H_1: \\mu > 20$ ($\\alpha = 0,05 \\implies z_{0,05} = 1,645$):\n$$z_{qs} = \\frac{20,4 - 20}{3,458}\\sqrt{100} \\approx 1,1566 < 1,645$$\nChưa bác bỏ $H_0$: Chưa đủ cơ sở thống kê khẳng định tuổi thọ trung bình lớn hơn $20$ nghìn giờ.",
          "finalAnswer": "(a) $(19,722;\\; 21,078)$ nghìn giờ; (b) $(0,4218;\\; 0,6782)$; (c) $n \\ge 202$; (d) Chưa đủ cơ sở ($z_{qs} \\approx 1,1566 < 1,645$)"
        }
      ],
      "appendix": null
    },
    {
      "id": "2025.1-mi2020e-test1",
      "semester": "2025.1",
      "courseCode": "MI2020E",
      "title": "Test 1 - 2025.1 - MI2020E",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020E — English)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2020e-test1",
      "questions": [
        {
          "id": "2025.1-mi2020e-test1-q1",
          "number": 1,
          "label": "Problem 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất toàn phần",
            "Công thức Bayes",
            "IDS Sensitivity & Specificity"
          ],
          "statement": "An intrusion detection system (IDS) monitors incoming traffic. On any given hour, the prior probability that there is a real intrusion is $1\\%$. The IDS raises an alert when it detects suspicious activity. The IDS has the true positive rate of $90\\%$ (sensitivity: the probability that the IDS raises an alert given that there is a real intrusion) and the true negative rate of $98\\%$ (specificity: the probability that the IDS does not raise an alert given that there is not a real intrusion).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the probability that neither there is a real intrusion nor the IDS raises an alert."
            },
            {
              "label": "b",
              "text": "Find the probability that the IDS raises an alert."
            },
            {
              "label": "c",
              "text": "Given that the IDS has raised an alert, what is the probability that there is actually a real intrusion?"
            }
          ],
          "givenValues": null,
          "solution": "Let $I$ be the event of a real intrusion ($P(I) = 0.01,\\; P(\\overline{I}) = 0.99$) and $A$ be the event that the IDS raises an alert.\nGiven: $P(A \\mid I) = 0.90$ and $P(\\overline{A} \\mid \\overline{I}) = 0.98 \\implies P(A \\mid \\overline{I}) = 0.02$.\n\n**(a)** Probability of neither intrusion nor alert:\n$$P(\\overline{I} \\cap \\overline{A}) = P(\\overline{I})\\cdot P(\\overline{A} \\mid \\overline{I}) = 0.99 \\times 0.98 = 0.9702$$\n\n**(b)** By the Law of Total Probability:\n$$P(A) = P(I)P(A \\mid I) + P(\\overline{I})P(A \\mid \\overline{I}) = 0.01(0.90) + 0.99(0.02) = 0.009 + 0.0198 = 0.0288$$\n\n**(c)** By Bayes' Theorem:\n$$P(I \\mid A) = \\frac{P(I)P(A \\mid I)}{P(A)} = \\frac{0.009}{0.0288} = \\frac{5}{16} = 0.3125$$",
          "finalAnswer": "(a) $0.9702$; (b) $0.0288$; (c) $0.3125$"
        },
        {
          "id": "2025.1-mi2020e-test1-q2",
          "number": 2,
          "label": "Problem 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Kỳ vọng",
            "Ra quyết định tối ưu"
          ],
          "statement": "A laboratory is funded to detect a trace element in a food sample. The laboratory can conduct up to three experiments, with adaptive funding and success probabilities depending on previous outcomes:\n- Experiment 1: Cost $20$ million VND; Probability of success $0.6$.\n- Experiment 2 (only if Experiment 1 fails): Additional funding $25$ million VND; Probability of success $0.7$.\n- Experiment 3 (only if Experiments 1 and 2 both fail): Additional funding $25$ million VND; Probability of success $0.75$.\n\nIf the laboratory fails in all three experiments, the project is terminated. Let $X$ be the total amount of money the laboratory has spent.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the probability distribution table of $X$ and compute the expected amount of money spent by the laboratory."
            },
            {
              "label": "b",
              "text": "Assume that before Experiment 3, the laboratory may choose not to continue, incurring no further cost but accepting failure. Determine whether continuing to Experiment 3 is optimal if a successful detection yields a scientific benefit valued at $100$ million VND."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Total spending $X$ (million VND) takes values in $\\{20, 45, 70\\}$:\n- $P(X = 20) = P(\\text{Exp 1 succeeds}) = 0.6$\n- $P(X = 45) = P(\\text{Exp 1 fails, Exp 2 succeeds}) = 0.4 \\times 0.7 = 0.28$\n- $P(X = 70) = P(\\text{Exp 1 and Exp 2 both fail}) = 0.4 \\times 0.3 = 0.12$\n\n| $X$ (million VND) | $20$ | $45$ | $70$ |\n| --- | --- | --- | --- |\n| $P(X = x)$ | $0.60$ | $0.28$ | $0.12$ |\n\nExpected spending:\n$$E(X) = 20(0.6) + 45(0.28) + 70(0.12) = 12 + 12.6 + 8.4 = 33 \\text{ million VND}$$\n\n**(b)** Before Experiment 3, previous costs ($45$M) are sunk. Comparing marginal expected net payoffs:\n- Stop: marginal expected net payoff $= 0$.\n- Continue to Experiment 3: marginal expected net payoff $= 0.75 \\times 100 - 25 = 75 - 25 = +50$ million VND $> 0$.\n\nTherefore, **continuing to Experiment 3 is optimal**.",
          "finalAnswer": "(a) $P(20)=0.6,\\; P(45)=0.28,\\; P(70)=0.12;\\; E(X) = 33$ million VND; (b) Optimal to continue (expected net gain $+50$M VND)"
        },
        {
          "id": "2025.1-mi2020e-test1-q3",
          "number": 3,
          "label": "Problem 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Hàm mật độ biên",
            "Kỳ vọng có điều kiện"
          ],
          "statement": "Suppose a company analyzes user engagement during a short advertising campaign. Let $X$ be the normalized engagement score ($0 < X < 1$) and $Y$ be the normalized cognitive load index ($0 < Y < 0.5$). Users remain engaged only if $X > 2Y$. Assume that $(X, Y)$ has the joint probability density function:\n$$f(x, y) = \\begin{cases} c(2x + y) & \\text{if } 0 < 2y < x < 1, \\\\ 0 & \\text{otherwise.} \\end{cases}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the normalizing constant $c$."
            },
            {
              "label": "b",
              "text": "Compute the average normalized cognitive load index given that the normalized engagement score is $\\frac{2}{3}$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Over $0 < x < 1$ and $0 < y < x/2$:\n$$f_X(x) = \\int_0^{x/2} c(2x + y)\\,dy = c\\left[2xy + \\frac{y^2}{2}\\right]_0^{x/2} = c\\left(x^2 + \\frac{x^2}{8}\\right) = \\frac{9c}{8}x^2$$\nNormalization:\n$$\\int_0^1 \\frac{9c}{8}x^2\\,dx = \\frac{3c}{8} = 1 \\implies c = \\frac{8}{3}$$\n\n**(b)** Conditional density of $Y \\mid X = x$ ($0 < y < x/2$):\n$$f_{Y \\mid X}(y \\mid x) = \\frac{c(2x + y)}{\\frac{9c}{8}x^2} = \\frac{8(2x + y)}{9x^2}$$\nConditional expectation:\n$$E(Y \\mid X = x) = \\frac{8}{9x^2}\\int_0^{x/2} (2xy + y^2)\\,dy = \\frac{8}{9x^2}\\left[xy^2 + \\frac{y^3}{3}\\right]_0^{x/2} = \\frac{8}{9x^2}\\cdot\\frac{7x^3}{24} = \\frac{7x}{27}$$\nAt $x = \\frac{2}{3}$:\n$$E\\!\\left(Y \\,\\middle|\\, X = \\frac{2}{3}\\right) = \\frac{7}{27}\\cdot\\frac{2}{3} = \\frac{14}{81} \\approx 0.1728$$",
          "finalAnswer": "(a) $c = \\frac{8}{3}$; (b) $E(Y \\mid X = 2/3) = \\frac{14}{81} \\approx 0.1728$"
        },
        {
          "id": "2025.1-mi2020e-test1-q4",
          "number": 4,
          "label": "Problem 4",
          "points": 4,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Ước lượng hợp lý cực đại (MLE)",
            "Khoảng tin cậy cho kỳ vọng",
            "Kiểm định kỳ vọng",
            "Sai lầm loại II (β)"
          ],
          "statement": "After an advertising campaign aimed at increasing long-distance telephone usage, a random sample of $20$ household bills was taken. The data are given as follows:\n$19.61,\\; 20.14,\\; 19.57,\\; 19.26,\\; 14.03,\\; 19.24,\\; 15.98,\\; 24.85,\\; 26.00,\\; 19.46,\\; 18.29,\\; 16.91,\\; 26.15,\\; 19.64,\\; 16.75,\\; 20.52,\\; 25.47,\\; 18.19,\\; 12.56,\\; 28.47$.\nAssume that the monthly long-distance telephone bill is normally distributed with a mean of $\\mu$ and a standard deviation of $\\sigma = 3.87$ USD.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the point estimator of $\\mu$ by the maximum likelihood estimation method and prove that it is unbiased."
            },
            {
              "label": "b",
              "text": "Find a $95\\%$ confidence interval estimate of $\\mu$."
            },
            {
              "label": "c",
              "text": "Past experience indicates that before the advertising campaign, the mean monthly long-distance telephone bill was $17.85$ USD. Do the data allow us to infer that the campaign was successful at level of significance $\\alpha = 1\\%$?"
            },
            {
              "label": "d",
              "text": "Find the probability of type II error $\\beta$ as a function of $\\mu$ and $\\alpha$ and prove that if the level of significance $\\alpha$ increases then $\\beta$ will decrease."
            }
          ],
          "givenValues": "Given: $z_{0.01} = 2.326;\\; z_{0.05} = 1.645;\\; z_{0.025} = 1.96$ and $t_{19;\\,0.1} = 1.33;\\; t_{19;\\,0.05} = 1.73;\\; t_{19;\\,0.025} = 2.09$.",
          "solution": "From the sample ($n = 20$, known $\\sigma = 3.87$): $\\overline{x} = \\frac{401.09}{20} = 20.0545$ USD.\n\n**(a) Maximum Likelihood Estimator (MLE) & Unbiasedness:**\nLog-likelihood function for $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} N(\\mu, \\sigma^2)$:\n$$\\ell(\\mu) = -\\frac{n}{2}\\ln(2\\pi\\sigma^2) - \\frac{1}{2\\sigma^2}\\sum_{i=1}^n (X_i - \\mu)^2$$\nSetting $\\ell'(\\mu) = \\frac{1}{\\sigma^2}\\sum_{i=1}^n (X_i - \\mu) = 0 \\implies \\hat{\\mu} = \\overline{X} = \\frac{1}{n}\\sum_{i=1}^n X_i$ (and $\\ell''(\\mu) = -\\frac{n}{\\sigma^2} < 0$, so global maximum).\nUnbiasedness: $E(\\hat{\\mu}) = \\frac{1}{n}\\sum_{i=1}^n E(X_i) = \\frac{n\\mu}{n} = \\mu$.\n\n**(b)** $95\\%$ CI for $\\mu$ ($z_{0.025} = 1.96$):\n$$\\varepsilon = 1.96\\cdot\\frac{3.87}{\\sqrt{20}} \\approx 1.6961 \\implies (18.3584;\\; 21.7506) \\text{ USD}$$\n\n**(c)** Test $H_0: \\mu = 17.85$ vs $H_1: \\mu > 17.85$ ($\\alpha = 0.01 \\implies W_{0.01} = (2.326; +\\infty)$):\n$$Z_{qs} = \\frac{20.0545 - 17.85}{3.87 / \\sqrt{20}} \\approx 2.5475 > 2.326$$\nReject $H_0$: Yes, at $\\alpha = 1\\%$ there is sufficient evidence that the campaign was successful.\n\n**(d)** We reject $H_0$ when $\\overline{X} > \\mu_0 + z_\\alpha\\frac{\\sigma}{\\sqrt{n}}$. Hence for true $\\mu > \\mu_0$, the Type II error probability is:\n$$\\beta(\\mu, \\alpha) = P_\\mu\\!\\left(\\overline{X} \\le \\mu_0 + z_\\alpha\\frac{\\sigma}{\\sqrt{n}}\\right) = \\Phi\\!\\left(z_\\alpha - \\frac{\\mu - \\mu_0}{\\sigma/\\sqrt{n}}\\right)$$\nSince $\\Phi$ is strictly increasing and $z_\\alpha = \\Phi^{-1}(1 - \\alpha)$ strictly decreases as $\\alpha$ increases, $z_\\alpha - \\frac{\\mu - \\mu_0}{\\sigma/\\sqrt{n}}$ decreases, so $\\beta(\\mu, \\alpha)$ strictly **decreases**.",
          "finalAnswer": "(a) $\\hat{\\mu} = \\overline{X}$; (b) $(18.3584;\\; 21.7506)$ USD; (c) Successful ($Z_{qs} \\approx 2.5475 > 2.326$); (d) $\\beta(\\mu, \\alpha) = \\Phi\\!\\left(z_\\alpha - \\frac{\\mu - \\mu_0}{\\sigma/\\sqrt{n}}\\right)$"
        }
      ],
      "appendix": null
    },
    {
      "id": "2025.1-mi2020e-test2",
      "semester": "2025.1",
      "courseCode": "MI2020E",
      "title": "Test 2 - 2025.1 - MI2020E",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020E — English)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2020e-test2",
      "questions": [
        {
          "id": "2025.1-mi2020e-test2-q1",
          "number": 1,
          "label": "Problem 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất toàn phần",
            "Công thức Bayes",
            "IDS Sensitivity & Specificity"
          ],
          "statement": "An intrusion detection system (IDS) monitors incoming traffic. On any given hour, the prior probability that there is a real intrusion is $2\\%$. The IDS raises an alert when it detects suspicious activity. The IDS has the true positive rate of $92\\%$ (sensitivity) and the true negative rate of $95\\%$ (specificity).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the probability that neither there is a real intrusion nor the IDS raises an alert."
            },
            {
              "label": "b",
              "text": "Find the probability that the IDS raises an alert."
            },
            {
              "label": "c",
              "text": "Given that the IDS has raised an alert, what is the probability that there is actually a real intrusion?"
            }
          ],
          "givenValues": null,
          "solution": "Let $I$ be a real intrusion ($P(I) = 0.02,\\; P(\\overline{I}) = 0.98$) and $A$ be an alert ($P(A \\mid I) = 0.92,\\; P(\\overline{A} \\mid \\overline{I}) = 0.95 \\implies P(A \\mid \\overline{I}) = 0.05$).\n\n**(a)** $P(\\overline{I} \\cap \\overline{A}) = 0.98 \\times 0.95 = 0.9310$.\n\n**(b)** $P(A) = 0.02(0.92) + 0.98(0.05) = 0.0184 + 0.0490 = 0.0674$.\n\n**(c)** $P(I \\mid A) = \\frac{0.0184}{0.0674} = \\frac{92}{337} \\approx 0.2730$.",
          "finalAnswer": "(a) $0.9310$; (b) $0.0674$; (c) $\\frac{92}{337} \\approx 0.2730$"
        },
        {
          "id": "2025.1-mi2020e-test2-q2",
          "number": 2,
          "label": "Problem 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Kỳ vọng",
            "Ra quyết định tối ưu"
          ],
          "statement": "A laboratory is funded to detect a trace element in a food sample. The laboratory can conduct up to three experiments, with adaptive funding and success probabilities depending on previous outcomes:\n- Experiment 1: Cost $30$ million VND; Probability of success $0.6$.\n- Experiment 2 (only if Experiment 1 fails): Additional funding $35$ million VND; Probability of success $0.65$.\n- Experiment 3 (only if Experiments 1 and 2 both fail): Additional funding $35$ million VND; Probability of success $0.7$.\n\nIf the laboratory fails in all three experiments, the project is terminated. Let $X$ be the total amount of money the laboratory has spent.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the probability distribution table of $X$ and compute the expected amount of money spent by the laboratory."
            },
            {
              "label": "b",
              "text": "Assume that before Experiment 3, the laboratory may choose not to continue, incurring no further cost but accepting failure. Determine whether continuing to Experiment 3 is optimal if a successful detection yields a scientific benefit valued at $110$ million VND."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** $X \\in \\{30, 65, 100\\}$ million VND:\n- $P(X = 30) = 0.6$\n- $P(X = 65) = 0.4 \\times 0.65 = 0.26$\n- $P(X = 100) = 0.4 \\times 0.35 = 0.14$\n\n| $X$ (million VND) | $30$ | $65$ | $100$ |\n| --- | --- | --- | --- |\n| $P(X = x)$ | $0.60$ | $0.26$ | $0.14$ |\n\n$$E(X) = 30(0.6) + 65(0.26) + 100(0.14) = 18 + 16.9 + 14 = 48.9 \\text{ million VND}$$\n\n**(b)** Marginal expected net payoff of continuing to Experiment 3:\n$$0.7 \\times 110 - 35 = 77 - 35 = +42 \\text{ million VND} > 0$$\nThus, **continuing to Experiment 3 is optimal**.",
          "finalAnswer": "(a) $P(30)=0.6,\\; P(65)=0.26,\\; P(100)=0.14;\\; E(X) = 48.9$ million VND; (b) Optimal to continue ($+42$M VND)"
        },
        {
          "id": "2025.1-mi2020e-test2-q3",
          "number": 3,
          "label": "Problem 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Hàm mật độ biên",
            "Kỳ vọng có điều kiện"
          ],
          "statement": "Suppose a company analyzes user engagement during a short advertising campaign ($0 < X < 1$, $0 < Y < 0.5$, $X > 2Y$). Assume that $(X, Y)$ has the joint probability density function:\n$$f(x, y) = \\begin{cases} c(x + 2y) & \\text{if } 0 < 2y < x < 1, \\\\ 0 & \\text{otherwise.} \\end{cases}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the normalizing constant $c$."
            },
            {
              "label": "b",
              "text": "Compute the average normalized cognitive load index given that the normalized engagement score is $\\frac{1}{3}$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Over $0 < x < 1,\\; 0 < y < x/2$:\n$$f_X(x) = \\int_0^{x/2} c(x + 2y)\\,dy = c\\left[xy + y^2\\right]_0^{x/2} = \\frac{3c}{4}x^2$$\n$$\\int_0^1 \\frac{3c}{4}x^2\\,dx = \\frac{c}{4} = 1 \\implies c = 4$$\n\n**(b)** Conditional density $f_{Y \\mid X}(y \\mid x) = \\frac{4(x + 2y)}{3x^2}$ for $0 < y < x/2$:\n$$E(Y \\mid X = x) = \\frac{4}{3x^2}\\int_0^{x/2} (xy + 2y^2)\\,dy = \\frac{4}{3x^2}\\left[\\frac{xy^2}{2} + \\frac{2y^3}{3}\\right]_0^{x/2} = \\frac{4}{3x^2}\\cdot\\frac{5x^3}{24} = \\frac{5x}{18}$$\nAt $x = \\frac{1}{3}$: $E\\!\\left(Y \\,\\middle|\\, X = \\frac{1}{3}\\right) = \\frac{5}{54} \\approx 0.0926$.",
          "finalAnswer": "(a) $c = 4$; (b) $E(Y \\mid X = 1/3) = \\frac{5}{54} \\approx 0.0926$"
        },
        {
          "id": "2025.1-mi2020e-test2-q4",
          "number": 4,
          "label": "Problem 4",
          "points": 4,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Ước lượng hợp lý cực đại (MLE)",
            "Khoảng tin cậy cho kỳ vọng",
            "Kiểm định kỳ vọng",
            "Sai lầm loại II (β)"
          ],
          "statement": "After an advertising campaign aimed at increasing long-distance telephone usage, a random sample of $20$ household bills was taken:\n$19.61,\\; 20.14,\\; 19.57,\\; 19.26,\\; 14.03,\\; 19.24,\\; 15.98,\\; 24.85,\\; 26.00,\\; 19.46,\\; 18.29,\\; 16.91,\\; 26.15,\\; 19.64,\\; 16.75,\\; 20.52,\\; 25.47,\\; 18.19,\\; 12.56,\\; 28.47$.\nAssume that the monthly long-distance telephone bill is normally distributed with a mean of $\\mu$ and a standard deviation of $\\sigma = 3.78$ USD.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Find the point estimator of $\\mu$ by the maximum likelihood estimation method and prove that it is unbiased."
            },
            {
              "label": "b",
              "text": "Find a $90\\%$ confidence interval estimate of $\\mu$."
            },
            {
              "label": "c",
              "text": "Past experience indicates that before the advertising campaign, the mean monthly long-distance telephone bill was $22.85$ USD. Do the data allow us to infer that the campaign was a failure at level of significance $\\alpha = 5\\%$?"
            },
            {
              "label": "d",
              "text": "Find the probability of type II error $\\beta$ as a function of $\\mu$ and $\\alpha$ and prove that if the level of significance $\\alpha$ decreases then $\\beta$ will increase."
            }
          ],
          "givenValues": "Given: $z_{0.1} = 1.28;\\; z_{0.05} = 1.645;\\; z_{0.025} = 1.96$ and $t_{19;\\,0.1} = 1.33;\\; t_{19;\\,0.05} = 1.73;\\; t_{19;\\,0.025} = 2.09$.",
          "solution": "Sample mean ($n = 20$, known $\\sigma = 3.78$): $\\overline{x} = 20.0545$ USD.\n\n**(a)** Maximizing $\\ell(\\mu) = -\\frac{n}{2}\\ln(2\\pi\\sigma^2) - \\frac{1}{2\\sigma^2}\\sum_{i=1}^n (X_i - \\mu)^2$ gives $\\hat{\\mu} = \\overline{X}$, with $E(\\overline{X}) = \\mu$ (unbiased).\n\n**(b)** $90\\%$ CI ($z_{0.05} = 1.645$):\n$$\\varepsilon = 1.645\\cdot\\frac{3.78}{\\sqrt{20}} \\approx 1.3904 \\implies (18.6641;\\; 21.4449) \\text{ USD}$$\n\n**(c)** Test $H_0: \\mu = 22.85$ vs $H_1: \\mu < 22.85$ ($\\alpha = 0.05 \\implies W_{0.05} = (-\\infty;\\; -1.645)$):\n$$Z_{qs} = \\frac{20.0545 - 22.85}{3.78 / \\sqrt{20}} \\approx -3.3074 < -1.645$$\nReject $H_0$: Yes, at $\\alpha = 5\\%$ we infer that the mean bill is significantly below $22.85$ USD (the campaign failed).\n\n**(d)** We reject $H_0$ when $\\overline{X} < \\mu_0 - z_\\alpha\\frac{\\sigma}{\\sqrt{n}}$. For true $\\mu < \\mu_0$:\n$$\\beta(\\mu, \\alpha) = P_\\mu\\!\\left(\\overline{X} \\ge \\mu_0 - z_\\alpha\\frac{\\sigma}{\\sqrt{n}}\\right) = 1 - \\Phi\\!\\left(\\frac{\\mu_0 - \\mu}{\\sigma/\\sqrt{n}} - z_\\alpha\\right) = \\Phi\\!\\left(z_\\alpha - \\frac{\\mu_0 - \\mu}{\\sigma/\\sqrt{n}}\\right)$$\nAs $\\alpha$ decreases, $z_\\alpha = \\Phi^{-1}(1 - \\alpha)$ strictly increases, so $z_\\alpha - \\frac{\\mu_0 - \\mu}{\\sigma/\\sqrt{n}}$ increases and $\\beta(\\mu, \\alpha)$ strictly **increases**.",
          "finalAnswer": "(a) $\\hat{\\mu} = \\overline{X}$; (b) $(18.6641;\\; 21.4449)$ USD; (c) Failed ($Z_{qs} \\approx -3.3074 < -1.645$); (d) $\\beta(\\mu, \\alpha) = \\Phi\\!\\left(z_\\alpha - \\frac{\\mu_0 - \\mu}{\\sigma/\\sqrt{n}}\\right)$"
        }
      ],
      "appendix": null
    },
    {
      "id": "2025.1-mi2020q-de2",
      "semester": "2025.1",
      "courseCode": "MI2020Q",
      "title": "Đề 2 - 2025.1 - MI2020Q",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020Q)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2020q-de2",
      "questions": [
        {
          "id": "2025.1-mi2020q-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Công thức nhân xác suất",
            "Lấy không hoàn lại"
          ],
          "statement": "Phòng thí nghiệm nhận được $80$ mẫu máu để xét nghiệm tầm soát. Trong đó, có $60$ mẫu có nồng độ kháng thể cao và $20$ mẫu có nồng độ kháng thể trung bình. Kỹ thuật viên chọn ngẫu nhiên lần lượt $3$ mẫu (không hoàn lại) để thực hiện quy trình phân tích sâu. Tính xác suất:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Mẫu thứ nhất và mẫu thứ hai được chọn có nồng độ kháng thể cao."
            },
            {
              "label": "b",
              "text": "Mẫu thứ hai và mẫu thứ ba được chọn có nồng độ kháng thể trung bình."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A_i$ là biến cố mẫu thứ $i$ có nồng độ kháng thể cao ($i = 1, 2, 3$), $\\overline{A}_i$ là nồng độ trung bình.\n\n**(a)** Xác suất mẫu thứ nhất và thứ hai đều cao:\n$$P(A_1 A_2) = P(A_1)P(A_2 \\mid A_1) = \\frac{60}{80}\\cdot\\frac{59}{79} = \\frac{177}{316} \\approx 0,5601$$\n\n**(b)** Xác suất mẫu thứ hai và thứ ba đều trung bình (xét $2$ trường hợp của mẫu thứ nhất):\n$$P(\\overline{A}_2 \\overline{A}_3) = P(A_1 \\overline{A}_2 \\overline{A}_3) + P(\\overline{A}_1 \\overline{A}_2 \\overline{A}_3) = \\frac{60}{80}\\cdot\\frac{20}{79}\\cdot\\frac{19}{78} + \\frac{20}{80}\\cdot\\frac{19}{79}\\cdot\\frac{18}{78} = \\frac{19}{316} \\approx 0,0601$$\n*(Nhận xét nhanh theo tính đối xứng hoán vị: $P(\\overline{A}_2 \\overline{A}_3) = P(\\overline{A}_1 \\overline{A}_2) = \\frac{20}{80}\\cdot\\frac{19}{79} = \\frac{19}{316}$.)*",
          "finalAnswer": "(a) $\\frac{177}{316} \\approx 0,5601$; (b) $\\frac{19}{316} \\approx 0,0601$"
        },
        {
          "id": "2025.1-mi2020q-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Biến cố độc lập",
            "Biến cố đối",
            "Kỳ vọng tổng"
          ],
          "statement": "Một trang trại sử dụng $5$ vòi phun nước tự động được điều khiển độc lập. Xác suất mỗi vòi phun bị tắc nghẽn do cặn bẩn trong ngày là $0,10;\\; 0,08;\\; 0,15;\\; 0,07$ và $0,05$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất có ít nhất một vòi phun bị tắc nghẽn trong ngày."
            },
            {
              "label": "b",
              "text": "Tính trung bình số vòi phun bị tắc nghẽn mỗi ngày."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_i \\in \\{0, 1\\}$ là biến chỉ thị vòi thứ $i$ bị tắc ($i = 1, \\dots, 5$) với $p_1 = 0,10,\\; p_2 = 0,08,\\; p_3 = 0,15,\\; p_4 = 0,07,\\; p_5 = 0,05$.\n\n**(a)** Dùng biến cố đối (không có vòi nào bị tắc):\n$$P(\\text{ít nhất 1 vòi tắc}) = 1 - (1 - 0,10)(1 - 0,08)(1 - 0,15)(1 - 0,07)(1 - 0,05)$$\n$$= 1 - 0,90 \\times 0,92 \\times 0,85 \\times 0,93 \\times 0,95 = 1 - 0,6218073 \\approx 0,3782$$\n\n**(b)** Đặt $X = \\sum_{i=1}^5 X_i$, theo tính tuyến tính của kỳ vọng:\n$$E(X) = \\sum_{i=1}^5 E(X_i) = 0,10 + 0,08 + 0,15 + 0,07 + 0,05 = 0,45 \\text{ (vòi)}$$",
          "finalAnswer": "(a) $\\approx 0,3782$; (b) $E(X) = 0,45$ vòi"
        },
        {
          "id": "2025.1-mi2020q-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối Poisson",
            "Phương sai và Mode"
          ],
          "statement": "Số lượng lỗi bề mặt trên một cuộn dây thép không gỉ xuất hiện ngẫu nhiên, độc lập với nhau với trung bình $6$ lỗi trên mỗi $100$ mét chiều dài cuộn dây.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trên cuộn dây dài $50$ mét có đúng $3$ lỗi bề mặt."
            },
            {
              "label": "b",
              "text": "Gọi $Y$ là số lỗi trên $120$ mét cuộn dây. Xác định $V(Y),\\; \\mathrm{Mod}(Y)$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Số lỗi trên $50$m dây là $X \\sim P(\\lambda_X)$ với $\\lambda_X = 6 \\cdot \\frac{50}{100} = 3$:\n$$P(X = 3) = \\frac{e^{-3} \\cdot 3^3}{3!} = \\frac{9}{2}e^{-3} \\approx 0,2240$$\n\n**(b)** Trên $120$m dây: $Y \\sim P(\\lambda_Y)$ với $\\lambda_Y = 6 \\cdot \\frac{120}{100} = 7,2$.\n- Phương sai: $V(Y) = \\lambda_Y = 7,2$.\n- Mode thỏa mãn $\\lambda_Y - 1 \\le \\mathrm{Mod}(Y) \\le \\lambda_Y \\iff 6,2 \\le \\mathrm{Mod}(Y) \\le 7,2 \\implies \\mathrm{Mod}(Y) = 7$.",
          "finalAnswer": "(a) $\\approx 0,2240$; (b) $V(Y) = 7,2,\\; \\mathrm{Mod}(Y) = 7$"
        },
        {
          "id": "2025.1-mi2020q-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Một công ty vận chuyển thống kê quãng đường (km) mà mỗi xe tải trong đội xe $50$ chiếc chạy được với cùng một lượng nhiên liệu định mức:",
          "images": [],
          "tables": [
            {
              "caption": "Quãng đường chạy được của 50 xe tải",
              "headers": [
                "Quãng đường (km)",
                "44",
                "46",
                "48",
                "50",
                "52"
              ],
              "rows": [
                [
                  "Số xe tải",
                  "8",
                  "15",
                  "16",
                  "7",
                  "4"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định khoảng tin cậy đối xứng cho quãng đường trung bình của đội xe với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Xe có hiệu suất tốt là xe chạy được từ $50$ km trở lên. Xác định tỷ lệ xe có hiệu suất tốt tối đa với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Với $n = 50 > 30$: $\\overline{x} = 47,36$ km, $s \\approx 2,3014$ km, $z_{0,025} = 1,96$.\n$$\\varepsilon = 1,96 \\cdot \\frac{2,3014}{\\sqrt{50}} \\approx 0,63792 \\implies (46,7221;\\; 47,9979) \\text{ km}$$\n\n**(b)** Số xe hiệu suất tốt ($\\ge 50$ km): $m = 7 + 4 = 11 \\implies f = \\frac{11}{50} = 0,22$.\nVới độ tin cậy $99\\%$ (một phía $\\implies z_{0,01} = 2,326$):\n$$p_{\\max} = 0,22 + 2,326\\sqrt{\\frac{0,22 \\cdot 0,78}{50}} \\approx 0,3563$$\nVậy tỷ lệ xe có hiệu suất tốt tối đa là $35,63\\%$ (khoảng $(0;\\; 0,3563)$).",
          "finalAnswer": "(a) $(46,7221;\\; 47,9979)$ km; (b) Tối đa $35,63\\%$ (khoảng $(0;\\; 0,3563)$)"
        },
        {
          "id": "2025.1-mi2020q-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Một cửa hàng bán lẻ đặt mục tiêu lợi nhuận trung bình cho mỗi giao dịch là $500$ nghìn đồng. Người quản lý lấy mẫu $28$ giao dịch ngẫu nhiên và thu được bảng số liệu về lợi nhuận. Với mức ý nghĩa $1\\%$, liệu có thể khẳng định lợi nhuận trung bình thực tế lớn hơn $500$ nghìn đồng hay không, biết rằng lợi nhuận cho mỗi giao dịch tuân theo quy luật phân phối chuẩn.",
          "images": [],
          "tables": [
            {
              "caption": "Bảng lợi nhuận 28 giao dịch (nghìn đồng)",
              "headers": [
                "Lợi nhuận (nghìn đồng)",
                "480",
                "490",
                "500",
                "510",
                "520"
              ],
              "rows": [
                [
                  "Số giao dịch",
                  "2",
                  "5",
                  "11",
                  "8",
                  "2"
                ]
              ]
            }
          ],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 500$ và $H_1: \\mu > 500$ ($\\alpha = 0,01$, $n = 28 < 30$, tổng thể chuẩn chưa biết $\\sigma^2$).\n- Từ bảng số liệu: $\\overline{x} \\approx 501,0714$ nghìn đồng, $s \\approx 10,3062$ nghìn đồng.\n- Miền bác bỏ Student bậc tự do $k = 27$: $W_{0,01} = (t_{0,01}^{(27)}; +\\infty) = (2,473; +\\infty)$.\n- Giá trị quan sát:\n  $$t_{qs} = \\frac{501,0714 - 500}{10,3062}\\sqrt{28} \\approx 0,5501 \\notin W_{0,01}$$\n\nChưa có cơ sở bác bỏ $H_0$: Không thể khẳng định lợi nhuận trung bình thực tế lớn hơn $500$ nghìn đồng ở mức ý nghĩa $1\\%$.",
          "finalAnswer": "Không thể khẳng định ($t_{qs} \\approx 0,5501 < 2,473$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng các giá trị tới hạn",
        "tables": [
          {
            "caption": "Giá trị tới hạn phân phối chuẩn tắc ($z_a$)",
            "headers": [
              "$a$",
              "0,1",
              "0,05",
              "0,025",
              "0,01",
              "0,005",
              "0,001"
            ],
            "rows": [
              [
                "$z_a$",
                "1,282",
                "1,645",
                "1,96",
                "2,326",
                "2,576",
                "3,090"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,025",
              "0,01"
            ],
            "rows": [
              [
                "14",
                "1,761",
                "2,145",
                "2,624"
              ],
              [
                "27",
                "1,703",
                "2,052",
                "2,473"
              ],
              [
                "28",
                "1,701",
                "2,048",
                "2,467"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2025.1-mi2021-de1",
      "semester": "2025.1",
      "courseCode": "MI2021",
      "title": "Đề 1 - 2025.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2021-de1",
      "questions": [
        {
          "id": "2025.1-mi2021-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Công thức nhân xác suất",
            "Lấy không hoàn lại"
          ],
          "statement": "Từ một lô hàng gồm $25$ sản phẩm A và $35$ sản phẩm B, chọn ngẫu nhiên lần lượt $3$ sản phẩm (không hoàn lại). Tính xác suất:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Sản phẩm thứ nhất và sản phẩm thứ hai được chọn là sản phẩm A."
            },
            {
              "label": "b",
              "text": "Sản phẩm thứ hai và sản phẩm thứ ba được chọn là sản phẩm B."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A_i$ là biến cố sản phẩm thứ $i$ là sản phẩm A ($i = 1, 2, 3$), $\\overline{A}_i$ là sản phẩm B.\n\n**(a)** $P(A_1 A_2) = P(A_1)P(A_2 \\mid A_1) = \\frac{25}{60}\\cdot\\frac{24}{59} = \\frac{10}{59} \\approx 0,1695$.\n\n**(b)** $P(\\overline{A}_2 \\overline{A}_3) = P(A_1 \\overline{A}_2 \\overline{A}_3) + P(\\overline{A}_1 \\overline{A}_2 \\overline{A}_3)$:\n$$= \\frac{25}{60}\\cdot\\frac{35}{59}\\cdot\\frac{34}{58} + \\frac{35}{60}\\cdot\\frac{34}{59}\\cdot\\frac{33}{58} = \\frac{119}{354} \\approx 0,3362$$",
          "finalAnswer": "(a) $\\frac{10}{59} \\approx 0,1695$; (b) $\\frac{119}{354} \\approx 0,3362$"
        },
        {
          "id": "2025.1-mi2021-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Biến cố đối",
            "Kỳ vọng"
          ],
          "statement": "Một công ty phần mềm gửi email quảng cáo sản phẩm đến $50$ khách hàng tiềm năng và mỗi khách hàng có xác suất phản hồi như nhau là $0,16$ (các khách hàng phản hồi độc lập).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất có ít nhất một khách hàng phản hồi."
            },
            {
              "label": "b",
              "text": "Tính số khách hàng phản hồi trung bình trong $50$ khách hàng đó."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X \\sim B(50;\\; 0,16)$ là số khách hàng phản hồi.\n\n**(a)** $P(X \\ge 1) = 1 - P(X = 0) = 1 - (0,84)^{50} \\approx 1 - 0,00016 = 0,99984$.\n\n**(b)** $E(X) = np = 50 \\cdot 0,16 = 8$ khách hàng.",
          "finalAnswer": "(a) $\\approx 0,99984$; (b) $E(X) = 8$ khách hàng"
        },
        {
          "id": "2025.1-mi2021-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối Poisson",
            "Phương sai và Mode"
          ],
          "statement": "Trong một hệ thống kỹ thuật, các sự cố của thiết bị xảy ra ngẫu nhiên và độc lập, với trung bình $5$ sự cố trong $1000$ giờ vận hành.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất trong $2000$ giờ vận hành có đúng $10$ sự cố xảy ra."
            },
            {
              "label": "b",
              "text": "Gọi $Y$ là số sự cố trong $500$ giờ vận hành. Hãy xác định $V(Y)$ và $\\mathrm{Mod}(Y)$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Số sự cố trong $2000$ giờ: $X \\sim P(\\lambda_X)$ với $\\lambda_X = 5 \\cdot \\frac{2000}{1000} = 10$.\n$$P(X = 10) = \\frac{e^{-10} \\cdot 10^{10}}{10!} \\approx 0,1251$$\n\n**(b)** Số sự cố trong $500$ giờ: $Y \\sim P(\\lambda_Y)$ với $\\lambda_Y = 5 \\cdot \\frac{500}{1000} = 2,5$.\n- $V(Y) = \\lambda_Y = 2,5$.\n- $\\lambda_Y - 1 \\le \\mathrm{Mod}(Y) \\le \\lambda_Y \\iff 1,5 \\le \\mathrm{Mod}(Y) \\le 2,5 \\implies \\mathrm{Mod}(Y) = 2$.",
          "finalAnswer": "(a) $\\approx 0,1251$; (b) $V(Y) = 2,5,\\; \\mathrm{Mod}(Y) = 2$"
        },
        {
          "id": "2025.1-mi2021-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Một công ty sản xuất giày dép tiến hành khảo sát năng suất của $50$ công nhân và thu được số liệu về số sản phẩm hoàn thành trong một ca làm việc như sau:",
          "images": [],
          "tables": [
            {
              "caption": "Năng suất trong một ca làm việc của 50 công nhân",
              "headers": [
                "Số sản phẩm",
                "40",
                "42",
                "44",
                "46",
                "48"
              ],
              "rows": [
                [
                  "Số công nhân",
                  "8",
                  "15",
                  "16",
                  "7",
                  "4"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Hãy xác định khoảng tin cậy đối xứng $95\\%$ cho năng suất trung bình của công nhân trong một ca làm việc."
            },
            {
              "label": "b",
              "text": "Một công nhân được xếp loại A nếu hoàn thành từ $46$ sản phẩm trở lên trong một ca. Hãy xác định tỷ lệ công nhân được xếp loại A tối đa với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Với $n = 50 > 30$: $\\overline{x} = 43,36$, $s \\approx 2,3014$, $z_{0,025} = 1,96$:\n$$\\varepsilon = 1,96 \\cdot \\frac{2,3014}{\\sqrt{50}} \\approx 0,6379 \\implies (42,7221;\\; 43,9979) \\text{ sản phẩm}$$\n\n**(b)** Số công nhân loại A ($\\ge 46$ SP): $m = 7 + 4 = 11 \\implies f = 0,22$. Độ tin cậy $95\\%$ (một phía $\\implies z_{0,05} = 1,645$):\n$$p_{\\max} = 0,22 + 1,645\\sqrt{\\frac{0,22 \\cdot 0,78}{50}} \\approx 0,3164 \\quad (31,64\\%)$$",
          "finalAnswer": "(a) $(42,7221;\\; 43,9979)$ SP; (b) Tối đa $31,64\\%$ (khoảng $(0;\\; 0,3164)$)"
        },
        {
          "id": "2025.1-mi2021-de1-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Một cửa hàng bán lẻ đặt mục tiêu lợi nhuận trung bình cho mỗi giao dịch là $450$ nghìn đồng. Người quản lý tiến hành lấy mẫu ngẫu nhiên $28$ giao dịch và thu được số liệu lợi nhuận như sau. Với mức ý nghĩa $5\\%$, hãy kiểm định xem lợi nhuận trung bình thực tế có lớn hơn $450$ nghìn đồng hay không, biết rằng lợi nhuận theo mỗi giao dịch tuân theo phân phối chuẩn.",
          "images": [],
          "tables": [
            {
              "caption": "Bảng lợi nhuận 28 giao dịch (nghìn đồng)",
              "headers": [
                "Lợi nhuận (nghìn đồng)",
                "430",
                "440",
                "450",
                "460",
                "470"
              ],
              "rows": [
                [
                  "Số giao dịch",
                  "2",
                  "5",
                  "11",
                  "8",
                  "2"
                ]
              ]
            }
          ],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 450$ và $H_1: \\mu > 450$ ($\\alpha = 0,05,\\; n = 28 < 30$, phân phối chuẩn).\n- $\\overline{x} \\approx 451,0714$ nghìn đồng; $s \\approx 10,3062$ nghìn đồng.\n- Miền bác bỏ Student ($k = 27$): $W_{0,05} = (t_{0,05}^{(27)}; +\\infty) = (1,703; +\\infty)$.\n- Giá trị quan sát:\n  $$t_{qs} = \\frac{451,0714 - 450}{10,3062}\\sqrt{28} \\approx 0,5501 \\notin W_{0,05}$$\n\nChưa có cơ sở bác bỏ $H_0$: Không thể khẳng định lợi nhuận trung bình thực tế lớn hơn $450$ nghìn đồng ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "Không thể khẳng định ($t_{qs} \\approx 0,5501 < 1,703$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng giá trị hàm chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(z)$",
            "headers": [
              "$z$",
              "1,282",
              "1,645",
              "1,96",
              "2,326",
              "2,576",
              "3,090"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,9",
                "0,95",
                "0,975",
                "0,99",
                "0,995",
                "0,999"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,025",
              "0,01"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "27",
                "1,703",
                "2,052",
                "2,473"
              ],
              [
                "28",
                "1,701",
                "2,048",
                "2,467"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2025.1-mi2021-de2",
      "semester": "2025.1",
      "courseCode": "MI2021",
      "title": "Đề 2 - 2025.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2025.1-mi2021-de2",
      "questions": [
        {
          "id": "2025.1-mi2021-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Công thức nhân xác suất",
            "Lấy không hoàn lại"
          ],
          "statement": "Từ một lô hàng gồm $20$ sản phẩm A và $60$ sản phẩm B, chọn ngẫu nhiên lần lượt $3$ sản phẩm (không hoàn lại). Tính xác suất:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Sản phẩm thứ nhất và sản phẩm thứ hai được chọn là sản phẩm A."
            },
            {
              "label": "b",
              "text": "Sản phẩm thứ hai và sản phẩm thứ ba được chọn là sản phẩm B."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A_i$ là biến cố sản phẩm thứ $i$ là sản phẩm A ($i = 1, 2, 3$), $\\overline{A}_i$ là sản phẩm B.\n\n**(a)** $P(A_1 A_2) = P(A_1)P(A_2 \\mid A_1) = \\frac{20}{80}\\cdot\\frac{19}{79} = \\frac{19}{316} \\approx 0,0601$.\n\n**(b)** $P(\\overline{A}_2 \\overline{A}_3) = P(A_1 \\overline{A}_2 \\overline{A}_3) + P(\\overline{A}_1 \\overline{A}_2 \\overline{A}_3)$:\n$$= \\frac{20}{80}\\cdot\\frac{60}{79}\\cdot\\frac{59}{78} + \\frac{60}{80}\\cdot\\frac{59}{79}\\cdot\\frac{58}{78} = \\frac{177}{316} \\approx 0,5601$$\n*(Lưu ý: đáp án tóm tắt PDF gốc đảo nhầm số lượng $60$ A và $20$ B — trùng đề MI2020Q; lời giải trên tính chính xác theo đề bài $20$ sản phẩm A và $60$ sản phẩm B.)*",
          "finalAnswer": "(a) $\\frac{19}{316} \\approx 0,0601$; (b) $\\frac{177}{316} \\approx 0,5601$"
        },
        {
          "id": "2025.1-mi2021-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Biến cố đối",
            "Kỳ vọng"
          ],
          "statement": "Một công ty phần mềm gửi email quảng cáo sản phẩm đến $50$ khách hàng tiềm năng và mỗi khách hàng có xác suất phản hồi như nhau là $0,18$ (các khách hàng phản hồi độc lập).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất có ít nhất một khách hàng phản hồi."
            },
            {
              "label": "b",
              "text": "Tính số khách hàng phản hồi trung bình trong $50$ khách hàng đó."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X \\sim B(50;\\; 0,18)$ là số khách hàng phản hồi.\n\n**(a)** $P(X \\ge 1) = 1 - (0,82)^{50} \\approx 1 - 0,000049 = 0,99995$.\n\n**(b)** $E(X) = np = 50 \\cdot 0,18 = 9$ khách hàng.",
          "finalAnswer": "(a) $\\approx 0,99995$; (b) $E(X) = 9$ khách hàng"
        },
        {
          "id": "2025.1-mi2021-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối Poisson",
            "Phương sai và Mode"
          ],
          "statement": "Trong một hệ thống kỹ thuật, các sự cố của thiết bị xảy ra ngẫu nhiên và độc lập, với trung bình $6$ sự cố trong $100$ giờ vận hành.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trong $50$ giờ vận hành có đúng $3$ sự cố xảy ra."
            },
            {
              "label": "b",
              "text": "Gọi $Y$ là số sự cố trong $120$ giờ vận hành. Hãy xác định $V(Y)$ và $\\mathrm{Mod}(Y)$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Số sự cố trong $50$ giờ: $X \\sim P(3) \\implies P(X = 3) = \\frac{e^{-3}\\cdot 3^3}{3!} \\approx 0,2240$.\n\n**(b)** Số sự cố trong $120$ giờ: $Y \\sim P(\\lambda_Y)$ với $\\lambda_Y = 6 \\cdot 1,2 = 7,2$.\n- $V(Y) = 7,2$.\n- $6,2 \\le \\mathrm{Mod}(Y) \\le 7,2 \\implies \\mathrm{Mod}(Y) = 7$.",
          "finalAnswer": "(a) $\\approx 0,2240$; (b) $V(Y) = 7,2,\\; \\mathrm{Mod}(Y) = 7$"
        },
        {
          "id": "2025.1-mi2021-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Một công ty sản xuất giày dép tiến hành khảo sát năng suất của $50$ công nhân và thu được số liệu về số sản phẩm hoàn thành trong một ca làm việc như sau:",
          "images": [],
          "tables": [
            {
              "caption": "Năng suất trong một ca làm việc của 50 công nhân",
              "headers": [
                "Số sản phẩm",
                "44",
                "46",
                "48",
                "50",
                "52"
              ],
              "rows": [
                [
                  "Số công nhân",
                  "8",
                  "15",
                  "16",
                  "7",
                  "4"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Hãy xác định khoảng tin cậy đối xứng $95\\%$ cho năng suất trung bình của công nhân trong một ca làm việc."
            },
            {
              "label": "b",
              "text": "Một công nhân được xếp loại A nếu hoàn thành từ $50$ sản phẩm trở lên trong một ca. Hãy xác định tỷ lệ công nhân được xếp loại A tối đa với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Với $n = 50 > 30$: $\\overline{x} = 47,36$, $s \\approx 2,3014$, $z_{0,025} = 1,96$:\n$$(46,7221;\\; 47,9979) \\text{ sản phẩm}$$\n\n**(b)** Số công nhân loại A ($\\ge 50$ SP): $m = 11 \\implies f = 0,22$. Độ tin cậy $99\\%$ (một phía $\\implies z_{0,01} = 2,326$):\n$$p_{\\max} = 0,22 + 2,326\\sqrt{\\frac{0,22 \\cdot 0,78}{50}} \\approx 0,3563 \\quad (35,63\\%)$$",
          "finalAnswer": "(a) $(46,7221;\\; 47,9979)$ SP; (b) Tối đa $35,63\\%$ (khoảng $(0;\\; 0,3563)$)"
        },
        {
          "id": "2025.1-mi2021-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Một cửa hàng bán lẻ đặt mục tiêu lợi nhuận trung bình cho mỗi giao dịch là $500$ nghìn đồng. Người quản lý tiến hành lấy mẫu ngẫu nhiên $28$ giao dịch và thu được số liệu lợi nhuận như sau. Với mức ý nghĩa $1\\%$, hãy kiểm định xem lợi nhuận trung bình thực tế có lớn hơn $500$ nghìn đồng hay không, biết rằng lợi nhuận theo mỗi giao dịch tuân theo phân phối chuẩn.",
          "images": [],
          "tables": [
            {
              "caption": "Bảng lợi nhuận 28 giao dịch (nghìn đồng)",
              "headers": [
                "Lợi nhuận (nghìn đồng)",
                "480",
                "490",
                "500",
                "510",
                "520"
              ],
              "rows": [
                [
                  "Số giao dịch",
                  "2",
                  "5",
                  "11",
                  "8",
                  "2"
                ]
              ]
            }
          ],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 500$ và $H_1: \\mu > 500$ ($\\alpha = 0,01,\\; n = 28 < 30$, phân phối chuẩn).\n- $\\overline{x} \\approx 501,0714$ nghìn đồng; $s \\approx 10,3062$ nghìn đồng.\n- Miền bác bỏ Student ($k = 27$): $W_{0,01} = (t_{0,01}^{(27)}; +\\infty) = (2,473; +\\infty)$.\n- Giá trị quan sát:\n  $$t_{qs} = \\frac{501,0714 - 500}{10,3062}\\sqrt{28} \\approx 0,5501 \\notin W_{0,01}$$\n\nChưa có cơ sở bác bỏ $H_0$: Không thể khẳng định lợi nhuận trung bình thực tế lớn hơn $500$ nghìn đồng ở mức ý nghĩa $1\\%$.",
          "finalAnswer": "Không thể khẳng định ($t_{qs} \\approx 0,5501 < 2,473$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng giá trị hàm chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(z)$",
            "headers": [
              "$z$",
              "1,282",
              "1,645",
              "1,96",
              "2,326",
              "2,576",
              "3,090"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,9",
                "0,95",
                "0,975",
                "0,99",
                "0,995",
                "0,999"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,025",
              "0,01"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "27",
                "1,703",
                "2,052",
                "2,473"
              ],
              [
                "28",
                "1,701",
                "2,048",
                "2,467"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.2-mi2020-de1",
      "semester": "2024.2",
      "courseCode": "MI2020",
      "title": "Đề 1 - 20242 - MI2020",
      "section": "Giải đề thi cuối kỳ 2024 và 2023",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.13638",
      "fileSlug": "2024.2-mi2020-de1",
      "questions": [
        {
          "id": "2024.2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "topics": [
            "Xác suất biến cố",
            "Xác suất có điều kiện"
          ],
          "statement": "Một cửa hàng sách ước lượng rằng: trong tổng số các khách hàng đến cửa hàng có $30\\%$ khách cần hỏi nhân viên bán hàng, $20\\%$ khách mua sách, $10\\%$ khách không hỏi nhân viên bán hàng và vẫn mua sách. Gặp ngẫu nhiên một khách trong nhà sách. Tính xác suất để người này:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Không hỏi nhân viên bán hàng và cũng không mua sách;"
            },
            {
              "label": "b",
              "text": "Không mua sách, biết rằng người này đã hỏi nhân viên bán hàng."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A$ là sự kiện \"Khách hàng hỏi nhân viên bán hàng\" $\\implies P(A) = 0,3$.\nGọi $B$ là sự kiện \"Khách hàng mua sách\" $\\implies P(B) = 0,2$.\nTheo đề bài, $P(\\overline{A}B) = 0,1$.\n\n**a)** Xác suất không hỏi nhân viên và không mua sách $P(\\overline{A}\\overline{B})$:\n$$P(\\overline{A}\\overline{B}) = P(\\overline{A}) - P(\\overline{A}B) = (1 - 0,3) - 0,1 = 0,6$$\n\n**b)** Xác suất không mua sách biết rằng đã hỏi nhân viên $P(\\overline{B} \\mid A)$:\n$$P(\\overline{B} \\mid A) = \\frac{P(A\\overline{B})}{P(A)} = \\frac{P(\\overline{B}) - P(\\overline{A}\\overline{B})}{P(A)} = \\frac{0,8 - 0,6}{0,3} = \\frac{2}{3}$$",
          "finalAnswer": "a) $0,6$; b) $\\frac{2}{3}$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2024.2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Phân phối siêu bội",
            "Kỳ vọng"
          ],
          "statement": "Để thanh toán $10$ triệu đồng tiền hàng, một khách hàng gian lận đã xếp lẫn $4$ tờ $500$ ngàn tiền giả với $16$ tờ $500$ ngàn tiền thật. Chủ cửa hàng rút ngẫu nhiên $3$ tờ tiền đi kiểm tra và giao hẹn nếu phát hiện có tiền giả thì cứ mỗi tờ tiền giả khách phải trả đền $1,5$ triệu đồng. Tính số tiền phạt trung bình mà khách phải trả.",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Gọi $X$ là số tờ tiền giả có trong $3$ tờ được rút ra. Tập giá trị của $X$ là $\\{0, 1, 2, 3\\}$.\n- $P(X = 0) = \\frac{C_4^0 \\cdot C_{16}^3}{C_{20}^3} = \\frac{28}{57}$\n- $P(X = 1) = \\frac{C_4^1 \\cdot C_{16}^2}{C_{20}^3} = \\frac{8}{19}$\n- $P(X = 2) = \\frac{C_4^2 \\cdot C_{16}^1}{C_{20}^3} = \\frac{8}{95}$\n- $P(X = 3) = \\frac{C_4^3 \\cdot C_{16}^0}{C_{20}^3} = \\frac{1}{285}$\n\nBảng phân phối xác suất của $X$:\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{28}{57}$ | $\\frac{8}{19}$ | $\\frac{8}{95}$ | $\\frac{1}{285}$ |\n\nSố tờ tiền giả trung bình:\n$$E(X) = 0\\cdot\\frac{28}{57} + 1\\cdot\\frac{8}{19} + 2\\cdot\\frac{8}{95} + 3\\cdot\\frac{1}{285} = 0,6 \\text{ (tờ)}$$\nGọi $T = 1,5X$ là số tiền phạt phải trả (triệu đồng). Số tiền phạt trung bình:\n$$E(T) = E(1,5X) = 1,5 E(X) = 0,9 \\text{ (triệu đồng)}$$",
          "finalAnswer": "$0,9$ triệu đồng",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2024.2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên hai chiều rời rạc",
            "Tính độc lập",
            "Hiệp phương sai và tương quan"
          ],
          "statement": "Cho $(X, Y)$ là biến ngẫu nhiên hai chiều có bảng phân phối xác suất đồng thời như sau, trong đó $c, p_1$ và $p_2$ là các hằng số chưa biết:",
          "images": [
            {
              "localPath": "images/2024.2-q3.png",
              "sourceUrl": "https://onthiez.com/public/images/course/329/lesson/1764649261_image.png",
              "alt": "Bảng phân phối xác suất đồng thời của (X, Y)"
            }
          ],
          "tables": [
            {
              "caption": "Bảng phân phối xác suất đồng thời P(X=x, Y=y)",
              "headers": [
                "$P(X=x, Y=y)$",
                "$X=c$",
                "$X=0$",
                "$X=1$"
              ],
              "rows": [
                [
                  "$Y=0$",
                  "$\\frac{1}{4}$",
                  "$p_1$",
                  "$\\frac{1}{8}$"
                ],
                [
                  "$Y=1$",
                  "$\\frac{1}{5}$",
                  "$p_2$",
                  "$\\frac{1}{10}$"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định $p_1$ và $p_2$ sao cho $X$ và $Y$ độc lập."
            },
            {
              "label": "b",
              "text": "Giả sử $p_1 = \\frac{1}{5}$, tìm $c$ sao cho $X$ và $Y$ không tương quan."
            }
          ],
          "givenValues": null,
          "solution": "**a)** Tổng xác suất bằng $1$:\n$$p_1 + p_2 = 1 - \\frac{1}{4} - \\frac{1}{8} - \\frac{1}{5} - \\frac{1}{10} = \\frac{13}{40}$$\nĐể $X$ và $Y$ độc lập thì $P(X = x, Y = y) = P(X = x)\\cdot P(Y = y)$ với mọi $(x, y)$.\nTa có $P(X = c) = \\frac{1}{4} + \\frac{1}{5} = \\frac{9}{20}$ và $P(Y = 0) = \\frac{1}{4} + \\frac{1}{8} + p_1 = \\frac{3}{8} + p_1$.\nTừ $P(X = c, Y = 0) = P(X = c)\\cdot P(Y = 0)$:\n$$\\frac{9}{20}\\left(\\frac{3}{8} + p_1\\right) = \\frac{1}{4} \\implies p_1 = \\frac{13}{72} \\implies p_2 = \\frac{13}{40} - \\frac{13}{72} = \\frac{13}{90}$$\n\n**b)** Với $p_1 = \\frac{1}{5} \\implies p_2 = \\frac{13}{40} - \\frac{1}{5} = \\frac{1}{8}$.\nĐiều kiện $X$ và $Y$ không tương quan là $\\mathrm{Cov}(X, Y) = 0 \\iff E(XY) = E(X)E(Y)$.\n- $E(Y) = 1 \\cdot \\left(\\frac{1}{5} + \\frac{1}{8} + \\frac{1}{10}\\right) = \\frac{17}{40}$\n- $E(X) = c\\left(\\frac{1}{4} + \\frac{1}{5}\\right) + 0 + 1\\left(\\frac{1}{8} + \\frac{1}{10}\\right) = \\frac{18c + 9}{40}$\n- $E(XY) = c\\cdot 1\\cdot \\frac{1}{5} + 1\\cdot 1\\cdot \\frac{1}{10} = \\frac{8c + 4}{40}$\n\nGiải phương trình:\n$$\\frac{8c + 4}{40} = \\frac{18c + 9}{40} \\cdot \\frac{17}{40} \\implies c = -0,5$$",
          "finalAnswer": "a) $p_1 = \\frac{13}{72},\\; p_2 = \\frac{13}{90}$; b) $c = -0,5$",
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d"
        },
        {
          "id": "2024.2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Để ước lượng trọng lượng trung bình của một loại sản phẩm, người ta cân thử $36$ sản phẩm loại này và thu được bảng số liệu:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng 36 sản phẩm",
              "headers": [
                "Trọng lượng (kg)",
                "2,0",
                "2,1",
                "2,2",
                "2,3",
                "2,4"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "6",
                  "10",
                  "9",
                  "7",
                  "4"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định khoảng tin cậy đối xứng cho trọng lượng trung bình của loại sản phẩm nói trên với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Sản phẩm có trọng lượng không quá $2,1$ kg được đánh giá là loại B. Xác định tỷ lệ sản phẩm loại B tối đa với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**a)** Với kích thước mẫu $n = 36 > 30$:\n- Trung bình mẫu: $\\overline{x} \\approx 2,180556$ kg.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s \\approx 0,126083$ kg.\n- Độ tin cậy $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$.\nKhoảng tin cậy đối xứng $95\\%$ cho trọng lượng trung bình $\\mu$:\n$$\\left(\\overline{x} - z_{0,025}\\frac{s}{\\sqrt{n}};\\; \\overline{x} + z_{0,025}\\frac{s}{\\sqrt{n}}\\right) \\approx (2,139369;\\; 2,221743) \\text{ kg}$$\n\n**b)** Số sản phẩm loại B (trọng lượng $\\le 2,1$ kg): $m = 6 + 10 = 16 \\implies f = \\frac{16}{36} = \\frac{4}{9}$.\nVới độ tin cậy $95\\%$ ($\\alpha = 0,05 \\implies z_{0,05} = 1,645$), ước lượng tối đa cho tỷ lệ $p$:\n$$p_{\\max} = f + z_{0,05}\\sqrt{\\frac{f(1 - f)}{n}} \\approx 0,580679$$\nKhoảng ước lượng một phía cho tỷ lệ sản phẩm loại B: $(0;\\; 0,580679)$.",
          "finalAnswer": "a) $(2,139369;\\; 2,221743)$ kg; b) Tối đa $0,580679$ (khoảng $(0;\\; 0,580679)$)",
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation"
        },
        {
          "id": "2024.2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "topics": [
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Với số liệu ở Câu 4 và với mức ý nghĩa $1\\%$, liệu có thể khẳng định rằng trọng lượng trung bình của loại sản phẩm đó lớn hơn $2,1$ kg hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt giả thuyết:\n- $H_0: \\mu = 2,1$ (Trọng lượng trung bình bằng $2,1$ kg)\n- $H_1: \\mu > 2,1$ (Trọng lượng trung bình lớn hơn $2,1$ kg, kiểm định phía phải)\n\nVì $n = 36 > 30$ và chưa biết phương sai tổng thể, dùng tiêu chuẩn kiểm định:\n$$U = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n}$$\nGiá trị quan sát với $\\overline{x} = 2,180556,\\; s = 0,126083,\\; n = 36$:\n$$U_{qs} = \\frac{2,180556 - 2,1}{0,126083} \\cdot 6 \\approx 3,8335$$\nVới $\\alpha = 0,01$, giá trị tới hạn $z_{0,01} = 2,326 \\implies$ miền bác bỏ $W_\\alpha = (2,326; +\\infty)$.\nVì $U_{qs} \\approx 3,8335 > 2,326$ nên $U_{qs} \\in W_\\alpha$.\nBác bỏ $H_0$, chấp nhận $H_1$: Với mức ý nghĩa $1\\%$, có thể khẳng định trọng lượng trung bình của sản phẩm lớn hơn $2,1$ kg.",
          "finalAnswer": "Có thể khẳng định ($U_{qs} \\approx 3,8335 > 2,326$, bác bỏ $H_0$)",
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng các giá trị tới hạn",
        "tables": [
          {
            "caption": "Giá trị tới hạn phân phối chuẩn tắc",
            "headers": [
              "$\\alpha$",
              "0,1",
              "0,05",
              "0,025",
              "0,01",
              "0,005",
              "0,001"
            ],
            "rows": [
              [
                "$z_\\alpha$",
                "1,282",
                "1,645",
                "1,960",
                "2,326",
                "2,576",
                "3,090"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,01",
              "0,005"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "15",
                "1,753",
                "2,600",
                "2,947"
              ],
              [
                "27",
                "1,703",
                "2,473",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.2-mi2020-de2",
      "semester": "2024.2",
      "courseCode": "MI2020",
      "title": "Đề số 2 - 2024.2 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2024.2-mi2020-de2",
      "questions": [
        {
          "id": "2024.2-mi2020-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất biến cố",
            "Xác suất có điều kiện"
          ],
          "statement": "Một cửa hàng sách ước lượng rằng: trong tổng số các khách hàng đến cửa hàng có $40\\%$ khách cần hỏi nhân viên bán hàng, $30\\%$ khách mua sách, $10\\%$ khách không hỏi nhân viên bán hàng và vẫn mua sách. Gặp ngẫu nhiên một khách trong nhà sách. Tính xác suất để người này:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "không hỏi nhân viên bán hàng và cũng không mua sách;"
            },
            {
              "label": "b",
              "text": "không mua sách, biết rằng người này đã hỏi nhân viên bán hàng."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A$ là biến cố khách hỏi nhân viên ($P(A) = 0,4$) và $B$ là biến cố khách mua sách ($P(B) = 0,3$). Theo đề bài $P(\\overline{A}B) = 0,1$.\n\n**(a)** Ta có $P(AB) = P(B) - P(\\overline{A}B) = 0,3 - 0,1 = 0,2$.\n$$P(\\overline{A}\\overline{B}) = 1 - P(A + B) = 1 - (0,4 + 0,3 - 0,2) = 0,5$$\n\n**(b)** $P(A\\overline{B}) = P(A) - P(AB) = 0,4 - 0,2 = 0,2$.\n$$P(\\overline{B} \\mid A) = \\frac{P(A\\overline{B})}{P(A)} = \\frac{0,2}{0,4} = \\frac{1}{2} = 0,5$$",
          "finalAnswer": "(a) $0,5$; (b) $\\frac{1}{2} = 0,5$"
        },
        {
          "id": "2024.2-mi2020-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Phân phối siêu bội",
            "Kỳ vọng"
          ],
          "statement": "Để thanh toán $4$ triệu đồng tiền hàng, một khách hàng gian lận đã xếp lẫn $4$ tờ $200$ ngàn tiền giả với $16$ tờ $200$ ngàn tiền thật. Chủ cửa hàng rút ngẫu nhiên $3$ tờ tiền đi kiểm tra và giao hẹn nếu phát hiện có tiền giả thì cứ mỗi tờ tiền giả khách phải trả đền $600$ ngàn đồng. Tính số tiền phạt trung bình mà khách phải trả.",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Gọi $X$ là số tờ tiền giả trong $3$ tờ rút ra ($X \\sim H(20, 4, 3)$) và $Y = 600X$ (ngàn đồng) là số tiền phạt.\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{C_{16}^3}{C_{20}^3} = \\frac{28}{57}$ | $\\frac{C_4^1 C_{16}^2}{C_{20}^3} = \\frac{8}{19}$ | $\\frac{C_4^2 C_{16}^1}{C_{20}^3} = \\frac{8}{95}$ | $\\frac{C_4^3}{C_{20}^3} = \\frac{1}{285}$ |\n\nKỳ vọng số tờ tiền giả:\n$$E(X) = 3 \\cdot \\frac{4}{20} = 0,6 \\implies E(Y) = 600 \\cdot E(X) = 360 \\text{ (ngàn đồng)}$$",
          "finalAnswer": "$360$ ngàn đồng"
        },
        {
          "id": "2024.2-mi2020-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều rời rạc",
            "Tính độc lập",
            "Hiệp phương sai và tương quan"
          ],
          "statement": "Cho $(X, Y)$ là biến ngẫu nhiên hai chiều có bảng phân phối xác suất đồng thời như sau, trong đó $c,\\; p_1$ và $p_2$ là các hằng số chưa biết:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng phân phối xác suất đồng thời P(X=x, Y=y)",
              "headers": [
                "$P(X=x, Y=y)$",
                "$X = c$",
                "$X = 0$",
                "$X = 1$"
              ],
              "rows": [
                [
                  "$Y = 0$",
                  "$\\frac{1}{8}$",
                  "$p_1$",
                  "$\\frac{1}{4}$"
                ],
                [
                  "$Y = 1$",
                  "$\\frac{1}{10}$",
                  "$p_2$",
                  "$\\frac{1}{5}$"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định $p_1$ và $p_2$ sao cho $X$ và $Y$ độc lập."
            },
            {
              "label": "b",
              "text": "Giả sử $p_1 = \\frac{1}{5}$, tìm $c$ sao cho $X$ và $Y$ không tương quan."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Tổng xác suất bằng $1 \\implies p_1 + p_2 = 1 - \\left(\\frac{1}{8} + \\frac{1}{4} + \\frac{1}{10} + \\frac{1}{5}\\right) = \\frac{13}{40}$.\nĐể $X, Y$ độc lập:\n- $P(X = c, Y = 0) = P(X = c)P(Y = 0) \\iff \\frac{1}{8} = \\left(\\frac{1}{8} + \\frac{1}{10}\\right)\\left(\\frac{3}{8} + p_1\\right) \\iff p_1 = \\frac{13}{72}$.\n- Suy ra $p_2 = \\frac{13}{40} - \\frac{13}{72} = \\frac{13}{90}$ (kiểm tra các ô còn lại đều thỏa mãn).\n\n**(b)** Với $p_1 = \\frac{1}{5} \\implies p_2 = \\frac{13}{40} - \\frac{1}{5} = \\frac{1}{8}$.\n- $E(X) = 0,225c + 0,45$\n- $E(Y) = \\frac{1}{10} + \\frac{1}{8} + \\frac{1}{5} = 0,425$\n- $E(XY) = 0,1c + 0,2$\n\nĐiều kiện không tương quan $\\mathrm{Cov}(X, Y) = 0 \\iff E(XY) = E(X)E(Y)$:\n$$0,1c + 0,2 = 0,425(0,225c + 0,45) \\iff 0,1(c + 2) = 0,425 \\cdot 0,225(c + 2) \\iff c = -2$$",
          "finalAnswer": "(a) $p_1 = \\frac{13}{72},\\; p_2 = \\frac{13}{90}$; (b) $c = -2$"
        },
        {
          "id": "2024.2-mi2020-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Để ước lượng trọng lượng trung bình của một loại sản phẩm, người ta cân thử $36$ sản phẩm loại này và thu được bảng số liệu:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng 36 sản phẩm",
              "headers": [
                "Trọng lượng (kg)",
                "3,0",
                "3,1",
                "3,2",
                "3,3",
                "3,4"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "6",
                  "10",
                  "9",
                  "7",
                  "4"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định khoảng tin cậy đối xứng cho trọng lượng trung bình của loại sản phẩm nói trên với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Sản phẩm có trọng lượng không quá $3,1$ kg được đánh giá là loại B. Xác định tỷ lệ sản phẩm loại B tối đa với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Với $n = 36 > 30$: $\\overline{x} \\approx 3,1806$ kg, $s \\approx 0,1261$ kg, $z_{0,025} = 1,96$.\n$$\\varepsilon = 1,96 \\cdot \\frac{0,1261}{\\sqrt{36}} \\approx 0,0412 \\implies (3,1394;\\; 3,2218) \\text{ kg}$$\n\n**(b)** Số sản phẩm loại B ($\\le 3,1$ kg): $m = 6 + 10 = 16 \\implies f = \\frac{16}{36} = \\frac{4}{9}$.\nVới độ tin cậy $95\\%$ (một phía $\\implies z_{0,05} = 1,645$):\n$$p_{\\max} = f + z_{0,05}\\sqrt{\\frac{f(1 - f)}{n}} = \\frac{4}{9} + 1,645\\sqrt{\\frac{\\frac{4}{9}\\cdot\\frac{5}{9}}{36}} \\approx 0,5807$$\nVậy tỷ lệ sản phẩm loại B tối đa là $58,07\\%$ (khoảng $(0;\\; 0,5807)$).",
          "finalAnswer": "(a) $(3,1394;\\; 3,2218)$ kg; (b) Tối đa $58,07\\%$ (khoảng $(0;\\; 0,5807)$)"
        },
        {
          "id": "2024.2-mi2020-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Với số liệu ở Câu 4 và với mức ý nghĩa $1\\%$ liệu có thể khẳng định rằng trọng lượng trung bình của loại sản phẩm đó lớn hơn $3,1$ kg hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 3,1$ và $H_1: \\mu > 3,1$ ($\\alpha = 0,01 \\implies W_{0,01} = (2,326; +\\infty)$).\nGiá trị quan sát ($n = 36,\\; \\overline{x} = 3,1806,\\; s = 0,1261$):\n$$k_{qs} = \\frac{3,1806 - 3,1}{0,1261}\\sqrt{36} \\approx 3,835 \\in W_{0,01}$$\nBác bỏ $H_0$, chấp nhận $H_1$: Với mức ý nghĩa $1\\%$, có thể khẳng định trọng lượng trung bình của loại sản phẩm đó lớn hơn $3,1$ kg.",
          "finalAnswer": "Có thể khẳng định ($k_{qs} \\approx 3,835 > 2,326$, bác bỏ $H_0$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng các giá trị tới hạn",
        "tables": [
          {
            "caption": "Giá trị tới hạn phân phối chuẩn tắc ($z_a$)",
            "headers": [
              "$a$",
              "0,1",
              "0,05",
              "0,025",
              "0,01",
              "0,005",
              "0,001"
            ],
            "rows": [
              [
                "$z_a$",
                "1,282",
                "1,645",
                "1,96",
                "2,326",
                "2,576",
                "3,090"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,01",
              "0,005"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "15",
                "1,753",
                "2,606",
                "2,947"
              ],
              [
                "27",
                "1,703",
                "2,473",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.2-mi2021-de2",
      "semester": "2024.2",
      "courseCode": "MI2021",
      "title": "Đề 2 - 20242 - MI2021",
      "section": "Giải đề thi cuối kỳ 2024 và 2023",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.13639",
      "fileSlug": "2024.2-mi2021-de2",
      "questions": [
        {
          "id": "2024.2-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 3,
          "topics": [
            "Phân phối nhị thức",
            "Xác suất có điều kiện",
            "Tìm kích thước mẫu"
          ],
          "statement": "Một vùng dân cư có tỉ lệ người bị mắc bệnh sốt virus là $6\\%$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trong $15$ người ngẫu nhiên được kiểm tra có ít nhất một người bị mắc bệnh sốt virus."
            },
            {
              "label": "b",
              "text": "Biết rằng trong $15$ người ngẫu nhiên được kiểm tra có ít nhất hai người bị mắc bệnh sốt virus, tính xác suất người thứ nhất bị mắc bệnh sốt virus."
            },
            {
              "label": "c",
              "text": "Cần chọn ra ít nhất bao nhiêu người kiểm tra để xác suất trong số họ có ít nhất một người bị mắc bệnh sốt virus không nhỏ hơn $98\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Tỷ lệ người mắc bệnh là $p = 0,06 \\implies q = 1 - p = 0,94$.\nGọi $X$ là số người mắc bệnh trong $15$ người được kiểm tra, ta có $X \\sim B(15;\\; 0,06)$ với $P(X = k) = C_{15}^k p^k q^{15-k}$.\n\n**a)** Xác suất có ít nhất một người mắc bệnh:\n$$P(X = 0) = C_{15}^0 (0,06)^0 (0,94)^{15} \\approx 0,3953$$\n$$P(X \\ge 1) = 1 - P(X = 0) = 1 - 0,3953 = 0,6047$$\n\n**b)** Gọi $B$ là biến cố \"$X \\ge 2$\" và $A_1$ là biến cố \"người thứ nhất mắc bệnh\". Cần tính $P(A_1 \\mid B) = \\frac{P(A_1 B)}{P(B)}$:\n- Tính $P(B)$:\n  $$P(X = 1) = C_{15}^1 (0,06)^1 (0,94)^{14} \\approx 0,3785$$\n  $$P(B) = P(X \\ge 2) = 1 - [P(X = 0) + P(X = 1)] = 1 - (0,3953 + 0,3785) = 0,2262$$\n- Tính $P(A_1 B)$: Biến cố $A_1 B$ xảy ra khi người thứ nhất mắc bệnh và trong $14$ người còn lại có ít nhất $1$ người mắc bệnh. Gọi $Y \\sim B(14;\\; 0,06)$ là số người mắc bệnh trong $14$ người còn lại:\n  $$P(Y \\ge 1) = 1 - 0,94^{14} \\approx 1 - 0,4205 = 0,5795$$\n  $$P(A_1 B) = P(A_1) \\cdot P(Y \\ge 1) = 0,06 \\times 0,5795 = 0,03477$$\n- Suy ra:\n  $$P(A_1 \\mid B) = \\frac{0,03477}{0,2262} \\approx 0,1537$$\n\n**c)** Gọi $n$ là số người cần chọn. Xác suất có ít nhất một người mắc bệnh là $1 - 0,94^n$. Ta cần:\n$$1 - 0,94^n \\ge 0,98 \\iff 0,94^n \\le 0,02 \\iff n \\ge \\frac{\\ln(0,02)}{\\ln(0,94)} \\approx 63,22$$\nVì $n$ là số nguyên nên chọn $n_{\\min} = 64$ người.",
          "finalAnswer": "a) $0,6047$; b) $\\approx 0,1537$; c) Ít nhất $64$ người",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2024.2-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "topics": [
            "Phân phối siêu bội",
            "Biến ngẫu nhiên rời rạc",
            "Kỳ vọng"
          ],
          "statement": "Lô hàng I có $20$ sản phẩm trong đó có $18$ sản phẩm loại A, lô hàng II có $24$ sản phẩm trong đó có $20$ sản phẩm loại A. Lấy ngẫu nhiên từ mỗi lô $2$ sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để số sản phẩm loại A lấy từ lô I ít hơn số sản phẩm loại A lấy từ lô II."
            },
            {
              "label": "b",
              "text": "Gọi $X$ là số sản phẩm loại A có trong $4$ sản phẩm được lấy ra. Tìm kỳ vọng của $X$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_1, X_2$ lần lượt là số sản phẩm loại A lấy từ Lô I và Lô II ($X_1, X_2 \\in \\{0, 1, 2\\}$, độc lập).\n\n**a)** Tính phân phối siêu bội cho từng lô:\n- Lô I ($N = 20, M = 18, n = 2$):\n  $$P(X_1 = 0) = \\frac{C_{18}^0 C_2^2}{C_{20}^2} = \\frac{1}{190}, \\quad P(X_1 = 1) = \\frac{C_{18}^1 C_2^1}{C_{20}^2} = \\frac{36}{190}, \\quad P(X_1 = 2) = \\frac{C_{18}^2 C_2^0}{C_{20}^2} = \\frac{153}{190}$$\n- Lô II ($N = 24, M = 20, n = 2$):\n  $$P(X_2 = 0) = \\frac{C_{20}^0 C_4^2}{C_{24}^2} = \\frac{6}{276}, \\quad P(X_2 = 1) = \\frac{C_{20}^1 C_4^1}{C_{24}^2} = \\frac{80}{276}, \\quad P(X_2 = 2) = \\frac{C_{20}^2 C_4^0}{C_{24}^2} = \\frac{190}{276}$$\nXác suất để $X_1 < X_2$:\n$$P(X_1 < X_2) = P(X_1 = 0)P(X_2 = 1) + P(X_1 = 0)P(X_2 = 2) + P(X_1 = 1)P(X_2 = 2)$$\n$$= \\frac{1}{190}\\cdot\\frac{80}{276} + \\frac{1}{190}\\cdot\\frac{190}{276} + \\frac{36}{190}\\cdot\\frac{190}{276} = \\frac{237}{1748} \\approx 0,1356$$\n\n**b)** Ta có $X = X_1 + X_2$. Áp dụng công thức kỳ vọng phân phối siêu bội $E = n\\frac{M}{N}$:\n- $E(X_1) = 2 \\cdot \\frac{18}{20} = 1,8 = \\frac{9}{5}$\n- $E(X_2) = 2 \\cdot \\frac{20}{24} = \\frac{5}{3}$\nSuy ra:\n$$E(X) = E(X_1) + E(X_2) = \\frac{9}{5} + \\frac{5}{3} = \\frac{52}{15} \\approx 3,4667 \\text{ (sản phẩm)}$$",
          "finalAnswer": "a) $\\frac{237}{1748} \\approx 0,1356$; b) $E(X) = \\frac{52}{15}$ sản phẩm",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2024.2-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Cân thử một số quả trứng vịt trong một trại chăn nuôi ta có kết quả sau:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng trứng vịt (n = 100)",
              "headers": [
                "Trọng lượng (gam)",
                "60",
                "65",
                "70",
                "75",
                "80",
                "85"
              ],
              "rows": [
                [
                  "Số quả trứng",
                  "4",
                  "16",
                  "25",
                  "30",
                  "15",
                  "10"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định khoảng tin cậy đối xứng với độ tin cậy $95\\%$ cho trọng lượng trung bình của trứng vịt trong trại chăn nuôi đó."
            },
            {
              "label": "b",
              "text": "Trứng vịt từ $80$ gam trở lên là trứng vịt cỡ lớn. Hãy xác định tỷ lệ trứng vịt cỡ lớn tối thiểu của trại chăn nuôi trên với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Xử lý mẫu số liệu:\n- Kích thước mẫu: $n = 4 + 16 + 25 + 30 + 15 + 10 = 100$ ($n > 30$).\n- Trung bình mẫu: $\\overline{x} = \\frac{7330}{100} = 73,3$ gam.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s = \\sqrt{\\frac{4211}{99}} \\approx 6,521913$ gam.\n\n**a)** Khoảng tin cậy đối xứng $95\\%$ cho trọng lượng trung bình $\\mu$:\nĐộ tin cậy $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$.\nĐộ chính xác:\n$$\\varepsilon = z_{0,025}\\frac{s}{\\sqrt{n}} = 1,96 \\cdot \\frac{6,521913}{10} \\approx 1,278295$$\nKhoảng tin cậy $95\\%$ là:\n$$(\\overline{x} - \\varepsilon;\\; \\overline{x} + \\varepsilon) = (72,021705;\\; 74,578295) \\text{ gam}$$\n\n**b)** Tỷ lệ trứng vịt cỡ lớn ($\\ge 80$ gam) tối thiểu với độ tin cậy $95\\%$:\n- Số trứng cỡ lớn: $m = 15 + 10 = 25 \\implies f = \\frac{25}{100} = 0,25$.\n- Với $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,05} = 1,645$, cận dưới của tỷ lệ $p$ là:\n  $$p_{\\min} = f - z_{0,05}\\sqrt{\\frac{f(1 - f)}{n}} = 0,25 - 1,645\\sqrt{\\frac{0,25 \\cdot 0,75}{100}} \\approx 0,178770$$\nKhoảng ước lượng một phía: $(0,178770;\\; 1)$ (tối thiểu khoảng $17,88\\%$).",
          "finalAnswer": "a) $(72,021705;\\; 74,578295)$ gam; b) Tối thiểu $0,178770$ (khoảng $(0,178770;\\; 1)$)",
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation"
        },
        {
          "id": "2024.2-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "topics": [
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Với số liệu ở Câu 3 và với mức ý nghĩa $1\\%$, liệu có thể khẳng định rằng trọng lượng trung bình của trứng vịt trong trại chăn nuôi đó nhỏ hơn $75$ gam hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt giả thuyết:\n- $H_0: \\mu = 75$ (gam)\n- $H_1: \\mu < 75$ (kiểm định phía trái)\n\nVì $n = 100 > 30$ và chưa biết phương sai tổng thể, dùng tiêu chuẩn kiểm định:\n$$U = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n}$$\nGiá trị quan sát với $\\overline{x} = 73,3,\\; s = 6,521913,\\; n = 100$:\n$$U_{qs} = \\frac{(73,3 - 75)\\cdot 10}{6,521913} \\approx -2,6066$$\nVới $\\alpha = 0,01$, giá trị tới hạn $z_{0,01} = 2,326 \\implies$ miền bác bỏ phía trái $W_{0,01} = (-\\infty;\\; -2,326)$.\nVì $U_{qs} \\approx -2,6066 < -2,326$ nên $U_{qs} \\in W_{0,01}$: Bác bỏ $H_0$, chấp nhận $H_1$.\nKết luận: Với mức ý nghĩa $1\\%$, có đủ cơ sở khẳng định trọng lượng trung bình của trứng vịt nhỏ hơn $75$ gam.",
          "finalAnswer": "Có thể khẳng định ($U_{qs} \\approx -2,6066 < -2,326$, bác bỏ $H_0$)",
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng các giá trị tới hạn",
        "tables": [
          {
            "caption": "Giá trị tới hạn phân phối chuẩn tắc",
            "headers": [
              "$\\alpha$",
              "0,1",
              "0,05",
              "0,025",
              "0,01",
              "0,005",
              "0,001"
            ],
            "rows": [
              [
                "$z_\\alpha$",
                "1,282",
                "1,645",
                "1,960",
                "2,326",
                "2,576",
                "3,090"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,01",
              "0,005"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "15",
                "1,753",
                "2,600",
                "2,947"
              ],
              [
                "27",
                "1,703",
                "2,473",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.2-mi2021-de1",
      "semester": "2024.2",
      "courseCode": "MI2021",
      "title": "Đề số 1 - 2024.2 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2024.2-mi2021-de1",
      "questions": [
        {
          "id": "2024.2-mi2021-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 3,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Xác suất có điều kiện",
            "Tìm kích thước mẫu"
          ],
          "statement": "Một vùng dân cư có tỉ lệ người bị mắc bệnh sốt xuất huyết là $5\\%$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trong $20$ người ngẫu nhiên được kiểm tra có ít nhất một người bị mắc bệnh sốt xuất huyết."
            },
            {
              "label": "b",
              "text": "Biết rằng trong $20$ người ngẫu nhiên được kiểm tra có ít nhất hai người bị mắc bệnh sốt xuất huyết, tính xác suất người thứ nhất bị mắc bệnh sốt xuất huyết."
            },
            {
              "label": "c",
              "text": "Cần chọn ra ít nhất bao nhiêu người kiểm tra để xác suất trong số họ có ít nhất một người bị mắc bệnh sốt xuất huyết không nhỏ hơn $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X \\sim B(20;\\; 0,05)$ là số người mắc bệnh trong $20$ người.\n\n**(a)** $P(X \\ge 1) = 1 - 0,95^{20} \\approx 1 - 0,3585 = 0,6415$.\n\n**(b)** Gọi $A_1$ là biến cố người thứ nhất mắc bệnh và $B = \\{X \\ge 2\\}$.\n- $P(B) = 1 - 0,95^{20} - 20(0,05)(0,95)^{19} \\approx 0,26416$.\n- $P(A_1 B) = P(A_1)\\cdot P(\\text{trong 19 người còn lại có } \\ge 1 \\text{ người mắc}) = 0,05(1 - 0,95^{19}) \\approx 0,03113$.\n- Suy ra $P(A_1 \\mid B) = \\frac{0,03113}{0,26416} \\approx 0,1179$.\n\n**(c)** $1 - 0,95^n \\ge 0,99 \\iff n \\ge \\frac{\\ln(0,01)}{\\ln(0,95)} \\approx 89,78 \\implies n_{\\min} = 90$ người.",
          "finalAnswer": "(a) $\\approx 0,6415$; (b) $\\approx 0,1179$; (c) Ít nhất $90$ người"
        },
        {
          "id": "2024.2-mi2021-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối siêu bội",
            "Kỳ vọng"
          ],
          "statement": "Lô hàng I có $24$ sản phẩm trong đó có $20$ sản phẩm loại A, lô hàng II có $20$ sản phẩm trong đó có $18$ sản phẩm loại A. Lấy ngẫu nhiên từ mỗi lô $2$ sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để số sản phẩm loại A lấy từ lô I nhiều hơn số sản phẩm loại A lấy từ lô II."
            },
            {
              "label": "b",
              "text": "Gọi $X$ là số sản phẩm loại A có trong $4$ sản phẩm được lấy ra. Tìm kỳ vọng của $X$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_1, X_2$ lần lượt là số sản phẩm loại A lấy từ lô I và lô II (độc lập).\n- Lô I: $P(X_1=0) = \\frac{6}{276},\\; P(X_1=1) = \\frac{80}{276},\\; P(X_1=2) = \\frac{190}{276}$.\n- Lô II: $P(X_2=0) = \\frac{1}{190},\\; P(X_2=1) = \\frac{36}{190},\\; P(X_2=2) = \\frac{153}{190}$.\n\n**(a)** $P(X_1 > X_2) = P(X_1=1)P(X_2=0) + P(X_1=2)[P(X_2=0) + P(X_2=1)]$:\n$$= \\frac{80}{276}\\cdot\\frac{1}{190} + \\frac{190}{276}\\cdot\\frac{37}{190} = \\frac{237}{1748} \\approx 0,1356$$\n\n**(b)** $E(X) = E(X_1) + E(X_2) = 2\\cdot\\frac{20}{24} + 2\\cdot\\frac{18}{20} = \\frac{5}{3} + \\frac{9}{5} = \\frac{52}{15} \\approx 3,4667$ sản phẩm.",
          "finalAnswer": "(a) $\\frac{237}{1748} \\approx 0,1356$; (b) $E(X) = \\frac{52}{15} \\approx 3,4667$"
        },
        {
          "id": "2024.2-mi2021-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Cân thử một số quả trứng gà trong một trại chăn nuôi ta có kết quả sau:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng 100 quả trứng gà",
              "headers": [
                "Trọng lượng (gam)",
                "40",
                "45",
                "50",
                "55",
                "60",
                "65"
              ],
              "rows": [
                [
                  "Số quả trứng",
                  "4",
                  "16",
                  "25",
                  "30",
                  "15",
                  "10"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Xác định khoảng tin cậy đối xứng với độ tin cậy $95\\%$ cho trọng lượng trung bình của trứng gà trong trại chăn nuôi đó."
            },
            {
              "label": "b",
              "text": "Trứng gà từ $60$ gam trở lên là trứng gà cỡ lớn. Hãy xác định tỷ lệ trứng gà cỡ lớn tối đa của trại chăn nuôi trên với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Từ bảng số liệu ($n = 100$): $\\overline{x} = 53,3$ gam, $s \\approx 6,5219$ gam.\n\n**(a)** Khoảng tin cậy đối xứng $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{6,5219}{10} \\approx 1,2783 \\implies (52,0217;\\; 54,5783) \\text{ gam}$$\n\n**(b)** Số trứng cỡ lớn ($\\ge 60$g): $m = 25 \\implies f = 0,25$. Độ tin cậy $95\\%$ (một phía $\\implies z_{0,05} = 1,645$):\n$$p_{\\max} = 0,25 + 1,645\\sqrt{\\frac{0,25 \\cdot 0,75}{100}} \\approx 0,3212 \\quad (32,12\\%)$$",
          "finalAnswer": "(a) $(52,0217;\\; 54,5783)$ gam; (b) Tối đa $32,12\\%$ (khoảng $(0;\\; 0,3212)$)"
        },
        {
          "id": "2024.2-mi2021-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Với số liệu ở câu 3 và với mức ý nghĩa $1\\%$ liệu có thể khẳng định rằng trọng lượng trung bình của trứng gà trong trại chăn nuôi đó lớn hơn $50$ gam hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 50$ và $H_1: \\mu > 50$ ($\\alpha = 0,01 \\implies W_{0,01} = (2,326; +\\infty)$).\n$$U_{qs} = \\frac{53,3 - 50}{6,5219}\\sqrt{100} \\approx 5,0599 > 2,326$$\nBác bỏ $H_0$: Với mức ý nghĩa $1\\%$, có đủ cơ sở khẳng định trọng lượng trung bình của trứng gà lớn hơn $50$ gam.",
          "finalAnswer": "Có thể khẳng định ($U_{qs} \\approx 5,0599 > 2,326$, bác bỏ $H_0$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng các giá trị tới hạn",
        "tables": [
          {
            "caption": "Giá trị tới hạn phân phối chuẩn tắc ($z_a$)",
            "headers": [
              "$a$",
              "0,1",
              "0,05",
              "0,025",
              "0,01",
              "0,005",
              "0,001"
            ],
            "rows": [
              [
                "$z_a$",
                "1,282",
                "1,645",
                "1,96",
                "2,326",
                "2,576",
                "3,090"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn phân phối Student",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,01",
              "0,005"
            ],
            "rows": [
              [
                "12",
                "1,782",
                "2,681",
                "3,055"
              ],
              [
                "15",
                "1,753",
                "2,606",
                "2,947"
              ],
              [
                "27",
                "1,703",
                "2,473",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.2-mi2021-de2-bongro",
      "semester": "2024.2",
      "courseCode": "MI2021",
      "title": "Đề số 2 (Bóng rổ) - 2024.2 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2024.2-mi2021-de2-bongro",
      "questions": [
        {
          "id": "2024.2-mi2021-de2b-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2.5,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Xác suất có điều kiện"
          ],
          "statement": "Một cầu thủ bóng rổ có xác suất ném trúng rổ ở mỗi lần ném là $0,7$. Giả sử cầu thủ đó thực hiện $5$ lần ném độc lập.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để cầu thủ đó ném trúng rổ ít nhất $3$ lần."
            },
            {
              "label": "b",
              "text": "Biết rằng cầu thủ đó ném trúng rổ ít nhất $2$ lần, tính xác suất để cầu thủ đó ném trúng rổ ít nhất $3$ lần."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X \\sim B(5;\\; 0,7)$ là số lần ném trúng.\n- $P(X = 0) = 0,3^5 = 0,00243$\n- $P(X = 1) = 5(0,7)(0,3)^4 = 0,02835$\n- $P(X = 2) = 10(0,7)^2(0,3)^3 = 0,13230$\n\n**(a)** $P(X \\ge 3) = 1 - (0,00243 + 0,02835 + 0,13230) = 0,83692$.\n\n**(b)** Vì $\\{X \\ge 3\\} \\subset \\{X \\ge 2\\}$ và $P(X \\ge 2) = 1 - 0,00243 - 0,02835 = 0,96922$:\n$$P(X \\ge 3 \\mid X \\ge 2) = \\frac{P(X \\ge 3)}{P(X \\ge 2)} = \\frac{0,83692}{0,96922} \\approx 0,8635$$",
          "finalAnswer": "(a) $0,83692$; (b) $\\approx 0,8635$"
        },
        {
          "id": "2024.2-mi2021-de2b-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2.5,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Phân phối siêu bội",
            "Kỳ vọng"
          ],
          "statement": "Có hai hộp bi. Hộp thứ nhất có $6$ bi đỏ và $2$ bi trắng. Hộp thứ hai có $4$ bi đỏ và $2$ bi trắng. Lấy ngẫu nhiên đồng thời $2$ bi từ hộp thứ nhất và $1$ bi từ hộp thứ hai. Gọi $X$ là biến ngẫu nhiên chỉ số bi trắng trong $3$ bi lấy ra.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Lập bảng phân phối xác suất của $X$."
            },
            {
              "label": "b",
              "text": "Gọi $Y$ là biến ngẫu nhiên chỉ số bi đỏ trong $3$ bi lấy ra. Tính $E(X),\\; E(Y)$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_1, X_2$ là số bi trắng lấy từ hộp $1$ và hộp $2$ ($X = X_1 + X_2$, độc lập):\n- Hộp 1 ($C_8^2 = 28$): $P(X_1=0) = \\frac{15}{28},\\; P(X_1=1) = \\frac{12}{28},\\; P(X_1=2) = \\frac{1}{28}$.\n- Hộp 2: $P(X_2=0) = \\frac{4}{6} = \\frac{2}{3},\\; P(X_2=1) = \\frac{2}{6} = \\frac{1}{3}$.\n\n**(a)** Phân phối xác suất của $X \\in \\{0, 1, 2, 3\\}$:\n- $P(X = 0) = \\frac{15}{28}\\cdot\\frac{2}{3} = \\frac{30}{84} = \\frac{5}{14}$\n- $P(X = 1) = \\frac{15}{28}\\cdot\\frac{1}{3} + \\frac{12}{28}\\cdot\\frac{2}{3} = \\frac{39}{84} = \\frac{13}{28}$\n- $P(X = 2) = \\frac{12}{28}\\cdot\\frac{1}{3} + \\frac{1}{28}\\cdot\\frac{2}{3} = \\frac{14}{84} = \\frac{1}{6}$\n- $P(X = 3) = \\frac{1}{28}\\cdot\\frac{1}{3} = \\frac{1}{84}$\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{5}{14}$ | $\\frac{13}{28}$ | $\\frac{1}{6}$ | $\\frac{1}{84}$ |\n\n**(b)** $E(X) = E(X_1) + E(X_2) = 2\\cdot\\frac{2}{8} + 1\\cdot\\frac{2}{6} = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$.\nVì $Y = 3 - X \\implies E(Y) = 3 - \\frac{5}{6} = \\frac{13}{6}$.",
          "finalAnswer": "(a) $P = \\left\\{\\frac{5}{14}, \\frac{13}{28}, \\frac{1}{6}, \\frac{1}{84}\\right\\}$; (b) $E(X) = \\frac{5}{6},\\; E(Y) = \\frac{13}{6}$"
        },
        {
          "id": "2024.2-mi2021-de2b-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Ước lượng không chệch",
            "Khoảng tin cậy cho kỳ vọng"
          ],
          "statement": "Giả sử tuổi thọ (đơn vị: tháng) của một loại bóng đèn là biến ngẫu nhiên $Z$ có phân phối chuẩn. Một mẫu ngẫu nhiên gồm $100$ bóng đèn được tiến hành kiểm tra và thu được kết quả như sau:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng tuổi thọ 100 bóng đèn (tháng)",
              "headers": [
                "Tuổi thọ (tháng)",
                "[12-14)",
                "[14-16)",
                "[16-18)",
                "[18-20)",
                "[20-22)",
                "[22-24)",
                "[24-26)"
              ],
              "rows": [
                [
                  "Số bóng đèn",
                  "9",
                  "21",
                  "31",
                  "22",
                  "12",
                  "3",
                  "2"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm ước lượng không chệch của kỳ vọng và phương sai của biến ngẫu nhiên $Z$."
            },
            {
              "label": "b",
              "text": "Tìm khoảng tin cậy cho tuổi thọ trung bình của bóng đèn với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Giá trị đại diện các khoảng: $13, 15, 17, 19, 21, 23, 25$ ($n = 100$).\n\n**(a)** Ước lượng không chệch của kỳ vọng là trung bình mẫu $\\overline{z}$, và của phương sai là phương sai mẫu hiệu chỉnh $s^2$:\n$$\\overline{z} = \\frac{1748}{100} = 17,48 \\text{ (tháng)}$$\n$$s^2 = \\frac{1}{99}\\sum n_i (z_i - 17,48)^2 \\approx 7,2824 \\implies s \\approx 2,6986 \\text{ (tháng)}$$\n\n**(b)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{2,6986}{10} \\approx 0,5289 \\implies (16,9511;\\; 18,0089) \\text{ tháng}$$",
          "finalAnswer": "(a) $\\overline{z} = 17,48,\\; s^2 \\approx 7,2824$; (b) $(16,9511;\\; 18,0089)$ tháng"
        },
        {
          "id": "2024.2-mi2021-de2b-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 3,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho tỷ lệ",
            "So sánh hai tỷ lệ"
          ],
          "statement": "Một phân xưởng có hai máy I và II cùng sản xuất một loại sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Để đánh giá tỷ lệ phế phẩm do máy I sản xuất, người ta kiểm tra ngẫu nhiên $200$ sản phẩm thấy có $32$ phế phẩm. Với độ tin cậy $95\\%$, hãy tìm ước lượng khoảng cho tỷ lệ phế phẩm do máy I sản xuất."
            },
            {
              "label": "b",
              "text": "Kiểm tra ngẫu nhiên $150$ sản phẩm do máy II sản xuất thấy có $16$ phế phẩm. Với mức ý nghĩa $1\\%$, có thể kết luận tỷ lệ phế phẩm do máy I và II sản xuất là như nhau hay không? Vì sao?"
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Máy I: $n_1 = 200,\\; m_1 = 32 \\implies f_1 = 0,16$. Độ tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,16 \\cdot 0,84}{200}} \\approx 0,0508 \\implies (0,1092;\\; 0,2108)$$\n\n**(b)** Máy II: $n_2 = 150,\\; m_2 = 16 \\implies f_2 = \\frac{16}{150} \\approx 0,1067$.\nKiểm định $H_0: p_1 = p_2$ với $H_1: p_1 \\ne p_2$ ($\\alpha = 0,01 \\implies W_{0,01} = (-\\infty; -2,576) \\cup (2,576; +\\infty)$).\nTỷ lệ gộp $\\hat{p} = \\frac{32 + 16}{200 + 150} = \\frac{48}{350} \\approx 0,1371$.\n$$Z_{qs} = \\frac{0,16 - 0,1067}{\\sqrt{0,1371 \\cdot 0,8629\\left(\\frac{1}{200} + \\frac{1}{150}\\right)}} \\approx 1,4354 \\notin W_{0,01}$$\nChưa có cơ sở bác bỏ $H_0$: Có thể kết luận tỷ lệ phế phẩm do hai máy I và II sản xuất là như nhau với mức ý nghĩa $1\\%$.",
          "finalAnswer": "(a) $(0,1092;\\; 0,2108)$; (b) Có thể coi là như nhau ($Z_{qs} \\approx 1,4354 \\notin W_{0,01}$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng phân phối chuẩn tắc",
        "tables": [
          {
            "caption": "Hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "1,282",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,9",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.1-mi2020-de3",
      "semester": "2024.1",
      "courseCode": "MI2020",
      "title": "Đề 3 - 20241 - MI2020",
      "section": "Giải đề thi cuối kỳ 2024 và 2023",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.13640",
      "fileSlug": "2024.1-mi2020-de3",
      "questions": [
        {
          "id": "2024.1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "topics": [
            "Xác suất biến cố",
            "Biến cố xung khắc"
          ],
          "statement": "Cho $A$ và $B$ là hai sự kiện trong cùng một phép thử thỏa mãn $P(A) = 0,4;\\; P(B) = 0,5$ và $P(\\overline{A}B) = 0,3$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "$A$ và $B$ có xung khắc không? Tại sao?"
            },
            {
              "label": "2",
              "text": "Tính $P(A + B)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Xét tính xung khắc của $A$ và $B$:\nTa có $P(B) = P(AB) + P(\\overline{A}B) \\implies P(AB) = P(B) - P(\\overline{A}B) = 0,5 - 0,3 = 0,2$.\nHai sự kiện $A$ và $B$ xung khắc khi và chỉ khi $P(AB) = 0$. Vì $P(AB) = 0,2 \\ne 0$ nên $A$ và $B$ không xung khắc.\n\n**(2)** Tính $P(A + B)$:\n$$P(A + B) = P(A) + P(B) - P(AB) = 0,4 + 0,5 - 0,2 = 0,7$$",
          "finalAnswer": "(1) Không xung khắc ($P(AB) = 0,2 \\ne 0$); (2) $P(A+B) = 0,7$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2024.1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên liên tục",
            "Hàm của biến ngẫu nhiên",
            "Kỳ vọng"
          ],
          "statement": "Hàm mật độ xác suất của biến ngẫu nhiên $X$ là:\n$$f(x) = \\begin{cases} \\frac{2x}{15} & \\text{nếu } x \\in [1, 4] \\\\ 0 & \\text{nếu } x \\notin [1, 4] \\end{cases}$$\nĐặt $Y = [X]$, trong đó $[x]$ là số nguyên lớn nhất không vượt quá $x$. Giả sử $Z = 2Y + 1$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Tìm phân phối xác suất của $Z$."
            },
            {
              "label": "2",
              "text": "Tính $E(Z)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Vì $X \\in [1, 4]$, phần nguyên $Y = [X]$ nhận các giá trị $\\{1, 2, 3, 4\\}$:\n- $1 \\le X < 2 \\implies Y = 1 \\implies Z = 3$\n- $2 \\le X < 3 \\implies Y = 2 \\implies Z = 5$\n- $3 \\le X < 4 \\implies Y = 3 \\implies Z = 7$\n- $X = 4 \\implies Y = 4 \\implies Z = 9$\n\nTính xác suất tại từng giá trị của $Z$:\n- $P(Z = 3) = P(1 \\le X < 2) = \\int_1^2 \\frac{2x}{15}\\,dx = \\frac{3}{15} = \\frac{1}{5}$\n- $P(Z = 5) = P(2 \\le X < 3) = \\int_2^3 \\frac{2x}{15}\\,dx = \\frac{5}{15} = \\frac{1}{3}$\n- $P(Z = 7) = P(3 \\le X < 4) = \\int_3^4 \\frac{2x}{15}\\,dx = \\frac{7}{15}$\n- $P(Z = 9) = P(X = 4) = 0$ (vì $X$ là biến ngẫu nhiên liên tục).\n\nBảng phân phối xác suất của $Z$:\n\n| $Z$ | $3$ | $5$ | $7$ | $9$ |\n| --- | --- | --- | --- | --- |\n| $P(Z=z)$ | $\\frac{3}{15}$ | $\\frac{1}{3}$ | $\\frac{7}{15}$ | $0$ |\n\n**(2)** Kỳ vọng của $Z$:\n$$E(Z) = 3\\cdot\\frac{3}{15} + 5\\cdot\\frac{5}{15} + 7\\cdot\\frac{7}{15} + 9\\cdot 0 = \\frac{9 + 25 + 49}{15} = \\frac{83}{15}$$",
          "finalAnswer": "(1) $Z \\in \\{3, 5, 7, 9\\}$ với $P = \\{\\frac{3}{15}, \\frac{1}{3}, \\frac{7}{15}, 0\\}$; (2) $E(Z) = \\frac{83}{15}$",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2024.1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Phân phối đều trên miền"
          ],
          "statement": "Người ta sử dụng 2 phương pháp đo độ nhẵn bề mặt để đánh giá chất lượng giấy, các phép đo được ghi lại dưới dạng độ lệch so với độ nhẵn bề mặt theo đơn vị được mã hóa. Phân phối xác suất đồng thời của 2 phép đo $U$ và $V$ là phân phối đều trên miền $D = \\{0 < u < 4,\\; v > 0,\\; u - 1 < v < u + 1\\}$, nghĩa là $f_{U,V}(u, v) = c$ với $(u, v) \\in D$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Tìm hằng số $c$ sao cho $f_{U,V}(u, v)$ là hàm mật độ xác suất đồng thời của 2 phép đo."
            },
            {
              "label": "2",
              "text": "Tính $P(U < 0,5;\\; V < 0,5)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Điều kiện chuẩn hóa $\\iint_D c\\,du\\,dv = 1$. Chia miền $D$ theo $u$:\n- Khi $0 < u < 1$: $0 < v < u + 1$\n- Khi $1 < u < 4$: $u - 1 < v < u + 1$\n\n$$\\int_0^1 \\left(\\int_0^{u+1} c\\,dv\\right)du + \\int_1^4 \\left(\\int_{u-1}^{u+1} c\\,dv\\right)du = c\\left(\\frac{3}{2} + 6\\right) = \\frac{15}{2}c = 1 \\implies c = \\frac{2}{15}$$\n\n**(2)** Xét miền $D' = \\{0 < u < 0,5;\\; 0 < v < 0,5\\}$. Mọi điểm trong $D'$ đều thỏa $v > 0$ và $u - 1 < 0 < v < 0,5 < 1 < u + 1$, nên $D' \\subset D$.\nDo đó:\n$$P(U < 0,5;\\; V < 0,5) = \\int_0^{0,5} \\int_0^{0,5} \\frac{2}{15}\\,dv\\,du = \\frac{2}{15} \\cdot 0,5 \\cdot 0,5 = \\frac{1}{30}$$",
          "finalAnswer": "(1) $c = \\frac{2}{15}$; (2) $P(U < 0,5; V < 0,5) = \\frac{1}{30}$",
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d"
        },
        {
          "id": "2024.1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "topics": [
            "Ước lượng không chệch và hiệu quả",
            "Khoảng tin cậy cho kỳ vọng",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Bài toán gồm 2 ý độc lập về lý thuyết ước lượng điểm và ước lượng khoảng:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Giả sử $(X_1, X_2, \\dots, X_9)$ là một mẫu ngẫu nhiên được lập từ một tổng thể có kỳ vọng $\\mu$ và phương sai $\\sigma^2$. Xét các ước lượng $\\theta_1 = \\frac{X_1 + X_2 + \\dots + X_9}{9}$ và $\\theta_2 = \\frac{3X_1 - X_5 + X_9}{3}$.\n(a) $\\theta_1$ và $\\theta_2$ có phải là các ước lượng không chệch cho $\\mu$ không, tại sao?\n(b) Ước lượng nào tốt hơn và tốt hơn theo nghĩa nào?"
            },
            {
              "label": "2",
              "text": "Giả sử tuổi thọ (đơn vị: giờ) của loại bóng đèn 75 watt có phân phối chuẩn với độ lệch chuẩn là $25$ giờ. Một mẫu ngẫu nhiên gồm $20$ bóng đèn có tuổi thọ trung bình là $1014$ giờ.\n(a) Xây dựng khoảng tin cậy đối xứng $95\\%$ cho tuổi thọ trung bình của loại bóng đèn nói trên.\n(b) Nếu muốn chiều rộng của khoảng tin cậy ở (a) không lớn hơn $6$ giờ thì nên sử dụng kích thước mẫu là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "**(1) So sánh hai ước lượng $\\theta_1$ và $\\theta_2$**\nCác $X_i$ độc lập, cùng phân phối với $E(X_i) = \\mu$ và $V(X_i) = \\sigma^2$ ($i = 1, \\dots, 9$).\n- **(a)** Tính kỳ vọng:\n  $$E(\\theta_1) = \\frac{1}{9}\\sum_{i=1}^9 E(X_i) = \\frac{9\\mu}{9} = \\mu$$\n  $$E(\\theta_2) = \\frac{3}{3}E(X_1) - \\frac{1}{3}E(X_5) + \\frac{1}{3}E(X_9) = \\mu - \\frac{\\mu}{3} + \\frac{\\mu}{3} = \\mu$$\n  Do đó cả $\\theta_1$ và $\\theta_2$ đều là các ước lượng không chệch của $\\mu$.\n- **(b)** So sánh độ hiệu quả thông qua phương sai:\n  $$V(\\theta_1) = \\frac{\\sigma^2}{9}$$\n  $$V(\\theta_2) = \\frac{1}{9}\\left[3^2 V(X_1) + (-1)^2 V(X_5) + 1^2 V(X_9)\\right] = \\frac{11\\sigma^2}{9}$$\n  Vì $V(\\theta_1) < V(\\theta_2)$ nên $\\theta_1$ tốt hơn $\\theta_2$ (hiệu quả hơn).\n\n**(2) Ước lượng tuổi thọ bóng đèn**\nTa có $X \\sim N(\\mu, \\sigma^2)$ với $\\sigma = 25$, $n = 20$, $\\overline{x} = 1014$.\n- **(a)** Độ tin cậy $95\\% \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$. Độ chính xác:\n  $$\\varepsilon = z_{0,025}\\frac{\\sigma}{\\sqrt{n}} = 1,96 \\cdot \\frac{25}{\\sqrt{20}} \\approx 10,9568$$\n  Khoảng tin cậy $95\\%$: $(1014 - 10,9568;\\; 1014 + 10,9568) = (1003,0432;\\; 1024,9568)$ giờ.\n- **(b)** Chiều rộng $L = 2\\varepsilon \\le 6 \\iff \\varepsilon \\le 3$:\n  $$1,96 \\cdot \\frac{25}{\\sqrt{n}} \\le 3 \\implies n \\ge \\left(\\frac{1,96 \\cdot 25}{3}\\right)^2 \\approx 266,77$$\n  Vậy cần sử dụng kích thước mẫu ít nhất là $n = 267$ bóng đèn.",
          "finalAnswer": "(1) Cả hai không chệch, $\\theta_1$ hiệu quả hơn; (2a) $(1003,0432;\\; 1024,9568)$ giờ; (2b) $n \\ge 267$",
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation"
        },
        {
          "id": "2024.1-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "topics": [
            "Kiểm định tỷ lệ một mẫu",
            "Kiểm định so sánh hai kỳ vọng (Student)"
          ],
          "statement": "Bài toán gồm 2 ý độc lập về kiểm định giả thuyết thống kê:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Trong một mẫu ngẫu nhiên gồm $85$ trục khuỷu ô tô, có $10$ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật. Dữ liệu này có đưa ra bằng chứng mạnh mẽ rằng tỷ lệ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật vượt quá $0,10$ không? Nêu và kiểm tra các giả thuyết thích hợp, sử dụng mức ý nghĩa $\\alpha = 0,05$."
            },
            {
              "label": "2",
              "text": "Đường kính của các thanh thép được sản xuất bằng hai máy tự động được giả thiết là có phân phối chuẩn có cùng phương sai. Chọn hai mẫu ngẫu nhiên kích thước $n_1 = 13$ và $n_2 = 16$ có các giá trị trung bình mẫu và phương sai mẫu (chưa hiệu chỉnh) lần lượt là $\\overline{x}_1 = 8,73,\\; \\tilde{s}_1^2 = 0,3567,\\; \\overline{x}_2 = 8,68,\\; \\tilde{s}_2^2 = 0,3765$. Có bằng chứng hỗ trợ cho tuyên bố rằng hai máy sản xuất ra các thanh thép có đường kính trung bình khác nhau không với mức ý nghĩa $\\alpha = 0,05$?"
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Kiểm định tỷ lệ trục khuỷu không đạt chuẩn:\nTần suất mẫu $f = \\frac{10}{85}$. Giả thuyết $H_0: p = 0,10$ và đối thuyết $H_1: p > 0,10$.\nGiá trị tiêu chuẩn kiểm định:\n$$U_{qs} = \\frac{(f - p_0)\\sqrt{n}}{\\sqrt{p_0(1 - p_0)}} = \\frac{\\left(\\frac{10}{85} - 0,10\\right)\\sqrt{85}}{\\sqrt{0,10 \\cdot 0,90}} \\approx 0,5423$$\nVới $\\alpha = 0,05$, miền bác bỏ phía phải $W_\\alpha = (1,645; +\\infty)$.\nVì $U_{qs} \\approx 0,5423 < 1,645$ nên $U_{qs} \\notin W_\\alpha$: Chưa đủ cơ sở bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $5\\%$, chưa có bằng chứng khẳng định tỷ lệ không đạt vượt quá $0,10$.\n\n**(2)** So sánh hai đường kính trung bình (hai tổng thể chuẩn, cùng phương sai $\\sigma_1^2 = \\sigma_2^2$):\nGiả thuyết $H_0: \\mu_1 = \\mu_2$, đối thuyết $H_1: \\mu_1 \\ne \\mu_2$ (kiểm định hai phía).\nĐổi từ phương sai mẫu chưa hiệu chỉnh sang phương sai mẫu hiệu chỉnh:\n$$s_1^2 = \\frac{n_1}{n_1 - 1}\\tilde{s}_1^2 = \\frac{13}{12}(0,3567) \\approx 0,3864, \\qquad s_2^2 = \\frac{n_2}{n_2 - 1}\\tilde{s}_2^2 = \\frac{16}{15}(0,3765) = 0,4016$$\nPhương sai gộp:\n$$S_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \\frac{12 \\cdot 0,3864 + 15 \\cdot 0,4016}{27} \\approx 0,3949 \\implies S_p \\approx 0,6284$$\nTiêu chuẩn kiểm định Student với bậc tự do $k = 13 + 16 - 2 = 27$:\n$$T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} = \\frac{8,73 - 8,68}{0,6284\\sqrt{\\frac{1}{13} + \\frac{1}{16}}} \\approx 0,2131$$\nVới $\\alpha = 0,05 \\implies \\alpha/2 = 0,025$, tra bảng $t_{0,025}(27) = 2,052$.\nMiền bác bỏ $W_\\alpha = (-\\infty; -2,052) \\cup (2,052; +\\infty)$.\nVì $|T_{qs}| \\approx 0,2131 < 2,052$ nên chưa có cơ sở bác bỏ $H_0$: Chưa có bằng chứng cho thấy hai máy sản xuất thanh thép có đường kính trung bình khác nhau.",
          "finalAnswer": "(1) Chưa đủ bằng chứng ($U_{qs} \\approx 0,5423 < 1,645$); (2) Chưa đủ bằng chứng ($|T_{qs}| \\approx 0,2131 < 2,052$)",
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Hàm phân phối chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Hàm phân phối chuẩn tắc $\\Phi(z)$",
            "headers": [
              "$z$",
              "0,178",
              "1,000",
              "1,645",
              "1,960",
              "2,377",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,5695",
                "0,8413",
                "0,9500",
                "0,9750",
                "0,9933",
                "0,9950"
              ]
            ]
          },
          {
            "caption": "Phân phối Student $P(T > t_\\alpha^{(k)}) = \\alpha$",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,025",
              "0,005"
            ],
            "rows": [
              [
                "11",
                "1,796",
                "2,201",
                "3,106"
              ],
              [
                "14",
                "1,761",
                "2,145",
                "2,977"
              ],
              [
                "27",
                "1,703",
                "2,052",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2024.1-mi2020-de4",
      "semester": "2024.1",
      "courseCode": "MI2020",
      "title": "Đề 4 - 20241 - MI2020",
      "section": "Giải đề thi cuối kỳ 2024 và 2023",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.13641",
      "fileSlug": "2024.1-mi2020-de4",
      "questions": [
        {
          "id": "2024.1-de4-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "topics": [
            "Xác suất biến cố",
            "Biến cố xung khắc"
          ],
          "statement": "Cho $A$ và $B$ là hai sự kiện trong cùng một phép thử thỏa mãn $P(A) = 0,5;\\; P(B) = 0,4$ và $P(\\overline{A}B) = 0,3$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "$A$ và $B$ có xung khắc không? Tại sao?"
            },
            {
              "label": "2",
              "text": "Tính $P(A + B)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Xét tính xung khắc của $A$ và $B$:\nTa có $P(B) = P(AB) + P(\\overline{A}B) \\implies P(AB) = P(B) - P(\\overline{A}B) = 0,4 - 0,3 = 0,1$.\nHai sự kiện $A$ và $B$ xung khắc khi và chỉ khi $P(AB) = 0$. Vì $P(AB) = 0,1 \\ne 0$ nên $A$ và $B$ không xung khắc.\n\n**(2)** Tính $P(A + B)$:\n$$P(A + B) = P(A) + P(B) - P(AB) = 0,5 + 0,4 - 0,1 = 0,8$$",
          "finalAnswer": "(1) Không xung khắc ($P(AB) = 0,1 \\ne 0$); (2) $P(A + B) = 0,8$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2024.1-de4-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên liên tục",
            "Hàm của biến ngẫu nhiên",
            "Kỳ vọng"
          ],
          "statement": "Hàm mật độ xác suất của biến ngẫu nhiên $X$ là:\n$$f(x) = \\begin{cases} \\frac{2x}{15} & \\text{nếu } x \\in [1, 4], \\\\ 0 & \\text{nếu } x \\notin [1, 4]. \\end{cases}$$\nĐặt $Y = [X]$, trong đó $[x]$ là số nguyên lớn nhất không vượt quá $x$. Giả sử $Z = 3Y - 1$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Tìm phân phối xác suất của $Z$."
            },
            {
              "label": "2",
              "text": "Tính $E(Z)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Vì $X \\in [1, 4]$, phần nguyên $Y = [X]$ nhận các giá trị $\\{1, 2, 3, 4\\}$, suy ra $Z = 3Y - 1$ nhận các giá trị $\\{2, 5, 8, 11\\}$:\n- $1 \\le X < 2 \\implies Y = 1 \\implies Z = 2$: $P(Z = 2) = \\int_1^2 \\frac{2x}{15}\\,dx = \\frac{3}{15} = \\frac{1}{5}$\n- $2 \\le X < 3 \\implies Y = 2 \\implies Z = 5$: $P(Z = 5) = \\int_2^3 \\frac{2x}{15}\\,dx = \\frac{5}{15} = \\frac{1}{3}$\n- $3 \\le X < 4 \\implies Y = 3 \\implies Z = 8$: $P(Z = 8) = \\int_3^4 \\frac{2x}{15}\\,dx = \\frac{7}{15}$\n- $X = 4 \\implies Y = 4 \\implies Z = 11$: $P(Z = 11) = P(X = 4) = 0$ (vì $X$ liên tục).\n\nBảng phân phối xác suất của $Z$:\n\n| $Z$ | $2$ | $5$ | $8$ | $11$ |\n| --- | --- | --- | --- | --- |\n| $P(Z=z)$ | $\\frac{3}{15}$ | $\\frac{1}{3}$ | $\\frac{7}{15}$ | $0$ |\n\n**(2)** Kỳ vọng của $Z$:\n$$E(Z) = 2\\cdot\\frac{3}{15} + 5\\cdot\\frac{5}{15} + 8\\cdot\\frac{7}{15} + 11\\cdot 0 = \\frac{6 + 25 + 56}{15} = \\frac{87}{15} = \\frac{29}{5}$$",
          "finalAnswer": "(1) $Z \\in \\{2, 5, 8, 11\\}$ với $P = \\{\\frac{3}{15}, \\frac{1}{3}, \\frac{7}{15}, 0\\}$; (2) $E(Z) = \\frac{29}{5}$",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2024.1-de4-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Phân phối đều trên miền"
          ],
          "statement": "Người ta sử dụng 2 phương pháp đo độ nhẵn bề mặt để đánh giá chất lượng giấy, các phép đo được ghi lại dưới dạng độ lệch so với độ nhẵn bề mặt theo đơn vị được mã hóa. Phân phối xác suất đồng thời của 2 phép đo $U$ và $V$ là phân phối đều trên miền $D = \\{0 < u < 3,\\; v > 0,\\; u - 1 < v < u + 1\\}$, nghĩa là $f_{U,V}(u, v) = c$ với $(u, v) \\in D$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Tìm hằng số $c$ sao cho $f_{U,V}(u, v)$ là hàm mật độ xác suất đồng thời của 2 phép đo."
            },
            {
              "label": "2",
              "text": "Tính $P(U < 0,5;\\; V < 0,5)$."
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Điều kiện chuẩn hóa $\\iint_D c\\,du\\,dv = 1$. Chia miền $D$ theo $u$:\n- Khi $0 < u < 1$: $0 < v < u + 1$\n- Khi $1 < u < 3$: $u - 1 < v < u + 1$\n\n$$\\int_0^1 \\left(\\int_0^{u+1} c\\,dv\\right)du + \\int_1^3 \\left(\\int_{u-1}^{u+1} c\\,dv\\right)du = c\\left(\\frac{3}{2} + 4\\right) = \\frac{11}{2}c = 1 \\implies c = \\frac{2}{11}$$\n\n**(2)** Xét miền $D' = \\{0 < u < 0,5;\\; 0 < v < 0,5\\}$. Dễ thấy $D' \\subset D$, nên:\n$$P(U < 0,5;\\; V < 0,5) = \\int_0^{0,5} \\int_0^{0,5} \\frac{2}{11}\\,dv\\,du = \\frac{2}{11} \\cdot 0,5 \\cdot 0,5 = \\frac{1}{22}$$",
          "finalAnswer": "(1) $c = \\frac{2}{11}$; (2) $P(U < 0,5; V < 0,5) = \\frac{1}{22}$",
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d"
        },
        {
          "id": "2024.1-de4-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "topics": [
            "Ước lượng không chệch và hiệu quả",
            "Khoảng tin cậy cho kỳ vọng",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Bài toán gồm 2 ý độc lập về lý thuyết ước lượng điểm và ước lượng khoảng:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Giả sử $(X_1, X_2, \\dots, X_7)$ là một mẫu ngẫu nhiên được lập từ một tổng thể có kỳ vọng $\\mu$ và phương sai $\\sigma^2$. Xét các ước lượng $\\theta_1 = \\frac{X_1 + X_2 + \\dots + X_7}{7}$ và $\\theta_2 = \\frac{2X_1 - X_3 + 2X_7}{3}$.\n(a) $\\theta_1$ và $\\theta_2$ có phải là các ước lượng không chệch cho $\\mu$ không, tại sao?\n(b) Ước lượng nào tốt hơn và tốt hơn theo nghĩa nào?"
            },
            {
              "label": "2",
              "text": "Giả sử tuổi thọ (đơn vị: giờ) của loại bóng đèn 75 watt có phân phối chuẩn với độ lệch chuẩn là $25$ giờ. Một mẫu ngẫu nhiên gồm $20$ bóng đèn có tuổi thọ trung bình là $2014$ giờ.\n(a) Xây dựng khoảng tin cậy đối xứng $95\\%$ cho tuổi thọ trung bình của loại bóng đèn nói trên.\n(b) Nếu muốn chiều rộng của khoảng tin cậy ở ý (a) không lớn hơn $5$ giờ thì nên sử dụng kích thước mẫu là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "**(1) So sánh hai ước lượng $\\theta_1$ và $\\theta_2$**\nCác $X_i$ độc lập, cùng phân phối với $E(X_i) = \\mu$ và $V(X_i) = \\sigma^2$ ($i = 1, \\dots, 7$).\n- **(a)** Tính kỳ vọng:\n  $$E(\\theta_1) = \\frac{1}{7}\\sum_{i=1}^7 E(X_i) = \\frac{7\\mu}{7} = \\mu$$\n  $$E(\\theta_2) = \\frac{2}{3}E(X_1) - \\frac{1}{3}E(X_3) + \\frac{2}{3}E(X_7) = \\frac{2 - 1 + 2}{3}\\mu = \\mu$$\n  Do đó cả $\\theta_1$ và $\\theta_2$ đều là các ước lượng không chệch của $\\mu$.\n- **(b)** So sánh độ hiệu quả thông qua phương sai:\n  $$V(\\theta_1) = \\frac{\\sigma^2}{7}$$\n  $$V(\\theta_2) = \\frac{1}{9}\\left[2^2 V(X_1) + (-1)^2 V(X_3) + 2^2 V(X_7)\\right] = \\frac{9\\sigma^2}{9} = \\sigma^2$$\n  Vì $V(\\theta_1) < V(\\theta_2)$ nên $\\theta_1$ tốt hơn $\\theta_2$ (hiệu quả hơn).\n\n**(2) Ước lượng tuổi thọ bóng đèn**\nTa có $X \\sim N(\\mu, \\sigma^2)$ với $\\sigma = 25$, $n = 20$, $\\overline{x} = 2014$ (theo đề thi gốc HUST).\n- **(a)** Độ tin cậy $95\\% \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$. Độ chính xác:\n  $$\\varepsilon = z_{0,025}\\frac{\\sigma}{\\sqrt{n}} = 1,96 \\cdot \\frac{25}{\\sqrt{20}} \\approx 10,9567$$\n  Khoảng tin cậy $95\\%$: $(2014 - 10,9567;\\; 2014 + 10,9567) = (2003,0433;\\; 2024,9567)$ giờ.\n- **(b)** Chiều rộng $L = 2\\varepsilon \\le 5 \\iff \\varepsilon \\le 2,5$:\n  $$1,96 \\cdot \\frac{25}{\\sqrt{n}} \\le 2,5 \\implies n \\ge \\left(\\frac{1,96 \\cdot 25}{2,5}\\right)^2 = 384,16$$\n  Vậy cần sử dụng kích thước mẫu ít nhất là $n = 385$ bóng đèn.",
          "finalAnswer": "(1) Cả hai không chệch, $\\theta_1$ hiệu quả hơn; (2a) $(2003,0433;\\; 2024,9567)$ giờ; (2b) $n \\ge 385$",
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation"
        },
        {
          "id": "2024.1-de4-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "topics": [
            "Kiểm định tỷ lệ một mẫu",
            "Kiểm định so sánh hai kỳ vọng (Student)"
          ],
          "statement": "Bài toán gồm 2 ý độc lập về kiểm định giả thuyết thống kê:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "1",
              "text": "Trong một mẫu ngẫu nhiên gồm $170$ trục khuỷu ô tô, có $20$ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật. Dữ liệu này có đưa ra bằng chứng mạnh mẽ rằng tỷ lệ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật vượt quá $0,10$ không? Nêu và kiểm tra các giả thuyết thích hợp, sử dụng mức ý nghĩa $\\alpha = 0,05$."
            },
            {
              "label": "2",
              "text": "Đường kính của các thanh thép được sản xuất bằng hai máy tự động được giả thiết là có phân phối chuẩn có cùng phương sai. Chọn hai mẫu ngẫu nhiên kích thước $n_1 = 13$ và $n_2 = 16$ có các giá trị trung bình mẫu và phương sai mẫu (chưa hiệu chỉnh) lần lượt là $\\overline{x}_1 = 8,86,\\; \\tilde{s}_1^2 = 0,3762,\\; \\overline{x}_2 = 8,73,\\; \\tilde{s}_2^2 = 0,3267$. Có bằng chứng hỗ trợ cho tuyên bố rằng hai máy sản xuất ra các thanh thép có đường kính trung bình khác nhau không với mức ý nghĩa $\\alpha = 0,05$?"
            }
          ],
          "givenValues": null,
          "solution": "**(1)** Kiểm định tỷ lệ trục khuỷu không đạt chuẩn:\nTần suất mẫu $f = \\frac{20}{170} = \\frac{10}{85}$. Giả thuyết $H_0: p = 0,10$ và đối thuyết $H_1: p > 0,10$ (kiểm định phía phải).\n$$U_{qs} = \\frac{\\left(\\frac{10}{85} - 0,10\\right)\\sqrt{170}}{\\sqrt{0,10 \\cdot 0,90}} \\approx 0,7670$$\nVới $\\alpha = 0,05$, miền bác bỏ phía phải $W_\\alpha = (1,645; +\\infty)$. Vì $U_{qs} \\approx 0,7670 < 1,645$ nên chưa đủ cơ sở bác bỏ $H_0$.\n\n**(2)** So sánh hai đường kính trung bình (hai tổng thể chuẩn, cùng phương sai $\\sigma_1^2 = \\sigma_2^2$):\nĐổi từ phương sai mẫu chưa hiệu chỉnh sang phương sai mẫu hiệu chỉnh:\n$$s_1^2 = \\frac{13}{12}(0,3762) \\approx 0,4076, \\qquad s_2^2 = \\frac{16}{15}(0,3267) \\approx 0,3485$$\nPhương sai gộp:\n$$S_p^2 = \\frac{12 \\cdot 0,4076 + 15 \\cdot 0,3485}{27} \\approx 0,3748 \\implies S_p \\approx 0,6122$$\nTiêu chuẩn kiểm định Student với bậc tự do $k = 27$:\n$$T_{qs} = \\frac{8,86 - 8,73}{0,6122\\sqrt{\\frac{1}{13} + \\frac{1}{16}}} \\approx 0,5687$$\nVới $\\alpha = 0,05$, $W_\\alpha = (-\\infty; -2,052) \\cup (2,052; +\\infty)$. Vì $|T_{qs}| \\approx 0,5687 < 2,052$ nên chưa có cơ sở bác bỏ $H_0$.",
          "finalAnswer": "(1) Chưa đủ bằng chứng ($U_{qs} \\approx 0,7670 < 1,645$); (2) Chưa đủ bằng chứng ($|T_{qs}| \\approx 0,5687 < 2,052$)",
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Hàm phân phối chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Hàm phân phối chuẩn tắc $\\Phi(z)$",
            "headers": [
              "$z$",
              "0,178",
              "1,000",
              "1,645",
              "1,960",
              "2,377",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,5695",
                "0,8413",
                "0,9500",
                "0,9750",
                "0,9933",
                "0,9950"
              ]
            ]
          },
          {
            "caption": "Phân phối Student $P(T > t_\\alpha^{(k)}) = \\alpha$",
            "headers": [
              "$k \\backslash \\alpha$",
              "0,05",
              "0,025",
              "0,005"
            ],
            "rows": [
              [
                "11",
                "1,796",
                "2,201",
                "3,106"
              ],
              [
                "14",
                "1,761",
                "2,145",
                "2,977"
              ],
              [
                "27",
                "1,703",
                "2,052",
                "2,771"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2023.2-mi2021-de5",
      "semester": "2023.2",
      "courseCode": "MI2021",
      "title": "Đề 5 - 2023.2 - MI2021",
      "section": "Giải đề thi cuối kỳ 2024 và 2023",
      "durationMinutes": 90,
      "sourceUrl": "https://onthiez.com/bai-tap/hoc-ly-thuyet.16959",
      "fileSlug": "2023.2-mi2021-de5",
      "questions": [
        {
          "id": "2023.2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2.5,
          "topics": [
            "Xác suất biến cố",
            "Xác suất có điều kiện"
          ],
          "statement": "Tại một nhà máy, hệ thống phun nước tự động được liên kết với hệ thống báo cháy tự động. Giả sử xác suất hệ thống phun nước tự động bị hỏng là $0,05$; xác suất hệ thống báo cháy tự động bị hỏng là $0,03$ và xác suất để cả hai hệ thống bị hỏng cùng lúc là $0,01$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để hệ thống báo cháy tự động bị hỏng còn hệ thống phun nước tự động vẫn hoạt động bình thường."
            },
            {
              "label": "b",
              "text": "Tính xác suất để có ít nhất một hệ thống hoạt động bình thường."
            },
            {
              "label": "c",
              "text": "Biết hệ thống phun nước tự động bị hỏng. Tính xác suất để hệ thống báo cháy tự động hoạt động bình thường."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A$ là biến cố \"hệ thống phun nước bị hỏng\" và $B$ là biến cố \"hệ thống báo cháy bị hỏng\".\nTa có $P(A) = 0,05;\\; P(B) = 0,03;\\; P(A \\cap B) = 0,01$.\n\n**a)** Cần tính $P(B \\cap \\overline{A})$:\n$$P(B \\cap \\overline{A}) = P(B) - P(A \\cap B) = 0,03 - 0,01 = 0,02$$\n\n**b)** Xác suất để có ít nhất một hệ thống hoạt động bình thường (biến cố đối của \"cả hai cùng hỏng\"):\n$$P(\\overline{A} \\cup \\overline{B}) = 1 - P(A \\cap B) = 1 - 0,01 = 0,99$$\n\n**c)** Xác suất hệ thống báo cháy hoạt động bình thường biết hệ thống phun nước bị hỏng:\n$$P(\\overline{B} \\mid A) = \\frac{P(A \\cap \\overline{B})}{P(A)} = \\frac{P(A) - P(A \\cap B)}{P(A)} = \\frac{0,05 - 0,01}{0,05} = \\frac{0,04}{0,05} = 0,8$$",
          "finalAnswer": "a) $0,02$; b) $0,99$; c) $0,8$",
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob"
        },
        {
          "id": "2023.2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2.5,
          "topics": [
            "Biến ngẫu nhiên rời rạc",
            "Bảng phân phối xác suất",
            "Kỳ vọng và phương sai"
          ],
          "statement": "Có hai kiện hàng. Kiện thứ nhất có $4$ sản phẩm tốt và $3$ sản phẩm xấu. Kiện thứ hai có $2$ sản phẩm tốt và $3$ sản phẩm xấu. Lấy ngẫu nhiên từ kiện thứ nhất ra $2$ sản phẩm và từ kiện thứ hai ra $1$ sản phẩm. Gọi $X$ là biến ngẫu nhiên chỉ số sản phẩm tốt trong $3$ sản phẩm lấy ra.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Hãy lập bảng phân phối xác suất của $X$."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng và phương sai của biến ngẫu nhiên $Y = 1 - 2X$."
            }
          ],
          "givenValues": null,
          "solution": "Kiện 1 có $7$ sản phẩm ($4$ tốt, $3$ xấu); Kiện 2 có $5$ sản phẩm ($2$ tốt, $3$ xấu).\nGọi $X_1$ là số sản phẩm tốt từ kiện 1, $X_2$ là số sản phẩm tốt từ kiện 2 $\\implies X = X_1 + X_2$, nhận giá trị trong $\\{0, 1, 2, 3\\}$.\n\n**a)** Tính xác suất:\n- $P(X = 0) = P(X_1 = 0, X_2 = 0) = \\frac{C_4^0 C_3^2}{C_7^2} \\cdot \\frac{C_2^0 C_3^1}{C_5^1} = \\frac{3}{21} \\cdot \\frac{3}{5} = \\frac{9}{105}$\n- $P(X = 1) = P(X_1 = 0, X_2 = 1) + P(X_1 = 1, X_2 = 0) = \\frac{3}{21}\\cdot\\frac{2}{5} + \\frac{12}{21}\\cdot\\frac{3}{5} = \\frac{42}{105}$\n- $P(X = 2) = P(X_1 = 1, X_2 = 1) + P(X_1 = 2, X_2 = 0) = \\frac{12}{21}\\cdot\\frac{2}{5} + \\frac{6}{21}\\cdot\\frac{3}{5} = \\frac{42}{105}$\n- $P(X = 3) = P(X_1 = 2, X_2 = 1) = \\frac{6}{21} \\cdot \\frac{2}{5} = \\frac{12}{105}$\n\nBảng phân phối xác suất của $X$:\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X)$ | $\\frac{9}{105}$ | $\\frac{42}{105}$ | $\\frac{42}{105}$ | $\\frac{12}{105}$ |\n\n**b)** Kỳ vọng và phương sai của $Y = 1 - 2X$:\n- $E(X) = \\frac{0\\cdot 9 + 1\\cdot 42 + 2\\cdot 42 + 3\\cdot 12}{105} = \\frac{162}{105} = \\frac{54}{35}$\n- $E(Y) = 1 - 2E(X) = 1 - \\frac{108}{35} = -\\frac{73}{35}$\n- $E(X^2) = \\frac{0^2\\cdot 9 + 1^2\\cdot 42 + 2^2\\cdot 42 + 3^2\\cdot 12}{105} = \\frac{318}{105} = \\frac{106}{35}$\n- $\\mathrm{Var}(X) = E(X^2) - [E(X)]^2 = \\frac{106}{35} - \\left(\\frac{54}{35}\\right)^2 = \\frac{794}{1225}$\n- $\\mathrm{Var}(Y) = (-2)^2 \\mathrm{Var}(X) = 4 \\cdot \\frac{794}{1225} = \\frac{3176}{1225}$",
          "finalAnswer": "a) $P = \\{\\frac{9}{105}, \\frac{42}{105}, \\frac{42}{105}, \\frac{12}{105}\\}$; b) $E(Y) = -\\frac{73}{35},\\; \\mathrm{Var}(Y) = \\frac{3176}{1225}$",
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d"
        },
        {
          "id": "2023.2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Giả sử trọng lượng tạp chất (đơn vị: gam) trong một sản phẩm là biến ngẫu nhiên $Z$ có phân phối chuẩn. Một mẫu ngẫu nhiên gồm $100$ sản phẩm được tiến hành kiểm tra và thấy lượng tạp chất như sau:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng tạp chất Z (n = 100)",
              "headers": [
                "$Z$ (gam)",
                "[16-17)",
                "[17-18)",
                "[18-19)",
                "[19-20)",
                "[20-21)",
                "[21-22)"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "6",
                  "10",
                  "24",
                  "30",
                  "18",
                  "12"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy cho trọng lượng tạp chất trung bình của sản phẩm nói trên với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Một sản phẩm có trọng lượng tạp chất từ $20$ gam trở lên thì sẽ bị loại. Hãy tìm khoảng tin cậy cho tỷ lệ sản phẩm bị loại với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**a)** Khoảng tin cậy $95\\%$ cho trọng lượng tạp chất trung bình:\n- Cỡ mẫu $n = 100$ (giá trị đại diện các khoảng: $16,5; 17,5; 18,5; 19,5; 20,5; 21,5$).\n- Trung bình mẫu: $\\overline{x} = \\frac{1930}{100} = 19,3$ gam.\n- Phương sai mẫu hiệu chỉnh: $s^2 = \\frac{180}{99} \\approx 1,8182 \\implies s \\approx 1,3484$ gam.\n- Độ tin cậy $95\\% \\implies z_{0,025} = 1,96$.\nKhoảng tin cậy:\n$$\\overline{x} \\pm z_{0,025}\\frac{s}{\\sqrt{n}} = 19,3 \\pm 1,96 \\cdot \\frac{1,3484}{10} \\approx [19,0357;\\; 19,5643] \\text{ gam}$$\n\n**b)** Khoảng tin cậy $95\\%$ cho tỷ lệ sản phẩm bị loại ($Z \\ge 20$ gam):\n- Số sản phẩm bị loại: $m = 18 + 12 = 30 \\implies \\hat{p} = \\frac{30}{100} = 0,3$.\n- Khoảng tin cậy:\n$$\\hat{p} \\pm z_{0,025}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} = 0,3 \\pm 1,96\\sqrt{\\frac{0,3 \\cdot 0,7}{100}} \\approx 0,3 \\pm 0,0898 = [0,2102;\\; 0,3898]$$",
          "finalAnswer": "a) $[19,0357;\\; 19,5643]$ gam; b) $[0,2102;\\; 0,3898]$",
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation"
        },
        {
          "id": "2023.2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 3,
          "topics": [
            "Kiểm định so sánh hai tỷ lệ",
            "Kiểm định tỷ lệ một mẫu"
          ],
          "statement": "Khảo sát về việc tham gia các môn thể thao tại một trường học người ta thấy, trong số $300$ học sinh nam và $400$ học sinh nữ được khảo sát có $66$ học sinh nam và $91$ học sinh nữ chơi ít nhất một môn thể thao.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ học sinh nam chơi ít nhất một môn thể thao là thấp hơn tỷ lệ này ở học sinh nữ hay không?"
            },
            {
              "label": "b",
              "text": "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ học sinh nam trong thành phố có chơi ít nhất một môn thể thao là $20\\%$ hay không?"
            }
          ],
          "givenValues": null,
          "solution": "Ta có: Nam $n_1 = 300,\\; x_1 = 66 \\implies \\hat{p}_1 = \\frac{66}{300} = 0,22$; Nữ $n_2 = 400,\\; x_2 = 91 \\implies \\hat{p}_2 = \\frac{91}{400} = 0,2275$.\n\n**a)** Kiểm định $H_0: p_1 = p_2$ với đối thuyết $H_1: p_1 < p_2$ ($\\alpha = 0,01$):\n- Tỷ lệ gộp: $\\hat{p} = \\frac{66 + 91}{300 + 400} = \\frac{157}{700} \\approx 0,2243$.\n- Giá trị quan sát:\n  $$Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} = \\frac{0,22 - 0,2275}{\\sqrt{0,2243 \\cdot 0,7757 \\cdot \\left(\\frac{1}{300} + \\frac{1}{400}\\right)}} \\approx -0,235$$\n- Với $\\alpha = 0,01$ (kiểm định phía trái), miền bác bỏ $W_{0,01} = (-\\infty; -2,326)$.\n- Vì $Z_{qs} \\approx -0,235 > -2,326$ nên không bác bỏ $H_0$: Không có đủ bằng chứng để cho rằng tỷ lệ học sinh nam chơi thể thao thấp hơn học sinh nữ.\n\n**b)** Kiểm định $H_0: p_1 = 0,20$ với đối thuyết $H_1: p_1 \\ne 0,20$ ($\\alpha = 0,01$):\n- Giá trị quan sát:\n  $$Z_{qs} = \\frac{\\hat{p}_1 - p_0}{\\sqrt{\\frac{p_0(1 - p_0)}{n_1}}} = \\frac{0,22 - 0,20}{\\sqrt{\\frac{0,20 \\cdot 0,80}{300}}} \\approx 0,866$$\n- Với $\\alpha = 0,01$ (kiểm định hai phía), miền bác bỏ $|Z| > z_{0,005} = 2,576$.\n- Vì $|Z_{qs}| \\approx 0,866 < 2,576$ nên không bác bỏ $H_0$: Có thể chấp nhận giả thuyết tỷ lệ học sinh nam chơi thể thao là $20\\%$.",
          "finalAnswer": "a) Không đủ bằng chứng ($Z_{qs} \\approx -0,235 > -2,326$); b) Chấp nhận $p = 20\\%$ ($|Z_{qs}| \\approx 0,866 < 2,576$)",
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing"
        }
      ],
      "appendix": null
    },
    {
      "id": "2023.1-mi2020-de2",
      "semester": "2023.1",
      "courseCode": "MI2020",
      "title": "Đề số 2 - 2023.1 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2023.1-mi2020-de2",
      "questions": [
        {
          "id": "2023.1-mi2020-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất biến cố",
            "Xác suất toàn phần"
          ],
          "statement": "Có hai hộp đựng bóng đèn cùng loại. Hộp I có $6$ bóng đèn đỏ, $4$ bóng đèn xanh; hộp II có $7$ bóng đèn đỏ, $3$ bóng đèn xanh.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Từ mỗi hộp lấy ra $1$ bóng đèn. Tính xác suất $2$ bóng đèn được lấy ra là cùng màu."
            },
            {
              "label": "b",
              "text": "Lấy ngẫu nhiên một hộp, rồi từ đó lấy ngẫu nhiên ra $2$ bóng đèn. Tính xác suất lấy được $2$ bóng đèn cùng màu."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Gọi $A$ là biến cố $2$ bóng lấy ra từ mỗi hộp cùng màu (cùng đỏ hoặc cùng xanh):\n$$P(A) = \\frac{6}{10}\\cdot\\frac{7}{10} + \\frac{4}{10}\\cdot\\frac{3}{10} = 0,42 + 0,12 = 0,54$$\n\n**(b)** Gọi $H_1, H_2$ là biến cố chọn hộp I, hộp II ($P(H_1) = P(H_2) = 0,5$), và $B$ là biến cố lấy được $2$ bóng cùng màu. Áp dụng công thức xác suất toàn phần:\n$$P(B \\mid H_1) = \\frac{C_6^2 + C_4^2}{C_{10}^2} = \\frac{15 + 6}{45} = \\frac{21}{45}, \\qquad P(B \\mid H_2) = \\frac{C_7^2 + C_3^2}{C_{10}^2} = \\frac{21 + 3}{45} = \\frac{24}{45}$$\n$$P(B) = \\frac{1}{2}\\cdot\\frac{21}{45} + \\frac{1}{2}\\cdot\\frac{24}{45} = \\frac{45}{90} = 0,5$$",
          "finalAnswer": "(a) $0,54$; (b) $0,5$"
        },
        {
          "id": "2023.1-mi2020-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối nhị thức",
            "Định lý Moivre-Laplace",
            "Hiệu chỉnh liên tục"
          ],
          "statement": "Cho biến ngẫu nhiên $W$ có phân phối nhị thức với tham số $n = 30$ và $p = 0,5$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính $E(W)$ và $E(W^2)$."
            },
            {
              "label": "b",
              "text": "Tính $P(14 < W < 18)$ bằng công thức chính xác và công thức xấp xỉ."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Vì $W \\sim B(30;\\; 0,5)$:\n$$E(W) = np = 30 \\cdot 0,5 = 15, \\qquad V(W) = np(1 - p) = 30 \\cdot 0,5 \\cdot 0,5 = 7,5$$\n$$E(W^2) = V(W) + [E(W)]^2 = 7,5 + 15^2 = 232,5$$\n\n**(b)** Vì $W$ nhận giá trị nguyên, $14 < W < 18 \\iff W \\in \\{15, 16, 17\\}$.\n- **Công thức chính xác:**\n  $$P(14 < W < 18) = \\left(C_{30}^{15} + C_{30}^{16} + C_{30}^{17}\\right)(0,5)^{30} = \\frac{155117520 + 145422675 + 119759850}{1073741824} \\approx 0,3914$$\n- **Công thức xấp xỉ chuẩn (hiệu chỉnh liên tục):** $\\mu = 15,\\; \\sigma = \\sqrt{7,5} \\approx 2,7386$:\n  $$P(15 \\le W \\le 17) \\approx P(14,5 \\le W \\le 17,5) = \\Phi\\!\\left(\\frac{17,5 - 15}{\\sqrt{7,5}}\\right) - \\Phi\\!\\left(\\frac{14,5 - 15}{\\sqrt{7,5}}\\right)$$\n  $$\\approx \\Phi(0,91) - \\Phi(-0,18) = \\Phi(0,91) + \\Phi(0,18) - 1 = 0,81859 + 0,57142 - 1 = 0,39001$$",
          "finalAnswer": "(a) $E(W) = 15,\\; E(W^2) = 232,5$; (b) Chính xác $\\approx 0,3914$; Xấp xỉ chuẩn $\\approx 0,3900$"
        },
        {
          "id": "2023.1-mi2020-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Hàm mật độ biên",
            "Kỳ vọng có điều kiện"
          ],
          "statement": "Hàm mật độ xác suất đồng thời của biến ngẫu nhiên hai chiều liên tục $(X, Y)$ có dạng:\n$$f_{X,Y}(x, y) = \\begin{cases} k(x - y) & \\text{nếu } 0 < y < x < 1, \\\\ 0 & \\text{nếu trái lại.} \\end{cases}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tìm hằng số $k$."
            },
            {
              "label": "b",
              "text": "Tính $E(Y \\mid X = x)$, kỳ vọng có điều kiện của $Y$ với điều kiện $X = x,\\; 0 < x < 1$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Điều kiện chuẩn hóa trên miền $0 < y < x < 1$:\n$$\\int_0^1 \\left(\\int_0^x k(x - y)\\,dy\\right)dx = k \\int_0^1 \\left[xy - \\frac{y^2}{2}\\right]_0^x dx = k \\int_0^1 \\frac{x^2}{2}\\,dx = \\frac{k}{6} = 1 \\implies k = 6$$\n\n**(b)** Hàm mật độ biên của $X$ với $0 < x < 1$:\n$$f_X(x) = \\int_0^x 6(x - y)\\,dy = 3x^2$$\nHàm mật độ có điều kiện của $Y$ khi biết $X = x$ ($0 < y < x$):\n$$f_{Y \\mid X}(y \\mid x) = \\frac{f_{X,Y}(x, y)}{f_X(x)} = \\frac{6(x - y)}{3x^2} = \\frac{2(x - y)}{x^2}$$\nKỳ vọng có điều kiện:\n$$E(Y \\mid X = x) = \\int_0^x y \\cdot \\frac{2(x - y)}{x^2}\\,dy = \\frac{2}{x^2}\\left[\\frac{xy^2}{2} - \\frac{y^3}{3}\\right]_0^x = \\frac{2}{x^2}\\cdot\\frac{x^3}{6} = \\frac{x}{3}$$",
          "finalAnswer": "(a) $k = 6$; (b) $E(Y \\mid X = x) = \\frac{x}{3}$ ($0 < x < 1$)"
        },
        {
          "id": "2023.1-mi2020-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng (Student)",
            "Kiểm định kỳ vọng mẫu nhỏ"
          ],
          "statement": "Giả sử trọng lượng sản phẩm (đơn vị: gam) do một nhà máy sản xuất ra là biến ngẫu nhiên có phân phối chuẩn. Cân thử trọng lượng $22$ sản phẩm của nhà máy, ta thu được kết quả dưới đây:\n$20,8;\\; 11,1;\\; 15,9;\\; 8,5;\\; 16,4;\\; 16,4;\\; 16,4;\\; 19,5;\\; 8,9;\\; 13,7;\\; 12,9;\\; 12,4;\\; 12,4;\\; 15,1;\\; 18,6;\\; 17,7;\\; 16,8;\\; 20,5;\\; 9,8;\\; 14,6;\\; 12,9;\\; 12,4$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy đối xứng $95\\%$ cho trọng lượng trung bình của loại sản phẩm nói trên."
            },
            {
              "label": "b",
              "text": "Có ý kiến cho rằng trọng lượng trung bình của loại sản phẩm này lớn hơn $14$ gam. Hãy cho kết luận về ý kiến nêu trên với mức ý nghĩa $5\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Từ $n = 22$ quan sát (phân phối chuẩn, chưa biết $\\sigma^2$, bậc tự do $\\nu = n - 1 = 21$):\n- Trung bình mẫu: $\\overline{x} = \\frac{323,7}{22} \\approx 14,7136$ gam.\n- Phương sai và độ lệch chuẩn mẫu hiệu chỉnh: $s^2 \\approx 12,6279 \\implies s \\approx 3,5536$ gam.\n\n**(a)** Với độ tin cậy $95\\%$ ($\\alpha/2 = 0,025$), tra bảng Student $t_{0,025}^{(21)} = 2,080$:\n$$\\varepsilon = 2,080 \\cdot \\frac{3,5536}{\\sqrt{22}} \\approx 1,5759$$\nKhoảng tin cậy đối xứng $95\\%$: $(14,7136 - 1,5759;\\; 14,7136 + 1,5759) = (13,1378;\\; 16,2895)$ gam.\n\n**(b)** Kiểm định $H_0: \\mu = 14$ với đối thuyết $H_1: \\mu > 14$, mức ý nghĩa $\\alpha = 0,05$.\nMiền bác bỏ phía phải: $W_{0,05} = (t_{0,05}^{(21)}; +\\infty) = (1,721; +\\infty)$.\nGiá trị quan sát:\n$$t_{qs} = \\frac{14,7136 - 14}{3,5536}\\sqrt{22} \\approx 0,9419 \\notin W_{0,05}$$\nChưa đủ cơ sở bác bỏ $H_0$: Chưa có cơ sở cho rằng trọng lượng trung bình lớn hơn $14$ gam ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "(a) $(13,1378;\\; 16,2895)$ gam; (b) Chưa đủ cơ sở khẳng định $\\mu > 14$ ($t_{qs} \\approx 0,9419 < 1,721$)"
        },
        {
          "id": "2023.1-mi2020-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "estimation",
            "testing"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho tỷ lệ",
            "So sánh hai tỷ lệ"
          ],
          "statement": "Một phân xưởng có hai máy A và B cùng sản xuất một loại sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Để đánh giá tỷ lệ sản phẩm loại II do máy A sản xuất, người ta kiểm tra ngẫu nhiên $200$ sản phẩm thấy có $30$ sản phẩm loại II. Giả sử máy A sản xuất $10.000$ sản phẩm, theo anh (chị), có bao nhiêu sản phẩm là loại II với độ tin cậy $1 - \\alpha = 95\\%$."
            },
            {
              "label": "b",
              "text": "Kiểm tra ngẫu nhiên $150$ sản phẩm do máy B sản xuất thấy có $18$ sản phẩm loại II. Với mức ý nghĩa $5\\%$, có thể xem tỷ lệ sản phẩm loại II do máy A và B sản xuất là như nhau hay không?"
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Máy A: $n_1 = 200,\\; m_1 = 30 \\implies f_1 = \\frac{30}{200} = 0,15$.\nVới độ tin cậy $95\\%$ ($z_{0,025} = 1,96$), khoảng tin cậy cho tỷ lệ sản phẩm loại II của máy A:\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,15 \\cdot 0,85}{200}} \\approx 0,0495 \\implies p_A \\in (0,1005;\\; 0,1995)$$\nTrong $10.000$ sản phẩm, số sản phẩm loại II ước lượng nằm trong khoảng $(1005;\\; 1995)$ sản phẩm.\n\n**(b)** Máy B: $n_2 = 150,\\; m_2 = 18 \\implies f_2 = \\frac{18}{150} = 0,12$.\nKiểm định $H_0: p_A = p_B$ với $H_1: p_A \\ne p_B$ ($\\alpha = 0,05 \\implies W_{0,05} = (-\\infty; -1,96) \\cup (1,96; +\\infty)$).\nTỷ lệ gộp: $\\hat{p} = \\frac{30 + 18}{200 + 150} = \\frac{48}{350} \\approx 0,1371$.\n$$Z_{qs} = \\frac{0,15 - 0,12}{\\sqrt{0,1371 \\cdot 0,8629\\left(\\frac{1}{200} + \\frac{1}{150}\\right)}} \\approx 0,8074 \\notin W_{0,05}$$\nChưa bác bỏ $H_0$: Có thể xem tỷ lệ sản phẩm loại II do hai máy A và B sản xuất là như nhau ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "(a) Khoảng từ $1005$ đến $1995$ sản phẩm; (b) Có thể xem là như nhau ($Z_{qs} \\approx 0,8074 \\notin W_{0,05}$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng phân phối chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(z)$",
            "headers": [
              "$z$",
              "0",
              "0,18",
              "0,37",
              "0,73",
              "0,91",
              "1,10",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,5",
                "0,57142",
                "0,64431",
                "0,76730",
                "0,81859",
                "0,86433",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          },
          {
            "caption": "Giá trị tới hạn Student $P(T > t_\\alpha^{(\\nu)}) = \\alpha$",
            "headers": [
              "$\\nu \\backslash \\alpha$",
              "0,10",
              "0,05",
              "0,025",
              "0,01",
              "0,005"
            ],
            "rows": [
              [
                "20",
                "1,325",
                "1,725",
                "2,086",
                "2,528",
                "2,845"
              ],
              [
                "21",
                "1,323",
                "1,721",
                "2,080",
                "2,518",
                "2,831"
              ],
              [
                "22",
                "1,321",
                "1,717",
                "2,074",
                "2,508",
                "2,819"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2023.1-mi2021-de1",
      "semester": "2023.1",
      "courseCode": "MI2021",
      "title": "Đề số 1 - 2023.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2023.1-mi2021-de1",
      "questions": [
        {
          "id": "2023.1-mi2021-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 3,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Xác suất có điều kiện",
            "Tìm kích thước mẫu"
          ],
          "statement": "Một vùng có tỉ lệ người mắc bệnh sốt xuất huyết là $5\\%$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất trong $10$ người bất kỳ được kiểm tra có ít nhất $2$ người bị mắc bệnh sốt xuất huyết."
            },
            {
              "label": "b",
              "text": "Biết rằng trong $10$ người được kiểm tra có người bị mắc bệnh sốt xuất huyết, tính xác suất trong đó có đúng $2$ người bị mắc bệnh này."
            },
            {
              "label": "c",
              "text": "Cần chọn ra ít nhất bao nhiêu người để xác suất trong số họ có người bị mắc bệnh sốt xuất huyết không nhỏ hơn $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X$ là số người mắc bệnh trong $10$ người $\\implies X \\sim B(10;\\; 0,05)$.\n- $P(X = 0) = 0,95^{10} \\approx 0,5987$\n- $P(X = 1) = 10(0,05)(0,95)^9 \\approx 0,3151$\n- $P(X = 2) = C_{10}^2(0,05)^2(0,95)^8 \\approx 0,0746$\n\n**(a)** $P(X \\ge 2) = 1 - P(X = 0) - P(X = 1) \\approx 0,0861$.\n\n**(b)** $P(X = 2 \\mid X \\ge 1) = \\frac{P(X = 2)}{1 - P(X = 0)} = \\frac{0,074635}{0,401263} \\approx 0,1860$.\n\n**(c)** $1 - 0,95^n \\ge 0,99 \\iff 0,95^n \\le 0,01 \\iff n \\ge \\frac{\\ln(0,01)}{\\ln(0,95)} \\approx 89,78 \\implies n_{\\min} = 90$ người.",
          "finalAnswer": "(a) $\\approx 0,0861$; (b) $\\approx 0,1860$; (c) Ít nhất $90$ người"
        },
        {
          "id": "2023.1-mi2021-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối nhị thức",
            "Tổng hai biến ngẫu nhiên độc lập"
          ],
          "statement": "Có hai lô hàng I và II, mỗi lô chứa rất nhiều sản phẩm. Tỉ lệ sản phẩm loại A có trong hai lô I và II lần lượt là $70\\%$ và $80\\%$. Lấy ngẫu nhiên từ mỗi lô $2$ sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để số sản phẩm loại A lấy từ lô I nhiều hơn số sản phẩm loại A lấy từ lô II."
            },
            {
              "label": "b",
              "text": "Gọi $X$ là số sản phẩm loại A có trong $4$ sản phẩm được lấy ra. Tìm kỳ vọng và phương sai của $X$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_1 \\sim B(2;\\; 0,7)$ và $X_2 \\sim B(2;\\; 0,8)$ độc lập.\n- $P(X_1 = 0) = 0,09,\\; P(X_1 = 1) = 0,42,\\; P(X_1 = 2) = 0,49$.\n- $P(X_2 = 0) = 0,04,\\; P(X_2 = 1) = 0,32,\\; P(X_2 = 2) = 0,64$.\n\n**(a)** $P(X_1 > X_2) = P(X_1=1)P(X_2=0) + P(X_1=2)[P(X_2=0) + P(X_2=1)]$:\n$$= 0,42(0,04) + 0,49(0,04 + 0,32) = 0,0168 + 0,1764 = 0,1932$$\n\n**(b)** Với $X = X_1 + X_2$ ($X_1, X_2$ độc lập):\n$$E(X) = E(X_1) + E(X_2) = 2(0,7) + 2(0,8) = 3$$\n$$V(X) = V(X_1) + V(X_2) = 2(0,7)(0,3) + 2(0,8)(0,2) = 0,42 + 0,32 = 0,74$$",
          "finalAnswer": "(a) $0,1932$; (b) $E(X) = 3,\\; V(X) = 0,74$"
        },
        {
          "id": "2023.1-mi2021-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Nhà trường muốn đánh giá số giờ tự học của sinh viên trong tuần. Một mẫu sinh viên được chọn ngẫu nhiên và nhận được kết quả sau:",
          "images": [],
          "tables": [
            {
              "caption": "Số giờ tự học trong tuần của 93 sinh viên",
              "headers": [
                "Thời gian tự học (giờ)",
                "[0;2)",
                "[2;4)",
                "[4;6)",
                "[6;8)",
                "[8;10)",
                "[10;12]"
              ],
              "rows": [
                [
                  "Số sinh viên",
                  "14",
                  "16",
                  "19",
                  "18",
                  "14",
                  "12"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Với độ tin cậy $99\\%$ hãy xác định khoảng tin cậy cho thời gian tự học trung bình của sinh viên trường đang xét."
            },
            {
              "label": "b",
              "text": "Sinh viên tự học trong tuần từ $8$ giờ trở lên được đánh giá là chăm học. Xác định tỷ lệ sinh viên chăm học tối đa của trường đang xét với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Cỡ mẫu $n = 14 + 16 + 19 + 18 + 14 + 12 = 93$ ($> 30$). Giá trị đại diện: $1, 3, 5, 7, 9, 11$.\n- $\\overline{x} = \\frac{541}{93} \\approx 5,8172$ giờ; $s \\approx 3,2200$ giờ.\n\n**(a)** Khoảng tin cậy $99\\%$ ($z_{0,005} = 2,576$):\n$$\\varepsilon = 2,576 \\cdot \\frac{3,2200}{\\sqrt{93}} \\approx 0,8601 \\implies (4,9571;\\; 6,6773) \\text{ giờ}$$\n\n**(b)** Số sinh viên chăm học ($\\ge 8$ giờ): $m = 14 + 12 = 26 \\implies f = \\frac{26}{93} \\approx 0,2796$.\nKhoảng tin cậy một phía $99\\%$ ($z_{0,01} = 2,326$):\n$$p_{\\max} = \\frac{26}{93} + 2,326\\sqrt{\\frac{\\frac{26}{93}\\cdot\\frac{67}{93}}{93}} \\approx 0,3878$$\nTỷ lệ sinh viên chăm học tối đa là $38,78\\%$ (khoảng $(0;\\; 0,3878)$).",
          "finalAnswer": "(a) $(4,9571;\\; 6,6773)$ giờ; (b) Tối đa $38,78\\%$ (khoảng $(0;\\; 0,3878)$)"
        },
        {
          "id": "2023.1-mi2021-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Hai máy tự động dùng để cắt những thanh thép do cùng một kỹ thuật viên phụ trách và căn chỉnh. Từ mỗi máy lấy ngẫu nhiên ra $20$ thanh thép để kiểm tra thu được kết quả sau:\n- Máy 1: Trung bình mẫu $11,9\\text{ m}$ và độ lệch chuẩn mẫu hiệu chỉnh $0,12\\text{ m}$.\n- Máy 2: Trung bình mẫu $11,7\\text{ m}$ và độ lệch chuẩn mẫu hiệu chỉnh $0,14\\text{ m}$.\n\nBiết rằng chiều dài thanh thép do máy tự động sản xuất tuân theo luật phân phối chuẩn, đồng thời phương sai của các biến ngẫu nhiên chỉ chiều dài thanh thép do $2$ máy sản xuất được coi là như nhau. Với mức ý nghĩa $5\\%$ liệu có thể khẳng định rằng: \"Chiều dài trung bình của thanh thép do máy $2$ sản xuất ngắn hơn của máy $1$\" hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu_1 = \\mu_2$ và $H_1: \\mu_1 > \\mu_2$ (máy $2$ ngắn hơn máy $1$, $\\alpha = 0,05$).\nVì hai tổng thể chuẩn cùng phương sai, $n_1 = n_2 = 20 < 30$, dùng tiêu chuẩn Student bậc tự do $k = 20 + 20 - 2 = 38$:\n$$S_p^2 = \\frac{19(0,12)^2 + 19(0,14)^2}{38} = \\frac{0,0144 + 0,0196}{2} = 0,017 \\implies S_p \\approx 0,1304$$\n$$T_{qs} = \\frac{11,9 - 11,7}{0,1304\\sqrt{\\frac{1}{20} + \\frac{1}{20}}} \\approx 4,8507$$\nMiền bác bỏ phía phải: $W_{0,05} = (t_{0,95}^{(38)}; +\\infty) = (1,686; +\\infty)$.\nVì $T_{qs} \\approx 4,8507 > 1,686$, bác bỏ $H_0$: Có đủ cơ sở khẳng định thanh thép máy $2$ trung bình ngắn hơn máy $1$ ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "Có thể khẳng định ($T_{qs} \\approx 4,8507 > 1,686$, bác bỏ $H_0$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Phân phối chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Phân phối chuẩn tắc $\\Phi(x)$",
            "headers": [
              "$x$",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          },
          {
            "caption": "Phân vị Student $t_p^{(n)}$ với $P(T < t_p^{(n)}) = p$",
            "headers": [
              "$n \\backslash p$",
              "0,9",
              "0,95",
              "0,975",
              "0,99",
              "0,995"
            ],
            "rows": [
              [
                "38",
                "1,304",
                "1,686",
                "2,024",
                "2,429",
                "2,712"
              ],
              [
                "39",
                "1,304",
                "1,685",
                "2,023",
                "2,426",
                "2,708"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2023.1-mi2021-de2",
      "semester": "2023.1",
      "courseCode": "MI2021",
      "title": "Đề số 2 - 2023.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2023.1-mi2021-de2",
      "questions": [
        {
          "id": "2023.1-mi2021-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 3,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Xác suất có điều kiện",
            "Tìm kích thước mẫu"
          ],
          "statement": "Một vùng có tỉ lệ người mắc bệnh sốt xuất huyết là $6\\%$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất trong $10$ người bất kỳ được kiểm tra có ít nhất $2$ người bị mắc bệnh sốt xuất huyết."
            },
            {
              "label": "b",
              "text": "Biết rằng trong $10$ người được kiểm tra có người bị mắc bệnh sốt xuất huyết, tính xác suất trong đó có đúng $2$ người bị mắc bệnh này."
            },
            {
              "label": "c",
              "text": "Cần chọn ra ít nhất bao nhiêu người để xác suất trong số họ có người bị mắc bệnh sốt xuất huyết không nhỏ hơn $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X \\sim B(10;\\; 0,06)$: $P(X=0) = 0,94^{10} \\approx 0,5386$; $P(X=1) = 10(0,06)(0,94)^9 \\approx 0,3438$; $P(X=2) = C_{10}^2(0,06)^2(0,94)^8 \\approx 0,0988$.\n\n**(a)** $P(X \\ge 2) = 1 - P(X=0) - P(X=1) \\approx 0,1176$.\n\n**(b)** $P(X = 2 \\mid X \\ge 1) = \\frac{0,09875}{1 - 0,53862} \\approx 0,2140$.\n\n**(c)** $1 - 0,94^n \\ge 0,99 \\iff n \\ge \\frac{\\ln(0,01)}{\\ln(0,94)} \\approx 74,43 \\implies n_{\\min} = 75$ người.",
          "finalAnswer": "(a) $\\approx 0,1176$; (b) $\\approx 0,2140$; (c) Ít nhất $75$ người"
        },
        {
          "id": "2023.1-mi2021-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối nhị thức",
            "Tổng hai biến ngẫu nhiên độc lập"
          ],
          "statement": "Có hai lô hàng I và II, mỗi lô chứa rất nhiều sản phẩm. Tỉ lệ sản phẩm loại A có trong hai lô I và II lần lượt là $30\\%$ và $20\\%$. Lấy ngẫu nhiên từ mỗi lô $2$ sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để số sản phẩm loại A lấy từ lô I nhiều hơn số sản phẩm loại A lấy từ lô II."
            },
            {
              "label": "b",
              "text": "Gọi $X$ là số sản phẩm loại A có trong $4$ sản phẩm được lấy ra. Tìm kỳ vọng và phương sai của $X$."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X_1 \\sim B(2;\\; 0,3)$ và $X_2 \\sim B(2;\\; 0,2)$ độc lập.\n- $P(X_1=0)=0,49,\\; P(X_1=1)=0,42,\\; P(X_1=2)=0,09$.\n- $P(X_2=0)=0,64,\\; P(X_2=1)=0,32,\\; P(X_2=2)=0,04$.\n\n**(a)** $P(X_1 > X_2) = 0,42(0,64) + 0,09(0,64 + 0,32) = 0,2688 + 0,0864 = 0,3552$.\n\n**(b)** $E(X) = 2(0,3) + 2(0,2) = 1$; $V(X) = 2(0,3)(0,7) + 2(0,2)(0,8) = 0,42 + 0,32 = 0,74$.",
          "finalAnswer": "(a) $0,3552$; (b) $E(X) = 1,\\; V(X) = 0,74$"
        },
        {
          "id": "2023.1-mi2021-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy một phía cho tỷ lệ"
          ],
          "statement": "Nhà trường muốn đánh giá số giờ tự học của sinh viên trong tuần. Một mẫu sinh viên được chọn ngẫu nhiên và nhận được kết quả sau:",
          "images": [],
          "tables": [
            {
              "caption": "Số giờ tự học trong tuần của 93 sinh viên",
              "headers": [
                "Thời gian tự học (giờ)",
                "[0;2)",
                "[2;4)",
                "[4;6)",
                "[6;8)",
                "[8;10)",
                "[10;12]"
              ],
              "rows": [
                [
                  "Số sinh viên",
                  "14",
                  "16",
                  "19",
                  "18",
                  "15",
                  "11"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Với độ tin cậy $99\\%$ hãy xác định khoảng tin cậy cho thời gian tự học trung bình của sinh viên trường đang xét."
            },
            {
              "label": "b",
              "text": "Sinh viên tự học trong tuần từ $8$ giờ trở lên được đánh giá là chăm học. Xác định tỷ lệ sinh viên chăm học tối đa của trường đang xét với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Cỡ mẫu $n = 93$, trung bình mẫu $\\overline{x} = \\frac{539}{93} \\approx 5,7957$ giờ, độ lệch chuẩn $s \\approx 3,1916$ giờ.\n\n**(a)** Khoảng tin cậy $99\\%$ ($z_{0,005} = 2,576$):\n$$\\varepsilon = 2,576 \\cdot \\frac{3,1916}{\\sqrt{93}} \\approx 0,8525 \\implies (4,9432;\\; 6,6482) \\text{ giờ}$$\n\n**(b)** Số sinh viên chăm học ($\\ge 8$ giờ): $m = 15 + 11 = 26 \\implies f = \\frac{26}{93} \\approx 0,2796$.\n$$p_{\\max} = \\frac{26}{93} + 2,326\\sqrt{\\frac{\\frac{26}{93}\\cdot\\frac{67}{93}}{93}} \\approx 0,3878 \\quad (38,78\\%)$$",
          "finalAnswer": "(a) $(4,9432;\\; 6,6482)$ giờ; (b) Tối đa $38,78\\%$ (khoảng $(0;\\; 0,3878)$)"
        },
        {
          "id": "2023.1-mi2021-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Hai máy tự động dùng để cắt những thanh thép do cùng một kỹ thuật viên phụ trách và căn chỉnh. Từ mỗi máy lấy ngẫu nhiên ra $20$ thanh thép để kiểm tra thu được kết quả sau:\n- Máy 1: Trung bình mẫu $11,7\\text{ m}$ và độ lệch chuẩn mẫu hiệu chỉnh $0,14\\text{ m}$.\n- Máy 2: Trung bình mẫu $11,9\\text{ m}$ và độ lệch chuẩn mẫu hiệu chỉnh $0,12\\text{ m}$.\n\nBiết rằng chiều dài thanh thép do máy tự động sản xuất tuân theo luật phân phối chuẩn, đồng thời phương sai của các biến ngẫu nhiên chỉ chiều dài thanh thép do $2$ máy sản xuất được coi là như nhau. Với mức ý nghĩa $5\\%$ liệu có thể khẳng định rằng: \"Chiều dài trung bình của thanh thép do máy $2$ sản xuất dài hơn của máy $1$\" hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu_1 = \\mu_2$ và $H_1: \\mu_2 > \\mu_1$ ($\\alpha = 0,05$, bậc tự do $k = 38$, $S_p \\approx 0,1304$).\n$$T_{qs} = \\frac{\\overline{x}_2 - \\overline{x}_1}{S_p\\sqrt{\\frac{1}{20} + \\frac{1}{20}}} = \\frac{11,9 - 11,7}{0,1304\\sqrt{0,1}} \\approx 4,8507 > t_{0,95}^{(38)} = 1,686$$\nBác bỏ $H_0$: Có đủ cơ sở khẳng định thanh thép máy $2$ trung bình dài hơn máy $1$ ở mức ý nghĩa $5\\%$.",
          "finalAnswer": "Có thể khẳng định ($T_{qs} \\approx 4,8507 > 1,686$, bác bỏ $H_0$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Phân phối chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Phân phối chuẩn tắc $\\Phi(x)$",
            "headers": [
              "$x$",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          },
          {
            "caption": "Phân vị Student $t_p^{(n)}$ với $P(T < t_p^{(n)}) = p$",
            "headers": [
              "$n \\backslash p$",
              "0,9",
              "0,95",
              "0,975",
              "0,99",
              "0,995"
            ],
            "rows": [
              [
                "38",
                "1,304",
                "1,686",
                "2,024",
                "2,429",
                "2,712"
              ],
              [
                "39",
                "1,304",
                "1,685",
                "2,023",
                "2,426",
                "2,708"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.2-mi2021-de1",
      "semester": "2022.2",
      "courseCode": "MI2021",
      "title": "Đề số 1 - 2022.2 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.2-mi2021-de1",
      "questions": [
        {
          "id": "2022.2-mi2021-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2.5,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất biến cố độc lập",
            "Xác suất có điều kiện"
          ],
          "statement": "Có ba hộp, mỗi hộp đựng $10$ viên bi. Biết trong hộp thứ $i$ có $i$ viên bi đỏ, số còn lại là bi xanh ($i = 1, 2, 3$). Lấy ngẫu nhiên từ mỗi hộp ra $1$ viên bi. Tìm xác suất sao cho:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Cả $3$ viên bi lấy ra đều cùng màu."
            },
            {
              "label": "b",
              "text": "Biết ba viên bi lấy ra có $2$ viên bi đỏ và $1$ viên bi xanh. Tìm xác suất để viên bi lấy ra từ hộp $1$ là viên bi xanh."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $D_i$ là biến cố lấy được bi đỏ từ hộp $i$ ($P(D_1) = 0,1;\\; P(D_2) = 0,2;\\; P(D_3) = 0,3$) và $X_i = \\overline{D}_i$ là bi xanh ($0,9;\\; 0,8;\\; 0,7$).\n\n**(a)** Cả $3$ viên cùng màu (3 đỏ hoặc 3 xanh):\n$$P(A) = 0,1 \\cdot 0,2 \\cdot 0,3 + 0,9 \\cdot 0,8 \\cdot 0,7 = 0,006 + 0,504 = 0,51$$\n\n**(b)** Gọi $B$ là biến cố có $2$ đỏ và $1$ xanh:\n$$P(B) = P(X_1 D_2 D_3) + P(D_1 X_2 D_3) + P(D_1 D_2 X_3)$$\n$$= 0,9(0,2)(0,3) + 0,1(0,8)(0,3) + 0,1(0,2)(0,7) = 0,054 + 0,024 + 0,014 = 0,092$$\nXác suất bi hộp $1$ là xanh khi biết $B$:\n$$P(X_1 \\mid B) = \\frac{P(X_1 D_2 D_3)}{P(B)} = \\frac{0,054}{0,092} = \\frac{27}{46} \\approx 0,5870$$",
          "finalAnswer": "(a) $0,51$; (b) $\\frac{27}{46} \\approx 0,5870$"
        },
        {
          "id": "2022.2-mi2021-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2.5,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối nhị thức",
            "Biến đổi tuyến tính",
            "Tìm số phép thử tối thiểu"
          ],
          "statement": "Giả sử khi một tín hiệu thông tin được gửi đi thì xác suất để nguồn thu nhận được tín hiệu là $0,6$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Gửi tín hiệu thông tin đi $3$ lần. Gọi $X$ là biến ngẫu nhiên chỉ số lần nguồn thu nhận được tín hiệu. Hãy lập bảng phân phối xác suất cho $X$ và tính $E(1 - 3X)$."
            },
            {
              "label": "b",
              "text": "Cần phải gửi tín hiệu thông tin tối thiểu bao nhiêu lần để xác suất nguồn thu nhận được tín hiệu không dưới $95\\%$?"
            }
          ],
          "givenValues": null,
          "solution": "**(a)** $X \\sim B(3;\\; 0,6)$:\n- $P(X = 0) = 0,4^3 = 0,064$\n- $P(X = 1) = 3(0,6)(0,4)^2 = 0,288$\n- $P(X = 2) = 3(0,6)^2(0,4) = 0,432$\n- $P(X = 3) = 0,6^3 = 0,216$\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $0,064$ | $0,288$ | $0,432$ | $0,216$ |\n\n$E(X) = 3 \\cdot 0,6 = 1,8 \\implies E(1 - 3X) = 1 - 3(1,8) = -4,4$.\n\n**(b)** Xác suất nhận được tín hiệu (ít nhất $1$ lần) trong $n$ lần gửi là $1 - 0,4^n \\ge 0,95 \\iff 0,4^n \\le 0,05$:\n$$n \\ge \\frac{\\ln(0,05)}{\\ln(0,4)} \\approx 3,269 \\implies n_{\\min} = 4 \\text{ lần}$$",
          "finalAnswer": "(a) $E(1 - 3X) = -4,4$; (b) Tối thiểu $4$ lần"
        },
        {
          "id": "2022.2-mi2021-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Năng suất của loại hoa màu A là biến ngẫu nhiên $Y$ có phân phối chuẩn. Kiểm tra năng suất của $100$ điểm trồng loại hoa màu này thu được kết quả:",
          "images": [],
          "tables": [
            {
              "caption": "Năng suất loại hoa màu A tại 100 điểm",
              "headers": [
                "$Y$ (tạ/ha)",
                "[40-42)",
                "[42-44)",
                "[44-46)",
                "[46-48)",
                "[48-50)",
                "[50-52)",
                "[52-54)"
              ],
              "rows": [
                [
                  "Số điểm",
                  "2",
                  "9",
                  "21",
                  "31",
                  "22",
                  "12",
                  "3"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy cho năng suất trung bình của loại hoa màu A nói trên với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Nếu muốn độ tin cậy là $99\\%$ và sai số ước lượng năng suất trung bình ở ý (a) nhỏ hơn $0,2$ thì cỡ mẫu là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "Giá trị đại diện các khoảng là $41, 43, 45, 47, 49, 51, 53$ ($n = 100$):\n- Trung bình mẫu: $\\overline{y} = 47,2$ tạ/ha.\n- Phương sai và độ lệch chuẩn mẫu hiệu chỉnh: $s^2 = \\frac{684}{99} \\approx 6,9091 \\implies s \\approx 2,6285$ tạ/ha.\n\n**(a)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{2,6285}{10} \\approx 0,5152 \\implies (46,6848;\\; 47,7152) \\text{ tạ/ha}$$\n\n**(b)** Độ tin cậy $99\\%$ ($z_{0,005} = 2,576$), sai số $< 0,2$:\n$$n > \\left(\\frac{2,576 \\times 2,6285}{0,2}\\right)^2 \\approx 1146,18 \\implies n \\ge 1147 \\text{ điểm}$$",
          "finalAnswer": "(a) $(46,6848;\\; 47,7152)$ tạ/ha; (b) Ít nhất $1147$ điểm"
        },
        {
          "id": "2022.2-mi2021-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 3,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai tỷ lệ",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Số lượng người bị mắc bệnh sốt xuất huyết ở địa phương I là $20$ người trên một mẫu $1000$ người; số lượng này ở địa phương II là $30$ người trên một mẫu là $900$ người.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $\\alpha = 0,05$, tỷ lệ mắc bệnh sốt xuất huyết ở hai địa phương trên có như nhau không?"
            },
            {
              "label": "b",
              "text": "Tìm ước lượng khoảng cho tỷ lệ mắc bệnh sốt xuất huyết ở địa phương I với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Ta có $n_1 = 1000,\\; \\hat{p}_1 = 0,02$ và $n_2 = 900,\\; \\hat{p}_2 = \\frac{30}{900} = \\frac{1}{30} \\approx 0,0333$.\n\n**(a)** Kiểm định $H_0: p_1 = p_2$ với $H_1: p_1 \\ne p_2$ ($\\alpha = 0,05 \\implies W_{0,05} = (-\\infty; -1,96) \\cup (1,96; +\\infty)$).\nTỷ lệ gộp $\\hat{p} = \\frac{20 + 30}{1000 + 900} = \\frac{50}{1900} \\approx 0,02632$.\n$$Z_{qs} = \\frac{0,02 - 0,03333}{\\sqrt{0,02632 \\cdot 0,97368\\left(\\frac{1}{1000} + \\frac{1}{900}\\right)}} \\approx -1,8129 \\notin W_{0,05}$$\nChưa bác bỏ $H_0$: Có thể coi tỷ lệ mắc bệnh ở hai địa phương là như nhau ở mức ý nghĩa $5\\%$.\n\n**(b)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$) cho $p_1$:\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,02 \\cdot 0,98}{1000}} \\approx 0,00868 \\implies (0,0113;\\; 0,0287)$$",
          "finalAnswer": "(a) Có thể coi là như nhau ($Z_{qs} \\approx -1,8129 \\notin W_{0,05}$); (b) $(0,0113;\\; 0,0287)$"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng phân phối chuẩn tắc",
        "tables": [
          {
            "caption": "Hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "1,282",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,9",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.2-mi2021-de2",
      "semester": "2022.2",
      "courseCode": "MI2021",
      "title": "Đề số 2 - 2022.2 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.2-mi2021-de2",
      "questions": [
        {
          "id": "2022.2-mi2021-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2.5,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất biến cố độc lập",
            "Xác suất có điều kiện"
          ],
          "statement": "Có ba hộp, mỗi hộp đựng $20$ viên bi. Biết trong hộp thứ $i$ có $i$ viên bi đỏ, số còn lại là bi xanh ($i = 1, 2, 3$). Lấy ngẫu nhiên từ mỗi hộp ra $1$ viên bi. Tìm xác suất sao cho:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Cả $3$ viên bi lấy ra đều cùng màu."
            },
            {
              "label": "b",
              "text": "Biết ba viên bi lấy ra có $2$ viên bi đỏ và $1$ viên bi xanh. Tìm xác suất để viên bi lấy ra từ hộp $1$ là viên bi xanh."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $D_i$ là biến cố lấy bi đỏ ở hộp $i$ ($P(D_1) = 0,05;\\; P(D_2) = 0,10;\\; P(D_3) = 0,15$), $X_i = \\overline{D}_i$ ($0,95;\\; 0,90;\\; 0,85$).\n\n**(a)** Cả $3$ viên cùng màu:\n$$P(A) = 0,05(0,10)(0,15) + 0,95(0,90)(0,85) = 0,00075 + 0,72675 = 0,7275$$\n\n**(b)** Xác suất được $2$ đỏ $1$ xanh:\n$$P(B) = 0,95(0,10)(0,15) + 0,05(0,90)(0,15) + 0,05(0,10)(0,85) = 0,01425 + 0,00675 + 0,00425 = 0,02525$$\n$$P(X_1 \\mid B) = \\frac{0,01425}{0,02525} = \\frac{57}{101} \\approx 0,5644$$",
          "finalAnswer": "(a) $0,7275$; (b) $\\frac{57}{101} \\approx 0,5644$"
        },
        {
          "id": "2022.2-mi2021-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2.5,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối nhị thức",
            "Biến đổi tuyến tính",
            "Tìm số phép thử tối thiểu"
          ],
          "statement": "Giả sử khi một tín hiệu thông tin được gửi đi thì xác suất để nguồn thu nhận được tín hiệu là $0,7$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Gửi tín hiệu thông tin đi $3$ lần. Gọi $X$ là biến ngẫu nhiên chỉ số lần nguồn thu nhận được tín hiệu. Hãy lập bảng phân phối xác suất cho $X$ và tính $E(1 - 2X)$."
            },
            {
              "label": "b",
              "text": "Cần phải gửi tín hiệu thông tin tối thiểu bao nhiêu lần để xác suất nguồn thu nhận được tín hiệu không dưới $95\\%$?"
            }
          ],
          "givenValues": null,
          "solution": "**(a)** $X \\sim B(3;\\; 0,7)$:\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $0,027$ | $0,189$ | $0,441$ | $0,343$ |\n\n$E(X) = 3 \\cdot 0,7 = 2,1 \\implies E(1 - 2X) = 1 - 2(2,1) = -3,2$.\n\n**(b)** $1 - 0,3^n \\ge 0,95 \\iff 0,3^n \\le 0,05 \\iff n \\ge \\frac{\\ln(0,05)}{\\ln(0,3)} \\approx 2,488 \\implies n_{\\min} = 3$ lần.",
          "finalAnswer": "(a) $E(1 - 2X) = -3,2$; (b) Tối thiểu $3$ lần"
        },
        {
          "id": "2022.2-mi2021-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Năng suất của loại hoa màu A là biến ngẫu nhiên $Y$ có phân phối chuẩn. Kiểm tra năng suất của $100$ điểm trồng loại hoa màu này thu được kết quả:",
          "images": [],
          "tables": [
            {
              "caption": "Năng suất loại hoa màu A tại 100 điểm",
              "headers": [
                "$Y$ (tạ/ha)",
                "[30-32)",
                "[32-34)",
                "[34-36)",
                "[36-38)",
                "[38-40)",
                "[40-42)",
                "[42-44)"
              ],
              "rows": [
                [
                  "Số điểm",
                  "2",
                  "9",
                  "21",
                  "31",
                  "22",
                  "12",
                  "3"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy cho năng suất trung bình của loại hoa màu A nói trên với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Nếu muốn độ tin cậy là $99\\%$ và sai số ước lượng năng suất trung bình ở ý (a) nhỏ hơn $0,3$ thì cỡ mẫu là bao nhiêu?"
            }
          ],
          "givenValues": null,
          "solution": "Từ bảng số liệu ($n = 100$): $\\overline{y} = 37,2$ tạ/ha, $s \\approx 2,6285$ tạ/ha.\n\n**(a)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{2,6285}{10} \\approx 0,5152 \\implies (36,6848;\\; 37,7152) \\text{ tạ/ha}$$\n\n**(b)** Độ tin cậy $99\\%$ ($z_{0,005} = 2,576$), sai số $< 0,3$:\n$$n > \\left(\\frac{2,576 \\times 2,6285}{0,3}\\right)^2 \\approx 509,41 \\implies n \\ge 510 \\text{ điểm}$$",
          "finalAnswer": "(a) $(36,6848;\\; 37,7152)$ tạ/ha; (b) Ít nhất $510$ điểm"
        },
        {
          "id": "2022.2-mi2021-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 3,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai tỷ lệ",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Số lượng người bị mắc bệnh sốt xuất huyết ở địa phương I là $30$ người trên một mẫu $1000$ người; số lượng này ở địa phương II là $20$ người trên một mẫu là $1000$ người.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $\\alpha = 0,05$, tỷ lệ mắc bệnh sốt xuất huyết ở hai địa phương trên có như nhau không?"
            },
            {
              "label": "b",
              "text": "Tìm ước lượng khoảng cho tỷ lệ mắc bệnh sốt xuất huyết ở địa phương I với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Ta có $n_1 = n_2 = 1000,\\; \\hat{p}_1 = 0,03,\\; \\hat{p}_2 = 0,02$, tỷ lệ gộp $\\hat{p} = \\frac{50}{2000} = 0,025$.\n\n**(a)** Kiểm định $H_0: p_1 = p_2$ với $H_1: p_1 \\ne p_2$ ($\\alpha = 0,05 \\implies W_{0,05} = (-\\infty; -1,96) \\cup (1,96; +\\infty)$):\n$$Z_{qs} = \\frac{0,03 - 0,02}{\\sqrt{0,025 \\cdot 0,975\\left(\\frac{1}{1000} + \\frac{1}{1000}\\right)}} \\approx 1,4322 \\notin W_{0,05}$$\nChưa bác bỏ $H_0$: Có thể coi tỷ lệ mắc bệnh ở hai địa phương là như nhau ở mức ý nghĩa $5\\%$.\n\n**(b)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$) cho $p_1$:\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,03 \\cdot 0,97}{1000}} \\approx 0,01057 \\implies (0,0194;\\; 0,0406)$$",
          "finalAnswer": "(a) Có thể coi là như nhau ($Z_{qs} \\approx 1,4322 \\notin W_{0,05}$); (b) $(0,0194;\\; 0,0406)$"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng phân phối chuẩn tắc",
        "tables": [
          {
            "caption": "Hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "1,282",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,9",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.2-khac-de2",
      "semester": "2022.2",
      "courseCode": "Khác",
      "title": "Đề 2 - 2022.2 - Cuối kỳ XSTK",
      "section": "Tuyển tập đề thi cuối kỳ HUST (Không ghi mã HP)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.2-khac-de2",
      "questions": [
        {
          "id": "2022.2-khac-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": null,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất cổ điển",
            "Phân phối nhị thức",
            "Tính đối xứng"
          ],
          "statement": "Giải hai bài toán xác suất độc lập sau:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Có $12$ hộp sữa trong đó có $3$ hộp kém chất lượng được chia làm $3$ gói A, B, C, mỗi gói $4$ hộp. Tính xác suất gói A có $2$ hộp kém chất lượng, gói B có $1$ hộp kém chất lượng và gói C thì không có hộp kém chất lượng."
            },
            {
              "label": "b",
              "text": "Có một đồng xu mà khả năng ra mặt sấp hoặc ngửa đều bằng $0,5$. Tính xác suất để tung đồng xu $40$ lần liên tiếp thì số lần ra mặt sấp cao hơn số lần ra mặt ngửa."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Số cách chia $12$ hộp thành $3$ gói có phân biệt A, B, C (mỗi gói $4$ hộp): $|\\Omega| = C_{12}^4 C_8^4 C_4^4$.\nSố cách chia sao cho A có $2$ kém CL ($2$ tốt), B có $1$ kém CL ($3$ tốt), C có $0$ kém CL ($4$ tốt):\n$$|A| = \\left(C_3^2 C_9^2\\right)\\left(C_1^1 C_7^3\\right)\\left(C_4^4\\right) = (3 \\cdot 36)(1 \\cdot 35)(1) = 3780$$\nTổng không gian mẫu $|\\Omega| = 495 \\times 70 = 34650$. Vậy:\n$$P(A) = \\frac{3780}{34650} = \\frac{6}{55} \\approx 0,1091$$\n\n**(b)** Gọi $S \\sim B(40;\\; 0,5)$ là số lần ra mặt sấp, $N = 40 - S$ là số lần ra mặt ngửa.\nDo tính đối xứng của đồng xu cân đối, $P(S > N) = P(S < N)$ và:\n$$P(S > N) + P(S < N) + P(S = N) = 1 \\implies P(S > N) = \\frac{1 - P(S = 20)}{2}$$\nVới $P(S = 20) = C_{40}^{20}(0,5)^{40} \\approx 0,12537$:\n$$P(S > N) = \\frac{1 - 0,12537}{2} \\approx 0,4373$$",
          "finalAnswer": "(a) $\\frac{6}{55} \\approx 0,1091$; (b) $\\frac{1 - C_{40}^{20}(0,5)^{40}}{2} \\approx 0,4373$"
        },
        {
          "id": "2022.2-khac-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": null,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất toàn phần",
            "Công thức Bayes"
          ],
          "statement": "Trước khi đưa sản phẩm ra thị trường người ta chọn mẫu ngẫu nhiên $100$ khách hàng, cho thử về sản phẩm mới, phỏng vấn họ thì có $17$ người trả lời \"sẽ mua\", $48$ người trả lời \"có thể mua\", $35$ người trả lời \"không mua\". Kinh nghiệm bán hàng của công ty cho biết: $40\\%$ khách hàng trả lời \"sẽ mua\" sẽ thực sự mua sản phẩm đó, tương ứng là $20\\%$ và $1\\%$ cho hai cách trả lời còn lại.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Hãy xác định tỷ lệ khách hàng mua sản phẩm mới (theo số liệu của công ty)."
            },
            {
              "label": "b",
              "text": "Trong số khách hàng thực sự mua sản phẩm của công ty, bao nhiêu $\\%$ thuộc nhóm trả lời chắc \"sẽ mua\"."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $H_1, H_2, H_3$ là biến cố khách thuộc nhóm \"sẽ mua\", \"có thể mua\", \"không mua\" ($P(H_1)=0,17;\\; P(H_2)=0,48;\\; P(H_3)=0,35$). Gọi $M$ là biến cố khách thực sự mua sản phẩm.\n\n**(a)** Áp dụng công thức xác suất toàn phần:\n$$P(M) = 0,17(0,40) + 0,48(0,20) + 0,35(0,01) = 0,068 + 0,096 + 0,0035 = 0,1675 \\quad (16,75\\%)$$\n\n**(b)** Áp dụng công thức Bayes:\n$$P(H_1 \\mid M) = \\frac{P(H_1)P(M \\mid H_1)}{P(M)} = \\frac{0,068}{0,1675} = \\frac{136}{335} \\approx 0,4060 \\quad (40,60\\%)$$",
          "finalAnswer": "(a) $16,75\\%$ ($0,1675$); (b) $\\approx 40,60\\%$"
        },
        {
          "id": "2022.2-khac-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": null,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối hình học",
            "Kỳ vọng"
          ],
          "statement": "Một dây chuyền tự động khi hoạt động bình thường sản xuất ra phế phẩm với xác suất $0,002$ và được điều chỉnh ngay lập tức khi sản xuất ra phế phẩm. Tính trung bình số sản phẩm được sản xuất ra giữa $2$ lần điều chỉnh liên tiếp.",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Mỗi sản phẩm sản xuất độc lập là phế phẩm với xác suất $p = 0,002$ (chính phẩm với $q = 1 - p = 0,998$).\nGọi $X$ là số sản phẩm được sản xuất ra kể từ sau lần điều chỉnh trước cho đến khi gặp phế phẩm kế tiếp (phải điều chỉnh lại) — $X$ tuân theo **phân phối hình học**:\n- **Tính cả sản phẩm lỗi gây ra lần điều chỉnh kế tiếp** ($X \\in \\{1, 2, 3, \\dots\\}$, $P(X = k) = q^{k-1}p$):\n  $$E(X) = \\frac{1}{p} = \\frac{1}{0,002} = 500 \\text{ (sản phẩm)}$$\n- **Nếu chỉ tính các chính phẩm ở giữa $2$ lần điều chỉnh** ($Y = X - 1 \\in \\{0, 1, 2, \\dots\\}$):\n  $$E(Y) = \\frac{1 - p}{p} = \\frac{0,998}{0,002} = 499 \\text{ (chính phẩm)}$$",
          "finalAnswer": "$500$ sản phẩm (tính cả phế phẩm), hoặc $499$ chính phẩm nằm giữa 2 lần điều chỉnh"
        },
        {
          "id": "2022.2-khac-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": null,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng"
          ],
          "statement": "Để xác định kích thước trung bình của một loại chi tiết máy do xí nghiệp sản xuất người ta khảo sát ngẫu nhiên $200$ chi tiết và thu được kết quả. Với độ tin cậy $0,95$ hãy ước lượng khoảng cho kích thước trung bình của loại chi tiết đó.",
          "images": [],
          "tables": [
            {
              "caption": "Bảng kích thước 200 chi tiết máy (cm)",
              "headers": [
                "Kích thước (cm)",
                "52,915–52,925",
                "52,925–52,935",
                "52,935–52,945",
                "52,945–52,955",
                "52,955–52,965"
              ],
              "rows": [
                [
                  "Số chi tiết",
                  "22",
                  "35",
                  "56",
                  "59",
                  "28"
                ]
              ]
            }
          ],
          "parts": [],
          "givenValues": null,
          "solution": "Giá trị đại diện các khoảng: $52,92;\\; 52,93;\\; 52,94;\\; 52,95;\\; 52,96$ ($n = 200 > 30$).\n- Trung bình mẫu: $\\overline{x} = 52,9418$ cm.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s \\approx 0,01202$ cm.\n- Độ tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n  $$\\varepsilon = 1,96 \\cdot \\frac{0,01202}{\\sqrt{200}} \\approx 0,001666$$\nKhoảng tin cậy $95\\%$ cho kích thước trung bình $\\mu$:\n$$(52,9418 - 0,001666;\\; 52,9418 + 0,001666) = (52,9401;\\; 52,9435) \\text{ cm}$$",
          "finalAnswer": "$(52,9401;\\; 52,9435)$ cm"
        },
        {
          "id": "2022.2-khac-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": null,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định giả thuyết kỳ vọng"
          ],
          "statement": "Theo thiết kế thì kích thước của chi tiết bằng $52,95$ cm. Với số liệu ở câu 4 và với mức ý nghĩa $1\\%$ có thể kết luận kích thước trung bình của loại chi tiết đó thấp hơn so với thiết kế hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu = 52,95$ và $H_1: \\mu < 52,95$ (kiểm định phía trái, $\\alpha = 0,01 \\implies W_{0,01} = (-\\infty;\\; -2,326)$).\nGiá trị quan sát ($n = 200,\\; \\overline{x} = 52,9418,\\; s \\approx 0,01202$):\n$$U_{qs} = \\frac{52,9418 - 52,95}{0,01202}\\sqrt{200} \\approx -9,6476 \\in W_{0,01}$$\nBác bỏ $H_0$, chấp nhận $H_1$: Với mức ý nghĩa $1\\%$, có đủ cơ sở kết luận kích thước trung bình của loại chi tiết đó thấp hơn so với thiết kế.",
          "finalAnswer": "Có thể kết luận thấp hơn thiết kế ($U_{qs} \\approx -9,6476 < -2,326$, bác bỏ $H_0$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng phân vị chuẩn",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.1-mi2020-de1",
      "semester": "2022.1",
      "courseCode": "MI2020",
      "title": "Đề số 1 - 2022.1 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.1-mi2020-de1",
      "questions": [
        {
          "id": "2022.1-mi2020-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Xác suất toàn phần",
            "Công thức Bayes"
          ],
          "statement": "Có $3$ kiện hàng, mỗi kiện có $10$ sản phẩm trong đó số lượng sản phẩm loại A lần lượt là $8,\\; 5$ và $2$. Lấy ngẫu nhiên một kiện hàng, rồi từ kiện hàng đó lấy ngẫu nhiên ra $2$ sản phẩm.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để $2$ sản phẩm đó đều là sản phẩm loại A?"
            },
            {
              "label": "b",
              "text": "Biết rằng $2$ sản phẩm lấy ra đều loại A, trả $2$ sản phẩm lại kiện hàng, sau đó lấy ngẫu nhiên từ kiện hàng đó ra $1$ sản phẩm. Tính xác suất để sản phẩm lấy được lần sau không phải là sản phẩm loại A?"
            }
          ],
          "givenValues": null,
          "solution": "Gọi $A_i$ ($i = 1, 2, 3$) là biến cố chọn được kiện hàng thứ $i$ ($P(A_i) = \\frac{1}{3}$). Gọi $H$ là biến cố $2$ sản phẩm lấy ra đều là loại A.\n\n**(a)** Áp dụng công thức xác suất toàn phần:\n$$P(H) = \\sum_{i=1}^3 P(A_i)P(H \\mid A_i) = \\frac{1}{3}\\left(\\frac{C_8^2}{C_{10}^2} + \\frac{C_5^2}{C_{10}^2} + \\frac{C_2^2}{C_{10}^2}\\right) = \\frac{1}{3}\\cdot\\frac{28 + 10 + 1}{45} = \\frac{39}{135} = \\frac{13}{45} \\approx 0,2889$$\n\n**(b)** Gọi $K$ là biến cố sản phẩm lấy lần sau (sau khi đã hoàn lại $2$ sản phẩm) **không phải** loại A. Cần tính $P(K \\mid H) = \\frac{P(KH)}{P(H)}$:\n$$P(KH) = \\sum_{i=1}^3 P(A_i)P(KH \\mid A_i) = \\frac{1}{3}\\left(\\frac{C_8^2}{C_{10}^2}\\cdot\\frac{2}{10} + \\frac{C_5^2}{C_{10}^2}\\cdot\\frac{5}{10} + \\frac{C_2^2}{C_{10}^2}\\cdot\\frac{8}{10}\\right) = \\frac{56 + 50 + 8}{1350} = \\frac{114}{1350} \\approx 0,0844$$\nSuy ra:\n$$P(K \\mid H) = \\frac{114 / 1350}{39 / 135} = \\frac{114}{390} = \\frac{19}{65} \\approx 0,2923$$",
          "finalAnswer": "(a) $\\frac{13}{45} \\approx 0,2889$; (b) $\\frac{19}{65} \\approx 0,2923$"
        },
        {
          "id": "2022.1-mi2020-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối mũ",
            "Tính không nhớ"
          ],
          "statement": "Biết rằng thời gian chờ đồ ăn của mỗi khách hàng tại một cửa hàng là biến ngẫu nhiên $X$ (phút) có hàm mật độ xác suất:\n$$f(x) = \\begin{cases} \\frac{e^{-x/5}}{5} & x > 0 \\\\ 0 & x \\le 0 \\end{cases}$$",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để thời gian chờ đồ ăn của một khách hàng nằm trong khoảng từ $5$ đến $10$ phút."
            },
            {
              "label": "b",
              "text": "Biết rằng một người khách đã chờ một lúc nhưng chưa có đồ ăn, tính xác suất người này chờ ít nhất $5$ phút nữa mới có đồ ăn."
            }
          ],
          "givenValues": null,
          "solution": "Nhận thấy $X \\sim \\mathrm{Exp}(\\lambda)$ với $\\lambda = \\frac{1}{5} = 0,2$.\n\n**(a)** Xác suất thời gian chờ trong khoảng $(5; 10)$ phút:\n$$P(5 < X < 10) = \\int_5^{10} \\frac{1}{5}e^{-x/5}\\,dx = \\left[-e^{-x/5}\\right]_5^{10} = e^{-1} - e^{-2} \\approx 0,2325$$\n\n**(b)** Gọi $t > 0$ là thời gian khách đã chờ. Áp dụng tính không nhớ của phân phối mũ:\n$$P(X \\ge t + 5 \\mid X > t) = \\frac{P(X \\ge t + 5)}{P(X > t)} = \\frac{e^{-(t+5)/5}}{e^{-t/5}} = e^{-1} \\approx 0,3679$$",
          "finalAnswer": "(a) $e^{-1} - e^{-2} \\approx 0,2325$; (b) $e^{-1} \\approx 0,3679$"
        },
        {
          "id": "2022.1-mi2020-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều rời rạc",
            "Kỳ vọng và phương sai",
            "Kỳ vọng có điều kiện"
          ],
          "statement": "Cho biến ngẫu nhiên $(X, Y)$ có bảng phân phối xác suất đồng thời như sau:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng phân phối xác suất đồng thời của (X, Y)",
              "headers": [
                "$Y \\backslash X$",
                "$1$",
                "$3$",
                "$4$",
                "$8$"
              ],
              "rows": [
                [
                  "$3$",
                  "0,15",
                  "0,10",
                  "0,25",
                  "0,04"
                ],
                [
                  "$6$",
                  "0,30",
                  "0,06",
                  "0,03",
                  "0,07"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tính kỳ vọng và phương sai của $X$."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng của $X$ khi biết $Y = 3$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Phân phối biên của $X$:\n\n| $X$ | $1$ | $3$ | $4$ | $8$ |\n| --- | --- | --- | --- | --- |\n| $P(X=x)$ | $0,45$ | $0,16$ | $0,28$ | $0,11$ |\n\n- Kỳ vọng: $E(X) = 1(0,45) + 3(0,16) + 4(0,28) + 8(0,11) = 2,93$.\n- $E(X^2) = 1^2(0,45) + 3^2(0,16) + 4^2(0,28) + 8^2(0,11) = 13,41$.\n- Phương sai: $V(X) = E(X^2) - [E(X)]^2 = 13,41 - 2,93^2 = 4,8251$.\n\n**(b)** Ta có $P(Y = 3) = 0,15 + 0,10 + 0,25 + 0,04 = 0,54$.\nKỳ vọng có điều kiện của $X$ khi biết $Y = 3$:\n$$E(X \\mid Y = 3) = \\frac{1(0,15) + 3(0,10) + 4(0,25) + 8(0,04)}{0,54} = \\frac{1,77}{0,54} = \\frac{59}{18} \\approx 3,2778$$",
          "finalAnswer": "(a) $E(X) = 2,93,\\; V(X) = 4,8251$; (b) $E(X \\mid Y = 3) \\approx 3,2778$"
        },
        {
          "id": "2022.1-mi2020-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng (Student)",
            "Độ dài khoảng tin cậy"
          ],
          "statement": "Giả sử mức hao phí nguyên liệu tính theo gam để làm ra một đơn vị sản phẩm là biến ngẫu nhiên có phân phối chuẩn. Quan sát $28$ sản phẩm ta thu được số liệu sau:",
          "images": [],
          "tables": [
            {
              "caption": "Mức hao phí nguyên liệu của 28 sản phẩm",
              "headers": [
                "Lượng nguyên liệu hao phí (gam)",
                "18,75",
                "19,25",
                "19,75",
                "20,25",
                "20,75"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "2",
                  "5",
                  "8",
                  "10",
                  "3"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Tìm khoảng tin cậy cho mức hao phí nguyên liệu trung bình cho một đơn vị sản phẩm với độ tin cậy $95\\%$."
            },
            {
              "label": "b",
              "text": "Nếu độ tin cậy là $99\\%$ thì độ dài khoảng tin cậy sẽ tăng lên hay giảm xuống, vì sao?"
            }
          ],
          "givenValues": null,
          "solution": "Từ bảng số liệu ($n = 28 < 30$, chưa biết $\\sigma^2$, tổng thể chuẩn):\n- $\\overline{x} = \\frac{2(18,75) + 5(19,25) + 8(19,75) + 10(20,25) + 3(20,75)}{28} = 19,875$ gam.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s \\approx 0,5549$ gam.\n\n**(a)** Dùng thống kê Student $T = \\frac{\\overline{X} - \\mu}{S/\\sqrt{n}} \\sim t(27)$. Với $1 - \\alpha = 0,95 \\implies t_{0,975}^{(27)} = 2,052$:\n$$\\varepsilon = 2,052 \\cdot \\frac{0,5549}{\\sqrt{28}} \\approx 0,2152$$\nKhoảng tin cậy $95\\%$: $(19,875 - 0,2152;\\; 19,875 + 0,2152) \\approx (19,66;\\; 20,09)$ gam.\n\n**(b)** Độ dài khoảng tin cậy là $L = 2 t_{1-\\alpha/2}^{(27)} \\frac{s}{\\sqrt{n}}$. Khi độ tin cậy tăng từ $95\\%$ lên $99\\%$, phân vị Student tăng từ $t_{0,975}^{(27)} = 2,052$ lên $t_{0,995}^{(27)} = 2,771$, do đó **độ dài khoảng tin cậy tăng lên**.",
          "finalAnswer": "(a) $(19,66;\\; 20,09)$ gam; (b) Độ dài khoảng tin cậy tăng lên"
        },
        {
          "id": "2022.1-mi2020-de1-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng mẫu nhỏ (Student)"
          ],
          "statement": "Với số liệu ở câu 4 và với mức ý nghĩa $1\\%$, hỏi có thể khẳng định \"mức hao phí nguyên liệu trung bình cho một đơn vị sản phẩm thấp hơn $20$ gam\" hay không?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt giả thuyết $H_0: \\mu = 20$ và đối thuyết $H_1: \\mu < 20$ (kiểm định phía trái, $\\alpha = 0,01$).\nVì $X \\sim N(\\mu, \\sigma^2)$ chưa biết $\\sigma^2$ và $n = 28 < 30$, dùng tiêu chuẩn Student $T = \\frac{\\overline{X} - 20}{S}\\sqrt{n} \\sim t(27)$ khi $H_0$ đúng.\n- Giá trị quan sát với $\\overline{x} = 19,875,\\; s = 0,5549$:\n  $$t_{qs} = \\frac{19,875 - 20}{0,5549}\\sqrt{28} \\approx -1,192$$\n- Miền bác bỏ phía trái: $W_{0,01} = (-\\infty;\\; -t_{0,99}^{(27)}) = (-\\infty;\\; -2,473)$.\n\nVì $t_{qs} = -1,192 \\notin W_{0,01}$ nên chưa đủ cơ sở bác bỏ $H_0$. Vậy chưa thể khẳng định mức hao phí nguyên liệu trung bình thấp hơn $20$ gam ở mức ý nghĩa $1\\%$.",
          "finalAnswer": "Chưa thể khẳng định ($t_{qs} \\approx -1,192 \\notin (-\\infty; -2,473)$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Bảng phân vị chuẩn tắc và Student",
        "tables": [
          {
            "caption": "Phân vị chuẩn tắc",
            "headers": [
              "$u_{0,95}$",
              "$u_{0,975}$",
              "$u_{0,99}$",
              "$u_{0,995}$"
            ],
            "rows": [
              [
                "1,645",
                "1,96",
                "2,326",
                "2,576"
              ]
            ]
          },
          {
            "caption": "Phân vị Student $t_p^{(n)}$ với $P(T < t_p^{(n)}) = p$",
            "headers": [
              "$n \\backslash p$",
              "0,9",
              "0,95",
              "0,975",
              "0,99",
              "0,995"
            ],
            "rows": [
              [
                "27",
                "1,314",
                "1,703",
                "2,052",
                "2,473",
                "2,771"
              ],
              [
                "28",
                "1,313",
                "1,701",
                "2,048",
                "2,467",
                "2,763"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.1-mi2021-de1",
      "semester": "2022.1",
      "courseCode": "MI2021",
      "title": "Đề số 1 - 2022.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.1-mi2021-de1",
      "questions": [
        {
          "id": "2022.1-mi2021-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Biến cố đối"
          ],
          "statement": "Một hệ thống điện gồm có $10$ thành phần hoạt động độc lập nhau. Giả sử xác suất mỗi thành phần bị lỗi đều là $0,1$. Tính xác suất để hệ thống điện này:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Có đúng $2$ thành phần bị lỗi;"
            },
            {
              "label": "b",
              "text": "Có ít nhất $2$ thành phần bị lỗi."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X$ là số thành phần bị lỗi $\\implies X \\sim B(10;\\; 0,1)$.\n\n**(a)** $P(X = 2) = C_{10}^2 (0,1)^2 (0,9)^8 \\approx 0,1937$.\n\n**(b)** $P(X \\ge 2) = 1 - P(X = 0) - P(X = 1) = 1 - (0,9)^{10} - 10(0,1)(0,9)^9 \\approx 0,2639$.",
          "finalAnswer": "(a) $\\approx 0,1937$; (b) $\\approx 0,2639$"
        },
        {
          "id": "2022.1-mi2021-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 3,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối siêu bội",
            "Kỳ vọng",
            "Xác suất có điều kiện"
          ],
          "statement": "Từ một lô hàng gồm $8$ sản phẩm loại I và $2$ sản phẩm loại II lấy ngẫu nhiên ra $3$ sản phẩm để kiểm tra.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Lập bảng phân phối xác suất của biến ngẫu nhiên chỉ số sản phẩm loại I có trong $3$ sản phẩm được lấy ra."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng của biến ngẫu nhiên chỉ số sản phẩm loại II có trong $3$ sản phẩm được lấy ra."
            },
            {
              "label": "c",
              "text": "Biết rằng trong $3$ sản phẩm được lấy ra có ít nhất $2$ sản phẩm loại I, tính xác suất để trong $3$ sản phẩm đó có đúng một sản phẩm loại II."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Gọi $X$ là số sản phẩm loại I trong $3$ sản phẩm lấy ra ($X \\in \\{1, 2, 3\\}$):\n- $P(X = 1) = \\frac{C_8^1 C_2^2}{C_{10}^3} = \\frac{8}{120} = \\frac{1}{15}$\n- $P(X = 2) = \\frac{C_8^2 C_2^1}{C_{10}^3} = \\frac{56}{120} = \\frac{7}{15}$\n- $P(X = 3) = \\frac{C_8^3 C_2^0}{C_{10}^3} = \\frac{56}{120} = \\frac{7}{15}$\n\n| $X$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{1}{15}$ | $\\frac{7}{15}$ | $\\frac{7}{15}$ |\n\n**(b)** Gọi $Y = 3 - X$ là số sản phẩm loại II:\n$$E(X) = 1\\cdot\\frac{1}{15} + 2\\cdot\\frac{7}{15} + 3\\cdot\\frac{7}{15} = 2,4 \\implies E(Y) = 3 - 2,4 = 0,6$$\n\n**(c)** Biến cố $B = \\{X \\ge 2\\}$ có $P(B) = \\frac{14}{15}$. Biến cố $A = \\{Y = 1\\} = \\{X = 2\\} \\subset B$.\n$$P(A \\mid B) = \\frac{P(X = 2)}{P(X \\ge 2)} = \\frac{7/15}{14/15} = 0,5$$",
          "finalAnswer": "(a) $P(1)=\\frac{1}{15},\\; P(2)=\\frac{7}{15},\\; P(3)=\\frac{7}{15}$; (b) $E(Y) = 0,6$; (c) $0,5$"
        },
        {
          "id": "2022.1-mi2021-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Để xác định trọng lượng của một loại sản phẩm do một nhà máy sản xuất, người ta cân thử $100$ sản phẩm loại này của nhà máy và thu được bảng số liệu sau đây:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng 100 sản phẩm",
              "headers": [
                "Trọng lượng (kg)",
                "5,0",
                "5,5",
                "6,0",
                "6,5",
                "7,0",
                "7,5"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "10",
                  "15",
                  "20",
                  "30",
                  "15",
                  "10"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Với độ tin cậy $95\\%$ hãy ước lượng trọng lượng trung bình của loại sản phẩm nói trên."
            },
            {
              "label": "b",
              "text": "Ước lượng khoảng cho tỷ lệ sản phẩm có trọng lượng lớn hơn $6,5$ kg với độ tin cậy $99\\%$."
            },
            {
              "label": "c",
              "text": "Giả sử nhà máy sản xuất được $1000$ sản phẩm, hãy ước lượng số sản phẩm có trọng lượng lớn hơn $6,5$ kg với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Từ bảng số liệu ($n = 100 > 30$): $\\overline{z} = 6,275$ kg, $s \\approx 0,7191$ kg.\nVới độ tin cậy $95\\%$ ($z_{0,025} = 1,96$):\n$$\\varepsilon = 1,96 \\cdot \\frac{0,7191}{10} \\approx 0,1409 \\implies (6,1341;\\; 6,4159) \\text{ kg}$$\n\n**(b)** Số sản phẩm $> 6,5$ kg là $m = 15 + 10 = 25 \\implies \\hat{p} = 0,25$.\nVới độ tin cậy $99\\%$ ($z_{0,005} = 2,575$ theo bảng phụ lục):\n$$\\varepsilon_p = 2,575\\sqrt{\\frac{0,25 \\cdot 0,75}{100}} \\approx 0,1115 \\implies (0,1385;\\; 0,3615)$$\n\n**(c)** Nhân khoảng tin cậy tỷ lệ với $N = 1000$:\n$$138,5 \\le M \\le 361,5 \\text{ (khoảng từ } 139 \\text{ đến } 361 \\text{ sản phẩm)}$$",
          "finalAnswer": "(a) $(6,1341;\\; 6,4159)$ kg; (b) $(0,1385;\\; 0,3615)$; (c) $(138,5;\\; 361,5)$ sản phẩm"
        },
        {
          "id": "2022.1-mi2021-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai kỳ vọng (mẫu lớn)"
          ],
          "statement": "Một nhà máy có hai phân xưởng sản xuất cùng một loại thiết bị điện tử. Khảo sát ngẫu nhiên $100$ thiết bị điện tử do phân xưởng A sản xuất thấy tuổi thọ trung bình là $1660$ giờ và độ lệch chuẩn mẫu hiệu chỉnh là $122$ giờ. Khảo sát ngẫu nhiên $110$ thiết bị điện tử do phân xưởng B sản xuất thấy tuổi thọ trung bình là $1720$ giờ và độ lệch chuẩn mẫu hiệu chỉnh là $108$ giờ. Với dữ liệu này có thể kết luận tuổi thọ trung bình thiết bị điện tử do phân xưởng B sản xuất là lớn hơn tuổi thọ trung bình thiết bị điện tử do phân xưởng A sản xuất hay không với mức ý nghĩa $1\\%$?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu_A = \\mu_B$ và đối thuyết $H_1: \\mu_A < \\mu_B$ (tức $\\mu_B > \\mu_A$, mức ý nghĩa $\\alpha = 0,01$).\nVì $n_A = 100 > 30,\\; n_B = 110 > 30$, tiêu chuẩn kiểm định là:\n$$U = \\frac{\\overline{X}_A - \\overline{X}_B}{\\sqrt{\\frac{S_A^2}{n_A} + \\frac{S_B^2}{n_B}}} \\sim N(0, 1) \\text{ nếu } H_0 \\text{ đúng}$$\nMiền bác bỏ phía trái: $W_{0,01} = (-\\infty;\\; -2,33)$.\nGiá trị quan sát:\n$$u_{qs} = \\frac{1660 - 1720}{\\sqrt{\\frac{122^2}{100} + \\frac{108^2}{110}}} \\approx -3,7583 \\in W_{0,01}$$\nBác bỏ $H_0$, chấp nhận $H_1$: Có thể kết luận tuổi thọ trung bình thiết bị của phân xưởng B lớn hơn phân xưởng A với mức ý nghĩa $1\\%$.",
          "finalAnswer": "Có thể kết luận $\\mu_B > \\mu_A$ ($u_{qs} \\approx -3,7583 < -2,33$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng giá trị hàm phân phối chuẩn tắc",
        "tables": [
          {
            "caption": "Hàm $\\Phi(z) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{z} e^{-t^2/2}\\,dt$",
            "headers": [
              "$z$",
              "1,645",
              "1,96",
              "2,33",
              "2,575"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2022.1-mi2021-de2",
      "semester": "2022.1",
      "courseCode": "MI2021",
      "title": "Đề số 2 - 2022.1 - MI2021",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2021)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2022.1-mi2021-de2",
      "questions": [
        {
          "id": "2022.1-mi2021-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Biến cố đối"
          ],
          "statement": "Một hệ thống điện gồm có $9$ thành phần hoạt động độc lập nhau. Giả sử xác suất mỗi thành phần bị lỗi đều là $0,2$. Tính xác suất để hệ thống điện này:",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Có đúng $2$ thành phần bị lỗi;"
            },
            {
              "label": "b",
              "text": "Có ít nhất $2$ thành phần bị lỗi."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X$ là số thành phần bị lỗi $\\implies X \\sim B(9;\\; 0,2)$.\n\n**(a)** Xác suất có đúng $2$ thành phần bị lỗi:\n$$P(X = 2) = C_9^2 (0,2)^2 (0,8)^7 = 36 \\cdot 0,04 \\cdot 0,2097152 \\approx 0,3020$$\n*(Lưu ý: đáp án tóm tắt PDF gốc in nhầm số mũ $(0,8)^8$; kết quả chuẩn với $(0,8)^7$ là $0,3020$.)*\n\n**(b)** Xác suất có ít nhất $2$ thành phần bị lỗi:\n$$P(X \\ge 2) = 1 - P(X = 0) - P(X = 1) = 1 - (0,8)^9 - 9(0,2)(0,8)^8 \\approx 0,5638$$",
          "finalAnswer": "(a) $\\approx 0,3020$; (b) $\\approx 0,5638$"
        },
        {
          "id": "2022.1-mi2021-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 3,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối siêu bội",
            "Kỳ vọng",
            "Xác suất có điều kiện"
          ],
          "statement": "Từ một lô hàng gồm $8$ sản phẩm loại I và $2$ sản phẩm loại II lấy ngẫu nhiên ra $3$ sản phẩm để kiểm tra.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Lập bảng phân phối xác suất của biến ngẫu nhiên chỉ số sản phẩm loại II có trong $3$ sản phẩm được lấy ra."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng của biến ngẫu nhiên chỉ số sản phẩm loại I có trong $3$ sản phẩm được lấy ra."
            },
            {
              "label": "c",
              "text": "Biết rằng trong $3$ sản phẩm được lấy ra có ít nhất một sản phẩm loại II, tính xác suất để trong $3$ sản phẩm đó có đúng một sản phẩm loại I."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Gọi $X$ là số sản phẩm loại II ($X \\in \\{0, 1, 2\\}$):\n- $P(X = 0) = \\frac{C_8^3}{C_{10}^3} = \\frac{7}{15}$; $P(X = 1) = \\frac{C_8^2 C_2^1}{C_{10}^3} = \\frac{7}{15}$; $P(X = 2) = \\frac{C_8^1 C_2^2}{C_{10}^3} = \\frac{1}{15}$.\n\n| $X$ | $0$ | $1$ | $2$ |\n| --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{7}{15}$ | $\\frac{7}{15}$ | $\\frac{1}{15}$ |\n\n**(b)** Gọi $Y = 3 - X$ là số sản phẩm loại I: $E(X) = 0,6 \\implies E(Y) = 3 - 0,6 = 2,4$.\n\n**(c)** Biến cố $B = \\{X \\ge 1\\}$ có $P(B) = \\frac{8}{15}$. Biến cố $A = \\{Y = 1\\} = \\{X = 2\\} \\subset B$.\n$$P(A \\mid B) = \\frac{P(X = 2)}{P(X \\ge 1)} = \\frac{1/15}{8/15} = \\frac{1}{8} = 0,125$$",
          "finalAnswer": "(a) $P(0)=\\frac{7}{15},\\; P(1)=\\frac{7}{15},\\; P(2)=\\frac{1}{15}$; (b) $E(Y) = 2,4$; (c) $\\frac{1}{8}$"
        },
        {
          "id": "2022.1-mi2021-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 3,
          "categories": [
            "estimation"
          ],
          "primaryCategory": "estimation",
          "topics": [
            "Khoảng tin cậy cho kỳ vọng",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Để xác định trọng lượng của một loại sản phẩm do một nhà máy sản xuất, người ta cân thử $100$ sản phẩm loại này của nhà máy và thu được bảng số liệu sau đây:",
          "images": [],
          "tables": [
            {
              "caption": "Bảng trọng lượng 100 sản phẩm",
              "headers": [
                "Trọng lượng (kg)",
                "6,0",
                "6,5",
                "7,0",
                "7,5",
                "8,0",
                "8,5"
              ],
              "rows": [
                [
                  "Số sản phẩm",
                  "10",
                  "15",
                  "20",
                  "30",
                  "15",
                  "10"
                ]
              ]
            }
          ],
          "parts": [
            {
              "label": "a",
              "text": "Với độ tin cậy $95\\%$ hãy ước lượng trọng lượng trung bình của loại sản phẩm nói trên."
            },
            {
              "label": "b",
              "text": "Ước lượng khoảng cho tỷ lệ sản phẩm có trọng lượng nhỏ hơn $7,0$ kg với độ tin cậy $99\\%$."
            },
            {
              "label": "c",
              "text": "Giả sử nhà máy sản xuất được $1000$ sản phẩm, hãy ước lượng số sản phẩm có trọng lượng nhỏ hơn $7,0$ kg với độ tin cậy $99\\%$."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** $\\overline{z} = 7,275$ kg, $s \\approx 0,7191$ kg ($n = 100$), $z_{0,025} = 1,96$:\n$$\\varepsilon = 1,96 \\cdot \\frac{0,7191}{10} \\approx 0,1409 \\implies (7,1341;\\; 7,4159) \\text{ kg}$$\n\n**(b)** Số sản phẩm $< 7,0$ kg là $m = 10 + 15 = 25 \\implies \\hat{p} = 0,25$. Với $z_{0,005} = 2,575$:\n$$(0,1385;\\; 0,3615)$$\n\n**(c)** Với $1000$ sản phẩm: $(138,5;\\; 361,5)$ (tức khoảng từ $139$ đến $361$ sản phẩm).",
          "finalAnswer": "(a) $(7,1341;\\; 7,4159)$ kg; (b) $(0,1385;\\; 0,3615)$; (c) $(138,5;\\; 361,5)$ sản phẩm"
        },
        {
          "id": "2022.1-mi2021-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai kỳ vọng (mẫu lớn)"
          ],
          "statement": "Một nhà máy có hai phân xưởng sản xuất cùng một loại thiết bị điện tử. Khảo sát ngẫu nhiên $100$ thiết bị điện tử do phân xưởng A sản xuất thấy tuổi thọ trung bình là $1670$ giờ và độ lệch chuẩn mẫu hiệu chỉnh là $122$ giờ. Khảo sát ngẫu nhiên $110$ thiết bị điện tử do phân xưởng B sản xuất thấy tuổi thọ trung bình là $1730$ giờ và độ lệch chuẩn mẫu hiệu chỉnh là $108$ giờ. Với dữ liệu này có thể kết luận tuổi thọ trung bình thiết bị điện tử do phân xưởng B sản xuất là lớn hơn tuổi thọ trung bình thiết bị điện tử do phân xưởng A sản xuất hay không với mức ý nghĩa $1\\%$?",
          "images": [],
          "tables": [],
          "parts": [],
          "givenValues": null,
          "solution": "Đặt $H_0: \\mu_A = \\mu_B$, $H_1: \\mu_A < \\mu_B$, $\\alpha = 0,01 \\implies W_{0,01} = (-\\infty;\\; -2,33)$.\n$$u_{qs} = \\frac{1670 - 1730}{\\sqrt{\\frac{122^2}{100} + \\frac{108^2}{110}}} \\approx -3,7583 \\in W_{0,01}$$\nBác bỏ $H_0$: Có thể kết luận tuổi thọ trung bình thiết bị của phân xưởng B lớn hơn phân xưởng A với mức ý nghĩa $1\\%$.",
          "finalAnswer": "Có thể kết luận $\\mu_B > \\mu_A$ ($u_{qs} \\approx -3,7583 < -2,33$)"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích bảng giá trị hàm phân phối chuẩn tắc",
        "tables": [
          {
            "caption": "Hàm $\\Phi(z) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{z} e^{-t^2/2}\\,dt$",
            "headers": [
              "$z$",
              "1,645",
              "1,96",
              "2,33",
              "2,575"
            ],
            "rows": [
              [
                "$\\Phi(z)$",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2021.3-mi2020-de1",
      "semester": "2021.3",
      "courseCode": "MI2020",
      "title": "Đề số 1 - 2021.3 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2021.3-mi2020-de1",
      "questions": [
        {
          "id": "2021.3-mi2020-de1-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob",
            "rv1d"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Kỳ vọng và phương sai"
          ],
          "statement": "Một hệ thống điện gồm $10$ thành phần hoạt động độc lập nhau. Giả sử xác suất để mỗi thành phần của hệ thống bị lỗi đều là $0,1$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để hệ thống điện có đúng $3$ thành phần bị lỗi."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng và phương sai của số thành phần bị lỗi của hệ thống điện này."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X$ là số thành phần bị lỗi của hệ thống. Vì $10$ thành phần hoạt động độc lập và mỗi thành phần lỗi với xác suất $p = 0,1$, ta có $X \\sim B(10;\\; 0,1)$.\n\n**(a)** Xác suất hệ thống có đúng $3$ thành phần bị lỗi:\n$$P(X = 3) = C_{10}^3 (0,1)^3 (0,9)^7 = 120 \\cdot 0,001 \\cdot 0,4782969 \\approx 0,0574$$\n\n**(b)** Kỳ vọng và phương sai của $X$:\n$$E(X) = np = 10 \\cdot 0,1 = 1$$\n$$V(X) = np(1 - p) = 10 \\cdot 0,1 \\cdot 0,9 = 0,9$$",
          "finalAnswer": "(a) $P(X = 3) \\approx 0,0574$; (b) $E(X) = 1,\\; V(X) = 0,9$"
        },
        {
          "id": "2021.3-mi2020-de1-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối Poisson",
            "Xác suất sự kiện"
          ],
          "statement": "Nhân viên của một hãng điện tử sẽ được cử đến một khu vực để hỗ trợ kỹ thuật nếu khu vực đó có ít nhất $3$ đơn đặt hàng điện tử của hãng. Giả sử số lượng đơn hàng trong một tuần là một biến ngẫu nhiên có phân phối Poisson và với một khu vực có $100000$ dân thì số lượng đơn hàng trung bình (trong một tuần) là $0,25$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trong một tuần có nhân viên của hãng được cử đến một khu vực có $600000$ dân."
            },
            {
              "label": "b",
              "text": "Tính xác suất để ở khu vực có $600000$ dân, người đầu tiên đặt đơn hàng phải chờ nhiều hơn hai tuần để được gặp nhân viên của hãng."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Gọi $Y$ là số đơn hàng trong $1$ tuần của khu vực có $600000$ dân. Do tính chất tỷ lệ của phân phối Poisson:\n$$Y \\sim P(\\lambda) \\quad \\text{với } \\lambda = 0,25 \\times 6 = 1,5$$\nXác suất để có nhân viên được cử đến trong tuần ($Y \\ge 3$):\n$$P(Y \\ge 3) = 1 - [P(Y = 0) + P(Y = 1) + P(Y = 2)]$$\n$$= 1 - e^{-1,5}\\left(1 + 1,5 + \\frac{1,5^2}{2!}\\right) = 1 - 3,625\\,e^{-1,5} \\approx 0,1912$$\n\n**(b)** Sau khi người đầu tiên đặt hàng, người đó phải chờ nhiều hơn $2$ tuần để gặp nhân viên nếu và chỉ nếu trong $2$ tuần tiếp theo khu vực đó có **ít hơn $2$** đơn đặt hàng mới.\nGọi $Z$ là số đơn hàng phát sinh thêm trong $2$ tuần ở khu vực $600000$ dân, ta có $Z \\sim P(\\lambda_2)$ với $\\lambda_2 = 1,5 \\times 2 = 3$.\nXác suất cần tìm:\n$$P(Z < 2) = P(Z = 0) + P(Z = 1) = e^{-3} + 3e^{-3} = 4e^{-3} \\approx 0,1991$$",
          "finalAnswer": "(a) $\\approx 0,1912$; (b) $\\approx 0,1991$"
        },
        {
          "id": "2021.3-mi2020-de1-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Phân phối mũ",
            "Tính độc lập"
          ],
          "statement": "Giả sử thời gian làm bài tập môn Xác suất Thống kê của hai sinh viên B và C là các biến ngẫu nhiên độc lập và có cùng phân phối mũ với tham số $\\lambda_1 = 3,\\; \\lambda_2 = 5$ tương ứng. Ký hiệu hai biến ngẫu nhiên này là $X_1$ và $X_2$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tìm hàm mật độ xác suất của biến ngẫu nhiên hai chiều $(X_1, X_2)$."
            },
            {
              "label": "b",
              "text": "Tìm xác suất để B hoàn thành bài tập trước C."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Hàm mật độ xác suất của $X_1 \\sim \\mathrm{Exp}(3)$ và $X_2 \\sim \\mathrm{Exp}(5)$ là $f_{X_1}(x_1) = 3e^{-3x_1}$ ($x_1 \\ge 0$) và $f_{X_2}(x_2) = 5e^{-5x_2}$ ($x_2 \\ge 0$).\nVì $X_1$ và $X_2$ độc lập nên hàm mật độ đồng thời là:\n$$f_{X_1, X_2}(x_1, x_2) = f_{X_1}(x_1)f_{X_2}(x_2) = \\begin{cases} 15e^{-3x_1 - 5x_2} & \\text{nếu } x_1 \\ge 0,\\; x_2 \\ge 0, \\\\ 0 & \\text{nếu trái lại.} \\end{cases}$$\n\n**(b)** Xác suất để B hoàn thành bài tập trước C là $P(X_1 < X_2)$:\n$$P(X_1 < X_2) = \\int_0^{+\\infty} \\left(\\int_0^{x_2} 3e^{-3x_1}\\,dx_1\\right) 5e^{-5x_2}\\,dx_2 = \\int_0^{+\\infty} \\left(1 - e^{-3x_2}\\right) 5e^{-5x_2}\\,dx_2$$\n$$= \\int_0^{+\\infty} 5e^{-5x_2}\\,dx_2 - 5\\int_0^{+\\infty} e^{-8x_2}\\,dx_2 = 1 - \\frac{5}{8} = \\frac{3}{8} = 0,375$$",
          "finalAnswer": "(a) $f(x_1,x_2) = 15e^{-3x_1-5x_2}$ ($x_1,x_2 \\ge 0$); (b) $\\frac{3}{8} = 0,375$"
        },
        {
          "id": "2021.3-mi2020-de1-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng (biết σ)",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Trọng lượng (gam) của một loại sản phẩm là một biến ngẫu nhiên có phân phối chuẩn $N(\\mu, \\sigma^2)$ với $\\sigma = 16$ gam. Cân thử trọng lượng của $20$ sản phẩm loại này ta được dữ liệu sau:\n$1005;\\; 1006;\\; 1007;\\; 1008;\\; 1009;\\; 1010;\\; 1011;\\; 1012;\\; 1013;\\; 1014;\\; 1014;\\; 1015;\\; 1016;\\; 1017;\\; 1018;\\; 1019;\\; 1020;\\; 1021;\\; 1022;\\; 1023$ (gam).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $5\\%$ có thể nói rằng trọng lượng trung bình của loại sản phẩm nói trên là $1010$ gam hay không?"
            },
            {
              "label": "b",
              "text": "Nếu muốn độ tin cậy khi ước lượng trọng lượng trung bình loại sản phẩm nói trên bằng khoảng tin cậy đối xứng là $99\\%$ và sai số của ước lượng này nhỏ hơn $3$ gam thì cần cân bao nhiêu sản phẩm?"
            }
          ],
          "givenValues": null,
          "solution": "Tính trung bình mẫu với $n = 20$:\n$$\\overline{x} = \\frac{1005 + 1006 + \\dots + 1014 + 1014 + \\dots + 1023}{20} = \\frac{20280}{20} = 1014 \\text{ (gam)}$$\n\n**(a)** Kiểm định giả thuyết $H_0: \\mu = 1010$ với đối thuyết $H_1: \\mu \\ne 1010$ (mức ý nghĩa $\\alpha = 0,05$).\nVì tổng thể chuẩn và đã biết $\\sigma = 16$, tiêu chuẩn kiểm định là:\n$$U = \\frac{\\overline{X} - \\mu_0}{\\sigma}\\sqrt{n} \\sim N(0, 1) \\text{ nếu } H_0 \\text{ đúng}$$\nMiền bác bỏ hai phía: $W_{0,05} = (-\\infty; -1,96) \\cup (1,96; +\\infty)$.\nGiá trị quan sát:\n$$u_{qs} = \\frac{1014 - 1010}{16}\\sqrt{20} \\approx 1,1180 \\notin W_{0,05}$$\nChưa có cơ sở bác bỏ $H_0$: Với mức ý nghĩa $5\\%$, có thể coi trọng lượng trung bình của loại sản phẩm này là $1010$ gam.\n\n**(b)** Với độ tin cậy $99\\% \\implies z_{\\alpha/2} = z_{0,005} = 2,576$ và sai số $\\varepsilon = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} < 3$:\n$$n > \\left(\\frac{2,576 \\times 16}{3}\\right)^2 = \\frac{2,576^2 \\times 256}{9} \\approx 188,75$$\nVậy cần cân ít nhất $189$ sản phẩm.",
          "finalAnswer": "(a) Có thể coi là $1010$ gam ($u_{qs} \\approx 1,1180 \\notin W_{0,05}$); (b) Ít nhất $189$ sản phẩm"
        },
        {
          "id": "2021.3-mi2020-de1-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai tỷ lệ",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Hai máy $M_1$ và $M_2$ của một công ty sản xuất cùng loại sản phẩm. Kiểm tra ngẫu nhiên $1800$ sản phẩm do máy $M_1$ sản xuất thấy $45$ sản phẩm lỗi; kiểm tra $1250$ sản phẩm do máy $M_2$ sản xuất thấy $50$ sản phẩm lỗi.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ sản phẩm lỗi do hai máy sản xuất là như nhau không?"
            },
            {
              "label": "b",
              "text": "Ước lượng khoảng cho tỷ lệ sản phẩm lỗi do máy $M_1$ sản xuất với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Ta có $n_1 = 1800,\\; m_1 = 45 \\implies \\hat{p}_1 = \\frac{45}{1800} = 0,025$ và $n_2 = 1250,\\; m_2 = 50 \\implies \\hat{p}_2 = \\frac{50}{1250} = 0,04$.\n\n**(a)** Gọi $p_1, p_2$ là tỷ lệ sản phẩm lỗi của máy $M_1, M_2$. Kiểm định $H_0: p_1 = p_2$ với $H_1: p_1 \\ne p_2$ ở mức ý nghĩa $\\alpha = 0,01$.\nTỷ lệ lỗi gộp:\n$$\\hat{p} = \\frac{45 + 50}{1800 + 1250} = \\frac{95}{3050} \\approx 0,03115$$\nGiá trị quan sát:\n$$u_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} = \\frac{0,025 - 0,04}{\\sqrt{0,03115 \\cdot 0,96885 \\left(\\frac{1}{1800} + \\frac{1}{1250}\\right)}} \\approx -2,3453$$\nMiền bác bỏ với $\\alpha = 0,01$: $W_{0,01} = (-\\infty; -2,576) \\cup (2,576; +\\infty)$.\nVì $u_{qs} = -2,3453 \\notin W_{0,01}$ nên chưa có cơ sở bác bỏ $H_0$: Có thể coi tỷ lệ sản phẩm lỗi do hai máy sản xuất là như nhau ở mức ý nghĩa $1\\%$.\n\n**(b)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$) cho $p_1$:\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,025 \\cdot 0,975}{1800}} \\approx 0,0072$$\nKhoảng tin cậy: $(0,025 - 0,0072;\\; 0,025 + 0,0072) = (0,0178;\\; 0,0322)$.",
          "finalAnswer": "(a) Như nhau ($u_{qs} \\approx -2,3453 \\notin W_{0,01}$); (b) $(0,0178;\\; 0,0322)$"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích các bảng số",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "0,1786",
              "1,585",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,5692",
                "0,9429",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          },
          {
            "caption": "Phân vị Student $P(X < t_\\alpha^{(n)}) = \\alpha$",
            "headers": [
              "$n \\backslash \\alpha$",
              "0,95",
              "0,975",
              "0,99"
            ],
            "rows": [
              [
                "19",
                "1,729",
                "2,093",
                "2,539"
              ],
              [
                "20",
                "1,725",
                "2,086",
                "2,528"
              ],
              [
                "21",
                "1,721",
                "2,080",
                "2,518"
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "2021.3-mi2020-de2",
      "semester": "2021.3",
      "courseCode": "MI2020",
      "title": "Đề số 2 - 2021.3 - MI2020",
      "section": "Tuyển tập đề thi cuối kỳ HUST (MI2020)",
      "durationMinutes": 90,
      "sourceUrl": "Tuyển tập đề thi cuối kỳ XSTK — HUST (PDF)",
      "fileSlug": "2021.3-mi2020-de2",
      "questions": [
        {
          "id": "2021.3-mi2020-de2-q1",
          "number": 1,
          "label": "Câu 1",
          "points": 2,
          "categories": [
            "prob",
            "rv1d"
          ],
          "primaryCategory": "prob",
          "topics": [
            "Phân phối nhị thức",
            "Kỳ vọng và phương sai"
          ],
          "statement": "Một hệ thống điện gồm $15$ thành phần hoạt động độc lập nhau. Giả sử xác suất để mỗi thành phần của hệ thống bị lỗi đều là $0,2$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để hệ thống điện có đúng $3$ thành phần bị lỗi."
            },
            {
              "label": "b",
              "text": "Tính kỳ vọng và phương sai của số thành phần bị lỗi của hệ thống điện này."
            }
          ],
          "givenValues": null,
          "solution": "Gọi $X$ là số thành phần bị lỗi của hệ thống, ta có $X \\sim B(15;\\; 0,2)$.\n\n**(a)** Xác suất có đúng $3$ thành phần bị lỗi:\n$$P(X = 3) = C_{15}^3 (0,2)^3 (0,8)^{12} \\approx 0,2501$$\n\n**(b)** Kỳ vọng và phương sai:\n$$E(X) = np = 15 \\cdot 0,2 = 3, \\qquad V(X) = np(1 - p) = 15 \\cdot 0,2 \\cdot 0,8 = 2,4$$",
          "finalAnswer": "(a) $\\approx 0,2501$; (b) $E(X) = 3,\\; V(X) = 2,4$"
        },
        {
          "id": "2021.3-mi2020-de2-q2",
          "number": 2,
          "label": "Câu 2",
          "points": 2,
          "categories": [
            "rv1d"
          ],
          "primaryCategory": "rv1d",
          "topics": [
            "Phân phối Poisson",
            "Xác suất sự kiện"
          ],
          "statement": "Nhân viên của một hãng điện tử sẽ được cử đến một khu vực để hỗ trợ kỹ thuật nếu khu vực đó có ít nhất $3$ đơn đặt hàng điện tử của hãng. Giả sử số lượng đơn hàng trong một tuần là một biến ngẫu nhiên có phân phối Poisson và với một khu vực có $100000$ dân thì số lượng đơn hàng trung bình (trong một tuần) là $0,2$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tính xác suất để trong một tuần có nhân viên của hãng được cử đến một khu vực có $700000$ dân."
            },
            {
              "label": "b",
              "text": "Tính xác suất để ở khu vực có $700000$ dân, người đầu tiên đặt đơn hàng phải chờ nhiều hơn hai tuần để được gặp nhân viên của hãng."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Gọi $Y$ là số đơn hàng trong $1$ tuần ở khu vực $700000$ dân $\\implies Y \\sim P(\\lambda)$ với $\\lambda = 0,2 \\times 7 = 1,4$.\n$$P(Y \\ge 3) = 1 - e^{-1,4}\\left(1 + 1,4 + \\frac{1,4^2}{2}\\right) = 1 - 3,38\\,e^{-1,4} \\approx 0,1665$$\n\n**(b)** Người đầu tiên chờ hơn $2$ tuần nếu trong $2$ tuần tiếp theo có ít hơn $2$ đơn hàng mới. Gọi $Z \\sim P(2,8)$ là số đơn hàng mới trong $2$ tuần:\n$$P(Z < 2) = P(Z = 0) + P(Z = 1) = e^{-2,8} + 2,8e^{-2,8} = 3,8e^{-2,8} \\approx 0,2311$$",
          "finalAnswer": "(a) $\\approx 0,1665$; (b) $\\approx 0,2311$"
        },
        {
          "id": "2021.3-mi2020-de2-q3",
          "number": 3,
          "label": "Câu 3",
          "points": 2,
          "categories": [
            "rv2d"
          ],
          "primaryCategory": "rv2d",
          "topics": [
            "Biến ngẫu nhiên hai chiều liên tục",
            "Phân phối mũ",
            "Tính độc lập"
          ],
          "statement": "Giả sử thời gian làm bài tập môn Xác suất Thống kê của hai sinh viên B và C là các biến ngẫu nhiên độc lập và có cùng phân phối mũ với các tham số $\\lambda_1 = 5,\\; \\lambda_2 = 3$ tương ứng. Ký hiệu hai biến ngẫu nhiên này là $X_1$ và $X_2$.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Tìm hàm mật độ xác suất của biến ngẫu nhiên hai chiều $(X_1, X_2)$."
            },
            {
              "label": "b",
              "text": "Tìm xác suất để B hoàn thành bài tập trước C."
            }
          ],
          "givenValues": null,
          "solution": "**(a)** Vì $X_1 \\sim \\mathrm{Exp}(5)$ và $X_2 \\sim \\mathrm{Exp}(3)$ độc lập nhau nên hàm mật độ đồng thời là:\n$$f_{X_1, X_2}(x_1, x_2) = f_{X_1}(x_1)f_{X_2}(x_2) = \\begin{cases} 15e^{-5x_1 - 3x_2} & \\text{nếu } x_1 \\ge 0,\\; x_2 \\ge 0, \\\\ 0 & \\text{nếu trái lại.} \\end{cases}$$\n\n**(b)** Xác suất để B hoàn thành trước C:\n$$P(X_1 < X_2) = \\int_0^{+\\infty}\\left(\\int_0^{x_2} 5e^{-5x_1}\\,dx_1\\right) 3e^{-3x_2}\\,dx_2 = \\int_0^{+\\infty} (1 - e^{-5x_2})3e^{-3x_2}\\,dx_2 = 1 - \\frac{3}{8} = \\frac{5}{8} = 0,625$$",
          "finalAnswer": "(a) $f(x_1,x_2) = 15e^{-5x_1-3x_2}$ ($x_1,x_2 \\ge 0$); (b) $\\frac{5}{8} = 0,625$"
        },
        {
          "id": "2021.3-mi2020-de2-q4",
          "number": 4,
          "label": "Câu 4",
          "points": 2,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "Kiểm định kỳ vọng (biết σ)",
            "Kích thước mẫu tối thiểu"
          ],
          "statement": "Trọng lượng (gam) của một loại sản phẩm là một biến ngẫu nhiên có phân phối chuẩn $N(\\mu, \\sigma^2)$ với $\\sigma = 25$ gam. Cân thử trọng lượng của $20$ sản phẩm loại này ta được dữ liệu sau:\n$2005;\\; 2006;\\; 2007;\\; 2008;\\; 2009;\\; 2010;\\; 2011;\\; 2012;\\; 2013;\\; 2014;\\; 2014;\\; 2015;\\; 2016;\\; 2017;\\; 2018;\\; 2019;\\; 2020;\\; 2021;\\; 2022;\\; 2023$ (gam).",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $5\\%$ có thể nói rằng trọng lượng trung bình của loại sản phẩm nói trên là $2010$ gam hay không?"
            },
            {
              "label": "b",
              "text": "Nếu muốn độ tin cậy khi ước lượng trọng lượng trung bình loại sản phẩm nói trên bằng khoảng tin cậy đối xứng là $99\\%$ và sai số của ước lượng này nhỏ hơn $3$ gam thì cần cân bao nhiêu sản phẩm?"
            }
          ],
          "givenValues": null,
          "solution": "Trung bình mẫu ($n = 20$): $\\overline{x} = \\frac{40280}{20} = 2014$ gam.\n\n**(a)** Kiểm định $H_0: \\mu = 2010$ với $H_1: \\mu \\ne 2010$, mức ý nghĩa $\\alpha = 0,05$, miền bác bỏ $W_{0,05} = (-\\infty; -1,96) \\cup (1,96; +\\infty)$.\n$$u_{qs} = \\frac{2014 - 2010}{25}\\sqrt{20} \\approx 0,7155 \\notin W_{0,05}$$\nChưa có cơ sở bác bỏ $H_0$: Có thể coi trọng lượng trung bình là $2010$ gam với mức ý nghĩa $5\\%$.\n\n**(b)** Với độ tin cậy $99\\%$ ($z_{0,005} = 2,576$) và $\\varepsilon < 3$:\n$$n > \\left(\\frac{2,576 \\times 25}{3}\\right)^2 \\approx 460,82 \\implies n_{\\min} = 461 \\text{ sản phẩm}$$",
          "finalAnswer": "(a) Có thể coi là $2010$ gam ($u_{qs} \\approx 0,7155 \\notin W_{0,05}$); (b) Ít nhất $461$ sản phẩm"
        },
        {
          "id": "2021.3-mi2020-de2-q5",
          "number": 5,
          "label": "Câu 5",
          "points": 2,
          "categories": [
            "testing",
            "estimation"
          ],
          "primaryCategory": "testing",
          "topics": [
            "So sánh hai tỷ lệ",
            "Khoảng tin cậy cho tỷ lệ"
          ],
          "statement": "Hai máy $M_1$ và $M_2$ của một công ty sản xuất cùng loại sản phẩm. Kiểm tra ngẫu nhiên $1250$ sản phẩm do máy $M_1$ sản xuất thấy $50$ sản phẩm lỗi; kiểm tra $1800$ sản phẩm do máy $M_2$ sản xuất thấy $45$ sản phẩm lỗi.",
          "images": [],
          "tables": [],
          "parts": [
            {
              "label": "a",
              "text": "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ sản phẩm lỗi do hai máy sản xuất là như nhau không?"
            },
            {
              "label": "b",
              "text": "Ước lượng khoảng cho tỷ lệ sản phẩm lỗi do máy $M_1$ sản xuất với độ tin cậy $95\\%$."
            }
          ],
          "givenValues": null,
          "solution": "Ta có $n_1 = 1250,\\; \\hat{p}_1 = \\frac{50}{1250} = 0,04$ và $n_2 = 1800,\\; \\hat{p}_2 = \\frac{45}{1800} = 0,025$, tỷ lệ gộp $\\hat{p} = \\frac{95}{3050} \\approx 0,03115$.\n\n**(a)** Kiểm định $H_0: p_1 = p_2$ với $H_1: p_1 \\ne p_2$, $\\alpha = 0,01 \\implies W_{0,01} = (-\\infty; -2,576) \\cup (2,576; +\\infty)$.\n$$u_{qs} = \\frac{0,04 - 0,025}{\\sqrt{0,03115 \\cdot 0,96885\\left(\\frac{1}{1250} + \\frac{1}{1800}\\right)}} \\approx 2,3453 \\notin W_{0,01}$$\nChưa có cơ sở bác bỏ $H_0$: Tỷ lệ sản phẩm lỗi do hai máy sản xuất là như nhau ở mức ý nghĩa $1\\%$.\n\n**(b)** Khoảng tin cậy $95\\%$ ($z_{0,025} = 1,96$) cho $p_1$:\n$$\\varepsilon = 1,96\\sqrt{\\frac{0,04 \\cdot 0,96}{1250}} \\approx 0,0109 \\implies (0,0291;\\; 0,0509)$$",
          "finalAnswer": "(a) Như nhau ($u_{qs} \\approx 2,3453 \\notin W_{0,01}$); (b) $(0,0291;\\; 0,0509)$"
        }
      ],
      "appendix": {
        "title": "Phụ lục: Trích các bảng số",
        "tables": [
          {
            "caption": "Giá trị hàm $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$",
            "headers": [
              "$x$",
              "0,1786",
              "1,585",
              "1,645",
              "1,96",
              "2,326",
              "2,576"
            ],
            "rows": [
              [
                "$\\Phi(x)$",
                "0,5692",
                "0,9429",
                "0,95",
                "0,975",
                "0,99",
                "0,995"
              ]
            ]
          },
          {
            "caption": "Phân vị Student $P(X < t_\\alpha^{(n)}) = \\alpha$",
            "headers": [
              "$n \\backslash \\alpha$",
              "0,95",
              "0,975",
              "0,99"
            ],
            "rows": [
              [
                "19",
                "1,729",
                "2,093",
                "2,539"
              ],
              [
                "20",
                "1,725",
                "2,086",
                "2,528"
              ],
              [
                "21",
                "1,721",
                "2,080",
                "2,518"
              ]
            ]
          }
        ]
      }
    }
  ]
};
