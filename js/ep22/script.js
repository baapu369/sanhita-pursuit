// Episode 22 — "The Sessions Trial" — built from Class 22 of the BNSS series (trial before a Court of
// Session, ss.248 to 260).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · sj · pp · def · vidhi · kaagaz · vikas · bhosale

export const EP = {
  id: 'ep22', num: 22, title: 'The Sessions Trial',
  cls: 'Class 22: ss.248 to 260, trial before a Court of Session',
  sections: 's.248 (225) · s.249 (226) · s.250 (227) · s.251 (228) · s.252 (229) · s.254 (231) · s.256 (233) · s.258 (235)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'The steps of a Sessions trial', class: 'Class break: the Sessions trial', argue: 'Arguments in the Sessions Court', amicus: 'The amicus curiae', bareact: 's.258(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Discharge?', place: 'sessions',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'My Lord, my client Kaagaz was in Goa the night the guard died. There is not sufficient ground. Discharge him!' },
        { who: 'pp', text: 'My Lord, Vikas\'s phone shows three calls from Kaagaz that evening. And the stock register entry in Kaagaz\'s hand: "Ganpat knows. Settle it."' },
        { who: 'sj', text: 'The application is within sixty days of commitment, so I will hear it. But a discharge needs no sufficient ground. Here, I see ground.' }] },
      { cam: 'bench', board: {
          head: 'The road of a Sessions trial',
          list: ['s.248: the Public Prosecutor conducts it. s.249: he opens the case.', 's.250: discharge, if no sufficient ground (application within sixty days of commitment).', 's.251: charge, within sixty days of the first hearing on charge. s.252: plea of guilty.', 's.254: prosecution evidence. s.255: acquittal if no evidence. s.256: defence. s.257: arguments.', 's.258: judgment within thirty days of arguments, up to forty-five for reasons.'],
          foot: 'Every step now has a clock.' },
        lines: [
          { who: 'sj', text: 'Charge framed. Accused Vikas and Kaagaz, how do you plead?' },
          { who: 'kaagaz', text: 'Not guilty! A thousand times not guilty!' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The witness from Bhiwandi', place: 'sessions',
    shots: [
      { cam: 'bench', lines: [
        { who: 'bhosale', text: 'I saw Vikas push Ganpat, Sahib. I was too afraid to say it until today.' },
        { who: 'def', text: 'You are old, and it was dark!' },
        { who: 'bhosale', text: 'Old, yes. Blind, no. The loading lamps were on.' },
        { who: 'sho', text: 'My Lord, the accused Vikas has slipped out of the dock during the recess!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'sj', text: 'I will hear the parties on the steps of this trial.' },
  amicusIntro: { who: 'sj', text: 'Mr. Rao, assist the Court on the Sessions trial.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Old 225 to 237. Add twenty-three!' },
  wbwBefore: { who: 'kaagaz', text: 'The judge can sit on his judgment for years! My lawyers will make sure he does!' },
  wbwAfter: { who: 'vidhi', text: 'Section 258(1). After hearing arguments and points of law, if any, the Judge shall give a judgment in the case, as soon as possible, within a period of thirty days from the date of completion of arguments, which may be extended to a period of forty-five days for reasons to be recorded in writing.' },
  chaseGo: { who: 'meera', text: 'Vikas is out of the dock! Answer each gate before he leaves the court building!' },
  chaseGood: { who: 'meera', text: 'Right! Close the gates!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s at the lift!' },
};

export const RECALL = {
  open: [
    { from: 'ep21', keys: ['242'], lines: [{ who: 'def', text: 'Five forgeries in one trial at the Magistrate\'s court! Outrageous!' }],
      q: 'Why could all five forged letters of credit be tried together?', options: ['Same kind within twelve months: up to five, s.242(1)', 'The PP asked', 'They were one offence'], a: 0,
      why: 'Taught in Level 21.' },
    { from: 'ep13', keys: ['194'], lines: [{ who: 'def', text: 'The inquest said "apparent cause: fall". So it was not murder!' }],
      q: 'What does an inquest report record?', options: ['Only the apparent cause of death and injuries seen: s.194', 'The final cause and the culprit', 'The punishment'], a: 0,
      why: 'Taught in Level 13.' },
  ],
};

export const CLASSES = {
  st: {
    title: 'Sections 248 to 260: trial before a Court of Session',
    steps: [
      { board: { head: 'Opening, discharge, charge: ss.248 to 251 (old 225 to 228)', lines: ['s.248: every Sessions trial is conducted by a Public Prosecutor.', 's.249: the PP opens the case, describing the charge and the evidence.', 's.250: the accused may apply for discharge within sixty days of commitment (new); no sufficient ground: discharge with reasons.', 's.251: otherwise, frame the charge within sixty days of the first hearing on charge (new); read and explain it; ask the plea.'] },
        lines: ['Hello, Inspector! In a Sessions trial, the Public Prosecutor runs the prosecution and opens the case.', 'The BNSS adds clocks. The accused must apply for discharge within sixty days of commitment. And the Judge must frame the charge within sixty days of the first hearing on charge.'] },
      { book: '250', say: 'Open the book at section 250. Find the new time limit.', ask: 'Open the book at s.250 BNSS and compare it with s.227 CrPC.' },
      { board: { head: 'Evidence, defence, judgment: ss.252 to 260 (old 229 to 237)', cols: [
          { title: 'Trial', lines: ['s.252: plea of guilty may be recorded and convicted', 's.253: date for prosecution evidence', 's.254: evidence; may be recorded by audio-video electronic means (new proviso)', 's.255: no evidence: acquittal', 's.256: defence evidence; s.257: arguments'] },
          { title: 'Judgment', lines: ['s.258(1): judgment within thirty days of arguments, extendable to forty-five (new)', 's.258(2): if convicted, hear the accused on sentence', 's.259: previous conviction', 's.260: procedure in cases instituted under s.222(2) (defamation of high functionaries)'] }] },
        lines: ['And after arguments, the Judge must give judgment within thirty days. For written reasons, forty-five. No more judgments waiting for years.'] },
      { book: '258', say: 'Open the book at section 258. See what the BNSS added to the old 235.', ask: 'Open the book at s.258 BNSS and compare it with s.235 CrPC.' },
    ],
    check: [
      { q: 'Kaagaz\'s discharge application was filed seventy days after commitment. Is it within time?', options: ['No. Within sixty days of commitment: s.250(1)', 'Yes, any time', 'Only if the PP agrees'], a: 0, why: 's.250(1) BNSS.' },
      { q: 'Arguments ended on 1 March. By when must the judgment come, unless extended?', options: ['Within thirty days: by 31 March', 'Within ninety days', 'Any time'], a: 0, why: 's.258(1) BNSS.' },
    ],
  },
};

export const QUIZ = {
  steps: [
    { q: 'Who conducts the prosecution in every trial before a Court of Session?', options: ['A Public Prosecutor', 'The complainant\'s lawyer', 'The investigating officer'], a: 0, why: 's.248 BNSS (old 225).' },
    { q: 'After the prosecution evidence, the Judge finds no evidence that Kaagaz committed the offence. What follows?', options: ['Acquittal: s.255', 'Defence evidence anyway', 'Adjournment'], a: 0, why: 's.255 BNSS (old 232).' },
    { q: 'Vikas is convicted. Before sentence, what must the Judge do?', options: ['Hear the accused on the question of sentence: s.258(2)', 'Sentence at once', 'Ask the victim\'s family only'], a: 0, why: 's.258(2) BNSS (old 235(2)).' },
    { q: 'Bhosale is too ill to travel. How may his evidence be recorded?', options: ['By audio-video electronic means: proviso to s.254', 'It cannot be recorded', 'Only by letter'], a: 0, why: 's.254 BNSS.' },
  ],
};

export const ARGUE = {
  st: [
    { who: 'def', tag: 'old', right: false, say: 'Under section 227 there was no time limit for discharge. My client may apply whenever he likes!',
      options: ['s.250(1) BNSS: within sixty days from the date of commitment', 'No limit', 'Ninety days'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'At the stage of charge, the Judge must weigh every piece of evidence as at the end of a trial.',
      verdictWhy: 'At the charge stage the question is sufficient ground, not proof.',
      options: ['s.250(2): only whether there is sufficient ground for proceeding', 'Proof beyond reasonable doubt', 'Preponderance of probability'], a: 0,
      why: 'A strong suspicion founded on material is enough to frame charge.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The judgment may come whenever the Judge is ready. The law sets no time.',
      options: ['s.258(1): within thirty days of arguments, extendable to forty-five', 'No time limit', 'Ninety days'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Once convicted, the accused has no further right to be heard. Sentence him now.',
      options: ['s.258(2): the accused must be heard on sentence', 'No hearing', 'Only in murder cases'], a: 0,
      why: 'A separate hearing on sentence.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The evidence of the eyewitness, who is unwell, may be recorded by video conferencing.',
      verdictWhy: 'Right. The proviso to section 254.',
      options: ['Proviso to s.254: audio-video electronic means', 's.252', 's.249'], a: 0,
      why: 'New in the BNSS.' },
  ],
};

export const WBW = {
  s2581: {
    no: 's.258(1) BNSS', head: 'Judgment of acquittal or conviction.',
    chunks: ['After hearing arguments and points of law (if any),', 'the Judge shall give a judgment in the case,', 'as soon as possible,', 'within a period of thirty days', 'from the date of completion of arguments,', 'which may be extended to a period of forty-five days', 'for reasons to be recorded in writing.'],
    decoys: [
      { t: 'within a period of sixty days', why: 'A fake. Thirty days.' },
      { t: 'which may be extended to a period of ninety days', why: 'A fake. Forty-five days.' },
      { t: 'from the date of framing of charge,', why: 'A fake. From the completion of arguments.' },
    ],
  },
};

export const GATES = [
  { q: 'Discharge application within…', lanes: ['60 days', '30 days', '90 days'], a: 0 },
  { q: 'Judgment after arguments within…', lanes: ['30 days', '60 days', '15 days'], a: 0 },
  { q: 'Judgment extension up to…', lanes: ['45 days', '90 days'], a: 0 },
  { q: 'Sessions prosecution is conducted by…', lanes: ['Public Prosecutor', 'Victim', 'Police'], a: 0 },
  { q: 'Discharge in Sessions: old 227 is new…', lanes: ['250', '227', '262'], a: 0 },
  { q: 'Hearing on sentence: section…', lanes: ['258(2)', '255', '251'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'st' },
  { t: 'quiz', key: 'steps', place: 'sessions', cam: 'bench', obj: 'Take the trial through every step', kicker: 'The Sessions trial', part: 'quiz' },
  { t: 'argue', key: 'st', place: 'sessions', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'sessions', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's2581', place: 'sessions', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Opening: ss.248, 249 (old 225, 226)', 'Every Sessions trial by a Public Prosecutor, who opens the case.'],
  ['Discharge and charge: ss.250, 251 (old 227, 228)', 'Discharge application within sixty days of commitment (new); no sufficient ground: discharge with reasons. Otherwise charge, framed within sixty days of the first hearing on charge (new), read and explained, plea taken.'],
  ['Plea and evidence: ss.252 to 257 (old 229 to 234)', 'Plea of guilty; prosecution evidence (audio-video recording allowed, new); acquittal if no evidence; defence evidence; arguments.'],
  ['Judgment: s.258 (old 235)', 'Within thirty days of completion of arguments, extendable to forty-five for recorded reasons (new); if convicted, hear the accused on sentence.'],
];
