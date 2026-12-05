/* state.js
 * Persistencia en localStorage: preferencias, progreso por carácter,
 * racha diaria y meta de práctica. Expone window.KanaState.
 */
(function (global) {
  "use strict";

  var PREFS_KEY = "kanaDojoPrefs";
  var PROGRESS_KEY = "kanaDojoProgress";
  var ACTIVITY_KEY = "kanaDojoActivity";
  var GOAL_PRESETS = [10, 15, 20, 30, 50];
  var MAX_HISTORY_DAYS = 120;

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); return true; } catch (e) { return false; } }

  function parseOr(raw, fallback) {
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  /* ---------- prefs ---------- */
  function loadPrefs() {
    var def = {
      lang: "es", mode: "choice", selection: ["hira:vowels", "hira:ka"], sound: true,
      wordSub: "write", drawTarget: "chars", drawGuide: "trace"
    };
    return Object.assign(def, parseOr(safeGet(PREFS_KEY), {}));
  }
  var prefs = loadPrefs();
  function savePrefs() { safeSet(PREFS_KEY, JSON.stringify(prefs)); }

  /* ---------- progress (mastery per character) ---------- */
  var progress = parseOr(safeGet(PROGRESS_KEY), {});
  function saveProgress() { safeSet(PROGRESS_KEY, JSON.stringify(progress)); }
  function getStat(key) { return progress[key] || { correct: 0, wrong: 0 }; }
  function accuracy(s) { return s.correct / Math.max(1, s.correct + s.wrong); }
  function masteryLevel(key) {
    var s = getStat(key);
    var attempts = s.correct + s.wrong;
    if (attempts === 0) return "none";
    if (s.correct >= 3 && accuracy(s) >= 0.8) return "mastered";
    return "learning";
  }
  function recordAnswer(key, isCorrect) {
    var s = getStat(key);
    if (isCorrect) s.correct++; else s.wrong++;
    progress[key] = s;
    saveProgress();
    bumpActivity();
  }
  function resetProgress() { progress = {}; saveProgress(); }

  /* ---------- activity: racha + meta diaria ---------- */
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function prevDay(dateStr) {
    var parts = dateStr.split("-").map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var activity = parseOr(safeGet(ACTIVITY_KEY), {});
  if (!activity.history) activity.history = {};
  if (!activity.goal) activity.goal = GOAL_PRESETS[1];

  function saveActivity() {
    var days = Object.keys(activity.history).sort();
    if (days.length > MAX_HISTORY_DAYS) {
      days.slice(0, days.length - MAX_HISTORY_DAYS).forEach(function (d) { delete activity.history[d]; });
    }
    safeSet(ACTIVITY_KEY, JSON.stringify(activity));
  }
  function bumpActivity() {
    var t = todayStr();
    activity.history[t] = (activity.history[t] || 0) + 1;
    saveActivity();
  }
  function computeStreak() {
    var today = todayStr();
    var goal = activity.goal;
    var streak = 0;
    var cursor;
    if ((activity.history[today] || 0) >= goal) {
      streak = 1;
      cursor = prevDay(today);
    } else {
      cursor = prevDay(today);
    }
    var guard = 0;
    while ((activity.history[cursor] || 0) >= goal && guard < MAX_HISTORY_DAYS) {
      streak++;
      cursor = prevDay(cursor);
      guard++;
    }
    return streak;
  }
  function todayCount() { return activity.history[todayStr()] || 0; }
  function getGoal() { return activity.goal; }
  function cycleGoal() {
    var idx = GOAL_PRESETS.indexOf(activity.goal);
    activity.goal = GOAL_PRESETS[(idx + 1) % GOAL_PRESETS.length];
    saveActivity();
    return activity.goal;
  }

  global.KanaState = {
    GOAL_PRESETS: GOAL_PRESETS,
    prefs: prefs,
    savePrefs: savePrefs,
    getStat: getStat,
    accuracy: accuracy,
    masteryLevel: masteryLevel,
    recordAnswer: recordAnswer,
    resetProgress: resetProgress,
    todayStr: todayStr,
    computeStreak: computeStreak,
    todayCount: todayCount,
    getGoal: getGoal,
    cycleGoal: cycleGoal
  };
})(window);
