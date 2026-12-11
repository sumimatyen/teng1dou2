// All words, recordings and copy live here, so the site can be edited without touching app.js.
// Audio: put a recording at audio/<id>.mp3 (or .m4a, set `ext` below). If a file is missing,
// standard items fall back to the phone's built-in Cantonese voice; 「懶音」 variants show "recording to come".

window.SITE = {
  audioExt: "mp3",

  // Paste the Google Apps Script web-app URL here to save answers to your Sheet.
  // Leave it empty and the site works exactly the same, without saving anything.
  saveEndpoint: "https://script.google.com/macros/s/AKfycbwMYG4DU-YbmB_vlbnOocaOFPLgk5wMnK9TX7FFKVSsGzRbBCSOuw6FRZpepy4X23PXoQ/exec",

  // Speakers whose clips are NOT used as "hear an example" for non-speakers on the record page
  // (they still appear everywhere else). S4: different variety; S6: recorded with Jyutping visible.
  demoExclude: ["S4", "S6"],

  // ── native.html (「聽起來像母語者嗎？」): unlabelled six-tone voices, visitors judge native or learner ──
  // Voices come from audio/manifest.js: learners (group "learner") with all six tones, mixed with native
  // speakers. `exclude` removes speakers from this page only. S4 (化州) is deliberately kept in: a native
  // speaker whose tones differ from the Hong Kong standard is part of the point.
  // learnerL1: "tonal" (e.g. Mandarin, Hokkien) or "nontonal" (e.g. English, Japanese) per learner;
  // anyone not listed counts as learnerL1Default. All learners so far have tonal first languages.
  nativeJudge: {
    total: 6, maxLearners: 3, minNatives: 2,
    exclude: [],
    // speakers outside the learner group who also take part as non-native voices (S30: Glasgow, English L1, no Cantonese)
    extraNonNative: ["S30"],
    learnerL1: { S30: "nontonal" },
    learnerL1Default: "tonal"
  },

  // Offline mode (e.g. mainland China, where Google is blocked): recordings are zipped on the phone
  // and sent to the researcher on WeChat.
  wechat: { url: "https://u.wechat.com/ICw3QOTGeEJUcIPu3pr-vcU?s=2", qr: "img/wechat-qr.png" },

  // ── Record page (record.html): what contributors are asked to say ──
  // Contributors only see characters + meaning, never Jyutping, so they say it their own way.
  // `key` names the word in the file name and the Sheet; it doesn't describe how anyone says it.
  recordList: [
    { key: "m4goi1", jp: "m4 goi1", hanzi: "唔該", gloss: { zh: "謝謝（請人幫忙時）", en: "thanks (for a favour)" } },
    { key: "sik6faan6", jp: "sik6 faan6", hanzi: "食飯", gloss: { zh: "吃飯", en: "to eat (a meal)" } },
    { key: "jyut6jyu5", jp: "jyut6 jyu5", hanzi: "粵語", gloss: { zh: "粵語", en: "Cantonese" } },
    { key: "nei5hou2", jp: "nei5 hou2", twice: true, hanzi: "你好", gloss: { zh: "你好", en: "hello" } },
    { key: "jat1cai4", jp: "jat1 cai4", hanzi: "一齊", gloss: { zh: "一起", en: "together" } },
    { key: "leng3", jp: "leng3", hanzi: "靚", gloss: { zh: "漂亮", en: "pretty, good-looking" } },
    { key: "ngo5", jp: "ngo5", twice: true, hanzi: "我", gloss: { zh: "我", en: "I, me" } },
    { key: "nei5", jp: "nei5", twice: true, hanzi: "你", gloss: { zh: "你", en: "you" } },
    { key: "gwong2dung1waa2", jp: "gwong2 dung1 waa2", twice: true, hanzi: "廣東話", gloss: { zh: "廣東話", en: "Cantonese (the language)" } },
    { key: "si1", jp: "si1", hanzi: "詩", gloss: { zh: "詩歌的詩", en: "poem" } },
    { key: "si2", jp: "si2", hanzi: "史", gloss: { zh: "歷史的史", en: "history" } },
    { key: "si3", jp: "si3", hanzi: "試", hint: { zh: "（嘗試、嗜）", en: "(as in 嘗試; same sound as 嗜)" }, gloss: { zh: "嘗試的試", en: "to try" } },
    { key: "si4", jp: "si4", hanzi: "時", gloss: { zh: "時間的時", en: "time" } },
    { key: "si5", jp: "si5", hanzi: "市", gloss: { zh: "城市的市", en: "city" } },
    { key: "si6", jp: "si6", hanzi: "事", gloss: { zh: "事情的事", en: "matter" } }
  ],

  // ── Transcribe page (transcribe.html): words people hear and write down ──
  // `id` is the audio file name, same as on the main site.
  transcribeList: [
    { id: "m4goi1", clip: "m4goi1", hanzi: "唔該", jp: "m4 goi1", gloss: { zh: "謝謝（請人幫忙時）", en: "thanks (for a favour)" } },
    { id: "sik6faan6", clip: "sik6faan6", hanzi: "食飯", jp: "sik6 faan6", gloss: { zh: "吃飯", en: "to eat (a meal)" } },
    { id: "jyut6jyu5", clip: "jyut6jyu5", hanzi: "粵語", jp: "jyut6 jyu5", gloss: { zh: "粵語", en: "Cantonese" } },
    { id: "nei5hou2", clip: "nei5hou2casual", hanzi: "你好", jp: "nei5 hou2", gloss: { zh: "你好", en: "hello" } },
    { id: "jat1cai4", clip: "jat1cai4", hanzi: "一齊", jp: "jat1 cai4", gloss: { zh: "一起", en: "together" } },
    { id: "leng3", clip: "leng3", hanzi: "靚", jp: "leng3", gloss: { zh: "漂亮", en: "pretty, good-looking" } },
    { id: "ngo5", clip: "ngo5casual", hanzi: "我", jp: "ngo5", gloss: { zh: "我", en: "I, me" } },
    { id: "gwong2dung1waa2", clip: "gwong2dung1waa2casual", hanzi: "廣東話", jp: "gwong2 dung1 waa2", gloss: { zh: "廣東話", en: "Cantonese (the language)" } }
  ],

  // ── Step 1: hear it, write it down ─────────────────────────────
  // others = real, anonymous answers from the transcription game (transcribe.html), 2026-12-05 to 12-09.
  // Answers that were just the characters or exactly right Jyutping are left out.
  hear: [
    {
      id: "m4goi1", hanzi: "唔該", jp: "m4 goi1", yale: "m̀h gōi",
      others: { none: ["嗯該", "姆該", "母該", "n gai"], speak: ["mm goi", "hmm gōi", "吳ng 該（g+おい）", "ウンゴイ"] },
      gloss: { zh: "謝謝（請人幫忙時）", en: "thanks (for a favour)" },
      note: {
        zh: "第一個音節只有一個 m，沒有母音。注音和諧音都只能補一個母音上去，聽起來就變成另一個音。",
        en: "The first syllable is just an m, with no vowel. Zhuyin and soundalikes both have to add a vowel, which turns it into a different sound."
      }
    },
    {
      id: "sik6faan6", hanzi: "食飯", jp: "sik6 faan6", yale: "sihk faahn",
      others: { none: ["誰凡", "ㄙㄟ飯", "sek fan", "senban"], speak: ["sik faan", "sik fan", "sic fann", "sěk fǎn", "sik 范faan", "sik6 faan1", "セッファン"] },
      gloss: { zh: "吃飯", en: "to eat (a meal)" },
      note: {
        zh: "sik 結尾的 k 不發出聲，只是把聲音突然收住。國語沒有這種「入聲」，所以注音和諧音都寫不出來。",
        en: "The k at the end of sik is not released; the sound just stops short. Mandarin has no such 'checked' syllables, so neither zhuyin nor a soundalike can write it."
      }
    },
    {
      id: "jyut6jyu5", hanzi: "粵語", jp: "jyut6 jyu5", yale: "yuht yúh",
      others: { none: ["已於", "與於", "yùyǔ", "u u"], speak: ["悅與", "越主", "yut yu", "yǔt yú", "jut4 ju2", "ユッユウ"] },
      gloss: { zh: "粵語", en: "Cantonese" },
      note: {
        zh: "粵拼的 j 唸成國語的「ㄧ」，不是英文的 j。熟悉漢語拼音或英文的人，第一次看到幾乎一定會唸錯。",
        en: "Jyutping j sounds like English y, not English j. Anyone used to Hanyu Pinyin or English will almost certainly misread it the first time."
      }
    }
  ],

  // ── Step 2: six tones ───────────────────────────────────────────
  // Chao tone letters: start and end pitch on a 1–5 scale.
  tones: [
    { id: "si1", hanzi: "詩", jp: "si1", from: 5, to: 5, gloss: { zh: "詩歌", en: "poem" } },
    { id: "si2", hanzi: "史", jp: "si2", from: 3, to: 5, gloss: { zh: "歷史", en: "history" } },
    { id: "si3", hanzi: "試", jp: "si3", from: 3, to: 3, gloss: { zh: "嘗試", en: "to try" } },
    { id: "si4", hanzi: "時", jp: "si4", from: 2, to: 1, gloss: { zh: "時間", en: "time" } },
    { id: "si5", hanzi: "市", jp: "si5", from: 1, to: 3, gloss: { zh: "城市", en: "city" } },
    { id: "si6", hanzi: "事", jp: "si6", from: 2, to: 2, gloss: { zh: "事情", en: "matter" } }
  ],

  // ── Step 3: read it without zhuyin ─────────────────────────────
  read: [
    { id: "nei5hou2", hanzi: "你好", jp: "nei5 hou2", gloss: { zh: "你好", en: "hello" } },
    { id: "jat1cai4", hanzi: "一齊", jp: "jat1 cai4", gloss: { zh: "一起", en: "together" } },
    { id: "leng3", hanzi: "靚", jp: "leng3", gloss: { zh: "漂亮", en: "pretty, good-looking" } }
  ],

  // ── Step 4: can you hear the difference ────────────────────────
  // a = broadcast-standard form, b = the form often called 「懶音」 ("lazy sound").
  // Order is shuffled on screen so the standard one is not always first.
  pairs: [
    {
      hanzi: "我", gloss: { zh: "我", en: "I, me" },
      a: { id: "ngo5", jp: "ngo5" }, b: { id: "o5", jp: "o5" }
    },
    {
      hanzi: "你", gloss: { zh: "你", en: "you" },
      a: { id: "nei5", jp: "nei5" }, b: { id: "lei5", jp: "lei5" }
    },
    {
      hanzi: "廣東話", gloss: { zh: "廣東話", en: "Cantonese (the language)" },
      a: { id: "gwong2dung1waa2", jp: "gwong2 dung1 waa2" }, b: { id: "gong2dung1waa2", jp: "gong2 dung1 waa2" }
    }
  ]
};

