(function () {
  "use strict";

  const STORAGE_RATINGS_KEY = "plc_review_ratings_v1";
  const STORAGE_NOTES_KEY = "plc_review_notes_v1";
  const EXAM_DURATION_SECONDS = 90 * 60;

  const state = {
    lessons: [],
    activeLessonChapter: "C1",
    problems: [],
    filtered: [],
    activeTab: "lessons",
    selectedChapter: "ALL",
    selectedStatus: "all",
    searchQuery: "",
    activeProblemId: null,
    revealedHints: 0,
    solutionVisible: false,
    ratings: {},
    notes: {},
    examQuestions: [],
    examSubmitted: false,
    examScores: [],
    examRemaining: EXAM_DURATION_SECONDS,
    examTimerId: null,
    activeTimerSim: "S_PULSE"
  };

  const dom = {
    masteryPill: document.getElementById("mastery-pill"),
    tabLessonCount: document.getElementById("tab-lesson-count"),
    tabProblemCount: document.getElementById("tab-problem-count"),
    tabButtons: document.querySelectorAll(".tab-btn"),
    views: {
      lessons: document.getElementById("view-lessons"),
      problems: document.getElementById("view-problems"),
      exam: document.getElementById("view-exam"),
      tools: document.getElementById("view-tools"),
      cheatsheet: document.getElementById("view-cheatsheet")
    },

    lessonProgressBadge: document.getElementById("lesson-progress-badge"),
    lessonChapterPills: document.getElementById("lesson-chapter-pills"),
    lessonArticle: document.getElementById("lesson-article"),

    problemListView: document.getElementById("problem-list-view"),
    problemDetailView: document.getElementById("problem-detail-view"),
    progressSummaryText: document.getElementById("progress-summary-text"),
    masteryBarFill: document.getElementById("mastery-bar-fill"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    searchInput: document.getElementById("search-input"),
    statusFilter: document.getElementById("status-filter"),
    chapterPills: document.getElementById("chapter-pills"),
    problemGrid: document.getElementById("problem-grid"),

    btnBackList: document.getElementById("btn-back-list"),
    btnPrevProblem: document.getElementById("btn-prev-problem"),
    btnNextProblem: document.getElementById("btn-next-problem"),
    detailCounter: document.getElementById("detail-counter"),
    detailChapter: document.getElementById("detail-chapter"),
    detailSource: document.getElementById("detail-source"),
    detailPriority: document.getElementById("detail-priority"),
    detailTitle: document.getElementById("detail-title"),
    detailPrompt: document.getElementById("detail-prompt"),
    detailPromptVisual: document.getElementById("detail-prompt-visual"),
    scratchpadInput: document.getElementById("scratchpad-input"),
    scratchpadSaved: document.getElementById("scratchpad-saved"),
    btnShowHint: document.getElementById("btn-show-hint"),
    btnToggleSolution: document.getElementById("btn-toggle-solution"),
    hintsContainer: document.getElementById("hints-container"),
    hintsList: document.getElementById("hints-list"),
    solutionContainer: document.getElementById("solution-container"),
    detailSolutionVisual: document.getElementById("detail-solution-visual"),
    detailSolution: document.getElementById("detail-solution"),
    detailPitfalls: document.getElementById("detail-pitfalls"),
    ratingButtons: document.querySelectorAll(".rating-btn"),

    examIntro: document.getElementById("exam-intro"),
    examActive: document.getElementById("exam-active"),
    btnStartExam: document.getElementById("btn-start-exam"),
    examStatusPill: document.getElementById("exam-status-pill"),
    examTimer: document.getElementById("exam-timer"),
    btnFinishExam: document.getElementById("btn-finish-exam"),
    btnNewExam: document.getElementById("btn-new-exam"),
    examScoreBanner: document.getElementById("exam-score-banner"),
    examTotalScore: document.getElementById("exam-total-score"),
    examQuestionsContainer: document.getElementById("exam-questions-container"),

    analogInLabel: document.getElementById("analog-in-label"),
    analogIn: document.getElementById("analog-in"),
    analogLo: document.getElementById("analog-lo"),
    analogHi: document.getElementById("analog-hi"),
    analogBipolar: document.getElementById("analog-bipolar"),
    analogResult: document.getElementById("analog-result"),

    s5Val: document.getElementById("s5-val"),
    s5Base: document.getElementById("s5-base"),
    s5Result: document.getElementById("s5-result"),
    addrRack: document.getElementById("addr-rack"),
    addrSlot: document.getElementById("addr-slot"),
    addrResult: document.getElementById("addr-result"),

    timerSimTabs: document.getElementById("timer-sim-tabs"),
    timerSimSvg: document.getElementById("timer-sim-svg"),
    timerSimDesc: document.getElementById("timer-sim-desc"),

    cheatSearch: document.getElementById("cheat-search"),
    cheatsheetList: document.getElementById("cheatsheet-list")
  };

  function safeReadStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage failures
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function getRating(id) {
    return state.ratings[id] || "todo";
  }

  function updateMasteryUI() {
    const total = state.problems.length;
    let mastered = 0;
    let review = 0;
    for (const p of state.problems) {
      const r = getRating(p.id);
      if (r === "mastered") mastered += 1;
      else if (r === "review") review += 1;
    }
    const todo = total - mastered - review;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    dom.masteryPill.textContent = `${mastered}/${total} đã thuộc`;
    dom.tabProblemCount.textContent = String(total);
    dom.progressSummaryText.textContent = `Đã thành thạo: ${mastered} • Cần ôn lại: ${review} • Chưa làm: ${todo} (${pct}%)`;
    dom.masteryBarFill.style.width = pct + "%";
  }

  function renderDiagramHtml(key) {
    if (!key) return "";
    const ld = window.PLC_LESSON_DIAGRAMS;
    if (ld && ld[key]) return ld[key];

    const d = window.PLC_DIAGRAMS;
    if (!d) return "";
    if (key === "all_simatic_timers") {
      return ["S_PULSE", "S_PEXT", "S_ODT", "S_ODTS", "S_OFFDT"]
        .map((k) => `<div style="margin-bottom:10px">${d.timerWaveforms[k].svg}</div>`)
        .join("");
    }
    if (key === "iec_tp_compare") {
      return (
        `<div style="margin-bottom:10px">${d.timerWaveforms.IEC_TP.svg}</div>` +
        `<div style="margin-bottom:10px">${d.timerWaveforms.IEC_TON.svg}</div>` +
        `<div>${d.timerWaveforms.IEC_TOF.svg}</div>`
      );
    }
    return d[key] || "";
  }

  /* ===================== VISUAL LESSONS ===================== */
  function renderLessonPills() {
    if (!dom.lessonChapterPills) return;
    dom.lessonChapterPills.innerHTML = "";
    state.lessons.forEach((lesson) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "chapter-pill-btn" + (state.activeLessonChapter === lesson.chapter ? " active" : "");
      btn.textContent = lesson.shortName || lesson.chapter;
      btn.addEventListener("click", () => {
        state.activeLessonChapter = lesson.chapter;
        renderLessonPills();
        renderActiveLesson();
      });
      dom.lessonChapterPills.appendChild(btn);
    });
  }

  function renderActiveLesson() {
    if (!dom.lessonArticle || state.lessons.length === 0) return;
    let idx = state.lessons.findIndex((l) => l.chapter === state.activeLessonChapter);
    if (idx < 0) {
      idx = 0;
      state.activeLessonChapter = state.lessons[0].chapter;
    }
    const lesson = state.lessons[idx];
    const chapterProblemsCount = state.problems.filter((p) => p.chapter === lesson.chapter).length;

    if (dom.lessonProgressBadge) {
      dom.lessonProgressBadge.textContent = `Bài ${idx + 1} / ${state.lessons.length}`;
    }

    const blocksHtml = (lesson.blocks || [])
      .map((block) => {
        const svgHtml = block.diagramKey ? renderDiagramHtml(block.diagramKey) : "";
        return `
          <section class="lesson-section">
            <h3 class="lesson-section-title">${escapeHtml(block.heading)}</h3>
            <div class="rich-content">${block.bodyHtml || ""}</div>
            ${
              svgHtml
                ? `<figure class="lesson-figure">
                     ${svgHtml}
                     ${block.caption ? `<figcaption class="lesson-caption">${escapeHtml(block.caption)}</figcaption>` : ""}
                   </figure>`
                : ""
            }
          </section>
        `;
      })
      .join("");

    const keyPointsHtml =
      Array.isArray(lesson.keyPoints) && lesson.keyPoints.length > 0
        ? `<div class="lesson-keypoints">
             <h3>★ Ghi nhớ trọng tâm khi làm bài thi tự luận</h3>
             <ul>${lesson.keyPoints.map((kp) => `<li>${escapeHtml(kp)}</li>`).join("")}</ul>
           </div>`
        : "";

    const prevLesson = idx > 0 ? state.lessons[idx - 1] : null;
    const nextLesson = idx < state.lessons.length - 1 ? state.lessons[idx + 1] : null;

    dom.lessonArticle.innerHTML = `
      <header class="lesson-header">
        <div class="detail-meta">
          <span class="pill pill-chapter">${escapeHtml(lesson.chapter)}</span>
          <span class="source-tag">${escapeHtml(lesson.subtitle || "")}</span>
        </div>
        <h2 class="detail-title">${escapeHtml(lesson.title)}</h2>
        <p class="lesson-summary">${escapeHtml(lesson.summary || "")}</p>
      </header>
      ${blocksHtml}
      ${keyPointsHtml}
      <footer class="lesson-nav-footer">
        <div class="lesson-nav-arrows">
          <button id="btn-prev-lesson" class="btn btn-secondary" type="button" ${prevLesson ? "" : "disabled"}>
            ← ${prevLesson ? escapeHtml(prevLesson.chapter) : "Đầu"}
          </button>
          <button id="btn-next-lesson" class="btn btn-secondary" type="button" ${nextLesson ? "" : "disabled"}>
            ${nextLesson ? escapeHtml(nextLesson.chapter) : "Cuối"} →
          </button>
        </div>
        <button id="btn-practice-chapter" class="btn btn-primary" type="button">
          Luyện ${chapterProblemsCount} bài tập ${escapeHtml(lesson.chapter)} →
        </button>
      </footer>
    `;

    const btnPrev = document.getElementById("btn-prev-lesson");
    const btnNext = document.getElementById("btn-next-lesson");
    const btnPractice = document.getElementById("btn-practice-chapter");

    if (btnPrev && prevLesson) {
      btnPrev.addEventListener("click", () => {
        state.activeLessonChapter = prevLesson.chapter;
        renderLessonPills();
        renderActiveLesson();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (btnNext && nextLesson) {
      btnNext.addEventListener("click", () => {
        state.activeLessonChapter = nextLesson.chapter;
        renderLessonPills();
        renderActiveLesson();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (btnPractice) {
      btnPractice.addEventListener("click", () => {
        state.selectedChapter = lesson.chapter;
        state.selectedStatus = "all";
        state.searchQuery = "";
        dom.searchInput.value = "";
        dom.statusFilter.value = "all";
        dom.problemDetailView.classList.add("hidden");
        dom.problemListView.classList.remove("hidden");
        renderChapterPills();
        renderProblemGrid();
        switchTab("problems");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ===================== TAB NAVIGATION ===================== */
  function switchTab(tabName) {
    state.activeTab = tabName;
    dom.tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    Object.keys(dom.views).forEach((k) => {
      dom.views[k].classList.toggle("hidden", k !== tabName);
    });
  }

  /* ===================== PROBLEMS BANK ===================== */
  function renderChapterPills() {
    const chapters = ["ALL"];
    for (const p of state.problems) {
      if (!chapters.includes(p.chapter)) chapters.push(p.chapter);
    }
    dom.chapterPills.innerHTML = "";
    chapters.forEach((ch) => {
      const count =
        ch === "ALL"
          ? state.problems.length
          : state.problems.filter((p) => p.chapter === ch).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-pill-btn" + (state.selectedChapter === ch ? " active" : "");
      btn.textContent = ch === "ALL" ? `Tất cả (${count})` : `${ch} (${count})`;
      btn.addEventListener("click", () => {
        state.selectedChapter = ch;
        renderChapterPills();
        renderProblemGrid();
      });
      dom.chapterPills.appendChild(btn);
    });
  }

  function getFilteredProblems() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.problems.filter((p) => {
      if (state.selectedChapter !== "ALL" && p.chapter !== state.selectedChapter) {
        return false;
      }
      const rating = getRating(p.id);
      if (state.selectedStatus === "high" && p.priority !== "high") return false;
      if (
        (state.selectedStatus === "todo" ||
          state.selectedStatus === "review" ||
          state.selectedStatus === "mastered") &&
        rating !== state.selectedStatus
      ) {
        return false;
      }
      if (q) {
        const hay = (
          p.id +
          " " +
          p.chapter +
          " " +
          p.chapterTitle +
          " " +
          p.title +
          " " +
          p.summary +
          " " +
          p.source
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderProblemGrid() {
    state.filtered = getFilteredProblems();
    dom.problemGrid.innerHTML = "";

    if (state.filtered.length === 0) {
      dom.problemGrid.innerHTML =
        '<div class="card"><p class="muted-text">Không tìm thấy bài tập phù hợp với bộ lọc hiện tại.</p></div>';
      return;
    }

    const statusMeta = {
      todo: { text: "Chưa làm", cls: "pill-todo" },
      review: { text: "Cần ôn lại", cls: "pill-warn" },
      mastered: { text: "Đã thuộc ✓", cls: "pill-success" }
    };

    state.filtered.forEach((p) => {
      const r = getRating(p.id);
      const badge = statusMeta[r] || statusMeta.todo;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `problem-card status-${r}`;
      card.innerHTML = `
        <div>
          <div class="problem-card-top">
            <span class="pill pill-chapter">${escapeHtml(p.id)} • ${escapeHtml(p.chapterTitle)}</span>
            <span class="pill ${badge.cls}">${badge.text}</span>
          </div>
          <h3 class="problem-card-title" style="margin-top:8px">${escapeHtml(p.title)}</h3>
          <p class="problem-card-desc" style="margin-top:5px">${escapeHtml(p.summary)}</p>
        </div>
        <div class="problem-card-footer">
          <span>${escapeHtml(p.source)}</span>
          ${p.priority === "high" ? '<span class="pill pill-warn">Trọng tâm</span>' : ""}
        </div>
      `;
      card.addEventListener("click", () => openProblem(p.id));
      dom.problemGrid.appendChild(card);
    });
  }

  function openProblem(problemId) {
    const idx = state.filtered.findIndex((p) => p.id === problemId);
    const problem =
      idx >= 0 ? state.filtered[idx] : state.problems.find((p) => p.id === problemId);
    if (!problem) return;

    state.activeProblemId = problem.id;
    state.revealedHints = 0;
    state.solutionVisible = false;

    dom.problemListView.classList.add("hidden");
    dom.problemDetailView.classList.remove("hidden");

    const list = idx >= 0 ? state.filtered : state.problems;
    const pos = list.findIndex((p) => p.id === problem.id);
    dom.detailCounter.textContent = `${pos + 1} / ${list.length}`;
    dom.btnPrevProblem.disabled = pos <= 0;
    dom.btnNextProblem.disabled = pos >= list.length - 1;

    dom.detailChapter.textContent = `${problem.id} — ${problem.chapterTitle}`;
    dom.detailSource.textContent = problem.source;
    dom.detailPriority.classList.toggle("hidden", problem.priority !== "high");
    dom.detailTitle.textContent = problem.title;
    dom.detailPrompt.innerHTML = problem.promptHtml;

    const promptSvg = renderDiagramHtml(problem.promptDiagram);
    dom.detailPromptVisual.innerHTML = promptSvg;
    dom.detailPromptVisual.classList.toggle("hidden", !promptSvg);

    dom.scratchpadInput.value = state.notes[problem.id] || "";
    dom.scratchpadSaved.textContent = state.notes[problem.id] ? "Đã tải nháp cũ" : "Tự động lưu";

    renderHintsState(problem);
    renderSolutionState(problem);
    renderRatingButtons(problem.id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHintsState(problem) {
    const hints = Array.isArray(problem.hints) ? problem.hints : [];
    dom.hintsList.innerHTML = "";
    for (let i = 0; i < state.revealedHints && i < hints.length; i++) {
      const li = document.createElement("li");
      li.textContent = hints[i];
      dom.hintsList.appendChild(li);
    }
    dom.hintsContainer.classList.toggle("hidden", state.revealedHints === 0);
    if (hints.length === 0) {
      dom.btnShowHint.classList.add("hidden");
    } else {
      dom.btnShowHint.classList.remove("hidden");
      dom.btnShowHint.disabled = state.revealedHints >= hints.length;
      dom.btnShowHint.textContent =
        state.revealedHints >= hints.length
          ? `Đã hiện đủ ${hints.length} gợi ý`
          : `Xem gợi ý (${state.revealedHints}/${hints.length})`;
    }
  }

  function renderSolutionState(problem) {
    dom.solutionContainer.classList.toggle("hidden", !state.solutionVisible);
    dom.btnToggleSolution.textContent = state.solutionVisible
      ? "Ẩn lời giải chuẩn"
      : "Hiện lời giải chuẩn";

    if (state.solutionVisible) {
      const solSvg = renderDiagramHtml(problem.solutionDiagram);
      dom.detailSolutionVisual.innerHTML = solSvg;
      dom.detailSolutionVisual.classList.toggle("hidden", !solSvg);
      dom.detailSolution.innerHTML = problem.solutionHtml;
      if (problem.pitfalls) {
        dom.detailPitfalls.innerHTML = `<strong>⚠ Bẫy hay mất điểm khi thi tự luận:</strong> ${escapeHtml(problem.pitfalls)}`;
        dom.detailPitfalls.classList.remove("hidden");
      } else {
        dom.detailPitfalls.classList.add("hidden");
      }
    }
  }

  function renderRatingButtons(problemId) {
    const current = getRating(problemId);
    dom.ratingButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.rating === current);
    });
  }

  /* ===================== MOCK ESSAY EXAM ===================== */
  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function stopExamTimer() {
    if (state.examTimerId !== null) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    state.examRemaining = EXAM_DURATION_SECONDS;
    dom.examTimer.textContent = formatTime(state.examRemaining);
    dom.examTimer.classList.remove("timer-low");

    state.examTimerId = setInterval(() => {
      state.examRemaining -= 1;
      dom.examTimer.textContent = formatTime(state.examRemaining);
      if (state.examRemaining <= 600) {
        dom.examTimer.classList.add("timer-low");
      }
      if (state.examRemaining <= 0) {
        finishMockExam();
      }
    }, 1000);
  }

  function generateMockExam() {
    const picked = [];
    for (let group = 1; group <= 5; group++) {
      const pool = state.problems.filter((p) => p.examGroup === group);
      if (pool.length > 0) {
        picked.push(pickRandom(pool));
      }
    }
    state.examQuestions = picked;
    state.examSubmitted = false;
    state.examScores = new Array(picked.length).fill(0);

    dom.examIntro.classList.add("hidden");
    dom.examActive.classList.remove("hidden");
    dom.examScoreBanner.classList.add("hidden");
    dom.examStatusPill.textContent = "Đang làm bài";
    dom.examStatusPill.className = "pill";
    dom.btnFinishExam.classList.remove("hidden");

    renderMockExam();
    startExamTimer();
  }

  function renderMockExam() {
    dom.examQuestionsContainer.innerHTML = "";
    state.examQuestions.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "card exam-q-card";
      const promptSvg = renderDiagramHtml(p.promptDiagram);
      const solSvg = renderDiagramHtml(p.solutionDiagram);

      card.innerHTML = `
        <div class="exam-q-head">
          <span class="pill pill-chapter">Câu ${idx + 1} (2,0 điểm) — ${escapeHtml(p.id)}</span>
          <span class="source-tag">${escapeHtml(p.source)}</span>
        </div>
        <h3 class="detail-title" style="font-size:1.05rem">${escapeHtml(p.title)}</h3>
        <div class="rich-content">${p.promptHtml}</div>
        ${promptSvg ? `<div class="visual-box">${promptSvg}</div>` : ""}
        <div class="scratchpad-box">
          <label><strong>Bài làm / Nháp Câu ${idx + 1}:</strong></label>
          <textarea class="scratchpad-textarea" rows="4" placeholder="Ghi bài giải của bạn trước khi nộp..."></textarea>
        </div>
        <div class="exam-sol-wrap ${state.examSubmitted ? "" : "hidden"}">
          <div class="solution-box">
            <div class="solution-header"><h3>Đáp án chuẩn Câu ${idx + 1}</h3></div>
            ${solSvg ? `<div class="visual-box">${solSvg}</div>` : ""}
            <div class="rich-content">${p.solutionHtml}</div>
            ${p.pitfalls ? `<div class="pitfall-box"><strong>⚠ Lưu ý chấm điểm:</strong> ${escapeHtml(p.pitfalls)}</div>` : ""}
          </div>
          <div class="self-grade-row">
            <label for="grade-q-${idx}"><strong>Tự chấm điểm Câu ${idx + 1}:</strong></label>
            <select id="grade-q-${idx}" class="select-input exam-grade-select" data-qidx="${idx}">
              <option value="0">0,0 điểm (Chưa làm được)</option>
              <option value="0.5">0,5 điểm (Đúng một phần nhỏ)</option>
              <option value="1">1,0 điểm (Đúng một nửa ý)</option>
              <option value="1.5">1,5 điểm (Gần hoàn chỉnh, sai lỗi nhỏ)</option>
              <option value="2">2,0 điểm (Hoàn chỉnh, chính xác)</option>
            </select>
          </div>
        </div>
      `;
      dom.examQuestionsContainer.appendChild(card);
    });

    dom.examQuestionsContainer.querySelectorAll(".exam-grade-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const qIdx = Number(e.target.dataset.qidx);
        state.examScores[qIdx] = Number(e.target.value);
        recalculateExamScore();
      });
    });
  }

  function finishMockExam() {
    stopExamTimer();
    state.examSubmitted = true;
    dom.examStatusPill.textContent = "Đã nộp bài — Đang tự chấm";
    dom.examStatusPill.className = "pill pill-success";
    dom.btnFinishExam.classList.add("hidden");
    dom.examScoreBanner.classList.remove("hidden");
    dom.examQuestionsContainer.querySelectorAll(".exam-sol-wrap").forEach((el) => {
      el.classList.remove("hidden");
    });
    recalculateExamScore();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recalculateExamScore() {
    const sum = state.examScores.reduce((acc, v) => acc + v, 0);
    dom.examTotalScore.textContent = sum.toFixed(1);
  }

  /* ===================== INTERACTIVE TOOLS ===================== */
  function updateAnalogCalc() {
    const modeRadio = document.querySelector('input[name="analog-mode"]:checked');
    const mode = modeRadio ? modeRadio.value : "scale";
    const inVal = Number(dom.analogIn.value);
    const lo = Number(dom.analogLo.value);
    const hi = Number(dom.analogHi.value);
    const bipolar = dom.analogBipolar.checked;
    const k1 = bipolar ? -27648 : 0;
    const k2 = 27648;

    dom.analogInLabel.textContent =
      mode === "scale"
        ? `IN (INT, dải ${k1}..${k2})`
        : `IN (REAL, dải ${lo}..${hi})`;

    if (Number.isNaN(inVal) || Number.isNaN(lo) || Number.isNaN(hi) || hi === lo) {
      dom.analogResult.innerHTML = "<p>Vui lòng nhập số hợp lệ (HI_LIM khác LO_LIM).</p>";
      return;
    }

    if (mode === "scale") {
      let out;
      let retVal = "16#0000 (OK)";
      let eno = 1;
      if (inVal > k2) {
        out = hi;
        retVal = "16#0008 (Lỗi: IN > K2 — kẹp HI_LIM)";
        eno = 0;
      } else if (inVal < k1) {
        out = lo;
        retVal = "16#0008 (Lỗi: IN < K1 — kẹp LO_LIM)";
        eno = 0;
      } else {
        out = ((inVal - k1) / (k2 - k1)) * (hi - lo) + lo;
      }
      dom.analogResult.innerHTML = `
        <div><strong>Công thức:</strong> <code>[(${inVal} − (${k1})) / (${k2 - k1})] × (${hi} − ${lo}) + ${lo}</code></div>
        <div style="margin-top:6px"><strong>OUT (REAL):</strong> <code>${out.toFixed(4).replace(/\.?0+$/, "") || "0"}</code> &nbsp;|&nbsp; <strong>RET_VAL:</strong> <code>${retVal}</code> &nbsp;|&nbsp; <strong>ENO:</strong> <code>${eno}</code></div>
      `;
    } else {
      let out;
      let retVal = "16#0000 (OK)";
      let eno = 1;
      if (inVal > hi) {
        out = k2;
        retVal = "16#0008 (Lỗi: IN > HI_LIM — kẹp K2)";
        eno = 0;
      } else if (inVal < lo) {
        out = k1;
        retVal = "16#0008 (Lỗi: IN < LO_LIM — kẹp K1)";
        eno = 0;
      } else {
        out = Math.round(((inVal - lo) / (hi - lo)) * (k2 - k1) + k1);
      }
      dom.analogResult.innerHTML = `
        <div><strong>Công thức:</strong> <code>[(${inVal} − ${lo}) / (${hi} − ${lo})] × ${k2 - k1} + (${k1})</code></div>
        <div style="margin-top:6px"><strong>OUT (INT):</strong> <code>${out}</code> &nbsp;|&nbsp; <strong>RET_VAL:</strong> <code>${retVal}</code> &nbsp;|&nbsp; <strong>ENO:</strong> <code>${eno}</code></div>
      `;
    }
  }

  function updateS5TimeCalc() {
    let val = parseInt(dom.s5Val.value, 10);
    if (Number.isNaN(val)) val = 0;
    val = Math.max(0, Math.min(999, val));
    const base = parseInt(dom.s5Base.value, 10);
    const baseMs = [10, 100, 1000, 10000][base];
    const totalMs = val * baseMs;

    const d2 = Math.floor(val / 100);
    const d1 = Math.floor((val % 100) / 10);
    const d0 = val % 10;

    const hexBcd = `W#16#${base}${d2}${d1}${d0}`;
    const hexBi = "16#" + val.toString(16).toUpperCase().padStart(4, "0");
    const bin4 = (n) => n.toString(2).padStart(4, "0");
    const bits16 = `${bin4(base)} ${bin4(d2)} ${bin4(d1)} ${bin4(d0)}`;

    const secs = totalMs / 1000;
    dom.s5Result.innerHTML = `
      <div><strong>Thời gian thực:</strong> <code>${secs} s</code> (${totalMs} ms)</div>
      <div style="margin-top:4px"><strong>Mã BCD (chân BCD / TV):</strong> <code>${hexBcd}</code> &nbsp;|&nbsp; <strong>Nhị phân thuần (chân BI):</strong> <code>${hexBi}</code></div>
      <div style="margin-top:4px"><strong>Cấu trúc 16-bit:</strong> <code>${bits16}</code> (Bit 15..12 = Time base, Bit 11..0 = BCD)</div>
    `;
  }

  function updateS7AddressCalc() {
    const rack = parseInt(dom.addrRack.value, 10);
    const slot = parseInt(dom.addrSlot.value, 10);
    const diStart = rack * 32 + (slot - 4) * 4;
    const diEnd = diStart + 3;
    const aiStart = 256 + rack * 128 + (slot - 4) * 16;
    const aiEnd = aiStart + 14;
    dom.addrResult.innerHTML = `
      <div><strong>Digital I/O (4 byte):</strong> <code>I/Q ${diStart}.0 ÷ ${diEnd}.7</code> (IB/QB ${diStart}..${diEnd})</div>
      <div style="margin-top:4px"><strong>Analog I/O (16 byte / 8 kênh Word):</strong> <code>PIW/PQW ${aiStart} ÷ ${aiEnd}</code> (bước 2 byte)</div>
    `;
  }

  function initTimerSimulator() {
    const wf = window.PLC_DIAGRAMS && window.PLC_DIAGRAMS.timerWaveforms;
    if (!wf) return;
    const keys = Object.keys(wf);

    function renderSim() {
      dom.timerSimTabs.innerHTML = "";
      keys.forEach((k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chapter-pill-btn" + (state.activeTimerSim === k ? " active" : "");
        btn.textContent = wf[k].name;
        btn.addEventListener("click", () => {
          state.activeTimerSim = k;
          renderSim();
        });
        dom.timerSimTabs.appendChild(btn);
      });
      const current = wf[state.activeTimerSim];
      dom.timerSimSvg.innerHTML = current.svg;
      dom.timerSimDesc.innerHTML = current.desc;
    }

    renderSim();
  }

  /* ===================== CHEAT SHEET ===================== */
  function renderCheatsheet() {
    const list = Array.isArray(window.PLC_CHEATSHEET) ? window.PLC_CHEATSHEET : [];
    const q = dom.cheatSearch.value.trim().toLowerCase();
    const filtered = list.filter((item) => {
      if (!q) return true;
      const hay = (item.chapter + " " + item.title + " " + item.keywords + " " + item.html).toLowerCase();
      return hay.includes(q);
    });

    dom.cheatsheetList.innerHTML = "";
    if (filtered.length === 0) {
      dom.cheatsheetList.innerHTML =
        '<div class="card"><p class="muted-text">Không tìm thấy mục công thức phù hợp.</p></div>';
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "cheat-card";
      card.innerHTML = `
        <div class="cheat-card-head">
          <h3>${escapeHtml(item.title)}</h3>
          <span class="pill pill-chapter">${escapeHtml(item.chapter)}</span>
        </div>
        <div class="rich-content">${item.html}</div>
      `;
      dom.cheatsheetList.appendChild(card);
    });
  }

  /* ===================== EVENTS & INIT ===================== */
  function bindEvents() {
    dom.tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    dom.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProblemGrid();
    });

    dom.statusFilter.addEventListener("change", (e) => {
      state.selectedStatus = e.target.value;
      renderProblemGrid();
    });

    dom.btnResetProgress.addEventListener("click", () => {
      if (window.confirm("Xóa toàn bộ đánh dấu tiến độ và nháp đã lưu?")) {
        state.ratings = {};
        state.notes = {};
        try {
          localStorage.removeItem(STORAGE_RATINGS_KEY);
          localStorage.removeItem(STORAGE_NOTES_KEY);
        } catch (_) {}
        updateMasteryUI();
        renderProblemGrid();
      }
    });

    dom.btnBackList.addEventListener("click", () => {
      dom.problemDetailView.classList.add("hidden");
      dom.problemListView.classList.remove("hidden");
      renderProblemGrid();
    });

    dom.btnPrevProblem.addEventListener("click", () => {
      const list = state.filtered.length > 0 ? state.filtered : state.problems;
      const pos = list.findIndex((p) => p.id === state.activeProblemId);
      if (pos > 0) openProblem(list[pos - 1].id);
    });

    dom.btnNextProblem.addEventListener("click", () => {
      const list = state.filtered.length > 0 ? state.filtered : state.problems;
      const pos = list.findIndex((p) => p.id === state.activeProblemId);
      if (pos >= 0 && pos < list.length - 1) openProblem(list[pos + 1].id);
    });

    dom.scratchpadInput.addEventListener("input", () => {
      if (!state.activeProblemId) return;
      state.notes[state.activeProblemId] = dom.scratchpadInput.value;
      safeWriteStorage(STORAGE_NOTES_KEY, state.notes);
      dom.scratchpadSaved.textContent = "Đã lưu ✓";
    });

    dom.btnShowHint.addEventListener("click", () => {
      const p = state.problems.find((x) => x.id === state.activeProblemId);
      if (!p) return;
      if (state.revealedHints < (p.hints || []).length) {
        state.revealedHints += 1;
        renderHintsState(p);
      }
    });

    dom.btnToggleSolution.addEventListener("click", () => {
      const p = state.problems.find((x) => x.id === state.activeProblemId);
      if (!p) return;
      state.solutionVisible = !state.solutionVisible;
      renderSolutionState(p);
    });

    dom.ratingButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.activeProblemId) return;
        const val = btn.dataset.rating;
        if (val === "todo") delete state.ratings[state.activeProblemId];
        else state.ratings[state.activeProblemId] = val;
        safeWriteStorage(STORAGE_RATINGS_KEY, state.ratings);
        renderRatingButtons(state.activeProblemId);
        updateMasteryUI();
      });
    });

    dom.btnStartExam.addEventListener("click", generateMockExam);
    dom.btnNewExam.addEventListener("click", () => {
      if (state.examSubmitted || window.confirm("Tạo đề thi thử mới (bài đang làm sẽ bị xóa)?")) {
        generateMockExam();
      }
    });
    dom.btnFinishExam.addEventListener("click", () => {
      if (window.confirm("Nộp bài thi thử và mở đáp án chấm điểm?")) {
        finishMockExam();
      }
    });

    document.querySelectorAll('input[name="analog-mode"]').forEach((el) => {
      el.addEventListener("change", updateAnalogCalc);
    });
    [dom.analogIn, dom.analogLo, dom.analogHi, dom.analogBipolar].forEach((el) => {
      el.addEventListener("input", updateAnalogCalc);
      el.addEventListener("change", updateAnalogCalc);
    });
    document.querySelectorAll(".preset-analog").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetRadio = document.querySelector(`input[name="analog-mode"][value="${btn.dataset.mode}"]`);
        if (targetRadio) targetRadio.checked = true;
        dom.analogIn.value = btn.dataset.in;
        dom.analogLo.value = btn.dataset.lo;
        dom.analogHi.value = btn.dataset.hi;
        dom.analogBipolar.checked = btn.dataset.bi === "1";
        updateAnalogCalc();
      });
    });

    [dom.s5Val, dom.s5Base].forEach((el) => {
      el.addEventListener("input", updateS5TimeCalc);
      el.addEventListener("change", updateS5TimeCalc);
    });
    [dom.addrRack, dom.addrSlot].forEach((el) => {
      el.addEventListener("change", updateS7AddressCalc);
    });

    dom.cheatSearch.addEventListener("input", renderCheatsheet);
  }

  function init() {
    state.lessons = Array.isArray(window.PLC_LESSONS) ? window.PLC_LESSONS : [];
    state.problems = Array.isArray(window.PLC_PROBLEMS) ? window.PLC_PROBLEMS : [];
    state.ratings = safeReadStorage(STORAGE_RATINGS_KEY);
    state.notes = safeReadStorage(STORAGE_NOTES_KEY);

    if (dom.tabLessonCount) {
      dom.tabLessonCount.textContent = String(state.lessons.length);
    }

    updateMasteryUI();
    renderLessonPills();
    renderActiveLesson();
    renderChapterPills();
    renderProblemGrid();
    updateAnalogCalc();
    updateS5TimeCalc();
    updateS7AddressCalc();
    initTimerSimulator();
    renderCheatsheet();
    bindEvents();
  }

  init();
})();
