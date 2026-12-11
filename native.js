// native.html: 「聽起來像母語者嗎？」
// Visitors hear several unlabelled voices say the six tones (詩史試時市事), judge each one
// ("sounds native / can't tell / sounds like a learner") and say why. The reveal shows who each voice
// was, without scoring: the page is about what listeners use to judge "native", not about whether
// the learners got anything wrong.
// Voices come from audio/manifest.js (window.CLIPS), so new speakers appear after each export.
// Settings live in content.js under SITE.nativeJudge.
(() => {
  "use strict";
  const S = window.SITE;
  const T2 = window.T2;
  const CL = window.CLIPS || {};
  const CFG = Object.assign({
    total: 6, maxLearners: 3, minNatives: 2, exclude: [], learnerL1: {}, learnerL1Default: "tonal"
  }, S.nativeJudge || {});
  const TONES = S.tones; // si1..si6 with hanzi

  const COPY = {
    zh: {
      title: "識聽識講，唔識寫｜像不像母語者",
      bar: "像不像母語者？",
      langBtn: "EN",
      introTitle: "聽起來像母語者嗎？",
      introBody: n => `你會聽到 ${n} 個聲音，每個人都唸同樣六個字：詩、史、試、時、市、事。有些人從小說廣東話，有些人是後來學的，也有人不會說廣東話。每聽完一個，請憑感覺判斷：這個人聽起來像母語者嗎？為什麼？`,
      introNote: "不會廣東話也完全可以，憑感覺就好。這裡沒有對錯，我想知道的是大家用什麼來判斷。",
      sound: "請開聲音或戴耳機。",
      levelQ: "你和廣東話的關係？（可不填）",
      levels: { none: "完全不會", learning: "正在學", native: "母語／會說" },
      romQ: "你對粵語拼音的掌握程度？（可不填）",
      romLevels: { "1": "完全不會", "2": "看過一點", "3": "會一些", "4": "大致會", "5": "完全掌握" },
      consent: "我同意匿名保存我的選擇和寫下的內容，作為這個研究的資料。不會記錄名字或任何身分資訊。",
      required: "請先勾選同意。",
      start: "開始",
      voice: L => `聲音 ${L}`,
      counter: (n, t) => `${n} / ${t}`,
      playAll: "播放六個字",
      playing: "播放中",
      tapOne: "也可以點單一個字重聽。",
      judgeQ: "這個人聽起來像母語者嗎？",
      judges: { native: "像母語者", unsure: "說不準", learner: "像學習者" },
      whyQ: "你是聽什麼判斷的？（可複選，可不選）",
      whys: {
        tone: "聲調", sounds: "個別的音（子音、母音）", rhythm: "速度、節奏", fluency: "自然、流暢程度",
        known: "像我認識的人", voice: "嗓音、年紀、性別", gut: "說不上來，就是感覺", other: "其他"
      },
      whyTextPh: "想多說一點的話寫在這裡（可不填）",
      pickFirst: "請先選一個判斷。",
      skip: "跳過這個聲音",
      skipWhy: "為什麼跳過？（選一個就會跳到下一個）",
      skipReasons: { unclear: "聽不清楚", cant: "真的判斷不了", me: "這是我自己的聲音", know: "我認得這個人", other: "其他" },
      skipped: "（跳過）",
      next: "下一個聲音",
      finish: "看看他們是誰",
      missing: "錄音待補",
      revealTitle: "他們是誰？",
      revealLead: "這不是在考說話者，也不是在考你。每個聲音都是那個人真正在說的廣東話。下面把你的判斷和說話者自己選的身分放在一起：",
      colYou: "你的判斷",
      colThem: "說話者",
      groups: { native: "從小說廣東話", heritage: "會說廣東話，看不懂中文字", learner: "正在學廣東話", none: "不會說廣東話" },
      replay: "再聽",
      reasonsTitle: "你最常用的理由",
      reasonsNone: "你沒有選理由。說不上來，本身也是一種答案。",
      reasonsLine: (label, n) => `${label}（${n} 次）`,
      noteNativeOff: list => `${list} 是從小說廣東話的人，但在你聽來不太像、或說不準。那麼你心中的「母語者」是以誰為準？香港廣播的讀音？你認識的人？還是別的？`,
      noteLearnerOn: list => `${list} 不是廣東話母語者，在你聽來卻已經像母語者了。那麼「母語者」和「學習者」的界線，是聲音本身畫出來的，還是我們事先知道「他是誰」才畫出來的？`,
      noteMatch: "你的判斷和說話者的身分都對得上，或者你選了說不準。即使如此：你剛才靠的那些線索，是從哪裡學來的？",
      noteTonal: "這一頁不是母語者的聲音，母語都有聲調（例如華語、台語）。母語沒有聲調的人（例如英語）聽起來會不一樣嗎？再玩一次，也許會遇到。",
      noteMixed: "這一頁不是母語者的聲音裡，有些人的母語有聲調（例如華語、台語），有些沒有（例如英語）。你的判斷有沒有跟著這一點走？",
      noteNontonal: "這一頁不是母語者的聲音，母語都沒有聲調（例如英語）。你原本以為聲調會是最難的嗎？",
      toneMerge: "不少香港母語者的第 3、6 聲（試／事）或第 2、5 聲（史／市）聽起來很接近，甚至唸成一樣，這是正在發生的語音變化，不是唸錯。另外，這些錄音是單獨唸一個字，聲調可能和同一個字在句子裡自然說出來時不太一樣。",
      metaTitle: "我們一直在評論別人怎麼說話",
      metaBody: "判斷「像不像母語者」的時候，我們用的往往是一些說不太出來、卻大家默認的標準。語言人類學把這種「對說話方式的評論和分類」叫做後設語用（metapragmatics）。這一頁收集的，就是這些評論。",
      mirrorTitle: "換成台灣呢？",
      mirrorQ: "你有沒有聽一個人說國語，就判斷他「不是台灣人」？",
      mirrorOpts: { accent: "有，聽口音", words: "有，聽用詞", been: "我自己被這樣判斷過", no: "好像沒有" },
      mirrorNote: "一句「你不是台灣人吧？」背後，也有一套沒寫下來的標準。聽到的是同樣的聲音，每個人拿來對照的「標準」卻不一定一樣。",
      thoughtsTitle: "有什麼想法？",
      thoughtsBody: "哪個聲音最難判斷？有沒有哪個結果讓你意外？什麼都可以。（可不填）",
      thoughtsPh: "寫點什麼……",
      thoughtsSend: "送出",
      thoughtsThanks: "收到了，謝謝！",
      toMain: "回到主網站",
      toTranscribe: "聽一聽，寫下來",
      toRecord: "也來錄自己的聲音（不會廣東話也可以）",
      empty: "現在還沒有可以播放的聲音。",
      starNote: "*說話者原本寫「國語」或「中文」，這裡統一寫成「華語」。"
    },
    en: {
      title: "Can hear it, can say it, can't write it | Native or not?",
      bar: "Native or not?",
      langBtn: "中",
      introTitle: "Does this sound like a native speaker?",
      introBody: n => `You'll hear ${n} voices, each saying the same six syllables: 詩 史 試 時 市 事. Some of these people grew up speaking Cantonese; some learned it later; some don't speak it at all. After each one, go with your gut: does this person sound like a native speaker? Why?`,
      introNote: "You don't need to know any Cantonese. There's no right or wrong here: what I want to know is what people listen for.",
      sound: "Turn your sound on or use headphones.",
      levelQ: "How well do you know Cantonese? (optional)",
      levels: { none: "Not at all", learning: "Learning it", native: "Native/fluent" },
      romQ: "How well do you know Cantonese romanisation? (optional)",
      romLevels: { "1": "Not at all", "2": "Seen a little", "3": "Some", "4": "Mostly", "5": "Fully" },
      consent: "I agree that my choices and anything I write are saved anonymously as data for this research. No names or identifying details are recorded.",
      required: "Please tick the consent box first.",
      start: "Start",
      voice: L => `Voice ${L}`,
      counter: (n, t) => `${n} / ${t}`,
      playAll: "Play all six",
      playing: "Playing",
      tapOne: "You can also tap a single syllable to hear it again.",
      judgeQ: "Does this person sound like a native speaker?",
      judges: { native: "Sounds native", unsure: "Can't tell", learner: "Sounds like a learner" },
      whyQ: "What did you listen for? (pick any, or none)",
      whys: {
        tone: "Tones", sounds: "Particular sounds (consonants, vowels)", rhythm: "Speed, rhythm", fluency: "How natural or fluent",
        known: "Sounds like people I know", voice: "Voice, age, gender", gut: "Can't say, just a feeling", other: "Something else"
      },
      whyTextPh: "Say more here if you like (optional)",
      pickFirst: "Please pick one first.",
      skip: "Skip this voice",
      skipWhy: "Why skip? (picking one moves on)",
      skipReasons: { unclear: "Can't hear it clearly", cant: "I really can't tell", me: "This is my own voice", know: "I know this person", other: "Other" },
      skipped: "(skipped)",
      next: "Next voice",
      finish: "See who they are",
      missing: "Recording to come",
      revealTitle: "Who were they?",
      revealLead: "This isn't a test of the speakers, or of you. Every voice is the Cantonese that person really speaks. Here is your judgement next to how each speaker described themselves:",
      colYou: "You said",
      colThem: "Speaker",
      groups: { native: "Grew up speaking Cantonese", heritage: "Speaks Cantonese, can't read Chinese", learner: "Learning Cantonese", none: "Doesn't speak Cantonese" },
      replay: "Replay",
      reasonsTitle: "What you listened for most",
      reasonsNone: "You didn't pick a reason. Not being able to say is an answer too.",
      reasonsLine: (label, n) => `${label} (${n}×)`,
      noteNativeOff: list => `${list} grew up speaking Cantonese, but didn't quite sound native to you, or you couldn't tell. So whose Cantonese is your 'native speaker' measured against? Hong Kong broadcast pronunciation? People you know? Something else?`,
      noteLearnerOn: list => `${list} isn't a native Cantonese speaker, but already sounded native to you. So is the line between 'native' and 'learner' drawn by the sound itself, or by what we know about who is speaking?`,
      noteMatch: "Your judgements lined up with how the speakers describe themselves, or you said you couldn't tell. Even so: where did you learn the cues you just used?",
      noteTonal: "Every non-native voice on this page has a first language with tones (e.g. Mandarin, Taiwanese Hokkien). Would someone whose first language has no tones (e.g. English) sound different? Play again and you might hear one.",
      noteMixed: "Among the non-native voices on this page, some have a first language with tones (e.g. Mandarin, Taiwanese Hokkien) and some don't (e.g. English). Did your judgements follow that line?",
      noteNontonal: "Every non-native voice on this page has a first language without tones (e.g. English). Did you expect tones to be the hardest part?",
      toneMerge: "Many Hong Kong native speakers say tones 3 and 6 (試/事), or 2 and 5 (史/市), very close together or even the same. That's a sound change in progress, not a mistake. Also, these recordings are single syllables said on their own, so the tones may differ from how the same word sounds in a sentence.",
      metaTitle: "We are always commenting on how others speak",
      metaBody: "When we judge whether someone 'sounds native', we use standards we can rarely spell out, but that everyone seems to share. Linguistic anthropology calls this kind of commentary on ways of speaking metapragmatics. This page collects exactly that commentary.",
      mirrorTitle: "And in Taiwan?",
      mirrorQ: "Have you ever heard someone speak Mandarin and decided they're 'not Taiwanese'?",
      mirrorOpts: { accent: "Yes, from the accent", words: "Yes, from word choice", been: "People have judged me that way", no: "Not that I recall" },
      mirrorNote: "Behind 'you're not from Taiwan, are you?' there is an unwritten standard too. People hear the same voice, but don't all hold it up against the same 'standard'.",
      thoughtsTitle: "Any thoughts?",
      thoughtsBody: "Which voice was hardest to judge? Did anything surprise you? Anything goes. (Optional)",
      thoughtsPh: "Write something…",
      thoughtsSend: "Send",
      thoughtsThanks: "Got it, thank you!",
      toMain: "Back to the main site",
      toTranscribe: "Listen, then write it down",
      toRecord: "Record your own voice too (no Cantonese needed)",
      empty: "There are no voices to play yet.",
      starNote: "*The speaker wrote 國語 or 中文 (\"Chinese\"); shown here as 華語 (Mandarin) throughout."
    }
  };

  // ── pick the voices ──
  const EXCL = new Set(CFG.exclude || []);
  const toneSets = TONES.map(tn => new Map((CL[tn.id] || []).map(e => [e.s, e])));
  const speakers = (() => {
    const all = new Map();
    toneSets.forEach(m => m.forEach((e, s) => { if (!all.has(s)) all.set(s, e); }));
    return [...all.values()].filter(e => !EXCL.has(e.s) && toneSets.every(m => m.has(e.s)));
  })();
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const EXTRA = new Set(CFG.extraNonNative || []);
  const isLearner = e => e.group === "learner" || EXTRA.has(e.s); // non-native side of the page
  const pickVoices = () => {
    const learners = shuffle(speakers.filter(isLearner));
    // native pool: native speakers and heritage speakers; "other" / "none" groups take no part here
    const natives = shuffle(speakers.filter(e => !e.group || e.group === "native" || e.group === "heritage"));
    const nL = Math.min(learners.length, CFG.maxLearners, Math.max(0, CFG.total - Math.min(natives.length, CFG.minNatives)));
    const nN = Math.min(natives.length, CFG.total - nL);
    return shuffle([...learners.slice(0, nL), ...natives.slice(0, nN)]);
  };
  const LETTERS = "ABCDEFGHIJ";
  const l1Type = s => CFG.learnerL1[s] || CFG.learnerL1Default;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const voices = pickVoices().map((e, i) => ({ letter: LETTERS[i], s: e.s, group: e.group || "native", origin: e.origin || "" }));
  const state = {
    lang: store.get("lang") === "en" ? "en" : "zh",
    phase: "intro",
    session: T2.newSession(),
    level: "", rom: "", consent: false, formError: false,
    idx: 0,
    judge: voices.map(() => ""),
    sentJudge: voices.map(() => ""), // last judgement saved, so a tap saves at once without repeating rows
    why: voices.map(() => []),
    whyText: voices.map(() => ""),
    pickError: false, skipOpen: false,
    mirror: "",
    thoughts: "", thoughtsSent: false
  };
  const t = () => COPY[state.lang];
  const itemOf = v => `${v.letter}:${v.s}`;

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
  function chips(opts, isOn, onPick) {
    return el("div", { class: "chips" }, ...Object.entries(opts).map(([k, label]) =>
      el("button", {
        type: "button", class: "chip" + (isOn(k) ? " is-on" : ""),
        "aria-pressed": isOn(k) ? "true" : "false", onclick: () => onPick(k)
      }, label)));
  }
  const save = (step, item, answer) => T2.save({
    session: state.session, lang: window.HANS?.on() ? "zh-Hans" : state.lang, level: state.level,
    step, item, answer: String(answer).slice(0, step === "thoughts" ? 1000 : 200)
  });

  // ── audio: one clip, or the six in a row ──
  let seq = 0;
  let current = null;
  function stopAll() {
    seq++;
    if (current) { current.pause(); current.currentTime = 0; current = null; }
    document.querySelectorAll(".is-playing").forEach(n => n.classList.remove("is-playing"));
  }
  function playClip(file, mark) {
    return new Promise(res => {
      const a = new Audio(file);
      current = a;
      mark?.classList.add("is-playing");
      const done = () => { mark?.classList.remove("is-playing"); if (current === a) current = null; res(); };
      a.addEventListener("ended", done);
      a.addEventListener("error", done);
      a.play().catch(done);
    });
  }
  const fileOf = (v, i) => toneSets[i].get(v.s)?.file;
  async function playSix(v, btn, sylEls) {
    stopAll();
    const my = seq;
    btn?.classList.add("is-playing");
    for (let i = 0; i < TONES.length; i++) {
      if (my !== seq) return;
      await playClip(fileOf(v, i), sylEls?.[i]);
      if (my !== seq) return;
      await new Promise(r => setTimeout(r, 350));
    }
    if (my === seq) btn?.classList.remove("is-playing");
  }
  function sixRow(v, big) {
    const syls = TONES.map((tn, i) => el("button", {
      type: "button", class: "syl" + (big ? " big" : ""), lang: "zh-Hant",
      "aria-label": tn.hanzi,
      onclick: e => { stopAll(); playClip(fileOf(v, i), e.currentTarget); }
    }, tn.hanzi));
    return { row: el("div", { class: "syls" }, ...syls), syls };
  }

  // ── views ──
  function introView() {
    const L = t();
    if (!voices.length) return [el("section", { class: "panel" }, el("h1", { style: "font-size:var(--s2)" }, L.introTitle), el("p", null, L.empty))];
    return [
      el("section", { class: "panel" },
        el("h1", { style: "font-size:var(--s2)" }, L.introTitle),
        el("p", null, L.introBody(voices.length)),
        el("p", { class: "muted" }, L.introNote),
        el("p", { class: "muted" }, L.sound)),
      el("section", { class: "panel" },
        el("fieldset", { class: "choice" },
          el("legend", null, L.levelQ),
          chips(L.levels, k => state.level === k, k => { state.level = state.level === k ? "" : k; render(); })),
        el("fieldset", { class: "choice" },
          el("legend", null, L.romQ),
          chips(L.romLevels, k => state.rom === k, k => { state.rom = state.rom === k ? "" : k; render(); })),
        el("label", { class: "consent" },
          el("input", { type: "checkbox", checked: state.consent, onchange: e => { state.consent = e.target.checked; state.formError = false; } }),
          el("span", null, el("strong", null, L.consent))),
        state.formError ? el("p", { class: "rec-status err", style: "margin-top:1rem" }, L.required) : null,
        el("p", { style: "margin-top:1.25rem" },
          el("button", {
            type: "button", class: "btn solid wide",
            onclick: () => {
              if (!state.consent) { state.formError = true; render(); return; }
              save("native-set", "voices", voices.map(itemOf).join(","));
              if (state.rom) save("romanisation", "native", state.rom); // same row shape as the transcription page, no systems
              state.phase = "voices"; render(true);
            }
          }, L.start)))
    ];
  }

  function voiceView() {
    const L = t();
    const i = state.idx;
    const v = voices[i];
    const { row, syls } = sixRow(v, true);
    const playBtn = el("button", { type: "button", class: "play" },
      el("span", { class: "icon", "aria-hidden": "true" }), el("span", null, L.playAll));
    playBtn.addEventListener("click", () => playSix(v, playBtn, syls));

    const advance = () => {
      state.skipOpen = false;
      if (i < voices.length - 1) { state.idx++; render(true); }
      else { state.phase = "reveal"; render(true); }
    };
    const skip = reason => {
      stopAll();
      state.judge[i] = "skip"; state.why[i] = []; state.pickError = false; state.skipOpen = false;
      save("native-judge", itemOf(v), "skip");
      save("native-skip", itemOf(v), reason);
      advance();
    };
    const commit = () => {
      if (!state.judge[i]) { state.pickError = true; render(); return; }
      state.pickError = false;
      stopAll();
      if (state.judge[i] !== state.sentJudge[i]) save("native-judge", itemOf(v), state.judge[i]);
      if (state.why[i].length) save("native-why", itemOf(v), state.why[i].join(","));
      const txt = state.whyText[i].trim();
      if (txt) save("native-why-text", itemOf(v), txt);
      advance();
    };

    return [el("section", { class: "panel" },
      el("h1", { class: "voice-name" }, L.voice(v.letter)),
      el("p", null, playBtn),
      row,
      el("p", { class: "muted" }, L.tapOne),
      el("fieldset", { class: "choice" },
        el("legend", null, L.judgeQ),
        chips(L.judges, k => state.judge[i] === k, k => {
          state.judge[i] = k; state.pickError = false;
          // saved on tap so a visitor who leaves mid-voice still counts; if they change it, the later row wins
          if (k !== state.sentJudge[i]) { save("native-judge", itemOf(v), k); state.sentJudge[i] = k; }
          render();
        })),
      el("fieldset", { class: "choice" },
        el("legend", null, L.whyQ),
        chips(L.whys, k => state.why[i].includes(k), k => {
          const w = state.why[i];
          state.why[i] = w.includes(k) ? w.filter(x => x !== k) : [...w, k];
          render();
        }),
        el("input", {
          class: "field", type: "text", maxlength: "200", style: "margin-top:0.75rem",
          placeholder: L.whyTextPh, "aria-label": L.whyTextPh, value: state.whyText[i],
          oninput: e => { state.whyText[i] = e.target.value; }
        })),
      state.pickError ? el("p", { class: "rec-status err" }, L.pickFirst) : null,
      el("button", { type: "button", class: "btn solid wide", onclick: commit },
        i < voices.length - 1 ? L.next : L.finish),
      state.skipOpen
        ? el("fieldset", { class: "choice reveal", style: "margin-top:1.25rem" },
            el("legend", null, L.skipWhy),
            chips(L.skipReasons, () => false, k => skip(k)))
        : el("p", { style: "margin-top:0.75rem;text-align:center" },
            el("button", { type: "button", class: "link-btn", onclick: () => { state.skipOpen = true; render(); } }, L.skip)))];
  }

  function revealView() {
    const L = t();
    const label = v => `${L.voice(v.letter)}`;
    const groupOf = v => L.groups[v.group] || L.groups.native;
    const who = v => `${v.s}${v.origin ? "・" + v.origin : ""}`;

    const rows = voices.map((v, i) => {
      const { row, syls } = sixRow(v, false);
      const btn = el("button", { type: "button", class: "play small" },
        el("span", { class: "icon", "aria-hidden": "true" }), el("span", null, L.replay));
      btn.addEventListener("click", () => playSix(v, btn, syls));
      return el("li", { class: "who-row" },
        el("div", { class: "who-head" }, el("strong", null, label(v)), btn),
        el("dl", { class: "who-dl" },
          el("dt", null, L.colYou), el("dd", null, state.judge[i] === "skip" ? L.skipped : (L.judges[state.judge[i]] || "—")),
          el("dt", null, L.colThem), el("dd", null, el("strong", null, groupOf(v)), el("span", { class: "muted" }, "　" + who(v)))),
        row);
    });

    // reasons tally
    const tally = {};
    state.why.flat().forEach(k => { tally[k] = (tally[k] || 0) + 1; });
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 3);

    // notes that turn the mismatches into questions (never "wrong")
    const join = arr => arr.join(state.lang === "zh" ? "、" : ", ");
    const nonNative = v => v.group === "learner" || EXTRA.has(v.s);
    const nativeOff = voices.filter((v, i) => !nonNative(v) && state.judge[i] !== "native" && state.judge[i] !== "skip").map(label);
    const learnerOn = voices.filter((v, i) => nonNative(v) && state.judge[i] === "native").map(label);
    const notes = [];
    if (nativeOff.length) notes.push(L.noteNativeOff(join(nativeOff)));
    if (learnerOn.length) notes.push(L.noteLearnerOn(join(learnerOn)));
    if (!notes.length) notes.push(L.noteMatch);
    const types = new Set(voices.filter(isLearner).map(v => l1Type(v.s)));
    notes.push(L.toneMerge);
    if (types.size) notes.push(types.has("nontonal") && types.has("tonal") ? L.noteMixed : types.has("tonal") ? L.noteTonal : L.noteNontonal);

    return [
      el("section", { class: "panel" },
        el("h1", { style: "font-size:var(--s2)" }, L.revealTitle),
        el("p", null, L.revealLead),
        el("ol", { class: "who-list" }, ...rows),
        voices.some(v => v.origin.includes("*")) ? el("p", { class: "muted", style: "font-size:0.85em;margin-top:0.75rem" }, L.starNote) : null),
      el("section", { class: "panel" },
        el("h3", { class: "sub" }, L.reasonsTitle),
        top.length ? el("p", null, top.map(([k, n]) => L.reasonsLine(L.whys[k], n)).join(state.lang === "zh" ? "、" : ", "))
                   : el("p", { class: "muted" }, L.reasonsNone),
        ...notes.filter(Boolean).map(n => el("p", null, n))),
      el("section", { class: "panel" },
        el("h3", { class: "sub" }, L.metaTitle),
        el("p", null, L.metaBody)),
      el("section", { class: "panel mirror" },
        el("h3", null, L.mirrorTitle),
        el("fieldset", { class: "choice" },
          el("legend", null, L.mirrorQ),
          chips(L.mirrorOpts, k => state.mirror === k, k => { state.mirror = k; save("native-mirror", "tw", k); render(); })),
        state.mirror ? el("p", { class: "mirror-note reveal" }, L.mirrorNote) : null),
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
                  save("thoughts", "native", v);
                  state.thoughtsSent = true; render();
                }
              }, L.thoughtsSend))),
      window.shareSection?.("native"),
      window.moreGames?.("native")
    ];
  }

  const stage = document.getElementById("stage");
  const langBtn = document.getElementById("langBtn");
  const countLabel = document.getElementById("countLabel");
  function render(moveFocus) {
    const L = t();
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant-TW" : "en";
    document.title = L.title;
    document.getElementById("barTitle").textContent = L.bar;
    langBtn.textContent = L.langBtn;
    countLabel.textContent = state.phase === "voices" ? L.counter(state.idx + 1, voices.length) : "";
    const v = state.phase === "intro" ? introView() : state.phase === "voices" ? voiceView() : revealView();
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
