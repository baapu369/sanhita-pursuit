// Episode 9 — "Three Witnesses" — built from Class 9 of the BNSS series (what the Magistrate does with the
// occurrence report; calling and examining witnesses; no inducement).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · bhosale (watchman) · leela (Leela Kadam, warehouse clerk) · arjun (a boy of fourteen) · sho · mag · pp · def · vidhi · gopal

export const EP = {
  id: 'ep9', num: 9, title: 'Three Witnesses',
  cls: 'Class 9: the Magistrate and the occurrence report, calling and examining witnesses, statements, no inducement',
  sections: 's.177 (158) · s.178 (159) · s.179 (160) · s.180 (161) · s.182 (163)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Calling the witnesses', class: 'Class break: sections 177 to 182', argue: 'Arguments on the statements', amicus: 'The amicus curiae', bareact: 's.179(1) proviso rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Gopal's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Who loaded the trucks?', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'meera', text: 'Three names in the ledger. Bhosale, the night watchman, sixty-five. Leela Kadam, the warehouse clerk. And Arjun, fourteen, who swept the floor.' },
        { who: 'sho', text: 'I will send a constable. All three at the station by ten o\'clock!' },
        { who: 'meera', text: 'Wait, Pawar! Can you make all three of them come here? Read section 179 before you send anyone.' }] },
      { cam: 'station', board: {
          head: 'Who may be called to the station? s.179 (old 160)',
          list: ['A written order to anyone in your own or an adjoining station who seems to know the facts.', 'But <b>not</b> to any place other than where they live: a male under 15 or <b>above 60</b> (CrPC: 65), a woman, a mentally or physically disabled person, and, <b>new</b>, a person with acute illness.', '<b>New</b>: if such a person is willing to come to the station, they may be permitted.'],
          foot: 'The State may pay reasonable expenses to anyone who attends away from home: s.179(2).' },
        lines: [
          { who: 'sho', text: 'So Bhosale, Leela and the boy are all examined at home?' },
          { who: 'meera', text: 'Unless they want to come. Arjun says he wants to see a real police station. Let him.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · A promise in the dark', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'bhosale', text: 'The Sub-Inspector told me: name Kaagaz-seth and you will not be touched. So I named him.' },
        { who: 'meera', text: 'He said that? Pawar! That promise could cost us this statement.' },
        { who: 'gopal', text: 'Ha! Your own men bribe witnesses with promises. I am going to the Magistrate!' },
        { who: 'sho', text: 'Madam, Gopal has jumped into an auto. Heading for the highway!' }] },
    ],
  },
};

export const L = {
  start: { who: 'meera', text: 'Walk to the warehouse office. Leela Kadam lives above it.' },
  courtIntro: { who: 'mag', text: 'The occurrence report from Bhiwandi is before me, and so are the statements of three witnesses. Gopal Shinde says they were taken illegally.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with sections 178 to 182.' },
  drillIntro: { who: 'vidhi', text: 'Drill time, Inspector! Old numbers, then what changed.' },
  wbwBefore: { who: 'gopal', text: 'Sixty-five years! The watchman is sixty-five, so you could drag him to the station. That is the law!' },
  wbwAfter: { who: 'vidhi', text: 'Not any more. The BNSS says above sixty years. And it adds a person with acute illness. Bhosale is examined at home, unless he is willing to come.' },
  chaseGo: { who: 'meera', text: 'Gopal is on the highway! Answer each gate with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right! Keep after him.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He gained ground.' },
};

export const RECALL = {
  open: [
    { from: 'ep8', keys: ['176-1'], lines: [{ who: 'mag', text: 'The occurrence report from Bhiwandi reached me this morning. Inspector, when should it have come?' }],
      q: 'When must the officer send the occurrence report to the Magistrate under s.176(1)?', options: ['Forthwith', 'Within fifteen days', 'With the charge-sheet'], a: 0,
      why: '"He shall forthwith send a report of the same to a Magistrate".' },
    { from: 'ep7', keys: ['181'], lines: [{ who: 'def', text: 'Whatever these witnesses tell the police, we will use it against them in court.' }],
      q: 'Who may use a witness\'s statement to the police, and for what?', options: ['The accused, and the prosecution with the Court\'s permission, to contradict the witness', 'Anyone, as proof of the facts', 'No one, ever'], a: 0,
      why: 's.181(1) proviso, in the manner of s.148 BSA.' },
  ],
};

