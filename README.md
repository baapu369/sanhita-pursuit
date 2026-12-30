# Sanhita Pursuit

A 3D police story game that teaches criminal procedure under the **Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)**, with the old **CrPC** numbers beside the new ones. One level per class of the PW Judiciary BNSS series.

© 2026 Aristotle. All rights reserved. See `LICENSE`.

## The story

You are an Inspector of the Economic Offences Wing, Mumbai, working with **ACP Meera Rane**. Your target is **Kailash "Kaagaz" Bhandari**, a forger who, in March 2025, pledged forged fixed deposit receipts worth ₹5 crore at the (fictional) Sahyadri Urban Co-operative Bank and walked away with ₹4.8 crore. Because the fraud happened after 1 July 2024, he is booked under the BNS:

| BNS | Old IPC | Offence | Punishment | First Schedule (BNSS) |
|---|---|---|---|---|
| 318(4) | 420 | Cheating and dishonestly inducing delivery of property | Up to 7 years and fine | Cognizable, non-bailable, Magistrate of the first class |
| 336(3) | 468 | Forgery for the purpose of cheating | Up to 7 years and fine | Cognizable, non-bailable, Magistrate of the first class |
| 338 | 467 | Forgery of a valuable security, will, etc. | Life, or up to 10 years, and fine | Non-cognizable (cognizable only for a Central Government promissory note), non-bailable, Magistrate of the first class |

Kaagaz tries a loophole at every step; you stop him with the exact words of the law. The life-sentence offence that a Magistrate of the first class tries (BNS 338) is the hook for Levels 2 and 3. From Level 3 his stamp-maker Munna Stamp and the racket's victims, including bank officer Asha Patil, join the story.

## Levels

One level per class. Every level has case films, a class break with Vidhi the robot tutor, arguments in court between the Public Prosecutor and the defence, a word-by-word rebuild of one section, and the sea link chase.

| Level | Title | Class | What it teaches |
|---|---|---|---|
| 1 | The Paper King | Class 1 | Three ways an offence reaches court, balancing of interests, inherent power (s.528 / 482), Sakiri Vasu (s.175(3) / 156(3)) |
| 2 | The Ladder of Courts | Class 2 | s.6 classes of courts, ss.22 and 23 sentencing powers, community service, s.24 (30) default imprisonment, s.21 and the First Schedule |
| 3 | Commit or Submit | Class 3 | Why s.21 names the High Court and the Court of Session (s.447, s.222(2)), stages of a case, committal under ss.232 (209) and 362 (323), submission under s.364 (325) |
| 4 | Who Takes Cognizance? | Class 4 | s.210 (190) three doors of cognizance, s.211 (191) transfer on the accused's application, s.212 (192) making over, s.213 (193) Court of Session, irregularities ss.506 and 507 (460, 461) |
| 5 | Three Stages | Class 5 | Investigation (s.2(1)(l)), inquiry (s.2(1)(k)) and trial; inquest and post-mortem; police report; further investigation s.193(9) and its new proviso; complaint cases; overlaps |
| 6 | The FIR | Class 6 | s.173 in full: zero FIR, e-FIR signed within three days, women and disabled informants, free copy to informant or victim, preliminary enquiry, SP and Magistrate remedies; s.181 police statements |
| 7 | What the FIR Proves | Class 7 | Evidentiary value of the FIR (corroborate, contradict, dying declaration, admission, discovery), delay (Ramdas, Gurmit Singh), Lalita Kumari, quashing a false FIR under s.528 |
| 8 onwards | Next classes | | Slots ready |

### What happens in a level
- **Case films** tell the story of Kaagaz, Munna Stamp and their racket, with a board like the teacher's.
- **Class break with Vidhi:** the case pauses and you go to a classroom. Vidhi, a robot tutor, teaches the sections on a big board with CrPC and BNSS side by side, then asks you to **open the book** at the section and read the changed words, and checks you with a question or two.
- **Arguments in court:** Adv. Sunita Joshi (Public Prosecutor) and Adv. Vikram Shirke (defence) each try to sway the judge. Some quote the old CrPC where the BNSS now says something else, some twist the meaning, and some are right. You are the police officer in the case: say whether each submission is right, then pick the exact law that settles it. Points for each right call, points lost and Kaagaz's escape meter up for each wrong one.
- **Word by word:** rebuild one section in its exact words and order; fake pieces (often the old CrPC wording) cost points.
- **Sea link chase:** steer into the lane with the right answer at six toll gates.

### Sections tracker
The case board and the pause screen have a **Sections tracker**: every BNSS chapter and all 531 sections, with the sections in the game marked, the ones in levels you have solved marked differently, the old CrPC numbers, and the other Acts touched (BSA, BNS). As classes are added, add their sections to `js/data/coverage.js`.

