/**
 * 國中教育會考歷屆練習區 — 111 年國中教育會考完整 25 題題庫
 * ------------------------------------------------------------------
 * 111 年試題、解答與詳解完全依據官方試題本（111P_Math.pdf）與詳解（111年會考數學科詳解_數位版.pdf）建置，
 * 所有含圖形之題目皆以高解析 SVG 向量圖或 HTML 表格重現。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "111-Q01",
    year: "111",
    number: 1,
    unitId: "grade7-integers",
    unitName: "七上：數線與絕對值",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "圖（一）數線上的 $A$、$B$、$C$、$D$ 四點所表示的數分別為 $a$、$b$、$c$、$d$，且 $O$ 為原點。根據圖中各點的位置判斷，下列何者的值最小？",
    svg: `<svg viewBox="0 0 300 75" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="30" x2="285" y2="30" stroke="#1e293b" stroke-width="2"/>
      <polygon points="285,30 278,26 278,34" fill="#1e293b"/>
      <!-- Points C, D, O, A, B -->
      <circle cx="48" cy="30" r="3" fill="#1e293b"/>
      <circle cx="105" cy="30" r="3" fill="#1e293b"/>
      <circle cx="158" cy="30" r="3" fill="#dc2626"/>
      <circle cx="176" cy="30" r="3" fill="#1e293b"/>
      <circle cx="242" cy="30" r="3" fill="#1e293b"/>
      <!-- Top labels -->
      <text x="43" y="20" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="100" y="20" font-size="12" font-weight="bold" font-style="italic">D</text>
      <text x="153" y="20" font-size="12" font-weight="bold" font-style="italic" fill="#dc2626">O</text>
      <text x="172" y="20" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="237" y="20" font-size="12" font-weight="bold" font-style="italic">B</text>
      <!-- Bottom labels -->
      <text x="44" y="47" font-size="12" font-style="italic">c</text>
      <text x="101" y="47" font-size="12" font-style="italic">d</text>
      <text x="173" y="47" font-size="12" font-style="italic">a</text>
      <text x="238" y="47" font-size="12" font-style="italic">b</text>
      <text x="132" y="67" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: { A: "$|a|$", B: "$|b|$", C: "$|c|$", D: "$|d|$" },
    answer: "A",
    trapHint: "絕對值的幾何意義是「數線上該點與原點 $O$ 的距離」，所以離原點 $O$ 越近，絕對值越小。",
    solution: "絕對值代表點到原點 $O$ 的距離。由圖（一）可知 $A$ 點距離原點 $O$ 最近，因此 $|a|$ 的值最小，故選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q02",
    year: "111",
    number: 2,
    unitId: "grade8-poly",
    unitName: "八上：多項式的除法",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "計算多項式 $6x^2 + 4x$ 除以 $2x^2$ 後，得到的餘式為何？",
    svg: "",
    options: { A: "$2$", B: "$4$", C: "$2x$", D: "$4x$" },
    answer: "D",
    trapHint: "不要將餘式再除以 $2x^2$ 的係數！$6x^2 \\div 2x^2 = 3$ 之後，剩下的 $4x$ 次數低於除式 $2x^2$，即為餘式。",
    solution: "$6x^2 + 4x = 2x^2 \\cdot 3 + 4x$，因為 $4x$ 的次數小於 $2x^2$ 的次數，故商式為 $3$，餘式為 $4x$，選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q03",
    year: "111",
    number: 3,
    unitId: "grade7-operations",
    unitName: "七上：質因數分解",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "下列何者為 $156$ 的質因數？",
    svg: "",
    options: { A: "$11$", B: "$12$", C: "$13$", D: "$14$" },
    answer: "C",
    trapHint: "$12$ 雖然是 $156$ 的因數（$156 = 12 \\times 13$），但 $12$ 不是質數，題目問的是「質因數」！",
    solution: "將 $156$ 質因數分解：$156 = 2^2 \\times 3 \\times 13$，故質因數有 $2, 3, 13$，選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q04",
    year: "111",
    number: 4,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形展開圖與體積",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（二）為一個長方體的展開圖，且長方體的底面為正方形。根據圖中標示的長度，求此長方體的體積為何？",
    svg: `<svg viewBox="0 0 220 205" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 4 side rectangles: each width=28, height=100, starting at x=55, y=45 -->
      <rect x="55" y="45" width="28" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="83" y="45" width="28" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="111" y="45" width="28" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="139" y="45" width="28" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Top & bottom square flaps on the first rectangle -->
      <rect x="55" y="17" width="28" height="28" fill="#dbeafe" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="55" y="145" width="28" height="28" fill="#dbeafe" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Length brackets: 12 across the right 3 rectangles -->
      <path d="M 83 40 Q 125 25 167 40" fill="none" stroke="#475569" stroke-width="1.2"/>
      <text x="125" y="27" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">12</text>
      <!-- Height bracket: 22 along left edge -->
      <path d="M 50 17 Q 32 95 50 173" fill="none" stroke="#475569" stroke-width="1.2"/>
      <text x="27" y="100" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">22</text>
      <text x="110" y="195" font-size="11" text-anchor="middle" fill="#475569">圖（二）</text>
    </svg>`,
    options: { A: "$144$", B: "$224$", C: "$264$", D: "$300$" },
    answer: "B",
    trapHint: "注意 $12$ 是「右邊 $3$ 個」長方形的寬度總和（而非 $4$ 個），$22$ 則包含「高 $+$ 兩個正方形邊長」。",
    solution: "因底面為正方形，右側 $3$ 個側面寬度皆等於底面邊長，故底面邊長 $= 12 \\div 3 = 4$。長方體的高 $= 22 - 4 \\times 2 = 14$。體積 $= 4 \\times 4 \\times 14 = 224$，故選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q05",
    year: "111",
    number: 5,
    unitId: "grade7-operations",
    unitName: "七上：分數的四則運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $\\dfrac{9}{22} + \\dfrac{11}{18} - \\left(\\dfrac{23}{22} - \\dfrac{7}{18}\\right)$ 之值為何？",
    svg: "",
    options: { A: "$\\dfrac{4}{11}$", B: "$\\dfrac{9}{10}$", C: "$\\dfrac{1}{9}$", D: "$\\dfrac{5}{4}$" },
    answer: "A",
    trapHint: "去括號時注意負負得正：$-\\left(\\frac{23}{22} - \\frac{7}{18}\\right) = -\\frac{23}{22} + \\frac{7}{18}$，再將同分母的分數合併計算最快速。",
    solution: "去括號並同分母合併：$\\left(\\dfrac{9}{22} - \\dfrac{23}{22}\\right) + \\left(\\dfrac{11}{18} + \\dfrac{7}{18}\\right) = -\\dfrac{14}{22} + \\dfrac{18}{18} = -\\dfrac{7}{11} + 1 = \\dfrac{4}{11}$，故選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q06",
    year: "111",
    number: 6,
    unitId: "grade8-roots",
    unitName: "八上：平方根的估計",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "$\\sqrt{2022}$ 的值介於下列哪兩個數之間？",
    svg: "",
    options: { A: "$25$，$30$", B: "$30$，$35$", C: "$35$，$40$", D: "$40$，$45$" },
    answer: "D",
    trapHint: "將選項中的整數平方後與 $2022$ 比較：$40^2 = 1600$，$45^2 = 2025$。",
    solution: "因為 $40^2 = 1600 < 2022 < 2025 = 45^2$，所以 $40 < \\sqrt{2022} < 45$，故選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q07",
    year: "111",
    number: 7,
    unitId: "grade7-coords",
    unitName: "七下：直角坐標平面與點到直線距離",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "已知坐標平面上有一直線 $L$ 與一點 $A$。若 $L$ 的方程式為 $x = -2$，$A$ 點坐標為 $(6, 5)$，則 $A$ 點到直線 $L$ 的距離為何？",
    svg: "",
    options: { A: "$3$", B: "$4$", C: "$7$", D: "$8$" },
    answer: "D",
    trapHint: "$x = -2$ 為鉛垂線，點 $(6, 5)$ 到它的距離只與 $x$ 坐標有關，距離為 $|6 - (-2)| = 8$，不要誤用 $y$ 坐標。",
    solution: "直線 $L: x = -2$ 為鉛垂線，$A(6, 5)$ 到直線 $L$ 的水平距離為 $|6 - (-2)| = 8$，故選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q08",
    year: "111",
    number: 8,
    unitId: "grade8-factorization",
    unitName: "八上：十字交乘法因式分解",
    lessonLink: "../lessons/grade8-04-factorization.html",
    stem: "多項式 $39x^2 + 5x - 14$ 可因式分解成 $(3x + a)(bx + c)$，其中 $a$、$b$、$c$ 均為整數，求 $a + 2c$ 之值為何？",
    svg: "",
    options: { A: "$-12$", B: "$-3$", C: "$3$", D: "$12$" },
    answer: "A",
    trapHint: "已給定一個因式為 $(3x + a)$，直接將 $39$ 拆成 $3 \\times 13$，再測試 $-14$ 的因數組合使交叉相乘和為 $+5$。",
    solution: "由二次項係數知 $3b = 39 \\implies b = 13$。利用十字交乘得 $39x^2 + 5x - 14 = (3x + 2)(13x - 7)$，故 $a = 2, c = -7$，因此 $a + 2c = 2 + 2(-7) = -12$，選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q09",
    year: "111",
    number: 9,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "箱子內有分別標示號碼 $1 \\sim 6$ 的球，每個號碼各 $2$ 顆，總共 $12$ 顆。已知小茹先從箱內抽出 $5$ 顆球且不將球放回箱內，這 $5$ 顆球的號碼分別是 $1, 2, 2, 3, 5$。今阿純打算從此箱內剩下的球中抽出 $1$ 顆球，若箱內剩下的每顆球被他抽出的機會相等，則他抽出的球的號碼，與小茹已抽出的 $5$ 顆球中任意一顆球的號碼相同的機率是多少？",
    svg: "",
    options: { A: "$\\dfrac{3}{6}$", B: "$\\dfrac{4}{6}$", C: "$\\dfrac{3}{7}$", D: "$\\dfrac{4}{7}$" },
    answer: "C",
    trapHint: "抽出後不放回，箱內只剩 $12 - 5 = 7$ 顆球；且 $2$ 號球已兩顆全被抽走，剩下的球中與 $\{1, 2, 3, 5\}$ 相同的只有 $1, 3, 5$ 各 $1$ 顆。",
    solution: "箱內原本各號碼有 $2$ 顆，小茹抽走 $1, 2, 2, 3, 5$ 後，剩下的 $7$ 顆球為 $1, 3, 4, 4, 5, 6, 6$。其中號碼與小茹抽過的 $\{1, 2, 3, 5\}$ 相同的球有 $1, 3, 5$ 共 $3$ 顆，故機率為 $\\dfrac{3}{7}$，選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q10",
    year: "111",
    number: 10,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式（配方法與平方根解法）",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "已知一元二次方程式 $(x - 2)^2 = 3$ 的兩根為 $a$、$b$，且 $a > b$，求 $2a + b$ 之值為何？",
    svg: "",
    options: { A: "$9$", B: "$-3$", C: "$6 + \\sqrt{3}$", D: "$-6 + \\sqrt{3}$" },
    answer: "C",
    trapHint: "兩邊開平方根時記得加 $\\pm$：$x - 2 = \\pm\\sqrt{3}$，故 $a = 2 + \\sqrt{3}$、$b = 2 - \\sqrt{3}$。",
    solution: "由 $(x - 2)^2 = 3$ 得 $x - 2 = \\pm\\sqrt{3} \\implies x = 2 \\pm \\sqrt{3}$。因 $a > b$，故 $a = 2 + \\sqrt{3}$，$b = 2 - \\sqrt{3}$。代入得 $2a + b = 2(2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 6 + \\sqrt{3}$，選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q11",
    year: "111",
    number: 11,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式應用",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "根據圖（三）中兩人的對話紀錄，求出哥哥買遊戲機的預算為多少元？",
    svg: `<svg viewBox="0 0 260 220" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Phone frame -->
      <rect x="20" y="6" width="220" height="192" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <!-- Header -->
      <rect x="20" y="6" width="220" height="32" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
      <circle cx="42" cy="22" r="10" fill="#94a3b8"/>
      <text x="58" y="26" font-size="11" font-weight="bold" fill="#1e293b">哥哥</text>
      <!-- Bubble 1 (right) -->
      <rect x="112" y="45" width="120" height="32" rx="8" fill="#cbd5e1"/>
      <text x="120" y="59" font-size="10" fill="#0f172a">哥，你之前提到的</text>
      <text x="120" y="72" font-size="10" fill="#0f172a">遊戲機買了沒？</text>
      <!-- Bubble 2 (left) -->
      <rect x="28" y="83" width="152" height="32" rx="8" fill="#fff" stroke="#cbd5e1"/>
      <text x="35" y="97" font-size="10" fill="#0f172a">還沒，因為它的售價</text>
      <text x="35" y="110" font-size="10" fill="#0f172a">比我的預算還要多1200元</text>
      <!-- Bubble 3 (right) -->
      <rect x="112" y="121" width="120" height="32" rx="8" fill="#cbd5e1"/>
      <text x="120" y="135" font-size="10" fill="#0f172a">這台遊戲機</text>
      <text x="120" y="148" font-size="10" fill="#0f172a">正在打8折促銷耶！</text>
      <!-- Bubble 4 (left) -->
      <rect x="28" y="159" width="142" height="32" rx="8" fill="#fff" stroke="#cbd5e1"/>
      <text x="35" y="173" font-size="10" fill="#0f172a">這樣比我的預算還要少</text>
      <text x="35" y="186" font-size="10" fill="#0f172a">200元耶！</text>
      <text x="130" y="213" font-size="11" text-anchor="middle" fill="#475569">圖（三）</text>
    </svg>`,
    options: { A: "$3800$", B: "$4800$", C: "$5800$", D: "$6800$" },
    answer: "C",
    trapHint: "先算出原價與 $8$ 折價的差額為 $1200 + 200 = 1400$ 元（相當於原價的 $20\\%$），先求出原價 $7000$ 元後，記得再減 $1200$ 元才是「預算」！",
    solution: "設哥哥的預算為 $x$ 元，遊戲機原售價為 $y$ 元。依題意得 $y = x + 1200$ 且 $0.8y = x - 200$。兩式相減得 $0.2y = 1400 \\implies y = 7000$，代回得 $x = 7000 - 1200 = 5800$ 元，選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q12",
    year: "111",
    number: 12,
    unitId: "grade7-operations",
    unitName: "七上：科學記號",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "已知 $p = 7.52 \\times 10^{-6}$，下列關於 $p$ 值的敘述何者正確？",
    svg: "",
    options: {
      A: "小於 $0$",
      B: "介於 $0$ 與 $1$ 兩數之間，兩數中比較接近 $0$",
      C: "介於 $0$ 與 $1$ 兩數之間，兩數中比較接近 $1$",
      D: "大於 $1$"
    },
    answer: "B",
    trapHint: "指數為負數（$10^{-6}$）表示它是小於 $1$ 的正小數，並非負數！",
    solution: "$p = 7.52 \\times 10^{-6} = 0.00000752$，是介於 $0$ 與 $1$ 之間的正數，且非常接近 $0$，故選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q13",
    year: "111",
    number: 13,
    unitId: "grade9-circles",
    unitName: "九上：圓的弦心距與畢氏定理",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（四），$\\overline{AB}$ 為圓 $O$ 的一弦，且 $C$ 點在 $\\overline{AB}$ 上。若 $\\overline{AC} = 6$，$\\overline{BC} = 2$，$\\overline{AB}$ 的弦心距為 $3$，則 $\\overline{OC}$ 的長度為何？",
    svg: `<svg viewBox="0 0 190 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="95" cy="80" r="56" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <!-- Chord AB from (95,24) to (148,98), C at 3/4 from A to B -> (134.75, 79.5) -->
      <line x1="95" y1="24" x2="148" y2="98" stroke="#1e293b" stroke-width="2"/>
      <line x1="95" y1="80" x2="135" y2="80" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="95" cy="80" r="3" fill="#1e293b"/>
      <circle cx="135" cy="80" r="3" fill="#dc2626"/>
      <text x="90" y="18" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="152" y="106" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="86" y="96" font-size="13" font-weight="bold" font-style="italic">O</text>
      <text x="122" y="75" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">C</text>
      <text x="76" y="156" font-size="11" fill="#475569">圖（四）</text>
    </svg>`,
    options: { A: "$3$", B: "$4$", C: "$\\sqrt{11}$", D: "$\\sqrt{13}$" },
    answer: "D",
    trapHint: "過圓心 $O$ 作 $\\overline{OH} \\perp \\overline{AB}$ 於 $H$，則 $H$ 為 $\\overline{AB}$ 中點，故 $\\overline{AH} = 4$，進而得 $\\overline{CH} = 6 - 4 = 2$。",
    solution: "作弦心距 $\\overline{OH} \\perp \\overline{AB}$ 於 $H$，則 $\\overline{OH} = 3$ 且 $H$ 平分 $\\overline{AB}$。因為 $\\overline{AB} = 6 + 2 = 8$，所以 $\\overline{AH} = \\overline{HB} = 4$，故 $\\overline{CH} = 6 - 4 = 2$。在 $\\text{Rt}\\triangle OHC$ 中，$\\overline{OC} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$，選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q14",
    year: "111",
    number: 14,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計直方圖與百分率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "某國主計處調查 $2017$ 年該國所有受僱員工的年薪資料，並公布調查結果如圖（五）的直方圖所示。已知總調查人數為 $750$ 萬人，根據圖中資訊計算，該國受僱員工年薪低於平均數的人數占總調查人數的百分率為下列何者？",
    svg: `<svg viewBox="0 0 380 185" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Frame: x=36..348 (24 bins * 13px = 312px), y=135 is 0, 120 is y=15 (1px per 1萬人) -->
      <line x1="36" y1="15" x2="36" y2="135" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="36" y1="135" x2="352" y2="135" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Y ticks: 0, 20, 40, 60, 80, 100, 120 -->
      <g font-size="9" text-anchor="end" fill="#334155">
        <text x="32" y="138">0</text>
        <text x="32" y="118">20</text>
        <text x="32" y="98">40</text>
        <text x="32" y="78">60</text>
        <text x="32" y="58">80</text>
        <text x="32" y="38">100</text>
        <text x="32" y="18">120</text>
      </g>
      <text x="12" y="75" font-size="9" text-anchor="middle" transform="rotate(-90 12 75)" fill="#334155">人數(萬人)</text>
      <!-- Bars: 24 bins [5,5,10,40,80,100,80,80,65,45 | 40,30,25,20,18,16,14,12,10,9,8,8,7,6] -->
      <g stroke="#1e293b" stroke-width="0.8">
        <!-- Below 60萬 (first 10 bins): blue-gray -->
        <rect x="36" y="130" width="13" height="5" fill="#93c5fd"/>
        <rect x="49" y="130" width="13" height="5" fill="#93c5fd"/>
        <rect x="62" y="125" width="13" height="10" fill="#93c5fd"/>
        <rect x="75" y="95" width="13" height="40" fill="#93c5fd"/>
        <rect x="88" y="55" width="13" height="80" fill="#93c5fd"/>
        <rect x="101" y="35" width="13" height="100" fill="#93c5fd"/>
        <rect x="114" y="55" width="13" height="80" fill="#93c5fd"/>
        <rect x="127" y="55" width="13" height="80" fill="#93c5fd"/>
        <rect x="140" y="70" width="13" height="65" fill="#93c5fd"/>
        <rect x="153" y="90" width="13" height="45" fill="#93c5fd"/>
        <!-- >= 60萬 (remaining 14 bins): light gray -->
        <rect x="166" y="95" width="13" height="40" fill="#cbd5e1"/>
        <rect x="179" y="105" width="13" height="30" fill="#cbd5e1"/>
        <rect x="192" y="110" width="13" height="25" fill="#cbd5e1"/>
        <rect x="205" y="115" width="13" height="20" fill="#cbd5e1"/>
        <rect x="218" y="117" width="13" height="18" fill="#cbd5e1"/>
        <rect x="231" y="119" width="13" height="16" fill="#cbd5e1"/>
        <rect x="244" y="121" width="13" height="14" fill="#cbd5e1"/>
        <rect x="257" y="123" width="13" height="12" fill="#cbd5e1"/>
        <rect x="270" y="125" width="13" height="10" fill="#cbd5e1"/>
        <rect x="283" y="126" width="13" height="9" fill="#cbd5e1"/>
        <rect x="296" y="127" width="13" height="8" fill="#cbd5e1"/>
        <rect x="309" y="127" width="13" height="8" fill="#cbd5e1"/>
        <rect x="322" y="128" width="13" height="7" fill="#cbd5e1"/>
        <rect x="335" y="129" width="13" height="6" fill="#cbd5e1"/>
      </g>
      <!-- Bar labels -->
      <g font-size="8" text-anchor="middle" fill="#1e293b" font-weight="bold">
        <text x="42.5" y="128">5</text><text x="55.5" y="128">5</text><text x="68.5" y="123">10</text>
        <text x="81.5" y="93">40</text><text x="94.5" y="53">80</text><text x="107.5" y="33">100</text>
        <text x="120.5" y="53">80</text><text x="133.5" y="53">80</text><text x="146.5" y="68">65</text>
        <text x="159.5" y="88">45</text><text x="172.5" y="93">40</text><text x="185.5" y="103">30</text>
        <text x="198.5" y="108">25</text><text x="211.5" y="113">20</text><text x="224.5" y="115">18</text>
        <text x="237.5" y="117">16</text><text x="250.5" y="119">14</text><text x="263.5" y="121">12</text>
        <text x="276.5" y="123">10</text><text x="289.5" y="124">9</text><text x="302.5" y="125">8</text>
        <text x="315.5" y="125">8</text><text x="328.5" y="126">7</text><text x="341.5" y="127">6</text>
      </g>
      <!-- Average line at 60 (x=166) -->
      <line x1="166" y1="36" x2="166" y2="135" stroke="#dc2626" stroke-width="1.5"/>
      <text x="166" y="22" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">平均數</text>
      <text x="166" y="33" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">60萬元</text>
      <text x="295" y="22" font-size="10" font-weight="bold" text-anchor="middle" fill="#1e293b">2017年受僱員工年薪分布</text>
      <!-- X ticks -->
      <g font-size="8.5" text-anchor="middle" fill="#334155">
        <text x="36" y="146">0</text><text x="62" y="146">12</text><text x="88" y="146">24</text>
        <text x="114" y="146">36</text><text x="140" y="146">48</text><text x="166" y="146">60</text>
        <text x="192" y="146">72</text><text x="218" y="146">84</text><text x="244" y="146">96</text>
        <text x="270" y="146">108</text><text x="296" y="146">120</text><text x="322" y="146">132</text>
        <text x="348" y="146">144</text>
      </g>
      <text x="342" y="158" font-size="9" text-anchor="end" fill="#334155">年薪(萬元)</text>
      <text x="190" y="177" font-size="11" text-anchor="middle" fill="#475569">圖（五）</text>
    </svg>`,
    options: { A: "$6\\%$", B: "$50\\%$", C: "$68\\%$", D: "$73\\%$" },
    answer: "C",
    trapHint: "直接加總平均數 $60$ 萬元左側的 $10$ 條長條人數，再除以總調查人數 $750$ 萬人。",
    solution: "年薪低於 $60$ 萬元的人數 $= 5 + 5 + 10 + 40 + 80 + 100 + 80 + 80 + 65 + 45 = 510$（萬人）。所占百分率為 $\\dfrac{510}{750} \\times 100\\% = 68\\%$，故選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q15",
    year: "111",
    number: 15,
    unitId: "grade8-centers",
    unitName: "八下：中垂線性質與三角形內外角",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（六），$\\triangle ABC$ 中，$D$ 點在 $\\overline{AB}$ 上，$E$ 點在 $\\overline{BC}$ 上，$\\overline{DE}$ 為 $\\overline{AB}$ 的中垂線。若 $\\angle B = \\angle C$，且 $\\angle EAC > 90^\\circ$，則根據圖中標示的角，判斷下列敘述何者正確？",
    svg: `<svg viewBox="0 0 260 120" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- B(25,90), C(235,90), A(130,22), D midpoint of AB -> (77.5, 56), E on BC at (90,90) -->
      <polygon points="130,22 25,90 235,90" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <line x1="78" y1="56" x2="90" y2="90" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="130" y1="22" x2="90" y2="90" stroke="#1e293b" stroke-width="1.6"/>
      <text x="128" y="16" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="12" y="96" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="239" y="96" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="64" y="54" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="85" y="105" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="77" y="85" font-size="11" font-weight="bold" fill="#2563eb">1</text>
      <text x="90" y="75" font-size="11" font-weight="bold" fill="#2563eb">2</text>
      <text x="103" y="85" font-size="11" font-weight="bold" fill="#2563eb">3</text>
      <text x="118" y="114" font-size="11" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "$\\angle 1 = \\angle 2$，$\\angle 1 < \\angle 3$",
      B: "$\\angle 1 = \\angle 2$，$\\angle 1 > \\angle 3$",
      C: "$\\angle 1 \\ne \\angle 2$，$\\angle 1 < \\angle 3$",
      D: "$\\angle 1 \\ne \\angle 2$，$\\angle 1 > \\angle 3$"
    },
    answer: "B",
    trapHint: "由 $\\overline{DE}$ 為 $\\overline{AB}$ 中垂線得 $\\triangle BDE \\cong \\triangle ADE$（$\\angle 1 = \\angle 2$），再由 $\\angle EAC > 90^\\circ$ 可知 $\\triangle AEC$ 為鈍角三角形，故 $\\angle C < 45^\\circ$。",
    solution: "因 $\\overline{DE}$ 為 $\\overline{AB}$ 中垂線，故 $\\overline{EA} = \\overline{EB}$，得 $\\triangle BDE \\cong \\triangle ADE \\implies \\angle 1 = \\angle 2$ 且 $\\angle EAB = \\angle B$。設 $\\angle B = \\angle C = y$，則 $\\angle 3 = \\angle B + \\angle EAB = 2y$；又在 $\\triangle AEC$ 中，$\\angle EAC > 90^\\circ$，故 $\\angle 1 + \\angle 2 = \\angle EAC + \\angle C > 90^\\circ + y$，而 $\\angle C + \\angle AEC < 90^\\circ \\implies 2y < 90^\\circ$（事實上 $\\angle 1 - \\angle 3 = \\frac{\\angle EAC + y}{2} - 2y$，或由 $2\\angle 1 = y + \\angle EAC > 90^\\circ + y > 4y = 2\\angle 3$），因此 $\\angle 1 > \\angle 3$，選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q16",
    year: "111",
    number: 16,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "緩降機是火災發生時避難的逃生設備，圖（七）是廠商提供的緩降機安裝示意圖，圖中呈現在三樓安裝緩降機時，使用此緩降機直接緩降到一樓地面的所需繩長（不計安全帶）。若某棟建築的每個樓層高度皆為 $3$ 公尺，則根據圖（七）的安裝方式在該建築八樓安裝緩降機時，使用此緩降機直接緩降到一樓地面的所需繩長（不計安全帶）為多少公尺？",
    svg: `<svg viewBox="0 0 260 220" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Building floors: 1F y=185, 2F y=135, 3F y=85 -->
      <polyline points="50,85 85,85 85,55 92,55 92,85" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="50" y1="135" x2="90" y2="135" stroke="#1e293b" stroke-width="2"/>
      <line x1="50" y1="185" x2="215" y2="185" stroke="#1e293b" stroke-width="2"/>
      <!-- Stand & rope -->
      <polyline points="85,85 85,22 145,22" fill="none" stroke="#334155" stroke-width="2.5"/>
      <circle cx="140" cy="28" r="4" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Drop 0.4 -->
      <line x1="140" y1="32" x2="140" y2="173" stroke="#dc2626" stroke-width="1.8"/>
      <!-- Belt at bottom -->
      <ellipse cx="140" cy="179" rx="10" ry="5" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Dimension annotations -->
      <text x="68" y="81" font-size="10" font-weight="bold">三樓</text>
      <text x="68" y="131" font-size="10" font-weight="bold">二樓</text>
      <text x="68" y="181" font-size="10" font-weight="bold">一樓</text>
      <text x="66" y="58" font-size="10" font-weight="bold" fill="#2563eb">1.6</text>
      <text x="122" y="18" font-size="10" font-weight="bold" fill="#2563eb">0.4</text>
      <text x="120" y="181" font-size="10" font-weight="bold" fill="#2563eb">0.5</text>
      <!-- Labels -->
      <text x="150" y="34" font-size="9.5" fill="#334155">緩降機主體</text>
      <text x="150" y="102" font-size="9.5" fill="#dc2626" font-weight="bold">所需繩長(不計安全帶)</text>
      <text x="172" y="180" font-size="9.5" fill="#334155">一樓地面</text>
      <text x="195" y="18" font-size="9.5" fill="#475569">(單位：公尺)</text>
      <!-- Floor heights -->
      <text x="24" y="112" font-size="9.5" fill="#475569">二樓高</text>
      <text x="24" y="162" font-size="9.5" fill="#475569">一樓高</text>
      <text x="130" y="212" font-size="11" text-anchor="middle" fill="#475569">圖（七）</text>
    </svg>`,
    options: { A: "$21.7$", B: "$22.6$", C: "$24.7$", D: "$25.6$" },
    answer: "A",
    trapHint: "八樓地板距離一樓地面是 $7$ 個樓層高度（$7 \\times 3 = 21$ 公尺），不是 $8$ 個樓層！",
    solution: "八樓地板到一樓地面的高度為 $(8 - 1) \\times 3 = 21$ 公尺。加上落地架高度 $1.6$ 公尺，扣除頂端勾環處 $0.4$ 公尺與底端安全帶 $0.5$ 公尺，所需繩長為 $21 + 1.6 - 0.4 - 0.5 = 21.7$ 公尺，故選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q17",
    year: "111",
    number: 17,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行線與截角性質",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "圖（八）為兩直線 $L$、$M$ 與 $\\triangle ABC$ 相交的情形，其中 $L$、$M$ 分別與 $\\overline{BC}$、$\\overline{AB}$ 平行。根據圖中標示的角度，求 $\\angle B$ 的度數為何？",
    svg: `<svg viewBox="0 0 220 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Triangle ABC: A(105,22), B(35,125), C(185,125) -->
      <polygon points="105,22 35,125 185,125" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <!-- Line L // BC at y=55 -->
      <line x1="20" y1="55" x2="180" y2="55" stroke="#2563eb" stroke-width="1.8"/>
      <!-- Line M // AB passing through C-side: parallel to (70, -103), e.g. from (120, 145) to (180, 57) -->
      <line x1="125" y1="145" x2="182" y2="61" stroke="#0d9488" stroke-width="1.8"/>
      <!-- Angle labels -->
      <text x="98" y="70" font-size="11" font-weight="bold" fill="#2563eb">120°</text>
      <text x="128" y="96" font-size="11" font-weight="bold" fill="#0d9488">115°</text>
      <!-- Labels -->
      <text x="102" y="15" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="21" y="132" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="189" y="132" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="8" y="59" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">L</text>
      <text x="115" y="156" font-size="13" font-weight="bold" font-style="italic" fill="#0d9488">M</text>
      <text x="155" y="156" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: { A: "$55$", B: "$60$", C: "$65$", D: "$70$" },
    answer: "A",
    trapHint: "利用平角 $180^\\circ$ 先求出 $L$、$M$ 與 $\\overline{AC}$ 所夾的銳角（$60^\\circ$ 與 $65^\\circ$），再用平行線同位角相等得到 $\\angle C = 60^\\circ$、$\\angle A = 65^\\circ$。",
    solution: "由平角性質與平行線同位角相等得：$\\angle C = 180^\\circ - 120^\\circ = 60^\\circ$，$\\angle A = 180^\\circ - 115^\\circ = 65^\\circ$。因此 $\\angle B = 180^\\circ - 60^\\circ - 65^\\circ = 55^\\circ$，故選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q18",
    year: "111",
    number: 18,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "某鞋店正舉辦開學特惠活動，圖（九）為活動說明。小徹打算在該店同時購買一雙球鞋及一雙皮鞋，且他有一張所有購買的商品定價皆打 $8$ 折的折價券。若小徹計算後發現使用折價券與參加特惠活動兩者的花費相差 $50$ 元，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 300 105" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="6" width="280" height="78" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
      <text x="150" y="25" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">～～開學特惠活動～～</text>
      <text x="150" y="42" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">任選兩雙鞋，第二雙打 6 折</text>
      <text x="24" y="60" font-size="10" fill="#334155">★ 兩雙鞋定價不同時以價低者折扣</text>
      <text x="24" y="75" font-size="10" fill="#334155">★ 此活動不得與折價券合併使用</text>
      <text x="150" y="99" font-size="11" text-anchor="middle" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "使用折價券的花費較少，且兩雙鞋的定價相差 $100$ 元",
      B: "使用折價券的花費較少，且兩雙鞋的定價相差 $250$ 元",
      C: "參加特惠活動的花費較少，且兩雙鞋的定價相差 $100$ 元",
      D: "參加特惠活動的花費較少，且兩雙鞋的定價相差 $250$ 元"
    },
    answer: "B",
    trapHint: "特惠活動是「價高者原價、價低者 $6$ 折」，設較高定價為 $x$、較低為 $y$，比較 $0.8(x+y)$ 與 $x + 0.6y$ 的大小！",
    solution: "設兩雙鞋定價中較高者為 $x$ 元、較低者為 $y$ 元（$x > y$）。使用折價券花費 $0.8x + 0.8y$ 元；參加特惠活動花費 $x + 0.6y$ 元。兩者差額為 $(x + 0.6y) - (0.8x + 0.8y) = 0.2(x - y) > 0$，故使用折價券花費較少。由 $0.2(x - y) = 50$ 得 $x - y = 250$ 元，選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q19",
    year: "111",
    number: 19,
    unitId: "grade9-circles",
    unitName: "九上：圓的切線性質與三角形重心",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（十），$\\triangle ABC$ 的重心為 $G$，$\\overline{BC}$ 的中點為 $D$，今以 $G$ 為圓心，$\\overline{GD}$ 長為半徑畫一圓，且作 $A$ 點到圓 $G$ 的兩切線段 $\\overline{AE}$、$\\overline{AF}$，其中 $E$、$F$ 均為切點。根據圖中標示的角與角度，求 $\\angle 1$ 與 $\\angle 2$ 的度數和為多少？",
    svg: `<svg viewBox="0 0 240 130" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- B(25,105), C(215,105), D(120,105), A(115,20), G = (2*D+A)/3 = (118, 76.7), r=28.3 -->
      <polygon points="115,20 25,105 215,105" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="118" cy="77" r="28" fill="#fff" stroke="#2563eb" stroke-width="1.6"/>
      <!-- Tangent lines from A(115,20) to circle (118,77) r=28 -->
      <line x1="115" y1="20" x2="94" y2="62" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="115" y1="20" x2="142" y2="63" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="118" cy="77" r="2.5" fill="#2563eb"/>
      <circle cx="94" cy="62" r="2.5" fill="#1e293b"/>
      <circle cx="142" cy="63" r="2.5" fill="#1e293b"/>
      <circle cx="120" cy="105" r="2.5" fill="#1e293b"/>
      <!-- Labels -->
      <text x="112" y="14" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="12" y="110" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="219" y="110" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="116" y="119" font-size="12" font-weight="bold" font-style="italic">D</text>
      <text x="82" y="64" font-size="12" font-weight="bold" font-style="italic">E</text>
      <text x="147" y="66" font-size="12" font-weight="bold" font-style="italic">F</text>
      <text x="122" y="83" font-size="12" font-weight="bold" font-style="italic" fill="#2563eb">G</text>
      <text x="48" y="99" font-size="11" font-weight="bold">40°</text>
      <text x="176" y="99" font-size="11" font-weight="bold">45°</text>
      <text x="95" y="45" font-size="11" font-weight="bold" fill="#dc2626">1</text>
      <text x="131" y="45" font-size="11" font-weight="bold" fill="#dc2626">2</text>
      <text x="180" y="25" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$30$", B: "$35$", C: "$40$", D: "$45$" },
    answer: "B",
    trapHint: "因為 $G$ 是重心，$\\overline{AG} : \\overline{GD} = 2 : 1$，故在直角三角形 $\\triangle AEG$ 中斜邊 $\\overline{AG} = 2r$、股 $\\overline{GE} = r$，正好是 $30^\\circ - 60^\\circ - 90^\\circ$ 直角三角形！",
    solution: "因 $G$ 為重心且 $D$ 為 $\\overline{BC}$ 中點，故 $\\overline{AG} = 2\\overline{GD} = 2r$。又 $\\overline{AE}$ 切圓 $G$ 於 $E$，故 $\\angle AEG = 90^\\circ$，在 $\\text{Rt}\\triangle AEG$ 中 $\\overline{AG} : \\overline{GE} = 2 : 1$，得 $\\angle EAG = 30^\\circ$；同理 $\\angle FAG = 30^\\circ$，所以 $\\angle EAF = 60^\\circ$。又 $\\angle BAC = 180^\\circ - 40^\\circ - 45^\\circ = 95^\\circ$，故 $\\angle 1 + \\angle 2 = 95^\\circ - 60^\\circ = 35^\\circ$，選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q20",
    year: "111",
    number: 20,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形與摺疊問題",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "圖（十一）為一張正三角形紙片 $ABC$，其中 $D$ 點在 $\\overline{AB}$ 上，$E$ 點在 $\\overline{BC}$ 上。今以 $\\overline{DE}$ 為摺線將 $B$ 點往右摺後，$\\overline{BD}$、$\\overline{BE}$ 分別與 $\\overline{AC}$ 相交於 $F$ 點、$G$ 點，如圖（十二）所示。若 $\\overline{AD} = 10$，$\\overline{AF} = 16$，$\\overline{DF} = 14$，$\\overline{BF} = 8$，則 $\\overline{CG}$ 的長度為多少？",
    svg: `<svg viewBox="0 0 320 155" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（十一） -->
      <polygon points="75,18 25,120 125,120" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="59" y1="50" x2="72" y2="120" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="72" y="13" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="14" y="126" font-size="12" font-weight="bold" font-style="italic">B</text>
      <text x="128" y="126" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="46" y="52" font-size="12" font-weight="bold" font-style="italic">D</text>
      <text x="68" y="133" font-size="12" font-weight="bold" font-style="italic">E</text>
      <text x="55" y="148" font-size="11" fill="#475569">圖（十一）</text>
      <!-- Arrow -->
      <line x1="142" y1="72" x2="165" y2="72" stroke="#1e293b" stroke-width="2"/>
      <polygon points="171,72 163,68 163,76" fill="#1e293b"/>
      <!-- 圖（十二） -->
      <polygon points="235,18 185,120 285,120" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
      <polygon points="235,18 219,50 232,120 285,120" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Folded B at (292, 82) -->
      <polyline points="219,50 292,82 232,120" fill="#dbeafe" fill-opacity="0.7" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      <text x="232" y="13" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="295" y="85" font-size="12" font-weight="bold" font-style="italic">B</text>
      <text x="288" y="126" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="206" y="52" font-size="12" font-weight="bold" font-style="italic">D</text>
      <text x="228" y="133" font-size="12" font-weight="bold" font-style="italic">E</text>
      <text x="262" y="64" font-size="12" font-weight="bold" font-style="italic">F</text>
      <text x="275" y="102" font-size="12" font-weight="bold" font-style="italic">G</text>
      <text x="215" y="148" font-size="11" fill="#475569">圖（十二）</text>
    </svg>`,
    options: { A: "$7$", B: "$8$", C: "$9$", D: "$10$" },
    answer: "C",
    trapHint: "摺疊不改變線段長與角度，故 $\\angle B = 60^\\circ = \\angle A$，可得 $\\triangle ADF \\sim \\triangle BGF$（$AA$ 相似），且正三角形邊長為 $\\overline{AD} + \\overline{DF} + \\overline{BF} = 32$。",
    solution: "正三角形邊長 $\\overline{AB} = \\overline{AD} + \\overline{DB} = 10 + (14 + 8) = 32$，故 $\\overline{AC} = 32$。由摺疊性質知 $\\angle B = \\angle A = 60^\\circ$，且對頂角 $\\angle AFD = \\angle BFG$，故 $\\triangle ADF \\sim \\triangle BGF$（$AA$ 相似）。因此 $\\overline{AF} : \\overline{DF} = \\overline{BF} : \\overline{FG} \\implies 16 : 14 = 8 : \\overline{FG} \\implies \\overline{FG} = 7$，故 $\\overline{CG} = 32 - 16 - 7 = 9$，選 <strong>(C)</strong>。"
  },
  {
    id: "111-Q21",
    year: "111",
    number: 21,
    unitId: "grade9-circles",
    unitName: "九上：圓周角、等弦對等弧與畢氏定理",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "有一長為 $\\overline{AB}$ 的直徑之圓，且圓上有 $C$、$D$、$E$、$F$ 四點，其位置如圖（十三）所示。若 $\\overline{AC} = 6$，$\\overline{AD} = 8$，$\\overline{AE} = 5$，$\\overline{AF} = 9$，$\\overline{AB} = 10$，則下列弧長關係何者正確？",
    svg: `<svg viewBox="0 0 185 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="92" cy="75" r="55" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <!-- Diameter AB -->
      <line x1="37" y1="75" x2="147" y2="75" stroke="#1e293b" stroke-width="1.8"/>
      <!-- C(AC=6 -> x=-55+39.6? cos=0.6 -> angle 53.1 deg from A: A=(-55,0), C=(-15.4,-44) -> in SVG: (76.6, 31) ) -->
      <!-- Wait: in SVG, AC=6 on diameter 10 -> x = 37 + 36/10*10? Let's place C at (77, 22), D at (107, 22), E at (65, 122), F at (126, 118) -->
      <line x1="37" y1="75" x2="77" y2="22" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="37" y1="75" x2="107" y2="22" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="37" y1="75" x2="65" y2="122" stroke="#0d9488" stroke-width="1.5"/>
      <line x1="37" y1="75" x2="126" y2="118" stroke="#0d9488" stroke-width="1.5"/>
      <text x="23" y="79" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="151" y="79" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="72" y="16" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="106" y="16" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="58" y="136" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="128" y="132" font-size="13" font-weight="bold" font-style="italic">F</text>
      <text x="72" y="156" font-size="11" fill="#475569">圖（十三）</text>
    </svg>`,
    options: {
      A: "$\\widehat{AC} + \\widehat{AD} = \\widehat{AB}$，$\\widehat{AE} + \\widehat{AF} = \\widehat{AB}$",
      B: "$\\widehat{AC} + \\widehat{AD} = \\widehat{AB}$，$\\widehat{AE} + \\widehat{AF} \\ne \\widehat{AB}$",
      C: "$\\widehat{AC} + \\widehat{AD} \\ne \\widehat{AB}$，$\\widehat{AE} + \\widehat{AF} = \\widehat{AB}$",
      D: "$\\widehat{AC} + \\widehat{AD} \\ne \\widehat{AB}$，$\\widehat{AE} + \\widehat{AF} \\ne \\widehat{AB}$"
    },
    answer: "B",
    trapHint: "直徑所對的圓周角為 $90^\\circ$！先用畢氏定理算出 $\\overline{BD}$ 與 $\\overline{BF}$，再利用「等弦對等弧」判斷 $\\widehat{AC}$ 是否等於 $\\widehat{BD}$、$\\widehat{AE}$ 是否等於 $\\widehat{BF}$。",
    solution: "因 $\\overline{AB}$ 為直徑，故 $\\angle ADB = \\angle AFB = 90^\\circ$。由畢氏定理得 $\\overline{BD} = \\sqrt{10^2 - 8^2} = 6 = \\overline{AC}$，由等弦對等弧知 $\\widehat{BD} = \\widehat{AC}$，故 $\\widehat{AC} + \\widehat{AD} = \\widehat{BD} + \\widehat{AD} = \\widehat{AB}$。又 $\\overline{BF} = \\sqrt{10^2 - 9^2} = \\sqrt{19} \\ne 5 = \\overline{AE}$，故 $\\widehat{BF} \\ne \\widehat{AE}$，因此 $\\widehat{AE} + \\widehat{AF} \\ne \\widehat{AB}$，選 <strong>(B)</strong>。"
  },
  {
    id: "111-Q22",
    year: "111",
    number: 22,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數圖形的平移與對稱性",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "已知坐標平面上有二次函數 $y = -(x + 6)^2 + 5$ 的圖形，函數圖形與 $x$ 軸相交於 $(a, 0)$、$(b, 0)$ 兩點，其中 $a < b$。今將此函數圖形往上平移，平移後函數圖形與 $x$ 軸相交於 $(c, 0)$、$(d, 0)$ 兩點，其中 $c < d$，判斷下列敘述何者正確？",
    svg: "",
    options: {
      A: "$(a + b) = (c + d)$，$(b - a) < (d - c)$",
      B: "$(a + b) = (c + d)$，$(b - a) > (d - c)$",
      C: "$(a + b) < (c + d)$，$(b - a) < (d - c)$",
      D: "$(a + b) < (c + d)$，$(b - a) > (d - c)$"
    },
    answer: "A",
    trapHint: "拋物線開口向下（$a_{coeff} = -1 < 0$），往上平移不會改變對稱軸 $x = -6$（故中點 $\\frac{a+b}{2} = \\frac{c+d}{2} = -6$），但會使拋物線與 $x$ 軸的兩個交點距離變寬！",
    solution: "二次函數 $y = -(x + 6)^2 + 5$ 開口向下，對稱軸為 $x = -6$。往上平移後對稱軸仍為 $x = -6$，故兩交點中點相同，即 $\\dfrac{a + b}{2} = \\dfrac{c + d}{2} = -6 \\implies a + b = c + d$。又因開口向下，往上平移後與 $x$ 軸截出的線段變長，故 $b - a < d - c$，選 <strong>(A)</strong>。"
  },
  {
    id: "111-Q23",
    year: "111",
    number: 23,
    unitId: "grade9-similarity",
    unitName: "九上：全等三角形與面積比",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "$\\triangle ABC$ 的邊上有 $D$、$E$、$F$ 三點，各點位置如圖（十四）所示。若 $\\angle B = \\angle FAC$，$\\overline{BD} = \\overline{AC}$，$\\angle BDE = \\angle C$，則根據圖中標示的長度，求四邊形 $ADEF$ 與 $\\triangle ABC$ 的面積比為何？",
    svg: `<svg viewBox="0 0 260 120" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- B(25,90), C(235,90), E(110,90), F(165,90), A(142,20), D on AB at (118, 35) -->
      <polygon points="142,20 25,90 235,90" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <line x1="118" y1="35" x2="110" y2="90" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="142" y1="20" x2="165" y2="90" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Labels -->
      <text x="140" y="15" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="12" y="96" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="239" y="96" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="106" y="33" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="105" y="104" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="162" y="104" font-size="13" font-weight="bold" font-style="italic">F</text>
      <!-- Lengths 7, 4, 5 -->
      <text x="68" y="86" font-size="11" font-weight="bold" fill="#2563eb">7</text>
      <text x="135" y="86" font-size="11" font-weight="bold" fill="#2563eb">4</text>
      <text x="195" y="86" font-size="11" font-weight="bold" fill="#2563eb">5</text>
      <text x="125" y="116" font-size="11" fill="#475569">圖（十四）</text>
    </svg>`,
    options: { A: "$1:3$", B: "$1:4$", C: "$2:5$", D: "$3:8$" },
    answer: "D",
    trapHint: "先證明 $\\triangle BDE \\cong \\triangle ACF$（$ASA$ 全等），因此 $\\triangle BDE$ 面積等於 $\\triangle ACF$ 面積，再以同高三角形面積比等於底邊比求解。",
    solution: "在 $\\triangle BDE$ 與 $\\triangle ACF$ 中，$\\angle B = \\angle FAC$，$\\overline{BD} = \\overline{AC}$，$\\angle BDE = \\angle C$，故 $\\triangle BDE \\cong \\triangle ACF$（$ASA$ 全等）。設 $\\triangle ACF$ 面積為 $5k$（因底邊 $\\overline{FC} = 5$），則 $\\triangle BDE$ 面積亦為 $5k$，而 $\\triangle ABC$ 面積為 $(7 + 4 + 5)k = 16k$。因此四邊形 $ADEF$ 面積 $= 16k - 5k - 5k = 6k$，所求面積比為 $6k : 16k = 3 : 8$，選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q24",
    year: "111",
    number: 24,
    unitId: "grade7-ratios",
    unitName: "七下：比與比值（圖表資訊判讀）",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "表（一）、表（二）呈現 PA、PB 兩種日光燈管的相關數據，其中光通量用來衡量日光燈管的明亮程度。已知日光燈管的發光效率為光通量與功率的比值，甲、乙兩人根據表（一）、表（二）的資訊提出以下看法：<br/>（甲）PA-20 日光燈管的發光效率比 PB-14 日光燈管高<br/>（乙）PA 日光燈管中，功率較大的燈管其發光效率較高<br/>關於甲、乙兩人的看法，下列敘述何者正確？",
    svg: `<div class="overflow-x-auto flex flex-col gap-3 items-center">
      <table class="text-center text-xs border-collapse border border-slate-400 bg-white">
        <caption class="text-xs font-bold text-slate-600 mb-1">表（一）</caption>
        <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-2 py-1">PA燈管類別</th><th class="border border-slate-400 px-2 py-1">直徑(毫米)</th><th class="border border-slate-400 px-2 py-1">長度(毫米)</th><th class="border border-slate-400 px-2 py-1">功率(瓦)</th><th class="border border-slate-400 px-2 py-1">光通量(流明)</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-400 px-2 py-1 font-bold">PA-20</td><td class="border border-slate-400 px-2 py-1">25.4</td><td class="border border-slate-400 px-2 py-1">580</td><td class="border border-slate-400 px-2 py-1">20</td><td class="border border-slate-400 px-2 py-1">1440</td></tr>
          <tr><td class="border border-slate-400 px-2 py-1 font-bold">PA-30</td><td class="border border-slate-400 px-2 py-1">25.4</td><td class="border border-slate-400 px-2 py-1">895</td><td class="border border-slate-400 px-2 py-1">30</td><td class="border border-slate-400 px-2 py-1">2340</td></tr>
          <tr><td class="border border-slate-400 px-2 py-1 font-bold">PA-40</td><td class="border border-slate-400 px-2 py-1">25.4</td><td class="border border-slate-400 px-2 py-1">1198</td><td class="border border-slate-400 px-2 py-1">40</td><td class="border border-slate-400 px-2 py-1">3360</td></tr>
        </tbody>
      </table>
      <table class="text-center text-xs border-collapse border border-slate-400 bg-white">
        <caption class="text-xs font-bold text-slate-600 mb-1">表（二）</caption>
        <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-2 py-1">PB燈管類別</th><th class="border border-slate-400 px-2 py-1">直徑(毫米)</th><th class="border border-slate-400 px-2 py-1">長度(毫米)</th><th class="border border-slate-400 px-2 py-1">功率(瓦)</th><th class="border border-slate-400 px-2 py-1">光通量(流明)</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-400 px-2 py-1 font-bold">PB-14</td><td class="border border-slate-400 px-2 py-1">15.8</td><td class="border border-slate-400 px-2 py-1">549</td><td class="border border-slate-400 px-2 py-1">14</td><td class="border border-slate-400 px-2 py-1">1200</td></tr>
          <tr><td class="border border-slate-400 px-2 py-1 font-bold">PB-28</td><td class="border border-slate-400 px-2 py-1">15.8</td><td class="border border-slate-400 px-2 py-1">1149</td><td class="border border-slate-400 px-2 py-1">28</td><td class="border border-slate-400 px-2 py-1">2600</td></tr>
        </tbody>
      </table>
    </div>`,
    options: {
      A: "甲、乙皆正確",
      B: "甲、乙皆錯誤",
      C: "甲正確，乙錯誤",
      D: "甲錯誤，乙正確"
    },
    answer: "D",
    trapHint: "「光通量與功率的比值」即 $\\frac{\\text{光通量}}{\\text{功率}}$，勿將只看光通量大小當成發光效率。",
    solution: "計算各燈管的發光效率（光通量 $\\div$ 功率）：PA-20 為 $\\dfrac{1440}{20} = 72$，PA-30 為 $\\dfrac{2340}{30} = 78$，PA-40 為 $\\dfrac{3360}{40} = 84$；PB-14 為 $\\dfrac{1200}{14} \\approx 85.7$。故 PA-20 ($72$) $<$ PB-14 ($85.7$)，甲錯誤；PA 中功率越大發光效率越高（$72 < 78 < 84$），乙正確。選 <strong>(D)</strong>。"
  },
  {
    id: "111-Q25",
    year: "111",
    number: 25,
    unitId: "grade7-equations",
    unitName: "七上：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "有一間公司請水電工程廠商安裝日光燈管，廠商提供兩種方案如表（三）所示（已知每支 PA-40 燈管功率為 $40$ 瓦，每支 PB-28 燈管功率為 $28$ 瓦）。已知 $n$ 支功率皆為 $w$ 瓦的燈管都使用 $t$ 小時後消耗的電能（度）$= \\dfrac{n}{1000} \\times w \\times t$，若每支燈管使用時間皆相同，且只考慮燈管消耗的電能並以每度 $5$ 元計算電費，則兩種方案相比，燈管使用時間至少要超過多少小時，採用省電方案所節省的電費才會高於兩者相差的施工費用？",
    svg: `<div class="overflow-x-auto"><table class="mx-auto text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
      <caption class="text-xs font-bold text-slate-600 mb-1">表（三）</caption>
      <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5">方案</th><th class="border border-slate-400 px-3 py-1.5">施工內容</th><th class="border border-slate-400 px-3 py-1.5">施工費用(含材料費)</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">基本方案</td><td class="border border-slate-400 px-3 py-1">安裝 90 支 PA-40 日光燈管</td><td class="border border-slate-400 px-3 py-1">45000 元</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">省電方案</td><td class="border border-slate-400 px-3 py-1">安裝 120 支 PB-28 日光燈管</td><td class="border border-slate-400 px-3 py-1">60000 元</td></tr>
      </tbody>
    </table></div>`,
    options: { A: "$12200$", B: "$12300$", C: "$12400$", D: "$12500$" },
    answer: "D",
    trapHint: "先算出兩種方案的總功率差：$90 \\times 40 - 120 \\times 28 = 3600 - 3360 = 240$ 瓦（即每小時省 $0.24$ 度電），乘以每度 $5$ 元得每小時省 $1.2$ 元電費。",
    solution: "兩方案施工費用相差 $60000 - 45000 = 15000$ 元。使用 $t$ 小時省下的電費為 $\\left(\\dfrac{90 \\times 40}{1000} - \\dfrac{120 \\times 28}{1000}\\right) \\times t \\times 5 = (3.6 - 3.36) \\times 5t = 1.2t$ 元。令 $1.2t > 15000 \\implies t > 12500$ 小時，故選 <strong>(D)</strong>。"
  }
]);