// Interface copy. Keys are the same in both languages.
window.COPY = {
  zh: {
    title: "識聽識講，唔識寫",
    langBtn: "EN",
    langLabel: "Switch to English",
    stepOf: (n, t) => `第 ${n} 步，共 ${t} 步`,
    next: "下一步",
    back: "上一步",
    play: "播放",
    playing: "播放中",
    ttsBadge: "暫用機器語音",
    missing: "錄音待補",

    introLead: "完全不會廣東話？正好。",
    introBody: "這個網站讓你用幾分鐘試試看：一個你聽得到的聲音，用你熟悉的文字系統，到底寫不寫得出來。",
    introNote: "請開聲音或戴耳機。",
    introNoteLocal: "你的答案只會留在你的手機上，不會被傳送或記錄。",
    levelQ: "你和廣東話的關係？（可不填）",
    levels: { none: "完全不會", learning: "正在學", native: "母語／會說，沒學過粵拼", nativeJp: "母語／會說，也會粵拼" },
    consent: "允許匿名保存我寫的答案和選擇，作為這個研究的展覽資料。不會記錄你的名字或任何身分資訊。",
    start: "開始",

    hearTitle: "聽完，寫下來",
    hearBody: "按播放，然後用任何方法把聽到的寫下來：注音、拼音、英文字母、同音字都可以。",
    hearPlaceholder: "寫下你聽到的",
    hearReveal: "看其他寫法",
    hearYours: "你寫的",
    hearEmpty: "（沒寫）",
    sysJp: "粵拼",
    sysYale: "耶魯拼音",
    othersTitle: "其他人這樣寫",
    othersNone: "不會廣東話的人",
    othersSpeak: "會說廣東話的人",
    othersSource: "來自「聽寫」小遊戲的匿名答案（2026/12/5–12/9）。只寫出漢字或完全照粵拼寫的答案沒有列出。",
    hearNextWord: "下一個詞",
    wordOf: (n, t) => `${n} / ${t}`,

    toneTitle: "六個聲調",
    toneBody: "同一個 si，換一個音高就是另一個字。國語有四個聲調，廣東話一般說有六個。按每一個聽聽看。",
    toneNote: "線條是每個聲調大約的音高走向：越高代表越高音。注音的聲調符號是為國語設計的，套在廣東話上就不夠用。",

    readTitle: "不靠注音讀讀看",
    readBody: "這裡只給粵拼。先試著自己唸出來，再按播放對照。",
    readTry: "唸完了，聽聽看",
    readNote: "香港的學生學中文，一般不用任何拼音或注音：字是一個一個看著、聽著學會的。",

    pairTitle: "聽得出分別嗎？",
    pairBody: "下面兩個錄音是同一個人說同一個字。你覺得哪一個才是「正確」的？",
    pairPickA: "這個比較正確",
    pairStd: "廣播標準",
    pairLazy: "常被叫做「懶音」",
    pairReveal: "兩個都是廣東話。",
    pairExplain: (std, lazy) => `${std} 是電台、電視採用的「標準」讀法，${lazy} 常被批評為「懶音」。但很多以廣東話為母語的人日常就是這樣說，而且一聽就懂。`,
    heardSpeaker: (s, o) => `你聽到的是說話者 ${s}${o ? `（${o}）` : ""}`,
    othersLabel: "聽其他人怎麼說：",
    toneVoice: "聲音：",
    toneMerge: "不少香港母語者的第 3、6 聲（試／事）或第 2、5 聲（史／市）聽起來很接近，甚至唸成一樣，這是正在發生的語音變化，不是唸錯。另外，這些錄音是單獨唸一個字，聲調可能和同一個字在句子裡自然說出來時不太一樣。",
    pairTakeStd: "說得「標準」時",
    pairTakeCasual: "平常的說法",
    pairRealReveal: (s, o, ca, std) => `兩個錄音都是說話者 ${s}${o ? `（${o}）` : ""}錄的：一個是平常的說法（${ca}），一個是請這位說話者說得「標準」時的說法（${std}）。`,
    pairStats: st => `在 ${st.n} 位已標記的香港母語者裡，有 ${st.casualLazy} 位平常說 ${st.lazy}；說「標準」的時候，${st.standardStd} 位說 ${st.std}。`,
    pairQuestion: "你剛才大概判斷不出來。但對母語者來說，兩種說法都聽得懂。那麼，是誰決定哪一個才算「對」的？",

    // 「換成台灣呢？」 cards: one per step, mirroring the Cantonese experience in Taiwanese schooling
    mirrorTitle: "換成台灣呢？",
    mirror: {
      hear: {
        q: "小時候學英文，你有沒有在單字旁邊寫注音或國字？像把 thank you 寫成「三Q」。",
        opts: { often: "有，常常", some: "寫過幾次", never: "沒有", banned: "老師不准" },
        note: "我們都會先用熟悉的文字去抓陌生的聲音。有的老師覺得這是偷懶，有的覺得這是起點。教台灣人粵語的老師，也常遇到學生用注音、諧音記音：該禁止，還是該利用？"
      },
      tones: {
        q: "台語和客語的聲調也比國語多。你會說台語或客語嗎？是怎麼學的？",
        opts: { home: "在家裡聽會的", school: "在學校本土語課學的", both: "兩種都有", no: "不太會" },
        note: "在家聽會的人，通常說得出聲調，卻說不出規則；在課堂上學的人，先背規則，再練耳朵。在台灣學粵語的人，幾乎只能走第二條路。"
      },
      read: {
        q: "很多台灣學生在國小的本土語課上學過台羅或客語拼音。你現在還看得懂嗎？",
        opts: { yes: "看得懂", forgot: "學過但忘了", never: "沒學過" },
        note: "拼音系統通常是寫給學習者的，不是給母語者的：大多數香港人看不懂粵拼，很多會說台語的人也不讀台羅。那麼，用拼音來定義「正確發音」，用的是誰的標準？"
      },
      pairs: {
        q: "ㄓㄔㄕ 不捲舌、ㄣ ㄥ 不分，常被說成「台灣國語」。你有被糾正過嗎？",
        opts: { me: "我被糾正過", others: "我糾正過別人", both: "兩種都有", none: "都沒有" },
        note: "香港的「懶音」和台灣的「台灣國語」很像：標準由廣播和學校定下來，大多數人日常卻不完全那樣說。再往前一點，台灣有一段時間，學生在學校說台語還會被處罰。"
      }
    },

    teachTitle: "誰可以教？教什麼？",
    teachBody: "最後兩個問題，沒有標準答案。",
    teach: [
      {
        key: "qualified",
        q: "一位外國朋友想學中文，請你教他。你覺得自己有資格嗎？",
        opts: { native: "有，我會說就能教", method: "要先學過怎麼教", cert: "要有證照才算", no: "我不適合教" }
      },
      {
        key: "swear",
        q: "他說最想先學的是髒話。你會教嗎？",
        opts: { yes: "會，那也是語言的一部分", depends: "看情況", no: "不會" }
      }
    ],
    teachNote: "這兩個問題，正是在台灣教粵語的人常遇到的：會說就能教嗎？要不要教粗口？要教「標準」的香港廣播腔，還是大家實際在說的粵語？這個研究想問的，是這些選擇背後的語言觀。",

    endTitle: "誰決定哪個音才算「對」？",
    endBody: "這個網站是一個研究的一部分：在台灣教粵語的人，怎麼處理「標準」、「懶音」、要不要教粗口這些問題，背後又有什麼樣的語言意識形態。",
    endPoster: "回到海報，看看研究的其他部分。",
    endRestart: "從頭再玩一次",
    thoughtsTitle: "有什麼想法？",
    thoughtsBody: "對這個網站、對廣東話、對「標準」發音，想到什麼都可以寫。（可不填，匿名）",
    thoughtsPh: "寫點什麼……",
    thoughtsSend: "送出",
    thoughtsThanks: "收到了，謝謝！",
    moreTitle: "還想多玩一點？",
    moreRecord: "幫忙錄音（不會廣東話也可以）",
    moreTranscribe: "聽更多詞，寫下來",
    moreNative: "聽聽看：哪個聲音像母語者？",
    credit: "陳巽熙，國立政治大學校學士「語言與社會文化意義專長」總整專題"
  },

  en: {
    title: "Can hear it, can say it, can't write it",
    langBtn: "中",
    langLabel: "切換成中文",
    stepOf: (n, t) => `Step ${n} of ${t}`,
    next: "Next",
    back: "Back",
    play: "Play",
    playing: "Playing",
    ttsBadge: "Machine voice for now",
    missing: "Recording to come",

    introLead: "Don't speak any Cantonese? Perfect.",
    introBody: "This takes a few minutes. You'll hear sounds and try to write them with the writing systems you already know, and find out where those systems break.",
    introNote: "Turn your sound on or use headphones.",
    introNoteLocal: "Your answers stay on your phone. Nothing is sent or recorded.",
    levelQ: "How well do you know Cantonese? (optional)",
    levels: { none: "Not at all", learning: "Learning it", native: "Native/fluent, never learned Jyutping", nativeJp: "Native/fluent, and I know Jyutping" },
    consent: "Let my written answers and choices be saved anonymously as exhibition data for this research. Your name and identity are not recorded.",
    start: "Start",

    hearTitle: "Hear it, write it down",
    hearBody: "Press play, then write what you hear any way you like: zhuyin, pinyin, English letters, or characters that sound similar.",
    hearPlaceholder: "Write what you hear",
    hearReveal: "Compare with other spellings",
    hearYours: "Yours",
    hearEmpty: "(left blank)",
    sysJp: "Jyutping",
    sysYale: "Yale",
    othersTitle: "How others wrote it",
    othersNone: "People who don't speak Cantonese",
    othersSpeak: "People who speak Cantonese",
    othersSource: "Anonymous answers from the transcription game (5–9 Dec 2026). Answers that only gave the Chinese characters, or exactly the Jyutping, aren't listed.",
    hearNextWord: "Next word",
    wordOf: (n, t) => `${n} / ${t}`,

    toneTitle: "Six tones",
    toneBody: "The same syllable si becomes a different word at a different pitch. Mandarin has four tones; Cantonese is usually counted as having six. Tap each one.",
    toneNote: "Each line shows roughly where the pitch starts and ends: higher on the chart means higher pitch. Zhuyin's tone marks were made for Mandarin, so they run out here.",

    readTitle: "Read it without zhuyin",
    readBody: "Only Jyutping is shown. Try saying it out loud first, then press play to check.",
    readTry: "Done, let me hear it",
    readNote: "Hong Kong students usually learn Chinese without any romanization or zhuyin: characters are learned one by one, by sight and sound.",

    pairTitle: "Can you hear the difference?",
    pairBody: "Both recordings below are the same person saying the same word. Which one do you think is 'correct'?",
    pairPickA: "This one is more correct",
    pairStd: "Broadcast standard",
    pairLazy: "Often called 'lazy'",
    pairReveal: "Both are Cantonese.",
    pairExplain: (std, lazy) => `${std} is the 'standard' broadcast pronunciation; ${lazy} is often criticized as 'lazy sound'. But many native speakers say it this way every day, and everyone understands it.`,
    heardSpeaker: (s, o) => `You heard speaker ${s}${o ? ` (${o})` : ""}`,
    othersLabel: "Hear how others say it:",
    toneVoice: "Voice:",
    toneMerge: "Many Hong Kong native speakers say tones 3 and 6 (試/事), or 2 and 5 (史/市), very close together or even the same. That's a sound change in progress, not a mistake. Also, these recordings are single syllables said on their own, so the tones may differ from how the same word sounds in a sentence.",
    pairTakeStd: "Asked to sound 'standard'",
    pairTakeCasual: "How they normally say it",
    pairRealReveal: (s, o, ca, std) => `Both recordings are speaker ${s}${o ? ` (${o})` : ""}: one is how they normally say it (${ca}), the other is what they said when asked to sound 'standard' (${std}).`,
    pairStats: st => `Of ${st.n} labelled Hong Kong native speakers, ${st.casualLazy} normally say ${st.lazy}; when asked to sound 'standard', ${st.standardStd} say ${st.std}.`,
    pairQuestion: "You probably couldn't tell. To native speakers, both are perfectly understandable. So who decides which one counts as 'right'?",

    mirrorTitle: "And in Taiwan?",
    mirror: {
      hear: {
        q: "When you first learned English (or another language), did you write words out in zhuyin or Chinese characters? Like writing 'thank you' as 三Q.",
        opts: { often: "Yes, a lot", some: "A few times", never: "No", banned: "My teacher didn't allow it" },
        note: "Everyone first catches unfamiliar sounds with a script they already know. Some teachers call it lazy, others call it a starting point. Teachers of Cantonese in Taiwan face the same question when students note sounds in zhuyin or soundalikes: ban it, or use it?"
      },
      tones: {
        q: "Taiwanese Hokkien and Hakka also have more tones than Mandarin. Do you speak either? How did you learn?",
        opts: { home: "Picked it up at home", school: "In school language classes", both: "Both", no: "Not really" },
        note: "People who learn at home can produce the tones but rarely state the rules. People who learn in class memorize the rules first, then train their ears. In Taiwan, Cantonese can almost only be learned the second way."
      },
      read: {
        q: "Many students in Taiwan learn a romanization for Hokkien or Hakka in primary school. Could you still read it now?",
        opts: { yes: "Yes", forgot: "Learned it, forgot it", never: "Never learned it" },
        note: "Romanizations are usually written for learners, not native speakers: most people in Hong Kong can't read Jyutping, and many Hokkien speakers don't read its romanization either. So when romanization defines 'correct' pronunciation, whose standard is that?"
      },
      pairs: {
        q: "In Taiwan, not curling the tongue on zh/ch/sh, or merging -n and -ng, gets called 'Taiwanese Mandarin'. Have you been corrected for it?",
        opts: { me: "I've been corrected", others: "I've corrected others", both: "Both", none: "Neither" },
        note: "Hong Kong's 'lazy sounds' and 'Taiwanese Mandarin' work the same way: broadcasters and schools set the standard, while most people don't fully speak that way. Further back, there was a period when students in Taiwan were punished for speaking Hokkien at school."
      }
    },

    teachTitle: "Who can teach, and what?",
    teachBody: "Two last questions. There's no right answer.",
    teach: [
      {
        key: "qualified",
        q: "A friend from abroad wants you to teach them your first language. Do you think you're qualified?",
        opts: { native: "Yes, if I speak it I can teach it", method: "Only after learning how to teach", cert: "Only with a certificate", no: "I'm not the right person" }
      },
      {
        key: "swear",
        q: "They say the first thing they want to learn is swear words. Would you teach them?",
        opts: { yes: "Yes, that's part of the language", depends: "Depends", no: "No" }
      }
    ],
    teachNote: "These are exactly the questions people teaching Cantonese in Taiwan run into: does speaking it mean you can teach it? Should swear words be taught? Should learners get 'standard' Hong Kong broadcast Cantonese, or the Cantonese people actually speak? This research asks what views of language sit behind those choices.",

    endTitle: "Who decides which sound is 'right'?",
    endBody: "This site is part of a research project on people who teach Cantonese in Taiwan: how they handle 'standard' pronunciation, 'lazy sounds', and whether to teach swear words, and the language ideologies behind those choices.",
    endPoster: "Head back to the poster for the rest of the project.",
    endRestart: "Start over",
    thoughtsTitle: "Any thoughts?",
    thoughtsBody: "About this site, Cantonese, 'standard' pronunciation, anything. (Optional and anonymous.)",
    thoughtsPh: "Write something…",
    thoughtsSend: "Send",
    thoughtsThanks: "Got it, thank you!",
    moreTitle: "Want to do a bit more?",
    moreRecord: "Record your voice (no Cantonese needed)",
    moreTranscribe: "Hear more words and write them down",
    moreNative: "Which voices sound native to you?",
    credit: "Vera Chan, capstone project, Interdisciplinary Bachelor's Program (Language and Sociocultural Meanings), National Chengchi University"
  }
};