**Pause** (top bar, dialogue bar, chase, films, or the P or Esc key) freezes everything. **CrPC ⇄ BNSS** opens the sections book: each section in full, BNSS and CrPC side by side, with the changed words highlighted, grouped by level, plus the offences in the story.

Every film can be watched again from the **Film library**. **Learn mode** has no timers; **Challenge mode** adds timers and a faster chase.

## Sources
The bare text of the BNSS, CrPC and BSA (India Code, LawGist, Devgan, WritingLaw), the class transcripts, and notes on LegalBites and LawBhoomi for case law (Lalita Kumari v. Govt. of U.P., (2014) 2 SCC 1; State of Punjab v. Gurmit Singh (1996); Ramdas v. State of Maharashtra (2006); Thulia Kali v. State of Tamil Nadu (1972); Sakiri Vasu v. State of U.P., (2008) 2 SCC 409). Where they differ, the bare Act wins.

## Where the exact words differ from the class

The classes were checked against the bare Act. The game follows the bare text and says so where it matters.

- **s.21 proviso:** offences under BNS ss.64 to 71 "shall be tried **as far as practicable** by a Court presided over by a woman" (the class said they must be).
- **First Schedule, Part II:** "**3 years and upwards** but not more than 7 years" goes to the Magistrate of the first class (the class said "more than 3 years").
- **s.24(1)(b):** one-fourth of "the term of imprisonment **which the Magistrate is competent to inflict** as punishment for the offence" (the class said one-fourth of the maximum punishment).
- **s.222(2):** the Court of Session takes cognizance **without the case being committed to it**, on the Public Prosecutor's written complaint (the class said "exclusively triable").
- **s.364(3):** "fresh trial" is the teacher's gloss; the section lists the CJM's powers. The bond is a bond or bail bond **under s.125** (old s.106).
- **s.175(3)** needs an application "supported by an affidavit made under sub-section (4) of section 173" (beyond Class 1).
- **s.212:** "marking" (sending a case on without cognizance) is court practice; the word is not in the Act.
- **s.358** (old 319, adding a person who appears guilty) is the exception the class called "558".
- **s.506(e):** cognizance under s.210(1)(a) or (b) by a Magistrate not empowered, erroneously in good faith, is not set aside merely for that. The class's "failure of justice" test comes from s.511 (old 465), not s.506.
- **s.193(9):** the class said further investigation needs no permission in the book. True of the CrPC; the BNSS proviso now requires **the permission of the Court trying the case during the trial**, within ninety days.
- **Police manual "three months":** mentioned in class; not in the BNSS.
- **s.173(3):** the BNSS says "preliminary **enquiry**" for offences punishable "for **three years or more** but **less than seven years**" (the class said "more than 3"). Seven-year offences such as BNS 318(4) are outside it.
- **s.181(1):** the class said statements to police have "zero value" and cannot be used to contradict. The proviso lets the accused, and the prosecution with the Court's permission, use them to contradict a prosecution witness under s.148 BSA.
- **Gurmit Singh:** the class said no explanation is needed for delay in sexual offences; the Court said such delay is common and not by itself fatal, and looked at it with sensitivity.
- **s.482 heading:** the official India Code copy of the CrPC says "Saving of inherent **power** of High Court"; the BNSS s.528 says "powers".
- The JMFC fine limit is **₹50,000** (CrPC ₹10,000); the JMSC limit is **₹10,000** (CrPC ₹5,000).

## Controls
- **Walk:** arrow keys or W A S D, or tap the ground. Walk into a glowing ring to act.
- **Choices:** tap an answer, or press A, B, C or D.
- **Chase:** left and right arrows or A and D, the on-screen arrows, or swipe.
- **Films:** Back, Pause, Sections, Next line, Skip film.
- **Pause:** the Pause button or the P or Esc key.

## Put it online
Run your usual publish script from the folder that holds the zip:
```
python publish_game.py sanhita-pursuit.zip
```
It creates the repository `sanhita-pursuit` and turns on GitHub Pages. The game is then at `https://<your-account>.github.io/sanhita-pursuit/`.

Opening `index.html` by double-clicking does not work, because browsers block this kind of game from local files.

