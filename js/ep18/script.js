// Episode 18 — "Two Complaints" — built from Class 18 of the BNSS series (complaints to Magistrates,
// ss.223 to 226).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · pp · def · vidhi · kaagaz · desh · ramesh

export const EP = {
  id: 'ep18', num: 18, title: 'Two Complaints',
  cls: 'Class 18: ss.223 to 226, complaints to Magistrates',
  sections: 's.223 (200) · s.224 (201) · s.225 (202) · s.226 (203)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'At the complaint counter', class: 'Class break: complaint cases', argue: 'Arguments on the two complaints', amicus: 'The amicus curiae', bareact: 's.223(2) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · The bank\'s complaint', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'desh', text: 'Madam, Sahyadri Bank complains against the directors of Silverline Exim. Cheating, forgery, criminal breach of trust.' },
        { who: 'mag', text: 'Then before I take cognizance, I examine you upon oath, Mr Deshmukh, and your witnesses who are present. And under the BNSS, the accused must be heard before cognizance.' },
        { who: 'desh', text: 'Heard? Before I have even begun?' },
        { who: 'mag', text: 'Before I take cognizance. That is the first proviso to section 223(1).' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The counter-complaint', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Madam, Silverline has filed a complaint against you! Illegal arrest, they say. Wrongful confinement of Ramesh Iyer.' },
        { who: 'meera', text: 'Let them. I am a public servant, and they say I did it on duty. The Magistrate cannot take cognizance until I explain myself, and my SP sends a report.' },
        { who: 'ramesh', text: 'Inspector, I never wanted that complaint. Kaagaz\'s lawyer signed my name.' },
        { who: 'sho', text: 'Then the complaint itself is forged! And the lawyer\'s clerk is running down the corridor with the file!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'Two complaints are before me: the bank\'s, and the one against the Inspector. I will hear counsel.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with sections 223 to 226.' },
  drillIntro: { who: 'vidhi', text: 'Drill! The complaint sections. Old 200 is new 223. Twenty-three more!' },
  wbwBefore: { who: 'kaagaz', text: 'The Inspector is a public servant. Complain, and the Magistrate must summon her tomorrow!' },
  wbwAfter: { who: 'vidhi', text: 'Section 223(2). A Magistrate shall not take cognizance on a complaint against a public servant for any offence alleged to have been committed in course of the discharge of his official functions or duties unless such public servant is given an opportunity to make assertions as to the situation that led to the incident so alleged; and a report containing facts and circumstances of the incident from the officer superior to such public servant is received.' },
  chaseGo: { who: 'meera', text: 'Stop the clerk! Answer each gate before he reaches the exit!' },
  chaseGood: { who: 'meera', text: 'Right! Keep going!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s at the stairs!' },
};

export const RECALL = {
  open: [
    { from: 'ep17', keys: ['35-7'], lines: [{ who: 'desh', text: 'The watchman was arrested by the fake police that night, but the real police did not touch him. Why?' }],
      q: 'Why did the police need special permission to arrest Bhosale, aged sixty-five, for a two-year offence?', options: ['s.35(7): prior permission of an officer not below DSP', 'He was a witness', 'Watchmen cannot be arrested'], a: 0,
      why: 'Taught in Level 17.' },
    { from: 'ep5', keys: ['193-9'], lines: [{ who: 'def', text: 'The police already filed a charge-sheet. A private complaint on the same facts is useless!' }],
      q: 'Can the police still continue investigating after filing a report?', options: ['Yes. Further investigation is not barred: s.193(9)', 'No, never', 'Only with the accused\'s consent'], a: 0,
      why: 'Taught in Level 5 and Level 13.' },
  ],
};

