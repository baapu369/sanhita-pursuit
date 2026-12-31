// Episode 17 — "The Lawful Arrest" — built from Class 17 of the BNSS series (arrest of persons, ss.35 to 62).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · pp · def · vidhi · kaagaz · munna · bhosale · leela

export const EP = {
  id: 'ep17', num: 17, title: 'The Lawful Arrest',
  cls: 'Class 17: arrest without warrant, the notice of appearance, handcuffs, and the arrested person\'s rights',
  sections: 's.35 (41, 41A) · s.38 (41D) · s.39 (42) · s.40 (43) · s.41 (44) · s.43 (46) · s.47, 48 (50, 50A)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Four arrests', class: 'Class break: arrest', argue: 'Arguments on the arrests', amicus: 'The amicus curiae', bareact: 's.35(7) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · The fake warrant', place: 'city',
    shots: [
      { cam: 'station', board: {
          head: 'What was in the driver\'s bag',
          list: ['A "warrant" for Mr Deshmukh, with a forged court seal.', 'Blank arrest memos.', 'A note: "Pick up the old watchman. He talks too much."'],
          foot: 'They meant to arrest the witnesses before the police could protect them.' },
        lines: [
          { who: 'sho', text: 'A fake warrant for Mr Deshmukh! They wanted him out of the way before the trial!' },
          { who: 'meera', text: 'And Bhosale, the watchman. He is sixty-five. Even we cannot arrest him for a small offence without a DSP\'s permission. Section 35(7).' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Munna again', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Munna is back from Dubai, madam. He escaped from our custody once. Handcuffs?' },
        { who: 'meera', text: 'For a person who escaped from custody, yes. The BNSS allows it now, keeping in view the nature and gravity of the offence. Section 43(3).' },
        { who: 'munna', text: 'Handcuffs! For an artist! This is an insult to forgery!' },
        { who: 'sho', text: 'Madam! He slipped the cuffs at the gate! He\'s running towards the harbour!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'The arrests made in this case are challenged. I will hear the defence and the prosecution.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, assist the Court on the law of arrest.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Arrest sections. Old 41 and friends!' },
  wbwBefore: { who: 'kaagaz', text: 'The watchman is old and weak. Arrest him tonight! Who will stop you?' },
  wbwAfter: { who: 'vidhi', text: 'Section 35(7). No arrest shall be made without prior permission of an officer not below the rank of Deputy Superintendent of Police in case of an offence which is punishable for imprisonment of less than three years and such person is infirm or is above sixty years of age.' },
  chaseGo: { who: 'meera', text: 'After Munna! Answer each gate before he reaches the harbour!' },
  chaseGood: { who: 'meera', text: 'Right! Close in!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s on the jetty!' },
};

export const RECALL = {
  open: [
    { from: 'ep16', keys: ['480-3'], lines: [{ who: 'sho', text: 'Kaagaz is out on bail, and he phoned the Pune bank manager last night.' }],
      q: 'Which bail condition did that phone call break?', options: ['No inducement, threat or promise to persons acquainted with the facts: s.480(3)(c)', 'Attendance', 'None'], a: 0,
      why: 'Taught in Level 16. The Court can cancel bail under s.483(3).' },
    { from: 'ep11', keys: ['187-1'], lines: [{ who: 'munna', text: 'You held me for two days before showing me to a Magistrate!' }],
      q: 'Within how long must an arrested person be produced before a Magistrate?', options: ['Twenty-four hours, excluding the journey: s.58', 'Forty-eight hours', 'Seven days'], a: 0,
      why: 'Taught in Level 11 with s.187.' },
  ],
};

export const CLASSES = {
  arrest: {
    title: 'Sections 35 to 62: arrest',
    steps: [
      { board: { head: 'Arrest without warrant: s.35 (old 41)', lines: ['(a) cognizable offence in the officer\'s presence.', '(b) cognizable offence up to seven years: on complaint, credible information or reasonable suspicion, with reason to believe and necessity (to prevent further offence, for investigation, to prevent tampering, to secure attendance), reasons recorded.', '(c) cognizable offence over seven years: on credible information and reason to believe.', 'Non-cognizable: only with a warrant or a Magistrate\'s order (s.35(2)).'] },
        lines: ['Hello, Inspector! Section 35 is the old section 41. Arrest without a warrant is for cognizable offences. For a non-cognizable offence, you need a warrant or the Magistrate\'s order.', 'And for offences up to seven years, the officer must have reason to believe, and a real necessity, and must record his reasons. Arnesh Kumar, 2014.'] },
      { board: { head: 'Notice instead of arrest: s.35(3) to (7) (old 41A)', lines: ['Arrest not required? Issue a notice to appear (s.35(3)).', 'Comply and continue to comply: no arrest, unless reasons recorded (s.35(5)).', 'Fail to comply or refuse to identify himself: may be arrested (s.35(6)).', 'New, s.35(7): offence punishable with less than three years, and the person is infirm or above sixty: no arrest without prior permission of an officer not below DSP.'] },
        lines: ['Section 35 also absorbs the old 41A. If arrest is not needed, give a notice to appear. If he obeys, do not arrest him.', 'And a new protection: an infirm person, or one above sixty, accused of an offence under three years, needs a DSP\'s permission before arrest.'] },
      { book: '35-7', say: 'Open the book at section 35(7). There is no old section to compare.', ask: 'Open the book at s.35(7) BNSS.' },
      { board: { head: 'How the arrest is made', cols: [
          { title: 'Powers', lines: ['s.39 (42): refuses name and residence in a non-cognizable case: may be arrested', 's.40 (43): arrest by a private person: hand over to police within six hours (new)', 's.41 (44): arrest by a Magistrate', 's.43(3): handcuffs for habitual offenders, escapees, organised crime, terror, murder, rape and others (new)'] },
          { title: 'Rights', lines: ['s.38 (41D): meet an advocate during interrogation, not throughout', 's.47 (50): grounds of arrest and right to bail told', 's.48 (50A): a relative or friend informed; the designated police officer informed (new)', 's.58 (57): before a Magistrate within twenty-four hours'] }] },
        lines: ['A private person who arrests must hand over to the police within six hours now. And handcuffs, which the Supreme Court frowned on, are allowed by section 43(3) for listed kinds of accused, like one who escaped from custody.'] },
      { book: '43-3', say: 'Open the book at section 43(3). Read who may be handcuffed.', ask: 'Open the book at s.43(3) BNSS.' },
    ],
    check: [
      { q: 'Bhosale, sixty-five, is accused of an offence punishable with two years. What do you need before arresting him?', options: ['Prior permission of an officer not below DSP', 'Nothing', 'A High Court order'], a: 0, why: 's.35(7) BNSS.' },
      { q: 'Leela is accused of an offence up to seven years; arrest is not necessary. What do you do?', options: ['Issue a notice to appear under s.35(3)', 'Arrest her anyway', 'Close the case'], a: 0, why: 'Old s.41A.' },
    ],
  },
};

export const QUIZ = {
  four: [
    { q: 'Munna escaped from custody before. May the police handcuff him on arrest?', options: ['Yes, keeping in view the nature and gravity of the offence: s.43(3)', 'Never', 'Only with a Sessions Judge\'s order'], a: 0, why: 's.43(3) BNSS.' },
    { q: 'A shopkeeper catches the driver stealing files and holds him. Within how long must he hand him to the police?', options: ['Six hours', 'Twenty-four hours', 'No limit'], a: 0, why: 's.40(1) BNSS: "without unnecessary delay but within six hours".' },
    { q: 'Leela got a notice and has come every time. Can she be arrested now?', options: ['Not for that offence, unless reasons are recorded', 'Yes, any time', 'Only by a DSP'], a: 0, why: 's.35(5) BNSS.' },
    { q: 'Kaagaz\'s fake "warrant" named Deshmukh for a non-cognizable offence. Could the police arrest him without a real warrant?', options: ['No. Non-cognizable: only under a warrant or a Magistrate\'s order', 'Yes', 'Only at night'], a: 0, why: 's.35(2) BNSS.' },
  ],
};

export const ARGUE = {
  arrests: [
    { who: 'def', tag: 'old', right: false, say: 'The arrest of my client\'s brother was lawful. He is seventy, but the CrPC has no rule about age.',
      options: ['s.35(7) BNSS: offence under three years, above sixty: DSP\'s prior permission needed', 'Age is irrelevant', 'Only women are protected'], a: 0,
      why: 'New protection.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Handcuffing is always illegal. The Supreme Court said so long ago.',
      verdictWhy: 'The BNSS now lists when handcuffs may be used.',
      options: ['s.43(3): permitted for listed categories, keeping in view the nature and gravity of the offence', 'Always illegal', 'Always allowed'], a: 0,
      why: 'Escapees are one category.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The arrested man\'s lawyer may sit beside him through the whole interrogation.',
      options: ['s.38: he may meet an advocate during interrogation, though not throughout', 'Throughout', 'Never'], a: 0,
      why: 'Old s.41D.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Nobody told my client\'s wife where he was taken. But that is not the law\'s concern.',
      options: ['s.48: a relative or friend, and the designated police officer, must be informed', 'No duty', 'Only the lawyer'], a: 0,
      why: 'Old s.50A, with the designated officer added.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The accused refused to give his name and residence for a non-cognizable offence in the officer\'s presence, so the officer arrested him.',
      verdictWhy: 'Right. Section 39.',
      options: ['s.39: refusal of name and residence allows arrest', 's.35(7)', 's.43(3)'], a: 0,
      why: 'Old s.42.' },
  ],
};

export const WBW = {
  s357: {
    no: 's.35(7) BNSS', head: 'When police may arrest without warrant.',
    chunks: ['No arrest shall be made', 'without prior permission', 'of an officer not below the rank', 'of Deputy Superintendent of Police', 'in case of an offence', 'which is punishable for imprisonment', 'of less than three years', 'and such person is infirm', 'or is above sixty years of age.'],
    decoys: [
      { t: 'of less than seven years', why: 'A fake. Less than three years.' },
      { t: 'of Inspector of Police', why: 'A fake. Not below Deputy Superintendent.' },
      { t: 'or is above sixty-five years of age.', why: 'A fake. Sixty.' },
    ],
  },
};

export const GATES = [
  { q: 'Arrest without warrant: old 41 is new…', lanes: ['35', '41', '47'], a: 0 },
  { q: 'Notice to appear: old 41A is now in…', lanes: ['s.35', 's.36', 's.58'], a: 0 },
  { q: 'Private arrest: hand over within…', lanes: ['6 hours', '24 hours', '12 hours'], a: 0 },
  { q: 'Above 60, offence under 3 years: permission of…', lanes: ['DSP', 'SHO', 'Magistrate'], a: 0 },
  { q: 'Handcuffs for an escapee?', lanes: ['Allowed', 'Banned'], a: 0 },
  { q: 'Non-cognizable arrest needs…', lanes: ['Warrant or order', 'Nothing'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'arrest' },
  { t: 'quiz', key: 'four', place: 'city', cam: 'station', obj: 'Make each arrest lawfully', kicker: 'Four arrests', part: 'quiz' },
  { t: 'argue', key: 'arrests', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's357', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Arrest without warrant: s.35(1), (2) (old 41)', 'Cognizable offence in presence; up to seven years on complaint, information or suspicion with reason to believe and necessity, reasons recorded (Arnesh Kumar v. State of Bihar, 2014); over seven years on credible information. Non-cognizable: only with warrant or Magistrate\'s order.'],
  ['Notice: s.35(3) to (6) (old 41A)', 'Notice to appear where arrest not required; no arrest while he complies unless reasons recorded; failure to comply or to identify himself: may be arrested.'],
  ['Elderly and infirm: s.35(7) (new)', 'Offence punishable with less than three years, person infirm or above sixty: prior permission of an officer not below DSP.'],
  ['Other powers', 's.39 (42) refusal of name and residence; s.40 (43) private person, hand over within six hours; s.41 (44) Magistrate; s.43(3) handcuffs for listed categories (new).'],
  ['Rights', 's.38 (41D) advocate during interrogation; s.47 (50) grounds and right to bail; s.48 (50A) relative or friend and the designated police officer informed; s.58 (57) Magistrate within twenty-four hours.'],
];