export const CLASSES = {
  witness: {
    title: 'Sections 177 to 182: the report, the witnesses, the statements',
    steps: [
      { board: { head: 'The occurrence report reaches the Magistrate', cols: [
          { title: 's.177 (old 158): how it is sent', lines: ['Through a superior police officer, if the State so directs', 'He may give instructions to the officer in charge', 'He records them on the report and sends it on without delay'] },
          { title: 's.178 (old 159): what the Magistrate may do', lines: ['Direct an investigation', 'At once proceed himself, or depute a subordinate Magistrate, to hold a preliminary inquiry', 'Or otherwise dispose of the case'] }] },
        lines: ['Hello, Inspector! Last time the occurrence report went to the Magistrate. Your teacher said read 176, 177 and 178 together. 177 is the route: through a superior officer if the State says so.', 'And 178 is what the Magistrate does with it. He may direct an investigation, hold a preliminary inquiry himself or through a Magistrate below him, or otherwise dispose of the case. He is not a post office.'] },
      { board: { head: 'Calling witnesses: s.179 (old 160)', lines: ['A written order, to a person within your own or an adjoining station who appears to know the facts.', 'Not away from home: a male under 15 or above 60 (CrPC: 65), a woman, a mentally or physically disabled person, a person with acute illness (new).', 'New: such a person who is willing may come to the station.', 'Not attending without reasonable excuse is an offence under BNS s.208 (old IPC 174).'] },
        lines: ['Section 179 lets the investigating officer call anyone who knows the facts, by an order in writing. But some people are examined where they live. Males under fifteen or above sixty, the CrPC said sixty-five, women, disabled persons, and now a person with acute illness.', 'And a new second proviso: if such a person is willing to come to the station, they may. Your teacher put it simply: a fit sixty-year-old who wants to come, let him come.'] },
      { book: '179', say: 'Open the book at section 179. Find the age that changed, and the two new phrases.', ask: 'Open the book at s.179 BNSS and compare it with s.160 CrPC.' },
      { board: { head: 'Examining witnesses: s.180 (old 161) and s.182 (old 163)', cols: [
          { title: 's.180', lines: ['Examine orally anyone supposed to know the facts', 'He must answer truly, except answers that would expose him to a criminal charge, penalty or forfeiture', 'A separate and true record for each person; may be by audio-video', 'A woman victim of listed BNS offences: recorded by a woman police officer or any woman officer'] },
          { title: 's.182', lines: ['No inducement, threat or promise of the kind in BSA s.22 (old IEA 24)', 'But no one may stop a person from making a statement of his own free will', 'Subject to s.183(4), the Magistrate\'s caution before a confession'] }] },
        lines: ['Section 180: the officer examines the witness orally. The witness must answer truly, but he need not say anything that would expose him to a criminal charge. If the officer writes it down, a separate and true record for each person. And it may be recorded by audio-video means.', 'Section 182: no police officer or person in authority may offer any inducement, threat or promise. A promise that "you will not be touched" is exactly that. But nobody may stop a person who wants to speak of his own free will.'] },
      { book: '180', say: 'Open the book at section 180. Note the list of BNS sections for women victims.', ask: 'Open the book at s.180 BNSS and compare it with s.161 CrPC.' },
    ],
    check: [
      { q: 'Bhosale, the watchman, is sixty-five and fit. Can he be ordered to come to the police station?', options: ['No. He is above sixty, so he is examined where he lives, unless he is willing to come', 'Yes. The limit is sixty-five', 'Yes, if the SP agrees'], a: 0, why: 's.179(1), first and second provisos.' },
      { q: 'The SHO promised Bhosale he would not be prosecuted if he named Kaagaz. Which section did he break?', options: ['s.182(1): no inducement, threat or promise', 's.179(2): expenses', 's.177: report through a superior officer'], a: 0, why: 'The inducement, threat or promise mentioned in BSA s.22.' },
    ],
  },
};

export const QUIZ = {
  call: [
    { q: 'Leela Kadam, the clerk, is a witness. How does the officer get her statement?', options: ['At the place where she resides, unless she is willing to come to the station', 'A written order to come to the station by ten', 'Through the Magistrate only'], a: 0, why: 'A woman is examined where she resides: s.179(1) proviso.' },
    { q: 'Arjun is fourteen and wants to come to the station. May he?', options: ['Yes. The second proviso permits a willing person to attend', 'No. Under-fifteens can never come', 'Only with the Magistrate\'s order'], a: 0, why: '"If such person is willing to attend at the police station, such person may be permitted so to do."' },
    { q: 'Bhosale refuses to answer whether he himself sold some bags. Must he answer?', options: ['No. He need not answer a question that would expose him to a criminal charge', 'Yes, every question', 'Only if the SP is present'], a: 0, why: 's.180(2): all questions "other than questions the answers to which would have a tendency to expose him to a criminal charge".' },
    { q: 'How must the officer write down three witnesses\' statements?', options: ['A separate and true record of each person\'s statement', 'One joint statement signed by all three', 'Only a summary in the case diary'], a: 0, why: 's.180(3).' },
  ],
};

