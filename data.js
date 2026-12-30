// Auto-generated for MI2020 web app (11 exams, 52 questions)
window.XSTK_DATA = {
  "course": "Xác suất Thống kê (MI2020 - 3 tín chỉ) - HUST",
  "source": "Ôn thi EZ & Tuyển tập đề thi cuối kỳ XSTK HUST (2021.3 – 2025.2)",
  "compiledAt": "2026-12-30",
  "selectionPolicy": "Chuyên biệt 11 đề thi cuối kỳ mã học phần MI2020 (90 phút, 7 học kỳ từ 2021.3 đến 2025.2)",
  "totalExams": 11,
  "totalQuestions": 52,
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
          "points": 2,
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
          "points": 2,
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
          "points": 2,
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
          "points": 4,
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
          "points": 2,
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
          "points": 2,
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
          "points": 2,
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
          "points": 4,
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
