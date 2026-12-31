// Episode 16 — "The Bail Hearing" — built from Class 16 of the BNSS series (bail in non-bailable offences,
// s.480; special powers of the High Court and the Court of Session, s.483).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · cjm · sj · pp · def · vidhi · kaagaz · neha · munna

export const EP = {
  id: 'ep16', num: 16, title: 'The Bail Hearing',
  cls: 'Class 16: s.480 bail in non-bailable offences, s.483 the High Court and the Sessions Court',
  sections: 's.480 (437) · s.483 (439)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Before the hearing', class: 'Class break: bail, part two', argue: 'The bail hearing', amicus: 'The amicus curiae', bareact: 's.480(3) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Room 9, Esplanade', place: 'cjm',
    shots: [
      { cam: 'bench', lines: [
        { who: 'def', text: 'Madam, cheating carries seven years. Seven! My client has roots in Goa, a wife, a business. Release him!' },
        { who: 'pp', text: 'And forgery of a valuable security carries imprisonment for life, Madam. There are reasonable grounds to believe he forged the letters of credit.' },
        { who: 'cjm', text: 'Then the first question is not whether he deserves bail. It is whether this Court can give it. Section 480(1).' }] },
      { cam: 'bench', board: {
          head: 'Who can grant bail in a non-bailable offence?',
          list: ['Officer in charge, or a Court other than the High Court or Sessions Court: s.480 (old 437). May release, except where there are reasonable grounds to believe the person guilty of an offence with death or life imprisonment, or where certain previous convictions exist.', 'Even then: a child, a woman, or a sick or infirm person may be released.', 'The High Court and the Court of Session: s.483 (old 439). Wider power, and may impose s.480(3) conditions.'],
          foot: 'Bail is discretion in a non-bailable offence. But discretion has rules.' },
        lines: [
          { who: 'meera', text: 'If the Magistrate says no, he goes up to the Sessions Court. That is section 483. And they must hear the Prosecutor first.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · A visitor', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'neha', text: 'I am Neha. Kaagaz\'s wife. I will stand surety for him. Tell me how much.' },
        { who: 'meera', text: 'The Court decides that, Mrs. Neha. And if he breaks the conditions, the bond is forfeited. Are you sure?' },
        { who: 'neha', text: 'Sure? Inspector, he has not paid for our son\'s school in six months. But he is still my husband.' },
        { who: 'sho', text: 'Madam! Kaagaz\'s driver just ran from the court compound with a bag of files!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'sj', text: 'The Magistrate refused bail. The accused has come to this Court under section 483. I will hear both sides, and the Public Prosecutor has notice.' },
  amicusIntro: { who: 'sj', text: 'Mr. Rao, assist the Court on sections 480 and 483.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Old 437 and 439. New numbers, Inspector.' },
  wbwBefore: { who: 'kaagaz', text: 'If I get bail, I can phone anyone I like. Witnesses are my old friends!' },
  wbwAfter: { who: 'vidhi', text: 'Section 480(3)(c). That such person shall not directly or indirectly make any inducement, threat or promise to any person acquainted with the facts of the case so as to dissuade him from disclosing such facts to the Court or to any police officer or tamper with the evidence.' },
  chaseGo: { who: 'meera', text: 'After the driver! Answer each gate before he reaches the taxi stand!' },
  chaseGood: { who: 'meera', text: 'Right! Keep going!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s getting into a taxi!' },
};

export const RECALL = {
  open: [
    { from: 'ep15', keys: ['482'], lines: [{ who: 'kaagaz', text: 'Why did I not just take anticipatory bail from the Magistrate before my flight?' }],
      q: 'Could a Magistrate have granted Kaagaz anticipatory bail?', options: ['No. Only the High Court or the Court of Session: s.482', 'Yes, any Magistrate', 'Only the CJM'], a: 0,
      why: 'Taught in Level 15.' },
    { from: 'ep15', keys: ['479-1'], lines: [{ who: 'sho', text: 'Gopal walked out yesterday on his own bond, madam. Twenty months.' }],
      q: 'Why was Gopal released after twenty months?', options: ['First-time offender: one-third of the five-year maximum, s.479(1)', 'Half the maximum', 'The PP agreed'], a: 0,
      why: 'Taught in Level 15.' },
  ],
};

export const CLASSES = {
  nb: {
    title: 'Bail, part two: non-bailable offences',
    steps: [
      { board: { head: 'When may the Magistrate grant bail? s.480(1) (old 437(1))', lines: ['Not released (i): reasonable grounds to believe guilt of an offence punishable with death or imprisonment for life.', 'Not released (ii): a cognizable offence, and previously convicted of an offence with death, life or seven years or more, or twice convicted of a cognizable offence with three to seven years.', 'But: a child, a woman, or a sick or infirm person may be released (CrPC: "under the age of sixteen years").', 'Being needed for identification, or for police custody beyond the first fifteen days, is not by itself a ground to refuse bail.', 'Offences with death, life or seven years or more: no release without hearing the Public Prosecutor.'] },
        lines: ['Hello, Inspector! In a non-bailable offence, bail is not a right. But the section tells the Magistrate when he must say no.', 'Your teacher\'s three situations: death or life and triable by the Magistrate; the bar on previous convictions; and offences triable only by the Sessions Court. The Magistrate must be careful.'] },
      { book: '480-1', say: 'Open the book at section 480(1). Find the two words the BNSS changed in the provisos.', ask: 'Open the book at s.480(1) BNSS and compare it with s.437(1) CrPC.' },
      { board: { head: 'Conditions, and sixty days: s.480(3) and (6)', cols: [
          { title: 's.480(3): conditions the Court shall impose', lines: ['Offence with seven years or more, or under BNS Chapter VI, VII or XVII (CrPC: IPC Chapter VI, XVI or XVII), or abetment, conspiracy or attempt', '(a) attend as per the bond', '(b) no similar offence', '(c) no inducement, threat or promise to witnesses; no tampering'] },
          { title: 's.480(6): trial not concluded', lines: ['Case triable by a Magistrate, non-bailable offence', 'Trial not concluded within sixty days from the first date fixed for evidence', 'In custody throughout: released on bail, unless the Magistrate records reasons'] }] },
        lines: ['Cheating is an offence against property, in Chapter XVII of the BNS. So if Kaagaz is released, the Court must impose three conditions. Attend. No similar offence. And do not touch the witnesses.', 'And if a Magistrate\'s trial stalls for sixty days from the first date of evidence, with the accused in custody all along, he is released, unless the Magistrate records reasons.'] },
      { board: { head: 'The superior Courts: s.483 (old 439)', lines: ['High Court or Court of Session may release any accused in custody on bail, and for s.480(3) offences impose conditions.', 'May set aside or modify a condition imposed by a Magistrate.', 'Notice to the Public Prosecutor before bail for an offence triable exclusively by the Court of Session, or punishable with life, unless not practicable for recorded reasons.', 'May direct a person released under this Chapter to be arrested and committed to custody (cancellation).'] },
        lines: ['When the Magistrate refuses, the accused goes to the Sessions Court or the High Court under section 483. Their power is wider. But for serious offences they must give the Public Prosecutor notice first.'] },
    ],
    check: [
      { q: 'Kaagaz is accused of cheating under BNS s.318(4). If bailed, must the Court impose the three s.480(3) conditions?', options: ['Yes. Seven years, and Chapter XVII of the BNS', 'No, they are optional', 'Only if the PP asks'], a: 0, why: 's.480(3) BNSS.' },
      { q: 'Before the Sessions Court bails an accused for an offence punishable with life, what must it do?', options: ['Give notice of the application to the Public Prosecutor', 'Ask the police', 'Nothing'], a: 0, why: 'Proviso to s.483(1).' },
    ],
  },
};

export const QUIZ = {
  pre: [
    { q: 'The police want Kaagaz for an identification parade. Can the Magistrate refuse bail for that reason alone?', options: ['No. Not by itself, if he undertakes to comply with directions', 'Yes, always', 'Only for fifteen days'], a: 0, why: 'Proviso to s.480(1).' },
    { q: 'Munna\'s co-accused is a woman of sixty. Her offence carries life. May the Magistrate release her?', options: ['Yes. The Court may direct release of a woman even in clause (i) cases', 'No, never', 'Only the High Court can'], a: 0, why: 'First proviso to s.480(1).' },
    { q: 'Salim\'s Magistrate trial has not finished sixty days after the first date fixed for evidence; he has been in custody throughout. What follows?', options: ['He shall be released on bail, unless the Magistrate records reasons', 'Nothing', 'The case is closed'], a: 0, why: 's.480(6) BNSS.' },
    { q: 'Which Courts can cancel bail and send a person back to custody under s.483(3)?', options: ['The High Court or the Court of Session', 'Only the police', 'Any Magistrate'], a: 0, why: 's.483(3) BNSS.' },
  ],
};

export const ARGUE = {
  hearing: [
    { who: 'def', tag: 'old', right: false, say: 'My client\'s co-accused is seventeen. The proviso protects only those under sixteen!',
      options: ['s.480(1) BNSS now says "a child", not "under the age of sixteen years"', 'Only under sixteen', 'Minors get no protection'], a: 0,
      why: 'The BNSS uses the word child.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The police need him in their custody beyond fifteen days. That alone is enough to refuse bail.',
      verdictWhy: 'The BNSS now says the opposite in terms.',
      options: ['Proviso to s.480(1): police custody beyond the first fifteen days is not by itself a sufficient ground', 'Custody need is decisive', 'Only for identification'], a: 0,
      why: 'Added by the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Sessions Court can hear this bail without telling the Prosecutor. He is only a lawyer.',
      options: ['Proviso to s.483(1): notice to the Public Prosecutor for offences triable exclusively by Sessions or punishable with life', 'No notice needed', 'Notice only in murder'], a: 0,
      why: 'Unless not practicable, for reasons recorded.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Conditions? The Court cannot tie my client\'s hands. Bail is bail!',
      options: ['s.480(3): for these offences the Court shall impose the conditions', 'Conditions are illegal', 'Only the police set conditions'], a: 0,
      why: 'Mandatory "shall".' },
    { who: 'pp', tag: 'correct', right: true, say: 'If bail is granted, he must not contact the Pune bank staff, who are witnesses, directly or indirectly.',
      verdictWhy: 'Right. Clause (c), in so many words.',
      options: ['s.480(3)(c): no inducement, threat or promise to persons acquainted with the facts', 's.480(6): sixty days', 's.479: undertrial'], a: 0,
      why: 'The Court records that condition.' },
  ],
};

export const WBW = {
  s4803: {
    no: 's.480(3) BNSS', head: 'When bail may be taken in case of non-bailable offence.',
    chunks: ['When a person accused or suspected of the commission of an offence', 'punishable with imprisonment which may extend to seven years or more', 'or of an offence under Chapter VI, Chapter VII or Chapter XVII', 'of the Bharatiya Nyaya Sanhita, 2023', 'or abetment of, or conspiracy or attempt to commit, any such offence,', 'is released on bail under sub-section (1),', 'the Court shall impose the conditions,—', '(a) that such person shall attend', 'in accordance with the conditions of the bond executed under this Chapter;', '(b) that such person shall not commit an offence similar to the offence', 'of which he is accused, or suspected, of the commission of which he is suspected; and', '(c) that such person shall not directly or indirectly make any inducement, threat or promise', 'to any person acquainted with the facts of the case'],
    decoys: [
      { t: 'or of an offence under Chapter VI, Chapter XVI or Chapter XVII', why: 'A fake: that was the IPC list in the CrPC.' },
      { t: 'the Court may impose the conditions,—', why: 'A fake. It is "shall".' },
      { t: 'punishable with imprisonment which may extend to three years or more', why: 'A fake. Seven years.' },
    ],
  },
};

export const GATES = [
  { q: 'Bail, non-bailable: old 437 is new…', lanes: ['480', '478', '482'], a: 0 },
  { q: 'Bail by HC or Sessions: old 439 is new…', lanes: ['483', '481', '439'], a: 0 },
  { q: 'Magistrate trial stalled: release after…', lanes: ['60 days', '90 days', '30 days'], a: 0 },
  { q: 's.480(3) conditions are…', lanes: ['Mandatory', 'Optional'], a: 0 },
  { q: 'Notice to PP before Sessions bail for…', lanes: ['Life offences', 'Every offence', 'No offence'], a: 0 },
  { q: 'Proviso protects a woman, a sick person, and a…', lanes: ['Child', 'Pensioner', 'Doctor'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'nb' },
  { t: 'quiz', key: 'pre', place: 'city', cam: 'station', obj: 'Prepare for the bail hearing', kicker: 'Before the hearing', part: 'quiz' },
  { t: 'argue', key: 'hearing', place: 'sessions', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'sessions', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's4803', place: 'sessions', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Non-bailable: s.480(1) (old 437(1))', 'Officer in charge, or a Court other than HC or Sessions, may release; not where reasonable grounds of guilt of an offence with death or life, or where previous convictions bar it. Child, woman, sick or infirm may be released (CrPC: under sixteen). Identification, or police custody beyond the first fifteen days, is not by itself a ground to refuse (custody limb new). PP heard for death, life or 7 years and more.'],
  ['Conditions: s.480(3) (old 437(3))', 'Seven years or more, or BNS Chapter VI, VII or XVII (CrPC: IPC VI, XVI, XVII), or abetment, conspiracy, attempt: the Court shall impose (a) attendance, (b) no similar offence, (c) no inducement, threat or promise to witnesses, no tampering; and may add others.'],
  ['Sixty days: s.480(6) (old 437(6))', 'Magistrate\'s trial of a non-bailable offence not concluded within sixty days from the first date fixed for evidence, accused in custody throughout: released on bail unless the Magistrate records reasons.'],
  ['HC and Sessions: s.483 (old 439)', 'May release any accused in custody; impose s.480(3) conditions; set aside or modify a Magistrate\'s conditions; notice to the PP for offences triable exclusively by Sessions or punishable with life; may cancel bail and commit to custody.'],
];
