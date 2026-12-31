// Episode 2 — "The Ladder of Courts" — built from Class 2 of the BNSS series (classes of criminal courts,
// competence to punish, imprisonment in default of fine, which court tries what).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · kaagaz · munna (Munna Stamp, Kaagaz's stamp-maker) · mag (the Magistrate) · pp (Public Prosecutor) · def (defence) · vidhi (robot tutor)

export const EP = {
  id: 'ep2', num: 2, title: 'The Ladder of Courts',
  cls: 'Class 2: classes of criminal courts, competence to punish, imprisonment in default of fine, which court tries what',
  sections: 's.6 · s.21 and the First Schedule · s.22 (28) · s.23 (29) · s.24 (30)',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.24(1)(b) BNSS', class: 'Class break: the ladder of courts', quiz: 'Which court tries it?', argue: 'Arguments on sentence (ss.23, 24)', bareact: 's.23(2) rebuilt word by word', chase: 'Sea link chase: Munna Stamp' };

export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Three years and a fine', place: 'city',
    shots: [
      { cam: 'station', act: 'kaagazAtStation', lines: [
        { who: 'meera', text: 'Kaagaz is in custody and the charge-sheet is filed. Cheating, forgery for cheating, and forgery of valuable security.' },
        { who: 'kaagaz', text: 'And who tries me? A Magistrate of the first class. The most he can give is three years and a ten thousand rupee fine. I can do that standing on one leg.' }] },
      { cam: 'station', board: {
          head: 'Section 6 BNSS: classes of Criminal Courts',
          list: ['Besides the <b>High Courts</b> and the Courts constituted under any other law:', '(i) Courts of Session', '(ii) Judicial Magistrates of the first class', '(iii) Judicial Magistrates of the second class', '(iv) Executive Magistrates'],
          foot: 'Gone from the list: Metropolitan Magistrates. The Chief Judicial Magistrate is a post: the senior-most Magistrate of the first class.' },
        lines: [
          { who: 'meera', text: 'He is counting on old numbers. Section 6 of the BNSS sets out the ladder: Courts of Session, Judicial Magistrates of the first class, of the second class, and Executive Magistrates. The High Courts stand above them all.' },
          { who: 'meera', text: 'Every court on that ladder has three competencies. To take cognizance, to try, and to punish. Today we test the third one.' }] },
      { cam: 'kaagazClose', act: 'kaagazLaugh', lines: [
        { who: 'kaagaz', text: 'And while you climb your ladder, my friend Munna Stamp is already on the sea link with the next batch of stamps.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The right rung', place: 'magCourt',
    shots: [
      { cam: 'bench', act: 'dockCuffed', board: {
          head: 'Kaagaz: sentence by the Magistrate of the first class',
          rows: [
            ['BNS 318(4)', 'IPC 420', 'Imprisonment 3 years and fine of 50,000 rupees (the most s.23(2) allows)'],
            ['BNS 336(3)', 'IPC 468', 'Imprisonment 3 years and fine'],
            ['In default of fine', 's.24 (30)', 'Up to one-fourth of 3 years: 9 months, in addition to the 3 years (s.24(2))'],
          ],
          foot: 'For forgery of a valuable security (BNS 338, life) the Magistrate may think 3 years is too little. That is the next level: submission and committal.' },
        lines: [
          { who: 'mag', text: 'Three years, and a fine of fifty thousand rupees. In default of payment, nine months more. That is within section 23 and section 24 of the Sanhita.' },
          { who: 'meera', text: 'Well done, Inspector. But the forgery of valuable security carries life. Three years may not be enough for it. Hold that thought for the next level.' }] },
    ],
  },
};

export const L = {
  dlIntro1: { who: 'meera', text: 'Last night we arrested Kaagaz on the sea link, without a warrant. The clock started then: twenty-four hours to produce him before a Magistrate.' },
  dlRule: { who: 'meera', text: 'The rules of the drive, Inspector. Section 58, the old 57: produce him before a Magistrate within twenty-four hours, not counting the journey. The nearest Magistrate will do, whether he has jurisdiction over the forgery or not. And to keep him longer, only a Magistrate\'s order under section 187.' },
  dlIntro2: { who: 'kaagaz', text: 'Twenty-four hours, Inspector! One traffic jam and I walk out of your lock-up a free man.' },
  dlWin: { who: 'meera', text: 'Produced before the Magistrate in time. Section 58 is satisfied, and only a Magistrate\'s order under section 187 can keep him in custody now.' },
  dlLose1: { who: 'kaagaz', text: 'Twenty-four hours are up! Open the lock-up, Inspector. Goodbye!' },
  dlLose2: { who: 'vidhi', text: 'Section 58 of the BNSS, old section 57 of the CrPC. A person arrested without a warrant cannot be detained for more than twenty-four hours, not counting the journey to the Magistrate, unless a Magistrate orders it under section 187. Article 22(2) of the Constitution says the same. Miss it, and the detention becomes illegal.' },
  dlLose3: { who: 'meera', text: 'So he had to be released. We arrested him again on a warrant, but the defence will remember this.' },
  amicusIntro: { who: 'mag', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn24: { who: 'kaagaz', text: 'One-fourth of life imprisonment, Inspector? Find it in the Act. Oh, I tore section 24 out of your book.' },
  read24: { who: 'vidhi', text: 'Section 24(1)(b). The term shall not, where imprisonment has been awarded as part of the substantive sentence, exceed one-fourth of the term of imprisonment which the Magistrate is competent to inflict as punishment for the offence otherwise than as imprisonment in default of payment of the fine.' },
  start: { who: 'meera', text: 'Walk with me to the Magistrate\'s court. Kaagaz has picked his rung of the ladder. Let us see if he picked it right.' },
  courtIntro: { who: 'mag', text: 'The accused stands convicted. I will hear the prosecution and the defence on sentence.' },
  chaseGo: { who: 'meera', text: 'Munna Stamp is running for the sea link. Every gate is a question. Answer with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right lane. Keep going.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He is pulling away.' },
  wbwAfter: { who: 'vidhi', text: 'Section 23(2) in full. The Court of a Magistrate of the first class may pass a sentence of imprisonment for a term not exceeding three years, or of fine not exceeding fifty thousand rupees, or of both, or of community service.' },
};

export const CLASSES = {
  ladder: {
    title: 'The ladder of courts and what each may punish',
    steps: [
      { board: { head: 'Section 6: the classes of Criminal Courts', cols: [
          { title: 'CrPC 1973, s.6', lines: ['Courts of Session', 'Judicial Magistrates of the first class and, in any metropolitan area, Metropolitan Magistrates', 'Judicial Magistrates of the second class', 'Executive Magistrates'] },
          { title: 'BNSS 2023, s.6', lines: ['Courts of Session', 'Judicial Magistrates of the first class', 'Judicial Magistrates of the second class', 'Executive Magistrates'] }] },
        lines: ['Hello, Inspector. I am Vidhi. Let us pause the chase and climb the ladder of courts.', 'Look at the two columns. The BNSS drops Metropolitan Magistrates from section 6. Assistant Sessions Judges are gone too. The High Court sits above the whole list.'] },
      { board: { head: 'Competence to punish: ss.22 and 23 (old 28 and 29)', cols: [
          { title: 'CrPC', lines: ['CJM: anything except death, life, or more than 7 years', 'First class: 3 years, fine up to 10,000 rupees, or both', 'Second class: 1 year, fine up to 5,000 rupees, or both'] },
          { title: 'BNSS', lines: ['CJM: the same limits', 'First class: 3 years, fine up to 50,000 rupees, or both, or community service', 'Second class: 1 year, fine up to 10,000 rupees, or both, or community service'] }] },
        lines: ['Under section 22, the High Court may pass any sentence authorised by law. A Sessions Judge or Additional Sessions Judge may too, but a death sentence needs confirmation by the High Court.', 'Under section 23, the fines went up five times for the first class, and twice for the second class. And community service is new. It is work that benefits the community, and the convict is not paid for it.'] },
      { book: '23', say: 'Now open the book at section 23. Read the two columns side by side and spot every word that changed.', ask: 'Open the book at section 23 BNSS and compare it with section 29 CrPC.' },
      { board: { head: 'Section 24 (old 30): imprisonment in default of fine', lines: ['Not in excess of the Magistrate\'s powers under s.23.', 'Where imprisonment is part of the substantive sentence: not more than one-fourth of the term the Magistrate is competent to inflict for the offence.', 's.24(2): may be in addition to the maximum substantive sentence the Magistrate can award.'], foot: 'Example: 3 years + 9 months in default is within a first class Magistrate\'s power.' },
        lines: ['Section 24 deals with prison in default of fine. The cap is one-fourth of the term of imprisonment which the Magistrate is competent to inflict for the offence. Not one-fourth of the maximum in the Penal law. Your teacher said "of the maximum punishment". The bare Act says what the Magistrate is competent to inflict.', 'And sub-section 2 lets that default term sit on top of the full three years. So three years and nine months is not beyond his power.'] },
    ],
    check: [
      { q: 'A Magistrate of the first class convicts under BNS 318(4). What is the most he can fine?', options: ['Fifty thousand rupees', 'Ten thousand rupees', 'There is no limit'], a: 0, why: 's.23(2) BNSS: "fine not exceeding fifty thousand rupees". Ten thousand was the old s.29 CrPC limit.' },
      { q: 'Under s.24(1)(b), one-fourth of what?', options: ['Of the term of imprisonment which the Magistrate is competent to inflict as punishment for the offence', 'Of the maximum punishment the BNS provides for the offence', 'Of the substantive sentence actually passed'], a: 0, why: 'The bare words: "one-fourth of the term of imprisonment which the Magistrate is competent to inflict as punishment for the offence otherwise than as imprisonment in default of payment of the fine".' },
    ],
  },
};

export const QUIZ = {
  schedule: [
    { q: 'BNS 318(4), cheating. Which court tries it, by column 6 of the First Schedule?', options: ['Magistrate of the first class', 'Court of Session', 'Any Magistrate'], a: 0, why: 'The First Schedule shows BNS 318(4) as triable by a Magistrate of the first class. Section 21 tells you to read that column.' },
    { q: 'An offence under another law is punishable with five years. Part II of the First Schedule sends it to…', options: ['A Magistrate of the first class', 'The Court of Session', 'Any Magistrate'], a: 0, why: 'Part II: "If punishable with imprisonment for three years and upwards but not more than seven years": Magistrate of the first class. Your teacher said "more than three". The bare Act says "three years and upwards".' },
    { q: 'An offence under BNS s.64 (rape). How does the proviso to s.21 say it is tried?', options: ['As far as practicable, by a Court presided over by a woman', 'Only by a woman judge, always', 'By the High Court'], a: 0, why: 'The proviso to s.21 says "shall be tried as far as practicable by a Court presided over by a woman". The words "as far as practicable" matter.' },
    { q: 'A Sessions Judge passes a sentence of death. What must happen before it can be carried out?', options: ['Confirmation by the High Court', 'Approval of the Chief Judicial Magistrate', 'Nothing more'], a: 0, why: 's.22(2) BNSS: any sentence of death passed by a Sessions Judge or an Additional Sessions Judge shall be subject to confirmation by the High Court.' },
  ],
};

export const ARGUE = {
  sentence: [
    { who: 'def', tag: 'old', right: false, say: 'My Lord, section 29 of the Code caps the fine a first class Magistrate can impose at ten thousand rupees. Nothing more can be imposed on my client.',
      verdictWhy: 'The defence is quoting the old CrPC. This trial runs under the BNSS.',
      options: ['Section 23(2) BNSS: fine not exceeding fifty thousand rupees, and the BNSS governs this case', 'Section 24 BNSS: the fine can be one lakh rupees', 'There is no cap on fines at all'], a: 0,
      why: 'Under s.23(2) BNSS a Magistrate of the first class may impose "fine not exceeding fifty thousand rupees". The ten thousand rupee limit was in s.29(2) of the old Code.' },
    { who: 'def', tag: 'meaning', right: false, say: 'My client already faces three years, the maximum a Magistrate can give. Any imprisonment in default of fine would take him past three years, which is beyond the Court\'s power.',
      options: ['Section 24(2): default imprisonment may be in addition to a substantive sentence for the maximum term awardable under s.23', 'Section 6: the Magistrate is a court of first class', 'Section 22: the High Court can give any sentence'], a: 0,
      why: 's.24(2) BNSS: "The imprisonment awarded under this section may be in addition to a substantive sentence of imprisonment for the maximum term awardable by the Magistrate under section 23." So three years plus nine months is within power.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Forgery of a valuable security carries imprisonment for life. One-fourth of life is a very long term, and the default imprisonment should be fixed on that basis.',
      verdictWhy: 'Even the prosecution can stretch a section. The officer must keep the case within the law.',
      options: ['Section 24(1)(b): one-fourth of the term the Magistrate is competent to inflict for the offence, so at most nine months here', 'One-fourth of the maximum in the BNS is the correct cap', 'There is no cap when the offence carries life'], a: 0,
      why: 'The cap in s.24(1)(b) is "one-fourth of the term of imprisonment which the Magistrate is competent to inflict as punishment for the offence". A first class Magistrate can inflict three years, so the cap is nine months.' },
    { who: 'def', tag: 'old', right: false, say: 'This matter should have gone to an Assistant Sessions Judge, as the Code provides for such courts.',
      options: ['Section 6 BNSS lists Courts of Session, first and second class Judicial Magistrates and Executive Magistrates. Assistant Sessions Judges are no longer provided for', 'An Assistant Sessions Judge must try every forgery case', 'Section 21 sends forgery to the High Court'], a: 0,
      why: 'Assistant Sessions Judges and Metropolitan Magistrates were in the CrPC. The BNSS keeps the Court of Session with Additional Sessions Judges, and the four classes in s.6.' },
    { who: 'pp', tag: 'correct', right: true, say: 'For a first offender in a minor matter, a Magistrate of the first class may now order community service, and the convict is not paid for that work.',
      options: ['Section 23(2) and its Explanation: community service benefits the community and the convict is not entitled to any remuneration', 'Section 24: community service in default of fine', 'Only the Sessions Court may order community service'], a: 0,
      why: 's.23(2) adds "or of community service", and the Explanation defines it as work "that benefits the community, for which he shall not be entitled to any remuneration".' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Chief Judicial Magistrate is the senior-most Magistrate. He can pass any sentence the law allows, ten years included.',
      options: ['Section 23(1): any sentence except death, imprisonment for life, or a term exceeding seven years', 'Yes, the CJM has the same power as the Sessions Judge', 'The CJM can only fine'], a: 0,
      why: 's.23(1) BNSS: "any sentence authorised by law except a sentence of death or of imprisonment for life or of imprisonment for a term exceeding seven years".' },
  ],
};

export const WBW = {
  s24: {
    no: 's.24(1)(b) BNSS', head: 'Sentence of imprisonment in default of fine.',
    chunks: ['Provided that the term—', '(b) shall not,', 'where imprisonment', 'has been awarded', 'as part of the substantive sentence,', 'exceed one-fourth', 'of the term of imprisonment', 'which the Magistrate', 'is competent to inflict', 'as punishment for the offence', 'otherwise than', 'as imprisonment in default', 'of payment of the fine.'],
    decoys: [
      { t: 'of the maximum punishment provided', why: 'A fake. That is how the class put it. The Act says the term the Magistrate is competent to inflict.' },
      { t: 'exceed one-third', why: 'A fake. The cap is one-fourth.' },
      { t: 'under section 29;', why: 'A fake. That is the old CrPC cross-reference.' },
    ],
  },
  s23: {
    no: 's.23(2) BNSS', head: 'Sentences which Magistrates may pass.',
    chunks: ['The Court', 'of a Magistrate', 'of the first class', 'may pass a sentence', 'of imprisonment', 'for a term', 'not exceeding three years,', 'or of fine', 'not exceeding', 'fifty thousand rupees,', 'or of both,', 'or of community service.'],
    decoys: [
      { t: 'ten thousand rupees,', why: 'A fake. Ten thousand rupees was the old s.29(2) CrPC limit.' },
      { t: 'not exceeding seven years,', why: 'A fake. Seven years is the Chief Judicial Magistrate\'s ceiling under s.23(1).' },
      { t: 'or of whipping.', why: 'A fake. There is no such punishment.' },
      { t: 'of the second class', why: 'A fake. Sub-section (2) is about the Magistrate of the first class.' },
    ],
  },
};

export const GATES = [
  { q: 'Fine a first class Magistrate may impose under s.23(2) BNSS?', lanes: ['10,000 rupees', '50,000 rupees', 'No limit'], a: 1 },
  { q: 'Prison term a second class Magistrate may pass?', lanes: ['1 year', '3 years', '7 years'], a: 0 },
  { q: 'Old CrPC number of s.24 BNSS (default of fine)?', lanes: ['s.29', 's.30', 's.31'], a: 1 },
  { q: 'Default imprisonment cap is one-fourth of…', lanes: ['Magistrate\'s term', 'BNS maximum'], a: 0, sub: ['he can inflict', 'for the offence'] },
  { q: 'A death sentence by a Sessions Judge needs…', lanes: ['HC confirmation', 'CJM approval', 'Nothing'], a: 0 },
  { q: 'Which class is NOT in s.6 BNSS?', lanes: ['Executive Mag.', 'Metropolitan Mag.', 'Court of Session'], a: 1 },
];

export const DEADLINE = {
  start: 'Arrested on the sea link last night',
  intro: ['dlIntro1', 'dlRule', 'dlIntro2'], win: ['dlWin'], lose: ['dlLose1', 'dlLose2', 'dlLose3'],
  gates: [
    { q: 'He was arrested without a warrant. Before whom must he be produced?', lanes: ['A Magistrate', 'Sessions Judge', 'Police Commissioner'], a: 0 },
    { q: 'The twenty-four hours do not count...', lanes: ['Sundays', 'The journey', 'Night hours'], a: 1 },
    { q: 'The nearest Magistrate has no jurisdiction over the forgery. Can you still produce him there?', lanes: ['No', 'Only with SP\'s leave', 'Yes'], a: 2 },
    { q: 'To hold him beyond twenty-four hours, you need...', lanes: ['Magistrate, s.187', 'SP\'s order', 'His consent'], a: 0 },
  ],
};

export const BEATS = [
  { t: 'deadline' },
  { t: 'film', key: 'f1' },
  { t: 'walk', at: [7.2, 20, Math.PI], obj: "Walk to the Magistrate's court", line: 'start', ring: [-7.6, -2, "Magistrate's court", 0xffb347] },
  { t: 'class', key: 'ladder' },
  { t: 'quiz', key: 'schedule', place: 'magCourt', cam: 'wide', obj: 'Read the First Schedule: which court tries it?', kicker: 'The First Schedule', part: 'quiz' },
  { t: 'argue', key: 'sentence', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's24', place: 'magCourt', cam: 'bench', part: 'bareact2', before: ['torn24'], after: ['read24'] },
  { t: 'wbw', key: 's23', place: 'magCourt', cam: 'bench', part: 'bareact', after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Classes of Criminal Courts (s.6 BNSS, old s.6)', 'Besides the High Courts and courts under other laws: Courts of Session; Judicial Magistrates of the first class; Judicial Magistrates of the second class; Executive Magistrates. Metropolitan Magistrates and Assistant Sessions Judges are gone. The CJM is the senior-most Magistrate of the first class, a post.'],
  ['Three competencies', 'To take cognizance, to try, and to punish. Each court has its own limits.'],
  ['High Court and Sessions (s.22, old s.28)', 'The High Court may pass any sentence authorised by law. A Sessions Judge or Additional Sessions Judge may pass any sentence authorised by law, but a death sentence is subject to confirmation by the High Court.'],
  ['Magistrates (s.23, old s.29)', 'CJM: any sentence except death, life, or a term exceeding seven years. First class: up to 3 years, or fine up to 50,000 rupees (CrPC: 10,000), or both, or community service. Second class: up to 1 year, or fine up to 10,000 rupees (CrPC: 5,000), or both, or community service.'],
  ['Community service (Explanation to s.23)', 'Work the Court may order a convict to perform as a form of punishment that benefits the community, for which he shall not be entitled to any remuneration. A reformative idea.'],
  ['Imprisonment in default of fine (s.24, old s.30)', 'Not in excess of the Magistrate\'s powers under s.23; where imprisonment is part of the substantive sentence, not more than one-fourth of the term the Magistrate is competent to inflict for the offence. It may be in addition to the maximum substantive term (s.24(2)). Example: 3 years + 9 months. Homework from class: BNS s.8.'],
  ['Which court tries it (s.21 and the First Schedule)', 'Read column 6 of the First Schedule. For other laws (Part II): death, life or more than 7 years, Court of Session; 3 years and upwards but not more than 7, Magistrate of the first class; less than 3 years or fine only, any Magistrate. Offences under BNS ss.64 to 71 are tried as far as practicable by a Court presided over by a woman.'],
  ['Where the class differs from the bare Act', 'The class said "one-fourth of the maximum punishment"; s.24 says of the term the Magistrate is competent to inflict. The class said Part II covers "more than 3 years"; the Schedule says "three years and upwards". The class said a woman judge must try; s.21 says "as far as practicable".'],
];
