// Episode 25 — "Neha's Claim" — built from Class 25 of the BNSS series (maintenance of wives, children
// and parents, ss.144 to 147).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · pp · def · vidhi · kaagaz · neha · desh

export const EP = {
  id: 'ep25', num: 25, title: 'Neha\'s Claim',
  cls: 'Class 25: ss.144 to 147, maintenance of wives, children and parents',
  sections: 's.144 (125) · s.145 (126) · s.146 (127) · s.147 (128)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Who may claim, and where?', class: 'Class break: maintenance', argue: 'Arguments on maintenance', amicus: 'The amicus curiae', bareact: 's.145(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Bandra', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'neha', text: 'Madam, my husband has neglected me and our son for six months. I have no income. I ask for maintenance, and interim maintenance until you decide.' },
        { who: 'def', text: 'My client has no money! The police froze his accounts! He is unable to pay!' },
        { who: 'mag', text: 'Then let him show me every account he has, in India and abroad. Section 144 asks whether he has sufficient means. Not whether his accounts are frozen.' }] },
      { cam: 'bench', board: {
          head: 'Who may claim maintenance: s.144(1) (old 125(1))',
          list: ['His wife, unable to maintain herself (including a divorced wife who has not remarried).', 'His minor child, legitimate or illegitimate, married or not.', 'His major child (not a married daughter) unable to maintain itself because of physical or mental abnormality or injury.', 'His father or mother, unable to maintain themselves.', 'Against: a person with sufficient means who neglects or refuses.'],
          foot: 'Interim maintenance and expenses: application to be disposed of within sixty days of notice, as far as possible.' },
        lines: [
          { who: 'meera', text: 'And if he truly has sufficient means, the Dubai account we could never prove will have to come out now.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The disclosure', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'My client discloses... one more account. In Dubai. Silverline Trading FZE. Two point one crore.' },
        { who: 'desh', text: 'That is the bank\'s money! The same amount that left the Pune branch in March!' },
        { who: 'mag', text: 'Interim maintenance of forty thousand a month, from the date of this order. And the disclosure goes to the investigating officer.' },
        { who: 'sho', text: 'Madam! Kaagaz\'s brother just left the court with a laptop. The Dubai bank\'s login is on it!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'I will hear both sides on the claim of Neha and her son.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court on maintenance.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Maintenance. Old 125 is new 144. Add nineteen!' },
  wbwBefore: { who: 'kaagaz', text: 'She must file in Goa, where I am! Let her travel!' },
  wbwAfter: { who: 'vidhi', text: 'Section 145(1). Proceedings under section 144 may be taken against any person in any district where he is; or where he or his wife resides; or where he last resided with his wife, or as the case may be, with the mother of the illegitimate child; or where his father or mother resides.' },
  chaseGo: { who: 'meera', text: 'Get that laptop! Answer each gate before he reaches his car!' },
  chaseGood: { who: 'meera', text: 'Right! Nearly there!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s at the car park!' },
};

export const RECALL = {
  open: [
    { from: 'ep24', keys: ['283'], lines: [{ who: 'sho', text: 'Arjun\'s bicycle thief got two months in a summary trial.' }],
      q: 'What is the most a summary trial can impose as imprisonment?', options: ['Three months: s.285', 'One year', 'Two years'], a: 0,
      why: 'Taught in Level 24.' },
    { from: 'ep16', keys: ['480-3'], lines: [{ who: 'neha', text: 'I stood surety for him. If he breaks his bail conditions, what happens to my bond?' }],
      q: 'Kaagaz is on bail for a seven-year offence. Which conditions were mandatory?', options: ['Attend, no similar offence, no inducement or threat to witnesses: s.480(3)', 'Only attendance', 'None'], a: 0,
      why: 'Taught in Level 16.' },
  ],
};

export const CLASSES = {
  mt: {
    title: 'Sections 144 to 147: maintenance',
    steps: [
      { board: { head: 'The order: s.144 (old 125)', lines: ['A Magistrate of the first class, on proof of neglect or refusal by a person with sufficient means.', 'Monthly allowance for wife, children, parents; and interim maintenance and expenses during the proceeding.', 'Interim application: disposed of within sixty days of service of notice, as far as possible.', 'Payable from the date of order or, if so ordered, from the date of application.', 'Wife not entitled if living in adultery, or refusing without sufficient reason to live with him, or living separately by mutual consent.'] },
        lines: ['Hello, Inspector! Maintenance under section 144 is not a punishment. It is a quick remedy to prevent destitution. A wife, children and parents can claim against a person with sufficient means who neglects them.', 'Your teacher noted: interim maintenance applications should be disposed of within sixty days, and the allowance runs from the date of the order or of the application.'] },
      { board: { head: 'Where, how, and changes: ss.145 to 147 (old 126 to 128)', cols: [
          { title: 's.145', lines: ['Any district where he is, where he or his wife resides, where he last resided with his wife, or (new) where his father or mother resides', 'Evidence taken in his presence, or his advocate\'s when attendance is dispensed with', 'Ex parte if he wilfully avoids service'] },
          { title: 'ss.146, 147', lines: ['s.146: alter the allowance on change in circumstances; cancel on a civil court\'s decision', 's.147: enforce the order like a fine; warrant for each month\'s breach; imprisonment up to one month for each month unpaid'] }] },
        lines: ['The BNSS adds one more place to file: where his father or mother resides. That helps parents who claim against a son who lives far away.'] },
      { book: '145-1', say: 'Open the book at section 145(1). Find the new clause.', ask: 'Open the book at s.145 BNSS and compare it with s.126 CrPC.' },
    ],
    check: [
      { q: 'Neha lives in Bandra; Kaagaz says he is in Goa. Where may she file?', options: ['Bandra, where she resides: s.145(1)(b)', 'Only Goa', 'Only Delhi'], a: 0, why: '"Where he or his wife resides".' },
      { q: 'Kaagaz\'s mother lives in Pune and wants maintenance. Where may she file?', options: ['Pune, where she resides: new s.145(1)(d)', 'Only where her son is', 'Nowhere'], a: 0, why: 'New clause (d).' },
    ],
  },
};

export const QUIZ = {
  who: [
    { q: 'May Kaagaz\'s married adult daughter, who has no disability, claim maintenance from him under s.144?', options: ['No. A major child claims only if unable to maintain itself due to abnormality or injury, and not a married daughter', 'Yes', 'Only if divorced'], a: 0, why: 's.144(1)(c).' },
    { q: 'Is a divorced wife who has not remarried a "wife" for s.144?', options: ['Yes: Explanation to s.144', 'No', 'Only for one year'], a: 0, why: 'Explanation (b).' },
    { q: 'Kaagaz fails to pay three months\' maintenance. What may the Magistrate do?', options: ['Issue a warrant and sentence up to one month for each month unpaid: s.147', 'Nothing', 'Cancel the order'], a: 0, why: 's.147(3) BNSS (old 125(3)).' },
    { q: 'Kaagaz\'s income doubles after a new job. What may Neha ask for?', options: ['Alteration of the allowance on change in circumstances: s.146', 'A new case', 'Nothing'], a: 0, why: 'Old s.127.' },
  ],
};

export const ARGUE = {
  mt: [
    { who: 'def', tag: 'old', right: false, say: 'Section 126 lists only three districts. My client\'s mother cannot file where she lives!',
      options: ['s.145(1)(d) BNSS: where his father or mother resides', 'Only three districts', 'Only where he is'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Maintenance is a punishment for a bad husband. My client has done nothing criminal.',
      verdictWhy: 'Maintenance is a social remedy, not a punishment.',
      options: ['s.144 prevents destitution; the test is sufficient means and neglect or refusal', 'It is a criminal sentence', 'Only for criminals'], a: 0,
      why: 'Your teacher: the purpose is to protect dependants.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Frozen accounts mean no sufficient means. Claim dismissed!',
      options: ['Sufficient means looks at earning capacity and all assets, not frozen accounts alone', 'Frozen means poor', 'Only salary counts'], a: 0,
      why: 'An able-bodied man is presumed able to earn.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Interim maintenance can only be paid after the final order.',
      options: ['s.144: interim maintenance during the proceeding, application disposed of within sixty days where possible', 'Only after final order', 'Never'], a: 0,
      why: 'Interim support while the case runs.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The husband avoids every notice. The Magistrate may proceed ex parte.',
      verdictWhy: 'Right. The proviso to section 145(2).',
      options: ['s.145(2): ex parte if he wilfully avoids service or neglects to attend', 's.146', 's.147'], a: 0,
      why: 'Old s.126(2).' },
  ],
};

export const WBW = {
  s1451: {
    no: 's.145(1) BNSS', head: 'Procedure.',
    chunks: ['(1) Proceedings under section 144', 'may be taken against any person', 'in any district—', '(a) where he is; or', '(b) where he or his wife resides; or', '(c) where he last resided with his wife,', 'or as the case may be, with the mother of the illegitimate child; or', '(d) where his father or mother resides.'],
    decoys: [
      { t: '(d) where his employer resides.', why: 'A fake. Where his father or mother resides.' },
      { t: '(a) where he was born; or', why: 'A fake. Where he is.' },
      { t: 'only in the district where he is;', why: 'A fake. Any of four districts.' },
    ],
  },
};

export const GATES = [
  { q: 'Maintenance: old 125 is new…', lanes: ['144', '125', '146'], a: 0 },
  { q: 'Interim application disposed within…', lanes: ['60 days', '30 days', '90 days'], a: 0 },
  { q: 'New district to file: where his…', lanes: ['Parents reside', 'Office is'], a: 0 },
  { q: 'Alteration of allowance: section…', lanes: ['146', '127', '148'], a: 0 },
  { q: 'Divorced wife not remarried is a wife?', lanes: ['Yes', 'No'], a: 0 },
  { q: 'Unpaid maintenance: jail up to…', lanes: ['1 month per month', '1 year'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'mt' },
  { t: 'quiz', key: 'who', place: 'magCourt', cam: 'bench', obj: 'Decide who may claim, and where', kicker: 'Who may claim?', part: 'quiz' },
  { t: 'argue', key: 'mt', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's1451', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Order: s.144 (old 125)', 'Magistrate of the first class; against a person with sufficient means who neglects or refuses; wife (incl. divorced, not remarried), minor child, major child with abnormality or injury (not a married daughter), father or mother. Interim maintenance and expenses; interim application disposed within sixty days of notice as far as possible; payable from order or application. Wife disentitled for adultery, refusal without sufficient reason, or mutual separation.'],
  ['Procedure: s.145 (old 126)', 'Any district where he is, where he or his wife resides, where he last resided with his wife or the mother of the illegitimate child, or (new) where his father or mother resides. Ex parte if he wilfully avoids service.'],
  ['Alteration: s.146 (old 127); enforcement: s.147 (old 128)', 'Change in circumstances; civil court decisions. Enforced like a fine; warrant; up to one month\'s imprisonment for each month unpaid.'],
];
