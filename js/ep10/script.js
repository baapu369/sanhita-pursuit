// Episode 10 — "On Record" — built from Class 10 of the BNSS series (statements and confessions before a
// Magistrate; medical examination of a rape victim; search by a police officer, and in another station's area).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · leela · gopal · mag · cjm · pp · def · vidhi · sho

export const EP = {
  id: 'ep10', num: 10, title: 'On Record',
  cls: 'Class 10: statements and confessions recorded by a Magistrate, medical examination of a rape victim, searches by the police',
  sections: 's.183 (164) · s.184 (164A) · s.185 (165) · s.186 (166)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'In the Magistrate\'s chamber', class: 'Class break: sections 183 to 186', argue: 'Arguments on the confession', amicus: 'The amicus curiae', bareact: 's.183(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Say it to a judge', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'leela', text: 'I wrote the receipts, madam. Gopal dictated them. Twelve hundred tonnes, and there was never a single bag.' },
        { who: 'meera', text: 'A forged warehouse receipt, used to get the bank\'s money. Forgery of a valuable security, section 338, carries life. Then the law says a Magistrate shall record your statement.' },
        { who: 'leela', text: 'Good. Then nobody can change my words later.' }] },
      { cam: 'magBench', board: {
          head: 'Before a Magistrate: s.183 (old 164)',
          list: ['<b>Who</b>: any Magistrate of the district where the information was registered, with or without jurisdiction (CrPC: any Metropolitan or Judicial Magistrate).', '<b>When</b>: during the investigation, or afterwards, before the inquiry or trial begins.', '<b>Confession</b>: warn him he need not confess, and that it may be used against him; satisfy yourself it is voluntary; record it as s.316 says, signed by both.', '<b>New</b>: for offences of ten years or more, life or death, the Magistrate shall record the statement of a witness the police bring.'],
          foot: 'May be recorded by audio-video means, in the presence of the accused person\'s advocate.' },
        lines: [
          { who: 'mag', text: 'Ms. Kadam, you are not bound to say anything to me. Whatever you say, I will write down exactly as you say it. Do you understand?' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The keeper breaks', place: 'city',
    shots: [
      { cam: 'magBench', lines: [
        { who: 'gopal', text: 'Saheb, I want to tell everything. Kaagaz paid me two lakh rupees for every receipt!' },
        { who: 'mag', text: 'Mr Shinde, you are not bound to confess. If you do, it may be used as evidence against you. Take time. Think. You are not in police custody while you think.' },
        { who: 'gopal', text: 'I have thought. Write it down.' },
        { who: 'sho', text: 'Madam! Kaagaz\'s men are clearing a godown in Thane. That is outside our station!' }] },
    ],
  },
};

export const L = {
  start: { who: 'meera', text: 'Take Leela Kadam to the Magistrate\'s chamber.' },
  courtIntro: { who: 'mag', text: 'The confession of Gopal Shinde, and the search of a godown in Thane, are challenged by Kaagaz\'s counsel. I will hear both sides.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, assist the Court on sections 183 and 185.' },
  drillIntro: { who: 'vidhi', text: 'Drill, Inspector! Old numbers first. Then what is new.' },
  wbwBefore: { who: 'kaagaz', text: 'The Magistrate who recorded Gopal\'s confession had no jurisdiction over my case. Torn! Worthless!' },
  wbwAfter: { who: 'vidhi', text: 'Section 183(1). Any Magistrate of the district in which the information has been registered may, whether or not he has jurisdiction in the case, record any confession or statement. Jurisdiction does not matter.' },
  chaseGo: { who: 'meera', text: 'The trucks are leaving the Thane godown! Answer each gate.' },
  chaseGood: { who: 'meera', text: 'Right lane!' },
  chaseHit: { who: 'meera', text: 'Wrong! They\'re slipping away.' },
};

export const RECALL = {
  open: [
    { from: 'ep9', keys: ['182'], lines: [{ who: 'def', text: 'Last week a policeman promised the watchman freedom. Who promised Gopal what, before this confession?' }],
      q: 'Which section bars a police officer from offering an inducement, threat or promise?', options: ['s.182(1) BNSS (old s.163)', 's.180(2)', 's.179(2)'], a: 0,
      why: 'And BSA s.22 makes a confession caused by one irrelevant.' },
    { from: 'ep7', keys: ['181'], lines: [{ who: 'meera', text: 'Leela already gave the police a statement. Why take her to a Magistrate at all?' }],
      q: 'Why is a statement before a Magistrate worth more than one to the police?', options: ['A police statement can only be used to contradict her; a Magistrate\'s record can also be used to corroborate her at the trial', 'They are worth the same', 'A police statement is substantive evidence'], a: 0,
      why: 's.181 limits police statements. A statement recorded under s.183 can corroborate (BSA s.160) or contradict (BSA s.148) the witness.' },
  ],
};

export const CLASSES = {
  record: {
    title: 'Sections 183 to 186: on record, and searches',
    steps: [
      { board: { head: 's.183 (old 164): who, when, how', cols: [
          { title: 'Who and when', lines: ['Any Magistrate of the district where the information was registered', 'Whether or not he has jurisdiction in the case', 'During investigation, or later, but before inquiry or trial begins', 'Never a police officer given a Magistrate\'s powers'] },
          { title: 'A confession', lines: ['Explain: not bound to confess; may be used as evidence', 'Record only if he believes it voluntary', 'If he refuses: no police custody', 'Recorded as s.316 (old 281) says, signed, with a memorandum'] }] },
        lines: ['Hello, Inspector! A statement or confession recorded by a Magistrate carries weight. So the law is strict about how. Any Magistrate of the district where the case was registered may record it, even if the case is not his.', 'Before a confession, he warns the person: you are not bound to confess, and it may be used against you. He questions him to be sure it is voluntary. If the person says no, he cannot be sent back to police custody.', 'Your teacher gave the landmark case: State of U.P. against Singhara Singh. When the law says a confession must be recorded in a particular way, it must be proved by that record, not by the Magistrate\'s oral word. Today that rule is section 94 of the Sakshya Adhiniyam, old 91.'] },
      { book: '183-1', say: 'Open the book at section 183(1). Compare who may record it, then and now.', ask: 'Open the book at s.183(1) BNSS and compare it with s.164(1) CrPC.' },
      { board: { head: 's.183(6): statements of victims, and of witnesses', lines: ['Victims of BNS ss.64 to 71, 74 to 79, 124: the Magistrate records the statement as soon as the police learn of the offence.', 'New: as far as practicable by a woman Magistrate; in her absence a male Magistrate in the presence of a woman.', 'New: in offences of ten years or more, life or death, the Magistrate shall record the statement of a witness the police bring.', 'Disabled persons: an interpreter or special educator; the statement videographed.'] },
        lines: ['Section 183(6) is about victims. For the sexual offences listed, the Magistrate records the victim\'s statement as soon as the police learn of it, as far as practicable by a woman Magistrate.', 'And a new proviso that matters to us. In offences punishable with ten years or more, or life, or death, the Magistrate shall record the statement of a witness the police bring to him. Forgery of a valuable security is life. Leela qualifies.'] },
      { board: { head: 's.184 (old 164A), s.185 (old 165), s.186 (old 166)', cols: [
          { title: 's.184: medical examination of a rape victim', lines: ['By a registered medical practitioner at a government or local authority hospital, or another if absent', 'With her consent, or of a person competent to consent for her', 'Within twenty-four hours of the information', 'New: the report sent to the investigating officer within seven days'] },
          { title: 'Searches', lines: ['s.185: grounds recorded in writing, now in the case diary, before the search; done in person if practicable; NEW: recorded by audio-video, preferably mobile phone', 'Copies of the records to the nearest Magistrate within forty-eight hours', 's.186: ask the officer of another station to search, or search there yourself if delay would lose the thing'] }] },
        lines: ['Section 184 sets the rules for the medical examination of a rape victim: a registered medical practitioner, with her consent, within twenty-four hours. New, the report must reach the investigating officer within seven days.', 'Section 185: an investigating officer may search without a warrant if he records his grounds first, now in the case diary, and the search is recorded on audio-video, preferably by mobile phone. And if the place is in another station\'s area, section 186: ask that station, or go yourself if delay would lose the evidence.'] },
      { book: '185', say: 'Open the book at section 185. Find the two new phrases.', ask: 'Open the book at s.185 BNSS and compare it with s.165 CrPC.' },
    ],
    check: [
      { q: 'Gopal refuses to confess after the Magistrate warns him. What can the Magistrate not do?', options: ['Authorise his detention in police custody', 'Send him to judicial custody', 'Record a statement later'], a: 0, why: 's.183(3), same as old s.164(3).' },
      { q: 'Why must the Magistrate record Leela\'s statement, once the police bring her?', options: ['The offence, forgery of a valuable security, is punishable with life: the new proviso to s.183(6)(a)', 'Every witness must be taken to a Magistrate', 'Because she is a woman'], a: 0, why: '"Offences punishable with imprisonment for ten years or more or with imprisonment for life or with death".' },
    ],
  },
};

export const QUIZ = {
  chamber: [
    { q: 'The Magistrate on duty is not the one who will try Kaagaz. May he record Leela\'s statement?', options: ['Yes. Any Magistrate of the district, whether or not he has jurisdiction in the case', 'No. Only the trial Magistrate', 'Only the CJM'], a: 0, why: 's.183(1).' },
    { q: 'Gopal wants to confess. What must the Magistrate tell him first?', options: ['That he is not bound to confess, and that it may be used as evidence against him', 'That he will get bail', 'That the police will be lenient'], a: 0, why: 's.183(2): the caution before any confession.' },
    { q: 'How is the confession written down?', options: ['As s.316 (old 281) provides for recording the examination of an accused, signed by him, with the Magistrate\'s memorandum', 'Any way the Magistrate likes', 'By the investigating officer'], a: 0, why: 's.183(4).' },
    { q: 'May the confession be video-recorded?', options: ['Yes, by audio-video means, in the presence of the accused person\'s advocate', 'Never', 'Only if the police ask'], a: 0, why: 'First proviso to s.183(1).' },
  ],
};

export const ARGUE = {
  record: [
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate who recorded the confession had no jurisdiction over this case. The confession is void.',
      options: ['s.183(1): any Magistrate of the district where the information was registered, whether or not he has jurisdiction in the case', 'Only the trial court can record a confession', 'Only the CJM can'], a: 0,
      why: 'The record is then forwarded to the Magistrate who will inquire into or try the case.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate can tell the Court what Gopal said. We will call him as a witness to repeat the confession.',
      options: ['Where the law requires the confession to be recorded in a set manner, it is proved by that record, not by oral evidence: State of U.P. v. Singhara Singh; BSA s.94', 'Oral evidence is always enough', 'The confession cannot be proved at all'], a: 0,
      why: 'Your teacher\'s landmark case: the procedure is the safeguard.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Gopal refused to confess on the first day. So the Magistrate rightly sent him back to police custody for two more days of questioning.',
      verdictWhy: 'That is the one thing the Magistrate may not do.',
      options: ['s.183(3): if he says he is not willing to confess, the Magistrate shall not authorise his detention in police custody', 'Police custody is fine', 'He must be released at once'], a: 0,
      why: 'Same as old s.164(3).' },
    { who: 'def', tag: 'meaning', right: false, say: 'The search of the godown was done without a warrant. It is illegal from top to bottom.',
      options: ['s.185(1): an investigating officer may search without a warrant, after recording his grounds in the case diary, if the thing cannot otherwise be got without undue delay', 'Every search needs a warrant', 'Only the SP may search'], a: 0,
      why: 'And under s.185 BNSS the search itself is recorded on audio-video.' },
    { who: 'def', tag: 'correct', right: true, say: 'The godown is in Thane, another station\'s area. The Inspector should have asked that station, unless delay would have lost the evidence.',
      verdictWhy: 'That is right. The Inspector must show why she could not wait.',
      options: ['s.186: require the officer of the other station to search, or search there yourself if delay may cause the thing to be removed or destroyed', 's.185(2): search in person', 's.183(1): statements by a Magistrate'], a: 0,
      why: 'The trucks were loading. The delay would have lost the stock, and she recorded that in writing.' },
  ],
};

