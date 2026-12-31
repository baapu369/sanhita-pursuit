// Episode 28 — "Revision" — the season finale, built from Class 28 of the BNSS series (revision,
// ss.438 to 445).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · judge · sj · pp · def · vidhi · kaagaz · neha · desh · ramesh

export const EP = {
  id: 'ep28', num: 28, title: 'Revision',
  cls: 'Class 28: ss.438 to 445, revision by the High Court and the Sessions Judge (season finale)',
  sections: 's.438 (397) · s.439 (398) · s.440, 441 (399, 400) · s.442 (401) · s.443 (402) · s.444 (403) · s.445 (405)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory: the final review', quiz: 'Which revisions survive?', class: 'Class break: revision', argue: 'The last arguments', amicus: 'The amicus curiae', bareact: 's.438(1) rebuilt word by word', drill: 'Section drill: the whole season', boss: "Kaagaz's last loopholes (final boss)", chase: 'The final chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Kaagaz\'s last cards', place: 'hcHall',
    shots: [
      { cam: 'bench', board: {
          head: 'Kaagaz\'s revisions',
          list: ['Against the Magistrate\'s order refusing to summon one more defence witness (an interlocutory order).', 'The same revision filed in the Sessions Court and in the High Court.', 'The bank asks the High Court to convert Ramesh Iyer\'s acquittal into a conviction.', 'Neha\'s maintenance order: Kaagaz says it is illegal.'],
          foot: 'Revision corrects errors of law, illegality and impropriety. It is not a second appeal.' },
        lines: [
          { who: 'def', text: 'My Lord, every order below is wrong! Call for the records! All of them!' },
          { who: 'judge', text: 'I may call for any record of an inferior Criminal Court, counsel. To check correctness, legality and propriety. But not every order can be revised.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Case closed', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'desh', text: 'Inspector, the High Court has dismissed the revisions. The Dubai account is attached. Two point one crore comes home.' },
        { who: 'meera', text: 'And the rest, Mr Deshmukh, the trial courts will trace. Every rupee has a section behind it.' },
        { who: 'neha', text: 'My son\'s school fees are paid. For the first time in a year.' },
        { who: 'kaagaz', text: 'This is not over, Inspector! There are still the gaps in your ledgers!' },
        { who: 'sho', text: 'Madam! Kaagaz has pushed past the escort on the court steps! He\'s running!' },
        { who: 'meera', text: 'One last time, then. After him!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'judge', text: 'The revisions are listed together. Counsel for the petitioner first.' },
  amicusIntro: { who: 'judge', text: 'Mr. Rao, assist the Court one last time, on revision.' },
  drillIntro: { who: 'vidhi', text: 'The final drill, Inspector! Every level of the season. Old numbers, new numbers!' },
  wbwBefore: { who: 'kaagaz', text: 'The High Court only looks at what I show it! It cannot call for anything!' },
  wbwAfter: { who: 'vidhi', text: 'Section 438(1). The High Court or any Sessions Judge may call for and examine the record of any proceeding before any inferior Criminal Court situate within its or his local jurisdiction for the purpose of satisfying itself or himself as to the correctness, legality or propriety of any finding, sentence or order.' },
  chaseGo: { who: 'meera', text: 'The final chase! Every gate is a level of the season. Go!' },
  chaseGood: { who: 'meera', text: 'Right! Nearly there!' },
  chaseHit: { who: 'meera', text: 'Wrong! Don\'t let him go now!' },
};

export const RECALL = {
  open: [
    { from: 'ep15', keys: ['479-1'], lines: [{ who: 'sho', text: 'Gopal was released after twenty months, remember?' }],
      q: 'A first-time undertrial is released on bond after…', options: ['One-third of the maximum term: s.479(1)', 'One-half', 'Two-thirds'], a: 0,
      why: 'Taught in Level 15.' },
    { from: 'ep19', keys: ['230'], lines: [{ who: 'def', text: 'The pen drive! We fought about the pen drive!' }],
      q: 'Within how long must copies reach the accused in a police report case?', options: ['Fourteen days from production or appearance: s.230', 'Sixty days', 'Before judgment'], a: 0,
      why: 'Taught in Level 19.' },
    { from: 'ep23', keys: ['262'], lines: [{ who: 'munna', text: 'My discharge application, too late by a month!' }],
      q: 'A warrant-case accused applies for discharge within…', options: ['Sixty days of supply of copies: s.262(1)', 'Thirty days of charge', 'Any time'], a: 0,
      why: 'Taught in Level 23.' },
    { from: 'ep27', keys: ['436-2'], lines: [{ who: 'mag', text: 'I referred the State Act to the High Court, and I was right to.' }],
      q: 'A trial court thinks a provision of an Act is invalid. What must it do?', options: ['State a case and refer it to the High Court: s.436(1)', 'Strike it down', 'Ignore it'], a: 0,
      why: 'Taught in Level 27.' },
  ],
};

export const CLASSES = {
  rev: {
    title: 'Sections 438 to 445: revision',
    steps: [
      { board: { head: 'Calling for records: s.438 (old 397)', lines: ['The High Court or any Sessions Judge may call for and examine the record of any inferior Criminal Court within its jurisdiction.', 'Purpose: correctness, legality or propriety of any finding, sentence or order, and regularity of proceedings.', 'May suspend the sentence, and release the accused on his own bond or bail bond pending examination.', 's.438(2): no revision of an interlocutory order.', 's.438(3): one person, one forum: High Court or Sessions Judge, not both.'] },
        lines: ['Hello, Inspector! The last class. Revision lets the High Court or the Sessions Judge look at the record of a lower court and correct errors.', 'Two limits matter most. No revision of interlocutory orders. And if you go to one of the two, you cannot then go to the other.'] },
      { book: '438', say: 'Open the book at section 438. Compare it with the old 397.', ask: 'Open the book at s.438 BNSS and compare it with s.397 CrPC.' },
      { board: { head: 'Powers: ss.439 to 445 (old 398 to 405)', cols: [
          { title: 'The Courts', lines: ['s.439: may order further inquiry into a dismissed complaint, or a discharged accused', 'ss.440, 441: the Sessions Judge has the High Court\'s revisional powers; an Additional Sessions Judge may hear cases transferred to him'] },
          { title: 'The limits', lines: ['s.442: High Court may use appellate powers, but no order against the accused without hearing him', 'Cannot convert a finding of acquittal into one of conviction', 'No revision by a party who could have appealed and did not', 's.444: parties may be heard at the Court\'s option'] }] },
        lines: ['And one rule every exam asks: in revision, the High Court can never convert an acquittal into a conviction. It may order a retrial. It cannot convict.'] },
    ],
    check: [
      { q: 'Kaagaz seeks revision against the order refusing one more defence witness, an interlocutory order. Does it lie?', options: ['No: s.438(2)', 'Yes', 'Only in the High Court'], a: 0, why: 'No revision of interlocutory orders.' },
      { q: 'The bank asks the High Court in revision to convict Ramesh Iyer, who was acquitted. Can it?', options: ['No. It cannot convert an acquittal into a conviction', 'Yes', 'Only with the Supreme Court\'s leave'], a: 0, why: 's.442 BNSS (old 401(3)).' },
    ],
  },
};

export const QUIZ = {
  survive: [
    { q: 'Kaagaz filed the same revision in the Sessions Court, then in the High Court. What happens to the second?', options: ['Not entertained: s.438(3)', 'Heard together', 'Transferred to the Supreme Court'], a: 0, why: 'One forum only.' },
    { q: 'Neha\'s maintenance order is a final order. May Kaagaz seek revision of it?', options: ['Yes, it is not interlocutory', 'No, never', 'Only Neha may'], a: 0, why: 's.438(1).' },
    { q: 'Kaagaz could have appealed against an order but did not. May he file a revision instead?', options: ['No. s.442: no revision at the instance of a party who could have appealed', 'Yes', 'Only in the Sessions Court'], a: 0, why: 'Old s.401(4).' },
    { q: 'The Magistrate wrongly discharged Munna\'s cousin. What may the revisional Court do?', options: ['Direct further inquiry into the case of the discharged person: s.439', 'Convict him directly', 'Nothing'], a: 0, why: 'Old s.398.' },
  ],
};

export const ARGUE = {
  rev: [
    { who: 'def', tag: 'meaning', right: false, say: 'The refusal to summon my witness can be revised like any other order!',
      verdictWhy: 'An interlocutory order is outside revision.',
      options: ['s.438(2): revision does not lie against an interlocutory order', 'Any order may be revised', 'Only bail orders'], a: 0,
      why: 'The test is whether the order finally decides a right.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Having lost in the Sessions Court, my client may now try the High Court.',
      options: ['s.438(3): no further application by the same person to the other', 'Yes, always', 'Only with fresh facts'], a: 0,
      why: 'One person, one forum (though the High Court may still act on its own motion).' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The High Court should convict the acquitted accountant in revision.',
      options: ['s.442: no conversion of an acquittal into a conviction', 'Convict him', 'Only fine him'], a: 0,
      why: 'At most, a retrial.' },
    { who: 'def', tag: 'old', right: false, say: 'Under section 397, the High Court could only release my client on bail. A bond is not mentioned.',
      options: ['s.438(1) BNSS: "on his own bond or bail bond" (CrPC: "on bail or on his own bond")', 'Only bail', 'Neither'], a: 0,
      why: 'The BNSS uses its new terms, bond and bail bond.' },
    { who: 'pp', tag: 'correct', right: true, say: 'Before any order that hurts the accused, the High Court must give him an opportunity of being heard.',
      verdictWhy: 'Right. Section 442.',
      options: ['s.442: no order to the prejudice of the accused unless he has had an opportunity of being heard', 's.444', 's.439'], a: 0,
      why: 'Old s.401(2).' },
  ],
};

export const WBW = {
  s4381: {
    no: 's.438(1) BNSS', head: 'Calling for records to exercise powers of revision.',
    chunks: ['The High Court or any Sessions Judge', 'may call for and examine the record of any proceeding', 'before any inferior Criminal Court', 'situate within its or his local jurisdiction', 'for the purpose of satisfying itself or himself', 'as to the correctness, legality or propriety', 'of any finding, sentence or order, recorded or passed,', 'and as to the regularity of any proceedings of such inferior Court,', 'and may, when calling, for such record,', 'direct that the execution of any sentence or order be suspended,', 'and if the accused is in confinement', 'that he be released on his own bond or bail bond', 'pending the examination of the record.'],
    decoys: [
      { t: 'The Supreme Court or any Chief Judicial Magistrate', why: 'A fake. The High Court or any Sessions Judge.' },
      { t: 'as to the wisdom or popularity', why: 'A fake. Correctness, legality or propriety.' },
      { t: 'that he be released on bail or on his own bond', why: 'A fake: that was the CrPC wording.' },
    ],
  },
};

export const GATES = [
  { q: 'Level 11: default bail, 7-year offence, after…', lanes: ['60 days', '90 days'], a: 0 },
  { q: 'Level 14: cheating by email: sent or…', lanes: ['Received', 'Read'], a: 0 },
  { q: 'Level 17: above 60, offence under 3 years: permission of…', lanes: ['DSP', 'SHO'], a: 0 },
  { q: 'Level 21: same kind within a year: up to…', lanes: ['Five', 'Three'], a: 0 },
  { q: 'Level 26: victim\'s appeal: proviso to…', lanes: ['413', '372'], a: 0 },
  { q: 'Level 28: acquittal into conviction in revision?', lanes: ['Never', 'Sometimes'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: the final review' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'rev' },
  { t: 'quiz', key: 'survive', place: 'hcHall', cam: 'bench', obj: 'Sort the revisions that can survive', kicker: 'Which revisions survive?', part: 'quiz' },
  { t: 'argue', key: 'rev', place: 'hcHall', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'hcHall', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's4381', place: 'hcHall', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'film', key: 'f2' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Calling for records: s.438 (old 397)', 'High Court or Sessions Judge; correctness, legality, propriety and regularity; may suspend sentence and release on own bond or bail bond (CrPC: bail or own bond). No revision of interlocutory orders. One person, one forum.'],
  ['Further inquiry: s.439 (old 398)', 'May direct further inquiry into a dismissed complaint or a discharged accused.'],
  ['Sessions Judges: ss.440, 441 (old 399, 400)', 'Same revisional powers as the High Court; Additional Sessions Judges for transferred cases.'],
  ['High Court\'s powers: s.442 (old 401)', 'Appellate powers in revision; no order to the accused\'s prejudice without hearing; never convert an acquittal into a conviction; no revision by a party who could have appealed.'],
  ['Others: ss.443 to 445 (old 402 to 405)', 'Withdrawal or transfer of revision cases; parties heard at the Court\'s option; the order certified to the lower Court.'],
];
