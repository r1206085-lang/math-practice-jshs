/**
 * 國中教育會考歷屆練習區 — 110 年國中教育會考（第 1 ~ 26 題完整收錄）
 * ------------------------------------------------------------------
 * 依據官方試題本（110P_Math.pdf）建置，含圖形題目皆以高解析 SVG 向量圖或 HTML 表格呈現。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  {
    id: "110-Q01",
    year: "110",
    number: 1,
    unitId: "grade7-coordinates",
    unitName: "七下：直角坐標平面與象限",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "圖（一）的坐標平面上有 $A$、$B$、$C$、$D$ 四點。根據圖（一）中各點位置判斷，哪一個點在第二象限？",
    svg: `<svg viewBox="0 0 220 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr110-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <line x1="20" y1="85" x2="200" y2="85" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr110-1)"/>
      <line x1="110" y1="185" x2="110" y2="18" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr110-1)"/>
      <text x="202" y="89" font-size="13" font-style="italic" font-weight="bold">x</text>
      <text x="106" y="13" font-size="13" font-style="italic" font-weight="bold">y</text>
      <text x="97" y="99" font-size="12" font-style="italic" font-weight="bold">O</text>
      <circle cx="72" cy="45" r="3" fill="#2563eb"/>
      <text x="64" y="39" font-size="13" font-weight="bold" fill="#2563eb">A</text>
      <circle cx="48" cy="112" r="3" fill="#1e293b"/>
      <text x="36" y="124" font-size="13" font-weight="bold">B</text>
      <circle cx="110" cy="158" r="3" fill="#1e293b"/>
      <text x="95" y="162" font-size="13" font-weight="bold">C</text>
      <circle cx="165" cy="138" r="3" fill="#1e293b"/>
      <text x="162" y="130" font-size="13" font-weight="bold">D</text>
      <text x="92" y="196" font-size="11" fill="#475569">圖（一）</text>
    </svg>`,
    options: { A: "$A$", B: "$B$", C: "$C$", D: "$D$" },
    answer: "A",
    trapHint: "四個象限由右上角逆時針依序為第一、二、三、四象限；在坐標軸上的點（如 $C$ 點）不屬於任何象限。",
    solution: "第二象限位於 $x$ 軸負向與 $y$ 軸正向之間（左上方），由圖（一）可知 $A$ 點在第二象限（$B$ 在第三象限、$C$ 在 $y$ 軸負向上、$D$ 在第四象限），故選 <strong>(A)</strong>。"
  },
  {
    id: "110-Q02",
    year: "110",
    number: 2,
    unitId: "grade7-integers",
    unitName: "七上：整數的四則運算",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "算式 $(-8) + (-2) \\times (-3)$ 之值為何？",
    svg: "",
    options: { A: "$-14$", B: "$-2$", C: "$18$", D: "$30$" },
    answer: "B",
    trapHint: "先乘除後加減！$(-2) \\times (-3) = +6$（負負得正），切勿由左往右先算 $(-8)+(-2)$。",
    solution: "原式 $= (-8) + 6 = -2$，故選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q03",
    year: "110",
    number: 3,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "若二元一次聯立方程式 $\\begin{cases} x = 4y \\\\ 6y - x = 10 \\end{cases}$ 的解為 $x = a$，$y = b$，則 $a + b$ 之值為何？",
    svg: "",
    options: { A: "$-15$", B: "$-3$", C: "$5$", D: "$25$" },
    answer: "D",
    trapHint: "用代入消去法將 $x = 4y$ 代入第二式，算出 $y$ 後記得再代回求 $x$，最後兩者相加。",
    solution: "將 $x = 4y$ 代入 $6y - x = 10$，得 $6y - 4y = 10 \\implies 2y = 10 \\implies y = 5$，故 $x = 4 \\times 5 = 20$。因此 $a + b = 20 + 5 = 25$，選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q04",
    year: "110",
    number: 4,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：矩形與三角形面積",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（二），矩形 $ABCD$、$\\triangle BDE$ 中，$A$ 點在 $\\overline{BE}$ 上。若矩形 $ABCD$ 的面積為 $20$，$\\triangle BDE$ 的面積為 $24$，則 $\\triangle ADE$ 的面積為何？",
    svg: `<svg viewBox="0 0 210 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="65" y="105" width="85" height="65" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <polygon points="65,30 65,105 150,105" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
      <line x1="65" y1="170" x2="150" y2="105" stroke="#1e293b" stroke-width="2"/>
      <text x="50" y="109" font-size="13" font-weight="bold">A</text>
      <text x="50" y="176" font-size="13" font-weight="bold">B</text>
      <text x="155" y="176" font-size="13" font-weight="bold">C</text>
      <text x="155" y="109" font-size="13" font-weight="bold">D</text>
      <text x="61" y="24" font-size="13" font-weight="bold">E</text>
      <text x="86" y="194" font-size="11" fill="#475569">圖（二）</text>
    </svg>`,
    options: { A: "$10$", B: "$12$", C: "$14$", D: "$16$" },
    answer: "C",
    trapHint: "對角線 $\\overline{BD}$ 將矩形 $ABCD$ 平分成兩個全等的直角三角形，因此 $\\triangle ABD$ 面積為矩形面積的一半。",
    solution: "$\\triangle ABD$ 面積 $= \\frac{1}{2} \\times$ 矩形 $ABCD$ 面積 $= \\frac{1}{2} \\times 20 = 10$。<br>又 $\\triangle BDE$ 由 $\\triangle ABD$ 與 $\\triangle ADE$ 組成，故 $\\triangle ADE$ 面積 $= 24 - 10 = 14$，選 <strong>(C)</strong>。"
  },
  {
    id: "110-Q05",
    year: "110",
    number: 5,
    unitId: "grade7-integers",
    unitName: "七上：指數律",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "$5^6$ 是 $5^3$ 的多少倍？",
    svg: "",
    options: { A: "$2$", B: "$3$", C: "$25$", D: "$125$" },
    answer: "D",
    trapHint: "同底數相除是指數「相減」不是相除：$5^6 \\div 5^3 = 5^{6-3} = 5^3$，而非 $5^2$ 或 $2$。",
    solution: "$5^6 \\div 5^3 = 5^{6-3} = 5^3 = 125$，故選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q06",
    year: "110",
    number: 6,
    unitId: "grade8-roots",
    unitName: "八上：根式的四則運算",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "下列等式何者<u>不成立</u>？",
    svg: "",
    options: {
      A: "$4\\sqrt{3} + 2\\sqrt{3} = 6\\sqrt{3}$",
      B: "$4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}$",
      C: "$4\\sqrt{3} \\times 2\\sqrt{3} = 8\\sqrt{3}$",
      D: "$4\\sqrt{3} \\div 2\\sqrt{3} = 2$"
    },
    answer: "C",
    trapHint: "根式相乘時，根號外與根號外相乘、根號內與根號內相乘：$\\sqrt{3} \\times \\sqrt{3} = 3$，不能保留 $\\sqrt{3}$。",
    solution: "$4\\sqrt{3} \\times 2\\sqrt{3} = (4 \\times 2) \\times (\\sqrt{3} \\times \\sqrt{3}) = 8 \\times 3 = 24 \\neq 8\\sqrt{3}$，故 <strong>(C)</strong> 不成立。"
  },
  {
    id: "110-Q07",
    year: "110",
    number: 7,
    unitId: "grade7-coordinates",
    unitName: "七下：函數圖形與折線圖判讀",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "已知纜車從起點行駛到終點需花費 $8$ 分鐘，圖（三）表示行駛過程中纜車的海拔高度與行駛時間的關係。根據圖（三）判斷，下列敘述何者正確？",
    svg: `<svg viewBox="0 0 320 220" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr110-7" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <g stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="2,2">
        <line x1="65" y1="150" x2="290" y2="150"/><line x1="65" y1="130" x2="290" y2="130"/>
        <line x1="65" y1="110" x2="290" y2="110"/><line x1="65" y1="90" x2="290" y2="90"/>
        <line x1="65" y1="70" x2="290" y2="70"/><line x1="65" y1="50" x2="290" y2="50"/>
        <line x1="65" y1="30" x2="290" y2="30"/>
        <line x1="92" y1="20" x2="92" y2="170"/><line x1="119" y1="20" x2="119" y2="170"/>
        <line x1="146" y1="20" x2="146" y2="170"/><line x1="173" y1="20" x2="173" y2="170"/>
        <line x1="200" y1="20" x2="200" y2="170"/><line x1="227" y1="20" x2="227" y2="170"/>
        <line x1="254" y1="20" x2="254" y2="170"/><line x1="281" y1="20" x2="281" y2="170"/>
      </g>
      <line x1="58" y1="170" x2="298" y2="170" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr110-7)"/>
      <line x1="65" y1="176" x2="65" y2="14" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr110-7)"/>
      <polyline points="65,150 119,90 173,100 240.5,50 281,30" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <g font-size="10" fill="#1e293b" text-anchor="end">
        <text x="60" y="173">0</text><text x="60" y="153">50</text><text x="60" y="133">100</text>
        <text x="60" y="113">150</text><text x="60" y="93">200</text><text x="60" y="73">250</text>
        <text x="60" y="53">300</text><text x="60" y="33">350</text>
      </g>
      <g font-size="10" fill="#1e293b" text-anchor="middle">
        <text x="65" y="183">0</text><text x="92" y="183">1</text><text x="119" y="183">2</text>
        <text x="146" y="183">3</text><text x="173" y="183">4</text><text x="200" y="183">5</text>
        <text x="227" y="183">6</text><text x="254" y="183">7</text><text x="281" y="183">8</text>
      </g>
      <text x="20" y="95" font-size="11" fill="#334155" writing-mode="tb">海拔高度(公尺)</text>
      <text x="173" y="198" font-size="11" fill="#334155" text-anchor="middle">行駛時間(分)</text>
      <text x="173" y="214" font-size="11" fill="#475569" text-anchor="middle">圖（三）</text>
    </svg>`,
    options: {
      A: "終點的海拔高度比起點高 $300$ 公尺，行駛時間的前 $4$ 分鐘都在上升",
      B: "終點的海拔高度比起點高 $300$ 公尺，行駛時間的末 $4$ 分鐘都在上升",
      C: "終點的海拔高度比起點高 $350$ 公尺，行駛時間的前 $4$ 分鐘都在上升",
      D: "終點的海拔高度比起點高 $350$ 公尺，行駛時間的末 $4$ 分鐘都在上升"
    },
    answer: "B",
    trapHint: "起點（$t=0$）的海拔高度是 $50$ 公尺而非 $0$ 公尺，計算高度差須用 $350 - 50$。",
    solution: "起點高度為 $50$ 公尺、終點高度為 $350$ 公尺，故終點比起點高 $350 - 50 = 300$ 公尺。前 $4$ 分鐘在第 $2$～$4$ 分鐘有下降，末 $4$ 分鐘（第 $4$～$8$ 分鐘）持續上升，故選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q08",
    year: "110",
    number: 8,
    unitId: "grade8-poly",
    unitName: "八上：乘法公式",
    lessonLink: "../lessons/grade8-01-polynomials.html",
    stem: "利用乘法公式判斷，下列等式何者成立？",
    svg: "",
    options: {
      A: "$248^2 + 248 \\times 52 + 52^2 = 300^2$",
      B: "$248^2 - 248 \\times 48 - 48^2 = 200^2$",
      C: "$248^2 + 2 \\times 248 \\times 52 + 52^2 = 300^2$",
      D: "$248^2 - 2 \\times 248 \\times 48 - 48^2 = 200^2$"
    },
    answer: "C",
    trapHint: "和的平方公式 $(a+b)^2 = a^2 + 2ab + b^2$ 中間項有 $2$ 倍；差的平方公式 $(a-b)^2 = a^2 - 2ab + b^2$ 最後一項是 $+b^2$ 而非 $-b^2$。",
    solution: "由 $(a+b)^2 = a^2 + 2ab + b^2$，令 $a = 248, b = 52$，則 $248^2 + 2 \\times 248 \\times 52 + 52^2 = (248 + 52)^2 = 300^2$，故選 <strong>(C)</strong>。"
  },
  {
    id: "110-Q09",
    year: "110",
    number: 9,
    unitId: "grade9-stats-prob",
    unitName: "七上／九下：折線圖判讀",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "圖（四）為甲城市 $6$ 月到 $9$ 月外國旅客人數的折線圖。根據圖（四）判斷，哪一個月到甲城市的外國旅客中，旅客人數最少的國家是美國？",
    svg: `<svg viewBox="0 0 280 210" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="56,14 60,22 52,22" fill="#1e293b"/>
      <text x="64" y="22" font-size="11">日本</text>
      <circle cx="110" cy="18" r="3.5" fill="#2563eb"/>
      <text x="118" y="22" font-size="11">美國</text>
      <rect x="160" y="14.5" width="7" height="7" fill="#dc2626"/>
      <text x="171" y="22" font-size="11">英國</text>
      <g stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="2,2">
        <line x1="55" y1="50" x2="235" y2="50"/>
        <line x1="55" y1="88" x2="235" y2="88"/>
        <line x1="55" y1="126" x2="235" y2="126"/>
      </g>
      <line x1="55" y1="164" x2="235" y2="164" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="55" y1="35" x2="55" y2="164" stroke="#1e293b" stroke-width="1.5"/>
      <g font-size="11" text-anchor="end">
        <text x="48" y="54">3</text><text x="48" y="92">2</text><text x="48" y="130">1</text>
      </g>
      <text x="20" y="96" font-size="10" fill="#334155" writing-mode="tb">人數(千人)</text>
      <g font-size="11" text-anchor="middle">
        <text x="85" y="180">6</text><text x="130" y="180">7</text>
        <text x="175" y="180">8</text><text x="220" y="180">9</text>
        <text x="253" y="180">月份(月)</text>
      </g>
      <!-- 日本 ▲: (6,2.1), (7,1.7), (8,3.0), (9,2.1) -->
      <polyline points="85,84 130,99 175,50 220,84" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <polygon points="85,79 89,87 81,87" fill="#1e293b"/>
      <polygon points="130,94 134,102 126,102" fill="#1e293b"/>
      <polygon points="175,45 179,53 171,53" fill="#1e293b"/>
      <polygon points="220,79 224,87 216,87" fill="#1e293b"/>
      <!-- 美國 ●: (6,1.1), (7,3.0), (8,2.35), (9,1.7) -->
      <polyline points="85,122 130,50 175,75 220,99" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <circle cx="85" cy="122" r="3.5" fill="#2563eb"/>
      <circle cx="130" cy="50" r="3.5" fill="#2563eb"/>
      <circle cx="175" cy="75" r="3.5" fill="#2563eb"/>
      <circle cx="220" cy="99" r="3.5" fill="#2563eb"/>
      <!-- 英國 ■: (6,0.8), (7,2.3), (8,2.0), (9,2.85) -->
      <polyline points="85,134 130,77 175,88 220,56" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <rect x="81.5" y="130.5" width="7" height="7" fill="#dc2626"/>
      <rect x="126.5" y="73.5" width="7" height="7" fill="#dc2626"/>
      <rect x="171.5" y="84.5" width="7" height="7" fill="#dc2626"/>
      <rect x="216.5" y="52.5" width="7" height="7" fill="#dc2626"/>
      <text x="145" y="202" font-size="11" fill="#475569" text-anchor="middle">圖（四）</text>
    </svg>`,
    options: { A: "$6$", B: "$7$", C: "$8$", D: "$9$" },
    answer: "D",
    trapHint: "圖例中圓點「●」代表美國，注意觀察 $8$ 月與 $9$ 月折線交叉後的點位。",
    solution: "各月旅客人數最少的國家依序為：$6$ 月英國（■）、$7$ 月日本（▲）、$8$ 月英國（■）、$9$ 月美國（●），故選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q10",
    year: "110",
    number: 10,
    unitId: "grade9-circles",
    unitName: "九上：圓與扇形弧長",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "將一半徑為 $6$ 的圓形紙片，沿著兩條半徑剪開形成兩個扇形。若其中一個扇形的弧長為 $5\\pi$，則另一個扇形的圓心角度數是多少？",
    svg: "",
    options: { A: "$30$", B: "$60$", C: "$105$", D: "$210$" },
    answer: "D",
    trapHint: "先算出圓周長 $2\\pi r = 12\\pi$，題目問的是「另一個」扇形的圓心角，別算成弧長為 $5\\pi$ 那個（$150^\\circ$）。",
    solution: "圓周長 $= 2 \\times \\pi \\times 6 = 12\\pi$，另一個扇形的弧長 $= 12\\pi - 5\\pi = 7\\pi$，其圓心角 $= 360^\\circ \\times \\frac{7\\pi}{12\\pi} = 210^\\circ$，故選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q11",
    year: "110",
    number: 11,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "動物園準備了 $100$ 張刮刮樂，打算送給開幕當日的前 $100$ 位遊客每人一張，其中可刮中獎品的刮刮樂共有 $32$ 張，表（一）為獎品的種類及數量。若小柏為開幕當日的第一位遊客，且每張刮刮樂被小柏拿到的機會相等，則小柏刮中玩偶的機率為何？",
    svg: `<div class="my-2 text-center">
      <div class="text-xs text-slate-600 mb-1">表（一）</div>
      <table class="mx-auto border-collapse border border-slate-400 text-sm">
        <thead><tr class="bg-slate-100"><th class="border border-slate-400 px-4 py-1">獎品</th><th class="border border-slate-400 px-4 py-1">數量</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-400 px-4 py-1">北極熊玩偶一個</td><td class="border border-slate-400 px-4 py-1 font-semibold">1</td></tr>
          <tr><td class="border border-slate-400 px-4 py-1">獅子玩偶一個</td><td class="border border-slate-400 px-4 py-1 font-semibold">1</td></tr>
          <tr><td class="border border-slate-400 px-4 py-1">造型馬克杯一個</td><td class="border border-slate-400 px-4 py-1 font-semibold">10</td></tr>
          <tr><td class="border border-slate-400 px-4 py-1">紀念鑰匙圈一個</td><td class="border border-slate-400 px-4 py-1 font-semibold">20</td></tr>
        </tbody>
      </table>
    </div>`,
    options: { A: "$\\frac{1}{2}$", B: "$\\frac{1}{16}$", C: "$\\frac{8}{25}$", D: "$\\frac{1}{50}$" },
    answer: "D",
    trapHint: "分母是全部的刮刮樂 $100$ 張，不是有獎品的 $32$ 張！玩偶包含北極熊與獅子共 $2$ 張。",
    solution: "玩偶共有 $1 + 1 = 2$ 張，全部刮刮樂有 $100$ 張，故機率為 $\\frac{2}{100} = \\frac{1}{50}$，選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q12",
    year: "110",
    number: 12,
    unitId: "grade7-equations",
    unitName: "七下：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "美美和小儀到超市購物，且超市正在舉辦摸彩活動，單次消費金額每滿 $100$ 元可以拿到 $1$ 張摸彩券。已知美美一次購買 $5$ 盒餅乾拿到 $3$ 張摸彩券；小儀一次購買 $5$ 盒餅乾與 $1$ 個蛋糕拿到 $4$ 張摸彩券。若每盒餅乾的售價為 $x$ 元，每個蛋糕的售價為 $150$ 元，則 $x$ 的範圍為下列何者？",
    svg: "",
    options: {
      A: "$50 \\le x < 60$",
      B: "$60 \\le x < 70$",
      C: "$70 \\le x < 80$",
      D: "$80 \\le x < 90$"
    },
    answer: "B",
    trapHint: "「滿 $300$ 元但未滿 $400$ 元」才能拿到 $3$ 張，因此左邊含等號（$\\le$）、右邊不含等號（$<$）。",
    solution: "美美：$300 \\le 5x < 400 \\implies 60 \\le x < 80$。<br>小儀：$400 \\le 5x + 150 < 500 \\implies 250 \\le 5x < 350 \\implies 50 \\le x < 70$。<br>取兩者交集得 $60 \\le x < 70$，故選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q13",
    year: "110",
    number: 13,
    unitId: "grade8-sequences",
    unitName: "八下：等差數列與等差中項",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "已知 $a_1, a_2, \\ldots, a_{40}$ 為一等差數列，其中 $a_1$ 為正數，且 $a_{20} + a_{22} = 0$。判斷下列敘述何者正確？",
    svg: "",
    options: {
      A: "$a_{21} + a_{22} > 0$",
      B: "$a_{21} + a_{22} < 0$",
      C: "$a_{21} \\times a_{22} > 0$",
      D: "$a_{21} \\times a_{22} < 0$"
    },
    answer: "B",
    trapHint: "由等差中項性質可知 $a_{21} = \\frac{a_{20} + a_{22}}{2} = 0$，又 $a_1 > 0$，故數列為遞減（公差 $d < 0$）。",
    solution: "因 $a_{20} + a_{22} = 2a_{21} = 0$，得 $a_{21} = 0$。又首項 $a_1 > 0$，可知公差 $d < 0$，故 $a_{22} < 0$。<br>因此 $a_{21} + a_{22} = 0 + a_{22} < 0$（而 $a_{21} \\times a_{22} = 0$），選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q14",
    year: "110",
    number: 14,
    unitId: "grade7-integers",
    unitName: "七上：絕對值與負數運算",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "已知 $a = -\\frac{5}{223}$，$b = \\frac{6}{263}$，$c = -\\frac{7}{293}$，判斷下列各式之值何者最大？",
    svg: "",
    options: {
      A: "$|a + b + c|$",
      B: "$|a + b - c|$",
      C: "$|a - b + c|$",
      D: "$|a - b - c|$"
    },
    answer: "C",
    trapHint: "注意 $a, c$ 為負數、$b$ 為正數！要讓絕對值最大，須讓括號內所有項「同號相加」（全負或全正），避免正負抵消。",
    solution: "因 $a < 0$、$b > 0$、$c < 0$，在 $a - b + c$ 中，$a$（負）、$-b$（負）、$c$（負）三項皆為負數，沒有正負抵消，故 $|a - b + c| = |a| + |b| + |c|$ 為四者中最大，選 <strong>(C)</strong>。"
  },
  {
    id: "110-Q15",
    year: "110",
    number: 15,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：全等三角形與等腰三角形",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "已知 $\\triangle ABC$ 與 $\\triangle DEF$ 全等，$A$、$B$、$C$ 的對應點分別為 $D$、$E$、$F$，且 $E$ 點在 $\\overline{AC}$ 上，$B$、$F$、$C$、$D$ 四點共線，如圖（五）所示。若 $\\angle A = 40^\\circ$，$\\angle CED = 35^\\circ$，則下列敘述何者正確？",
    svg: `<svg viewBox="0 0 240 190" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,25 25,145 128,145" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="205,145 96,60 55,145" fill="#fef3c7" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
      <text x="76" y="20" font-size="13" font-weight="bold">A</text>
      <text x="15" y="159" font-size="13" font-weight="bold">B</text>
      <text x="50" y="160" font-size="13" font-weight="bold">F</text>
      <text x="125" y="160" font-size="13" font-weight="bold">C</text>
      <text x="204" y="160" font-size="13" font-weight="bold">D</text>
      <text x="99" y="57" font-size="13" font-weight="bold">E</text>
      <text x="102" y="182" font-size="11" fill="#475569">圖（五）</text>
    </svg>`,
    options: {
      A: "$\\overline{EF} = \\overline{EC}$，$\\overline{AE} = \\overline{FC}$",
      B: "$\\overline{EF} = \\overline{EC}$，$\\overline{AE} \\neq \\overline{FC}$",
      C: "$\\overline{EF} \\neq \\overline{EC}$，$\\overline{AE} = \\overline{FC}$",
      D: "$\\overline{EF} \\neq \\overline{EC}$，$\\overline{AE} \\neq \\overline{FC}$"
    },
    answer: "B",
    trapHint: "先由 $\\triangle CED$ 求出 $\\angle ECD = 105^\\circ$，進而得出 $\\triangle EFC$ 的兩底角皆為 $75^\\circ$；再用 $\\overline{AC} = \\overline{DF}$ 比較 $\\overline{EC}$ 與 $\\overline{CD}$。",
    solution: "由 $\\triangle ABC \\cong \\triangle DEF$ 得 $\\angle D = \\angle A = 40^\\circ$、$\\angle EFC = \\angle ACB$ 且 $\\overline{AC} = \\overline{DF}$。<br>在 $\\triangle CED$ 中，$\\angle ECD = 180^\\circ - 40^\\circ - 35^\\circ = 105^\\circ$，故 $\\angle ACB = 180^\\circ - 105^\\circ = 75^\\circ = \\angle EFC$。<br>在 $\\triangle EFC$ 中，$\\angle EFC = \\angle ECF = 75^\\circ \\implies \\overline{EF} = \\overline{EC}$。<br>又在 $\\triangle CED$ 中，$\\angle D = 40^\\circ \\neq 35^\\circ = \\angle CED \\implies \\overline{EC} \\neq \\overline{CD}$；結合 $\\overline{AE} + \\overline{EC} = \\overline{AC} = \\overline{DF} = \\overline{FC} + \\overline{CD}$，可得 $\\overline{AE} \\neq \\overline{FC}$，選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q16",
    year: "110",
    number: 16,
    unitId: "grade7-equations",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（六）為某超商促銷活動的內容，今阿賢到該超商拿相差 $4$ 元的 $2$ 種飯糰各 $1$ 個結帳時，店員說：「要不要多買 $2$ 瓶指定飲料？搭配促銷活動後 $2$ 組優惠價的金額，只比你買 $2$ 個飯糰的金額多 $30$ 元。」若阿賢只多買 $1$ 瓶指定飲料，且店員會以對消費者最便宜的方式結帳，則與原本只買 $2$ 個飯糰相比，他要多付多少元？",
    svg: `<svg viewBox="0 0 260 115" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="244" height="82" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <rect x="16" y="16" width="128" height="66" rx="18" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
      <text x="80" y="37" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">任一個飯糰</text>
      <text x="80" y="52" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">＋</text>
      <text x="80" y="69" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">一瓶指定飲料</text>
      <text x="196" y="42" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">每組優惠價</text>
      <text x="196" y="66" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">只要 <tspan font-size="20">39</tspan> 元！</text>
      <text x="130" y="108" font-size="11" fill="#475569" text-anchor="middle">圖（六）</text>
    </svg>`,
    options: { A: "$12$", B: "$13$", C: "$15$", D: "$16$" },
    answer: "B",
    trapHint: "要讓總金額最便宜，應將「較貴」的飯糰（$26$ 元）與飲料搭配成 $39$ 元優惠組，而非較便宜的 $22$ 元飯糰。",
    solution: "$2$ 組優惠價共 $39 \\times 2 = 78$ 元，故原本 $2$ 個飯糰總價為 $78 - 30 = 48$ 元。<br>因兩飯糰相差 $4$ 元，價格分別為 $22$ 元與 $26$ 元。只買 $1$ 瓶飲料時，將 $26$ 元飯糰配飲料算 $39$ 元最便宜，總價為 $39 + 22 = 61$ 元，比原本多付 $61 - 48 = 13$ 元，選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q17",
    year: "110",
    number: 17,
    unitId: "grade9-circles",
    unitName: "九上：圓與切線性質",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（七），梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，有一圓 $O$ 通過 $A$、$B$、$C$ 三點，且 $\\overline{AD}$ 與圓 $O$ 相切於 $A$ 點。若 $\\angle B = 58^\\circ$，則 $\\widehat{BC}$ 的度數為何？",
    svg: `<svg viewBox="0 0 210 200" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="105" cy="95" r="68" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="105,27 152,27 158,137 52,137" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="105" y1="27" x2="158" y2="137" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="105" cy="95" r="2.5" fill="#1e293b"/>
      <text x="108" y="92" font-size="12" font-weight="bold">O</text>
      <text x="99" y="21" font-size="13" font-weight="bold">A</text>
      <text x="155" y="24" font-size="13" font-weight="bold">D</text>
      <text x="38" y="146" font-size="13" font-weight="bold">B</text>
      <text x="161" y="146" font-size="13" font-weight="bold">C</text>
      <text x="86" y="190" font-size="11" fill="#475569">圖（七）</text>
    </svg>`,
    options: { A: "$116$", B: "$120$", C: "$122$", D: "$128$" },
    answer: "D",
    trapHint: "連接 $\\overline{OA}$，切線 $\\overline{AD} \\perp \\overline{OA}$，又 $\\overline{AD} \\parallel \\overline{BC}$，故 $\\overline{OA} \\perp \\overline{BC}$，可推得 $\\overline{AB} = \\overline{AC}$。",
    solution: "連接 $\\overline{OA}$，因 $\\overline{AD}$ 切圓 $O$ 於 $A$，故 $\\overline{OA} \\perp \\overline{AD}$；又 $\\overline{AD} \\parallel \\overline{BC}$，所以 $\\overline{OA} \\perp \\overline{BC}$。<br>由垂徑定理與對稱性可知 $\\overline{AB} = \\overline{AC}$，故 $\\angle ACB = \\angle B = 58^\\circ$，$\\angle BAC = 180^\\circ - 58^\\circ \\times 2 = 64^\\circ$。<br>因此 $\\widehat{BC} = 2\\angle BAC = 128^\\circ$，選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q18",
    year: "110",
    number: 18,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數的平移",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "若坐標平面上二次函數 $y = a(x+b)^2 + c$ 的圖形，經過平移後可與 $y = (x+3)^2$ 的圖形完全疊合，則 $a$、$b$、$c$ 的值可能為下列哪一組？",
    svg: "",
    options: {
      A: "$a = 1$，$b = 0$，$c = -2$",
      B: "$a = 2$，$b = 6$，$c = 0$",
      C: "$a = -1$，$b = -3$，$c = 0$",
      D: "$a = -2$，$b = 3$，$c = -2$"
    },
    answer: "A",
    trapHint: "圖形平移只會改變頂點位置（影響 $b, c$），不會改變拋物線的開口方向與開口大小（$a$ 值必須完全相同）。",
    solution: "兩拋物線能經由平移完全疊合，代表其二次項係數 $a$ 必須相等。$y = (x+3)^2$ 的 $a = 1$，選項中僅 <strong>(A)</strong> 滿足 $a = 1$，故選 <strong>(A)</strong>。"
  },
  {
    id: "110-Q19",
    year: "110",
    number: 19,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：線對稱與三角形內角",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（八），$\\triangle ABC$ 中，$D$、$E$、$F$ 三點分別在 $\\overline{AB}$、$\\overline{BC}$、$\\overline{AC}$ 上，且四邊形 $BEFD$ 是以 $\\overline{DE}$ 為對稱軸的線對稱圖形，四邊形 $CFDE$ 是以 $\\overline{FE}$ 為對稱軸的線對稱圖形。若 $\\angle C = 40^\\circ$，則 $\\angle DFE$ 的度數為何？",
    svg: `<svg viewBox="0 0 220 190" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,30 190,65 110,165" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="72,80 120,47 136,132 110,165" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="72" y1="80" x2="136" y2="132" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="72" y1="80" x2="120" y2="47" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="120" y1="47" x2="136" y2="132" stroke="#1e293b" stroke-width="1.5"/>
      <text x="38" y="28" font-size="13" font-weight="bold">A</text>
      <text x="106" y="180" font-size="13" font-weight="bold">B</text>
      <text x="195" y="69" font-size="13" font-weight="bold">C</text>
      <text x="56" y="84" font-size="13" font-weight="bold">D</text>
      <text x="140" y="142" font-size="13" font-weight="bold">E</text>
      <text x="118" y="42" font-size="13" font-weight="bold">F</text>
      <text x="155" y="175" font-size="11" fill="#475569">圖（八）</text>
    </svg>`,
    options: { A: "$65$", B: "$70$", C: "$75$", D: "$80$" },
    answer: "D",
    trapHint: "利用線對稱性質找出 $E$ 點處的三個角 $\\angle BED = \\angle DEF = \\angle CEF$，由平角 $180^\\circ$ 可算出每個角都是 $60^\\circ$。",
    solution: "由線對稱性質得 $\\angle EDF = \\angle C = 40^\\circ$，且 $\\angle BED = \\angle DEF$、$\\angle DEF = \\angle CEF$。<br>因 $B, E, C$ 共線，故 $\\angle BED = \\angle DEF = \\angle CEF = 180^\\circ \\div 3 = 60^\\circ$。<br>在 $\\triangle DEF$ 中，$\\angle DFE = 180^\\circ - 40^\\circ - 60^\\circ = 80^\\circ$，選 <strong>(D)</strong>。"
  },
  {
    id: "110-Q20",
    year: "110",
    number: 20,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式應用",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "已知捷立租車行有甲、乙兩個營業據點，顧客租車後當日須於營業結束前在任意一個據點還車。某日營業結束清點車輛時，發現在甲歸還的自行車比從甲出租的多 $4$ 輛。若當日從甲出租且在甲歸還的自行車為 $15$ 輛，從乙出租且在乙歸還的自行車為 $13$ 輛，則關於當日從甲、乙出租的自行車數量，下列比較何者正確？",
    svg: "",
    options: {
      A: "從甲出租的比從乙出租的多 $2$ 輛",
      B: "從甲出租的比從乙出租的少 $2$ 輛",
      C: "從甲出租的比從乙出租的多 $6$ 輛",
      D: "從甲出租的比從乙出租的少 $6$ 輛"
    },
    answer: "B",
    trapHint: "設「甲借乙還」為 $x$ 輛、「乙借甲還」為 $y$ 輛，列出甲的還車數與借車數差為 $4$ 即可。",
    solution: "設甲借乙還為 $x$ 輛、乙借甲還為 $y$ 輛。<br>在甲歸還數 $(15 + y)$ 比從甲出租數 $(15 + x)$ 多 $4$ 輛 $\\implies (15 + y) - (15 + x) = 4 \\implies y - x = 4$。<br>從甲出租數 $-$ 從乙出租數 $= (15 + x) - (13 + y) = 2 + (x - y) = 2 - 4 = -2$，故從甲出租的比從乙出租的少 $2$ 輛，選 <strong>(B)</strong>。"
  },
  {
    id: "110-Q21",
    year: "110",
    number: 21,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：多邊形內角與外角",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（九），四邊形 $ABCD$ 中，$\\angle 1$、$\\angle 2$、$\\angle 3$ 分別為 $\\angle A$、$\\angle B$、$\\angle C$ 的外角。判斷下列大小關係何者正確？",
    svg: `<svg viewBox="0 0 220 185" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="138" x2="200" y2="138" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="48" y1="138" x2="90" y2="15" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="82" y1="38" x2="145" y2="62" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="145" y1="62" x2="180" y2="138" stroke="#1e293b" stroke-width="1.8"/>
      <text x="68" y="37" font-size="13" font-weight="bold">A</text>
      <text x="92" y="34" font-size="12" font-weight="bold" fill="#2563eb">1</text>
      <text x="42" y="154" font-size="13" font-weight="bold">B</text>
      <text x="38" y="132" font-size="12" font-weight="bold" fill="#2563eb">2</text>
      <text x="176" y="154" font-size="13" font-weight="bold">C</text>
      <text x="182" y="132" font-size="12" font-weight="bold" fill="#2563eb">3</text>
      <text x="148" y="59" font-size="13" font-weight="bold">D</text>
      <text x="95" y="175" font-size="11" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "$\\angle 1 + \\angle 3 = \\angle ABC + \\angle D$",
      B: "$\\angle 1 + \\angle 3 < \\angle ABC + \\angle D$",
      C: "$\\angle 1 + \\angle 2 + \\angle 3 = 360^\\circ$",
      D: "$\\angle 1 + \\angle 2 + \\angle 3 > 360^\\circ$"
    },
    answer: "A",
    trapHint: "四邊形一組外角和為 $360^\\circ$，但題目只有三個外角 $\\angle 1 + \\angle 2 + \\angle 3$，不包含 $\\angle D$ 的外角，因此必定小於 $360^\\circ$。",
    solution: "四邊形內角和 $\\angle BAD + \\angle ABC + \\angle BCD + \\angle D = 360^\\circ$。<br>又 $\\angle 1 = 180^\\circ - \\angle BAD$、$\\angle 3 = 180^\\circ - \\angle BCD$，兩式相加得 $\\angle 1 + \\angle 3 = 360^\\circ - (\\angle BAD + \\angle BCD) = \\angle ABC + \\angle D$，故選 <strong>(A)</strong>。"
  },
  {
    id: "110-Q22",
    year: "110",
    number: 22,
    unitId: "grade7-integers",
    unitName: "七上：質因數分解與最大公因數",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "若 $a$、$b$ 為正整數，且 $a \\times b = 2^5 \\times 3^2 \\times 5$，則下列何者<u>不可能</u>為 $a$、$b$ 的最大公因數？",
    svg: "",
    options: { A: "$1$", B: "$6$", C: "$8$", D: "$12$" },
    answer: "C",
    trapHint: "若 $d$ 為 $a, b$ 的最大公因數，則 $a, b$ 皆含有因數 $d$，因此乘積 $a \\times b$ 必定是 $d^2$ 的倍數。",
    solution: "設 $\\gcd(a, b) = d$，則 $d^2$ 必為 $a \\times b = 2^5 \\times 3^2 \\times 5$ 的因數。<br>若 $d = 8 = 2^3$，則 $d^2 = 2^6$，無法整除 $2^5 \\times 3^2 \\times 5$（因 $2$ 的次方只有 $5$ 次），故 $8$ 不可能，選 <strong>(C)</strong>。"
  },
  {
    id: "110-Q23",
    year: "110",
    number: 23,
    unitId: "grade9-similarity",
    unitName: "九上：平行線截比例線段",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十），菱形 $ABCD$ 中，$E$ 點在 $\\overline{BC}$ 上，$F$ 點在 $\\overline{CD}$ 上，$G$ 點、$H$ 點在 $\\overline{AD}$ 上，且 $\\overline{AE} \\parallel \\overline{HC} \\parallel \\overline{GF}$。若 $\\overline{AH} = 8$，$\\overline{HG} = 5$，$\\overline{GD} = 4$，則下列選項中的線段，何者的長度最長？",
    svg: `<svg viewBox="0 0 210 215" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="105,22 45,105 105,188 165,105" fill="#eff6ff" fill-opacity="0.35" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="105" y1="22" x2="77" y2="149" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="133" y1="61" x2="105" y2="188" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="151" y1="86" x2="137" y2="144" stroke="#2563eb" stroke-width="1.6"/>
      <text x="101" y="16" font-size="13" font-weight="bold">A</text>
      <text x="31" y="109" font-size="13" font-weight="bold">B</text>
      <text x="101" y="203" font-size="13" font-weight="bold">C</text>
      <text x="170" y="109" font-size="13" font-weight="bold">D</text>
      <text x="64" y="159" font-size="12" font-weight="bold">E</text>
      <text x="141" y="154" font-size="12" font-weight="bold">F</text>
      <text x="155" y="85" font-size="12" font-weight="bold">G</text>
      <text x="137" y="58" font-size="12" font-weight="bold">H</text>
      <text x="148" y="205" font-size="11" fill="#475569">圖（十）</text>
    </svg>`,
    options: { A: "$\\overline{CF}$", B: "$\\overline{FD}$", C: "$\\overline{BE}$", D: "$\\overline{EC}$" },
    answer: "A",
    trapHint: "先利用平行四邊形 $AECH$ 求出 $\\overline{EC}$ 與 $\\overline{BE}$，再利用 $\\overline{HC} \\parallel \\overline{GF}$ 的比例線段性質求出 $\\overline{CF}$ 與 $\\overline{FD}$。",
    solution: "菱形邊長 $= 8 + 5 + 4 = 17$。<br>因 $\\overline{AD} \\parallel \\overline{BC}$ 且 $\\overline{AE} \\parallel \\overline{HC}$，四邊形 $AECH$ 為平行四邊形，故 $\\overline{EC} = \\overline{AH} = 8$，$\\overline{BE} = 17 - 8 = 9$。<br>又 $\\overline{HC} \\parallel \\overline{GF}$，故 $\\overline{CF} : \\overline{FD} = \\overline{HG} : \\overline{GD} = 5 : 4$，得 $\\overline{CF} = 17 \\times \\frac{5}{9} = 9\\frac{4}{9}$，$\\overline{FD} = 17 \\times \\frac{4}{9} = 7\\frac{5}{9}$。<br>比較四者可知 $\\overline{CF}$ 最長，選 <strong>(A)</strong>。"
  },
  {
    id: "110-Q24",
    year: "110",
    number: 24,
    unitId: "grade7-ratios",
    unitName: "七下：比例與速率應用",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "小文原本計畫使用甲、乙兩臺影印機於 $10:00$ 開始一起印製文件並持續到下午，但 $10:00$ 時有人正在使用乙，於是他先使用甲印製，於 $10:05$ 才開始使用乙一起印製，且到 $10:15$ 時乙印製的總張數與甲相同，到 $10:45$ 時甲、乙印製的總張數合計為 $2100$ 張。若甲、乙的印製張數與印製時間皆成正比，則依照小文原本的計畫，甲、乙印製的總張數會在哪個時間達到 $2100$ 張？",
    svg: "",
    options: { A: "$10:40$", B: "$10:41$", C: "$10:42$", D: "$10:43$" },
    answer: "C",
    trapHint: "切勿以為乙遲了 $5$ 分鐘，原本就會提早 $5$ 分鐘（$10:40$）完成！因為兩人速率不同，需先由 $10:15$ 的條件求出速率比。",
    solution: "到 $10:15$ 時，甲印了 $15$ 分、乙印了 $10$ 分且張數相同，故速率比 甲 : 乙 $= 10 : 15 = 2 : 3$。<br>設甲每分印 $2k$ 張、乙每分印 $3k$ 張。到 $10:45$ 時：$45(2k) + 40(3k) = 210k = 2100 \\implies k = 10$。<br>故甲每分 $20$ 張、乙每分 $30$ 張，一起印每分共 $50$ 張，達 $2100$ 張需 $2100 \\div 50 = 42$ 分鐘，即 $10:42$，選 <strong>(C)</strong>。"
  },
  {
    id: "110-Q25",
    year: "110",
    number: 25,
    unitId: "grade8-triangle-centers",
    unitName: "八下：尺規作圖與外角定理",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十一），銳角三角形 $ABC$ 中，$D$ 點在 $\\overline{BC}$ 上，$\\angle B = \\angle BAD = \\angle CAD$。今欲在 $\\overline{AD}$ 上找一點 $P$，使得 $\\angle APC = \\angle ADB$，以下是甲、乙兩人的作法：<br>（甲）作 $\\overline{AC}$ 的中垂線交 $\\overline{AD}$ 於 $P$ 點，則 $P$ 即為所求<br>（乙）以 $C$ 為圓心，$\\overline{CD}$ 長為半徑畫弧，交 $\\overline{AD}$ 於異於 $D$ 點的一點 $P$，則 $P$ 即為所求<br>對於甲、乙兩人的作法，下列判斷何者正確？",
    svg: `<svg viewBox="0 0 220 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="130,22 30,145 190,145" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="130" y1="22" x2="108" y2="145" stroke="#1e293b" stroke-width="1.8"/>
      <text x="126" y="16" font-size="13" font-weight="bold">A</text>
      <text x="20" y="158" font-size="13" font-weight="bold">B</text>
      <text x="103" y="160" font-size="13" font-weight="bold">D</text>
      <text x="190" y="158" font-size="13" font-weight="bold">C</text>
      <text x="95" y="172" font-size="11" fill="#475569">圖（十一）</text>
    </svg>`,
    options: { A: "兩人皆正確", B: "兩人皆錯誤", C: "甲正確，乙錯誤", D: "甲錯誤，乙正確" },
    answer: "A",
    trapHint: "設 $\\angle B = \\angle BAD = \\angle CAD = x$，利用三角形內角和與外角定理，分別檢驗甲、乙作法所得之 $\\angle APC$ 是否皆等於 $180^\\circ - 2x$。",
    solution: "設 $\\angle B = \\angle BAD = \\angle CAD = x$，則 $\\angle ADB = x + \\angle C = 180^\\circ - 2x$，且 $\\angle ADC = 2x$。<br>（甲）作 $\\overline{AC}$ 中垂線交 $\\overline{AD}$ 於 $P \\implies \\overline{PA} = \\overline{PC} \\implies \\angle PCA = x$，故 $\\angle APC = 180^\\circ - 2x = \\angle ADB$，正確。<br>（乙）因 $\\overline{CP} = \\overline{CD}$，得 $\\angle CPD = \\angle CDP = 2x$，故 $\\angle APC = 180^\\circ - 2x = \\angle ADB$，正確。<br>兩人皆正確，選 <strong>(A)</strong>。"
  },
  {
    id: "110-Q26",
    year: "110",
    number: 26,
    unitId: "grade8-triangle-centers",
    unitName: "九上：三角形的內心",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（十二），$I$ 為 $\\triangle ABC$ 的內心，有一直線通過 $I$ 點且分別與 $\\overline{AB}$、$\\overline{AC}$ 相交於 $D$ 點、$E$ 點。若 $\\overline{AD} = \\overline{DE} = 5$，$\\overline{AE} = 6$，則 $I$ 點到 $\\overline{BC}$ 的距離為何？",
    svg: `<svg viewBox="0 0 220 195" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="105,22 45,165 185,130" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="75" y1="93" x2="152" y2="86" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="110" cy="90" r="2.8" fill="#dc2626"/>
      <text x="102" y="16" font-size="13" font-weight="bold">A</text>
      <text x="34" y="176" font-size="13" font-weight="bold">B</text>
      <text x="188" y="138" font-size="13" font-weight="bold">C</text>
      <text x="61" y="96" font-size="13" font-weight="bold">D</text>
      <text x="156" y="88" font-size="13" font-weight="bold">E</text>
      <text x="107" y="106" font-size="12" font-weight="bold" fill="#dc2626">I</text>
      <text x="95" y="190" font-size="11" fill="#475569">圖（十二）</text>
    </svg>`,
    options: { A: "$\\frac{24}{11}$", B: "$\\frac{30}{11}$", C: "$2$", D: "$3$" },
    answer: "A",
    trapHint: "內心 $I$ 到三邊 $\\overline{AB}$、$\\overline{BC}$、$\\overline{AC}$ 等距離（皆為內切圓半徑 $r$），利用 $\\triangle ADE$ 面積 $= \\triangle ADI + \\triangle AEI$ 即可求 $r$。",
    solution: "設內切圓半徑為 $r$（即 $I$ 到 $\\overline{BC}$、$\\overline{AB}$、$\\overline{AC}$ 的距離皆為 $r$）。<br>$\\triangle ADE$ 為等腰三角形（$5, 5, 6$），底邊 $\\overline{AE} = 6$ 上的高為 $\\sqrt{5^2 - 3^2} = 4$，故 $\\triangle ADE$ 面積 $= \\frac{1}{2} \\times 6 \\times 4 = 12$。<br>另一方面，$\\triangle ADE$ 面積 $= \\triangle ADI + \\triangle AEI = \\frac{1}{2} \\times 5r + \\frac{1}{2} \\times 6r = \\frac{11}{2}r$。<br>因此 $\\frac{11}{2}r = 12 \\implies r = \\frac{24}{11}$，選 <strong>(A)</strong>。"
  }
]);