export const CLASSES = {
  cmp: {
    title: 'Sections 223 to 226: complaint cases',
    steps: [
      { board: { head: 'The road of a complaint', list: ['Complaint to the Magistrate (definition: s.2(1)(h)).', 'Cognizance on complaint: s.210(1)(a).', 'Examination of the complainant and witnesses on oath: s.223.', 'If needed, postpone process and inquire or have it investigated: s.225.', 'No sufficient ground: dismissal, s.226. Sufficient ground: process, s.227.'], foot: 'If the complainant walks away, the Magistrate may still act on the information: s.210(1)(c).' },
        lines: ['Hello, Inspector! A police report is one road to the court. A complaint is the other. The complainant goes straight to the Magistrate.', 'The Magistrate examines him on oath. Then either he dismisses the complaint under section 226, or he issues process under 227.'] },
      { board: { head: 's.223 (old 200): examination of the complainant', lines: ['Examine upon oath the complainant and witnesses present; reduce to writing; signed by them and the Magistrate.', 'New: no cognizance without giving the accused an opportunity of being heard.', 'No examination needed if a public servant on duty, or a Court, made a written complaint, or the case is made over under s.212.', 'New, s.223(2): complaint against a public servant for acts in official duty: no cognizance unless he is given an opportunity to explain, and his superior\'s report is received.'] },
        lines: ['Two new things in section 223. First, the accused must be heard before the Magistrate takes cognizance on a complaint. Second, a public servant accused for his official acts gets a chance to explain, and his superior\'s report must come in.'] },
      { book: '223', say: 'Open the book at section 223. Compare it with the old 200.', ask: 'Open the book at s.223 BNSS and compare it with s.200 CrPC.' },
      { board: { head: 'ss.224 to 226 (old 201 to 203)', cols: [
          { title: 's.224 and s.225', lines: ['s.224: not competent? Written complaint returned for the proper Court; oral, complainant directed there', 's.225: may postpone process and inquire himself, or direct investigation by police or another person', 'No police investigation if the offence is triable exclusively by the Court of Session', 'Then he shall call the complainant to produce all his witnesses and examine them on oath'] },
          { title: 's.226', lines: ['After the statements on oath and the s.225 result, no sufficient ground: dismiss, briefly recording reasons', 'A second complaint lies only on new facts or exceptional circumstances (case law)'] }] },
        lines: ['In a Sessions case, the Magistrate cannot send the complaint to the police. He must call the complainant to produce all his witnesses.'] },
    ],
    check: [
      { q: 'Before taking cognizance on the bank\'s complaint, whom must the Magistrate now hear?', options: ['The accused: first proviso to s.223(1)', 'Nobody', 'The police'], a: 0, why: 'New in the BNSS.' },
      { q: 'A complaint against Inspector Meera for an arrest made on duty. What must happen before cognizance?', options: ['She is given an opportunity to explain, and her superior\'s report is received', 'She is arrested first', 'Nothing'], a: 0, why: 's.223(2) BNSS.' },
    ],
  },
};

export const QUIZ = {
  counter: [
    { q: 'The bank\'s complaint is written, and made by a bank officer who is a public servant on duty. Must the Magistrate examine him on oath?', options: ['No. Second proviso to s.223(1)(a)', 'Yes, always', 'Only if the accused asks'], a: 0, why: 'A written complaint by a public servant acting in his duties.' },
    { q: 'Ganpat\'s widow files a complaint alleging murder, an offence triable exclusively by the Court of Session. Can the Magistrate direct a police investigation under s.225?', options: ['No, if triable exclusively by the Court of Session; he examines all the complainant\'s witnesses instead', 'Yes', 'Only the High Court can'], a: 0, why: 'Proviso to s.225(1).' },
    { q: 'The complaint was filed in the wrong Magistrate\'s court. What happens?', options: ['A written complaint is returned for presentation to the proper Court: s.224', 'It is dismissed forever', 'It is sent to the police'], a: 0, why: 's.224 BNSS (old 201).' },
    { q: 'After examining the complainant and the inquiry report, the Magistrate finds no sufficient ground. What does he do?', options: ['Dismisses the complaint, briefly recording reasons: s.226', 'Issues process anyway', 'Sends it to the High Court'], a: 0, why: 's.226 BNSS (old 203).' },
  ],
};

