(() => {
  "use strict";
  const S = window.SITE;

  const COPY = {
    zh: {
      title: "錄音收集",
      langBtn: "EN",
      introTitle: "幫我錄個音 唔該你吖🥹✨🙏",
      introBody: "錄音會匿名放在我的期末展覽網站上，讓觀眾聽到不同的人怎麼說一樣的詞。",
      howTo: "用你平常說話的速度唸，像在句子裡自然說出來一樣，不用一個字一個字分開唸。有幾個詞會請你錄兩次：先用你平常的說法，再用你覺得「標準」的說法。兩次一樣也完全沒問題。",
      jpNote: "粵拼只供參考，標的是香港廣播標準讀音。你的讀法不一樣也沒關係，請照你自己平常的說法唸。",
      casual: "平常的說法",
      standard: "你覺得「標準」的說法",
      groupQ: "你是：",
      groups: { native: "廣東話母語者", heritage: "會說廣東話，但看不懂中文字", learner: "正在學廣東話", none: "完全不會廣東話", other: "其他" },
      originQ: "你在哪裡長大？平常在家說什麼話？（可不填，願意的話可以寫詳細一點，會和錄音一起顯示）",
      originPh: "例如：香港新界，家裡說客家話",
      consentPublic: "我同意這些錄音在展覽網站上公開播放。網站不會顯示我的名字，只會顯示代號和我填的地區。",
      consentResearch: "我也同意這些錄音和資料用於這個研究（可不勾）。",
      required: "請先勾選第一個同意項目。",
      groupRequired: "請先選擇你是哪一種（母語者、正在學……）。",
      privacyTitle: "錄音資料怎麼處理？（點開看）",
      privacy: [
        ["收集什麼", "你錄的音檔、你選的身分（母語者／正在學……）、你填的地區（可不填）、隨機代號、上傳時間，以及錄音時有沒有開著粵拼。不會收集名字、電郵或任何帳號資料。"],
        ["存在哪裡", "音檔和資料存放在研究者本人的 Google 雲端硬碟和試算表，只有研究者能看到，不會分享給其他人。"],
        ["怎麼使用", "勾選第一項同意後，錄音會經過音量調整和剪裁，在展覽網站上匿名播放，只顯示代號（例如 S3）和你填的地區。勾選第二項同意，錄音和資料才會用於研究分析和報告。不會用於商業用途。"],
        ["聲音也可能被認出", "雖然不會顯示名字，認識你的人仍可能聽出你的聲音。如果介意，可以不參加，或只錄部分詞。"],
        ["隨時可以撤回", "想撤回時，把你的代號寄到 111506025@g.nccu.edu.tw，就會把你的錄音從網站和儲存位置刪除。已經印出或發表的整體統計（例如人數）無法收回，但不會包含你的聲音。"],
        ["完全自願", "參加與否、錄幾個詞都由你決定，可以隨時停止。沒有報酬，也不會因為不參加有任何影響。"]
      ],
      yourCode: "你的代號",
      codeNote: "如果之後想撤回錄音，把這個代號告訴我就可以。",
      start: "開始錄音",
      micHelp: "第一次按錄音時，瀏覽器會詢問麥克風權限，請按允許。",
      record: "錄音",
      stop: "停止",
      listen: "聽一次",
      redo: "重錄",
      upload: "上傳",
      uploading: "上傳中…",
      reupload: "再上傳一次",
      showJp: "顯示粵拼",
      howToNone: "先按「聽示範」聽一次，再跟著唸。唸得不像完全沒關係，這正是我想聽的。",
      demo: "聽示範",
      demoMissing: "示範待補",
      quiet: "好像沒錄到聲音，要不要再錄一次？",
      uploadAnyway: "還是上傳",
      saved: "已儲存",
      sent: "已送出",
      failed: "上傳失敗，請再試一次",
      count: (n, t) => `已完成 ${n} / ${t}`,
      micDenied: "沒有麥克風權限。請在瀏覽器設定裡允許這個網站使用麥克風，然後重新整理頁面。",
      noRecorder: "這個瀏覽器不支援錄音。請改用手機上的 Chrome 或 Safari。",
      noEndpoint: "這個頁面還沒連到儲存位置，錄音不會被保存。",
      offlineBanner: "這支手機連不上資料伺服器（在中國大陸很常見）。沒關係：錄音會先留在這一頁，錄完後下載成一個壓縮檔，再用微信傳給我就可以。下載之前請不要關掉或重新整理這一頁。",
      local: "已錄好（存在這一頁）",
      sendTitle: "最後一步：把錄音傳給我",
      sendStep1: "1. 下載錄音壓縮檔",
      downloadBtn: n => `下載 ${n} 個錄音（.zip）`,
      downloaded: "已下載。如果找不到檔案，可以再按一次。",
      sendStep2: "2. 加我微信",
      wechatOpen: "在微信中打開",
      qrHint: "也可以長按 QR 圖存到相簿，再用微信「掃一掃」，按右上角從相簿選這張圖。",
      sendStep3: "3. 把檔案傳給我",
      sendHow: "iPhone：打開「檔案」App →「下載項目」→ 長按這個檔案 → 分享 → 微信 → 選我。Android：在微信和我的對話裡按「＋」→「檔案」，選剛下載的檔案。",
      sendNotYet: "錄好至少一個詞之後，這裡就可以下載。",
      allDone: "全部完成，謝謝你！可以直接關掉這個頁面。",
      back: "修改基本資料",
      newPerson: "換另一個人錄（產生新代號）",
      elderHowTo: "每個詞說一次就好，用平常說話的速度。有幾個詞會請你說兩次：先用平常的說法，再用你覺得「標準」的說法。",
      elderTap: "按一下，開始錄音",
      elderStop: "按一下，停止",
      elderNext: "好，下一個",
      elderKeep: "就用這個，下一個",
      elderRedo: "再錄一次",
      elderListen: "再聽一次",
      elderBack: "上一個",
      elderStep: (n, t) => `第 ${n} 個，共 ${t} 個`,
      elderDone: "全部錄好了，謝謝你！",
      elderSaving: n => `還有 ${n} 個正在上傳，請先不要關掉這一頁。`,
      elderAllSaved: "全部都上傳好了，可以關掉這一頁。",
      elderRetry: n => `有 ${n} 個沒有上傳成功，按這裡再試一次`
    },
    en: {
      title: "Recording collection",
      langBtn: "中",
      introTitle: "Record a few words for me pls 🥹✨🙏",
      introBody: "The recordings go anonymously on my end-of-term exhibition site, so visitors can hear different people saying the same words.",
      howTo: "Say each word at your normal speaking speed, the way it would come out in a sentence, not one character at a time. A few words ask for two takes: first the way you'd normally say it, then the way you think is 'standard'. If both come out the same, that's completely fine.",
      jpNote: "Jyutping is only a reference and follows Hong Kong broadcast-standard pronunciation. If you say it differently, that's fine: say it your own way.",
      casual: "How you'd normally say it",
      standard: "How you think is 'standard'",
      groupQ: "You are:",
      groups: { native: "A native Cantonese speaker", heritage: "I speak Cantonese but can't read Chinese", learner: "Learning Cantonese", none: "Don't speak Cantonese at all", other: "Other" },
      originQ: "Where did you grow up, and what do you speak at home? (optional; add detail if you like, shown with your recordings)",
      originPh: "e.g. New Territories, Hong Kong; Hakka at home",
      consentPublic: "I agree that these recordings can be played publicly on the exhibition site. My name won't be shown, only a code and the place I enter.",
      consentResearch: "I also agree that these recordings and details can be used in this research (optional).",
      required: "Please tick the first consent box first.",
      groupRequired: "Please choose which one describes you first.",
      privacyTitle: "How is the recording data handled? (tap to open)",
      privacy: [
        ["What's collected", "Your audio clips, the group you chose (native speaker, learning…), the place you enter (optional), a random code, upload time, and whether Jyutping was showing while you recorded. No names, emails or account details."],
        ["Where it's stored", "In the researcher's own Google Drive and spreadsheet. Only the researcher can access it, and it isn't shared with anyone else."],
        ["How it's used", "With the first consent box ticked, clips are volume-adjusted and trimmed, then played anonymously on the exhibition site, labelled only with a code (e.g. S3) and the place you entered. Only with the second box ticked are recordings and details used in research analysis and reports. Nothing is used commercially."],
        ["Voices can be recognised", "Your name isn't shown, but people who know you might still recognise your voice. If that matters to you, you can skip this or record only some words."],
        ["You can withdraw any time", "Email your code to 111506025@g.nccu.edu.tw and your recordings will be deleted from the site and from storage. Overall figures already printed or presented (e.g. how many people took part) can't be recalled, but they don't contain your voice."],
        ["Fully voluntary", "Whether you take part, and how many words you record, is up to you. You can stop at any point. There's no payment, and no consequence for not taking part."]
      ],
      yourCode: "Your code",
      codeNote: "To withdraw your recordings later, just send me this code.",
      start: "Start recording",
      micHelp: "The first time you press record, your browser will ask for the microphone. Please allow it.",
      record: "Record",
      stop: "Stop",
      listen: "Play back",
      redo: "Redo",
      upload: "Upload",
      uploading: "Uploading…",
      reupload: "Upload again",
      showJp: "Show Jyutping",
      howToNone: "Press 'Hear it' first, then repeat what you heard. It doesn't need to sound right; that's exactly what I'm interested in.",
      demo: "Hear it",
      demoMissing: "Example to come",
      quiet: "This sounds empty. Record it again?",
      uploadAnyway: "Upload anyway",
      saved: "Saved",
      sent: "Sent",
      failed: "Upload failed, please try again",
      count: (n, t) => `${n} of ${t} done`,
      micDenied: "No microphone permission. Allow this site to use the microphone in your browser settings, then reload the page.",
      noRecorder: "This browser can't record audio. Please use Chrome or Safari on your phone.",
      noEndpoint: "This page isn't connected to storage yet, so recordings won't be saved.",
      offlineBanner: "This phone can't reach the data server (common in mainland China). That's fine: your recordings stay on this page, and when you're done you download them as one zip file and send it to me on WeChat. Please don't close or reload this page before downloading.",
      local: "Recorded (kept on this page)",
      sendTitle: "Last step: send me your recordings",
      sendStep1: "1. Download your recordings",
      downloadBtn: n => `Download ${n} recordings (.zip)`,
      downloaded: "Downloaded. If you can't find the file, tap again.",
      sendStep2: "2. Add me on WeChat",
      wechatOpen: "Open in WeChat",
      qrHint: "Or long-press the QR code to save it, then in WeChat use Scan and pick the image from your photos (top right).",
      sendStep3: "3. Send me the file",
      sendHow: "iPhone: open the Files app → Downloads → long-press the file → Share → WeChat → choose me. Android: in our WeChat chat, tap + → File and pick the file you just downloaded.",
      sendNotYet: "Once you've recorded at least one word, you can download here.",
      allDone: "All done, thank you! You can close this page.",
      back: "Edit your details",
      newPerson: "Someone else is recording (new code)",
      elderHowTo: "Say each word once, at your normal speaking speed. A few words ask for two takes: first the way you'd normally say it, then the way you think is 'standard'.",
      elderTap: "Tap to start recording",
      elderStop: "Tap to stop",
      elderNext: "OK, next",
      elderKeep: "Use this one, next",
      elderRedo: "Record again",
      elderListen: "Play it again",
      elderBack: "Previous",
      elderStep: (n, t) => `Word ${n} of ${t}`,
      elderDone: "All done, thank you!",
      elderSaving: n => `${n} still uploading. Please keep this page open.`,
      elderAllSaved: "Everything is uploaded. You can close this page.",
      elderRetry: n => `${n} didn't upload. Tap here to try again`
    }
  };

  // 長輩模式: record.html?mode=elder — big type, one word per screen, auto playback.
  const ELDER = new URLSearchParams(location.search).get("mode") === "elder";
  if (ELDER) document.body.classList.add("elder");

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const newCode = () => {
    const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    let c = ""; for (let i = 0; i < 5; i++) c += a[Math.floor(Math.random() * a.length)];
    return c;
  };

  const state = {
    lang: store.get("lang") === "en" ? "en" : "zh",
    phase: "form",
    code: store.get("rec-code") || newCode(),
    group: store.get("rec-group") || "",
    origin: store.get("rec-origin") || "",
    consentPublic: false,
    consentResearch: false,
    formError: false,
    items: {},       // key -> { blob, url, mime, status }
    done: JSON.parse(store.get("rec-done") || "{}"),
    showJp: !ELDER && store.get("rec-jp") === "1",
    demoHeard: {},
    // offline: Google can't be reached (or ?offline=1): keep takes on the page, zip them, send on WeChat
    offline: new URLSearchParams(location.search).get("offline") === "1",
    zipped: false,
    eIdx: 0
  };
  store.set("rec-code", state.code);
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

  // "nei5 hou2" → nei<sup>5</sup> hou<sup>2</sup>
  function jpEl(str) {
    const span = el("span", { class: "rec-jp latin", lang: "yue-Latn" });
    str.split(/(\d)/).forEach(part => {
      if (/^\d$/.test(part)) span.append(el("sup", null, part));
      else if (part) span.append(part);
    });
    return span;
  }

  // ── recording ──────────────────────────────────────────
  const MAX_MS = 6000;
  let stream = null, recorder = null, recKey = null, stopTimer = null;

  function pickMime() {
    if (!window.MediaRecorder) return null;
    for (const m of ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"]) {
      if (MediaRecorder.isTypeSupported?.(m)) return m;
    }
    return "";
  }
  const extFor = mime => (/mp4|aac|m4a/.test(mime) ? "m4a" : /ogg/.test(mime) ? "ogg" : "webm");

  async function ensureStream() {
    if (stream) return stream;
    // Browser defaults (auto gain on): turning auto gain off made some phones record almost nothing.
    // Auto gain stays on (turning it off made some phones nearly silent), but noise suppression is off:
    // it was chopping soft word starts like s-, m-, ng-, which matter for the 「懶音」 comparison.
    stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: false } });
    return stream;
  }

  // Level check: track the loudest moment while recording, so near-silent or tiny clips get flagged.
  // Empty-clip check, robust to auto gain: speech makes the loudest 50 ms windows much louder
  // than the quietest ones; silence or steady room hiss stays flat. Flag the clip when the
  // loudest window is under ~2.5x the quiet floor, or when it is near digital silence.
  const MIN_PEAK = 0.004;
  const MIN_CONTRAST = 2.5;
  let levels = [];
  const MIN_MS = 300;
  let audioCtx = null, analyser = null, levelTimer = null, peak = 0, recStart = 0;

  function startLevel(s) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.resume?.();
      const src = audioCtx.createMediaStreamSource(s);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      src.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      peak = 0; levels = [];
      levelTimer = setInterval(() => {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        if (rms > peak) peak = rms;
        levels.push(rms);
        const bar = document.querySelector(".level-fill");
        if (bar) bar.style.width = Math.min(100, Math.round(rms * 600)) + "%";
      }, 50);
    } catch (e) { analyser = null; peak = 1; } // can't measure: don't block anyone
  }
  function isQuiet() {
    if (!levels.length) return peak < MIN_PEAK; // couldn't measure (peak was set to 1 → not quiet)
    const sorted = levels.slice().sort((a, b) => a - b);
    const floor = sorted[Math.floor(sorted.length * 0.2)] || 0;
    if (peak < MIN_PEAK) return true;
    return floor > 0 && peak / floor < MIN_CONTRAST;
  }

  // iPhones route playback to the quiet earpiece while the mic is open, so release it after each take.
  function releaseMic() {
    try { stream?.getTracks().forEach(t => t.stop()); } catch (e) {}
    stream = null;
  }

  function stopLevel() {
    clearInterval(levelTimer); levelTimer = null;
    analyser = null;
  }

  async function startRec(key) {
    if (recorder) stopRec();
    let s;
    try { s = await ensureStream(); }
    catch (e) { state.micError = true; render(); return; }
    startLevel(s);
    recStart = Date.now();
    const mime = pickMime();
    const chunks = [];
    recorder = new MediaRecorder(s, mime ? { mimeType: mime } : undefined);
    recKey = key;
    recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    recorder.onstop = () => {
      const type = recorder?.mimeType || mime || "audio/webm";
      const blob = new Blob(chunks, { type });
      const old = state.items[key];
      if (old?.url) URL.revokeObjectURL(old.url);
      stopLevel();
      releaseMic();
      const quiet = isQuiet() || Date.now() - recStart < MIN_MS;
      state.items[key] = { blob, url: URL.createObjectURL(blob), mime: type, status: state.offline ? "local" : "ready", quiet, jpShown: state.showJp, demoHeard: state.demoHeard[key] || "" };
      state.zipped = false;
      recorder = null; recKey = null;
      render();
      if (ELDER && !quiet) new Audio(state.items[key].url).play().catch(() => {});
    };
    recorder.start();
    stopTimer = setTimeout(stopRec, MAX_MS);
    render();
  }
  function stopRec() {
    clearTimeout(stopTimer);
    if (recorder && recorder.state !== "inactive") recorder.stop();
  }

  function playBack(key) {
    const it = state.items[key];
    if (!it) return;
    new Audio(it.url).play().catch(() => {});
  }

  // ── offline mode ───────────────────────────────────────
  function goOffline() {
    if (state.offline) return;
    state.offline = true;
    Object.values(state.items).forEach(it => { if (["failed", "sent", "uploading", "ready"].includes(it.status)) it.status = "local"; });
    render();
  }
  async function probeServer() {
    if (state.offline || !S.saveEndpoint) return;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 7000);
    try { await fetch(S.saveEndpoint + "?ping=" + Date.now(), { mode: "no-cors", cache: "no-store", signal: ctl.signal }); }
    catch (e) { goOffline(); }
    finally { clearTimeout(timer); }
  }
  window.addEventListener("beforeunload", e => {
    if (state.offline && !state.zipped && Object.values(state.items).some(it => it.status === "local")) {
      e.preventDefault(); e.returnValue = "";
    }
  });

  // Minimal .zip writer (no compression: the audio is already compressed)
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], central = []; let offset = 0;
    const d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const f of files) {
      const name = enc.encode(f.name), data = f.data, crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, time, 2], [12, date, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2]]
        .forEach(([o, v, n]) => n === 4 ? lh.setUint32(o, v, true) : lh.setUint16(o, v, true));
      parts.push(new Uint8Array(lh.buffer), name, data);
      const ch = new DataView(new ArrayBuffer(46));
      [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, time, 2], [14, date, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, offset, 4]]
        .forEach(([o, v, n]) => n === 4 ? ch.setUint32(o, v, true) : ch.setUint16(o, v, true));
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    }
    const size = central.reduce((a, b) => a + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, size, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
  }
  async function downloadZip() {
    const enc = new TextEncoder(), files = [], clips = [];
    for (const [key, it] of Object.entries(state.items)) {
      if (!it.blob) continue;
      const name = `${key}__${state.code}.${extFor(it.mime)}`;
      files.push({ name, data: new Uint8Array(await it.blob.arrayBuffer()) });
      clips.push({ word: key, file: name, jyutpingShown: !!it.jpShown, demo: it.demoHeard || "", quiet: !!it.quiet });
    }
    const info = {
      project: "識聽識講，唔識寫", contributor: state.code, group: state.group, origin: state.origin.slice(0, 40),
      consentPublic: state.consentPublic, consentResearch: state.consentResearch,
      page: ELDER ? "elder" : "normal", language: HANS.on() ? "zh-Hans" : state.lang, created: new Date().toISOString(), clips
    };
    files.push({ name: "info.json", data: enc.encode(JSON.stringify(info, null, 1)) });
    const blob = makeZip(files);
    const a = el("a", { href: URL.createObjectURL(blob), download: `teng1dou2_${state.code}.zip` });
    document.body.append(a); a.click(); a.remove();
    state.zipped = true; render();
  }
  function sendPanel(L, list) {
    const n = list.filter(w => state.items[w.key]?.blob).length;
    const W = S.wechat || {};
    return el("section", { class: "panel send-panel" },
      el("h2", null, L.sendTitle),
      el("h3", null, L.sendStep1),
      n ? el("button", { type: "button", class: "btn solid wide", onclick: downloadZip }, L.downloadBtn(n)) : el("p", { class: "muted" }, L.sendNotYet),
      state.zipped ? el("p", { class: "rec-status ok" }, L.downloaded) : null,
      el("h3", null, L.sendStep2),
      W.qr ? el("img", { src: W.qr, alt: "WeChat QR", class: "wechat-qr", width: "220", height: "220" }) : null,
      W.url ? el("p", null, el("a", { class: "btn ghost", href: W.url }, L.wechatOpen)) : null,
      el("p", { class: "muted" }, L.qrHint),
      el("h3", null, L.sendStep3),
      el("p", null, L.sendHow));
  }

  // ── upload ─────────────────────────────────────────────
  function toBase64(blob) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result).split(",")[1] || "");
      r.onerror = rej;
      r.readAsDataURL(blob);
    });
  }

  async function upload(key) {
    const it = state.items[key];
    if (!it) return;
    if (state.offline) { it.status = "local"; render(); return; }
    if (!S.saveEndpoint) return;
    it.status = "uploading"; render();
    // "-jp" at the end of the upload_id = Jyutping was showing when this take was recorded.
    const uploadId = state.code + "-" + key + "-" + Date.now().toString(36) + (it.jpShown ? "-jp" : "") + (it.demoHeard ? "-demo" + it.demoHeard : "");
    try {
      const data = await toBase64(it.blob);
      await fetch(S.saveEndpoint, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          type: "audio", uploadId, contributor: state.code, group: state.group,
          origin: state.origin.slice(0, 40), consentPublic: state.consentPublic,
          consentResearch: state.consentResearch, word: key,
          mime: it.mime, ext: extFor(it.mime), data
        })
      });
      // The POST reply can't be read, so ask the script whether the file arrived.
      it.status = (await confirmSaved(uploadId)) ? "saved" : "sent";
      if (it.status === "saved") {
        state.done[key] = true;
        store.set("rec-done", JSON.stringify(state.done));
      }
    } catch (e) {
      it.status = "failed";
      goOffline(); // the server can't be reached: keep this and later takes on the page instead
    }
    render();
  }

  async function confirmSaved(uploadId) {
    for (let i = 0; i < 4; i++) {
      await new Promise(r => setTimeout(r, 1500));
      try {
        const r = await fetch(S.saveEndpoint + "?check=" + encodeURIComponent(uploadId));
        const j = await r.json();
        if (j.saved) return true;
      } catch (e) { return false; } // can't read the reply: treat as sent, unconfirmed
    }
    return false;
  }

  // Example audio for people who don't speak Cantonese: real recording if there is one,
  // otherwise the phone's Cantonese voice; disabled if neither exists.
  // One contributor's recording, picked at random once per word so replays sound the same.
  // Playing it before recording marks that take "-demo" (it may shape how the word is said).
  const demoPick = {};
  function demoClip(w) {
    if (!(w.key in demoPick)) {
      const C = window.CLIPS || {};
      const skip = new Set(S.demoExclude || []);
      // examples model fluent speech: native speakers (and heritage speakers) only, minus excluded voices
      const pool = (C[w.key] || C[w.key + "casual"] || [])
        .filter(e => !skip.has(e.s) && (!e.group || e.group === "native" || e.group === "heritage"));
      demoPick[w.key] = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
    }
    return demoPick[w.key];
  }
  function demoButton(w, L) {
    const btn = el("button", { type: "button", class: "small-btn demo" }, "▶ " + L.demo);
    const clip = demoClip(w);
    btn.addEventListener("click", () => {
      state.demoHeard[w.key] = clip ? clip.s : "tts"; // which voice they heard
      btn.classList.add("is-playing");
      if (clip) {
        const a = new Audio(clip.file);
        const off = () => btn.classList.remove("is-playing");
        a.addEventListener("ended", off); a.addEventListener("error", off);
        a.play().catch(off);
      } else {
        window.T2.play(w.key, w.hanzi, () => btn.classList.remove("is-playing"));
      }
    });
    if (!clip) window.T2.source(w.key, w.hanzi).then(src => {
      if (src === "none") { btn.disabled = true; btn.textContent = L.demoMissing; }
    });
    return btn;
  }

  // ── views ──────────────────────────────────────────────
  const stage = document.getElementById("stage");
  const langBtn = document.getElementById("langBtn");
  const countLabel = document.getElementById("countLabel");

  function formView() {
    const L = t();
    return [
      state.offline ? el("p", { class: "offline-banner" }, L.offlineBanner)
        : !S.saveEndpoint ? el("div", { class: "error-box", style: "margin-bottom:1rem" }, L.noEndpoint) : null,
      el("section", { class: "panel" },
        el("h1", { style: "font-size:var(--s2)" }, L.introTitle),
        el("p", null, L.introBody)
      ),
      el("section", { class: "panel" },
        el("fieldset", { class: "choice" },
          el("legend", null, L.groupQ, el("span", { class: "req", "aria-hidden": "true" }, " *")),
          el("div", { class: "chips" }, ...Object.entries(L.groups).map(([k, label]) =>
            el("button", {
              type: "button", class: "chip" + (state.group === k ? " is-on" : ""),
              "aria-pressed": state.group === k ? "true" : "false",
              onclick: () => { state.group = k; store.set("rec-group", k); if (state.formError === "group") state.formError = false; render(); }
            }, label)))
        ),
        el("div", { class: "form-row" },
          el("label", { class: "text-label", for: "origin" }, L.originQ),
          el("input", {
            id: "origin", class: "field", type: "text", maxlength: "40", value: state.origin,
            placeholder: L.originPh, autocomplete: "off",
            oninput: e => { state.origin = e.target.value; store.set("rec-origin", e.target.value); }
          })
        ),
        el("details", { class: "privacy" },
          el("summary", null, L.privacyTitle),
          el("dl", null, ...L.privacy.flatMap(([h, txt]) => [el("dt", null, h), el("dd", null, txt)]))),
        el("label", { class: "consent" },
          el("input", { type: "checkbox", checked: state.consentPublic, onchange: e => { state.consentPublic = e.target.checked; state.formError = false; } }),
          el("span", null, el("strong", null, L.consentPublic))),
        el("label", { class: "consent" },
          el("input", { type: "checkbox", checked: state.consentResearch, onchange: e => { state.consentResearch = e.target.checked; } }),
          el("span", null, L.consentResearch)),
        el("div", { class: "code-box" },
          el("div", null, L.yourCode, "：", el("b", null, state.code)),
          el("div", { class: "muted" }, L.codeNote)),
        state.formError ? el("p", { class: "rec-status err", style: "margin-top:1rem" }, state.formError === "group" ? L.groupRequired : L.required) : null,
        el("p", { style: "margin-top:1.25rem" },
          el("button", {
            type: "button", class: "btn solid wide",
            onclick: () => {
              if (!state.group) { state.formError = "group"; render(); return; }
              if (!state.consentPublic) { state.formError = "consent"; render(); return; }
              state.phase = "record"; render(true);
            }
          }, L.start)),
        el("p", { class: "muted" }, L.micHelp),
        el("p", null, el("button", {
          type: "button", class: "small-btn",
          onclick: () => {
            state.code = newCode(); state.done = {}; state.items = {};
            state.group = ""; state.origin = ""; state.consentPublic = false; state.consentResearch = false;
            store.set("rec-code", state.code); store.set("rec-done", "{}");
            store.set("rec-group", ""); store.set("rec-origin", "");
            render(true);
          }
        }, L.newPerson))
      )
    ];
  }

  function takeList(L) {
    // Words marked `twice` get two takes: normal first (so "standard" doesn't colour it), then standard.
    const imitating = state.group === "none";
    return S.recordList.flatMap(w => w.twice && !imitating
      ? [{ ...w, key: w.key + "casual", take: L.casual }, { ...w, key: w.key + "standard", take: L.standard }]
      : [w]);
  }

  // ── 長輩模式: one word per screen ──
  function elderView() {
    const L = t();
    if (!pickMime() && pickMime() !== "") return [el("div", { class: "error-box" }, L.noRecorder)];
    const list = takeList(L);
    const pending = list.filter(w => state.items[w.key]?.status === "uploading").length;
    const failed = list.filter(w => ["failed", "sent"].includes(state.items[w.key]?.status));

    if (state.eIdx >= list.length && state.offline) {
      return [el("section", { class: "panel elder-done" }, el("h1", null, L.elderDone)), sendPanel(L, list),
        el("p", null, el("button", { type: "button", class: "btn ghost", onclick: () => { state.eIdx = list.length - 1; render(true); } }, L.elderBack))];
    }
    if (state.eIdx >= list.length) {
      return [el("section", { class: "panel elder-done" },
        el("h1", null, L.elderDone),
        el("p", null, pending ? L.elderSaving(pending) : failed.length ? "" : L.elderAllSaved),
        failed.length ? el("button", { type: "button", class: "btn solid wide", onclick: () => failed.forEach(w => upload(w.key)) }, L.elderRetry(failed.length)) : null,
        el("p", null, el("button", { type: "button", class: "btn ghost", onclick: () => { state.eIdx = list.length - 1; render(true); } }, L.elderBack)))];
    }

    const w = list[state.eIdx];
    const it = state.items[w.key];
    const recording = recKey === w.key;
    const next = () => {
      if (it && !["saved", "uploading"].includes(it.status)) upload(w.key);
      state.eIdx++; render(true);
    };
    const imitating = state.group === "none";

    return [
      state.offline && state.eIdx === 0 ? el("p", { class: "offline-banner" }, L.offlineBanner) : null,
      state.micError ? el("div", { class: "error-box", style: "margin-bottom:1rem" }, L.micDenied) : null,
      state.eIdx === 0 ? el("section", { class: "panel quiet" }, el("p", null, imitating ? L.howToNone : L.elderHowTo)) : null,
      el("section", { class: "panel elder-card" },
        el("div", { class: "elder-step" }, L.elderStep(state.eIdx + 1, list.length)),
        el("div", { class: "elder-word", lang: "zh-Hant" }, w.hanzi),
        w.hint ? el("div", { class: "elder-hint" }, g(w.hint)) : null,
        w.take ? el("div", { class: "elder-take" }, w.take) : null,
        imitating ? el("div", { class: "elder-demo" }, demoButton(w, L)) : null,
        // before a take (or while recording): one big record button
        !it || recording ? el("button", {
          type: "button", class: "elder-rec" + (recording ? " is-recording" : ""),
          onclick: () => (recording ? stopRec() : startRec(w.key))
        }, el("span", { class: "dot", "aria-hidden": "true" }), recording ? L.elderStop : L.elderTap) : null,
        recording ? el("div", { class: "level elder-level", "aria-hidden": "true" }, el("span", { class: "level-fill" })) : null,
        it && !recording && it.quiet ? el("p", { class: "rec-status err elder-warn" }, L.quiet) : null,
        // after a take: "next" comes first, re-record last and smaller, so it isn't tapped by mistake
        it && !recording ? el("div", { class: "elder-actions" },
          el("button", { type: "button", class: "btn solid wide elder-big", onclick: next }, it.quiet ? L.elderKeep : L.elderNext),
          el("button", { type: "button", class: "btn ghost wide", onclick: () => playBack(w.key) }, L.elderListen),
          el("button", { type: "button", class: "elder-redo", onclick: () => startRec(w.key) },
            el("span", { class: "dot", "aria-hidden": "true" }), L.elderRedo)) : null
      ),
      state.eIdx > 0 ? el("p", null, el("button", { type: "button", class: "btn ghost", onclick: () => { stopRec(); state.eIdx--; render(true); } }, L.elderBack)) : null
    ];
  }

  function recordView() {
    const L = t();
    if (!pickMime() && pickMime() !== "") return [el("div", { class: "error-box" }, L.noRecorder)];
    const imitating = state.group === "none";
    const list = takeList(L);
    const rows = list.map(w => {
      const it = state.items[w.key];
      const recording = recKey === w.key;
      const busy = it?.status === "uploading";
      let status = "", cls = "rec-status";
      if (it?.status === "uploading") status = L.uploading;
      else if (it?.status === "saved") { status = L.saved; cls += " ok"; }
      else if (it?.status === "sent") { status = L.sent; }
      else if (it?.status === "failed") { status = L.failed; cls += " err"; }
      else if (it?.status === "local") { status = L.local; cls += " ok"; }
      else if (state.done[w.key]) { status = L.saved; cls += " ok"; }
      else if (it?.quiet && !recording) { status = L.quiet; cls += " err"; }
      const uploaded = it && (it.status === "saved" || it.status === "local");
      const retry = it && (it.status === "sent" || it.status === "failed");

      return el("div", { class: "rec-item" },
        el("div", null,
          el("div", { class: "rec-word", lang: "zh-Hant" }, w.hanzi,
            w.hint ? el("span", { class: "rec-hint" }, g(w.hint)) : null),
          w.take ? el("div", { class: "rec-take" }, w.take) : null,
          state.showJp && w.jp ? jpEl(w.jp) : null),
        el("div", { class: "done-mark" + (state.done[w.key] || it?.status === "local" ? " on" : ""), "aria-hidden": "true" }, "✓"),
        el("div", { class: "rec-actions" },
          el("button", {
            type: "button", class: "rec-btn" + (recording ? " is-recording" : ""),
            disabled: busy || (recKey && !recording) ? true : null,
            onclick: () => (recording ? stopRec() : startRec(w.key))
          }, el("span", { class: "dot", "aria-hidden": "true" }), recording ? L.stop : (it ? L.redo : L.record)),
          imitating && !recording ? demoButton(w, L) : null,
          it && !recording ? el("button", { type: "button", class: "small-btn", onclick: () => playBack(w.key) }, L.listen) : null,
          it && !recording && !uploaded ? el("button", {
            type: "button", class: "small-btn solid", disabled: busy || !S.saveEndpoint ? true : null,
            onclick: () => upload(w.key)
          }, retry ? L.reupload : (it.quiet ? L.uploadAnyway : L.upload)) : null,
          recording
            ? el("span", { class: "level", "aria-hidden": "true" }, el("span", { class: "level-fill" }))
            : el("span", { class: cls, "aria-live": "polite" }, status)
        )
      );
    });
    const n = list.filter(w => state.done[w.key]).length;
    return [
      state.offline ? el("p", { class: "offline-banner" }, L.offlineBanner) : null,
      state.micError ? el("div", { class: "error-box", style: "margin-bottom:1rem" }, L.micDenied) : null,
      el("section", { class: "panel quiet" },
        el("p", null, imitating ? L.howToNone : L.howTo),
        el("label", { class: "toggle" },
          el("input", {
            type: "checkbox", role: "switch", checked: state.showJp,
            onchange: e => { state.showJp = e.target.checked; store.set("rec-jp", state.showJp ? "1" : "0"); render(); }
          }),
          el("span", { class: "toggle-track", "aria-hidden": "true" }),
          el("span", null, L.showJp)),
        state.showJp ? el("p", { class: "muted jp-note" }, L.jpNote) : null),
      el("section", { class: "panel" }, ...rows),
      n === list.length && !state.offline ? el("section", { class: "panel mirror" }, el("p", null, el("strong", null, L.allDone))) : null,
      state.offline ? sendPanel(L, list) : null,
      el("p", { style: "margin-top:1rem" },
        el("button", { type: "button", class: "btn ghost", onclick: () => { stopRec(); state.phase = "form"; render(true); } }, L.back))
    ];
  }

  function render(moveFocus) {
    const L = t();
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant-TW" : "en";
    document.title = L.introTitle;
    document.getElementById("barTitle").textContent = L.title;
    langBtn.textContent = L.langBtn;
    const keys = S.recordList.flatMap(w => (w.twice && state.group !== "none" ? [w.key + "casual", w.key + "standard"] : [w.key]));
    const n = keys.filter(k => state.done[k] || state.items[k]?.status === "local").length;
    countLabel.textContent = state.phase === "record" ? L.count(n, keys.length) : "";
    stage.replaceChildren(...(state.phase === "form" ? formView() : ELDER ? elderView() : recordView()).filter(Boolean));
    if (moveFocus) { stage.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }
  }

  langBtn.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    store.set("lang", state.lang);
    render();
  });
  render();
  probeServer();
})();
