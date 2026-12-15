/**
 * 國中教育會考歷屆練習區 — 114 年國中教育會考完整 25 題題庫
 * ------------------------------------------------------------------
 * 依據 114 年會考數學科詳解（114年會考數學科詳解.pdf）完整建置 25 題選擇題，
 * 含高解析 SVG 向量圖與詳細步驟解析。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "114-Q01",
    year: "114",
    number: 1,
    unitId: "grade7-integers",
    unitName: "七上：指數律與整數運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $7^{10} \\times 7^2 \\div 7^4$ 之值為何？",
    svg: "",
    options: { A: "$7^5$", B: "$7^7$", C: "$7^8$", D: "$7^{16}$" },
    answer: "C",
    trapHint: "同底數相乘，指數相加；同底數相除，指數相減，切勿將指數直接相乘或相除。",
    solution: "原式 $= 7^{10 + 2 - 4} = 7^8$，故選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q02",
    year: "114",
    number: 2,
    unitId: "grade8-poly",
    unitName: "八上：多項式的加減",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "化簡 $(5x^2 - 2x) - (4 - 3x)$ 的結果為何？",
    svg: "",
    options: {
      A: "$5x^2 - 5x - 4$",
      B: "$5x^2 + x - 4$",
      C: "$5x^2 - 5x + 4$",
      D: "$5x^2 + x + 4$"
    },
    answer: "B",
    trapHint: "去括號時，括號前面是負號，括號內的每一項都要變號：$-(4 - 3x) = -4 + 3x$。",
    solution: "原式 $= 5x^2 - 2x - 4 + 3x = 5x^2 + (-2x + 3x) - 4 = 5x^2 + x - 4$，故選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q03",
    year: "114",
    number: 3,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：線對稱圖形",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "圖（一）是由相同大小的小正方形拼成的圖形，其中四個小正方形分別標示為 ①、②、③、④。若從圖（一）中刪去兩個小正方形，則刪去下列哪一組後，剩下的圖形「不是」線對稱圖形？",
    svg: `<svg viewBox="0 0 200 150" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3x2 grid with top-left, top-right, bottom-left, bottom-right -->
      <rect x="40" y="25" width="40" height="40" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="80" y="25" width="40" height="40" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="120" y="25" width="40" height="40" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="40" y="65" width="40" height="40" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="80" y="65" width="40" height="40" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="120" y="65" width="40" height="40" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="55" y="50" font-size="13" font-weight="bold" fill="#1e293b">①</text>
      <text x="135" y="50" font-size="13" font-weight="bold" fill="#1e293b">②</text>
      <text x="55" y="90" font-size="13" font-weight="bold" fill="#1e293b">③</text>
      <text x="135" y="90" font-size="13" font-weight="bold" fill="#1e293b">④</text>
      <text x="80" y="132" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: { A: "①、②", B: "①、③", C: "②、③", D: "③、④" },
    answer: "C",
    trapHint: "逐一檢查刪去後剩下的 4 格是否能找到水平、鉛直或斜對角的對稱軸。",
    solution: "刪去 ①、②（或 ③、④）剩下 T 字形，具有鉛直對稱軸；刪去 ①、③ 剩下 $2 \\times 2$ 正方形，具有 4 條對稱軸；唯有刪去 ②、③ 後呈 Z 字形（平行四邊形階梯狀），僅為點對稱而非線對稱圖形，故選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q04",
    year: "114",
    number: 4,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "若二元一次聯立方程式 $\\begin{cases} 37x + 2y = 81 \\\\ 23x - 2y = 39 \\end{cases}$ 的解為 $\\begin{cases} x = a \\\\ y = b \\end{cases}$，則 $a + 2b$ 之值為何？",
    svg: "",
    options: { A: "$5$", B: "$9$", C: "$11$", D: "$16$" },
    answer: "B",
    trapHint: "兩式相加可直接消去 $y$ 求出 $x$；代入第一式後可直接得到 $2y$（即 $2b$）的值，不需再除以 $2$。",
    solution: "將兩式相加得 $(37x + 23x) = 81 + 39 \\implies 60x = 120 \\implies x = 2$，即 $a = 2$。<br>代入第一式：$37(2) + 2y = 81 \\implies 74 + 2y = 81 \\implies 2y = 7$，即 $2b = 7$。<br>故 $a + 2b = 2 + 7 = 9$，選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q05",
    year: "114",
    number: 5,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：三角形內角和與外角定理",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（二），$\\triangle ABC$ 中，$D$ 點在 $\\overline{BC}$ 上。若圖中標示的角度分別為 $\\angle BAD = p^\\circ$、$\\angle CAD = 30^\\circ$、$\\angle B = q^\\circ$、$\\angle ADC = r^\\circ$、$\\angle C = 70^\\circ$，則 $p + q + r$ 之值為何？",
    svg: `<svg viewBox="0 0 240 190" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="120,20 40,155 200,155" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="120" y1="20" x2="102" y2="155" stroke="#1e293b" stroke-width="1.4"/>
      <text x="116" y="14" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="27" y="162" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="97" y="170" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="204" y="162" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="99" y="54" font-size="10.5" font-style="italic">p°</text>
      <text x="117" y="54" font-size="10.5">30°</text>
      <text x="56" y="148" font-size="10.5" font-style="italic">q°</text>
      <text x="108" y="147" font-size="10.5" font-style="italic">r°</text>
      <text x="163" y="148" font-size="10.5">70°</text>
      <text x="100" y="184" font-size="11" fill="#475569">圖（二）</text>
    </svg>`,
    options: { A: "$140$", B: "$150$", C: "$160$", D: "$170$" },
    answer: "C",
    trapHint: "利用外角定理 $\\angle ADC = \\angle B + \\angle BAD$（即 $r = p + q$），不需個別求出 $p$ 與 $q$。",
    solution: "在 $\\triangle ADC$ 中，$r = 180 - 30 - 70 = 80$。<br>由 $\\triangle ABD$ 外角定理知 $p + q = r = 80$。<br>故 $p + q + r = 80 + 80 = 160$，選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q06",
    year: "114",
    number: 6,
    unitId: "grade7-coordinates",
    unitName: "七下：直角坐標平面與平移",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "在坐標平面上，有一點從 $(-1, 2)$ 出發，向右下方移動後到達 $(x, y)$，則 $(x, y)$ 可能為下列哪一點？",
    svg: "",
    options: { A: "$(4, 1)$", B: "$(4, 5)$", C: "$(-3, 1)$", D: "$(-3, 5)$" },
    answer: "A",
    trapHint: "向右移動代表 $x$ 坐標變大（$x > -1$）；向下移動代表 $y$ 坐標變小（$y < 2$）。",
    solution: "從 $(-1, 2)$ 向右下方移動，則新坐標 $(x, y)$ 必滿足 $x > -1$ 且 $y < 2$。四個選項中僅 $(4, 1)$ 同時符合 $4 > -1$ 與 $1 < 2$，故選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q07",
    year: "114",
    number: 7,
    unitId: "grade7-integers",
    unitName: "七上：正負數與整數加減",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "某帳戶原有資金若干元，連續進行三次變動：先減少 $109$ 元，再增加 $112$ 元，最後再增加 $204$ 元。請問三次變動後，帳戶內的資金總共變化了多少元？",
    svg: "",
    options: { A: "增加 $207$ 元", B: "減少 $207$ 元", C: "增加 $425$ 元", D: "減少 $425$ 元" },
    answer: "A",
    trapHint: "減少記為負數、增加記為正數，列式 $-109 + 112 + 204$ 並注意正負號。",
    solution: "總變化量為 $-109 + 112 + 204 = 3 + 204 = +207$，即增加 $207$ 元，故選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q08",
    year: "114",
    number: 8,
    unitId: "grade8-roots",
    unitName: "八上：根式的四則運算",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "計算 $(2\\sqrt{3} + \\sqrt{6}) \\times \\sqrt{2}$ 的結果為何？",
    svg: "",
    options: {
      A: "$2\\sqrt{5} + 2\\sqrt{2}$",
      B: "$2\\sqrt{6} + 3\\sqrt{2}$",
      C: "$2\\sqrt{6} + 2\\sqrt{3}$",
      D: "$4\\sqrt{3} + \\sqrt{6}$"
    },
    answer: "C",
    trapHint: "利用分配律展開後，記得將 $\\sqrt{12}$ 化簡為最簡根式 $2\\sqrt{3}$。",
    solution: "$(2\\sqrt{3} + \\sqrt{6}) \\times \\sqrt{2} = 2\\sqrt{6} + \\sqrt{12} = 2\\sqrt{6} + 2\\sqrt{3}$，故選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q09",
    year: "114",
    number: 9,
    unitId: "grade8-sequences",
    unitName: "八下：規律與數列應用",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "某活動連續 $39$ 天發放獎勵金，第 $1$ 天發放 $200$ 元，第 $2$ 天發放 $150$ 元，第 $3$ 天發放 $200$ 元，第 $4$ 天發放 $150$ 元，……依此規律交替發放直到第 $39$ 天。請問這 $39$ 天總共發放了多少元？",
    svg: "",
    options: { A: "$6850$", B: "$6800$", C: "$6650$", D: "$7000$" },
    answer: "A",
    trapHint: "每 $2$ 天（$200+150=350$ 元）為一組，$39$ 天共有 $19$ 組，還多出第 $39$ 天的 $200$ 元。",
    solution: "以 $(200 + 150)$ 為一組，共可分為 $19$ 組並多出最後一天 $200$ 元。<br>總金額 $= (200 + 150) \\times 19 + 200 = 350 \\times 19 + 200 = 6650 + 200 = 6850$ 元，故選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q10",
    year: "114",
    number: 10,
    unitId: "grade8-poly",
    unitName: "八上：乘法公式（平方差）",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "下列哪一個算式之值與其他三者「不相等」？",
    svg: "",
    options: {
      A: "$(106^2 - 4^2) \\times (108^2 - 2^2)$",
      B: "$(107^2 - 3^2) \\times (107^2 - 1^2)$",
      C: "$(108^2 - 2^2) \\times (106^2 - 2^2)$",
      D: "$(109^2 - 1^2) \\times (105^2 - 1^2)$"
    },
    answer: "A",
    trapHint: "利用平方差公式 $A^2 - B^2 = (A + B)(A - B)$ 將四個選項各自因式分解後再比較，不要硬算。",
    solution: "利用 $A^2 - B^2 = (A+B)(A-B)$：<br>(A) $(106^2 - 4^2)(108^2 - 2^2) = 110 \\times 102 \\times 110 \\times 106$<br>(B) $(107^2 - 3^2)(107^2 - 1^2) = 110 \\times 104 \\times 108 \\times 106$<br>(C) $(108^2 - 2^2)(106^2 - 2^2) = 110 \\times 106 \\times 108 \\times 104$<br>(D) $(109^2 - 1^2)(105^2 - 1^2) = 110 \\times 108 \\times 106 \\times 104$<br>(B)、(C)、(D) 皆相等，唯有 (A) 不同，故選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q11",
    year: "114",
    number: 11,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率與樹狀圖",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "阿嘉手中有點數為 $2$、$4$、$5$ 的三張牌，小楊手中有點數為 $1$、$3$、$4$ 的三張牌。若兩人同時各從自己手中隨機抽出一張牌比較點數大小，每張牌被抽出的機會相等，則阿嘉抽出的點數「大於」小楊抽出的點數的機率為何？",
    svg: "",
    options: { A: "$\\frac{5}{9}$", B: "$\\frac{2}{3}$", C: "$\\frac{7}{9}$", D: "$\\frac{1}{3}$" },
    answer: "B",
    trapHint: "可用樹狀圖或 $3 \\times 3$ 表格列出所有 $9$ 種組合，注意「大於」不包含平手 $(4, 4)$。",
    solution: "所有可能結果共 $3 \\times 3 = 9$ 種。<br>阿嘉點數大於小楊的組合有：$(2, 1)$、$(4, 1)$、$(4, 3)$、$(5, 1)$、$(5, 3)$、$(5, 4)$，共 $6$ 種。<br>所求機率為 $\\frac{6}{9} = \\frac{2}{3}$，故選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q12",
    year: "114",
    number: 12,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形（三角錐展開圖）",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（三）有甲、乙、丙三種三角形紙片，其邊長如圖中所標示。阿林想用 $1$ 張甲當底面、$3$ 張乙當側面摺成一個三角錐；小博想用 $1$ 張甲當底面、$3$ 張丙當側面摺成一個三角錐（相鄰兩側面沿邊長黏合時邊長須完全相等）。關於兩人是否能成功摺出三角錐，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 360 115" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 甲: 3,3,3 -->
      <polygon points="55,20 20,80 90,80" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="51" y="62" font-size="12" font-weight="bold">甲</text>
      <text x="27" y="48" font-size="11">3</text>
      <text x="77" y="48" font-size="11">3</text>
      <text x="52" y="94" font-size="11">3</text>
      <!-- 乙: 3,3,2 -->
      <polygon points="180,25 140,80 215,80" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="174" y="65" font-size="12" font-weight="bold">乙</text>
      <text x="148" y="50" font-size="11">3</text>
      <text x="202" y="50" font-size="11">2</text>
      <text x="174" y="94" font-size="11">3</text>
      <!-- 丙: 4,4,3 -->
      <polygon points="295,18 255,80 335,80" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="291" y="62" font-size="12" font-weight="bold">丙</text>
      <text x="264" y="46" font-size="11">4</text>
      <text x="320" y="46" font-size="11">3</text>
      <text x="292" y="94" font-size="11">4</text>
      <text x="160" y="109" font-size="11" fill="#475569">圖（三）</text>
    </svg>`,
    options: {
      A: "阿林、小博皆可以",
      B: "阿林、小博皆不可以",
      C: "阿林可以，小博不可以",
      D: "阿林不可以，小博可以"
    },
    answer: "D",
    trapHint: "每個側面都要有一條邊長為 $3$ 與底面「甲」相接，剩下兩條側稜共 $3$ 組（$6$ 條邊）必須能兩兩配對相等。",
    solution: "底面甲三邊長皆為 $3$。<br>阿林：乙的邊長為 $3, 3, 2$，其中一邊 $3$ 接底面後，剩餘側邊組合為 $(3,2)$、$(3,2)$、$(3,2)$，共有三個 $3$ 與三個 $2$，無法兩兩相等配對（奇數個），故不可以。<br>小博：丙的邊長為 $4, 4, 3$，以邊長 $3$ 接底面後，剩餘側邊組合為 $(4,4)$、$(4,4)$、$(4,4)$，皆為 $4$ 可完美兩兩配對，故可以。選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q13",
    year: "114",
    number: 13,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式的解",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "下列是甲、乙兩個一元二次方程式：<br>甲：$(x - 4)^2 = 9$<br>乙：$(x + 9)^2 = -4$<br>關於甲、乙兩方程式實數解的個數，下列敘述何者正確？",
    svg: "",
    options: {
      A: "甲有兩相異解，乙無解",
      B: "甲有一重根，乙無解",
      C: "甲有兩相異解，乙有兩相異解",
      D: "甲有一重根，乙有一重根"
    },
    answer: "A",
    trapHint: "實數的平方必大於或等於 $0$，因此平方等於負數時無實數解。",
    solution: "甲：$(x - 4)^2 = 9 \\implies x - 4 = \\pm 3 \\implies x = 7$ 或 $1$，有兩相異解。<br>乙：$(x + 9)^2 = -4 < 0$，因任何實數的平方皆 $\\ge 0$，故無實數解。選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q14",
    year: "114",
    number: 14,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "某商店販售 A、B 兩種商品，原價分別為每件 $120$ 元與 $100$ 元。今天 A 商品共賣出 $50$ 件，B 商品共賣出 $40$ 件，但因部分商品採用優惠價（原價 $90$ 元改賣 $70$ 元的加價購組合方案），結算總收入為 $8700$ 元，比全部按原價計算少了 $1300$ 元。請問優惠價商品的總收入為多少元？",
    svg: "",
    options: { A: "$4200$", B: "$4410$", C: "$4550$", D: "$4680$" },
    answer: "C",
    trapHint: "先用原價總和與實際總收入的差額 $1300$ 元，除以每組優惠省下的 $90 - 70 = 20$ 元，求出優惠組數。",
    solution: "原價總額為 $120 \\times 50 + 100 \\times 40 = 6000 + 4000 = 10000$ 元。<br>少賺的金額為 $10000 - 8700 = 1300$ 元。<br>每組優惠少賺 $90 - 70 = 20$ 元，故優惠組數為 $1300 \\div 20 = 65$ 組。<br>優惠價總收入為 $65 \\times 70 = 4550$ 元，故選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q15",
    year: "114",
    number: 15,
    unitId: "grade7-integers",
    unitName: "七上：數線與絕對值",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "如圖（四），數線上由左至右有 $A(a)$、$B(b)$、$C(c)$、$D(d)$、$E(e)$ 五點，且相鄰兩點間的距離皆相等。若 $|a| + |b| = |e|$，則此數線的原點會落在哪一線段上？",
    svg: `<svg viewBox="0 0 300 75" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="35" x2="280" y2="35" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="20,35 27,31 27,39" fill="#1e293b"/>
      <polygon points="280,35 273,31 273,39" fill="#1e293b"/>
      <circle cx="55" cy="35" r="3" fill="#1e293b"/><text x="51" y="22" font-size="11" font-weight="bold">A</text><text x="52" y="52" font-size="11" font-style="italic">a</text>
      <circle cx="102" cy="35" r="3" fill="#1e293b"/><text x="98" y="22" font-size="11" font-weight="bold">B</text><text x="99" y="52" font-size="11" font-style="italic">b</text>
      <circle cx="149" cy="35" r="3" fill="#1e293b"/><text x="145" y="22" font-size="11" font-weight="bold">C</text><text x="146" y="52" font-size="11" font-style="italic">c</text>
      <circle cx="196" cy="35" r="3" fill="#1e293b"/><text x="192" y="22" font-size="11" font-weight="bold">D</text><text x="193" y="52" font-size="11" font-style="italic">d</text>
      <circle cx="243" cy="35" r="3" fill="#1e293b"/><text x="239" y="22" font-size="11" font-weight="bold">E</text><text x="240" y="52" font-size="11" font-style="italic">e</text>
      <text x="130" y="69" font-size="11" fill="#475569">圖（四）</text>
    </svg>`,
    options: { A: "$\\overline{AB}$", B: "$\\overline{BC}$", C: "$\\overline{CD}$", D: "$\\overline{DE}$" },
    answer: "B",
    trapHint: "設相鄰兩點距離為 $1$，先假設 $C$ 為原點試算 $|a|+|b|$ 與 $|e|$ 的大小，即可判斷原點應向左或向右移動。",
    solution: "設相鄰兩點距離為 $1$。若以 $C$ 為原點，則 $|a|=2, |b|=1, |e|=2$，此時 $|a|+|b| = 3 > |e| = 2$，故原點需往左移。<br>設原點在 $C$ 左側距離 $x$ 處（$0 < x < 1$，即在 $\\overline{BC}$ 上），則 $|a| = 2 - x$，$|b| = 1 - x$，$|e| = 2 + x$。<br>由 $(2 - x) + (1 - x) = 2 + x \\implies 3 - 2x = 2 + x \\implies x = \\frac{1}{3}$，故原點在 $\\overline{BC}$ 上，選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q16",
    year: "114",
    number: 16,
    unitId: "grade9-similarity",
    unitName: "九上：平行線截比例線段",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（五），$\\triangle ABC$ 中，$D$ 為 $\\overline{AB}$ 中點，$E$ 點在 $\\overline{AB}$ 上，$F$ 點在 $\\overline{AC}$ 上，且 $\\overline{EF} \\parallel \\overline{BC}$。若 $\\overline{AF} : \\overline{FC} = 7 : 3$，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 230 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- C(105,20), A(35,145), B(195,145) -->
      <polygon points="105,20 35,145 195,145" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- F on AC at 7/10 from A: (35+70*0.7, 145-125*0.7) = (84, 57.5) -->
      <!-- E on AB at 7/10 from A: (35+160*0.7, 145) = (147, 145) -->
      <!-- D midpoint of AB: (115, 145) -->
      <line x1="84" y1="57.5" x2="147" y2="145" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="84" y1="57.5" x2="115" y2="145" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="105" y1="20" x2="147" y2="145" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>
      <circle cx="115" cy="145" r="2.2" fill="#1e293b"/>
      <text x="103" y="14" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="22" y="152" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="199" y="152" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="72" y="55" font-size="11" font-weight="bold" font-style="italic">F</text>
      <text x="112" y="160" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="145" y="160" font-size="11" font-weight="bold" font-style="italic">E</text>
      <text x="95" y="178" font-size="11" fill="#475569">圖（五）</text>
    </svg>`,
    options: {
      A: "$\\overline{DE} > \\overline{EB}$，且 $\\overline{DF} \\parallel \\overline{EC}$",
      B: "$\\overline{DE} > \\overline{EB}$，且 $\\overline{DF}$ 不平行 $\\overline{EC}$",
      C: "$\\overline{DE} < \\overline{EB}$，且 $\\overline{DF} \\parallel \\overline{EC}$",
      D: "$\\overline{DE} < \\overline{EB}$，且 $\\overline{DF}$ 不平行 $\\overline{EC}$"
    },
    answer: "D",
    trapHint: "設 $\\overline{AB} = 10$ 可快速算出各段長度：$AD = 5, AE = 7, DE = 2, EB = 3$；又 $F$ 非 $\\overline{AC}$ 中點，故 $\\overline{DF}$ 不平行 $\\overline{EC}$。",
    solution: "因 $\\overline{EF} \\parallel \\overline{BC}$，故 $\\overline{AE} : \\overline{EB} = \\overline{AF} : \\overline{FC} = 7 : 3$。<br>設 $\\overline{AB} = 10$，則 $\\overline{AE} = 7$、$\\overline{EB} = 3$。因 $D$ 為 $\\overline{AB}$ 中點，$\\overline{AD} = 5$，故 $\\overline{DE} = 7 - 5 = 2 < \\overline{EB}(=3)$。<br>又因 $\\overline{AD} : \\overline{DE} = 5 : 2 \\ne \\overline{AF} : \\overline{FC} = 7 : 3$，故 $\\overline{DF}$ 不平行 $\\overline{EC}$。選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q17",
    year: "114",
    number: 17,
    unitId: "grade8-pythagorean",
    unitName: "八上：畢氏定理與特殊直角三角形",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "圖（六）為某螺絲的螺紋剖面示意圖，其中底部的正三角形高為 $H$，螺牙頂部與底部分別被削去高度 $\\frac{H}{8}$ 與 $\\frac{H}{4}$，兩側斜邊夾角皆為 $60^\\circ$。定義「螺紋深度」為螺牙頂端到底端的垂直高度，「螺紋間距」為相鄰兩螺牙對應位置的水平距離，則螺紋深度與螺紋間距的比值為何？",
    svg: `<svg viewBox="0 0 280 185" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Background grey metal -->
      <rect x="20" y="15" width="240" height="145" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>
      <!-- Tooth profile -->
      <polygon points="35,45 55,45 85,105 125,35 140,35 180,105 210,45 245,45 245,140 35,140" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Dashed triangle top -->
      <line x1="125" y1="35" x2="132.5" y2="22" stroke="#475569" stroke-dasharray="3,2"/>
      <line x1="140" y1="35" x2="132.5" y2="22" stroke="#475569" stroke-dasharray="3,2"/>
      <line x1="85" y1="105" x2="68" y2="135" stroke="#475569" stroke-dasharray="3,2"/>
      <line x1="180" y1="105" x2="197" y2="135" stroke="#475569" stroke-dasharray="3,2"/>
      <line x1="68" y1="135" x2="197" y2="135" stroke="#475569" stroke-dasharray="3,2"/>
      <!-- Height H -->
      <line x1="132.5" y1="22" x2="132.5" y2="135" stroke="#dc2626" stroke-width="1.2"/>
      <text x="136" y="80" font-size="11" fill="#dc2626" font-weight="bold">H</text>
      <text x="122" y="55" font-size="10" font-weight="bold">60°</text>
      <!-- Labels -->
      <line x1="140" y1="22" x2="235" y2="22" stroke="#475569" stroke-dasharray="2,2"/>
      <line x1="145" y1="35" x2="210" y2="35" stroke="#475569" stroke-dasharray="2,2"/>
      <line x1="185" y1="105" x2="210" y2="105" stroke="#475569" stroke-dasharray="2,2"/>
      <line x1="200" y1="135" x2="235" y2="135" stroke="#475569" stroke-dasharray="2,2"/>
      <text x="200" y="31" font-size="9.5" font-weight="bold">H/8</text>
      <text x="195" y="75" font-size="9.5">螺紋深度</text>
      <text x="195" y="123" font-size="9.5" font-weight="bold">H/4</text>
      <text x="236" y="82" font-size="11" font-weight="bold">H</text>
      <!-- Pitch -->
      <line x1="68" y1="146" x2="197" y2="146" stroke="#1e293b" stroke-width="1.2"/>
      <text x="110" y="156" font-size="10">螺紋間距</text>
      <text x="115" y="177" font-size="11" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "$\\frac{5\\sqrt{3}}{8}$",
      B: "$\\frac{5\\sqrt{3}}{12}$",
      C: "$\\frac{3\\sqrt{3}}{16}$",
      D: "$\\frac{5\\sqrt{3}}{16}$"
    },
    answer: "D",
    trapHint: "高為 $H$ 的正三角形，其邊長（即螺紋間距）為 $\\frac{2H}{\\sqrt{3}} = \\frac{2\\sqrt{3}H}{3}$；螺紋深度則是 $H - \\frac{H}{8} - \\frac{H}{4}$。",
    solution: "螺紋深度 $= H - \\frac{H}{8} - \\frac{H}{4} = \\frac{5}{8}H$。<br>底部正三角形的高為 $H$，由 $30^\\circ-60^\\circ-90^\\circ$ 三角形邊長比知半邊長為 $\\frac{H}{\\sqrt{3}}$，故螺紋間距（邊長）$= \\frac{2H}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}H$。<br>所求比值 $= \\frac{\\frac{5}{8}H}{\\frac{2\\sqrt{3}}{3}H} = \\frac{5}{8} \\times \\frac{3}{2\\sqrt{3}} = \\frac{5\\sqrt{3}}{16}$，故選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q18",
    year: "114",
    number: 18,
    unitId: "grade7-integers",
    unitName: "七上：最大公因數與最小公倍數",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "已知兩正整數 $a$、$b$ 的最大公因數為 $11$，最小公倍數為 $88$。若再加入一個正整數 $c$，使得 $a$、$b$、$c$ 三數的最大公因數仍為 $11$，且最小公倍數仍為 $88$，則 $c$ 須滿足下列何種條件？",
    svg: "",
    options: {
      A: "$c$ 是 $11$ 的因數，且是 $88$ 的倍數",
      B: "$c$ 是 $11$ 的倍數，且是 $88$ 的因數",
      C: "$c$ 是 $11$ 的倍數，但不一定是 $88$ 的因數",
      D: "$c$ 是 $88$ 的因數，但不一定是 $11$ 的倍數"
    },
    answer: "B",
    trapHint: "三數最大公因數不變 $\\implies 11$ 必須也能整除 $c$（$c$ 是 $11$ 的倍數）；三數最小公倍數不變 $\\implies c$ 必須也能整除 $88$（$c$ 是 $88$ 的因數）。",
    solution: "若 $\\gcd(a, b, c) = 11$，則 $11$ 必為 $c$ 的因數，即 $c$ 是 $11$ 的倍數；<br>若 $\\text{lcm}(a, b, c) = 88$，則 $c$ 必能整除 $88$，即 $c$ 是 $88$ 的因數。<br>故選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q19",
    year: "114",
    number: 19,
    unitId: "grade7-equations",
    unitName: "七下：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "某店推出組合餐：主餐每份 $320$ 元，若點主餐可用 $35$ 元加購小盒點心（原價每盒 $90$ 元）。小美與朋友共點了 $16$ 份主餐，並加購 $16$ 盒點心，結帳後發現總花費未滿 $6000$ 元，於是決定用剩餘的預算單買原價點心。若總花費不超過 $6000$ 元，請問她最多可以將幾盒點心從「加購」改成「單買」？或再多買幾盒？",
    svg: "",
    options: { A: "$3$ 盒", B: "$4$ 盒", C: "$5$ 盒", D: "$6$ 盒" },
    answer: "C",
    trapHint: "先算出 $16$ 份主餐加購點心的總金額 $(320+35) \\times 16 = 5680$ 元，再用剩餘金額 $320$ 元除以單買與加購的價差 $90 - 35 = 55$ 元。",
    solution: "每份主餐加購小盒點心共 $320 + 35 = 355$ 元，$16$ 份共 $355 \\times 16 = 5680$ 元。<br>距離 $6000$ 元還剩 $6000 - 5680 = 320$ 元。<br>每改為單買一盒差價為 $90 - 35 = 55$ 元，$320 \\div 55 = 5 \\cdots 45$，故最多為 $5$ 盒，選 <strong>(C)</strong>。"
  },
  {
    id: "114-Q20",
    year: "114",
    number: 20,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：三角形大邊對大角與摺疊",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（七），五邊形 $ABCDE$ 中，$F$ 點在 $\\overline{CD}$ 上。若分別以 $\\overline{BF}$、$\\overline{DF}$?（圖中虛線 $\\overline{BF}$、$\\overline{EF}$）為摺線，將 $C$、$D$ 兩點向內摺使 $C$、$D$ 重合於內部一點 $P$，且 $\\overline{BC}$ 與 $\\overline{ED}$ 對應到 $\\overline{BP}$、$\\overline{EP}$，如圖（八）所示。已知 $\\overline{BE} > \\overline{FE} > \\overline{BF}$，則圖（八）中標示的角大小關係何者正確？",
    svg: `<svg viewBox="0 0 360 145" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖(七) -->
      <polygon points="80,15 20,55 45,115 115,115 140,55" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="20" y1="55" x2="140" y2="55" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="20" y1="55" x2="80" y2="115" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="140" y1="55" x2="80" y2="115" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="77" y="12" font-size="10" font-weight="bold" font-style="italic">A</text>
      <text x="8" y="58" font-size="10" font-weight="bold" font-style="italic">B</text>
      <text x="38" y="126" font-size="10" font-weight="bold" font-style="italic">C</text>
      <text x="77" y="126" font-size="10" font-weight="bold" font-style="italic">F</text>
      <text x="115" y="126" font-size="10" font-weight="bold" font-style="italic">D</text>
      <text x="143" y="58" font-size="10" font-weight="bold" font-style="italic">E</text>
      <text x="60" y="140" font-size="11" fill="#475569">圖（七）</text>
      <!-- Arrow -->
      <line x1="162" y1="68" x2="184" y2="68" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="189,68 182,64 182,72" fill="#1e293b"/>
      <!-- 圖(八) -->
      <polygon points="270,15 210,55 235,115 305,115 330,55" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>
      <polygon points="210,55 330,55 270,115" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="210" y1="55" x2="270" y2="85" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="330" y1="55" x2="270" y2="85" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="270" y1="115" x2="270" y2="85" stroke="#1e293b" stroke-width="1.4"/>
      <text x="267" y="12" font-size="10" font-weight="bold" font-style="italic">A</text>
      <text x="198" y="58" font-size="10" font-weight="bold" font-style="italic">B</text>
      <text x="266" y="79" font-size="10" font-weight="bold" font-style="italic">P</text>
      <text x="266" y="126" font-size="10" font-weight="bold" font-style="italic">F</text>
      <text x="333" y="58" font-size="10" font-weight="bold" font-style="italic">E</text>
      <text x="228" y="65" font-size="9">1</text><text x="307" y="65" font-size="9">6</text>
      <text x="234" y="88" font-size="9">2</text><text x="299" y="88" font-size="9">5</text>
      <text x="259" y="106" font-size="9">3</text><text x="275" y="106" font-size="9">4</text>
      <text x="250" y="140" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: {
      A: "$\\angle 3 + \\angle 4 > \\angle 1 + \\angle 2 > \\angle 5 + \\angle 6$",
      B: "$\\angle 3 + \\angle 4 > \\angle 5 + \\angle 6 > \\angle 1 + \\angle 2$",
      C: "$\\angle 1 + \\angle 2 > \\angle 3 + \\angle 4 > \\angle 5 + \\angle 6$",
      D: "$\\angle 1 + \\angle 2 > \\angle 5 + \\angle 6 > \\angle 3 + \\angle 4$"
    },
    answer: "A",
    trapHint: "在 $\\triangle BFE$ 中，三個內角分別為 $(\\angle 1 + \\angle 2)$、$(\\angle 3 + \\angle 4)$、$(\\angle 5 + \\angle 6)$，直接利用「大邊對大角」即可。",
    solution: "在 $\\triangle BFE$ 中，已知 $\\overline{BE} > \\overline{FE} > \\overline{BF}$。<br>由大邊對大角可知：$\\angle BFE > \\angle FBE > \\angle FEB$，<br>即 $\\angle 3 + \\angle 4 > \\angle 1 + \\angle 2 > \\angle 5 + \\angle 6$（且由平角摺疊可知 $\\angle 3 + \\angle 4 = 90^\\circ$），故選 <strong>(A)</strong>。"
  },
  {
    id: "114-Q21",
    year: "114",
    number: 21,
    unitId: "grade9-quadfunc",
    unitName: "九下：二次函數圖形的平移",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "坐標平面上，有一個開口向下的二次函數圖形（黑線），頂點為 $(-7, 12)$。若先將此拋物線「向上」平移再「向右」平移，依序經過藍線位置後到達紅線位置，已知紅線的頂點為 $(3, 12)$，則下列哪一個選項可能為上述平移過程的正確描述？",
    svg: `<svg viewBox="0 0 260 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes -->
      <line x1="20" y1="125" x2="245" y2="125" stroke="#475569" stroke-width="1.2"/>
      <line x1="145" y1="15" x2="145" y2="170" stroke="#475569" stroke-width="1.2"/>
      <!-- Black parabola: vertex (95, 50) -->
      <path d="M 45 160 Q 95 -60 145 160" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="95" cy="50" r="3" fill="#1e293b"/>
      <text x="72" y="38" font-size="10" font-weight="bold">(-7, 12)</text>
      <!-- Blue parabola: shifted up (vertex at (95, 25))? No, shifted right & up -->
      <path d="M 95 160 Q 145 -80 195 160" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <circle cx="145" cy="40" r="2.8" fill="#0284c7"/>
      <!-- Red parabola: vertex (185, 50) -->
      <path d="M 135 160 Q 185 -60 235 160" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <circle cx="185" cy="50" r="3" fill="#dc2626"/>
      <text x="172" y="38" font-size="10" font-weight="bold">(3, 12)</text>
      <text x="115" y="179" font-size="11" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "先向左平移，再向下平移",
      B: "先向右平移，再向上平移",
      C: "先向下平移，再向右平移",
      D: "先向上平移 $h$ 單位，再向右平移 $10$ 單位後向下平移 $h$ 單位"
    },
    answer: "D",
    trapHint: "黑線頂點 $(-7, 12)$ 與紅線頂點 $(3, 12)$ 的 $y$ 坐標相同，代表垂直方向先上後下抵消，水平向右平移 $3 - (-7) = 10$ 單位。",
    solution: "黑線頂點 $(-7, 12)$ 與紅線頂點 $(3, 12)$ 高度相同，而藍線頂點高於 $12$，故平移過程為先向上平移、再向右平移 $10$ 單位、最後向下平移回到高度 $12$，故選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q22",
    year: "114",
    number: 22,
    unitId: "grade8-centers",
    unitName: "九上：三角形重心與面積比",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十），$\\triangle ABC$ 中，$G$ 為 $\\overline{AC}$ 上一點，$D$ 點在 $\\triangle ABC$ 外部，連接 $\\overline{AD}$、$\\overline{BD}$、$\\overline{BG}$，其中 $\\overline{AD}$ 與 $\\overline{BG}$ 交於 $E$ 點?（如圖所示）。若 $\\triangle ADE$ 面積為 $\\frac{9}{2}a$、$\\triangle AEG$ 面積為 $3a$、$\\triangle BEG$ 面積為 $4a$，且 $\\overline{AG}:\\overline{GC}$ 對應之總面積比為 $1:2$?（或 $G$ 使得 $\\triangle ABC$ 面積為 $3 \\times 7a = 21a$），則 $\\triangle ADG$ 面積與 $\\triangle ABC$ 面積的比值為何？",
    svg: `<svg viewBox="0 0 240 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- A(145,20), B(55,140), C(195,140), D(35,55) -->
      <polygon points="145,20 55,140 195,140" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="145,20 35,55 55,140" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="35" y1="55" x2="170" y2="80" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="55" y1="140" x2="170" y2="80" stroke="#1e293b" stroke-width="1.3"/>
      <text x="145" y="14" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="42" y="146" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="199" y="146" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="21" y="58" font-size="11" font-weight="bold" font-style="italic">D</text>
      <text x="104" y="88" font-size="11" font-weight="bold" font-style="italic">E</text>
      <text x="174" y="82" font-size="11" font-weight="bold" font-style="italic">G</text>
      <text x="90" y="55" font-size="10" fill="#dc2626">9/2 a</text>
      <text x="115" y="70" font-size="10" fill="#dc2626">3a</text>
      <text x="95" y="114" font-size="10" fill="#dc2626">4a</text>
      <text x="100" y="166" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$\\frac{5}{12}$", B: "$\\frac{5}{14}$", C: "$\\frac{3}{14}$", D: "$\\frac{1}{3}$" },
    answer: "B",
    trapHint: "先將 $\\triangle ADG$ 面積表為 $\\frac{9}{2}a + 3a = \\frac{15}{2}a$，而 $\\triangle ABG$ 面積為 $3a + 4a = 7a$，再由題意求 $\\triangle ABC = 3 \\times 7a = 21a$。",
    solution: "$\\triangle ADG$ 面積 $= \\frac{9}{2}a + 3a = \\frac{15}{2}a$。<br>又 $\\triangle ABG$ 面積 $= 3a + 4a = 7a$，且 $\\triangle ABC$ 面積 $= 3 \\times \\triangle ABG = 21a$。<br>故比值為 $\\frac{\\frac{15}{2}a}{21a} = \\frac{15}{42} = \\frac{5}{14}$，選 <strong>(B)</strong>。"
  },
  {
    id: "114-Q23",
    year: "114",
    number: 23,
    unitId: "grade9-circles",
    unitName: "九上：圓周角與弧度計算",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（十一），圓上有 $A$、$B$、$C$、$B'$ 四點，將 $\\widehat{AB}$ 沿著直線摺疊或對應得 $\\widehat{AB'} = \\widehat{AB}$，其中 $\\widehat{BC} = 54^\\circ$、$\\widehat{AC} = 62^\\circ$（不含 $B$ 點），$C'$ 為圓內一點且滿足 $\\angle C'AB' = \\angle CAB$、$\\angle AC'B' = 116^\\circ$?（對稱點）。求 $\\angle BAC'$ 的度數為何？",
    svg: `<svg viewBox="0 0 220 205" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="95" r="75" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- A(45, 132), B(120, 21), C(55, 44), B'(175, 132) -->
      <line x1="45" y1="132" x2="120" y2="21" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="45" y1="132" x2="175" y2="132" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="45" y1="132" x2="55" y2="44" stroke="#475569" stroke-width="1.2"/>
      <line x1="120" y1="21" x2="55" y2="44" stroke="#475569" stroke-width="1.2"/>
      <line x1="45" y1="132" x2="112" y2="95" stroke="#dc2626" stroke-width="1.4"/>
      <line x1="175" y1="132" x2="112" y2="95" stroke="#475569" stroke-width="1.2"/>
      <text x="33" y="140" font-size="11" font-weight="bold" font-style="italic">A</text>
      <text x="118" y="15" font-size="11" font-weight="bold" font-style="italic">B</text>
      <text x="42" y="42" font-size="11" font-weight="bold" font-style="italic">C</text>
      <text x="179" y="140" font-size="11" font-weight="bold" font-style="italic">B'</text>
      <text x="113" y="88" font-size="11" font-weight="bold" font-style="italic">C'</text>
      <text x="85" y="194" font-size="11" fill="#475569">圖（十一）</text>
    </svg>`,
    options: { A: "$27^\\circ$", B: "$31^\\circ$", C: "$35^\\circ$", D: "$37^\\circ$" },
    answer: "D",
    trapHint: "先算出 $\\widehat{BB'} = 360^\\circ - 2 \\times 116^\\circ = 128^\\circ$，再利用圓周角等於所對弧度的一半求 $\\angle BAB'$ 與 $\\angle CAB$。",
    solution: "$\\widehat{AB} = \\widehat{AB'} = 54^\\circ + 62^\\circ = 116^\\circ$。<br>$\\widehat{BB'} = 360^\\circ - 116^\\circ \\times 2 = 128^\\circ$，故圓周角 $\\angle BAB' = \\frac{1}{2} \\times 128^\\circ = 64^\\circ$。<br>又 $\\angle C'AB' = \\angle CAB = \\frac{1}{2}\\widehat{BC} = \\frac{1}{2} \\times 54^\\circ = 27^\\circ$。<br>因此 $\\angle BAC' = \\angle BAB' - \\angle C'AB' = 64^\\circ - 27^\\circ = 37^\\circ$，選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q24",
    year: "114",
    number: 24,
    unitId: "grade7-ratios",
    unitName: "七下：比與比值大小比較",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "某腳踏車的齒輪比定義為「前齒盤齒數：後飛輪齒數」的比值。已知原本前齒盤有 $33$ 齒、後飛輪有 $21$ 齒（原齒輪比為 $\\frac{33}{21}$），若更換成下列哪一種齒輪組合，可獲得「最大」的齒輪比？",
    svg: "",
    options: {
      A: "前 $33$ 齒、後 $18$ 齒",
      B: "前 $24$ 齒、後 $18$ 齒",
      C: "前 $22$ 齒、後 $21$ 齒",
      D: "前 $44$ 齒、後 $21$ 齒"
    },
    answer: "D",
    trapHint: "同分母先比較（A > B，D > C），再將較大的兩者 (A) $\\frac{33}{18}$ 與 (D) $\\frac{44}{21}$ 通分比較大小。",
    solution: "各選項齒輪比分別為：(A) $\\frac{33}{18}$、(B) $\\frac{24}{18}$、(C) $\\frac{22}{21}$、(D) $\\frac{44}{21}$。<br>顯然 (A) > (B)、(D) > (C)。比較 (A) 與 (D)：<br>$\\frac{33}{18} = \\frac{231}{126}$，$\\frac{44}{21} = \\frac{264}{126}$，故 $\\frac{44}{21}$ 最大，選 <strong>(D)</strong>。"
  },
  {
    id: "114-Q25",
    year: "114",
    number: 25,
    unitId: "grade7-ratios",
    unitName: "七下：相等的比",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "承第 24 題，若想維持與原齒輪比 $\\frac{33}{21}$ 相等的齒輪比，則下列哪一組齒輪比數列中的每一項皆與 $\\frac{33}{21}$ 相等？",
    svg: "",
    options: {
      A: "$\\frac{11}{6}, \\frac{33}{18}, \\frac{44}{24}$",
      B: "$\\frac{11}{7}, \\frac{22}{14}, \\frac{33}{21}, \\frac{44}{28}$",
      C: "$\\frac{11}{8}, \\frac{22}{16}, \\frac{33}{24}$",
      D: "$\\frac{11}{9}, \\frac{22}{18}$"
    },
    answer: "B",
    trapHint: "先將 $\\frac{33}{21}$ 約分為最簡分數 $\\frac{11}{7}$，再檢查哪一組皆為 $\\frac{11}{7}$ 的擴分。",
    solution: "$\\frac{33}{21} = \\frac{11}{7}$，將分子分母同乘以 $1, 2, 3, 4$ 可得 $\\frac{11}{7}, \\frac{22}{14}, \\frac{33}{21}, \\frac{44}{28}$，故選 <strong>(B)</strong>。"
  }
]);