export const ARGUE = {
  two: [
    { who: 'def', tag: 'old', right: false, say: 'Under section 200, the accused has no say until he is summoned. So my client cannot be heard now.',
      verdictWhy: 'The BNSS gave him a voice earlier.',
      options: ['First proviso to s.223(1): no cognizance without giving the accused an opportunity of being heard', 'No hearing before summons', 'Only after charge'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Inspector is a public servant, but that only matters for sanction. Summon her today!',
      options: ['s.223(2): no cognizance without her opportunity to explain and her superior\'s report', 'Summon her now', 'Public servants cannot be prosecuted'], a: 0,
      why: 'A new filter for complaints against public servants.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The widow\'s complaint alleges murder of the guard. The Magistrate may send it to the police to investigate under section 225.',
      options: ['Proviso to s.225(1): not where the offence is triable exclusively by the Court of Session', 'Yes, always', 'Only to the CBI'], a: 0,
      why: 'He must examine the complainant\'s witnesses himself.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Once a complaint is dismissed, a second complaint on the same facts can always be filed.',
      options: ['Only on new facts or in exceptional circumstances', 'Always', 'Never in any case'], a: 0,
      why: 'Your teacher: a second complaint on different, new facts.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The bank\'s written complaint is by its officer acting in his official duties. The Magistrate need not examine him on oath.',
      verdictWhy: 'Right. The second proviso to s.223(1).',
      options: ['Second proviso to s.223(1)(a)', 's.226', 's.224'], a: 0,
      why: 'A written complaint by a public servant on duty.' },
  ],
};

export const WBW = {
  s2232: {
    no: 's.223(2) BNSS', head: 'Examination of complainant.',
    chunks: ['A Magistrate shall not take cognizance', 'on a complaint against a public servant', 'for any offence alleged to have been committed', 'in course of the discharge of his official functions or duties', 'unless—', '(a) such public servant is given an opportunity', 'to make assertions as to the situation', 'that led to the incident so alleged; and', '(b) a report containing facts and circumstances of the incident', 'from the officer superior to such public servant', 'is received.'],
    decoys: [
      { t: 'from the Magistrate superior to such public servant', why: 'A fake. From the officer superior to him.' },
      { t: 'or', why: 'A fake. Both conditions: "and".' },
      { t: 'unless sanction of the State Government is obtained', why: 'A fake: that is a different rule (s.218).' },
    ],
  },
};

export const GATES = [
  { q: 'Examination of complainant: old 200 is new…', lanes: ['223', '210', '227'], a: 0 },
  { q: 'Before cognizance on complaint, hear…', lanes: ['The accused', 'Nobody'], a: 0 },
  { q: 'Dismissal of complaint: section…', lanes: ['226', '224', '230'], a: 0 },
  { q: 'Sessions case: police investigation under s.225?', lanes: ['Not allowed', 'Allowed'], a: 0 },
  { q: 'Complaint vs public servant: report from…', lanes: ['Superior officer', 'Accused', 'Victim'], a: 0 },
  { q: 'Process issues under section…', lanes: ['227', '223', '218'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'cmp' },
  { t: 'quiz', key: 'counter', place: 'magCourt', cam: 'bench', obj: 'Take the complaints the way the law says', kicker: 'At the complaint counter', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'two', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's2232', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Examination: s.223(1) (old 200)', 'Complainant and witnesses present examined on oath; written and signed. New: no cognizance without hearing the accused. No examination for a written complaint by a public servant on duty or a Court, or where made over under s.212.'],
  ['Public servants: s.223(2) (new)', 'Complaint for acts in official duty: no cognizance unless he is given an opportunity to explain, and his superior officer\'s report is received.'],
  ['Wrong Court: s.224 (old 201)', 'Written complaint returned for the proper Court with an endorsement; oral, complainant directed there.'],
  ['Postponement: s.225 (old 202)', 'May inquire himself or direct investigation by police or another person; no police investigation in cases triable exclusively by Sessions; there he examines all the complainant\'s witnesses on oath. A non-police investigator has police powers except arrest without warrant.'],
  ['Dismissal: s.226 (old 203)', 'No sufficient ground after the statements and the s.225 result: dismissed, reasons briefly recorded. A second complaint only on new facts or in exceptional circumstances.'],
];
