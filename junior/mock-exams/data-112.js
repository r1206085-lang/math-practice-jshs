/**
 * 國中教育會考歷屆練習區 — 112 年國中教育會考完整 25 題題庫
 * ------------------------------------------------------------------
 * 112 年試題、解答與詳解完全依據官方試題本（112年會考數學科試題.pdf）、
 * 官方參考答案（112年會考解答.pdf）與詳解（112年會考數學科詳解.pdf）建置，
 * 所有含圖形之題目皆以高解析 SVG 向量圖或 HTML 表格重現。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "112-Q01",
    year: "112",
    number: 1,
    unitId: "grade7-operations",
    unitName: "七上：整數的乘方與四則運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "$(-3)^3$ 之值為何？",
    svg: "",
    options: { A: "$-27$", B: "$-9$", C: "$9$", D: "$27$" },
    answer: "A",
    trapHint: "負數的奇數次方結果仍為負數，且 $(-3)^3 = (-3) \\times (-3) \\times (-3)$，切勿誤算為 $(-3) \\times 3 = -9$。",
    solution: "$(-3)^3 = (-3) \\times (-3) \\times (-3) = 9 \\times (-3) = -27$，故選 <strong>(A)</strong>。"
  },
  {
    id: "112-Q02",
    year: "112",
    number: 2,
    unitId: "grade8-factorization",
    unitName: "八上：乘法公式與因式分解",
    lessonLink: "../lessons/grade8-04-factorization.html",
    stem: "下列何者為多項式 $x^2 - 36$ 的因式？",
    svg: "",
    options: { A: "$x - 3$", B: "$x - 4$", C: "$x - 6$", D: "$x - 9$" },
    answer: "C",
    trapHint: "利用平方差公式 $a^2 - b^2 = (a + b)(a - b)$，注意 $36 = 6^2$，而非 $18^2$ 或 $9^2$。",
    solution: "$x^2 - 36 = x^2 - 6^2 = (x + 6)(x - 6)$，故 $x - 6$ 為其因式，選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q03",
    year: "112",
    number: 3,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形與三視圖",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（一）的立體圖形由相同大小的正方體積木堆疊而成。判斷拿走圖（一）的哪一個積木後，此圖形前視圖的形狀會改變？",
    svg: `<svg viewBox="0 0 280 220" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <g id="cube112q3">
          <polygon points="0,-12 22,-22 44,-12 22,-2" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="0,-12 22,-2 22,22 0,12" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="22,-2 44,-12 44,12 22,22" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round"/>
        </g>
      </defs>
      <!-- Back-right column (乙 at z=2, 甲 at z=3) -->
      <use href="#cube112q3" x="150" y="96"/>
      <use href="#cube112q3" x="150" y="72"/>
      <use href="#cube112q3" x="150" y="48"/>
      <!-- Middle-right base -->
      <use href="#cube112q3" x="128" y="106"/>
      <use href="#cube112q3" x="106" y="116"/>
      <!-- Left 3-high stack -->
      <use href="#cube112q3" x="62" y="120"/>
      <use href="#cube112q3" x="62" y="96"/>
      <use href="#cube112q3" x="62" y="72"/>
      <!-- Front-right 丙 and 丁 -->
      <use href="#cube112q3" x="128" y="130"/>
      <use href="#cube112q3" x="106" y="140"/>
      <!-- 前面 arrow -->
      <line x1="42" y1="176" x2="72" y2="162" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="78,159 66,158 71,168" fill="#1e293b"/>
      <text x="12" y="182" font-size="12" font-weight="bold" fill="#1e293b">前面</text>
      <!-- Labels 甲, 乙, 丙, 丁 -->
      <line x1="184" y1="44" x2="226" y2="26" stroke="#334155" stroke-width="1.2"/>
      <text x="230" y="29" font-size="12" font-weight="bold" fill="#1e293b">甲</text>
      <line x1="186" y1="74" x2="226" y2="58" stroke="#334155" stroke-width="1.2"/>
      <text x="230" y="61" font-size="12" font-weight="bold" fill="#1e293b">乙</text>
      <line x1="164" y1="142" x2="210" y2="166" stroke="#334155" stroke-width="1.2"/>
      <text x="213" y="172" font-size="12" font-weight="bold" fill="#1e293b">丙</text>
      <line x1="120" y1="152" x2="108" y2="180" stroke="#334155" stroke-width="1.2"/>
      <text x="102" y="194" font-size="12" font-weight="bold" fill="#1e293b">丁</text>
      <text x="132" y="212" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: { A: "甲", B: "乙", C: "丙", D: "丁" },
    answer: "B",
    trapHint: "觀察前視圖時需沿箭頭方向投影，若某積木前方或後方仍有同高度的積木遮擋，拿走它就不會改變前視圖；僅拿走無人遮擋的積木才會使前視圖出現缺口。",
    solution: "從「前面」方向觀看，甲、丙、丁所在位置的前後方向皆有其他積木遮擋，拿走後不影響前視圖；唯有乙從正面可直接看到且其後無其他積木，拿走乙後前視圖形狀會改變，故選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q04",
    year: "112",
    number: 4,
    unitId: "grade8-roots",
    unitName: "八上：平方根與最簡根式",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "化簡 $\\sqrt{135}$ 的結果為下列何者？",
    svg: "",
    options: { A: "$3\\sqrt{5}$", B: "$27\\sqrt{5}$", C: "$3\\sqrt{15}$", D: "$9\\sqrt{15}$" },
    answer: "C",
    trapHint: "將 $135$ 質因數分解為 $3^3 \\times 5 = 3^2 \\times 15$，開根號提出的是 $3$，不是 $9$。",
    solution: "$\\sqrt{135} = \\sqrt{3^3 \\times 5} = \\sqrt{9 \\times 15} = 3\\sqrt{15}$，故選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q05",
    year: "112",
    number: 5,
    unitId: "grade7-coords",
    unitName: "七下：直角坐標平面與二元一次方程式圖形",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "坐標平面上，一次函數 $y = -2x - 6$ 的圖形通過下列哪一個點？",
    svg: "",
    options: { A: "$(-4, 1)$", B: "$(-4, 2)$", C: "$(-4, -1)$", D: "$(-4, -2)$" },
    answer: "B",
    trapHint: "代入 $x = -4$ 時注意負負得正：$-2 \\times (-4) = +8$，再減 $6$ 得 $2$。",
    solution: "將 $x = -4$ 代入 $y = -2x - 6$，得 $y = (-2) \\times (-4) - 6 = 8 - 6 = 2$，故通過 $(-4, 2)$，選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q06",
    year: "112",
    number: 6,
    unitId: "grade7-integers",
    unitName: "七上：負數與分數的大小比較",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "已知 $a = -1$，$b = -1\\dfrac{3}{4}$，$c = -1\\dfrac{5}{8}$，下列關於 $a$、$b$、$c$ 三數的大小關係，何者正確？",
    svg: "",
    options: { A: "$a > c > b$", B: "$a > b > c$", C: "$b > c > a$", D: "$c > b > a$" },
    answer: "A",
    trapHint: "比較負數大小時，絕對值越大的數反而越小！先通分比較絕對值：$|b| = 1\\frac{6}{8} > |c| = 1\\frac{5}{8} > |a| = 1$。",
    solution: "$a = -1 = -\\dfrac{8}{8}$，$b = -1\\dfrac{3}{4} = -\\dfrac{14}{8}$，$c = -1\\dfrac{5}{8} = -\\dfrac{13}{8}$。因為 $-\\dfrac{8}{8} > -\\dfrac{13}{8} > -\\dfrac{14}{8}$，所以 $a > c > b$，故選 <strong>(A)</strong>。"
  },
  {
    id: "112-Q07",
    year: "112",
    number: 7,
    unitId: "grade7-coords",
    unitName: "七下：直角坐標平面與直線方程式",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "如圖（二），坐標平面上直線 $L$ 的方程式為 $x = -5$，直線 $M$ 的方程式為 $y = -3$，$P$ 點的坐標為 $(a, b)$。根據圖（二）中 $P$ 點位置判斷，下列關係何者正確？",
    svg: `<svg viewBox="0 0 220 190" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes -->
      <line x1="20" y1="85" x2="200" y2="85" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="200,85 194,82 194,88" fill="#1e293b"/>
      <line x1="130" y1="165" x2="130" y2="18" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="130,18 127,24 133,24" fill="#1e293b"/>
      <!-- Lines L and M -->
      <line x1="70" y1="22" x2="70" y2="160" stroke="#2563eb" stroke-width="2"/>
      <line x1="25" y1="125" x2="190" y2="125" stroke="#2563eb" stroke-width="2"/>
      <!-- Point P -->
      <circle cx="52" cy="112" r="3.5" fill="#dc2626"/>
      <!-- Labels -->
      <text x="66" y="16" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">L</text>
      <text x="194" y="129" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">M</text>
      <text x="204" y="89" font-size="12" font-weight="bold" font-style="italic">x</text>
      <text x="126" y="13" font-size="12" font-weight="bold" font-style="italic">y</text>
      <text x="115" y="99" font-size="12" font-weight="bold" font-style="italic">O</text>
      <text x="38" y="110" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">P</text>
      <text x="92" y="182" font-size="11" fill="#475569">圖（二）</text>
    </svg>`,
    options: { A: "$a < -5$，$b > -3$", B: "$a < -5$，$b < -3$", C: "$a > -5$，$b > -3$", D: "$a > -5$，$b < -3$" },
    answer: "A",
    trapHint: "在直線 $x = -5$ 的左側代表 $x$ 坐標小於 $-5$；在直線 $y = -3$ 的上方代表 $y$ 坐標大於 $-3$。",
    solution: "由圖（二）可知，$P(a, b)$ 在直線 $L: x = -5$ 的左側，故 $a < -5$；且 $P$ 點在直線 $M: y = -3$ 的上方，故 $b > -3$，選 <strong>(A)</strong>。"
  },
  {
    id: "112-Q08",
    year: "112",
    number: 8,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形與梯形",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（三），梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$。若 $\\angle ADC = 140^\\circ$，且 $\\overline{BD} \\perp \\overline{CD}$，則 $\\angle DBC$ 的度數為何？",
    svg: `<svg viewBox="0 0 240 160" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,30 105,30 200,125 30,125" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <line x1="105" y1="30" x2="30" y2="125" stroke="#1e293b" stroke-width="2"/>
      <!-- Right angle mark at D (between BD and CD) -->
      <polyline points="99,38 107,44 113,37" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <text x="50" y="24" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="106" y="24" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="18" y="136" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="204" y="136" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="98" y="152" font-size="11" fill="#475569">圖（三）</text>
    </svg>`,
    options: { A: "$30$", B: "$40$", C: "$50$", D: "$60$" },
    answer: "C",
    trapHint: "先利用 $\\angle ADC = 140^\\circ$ 與 $\\angle BDC = 90^\\circ$ 算出 $\\angle ADB = 50^\\circ$，再由 $\\overline{AD} \\parallel \\overline{BC}$ 的內錯角相等得到 $\\angle DBC$。",
    solution: "因為 $\\overline{BD} \\perp \\overline{CD}$，所以 $\\angle BDC = 90^\\circ$，故 $\\angle ADB = \\angle ADC - \\angle BDC = 140^\\circ - 90^\\circ = 50^\\circ$。又 $\\overline{AD} \\parallel \\overline{BC}$，由內錯角相等得 $\\angle DBC = \\angle ADB = 50^\\circ$，故選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q09",
    year: "112",
    number: 9,
    unitId: "grade7-operations",
    unitName: "七上：因數與倍數",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "有多少個正整數是 $18$ 的倍數，同時也是 $216$ 的因數？",
    svg: "",
    options: { A: "$2$", B: "$6$", C: "$10$", D: "$12$" },
    answer: "B",
    trapHint: "將該正整數設為 $18k$，則 $18k$ 整除 $216$ 等價於 $k$ 是 $216 \\div 18 = 12$ 的正因數。",
    solution: "因為 $216 \\div 18 = 12$，所以同時為 $18$ 的倍數且為 $216$ 的因數之正整數，必可寫成 $18 \\times k$，其中 $k$ 為 $12$ 的正因數。$12$ 的正因數有 $1, 2, 3, 4, 6, 12$，共 $6$ 個，故選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q10",
    year: "112",
    number: 10,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式（公式解）",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "利用公式解可得一元二次方程式 $3x^2 - 11x - 1 = 0$ 的兩解為 $a$、$b$，且 $a > b$，求 $a$ 值為何？",
    svg: "",
    options: {
      A: "$\\dfrac{-11 + \\sqrt{109}}{6}$",
      B: "$\\dfrac{-11 + \\sqrt{133}}{6}$",
      C: "$\\dfrac{11 + \\sqrt{109}}{6}$",
      D: "$\\dfrac{11 + \\sqrt{133}}{6}$"
    },
    answer: "D",
    trapHint: "套用公式解 $\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ 時，$b = -11$ 故 $-b = 11$，且 $c = -1$ 故 $-4ac = -4(3)(-1) = +12$，判別式為 $121 + 12 = 133$。",
    solution: "由公式解得 $x = \\dfrac{-(-11) \\pm \\sqrt{(-11)^2 - 4 \\times 3 \\times (-1)}}{2 \\times 3} = \\dfrac{11 \\pm \\sqrt{121 + 12}}{6} = \\dfrac{11 \\pm \\sqrt{133}}{6}$。因 $a > b$，故 $a = \\dfrac{11 + \\sqrt{133}}{6}$，選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q11",
    year: "112",
    number: 11,
    unitId: "grade7-ratios",
    unitName: "七下：比例與一元一次不等式應用",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "業者販售含咖啡因飲料時通常會以紅、黃、綠三色來標示每杯飲料的咖啡因含量，各顏色的意義如表（一）所示。我國建議每位成人一日的咖啡因攝取量不超過 $300$ 毫克，歐盟則建議一日不超過 $400$ 毫克。表（二）為某商店美式咖啡的容量及咖啡因含量標示，已知該店美式咖啡每毫升的咖啡因含量相同，判斷一位成人一日喝 $2$ 杯該店中杯的美式咖啡，其咖啡因攝取量是否符合我國或歐盟的建議？",
    svg: `<div class="overflow-x-auto flex flex-wrap justify-center gap-4 items-start">
      <table class="text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
        <caption class="text-xs font-bold text-slate-600 mb-1">表（一）</caption>
        <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5">咖啡因含量標示</th><th class="border border-slate-400 px-3 py-1.5">咖啡因含量</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-400 px-3 py-1 font-bold text-red-600">紅色</td><td class="border border-slate-400 px-3 py-1">超過 200 毫克</td></tr>
          <tr><td class="border border-slate-400 px-3 py-1 font-bold text-amber-600">黃色</td><td class="border border-slate-400 px-3 py-1">超過 100 毫克，但不超過 200 毫克</td></tr>
          <tr><td class="border border-slate-400 px-3 py-1 font-bold text-emerald-600">綠色</td><td class="border border-slate-400 px-3 py-1">不超過 100 毫克</td></tr>
        </tbody>
      </table>
      <table class="text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
        <caption class="text-xs font-bold text-slate-600 mb-1">表（二）</caption>
        <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5"></th><th class="border border-slate-400 px-3 py-1.5">容量</th><th class="border border-slate-400 px-3 py-1.5">咖啡因含量標示</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">中杯</td><td class="border border-slate-400 px-3 py-1">360 毫升</td><td class="border border-slate-400 px-3 py-1 font-bold text-amber-600">黃色</td></tr>
          <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">大杯</td><td class="border border-slate-400 px-3 py-1">480 毫升</td><td class="border border-slate-400 px-3 py-1 font-bold text-red-600">紅色</td></tr>
        </tbody>
      </table>
    </div>`,
    options: {
      A: "符合我國也符合歐盟",
      B: "不符合我國也不符合歐盟",
      C: "符合我國，不符合歐盟",
      D: "不符合我國，符合歐盟"
    },
    answer: "D",
    trapHint: "不能只看中杯的範圍（$100 < x \\le 200$），還必須利用大杯為紅色的條件（$\\frac{480}{360}x > 200 \\implies x > 150$）縮小中杯咖啡因含量的下界！",
    solution: "設一杯中杯咖啡的咖啡因含量為 $x$ 毫克。由中杯為黃色得 $100 < x \\le 200$；又大杯容量為中杯的 $\\dfrac{480}{360} = \\dfrac{4}{3}$ 倍且為紅色，故 $\\dfrac{4}{3}x > 200 \\implies x > 150$。合併得 $150 < x \\le 200$，因此 $2$ 杯中杯為 $300 < 2x \\le 400$ 毫克，超過我國 $300$ 毫克上限但未超過歐盟 $400$ 毫克上限，故選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q12",
    year: "112",
    number: 12,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "盒玩的販售方式是將一款玩具裝在盒子中販賣，購買者只能從外盒知道購買的是哪一系列玩具，但無法知道是系列中的哪一款。圖（四）、圖（五）分別為動物系列、汽車系列盒玩中所有可能出現的款式。已知小友喜歡圖（四）中的 A 款、C 款，喜歡圖（五）中的 B 款，若他打算購買圖（四）的盒玩一盒，且他買到圖（四）中每款玩具的機會相等；他也打算購買圖（五）的盒玩一盒，且他買到圖（五）中每款玩具的機會相等，則他買到的兩盒盒玩內的玩具都是他喜歡的款式的機率為何？",
    svg: `<svg viewBox="0 0 360 155" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（四）動物系列 (6款) -->
      <rect x="6" y="8" width="166" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="89" y="25" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">動物系列</text>
      <g font-size="11" font-weight="bold" text-anchor="middle" fill="#1e293b">
        <rect x="14" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="36" y="51" font-size="13">🐇</text><text x="36" y="65" font-size="10">A款</text>
        <rect x="67" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="89" y="51" font-size="13">🐻</text><text x="89" y="65" font-size="10">B款</text>
        <rect x="120" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="142" y="51" font-size="13">🦁</text><text x="142" y="65" font-size="10">C款</text>
        <rect x="14" y="80" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="36" y="97" font-size="13">🦝</text><text x="36" y="111" font-size="10">D款</text>
        <rect x="67" y="80" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="89" y="97" font-size="13">🦦</text><text x="89" y="111" font-size="10">E款</text>
        <rect x="120" y="80" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="142" y="97" font-size="13">🐧</text><text x="142" y="111" font-size="10">F款</text>
      </g>
      <text x="89" y="147" font-size="11" text-anchor="middle" fill="#475569">圖（四）</text>
      <!-- 圖（五）汽車系列 (5款) -->
      <rect x="188" y="8" width="166" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="271" y="25" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">汽車系列</text>
      <g font-size="11" font-weight="bold" text-anchor="middle" fill="#1e293b">
        <rect x="196" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="218" y="51" font-size="13">🛻</text><text x="218" y="65" font-size="10">A款</text>
        <rect x="249" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="271" y="51" font-size="13">🏎️</text><text x="271" y="65" font-size="10">B款</text>
        <rect x="302" y="34" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="324" y="51" font-size="13">🚗</text><text x="324" y="65" font-size="10">C款</text>
        <rect x="222" y="80" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="244" y="97" font-size="13">🚕</text><text x="244" y="111" font-size="10">D款</text>
        <rect x="276" y="80" width="44" height="36" rx="5" fill="#fff" stroke="#64748b"/><text x="298" y="97" font-size="13">🚙</text><text x="298" y="111" font-size="10">E款</text>
      </g>
      <text x="271" y="147" font-size="11" text-anchor="middle" fill="#475569">圖（五）</text>
    </svg>`,
    options: { A: "$\\dfrac{1}{15}$", B: "$\\dfrac{1}{10}$", C: "$\\dfrac{2}{11}$", D: "$\\dfrac{3}{11}$" },
    answer: "A",
    trapHint: "兩盒共有 $6 \\times 5 = 30$ 種等可能組合，喜歡的組合有 $2 \\times 1 = 2$ 種，不可將總款數直接相加為 $6 + 5 = 11$。",
    solution: "圖（四）共有 $6$ 款，喜歡的有 $2$ 款（機率 $\\dfrac{2}{6}$）；圖（五）共有 $5$ 款，喜歡的有 $1$ 款（機率 $\\dfrac{1}{5}$）。兩者皆買到喜歡款式的機率為 $\\dfrac{2}{6} \\times \\dfrac{1}{5} = \\dfrac{1}{15}$，故選 <strong>(A)</strong>。"
  },
  {
    id: "112-Q13",
    year: "112",
    number: 13,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形與三角形邊角關係",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "如圖（六），直角柱 $ABCDEF$ 的底面為直角三角形。若 $\\angle ABC = \\angle DEF = 90^\\circ$，$\\overline{BC} > \\overline{AB} > \\overline{BE}$，則連接 $\\overline{AE}$ 後，下列敘述何者正確？",
    svg: `<svg viewBox="0 0 220 205" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Top triangle ABC -->
      <polygon points="35,70 115,92 175,25" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <!-- Vertical edges -->
      <line x1="35" y1="70" x2="35" y2="145" stroke="#1e293b" stroke-width="2"/>
      <line x1="115" y1="92" x2="115" y2="167" stroke="#1e293b" stroke-width="2"/>
      <line x1="175" y1="25" x2="175" y2="100" stroke="#1e293b" stroke-width="2"/>
      <!-- Bottom edges -->
      <line x1="35" y1="145" x2="115" y2="167" stroke="#1e293b" stroke-width="2"/>
      <line x1="115" y1="167" x2="175" y2="100" stroke="#1e293b" stroke-width="2"/>
      <line x1="35" y1="145" x2="175" y2="100" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- Right angle mark at B -->
      <polyline points="107,90 114,82 122,84" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Labels -->
      <text x="20" y="72" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="103" y="106" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="178" y="22" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="20" y="150" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="111" y="182" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="180" y="106" font-size="13" font-weight="bold" font-style="italic">F</text>
      <text x="95" y="198" font-size="11" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "$\\angle ACB < \\angle FDE$，$\\angle AEB > \\angle ACB$",
      B: "$\\angle ACB < \\angle FDE$，$\\angle AEB < \\angle ACB$",
      C: "$\\angle ACB > \\angle FDE$，$\\angle AEB > \\angle ACB$",
      D: "$\\angle ACB > \\angle FDE$，$\\angle AEB < \\angle ACB$"
    },
    answer: "A",
    trapHint: "在兩個直角三角形 $\\triangle ABC$ 與 $\\triangle ABE$ 中（$\\angle ABC = \\angle ABE = 90^\\circ$），共邊 $\\overline{AB}$，利用對邊 $\\overline{BC} > \\overline{BE}$ 比較對應銳角大小。",
    solution: "因為直角柱上下底面全等，故 $\\angle FDE = \\angle CAB$。在 $\\triangle ABC$ 中，$\\overline{BC} > \\overline{AB}$，由大邊對大角得 $\\angle CAB > \\angle ACB$，即 $\\angle FDE > \\angle ACB$（$\\angle ACB < \\angle FDE$）。又在 $\\text{Rt}\\triangle ABC$ 與 $\\text{Rt}\\triangle ABE$ 中，$\\overline{AB}$ 共邊且 $\\overline{BC} > \\overline{BE}$，在兩直角三角形中對邊越大角度越大，故 $\\angle AEB > \\angle ACB$，選 <strong>(A)</strong>。"
  },
  {
    id: "112-Q14",
    year: "112",
    number: 14,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數圖形的對稱性",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "坐標平面上有兩個二次函數的圖形，其頂點 $P$、$Q$ 皆在 $x$ 軸上，且有一水平線與兩圖形相交於 $A$、$B$、$C$、$D$ 四點，各點位置如圖（七）所示。若 $\\overline{AB} = 10$，$\\overline{BC} = 5$，$\\overline{CD} = 6$，則 $\\overline{PQ}$ 的長度為何？",
    svg: `<svg viewBox="0 0 260 160" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes -->
      <line x1="15" y1="115" x2="245" y2="115" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="245,115 239,112 239,118" fill="#1e293b"/>
      <line x1="35" y1="135" x2="35" y2="15" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="35,15 32,21 38,21" fill="#1e293b"/>
      <!-- Horizontal line -->
      <line x1="25" y1="45" x2="235" y2="45" stroke="#64748b" stroke-width="1.5"/>
      <!-- Parabola 1: vertex P(100, 115), passes through A(45,45) and C(155,45) -->
      <path d="M 32 18 Q 100 212 168 18" fill="none" stroke="#2563eb" stroke-width="2"/>
      <!-- Parabola 2: vertex Q(168, 115), passes through B(120,45) and D(216,45) -->
      <path d="M 105 18 Q 168 212 231 18" fill="none" stroke="#0d9488" stroke-width="2"/>
      <!-- Points -->
      <circle cx="45" cy="45" r="2.5" fill="#1e293b"/>
      <circle cx="120" cy="45" r="2.5" fill="#1e293b"/>
      <circle cx="155" cy="45" r="2.5" fill="#1e293b"/>
      <circle cx="216" cy="45" r="2.5" fill="#1e293b"/>
      <circle cx="100" cy="115" r="2.5" fill="#2563eb"/>
      <circle cx="168" cy="115" r="2.5" fill="#0d9488"/>
      <!-- Labels -->
      <text x="24" y="18" font-size="12" font-weight="bold" font-style="italic">y</text>
      <text x="247" y="119" font-size="12" font-weight="bold" font-style="italic">x</text>
      <text x="22" y="128" font-size="12" font-weight="bold" font-style="italic">O</text>
      <text x="48" y="38" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="108" y="38" font-size="12" font-weight="bold" font-style="italic">B</text>
      <text x="157" y="38" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="205" y="38" font-size="12" font-weight="bold" font-style="italic">D</text>
      <text x="95" y="131" font-size="12" font-weight="bold" font-style="italic" fill="#2563eb">P</text>
      <text x="163" y="131" font-size="12" font-weight="bold" font-style="italic" fill="#0d9488">Q</text>
      <text x="118" y="152" font-size="11" fill="#475569">圖（七）</text>
    </svg>`,
    options: { A: "$7$", B: "$8$", C: "$9$", D: "$10$" },
    answer: "B",
    trapHint: "拋物線的對稱軸通過頂點且垂直平分水平弦：$P$ 在 $\\overline{AC}$ 的正上方中點，$Q$ 在 $\\overline{BD}$ 的正上方中點，故 $\\overline{PQ}$ 等於 $\\overline{AC}$ 中點到 $\\overline{BD}$ 中點的距離。",
    solution: "由拋物線對稱性，$P$ 點的 $x$ 坐標為 $\\overline{AC}$ 的中點，$Q$ 點的 $x$ 坐標為 $\\overline{BD}$ 的中點。因 $\\overline{AC} = 10 + 5 = 15$，中點距離 $C$ 點為 $7.5$；$\\overline{BD} = 5 + 6 = 11$，中點距離 $B$ 點為 $5.5$。又 $\\overline{BC} = 5$，故 $\\overline{PQ} = 7.5 + 5.5 - 5 = 8$，選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q15",
    year: "112",
    number: 15,
    unitId: "grade8-sequences",
    unitName: "八下：等差數列",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "若想在等差數列 $1, 2, 3, 4, 5$ 中插入一些數，使得新的數列也是等差數列，且新的數列的首項仍是 $1$，末項仍是 $5$，則新的數列的項數可能為下列何者？",
    svg: "",
    options: { A: "$11$", B: "$15$", C: "$30$", D: "$33$" },
    answer: "D",
    trapHint: "原數列有 $4$ 個間隔（$1\\sim 2, 2\\sim 3, 3\\sim 4, 4\\sim 5$），每個間隔必須插入相同數量的數，故插入的總數必須是 $4$ 的倍數，也就是「新項數 $- 5$」為 $4$ 的倍數。",
    solution: "要保持原本的 $1, 2, 3, 4, 5$ 仍在新的等差數列中，必須在原有的 $4$ 個間隔中各自插入相同個數（設為 $k$ 個）的數。因此新數列的總項數為 $5 + 4k$，即「項數 $- 5$」必為 $4$ 的倍數。檢查選項：僅 $33 - 5 = 28 = 4 \\times 7$ 符合，故選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q16",
    year: "112",
    number: 16,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式應用",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "已知某速食店販售的套餐內容為一片雞排和一杯可樂，且一份套餐的價錢比單點一片雞排再單點一杯可樂的總價錢便宜 $40$ 元。阿俊打算到該速食店買兩份套餐，若他發現店內有單點一片雞排就再送一片雞排的促銷活動，且單點一片雞排再單點兩杯可樂的總價錢，比兩份套餐的總價錢便宜 $10$ 元，則根據題意可得到下列哪一個結論？",
    svg: "",
    options: {
      A: "一份套餐的價錢必為 $140$ 元",
      B: "一份套餐的價錢必為 $120$ 元",
      C: "單點一片雞排的價錢必為 $90$ 元",
      D: "單點一片雞排的價錢必為 $70$ 元"
    },
    answer: "C",
    trapHint: "將未知數設為單點雞排 $x$ 元、單點可樂 $y$ 元，列式後會發現 $2y$ 剛好被消去，直接解出 $x$，而 $y$ 無法單獨確定。",
    solution: "設單點一片雞排 $x$ 元，單點一杯可樂 $y$ 元，則一份套餐為 $(x + y - 40)$ 元。依題意列式：$x + 2y = 2(x + y - 40) - 10 \\implies x + 2y = 2x + 2y - 90 \\implies x = 90$。故單點一片雞排必為 $90$ 元，選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q17",
    year: "112",
    number: 17,
    unitId: "grade8-centers",
    unitName: "八下：三角形的外心",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "圖（八）的方格紙中，每個方格的邊長為 $1$，$A$、$O$ 兩點皆在格線的交點上。今在此方格紙格線的交點上另外找兩點 $B$、$C$，使得 $\\triangle ABC$ 的外心為 $O$，求 $\\overline{BC}$ 的長度為何？",
    svg: `<svg viewBox="0 0 260 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 7x4 grid: x from 30 to 240 (step 30), y from 15 to 135 (step 30) -->
      <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2">
        <line x1="30" y1="45" x2="240" y2="45"/>
        <line x1="30" y1="75" x2="240" y2="75"/>
        <line x1="30" y1="105" x2="240" y2="105"/>
        <line x1="60" y1="15" x2="60" y2="135"/>
        <line x1="90" y1="15" x2="90" y2="135"/>
        <line x1="120" y1="15" x2="120" y2="135"/>
        <line x1="150" y1="15" x2="150" y2="135"/>
        <line x1="180" y1="15" x2="180" y2="135"/>
        <line x1="210" y1="15" x2="210" y2="135"/>
      </g>
      <rect x="30" y="15" width="210" height="120" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Unit brackets -->
      <path d="M 30 135 Q 45 142 60 135" fill="none" stroke="#475569" stroke-width="1"/>
      <text x="41" y="149" font-size="11" fill="#475569">1</text>
      <path d="M 30 105 Q 23 120 30 135" fill="none" stroke="#475569" stroke-width="1"/>
      <text x="15" y="124" font-size="11" fill="#475569">1</text>
      <!-- Points O(2,0)->(90,135) and A(3,3)->(120,45) -->
      <circle cx="90" cy="135" r="3.5" fill="#1e293b"/>
      <text x="95" y="131" font-size="12" font-weight="bold" font-style="italic">O</text>
      <circle cx="120" cy="45" r="3.5" fill="#1e293b"/>
      <text x="125" y="42" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="115" y="150" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: { A: "$4$", B: "$5$", C: "$\\sqrt{10}$", D: "$\\sqrt{20}$" },
    answer: "D",
    trapHint: "外心 $O$ 到三頂點等距離，故 $\\overline{OB} = \\overline{OC} = \\overline{OA} = \\sqrt{1^2 + 3^2} = \\sqrt{10}$。在方格紙內尋找與 $O$ 距離為 $\\sqrt{10}$ 的格點。",
    solution: "由格點位置知 $\\overline{OA} = \\sqrt{1^2 + 3^2} = \\sqrt{10}$。方格紙內與 $O$ 點距離為 $\\sqrt{10}$ 的其他格點僅有 $O$ 點左 $1$ 上 $3$ 與右 $3$ 上 $1$ 這兩點（即為 $B$、$C$）。兩點水平距離 $4$、鉛直距離 $2$，故 $\\overline{BC} = \\sqrt{4^2 + 2^2} = \\sqrt{20}$，選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q18",
    year: "112",
    number: 18,
    unitId: "grade7-equations",
    unitName: "七上：一元一次式與分段計費",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "樂樂停車場為 $24$ 小時營業，其收費方式如表（三）所示。已知阿虹某日 $10:00$ 進場停車，停了 $x$ 小時後離場，$x$ 為整數。若阿虹離場的時間介於當日的 $20:00 \\sim 24:00$ 間，則他此次停車的費用為多少元？",
    svg: `<div class="overflow-x-auto"><table class="mx-auto text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
      <caption class="text-xs font-bold text-slate-600 mb-1">表（三）</caption>
      <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5">停車時段</th><th class="border border-slate-400 px-3 py-1.5">收費方式</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">08:00 ~ 20:00</td><td class="border border-slate-400 px-3 py-1">20 元/小時<br/>該時段最多收 100 元</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">20:00 ~ 08:00</td><td class="border border-slate-400 px-3 py-1">5 元/小時<br/>該時段最多收 30 元</td></tr>
        <tr><td colspan="2" class="border border-slate-400 px-3 py-1 text-left">若進場與離場時間不在同一時段，則兩時段分別計費</td></tr>
      </tbody>
    </table></div>`,
    options: { A: "$5x + 30$", B: "$5x + 50$", C: "$5x + 150$", D: "$5x + 200$" },
    answer: "B",
    trapHint: "$10:00 \\sim 20:00$ 共 $10$ 小時，若沒注意「該時段最多收 $100$ 元」，就會誤算成 $20 \\times 10 = 200$ 元而錯選 (C)！",
    solution: "在 $08:00 \\sim 20:00$ 時段停了 $20 - 10 = 10$ 小時，$20 \\times 10 = 200 > 100$，故該時段收上限 $100$ 元。在 $20:00 \\sim 08:00$ 時段停了 $(x - 10)$ 小時（$0 \\le x - 10 \\le 4$，未達 $30$ 元上限），費用為 $5(x - 10)$ 元。總費用為 $100 + 5(x - 10) = 5x + 50$ 元，選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q19",
    year: "112",
    number: 19,
    unitId: "grade9-circles",
    unitName: "九上：圓心角、圓周角與弧度數",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "圖（九）為一圓形紙片，$A$、$B$、$C$ 為圓周上三點，其中 $\\overline{AC}$ 為直徑。今以 $\\overline{AB}$ 為摺線將紙片向右摺後，紙片蓋住部分的 $\\overline{AC}$，而 $\\widehat{AB}$ 上與 $\\overline{AC}$ 重疊的點為 $D$，如圖（十）所示。若 $\\widehat{BC} = 35^\\circ$，則 $\\widehat{AD}$ 的度數為何？",
    svg: `<svg viewBox="0 0 320 150" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（九） -->
      <circle cx="70" cy="70" r="52" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <!-- A at top-left (~240 deg), C at bottom-right (~60 deg), B at bottom (~105 deg) -->
      <line x1="44" y1="25" x2="96" y2="115" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="44" y1="25" x2="62" y2="121" stroke="#1e293b" stroke-width="1.8"/>
      <text x="36" y="20" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="58" y="133" font-size="12" font-weight="bold" font-style="italic">B</text>
      <text x="100" y="122" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="52" y="146" font-size="11" fill="#475569">圖（九）</text>
      <!-- Arrow -->
      <line x1="138" y1="70" x2="165" y2="70" stroke="#1e293b" stroke-width="2"/>
      <polygon points="171,70 163,66 163,74" fill="#1e293b"/>
      <!-- 圖（十） -->
      <circle cx="240" cy="70" r="52" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <line x1="214" y1="25" x2="266" y2="115" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Folded arc A-D-B -->
      <path d="M 214 25 A 52 52 0 0 1 232 121" fill="#dbeafe" fill-opacity="0.7" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="214" y1="25" x2="232" y2="121" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="256" cy="98" r="2.2" fill="#dc2626"/>
      <text x="206" y="20" font-size="12" font-weight="bold" font-style="italic">A</text>
      <text x="228" y="133" font-size="12" font-weight="bold" font-style="italic">B</text>
      <text x="270" y="122" font-size="12" font-weight="bold" font-style="italic">C</text>
      <text x="242" y="102" font-size="12" font-weight="bold" font-style="italic" fill="#dc2626">D</text>
      <text x="222" y="146" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$105$", B: "$110$", C: "$120$", D: "$145$" },
    answer: "B",
    trapHint: "摺疊後圓周角 $\\angle CAB$ 對應到原本左半弧上的位置，因此 $\\widehat{BD}$ 與 $\\widehat{BC}$ 所對的圓周角相等，故 $\\widehat{BD} = \\widehat{BC} = 35^\\circ$。",
    solution: "因 $\\overline{AC}$ 為直徑，故 $\\widehat{ABC} = 180^\\circ$，得 $\\widehat{AB} = 180^\\circ - \\widehat{BC} = 180^\\circ - 35^\\circ = 145^\\circ$。摺疊後 $D$ 點的圓周角等於 $\\angle CAB$，故 $\\widehat{BD} = \\widehat{BC} = 35^\\circ$，因此 $\\widehat{AD} = \\widehat{AB} - \\widehat{BD} = 145^\\circ - 35^\\circ = 110^\\circ$，選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q20",
    year: "112",
    number: 20,
    unitId: "grade8-centers",
    unitName: "八下：中垂線性質與三角形內外角",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十一），$\\triangle ABC$ 中，$D$ 點在 $\\overline{BC}$ 上，且 $\\overline{BD}$ 的中垂線與 $\\overline{AB}$ 相交於 $E$ 點，$\\overline{CD}$ 的中垂線與 $\\overline{AC}$ 相交於 $F$ 點。已知 $\\triangle ABC$ 的三個內角皆不相等，根據圖（十一）中標示的角，判斷下列敘述何者正確？",
    svg: `<svg viewBox="0 0 240 160" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="120,25 35,125 205,125" fill="#eff6ff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <!-- D on BC at (105, 125), E on AB at (73, 80), F on AC at (162, 74) -->
      <line x1="73" y1="80" x2="105" y2="125" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="162" y1="74" x2="105" y2="125" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Labels -->
      <text x="115" y="18" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="20" y="131" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="210" y="131" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="100" y="140" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="58" y="80" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="169" y="74" font-size="13" font-weight="bold" font-style="italic">F</text>
      <!-- Angle numbers 1, 2, 3, 4 -->
      <text x="82" y="83" font-size="11" font-weight="bold" fill="#2563eb">1</text>
      <text x="102" y="114" font-size="11" font-weight="bold" fill="#2563eb">2</text>
      <text x="148" y="80" font-size="11" font-weight="bold" fill="#2563eb">3</text>
      <text x="116" y="42" font-size="11" font-weight="bold" fill="#2563eb">4</text>
      <text x="100" y="154" font-size="11" fill="#475569">圖（十一）</text>
    </svg>`,
    options: {
      A: "$\\angle 1 = \\angle 3$，$\\angle 2 = \\angle 4$",
      B: "$\\angle 1 = \\angle 3$，$\\angle 2 \\ne \\angle 4$",
      C: "$\\angle 1 \\ne \\angle 3$，$\\angle 2 = \\angle 4$",
      D: "$\\angle 1 \\ne \\angle 3$，$\\angle 2 \\ne \\angle 4$"
    },
    answer: "C",
    trapHint: "利用中垂線性質得 $\\overline{EB} = \\overline{ED}$ 與 $\\overline{FC} = \\overline{FD}$，再搭配外角定理得 $\\angle 1 = 2\\angle B$、$\\angle 3 = 2\\angle C$，切勿只看圖形感覺相等。",
    solution: "由中垂線性質得 $\\overline{EB} = \\overline{ED} \\implies \\angle B = \\angle EDB$，故 $\\angle 1 = \\angle B + \\angle EDB = 2\\angle B$；同理 $\\overline{FC} = \\overline{FD} \\implies \\angle C = \\angle FDC$，故 $\\angle 3 = 2\\angle C$。因 $\\triangle ABC$ 三內角皆不相等，$\\angle B \\ne \\angle C \\implies \\angle 1 \\ne \\angle 3$。又 $\\angle 2 = 180^\\circ - \\angle EDB - \\angle FDC = 180^\\circ - \\angle B - \\angle C = \\angle 4$，故選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q21",
    year: "112",
    number: 21,
    unitId: "grade7-ratios",
    unitName: "七下：比例式與行程問題",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "有一東西向的直線吊橋橫跨溪谷，小維、阿良分別從西橋頭、東橋頭同時開始往吊橋的另一頭筆直地走過去，如圖（十二）所示。已知小維從西橋頭走了 $84$ 步，阿良從東橋頭走了 $60$ 步時，兩人在吊橋上的某點交會，且交會之後阿良再走 $70$ 步恰好走到西橋頭。若小維每步的距離相等，阿良每步的距離相等，則交會之後小維再走多少步會恰好走到東橋頭？",
    svg: `<svg viewBox="0 0 360 120" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Background sky & hills -->
      <rect x="10" y="10" width="340" height="82" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
      <path d="M 30 78 Q 95 28 160 78 Q 230 35 330 78" fill="#cbd5e1" opacity="0.6"/>
      <!-- Bridge towers & cables -->
      <line x1="42" y1="22" x2="42" y2="85" stroke="#334155" stroke-width="3"/>
      <line x1="318" y1="22" x2="318" y2="85" stroke="#334155" stroke-width="3"/>
      <path d="M 42 25 Q 180 78 318 25" fill="none" stroke="#475569" stroke-width="1.8"/>
      <!-- Bridge deck -->
      <line x1="10" y1="78" x2="350" y2="78" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="10" y1="70" x2="350" y2="70" stroke="#64748b" stroke-width="1.2"/>
      <!-- People & labels -->
      <circle cx="24" cy="60" r="4" fill="#2563eb"/>
      <text x="15" y="49" font-size="10" font-weight="bold" fill="#2563eb">小維</text>
      <circle cx="336" cy="60" r="4" fill="#dc2626"/>
      <text x="325" y="49" font-size="10" font-weight="bold" fill="#dc2626">阿良</text>
      <rect x="20" y="80" width="46" height="15" fill="#fff" stroke="#475569"/>
      <text x="43" y="91" font-size="10" text-anchor="middle" font-weight="bold">西橋頭</text>
      <rect x="294" y="80" width="46" height="15" fill="#fff" stroke="#475569"/>
      <text x="317" y="91" font-size="10" text-anchor="middle" font-weight="bold">東橋頭</text>
      <text x="180" y="112" font-size="11" text-anchor="middle" fill="#475569">圖（十二）</text>
    </svg>`,
    options: { A: "$46$", B: "$50$", C: "$60$", D: "$72$" },
    answer: "D",
    trapHint: "兩人每步距離不一定相同，但同一段距離中「小維步數：阿良步數」為固定比值！西橋頭到交會點小維走 $84$ 步、阿良走 $70$ 步。",
    solution: "同一段距離中，小維與阿良的步數比為定值。西橋頭至交會點，小維走 $84$ 步、阿良走 $70$ 步，比為 $84 : 70 = 6 : 5$。交會點至東橋頭，阿良走 $60$ 步，設小維需走 $x$ 步，則 $x : 60 = 6 : 5 \\implies x = 72$，故選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q22",
    year: "112",
    number: 22,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形與面積比",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十三），正方形 $ABCD$ 與 $\\triangle EBC$ 中，$\\overline{AD}$ 分別與 $\\overline{EB}$、$\\overline{EC}$ 相交於 $F$ 點、$G$ 點。若 $\\triangle EBG$ 的面積為 $6$，正方形 $ABCD$ 的面積為 $16$，則 $\\overline{FG}$ 與 $\\overline{BC}$ 的長度比為何？",
    svg: `<svg viewBox="0 0 200 210" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Square ABCD: A(50,80), D(150,80), C(150,180), B(50,180) -->
      <rect x="50" y="80" width="100" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <!-- E(80, 20) -> F on AD at (68, 80), G on AD at (108, 80) -->
      <polygon points="80,20 50,180 150,180" fill="none" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <!-- Segment BG -->
      <line x1="50" y1="180" x2="108" y2="80" stroke="#2563eb" stroke-width="1.8"/>
      <!-- Labels -->
      <text x="76" y="14" font-size="13" font-weight="bold" font-style="italic">E</text>
      <text x="36" y="83" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="68" y="75" font-size="12" font-weight="bold" font-style="italic">F</text>
      <text x="112" y="75" font-size="12" font-weight="bold" font-style="italic">G</text>
      <text x="155" y="83" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="36" y="186" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="155" y="186" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="76" y="202" font-size="11" fill="#475569">圖（十三）</text>
    </svg>`,
    options: { A: "$3:5$", B: "$3:6$", C: "$3:7$", D: "$3:8$" },
    answer: "C",
    trapHint: "$\\triangle GBC$ 的底為 $\\overline{BC}$、高為正方形邊長，故其面積必為正方形 $ABCD$ 面積的一半（$8$），由此可得 $\\triangle EBC$ 的總面積。",
    solution: "因為 $\\overline{AD} \\parallel \\overline{BC}$，$\\triangle GBC$ 與正方形 $ABCD$ 同底等高，故 $\\triangle GBC$ 面積 $= \\dfrac{1}{2} \\times 16 = 8$。因此 $\\triangle EBC$ 面積 $= \\triangle EBG + \\triangle GBC = 6 + 8 = 14$。又 $\\triangle EFG \\sim \\triangle EBC$（$AA$ 相似），故 $\\overline{FG} : \\overline{BC} = \\overline{EG} : \\overline{EC} = \\triangle EBG\\text{面積} : \\triangle EBC\\text{面積} = 6 : 14 = 3 : 7$，選 <strong>(C)</strong>。"
  },
  {
    id: "112-Q23",
    year: "112",
    number: 23,
    unitId: "grade8-pythagorean",
    unitName: "八上：畢氏定理與斜邊上的高",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "如圖（十四），矩形 $ABCD$ 中，$\\overline{AB} = 6$，$\\overline{AD} = 8$，且有一點 $P$ 從 $B$ 點沿著 $\\overline{BD}$ 往 $D$ 點移動。若過 $P$ 點作 $\\overline{AB}$ 的垂線交 $\\overline{AB}$ 於 $E$ 點，過 $P$ 點作 $\\overline{AD}$ 的垂線交 $\\overline{AD}$ 於 $F$ 點，則 $\\overline{EF}$ 的長度最小為多少？",
    svg: `<svg viewBox="0 0 240 160" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Rectangle ABCD: A(40,25), D(200,25), C(200,125), B(40,125) -->
      <rect x="40" y="25" width="160" height="100" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <!-- Diagonal BD -->
      <line x1="40" y1="125" x2="200" y2="25" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Point P at (120, 75), E(40, 75), F(120, 25) -->
      <line x1="120" y1="75" x2="40" y2="75" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="120" y1="75" x2="120" y2="25" stroke="#2563eb" stroke-width="1.5"/>
      <!-- Right angle marks at E and F -->
      <polyline points="40,67 48,67 48,75" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <polyline points="112,25 112,33 120,33" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <!-- Arrow along BD near P -->
      <line x1="130" y1="68" x2="152" y2="54" stroke="#dc2626" stroke-width="1.5"/>
      <polygon points="156,51 148,53 152,59" fill="#dc2626"/>
      <circle cx="120" cy="75" r="3" fill="#dc2626"/>
      <!-- Labels -->
      <text x="32" y="20" font-size="13" font-weight="bold" font-style="italic">A</text>
      <text x="202" y="20" font-size="13" font-weight="bold" font-style="italic">D</text>
      <text x="32" y="139" font-size="13" font-weight="bold" font-style="italic">B</text>
      <text x="202" y="139" font-size="13" font-weight="bold" font-style="italic">C</text>
      <text x="26" y="79" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">E</text>
      <text x="116" y="19" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">F</text>
      <text x="118" y="90" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">P</text>
      <text x="95" y="152" font-size="11" fill="#475569">圖（十四）</text>
    </svg>`,
    options: { A: "$\\dfrac{14}{5}$", B: "$\\dfrac{24}{5}$", C: "$5$", D: "$7$" },
    answer: "B",
    trapHint: "四邊形 $AEPF$ 是矩形，所以兩條對角線等長（$\\overline{EF} = \\overline{AP}$），將求 $\\overline{EF}$ 最小值轉化為求點 $A$ 到線段 $\\overline{BD}$ 的最短距離！",
    solution: "因 $\\angle A = \\angle AEP = \\angle AFP = 90^\\circ$，故四邊形 $AEPF$ 為矩形，其對角線 $\\overline{EF} = \\overline{AP}$。當 $\\overline{AP} \\perp \\overline{BD}$ 時 $\\overline{AP}$ 有最小值。由畢氏定理得 $\\overline{BD} = \\sqrt{6^2 + 8^2} = 10$，利用面積相等得 $\\overline{AP}$ 最小值 $= \\dfrac{6 \\times 8}{10} = \\dfrac{24}{5}$，故選 <strong>(B)</strong>。"
  },
  {
    id: "112-Q24",
    year: "112",
    number: 24,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計圖表判讀（折線圖）",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "人口老化是國家人口分布向高年齡偏移的現象，許多國家已開始面臨此問題。依國際常用定義，一個國家中的 $65$ 歲以上人口占總人口的百分比為 $7\\%$ 以上（含）且未達 $14\\%$ 時稱作「高齡化社會」，$14\\%$ 以上（含）且未達 $20\\%$ 時稱作「高齡社會」，$20\\%$ 以上（含）時稱作「超高齡社會」。圖（十五）為某機構於 $2020$ 年繪製的四個國家 $65$ 歲以上人口占總人口百分比之折線圖，其中 $2020$ 年之後的數值為推估值。根據圖（十五）推測，下列哪一個國家從進入「高齡社會」到進入「超高齡社會」所花的時間最短？",
    svg: `<svg viewBox="0 0 360 220" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plot frame: x=50..290 (1970..2040, 30px/10yr -> 260/70 -> let's use 1970=55, 2040=285, step 32.8/10yr; simpler: 35px per 10yr -> 55 to 300? 55+7*33=286) -->
      <!-- Let x: 1970=55, 1980=88, 1990=121, 2000=154, 2010=187, 2020=220, 2030=253, 2040=286 -->
      <!-- Let y: 0%=180, 40%=20 -> 4px per 1% -> 7%=152, 10%=140, 14%=124, 20%=100, 30%=60, 40%=20 -->
      <rect x="55" y="20" width="231" height="160" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Horizontal reference lines at 7, 10, 14, 20, 30 -->
      <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2">
        <line x1="55" y1="152" x2="286" y2="152"/>
        <line x1="55" y1="140" x2="286" y2="140"/>
        <line x1="55" y1="124" x2="286" y2="124"/>
        <line x1="55" y1="100" x2="286" y2="100"/>
        <line x1="55" y1="60" x2="286" y2="60"/>
      </g>
      <!-- Highlight 14% and 20% -->
      <line x1="55" y1="124" x2="286" y2="124" stroke="#64748b" stroke-width="1.2"/>
      <line x1="55" y1="100" x2="286" y2="100" stroke="#64748b" stroke-width="1.2"/>
      <!-- Y-axis labels -->
      <g font-size="10" text-anchor="end" fill="#1e293b" font-weight="bold">
        <text x="50" y="24">40</text>
        <text x="50" y="64">30</text>
        <text x="50" y="104">20</text>
        <text x="50" y="128">14</text>
        <text x="50" y="144">10</text>
        <text x="50" y="156">7</text>
        <text x="50" y="184">0</text>
      </g>
      <text x="20" y="100" font-size="10" font-weight="bold" text-anchor="middle" transform="rotate(-90 20 100)">65歲以上人口百分比(%)</text>
      <!-- X-axis labels -->
      <g font-size="10" text-anchor="middle" fill="#1e293b" font-weight="bold">
        <text x="55" y="194">1970</text>
        <text x="88" y="194">1980</text>
        <text x="121" y="194">1990</text>
        <text x="154" y="194">2000</text>
        <text x="187" y="194">2010</text>
        <text x="220" y="194">2020</text>
        <text x="253" y="194">2030</text>
        <text x="286" y="194">2040 年</text>
      </g>
      <!-- Data lines -->
      <!-- 法國 (gray solid): 1970:13, 1980:14, 1990:14, 2000:16, 2010:17, 2020:21, 2030:24, 2040:27 -->
      <polyline points="55,128 88,124 121,124 154,116 187,112 220,96 253,84 286,72" fill="none" stroke="#64748b" stroke-width="2"/>
      <!-- 義大利 (black solid): 1970:11, 1980:13, 1990:15, 2000:18, 2010:20, 2020:23, 2030:28, 2040:32 -->
      <polyline points="55,136 88,128 121,120 154,108 187,100 220,88 253,68 286,52" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <!-- 美國 (dashed blue): 1970:10, 1980:11, 1990:12.5, 2000:12.5, 2010:13, 2020:16.5, 2030:20.5, 2040:21.5 -->
      <polyline points="55,140 88,136 121,130 154,130 187,128 220,114 253,98 286,94" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>
      <!-- 韓國 (red solid): 1970:3, 1980:4, 1990:5, 2000:7, 2010:11, 2020:16, 2030:25, 2040:34 -->
      <polyline points="55,168 88,164 121,160 154,152 187,136 220,116 253,80 286,44" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <!-- Legend -->
      <rect x="293" y="20" width="60" height="72" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <line x1="298" y1="32" x2="314" y2="32" stroke="#64748b" stroke-width="2"/><text x="318" y="36" font-size="10">法國</text>
      <line x1="298" y1="48" x2="314" y2="48" stroke="#0f172a" stroke-width="2.2"/><text x="318" y="52" font-size="10">義大利</text>
      <line x1="298" y1="64" x2="314" y2="64" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/><text x="318" y="68" font-size="10">美國</text>
      <line x1="298" y1="80" x2="314" y2="80" stroke="#dc2626" stroke-width="2.2"/><text x="318" y="84" font-size="10">韓國</text>
      <text x="170" y="212" font-size="11" text-anchor="middle" fill="#475569">圖（十五）</text>
    </svg>`,
    options: { A: "法國", B: "義大利", C: "美國", D: "韓國" },
    answer: "D",
    trapHint: "「高齡社會」到「超高齡社會」即百分比從 $14\\%$ 上升至 $20\\%$，在折線圖上只需找 $14\\%$ 到 $20\\%$ 之間橫向跨距最小（斜率最陡）的國家。",
    solution: "從 $14\\%$ 升至 $20\\%$ 的橫向時間跨度：韓國約從 $2017$ 年至 $2025$ 年（約 $8$ 年），明顯短於法國（約 $1980\\sim 2018$ 年）、義大利（約 $1985\\sim 2010$ 年）與美國（約 $2014\\sim 2029$ 年），故選 <strong>(D)</strong>。"
  },
  {
    id: "112-Q25",
    year: "112",
    number: 25,
    unitId: "grade7-ratios",
    unitName: "七下：百分率應用問題",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "依國際常用定義，$65$ 歲以上人口占總人口百分比達 $14\\%$ 以上為「高齡社會」，達 $20\\%$ 以上為「超高齡社會」。已知 $2019$ 年我國進入「高齡社會」，預測 $2025$ 年會進入「超高齡社會」。假設我國 $2019$ 年與 $2025$ 年總人口數皆為 $2300$ 萬人，且 $2019$ 年我國 $65$ 歲以上人口占總人口的百分比恰好達到「高齡社會」的最低標準，則根據上述預測，關於我國 $65$ 歲以上人口數，$2025$ 年與 $2019$ 年相比至少增加了多少萬人？",
    svg: "",
    options: { A: "$138$", B: "$161$", C: "$322$", D: "$460$" },
    answer: "A",
    trapHint: "$2019$ 年為 $14\\%$，$2025$ 年至少須達 $20\\%$，兩者百分比至少相差 $20\\% - 14\\% = 6\\%$，再乘上總人口數 $2300$ 萬即可。",
    solution: "$2019$ 年占比為 $14\\%$，$2025$ 年占比至少為 $20\\%$，至少增加 $20\\% - 14\\% = 6\\%$。故人口數至少增加 $2300 \\times 6\\% = 138$ 萬人，選 <strong>(A)</strong>。"
  }
]);