export const ARGUE = {
  witness: [
    { who: 'def', tag: 'old', right: false, say: 'The watchman is sixty-five. Under section 160 of the Code, only those above sixty-five are spared the station. The police should have called him in, so the home statement is irregular.',
      options: ['s.179(1) BNSS: a male above the age of sixty years is not required to attend anywhere but where he resides', 's.160 CrPC still applies', 'Age does not matter'], a: 0,
      why: 'The BNSS lowered it from sixty-five to sixty. Bhosale was rightly examined at home.' },
    { who: 'def', tag: 'meaning', right: false, say: 'A fourteen-year-old came to the police station. That alone makes his statement illegal.',
      options: ['Second proviso to s.179(1): a willing person may be permitted to attend at the police station', 'Children can never give statements', 'Only a Magistrate may examine a child'], a: 0,
      why: 'New in the BNSS. He came of his own wish.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Bhosale must answer every question the Inspector puts, including whether he himself sold the bags. Section 180 binds him to answer truly.',
      verdictWhy: 'The duty to answer has an exception.',
      options: ['s.180(2): except questions whose answers would tend to expose him to a criminal charge, penalty or forfeiture', 'He must answer everything', 'He may refuse every question'], a: 0,
      why: 'The right against self-incrimination, written into s.180(2).' },
    { who: 'def', tag: 'correct', right: true, say: 'The Sub-Inspector promised the watchman he would not be prosecuted if he named my client. That is an inducement the law forbids.',
      verdictWhy: 'The defence is right. Admit it, and rely on the other evidence.',
      options: ['s.182(1): no police officer shall offer any inducement, threat or promise mentioned in BSA s.22', 's.179(2): expenses of witnesses', 's.178: the Magistrate\'s preliminary inquiry'], a: 0,
      why: 'The promise taints that statement. Leela\'s ledger entries and Arjun\'s account do not depend on it.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate has only two choices on the occurrence report: order an investigation, or do nothing. He cannot inquire himself.',
      options: ['s.178: he may also at once proceed, or depute a subordinate Magistrate, to hold a preliminary inquiry, or otherwise dispose of the case', 'He can only order investigation', 'He must send it to the Sessions Judge'], a: 0,
      why: 'Three paths, in s.178 (old 159).' },
  ],
};

export const WBW = {
  s1791: {
    no: 's.179(1) BNSS, first proviso', head: 'Police officer\'s power to require attendance of witnesses.',
    chunks: ['Provided that', 'no male person', 'under the age of fifteen years', 'or above the age of sixty years', 'or a woman', 'or a mentally or physically disabled person', 'or a person with acute illness', 'shall be required to attend', 'at any place other than', 'the place in which', 'such person resides:'],
    decoys: [
      { t: 'or above the age of sixty-five years', why: 'A fake. That was the CrPC. The BNSS says sixty.' },
      { t: 'or a person below eighteen years', why: 'A fake. The age for males is under fifteen.' },
      { t: 'at the police station', why: 'A fake. They are not required to attend anywhere other than where they reside.' },
    ],
  },
};

export const GATES = [
  { q: 'A watchman of 62 is examined…', lanes: ['At home', 'At the station'], a: 0 },
  { q: 'The CrPC age limit was…', lanes: ['65', '60', '70'], a: 0 },
  { q: 'New in s.179: a person with…', lanes: ['Acute illness', 'A car', 'A lawyer'], a: 0 },
  { q: 'A witness need not answer what exposes him to…', lanes: ['A criminal charge', 'Embarrassment', 'Delay'], a: 0 },
  { q: 'Inducement, threat or promise is barred by…', lanes: ['s.182', 's.180', 's.178'], a: 0 },
  { q: 'On the occurrence report, the Magistrate may hold a…', lanes: ['Preliminary inquiry', 'Trial', 'Bail hearing'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'magCourt', cam: 'bench', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'witness' },
  { t: 'walk', at: [-5.5, 24, Math.PI / 2], obj: 'Walk to Leela Kadam\'s home above the warehouse office', line: 'start', ring: [7.6, 17, 'Leela\'s home', 0x7fd3ff] },
  { t: 'quiz', key: 'call', place: 'city', cam: 'station', obj: 'Take each statement the right way', kicker: 'Calling the witnesses', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'witness', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1791', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Report through a superior officer (s.177, old 158)', 'If the State so directs, the s.176 report goes through a superior police officer, who may give instructions, records them on the report, and sends it on without delay.'],
  ['The Magistrate on the report (s.178, old 159)', 'He may direct an investigation, or at once proceed or depute a subordinate Magistrate to hold a preliminary inquiry, or otherwise dispose of the case.'],
  ['Calling witnesses (s.179, old 160)', 'By order in writing, to persons within the officer\'s own or an adjoining station. Not to attend away from home: a male under 15 or above 60 (CrPC: 65), a woman, a mentally or physically disabled person, a person with acute illness (new). New: a willing person may attend at the station. Expenses: s.179(2). Disobeying the order: BNS s.208.'],
  ['Examination by police (s.180, old 161)', 'Oral examination; bound to answer truly, except self-incriminating questions; separate and true record of each statement; may be audio-video; a woman victim of BNS ss.64 to 71, 74 to 79 or 124 is recorded by a woman police officer or any woman officer.'],
  ['Use of the statements (s.181, Level 7)', 'Not signed; usable only to contradict the witness under BSA s.148 (and to re-examine to explain). Dying declarations and the proviso to BSA s.23(2) are not affected.'],
  ['No inducement (s.182, old 163)', 'No inducement, threat or promise of the kind in BSA s.22 (old IEA 24). No one may stop a person making a statement of his own free will; subject to s.183(4).'],
];
