// Project intro ("關於") button in the header + credit/contact footer, shared by all pages.
// Follows the page language: each page sets <html lang>, and this re-renders when it changes.
(() => {
  "use strict";
  const EMAIL = "111506025@g.nccu.edu.tw";
  const COPY = {
    zh: {
      btn: "關於",
      title: "關於這個計畫",
      close: "關閉",
      body: [
        "在海外長大的粵語家庭小孩、正在學廣東話的人，常常說自己「識聽唔識講」：聽得懂，不會說。",
        "這個企劃中，我們聚焦在「識聽識講，唔識寫」。廣東話口語有自己的用字，也有粵拼這類拼音方案，但港澳學校教的是書面中文，一般不教口語怎麼寫，也不教粵拼。就算是母語者，也常常說得出、寫不出。對不會廣東話的人來說，要用熟悉的注音或拼音寫下一個聽到的聲音，就更難了。",
        "寫不出來的時候，人們常常會拿自己熟悉的文字去描述這個聲音。那麼，當有人說某個寫法、某個讀音才算標準時，又會想到「標準」是誰定的嗎？",
        "這是陳巽熙在國立政治大學「跨域總整與專題實踐」課程的期末策展作品，也是校學士「語言與社會文化意義專長」總整專題的一部分，於 X.EDU 展覽（2026 年 12 月 18 至 20 日）展出。",
        "這是課程作品，不是經過倫理審查的正式學術研究。網站收集的答案和錄音都是匿名的，只用於展覽和這門課的專題報告；錄音只會在你同意的範圍內使用。",
        "想撤回資料，或有任何問題，歡迎來信："
      ],
      page: {
        record: "這一頁收集不同的人怎麼說同一組詞，包括母語者、學習者，以及完全不會廣東話的人。",
        transcribe: "這一頁請你聽幾個廣東話詞，用你想得到的任何方法寫下來，看看同一個聲音會被寫成多少種樣子。",
        native: "這一頁請你聽幾個人唸同樣六個字，憑感覺判斷誰像母語者，再看看你是用什麼來判斷的。"
      },
      credit: "陳巽熙（Vera Chan）",
      school: "國立政治大學",
      contact: "聯絡：",
      updated: "最後更新：",
      method: "網站上的錄音由參與者用自己的手機或電腦錄製上傳，音質不一。本計畫沒有經過 Praat 等專業語音分析，對聲調和發音的判斷都是用耳朵聽的主觀判斷。",
      sep: "｜"
    },
    en: {
      btn: "About",
      title: "About this project",
      close: "Close",
      body: [
        "Children who grow up abroad in Cantonese-speaking families, and people learning Cantonese, often describe themselves as 識聽唔識講: 'I can understand it, but I can't speak it.'",
        "This project focuses on 識聽識講，唔識寫: 'I can understand it and speak it, but I can't write it.' Spoken Cantonese has its own written characters and romanizations such as Jyutping, but schools in Hong Kong and Macau teach standard written Chinese, and generally teach neither how to write spoken Cantonese nor Jyutping. Even native speakers can often say something they can't write down. For people who don't speak Cantonese, writing down a sound with the zhuyin or pinyin they know is harder still.",
        "When people can't write a sound, they often describe it with whatever script they know. So when someone says one spelling or pronunciation is the standard, do we stop to ask who set that 'standard'?",
        "This is Vera Chan's end-of-term exhibition piece for the course 'Interdisciplinary Capstone and Project Practice' at National Chengchi University, part of a capstone project in the Interdisciplinary Bachelor's Program (Language and Sociocultural Meanings). It is shown at the X.EDU exhibition, 18–20 December 2026.",
        "This is a course project, not a formal academic study with ethics review. Answers and recordings collected here are anonymous and used only for the exhibition and this course's project report; recordings are used only as far as you agreed.",
        "To withdraw your data, or with any questions, email:"
      ],
      page: {
        record: "This page collects how different people say the same set of words: native speakers, learners, and people who don't speak Cantonese at all.",
        transcribe: "This page asks you to listen to a few Cantonese words and write them down however you can, to see how many ways the same sound gets written.",
        native: "This page plays several people saying the same six syllables. Judge who sounds native, then see what you based that on."
      },
      credit: "Vera Chan (陳巽熙)",
      school: "National Chengchi University",
      contact: "Contact: ",
      updated: "Last updated: ",
      method: "Recordings on this site were made and uploaded by participants on their own devices, so their quality varies. This project has not used professional phonetic analysis (such as Praat); all judgements about tones and sounds are subjective, made by ear.",
      sep: " | "
    }
  };
  const lang = () => (document.documentElement.lang || "").startsWith("en") ? "en" : "zh";
  const t = () => COPY[lang()];

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "class") n.className = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k != null && n.append(k));
    return n;
  }
  const mail = () => el("a", { href: "mailto:" + EMAIL }, EMAIL);
  // GitHub Pages sends the publish time as Last-Modified, which the browser exposes here.
  const updated = (() => {
    const d = new Date(document.lastModified);
    if (isNaN(d)) return "";
    const p = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  })();

  // header button, placed before the language toggle
  const bar = document.querySelector(".bar-inner");
  const langBtn = document.getElementById("langBtn");
  const btn = el("button", { type: "button", class: "about-btn", "aria-expanded": "false", "aria-controls": "aboutPanel" });
  bar.insertBefore(btn, langBtn);

  // panel that drops down under the header
  const panel = el("div", { id: "aboutPanel", class: "about-panel", hidden: "" });
  document.querySelector(".bar").append(panel);
  const toggle = open => {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) panel.querySelector(".about-close")?.focus();
  };
  btn.addEventListener("click", () => toggle(panel.hidden));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { toggle(false); btn.focus(); } });

  const foot = document.querySelector(".site-foot");

  function render() {
    const L = t();
    btn.textContent = L.btn;
    const ps = L.body.map((p, i) => el("p", null, p, i === L.body.length - 1 ? [" ", mail()] : null));
    const pageLine = L.page[document.body.dataset.page];
    if (pageLine) ps.splice(3, 0, el("p", { class: "about-page" }, pageLine));
    panel.replaceChildren(el("div", { class: "about-inner" },
      el("h2", null, L.title), ...ps,
      el("button", { type: "button", class: "about-close", onclick: () => { toggle(false); btn.focus(); } }, L.close)));
    if (foot) foot.replaceChildren(
      el("span", { class: "foot-credit" }, L.credit, L.sep, L.school),
      el("span", { class: "foot-contact" }, L.contact, mail()),
      updated ? el("span", { class: "foot-updated" }, L.updated, updated) : null,
      el("span", { class: "foot-method" }, L.method));
  }
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
})();
