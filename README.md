# Sanhita Pursuit

A 3D police story game that teaches criminal procedure under the **Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)**, with the old **CrPC** numbers beside the new ones. One episode per class of the PW Judiciary BNSS series.

© 2026 Aristotle. All rights reserved. See `LICENSE`.

## The story

You are an Inspector of the Economic Offences Wing, Mumbai, working with **ACP Meera Rane**. Your target is **Kailash "Kaagaz" Bhandari**, a forger who, in March 2025, pledged forged fixed deposit receipts worth ₹5 crore at the (fictional) Sahyadri Urban Co-operative Bank and walked away with ₹4.8 crore. Because the fraud happened after 1 July 2024, he is booked under the BNS:

| BNS | Old IPC | Offence | Punishment | First Schedule (BNSS) |
|---|---|---|---|---|
| 318(4) | 420 | Cheating and dishonestly inducing delivery of property | Up to 7 years and fine | Cognizable, non-bailable, Magistrate of the first class |
| 336(3) | 468 | Forgery for the purpose of cheating | Up to 7 years and fine | Cognizable, non-bailable, Magistrate of the first class |
| 338 | 467 | Forgery of a valuable security, will, etc. | Life, or up to 10 years, and fine | Non-cognizable (cognizable only for a Central Government promissory note), non-bailable, Magistrate of the first class |

Kaagaz tries a loophole at every step; you stop him with the exact words of the law. The life-sentence offence that a Magistrate of the first class tries (BNS 338) is the hook for Episodes 2 and 3, where he bets on the "weakest rung of the ladder".

## Episodes

| # | Episode | Class | Status |
|---|---|---|---|
| 1 | The Paper King | Class 1: three ways an offence reaches court, balancing of interests, inherent power of the High Court (s.528 BNSS / 482 CrPC), Sakiri Vasu (s.175(3) / 156(3)) | Built |
| 2 | The Ladder of Courts | Class 2: s.6 classes of courts, ss.22, 23 sentencing powers, community service, s.24 (30) default imprisonment, s.21 and the First Schedule | Designed |
| 3 | Commit or Submit | Class 3: why s.21 names the High Court and the Court of Session (s.447 / 407, s.222(2)), the three competencies, committal under ss.232 (209) and 362 (323), submission under s.364 (325) | Designed |
| 4 to 13 | Later lessons | The next ten classes | Slots ready |

### Episode 1 in this build
1. **Case film 1, The forged FDs** at the bank: the crime and the three offences.
2. **Case film 2, Three roads to court**, then **Justice Square**: carry six bank files through the right arch (FIR, complaint to the Magistrate, the Magistrate's own knowledge).
3. **The police station refuses the FIR.** Walk the bank manager to the right building. The High Court sends you back; the Magistrate's court is right (Sakiri Vasu). The Magistrate asks for the affidavit that s.175(3) BNSS now requires. **Case film 3** on Sakiri Vasu and the new words of s.175(3).
4. **Case film 4, Balancing interests**, then the giant scale: three rounds where society and the accused pull at the scale; only the balanced answer keeps it level.
5. **Case film 5, Inherent power**, then **the torn bare Act**: Kaagaz has torn the page of s.528. Rebuild the section piece by piece in its exact words and order; fake pieces (the old CrPC "Code", "Notwithstanding", "every Criminal Court", "conferred upon", a made-up purpose) cost points. Meera then reads the whole section aloud. Then the **objection duel** in the High Court: Kaagaz fires seven arguments as flying scrolls; block each with the exact law before it hits you.
6. **Case film 6**, the petition is dismissed and Kaagaz runs. **Sea link chase**: steer into the lane with the right answer at eight toll gates.
7. **Case film 7**, the arrest. Results, then the **Case diary**, a printable revision page.

**Pause** (top bar, dialogue bar, chase, films, or the P or Esc key) freezes everything: timers, arguments, the chase and the voices. **CrPC ⇄ BNSS** (top bar, films, pause screen, case board) opens the sections book: each section in full, BNSS and CrPC side by side, with the changed words highlighted, plus the offences in the story (BNS and IPC). Episode 1 has s.528/482, s.175(3)/156(3), s.173(4)/154(3) and s.210(1)/190(1); each new episode adds its own sections in `js/data/sections.js`.

Every film can be watched again from the **Film library**. Wrong moves fill Kaagaz's **escape meter**. **Learn mode** has no timers; **Challenge mode** adds timers and a faster chase.

## Where the exact words differ from the class

The classes were checked against the bare Act. These points are where the bare text says something slightly different from what was said in class. The game follows the bare text and says so where it matters.

- **s.21 proviso:** offences under BNS ss.64 to 71 "shall be tried **as far as practicable** by a Court presided over by a woman" (the class said they must be).
- **First Schedule, Part II:** offences under other laws punishable with "imprisonment for **3 years and upwards** but not more than 7 years" go to the Magistrate of the first class; "less than 3 years or with fine only" to any Magistrate (the class said "more than 3 years").
- **s.24(1) proviso (b):** default imprisonment may not exceed one-fourth of "the term of imprisonment **which the Magistrate is competent to inflict** as punishment for the offence" (the class said one-fourth of the offence's maximum). The two match for theft before a JMFC, but not for an offence whose maximum is above the Magistrate's power.
- **Defamation of the President, Governor, Ministers and others:** under s.222(2) BNSS the Court of Session **takes cognizance without the case being committed to it, on a written complaint by the Public Prosecutor** (the class called it "exclusively triable by the Court of Session"; the First Schedule does list the Court of Session for that case of BNS 356(2)).
- **s.364(3):** the CJM may examine the parties, recall and examine witnesses, take further evidence and pass judgment; the words "fresh trial" are the teacher's gloss, not the section's.
- **s.364(1):** the second-class Magistrate's bond is a bond or bail bond **under s.125** (security for keeping the peace on conviction; old s.106 CrPC).
- **s.175(3)** has new words not covered in the class: the application must be "supported by an affidavit made under sub-section (4) of section 173", and the Magistrate considers the police officer's submission. Episode 1 teaches this and marks it as beyond the class.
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
Each episode lives in its own folder:
- `js/epN/script.js`: everything spoken or shown (films, lines, questions, the case diary).
- `js/epN/epN.js`: the flow of the episode, built from the shared activities in `js/games/` (choice cards, carry-and-sort, the objection duel, the lane chase) and the scenes in `js/world/`.
- `js/data/episodes.js`: add or switch on the episode on the case board.
- Voices: `node tools/lines.mjs epN`, then `python3 tools/voices.py epN` (needs `kokoro-onnx` and its model files), which writes `audio/epN/` and `js/data/voice-epN.js`. A line with no recording is read by the browser's own voice, with captions always on.

## Saving
Each inspector card keeps its own scores and the films watched, in this browser.

## Credits
3D engine: three.js (MIT licence, see `js/lib/THREE-LICENSE.txt`). Voices made with the Kokoro text-to-speech model (Apache 2.0). Music and sound effects are generated in code. Statutory text is quoted from the BNSS and BNS, 2023.