## Adding a lesson
Levels 2 onwards are written as scripts and played by the episode kit (`js/epkit.js`):
- `js/epN/script.js`: films, lines, the class break (`CLASSES`), court arguments (`ARGUE`), quiz questions, word-by-word section, chase gates, the list of beats (`BEATS`) and the case diary.
- `js/epN/epN.js`: three lines that hand the script to the kit (copy from `js/ep2/ep2.js`).
- `js/data/episodes.js`: switch the level on in the case board.
- `js/data/sections.js`: add the level's sections to the book, BNSS and CrPC side by side, with changed words in `[[ ]]`.
- `js/data/coverage.js`: add the level's BNSS sections to the tracker.
- Voices: `node tools/lines.mjs epN`, then `python3 tools/voices.py epN` (needs `kokoro-onnx` and its model files). All characters speak Indian English with Kokoro's Hindi voices. A line with no recording is read by the browser's own voice, with captions always on.

## Saving
Each inspector card keeps its own scores and the films watched, in this browser.

## Credits
3D engine: three.js (MIT licence, see `js/lib/THREE-LICENSE.txt`). Voices made with the Kokoro text-to-speech model (Apache 2.0). Music and sound effects are generated in code. Statutory text is quoted from the BNSS and BNS, 2023.

## Round 4 (Dec 29): what changed

- **Pause:** press Space (or P) to pause and resume. The pause menu is a bar at the side, so the scene and the blackboard stay visible. Opening the book or the tracker from the pause bar no longer replaces a book Vidhi asked you to open, so the game can't get stuck.
- **Text size:** Normal, Large (the new default) or Extra large, in Voice, sound and text. The CrPC ⇄ BNSS book is wider and its text bigger.
- **Book:** opens at the sections being discussed now; "All sections in the game" shows the rest.
- **Hear the teacher:** wherever the game says what the teacher said, a red link opens her class video at that moment (times from the transcripts; they may start a few seconds early). The book shows the same link under each section. Links: js/data/teacher.js.
- **Section drill:** every level now has a drill: name the old CrPC number, then say what changed. Earlier levels' sections come back for revision (js/data/drills.js, js/games/drill.js).
- **Amicus curiae:** Mr. Anand Rao, Senior Advocate. In every level the judge asks him two questions on whether or how a section applies; you predict his answer (js/data/amicus.js).
- **Voices:** each line is spoken a sentence at a time (long sentences a clause at a time), so Kokoro no longer drops words; the Hindi voices are blended with livelier English voices, and exclamations and questions come quicker and higher.

### Sources used for the amicus
- Bare Acts: BNSS ss.6, 23, 173, 193(9), 213, 222(2), 223(1), 232, 358, 362, 528, 531(2)(a); BNS s.358; BSA ss.26, 148, 160.
- LawBhoomi: Constitution of Criminal Courts and Their Powers (still gives the old ten thousand rupee fine, which the amicus corrects); Quash Petition in High Court (Madhu Limaye); What is First Information Report with Important Case Laws (Lalita Kumari, Ramdas); Difference Between Charge Sheet and FIR (Pandurang Chandrakant Mhatre); Vinubhai Haribhai Malaviya vs State of Gujarat.
- Supreme Court: Parvinder Singh v. Directorate of Enforcement, 2026 INSC 519 (s.223(1) proviso applies to complaints filed before 1 July 2024).

## Round 5 (Dec 29): more play, less reading

