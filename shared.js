// Shared helpers for record.html and transcribe.html: audio playback with machine-voice fallback,
// and sending rows to the Google Sheet. (index.html has its own copy inside app.js.)
window.T2 = (() => {
  "use strict";
  const S = window.SITE;

  // ── audio ──
  const avail = {};
  let current = null;
  let hkVoice = null;
  const findVoice = () => {
    if (!("speechSynthesis" in window)) return null;
    return speechSynthesis.getVoices().find(v => /^(zh[-_]HK|yue)/i.test(v.lang)) || null;
  };
  if ("speechSynthesis" in window) {
    hkVoice = findVoice();
    speechSynthesis.addEventListener?.("voiceschanged", () => { hkVoice = findVoice(); });
  }
  const url = id => `audio/${id}.${S.audioExt}`;

  function checkFile(id) {
    if (avail[id]) return Promise.resolve(avail[id]);
    return fetch(url(id), { method: "HEAD", cache: "no-store" })
      .then(r => (r.ok ? "file" : "missing"))
      .catch(() => "missing")
      .then(r => (avail[id] = r));
  }

  function stop() {
    if (!current) return;
    current.stop();
    current.onDone?.();
    current = null;
  }

  // Resolves to "file", "tts" or "none" so the caller can label the button.
  async function play(id, ttsText, onDone) {
    stop();
    const st = await checkFile(id);
    const done = () => { if (current?.id === id) { current = null; onDone?.(); } };
    if (st === "file") {
      const a = new Audio(url(id));
      current = { id, stop: () => { a.pause(); a.currentTime = 0; }, onDone };
      a.addEventListener("ended", done);
      a.addEventListener("error", done);
      a.play().catch(done);
      return "file";
    }
    if (ttsText && hkVoice) {
      const u = new SpeechSynthesisUtterance(ttsText);
      u.voice = hkVoice; u.lang = hkVoice.lang; u.rate = 0.8;
      u.onend = done; u.onerror = done;
      current = { id, stop: () => speechSynthesis.cancel(), onDone };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      return "tts";
    }
    onDone?.();
    return "none";
  }

  async function source(id, ttsText) {
    const st = await checkFile(id);
    if (st === "file") return "file";
    return ttsText && hkVoice ? "tts" : "none";
  }

  // ── saving ──
  function save(row) {
    if (!S.saveEndpoint) return;
    try {
      fetch(S.saveEndpoint, {
        method: "POST", mode: "no-cors", keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(row)
      }).catch(() => {});
    } catch (e) { /* offline */ }
  }

  const newSession = () => Math.random().toString(36).slice(2, 10);

  return { play, stop, source, checkFile, save, newSession };
})();
