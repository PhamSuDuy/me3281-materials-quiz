(function () {
  "use strict";

  const STORAGE_KEY = "me3281_quiz_wrong_stats_v1";
  const EXAM_QUESTION_COUNT = 60;
  const EXAM_DURATION_SECONDS = 45 * 60;
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    bank: [],
    topics: [],
    wrongStats: {},
    mode: "practice",
    sessionQuestions: [],
    answers: [],
    currentIndex: 0,
    startedAt: 0,
    elapsedSeconds: 0,
    remainingSeconds: 0,
    timerId: null,
    submitted: false,
    reviewFilter: "wrong"
  };

  const dom = {
    btnHome: document.getElementById("btn-home"),
    screenSetup: document.getElementById("screen-setup"),
    screenQuiz: document.getElementById("screen-quiz"),
    screenSummary: document.getElementById("screen-summary"),

    totalBankBadge: document.getElementById("total-bank-badge"),
    weakCountBadge: document.getElementById("weak-count-badge"),
    topicSection: document.getElementById("topic-section"),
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
    qTopic: document.getElementById("q-topic"),
    qSourceId: document.getElementById("q-source-id"),
    qDoubtBadge: document.getElementById("q-doubt-badge"),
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
    reviewList: document.getElementById("review-list")
  };

  function loadQuestions() {
    const raw = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    state.bank = raw.filter(
      (item) =>
        item &&
        Array.isArray(item.options) &&
        item.options.length === 4 &&
        typeof item.answer === "number" &&
        item.answer >= 0 &&
        item.answer <= 3
    );

    const topicCounts = new Map();
    for (const q of state.bank) {
      topicCounts.set(q.topic, (topicCounts.get(q.topic) || 0) + 1);
    }
    state.topics = Array.from(topicCounts.entries()).map(([name, count]) => ({
      name,
      count
    }));
  }

  function loadWrongStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress(questionId, isCorrect) {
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.wrongStats));
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
    updateWeakBadge();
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

  function prepareSessionQuestion(question, shuffleOptions) {
    const indexed = question.options.map((text, idx) => ({
      text,
      isCorrect: idx === question.answer
    }));
    const ordered = shuffleOptions ? shuffle(indexed) : indexed;
    const newAnswerIndex = ordered.findIndex((o) => o.isCorrect);
    return {
      id: question.id,
      topic: question.topic,
      q: question.q,
      options: ordered.map((o) => o.text),
      answer: newAnswerIndex,
      explain: question.explain || "",
      doubtful: Boolean(question.doubtful)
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
    const selectedTopics = getSelectedTopics();
    return state.bank.filter((q) => selectedTopics.has(q.topic));
  }

  function updateWeakBadge() {
    const weakCount = Object.keys(state.wrongStats).filter((id) =>
      state.bank.some((q) => String(q.id) === id)
    ).length;
    dom.weakCountBadge.textContent = String(weakCount);
    dom.btnClearStats.classList.toggle("hidden", weakCount === 0);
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
    const isWeak = mode === "weak";
    const isExam = mode === "exam";

    dom.topicSection.classList.toggle("hidden", isWeak);
    dom.countGroup.classList.toggle("hidden", isExam);

    const pool = getFilteredPool();
    if (isWeak) {
      dom.selectedCountText.textContent =
        pool.length > 0
          ? `Có ${pool.length} câu bạn từng làm sai sẵn sàng ôn lại`
          : "Chưa có câu sai nào được lưu. Hãy làm bài trước!";
    } else if (isExam) {
      const actual = Math.min(EXAM_QUESTION_COUNT, pool.length);
      dom.selectedCountText.textContent = `Thi thử ${actual} câu từ ${pool.length} câu phù hợp (45 phút)`;
    } else {
      const rawVal = dom.questionCount.value;
      const actual = rawVal === "all" ? pool.length : Math.min(Number(rawVal), pool.length);
      dom.selectedCountText.textContent = `Sẽ làm ${actual} câu (trong ${pool.length} câu đã chọn)`;
    }

    dom.btnStart.disabled = pool.length === 0;
  }

  function switchScreen(name) {
    dom.screenSetup.classList.toggle("hidden", name !== "setup");
    dom.screenQuiz.classList.toggle("hidden", name !== "quiz");
    dom.screenSummary.classList.toggle("hidden", name !== "summary");
    dom.btnHome.classList.toggle("hidden", name === "setup");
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

    if (mode === "weak" && !customQuestions) {
      pool.sort(
        (a, b) =>
          (state.wrongStats[String(b.id)] || 0) -
          (state.wrongStats[String(a.id)] || 0)
      );
    }

    if (shuffleQs) {
      pool = shuffle(pool);
    }

    let limit = pool.length;
    if (!customQuestions) {
      if (mode === "exam") {
        limit = Math.min(EXAM_QUESTION_COUNT, pool.length);
      } else if (dom.questionCount.value !== "all") {
        limit = Math.min(Number(dom.questionCount.value), pool.length);
      }
    }

    state.mode = mode;
    state.sessionQuestions = pool
      .slice(0, limit)
      .map((q) => prepareSessionQuestion(q, shuffleOpts));
    state.answers = new Array(state.sessionQuestions.length).fill(null);
    state.currentIndex = 0;
    state.submitted = false;
    state.elapsedSeconds = 0;

    const modeLabels = {
      practice: "Luyện tập",
      exam: "Thi thử",
      weak: "Ôn câu hay sai"
    };
    dom.qModeLabel.textContent = modeLabels[mode] || "Luyện tập";
    dom.qTotal.textContent = String(state.sessionQuestions.length);
    dom.btnSubmitExam.classList.toggle("hidden", mode !== "exam");

    switchScreen("quiz");
    startTimer();
    renderPalette();
    renderQuestion();
  }

  function renderPalette() {
    dom.questionPalette.innerHTML = "";
    let answeredCount = 0;

    state.sessionQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-btn";
      btn.textContent = String(idx + 1);

      const chosen = state.answers[idx];
      if (chosen !== null) {
        answeredCount += 1;
        if (state.mode === "exam" && !state.submitted) {
          btn.classList.add("answered");
        } else if (chosen === q.answer) {
          btn.classList.add("p-correct");
        } else {
          btn.classList.add("p-wrong");
        }
      }
      if (idx === state.currentIndex) {
        btn.classList.add("current");
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        renderPalette();
        if (window.innerWidth <= 820 && dom.navPaletteCard) {
          setMobilePaletteOpen(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      dom.questionPalette.appendChild(btn);
    });

    dom.answeredCounter.textContent = `${answeredCount}/${state.sessionQuestions.length} đã chọn`;
    const pct =
      state.sessionQuestions.length > 0
        ? Math.round((answeredCount / state.sessionQuestions.length) * 100)
        : 0;
    dom.progressBarFill.style.width = pct + "%";
  }

  function renderQuestion() {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) return;

    const chosen = state.answers[state.currentIndex];
    const isPractice = state.mode !== "exam";
    const isLocked = isPractice && chosen !== null;

    dom.qIndex.textContent = String(state.currentIndex + 1);
    dom.qTopic.textContent = q.topic;
    dom.qSourceId.textContent = `Câu gốc #${q.id}`;
    dom.qDoubtBadge.classList.toggle("hidden", !q.doubtful);
    dom.qText.textContent = q.q;

    dom.optionsContainer.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.disabled = isLocked;

      if (isPractice && chosen !== null) {
        if (idx === q.answer) {
          btn.classList.add("correct");
        } else if (idx === chosen) {
          btn.classList.add("wrong");
        }
      } else if (chosen === idx) {
        btn.classList.add("selected");
      }

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const label = document.createElement("span");
      label.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener("click", () => gradeAnswer(idx));
      dom.optionsContainer.appendChild(btn);
    });

    if (isPractice && chosen !== null) {
      const isRight = chosen === q.answer;
      dom.feedbackBox.classList.remove("hidden", "is-correct", "is-wrong");
      dom.feedbackBox.classList.add(isRight ? "is-correct" : "is-wrong");
      dom.feedbackStatus.textContent = isRight
        ? "Chính xác!"
        : `Chưa đúng — Đáp án đúng: ${LETTERS[q.answer]}`;
      dom.feedbackExplain.textContent = q.explain;
    } else {
      dom.feedbackBox.classList.add("hidden");
    }

    dom.btnPrev.disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === state.sessionQuestions.length - 1;
    if (isLast) {
      dom.btnNext.textContent = state.mode === "exam" ? "Nộp bài ✓" : "Xem kết quả ✓";
    } else {
      dom.btnNext.textContent = "Câu tiếp →";
    }
  }

  function gradeAnswer(optionIndex) {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) return;

    const isPractice = state.mode !== "exam";
    if (isPractice && state.answers[state.currentIndex] !== null) {
      return;
    }

    state.answers[state.currentIndex] = optionIndex;

    if (isPractice) {
      saveProgress(q.id, optionIndex === q.answer);
    }

    renderQuestion();
    renderPalette();
  }

  function finishSession() {
    if (state.submitted) return;
    stopTimer();
    state.submitted = true;
    state.elapsedSeconds = Math.round((Date.now() - state.startedAt) / 1000);

    if (state.mode === "exam") {
      state.sessionQuestions.forEach((q, idx) => {
        const chosen = state.answers[idx];
        saveProgress(q.id, chosen === q.answer);
      });
    }

    renderSummary();
    switchScreen("summary");
  }

  function renderSummary() {
    const total = state.sessionQuestions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const topicMap = new Map();

    state.sessionQuestions.forEach((q, idx) => {
      const chosen = state.answers[idx];
      if (!topicMap.has(q.topic)) {
        topicMap.set(q.topic, { total: 0, correct: 0 });
      }
      const stat = topicMap.get(q.topic);
      stat.total += 1;

      if (chosen === null) {
        skipped += 1;
      } else if (chosen === q.answer) {
        correct += 1;
        stat.correct += 1;
      } else {
        wrong += 1;
      }
    });

    const scoreOn10 = total > 0 ? ((correct / total) * 10).toFixed(2) : "0.00";
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    dom.scoreTen.textContent = scoreOn10;
    dom.summaryHeadline.textContent = `Bạn trả lời đúng ${correct}/${total} câu (${pct}%).`;
    dom.statCorrect.textContent = String(correct);
    dom.statWrong.textContent = String(wrong);
    dom.statSkip.textContent = String(skipped);
    dom.statTime.textContent = formatTime(state.elapsedSeconds);

    const hasIncorrect = wrong + skipped > 0;
    dom.btnRetryWrong.classList.toggle("hidden", !hasIncorrect);

    dom.topicBreakdown.innerHTML = "";
    topicMap.forEach((stat, topicName) => {
      const tPct = Math.round((stat.correct / stat.total) * 100);
      const row = document.createElement("div");
      row.className = "breakdown-row";

      const label = document.createElement("div");
      label.className = "breakdown-label";
      label.innerHTML = `<span>${escapeHtml(topicName)}</span><strong>${stat.correct}/${stat.total} (${tPct}%)</strong>`;

      const bar = document.createElement("div");
      bar.className = "breakdown-bar";
      const fill = document.createElement("div");
      fill.className = "breakdown-fill";
      fill.style.width = tPct + "%";
      bar.appendChild(fill);

      row.appendChild(label);
      row.appendChild(bar);
      dom.topicBreakdown.appendChild(row);
    });

    state.reviewFilter = hasIncorrect ? "wrong" : "all";
    renderReviewList();
  }

  function renderReviewList() {
    const showAll = state.reviewFilter === "all";
    dom.btnFilterWrong.classList.toggle("active-filter", !showAll);
    dom.btnFilterAll.classList.toggle("active-filter", showAll);
    dom.reviewTitle.textContent = showAll
      ? "Toàn bộ câu hỏi & giải thích"
      : "Danh sách câu sai / bỏ trống & giải thích";

    dom.reviewList.innerHTML = "";
    let rendered = 0;

    state.sessionQuestions.forEach((q, idx) => {
      const chosen = state.answers[idx];
      const isRight = chosen === q.answer;
      if (!showAll && isRight) return;

      rendered += 1;
      const card = document.createElement("div");
      card.className = "review-item " + (isRight ? "r-correct" : "r-wrong");

      const meta = document.createElement("div");
      meta.className = "question-meta";
      meta.innerHTML =
        `<span class="pill pill-topic">${escapeHtml(q.topic)}</span>` +
        `<span class="source-id">Câu ${idx + 1} (Gốc #${q.id})</span>` +
        (q.doubtful ? `<span class="badge-doubt">Đáp án cần kiểm tra lại</span>` : "");

      const qEl = document.createElement("div");
      qEl.className = "review-q";
      qEl.textContent = q.q;

      const userAns = document.createElement("div");
      userAns.className = "review-ans " + (isRight ? "right-ans" : "your-wrong");
      userAns.textContent =
        chosen === null
          ? "Bạn chọn: (Bỏ trống)"
          : `Bạn chọn: ${LETTERS[chosen]}. ${q.options[chosen]}`;

      card.appendChild(meta);
      card.appendChild(qEl);
      card.appendChild(userAns);

      if (!isRight) {
        const rightAns = document.createElement("div");
        rightAns.className = "review-ans right-ans";
        rightAns.textContent = `Đáp án đúng: ${LETTERS[q.answer]}. ${q.options[q.answer]}`;
        card.appendChild(rightAns);
      }

      if (q.explain) {
        const exp = document.createElement("p");
        exp.className = "review-exp";
        exp.textContent = "Giải thích: " + q.explain;
        card.appendChild(exp);
      }

      dom.reviewList.appendChild(card);
    });

    if (rendered === 0) {
      dom.reviewList.innerHTML =
        '<p class="muted">Tuyệt vời! Bạn không làm sai câu nào trong lượt này.</p>';
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setMobilePaletteOpen(isOpen) {
    if (!dom.navPaletteCard || !dom.btnTogglePalette) return;
    dom.navPaletteCard.classList.toggle("is-collapsed-mobile", !isOpen);
    dom.btnTogglePalette.setAttribute("aria-expanded", String(isOpen));
    dom.btnTogglePalette.textContent = isOpen ? "Thu gọn ▴" : "Mở danh sách ▾";
  }

  function handleNext() {
    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
      renderPalette();
      if (window.innerWidth <= 600) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (state.mode === "exam") {
      const unanswered = state.answers.filter((a) => a === null).length;
      if (
        unanswered === 0 ||
        window.confirm(`Bạn còn ${unanswered} câu chưa chọn. Xác nhận nộp bài?`)
      ) {
        finishSession();
      }
    } else {
      finishSession();
    }
  }

  function handlePrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
      renderPalette();
      if (window.innerWidth <= 600) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  function handleKeydown(event) {
    if (dom.screenQuiz.classList.contains("hidden")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key.toLowerCase();
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    if (Object.prototype.hasOwnProperty.call(map, key)) {
      event.preventDefault();
      gradeAnswer(map[key]);
    } else if (key === "enter") {
      event.preventDefault();
      handleNext();
    } else if (key === "arrowright") {
      event.preventDefault();
      if (state.currentIndex < state.sessionQuestions.length - 1) handleNext();
    } else if (key === "arrowleft") {
      event.preventDefault();
      handlePrev();
    }
  }

  function bindEvents() {
    document.querySelectorAll('input[name="mode"]').forEach((el) => {
      el.addEventListener("change", updateSetupState);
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
      if (window.confirm("Xóa toàn bộ lịch sử câu hay sai?")) {
        state.wrongStats = {};
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        updateWeakBadge();
        updateSetupState();
      }
    });

    dom.btnStart.addEventListener("click", () => startSession());

    dom.btnHome.addEventListener("click", () => {
      if (
        !dom.screenQuiz.classList.contains("hidden") &&
        !state.submitted &&
        !window.confirm("Thoát bài làm hiện tại và về trang chủ?")
      ) {
        return;
      }
      stopTimer();
      updateWeakBadge();
      updateSetupState();
      switchScreen("setup");
    });

    dom.btnPrev.addEventListener("click", handlePrev);
    dom.btnNext.addEventListener("click", handleNext);

    if (dom.btnTogglePalette && dom.navPaletteCard) {
      dom.btnTogglePalette.addEventListener("click", () => {
        const isCollapsed = dom.navPaletteCard.classList.contains("is-collapsed-mobile");
        setMobilePaletteOpen(isCollapsed);
      });
    }

    dom.btnSubmitExam.addEventListener("click", () => {
      const unanswered = state.answers.filter((a) => a === null).length;
      const msg =
        unanswered > 0
          ? `Bạn còn ${unanswered} câu chưa chọn. Xác nhận nộp bài?`
          : "Xác nhận nộp bài thi thử?";
      if (window.confirm(msg)) {
        finishSession();
      }
    });

    dom.btnRetryWrong.addEventListener("click", () => {
      const wrongIds = new Set();
      state.sessionQuestions.forEach((q, idx) => {
        if (state.answers[idx] !== q.answer) {
          wrongIds.add(q.id);
        }
      });
      const retryPool = state.bank.filter((q) => wrongIds.has(q.id));
      if (retryPool.length > 0) {
        startSession(retryPool, "practice");
      }
    });

    dom.btnRestartNew.addEventListener("click", () => {
      updateWeakBadge();
      updateSetupState();
      switchScreen("setup");
    });

    dom.btnFilterWrong.addEventListener("click", () => {
      state.reviewFilter = "wrong";
      renderReviewList();
    });

    dom.btnFilterAll.addEventListener("click", () => {
      state.reviewFilter = "all";
      renderReviewList();
    });

    document.addEventListener("keydown", handleKeydown);
  }

  function init() {
    loadQuestions();
    state.wrongStats = loadWrongStats();
    dom.totalBankBadge.textContent = `${state.bank.length} câu hỏi`;
    renderTopicSelector();
    updateWeakBadge();
    updateSetupState();
    bindEvents();
  }

  init();
})();
