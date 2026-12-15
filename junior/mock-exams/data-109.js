/**
 * 國中教育會考歷屆練習區 — 109 年國中教育會考（第 1 ~ 26 題完整收錄）
 * ------------------------------------------------------------------
 * 依據官方試題本（109P_Math150DPI.pdf）與官方參考答案（109P_Answer.pdf）建置，
 * 含圖形題目皆以高解析 SVG 向量圖或 HTML 表格呈現，並附完整詳解與易錯提醒。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "109-Q01",
    year: "109",
    number: 1,
    unitId: "grade7-integers",
    unitName: "七上：正負數的乘法",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "已知 $a = (-12) \\times (-23) \\times (-34) \\times (-45)$，$b = (-123) \\times (-234) \\times (-345)$，判斷下列敘述何者正確？",
    svg: "",
    options: {
      A: "$a$、$b$ 皆為正數",
      B: "$a$、$b$ 皆為負數",
      C: "$a$ 為正數，$b$ 為負數",
      D: "$a$ 為負數，$b$ 為正數"
    },
    answer: "C",
    trapHint: "連乘算式不需算出實際數值，只要數「負號的個數」：偶數個負號相乘為正、奇數個負號相乘為負。",
    solution: "$a$ 為 $4$ 個負數相乘（偶數個負號），故 $a > 0$（正數）；$b$ 為 $3$ 個負數相乘（奇數個負號），故 $b < 0$（負數）。因此選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q02",
    year: "109",
    number: 2,
    unitId: "grade7-integers",
    unitName: "七上：指數律",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $2^3 \\times 5^3$ 之值為何？",
    svg: "",
    options: { A: "$30$", B: "$90$", C: "$1000$", D: "$1000000$" },
    answer: "C",
    trapHint: "利用指數律 $a^n \\times b^n = (a \\times b)^n$，切勿誤算成 $(2 \\times 5)^{3+3} = 10^6$。",
    solution: "$2^3 \\times 5^3 = (2 \\times 5)^3 = 10^3 = 1000$，故選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q03",
    year: "109",
    number: 3,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "小真煮好了 $25$ 顆湯圓，其中 $15$ 顆為芝麻湯圓，$10$ 顆為花生湯圓。已知小真想從煮好的湯圓中撈一顆，若每顆湯圓被小真撈到的機會相等，則他撈到花生湯圓的機率為何？",
    svg: "",
    options: { A: "$\\frac{1}{2}$", B: "$\\frac{2}{3}$", C: "$\\frac{2}{5}$", D: "$\\frac{1}{10}$" },
    answer: "C",
    trapHint: "注意題目問的是「花生湯圓」（$10$ 顆），不要看成芝麻湯圓（$15$ 顆），且分母為總數 $25$ 顆。",
    solution: "撈到花生湯圓的機率為 $\\frac{10}{25} = \\frac{2}{5}$，故選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q04",
    year: "109",
    number: 4,
    unitId: "grade8-roots",
    unitName: "八上：根式的化簡與運算",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "算式 $\\sqrt{2} \\times (\\sqrt{48} - \\sqrt{12})$ 之值為何？",
    svg: "",
    options: { A: "$6\\sqrt{2}$", B: "$2\\sqrt{6}$", C: "$2\\sqrt{21}$", D: "$4\\sqrt{6} - 2\\sqrt{3}$" },
    answer: "B",
    trapHint: "先將括號內的 $\\sqrt{48}$ 與 $\\sqrt{12}$ 化簡為最簡根式再合併，切勿直接用 $48 - 12 = 36$。",
    solution: "$\\sqrt{48} = 4\\sqrt{3}$，$\\sqrt{12} = 2\\sqrt{3}$。<br>原式 $= \\sqrt{2} \\times (4\\sqrt{3} - 2\\sqrt{3}) = \\sqrt{2} \\times 2\\sqrt{3} = 2\\sqrt{6}$，故選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q05",
    year: "109",
    number: 5,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形的性質",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（一），平行四邊形 $ABCD$ 中，$\\angle A = 100^\\circ$。若 $\\angle ABD : \\angle DBC = 3 : 2$，則 $\\angle DBC$ 的度數為何？",
    svg: `<svg viewBox="0 0 220 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="65,25 190,25 155,120 30,120" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="30" y1="120" x2="190" y2="25" stroke="#2563eb" stroke-width="1.6"/>
      <text x="54" y="21" font-size="13" font-weight="bold">A</text>
      <text x="20" y="135" font-size="13" font-weight="bold">B</text>
      <text x="156" y="135" font-size="13" font-weight="bold">C</text>
      <text x="193" y="23" font-size="13" font-weight="bold">D</text>
      <text x="95" y="146" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: { A: "$32$", B: "$40$", C: "$48$", D: "$60$" },
    answer: "A",
    trapHint: "平行四邊形的鄰角互補（$\\angle A + \\angle ABC = 180^\\circ$），先算出 $\\angle ABC = 80^\\circ$，再按 $3:2$ 分配。",
    solution: "在平行四邊形 $ABCD$ 中，$\\angle ABC = 180^\\circ - \\angle A = 180^\\circ - 100^\\circ = 80^\\circ$。<br>又 $\\angle ABD : \\angle DBC = 3 : 2$，故 $\\angle DBC = 80^\\circ \\times \\frac{2}{3+2} = 32^\\circ$，選 <strong>(A)</strong>。"
  },
  {
    id: "109-Q06",
    year: "109",
    number: 6,
    unitId: "grade7-integers",
    unitName: "七上：數線與絕對值",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "圖（二）數線上的 $A$、$B$、$C$ 三點所表示的數分別為 $a$、$b$、$c$，且原點為 $O$。根據圖中各點位置，判斷下列四個式子的值何者最大？",
    svg: `<svg viewBox="0 0 260 85" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr109-6" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <line x1="15" y1="36" x2="245" y2="36" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr109-6)"/>
      <circle cx="40" cy="36" r="3" fill="#1e293b"/>
      <text x="36" y="25" font-size="12" font-weight="bold">B</text>
      <text x="36" y="54" font-size="12" font-style="italic">b</text>
      <circle cx="88" cy="36" r="3" fill="#1e293b"/>
      <text x="84" y="25" font-size="12" font-weight="bold">C</text>
      <text x="84" y="54" font-size="12" font-style="italic">c</text>
      <circle cx="178" cy="36" r="3" fill="#dc2626"/>
      <text x="173" y="25" font-size="12" font-weight="bold" fill="#dc2626">O</text>
      <circle cx="218" cy="36" r="3" fill="#1e293b"/>
      <text x="214" y="25" font-size="12" font-weight="bold">A</text>
      <text x="214" y="54" font-size="12" font-style="italic">a</text>
      <text x="130" y="76" font-size="11" fill="#475569" text-anchor="middle">圖（二）</text>
    </svg>`,
    options: { A: "$|a| + |b|$", B: "$|a| + |c|$", C: "$|a - c|$", D: "$|b - c|$" },
    answer: "A",
    trapHint: "將絕對值視為數線上的「距離」：$|a| = \\overline{OA}$、$|b| = \\overline{OB}$、$|a-c| = \\overline{AC}$、$|b-c| = \\overline{BC}$。",
    solution: "由數線位置可知 $b < c < 0 < a$，且 $\\overline{OB} > \\overline{OC}$。<br>(A) $|a| + |b| = \\overline{OA} + \\overline{OB} = \\overline{AB}$<br>(B) $|a| + |c| = \\overline{OA} + \\overline{OC} = \\overline{AC}$<br>(C) $|a - c| = \\overline{AC}$<br>(D) $|b - c| = \\overline{BC}$<br>因為線段 $\\overline{AB}$ 最長，故選 <strong>(A)</strong>。"
  },
  {
    id: "109-Q07",
    year: "109",
    number: 7,
    unitId: "grade8-poly",
    unitName: "八上：多項式的除法",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "計算 $2x^2 - 3$ 除以 $x + 1$ 後，得商式和餘式分別為何？",
    svg: "",
    options: {
      A: "商式為 $2$，餘式為 $-5$",
      B: "商式為 $2x - 5$，餘式為 $5$",
      C: "商式為 $2x + 2$，餘式為 $-1$",
      D: "商式為 $2x - 2$，餘式為 $-1$"
    },
    answer: "D",
    trapHint: "被除式 $2x^2 - 3$ 缺少一次項，作直式除法時務必「補 $0x$」（寫成 $2x^2 + 0x - 3$）才不會對錯位！",
    solution: "補項後寫成 $(2x^2 + 0x - 3) \\div (x + 1)$：<br>$2x^2 + 0x - 3 = (x + 1)(2x - 2) - 1$，故商式為 $2x - 2$，餘式為 $-1$，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q08",
    year: "109",
    number: 8,
    unitId: "grade7-integers",
    unitName: "七上：質因數分解",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "下列何者可表示成兩個質數的乘積？",
    svg: "",
    options: { A: "$81$", B: "$82$", C: "$83$", D: "$84$" },
    answer: "B",
    trapHint: "注意 $83$ 本身是質數（不能寫成兩個質數乘積），而 $81 = 3^4$、$84 = 2^2 \\times 3 \\times 7$ 都超過兩個質因數。",
    solution: "分別作質因數分解：<br>(A) $81 = 3^4$<br>(B) $82 = 2 \\times 41$（$2$ 與 $41$ 皆為質數）<br>(C) $83$ 為質數<br>(D) $84 = 2^2 \\times 3 \\times 7$<br>故選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q09",
    year: "109",
    number: 9,
    unitId: "grade7-coordinates",
    unitName: "七下：直角坐標與方位移動",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "已知小薇住家的西方 $100$ 公尺處為車站，住家的北方 $200$ 公尺處為學校，且從學校往東方走 $100$ 公尺，再往南方走 $400$ 公尺可到達公園。若小薇將住家、車站、學校分別標示在坐標平面上的 $(2, 0)$、$(0, 0)$、$(2, 4)$ 三點，則公園應標示在此坐標平面上的哪一點？",
    svg: "",
    options: { A: "$(4, -4)$", B: "$(4, 12)$", C: "$(0, -4)$", D: "$(0, 12)$" },
    answer: "A",
    trapHint: "先找出比例尺：住家 $(2, 0)$ 到車站 $(0, 0)$ 相距 $2$ 單位 $= 100$ 公尺，故坐標平面上的 $1$ 單位代表實際 $50$ 公尺。",
    solution: "由住家 $(2,0)$ 西方 $100$ 公尺為車站 $(0,0)$ 可知，$100$ 公尺對應 $2$ 單位（即 $1$ 單位 $= 50$ 公尺）。<br>從學校 $(2, 4)$ 往東 $100$ 公尺（$x$ 坐標 $+2$），再往南 $400$ 公尺（$y$ 坐標 $-8$），得公園坐標為 $(2 + 2, 4 - 8) = (4, -4)$，選 <strong>(A)</strong>。"
  },
  {
    id: "109-Q10",
    year: "109",
    number: 10,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式（平方根法）",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "若一元二次方程式 $5(x - 4)^2 = 125$ 的解為 $a$、$b$，且 $a > b$，則 $2a + b$ 之值為何？",
    svg: "",
    options: { A: "$-7$", B: "$-1$", C: "$11$", D: "$17$" },
    answer: "D",
    trapHint: "開平方根時記得取正負號 $\\pm 5$，勿漏掉負根；最後注意題目條件 $a > b$。",
    solution: "兩邊同除以 $5$ 得 $(x - 4)^2 = 25 \\implies x - 4 = \\pm 5 \\implies x = 9$ 或 $-1$。<br>因 $a > b$，故 $a = 9, b = -1$，則 $2a + b = 2(9) + (-1) = 17$，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q11",
    year: "109",
    number: 11,
    unitId: "grade7-coordinates",
    unitName: "七下：線型函數圖形",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "圖（三）的坐標平面上有 $A$、$B$、$C$、$D$ 四點，其中恰有三點在函數 $y = px + q$ 的圖形上，且 $p$、$q$ 為兩數。根據圖中四點的位置，判斷下列哪一點<u>不在</u>函數 $y = px + q$ 的圖形上？",
    svg: `<svg viewBox="0 0 210 180" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr109-11" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <line x1="15" y1="135" x2="195" y2="135" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr109-11)"/>
      <line x1="55" y1="165" x2="55" y2="15" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr109-11)"/>
      <text x="197" y="139" font-size="13" font-style="italic" font-weight="bold">x</text>
      <text x="51" y="12" font-size="13" font-style="italic" font-weight="bold">y</text>
      <text x="41" y="148" font-size="12" font-style="italic" font-weight="bold">O</text>
      <circle cx="72" cy="52" r="3" fill="#1e293b"/>
      <text x="68" y="45" font-size="12" font-weight="bold">A</text>
      <circle cx="152" cy="78" r="3" fill="#2563eb"/>
      <text x="148" y="71" font-size="12" font-weight="bold" fill="#2563eb">B</text>
      <circle cx="96" cy="94" r="3" fill="#1e293b"/>
      <text x="92" y="87" font-size="12" font-weight="bold">C</text>
      <circle cx="119" cy="135" r="3" fill="#1e293b"/>
      <text x="117" y="127" font-size="12" font-weight="bold">D</text>
      <text x="105" y="175" font-size="11" fill="#475569" text-anchor="middle">圖（三）</text>
    </svg>`,
    options: { A: "$A$", B: "$B$", C: "$C$", D: "$D$" },
    answer: "B",
    trapHint: "線型函數 $y = px + q$ 的圖形是一條直線，用直尺概念觀察哪三點共線。",
    solution: "觀察圖（三）各點相對位置，$A$、$C$、$D$ 三點可連成一條往右下傾斜的直線，而 $B$ 點明顯偏離該直線（在直線右上方），故 $B$ 點不在圖形上，選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q12",
    year: "109",
    number: 12,
    unitId: "grade9-circles",
    unitName: "九上：圓的定義",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "圖（四）表示平面上 $A$、$B$ 兩點與直線 $L$ 的位置關係，其中 $B$ 點在 $L$ 上。若有一動點 $P$ 從 $A$ 點開始移動，移動過程中與 $B$ 點的距離保持不變，則下列關於 $P$ 點移動路徑的敘述，何者正確？",
    svg: `<svg viewBox="0 0 220 140" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="92" x2="185" y2="92" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="105" cy="36" r="2.8" fill="#1e293b"/>
      <text x="112" y="38" font-size="13" font-weight="bold" font-style="italic">A</text>
      <circle cx="135" cy="92" r="2.8" fill="#1e293b"/>
      <text x="131" y="110" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="190" y="96" font-size="13" font-weight="bold" font-style="italic">L</text>
      <text x="110" y="132" font-size="11" fill="#475569" text-anchor="middle">圖（四）</text>
    </svg>`,
    options: {
      A: "在與直線 $L$ 平行且通過 $A$ 點的直線上",
      B: "在與直線 $L$ 垂直且通過 $A$ 點的直線上",
      C: "在以 $B$ 點為圓心且通過 $A$ 點的圓上",
      D: "在以 $\\overline{AB}$ 為直徑的圓上"
    },
    answer: "C",
    trapHint: "「到一定點 $B$ 距離相等的所有點」所組成的圖形就是圓，$B$ 為圓心、$\\overline{AB}$ 為半徑。",
    solution: "$P$ 點移動過程中 $\\overline{PB} = \\overline{AB}$（定值），依圓的定義，$P$ 點的軌跡是以 $B$ 點為圓心、$\\overline{AB}$ 為半徑（即通過 $A$ 點）的圓，故選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q13",
    year: "109",
    number: 13,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計長條圖與中位數",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "圖（五）為甲班 $36$ 名學生參加投籃測驗的投進球數長條圖。判斷甲班學生中，有多少人的投進球數<u>小於</u>該班學生投進球數的中位數？",
    svg: `<svg viewBox="0 0 280 215" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#cbd5e1" stroke-width="0.8">
        <line x1="55" y1="154" x2="255" y2="154"/><line x1="55" y1="138" x2="255" y2="138"/>
        <line x1="55" y1="122" x2="255" y2="122"/><line x1="55" y1="106" x2="255" y2="106"/>
        <line x1="55" y1="90" x2="255" y2="90"/><line x1="55" y1="74" x2="255" y2="74"/>
        <line x1="55" y1="58" x2="255" y2="58"/><line x1="55" y1="42" x2="255" y2="42"/>
      </g>
      <line x1="55" y1="170" x2="255" y2="170" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="55" y1="30" x2="55" y2="170" stroke="#1e293b" stroke-width="1.6"/>
      <g font-size="10" text-anchor="end" fill="#1e293b">
        <text x="50" y="173">0</text><text x="50" y="157">1</text><text x="50" y="141">2</text>
        <text x="50" y="125">3</text><text x="50" y="109">4</text><text x="50" y="93">5</text>
        <text x="50" y="77">6</text><text x="50" y="61">7</text><text x="50" y="45">8</text>
      </g>
      <text x="20" y="96" font-size="10" fill="#334155" writing-mode="tb">次數(人)</text>
      <!-- Bars: 0->2, 1->3, 2->5, 3->4, 4->6, 5->8, 6->8 -->
      <rect x="65" y="138" width="16" height="32" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="92" y="122" width="16" height="48" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="119" y="90" width="16" height="80" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="146" y="106" width="16" height="64" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="173" y="74" width="16" height="96" fill="#60a5fa" stroke="#1e293b"/>
      <rect x="200" y="42" width="16" height="128" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="227" y="42" width="16" height="128" fill="#94a3b8" stroke="#1e293b"/>
      <g font-size="10" text-anchor="middle" fill="#1e293b">
        <text x="73" y="183">0</text><text x="100" y="183">1</text><text x="127" y="183">2</text>
        <text x="154" y="183">3</text><text x="181" y="183">4</text><text x="208" y="183">5</text>
        <text x="235" y="183">6</text>
      </g>
      <text x="155" y="197" font-size="11" fill="#334155" text-anchor="middle">投進球數(球)</text>
      <text x="155" y="211" font-size="11" fill="#475569" text-anchor="middle">圖（五）</text>
    </svg>`,
    options: { A: "$10$", B: "$14$", C: "$17$", D: "$18$" },
    answer: "B",
    trapHint: "題目問「小於」中位數的人數，不包含「等於」中位數（$4$ 球）的那 $6$ 位同學！",
    solution: "共 $36$ 人，中位數為由小到大第 $18$ 與第 $19$ 人的平均。<br>累積人數：$0$ 球（$2$ 人）、$1$ 球（$3$ 人）、$2$ 球（$5$ 人）、$3$ 球（$4$ 人），累計 $2 + 3 + 5 + 4 = 14$ 人；加上 $4$ 球的 $6$ 人共 $20$ 人，故第 $18, 19$ 人皆為 $4$ 球，中位數為 $4$ 球。<br>投進球數小於 $4$ 球（即 $0$～$3$ 球）共有 $14$ 人，選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q14",
    year: "109",
    number: 14,
    unitId: "grade7-equations",
    unitName: "七上：一元一次式與折扣計算",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（六）為朵朵披薩屋的公告。若一個夏威夷披薩調漲前的售價為 $x$ 元，則會員購買一個夏威夷披薩的花費，公告前後相差多少元？",
    svg: `<svg viewBox="0 0 230 140" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="8" width="210" height="106" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
      <text x="115" y="29" font-size="14" font-weight="bold" text-anchor="middle" fill="#1e293b">公　告</text>
      <text x="22" y="49" font-size="11" fill="#334155">因近期食材成本提高，故即日起</text>
      <text x="22" y="70" font-size="11.5" font-weight="bold" fill="#1e293b">1. 披薩售價皆調漲 10%。</text>
      <text x="22" y="90" font-size="11.5" font-weight="bold" fill="#1e293b">2. 會員結帳優惠從打八五折</text>
      <text x="36" y="106" font-size="11.5" font-weight="bold" fill="#1e293b">調整為打九折。</text>
      <text x="115" y="132" font-size="11" fill="#475569" text-anchor="middle">圖（六）</text>
    </svg>`,
    options: { A: "$0.05x$", B: "$0.09x$", C: "$0.14x$", D: "$0.15x$" },
    answer: "C",
    trapHint: "「調漲 $10\\%$ 再打九折」是連乘 $1.1x \\times 0.9 = 0.99x$，並非直接相抵變回原價 $x$！",
    solution: "公告前會員花費 $= 0.85x$ 元。<br>公告後售價變為 $1.1x$ 元，會員打九折花費 $= 1.1x \\times 0.9 = 0.99x$ 元。<br>前後相差 $0.99x - 0.85x = 0.14x$ 元，選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q15",
    year: "109",
    number: 15,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形與三角形面積",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "平行四邊形 $ABCD$ 中，$E$ 點在 $\\overline{BC}$ 上，$P$、$Q$ 兩點在 $\\overline{AD}$ 上，其位置如圖（七）所示。若 $\\overline{PB}$ 與 $\\overline{AE}$ 相交於 $R$ 點，$\\overline{QB}$ 與 $\\overline{AE}$ 相交於 $S$ 點，則下列三角形面積的大小關係，何者正確？",
    svg: `<svg viewBox="0 0 220 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="75,25 190,25 150,120 35,120" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="75" y1="25" x2="82" y2="120" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="112" y1="25" x2="35" y2="120" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="112" y1="25" x2="82" y2="120" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="138" y1="25" x2="35" y2="120" stroke="#dc2626" stroke-width="1.4"/>
      <line x1="138" y1="25" x2="82" y2="120" stroke="#dc2626" stroke-width="1.4"/>
      <circle cx="112" cy="25" r="2.5" fill="#2563eb"/>
      <circle cx="138" cy="25" r="2.5" fill="#dc2626"/>
      <text x="69" y="19" font-size="12" font-weight="bold">A</text>
      <text x="108" y="19" font-size="12" font-weight="bold" fill="#2563eb">P</text>
      <text x="135" y="19" font-size="12" font-weight="bold" fill="#dc2626">Q</text>
      <text x="192" y="25" font-size="12" font-weight="bold">D</text>
      <text x="26" y="135" font-size="12" font-weight="bold">B</text>
      <text x="79" y="135" font-size="12" font-weight="bold">E</text>
      <text x="150" y="135" font-size="12" font-weight="bold">C</text>
      <text x="112" y="148" font-size="11" fill="#475569" text-anchor="middle">圖（七）</text>
    </svg>`,
    options: {
      A: "$\\triangle PBE > \\triangle QBE$，$\\triangle PRE > \\triangle QSE$",
      B: "$\\triangle PBE < \\triangle QBE$，$\\triangle PRE < \\triangle QSE$",
      C: "$\\triangle PBE = \\triangle QBE$，$\\triangle PRE > \\triangle QSE$",
      D: "$\\triangle PBE = \\triangle QBE$，$\\triangle PRE < \\triangle QSE$"
    },
    answer: "D",
    trapHint: "$\\triangle PBE$ 與 $\\triangle QBE$ 同底 $\\overline{BE}$ 且等高（$\\overline{AD} \\parallel \\overline{BC}$）；再分別扣掉 $\\triangle RBE$ 與 $\\triangle SBE$ 即可比較 $\\triangle PRE$ 與 $\\triangle QSE$。",
    solution: "因 $\\overline{AD} \\parallel \\overline{BC}$，$\\triangle PBE$ 與 $\\triangle QBE$ 同底 $\\overline{BE}$ 且等高，故 $\\triangle PBE$ 面積 $= \\triangle QBE$ 面積。<br>又交點 $R$ 在 $\\overline{AE}$ 上較 $S$ 點高（$R$ 離 $\\overline{BE}$ 較遠），故 $\\triangle RBE > \\triangle SBE$。<br>因此 $\\triangle PRE = \\triangle PBE - \\triangle RBE < \\triangle QBE - \\triangle SBE = \\triangle QSE$，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q16",
    year: "109",
    number: 16,
    unitId: "grade7-ratios",
    unitName: "七下：連比與應用問題",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "中秋節時阿柚製作的廣式月餅、蛋黃酥、鳳梨酥的數量比為 $2 : 1 : 3$，其中只有製作廣式月餅和蛋黃酥時使用鹹蛋黃。若阿柚製作每個廣式月餅時使用 $2$ 顆鹹蛋黃，製作每個蛋黃酥時使用 $1$ 顆鹹蛋黃，且總共使用 $120$ 顆鹹蛋黃，則他製作了幾個鳳梨酥？",
    svg: "",
    options: { A: "$45$", B: "$60$", C: "$72$", D: "$120$" },
    answer: "C",
    trapHint: "數量比是 $2:1:3$，不是鹹蛋黃的比！需將「數量 $\\times$ 每個所需鹹蛋黃數」相加後再等於 $120$。",
    solution: "設廣式月餅、蛋黃酥、鳳梨酥數量分別為 $2k$、$k$、$3k$ 個。<br>鹹蛋黃總數 $= 2(2k) + 1(k) = 5k = 120 \\implies k = 24$。<br>故鳳梨酥製作了 $3k = 3 \\times 24 = 72$ 個，選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q17",
    year: "109",
    number: 17,
    unitId: "grade8-pythagorean",
    unitName: "八上：畢氏定理與線對稱",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "如圖（八），$P$ 點為矩形 $ABCD$ 兩對角線的交點，將 $P$ 點分別以 $\\overline{AD}$、$\\overline{BC}$ 為對稱軸畫出對稱點 $Q$、$R$，形成六邊形 $QABRCD$。若 $\\overline{AB} = 2$，$\\overline{AD} = 4$，則六邊形 $QABRCD$ 的周長為何？",
    svg: `<svg viewBox="0 0 210 190" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="105,25 165,55 165,115 105,145 45,115 45,55" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="45" y1="55" x2="165" y2="55" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="45" y1="115" x2="165" y2="115" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="105" cy="85" r="2.8" fill="#dc2626"/>
      <text x="110" y="89" font-size="12" font-weight="bold" fill="#dc2626">P</text>
      <text x="101" y="19" font-size="13" font-weight="bold">Q</text>
      <text x="30" y="59" font-size="13" font-weight="bold">A</text>
      <text x="170" y="59" font-size="13" font-weight="bold">D</text>
      <text x="30" y="119" font-size="13" font-weight="bold">B</text>
      <text x="170" y="119" font-size="13" font-weight="bold">C</text>
      <text x="101" y="162" font-size="13" font-weight="bold">R</text>
      <text x="105" y="182" font-size="11" fill="#475569" text-anchor="middle">圖（八）</text>
    </svg>`,
    options: { A: "$12$", B: "$4 + 2\\sqrt{6}$", C: "$4 + 4\\sqrt{3}$", D: "$4 + 4\\sqrt{5}$" },
    answer: "D",
    trapHint: "周長只算外圍的六條邊（$\\overline{QA} + \\overline{AB} + \\overline{BR} + \\overline{RC} + \\overline{CD} + \\overline{DQ}$），不要把內部的 $\\overline{AD}$ 與 $\\overline{BC}$ 算進去！",
    solution: "$P$ 為矩形中心，故 $P$ 到 $\\overline{AD}$ 的距離為 $\\frac{\\overline{AB}}{2} = 1$，對稱點 $Q$ 到 $\\overline{AD}$ 的距離亦為 $1$，且垂足為 $\\overline{AD}$ 中點（將 $\\overline{AD}$ 分成兩段各長 $2$）。<br>由畢氏定理得 $\\overline{QA} = \\overline{QD} = \\sqrt{1^2 + 2^2} = \\sqrt{5}$，同理 $\\overline{RB} = \\overline{RC} = \\sqrt{5}$。<br>六邊形周長 $= 4\\sqrt{5} + 2 + 2 = 4 + 4\\sqrt{5}$，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q18",
    year: "109",
    number: 18,
    unitId: "grade7-equations",
    unitName: "七下：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（九）為小麗和小歐依序進入電梯時，電梯因超重而警示音響起的過程，且過程中沒有其他人進出。已知當電梯乘載的重量超過 $300$ 公斤時警示音會響起，且小麗、小歐的重量分別為 $50$ 公斤、$70$ 公斤。若小麗進入電梯前，電梯內已乘載的重量為 $x$ 公斤，則所有滿足題意的 $x$ 可用下列哪一個不等式表示？",
    svg: `<svg viewBox="0 0 300 105" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="88" height="72" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
      <text x="50" y="28" font-size="11" font-weight="bold" text-anchor="middle" fill="#1e293b">1. 進入前</text>
      <text x="50" y="48" font-size="11" text-anchor="middle" fill="#334155">原重 x 公斤</text>
      <text x="50" y="66" font-size="11" text-anchor="middle" fill="#16a34a">（未響）</text>
      <rect x="106" y="8" width="88" height="72" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
      <text x="150" y="28" font-size="11" font-weight="bold" text-anchor="middle" fill="#1e293b">2. 小麗進入</text>
      <text x="150" y="48" font-size="11" text-anchor="middle" fill="#334155">x + 50 公斤</text>
      <text x="150" y="66" font-size="11" text-anchor="middle" fill="#16a34a">（未響）</text>
      <rect x="206" y="8" width="88" height="72" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="250" y="28" font-size="11" font-weight="bold" text-anchor="middle" fill="#dc2626">3. 小歐進入</text>
      <text x="250" y="48" font-size="11" text-anchor="middle" fill="#334155">x + 50 + 70</text>
      <text x="250" y="66" font-size="11" font-weight="bold" text-anchor="middle" fill="#dc2626">嗶—（超重）</text>
      <text x="150" y="98" font-size="11" fill="#475569" text-anchor="middle">圖（九）</text>
    </svg>`,
    options: {
      A: "$180 < x \\le 250$",
      B: "$180 < x \\le 300$",
      C: "$230 < x \\le 250$",
      D: "$230 < x \\le 300$"
    },
    answer: "A",
    trapHint: "「超過 $300$ 公斤才響」表示剛好 $300$ 公斤時不會響（含等號 $\\le$），而小歐進入後響起表示嚴格大於 $300$（不含等號 $>$）。",
    solution: "小麗進入後未響：$x + 50 \\le 300 \\implies x \\le 250$。<br>小歐進入後響起：$x + 50 + 70 > 300 \\implies x > 180$。<br>合併得 $180 < x \\le 250$，選 <strong>(A)</strong>。"
  },
  {
    id: "109-Q19",
    year: "109",
    number: 19,
    unitId: "grade9-circles",
    unitName: "九上：圓周角與三角形邊角關係",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "圓上有 $A$、$B$、$C$、$D$ 四點，其位置如圖（十）所示，其中 $\\overline{AC}$ 與 $\\overline{BD}$ 相交於 $E$ 點，且 $\\overline{AB} = \\overline{BC}$。根據圖中標示的角度，判斷下列四條線段何者的長度最長？",
    svg: `<svg viewBox="0 0 210 205" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="105" cy="95" r="68" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <!-- A(105,27), B(37,95), C(105,163), D(173,95) -->
      <polygon points="105,27 37,95 105,163 173,95" fill="#eff6ff" fill-opacity="0.35" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="105" y1="27" x2="105" y2="163" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="37" y1="95" x2="173" y2="95" stroke="#1e293b" stroke-width="1.6"/>
      <text x="101" y="21" font-size="13" font-weight="bold">A</text>
      <text x="23" y="99" font-size="13" font-weight="bold">B</text>
      <text x="101" y="178" font-size="13" font-weight="bold">C</text>
      <text x="177" y="99" font-size="13" font-weight="bold">D</text>
      <text x="109" y="89" font-size="12" font-weight="bold">E</text>
      <text x="53" y="88" font-size="10.5" fill="#2563eb" font-weight="bold">44°</text>
      <text x="53" y="110" font-size="10.5" fill="#2563eb" font-weight="bold">42°</text>
      <text x="105" y="196" font-size="11" fill="#475569" text-anchor="middle">圖（十）</text>
    </svg>`,
    options: { A: "$\\overline{AE}$", B: "$\\overline{BE}$", C: "$\\overline{CE}$", D: "$\\overline{DE}$" },
    answer: "B",
    trapHint: "先利用等腰 $\\triangle ABC$ 算出底角 $\\angle BAC = \\angle BCA = 47^\\circ$，再用同弧圓周角相等與「大角對大邊」比較四條線段。",
    solution: "在 $\\triangle ABC$ 中，$\\angle ABC = 44^\\circ + 42^\\circ = 86^\\circ$，因 $\\overline{AB} = \\overline{BC}$，故 $\\angle BAC = \\angle BCA = (180^\\circ - 86^\\circ) \\div 2 = 47^\\circ$。<br>由圓周角性質：$\\angle BDC = \\angle BAC = 47^\\circ$，$\\angle ACD = \\angle ABD = 44^\\circ$。<br>利用「大角對大邊」：<br>在 $\\triangle ABE$ 中，$\\angle BAE = 47^\\circ > \\angle ABE = 44^\\circ \\implies \\overline{BE} > \\overline{AE}$；<br>在 $\\triangle BCE$ 中，$\\angle BCE = 47^\\circ > \\angle CBE = 42^\\circ \\implies \\overline{BE} > \\overline{CE}$；<br>在 $\\triangle CDE$ 中，$\\angle CDE = 47^\\circ > \\angle DCE = 44^\\circ \\implies \\overline{CE} > \\overline{DE}$。<br>故 $\\overline{BE}$ 最長，選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q20",
    year: "109",
    number: 20,
    unitId: "grade8-pythagorean",
    unitName: "八下：特殊直角三角形與點到直線距離",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "圖（十一）的正三角形 $ABC$ 與正方形 $CDEF$ 中，$B$、$C$、$D$ 三點共線，且 $\\overline{AC} = 10$，$\\overline{CF} = 8$。若有一動點 $P$ 沿著 $\\overline{CA}$ 由 $C$ 往 $A$ 移動，則 $\\overline{FP}$ 的長度最小為多少？",
    svg: `<svg viewBox="0 0 240 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="62,32 22,128 102,128" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="102" y="52" width="76" height="76" fill="#fef3c7" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="84" cy="85" r="2.8" fill="#dc2626"/>
      <line x1="102" y1="52" x2="84" y2="85" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="58" y="25" font-size="13" font-weight="bold">A</text>
      <text x="11" y="138" font-size="13" font-weight="bold">B</text>
      <text x="98" y="143" font-size="13" font-weight="bold">C</text>
      <text x="178" y="143" font-size="13" font-weight="bold">D</text>
      <text x="180" y="52" font-size="13" font-weight="bold">E</text>
      <text x="100" y="47" font-size="13" font-weight="bold">F</text>
      <text x="71" y="88" font-size="12" font-weight="bold" fill="#dc2626">P</text>
      <text x="115" y="158" font-size="11" fill="#475569" text-anchor="middle">圖（十一）</text>
    </svg>`,
    options: { A: "$4$", B: "$5$", C: "$4\\sqrt{3}$", D: "$5\\sqrt{3}$" },
    answer: "A",
    trapHint: "當 $\\overline{FP} \\perp \\overline{CA}$ 時，$\\overline{FP}$ 長度最小！此時 $\\triangle CFP$ 為 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形。",
    solution: "因 $B, C, D$ 共線，$\\angle ACB = 60^\\circ$、$\\angle FCD = 90^\\circ$，故 $\\angle ACF = 180^\\circ - 60^\\circ - 90^\\circ = 30^\\circ$。<br>當 $\\overline{FP} \\perp \\overline{CA}$ 時，$\\overline{FP}$ 最短。在 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角 $\\triangle CFP$ 中，$\\overline{FP} = \\frac{1}{2}\\overline{CF} = \\frac{1}{2} \\times 8 = 4$，選 <strong>(A)</strong>。"
  },
  {
    id: "109-Q21",
    year: "109",
    number: 21,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數的對稱性",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "坐標平面上有一水平線 $L$ 與二次函數 $y = a(x + 7)^2 - 10$ 的圖形，其中 $a$ 為一正數，且 $L$ 與二次函數圖形相交於 $A$、$C$ 兩點，與 $y$ 軸相交於 $B$ 點，其位置如圖（十二）所示。若 $\\overline{AB} : \\overline{BC} = 5 : 1$，則 $\\overline{AC}$ 的長度為何？",
    svg: `<svg viewBox="0 0 260 175" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr109-21" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <line x1="15" y1="95" x2="245" y2="95" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr109-21)"/>
      <line x1="185" y1="155" x2="185" y2="15" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr109-21)"/>
      <text x="247" y="99" font-size="12" font-style="italic" font-weight="bold">x</text>
      <text x="181" y="12" font-size="12" font-style="italic" font-weight="bold">y</text>
      <line x1="20" y1="74" x2="235" y2="74" stroke="#2563eb" stroke-width="1.6"/>
      <text x="238" y="78" font-size="12" font-style="italic" font-weight="bold" fill="#2563eb">L</text>
      <!-- Parabola vertex at (115, 140), passing through A(45,74) and C(205,74) -->
      <path d="M 32,48 Q 115,232 215,48" fill="none" stroke="#1e293b" stroke-width="2"/>
      <circle cx="48" cy="74" r="2.8" fill="#1e293b"/>
      <text x="52" y="68" font-size="12" font-weight="bold">A</text>
      <circle cx="185" cy="74" r="2.8" fill="#1e293b"/>
      <text x="172" y="68" font-size="12" font-weight="bold">B</text>
      <circle cx="199" cy="74" r="2.8" fill="#1e293b"/>
      <text x="204" y="68" font-size="12" font-weight="bold">C</text>
      <text x="130" y="168" font-size="11" fill="#475569" text-anchor="middle">圖（十二）</text>
    </svg>`,
    options: { A: "$17$", B: "$19$", C: "$21$", D: "$24$" },
    answer: "C",
    trapHint: "拋物線的對稱軸為 $x = -7$，故 $\\overline{AC}$ 的中點 $M$ 的 $x$ 坐標必為 $-7$，即 $M$ 到 $y$ 軸（$B$ 點）的距離為 $7$！",
    solution: "二次函數 $y = a(x + 7)^2 - 10$ 的對稱軸為 $x = -7$，故 $\\overline{AC}$ 的中點 $M$ 坐標之 $x$ 值為 $-7$（即 $\\overline{MB} = 7$）。<br>設 $\\overline{AC} = 6k$，由 $\\overline{AB} : \\overline{BC} = 5 : 1$ 得 $\\overline{AB} = 5k, \\overline{BC} = k$，而中點 $M$ 滿足 $\\overline{MC} = 3k$。<br>因此 $\\overline{MB} = \\overline{MC} - \\overline{BC} = 3k - k = 2k = 7 \\implies k = 3.5$。<br>故 $\\overline{AC} = 6k = 6 \\times 3.5 = 21$，選 <strong>(C)</strong>。"
  },
  {
    id: "109-Q22",
    year: "109",
    number: 22,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：正多邊形內角和",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（十三），直線 $L$ 將正九邊形 $ABCDEFGHI$ 分割成兩個區域，且分別與 $\\overline{AB}$、$\\overline{EF}$ 相交於 $P$ 點、$Q$ 點。若 $\\angle APQ$ 的外角為 $75^\\circ$，則 $\\angle PQE$ 的度數為何？",
    svg: `<svg viewBox="0 0 210 205" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Regular nonagon center (105,98), r=68 -->
      <polygon points="105,30 61,46 38,86 46,132 82,162 128,162 164,132 172,86 149,46" fill="#eff6ff" fill-opacity="0.35" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Line L from near A-B (50,65) to E-F (146,147) -->
      <line x1="36" y1="53" x2="158" y2="157" stroke="#2563eb" stroke-width="1.8"/>
      <text x="103" y="24" font-size="12" font-weight="bold">I</text>
      <text x="53" y="42" font-size="12" font-weight="bold">A</text>
      <text x="25" y="88" font-size="12" font-weight="bold">B</text>
      <text x="33" y="138" font-size="12" font-weight="bold">C</text>
      <text x="74" y="176" font-size="12" font-weight="bold">D</text>
      <text x="128" y="176" font-size="12" font-weight="bold">E</text>
      <text x="169" y="138" font-size="12" font-weight="bold">F</text>
      <text x="176" y="88" font-size="12" font-weight="bold">G</text>
      <text x="152" y="42" font-size="12" font-weight="bold">H</text>
      <text x="26" y="50" font-size="12" font-weight="bold" font-style="italic" fill="#2563eb">L</text>
      <text x="41" y="75" font-size="11" font-weight="bold" fill="#dc2626">P</text>
      <text x="148" y="145" font-size="11" font-weight="bold" fill="#dc2626">Q</text>
      <text x="105" y="196" font-size="11" fill="#475569" text-anchor="middle">圖（十三）</text>
    </svg>`,
    options: { A: "$75$", B: "$85$", C: "$95$", D: "$105$" },
    answer: "B",
    trapHint: "$\\angle APQ$ 的外角即為 $\\angle BPQ = 75^\\circ$，利用六邊形 $PBCDEQ$ 內角和為 $720^\\circ$ 即可求解。",
    solution: "正九邊形每個內角 $= \\frac{(9-2) \\times 180^\\circ}{9} = 140^\\circ$。<br>由題意知 $\\angle BPQ = 75^\\circ$，且六邊形 $PBCDEQ$ 內角和 $= (6-2) \\times 180^\\circ = 720^\\circ$。<br>故 $\\angle PQE = 720^\\circ - 4 \\times 140^\\circ - 75^\\circ = 720^\\circ - 560^\\circ - 75^\\circ = 85^\\circ$，選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q23",
    year: "109",
    number: 23,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "已知有若干片相同的拼圖，其形狀如圖（十四）所示，且拼圖依同方向排列時可緊密拼成一列，此時底部可與直線貼齊。當 $4$ 片拼圖緊密拼成一列時長度為 $23$ 公分，如圖（十五）所示。當 $10$ 片拼圖緊密拼成一列時長度為 $56$ 公分，如圖（十六）所示。求圖（十四）中的拼圖長度為多少公分？",
    svg: `<svg viewBox="0 0 300 185" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖十四 -->
      <text x="20" y="34" font-size="11" fill="#475569">圖（十四）</text>
      <path d="M 95,15 L 125,15 L 125,24 C 132,24 132,34 125,34 L 125,43 L 95,43 L 95,34 C 102,34 102,24 95,24 Z" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="95" y1="48" x2="130" y2="48" stroke="#dc2626" stroke-width="1.2"/>
      <text x="112" y="60" font-size="10" fill="#dc2626" text-anchor="middle">長度</text>
      <!-- 圖十五 -->
      <text x="20" y="92" font-size="11" fill="#475569">圖（十五）</text>
      <line x1="90" y1="106" x2="225" y2="106" stroke="#94a3b8" stroke-width="1"/>
      <g fill="#eff6ff" stroke="#1e293b" stroke-width="1.4">
        <path d="M 95,78 L 125,78 L 125,87 C 132,87 132,97 125,97 L 125,106 L 95,106 L 95,97 C 102,97 102,87 95,87 Z"/>
        <path d="M 125,78 L 155,78 L 155,87 C 162,87 162,97 155,97 L 155,106 L 125,106 L 125,97 C 132,97 132,87 125,87 Z"/>
        <path d="M 155,78 L 185,78 L 185,87 C 192,87 192,97 185,97 L 185,106 L 155,106 L 155,97 C 162,97 162,87 155,87 Z"/>
        <path d="M 185,78 L 215,78 L 215,87 C 222,87 222,97 215,97 L 215,106 L 185,106 L 185,97 C 192,97 192,87 185,87 Z"/>
      </g>
      <line x1="95" y1="115" x2="220" y2="115" stroke="#2563eb" stroke-width="1.2"/>
      <text x="157" y="126" font-size="10.5" fill="#2563eb" font-weight="bold" text-anchor="middle">23 公分</text>
      <!-- 圖十六 -->
      <text x="20" y="152" font-size="11" fill="#475569">圖（十六）</text>
      <line x1="90" y1="166" x2="280" y2="166" stroke="#94a3b8" stroke-width="1"/>
      <g fill="#eff6ff" stroke="#1e293b" stroke-width="1.4">
        <path d="M 95,138 L 125,138 L 125,147 C 132,147 132,157 125,157 L 125,166 L 95,166 L 95,157 C 102,157 102,147 95,147 Z"/>
        <path d="M 125,138 L 155,138 L 155,147 C 162,147 162,157 155,157 L 155,166 L 125,166 L 125,157 C 132,157 132,147 125,147 Z"/>
        <path d="M 215,138 L 245,138 L 245,147 C 252,147 252,157 245,157 L 245,166 L 215,166 L 215,157 C 222,157 222,147 215,147 Z"/>
        <path d="M 245,138 L 275,138 L 275,147 C 282,147 282,157 275,157 L 275,166 L 245,166 L 245,157 C 252,157 252,147 245,147 Z"/>
      </g>
      <text x="188" y="155" font-size="14" fill="#1e293b" text-anchor="middle">……</text>
      <line x1="95" y1="175" x2="280" y2="175" stroke="#2563eb" stroke-width="1.2"/>
      <text x="188" y="184" font-size="10.5" fill="#2563eb" font-weight="bold" text-anchor="middle">56 公分</text>
    </svg>`,
    options: { A: "$5.5$", B: "$5.6$", C: "$5.75$", D: "$6.5$" },
    answer: "D",
    trapHint: "注意看「$1$ 片拼圖的長度」包含右側凸出部分！多拼 $1$ 片增加的長度（$5.5$ 公分）只是「主體寬度」，還須加上右側凸出頭的長度。",
    solution: "由 $4$ 片增加到 $10$ 片（多 $6$ 片），總長度增加 $56 - 23 = 33$ 公分，故每多拼 $1$ 片增加 $33 \\div 6 = 5.5$ 公分。<br>因此 $1$ 片拼圖（含右側凸出）的長度 $= 23 - 3 \\times 5.5 = 23 - 16.5 = 6.5$ 公分，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q24",
    year: "109",
    number: 24,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形的面積比",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "圖（十七）為三角形紙片 $ABC$，其中 $D$ 點和 $E$ 點將 $\\overline{AB}$ 分成三等分，$F$ 點為 $\\overline{DE}$ 中點。若小慕從 $\\overline{AB}$ 上的一點 $P$，沿著與直線 $BC$ 平行的方向將紙片剪開後，剪下的小三角形紙片面積為 $\\triangle ABC$ 的 $\\frac{1}{3}$，則下列關於 $P$ 點位置的敘述，何者正確？",
    svg: `<svg viewBox="0 0 210 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="120,22 45,148 180,148" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="95" cy="64" r="2.8" fill="#1e293b"/>
      <circle cx="82.5" cy="85" r="2.8" fill="#2563eb"/>
      <circle cx="70" cy="106" r="2.8" fill="#1e293b"/>
      <text x="118" y="16" font-size="13" font-weight="bold">A</text>
      <text x="33" y="158" font-size="13" font-weight="bold">B</text>
      <text x="182" y="158" font-size="13" font-weight="bold">C</text>
      <text x="80" y="63" font-size="12" font-weight="bold">D</text>
      <text x="68" y="84" font-size="12" font-weight="bold" fill="#2563eb">F</text>
      <text x="55" y="106" font-size="12" font-weight="bold">E</text>
      <text x="112" y="168" font-size="11" fill="#475569" text-anchor="middle">圖（十七）</text>
    </svg>`,
    options: {
      A: "與 $D$ 點重合",
      B: "與 $E$ 點重合",
      C: "在 $\\overline{DF}$ 上，但不與 $D$ 點也不與 $F$ 點重合",
      D: "在 $\\overline{FE}$ 上，但不與 $F$ 點也不與 $E$ 點重合"
    },
    answer: "D",
    trapHint: "相似三角形的「面積比 $=$ 邊長平方比」！面積比為 $1 : 3$，故邊長比為 $1 : \\sqrt{3}$，不是 $1 : 3$。",
    solution: "沿平行 $\\overline{BC}$ 剪開所得小三角形與 $\\triangle ABC$ 相似，面積比為 $1 : 3$，故對應邊長比 $\\frac{\\overline{AP}}{\\overline{AB}} = \\sqrt{\\frac{1}{3}} = \\frac{1}{\\sqrt{3}}$。<br>比較平方：$\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} < \\frac{1}{3} < \\frac{4}{9} = \\left(\\frac{2}{3}\\right)^2$，故 $\\frac{1}{2} < \\frac{1}{\\sqrt{3}} < \\frac{2}{3}$。<br>因 $\\overline{AF} = \\frac{1}{2}\\overline{AB}$、$\\overline{AE} = \\frac{2}{3}\\overline{AB}$，可知 $P$ 在 $\\overline{FE}$ 上且不與 $F$、$E$ 重合，選 <strong>(D)</strong>。"
  },
  {
    id: "109-Q25",
    year: "109",
    number: 25,
    unitId: "grade7-equations",
    unitName: "七下：函數關係與分類討論",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（十八）為有春蛋糕店的價目表，阿凱原本拿了 $4$ 個蛋糕去結帳，結帳時發現該店正在舉辦優惠活動，優惠方式為每買 $5$ 個蛋糕，其中 $1$ 個價格最低的蛋糕免費，因此阿凱後來多買了 $1$ 個黑櫻桃蛋糕。若阿凱原本的結帳金額為 $x$ 元，後來的結帳金額為 $y$ 元，則 $x$ 與 $y$ 的關係式<u>不可能</u>為下列何者？",
    svg: `<div class="my-2 text-center">
      <div class="text-xs text-slate-600 mb-1">圖（十八）</div>
      <table class="mx-auto border-collapse border border-slate-400 text-xs sm:text-sm">
        <thead>
          <tr class="bg-slate-100">
            <th class="border border-slate-400 px-2 py-1">蛋糕種類</th>
            <th class="border border-slate-400 px-2 py-1">伯爵茶</th>
            <th class="border border-slate-400 px-2 py-1">鮮奶捲</th>
            <th class="border border-slate-400 px-2 py-1">濃起司</th>
            <th class="border border-slate-400 px-2 py-1">黑櫻桃</th>
            <th class="border border-slate-400 px-2 py-1">水果派</th>
            <th class="border border-slate-400 px-2 py-1">千層派</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border border-slate-400 px-2 py-1 font-semibold bg-slate-50">每個價格</td>
            <td class="border border-slate-400 px-2 py-1">$40$ 元</td>
            <td class="border border-slate-400 px-2 py-1">$45$ 元</td>
            <td class="border border-slate-400 px-2 py-1">$45$ 元</td>
            <td class="border border-slate-400 px-2 py-1 font-bold text-blue-700">$55$ 元</td>
            <td class="border border-slate-400 px-2 py-1">$60$ 元</td>
            <td class="border border-slate-400 px-2 py-1">$70$ 元</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    options: { A: "$y = x$", B: "$y = x + 5$", C: "$y = x + 10$", D: "$y = x + 15$" },
    answer: "B",
    trapHint: "後來的金額 $y = x + 55 - (\\text{5個中最低價})$；因為價目表裡沒有 $50$ 元的蛋糕，所以 $y - x$ 不可能等於 $5$。",
    solution: "多買 $1$ 個黑櫻桃蛋糕（$55$ 元）後共 $5$ 個蛋糕，其中價格最低者免費，故 $y = x + 55 - m$（$m$ 為這 $5$ 個蛋糕中的最低價）。<br>由價目表可知 $m$ 可能的值為 $40$、$45$ 或 $55$（若原本 $4$ 個皆 $\\ge 60$ 元，則最低價為黑櫻桃 $55$ 元）：<br>當 $m = 55 \\implies y = x$；當 $m = 45 \\implies y = x + 10$；當 $m = 40 \\implies y = x + 15$。<br>因沒有 $50$ 元的蛋糕，故 $y = x + 5$ 不可能出現，選 <strong>(B)</strong>。"
  },
  {
    id: "109-Q26",
    year: "109",
    number: 26,
    unitId: "grade8-triangle-centers",
    unitName: "九上：三角形的外心與尺規作圖",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十九），銳角三角形 $ABC$ 中，$O$ 點為 $\\overline{AB}$ 中點。甲、乙兩人想在 $\\overline{AC}$ 上找一點 $P$，使得 $\\triangle ABP$ 的外心為 $O$，其作法分別如下：<br>（甲）作過 $B$ 且與 $\\overline{AC}$ 垂直的直線，交 $\\overline{AC}$ 於 $P$ 點，則 $P$ 即為所求<br>（乙）以 $O$ 為圓心，$\\overline{OA}$ 長為半徑畫弧，交 $\\overline{AC}$ 於 $P$ 點，則 $P$ 即為所求<br>對於甲、乙兩人的作法，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 220 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="95,22 30,122 185,122" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="107.5" cy="122" r="2.8" fill="#dc2626"/>
      <text x="91" y="16" font-size="13" font-weight="bold">C</text>
      <text x="19" y="132" font-size="13" font-weight="bold">A</text>
      <text x="188" y="132" font-size="13" font-weight="bold">B</text>
      <text x="104" y="138" font-size="12" font-weight="bold" fill="#dc2626">O</text>
      <text x="110" y="151" font-size="11" fill="#475569" text-anchor="middle">圖（十九）</text>
    </svg>`,
    options: { A: "兩人皆正確", B: "兩人皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "A",
    trapHint: "直角三角形的外心在「斜邊中點」上，且外心到三頂點等距離（$\\overline{OA} = \\overline{OB} = \\overline{OP}$）。",
    solution: "（甲）過 $B$ 作 $\\overline{AC}$ 垂線交 $\\overline{AC}$ 於 $P$，則 $\\angle APB = 90^\\circ$，即 $\\triangle ABP$ 為直角三角形，斜邊 $\\overline{AB}$ 的中點 $O$ 即為外心，作法正確。<br>（乙）以 $O$ 為圓心、$\\overline{OA}$ 為半徑畫弧交 $\\overline{AC}$ 於 $P$，則 $\\overline{OA} = \\overline{OB} = \\overline{OP}$，$O$ 到 $\\triangle ABP$ 三頂點等距，故 $O$ 為外心，作法亦正確。<br>兩人皆正確，選 <strong>(A)</strong>。"
  }
]);
