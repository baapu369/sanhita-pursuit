// Episode 15 — "Bail Night" — built from Class 15 of the BNSS series (anticipatory bail, s.482; bail in
// bailable offences, s.478; the undertrial's maximum detention, s.479).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · sj · mag · pp · def · vidhi · kaagaz · ramesh · driver · gopal

export const EP = {
  id: 'ep15', num: 15, title: 'Bail Night',
  cls: 'Class 15: s.482 anticipatory bail, s.478 bailable offences, s.479 undertrials',
  sections: 's.478 (436) · s.479 (436A) · s.482 (438)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Three prisoners, three roads', class: 'Class break: bail', argue: 'Arguments on anticipatory bail', amicus: 'The amicus curiae', bareact: 's.479(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Three cells', place: 'city',
    shots: [
      { cam: 'station', board: {
          head: 'Who is in custody tonight?',
          list: ['Kaagaz: arrested at the airport. Cheating, forgery of a valuable security. Non-bailable.', 'Salim, the driver: cheating under BNS s.318(2). Bailable. Still inside: nobody will stand surety for him.', 'Gopal Shinde: criminal breach of trust. Twenty months in jail, never convicted before.'],
          foot: 'And Ramesh Iyer, Silverline\'s accountant, is not arrested yet. He is afraid he will be.' },
        lines: [
          { who: 'sho', text: 'Madam, Salim\'s offence is bailable. Why is he still in the lock-up?' },
          { who: 'meera', text: 'Because he cannot find a surety. Bail in a bailable offence is his right, Inspector. Poverty cannot take it away. Section 478.' },
          { who: 'ramesh', text: 'And me? I only kept the books! If they arrest me, my daughter\'s exams...' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The accountant\'s petition', place: 'sessions',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'My Lord, my client Ramesh Iyer has reason to believe he will be arrested for a non-bailable offence. We pray for a direction that if he is arrested, he be released on bail.' },
        { who: 'sj', text: 'An application under section 482. Learned Prosecutor, your objections?' },
        { who: 'pp', text: 'The prosecution needs him for interrogation, My Lord. And he has a passport.' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'sj', text: 'I will hear the anticipatory bail application of Ramesh Iyer, and the other matters listed with it.' },
  amicusIntro: { who: 'sj', text: 'Mr. Rao, help the Court on bail.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Bail sections. Old CrPC first, then the BNSS.' },
  wbwBefore: { who: 'kaagaz', text: 'Gopal can rot in jail forever. There is no limit, Inspector!' },
  wbwAfter: { who: 'vidhi', text: 'Section 479(1), first proviso. Where such person is a first-time offender, who has never been convicted of any offence in the past, he shall be released on bond by the Court, if he has undergone detention for the period extending up to one-third of the maximum period of imprisonment specified for such offence under that law.' },
  chaseGo: { who: 'meera', text: 'Ramesh has slipped out before the order! Catch him at Dadar station. Answer each gate!' },
  chaseGood: { who: 'meera', text: 'Right! Keep going!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s on the platform!' },
};

export const RECALL = {
  open: [
    { from: 'ep14', keys: ['208'], lines: [{ who: 'sho', text: 'Munna\'s Dubai forgery file is ready for court, madam.' }],
      q: 'What must the file carry before Munna is tried in India for the Dubai forgery?', options: ['The previous sanction of the Central Government', 'The sanction of the State Government', 'Nothing more'], a: 0,
      why: 'Proviso to s.208: taught in Level 14.' },
    { from: 'ep11', keys: ['187-2'], lines: [{ who: 'gopal', text: 'Sixty days passed and no charge-sheet. I asked for bail and they laughed.' }],
      q: 'What right did Gopal have if no report was filed in time?', options: ['Default bail, if he was prepared to and did furnish bail', 'None', 'Only anticipatory bail'], a: 0,
      why: 'Proviso to s.187(3): taught in Level 11.' },
  ],
};

export const CLASSES = {
  bail: {
    title: 'Bail, part one: the right, the limit, and the shield',
    steps: [
      { board: { head: 'Bailable offences: s.478 (old 436)', lines: ['Bail is a matter of right: the police officer or the Court shall release the person on bail.', 'It is not automatic: the person must furnish a bail bond, with or without sureties.', 'An indigent person may be released on his own bond without sureties.', 'Explanation: unable to give a bail bond within a week of arrest? The officer or Court may presume he is indigent.', 'Jumping bail can lead the Court to refuse bail next time (s.478(2)), without prejudice to the penalty under s.491.'] },
        lines: ['Hello, Inspector! In a bailable offence, bail is a right. The police officer or the Court must release the person, once he furnishes the bail bond.', 'And if he cannot give a bail bond within a week of his arrest, that is enough to presume he is poor. Then he goes out on his own bond. That is Salim.'] },
      { board: { head: 'The undertrial\'s limit: s.479 (old 436A)', cols: [
          { title: 'The rule', lines: ['Detained for up to one-half of the maximum term: released by the Court on bail', 'First-time offender: released on bond after one-third', 'Never beyond the maximum term'] },
          { title: 'Exceptions and changes', lines: ['Not for offences punishable with death or life imprisonment (CrPC: death only)', 'Not where an inquiry, investigation or trial in more than one offence or multiple cases is pending (s.479(2))', 'The jail superintendent applies once the period is reached (s.479(3))'] }] },
        lines: ['Section 479 is the undertrial\'s clock. Half the maximum, and the Court releases him on bail. And for a first-time offender, only one-third. That proviso is new.', 'But not for offences punishable with death or life imprisonment, and not where he has several cases pending.'] },
      { book: '479-1', say: 'Open the book at section 479. Compare it with the old 436A.', ask: 'Open the book at s.479 BNSS and compare it with s.436A CrPC.' },
      { board: { head: 'Anticipatory bail: s.482 (old 438)', lines: ['Reason to believe he may be arrested for a non-bailable offence: apply to the High Court or the Court of Session.', 'The Court may, if it thinks fit, direct that on arrest he be released on bail.', 'Conditions (s.482(2)): available for interrogation, no threat or inducement to witnesses, not to leave India without permission, any s.480(3) condition.', 'Not for BNS s.65 and s.70(2) (rape of a woman under sixteen, gang rape of a woman under eighteen).', 'Gurbaksh Singh Sibbia (1980): no blanket order; a specific apprehension is needed.'] },
        lines: ['Anticipatory bail is a shield before the arrest. Only the Sessions Court and the High Court can give it. And if the High Court grants it, only the High Court can cancel it.', 'Your teacher\'s case: Gurbaksh Singh Sibbia, 1980. The fear of arrest must be specific. No blanket orders.'] },
      { book: '482', say: 'Open the book at section 482. Read what the Court may direct.', ask: 'Open the book at s.482 BNSS.' },
    ],
    check: [
      { q: 'Salim, arrested for a bailable offence, has found no surety for eight days. What may the Court presume?', options: ['That he is indigent, and release him on his own bond', 'That he will abscond', 'Nothing'], a: 0, why: 'Explanation to s.478(1).' },
      { q: 'Which Courts can grant anticipatory bail?', options: ['The High Court and the Court of Session', 'Any Magistrate', 'The police'], a: 0, why: 's.482(1) BNSS.' },
    ],
  },
};

export const QUIZ = {
  cells: [
    { q: 'Gopal is a first-time offender. His offence carries up to five years. After how long in custody must he be released on bond?', options: ['One-third: twenty months', 'One-half: thirty months', 'Five years'], a: 0, why: 'First proviso to s.479(1).' },
    { q: 'Kaagaz has been in jail for half the maximum term for cheating, but has three cases pending. Does s.479(1) free him?', options: ['No. s.479(2): not where proceedings in more than one offence or multiple cases are pending', 'Yes, at once', 'Only with the PP\'s consent'], a: 0, why: 's.479(2) BNSS.' },
    { q: 'Who must apply to the Court once an undertrial completes the period?', options: ['The superintendent of the jail', 'Only the accused himself', 'The investigating officer'], a: 0, why: 's.479(3) BNSS.' },
    { q: 'Salim\'s offence is bailable. Can the police release him, or only a Court?', options: ['Either: the officer in charge or the Court', 'Only the Sessions Court', 'Only the High Court'], a: 0, why: 's.478(1): "such person shall be released on bail" by the officer or the Court.' },
  ],
};

export const ARGUE = {
  pre: [
    { who: 'pp', tag: 'meaning', right: false, say: 'The accused fears arrest for an offence that is triable by a Magistrate. So he must go to the Magistrate for anticipatory bail.',
      verdictWhy: 'The section names only two Courts.',
      options: ['s.482(1): only the High Court or the Court of Session', 'Any Magistrate can grant it', 'Only the High Court'], a: 0,
      why: 'Anticipatory bail is for the superior Courts.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Grant my client a general order: no arrest for anything, anywhere, ever.',
      options: ['No blanket order: Gurbaksh Singh Sibbia (1980); a specific accusation is needed', 'The Court can grant any order', 'Only for bailable offences'], a: 0,
      why: 'The apprehension must relate to a specific accusation.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'If anticipatory bail is granted, the police can never question him.',
      options: ['s.482(2)(i): a condition to make himself available for interrogation', 'True, interrogation ends', 'Only with the Magistrate\'s leave'], a: 0,
      why: 'The Court can attach that condition.' },
    { who: 'def', tag: 'old', right: false, say: 'Section 479 does not apply to my client\'s co-accused because he is only a first offender. The CrPC never spoke of first offenders.',
      options: ['s.479(1) BNSS now releases a first-time offender after one-third', 'First offenders wait for one-half', 'First offenders get no relief'], a: 0,
      why: 'A new proviso in the BNSS.' },
    { who: 'pp', tag: 'correct', right: true, say: 'If he is released on bail, I pray he be directed not to leave India without the Court\'s permission. He has a passport.',
      verdictWhy: 'Right. A condition the section itself names.',
      options: ['s.482(2)(iii): not to leave India without the previous permission of the Court', 's.478: bail as of right', 's.479: undertrial limit'], a: 0,
      why: 'The Court directs him to deposit his passport.' },
  ],
};

export const WBW = {
  s4791: {
    no: 's.479(1) BNSS', head: 'Maximum period for which undertrial prisoner can be detained.',
    chunks: ['Where a person has,', 'during the period of investigation, inquiry or trial', 'under this Sanhita', 'of an offence under any law', '(not being an offence for which the punishment of death or life imprisonment', 'has been specified as one of the punishments under that law)', 'undergone detention for a period extending up to one-half', 'of the maximum period of imprisonment', 'specified for that offence under that law,', 'he shall be released by the Court on bail:', 'Provided that where such person is a first-time offender', '(who has never been convicted of any offence in the past)', 'he shall be released on bond by the Court,', 'if he has undergone detention for the period extending up to one-third', 'of the maximum period of imprisonment', 'specified for such offence under that law:'],
    decoys: [
      { t: 'up to one-fourth', why: 'A fake. It is one-third for a first-time offender.' },
      { t: '(not being an offence for which the punishment of death has been specified', why: 'A fake: that was the CrPC. The BNSS adds life imprisonment.' },
      { t: 'he may be released by the police on bail:', why: 'A fake. "He shall be released by the Court".' },
    ],
  },
};

export const GATES = [
  { q: 'Bail in a bailable offence: old 436 is new…', lanes: ['478', '480', '483'], a: 0 },
  { q: 'Undertrial, first offence: released after…', lanes: ['One-third', 'One-half', 'Two-thirds'], a: 0 },
  { q: 'Anticipatory bail: old 438 is new…', lanes: ['482', '484', '480'], a: 0 },
  { q: 'Anticipatory bail is granted by…', lanes: ['HC or Sessions', 'Magistrate', 'Police'], a: 0 },
  { q: 'No surety within a week: presumed…', lanes: ['Indigent', 'Absconding', 'Guilty'], a: 0 },
  { q: 'Blanket anticipatory bail allowed?', lanes: ['No', 'Yes'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'bail' },
  { t: 'quiz', key: 'cells', place: 'city', cam: 'station', obj: 'Decide each prisoner\'s road', kicker: 'Three prisoners', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'pre', place: 'sessions', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'sessions', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's4791', place: 'sessions', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Bailable offences (s.478, old 436)', 'Bail is a right, on furnishing a bail bond with or without sureties; officer in charge or Court. Indigent: own bond without sureties; no bail bond within a week of arrest is ground to presume indigence. Jumping bail: bail may be refused next time; penalty under s.491.'],
  ['Undertrials (s.479, old 436A)', 'Half the maximum: released by the Court on bail. First-time offender: on bond after one-third (new). Not for offences with death or life imprisonment (CrPC: death only). Not where more than one offence or multiple cases are pending. Jail superintendent applies. Never beyond the maximum.'],
  ['Anticipatory bail (s.482, old 438)', 'Reason to believe of arrest for a non-bailable offence: High Court or Court of Session may direct release on bail if arrested. Conditions: available for interrogation, no inducement or threat to witnesses, not to leave India without permission, s.480(3) conditions. Not for BNS s.65 and s.70(2). The CrPC\'s list of factors and its interim order provisions are not in the BNSS.'],
  ['Gurbaksh Singh Sibbia v. State of Punjab (1980)', 'No blanket order; the apprehension must be specific and reasonable.'],
];
