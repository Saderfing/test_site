/*
 * Study runner – HCI project, group 7.
 * Reads STUDY_CONFIG, runs the steps of a session in order, records every trial,
 * answer and event, saves the data in this browser (and optionally to an endpoint),
 * and offers exports for the experimenter. Every screen is available in French and English.
 */
(function () {
  "use strict";

  const CFG = window.STUDY_CONFIG;
  const STORE_KEY = "hci7-study-records-v1";
  const $ = sel => document.querySelector(sel);

  // ===========================================================================
  // Language
  // ===========================================================================
  const UI = {
    fr: {
      brand: "Étude sur les capacités des robots", brandSub: "Projet IHM · groupe 7", langGroup: "Langue",
      question: "Quel robot peut faire cette tâche ?",
      panelHelp: "Cliquez sur un robot dans la pièce ou sur un bouton. Faites glisser pour tourner la vue, molette pour zoomer.",
      resetView: "Recentrer la vue",
      sceneAria: "Vue 3D de la pièce avec trois robots",
      sheetTitle: "{r} ne peut pas :", badgeTitle: "{r} ne peut pas",
      continue: "Continuer", tryIt: "Essayer", start: "Commencer", decline: "Je ne souhaite pas participer",
      formError: "Merci de répondre aux questions surlignées.",
      task: "Tâche", move: "Déplacer", to: "vers",
      practiceHint: "Pour cette tâche d'essai, choisissez le {r}.",
      feedbackOk: "Correct. Le {r} peut le faire.", feedbackBad: "Pas tout à fait. Seul le {r} pouvait le faire.",
      recorded: "Réponse enregistrée.",
      progress: "{phase} · tâche {i} sur {n}",
      phase_practice: "Essai", phase_training: "Partie 1", phase_test_immediate: "Partie 2", phase_test_delayed: "Tâches",
      stoppedTitle: "Session arrêtée", stoppedBody: "Merci. Vous pouvez prévenir l'expérimentateur.",
      backToSetup: "Expérimentateur : retour à la configuration",
      expEyebrow: "Expérimentateur", setupTitle: "Étude sur les capacités des robots",
      setupLead: "Configurez la session, puis laissez l'ordinateur au participant.",
      pidLabel: "Code participant", sessionLabel: "Session",
      s1Label: "1 · entraînement et test immédiat", s2Label: "2 · test après une semaine",
      condLabel: "Condition", condPlaceholder: "Choisir une condition…",
      demoLabel: "Version courte (démo ou pilote) : {a} tâches d'entraînement, {b} tâches de test",
      dataBtn: "Données et export", startSession: "Lancer la session",
      fine: "Pendant une session, Ctrl+Maj+E l'arrête et revient ici. Les données sont enregistrées dans ce navigateur après chaque réponse.",
      infoEnterCode: "Entrez un code participant.", infoChooseCond: "Choisissez une condition.",
      suggest: "Pour équilibrer les groupes, ce code correspondrait à : {c}.",
      condChosen: "Condition choisie : {c}.",
      s1Found: "Session 1 trouvée sur cet ordinateur, terminée il y a {d} jours, en condition « {c} ».",
      s1Version: "Attention : la session 1 a utilisé la version {v}.", vShort: "courte", vFull: "complète",
      s1NotFound: "Aucune session 1 terminée pour ce code sur cet ordinateur : le délai ne sera pas calculé.",
      blockedDone: "Ce code a déjà terminé la session {s} sur cet ordinateur. Utilisez un autre code.",
      blockedCond: "La session 1 de ce code a été faite en condition « {c} ». Choisissez la même condition.",
      warnUnfinished: "Une session {s} non terminée existe déjà pour ce code. La relancer crée un nouvel enregistrement ; l'ancien reste dans les données.",
      dataTitle: "Sessions enregistrées", dataCount: "{n} session(s) enregistrée(s) dans ce navigateur.",
      thCode: "Code", thSession: "Session", thCond: "Condition", thLang: "Langue", thStarted: "Début", thState: "État", thTraining: "Entraînement", thTest: "Test", thDelay: "Délai (jours)",
      short: "courte", stateDone: "Terminée", stateStopped: "Arrêtée", stateIncomplete: "Incomplète",
      empty: "Aucune session enregistrée dans ce navigateur. Lancez une session (la version courte suffit pour essayer) et elle apparaîtra ici.",
      exportTitle: "Export", expTrials: "Tâches (CSV)", expAnswers: "Questionnaires (CSV)", expSessions: "Résumé des sessions (CSV)", expAll: "Tout (JSON)", copyAll: "Copier toutes les données",
      deleteAll: "Supprimer toutes les données", deleteConfirm: "Cliquer encore pour supprimer {n} sessions", back: "Retour à la configuration",
      saved: "{f} enregistré.", cancelled: "Téléchargement annulé.", downloaded: "{f} téléchargé. Si rien ne s'est passé, utilisez « Copier toutes les données ».",
      noDownload: "Le téléchargement n'est pas disponible ici. Utilisez « Copier toutes les données ».",
      copied: "Toutes les données sont copiées (JSON). Collez-les dans un fichier texte.",
      copyBlocked: "La copie est bloquée ici. Sélectionnez le texte ci-dessous et copiez-le :",
      no3dTitle: "La vue 3D n'a pas pu se charger", no3dBody: "Vérifiez la connexion internet (la bibliothèque 3D se charge depuis cdnjs.cloudflare.com) puis rechargez la page."
    },
    en: {
      brand: "Robot capabilities study", brandSub: "HCI project · group 7", langGroup: "Language",
      question: "Which robot can do this task?",
      panelHelp: "Click a robot in the room or a button. Drag to turn the view, scroll to zoom.",
      resetView: "Reset view",
      sceneAria: "3D view of the room with three robots",
      sheetTitle: "{r} cannot:", badgeTitle: "{r} cannot",
      continue: "Continue", tryIt: "Try it", start: "Start", decline: "I do not want to take part",
      formError: "Please answer the highlighted questions.",
      task: "Task", move: "Move", to: "to",
      practiceHint: "For this practice task, choose {r}.",
      feedbackOk: "Correct. {r} can do it.", feedbackBad: "Not quite. Only {r} could do it.",
      recorded: "Answer recorded.",
      progress: "{phase} · task {i} of {n}",
      phase_practice: "Practice", phase_training: "Part 1", phase_test_immediate: "Part 2", phase_test_delayed: "Tasks",
      stoppedTitle: "Session stopped", stoppedBody: "Thank you. You can tell the experimenter.",
      backToSetup: "Experimenter: back to setup",
      expEyebrow: "Experimenter", setupTitle: "Robot capabilities study",
      setupLead: "Set up the session, then hand the computer to the participant.",
      pidLabel: "Participant code", sessionLabel: "Session",
      s1Label: "1 · training and immediate test", s2Label: "2 · test after one week",
      condLabel: "Condition", condPlaceholder: "Choose a condition…",
      demoLabel: "Short version (demo or pilot): {a} training tasks, {b} test tasks",
      dataBtn: "Data and export", startSession: "Start session",
      fine: "During a session, Ctrl+Shift+E stops it and comes back here. Data are saved in this browser after every answer.",
      infoEnterCode: "Enter a participant code.", infoChooseCond: "Choose a condition.",
      suggest: "To keep groups balanced, this code would match: {c}.",
      condChosen: "Chosen condition: {c}.",
      s1Found: "Session 1 found on this computer, finished {d} days ago, in condition \"{c}\".",
      s1Version: "Warning: session 1 used the {v} version.", vShort: "short", vFull: "full",
      s1NotFound: "No completed session 1 for this code on this computer: the delay will not be computed.",
      blockedDone: "This code has already completed session {s} on this computer. Use another code.",
      blockedCond: "Session 1 of this code was done in condition \"{c}\". Choose the same condition.",
      warnUnfinished: "An unfinished session {s} already exists for this code. Starting again creates a new record; the old one stays in the data.",
      dataTitle: "Recorded sessions", dataCount: "{n} session(s) saved in this browser.",
      thCode: "Code", thSession: "Session", thCond: "Condition", thLang: "Language", thStarted: "Started", thState: "State", thTraining: "Training", thTest: "Test", thDelay: "Delay (days)",
      short: "short", stateDone: "Completed", stateStopped: "Stopped", stateIncomplete: "Incomplete",
      empty: "No session recorded in this browser yet. Run a session (the short version is enough to try) and it will appear here.",
      exportTitle: "Export", expTrials: "Trials (CSV)", expAnswers: "Questionnaires (CSV)", expSessions: "Sessions summary (CSV)", expAll: "Everything (JSON)", copyAll: "Copy all data",
      deleteAll: "Delete all data", deleteConfirm: "Click again to delete {n} sessions", back: "Back to setup",
      saved: "Saved {f}.", cancelled: "Download cancelled.", downloaded: "Downloaded {f}. If nothing happened, use \"Copy all data\".",
      noDownload: "Download is not available here. Use \"Copy all data\".",
      copied: "All data copied (JSON). Paste it into a text file.",
      copyBlocked: "Copy is blocked here. Select the text below and copy it:",
      no3dTitle: "The 3D view could not load", no3dBody: "Check the internet connection (the 3D library loads from cdnjs.cloudflare.com) and reload the page."
    }
  };
  let lang = (CFG.defaultLanguage === "en") ? "en" : "fr";
  let currentRender = null; // re-renders the visible screen after a language change

  function tr(x) {
    if (x === null || x === undefined) return "";
    if (typeof x !== "object" || Array.isArray(x)) return x;
    if (x[lang] !== undefined) return x[lang];
    return x.en !== undefined ? x.en : x.fr;
  }
  function t(key, vars) {
    let s = (UI[lang] && UI[lang][key]) || UI.en[key] || key;
    if (vars) Object.keys(vars).forEach(k => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function setLang(l) {
    if (l === lang || !UI[l]) return;
    lang = l;
    log("language", l);
    applyStatic();
    if (scene) scene.refreshText();
    if (currentRender) currentRender();
  }
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"));
    const g = $("#lang-switch"); if (g) g.setAttribute("aria-label", t("langGroup"));
  }

  // ===========================================================================
  // Utilities
  // ===========================================================================
  function nowIso() { return new Date().toISOString(); }
  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(k => {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(c => { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
  function nextFrame() { return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }
  function enabled(x) { return x.enabled !== false; }
  function normId(id) { return String(id).trim().toUpperCase(); }
  function condLabel(id) { const c = CFG.conditions.find(x => x.id === id); return c ? tr(c.label) : id; }

  // ===========================================================================
  // Storage (this browser) + optional remote endpoint
  // ===========================================================================
  let memoryRecords = [];
  const Store = {
    all() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); } catch (e) { return memoryRecords; }
    },
    put(r) {
      const list = Store.all().filter(x => x.recordId !== r.recordId);
      list.push(r);
      memoryRecords = list;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); return true; }
      catch (e) { return false; }
    },
    clear() { memoryRecords = []; try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ } }
  };

  function sendRemote(r) {
    if (!CFG.remoteEndpoint) return;
    try {
      fetch(CFG.remoteEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(r) })
        .then(() => { r.remoteLastSent = nowIso(); Store.put(r); })
        .catch(() => { log("remote_error"); });
    } catch (e) { /* ignore */ }
  }

  // ===========================================================================
  // Conditions and trial sets
  // ===========================================================================
  // Balanced suggestion from the number in the code (P01 -> first condition, P02 -> second, ...).
  function suggestedCondition(participantId) {
    const m = String(participantId).match(/\d+/);
    const n = m ? parseInt(m[0], 10) : hashString(participantId) + 1;
    return CFG.conditions[(Math.max(1, n) - 1) % CFG.conditions.length];
  }

  function capableRobots(objectProps, placeProps) {
    const no = new Set();
    objectProps.concat(placeProps).forEach(k => CFG.properties[k].cannot.forEach(r => no.add(r)));
    return CFG.robots.map(r => r.id).filter(id => !no.has(id));
  }

  function taskPool() {
    const pool = [];
    CFG.objects.forEach(o => CFG.places.forEach(p => {
      const ok = capableRobots(o.props, p.props);
      if (ok.length === 1) {
        const kinds = new Set();
        o.props.concat(p.props).forEach(k => kinds.add(CFG.properties[k].kind));
        pool.push({ objectId: o.id, placeId: p.id, correct: ok[0], ruleKinds: Array.from(kinds).sort().join("+") });
      }
    }));
    return pool;
  }

  // Draws disjoint sets for training, immediate and delayed tests, balanced on the correct robot.
  function drawSets(seed, counts) {
    const rand = rng(seed);
    const byRobot = {};
    CFG.robots.forEach(r => { byRobot[r.id] = []; });
    taskPool().forEach(x => byRobot[x.correct].push(x));
    Object.keys(byRobot).forEach(k => { byRobot[k] = shuffle(byRobot[k], rand); });
    const robotIds = CFG.robots.map(r => r.id);
    const sets = {};
    let turn = 0;
    ["training", "testImmediate", "testDelayed"].forEach(name => {
      const out = [];
      for (let i = 0; i < counts[name]; i++) {
        let tries = 0, x = null;
        while (!x && tries < robotIds.length) {
          x = byRobot[robotIds[(turn + tries) % robotIds.length]].shift() || null;
          tries++;
        }
        turn++;
        if (x) out.push(x);
      }
      sets[name] = noRepeats(shuffle(out, rand), rand);
    });
    return sets;
  }
  // Avoids the same correct robot more than twice in a row.
  function noRepeats(list, rand) {
    for (let pass = 0; pass < 50; pass++) {
      let bad = -1;
      for (let i = 2; i < list.length; i++) if (list[i].correct === list[i - 1].correct && list[i].correct === list[i - 2].correct) { bad = i; break; }
      if (bad < 0) return list;
      const j = Math.floor(rand() * list.length);
      const tmp = list[bad]; list[bad] = list[j]; list[j] = tmp;
    }
    return list;
  }

  // ===========================================================================
  // Session record and logging
  // ===========================================================================
  let rec = null;      // current session record
  let running = false;

  function log(type, detail) {
    if (!rec || !running) return;
    rec.events.push({ t: nowIso(), type: type, detail: detail === undefined ? null : detail });
  }
  function save() { if (rec) { rec.updatedAt = nowIso(); if (!Store.put(rec)) log("storage_failed"); } }

  window.addEventListener("blur", () => log("window_blur"));
  window.addEventListener("focus", () => log("window_focus"));
  document.addEventListener("visibilitychange", () => log("visibility", document.visibilityState));
  window.addEventListener("beforeunload", e => { if (running) { log("page_unload"); save(); e.preventDefault(); e.returnValue = ""; } });

  // ===========================================================================
  // Scene and screens
  // ===========================================================================
  let scene = null;
  const sheet = $("#sheet");
  const sheetBody = $("#sheet-body");
  const panel = $("#panel");
  const progress = $("#progress");
  let progressState = null;

  function showSheet(node, wide, keepFocus) {
    const scroll = sheet.scrollTop;
    sheetBody.replaceChildren(node);
    sheet.classList.toggle("wide", !!wide);
    sheet.hidden = false;
    if (keepFocus) { sheet.scrollTop = scroll; return; }
    sheet.scrollTop = 0;
    const f = sheetBody.querySelector("h1, h2");
    if (f) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
  }
  function hideSheet() { sheet.hidden = true; }
  function setProgress(state) { progressState = state; renderProgress(); }
  function renderProgress() {
    const s = progressState;
    progress.textContent = s ? t("progress", { phase: t("phase_" + s.phase), i: s.index, n: s.total }) : "";
  }

  // Shows a screen and re-renders it after a language change. build() returns the content node.
  function view(build, wide) {
    let first = true;
    currentRender = () => { showSheet(build(), wide, !first); first = false; };
    currentRender();
  }

  function textBlock(x) {
    return [el("h2", { text: tr(x.title) })].concat(tr(x.body).map(p => el("p", { text: p })));
  }

  function infoScreen(contentFn, labelKey) {
    return new Promise(resolve => {
      view(() => el("div", { class: "screen" }, contentFn().concat([
        el("div", { class: "actions" }, [el("button", { class: "btn primary", type: "button", onclick: () => resolve(), text: t(labelKey || "continue") })])
      ])));
    });
  }

  // ===========================================================================
  // Step handlers
  // ===========================================================================
  const handlers = {
    consent() {
      return new Promise(resolve => {
        const x = CFG.texts.consent;
        let checked = false;
        view(() => {
          const cb = el("input", { type: "checkbox", id: "consent-check", checked: checked });
          const btn = el("button", { class: "btn primary", type: "button", disabled: !checked, text: t("start"), onclick: () => { rec.consentAt = nowIso(); resolve(); } });
          cb.addEventListener("change", () => { checked = cb.checked; btn.disabled = !checked; });
          const decline = el("button", { class: "btn", type: "button", text: t("decline"), onclick: () => { rec.consentAt = null; log("consent_declined"); resolve("stop"); } });
          return el("div", { class: "screen" }, textBlock(x).concat([
            el("label", { class: "check", for: "consent-check" }, [cb, el("span", { text: tr(x.checkbox) })]),
            el("div", { class: "actions" }, [decline, btn])
          ]));
        });
      });
    },

    instructions() {
      const x = CFG.texts.instructions;
      return infoScreen(() => {
        const paras = tr(x.common).slice();
        paras.push(tr(rec.presentation === "environment" ? x.environment : x.robot));
        if (rec.pacing === "fading") paras.push(tr(x.fading));
        return [el("h2", { text: tr(x.title) })].concat(paras.map(p => el("p", { text: p })));
      });
    },

    info(step) { return infoScreen(() => textBlock(CFG.texts[step.text])); },

    questionnaire(step) {
      const q = CFG.questionnaires[step.questionnaire];
      if (!q || !enabled(q)) return Promise.resolve();
      return new Promise(resolve => {
        const t0 = performance.now();
        const items = q.items.filter(enabled);
        let form = null;
        let values = {};
        let showError = false;
        view(() => {
          if (form) items.forEach(it => { values[it.id] = readItem(form, step.id, it); });
          form = el("form", { class: "screen q", novalidate: true });
          form.appendChild(el("h2", { text: tr(q.title) }));
          if (q.intro) form.appendChild(el("p", { class: "intro", text: tr(q.intro) }));
          items.forEach(it => {
            const node = renderItem(step.id, it);
            form.appendChild(node);
            restoreItem(form, step.id, it, values[it.id]);
            if (showError && it.required && isEmpty(values[it.id])) node.classList.add("missing");
          });
          const err = el("p", { class: "form-error", role: "alert", text: showError ? t("formError") : "" });
          form.appendChild(err);
          form.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn primary", type: "submit", text: t("continue") })]));
          form.addEventListener("submit", e => {
            e.preventDefault();
            let missing = null;
            items.forEach(it => {
              const v = readItem(form, step.id, it);
              values[it.id] = v;
              const field = form.querySelector('[data-item="' + it.id + '"]');
              const miss = it.required && isEmpty(v);
              field.classList.toggle("missing", miss);
              if (miss && !missing) missing = field;
            });
            if (missing) { showError = true; err.textContent = t("formError"); missing.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
            rec.answers[step.id] = { questionnaire: step.questionnaire, values: values, language: lang, durationMs: Math.round(performance.now() - t0), at: nowIso() };
            resolve();
          });
          return form;
        });
      });
    },

    practice() {
      return infoScreen(() => textBlock(CFG.texts.familiarisation), "tryIt").then(async () => {
        hideSheet();
        const tasks = [
          { objectId: "carton", placeId: "table", correct: "B" },
          { objectId: "books", placeId: "cart", correct: "C" }
        ].filter(x => CFG.objects.some(o => o.id === x.objectId) && CFG.places.some(p => p.id === x.placeId));
        for (let i = 0; i < tasks.length; i++) {
          await runTrial({ phase: "practice", index: i + 1, total: tasks.length, task: tasks[i], display: null, feedback: true, practiceTarget: tasks[i].correct });
        }
        scene.setTask(null);
      });
    },

    async trials(step) {
      const list = rec.sets[step.count] || [];
      hideSheet();
      const sched = CFG.trials.fadingSchedule;
      for (let i = 0; i < list.length; i++) {
        let display = null;
        if (step.display === "condition") {
          let shown = true;
          if (rec.pacing === "fading") shown = sched[Math.min(sched.length - 1, Math.floor(i * sched.length / list.length))] === 1;
          if (shown) display = { mode: rec.presentation, scope: CFG.environmentLabels };
        }
        await runTrial({ phase: step.phase, index: i + 1, total: list.length, task: list[i], display: display, feedback: !!step.feedback });
      }
      scene.setTask(null); scene.setDisplay(null);
    },

    end() {
      rec.completed = true; rec.endedAt = nowIso();
      return Promise.resolve();
    }
  };

  // ===========================================================================
  // Questionnaire items
  // ===========================================================================
  function isEmpty(v) { return v === null || v === undefined || v === ""; }
  function renderItem(stepId, it) {
    const name = stepId + "__" + it.id;
    const wrap = el("fieldset", { class: "item item-" + it.type, "data-item": it.id });
    wrap.appendChild(el("legend", { text: tr(it.label) }));
    if (it.type === "choice") {
      const opts = el("div", { class: "choices" });
      it.options.forEach((o, i) => {
        const id = name + "_" + i;
        const value = typeof o === "object" ? o.value : o;
        opts.appendChild(el("label", { class: "choice", for: id }, [el("input", { type: "radio", name: name, id: id, value: value }), el("span", { text: tr(o) })]));
      });
      wrap.appendChild(opts);
    } else if (it.type === "likert" || it.type === "tlx") {
      const n = it.type === "tlx" ? 21 : (it.points || 7);
      const scale = el("div", { class: "scale", style: "--n:" + n });
      for (let i = 0; i < n; i++) {
        const id = name + "_" + i;
        const val = it.type === "tlx" ? i * 5 : i + 1;
        scale.appendChild(el("label", { class: "pt", for: id, title: String(val) }, [el("input", { type: "radio", name: name, id: id, value: String(val), "aria-label": String(val) }), el("span", { text: it.type === "tlx" ? "" : String(i + 1) })]));
      }
      wrap.appendChild(scale);
      const anchors = tr(it.anchors);
      if (anchors && anchors.length === 2) wrap.appendChild(el("div", { class: "anchors" }, [el("span", { text: anchors[0] }), el("span", { text: anchors[1] })]));
    } else if (it.type === "number") {
      wrap.appendChild(el("input", { type: "number", name: name, class: "field" }));
    } else {
      wrap.appendChild(el("textarea", { name: name, rows: "3", class: "field" }));
    }
    return wrap;
  }
  function readItem(form, stepId, it) {
    const name = stepId + "__" + it.id;
    if (it.type === "choice" || it.type === "likert" || it.type === "tlx") {
      const c = form.querySelector('input[name="' + name + '"]:checked');
      if (!c) return null;
      return it.type === "choice" ? c.value : Number(c.value);
    }
    const f = form.querySelector('[name="' + name + '"]');
    const v = f ? f.value.trim() : "";
    return it.type === "number" ? (v === "" ? null : Number(v)) : v;
  }
  function restoreItem(form, stepId, it, v) {
    if (isEmpty(v)) return;
    const name = stepId + "__" + it.id;
    if (it.type === "choice" || it.type === "likert" || it.type === "tlx") {
      form.querySelectorAll('input[name="' + name + '"]').forEach(r => { if (r.value === String(v)) r.checked = true; });
    } else {
      const f = form.querySelector('[name="' + name + '"]'); if (f) f.value = v;
    }
  }

  // ===========================================================================
  // One trial
  // ===========================================================================
  const taskCard = $("#task-card");
  const robotButtons = $("#robot-buttons");
  const feedbackEl = $("#feedback");

  function chip(text) { return el("span", { class: "chip", text: text }); }
  function robotName(id) { const r = CFG.robots.find(x => x.id === id); return r ? tr(r.name) : id; }

  function runTrial(opts) {
    return new Promise(async resolve => {
      const o = CFG.objects.find(x => x.id === opts.task.objectId);
      const p = CFG.places.find(x => x.id === opts.task.placeId);
      setProgress({ phase: opts.phase, index: opts.index, total: opts.total });
      panel.hidden = false;
      let feedback = null; // { kind: "ok" | "bad" | "hint" | "recorded", robot }

      function renderTexts() {
        const kids = [el("p", { class: "eyebrow", text: t("task") }),
          el("div", { class: "task-line" }, [el("span", { class: "task-verb", text: t("move") }), el("strong", { text: tr(o.name) })])];
        if (o.props.length) kids.push(el("div", { class: "chips" }, o.props.map(k => chip(tr(CFG.properties[k].label)))));
        kids.push(el("div", { class: "task-line" }, [el("span", { class: "task-verb", text: t("to") }), el("strong", { text: tr(p.name) })]));
        if (opts.practiceTarget) kids.push(el("p", { class: "practice-hint", text: t("practiceHint", { r: robotName(opts.practiceTarget) }) }));
        taskCard.replaceChildren.apply(taskCard, kids);
        robotButtons.querySelectorAll("[data-robot-name]").forEach(s => { s.textContent = robotName(s.getAttribute("data-robot-name")); });
        if (!feedback) { feedbackEl.textContent = ""; feedbackEl.className = "feedback"; }
        else if (feedback.kind === "ok") { feedbackEl.textContent = t("feedbackOk", { r: robotName(feedback.robot) }); feedbackEl.className = "feedback ok"; }
        else if (feedback.kind === "bad") { feedbackEl.textContent = t("feedbackBad", { r: robotName(feedback.robot) }); feedbackEl.className = "feedback bad"; }
        else if (feedback.kind === "hint") { feedbackEl.textContent = t("practiceHint", { r: robotName(feedback.robot) }); feedbackEl.className = "feedback bad"; }
        else { feedbackEl.textContent = t("recorded"); feedbackEl.className = "feedback neutral"; }
      }

      robotButtons.replaceChildren.apply(robotButtons, CFG.robots.map(r => el("button", {
        class: "robot-btn", type: "button", style: "--robot:" + r.color,
        onclick: () => choose(r.id, "button")
      }, [el("span", { class: "robot-dot", text: r.id }), el("span", { "data-robot-name": r.id, text: tr(r.name) })])));
      renderTexts();
      currentRender = () => { renderProgress(); renderTexts(); };

      scene.setDisplay(opts.display);
      scene.setTask(opts.task);
      scene.takeInteractions();

      await nextFrame();
      const t0 = performance.now();
      const startedAt = nowIso();
      let done = false;

      async function choose(robotId, method) {
        if (done) return;
        const correct = robotId === opts.task.correct;
        if (opts.practiceTarget && !correct) { feedback = { kind: "hint", robot: opts.practiceTarget }; renderTexts(); return; }
        done = true;
        const rt = Math.round(performance.now() - t0);
        setButtons(false);
        rec.trials.push({
          phase: opts.phase, index: opts.index,
          objectId: o.id, objectName: o.name.en || tr(o.name), objectProps: o.props.join("|"),
          placeId: p.id, placeName: p.name.en || tr(p.name), placeProps: p.props.join("|"),
          ruleKinds: opts.task.ruleKinds || "", correctRobot: opts.task.correct,
          displayShown: !!opts.display, choice: robotId, correct: correct,
          responseMethod: method, rtMs: rt, cameraInteractions: scene.takeInteractions(),
          language: lang, startedAt: startedAt
        });
        save();
        if (opts.feedback) {
          scene.flashRobot(robotId, correct);
          feedback = correct ? { kind: "ok", robot: robotId } : { kind: "bad", robot: opts.task.correct };
          renderTexts();
          await wait(opts.practiceTarget ? 1000 : CFG.trials.feedbackMs);
        } else {
          feedback = { kind: "recorded" };
          renderTexts();
          await wait(450);
        }
        scene.onRobotClick(null);
        resolve();
      }

      function setButtons(on) {
        robotButtons.querySelectorAll("button").forEach(b => { b.disabled = !on; });
        scene.setRobotsEnabled(on);
      }
      scene.onRobotClick((id, method) => choose(id, method));
      setButtons(true);
    });
  }

  // ===========================================================================
  // Session flow
  // ===========================================================================
  async function runSession(setup) {
    const cond = CFG.conditions.find(c => c.id === setup.conditionId);
    const seed = hashString(normId(setup.participantId));
    const counts = setup.demo ? CFG.trials.demo : CFG.trials;
    const suggested = suggestedCondition(setup.participantId);
    rec = {
      recordId: setup.participantId + "-s" + setup.session + "-" + Date.now().toString(36),
      participantId: setup.participantId, session: setup.session,
      conditionId: cond.id, presentation: cond.presentation, pacing: cond.pacing,
      conditionSuggested: suggested ? suggested.id : null, demo: !!setup.demo,
      language: lang, seed: seed, configVersion: CFG.version,
      startedAt: nowIso(), endedAt: null, updatedAt: null, completed: false, aborted: false,
      session1EndedAt: setup.session1EndedAt || null,
      delayDays: setup.session1EndedAt ? +((Date.now() - Date.parse(setup.session1EndedAt)) / 86400000).toFixed(2) : null,
      client: {
        userAgent: navigator.userAgent, language: navigator.language,
        timezone: (Intl.DateTimeFormat().resolvedOptions() || {}).timeZone || "",
        screen: window.screen.width + "x" + window.screen.height, viewport: window.innerWidth + "x" + window.innerHeight
      },
      sets: drawSets(seed, { training: counts.training, testImmediate: counts.testImmediate, testDelayed: counts.testDelayed }),
      steps: [], trials: [], answers: {}, events: []
    };
    // Only keep the sets this session uses, to keep records small.
    if (setup.session === 1) delete rec.sets.testDelayed; else { delete rec.sets.training; delete rec.sets.testImmediate; }
    running = true;
    save();
    log("session_start");

    const steps = (CFG.protocol[setup.session] || []).filter(enabled);
    for (let i = 0; i < steps.length; i++) {
      if (!running) return;
      const step = steps[i];
      const s = { id: step.id, type: step.type, startedAt: nowIso(), endedAt: null, durationMs: null };
      rec.steps.push(s);
      const t0 = performance.now();
      setProgress(null);
      panel.hidden = !(step.type === "trials" || step.type === "practice");
      const h = handlers[step.type];
      const res = h ? await h(step) : null;
      if (!running) return;
      s.endedAt = nowIso(); s.durationMs = Math.round(performance.now() - t0);
      save(); sendRemote(rec);
      if (res === "stop") { rec.endedAt = nowIso(); rec.aborted = true; break; }
      if (step.type === "end") {
        running = false; save(); sendRemote(rec);
        showEnd(CFG.texts[step.text]);
        return;
      }
    }
    running = false; save(); sendRemote(rec);
    showEnd({ title: { fr: UI.fr.stoppedTitle, en: UI.en.stoppedTitle }, body: { fr: [UI.fr.stoppedBody], en: [UI.en.stoppedBody] } });
  }

  function showEnd(x) {
    panel.hidden = true; setProgress(null);
    view(() => el("div", { class: "screen" }, textBlock(x).concat([
      el("div", { class: "actions end-actions" }, [el("button", { class: "btn quiet", type: "button", text: t("backToSetup"), onclick: showSetup })])
    ])));
  }

  // Ctrl+Shift+E aborts a running session (experimenter escape).
  document.addEventListener("keydown", e => {
    if (e.ctrlKey && e.shiftKey && (e.key === "E" || e.key === "e") && running) {
      log("aborted_by_experimenter"); rec.aborted = true; rec.endedAt = nowIso(); running = false; save(); sendRemote(rec);
      scene.setTask(null); scene.setDisplay(null); showSetup();
    }
  });

  // ===========================================================================
  // Experimenter: setup screen
  // ===========================================================================
  function recordsFor(pid, session) {
    const id = normId(pid);
    return Store.all().filter(r => normId(r.participantId) === id && r.session === session);
  }
  function lastCompleted(pid, session) {
    return recordsFor(pid, session).filter(r => r.completed).sort((a, b) => (a.endedAt < b.endedAt ? 1 : -1))[0] || null;
  }

  // Checks a setup and returns { ok, lines, error, session1EndedAt }.
  function checkSetup(s) {
    const lines = [];
    if (!s.pid) return { ok: false, error: t("infoEnterCode"), lines: lines, soft: true };
    const sug = suggestedCondition(s.pid);
    if (lastCompleted(s.pid, s.session)) return { ok: false, error: t("blockedDone", { s: s.session }), lines: lines };
    let s1End = null;
    if (s.session === 2) {
      const prev = lastCompleted(s.pid, 1);
      if (prev) {
        s1End = prev.endedAt;
        lines.push(t("s1Found", { d: ((Date.now() - Date.parse(prev.endedAt)) / 86400000).toFixed(1), c: condLabel(prev.conditionId) }));
        if (!!prev.demo !== !!s.demo) lines.push(t("s1Version", { v: prev.demo ? t("vShort") : t("vFull") }));
        if (s.cond && s.cond !== prev.conditionId) return { ok: false, error: t("blockedCond", { c: condLabel(prev.conditionId) }), lines: lines };
      } else {
        lines.push(t("s1NotFound"));
      }
    } else if (sug) {
      lines.push(t("suggest", { c: tr(sug.label) }));
    }
    if (recordsFor(s.pid, s.session).some(r => !r.completed)) lines.push(t("warnUnfinished", { s: s.session }));
    if (!s.cond) return { ok: false, error: t("infoChooseCond"), lines: lines, soft: true };
    lines.unshift(t("condChosen", { c: condLabel(s.cond) }));
    return { ok: true, lines: lines, session1EndedAt: s1End };
  }

  function showSetup() {
    panel.hidden = true; setProgress(null); scene.setTask(null); scene.setDisplay(null);
    const state = { pid: "", session: 1, cond: "", demo: false };
    view(() => {
      const pid = el("input", { id: "setup-pid", class: "field", type: "text", placeholder: "P01", autocomplete: "off", spellcheck: "false" });
      pid.value = state.pid;
      const s1 = el("input", { type: "radio", name: "setup-session", id: "setup-s1", value: "1", checked: state.session === 1 });
      const s2 = el("input", { type: "radio", name: "setup-session", id: "setup-s2", value: "2", checked: state.session === 2 });
      const condSel = el("select", { id: "setup-cond", class: "field", required: true },
        [el("option", { value: "", disabled: true, text: t("condPlaceholder") })]
          .concat(CFG.conditions.map(c => el("option", { value: c.id, text: tr(c.label) }))));
      condSel.value = state.cond;
      const demo = el("input", { type: "checkbox", id: "setup-demo", checked: state.demo });
      const info = el("div", { class: "setup-info", "aria-live": "polite" });
      const startBtn = el("button", { class: "btn primary", type: "submit", text: t("startSession") });

      function refresh() {
        state.pid = pid.value.trim(); state.session = s2.checked ? 2 : 1; state.cond = condSel.value; state.demo = demo.checked;
        const r = checkSetup(state);
        const nodes = r.lines.map(line => el("p", { text: line }));
        if (r.error) nodes.push(el("p", { class: r.soft ? "info-soft" : "info-error", text: r.error }));
        info.replaceChildren.apply(info, nodes);
        info.classList.toggle("blocked", !r.ok && !r.soft && !!state.pid);
        startBtn.disabled = !r.ok;
      }
      [pid, condSel, demo, s1, s2].forEach(x => { x.addEventListener("input", refresh); x.addEventListener("change", refresh); });

      const form = el("form", { class: "screen setup", novalidate: true }, [
        el("p", { class: "eyebrow", text: t("expEyebrow") }),
        el("h1", { text: t("setupTitle") }),
        el("p", { class: "lead", text: t("setupLead") }),
        el("div", { class: "grid2" }, [
          el("label", { class: "f", for: "setup-pid" }, [el("span", { text: t("pidLabel") }), pid]),
          el("fieldset", { class: "f seg" }, [el("legend", { text: t("sessionLabel") }),
            el("label", { class: "seg-opt", for: "setup-s1" }, [s1, el("span", { text: t("s1Label") })]),
            el("label", { class: "seg-opt", for: "setup-s2" }, [s2, el("span", { text: t("s2Label") })])]),
          el("label", { class: "f", for: "setup-cond" }, [el("span", { text: t("condLabel") }), condSel]),
          el("label", { class: "check f", for: "setup-demo" }, [demo, el("span", { text: t("demoLabel", { a: CFG.trials.demo.training, b: CFG.trials.demo.testImmediate }) })])
        ]),
        info,
        el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", text: t("dataBtn"), onclick: showData }), startBtn]),
        el("p", { class: "fine", text: t("fine") })
      ]);
      form.addEventListener("submit", e => {
        e.preventDefault();
        refresh();
        const r = checkSetup(state);
        if (!r.ok) return;
        runSession({ participantId: normId(state.pid), session: state.session, conditionId: state.cond, demo: state.demo, session1EndedAt: r.session1EndedAt });
      });
      refresh();
      return form;
    });
  }

  // ===========================================================================
  // Experimenter: data and export
  // ===========================================================================
  function accuracy(r, phase) {
    const x = r.trials.filter(y => y.phase === phase);
    if (!x.length) return "";
    return Math.round(100 * x.filter(y => y.correct).length / x.length) + "% (" + x.length + ")";
  }
  function csvEscape(v) {
    if (v === null || v === undefined) return "";
    const s = String(v);
    return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows, cols) {
    return [cols.join(",")].concat(rows.map(r => cols.map(c => csvEscape(r[c])).join(","))).join("\n");
  }
  function exportTrials(records) {
    const rows = [];
    records.forEach(r => r.trials.forEach(x => rows.push(Object.assign({ participantId: r.participantId, session: r.session, conditionId: r.conditionId, presentation: r.presentation, pacing: r.pacing, demo: r.demo, recordId: r.recordId }, x))));
    return toCsv(rows, ["participantId", "session", "conditionId", "presentation", "pacing", "demo", "phase", "index", "objectId", "objectName", "objectProps", "placeId", "placeName", "placeProps", "ruleKinds", "correctRobot", "displayShown", "choice", "correct", "rtMs", "responseMethod", "cameraInteractions", "language", "startedAt", "recordId"]);
  }
  function exportAnswers(records) {
    const rows = [];
    records.forEach(r => Object.keys(r.answers).forEach(stepId => {
      const a = r.answers[stepId];
      Object.keys(a.values).forEach(item => rows.push({ participantId: r.participantId, session: r.session, conditionId: r.conditionId, step: stepId, questionnaire: a.questionnaire, item: item, value: a.values[item], language: a.language || "", durationMs: a.durationMs, recordId: r.recordId }));
    }));
    return toCsv(rows, ["participantId", "session", "conditionId", "step", "questionnaire", "item", "value", "language", "durationMs", "recordId"]);
  }
  function exportSessions(records) {
    const rows = records.map(r => {
      const row = {
        participantId: r.participantId, session: r.session, conditionId: r.conditionId, presentation: r.presentation, pacing: r.pacing,
        conditionSuggested: r.conditionSuggested || "", demo: r.demo, language: r.language || "", completed: r.completed, aborted: r.aborted,
        startedAt: r.startedAt, endedAt: r.endedAt, session1EndedAt: r.session1EndedAt, delayDays: r.delayDays,
        consentAt: r.consentAt || "", windowBlurs: r.events.filter(e => e.type === "window_blur").length,
        languageChanges: r.events.filter(e => e.type === "language").length,
        userAgent: r.client.userAgent, viewport: r.client.viewport, timezone: r.client.timezone, configVersion: r.configVersion, recordId: r.recordId
      };
      ["practice", "training", "test_immediate", "test_delayed"].forEach(ph => {
        const x = r.trials.filter(y => y.phase === ph);
        row["acc_" + ph] = x.length ? (x.filter(y => y.correct).length / x.length).toFixed(3) : "";
        row["meanRt_" + ph] = x.length ? Math.round(x.reduce((s, y) => s + y.rtMs, 0) / x.length) : "";
      });
      r.steps.forEach(s => { row["dur_" + s.id] = s.durationMs; });
      return row;
    });
    const cols = [];
    rows.forEach(r => Object.keys(r).forEach(k => { if (cols.indexOf(k) < 0) cols.push(k); }));
    return toCsv(rows, cols);
  }

  let downloadsNs = null;
  if (window.claude && typeof window.claude.use === "function") {
    window.claude.use("downloads").then(ns => { downloadsNs = ns; }).catch(() => { downloadsNs = null; });
  }
  async function saveFile(filename, text, status) {
    if (downloadsNs) {
      try { await downloadsNs.save({ filename: filename, data: text }); status.textContent = t("saved", { f: filename }); return; }
      catch (e) { if (e && e.code === "declined") { status.textContent = t("cancelled"); return; } }
    }
    try {
      const url = URL.createObjectURL(new Blob([text], { type: filename.endsWith(".csv") ? "text/csv" : "application/json" }));
      const a = el("a", { href: url, download: filename });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      status.textContent = t("downloaded", { f: filename });
    } catch (e) { status.textContent = t("noDownload"); }
  }

  function showData() {
    let armed = false;
    view(() => {
      const records = Store.all().sort((a, b) => (a.startedAt < b.startedAt ? -1 : 1));
      const status = el("div", { class: "setup-info", "aria-live": "polite" });
      const stamp = new Date().toISOString().slice(0, 10);
      const rows = records.map(r => el("tr", {}, [
        el("td", { text: r.participantId }), el("td", { text: String(r.session) }),
        el("td", { text: condLabel(r.conditionId) + (r.demo ? " (" + t("short") + ")" : "") }),
        el("td", { text: (r.language || "").toUpperCase() }),
        el("td", { text: r.startedAt.replace("T", " ").slice(0, 16) }),
        el("td", {}, [el("span", { class: "state " + (r.completed ? "ok" : r.aborted ? "bad" : "warn"), text: r.completed ? t("stateDone") : r.aborted ? t("stateStopped") : t("stateIncomplete") })]),
        el("td", { class: "num", text: accuracy(r, "training") }),
        el("td", { class: "num", text: accuracy(r, r.session === 1 ? "test_immediate" : "test_delayed") }),
        el("td", { class: "num", text: r.delayDays === null || r.delayDays === undefined ? "" : r.delayDays.toFixed(1) })
      ]));
      const table = records.length ? el("div", { class: "table-wrap" }, [el("table", {}, [
        el("thead", {}, [el("tr", {}, ["thCode", "thSession", "thCond", "thLang", "thStarted", "thState", "thTraining", "thTest", "thDelay"].map(h => el("th", { text: t(h) })))]),
        el("tbody", {}, rows)
      ])]) : el("p", { class: "empty", text: t("empty") });

      const delBtn = el("button", { class: "btn danger", type: "button", text: armed ? t("deleteConfirm", { n: records.length }) : t("deleteAll"), onclick: () => {
        if (!armed) { armed = true; delBtn.textContent = t("deleteConfirm", { n: records.length }); return; }
        armed = false; Store.clear(); currentRender();
      } });
      const copyBtn = el("button", { class: "btn", type: "button", text: t("copyAll"), onclick: () => {
        const text = JSON.stringify(Store.all(), null, 2);
        const done = () => { status.textContent = t("copied"); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, status));
        else fallbackCopy(text, status);
      } });
      const none = !records.length;
      return el("div", { class: "screen data" }, [
        el("p", { class: "eyebrow", text: t("expEyebrow") }),
        el("h1", { text: t("dataTitle") }),
        el("p", { class: "lead", text: t("dataCount", { n: records.length }) }),
        table,
        el("h2", { text: t("exportTitle") }),
        el("div", { class: "export-grid" }, [
          el("button", { class: "btn", type: "button", disabled: none, text: t("expTrials"), onclick: () => saveFile("trials_" + stamp + ".csv", exportTrials(Store.all()), status) }),
          el("button", { class: "btn", type: "button", disabled: none, text: t("expAnswers"), onclick: () => saveFile("questionnaires_" + stamp + ".csv", exportAnswers(Store.all()), status) }),
          el("button", { class: "btn", type: "button", disabled: none, text: t("expSessions"), onclick: () => saveFile("sessions_" + stamp + ".csv", exportSessions(Store.all()), status) }),
          el("button", { class: "btn", type: "button", disabled: none, text: t("expAll"), onclick: () => saveFile("all_data_" + stamp + ".json", JSON.stringify(Store.all(), null, 2), status) }),
          copyBtn
        ]),
        status,
        el("div", { class: "actions" }, [delBtn, el("button", { class: "btn primary", type: "button", text: t("back"), onclick: showSetup })])
      ]);
    }, true);
  }
  function fallbackCopy(text, status) {
    const ta = el("textarea", { class: "field copy-area", rows: "6", readonly: true });
    ta.value = text;
    status.replaceChildren(el("span", { text: t("copyBlocked") }), ta);
    ta.focus(); ta.select();
  }

  // ===========================================================================
  // Start
  // ===========================================================================
  $("#reset-view").addEventListener("click", () => scene && scene.resetView());
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.getAttribute("data-lang"))));

  function start() {
    applyStatic();
    if (!window.THREE) {
      view(() => el("div", { class: "screen" }, [el("h2", { text: t("no3dTitle") }), el("p", { text: t("no3dBody") })]));
      return;
    }
    scene = window.StudyScene.createScene($("#viewport"), $("#overlay"), CFG, { tr: tr, t: t });
    showSetup();
  }

  // Exposed for automated tests.
  window.__study = { drawSets: drawSets, taskPool: taskPool, suggestedCondition: suggestedCondition, store: Store, exportTrials: exportTrials, exportAnswers: exportAnswers, exportSessions: exportSessions, setLang: setLang };
  start();
})();
