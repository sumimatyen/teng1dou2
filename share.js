// 「分享給朋友」 block for the end screen of each game (main site, transcribe, native).
// Uses the phone's share sheet when there is one, otherwise copies the link.
// The one-line intro is shown on screen and sent with the link; 简体 visitors get it converted by script.js.
// Hidden in kiosk mode (the booth tablet shouldn't share itself).
window.shareSection = (() => {
  "use strict";
  const LINES = {
    main: { zh: "聽得懂，寫得出來嗎？用幾分鐘試試看廣東話。", en: "Can you write down Cantonese you hear? Try it in a few minutes." },
    transcribe: { zh: "聽幾個廣東話詞，用你會的任何方法寫下來。", en: "Hear a few Cantonese words and write them down any way you can." },
    native: { zh: "六個人唸同樣六個字，你聽得出誰是母語者嗎？", en: "Six people say the same six syllables. Can you tell who's a native speaker?" }
  };
  const COPY = {
    zh: { title: "分享給朋友", btn: "分享", copied: "已複製連結，可以貼給朋友了。", fail: "複製不了，請手動複製：" },
    en: { title: "Share with friends", btn: "Share", copied: "Link copied. Paste it to a friend.", fail: "Couldn't copy. Copy it yourself:" }
  };
  const kiosk = () => { try { return !!sessionStorage.getItem("teng1dou2:kiosk"); } catch (e) { return false; } };
  return function shareSection(page) {
    if (kiosk()) return null;
    const lang = (document.documentElement.lang || "").startsWith("en") ? "en" : "zh";
    const L = COPY[lang];
    const url = location.origin + location.pathname.replace(/index\.html$/, "");
    const line = document.createElement("p"); line.textContent = LINES[page][lang];
    const status = document.createElement("p"); status.className = "muted"; status.setAttribute("aria-live", "polite");
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn solid"; btn.textContent = L.btn;
    btn.addEventListener("click", async () => {
      const text = line.textContent; // already converted to 简体 if that's on
      if (navigator.share) {
        try { await navigator.share({ title: document.title, text, url }); return; }
        catch (e) { if (e && e.name === "AbortError") return; }
      }
      try { await navigator.clipboard.writeText(text + " " + url); status.textContent = L.copied; }
      catch (e) { status.textContent = L.fail + " " + url; }
    });
    const h = document.createElement("h3"); h.textContent = L.title;
    const sec = document.createElement("section"); sec.className = "panel mirror share";
    sec.append(h, line, btn, status);
    return sec;
  };
})();

// 「還想玩嗎？」 block: links to the other games (with the same one-line intros) plus the recording page.
window.moreGames = (() => {
  "use strict";
  const GAMES = [
    { key: "main", href: "./", name: { zh: "識聽識講，唔識寫", en: "Can hear it, can't write it" }, line: { zh: "五個小步驟，試試看寫下聽到的廣東話。", en: "Five short steps: try writing down the Cantonese you hear." } },
    { key: "transcribe", href: "transcribe.html", name: { zh: "聽一聽，寫下來", en: "Listen, then write it down" }, line: { zh: "聽幾個廣東話詞，用你會的任何方法寫下來。", en: "Hear a few Cantonese words and write them down any way you can." } },
    { key: "native", href: "native.html", name: { zh: "像不像母語者？", en: "Native or not?" }, line: { zh: "六個人唸同樣六個字，你聽得出誰是母語者嗎？", en: "Six people say the same six syllables. Can you tell who's a native speaker?" } },
    { key: "record", href: "record.html", name: { zh: "幫我錄個音", en: "Record your voice" }, line: { zh: "錄幾個廣東話詞，不會廣東話也可以。", en: "Record a few Cantonese words. No Cantonese needed." } }
  ];
  const T = { zh: "還想玩嗎？", en: "Want to play more?" };
  // games not linked from the others yet (the main site is still being finalised)
  const HIDE = new Set(["main"]);
  return function moreGames(page) {
    const lang = (document.documentElement.lang || "").startsWith("en") ? "en" : "zh";
    const sec = document.createElement("section"); sec.className = "panel quiet more-games";
    const h = document.createElement("h3"); h.textContent = T[lang]; sec.append(h);
    const list = document.createElement("div"); list.className = "more-links";
    for (const g of GAMES) {
      if (g.key === page || HIDE.has(g.key)) continue;
      const a = document.createElement("a"); a.className = "game-link"; a.href = g.href;
      const n = document.createElement("strong"); n.textContent = g.name[lang] + " →";
      const l = document.createElement("span"); l.textContent = g.line[lang];
      a.append(n, l); list.append(a);
    }
    sec.append(list);
    return sec;
  };
})();
