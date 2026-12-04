/* audio.js
 * Efectos de sonido sintetizados (sin archivos externos) + envoltorio de
 * Text-to-Speech para pronunciar kana. Expone window.KanaAudio.
 */
(function (global) {
  "use strict";

  var ctx = null;
  function getCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

  function tone(freq, startTime, duration, type, peakGain) {
    var c = getCtx();
    if (!c) return;
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.18, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  var enabled = true;
  function setEnabled(v) { enabled = !!v; }
  function isEnabled() { return enabled; }

  function playCorrect() {
    if (!enabled) return;
    var c = getCtx();
    if (!c) return;
    var t = c.currentTime;
    tone(880, t, 0.11, "sine", 0.16);
    tone(1318.5, t + 0.08, 0.16, "sine", 0.14);
  }

  function playIncorrect() {
    if (!enabled) return;
    var c = getCtx();
    if (!c) return;
    var t = c.currentTime;
    tone(220, t, 0.16, "triangle", 0.12);
    tone(185, t + 0.09, 0.2, "triangle", 0.1);
  }

  function playTap() {
    if (!enabled) return;
    var c = getCtx();
    if (!c) return;
    tone(520, c.currentTime, 0.05, "sine", 0.06);
  }

  function playMilestone() {
    if (!enabled) return;
    var c = getCtx();
    if (!c) return;
    var t = c.currentTime;
    [659.3, 830.6, 987.8, 1318.5].forEach(function (f, i) {
      tone(f, t + i * 0.09, 0.18, "sine", 0.13);
    });
  }

  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "ja-JP";
      u.rate = 0.75;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  global.KanaAudio = {
    setEnabled: setEnabled,
    isEnabled: isEnabled,
    playCorrect: playCorrect,
    playIncorrect: playIncorrect,
    playTap: playTap,
    playMilestone: playMilestone,
    speak: speak
  };
})(window);
