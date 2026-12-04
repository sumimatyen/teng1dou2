# 識聽識講，唔識寫 / Can hear it, can say it, can't write it

Interactive companion for the 校學士 capstone exhibition (X.EDU, 12/18–12/20). Visitors scan the QR code on the poster.
Static site: no backend, nothing is recorded. Hosted on GitHub Pages.

## Editing
- **Words, glosses, notes, all interface text (中／EN):** `content.js`. `app.js` doesn't need touching.
- **諧音 column:** placeholder examples. Replace with ones your students actually wrote.

## Recordings
Put files in `audio/`, named exactly as below, in `.mp3` (or change `audioExt` in `content.js`, e.g. to `m4a`).
Until a file exists, standard items use the phone's built-in Cantonese voice if it has one; 懶音 items show "錄音待補".

| Step | Files |
|---|---|
| 1 聽完寫低 | `m4goi1` `sik6faan6` `jyut6jyu5` |
| 2 六個聲調 | `si1` `si2` `si3` `si4` `si5` `si6` |
| 3 不靠注音 | `nei5hou2` `jat1cai4` `leng3` |
| 4 聽唔聽到分別 | `ngo5` `o5` `nei5` `lei5` `gwong2dung1waa2` `gong2dung1waa2` |

18 clips total. Tip: record each standalone, leave ~0.3 s silence at each end, phone voice memo is fine.

## Collecting recordings from other people
`record.html` (not linked from the main site) lets contributors record each word on their phone.
They see only characters and meanings, never Jyutping. Recordings go to the Drive folder
"teng1dou2 recordings", with one row per clip in the Sheet's "recordings" tab (contributor code, group, place, consent).

## Transcription page
`transcribe.html` plays the words in `transcribeList` (content.js) and asks people to write them down,
plus which method they used. Rows go to the "responses" tab with step `transcribe` / `transcribe-method`.
It uses the same audio files as the main site.

## Thoughts box
End of the main site and the transcription page. Rows have step `thoughts` (up to 1000 characters).

## 像不像母語者？ page
`native.html` plays several unlabelled voices saying 詩史試時市事 (learners mixed with native speakers, taken from
`audio/manifest.js`), asks "does this sound native? why?", then reveals who each voice was without scoring.
Settings: `nativeJudge` in content.js (how many voices, max learners, exclusions, each learner's L1 tonal/nontonal).
Rows: `native-set` (which speaker was A–F), `native-judge`, `native-why`, `native-why-text`, `native-mirror`, `thoughts`.
Linked from the end of the main site.

## Booth kiosk mode
Open any page with `?kiosk=1` on the booth tablet (e.g. `https://…/teng1dou2/?kiosk=1`). After 60 s untouched it asks
"還有人在嗎？" and, with no answer in 15 s, goes back to the start with a new session and default language.
`?idle=90` changes the wait; `?kiosk=0` turns it off. Not active on record.html.
