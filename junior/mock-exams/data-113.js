/**
 * 國中教育會考歷屆練習區 — 113 年國中教育會考完整 25 題題庫
 * ------------------------------------------------------------------
 * 依據官方試題本（113P_Math.pdf）與參考答案（113P_Answer.pdf）建置，
 * 含高解析 SVG 向量圖、HTML 表格與完整詳解。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "113-Q01",
    year: "113",
    number: 1,
    unitId: "grade7-integers",
    unitName: "七上：分數的四則運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $\\frac{3}{7} - \\left(-\\frac{1}{4}\\right)$ 之值為何？",
    svg: "",
    options: { A: "$\\frac{19}{28}$", B: "$\\frac{5}{28}$", C: "$\\frac{4}{11}$", D: "$\\frac{2}{3}$" },
    answer: "A",
    trapHint: "減去一個負數等於加上它的相反數（負負得正），通分時分母要找 $7$ 與 $4$ 的最小公倍數 $28$，不可直接分子分母各自相加減。",
    solution: "原式 $= \\frac{3}{7} + \\frac{1}{4} = \\frac{12}{28} + \\frac{7}{28} = \\frac{19}{28}$，故選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q02",
    year: "113",
    number: 2,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形（直三角柱展開圖）",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（一）為一個直三角柱的展開圖，其中三個面被標示為甲、乙、丙。將此展開圖摺成直三角柱後，判斷下列敘述何者正確？",
    svg: `<svg viewBox="0 0 260 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="85" y="20" width="90" height="50" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="85" y="70" width="90" height="45" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="85" y="115" width="90" height="50" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="85,20 85,70 42,42" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="175,70 175,115 225,95" fill="#eff6ff" stroke="#1e293b" stroke-width="1.8"/>
      <text x="64" y="49" font-size="13" font-weight="bold" fill="#1e293b">甲</text>
      <text x="188" y="98" font-size="13" font-weight="bold" fill="#1e293b">乙</text>
      <text x="123" y="145" font-size="13" font-weight="bold" fill="#1e293b">丙</text>
      <text x="110" y="188" font-size="12" fill="#475569">圖（一）</text>
    </svg>`,
    options: {
      A: "甲與乙平行，甲與丙垂直",
      B: "甲與乙平行，甲與丙平行",
      C: "甲與乙垂直，甲與丙垂直",
      D: "甲與乙垂直，甲與丙平行"
    },
    answer: "A",
    trapHint: "直三角柱中，兩個三角形底面（甲、乙）互相平行，而側面矩形（丙）皆垂直於兩個底面。",
    solution: "摺成直三角柱後，甲與乙為相對的兩個三角形底面，故互相平行；丙為側面，直柱體的側面皆與底面垂直，故甲與丙垂直，選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q03",
    year: "113",
    number: 3,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "若二元一次聯立方程式 $\\begin{cases} 5x - 3y = 28 \\\\ y = -3x \\end{cases}$ 的解為 $\\begin{cases} x = a \\\\ y = b \\end{cases}$，則 $a + b$ 之值為何？",
    svg: "",
    options: { A: "$-28$", B: "$-14$", C: "$-4$", D: "$14$" },
    answer: "C",
    trapHint: "代入消去時注意負負得正：$-3(-3x) = +9x$，最後別忘了求 $a + b$ 而非只求 $a$。",
    solution: "將 $y = -3x$ 代入 $5x - 3y = 28$ 得 $5x - 3(-3x) = 28 \\implies 14x = 28 \\implies x = 2$，再代回得 $y = -3(2) = -6$。故 $a = 2, b = -6$，$a + b = 2 + (-6) = -4$，選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q04",
    year: "113",
    number: 4,
    unitId: "grade7-coordinates",
    unitName: "七下：直角坐標平面",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "若想在圖（二）的方格紙上沿著格線畫出坐標平面的 $x$ 軸、$y$ 軸並標記原點，且以小方格邊長作為單位長，則下列哪一種畫法可在方格紙的範圍內標出 $(5, 3)$、$(-4, -4)$、$(-3, 4)$、$(3, -5)$ 四點？",
    svg: `<svg viewBox="0 0 420 260" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid10" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#cbd5e1" stroke-width="0.7"/>
        </pattern>
      </defs>
      <!-- 圖(二) -->
      <rect x="295" y="15" width="80" height="80" fill="url(#grid10)" stroke="#475569" stroke-width="1.2"/>
      <text x="315" y="112" font-size="11" fill="#475569">圖（二）</text>
      <!-- (A) x:[-4,6], y:[-4,6] -->
      <text x="15" y="15" font-size="11" font-weight="bold">(A)</text>
      <rect x="20" y="22" width="80" height="80" fill="url(#grid10)" stroke="#475569" stroke-width="1.2"/>
      <line x1="20" y1="70" x2="100" y2="70" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="52" y1="22" x2="52" y2="102" stroke="#1e293b" stroke-width="1.5"/>
      <text x="41" y="81" font-size="9" font-weight="bold" font-style="italic">O</text>
      <text x="91" y="80" font-size="9" font-style="italic">x</text>
      <text x="55" y="31" font-size="9" font-style="italic">y</text>
      <!-- (B) x:[-5,5], y:[-4,6] -->
      <text x="135" y="15" font-size="11" font-weight="bold">(B)</text>
      <rect x="140" y="22" width="80" height="80" fill="url(#grid10)" stroke="#475569" stroke-width="1.2"/>
      <line x1="140" y1="70" x2="220" y2="70" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="180" y1="22" x2="180" y2="102" stroke="#1e293b" stroke-width="1.5"/>
      <text x="169" y="81" font-size="9" font-weight="bold" font-style="italic">O</text>
      <text x="211" y="80" font-size="9" font-style="italic">x</text>
      <text x="183" y="31" font-size="9" font-style="italic">y</text>
      <!-- (C) x:[-6,4], y:[-5,5] -->
      <text x="15" y="135" font-size="11" font-weight="bold">(C)</text>
      <rect x="20" y="142" width="80" height="80" fill="url(#grid10)" stroke="#475569" stroke-width="1.2"/>
      <line x1="20" y1="182" x2="100" y2="182" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="68" y1="142" x2="68" y2="222" stroke="#1e293b" stroke-width="1.5"/>
      <text x="57" y="193" font-size="9" font-weight="bold" font-style="italic">O</text>
      <text x="91" y="192" font-size="9" font-style="italic">x</text>
      <text x="71" y="151" font-size="9" font-style="italic">y</text>
      <!-- (D) x:[-4,6], y:[-5,5] -->
      <text x="135" y="135" font-size="11" font-weight="bold">(D)</text>
      <rect x="140" y="142" width="80" height="80" fill="url(#grid10)" stroke="#475569" stroke-width="1.2"/>
      <line x1="140" y1="182" x2="220" y2="182" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="172" y1="142" x2="172" y2="222" stroke="#1e293b" stroke-width="1.5"/>
      <text x="161" y="193" font-size="9" font-weight="bold" font-style="italic">O</text>
      <text x="211" y="192" font-size="9" font-style="italic">x</text>
      <text x="175" y="151" font-size="9" font-style="italic">y</text>
    </svg>`,
    options: { A: "圖 (A)", B: "圖 (B)", C: "圖 (C)", D: "圖 (D)" },
    answer: "D",
    trapHint: "先找出四點 $x$ 坐標的最小與最大值（$-4$ 到 $5$）以及 $y$ 坐標的最小與最大值（$-5$ 到 $4$），檢查原點左、右、上、下各需至少幾格。",
    solution: "方格紙為 $10 \\times 10$ 格。四點 $x$ 坐標範圍為 $-4 \\le x \\le 5$（原點左側至少 $4$ 格、右側至少 $5$ 格），$y$ 坐標範圍為 $-5 \\le y \\le 4$（原點下方至少 $5$ 格、上方至少 $4$ 格）。<br>(A)(B) 下方僅 $4$ 格，無法標出 $(3,-5)$；(C) 右側僅 $4$ 格，無法標出 $(5,3)$；(D) 左 $4$ 右 $6$、上 $5$ 下 $5$ 皆符合，故選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q05",
    year: "113",
    number: 5,
    unitId: "grade8-sequences",
    unitName: "八下：等差數列與等差級數",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "阿賢利用便利貼拼成一個聖誕樹圖案，聖誕樹圖案共有 $10$ 層，每一層由三列的便利貼拼成，前 $3$ 層如圖（三）所示。若同一層中每一列皆比前一列多 $2$ 張，且每一層第一列皆比前一層第一列多 $2$ 張，則此聖誕樹圖案由多少張便利貼拼成？",
    svg: `<svg viewBox="0 0 320 205" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Layer 1: 1, 3, 5 -->
      <rect x="155" y="12" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/>
      <rect x="143" y="26" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="155" y="26" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="167" y="26" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/>
      <rect x="131" y="40" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="143" y="40" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="155" y="40" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="167" y="40" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/><rect x="179" y="40" width="12" height="12" fill="#94a3b8" stroke="#ffffff"/>
      <!-- Layer 2: 3, 5, 7 -->
      <rect x="143" y="58" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="155" y="58" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="167" y="58" width="12" height="12" fill="#64748b" stroke="#ffffff"/>
      <rect x="131" y="72" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="143" y="72" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="155" y="72" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="167" y="72" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="179" y="72" width="12" height="12" fill="#64748b" stroke="#ffffff"/>
      <rect x="119" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="131" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="143" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="155" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="167" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="179" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/><rect x="191" y="86" width="12" height="12" fill="#64748b" stroke="#ffffff"/>
      <!-- Layer 3: 5, 7, 9 -->
      <rect x="131" y="104" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="143" y="104" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="155" y="104" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="167" y="104" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="179" y="104" width="12" height="12" fill="#334155" stroke="#ffffff"/>
      <rect x="119" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="131" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="143" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="155" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="167" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="179" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="191" y="118" width="12" height="12" fill="#334155" stroke="#ffffff"/>
      <rect x="107" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="119" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="131" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="143" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="155" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="167" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="179" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="191" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/><rect x="203" y="132" width="12" height="12" fill="#334155" stroke="#ffffff"/>
      <!-- Labels -->
      <line x1="90" y1="18" x2="148" y2="18" stroke="#64748b" stroke-dasharray="2,2"/>
      <line x1="90" y1="32" x2="136" y2="32" stroke="#64748b" stroke-dasharray="2,2"/>
      <line x1="90" y1="46" x2="124" y2="46" stroke="#64748b" stroke-dasharray="2,2"/>
      <text x="50" y="21" font-size="10" fill="#1e293b">第一列</text>
      <text x="50" y="35" font-size="10" fill="#1e293b">第二列</text>
      <text x="50" y="49" font-size="10" fill="#1e293b">第三列</text>
      <text x="230" y="36" font-size="10" fill="#1e293b">} 第一層</text>
      <text x="230" y="82" font-size="10" fill="#1e293b">} 第二層</text>
      <text x="230" y="128" font-size="10" fill="#1e293b">} 第三層</text>
      <text x="159" y="168" font-size="14" fill="#475569">⋮</text>
      <text x="140" y="192" font-size="12" fill="#475569">圖（三）</text>
    </svg>`,
    options: { A: "$354$", B: "$360$", C: "$384$", D: "$390$" },
    answer: "B",
    trapHint: "將「每一層的總張數」視為一個數列：第 1 層 $1+3+5=9$，第 2 層 $3+5+7=15$，公差為 $6$ 而非 $2$。",
    solution: "第一層有 $1+3+5=9$ 張，第二層有 $3+5+7=15$ 張，第三層有 $5+7+9=21$ 張，形成首項 $a_1 = 9$、公差 $d = 6$ 的等差數列。<br>第 $10$ 層有 $a_{10} = 9 + 9 \\times 6 = 63$ 張。<br>總張數 $S_{10} = \\frac{10 \\times (9 + 63)}{2} = 360$ 張，故選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q06",
    year: "113",
    number: 6,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "箱內有 $50$ 顆白球和 $10$ 顆紅球，小慧打算從箱內抽球 $31$ 次，每次從箱內抽出一球，如果抽出白球則將白球放回箱內，如果抽出紅球則不將紅球放回箱內。已知小慧在前 $30$ 次抽球中共抽出紅球 $4$ 次，若她第 $31$ 次抽球時箱內的每顆球被抽出的機會相等，則這次她抽出紅球的機率為何？",
    svg: "",
    options: { A: "$\\frac{1}{5}$", B: "$\\frac{1}{6}$", C: "$\\frac{5}{12}$", D: "$\\frac{3}{28}$" },
    answer: "D",
    trapHint: "白球有放回所以數量不變（仍為 $50$ 顆）；紅球不放回，前 $30$ 次抽走 $4$ 顆後只剩 $6$ 顆，總球數變為 $50+6=56$ 顆。",
    solution: "前 $30$ 次抽出紅球 $4$ 次且不放回，白球抽出後皆放回，故第 $31$ 次抽球前箱內剩白球 $50$ 顆、紅球 $10 - 4 = 6$ 顆，共 $56$ 顆球。抽出紅球的機率為 $\\frac{6}{56} = \\frac{3}{28}$，故選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q07",
    year: "113",
    number: 7,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：線對稱圖形",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "圖（四）有 $A$、$B$ 兩種圖案，其中 $A$ 經過上下翻轉後與 $B$ 相同，且圖案的外圍是正方形，圖（五）是將四個 $A$ 圖以緊密且不重疊的方式排列成大正方形，圖（六）是將兩個 $A$ 圖與兩個 $B$ 圖以緊密且不重疊的方式排列成大正方形。判斷圖（五）、圖（六）是否為線對稱圖形？",
    svg: `<svg viewBox="0 0 380 155" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <g id="patA">
          <rect x="0" y="0" width="40" height="40" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.6"/>
          <polygon points="0,0 20,0 0,20" fill="#64748b"/>
          <polygon points="20,0 40,20 20,40 0,20" fill="#94a3b8"/>
          <polygon points="10,20 20,10 30,20 20,30" fill="#ffffff"/>
          <polygon points="25,28 33,20 36,23 28,31" fill="#334155"/>
          <polygon points="20,40 40,40 40,20" fill="#64748b"/>
        </g>
        <g id="patB">
          <use href="#patA" transform="translate(0,40) scale(1,-1)"/>
        </g>
      </defs>
      <!-- 圖(四) -->
      <text x="12" y="34" font-size="11" font-weight="bold">A</text>
      <use href="#patA" x="26" y="10"/>
      <text x="12" y="88" font-size="11" font-weight="bold">B</text>
      <use href="#patB" x="26" y="64"/>
      <text x="26" y="128" font-size="11" fill="#475569">圖（四）</text>
      <!-- 圖(五): 4 個 A -->
      <use href="#patA" x="115" y="20"/>
      <use href="#patA" x="155" y="20"/>
      <use href="#patA" x="115" y="60"/>
      <use href="#patA" x="155" y="60"/>
      <rect x="115" y="20" width="80" height="80" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <text x="135" y="128" font-size="11" fill="#475569">圖（五）</text>
      <!-- 圖(六): 上 A、下 B (上下對稱) -->
      <use href="#patA" x="245" y="20"/>
      <use href="#patA" x="285" y="20"/>
      <use href="#patB" x="245" y="60"/>
      <use href="#patB" x="285" y="60"/>
      <rect x="245" y="20" width="80" height="80" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <text x="265" y="128" font-size="11" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "圖（五）、圖（六）皆是",
      B: "圖（五）、圖（六）皆不是",
      C: "圖（五）是，圖（六）不是",
      D: "圖（五）不是，圖（六）是"
    },
    answer: "D",
    trapHint: "「$A$ 經過上下翻轉後與 $B$ 相同」意味著以水平線為對稱軸時，$A$ 與 $B$ 互為線對稱圖案。",
    solution: "圖（五）四個皆為相同方向的 $A$ 圖，找不到任何對稱軸使左右或上下重合，故不是線對稱圖形；圖（六）上下兩排分別為 $A$ 與其上下翻轉的 $B$，以中間水平線為對稱軸可完全重合，故是線對稱圖形。選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q08",
    year: "113",
    number: 8,
    unitId: "grade7-integers",
    unitName: "七上：科學記號與大小比較",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "若 $a = 3.2 \\times 10^{-5}$，$b = 7.5 \\times 10^{-5}$，$c = 6.3 \\times 10^{-6}$，則 $a$、$b$、$c$ 三數的大小關係為何？",
    svg: "",
    options: { A: "$a < b < c$", B: "$a < c < b$", C: "$c < a < b$", D: "$c < b < a$" },
    answer: "C",
    trapHint: "比較科學記號大小時，先看 $10$ 的指數：$10^{-6} < 10^{-5}$，所以 $c$ 最小。",
    solution: "$c = 6.3 \\times 10^{-6} = 0.63 \\times 10^{-5}$，與 $a = 3.2 \\times 10^{-5}$、$b = 7.5 \\times 10^{-5}$ 比較係數得 $0.63 < 3.2 < 7.5$，故 $c < a < b$，選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q09",
    year: "113",
    number: 9,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計圖表判讀",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "癌症分期是為了區別惡性腫瘤影響人體健康的程度，某國統計 $2011$ 年確診四種癌症一到四期的患者在 $3$ 年後存活的比率（$3$ 年存活率），並依據癌症類別與不同分期將資料整理成圖（七）。<br>甲、乙兩人對該國 $2011$ 年確診上述四種癌症的患者提出看法如下：<br>（甲）一到四期的乳癌患者的 $3$ 年存活率皆高於 $50\\%$<br>（乙）在這四種癌症中，三期與四期的 $3$ 年存活率相差最多的是胃癌<br>對於甲、乙兩人的看法，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 380 185" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes & Grid -->
      <line x1="45" y1="15" x2="45" y2="145" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="45" y1="145" x2="315" y2="145" stroke="#1e293b" stroke-width="1.2"/>
      <g stroke="#cbd5e1" stroke-width="0.6">
        <line x1="45" y1="132" x2="315" y2="132"/><line x1="45" y1="119" x2="315" y2="119"/>
        <line x1="45" y1="106" x2="315" y2="106"/><line x1="45" y1="93" x2="315" y2="93"/>
        <line x1="45" y1="80" x2="315" y2="80" stroke="#64748b" stroke-dasharray="2,2"/>
        <line x1="45" y1="67" x2="315" y2="67"/><line x1="45" y1="54" x2="315" y2="54"/>
        <line x1="45" y1="41" x2="315" y2="41"/><line x1="45" y1="28" x2="315" y2="28"/>
        <line x1="45" y1="15" x2="315" y2="15"/>
      </g>
      <g font-size="8.5" text-anchor="end" fill="#334155">
        <text x="41" y="148">0</text><text x="41" y="122">20</text>
        <text x="41" y="96">40</text><text x="41" y="83">50</text>
        <text x="41" y="70">60</text><text x="41" y="44">80</text><text x="41" y="18">100</text>
      </g>
      <text x="12" y="85" font-size="9" fill="#1e293b" transform="rotate(-90 12 85)" text-anchor="middle">3年存活率(%)</text>
      <!-- Stage 1: 96, 76, 97, 98 -->
      <rect x="55" y="20" width="10" height="125" fill="#ffffff" stroke="#1e293b"/>
      <rect x="67" y="46" width="10" height="99" fill="#475569" stroke="#1e293b"/>
      <rect x="79" y="19" width="10" height="126" fill="#cbd5e1" stroke="#1e293b"/>
      <rect x="91" y="18" width="10" height="127" fill="#94a3b8" stroke="#1e293b"/>
      <text x="78" y="158" font-size="9.5" text-anchor="middle">一期</text>
      <!-- Stage 2: 75, 62, 94, 97 -->
      <rect x="122" y="47" width="10" height="98" fill="#ffffff" stroke="#1e293b"/>
      <rect x="134" y="64" width="10" height="81" fill="#475569" stroke="#1e293b"/>
      <rect x="146" y="23" width="10" height="122" fill="#cbd5e1" stroke="#1e293b"/>
      <rect x="158" y="19" width="10" height="126" fill="#94a3b8" stroke="#1e293b"/>
      <text x="145" y="158" font-size="9.5" text-anchor="middle">二期</text>
      <!-- Stage 3: 56, 23, 82, 87 -->
      <rect x="189" y="72" width="10" height="73" fill="#ffffff" stroke="#1e293b"/>
      <rect x="201" y="115" width="10" height="30" fill="#475569" stroke="#1e293b"/>
      <rect x="213" y="38" width="10" height="107" fill="#cbd5e1" stroke="#1e293b"/>
      <rect x="225" y="32" width="10" height="113" fill="#94a3b8" stroke="#1e293b"/>
      <text x="212" y="158" font-size="9.5" text-anchor="middle">三期</text>
      <!-- Stage 4: 12, 15, 30, 54 -->
      <rect x="256" y="129" width="10" height="16" fill="#ffffff" stroke="#1e293b"/>
      <rect x="268" y="125" width="10" height="20" fill="#475569" stroke="#1e293b"/>
      <rect x="280" y="106" width="10" height="39" fill="#cbd5e1" stroke="#1e293b"/>
      <rect x="292" y="75" width="10" height="70" fill="#94a3b8" stroke="#1e293b"/>
      <text x="279" y="158" font-size="9.5" text-anchor="middle">四期</text>
      <!-- Legend -->
      <rect x="325" y="20" width="9" height="9" fill="#ffffff" stroke="#1e293b"/><text x="338" y="28" font-size="9">胃癌</text>
      <rect x="325" y="35" width="9" height="9" fill="#475569" stroke="#1e293b"/><text x="338" y="43" font-size="9">肝癌</text>
      <rect x="325" y="50" width="9" height="9" fill="#cbd5e1" stroke="#1e293b"/><text x="338" y="58" font-size="9">大腸癌</text>
      <rect x="325" y="65" width="9" height="9" fill="#94a3b8" stroke="#1e293b"/><text x="338" y="73" font-size="9">乳癌</text>
      <text x="165" y="177" font-size="11" fill="#475569">圖（七）</text>
    </svg>`,
    options: {
      A: "甲、乙皆正確",
      B: "甲、乙皆錯誤",
      C: "甲正確，乙錯誤",
      D: "甲錯誤，乙正確"
    },
    answer: "C",
    trapHint: "判讀長條圖時，注意「相差最多」要看三期與四期的長條高度差，大腸癌從約 $82\\%$ 降至約 $30\\%$，差距大於胃癌。",
    solution: "（甲）乳癌一至四期的長條皆超過 $50\\%$ 格線，故（甲）正確。<br>（乙）三期與四期相差：胃癌約 $56\\% - 12\\% = 44\\%$，大腸癌約 $82\\% - 30\\% = 52\\%$，相差最多的是大腸癌而非胃癌，故（乙）錯誤。<br>因此選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q10",
    year: "113",
    number: 10,
    unitId: "grade8-factorization",
    unitName: "八上：因式分解（提公因式）",
    lessonLink: "../lessons/grade8-04-factorization.html",
    stem: "下列何者為多項式 $5x(5x - 2) - 4(5x - 2)^2$ 的因式分解？",
    svg: "",
    options: {
      A: "$(5x - 2)(25x - 8)$",
      B: "$(5x - 2)(5x - 4)$",
      C: "$(5x - 2)(-15x + 8)$",
      D: "$(5x - 2)(-20x + 4)$"
    },
    answer: "C",
    trapHint: "提出公因式 $(5x - 2)$ 後，括號內是 $5x - 4(5x - 2)$，去括號時 $-4 \\times (-2) = +8$ 不可忘記變號。",
    solution: "提出公因式 $(5x - 2)$：<br>$5x(5x - 2) - 4(5x - 2)^2 = (5x - 2)[5x - 4(5x - 2)] = (5x - 2)(5x - 20x + 8) = (5x - 2)(-15x + 8)$，故選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q11",
    year: "113",
    number: 11,
    unitId: "grade8-roots",
    unitName: "八上：根式的有理化",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "將 $\\frac{9}{4 - \\sqrt{7}}$ 化簡為 $a + b\\sqrt{7}$，其中 $a$、$b$ 為整數，求 $a + b$ 之值為何？",
    svg: "",
    options: { A: "$5$", B: "$3$", C: "$-9$", D: "$-15$" },
    answer: "A",
    trapHint: "分母有理化應乘以 $4 + \\sqrt{7}$，利用平方差 $(4 - \\sqrt{7})(4 + \\sqrt{7}) = 16 - 7 = 9$。",
    solution: "$\\frac{9}{4 - \\sqrt{7}} = \\frac{9(4 + \\sqrt{7})}{(4 - \\sqrt{7})(4 + \\sqrt{7})} = \\frac{9(4 + \\sqrt{7})}{16 - 7} = 4 + \\sqrt{7}$，得 $a = 4, b = 1$，故 $a + b = 5$，選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q12",
    year: "113",
    number: 12,
    unitId: "grade9-quadfunc",
    unitName: "九下：二次函數的最大值與最小值",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "甲、乙兩個二次函數分別為 $y = (x + 20)^2 + 60$、$y = -(x - 30)^2 + 60$，判斷下列敘述何者正確？",
    svg: "",
    options: {
      A: "甲有最大值，且其值為 $x = 20$ 時的 $y$ 值",
      B: "甲有最小值，且其值為 $x = 20$ 時的 $y$ 值",
      C: "乙有最大值，且其值為 $x = 30$ 時的 $y$ 值",
      D: "乙有最小值，且其值為 $x = 30$ 時的 $y$ 值"
    },
    answer: "C",
    trapHint: "二次項係數 $>0$ 開口向上有「最小值」；$<0$ 開口向下有「最大值」。頂點 $x$ 坐標是令平方項為 $0$ 的值。",
    solution: "甲：$y = (x + 20)^2 + 60$ 開口向上，在 $x = -20$ 時有最小值 $60$（A、B 皆誤）。<br>乙：$y = -(x - 30)^2 + 60$ 開口向下，在 $x = 30$ 時有最大值 $60$。故選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q13",
    year: "113",
    number: 13,
    unitId: "grade7-ratios",
    unitName: "七下：比例與連比",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "圖（八）為阿成調整他的電腦畫面的解析度時看到的選項，當他從建議選項 $1920 \\times 1080$ 調整成 $1400 \\times 1050$ 時，由於比例改變（$1920 : 1080 \\ne 1400 : 1050$），畫面左右會出現黑色區域，當比例不變就不會有此問題。判斷阿成將他的電腦畫面解析度從 $1920 \\times 1080$ 調整成下列哪一種時，畫面左右不會出現黑色區域？",
    svg: `<svg viewBox="0 0 220 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="35" y="16" font-size="11" fill="#1e293b">解析度</text>
      <rect x="35" y="22" width="150" height="135" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
      <rect x="36" y="23" width="136" height="15" fill="#cbd5e1"/>
      <g font-size="10" fill="#1e293b">
        <text x="40" y="34" font-weight="bold">1920 × 1080 (建議選項)</text>
        <text x="40" y="49">1680 × 1050</text>
        <text x="40" y="64">1600 × 900</text>
        <text x="40" y="79">1440 × 900</text>
        <text x="40" y="94">1400 × 1050</text>
        <text x="40" y="109">1366 × 768</text>
        <text x="40" y="124">1360 × 768</text>
        <text x="40" y="139">1280 × 1024</text>
        <text x="40" y="153">1280 × 960</text>
      </g>
      <rect x="172" y="22" width="13" height="135" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.8"/>
      <text x="90" y="175" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: { A: "$1680 \\times 1050$", B: "$1600 \\times 900$", C: "$1440 \\times 900$", D: "$1280 \\times 1024$" },
    answer: "B",
    trapHint: "先將 $1920 : 1080$ 化簡為最簡整數比 $16 : 9$，再逐一檢查選項是否也為 $16 : 9$。",
    solution: "$1920 : 1080 = 16 : 9$。檢查各選項：<br>(A) $1680 : 1050 = 8 : 5$<br>(B) $1600 : 900 = 16 : 9$（符合）<br>(C) $1440 : 900 = 8 : 5$<br>(D) $1280 : 1024 = 5 : 4$<br>故選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q14",
    year: "113",
    number: 14,
    unitId: "grade7-equations",
    unitName: "七下：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "小玲搭飛機出國旅遊，已知她搭飛機產生的碳排放量為 $800$ 公斤，為了彌補這些碳排放量，她決定上下班時從駕駛汽車改成搭公車。依據圖（九）的資訊，假設小玲每日上下班駕駛汽車或搭公車的來回總距離皆為 $20$ 公里，則與駕駛汽車相比，她至少要改搭公車上下班幾天，減少產生的碳排放量才會超過她搭飛機產生的碳排放量？",
    svg: `<svg viewBox="0 0 260 135" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="10" width="230" height="106" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="130" y="28" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1e293b">每人使用各種交通工具</text>
      <text x="130" y="43" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1e293b">每移動 1 公里產生的碳排放量</text>
      <line x1="25" y1="49" x2="235" y2="49" stroke="#cbd5e1" stroke-width="1"/>
      <text x="45" y="64" font-size="11" fill="#1e293b">● 自行車：0 公斤</text>
      <text x="45" y="79" font-size="11" fill="#1e293b">● 公車：0.04 公斤</text>
      <text x="45" y="94" font-size="11" fill="#1e293b">● 機車：0.05 公斤</text>
      <text x="45" y="109" font-size="11" fill="#1e293b">● 汽車：0.17 公斤</text>
      <text x="110" y="130" font-size="11" fill="#475569">圖（九）</text>
    </svg>`,
    options: { A: "$310$ 天", B: "$309$ 天", C: "$308$ 天", D: "$307$ 天" },
    answer: "C",
    trapHint: "汽車每公里 $0.17$ 公斤、公車 $0.04$ 公斤，每天來回 $20$ 公里可減少 $20 \\times (0.17 - 0.04) = 2.6$ 公斤。",
    solution: "改搭公車每天可減少碳排放量 $20 \\times (0.17 - 0.04) = 2.6$ 公斤。設需 $x$ 天，則 $2.6x > 800 \\implies x > \\frac{800}{2.6} \\approx 307.69$，故至少需 $308$ 天，選 <strong>(C)</strong>。"
  },
  {
    id: "113-Q15",
    year: "113",
    number: 15,
    unitId: "grade7-integers",
    unitName: "七上：因數、倍數與最簡分數",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "甲、乙兩個最簡分數分別為 $\\frac{10}{a}$、$\\frac{18}{b}$，其中 $a$、$b$ 為正整數。若將甲、乙通分化成相同的分母後，甲的分子變為 $50$，乙的分子變為 $54$，則下列關於 $a$ 的敘述，何者正確？",
    svg: "",
    options: {
      A: "$a$ 是 $3$ 的倍數，也是 $5$ 的倍數",
      B: "$a$ 是 $3$ 的倍數，但不是 $5$ 的倍數",
      C: "$a$ 是 $5$ 的倍數，但不是 $3$ 的倍數",
      D: "$a$ 不是 $3$ 的倍數，也不是 $5$ 的倍數"
    },
    answer: "B",
    trapHint: "「最簡分數」代表分子分母互質，故 $a$ 與 $10$ 互質（無因數 $2, 5$）；再利用通分後分母相等列出 $5a = 3b$。",
    solution: "因 $\\frac{10}{a}$ 為最簡分數，故 $\\gcd(10, a) = 1$，可知 $a$ 不是 $5$ 的倍數。<br>通分後，甲 $= \\frac{10 \\times 5}{a \\times 5} = \\frac{50}{5a}$，乙 $= \\frac{18 \\times 3}{b \\times 3} = \\frac{54}{3b}$。因分母相同，得 $5a = 3b$，又 $\\gcd(5, 3) = 1$，故 $a$ 必為 $3$ 的倍數。選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q16",
    year: "113",
    number: 16,
    unitId: "grade7-equations",
    unitName: "七上：以符號列式與一次式",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "有研究報告指出，$1880$ 年至 $2020$ 年全球平均氣溫上升趨勢約為每十年上升 $0.08^\\circ\\text{C}$。已知 $2020$ 年全球平均氣溫為 $14.88^\\circ\\text{C}$，假設未來的全球平均氣溫上升趨勢與上述趨勢相同，且每年上升的度數相同，則預估 $2020$ 年之後第 $x$ 年的全球平均氣溫為多少 $^\\circ\\text{C}$？（以 $x$ 表示）",
    svg: "",
    options: {
      A: "$14.88 + 0.08x$",
      B: "$14.88 + 0.008x$",
      C: "$14.88 + 0.08[x + (2020 - 1880)]$",
      D: "$14.88 + 0.008[x + (2020 - 1880)]$"
    },
    answer: "B",
    trapHint: "題目給的是「每十年」上升 $0.08^\\circ\\text{C}$，要換算成「每年」上升 $0.008^\\circ\\text{C}$，且基準年已是 $2020$ 年的 $14.88^\\circ\\text{C}$。",
    solution: "每十年上升 $0.08^\\circ\\text{C}$，即每年上升 $0.08 \\div 10 = 0.008^\\circ\\text{C}$。$2020$ 年氣溫為 $14.88^\\circ\\text{C}$，故 $2020$ 年之後第 $x$ 年氣溫為 $14.88 + 0.008x$，選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q17",
    year: "113",
    number: 17,
    unitId: "grade9-circles",
    unitName: "九上：點與圓的位置關係／三角形邊角關係",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "$\\triangle ABC$ 中，$\\angle B = 55^\\circ$，$\\angle C = 65^\\circ$。今分別以 $B$、$C$ 為圓心，$\\overline{BC}$ 長為半徑畫圓 $B$、圓 $C$，關於 $A$ 點位置，下列敘述何者正確？",
    svg: "",
    options: {
      A: "在圓 $B$ 外部，在圓 $C$ 內部",
      B: "在圓 $B$ 外部，在圓 $C$ 外部",
      C: "在圓 $B$ 內部，在圓 $C$ 內部",
      D: "在圓 $B$ 內部，在圓 $C$ 外部"
    },
    answer: "A",
    trapHint: "利用三角形「大角對大邊」比較 $\\overline{AB}$、$\\overline{AC}$ 與半徑 $\\overline{BC}$ 的大小關係。",
    solution: "$\\angle A = 180^\\circ - 55^\\circ - 65^\\circ = 60^\\circ$。因為 $\\angle C (65^\\circ) > \\angle A (60^\\circ) > \\angle B (55^\\circ)$，由大角對大邊得 $\\overline{AB} > \\overline{BC} > \\overline{AC}$。<br>圓 $B$ 半徑為 $\\overline{BC}$，因 $\\overline{AB} > \\overline{BC}$，故 $A$ 在圓 $B$ 外部；圓 $C$ 半徑為 $\\overline{BC}$，因 $\\overline{AC} < \\overline{BC}$，故 $A$ 在圓 $C$ 內部。選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q18",
    year: "113",
    number: 18,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形與全等",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（十），平行四邊形 $ABCD$ 與平行四邊形 $EFGH$ 全等，且 $A$、$B$、$C$、$D$ 的對應頂點分別是 $H$、$E$、$F$、$G$，其中 $E$ 在 $\\overline{DC}$ 上，$F$ 在 $\\overline{BC}$ 上，$C$ 在 $\\overline{FG}$ 上。若 $\\overline{AB} = 7$，$\\overline{AD} = 5$，$\\overline{FC} = 3$，則四邊形 $ECGH$ 的周長為何？",
    svg: `<svg viewBox="0 0 260 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- ABCD -->
      <polygon points="40,35 120,35 150,130 70,130" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Shaded ECGH: E(131,70), C(150,130), G(195,130), H(225,70) -->
      <polygon points="131,70 150,130 195,130 225,70" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
      <!-- EFGH -->
      <polygon points="131,70 90,130 195,130 225,70" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <text x="27" y="34" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="65" y="144" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="86" y="144" font-size="11" font-weight="bold" font-style="italic">F</text>
      <text x="146" y="144" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="192" y="144" font-size="11" font-weight="bold" font-style="italic">G</text>
      <text x="118" y="30" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="135" y="64" font-size="11" font-weight="bold" font-style="italic">E</text>
      <text x="228" y="68" font-size="11" font-weight="bold" font-style="italic">H</text>
      <text x="120" y="165" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$21$", B: "$20$", C: "$19$", D: "$18$" },
    answer: "A",
    trapHint: "利用對應角相等 $\\angle C = \\angle F$，推得 $\\triangle EFC$ 為等腰三角形，進而求出 $\\overline{EC} = \\overline{EF} = 5$。",
    solution: "由兩平行四邊形全等（$A,B,C,D \\leftrightarrow H,E,F,G$）知：<br>$\\overline{HE} = \\overline{AB} = 7$，$\\overline{FG} = \\overline{CD} = 7$，$\\overline{EF} = \\overline{GH} = \\overline{AD} = 5$。<br>又 $\\overline{CG} = \\overline{FG} - \\overline{FC} = 7 - 3 = 4$。<br>因 $\\angle ECF = \\angle BCD = \\angle EFG = \\angle EFC$，故 $\\triangle EFC$ 為等腰三角形，$\\overline{EC} = \\overline{EF} = 5$。<br>因此四邊形 $ECGH$ 周長 $= \\overline{EC} + \\overline{CG} + \\overline{GH} + \\overline{HE} = 5 + 4 + 5 + 7 = 21$，選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q19",
    year: "113",
    number: 19,
    unitId: "grade7-integers",
    unitName: "七上：數線與倒數",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "圖（十一）的數線上有 $A(-2)$、$O(0)$、$B(2)$ 三點。今打算在此數線上標示 $P(p)$、$Q(q)$ 兩點，且 $p$、$q$ 互為倒數，若 $P$ 在 $A$ 的左側，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 280 75" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="30" x2="260" y2="30" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="20,30 27,26 27,34" fill="#1e293b"/>
      <polygon points="260,30 253,26 253,34" fill="#1e293b"/>
      <circle cx="80" cy="30" r="2.8" fill="#1e293b"/>
      <circle cx="140" cy="30" r="2.8" fill="#1e293b"/>
      <circle cx="200" cy="30" r="2.8" fill="#1e293b"/>
      <text x="76" y="20" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="136" y="20" font-size="11" font-weight="bold" font-style="italic">O</text>
      <text x="196" y="20" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="71" y="45" font-size="10.5">−2</text>
      <text x="137" y="45" font-size="10.5">0</text>
      <text x="197" y="45" font-size="10.5">2</text>
      <text x="120" y="65" font-size="11" fill="#475569">圖（十一）</text>
    </svg>`,
    options: {
      A: "$Q$ 在 $\\overline{AO}$ 上，且 $\\overline{AQ} < \\overline{QO}$",
      B: "$Q$ 在 $\\overline{AO}$ 上，且 $\\overline{AQ} > \\overline{QO}$",
      C: "$Q$ 在 $\\overline{OB}$ 上，且 $\\overline{OQ} < \\overline{QB}$",
      D: "$Q$ 在 $\\overline{OB}$ 上，且 $\\overline{OQ} > \\overline{QB}$"
    },
    answer: "B",
    trapHint: "互為倒數的兩數「同號」（$pq = 1 > 0$），負數的倒數仍然是負數，不可與相反數混淆。",
    solution: "因 $P$ 在 $A(-2)$ 左側，故 $p < -2$。$p$ 與 $q$ 互為倒數（$q = \\frac{1}{p}$），則 $-\\frac{1}{2} < q < 0$。<br>因此 $Q$ 在 $\\overline{AO}$ 上，且較靠近原點 $O(0)$（$-\\frac{1}{2} < q < 0$），故 $\\overline{QO} < \\frac{1}{2}$ 而 $\\overline{AQ} > \\frac{3}{2}$，即 $\\overline{AQ} > \\overline{QO}$，選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q20",
    year: "113",
    number: 20,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：四邊形內角和與平角",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "四邊形 $ABCD$ 中，$E$、$F$ 兩點在 $\\overline{BC}$ 上，$G$ 點在 $\\overline{AD}$ 上，各點位置如圖（十二）所示。連接 $\\overline{GE}$、$\\overline{GF}$ 後，根據圖（十二）中標示的角與角度，判斷下列關係何者正確？",
    svg: `<svg viewBox="0 0 260 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="55,30 190,25 225,135 25,135" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="108" y1="28" x2="90" y2="135" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="108" y1="28" x2="170" y2="135" stroke="#1e293b" stroke-width="1.4"/>
      <text x="43" y="29" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="103" y="20" font-size="11" font-weight="bold" font-style="italic">G</text>
      <text x="193" y="24" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="14" y="146" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="86" y="150" font-size="11" font-weight="bold" font-style="italic">E</text>
      <text x="166" y="150" font-size="11" font-weight="bold" font-style="italic">F</text>
      <text x="227" y="146" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="54" y="49" font-size="10">100°</text>
      <text x="35" y="128" font-size="10">85°</text>
      <text x="160" y="45" font-size="10">105°</text>
      <text x="197" y="128" font-size="10">70°</text>
      <text x="95" y="45" font-size="10" font-weight="bold">3</text>
      <text x="115" y="45" font-size="10" font-weight="bold">4</text>
      <text x="95" y="128" font-size="10" font-weight="bold">1</text>
      <text x="155" y="128" font-size="10" font-weight="bold">2</text>
      <text x="105" y="168" font-size="11" fill="#475569">圖（十二）</text>
    </svg>`,
    options: {
      A: "$\\angle 1 + \\angle 2 < \\angle 3 + \\angle 4$",
      B: "$\\angle 1 + \\angle 2 > \\angle 3 + \\angle 4$",
      C: "$\\angle 1 + \\angle 4 < \\angle 2 + \\angle 3$",
      D: "$\\angle 1 + \\angle 4 > \\angle 2 + \\angle 3$"
    },
    answer: "D",
    trapHint: "注意 $\\angle 1$ 與 $\\angle 2$ 在 $\\triangle GEF$ 內部，因此四邊形 $ABEG$ 與 $GFCD$ 的內角分別為 $180^\\circ - \\angle 1$ 與 $180^\\circ - \\angle 2$。",
    solution: "在四邊形 $ABEG$ 中：$100^\\circ + 85^\\circ + (180^\\circ - \\angle 1) + \\angle 3 = 360^\\circ \\implies \\angle 1 - \\angle 3 = 5^\\circ$。<br>在四邊形 $GFCD$ 中：$105^\\circ + 70^\\circ + (180^\\circ - \\angle 2) + \\angle 4 = 360^\\circ \\implies \\angle 2 - \\angle 4 = -5^\\circ$。<br>兩式相減得 $(\\angle 1 - \\angle 3) - (\\angle 2 - \\angle 4) = 10^\\circ > 0 \\implies \\angle 1 + \\angle 4 > \\angle 2 + \\angle 3$，故選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q21",
    year: "113",
    number: 21,
    unitId: "grade9-circles",
    unitName: "九上：圓心角、弧度與等腰三角形",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（十三），$\\widehat{AC}$、$\\widehat{BD}$ 皆為半圓，$\\widehat{AC}$ 與 $\\widehat{BD}$ 相交於 $E$ 點，其中 $A$、$B$、$C$、$D$ 在同一直線上，且 $B$ 為 $\\overline{AC}$ 的中點。若 $\\widehat{CE} = 58^\\circ$，則 $\\widehat{BE}$ 的度數為何？",
    svg: `<svg viewBox="0 0 260 130" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="90" x2="240" y2="90" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Semicircle AC: center B(100,90), r=70 => A(30,90) to C(170,90) -->
      <path d="M 30 90 A 70 70 0 0 1 170 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Semicircle BD: center O(165,90), r=65 => B(100,90) to D(230,90) -->
      <path d="M 100 90 A 65 65 0 0 1 230 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="137" cy="31" r="2.5" fill="#1e293b"/>
      <text x="25" y="105" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="95" y="105" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="166" y="105" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="226" y="105" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="135" y="23" font-size="11" font-weight="bold" font-style="italic">E</text>
      <text x="110" y="124" font-size="11" fill="#475569">圖（十三）</text>
    </svg>`,
    options: { A: "$58$", B: "$60$", C: "$62$", D: "$64$" },
    answer: "D",
    trapHint: "$B$ 為 $\\overline{AC}$ 中點即為半圓 $\\widehat{AC}$ 的圓心，連接 $\\overline{BE}$ 後可得 $\\angle EBC = \\widehat{CE} = 58^\\circ$；再設 $\\widehat{BD}$ 圓心為 $O$ 利用等腰三角形求解。",
    solution: "因 $B$ 為半圓 $\\widehat{AC}$ 的圓心，連接 $\\overline{BE}$，則圓心角 $\\angle EBC = \\widehat{CE} = 58^\\circ$。<br>設半圓 $\\widehat{BD}$ 的圓心為 $O$，連接 $\\overline{OE}$，則 $\\overline{OB} = \\overline{OE}$（半徑），故 $\\angle OEB = \\angle OBE = 58^\\circ$。<br>在 $\\triangle OBE$ 中，$\\angle BOE = 180^\\circ - 58^\\circ - 58^\\circ = 64^\\circ$，因此 $\\widehat{BE} = 64^\\circ$，選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q22",
    year: "113",
    number: 22,
    unitId: "grade8-centers",
    unitName: "九上：三角形的重心與面積",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十四），$\\triangle ABC$ 內部有一點 $D$，且 $\\triangle DAB$、$\\triangle DBC$、$\\triangle DCA$ 的面積分別為 $5$、$4$、$3$。若 $\\triangle ABC$ 的重心為 $G$，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 220 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="125,20 35,140 190,140" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="125" y1="20" x2="115" y2="100" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="35" y1="140" x2="115" y2="100" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="190" y1="140" x2="115" y2="100" stroke="#1e293b" stroke-width="1.3"/>
      <text x="122" y="15" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="23" y="145" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="194" y="145" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="115" y="94" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="90" y="166" font-size="11" fill="#475569">圖（十四）</text>
    </svg>`,
    options: {
      A: "$\\triangle GBC$ 與 $\\triangle DBC$ 的面積相同，且 $\\overline{DG}$ 與 $\\overline{BC}$ 平行",
      B: "$\\triangle GBC$ 與 $\\triangle DBC$ 的面積相同，且 $\\overline{DG}$ 與 $\\overline{BC}$ 不平行",
      C: "$\\triangle GCA$ 與 $\\triangle DCA$ 的面積相同，且 $\\overline{DG}$ 與 $\\overline{AC}$ 平行",
      D: "$\\triangle GCA$ 與 $\\triangle DCA$ 的面積相同，且 $\\overline{DG}$ 與 $\\overline{AC}$ 不平行"
    },
    answer: "A",
    trapHint: "重心將三角形面積三等分；兩三角形若同底（都在 $\\overline{BC}$ 同側）且面積相等，則高相等，故頂點連線平行於底邊。",
    solution: "$\\triangle ABC$ 面積 $= 5 + 4 + 3 = 12$。重心 $G$ 將 $\\triangle ABC$ 三等分，故 $\\triangle GAB = \\triangle GBC = \\triangle GCA = \\frac{12}{3} = 4$。<br>因 $\\triangle GBC$ 與 $\\triangle DBC$ 面積皆為 $4$，且兩者同以 $\\overline{BC}$ 為底（皆在 $\\overline{BC}$ 同側），故高相等，因此 $\\overline{DG} \\parallel \\overline{BC}$。選 <strong>(A)</strong>。"
  },
  {
    id: "113-Q23",
    year: "113",
    number: 23,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形與摺疊問題",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十五），等腰梯形紙片 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，$\\overline{AB} = \\overline{DC}$，$\\angle B = \\angle C$，且 $E$ 點在 $\\overline{BC}$ 上，$\\overline{DE} \\parallel \\overline{AB}$。今以 $\\overline{DE}$ 為摺線將 $C$ 點向左摺後，$C$ 點恰落在 $\\overline{AB}$ 上，如圖（十六）所示。若 $\\overline{CE} = 2$，$\\overline{DE} = 4$，則圖（十六）的 $\\overline{BC}$ 與 $\\overline{AC}$ 的長度比為何？",
    svg: `<svg viewBox="0 0 330 140" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖(十五) -->
      <polygon points="50,20 110,20 140,100 20,100" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="110" y1="20" x2="80" y2="100" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <path d="M 108 65 Q 92 58 78 65" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polygon points="78,65 84,61 83,68" fill="#1e293b"/>
      <text x="45" y="14" font-size="10.5" font-weight="bold" font-style="italic">A</text>
      <text x="108" y="14" font-size="10.5" font-weight="bold" font-style="italic">D</text>
      <text x="14" y="114" font-size="10.5" font-weight="bold" font-style="italic">B</text>
      <text x="76" y="114" font-size="10.5" font-weight="bold" font-style="italic">E</text>
      <text x="137" y="114" font-size="10.5" font-weight="bold" font-style="italic">C</text>
      <text x="55" y="132" font-size="11" fill="#475569">圖（十五）</text>
      <!-- Arrow -->
      <line x1="145" y1="60" x2="170" y2="60" stroke="#1e293b" stroke-width="2"/>
      <polygon points="175,60 167,56 167,64" fill="#1e293b"/>
      <!-- 圖(十六) -->
      <polygon points="210,20 270,20 300,100 180,100" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
      <polygon points="210,20 270,20 240,100 180,100" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="270,20 240,100 195,60" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
      <text x="205" y="14" font-size="10.5" font-weight="bold" font-style="italic">A</text>
      <text x="268" y="14" font-size="10.5" font-weight="bold" font-style="italic">D</text>
      <text x="174" y="114" font-size="10.5" font-weight="bold" font-style="italic">B</text>
      <text x="236" y="114" font-size="10.5" font-weight="bold" font-style="italic">E</text>
      <text x="182" y="64" font-size="10.5" font-weight="bold" font-style="italic">C</text>
      <text x="225" y="132" font-size="11" fill="#475569">圖（十六）</text>
    </svg>`,
    options: { A: "$1 : 2$", B: "$1 : 3$", C: "$2 : 3$", D: "$3 : 5$" },
    answer: "B",
    trapHint: "先利用平行四邊形 $ABED$ 得知 $\\overline{AB} = \\overline{DE} = 4$；再藉由角度推得 $\\triangle BEC \\sim \\triangle EDC$（皆為等腰三角形），算出 $\\overline{BC}$。",
    solution: "因 $\\overline{AD} \\parallel \\overline{BE}$ 且 $\\overline{DE} \\parallel \\overline{AB}$，故 $ABED$ 為平行四邊形，$\\overline{AB} = \\overline{DE} = 4$，且 $\\overline{DC} = \\overline{AB} = 4$。<br>摺疊後 $\\angle DEC = \\angle B$，且 $\\angle BEC = 180^\\circ - 2\\angle B$，故在 $\\triangle BEC$ 中 $\\angle BCE = \\angle B$，即 $\\triangle BEC \\sim \\triangle EDC$（AA 相似）。<br>因此 $\\frac{\\overline{BC}}{\\overline{EC}} = \\frac{\\overline{EC}}{\\overline{DC}} \\implies \\frac{\\overline{BC}}{2} = \\frac{2}{4} \\implies \\overline{BC} = 1$。<br>又 $\\overline{AC} = \\overline{AB} - \\overline{BC} = 4 - 1 = 3$，故 $\\overline{BC} : \\overline{AC} = 1 : 3$，選 <strong>(B)</strong>。"
  },
  {
    id: "113-Q24",
    year: "113",
    number: 24,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式判別式",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "請閱讀下列敘述後，回答第 24～25 題：<br>體重為衡量個人健康的重要指標之一，表（一）為成年人利用身高（公尺）計算理想體重（公斤）的三種方式，由於這些計算方式沒有考慮脂肪及肌肉重量占體重的比例，因此結果僅供參考。<br><br>以下為甲、乙兩個關於成年女性理想體重的敘述：<br>（甲）有的女性使用算法①與算法②算出的理想體重會相同<br>（乙）有的女性使用算法②與算法③算出的理想體重會相同<br>對於甲、乙兩個敘述，下列判斷何者正確？",
    svg: `<div class="overflow-x-auto"><table class="mx-auto text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
      <caption class="text-xs font-bold text-slate-600 mb-1">表（一）</caption>
      <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5"></th><th class="border border-slate-400 px-3 py-1.5">女性理想體重</th><th class="border border-slate-400 px-3 py-1.5">男性理想體重</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">算法①</td><td class="border border-slate-400 px-3 py-1">$\\text{身高} \\times \\text{身高} \\times 22$</td><td class="border border-slate-400 px-3 py-1">$\\text{身高} \\times \\text{身高} \\times 22$</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">算法②</td><td class="border border-slate-400 px-3 py-1">$(100 \\times \\text{身高} - 70) \\times 0.6$</td><td class="border border-slate-400 px-3 py-1">$(100 \\times \\text{身高} - 80) \\times 0.7$</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">算法③</td><td class="border border-slate-400 px-3 py-1">$(100 \\times \\text{身高} - 158) \\times 0.5 + 52$</td><td class="border border-slate-400 px-3 py-1">$(100 \\times \\text{身高} - 170) \\times 0.6 + 62$</td></tr>
      </tbody>
    </table></div>`,
    options: { A: "甲、乙皆正確", B: "甲、乙皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "D",
    trapHint: "設身高為 $x$ 公尺，分別令算法①＝算法②、算法②＝算法③，用一元二次方程式判別式及一次方程式是否有合理解來判斷。",
    solution: "設身高為 $x$ 公尺（$x > 0$）：<br>（甲）$22x^2 = (100x - 70) \\times 0.6 \\implies 22x^2 - 60x + 42 = 0 \\implies 11x^2 - 30x + 21 = 0$。判別式 $(-30)^2 - 4(11)(21) = 900 - 924 = -24 < 0$，無實數解，故（甲）錯誤。<br>（乙）$(100x - 70) \\times 0.6 = (100x - 158) \\times 0.5 + 52 \\implies 60x - 42 = 50x - 27 \\implies 10x = 15 \\implies x = 1.5$（公尺），為合理身高，故（乙）正確。<br>選 <strong>(D)</strong>。"
  },
  {
    id: "113-Q25",
    year: "113",
    number: 25,
    unitId: "grade7-equations",
    unitName: "七下：一元一次不等式與百分比應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "承第 24 題，無論我們使用哪一種算法計算理想體重，都可將個人的實際體重歸類為表（二）的其中一種類別。當身高 $1.8$ 公尺的成年男性使用算法②計算理想體重並根據表（二）歸類，實際體重介於 $70 \\times 90\\%$ 公斤至 $70 \\times 110\\%$ 公斤之間會被歸類為正常。若將上述身高 $1.8$ 公尺且實際體重被歸類為正常的成年男性，重新以算法③計算理想體重並根據表（二）歸類，則所有可能被歸類的類別為何？",
    svg: `<div class="overflow-x-auto"><table class="mx-auto text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
      <caption class="text-xs font-bold text-slate-600 mb-1">表（二）</caption>
      <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5">實際體重</th><th class="border border-slate-400 px-3 py-1.5">類別</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-400 px-3 py-1">大於理想體重的 $120\\%$</td><td class="border border-slate-400 px-3 py-1 font-bold">肥胖</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1">介於理想體重的 $110\\% \\sim 120\\%$</td><td class="border border-slate-400 px-3 py-1 font-bold">過重</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1">介於理想體重的 $90\\% \\sim 110\\%$</td><td class="border border-slate-400 px-3 py-1 font-bold">正常</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1">介於理想體重的 $80\\% \\sim 90\\%$</td><td class="border border-slate-400 px-3 py-1 font-bold">過輕</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1">小於理想體重的 $80\\%$</td><td class="border border-slate-400 px-3 py-1 font-bold">消瘦</td></tr>
      </tbody>
    </table></div>`,
    options: { A: "正常", B: "正常、過重", C: "正常、過輕", D: "正常、過重、過輕" },
    answer: "B",
    trapHint: "先算出實際體重範圍 $[63, 77]$ 公斤，再以算法③算出理想體重 $68$ 公斤，分別比較區間端點佔 $68$ 公斤的百分比。",
    solution: "實際體重範圍為 $70 \\times 90\\% = 63$ 公斤至 $70 \\times 110\\% = 77$ 公斤。<br>以算法③計算身高 $1.8$ 公尺男性理想體重：$(100 \\times 1.8 - 170) \\times 0.6 + 62 = 68$ 公斤。<br>下限：$63 \\div 68 \\approx 92.6\\%$（正常）；上限：$77 \\div 68 \\approx 113.2\\%$（過重）。<br>故所有可能類別為「正常、過重」，選 <strong>(B)</strong>。"
  }
]);
