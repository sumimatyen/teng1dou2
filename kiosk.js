// Kiosk mode for a tablet at the exhibition booth.
// Turn on by opening any page with ?kiosk=1 (stays on in that browser tab; ?kiosk=0 turns it off).
// After IDLE seconds untouched, a prompt asks whether anyone is still there; with no answer within
// GRACE seconds, the site goes back to the start with a fresh session, default language and 繁體,
// so the next visitor doesn't continue someone else's run (and their answers aren't mixed together).
// Optional: ?idle=90 changes the idle time (seconds). Loaded on index, transcribe and native pages,
// not on record.html (a reset there could cut off an upload).
(() => {
  "use strict";
  const KEY = "teng1dou2:kiosk";
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  const q = new URLSearchParams(location.search);
  if (q.get("kiosk") === "1") ss.set(KEY, q.get("idle") && +q.get("idle") > 9 ? q.get("idle") : "60");
  if (q.get("kiosk") === "0") ss.del(KEY);
  const on = ss.get(KEY);
  if (!on) return;

  const IDLE = +on * 1000;
  const GRACE = 15;
  const COPY = {
    zh: { q: "還有人在嗎？", body: n => `沒有人操作的話，${n} 秒後會回到開頭，給下一位觀眾。`, stay: "我還在", reset: "重新開始" },
    en: { q: "Still there?", body: n => `If nobody touches the screen, this goes back to the start in ${n} seconds for the next visitor.`, stay: "I'm still here", reset: "Start over" }
  };
  const lang = () => ((document.documentElement.lang || "").startsWith("en") ? "en" : "zh");

  let dirty = false;      // nothing to reset until someone has touched the page
  let timer = null, tick = null, box = null;

  function reset() {
    try { localStorage.removeItem("lang"); localStorage.removeItem("teng1dou2:script"); } catch (e) {}
    location.href = "./";
  }
  function close() {
    clearInterval(tick); tick = null;
    box?.remove(); box = null;
    arm();
  }
  function prompt() {
    if (!dirty) return arm();
    const L = COPY[lang()];
    let n = GRACE;
    const p = document.createElement("p");
    const stay = Object.assign(document.createElement("button"), { type: "button", className: "btn solid wide", textContent: L.stay });
    const again = Object.assign(document.createElement("button"), { type: "button", className: "btn ghost wide", textContent: L.reset });
    stay.addEventListener("click", e => { e.stopPropagation(); close(); });
    again.addEventListener("click", reset);
    const h = document.createElement("h2"); h.textContent = L.q; h.style.marginTop = "0";
    const inner = document.createElement("div");
    inner.style.cssText = "background:#fff;padding:1.5rem 1.25rem;max-width:22rem;width:calc(100% - 2.5rem);border-top:3px solid var(--jade, #13705F)";
    again.style.marginTop = "0.5rem";
    inner.append(h, p, stay, again);
    box = document.createElement("div");
    box.setAttribute("role", "alertdialog"); box.setAttribute("aria-label", L.q);
    box.style.cssText = "position:fixed;inset:0;background:rgba(24,37,42,0.55);display:grid;place-items:center;z-index:50";
    box.append(inner);
    document.body.append(box);
    const paint = () => { p.textContent = L.body(n); };
    paint();
    stay.focus();
    tick = setInterval(() => { n--; if (n <= 0) reset(); else paint(); }, 1000);
  }
  function arm() {
    clearTimeout(timer);
    if (!box) timer = setTimeout(prompt, IDLE);
  }
  ["pointerdown", "keydown", "input", "scroll", "touchstart"].forEach(ev =>
    addEventListener(ev, () => { if (box) return; dirty = true; arm(); }, { passive: true, capture: true }));
  arm();
})();
