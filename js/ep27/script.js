// Episode 27 — "The Reference" — built from Class 27 of the BNSS series (reference to the High Court,
// ss.436 and 437). The class is short, so this level is also the season's big revision round.
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · sj · judge · pp · def · vidhi · kaagaz · munna

export const EP = {
  id: 'ep27', num: 27, title: 'The Reference',
  cls: 'Class 27: ss.436 and 437, reference to the High Court, and a revision of the season',
  sections: 's.436 (395) · s.437 (396)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory: the season so far', quiz: 'Stating a case', class: 'Class break: reference', argue: 'Arguments on the reference', amicus: 'The amicus curiae', bareact: 's.436(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Thane', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'Madam, the new provision of the State Act under which Munna is charged is invalid. It goes beyond what the legislature can make.' },
        { who: 'mag', text: 'I am inclined to agree. And neither the High Court nor the Supreme Court has said so yet. Then I cannot decide it myself. I must state a case and refer it to the High Court.' },
        { who: 'munna', text: 'Even my case goes to the High Court! I am famous!' }] },
      { cam: 'bench', board: {
          head: 'Reference: s.436 (old 395)',
          list: ['Any Court: a case involves the validity of an Act, Ordinance or Regulation, or a provision of one, needed to decide the case.', 'The Court thinks it invalid or inoperative, but the High Court or the Supreme Court has not declared it so.', 'Then the Court shall state a case, with its opinion and reasons, and refer it to the High Court.', 'A Court of Session may refer any question of law arising in a case (CrPC: also a Metropolitan Magistrate).'],
          foot: 's.437 (old 396): the High Court decides and sends its order; the lower Court disposes of the case in conformity.' },
        lines: [
          { who: 'meera', text: 'A Magistrate cannot strike down a law. He asks the High Court. Simple, and important.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Before the finale', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Madam, the High Court answered the reference: the provision is valid. Munna\'s trial goes on.' },
        { who: 'meera', text: 'Good. And Kaagaz has filed a revision against everything that is left. The last fight.' },
        { who: 'sho', text: 'And madam, Munna\'s cousin was seen near the Thane court record room with a can of petrol!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'judge', text: 'The Thane Magistrate has stated a case. I will hear counsel on the reference.' },
  amicusIntro: { who: 'judge', text: 'Mr. Rao, assist the Court on reference.' },
  drillIntro: { who: 'vidhi', text: 'Drill! The whole season! Old numbers, new numbers, fast!' },
  wbwBefore: { who: 'kaagaz', text: 'A Magistrate can declare any law invalid! He just has to say it!' },
  wbwAfter: { who: 'vidhi', text: 'Section 436(1). The Court shall state a case setting out its opinion and the reasons therefor, and refer the same for the decision of the High Court.' },
  chaseGo: { who: 'meera', text: 'Stop him before he reaches the record room! Answer each gate!' },
  chaseGood: { who: 'meera', text: 'Right! Keep going!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s at the door!' },
};

export const RECALL = {
  open: [
    { from: 'ep8', keys: ['176-1'], lines: [{ who: 'sho', text: 'Remember the empty warehouse? Our first report to the Magistrate.' }],
      q: 'Under s.176(1), to whom does the officer in charge send a report of a cognizable offence?', options: ['The Magistrate empowered to take cognizance on a police report', 'The bank', 'The Sessions Judge'], a: 0,
      why: 'Taught in Level 8.' },
    { from: 'ep11', keys: ['187-2'], lines: [{ who: 'gopal', text: 'Sixty days, Inspector. You remember.' }],
      q: 'For an offence punishable with up to seven years, default bail arises after…', options: ['Sixty days without a report', 'Ninety days', 'Fifteen days'], a: 0,
      why: 'Taught in Level 11.' },
    { from: 'ep17', keys: ['35-7'], lines: [{ who: 'bhosale', text: 'They could not arrest me without a big officer\'s permission.' }],
      q: 'Who must permit the arrest of a person above sixty for an offence under three years?', options: ['An officer not below DSP', 'The SHO', 'A Magistrate'], a: 0,
      why: 'Taught in Level 17.' },
    { from: 'ep26', keys: ['413'], lines: [{ who: 'sunita', text: 'They let me appeal for my husband.' }],
      q: 'Which section gave Sunita, the victim, a right to appeal?', options: ['Proviso to s.413', 's.418', 's.435'], a: 0,
      why: 'Taught in Level 26.' },
  ],
};

export const CLASSES = {
  ref: {
    title: 'Sections 436 and 437: reference to the High Court',
    steps: [
      { board: { head: 'When a trial court must ask: s.436(1) (old 395(1))', lines: ['A pending case involves the validity of an Act, Ordinance or Regulation, or a provision of one.', 'Deciding it is necessary to dispose of the case.', 'The Court thinks it invalid or inoperative, but the High Court or the Supreme Court has not so declared.', 'Then it shall state a case with its opinion and reasons, and refer it to the High Court.'] },
        lines: ['Hello, Inspector! A trial court cannot declare a law invalid. If it thinks a law is invalid, and no higher court has said so, it must state a case and refer it to the High Court.'] },
      { book: '436-2', say: 'Open the book at section 436(2). Find who lost the power to refer.', ask: 'Open the book at s.436 BNSS and compare it with s.395 CrPC.' },
      { board: { head: 'After the reference: s.437 (old 396)', lines: ['s.436(2): a Court of Session may also refer any question of law arising in a case.', 's.436(3): pending the decision, the Court may commit the accused to jail or release him on bail.', 's.437: the High Court passes its order and sends a copy; the lower Court disposes of the case in conformity with it.', 'The High Court may direct who bears the costs.'] },
        lines: ['Once the High Court answers, the lower court must decide the case in line with that answer. And meanwhile, the accused may be in jail or on bail.'] },
    ],
    check: [
      { q: 'The Thane Magistrate thinks a provision of a State Act is invalid. What must he do?', options: ['State a case and refer it to the High Court: s.436(1)', 'Strike it down himself', 'Ignore it'], a: 0, why: 's.436(1) BNSS.' },
      { q: 'After the High Court answers the reference, what does the trial court do?', options: ['Dispose of the case in conformity with the High Court\'s order: s.437', 'Ignore the answer', 'Send it to the Supreme Court'], a: 0, why: 'Old s.396.' },
    ],
  },
};

export const QUIZ = {
  state: [
    { q: 'Can a Magistrate refer a pure question of law, not about the validity of any Act, under s.436?', options: ['No. Only a Court of Session may refer any question of law under s.436(2)', 'Yes, always', 'Only with the PP\'s consent'], a: 0, why: 'Sub-section (2).' },
    { q: 'The CrPC also let one more kind of Magistrate refer questions of law. Which?', options: ['A Metropolitan Magistrate', 'An Executive Magistrate', 'A Special Magistrate'], a: 0, why: 'Old s.395(2). The BNSS has no Metropolitan Magistrates.' },
    { q: 'While the reference is pending, what may the Court do with Munna?', options: ['Commit him to jail or release him on bail', 'Must release him', 'Must close the case'], a: 0, why: 's.436(3) BNSS.' },
    { q: 'Has the Supreme Court already declared the provision invalid? Must the Magistrate still refer?', options: ['No. Reference is needed only where neither the High Court nor the Supreme Court has so declared', 'Yes', 'Only to the Supreme Court'], a: 0, why: 's.436(1).' },
  ],
};

export const ARGUE = {
  ref: [
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate should simply declare the provision invalid and acquit my client.',
      verdictWhy: 'A trial court refers; it does not strike down.',
      options: ['s.436(1): state a case and refer it to the High Court', 'Declare it invalid', 'Acquit at once'], a: 0,
      why: 'The trial court gives its opinion and reasons, and the High Court decides.' },
    { who: 'def', tag: 'old', right: false, say: 'A Metropolitan Magistrate in Mumbai can refer this question of law.',
      options: ['s.436(2) BNSS: only a Court of Session may refer questions of law', 'Metropolitan Magistrates can', 'Any Magistrate can'], a: 0,
      why: 'The BNSS has no Metropolitan Magistrates.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The trial court may disregard the High Court\'s answer if it disagrees.',
      options: ['s.437: dispose of the case in conformity with the High Court\'s order', 'May disregard', 'Must send it to the Supreme Court'], a: 0,
      why: 'Old s.396.' },
    { who: 'def', tag: 'meaning', right: false, say: 'While the reference is pending, my client must be released.',
      options: ['s.436(3): the Court may commit him to jail or release him on bail', 'Must be released', 'Must be convicted'], a: 0,
      why: 'Old s.395(3).' },
    { who: 'pp', tag: 'correct', right: true, say: 'The Sessions Judge may refer to the High Court a question of law that arose in Kaagaz\'s case.',
      verdictWhy: 'Right. Section 436(2).',
      options: ['s.436(2)', 's.437', 's.438'], a: 0,
      why: 'Old s.395(2).' },
  ],
};

export const WBW = {
  s4361: {
    no: 's.436(1) BNSS', head: 'Reference to High Court.',
    chunks: ['Where any Court is satisfied', 'that a case pending before it involves a question', 'as to the validity of any Act, Ordinance or Regulation', 'or of any provision contained in an Act, Ordinance or Regulation,', 'the determination of which is necessary for the disposal of the case,', 'and is of opinion that such Act, Ordinance, Regulation or provision', 'is invalid or inoperative,', 'but has not been so declared by the High Court', 'to which that Court is subordinate or by the Supreme Court,', 'the Court shall state a case', 'setting out its opinion and the reasons therefor,', 'and refer the same for the decision of the High Court.'],
    decoys: [
      { t: 'the Court shall declare it void', why: 'A fake. It states a case and refers it.' },
      { t: 'and refer the same for the decision of the Supreme Court.', why: 'A fake. To the High Court.' },
      { t: 'is valid and operative,', why: 'A fake. The trial court thinks it invalid or inoperative.' },
    ],
  },
};

export const GATES = [
  { q: 'Reference: old 395 is new…', lanes: ['436', '395', '438'], a: 0 },
  { q: 'Trial court thinks an Act invalid: it must…', lanes: ['Refer to HC', 'Strike it down'], a: 0 },
  { q: 'Question of law referred by…', lanes: ['Sessions Court', 'Any Magistrate'], a: 0 },
  { q: 'Lower court after reference: decides in…', lanes: ['Conformity', 'Its own way'], a: 0 },
  { q: 'Inquest report within (Level 13)…', lanes: ['24 hours', '7 days'], a: 0 },
  { q: 'Summary theft limit (Level 24)…', lanes: ['₹20,000', '₹2,000'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: four sections from the whole season' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'ref' },
  { t: 'quiz', key: 'state', place: 'magCourt', cam: 'bench', obj: 'State the case correctly', kicker: 'Stating a case', part: 'quiz' },
  { t: 'argue', key: 'ref', place: 'hcHall', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'hcHall', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's4361', place: 'hcHall', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Reference on validity: s.436(1) (old 395(1))', 'Any Court; validity of an Act, Ordinance or Regulation or a provision, necessary to decide the case; the Court thinks it invalid, not yet so declared by the High Court or Supreme Court: state a case and refer to the High Court.'],
  ['Questions of law: s.436(2) (old 395(2))', 'A Court of Session may refer any question of law (CrPC: also a Metropolitan Magistrate). Meanwhile, jail or bail (s.436(3)).'],
  ['Disposal: s.437 (old 396)', 'The High Court decides and sends its order; the lower Court disposes of the case in conformity; costs as directed.'],
];
