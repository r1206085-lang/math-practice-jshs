/**
 * 國中教育會考歷屆練習區 — 前端互動與 localStorage 持久化引擎
 */
(function () {
  const STORAGE_KEY = "junior_math_cap_exam_state_v1";
  const MASTERY_TARGET = 2; // 連續答對 2 次標記為「已掌握」

  const bank = window.CAP_EXAM_BANK || [];
  const gradeConfig = window.CAP_GRADE_CONFIG || {};

  // ==================== 狀態讀取與保存 ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          progress: parsed.progress || {},
          history: Array.isArray(parsed.history) ? parsed.history : [],
          mistakes: parsed.mistakes || {}
        };
      }
    } catch (e) {
      console.warn("讀取 localStorage 失敗，使用初始狀態", e);
    }
    return { progress: {}, history: [], mistakes: {} };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("寫入 localStorage 失敗", e);
    }
  }

  // ==================== 運行時 UI 狀態 ====================
  let activeTab = "practice"; // "practice" | "mistakes" | "history"
  let selectedYear = Object.keys(gradeConfig)[0] || "115";
  let selectedUnit = "all";
  let checkMode = "batch"; // "batch" (交卷統一檢討) | "instant" (單題即時檢視)
  let timeLimitMinutes = 80;
  let activeQuestions = [];
  let currentAnswers = {};
  let instantRevealed = {}; // { [qId]: true }
  let openSolutions = {};   // { [qId]: true }
  let isSubmitted = false;
  let isMistakePractice = false;
  let timerInterval = null;
  let elapsedSeconds = 0;

  // 錯題本篩選狀態
  let mistakeFilterYear = "all";
  let mistakeFilterUnit = "all";
  let mistakeFilterStatus = "all"; // "all" | "needs_review" | "mastered"

  function getProgressKey() {
    return isMistakePractice ? "mistake_repractice" : `${selectedYear}__${selectedUnit}`;
  }

  function typesetMath(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise(el ? [el] : undefined).catch(() => {});
    }
  }

  // ==================== 等級換算 ====================
  function calculateGrade(year, correctCount, totalInSession) {
    const cfg = gradeConfig[year];
    if (!cfg || !cfg.thresholds) {
      return { grade: "—", badge: "無門檻設定", nextGrade: null, gap: 0, note: "" };
    }
    // 若非整回 25 題（如單元篩選或目前示範題數較少），等比例換算至 25 題規模顯示參考等級
    const scaleTotal = cfg.totalQuestions || 25;
    const equivalentCorrect = totalInSession > 0
      ? Math.round((correctCount / totalInSession) * scaleTotal)
      : 0;

    const thresholds = cfg.thresholds;
    let currentTier = thresholds[thresholds.length - 1];
    let currentIdx = thresholds.length - 1;
    for (let i = 0; i < thresholds.length; i++) {
      if (equivalentCorrect >= thresholds[i].minCorrect) {
        currentTier = thresholds[i];
        currentIdx = i;
        break;
      }
    }

    let nextTier = currentIdx > 0 ? thresholds[currentIdx - 1] : null;
    let gap = nextTier ? Math.max(1, nextTier.minCorrect - equivalentCorrect) : 0;

    return {
      grade: currentTier.grade,
      color: currentTier.color,
      badge: currentTier.badge,
      equivalentCorrect,
      scaleTotal,
      nextGrade: nextTier ? nextTier.grade : null,
      gap,
      isScaled: totalInSession !== scaleTotal,
      note: cfg.note || ""
    };
  }

  // ==================== 計時器 ====================
  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      if (isSubmitted) return;
      elapsedSeconds++;
      if (elapsedSeconds % 5 === 0) {
        persistCurrentProgress();
      }
      updateTimerDisplay();
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("exam-timer");
    if (!el) return;
    const limitSec = timeLimitMinutes * 60;
    const remain = Math.max(0, limitSec - elapsedSeconds);
    el.textContent = `⏱️ 已用 ${formatTime(elapsedSeconds)} ｜ 剩餘 ${formatTime(remain)}`;
    if (remain <= 300 && !isSubmitted) {
      el.className = "px-3 py-1.5 rounded-lg bg-rose-100 text-rose-800 font-mono text-xs sm:text-sm font-extrabold animate-pulse";
    } else {
      el.className = "px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 font-mono text-xs sm:text-sm font-bold";
    }
  }

  function persistCurrentProgress() {
    const key = getProgressKey();
    state.progress[key] = {
      answers: currentAnswers,
      elapsedSeconds,
      updatedAt: new Date().toISOString()
    };
    saveState();
  }

  // ==================== 載入題目清單 ====================
  function loadPracticeSession(restoreProgress = true) {
    isMistakePractice = false;
    isSubmitted = false;
    instantRevealed = {};
    openSolutions = {};

    activeQuestions = bank.filter(q => {
      if (q.year !== selectedYear) return false;
      if (selectedUnit !== "all" && q.unitId !== selectedUnit) return false;
      return true;
    }).sort((a, b) => a.number - b.number);

    const key = getProgressKey();
    if (restoreProgress && state.progress[key]) {
      currentAnswers = { ...(state.progress[key].answers || {}) };
      elapsedSeconds = state.progress[key].elapsedSeconds || 0;
    } else {
      currentAnswers = {};
      elapsedSeconds = 0;
    }

    renderAll();
    startTimer();
  }

  function startMistakePracticeSession(filteredList) {
    if (!filteredList.length) {
      alert("目前篩選條件下沒有可重練的錯題喔！");
      return;
    }
    activeTab = "practice";
    isMistakePractice = true;
    isSubmitted = false;
    instantRevealed = {};
    openSolutions = {};
    activeQuestions = filteredList;
    currentAnswers = {};
    elapsedSeconds = 0;

    renderAll();
    startTimer();
  }

  // ==================== 寫入／更新錯題本 ====================
  function recordAnswerOutcome(q, chosen, isCorrect) {
    const now = new Date().toISOString();
    const existing = state.mistakes[q.id];

    if (!isCorrect) {
      state.mistakes[q.id] = {
        questionId: q.id,
        year: q.year,
        unitId: q.unitId,
        unitName: q.unitName,
        wrongCount: existing ? existing.wrongCount + 1 : 1,
        correctStreak: 0,
        status: "needs_review",
        lastAttemptAt: now,
        lastChosen: chosen
      };
    } else if (existing) {
      const nextStreak = (existing.correctStreak || 0) + 1;
      existing.correctStreak = nextStreak;
      existing.lastAttemptAt = now;
      existing.lastChosen = chosen;
      if (nextStreak >= MASTERY_TARGET) {
        existing.status = "mastered";
      }
      state.mistakes[q.id] = existing;
    }
    saveState();
  }

  // ==================== 送出整份測驗 ====================
  function submitSession() {
    if (!activeQuestions.length) return;
    const unanswered = activeQuestions.filter(q => !currentAnswers[q.id]).map(q => q.number);
    if (unanswered.length > 0) {
      const ok = confirm(`還有 ${unanswered.length} 題尚未作答（第 ${unanswered.join("、")} 題）。\n確定要直接交卷結算嗎？`);
      if (!ok) return;
    }

    isSubmitted = true;
    stopTimer();

    let correctCount = 0;
    const unitMap = {};

    activeQuestions.forEach(q => {
      const chosen = currentAnswers[q.id] || "";
      const isCorrect = chosen === q.answer;
      if (isCorrect) correctCount++;

      // 紀錄錯題或錯題連勝
      if (!isMistakePractice || chosen) {
        recordAnswerOutcome(q, chosen || "未作答", isCorrect);
      }

      if (!unitMap[q.unitId]) {
        unitMap[q.unitId] = { unitName: q.unitName, lessonLink: q.lessonLink, total: 0, correct: 0 };
      }
      unitMap[q.unitId].total++;
      if (isCorrect) unitMap[q.unitId].correct++;

      openSolutions[q.id] = !isCorrect; // 答錯題自動展開詳解
    });

    const gradeResult = calculateGrade(selectedYear, correctCount, activeQuestions.length);

    // 寫入歷史成績
    state.history.unshift({
      id: "hist_" + Date.now(),
      date: new Date().toISOString(),
      mode: isMistakePractice ? "錯題重練" : (selectedUnit === "all" ? "整回練習" : "單元篩選"),
      year: isMistakePractice ? "跨屆錯題" : selectedYear,
      scopeLabel: isMistakePractice
        ? `錯題重練（${activeQuestions.length} 題）`
        : `${selectedYear} 年會考（${selectedUnit === "all" ? "全卷" : activeQuestions[0]?.unitName || ""}）`,
      total: activeQuestions.length,
      correct: correctCount,
      grade: isMistakePractice ? "複習" : gradeResult.grade,
      elapsedSeconds,
      unitStats: Object.values(unitMap)
    });

    // 清除此進度草稿
    delete state.progress[getProgressKey()];
    saveState();

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== 畫面渲染 ====================
  function renderHeaderStats() {
    const mistakesArr = Object.values(state.mistakes);
    const needReviewCount = mistakesArr.filter(m => m.status !== "mastered").length;
    const badgeEl = document.getElementById("nav-mistake-count");
    if (badgeEl) badgeEl.textContent = needReviewCount;
  }

  function renderTabs() {
    document.querySelectorAll("[data-tab-btn]").forEach(btn => {
      const t = btn.getAttribute("data-tab-btn");
      if (t === activeTab) {
        btn.className = "px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs sm:text-sm shadow transition";
      } else {
        btn.className = "px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs sm:text-sm transition";
      }
    });
  }

  function renderPracticeControls() {
    const years = Object.keys(gradeConfig).sort((a, b) => Number(b) - Number(a));
    const unitsInYear = [];
    const seen = new Set();
    bank.filter(q => q.year === selectedYear).forEach(q => {
      if (!seen.has(q.unitId)) {
        seen.add(q.unitId);
        unitsInYear.push({ id: q.unitId, name: q.unitName });
      }
    });

    const yearOptions = years.map(y =>
      `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${gradeConfig[y]?.label || y + " 年會考"}</option>`
    ).join("");

    const unitOptions = `<option value="all" ${selectedUnit === "all" ? "selected" : ""}>整回練習（全部單元）</option>` +
      unitsInYear.map(u => `<option value="${u.id}" ${selectedUnit === u.id ? "selected" : ""}>${u.name}</option>`).join("");

    return `
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">
              ${isMistakePractice ? "🔥 錯題重練模式" : "📝 選擇會考屆別與練習範圍"}
            </h2>
            <p class="text-xs text-slate-500">作答進度與錯題會自動儲存在瀏覽器中，重新整理不遺失。</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span id="exam-timer" class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 font-mono text-xs sm:text-sm font-bold">⏱️ 00:00</span>
            ${isMistakePractice ? `<button id="exit-mistake-mode" class="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 transition">返回歷屆選單</button>` : ""}
          </div>
        </div>

        ${!isMistakePractice ? `
        <div class="grid sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">會考年份／屆別</label>
            <select id="select-year" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold bg-slate-50 focus:ring-2 focus:ring-indigo-500">
              ${yearOptions}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">練習範圍（整回 / 單元）</label>
            <select id="select-unit" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold bg-slate-50 focus:ring-2 focus:ring-indigo-500">
              ${unitOptions}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">作答與批改方式</label>
            <select id="select-check-mode" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold bg-slate-50 focus:ring-2 focus:ring-indigo-500">
              <option value="batch" ${checkMode === "batch" ? "selected" : ""}>模擬考模式（交卷後統一檢討）</option>
              <option value="instant" ${checkMode === "instant" ? "selected" : ""}>單題練習（選完可立即看詳解）</option>
            </select>
          </div>
        </div>` : ""}

        <!-- 題號快速導覽列 -->
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <span class="text-xs font-bold text-slate-500 mr-1">題號跳轉：</span>
          ${activeQuestions.map((q, idx) => {
            const ans = currentAnswers[q.id];
            const showResult = isSubmitted || (checkMode === "instant" && instantRevealed[q.id]);
            let cls = "bg-slate-100 text-slate-600 border-slate-300";
            if (showResult) {
              cls = ans === q.answer
                ? "bg-emerald-500 text-white border-emerald-600"
                : "bg-rose-500 text-white border-rose-600";
            } else if (ans) {
              cls = "bg-indigo-600 text-white border-indigo-700";
            }
            return `<a href="#q-card-${q.id}" class="w-8 h-8 rounded-lg border text-xs font-bold flex items-center justify-center transition hover:scale-105 ${cls}">${isMistakePractice ? idx + 1 : q.number}</a>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderSummaryCard() {
    if (!isSubmitted) return "";

    let correctCount = 0;
    const unitMap = {};
    activeQuestions.forEach(q => {
      const ok = currentAnswers[q.id] === q.answer;
      if (ok) correctCount++;
      if (!unitMap[q.unitId]) {
        unitMap[q.unitId] = { unitName: q.unitName, lessonLink: q.lessonLink, total: 0, correct: 0 };
      }
      unitMap[q.unitId].total++;
      if (ok) unitMap[q.unitId].correct++;
    });

    const g = calculateGrade(selectedYear, correctCount, activeQuestions.length);
    const wrongList = activeQuestions.filter(q => currentAnswers[q.id] !== q.answer);

    const unitRows = Object.values(unitMap).map(u => {
      const pct = Math.round((u.correct / u.total) * 100);
      const weak = pct < 70;
      return `
        <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border ${weak ? "bg-rose-50 border-rose-200" : "bg-slate-50 border-slate-200"}">
          <div>
            <span class="text-xs sm:text-sm font-bold text-slate-900">${u.unitName}</span>
            <span class="ml-2 text-xs font-semibold ${weak ? "text-rose-700" : "text-emerald-700"}">正確率 ${pct}%（${u.correct}/${u.total}）</span>
            ${weak ? '<span class="ml-1.5 px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-bold">需加強</span>' : ""}
          </div>
          <a href="${u.lessonLink}" class="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
            📘 前往單元觀念筆記 →
          </a>
        </div>
      `;
    }).join("");

    return `
      <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-200 shadow-lg space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">📊 測驗結算成績單</span>
            <h3 class="text-2xl font-extrabold text-slate-900 mt-2">
              答對 ${correctCount} / ${activeQuestions.length} 題（正確率 ${Math.round((correctCount / activeQuestions.length) * 100)}%）
            </h3>
            <p class="text-xs text-slate-500 mt-1">實際作答時間：${formatTime(elapsedSeconds)}</p>
          </div>
          ${!isMistakePractice ? `
          <div class="text-center px-6 py-4 rounded-2xl ${g.color} shadow">
            <div class="text-xs opacity-90 font-bold">預估會考等級（${g.badge}）</div>
            <div class="text-4xl font-black mt-0.5">${g.grade}</div>
            <div class="text-[11px] mt-1 opacity-90">
              ${g.nextGrade ? `距離 ${g.nextGrade} 還差約 ${g.gap} 題` : "已達最高精熟等級！"}
            </div>
          </div>` : `
          <div class="text-center px-6 py-4 rounded-2xl bg-emerald-600 text-white shadow">
            <div class="text-xs font-bold">錯題重練完成</div>
            <div class="text-2xl font-black mt-1">${wrongList.length === 0 ? "全部答對！" : "持續進步中"}</div>
          </div>`}
        </div>

        ${!isMistakePractice && g.isScaled ? `
        <p class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
          ℹ️ <strong>等級換算說明：</strong>${g.note}（本次作答 ${activeQuestions.length} 題，系統已依比例換算為 25 題規模約 ${g.equivalentCorrect} 題進行等級預估）。
        </p>` : ""}

        <div class="space-y-2.5">
          <h4 class="font-extrabold text-slate-800 text-sm">📌 各單元作答正確率與弱點提醒：</h4>
          ${unitRows}
        </div>

        <div class="flex flex-wrap gap-3 pt-2">
          ${wrongList.length > 0 ? `
          <button id="repractice-this-wrong" class="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow transition">
            🔥 立即重練本次答錯的 ${wrongList.length} 題
          </button>` : ""}
          <button id="retry-current-session" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm transition">
            🔄 重新作答本回
          </button>
          <button id="goto-mistakes-tab" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition">
            📓 查看完整錯題本
          </button>
        </div>
      </div>
    `;
  }

  function renderQuestionsList() {
    if (!activeQuestions.length) {
      return `<div class="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">目前篩選條件下尚無題目資料。</div>`;
    }

    const cards = activeQuestions.map((q, idx) => {
      const chosen = currentAnswers[q.id] || "";
      const showFeedback = isSubmitted || (checkMode === "instant" && instantRevealed[q.id]);
      const isCorrect = chosen === q.answer;
      const showSol = !!openSolutions[q.id];

      const optButtons = ["A", "B", "C", "D"].map(optKey => {
        const selected = chosen === optKey;
        let btnStyle = "bg-white hover:bg-indigo-50 border-slate-300 text-slate-800";
        if (showFeedback) {
          if (optKey === q.answer) {
            btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400";
          } else if (selected && optKey !== q.answer) {
            btnStyle = "bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-400";
          } else {
            btnStyle = "bg-slate-50 border-slate-200 text-slate-500";
          }
        } else if (selected) {
          btnStyle = "bg-indigo-600 border-indigo-700 text-white shadow-sm";
        }

        return `
          <button type="button" data-q-id="${q.id}" data-opt="${optKey}" ${isSubmitted ? "disabled" : ""}
            class="opt-btn w-full text-left px-4 py-3 rounded-xl border-2 text-sm sm:text-base font-medium transition flex items-start gap-3 ${btnStyle}">
            <span class="font-extrabold shrink-0">(${optKey})</span>
            <span>${q.options[optKey]}</span>
          </button>
        `;
      }).join("");

      const mistakeRecord = state.mistakes[q.id];

      return `
        <article id="q-card-${q.id}" class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4 scroll-mt-24">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-extrabold">${q.year} 年會考 • 第 ${q.number} 題</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">${q.unitName}</span>
              ${mistakeRecord ? `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">曾錯 ${mistakeRecord.wrongCount} 次</span>` : ""}
            </div>
            <div class="flex items-center gap-2">
              ${checkMode === "instant" && !isSubmitted ? `
                <button type="button" data-instant-check="${q.id}" class="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">
                  ✅ 檢查此題
                </button>` : ""}
              ${showFeedback ? `
                <span class="px-3 py-1 rounded-full text-xs font-extrabold ${isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
                  ${isCorrect ? "✅ 答對了！" : `❌ 答錯（正解 ${q.answer}）`}
                </span>` : ""}
            </div>
          </div>

          <div class="text-slate-900 text-base sm:text-lg font-medium leading-relaxed">
            ${q.stem}
          </div>

          ${q.svg ? `<div class="bg-slate-50 rounded-xl p-3 border border-slate-200">${q.svg}</div>` : ""}

          <div class="grid sm:grid-cols-2 gap-2.5">
            ${optButtons}
          </div>

          <!-- 顯示 / 隱藏詳解與陷阱提示 -->
          <div class="pt-2 flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-toggle-sol="${q.id}" class="px-3.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold transition">
              ${showSol ? "▲ 隱藏詳解與陷阱提示" : "▼ 顯示詳解與陷阱提示"}
            </button>
            <a href="${q.lessonLink}" class="text-xs font-bold text-slate-500 hover:text-indigo-600 underline">
              📘 複習對應單元課程 →
            </a>
          </div>

          ${showSol ? `
            <div class="space-y-3 pt-2 border-t border-slate-100">
              <div class="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm text-amber-950">
                <strong>⚠️ 常見陷阱提示：</strong>${q.trapHint}
              </div>
              <div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
                <strong>💡 逐步詳解：</strong>${q.solution}
              </div>
            </div>` : ""}
        </article>
      `;
    }).join("");

    const submitBar = !isSubmitted ? `
      <div class="sticky bottom-4 z-30 bg-white/95 backdrop-blur rounded-2xl p-4 border-2 border-indigo-200 shadow-xl flex flex-wrap items-center justify-between gap-3">
        <div class="text-xs sm:text-sm font-bold text-slate-700">
          作答進度：<span class="text-indigo-600">${Object.keys(currentAnswers).filter(id => activeQuestions.some(q => q.id === id)).length}</span> / ${activeQuestions.length} 題
        </div>
        <div class="flex items-center gap-2">
          <button type="button" id="reset-answers-btn" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition">
            清空重填
          </button>
          <button type="button" id="submit-exam-btn" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow transition">
            📤 交卷並結算成績
          </button>
        </div>
      </div>` : "";

    return `<div class="space-y-5">${cards}${submitBar}</div>`;
  }

  function renderMistakesTab() {
    const allMistakes = Object.values(state.mistakes);
    const years = [...new Set(allMistakes.map(m => m.year))].sort((a, b) => Number(b) - Number(a));
    const units = [];
    const seenU = new Set();
    allMistakes.forEach(m => {
      if (!seenU.has(m.unitId)) {
        seenU.add(m.unitId);
        units.push({ id: m.unitId, name: m.unitName });
      }
    });

    const filtered = allMistakes.filter(m => {
      if (mistakeFilterYear !== "all" && m.year !== mistakeFilterYear) return false;
      if (mistakeFilterUnit !== "all" && m.unitId !== mistakeFilterUnit) return false;
      if (mistakeFilterStatus !== "all" && m.status !== mistakeFilterStatus) return false;
      return true;
    }).sort((a, b) => new Date(b.lastAttemptAt) - new Date(a.lastAttemptAt));

    const filteredQuestions = filtered.map(m => bank.find(q => q.id === m.questionId)).filter(Boolean);

    const rowsHtml = filtered.map(m => {
      const q = bank.find(item => item.id === m.questionId);
      if (!q) return "";
      const isMastered = m.status === "mastered";
      const dateStr = new Date(m.lastAttemptAt).toLocaleString("zh-TW", { hour12: false });
      return `
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-extrabold">${q.year} 年 • 第 ${q.number} 題</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">${q.unitName}</span>
              <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${isMastered ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}">
                ${isMastered ? "✅ 已掌握" : `⚠️ 需加強（連對 ${m.correctStreak || 0}/${MASTERY_TARGET}）`}
              </span>
            </div>
            <div class="text-xs text-slate-500">錯誤 ${m.wrongCount} 次 ｜ 最近：${dateStr}</div>
          </div>

          <div class="text-slate-900 text-sm sm:text-base font-medium">${q.stem}</div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950">
            <strong>⚠️ 陷阱提示：</strong>${q.trapHint}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="flex flex-wrap gap-2">
              <button type="button" data-repractice-one="${q.id}" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                🔄 單題重練
              </button>
              <button type="button" data-toggle-mastered="${q.id}" class="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition">
                ${isMastered ? "標記為需加強" : "標記為已掌握"}
              </button>
              <button type="button" data-remove-mistake="${q.id}" class="px-3.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition">
                🗑️ 移除錯題
              </button>
            </div>
            <a href="${q.lessonLink}" class="text-xs font-bold text-indigo-600 hover:underline">📘 複習觀念 →</a>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="space-y-6">
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">📓 個人會考錯題本（共 ${allMistakes.length} 題）</h2>
              <p class="text-xs text-slate-500">連續答對 ${MASTERY_TARGET} 次會自動標記為「已掌握」，也可隨時重新抽測。</p>
            </div>
            <button type="button" id="start-filtered-mistakes-btn" ${!filteredQuestions.length ? "disabled" : ""}
              class="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white text-xs sm:text-sm font-extrabold shadow transition">
              🔥 重練目前篩選的 ${filteredQuestions.length} 題錯題 →
            </button>
          </div>

          <div class="grid sm:grid-cols-3 gap-3">
            <select id="mf-year" class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-50">
              <option value="all">全部年份</option>
              ${years.map(y => `<option value="${y}" ${mistakeFilterYear === y ? "selected" : ""}>${y} 年會考</option>`).join("")}
            </select>
            <select id="mf-unit" class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-50">
              <option value="all">全部單元</option>
              ${units.map(u => `<option value="${u.id}" ${mistakeFilterUnit === u.id ? "selected" : ""}>${u.name}</option>`).join("")}
            </select>
            <select id="mf-status" class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-50">
              <option value="all" ${mistakeFilterStatus === "all" ? "selected" : ""}>全部狀態</option>
              <option value="needs_review" ${mistakeFilterStatus === "needs_review" ? "selected" : ""}>⚠️ 需加強</option>
              <option value="mastered" ${mistakeFilterStatus === "mastered" ? "selected" : ""}>✅ 已掌握</option>
            </select>
          </div>
        </div>

        ${filtered.length ? `<div class="space-y-4">${rowsHtml}</div>` : `
        <div class="bg-white rounded-2xl p-10 text-center border border-slate-200 text-slate-500 space-y-2">
          <div class="text-3xl">🎉</div>
          <div class="font-bold text-slate-700">目前沒有符合篩選條件的錯題！</div>
          <div class="text-xs">到「歷屆試題練習」做一回試題，答錯的題目會自動收錄到這裡。</div>
        </div>`}
      </div>
    `;
  }

  function renderHistoryTab() {
    const rows = state.history.map(h => {
      const dateStr = new Date(h.date).toLocaleString("zh-TW", { hour12: false });
      return `
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs font-bold">${h.mode}</span>
              <span class="font-extrabold text-slate-900 text-sm sm:text-base">${h.scopeLabel}</span>
            </div>
            <div class="text-xs text-slate-500">完成時間：${dateStr} ｜ 作答耗時：${formatTime(h.elapsedSeconds)}</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-sm font-extrabold text-slate-900">${h.correct} / ${h.total} 題</div>
              <div class="text-xs text-slate-500">${Math.round((h.correct / h.total) * 100)}%</div>
            </div>
            <span class="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-black text-sm">${h.grade}</span>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="space-y-6">
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">📈 歷次練習紀錄與資料備份</h2>
            <p class="text-xs text-slate-500">支援匯出 JSON 備份檔，換電腦或清除瀏覽器前可先匯出保存。</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="export-data-btn" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
              ⬇️ 匯出紀錄 (.json)
            </button>
            <label class="cursor-pointer px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
              ⬆️ 匯入紀錄
              <input type="file" id="import-data-input" accept=".json" class="hidden" />
            </label>
            <button type="button" id="clear-all-btn" class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition">
              🗑️ 清除全部紀錄
            </button>
          </div>
        </div>

        ${state.history.length ? `<div class="space-y-3">${rows}</div>` : `
        <div class="bg-white rounded-2xl p-10 text-center border border-slate-200 text-slate-500 text-sm">
          尚無交卷紀錄，完成第一次測驗後就會在這裡顯示成績與時間趨勢！
        </div>`}
      </div>
    `;
  }

  function renderAll() {
    renderHeaderStats();
    renderTabs();
    const container = document.getElementById("app-content");
    if (!container) return;

    if (activeTab === "practice") {
      container.innerHTML = renderPracticeControls() + renderSummaryCard() + renderQuestionsList();
      updateTimerDisplay();
    } else if (activeTab === "mistakes") {
      container.innerHTML = renderMistakesTab();
    } else {
      container.innerHTML = renderHistoryTab();
    }

    bindEvents();
    typesetMath(container);
  }

  // ==================== 事件綁定 ====================
  function bindEvents() {
    document.querySelectorAll("[data-tab-btn]").forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.getAttribute("data-tab-btn");
        renderAll();
      };
    });

    const selYear = document.getElementById("select-year");
    if (selYear) {
      selYear.onchange = (e) => {
        selectedYear = e.target.value;
        selectedUnit = "all";
        loadPracticeSession(true);
      };
    }

    const selUnit = document.getElementById("select-unit");
    if (selUnit) {
      selUnit.onchange = (e) => {
        selectedUnit = e.target.value;
        loadPracticeSession(true);
      };
    }

    const selMode = document.getElementById("select-check-mode");
    if (selMode) {
      selMode.onchange = (e) => {
        checkMode = e.target.value;
        renderAll();
      };
    }

    const exitMistake = document.getElementById("exit-mistake-mode");
    if (exitMistake) {
      exitMistake.onclick = () => loadPracticeSession(true);
    }

    document.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        if (isSubmitted) return;
        const qId = btn.getAttribute("data-q-id");
        const opt = btn.getAttribute("data-opt");
        currentAnswers[qId] = opt;
        persistCurrentProgress();
        renderAll();
      };
    });

    document.querySelectorAll("[data-instant-check]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-instant-check");
        if (!currentAnswers[qId]) {
          alert("請先點選一個選項 (A/B/C/D) 再檢查喔！");
          return;
        }
        const q = activeQuestions.find(item => item.id === qId);
        if (q) {
          instantRevealed[qId] = true;
          openSolutions[qId] = true;
          recordAnswerOutcome(q, currentAnswers[qId], currentAnswers[qId] === q.answer);
          renderAll();
        }
      };
    });

    document.querySelectorAll("[data-toggle-sol]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-toggle-sol");
        openSolutions[qId] = !openSolutions[qId];
        renderAll();
      };
    });

    const resetBtn = document.getElementById("reset-answers-btn");
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (!confirm("確定要清空本回目前的作答紀錄嗎？")) return;
        currentAnswers = {};
        elapsedSeconds = 0;
        instantRevealed = {};
        persistCurrentProgress();
        renderAll();
      };
    }

    const submitBtn = document.getElementById("submit-exam-btn");
    if (submitBtn) submitBtn.onclick = submitSession;

    const retryBtn = document.getElementById("retry-current-session");
    if (retryBtn) {
      retryBtn.onclick = () => {
        if (isMistakePractice) {
          startMistakePracticeSession(activeQuestions);
        } else {
          loadPracticeSession(false);
        }
      };
    }

    const repracticeWrong = document.getElementById("repractice-this-wrong");
    if (repracticeWrong) {
      repracticeWrong.onclick = () => {
        const wrongQs = activeQuestions.filter(q => currentAnswers[q.id] !== q.answer);
        startMistakePracticeSession(wrongQs);
      };
    }

    const gotoMistakes = document.getElementById("goto-mistakes-tab");
    if (gotoMistakes) {
      gotoMistakes.onclick = () => {
        activeTab = "mistakes";
        renderAll();
      };
    }

    // 錯題本頁籤事件
    const mfYear = document.getElementById("mf-year");
    if (mfYear) mfYear.onchange = (e) => { mistakeFilterYear = e.target.value; renderAll(); };
    const mfUnit = document.getElementById("mf-unit");
    if (mfUnit) mfUnit.onchange = (e) => { mistakeFilterUnit = e.target.value; renderAll(); };
    const mfStatus = document.getElementById("mf-status");
    if (mfStatus) mfStatus.onchange = (e) => { mistakeFilterStatus = e.target.value; renderAll(); };

    const startFilteredMistakes = document.getElementById("start-filtered-mistakes-btn");
    if (startFilteredMistakes) {
      startFilteredMistakes.onclick = () => {
        const list = Object.values(state.mistakes).filter(m => {
          if (mistakeFilterYear !== "all" && m.year !== mistakeFilterYear) return false;
          if (mistakeFilterUnit !== "all" && m.unitId !== mistakeFilterUnit) return false;
          if (mistakeFilterStatus !== "all" && m.status !== mistakeFilterStatus) return false;
          return true;
        }).map(m => bank.find(q => q.id === m.questionId)).filter(Boolean);
        startMistakePracticeSession(list);
      };
    }

    document.querySelectorAll("[data-repractice-one]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-repractice-one");
        const q = bank.find(item => item.id === qId);
        if (q) startMistakePracticeSession([q]);
      };
    });

    document.querySelectorAll("[data-toggle-mastered]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-toggle-mastered");
        const m = state.mistakes[qId];
        if (m) {
          m.status = m.status === "mastered" ? "needs_review" : "mastered";
          m.correctStreak = m.status === "mastered" ? MASTERY_TARGET : 0;
          saveState();
          renderAll();
        }
      };
    });

    document.querySelectorAll("[data-remove-mistake]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-remove-mistake");
        delete state.mistakes[qId];
        saveState();
        renderAll();
      };
    });

    // 歷史與匯出/匯入
    const exportBtn = document.getElementById("export-data-btn");
    if (exportBtn) {
      exportBtn.onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `cap-math-records-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      };
    }

    const importInput = document.getElementById("import-data-input");
    if (importInput) {
      importInput.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const imported = JSON.parse(ev.target.result);
            if (!imported || typeof imported !== "object") throw new Error("格式不正確");
            state = {
              progress: imported.progress || {},
              history: Array.isArray(imported.history) ? imported.history : [],
              mistakes: imported.mistakes || {}
            };
            saveState();
            alert("匯入成功！");
            renderAll();
          } catch (err) {
            alert("匯入失敗：檔案格式不是有效的 JSON 備份檔。");
          }
        };
        reader.readAsText(file);
      };
    }

    const clearBtn = document.getElementById("clear-all-btn");
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (!confirm("確定要清除所有作答進度、歷次成績與錯題本嗎？此動作無法復原。")) return;
        state = { progress: {}, history: [], mistakes: {} };
        saveState();
        loadPracticeSession(false);
      };
    }
  }

  // 初始化
  loadPracticeSession(true);
})();