export const WBW = {
  s1831: {
    no: 's.183(1) BNSS, opening words', head: 'Recording of confessions and statements.',
    chunks: ['Any Magistrate', 'of the District', 'in which the information', 'about commission of any offence', 'has been registered,', 'may,', 'whether or not', 'he has jurisdiction in the case,', 'record any confession', 'or statement made to him', 'in the course of an investigation'],
    decoys: [
      { t: 'Any Metropolitan Magistrate', why: 'A fake. Metropolitan Magistrates are gone in the BNSS.' },
      { t: 'only if he has jurisdiction,', why: 'A fake. "Whether or not he has jurisdiction in the case".' },
      { t: 'or any police officer', why: 'A fake. A police officer with a Magistrate\'s powers may not record a confession.' },
    ],
  },
};

export const GATES = [
  { q: 'A s.183 statement can be recorded before…', lanes: ['Inquiry or trial begins', 'Judgment', 'Appeal'], a: 0 },
  { q: 'Refused to confess? No…', lanes: ['Police custody', 'Bail', 'Lawyer'], a: 0 },
  { q: 'Confession recorded as in section…', lanes: ['316', '180', '94'], a: 0 },
  { q: 'Witness statement must be recorded for offences of…', lanes: ['10 years or more', '3 years', 'Any'], a: 0 },
  { q: 'A search by police is now recorded by…', lanes: ['Audio-video', 'A Magistrate', 'Nobody'], a: 0 },
  { q: 'Copies of search records reach the Magistrate within…', lanes: ['48 hours', '7 days', '24 hours'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'magCourt', cam: 'bench', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'record' },
  { t: 'quiz', key: 'chamber', place: 'magCourt', cam: 'bench', obj: 'Record it the way the law says', kicker: 'In the Magistrate\'s chamber', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'record', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1831', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Who records (s.183(1), old 164(1))', 'Any Magistrate of the District in which the information was registered, whether or not he has jurisdiction in the case (CrPC: any Metropolitan or Judicial Magistrate). During investigation or afterwards, before inquiry or trial. Not a police officer with a Magistrate\'s powers. Audio-video in the presence of the accused person\'s advocate.'],
  ['Confession safeguards (s.183(2) to (4))', 'Explain he is not bound to confess and that it may be used against him; record only if voluntary; if unwilling, no police custody; record as s.316 provides, signed, with the memorandum.'],
  ['State of U.P. v. Singhara Singh (1964)', 'A confession the law requires to be recorded in a set way must be proved by that record; the Magistrate\'s oral evidence of it is inadmissible. Now BSA s.94 (old IEA s.91). The class: a s.183 confession does not violate Article 20(3).'],
  ['Victims and witnesses (s.183(6))', 'Victims of BNS ss.64 to 71, 74 to 79, 124: statement recorded as soon as the police learn of it; as far as practicable by a woman Magistrate. NEW: in offences of ten years or more, life or death, the Magistrate shall record the statement of a witness brought by the police. Disabled persons: interpreter or special educator; videographed; may stand as examination-in-chief (BSA s.142).'],
  ['Medical examination (s.184, old 164A)', 'Registered medical practitioner, government or local authority hospital; with consent; within twenty-four hours; NEW: report to the investigating officer within seven days, who forwards it to the Magistrate with the s.193 report.'],
  ['Search by police (s.185, old 165)', 'Grounds recorded beforehand, now in the case diary; in person if practicable; NEW: recorded by audio-video, preferably mobile phone; copies of records to the nearest Magistrate immediately but not later than forty-eight hours.'],
  ['Another station\'s area (s.186, old 166)', 'Require that station\'s officer to search; or, if delay may cause the thing to be removed or destroyed, search there yourself, give notice, and send records to the Magistrate.'],
];
