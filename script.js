// 简体 toggle: the site is written in Traditional Chinese (Taiwan); when a visitor picks 简体,
// every Chinese string on the page is converted on the fly with OpenCC (Taiwan phrases → mainland).
// The converter (vendor/opencc-t2cn.js, ~110 KB) only loads for visitors who pick 简体.
// Load this right after content.js on every page.
(() => {
  const KEY = "teng1dou2:script";
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  let want = get() === "hans";
  const isZh = () => !(document.documentElement.lang || "zh").startsWith("en");
  window.HANS = { on: () => want && isZh() };

  let conv = null;
  const SRC = "vendor/opencc-t2cn.js";
  function load() {
    return new Promise(res => {
      if (window.OpenCC) return res();
      const s = document.createElement("script"); s.src = SRC; s.onload = res; document.head.append(s);
    });
  }
  // Words where the phone or WeChat uses a different mainland name than OpenCC's default pick
  const PRE = [["資料伺服器", "数据服务器"], ["資料", "资料"], ["下載項目", "下载"], ["檔案", "文件"], ["壓縮檔", "压缩包"], ["音檔", "音频文件"]];
  // swap them for placeholder characters OpenCC leaves alone, then put the mainland word back
  const pre = str => PRE.reduce((x, [a], i) => x.split(a).join(String.fromCharCode(0xE000 + i)), str);
  const post = str => PRE.reduce((x, [, b], i) => x.split(String.fromCharCode(0xE000 + i)).join(b), str);
  const C = str => post(conv(pre(str))).replace(/「/g, "“").replace(/」/g, "”").replace(/『/g, "‘").replace(/』/g, "’");
  const HAN = /[㐀-鿿「」『』]/;
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  function convertTree(root) {
    if (!conv || !HANS.on()) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.currentNode; n; n = w.nextNode()) {
      if (n.nodeType !== 3 || !HAN.test(n.nodeValue)) continue;
      const p = n.parentElement;
      if (!p || p.closest("script,style,textarea,[data-noconv]")) continue;
      const v = C(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v;
    }
    const els = root.nodeType === 1 ? [root, ...root.querySelectorAll("*")] : [];
    for (const e of els) for (const a of ATTRS) {
      const v = e.getAttribute(a); if (v && HAN.test(v)) { const c = C(v); if (c !== v) e.setAttribute(a, c); }
    }
    if (HAN.test(document.title)) { const t = C(document.title); if (t !== document.title) document.title = t; }
  }
  function fixLang() {
    const l = document.documentElement.lang;
    if (HANS.on() && l !== "zh-Hans-CN") document.documentElement.lang = "zh-Hans-CN";
    if (!want && l === "zh-Hans-CN") document.documentElement.lang = "zh-Hant-TW";
  }

  // button, before the 中／EN toggle (hidden while the page is in English)
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "lang"; btn.id = "scriptBtn"; btn.dataset.noconv = "";
  function paint() {
    btn.hidden = !isZh();
    btn.textContent = want ? "繁" : "简";
    btn.setAttribute("aria-label", want ? "切換到繁體中文" : "切换到简体中文");
  }
  btn.addEventListener("click", async () => {
    want = !want; set(want ? "hans" : "hant");
    if (want) { await load(); conv = conv || OpenCC.Converter({ from: "twp", to: "cn" }); fixLang(); convertTree(document.body); paint(); }
    else location.reload(); // the pages re-render from the Traditional copy
  });
  function mount() {
    const lb = document.getElementById("langBtn");
    if (lb && !btn.isConnected) lb.parentNode.insertBefore(btn, lb);
    paint();
  }

  new MutationObserver(muts => {
    if (!conv || !HANS.on()) return;
    for (const m of muts) {
      if (m.type === "characterData") convertTree(m.target.parentNode || document.body);
      else if (m.type === "attributes") convertTree(m.target);
      else m.addedNodes.forEach(n => convertTree(n.nodeType === 1 ? n : n.parentNode || document.body));
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  new MutationObserver(() => { fixLang(); paint(); if (conv && HANS.on()) convertTree(document.body); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  if (want) {
    // load the converter before the page script runs, so Traditional text never flashes
    document.write('<script src="' + SRC + '"><\/script>');
    document.write('<script>window.HANS._init()<\/script>');
  }
  HANS._init = () => { conv = OpenCC.Converter({ from: "twp", to: "cn" }); };
  document.addEventListener("DOMContentLoaded", () => { mount(); fixLang(); convertTree(document.body); });
  if (document.readyState !== "loading") mount();
})();
