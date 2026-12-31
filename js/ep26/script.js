// Episode 26 — "The Appeal" — built from Class 26 of the BNSS series (appeals, ss.413 to 435).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · judge · pp · def · vidhi · kaagaz · vikas · sunita · driver

export const EP = {
  id: 'ep26', num: 26, title: 'The Appeal',
  cls: 'Class 26: ss.413 to 435, appeals',
  sections: 's.413 (372) · s.415 (374) · s.416 (375) · s.417 (376) · s.418 (377) · s.419 (378) · s.427 (386) · s.435 (394)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Who may appeal?', class: 'Class break: appeals', argue: 'Arguments in the High Court', amicus: 'The amicus curiae', bareact: 's.413 rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Four appeals', place: 'hcHall',
    shots: [
      { cam: 'bench', board: {
          head: 'Four appeals reach the High Court',
          list: ['Vikas: convicted of murder by the Sessions Court. Appeal as of right to the High Court.', 'Kaagaz: convicted of abetment and conspiracy, not murder. He appeals the conviction.', 'Sunita, Ganpat\'s widow: the victim. She appeals the conviction for a lesser offence.', 'The State: appeals Kaagaz\'s sentence as inadequate.'],
          foot: 'And Salim, who pleaded guilty, wants to appeal too.' },
        lines: [
          { who: 'sunita', text: 'My Lord, my husband was killed on Kaagaz\'s orders. He was convicted only of abetment. I am his victim too. May I appeal?' },
          { who: 'judge', text: 'The proviso to section 413 gives the victim that right, Mrs. Sunita. Against an acquittal, a conviction for a lesser offence, or inadequate compensation.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The plea of guilty', place: 'hcHall',
    shots: [
      { cam: 'bench', lines: [
        { who: 'driver', text: 'My Lord, I pleaded guilty, but now I want to appeal my conviction.' },
        { who: 'judge', text: 'You pleaded guilty and were convicted on that plea, Salim. No appeal lies, except as to the extent or legality of the sentence. Section 416.' },
        { who: 'kaagaz', text: 'And if I die before my appeal is heard? My family will finish it!' },
        { who: 'judge', text: 'Your near relative may apply within thirty days of your death for leave to continue. Section 435. Now sit down.' },
        { who: 'sho', text: 'My Lords! Vikas has overpowered his escort in the corridor!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'judge', text: 'I will hear the appeals together. Counsel for the appellants first.' },
  amicusIntro: { who: 'judge', text: 'Mr. Rao, assist the Court on appeals.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Appeals. Old 372 is new 413. Add forty-one!' },
  wbwBefore: { who: 'kaagaz', text: 'Victims cannot appeal! Only the State!' },
  wbwAfter: { who: 'vidhi', text: 'Section 413, proviso. Provided that the victim shall have a right to prefer an appeal against any order passed by the Court acquitting the accused or convicting for a lesser offence or imposing inadequate compensation, and such appeal shall lie to the Court to which an appeal ordinarily lies against the order of conviction of such Court.' },
  chaseGo: { who: 'meera', text: 'Vikas is loose in the High Court! Answer each gate before he reaches the Oval Maidan!' },
  chaseGood: { who: 'meera', text: 'Right! Head him off!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s across the road!' },
};

export const RECALL = {
  open: [
    { from: 'ep25', keys: ['145-1'], lines: [{ who: 'neha', text: 'His mother filed for maintenance in Pune last week.' }],
      q: 'Why could Kaagaz\'s mother file in Pune?', options: ['s.145(1)(d): where his father or mother resides', 'She cannot', 'Only with his consent'], a: 0,
      why: 'Taught in Level 25.' },
    { from: 'ep22', keys: ['258'], lines: [{ who: 'def', text: 'The Sessions Judge gave judgment thirty-eight days after arguments!' }],
      q: 'Was a judgment thirty-eight days after arguments lawful?', options: ['Yes, if the extension to forty-five days was for reasons recorded: s.258(1)', 'No, thirty is absolute', 'Yes, there is no limit'], a: 0,
      why: 'Taught in Level 22.' },
  ],
};

export const CLASSES = {
  ap: {
    title: 'Sections 413 to 435: appeals',
    steps: [
      { board: { head: 'No appeal unless provided: s.413 (old 372)', lines: ['No appeal from any judgment or order, except as provided by the Sanhita or another law.', 'Proviso: the victim may appeal against acquittal, conviction for a lesser offence, or inadequate compensation.', 'The victim\'s appeal lies to the Court to which an appeal ordinarily lies against a conviction by that Court.'] },
        lines: ['Hello, Inspector! An appeal is not a natural right. It exists only where the law gives it. Section 413.', 'But the victim has her own right of appeal, if the accused is acquitted, convicted of something smaller, or the compensation is inadequate.'] },
      { book: '413', say: 'Open the book at section 413. Compare it with the old 372.', ask: 'Open the book at s.413 BNSS and compare it with s.372 CrPC.' },
      { board: { head: 'Who appeals where', cols: [
          { title: 'The convicted', lines: ['s.415 (374): from a Sessions trial to the High Court; from a Magistrate to the Sessions Court', 's.416 (375): no appeal after a plea of guilty, except as to the extent or legality of sentence', 's.417 (376): no appeal in petty cases, like a Magistrate\'s fine up to one hundred rupees'] },
          { title: 'The State and others', lines: ['s.418 (377): State appeal against inadequate sentence', 's.419 (378): appeal against acquittal (to the Sessions Court or, with leave, the High Court)', 's.427 (386): powers of the appellate Court', 's.435 (394): abatement on death; near relative may apply within thirty days to continue'] }] },
        lines: ['The convicted person appeals upwards. The State may appeal against an acquittal or an inadequate sentence. And an appeal against a conviction does not die with the appellant if a near relative applies within thirty days.'] },
    ],
    check: [
      { q: 'Sunita\'s husband\'s killer was convicted of a lesser offence. May she appeal?', options: ['Yes, as the victim: proviso to s.413', 'No, only the State', 'Only with the PP\'s consent'], a: 0, why: 's.413 BNSS.' },
      { q: 'Salim pleaded guilty and was convicted on that plea. May he appeal against the conviction?', options: ['No; only as to the extent or legality of the sentence: s.416', 'Yes, fully', 'Only to the Supreme Court'], a: 0, why: 'Old s.375.' },
    ],
  },
};

export const QUIZ = {
  who: [
    { q: 'Vikas was convicted in a Sessions trial. Where does his appeal lie?', options: ['To the High Court: s.415(2)', 'To the Sessions Court', 'To the Magistrate'], a: 0, why: 'Old s.374(2).' },
    { q: 'A Magistrate of the first class fined Munna\'s helper ₹100 only. Can he appeal?', options: ['No. Petty case: s.417(c)', 'Yes', 'Only to the High Court'], a: 0, why: 'Old s.376(c).' },
    { q: 'The State thinks Kaagaz\'s sentence is too light. What can it do?', options: ['Appeal against inadequate sentence: s.418', 'Nothing', 'Arrest him again'], a: 0, why: 'Old s.377.' },
    { q: 'Kaagaz dies while his appeal against conviction is pending. What can his brother do?', options: ['Apply within thirty days for leave to continue the appeal: s.435', 'Nothing; it abates', 'File a new trial'], a: 0, why: 'Proviso to s.435 (old 394).' },
  ],
};

export const ARGUE = {
  ap: [
    { who: 'def', tag: 'meaning', right: false, say: 'Every judgment can be appealed. That is natural justice!',
      verdictWhy: 'An appeal exists only where the law provides it.',
      options: ['s.413: no appeal except as provided by the Sanhita or another law', 'Every order is appealable', 'Only acquittals'], a: 0,
      why: 'A creature of statute.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The widow is not a party. Only the State may appeal against my client\'s conviction for a lesser offence.',
      options: ['Proviso to s.413: the victim may appeal against a conviction for a lesser offence', 'Only the State', 'Only the accused'], a: 0,
      why: 'Old s.372 proviso, kept.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Salim pleaded guilty, but he may challenge the conviction now as if he had not.',
      options: ['s.416: no appeal after a plea of guilty except as to the extent or legality of sentence', 'Full appeal', 'Fresh trial'], a: 0,
      why: 'Old s.375.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'An appeal against a conviction always dies with the appellant.',
      options: ['s.435: a near relative may apply within thirty days for leave to continue', 'Always dies', 'Never dies'], a: 0,
      why: 'Old s.394 proviso.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The State appeals against the sentence on the ground of its inadequacy.',
      verdictWhy: 'Right. Section 418.',
      options: ['s.418: appeal by the State against inadequate sentence', 's.417', 's.413'], a: 0,
      why: 'Old s.377.' },
  ],
};

export const WBW = {
  s413: {
    no: 's.413 BNSS', head: 'No appeal to lie unless otherwise provided.',
    chunks: ['No appeal shall lie from any judgment or order of a Criminal Court', 'except as provided for by this Sanhita', 'or by any other law for the time being in force:', 'Provided that the victim shall have a right to prefer an appeal', 'against any order passed by the Court acquitting the accused', 'or convicting for a lesser offence', 'or imposing inadequate compensation,', 'and such appeal shall lie to the Court', 'to which an appeal ordinarily lies', 'against the order of conviction of such Court.'],
    decoys: [
      { t: 'Provided that the complainant shall have a right', why: 'A fake. The victim.' },
      { t: 'or imposing an excessive fine,', why: 'A fake. Inadequate compensation.' },
      { t: 'and such appeal shall lie only to the Supreme Court', why: 'A fake. To the Court where an appeal ordinarily lies.' },
    ],
  },
};

export const GATES = [
  { q: 'No appeal unless provided: old 372 is new…', lanes: ['413', '372', '415'], a: 0 },
  { q: 'Victim may appeal against…', lanes: ['Lesser conviction', 'Bail order'], a: 0 },
  { q: 'Guilty plea: appeal only on…', lanes: ['Sentence', 'Conviction'], a: 0 },
  { q: 'State appeal on inadequate sentence: section…', lanes: ['418', '377', '419'], a: 0 },
  { q: 'Continue a dead appellant\'s appeal within…', lanes: ['30 days', '90 days', '7 days'], a: 0 },
  { q: 'Sessions conviction: appeal to…', lanes: ['High Court', 'Magistrate'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'ap' },
  { t: 'quiz', key: 'who', place: 'hcHall', cam: 'bench', obj: 'Sort the appeals', kicker: 'Who may appeal?', part: 'quiz' },
  { t: 'argue', key: 'ap', place: 'hcHall', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'hcHall', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's413', place: 'hcHall', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['No appeal unless provided: s.413 (old 372)', 'Only where the Sanhita or another law provides. Victim\'s appeal against acquittal, lesser conviction or inadequate compensation, to the Court where appeals from that Court ordinarily lie.'],
  ['The convicted: ss.415 to 417 (old 374 to 376)', 'Sessions trial to the High Court; Magistrate to Sessions. No appeal after a guilty plea except on extent or legality of sentence. No appeal in petty cases (for example, a first-class Magistrate\'s fine up to one hundred rupees).'],
  ['The State: ss.418, 419 (old 377, 378)', 'Appeal against inadequate sentence; appeal against acquittal.'],
  ['Powers and abatement: ss.427, 435 (old 386, 394)', 'The appellate Court may reverse, alter, order retrial, enhance or reduce. Appeals against acquittal and sentence abate on the accused\'s death; appeals against conviction may be continued by a near relative who applies within thirty days.'],
];
