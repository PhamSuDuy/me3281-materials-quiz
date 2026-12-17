(function () {
  "use strict";

  const STORAGE_WRONG_KEY = "cnmt_quiz_wrong_stats_v1";
  const STORAGE_BOOKMARK_KEY = "cnmt_quiz_bookmarks_v1";
  const EXAM_QUESTION_COUNT = 50;
  const EXAM_DURATION_SECONDS = 45 * 60;
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    bank: [],
    chapters: [],
    topics: [],
    wrongStats: {},
    bookmarks: new Set(),
    activeScreen: "setup",
    mode: "practice",
    sessionQuestions: [],
    answers: [],
    currentIndex: 0,
    startedAt: 0,
    elapsedSeconds: 0,
    remainingSeconds: 0,
    timerId: null,
    submitted: false,
    reviewFilter: "wrong",
    handbookChapter: "all",
    handbookQuery: ""
  };

  const dom = {
    navTabs: Array.from(document.querySelectorAll(".nav-tab")),
    btnHome: document.getElementById("btn-home"),

    screenSetup: document.getElementById("screen-setup"),
    screenQuiz: document.getElementById("screen-quiz"),
    screenSummary: document.getElementById("screen-summary"),
    screenHandbook: document.getElementById("screen-handbook"),
    screenCalc: document.getElementById("screen-calc"),

    totalBankBadge: document.getElementById("total-bank-badge"),
    weakCountBadge: document.getElementById("weak-count-badge"),
    bookmarkCountBadge: document.getElementById("bookmark-count-badge"),
    topicSection: document.getElementById("topic-section"),
    chapterQuickBar: document.getElementById("chapter-quick-bar"),
    topicList: document.getElementById("topic-list"),
    countGroup: document.getElementById("count-group"),
    questionCount: document.getElementById("question-count"),
    optShuffleQuestions: document.getElementById("opt-shuffle-questions"),
    optShuffleOptions: document.getElementById("opt-shuffle-options"),
    selectedCountText: document.getElementById("selected-count-text"),
    btnClearStats: document.getElementById("btn-clear-stats"),
    btnSelectAll: document.getElementById("btn-select-all"),
    btnDeselectAll: document.getElementById("btn-deselect-all"),
    btnStart: document.getElementById("btn-start"),

    qIndex: document.getElementById("q-index"),
    qTotal: document.getElementById("q-total"),
    qModeLabel: document.getElementById("q-mode-label"),
    timerDisplay: document.getElementById("timer-display"),
    btnSubmitExam: document.getElementById("btn-submit-exam"),
    progressBarFill: document.getElementById("progress-bar-fill"),
    qChapter: document.getElementById("q-chapter"),
    qTopic: document.getElementById("q-topic"),
    qSourceId: document.getElementById("q-source-id"),
    btnBookmark: document.getElementById("btn-bookmark"),
    qText: document.getElementById("q-text"),
    optionsContainer: document.getElementById("options-container"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackStatus: document.getElementById("feedback-status"),
    feedbackExplain: document.getElementById("feedback-explain"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    navPaletteCard: document.getElementById("nav-palette-card"),
    btnTogglePalette: document.getElementById("btn-toggle-palette"),
    answeredCounter: document.getElementById("answered-counter"),
    questionPalette: document.getElementById("question-palette"),

    scoreTen: document.getElementById("score-ten"),
    summaryHeadline: document.getElementById("summary-headline"),
    statCorrect: document.getElementById("stat-correct"),
    statWrong: document.getElementById("stat-wrong"),
    statSkip: document.getElementById("stat-skip"),
    statTime: document.getElementById("stat-time"),
    btnRetryWrong: document.getElementById("btn-retry-wrong"),
    btnRestartNew: document.getElementById("btn-restart-new"),
    topicBreakdown: document.getElementById("topic-breakdown"),
    reviewTitle: document.getElementById("review-title"),
    btnFilterWrong: document.getElementById("btn-filter-wrong"),
    btnFilterAll: document.getElementById("btn-filter-all"),
    reviewList: document.getElementById("review-list"),

    handbookSearch: document.getElementById("handbook-search"),
    handbookFilters: document.getElementById("handbook-filters"),
    handbookContent: document.getElementById("handbook-content"),

    calc1P0: document.getElementById("calc1-p0"),
    calc1R: document.getElementById("calc1-r"),
    calc1N: document.getElementById("calc1-n"),
    calc1Result: document.getElementById("calc1-result"),
    btnPreset1: document.getElementById("btn-preset-1"),

    calc2Ppast: document.getElementById("calc2-ppast"),
    calc2P0: document.getElementById("calc2-p0"),
    calc2Dt1: document.getElementById("calc2-dt1"),
    calc2S: document.getElementById("calc2-s"),
    calc2Dt2: document.getElementById("calc2-dt2"),
    calc2Result: document.getElementById("calc2-result"),
    btnPreset2: document.getElementById("btn-preset-2")
  };

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function formatNumber(num, maxDigits) {
    if (!Number.isFinite(num)) return "—";
    return num.toLocaleString("vi-VN", {
      maximumFractionDigits: typeof maxDigits === "number" ? maxDigits : 2
    });
  }

  function loadBank() {
    const raw = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    state.bank = raw.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.chapter === "string" &&
        typeof item.topic === "string" &&
        Array.isArray(item.options) &&
        item.options.length === 4 &&
        typeof item.answer === "number" &&
        item.answer >= 0 &&
        item.answer <= 3
    );

    const chapterMap = new Map();
    const topicMap = new Map();
    for (const q of state.bank) {
      chapterMap.set(q.chapter, (chapterMap.get(q.chapter) || 0) + 1);
      if (!topicMap.has(q.topic)) {
        topicMap.set(q.topic, { name: q.topic, chapter: q.chapter, count: 0 });
      }
      topicMap.get(q.topic).count += 1;
    }

    state.chapters = Array.from(chapterMap.entries()).map(([name, count]) => ({
      name,
      count
    }));
    state.topics = Array.from(topicMap.values());
  }

  function loadStorage() {
    try {
      const rawWrong = localStorage.getItem(STORAGE_WRONG_KEY);
      if (rawWrong) {
        const parsed = JSON.parse(rawWrong);
        if (parsed && typeof parsed === "object") {
          state.wrongStats = parsed;
        }
      }
    } catch (_) {
      state.wrongStats = {};
    }

    try {
      const rawBm = localStorage.getItem(STORAGE_BOOKMARK_KEY);
      if (rawBm) {
        const parsed = JSON.parse(rawBm);
        if (Array.isArray(parsed)) {
          state.bookmarks = new Set(parsed.map(String));
        }
      }
    } catch (_) {
      state.bookmarks = new Set();
    }
  }

  function persistWrongStats() {
    try {
      localStorage.setItem(STORAGE_WRONG_KEY, JSON.stringify(state.wrongStats));
    } catch (_) {
      // Ignore storage quota or private mode failures
    }
  }

  function persistBookmarks() {
    try {
      localStorage.setItem(STORAGE_BOOKMARK_KEY, JSON.stringify(Array.from(state.bookmarks)));
    } catch (_) {
      // Ignore storage quota or private mode failures
    }
  }

  function saveAnswerProgress(questionId, isCorrect) {
    const key = String(questionId);
    const current = state.wrongStats[key] || 0;
    if (!isCorrect) {
      state.wrongStats[key] = current + 1;
    } else if (current > 0) {
      const next = current - 1;
      if (next <= 0) {
        delete state.wrongStats[key];
      } else {
        state.wrongStats[key] = next;
      }
    }
    persistWrongStats();
    updateCounters();
  }

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function sampleStratifiedByChapter(pool, limit) {
    if (pool.length <= limit) return shuffle(pool);

    const groups = new Map();
    for (const q of pool) {
      if (!groups.has(q.chapter)) groups.set(q.chapter, []);
      groups.get(q.chapter).push(q);
    }

    const chapterEntries = Array.from(groups.entries()).map(([chapter, items]) => ({
      chapter,
      items: shuffle(items),
      exactQuota: (items.length / pool.length) * limit
    }));

    let taken = 0;
    const picked = [];
    for (const entry of chapterEntries) {
      entry.quota = Math.floor(entry.exactQuota);
      taken += entry.quota;
    }

    // Distribute remaining slots to chapters with largest fractional remainders
    const byRemainder = chapterEntries
      .slice()
      .sort((a, b) => (b.exactQuota - b.quota) - (a.exactQuota - a.quota));
    let remIdx = 0;
    while (taken < limit && remIdx < byRemainder.length) {
      if (byRemainder[remIdx].quota < byRemainder[remIdx].items.length) {
        byRemainder[remIdx].quota += 1;
        taken += 1;
      }
      remIdx += 1;
    }

    for (const entry of chapterEntries) {
      picked.push(...entry.items.slice(0, entry.quota));
    }
    return shuffle(picked);
  }

  function prepareSessionQuestion(question, shuffleOptions) {
    const indexed = question.options.map((text, idx) => ({
      text,
      isCorrect: idx === question.answer
    }));
    const ordered = shuffleOptions ? shuffle(indexed) : indexed;
    const newAnswerIndex = ordered.findIndex((o) => o.isCorrect);
    return {
      id: question.id,
      chapter: question.chapter,
      topic: question.topic,
      q: question.q,
      options: ordered.map((o) => o.text),
      answer: newAnswerIndex,
      explain: question.explain || ""
    };
  }

  function formatTime(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function getSelectedMode() {
    const checked = document.querySelector('input[name="mode"]:checked');
    return checked ? checked.value : "practice";
  }

  function getSelectedTopics() {
    const inputs = dom.topicList.querySelectorAll('input[type="checkbox"]:checked');
    return new Set(Array.from(inputs).map((el) => el.value));
  }

  function getFilteredPool() {
    const mode = getSelectedMode();
    if (mode === "weak") {
      return state.bank.filter((q) => (state.wrongStats[String(q.id)] || 0) > 0);
    }
    if (mode === "bookmark") {
      return state.bank.filter((q) => state.bookmarks.has(String(q.id)));
    }
    const selectedTopics = getSelectedTopics();
    return state.bank.filter((q) => selectedTopics.has(q.topic));
  }

  function updateCounters() {
    const validIds = new Set(state.bank.map((q) => String(q.id)));
    const weakCount = Object.keys(state.wrongStats).filter((id) => validIds.has(id)).length;
    const bmCount = Array.from(state.bookmarks).filter((id) => validIds.has(id)).length;

    dom.weakCountBadge.textContent = String(weakCount);
    dom.bookmarkCountBadge.textContent = String(bmCount);
    dom.btnClearStats.classList.toggle("hidden", weakCount === 0);
  }

  function renderChapterQuickBar() {
    dom.chapterQuickBar.innerHTML = "";
    for (const ch of state.chapters) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-chip is-active";
      btn.dataset.chapter = ch.name;
      btn.textContent = `${ch.name.split(":")[0]} (${ch.count})`;
      btn.addEventListener("click", () => {
        const chapterInputs = Array.from(
          dom.topicList.querySelectorAll('input[type="checkbox"]')
        ).filter((cb) => cb.dataset.chapter === ch.name);
        const allChecked = chapterInputs.every((cb) => cb.checked);
        for (const cb of chapterInputs) {
          cb.checked = !allChecked;
        }
        updateSetupState();
      });
      dom.chapterQuickBar.appendChild(btn);
    }
  }

  function syncChapterQuickChips() {
    const chips = dom.chapterQuickBar.querySelectorAll(".chapter-chip");
    for (const chip of chips) {
      const chName = chip.dataset.chapter;
      const chapterInputs = Array.from(
        dom.topicList.querySelectorAll('input[type="checkbox"]')
      ).filter((cb) => cb.dataset.chapter === chName);
      const anyChecked = chapterInputs.some((cb) => cb.checked);
      chip.classList.toggle("is-active", anyChecked);
    }
  }

  function renderTopicSelector() {
    dom.topicList.innerHTML = "";
    for (const topic of state.topics) {
      const label = document.createElement("label");
      label.className = "topic-item";

      const left = document.createElement("span");
      left.className = "topic-item-left";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = topic.name;
      cb.dataset.chapter = topic.chapter;
      cb.checked = true;
      cb.addEventListener("change", updateSetupState);

      const title = document.createElement("span");
      title.textContent = topic.name;

      left.appendChild(cb);
      left.appendChild(title);

      const count = document.createElement("span");
      count.className = "topic-count";
      count.textContent = topic.count + " câu";

      label.appendChild(left);
      label.appendChild(count);
      dom.topicList.appendChild(label);
    }
  }

  function updateSetupState() {
    const mode = getSelectedMode();
    const isSpecialPool = mode === "weak" || mode === "bookmark";
    const isExam = mode === "exam";

    dom.topicSection.classList.toggle("hidden", isSpecialPool);
    dom.countGroup.classList.toggle("hidden", isExam);

    syncChapterQuickChips();

    const pool = getFilteredPool();
    if (mode === "weak") {
      dom.selectedCountText.textContent =
        pool.length > 0
          ? `Có ${pool.length} câu bạn từng làm sai sẵn sàng ôn lại`
          : "Chưa có câu sai nào được lưu. Hãy luyện tập trước!";
    } else if (mode === "bookmark") {
      dom.selectedCountText.textContent =
        pool.length > 0
          ? `Có ${pool.length} câu đã đánh dấu sao sẵn sàng ôn lại`
          : "Chưa có câu nào được đánh dấu ⭐. Nhấn nút Đánh dấu khi làm bài!";
    } else if (isExam) {
      const actual = Math.min(EXAM_QUESTION_COUNT, pool.length);
      dom.selectedCountText.textContent = `Thi thử ${actual} câu (phân bổ đều theo chương) trong 45 phút`;
    } else {
      const rawVal = dom.questionCount.value;
      const actual = rawVal === "all" ? pool.length : Math.min(Number(rawVal), pool.length);
      dom.selectedCountText.textContent = `Sẽ luyện ${actual} câu (trong ${pool.length} câu đã chọn)`;
    }

    dom.btnStart.disabled = pool.length === 0;
  }

  function switchScreen(name) {
    state.activeScreen = name;
    dom.screenSetup.classList.toggle("hidden", name !== "setup");
    dom.screenQuiz.classList.toggle("hidden", name !== "quiz");
    dom.screenSummary.classList.toggle("hidden", name !== "summary");
    dom.screenHandbook.classList.toggle("hidden", name !== "handbook");
    dom.screenCalc.classList.toggle("hidden", name !== "calc");

    const inSession = name === "quiz" || name === "summary";
    dom.btnHome.classList.toggle("hidden", !inSession);
    for (const tab of dom.navTabs) {
      tab.classList.toggle("hidden", inSession);
      tab.classList.toggle("is-active", tab.dataset.tab === name);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.startedAt = Date.now();
    if (state.mode === "exam") {
      state.remainingSeconds = EXAM_DURATION_SECONDS;
      dom.timerDisplay.classList.remove("hidden", "timer-low");
      dom.timerDisplay.textContent = formatTime(state.remainingSeconds);

      state.timerId = setInterval(() => {
        state.remainingSeconds -= 1;
        dom.timerDisplay.textContent = formatTime(state.remainingSeconds);
        if (state.remainingSeconds <= 300) {
          dom.timerDisplay.classList.add("timer-low");
        }
        if (state.remainingSeconds <= 0) {
          stopTimer();
          finishSession();
        }
      }, 1000);
    } else {
      dom.timerDisplay.classList.add("hidden");
    }
  }

  function startSession(customQuestions, forcedMode) {
    const mode = forcedMode || getSelectedMode();
    const shuffleQs = dom.optShuffleQuestions.checked;
    const shuffleOpts = dom.optShuffleOptions.checked;

    let pool = customQuestions ? customQuestions.slice() : getFilteredPool();
    if (pool.length === 0) return;

    if (mode === "exam") {
      pool = sampleStratifiedByChapter(pool, EXAM_QUESTION_COUNT);
    } else {
      if (shuffleQs) {
        pool = shuffle(pool);
      }
      if (!customQuestions) {
        const rawVal = dom.questionCount.value;
        if (rawVal !== "all") {
          pool = pool.slice(0, Number(rawVal));
        }
      }
    }

    state.mode = mode;
    state.sessionQuestions = pool.map((q) => prepareSessionQuestion(q, shuffleOpts));
    state.answers = new Array(state.sessionQuestions.length).fill(null);
    state.currentIndex = 0;
    state.submitted = false;
    state.elapsedSeconds = 0;

    const modeLabels = {
      practice: "Luyện tập",
      exam: "Thi thử",
      weak: "Ôn câu sai",
      bookmark: "Câu đánh dấu"
    };
    dom.qModeLabel.textContent = modeLabels[mode] || "Luyện tập";
    dom.btnSubmitExam.classList.toggle("hidden", mode !== "exam");
    dom.qTotal.textContent = String(state.sessionQuestions.length);

    setPaletteCollapsed(true);
    switchScreen("quiz");
    startTimer();
    renderQuestion();
  }

  function isInstantFeedbackMode() {
    return state.mode !== "exam";
  }

  function updateBookmarkButton(questionId) {
    const bookmarked = state.bookmarks.has(String(questionId));
    dom.btnBookmark.classList.toggle("is-bookmarked", bookmarked);
    dom.btnBookmark.setAttribute("aria-pressed", String(bookmarked));
    dom.btnBookmark.textContent = bookmarked ? "★ Đã đánh dấu" : "☆ Đánh dấu";
  }

  function toggleCurrentBookmark() {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) return;
    const key = String(q.id);
    if (state.bookmarks.has(key)) {
      state.bookmarks.delete(key);
    } else {
      state.bookmarks.add(key);
    }
    persistBookmarks();
    updateCounters();
    updateBookmarkButton(key);
    renderPalette();
  }

  function renderQuestion() {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) return;

    const total = state.sessionQuestions.length;
    const chosen = state.answers[state.currentIndex];
    const instant = isInstantFeedbackMode();
    const showResult = instant && chosen !== null;

    dom.qIndex.textContent = String(state.currentIndex + 1);
    dom.progressBarFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;
    dom.qChapter.textContent = q.chapter.split(":")[0];
    dom.qTopic.textContent = q.topic;
    dom.qSourceId.textContent = q.id;
    dom.qText.textContent = q.q;
    updateBookmarkButton(q.id);

    dom.optionsContainer.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (showResult) {
        btn.disabled = true;
        if (idx === q.answer) {
          btn.classList.add("is-correct");
        } else if (idx === chosen) {
          btn.classList.add("is-wrong");
        }
      } else if (chosen === idx) {
        btn.classList.add("is-selected");
      }

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const body = document.createElement("span");
      body.className = "option-body";
      body.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(body);
      btn.addEventListener("click", () => selectOption(idx));
      dom.optionsContainer.appendChild(btn);
    });

    if (showResult) {
      const isRight = chosen === q.answer;
      dom.feedbackBox.classList.remove("hidden", "is-correct", "is-wrong");
      dom.feedbackBox.classList.add(isRight ? "is-correct" : "is-wrong");
      dom.feedbackStatus.textContent = isRight
        ? "✓ Chính xác!"
        : `✕ Chưa đúng — Đáp án đúng là ${LETTERS[q.answer]}`;
      dom.feedbackExplain.textContent = q.explain;
    } else {
      dom.feedbackBox.classList.add("hidden");
    }

    dom.btnPrev.disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;
    dom.btnNext.textContent = isLast
      ? state.mode === "exam"
        ? "Nộp bài ✓"
        : "Xem kết quả ✓"
      : "Câu tiếp →";

    renderPalette();
  }

  function selectOption(optionIdx) {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) return;

    const instant = isInstantFeedbackMode();
    if (instant && state.answers[state.currentIndex] !== null) {
      return;
    }

    state.answers[state.currentIndex] = optionIdx;
    if (instant) {
      saveAnswerProgress(q.id, optionIdx === q.answer);
    }
    renderQuestion();
  }

  function renderPalette() {
    const total = state.sessionQuestions.length;
    const answeredCount = state.answers.filter((a) => a !== null).length;
    dom.answeredCounter.textContent = `${answeredCount}/${total} đã chọn`;

    const instant = isInstantFeedbackMode();
    dom.questionPalette.innerHTML = "";
    state.sessionQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-item";
      btn.textContent = String(idx + 1);

      const ans = state.answers[idx];
      if (idx === state.currentIndex) {
        btn.classList.add("is-current");
      }
      if (ans !== null) {
        if (instant) {
          btn.classList.add(ans === q.answer ? "is-correct" : "is-wrong");
        } else {
          btn.classList.add("is-answered");
        }
      }
      if (state.bookmarks.has(String(q.id))) {
        btn.classList.add("is-bookmarked");
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        setPaletteCollapsed(true);
      });
      dom.questionPalette.appendChild(btn);
    });
  }

  function setPaletteCollapsed(collapsed) {
    dom.navPaletteCard.classList.toggle("is-collapsed-mobile", collapsed);
    dom.btnTogglePalette.setAttribute("aria-expanded", String(!collapsed));
    dom.btnTogglePalette.textContent = collapsed ? "Mở danh sách ▾" : "Thu gọn ▴";
  }

  function finishSession() {
    if (state.submitted) return;
    state.submitted = true;
    stopTimer();
    state.elapsedSeconds = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const chapterStats = new Map();

    state.sessionQuestions.forEach((q, idx) => {
      const ans = state.answers[idx];
      if (!chapterStats.has(q.chapter)) {
        chapterStats.set(q.chapter, { chapter: q.chapter, correct: 0, total: 0 });
      }
      const stat = chapterStats.get(q.chapter);
      stat.total += 1;

      if (ans === null) {
        skipped += 1;
        if (state.mode === "exam") {
          saveAnswerProgress(q.id, false);
        }
      } else if (ans === q.answer) {
        correct += 1;
        stat.correct += 1;
        if (state.mode === "exam") {
          saveAnswerProgress(q.id, true);
        }
      } else {
        wrong += 1;
        if (state.mode === "exam") {
          saveAnswerProgress(q.id, false);
        }
      }
    });

    const total = state.sessionQuestions.length;
    const score = total > 0 ? (correct / total) * 10 : 0;

    dom.scoreTen.textContent = score.toFixed(1);
    dom.statCorrect.textContent = String(correct);
    dom.statWrong.textContent = String(wrong);
    dom.statSkip.textContent = String(skipped);
    dom.statTime.textContent = formatTime(state.elapsedSeconds);

    if (score >= 8.5) {
      dom.summaryHeadline.textContent = "Xuất sắc! Bạn đã nắm rất vững kiến thức môn Con người và Môi trường.";
    } else if (score >= 7.0) {
      dom.summaryHeadline.textContent = "Khá tốt! Hãy xem lại các câu sai bên dưới để đạt điểm tối đa.";
    } else if (score >= 5.0) {
      dom.summaryHeadline.textContent = "Đạt mức trung bình khá. Nên mở Sổ tay 4 chương và làm lại các câu sai.";
    } else {
      dom.summaryHeadline.textContent = "Cần ôn kỹ hơn! Hãy đọc lại giải thích từng câu và luyện lại theo từng chương.";
    }

    const missedCount = wrong + skipped;
    dom.btnRetryWrong.classList.toggle("hidden", missedCount === 0);

    renderBreakdown(Array.from(chapterStats.values()));
    state.reviewFilter = missedCount > 0 ? "wrong" : "all";
    updateReviewFilterUI();
    renderReviewList();
    switchScreen("summary");
  }

  function renderBreakdown(items) {
    dom.topicBreakdown.innerHTML = "";
    for (const item of items) {
      const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
      const row = document.createElement("div");
      row.className = "breakdown-row";

      const top = document.createElement("div");
      top.className = "breakdown-top";
      const label = document.createElement("span");
      label.textContent = item.chapter;
      const val = document.createElement("span");
      val.textContent = `${item.correct}/${item.total} (${pct}%)`;
      top.appendChild(label);
      top.appendChild(val);

      const bar = document.createElement("div");
      bar.className = "breakdown-bar";
      const fill = document.createElement("div");
      fill.className = "breakdown-fill";
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);

      row.appendChild(top);
      row.appendChild(bar);
      dom.topicBreakdown.appendChild(row);
    }
  }

  function updateReviewFilterUI() {
    dom.btnFilterWrong.classList.toggle("active-filter", state.reviewFilter === "wrong");
    dom.btnFilterAll.classList.toggle("active-filter", state.reviewFilter === "all");
    dom.reviewTitle.textContent =
      state.reviewFilter === "wrong"
        ? "Danh sách câu sai / bỏ trống & giải thích"
        : "Toàn bộ câu hỏi & giải thích";
  }

  function renderReviewList() {
    dom.reviewList.innerHTML = "";
    const entries = state.sessionQuestions
      .map((q, idx) => ({ q, idx, ans: state.answers[idx] }))
      .filter((item) =>
        state.reviewFilter === "wrong" ? item.ans !== item.q.answer : true
      );

    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "Tuyệt vời! Bạn không làm sai câu nào trong phiên này.";
      dom.reviewList.appendChild(empty);
      return;
    }

    for (const { q, idx, ans } of entries) {
      const isCorrect = ans === q.answer;
      const card = document.createElement("div");
      card.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;

      const meta = document.createElement("div");
      meta.className = "question-meta-left";
      const numPill = document.createElement("span");
      numPill.className = "pill pill-chapter";
      numPill.textContent = `Câu ${idx + 1} (${q.id})`;
      const topicPill = document.createElement("span");
      topicPill.className = "pill pill-topic";
      topicPill.textContent = q.topic;
      meta.appendChild(numPill);
      meta.appendChild(topicPill);

      const qEl = document.createElement("p");
      qEl.className = "review-q";
      qEl.textContent = q.q;

      const answersBox = document.createElement("div");
      answersBox.className = "review-answers";

      const yourAns = document.createElement("div");
      yourAns.textContent =
        ans === null
          ? "Bạn chọn: (Bỏ trống)"
          : `Bạn chọn: ${LETTERS[ans]}. ${q.options[ans]}`;
      yourAns.style.color = isCorrect ? "var(--success)" : "var(--danger)";
      yourAns.style.fontWeight = "600";
      answersBox.appendChild(yourAns);

      if (!isCorrect) {
        const rightAns = document.createElement("div");
        rightAns.textContent = `Đáp án đúng: ${LETTERS[q.answer]}. ${q.options[q.answer]}`;
        rightAns.style.color = "var(--success)";
        rightAns.style.fontWeight = "600";
        answersBox.appendChild(rightAns);
      }

      const explain = document.createElement("p");
      explain.className = "review-explain";
      explain.textContent = "Giải thích: " + q.explain;

      card.appendChild(meta);
      card.appendChild(qEl);
      card.appendChild(answersBox);
      card.appendChild(explain);
      dom.reviewList.appendChild(card);
    }
  }

  /* ==================== HANDBOOK ==================== */
  function renderHandbook() {
    const sections = Array.isArray(window.HANDBOOK_SECTIONS) ? window.HANDBOOK_SECTIONS : [];
    const qNorm = normalizeText(state.handbookQuery.trim());
    dom.handbookContent.innerHTML = "";

    let renderedCount = 0;
    for (const sec of sections) {
      if (state.handbookChapter !== "all" && sec.chapter !== state.handbookChapter) {
        continue;
      }

      const matchingCards = sec.cards.filter((card) => {
        if (!qNorm) return true;
        const haystack = normalizeText(
          [
            sec.chapter,
            sec.title,
            ...(sec.tags || []),
            card.heading,
            ...(card.bullets || []),
            ...(card.table ? card.table.headers : []),
            ...(card.table ? card.table.rows.flat() : [])
          ].join(" ")
        );
        return haystack.includes(qNorm);
      });

      if (matchingCards.length === 0) continue;
      renderedCount += 1;

      const sectionEl = document.createElement("section");
      sectionEl.className = "card";

      const header = document.createElement("div");
      header.className = "hb-section-header";
      const badge = document.createElement("span");
      badge.className = "pill pill-chapter";
      badge.textContent = sec.chapter;
      const title = document.createElement("h3");
      title.textContent = sec.title;
      header.appendChild(badge);
      header.appendChild(title);
      sectionEl.appendChild(header);

      const cardsGrid = document.createElement("div");
      cardsGrid.className = "hb-cards";

      for (const card of matchingCards) {
        const sub = document.createElement("div");
        sub.className = "hb-subcard";

        const h4 = document.createElement("h4");
        h4.textContent = card.heading;
        sub.appendChild(h4);

        const ul = document.createElement("ul");
        for (const text of card.bullets) {
          const li = document.createElement("li");
          li.textContent = text;
          ul.appendChild(li);
        }
        sub.appendChild(ul);

        if (card.table) {
          const wrap = document.createElement("div");
          wrap.className = "table-scroll";
          const table = document.createElement("table");
          table.className = "hb-table";

          const thead = document.createElement("thead");
          const trHead = document.createElement("tr");
          for (const h of card.table.headers) {
            const th = document.createElement("th");
            th.textContent = h;
            trHead.appendChild(th);
          }
          thead.appendChild(trHead);
          table.appendChild(thead);

          const tbody = document.createElement("tbody");
          for (const row of card.table.rows) {
            const tr = document.createElement("tr");
            for (const cell of row) {
              const td = document.createElement("td");
              td.textContent = cell;
              tr.appendChild(td);
            }
            tbody.appendChild(tr);
          }
          table.appendChild(tbody);
          wrap.appendChild(table);
          sub.appendChild(wrap);
        }

        cardsGrid.appendChild(sub);
      }

      sectionEl.appendChild(cardsGrid);
      dom.handbookContent.appendChild(sectionEl);
    }

    if (renderedCount === 0) {
      const emptyCard = document.createElement("div");
      emptyCard.className = "card";
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = "Không tìm thấy mục kiến thức nào khớp từ khóa. Hãy thử từ khóa ngắn hơn (VD: AQI, PPP, Minamata, Nitơ...).";
      emptyCard.appendChild(p);
      dom.handbookContent.appendChild(emptyCard);
    }
  }

  /* ==================== POPULATION CALCULATOR ==================== */
  function renderCalcRows(container, rows) {
    container.innerHTML = "";
    for (const row of rows) {
      const div = document.createElement("div");
      div.className = "calc-result-row";
      const label = document.createElement("span");
      label.textContent = row.label;
      const val = document.createElement("span");
      val.className = row.isError ? "calc-error" : "calc-value";
      val.textContent = row.value;
      div.appendChild(label);
      div.appendChild(val);
      container.appendChild(div);
    }
  }

  function updateCalc1() {
    const p0 = parseFloat(dom.calc1P0.value);
    const rPct = parseFloat(dom.calc1R.value);
    const n = parseFloat(dom.calc1N.value);

    if (!(p0 > 0) || !(rPct > 0) || !(n >= 0)) {
      renderCalcRows(dom.calc1Result, [
        { label: "Trạng thái", value: "Vui lòng nhập P₀ > 0, r > 0 và n ≥ 0", isError: true }
      ]);
      return;
    }

    const r = rPct / 100;
    const pn = p0 * Math.pow(1 + r, n);
    const tDouble = Math.log(2) / Math.log(1 + r);
    const rule70 = 70 / rPct;

    renderCalcRows(dom.calc1Result, [
      { label: `Dân số dự báo sau ${formatNumber(n, 1)} năm (Pₙ)`, value: `${formatNumber(Math.round(pn), 0)} người` },
      { label: "Thời gian tăng gấp đôi chính xác (T₂)", value: `${formatNumber(tDouble, 2)} năm` },
      { label: "Ước lượng nhanh theo Quy tắc 70 (70 / r)", value: `${formatNumber(rule70, 2)} năm` }
    ]);
  }

  function updateCalc2() {
    const pPast = parseFloat(dom.calc2Ppast.value);
    const p0 = parseFloat(dom.calc2P0.value);
    const dt1 = parseFloat(dom.calc2Dt1.value);
    const s = parseFloat(dom.calc2S.value);
    const dt2 = parseFloat(dom.calc2Dt2.value);

    if (!(pPast > 0) || !(p0 > pPast) || !(s > p0) || !(dt1 > 0) || !(dt2 >= 0)) {
      renderCalcRows(dom.calc2Result, [
        {
          label: "Điều kiện hợp lệ",
          value: "Cần 0 < P_quá_khứ < P₀ < S và Δt₁ > 0, Δt₂ ≥ 0",
          isError: true
        }
      ]);
      return;
    }

    const ratio = (s - p0) / (s - pPast);
    const k = -Math.log(ratio) / dt1;
    const pn = p0 + (s - p0) * (1 - Math.exp(-k * dt2));

    renderCalcRows(dom.calc2Result, [
      { label: "Hằng số tốc độ tăng trưởng k", value: `${formatNumber(k, 5)} /năm` },
      { label: `Dân số dự báo sau ${formatNumber(dt2, 1)} năm tới`, value: `${formatNumber(Math.round(pn), 0)} người` },
      { label: "Tỉ lệ đạt mức bão hòa S", value: `${formatNumber((pn / s) * 100, 1)}%` }
    ]);
  }

  /* ==================== EVENTS & INIT ==================== */
  function bindEvents() {
    for (const tab of dom.navTabs) {
      tab.addEventListener("click", () => switchScreen(tab.dataset.tab));
    }

    dom.btnHome.addEventListener("click", () => {
      if (state.activeScreen === "quiz" && !state.submitted) {
        const ok = window.confirm("Bạn muốn quay về màn hình thiết lập? Tiến độ bài đang làm sẽ không lưu lại.");
        if (!ok) return;
      }
      stopTimer();
      updateCounters();
      updateSetupState();
      switchScreen("setup");
    });

    document.querySelectorAll('input[name="mode"]').forEach((radio) => {
      radio.addEventListener("change", updateSetupState);
    });
    dom.questionCount.addEventListener("change", updateSetupState);

    dom.btnSelectAll.addEventListener("click", () => {
      dom.topicList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = true;
      });
      updateSetupState();
    });

    dom.btnDeselectAll.addEventListener("click", () => {
      dom.topicList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = false;
      });
      updateSetupState();
    });

    dom.btnClearStats.addEventListener("click", () => {
      if (!window.confirm("Xóa toàn bộ lịch sử các câu đã từng làm sai?")) return;
      state.wrongStats = {};
      persistWrongStats();
      updateCounters();
      updateSetupState();
    });

    dom.btnStart.addEventListener("click", () => startSession());
    dom.btnBookmark.addEventListener("click", toggleCurrentBookmark);

    dom.btnPrev.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
      }
    });

    dom.btnNext.addEventListener("click", () => {
      const isLast = state.currentIndex === state.sessionQuestions.length - 1;
      if (isLast) {
        if (state.mode === "exam") {
          const unanswered = state.answers.filter((a) => a === null).length;
          if (unanswered > 0) {
            const ok = window.confirm(`Còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài?`);
            if (!ok) return;
          }
        }
        finishSession();
      } else {
        state.currentIndex += 1;
        renderQuestion();
      }
    });

    dom.btnSubmitExam.addEventListener("click", () => {
      const unanswered = state.answers.filter((a) => a === null).length;
      const msg =
        unanswered > 0
          ? `Bạn còn ${unanswered} câu chưa trả lời. Xác nhận nộp bài ngay?`
          : "Xác nhận nộp bài và xem điểm ngay?";
      if (window.confirm(msg)) {
        finishSession();
      }
    });

    dom.btnTogglePalette.addEventListener("click", () => {
      const collapsed = dom.navPaletteCard.classList.contains("is-collapsed-mobile");
      setPaletteCollapsed(!collapsed);
    });

    dom.btnRetryWrong.addEventListener("click", () => {
      const missedIds = new Set(
        state.sessionQuestions
          .filter((q, idx) => state.answers[idx] !== q.answer)
          .map((q) => q.id)
      );
      const retryPool = state.bank.filter((q) => missedIds.has(q.id));
      startSession(retryPool, "practice");
    });

    dom.btnRestartNew.addEventListener("click", () => {
      updateCounters();
      updateSetupState();
      switchScreen("setup");
    });

    dom.btnFilterWrong.addEventListener("click", () => {
      state.reviewFilter = "wrong";
      updateReviewFilterUI();
      renderReviewList();
    });

    dom.btnFilterAll.addEventListener("click", () => {
      state.reviewFilter = "all";
      updateReviewFilterUI();
      renderReviewList();
    });

    dom.handbookSearch.addEventListener("input", () => {
      state.handbookQuery = dom.handbookSearch.value;
      renderHandbook();
    });

    dom.handbookFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.handbookChapter = btn.dataset.chapter;
        dom.handbookFilters.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderHandbook();
      });
    });

    [dom.calc1P0, dom.calc1R, dom.calc1N].forEach((el) => {
      el.addEventListener("input", updateCalc1);
    });
    [dom.calc2Ppast, dom.calc2P0, dom.calc2Dt1, dom.calc2S, dom.calc2Dt2].forEach((el) => {
      el.addEventListener("input", updateCalc2);
    });

    dom.btnPreset1.addEventListener("click", () => {
      dom.calc1P0.value = "25000";
      dom.calc1R.value = "2.5";
      dom.calc1N.value = "10";
      updateCalc1();
    });

    dom.btnPreset2.addEventListener("click", () => {
      dom.calc2Ppast.value = "65154";
      dom.calc2P0.value = "70000";
      dom.calc2Dt1.value = "10";
      dom.calc2S.value = "100000";
      dom.calc2Dt2.value = "12";
      updateCalc2();
    });

    document.addEventListener("keydown", (event) => {
      if (state.activeScreen !== "quiz") return;
      const tag = (event.target && event.target.tagName) || "";
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      const key = event.key.toLowerCase();
      if (key >= "1" && key <= "4") {
        selectOption(Number(key) - 1);
      } else if (key === "a" || key === "b" || key === "c" || key === "d") {
        const map = { a: 0, b: 1, c: 2, d: 3 };
        selectOption(map[key]);
      } else if (key === "s") {
        toggleCurrentBookmark();
      } else if (key === "enter" || key === "arrowright") {
        event.preventDefault();
        dom.btnNext.click();
      } else if (key === "arrowleft") {
        event.preventDefault();
        dom.btnPrev.click();
      }
    });
  }

  function init() {
    loadBank();
    loadStorage();
    dom.totalBankBadge.textContent = `${state.bank.length} câu hỏi • 4 chương`;
    renderChapterQuickBar();
    renderTopicSelector();
    updateCounters();
    updateSetupState();
    renderHandbook();
    updateCalc1();
    updateCalc2();
    bindEvents();
  }

  init();
})();
