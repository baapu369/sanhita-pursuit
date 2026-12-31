// Episode 24 — "The Fast Track" — built from Class 24 of the BNSS series (summons trials and summary
// trials, ss.274 to 288).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · cjm · pp · def · vidhi · kaagaz · driver · arjun

export const EP = {
  id: 'ep24', num: 24, title: 'The Fast Track',
  cls: 'Class 24: ss.274 to 288, trial of summons cases and summary trials',
  sections: 's.274 (251) · s.275, 276 (252, 253) · s.279 (256) · s.281, 282 (258, 259) · s.283 (260) · s.285 (262)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Which road, how fast?', class: 'Class break: summons and summary trials', argue: 'Arguments on the fast track', amicus: 'The amicus curiae', bareact: 's.283(2) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Salim\'s last charge', place: 'cjm',
    shots: [
      { cam: 'bench', lines: [
        { who: 'cjm', text: 'Salim, you are accused of dishonestly keeping the fuel advance for the truck. Two years at most. This is a summons case. Do you plead guilty?' },
        { who: 'driver', text: 'I kept it, Madam. My son was sick. I will pay it back.' },
        { who: 'cjm', text: 'Then I record your plea in your own words. And I will try it in a summary way. In a summary trial, no sentence beyond three months.' }] },
      { cam: 'bench', board: {
          head: 'Summons case or warrant case?',
          list: ['Summons case: punishable with up to two years.', 'Warrant case: death, life, or more than two years.', 'Summons trial: no formal charge, only the substance of the accusation (s.274).', 'A summons case may be converted into a warrant case for an offence over six months, in the interests of justice (s.282).'],
          foot: 'Summary trial: the fastest road of all (ss.283 to 288).' },
        lines: [
          { who: 'meera', text: 'Salim made a mistake for his son. The law lets the Court deal with it quickly and in proportion.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The boy\'s bicycle', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'arjun', text: 'Inspector Meera! Someone stole my bicycle from the warehouse gate! The same day I gave my statement!' },
        { who: 'meera', text: 'A theft under twenty thousand rupees, Arjun. The Chief Judicial Magistrate shall try it summarily under section 283(1).' },
        { who: 'sho', text: 'Madam, the thief is one of Kaagaz\'s runners. He\'s riding the bicycle down Mint Road right now!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'cjm', text: 'I will hear the parties on the summons and summary trials listed today.' },
  amicusIntro: { who: 'cjm', text: 'Mr. Rao, assist the Court on summary trials.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Summons and summary trials. Old 251 to 265. Add twenty-three!' },
  wbwBefore: { who: 'kaagaz', text: 'Summary trial? Only for tiny thefts! Never for a real case!' },
  wbwAfter: { who: 'vidhi', text: 'Section 283(2). The Magistrate may, after giving the accused a reasonable opportunity of being heard, for reasons to be recorded in writing, try in a summary way all or any of the offences not punishable with death or imprisonment for life or imprisonment for a term exceeding three years.' },
  chaseGo: { who: 'meera', text: 'After the bicycle! Answer each gate before he reaches the market!' },
  chaseGood: { who: 'meera', text: 'Right! Pedal faster!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s turned into the lane!' },
};

export const RECALL = {
  open: [
    { from: 'ep23', keys: ['262'], lines: [{ who: 'munna', text: 'I asked for discharge too late, did I?' }],
      q: 'Within how long must an accused in a warrant case apply for discharge?', options: ['Sixty days from supply of copies: s.262(1)', 'Thirty days from FIR', 'Any time'], a: 0,
      why: 'Taught in Level 23.' },
    { from: 'ep9', keys: ['179'], lines: [{ who: 'arjun', text: 'I am only fourteen. Do I have to come to the police station again?' }],
      q: 'Must Arjun, a boy under fifteen, attend the police station to give a statement?', options: ['No. A male under fifteen attends only where he resides: s.179', 'Yes', 'Only with his school\'s permission'], a: 0,
      why: 'Taught in Level 9.' },
  ],
};

export const CLASSES = {
  sum: {
    title: 'Sections 274 to 288: summons and summary trials',
    steps: [
      { board: { head: 'Summons cases: ss.274 to 282 (old 251 to 259)', lines: ['s.274: the particulars of the offence are stated to the accused; no formal charge.', 's.275: plea of guilty recorded in his own words; may be convicted.', 's.276: plea of guilty by post or advocate in petty matters.', 's.279: complainant absent: accused may be acquitted.', 's.281: power to stop proceedings where no complaint. s.282: conversion into a warrant case.'] },
        lines: ['Hello, Inspector! A summons case is the simple trial. No formal charge, just the substance of the accusation. If the accused pleads guilty, the Court records it in his own words.'] },
      { board: { head: 'Summary trials: ss.283 to 288 (old 260 to 265)', cols: [
          { title: 's.283(1): shall try summarily', lines: ['CJM or Magistrate of the first class', 'Theft, receiving or concealing stolen property up to twenty thousand rupees (CrPC: two thousand)', 'House-trespass offences; insult and criminal intimidation; abetment and attempt'] },
          { title: 's.283(2) and after', lines: ['May try summarily any offence up to three years, after hearing the accused, for written reasons (new)', 'No appeal against the decision to try summarily', 's.285: no sentence beyond three months in a summary trial', 's.287, 288: brief record and judgment'] }] },
        lines: ['The BNSS widens summary trials. Thefts up to twenty thousand rupees must be tried summarily. And any offence up to three years may be, after hearing the accused. But the sentence cannot exceed three months.'] },
      { book: '283', say: 'Open the book at section 283. Compare it with the old 260.', ask: 'Open the book at s.283 BNSS and compare it with s.260 CrPC.' },
    ],
    check: [
      { q: 'Arjun\'s bicycle worth ₹9,000 was stolen. How must the CJM try the theft?', options: ['Summarily: s.283(1)(i)', 'Sessions trial', 'Warrant trial'], a: 0, why: 'Up to twenty thousand rupees.' },
      { q: 'What is the maximum sentence of imprisonment in a summary trial?', options: ['Three months', 'Two years', 'Three years'], a: 0, why: 's.285(2) BNSS (old 262(2)).' },
    ],
  },
};

export const QUIZ = {
  road: [
    { q: 'Salim\'s offence is punishable with up to two years. Is it a summons case or a warrant case?', options: ['Summons case', 'Warrant case', 'Sessions case'], a: 0, why: 'Up to two years.' },
    { q: 'In a summons trial, must the Court frame a formal charge?', options: ['No. The particulars are stated: s.274', 'Yes, always', 'Only on request'], a: 0, why: 'Old s.251.' },
    { q: 'The complainant does not turn up on the date fixed in a summons case. What may the Magistrate do?', options: ['Acquit the accused, unless he adjourns for reasons: s.279', 'Convict the accused', 'Issue a warrant to the complainant'], a: 0, why: 'Old s.256.' },
    { q: 'Can the accused appeal against the Magistrate\'s decision to try his case summarily under s.283(2)?', options: ['No. The proviso bars it', 'Yes, to the Sessions Court', 'Yes, to the High Court'], a: 0, why: 'Proviso to s.283(2).' },
  ],
};

export const ARGUE = {
  fast: [
    { who: 'def', tag: 'old', right: false, say: 'A theft of nine thousand rupees cannot be tried summarily. The limit is two thousand!',
      options: ['s.283(1)(i) BNSS: up to twenty thousand rupees', 'Two thousand', 'Five thousand'], a: 0,
      why: 'Raised from two thousand.' },
    { who: 'def', tag: 'meaning', right: false, say: 'A summary trial is only for the listed offences. A three-year offence can never be tried summarily.',
      verdictWhy: 'The BNSS added a wider power.',
      options: ['s.283(2): any offence up to three years, after hearing the accused, for written reasons', 'Only listed offences', 'Only fines'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'In the summary trial, sentence the accused to one year.',
      options: ['s.285(2): no sentence beyond three months in a summary trial', 'One year is fine', 'Two years'], a: 0,
      why: 'Old s.262(2).' },
    { who: 'def', tag: 'meaning', right: false, say: 'This summons case must stay a summons case, whatever happens.',
      options: ['s.282: may be converted into a warrant case if the offence is punishable with over six months, in the interests of justice', 'Never converted', 'Only by the High Court'], a: 0,
      why: 'Old s.259.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The accused pleads guilty. I pray his plea be recorded as nearly as possible in his own words.',
      verdictWhy: 'Right. Section 275.',
      options: ['s.275: plea recorded as nearly as possible in his words', 's.279', 's.283'], a: 0,
      why: 'Old s.252.' },
  ],
};

export const WBW = {
  s2832: {
    no: 's.283(2) BNSS', head: 'Power to try summarily.',
    chunks: ['The Magistrate may,', 'after giving the accused a reasonable opportunity of being heard,', 'for reasons to be recorded in writing,', 'try in a summary way all or any of the offences', 'not punishable with death or imprisonment for life', 'or imprisonment for a term exceeding three years:', 'Provided that no appeal shall lie', 'against the decision of a Magistrate', 'to try a case in a summary way under this sub-section.'],
    decoys: [
      { t: 'or imprisonment for a term exceeding two years:', why: 'A fake. Three years.' },
      { t: 'without hearing the accused,', why: 'A fake. After a reasonable opportunity of being heard.' },
      { t: 'Provided that an appeal shall lie to the Court of Session', why: 'A fake. No appeal lies against that decision.' },
    ],
  },
};

export const GATES = [
  { q: 'Summons case: up to…', lanes: ['2 years', '3 years', '7 years'], a: 0 },
  { q: 'Summary theft limit…', lanes: ['₹20,000', '₹2,000', '₹50,000'], a: 0 },
  { q: 'Summary trial sentence cap…', lanes: ['3 months', '1 year', '6 months'], a: 0 },
  { q: 'Summary trial: old 260 is new…', lanes: ['283', '260', '274'], a: 0 },
  { q: 'Summary trial of a 3-year offence needs…', lanes: ['Hearing the accused', 'HC permission'], a: 0 },
  { q: 'Convert summons into warrant case: section…', lanes: ['282', '259', '263'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'sum' },
  { t: 'quiz', key: 'road', place: 'cjm', cam: 'bench', obj: 'Pick the right road, and the right speed', kicker: 'Which road?', part: 'quiz' },
  { t: 'argue', key: 'fast', place: 'cjm', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'cjm', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's2832', place: 'cjm', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Summons cases: ss.274 to 282 (old 251 to 259)', 'Particulars stated, no formal charge; plea of guilty in his own words; plea by post in petty matters; complainant absent: acquittal; stop proceedings; convert into a warrant case for offences over six months.'],
  ['Summary trials: s.283 (old 260)', 'CJM or Magistrate of the first class shall try summarily: theft, receiving or concealing stolen property up to twenty thousand rupees (CrPC: two thousand), house-trespass, insult and intimidation, abetment, attempt. May try summarily any offence up to three years after hearing the accused, for written reasons (new); no appeal against that decision.'],
  ['Procedure and limits: ss.284 to 288 (old 261 to 265)', 'Second-class Magistrates if empowered; summons-case procedure; no sentence beyond three months; brief record and judgment.'],
];
