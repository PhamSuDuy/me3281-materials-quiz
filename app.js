(function () {
  "use strict";

  const STORAGE_KEY = "xstk_mt2013_progress_v1";
  const LETTERS = ["A", "B", "C", "D", "E"];

  const TOPICS = [
    {
      id: "phan-phoi",
      name: "Phân phối xác suất",
      desc: "PMF đồng thời, CDF Logistic/từng mảnh, Mũ, Poisson, Đều, Nhị thức & CLT."
    },
    {
      id: "mot-mau",
      name: "Ước lượng & Kiểm định 1 mẫu",
      desc: "t-test, Z-test tỷ lệ, bẫy phân phối chính xác p̂, χ² phương sai & cỡ mẫu n."
    },
    {
      id: "hai-mau",
      name: "So sánh 2 mẫu",
      desc: "t-gộp, t-Welch, mẫu cặp đôi (t/Z), so sánh 2 tỷ lệ & F-test 2 phương sai."
    },
    {
      id: "anova",
      name: "ANOVA & So sánh bội LSD",
      desc: "Bảng ANOVA 1 nhân tố, thống kê F, miền bác bỏ, Fisher LSD & KTC μ₁ − μ₂."
    },
    {
      id: "hoi-quy",
      name: "Tương quan & Hồi quy đơn",
      desc: "r, R², hệ số góc β̂₁, hệ số chặn β̂₀, MSE/sₑ, KTC cho β₁ & phần dư."
    }
  ];

  // ==================== EXACT STATISTICAL ENGINE (PURE JS) ====================
  const StatEngine = (function () {
    function erf(x) {
      const sign = x < 0 ? -1 : 1;
      const ax = Math.abs(x);
      const t = 1 / (1 + 0.3275911 * ax);
      const y =
        1 -
        (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
          t) *
          Math.exp(-ax * ax);
      return sign * y;
    }

    function normCDF(z) {
      return 0.5 * (1 + erf(z / Math.SQRT2));
    }

    function normPPF(p) {
      let lo = -10;
      let hi = 10;
      for (let i = 0; i < 80; i++) {
        const mid = 0.5 * (lo + hi);
        if (normCDF(mid) < p) lo = mid;
        else hi = mid;
      }
      return 0.5 * (lo + hi);
    }

    function gammaLn(z) {
      const p = [
        676.5203681218851,
        -1259.1392167224028,
        771.32342877765313,
        -176.61502916214059,
        12.507343278686905,
        -0.13857109526572012,
        9.9843695780195716e-6,
        1.5056327351493116e-7
      ];
      if (z < 0.5) {
        return Math.log(Math.PI / Math.sin(Math.PI * z)) - gammaLn(1 - z);
      }
      const zz = z - 1;
      let x = 0.99999999999980993;
      for (let i = 0; i < p.length; i++) {
        x += p[i] / (zz + i + 1);
      }
      const t = zz + p.length - 0.5;
      return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x);
    }

    function tPDF(x, df) {
      const logC =
        gammaLn((df + 1) / 2) - 0.5 * Math.log(df * Math.PI) - gammaLn(df / 2);
      return Math.exp(logC - ((df + 1) / 2) * Math.log(1 + (x * x) / df));
    }

    function tCDF(x, df) {
      if (x === 0) return 0.5;
      const ax = Math.abs(x);
      const n = 400;
      const h = ax / n;
      let s = tPDF(0, df) + tPDF(ax, df);
      for (let i = 1; i < n; i++) {
        s += (i % 2 === 1 ? 4 : 2) * tPDF(i * h, df);
      }
      const area = (s * h) / 3;
      return x > 0 ? Math.min(1, 0.5 + area) : Math.max(0, 0.5 - area);
    }

    function tPPF(p, df) {
      let lo = -120;
      let hi = 120;
      for (let i = 0; i < 70; i++) {
        const mid = 0.5 * (lo + hi);
        if (tCDF(mid, df) < p) lo = mid;
        else hi = mid;
      }
      return 0.5 * (lo + hi);
    }

    function parseNumbers(text) {
      if (!text) return [];
      const matches = text.match(/-?\d+(?:\.\d+)?/g);
      return matches ? matches.map(Number).filter((v) => Number.isFinite(v)) : [];
    }

    function meanAndStd(arr) {
      const n = arr.length;
      const mean = arr.reduce((a, b) => a + b, 0) / n;
      const ss = arr.reduce((a, b) => a + (b - mean) * (b - mean), 0);
      const variance = n > 1 ? ss / (n - 1) : 0;
      return { n, mean, variance, std: Math.sqrt(variance) };
    }

    function getZCritical(conf, useHcmutTable) {
      if (useHcmutTable) {
        if (Math.abs(conf - 0.9) < 1e-6) return 1.64;
        if (Math.abs(conf - 0.95) < 1e-6) return 1.96;
        if (Math.abs(conf - 0.99) < 1e-6) return 2.58;
      }
      return normPPF(1 - (1 - conf) / 2);
    }

    return { normCDF, normPPF, tCDF, tPPF, parseNumbers, meanAndStd, getZCritical };
  })();

  // ==================== STATE & STORAGE ====================
  const allExams = (window.XSTK_DATA && window.XSTK_DATA.exams) || [];
  const allQuestions = (window.XSTK_DATA && window.XSTK_DATA.questions) || [];
  const handbookData = window.XSTK_HANDBOOK || [];
  const patternsRoot = window.XSTK_PATTERNS || { chapters: [], patterns: [], cases: [] };
  const allChapters = patternsRoot.chapters || [];
  const allPatterns = patternsRoot.patterns || [];
  const allCases = patternsRoot.cases || [];

  const questionById = {};
  allQuestions.forEach((q) => {
    questionById[q.id] = q;
  });

  const patternByQuestionId = {};
  allPatterns.forEach((p) => {
    (p.questionIds || []).forEach((qid) => {
      patternByQuestionId[qid] = p;
    });
  });

  let activeChapterFilter = "all";
  let activePatternDisplay = "both"; // "both" | "cases" | "guides"
  let progress = loadProgress();
  let session = null;
  let timerId = null;

  function loadProgress() {
    const fallback = { history: {}, bookmarks: [] };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        history: parsed && typeof parsed.history === "object" ? parsed.history : {},
        bookmarks: Array.isArray(parsed && parsed.bookmarks) ? parsed.bookmarks : []
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {
      // Ignore storage quota errors in private mode
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCasioText(raw) {
    let html = escapeHtml(raw);
    html = html.replace(/`([^`]+)`/g, '<code class="casio-expr">$1</code>');
    html = html.replace(/\[([^\]]+)\]/g, '<kbd class="casio-key">$1</kbd>');
    return html;
  }

  function fmt(num, digits) {
    const d = typeof digits === "number" ? digits : 4;
    if (!Number.isFinite(num)) return "NaN";
    return num.toFixed(d);
  }

  function isOtherOption(text) {
    const lower = String(text).toLowerCase();
    return (
      lower.includes("đáp án khác") ||
      lower.includes("các đáp án") ||
      lower.includes("các câu còn lại")
    );
  }

  function prepareQuestion(rawQ, shuffleOptions) {
    const opts = rawQ.options.slice();
    const indices = opts.map((_, i) => i);

    if (shuffleOptions) {
      // Pin any "Đáp án khác / Các đáp án còn lại" option at its last slot
      const otherIdx = opts.findIndex(isOtherOption);
      const movable = indices.filter((i) => i !== otherIdx);
      for (let i = movable.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = movable[i];
        movable[i] = movable[j];
        movable[j] = tmp;
      }
      const finalOrder = otherIdx >= 0 ? [...movable, otherIdx] : movable;
      const mappedOpts = finalOrder.map((i) => opts[i]);
      const mappedAnswer = finalOrder.indexOf(rawQ.answer);
      return {
        ...rawQ,
        displayOptions: mappedOpts,
        displayAnswer: mappedAnswer
      };
    }

    return {
      ...rawQ,
      displayOptions: opts,
      displayAnswer: rawQ.answer
    };
  }

  // ==================== VIEW NAVIGATION ====================
  const viewEls = {
    home: document.getElementById("view-home"),
    patterns: document.getElementById("view-patterns"),
    quiz: document.getElementById("view-quiz"),
    handbook: document.getElementById("view-handbook"),
    calculator: document.getElementById("view-calculator")
  };

  function switchView(viewName) {
    Object.keys(viewEls).forEach((k) => {
      viewEls[k].classList.toggle("active", k === viewName);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    if (viewName === "home") {
      renderHomeStats();
      renderTopicGrid();
    } else if (viewName === "quiz") {
      updateQuizEmptyOrActive();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== HOME RENDERING ====================
  function renderHomeStats() {
    document.getElementById("statTotalQ").textContent = String(allQuestions.length);
    const ids = Object.keys(progress.history);
    const doneCount = ids.length;
    const correctCount = ids.filter((id) => progress.history[id] && progress.history[id].correct).length;
    const acc = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

    document.getElementById("statDoneQ").textContent = String(doneCount);
    document.getElementById("statAccRate").textContent = acc + "%";
    document.getElementById("statBookmarkCount").textContent = String(progress.bookmarks.length);
  }

  function renderExamGrid() {
    const grid = document.getElementById("examGrid");
    const cards = allExams.map((ex) => {
      return `
        <article class="exam-card">
          <div class="exam-card-top">
            <span class="exam-code-badge">Mã đề ${escapeHtml(ex.code)}</span>
            <span class="exam-time-badge">${ex.totalQuestions} câu • ${ex.durationMinutes} phút</span>
          </div>
          <h4>${escapeHtml(ex.title)}</h4>
          <div class="exam-card-meta">${escapeHtml(ex.semester)}</div>
          <p class="exam-card-desc">${escapeHtml(ex.highlights)}</p>
          <div class="exam-card-actions">
            <button class="btn btn-primary btn-sm" data-start-exam="${escapeHtml(ex.id)}" data-mode="exam" type="button">Thi tính giờ</button>
            <button class="btn btn-secondary btn-sm" data-start-exam="${escapeHtml(ex.id)}" data-mode="practice" type="button">Luyện chi tiết</button>
          </div>
        </article>
      `;
    });

    // Add 6th card: Synthetic Random Exam matching 5-part MT2013 structure
    cards.push(`
      <article class="exam-card">
        <div class="exam-card-top">
          <span class="exam-code-badge">Đề tổng hợp</span>
          <span class="exam-time-badge">22 câu • 70 phút</span>
        </div>
        <h4>Đề Thi Thử Ngẫu Nhiên Chuẩn 5 Phần</h4>
        <div class="exam-card-meta">Trộn đều từ toàn bộ 120 câu hỏi MT2013</div>
        <p class="exam-card-desc">Gồm 5 câu Phân phối XS, 4 câu 1 mẫu, 5 câu So sánh 2 mẫu, 4 câu ANOVA &amp; LSD và 4 câu Tương quan – Hồi quy.</p>
        <div class="exam-card-actions">
          <button class="btn btn-primary btn-sm" data-start-random="exam" type="button">Thi tính giờ</button>
          <button class="btn btn-secondary btn-sm" data-start-random="practice" type="button">Luyện nhanh</button>
        </div>
      </article>
    `);

    grid.innerHTML = cards.join("");
  }

  function renderTopicGrid() {
    const grid = document.getElementById("topicGrid");
    const wrongIds = Object.keys(progress.history).filter(
      (id) => progress.history[id] && !progress.history[id].correct
    );
    const boTroCount = allQuestions.filter((q) => q.examId === "bo-tro").length;

    const cards = TOPICS.map((t) => {
      const count = allQuestions.filter((q) => q.topic === t.id).length;
      return `
        <button class="topic-card" data-start-topic="${escapeHtml(t.id)}" type="button">
          <div class="topic-card-head">
            <span class="topic-count">${count} câu</span>
          </div>
          <h4>${escapeHtml(t.name)}</h4>
          <p>${escapeHtml(t.desc)}</p>
        </button>
      `;
    });

    cards.push(`
      <button class="topic-card special" data-start-special="bo-tro" type="button">
        <div class="topic-card-head">
          <span class="topic-count">${boTroCount} câu</span>
        </div>
        <h4>Chuyên đề Bổ trợ (HK231 &amp; Đề cương)</h4>
        <p>So sánh 2 tỷ lệ (HK231 Q16–20), Phân phối Mũ, Kiểm định χ² phương sai &amp; F-test 2 phương sai.</p>
      </button>
      <button class="topic-card special" data-start-special="wrong" type="button">
        <div class="topic-card-head">
          <span class="topic-count">${wrongIds.length} câu</span>
        </div>
        <h4>Ôn câu hay sai</h4>
        <p>Tập trung giải lại những câu bạn từng chọn nhầm để tránh mất điểm lặp lại.</p>
      </button>
      <button class="topic-card special" data-start-special="bookmarks" type="button">
        <div class="topic-card-head">
          <span class="topic-count">${progress.bookmarks.length} câu</span>
        </div>
        <h4>Câu đã đánh dấu ⭐</h4>
        <p>Bộ câu hỏi bạn đánh dấu lưu lại để xem nhanh trước giờ vào phòng thi.</p>
      </button>
    `);

    grid.innerHTML = cards.join("");
  }

  // ==================== SESSION CREATION ====================
  function buildRandomExamQuestions() {
    const quota = {
      "phan-phoi": 5,
      "mot-mau": 4,
      "hai-mau": 5,
      anova: 4,
      "hoi-quy": 4
    };
    const picked = [];
    Object.keys(quota).forEach((topicId) => {
      const pool = allQuestions.filter((q) => q.topic === topicId).slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      picked.push(...pool.slice(0, quota[topicId]));
    });
    return picked;
  }

  function startSession(opts) {
    const { title, mode, questions, durationMinutes, allowShuffle } = opts;
    if (!questions || questions.length === 0) {
      alert("Chưa có câu hỏi nào trong mục này!");
      return;
    }

    stopTimer();
    const usePenalty = document.getElementById("optPenalty").checked;
    const shuffleOpt = allowShuffle && document.getElementById("optShuffleOptions").checked;

    session = {
      title,
      mode, // "exam" | "practice"
      usePenalty,
      durationSeconds: (durationMinutes || 70) * 60,
      remainingSeconds: (durationMinutes || 70) * 60,
      questions: questions.map((q) => prepareQuestion(q, shuffleOpt)),
      answers: new Array(questions.length).fill(null),
      currentIndex: 0,
      submitted: false,
      reviewFilter: "all",
      rawSourceQuestions: questions.slice()
    };

    document.getElementById("quizResultWrap").classList.add("hidden");
    document.getElementById("quizEmptyState").classList.add("hidden");
    document.getElementById("quizActiveWrap").classList.remove("hidden");

    document.getElementById("quizSessionTitle").textContent = session.title;
    document.getElementById("quizModeBadge").textContent =
      session.mode === "exam" ? "Thi tính giờ" : "Luyện giải chi tiết";
    document.getElementById("quizPenaltyBadge").classList.toggle("hidden", !session.usePenalty);
    document.getElementById("btnSubmitExam").textContent =
      session.mode === "exam" ? "Nộp bài" : "Xem tổng kết";

    const timerEl = document.getElementById("quizTimer");
    if (session.mode === "exam") {
      timerEl.classList.remove("hidden", "warning");
      updateTimerDisplay();
      timerId = window.setInterval(() => {
        if (!session || session.submitted) {
          stopTimer();
          return;
        }
        session.remainingSeconds -= 1;
        updateTimerDisplay();
        if (session.remainingSeconds <= 0) {
          stopTimer();
          submitSession();
        }
      }, 1000);
    } else {
      timerEl.classList.add("hidden");
    }

    renderCurrentQuestion();
    renderPalette();
    switchView("quiz");
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function updateTimerDisplay() {
    if (!session) return;
    const sec = Math.max(0, session.remainingSeconds);
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    const timerEl = document.getElementById("quizTimer");
    timerEl.textContent = `${mm}:${ss}`;
    timerEl.classList.toggle("warning", sec <= 300);
  }

  function updateQuizEmptyOrActive() {
    const empty = document.getElementById("quizEmptyState");
    const active = document.getElementById("quizActiveWrap");
    const result = document.getElementById("quizResultWrap");
    if (!session) {
      empty.classList.remove("hidden");
      active.classList.add("hidden");
      result.classList.add("hidden");
    } else if (session.submitted) {
      empty.classList.add("hidden");
      active.classList.add("hidden");
      result.classList.remove("hidden");
    } else {
      empty.classList.add("hidden");
      active.classList.remove("hidden");
      result.classList.add("hidden");
    }
  }

  // ==================== QUIZ RENDERING ====================
  function renderTableHtml(table) {
    if (!table || !table.headers || !table.rows) return "";
    const ths = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `<table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  }

  function renderCurrentQuestion() {
    if (!session) return;
    const idx = session.currentIndex;
    const total = session.questions.length;
    const q = session.questions[idx];
    const chosen = session.answers[idx];
    const revealed = session.mode === "practice" && chosen !== null;

    document.getElementById("qIndexLabel").textContent = `Câu ${idx + 1} / ${total}`;
    document.getElementById("qSourceBadge").textContent = q.examLabel;
    document.getElementById("qTopicBadge").textContent = q.topicName;

    const answeredCount = session.answers.filter((a) => a !== null).length;
    document.getElementById("quizProgressFill").style.width =
      Math.round((answeredCount / total) * 100) + "%";

    // Bookmark button
    const isStar = progress.bookmarks.includes(q.id);
    const bmBtn = document.getElementById("btnBookmark");
    bmBtn.classList.toggle("active", isStar);
    bmBtn.textContent = isStar ? "★ Đã đánh dấu" : "☆ Đánh dấu";

    // Context box
    const ctxBox = document.getElementById("qContextBox");
    if (q.context || q.table) {
      ctxBox.classList.remove("hidden");
      document.getElementById("qContextTitle").textContent = q.contextTitle || "Dữ kiện đề bài";
      document.getElementById("qContextText").textContent = q.context || "";
      const tblWrap = document.getElementById("qTableWrap");
      if (q.table) {
        tblWrap.classList.remove("hidden");
        tblWrap.innerHTML = renderTableHtml(q.table);
      } else {
        tblWrap.classList.add("hidden");
        tblWrap.innerHTML = "";
      }
    } else {
      ctxBox.classList.add("hidden");
    }

    document.getElementById("qPromptText").textContent = q.question;

    // Options A–E
    const optList = document.getElementById("qOptionsList");
    optList.innerHTML = q.displayOptions
      .map((optText, i) => {
        let cls = "option-btn";
        if (revealed) {
          if (i === q.displayAnswer) cls += " correct";
          else if (i === chosen) cls += " wrong";
        } else if (i === chosen) {
          cls += " selected";
        }
        return `
          <button class="${cls}" data-opt-index="${i}" type="button">
            <span class="option-letter">${LETTERS[i]}</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    // Clear choice button in Exam mode (for avoiding 20% penalty)
    const clearBtn = document.getElementById("btnClearChoice");
    clearBtn.classList.toggle("hidden", !(session.mode === "exam" && chosen !== null));

    // Method & Casio hint box (collapsed by default on each question)
    const hintBtn = document.getElementById("btnToggleMethodHint");
    const hintBox = document.getElementById("qMethodHintBox");
    const pat = patternByQuestionId[q.id];
    hintBox.classList.add("hidden");
    if (pat) {
      hintBtn.classList.remove("hidden");
      hintBtn.textContent = "🧮 Cách giải & bấm máy Casio";
      hintBox.innerHTML = `
        <div class="method-hint-head">
          <span>${escapeHtml(pat.code)} — ${escapeHtml(pat.title)}</span>
          <span class="pat-freq">${escapeHtml(pat.frequency)}</span>
        </div>
        <div class="method-hint-grid">
          <div class="pat-panel pat-panel-steps">
            <div class="pat-panel-title">Quy trình giải</div>
            <ol class="pat-list">${pat.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
          </div>
          <div class="pat-panel pat-panel-casio">
            <div class="pat-panel-title">Bấm máy Casio fx-580VN X</div>
            <ul class="pat-list">${pat.casio580.map((s) => `<li>${formatCasioText(s)}</li>`).join("")}</ul>
            <div class="casio-570-note"><strong>fx-570VN PLUS:</strong> ${formatCasioText(pat.casio570)}</div>
          </div>
        </div>
        <div class="pat-trap" style="margin-top:10px;"><strong>⚠ Lưu ý tránh bẫy trừ 20%:</strong> ${escapeHtml(pat.trap)}</div>
      `;
    } else {
      hintBtn.classList.add("hidden");
      hintBox.innerHTML = "";
    }

    // Explanation box (practice mode after choosing)
    const expBox = document.getElementById("qExplanationBox");
    if (revealed) {
      const ok = chosen === q.displayAnswer;
      expBox.classList.remove("hidden", "is-ok", "is-bad");
      expBox.classList.add(ok ? "is-ok" : "is-bad");
      document.getElementById("qExpHeader").textContent = ok
        ? `✓ Chính xác! Đáp án đúng là ${LETTERS[q.displayAnswer]}.`
        : `✕ Chưa đúng — Đáp án đúng là ${LETTERS[q.displayAnswer]}.`;
      document.getElementById("qExpBody").textContent = q.explanation;
    } else {
      expBox.classList.add("hidden");
    }

    document.getElementById("btnPrevQ").disabled = idx === 0;
    document.getElementById("btnNextQ").textContent =
      idx === total - 1 ? "Hoàn tất & Nộp bài →" : "Câu tiếp theo →";
  }

  function renderPalette() {
    if (!session) return;
    const grid = document.getElementById("paletteGrid");
    const answered = session.answers.filter((a) => a !== null).length;
    document.getElementById("paletteSummary").textContent = `${answered}/${session.questions.length} đã chọn`;

    grid.innerHTML = session.questions
      .map((q, i) => {
        const ans = session.answers[i];
        const cls = ["pal-item"];
        if (i === session.currentIndex) cls.push("current");
        if (ans !== null) {
          if (session.mode === "practice") {
            cls.push(ans === q.displayAnswer ? "correct" : "wrong");
          } else {
            cls.push("answered");
          }
        }
        if (progress.bookmarks.includes(q.id)) cls.push("bookmarked");
        return `<button class="${cls.join(" ")}" data-pal-index="${i}" type="button">${i + 1}</button>`;
      })
      .join("");
  }

  function selectOption(optIdx) {
    if (!session || session.submitted) return;
    const idx = session.currentIndex;
    const q = session.questions[idx];
    if (optIdx < 0 || optIdx >= q.displayOptions.length) return;

    session.answers[idx] = optIdx;
    if (session.mode === "practice") {
      recordQuestionHistory(q.id, optIdx === q.displayAnswer);
    }
    renderCurrentQuestion();
    renderPalette();
  }

  function clearCurrentChoice() {
    if (!session || session.submitted || session.mode !== "exam") return;
    session.answers[session.currentIndex] = null;
    renderCurrentQuestion();
    renderPalette();
  }

  function toggleCurrentBookmark() {
    if (!session) return;
    const q = session.questions[session.currentIndex];
    const i = progress.bookmarks.indexOf(q.id);
    if (i >= 0) progress.bookmarks.splice(i, 1);
    else progress.bookmarks.push(q.id);
    saveProgress();
    renderCurrentQuestion();
    renderPalette();
  }

  function recordQuestionHistory(qId, isCorrect) {
    const prev = progress.history[qId] || { attempts: 0, correct: false };
    progress.history[qId] = {
      attempts: prev.attempts + 1,
      correct: isCorrect,
      updatedAt: Date.now()
    };
    saveProgress();
  }

  // ==================== SUBMIT & RESULTS ====================
  function submitSession() {
    if (!session || session.submitted) return;
    stopTimer();
    session.submitted = true;

    const total = session.questions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const byTopic = {};
    TOPICS.forEach((t) => {
      byTopic[t.id] = { name: t.name, total: 0, correct: 0 };
    });

    session.questions.forEach((q, i) => {
      const ans = session.answers[i];
      if (!byTopic[q.topic]) byTopic[q.topic] = { name: q.topicName, total: 0, correct: 0 };
      byTopic[q.topic].total += 1;

      if (ans === null) {
        skipped += 1;
      } else if (ans === q.displayAnswer) {
        correct += 1;
        byTopic[q.topic].correct += 1;
        recordQuestionHistory(q.id, true);
      } else {
        wrong += 1;
        recordQuestionHistory(q.id, false);
      }
    });

    const perQ = 10 / total;
    const rawScore = correct * perQ;
    const penaltyScore = Math.max(0, (correct - 0.2 * wrong) * perQ);
    const displayScore = session.usePenalty ? penaltyScore : rawScore;

    document.getElementById("quizActiveWrap").classList.add("hidden");
    document.getElementById("quizResultWrap").classList.remove("hidden");

    document.getElementById("resScoreMain").textContent = displayScore.toFixed(2);
    document.getElementById("resExamBadge").textContent = session.usePenalty
      ? "Đã áp dụng trừ 20% điểm câu sai"
      : "Chế độ không trừ điểm câu sai";
    document.getElementById("resTitle").textContent = session.title;
    document.getElementById("resSubline").textContent = session.usePenalty
      ? `Điểm chính thức MT2013: (${correct} đúng − 0.2 × ${wrong} sai) × ${perQ.toFixed(4)} = ${penaltyScore.toFixed(2)} / 10.`
      : `Bạn trả lời đúng ${correct}/${total} câu (${Math.round((correct / total) * 100)}%).`;

    document.getElementById("resCorrect").textContent = String(correct);
    document.getElementById("resWrong").textContent = String(wrong);
    document.getElementById("resSkipped").textContent = String(skipped);
    document.getElementById("resNoPenalty").textContent = rawScore.toFixed(2);

    const retryWrongBtn = document.getElementById("btnRetryWrong");
    retryWrongBtn.classList.toggle("hidden", wrong + skipped === 0);

    // Topic breakdown
    const bdWrap = document.getElementById("resTopicBreakdown");
    bdWrap.innerHTML = Object.keys(byTopic)
      .filter((k) => byTopic[k].total > 0)
      .map((k) => {
        const item = byTopic[k];
        const pct = Math.round((item.correct / item.total) * 100);
        return `
          <div class="bd-row">
            <div class="bd-top">
              <span>${escapeHtml(item.name)}</span>
              <span>${item.correct}/${item.total} (${pct}%)</span>
            </div>
            <div class="bd-bar"><div class="bd-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join("");

    session.reviewFilter = "all";
    document.querySelectorAll("#reviewFilters .filter-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.filter === "all");
    });
    renderReviewList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReviewList() {
    if (!session) return;
    const filter = session.reviewFilter || "all";
    const list = document.getElementById("reviewList");

    const items = session.questions
      .map((q, i) => ({ q, i, ans: session.answers[i] }))
      .filter(({ q, ans }) => {
        if (filter === "wrong") return ans !== null && ans !== q.displayAnswer;
        if (filter === "skipped") return ans === null;
        if (filter === "correct") return ans === q.displayAnswer;
        return true;
      });

    if (items.length === 0) {
      list.innerHTML = `<div class="empty-state"><p>Không có câu hỏi nào khớp bộ lọc này.</p></div>`;
      return;
    }

    list.innerHTML = items
      .map(({ q, i, ans }) => {
        const isSkip = ans === null;
        const isOk = ans === q.displayAnswer;
        const cls = isSkip ? "is-skip" : isOk ? "is-ok" : "is-bad";
        const statusText = isSkip
          ? "Bỏ trống (0đ)"
          : isOk
          ? "✓ Chính xác"
          : `✕ Bạn chọn ${LETTERS[ans]}`;
        const correctText = `${LETTERS[q.displayAnswer]}. ${q.displayOptions[q.displayAnswer]}`;
        const userText = isSkip
          ? "Không chọn đáp án"
          : `${LETTERS[ans]}. ${q.displayOptions[ans]}`;
        return `
          <article class="review-item ${cls}">
            <div class="review-item-head">
              <span>Câu ${i + 1} • ${escapeHtml(q.examLabel)} • ${escapeHtml(q.topicName)}</span>
              <span>${escapeHtml(statusText)}</span>
            </div>
            <div class="review-q">${escapeHtml(q.question)}</div>
            <div class="review-ans">
              <div><strong>Bạn chọn:</strong> ${escapeHtml(userText)}</div>
              <div><strong>Đáp án đúng:</strong> ${escapeHtml(correctText)}</div>
            </div>
            <div class="review-exp">${escapeHtml(q.explanation)}</div>
          </article>
        `;
      })
      .join("");
  }

  // ==================== PATTERNS BY CHAPTER RENDERING ====================
  function renderChapterPills() {
    const pillsWrap = document.getElementById("chapterPills");
    const pills = [
      { id: "all", label: `Tất cả (${allChapters.length} chương • ${allPatterns.length} dạng)` },
      ...allChapters.map((ch) => ({
        id: ch.id,
        label: `${ch.code}: ${ch.title.split("(")[0].trim()}`
      }))
    ];
    pillsWrap.innerHTML = pills
      .map(
        (p) =>
          `<button class="chapter-pill ${activeChapterFilter === p.id ? "active" : ""}" data-chapter-filter="${escapeHtml(p.id)}" type="button">${escapeHtml(p.label)}</button>`
      )
      .join("");
  }

  function renderPatterns(query) {
    const q = (query || "").trim().toLowerCase();
    const wrap = document.getElementById("patternsContainer");
    const showCases = activePatternDisplay === "both" || activePatternDisplay === "cases";
    const showGuides = activePatternDisplay === "both" || activePatternDisplay === "guides";

    const blocks = allChapters
      .filter((ch) => activeChapterFilter === "all" || ch.id === activeChapterFilter)
      .map((ch) => {
        const chCases = allCases.filter((cs) => {
          if (cs.chapterId !== ch.id) return false;
          if (!q) return true;
          const blob = [ch.code, ch.title, cs.source, cs.tag, cs.title, cs.flow].join(" ").toLowerCase();
          return blob.includes(q);
        });

        const pats = allPatterns.filter((p) => {
          if (p.chapterId !== ch.id) return false;
          if (!q) return true;
          const blob = [
            ch.code,
            ch.title,
            p.code,
            p.title,
            p.recognize,
            p.example,
            p.trap,
            p.casio570,
            ...(p.steps || []),
            ...(p.casio580 || [])
          ]
            .join(" ")
            .toLowerCase();
          return blob.includes(q);
        });

        const hasVisibleCases = showCases && chCases.length > 0;
        const hasVisibleGuides = showGuides && pats.length > 0;
        if (!hasVisibleCases && !hasVisibleGuides) return "";

        const chapterQCount = allCases
          .filter((cs) => cs.chapterId === ch.id)
          .reduce((acc, cs) => acc + (cs.questionIds ? cs.questionIds.length : 0), 0);

        const casesHtml = hasVisibleCases
          ? `
            <div class="cases-subhead">
              <span>📋 Cụm bài tập mini tách từ đề thi thật (${chCases.length} cụm bài — làm liền mạch như đề thi)</span>
            </div>
            <div class="cases-grid">
              ${chCases
                .map((cs) => {
                  const cnt = (cs.questionIds || []).length;
                  return `
                    <article class="case-card">
                      <div class="case-top">
                        <span class="case-source">${escapeHtml(cs.source)}</span>
                        <span class="case-count">${cnt} câu liền mạch</span>
                      </div>
                      <h5>${escapeHtml(cs.title)}</h5>
                      <div class="case-tag">${escapeHtml(cs.tag)}</div>
                      <p class="case-flow">${escapeHtml(cs.flow)}</p>
                      <div class="case-actions">
                        <button class="btn btn-primary btn-sm" data-start-case="${escapeHtml(cs.id)}" data-case-mode="practice" type="button">Luyện giải (${cnt} câu)</button>
                        <button class="btn btn-secondary btn-sm" data-start-case="${escapeHtml(cs.id)}" data-case-mode="exam" type="button">Thử sức</button>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          `
          : "";

        const cardsHtml = hasVisibleGuides
          ? `
            <div class="cases-subhead">
              <span>🧮 Hướng dẫn cách giải &amp; Phím bấm Casio chi tiết (${pats.length} dạng bài của ${escapeHtml(ch.code)})</span>
            </div>
            ${pats
              .map((p) => {
                const count = (p.questionIds || []).length;
                return `
                  <article class="pattern-card">
                    <div class="pattern-head">
                      <div class="pattern-head-info">
                        <div class="pattern-badges">
                          <span class="pat-code">${escapeHtml(p.code)}</span>
                          <span class="pat-freq">${escapeHtml(p.frequency)}</span>
                          <span class="pat-qcount">${count} câu trong ngân hàng</span>
                        </div>
                        <h5>${escapeHtml(p.title)}</h5>
                      </div>
                      <button class="btn btn-primary btn-sm" data-practice-pattern="${escapeHtml(p.id)}" type="button">
                        Luyện ngay ${count} câu →
                      </button>
                    </div>

                    <div class="pat-recognize">
                      <strong>Nhận diện đề thi:</strong> ${escapeHtml(p.recognize)}
                    </div>

                    <div class="pattern-columns">
                      <div class="pat-panel pat-panel-steps">
                        <div class="pat-panel-title">Quy trình giải từng bước</div>
                        <ol class="pat-list">
                          ${p.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
                        </ol>
                      </div>
                      <div class="pat-panel pat-panel-casio">
                        <div class="pat-panel-title">Bấm máy Casio fx-580VN X (Chi tiết từng phím)</div>
                        <ul class="pat-list">
                          ${p.casio580.map((s) => `<li>${formatCasioText(s)}</li>`).join("")}
                        </ul>
                        <div class="casio-570-note">
                          <strong>Ghi chú fx-570VN PLUS:</strong> ${formatCasioText(p.casio570)}
                        </div>
                      </div>
                    </div>

                    <div class="pattern-bottom">
                      <div class="pat-example"><strong>Ví dụ đề thật:</strong> ${escapeHtml(p.example)}</div>
                      <div class="pat-trap"><strong>⚠ Bẫy hay bị trừ 20%:</strong> ${escapeHtml(p.trap)}</div>
                    </div>
                  </article>
                `;
              })
              .join("")}
          `
          : "";

        return `
          <div class="chapter-block">
            <div class="chapter-banner">
              <div>
                <div class="chapter-banner-meta">
                  <span class="ch-code-pill">${escapeHtml(ch.code)}</span>
                  <span class="ch-weight-pill">${escapeHtml(ch.examWeight)}</span>
                  <span class="ch-weight-pill">${chCases.length} cụm đề • ${chapterQCount} câu</span>
                </div>
                <h4>${escapeHtml(ch.title)}</h4>
                <p>${escapeHtml(ch.summary)}</p>
              </div>
              <button class="btn btn-primary btn-sm" data-practice-chapter="${escapeHtml(ch.id)}" type="button">
                Luyện trọn ${escapeHtml(ch.code)} (${chapterQCount} câu)
              </button>
            </div>
            ${casesHtml}
            ${cardsHtml}
          </div>
        `;
      })
      .filter(Boolean);

    wrap.innerHTML =
      blocks.length > 0
        ? blocks.join("")
        : `<div class="empty-state"><p>Không tìm thấy cụm bài hoặc dạng bài nào khớp với "${escapeHtml(query)}".</p></div>`;
  }

  // ==================== HANDBOOK RENDERING ====================
  function renderHandbook(query) {
    const q = (query || "").trim().toLowerCase();
    const wrap = document.getElementById("handbookContainer");

    const sheetsHtml = handbookData
      .map((sheet) => {
        const matchedFormulas = sheet.formulas.filter((f) => {
          if (!q) return true;
          return (
            sheet.title.toLowerCase().includes(q) ||
            sheet.summary.toLowerCase().includes(q) ||
            f.name.toLowerCase().includes(q) ||
            f.expr.toLowerCase().includes(q) ||
            f.note.toLowerCase().includes(q)
          );
        });
        if (matchedFormulas.length === 0) return "";
        return `
          <section class="hb-sheet">
            <div class="hb-head">
              <span class="hb-badge">${escapeHtml(sheet.badge)}</span>
              <h4>${escapeHtml(sheet.title)}</h4>
            </div>
            <p class="hb-summary">${escapeHtml(sheet.summary)}</p>
            <div class="hb-list">
              ${matchedFormulas
                .map(
                  (f) => `
                  <div class="hb-item">
                    <div class="hb-item-name">${escapeHtml(f.name)}</div>
                    <div class="hb-item-expr">${escapeHtml(f.expr)}</div>
                    <div class="hb-item-note">${escapeHtml(f.note)}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>
        `;
      })
      .filter(Boolean);

    wrap.innerHTML =
      sheetsHtml.length > 0
        ? sheetsHtml.join("")
        : `<div class="empty-state"><p>Không tìm thấy công thức nào khớp với "${escapeHtml(query)}".</p></div>`;
  }

  // ==================== CALCULATOR (4 TABS) ====================
  function kvHtml(pairs) {
    return `<div class="out-grid">${pairs
      .map(
        ([k, v]) =>
          `<div class="out-kv"><span class="out-k">${escapeHtml(k)}</span><span class="out-v">${escapeHtml(v)}</span></div>`
      )
      .join("")}</div>`;
  }

  function runOneSampleCalc() {
    const out = document.getElementById("outOneSample");
    const nums = StatEngine.parseNumbers(document.getElementById("c1Data").value);
    if (nums.length < 2) {
      out.innerHTML = `<div class="out-err">Vui lòng nhập ít nhất 2 giá trị số cho mẫu.</div>`;
      return;
    }
    const mu0 = parseFloat(document.getElementById("c1Mu0").value);
    const conf = parseFloat(document.getElementById("c1Conf").value);
    const sigma = parseFloat(document.getElementById("c1Sigma").value);
    const eps = parseFloat(document.getElementById("c1Eps").value);
    const useHcmut = document.getElementById("c1ZMode").value === "hcmut";

    const st = StatEngine.meanAndStd(nums);
    const df = st.n - 1;
    const se = st.std / Math.sqrt(st.n);
    const tStat = Number.isFinite(mu0) ? (st.mean - mu0) / se : NaN;
    const alpha = 1 - conf;
    const tCrit = StatEngine.tPPF(1 - alpha / 2, df);
    const ciLo = st.mean - tCrit * se;
    const ciHi = st.mean + tCrit * se;

    const zCrit = StatEngine.getZCritical(conf, useHcmut);
    let nMinText = "—";
    if (Number.isFinite(sigma) && sigma > 0 && Number.isFinite(eps) && eps > 0) {
      const nRaw = Math.pow((zCrit * sigma) / eps, 2);
      nMinText = `${Math.ceil(nRaw)} (chính xác: ${fmt(nRaw, 2)})`;
    }

    out.innerHTML =
      kvHtml([
        ["Cỡ mẫu n / Bậc tự do df", `${st.n} / df = ${df}`],
        ["Trung bình mẫu (x̄)", fmt(st.mean)],
        ["Độ lệch chuẩn mẫu (s, chia n−1)", fmt(st.std)],
        ["Sai số chuẩn SE = s / √n", fmt(se)],
        ["Thống kê kiểm định T", fmt(tStat)],
        [`Giá trị tới hạn t(${fmt(alpha / 2, 3)}; ${df})`, fmt(tCrit)],
        [`KTC ${Math.round(conf * 100)}% cho μ`, `[${fmt(ciLo)}, ${fmt(ciHi)}]`],
        [`Cỡ mẫu tối thiểu n (z = ${fmt(zCrit, useHcmut ? 2 : 4)})`, nMinText]
      ]) +
      `<div class="out-note">• Kiểm tra lại quy ước Z: với KTC 90% / 95% / 99%, đề MT2013 thường dùng z = 1.64 / 1.96 / 2.58 khi tính cỡ mẫu n.</div>`;
  }

  function updateTwoSampleVisibility() {
    const type = document.getElementById("c2Type").value;
    document.getElementById("c2IndepBox").classList.toggle("hidden", type !== "indep");
    document.getElementById("c2PairedBox").classList.toggle("hidden", type !== "paired");
    document.getElementById("c2PropBox").classList.toggle("hidden", type !== "prop");
  }

  function runTwoSampleCalc() {
    const out = document.getElementById("outTwoSample");
    const type = document.getElementById("c2Type").value;
    const conf = parseFloat(document.getElementById("c2Conf").value);
    const alpha = 1 - conf;

    if (type === "indep") {
      const n1 = parseInt(document.getElementById("c2n1").value, 10);
      const x1 = parseFloat(document.getElementById("c2x1").value);
      const s1 = parseFloat(document.getElementById("c2s1").value);
      const n2 = parseInt(document.getElementById("c2n2").value, 10);
      const x2 = parseFloat(document.getElementById("c2x2").value);
      const s2 = parseFloat(document.getElementById("c2s2").value);
      if (!(n1 > 1 && n2 > 1 && s1 >= 0 && s2 >= 0)) {
        out.innerHTML = `<div class="out-err">Vui lòng nhập hợp lệ n₁, n₂ ≥ 2 và s₁, s₂ ≥ 0.</div>`;
        return;
      }
      const dfPool = n1 + n2 - 2;
      const sp2 = ((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / dfPool;
      const sePool = Math.sqrt(sp2 * (1 / n1 + 1 / n2));
      const tPool = (x1 - x2) / sePool;
      const tcPool = StatEngine.tPPF(1 - alpha / 2, dfPool);

      const v1 = (s1 * s1) / n1;
      const v2 = (s2 * s2) / n2;
      const seWelch = Math.sqrt(v1 + v2);
      const tWelch = (x1 - x2) / seWelch;
      const dfWelch = ((v1 + v2) * (v1 + v2)) / ((v1 * v1) / (n1 - 1) + (v2 * v2) / (n2 - 1));

      out.innerHTML =
        kvHtml([
          ["Phương sai gộp sₚ²", fmt(sp2)],
          ["SE (t-gộp) / df = n₁+n₂−2", `${fmt(sePool)} (df = ${dfPool})`],
          ["Thống kê T (t-gộp)", fmt(tPool)],
          [`KTC ${Math.round(conf * 100)}% (t-gộp)`, `[${fmt(x1 - x2 - tcPool * sePool)}, ${fmt(x1 - x2 + tcPool * sePool)}]`],
          ["SE (Welch) / df Welch", `${fmt(seWelch)} (df ≈ ${fmt(dfWelch, 2)})`],
          ["Thống kê T (Welch)", fmt(tWelch)]
        ]) +
        `<div class="out-note">• Giá trị tới hạn 1 phía (α = ${fmt(alpha, 2)}, df = ${dfPool}): t(α; df) = ${fmt(StatEngine.tPPF(1 - alpha, dfPool))}.</div>`;
      return;
    }

    if (type === "paired") {
      const xs = StatEngine.parseNumbers(document.getElementById("c2PairX").value);
      const ys = StatEngine.parseNumbers(document.getElementById("c2PairY").value);
      if (xs.length < 2 || xs.length !== ys.length) {
        out.innerHTML = `<div class="out-err">Hai dãy X và Y phải có cùng số lượng (≥ 2 phần tử).</div>`;
        return;
      }
      const diffs = xs.map((v, i) => v - ys[i]);
      const st = StatEngine.meanAndStd(diffs);
      const sigmaDRaw = document.getElementById("c2SigmaD").value.trim();
      const hasSigma = sigmaDRaw !== "" && Number.isFinite(parseFloat(sigmaDRaw)) && parseFloat(sigmaDRaw) > 0;

      if (hasSigma) {
        const sigmaD = parseFloat(sigmaDRaw);
        const se = sigmaD / Math.sqrt(st.n);
        const zStat = st.mean / se;
        const zCrit = StatEngine.normPPF(1 - alpha / 2);
        out.innerHTML =
          kvHtml([
            ["Chế độ", `Z-test mẫu cặp (σ_D = ${sigmaD})`],
            ["Trung bình hiệu d̄ = X̄ − Ȳ", fmt(st.mean)],
            ["Sai số chuẩn σ_D / √n", fmt(se)],
            ["Thống kê kiểm định Z", fmt(zStat)],
            [`KTC ${Math.round(conf * 100)}% cho μ_D`, `(${fmt(st.mean - zCrit * se)}, ${fmt(st.mean + zCrit * se)})`],
            ["Giá trị tới hạn Z (2 phía)", fmt(zCrit)]
          ]);
      } else {
        const df = st.n - 1;
        const se = st.std / Math.sqrt(st.n);
        const tStat = st.mean / se;
        const tCrit = StatEngine.tPPF(1 - alpha / 2, df);
        out.innerHTML =
          kvHtml([
            ["Chế độ", `t-test mẫu cặp (df = ${df})`],
            ["Trung bình hiệu d̄", fmt(st.mean)],
            ["Độ lệch chuẩn hiệu s_d", fmt(st.std)],
            ["Sai số chuẩn s_d / √n", fmt(se)],
            ["Thống kê kiểm định T", fmt(tStat)],
            [`KTC ${Math.round(conf * 100)}% cho μ_D`, `(${fmt(st.mean - tCrit * se)}, ${fmt(st.mean + tCrit * se)})`]
          ]) +
          `<div class="out-note">• Các hiệu dᵢ = Xᵢ − Yᵢ: ${diffs.map((d) => fmt(d, 2)).join(", ")}.</div>`;
      }
      return;
    }

    // 2 Proportions
    const x1 = parseFloat(document.getElementById("c2px1").value);
    const n1 = parseFloat(document.getElementById("c2pn1").value);
    const x2 = parseFloat(document.getElementById("c2px2").value);
    const n2 = parseFloat(document.getElementById("c2pn2").value);
    if (!(n1 > 0 && n2 > 0 && x1 >= 0 && x1 <= n1 && x2 >= 0 && x2 <= n2)) {
      out.innerHTML = `<div class="out-err">Kiểm tra lại điều kiện 0 ≤ x₁ ≤ n₁ và 0 ≤ x₂ ≤ n₂.</div>`;
      return;
    }
    const p1 = x1 / n1;
    const p2 = x2 / n2;
    const ppool = (x1 + x2) / (n1 + n2);
    const seH0 = Math.sqrt(ppool * (1 - ppool) * (1 / n1 + 1 / n2));
    const zStat = (p1 - p2) / seH0;
    const seCI = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2);
    const zCrit = StatEngine.normPPF(1 - alpha / 2);
    const ciLo = p1 - p2 - zCrit * seCI;
    const ciHi = p1 - p2 + zCrit * seCI;

    out.innerHTML = kvHtml([
      ["p̂₁ / p̂₂", `${fmt(p1)} / ${fmt(p2)}`],
      ["Tỷ lệ gộp p̂ (dưới H₀)", fmt(ppool)],
      ["SE gộp (kiểm định H₀)", fmt(seH0)],
      ["Thống kê kiểm định Z", fmt(zStat)],
      ["SE không gộp (KTC)", fmt(seCI)],
      [`KTC ${Math.round(conf * 100)}% (Chiều dài: ${fmt(2 * zCrit * seCI)})`, `[${fmt(ciLo)}, ${fmt(ciHi)}]`]
    ]);
  }

  function runAnovaCalc() {
    const out = document.getElementById("outAnova");
    const lines = document
      .getElementById("c3Groups")
      .value.split(/\r?\n/)
      .map((l) => StatEngine.parseNumbers(l))
      .filter((arr) => arr.length > 0);

    if (lines.length < 2) {
      out.innerHTML = `<div class="out-err">Cần nhập ít nhất 2 nhóm (mỗi nhóm 1 dòng).</div>`;
      return;
    }
    const k = lines.length;
    const N = lines.reduce((acc, g) => acc + g.length, 0);
    if (N <= k) {
      out.innerHTML = `<div class="out-err">Tổng số quan sát N phải lớn hơn số nhóm k.</div>`;
      return;
    }

    const alpha = parseFloat(document.getElementById("c3Alpha").value);
    const T = lines.reduce((acc, g) => acc + g.reduce((a, b) => a + b, 0), 0);
    const sumSq = lines.reduce((acc, g) => acc + g.reduce((a, b) => a + b * b, 0), 0);
    const SST = sumSq - (T * T) / N;
    const SSB =
      lines.reduce((acc, g) => {
        const tj = g.reduce((a, b) => a + b, 0);
        return acc + (tj * tj) / g.length;
      }, 0) -
      (T * T) / N;
    const SSE = SST - SSB;
    const dfB = k - 1;
    const dfE = N - k;
    const MSB = SSB / dfB;
    const MSE = SSE / dfE;
    const F = MSB / MSE;

    const tCrit = StatEngine.tPPF(1 - alpha / 2, dfE);
    const n1 = lines[0].length;
    const n2 = lines[1].length;
    const lsd12 = tCrit * Math.sqrt(MSE * (1 / n1 + 1 / n2));
    const m1 = lines[0].reduce((a, b) => a + b, 0) / n1;
    const m2 = lines[1].reduce((a, b) => a + b, 0) / n2;

    const meansText = lines
      .map((g, idx) => `Nhóm ${idx + 1} (n=${g.length}): x̄ = ${fmt(g.reduce((a, b) => a + b, 0) / g.length)}`)
      .join(" | ");

    out.innerHTML =
      kvHtml([
        ["SST (Biến thiên toàn phần)", fmt(SST)],
        ["SSB (Giữa nhóm) / SSE (Sai số)", `${fmt(SSB)} / ${fmt(SSE)}`],
        ["MSB / MSE", `${fmt(MSB)} / ${fmt(MSE)}`],
        ["Thống kê F", `${fmt(F)} (df: ${dfB}, ${dfE})`],
        [`Fisher LSD (nhóm 1–2, t = ${fmt(tCrit)})`, fmt(lsd12)],
        [`KTC ${Math.round((1 - alpha) * 100)}% cho (μ₁ − μ₂)`, `[${fmt(m1 - m2 - lsd12)}, ${fmt(m1 - m2 + lsd12)}]`]
      ]) +
      `<div class="table-scroll"><table class="data-table">
        <thead><tr><th>Nguồn</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr></thead>
        <tbody>
          <tr><td>Giữa nhóm</td><td>${fmt(SSB)}</td><td>${dfB}</td><td>${fmt(MSB)}</td><td>${fmt(F)}</td></tr>
          <tr><td>Sai số</td><td>${fmt(SSE)}</td><td>${dfE}</td><td>${fmt(MSE)}</td><td>—</td></tr>
          <tr><td>Tổng</td><td>${fmt(SST)}</td><td>${N - 1}</td><td>—</td><td>—</td></tr>
        </tbody>
      </table></div>
      <div class="out-note">• Trung bình các nhóm: ${escapeHtml(meansText)}</div>`;
  }

  function runRegCalc() {
    const out = document.getElementById("outReg");
    const n = parseFloat(document.getElementById("c4n").value);
    const sx = parseFloat(document.getElementById("c4sx").value);
    const sy = parseFloat(document.getElementById("c4sy").value);
    const sxxRaw = parseFloat(document.getElementById("c4sxx").value);
    const syyRaw = parseFloat(document.getElementById("c4syy").value);
    const sxyRaw = parseFloat(document.getElementById("c4sxy").value);
    const conf = parseFloat(document.getElementById("c4Conf").value);
    const x0 = parseFloat(document.getElementById("c4x0").value);
    const y0 = parseFloat(document.getElementById("c4y0").value);

    if (!(n > 2)) {
      out.innerHTML = `<div class="out-err">Cỡ mẫu n phải lớn hơn 2.</div>`;
      return;
    }

    const Sxx = sxxRaw - (sx * sx) / n;
    const Syy = syyRaw - (sy * sy) / n;
    const Sxy = sxyRaw - (sx * sy) / n;
    if (!(Sxx > 0 && Syy > 0)) {
      out.innerHTML = `<div class="out-err">Kiểm tra lại Σx², Σy² (phải cho Sₓₓ > 0 và Sᵧᵧ > 0).</div>`;
      return;
    }

    const r = Sxy / Math.sqrt(Sxx * Syy);
    const R2 = r * r;
    const b1 = Sxy / Sxx;
    const b0 = sy / n - b1 * (sx / n);
    const SSE = Math.max(0, Syy - b1 * Sxy);
    const MSE = SSE / (n - 2);
    const se = Math.sqrt(MSE);
    const seB1 = Math.sqrt(MSE / Sxx);
    const tCrit = StatEngine.tPPF(1 - (1 - conf) / 2, n - 2);
    const ciLo = b1 - tCrit * seB1;
    const ciHi = b1 + tCrit * seB1;

    const pairs = [
      ["Hệ số tương quan r / R²", `${fmt(r)} / ${fmt(R2)}`],
      ["Hệ số góc β̂₁ / Hệ số chặn β̂₀", `${fmt(b1)} / ${fmt(b0)}`],
      ["SSE / MSE (phương sai sai số)", `${fmt(SSE)} / ${fmt(MSE)}`],
      ["Độ lệch chuẩn phần dư sₑ = √MSE", fmt(se)],
      ["Sai số chuẩn SE(β̂₁)", fmt(seB1)],
      [`KTC ${Math.round(conf * 100)}% cho β₁ (df = ${n - 2})`, `[${fmt(ciLo)}, ${fmt(ciHi)}]`]
    ];

    if (Number.isFinite(x0)) {
      const yhat = b0 + b1 * x0;
      pairs.push([`Dự báo ŷ tại x₀ = ${x0}`, fmt(yhat)]);
      if (Number.isFinite(y0)) {
        pairs.push([`Phần dư e = y₀ − ŷ (y₀ = ${y0})`, fmt(y0 - yhat)]);
      }
    }

    out.innerHTML =
      kvHtml(pairs) +
      `<div class="out-note">• Đường hồi quy: ŷ = ${fmt(b0)} ${b1 >= 0 ? "+" : "−"} ${fmt(Math.abs(b1))}x  |  Sₓₓ = ${fmt(Sxx)}, Sᵧᵧ = ${fmt(Syy)}, Sₓᵧ = ${fmt(Sxy)}.</div>`;
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("home"));
    document.getElementById("brandHomeBtn").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") switchView("home");
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("btnOpenCalcQuick").addEventListener("click", () => switchView("calculator"));
    document.getElementById("btnOpenPatternsQuick").addEventListener("click", () => switchView("patterns"));

    // Patterns view filters & practice launch
    document.getElementById("chapterPills").addEventListener("click", (e) => {
      const btn = e.target.closest(".chapter-pill");
      if (!btn) return;
      activeChapterFilter = btn.dataset.chapterFilter;
      renderChapterPills();
      renderPatterns(document.getElementById("patternSearch").value);
    });

    document.getElementById("patternSearch").addEventListener("input", (e) => {
      renderPatterns(e.target.value);
    });

    document.getElementById("patternModeSwitch").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pat-display]");
      if (!btn) return;
      activePatternDisplay = btn.dataset.patDisplay;
      document.querySelectorAll("#patternModeSwitch .mode-chip").forEach((c) => {
        c.classList.toggle("active", c === btn);
      });
      renderPatterns(document.getElementById("patternSearch").value);
    });

    document.getElementById("patternsContainer").addEventListener("click", (e) => {
      const btnCase = e.target.closest("[data-start-case]");
      if (btnCase) {
        const cs = allCases.find((c) => c.id === btnCase.dataset.startCase);
        if (!cs) return;
        const qs = (cs.questionIds || []).map((id) => questionById[id]).filter(Boolean);
        const mode = btnCase.dataset.caseMode === "exam" ? "exam" : "practice";
        startSession({
          title: `[${cs.source}] ${cs.title}`,
          mode,
          questions: qs,
          durationMinutes: Math.max(10, qs.length * 4),
          allowShuffle: false
        });
        return;
      }
      const btnPat = e.target.closest("[data-practice-pattern]");
      if (btnPat) {
        const pat = allPatterns.find((p) => p.id === btnPat.dataset.practicePattern);
        if (!pat) return;
        const qs = (pat.questionIds || []).map((id) => questionById[id]).filter(Boolean);
        startSession({
          title: `${pat.code}: ${pat.title}`,
          mode: "practice",
          questions: qs,
          durationMinutes: Math.max(15, qs.length * 3),
          allowShuffle: false
        });
        return;
      }
      const btnCh = e.target.closest("[data-practice-chapter]");
      if (btnCh) {
        const ch = allChapters.find((c) => c.id === btnCh.dataset.practiceChapter);
        if (!ch) return;
        const ids = allPatterns
          .filter((p) => p.chapterId === ch.id)
          .flatMap((p) => p.questionIds || []);
        const qs = ids.map((id) => questionById[id]).filter(Boolean);
        startSession({
          title: `${ch.code}: ${ch.title}`,
          mode: "practice",
          questions: qs,
          durationMinutes: 60,
          allowShuffle: false
        });
      }
    });

    // Collapsible method & Casio hint inside Quiz
    document.getElementById("btnToggleMethodHint").addEventListener("click", () => {
      const box = document.getElementById("qMethodHintBox");
      const btn = document.getElementById("btnToggleMethodHint");
      const opening = box.classList.contains("hidden");
      box.classList.toggle("hidden", !opening);
      btn.textContent = opening ? "Ẩn gợi ý cách giải & Casio" : "🧮 Cách giải & bấm máy Casio";
    });
    document.getElementById("btnStartRandomExam").addEventListener("click", () => {
      startSession({
        title: "Đề Thi Thử Ngẫu Nhiên Chuẩn 5 Phần (MT2013)",
        mode: "exam",
        questions: buildRandomExamQuestions(),
        durationMinutes: 70,
        allowShuffle: false
      });
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Đặt lại toàn bộ lịch sử làm bài và câu đánh dấu?")) {
        progress = { history: {}, bookmarks: [] };
        saveProgress();
        renderHomeStats();
        renderTopicGrid();
      }
    });

    // Exam cards delegation
    document.getElementById("examGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.startExam) {
        const exam = allExams.find((ex) => ex.id === btn.dataset.startExam);
        if (!exam) return;
        const qs = allQuestions.filter((q) => q.examId === exam.id);
        startSession({
          title: exam.title,
          mode: btn.dataset.mode === "practice" ? "practice" : "exam",
          questions: qs,
          durationMinutes: exam.durationMinutes,
          allowShuffle: btn.dataset.mode === "practice"
        });
      } else if (btn.dataset.startRandom) {
        const mode = btn.dataset.startRandom === "practice" ? "practice" : "exam";
        startSession({
          title: "Đề Thi Thử Ngẫu Nhiên Chuẩn 5 Phần (MT2013)",
          mode,
          questions: buildRandomExamQuestions(),
          durationMinutes: 70,
          allowShuffle: mode === "practice"
        });
      }
    });

    // Topic & special filter cards
    document.getElementById("topicGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".topic-card");
      if (!card) return;
      if (card.dataset.startTopic) {
        const topic = TOPICS.find((t) => t.id === card.dataset.startTopic);
        const qs = allQuestions.filter((q) => q.topic === card.dataset.startTopic);
        startSession({
          title: `Chuyên đề: ${topic ? topic.name : card.dataset.startTopic}`,
          mode: "practice",
          questions: qs,
          durationMinutes: 70,
          allowShuffle: true
        });
      } else if (card.dataset.startSpecial) {
        const sp = card.dataset.startSpecial;
        if (sp === "bo-tro") {
          startSession({
            title: "Chuyên đề Bổ trợ (HK231 2 tỷ lệ + Mũ, χ², F-test)",
            mode: "practice",
            questions: allQuestions.filter((q) => q.examId === "bo-tro"),
            durationMinutes: 45,
            allowShuffle: true
          });
        } else if (sp === "wrong") {
          const qs = allQuestions.filter(
            (q) => progress.history[q.id] && !progress.history[q.id].correct
          );
          if (qs.length === 0) {
            alert("Tuyệt vời! Hiện chưa có câu sai nào cần ôn lại.");
            return;
          }
          startSession({
            title: `Ôn lại ${qs.length} câu từng làm sai`,
            mode: "practice",
            questions: qs,
            durationMinutes: 60,
            allowShuffle: true
          });
        } else if (sp === "bookmarks") {
          const qs = allQuestions.filter((q) => progress.bookmarks.includes(q.id));
          if (qs.length === 0) {
            alert("Bạn chưa đánh dấu ⭐ câu hỏi nào.");
            return;
          }
          startSession({
            title: `Bộ ${qs.length} câu đã đánh dấu ⭐`,
            mode: "practice",
            questions: qs,
            durationMinutes: 60,
            allowShuffle: false
          });
        }
      }
    });

    // Quiz controls
    document.getElementById("btnEmptyBackHome").addEventListener("click", () => switchView("home"));
    document.getElementById("btnExitQuiz").addEventListener("click", () => {
      if (session && !session.submitted && session.mode === "exam") {
        if (!confirm("Thoát khỏi phòng thi hiện tại? Bài làm chưa nộp sẽ bị hủy.")) return;
      }
      stopTimer();
      session = null;
      switchView("home");
    });

    document.getElementById("btnSubmitExam").addEventListener("click", () => {
      if (!session) return;
      if (session.mode === "exam") {
        const unanswered = session.answers.filter((a) => a === null).length;
        if (
          unanswered > 0 &&
          !confirm(`Bạn còn ${unanswered} câu bỏ trống (không bị trừ điểm). Xác nhận nộp bài?`)
        ) {
          return;
        }
      }
      submitSession();
    });

    document.getElementById("qOptionsList").addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn) return;
      selectOption(parseInt(btn.dataset.optIndex, 10));
    });

    document.getElementById("btnClearChoice").addEventListener("click", clearCurrentChoice);
    document.getElementById("btnBookmark").addEventListener("click", toggleCurrentBookmark);

    document.getElementById("btnPrevQ").addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex -= 1;
      renderCurrentQuestion();
      renderPalette();
    });

    document.getElementById("btnNextQ").addEventListener("click", () => {
      if (!session) return;
      if (session.currentIndex < session.questions.length - 1) {
        session.currentIndex += 1;
        renderCurrentQuestion();
        renderPalette();
      } else {
        submitSession();
      }
    });

    document.getElementById("paletteGrid").addEventListener("click", (e) => {
      const btn = e.target.closest(".pal-item");
      if (!btn || !session) return;
      session.currentIndex = parseInt(btn.dataset.palIndex, 10);
      renderCurrentQuestion();
      renderPalette();
    });

    // Result controls
    document.getElementById("reviewFilters").addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip || !session) return;
      session.reviewFilter = chip.dataset.filter;
      document.querySelectorAll("#reviewFilters .filter-chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderReviewList();
    });

    document.getElementById("btnRetryWrong").addEventListener("click", () => {
      if (!session) return;
      const missed = session.questions
        .filter((q, i) => session.answers[i] !== q.displayAnswer)
        .map((q) => allQuestions.find((orig) => orig.id === q.id))
        .filter(Boolean);
      startSession({
        title: `Luyện lại ${missed.length} câu sai/bỏ trống`,
        mode: "practice",
        questions: missed,
        durationMinutes: 45,
        allowShuffle: false
      });
    });

    document.getElementById("btnRetryAll").addEventListener("click", () => {
      if (!session) return;
      startSession({
        title: session.title,
        mode: session.mode,
        questions: session.rawSourceQuestions,
        durationMinutes: Math.round(session.durationSeconds / 60),
        allowShuffle: session.mode === "practice"
      });
    });

    document.getElementById("btnResultHome").addEventListener("click", () => switchView("home"));

    // Keyboard shortcuts in Quiz view
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!viewEls.quiz.classList.contains("active") || !session || session.submitted) return;

      const key = e.key.toLowerCase();
      const mapLetter = { a: 0, b: 1, c: 2, d: 3, e: 4, "1": 0, "2": 1, "3": 2, "4": 3, "5": 4 };
      if (key in mapLetter) {
        selectOption(mapLetter[key]);
      } else if (key === "0" || e.key === "Backspace") {
        clearCurrentChoice();
      } else if (key === "s") {
        toggleCurrentBookmark();
      } else if (e.key === "ArrowLeft" && session.currentIndex > 0) {
        session.currentIndex -= 1;
        renderCurrentQuestion();
        renderPalette();
      } else if (e.key === "ArrowRight" && session.currentIndex < session.questions.length - 1) {
        session.currentIndex += 1;
        renderCurrentQuestion();
        renderPalette();
      }
    });

    // Handbook search
    document.getElementById("handbookSearch").addEventListener("input", (e) => {
      renderHandbook(e.target.value);
    });

    // Calculator tabs
    document.querySelectorAll(".calc-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.calc;
        document.querySelectorAll(".calc-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".calc-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `calc-${id}`);
        });
      });
    });

    // Calculator buttons & presets
    document.getElementById("btnRunOneSample").addEventListener("click", runOneSampleCalc);
    document.getElementById("btnPresetOneSample").addEventListener("click", () => {
      document.getElementById("c1Data").value = "27, 27, 37, 28, 27";
      document.getElementById("c1Mu0").value = "29";
      document.getElementById("c1Conf").value = "0.90";
      document.getElementById("c1Sigma").value = "2.4";
      document.getElementById("c1Eps").value = "0.2";
      document.getElementById("c1ZMode").value = "hcmut";
      runOneSampleCalc();
    });

    document.getElementById("c2Type").addEventListener("change", () => {
      updateTwoSampleVisibility();
      runTwoSampleCalc();
    });
    document.getElementById("btnRunTwoSample").addEventListener("click", runTwoSampleCalc);
    document.getElementById("btnPresetTwoIndep").addEventListener("click", () => {
      document.getElementById("c2Type").value = "indep";
      document.getElementById("c2Conf").value = "0.95";
      document.getElementById("c2n1").value = "8";
      document.getElementById("c2x1").value = "33";
      document.getElementById("c2s1").value = "4.9";
      document.getElementById("c2n2").value = "11";
      document.getElementById("c2x2").value = "34";
      document.getElementById("c2s2").value = "3.4";
      updateTwoSampleVisibility();
      runTwoSampleCalc();
    });
    document.getElementById("btnPresetTwoPair").addEventListener("click", () => {
      document.getElementById("c2Type").value = "paired";
      document.getElementById("c2Conf").value = "0.99";
      document.getElementById("c2PairX").value = "162.9, 160.6, 165.4, 167.9, 155.5, 159.3, 167.6, 162.4";
      document.getElementById("c2PairY").value = "127.8, 133.5, 133.6, 124.0, 131.7, 133.8, 131.1, 134.4";
      document.getElementById("c2SigmaD").value = "";
      updateTwoSampleVisibility();
      runTwoSampleCalc();
    });
    document.getElementById("btnPresetTwoProp").addEventListener("click", () => {
      document.getElementById("c2Type").value = "prop";
      document.getElementById("c2Conf").value = "0.99";
      document.getElementById("c2px1").value = "13";
      document.getElementById("c2pn1").value = "148";
      document.getElementById("c2px2").value = "12";
      document.getElementById("c2pn2").value = "414";
      updateTwoSampleVisibility();
      runTwoSampleCalc();
    });

    document.getElementById("btnRunAnova").addEventListener("click", runAnovaCalc);
    document.getElementById("btnPresetAnova251").addEventListener("click", () => {
      document.getElementById("c3Groups").value = "15, 13, 12, 12, 11\n2, 9, 2, 4, 1\n8, 9, 7, 8, 13";
      document.getElementById("c3Alpha").value = "0.05";
      runAnovaCalc();
    });
    document.getElementById("btnPresetAnova233").addEventListener("click", () => {
      document.getElementById("c3Groups").value = "1.5, 2.9, 2.9, 2.3, 5.4\n7.1, 8.5, 7.3, 4.8, 6.7\n5.4, 4.5, 5.9, 4.2, 4.1";
      document.getElementById("c3Alpha").value = "0.05";
      runAnovaCalc();
    });

    document.getElementById("btnRunReg").addEventListener("click", runRegCalc);
    document.getElementById("btnPresetReg251").addEventListener("click", () => {
      document.getElementById("c4n").value = "19";
      document.getElementById("c4sx").value = "999";
      document.getElementById("c4sy").value = "913.7";
      document.getElementById("c4sxx").value = "66579";
      document.getElementById("c4syy").value = "54091.75";
      document.getElementById("c4sxy").value = "57209.7";
      document.getElementById("c4Conf").value = "0.90";
      document.getElementById("c4x0").value = "51";
      document.getElementById("c4y0").value = "69.9";
      runRegCalc();
    });
    document.getElementById("btnPresetReg243").addEventListener("click", () => {
      document.getElementById("c4n").value = "18";
      document.getElementById("c4sx").value = "1098";
      document.getElementById("c4sy").value = "2045.68";
      document.getElementById("c4sxx").value = "74378";
      document.getElementById("c4syy").value = "246990.4218";
      document.getElementById("c4sxy").value = "135108.48";
      document.getElementById("c4Conf").value = "0.95";
      document.getElementById("c4x0").value = "51";
      document.getElementById("c4y0").value = "103.21";
      runRegCalc();
    });
  }

  // ==================== INIT ====================
  function init() {
    renderHomeStats();
    renderExamGrid();
    renderTopicGrid();
    renderChapterPills();
    renderPatterns("");
    renderHandbook("");
    updateTwoSampleVisibility();
    runOneSampleCalc();
    runTwoSampleCalc();
    runAnovaCalc();
    runRegCalc();
    bindEvents();
  }

  init();
})();
