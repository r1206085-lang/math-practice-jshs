/**
 * 108 年國中教育會考數學科完整 26 題題庫
 * ------------------------------------------------------------------
 * 依據 108P_Math150DPI.pdf 與 108P_Answer.pdf 建置，
 * 所有含圖形之題目皆以高解析 SVG 向量圖（或 HTML 表格）重現。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  // ==================== 108 年國中教育會考（第 1 ~ 26 題完整收錄） ====================
  {
    id: "108-Q01",
    year: "108",
    number: 1,
    unitId: "grade7-operations",
    unitName: "七上：分數的四則運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $-\\dfrac{5}{3} - \\left(-\\dfrac{1}{6}\\right)$ 之值為何？",
    svg: "",
    options: {
      A: "$-\\dfrac{3}{2}$",
      B: "$-\\dfrac{4}{3}$",
      C: "$-\\dfrac{11}{6}$",
      D: "$-\\dfrac{4}{9}$"
    },
    answer: "A",
    trapHint: "減去負數等於加上正數，即 $-(-\\frac{1}{6}) = +\\frac{1}{6}$；通分時分子為 $-10 + 1 = -9$，最後記得約分。",
    solution: "原式 $= -\\dfrac{5}{3} + \\dfrac{1}{6} = -\\dfrac{10}{6} + \\dfrac{1}{6} = -\\dfrac{9}{6} = -\\dfrac{3}{2}$，故選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q02",
    year: "108",
    number: 2,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計圖表判讀",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "某城市分為南、北兩區，圖（一）為 $105$ 年到 $107$ 年該城市兩區的人口數量長條圖。根據圖（一）判斷該城市的總人口數量，從 $105$ 年到 $107$ 年的變化情形為下列何者？",
    svg: `<svg viewBox="0 0 320 220" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hatch108q2" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1e293b" stroke-width="1.5"/>
        </pattern>
      </defs>
      <!-- Legend -->
      <rect x="75" y="10" width="12" height="12" fill="#475569" stroke="#1e293b" stroke-width="1"/>
      <text x="91" y="20" font-size="11" fill="#1e293b">105年</text>
      <rect x="140" y="10" width="12" height="12" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/>
      <text x="156" y="20" font-size="11" fill="#1e293b">106年</text>
      <rect x="205" y="10" width="12" height="12" fill="url(#hatch108q2)" stroke="#1e293b" stroke-width="1"/>
      <text x="221" y="20" font-size="11" fill="#1e293b">107年</text>
      <!-- Grid & Axes -->
      <rect x="65" y="35" width="215" height="140" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="65" y1="55" x2="280" y2="55" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="65" y1="75" x2="280" y2="75" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="65" y1="95" x2="280" y2="95" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="65" y1="115" x2="280" y2="115" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="65" y1="135" x2="280" y2="135" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="65" y1="155" x2="280" y2="155" stroke="#cbd5e1" stroke-width="1"/>
      <!-- Y labels (20px per 500, y=175 is 0, y=35 is 3500) -->
      <text x="60" y="39" font-size="10" text-anchor="end">3500</text>
      <text x="60" y="59" font-size="10" text-anchor="end">3000</text>
      <text x="60" y="79" font-size="10" text-anchor="end">2500</text>
      <text x="60" y="99" font-size="10" text-anchor="end">2000</text>
      <text x="60" y="119" font-size="10" text-anchor="end">1500</text>
      <text x="60" y="139" font-size="10" text-anchor="end">1000</text>
      <text x="60" y="159" font-size="10" text-anchor="end">500</text>
      <text x="60" y="179" font-size="10" text-anchor="end">0</text>
      <!-- Y title -->
      <text x="16" y="65" font-size="11" fill="#1e293b">人</text>
      <text x="16" y="80" font-size="11" fill="#1e293b">口</text>
      <text x="16" y="95" font-size="11" fill="#1e293b">數</text>
      <text x="16" y="110" font-size="11" fill="#1e293b">量</text>
      <text x="14" y="125" font-size="11" fill="#1e293b">（</text>
      <text x="16" y="138" font-size="11" fill="#1e293b">人</text>
      <text x="14" y="151" font-size="11" fill="#1e293b">）</text>
      <!-- 南區 bars: 105: ~1200 (48px), 106: ~2400 (96px), 107: 2000 (80px) -->
      <rect x="85" y="127" width="18" height="48" fill="#475569" stroke="#1e293b" stroke-width="1"/>
      <rect x="111" y="79" width="18" height="96" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/>
      <rect x="137" y="95" width="18" height="80" fill="url(#hatch108q2)" stroke="#1e293b" stroke-width="1"/>
      <!-- 北區 bars: 105: 1000 (40px), 106: 2000 (80px), 107: ~3200 (128px) -->
      <rect x="188" y="135" width="18" height="40" fill="#475569" stroke="#1e293b" stroke-width="1"/>
      <rect x="214" y="95" width="18" height="80" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/>
      <rect x="240" y="47" width="18" height="128" fill="url(#hatch108q2)" stroke="#1e293b" stroke-width="1"/>
      <!-- X labels -->
      <text x="120" y="191" font-size="11" text-anchor="middle">南區</text>
      <text x="223" y="191" font-size="11" text-anchor="middle">北區</text>
      <text x="296" y="191" font-size="11" text-anchor="middle">區域</text>
      <text x="172" y="212" font-size="12" text-anchor="middle" fill="#475569">圖（一）</text>
    </svg>`,
    options: {
      A: "逐年增加",
      B: "逐年減少",
      C: "先增加，再減少",
      D: "先減少，再增加"
    },
    answer: "A",
    trapHint: "題目問的是「總人口數量」（南區 $+$ 北區），南區在 107 年雖微幅減少，但北區大幅增加，不可只看南區就選先增加再減少。",
    solution: "由圖（一）估計各年總人口：<br>105 年：約 $1200 + 1000 = 2200$ 人；<br>106 年：約 $2400 + 2000 = 4400$ 人；<br>107 年：約 $2000 + 3200 = 5200$ 人。<br>可見總人口數呈逐年增加，故選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q03",
    year: "108",
    number: 3,
    unitId: "grade8-polynomials",
    unitName: "八上：多項式的乘法",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "計算 $(2x-3)(3x+4)$ 的結果，與下列哪一個式子相同？",
    svg: "",
    options: {
      A: "$-7x + 4$",
      B: "$-7x - 12$",
      C: "$6x^2 - 12$",
      D: "$6x^2 - x - 12$"
    },
    answer: "D",
    trapHint: "利用分配律展開時，別忘了交叉項 $+8x$ 與 $-9x$，合併後一次項係數為 $-1$。",
    solution: "$(2x-3)(3x+4) = 6x^2 + 8x - 9x - 12 = 6x^2 - x - 12$，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q04",
    year: "108",
    number: 4,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形（直角柱表面積）",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（二）的直角柱由 $2$ 個正三角形底面和 $3$ 個矩形側面組成，其中正三角形面積為 $a$，矩形面積為 $b$。若將 $4$ 個圖（二）的直角柱緊密堆疊成圖（三）的直角柱，則圖（三）中直角柱的表面積為何？",
    svg: `<svg viewBox="0 0 320 155" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（二） -->
      <polygon points="20,115 60,115 40,83" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="40,83 88,55 108,87 60,115" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <text x="64" y="140" font-size="12" text-anchor="middle" fill="#475569">圖（二）</text>
      <!-- 圖（三） -->
      <polygon points="145,115 225,115 185,51" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="185" y1="115" x2="165" y2="83" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="185" y1="115" x2="205" y2="83" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="165" y1="83" x2="205" y2="83" stroke="#1e293b" stroke-width="1.3"/>
      <polygon points="185,51 233,23 273,87 225,115" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="205" y1="83" x2="253" y2="55" stroke="#1e293b" stroke-width="1.3"/>
      <text x="208" y="140" font-size="12" text-anchor="middle" fill="#475569">圖（三）</text>
    </svg>`,
    options: {
      A: "$4a + 2b$",
      B: "$4a + 4b$",
      C: "$8a + 6b$",
      D: "$8a + 12b$"
    },
    answer: "C",
    trapHint: "堆疊後內部的側面會貼合在一起而不算表面積！只看外露的表面：前後底面各有 4 個正三角形，側面 3 個大矩形各有 2 個小矩形。",
    solution: "圖（三）的大直角柱：<br>前、後兩個底面共由 $4 \\times 2 = 8$ 個正三角形組成，面積為 $8a$；<br>$3$ 個大矩形側面各有 $2$ 個小矩形，共 $3 \\times 2 = 6$ 個小矩形，面積為 $6b$。<br>故總表面積為 $8a + 6b$，選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q05",
    year: "108",
    number: 5,
    unitId: "grade8-roots",
    unitName: "八上：平方根與最簡根式",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "若 $\\sqrt{44} = 2\\sqrt{a}$，$\\sqrt{54} = 3\\sqrt{b}$，則 $a+b$ 之值為何？",
    svg: "",
    options: {
      A: "$13$",
      B: "$17$",
      C: "$24$",
      D: "$40$"
    },
    answer: "B",
    trapHint: "將根號外的數平方後放回根號內，或直接對 $44$、$54$ 作質因數分解，切勿直接用 $44 \\div 2$ 與 $54 \\div 3$。",
    solution: "$\\sqrt{44} = \\sqrt{4 \\times 11} = 2\\sqrt{11} \\implies a = 11$；<br>$\\sqrt{54} = \\sqrt{9 \\times 6} = 3\\sqrt{6} \\implies b = 6$。<br>因此 $a + b = 11 + 6 = 17$，故選 <strong>(B)</strong>。"
  },
  {
    id: "108-Q06",
    year: "108",
    number: 6,
    unitId: "grade7-operations",
    unitName: "七上：科學記號",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "民國 $106$ 年 $8$ 月 $15$ 日，大潭發電廠因跳電導致供電短少約 $430$ 萬瓩，造成全臺灣多處地方停電。已知 $1$ 瓩等於 $1$ 千瓦，求 $430$ 萬瓩等於多少瓦？",
    svg: "",
    options: {
      A: "$4.3 \\times 10^7$",
      B: "$4.3 \\times 10^8$",
      C: "$4.3 \\times 10^9$",
      D: "$4.3 \\times 10^{10}$"
    },
    answer: "C",
    trapHint: "「萬」是 $10^4$、「千」是 $10^3$，且 $430 = 4.3 \\times 10^2$，三者指數相加為 $2 + 4 + 3 = 9$。",
    solution: "$430 \\text{ 萬瓩} = 430 \\times 10^4 \\times 10^3 \\text{ 瓦} = (4.3 \\times 10^2) \\times 10^7 = 4.3 \\times 10^9$ 瓦，故選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q07",
    year: "108",
    number: 7,
    unitId: "grade7-coordinates",
    unitName: "七下：直角坐標與直線方程式",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "圖（四）的坐標平面上有原點 $O$ 與 $A$、$B$、$C$、$D$ 四點。若有一直線 $L$ 通過點 $(-3, 4)$ 且與 $y$ 軸垂直，則 $L$ 也會通過下列哪一點？",
    svg: `<svg viewBox="0 0 220 220" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Grid: 18px per unit, O at (100, 125) -->
      <g stroke="#cbd5e1" stroke-width="0.8">
        <line x1="28" y1="17" x2="28" y2="179"/>
        <line x1="46" y1="17" x2="46" y2="179"/>
        <line x1="64" y1="17" x2="64" y2="179"/>
        <line x1="82" y1="17" x2="82" y2="179"/>
        <line x1="118" y1="17" x2="118" y2="179"/>
        <line x1="136" y1="17" x2="136" y2="179"/>
        <line x1="154" y1="17" x2="154" y2="179"/>
        <line x1="172" y1="17" x2="172" y2="179"/>
        <line x1="28" y1="35" x2="190" y2="35"/>
        <line x1="28" y1="53" x2="190" y2="53"/>
        <line x1="28" y1="71" x2="190" y2="71"/>
        <line x1="28" y1="89" x2="190" y2="89"/>
        <line x1="28" y1="107" x2="190" y2="107"/>
        <line x1="28" y1="143" x2="190" y2="143"/>
        <line x1="28" y1="161" x2="190" y2="161"/>
      </g>
      <!-- Axes -->
      <line x1="22" y1="125" x2="198" y2="125" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="198,125 191,122 191,128" fill="#1e293b"/>
      <line x1="100" y1="185" x2="100" y2="12" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="100,12 97,19 103,19" fill="#1e293b"/>
      <text x="202" y="129" font-size="12" font-style="italic" font-weight="bold">x</text>
      <text x="95" y="10" font-size="12" font-style="italic" font-weight="bold">y</text>
      <text x="89" y="137" font-size="11" font-style="italic" font-weight="bold">O</text>
      <text x="115" y="137" font-size="10">1</text>
      <text x="90" y="111" font-size="10">1</text>
      <!-- Points: A(-3,0), B(0,-2), C(4,0), D(0,4) -->
      <circle cx="46" cy="125" r="3.2" fill="#1e293b"/>
      <text x="41" y="119" font-size="12" font-style="italic" font-weight="bold">A</text>
      <circle cx="100" cy="161" r="3.2" fill="#1e293b"/>
      <text x="106" y="166" font-size="12" font-style="italic" font-weight="bold">B</text>
      <circle cx="172" cy="125" r="3.2" fill="#1e293b"/>
      <text x="168" y="119" font-size="12" font-style="italic" font-weight="bold">C</text>
      <circle cx="100" cy="53" r="3.2" fill="#1e293b"/>
      <text x="106" y="52" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="110" y="206" font-size="12" text-anchor="middle" fill="#475569">圖（四）</text>
    </svg>`,
    options: {
      A: "$A$",
      B: "$B$",
      C: "$C$",
      D: "$D$"
    },
    answer: "D",
    trapHint: "「與 $y$ 軸垂直」代表是水平線（$y = k$），不是鉛垂線（$x = h$）。通過 $(-3, 4)$ 的水平線為 $y = 4$。",
    solution: "直線 $L$ 通過 $(-3, 4)$ 且垂直 $y$ 軸，故直線 $L$ 的方程式為 $y = 4$。<br>由圖（四）讀出各點坐標：$A(-3, 0)$、$B(0, -2)$、$C(4, 0)$、$D(0, 4)$，其中只有 $D$ 點的 $y$ 坐標為 $4$，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q08",
    year: "108",
    number: 8,
    unitId: "grade8-factorization",
    unitName: "八上：十字交乘法因式分解",
    lessonLink: "../lessons/grade8-04-factorization.html",
    stem: "若多項式 $5x^2 + 17x - 12$ 可因式分解成 $(x+a)(bx+c)$，其中 $a$、$b$、$c$ 均為整數，則 $a+c$ 之值為何？",
    svg: "",
    options: {
      A: "$1$",
      B: "$7$",
      C: "$11$",
      D: "$13$"
    },
    answer: "A",
    trapHint: "注意常數項 $-12$ 為負數，分解時兩常數必為一正一負，且交叉相乘和要等於 $+17$。",
    solution: "利用十字交乘法分解：<br>$5x^2 + 17x - 12 = (x + 4)(5x - 3)$。<br>對照 $(x+a)(bx+c)$ 可得 $a = 4$、$b = 5$、$c = -3$，故 $a + c = 4 + (-3) = 1$，選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q09",
    year: "108",
    number: 9,
    unitId: "grade8-sequences",
    unitName: "八下：圖形規律與數列",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "公園內有一矩形步道，其地面使用相同的灰色正方形地磚與相同的白色等腰直角三角形地磚排列而成。圖（五）表示此步道的地磚排列方式，其中正方形地磚為連續排列且總共有 $40$ 個。求步道上總共使用多少個三角形地磚？",
    svg: `<svg viewBox="0 0 340 95" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Left section: 2 diamonds -->
      <rect x="15" y="15" width="135" height="46" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="35,38 58,15 81,38 58,61" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>
      <polygon points="81,38 104,15 127,38 104,61" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="15" y1="15" x2="35" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="15" y1="61" x2="35" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="15" y1="38" x2="35" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="127" y1="38" x2="150" y2="15" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="127" y1="38" x2="150" y2="61" stroke="#1e293b" stroke-width="1.2"/>
      <!-- Dots -->
      <text x="170" y="42" font-size="14" text-anchor="middle" letter-spacing="2">……</text>
      <!-- Right section: 2 diamonds -->
      <rect x="190" y="15" width="135" height="46" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="213,38 236,15 259,38 236,61" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>
      <polygon points="259,38 282,15 305,38 282,61" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="190" y1="15" x2="213" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="190" y1="61" x2="213" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="305" y1="38" x2="325" y2="15" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="305" y1="38" x2="325" y2="61" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="305" y1="38" x2="325" y2="38" stroke="#1e293b" stroke-width="1.2"/>
      <text x="170" y="84" font-size="12" text-anchor="middle" fill="#475569">圖（五）</text>
    </svg>`,
    options: {
      A: "$84$",
      B: "$86$",
      C: "$160$",
      D: "$162$"
    },
    answer: "A",
    trapHint: "先找出「每增加 $1$ 個正方形會增加幾個三角形」的公差，再以首項加公差倍數計算。",
    solution: "觀察規律：中間每相鄰兩個灰色正方形之間上下各有 $1$ 個（共 $2$ 個）白色三角形，因此 $40$ 個正方形共有 $39$ 個間隔，計 $39 \\times 2 = 78$ 個；加上左右兩端各 $3$ 個基本單元（或等價於每塊正方形配 $2$ 個三角形再加頭尾 $4$ 個：$40 \\times 2 + 4 = 84$），總計 $84$ 個，故選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q10",
    year: "108",
    number: 10,
    unitId: "grade7-integers",
    unitName: "七上：數線與絕對值",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "數線上有 $O$、$A$、$B$、$C$ 四點，各點位置與各點所表示的數如圖（六）所示。若數線上有一點 $D$，$D$ 點所表示的數為 $d$，且 $|d-5| = |d-c|$，則關於 $D$ 點的位置，下列敘述何者正確？",
    svg: `<svg viewBox="0 0 260 80" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="30" x2="245" y2="30" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="245,30 238,27 238,33" fill="#1e293b"/>
      <circle cx="50" cy="30" r="2.8" fill="#1e293b"/>
      <text x="50" y="20" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="50" y="46" font-size="11" text-anchor="middle">$-5$</text>
      <circle cx="105" cy="30" r="2.8" fill="#1e293b"/>
      <text x="105" y="20" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">C</text>
      <text x="105" y="46" font-size="11" font-style="italic" text-anchor="middle">c</text>
      <circle cx="130" cy="30" r="2.8" fill="#1e293b"/>
      <text x="130" y="20" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">O</text>
      <text x="130" y="46" font-size="11" text-anchor="middle">0</text>
      <circle cx="210" cy="30" r="2.8" fill="#1e293b"/>
      <text x="210" y="20" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">B</text>
      <text x="210" y="46" font-size="11" text-anchor="middle">5</text>
      <text x="130" y="70" font-size="12" text-anchor="middle" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "在 $A$ 的左邊",
      B: "介於 $A$、$C$ 之間",
      C: "介於 $C$、$O$ 之間",
      D: "介於 $O$、$B$ 之間"
    },
    answer: "D",
    trapHint: "$|d-5| = |d-c|$ 的幾何意義是「$D$ 到 $B(5)$ 與 $D$ 到 $C(c)$ 的距離相等」，即 $D$ 是 $\\overline{BC}$ 的中點。",
    solution: "由 $|d-5| = |d-c|$ 知 $D$ 點為 $B(5)$ 與 $C(c)$ 的中點，即 $d = \\dfrac{5+c}{2}$。<br>由圖（六）可知 $-5 < c < 0$，兩邊加 $5$ 再除以 $2$ 得 $0 < \\dfrac{5+c}{2} < \\dfrac{5}{2} < 5$，因此 $D$ 點介於 $O$、$B$ 之間，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q11",
    year: "108",
    number: 11,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形與梯形",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（七），將一長方形紙片沿著虛線剪成兩個全等的梯形紙片。根據圖中標示的長度與角度，求梯形紙片中較短的底邊長度為何？",
    svg: `<svg viewBox="0 0 240 135" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="25" width="170" height="68" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- right angle marks -->
      <polyline points="30,33 38,33 38,25" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polyline points="30,85 38,85 38,93" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polyline points="192,25 192,33 200,33" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polyline points="192,93 192,85 200,85" fill="none" stroke="#1e293b" stroke-width="1"/>
      <!-- dashed cut -->
      <line x1="81" y1="25" x2="149" y2="93" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="4,3"/>
      <!-- 45 deg arc -->
      <path d="M 134,93 A 15,15 0 0,1 138.4,82.4" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <text x="115" y="88" font-size="11" font-weight="bold">45°</text>
      <text x="115" y="18" font-size="12" font-weight="bold" text-anchor="middle">20</text>
      <text x="208" y="63" font-size="12" font-weight="bold">8</text>
      <text x="115" y="122" font-size="12" text-anchor="middle" fill="#475569">圖（七）</text>
    </svg>`,
    options: {
      A: "$4$",
      B: "$5$",
      C: "$6$",
      D: "$7$"
    },
    answer: "C",
    trapHint: "剪出的兩個梯形全等，因此「上底 $+$ 下底 $=$ 長方形的長 $20$」，而直角三角形的高是 $8$、底角 $45^\\circ$，故上下底相差 $8$。",
    solution: "設梯形較短的底邊（上底）為 $x$。因虛線與底邊夾 $45^\\circ$ 且長方形寬為 $8$，下底比上底長 $8$，即下底為 $x + 8$。<br>又上底 $+$ 下底 $= 20$，故 $x + (x + 8) = 20 \\implies 2x = 12 \\implies x = 6$，選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q12",
    year: "108",
    number: 12,
    unitId: "grade7-linear",
    unitName: "七下：一元一次不等式",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "阿慧在店內購買兩種蛋糕當伴手禮，圖（八）為蛋糕的價目表。已知阿慧購買 $10$ 盒蛋糕，花費的金額不超過 $2500$ 元。若他將蛋糕分給 $75$ 位同事，每人至少能拿到一個蛋糕，則阿慧花多少元購買蛋糕？",
    svg: `<svg viewBox="0 0 250 150" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="10" width="110" height="110" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="125" y="10" width="110" height="110" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="70" y="30" font-size="13" font-weight="bold" text-anchor="middle">桂圓蛋糕</text>
      <rect x="42" y="42" width="56" height="32" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
      <text x="70" y="62" font-size="11" text-anchor="middle" fill="#475569">禮盒裝</text>
      <text x="70" y="94" font-size="12" text-anchor="middle">一盒 12 個</text>
      <text x="70" y="111" font-size="12" font-weight="bold" text-anchor="middle">售價 350 元</text>
      <text x="180" y="30" font-size="13" font-weight="bold" text-anchor="middle">金棗蛋糕</text>
      <rect x="152" y="42" width="56" height="32" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
      <text x="180" y="62" font-size="11" text-anchor="middle" fill="#475569">禮盒裝</text>
      <text x="180" y="94" font-size="12" text-anchor="middle">一盒 6 個</text>
      <text x="180" y="111" font-size="12" font-weight="bold" text-anchor="middle">售價 200 元</text>
      <text x="125" y="140" font-size="12" text-anchor="middle" fill="#475569">圖（八）</text>
    </svg>`,
    options: {
      A: "$2150$",
      B: "$2250$",
      C: "$2300$",
      D: "$2450$"
    },
    answer: "D",
    trapHint: "同時列出「總金額 $\\le 2500$」與「總個數 $\\ge 75$」兩個不等式，夾擠出桂圓蛋糕的唯一整數盒數。",
    solution: "設買桂圓蛋糕 $x$ 盒，則買金棗蛋糕 $(10-x)$ 盒。<br>1) 金額條件：$350x + 200(10-x) \\le 2500 \\implies 150x \\le 500 \\implies x \\le 3.\\overline{3}$。<br>2) 個數條件：$12x + 6(10-x) \\ge 75 \\implies 6x \\ge 15 \\implies x \\ge 2.5$。<br>因 $x$ 為整數，故 $x = 3$（桂圓 $3$ 盒、金棗 $7$ 盒）。<br>總花費 $= 350 \\times 3 + 200 \\times 7 = 1050 + 1400 = 2450$ 元，選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q13",
    year: "108",
    number: 13,
    unitId: "grade8-centers",
    unitName: "八下：線對稱與三角形內角",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（九），$\\triangle ABC$ 中，$D$ 點在 $\\overline{BC}$ 上，將 $D$ 點分別以 $\\overline{AB}$、$\\overline{AC}$ 為對稱軸，畫出對稱點 $E$、$F$，並連接 $\\overline{AE}$、$\\overline{AF}$。根據圖中標示的角度，求 $\\angle EAF$ 的度數為何？",
    svg: `<svg viewBox="0 0 240 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="120,25 70,120 175,120" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- D at (110, 120) -->
      <!-- E reflection of D across AB (approx 32, 65), F reflection across AC (approx 200, 62) -->
      <line x1="120" y1="25" x2="35" y2="72" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="120" y1="25" x2="205" y2="66" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="35" cy="72" r="2.5" fill="#1e293b"/>
      <circle cx="205" cy="66" r="2.5" fill="#1e293b"/>
      <circle cx="110" cy="120" r="2.5" fill="#1e293b"/>
      <text x="120" y="17" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="64" y="135" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="106" y="135" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="176" y="135" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="23" y="76" font-size="12" font-style="italic" font-weight="bold">E</text>
      <text x="211" y="70" font-size="12" font-style="italic" font-weight="bold">F</text>
      <text x="82" y="114" font-size="11">62°</text>
      <text x="145" y="114" font-size="11">51°</text>
      <text x="120" y="155" font-size="12" text-anchor="middle" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "$113$",
      B: "$124$",
      C: "$129$",
      D: "$134$"
    },
    answer: "D",
    trapHint: "連接輔助線 $\\overline{AD}$，利用線對稱性質可知 $\\angle EAB = \\angle DAB$ 且 $\\angle FAC = \\angle DAC$，因此 $\\angle EAF$ 恰好是 $\\angle BAC$ 的兩倍。",
    solution: "連接 $\\overline{AD}$。由線對稱性質得 $\\angle EAB = \\angle DAB$、$\\angle FAC = \\angle DAC$。<br>在 $\\triangle ABC$ 中，$\\angle BAC = 180^\\circ - 62^\\circ - 51^\\circ = 67^\\circ$。<br>故 $\\angle EAF = 2(\\angle DAB + \\angle DAC) = 2\\angle BAC = 2 \\times 67^\\circ = 134^\\circ$，選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q14",
    year: "108",
    number: 14,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率與獨立事件",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "箱子內裝有 $53$ 顆白球及 $2$ 顆紅球，小芬打算從箱子內抽球，以每次抽出一球後將球再放回的方式抽 $53$ 次球。若箱子內每顆球被抽到的機會相等，且前 $52$ 次中抽到白球 $51$ 次及紅球 $1$ 次，則第 $53$ 次抽球時，小芬抽到紅球的機率為何？",
    svg: "",
    options: {
      A: "$\\dfrac{1}{2}$",
      B: "$\\dfrac{1}{3}$",
      C: "$\\dfrac{2}{53}$",
      D: "$\\dfrac{2}{55}$"
    },
    answer: "D",
    trapHint: "題目強調「每次抽出一球後將球再放回」，因此前 $52$ 次的抽球結果完全不影響第 $53$ 次的機率。",
    solution: "因每次抽球後皆放回，箱內永遠有 $53$ 顆白球與 $2$ 顆紅球（共 $55$ 顆球），各次抽球彼此獨立。<br>第 $53$ 次抽到紅球的機率為 $\\dfrac{2}{53+2} = \\dfrac{2}{55}$，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q15",
    year: "108",
    number: 15,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：三角形的邊角關係",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（十），$\\triangle ABC$ 中，$\\overline{AC} = \\overline{BC} < \\overline{AB}$。若 $\\angle 1$、$\\angle 2$ 分別為 $\\angle ABC$、$\\angle ACB$ 的外角，則下列角度關係何者正確？",
    svg: `<svg viewBox="0 0 210 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="150" y1="125" x2="185" y2="125" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="100" y1="35" x2="115" y2="10" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="100,35 45,125 155,125" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="86" y="34" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="32" y="130" font-size="12" font-style="italic" font-weight="bold">A</text>
      <text x="150" y="140" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="163" y="119" font-size="12" font-weight="bold">1</text>
      <text x="110" y="35" font-size="12" font-weight="bold">2</text>
      <text x="105" y="150" font-size="12" text-anchor="middle" fill="#475569">圖（十）</text>
    </svg>`,
    options: {
      A: "$\\angle 1 < \\angle 2$",
      B: "$\\angle 1 = \\angle 2$",
      C: "$\\angle A + \\angle 2 < 180^\\circ$",
      D: "$\\angle A + \\angle 1 > 180^\\circ$"
    },
    answer: "C",
    trapHint: "利用「大邊對大角」判斷內角大小，再透過「外角 $= 180^\\circ -$ 內角」或外角定理檢驗各選項。",
    solution: "因為 $\\overline{AC} = \\overline{BC} < \\overline{AB}$，由大邊對大角得 $\\angle A = \\angle ABC < \\angle ACB$。<br>又 $\\angle 1 = 180^\\circ - \\angle ABC$、$\\angle 2 = 180^\\circ - \\angle ACB$，所以 $\\angle 1 > \\angle 2$（A、B 錯）。<br>$\\angle A + \\angle 2 = \\angle A + (180^\\circ - \\angle ACB) = 180^\\circ + (\\angle A - \\angle ACB) < 180^\\circ$（C 正確）；<br>$\\angle A + \\angle 1 = \\angle ABC + (180^\\circ - \\angle ABC) = 180^\\circ$（D 錯）。故選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q16",
    year: "108",
    number: 16,
    unitId: "grade7-coordinates",
    unitName: "七下：線型函數與應用",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "小涵與阿嘉一起去咖啡店購買同款咖啡豆，咖啡豆每公克的價錢固定，購買時自備容器則結帳金額再減 $5$ 元。若小涵購買咖啡豆 $250$ 公克且自備容器，需支付 $295$ 元；阿嘉購買咖啡豆 $x$ 公克但沒有自備容器，需支付 $y$ 元，則 $y$ 與 $x$ 的關係式為下列何者？",
    svg: "",
    options: {
      A: "$y = \\dfrac{295}{250}x$",
      B: "$y = \\dfrac{300}{250}x$",
      C: "$y = \\dfrac{295}{250}x + 5$",
      D: "$y = \\dfrac{300}{250}x + 5$"
    },
    answer: "B",
    trapHint: "先將小涵自備容器省下的 $5$ 元加回來，算出 $250$ 公克的「原價」為 $300$ 元，才能求得每公克單價。",
    solution: "小涵自備容器減 $5$ 元後付 $295$ 元，故 $250$ 公克咖啡豆原價為 $295 + 5 = 300$ 元，每公克售價為 $\\dfrac{300}{250}$ 元。<br>阿嘉沒有自備容器，故 $y = \\dfrac{300}{250}x$，選 <strong>(B)</strong>。"
  },
  {
    id: "108-Q17",
    year: "108",
    number: 17,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形與面積比",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十一），將一張面積為 $14$ 的大三角形紙片沿著虛線剪成三張小三角形紙片與一張平行四邊形紙片。根據圖中標示的長度，求平行四邊形紙片的面積為何？",
    svg: `<svg viewBox="0 0 320 125" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Left triangle -->
      <polygon points="85,15 20,95 145,95" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Parallel cut: y=47 (ratio 32/80 = 2/5 -> width = 125*2/5 = 50) -->
      <line x1="59" y1="47" x2="109" y2="47" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="59" y1="47" x2="40" y2="95" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="109" y1="47" x2="90" y2="95" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="84" y="42" font-size="11" font-weight="bold" text-anchor="middle">3</text>
      <text x="84" y="106" font-size="11" font-weight="bold" text-anchor="middle">7</text>
      <!-- Arrow -->
      <line x1="154" y1="55" x2="168" y2="55" stroke="#1e293b" stroke-width="2"/>
      <polygon points="172,55 165,51 165,59" fill="#1e293b"/>
      <!-- Right exploded pieces -->
      <polygon points="245,10 220,40 270,40" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <polygon points="212,48 180,95 204,95" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <polygon points="222,48 268,48 256,95 210,95" fill="#94a3b8" stroke="#1e293b" stroke-width="1.4"/>
      <polygon points="278,48 266,95 310,95" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="160" y="118" font-size="12" text-anchor="middle" fill="#475569">圖（十一）</text>
    </svg>`,
    options: {
      A: "$\\dfrac{21}{5}$",
      B: "$\\dfrac{42}{5}$",
      C: "$\\dfrac{24}{7}$",
      D: "$\\dfrac{48}{7}$"
    },
    answer: "D",
    trapHint: "相似三角形面積比等於對應邊長的「平方比」。將左右兩個小三角形平移拼合，即可得到一個底邊為 $7 - 3 = 4$ 的相似三角形。",
    solution: "上方小三角形與大三角形相似，底邊比為 $3 : 7$，故面積比為 $3^2 : 7^2 = 9 : 49$。<br>左右兩個小三角形可拼成一個與大三角形相似的三角形，底邊為 $7 - 3 = 4$，故其面積與大三角形面積比為 $4^2 : 7^2 = 16 : 49$。<br>平行四邊形占大三角形面積的比例為 $1 - \\dfrac{9}{49} - \\dfrac{16}{49} = \\dfrac{24}{49}$。<br>所求面積 $= 14 \\times \\dfrac{24}{49} = \\dfrac{48}{7}$，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q18",
    year: "108",
    number: 18,
    unitId: "grade7-ratios",
    unitName: "七下：比例與週期問題",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "圖（十二）的摩天輪上以等間隔的方式設置 $36$ 個車廂，車廂依順時針方向分別編號為 $1$ 號到 $36$ 號，且摩天輪運行時以逆時針方向等速旋轉，旋轉一圈花費 $30$ 分鐘。若圖（十三）表示 $21$ 號車廂運行到最高點的情形，則此時經過多少分鐘後，$9$ 號車廂才會運行到最高點？",
    svg: `<svg viewBox="0 0 320 160" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（十二）摩天輪簡圖 -->
      <circle cx="80" cy="70" r="48" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="80" cy="70" r="38" fill="none" stroke="#64748b" stroke-width="1"/>
      <circle cx="80" cy="70" r="8" fill="#64748b"/>
      <line x1="80" y1="22" x2="80" y2="118" stroke="#94a3b8" stroke-width="1"/>
      <line x1="32" y1="70" x2="128" y2="70" stroke="#94a3b8" stroke-width="1"/>
      <line x1="46" y1="36" x2="114" y2="104" stroke="#94a3b8" stroke-width="1"/>
      <line x1="46" y1="104" x2="114" y2="36" stroke="#94a3b8" stroke-width="1"/>
      <line x1="80" y1="70" x2="55" y2="132" stroke="#1e293b" stroke-width="2"/>
      <line x1="80" y1="70" x2="105" y2="132" stroke="#1e293b" stroke-width="2"/>
      <!-- CCW arrow on left -->
      <path d="M 24,52 A 56,56 0 0,0 24,88" fill="none" stroke="#1e293b" stroke-width="2"/>
      <polygon points="24,93 19,84 29,85" fill="#1e293b"/>
      <text x="12" y="56" font-size="10">旋</text>
      <text x="12" y="69" font-size="10">轉</text>
      <text x="12" y="82" font-size="10">方</text>
      <text x="12" y="95" font-size="10">向</text>
      <text x="80" y="150" font-size="12" text-anchor="middle" fill="#475569">圖（十二）</text>
      <!-- 圖（十三）最高點放大 -->
      <rect x="165" y="15" width="140" height="115" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="235" y="34" font-size="11" text-anchor="middle">旋轉方向</text>
      <path d="M 255,44 Q 235,38 215,44" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="210,46 218,39 220,48" fill="#1e293b"/>
      <circle cx="192" cy="78" r="15" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.4"/>
      <text x="192" y="83" font-size="12" font-weight="bold" text-anchor="middle">20</text>
      <circle cx="235" cy="73" r="15" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.4"/>
      <text x="235" y="78" font-size="12" font-weight="bold" text-anchor="middle">21</text>
      <circle cx="278" cy="78" r="15" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.4"/>
      <text x="278" y="83" font-size="12" font-weight="bold" text-anchor="middle">22</text>
      <path d="M 165,112 Q 235,88 305,112" fill="none" stroke="#1e293b" stroke-width="1.3"/>
      <text x="235" y="150" font-size="12" text-anchor="middle" fill="#475569">圖（十三）</text>
    </svg>`,
    options: {
      A: "$10$",
      B: "$20$",
      C: "$\\dfrac{15}{2}$",
      D: "$\\dfrac{45}{2}$"
    },
    answer: "B",
    trapHint: "看清圖（十三）的旋轉方向！逆時針旋轉時，右側的 $22$ 號會接著來到最高點，因此是從 $21 \\to 22 \\to \\cdots \\to 36 \\to 1 \\to \\cdots \\to 9$，共 $24$ 個間隔，而非倒退 $12$ 個間隔。",
    solution: "車廂順時針編號、摩天輪逆時針旋轉，故最高點的車廂編號依序遞增。<br>從 $21$ 號轉到 $9$ 號共需經過 $(36 - 21) + 9 = 24$ 個間隔。<br>轉一圈 $36$ 個間隔需 $30$ 分鐘，故所求時間為 $30 \\times \\dfrac{24}{36} = 20$ 分鐘，選 <strong>(B)</strong>。"
  },
  {
    id: "108-Q19",
    year: "108",
    number: 19,
    unitId: "grade9-circles",
    unitName: "九上：圓的切線性質與畢氏定理",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（十四），直角三角形 $ABC$ 的內切圓分別與 $\\overline{AB}$、$\\overline{BC}$ 相切於 $D$ 點、$E$ 點。根據圖中標示的長度與角度，求 $\\overline{AD}$ 的長度為何？",
    svg: `<svg viewBox="0 0 210 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="45,25 45,135 170,135" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <polyline points="45,125 55,125 55,135" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <!-- Incircle: legs a=8/3*something, here visual r=25 -> center (70, 110) -->
      <circle cx="70" cy="110" r="25" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="45" cy="110" r="2.5" fill="#1e293b"/>
      <circle cx="70" cy="135" r="2.5" fill="#1e293b"/>
      <text x="45" y="18" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="33" y="142" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="175" y="142" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="32" y="114" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="68" y="128" font-size="12" font-style="italic" font-weight="bold">E</text>
      <text x="58" y="148" font-size="11" font-weight="bold" text-anchor="middle">1</text>
      <text x="120" y="148" font-size="11" font-weight="bold" text-anchor="middle">4</text>
      <text x="105" y="167" font-size="12" text-anchor="middle" fill="#475569">圖（十四）</text>
    </svg>`,
    options: {
      A: "$\\dfrac{3}{2}$",
      B: "$\\dfrac{5}{2}$",
      C: "$\\dfrac{4}{3}$",
      D: "$\\dfrac{5}{3}$"
    },
    answer: "D",
    trapHint: "直角三角形內切圓與兩股相切，形成邊長等於內切圓半徑的小正方形，因此 $\\overline{BD} = \\overline{BE} = 1$；再由切線等長設 $\\overline{AD} = x$，則斜邊為 $x + 4$。",
    solution: "設 $\\overline{AD} = x$。因 $\\angle B = 90^\\circ$，內切圓與兩股相切，故 $\\overline{BD} = \\overline{BE} = 1$，且 $\\overline{AB} = x + 1$、$\\overline{BC} = 1 + 4 = 5$。<br>由切線長性質知斜邊 $\\overline{AC} = x + 4$。依畢氏定理：<br>$(x + 1)^2 + 5^2 = (x + 4)^2 \\implies x^2 + 2x + 26 = x^2 + 8x + 16 \\implies 6x = 10 \\implies x = \\dfrac{5}{3}$，故選 <strong>(D)</strong>。"
  },
  {
    id: "108-Q20",
    year: "108",
    number: 20,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式應用",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "某旅行團到森林遊樂區參觀，表（一）為兩種參觀方式與所需的纜車費用。已知旅行團的每個人皆從這兩種方式中選擇一種，且去程有 $15$ 人搭乘纜車，回程有 $10$ 人搭乘纜車。若他們纜車費用的總花費為 $4100$ 元，則此旅行團共有多少人？",
    svg: `<div class="my-2 text-center text-xs text-slate-600 font-bold">表（一）</div>
    <table class="w-full max-w-xs mx-auto border-collapse border border-slate-400 text-sm text-center">
      <thead>
        <tr class="bg-slate-100">
          <th class="border border-slate-400 px-3 py-1.5">參觀方式</th>
          <th class="border border-slate-400 px-3 py-1.5">纜車費用</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="border border-slate-400 px-3 py-1.5">去程及回程均搭乘纜車</td>
          <td class="border border-slate-400 px-3 py-1.5">$300$ 元</td>
        </tr>
        <tr>
          <td class="border border-slate-400 px-3 py-1.5">單程搭乘纜車，單程步行</td>
          <td class="border border-slate-400 px-3 py-1.5">$200$ 元</td>
        </tr>
      </tbody>
    </table>`,
    options: {
      A: "$16$",
      B: "$19$",
      C: "$22$",
      D: "$25$"
    },
    answer: "A",
    trapHint: "「去程 $15$ 人、回程 $10$ 人」合計是 $25$「人次」而非 $25$ 人，因為來回都搭纜車的人被算了兩次！",
    solution: "設「來回皆搭纜車」有 $x$ 人，「單程搭纜車」有 $y$ 人。<br>依總搭乘人次：$2x + y = 15 + 10 = 25$；<br>依總費用：$300x + 200y = 4100 \\implies 3x + 2y = 41$。<br>兩式相減：$(3x + 2y) - (2x + y) = 41 - 25 \\implies x + y = 16$ 人，故選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q21",
    year: "108",
    number: 21,
    unitId: "grade7-linear",
    unitName: "七上：以符號列式",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "小宜跟同學在某餐廳吃飯，圖（十五）為此餐廳的菜單。若他們所點的餐點總共為 $10$ 份義大利麵，$x$ 杯飲料，$y$ 份沙拉，則他們點了幾份 A 餐？",
    svg: `<svg viewBox="0 0 280 100" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="260" height="65" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="22" y="30" font-size="12" font-weight="bold">A 餐：一份義大利麵</text>
      <text x="22" y="48" font-size="12" font-weight="bold">B 餐：一份義大利麵加一杯飲料</text>
      <text x="22" y="66" font-size="12" font-weight="bold">C 餐：一份義大利麵加一杯飲料與一份沙拉</text>
      <text x="140" y="92" font-size="12" text-anchor="middle" fill="#475569">圖（十五）</text>
    </svg>`,
    options: {
      A: "$10 - x$",
      B: "$10 - y$",
      C: "$10 - x + y$",
      D: "$10 - x - y$"
    },
    answer: "A",
    trapHint: "C 餐的飲料已經包含在「$x$ 杯飲料」之中，切勿重複減去 $y$！",
    solution: "A、B、C 三種套餐皆含 $1$ 份義大利麵，故總套餐數為 $10$ 份。<br>只有 B 餐與 C 餐附有 $1$ 杯飲料，故 B 餐與 C 餐共有 $x$ 份。<br>因此 A 餐有 $10 - x$ 份，選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q22",
    year: "108",
    number: 22,
    unitId: "grade7-integers",
    unitName: "七上：最大公因數與質因數分解",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "若正整數 $a$ 和 $420$ 的最大公因數為 $35$，則下列敘述何者正確？",
    svg: "",
    options: {
      A: "$20$ 可能是 $a$ 的因數，$25$ 可能是 $a$ 的因數",
      B: "$20$ 可能是 $a$ 的因數，$25$ 不可能是 $a$ 的因數",
      C: "$20$ 不可能是 $a$ 的因數，$25$ 可能是 $a$ 的因數",
      D: "$20$ 不可能是 $a$ 的因數，$25$ 不可能是 $a$ 的因數"
    },
    answer: "C",
    trapHint: "將 $420$ 與 $35$ 質因數分解後比較，兩者都有的質因數（如 $2$、$3$）不可再出現在 $a$ 中，否則最大公因數會大於 $35$；但 $5$ 的次方可以增加。",
    solution: "$420 = 2^2 \\times 3 \\times 5 \\times 7$，$35 = 5 \\times 7$。<br>因 $(a, 420) = 35$，故 $a$ 必有因數 $5$ 與 $7$，且**不能有因數 $2$ 與 $3$**。<br>因為 $20 = 2^2 \\times 5$ 含因數 $2$，所以 $20$ 不可能是 $a$ 的因數；<br>而 $25 = 5^2$ 只含因數 $5$（例如 $a = 5^2 \\times 7 = 175$ 時，$(175, 420) = 35$ 成立），所以 $25$ 可能是 $a$ 的因數，故選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q23",
    year: "108",
    number: 23,
    unitId: "grade8-centers",
    unitName: "八下：三角形內心與平行線",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十六），有一三角形 $ABC$ 的頂點 $B$、$C$ 皆在直線 $L$ 上，且其內心為 $I$。今固定 $C$ 點，將此三角形依順時針方向旋轉，使得新三角形 $A'B'C$ 的頂點 $A'$ 落在 $L$ 上，且其內心為 $I'$。若 $\\angle A < \\angle B < \\angle C$，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 260 135" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="100" x2="245" y2="100" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="85,28 45,100 115,100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="168,28 115,100 218,100" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <!-- rotation arrow -->
      <path d="M 105,35 Q 130,22 148,38" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="151,41 143,39 148,33" fill="#1e293b"/>
      <circle cx="84" cy="76" r="2.3" fill="#1e293b"/>
      <circle cx="168" cy="76" r="2.3" fill="#1e293b"/>
      <text x="85" y="21" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="45" y="113" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">B</text>
      <text x="115" y="113" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">C</text>
      <text x="168" y="21" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">B'</text>
      <text x="218" y="113" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A'</text>
      <text x="74" y="79" font-size="11" font-style="italic" font-weight="bold">I</text>
      <text x="174" y="79" font-size="11" font-style="italic" font-weight="bold">I'</text>
      <text x="249" y="104" font-size="12" font-style="italic" font-weight="bold">L</text>
      <text x="130" y="128" font-size="12" text-anchor="middle" fill="#475569">圖（十六）</text>
    </svg>`,
    options: {
      A: "$\\overline{IC}$ 和 $\\overline{I'A'}$ 平行，$\\overline{II'}$ 和 $L$ 平行",
      B: "$\\overline{IC}$ 和 $\\overline{I'A'}$ 平行，$\\overline{II'}$ 和 $L$ 不平行",
      C: "$\\overline{IC}$ 和 $\\overline{I'A'}$ 不平行，$\\overline{II'}$ 和 $L$ 平行",
      D: "$\\overline{IC}$ 和 $\\overline{I'A'}$ 不平行，$\\overline{II'}$ 和 $L$ 不平行"
    },
    answer: "C",
    trapHint: "內心到三邊等距離（皆為內切圓半徑 $r$），所以兩全等三角形的內心到直線 $L$ 的距離相等；而判斷 $\\overline{IC}$ 與 $\\overline{I'A'}$ 是否平行，要比較同位角 $\\angle ICB$ 與 $\\angle I'A'C$ 是否相等。",
    solution: "1) $\\triangle ABC \\cong \\triangle A'B'C$，內心 $I$ 與 $I'$ 到直線 $L$ 的距離皆為內切圓半徑 $r$，故 $\\overline{II'} \\parallel L$。<br>2) 內心與頂點連線平分內角，故 $\\angle ICB = \\dfrac{1}{2}\\angle C$，而 $\\angle I'A'C = \\dfrac{1}{2}\\angle A$。<br>因 $\\angle A < \\angle C$，同位角 $\\angle I'A'C \\neq \\angle ICB$，故 $\\overline{IC}$ 與 $\\overline{I'A'}$ 不平行。<br>因此選 <strong>(C)</strong>。"
  },
  {
    id: "108-Q24",
    year: "108",
    number: 24,
    unitId: "grade9-circles",
    unitName: "九上：圓周角與弧長關係",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "圖（十七）表示 $A$、$B$、$C$、$D$ 四點在圓 $O$ 上的位置，其中 $\\widehat{AD} = 180^\\circ$，且 $\\widehat{AB} = \\widehat{BD}$，$\\widehat{BC} = \\widehat{CD}$。若阿超在 $\\widehat{AB}$ 上取一點 $P$，在 $\\widehat{BD}$ 上取一點 $Q$，使得 $\\angle APQ = 130^\\circ$，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 180 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="85" r="58" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="90" cy="85" r="2.2" fill="#1e293b"/>
      <text x="90" y="98" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">O</text>
      <!-- A(32,85), B(90,27), C(131,44), D(148,85) -->
      <circle cx="32" cy="85" r="2.8" fill="#1e293b"/>
      <text x="20" y="89" font-size="12" font-style="italic" font-weight="bold">A</text>
      <circle cx="90" cy="27" r="2.8" fill="#1e293b"/>
      <text x="90" y="20" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">B</text>
      <circle cx="131" cy="44" r="2.8" fill="#1e293b"/>
      <text x="137" y="42" font-size="12" font-style="italic" font-weight="bold">C</text>
      <circle cx="148" cy="85" r="2.8" fill="#1e293b"/>
      <text x="155" y="89" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="90" y="172" font-size="12" text-anchor="middle" fill="#475569">圖（十七）</text>
    </svg>`,
    options: {
      A: "$Q$ 點在 $\\widehat{BC}$ 上，且 $\\widehat{BQ} > \\widehat{QC}$",
      B: "$Q$ 點在 $\\widehat{BC}$ 上，且 $\\widehat{BQ} < \\widehat{QC}$",
      C: "$Q$ 點在 $\\widehat{CD}$ 上，且 $\\widehat{CQ} > \\widehat{QD}$",
      D: "$Q$ 點在 $\\widehat{CD}$ 上，且 $\\widehat{CQ} < \\widehat{QD}$"
    },
    answer: "B",
    trapHint: "圓周角 $\\angle APQ = 130^\\circ$ 所對的弧是包含下半圓 $\\widehat{AD}$ 的優弧 $\\widehat{ADQ}$，其度數為 $260^\\circ$，減去下半圓 $180^\\circ$ 即為 $\\widehat{DQ}$。",
    solution: "由 $\\widehat{AD} = 180^\\circ$ 得下半圓 $\\widehat{AD} = 180^\\circ$，上半圓 $\\widehat{AB} = \\widehat{BD} = 90^\\circ$，且 $\\widehat{BC} = \\widehat{CD} = 45^\\circ$。<br>圓周角 $\\angle APQ = 130^\\circ$ 所對的弧 $\\widehat{ADQ} = 2 \\times 130^\\circ = 260^\\circ$，故 $\\widehat{DQ} = 260^\\circ - 180^\\circ = 80^\\circ$。<br>因 $\\widehat{DC} = 45^\\circ < 80^\\circ < \\widehat{DB} = 90^\\circ$，可知 $Q$ 點在 $\\widehat{BC}$ 上；<br>且 $\\widehat{BQ} = 90^\\circ - 80^\\circ = 10^\\circ$，$\\widehat{QC} = 80^\\circ - 45^\\circ = 35^\\circ$，故 $\\widehat{BQ} < \\widehat{QC}$，選 <strong>(B)</strong>。"
  },
  {
    id: "108-Q25",
    year: "108",
    number: 25,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：三角形全等與尺規作圖",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "圖（十八）的 $\\triangle ABC$ 中，$\\overline{AB} > \\overline{AC} > \\overline{BC}$，且 $D$ 為 $\\overline{BC}$ 上一點。今打算在 $\\overline{AB}$ 上找一點 $P$，在 $\\overline{AC}$ 上找一點 $Q$，使得 $\\triangle APQ$ 與 $\\triangle PDQ$ 全等，以下是甲、乙兩人的作法：<br>(甲) 連接 $\\overline{AD}$，作 $\\overline{AD}$ 的中垂線分別交 $\\overline{AB}$、$\\overline{AC}$ 於 $P$ 點、$Q$ 點，則 $P$、$Q$ 兩點即為所求<br>(乙) 過 $D$ 作與 $\\overline{AC}$ 平行的直線交 $\\overline{AB}$ 於 $P$ 點，過 $D$ 作與 $\\overline{AB}$ 平行的直線交 $\\overline{AC}$ 於 $Q$ 點，則 $P$、$Q$ 兩點即為所求<br>對於甲、乙兩人的作法，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 190 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="105,22 35,130 155,130" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="80" cy="130" r="2.6" fill="#1e293b"/>
      <text x="105" y="16" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="23" y="135" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="76" y="144" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="160" y="135" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="95" y="158" font-size="12" text-anchor="middle" fill="#475569">圖（十八）</text>
    </svg>`,
    options: {
      A: "兩人皆正確",
      B: "兩人皆錯誤",
      C: "甲正確，乙錯誤",
      D: "甲錯誤，乙正確"
    },
    answer: "A",
    trapHint: "題目只要求 $\\triangle APQ$ 與 $\\triangle PDQ$ 全等（頂點對應關係可自由配對，不必 $A$ 對 $P$）。甲利用中垂線性質，乙利用平行四邊形對角線性質，皆可得到全等。",
    solution: "(甲) $PQ$ 為 $\\overline{AD}$ 的中垂線，故 $\\overline{PA} = \\overline{PD}$、$\\overline{QA} = \\overline{QD}$，又 $\\overline{PQ} = \\overline{PQ}$，由 SSS 得 $\\triangle APQ \\cong \\triangle DPQ$（即 $\\triangle PDQ$），甲正確。<br>(乙) 四邊形 $APDQ$ 兩組對邊分別平行，為平行四邊形，對角線 $\\overline{PQ}$ 將其平分為兩個全等三角形 $\\triangle APQ \\cong \\triangle DQP$（SSS 或 ASA），乙正確。<br>故兩人皆正確，選 <strong>(A)</strong>。"
  },
  {
    id: "108-Q26",
    year: "108",
    number: 26,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數圖形與頂點式",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "如圖（十九），坐標平面上有一頂點為 $A$ 的拋物線，此拋物線與方程式 $y=2$ 的圖形交於 $B$、$C$ 兩點，且 $\\triangle ABC$ 為正三角形。若 $A$ 點坐標為 $(-3, 0)$，則此拋物線與 $y$ 軸的交點坐標為何？",
    svg: `<svg viewBox="0 0 210 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes: O at (140, 120), A at (70, 120) -->
      <line x1="20" y1="120" x2="190" y2="120" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="190,120 183,117 183,123" fill="#1e293b"/>
      <line x1="140" y1="148" x2="140" y2="15" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="140,15 137,22 143,22" fill="#1e293b"/>
      <text x="194" y="124" font-size="12" font-style="italic" font-weight="bold">x</text>
      <text x="135" y="12" font-size="12" font-style="italic" font-weight="bold">y</text>
      <text x="130" y="133" font-size="11" font-style="italic" font-weight="bold">O</text>
      <!-- Parabola y = k(x-70)^2: at y=60 (60px above A), dx = 35 -> B(35,60), C(105,60) -->
      <path d="M 24,36 Q 70,204 116,36" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <!-- y=2 line -->
      <line x1="20" y1="60" x2="165" y2="60" stroke="#1e293b" stroke-width="1.2"/>
      <text x="169" y="64" font-size="11" font-style="italic">y = 2</text>
      <!-- Triangle ABC -->
      <polygon points="70,120 35,60 105,60" fill="none" stroke="#475569" stroke-width="1.2"/>
      <circle cx="70" cy="120" r="2.5" fill="#1e293b"/>
      <circle cx="35" cy="60" r="2.5" fill="#1e293b"/>
      <circle cx="105" cy="60" r="2.5" fill="#1e293b"/>
      <text x="64" y="133" font-size="12" font-style="italic" font-weight="bold">A</text>
      <text x="23" y="55" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="108" y="55" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="105" y="165" font-size="12" text-anchor="middle" fill="#475569">圖（十九）</text>
    </svg>`,
    options: {
      A: "$(0, \\dfrac{9}{2})$",
      B: "$(0, \\dfrac{27}{2})$",
      C: "$(0, 9)$",
      D: "$(0, 18)$"
    },
    answer: "B",
    trapHint: "$\\triangle ABC$ 的高為 $2$，利用正三角形高與邊長的比例 $2 : \\sqrt{3} : 1$ 求出 $C$ 點的 $x$ 坐標偏移量為 $\\frac{2}{\\sqrt{3}}$，再代回頂點式 $y = a(x+3)^2$。",
    solution: "拋物線頂點為 $A(-3, 0)$，設其方程式為 $y = a(x + 3)^2$。<br>因 $B$、$C$ 在 $y = 2$ 上，正三角形 $ABC$ 的高為 $2$，由 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 比例知對稱軸到 $C$ 的水平距離為 $\\dfrac{2}{\\sqrt{3}}$，故 $C\\left(-3 + \\dfrac{2}{\\sqrt{3}}, 2\\right)$。<br>將 $C$ 點代入拋物線：$2 = a\\left(\\dfrac{2}{\\sqrt{3}}\\right)^2 = \\dfrac{4}{3}a \\implies a = \\dfrac{3}{2}$。<br>令 $x = 0$，得 $y = \\dfrac{3}{2}(0 + 3)^2 = \\dfrac{27}{2}$，故與 $y$ 軸交點為 $(0, \\dfrac{27}{2})$，選 <strong>(B)</strong>。"
  }
]);
