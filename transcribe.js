(() => {
  "use strict";
  const S = window.SITE;
  const T2 = window.T2;

  const COPY = {
    zh: {
      title: "識聽唔識寫？聽寫",
      langBtn: "EN",
      introTitle: "聽一聽，寫下來",
      introBody: "你會聽到幾個廣東話詞。用任何你想得到的方法寫下來：注音、同音字、拼音、英文字母都可以。寫錯完全沒關係，我想知道的就是大家怎麼寫。",
      levelQ: "你和廣東話的關係？（可不填）",
      levels: { none: "完全不會", learning: "正在學", native: "母語／會說，沒學過粵拼", nativeJp: "母語／會說，也會粵拼" },
      consent: "我同意匿名保存我寫的內容，作為這個研究的資料。不會記錄名字或任何身分資訊。",
      required: "請先勾選同意。",
      sound: "請開聲音或戴耳機。",
      start: "開始",
      play: "播放",
      again: "再聽一次",
      machine: "暫用機器語音",
      missing: "錄音待補",
      ph: "寫下你聽到的",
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
      title: "Can hear it, can't write it? Transcription",
      langBtn: "中",
      introTitle: "Listen, then write it down",
      introBody: "You'll hear a few Cantonese words. Write each one down any way you can: zhuyin, similar-sounding characters, pinyin, English spelling. Getting it 'wrong' is completely fine; how people write it is exactly what I want to see.",
      levelQ: "How well do you know Cantonese? (optional)",
      levels: { none: "Not at all", learning: "Learning it", native: "Native/fluent, never learned Jyutping", nativeJp: "Native/fluent, and I know Jyutping" },
      consent: "I agree that what I write is saved anonymously as data for this research. No names or identifying details are recorded.",
      required: "Please tick the consent box first.",
      sound: "Turn your sound on or use headphones.",
      start: "Start",
      play: "Play",
      again: "Play again",
      machine: "Machine voice for now",
      missing: "Recording to come",
      ph: "Write what you hear",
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
  const list = S.transcribeList;
  const state = {
    lang: store.get("lang") === "en" ? "en" : "zh",
    phase: "intro",
    session: T2.newSession(),
    level: "",
    consent: false,
    formError: false,
    idx: 0,
    text: list.map(() => ""),
    method: list.map(() => ""),
    shown: list.map(() => false),
    emptyError: false,
    thoughts: "",
    thoughtsSent: false
  };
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
    session: state.session, lang: state.lang, level: state.level,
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
          chips(L.levels, state.level, k => { state.level = k; render(); })),
        el("label", { class: "consent" },
          el("input", { type: "checkbox", checked: state.consent, onchange: e => { state.consent = e.target.checked; state.formError = false; } }),
          el("span", null, el("strong", null, L.consent))),
        state.formError ? el("p", { class: "rec-status err", style: "margin-top:1rem" }, L.required) : null,
        el("p", { style: "margin-top:1.25rem" },
          el("button", {
            type: "button", class: "btn solid wide",
            onclick: () => {
              if (!state.consent) { state.formError = true; render(); return; }
              state.phase = "words"; render(true);
              setTimeout(() => playCurrent(), 300);
            }
          }, L.start)))
    ];
  }

  function playCurrent(btn) {
    const w = list[state.idx];
    btn?.classList.add("is-playing");
    T2.play(w.id, w.hanzi, () => btn?.classList.remove("is-playing"));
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
    T2.source(w.id, w.hanzi).then(src => {
      if (src === "tts") badge.textContent = L.machine;
      if (src === "none") { badge.textContent = L.missing; playBtn.disabled = true; }
    });

    const submit = () => {
      const v = state.text[i].trim();
      if (!v) { state.emptyError = true; render(); return; }
      state.emptyError = false;
      state.shown[i] = true;
      save("transcribe", w.id, v);
      if (state.method[i]) save("transcribe-method", w.id, state.method[i]);
      render();
    };

    const body = [
      el("span", null, playBtn, badge),
      el("input", {
        class: "field", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
        placeholder: L.ph, "aria-label": L.ph, value: state.text[i], readonly: shown ? true : null,
        oninput: e => { state.text[i] = e.target.value; },
        onkeydown: e => { if (e.key === "Enter" && !shown) submit(); }
      })
    ];

    if (!shown) {
      body.push(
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
        state.lang === "zh" && w.gloss.zh === w.hanzi ? null : el("p", { class: "muted" }, g(w.gloss)),
        el("p", null, L.yours, "：", el("strong", { class: "yours" }, state.text[i]))
      ),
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
      el("section", { class: "panel quiet" },
        el("div", { class: "more-links" },
          el("a", { class: "btn ghost", href: "record.html" }, L.toRecord),
          el("a", { class: "btn ghost", href: "./" }, L.toMain)))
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
    document.getElementById("footLabel").textContent = state.lang === "zh" ? "聯絡：" : "Contact: ";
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
