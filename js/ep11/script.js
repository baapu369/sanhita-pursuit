// Episode 11 — "The Remand Clock" — built from Class 11 of the BNSS series (section 187: when the investigation
// cannot be completed in twenty-four hours; police and judicial custody; default bail).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · gopal · mag · pp · def · vidhi · kaagaz · sho

export const EP = {
  id: 'ep11', num: 11, title: 'The Remand Clock',
  cls: 'Class 11: section 187 in full: remand, police and judicial custody, fifteen days in parts, default bail at sixty or ninety days',
  sections: 's.187 (167) · s.58 (57)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'The remand calendar', class: 'Class break: section 187', argue: 'Arguments on remand', amicus: 'The amicus curiae', bareact: 's.187(3) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", deadline: 'The 24-hour deadline drive' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Twenty-four hours is not enough', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Gopal was arrested at two in the morning. By two tomorrow morning he must be before a Magistrate.' },
        { who: 'meera', text: 'And we have not even opened his phone. The investigation will not finish in twenty-four hours. So we go to the Magistrate under section 187, with the case diary.' }] },
      { cam: 'magBench', board: {
          head: 'Section 187 (old 167): the remand',
          list: ['Investigation cannot finish in the 24 hours of s.58: forward the accused to the nearest Magistrate with the case diary entries.', 'Custody up to <b>15 days in the whole, or in parts</b>, at any time in the first <b>40 days</b> (offences below ten years) or <b>60 days</b> (death, life, ten years or more).', 'Total detention: <b>60</b> or <b>90</b> days. Then bail, if he is prepared to furnish it: default bail.'],
          foot: 'The CrPC allowed police custody only in the first fifteen days (CBI v. Anupam Kulkarni, 1992). The BNSS says "in parts".' },
        lines: [
          { who: 'pp', text: 'My Lord, we seek fifteen days\' police custody. The accused forged warehouse receipts worth crores.' },
          { who: 'mag', text: 'Seven days now. If you need more, come back. The law now lets me give it in parts.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Day eighty-nine', place: 'city',
    shots: [
      { cam: 'magBench', lines: [
        { who: 'def', text: 'My Lord, sixty days are over. My client is entitled to default bail. Here is his surety!' },
        { who: 'meera', text: 'Sixty? He is accused of forging a valuable security. Section 338 carries life. The limit is ninety days.' },
        { who: 'kaagaz', text: 'Ninety, sixty. Count wrong once, madam, and Gopal walks out of that door.' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'The remand of Gopal Shinde is before me again. The defence wants him out. Let us hear the law.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with section 187.' },
  drillIntro: { who: 'vidhi', text: 'Drill, Inspector! Old numbers first.' },
  wbwBefore: { who: 'kaagaz', text: 'Ten years or more? The Code said "not less than ten years". You have torn your own section, Inspector!' },
  wbwAfter: { who: 'vidhi', text: 'Same meaning, plainer words. Ninety days where the offence is punishable with death, imprisonment for life or imprisonment for ten years or more. Sixty days for any other offence.' },
};

export const RECALL = {
  open: [
    { from: 'ep2', keys: ['58'], lines: [{ who: 'sho', text: 'Gopal was arrested in Thane. The nearest Magistrate who can try the case is in Mumbai.' }],
      q: 'Within what time must Gopal be produced, and before whom?', options: ['Within twenty-four hours, excluding the journey, before a Magistrate, whether having jurisdiction or not', 'Within forty-eight hours, before the trial court', 'Within a week, before the Sessions Judge'], a: 0,
      why: 's.58 BNSS (old 57): "whether having jurisdiction or not" is new.' },
    { from: 'ep10', keys: ['183-1'], lines: [{ who: 'def', text: 'Gopal\'s confession was recorded while he was in police custody, so it must be the police talking.' }],
      q: 'Gopal confessed before a Magistrate after the caution. What protects him if he had refused?', options: ['s.183(3): no police custody for a person unwilling to confess', 'Nothing', 's.187(5): second class Magistrates'], a: 0,
      why: 'The safeguard keeps the confession voluntary.' },
  ],
};

export const CLASSES = {
  remand: {
    title: 'Section 187: when twenty-four hours are not enough',
    steps: [
      { board: { head: 'The first production: s.187(1) and (2)', cols: [
          { title: 'Who forwards', lines: ['Officer in charge, or the investigating officer not below sub-inspector', 'Forthwith, with a copy of the case diary entries', 'To the nearest Magistrate (CrPC: Judicial Magistrate)'] },
          { title: 'What the Magistrate may do', lines: ['Irrespective of jurisdiction to try the case', 'Considering whether he is on bail or his bail is cancelled (new)', 'Custody not exceeding 15 days in the whole, or in parts', 'Or forward him to a Magistrate who has jurisdiction'] }] },
        lines: ['Hello, Inspector! Section 58 gives you twenty-four hours. Your teacher\'s rule: whatever the questions, he must be before a Magistrate inside that time. If the investigation cannot finish, section 187 takes over.', 'You forward him to the nearest Magistrate with the diary entries. The Magistrate may authorise custody for fifteen days in the whole. The BNSS adds two words that changed everything: or in parts.'] },
      { book: '187-1', say: 'Open the book at section 187(1). Find the Magistrate the CrPC named, and the one the BNSS names.', ask: 'Open the book at s.187(1) BNSS and compare it with s.167(1) CrPC.' },
      { board: { head: 'The calendar: s.187(2) and (3)', cols: [
          { title: 'Offence below ten years', lines: ['Total detention: 60 days', 'Police custody: any 15 days within the first 40', 'Then default bail'] },
          { title: 'Death, life, or ten years or more', lines: ['Total detention: 90 days', 'Police custody: any 15 days within the first 60', 'Then default bail'] }] },
        lines: ['Draw it as a calendar. If the offence is below ten years, sixty days in all, and the fifteen days of police custody can be taken at any time in the first forty. If the offence carries death, life, or ten years or more, ninety days in all, and the fifteen days in the first sixty.', 'On day sixty, or ninety, if the charge-sheet is not filed and he is ready to furnish bail, he must be released. That is default bail. Your teacher counted from the day of production; the Supreme Court in Kapil Wadhawan, 2023, said the day of the first remand is included.'] },
      { board: { head: 'Safeguards: s.187(4) to (6)', lines: ['Police custody only if the accused is produced in person, the first time and each time he is in police custody.', 'Judicial custody may be extended with him appearing in person or by audio-video electronic means.', 'A second class Magistrate not specially empowered may not authorise police custody.', 'No Judicial Magistrate available: an Executive Magistrate may authorise up to seven days, counted in the total.'] },
        lines: ['Police custody needs the accused in front of the Magistrate in person. Judicial custody can be extended over video. And if no Judicial Magistrate is available, an Executive Magistrate may give up to seven days, and those days count in the sixty or ninety.'] },
      { book: '187-2', say: 'Open the book at section 187(2) and (3). Find "in parts", and the old words that are gone.', ask: 'Open the book at s.187(2) and (3) BNSS and compare them with s.167(2) CrPC.' },
    ],
    check: [
      { q: 'Gopal is accused under s.338 BNS (forgery of a valuable security, life). By when may his fifteen days of police custody be taken?', options: ['Any time in the first sixty days', 'Only the first fifteen days', 'Any time in ninety days'], a: 0, why: 'Death, life or ten years or more: "initial ... sixty days out of detention period of ... ninety days".' },
      { q: 'What happens on day ninety if no charge-sheet is filed and Gopal offers bail?', options: ['He shall be released on bail: default bail', 'The Magistrate may extend custody', 'The case is closed'], a: 0, why: 's.187(3): "shall be released on bail if he is prepared to and does furnish bail".' },
    ],
  },
};

export const QUIZ = {
  calendar: [
    { q: 'Gopal was first remanded on 3 March. Offence: s.338 BNS, life. When does the ninety-day period end?', options: ['31 May', '1 June', '1 May'], a: 0, why: 'Counting 3 March as day one (Kapil Wadhawan), day ninety is 31 May. The charge-sheet must be in by then.' },
    { q: 'He had seven days\' police custody in March. May the police get eight more in April?', options: ['Yes, if within the first sixty days: fifteen in the whole, or in parts', 'No. Police custody ends after the first fifteen days', 'No. Seven days is the most'], a: 0, why: 'New in s.187(2). The old rule from Anupam Kulkarni is overtaken by the text.' },
    { q: 'For an offence of only s.316(3) BNS (seven years), what would the total limit be?', options: ['Sixty days', 'Ninety days', 'Thirty days'], a: 0, why: 'Seven years is not ten years or more.' },
    { q: 'The Magistrate wants to extend judicial custody. Must Gopal be brought from jail in person?', options: ['No. In person or by audio-video electronic means', 'Yes, always in person', 'Only by video'], a: 0, why: 's.187(4). Police custody, though, needs him in person.' },
  ],
};

export const ARGUE = {
  remand: [
    { who: 'def', tag: 'meaning', right: false, say: 'The main charge is breach of trust by a warehouse-keeper, seven years. So sixty days apply, and my client must get default bail today, day sixty-one.',
      options: ['s.187(3)(i): ninety days where the investigation relates to an offence punishable with death, life, or ten years or more; s.338 BNS is in the case', 'The main charge decides', 'Sixty days always'], a: 0,
      why: 'The investigation relates to forgery of a valuable security, punishable with life. Ninety days.' },
    { who: 'def', tag: 'old', right: false, say: 'Police custody can only be given in the first fifteen days after arrest. That is settled law: Anupam Kulkarni.',
      options: ['s.187(2) BNSS: fifteen days in the whole, or in parts, at any time during the initial forty or sixty days', 'Anupam Kulkarni still binds', 'Police custody is never allowed after day one'], a: 0,
      why: 'Anupam Kulkarni read the CrPC. The BNSS changed the words.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The charge-sheet will be late. The prosecution asks the Court to extend detention to one hundred and twenty days.',
      verdictWhy: 'Section 187 sets an outer limit.',
      options: ['s.187(3): no Magistrate shall authorise detention for a total period exceeding ninety or sixty days', 'The Magistrate may extend it on good grounds', 'Only the High Court may extend it'], a: 0,
      why: 'Only special laws, like the UAPA or the NDPS Act, allow longer.' },
    { who: 'def', tag: 'meaning', right: false, say: 'My client was produced on video from the police lock-up. The Magistrate gave seven more days of police custody. That is fine.',
      options: ['s.187(4): police custody only if the accused is produced in person', 'Video is always enough', 'No production is needed'], a: 0,
      why: 'Video is allowed for extending judicial custody, not police custody.' },
    { who: 'def', tag: 'correct', right: true, say: 'The Magistrate must consider whether my client is already on bail in another case, or whether his bail was cancelled, before authorising detention.',
      verdictWhy: 'The defence reads the new words correctly.',
      options: ['s.187(2): "after taking into consideration whether such person has not been released on bail or his bail has been cancelled"', 's.187(6): Executive Magistrate', 's.58: twenty-four hours'], a: 0,
      why: 'A new consideration in the BNSS.' },
  ],
};

export const WBW = {
  s1873: {
    no: 's.187(3) BNSS, the limits', head: 'Procedure when investigation cannot be completed in twenty-four hours.',
    chunks: ['no Magistrate shall authorise', 'the detention of the accused person', 'in custody under this sub-section', 'for a total period exceeding—', '(i) ninety days,', 'where the investigation relates', 'to an offence punishable with death,', 'imprisonment for life', 'or imprisonment for a term', 'of ten years or more;', '(ii) sixty days,', 'where the investigation relates', 'to any other offence,'],
    decoys: [
      { t: 'of more than ten years;', why: 'A fake. "Ten years or more", so ten itself is in.' },
      { t: '(i) one hundred and twenty days,', why: 'A fake. Ninety is the most under the BNSS.' },
      { t: 'otherwise than in the custody of the police,', why: 'A fake. Those old CrPC words are gone.' },
    ],
  },
};

export const DEADLINE = {
  intro: [{ who: 'meera', text: 'Gopal was arrested at two in the morning in Thane. Get him before the Magistrate inside twenty-four hours, with the diary.' }],
  hours: 24, start: 'Arrested in Thane at 2 AM',
  gates: [
    { q: 'Investigation can\'t finish in 24 hours. Which section?', lanes: ['187', '58', '35'], a: 0 },
    { q: 'Forward him to the nearest…', lanes: ['Magistrate', 'Sessions Judge', 'SP'], a: 0 },
    { q: 'With him, send a copy of the…', lanes: ['Case diary entries', 'FIR only', 'Nothing'], a: 0 },
    { q: 'Police custody needs him produced…', lanes: ['In person', 'By video', 'By letter'], a: 0 },
    { q: 'Offence carries life: total days…', lanes: ['90', '60', '120'], a: 0 },
  ],
  win: [{ who: 'mag', text: 'Produced in time, with the diary. Seven days\' police custody.' }],
  lose: [{ who: 'mag', text: 'He was held beyond twenty-four hours without an order. That is illegal detention. Release him.' }],
};

export const BEATS = [
  { t: 'recall', key: 'open', place: 'magCourt', cam: 'bench', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'remand' },
  { t: 'deadline' },
  { t: 'quiz', key: 'calendar', place: 'magCourt', cam: 'bench', obj: 'Keep the remand calendar right', kicker: 'The remand calendar', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'remand', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1873', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
];

export const DIARY = [
  ['When (s.187(1), old 167(1))', 'Arrested and detained; investigation cannot be completed within the 24 hours of s.58; grounds that the accusation is well-founded: the officer in charge or investigating officer (not below sub-inspector) forthwith sends the diary entries and forwards the accused to the nearest Magistrate (CrPC: Judicial Magistrate).'],
  ['Custody (s.187(2))', 'Irrespective of jurisdiction to try; NEW: considering whether he has not been released on bail or his bail has been cancelled; custody not exceeding fifteen days in the whole, or in parts (new), at any time during the initial forty or sixty days.'],
  ['Limits (s.187(3))', 'Ninety days: death, life, or imprisonment for ten years or more (CrPC: "not less than ten years"). Sixty days: any other offence. Then released on bail if he is prepared to and does furnish bail; deemed released under Chapter XXXV.'],
  ['Case law', 'CBI v. Anupam Kulkarni (1992): police custody only within the first fifteen days, under the CrPC. The BNSS allows it in parts within the first forty or sixty days. ED v. Kapil Wadhawan (2023): the day of the first remand is counted.'],
  ['Production (s.187(4), (5))', 'Police custody only when produced in person, first and every time; judicial custody extended in person or by audio-video. A second class Magistrate not specially empowered may not authorise police custody.'],
  ['No Judicial Magistrate (s.187(6))', 'An Executive Magistrate may authorise detention up to seven days in all, with reasons; then bail unless a competent Magistrate orders further detention; the days count in the limit.'],
  ['The offences matter', 'Breach of trust by a warehouse-keeper (s.316(3), seven years): sixty days. Forgery of a valuable security (s.338, life): ninety days. Count from the offences the investigation relates to.'],
];
