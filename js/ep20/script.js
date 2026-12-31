// Episode 20 — "The Calendar" — built from Class 20 of the BNSS series (limitation for taking cognizance,
// ss.513 to 519).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · pp · def · vidhi · kaagaz · driver · desh

export const EP = {
  id: 'ep20', num: 20, title: 'The Calendar',
  cls: 'Class 20: ss.513 to 519, limitation for taking cognizance',
  sections: 's.513 (467) · s.514 (468) · s.515 (469) · s.516 (470) · s.517 (471) · s.518 (472) · s.519 (473)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Counting the days', class: 'Class break: limitation', argue: 'Arguments on limitation', amicus: 'The amicus curiae', bareact: 's.514(2) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Barred?', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'Madam, Salim is charged with simple cheating. Under the old section 417, one year! The complaint came later. Barred!' },
        { who: 'pp', text: 'The offence was committed after the Sanhita came in, Madam. Section 318(2) of the BNS punishes it with up to three years. So the limitation is three years, not one.' },
        { who: 'mag', text: 'And from when do we count? The day of the offence, or the day the bank came to know of it?' }] },
      { cam: 'bench', board: {
          head: 'The limitation ladder: s.514(2) (old 468(2))',
          list: ['Fine only: six months.', 'Imprisonment up to one year: one year.', 'More than one year, up to three years: three years.', 'More than three years: no limitation in this Chapter.'],
          foot: 'Offences tried together: the period of the most severe offence (s.514(3)).' },
        lines: [
          { who: 'meera', text: 'And Kaagaz? Cheating under section 318(4), seven years. No limitation at all.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · A judgment is near', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'desh', text: 'Inspector, the bank found the fraud on 10 August. We complained in time, yes?' },
        { who: 'meera', text: 'Counted from 11 August, the day after you knew. And the relevant date is the day you filed the complaint, not the day the Magistrate took cognizance. The BNSS says so in an Explanation.' },
        { who: 'sho', text: 'Madam! Salim has stopped answering his phone. His wife says he took the morning bus to Nashik!' },
        { who: 'meera', text: 'He is on bail, and his trial is next week. Find him before he becomes another warrant!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'The defence says the cheating charge against Salim is barred by limitation. I will hear both sides.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with sections 513 to 519.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Limitation. Old 467 is new 513. Add forty-six!' },
  wbwBefore: { who: 'kaagaz', text: 'Every crime expires after one year! Like milk!' },
  wbwAfter: { who: 'vidhi', text: 'Section 514(2). The period of limitation shall be six months, if the offence is punishable with fine only; one year, if the offence is punishable with imprisonment for a term not exceeding one year; three years, if the offence is punishable with imprisonment for a term exceeding one year but not exceeding three years.' },
  chaseGo: { who: 'meera', text: 'Catch the Nashik bus! Answer each gate before it leaves the city!' },
  chaseGood: { who: 'meera', text: 'Right! Keep up!' },
  chaseHit: { who: 'meera', text: 'Wrong! The bus is on the highway!' },
};

export const RECALL = {
  open: [
    { from: 'ep19', keys: ['230'], lines: [{ who: 'def', text: 'We got the papers on a pen drive in nine days. Still not proper!' }],
      q: 'Were the papers properly supplied?', options: ['Yes. Within fourteen days, and electronic supply is duly furnished: s.230', 'No, paper only', 'No, too late'], a: 0,
      why: 'Taught in Level 19.' },
    { from: 'ep14', keys: ['202'], lines: [{ who: 'kaagaz', text: 'I was in Goa! A Pune court cannot try me!' }],
      q: 'Why can the Pune Court try the email cheating?', options: ['s.202(1): where the electronic communications were received', 'It cannot', 'Only with the High Court\'s leave'], a: 0,
      why: 'Taught in Level 14.' },
  ],
};

export const CLASSES = {
  lim: {
    title: 'Sections 513 to 519: limitation',
    steps: [
      { board: { head: 'The bar: s.514 (old 468)', lines: ['No Court shall take cognizance after the period of limitation, of offences in the categories below.', 'Fine only: six months. Up to one year: one year. Over one year, up to three years: three years.', 'Over three years: this Chapter sets no limit.', 'Tried together: the most severe offence decides.', 'New Explanation: the relevant date is the date of filing the complaint under s.223, or of recording information under s.173.'] },
        lines: ['Hello, Inspector! Limitation stops stale prosecutions for small offences. Six months for fine only. One year for up to one year. Three years for up to three years.', 'And the BNSS settles an old fight. The date that matters is when the complaint was filed or the FIR recorded, not when the Magistrate got round to cognizance. That was Sarah Mathew, 2014.'] },
      { book: '514', say: 'Open the book at section 514 and find the new Explanation.', ask: 'Open the book at s.514 BNSS and compare it with s.468 CrPC.' },
      { board: { head: 'When the clock starts, and when it stops', cols: [
          { title: 'Start: s.515 (old 469)', lines: ['The date of the offence', 'Or, if not known to the aggrieved person or the police, the first day it came to their knowledge', 'Or, if the offender is unknown, the first day he is identified', 'The first day is excluded'] },
          { title: 'Pauses: ss.516, 517 (old 470, 471)', lines: ['Time spent prosecuting in good faith in a wrong Court', 'Time under a stay or injunction', 'Time awaiting a required sanction or consent', 'The accused absent from India, or absconding', 'Court closed on the last day: the next working day'] }] },
        lines: ['The clock starts when the offence is committed, or when the victim or the police first knew of it, and the first day is left out.'] },
      { board: { head: 'Continuing offences and extension', lines: ['s.518 (472): a continuing offence: a fresh period of limitation at every moment it continues.', 's.519 (473): the Court may take cognizance after the period if satisfied the delay is properly explained, or it is necessary in the interests of justice.'], foot: 'Limitation is a shield, not a loophole.' },
        lines: ['And even after the period ends, the Court may take cognizance if the delay is properly explained, or justice demands it. Section 519.'] },
    ],
    check: [
      { q: 'Salim\'s offence is punishable with up to three years. What is the limitation?', options: ['Three years', 'One year', 'None'], a: 0, why: 's.514(2)(c) BNSS.' },
      { q: 'The bank learned of the fraud on 10 August. From which day does time run?', options: ['11 August: the first day of knowledge is excluded', '10 August', 'The day of the offence'], a: 0, why: 's.515 BNSS.' },
    ],
  },
};

export const QUIZ = {
  count: [
    { q: 'An offence punishable with fine only. The limitation is…', options: ['Six months', 'One year', 'Three years'], a: 0, why: 's.514(2)(a).' },
    { q: 'Kaagaz is charged with cheating under BNS s.318(4), seven years. Limitation?', options: ['None under this Chapter: over three years', 'Three years', 'One year'], a: 0, why: 's.514 covers only offences up to three years.' },
    { q: 'Salim and Kaagaz\'s offences are tried together. Whose limitation governs?', options: ['The most severe offence', 'The mildest', 'Each separately'], a: 0, why: 's.514(3).' },
    { q: 'The complaint was filed within time, but the Magistrate took cognizance after the period. Is it barred?', options: ['No. The relevant date is the date of filing the complaint', 'Yes', 'Only if the accused objects'], a: 0, why: 'Explanation to s.514 BNSS.' },
  ],
};

export const ARGUE = {
  lim: [
    { who: 'def', tag: 'old', right: false, say: 'Cheating simpliciter was section 417, one year. So the limitation is one year. Barred!',
      verdictWhy: 'The BNS raised the punishment.',
      options: ['BNS s.318(2) punishes it with up to three years, so s.514(2)(c) gives three years', 'One year', 'Six months'], a: 0,
      why: 'Limitation follows the punishment.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate took cognizance after three years. It does not matter when the complaint was filed.',
      options: ['Explanation to s.514: the relevant date is the date of filing the complaint or recording the information', 'Cognizance date governs', 'Charge date governs'], a: 0,
      why: 'Codifies Sarah Mathew v. Institute of Cardio Vascular Diseases (2014).' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Time runs from the date of the offence, no matter when the bank found out.',
      options: ['s.515(1)(b): from the first day the offence came to the knowledge of the aggrieved person or the police', 'Only from the date of offence', 'From the date of arrest'], a: 0,
      why: 'Fraud is often discovered late.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Once limitation expires, no Court on earth can take cognizance.',
      options: ['s.519: the Court may extend if the delay is properly explained or in the interests of justice', 'Never', 'Only the Supreme Court'], a: 0,
      why: 'Old s.473.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The months the complaint spent before a Magistrate without jurisdiction, pursued in good faith, must be left out of the count.',
      verdictWhy: 'Right. Section 516.',
      options: ['s.516: time in a wrong Court in good faith is excluded', 's.518', 's.513'], a: 0,
      why: 'Old s.470.' },
  ],
};

export const WBW = {
  s5142: {
    no: 's.514(2) BNSS', head: 'Bar to taking cognizance after lapse of period of limitation.',
    chunks: ['The period of limitation shall be—', '(a) six months,', 'if the offence is punishable with fine only;', '(b) one year,', 'if the offence is punishable with imprisonment', 'for a term not exceeding one year;', '(c) three years,', 'if the offence is punishable with imprisonment', 'for a term exceeding one year', 'but not exceeding three years.'],
    decoys: [
      { t: '(d) seven years,', why: 'A fake. There is no clause (d).' },
      { t: '(a) three months,', why: 'A fake. Six months.' },
      { t: 'but not exceeding seven years.', why: 'A fake. Three years.' },
    ],
  },
};

export const GATES = [
  { q: 'Fine only: limitation…', lanes: ['6 months', '1 year', '3 years'], a: 0 },
  { q: 'Up to 3 years: limitation…', lanes: ['3 years', '1 year', 'None'], a: 0 },
  { q: 'Relevant date: filing of…', lanes: ['Complaint or FIR', 'Charge-sheet', 'Cognizance'], a: 0 },
  { q: 'First day of knowledge is…', lanes: ['Excluded', 'Included'], a: 0 },
  { q: 'Continuing offence: section…', lanes: ['518', '515', '519'], a: 0 },
  { q: 'Extension of limitation: old 473 is new…', lanes: ['519', '473', '517'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'lim' },
  { t: 'quiz', key: 'count', place: 'magCourt', cam: 'bench', obj: 'Count the days the way the law counts them', kicker: 'Counting the days', part: 'quiz' },
  { t: 'argue', key: 'lim', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's5142', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Bar: s.514 (old 468)', 'Fine only: six months; up to one year: one year; over one year up to three years: three years. Tried together: most severe offence. New Explanation: relevant date is the filing of the complaint (s.223) or recording of information (s.173), codifying Sarah Mathew (2014).'],
  ['Start: s.515 (old 469)', 'Date of offence; or first day of knowledge of the aggrieved person or police; or first day the offender is identified. First day excluded.'],
  ['Exclusions: ss.516, 517 (old 470, 471)', 'Good-faith prosecution in a wrong Court; stay or injunction; awaiting sanction or consent; accused abroad or absconding; Court closed on the last day: next working day.'],
  ['Continuing offence: s.518 (old 472)', 'A fresh period begins at every moment the offence continues.'],
  ['Extension: s.519 (old 473)', 'Cognizance after the period, if the delay is properly explained or it is necessary in the interests of justice.'],
];
