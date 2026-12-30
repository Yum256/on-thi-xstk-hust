// Domain blueprint, formulas, critical value tables, and flashcards derived from 27 HUST XSTK final exams
window.XSTK_STUDY = {
  categories: [
    {
      id: "prob",
      shortName: "Dạng 1: Xác suất & Bayes",
      name: "Xác suất biến cố, Hệ thống & Công thức Bayes",
      badgeClass: "badge-crimson",
      weight: "2,0 – 3,0 điểm (Câu 1)",
      frequency: "27/27 đề (100%)",
      signals: "Tính $P(A+B)$, xung khắc, hệ nối tiếp/song song, máy báo lỗi / IDS độ nhạy–độ đặc hiệu, lấy không hoàn lại, xác suất có điều kiện $P(A \\mid B)$, tìm $n_{\\min}$ để có ít nhất 1 biến cố xảy ra.",
      pitfalls: "Nhầm $P(A \\mid B)$ với $P(AB)$; quên biến cố đối \"ít nhất 1\" $= 1 - P(\\text{không cái nào})$; quên kiểm tra 2 lần độc lập phải nhân xác suất có điều kiện ($0,9^2$ và $0,05^2$)."
    },
    {
      id: "rv1d",
      shortName: "Dạng 2: BNN 1 chiều & CLT",
      name: "Biến ngẫu nhiên 1 chiều, Hàm mật độ & CLT",
      badgeClass: "badge-teal",
      weight: "2,0 – 2,5 điểm (Câu 2)",
      frequency: "27/27 đề (100%)",
      signals: "Tìm hằng số $k$ từ $\\int f(x)dx = 1$; phân phối Poisson, Mũ (tính không nhớ), Hình học, Siêu bội (1 hoặc 2 lô); biến đổi tuyến tính $Y = aX + b$; hàm phần nguyên $Y = [X]$; xấp xỉ chuẩn / CLT.",
      pitfalls: "Quên bình phương hệ số khi tính $V(aX + b) = a^2 V(X)$; nhầm $P(X = 4) = 0$ với BNN liên tục; nhầm $\\sigma_{\\overline{X}} = \\sigma / \\sqrt{n}$ với $\\sigma^2 / n$."
    },
    {
      id: "rv2d",
      shortName: "Dạng 3: BNN 2 chiều (X, Y)",
      name: "Biến ngẫu nhiên 2 chiều rời rạc & liên tục",
      badgeClass: "badge-purple",
      weight: "2,0 điểm (Câu 3 MI2020/E)",
      frequency: "13/13 đề MI2020 & MI2020E",
      signals: "Bảng phân phối đồng thời tìm $p_1, p_2$ độc lập, $c$ không tương quan, $E(X \\mid Y=y)$; hàm xác suất $p_{X,Y}(x,y)$; hai biến mũ tính $P(X_1 < X_2)$; hàm mật độ $f(x,y)$ trên miền tam giác tính $E(Y \\mid X = x)$.",
      pitfalls: "Xác định sai cận tích phân khi chia miền ($0 < u < 1$ và $1 < u < 4$, hoặc $0 < 2y < x < 1$); nhầm điều kiện không tương quan $\\mathrm{Cov}(X,Y)=0$ với độc lập."
    },
    {
      id: "estimation",
      shortName: "Dạng 4: Ước lượng & KTC",
      name: "Ước lượng điểm, Khoảng tin cậy & Cỡ mẫu",
      badgeClass: "badge-blue",
      weight: "2,0 – 3,0 điểm (Câu 3–4)",
      frequency: "27/27 đề (100%)",
      signals: "Ước lượng hợp lý cực đại (MLE), ước lượng không chệch/hiệu quả; khoảng tin cậy đối xứng vs một phía (tối đa/tối thiểu) cho $\\mu$ (chuẩn hoặc Student) và $p$; cỡ mẫu tối thiểu $n_{\\min}$.",
      pitfalls: "Dùng nhầm $z_{\\alpha/2}$ cho KTC 1 phía (phải dùng $z_\\alpha$!); quên chia đôi chiều rộng $L = 2\\varepsilon \\Rightarrow \\varepsilon = L/2$; quên trừ $n$ ban đầu khi đề hỏi \"cần khảo sát THÊM bao nhiêu\"."
    },
    {
      id: "testing",
      shortName: "Dạng 5: Kiểm định giả thuyết",
      name: "Kiểm định giả thuyết thống kê (1 mẫu & 2 mẫu)",
      badgeClass: "badge-amber",
      weight: "2,0 – 3,0 điểm (Câu 4–5)",
      frequency: "27/27 đề (100%)",
      signals: "Kiểm định $\\mu > \\mu_0$, $\\mu < \\mu_0$, $\\mu \\ne \\mu_0$ (mẫu lớn $Z$ & mẫu nhỏ Student $T$); sai lầm loại II $\\beta(\\mu,\\alpha)$; kiểm định 1 tỷ lệ; so sánh 2 kỳ vọng ($Z$ và Student $S_p^2$); so sánh 2 tỷ lệ.",
      pitfalls: "Chọn nhầm miền bác bỏ 1 phía ($z_\\alpha$) vs 2 phía ($z_{\\alpha/2}$); quên đổi phương sai chưa hiệu chỉnh $\\tilde{s}^2$ sang $s^2 = \\frac{n}{n-1}\\tilde{s}^2$; tính sai bậc tự do $k = n_1 + n_2 - 2$."
    }
  ],

  blueprints: {
    MI2020: {
      title: "Cấu trúc chuẩn đề MI2020 (3 tín chỉ — 90 phút)",
      summary: "Gồm 4 hoặc 5 câu tự luận (mỗi câu ~2 điểm). Luôn có đầy đủ cả 5 mảng: Xác suất, BNN 1D, BNN 2D, Ước lượng và Kiểm định. Đề 2025 gộp Ước lượng + Kiểm định vào Câu 4 (4 ý a,b,c,d).",
      slots: [
        { num: "Câu 1", time: "~15 phút", pts: "2,0 đ", title: "Xác suất & Công thức Bayes", desc: "Đại số biến cố / Hệ thống nối tiếp-song song / Xác suất toàn phần & Bayes (kiểm tra 2 lần độc lập)." },
        { num: "Câu 2", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 1 chiều", desc: "Hàm mật độ $f(x)$ tìm $k$, $E(X)$, phần nguyên $[X]$, phân phối đều + CLT, hoặc siêu bội." },
        { num: "Câu 3", time: "~18 phút", pts: "2,0 đ", title: "Biến ngẫu nhiên 2 chiều (X, Y)", desc: "Kiểm tra độc lập / không tương quan, tính $P(X+Y<k)$, tìm $c$, mật độ biên và $E(Y \\mid X=x)$." },
        { num: "Câu 4", time: "~20 phút", pts: "2,0 đ", title: "Ước lượng & Khoảng tin cậy", desc: "Ước lượng không chệch/hiệu quả, KTC 2 phía / 1 phía cho $\\mu, p$, cỡ mẫu tối thiểu $n_{\\min}$." },
        { num: "Câu 5", time: "~15 phút", pts: "2,0 đ", title: "Kiểm định giả thuyết", desc: "Kiểm định 1 kỳ vọng ($U$), 1 tỷ lệ ($Z$), hoặc so sánh 2 kỳ vọng mẫu nhỏ (Student $T$, $S_p^2$)." }
      ]
    },
    MI2021: {
      title: "Cấu trúc chuẩn đề MI2021 (2 tín chỉ — 90 phút)",
      summary: "Gồm 4 câu tự luận (tổng 10 điểm, không thi BNN 2 chiều phức tạp). Trọng tâm lớn hơn ở Câu 1 (Xác suất/Nhị thức), Câu 2 (Siêu bội/bảng phân phối) và Thống kê (Ước lượng + Kiểm định).",
      slots: [
        { num: "Câu 1", time: "~20 phút", pts: "2,5–3,0 đ", title: "Xác suất biến cố & Nhị thức", desc: "Biến cố giao/hợp/điều kiện hoặc phân phối Nhị thức $B(n,p)$, tìm $n_{\\min}$ với xác suất $\\ge 98\\%$." },
        { num: "Câu 2", time: "~20 phút", pts: "2,0–2,5 đ", title: "BNN rời rạc & Siêu bội", desc: "Rút sản phẩm từ 2 kiện/lô hàng, lập bảng phân phối xác suất, tính $E(Y), \\mathrm{Var}(Y)$ với $Y = aX+b$." },
        { num: "Câu 3", time: "~22 phút", pts: "2,0–3,0 đ", title: "Khoảng tin cậy (μ và p)", desc: "Xử lý bảng tần số ($n=100$), tìm KTC đối xứng 95% cho $\\mu$ và KTC đối xứng / 1 phía cho tỷ lệ $p$." },
        { num: "Câu 4", time: "~22 phút", pts: "2,0–3,0 đ", title: "Kiểm định giả thuyết", desc: "Kiểm định 1 kỳ vọng ($\\mu < \\mu_0$), kiểm định 1 tỷ lệ ($p = p_0$) và so sánh 2 tỷ lệ ($p_1 < p_2$)." }
      ]
    }
  },

  formulaGroups: [
    {
      categoryId: "prob",
      title: "1. Xác suất biến cố, Toàn phần & Công thức Bayes",
      items: [
        {
          name: "Công thức cộng & phân tách biến cố",
          latex: "$$P(A + B) = P(A) + P(B) - P(AB), \\quad P(B) = P(AB) + P(\\overline{A}B)$$",
          note: "Hai biến cố $A, B$ xung khắc $\\iff P(AB) = 0$. Quy tắc De Morgan: $P(\\overline{A}\\overline{B}) = 1 - P(A + B)$.",
          pitfall: "Đề 2024.1 và 2024.2 rất hay cho sẵn $P(A), P(B), P(\\overline{A}B)$ để tìm $P(AB) = P(B) - P(\\overline{A}B)$."
        },
        {
          name: "Hệ thống nối tiếp & song song độc lập",
          latex: "$$P(\\text{nối tiếp}) = \\prod_{i=1}^k p_i, \\quad P(\\text{song song}) = 1 - \\prod_{j=1}^m (1 - P_{\\text{nhánh } j})$$",
          note: "Mẹo: Nhánh nối tiếp hoạt động khi TẤT CẢ đều tốt; hệ song song hỏng khi TẤT CẢ các nhánh đều hỏng.",
          pitfall: "Đề 2025.1 Câu 1: Khi tính $P(A \\mid \\overline{H})$, để ý $A$ hỏng $\\Rightarrow$ nhánh trên chắc chắn hỏng nên $A \\cap \\overline{H} = A \\cap \\overline{D}$."
        },
        {
          name: "Công thức Xác suất toàn phần & Bayes",
          latex: "$$P(L) = \\sum_i P(H_i)P(L \\mid H_i), \\quad P(H_k \\mid L) = \\frac{P(H_k)P(L \\mid H_k)}{P(L)}$$",
          note: "Kiểm tra 2 lần độc lập đều báo lỗi ($L = L_1 \\cap L_2$): $P(L \\mid A) = P(L_1 \\mid A)^2$ và $P(L \\mid \\overline{A}) = P(L_1 \\mid \\overline{A})^2$.",
          pitfall: "Đừng nhầm $P(L_1 \\cap L_2) = P(L_1)^2$! Hai lần kiểm tra chỉ độc lập CÓ ĐIỀU KIỆN khi biết trước sản phẩm lỗi hay không lỗi."
        },
        {
          name: "Phân phối Nhị thức B(n, p) & bài toán tìm n tối thiểu",
          latex: "$$P(X = k) = C_n^k p^k (1-p)^{n-k}, \\quad P(X \\ge 1) = 1 - (1-p)^n \\ge \\gamma \\implies n \\ge \\frac{\\ln(1-\\gamma)}{\\ln(1-p)}$$",
          note: "Số có khả năng cao nhất (Mode $X_0$): $np - q \\le X_0 \\le np + p$ (Đề 2025.1 Câu 2b).",
          pitfall: "Khi chia cho $\\ln(1-p) < 0$ nhớ đổi chiều bất đẳng thức và luôn làm tròn LÊN số nguyên gần nhất."
        }
      ]
    },
    {
      categoryId: "rv1d",
      title: "2. Biến ngẫu nhiên 1 chiều, Phân phối & CLT",
      items: [
        {
          name: "Điều kiện chuẩn hóa, Kỳ vọng & Phương sai",
          latex: "$$\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1, \\quad E(X) = \\int x f(x)\\,dx, \\quad V(X) = E(X^2) - [E(X)]^2$$",
          note: "Biến đổi tuyến tính $Y = aX + b$: $E(Y) = aE(X) + b$ và $V(Y) = a^2 V(X)$.",
          pitfall: "Trong Đề 2023.2 Câu 2: $Y = 1 - 2X \\implies V(Y) = (-2)^2 V(X) = 4V(X)$ (không có dấu trừ!)."
        },
        {
          name: "Phân phối Đều U[a, b] & Siêu bội H(N, M, n)",
          latex: "$$U[a,b]: E(X)=\\frac{a+b}{2},\\; V(X)=\\frac{(b-a)^2}{12} \\qquad H(N,M,n): P(X=k)=\\frac{C_M^k C_{N-M}^{n-k}}{C_N^n},\\; E(X)=n\\frac{M}{N}$$",
          note: "Với $X = X_1 + X_2$ rút từ 2 lô hàng (Đề 2024.2 Đ2), dùng ngay tính cộng tính $E(X) = E(X_1) + E(X_2)$ cực nhanh!",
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
      title: "3. Biến ngẫu nhiên 2 chiều (X, Y)",
      items: [
        {
          name: "Độc lập & Không tương quan",
          latex: "$$\\text{Độc lập: } p(x,y) = p_X(x)p_Y(y) \\; \\forall x,y \\qquad \\text{Không tương quan: } \\mathrm{Cov}(X,Y) = E(XY) - E(X)E(Y) = 0$$",
          note: "Độc lập $\\implies$ Không tương quan, nhưng chiều ngược lại KHÔNG luôn đúng (Đề 2024.2 Câu 3).",
          pitfall: "Khi kiểm tra độc lập bằng bảng phân phối đồng thời, kiểm tra thêm tổng xác suất $\\sum p_{ij} = 1$ để rút ẩn $p_1 + p_2$."
        },
        {
          name: "Mật độ biên, Mật độ điều kiện & Kỳ vọng có điều kiện",
          latex: "$$f_X(x) = \\int_{-\\infty}^{+\\infty} f(x,y)\\,dy, \\quad f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)}, \\quad E(Y \\mid X=x) = \\int y\\,f_{Y|X}(y|x)\\,dy$$",
          note: "Nếu $f_{Y|X}(y|x) = \\frac{1}{x}$ trên $(0, x)$ thì $Y \\mid (X=x) \\sim U[0, x] \\implies E(Y \\mid X=x) = \\frac{x}{2}$ (Đề 2025.2 Câu 3).",
          pitfall: "Khi tích phân trên miền đều $D = \\{0<u<4, v>0, u-1<v<u+1\\}$, nhớ tách $0<u<1$ ($v \\in (0, u+1)$) và $1<u<4$ ($v \\in (u-1, u+1)$)."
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
          note: "Mẫu ngẫu nhiên $X_1, \\dots, X_n$ độc lập cùng phân phối nên $V(\\sum c_i X_i) = \\sigma^2 \\sum c_i^2$.",
          pitfall: "Nhớ $(-1)^2 = +1$ khi tính $V(3X_1 - X_5 + X_9) = (9 + 1 + 1)\\sigma^2 = 11\\sigma^2$ (Đề 2024.1 Đ3 Câu 4)."
        },
        {
          name: "Khoảng tin cậy cho Kỳ vọng μ (đã biết σ hoặc n > 30)",
          latex: "$$\\text{2 phía: } \\overline{x} \\pm z_{\\alpha/2}\\frac{s}{\\sqrt{n}} \\qquad \\text{Cận trên (tối đa): } \\mu \\le \\overline{x} + z_\\alpha\\frac{s}{\\sqrt{n}} \\qquad \\text{Cận dưới (tối thiểu): } \\mu \\ge \\overline{x} - z_\\alpha\\frac{s}{\\sqrt{n}}$$",
          note: "Nếu biết $\\sigma$ (như bài bóng đèn $n=20, \\sigma=25$), thay $s$ bằng $\\sigma$. Nếu chưa biết $\\sigma$ và $n \\le 30$, thay $z$ bằng $t(n-1)$.",
          pitfall: "Khoảng tin cậy 1 phía (cận trên / cận dưới) dùng $z_\\alpha$ (vd: $95\\% \\to z_{0,05}=1,645$), KHÔNG dùng $z_{\\alpha/2} = 1,96$!"
        },
        {
          name: "Khoảng tin cậy cho Tỷ lệ p & Kích thước mẫu tối thiểu",
          latex: "$$\\text{2 phía: } f \\pm z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}} \\qquad n_{\\mu} \\ge \\left(\\frac{z_{\\alpha/2}\\cdot s}{\\varepsilon}\\right)^2 \\qquad N_p \\ge \\frac{z_{\\alpha/2}^2\\,f(1-f)}{\\varepsilon^2}$$",
          note: "Tỷ lệ tối đa: $(0;\\; f + z_\\alpha\\sqrt{\\frac{f(1-f)}{n}})$; Tỷ lệ tối thiểu: $(f - z_\\alpha\\sqrt{\\frac{f(1-f)}{n}};\\; 1)$.",
          pitfall: "1) Chiều rộng $L = 2\\varepsilon \\Rightarrow \\varepsilon = L/2$. 2) Hỏi \"khảo sát THÊM bao nhiêu\" thì phải lấy $N_{\\min} - n_{\\text{ban đầu}}$ (Đề 2025.2 Câu 4b)!"
        }
      ]
    },
    {
      categoryId: "testing",
      title: "5. Kiểm định giả thuyết thống kê (4 dạng chuẩn HUST)",
      items: [
        {
          name: "Kiểm định 1 Kỳ vọng μ (mẫu lớn n > 30 hoặc biết σ)",
          latex: "$$U_{qs} = \\frac{\\overline{x} - \\mu_0}{s}\\sqrt{n}$$",
          note: "Miền bác bỏ $W_\\alpha$: $H_1: \\mu > \\mu_0 \\Rightarrow (z_\\alpha; +\\infty)$; $H_1: \\mu < \\mu_0 \\Rightarrow (-\\infty; -z_\\alpha)$; $H_1: \\mu \\ne \\mu_0 \\Rightarrow |U_{qs}| > z_{\\alpha/2}$.",
          pitfall: "Nếu $U_{qs} \\in W_\\alpha$: Bác bỏ $H_0$ (có cơ sở chấp nhận $H_1$). Nếu $U_{qs} \\notin W_\\alpha$: Chưa có cơ sở bác bỏ $H_0$."
        },
        {
          name: "Kiểm định 1 Tỷ lệ p (mẫu lớn)",
          latex: "$$Z_{qs} = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1 - p_0)}{n}}}$$",
          note: "Dùng đúng giá trị giả thuyết $p_0(1-p_0)$ dưới mẫu số (KHÔNG dùng $f(1-f)$).",
          pitfall: "Đề 2025.2 Câu 4d, 2024.1 Câu 5(1), 2023.2 Câu 4b đều kiểm tra dạng này."
        },
        {
          name: "So sánh 2 Kỳ vọng mẫu nhỏ (Student-t, cùng phương sai)",
          latex: "$$S_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \\qquad T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}$$",
          note: "Bậc tự do $k = n_1 + n_2 - 2$. Kiểm định 2 phía ($H_1: \\mu_1 \\ne \\mu_2$): bác bỏ $H_0$ khi $|T_{qs}| > t_{\\alpha/2}(k)$.",
          pitfall: "Đề 2024.1 Đ3 & Đ4 Câu 5(2): $n_1=13, n_2=16 \\implies k = 27$, tra $t_{0,025}(27) = 2,052$."
        },
        {
          name: "So sánh 2 Tỷ lệ (Kiểm định Z gộp)",
          latex: "$$\\hat{p} = \\frac{m_1 + m_2}{n_1 + n_2}, \\qquad Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$",
          note: "Kiểm định $H_1: p_1 < p_2$ dùng miền bác bỏ phía trái $(-\\infty; -z_\\alpha)$ (Đề 2023.2 Câu 4a).",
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
      { alpha: "0,01", z: "2,326", phi: "0,990", use: "KTC 2 phía 98% / KTC 1 phía 99% / KĐ 1 phía α=1%" },
      { alpha: "0,005", z: "2,576", phi: "0,995", use: "KTC 2 phía 99% / Kiểm định 2 phía α=1%" },
      { alpha: "0,001", z: "3,090", phi: "0,999", use: "Kiểm định mức ý nghĩa rất nhỏ" }
    ],
    student: [
      { k: 12, a005: "1,782", a0025: "2,179", a001: "2,681", a0005: "3,055" },
      { k: 14, a005: "1,761", a0025: "2,145", a001: "2,624", a0005: "2,977" },
      { k: 15, a005: "1,753", a0025: "2,131", a001: "2,602", a0005: "2,947" },
      { k: 19, a005: "1,729", a0025: "2,093", a001: "2,539", a0005: "2,861" },
      { k: 20, a005: "1,725", a0025: "2,086", a001: "2,528", a0005: "2,845" },
      { k: 21, a005: "1,721", a0025: "2,080", a001: "2,518", a0005: "2,831" },
      { k: 22, a005: "1,717", a0025: "2,074", a001: "2,508", a0005: "2,819" },
      { k: 27, a005: "1,703", a0025: "2,052", a001: "2,473", a0005: "2,771" },
      { k: 28, a005: "1,701", a0025: "2,048", a001: "2,467", a0005: "2,763" },
      { k: 29, a005: "1,699", a0025: "2,045", a001: "2,462", a0005: "2,756" },
      { k: 38, a005: "1,686", a0025: "2,024", a001: "2,429", a0005: "2,712" }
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
      front: "Hệ thống song song gồm nhánh trên ($A$ nối tiếp $B$) và nhánh dưới ($C, D, E$ nối tiếp). Khi biết hệ hỏng ($\\overline{H}$), biến cố $A \\cap \\overline{H}$ rút gọn thành gì?",
      back: "Vì $A$ hỏng $\\implies$ nhánh trên chắc chắn hỏng, nên hệ hỏng khi và chỉ khi **nhánh dưới cũng hỏng**:\n$$A \\cap \\overline{H} = A \\cap \\overline{D} \\implies P(A \\cap \\overline{H}) = P(A) \\cdot P(\\overline{D})$$"
    },
    {
      id: "fc-4",
      category: "prob",
      front: "Tìm số người tối thiểu $n$ cần kiểm tra để xác suất có **ít nhất 1 người** mắc bệnh ($p = 0,06$) không nhỏ hơn $98\\%$?",
      back: "Lấy biến cố đối:\n$$1 - (1-p)^n \\ge 0,98 \\iff 0,94^n \\le 0,02 \\iff n \\ge \\frac{\\ln(0,02)}{\\ln(0,94)} \\approx 63,22 \\implies n_{\\min} = 64$$"
    },
    {
      id: "fc-5",
      category: "rv1d",
      front: "Nếu $X$ có kỳ vọng $E(X)$ và phương sai $V(X)$, thì $Y = aX + b$ có kỳ vọng và phương sai bằng bao nhiêu?",
      back: "$$E(aX + b) = aE(X) + b, \\qquad V(aX + b) = a^2 V(X)$$\n(Ví dụ $Y = 1 - 2X \\implies V(Y) = 4V(X)$)."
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
      front: "Kỳ vọng của phân phối Siêu bội $H(N, M, n)$ (rút $n$ sản phẩm từ $N$ sản phẩm có $M$ loại A) là gì?",
      back: "$$E(X) = n \\cdot \\frac{M}{N}$$\nCực nhanh khi tính số sản phẩm tốt trung bình từ nhiều lô hàng: $E(X_1 + X_2) = n_1\\frac{M_1}{N_1} + n_2\\frac{M_2}{N_2}$."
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
      back: "$$np - q \\le X_0 \\le np + p \\quad (\\text{với } q = 1 - p)$$\n(Ví dụ $n = 1000, p = 0,5 \\implies 499,5 \\le X_0 \\le 500,5 \\implies X_0 = 500$)."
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
      front: "Công thức tính kỳ vọng có điều kiện $E(Y \\mid X = x)$ cho cặp BNN liên tục $(X, Y)$?",
      back: "Bước 1: $f_X(x) = \\int f(x,y)\\,dy$.\nBước 2: $f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)}$.\nBước 3: $E(Y \\mid X=x) = \\int y\\,f_{Y|X}(y|x)\\,dy$."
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
      front: "4 giá trị tới hạn phân phối chuẩn tắc $z_\\alpha$ phải thuộc lòng khi đi thi HUST?",
      back: "- $z_{0,05} = \\mathbf{1,645}$ (KTC 1 phía 95% / KĐ 1 phía 5%)\n- $z_{0,025} = \\mathbf{1,960}$ (KTC 2 phía 95% / KĐ 2 phía 5%)\n- $z_{0,01} = \\mathbf{2,326}$ (KTC 2 phía 98% / KĐ 1 phía 1%)\n- $z_{0,005} = \\mathbf{2,576}$ (KTC 2 phía 99% / KĐ 2 phía 1%)"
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
      front: "Khi so sánh 2 kỳ vọng mẫu nhỏ ($n_1, n_2 < 30$, hai tổng thể chuẩn cùng phương sai), dùng tiêu chuẩn kiểm định nào và bậc tự do bao nhiêu?",
      back: "Dùng thống kê Student $T$ với phương sai gộp $S_p^2$ và bậc tự do $k = n_1 + n_2 - 2$:\n$$S_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \\quad T_{qs} = \\frac{\\overline{x}_1 - \\overline{x}_2}{S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}$$"
    },
    {
      id: "fc-20",
      category: "testing",
      front: "Khi so sánh 2 tỷ lệ ($H_0: p_1 = p_2$), mẫu số của $Z_{qs}$ tính tỷ lệ gộp $\\hat{p}$ như thế nào?",
      back: "$$\\hat{p} = \\frac{m_1 + m_2}{n_1 + n_2}, \\quad Z_{qs} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$"
    }
  ]
};
