/**
 * 107 年國中教育會考數學科完整 26 題題庫
 * ------------------------------------------------------------------
 * 依據 107P_Math.pdf 與 107P_Answer.pdf 建置，
 * 所有含圖形之題目皆以高解析 SVG 向量圖（或 HTML 表格）重現。
 */
window.CAP_EXAM_BANK = (window.CAP_EXAM_BANK || []).concat([
  // ==================== 107 年國中教育會考（第 1 ~ 26 題完整收錄） ====================
  {
    id: "107-Q01",
    year: "107",
    number: 1,
    unitId: "grade8-centers",
    unitName: "八下：線對稱圖形",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "下列選項中的圖形有一個為線對稱圖形，判斷此圖形為何？",
    svg: `<svg viewBox="0 0 340 80" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- (A) ≈ wave -->
      <text x="10" y="18" font-size="11" font-weight="bold">(A)</text>
      <path d="M 15,38 Q 28,28 40,38 T 65,38" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 15,52 Q 28,42 40,52 T 65,52" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      <!-- (B) 69 -->
      <text x="92" y="18" font-size="11" font-weight="bold">(B)</text>
      <g transform="translate(128,44)">
        <circle cx="-11" cy="-7" r="9" fill="none" stroke="#1e293b" stroke-width="4.5"/>
        <path d="M -20,-7 Q -20,-22 -4,-20" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="11" cy="7" r="9" fill="none" stroke="#1e293b" stroke-width="4.5"/>
        <path d="M 20,7 Q 20,22 4,20" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <!-- (C) m with arrow -->
      <text x="175" y="18" font-size="11" font-weight="bold">(C)</text>
      <path d="M 185,55 L 185,35 Q 192,26 198,38 L 198,55 M 198,38 Q 205,26 211,38 L 211,53 Q 216,60 223,50 L 229,40" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="233,34 224,38 231,45" fill="#1e293b"/>
      <!-- (D) Pisces )( with bar -->
      <text x="258" y="18" font-size="11" font-weight="bold">(D)</text>
      <g transform="translate(295,44)">
        <path d="M -16,-18 Q -2,0 -16,18" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 16,-18 Q 2,0 16,18" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      </g>
    </svg>`,
    options: {
      A: "圖 (A)",
      B: "圖 (B)",
      C: "圖 (C)",
      D: "圖 (D)"
    },
    answer: "D",
    trapHint: "選項 (B) 雖然看起來對稱，但它是「點對稱」（旋轉 $180^\\circ$ 後重合），沿任何直線對摺都無法重合；只有 (D) 沿水平或鉛直中線對摺可完全重合。",
    solution: "線對稱圖形必須能找到一條對稱軸，使圖形沿軸對摺後兩側完全重合。<br>(A)、(B)、(C) 皆無法找到對稱軸（(B) 為點對稱圖形）；(D) 具有水平與鉛直兩條對稱軸，故選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q02",
    year: "107",
    number: 2,
    unitId: "grade7-operations",
    unitName: "七上：分數加減與去括號規則",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "已知 $a = \\left(\\dfrac{3}{14} - \\dfrac{2}{15}\\right) - \\dfrac{1}{16}$，$b = \\dfrac{3}{14} - \\left(\\dfrac{2}{15} - \\dfrac{1}{16}\\right)$，$c = \\dfrac{3}{14} - \\dfrac{2}{15} - \\dfrac{1}{16}$，判斷下列敘述何者正確？",
    svg: "",
    options: {
      A: "$a = c$，$b = c$",
      B: "$a = c$，$b \\neq c$",
      C: "$a \\neq c$，$b = c$",
      D: "$a \\neq c$，$b \\neq c$"
    },
    answer: "B",
    trapHint: "去括號時若括號前面是減號「$-$」，括號內的「$-$」要變號成「$+$」；因此減法沒有結合律。",
    solution: "將 $a$、$b$ 去括號得：<br>$a = \\dfrac{3}{14} - \\dfrac{2}{15} - \\dfrac{1}{16} = c$；<br>$b = \\dfrac{3}{14} - \\dfrac{2}{15} + \\dfrac{1}{16} \\neq c$。<br>故 $a = c$ 且 $b \\neq c$，選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q03",
    year: "107",
    number: 3,
    unitId: "grade7-coordinates",
    unitName: "七下：一次函數圖形與點在線上",
    lessonLink: "../lessons/grade7-06-coordinates.html",
    stem: "已知坐標平面上，一次函數 $y = 3x + a$ 的圖形通過點 $(0, -4)$，其中 $a$ 為一數，求 $a$ 的值為何？",
    svg: "",
    options: {
      A: "$-12$",
      B: "$-4$",
      C: "$4$",
      D: "$12$"
    },
    answer: "B",
    trapHint: "圖形通過某點，代表該點的坐標 $(x, y)$ 代入函數關係式必定成立，注意 $x = 0$、$y = -4$ 別代反。",
    solution: "將點 $(0, -4)$ 代入 $y = 3x + a$，得 $-4 = 3 \\times 0 + a \\implies a = -4$，故選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q04",
    year: "107",
    number: 4,
    unitId: "grade7-integers",
    unitName: "七上：因數與倍數的應用",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "已知某文具店販售的筆記本每本售價均相等且超過 $10$ 元，小錦和小勳在此文具店分別購買若干本筆記本。若小錦購買筆記本的花費為 $36$ 元，則小勳購買筆記本的花費可能為下列何者？",
    svg: "",
    options: {
      A: "$16$ 元",
      B: "$27$ 元",
      C: "$30$ 元",
      D: "$48$ 元"
    },
    answer: "D",
    trapHint: "先找出 $36$ 大於 $10$ 的因數（$12$、$18$、$36$），代表筆記本可能的單價，再看哪個選項是其中一個單價的整數倍。",
    solution: "設筆記本每本 $p$ 元，因 $p$ 超過 $10$ 元且能整除 $36$（若單價為整數），$36$ 大於 $10$ 的因數有 $12$、$18$、$36$。<br>當每本售價為 $12$ 元時，小勳買 $4$ 本需花費 $12 \\times 4 = 48$ 元（其餘選項 $16, 27, 30$ 皆非 $12, 18, 36$ 的倍數），故選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q05",
    year: "107",
    number: 5,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "若二元一次聯立方程式 $\\begin{cases} 7x - 3y = 8 \\\\ 3x - y = 8 \\end{cases}$ 的解為 $x = a$，$y = b$，則 $a + b$ 之值為何？",
    svg: "",
    options: {
      A: "$24$",
      B: "$0$",
      C: "$-4$",
      D: "$-8$"
    },
    answer: "A",
    trapHint: "將第二式乘以 $3$ 再與第一式相減時，右邊的常數項 $8$ 也要乘以 $3$ 變成 $24$。",
    solution: "將第 2 式乘以 $3$ 得 $9x - 3y = 24$，減去第 1 式 $7x - 3y = 8$：<br>$2x = 16 \\implies x = 8$。<br>代入 $3x - y = 8$ 得 $24 - y = 8 \\implies y = 16$。<br>故 $a + b = 8 + 16 = 24$，選 <strong>(A)</strong>。"
  },
  {
    id: "107-Q06",
    year: "107",
    number: 6,
    unitId: "grade9-stats-prob",
    unitName: "九下：機率的比較",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "已知甲、乙兩袋中各裝有若干顆球，其種類與數量如表（一）所示。今阿馮打算從甲袋中抽出一顆球，小潘打算從乙袋中抽出一顆球，若甲袋中每顆球被抽出的機會相等，且乙袋中每顆球被抽出的機會相等，則下列敘述何者正確？",
    svg: `<div class="my-2 text-center text-xs text-slate-600 font-bold">表（一）</div>
    <table class="w-full max-w-xs mx-auto border-collapse border border-slate-400 text-sm text-center">
      <thead>
        <tr class="bg-slate-100">
          <th class="border border-slate-400 px-3 py-1"></th>
          <th class="border border-slate-400 px-3 py-1">甲袋</th>
          <th class="border border-slate-400 px-3 py-1">乙袋</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="border border-slate-400 px-3 py-1 font-bold">紅球</td>
          <td class="border border-slate-400 px-3 py-1">$2$ 顆</td>
          <td class="border border-slate-400 px-3 py-1">$4$ 顆</td>
        </tr>
        <tr>
          <td class="border border-slate-400 px-3 py-1 font-bold">黃球</td>
          <td class="border border-slate-400 px-3 py-1">$2$ 顆</td>
          <td class="border border-slate-400 px-3 py-1">$2$ 顆</td>
        </tr>
        <tr>
          <td class="border border-slate-400 px-3 py-1 font-bold">綠球</td>
          <td class="border border-slate-400 px-3 py-1">$1$ 顆</td>
          <td class="border border-slate-400 px-3 py-1">$4$ 顆</td>
        </tr>
        <tr class="bg-slate-50 font-bold">
          <td class="border border-slate-400 px-3 py-1">總計</td>
          <td class="border border-slate-400 px-3 py-1">$5$ 顆</td>
          <td class="border border-slate-400 px-3 py-1">$10$ 顆</td>
        </tr>
      </tbody>
    </table>`,
    options: {
      A: "阿馮抽出紅球的機率比小潘抽出紅球的機率大",
      B: "阿馮抽出紅球的機率比小潘抽出紅球的機率小",
      C: "阿馮抽出黃球的機率比小潘抽出黃球的機率大",
      D: "阿馮抽出黃球的機率比小潘抽出黃球的機率小"
    },
    answer: "C",
    trapHint: "比較機率不能只看球數，必須除以各自的「總球數」（甲袋 $5$ 顆、乙袋 $10$ 顆）。",
    solution: "紅球機率：甲袋為 $\\dfrac{2}{5} = 0.4$，乙袋為 $\\dfrac{4}{10} = 0.4$，兩者相等（A、B 錯）。<br>黃球機率：甲袋為 $\\dfrac{2}{5} = 0.4$，乙袋為 $\\dfrac{2}{10} = 0.2$，故阿馮抽出黃球的機率較大，選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q07",
    year: "107",
    number: 7,
    unitId: "grade8-roots",
    unitName: "八上：根式的乘法運算",
    lessonLink: "../lessons/grade8-02-square-roots.html",
    stem: "算式 $\\sqrt{6} \\times \\left(\\dfrac{1}{\\sqrt{3}} - 1\\right)$ 之值為何？",
    svg: "",
    options: {
      A: "$\\sqrt{2} - \\sqrt{6}$",
      B: "$\\sqrt{2} - 1$",
      C: "$2 - \\sqrt{6}$",
      D: "$1$"
    },
    answer: "A",
    trapHint: "使用分配律時，$-1$ 也要乘上 $\\sqrt{6}$；且 $\\sqrt{6} \\div \\sqrt{3} = \\sqrt{2}$，不是 $2$。",
    solution: "原式 $= \\sqrt{6} \\times \\dfrac{1}{\\sqrt{3}} - \\sqrt{6} \\times 1 = \\sqrt{\\dfrac{6}{3}} - \\sqrt{6} = \\sqrt{2} - \\sqrt{6}$，故選 <strong>(A)</strong>。"
  },
  {
    id: "107-Q08",
    year: "107",
    number: 8,
    unitId: "grade8-quadratic",
    unitName: "八上：一元二次方程式的解",
    lessonLink: "../lessons/grade8-05-quadratic-equations.html",
    stem: "若一元二次方程式 $x^2 - 8x - 3 \\times 11 = 0$ 的兩根為 $a$、$b$，且 $a > b$，則 $a - 2b$ 之值為何？",
    svg: "",
    options: {
      A: "$-25$",
      B: "$-19$",
      C: "$5$",
      D: "$17$"
    },
    answer: "D",
    trapHint: "題目已經幫你把常數項拆成 $3 \\times 11$，正好可以用十字交乘法分解為 $(x - 11)(x + 3) = 0$；代入 $a - 2b$ 時留意負負得正。",
    solution: "方程式可化為 $(x - 11)(x + 3) = 0$，解得兩根為 $11$ 與 $-3$。<br>因 $a > b$，故 $a = 11$、$b = -3$。<br>所求 $a - 2b = 11 - 2(-3) = 11 + 6 = 17$，選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q09",
    year: "107",
    number: 9,
    unitId: "grade9-circles",
    unitName: "九上：扇形面積與三角形外角",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（一），$\\triangle ABC$ 中，$D$ 為 $\\overline{BC}$ 的中點，以 $D$ 為圓心，$\\overline{BD}$ 長為半徑畫一弧交 $\\overline{AC}$ 於 $E$ 點。若 $\\angle A = 60^\\circ$，$\\angle B = 100^\\circ$，$\\overline{BC} = 4$，則扇形 $BDE$ 的面積為何？",
    svg: `<svg viewBox="0 0 230 120" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- B(35,88), C(195,88), D(115,88) midpoint, r=80? Let's make B(35,88), C(195,88), D(115,88), r=80 is too big if A is (25,22) -->
      <!-- Let B(35,88), C(205,88), D(120,88), angle B = 100 deg -> A(25,25), C=(205,88). Sector BDE: shaded -->
      <path d="M 120,88 L 35,88 A 85,85 0 0,1 55,34 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.3"/>
      <polygon points="24,25 35,88 205,88" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <text x="19" y="20" font-size="12" font-style="italic" font-weight="bold">A</text>
      <text x="27" y="102" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="116" y="102" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="202" y="102" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="53" y="29" font-size="12" font-style="italic" font-weight="bold">E</text>
      <text x="120" y="116" font-size="12" text-anchor="middle" fill="#475569">圖（一）</text>
    </svg>`,
    options: {
      A: "$\\dfrac{1}{3}\\pi$",
      B: "$\\dfrac{2}{3}\\pi$",
      C: "$\\dfrac{4}{9}\\pi$",
      D: "$\\dfrac{5}{9}\\pi$"
    },
    answer: "C",
    trapHint: "關鍵在於 $\\overline{DE} = \\overline{BD} = \\overline{DC}$，因此 $\\triangle DEC$ 是等腰三角形，進而利用外角定理求出扇形圓心角 $\\angle BDE$。",
    solution: "在 $\\triangle ABC$ 中，$\\angle C = 180^\\circ - 60^\\circ - 100^\\circ = 20^\\circ$。<br>因 $D$ 為 $\\overline{BC}$ 中點，故 $\\overline{BD} = \\overline{DC} = 2$；又 $\\overline{DE}$ 與 $\\overline{BD}$ 同為半徑，故 $\\overline{DE} = \\overline{DC} = 2$。<br>在等腰 $\\triangle DEC$ 中，$\\angle DEC = \\angle C = 20^\\circ$，由外角定理得扇形圓心角 $\\angle BDE = 20^\\circ + 20^\\circ = 40^\\circ$。<br>扇形面積 $= \\pi \\times 2^2 \\times \\dfrac{40^\\circ}{360^\\circ} = \\dfrac{4}{9}\\pi$，故選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q10",
    year: "107",
    number: 10,
    unitId: "grade7-linear",
    unitName: "七上：一元一次方程式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（二）為大興電器行的促銷活動傳單，已知促銷第一天美食牌微波爐賣出 $10$ 台，且其銷售額為 $61000$ 元。若活動期間此款微波爐總共賣出 $50$ 台，則其總銷售額為多少元？",
    svg: `<svg viewBox="0 0 240 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="10" width="210" height="130" rx="4" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="20" y="14" width="200" height="22" fill="#e2e8f0"/>
      <text x="120" y="30" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">美食牌微波爐</text>
      <rect x="65" y="42" width="110" height="44" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.2"/>
      <rect x="75" y="48" width="52" height="30" fill="#64748b"/>
      <rect x="135" y="48" width="32" height="14" fill="#1e293b"/>
      <text x="151" y="58" font-size="8" fill="#ffffff" text-anchor="middle">00:00</text>
      <text x="120" y="103" font-size="12" fill="#ffffff" text-anchor="middle">原價 <tspan text-decoration="line-through">7800</tspan> 元 【特價中】</text>
      <text x="120" y="119" font-size="12" fill="#ffffff" text-anchor="middle">限量 50 台！</text>
      <text x="120" y="135" font-size="11" fill="#fde047" font-weight="bold" text-anchor="middle">前 20 台 每台 再折 800 元</text>
      <text x="120" y="158" font-size="12" text-anchor="middle" fill="#475569">圖（二）</text>
    </svg>`,
    options: {
      A: "$305000$",
      B: "$321000$",
      C: "$329000$",
      D: "$342000$"
    },
    answer: "C",
    trapHint: "「原價 $7800$ 元」已劃掉並標示特價中，不可用 $7800$ 計算！應由第一天賣 $10$ 台的 $61000$ 元反推「前 $20$ 台折價後的單價」為 $6100$ 元。",
    solution: "第一天賣出 $10$ 台（屬於前 $20$ 台），故前 $20$ 台每台售價為 $61000 \\div 10 = 6100$ 元。<br>第 $21 \\sim 50$ 台（共 $30$ 台）未再折 $800$ 元，每台特價為 $6100 + 800 = 6900$ 元。<br>總銷售額 $= 20 \\times 6100 + 30 \\times 6900 = 122000 + 207000 = 329000$ 元，故選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q11",
    year: "107",
    number: 11,
    unitId: "grade8-centers",
    unitName: "八下：三角形全等與角度計算",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（三），五邊形 $ABCDE$ 中有一正三角形 $ACD$。若 $\\overline{AB} = \\overline{DE}$，$\\overline{BC} = \\overline{AE}$，$\\angle E = 115^\\circ$，則 $\\angle BAE$ 的度數為何？",
    svg: `<svg viewBox="0 0 210 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="105,22 32,68 55,135 155,135 178,68" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="105" y1="22" x2="55" y2="135" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="105" y1="22" x2="155" y2="135" stroke="#1e293b" stroke-width="1.3"/>
      <text x="105" y="16" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="20" y="72" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="42" y="143" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="160" y="143" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="183" y="72" font-size="12" font-style="italic" font-weight="bold">E</text>
      <text x="105" y="158" font-size="12" text-anchor="middle" fill="#475569">圖（三）</text>
    </svg>`,
    options: {
      A: "$115$",
      B: "$120$",
      C: "$125$",
      D: "$130$"
    },
    answer: "C",
    trapHint: "利用正三角形 $\\overline{AC} = \\overline{AD}$ 搭配已知條件，證明 $\\triangle ABC \\cong \\triangle DEA$（SSS），即可將 $\\angle BAC$ 轉換為 $\\angle EDA$。",
    solution: "因 $\\triangle ACD$ 為正三角形，故 $\\overline{AC} = \\overline{DA}$ 且 $\\angle CAD = 60^\\circ$。<br>又 $\\overline{AB} = \\overline{DE}$、$\\overline{BC} = \\overline{EA}$，由 SSS 全等性質得 $\\triangle ABC \\cong \\triangle DEA$，故 $\\angle BAC = \\angle EDA$。<br>在 $\\triangle DEA$ 中，$\\angle EAD + \\angle EDA = 180^\\circ - \\angle E = 180^\\circ - 115^\\circ = 65^\\circ$。<br>因此 $\\angle BAE = \\angle BAC + \\angle CAD + \\angle EAD = (\\angle EDA + \\angle EAD) + 60^\\circ = 65^\\circ + 60^\\circ = 125^\\circ$，選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q12",
    year: "107",
    number: 12,
    unitId: "grade7-integers",
    unitName: "七上：數線與相反數",
    lessonLink: "../lessons/grade7-01-integers.html",
    stem: "圖（四）為 $O$、$A$、$B$、$C$ 四點在數線上的位置圖，其中 $O$ 為原點，且 $\\overline{AC} = 1$，$\\overline{OA} = \\overline{OB}$。若 $C$ 點所表示的數為 $x$，則 $B$ 點所表示的數與下列何者相等？",
    svg: `<svg viewBox="0 0 230 75" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="28" x2="210" y2="28" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="210,28 203,25 203,31" fill="#1e293b"/>
      <circle cx="50" cy="28" r="2.6" fill="#1e293b"/>
      <text x="50" y="18" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="72" cy="28" r="2.6" fill="#1e293b"/>
      <text x="72" y="18" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">C</text>
      <text x="72" y="44" font-size="11" font-style="italic" text-anchor="middle">x</text>
      <circle cx="115" cy="28" r="2.6" fill="#1e293b"/>
      <text x="115" y="18" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">O</text>
      <text x="115" y="44" font-size="11" text-anchor="middle">0</text>
      <circle cx="180" cy="28" r="2.6" fill="#1e293b"/>
      <text x="180" y="18" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">B</text>
      <text x="115" y="66" font-size="12" text-anchor="middle" fill="#475569">圖（四）</text>
    </svg>`,
    options: {
      A: "$-(x+1)$",
      B: "$-(x-1)$",
      C: "$x+1$",
      D: "$x-1$"
    },
    answer: "B",
    trapHint: "$A$ 在 $C$ 的左邊 $1$ 單位，故 $A$ 表示 $x - 1$；又 $\\overline{OA} = \\overline{OB}$ 且分居原點兩側，故 $B$ 是 $A$ 的相反數。",
    solution: "因 $A$ 點在 $C(x)$ 的左側且 $\\overline{AC} = 1$，所以 $A$ 點表示的數為 $x - 1$。<br>又 $\\overline{OA} = \\overline{OB}$ 且 $A$、$B$ 在原點 $O$ 兩側，故 $B$ 點表示的數為 $A$ 的相反數，即 $-(x - 1)$，選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q13",
    year: "107",
    number: 13,
    unitId: "grade7-linear",
    unitName: "七下：一元一次不等式應用",
    lessonLink: "../lessons/grade7-04-linear-equations.html",
    stem: "圖（五）的宣傳單為萊克印刷公司設計與印刷卡片計價方式的說明，妮娜打算請此印刷公司設計一款母親節卡片並印刷，她再將卡片以每張 $15$ 元的價格販售。若利潤等於收入扣掉成本，且成本只考慮設計費與印刷費，則她至少需印多少張卡片，才可使得卡片全數售出後的利潤超過成本的 $2$ 成？",
    svg: `<svg viewBox="0 0 210 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="10" width="170" height="120" rx="4" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>
      <text x="105" y="30" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">萊克印刷公司</text>
      <rect x="32" y="40" width="146" height="36" rx="4" fill="#ffffff"/>
      <text x="42" y="55" font-size="10" font-weight="bold" fill="#1e293b">● 設計費 每款</text>
      <text x="115" y="70" font-size="15" font-weight="bold" font-style="italic" fill="#1e293b" text-anchor="middle">1000 元</text>
      <rect x="32" y="84" width="146" height="36" rx="4" fill="#ffffff"/>
      <text x="42" y="99" font-size="10" font-weight="bold" fill="#1e293b">● 印刷費 每張</text>
      <text x="115" y="114" font-size="15" font-weight="bold" font-style="italic" fill="#1e293b" text-anchor="middle">5 元</text>
      <text x="105" y="148" font-size="12" text-anchor="middle" fill="#475569">圖（五）</text>
    </svg>`,
    options: {
      A: "$112$",
      B: "$121$",
      C: "$134$",
      D: "$143$"
    },
    answer: "C",
    trapHint: "「利潤超過成本的 $2$ 成」意思是「利潤 $>$ 成本 $\\times 20\\%$」（而非收入 $>$ 成本 $\\times 20\\%$），列式時要注意「超過」是嚴格大於「$>$」。",
    solution: "設至少印 $x$ 張卡片。<br>成本 $= 1000 + 5x$ 元，收入 $= 15x$ 元，利潤 $= 15x - (1000 + 5x) = 10x - 1000$ 元。<br>依題意列不等式：$10x - 1000 > 0.2(1000 + 5x) \\implies 10x - 1000 > 200 + x \\implies 9x > 1200 \\implies x > 133.\\overline{3}$。<br>故至少需印 $134$ 張，選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q14",
    year: "107",
    number: 14,
    unitId: "grade8-centers",
    unitName: "八下：三角形的內心",
    lessonLink: "../lessons/grade8-07-triangle-centers.html",
    stem: "如圖（六），$I$ 點為 $\\triangle ABC$ 的內心，$D$ 點在 $\\overline{BC}$ 上，且 $\\overline{ID} \\perp \\overline{BC}$。若 $\\angle B = 44^\\circ$，$\\angle C = 56^\\circ$，則 $\\angle AID$ 的度數為何？",
    svg: `<svg viewBox="0 0 210 145" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="95,20 38,112 165,112" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="95" y1="20" x2="96" y2="83" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="96" y1="83" x2="96" y2="112" stroke="#1e293b" stroke-width="1.3"/>
      <polyline points="96,104 104,104 104,112" fill="none" stroke="#1e293b" stroke-width="1"/>
      <circle cx="96" cy="83" r="2.6" fill="#1e293b"/>
      <text x="95" y="14" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="27" y="118" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="170" y="118" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="96" y="126" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">D</text>
      <text x="84" y="86" font-size="12" font-style="italic" font-weight="bold">I</text>
      <text x="105" y="140" font-size="12" text-anchor="middle" fill="#475569">圖（六）</text>
    </svg>`,
    options: {
      A: "$174$",
      B: "$176$",
      C: "$178$",
      D: "$180$"
    },
    answer: "A",
    trapHint: "連接 $\\overline{BI}$，利用 $\\angle AIB = 90^\\circ + \\frac{1}{2}\\angle C$ 與 $\\text{Rt}\\triangle BID$ 的內角和，再以周角 $360^\\circ$ 扣掉即可。",
    solution: "連接 $\\overline{BI}$。因 $I$ 為內心，故 $\\angle AIB = 90^\\circ + \\dfrac{1}{2}\\angle C = 90^\\circ + \\dfrac{1}{2}(56^\\circ) = 118^\\circ$。<br>又 $\\angle IBD = \\dfrac{1}{2}\\angle B = 22^\\circ$，且 $\\overline{ID} \\perp \\overline{BC}$，故 $\\angle BID = 90^\\circ - 22^\\circ = 68^\\circ$。<br>由周角為 $360^\\circ$ 得 $\\angle AID = 360^\\circ - 118^\\circ - 68^\\circ = 174^\\circ$，故選 <strong>(A)</strong>。"
  },
  {
    id: "107-Q15",
    year: "107",
    number: 15,
    unitId: "grade9-3d",
    unitName: "九下：立體圖形展開圖",
    lessonLink: "../lessons/grade9-05-3d-geometry.html",
    stem: "圖（七）為一直角柱，其底面是三邊長為 $5$、$12$、$13$ 的直角三角形。若下列選項中的圖形均由三個矩形與兩個直角三角形組合而成，且其中一個為圖（七）的直角柱的展開圖，則根據圖形中標示的邊長與直角記號判斷，此展開圖為何？",
    svg: `<svg viewBox="0 0 340 215" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（七） -->
      <polygon points="240,25 320,25 305,46" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="240" y1="25" x2="240" y2="85" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="305" y1="46" x2="305" y2="106" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="320" y1="25" x2="320" y2="85" stroke="#1e293b" stroke-width="1.5"/>
      <polyline points="240,85 305,106 320,85" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <text x="280" y="20" font-size="10" font-weight="bold" text-anchor="middle">13</text>
      <text x="266" y="43" font-size="10" font-weight="bold">12</text>
      <text x="315" y="42" font-size="10" font-weight="bold">5</text>
      <text x="280" y="122" font-size="11" text-anchor="middle" fill="#475569">圖（七）</text>
      <!-- (A) -->
      <g transform="translate(10,10)">
        <text x="0" y="12" font-size="10" font-weight="bold">(A)</text>
        <rect x="8" y="25" width="32" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="40" y="25" width="16" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="56" y="25" width="35" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="40,25 56,25 51,12" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="40,63 56,63 45,76" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <text x="24" y="36" font-size="8" text-anchor="middle">12</text>
        <text x="48" y="36" font-size="8" text-anchor="middle">5</text>
        <text x="73" y="36" font-size="8" text-anchor="middle">13</text>
        <text x="42" y="21" font-size="8">5</text>
        <text x="51" y="75" font-size="8">5</text>
      </g>
      <!-- (B) -->
      <g transform="translate(115,10)">
        <text x="0" y="12" font-size="10" font-weight="bold">(B)</text>
        <rect x="8" y="25" width="32" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="40" y="25" width="16" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="56" y="25" width="35" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="56,25 91,25 84,14" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="56,63 91,63 84,74" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <text x="24" y="36" font-size="8" text-anchor="middle">12</text>
        <text x="48" y="36" font-size="8" text-anchor="middle">5</text>
        <text x="73" y="36" font-size="8" text-anchor="middle">13</text>
        <text x="90" y="21" font-size="8">5</text>
        <text x="90" y="74" font-size="8">5</text>
      </g>
      <!-- (C) -->
      <g transform="translate(10,115)">
        <text x="0" y="12" font-size="10" font-weight="bold">(C)</text>
        <rect x="8" y="25" width="32" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="40" y="25" width="16" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="56" y="25" width="35" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="8,25 40,25 40,12" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="56,63 91,63 85,74" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <text x="24" y="36" font-size="8" text-anchor="middle">12</text>
        <text x="48" y="36" font-size="8" text-anchor="middle">5</text>
        <text x="73" y="36" font-size="8" text-anchor="middle">13</text>
        <text x="43" y="21" font-size="8">5</text>
        <text x="90" y="74" font-size="8">5</text>
      </g>
      <!-- (D) -->
      <g transform="translate(115,115)">
        <text x="0" y="12" font-size="10" font-weight="bold">(D)</text>
        <rect x="8" y="25" width="32" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="40" y="25" width="16" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="56" y="25" width="35" height="38" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="8,25 40,25 40,12" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="40,63 56,63 40,76" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <text x="24" y="36" font-size="8" text-anchor="middle">12</text>
        <text x="48" y="36" font-size="8" text-anchor="middle">5</text>
        <text x="73" y="36" font-size="8" text-anchor="middle">13</text>
        <text x="43" y="21" font-size="8">5</text>
        <text x="33" y="75" font-size="8">5</text>
      </g>
    </svg>`,
    options: {
      A: "如圖 (A)",
      B: "如圖 (B)",
      C: "如圖 (C)",
      D: "如圖 (D)"
    },
    answer: "D",
    trapHint: "直角三角形的兩股為 $5$ 與 $12$，因此黏接在矩形邊長 $12$（或 $5$）上的三角形，其直角一定要夾在 $5$ 與 $12$ 之間；摺起後 $5$ 必須對到寬度為 $5$ 的矩形邊。",
    solution: "底面直角三角形的兩股為 $5$、$12$，斜邊為 $13$。<br>在 (D) 中：上方三角形以股長 $12$ 連接左側矩形，另股長 $5$ 向右摺起正好與中間寬 $5$ 的矩形貼合；下方三角形以股長 $5$ 連接中間矩形，另股長 $12$ 向左摺起正好與左側寬 $12$ 的矩形貼合。<br>(A)(B)(C) 皆有直角位置或邊長無法貼合的錯誤，故選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q16",
    year: "107",
    number: 16,
    unitId: "grade8-sequences",
    unitName: "八下：等差數列",
    lessonLink: "../lessons/grade8-06-sequences.html",
    stem: "若小舒從 $1 \\sim 50$ 的整數中挑選 $4$ 個數，使其由小到大排序後形成一等差數列，且 $4$ 個數中最小的是 $7$，則下列哪一個數不可能出現在小舒挑選的數之中？",
    svg: "",
    options: {
      A: "$20$",
      B: "$25$",
      C: "$30$",
      D: "$35$"
    },
    answer: "C",
    trapHint: "四個數為 $7, 7+d, 7+2d, 7+3d$，且最大項 $7+3d \\le 50$，由此限制正整數公差 $d$ 的最大值為 $14$。",
    solution: "設公差為正整數 $d$，四數依序為 $7, 7+d, 7+2d, 7+3d$。<br>因皆在 $1 \\sim 50$ 之間，故 $7 + 3d \\le 50 \\implies 3d \\le 43 \\implies d \\le 14$。<br>各選項減去首項 $7$ 的差分別為：<br>(A) $20 - 7 = 13$（取 $d = 13$，得 $7, 20, 33, 46$）；<br>(B) $25 - 7 = 18$（取 $d = 6$，得 $7, 13, 19, 25$）；<br>(C) $30 - 7 = 23$，$23$ 為質數無法寫成 $2d$ 或 $3d$，若 $d = 23$ 則超過 $14$，不可能；<br>(D) $35 - 7 = 28$（取 $d = 14$，得 $7, 21, 35, 49$）。<br>故選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q17",
    year: "107",
    number: 17,
    unitId: "grade7-operations",
    unitName: "七上：科學記號與大小比較",
    lessonLink: "../lessons/grade7-02-integer-operations.html",
    stem: "已知 $a = 3.1 \\times 10^{-4}$，$b = 5.2 \\times 10^{-8}$，判斷下列關於 $a - b$ 之值的敘述何者正確？",
    svg: "",
    options: {
      A: "比 $1$ 大",
      B: "介於 $0$、$1$ 之間",
      C: "介於 $-1$、$0$ 之間",
      D: "比 $-1$ 小"
    },
    answer: "B",
    trapHint: "負指數代表小數，$10^{-4} > 10^{-8}$，因此 $a > b > 0$ 且兩者皆小於 $1$，不需硬算相減即可判斷範圍。",
    solution: "$a = 0.00031$，$b = 0.000000052$，顯然 $0 < b < a < 1$，因此 $0 < a - b < 1$，即 $a - b$ 介於 $0$、$1$ 之間，故選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q18",
    year: "107",
    number: 18,
    unitId: "grade8-quadrilaterals",
    unitName: "八下：尺規作圖與四邊形內角",
    lessonLink: "../lessons/grade8-08-quadrilaterals.html",
    stem: "如圖（八），銳角三角形 $ABC$ 中，$\\overline{BC} > \\overline{AB} > \\overline{AC}$，甲、乙兩人想找一點 $P$，使得 $\\angle BPC$ 與 $\\angle A$ 互補，其作法分別如下：<br>(甲) 以 $A$ 為圓心，$\\overline{AC}$ 長為半徑畫弧交 $\\overline{AB}$ 於 $P$ 點，則 $P$ 即為所求<br>(乙) 作過 $B$ 點且與 $\\overline{AB}$ 垂直的直線 $L$，作過 $C$ 點且與 $\\overline{AC}$ 垂直的直線，交 $L$ 於 $P$ 點，則 $P$ 即為所求<br>對於甲、乙兩人的作法，下列敘述何者正確？",
    svg: `<svg viewBox="0 0 210 135" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="122,22 35,105 175,105" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="122" y="16" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="23" y="110" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="179" y="110" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="105" y="128" font-size="12" text-anchor="middle" fill="#475569">圖（八）</text>
    </svg>`,
    options: {
      A: "兩人皆正確",
      B: "兩人皆錯誤",
      C: "甲正確，乙錯誤",
      D: "甲錯誤，乙正確"
    },
    answer: "D",
    trapHint: "四邊形內角和為 $360^\\circ$，若兩個對角皆為 $90^\\circ$，則另外兩個對角（$\\angle A$ 與 $\\angle BPC$）必互補。",
    solution: "(甲) $P$ 在 $\\overline{AB}$ 上且 $\\overline{AP} = \\overline{AC}$，等腰 $\\triangle APC$ 中 $\\angle APC = \\dfrac{180^\\circ - \\angle A}{2}$，故 $\\angle BPC = 180^\\circ - \\angle APC = 90^\\circ + \\dfrac{1}{2}\\angle A$，不一定與 $\\angle A$ 互補，甲錯誤。<br>(乙) 在四邊形 $ABPC$ 中，$\\angle ABP = 90^\\circ$、$\\angle ACP = 90^\\circ$，由四邊形內角和 $360^\\circ$ 得 $\\angle BPC + \\angle A = 360^\\circ - 90^\\circ - 90^\\circ = 180^\\circ$，乙正確。<br>故選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q19",
    year: "107",
    number: 19,
    unitId: "grade9-stats-prob",
    unitName: "九下：盒狀圖與四分位數",
    lessonLink: "../lessons/grade9-04-statistics-probability.html",
    stem: "已知甲、乙兩班的學生人數相同，圖（九）為兩班某次數學小考成績的盒狀圖。若甲班、乙班學生小考成績的中位數分別為 $a$、$b$；甲班、乙班中小考成績超過 $80$ 分的學生人數分別為 $c$、$d$，則下列 $a$、$b$、$c$、$d$ 的大小關係，何者正確？",
    svg: `<svg viewBox="0 0 260 125" class="w-full max-w-sm h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Scale: 0 at x=45, 100 at x=245 (2px per point) -->
      <text x="12" y="34" font-size="11" font-weight="bold">甲班</text>
      <text x="12" y="62" font-size="11" font-weight="bold">乙班</text>
      <!-- Grid vertical dashed lines -->
      <g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2">
        <line x1="85" y1="15" x2="85" y2="78"/>
        <line x1="125" y1="15" x2="125" y2="78"/>
        <line x1="165" y1="15" x2="165" y2="78"/>
        <line x1="205" y1="15" x2="205" y2="78"/>
        <line x1="245" y1="15" x2="245" y2="78"/>
      </g>
      <!-- 甲班: min=20(85), Q1=60(165), med=76(197), Q3=83(211), max=93(231) -->
      <line x1="85" y1="24" x2="85" y2="36" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="85" y1="30" x2="165" y2="30" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="165" y="23" width="46" height="14" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="197" y1="23" x2="197" y2="37" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="211" y1="30" x2="231" y2="30" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="231" y1="24" x2="231" y2="36" stroke="#1e293b" stroke-width="1.4"/>
      <!-- 乙班: min=26(97), Q1=42(129), med=63(171), Q3=78(201), max=97(239) -->
      <line x1="97" y1="52" x2="97" y2="64" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="97" y1="58" x2="129" y2="58" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="129" y="51" width="72" height="14" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="171" y1="51" x2="171" y2="65" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="201" y1="58" x2="239" y2="58" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="239" y1="52" x2="239" y2="64" stroke="#1e293b" stroke-width="1.4"/>
      <!-- Axis -->
      <line x1="45" y1="15" x2="45" y2="78" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="45" y1="78" x2="245" y2="78" stroke="#1e293b" stroke-width="1.4"/>
      <text x="45" y="92" font-size="10" text-anchor="middle">0</text>
      <text x="85" y="92" font-size="10" text-anchor="middle">20</text>
      <text x="125" y="92" font-size="10" text-anchor="middle">40</text>
      <text x="165" y="92" font-size="10" text-anchor="middle">60</text>
      <text x="205" y="92" font-size="10" text-anchor="middle">80</text>
      <text x="245" y="92" font-size="10" text-anchor="middle">100</text>
      <text x="225" y="106" font-size="10" text-anchor="middle">成績(分)</text>
      <text x="145" y="120" font-size="12" text-anchor="middle" fill="#475569">圖（九）</text>
    </svg>`,
    options: {
      A: "$a > b$，$c > d$",
      B: "$a > b$，$c < d$",
      C: "$a < b$，$c > d$",
      D: "$a < b$，$c < d$"
    },
    answer: "A",
    trapHint: "第 $3$ 四分位數 $Q_3$ 代表「有 $25\\%$ 的人數高於或等於該分數」。觀察 $80$ 分虛線在兩班 $Q_3$ 的左側還是右側，即可比較超過 $80$ 分的人數比例。",
    solution: "由圖（九）判讀：<br>1) 甲班中位數 $a$ 介於 $60 \\sim 80$（偏近 $80$），乙班中位數 $b$ 剛過 $60$，故 $a > b$。<br>2) 甲班 $Q_3$ 在 $80$ 分右側，表示超過 $25\\%$ 的學生高於 $80$ 分；乙班 $Q_3$ 在 $80$ 分左側，表示不到 $25\\%$ 的學生高於 $80$ 分。因兩班人數相同，故 $c > d$。<br>因此選 <strong>(A)</strong>。"
  },
  {
    id: "107-Q20",
    year: "107",
    number: 20,
    unitId: "grade8-pythagorean",
    unitName: "八上：畢氏定理與特殊直角三角形",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "圖（十）的矩形 $ABCD$ 中，有一點 $E$ 在 $\\overline{AD}$ 上，今以 $\\overline{BE}$ 為摺線將 $A$ 點往右摺，如圖（十一）所示。再作過 $A$ 點且與 $\\overline{CD}$ 垂直的直線，交 $\\overline{CD}$ 於 $F$ 點，如圖（十二）所示。若 $\\overline{AB} = 6\\sqrt{3}$，$\\overline{BC} = 13$，$\\angle BEA = 60^\\circ$，則圖（十二）中 $\\overline{AF}$ 的長度為何？",
    svg: `<svg viewBox="0 0 340 120" class="w-full max-w-md h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 圖（十） -->
      <g transform="translate(15,15)">
        <rect x="0" y="0" width="76" height="65" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        <line x1="35" y1="0" x2="0" y2="65" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,2"/>
        <path d="M 10,16 Q 22,5 30,15" fill="none" stroke="#1e293b" stroke-width="1.2"/>
        <polygon points="32,18 26,15 31,11" fill="#1e293b"/>
        <text x="-8" y="-2" font-size="10" font-style="italic" font-weight="bold">A</text>
        <text x="33" y="-3" font-size="10" font-style="italic" font-weight="bold">E</text>
        <text x="77" y="-2" font-size="10" font-style="italic" font-weight="bold">D</text>
        <text x="-8" y="74" font-size="10" font-style="italic" font-weight="bold">B</text>
        <text x="77" y="74" font-size="10" font-style="italic" font-weight="bold">C</text>
        <text x="38" y="92" font-size="11" text-anchor="middle" fill="#475569">圖（十）</text>
      </g>
      <polygon points="104,48 98,44 98,52" fill="#1e293b"/>
      <!-- 圖（十一） -->
      <g transform="translate(120,15)">
        <polyline points="35,0 76,0 76,65 0,65 35,0" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        <polyline points="35,0 56,32 0,65" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/>
        <text x="33" y="-3" font-size="10" font-style="italic" font-weight="bold">E</text>
        <text x="77" y="-2" font-size="10" font-style="italic" font-weight="bold">D</text>
        <text x="-8" y="74" font-size="10" font-style="italic" font-weight="bold">B</text>
        <text x="77" y="74" font-size="10" font-style="italic" font-weight="bold">C</text>
        <text x="58" y="38" font-size="10" font-style="italic" font-weight="bold">A</text>
        <text x="38" y="92" font-size="11" text-anchor="middle" fill="#475569">圖（十一）</text>
      </g>
      <polygon points="211,48 205,44 205,52" fill="#1e293b"/>
      <!-- 圖（十二） -->
      <g transform="translate(227,15)">
        <polyline points="35,0 76,0 76,65 0,65 35,0" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        <polyline points="35,0 56,32 0,65" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/>
        <line x1="56" y1="32" x2="76" y2="32" stroke="#1e293b" stroke-width="1.3"/>
        <polyline points="71,32 71,37 76,37" fill="none" stroke="#1e293b" stroke-width="1"/>
        <text x="33" y="-3" font-size="10" font-style="italic" font-weight="bold">E</text>
        <text x="77" y="-2" font-size="10" font-style="italic" font-weight="bold">D</text>
        <text x="-8" y="74" font-size="10" font-style="italic" font-weight="bold">B</text>
        <text x="77" y="74" font-size="10" font-style="italic" font-weight="bold">C</text>
        <text x="52" y="42" font-size="10" font-style="italic" font-weight="bold">A</text>
        <text x="80" y="36" font-size="10" font-style="italic" font-weight="bold">F</text>
        <text x="38" y="92" font-size="11" text-anchor="middle" fill="#475569">圖（十二）</text>
      </g>
    </svg>`,
    options: {
      A: "$2$",
      B: "$4$",
      C: "$2\\sqrt{3}$",
      D: "$4\\sqrt{3}$"
    },
    answer: "B",
    trapHint: "摺疊前後對應角相等，因此 $\\angle DEA = 180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ$；從 $A$ 向 $\\overline{ED}$ 作高，即可利用 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 三角形求出水平距離。",
    solution: "在圖（十）的 $\\text{Rt}\\triangle ABE$ 中，$\\angle BEA = 60^\\circ$、$\\overline{AB} = 6\\sqrt{3}$，故 $\\overline{AE} = 6$，$\\overline{ED} = 13 - 6 = 7$。<br>摺疊後（圖十二），$\\angle AEB = 60^\\circ$，故 $\\angle DEA = 180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ$。<br>過 $A$ 作 $\\overline{AH} \\perp \\overline{ED}$ 於 $H$，則 $AHDF$ 為矩形（$\\overline{AF} = \\overline{HD}$）。<br>在 $\\text{Rt}\\triangle AHE$ 中，$\\angle AEH = 60^\\circ$、$\\overline{AE} = 6 \\implies \\overline{EH} = 3$，因此 $\\overline{AF} = \\overline{HD} = 7 - 3 = 4$，選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q21",
    year: "107",
    number: 21,
    unitId: "grade9-quadratic-func",
    unitName: "九下：二次函數圖形與對稱性",
    lessonLink: "../lessons/grade9-03-quadratic-functions.html",
    stem: "已知坐標平面上有一直線 $L$，其方程式為 $y + 2 = 0$，且 $L$ 與二次函數 $y = 3x^2 + a$ 的圖形相交於 $A$、$B$ 兩點；與二次函數 $y = -2x^2 + b$ 的圖形相交於 $C$、$D$ 兩點，其中 $a$、$b$ 為整數。若 $\\overline{AB} = 2$，$\\overline{CD} = 4$，則 $a + b$ 之值為何？",
    svg: "",
    options: {
      A: "$1$",
      B: "$9$",
      C: "$16$",
      D: "$24$"
    },
    answer: "A",
    trapHint: "兩個二次函數的對稱軸都是 $y$ 軸（$x = 0$），且交線 $y = -2$ 為水平線，因此 $\\overline{AB} = 2$ 代表 $A$、$B$ 的 $x$ 坐標為 $\\pm 1$。",
    solution: "直線 $L$ 為 $y = -2$。兩拋物線皆以 $y$ 軸為對稱軸：<br>1) $\\overline{AB} = 2 \\implies A, B$ 的 $x$ 坐標為 $\\pm 1$，代入 $y = 3x^2 + a$ 得 $-2 = 3(1)^2 + a \\implies a = -5$。<br>2) $\\overline{CD} = 4 \\implies C, D$ 的 $x$ 坐標為 $\\pm 2$，代入 $y = -2x^2 + b$ 得 $-2 = -2(2)^2 + b \\implies b = 6$。<br>故 $a + b = -5 + 6 = 1$，選 <strong>(A)</strong>。"
  },
  {
    id: "107-Q22",
    year: "107",
    number: 22,
    unitId: "grade9-circles",
    unitName: "九上：圓的切線與相似三角形",
    lessonLink: "../lessons/grade9-02-circles.html",
    stem: "如圖（十三），兩圓外切於 $P$ 點，且通過 $P$ 點的公切線為 $L$。過 $P$ 點作兩直線，兩直線與兩圓的交點為 $A$、$B$、$C$、$D$，其位置如圖（十三）所示。若 $\\overline{AP} = 10$，$\\overline{CP} = 9$，則下列角度關係何者正確？",
    svg: `<svg viewBox="0 0 240 155" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="145" y1="15" x2="145" y2="142" stroke="#1e293b" stroke-width="1.3"/>
      <!-- Left circle: center (95,75), r=50 -> P=(145,75) -->
      <circle cx="95" cy="75" r="50" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Right circle: center (180,75), r=35 -> P=(145,75) -->
      <circle cx="180" cy="75" r="35" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Line AB through P: A(55,45), P(145,75), B(208,96) -->
      <line x1="55" y1="45" x2="208" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <!-- Line CD through P: C(60,111), P(145,75), D(204,50) -->
      <line x1="60" y1="111" x2="204" y2="50" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="55" y1="45" x2="60" y2="111" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="208" y1="96" x2="204" y2="50" stroke="#1e293b" stroke-width="1.4"/>
      <text x="145" y="12" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">L</text>
      <text x="135" y="71" font-size="11" font-style="italic" font-weight="bold">P</text>
      <text x="45" y="45" font-size="12" font-style="italic" font-weight="bold">A</text>
      <text x="48" y="118" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="209" y="50" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="212" y="102" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="130" y="150" font-size="12" text-anchor="middle" fill="#475569">圖（十三）</text>
    </svg>`,
    options: {
      A: "$\\angle PBD > \\angle PAC$",
      B: "$\\angle PBD < \\angle PAC$",
      C: "$\\angle PBD > \\angle PDB$",
      D: "$\\angle PBD < \\angle PDB$"
    },
    answer: "D",
    trapHint: "利用公切線 $L$ 的弦切角性質可證出 $\\angle ACP = \\angle BDP$，進而得 $\\triangle APC \\sim \\triangle BPD$（對應角相等），再於 $\\triangle APC$ 中用大邊對大角判斷。",
    solution: "由公切線 $L$ 的弦切角性質及對頂角相等，得 $\\angle ACP = \\angle APL = \\angle BPL = \\angle BDP$，又 $\\angle APC = \\angle BPD$，故 $\\triangle APC \\sim \\triangle BPD$（AA 相似），且 $\\angle PBD = \\angle PAC$、$\\angle PDB = \\angle ACP$。<br>在 $\\triangle APC$ 中，已知 $\\overline{AP} = 10 > \\overline{CP} = 9$，由大邊對大角得 $\\angle ACP > \\angle PAC$。<br>因此 $\\angle PDB > \\angle PBD$，即 $\\angle PBD < \\angle PDB$，選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q23",
    year: "107",
    number: 23,
    unitId: "grade7-ratios",
    unitName: "七下：連比與比例應用",
    lessonLink: "../lessons/grade7-07-ratios.html",
    stem: "小柔想要搾果汁，她有蘋果、芭樂、柳丁三種水果，且其顆數比為 $9 : 7 : 6$。小柔搾完果汁後，蘋果、芭樂、柳丁的顆數比變為 $6 : 3 : 4$。已知小柔搾果汁時沒有使用柳丁，關於她搾果汁時另外兩種水果的使用情形，下列敘述何者正確？",
    svg: "",
    options: {
      A: "只使用蘋果",
      B: "只使用芭樂",
      C: "使用蘋果及芭樂，且使用的蘋果顆數比使用的芭樂顆數多",
      D: "使用蘋果及芭樂，且使用的芭樂顆數比使用的蘋果顆數多"
    },
    answer: "B",
    trapHint: "因為「沒有使用柳丁」，前後兩組比例中的柳丁份數代表相同的實際顆數，將柳丁的份數通分為最小公倍數 $12$ 即可直接比較。",
    solution: "因沒有使用柳丁，柳丁前後數量相同，將兩組連比中的柳丁皆化為 $[6, 4] = 12$：<br>搾汁前：蘋果 $:$ 芭樂 $:$ 柳丁 $= 9 : 7 : 6 = 18 : 14 : 12$；<br>搾汁後：蘋果 $:$ 芭樂 $:$ 柳丁 $= 6 : 3 : 4 = 18 : 9 : 12$。<br>可見蘋果前後皆為 $18$ 份（未使用），只有芭樂從 $14$ 份減少為 $9$ 份，故選 <strong>(B)</strong>。"
  },
  {
    id: "107-Q24",
    year: "107",
    number: 24,
    unitId: "grade9-similarity",
    unitName: "九上：相似三角形面積比",
    lessonLink: "../lessons/grade9-01-similarity.html",
    stem: "如圖（十四），$\\triangle ABC$、$\\triangle FGH$ 中，$D$、$E$ 兩點分別在 $\\overline{AB}$、$\\overline{AC}$ 上，$F$ 點在 $\\overline{DE}$ 上，$G$、$H$ 兩點在 $\\overline{BC}$ 上，且 $\\overline{DE} \\parallel \\overline{BC}$，$\\overline{FG} \\parallel \\overline{AB}$，$\\overline{FH} \\parallel \\overline{AC}$。若 $\\overline{BG} : \\overline{GH} : \\overline{HC} = 4 : 6 : 5$，則 $\\triangle ADE$ 與 $\\triangle FGH$ 的面積比為何？",
    svg: `<svg viewBox="0 0 190 165" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="95,20 35,130 155,130" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- D(67,71), E(123,71), F(91,71) -->
      <line x1="67" y1="71" x2="123" y2="71" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="91" y1="71" x2="59" y2="130" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="91" y1="71" x2="123" y2="130" stroke="#1e293b" stroke-width="1.4"/>
      <text x="95" y="14" font-size="12" font-style="italic" font-weight="bold" text-anchor="middle">A</text>
      <text x="53" y="75" font-size="12" font-style="italic" font-weight="bold">D</text>
      <text x="89" y="66" font-size="12" font-style="italic" font-weight="bold">F</text>
      <text x="128" y="75" font-size="12" font-style="italic" font-weight="bold">E</text>
      <text x="23" y="135" font-size="12" font-style="italic" font-weight="bold">B</text>
      <text x="56" y="144" font-size="12" font-style="italic" font-weight="bold">G</text>
      <text x="120" y="144" font-size="12" font-style="italic" font-weight="bold">H</text>
      <text x="160" y="135" font-size="12" font-style="italic" font-weight="bold">C</text>
      <text x="95" y="160" font-size="12" text-anchor="middle" fill="#475569">圖（十四）</text>
    </svg>`,
    options: {
      A: "$2 : 1$",
      B: "$3 : 2$",
      C: "$5 : 2$",
      D: "$9 : 4$"
    },
    answer: "D",
    trapHint: "利用平行四邊形對邊相等算出 $\\overline{DE} = \\overline{BG} + \\overline{HC} = 9k$，再與 $\\overline{GH} = 6k$ 取「平方比」即為面積比。",
    solution: "設 $\\overline{BG} = 4k$、$\\overline{GH} = 6k$、$\\overline{HC} = 5k$。<br>因 $\\overline{DE} \\parallel \\overline{BC}$、$\\overline{FG} \\parallel \\overline{AB}$、$\\overline{FH} \\parallel \\overline{AC}$，故四邊形 $DBGF$ 與 $EFHC$ 皆為平行四邊形，得 $\\overline{DF} = \\overline{BG} = 4k$、$\\overline{FE} = \\overline{HC} = 5k$，所以 $\\overline{DE} = 4k + 5k = 9k$。<br>又 $\\triangle ADE \\sim \\triangle FGH$（AA 相似），面積比等於對應底邊的平方比 $= 9^2 : 6^2 = 81 : 36 = 9 : 4$，故選 <strong>(D)</strong>。"
  },
  {
    id: "107-Q25",
    year: "107",
    number: 25,
    unitId: "grade7-simultaneous",
    unitName: "七下：二元一次聯立方程式應用",
    lessonLink: "../lessons/grade7-05-simultaneous-equations.html",
    stem: "某商店將巧克力包裝成方形、圓形禮盒出售，且每盒方形禮盒的價錢相同，每盒圓形禮盒的價錢相同。阿郁原先想購買 $3$ 盒方形禮盒和 $7$ 盒圓形禮盒，但他身上的錢會不足 $240$ 元，如果改成購買 $7$ 盒方形禮盒和 $3$ 盒圓形禮盒，他身上的錢會剩下 $240$ 元。若阿郁最後購買 $10$ 盒方形禮盒，則他身上的錢會剩下多少元？",
    svg: "",
    options: {
      A: "$360$",
      B: "$480$",
      C: "$600$",
      D: "$720$"
    },
    answer: "C",
    trapHint: "將兩個條件式相加與相減，可直接消去原本的錢數 $M$ 或求出兩禮盒單價差 $y - x = 120$，不必真的解出 $x$ 和 $y$。",
    solution: "設方形禮盒每盒 $x$ 元、圓形禮盒每盒 $y$ 元，阿郁原有 $M$ 元。<br>$\\begin{cases} 3x + 7y = M + 240 \\\\ 7x + 3y = M - 240 \\end{cases}$<br>兩式相加得 $10x + 10y = 2M \\implies M = 5x + 5y$；<br>兩式相減得 $-4x + 4y = 480 \\implies y - x = 120 \\implies y = x + 120$。<br>代入 $M = 5x + 5(x + 120) = 10x + 600$。故買 $10$ 盒方形禮盒後剩下 $600$ 元，選 <strong>(C)</strong>。"
  },
  {
    id: "107-Q26",
    year: "107",
    number: 26,
    unitId: "grade8-pythagorean",
    unitName: "八上：中垂線性質與畢氏定理",
    lessonLink: "../lessons/grade8-03-pythagorean.html",
    stem: "如圖（十五），坐標平面上，$A$、$B$ 兩點分別為圓 $P$ 與 $x$ 軸、$y$ 軸的交點，有一直線 $L$ 通過 $P$ 點且與 $\\overline{AB}$ 垂直，$C$ 點為 $L$ 與 $y$ 軸的交點。若 $A$、$B$、$C$ 的坐標分別為 $(a, 0)$、$(0, 4)$、$(0, -5)$，其中 $a < 0$，則 $a$ 的值為何？",
    svg: `<svg viewBox="0 0 210 175" class="w-full max-w-xs h-auto mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- O(125,75), B(125,35), C(125,125), A(50,75) -->
      <circle cx="95" cy="80" r="56" fill="none" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="25" y1="75" x2="185" y2="75" stroke="#1e293b" stroke-width="1.4"/>
      <polygon points="185,75 178,72 178,78" fill="#1e293b"/>
      <line x1="125" y1="150" x2="125" y2="12" stroke="#1e293b" stroke-width="1.4"/>
      <polygon points="125,12 122,19 128,19" fill="#1e293b"/>
      <!-- AB chord -->
      <line x1="48" y1="75" x2="125" y2="35" stroke="#1e293b" stroke-width="1.3"/>
      <!-- L perpendicular bisector through P and C -->
      <line x1="72" y1="22" x2="140" y2="152" stroke="#1e293b" stroke-width="1.3"/>
      <circle cx="95" cy="80" r="2.5" fill="#1e293b"/>
      <circle cx="48" cy="75" r="2.5" fill="#1e293b"/>
      <circle cx="125" cy="35" r="2.5" fill="#1e293b"/>
      <circle cx="125" cy="125" r="2.5" fill="#1e293b"/>
      <text x="188" y="79" font-size="11" font-style="italic" font-weight="bold">x</text>
      <text x="120" y="10" font-size="11" font-style="italic" font-weight="bold">y</text>
      <text x="64" y="24" font-size="11" font-style="italic" font-weight="bold">L</text>
      <text x="36" y="73" font-size="11" font-style="italic" font-weight="bold">A</text>
      <text x="130" y="34" font-size="11" font-style="italic" font-weight="bold">B</text>
      <text x="131" y="128" font-size="11" font-style="italic" font-weight="bold">C</text>
      <text x="84" y="92" font-size="11" font-style="italic" font-weight="bold">P</text>
      <text x="105" y="168" font-size="12" text-anchor="middle" fill="#475569">圖（十五）</text>
    </svg>`,
    options: {
      A: "$-2\\sqrt{14}$",
      B: "$-2\\sqrt{5}$",
      C: "$-8$",
      D: "$-7$"
    },
    answer: "A",
    trapHint: "「過圓心 $P$ 且垂直弦 $\\overline{AB}$」的直線 $L$ 就是 $\\overline{AB}$ 的中垂線；中垂線上任一點到兩端點等距，故 $\\overline{CA} = \\overline{CB}$。",
    solution: "因 $L$ 過圓心 $P$ 且垂直弦 $\\overline{AB}$，由垂徑定理知 $L$ 為 $\\overline{AB}$ 的中垂線。<br>$C(0, -5)$ 在 $L$ 上，故 $\\overline{CA} = \\overline{CB} = 4 - (-5) = 9$。<br>在 $\\text{Rt}\\triangle AOC$ 中，$\\overline{OC} = 5$、$\\overline{CA} = 9$，由畢氏定理得 $\\overline{OA} = \\sqrt{9^2 - 5^2} = \\sqrt{56} = 2\\sqrt{14}$。<br>因 $a < 0$，故 $a = -2\\sqrt{14}$，選 <strong>(A)</strong>。"
  }
]);
