(() => {
  "use strict";
  const S = window.SITE;
  const T2 = window.T2;

  const COPY = {
    zh: {
      title: "識聽識講，唔識寫｜聽寫",
      langBtn: "EN",
      introTitle: "聽一聽，寫下來",
      introBody: "你會聽到幾個廣東話詞。完全不會廣東話也很歡迎。用任何你想得到的方法寫下來：注音、同音字、拼音、英文字母都可以。沒有標準答案，請發揮創意和想象。",
      levelQ: "你和廣東話的關係？（可不填）",
      step1Q: "你有參加過 Step 1（錄音）嗎？",
      step1: { yes: "有", no: "沒有" },
      step1Required: "請先選擇有沒有參加過 Step 1。",
      levels: { none: "完全不會", learning: "正在學", native: "母語／會說" },
      romQ: "你對粵語拼音的掌握程度？（可不填）",
      romLevels: { "1": "完全不會", "2": "看過一點", "3": "會一些", "4": "大致會", "5": "完全掌握" },
      romSysQ: "你會哪些拼音系統？（可複選）",
      romSys: { jyutping: "粵拼 Jyutping", yale: "耶魯 Yale", ile: "教院拼音", gz: "廣州話拼音方案", other: "其他" },
      romOtherPh: "其他是哪一種？（可不填）",
      consent: "我同意匿名保存我寫的內容，作為這個研究的資料。不會記錄名字或任何身分資訊。",
      required: "請先勾選同意。",
      sound: "請開聲音或戴耳機。",
      start: "開始",
      play: "播放",
      again: "再聽一次",
      machine: "暫用機器語音",
      heard: s => `你聽到的是說話者 ${s}`,
      fromPlace: o => `（${o}）`,
      jpLabel: "香港廣播標準粵拼",
      unclear: "聽不清楚？",
      switchVoice: "換一個聲音",
      skipWord: "跳過這個詞",
      noOther: "沒有其他聲音了",
      others: "聽其他人怎麼說：",
      starNote: "*說話者原本寫「國語」或「中文」，這裡統一寫成「華語」。",
      missing: "錄音待補",
      ph: "寫下你聽到的音",
      soundQ: "寫你聽到的「音」",
      soundHint: "粵拼、注音、諧音、英文字母都可以。例如「多謝」可以寫成 do ze、都姐、ㄉㄛ ㄗㄝ。",
      soundHint2: "會說廣東話也一樣：寫耳朵聽到的，不是心裡知道的字。就像「我們是快樂的好兒童」聽起來是「鵝滿是快烙滴好耳痛」。",
      ziQ: "你覺得是哪個字？（可略過）",
      ziPh: "例如：多謝",
      yourZi: "你猜的字",
      methodQ: "你主要用了什麼方法？（可不選）",
      methods: { zhuyin: "注音", hanzi: "同音字", pinyin: "漢語拼音", english: "英文拼法", jyutping: "粵拼", mixed: "混著用", other: "其他" },
      submit: "送出，看答案",
      empty: "先寫點什麼，寫不出來就寫「？」",
      yours: "你寫的",
      next: "下一個",
      finish: "看結果",
      counter: (n, t) => `${n} / ${t}`,
      doneTitle: "寫完了，謝謝！",
      doneBody: "你剛才寫下的，會和其他人的寫法放在一起看：同一個聲音，大家用了哪些文字系統去抓它？",
      thoughtsTitle: "有什麼想法？",
      thoughtsBody: "哪個詞最難寫？寫的時候在想什麼？什麼都可以。（可不填）",
      thoughtsPh: "寫點什麼……",
      thoughtsSend: "送出",
      thoughtsThanks: "收到了，謝謝！",
      toRecord: "也來錄自己的聲音（不會廣東話也可以）",
      toMain: "回到主網站"
    },
    en: {
      title: "Can hear it, can say it, can't write it | Transcription",
      langBtn: "中",
      introTitle: "Listen, then write it down",
      introBody: "You'll hear a few Cantonese words. You're welcome here even if you don't speak any Cantonese. Write each one down any way you can: zhuyin, similar-sounding characters, pinyin, English spelling. There's no right answer, so get creative.",
      levelQ: "How well do you know Cantonese? (optional)",
      step1Q: "Did you take part in Step 1 (recording)?",
      step1: { yes: "Yes", no: "No" },
      step1Required: "Please say whether you took part in Step 1 first.",
      levels: { none: "Not at all", learning: "Learning it", native: "Native/fluent" },
      romQ: "How well do you know Cantonese romanisation? (optional)",
      romLevels: { "1": "Not at all", "2": "Seen a little", "3": "Some", "4": "Mostly", "5": "Fully" },
      romSysQ: "Which systems do you know? (pick any)",
      romSys: { jyutping: "Jyutping", yale: "Yale", ile: "ILE romanisation (教院)", gz: "Guangdong Romanisation", other: "Other" },
      romOtherPh: "Which other one? (optional)",
      consent: "I agree that what I write is saved anonymously as data for this research. No names or identifying details are recorded.",
      required: "Please tick the consent box first.",
      sound: "Turn your sound on or use headphones.",
      start: "Start",
      play: "Play",
      again: "Play again",
      machine: "Machine voice for now",
      heard: s => `You heard speaker ${s}`,
      fromPlace: o => ` (${o})`,
      jpLabel: "Hong Kong broadcast-standard Jyutping",
      unclear: "Can't hear it clearly?",
      switchVoice: "Try another voice",
      skipWord: "Skip this word",
      noOther: "No other voices left",
      others: "Hear how others say it:",
      starNote: "*The speaker wrote 國語 or 中文 (\"Chinese\"); shown here as 華語 (Mandarin) throughout.",
      missing: "Recording to come",
      ph: "Write the sound you hear",
      soundQ: "Write the sound you hear",
      soundHint: "Jyutping, zhuyin, soundalike characters, Latin letters: anything works. For example, 多謝 could be do ze, 都姐 or ㄉㄛ ㄗㄝ.",
      ziQ: "Which Chinese characters do you think it is? (optional)",
      ziPh: "e.g. 多謝",
      yourZi: "Your characters",
      methodQ: "What did you mainly use? (optional)",
      methods: { zhuyin: "Zhuyin", hanzi: "Similar characters", pinyin: "Hanyu Pinyin", english: "English spelling", jyutping: "Jyutping", mixed: "A mix", other: "Other" },
      submit: "Submit and see the answer",
      empty: "Write something first. If you can't, type '?'",
      yours: "Yours",
      next: "Next",
      finish: "Finish",
      counter: (n, t) => `${n} / ${t}`,
      doneTitle: "All done, thank you!",
      doneBody: "What you wrote will be looked at alongside everyone else's: for the same sound, which writing systems did people reach for?",
      thoughtsTitle: "Any thoughts?",
      thoughtsBody: "Which word was hardest? What were you thinking while writing? Anything goes. (Optional)",
      thoughtsPh: "Write something…",
      thoughtsSend: "Send",
      thoughtsThanks: "Got it, thank you!",
      toRecord: "Record your own voice too (no Cantonese needed)",
      toMain: "Back to the main site"
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  // word order is shuffled per visitor so people who stop halfway don't all answer the same first words;
  // the order shown is saved as a "transcribe-order" row
  const list = (a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })(S.transcribeList.slice());
  const state = {
    lang: store.get("lang") === "en" ? "en" : "zh",
    phase: "intro",
    session: T2.newSession(),
    level: "",
    consent: false,
    formError: false,
    step1: "",
    rom: "",
    romSys: [],
    romOther: "",
    idx: 0,
    text: list.map(() => ""),
    method: list.map(() => ""),
    zi: list.map(() => ""), // optional "which characters" box, added 12/5 night
    shown: list.map(() => false),
    emptyError: false,
    thoughts: "",
    thoughtsSent: false
  };
  // ── real recordings (audio/manifest.js) ──
  // Each visitor gets one speaker for every word; if that speaker has no clip for a word,
  // that word uses another speaker. The speaker heard is saved with each answer.
  const CLIPS = window.CLIPS || {};
  const entries = w => CLIPS[w.clip] || [];
  const speakerPool = (() => {
    const count = {};
    list.forEach(w => entries(w).forEach(e => { count[e.s] = (count[e.s] || 0) + 1; }));
    const max = Math.max(0, ...Object.values(count));
    return Object.keys(count).filter(s => count[s] === max); // speakers who cover the most words
  })();
  // someone who plays again on the same device gets a speaker they haven't heard yet (while any are left)
  const heardBefore = (store.get("tr-heard") || "").split(",").filter(Boolean);
  const freshPool = speakerPool.filter(s => !heardBefore.includes(s));
  const drawFrom = freshPool.length ? freshPool : speakerPool;
  state.speaker = drawFrom.length ? drawFrom[Math.floor(Math.random() * drawFrom.length)] : "";
  if (state.speaker) store.set("tr-heard", (freshPool.length ? heardBefore : []).concat(state.speaker).join(","));
  state.used = list.map(w => {
    const es = entries(w);
    return es.find(e => e.s === state.speaker) || es[Math.floor(Math.random() * es.length)] || null;
  });
  state.tried = state.used.map(e => (e ? [e.s] : []));
  const MAX_OTHERS = 10;
  state.othersPick = list.map(() => null);
  state.skipped = list.map(() => false);
  let audio = null;
  function playFile(file, btn) {
    if (audio) { audio.pause(); document.querySelectorAll(".is-playing").forEach(b => b.classList.remove("is-playing")); }
    audio = new Audio(file);
    btn?.classList.add("is-playing");
    const off = () => btn?.classList.remove("is-playing");
    audio.addEventListener("ended", off); audio.addEventListener("error", off);
    audio.play().catch(off);
  }

  const t = () => COPY[state.lang];
  const g = x => x[state.lang];

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) {
      if (k == null || k === false) continue;
      n.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return n;
  }
  function jpEl(str) {
    const span = el("span", { class: "latin", lang: "yue-Latn" });
    str.split(/(\d)/).forEach(part => {
      if (/^\d$/.test(part)) span.append(el("sup", null, part));
      else if (part) span.append(part);
    });
    return span;
  }
  function chips(opts, picked, onPick) {
    return el("div", { class: "chips" }, ...Object.entries(opts).map(([k, label]) =>
      el("button", {
        type: "button", class: "chip" + (picked === k ? " is-on" : ""),
        "aria-pressed": picked === k ? "true" : "false", onclick: () => onPick(k)
      }, label)));
  }
  const save = (step, item, answer) => T2.save({
    session: state.session, lang: window.HANS?.on() ? "zh-Hans" : state.lang, level: state.level,
    step, item, answer: String(answer).slice(0, step === "thoughts" ? 1000 : 200)
  });

  // ── views ──
  function introView() {
    const L = t();
    return [
      el("section", { class: "panel" },
        el("h1", { style: "font-size:var(--s2)" }, L.introTitle),
        el("p", null, L.introBody),
        el("p", { class: "muted" }, L.sound)),
      el("section", { class: "panel" },
        el("fieldset", { class: "choice" },
          el("legend", null, L.levelQ),
          chips(L.levels, state.level, k => { state.level = state.level === k ? "" : k; render(); })),
        el("fieldset", { class: "choice" },
          el("legend", null, L.romQ),
          chips(L.romLevels, state.rom, k => { state.rom = state.rom === k ? "" : k; render(); })),
        state.rom && state.rom !== "1" ? el("fieldset", { class: "choice" },
          el("legend", null, L.romSysQ),
          el("div", { class: "chips" }, ...Object.entries(L.romSys).map(([k, label]) => {
            const on = state.romSys.includes(k);
            return el("button", {
              type: "button", class: "chip" + (on ? " is-on" : ""), "aria-pressed": on ? "true" : "false",
              onclick: () => { state.romSys = on ? state.romSys.filter(x => x !== k) : [...state.romSys, k]; render(); }
            }, label);
          })),
          state.romSys.includes("other") ? el("input", {
            type: "text", class: "rom-other", maxlength: "40", placeholder: L.romOtherPh, value: state.romOther,
            oninput: e => { state.romOther = e.target.value; }
          }) : null) : null,
        el("fieldset", { class: "choice" },
          el("legend", null, L.step1Q, el("span", { class: "req", "aria-hidden": "true" }, " *")),
          chips(L.step1, state.step1, k => { state.step1 = k; if (state.formError === "step1") state.formError = false; render(); })),
        el("label", { class: "consent" },
          el("input", { type: "checkbox", checked: state.consent, onchange: e => { state.consent = e.target.checked; state.formError = false; } }),
          el("span", null, el("strong", null, L.consent))),
        state.formError ? el("p", { class: "rec-status err", style: "margin-top:1rem" }, state.formError === "step1" ? L.step1Required : L.required) : null,
        el("p", { style: "margin-top:1.25rem" },
          el("button", {
            type: "button", class: "btn solid wide",
            onclick: () => {
              if (!state.step1) { state.formError = "step1"; render(); return; }
              if (!state.consent) { state.formError = "consent"; render(); return; }
              save("step1", "transcribe", state.step1); // one row per visitor; join to answers by session
              save("transcribe-order", "words", list.map(w => w.id).join(","));
              if (state.rom) {
                // romanisation: "<1–5>|<systems>", e.g. "4|jyutping+other:IPA". One row per visitor, same as step1.
                const sys = state.rom === "1" ? [] : state.romSys.map(k => k === "other" && state.romOther.trim()
                  ? "other:" + state.romOther.trim().replace(/[|+]/g, " ").slice(0, 40) : k);
                save("romanisation", "transcribe", state.rom + "|" + sys.join("+"));
              }
              state.phase = "words"; render(true);
              setTimeout(() => playCurrent(), 300);
            }
          }, L.start)))
    ];
  }

  function playCurrent(btn) {
    const w = list[state.idx];
    const e = state.used[state.idx];
    if (e) { playFile(e.file, btn); return; }
    btn?.classList.add("is-playing");
    T2.play(w.id, w.hanzi, () => btn?.classList.remove("is-playing"));
  }

  // "Can't hear it clearly?": log a report, then switch to another speaker or skip the word.
  function reportUnclear(i, what) {
    const w = list[i], e = state.used[i];
    save("unclear", w.id + "@" + (e ? e.s : "tts"), what);
  }
  function switchVoice(i) {
    const w = list[i];
    const pool = entries(w).filter(x => !state.tried[i].includes(x.s));
    if (!pool.length) return false;
    reportUnclear(i, "switch");
    const next = pool[Math.floor(Math.random() * pool.length)];
    state.used[i] = next; state.tried[i].push(next.s);
    return true;
  }
  function skipWord(i) {
    reportUnclear(i, "skip");
    state.skipped[i] = true;
    if (i < list.length - 1) { state.idx++; render(true); setTimeout(() => playCurrent(), 300); }
    else { state.phase = "done"; render(true); }
  }

  function speakerInfo(i, w, L) {
    const e = state.used[i];
    if (!e) return null;
    // a random mix of at most 10 other voices, picked once per word so it doesn't reshuffle on re-render
    if (!state.othersPick[i]) {
      const pool = entries(w).filter(x => x.s !== e.s);
      for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
      state.othersPick[i] = pool.slice(0, MAX_OTHERS).sort((a, b) => +a.s.slice(1) - +b.s.slice(1));
    }
    const others = state.othersPick[i];
    return el("div", { class: "speaker-box reveal" },
      el("p", null, el("strong", null, L.heard(e.s)), e.origin ? L.fromPlace(e.origin) : ""),
      others.length ? el("div", { class: "others" },
        el("span", { class: "others-label" }, L.others),
        el("div", { class: "chips" }, ...others.map(x => {
          const b = el("button", { type: "button", class: "chip voice", title: x.origin || "" }, "▶ " + x.s + (x.origin ? "・" + x.origin : ""));
          b.addEventListener("click", () => playFile(x.file, b));
          return b;
        }))) : null,
      [e, ...others].some(x => (x.origin || "").includes("*")) ? el("p", { class: "muted", style: "margin-top:0.5rem;font-size:0.85em" }, L.starNote) : null);
  }

  function wordView() {
    const L = t();
    const i = state.idx;
    const w = list[i];
    const shown = state.shown[i];

    const playBtn = el("button", { type: "button", class: "play" },
      el("span", { class: "icon", "aria-hidden": "true" }), el("span", null, shown ? L.again : L.play));
    playBtn.addEventListener("click", () => playCurrent(playBtn));
    const badge = el("span", { class: "badge" });
    if (!state.used[i]) T2.source(w.id, w.hanzi).then(src => {
      if (src === "tts") badge.textContent = L.machine;
      if (src === "none") { badge.textContent = L.missing; playBtn.disabled = true; }
    });

    const submit = () => {
      const v = state.text[i].trim();
      if (!v) { state.emptyError = true; render(); return; }
      state.emptyError = false;
      state.shown[i] = true;
      const item = w.id + (state.used[i] ? "@" + state.used[i].s : "@tts");
      save("transcribe", item, v);
      if (state.method[i]) save("transcribe-method", item, state.method[i]);
      const zi = state.zi[i].trim();
      if (zi) save("transcribe-hanzi", item, zi);
      render();
    };

    const body = [
      el("span", null, playBtn, badge),
      !shown && state.used[i] ? el("div", { class: "unclear-row" },
        el("span", { class: "muted" }, L.unclear),
        (() => {
          const left = entries(w).some(x => !state.tried[i].includes(x.s));
          const b = el("button", { type: "button", class: "link-btn", disabled: left ? null : true },
            left ? L.switchVoice : L.noOther);
          b.addEventListener("click", () => { if (switchVoice(i)) { render(); setTimeout(() => playCurrent(document.querySelector(".play")), 150); } });
          return b;
        })(),
        el("button", { type: "button", class: "link-btn", onclick: () => skipWord(i) }, L.skipWord)) : null,
      el("label", { class: "text-label sound-q", for: "sound" }, L.soundQ),
      shown ? null : el("p", { class: "muted sound-hint" }, L.soundHint),
      shown || i > 0 || !L.soundHint2 ? null : el("p", { class: "muted sound-hint" }, L.soundHint2),
      el("input", {
        id: "sound", class: "field", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
        placeholder: L.ph, "aria-label": L.ph, value: state.text[i], readonly: shown ? true : null,
        oninput: e => { state.text[i] = e.target.value; },
        onkeydown: e => { if (e.key === "Enter" && !shown) submit(); }
      })
    ];

    if (!shown) {
      body.push(
        el("label", { class: "text-label zi-q", for: "zi" }, L.ziQ),
        el("input", {
          id: "zi", class: "field zi", type: "text", autocomplete: "off", maxlength: "20",
          placeholder: L.ziPh, value: state.zi[i],
          oninput: e => { state.zi[i] = e.target.value; },
          onkeydown: e => { if (e.key === "Enter") submit(); }
        }),
        el("fieldset", { class: "choice" },
          el("legend", null, L.methodQ),
          chips(L.methods, state.method[i], k => { state.method[i] = state.method[i] === k ? "" : k; render(); })),
        state.emptyError ? el("p", { class: "rec-status err" }, L.empty) : null,
        el("button", { type: "button", class: "btn solid wide", onclick: submit }, L.submit)
      );
    } else {
      body.push(el("div", { class: "reveal answer-box" },
        el("div", { class: "answer" },
          el("span", { class: "h", lang: "zh-Hant" }, w.hanzi),
          el("span", { class: "jp-mid" }, jpEl(w.jp))),
        el("p", { class: "jp-label" }, L.jpLabel),
        state.lang === "zh" && w.gloss.zh === w.hanzi ? null : el("p", { class: "muted" }, g(w.gloss)),
        el("p", null, L.yours, "：", el("strong", { class: "yours" }, state.text[i])),
        state.zi[i].trim() ? el("p", null, L.yourZi, "：", el("strong", null, state.zi[i].trim())) : null
      ),
      speakerInfo(i, w, L),
      el("button", {
        type: "button", class: "btn solid wide",
        onclick: () => {
          if (i < list.length - 1) { state.idx++; render(true); setTimeout(() => playCurrent(), 300); }
          else { state.phase = "done"; render(true); }
        }
      }, i < list.length - 1 ? L.next : L.finish));
    }
    return [el("section", { class: "panel" }, ...body)];
  }

  function doneView() {
    const L = t();
    return [
      el("section", { class: "panel" },
        el("h1", { style: "font-size:var(--s2)" }, L.doneTitle),
        el("p", null, L.doneBody)),
      el("section", { class: "panel mirror" },
        el("h3", null, L.thoughtsTitle),
        el("p", { class: "muted" }, L.thoughtsBody),
        state.thoughtsSent
          ? el("p", { class: "reveal" }, el("strong", null, L.thoughtsThanks))
          : el("div", null,
              el("textarea", {
                class: "field thoughts", rows: "4", maxlength: "1000", placeholder: L.thoughtsPh,
                "aria-label": L.thoughtsTitle, oninput: e => { state.thoughts = e.target.value; }
              }, state.thoughts),
              el("button", {
                type: "button", class: "btn solid",
                onclick: () => {
                  const v = state.thoughts.trim();
                  if (!v) return;
                  save("thoughts", "transcribe", v);
                  state.thoughtsSent = true; render();
                }
              }, L.thoughtsSend))),
      window.shareSection?.("transcribe"),
      window.moreGames?.("transcribe")
    ];
  }

  const stage = document.getElementById("stage");
  const langBtn = document.getElementById("langBtn");
  const countLabel = document.getElementById("countLabel");

  function render(moveFocus) {
    const L = t();
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant-TW" : "en";
    document.title = L.title;
    document.getElementById("barTitle").textContent = L.title;
    langBtn.textContent = L.langBtn;
    countLabel.textContent = state.phase === "words" ? L.counter(state.idx + 1, list.length) : "";
    const v = state.phase === "intro" ? introView() : state.phase === "words" ? wordView() : doneView();
    stage.replaceChildren(...v.filter(Boolean));
    if (moveFocus) { stage.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }
  }
  langBtn.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    store.set("lang", state.lang);
    render();
  });
  render();
})();
