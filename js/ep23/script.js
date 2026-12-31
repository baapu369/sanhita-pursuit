// Episode 23 — "The Warrant Trial" — built from Class 23 of the BNSS series (trial of warrant cases by
// Magistrates, ss.261 to 273).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · cjm · pp · def · vidhi · kaagaz · munna · driver

export const EP = {
  id: 'ep23', num: 23, title: 'The Warrant Trial',
  cls: 'Class 23: ss.261 to 273, trial of warrant cases by Magistrates',
  sections: 's.261 (238) · s.262 (239) · s.263 (240) · s.264 (241) · s.265, 266 (242, 243) · s.267 to 270 (244 to 247) · s.271 to 273 (248 to 250)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Two roads to a warrant trial', class: 'Class break: warrant cases', argue: 'Arguments in the warrant trial', amicus: 'The amicus curiae', bareact: 's.262 rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Munna\'s turn', place: 'cjm',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'Madam, the charge against Munna Stamp is groundless! He only sold rubber stamps. Is that a crime?' },
        { who: 'pp', text: 'He sold the seal of the Pune branch, Madam, carved from a photograph. With the forged letters in the same parcel.' },
        { who: 'cjm', text: 'The discharge application is within sixty days of the copies. I will consider the police report and the documents, and hear both sides.' },
        { who: 'munna', text: 'Examine me by video, Madam! I am camera shy in person!' }] },
      { cam: 'bench', board: {
          head: 'Warrant case on a police report: ss.261 to 266',
          list: ['s.261: the Magistrate checks the copies under s.230 were supplied.', 's.262: discharge application within sixty days of supply of copies (new); groundless charge: discharge with reasons. Examination of the accused may be by audio-video means (new).', 's.263: ground for presuming the offence: charge within sixty days of the first hearing on charge (new).', 's.264: plea of guilty. ss.265, 266: prosecution and defence evidence.'],
          foot: 'The CrPC had the same steps, without the clocks.' },
        lines: [
          { who: 'cjm', text: 'There is ground for presuming the offence. Charge framed. How do you plead?' },
          { who: 'munna', text: 'Not guilty. Artistically guilty, perhaps. Legally, not guilty.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · False accusation', place: 'cjm',
    shots: [
      { cam: 'bench', lines: [
        { who: 'cjm', text: 'The complaint Kaagaz\'s firm filed against the bank\'s cashier was false and without reasonable cause. The cashier is discharged.' },
        { who: 'pp', text: 'We ask that Silverline show cause why it should not pay compensation to the cashier, Madam. Section 273.' },
        { who: 'kaagaz', text: 'Compensation? I have no money! The police froze everything!' },
        { who: 'sho', text: 'Madam! Munna has jumped the dock rail and is running for the side exit!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'cjm', text: 'I will hear the parties on the warrant trials before me.' },
  amicusIntro: { who: 'cjm', text: 'Mr. Rao, assist the Court on warrant trials.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Warrant trials. Old 238 to 250. Add twenty-three!' },
  wbwBefore: { who: 'kaagaz', text: 'Munna can ask for discharge whenever he wants! Ten years from now!' },
  wbwAfter: { who: 'vidhi', text: 'Section 262(1). The accused may prefer an application for discharge within a period of sixty days from the date of supply of copies of documents under section 230.' },
  chaseGo: { who: 'meera', text: 'Munna again! Answer each gate before he reaches the street!' },
  chaseGood: { who: 'meera', text: 'Right! Grab him!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s through the door!' },
};

export const RECALL = {
  open: [
    { from: 'ep22', keys: ['258'], lines: [{ who: 'sho', text: 'Vikas\'s arguments ended on the fifth. When do we get the judgment?' }],
      q: 'Within how long must the Sessions Judge give judgment after arguments?', options: ['Thirty days, extendable to forty-five: s.258(1)', 'Ninety days', 'No limit'], a: 0,
      why: 'Taught in Level 22.' },
    { from: 'ep19', keys: ['230'], lines: [{ who: 'munna', text: 'Nobody gave me the papers! The trial cannot start!' }],
      q: 'Within how long must the Magistrate supply copies of the police report to the accused?', options: ['Without delay, and in no case beyond fourteen days from production or appearance: s.230', 'Before judgment', 'Within ninety days'], a: 0,
      why: 'Taught in Level 19. In a warrant trial, s.261 makes the Magistrate check this first.' },
  ],
};

export const CLASSES = {
  wt: {
    title: 'Sections 261 to 273: warrant cases',
    steps: [
      { board: { head: 'Police report cases: ss.261 to 266 (old 238 to 243)', lines: ['s.261: compliance with s.230 (copies).', 's.262: discharge application within sixty days from supply of copies (new). Examination of the accused physically or by audio-video means (new). Groundless: discharge with reasons.', 's.263: ground for presuming: charge in writing within sixty days of the first hearing on charge (new).', 's.264: plea of guilty. s.265: prosecution evidence (witness by audio-video means allowed). s.266: defence.'] },
        lines: ['Hello, Inspector! A warrant case is one punishable with more than two years. Before a Magistrate, if it came on a police report, the steps are: copies, discharge or charge, plea, evidence, defence.', 'The BNSS adds the same sixty-day clocks you saw in the Sessions trial. Sixty days to ask for discharge after the copies. Sixty days to frame the charge after the first hearing.'] },
      { book: '262', say: 'Open the book at section 262 and compare it with the old 239.', ask: 'Open the book at s.262 BNSS and compare it with s.239 CrPC.' },
      { board: { head: 'Complaint cases, and the end: ss.267 to 273 (old 244 to 250)', cols: [
          { title: 'Complaint warrant cases', lines: ['s.267: hear the prosecution and take evidence before charge', 's.268: no case made out: discharge; may discharge at any earlier stage if groundless', 's.269: case made out: charge; cross-examination of prosecution witnesses after charge', 's.270: defence evidence'] },
          { title: 'Conclusion', lines: ['s.271: acquittal or conviction', 's.272: complainant absent in a compoundable or non-cognizable case: may discharge', 's.273: accusation without reasonable cause: complainant may be ordered to pay compensation, up to the fine the Magistrate can impose; default: simple imprisonment'] }] },
        lines: ['In a complaint warrant case, evidence comes before the charge. And when a complaint was false and without reasonable cause, section 273 lets the Magistrate make the complainant pay the accused.'] },
    ],
    check: [
      { q: 'Munna got the copies on 1 May. By when must he apply for discharge?', options: ['Within sixty days of 1 May', 'Within thirty days', 'Any time before judgment'], a: 0, why: 's.262(1) BNSS.' },
      { q: 'In a complaint warrant case, when is the evidence taken?', options: ['Before the charge, under s.267, and again after charge', 'Only after the charge', 'Never'], a: 0, why: 'Old ss.244 to 246.' },
    ],
  },
};

export const QUIZ = {
  roads: [
    { q: 'Munna\'s case came on a police report. Which sections govern?', options: ['ss.261 to 266 (old 238 to 243)', 'ss.267 to 270', 'ss.248 to 260'], a: 0, why: 'Police report warrant cases.' },
    { q: 'May the Magistrate examine the accused before discharge by video?', options: ['Yes: "physically or through audio-video electronic means", s.262(2)', 'No', 'Only in Sessions'], a: 0, why: 'New in the BNSS.' },
    { q: 'The complaint against the cashier was false. What may the Magistrate order?', options: ['Compensation from the complainant to the accused: s.273', 'A fine on the police', 'Nothing'], a: 0, why: 'Old s.250.' },
    { q: 'If compensation is not paid, what follows?', options: ['Simple imprisonment in default', 'Nothing', 'Rigorous imprisonment for life'], a: 0, why: 's.273 BNSS.' },
  ],
};

export const ARGUE = {
  wt: [
    { who: 'def', tag: 'old', right: false, say: 'Section 239 sets no time for discharge. My client applies today, eight months after getting the copies.',
      options: ['s.262(1) BNSS: within sixty days from the supply of copies under s.230', 'No time limit', 'One year'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'At discharge, the Magistrate must be convinced beyond doubt that the accused is guilty, or else discharge him.',
      verdictWhy: 'Discharge asks whether the charge is groundless, not whether guilt is proved.',
      options: ['s.262(2): discharge only if the charge is groundless', 'Proof beyond doubt at discharge', 'Discharge always'], a: 0,
      why: 'And s.263 frames charge where there is ground for presuming.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The complainant lied, but the law gives my client nothing for his trouble.',
      options: ['s.273: compensation for accusation without reasonable cause', 'Nothing at all', 'Only a civil suit'], a: 0,
      why: 'Up to the fine the Magistrate can impose.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'In a complaint warrant case, the Magistrate frames the charge first and takes evidence later.',
      options: ['s.267: evidence before charge in complaint warrant cases', 'Charge first, always', 'No evidence at all'], a: 0,
      why: 'Old s.244.' },
    { who: 'pp', tag: 'correct', right: true, say: 'There is ground for presuming Munna committed the forgery. I pray the charge be framed within sixty days of today\'s first hearing.',
      verdictWhy: 'Right. Section 263(1).',
      options: ['s.263(1): charge within sixty days of the first hearing on charge', 's.262', 's.272'], a: 0,
      why: 'New time limit.' },
  ],
};

export const WBW = {
  s262: {
    no: 's.262 BNSS', head: 'When accused shall be discharged.',
    chunks: ['(1) The accused may prefer an application for discharge', 'within a period of sixty days', 'from the date of supply of copies of documents under section 230.', '(2) If, upon considering the police report', 'and the documents sent with it under section 193', 'and making such examination, if any, of the accused,', 'either physically or through audio-video electronic means,', 'as the Magistrate thinks necessary', 'and after giving the prosecution and the accused an opportunity of being heard,', 'the Magistrate considers the charge against the accused to be groundless,', 'he shall discharge the accused, and record his reasons for so doing.'],
    decoys: [
      { t: 'from the date of framing of charge.', why: 'A fake. From the supply of copies.' },
      { t: 'the Magistrate considers the accused to be innocent,', why: 'A fake. The test is a groundless charge.' },
      { t: 'within a period of thirty days', why: 'A fake. Sixty days.' },
    ],
  },
};

export const GATES = [
  { q: 'Warrant discharge: within 60 days of…', lanes: ['Copies', 'Charge', 'Arrest'], a: 0 },
  { q: 'Old 239 is new…', lanes: ['262', '239', '250'], a: 0 },
  { q: 'Complaint warrant case: evidence before…', lanes: ['Charge', 'Judgment only'], a: 0 },
  { q: 'False accusation: compensation under…', lanes: ['273', '250', '358'], a: 0 },
  { q: 'Accused examined by video at discharge?', lanes: ['Allowed', 'Banned'], a: 0 },
  { q: 'Charge within 60 days of first…', lanes: ['Hearing on charge', 'FIR'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'wt' },
  { t: 'quiz', key: 'roads', place: 'cjm', cam: 'bench', obj: 'Run the warrant trial step by step', kicker: 'Two roads', part: 'quiz' },
  { t: 'argue', key: 'wt', place: 'cjm', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'cjm', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's262', place: 'cjm', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Police report cases: ss.261 to 266 (old 238 to 243)', 'Copies checked; discharge application within sixty days of copies (new); accused may be examined by audio-video means (new); groundless: discharge. Ground for presuming: charge within sixty days of the first hearing on charge (new). Plea, prosecution evidence, defence.'],
  ['Complaint cases: ss.267 to 270 (old 244 to 247)', 'Evidence before charge; no case: discharge, or earlier if groundless; charge; cross-examination after charge; defence.'],
  ['Conclusion: ss.271 to 273 (old 248 to 250)', 'Acquittal or conviction; complainant absent: discharge in compoundable or non-cognizable cases; accusation without reasonable cause: compensation up to the fine the Magistrate can impose, simple imprisonment in default.'],
];