- **Voices:** Kokoro's four Hindi voices only (hf_alpha, hf_beta, hm_omega, hm_psi), no blending. English words get Indian English sounds in tools/indian.py (retroflex t and d, dental th, tapped r that is always spoken, pure e and o, v for w); Indian names and Hindi words are spoken from their Devanagari spelling with espeak's Hindi phonemes. Add new names to NAMES in tools/indian.py.
- **Cache safety:** sound files are named by their content, and tools/stamp.py gives every module the same ?v= build stamp. Run `python3 tools/stamp.py` last, before publishing.
- **New building blocks (beats in a script's BEATS list):**
  - `{ t: 'deadline' }` with `export const DEADLINE = { start, intro, win, lose, gates: [{ q, lanes, a }] }` — the 24-hour drive (s.58 BNSS).
  - `{ t: 'raid' }` with an entry in js/data/raid.js, and `{ t: 'raidReview', place, from: 'ep5' }` two levels later.
  - `{ t: 'boss' }` with an entry in js/data/boss.js: three tricks, each blocked by a typed section number.
  - `{ t: 'drill' }` — typed CrPC numbers and "what changed" for every pair in js/data/sections.js (add a DRILLS entry per new pair).
  - `{ t: 'amicus', place }` with two entries in js/data/amicus.js.
  - Court arguments (`{ t: 'argue' }`) are now live: the OBJECTION button (or O) is open while each lawyer speaks; the judge's patience meter drops for wrong objections and missed misquotes.
  - Class breaks: add a moving diagram per step in js/data/diagrams.js, keyed "level:class:step" (kinds: lift, flow, roads, compare). Long lines are shown two lines at a time.
- **Typed answers** (js/games/typein.js) accept 167, s.167, sec 167, section 167, u/s 167, 167 CrPC and sub-sections like 154(3).
- **Legal note on the raid:** under Radhakishan v. State of U.P. (AIR 1963 SC 822), an illegal search does not void the seizure; the court examines the recovery with care. The trial scene says exactly that.

## Round 6 (Dec 29): realistic look, listen again, tablets, Indian voices

- **Look, all made in code** (`js/world/look.js`): textures with surface relief (wood, marble, plaster, stone, concrete,
  asphalt) baked at load time; moving sea water that reflects the sky; a Mumbai skyline with lit windows and red
  aviation lights; rain; people walking the boulevard; glowing headlights and polished car paint. The sky now has a
  sun, haze and clouds, and every scene gets soft shadows and bounced light. The zip barely grows, since nothing is
  stored as image files.
- **Graphics setting**: Settings → Graphics: Fast, Normal or Best (saved in the browser). Phones start on Fast. If a
  laptop drops below about 28 frames a second, the game lowers the resolution by itself.
- **Listen again**: ↻ Again in the talk bar (or R) replays the line; ◀ (or B) goes back one line and plays on.
- **Tablets and touch**: when paused, the talk bar and film captions move aside so the pause panel never covers them;
  on narrow screens the pause panel is a strip at the top. Tap targets are at least 44 px.
- **Voices**: Settings → Voices. "Indian voice of this device" (the default) uses the device's own Indian English
  speech voices when it has them: Microsoft Neerja and Prabhat in Edge, Heera and Ravi on Windows, Google's English
  (India) voice on Android. Women's and men's parts get different voices where the device has both. Otherwise the
  game's recordings play.
- **Real models later**: GLB/FBX files from Sketchfab, Poly Pizza or Mixamo can replace the code-built cars, buildings
  and people. Keep each file small (under about 5 MB) and note the author for credits if the licence is CC-BY.

## Round 7 (Dec 29, evening): back to recorded voices, pause holds its place, film-style talk

- **Voices**: the game's recordings are the default again. "This device's Indian voice" stays in Settings → Voices.
- **Pause** freezes a recorded line mid-word and carries on from there (the audio is suspended, not stopped).
  Talk-bar text and the two-line bursts follow the game clock, so they wait too. Captions stay up until the voice ends.
- **CrPC beside BNSS**: `js/data/crpcnotes.js` shows every line that names a BNSS section with the old CrPC number
  beside it (old IPC or Evidence Act for the other codes). The voices speak it too, from `tools/crpc-say.json`.
  Statute text read from the bare Act is left exactly as written. Add new lines there when a script names a section.
- **Level intro**: `js/data/intro.js` lists each level's sections (BNSS, old CrPC, one line on what it does);
  `js/intro.js` shows it at the start and Meera reads it.
- **Film-style conversation**: `makeDirector` (engine.js) cuts the camera to whoever speaks, over alternating
  shoulders; speakers gesture, judges nod, listeners turn. Courts and the city have it; the camera returns afterwards.
- Films have ↻ Again too.

## Round 8 (Dec 29, night): Indian accent fixed at the root, film scenes, study room

- **Why the voices sounded Chinese or Vietnamese**: the Hindi voices were being fed English sounds and English word stress,
  one word at a time. They were trained only on Hindi sounds, so the stress came out as sing-song pitch jumps. Now
  `tools/deva.py` writes every English word in Devanagari the way Hindi papers spell English (कोर्ट, सेक्शन,
  मजिस्ट्रेट), and espeak's Hindi rules turn that into sounds. The voices hear exactly what they were trained on.
  `tools/indian.py` → `phonemes()`; voices.py VERSION `v5-hinglish`. Add common words to `LEX` in deva.py if one
  ever sounds odd.
- **Film scenes** (`js/data/scenes.js`): every level's case films and court openings rewritten as conversation.
  `films[key]` replaces each shot's lines; `expand[key]` turns one script line into a whole exchange. New classes
  can add their scenes the same way.
- **Study room** (case board → Revision, Case files, Drafting, Exams):
  - `js/study.js`: each section's record (seen, tested, box, due). A miss comes back in a day; right answers in
    revision move it to a week, then a month. Three boxes up without opening the book = mastered.
    Questions are built from `js/data/intro.js` and `js/data/drills.js`, so new levels need no new code.
  - `js/data/casefiles.js` + `js/practice.js`: case files with a timeline of deadlines; each opens with its level.
  - `js/data/drafts.js`: drafting rounds (s.35(3) notice, s.187 remand application), scored against the bare text.
  - Exams: a 15-minute practice paper now; the 30-minute final exam opens when every class in `episodes.js` is built
    and solved.
  - The tracker colours each section: mastered, tested, seen.
