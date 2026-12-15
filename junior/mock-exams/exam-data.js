/**
 * 國中教育會考歷屆練習區 — 題庫資料檔（115 年國中教育會考完整 25 題實戰題庫 ＋ 114 年架構範例）
 * ------------------------------------------------------------------
 * 115 年試題與詳解完全依據官方試題本（115P_Math.pdf）與詳解（甄戰一點通115會考數學科詳解.pdf）建置，
 * 所有含圖形之題目皆以高解析 SVG 向量圖重現（與高中錯題本同規格）。
 */
window.CAP_EXAM_BANK = [
  // ==================== 115 年國中教育會考（第 1 ~ 25 題完整收錄） ====================
  {
    id: "115-Q01",
    year: "115",
    number: 1,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "解二元一次聯立方程式 $\\begin{cases} x + 2y = 5 \\\\ 2x - 2y = 1 \\end{cases}$，得 $x$ 值為何？",
    svg: "",
    options: { A: "$-4$", B: "$-2$", C: "$2$", D: "$4$" },
    answer: "C",
    trapHint: "兩式相加時 $+2y$ 與 $-2y$ 剛好抵消，右邊常數項也要記得相加（$5+1=6$），不可相減。",
    solution: "將兩式相加得 $(x+2y) + (2x-2y) = 5 + 1 \\implies 3x = 6 \\implies x = 2$，故選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q02",
    year: "115",
    number: 2,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形（直角柱）",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "如圖（一），直角柱 $ABCDEF$ 的底面為正三角形，圖中標示各頂點名稱。判斷此角柱中的 $\\angle ABC$、$\\angle BCF$ 的度數分別為何？",
    svg: `<svg viewBox="0 0 240 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="55,35 165,50 95,78" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <line x1="55" y1="35" x2="55" y2="145" stroke="#1e293b" stroke-width="2"/>
      <line x1="95" y1="78" x2="95" y2="188" stroke="#1e293b" stroke-width="2"/>
      <line x1="165" y1="50" x2="165" y2="160" stroke="#1e293b" stroke-width="2"/>
      <line x1="55" y1="145" x2="95" y2="188" stroke="#1e293b" stroke-width="2"/>
      <line x1="95" y1="188" x2="165" y2="160" stroke="#1e293b" stroke-width="2"/>
      <line x1="55" y1="145" x2="165" y2="160" stroke="#475569" stroke-width="1.5" stroke-dasharray="3,3"/>
      <text x="40" y="34" font-size="12" font-weight="bold">A</text>
      <text x="90" y="96" font-size="12" font-weight="bold">B</text>
      <text x="171" y="52" font-size="12" font-weight="bold">C</text>
      <text x="40" y="152" font-size="12" font-weight="bold">D</text>
      <text x="89" y="199" font-size="12" font-weight="bold">E</text>
      <text x="171" y="166" font-size="12" font-weight="bold">F</text>
      <text x="125" y="196" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: {
      A: "$\\angle ABC = 90^\\circ$，$\\angle BCF = 90^\\circ$",
      B: "$\\angle ABC = 60^\\circ$，$\\angle BCF = 60^\\circ$",
      C: "$\\angle ABC = 90^\\circ$，$\\angle BCF = 60^\\circ$",
      D: "$\\angle ABC = 60^\\circ$，$\\angle BCF = 90^\\circ$"
    },
    answer: "D",
    trapHint: "$\\angle ABC$ 在正三角形底面上所以是 $60^\\circ$；側稜 $\\overline{CF}$ 垂直於底面，故與底面上的 $\\overline{BC}$ 垂直成 $90^\\circ$。",
    solution: "底面 $\\triangle ABC$ 為正三角形 $\\implies \\angle ABC = 60^\\circ$；直角柱側稜 $\\overline{CF} \\perp$ 底面 $\\implies \\overline{CF} \\perp \\overline{BC} \\implies \\angle BCF = 90^\\circ$，故選 <strong>(D)</strong>。"
  },
  {
    id: "115-Q03",
    year: "115",
    number: 3,
    unitId: "grade8-roots",
    unitName: "八上：平方根與最簡根式",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "若 $\\sqrt{504}$ 的最簡根式為 $a\\sqrt{b}$，則 $a + b$ 之值為何？",
    svg: "",
    options: { A: "$13$", B: "$19$", C: "$20$", D: "$50$" },
    answer: "C",
    trapHint: "務必將 $504$ 徹底質因數分解（$504 = 2^3 \\times 3^2 \\times 7 = 6^2 \\times 14$），確保根號內的 $b$ 不再含有平方因數。",
    solution: "$\\sqrt{504} = \\sqrt{36 \\times 14} = 6\\sqrt{14}$，故 $a = 6, b = 14$，$a + b = 6 + 14 = 20$，選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q04",
    year: "115",
    number: 4,
    unitId: "grade9-stats-prob",
    unitName: "九下：統計與機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "已知甲袋中有三顆球，球上分別標記 $2, 3, 4$；乙袋中有三顆球，球上分別標記 $3, 4, 5$。阿翰打算從甲、乙兩袋中各抽出一球，若每顆球被抽出的機會相等，則抽出的兩球上的數字，總和為多少的機率最大？",
    svg: "",
    options: { A: "$6$", B: "$7$", C: "$8$", D: "$9$" },
    answer: "B",
    trapHint: "兩袋各有 $3$ 顆球共 $3\\times 3 = 9$ 種配對，建議直接列出 $3\\times 3$ 表格或所有總和點算次數，切勿憑感覺猜。",
    solution: "所有可能總和：$2+3=5$；$2+4=3+3=6$（2次）；$2+5=3+4=4+3=7$（3次）；$3+5=4+4=8$（2次）；$4+5=9$（1次）。總和為 $7$ 出現 $3$ 次最多，機率最大，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q05",
    year: "115",
    number: 5,
    unitId: "grade7-integers",
    unitName: "七上：整數四則與分配律",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $2.45 \\times 98.7 - (-0.55) \\times 98.7$ 之值介於下列哪兩個數之間？",
    svg: "",
    options: { A: "$150, 200$", B: "$200, 250$", C: "$250, 300$", D: "$300, 350$" },
    answer: "C",
    trapHint: "先提出公因數 $98.7$，並注意「減去負數」變成「加上 $0.55$」：$2.45 - (-0.55) = 2.45 + 0.55 = 3$！",
    solution: "原式 $= [2.45 - (-0.55)] \\times 98.7 = (2.45 + 0.55) \\times 98.7 = 3 \\times 98.7 = 296.1$，介於 $250$ 與 $300$ 之間，故選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q06",
    year: "115",
    number: 6,
    unitId: "grade9-stats-prob",
    unitName: "七上／九下：統計表格讀取與排容",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "小彭的農園將收成的文旦根據每顆的重量分為小果、中果、大果，再根據每顆的品質分為良級、優級、特級，分類後各類別的總重量如表（一）所示。因為被分類為良級或大果的文旦不受喜愛，所以小彭僅將其餘的文旦都包裝成禮盒販售，求包裝成禮盒販售的文旦總共有多少公斤？",
    svg: `<div class="overflow-x-auto"><table class="mx-auto text-center text-xs sm:text-sm border-collapse border border-slate-400 bg-white">
      <caption class="text-xs font-bold text-slate-600 mb-1">表（一）（單位：公斤）</caption>
      <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-3 py-1.5"></th><th class="border border-slate-400 px-3 py-1.5">良級</th><th class="border border-slate-400 px-3 py-1.5">優級</th><th class="border border-slate-400 px-3 py-1.5">特級</th><th class="border border-slate-400 px-3 py-1.5">合計</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">小果</td><td class="border border-slate-400 px-3 py-1">50</td><td class="border border-slate-400 px-3 py-1">180</td><td class="border border-slate-400 px-3 py-1">270</td><td class="border border-slate-400 px-3 py-1 font-bold">500</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">中果</td><td class="border border-slate-400 px-3 py-1">20</td><td class="border border-slate-400 px-3 py-1">100</td><td class="border border-slate-400 px-3 py-1">80</td><td class="border border-slate-400 px-3 py-1 font-bold">200</td></tr>
        <tr><td class="border border-slate-400 px-3 py-1 font-bold bg-slate-50">大果</td><td class="border border-slate-400 px-3 py-1">10</td><td class="border border-slate-400 px-3 py-1">40</td><td class="border border-slate-400 px-3 py-1">50</td><td class="border border-slate-400 px-3 py-1 font-bold">100</td></tr>
        <tr class="bg-slate-50 font-bold"><td class="border border-slate-400 px-3 py-1">合計</td><td class="border border-slate-400 px-3 py-1">80</td><td class="border border-slate-400 px-3 py-1">320</td><td class="border border-slate-400 px-3 py-1">400</td><td class="border border-slate-400 px-3 py-1">800</td></tr>
      </tbody>
    </table></div>`,
    options: { A: "$620$", B: "$630$", C: "$700$", D: "$720$" },
    answer: "B",
    trapHint: "「良級且大果」的 $10$ 公斤被重複算了兩次！直接把可販售的 4 格相加（$180+270+100+80$）最不容易扣重。",
    solution: "可販售的是「小果或中果」且「優級或特級」：$180 + 270 + 100 + 80 = 630$ 公斤（或 $800 - 80 - 100 + 10 = 630$），故選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q07",
    year: "115",
    number: 7,
    unitId: "grade8-poly",
    unitName: "八上：多項式的除法",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "計算多項式 $4x^2 - 3x - 5$ 除以 $x + 2$ 後，所得商式與餘式兩者之和為何？",
    svg: "",
    options: { A: "$4x + 6$", B: "$4x + 10$", C: "$-7x - 5$", D: "$-11x - 1$" },
    answer: "A",
    trapHint: "長除法計算 $-3x - 8x$ 時是 $-11x$（同號相加不是相減！），同理餘式 $-5 - (-22) = +17$。",
    solution: "長除法得商式為 $4x - 11$，餘式為 $17$。兩者之和為 $(4x - 11) + 17 = 4x + 6$，故選 <strong>(A)</strong>。"
  },
  {
    id: "115-Q08",
    year: "115",
    number: 8,
    unitId: "grade7-integers",
    unitName: "七上：科學記號與大小比較",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "有一培養皿上均勻分布細菌，圖（二）是培養皿與其俯視圖，生物學家在培養皿上選定四個圓形區域，區域面積越大所含細菌數越多。若圖中甲、乙、丙三個區域細菌的數量分別為 $4.4 \\times 10^5$ 個、$7.3 \\times 10^6$ 個、$5.4 \\times 10^7$ 個，則下列何者可能是丁區域細菌的數量？",
    svg: `<svg viewBox="0 0 320 140" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 培養皿側視 -->
      <ellipse cx="62" cy="70" rx="40" ry="12" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
      <path d="M 22,70 L 22,90 A 40,12 0 0,0 102,90 L 102,70" fill="none" stroke="#334155" stroke-width="1.6"/>
      <text x="45" y="118" font-size="11" fill="#475569">培養皿</text>
      <line x1="112" y1="76" x2="140" y2="76" stroke="#1e293b" stroke-width="2"/>
      <polygon points="140,76 133,72 133,80" fill="#1e293b"/>
      <!-- 俯視圖 -->
      <circle cx="220" cy="68" r="56" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="195" cy="54" r="24" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
      <text x="188" y="27" font-size="11" font-weight="bold">丙</text>
      <circle cx="255" cy="48" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
      <text x="249" y="34" font-size="11" font-weight="bold">乙</text>
      <circle cx="225" cy="100" r="14" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
      <text x="218" y="83" font-size="11" font-weight="bold" fill="#dc2626">丁</text>
      <circle cx="262" cy="86" r="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
      <text x="256" y="78" font-size="11" font-weight="bold">甲</text>
      <text x="200" y="137" font-size="11" fill="#475569">圖（二）</text>
    </svg>`,
    options: {
      A: "$1.7 \\times 10^5$ 個",
      B: "$1.7 \\times 10^6$ 個",
      C: "$1.7 \\times 10^7$ 個",
      D: "$1.7 \\times 10^8$ 個"
    },
    answer: "C",
    trapHint: "由圓的大小明顯看出面積：乙 $<$ 丁 $<$ 丙，所以丁的細菌數必須嚴格介於 $7.3 \\times 10^6$ 與 $5.4 \\times 10^7$ 之間！",
    solution: "比較面積：乙 $<$ 丁 $<$ 丙，故細菌數 $7.3 \\times 10^6 < \\text{丁} < 5.4 \\times 10^7$。選項中僅 $1.7 \\times 10^7$ 符合，選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q09",
    year: "115",
    number: 9,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式（提公因式）",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "已知一元二次方程式 $2x(x+7) - 10(x+7) = 0$ 的兩根為 $a$、$b$，且 $a > b$，求 $a + 2b$ 之值為何？",
    svg: "",
    options: { A: "$-13$", B: "$-9$", C: "$-4$", D: "$-3$" },
    answer: "B",
    trapHint: "直接提出公因式 $(x+7)$ 即可分解，不用展開！且注意 $a > b$ 所以 $a=5, b=-7$。",
    solution: "提出 $(x+7)$ 得 $(x+7)(2x-10) = 0 \\implies x = -7$ 或 $5$。因 $a > b$，故 $a = 5, b = -7$，則 $a + 2b = 5 + 2(-7) = -9$，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q10",
    year: "115",
    number: 10,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "某書店舉辦優惠活動，購買的書原價合計滿 $1100$ 元折扣 $200$ 元，圖（三）為兄妹兩人的對話情形。根據圖中的對話計算，妹妹要買的書原價為多少元？",
    svg: `<svg viewBox="0 0 360 115" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="168" height="86" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
      <text x="14" y="26" font-size="10.5" font-weight="bold" fill="#1e293b">哥哥：「我要買的書原價只</text>
      <text x="14" y="42" font-size="10.5" font-weight="bold" fill="#1e293b">有 720 元，沒辦法折扣。」</text>
      <text x="14" y="62" font-size="10.5" font-weight="bold" fill="#be123c">妹妹：「我的也不到 1100 元，</text>
      <text x="14" y="78" font-size="10.5" font-weight="bold" fill="#be123c">一起買就能折扣 200 元！」</text>
      <rect x="186" y="8" width="168" height="86" rx="8" fill="#fffbeb" stroke="#334155" stroke-width="1.5"/>
      <text x="194" y="26" font-size="10.5" font-weight="bold" fill="#1e293b">哥哥：「依我們書原價的比，</text>
      <text x="194" y="42" font-size="10.5" font-weight="bold" fill="#1e293b">來分攤折扣後的總金額。」</text>
      <text x="194" y="62" font-size="10.5" font-weight="bold" fill="#be123c">妹妹：「這樣的話，哥哥你</text>
      <text x="194" y="78" font-size="10.5" font-weight="bold" fill="#be123c">要分攤 600 元。」</text>
      <text x="158" y="110" font-size="11" fill="#475569">圖（三）</text>
    </svg>`,
    options: { A: "$360$", B: "$380$", C: "$460$", D: "$480$" },
    answer: "D",
    trapHint: "哥哥原價 $720$ 元、分攤 $600$ 元，代表哥哥省下 $120$ 元（佔總折扣 $200$ 元的 $\\frac{3}{5}$），所以妹妹省下 $80$ 元（佔 $\\frac{2}{5}$），心算比例即得 $720\\times\\frac{2}{3}=480$！",
    solution: "設妹妹書原價 $x$ 元，總原價 $720+x$，折扣後總金額 $x+520$。依原價比例 $\\frac{720}{720+x}(x+520)=600 \\implies 720(x+520)=600(720+x) \\implies 120x=57600 \\implies x=480$，選 <strong>(D)</strong>。"
  },
  {
    id: "115-Q11",
    year: "115",
    number: 11,
    unitId: "grade7-integers",
    unitName: "七上：數線與正負數大小",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "$A(a)$、$B(b)$、$P(a+b)$ 三點在數線上的位置如圖（四）所示。若要在數線上標示點 $Q(b-a)$，則關於 $Q$ 點的位置，下列敘述何者正確？",
    svg: `<svg viewBox="0 0 280 70" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="32" x2="255" y2="32" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="262,32 252,28 252,36" fill="#1e293b"/>
      <circle cx="75" cy="32" r="3.5" fill="#dc2626"/>
      <text x="69" y="21" font-size="12" font-weight="bold" fill="#dc2626">P</text>
      <text x="60" y="50" font-size="11" fill="#dc2626">a+b</text>
      <circle cx="130" cy="32" r="3.5" fill="#1e293b"/>
      <text x="125" y="21" font-size="12" font-weight="bold">A</text>
      <text x="126" y="50" font-size="11">a</text>
      <circle cx="210" cy="32" r="3.5" fill="#1e293b"/>
      <text x="205" y="21" font-size="12" font-weight="bold">B</text>
      <text x="206" y="50" font-size="11">b</text>
      <text x="120" y="66" font-size="11" fill="#475569">圖（四）</text>
    </svg>`,
    options: { A: "在 $B$ 的右邊", B: "介於 $A$、$B$ 之間", C: "介於 $P$、$A$ 之間", D: "在 $P$ 的左邊" },
    answer: "A",
    trapHint: "由圖知 $a + b < a < b$，兩邊減 $a$ 馬上看出 $b < 0$！既然 $b$ 是負數，比 $b$ 更左邊的 $a$ 當然也是負數（$a < 0$），所以 $b - a = b + (-a)$ 是「$b$ 加上正數」！",
    solution: "由數線順序 $a + b < a < b$ 得 $b < 0$，又 $a < b < 0 \\implies -a > 0$。故 $b - a = b + (-a) > b$，即 $Q$ 點在 $B$ 的右邊，選 <strong>(A)</strong>。"
  },
  {
    id: "115-Q12",
    year: "115",
    number: 12,
    unitId: "grade8-centers",
    unitName: "八下：三角形全等性質",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "$\\triangle ABC$ 的邊上有三點 $D, E, F$，各點位置如圖（五）所示。若 $\\overline{BE} = \\overline{AF}$， $\\angle BED = \\angle AFC$，$\\overline{ED} = \\overline{FC}$，則根據圖中標示的長度，求四邊形 $ADEF$ 周長為何？",
    svg: `<svg viewBox="0 0 240 170" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="155,25 45,130 205,130" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <line x1="100" y1="77" x2="105" y2="130" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="155" y1="25" x2="152" y2="130" stroke="#2563eb" stroke-width="1.6"/>
      <text x="153" y="19" font-size="11" font-weight="bold">A</text>
      <text x="32" y="135" font-size="11" font-weight="bold">B</text>
      <text x="209" y="135" font-size="11" font-weight="bold">C</text>
      <text x="86" y="74" font-size="11" font-weight="bold" fill="#2563eb">D</text>
      <text x="101" y="143" font-size="11" font-weight="bold" fill="#2563eb">E</text>
      <text x="148" y="143" font-size="11" font-weight="bold" fill="#2563eb">F</text>
      <text x="72" y="55" font-size="11" fill="#dc2626" font-weight="bold">15</text>
      <text x="188" y="80" font-size="11" fill="#dc2626" font-weight="bold">9</text>
      <text x="122" y="156" font-size="11" fill="#dc2626" font-weight="bold">16</text>
      <text x="105" y="168" font-size="11" fill="#475569">圖（五）</text>
    </svg>`,
    options: { A: "$20$", B: "$22$", C: "$24$", D: "$25$" },
    answer: "B",
    trapHint: "用 SAS 證明 $\\triangle BED \\cong \\triangle AFC$ 後，四邊形 $ADEF$ 的三段邊長 $\\overline{DE}+\\overline{EF}+\\overline{FA}$ 剛好拼成完整的底邊 $\\overline{BC}=16$！",
    solution: "由 $\\overline{BE}=\\overline{AF}, \\angle BED=\\angle AFC, \\overline{ED}=\\overline{FC}$ 得 $\\triangle BED \\cong \\triangle AFC$（SAS），故 $\\overline{BD}=\\overline{AC}=9$、$\\overline{DE}=\\overline{FC}$、$\\overline{FA}=\\overline{BE}$。因此 $\\overline{AD}=15-9=6$，周長 $= \\overline{AD} + (\\overline{DE}+\\overline{EF}+\\overline{FA}) = 6 + \\overline{BC} = 6 + 16 = 22$，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q13",
    year: "115",
    number: 13,
    unitId: "grade7-coords",
    unitName: "七下：直角坐標與直線方程式",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "若坐標平面上有一直線 $L$ 與 $x$ 軸平行，且 $L$ 通過點 $(-3, -1)$，則 $L$ 的方程式為何？",
    svg: "",
    options: { A: "$x = -3$", B: "$y = -3$", C: "$x = -1$", D: "$y = -1$" },
    answer: "D",
    trapHint: "與 $x$ 軸平行的直線是「水平線」，線上所有點的 $y$ 坐標都固定不變！切勿寫成 $x = -3$。",
    solution: "與 $x$ 軸平行即水平線，過 $(-3, -1)$ 故線上所有點的 $y$ 坐標皆為 $-1$，方程式為 $y = -1$，選 <strong>(D)</strong>。"
  },
  {
    id: "115-Q14",
    year: "115",
    number: 14,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數的頂點與極值",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "已知坐標平面上有二次函數 $y = -(x+5)^2 - 20$ 的圖形，甲、乙兩人提出以下看法：<br>【甲】此函數圖形上某個點的 $y$ 坐標為 $-15$<br>【乙】此函數圖形上某個點的 $y$ 坐標為 $25$<br>對於甲、乙兩人的看法，下列判斷何者正確？",
    svg: "",
    options: { A: "甲、乙皆正確", B: "甲、乙皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "B",
    trapHint: "拋物線開口向下，頂點 $(-5, -20)$ 的 $y = -20$ 已經是「最大值」，所有點的 $y$ 坐標必 $\\le -20$！注意 $-15 > -20$，所以 $-15$ 也取不到！",
    solution: "因 $-(x+5)^2 \\le 0$，故 $y = -(x+5)^2 - 20 \\le -20$。無論 $-15$ 或 $25$ 皆大於最大值 $-20$，故圖形上都不可能出現，甲、乙皆錯誤，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q15",
    year: "115",
    number: 15,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：正多邊形外角與內角",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "圖（六）有一正六邊形 $ABCDEF$ 與一正 $n$ 邊形的部分圖形，其中 $G, E, H, I$ 為正 $n$ 邊形中連續的四個頂點，$F$ 在 $\\overline{GE}$ 上，$C, D, H, I$ 四點共線。求 $n$ 值為何？",
    svg: `<svg viewBox="0 0 260 160" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="65,45 105,45 125,80 105,115 65,115 45,80" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <line x1="92" y1="22" x2="125" y2="80" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="125" y1="80" x2="185" y2="115" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="65" y1="115" x2="235" y2="115" stroke="#1e293b" stroke-width="1.8"/>
      <text x="53" y="42" font-size="11" font-weight="bold">A</text>
      <text x="32" y="84" font-size="11" font-weight="bold">B</text>
      <text x="58" y="130" font-size="11" font-weight="bold">C</text>
      <text x="100" y="130" font-size="11" font-weight="bold">D</text>
      <text x="130" y="79" font-size="11" font-weight="bold" fill="#dc2626">E</text>
      <text x="110" y="44" font-size="11" font-weight="bold">F</text>
      <text x="96" y="21" font-size="11" font-weight="bold" fill="#dc2626">G</text>
      <text x="180" y="130" font-size="11" font-weight="bold" fill="#dc2626">H</text>
      <text x="230" y="130" font-size="11" font-weight="bold" fill="#dc2626">I</text>
      <text x="115" y="152" font-size="11" fill="#475569">圖（六）</text>
    </svg>`,
    options: { A: "$8$", B: "$10$", C: "$12$", D: "$15$" },
    answer: "C",
    trapHint: "用外角看超快！從 $\\overline{GE}$ 轉到 $\\overline{HI}$ 總共轉了「兩個正 $n$ 邊形的外角」，剛好等於正六邊形的一個外角 $60^\\circ$！",
    solution: "正六邊形每個外角為 $\\frac{360^\\circ}{6}=60^\\circ$（故 $\\angle EDH = 60^\\circ$）。觀察 $\\triangle DEH$ 或外角轉向：正 $n$ 邊形外角之 $2$ 倍等於 $60^\\circ \\implies \\text{外角}=30^\\circ \\implies n = \\frac{360^\\circ}{30^\\circ} = 12$，選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q16",
    year: "115",
    number: 16,
    unitId: "grade8-centers",
    unitName: "九上：直角三角形外心與角平分線",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（七），$\\triangle ABC$ 中，$\\angle ABC = 90^\\circ$，$D$ 點為 $\\overline{AC}$ 的中點，$E$ 點在 $\\overline{BD}$ 上，$\\overline{AE}$ 為 $\\angle BAC$ 的角平分線。若 $\\angle C = 40^\\circ$，則 $\\angle AEB$ 的度數為何？",
    svg: `<svg viewBox="0 0 220 170" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,25 40,135 185,135" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="40" y="123" width="12" height="12" fill="none" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="40" y1="135" x2="112" y2="80" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="40" y1="25" x2="82" y2="103" stroke="#dc2626" stroke-width="1.8"/>
      <text x="35" y="19" font-size="11" font-weight="bold">A</text>
      <text x="27" y="145" font-size="11" font-weight="bold">B</text>
      <text x="188" y="145" font-size="11" font-weight="bold">C</text>
      <text x="118" y="76" font-size="11" font-weight="bold" fill="#2563eb">D</text>
      <text x="85" y="114" font-size="11" font-weight="bold" fill="#dc2626">E</text>
      <text x="95" y="164" font-size="11" fill="#475569">圖（七）</text>
    </svg>`,
    options: { A: "$105$", B: "$110$", C: "$115$", D: "$120$" },
    answer: "A",
    trapHint: "直角三角形斜邊中點 $D$ 就是外心！所以 $\\overline{DA}=\\overline{DB}=\\overline{DC}$，這立刻讓 $\\triangle ABD$ 變成等腰三角形（$\\angle ABD = \\angle A = 50^\\circ$）！",
    solution: "$\\angle BAC = 90^\\circ - 40^\\circ = 50^\\circ$，角平分線得 $\\angle BAE = 25^\\circ$。因 $D$ 為斜邊中點（外心），$\\overline{AD}=\\overline{BD} \\implies \\angle ABD = \\angle BAD = 50^\\circ$。在 $\\triangle ABE$ 中，$\\angle AEB = 180^\\circ - 25^\\circ - 50^\\circ = 105^\\circ$，選 <strong>(A)</strong>。"
  },
  {
    id: "115-Q17",
    year: "115",
    number: 17,
    unitId: "grade8-sequences",
    unitName: "八下：等比數列與複利成長",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "某國政府公布 $2023$ 年的全國用電量為 $2700$ 億度，並預估 $2024\\sim 2030$ 年的全國用電量逐年增加，且每年增加的用電量為其前一年的 $2.5\\%$。根據預估，該國 $2030$ 年的全國用電量為多少億度？",
    svg: "",
    options: {
      A: "$2700 \\times (1.025)^7$",
      B: "$2700 \\times (1.025)^8$",
      C: "$2700 + 7 \\times 2700 \\times 0.025$",
      D: "$2700 + 8 \\times 2700 \\times 0.025$"
    },
    answer: "A",
    trapHint: "注意兩大關鍵：1.「比前一年增加 $2.5\\%$」是等比複利（乘 $1.025$），不是單利相加；2. 從 $2023$ 到 $2030$ 共經過 $2030 - 2023 = 7$ 年，次方是 $7$ 不是 $8$！",
    solution: "每年成長為前一年之 $1 + 2.5\\% = 1.025$ 倍，從 $2023$ 至 $2030$ 年共經過 $7$ 次成長，故為 $2700 \\times (1.025)^7$ 億度，選 <strong>(A)</strong>。"
  },
  {
    id: "115-Q18",
    year: "115",
    number: 18,
    unitId: "grade8-pythagorean",
    unitName: "八上／九上：畢氏定理、菱形與圓",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "如圖（八），圓 $O$ 與菱形 $ABCD$ 中，$A, B, D$ 在圓上，$C$ 在圓內，$O$ 在 $\\overline{AC}$ 上。若圓 $O$ 的半徑為 $13$，$\\overline{BD} = 24$，則 $\\overline{CO}$ 的長度為多少？",
    svg: `<svg viewBox="0 0 220 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="92" r="72" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="2"/>
      <polygon points="110,20 45,70 110,120 175,70" fill="#ffffff" fill-opacity="0.8" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="110" y1="20" x2="110" y2="120" stroke="#64748b" stroke-width="1.2"/>
      <line x1="45" y1="70" x2="175" y2="70" stroke="#64748b" stroke-width="1.2"/>
      <circle cx="110" cy="92" r="3" fill="#dc2626"/>
      <text x="106" y="14" font-size="11" font-weight="bold">A</text>
      <text x="31" y="74" font-size="11" font-weight="bold">B</text>
      <text x="106" y="135" font-size="11" font-weight="bold">C</text>
      <text x="179" y="74" font-size="11" font-weight="bold">D</text>
      <text x="116" y="96" font-size="11" font-weight="bold" fill="#dc2626">O</text>
      <text x="90" y="190" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: { A: "$2$", B: "$3$", C: "$4$", D: "$5$" },
    answer: "B",
    trapHint: "設對角線交於 $M$，用直角 $\\triangle OMB$ 的 $5$-$12$-$13$ 算出 $\\overline{OM}=5$ 後，$\overline{AM} = 13 - 5 = 8$（不是 $13+5$），再由菱形對稱得 $\\overline{CM}=8 \\implies \\overline{CO}=8-5=3$！",
    solution: "設 $\\overline{AC}, \\overline{BD}$ 交於 $M$。菱形對角線互相垂直平分，$\\overline{BM}=12$，半徑 $\\overline{OB}=13 \\implies \\overline{OM}=\\sqrt{13^2-12^2}=5$。因 $C$ 在圓內，$M$ 在 $A, O$ 之間，$\\overline{AM} = \\overline{AO} - \\overline{OM} = 13 - 5 = 8$，故 $\\overline{CM}=\\overline{AM}=8 \\implies \\overline{CO} = \\overline{CM} - \\overline{OM} = 8 - 5 = 3$，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q19",
    year: "115",
    number: 19,
    unitId: "grade9-circles",
    unitName: "九上：圓的性質與圓周角",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "已知一圓上有 $A, B, C, D$ 四點，其位置如圖（九）所示，其中 $\\widehat{AB} = 87^\\circ$、$\\widehat{BC} = 91^\\circ$、$\\widehat{CD} = 88^\\circ$、$\\widehat{AD} = 94^\\circ$。若在此圓上找兩點 $E, F$，使得四邊形 $ABEF$ 為長方形，則下列關於 $E$ 點、$F$ 點位置的敘述，何者正確？",
    svg: `<svg viewBox="0 0 210 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="105" cy="85" r="65" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <circle cx="62" cy="36" r="3" fill="#1e293b"/><text x="48" y="34" font-size="11" font-weight="bold">A</text>
      <circle cx="58" cy="130" r="3" fill="#1e293b"/><text x="44" y="140" font-size="11" font-weight="bold">B</text>
      <circle cx="152" cy="130" r="3" fill="#1e293b"/><text x="157" y="140" font-size="11" font-weight="bold">C</text>
      <circle cx="150" cy="38" r="3" fill="#1e293b"/><text x="155" y="36" font-size="11" font-weight="bold">D</text>
      <text x="86" y="174" font-size="11" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "$E$ 在 $\\widehat{BC}$ 上，$F$ 在 $\\widehat{CD}$ 上",
      B: "$E$ 在 $\\widehat{BC}$ 上，$F$ 在 $\\widehat{AD}$ 上",
      C: "$E$ 在 $\\widehat{CD}$ 上，$F$ 在 $\\widehat{CD}$ 上",
      D: "$E$ 在 $\\widehat{CD}$ 上，$F$ 在 $\\widehat{AD}$ 上"
    },
    answer: "D",
    trapHint: "圓內接長方形 $ABEF$ 的兩條對角線 $\\overline{AE}, \\overline{BF}$ 必為直徑（各平分圓周為 $180^\\circ$）！只要從 $A$、$B$ 各自往外累計 $180^\\circ$ 弧度即可定位。",
    solution: "$\\overline{AE}, \\overline{BF}$ 為直徑，故 $\\widehat{AE}=180^\\circ, \\widehat{BF}=180^\\circ$。由 $A$ 經過 $B, C$ 累計 $87^\\circ+91^\\circ=178^\\circ$，還差 $2^\\circ$ 才到 $180^\\circ$，故 $E$ 在 $\\widehat{CD}$ 上；由 $B$ 經過 $C, D$ 累計 $91^\\circ+88^\\circ=179^\\circ$，還差 $1^\\circ$，故 $F$ 在 $\\widehat{AD}$ 上，選 <strong>(D)</strong>。"
  },
  {
    id: "115-Q20",
    year: "115",
    number: 20,
    unitId: "grade7-integers",
    unitName: "七上：因數與倍數（質因數分解）",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "已知正整數 $M$ 的因數中，除了 $M$ 之外最大的因數是 $2^2 \\times 11$，正整數 $N$ 的因數中，除了 $N$ 之外最大的因數是 $3 \\times 13$。甲、乙兩人提出以下看法：<br>【甲】$8$ 一定是 $M$ 的因數<br>【乙】$9$ 一定是 $N$ 的因數<br>對於甲、乙兩人的看法，下列判斷何者正確？",
    svg: "",
    options: { A: "甲、乙皆正確", B: "甲、乙皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "C",
    trapHint: "「除了自己以外的最大因數」$=$「本身 $\\div$ 最小質因數」！因 $44$ 已有質因數 $2$，故 $M$ 最小質因數必為 $2$（$M=88$）；但 $39$ 不含 $2$，$N$ 的最小質因數可能是 $2$（得 $N=78$）而不一定是 $3$！",
    solution: "$M$ 有因數 $2^2\\times 11 = 44$（偶數），故 $M$ 最小質因數必為 $2$，$M = 44\\times 2 = 88 = 8\\times 11$（甲正確）。$N$ 除了自己外最大因數為 $3\\times 13 = 39$，$N$ 若為偶數則最小質因數為 $2 \\implies N=78$，不是 $9$ 的倍數（乙錯誤）。選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q21",
    year: "115",
    number: 21,
    unitId: "grade9-similarity",
    unitName: "九上：平行線截比例線段與相似形",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十），$\\triangle ABC$ 與 $\\triangle ADE$ 中，$D$ 點在 $\\triangle ABC$ 外，$E$ 點在 $\\overline{AB}$ 上，$\\angle D = \\angle DEA = \\angle EAC = \\angle C = 65^\\circ$。若 $\\overline{BC}$ 上有一點 $F$，$\\overline{AF}$ 與直線 $DE$ 相交於 $P$ 點，且 $\\overline{BF}=5, \\overline{FC}=8, \\overline{BE}=6$，則 $\\overline{AP}$ 與 $\\overline{AF}$ 的長度比為何？",
    svg: `<svg viewBox="0 0 240 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="145,25 55,140 205,140" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <polygon points="62,25 145,25 103,79" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="145" y1="25" x2="112" y2="140" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="103" y1="79" x2="128" y2="96" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="148" y="21" font-size="11" font-weight="bold">A</text>
      <text x="42" y="145" font-size="11" font-weight="bold">B</text>
      <text x="208" y="145" font-size="11" font-weight="bold">C</text>
      <text x="49" y="25" font-size="11" font-weight="bold" fill="#2563eb">D</text>
      <text x="89" y="79" font-size="11" font-weight="bold" fill="#2563eb">E</text>
      <text x="108" y="153" font-size="11" font-weight="bold" fill="#dc2626">F</text>
      <text x="131" y="96" font-size="11" font-weight="bold" fill="#dc2626">P</text>
      <text x="115" y="168" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$4 : 5$", B: "$5 : 6$", C: "$6 : 7$", D: "$7 : 8$" },
    answer: "D",
    trapHint: "先由 $\\angle BAC = \\angle C = 65^\\circ$ 推出等腰 $\\overline{AB} = \\overline{BC} = 13 \\implies \\overline{AE} = 13-6 = 7$；再由內錯角 $\\angle DEA = \\angle EAC$ 得 $\\overline{DE} \\parallel \\overline{AC}$，用平行線截比例（或平行方向高度比 $\\frac{7}{13}$ 與 $\\frac{8}{13}$）瞬間出答案！",
    solution: "在 $\\triangle ABC$ 中 $\\angle A = \\angle C = 65^\\circ \\implies \\overline{AB} = \\overline{BC} = 5+8 = 13 \\implies \\overline{AE} = 13-6 = 7$。又 $\\angle DEA = \\angle EAC \\implies \\overline{DE} \\parallel \\overline{AC}$。以 $\\overline{AC}$ 為底邊，$P$ 所在平行線距 $\\overline{AC}$ 高度為 $B$ 高度的 $\\frac{7}{13}$，$F$ 距 $\\overline{AC}$ 高度為 $B$ 高度的 $\\frac{8}{13}$，故 $\\overline{AP}:\\overline{AF} = \\frac{7}{13}:\\frac{8}{13} = 7:8$，選 <strong>(D)</strong>。"
  },
  {
    id: "115-Q22",
    year: "115",
    number: 22,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：平行四邊形與角平分線",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（十一），平行四邊形 $ABCD$ 中，$\\overline{AB} = 20$，$\\overline{AD} = 21$。甲、乙兩人想找一點 $P$，使得 $P$ 到 $\\overline{BC}$ 的距離等於 $P$ 到 $\\overline{AD}$ 的距離，且 $P$ 到 $\\overline{AB}$ 的距離等於 $P$ 到 $\\overline{CD}$ 的距離，其作法如下：<br>【甲】連接 $\\overline{AC}$、$\\overline{BD}$，兩線段相交於 $P$ 點，則 $P$ 即為所求<br>【乙】作 $\\angle C$、$\\angle D$ 的角平分線，兩直線相交於 $P$ 點，則 $P$ 即為所求<br>對於甲、乙兩人的作法，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 240 120" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="35,25 160,25 205,95 80,95" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <text x="23" y="24" font-size="11" font-weight="bold">A</text>
      <text x="72" y="108" font-size="11" font-weight="bold">B</text>
      <text x="208" y="102" font-size="11" font-weight="bold">C</text>
      <text x="164" y="24" font-size="11" font-weight="bold">D</text>
      <text x="102" y="114" font-size="11" fill="#475569">圖（十一）</text>
    </svg>`,
    options: { A: "甲、乙皆正確", B: "甲、乙皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "C",
    trapHint: "「對角線交點」是平行四邊形對稱中心，到兩組對邊的距離必定相等；而 $\\angle C, \\angle D$ 的角平分線交點雖然到 $\\overline{BC}, \\overline{CD}, \\overline{AD}$ 等距，卻不一定等距於 $\\overline{AB}$（因 $20 \\neq 21$ 非菱形）！",
    solution: "甲：對角線交點為平行四邊形中心，到兩組對邊距離分別相等（正確）。乙：角平分線交點僅保證到 $\\overline{BC}, \\overline{CD}, \\overline{AD}$ 距離相等，因 $\\overline{AB}=20 \\neq \\overline{AD}=21$，該點到 $\\overline{AB}$ 與 $\\overline{CD}$ 距離不等（錯誤）。選 <strong>(C)</strong>。"
  },
  {
    id: "115-Q23",
    year: "115",
    number: 23,
    unitId: "grade7-inequalities",
    unitName: "七下：一元一次不等式應用（題組）",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "【題組選文】法規規範汽車時速錶的指示速率（$V_{\\text{指}}$）必須永不小於實際速率（$V_{\\text{實}}$），且滿足 $V_{\\text{指}} - V_{\\text{實}} \\le \\frac{V_{\\text{實}}}{10} + 4$（皆以公里/小時為單位）。<br>若指示速率為 $120$ 公里/小時，則實際速率的最小值與最大值分別是多少公里/小時？（最小值無條件進入法取到個位，最大值無條件捨去法取到個位）",
    svg: `<svg viewBox="0 0 220 125" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="65" r="52" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <path d="M 70,88 A 45,45 0 1,1 150,88" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4"/>
      <line x1="110" y1="65" x2="72" y2="85" stroke="#dc2626" stroke-width="2.5"/>
      <circle cx="110" cy="65" r="4" fill="#1e293b"/>
      <text x="95" y="42" font-size="10" font-weight="bold" fill="#475569">km/h</text>
      <text x="67" y="88" font-size="9">0</text>
      <text x="102" y="28" font-size="9">100</text>
      <text x="142" y="88" font-size="9">220</text>
      <text x="86" y="122" font-size="11" fill="#475569">圖（十二）</text>
    </svg>`,
    options: {
      A: "最小值 $105$，最大值 $120$",
      B: "最小值 $106$，最大值 $120$",
      C: "最小值 $120$，最大值 $136$",
      D: "最小值 $120$，最大值 $137$"
    },
    answer: "B",
    trapHint: "「最小值用無條件進入法」：$105.45\\dots$ 進入到個位變成 $106$（不是四捨五入成 $105$！），且因為 $V_{\\text{指}} \\ge V_{\\text{實}}$ 所以最大值就是 $120$。",
    solution: "由 $V_{\\text{指}} \\ge V_{\\text{實}}$ 得 $V_{\\text{實}} \\le 120$（最大值 $120$）。代入不等式 $120 - V_{\\text{實}} \\le \\frac{V_{\\text{實}}}{10} + 4 \\implies 116 \\le \\frac{11}{10}V_{\\text{實}} \\implies V_{\\text{實}} \\ge \\frac{1160}{11} \\approx 105.45\\dots$，無條件進入法取整數得最小值 $106$，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q24",
    year: "115",
    number: 24,
    unitId: "grade7-ratios",
    unitName: "七下：單位換算與比例關係（題組）",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "承選文（實際速率 $=$ 輪胎轉速 $\\times$ 輪胎周長，且轉速單位為圈/小時、周長單位為公里）。已知一輛行駛中的汽車，輪胎轉速為 $x$ 圈/分鐘，輪胎周長為 $200$ 公分。若此車的實際速率為 $y$ 公里/小時，則 $y$ 與 $x$ 的關係為何？",
    svg: "",
    options: { A: "$y = 0.002x$", B: "$y = 0.12x$", C: "$y = 200x$", D: "$y = 12000x$" },
    answer: "B",
    trapHint: "雙重單位換算要小心：「分鐘 $\\to$ 小時」要乘 $60$；「公分 $\\to$ 公里」要除以 $100000$（$200\\text{ cm} = 2\\text{ m} = 0.002\\text{ km}$）！",
    solution: "轉速 $x$ 圈/分鐘 $= 60x$ 圈/小時；周長 $200$ 公分 $= 0.002$ 公里。故 $y = 60x \\times 0.002 = 0.12x$，選 <strong>(B)</strong>。"
  },
  {
    id: "115-Q25",
    year: "115",
    number: 25,
    unitId: "grade7-ratios",
    unitName: "七下：正反比與測量誤差推理（題組）",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "承選文（指示速率 $=$ 儀器測出轉速 $\\times$ 儀器設定周長）。已知甲的儀器故障導致測出轉速比實際轉速高；乙更換新輪胎後新周長比原本更小，但儀器設定仍是原本較大周長。若甲、乙皆以 $60$ 公里/小時的指示速率行駛，且實際速率分別為 $p$、$q$ 公里/小時，則下列關係何者正確？",
    svg: "",
    options: {
      A: "$p > 60$，$q > 60$",
      B: "$p > 60$，$q < 60$",
      C: "$p < 60$，$q > 60$",
      D: "$p < 60$，$q < 60$"
    },
    answer: "D",
    trapHint: "兩輛車的「儀器端數據（甲的測出轉速、乙的設定周長）」都比實際值「偏高」，所以指示速率 $60$ 都高估了實際速率，代表實際速率 $p, q$ 都小於 $60$！",
    solution: "甲：測出轉速 $>$ 實際轉速 $\\implies$ 指示速率 $(60) >$ 實際速率 $(p) \\implies p < 60$。乙：設定周長 $>$ 實際新周長 $\\implies$ 指示速率 $(60) >$ 實際速率 $(q) \\implies q < 60$。故選 <strong>(D)</strong>。"
  }
];
