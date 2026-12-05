/* app.js — lógica de vistas y orquestación de la app */
(function () {
  "use strict";

  var ROWS = window.KanaData.ROWS;
  var GLYPHS = window.KanaData.GLYPHS;
  var SCRIPT_LABEL = window.KanaData.SCRIPT_LABEL;
  var ALL_CHARS = window.KanaData.ALL_CHARS;
  var WORDS = window.KanaWords;
  var Audio = window.KanaAudio;
  var St = window.KanaState;

  /* ---------- i18n ---------- */
  var STR = {
    es: {
      appTitle: "Kana Dojo", navPractice: "Practicar", navProgress: "Progreso",
      groupBasico: "Básico", groupSonoro: "Dakuten / Handakuten", groupCombinado: "Combinaciones (yōon)",
      quickAll: "Todo", quickNone: "Ninguno", modeTitle: "Modo de práctica",
      modeChoice: "Opción múltiple", modeType: "Escribir romanji", modeWords: "Palabras", modeDraw: "Dibujar",
      subWordWrite: "Escribir", subWordOrder: "Ordenar fichas",
      subDrawChars: "Caracteres", subDrawWords: "Palabras",
      subDrawTrace: "Con guía", subDrawMemory: "De memoria",
      selCount0: "Selecciona al menos una fila para empezar",
      selCount: "{n} caracteres seleccionados", start: "Empezar a practicar",
      selCountWords: "{n} palabras disponibles", wordsTooFew: "Selecciona más columnas para desbloquear palabras (tienes {n})",
      wordTypedPlaceholder: "Escribe en kana…", hintShow: "Mostrar pista", meaningPromptLabel: "¿Cómo se escribe…?",
      drawPromptLabel: "Dibuja:", drawClear: "Limpiar", drawReveal: "Revelar", markGood: "Me salió bien", markBad: "Me salió mal",
      wordMasteryTitle: "Palabras practicadas",
      audio: "Escuchar", check: "Comprobar", next: "Siguiente", finish: "Ver resultados",
      questionOf: "Pregunta {a} de {b}", correct: "¡Correcto!", wasText: "Era: ",
      typedPlaceholder: "Escribe el romanji…",
      resultsLabel: "Aciertos", weakTitle: "Para reforzar", again: "Practicar de nuevo", back: "Elegir otra selección",
      statMastered: "Dominado", statLearning: "En progreso", statTotal: "Total",
      legendNone: "Sin empezar", legendLearning: "En progreso", legendMastered: "Dominado",
      soonTitle: "Próximamente", soonBody: "Ejercicios de escritura y lectura en japonés (frases, traducciones).",
      reset: "Reiniciar progreso", resetConfirm: "¿Seguro? Toca de nuevo para borrar",
      streakN: "{n} días de racha", streakZero: "Empieza tu racha hoy", goalHint: "Toca el círculo para cambiar tu meta",
      goalToast: "Meta diaria: {n} al día", sheetExample: "Ejemplo", sheetClose: "Cerrar",
      soundOn: "Sonido activado", soundOff: "Sonido silenciado", offlineNote: "Sin conexión: algunos recursos pueden no cargar la primera vez.",
      installTitle: "Instalar en tu teléfono", installBody: "Agrega Kana Dojo a tu pantalla de inicio para abrirla como una app, incluso sin internet.",
      installBtn: "Instalar app", installDismiss: "Ahora no"
    },
    en: {
      appTitle: "Kana Dojo", navPractice: "Practice", navProgress: "Progress",
      groupBasico: "Basic", groupSonoro: "Dakuten / Handakuten", groupCombinado: "Combinations (yōon)",
      quickAll: "All", quickNone: "None", modeTitle: "Practice mode",
      modeChoice: "Multiple choice", modeType: "Type romaji", modeWords: "Words", modeDraw: "Draw",
      subWordWrite: "Type it", subWordOrder: "Order tiles",
      subDrawChars: "Characters", subDrawWords: "Words",
      subDrawTrace: "Traced guide", subDrawMemory: "From memory",
      selCount0: "Select at least one row to start",
      selCount: "{n} characters selected", start: "Start practicing",
      selCountWords: "{n} words available", wordsTooFew: "Select more rows to unlock words (you have {n})",
      wordTypedPlaceholder: "Type in kana…", hintShow: "Show hint", meaningPromptLabel: "How do you write…?",
      drawPromptLabel: "Draw:", drawClear: "Clear", drawReveal: "Reveal", markGood: "I got it right", markBad: "I got it wrong",
      wordMasteryTitle: "Practiced words",
      audio: "Listen", check: "Check", next: "Next", finish: "See results",
      questionOf: "Question {a} of {b}", correct: "Correct!", wasText: "It was: ",
      typedPlaceholder: "Type the romaji…",
      resultsLabel: "Correct", weakTitle: "To review", again: "Practice again", back: "Choose another selection",
      statMastered: "Mastered", statLearning: "Learning", statTotal: "Total",
      legendNone: "Not started", legendLearning: "Learning", legendMastered: "Mastered",
      soonTitle: "Coming soon", soonBody: "Japanese writing and reading exercises (sentences, translations).",
      reset: "Reset progress", resetConfirm: "Sure? Tap again to erase",
      streakN: "{n}-day streak", streakZero: "Start your streak today", goalHint: "Tap the ring to change your goal",
      goalToast: "Daily goal: {n} a day", sheetExample: "Example", sheetClose: "Close",
      soundOn: "Sound on", soundOff: "Sound muted", offlineNote: "Offline: some assets may not load the first time.",
      installTitle: "Install on your phone", installBody: "Add Kana Dojo to your home screen to open it like an app, even without internet.",
      installBtn: "Install app", installDismiss: "Not now"
    }
  };
  function t(key, vars) {
    var s = STR[state.lang][key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  /* ---------- state ---------- */
  var state = {
    lang: St.prefs.lang,
    mode: St.prefs.mode,
    selection: new Set(St.prefs.selection),
    wordSub: St.prefs.wordSub || "write",
    drawTarget: St.prefs.drawTarget || "chars",
    drawGuide: St.prefs.drawGuide || "trace",
    session: null,
    resetArmed: false,
    hintShown: false
  };
  Audio.setEnabled(St.prefs.sound !== false);
  var MIN_WORDS = 4;

  function el(id) { return document.getElementById(id); }

  /* ---------- word bank (derivado de words.js) ---------- */
  var ALL_WORD_ENTRIES = (function () {
    var seen = {}; var out = [];
    Object.keys(WORDS).forEach(function (k) {
      var info = WORDS[k];
      if (!info || info.rare || info.note) return;
      var script = k.split("|")[0];
      var dedupeKey = script + "|" + info.word;
      if (seen[dedupeKey]) return;
      seen[dedupeKey] = true;
      out.push({
        script: script, word: info.word, romaji: info.romaji, es: info.es, en: info.en,
        chars: Array.from(info.word), key: dedupeKey, display: info.word
      });
    });
    return out;
  })();

  function unlockedCharSet(script) {
    var set = new Set();
    state.selection.forEach(function (sel) {
      var parts = sel.split(":");
      if (parts[0] === script) GLYPHS[script][parts[1]].forEach(function (k) { set.add(k); });
    });
    return set;
  }

  function buildWordPool() {
    var hiraSet = unlockedCharSet("hira"), kataSet = unlockedCharSet("kata");
    return ALL_WORD_ENTRIES.filter(function (w) {
      var set = w.script === "hira" ? hiraSet : kataSet;
      return w.chars.length > 0 && w.chars.every(function (c) { return set.has(c); });
    });
  }

  /* ---------- static text ---------- */
  function applyStaticText() {
    el("appTitleText").textContent = t("appTitle");
    el("langToggle").textContent = state.lang.toUpperCase();
    el("soundToggle").setAttribute("aria-pressed", String(Audio.isEnabled()));
    el("soundToggle").setAttribute("aria-label", Audio.isEnabled() ? t("soundOn") : t("soundOff"));
    el("soundToggle").textContent = Audio.isEnabled() ? "🔊" : "🔇";
    el("navPractice").textContent = t("navPractice");
    el("navProgress").textContent = t("navProgress");
    el("modeTitle").textContent = t("modeTitle");
    el("audioLabelText").textContent = t("audio");
    el("resultsLabel").textContent = t("resultsLabel");
    el("weakTitle").textContent = t("weakTitle");
    el("againBtn").textContent = t("again");
    el("backBtn").textContent = t("back");
    el("statMasteredLabel").textContent = t("statMastered");
    el("statLearningLabel").textContent = t("statLearning");
    el("statTotalLabel").textContent = t("statTotal");
    el("legendNone").textContent = t("legendNone");
    el("legendLearning").textContent = t("legendLearning");
    el("legendMastered").textContent = t("legendMastered");
    el("soonTitle").textContent = t("soonTitle");
    el("soonBody").textContent = t("soonBody");
    el("resetBtn").textContent = state.resetArmed ? t("resetConfirm") : t("reset");
    el("sheetClose").textContent = t("sheetClose");
    renderStreak();
  }

  /* ---------- streak / goal ---------- */
  var RING_R = 19, RING_C = 2 * Math.PI * RING_R;
  function renderStreak() {
    var streak = St.computeStreak();
    var today = St.todayCount();
    var goal = St.getGoal();
    el("streakCount").textContent = streak > 0 ? t("streakN", { n: streak }) : t("streakZero");
    el("streakFlame").classList.toggle("lit", streak > 0);
    var pct = Math.min(1, today / goal);
    var fill = el("goalRingFill");
    fill.setAttribute("stroke-dasharray", RING_C.toFixed(1));
    fill.setAttribute("stroke-dashoffset", (RING_C * (1 - pct)).toFixed(1));
    fill.classList.toggle("met", today >= goal);
    el("goalRingLabel").textContent = today + "/" + goal;
  }

  /* ---------- setup view ---------- */
  function groupLabel(g) { return g === "basico" ? t("groupBasico") : g === "sonoro" ? t("groupSonoro") : t("groupCombinado"); }

  function renderSetup() {
    var wrap = el("setupScripts");
    wrap.innerHTML = "";
    ["hira", "kata"].forEach(function (script) {
      var block = document.createElement("div");
      block.className = "script-block";
      var head = document.createElement("div");
      head.className = "script-head";
      head.innerHTML = "<h3>" + SCRIPT_LABEL[script] + "</h3>";
      block.appendChild(head);

      ["basico", "sonoro", "combinado"].forEach(function (group) {
        var rows = ROWS.filter(function (r) { return r.group === group; });
        var gBlock = document.createElement("div");
        gBlock.className = "group-block";
        var gHead = document.createElement("div");
        gHead.className = "group-head";
        gHead.innerHTML = "<span>" + groupLabel(group) + "</span>";
        var quick = document.createElement("div");
        quick.className = "group-quick";
        var allBtn = document.createElement("button"); allBtn.type = "button"; allBtn.textContent = t("quickAll");
        var noneBtn = document.createElement("button"); noneBtn.type = "button"; noneBtn.textContent = t("quickNone");
        allBtn.addEventListener("click", function () { rows.forEach(function (r) { state.selection.add(script + ":" + r.id); }); afterSelectionChange(); });
        noneBtn.addEventListener("click", function () { rows.forEach(function (r) { state.selection.delete(script + ":" + r.id); }); afterSelectionChange(); });
        quick.appendChild(allBtn); quick.appendChild(noneBtn);
        gHead.appendChild(quick);
        gBlock.appendChild(gHead);

        var grid = document.createElement("div");
        grid.className = "chip-grid";
        rows.forEach(function (row) {
          var chip = document.createElement("button");
          chip.type = "button";
          var selKey = script + ":" + row.id;
          chip.className = "chip" + (state.selection.has(selKey) ? " selected" : "");
          chip.textContent = row.label;
          chip.addEventListener("click", function () {
            Audio.playTap();
            if (state.selection.has(selKey)) state.selection.delete(selKey); else state.selection.add(selKey);
            afterSelectionChange();
          });
          grid.appendChild(chip);
        });
        gBlock.appendChild(grid);
        block.appendChild(gBlock);
      });
      wrap.appendChild(block);
    });

    var modeRow = el("modeRow");
    modeRow.innerHTML = "";
    [["choice", t("modeChoice")], ["type", t("modeType")], ["words", t("modeWords")], ["draw", t("modeDraw")]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mode-opt" + (state.mode === pair[0] ? " selected" : "");
      b.textContent = pair[1];
      b.addEventListener("click", function () { state.mode = pair[0]; St.prefs.mode = pair[0]; St.savePrefs(); renderSetup(); });
      modeRow.appendChild(b);
    });

    renderModeExtra();
    updateSelectionCount();
  }

  function subtoggleBlock(labelKey, pairs, getter, setter) {
    var block = document.createElement("div");
    block.className = "subtoggle-block";
    var row = document.createElement("div");
    row.className = "subtoggle-row";
    pairs.forEach(function (pair) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "subtoggle-chip" + (getter() === pair[0] ? " selected" : "");
      chip.textContent = pair[1];
      chip.addEventListener("click", function () { setter(pair[0]); renderSetup(); });
      row.appendChild(chip);
    });
    block.appendChild(row);
    return block;
  }

  function renderModeExtra() {
    var wrap = el("modeExtra");
    wrap.innerHTML = "";
    if (state.mode === "words") {
      wrap.appendChild(subtoggleBlock(null,
        [["write", t("subWordWrite")], ["order", t("subWordOrder")]],
        function () { return state.wordSub; },
        function (v) { state.wordSub = v; St.prefs.wordSub = v; St.savePrefs(); }));
    } else if (state.mode === "draw") {
      wrap.appendChild(subtoggleBlock(null,
        [["chars", t("subDrawChars")], ["words", t("subDrawWords")]],
        function () { return state.drawTarget; },
        function (v) { state.drawTarget = v; St.prefs.drawTarget = v; St.savePrefs(); }));
      wrap.appendChild(subtoggleBlock(null,
        [["trace", t("subDrawTrace")], ["memory", t("subDrawMemory")]],
        function () { return state.drawGuide; },
        function (v) { state.drawGuide = v; St.prefs.drawGuide = v; St.savePrefs(); }));
    }
  }

  function usesWordPool() {
    return state.mode === "words" || (state.mode === "draw" && state.drawTarget === "words");
  }

  function updateSelectionCount() {
    var countEl = el("selectionCount");
    var startBtn = el("startBtn");
    if (usesWordPool()) {
      var n = buildWordPool().length;
      countEl.textContent = n >= MIN_WORDS ? t("selCountWords", { n: n }) : t("wordsTooFew", { n: n });
      startBtn.disabled = n < MIN_WORDS;
    } else {
      var count = 0;
      state.selection.forEach(function (sel) {
        var parts = sel.split(":"); var row = ROWS.filter(function (r) { return r.id === parts[1]; })[0];
        if (row) count += row.romaji.length;
      });
      countEl.textContent = count > 0 ? t("selCount", { n: count }) : t("selCount0");
      startBtn.disabled = count === 0;
    }
    startBtn.textContent = t("start");
  }
  function afterSelectionChange() { St.prefs.selection = Array.from(state.selection); St.savePrefs(); renderSetup(); }

  /* ---------- pool + session ---------- */
  function buildPool() {
    var pool = [];
    state.selection.forEach(function (sel) {
      var parts = sel.split(":"); var script = parts[0]; var rowId = parts[1];
      var row = ROWS.filter(function (r) { return r.id === rowId; })[0];
      if (!row) return;
      GLYPHS[script][rowId].forEach(function (kana, i) {
        pool.push({ script: script, rowId: rowId, kana: kana, romaji: row.romaji[i], key: script + "|" + kana, display: kana });
      });
    });
    return pool;
  }

  function weightedSample(pool, n) {
    var withKeys = pool.map(function (item) {
      var s = St.getStat(item.key);
      var attempts = s.correct + s.wrong;
      var weight = attempts === 0 ? 1.6 : (1 - St.accuracy(s)) + 0.15;
      var u = Math.random();
      return { item: item, rank: Math.pow(u, 1 / weight) };
    });
    withKeys.sort(function (a, b) { return b.rank - a.rank; });
    return withKeys.slice(0, n).map(function (w) { return w.item; });
  }

  function startSession() {
    var pool = usesWordPool() ? buildWordPool() : buildPool();
    var n = Math.min(pool.length, 20);
    state.session = { questions: weightedSample(pool, n), index: 0, score: 0, wrongItems: [], answered: false };
    showView("practice");
    renderQuestion();
  }
  function currentQuestion() { return state.session.questions[state.session.index]; }

  function buildDistractors(correctItem, count) {
    var scriptChars = ALL_CHARS.filter(function (c) { return c.script === correctItem.script && c.romaji !== correctItem.romaji; });
    var seen = {}; var options = [];
    scriptChars.sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < scriptChars.length && options.length < count; i++) {
      var c = scriptChars[i];
      if (!seen[c.romaji]) { seen[c.romaji] = true; options.push(c.romaji); }
    }
    return options;
  }

  function renderQuestion() {
    var s = state.session;
    var q = currentQuestion();
    el("progressLabel").textContent = t("questionOf", { a: s.index + 1, b: s.questions.length });
    el("progressFill").style.width = Math.round((s.index / s.questions.length) * 100) + "%";
    el("feedback").className = "feedback";
    el("nextWrap").style.display = "none";
    s.answered = false;
    state.hintShown = false;

    var isCharPrompt = state.mode === "choice" || state.mode === "type";
    el("kanaCard").hidden = !isCharPrompt;
    if (isCharPrompt) {
      el("kanaGlyph").textContent = q.kana;
      el("kanaGlyph").style.animation = "none"; void el("kanaGlyph").offsetWidth; el("kanaGlyph").style.animation = "";
    }

    var prompt = el("promptArea");
    prompt.innerHTML = "";
    var area = el("answerArea");
    area.innerHTML = "";

    if (state.mode === "choice") {
      var distractors = buildDistractors(q, 3);
      var options = distractors.concat([q.romaji]);
      options.sort(function () { return Math.random() - 0.5; });
      var grid = document.createElement("div");
      grid.className = "choice-grid";
      options.forEach(function (opt) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "choice-btn"; b.textContent = opt;
        b.addEventListener("click", function () { submitChoice(opt, b, grid); });
        grid.appendChild(b);
      });
      area.appendChild(grid);
    } else if (state.mode === "type") {
      var row = document.createElement("div");
      row.className = "type-row";
      var input = document.createElement("input");
      input.type = "text"; input.className = "type-input"; input.id = "typeInput";
      input.placeholder = t("typedPlaceholder"); input.autocomplete = "off"; input.autocapitalize = "off";
      input.spellcheck = false;
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-primary"; btn.style.width = "auto"; btn.textContent = t("check");
      function submit() { submitTyped(input.value, input, btn); }
      btn.addEventListener("click", submit);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
      row.appendChild(input); row.appendChild(btn);
      area.appendChild(row);
      setTimeout(function () { input.focus(); }, 50);
    } else if (state.mode === "words") {
      renderMeaningPrompt(prompt, q);
      if (state.wordSub === "order") renderOrderAnswer(area, q);
      else renderWordTypeAnswer(area, q);
    } else if (state.mode === "draw") {
      renderDrawPrompt(prompt, q);
      renderDrawAnswer(area, q);
    }
  }

  function renderMeaningPrompt(prompt, q) {
    var card = document.createElement("div");
    card.className = "meaning-card";
    var meaning = document.createElement("div");
    meaning.className = "meaning-text";
    meaning.textContent = state.lang === "es" ? q.es : q.en;
    card.appendChild(meaning);
    var hintBtn = document.createElement("button");
    hintBtn.type = "button"; hintBtn.className = "hint-btn"; hintBtn.textContent = t("hintShow");
    var hintReveal = document.createElement("div");
    hintReveal.className = "hint-reveal";
    hintReveal.textContent = state.hintShown ? q.romaji : "";
    hintBtn.addEventListener("click", function () { state.hintShown = true; hintReveal.textContent = q.romaji; });
    card.appendChild(hintBtn);
    card.appendChild(hintReveal);
    prompt.appendChild(card);
  }

  function renderWordTypeAnswer(area, q) {
    var row = document.createElement("div");
    row.className = "type-row";
    var input = document.createElement("input");
    input.type = "text"; input.className = "type-input"; input.id = "typeInput";
    input.placeholder = t("wordTypedPlaceholder"); input.autocomplete = "off"; input.autocapitalize = "off";
    input.spellcheck = false;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn btn-primary"; btn.style.width = "auto"; btn.textContent = t("check");
    function submit() { submitWordTyped(input.value, input, btn); }
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
    row.appendChild(input); row.appendChild(btn);
    area.appendChild(row);
    setTimeout(function () { input.focus(); }, 50);
  }

  function renderOrderAnswer(area, q) {
    var assembly = document.createElement("div");
    assembly.className = "assembly-row";
    var bank = document.createElement("div");
    bank.className = "tile-bank";
    area.appendChild(assembly); area.appendChild(bank);

    var chars = q.chars.slice();
    var shuffled = chars.map(function (c, i) { return { ch: c, idx: i }; }).sort(function () { return Math.random() - 0.5; });
    var placed = [];

    function renderTiles() {
      assembly.innerHTML = ""; bank.innerHTML = "";
      chars.forEach(function (_, slot) {
        var t2 = document.createElement("button");
        t2.type = "button"; t2.className = "tile" + (placed[slot] !== null ? " placed" : " ghost");
        t2.textContent = placed[slot] !== null ? shuffled[placed[slot]].ch : "";
        if (placed[slot] !== null) {
          t2.addEventListener("click", function () {
            if (state.session.answered) return;
            placed[slot] = null;
            renderTiles();
          });
        }
        assembly.appendChild(t2);
      });
      shuffled.forEach(function (item, tileIdx) {
        var used = placed.indexOf(tileIdx) !== -1;
        var b = document.createElement("button");
        b.type = "button"; b.className = "tile" + (used ? " ghost" : "");
        b.textContent = item.ch;
        b.disabled = used;
        b.addEventListener("click", function () {
          if (state.session.answered) return;
          var firstEmpty = placed.indexOf(null);
          if (firstEmpty === -1) return;
          placed[firstEmpty] = tileIdx;
          renderTiles();
          if (placed.every(function (p) { return p !== null; })) {
            evaluateOrder();
          }
        });
        bank.appendChild(b);
      });
    }

    function evaluateOrder() {
      var built = placed.map(function (tileIdx) { return shuffled[tileIdx].ch; }).join("");
      var isCorrect = built === q.word;
      assembly.classList.add(isCorrect ? "correct" : "incorrect");
      finishAnswer(q, isCorrect);
    }

    placed = chars.map(function () { return null; });
    renderTiles();
  }

  /* ---------- dibujar ---------- */
  function renderDrawPrompt(prompt, q) {
    var card = document.createElement("div");
    card.className = "meaning-card";
    var label = document.createElement("div");
    label.className = "hint-reveal"; label.style.marginBottom = "2px";
    label.textContent = t("drawPromptLabel");
    var romaji = document.createElement("div");
    romaji.className = "meaning-text";
    romaji.textContent = q.romaji;
    card.appendChild(label); card.appendChild(romaji);
    prompt.appendChild(card);
  }

  function renderDrawAnswer(area, q) {
    var card = document.createElement("div");
    card.className = "canvas-card";
    var wrap = document.createElement("div");
    wrap.className = "canvas-wrap";
    var guide = document.createElement("div");
    guide.className = "canvas-guide";
    guide.textContent = q.display;
    guide.hidden = state.drawGuide !== "trace";
    var canvas = document.createElement("canvas");
    canvas.className = "draw-canvas";
    wrap.appendChild(guide); wrap.appendChild(canvas);
    card.appendChild(wrap);

    var footer = document.createElement("div");
    footer.style.width = "100%"; footer.style.display = "flex"; footer.style.flexDirection = "column"; footer.style.gap = "12px"; footer.style.alignItems = "center";
    card.appendChild(footer);
    area.appendChild(card);

    var ctx = null, drawing = false, lastX = 0, lastY = 0;
    function sizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.lineJoin = "round";
      var inkColor = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#222";
      ctx.strokeStyle = inkColor;
    }
    requestAnimationFrame(sizeCanvas);

    function pos(e) {
      var rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    canvas.addEventListener("pointerdown", function (e) {
      if (!ctx) sizeCanvas();
      drawing = true;
      var p = pos(e); lastX = p.x; lastY = p.y;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      var p = pos(e);
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(p.x, p.y); ctx.stroke();
      lastX = p.x; lastY = p.y;
    });
    function endStroke() { drawing = false; }
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);
    canvas.addEventListener("pointerleave", endStroke);

    function clearCanvas() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function renderToolbar() {
      footer.innerHTML = "";
      var controls = document.createElement("div");
      controls.className = "draw-controls";
      var clearBtn = document.createElement("button");
      clearBtn.type = "button"; clearBtn.className = "btn btn-ghost"; clearBtn.textContent = t("drawClear");
      clearBtn.addEventListener("click", clearCanvas);
      var revealBtn = document.createElement("button");
      revealBtn.type = "button"; revealBtn.className = "btn btn-primary"; revealBtn.textContent = t("drawReveal");
      revealBtn.addEventListener("click", renderReveal);
      controls.appendChild(clearBtn); controls.appendChild(revealBtn);
      footer.appendChild(controls);
    }

    function renderReveal() {
      footer.innerHTML = "";
      var compare = document.createElement("div");
      compare.className = "reveal-compare";
      compare.textContent = q.display;
      var markRow = document.createElement("div");
      markRow.className = "self-mark-row";
      var badBtn = document.createElement("button");
      badBtn.type = "button"; badBtn.className = "btn self-mark-bad"; badBtn.textContent = t("markBad");
      badBtn.addEventListener("click", function () { finishAnswer(q, false); });
      var goodBtn = document.createElement("button");
      goodBtn.type = "button"; goodBtn.className = "btn self-mark-good"; goodBtn.textContent = t("markGood");
      goodBtn.addEventListener("click", function () { finishAnswer(q, true); });
      markRow.appendChild(badBtn); markRow.appendChild(goodBtn);
      footer.appendChild(compare); footer.appendChild(markRow);
    }

    renderToolbar();
  }

  function prepareNext() {
    var s = state.session;
    el("nextBtn").textContent = (s.index === s.questions.length - 1) ? t("finish") : t("next");
    el("nextWrap").style.display = "block";
  }

  function finishAnswer(q, isCorrect) {
    var s = state.session; if (s.answered) return; s.answered = true;
    St.recordAnswer(q.key, isCorrect);
    isCorrect ? Audio.playCorrect() : Audio.playIncorrect();
    if (isCorrect) s.score++; else s.wrongItems.push(q);
    renderStreak();
    prepareNext();
  }

  function showFeedback(isCorrect, correctRomaji) {
    var fb = el("feedback");
    fb.className = "feedback show " + (isCorrect ? "good" : "bad");
    fb.textContent = isCorrect ? t("correct") : (t("wasText") + correctRomaji);
    prepareNext();
  }

  function submitChoice(opt, btnEl, grid) {
    var s = state.session; if (s.answered) return; s.answered = true;
    var q = currentQuestion();
    var isCorrect = opt === q.romaji;
    St.recordAnswer(q.key, isCorrect);
    isCorrect ? Audio.playCorrect() : Audio.playIncorrect();
    if (isCorrect) s.score++; else s.wrongItems.push(q);
    Array.prototype.forEach.call(grid.children, function (b) {
      b.disabled = true;
      if (b.textContent === q.romaji) b.classList.add(isCorrect ? "correct" : "reveal");
      else if (b === btnEl) b.classList.add("incorrect");
    });
    showFeedback(isCorrect, q.romaji);
    renderStreak();
  }

  function submitTyped(value, inputEl, btnEl) {
    var s = state.session; if (s.answered) return; s.answered = true;
    var q = currentQuestion();
    var isCorrect = value.trim().toLowerCase() === q.romaji.toLowerCase();
    St.recordAnswer(q.key, isCorrect);
    isCorrect ? Audio.playCorrect() : Audio.playIncorrect();
    if (isCorrect) s.score++; else s.wrongItems.push(q);
    inputEl.disabled = true; btnEl.disabled = true;
    inputEl.style.borderColor = isCorrect ? "var(--good)" : "var(--bad)";
    showFeedback(isCorrect, q.romaji);
    renderStreak();
  }

  function submitWordTyped(value, inputEl, btnEl) {
    var s = state.session; if (s.answered) return; s.answered = true;
    var q = currentQuestion();
    var isCorrect = value.trim() === q.word;
    St.recordAnswer(q.key, isCorrect);
    isCorrect ? Audio.playCorrect() : Audio.playIncorrect();
    if (isCorrect) s.score++; else s.wrongItems.push(q);
    inputEl.disabled = true; btnEl.disabled = true;
    inputEl.style.borderColor = isCorrect ? "var(--good)" : "var(--bad)";
    var fb = el("feedback");
    fb.className = "feedback show " + (isCorrect ? "good" : "bad");
    fb.textContent = isCorrect ? t("correct") : (t("wasText") + q.word);
    renderStreak();
    prepareNext();
  }

  function goNext() {
    var s = state.session;
    if (s.index === s.questions.length - 1) { finishSession(); return; }
    s.index++;
    renderQuestion();
  }

  function finishSession() {
    var s = state.session;
    el("resultsScore").textContent = s.score + "/" + s.questions.length;
    var weakWrap = el("weakWrap");
    var weakList = el("weakList");
    weakList.innerHTML = "";
    if (s.wrongItems.length) {
      weakWrap.style.display = "block";
      var seen = {};
      s.wrongItems.forEach(function (item) {
        if (seen[item.key]) return; seen[item.key] = true;
        var chip = document.createElement("div"); chip.className = "weak-chip"; chip.textContent = item.display;
        weakList.appendChild(chip);
      });
    } else { weakWrap.style.display = "none"; }
    if (s.score === s.questions.length && s.questions.length > 0) Audio.playMilestone();
    showView("results");
  }

  /* ---------- progress view ---------- */
  function renderProgressView() {
    var mastered = 0, learning = 0;
    ALL_CHARS.forEach(function (c) {
      var lvl = St.masteryLevel(c.key);
      if (lvl === "mastered") mastered++; else if (lvl === "learning") learning++;
    });
    el("statMastered").textContent = mastered;
    el("statLearning").textContent = learning;
    el("statTotal").textContent = ALL_CHARS.length;

    var body = el("progressBody");
    body.innerHTML = "";
    ["hira", "kata"].forEach(function (script) {
      var title = document.createElement("div");
      title.className = "section-title"; title.textContent = SCRIPT_LABEL[script];
      body.appendChild(title);
      var grid = document.createElement("div");
      grid.className = "mastery-grid";
      ROWS.forEach(function (row) {
        GLYPHS[script][row.id].forEach(function (kana) {
          var key = script + "|" + kana;
          var lvl = St.masteryLevel(key);
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "mastery-chip" + (lvl !== "none" ? " " + lvl : "");
          chip.textContent = kana;
          chip.addEventListener("click", function () { openWordSheet(key, kana); });
          grid.appendChild(chip);
        });
      });
      body.appendChild(grid);
    });

    var practicedWords = ALL_WORD_ENTRIES.filter(function (w) {
      var s = St.getStat(w.key);
      return s.correct + s.wrong > 0;
    });
    if (practicedWords.length) {
      var wTitle = document.createElement("div");
      wTitle.className = "section-title"; wTitle.textContent = t("wordMasteryTitle");
      body.appendChild(wTitle);
      var list = document.createElement("div");
      list.className = "word-mastery-list";
      practicedWords.forEach(function (w) {
        var lvl = St.masteryLevel(w.key);
        var item = document.createElement("button");
        item.type = "button";
        item.className = "word-mastery-item" + (lvl !== "none" ? " " + lvl : "");
        var wordSpan = document.createElement("span"); wordSpan.className = "wmi-word"; wordSpan.textContent = w.word;
        var meaningSpan = document.createElement("span"); meaningSpan.className = "wmi-meaning";
        meaningSpan.textContent = state.lang === "es" ? w.es : w.en;
        item.appendChild(wordSpan); item.appendChild(meaningSpan);
        item.addEventListener("click", function () { openWordMasterySheet(w); });
        list.appendChild(item);
      });
      body.appendChild(list);
    }
  }

  function openWordMasterySheet(w) {
    Audio.playTap();
    el("sheetGlyph").textContent = w.word;
    el("sheetRomaji").textContent = w.romaji;
    var body = el("sheetBody");
    body.innerHTML = "";
    var card = document.createElement("div");
    card.className = "sheet-word-card";
    card.innerHTML = '<div class="sheet-meaning">' + (state.lang === "es" ? w.es : w.en) + '</div>';
    body.appendChild(card);
    el("sheetBackdrop").hidden = false;
  }

  /* ---------- word sheet ---------- */
  function openWordSheet(key, kana) {
    Audio.playTap();
    var parts = key.split("|");
    var romaji = (ALL_CHARS.filter(function (c) { return c.key === key; })[0] || {}).romaji || "";
    var info = WORDS[key];
    el("sheetGlyph").textContent = kana;
    el("sheetRomaji").textContent = romaji;
    var body = el("sheetBody");
    body.innerHTML = "";
    if (info && info.note) {
      var noteEl = document.createElement("div");
      noteEl.className = "sheet-note";
      noteEl.textContent = state.lang === "es" ? info.es : info.en;
      body.appendChild(noteEl);
    } else if (info && info.rare) {
      var rareEl = document.createElement("div");
      rareEl.className = "sheet-note";
      rareEl.textContent = (state.lang === "es" ? "Sonido poco común: " : "Uncommon sound: ") + (state.lang === "es" ? info.es : info.en);
      body.appendChild(rareEl);
    } else if (info) {
      var card = document.createElement("div");
      card.className = "sheet-word-card";
      card.innerHTML =
        '<div class="sheet-word">' + info.word + '</div>' +
        '<div class="sheet-reading">' + info.romaji + '</div>' +
        '<div class="sheet-meaning">' + (state.lang === "es" ? info.es : info.en) + '</div>';
      body.appendChild(card);
    }
    el("sheetBackdrop").hidden = false;
  }
  function closeWordSheet() { el("sheetBackdrop").hidden = true; }

  /* ---------- view routing ---------- */
  function showView(name) {
    window.scrollTo(0, 0);
    ["setup", "practice", "results", "progress"].forEach(function (v) { el("view-" + v).hidden = (v !== name); });
    var tabForView = (name === "progress") ? "progress" : "setup";
    document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-tab") === tabForView); });
    if (name === "setup") { renderSetup(); renderStreak(); }
    if (name === "progress") renderProgressView();
  }

  /* ---------- events ---------- */
  el("langToggle").addEventListener("click", function () {
    state.lang = state.lang === "es" ? "en" : "es";
    St.prefs.lang = state.lang; St.savePrefs();
    applyStaticText();
    var practiceVisible = !el("view-practice").hidden;
    var resultsVisible = !el("view-results").hidden;
    if (!practiceVisible && !resultsVisible) {
      var activeTab = document.querySelector(".tab-btn.active").getAttribute("data-tab");
      showView(activeTab);
    }
  });
  el("soundToggle").addEventListener("click", function () {
    Audio.setEnabled(!Audio.isEnabled());
    St.prefs.sound = Audio.isEnabled(); St.savePrefs();
    applyStaticText();
    if (Audio.isEnabled()) Audio.playTap();
  });
  document.querySelectorAll(".tab-btn").forEach(function (b) { b.addEventListener("click", function () { showView(b.getAttribute("data-tab")); }); });
  el("startBtn").addEventListener("click", startSession);
  el("exitPractice").addEventListener("click", function () { showView("setup"); });
  el("nextBtn").addEventListener("click", goNext);
  el("audioBtn").addEventListener("click", function () { Audio.speak(currentQuestion().display); });
  el("againBtn").addEventListener("click", startSession);
  el("backBtn").addEventListener("click", function () { showView("setup"); });
  el("resetBtn").addEventListener("click", function () {
    if (!state.resetArmed) {
      state.resetArmed = true; applyStaticText();
      setTimeout(function () { state.resetArmed = false; applyStaticText(); }, 3000);
      return;
    }
    St.resetProgress(); state.resetArmed = false;
    applyStaticText(); renderProgressView();
  });
  el("goalRing").addEventListener("click", function () {
    var g = St.cycleGoal();
    renderStreak();
    Audio.playTap();
    var fb = el("feedback");
  });
  el("sheetClose").addEventListener("click", closeWordSheet);
  el("sheetBackdrop").addEventListener("click", function (e) { if (e.target === el("sheetBackdrop")) closeWordSheet(); });

  /* ---------- PWA install prompt ---------- */
  var deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    el("installBanner").hidden = false;
  });
  el("installBtn") && el("installBtn").addEventListener("click", function () {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(function () {
      deferredInstallPrompt = null;
      el("installBanner").hidden = true;
    });
  });
  el("installDismiss") && el("installDismiss").addEventListener("click", function () { el("installBanner").hidden = true; });
  window.addEventListener("appinstalled", function () { el("installBanner").hidden = true; });

  /* ---------- service worker ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  /* ---------- init ---------- */
  applyStaticText();
  showView("setup");
})();
