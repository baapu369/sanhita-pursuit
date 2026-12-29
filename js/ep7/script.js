// Episode 7 — "What the FIR Proves" — built from Class 7 of the BNSS series (evidentiary value of the FIR,
// delay in lodging it, reluctance to register, false FIRs and the High Court's inherent power).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · kaagaz · desh · sj · judge · pp · def · vidhi

export const EP = {
  id: 'ep7', num: 7, title: 'What the FIR Proves',
  cls: 'Class 7: evidentiary value of the FIR, delay in lodging it, police reluctance, false FIRs',
  sections: 'BSA ss.148, 160, 26, 23 (IEA 145, 157, 32(1), 25 to 27) · s.181 (162) · s.528 (482) · Lalita Kumari · Gurmit Singh',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.181(1) BNSS, proviso', quiz: 'How can this FIR be used?', class: 'Class break: what an FIR proves', argue: 'Arguments at the trial', argue2: 'Arguments in the High Court', chase: 'Sea link chase: the last run' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · The trial of the stairs', place: 'sessions',
    shots: [
      { cam: 'wide', act: 'dockCuffed', lines: [
        { who: 'meera', text: 'The trial for Ravi Sawant\'s death has begun in the Court of Session. Pakya, Munna\'s man, is in the dock. Ravi told the police who pushed him. Ten days later he died.' },
        { who: 'meera', text: 'Today the defence will attack every FIR in this case. When was it lodged? Who made it? What can it prove? Kaagaz is watching from the gallery, out on interim bail.' }] },
      { cam: 'bench', board: {
          head: 'The FIR at the trial',
          list: ['<b>Procedural use</b>: to corroborate its maker (BSA s.160, old IEA 157) or contradict him (BSA s.148, old IEA 145).', '<b>Substantive evidence</b> only in some cases: a <b>dying declaration</b> (BSA s.26, old IEA 32(1)); an <b>admission</b> by an accused (BSA ss.15 to 19); a <b>discovery</b> statement (proviso to BSA s.23, old IEA 27).', '<b>Delay</b>: if satisfactorily explained, no harm; if not, the evidence loses weight.'] },
        lines: [
          { who: 'meera', text: 'An FIR is not usually substantive evidence. It is used to corroborate or contradict the person who gave it. Only in a few situations does it prove its own contents.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Case closed', place: 'chase',
    shots: [
      { cam: 'tollEnd', act: 'arrest', lines: [
        { who: 'meera', text: 'Kaagaz, the High Court has quashed your false FIR against me, and your interim bail is cancelled for running. Seven levels, and every hole you found was closed by the exact words of the law.' },
        { who: 'kaagaz', text: 'There are still five hundred sections left, Inspector.' },
        { who: 'meera', text: 'Then we will learn them one class at a time. The tracker is waiting.' }] },
    ],
  },
};

export const L = {
  dlIntro1: { who: 'meera', text: 'Kaagaz is in cuffs again. Same rule as before: twenty-four hours to a Magistrate, and the whole city\'s traffic in between.' },
  dlIntro2: { who: 'kaagaz', text: 'Drive fast, Inspector. Every red light is my friend.' },
  dlWin: { who: 'meera', text: 'Produced in time. Section 58 is satisfied, and the Magistrate can now decide on custody under section 187.' },
  dlLose1: { who: 'kaagaz', text: 'Twenty-four hours are up! Open the lock-up, Inspector. Goodbye!' },
  dlLose2: { who: 'vidhi', text: 'Section 58 of the BNSS, old section 57 of the CrPC. A person arrested without a warrant cannot be detained for more than twenty-four hours, not counting the journey to the Magistrate, unless a Magistrate orders it under section 187. Article 22(2) of the Constitution says the same. Miss it, and the detention becomes illegal.' },
  dlLose3: { who: 'meera', text: 'So he had to be released. We arrested him again on a warrant, but the defence will remember this.' },
  amicusIntro: { who: 'sj', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn181: { who: 'kaagaz', text: 'Police statements are worth zero, my lawyer says. And section 181 agrees, now that I have torn it.' },
  read181: { who: 'vidhi', text: 'The proviso to section 181(1). When any witness is called for the prosecution, any part of his statement to the police, if duly proved, may be used by the accused, and with the permission of the Court, by the prosecution, to contradict such witness in the manner provided by section 148 of the Bharatiya Sakshya Adhiniyam, 2023.' },
  courtIntro: { who: 'sj', text: 'The evidence of the informant and the investigating officer is complete. I will hear the prosecution and the defence on the use of the first information reports.' },
  hcIntro: { who: 'judge', text: 'This petition asks the Court to quash an FIR lodged by the accused Kailash Bhandari against the investigating officer. I will hear both sides.' },
  goHC: { who: 'meera', text: 'Kaagaz has filed an FIR against me, saying I took a bribe. It is a counterblast. Walk to the High Court.' },
  chaseGo: { who: 'meera', text: 'Kaagaz has jumped bail and is on the sea link one last time. Every gate is a question. Bring him in.' },
  chaseGood: { who: 'meera', text: 'Right lane. Nearly there.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He is slipping away.' },
};

export const CLASSES = {
  value: {
    title: 'What can an FIR prove?',
    steps: [
      { board: { head: 'Procedural use of the FIR', cols: [
          { title: 'Corroborate', lines: ['Witness says at trial what he said in the FIR', 'BSA s.160 (old IEA s.157)', 'His credibility goes up'] },
          { title: 'Contradict', lines: ['Witness tells a different story at trial', 'BSA s.148 (old IEA s.145)', 'His credibility goes down'] }] },
        lines: ['Hello, Inspector. An FIR is usually not substantive evidence. Its ordinary use is procedural. If the informant says the same thing at the trial, the FIR corroborates him. If he says something different, it contradicts him.', 'Statements made to the police during the investigation are different. Under section 181 they cannot be used for any purpose, except that the accused, and the prosecution with the Court\'s permission, may use them to contradict a witness. Your teacher said they have zero value. The proviso is worth remembering.'] },
      { book: '181', say: 'Open the book at section 181 and read the proviso. Notice the new reference to the Bharatiya Sakshya Adhiniyam.', ask: 'Open the book at s.181 BNSS and read its proviso.' },
      { board: { head: 'When the FIR is substantive evidence', lines: ['Dying declaration: the informant dies, and the FIR states the cause of his death (BSA s.26, old IEA 32(1)).', 'Admission: an accused who lodges an FIR and says "I was present there" has admitted a fact (BSA ss.15 to 19). A confession to the police cannot be proved (BSA s.23(1)).', 'Discovery: an accused in police custody says where he hid the seal, and it is found. So much of the statement as relates distinctly to the fact discovered may be proved (proviso to BSA s.23).'] },
        lines: ['Three situations make an FIR substantive. A dying declaration, when the informant dies. An admission, when the accused himself lodged it and admitted a fact. And a discovery statement, when the information from an accused in custody leads to a fact being found.'] },
      { board: { head: 'Delay, reluctance and false FIRs', lines: ['Delay: explained satisfactorily, no effect on the evidence; unexplained, the evidence loses weight (Thulia Kali v. State of Tamil Nadu, 1972; Ramdas v. State of Maharashtra, 2006).', 'Sexual offences: State of Punjab v. Gurmit Singh (1996): delay is common for reasons of family honour and is not by itself fatal. The class said no explanation is needed; courts look at it with sensitivity.', 'Lalita Kumari v. Govt. of U.P. (2014): registration of an FIR is mandatory when the information discloses a cognizable offence.', 'A false FIR can be quashed by the High Court under its inherent power (s.528, old 482).'] },
        lines: ['Delay in lodging an FIR matters at the trial. If it is explained well, it does no harm. If not, the evidence loses weight. In sexual offences, the Supreme Court in Gurmit Singh said delay is common and not by itself fatal.', 'Police often hesitate to register FIRs, sometimes to keep their crime figures low. Lalita Kumari settled it: if the information discloses a cognizable offence, registration is mandatory. And a false FIR can be quashed by the High Court under section 528.'] },
    ],
    check: [
      { q: 'Ravi gave the FIR and died ten days later of his injuries. What is his FIR now?', options: ['Substantive evidence as a dying declaration', 'Of no use at all', 'Only a police statement under s.181'], a: 0, why: 'A statement about the cause of death by a person who has died is relevant under BSA s.26 (old IEA 32(1)).' },
      { q: 'The informant says at trial exactly what his FIR says. How is the FIR used?', options: ['To corroborate him', 'As a dying declaration', 'It cannot be used'], a: 0, why: 'A former statement can corroborate later testimony: BSA s.160 (old IEA 157).' },
    ],
  },
};

export const QUIZ = {
  uses: [
    { q: 'Mr Deshmukh\'s FIR says Kaagaz handed over the FDs himself. At trial he says a stranger did. How does the defence use the FIR?', options: ['To contradict him', 'As a dying declaration', 'As a confession'], a: 0, why: 'A previous statement in writing can be used to contradict its maker: BSA s.148 (old IEA 145).' },
    { q: 'Pakya, in custody, tells the IO the forged seal is in the godown. The seal is found there. What can be proved?', options: ['So much of his information as relates distinctly to the seal found', 'His whole statement, including his confession', 'Nothing he said to the police'], a: 0, why: 'Proviso to BSA s.23 (old IEA 27): "so much of such information, whether it amounts to a confession or not, as relates distinctly to the fact discovered, may be proved".' },
    { q: 'Before he was suspected, Pakya himself lodged an FIR saying "I was on the stairs when Ravi fell". Later he is accused. That FIR is…', options: ['An admission that he was present, usable against him', 'A confession that can be proved', 'Of no use'], a: 0, why: 'The class: an FIR by the accused can be used as an admission. A confession to the police, however, cannot be proved (BSA s.23(1)).' },
    { q: 'Mr Deshmukh lodged his FIR nine days late, and explained that the bank\'s audit only then found the forgery. Effect?', options: ['No harm to his evidence, as the delay is satisfactorily explained', 'His evidence is thrown out', 'The FIR becomes void'], a: 0, why: 'The class and Ramdas v. State of Maharashtra (2006): delay is not fatal if satisfactorily explained. Unexplained delay reduces the weight of the evidence.' },
  ],
};

export const ARGUE = {
  trial: [
    { who: 'def', tag: 'meaning', right: false, say: 'An FIR is only a report to the police. It can never prove what is said in it. Ravi Sawant\'s FIR must be ignored.',
      options: ['Ravi has died; his statement about the cause of his death is a dying declaration under BSA s.26, and substantive evidence', 'FIRs are always substantive evidence', 'Only the IO can prove an FIR'], a: 0,
      why: 'Usually an FIR is not substantive evidence, but when its maker dies and it states the cause of death, it is relevant as a dying declaration (BSA s.26, old IEA 32(1)).' },
    { who: 'def', tag: 'meaning', right: false, say: 'Mr Deshmukh lodged his FIR nine days late. A late FIR is fatal. His whole evidence must be thrown out.',
      options: ['Delay is not fatal if it is satisfactorily explained; only unexplained delay reduces the weight of the evidence', 'Any delay voids the FIR', 'Delay matters only in sexual offences'], a: 0,
      why: 'Ramdas v. State of Maharashtra (2006): a mere delay is not necessarily fatal if satisfactorily explained. Here the bank\'s audit explains it.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The FIR was written down by the police, not by the witness. So it cannot be used to show that he changed his story.',
      options: ['An FIR, reduced to writing and signed by the informant, can be used to contradict him under BSA s.148 or corroborate him under s.160', 'Police-written documents are never usable', 'Only the judge can contradict a witness'], a: 0,
      why: 'The FIR is the informant\'s own statement, read over and signed (s.173(1)). It can be used to contradict or corroborate its maker.' },
    { who: 'pp', tag: 'correct', right: true, say: 'Pakya, in custody, told the officer the forged seal was in the godown, and it was found there. That part of his statement may be proved.',
      options: ['Proviso to BSA s.23: so much of the information as relates distinctly to the fact discovered may be proved', 'BSA s.23(1): nothing he said can be proved', 'BNSS s.181: police statements are never usable'], a: 0,
      why: 'Discovery is the exception: "so much of such information, whether it amounts to a confession or not, as relates distinctly to the fact discovered, may be proved".' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Pakya also confessed everything to the inspector at the station. The whole confession should be read in evidence.',
      verdictWhy: 'Even the prosecution cannot use a confession made to the police.',
      options: ['BSA s.23(1): no confession made to a police officer shall be proved as against a person accused of any offence', 'Confessions to the police are the best evidence', 'Only with the accused\'s consent'], a: 0,
      why: 'BSA s.23(1) (old IEA 25). Only a confession recorded by a Magistrate (s.183 BNSS) or the discovery part can help.' },
  ],
  hc: [
    { who: 'def', tag: 'meaning', right: false, say: 'My client\'s FIR against the officer must run its course. No court can stop an FIR before trial.',
      options: ['Section 528: the High Court may make orders to prevent abuse of the process of any Court or otherwise to secure the ends of justice, including quashing a false FIR', 'Only the Magistrate can quash an FIR', 'An FIR can be quashed only after trial'], a: 0,
      why: 'The class: a false FIR can be quashed by the High Court using its inherent power under s.528 (old 482), to prevent abuse of process.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The SHO first held back the complaint for a week to check whether it was true. That was his duty.',
      options: ['Lalita Kumari (2014): if the information discloses a cognizable offence, registration is mandatory; an inquiry cannot be used to test whether the information is true', 'An SHO may always verify truth before registering', 'Only the SP may register'], a: 0,
      why: 'Lalita Kumari v. Govt. of U.P., (2014) 2 SCC 1. The BNSS now allows a preliminary enquiry only within s.173(3): three to under seven years, with DSP permission, within fourteen days.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The High Court should use its inherent power sparingly, and only where the express provisions of the Sanhita do not meet the case.',
      options: ['The class on s.528: express provisions come first; inherent power is used sparingly, with a judicial mind, to give effect to orders, prevent abuse of process, or secure the ends of justice', 'Inherent power should be used in every case', 'The High Court has no inherent power under the BNSS'], a: 0,
      why: 'Level 1 lesson: s.528 is a saving clause, used sparingly, not routinely.' },
  ],
};

export const WBW = {
  s181: {
    no: 's.181(1) BNSS, proviso', head: 'Statements to police and use thereof.',
    chunks: ['Provided that', 'when any witness', 'is called for the prosecution', 'in such inquiry or trial', 'whose statement has been', 'reduced into writing as aforesaid,', 'any part of his statement,', 'if duly proved,', 'may be used by the accused,', 'and with the permission of the Court,', 'by the prosecution,', 'to contradict such witness', 'in the manner provided', 'by section 148', 'of the Bharatiya Sakshya Adhiniyam, 2023;'],
    decoys: [
      { t: 'by section 145 of the Indian Evidence Act;', why: 'A fake. That is the old s.162 CrPC reference.' },
      { t: 'to corroborate such witness', why: 'A fake. Police statements may be used only to contradict.' },
      { t: 'and without the permission of the Court,', why: 'A fake. The prosecution needs the Court\'s permission.' },
    ],
  },
};

export const GATES = [
  { q: 'Contradicting a witness with his FIR: BSA section?', lanes: ['s.148', 's.160', 's.26'], a: 0 },
  { q: 'Dying declaration: old Evidence Act section?', lanes: ['s.32(1)', 's.27', 's.145'], a: 0 },
  { q: 'Discovery from an accused in custody is now in…', lanes: ['BSA s.23 proviso', 'BNSS s.181'], a: 0 },
  { q: 'FIR registration is mandatory for a cognizable offence:', lanes: ['Lalita Kumari', 'Sakiri Vasu', 'Gurmit Singh'], a: 0 },
  { q: 'Unexplained delay in an FIR…', lanes: ['Lowers weight', 'Voids FIR'], a: 0 },
  { q: 'Quashing a false FIR: the High Court uses…', lanes: ['s.528', 's.175(3)', 's.211'], a: 0 },
];

export const DEADLINE = {
  start: 'Arrested at the toll plaza',
  intro: ['dlIntro1', 'dlIntro2'], win: ['dlWin'], lose: ['dlLose1', 'dlLose2', 'dlLose3'],
  gates: [
    { q: 'Section 58 BNSS was which section of the old CrPC?', lanes: ['s.41', 's.57', 's.167'], a: 1 },
    { q: 'Whose order can keep him in custody beyond twenty-four hours?', lanes: ['The IO', 'The DSP', 'Magistrate, s.187'], a: 2 },
    { q: 'The twenty-four hours exclude the time for...', lanes: ['The journey', 'Paperwork', 'Medical check'], a: 0 },
    { q: 'The nearest Magistrate has no jurisdiction. Produce him there?', lanes: ['Yes', 'No', 'Only on Sundays'], a: 0 },
  ],
};

export const BEATS = [
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'value' },
  { t: 'quiz', key: 'uses', place: 'sessions', cam: 'wide', obj: 'Decide how each FIR can be used', kicker: 'Uses of the FIR', part: 'quiz' },
  { t: 'argue', key: 'trial', place: 'sessions', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'sessions', intro: ['amicusIntro'] },
  { t: 'raidReview', place: 'sessions', from: 'ep5' },
  { t: 'walk', at: [0, -6, Math.PI], obj: 'Walk to the High Court', line: 'goHC', ring: [0, -24.5, 'High Court', 0xffb347] },
  { t: 'wbw', key: 's181', place: 'sessions', cam: 'bench', part: 'bareact2', before: ['torn181'], after: ['read181'] },
  { t: 'argue', key: 'hc', place: 'hcHall', intro: ['hcIntro'], part: 'argue2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
  { t: 'film', key: 'f2' },
  { t: 'deadline' },
];

export const DIARY = [
  ['FIR is not usually substantive evidence', 'Its ordinary use is procedural: to corroborate its maker (BSA s.160, old IEA 157) or contradict him (BSA s.148, old IEA 145).'],
  ['When it is substantive', 'Dying declaration (BSA s.26, old IEA 32(1)); admission by an accused who lodged it (BSA ss.15 to 19); discovery statement of an accused in police custody (proviso to BSA s.23, old IEA 27). A confession to the police cannot be proved (BSA s.23(1)).'],
  ['Statements to police (s.181, old 162)', 'Not signed; not usable for any purpose except to contradict a prosecution witness, by the accused, or by the prosecution with the Court\'s permission, under BSA s.148.'],
  ['Delay in the FIR', 'At the trial the witness is asked to explain the delay. Satisfactory explanation: no effect. No proper explanation: the evidence loses weight (Thulia Kali, 1972; Ramdas v. State of Maharashtra, 2006).'],
  ['Sexual offences: State of Punjab v. Gurmit Singh (1996)', 'Delay in reporting is common because of family honour and social stigma, and is not by itself fatal. The class put it as "no explanation needed"; courts look at it with sensitivity.'],
  ['Why police hesitate', 'Duty to investigate at once, and station crime figures. Lalita Kumari v. Govt. of U.P., (2014) 2 SCC 1: registration is mandatory when the information discloses a cognizable offence.'],
  ['False FIR', 'Can be quashed by the High Court under its inherent power (s.528, old 482).'],
];
