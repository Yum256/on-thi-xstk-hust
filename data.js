// Auto-generated from exams.json (7 exams, 31 questions)
window.XSTK_DATA = {
    "course":  "Xác suất Thống kê (MI2020 / MI2021) - HUST",
    "source":  "https://onthiez.com/khoa-hoc/hust-xac-suat-thong-ke-mi2020-mi2021.297/tong-quan",
    "compiledAt":  "2026-12-25",
    "selectionPolicy":  "Mỗi học kỳ 2025 chọn 1 đề đại diện (2025.1, 2025.2) và tổng hợp toàn bộ 5 đề của mục Giải đề thi cuối kỳ 2024 và 2023",
    "totalExams":  7,
    "totalQuestions":  31,
    "exams":  [
                  {
                      "id":  "2025.1-mi2020-de1",
                      "semester":  "2025.1",
                      "courseCode":  "MI2020",
                      "title":  "Đề 1 MI2020 (2025.1)",
                      "section":  "Giải đề thi cuối kỳ 2025",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.15252",
                      "fileSlug":  "2025.1-mi2020-de1",
                      "questions":  [
                                        {
                                            "id":  "2025.1-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  null,
                                            "topics":  [
                                                           "Xác suất biến cố",
                                                           "Hệ thống độc lập",
                                                           "Công thức Bayes"
                                                       ],
                                            "statement":  "Trong một hệ thống, điện được đưa từ $H$ tới $K$ thông qua các trạm biến áp $A, B, C, D$ và $E$ như hình vẽ. Biết các trạm này hoạt động độc lập và xác suất để mỗi trạm $A$ hoặc $B$ xảy ra sự cố là $0,02$; xác suất để mỗi trạm $C, D$ hoặc $E$ xảy ra sự cố là $0,01$.",
                                            "images":  [
                                                           {
                                                               "localPath":  "images/2025.1-q1.png",
                                                               "sourceUrl":  "https://onthiez.com/public/images/course/297/lesson/1773041226_image-20260309142810-1.jpeg",
                                                               "alt":  "Sơ đồ hệ thống truyền tải điện từ H đến K gồm nhánh trên (A nối tiếp B) song song với nhánh dưới (C nối tiếp D nối tiếp E)"
                                                           }
                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tính xác suất để hệ hoạt động bình thường (điện đưa được từ $H$ đến $K$)."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Nếu biết hệ đang xảy ra sự cố, xác suất để trạm $A$ xảy ra sự cố là bao nhiêu?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $A, B, C, D, E$ lần lượt là biến cố các trạm tương ứng bị sự cố. Ta có $P(A) = P(B) = 0,02$ và $P(C) = P(D) = P(E) = 0,01$.\n\n- Gọi $T$ là biến cố nhánh trên hoạt động bình thường (gồm $A$ và $B$ nối tiếp nên cả hai đều không hỏng):\n  $$P(T) = (1 - 0,02)(1 - 0,02) = 0,98^2 = 0,9604 \\implies P(\\overline{T}) = 1 - 0,9604 = 0,0396$$\n- Gọi $D$ là biến cố nhánh dưới hoạt động bình thường (gồm $C, D, E$ nối tiếp):\n  $$P(D) = (1 - 0,01)^3 = 0,99^3 = 0,970299 \\implies P(\\overline{D}) = 1 - 0,970299 = 0,029701$$\n\n**a)** Hệ hoạt động bình thường (biến cố $H$) khi ít nhất một nhánh hoạt động. Xác suất hệ bị hỏng (cả 2 nhánh đều hỏng):\n$$P(\\overline{H}) = P(\\overline{T}) \\cdot P(\\overline{D}) = 0,0396 \\times 0,029701 \\approx 0,00117616$$\nVậy xác suất hệ hoạt động bình thường là:\n$$P(H) = 1 - P(\\overline{H}) = 1 - 0,00117616 = 0,998824 \\approx 0,9988$$\n\n**b)** Tính xác suất trạm $A$ xảy ra sự cố khi biết hệ đang có sự cố: $P(A \\mid \\overline{H})$.\nÁp dụng công thức Bayes:\n$$P(A \\mid \\overline{H}) = \\frac{P(A \\cap \\overline{H})}{P(\\overline{H})}$$\nVì $A$ hỏng thì chắc chắn nhánh trên hỏng, nên $A \\cap \\overline{H} = A \\cap \\overline{D}$. Do tính độc lập:\n$$P(A \\cap \\overline{D}) = P(A) \\cdot P(\\overline{D}) = 0,02 \\times 0,029701 = 0,00059402$$\nSuy ra:\n$$P(A \\mid \\overline{H}) = \\frac{0,00059402}{0,00117616} \\approx 0,50505$$",
                                            "finalAnswer":  "a) $P(H) \\approx 0,9988$; b) $P(A \\mid \\overline{H}) \\approx 0,50505$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2025.1-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  null,
                                            "topics":  [
                                                           "Biến ngẫu nhiên liên tục",
                                                           "Hàm mật độ xác suất",
                                                           "Phân phối nhị thức"
                                                       ],
                                            "statement":  "Thời gian lắp ráp một linh kiện ở một nhà máy (đơn vị: phút) là biến ngẫu nhiên $X$ có hàm mật độ xác suất $f(x) = k(4x - 2x^2)$ với $0 < x < 2$ và $f(x) = 0$ khi $x \\notin (0, 2)$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tính thời gian trung bình để lắp ráp xong một linh kiện tại nhà máy."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Trong số $1000$ linh kiện sản xuất từ nhà máy, khả năng cao nhất có bao nhiêu sản phẩm được lắp xong trong vòng dưới $1$ phút?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Tìm hằng số $k$ từ điều kiện chuẩn hóa:\n$$\\int_{0}^{2} k(4x - 2x^2)\\,dx = 1 \\iff k\\left[2x^2 - \\frac{2x^3}{3}\\right]_{0}^{2} = k\\left(8 - \\frac{16}{3}\\right) = k \\cdot \\frac{8}{3} = 1 \\implies k = \\frac{3}{8}$$\nDo đó $f(x) = \\frac{3}{8}(4x - 2x^2) = \\frac{3}{4}(2x - x^2)$ trên khoảng $(0, 2)$.\n\n**a)** Thời gian trung bình để lắp ráp xong một linh kiện:\n$$E(X) = \\int_{0}^{2} x \\cdot \\frac{3}{4}(2x - x^2)\\,dx = \\frac{3}{4}\\int_{0}^{2}(2x^2 - x^3)\\,dx = \\frac{3}{4}\\left[\\frac{2x^3}{3} - \\frac{x^4}{4}\\right]_{0}^{2} = \\frac{3}{4}\\left(\\frac{16}{3} - 4\\right) = 1 \\text{ (phút)}$$\n\n**b)** Xác suất để $1$ linh kiện lắp xong dưới $1$ phút:\n$$p = P(X < 1) = \\int_{0}^{1} \\frac{3}{4}(2x - x^2)\\,dx = \\frac{3}{4}\\left[x^2 - \\frac{x^3}{3}\\right]_{0}^{1} = \\frac{3}{4}\\left(1 - \\frac{1}{3}\\right) = \\frac{1}{2} = 0,5$$\nGọi $Y$ là số linh kiện lắp xong dưới $1$ phút trong $1000$ linh kiện, ta có $Y \\sim B(1000; 0,5)$.\nSố sản phẩm khả năng cao nhất ($Y_0$) thỏa mãn:\n$$np - q \\le Y_0 \\le np + p \\iff 1000 \\cdot 0,5 - 0,5 \\le Y_0 \\le 1000 \\cdot 0,5 + 0,5 \\iff 499,5 \\le Y_0 \\le 500,5$$\nChọn $Y_0 = 500$ sản phẩm.",
                                            "finalAnswer":  "a) $E(X) = 1$ phút; b) $500$ sản phẩm",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2025.1-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  null,
                                            "topics":  [
                                                           "Biến ngẫu nhiên hai chiều rời rạc",
                                                           "Tính độc lập",
                                                           "Xác suất tổng"
                                                       ],
                                            "statement":  "Để thiết kế hoạt động của đèn giao thông tại một nút giao giữa hai tuyến đường, người ta đếm số lượng phương tiện đi vào hai tuyến đường đó trong một khoảng thời gian cố định. Ký hiệu $X$ và $Y$ là số phương tiện đi vào mỗi tuyến đường trong khoảng thời gian đó và giả sử hàm xác suất đồng thời của $(X, Y)$ là:\n$$p_{X,Y}(x, y) = \\frac{9}{16} \\cdot \\frac{1}{4^{x+y}} \\quad \\text{với } x, y \\in \\mathbb{N}$$",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Hỏi $X$ và $Y$ có độc lập không? Vì sao?"
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Tính xác suất để có ít hơn $4$ phương tiện đi vào hai tuyến đường trong thời gian đó."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Hàm xác suất đồng thời: $p_{X,Y}(x, y) = \\frac{9}{16} \\cdot \\frac{1}{4^x} \\cdot \\frac{1}{4^y}$.\n\n**a)** Tính hàm xác suất biên (lề) của $X$:\n$$P(X = x) = \\sum_{y=0}^{\\infty} \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{1}{4^y} = \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{1}{1 - 1/4} = \\frac{9}{16}\\cdot\\frac{1}{4^x}\\cdot\\frac{4}{3} = \\frac{3}{4}\\left(\\frac{1}{4}\\right)^x$$\nTương tự cho $Y$:\n$$P(Y = y) = \\frac{3}{4}\\left(\\frac{1}{4}\\right)^y$$\nNhận thấy $p_{X,Y}(x, y) = P(X = x) \\cdot P(Y = y)$ với mọi $x, y \\in \\mathbb{N}$. Do đó, $X$ và $Y$ độc lập.\n\n**b)** Cần tính xác suất $P(X + Y < 4)$. Vì $X, Y \\in \\mathbb{N}$, điều kiện $X + Y < 4$ tương đương $X + Y = k \\in \\{0, 1, 2, 3\\}$.\nVới mỗi tổng $X + Y = k$, có $k + 1$ cặp nghiệm nguyên không âm $(x, y)$:\n- $k = 0$: $1$ cặp $(0,0) \\implies P(X+Y=0) = 1 \\cdot \\frac{9}{16} \\cdot 1 = \\frac{9}{16}$\n- $k = 1$: $2$ cặp $(1,0), (0,1) \\implies P(X+Y=1) = 2 \\cdot \\frac{9}{16} \\cdot \\frac{1}{4} = \\frac{18}{64}$\n- $k = 2$: $3$ cặp $(2,0), (1,1), (0,2) \\implies P(X+Y=2) = 3 \\cdot \\frac{9}{16} \\cdot \\frac{1}{16} = \\frac{27}{256}$\n- $k = 3$: $4$ cặp $(3,0), (2,1), (1,2), (0,3) \\implies P(X+Y=3) = 4 \\cdot \\frac{9}{16} \\cdot \\frac{1}{64} = \\frac{36}{1024}$\n\nTổng xác suất:\n$$P(X + Y < 4) = \\frac{9}{16} + \\frac{18}{64} + \\frac{27}{256} + \\frac{36}{1024} = \\frac{576 + 288 + 108 + 36}{1024} = \\frac{1008}{1024} = \\frac{63}{64} = 0,984375$$",
                                            "finalAnswer":  "a) $X$ và $Y$ độc lập; b) $P(X+Y < 4) = \\frac{63}{64} = 0,984375$",
                                            "categories":  [
                                                               "rv2d"
                                                           ],
                                            "primaryCategory":  "rv2d"
                                        },
                                        {
                                            "id":  "2025.1-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  null,
                                            "topics":  [
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Khoảng tin cậy cho tỷ lệ",
                                                           "Kích thước mẫu tối thiểu",
                                                           "Kiểm định giả thuyết kỳ vọng"
                                                       ],
                                            "statement":  "Một công ty công nghệ vừa ra mắt dòng pin laptop mới thế hệ \"X-Power\". Để đánh giá chất lượng thực tế, phòng kỹ thuật đã tiến hành kiểm tra ngẫu nhiên $100$ viên pin và ghi lại thời gian sử dụng (tính bằng giờ) như bảng dưới đây. Từ mẫu quan sát này, hãy giải quyết các bài toán:",
                                            "images":  [

                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng phân bố thời gian sử dụng pin X-Power (n = 100)",
                                                               "headers":  [
                                                                               "Thời gian (giờ)",
                                                                               "[6-8)",
                                                                               "[8-10)",
                                                                               "[10-12)",
                                                                               "[12-14]"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tìm khoảng tin cậy đối xứng với độ tin cậy $95\\%$ cho thời gian sử dụng trung bình của dòng pin mới (sử dụng giá trị giữa các khoảng làm giá trị đại diện)."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Tìm khoảng tin cậy đối xứng với độ tin cậy $98\\%$ cho tỷ lệ các viên pin đạt tiêu chuẩn \"siêu bền\" (thời gian sử dụng trên $10$ giờ) của dòng pin đó."
                                                          },
                                                          {
                                                              "label":  "c",
                                                              "text":  "Xác định kích thước mẫu tối thiểu để với độ tin cậy $99\\%$, sai số khi ước lượng thời gian sử dụng pin trung bình không vượt quá $0,25$ giờ."
                                                          },
                                                          {
                                                              "label":  "d",
                                                              "text":  "Nhà sản xuất quảng cáo rằng thời gian sử dụng trung bình của dòng pin này lớn hơn $10$ giờ. Với mức ý nghĩa $5\\%$, hãy kiểm định xem lời quảng cáo này có cơ sở thống kê hay không?"
                                                          }
                                                      ],
                                            "givenValues":  "Cho các giá trị của hàm phân phối chuẩn tắc $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}\\,dt$: $\\Phi(1,645) = 0,95;\\; \\Phi(1,960) = 0,975;\\; \\Phi(2,326) = 0,99;\\; \\Phi(2,576) = 0,995$.",
                                            "solution":  "Xử lý mẫu số liệu với kích thước $n = 100$ (giá trị đại diện các khoảng là $7, 9, 11, 13$):\n- Trung bình mẫu:\n  $$\\bar{x} = \\frac{7 \\times 8 + 9 \\times 32 + 11 \\times 37 + 13 \\times 23}{100} = \\frac{1050}{100} = 10,5 \\text{ (giờ)}$$\n- Độ lệch chuẩn mẫu hiệu chỉnh:\n  $$s = \\sqrt{\\frac{1}{99}\\left[8(7 - 10,5)^2 + 32(9 - 10,5)^2 + 37(11 - 10,5)^2 + 23(13 - 10,5)^2\\right]} = \\sqrt{\\frac{323}{99}} \\approx 1,8063 \\text{ (giờ)}$$\n\n**a)** Khoảng tin cậy $95\\%$ cho thời gian trung bình:\n$\\gamma = 0,95 \\implies \\alpha/2 = 0,025$. Tra bảng $\\Phi(1,960) = 0,975 \\implies z_{\\alpha/2} = 1,960$.\nSai số giới hạn: $E = 1,960 \\times \\frac{1,8063}{\\sqrt{100}} \\approx 0,3540$.\nKhoảng tin cậy là $(10,5 - 0,3540;\\; 10,5 + 0,3540) = (10,146;\\; 10,854)$ giờ.\n\n**b)** Khoảng tin cậy $98\\%$ cho tỷ lệ pin \"siêu bền\" ($> 10$ giờ):\nSố pin siêu bền $n_A = 37 + 23 = 60 \\implies$ tỷ lệ mẫu $f = \\frac{60}{100} = 0,6$.\n$\\gamma = 0,98 \\implies \\alpha/2 = 0,01$. Tra bảng $\\Phi(2,326) = 0,99 \\implies z_{\\alpha/2} = 2,326$.\nSai số giới hạn: $\\varepsilon = 2,326 \\times \\sqrt{\\frac{0,6 \\times 0,4}{100}} \\approx 0,1140$.\nKhoảng tin cậy là $(0,6 - 0,1140;\\; 0,6 + 0,1140) = (0,486;\\; 0,714)$.\n\n**c)** Kích thước mẫu tối thiểu để sai số $\\le 0,25$ giờ với độ tin cậy $99\\%$:\n$\\gamma = 0,99 \\implies \\alpha/2 = 0,005$. Tra bảng $\\Phi(2,576) = 0,995 \\implies z_{\\alpha/2} = 2,576$.\n$$n \\ge \\left(\\frac{z_{\\alpha/2} \\cdot s}{E}\\right)^2 = \\left(\\frac{2,576 \\times 1,8063}{0,25}\\right)^2 \\approx (18,6117)^2 \\approx 346,4$$\nVậy cần lấy mẫu tối thiểu là $347$ viên pin.\n\n**d)** Kiểm định giả thuyết $H_0: \\mu = 10$ với đối thuyết $H_1: \\mu > 10$, mức ý nghĩa $\\alpha = 0,05 \\implies z_\\alpha = 1,645$.\nGiá trị quan sát:\n$$U_{qs} = \\frac{\\bar{x} - 10}{s}\\sqrt{n} = \\frac{10,5 - 10}{1,8063} \\times 10 \\approx 2,768$$\nVì $U_{qs} = 2,768 > 1,645$ nên bác bỏ $H_0$, chấp nhận $H_1$.\nKết luận: Lời quảng cáo của nhà sản xuất có cơ sở thống kê ở mức ý nghĩa $5\\%$.",
                                            "finalAnswer":  "a) $(10,146;\\; 10,854)$ giờ; b) $(0,486;\\; 0,714)$; c) $347$ viên pin; d) Có cơ sở thống kê ($U_{qs} \\approx 2,768 > 1,645$)",
                                            "categories":  [
                                                               "estimation",
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        }
                                    ],
                      "appendix":  null
                  },
                  {
                      "id":  "2025.2-mi2020-de3",
                      "semester":  "2025.2",
                      "courseCode":  "MI2020",
                      "title":  "Đề 3 MI2020 (2025.2)",
                      "section":  "Giải đề thi cuối kỳ 2025",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.22159",
                      "fileSlug":  "2025.2-mi2020-de3",
                      "questions":  [
                                        {
                                            "id":  "2025.2-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  null,
                                            "topics":  [
                                                           "Xác suất toàn phần",
                                                           "Công thức Bayes"
                                                       ],
                                            "statement":  "Một dây chuyền sản xuất có $4\\%$ sản phẩm bị lỗi. Một máy kiểm tra sản phẩm hoạt động như sau: nếu sản phẩm bị lỗi thì máy báo \"lỗi\" với xác suất $90\\%$; nếu sản phẩm không bị lỗi thì máy báo \"lỗi\" với xác suất $5\\%$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Chọn ngẫu nhiên một sản phẩm từ dây chuyền. Tính xác suất sản phẩm được máy báo \"lỗi\"."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Một sản phẩm được kiểm tra hai lần độc lập bởi máy kiểm tra nói trên và cả hai lần đều bị báo \"lỗi\". Tính xác suất sản phẩm đó thực sự bị lỗi."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $A$ là biến cố \"Sản phẩm chọn ra bị lỗi\" $\\implies \\overline{A}$ là biến cố \"Sản phẩm không bị lỗi\".\nTheo đề bài: $P(A) = 0,04 \\implies P(\\overline{A}) = 1 - 0,04 = 0,96$.\n\n**a)** Gọi $L_1$ là biến cố \"Máy báo lỗi ở lần kiểm tra thứ 1\".\nTa có $P(L_1 \\mid A) = 0,90$ và $P(L_1 \\mid \\overline{A}) = 0,05$.\nÁp dụng công thức xác suất toàn phần:\n$$P(L_1) = P(A) \\cdot P(L_1 \\mid A) + P(\\overline{A}) \\cdot P(L_1 \\mid \\overline{A}) = 0,04 \\cdot 0,90 + 0,96 \\cdot 0,05 = 0,0360 + 0,0480 = 0,0840$$\n\n**b)** Gọi $L_2$ là biến cố \"Máy báo lỗi ở lần kiểm tra thứ 2\", và $L = L_1 \\cap L_2$.\nDo hai lần kiểm tra độc lập nhau:\n$$P(L \\mid A) = 0,90^2 = 0,81, \\quad P(L \\mid \\overline{A}) = 0,05^2 = 0,0025$$\nÁp dụng công thức xác suất toàn phần cho $L$:\n$$P(L) = 0,04 \\cdot 0,81 + 0,96 \\cdot 0,0025 = 0,0324 + 0,0024 = 0,0348$$\nÁp dụng công thức Bayes:\n$$P(A \\mid L) = \\frac{P(A) \\cdot P(L \\mid A)}{P(L)} = \\frac{0,0324}{0,0348} = \\frac{27}{29} \\approx 0,9310$$",
                                            "finalAnswer":  "a) $P(L_1) = 0,0840$; b) $P(A \\mid L) = \\frac{27}{29} \\approx 0,9310$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2025.2-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  null,
                                            "topics":  [
                                                           "Phân phối đều",
                                                           "Kỳ vọng và phương sai",
                                                           "Định lý giới hạn trung tâm"
                                                       ],
                                            "statement":  "Thời gian hoàn thành một bài kiểm tra trắc nghiệm của sinh viên (đơn vị: phút) là biến ngẫu nhiên $X$ có phân phối đều trên đoạn $[2; 8]$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Giáo viên áp dụng công thức chuyển đổi điểm số $Y = 2X + 5$. Tính $E(Y)$ và $V(Y)$."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Gọi $X_1, X_2, \\dots, X_{50}$ là thời gian hoàn thành bài kiểm tra trắc nghiệm của $50$ sinh viên được chọn ngẫu nhiên, độc lập và có cùng phân phối với $X$. Đặt $\\overline{X} = \\frac{1}{50}\\sum_{i=1}^{50} X_i$. Sử dụng định lý giới hạn trung tâm, tính $P(4,5102 < \\overline{X} < 5,4898)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Vì $X \\sim U[2; 8]$ nên:\n$$E(X) = \\frac{2+8}{2} = 5, \\quad V(X) = \\frac{(8-2)^2}{12} = \\frac{36}{12} = 3$$\n\n**a)** Với $Y = 2X + 5$:\n$$E(Y) = 2E(X) + 5 = 2 \\cdot 5 + 5 = 15$$\n$$V(Y) = 2^2 \\cdot V(X) = 4 \\cdot 3 = 12$$\n\n**b)** Với $n = 50$, theo Định lý Giới hạn Trung tâm (CLT), $\\overline{X}$ có phân phối xấp xỉ chuẩn:\n$$\\overline{X} \\approx N\\left(5,\\; \\frac{3}{50}\\right) = N(5;\\; 0,06)$$\nĐộ lệch chuẩn $\\sigma_{\\overline{X}} = \\sqrt{0,06} \\approx 0,244949$. Chuẩn hóa $Z = \\frac{\\overline{X} - 5}{\\sqrt{0,06}} \\sim N(0, 1)$:\n$$P(4,5102 < \\overline{X} < 5,4898) = P\\left(\\frac{-0,4898}{\\sqrt{0,06}} < Z < \\frac{0,4898}{\\sqrt{0,06}}\\right) = P(-2 < Z < 2)$$\n$$= 2\\Phi(2) - 1 = 2 \\cdot 0,9772 - 1 = 0,9544$$",
                                            "finalAnswer":  "a) $E(Y) = 15,\\; V(Y) = 12$; b) $0,9544$",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2025.2-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  null,
                                            "topics":  [
                                                           "Biến ngẫu nhiên hai chiều liên tục",
                                                           "Hàm mật độ biên",
                                                           "Kỳ vọng có điều kiện"
                                                       ],
                                            "statement":  "Cho $(X, Y)$ là cặp biến ngẫu nhiên liên tục có hàm mật độ xác suất đồng thời:\n$$f(x, y) = \\begin{cases} kx^2 & \\text{nếu } 0 < y < x < 3, \\\\ 0 & \\text{nếu trái lại.} \\end{cases}$$",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tìm hằng số $k$."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Tính $E(Y \\mid X = x)$ với $0 < x < 3$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**a)** Điều kiện chuẩn hóa trên miền $D = \\{(x, y) \\mid 0 < x < 3,\\; 0 < y < x\\}$:\n$$\\iint_{D} kx^2\\,dx\\,dy = \\int_0^3 \\left(\\int_0^x kx^2\\,dy\\right)dx = \\int_0^3 kx^3\\,dx = k\\left[\\frac{x^4}{4}\\right]_0^3 = \\frac{81k}{4} = 1 \\implies k = \\frac{4}{81}$$\n\n**b)** Hàm mật độ biên của $X$ với $0 < x < 3$:\n$$f_X(x) = \\int_0^x \\frac{4}{81}x^2\\,dy = \\frac{4}{81}x^3$$\nHàm mật độ có điều kiện của $Y$ khi biết $X = x$ ($0 < y < x$):\n$$f_{Y \\mid X}(y \\mid x) = \\frac{f(x, y)}{f_X(x)} = \\frac{\\frac{4}{81}x^2}{\\frac{4}{81}x^3} = \\frac{1}{x}$$\n(Tức là $Y \\mid (X = x) \\sim U[0, x]$). Kỳ vọng có điều kiện:\n$$E(Y \\mid X = x) = \\int_0^x y \\cdot \\frac{1}{x}\\,dy = \\frac{1}{x}\\left[\\frac{y^2}{2}\\right]_0^x = \\frac{x}{2}$$",
                                            "finalAnswer":  "a) $k = \\frac{4}{81}$; b) $E(Y \\mid X = x) = \\frac{x}{2}$ ($0 < x < 3$)",
                                            "categories":  [
                                                               "rv2d"
                                                           ],
                                            "primaryCategory":  "rv2d"
                                        },
                                        {
                                            "id":  "2025.2-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  null,
                                            "topics":  [
                                                           "Khoảng tin cậy một phía",
                                                           "Kích thước mẫu tối thiểu",
                                                           "Kiểm định kỳ vọng",
                                                           "Kiểm định tỷ lệ"
                                                       ],
                                            "statement":  "Để khảo sát trọng lượng sản phẩm do một nhà máy sản xuất, người ta cân thử $100$ sản phẩm và thu được bảng số liệu sau. Sản phẩm có trọng lượng lớn hơn $20$ gam được xếp vào loại A.",
                                            "images":  [
                                                           {
                                                               "localPath":  "images/2025.2-q4.png",
                                                               "sourceUrl":  "https://onthiez.com/public/images/course/297/lesson/1791531103_image.png",
                                                               "alt":  "Bảng tần số trọng lượng 100 sản phẩm"
                                                           }
                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng số liệu trọng lượng sản phẩm (n = 100)",
                                                               "headers":  [
                                                                               "Trọng lượng ($X$ gam)",
                                                                               "12",
                                                                               "14",
                                                                               "16",
                                                                               "18",
                                                                               "20",
                                                                               "22",
                                                                               "24"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Với độ tin cậy $95\\%$, xác định cận trên của khoảng tin cậy một phía cho trọng lượng trung bình của sản phẩm."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Với độ tin cậy $95\\%$, cần khảo sát thêm bao nhiêu sản phẩm để xây dựng khoảng tin cậy đối xứng cho tỷ lệ sản phẩm loại A với sai số không vượt quá $0,06$?"
                                                          },
                                                          {
                                                              "label":  "c",
                                                              "text":  "Có ý kiến cho rằng trọng lượng trung bình của sản phẩm lớn hơn $20$ gam. Hãy kết luận về ý kiến này với mức ý nghĩa $1\\%$."
                                                          },
                                                          {
                                                              "label":  "d",
                                                              "text":  "Hãy kết luận xem tỷ lệ sản phẩm loại A của nhà máy có bằng $20\\%$ hay không, với mức ý nghĩa $5\\%$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Tính các đặc trưng mẫu với $n = 100$:\n- Trung bình mẫu:\n  $$\\overline{x} = \\frac{12\\cdot 11 + 14\\cdot 12 + 16\\cdot 16 + 18\\cdot 20 + 20\\cdot 14 + 22\\cdot 18 + 24\\cdot 9}{100} = \\frac{1780}{100} = 17,8 \\text{ gam}$$\n- Phương sai và độ lệch chuẩn mẫu hiệu chỉnh:\n  $$\\sum n_i x_i^2 = 34008 \\implies s^2 = \\frac{34008 - 100(17,8)^2}{99} = \\frac{2324}{99} \\approx 23,4747 \\implies s \\approx 4,8451 \\text{ gam}$$\n- Số sản phẩm loại A (trọng lượng $> 20$ gam): $m = 18 + 9 = 27 \\implies \\hat{p} = \\frac{27}{100} = 0,27$.\n\n**a)** Cận trên khoảng tin cậy một phía $95\\%$ cho $\\mu$ ($\\alpha = 0,05 \\implies z_{0,05} = 1,645$):\n$$\\mu_{\\max} = \\overline{x} + z_{0,05} \\cdot \\frac{s}{\\sqrt{n}} = 17,8 + 1,645 \\cdot \\frac{4,8451}{10} \\approx 18,5970 \\text{ gam}$$\n\n**b)** Với độ tin cậy $95\\%$ ($z_{0,025} = 1,960$) và $\\varepsilon \\le 0,06$:\n$$N \\ge \\frac{z_{\\alpha/2}^2 \\cdot \\hat{p}(1 - \\hat{p})}{\\varepsilon^2} = \\frac{(1,960)^2 \\cdot 0,27 \\cdot 0,73}{(0,06)^2} \\approx 210,33 \\implies N = 211$$\nSố sản phẩm cần khảo sát thêm: $n_{\\text{thêm}} = 211 - 100 = 111$ sản phẩm.\n\n**c)** Kiểm định $H_0: \\mu = 20$ với $H_1: \\mu > 20$ ở mức ý nghĩa $\\alpha = 0,01$ ($z_{0,01} = 2,326$):\n$$Z_{qs} = \\frac{17,8 - 20}{4,8451 / \\sqrt{100}} \\approx -4,5407$$\nMiền bác bỏ $W_{0,01} = (2,326; +\\infty)$. Vì $Z_{qs} = -4,5407 \\notin W_{0,01}$ nên chưa có cơ sở bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $1\\%$, không thể cho rằng trọng lượng trung bình lớn hơn $20$ gam.\n\n**d)** Kiểm định $H_0: p = 0,20$ với $H_1: p \\ne 0,20$ ở mức ý nghĩa $\\alpha = 0,05$ ($z_{0,025} = 1,960$):\n$$Z_{qs} = \\frac{0,27 - 0,20}{\\sqrt{\\frac{0,20 \\cdot 0,80}{100}}} = \\frac{0,07}{0,04} = 1,75$$\nMiền bác bỏ $W_{0,05} = (-\\infty; -1,960) \\cup (1,960; +\\infty)$. Vì $Z_{qs} = 1,75 \\notin W_{0,05}$ nên chưa bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $5\\%$, có thể chấp nhận tỷ lệ sản phẩm loại A bằng $20\\%$.",
                                            "finalAnswer":  "a) $\\mu_{\\max} = 18,5970$ gam; b) Thêm $111$ sản phẩm; c) Không chấp nhận $\\mu > 20$ ($Z_{qs} \\approx -4,5407$); d) Chấp nhận $p = 20\\%$ ($Z_{qs} = 1,75$)",
                                            "categories":  [
                                                               "estimation",
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        }
                                    ],
                      "appendix":  null
                  },
                  {
                      "id":  "2024.2-mi2020-de1",
                      "semester":  "2024.2",
                      "courseCode":  "MI2020",
                      "title":  "Đề 1 - 20242 - MI2020",
                      "section":  "Giải đề thi cuối kỳ 2024 và 2023",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.13638",
                      "fileSlug":  "2024.2-mi2020-de1",
                      "questions":  [
                                        {
                                            "id":  "2024.2-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Xác suất biến cố",
                                                           "Xác suất có điều kiện"
                                                       ],
                                            "statement":  "Một cửa hàng sách ước lượng rằng: trong tổng số các khách hàng đến cửa hàng có $30\\%$ khách cần hỏi nhân viên bán hàng, $20\\%$ khách mua sách, $10\\%$ khách không hỏi nhân viên bán hàng và vẫn mua sách. Gặp ngẫu nhiên một khách trong nhà sách. Tính xác suất để người này:",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Không hỏi nhân viên bán hàng và cũng không mua sách;"
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Không mua sách, biết rằng người này đã hỏi nhân viên bán hàng."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $A$ là sự kiện \"Khách hàng hỏi nhân viên bán hàng\" $\\implies P(A) = 0,3$.\nGọi $B$ là sự kiện \"Khách hàng mua sách\" $\\implies P(B) = 0,2$.\nTheo đề bài, $P(\\overline{A}B) = 0,1$.\n\n**a)** Xác suất không hỏi nhân viên và không mua sách $P(\\overline{A}\\overline{B})$:\n$$P(\\overline{A}\\overline{B}) = P(\\overline{A}) - P(\\overline{A}B) = (1 - 0,3) - 0,1 = 0,6$$\n\n**b)** Xác suất không mua sách biết rằng đã hỏi nhân viên $P(\\overline{B} \\mid A)$:\n$$P(\\overline{B} \\mid A) = \\frac{P(A\\overline{B})}{P(A)} = \\frac{P(\\overline{B}) - P(\\overline{A}\\overline{B})}{P(A)} = \\frac{0,8 - 0,6}{0,3} = \\frac{2}{3}$$",
                                            "finalAnswer":  "a) $0,6$; b) $\\frac{2}{3}$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2024.2-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên rời rạc",
                                                           "Phân phối siêu bội",
                                                           "Kỳ vọng"
                                                       ],
                                            "statement":  "Để thanh toán $10$ triệu đồng tiền hàng, một khách hàng gian lận đã xếp lẫn $4$ tờ $500$ ngàn tiền giả với $16$ tờ $500$ ngàn tiền thật. Chủ cửa hàng rút ngẫu nhiên $3$ tờ tiền đi kiểm tra và giao hẹn nếu phát hiện có tiền giả thì cứ mỗi tờ tiền giả khách phải trả đền $1,5$ triệu đồng. Tính số tiền phạt trung bình mà khách phải trả.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [

                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $X$ là số tờ tiền giả có trong $3$ tờ được rút ra. Tập giá trị của $X$ là $\\{0, 1, 2, 3\\}$.\n- $P(X = 0) = \\frac{C_4^0 \\cdot C_{16}^3}{C_{20}^3} = \\frac{28}{57}$\n- $P(X = 1) = \\frac{C_4^1 \\cdot C_{16}^2}{C_{20}^3} = \\frac{8}{19}$\n- $P(X = 2) = \\frac{C_4^2 \\cdot C_{16}^1}{C_{20}^3} = \\frac{8}{95}$\n- $P(X = 3) = \\frac{C_4^3 \\cdot C_{16}^0}{C_{20}^3} = \\frac{1}{285}$\n\nBảng phân phối xác suất của $X$:\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X=k)$ | $\\frac{28}{57}$ | $\\frac{8}{19}$ | $\\frac{8}{95}$ | $\\frac{1}{285}$ |\n\nSố tờ tiền giả trung bình:\n$$E(X) = 0\\cdot\\frac{28}{57} + 1\\cdot\\frac{8}{19} + 2\\cdot\\frac{8}{95} + 3\\cdot\\frac{1}{285} = 0,6 \\text{ (tờ)}$$\nGọi $T = 1,5X$ là số tiền phạt phải trả (triệu đồng). Số tiền phạt trung bình:\n$$E(T) = E(1,5X) = 1,5 E(X) = 0,9 \\text{ (triệu đồng)}$$",
                                            "finalAnswer":  "$0,9$ triệu đồng",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2024.2-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên hai chiều rời rạc",
                                                           "Tính độc lập",
                                                           "Hiệp phương sai và tương quan"
                                                       ],
                                            "statement":  "Cho $(X, Y)$ là biến ngẫu nhiên hai chiều có bảng phân phối xác suất đồng thời như sau, trong đó $c, p_1$ và $p_2$ là các hằng số chưa biết:",
                                            "images":  [
                                                           {
                                                               "localPath":  "images/2024.2-q3.png",
                                                               "sourceUrl":  "https://onthiez.com/public/images/course/329/lesson/1764649261_image.png",
                                                               "alt":  "Bảng phân phối xác suất đồng thời của (X, Y)"
                                                           }
                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng phân phối xác suất đồng thời P(X=x, Y=y)",
                                                               "headers":  [
                                                                               "$P(X=x, Y=y)$",
                                                                               "$X=c$",
                                                                               "$X=0$",
                                                                               "$X=1$"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Xác định $p_1$ và $p_2$ sao cho $X$ và $Y$ độc lập."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Giả sử $p_1 = \\frac{1}{5}$, tìm $c$ sao cho $X$ và $Y$ không tương quan."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**a)** Tổng xác suất bằng $1$:\n$$p_1 + p_2 = 1 - \\frac{1}{4} - \\frac{1}{8} - \\frac{1}{5} - \\frac{1}{10} = \\frac{13}{40}$$\nĐể $X$ và $Y$ độc lập thì $P(X = x, Y = y) = P(X = x)\\cdot P(Y = y)$ với mọi $(x, y)$.\nTa có $P(X = c) = \\frac{1}{4} + \\frac{1}{5} = \\frac{9}{20}$ và $P(Y = 0) = \\frac{1}{4} + \\frac{1}{8} + p_1 = \\frac{3}{8} + p_1$.\nTừ $P(X = c, Y = 0) = P(X = c)\\cdot P(Y = 0)$:\n$$\\frac{9}{20}\\left(\\frac{3}{8} + p_1\\right) = \\frac{1}{4} \\implies p_1 = \\frac{13}{72} \\implies p_2 = \\frac{13}{40} - \\frac{13}{72} = \\frac{13}{90}$$\n\n**b)** Với $p_1 = \\frac{1}{5} \\implies p_2 = \\frac{13}{40} - \\frac{1}{5} = \\frac{1}{8}$.\nĐiều kiện $X$ và $Y$ không tương quan là $\\mathrm{Cov}(X, Y) = 0 \\iff E(XY) = E(X)E(Y)$.\n- $E(Y) = 1 \\cdot \\left(\\frac{1}{5} + \\frac{1}{8} + \\frac{1}{10}\\right) = \\frac{17}{40}$\n- $E(X) = c\\left(\\frac{1}{4} + \\frac{1}{5}\\right) + 0 + 1\\left(\\frac{1}{8} + \\frac{1}{10}\\right) = \\frac{18c + 9}{40}$\n- $E(XY) = c\\cdot 1\\cdot \\frac{1}{5} + 1\\cdot 1\\cdot \\frac{1}{10} = \\frac{8c + 4}{40}$\n\nGiải phương trình:\n$$\\frac{8c + 4}{40} = \\frac{18c + 9}{40} \\cdot \\frac{17}{40} \\implies c = -0,5$$",
                                            "finalAnswer":  "a) $p_1 = \\frac{13}{72},\\; p_2 = \\frac{13}{90}$; b) $c = -0,5$",
                                            "categories":  [
                                                               "rv2d"
                                                           ],
                                            "primaryCategory":  "rv2d"
                                        },
                                        {
                                            "id":  "2024.2-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Khoảng tin cậy một phía cho tỷ lệ"
                                                       ],
                                            "statement":  "Để ước lượng trọng lượng trung bình của một loại sản phẩm, người ta cân thử $36$ sản phẩm loại này và thu được bảng số liệu:",
                                            "images":  [

                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng trọng lượng 36 sản phẩm",
                                                               "headers":  [
                                                                               "Trọng lượng (kg)",
                                                                               "2,0",
                                                                               "2,1",
                                                                               "2,2",
                                                                               "2,3",
                                                                               "2,4"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Xác định khoảng tin cậy đối xứng cho trọng lượng trung bình của loại sản phẩm nói trên với độ tin cậy $95\\%$."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Sản phẩm có trọng lượng không quá $2,1$ kg được đánh giá là loại B. Xác định tỷ lệ sản phẩm loại B tối đa với độ tin cậy $95\\%$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**a)** Với kích thước mẫu $n = 36 > 30$:\n- Trung bình mẫu: $\\overline{x} \\approx 2,180556$ kg.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s \\approx 0,126083$ kg.\n- Độ tin cậy $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$.\nKhoảng tin cậy đối xứng $95\\%$ cho trọng lượng trung bình $\\mu$:\n$$\\left(\\overline{x} - z_{0,025}\\frac{s}{\\sqrt{n}};\\; \\overline{x} + z_{0,025}\\frac{s}{\\sqrt{n}}\\right) \\approx (2,139369;\\; 2,221743) \\text{ kg}$$\n\n**b)** Số sản phẩm loại B (trọng lượng $\\le 2,1$ kg): $m = 6 + 10 = 16 \\implies f = \\frac{16}{36} = \\frac{4}{9}$.\nVới độ tin cậy $95\\%$ ($\\alpha = 0,05 \\implies z_{0,05} = 1,645$), ước lượng tối đa cho tỷ lệ $p$:\n$$p_{\\max} = f + z_{0,05}\\sqrt{\\frac{f(1 - f)}{n}} \\approx 0,580679$$\nKhoảng ước lượng một phía cho tỷ lệ sản phẩm loại B: $(0;\\; 0,580679)$.",
                                            "finalAnswer":  "a) $(2,139369;\\; 2,221743)$ kg; b) Tối đa $0,580679$ (khoảng $(0;\\; 0,580679)$)",
                                            "categories":  [
                                                               "estimation"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        },
                                        {
                                            "id":  "2024.2-q5",
                                            "number":  5,
                                            "label":  "Câu 5",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Kiểm định giả thuyết kỳ vọng"
                                                       ],
                                            "statement":  "Với số liệu ở Câu 4 và với mức ý nghĩa $1\\%$, liệu có thể khẳng định rằng trọng lượng trung bình của loại sản phẩm đó lớn hơn $2,1$ kg hay không?",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [

                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Đặt giả thuyết:\n- $H_0: \\mu = 2,1$ (Trọng lượng trung bình bằng $2,1$ kg)\n- $H_1: \\mu > 2,1$ (Trọng lượng trung bình lớn hơn $2,1$ kg, kiểm định phía phải)\n\nVì $n = 36 > 30$ và chưa biết phương sai tổng thể, dùng tiêu chuẩn kiểm định:\n$$U = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n}$$\nGiá trị quan sát với $\\overline{x} = 2,180556,\\; s = 0,126083,\\; n = 36$:\n$$U_{qs} = \\frac{2,180556 - 2,1}{0,126083} \\cdot 6 \\approx 3,8335$$\nVới $\\alpha = 0,01$, giá trị tới hạn $z_{0,01} = 2,326 \\implies$ miền bác bỏ $W_\\alpha = (2,326; +\\infty)$.\nVì $U_{qs} \\approx 3,8335 > 2,326$ nên $U_{qs} \\in W_\\alpha$.\nBác bỏ $H_0$, chấp nhận $H_1$: Với mức ý nghĩa $1\\%$, có thể khẳng định trọng lượng trung bình của sản phẩm lớn hơn $2,1$ kg.",
                                            "finalAnswer":  "Có thể khẳng định ($U_{qs} \\approx 3,8335 > 2,326$, bác bỏ $H_0$)",
                                            "categories":  [
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "testing"
                                        }
                                    ],
                      "appendix":  {
                                       "title":  "Phụ lục: Bảng các giá trị tới hạn",
                                       "tables":  [
                                                      {
                                                          "caption":  "Giá trị tới hạn phân phối chuẩn tắc",
                                                          "headers":  [
                                                                          "$\\alpha$",
                                                                          "0,1",
                                                                          "0,05",
                                                                          "0,025",
                                                                          "0,01",
                                                                          "0,005",
                                                                          "0,001"
                                                                      ],
                                                          "rows":  [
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
                                                          "caption":  "Giá trị tới hạn phân phối Student",
                                                          "headers":  [
                                                                          "$k \\backslash \\alpha$",
                                                                          "0,05",
                                                                          "0,01",
                                                                          "0,005"
                                                                      ],
                                                          "rows":  [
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
                      "id":  "2024.2-mi2021-de2",
                      "semester":  "2024.2",
                      "courseCode":  "MI2021",
                      "title":  "Đề 2 - 20242 - MI2021",
                      "section":  "Giải đề thi cuối kỳ 2024 và 2023",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.13639",
                      "fileSlug":  "2024.2-mi2021-de2",
                      "questions":  [
                                        {
                                            "id":  "2024.2-de2-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  3.0,
                                            "topics":  [
                                                           "Phân phối nhị thức",
                                                           "Xác suất có điều kiện",
                                                           "Tìm kích thước mẫu"
                                                       ],
                                            "statement":  "Một vùng dân cư có tỉ lệ người bị mắc bệnh sốt virus là $6\\%$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tính xác suất để trong $15$ người ngẫu nhiên được kiểm tra có ít nhất một người bị mắc bệnh sốt virus."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Biết rằng trong $15$ người ngẫu nhiên được kiểm tra có ít nhất hai người bị mắc bệnh sốt virus, tính xác suất người thứ nhất bị mắc bệnh sốt virus."
                                                          },
                                                          {
                                                              "label":  "c",
                                                              "text":  "Cần chọn ra ít nhất bao nhiêu người kiểm tra để xác suất trong số họ có ít nhất một người bị mắc bệnh sốt virus không nhỏ hơn $98\\%$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Tỷ lệ người mắc bệnh là $p = 0,06 \\implies q = 1 - p = 0,94$.\nGọi $X$ là số người mắc bệnh trong $15$ người được kiểm tra, ta có $X \\sim B(15;\\; 0,06)$ với $P(X = k) = C_{15}^k p^k q^{15-k}$.\n\n**a)** Xác suất có ít nhất một người mắc bệnh:\n$$P(X = 0) = C_{15}^0 (0,06)^0 (0,94)^{15} \\approx 0,3953$$\n$$P(X \\ge 1) = 1 - P(X = 0) = 1 - 0,3953 = 0,6047$$\n\n**b)** Gọi $B$ là biến cố \"$X \\ge 2$\" và $A_1$ là biến cố \"người thứ nhất mắc bệnh\". Cần tính $P(A_1 \\mid B) = \\frac{P(A_1 B)}{P(B)}$:\n- Tính $P(B)$:\n  $$P(X = 1) = C_{15}^1 (0,06)^1 (0,94)^{14} \\approx 0,3785$$\n  $$P(B) = P(X \\ge 2) = 1 - [P(X = 0) + P(X = 1)] = 1 - (0,3953 + 0,3785) = 0,2262$$\n- Tính $P(A_1 B)$: Biến cố $A_1 B$ xảy ra khi người thứ nhất mắc bệnh và trong $14$ người còn lại có ít nhất $1$ người mắc bệnh. Gọi $Y \\sim B(14;\\; 0,06)$ là số người mắc bệnh trong $14$ người còn lại:\n  $$P(Y \\ge 1) = 1 - 0,94^{14} \\approx 1 - 0,4205 = 0,5795$$\n  $$P(A_1 B) = P(A_1) \\cdot P(Y \\ge 1) = 0,06 \\times 0,5795 = 0,03477$$\n- Suy ra:\n  $$P(A_1 \\mid B) = \\frac{0,03477}{0,2262} \\approx 0,1537$$\n\n**c)** Gọi $n$ là số người cần chọn. Xác suất có ít nhất một người mắc bệnh là $1 - 0,94^n$. Ta cần:\n$$1 - 0,94^n \\ge 0,98 \\iff 0,94^n \\le 0,02 \\iff n \\ge \\frac{\\ln(0,02)}{\\ln(0,94)} \\approx 63,22$$\nVì $n$ là số nguyên nên chọn $n_{\\min} = 64$ người.",
                                            "finalAnswer":  "a) $0,6047$; b) $\\approx 0,1537$; c) Ít nhất $64$ người",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2024.2-de2-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Phân phối siêu bội",
                                                           "Biến ngẫu nhiên rời rạc",
                                                           "Kỳ vọng"
                                                       ],
                                            "statement":  "Lô hàng I có $20$ sản phẩm trong đó có $18$ sản phẩm loại A, lô hàng II có $24$ sản phẩm trong đó có $20$ sản phẩm loại A. Lấy ngẫu nhiên từ mỗi lô $2$ sản phẩm.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tính xác suất để số sản phẩm loại A lấy từ lô I ít hơn số sản phẩm loại A lấy từ lô II."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Gọi $X$ là số sản phẩm loại A có trong $4$ sản phẩm được lấy ra. Tìm kỳ vọng của $X$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $X_1, X_2$ lần lượt là số sản phẩm loại A lấy từ Lô I và Lô II ($X_1, X_2 \\in \\{0, 1, 2\\}$, độc lập).\n\n**a)** Tính phân phối siêu bội cho từng lô:\n- Lô I ($N = 20, M = 18, n = 2$):\n  $$P(X_1 = 0) = \\frac{C_{18}^0 C_2^2}{C_{20}^2} = \\frac{1}{190}, \\quad P(X_1 = 1) = \\frac{C_{18}^1 C_2^1}{C_{20}^2} = \\frac{36}{190}, \\quad P(X_1 = 2) = \\frac{C_{18}^2 C_2^0}{C_{20}^2} = \\frac{153}{190}$$\n- Lô II ($N = 24, M = 20, n = 2$):\n  $$P(X_2 = 0) = \\frac{C_{20}^0 C_4^2}{C_{24}^2} = \\frac{6}{276}, \\quad P(X_2 = 1) = \\frac{C_{20}^1 C_4^1}{C_{24}^2} = \\frac{80}{276}, \\quad P(X_2 = 2) = \\frac{C_{20}^2 C_4^0}{C_{24}^2} = \\frac{190}{276}$$\nXác suất để $X_1 < X_2$:\n$$P(X_1 < X_2) = P(X_1 = 0)P(X_2 = 1) + P(X_1 = 0)P(X_2 = 2) + P(X_1 = 1)P(X_2 = 2)$$\n$$= \\frac{1}{190}\\cdot\\frac{80}{276} + \\frac{1}{190}\\cdot\\frac{190}{276} + \\frac{36}{190}\\cdot\\frac{190}{276} = \\frac{237}{1748} \\approx 0,1356$$\n\n**b)** Ta có $X = X_1 + X_2$. Áp dụng công thức kỳ vọng phân phối siêu bội $E = n\\frac{M}{N}$:\n- $E(X_1) = 2 \\cdot \\frac{18}{20} = 1,8 = \\frac{9}{5}$\n- $E(X_2) = 2 \\cdot \\frac{20}{24} = \\frac{5}{3}$\nSuy ra:\n$$E(X) = E(X_1) + E(X_2) = \\frac{9}{5} + \\frac{5}{3} = \\frac{52}{15} \\approx 3,4667 \\text{ (sản phẩm)}$$",
                                            "finalAnswer":  "a) $\\frac{237}{1748} \\approx 0,1356$; b) $E(X) = \\frac{52}{15}$ sản phẩm",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2024.2-de2-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  3.0,
                                            "topics":  [
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Khoảng tin cậy một phía cho tỷ lệ"
                                                       ],
                                            "statement":  "Cân thử một số quả trứng vịt trong một trại chăn nuôi ta có kết quả sau:",
                                            "images":  [

                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng trọng lượng trứng vịt (n = 100)",
                                                               "headers":  [
                                                                               "Trọng lượng (gam)",
                                                                               "60",
                                                                               "65",
                                                                               "70",
                                                                               "75",
                                                                               "80",
                                                                               "85"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Xác định khoảng tin cậy đối xứng với độ tin cậy $95\\%$ cho trọng lượng trung bình của trứng vịt trong trại chăn nuôi đó."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Trứng vịt từ $80$ gam trở lên là trứng vịt cỡ lớn. Hãy xác định tỷ lệ trứng vịt cỡ lớn tối thiểu của trại chăn nuôi trên với độ tin cậy $95\\%$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Xử lý mẫu số liệu:\n- Kích thước mẫu: $n = 4 + 16 + 25 + 30 + 15 + 10 = 100$ ($n > 30$).\n- Trung bình mẫu: $\\overline{x} = \\frac{7330}{100} = 73,3$ gam.\n- Độ lệch chuẩn mẫu hiệu chỉnh: $s = \\sqrt{\\frac{4211}{99}} \\approx 6,521913$ gam.\n\n**a)** Khoảng tin cậy đối xứng $95\\%$ cho trọng lượng trung bình $\\mu$:\nĐộ tin cậy $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$.\nĐộ chính xác:\n$$\\varepsilon = z_{0,025}\\frac{s}{\\sqrt{n}} = 1,96 \\cdot \\frac{6,521913}{10} \\approx 1,278295$$\nKhoảng tin cậy $95\\%$ là:\n$$(\\overline{x} - \\varepsilon;\\; \\overline{x} + \\varepsilon) = (72,021705;\\; 74,578295) \\text{ gam}$$\n\n**b)** Tỷ lệ trứng vịt cỡ lớn ($\\ge 80$ gam) tối thiểu với độ tin cậy $95\\%$:\n- Số trứng cỡ lớn: $m = 15 + 10 = 25 \\implies f = \\frac{25}{100} = 0,25$.\n- Với $\\gamma = 0,95 \\implies \\alpha = 0,05 \\implies z_{0,05} = 1,645$, cận dưới của tỷ lệ $p$ là:\n  $$p_{\\min} = f - z_{0,05}\\sqrt{\\frac{f(1 - f)}{n}} = 0,25 - 1,645\\sqrt{\\frac{0,25 \\cdot 0,75}{100}} \\approx 0,178770$$\nKhoảng ước lượng một phía: $(0,178770;\\; 1)$ (tối thiểu khoảng $17,88\\%$).",
                                            "finalAnswer":  "a) $(72,021705;\\; 74,578295)$ gam; b) Tối thiểu $0,178770$ (khoảng $(0,178770;\\; 1)$)",
                                            "categories":  [
                                                               "estimation"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        },
                                        {
                                            "id":  "2024.2-de2-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Kiểm định giả thuyết kỳ vọng"
                                                       ],
                                            "statement":  "Với số liệu ở Câu 3 và với mức ý nghĩa $1\\%$, liệu có thể khẳng định rằng trọng lượng trung bình của trứng vịt trong trại chăn nuôi đó nhỏ hơn $75$ gam hay không?",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [

                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Đặt giả thuyết:\n- $H_0: \\mu = 75$ (gam)\n- $H_1: \\mu < 75$ (kiểm định phía trái)\n\nVì $n = 100 > 30$ và chưa biết phương sai tổng thể, dùng tiêu chuẩn kiểm định:\n$$U = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n}$$\nGiá trị quan sát với $\\overline{x} = 73,3,\\; s = 6,521913,\\; n = 100$:\n$$U_{qs} = \\frac{(73,3 - 75)\\cdot 10}{6,521913} \\approx -2,6066$$\nVới $\\alpha = 0,01$, giá trị tới hạn $z_{0,01} = 2,326 \\implies$ miền bác bỏ phía trái $W_{0,01} = (-\\infty;\\; -2,326)$.\nVì $U_{qs} \\approx -2,6066 < -2,326$ nên $U_{qs} \\in W_{0,01}$: Bác bỏ $H_0$, chấp nhận $H_1$.\nKết luận: Với mức ý nghĩa $1\\%$, có đủ cơ sở khẳng định trọng lượng trung bình của trứng vịt nhỏ hơn $75$ gam.",
                                            "finalAnswer":  "Có thể khẳng định ($U_{qs} \\approx -2,6066 < -2,326$, bác bỏ $H_0$)",
                                            "categories":  [
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "testing"
                                        }
                                    ],
                      "appendix":  {
                                       "title":  "Phụ lục: Bảng các giá trị tới hạn",
                                       "tables":  [
                                                      {
                                                          "caption":  "Giá trị tới hạn phân phối chuẩn tắc",
                                                          "headers":  [
                                                                          "$\\alpha$",
                                                                          "0,1",
                                                                          "0,05",
                                                                          "0,025",
                                                                          "0,01",
                                                                          "0,005",
                                                                          "0,001"
                                                                      ],
                                                          "rows":  [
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
                                                          "caption":  "Giá trị tới hạn phân phối Student",
                                                          "headers":  [
                                                                          "$k \\backslash \\alpha$",
                                                                          "0,05",
                                                                          "0,01",
                                                                          "0,005"
                                                                      ],
                                                          "rows":  [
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
                      "id":  "2024.1-mi2020-de3",
                      "semester":  "2024.1",
                      "courseCode":  "MI2020",
                      "title":  "Đề 3 - 20241 - MI2020",
                      "section":  "Giải đề thi cuối kỳ 2024 và 2023",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.13640",
                      "fileSlug":  "2024.1-mi2020-de3",
                      "questions":  [
                                        {
                                            "id":  "2024.1-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Xác suất biến cố",
                                                           "Biến cố xung khắc"
                                                       ],
                                            "statement":  "Cho $A$ và $B$ là hai sự kiện trong cùng một phép thử thỏa mãn $P(A) = 0,4;\\; P(B) = 0,5$ và $P(\\overline{A}B) = 0,3$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "$A$ và $B$ có xung khắc không? Tại sao?"
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $P(A + B)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Xét tính xung khắc của $A$ và $B$:\nTa có $P(B) = P(AB) + P(\\overline{A}B) \\implies P(AB) = P(B) - P(\\overline{A}B) = 0,5 - 0,3 = 0,2$.\nHai sự kiện $A$ và $B$ xung khắc khi và chỉ khi $P(AB) = 0$. Vì $P(AB) = 0,2 \\ne 0$ nên $A$ và $B$ không xung khắc.\n\n**(2)** Tính $P(A + B)$:\n$$P(A + B) = P(A) + P(B) - P(AB) = 0,4 + 0,5 - 0,2 = 0,7$$",
                                            "finalAnswer":  "(1) Không xung khắc ($P(AB) = 0,2 \\ne 0$); (2) $P(A+B) = 0,7$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2024.1-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên liên tục",
                                                           "Hàm của biến ngẫu nhiên",
                                                           "Kỳ vọng"
                                                       ],
                                            "statement":  "Hàm mật độ xác suất của biến ngẫu nhiên $X$ là:\n$$f(x) = \\begin{cases} \\frac{2x}{15} & \\text{nếu } x \\in [1, 4] \\\\ 0 & \\text{nếu } x \\notin [1, 4] \\end{cases}$$\nĐặt $Y = [X]$, trong đó $[x]$ là số nguyên lớn nhất không vượt quá $x$. Giả sử $Z = 2Y + 1$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Tìm phân phối xác suất của $Z$."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $E(Z)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Vì $X \\in [1, 4]$, phần nguyên $Y = [X]$ nhận các giá trị $\\{1, 2, 3, 4\\}$:\n- $1 \\le X < 2 \\implies Y = 1 \\implies Z = 3$\n- $2 \\le X < 3 \\implies Y = 2 \\implies Z = 5$\n- $3 \\le X < 4 \\implies Y = 3 \\implies Z = 7$\n- $X = 4 \\implies Y = 4 \\implies Z = 9$\n\nTính xác suất tại từng giá trị của $Z$:\n- $P(Z = 3) = P(1 \\le X < 2) = \\int_1^2 \\frac{2x}{15}\\,dx = \\frac{3}{15} = \\frac{1}{5}$\n- $P(Z = 5) = P(2 \\le X < 3) = \\int_2^3 \\frac{2x}{15}\\,dx = \\frac{5}{15} = \\frac{1}{3}$\n- $P(Z = 7) = P(3 \\le X < 4) = \\int_3^4 \\frac{2x}{15}\\,dx = \\frac{7}{15}$\n- $P(Z = 9) = P(X = 4) = 0$ (vì $X$ là biến ngẫu nhiên liên tục).\n\nBảng phân phối xác suất của $Z$:\n\n| $Z$ | $3$ | $5$ | $7$ | $9$ |\n| --- | --- | --- | --- | --- |\n| $P(Z=z)$ | $\\frac{3}{15}$ | $\\frac{1}{3}$ | $\\frac{7}{15}$ | $0$ |\n\n**(2)** Kỳ vọng của $Z$:\n$$E(Z) = 3\\cdot\\frac{3}{15} + 5\\cdot\\frac{5}{15} + 7\\cdot\\frac{7}{15} + 9\\cdot 0 = \\frac{9 + 25 + 49}{15} = \\frac{83}{15}$$",
                                            "finalAnswer":  "(1) $Z \\in \\{3, 5, 7, 9\\}$ với $P = \\{\\frac{3}{15}, \\frac{1}{3}, \\frac{7}{15}, 0\\}$; (2) $E(Z) = \\frac{83}{15}$",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2024.1-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên hai chiều liên tục",
                                                           "Phân phối đều trên miền"
                                                       ],
                                            "statement":  "Người ta sử dụng 2 phương pháp đo độ nhẵn bề mặt để đánh giá chất lượng giấy, các phép đo được ghi lại dưới dạng độ lệch so với độ nhẵn bề mặt theo đơn vị được mã hóa. Phân phối xác suất đồng thời của 2 phép đo $U$ và $V$ là phân phối đều trên miền $D = \\{0 < u < 4,\\; v > 0,\\; u - 1 < v < u + 1\\}$, nghĩa là $f_{U,V}(u, v) = c$ với $(u, v) \\in D$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Tìm hằng số $c$ sao cho $f_{U,V}(u, v)$ là hàm mật độ xác suất đồng thời của 2 phép đo."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $P(U < 0,5;\\; V < 0,5)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Điều kiện chuẩn hóa $\\iint_D c\\,du\\,dv = 1$. Chia miền $D$ theo $u$:\n- Khi $0 < u < 1$: $0 < v < u + 1$\n- Khi $1 < u < 4$: $u - 1 < v < u + 1$\n\n$$\\int_0^1 \\left(\\int_0^{u+1} c\\,dv\\right)du + \\int_1^4 \\left(\\int_{u-1}^{u+1} c\\,dv\\right)du = c\\left(\\frac{3}{2} + 6\\right) = \\frac{15}{2}c = 1 \\implies c = \\frac{2}{15}$$\n\n**(2)** Xét miền $D' = \\{0 < u < 0,5;\\; 0 < v < 0,5\\}$. Mọi điểm trong $D'$ đều thỏa $v > 0$ và $u - 1 < 0 < v < 0,5 < 1 < u + 1$, nên $D' \\subset D$.\nDo đó:\n$$P(U < 0,5;\\; V < 0,5) = \\int_0^{0,5} \\int_0^{0,5} \\frac{2}{15}\\,dv\\,du = \\frac{2}{15} \\cdot 0,5 \\cdot 0,5 = \\frac{1}{30}$$",
                                            "finalAnswer":  "(1) $c = \\frac{2}{15}$; (2) $P(U < 0,5; V < 0,5) = \\frac{1}{30}$",
                                            "categories":  [
                                                               "rv2d"
                                                           ],
                                            "primaryCategory":  "rv2d"
                                        },
                                        {
                                            "id":  "2024.1-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Ước lượng không chệch và hiệu quả",
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Kích thước mẫu tối thiểu"
                                                       ],
                                            "statement":  "Bài toán gồm 2 ý độc lập về lý thuyết ước lượng điểm và ước lượng khoảng:",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Giả sử $(X_1, X_2, \\dots, X_9)$ là một mẫu ngẫu nhiên được lập từ một tổng thể có kỳ vọng $\\mu$ và phương sai $\\sigma^2$. Xét các ước lượng $\\theta_1 = \\frac{X_1 + X_2 + \\dots + X_9}{9}$ và $\\theta_2 = \\frac{3X_1 - X_5 + X_9}{3}$.\n(a) $\\theta_1$ và $\\theta_2$ có phải là các ước lượng không chệch cho $\\mu$ không, tại sao?\n(b) Ước lượng nào tốt hơn và tốt hơn theo nghĩa nào?"
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Giả sử tuổi thọ (đơn vị: giờ) của loại bóng đèn 75 watt có phân phối chuẩn với độ lệch chuẩn là $25$ giờ. Một mẫu ngẫu nhiên gồm $20$ bóng đèn có tuổi thọ trung bình là $1014$ giờ.\n(a) Xây dựng khoảng tin cậy đối xứng $95\\%$ cho tuổi thọ trung bình của loại bóng đèn nói trên.\n(b) Nếu muốn chiều rộng của khoảng tin cậy ở (a) không lớn hơn $6$ giờ thì nên sử dụng kích thước mẫu là bao nhiêu?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1) So sánh hai ước lượng $\\theta_1$ và $\\theta_2$**\nCác $X_i$ độc lập, cùng phân phối với $E(X_i) = \\mu$ và $V(X_i) = \\sigma^2$ ($i = 1, \\dots, 9$).\n- **(a)** Tính kỳ vọng:\n  $$E(\\theta_1) = \\frac{1}{9}\\sum_{i=1}^9 E(X_i) = \\frac{9\\mu}{9} = \\mu$$\n  $$E(\\theta_2) = \\frac{3}{3}E(X_1) - \\frac{1}{3}E(X_5) + \\frac{1}{3}E(X_9) = \\mu - \\frac{\\mu}{3} + \\frac{\\mu}{3} = \\mu$$\n  Do đó cả $\\theta_1$ và $\\theta_2$ đều là các ước lượng không chệch của $\\mu$.\n- **(b)** So sánh độ hiệu quả thông qua phương sai:\n  $$V(\\theta_1) = \\frac{\\sigma^2}{9}$$\n  $$V(\\theta_2) = \\frac{1}{9}\\left[3^2 V(X_1) + (-1)^2 V(X_5) + 1^2 V(X_9)\\right] = \\frac{11\\sigma^2}{9}$$\n  Vì $V(\\theta_1) < V(\\theta_2)$ nên $\\theta_1$ tốt hơn $\\theta_2$ (hiệu quả hơn).\n\n**(2) Ước lượng tuổi thọ bóng đèn**\nTa có $X \\sim N(\\mu, \\sigma^2)$ với $\\sigma = 25$, $n = 20$, $\\overline{x} = 1014$.\n- **(a)** Độ tin cậy $95\\% \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$. Độ chính xác:\n  $$\\varepsilon = z_{0,025}\\frac{\\sigma}{\\sqrt{n}} = 1,96 \\cdot \\frac{25}{\\sqrt{20}} \\approx 10,9568$$\n  Khoảng tin cậy $95\\%$: $(1014 - 10,9568;\\; 1014 + 10,9568) = (1003,0432;\\; 1024,9568)$ giờ.\n- **(b)** Chiều rộng $L = 2\\varepsilon \\le 6 \\iff \\varepsilon \\le 3$:\n  $$1,96 \\cdot \\frac{25}{\\sqrt{n}} \\le 3 \\implies n \\ge \\left(\\frac{1,96 \\cdot 25}{3}\\right)^2 \\approx 266,77$$\n  Vậy cần sử dụng kích thước mẫu ít nhất là $n = 267$ bóng đèn.",
                                            "finalAnswer":  "(1) Cả hai không chệch, $\\theta_1$ hiệu quả hơn; (2a) $(1003,0432;\\; 1024,9568)$ giờ; (2b) $n \\ge 267$",
                                            "categories":  [
                                                               "estimation"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        },
                                        {
                                            "id":  "2024.1-q5",
                                            "number":  5,
                                            "label":  "Câu 5",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Kiểm định tỷ lệ một mẫu",
                                                           "Kiểm định so sánh hai kỳ vọng (Student)"
                                                       ],
                                            "statement":  "Bài toán gồm 2 ý độc lập về kiểm định giả thuyết thống kê:",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Trong một mẫu ngẫu nhiên gồm $85$ trục khuỷu ô tô, có $10$ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật. Dữ liệu này có đưa ra bằng chứng mạnh mẽ rằng tỷ lệ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật vượt quá $0,10$ không? Nêu và kiểm tra các giả thuyết thích hợp, sử dụng mức ý nghĩa $\\alpha = 0,05$."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Đường kính của các thanh thép được sản xuất bằng hai máy tự động được giả thiết là có phân phối chuẩn có cùng phương sai. Chọn hai mẫu ngẫu nhiên kích thước $n_1 = 13$ và $n_2 = 16$ có các giá trị trung bình mẫu và phương sai mẫu lần lượt là $\\overline{x}_1 = 8,73,\\; s_1^2 = 0,3567,\\; \\overline{x}_2 = 8,68,\\; s_2^2 = 0,3765$. Có bằng chứng hỗ trợ cho tuyên bố rằng hai máy sản xuất ra các thanh thép có đường kính trung bình khác nhau không với mức ý nghĩa $\\alpha = 0,05$?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Kiểm định tỷ lệ trục khuỷu không đạt chuẩn:\nTần suất mẫu $f = \\frac{10}{85}$. Giả thuyết $H_0: p = 0,10$ và đối thuyết $H_1: p > 0,10$.\nGiá trị tiêu chuẩn kiểm định:\n$$U_{qs} = \\frac{(f - p_0)\\sqrt{n}}{\\sqrt{p_0(1 - p_0)}} = \\frac{\\left(\\frac{10}{85} - 0,10\\right)\\sqrt{85}}{\\sqrt{0,10 \\cdot 0,90}} \\approx 0,5423$$\nVới $\\alpha = 0,05$, miền bác bỏ phía phải $W_\\alpha = (1,645; +\\infty)$.\nVì $U_{qs} \\approx 0,5423 < 1,645$ nên $U_{qs} \\notin W_\\alpha$: Chưa đủ cơ sở bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $5\\%$, chưa có bằng chứng khẳng định tỷ lệ không đạt vượt quá $0,10$.\n\n**(2)** So sánh hai đường kính trung bình (hai tổng thể chuẩn, cùng phương sai $\\sigma_1^2 = \\sigma_2^2$):\nGiả thuyết $H_0: \\mu_1 = \\mu_2$, đối thuyết $H_1: \\mu_1 \\ne \\mu_2$ (kiểm định hai phía).\nPhương sai gộp:\n$$S_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \\frac{12 \\cdot 0,3567 + 15 \\cdot 0,3765}{27} \\approx 0,3677 \\implies S_p \\approx 0,6064$$\nTiêu chuẩn kiểm định Student với bậc tự do $k = 13 + 16 - 2 = 27$:\n$$T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} = \\frac{8,73 - 8,68}{0,6064\\sqrt{\\frac{1}{13} + \\frac{1}{16}}} \\approx 0,22$$\nVới $\\alpha = 0,05 \\implies \\alpha/2 = 0,025$, tra bảng $t_{0,025}(27) = 2,052$.\nMiền bác bỏ $W_\\alpha = (-\\infty; -2,052) \\cup (2,052; +\\infty)$.\nVì $|T_{qs}| = 0,22 < 2,052$ nên chưa có cơ sở bác bỏ $H_0$: Chưa có bằng chứng cho thấy hai máy sản xuất thanh thép có đường kính trung bình khác nhau.",
                                            "finalAnswer":  "(1) Chưa đủ bằng chứng ($U_{qs} \\approx 0,5423 < 1,645$); (2) Chưa đủ bằng chứng ($|T_{qs}| \\approx 0,22 < 2,052$)",
                                            "categories":  [
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "testing"
                                        }
                                    ],
                      "appendix":  null
                  },
                  {
                      "id":  "2024.1-mi2020-de4",
                      "semester":  "2024.1",
                      "courseCode":  "MI2020",
                      "title":  "Đề 4 - 20241 - MI2020",
                      "section":  "Giải đề thi cuối kỳ 2024 và 2023",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.13641",
                      "fileSlug":  "2024.1-mi2020-de4",
                      "questions":  [
                                        {
                                            "id":  "2024.1-de4-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Xác suất biến cố",
                                                           "Biến cố xung khắc"
                                                       ],
                                            "statement":  "Cho $A$ và $B$ là hai sự kiện trong cùng một phép thử thỏa mãn $P(A) = 0,5;\\; P(B) = 0,4$ và $P(\\overline{A}B) = 0,3$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "$A$ và $B$ có xung khắc không? Tại sao?"
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $P(A + B)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Xét tính xung khắc của $A$ và $B$:\nTa có $P(B) = P(AB) + P(\\overline{A}B) \\implies P(AB) = P(B) - P(\\overline{A}B) = 0,4 - 0,3 = 0,1$.\nHai sự kiện $A$ và $B$ xung khắc khi và chỉ khi $P(AB) = 0$. Vì $P(AB) = 0,1 \\ne 0$ nên $A$ và $B$ không xung khắc.\n\n**(2)** Tính $P(A + B)$:\n$$P(A + B) = P(A) + P(B) - P(AB) = 0,5 + 0,4 - 0,1 = 0,8$$",
                                            "finalAnswer":  "(1) Không xung khắc ($P(AB) = 0,1 \\ne 0$); (2) $P(A + B) = 0,8$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2024.1-de4-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên liên tục",
                                                           "Hàm của biến ngẫu nhiên",
                                                           "Kỳ vọng"
                                                       ],
                                            "statement":  "Hàm mật độ xác suất của biến ngẫu nhiên $X$ là:\n$$f(x) = \\begin{cases} \\frac{2x}{15} & \\text{nếu } x \\in [1, 4], \\\\ 0 & \\text{nếu } x \\notin [1, 4]. \\end{cases}$$\nĐặt $Y = [X]$, trong đó $[x]$ là số nguyên lớn nhất không vượt quá $x$. Giả sử $Z = 3Y - 1$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Tìm phân phối xác suất của $Z$."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $E(Z)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Vì $X \\in [1, 4]$, phần nguyên $Y = [X]$ nhận các giá trị $\\{1, 2, 3, 4\\}$, suy ra $Z = 3Y - 1$ nhận các giá trị $\\{2, 5, 8, 11\\}$:\n- $1 \\le X < 2 \\implies Y = 1 \\implies Z = 2$: $P(Z = 2) = \\int_1^2 \\frac{2x}{15}\\,dx = \\frac{3}{15} = \\frac{1}{5}$\n- $2 \\le X < 3 \\implies Y = 2 \\implies Z = 5$: $P(Z = 5) = \\int_2^3 \\frac{2x}{15}\\,dx = \\frac{5}{15} = \\frac{1}{3}$\n- $3 \\le X < 4 \\implies Y = 3 \\implies Z = 8$: $P(Z = 8) = \\int_3^4 \\frac{2x}{15}\\,dx = \\frac{7}{15}$\n- $X = 4 \\implies Y = 4 \\implies Z = 11$: $P(Z = 11) = P(X = 4) = 0$ (vì $X$ liên tục).\n\nBảng phân phối xác suất của $Z$:\n\n| $Z$ | $2$ | $5$ | $8$ | $11$ |\n| --- | --- | --- | --- | --- |\n| $P(Z=z)$ | $\\frac{3}{15}$ | $\\frac{1}{3}$ | $\\frac{7}{15}$ | $0$ |\n\n**(2)** Kỳ vọng của $Z$:\n$$E(Z) = 2\\cdot\\frac{3}{15} + 5\\cdot\\frac{5}{15} + 8\\cdot\\frac{7}{15} + 11\\cdot 0 = \\frac{6 + 25 + 56}{15} = \\frac{87}{15} = \\frac{29}{5}$$",
                                            "finalAnswer":  "(1) $Z \\in \\{2, 5, 8, 11\\}$ với $P = \\{\\frac{3}{15}, \\frac{1}{3}, \\frac{7}{15}, 0\\}$; (2) $E(Z) = \\frac{29}{5}$",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2024.1-de4-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Biến ngẫu nhiên hai chiều liên tục",
                                                           "Phân phối đều trên miền"
                                                       ],
                                            "statement":  "Người ta sử dụng 2 phương pháp đo độ nhẵn bề mặt để đánh giá chất lượng giấy, các phép đo được ghi lại dưới dạng độ lệch so với độ nhẵn bề mặt theo đơn vị được mã hóa. Phân phối xác suất đồng thời của 2 phép đo $U$ và $V$ là phân phối đều trên miền $D = \\{0 < u < 3,\\; v > 0,\\; u - 1 < v < u + 1\\}$, nghĩa là $f_{U,V}(u, v) = c$ với $(u, v) \\in D$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Tìm hằng số $c$ sao cho $f_{U,V}(u, v)$ là hàm mật độ xác suất đồng thời của 2 phép đo."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Tính $P(U < 0,5;\\; V < 0,5)$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Điều kiện chuẩn hóa $\\iint_D c\\,du\\,dv = 1$. Chia miền $D$ theo $u$:\n- Khi $0 < u < 1$: $0 < v < u + 1$\n- Khi $1 < u < 3$: $u - 1 < v < u + 1$\n\n$$\\int_0^1 \\left(\\int_0^{u+1} c\\,dv\\right)du + \\int_1^3 \\left(\\int_{u-1}^{u+1} c\\,dv\\right)du = c\\left(\\frac{3}{2} + 4\\right) = \\frac{11}{2}c = 1 \\implies c = \\frac{2}{11}$$\n\n**(2)** Xét miền $D' = \\{0 < u < 0,5;\\; 0 < v < 0,5\\}$. Dễ thấy $D' \\subset D$, nên:\n$$P(U < 0,5;\\; V < 0,5) = \\int_0^{0,5} \\int_0^{0,5} \\frac{2}{11}\\,dv\\,du = \\frac{2}{11} \\cdot 0,5 \\cdot 0,5 = \\frac{1}{22}$$",
                                            "finalAnswer":  "(1) $c = \\frac{2}{11}$; (2) $P(U < 0,5; V < 0,5) = \\frac{1}{22}$",
                                            "categories":  [
                                                               "rv2d"
                                                           ],
                                            "primaryCategory":  "rv2d"
                                        },
                                        {
                                            "id":  "2024.1-de4-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Ước lượng không chệch và hiệu quả",
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Kích thước mẫu tối thiểu"
                                                       ],
                                            "statement":  "Bài toán gồm 2 ý độc lập về lý thuyết ước lượng điểm và ước lượng khoảng:",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Giả sử $(X_1, X_2, \\dots, X_7)$ là một mẫu ngẫu nhiên được lập từ một tổng thể có kỳ vọng $\\mu$ và phương sai $\\sigma^2$. Xét các ước lượng $\\theta_1 = \\frac{X_1 + X_2 + \\dots + X_7}{7}$ và $\\theta_2 = \\frac{2X_1 - X_3 + 2X_7}{3}$.\n(a) $\\theta_1$ và $\\theta_2$ có phải là các ước lượng không chệch cho $\\mu$ không, tại sao?\n(b) Ước lượng nào tốt hơn và tốt hơn theo nghĩa nào?"
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Giả sử tuổi thọ (đơn vị: giờ) của loại bóng đèn 75 watt có phân phối chuẩn với độ lệch chuẩn là $25$ giờ. Một mẫu ngẫu nhiên gồm $20$ bóng đèn có tuổi thọ trung bình là $1014$ giờ.\n(a) Xây dựng khoảng tin cậy đối xứng $95\\%$ cho tuổi thọ trung bình của loại bóng đèn nói trên.\n(b) Nếu muốn chiều rộng của khoảng tin cậy ở ý (a) không lớn hơn $5$ giờ thì nên sử dụng kích thước mẫu là bao nhiêu?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1) So sánh hai ước lượng $\\theta_1$ và $\\theta_2$**\nCác $X_i$ độc lập, cùng phân phối với $E(X_i) = \\mu$ và $V(X_i) = \\sigma^2$ ($i = 1, \\dots, 7$).\n- **(a)** Tính kỳ vọng:\n  $$E(\\theta_1) = \\frac{1}{7}\\sum_{i=1}^7 E(X_i) = \\frac{7\\mu}{7} = \\mu$$\n  $$E(\\theta_2) = \\frac{2}{3}E(X_1) - \\frac{1}{3}E(X_3) + \\frac{2}{3}E(X_7) = \\frac{2 - 1 + 2}{3}\\mu = \\mu$$\n  Do đó cả $\\theta_1$ và $\\theta_2$ đều là các ước lượng không chệch của $\\mu$.\n- **(b)** So sánh độ hiệu quả thông qua phương sai:\n  $$V(\\theta_1) = \\frac{\\sigma^2}{7}$$\n  $$V(\\theta_2) = \\frac{1}{9}\\left[2^2 V(X_1) + (-1)^2 V(X_3) + 2^2 V(X_7)\\right] = \\frac{9\\sigma^2}{9} = \\sigma^2$$\n  Vì $V(\\theta_1) < V(\\theta_2)$ nên $\\theta_1$ tốt hơn $\\theta_2$ (hiệu quả hơn).\n\n**(2) Ước lượng tuổi thọ bóng đèn**\nTa có $X \\sim N(\\mu, \\sigma^2)$ với $\\sigma = 25$, $n = 20$, $\\overline{x} = 1014$. *(Lưu ý: lời giải gốc trên web gõ nhầm $\\overline{x} = 2014$; dưới đây tính đúng theo đề bài $\\overline{x} = 1014$)*.\n- **(a)** Độ tin cậy $95\\% \\implies \\alpha = 0,05 \\implies z_{0,025} = 1,96$. Độ chính xác:\n  $$\\varepsilon = z_{0,025}\\frac{\\sigma}{\\sqrt{n}} = 1,96 \\cdot \\frac{25}{\\sqrt{20}} \\approx 10,9568$$\n  Khoảng tin cậy $95\\%$: $(1014 - 10,9568;\\; 1014 + 10,9568) = (1003,0432;\\; 1024,9568)$ giờ.\n- **(b)** Chiều rộng $L = 2\\varepsilon \\le 5 \\iff \\varepsilon \\le 2,5$:\n  $$1,96 \\cdot \\frac{25}{\\sqrt{n}} \\le 2,5 \\implies n \\ge \\left(\\frac{1,96 \\cdot 25}{2,5}\\right)^2 = 384,16$$\n  Vậy cần sử dụng kích thước mẫu ít nhất là $n = 385$ bóng đèn.",
                                            "finalAnswer":  "(1) Cả hai không chệch, $\\theta_1$ hiệu quả hơn; (2a) $(1003,0432;\\; 1024,9568)$ giờ; (2b) $n \\ge 385$",
                                            "categories":  [
                                                               "estimation"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        },
                                        {
                                            "id":  "2024.1-de4-q5",
                                            "number":  5,
                                            "label":  "Câu 5",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Kiểm định tỷ lệ một mẫu",
                                                           "Kiểm định so sánh hai kỳ vọng (Student)"
                                                       ],
                                            "statement":  "Bài toán gồm 2 ý độc lập về kiểm định giả thuyết thống kê:",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "1",
                                                              "text":  "Trong một mẫu ngẫu nhiên gồm $170$ trục khuỷu ô tô, có $20$ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật. Dữ liệu này có đưa ra bằng chứng mạnh mẽ rằng tỷ lệ trục khuỷu có độ nhám bề mặt không đạt thông số kỹ thuật vượt quá $0,10$ không? Nêu và kiểm tra các giả thuyết thích hợp, sử dụng mức ý nghĩa $\\alpha = 0,05$."
                                                          },
                                                          {
                                                              "label":  "2",
                                                              "text":  "Đường kính của các thanh thép được sản xuất bằng hai máy tự động được giả thiết là có phân phối chuẩn có cùng phương sai. Chọn hai mẫu ngẫu nhiên kích thước $n_1 = 13$ và $n_2 = 16$ có các giá trị trung bình mẫu và phương sai mẫu lần lượt là $\\overline{x}_1 = 8,86,\\; s_1^2 = 0,3762,\\; \\overline{x}_2 = 8,73,\\; s_2^2 = 0,3267$. Có bằng chứng hỗ trợ cho tuyên bố rằng hai máy sản xuất ra các thanh thép có đường kính trung bình khác nhau không với mức ý nghĩa $\\alpha = 0,05$?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**(1)** Kiểm định tỷ lệ trục khuỷu không đạt chuẩn:\nTần suất mẫu $f = \\frac{20}{170} = \\frac{10}{85}$. Giả thuyết $H_0: p = 0,10$ và đối thuyết $H_1: p > 0,10$ (kiểm định phía phải).\nGiá trị tiêu chuẩn kiểm định:\n$$U_{qs} = \\frac{(f - p_0)\\sqrt{n}}{\\sqrt{p_0(1 - p_0)}} = \\frac{\\left(\\frac{10}{85} - 0,10\\right)\\sqrt{170}}{\\sqrt{0,10 \\cdot 0,90}} \\approx 0,7670$$\nVới $\\alpha = 0,05$, miền bác bỏ phía phải $W_\\alpha = (1,645; +\\infty)$.\nVì $U_{qs} \\approx 0,7670 < 1,645$ nên $U_{qs} \\notin W_\\alpha$: Chưa đủ cơ sở bác bỏ $H_0$.\nKết luận: Với mức ý nghĩa $5\\%$, chưa có đủ bằng chứng để khẳng định tỷ lệ không đạt vượt quá $0,10$.\n\n**(2)** So sánh hai đường kính trung bình (hai tổng thể chuẩn, cùng phương sai $\\sigma_1^2 = \\sigma_2^2$):\nGiả thuyết $H_0: \\mu_1 = \\mu_2$, đối thuyết $H_1: \\mu_1 \\ne \\mu_2$ (kiểm định hai phía).\nPhương sai gộp:\n$$S_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \\frac{12 \\cdot 0,3762 + 15 \\cdot 0,3267}{27} = 0,3487 \\implies S_p \\approx 0,5905$$\nTiêu chuẩn kiểm định Student với bậc tự do $k = 13 + 16 - 2 = 27$:\n$$T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} = \\frac{8,86 - 8,73}{0,5905\\sqrt{\\frac{1}{13} + \\frac{1}{16}}} \\approx 0,59$$\nVới $\\alpha = 0,05 \\implies \\alpha/2 = 0,025$, tra bảng $t_{0,025}(27) = 2,052$.\nMiền bác bỏ $W_\\alpha = (-\\infty; -2,052) \\cup (2,052; +\\infty)$.\nVì $|T_{qs}| \\approx 0,59 < 2,052$ nên chưa có cơ sở bác bỏ $H_0$: Chưa có bằng chứng cho thấy hai máy sản xuất thanh thép có đường kính trung bình khác nhau.",
                                            "finalAnswer":  "(1) Chưa đủ bằng chứng ($U_{qs} \\approx 0,7670 < 1,645$); (2) Chưa đủ bằng chứng ($|T_{qs}| \\approx 0,59 < 2,052$)",
                                            "categories":  [
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "testing"
                                        }
                                    ],
                      "appendix":  null
                  },
                  {
                      "id":  "2023.2-mi2021-de5",
                      "semester":  "2023.2",
                      "courseCode":  "MI2021",
                      "title":  "Đề 5 - 2023.2 - MI2021",
                      "section":  "Giải đề thi cuối kỳ 2024 và 2023",
                      "durationMinutes":  90,
                      "sourceUrl":  "https://onthiez.com/bai-tap/hoc-ly-thuyet.16959",
                      "fileSlug":  "2023.2-mi2021-de5",
                      "questions":  [
                                        {
                                            "id":  "2023.2-q1",
                                            "number":  1,
                                            "label":  "Câu 1",
                                            "points":  2.5,
                                            "topics":  [
                                                           "Xác suất biến cố",
                                                           "Xác suất có điều kiện"
                                                       ],
                                            "statement":  "Tại một nhà máy, hệ thống phun nước tự động được liên kết với hệ thống báo cháy tự động. Giả sử xác suất hệ thống phun nước tự động bị hỏng là $0,05$; xác suất hệ thống báo cháy tự động bị hỏng là $0,03$ và xác suất để cả hai hệ thống bị hỏng cùng lúc là $0,01$.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tính xác suất để hệ thống báo cháy tự động bị hỏng còn hệ thống phun nước tự động vẫn hoạt động bình thường."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Tính xác suất để có ít nhất một hệ thống hoạt động bình thường."
                                                          },
                                                          {
                                                              "label":  "c",
                                                              "text":  "Biết hệ thống phun nước tự động bị hỏng. Tính xác suất để hệ thống báo cháy tự động hoạt động bình thường."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Gọi $A$ là biến cố \"hệ thống phun nước bị hỏng\" và $B$ là biến cố \"hệ thống báo cháy bị hỏng\".\nTa có $P(A) = 0,05;\\; P(B) = 0,03;\\; P(A \\cap B) = 0,01$.\n\n**a)** Cần tính $P(B \\cap \\overline{A})$:\n$$P(B \\cap \\overline{A}) = P(B) - P(A \\cap B) = 0,03 - 0,01 = 0,02$$\n\n**b)** Xác suất để có ít nhất một hệ thống hoạt động bình thường (biến cố đối của \"cả hai cùng hỏng\"):\n$$P(\\overline{A} \\cup \\overline{B}) = 1 - P(A \\cap B) = 1 - 0,01 = 0,99$$\n\n**c)** Xác suất hệ thống báo cháy hoạt động bình thường biết hệ thống phun nước bị hỏng:\n$$P(\\overline{B} \\mid A) = \\frac{P(A \\cap \\overline{B})}{P(A)} = \\frac{P(A) - P(A \\cap B)}{P(A)} = \\frac{0,05 - 0,01}{0,05} = \\frac{0,04}{0,05} = 0,8$$",
                                            "finalAnswer":  "a) $0,02$; b) $0,99$; c) $0,8$",
                                            "categories":  [
                                                               "prob"
                                                           ],
                                            "primaryCategory":  "prob"
                                        },
                                        {
                                            "id":  "2023.2-q2",
                                            "number":  2,
                                            "label":  "Câu 2",
                                            "points":  2.5,
                                            "topics":  [
                                                           "Biến ngẫu nhiên rời rạc",
                                                           "Bảng phân phối xác suất",
                                                           "Kỳ vọng và phương sai"
                                                       ],
                                            "statement":  "Có hai kiện hàng. Kiện thứ nhất có $4$ sản phẩm tốt và $3$ sản phẩm xấu. Kiện thứ hai có $2$ sản phẩm tốt và $3$ sản phẩm xấu. Lấy ngẫu nhiên từ kiện thứ nhất ra $2$ sản phẩm và từ kiện thứ hai ra $1$ sản phẩm. Gọi $X$ là biến ngẫu nhiên chỉ số sản phẩm tốt trong $3$ sản phẩm lấy ra.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Hãy lập bảng phân phối xác suất của $X$."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Tính kỳ vọng và phương sai của biến ngẫu nhiên $Y = 1 - 2X$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Kiện 1 có $7$ sản phẩm ($4$ tốt, $3$ xấu); Kiện 2 có $5$ sản phẩm ($2$ tốt, $3$ xấu).\nGọi $X_1$ là số sản phẩm tốt từ kiện 1, $X_2$ là số sản phẩm tốt từ kiện 2 $\\implies X = X_1 + X_2$, nhận giá trị trong $\\{0, 1, 2, 3\\}$.\n\n**a)** Tính xác suất:\n- $P(X = 0) = P(X_1 = 0, X_2 = 0) = \\frac{C_4^0 C_3^2}{C_7^2} \\cdot \\frac{C_2^0 C_3^1}{C_5^1} = \\frac{3}{21} \\cdot \\frac{3}{5} = \\frac{9}{105}$\n- $P(X = 1) = P(X_1 = 0, X_2 = 1) + P(X_1 = 1, X_2 = 0) = \\frac{3}{21}\\cdot\\frac{2}{5} + \\frac{12}{21}\\cdot\\frac{3}{5} = \\frac{42}{105}$\n- $P(X = 2) = P(X_1 = 1, X_2 = 1) + P(X_1 = 2, X_2 = 0) = \\frac{12}{21}\\cdot\\frac{2}{5} + \\frac{6}{21}\\cdot\\frac{3}{5} = \\frac{42}{105}$\n- $P(X = 3) = P(X_1 = 2, X_2 = 1) = \\frac{6}{21} \\cdot \\frac{2}{5} = \\frac{12}{105}$\n\nBảng phân phối xác suất của $X$:\n\n| $X$ | $0$ | $1$ | $2$ | $3$ |\n| --- | --- | --- | --- | --- |\n| $P(X)$ | $\\frac{9}{105}$ | $\\frac{42}{105}$ | $\\frac{42}{105}$ | $\\frac{12}{105}$ |\n\n**b)** Kỳ vọng và phương sai của $Y = 1 - 2X$:\n- $E(X) = \\frac{0\\cdot 9 + 1\\cdot 42 + 2\\cdot 42 + 3\\cdot 12}{105} = \\frac{162}{105} = \\frac{54}{35}$\n- $E(Y) = 1 - 2E(X) = 1 - \\frac{108}{35} = -\\frac{73}{35}$\n- $E(X^2) = \\frac{0^2\\cdot 9 + 1^2\\cdot 42 + 2^2\\cdot 42 + 3^2\\cdot 12}{105} = \\frac{318}{105} = \\frac{106}{35}$\n- $\\mathrm{Var}(X) = E(X^2) - [E(X)]^2 = \\frac{106}{35} - \\left(\\frac{54}{35}\\right)^2 = \\frac{794}{1225}$\n- $\\mathrm{Var}(Y) = (-2)^2 \\mathrm{Var}(X) = 4 \\cdot \\frac{794}{1225} = \\frac{3176}{1225}$",
                                            "finalAnswer":  "a) $P = \\{\\frac{9}{105}, \\frac{42}{105}, \\frac{42}{105}, \\frac{12}{105}\\}$; b) $E(Y) = -\\frac{73}{35},\\; \\mathrm{Var}(Y) = \\frac{3176}{1225}$",
                                            "categories":  [
                                                               "rv1d"
                                                           ],
                                            "primaryCategory":  "rv1d"
                                        },
                                        {
                                            "id":  "2023.2-q3",
                                            "number":  3,
                                            "label":  "Câu 3",
                                            "points":  2.0,
                                            "topics":  [
                                                           "Khoảng tin cậy cho kỳ vọng",
                                                           "Khoảng tin cậy cho tỷ lệ"
                                                       ],
                                            "statement":  "Giả sử trọng lượng tạp chất (đơn vị: gam) trong một sản phẩm là biến ngẫu nhiên $Z$ có phân phối chuẩn. Một mẫu ngẫu nhiên gồm $100$ sản phẩm được tiến hành kiểm tra và thấy lượng tạp chất như sau:",
                                            "images":  [

                                                       ],
                                            "tables":  [
                                                           {
                                                               "caption":  "Bảng trọng lượng tạp chất Z (n = 100)",
                                                               "headers":  [
                                                                               "$Z$ (gam)",
                                                                               "[16-17)",
                                                                               "[17-18)",
                                                                               "[18-19)",
                                                                               "[19-20)",
                                                                               "[20-21)",
                                                                               "[21-22)"
                                                                           ],
                                                               "rows":  [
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
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Tìm khoảng tin cậy cho trọng lượng tạp chất trung bình của sản phẩm nói trên với độ tin cậy $95\\%$."
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Một sản phẩm có trọng lượng tạp chất từ $20$ gam trở lên thì sẽ bị loại. Hãy tìm khoảng tin cậy cho tỷ lệ sản phẩm bị loại với độ tin cậy $95\\%$."
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "**a)** Khoảng tin cậy $95\\%$ cho trọng lượng tạp chất trung bình:\n- Cỡ mẫu $n = 100$ (giá trị đại diện các khoảng: $16,5; 17,5; 18,5; 19,5; 20,5; 21,5$).\n- Trung bình mẫu: $\\overline{x} = \\frac{1930}{100} = 19,3$ gam.\n- Phương sai mẫu hiệu chỉnh: $s^2 = \\frac{180}{99} \\approx 1,8182 \\implies s \\approx 1,3484$ gam.\n- Độ tin cậy $95\\% \\implies z_{0,025} = 1,96$.\nKhoảng tin cậy:\n$$\\overline{x} \\pm z_{0,025}\\frac{s}{\\sqrt{n}} = 19,3 \\pm 1,96 \\cdot \\frac{1,3484}{10} \\approx [19,0357;\\; 19,5643] \\text{ gam}$$\n\n**b)** Khoảng tin cậy $95\\%$ cho tỷ lệ sản phẩm bị loại ($Z \\ge 20$ gam):\n- Số sản phẩm bị loại: $m = 18 + 12 = 30 \\implies \\hat{p} = \\frac{30}{100} = 0,3$.\n- Khoảng tin cậy:\n$$\\hat{p} \\pm z_{0,025}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} = 0,3 \\pm 1,96\\sqrt{\\frac{0,3 \\cdot 0,7}{100}} \\approx 0,3 \\pm 0,0898 = [0,2102;\\; 0,3898]$$",
                                            "finalAnswer":  "a) $[19,0357;\\; 19,5643]$ gam; b) $[0,2102;\\; 0,3898]$",
                                            "categories":  [
                                                               "estimation"
                                                           ],
                                            "primaryCategory":  "estimation"
                                        },
                                        {
                                            "id":  "2023.2-q4",
                                            "number":  4,
                                            "label":  "Câu 4",
                                            "points":  3.0,
                                            "topics":  [
                                                           "Kiểm định so sánh hai tỷ lệ",
                                                           "Kiểm định tỷ lệ một mẫu"
                                                       ],
                                            "statement":  "Khảo sát về việc tham gia các môn thể thao tại một trường học người ta thấy, trong số $300$ học sinh nam và $400$ học sinh nữ được khảo sát có $66$ học sinh nam và $91$ học sinh nữ chơi ít nhất một môn thể thao.",
                                            "images":  [

                                                       ],
                                            "tables":  [

                                                       ],
                                            "parts":  [
                                                          {
                                                              "label":  "a",
                                                              "text":  "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ học sinh nam chơi ít nhất một môn thể thao là thấp hơn tỷ lệ này ở học sinh nữ hay không?"
                                                          },
                                                          {
                                                              "label":  "b",
                                                              "text":  "Với mức ý nghĩa $1\\%$, có thể cho rằng tỷ lệ học sinh nam trong thành phố có chơi ít nhất một môn thể thao là $20\\%$ hay không?"
                                                          }
                                                      ],
                                            "givenValues":  null,
                                            "solution":  "Ta có: Nam $n_1 = 300,\\; x_1 = 66 \\implies \\hat{p}_1 = \\frac{66}{300} = 0,22$; Nữ $n_2 = 400,\\; x_2 = 91 \\implies \\hat{p}_2 = \\frac{91}{400} = 0,2275$.\n\n**a)** Kiểm định $H_0: p_1 = p_2$ với đối thuyết $H_1: p_1 < p_2$ ($\\alpha = 0,01$):\n- Tỷ lệ gộp: $\\hat{p} = \\frac{66 + 91}{300 + 400} = \\frac{157}{700} \\approx 0,2243$.\n- Giá trị quan sát:\n  $$Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} = \\frac{0,22 - 0,2275}{\\sqrt{0,2243 \\cdot 0,7757 \\cdot \\left(\\frac{1}{300} + \\frac{1}{400}\\right)}} \\approx -0,235$$\n- Với $\\alpha = 0,01$ (kiểm định phía trái), miền bác bỏ $W_{0,01} = (-\\infty; -2,326)$.\n- Vì $Z_{qs} \\approx -0,235 > -2,326$ nên không bác bỏ $H_0$: Không có đủ bằng chứng để cho rằng tỷ lệ học sinh nam chơi thể thao thấp hơn học sinh nữ.\n\n**b)** Kiểm định $H_0: p_1 = 0,20$ với đối thuyết $H_1: p_1 \\ne 0,20$ ($\\alpha = 0,01$):\n- Giá trị quan sát:\n  $$Z_{qs} = \\frac{\\hat{p}_1 - p_0}{\\sqrt{\\frac{p_0(1 - p_0)}{n_1}}} = \\frac{0,22 - 0,20}{\\sqrt{\\frac{0,20 \\cdot 0,80}{300}}} \\approx 0,866$$\n- Với $\\alpha = 0,01$ (kiểm định hai phía), miền bác bỏ $|Z| > z_{0,005} = 2,576$.\n- Vì $|Z_{qs}| \\approx 0,866 < 2,576$ nên không bác bỏ $H_0$: Có thể chấp nhận giả thuyết tỷ lệ học sinh nam chơi thể thao là $20\\%$.",
                                            "finalAnswer":  "a) Không đủ bằng chứng ($Z_{qs} \\approx -0,235 > -2,326$); b) Chấp nhận $p = 20\\%$ ($|Z_{qs}| \\approx 0,866 < 2,576$)",
                                            "categories":  [
                                                               "testing"
                                                           ],
                                            "primaryCategory":  "testing"
                                        }
                                    ],
                      "appendix":  null
                  }
              ]
};
