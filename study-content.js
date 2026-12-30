// Domain blueprint, formulas, critical value tables, and flashcards tailored for HUST MI2020 (11 final exams, 52 questions)
window.XSTK_STUDY = {
  categories: [
    {
      id: "prob",
      shortName: "Dạng 1: Xác suất & Bayes",
      name: "Xác suất biến cố, Hệ thống & Công thức Bayes",
      badgeClass: "badge-crimson",
      weight: "2,0 điểm (Câu 1)",
      frequency: "11/11 đề MI2020 (100%)",
      signals: "Tính $P(A+B)$, xung khắc, hệ nối tiếp–song song ($H$–$K$), máy báo lỗi 2 lần độc lập, kiện hàng/hộp bi dùng công thức toàn phần & Bayes, nhị thức $B(n,p)$.",
      pitfalls: "Nhầm $P(A \\mid B)$ với $P(AB)$; quên biến cố giao $A \\cap \\overline{H} = A \\cap \\overline{D}$ trong hệ song song; nhầm kiểm tra 2 lần độc lập là $P(L_1)^2$ thay vì $P(A)0,9^2 + P(\\overline{A})0,05^2$."
    },
    {
      id: "rv1d",
      shortName: "Dạng 2: BNN 1 chiều & CLT",
      name: "Biến ngẫu nhiên 1 chiều, Hàm mật độ & CLT",
      badgeClass: "badge-teal",
      weight: "2,0 điểm (Câu 2)",
      frequency: "11/11 đề MI2020 (100%)",
      signals: "Tìm hằng số $k$ từ $\\int f(x)dx = 1$, tìm Mode nhị thức; Poisson (tỷ lệ theo dân số/thời gian); Mũ (tính không nhớ); Siêu bội (tiền giả); hàm phần nguyên $Y=[X]$; Đều + CLT hoặc Moivre–Laplace.",
      pitfalls: "Quên bình phương hệ số $V(aX + b) = a^2 V(X)$; nhầm $P(X = 4) = 0$ với BNN liên tục; quên hiệu chỉnh liên tục khi xấp xỉ nhị thức; nhầm $\\sigma_{\\overline{X}} = \\sigma / \\sqrt{n}$ với $\\sigma^2 / n$."
    },
    {
      id: "rv2d",
      shortName: "Dạng 3: BNN 2 chiều (X, Y)",
      name: "Biến ngẫu nhiên 2 chiều rời rạc & liên tục",
      badgeClass: "badge-purple",
      weight: "2,0 điểm (Câu 3)",
      frequency: "11/11 đề MI2020 (100%)",
      signals: "Bảng phân phối đồng thời tìm $p_1, p_2$ độc lập, $c$ không tương quan, $E(X \\mid Y=y)$; hàm $p_{X,Y}(x,y)$ tính $P(X+Y<4)$; hai biến mũ tính $P(X_1 < X_2)$; mật độ $f(x,y)$ trên miền tam giác/dải song song tính $E(Y \\mid X = x)$.",
      pitfalls: "Xác định sai cận tích phân khi chia miền ($0 < u < 1$ và $1 < u < 4$); nhầm điều kiện không tương quan $\\mathrm{Cov}(X,Y)=0$ với độc lập; quên tính mật độ biên $f_X(x)$ trước khi chia tìm $f_{Y|X}(y|x)$."
    },
    {
      id: "estimation",
      shortName: "Dạng 4: Ước lượng & KTC",
      name: "Ước lượng điểm, Khoảng tin cậy & Cỡ mẫu",
      badgeClass: "badge-blue",
      weight: "2,0 điểm (Câu 4 / ý 4a–c)",
      frequency: "11/11 đề MI2020 (100%)",
      signals: "So sánh ước lượng không chệch/hiệu quả ($E, V$); KTC đối xứng vs một phía (cận trên/tối đa) cho $\\mu$ (chuẩn $Z$ hoặc Student $t$ khi $n < 30$) và $p$; cỡ mẫu tối thiểu $n_{\\min}$ hoặc số mẫu cần khảo sát THÊM.",
      pitfalls: "Dùng nhầm $z_{\\alpha/2}$ cho KTC 1 phía (phải dùng $z_\\alpha$!); quên chia đôi chiều rộng $L = 2\\varepsilon \\Rightarrow \\varepsilon = L/2$; quên trừ $n$ cũ khi hỏi \"khảo sát THÊM bao nhiêu\"; quên dùng Student $t(n-1)$ khi $n < 30$ chưa biết $\\sigma$."
    },
    {
      id: "testing",
      shortName: "Dạng 5: Kiểm định giả thuyết",
      name: "Kiểm định giả thuyết thống kê (1 mẫu & 2 mẫu)",
      badgeClass: "badge-amber",
      weight: "2,0 điểm (Câu 5 / ý 4c–d)",
      frequency: "11/11 đề MI2020 (100%)",
      signals: "Kiểm định $\\mu > \\mu_0$, $\\mu < \\mu_0$, $\\mu \\ne \\mu_0$ (mẫu lớn $Z$, biết $\\sigma$, hoặc mẫu nhỏ Student $T$); kiểm định 1 tỷ lệ ($p = p_0, p > p_0$); so sánh 2 kỳ vọng mẫu nhỏ (Student $S_p^2$); so sánh 2 tỷ lệ ($Z$ gộp $\\hat{p}$).",
      pitfalls: "Quên đổi phương sai mẫu chưa hiệu chỉnh $\\tilde{s}^2$ sang $s^2 = \\frac{n}{n-1}\\tilde{s}^2$ (Đề 2024.1!); chọn nhầm miền bác bỏ 1 phía ($z_\\alpha$) vs 2 phía ($z_{\\alpha/2}$); quên dùng $p_0(1-p_0)$ dưới mẫu số trong kiểm định 1 tỷ lệ."
    }
  ],

  blueprints: {
    MI2020_NEW: {
      title: "Format MI2020 mới từ 2025 (4 câu — 90 phút)",
      summary: "Áp dụng ở các đề 2025.1 và 2025.2: giữ nguyên 3 câu Xác suất đầu (mỗi câu 2đ) và gộp toàn bộ Thống kê thành Câu 4 tổng hợp (4đ, 4 ý a–d) trên cùng một bảng số liệu.",
      slots: [
        { num: "Câu 1", time: "~16 phút", pts: "2,0 đ", title: "Xác suất & Công thức Bayes", desc: "Hệ thống nối tiếp–song song $H$–$K$ (2025.1) hoặc máy kiểm tra báo lỗi 2 lần độc lập (2025.2)." },
        { num: "Câu 2", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 1 chiều", desc: "Hàm mật độ $f(x)$ tìm $k, E(X)$ + Mode nhị thức (2025.1) hoặc phân phối Đều + CLT cho $\\overline{X}$ (2025.2)." },
        { num: "Câu 3", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 2 chiều (X, Y)", desc: "Hàm xác suất $p_{X,Y}(x,y)$ chứng minh độc lập & tính $P(X+Y<4)$ hoặc mật độ tam giác tính $E(Y \\mid X=x)$." },
        { num: "Câu 4", time: "~35 phút", pts: "4,0 đ", title: "Thống kê tổng hợp (4 ý a, b, c, d)", desc: "Trên 1 bảng số liệu ($n=100$): (a) KTC $\\mu$ (2 phía / 1 phía), (b) KTC tỷ lệ $p$ hoặc cỡ mẫu thêm, (c–d) Cỡ mẫu $n_{\\min}$ và Kiểm định $\\mu, p$." }
      ]
    },
    MI2020_CLASSIC: {
      title: "Format MI2020 truyền thống 2021–2024 (5 câu × 2đ — 90 phút)",
      summary: "Xuất hiện ở 8 đề giai đoạn 2021.3 – 2024.2: chia đều 5 câu × 2 điểm, tách riêng Ước lượng (Câu 4) và Kiểm định (Câu 5), thường gặp thêm bài mẫu nhỏ Student ($n = 20..28$) và so sánh 2 mẫu.",
      slots: [
        { num: "Câu 1", time: "~15 phút", pts: "2,0 đ", title: "Xác suất biến cố & Bayes", desc: "Đại số biến cố ($P(A+B)$, xung khắc), kiện hàng / hộp bóng đèn dùng Toàn phần & Bayes, hoặc Nhị thức." },
        { num: "Câu 2", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 1 chiều", desc: "Poisson (2021.3), Mũ tính không nhớ (2022.1), Moivre–Laplace (2023.1), hàm phần nguyên $[X]$ (2024.1), Siêu bội (2024.2)." },
        { num: "Câu 3", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 2 chiều (X, Y)", desc: "Hai biến mũ $P(X_1 < X_2)$, bảng rời rạc tìm độc lập/không tương quan/$E(X\\mid Y)$, hoặc mật độ đều/tam giác." },
        { num: "Câu 4", time: "~19 phút", pts: "2,0 đ", title: "Ước lượng & Khoảng tin cậy", desc: "Ước lượng không chệch/hiệu quả, KTC $\\mu$ (chuẩn $Z$ hoặc Student $t$), KTC 1 phía tỷ lệ $p$, tìm cỡ mẫu $n_{\\min}$." },
        { num: "Câu 5", time: "~18 phút", pts: "2,0 đ", title: "Kiểm định giả thuyết", desc: "Kiểm định 1 kỳ vọng ($Z$ / Student $T$), kiểm định 1 tỷ lệ, so sánh 2 kỳ vọng mẫu nhỏ ($S_p^2$) hoặc so sánh 2 tỷ lệ." }
      ]
    }
  },

  formulaGroups: [
    {
      categoryId: "prob",
      title: "1. Xác suất biến cố, Hệ thống & Công thức Bayes",
      items: [
        {
          name: "Công thức cộng & phân tách biến cố",
          latex: "$$P(A + B) = P(A) + P(B) - P(AB), \\quad P(B) = P(AB) + P(\\overline{A}B)$$",
          note: "Hai biến cố $A, B$ xung khắc $\\iff P(AB) = 0$. Quy tắc De Morgan: $P(\\overline{A}\\overline{B}) = 1 - P(A + B)$.",
          pitfall: "Đề MI2020 2024.1 và 2024.2 rất hay cho sẵn $P(A), P(B), P(\\overline{A}B)$ để tìm $P(AB) = P(B) - P(\\overline{A}B)$."
        },
        {
          name: "Hệ thống nối tiếp & song song độc lập",
          latex: "$$P(\\text{nối tiếp}) = \\prod_{i=1}^k p_i, \\quad P(\\text{song song}) = 1 - \\prod_{j=1}^m (1 - P_{\\text{nhánh } j})$$",
          note: "Nhánh nối tiếp hoạt động khi TẤT CẢ đều tốt; hệ song song hỏng khi TẤT CẢ các nhánh đều hỏng.",
          pitfall: "Đề MI2020 2025.1 (Đ1 & Đ2) Câu 1b: Khi tính $P(A \\mid \\overline{H})$, để ý $A$ hỏng $\\Rightarrow$ nhánh trên chắc chắn hỏng nên $A \\cap \\overline{H} = A \\cap \\overline{D}$, suy ra $P(A \\mid \\overline{H}) = \\frac{P(A)}{P(\\overline{T})}$."
        },
        {
          name: "Công thức Xác suất toàn phần & Bayes",
          latex: "$$P(L) = \\sum_i P(H_i)P(L \\mid H_i), \\quad P(H_k \\mid L) = \\frac{P(H_k)P(L \\mid H_k)}{P(L)}$$",
          note: "Kiểm tra 2 lần độc lập đều báo lỗi ($L = L_1 \\cap L_2$): $P(L \\mid A) = P(L_1 \\mid A)^2$ và $P(L \\mid \\overline{A}) = P(L_1 \\mid \\overline{A})^2$ (Đề 2025.2 Câu 1).",
          pitfall: "Đừng nhầm $P(L_1 \\cap L_2) = P(L_1)^2$! Hai lần kiểm tra chỉ độc lập CÓ ĐIỀU KIỆN khi biết trước sản phẩm lỗi hay không lỗi."
        },
        {
          name: "Phân phối Nhị thức B(n, p) & số khả năng cao nhất (Mode)",
          latex: "$$P(X = k) = C_n^k p^k (1-p)^{n-k}, \\quad E(X) = np, \\quad V(X) = np(1-p), \\quad np - q \\le X_0 \\le np + p$$",
          note: "Dùng cho bài hệ thống nhiều thành phần độc lập (2021.3 Câu 1) và tìm số sản phẩm có khả năng cao nhất (2025.1 Đ1 & Đ2 Câu 2b).",
          pitfall: "Đề 2023.1 Câu 2b: Khi xấp xỉ $B(n,p)$ bằng phân phối chuẩn $N(np, npq)$, nhớ cộng/trừ $0,5$ (hiệu chỉnh liên tục) để khớp bảng $\\Phi(z)$."
        }
      ]
    },
    {
      categoryId: "rv1d",
      title: "2. Biến ngẫu nhiên 1 chiều, Các phân phối & CLT",
      items: [
        {
          name: "Điều kiện chuẩn hóa, Kỳ vọng & Phương sai",
          latex: "$$\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1, \\quad E(X) = \\int x f(x)\\,dx, \\quad V(X) = E(X^2) - [E(X)]^2$$",
          note: "Biến đổi tuyến tính $Y = aX + b$: $E(Y) = aE(X) + b$ và $V(Y) = a^2 V(X)$ (Đề 2025.2 Câu 2a).",
          pitfall: "Với hàm phần nguyên $Y = [X]$ trên $[1, 4]$ (Đề 2024.1 Câu 2), nhớ $P(Y = 4) = P(X = 4) = 0$ vì $X$ là BNN liên tục!"
        },
        {
          name: "Phân phối Poisson P(λ) & Phân phối Mũ Exp(λ)",
          latex: "$$P(\\lambda):\\; P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!},\\; E=V=\\lambda \\qquad \\mathrm{Exp}(\\lambda):\\; f(x)=\\lambda e^{-\\lambda x}\\; (x>0),\\; E=\\frac{1}{\\lambda}$$",
          note: "Tính không nhớ của phân phối mũ: $P(X \\ge t + s \\mid X > t) = P(X \\ge s) = e^{-\\lambda s}$ (Đề 2022.1 Câu 2b).",
          pitfall: "Với Poisson (Đề 2021.3 Câu 2): nhớ nhân tỷ lệ tham số $\\lambda$ theo quy mô dân số và số tuần; \"chờ > 2 tuần\" nghĩa là trong 2 tuần sau có $< 2$ đơn hàng mới!"
        },
        {
          name: "Phân phối Đều U[a, b] & Siêu bội H(N, M, n)",
          latex: "$$U[a,b]:\\; E=\\frac{a+b}{2},\\; V=\\frac{(b-a)^2}{12} \\qquad H(N,M,n):\\; P(X=k)=\\frac{C_M^k C_{N-M}^{n-k}}{C_N^n},\\; E(X)=n\\frac{M}{N}$$",
          note: "Dùng $E(X) = n\\frac{M}{N}$ kiểm tra nhanh bài rút 3 tờ tiền giả (Đề 2024.2 Đ1 & Đ2 Câu 2): $E(X) = 3\\cdot\\frac{4}{20} = 0,6$.",
          pitfall: "Phân phối đều có mẫu số phương sai là $12$ (không phải $2$ hay $6$)."
        },
        {
          name: "Định lý Giới hạn Trung tâm (CLT)",
          latex: "$$\\overline{X} = \\frac{1}{n}\\sum_{i=1}^n X_i \\approx N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\implies Z = \\frac{\\overline{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$$",
          note: "Tính $P(a < \\overline{X} < b) = \\Phi\\!\\left(\\frac{b-\\mu}{\\sigma/\\sqrt{n}}\\right) - \\Phi\\!\\left(\\frac{a-\\mu}{\\sigma/\\sqrt{n}}\\right)$, với $\\Phi(-z) = 1 - \\Phi(z)$.",
          pitfall: "Đề 2025.2 Câu 2b: Phương sai của $\\overline{X}$ là $\\sigma^2/n = 3/50 = 0,06$, nên độ lệch chuẩn ở mẫu là $\\sqrt{0,06}$."
        }
      ]
    },
    {
      categoryId: "rv2d",
      title: "3. Biến ngẫu nhiên 2 chiều (X, Y) — Trọng tâm MI2020",
      items: [
        {
          name: "Độc lập, Không tương quan & Kỳ vọng điều kiện rời rạc",
          latex: "$$\\text{Độc lập: } p(x,y) = p_X(x)p_Y(y) \\qquad \\mathrm{Cov}(X,Y) = E(XY) - E(X)E(Y) = 0 \\qquad E(X \\mid Y=y) = \\sum_x x\\frac{p(x,y)}{p_Y(y)}$$",
          note: "Xuất hiện ở Đề 2022.1 Câu 3, Đề 2024.2 Đ1–Đ2 Câu 3, Đề 2025.1 Đ1–Đ2 Câu 3.",
          pitfall: "Với bảng đồng thời thiếu $p_1, p_2$, luôn dùng trước điều kiện tổng xác suất $\\sum p_{ij} = 1$ để rút $p_1 + p_2$."
        },
        {
          name: "Mật độ biên, Mật độ điều kiện & Kỳ vọng có điều kiện liên tục",
          latex: "$$f_X(x) = \\int_{-\\infty}^{+\\infty} f(x,y)\\,dy, \\quad f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)}, \\quad E(Y \\mid X=x) = \\int y\\,f_{Y|X}(y|x)\\,dy$$",
          note: "Xuất hiện ở Đề 2023.1 Câu 3 ($f=k(x-y)$), Đề 2025.2 Câu 3 ($f=kx^2$ trên $0<y<x<3$). Hai biến mũ độc lập: $P(X_1 < X_2) = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$ (Đề 2021.3 Câu 3).",
          pitfall: "Với phân phối đều trên miền $D = \\{0<u<4, v>0, u-1<v<u+1\\}$ (Đề 2024.1 Câu 3), phải tách tích phân thành 2 đoạn $0<u<1$ và $1<u<4$."
        }
      ]
    },
    {
      categoryId: "estimation",
      title: "4. Ước lượng điểm, Khoảng tin cậy & Cỡ mẫu tối thiểu",
      items: [
        {
          name: "Ước lượng không chệch & Hiệu quả hơn",
          latex: "$$\\text{Không chệch: } E(\\hat{\\theta}) = \\theta \\qquad \\hat{\\theta}_1 \\text{ tốt hơn } \\hat{\\theta}_2 \\iff V(\\hat{\\theta}_1) < V(\\hat{\\theta}_2)$$",
          note: "Mẫu ngẫu nhiên $X_1, \\dots, X_n$ độc lập cùng phân phối nên $V(\\sum c_i X_i) = \\sigma^2 \\sum c_i^2$ (Đề 2024.1 Đ3 & Đ4 Câu 4).",
          pitfall: "Nhớ $(-1)^2 = +1$ khi tính $V(3X_1 - X_5 + X_9) = (9 + 1 + 1)\\sigma^2 = 11\\sigma^2$."
        },
        {
          name: "Khoảng tin cậy cho Kỳ vọng μ (Chuẩn Z vs Student t)",
          latex: "$$\\text{Biết } \\sigma \\text{ hoặc } n>30:\\; \\overline{x} \\pm z_{\\alpha/2}\\frac{s}{\\sqrt{n}} \\qquad \\text{Chưa biết } \\sigma,\\; n\\le 30:\\; \\overline{x} \\pm t_{\\alpha/2}^{(n-1)}\\frac{s}{\\sqrt{n}}$$",
          note: "Cận trên (1 phía): $\\mu \\le \\overline{x} + z_\\alpha\\frac{s}{\\sqrt{n}}$; Cận dưới (1 phía): $\\mu \\ge \\overline{x} - z_\\alpha\\frac{s}{\\sqrt{n}}$. Student gặp ở Đề 2022.1 ($n=28$) và 2023.1 ($n=22$).",
          pitfall: "Khoảng tin cậy 1 phía (cận trên / tối đa) dùng $z_\\alpha$ (vd: $95\\% \\to z_{0,05}=1,645$), KHÔNG dùng $z_{\\alpha/2} = 1,96$!"
        },
        {
          name: "Khoảng tin cậy cho Tỷ lệ p & Kích thước mẫu tối thiểu",
          latex: "$$\\text{2 phía: } f \\pm z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}} \\qquad n_{\\mu} \\ge \\left(\\frac{z_{\\alpha/2}\\cdot s}{\\varepsilon}\\right)^2 \\qquad N_p \\ge \\frac{z_{\\alpha/2}^2\\,f(1-f)}{\\varepsilon^2}$$",
          note: "Tỷ lệ tối đa: $(0;\\; f + z_\\alpha\\sqrt{\\frac{f(1-f)}{n}})$ (Đề 2024.2 Đ1–Đ2 Câu 4b).",
          pitfall: "1) Chiều rộng $L = 2\\varepsilon \\Rightarrow \\varepsilon = L/2$ (Đề 2024.1 Câu 4). 2) Hỏi \"khảo sát THÊM bao nhiêu\" phải lấy $N_{\\min} - n_{\\text{ban đầu}}$ (Đề 2025.2 Câu 4b)!"
        }
      ]
    },
    {
      categoryId: "testing",
      title: "5. Kiểm định giả thuyết thống kê (Chuẩn MI2020)",
      items: [
        {
          name: "Kiểm định 1 Kỳ vọng μ (Z mẫu lớn/biết σ & Student T mẫu nhỏ)",
          latex: "$$U_{qs} = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n} \\quad (n > 30 \\text{ hoặc dùng } \\sigma) \\qquad T_{qs} = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n} \\sim t(n-1) \\quad (n \\le 30)$$",
          note: "Miền bác bỏ $W_\\alpha$: $H_1: \\mu > \\mu_0 \\Rightarrow (z_\\alpha; +\\infty)$; $H_1: \\mu < \\mu_0 \\Rightarrow (-\\infty; -z_\\alpha)$; $H_1: \\mu \\ne \\mu_0 \\Rightarrow |U_{qs}| > z_{\\alpha/2}$.",
          pitfall: "Kiểm tra kỹ xem đề cho $n \\le 30$ (như $n=20, 22, 28$) có biết $\\sigma$ hay không: biết $\\sigma$ dùng $Z$ (2021.3), chưa biết $\\sigma$ dùng Student $t(n-1)$ (2022.1, 2023.1)."
        },
        {
          name: "Kiểm định 1 Tỷ lệ p (mẫu lớn)",
          latex: "$$Z_{qs} = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1 - p_0)}{n}}}$$",
          note: "Dùng đúng giá trị giả thuyết $p_0(1-p_0)$ dưới mẫu số (KHÔNG dùng $f(1-f)$). Gặp ở Đề 2024.1 Câu 5(1) và Đề 2025.2 Câu 4d.",
          pitfall: "Đề 2025.2 Câu 4d hỏi \"có bằng 20% hay không\" là kiểm định **2 phía** ($|Z_{qs}| > z_{\\alpha/2}$)."
        },
        {
          name: "So sánh 2 Kỳ vọng mẫu nhỏ (Student-t, cùng phương sai)",
          latex: "$$S_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \\qquad T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}$$",
          note: "Bậc tự do $k = n_1 + n_2 - 2$. Kiểm định 2 phía ($H_1: \\mu_1 \\ne \\mu_2$): bác bỏ $H_0$ khi $|T_{qs}| > t_{\\alpha/2}(k)$.",
          pitfall: "BẪY CỰC GẮT ở Đề 2024.1 Đ3 & Đ4 Câu 5(2): đề cho phương sai mẫu **chưa hiệu chỉnh** $\\tilde{s}_1^2, \\tilde{s}_2^2$ $\\implies$ PHẢI nhân $s_i^2 = \\frac{n_i}{n_i - 1}\\tilde{s}_i^2$ trước khi thế vào $S_p^2$!"
        },
        {
          name: "So sánh 2 Tỷ lệ (Kiểm định Z gộp)",
          latex: "$$\\hat{p} = \\frac{m_1 + m_2}{n_1 + n_2}, \\qquad Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$",
          note: "Xuất hiện ở Đề 2021.3 (Đ1 & Đ2 Câu 5a) và Đề 2023.1 Câu 5b.",
          pitfall: "Đừng quên gộp tỷ lệ chung $\\hat{p} = (m_1+m_2)/(n_1+n_2)$ khi tính mẫu số!"
        }
      ]
    }
  ],

  criticalTables: {
    normal: [
      { alpha: "0,10", z: "1,282", phi: "0,900", use: "KTC 1 phía 90% / Kiểm định 1 phía α=10%" },
      { alpha: "0,05", z: "1,645", phi: "0,950", use: "KTC 1 phía 95% / Kiểm định 1 phía α=5%" },
      { alpha: "0,025", z: "1,960", phi: "0,975", use: "KTC 2 phía 95% / Kiểm định 2 phía α=5%" },
      { alpha: "0,02", z: "2,054", phi: "0,980", use: "KTC 2 phía 96% (Đề 2025.1 Đ2 Câu 4c)" },
      { alpha: "0,01", z: "2,326", phi: "0,990", use: "KTC 2 phía 98% / KTC 1 phía 99% / KĐ 1 phía α=1%" },
      { alpha: "0,005", z: "2,576", phi: "0,995", use: "KTC 2 phía 99% / Kiểm định 2 phía α=1%" },
      { alpha: "0,001", z: "3,090", phi: "0,999", use: "Kiểm định mức ý nghĩa rất nhỏ" }
    ],
    student: [
      { k: 11, a005: "1,796", a0025: "2,201", a001: "2,718", a0005: "3,106" },
      { k: 12, a005: "1,782", a0025: "2,179", a001: "2,681", a0005: "3,055" },
      { k: 14, a005: "1,761", a0025: "2,145", a001: "2,624", a0005: "2,977" },
      { k: 15, a005: "1,753", a0025: "2,131", a001: "2,606", a0005: "2,947" },
      { k: 19, a005: "1,729", a0025: "2,093", a001: "2,539", a0005: "2,861" },
      { k: 20, a005: "1,725", a0025: "2,086", a001: "2,528", a0005: "2,845" },
      { k: 21, a005: "1,721", a0025: "2,080", a001: "2,518", a0005: "2,831" },
      { k: 22, a005: "1,717", a0025: "2,074", a001: "2,508", a0005: "2,819" },
      { k: 27, a005: "1,703", a0025: "2,052", a001: "2,473", a0005: "2,771" },
      { k: 28, a005: "1,701", a0025: "2,048", a001: "2,467", a0005: "2,763" }
    ]
  },

  flashcards: [
    {
      id: "fc-1",
      category: "prob",
      front: "Cho $P(A), P(B)$ và $P(\\overline{A}B)$. Làm sao kiểm tra nhanh $A, B$ có xung khắc không và tính $P(A+B)$?",
      back: "Tính $P(AB) = P(B) - P(\\overline{A}B)$.\n- Nếu $P(AB) = 0$: xung khắc; $P(AB) \\ne 0$: **không xung khắc**.\n- $P(A + B) = P(A) + P(B) - P(AB)$."
    },
    {
      id: "fc-2",
      category: "prob",
      front: "Một máy kiểm tra có $P(L_1 \\mid A) = 0,9$ và $P(L_1 \\mid \\overline{A}) = 0,05$. Kiểm tra **2 lần độc lập** đều báo lỗi ($L = L_1 L_2$). Tính $P(L)$ như thế nào?",
      back: "KHÔNG được lấy $P(L_1)^2$! Phải dùng xác suất toàn phần:\n$$P(L) = P(A)\\cdot 0,9^2 + P(\\overline{A})\\cdot 0,05^2$$\nSau đó dùng Bayes: $P(A \\mid L) = \\frac{P(A)\\cdot 0,9^2}{P(L)}$."
    },
    {
      id: "fc-3",
      category: "prob",
      front: "Hệ thống song song gồm nhánh trên ($A$ nối tiếp $B$) và nhánh dưới ($C, D, E$ nối tiếp). Khi biết hệ hỏng ($\\overline{H}$), tính nhanh $P(A \\mid \\overline{H})$ thế nào?",
      back: "Vì $A$ hỏng $\\implies$ nhánh trên chắc chắn hỏng, nên $A \\cap \\overline{H} = A \\cap \\overline{D}$. Do đó $P(\\overline{D})$ triệt tiêu gọn:\n$$P(A \\mid \\overline{H}) = \\frac{P(A)P(\\overline{D})}{P(\\overline{T})P(\\overline{D})} = \\frac{P(A)}{P(\\overline{T})}$$"
    },
    {
      id: "fc-4",
      category: "prob",
      front: "Có $3$ kiện hàng, chọn ngẫu nhiên $1$ kiện rồi rút $2$ SP thấy đều loại A (biến cố $H$). Sau khi **trả lại kiện**, rút tiếp $1$ SP. Tính $P(K \\mid H)$ thế nào?",
      back: "Không được tính độc lập từng bước mà phải dùng hệ đầy đủ chọn kiện $A_i$:\n$$P(K \\mid H) = \\frac{P(KH)}{P(H)} = \\frac{\\sum_i P(A_i)P(H \\mid A_i)P(K \\mid A_i)}{\\sum_i P(A_i)P(H \\mid A_i)}$$"
    },
    {
      id: "fc-5",
      category: "rv1d",
      front: "Nếu $X$ có kỳ vọng $E(X)$ và phương sai $V(X)$, thì $Y = aX + b$ có kỳ vọng và phương sai bằng bao nhiêu?",
      back: "$$E(aX + b) = aE(X) + b, \\qquad V(aX + b) = a^2 V(X)$$\n(Ví dụ $Y = 2X + 5 \\implies V(Y) = 4V(X)$)."
    },
    {
      id: "fc-6",
      category: "rv1d",
      front: "Kỳ vọng và phương sai của phân phối Đều $X \\sim U[a, b]$ là gì?",
      back: "$$E(X) = \\frac{a+b}{2}, \\qquad V(X) = \\frac{(b-a)^2}{12}$$\n(Nhớ mẫu số phương sai là **12**!)."
    },
    {
      id: "fc-7",
      category: "rv1d",
      front: "Thời gian chờ $X \\sim \\mathrm{Exp}(\\lambda)$ có tính chất **không nhớ** nghĩa là gì? Ví dụ $\\lambda = 1/5$, đã chờ một lúc rồi, xác suất chờ thêm ít nhất $5$ phút nữa?",
      back: "Tính không nhớ: $$P(X \\ge t + s \\mid X > t) = P(X \\ge s) = e^{-\\lambda s}$$\nVới $\\lambda = 1/5, s = 5$: $P = e^{-1} \\approx 0,3679$ (không phụ thuộc đã chờ bao lâu!)."
    },
    {
      id: "fc-8",
      category: "rv1d",
      front: "Với $X$ liên tục trên $[1, 4]$ và $Y = [X]$ (phần nguyên), giá trị $P(Y = 4)$ bằng bao nhiêu?",
      back: "$$P(Y = 4) = P(X = 4) = 0$$\nvì xác suất tại một điểm đơn lẻ của biến ngẫu nhiên liên tục luôn bằng $0$!"
    },
    {
      id: "fc-9",
      category: "rv1d",
      front: "Trong Định lý Giới hạn Trung tâm (CLT), trung bình mẫu $\\overline{X} = \\frac{1}{n}\\sum_{i=1}^n X_i$ có phân phối xấp xỉ gì?",
      back: "$$\\overline{X} \\approx N\\!\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right) \\implies Z = \\frac{\\overline{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$$\nNhớ: mẫu số chuẩn hóa là $\\sqrt{\\sigma^2 / n} = \\sigma / \\sqrt{n}$."
    },
    {
      id: "fc-10",
      category: "rv1d",
      front: "Trong $n$ phép thử Bernoulli ($X \\sim B(n, p)$), số sản phẩm có khả năng cao nhất (Mode $X_0$) thỏa mãn bất đẳng thức nào?",
      back: "$$np - q \\le X_0 \\le np + p \\quad (\\text{với } q = 1 - p)$$\n(Ví dụ $n = 1000, p = 27/32 \\implies 843,59 \\le X_0 \\le 844,59 \\implies X_0 = 844$)."
    },
    {
      id: "fc-11",
      category: "rv2d",
      front: "Phân biệt điều kiện **Độc lập** và **Không tương quan** của hai BNN $(X, Y)$?",
      back: "- **Độc lập**: $P(X=x, Y=y) = P(X=x)P(Y=y)$ với **mọi** $(x, y)$.\n- **Không tương quan**: $\\mathrm{Cov}(X,Y) = 0 \\iff E(XY) = E(X)E(Y)$.\nĐộc lập $\\Rightarrow$ không tương quan, nhưng chiều ngược lại chưa chắc đúng!"
    },
    {
      id: "fc-12",
      category: "rv2d",
      front: "Công thức tính kỳ vọng có điều kiện $E(Y \\mid X = x)$ cho cặp BNN liên tục $(X, Y)$ và mẹo nhanh cho $P(X_1 < X_2)$ với hai biến mũ độc lập?",
      back: "- Liên tục: $f_X(x) = \\int f(x,y)\\,dy \\to f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)} \\to E(Y \\mid X=x) = \\int y\\,f_{Y|X}\\,dy$.\n- Hai biến mũ độc lập $X_1 \\sim \\mathrm{Exp}(\\lambda_1), X_2 \\sim \\mathrm{Exp}(\\lambda_2)$: $P(X_1 < X_2) = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$."
    },
    {
      id: "fc-13",
      category: "estimation",
      front: "Ước lượng nào **tốt hơn (hiệu quả hơn)** giữa hai ước lượng không chệch $\\theta_1$ và $\\theta_2$ của $\\mu$?",
      back: "Ước lượng có **phương sai nhỏ hơn**: $V(\\theta_1) < V(\\theta_2) \\implies \\theta_1$ hiệu quả hơn.\n(Trung bình mẫu $\\overline{X}$ luôn có $V(\\overline{X}) = \\sigma^2 / n$ nhỏ nhất trong các tổ hợp tuyến tính không chệch)."
    },
    {
      id: "fc-14",
      category: "estimation",
      front: "Cụm từ **\"cận trên\" / \"tỷ lệ tối đa\"** và **\"cận dưới\" / \"tỷ lệ tối thiểu\"** với độ tin cậy $95\\%$ dùng giá trị $z$ nào?",
      back: "Đây là **Khoảng tin cậy 1 phía** $\\implies$ dùng $z_\\alpha = z_{0,05} = \\mathbf{1,645}$ (KHÔNG phải $1,96$!).\n- Tối đa: $+ z_\\alpha \\cdot SE$\n- Tối thiểu: $- z_\\alpha \\cdot SE$"
    },
    {
      id: "fc-15",
      category: "estimation",
      front: "Đề bài yêu cầu \"chiều rộng khoảng tin cậy đối xứng không lớn hơn $L$\" (vd $L = 6$ giờ). Sai số $\\varepsilon$ là bao nhiêu?",
      back: "Chiều rộng khoảng tin cậy đối xứng là $L = 2\\varepsilon \\implies \\varepsilon \\le \\frac{L}{2}$ (vd $\\varepsilon \\le 3$ giờ).\nSau đó giải $n \\ge \\left(\\frac{z_{\\alpha/2}\\cdot \\sigma}{\\varepsilon}\\right)^2$ và làm tròn LÊN."
    },
    {
      id: "fc-16",
      category: "estimation",
      front: "Đề hỏi: Đã khảo sát $n = 100$ sản phẩm, cần khảo sát **THÊM** bao nhiêu sản phẩm để sai số tỷ lệ $\\le 0,06$?",
      back: "Tính tổng cỡ mẫu cần thiết $N \\ge \\frac{z_{\\alpha/2}^2 f(1-f)}{\\varepsilon^2}$ (làm tròn lên thành $N$), rồi **TRỪ đi số đã khảo sát**:\n$$n_{\\text{thêm}} = N - 100$$"
    },
    {
      id: "fc-17",
      category: "testing",
      front: "5 giá trị tới hạn phân phối chuẩn tắc $z_\\alpha$ phải thuộc lòng khi đi thi MI2020 HUST?",
      back: "- $z_{0,05} = \\mathbf{1,645}$ (KTC 1 phía 95% / KĐ 1 phía 5%)\n- $z_{0,025} = \\mathbf{1,960}$ (KTC 2 phía 95% / KĐ 2 phía 5%)\n- $z_{0,02} = \\mathbf{2,054}$ (KTC 2 phía 96%)\n- $z_{0,01} = \\mathbf{2,326}$ (KTC 2 phía 98% / KĐ 1 phía 1%)\n- $z_{0,005} = \\mathbf{2,576}$ (KTC 2 phía 99% / KĐ 2 phía 1%)"
    },
    {
      id: "fc-18",
      category: "testing",
      front: "Trong kiểm định 1 tỷ lệ $H_0: p = p_0$, mẫu số của $Z_{qs}$ dùng $p_0(1-p_0)$ hay $f(1-f)$?",
      back: "Dùng **$p_0(1 - p_0)$** vì ta đang tính dưới giả sử $H_0$ đúng:\n$$Z_{qs} = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1-p_0)}{n}}}$$\n(Ngược lại, khoảng tin cậy cho $p$ mới dùng $f(1-f)$)."
    },
    {
      id: "fc-19",
      category: "testing",
      front: "Khi đề MI2020 cho phương sai mẫu **chưa hiệu chỉnh** $\\tilde{s}_1^2, \\tilde{s}_2^2$ trong bài so sánh 2 kỳ vọng Student ($n_1, n_2 < 30$), phải làm bước nào đầu tiên?",
      back: "Phải quy đổi sang **phương sai mẫu hiệu chỉnh** trước khi tính $S_p^2$:\n$$s_1^2 = \\frac{n_1}{n_1 - 1}\\tilde{s}_1^2, \\qquad s_2^2 = \\frac{n_2}{n_2 - 1}\\tilde{s}_2^2$$\nSau đó mới tính $S_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$ (chú ý $(n_i-1)s_i^2 = n_i\\tilde{s}_i^2$!)."
    },
    {
      id: "fc-20",
      category: "testing",
      front: "Khi so sánh 2 tỷ lệ ($H_0: p_1 = p_2$), mẫu số của $Z_{qs}$ tính tỷ lệ gộp $\\hat{p}$ như thế nào?",
      back: "$$\\hat{p} = \\frac{m_1 + m_2}{n_1 + n_2}, \\quad Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$"
    }
  ]
};
