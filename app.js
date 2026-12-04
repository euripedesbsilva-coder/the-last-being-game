(function () {
  "use strict";

  const STORAGE_KEY = "tlb_state_v1";
  const DATA = window.TLB_DATA;

  const METER_KEYS = ["cooperation", "knowledge", "planet", "power"];

  const I18N = {
    en: {
      brandTitle: "The Last Being",
      brandSubtitle: "The Algorithm of Survival",
      tabSurvive: "Survive Humanity",
      tabSort: "Sort the Ages",
      meters: {
        cooperation: "Cooperation",
        knowledge: "Knowledge",
        planet: "Planet",
        power: "Power",
      },
      dayBadge: (d) => `DAY ${d} / 45`,
      swipeCue: "Swipe or tap below",
      choiceLeft: "← LEFT",
      choiceRight: "RIGHT →",
      choiceRecorded: "CHOICE RECORDED",
      watchComplete: "WATCH COMPLETE",
      savedForDay: (d) => `Day ${d} of 45 logged in the archive.`,
      watchCompleteSub: "All 45 chapters of the watch have been recorded.",
      nextChapterIn: "Next chapter in",
      copyShare: "Copy Share Card",
      copied: "Copied to clipboard",
      extinctBadge: "EXTINCTION",
      extinctTitle: "Lineage Collapsed",
      extinctLow: (meter, day) =>
        `${meter} fell to 0 on Day ${day} / 45. The experiment could not continue.`,
      extinctHigh: (meter, day) =>
        `${meter} surged to 100 on Day ${day} / 45. The balance broke.`,
      startNewRun: "Start New Run",
      c2Instruction: "Group 16 events into 4 eras of 4.",
      mistakesLeft: "Mistakes left",
      shuffle: "Shuffle",
      deselect: "Deselect",
      submit: "Submit",
      c2WonBadge: "ARCHIVED",
      c2WonTitle: "All four eras sorted",
      c2LostBadge: "RECORD CLOSED",
      c2LostTitle: "Out of mistakes",
      nextPuzzleIn: "Next puzzle in",
      oneAway: "One away!",
      alreadyGuessed: "Already guessed",
      notQuite: "Not a match",
      contentMissing: "Content to be added by the author",
      testSummary: "Local Test Tools",
      testNote:
        "For local testing only. Daily progression normally unlocks at local midnight.",
      testC1Title: "Survive Humanity (Concept 1)",
      testUnlockDay: "Unlock Next Day",
      testResetC1: "Reset Run",
      testJumpLabel: "Jump to Chapter:",
      testGo: "Go",
      testC2Title: "Sort the Ages (Concept 2)",
      testResetC2: "Reset Today's Board",
      testNextDate: "Next Test Date (+1d)",
      testResetDate: "Reset Date",
      shareC1Title: "The Last Being — Survive Humanity",
      shareC1Day: (d, streak) => `Day ${d} / 45 | 🔥 Streak: ${streak}`,
      shareC1Extinct: (d, streak) => `Extinction — Day ${d} / 45 | 🔥 Streak: ${streak}`,
      shareC1Done: (streak) => `45 / 45 Days | 🔥 Streak: ${streak}`,
      shareC2Title: "The Last Being — Sort the Ages",
      shareC2Meta: (date, solved, streak) =>
        `${date} | ${solved}/4 | 🔥 Streak: ${streak}`,
    },
    pt: {
      brandTitle: "O Último Ser",
      brandSubtitle: "O Algoritmo da Sobrevivência",
      tabSurvive: "Sobreviver à Humanidade",
      tabSort: "Ordenar as Eras",
      meters: {
        cooperation: "Cooperação",
        knowledge: "Conhecimento",
        planet: "Planeta",
        power: "Poder",
      },
      dayBadge: (d) => `DIA ${d} / 45`,
      swipeCue: "Deslize ou toque abaixo",
      choiceLeft: "← ESQUERDA",
      choiceRight: "DIREITA →",
      choiceRecorded: "ESCOLHA REGISTRADA",
      watchComplete: "VIGÍLIA CONCLUÍDA",
      savedForDay: (d) => `Dia ${d} de 45 registrado no arquivo.`,
      watchCompleteSub: "Todos os 45 capítulos da vigília foram registrados.",
      nextChapterIn: "Próximo capítulo em",
      copyShare: "Copiar Cartão",
      copied: "Copiado para a área de transferência",
      extinctBadge: "EXTINÇÃO",
      extinctTitle: "Linhagem Colapsada",
      extinctLow: (meter, day) =>
        `${meter} chegou a 0 no Dia ${day} / 45. O experimento não pôde continuar.`,
      extinctHigh: (meter, day) =>
        `${meter} chegou a 100 no Dia ${day} / 45. O equilíbrio se rompeu.`,
      startNewRun: "Iniciar Nova Tentativa",
      c2Instruction: "Agrupe 16 eventos em 4 eras de 4.",
      mistakesLeft: "Erros restantes",
      shuffle: "Embaralhar",
      deselect: "Limpar",
      submit: "Enviar",
      c2WonBadge: "ARQUIVADO",
      c2WonTitle: "Todas as quatro eras ordenadas",
      c2LostBadge: "REGISTRO ENCERRADO",
      c2LostTitle: "Sem erros restantes",
      nextPuzzleIn: "Próximo desafio em",
      oneAway: "Falta um!",
      alreadyGuessed: "Combinação já tentada",
      notQuite: "Não formou uma era",
      contentMissing: "Content to be added by the author",
      testSummary: "Ferramentas de Teste Local",
      testNote:
        "Apenas para testes locais. O progresso diário normalmente desbloqueia à meia-noite local.",
      testC1Title: "Sobreviver à Humanidade (Conceito 1)",
      testUnlockDay: "Desbloquear Próximo Dia",
      testResetC1: "Reiniciar Jogo",
      testJumpLabel: "Ir para o Capítulo:",
      testGo: "Ir",
      testC2Title: "Ordenar as Eras (Conceito 2)",
      testResetC2: "Reiniciar Tabuleiro",
      testNextDate: "Próxima Data de Teste (+1d)",
      testResetDate: "Redefinir Data",
      shareC1Title: "O Último Ser — Sobreviver à Humanidade",
      shareC1Day: (d, streak) => `Dia ${d} / 45 | 🔥 Sequência: ${streak}`,
      shareC1Extinct: (d, streak) => `Extinção — Dia ${d} / 45 | 🔥 Sequência: ${streak}`,
      shareC1Done: (streak) => `45 / 45 Dias | 🔥 Sequência: ${streak}`,
      shareC2Title: "O Último Ser — Ordenar as Eras",
      shareC2Meta: (date, solved, streak) =>
        `${date} | ${solved}/4 | 🔥 Sequência: ${streak}`,
    },
  };

  function formatLocalDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getOffsetDateStr(offsetDays) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + (offsetDays || 0));
    return formatLocalDate(d);
  }

  function getYesterdayStr(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d, 12, 0, 0);
    dt.setDate(dt.getDate() - 1);
    return formatLocalDate(dt);
  }

  function defaultC1State() {
    return {
      dayIndex: 1,
      meters: { cooperation: 50, knowledge: 50, planet: 50, power: 50 },
      lastPlayedDate: null,
      todayChoice: null,
      status: "active",
      extinctInfo: null,
    };
  }

  function defaultState() {
    return {
      lang: "en",
      activeTab: "survive",
      testDateOffsetDays: 0,
      streak: { count: 0, lastActiveDate: null },
      c1: defaultC1State(),
      c2: { byDate: {} },
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        lang: parsed.lang === "pt" ? "pt" : "en",
        activeTab: parsed.activeTab === "sort" ? "sort" : "survive",
        testDateOffsetDays: Number.isFinite(parsed.testDateOffsetDays)
          ? parsed.testDateOffsetDays
          : 0,
        streak: {
          count: parsed.streak?.count || 0,
          lastActiveDate: parsed.streak?.lastActiveDate || null,
        },
        c1: {
          ...defaultC1State(),
          ...(parsed.c1 || {}),
          meters: {
            ...defaultC1State().meters,
            ...(parsed.c1?.meters || {}),
          },
        },
        c2: {
          byDate: parsed.c2?.byDate || {},
        },
      };
    } catch (_e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function getTodayStr() {
    return getOffsetDateStr(state.testDateOffsetDays);
  }

  function recordDailyActivity(todayStr) {
    if (state.streak.lastActiveDate === todayStr) return;
    const yesterday = getYesterdayStr(todayStr);
    if (state.streak.lastActiveDate === yesterday) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastActiveDate = todayStr;
  }

  // Deterministic PRNG for Sort the Ages daily selection
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(arr, rng) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildDailyPuzzle(dateStr) {
    const rng = mulberry32(hashSeed(`tlb-sort-${dateStr}`));
    const eras = [];
    const itemsById = {};
    const allIds = [];

    for (const pool of DATA.sortTheAgesPools) {
      const picked = shuffleWithRng(pool.items, rng).slice(0, 4);
      const eraEntry = {
        id: pool.id,
        color: pool.color,
        emoji: pool.emoji,
        title: pool.title,
        itemIds: picked.map((it) => it.id),
      };
      eras.push(eraEntry);
      for (const item of picked) {
        itemsById[item.id] = {
          ...item,
          eraId: pool.id,
          color: pool.color,
          emoji: pool.emoji,
        };
        allIds.push(item.id);
      }
    }

    const initialOrder = shuffleWithRng(allIds, rng);
    return { eras, itemsById, initialOrder };
  }

  function ensureC2DayState(dateStr) {
    const puzzle = buildDailyPuzzle(dateStr);
    if (!state.c2.byDate[dateStr]) {
      state.c2.byDate[dateStr] = {
        boardOrder: puzzle.initialOrder.slice(),
        selectedIds: [],
        solvedEraIds: [],
        guesses: [],
        mistakesLeft: 4,
        finished: null,
      };
      saveState();
    }
    return { puzzle, board: state.c2.byDate[dateStr] };
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2000);
  }

  function copyToClipboard(text) {
    const t = I18N[state.lang];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(t.copied))
        .catch(() => fallbackCopy(text, t.copied));
    } else {
      fallbackCopy(text, t.copied);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_e) {
      showToast("Copy failed");
    }
    document.body.removeChild(ta);
  }

  // Concept 1 Logic
  function syncC1DayForDate(todayStr) {
    const c1 = state.c1;
    if (c1.status === "active" && c1.lastPlayedDate && c1.lastPlayedDate !== todayStr) {
      if (c1.dayIndex < 45) {
        c1.dayIndex += 1;
      }
      c1.todayChoice = null;
      saveState();
    }
  }

  function clampMeter(val) {
    return Math.max(0, Math.min(100, val));
  }

  function applyChoice(side) {
    const todayStr = getTodayStr();
    const c1 = state.c1;
    if (c1.status !== "active" || c1.lastPlayedDate === todayStr) return;

    const ch = DATA.chapters[c1.dayIndex - 1];
    if (!ch || !ch.hasDilemma) return;

    const effects = side === "left" ? ch.leftMeters : ch.rightMeters;
    let triggeredExtinct = null;

    for (const key of METER_KEYS) {
      const delta = effects[key] || 0;
      const nextVal = clampMeter(c1.meters[key] + delta);
      c1.meters[key] = nextVal;
      if (!triggeredExtinct && (nextVal <= 0 || nextVal >= 100)) {
        triggeredExtinct = {
          meter: key,
          extreme: nextVal <= 0 ? "low" : "high",
          day: c1.dayIndex,
        };
      }
    }

    c1.lastPlayedDate = todayStr;
    c1.todayChoice = side;
    recordDailyActivity(todayStr);

    if (triggeredExtinct) {
      c1.status = "extinct";
      c1.extinctInfo = triggeredExtinct;
    } else if (c1.dayIndex >= 45) {
      c1.status = "completed";
    }

    saveState();
    renderAll();
  }

  function buildC1ShareText() {
    const t = I18N[state.lang];
    const c1 = state.c1;
    const m = c1.meters;
    const streak = state.streak.count;
    const meterLines =
      state.lang === "pt"
        ? `🟨 Coop ${m.cooperation} | 🟦 Conh ${m.knowledge}\n🟩 Plan ${m.planet} | 🟥 Pode ${m.power}`
        : `🟨 Coop ${m.cooperation} | 🟦 Know ${m.knowledge}\n🟩 Plan ${m.planet} | 🟥 Powr ${m.power}`;

    if (c1.status === "extinct" && c1.extinctInfo) {
      return `${t.shareC1Title}\n${t.shareC1Extinct(c1.extinctInfo.day, streak)}\n${meterLines}`;
    }
    if (c1.status === "completed") {
      return `${t.shareC1Title}\n${t.shareC1Done(streak)}\n${meterLines}\n"The next."`;
    }
    return `${t.shareC1Title}\n${t.shareC1Day(c1.dayIndex, streak)}\n${meterLines}`;
  }

  function buildC2ShareText(dateStr, board, puzzle) {
    const t = I18N[state.lang];
    const solvedCount = board.solvedEraIds.length;
    const rows = board.guesses.map((g) => g.emojis.join("")).join("\n");
    return `${t.shareC2Title}\n${t.shareC2Meta(dateStr, solvedCount, state.streak.count)}\n${rows}`;
  }

  function previewMeterDots(effects) {
    for (const key of METER_KEYS) {
      const dot = document.getElementById(`dot-${key}`);
      dot.classList.remove("show-up", "show-down");
      if (effects && effects[key]) {
        dot.classList.add(effects[key] > 0 ? "show-up" : "show-down");
      }
    }
  }

  // Rendering
  function renderI18nChrome() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.getElementById("ui-brand-title").textContent = t.brandTitle;
    document.getElementById("ui-brand-subtitle").textContent = t.brandSubtitle;
    document.getElementById("ui-tab-survive").textContent = t.tabSurvive;
    document.getElementById("ui-tab-sort").textContent = t.tabSort;

    for (const key of METER_KEYS) {
      document.getElementById(`ui-meter-${key}`).textContent = t.meters[key];
    }

    document.getElementById("ui-swipe-cue").textContent = t.swipeCue;
    document.getElementById("ui-choice-left-label").textContent = t.choiceLeft;
    document.getElementById("ui-choice-right-label").textContent = t.choiceRight;
    document.getElementById("ui-c1-next-label").textContent = t.nextChapterIn;
    document.getElementById("ui-c1-share-btn").textContent = t.copyShare;
    document.getElementById("ui-extinct-badge").textContent = t.extinctBadge;
    document.getElementById("ui-c1-extinct-share-btn").textContent = t.copyShare;
    document.getElementById("ui-c1-new-run").textContent = t.startNewRun;

    document.getElementById("ui-c2-instruction").textContent = t.c2Instruction;
    document.getElementById("ui-mistakes-label").textContent = t.mistakesLeft;
    document.getElementById("ui-c2-shuffle").textContent = t.shuffle;
    document.getElementById("ui-c2-deselect").textContent = t.deselect;
    document.getElementById("ui-c2-submit").textContent = t.submit;
    document.getElementById("ui-c2-next-label").textContent = t.nextPuzzleIn;
    document.getElementById("ui-c2-share-btn").textContent = t.copyShare;

    document.getElementById("ui-test-summary").textContent = t.testSummary;
    document.getElementById("ui-test-note").textContent = t.testNote;
    document.getElementById("ui-test-c1-title").textContent = t.testC1Title;
    document.getElementById("test-unlock-day").textContent = t.testUnlockDay;
    document.getElementById("test-reset-c1").textContent = t.testResetC1;
    document.getElementById("ui-test-jump-label").textContent = t.testJumpLabel;
    document.getElementById("test-jump-btn").textContent = t.testGo;
    document.getElementById("ui-test-c2-title").textContent = t.testC2Title;
    document.getElementById("test-reset-c2").textContent = t.testResetC2;
    document.getElementById("test-next-date").textContent = t.testNextDate;
    document.getElementById("test-reset-date").textContent = t.testResetDate;

    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-pt").classList.toggle("active", state.lang === "pt");
  }

  function renderTabs() {
    const isSurvive = state.activeTab === "survive";
    document.getElementById("tab-survive").classList.toggle("active", isSurvive);
    document.getElementById("tab-survive").setAttribute("aria-selected", String(isSurvive));
    document.getElementById("tab-sort").classList.toggle("active", !isSurvive);
    document.getElementById("tab-sort").setAttribute("aria-selected", String(!isSurvive));

    document.getElementById("view-survive").classList.toggle("hidden", !isSurvive);
    document.getElementById("view-sort").classList.toggle("hidden", isSurvive);
  }

  function renderConcept1() {
    const t = I18N[state.lang];
    const todayStr = getTodayStr();
    syncC1DayForDate(todayStr);

    const c1 = state.c1;
    for (const key of METER_KEYS) {
      const val = c1.meters[key];
      document.getElementById(`val-${key}`).textContent = val;
      document.getElementById(`bar-${key}`).style.width = `${val}%`;
    }
    previewMeterDots(null);

    const playPanel = document.getElementById("c1-play-panel");
    const donePanel = document.getElementById("c1-done-panel");
    const extinctPanel = document.getElementById("c1-extinct-panel");

    playPanel.classList.add("hidden");
    donePanel.classList.add("hidden");
    extinctPanel.classList.add("hidden");

    if (c1.status === "extinct" && c1.extinctInfo) {
      extinctPanel.classList.remove("hidden");
      const meterName = t.meters[c1.extinctInfo.meter];
      document.getElementById("c1-extinct-title").textContent = t.extinctTitle;
      document.getElementById("c1-extinct-desc").textContent =
        c1.extinctInfo.extreme === "low"
          ? t.extinctLow(meterName, c1.extinctInfo.day)
          : t.extinctHigh(meterName, c1.extinctInfo.day);
      document.getElementById("c1-extinct-share-preview").textContent =
        buildC1ShareText();
      return;
    }

    const ch = DATA.chapters[c1.dayIndex - 1];

    if (c1.status === "completed" || c1.lastPlayedDate === todayStr) {
      donePanel.classList.remove("hidden");
      const badgeEl = document.getElementById("c1-done-badge");
      const titleEl = document.getElementById("c1-done-title");
      const subEl = document.getElementById("c1-done-subtitle");
      const quoteEl = document.getElementById("c1-done-quote");
      const finalEl = document.getElementById("c1-final-line");
      const countdownBox = document.getElementById("c1-countdown-box");

      quoteEl.classList.add("hidden");
      finalEl.classList.add("hidden");
      subEl.classList.remove("hidden");

      if (c1.status === "completed") {
        badgeEl.textContent = t.watchComplete;
        titleEl.textContent = ch.title;
        subEl.textContent = t.watchCompleteSub;
        finalEl.textContent = ch.finalLine || "The next.";
        finalEl.classList.remove("hidden");
        countdownBox.classList.add("hidden");
      } else {
        badgeEl.textContent = t.choiceRecorded;
        titleEl.textContent = ch.title;
        countdownBox.classList.remove("hidden");
        if (ch.suppressAfterText && ch.standaloneQuote) {
          subEl.classList.add("hidden");
          quoteEl.textContent = `"${ch.standaloneQuote}"`;
          quoteEl.classList.remove("hidden");
        } else {
          subEl.textContent = t.savedForDay(c1.dayIndex);
        }
      }

      document.getElementById("c1-share-preview").textContent = buildC1ShareText();
      return;
    }

    // Active play state
    playPanel.classList.remove("hidden");
    const card = document.getElementById("dilemma-card");
    card.style.transform = "";
    card.classList.remove("glow-left", "glow-right", "dragging");
    document.getElementById("swipe-hint-left").style.opacity = "0";
    document.getElementById("swipe-hint-right").style.opacity = "0";

    document.getElementById("c1-day-badge").textContent = t.dayBadge(c1.dayIndex);
    document.getElementById("c1-chapter-title").textContent = ch.title;
    document.getElementById("c1-chapter-era").textContent = ch.era;
    document.getElementById("c1-dilemma-prompt").textContent = ch.prompt;

    const quoteEl = document.getElementById("c1-standalone-quote");
    if (ch.standaloneQuote) {
      quoteEl.textContent = `"${ch.standaloneQuote}"`;
      quoteEl.classList.remove("hidden");
    } else {
      quoteEl.classList.add("hidden");
    }

    const leftBtn = document.getElementById("btn-choice-left");
    const rightBtn = document.getElementById("btn-choice-right");
    if (ch.hasDilemma) {
      document.getElementById("text-choice-left").textContent = ch.left;
      document.getElementById("text-choice-right").textContent = ch.right;
      leftBtn.disabled = false;
      rightBtn.disabled = false;
    } else {
      document.getElementById("text-choice-left").textContent = t.contentMissing;
      document.getElementById("text-choice-right").textContent = t.contentMissing;
      leftBtn.disabled = true;
      rightBtn.disabled = true;
    }
  }

  function renderConcept2() {
    const t = I18N[state.lang];
    const todayStr = getTodayStr();
    const { puzzle, board } = ensureC2DayState(todayStr);

    document.getElementById("c2-date-badge").textContent = todayStr;

    // Mistakes dots
    const dotsEl = document.getElementById("c2-mistakes-dots");
    dotsEl.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const dot = document.createElement("span");
      dot.className = "mistake-dot" + (i >= board.mistakesLeft ? " used" : "");
      dotsEl.appendChild(dot);
    }

    // Solved (or revealed on finish) eras stack
    const solvedStack = document.getElementById("c2-solved-stack");
    solvedStack.innerHTML = "";
    const erasToShow = board.solvedEraIds.slice();
    if (board.finished) {
      for (const era of puzzle.eras) {
        if (!erasToShow.includes(era.id)) {
          erasToShow.push(era.id);
        }
      }
    }

    for (const eraId of erasToShow) {
      const era = puzzle.eras.find((e) => e.id === eraId);
      if (!era) continue;
      const banner = document.createElement("div");
      banner.className = `era-banner era-${era.color}`;

      const h = document.createElement("h3");
      h.className = "era-banner-title";
      h.textContent = `${era.emoji} ${era.title[state.lang]}`;
      banner.appendChild(h);

      const ul = document.createElement("ul");
      ul.className = "era-banner-list";
      for (const id of era.itemIds) {
        const li = document.createElement("li");
        li.textContent = puzzle.itemsById[id].text;
        ul.appendChild(li);
      }
      banner.appendChild(ul);
      solvedStack.appendChild(banner);
    }

    const factGrid = document.getElementById("c2-fact-grid");
    const controls = document.getElementById("c2-controls");
    const donePanel = document.getElementById("c2-done-panel");

    if (board.finished) {
      factGrid.classList.add("hidden");
      controls.classList.add("hidden");
      donePanel.classList.remove("hidden");

      const badge = document.getElementById("c2-done-badge");
      const title = document.getElementById("c2-done-title");
      if (board.finished === "won") {
        badge.textContent = t.c2WonBadge;
        badge.classList.remove("extinct-badge");
        title.textContent = t.c2WonTitle;
      } else {
        badge.textContent = t.c2LostBadge;
        badge.classList.add("extinct-badge");
        title.textContent = t.c2LostTitle;
      }

      document.getElementById("c2-share-preview").textContent = buildC2ShareText(
        todayStr,
        board,
        puzzle
      );
      return;
    }

    factGrid.classList.remove("hidden");
    controls.classList.remove("hidden");
    donePanel.classList.add("hidden");

    const solvedItemIds = new Set();
    for (const eraId of board.solvedEraIds) {
      const era = puzzle.eras.find((e) => e.id === eraId);
      if (era) era.itemIds.forEach((id) => solvedItemIds.add(id));
    }

    factGrid.innerHTML = "";
    for (const itemId of board.boardOrder) {
      if (solvedItemIds.has(itemId)) continue;
      const item = puzzle.itemsById[itemId];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "fact-card" + (board.selectedIds.includes(itemId) ? " selected" : "");
      btn.textContent = item.text;
      btn.addEventListener("click", () => toggleSelectItem(itemId));
      factGrid.appendChild(btn);
    }

    document.getElementById("btn-c2-deselect").disabled =
      board.selectedIds.length === 0;
    document.getElementById("btn-c2-submit").disabled =
      board.selectedIds.length !== 4;
  }

  function toggleSelectItem(itemId) {
    const todayStr = getTodayStr();
    const { board } = ensureC2DayState(todayStr);
    if (board.finished) return;

    const idx = board.selectedIds.indexOf(itemId);
    if (idx >= 0) {
      board.selectedIds.splice(idx, 1);
    } else {
      if (board.selectedIds.length >= 4) return;
      board.selectedIds.push(itemId);
    }
    saveState();
    renderConcept2();
  }

  function shuffleC2Board() {
    const todayStr = getTodayStr();
    const { board } = ensureC2DayState(todayStr);
    if (board.finished) return;
    for (let i = board.boardOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = board.boardOrder[i];
      board.boardOrder[i] = board.boardOrder[j];
      board.boardOrder[j] = tmp;
    }
    saveState();
    renderConcept2();
  }

  function deselectC2Board() {
    const todayStr = getTodayStr();
    const { board } = ensureC2DayState(todayStr);
    board.selectedIds = [];
    saveState();
    renderConcept2();
  }

  function submitC2Guess() {
    const t = I18N[state.lang];
    const todayStr = getTodayStr();
    const { puzzle, board } = ensureC2DayState(todayStr);
    if (board.finished || board.selectedIds.length !== 4) return;

    const sortedKey = board.selectedIds.slice().sort().join("|");
    if (board.guesses.some((g) => g.sortedKey === sortedKey)) {
      showToast(t.alreadyGuessed);
      return;
    }

    const emojis = board.selectedIds.map((id) => puzzle.itemsById[id].emoji);
    const counts = {};
    for (const id of board.selectedIds) {
      const eraId = puzzle.itemsById[id].eraId;
      counts[eraId] = (counts[eraId] || 0) + 1;
    }

    let bestEraId = null;
    let bestCount = 0;
    for (const [eraId, cnt] of Object.entries(counts)) {
      if (cnt > bestCount) {
        bestCount = cnt;
        bestEraId = eraId;
      }
    }

    board.guesses.push({ sortedKey, emojis });

    if (bestCount === 4 && bestEraId) {
      board.solvedEraIds.push(bestEraId);
      board.selectedIds = [];
      if (board.solvedEraIds.length === 4) {
        board.finished = "won";
        recordDailyActivity(todayStr);
      }
      saveState();
      renderAll();
      return;
    }

    board.mistakesLeft = Math.max(0, board.mistakesLeft - 1);
    const grid = document.getElementById("c2-fact-grid");
    grid.classList.remove("shake");
    void grid.offsetWidth;
    grid.classList.add("shake");

    if (board.mistakesLeft === 0) {
      board.finished = "lost";
      board.selectedIds = [];
      recordDailyActivity(todayStr);
    } else if (bestCount === 3) {
      showToast(t.oneAway);
    } else {
      showToast(t.notQuite);
    }

    saveState();
    renderAll();
  }

  // Countdown to local midnight
  function updateCountdowns() {
    const now = new Date();
    const tomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      0,
      0
    );
    const diffSec = Math.max(0, Math.floor((tomorrow - now) / 1000));
    const hh = String(Math.floor(diffSec / 3600)).padStart(2, "0");
    const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
    const ss = String(diffSec % 60).padStart(2, "0");
    const formatted = `${hh}:${mm}:${ss}`;
    document.getElementById("c1-countdown").textContent = formatted;
    document.getElementById("c2-countdown").textContent = formatted;
  }

  function renderAll() {
    document.getElementById("streak-count").textContent = String(
      state.streak.count
    );
    renderI18nChrome();
    renderTabs();
    renderConcept1();
    renderConcept2();
    updateCountdowns();
  }

  // Swipe / Pointer Interaction for Concept 1 card
  function initSwipeCard() {
    const card = document.getElementById("dilemma-card");
    const hintLeft = document.getElementById("swipe-hint-left");
    const hintRight = document.getElementById("swipe-hint-right");

    let startX = 0;
    let currentX = 0;
    let dragging = false;

    function resetDragVisual() {
      card.classList.remove("dragging", "glow-left", "glow-right");
      card.style.transform = "";
      hintLeft.style.opacity = "0";
      hintRight.style.opacity = "0";
      previewMeterDots(null);
    }

    card.addEventListener("pointerdown", (e) => {
      if (state.c1.status !== "active" || state.c1.lastPlayedDate === getTodayStr()) {
        return;
      }
      dragging = true;
      startX = e.clientX;
      currentX = 0;
      card.classList.add("dragging");
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      currentX = e.clientX - startX;
      const rot = Math.max(-14, Math.min(14, currentX / 14));
      card.style.transform = `translateX(${currentX}px) rotate(${rot}deg)`;

      const ch = DATA.chapters[state.c1.dayIndex - 1];
      if (currentX < -24) {
        card.classList.add("glow-left");
        card.classList.remove("glow-right");
        hintLeft.style.opacity = String(Math.min(1, Math.abs(currentX) / 80));
        hintRight.style.opacity = "0";
        if (ch && ch.hasDilemma) previewMeterDots(ch.leftMeters);
      } else if (currentX > 24) {
        card.classList.add("glow-right");
        card.classList.remove("glow-left");
        hintRight.style.opacity = String(Math.min(1, currentX / 80));
        hintLeft.style.opacity = "0";
        if (ch && ch.hasDilemma) previewMeterDots(ch.rightMeters);
      } else {
        card.classList.remove("glow-left", "glow-right");
        hintLeft.style.opacity = "0";
        hintRight.style.opacity = "0";
        previewMeterDots(null);
      }
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      const threshold = 78;
      if (currentX <= -threshold) {
        resetDragVisual();
        applyChoice("left");
      } else if (currentX >= threshold) {
        resetDragVisual();
        applyChoice("right");
      } else {
        resetDragVisual();
      }
    }

    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
  }

  function populateJumpSelect() {
    const sel = document.getElementById("test-jump-select");
    sel.innerHTML = "";
    for (const ch of DATA.chapters) {
      const opt = document.createElement("option");
      opt.value = String(ch.chapter);
      opt.textContent = `${ch.chapter}. ${ch.title}`;
      sel.appendChild(opt);
    }
  }

  function bindEvents() {
    // Language toggle
    document.getElementById("lang-en").addEventListener("click", () => {
      state.lang = "en";
      saveState();
      renderAll();
    });
    document.getElementById("lang-pt").addEventListener("click", () => {
      state.lang = "pt";
      saveState();
      renderAll();
    });

    // Tabs
    document.getElementById("tab-survive").addEventListener("click", () => {
      state.activeTab = "survive";
      saveState();
      renderTabs();
    });
    document.getElementById("tab-sort").addEventListener("click", () => {
      state.activeTab = "sort";
      saveState();
      renderTabs();
    });

    // Concept 1 buttons + hover meter preview
    const leftBtn = document.getElementById("btn-choice-left");
    const rightBtn = document.getElementById("btn-choice-right");

    leftBtn.addEventListener("click", () => applyChoice("left"));
    rightBtn.addEventListener("click", () => applyChoice("right"));

    leftBtn.addEventListener("mouseenter", () => {
      const ch = DATA.chapters[state.c1.dayIndex - 1];
      if (ch && ch.hasDilemma) previewMeterDots(ch.leftMeters);
    });
    rightBtn.addEventListener("mouseenter", () => {
      const ch = DATA.chapters[state.c1.dayIndex - 1];
      if (ch && ch.hasDilemma) previewMeterDots(ch.rightMeters);
    });
    leftBtn.addEventListener("mouseleave", () => previewMeterDots(null));
    rightBtn.addEventListener("mouseleave", () => previewMeterDots(null));

    // Keyboard support for Concept 1
    document.addEventListener("keydown", (e) => {
      if (state.activeTab !== "survive") return;
      if (
        document.activeElement &&
        ["SELECT", "INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (state.c1.status !== "active" || state.c1.lastPlayedDate === getTodayStr()) {
        return;
      }
      if (e.key === "ArrowLeft") applyChoice("left");
      if (e.key === "ArrowRight") applyChoice("right");
    });

    // Concept 1 share & reset
    document.getElementById("btn-c1-share").addEventListener("click", () => {
      copyToClipboard(buildC1ShareText());
    });
    document
      .getElementById("btn-c1-extinct-share")
      .addEventListener("click", () => {
        copyToClipboard(buildC1ShareText());
      });
    document.getElementById("btn-c1-new-run").addEventListener("click", () => {
      state.c1 = defaultC1State();
      saveState();
      renderAll();
    });

    // Concept 2 controls & share
    document
      .getElementById("btn-c2-shuffle")
      .addEventListener("click", shuffleC2Board);
    document
      .getElementById("btn-c2-deselect")
      .addEventListener("click", deselectC2Board);
    document
      .getElementById("btn-c2-submit")
      .addEventListener("click", submitC2Guess);
    document.getElementById("btn-c2-share").addEventListener("click", () => {
      const todayStr = getTodayStr();
      const { puzzle, board } = ensureC2DayState(todayStr);
      copyToClipboard(buildC2ShareText(todayStr, board, puzzle));
    });

    // Local Test Tools
    document.getElementById("test-unlock-day").addEventListener("click", () => {
      if (state.c1.status === "active" && state.c1.lastPlayedDate === getTodayStr()) {
        if (state.c1.dayIndex < 45) {
          state.c1.dayIndex += 1;
        }
        state.c1.lastPlayedDate = null;
        state.c1.todayChoice = null;
        saveState();
        renderAll();
      }
    });

    document.getElementById("test-reset-c1").addEventListener("click", () => {
      state.c1 = defaultC1State();
      saveState();
      renderAll();
    });

    document.getElementById("test-jump-btn").addEventListener("click", () => {
      const target = Number(document.getElementById("test-jump-select").value);
      if (target >= 1 && target <= 45) {
        if (state.c1.status === "extinct") {
          for (const k of METER_KEYS) {
            if (state.c1.meters[k] <= 0 || state.c1.meters[k] >= 100) {
              state.c1.meters[k] = 50;
            }
          }
        }
        state.c1.dayIndex = target;
        state.c1.status = "active";
        state.c1.lastPlayedDate = null;
        state.c1.todayChoice = null;
        state.c1.extinctInfo = null;
        saveState();
        renderAll();
      }
    });

    document.getElementById("test-reset-c2").addEventListener("click", () => {
      const todayStr = getTodayStr();
      delete state.c2.byDate[todayStr];
      saveState();
      renderAll();
    });

    document.getElementById("test-next-date").addEventListener("click", () => {
      state.testDateOffsetDays += 1;
      saveState();
      renderAll();
    });

    document.getElementById("test-reset-date").addEventListener("click", () => {
      state.testDateOffsetDays = 0;
      saveState();
      renderAll();
    });
  }

  function init() {
    populateJumpSelect();
    initSwipeCard();
    bindEvents();
    renderAll();
    setInterval(updateCountdowns, 1000);
  }

  init();
})();
