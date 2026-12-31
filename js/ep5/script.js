// Episode 5 — "Three Stages" — built from Class 5 of the BNSS series (the outline of investigation, inquiry and trial).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · kaagaz · sho · mag · pp · def · vidhi

export const EP = {
  id: 'ep5', num: 5, title: 'Three Stages',
  cls: 'Class 5: the outline of investigation, inquiry and trial, police report, further investigation, complaint cases',
  sections: 's.2(1)(k), (l) (2(g), (h)) · s.193(9) (173(8)) · s.194 (174) · s.351 (313) · ss.223 to 227 (200 to 204)',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.193(9) BNSS, proviso', class: 'Class break: the three stages', quiz: 'What comes next?', argue: 'Arguments in the clerk\'s case', bareact: 's.2(1)(l) rebuilt word by word', chase: 'Sea link chase: the hired driver' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · The clerk on the stairs', place: 'city',
    shots: [
      { cam: 'bankDoor', lines: [
        { who: 'meera', text: 'Ravi Sawant, the bank clerk who passed Kaagaz\'s forged deposits, agreed to tell everything. Last night he was pushed down the bank\'s back stairs.' },
        { who: 'meera', text: 'Before he lost consciousness he told the station who did it. The FIR was written on his words. Ten days later, Ravi died in hospital.' }] },
      { cam: 'station', board: {
          head: 'Investigation: the first stage',
          list: ['FIR → the officer in charge appoints an Investigating Officer (IO)', 'IO at the spot: takes the body, photographs, forensic team, fingerprints', '<b>Inquest report</b> (s.194, old 174): the <b>apparent</b> cause of death', '<b>Post-mortem</b>: the <b>actual</b> cause of death', 'Statements of witnesses, search and seizure, arrest, production before the Magistrate', 'Ends with the <b>police report</b>: a charge-sheet, or a closure report'],
          foot: 'The class mentioned a police manual guideline of three months. That is not in the BNSS.' },
        lines: [
          { who: 'sho', text: 'I have given the case to an investigating officer. He has been to the stairs, sent the body for post-mortem, and drawn up the inquest report.' },
          { who: 'meera', text: 'The inquest report gives only the apparent cause of death. The post-mortem gives the real one. Investigation is all of this: collecting evidence, until the police report is filed.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The charge is framed', place: 'magCourt',
    shots: [
      { cam: 'bench', act: 'dockCuffed', board: {
          head: 'Inquiry → trial',
          list: ['Cognizance on the police report; the accused is brought (summons if on bail, production order if in custody, warrant if absconding)', 'He is told the allegations and given the documents; a date is fixed for hearing on charge', 'Both sides heard: <b>discharge</b>, or <b>charge framed</b>. Here the trial begins.', 'Charge read and explained → plea → prosecution evidence → examination of the accused (s.351, old 313) → defence evidence → final arguments → judgment → hearing on sentence'] },
        lines: [
          { who: 'mag', text: 'I find grounds. The charge is framed. Accused Kailash Bhandari, the charge is read and explained to you. Do you plead guilty, or do you claim to be tried?' },
          { who: 'kaagaz', text: 'I claim to be tried. And my driver is already waiting outside.' },
          { who: 'meera', text: 'A hired car with a fake number plate just left for the sea link. Go, Inspector.' }] },
    ],
  },
};

export const L = {
  amicusIntro: { who: 'mag', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn1939: { who: 'kaagaz', text: 'The police dig again in the middle of my trial? Nobody\'s permission needed. And the proviso? Torn, Inspector.' },
  read1939: { who: 'vidhi', text: 'The proviso to section 193(9). Provided that further investigation during the trial may be conducted with the permission of the Court trying the case and the same shall be completed within a period of ninety days which may be extended with the permission of the Court.' },
  courtIntro: { who: 'mag', text: 'The police report in the death of Ravi Sawant is before me. I will hear the prosecution and the defence on several points.' },
  chaseGo: { who: 'meera', text: 'The fake number plate is on the sea link. Answer each gate with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right lane. Keep the pressure on.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He gained on us.' },
  wbwAfter: { who: 'vidhi', text: 'Section 2, sub-section 1, clause l. Investigation includes all the proceedings under this Sanhita for the collection of evidence conducted by a police officer or by any person, other than a Magistrate, who is authorised by a Magistrate in this behalf.' },
};

export const CLASSES = {
  stages: {
    title: 'Investigation, inquiry and trial',
    steps: [
      { board: { head: 'Three stages', cols: [
          { title: 'Investigation', lines: ['Collection of evidence', 'By a police officer, or a person (not a Magistrate) authorised by a Magistrate: s.2(1)(l)', 'Ends with the police report: charge-sheet or closure (s.193)'] },
          { title: 'Inquiry and trial', lines: ['Inquiry: every inquiry other than a trial, by a Magistrate or Court: s.2(1)(k)', 'Cognizance, documents, hearing on charge, discharge or charge', 'Trial begins when the charge is framed'] }] },
        lines: ['Hello, Inspector. A criminal case has three broad stages. Investigation, which is collection of evidence. Inquiry, before a Magistrate or Court. And trial.', 'Investigation is done by a police officer, or by any person other than a Magistrate whom a Magistrate authorises. Never by the Magistrate himself.'] },
      { book: '2l', say: 'Open the book at the definition of investigation. Notice the new Explanation about special Acts.', ask: 'Open the book at s.2(1)(l) BNSS and compare it with s.2(h) CrPC.' },
      { board: { head: 'Further investigation: s.193(9) (old 173(8))', cols: [
          { title: 'CrPC s.173(8)', lines: ['Further investigation after the report is not barred', 'No word about permission'] },
          { title: 'BNSS s.193(9)', lines: ['The same main rule', 'NEW proviso: during the trial, only with the permission of the Court trying the case', 'To be completed within 90 days, extendable with the Court\'s permission'] }] },
        lines: ['After the police report, the police may still investigate further and file a further report. Your teacher said the book needs no Magistrate\'s permission, though practice asks for it. That was the old section 173(8).', 'The BNSS adds a proviso to section 193(9). Further investigation during the trial may be conducted with the permission of the Court trying the case, and must be completed within ninety days, extendable with the Court\'s permission.'] },
      { book: '193-9', say: 'Open the book at section 193(9) and read the new proviso.', ask: 'Open the book at s.193(9) BNSS and find the new proviso.' },
      { board: { head: 'A case on a police report, step by step', cols: [
          { title: 'Inquiry', lines: ['Cognizance on the police report (s.210, old 190)', 'Accused brought to court: by summons or warrant, or by a production order if he is in jail', 'Copies of the report and documents supplied to him (s.230, old 207)', 'Hearing on charge: no ground means discharge (s.262, old 239); ground means the charge is framed (s.263, old 240)'] },
          { title: 'Trial', lines: ['The charge is read and explained; he pleads guilty or claims to be tried', 'A date for prosecution evidence (s.265, old 242)', 'Examination of the accused (s.351, old 313)', 'Defence evidence, final arguments, judgment, and a hearing on sentence'] }] },
        lines: ['Let us walk one case all the way through. After the police report, the Magistrate takes cognizance. If the accused is in jail, he is brought by a production order. He gets copies of the report and documents.', 'Then the hearing on charge. No ground against him? He is discharged, not acquitted, because there has been no trial. Ground found? The charge is framed, read and explained, and he pleads guilty or claims to be tried.', 'If he claims trial, the court fixes a date for prosecution evidence. After it, the court examines the accused himself under section 351, the old 313. Only then the defence leads evidence. Then arguments, judgment, and if he is convicted, a hearing on sentence.'] },
      { board: { head: 'Complaint cases, and when stages overlap', lines: ['Complaint (Chapter XVI): examine the complainant and witnesses; the Magistrate may inquire himself or direct an investigation (s.225, old 202); then dismiss (s.226) or issue process (s.227).', 'That investigation is not the Chapter XIII police investigation.', 'Investigation can overlap with inquiry (further investigation) and with trial.', 'Inquiry and trial never overlap, and no case has a trial without an inquiry.'] },
        lines: ['In a complaint case, the Magistrate examines the complainant and witnesses, and may inquire himself or direct an investigation before deciding to issue process. That investigation belongs to the complaint chapter, not to the police chapter.', 'Remember the overlaps. Investigation can run alongside inquiry or trial. Inquiry and trial never overlap.'] },
    ],
    check: [
      { q: 'Can a Magistrate himself conduct an investigation under s.2(1)(l)?', options: ['No. Investigation is by a police officer or a person other than a Magistrate authorised by a Magistrate', 'Yes, whenever he likes', 'Only the CJM can'], a: 0, why: 's.2(1)(l): "conducted by a police officer or by any person (other than a Magistrate) who is authorised by a Magistrate in this behalf".' },
      { q: 'The trial has begun. The police want to investigate further. What does the BNSS require?', options: ['The permission of the Court trying the case, and completion within ninety days', 'Nothing. No permission is needed', 'A fresh FIR'], a: 0, why: 'Proviso to s.193(9) BNSS.' },
    ],
  },
};

export const QUIZ = {
  next: [
    { q: 'The police report is filed. What is the next stage?', options: ['Inquiry, where the Magistrate takes cognizance', 'Trial', 'Investigation begins'], a: 0, why: 'Once the police report is filed, the case moves to the inquiry stage, where the Magistrate applies his judicial mind and takes cognizance.' },
    { q: 'The accused is in jail when cognizance is taken. How is he brought to court?', options: ['By a production order to the jail', 'By a summons to his home', 'By a warrant of arrest'], a: 0, why: 'The class: on bail, a summons; in custody, a production order; absconding, a warrant.' },
    { q: 'At the hearing on charge, the Magistrate finds no ground against the accused. He…', options: ['Discharges the accused', 'Acquits the accused', 'Convicts the accused'], a: 0, why: 'The class: at this stage the right word is discharge, not acquittal. Acquittal comes after trial.' },
    { q: 'The charge is read and explained. The accused claims to be tried. What comes next?', options: ['A date for prosecution evidence', 'The judgment', 'Defence evidence first'], a: 0, why: 'Prosecution evidence, then examination of the accused under s.351 (old 313), then defence evidence, final arguments, judgment, hearing on sentence.' },
    { q: 'Which two stages never overlap?', options: ['Inquiry and trial', 'Investigation and inquiry', 'Investigation and trial'], a: 0, why: 'The class: investigation may overlap with inquiry or trial, but inquiry and trial never overlap.' },
  ],
};

export const ARGUE = {
  stages: [
    { who: 'pp', tag: 'old', right: false, say: 'The trial is under way, but the police can investigate further without anyone\'s permission. Section 173(8) of the Code bars nothing.',
      verdictWhy: 'This was the CrPC position. The BNSS added a proviso.',
      options: ['Proviso to s.193(9) BNSS: further investigation during the trial may be conducted with the permission of the Court trying the case, within ninety days', 'No permission is ever needed', 'Only the High Court may permit it'], a: 0,
      why: '"Provided that further investigation during the trial may be conducted with the permission of the Court trying the case and the same shall be completed within a period of ninety days which may be extended with the permission of the Court."' },
    { who: 'def', tag: 'meaning', right: false, say: 'The police have filed a charge-sheet. The Magistrate is bound to accept it and take cognizance against my client.',
      options: ['The Magistrate applies his own judicial mind. s.210(1) says he may take cognizance upon a police report; he is not bound by the police conclusion', 'Yes, a charge-sheet binds the Magistrate', 'Only the CJM may refuse a charge-sheet'], a: 0,
      why: 'The class: the Magistrate is not bound by the charge-sheet; he checks whether a prima facie case is made out. s.210(1) uses "may".' },
    { who: 'def', tag: 'meaning', right: false, say: 'The investigation is weak. The Magistrate himself should go and investigate the stairs.',
      options: ['Section 2(1)(l): investigation is by a police officer or a person other than a Magistrate authorised by a Magistrate', 'A Magistrate must investigate weak cases', 'The Court of Session investigates'], a: 0,
      why: 'The definition excludes the Magistrate: "by any person (other than a Magistrate) who is authorised by a Magistrate in this behalf".' },
    { who: 'def', tag: 'meaning', right: false, say: 'The inquest report records a fall on the stairs. That settles the cause of death. The post-mortem adds nothing.',
      options: ['An inquest report records only the apparent cause of death; the post-mortem finds the actual cause', 'The inquest report is final', 'The Magistrate must decide the cause at the inquest'], a: 0,
      why: 'The inquest under s.194 (old 174) is a report of "the apparent cause of death". The post-mortem examination finds the real cause.' },
    { who: 'pp', tag: 'correct', right: true, say: 'In the bank\'s separate complaint case, the Magistrate may postpone issuing process and direct an investigation. That is a complaint-chapter investigation, not one under Chapter XIII.',
      options: ['Section 225 (old 202): the Magistrate may inquire himself or direct an investigation, to decide whether there is sufficient ground for proceeding', 'Section 193: police report', 'Section 213: Court of Session'], a: 0,
      why: 's.225 lets the Magistrate "either inquire into the case himself or direct an investigation to be made by a police officer or by such other person as he thinks fit". The class stressed it is not a Chapter XIII investigation.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Since there was an inquiry here, there need be no trial at all. The court can go straight to judgment.',
      options: ['Trial begins once the charge is framed; evidence, examination of the accused and arguments come before judgment', 'Judgment can follow cognizance directly', 'An inquiry replaces the trial'], a: 0,
      why: 'If the charge is framed, the trial follows: prosecution evidence, examination of the accused (s.351), defence evidence, arguments, then judgment.' },
  ],
};

export const WBW = {
  s1939: {
    no: 's.193(9) BNSS, proviso', head: 'Report of police officer on completion of investigation.',
    chunks: ['Provided that', 'further investigation', 'during the trial', 'may be conducted', 'with the permission', 'of the Court', 'trying the case', 'and the same', 'shall be completed', 'within a period of ninety days', 'which may be extended', 'with the permission of the Court.'],
    decoys: [
      { t: 'without any permission', why: 'A fake. That was the CrPC position. During the trial the BNSS needs the Court\'s permission.' },
      { t: 'of the Superintendent of Police', why: 'A fake. Permission comes from the Court trying the case.' },
      { t: 'within a period of sixty days', why: 'A fake. The period is ninety days.' },
    ],
  },
  inv: {
    no: 's.2(1)(l) BNSS', head: '"investigation"',
    chunks: ['"investigation" includes', 'all the proceedings', 'under this Sanhita', 'for the collection', 'of evidence', 'conducted by', 'a police officer', 'or by any person', '(other than a Magistrate)', 'who is authorised', 'by a Magistrate', 'in this behalf.'],
    decoys: [
      { t: 'under this Code', why: 'A fake. That is the old s.2(h) CrPC wording.' },
      { t: '(including a Magistrate)', why: 'A fake. The Magistrate is excluded.' },
      { t: 'by the Public Prosecutor', why: 'A fake. Prosecutors do not investigate.' },
    ],
  },
};

export const GATES = [
  { q: 'Inquest report gives the…', lanes: ['Apparent cause', 'Actual cause'], a: 0, sub: ['of death', 'of death'] },
  { q: 'Definition of "investigation" in the BNSS?', lanes: ['s.2(1)(l)', 's.2(1)(k)', 's.2(1)(g)'], a: 0 },
  { q: 'Further investigation during trial needs…', lanes: ['Court\'s permission', 'Nothing', 'SP\'s order'], a: 0 },
  { q: 'Examination of the accused, old CrPC s.313, is now…', lanes: ['s.351', 's.313', 's.358'], a: 0 },
  { q: 'Which two stages never overlap?', lanes: ['Inquiry + trial', 'Inv. + inquiry'], a: 0 },
  { q: 'Police report closing the case for no offence is a…', lanes: ['Closure report', 'Charge-sheet', 'Complaint'], a: 0 },
];

export const BEATS = [
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'stages' },
  { t: 'raid' },
  { t: 'quiz', key: 'next', place: 'magCourt', cam: 'wide', obj: 'Walk the case through its stages', kicker: 'What comes next?', part: 'quiz' },
  { t: 'argue', key: 'stages', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1939', place: 'magCourt', cam: 'bench', part: 'bareact2', before: ['torn1939'], after: ['read1939'] },
  { t: 'wbw', key: 'inv', place: 'magCourt', cam: 'bench', part: 'bareact', after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Investigation (s.2(1)(l), old 2(h))', 'All proceedings for the collection of evidence by a police officer or by any person (other than a Magistrate) authorised by a Magistrate. New Explanation: where a special Act is inconsistent, the special Act prevails.'],
  ['Inquiry (s.2(1)(k), old 2(g))', 'Every inquiry, other than a trial, conducted by a Magistrate or Court.'],
  ['The investigation story', 'FIR; the officer in charge appoints an IO; the IO goes to the spot; inquest report (apparent cause of death, s.194, old 174); post-mortem (actual cause); statements, search and seizure, arrest, production before the Magistrate. The class mentioned a police manual guideline of three months; that is not in the BNSS.'],
  ['Police report (s.193, old 173)', 'A charge-sheet, or a closure report. The Magistrate is not bound by it and applies his judicial mind before taking cognizance.'],
  ['Further investigation (s.193(9), old 173(8))', 'Not barred after the report. New proviso: during the trial, only with the permission of the Court trying the case, to be completed within ninety days (extendable with permission). The class said no permission is needed in the book; that is true of the CrPC, and of the BNSS before the trial begins.'],
  ['Inquiry to trial', 'Summons (on bail), production order (in custody), warrant (absconding); inform the accused and supply documents; hearing on charge; discharge or frame the charge. The trial begins with the charge: read and explained, plea, prosecution evidence, examination of the accused (s.351, old 313), defence evidence, final arguments, judgment, hearing on sentence.'],
  ['Complaint cases (Chapters XVI, XVII)', 'Examination of the complainant and witnesses (s.223, old 200); inquiry or investigation by direction (s.225, old 202), which is not a Chapter XIII investigation; dismissal (s.226, old 203) or issue of process (s.227, old 204).'],
  ['Overlaps', 'Investigation may overlap with inquiry (further investigation) or trial (on a court\'s order). Inquiry and trial never overlap, and there is no case with a trial alone.'],
];
