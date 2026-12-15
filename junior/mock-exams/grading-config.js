/**
 * 國中教育會考數學科 等級對照設定檔（107～115 年，參考對照／可擴充）
 * ------------------------------------------------------------------
 * 說明：
 * 1. 111～115 年會考數學科含「25 題選擇題（85%）＋ 2 題非選（15%）」；
 *    107～110 年會考數學科含「26 題選擇題（85%）＋ 2 題非選（15%）」。
 * 2. 本系統線上自動批改以「選擇題答對題數」作為即時預估基準（非選滿分情境參考門檻），
 *    實際級距仍依台師大心測中心每年公告之加權分數對照表為準，可隨時在此微調。
 */
(function () {
  const THRESHOLDS_25 = [
    { grade: "A++", minCorrect: 24, color: "bg-rose-600 text-white", badge: "精熟頂標" },
    { grade: "A+",  minCorrect: 22, color: "bg-rose-500 text-white", badge: "精熟前標" },
    { grade: "A",   minCorrect: 20, color: "bg-amber-500 text-slate-950", badge: "精熟" },
    { grade: "B++", minCorrect: 17, color: "bg-indigo-600 text-white", badge: "基礎頂標" },
    { grade: "B+",  minCorrect: 14, color: "bg-sky-600 text-white", badge: "基礎前標" },
    { grade: "B",   minCorrect: 10, color: "bg-emerald-600 text-white", badge: "基礎" },
    { grade: "C",   minCorrect: 0,  color: "bg-slate-600 text-white", badge: "待加強" }
  ];

  const THRESHOLDS_26 = [
    { grade: "A++", minCorrect: 25, color: "bg-rose-600 text-white", badge: "精熟頂標" },
    { grade: "A+",  minCorrect: 23, color: "bg-rose-500 text-white", badge: "精熟前標" },
    { grade: "A",   minCorrect: 21, color: "bg-amber-500 text-slate-950", badge: "精熟" },
    { grade: "B++", minCorrect: 18, color: "bg-indigo-600 text-white", badge: "基礎頂標" },
    { grade: "B+",  minCorrect: 15, color: "bg-sky-600 text-white", badge: "基礎前標" },
    { grade: "B",   minCorrect: 11, color: "bg-emerald-600 text-white", badge: "基礎" },
    { grade: "C",   minCorrect: 0,  color: "bg-slate-600 text-white", badge: "待加強" }
  ];

  window.CAP_GRADE_CONFIG = {
    "115": {
      label: "115 年國中教育會考（完整 25 題）",
      note: "以選擇題 25 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 25,
      thresholds: THRESHOLDS_25
    },
    "114": {
      label: "114 年國中教育會考（完整 25 題）",
      note: "以選擇題 25 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 25,
      thresholds: THRESHOLDS_25
    },
    "113": {
      label: "113 年國中教育會考（完整 25 題）",
      note: "以選擇題 25 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 25,
      thresholds: THRESHOLDS_25
    },
    "112": {
      label: "112 年國中教育會考（完整 25 題）",
      note: "以選擇題 25 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 25,
      thresholds: THRESHOLDS_25
    },
    "111": {
      label: "111 年國中教育會考（完整 25 題）",
      note: "以選擇題 25 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 25,
      thresholds: THRESHOLDS_25
    },
    "110": {
      label: "110 年國中教育會考（完整 26 題）",
      note: "以選擇題 26 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 26,
      thresholds: THRESHOLDS_26
    },
    "109": {
      label: "109 年國中教育會考（完整 26 題）",
      note: "以選擇題 26 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 26,
      thresholds: THRESHOLDS_26
    },
    "108": {
      label: "108 年國中教育會考（完整 26 題）",
      note: "以選擇題 26 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 26,
      thresholds: THRESHOLDS_26
    },
    "107": {
      label: "107 年國中教育會考（完整 26 題）",
      note: "以選擇題 26 題答對題數進行預估（參考對照門檻），僅供自我檢測參考。",
      totalQuestions: 26,
      thresholds: THRESHOLDS_26
    }
  };
})();
