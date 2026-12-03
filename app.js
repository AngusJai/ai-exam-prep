// AI Exam Prep Hub — Interactive Application Logic

(function () {
  const STORAGE_KEY = "ai_exam_prep_state_v1";

  let state = {
    view: "home",
    lang: "both",
    theme: "light",
    masteredSections: {}, // { "ch1-0": true }
    mcqAnswers: {},       // { [id]: chosenIndex }
    mcqFilter: "all",
    mockIds: null,
    activeLab: "wumpus",
    // Lab states
    wumpusStep: 0,
    searchAlgo: "astar",
    searchStep: 0,
    cspMode: "ac",
    cspAssign: {},
    // Essay timer (15 mins = 900s)
    timerSeconds: 900,
    timerRunning: false
  };

  let timerInterval = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.masteredSections) state.masteredSections = saved.masteredSections;
      if (saved.mcqAnswers) state.mcqAnswers = saved.mcqAnswers;
      if (saved.theme) state.theme = saved.theme;
      if (saved.lang) state.lang = saved.lang;
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          masteredSections: state.masteredSections,
          mcqAnswers: state.mcqAnswers,
          theme: state.theme,
          lang: state.lang
        })
      );
    } catch (e) {}
  }

  function bi(obj, tag = "div") {
    return `<${tag} class="lang-en">${obj.en}</${tag}><${tag} class="lang-zh">${obj.zh}</${tag}>`;
  }

  function applyThemeAndLang() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.body.classList.remove("lang-both", "lang-zh", "lang-en");
    document.body.classList.add("lang-" + state.lang);
    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
  }

  function getProgressStats() {
    let totalSections = 0;
    let masteredCount = 0;
    window.CHAPTERS_DATA.forEach((ch) => {
      ch.sections.forEach((_, idx) => {
        totalSections++;
        if (state.masteredSections[`${ch.id}-${idx}`]) masteredCount++;
      });
    });

    const totalMcq = window.MCQ_QUESTIONS.length;
    let answeredMcq = 0;
    let correctMcq = 0;
    window.MCQ_QUESTIONS.forEach((q) => {
      if (state.mcqAnswers[q.id] !== undefined) {
        answeredMcq++;
        if (state.mcqAnswers[q.id] === q.answer) correctMcq++;
      }
    });

    return { totalSections, masteredCount, totalMcq, answeredMcq, correctMcq };
  }

  function renderSidebarChapters() {
    const container = document.getElementById("chapterNavList");
    container.innerHTML = window.CHAPTERS_DATA.map((ch) => {
      const done = ch.sections.filter((_, i) => state.masteredSections[`${ch.id}-${i}`]).length;
      const total = ch.sections.length;
      const isComplete = done === total;
      const badgeClass = ch.id === "ch6" ? "hot" : isComplete ? "done" : "";
      const badgeText = ch.id === "ch6" ? "40% ★" : `${done}/${total}`;
      return `
        <button class="nav-item ${state.view === ch.id ? "active" : ""}" data-view="${ch.id}">
          <span>Ch${ch.number}: ${ch.id === "ch1" ? "Intro to AI 導論" : ch.id === "ch2" ? "Intelligent Agents 代理" : ch.id === "ch3" ? "Searching 盲目搜尋" : ch.id === "ch4" ? "A* & Local 啟發式" : ch.id === "ch5" ? "CSP 約束滿足" : "Logical Agents 邏輯"}</span>
          <span class="nav-badge ${badgeClass}">${badgeText}</span>
        </button>
      `;
    }).join("");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
      btn.onclick = () => {
        state.view = btn.dataset.view;
        document.getElementById("sidebar").classList.remove("open");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    const s = getProgressStats();
    const secPct = Math.round((s.masteredCount / s.totalSections) * 100);
    const mcqPct = s.answeredMcq ? Math.round((s.correctMcq / s.answeredMcq) * 100) : 0;

    return `
      <div class="hero-card">
        <h1>AI Exam Prep Hub · 人工智能溫習全攻略 (Ch1–Ch6)</h1>
        <p class="lang-en">Zero-to-Hero bilingual study guide built directly from your Ch1–Ch6 PPT slides, complete with worked examples, 36 MCQs, interactive A*/CSP/Wumpus labs, and the full 40% Ch6 Essay model answer.</p>
        <p class="lang-zh" style="margin-top:6px;">專為「當你咩都唔識」而設嘅中英雙語溫習網頁！100% 根據你嘅 Ch1–Ch6 PPT 整理，內含零基礎比喻、大量手算例題、36 題雙語 MCQ、互動模擬器，以及必考 40% Ch6 邏輯代理滿分大題範文！</p>
        <div style="margin-top:16px; display:flex; flex-wrap:wrap; gap:10px;">
          <button class="btn accent" onclick="window.navTo('essays')">✍️ 直衝 Ch6 40% 大題滿分攻略</button>
          <button class="btn" style="color:#181c2e;background:#fff;" onclick="window.navTo('mcq')">✅ 做 62 題 MCQ &amp; 上次真題</button>
          <button class="btn" style="color:#181c2e;background:#fff;" onclick="window.navTo('labs')">🧪 玩 A* / CSP / Wumpus 模擬器</button>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:20px;">
        <div class="stat-box">
          <div class="stat-num">${s.masteredCount} / ${s.totalSections}</div>
          <div class="stat-label">Mastered Sections 已掌握單元 (${secPct}%)</div>
          <div class="progress-track"><div class="progress-fill" style="width:${secPct}%"></div></div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${s.correctMcq} / ${s.answeredMcq}</div>
          <div class="stat-label">MCQ Accuracy 選擇題正確率 (${mcqPct}%)</div>
          <div class="progress-track"><div class="progress-fill" style="width:${mcqPct}%"></div></div>
        </div>
        <div class="stat-box">
          <div class="stat-num" style="color:var(--accent);">40%</div>
          <div class="stat-label">Ch6 Essay Weight (15 mins) 必考大題比重</div>
          <div style="margin-top:8px;"><button class="btn sm accent" onclick="window.navTo('essays')">開始計時背範文 →</button></div>
        </div>
      </div>

      <div class="callout exam">
        <div class="callout-title">🔥 考試突擊路線圖 Exam Cram Strategy</div>
        <div class="lang-en"><strong>Step 1:</strong> Memorize the <strong>Ch6 40% Essay</strong> (PL vs FOL + Why FOL wins) using our 15-min timer &amp; checklist.<br><strong>Step 2:</strong> Master <strong>Ch4 (A*, Admissible, Hill-Climbing, GA)</strong> &amp; <strong>Ch5 (MRV, DH, LCV, FC vs AC, Min-Conflicts)</strong>.<br><strong>Step 3:</strong> Review <strong>Ch1–Ch3</strong> (Midterm scope: XOR, Turing Test, PEAS, 6 Environment Pairs, 5 Agent Types, BFS/UCS/DFS/IDS table) and score 90%+ on all 36 MCQs!</div>
        <div class="lang-zh"><strong>第一步：</strong>優先背熟 <strong>Ch6 必考 40% 大題</strong>（PL vs FOL 4 點分別＋5 點點解 FOL 更適合建立邏輯代理），用 15 分鐘計時器練一次！<br><strong>第二步：</strong>攻克期末大熱 <strong>Ch4（A* 手算、Admissible、爬山法 3 缺點、GA）</strong> 同 <strong>Ch5（MRV/DH/LCV、FC vs AC 澳洲地圖例子）</strong>。<br><strong>第三步：</strong>快速重溫 <strong>Ch1–Ch3</strong>（上次 Midterm 範圍：XOR、圖靈測試、PEAS、環境 6 屬性、5 種代理、盲目搜尋表），再掃完 36 題 MCQ！</div>
      </div>

      <h2 style="font-size:18px; margin:20px 0 12px;">📚 All 6 Chapters 章節快速導覽</h2>
      <div class="grid-2">
        ${window.CHAPTERS_DATA.map((ch) => {
          const done = ch.sections.filter((_, i) => state.masteredSections[`${ch.id}-${i}`]).length;
          return `
            <div class="card" style="cursor:pointer; margin-bottom:0;" onclick="window.navTo('${ch.id}')">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="pill ${ch.id === 'ch6' ? 'accent' : ''}">${ch.badge}</span>
                <span style="font-size:12px; color:var(--text-muted); font-weight:600;">${done}/${ch.sections.length} mastered</span>
              </div>
              <div style="font-weight:700; font-size:15.5px; margin-bottom:4px;">${ch.title.en}</div>
              <div style="color:var(--primary); font-size:14px; font-weight:600; margin-bottom:8px;">${ch.title.zh}</div>
              <div style="font-size:12.5px; color:var(--text-muted);">${ch.subtitle.zh}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ==================== CHAPTER VIEW ====================
  function renderChapter(chId) {
    const ch = window.CHAPTERS_DATA.find((c) => c.id === chId);
    if (!ch) return renderHome();

    return `
      <div class="card" style="border-top:4px solid ${ch.id === 'ch6' ? 'var(--accent)' : 'var(--primary)'};">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
          <span class="pill ${ch.id === 'ch6' ? 'accent' : ''}">${ch.badge}</span>
          <div style="display:flex; gap:8px;">
            <button class="btn sm primary" onclick="window.goMcqChapter('${ch.id}')">✅ 做本章 MCQ</button>
            ${ch.id === "ch6" ? `<button class="btn sm accent" onclick="window.navTo('essays')">✍️ 睇 Ch6 40% 大題範文</button>` : ""}
          </div>
        </div>
        <h1 style="font-size:22px; margin-bottom:4px;">${ch.title.en}</h1>
        <h2 style="font-size:17px; color:var(--primary); font-weight:600; margin-bottom:12px;">${ch.title.zh}</h2>
        <div class="callout exam" style="margin-bottom:0;">
          <div class="callout-title">🎯 Exam Focus 本章考試重點</div>
          ${bi(ch.examFocus)}
        </div>
      </div>

      ${ch.sections.map((sec, idx) => {
        const key = `${ch.id}-${idx}`;
        const mastered = !!state.masteredSections[key];
        return `
          <div class="card">
            <div class="card-header">
              <div class="card-title">
                <span class="lang-en">${sec.title.en}</span>
                <span class="lang-zh">${sec.title.zh}</span>
              </div>
              <button class="btn sm ${mastered ? "success" : ""}" onclick="window.toggleMastered('${key}')">
                ${mastered ? "✓ 已掌握 Mastered" : "○ 標記掌握"}
              </button>
            </div>

            ${sec.analogy ? `
              <div class="callout analogy">
                <div class="callout-title">💡 零基礎白話比喻 (Explain Like I'm 5)</div>
                ${bi(sec.analogy)}
              </div>
            ` : ""}

            ${sec.table ? `
              <div class="table-wrap">
                <table>
                  <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}

            ${(sec.points || []).map((p) => `
              <div class="bi-block">
                ${bi(p)}
              </div>
            `).join("")}

            ${sec.example ? `
              <div class="callout example" style="margin-top:14px; margin-bottom:0;">
                <div class="callout-title">📝 ${sec.example.title.en} · ${sec.example.title.zh}</div>
                ${bi(sec.example)}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}

      <div style="display:flex; justify-content:space-between; margin-top:20px;">
        ${ch.number > 1 ? `<button class="btn" onclick="window.navTo('ch${ch.number - 1}')">← 上一章 Ch${ch.number - 1}</button>` : `<div></div>`}
        ${ch.number < 6 ? `<button class="btn primary" onclick="window.navTo('ch${ch.number + 1}')">下一章 Ch${ch.number + 1} →</button>` : `<button class="btn accent" onclick="window.navTo('essays')">✍️ 前往 Ch6 40% 大題滿分攻略 →</button>`}
      </div>
    `;
  }

  // ==================== ESSAYS VIEW ====================
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderEssays() {
    return `
      <div class="hero-card" style="background:linear-gradient(135deg, #d9480f 0%, #7048e8 100%);">
        <h1>✍️ Long / Essay Questions Bank · 大題滿分攻略</h1>
        <p class="lang-en">Includes the exact 40% (15-min) Chapter 6 Logical Agent essay question with full English exam-ready model answer, Traditional Chinese breakdown, and marking-scheme checklist — plus high-probability essays from Ch1–Ch5.</p>
        <p class="lang-zh" style="margin-top:6px;">收錄你提供嘅 <strong>Ch6 必考 40%（15分鐘）邏輯代理大題</strong> 完整中英滿分範文＋得分點 Checklist＋15 分鐘計時器，另附 Ch1–Ch5 高機率大題預測！</p>
      </div>

      ${window.ESSAY_QUESTIONS.map((eq) => `
        <div class="card" style="${eq.featured ? "border:2px solid var(--accent);" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div style="display:flex; gap:8px; align-items:center;">
              <span class="pill ${eq.featured ? "accent" : ""}">${eq.chapter}</span>
              <span class="pill">${eq.weight}</span>
            </div>
            ${eq.featured ? `
              <div class="timer-box">
                <span>⏱️ 15-Min Timer:</span>
                <span class="timer-display" id="timerDisplay">${formatTime(state.timerSeconds)}</span>
                <button class="btn sm accent" onclick="window.toggleTimer()">${state.timerRunning ? "暫停" : "開始"}</button>
                <button class="btn sm" onclick="window.resetTimer()">重設</button>
              </div>
            ` : ""}
          </div>

          <h2 style="font-size:18px; margin-bottom:4px;">${eq.title.en}</h2>
          <h3 style="font-size:15px; color:var(--primary); font-weight:600; margin-bottom:12px;">${eq.title.zh}</h3>

          <div class="bi-block" style="border-left-color:var(--accent);">
            ${bi(eq.prompt)}
          </div>

          <div style="margin:14px 0;">
            <div style="font-weight:700; font-size:13.5px; margin-bottom:6px; color:var(--success);">✅ Marking Scheme Self-Check 滿分得分點清單（寫完對照剔選）：</div>
            ${eq.markingChecklist.map((item) => `
              <label class="checklist-item">
                <input type="checkbox" />
                <div>
                  <div class="lang-en">${item.en}</div>
                  <div class="lang-zh" style="color:var(--text-muted); font-size:13px;">${item.zh}</div>
                </div>
              </label>
            `).join("")}
          </div>

          <button class="btn primary" onclick="window.toggleEssayAns('${eq.id}')">👁️ 顯示 / 隱藏完整中英滿分範文 (Model Answer)</button>

          <div class="essay-answer" id="ans-${eq.id}" style="${eq.featured ? "display:block;" : "display:none;"}">
            <div class="lang-en">${eq.modelAnswer.en}</div>
            <div class="lang-zh" style="margin-top:16px; padding-top:14px; border-top:2px dashed var(--border);">${eq.modelAnswer.zh}</div>
          </div>
        </div>
      `).join("")}
    `;
  }

  // ==================== MCQ VIEW ====================
  function renderMcq() {
    let list = window.MCQ_QUESTIONS;
    if (state.mcqFilter === "mock" && state.mockIds) {
      list = state.mockIds.map((id) => window.MCQ_QUESTIONS.find((q) => q.id === id)).filter(Boolean);
    } else if (state.mcqFilter === "wrong") {
      list = window.MCQ_QUESTIONS.filter((q) => state.mcqAnswers[q.id] !== undefined && state.mcqAnswers[q.id] !== q.answer);
    } else if (state.mcqFilter !== "all") {
      list = window.MCQ_QUESTIONS.filter((q) => q.chapter === state.mcqFilter);
    }

    const answered = list.filter((q) => state.mcqAnswers[q.id] !== undefined).length;
    const correct = list.filter((q) => state.mcqAnswers[q.id] === q.answer).length;

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <h1 style="font-size:21px;">✅ MCQ Practice &amp; Past Paper · ${window.MCQ_QUESTIONS.length} 題雙語選擇題</h1>
            <p style="font-size:13.5px; color:var(--text-muted); margin-top:2px;">Score in current view 目前得分：<strong>${correct} / ${answered}</strong> (Total ${list.length} questions)</p>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn accent sm" onclick="window.startMockExam()">🎲 隨機 15 題模擬考</button>
            <button class="btn sm" onclick="window.resetMcq()">🔄 清除重做</button>
          </div>
        </div>

        <div class="filter-bar" style="margin-top:14px; margin-bottom:0;">
          ${[
            ["past", "🔥 上次 Midterm 真題 (14)"],
            ["predict", "🎯 Ch4–6 5選1 預測 (12)"],
            ["all", `All (${window.MCQ_QUESTIONS.length})`],
            ["ch1", "Ch1"],
            ["ch2", "Ch2"],
            ["ch3", "Ch3"],
            ["ch4", "Ch4"],
            ["ch5", "Ch5"],
            ["ch6", "Ch6"],
            ["wrong", "❌ 錯題重溫"]
          ].map(([val, label]) => `
            <button class="btn sm ${state.mcqFilter === val ? "primary" : ""}" onclick="window.setMcqFilter('${val}')">${label}</button>
          `).join("")}
        </div>
      </div>

      ${list.length === 0 ? `<div class="card"><p>🎉 暫時未有錯題！繼續保持！No wrong answers to review right now.</p></div>` : ""}

      ${list.map((q, idx) => {
        const chosen = state.mcqAnswers[q.id];
        const isAnswered = chosen !== undefined;
        const letters = ["A", "B", "C", "D", "E"];
        return `
          <div class="mcq-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <span class="pill">${q.chapter.toUpperCase()} • Q${idx + 1}</span>
              ${isAnswered ? (chosen === q.answer ? `<span class="pill success">✓ Correct 答啱！</span>` : `<span class="pill" style="background:var(--danger-soft);color:var(--danger);">✗ Incorrect 答錯</span>`) : ""}
            </div>
            <div style="font-weight:700; font-size:15px;">
              <div class="lang-en">${q.q.en}</div>
              <div class="lang-zh" style="color:var(--primary); margin-top:4px; font-weight:600;">${q.q.zh}</div>
            </div>
            <div class="mcq-options">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (isAnswered) {
                  if (oi === q.answer) cls = "correct";
                  else if (oi === chosen) cls = "wrong";
                }
                return `
                  <button class="mcq-opt ${cls}" ${isAnswered ? "disabled" : ""} onclick="window.answerMcq(${q.id}, ${oi})">
                    <strong>${letters[oi]}.</strong>
                    <span class="lang-en">${opt.en}</span>
                    <span class="lang-zh" style="margin-left:6px; opacity:0.88;">${opt.zh}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${isAnswered ? `
              <div class="mcq-explain">
                <strong>💡 Explanation 解說：</strong>
                ${bi(q.explain)}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    `;
  }

  // ==================== INTERACTIVE LABS VIEW ====================
  const WUMPUS_STEPS = [
    {
      title: "Step 0: Start at [1,1] 起點探索",
      agent: "1,1",
      visited: ["1,1"],
      marks: { "1,1": "A · OK", "1,2": "OK", "2,1": "OK" },
      tell: "Percept = [None, None, None, None, None] at [1,1]",
      ask: "Since no Breeze and no Stench at [1,1], adjacent squares [1,2] and [2,1] are 100% SAFE (OK).",
      zh: "喺 [1,1] 無風無臭 → TELL 知識庫「[1,1]無風無臭」→ 推理引擎推導出相鄰嘅 [1,2] 同 [2,1] 一定安全（OK）！"
    },
    {
      title: "Step 1: Move to [2,1] → Feels Breeze!",
      agent: "2,1",
      visited: ["1,1", "2,1"],
      marks: { "1,1": "V · OK", "2,1": "A · B · OK", "1,2": "OK", "2,2": "P?", "3,1": "P?" },
      tell: "Percept = [None, Breeze, None, None, None] at [2,1]",
      ask: "B2,1 ⇔ (P1,1 ∨ P2,2 ∨ P3,1). Since ¬P1,1, Pit must be in [2,2] or [3,1] (mark P?). Too risky to advance → backtrack to [1,1] then go to [1,2]!",
      zh: "行去 [2,1] 感覺到微風（Breeze）！即係 [2,2] 或 [3,1] 其中一個有深坑（標記 P?）。理性代理唔會亂博，決定退返 [1,1] 再去已知安全嘅 [1,2]！"
    },
    {
      title: "Step 2: Move to [1,2] → Stench, NO Breeze! (Eureka Moment!)",
      agent: "1,2",
      visited: ["1,1", "2,1", "1,2"],
      marks: { "1,1": "V · OK", "2,1": "V · B · OK", "1,2": "A · S · OK", "2,2": "OK!", "3,1": "P! (Pit)", "1,3": "W! (Wumpus)" },
      dangers: ["3,1", "1,3"],
      tell: "Percept = [Stench, None, None, None, None] at [1,2]",
      ask: "NO Breeze at [1,2] ⇒ ¬P2,2! Combine with (P2,2 ∨ P3,1) ⇒ P3,1 is TRUE (PIT confirmed!). Also NO Stench at [2,1] ⇒ ¬W2,2 ⇒ W1,3 is TRUE (WUMPUS confirmed!). Therefore [2,2] is 100% SAFE!",
      zh: "<strong>神級邏輯推理時刻！</strong>[1,2] 聞到臭味但<strong>無微風</strong> → 證明 [2,2] 一定冇坑！結合之前 [2,1] 嘅微風，推導出 <strong>[3,1] 必然係深坑（P!）</strong>；同時之前 [2,1] 無臭味，證明 [2,2] 冇怪獸 → 推導出 <strong>[1,3] 必然係怪獸（W!）</strong>！所以 [2,2] 完全安全！"
    },
    {
      title: "Step 3: Move [2,2] → [2,3] → Glitter! Grab Gold!",
      agent: "2,3",
      visited: ["1,1", "2,1", "1,2", "2,2", "2,3"],
      marks: { "1,1": "V · OK", "2,1": "V · B · OK", "1,2": "V · S · OK", "2,2": "V · OK", "2,3": "A · S · B · GOLD!", "3,1": "P!", "1,3": "W!", "2,4": "P?", "3,3": "P?" },
      dangers: ["3,1", "1,3"],
      gold: "2,3",
      tell: "Percept = [Stench, Breeze, Glitter, None, None] at [2,3]",
      ask: "Glitter detected ⇒ Action: GRAB GOLD (+1000 points)! Mission accomplished using pure logical reasoning!",
      zh: "經安全嘅 [2,2] 行上 [2,3]，見到閃光（Glitter）→ 即刻執行 <strong>GRAB（抓取黃金 +1000 分）</strong>！全程零運氣、100% 靠邏輯推理勝出！"
    }
  ];

  const SEARCH_TRACES = {
    greedy: [
      { step: "Init", expanded: "None", frontier: "Arad (h=366)", noteEn: "Greedy only looks at straight-line distance f(n) = h(n).", noteZh: "Greedy 只睇直線距離 f(n) = h(n)，完全唔理已經行咗幾遠！" },
      { step: "1", expanded: "Arad", frontier: "<strong>Sibiu (253)</strong>, Timisoara (329), Zerind (374)", noteEn: "Pick Sibiu because 253 is smallest h(n).", noteZh: "揀 Sibiu，因為 h=253 最細。" },
      { step: "2", expanded: "Sibiu", frontier: "<strong>Fagaras (176)</strong>, Rimnicu Vilcea (193), Timisoara (329), Zerind (374), Oradea (380)", noteEn: "Pick Fagaras (176) even though Rimnicu Vilcea leads to a shorter actual road!", noteZh: "揀 Fagaras (176)，忽略咗 Rimnicu Vilcea 其實條實際馬路更短！" },
      { step: "3 (Done)", expanded: "Fagaras → Bucharest", frontier: "<strong>Bucharest (0)</strong> reached!", noteEn: "Path: Arad → Sibiu → Fagaras → Bucharest. Total Road Cost = 140 + 99 + 211 = <strong>450 km (NOT OPTIMAL!)</strong>.", noteZh: "搵到終點！路線 Arad→Sibiu→Fagaras→Bucharest，總路程 = 140+99+211 = <strong>450 km（唔係最優！）</strong>。" }
    ],
    astar: [
      { step: "Init", expanded: "None", frontier: "Arad (f = 0 + 366 = 366)", noteEn: "A* uses f(n) = g(n) + h(n) — actual cost so far + straight-line estimate.", noteZh: "A* 用 f(n) = g(n) + h(n)（已行實際距離＋估計剩餘直線距離）。" },
      { step: "1", expanded: "Arad", frontier: "<strong>Sibiu (140+253=393)</strong>, Timisoara (447), Zerind (449)", noteEn: "Pick Sibiu (f=393).", noteZh: "揀 Sibiu (f=393)。" },
      { step: "2", expanded: "Sibiu", frontier: "<strong>Rimnicu Vilcea (220+193=413)</strong>, Fagaras (239+176=415), Timisoara (447), Zerind (449), Oradea (671)", noteEn: "Pick Rimnicu Vilcea (413) over Fagaras (415)!", noteZh: "Rimnicu Vilcea (413) 細過 Fagaras (415)，所以先擴展 Rimnicu Vilcea！" },
      { step: "3", expanded: "Rimnicu Vilcea", frontier: "<strong>Fagaras (415)</strong>, Pitesti (317+100=417), Timisoara (447), Craiova (526)", noteEn: "Now Fagaras (415) is smallest in the queue → expand Fagaras.", noteZh: "而家隊列最細係 Fagaras (415) → 擴展 Fagaras。" },
      { step: "4", expanded: "Fagaras", frontier: "<strong>Pitesti (417)</strong>, Bucharest (450+0=450), Timisoara (447)...", noteEn: "CRUCIAL: Bucharest(450) is generated, but A* does NOT stop because Pitesti(417) < 450!", noteZh: "<strong>必考關鍵！</strong>雖然生成咗 Bucharest(450)，但 Pitesti(417) 更細，所以 A* 唔會停，繼續擴展 Pitesti！" },
      { step: "5 (Optimal!)", expanded: "Pitesti → Bucharest", frontier: "<strong>Bucharest (418+0=418)</strong> expanded first!", noteEn: "Path: Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucharest = <strong>418 km (OPTIMAL!)</strong>.", noteZh: "成功搵到真正最短路線：Arad→Sibiu→Rimnicu Vilcea→Pitesti→Bucharest = <strong>418 km（最優解！）</strong>！" }
    ]
  };

  const CSP_NEIGHBORS = {
    WA: ["NT", "SA"],
    NT: ["WA", "SA", "Q"],
    SA: ["WA", "NT", "Q", "NSW", "V"],
    Q: ["NT", "SA", "NSW"],
    NSW: ["Q", "SA", "V"],
    V: ["SA", "NSW"],
    T: []
  };
  const CSP_VARS = ["WA", "NT", "SA", "Q", "NSW", "V", "T"];
  const CSP_COLORS = ["red", "green", "blue"];

  function computeCspDomains() {
    const doms = {};
    CSP_VARS.forEach((v) => {
      doms[v] = state.cspAssign[v] ? [state.cspAssign[v]] : [...CSP_COLORS];
    });
    // Forward checking
    CSP_VARS.forEach((v) => {
      const val = state.cspAssign[v];
      if (val) {
        CSP_NEIGHBORS[v].forEach((nb) => {
          if (!state.cspAssign[nb]) {
            doms[nb] = doms[nb].filter((c) => c !== val);
          }
        });
      }
    });
    // Arc consistency (AC-3)
    let acRemoved = [];
    if (state.cspMode === "ac") {
      let queue = [];
      CSP_VARS.forEach((x) => CSP_NEIGHBORS[x].forEach((y) => queue.push([x, y])));
      while (queue.length > 0) {
        const [x, y] = queue.shift();
        let revised = false;
        const newDom = doms[x].filter((vx) => {
          const hasSupport = doms[y].some((vy) => vy !== vx);
          if (!hasSupport) {
            revised = true;
            acRemoved.push(`${x}≠${vx} (due to ${y})`);
          }
          return hasSupport;
        });
        if (revised) {
          doms[x] = newDom;
          CSP_NEIGHBORS[x].forEach((z) => {
            if (z !== y) queue.push([z, x]);
          });
        }
      }
    }
    return { doms, acRemoved };
  }

  function renderLabs() {
    const active = state.activeLab;
    let body = "";

    if (active === "wumpus") {
      const ws = WUMPUS_STEPS[state.wumpusStep];
      const rows = [4, 3, 2, 1];
      const cols = [1, 2, 3, 4];
      body = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <h2 style="font-size:18px;">🕵️ Ch6 Wumpus World Logical Deduction Walkthrough</h2>
              <p style="font-size:13px; color:var(--text-muted);">Click Next Step to watch TELL / ASK inference deduce hidden Pit [3,1] and Wumpus [1,3]!</p>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn sm" ${state.wumpusStep === 0 ? "disabled" : ""} onclick="window.setWumpusStep(${state.wumpusStep - 1})">← Prev</button>
              <button class="btn sm primary" ${state.wumpusStep === WUMPUS_STEPS.length - 1 ? "disabled" : ""} onclick="window.setWumpusStep(${state.wumpusStep + 1})">Next Step →</button>
            </div>
          </div>

          <div class="callout analogy" style="margin-top:14px;">
            <div class="callout-title">${ws.title}</div>
            <div style="font-family:var(--font-mono); font-size:12.5px; margin-bottom:6px;"><strong>TELL:</strong> ${ws.tell}</div>
            <div class="lang-en"><strong>ASK / Inference:</strong> ${ws.ask}</div>
            <div class="lang-zh">${ws.zh}</div>
          </div>

          <div class="wumpus-grid">
            ${rows.map((r) => cols.map((c) => {
              const key = `${c},${r}`;
              const isAgent = ws.agent === key;
              const isVisited = (ws.visited || []).includes(key);
              const isDanger = (ws.dangers || []).includes(key);
              const isGold = ws.gold === key;
              const cls = [
                "w-cell",
                isVisited ? "visited" : "",
                isAgent ? "agent" : "",
                isDanger ? "danger" : "",
                isGold ? "gold" : ""
              ].join(" ");
              return `
                <div class="${cls}">
                  <div class="w-coord">[${c},${r}]</div>
                  <div class="w-tags">${ws.marks[key] || ""}</div>
                  <div></div>
                </div>
              `;
            }).join("")).join("")}
          </div>

          <h3 style="font-size:15.5px; margin:20px 0 8px;">📊 Ch6 Propositional Logic Truth Table Reference (必背真值表)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>P</th><th>Q</th><th>¬P</th><th>P ∧ Q (AND)</th><th>P ∨ Q (OR)</th><th>P ⇒ Q (IF-THEN)</th><th>P ⇔ Q (IFF)</th></tr></thead>
              <tbody>
                <tr><td>False</td><td>False</td><td>True</td><td>False</td><td>False</td><td><strong>True</strong> (陷阱!)</td><td><strong>True</strong></td></tr>
                <tr><td>False</td><td>True</td><td>True</td><td>False</td><td>True</td><td><strong>True</strong> (陷阱!)</td><td>False</td></tr>
                <tr><td>True</td><td>False</td><td>False</td><td>False</td><td>True</td><td><strong>False</strong> (唯一假!)</td><td>False</td></tr>
                <tr><td>True</td><td>True</td><td>False</td><td>True</td><td>True</td><td>True</td><td><strong>True</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (active === "search") {
      const trace = SEARCH_TRACES[state.searchAlgo];
      const cur = trace[Math.min(state.searchStep, trace.length - 1)];
      body = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <h2 style="font-size:18px;">🗺️ Ch4 Romania Map Search Simulator (Arad → Bucharest)</h2>
              <p style="font-size:13px; color:var(--text-muted);">Compare why Greedy gets stuck with 450 km while A* finds optimal 418 km!</p>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="btn sm ${state.searchAlgo === 'greedy' ? 'accent' : ''}" onclick="window.setSearchAlgo('greedy')">Greedy (f=h)</button>
              <button class="btn sm ${state.searchAlgo === 'astar' ? 'primary' : ''}" onclick="window.setSearchAlgo('astar')">A* (f=g+h)</button>
            </div>
          </div>

          <div style="display:flex; gap:8px; margin:14px 0;">
            <button class="btn sm" ${state.searchStep === 0 ? "disabled" : ""} onclick="window.setSearchStep(${state.searchStep - 1})">← Prev Step</button>
            <button class="btn sm primary" ${state.searchStep >= trace.length - 1 ? "disabled" : ""} onclick="window.setSearchStep(${state.searchStep + 1})">Next Step →</button>
            <span class="pill">Step ${cur.step} / ${trace.length - 1}</span>
          </div>

          <div class="bi-block">
            <div style="margin-bottom:6px;"><strong>Expanded Node 擴展節點：</strong> <code>${cur.expanded}</code></div>
            <div style="margin-bottom:8px;"><strong>Frontier Queue 待擴展隊列：</strong> ${cur.frontier}</div>
            <div class="lang-en">${cur.noteEn}</div>
            <div class="lang-zh">${cur.noteZh}</div>
          </div>
        </div>
      `;
    } else {
      const { doms, acRemoved } = computeCspDomains();
      const emptyVars = CSP_VARS.filter((v) => doms[v].length === 0);
      body = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <h2 style="font-size:18px;">🎨 Ch5 Australia Map Coloring CSP Lab (FC vs. AC)</h2>
              <p style="font-size:13px; color:var(--text-muted);">Click colors to assign regions, then toggle FC vs AC to see Arc Consistency catch hidden dead ends!</p>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn sm ${state.cspMode === 'fc' ? 'primary' : ''}" onclick="window.setCspMode('fc')">Forward Checking (FC)</button>
              <button class="btn sm ${state.cspMode === 'ac' ? 'primary' : ''}" onclick="window.setCspMode('ac')">Arc Consistency (AC)</button>
            </div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin:12px 0;">
            <button class="btn sm accent" onclick="window.loadCspDemo()">⚡ 載入經典考題 (WA=Red, Q=Green)</button>
            <button class="btn sm" onclick="window.resetCsp()">🔄 Reset Map</button>
          </div>

          ${emptyVars.length > 0 ? `
            <div class="callout exam">
              <div class="callout-title">🚨 INCONSISTENCY DETECTED! 捉到死路！</div>
              <div><strong>${emptyVars.join(", ")}</strong> now has an empty domain <code>{}</code>! Must backtrack immediately! ${acRemoved.length ? `<br>AC propagation steps: <code>${acRemoved.slice(0, 5).join(" → ")}</code>` : ""}</div>
            </div>
          ` : `
            <div class="callout analogy">
              <div class="callout-title">ℹ️ Status 狀態 (${state.cspMode.toUpperCase()} Mode)</div>
              <div>No empty domain detected yet. ${state.cspAssign.WA === "red" && state.cspAssign.Q === "green" && state.cspMode === "fc" ? "<strong>Notice!</strong> Both NT and SA only have {blue} left—FC misses this conflict! Switch to <strong>Arc Consistency (AC)</strong> to catch it immediately!" : "Try clicking '載入經典考題 (WA=Red, Q=Green)' and switching between FC and AC!"}</div>
            </div>
          `}

          <div class="csp-grid">
            ${CSP_VARS.map((v) => {
              const assigned = state.cspAssign[v];
              const dom = doms[v];
              const isConflict = dom.length === 0;
              return `
                <div class="csp-node ${isConflict ? "conflict" : ""}">
                  <div style="font-weight:800; font-size:16px;">${v}</div>
                  <div style="font-size:11px; color:var(--text-muted); margin-bottom:6px;">Deg: ${CSP_NEIGHBORS[v].length}</div>
                  <div>
                    ${CSP_COLORS.map((c) => {
                      const allowed = dom.includes(c);
                      const bg = c === "red" ? "#fa5252" : c === "green" ? "#40c057" : "#339af0";
                      return `<button class="csp-color-btn ${assigned === c ? "selected" : ""} ${!allowed && assigned !== c ? "disabled" : ""}" style="background:${bg};" title="${c}" onclick="window.assignCsp('${v}','${c}')"></button>`;
                    }).join("")}
                  </div>
                  <div style="font-size:11.5px; margin-top:6px; font-family:var(--font-mono);">
                    ${assigned ? `<strong>=${assigned}</strong>` : `Dom:{${dom.map((x) => x[0].toUpperCase()).join(",")}}`}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="lab-tabs">
        <button class="btn ${active === 'wumpus' ? 'primary' : ''}" onclick="window.setLab('wumpus')">🕵️ Ch6 Wumpus &amp; Truth Table</button>
        <button class="btn ${active === 'search' ? 'primary' : ''}" onclick="window.setLab('search')">🗺️ Ch4 Greedy vs A*</button>
        <button class="btn ${active === 'csp' ? 'primary' : ''}" onclick="window.setLab('csp')">🎨 Ch5 CSP (FC vs AC)</button>
      </div>
      ${body}
    `;
  }

  // ==================== MAIN RENDER ====================
  function render() {
    applyThemeAndLang();
    renderSidebarChapters();
    const main = document.getElementById("mainContent");
    if (state.view === "home") main.innerHTML = renderHome();
    else if (state.view === "essays") main.innerHTML = renderEssays();
    else if (state.view === "mcq") main.innerHTML = renderMcq();
    else if (state.view === "labs") main.innerHTML = renderLabs();
    else main.innerHTML = renderChapter(state.view);
  }

  // ==================== GLOBAL HANDLERS ====================
  window.navTo = (view) => {
    state.view = view;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.goMcqChapter = (ch) => {
    state.mcqFilter = ch;
    state.view = "mcq";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.toggleMastered = (key) => {
    state.masteredSections[key] = !state.masteredSections[key];
    saveState();
    render();
  };
  window.toggleEssayAns = (id) => {
    const el = document.getElementById("ans-" + id);
    if (el) el.style.display = el.style.display === "none" ? "block" : "none";
  };
  window.toggleTimer = () => {
    state.timerRunning = !state.timerRunning;
    if (state.timerRunning) {
      timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          const d = document.getElementById("timerDisplay");
          if (d) d.textContent = formatTime(state.timerSeconds);
        } else {
          clearInterval(timerInterval);
          state.timerRunning = false;
          alert("⏰ 15 minutes up! Check your answer against the Marking Scheme Checklist!");
          render();
        }
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
    render();
  };
  window.resetTimer = () => {
    clearInterval(timerInterval);
    state.timerRunning = false;
    state.timerSeconds = 900;
    render();
  };
  window.setMcqFilter = (f) => {
    state.mcqFilter = f;
    render();
  };
  window.startMockExam = () => {
    const shuffled = [...window.MCQ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 15);
    state.mockIds = shuffled.map((q) => q.id);
    state.mcqFilter = "mock";
    render();
  };
  window.answerMcq = (id, oi) => {
    state.mcqAnswers[id] = oi;
    saveState();
    render();
  };
  window.resetMcq = () => {
    state.mcqAnswers = {};
    saveState();
    render();
  };
  window.setLab = (lab) => {
    state.activeLab = lab;
    render();
  };
  window.setWumpusStep = (s) => {
    state.wumpusStep = Math.max(0, Math.min(WUMPUS_STEPS.length - 1, s));
    render();
  };
  window.setSearchAlgo = (a) => {
    state.searchAlgo = a;
    state.searchStep = 0;
    render();
  };
  window.setSearchStep = (s) => {
    state.searchStep = Math.max(0, s);
    render();
  };
  window.setCspMode = (m) => {
    state.cspMode = m;
    render();
  };
  window.assignCsp = (v, c) => {
    if (state.cspAssign[v] === c) delete state.cspAssign[v];
    else state.cspAssign[v] = c;
    render();
  };
  window.loadCspDemo = () => {
    state.cspAssign = { WA: "red", Q: "green" };
    state.cspMode = "fc";
    render();
  };
  window.resetCsp = () => {
    state.cspAssign = {};
    render();
  };

  // Init
  loadState();
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.dataset.lang;
      saveState();
      applyThemeAndLang();
    };
  });
  document.getElementById("themeBtn").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndLang();
  };
  document.getElementById("menuBtn").onclick = () => {
    document.getElementById("sidebar").classList.toggle("open");
  };

  render();
})();
