// Episode 4 — "Who Takes Cognizance?" — built from Class 4 of the BNSS series (competence to take cognizance:
// ss.210 to 213, with the irregularities in ss.506 and 507).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · kaagaz · munna · mag · cjm · pp · def · vidhi

export const EP = {
  id: 'ep4', num: 4, title: 'Who Takes Cognizance?',
  cls: 'Class 4: competence to take cognizance, transfer on the application of the accused, making over, the Court of Session, irregularities',
  sections: 's.210 (190) · s.211 (191) · s.212 (192) · s.213 (193) · ss.506, 507 (460, 461)',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.213 BNSS', sort: 'Three roads to cognizance (s.210(1))', class: 'Class break: cognizance', argue: "Arguments before the Chief Judicial Magistrate", bareact: 's.211 rebuilt word by word', chase: 'Sea link chase: the stamp van' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Stamp papers on the evening news', place: 'city',
    shots: [
      { cam: 'square', board: {
          head: 'BREAKING NEWS · forged stamp papers sold outside the court complex',
          list: ['A TV channel films Munna\'s men selling stamp papers with forged seals.', 'The bank files a fresh written complaint of facts before the Magistrate.', 'The police file their report in Munna\'s stamp case, by e-mail from the station.'] },
        lines: [
          { who: 'meera', text: 'Munna\'s men are back in business, selling stamp papers with forged seals right outside the court complex. A news channel caught them on camera.' },
          { who: 'meera', text: 'Now three different things will reach the courts. The bank\'s complaint, our police report, and the news itself. Each one reaches cognizance by a different door.' }] },
      { cam: 'arches', board: {
          head: 'Cognizance: the Magistrate applies his judicial mind to the offence',
          list: ['s.210(1)(a): upon receiving a <b>complaint</b> of facts, including one filed by a person authorised under a special law', 's.210(1)(b): upon a <b>police report</b>, submitted in any mode including electronic mode (new)', 's.210(1)(c): upon <b>information</b> from any person other than a police officer, or upon his <b>own knowledge</b>'],
          foot: 'Who may take it: any Magistrate of the first class, and a Magistrate of the second class specially empowered by the CJM (s.210(2)).' },
        lines: [
          { who: 'meera', text: 'Cognizance means the Magistrate applies his judicial mind to the offence. Section 210 gives him three doors: a complaint, a police report, and information or his own knowledge.' },
          { who: 'meera', text: 'Carry each paper through the arch of its door. The arches have new names today.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Another Magistrate, the same law', place: 'cjm',
    shots: [
      { cam: 'bench', board: {
          head: 'Sorted by the Chief Judicial Magistrate',
          list: ['Suo motu case (s.210(1)(c)): the accused objected under s.211, so the CJM named another Magistrate.', 'Police report case: the CJM took cognizance and made it over to a Magistrate subordinate to him (s.212(1)).', 'The second class Magistrate who took cognizance on a police report without being empowered: proceedings saved (s.506(e)), if done erroneously in good faith.'] },
        lines: [
          { who: 'cjm', text: 'The suo motu case is transferred under section 211 to the Magistrate I name. The police report case is made over under section 212. The proceedings on the police report stand, under section 506.' },
          { who: 'meera', text: 'And just as the order was read, the stamp van left the court compound with Munna\'s cousin at the wheel. Sea link again, Inspector.' }] },
    ],
  },
};

export const L = {
  amicusIntro: { who: 'cjm', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn213: { who: 'kaagaz', text: 'Send my stamp case straight to the Sessions Court. And good luck finding section 213. I have it in pieces in my pocket.' },
  read213: { who: 'vidhi', text: 'Section 213. Except as otherwise expressly provided by this Sanhita or by any other law for the time being in force, no Court of Session shall take cognizance of any offence as a Court of original jurisdiction unless the case has been committed to it by a Magistrate under this Sanhita.' },
  start: { who: 'meera', text: 'Justice Square. Carry each paper to its door of cognizance.' },
  courtIntro: { who: 'cjm', text: 'Several applications are before me about who took cognizance, and how. I will hear the Public Prosecutor and the defence.' },
  chaseGo: { who: 'meera', text: 'The stamp van is on the sea link. Answer each gate with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right lane. Close the gap.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. The van is pulling ahead.' },
  wbwAfter: { who: 'vidhi', text: 'Section 211 in full. When a Magistrate takes cognizance of an offence under clause (c) of sub-section (1) of section 210, the accused shall, before any evidence is taken, be informed that he is entitled to have the case inquired into or tried by another Magistrate, and if the accused or any of the accused, if there be more than one, objects to further proceedings before the Magistrate taking cognizance, the case shall be transferred to such other Magistrate as may be specified by the Chief Judicial Magistrate in this behalf.' },
};

export const CARDS = {
  doors: [
    { text: 'The bank\'s manager files a written complaint of the facts before the Magistrate.', to: 'complaint', why: 's.210(1)(a): a complaint of facts which constitute the offence.', hint: 'Who wrote it, and to whom?' },
    { text: 'An officer authorised under a special law files a complaint about forged revenue stamps.', to: 'complaint', why: 's.210(1)(a) now says "including any complaint filed by a person authorised under any special law".', hint: 'It is still a complaint.' },
    { text: 'The police report in Munna\'s case reaches the Magistrate by e-mail from the station.', to: 'fir', why: 's.210(1)(b): a police report "submitted in any mode including electronic mode".', hint: 'It came from the police.' },
    { text: 'The Magistrate watches the news and decides to act on what he saw.', to: 'knowledge', why: 's.210(1)(c): upon his own knowledge. This is suo motu cognizance.', hint: 'Nobody filed anything.' },
    { text: 'A shopkeeper, not a police officer, tells the Magistrate that forged stamps are being sold.', to: 'knowledge', why: 's.210(1)(c): information received from any person other than a police officer.', hint: 'Information from someone who is not police.' },
    { text: 'The investigating officer files the charge-sheet against Munna\'s seller.', to: 'fir', why: 'A charge-sheet is a police report: s.210(1)(b).', hint: 'Who filed it?' },
  ],
};

export const CLASSES = {
  cognizance: {
    title: 'Cognizance: who may take it, and what follows',
    steps: [
      { board: { head: 's.210 (old 190): cognizance of offences by Magistrates', cols: [
          { title: 'CrPC s.190', lines: ['(a) complaint of facts', '(b) police report of such facts', '(c) information from a non-police person, or own knowledge', 'Second class Magistrate if empowered by the CJM'] },
          { title: 'BNSS s.210', lines: ['(a) complaint of facts, including one by a person authorised under a special law', '(b) police report submitted in any mode, including electronic mode', '(c) the same as before', 'Second class Magistrate if empowered by the CJM'] }] },
        lines: ['Hello, Inspector. Cognizance is the moment a Magistrate applies his judicial mind to an offence. Section 210 lets any Magistrate of the first class do it, and a second class Magistrate only when the Chief Judicial Magistrate empowers him.', 'Two new phrases in the BNSS. A complaint by a person authorised under a special law, and a police report sent in any mode, including electronic mode.'] },
      { board: { head: 's.211 (old 191): the accused\'s right when cognizance is suo motu', lines: ['Only when cognizance is under s.210(1)(c).', 'The accused shall be told, before any evidence is taken, that he may have the case inquired into or tried by another Magistrate.', 'If he objects, the case shall be transferred to the Magistrate the CJM specifies.'] },
        lines: ['When a Magistrate acts on his own knowledge, the accused may fear he has already made up his mind. So section 211 says the accused must be told, before any evidence is taken, that he may have another Magistrate. If he objects, the Chief Judicial Magistrate names the new Magistrate.'] },
      { book: '211', say: 'Open the book at section 211. Compare it with the old section 191. Only the section number in it changed.', ask: 'Open the book at section 211 BNSS and compare it with section 191 CrPC.' },
      { board: { head: 'Making over (s.212, old 192) and the Court of Session (s.213, old 193)', lines: ['s.212(1): the CJM, after taking cognizance, may make over the case to a competent Magistrate subordinate to him.', 's.212(2): a first class Magistrate empowered by the CJM may make over to a Magistrate the CJM specifies by general or special order.', '"Marking": the class\'s word for sending a case on without taking cognizance. It is not in the Act.', 's.213: no Court of Session takes cognizance as a court of original jurisdiction unless the case is committed, except where the law expressly says so, as in s.222(2) and s.358.'] },
        lines: ['Making over comes after the Chief Judicial Magistrate has taken cognizance. Your teacher also used the word marking, for sending a case on without taking cognizance. That word is not in the Act. Treat it as court practice.', 'And the Court of Session does not take cognizance as a court of original jurisdiction unless the case is committed. Exceptions are only where the law expressly says so, like section 222(2) for defamation of high public functionaries, and section 358 for adding a person who appears to be guilty during the trial.'] },
      { board: { head: 'When the Magistrate was not empowered', cols: [
          { title: 's.506(e): proceedings stand', lines: ['Cognizance under s.210(1)(a) or (b)', 'By a Magistrate not empowered', 'Done erroneously in good faith', 'Not set aside merely because he was not empowered'] },
          { title: 's.507(k): proceedings void', lines: ['Cognizance under s.210(1)(c)', 'By a Magistrate not empowered', 'His proceedings shall be void'] }] },
        lines: ['Last, the irregularities. If a Magistrate who was not empowered takes cognizance on a complaint or a police report, erroneously in good faith, section 506 saves the proceedings. If he takes cognizance on his own knowledge without power, section 507 makes the proceedings void.', 'Your teacher added that a failure of justice can still upset the first kind. That idea comes from a different section, 511. Section 506 itself says only that the proceedings shall not be set aside merely because he was not empowered.'] },
      { board: { head: 'Cognizance on a complaint: hear the accused first (s.223(1), new proviso)', lines: ['First proviso to s.223(1): no cognizance of an offence on a complaint without giving the accused an opportunity of being heard.', 'The CrPC (old s.200) had no such step: the accused first appeared after process was issued.', 'Level 18 takes complaint cases in full.'] },
        lines: ['One more thing before court, Inspector. When the Magistrate takes cognizance on a complaint, the BNSS now says he must first give the accused an opportunity of being heard. That is the first proviso to section 223(1). The old section 200 had nothing like it.'] },
    ],
    check: [
      { q: 'A Magistrate takes cognizance on a police report. Must he tell the accused he may ask for another Magistrate?', options: ['No. s.211 applies only to cognizance under s.210(1)(c)', 'Yes, in every case', 'Only if the accused asks'], a: 0, why: 's.211 opens: "When a Magistrate takes cognizance of an offence under clause (c) of sub-section (1) of section 210".' },
      { q: 'A second class Magistrate, not empowered, takes cognizance suo motu. What happens to his proceedings?', options: ['They are void under s.507', 'They stand under s.506', 'They stand if the accused does not object'], a: 0, why: 's.507(k): "takes cognizance of an offence under clause (c) of sub-section (1) of section 210" ... "his proceedings shall be void".' },
    ],
  },
};

export const ARGUE = {
  cognizance: [
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate took cognizance on the police report. My client was never told he could ask for another Magistrate. The whole proceeding must fall under section 211.',
      options: ['Section 211 applies only when cognizance is taken under s.210(1)(c), on information or own knowledge', 'Section 211 applies to every police report', 'Section 213: only the Court of Session may decide this'], a: 0,
      why: 'The right to be informed and to seek another Magistrate arises only "When a Magistrate takes cognizance of an offence under clause (c) of sub-section (1) of section 210".' },
    { who: 'def', tag: 'old', right: false, say: 'The police report was sent to court by e-mail. Section 190 of the Code speaks of a police report, not an e-mail. Cognizance on it is bad.',
      options: ['Section 210(1)(b) BNSS: a police report submitted in any mode including electronic mode', 'E-mailed reports are never allowed', 'Only the CJM may read e-mails'], a: 0,
      why: 'The BNSS wording is "upon a police report of such facts submitted in any mode including electronic mode".' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The stamp racket is serious. The Court of Session should take cognizance of it straight away, without any committal.',
      verdictWhy: 'The prosecutor\'s zeal runs ahead of the section.',
      options: ['Section 213: no Court of Session shall take cognizance as a court of original jurisdiction unless the case has been committed to it, except where expressly provided', 'Section 212: the CJM sends it to Sessions', 'Any serious case goes straight to Sessions'], a: 0,
      why: 's.213 bars direct cognizance by the Court of Session "Except as otherwise expressly provided by this Sanhita or by any other law". Seriousness alone is not an exception.' },
    { who: 'def', tag: 'meaning', right: false, say: 'A second class Magistrate who was not empowered took cognizance on the police report. Every irregularity voids a proceeding. It must all be set aside.',
      options: ['Section 506(e): if done erroneously in good faith, the proceedings shall not be set aside merely on the ground of his not being so empowered', 'Section 507: every such proceeding is void', 'Section 211: the accused may object'], a: 0,
      why: 's.506(e) covers cognizance "under clause (a) or clause (b) of sub-section (1) of section 210". Only cognizance under clause (c) without power is void, under s.507(k).' },
    { who: 'pp', tag: 'correct', right: true, say: 'The Chief Judicial Magistrate has taken cognizance of the stamp case. He may now make it over for inquiry or trial to a competent Magistrate subordinate to him.',
      options: ['Section 212(1): any CJM may, after taking cognizance of an offence, make over the case for inquiry or trial to any competent Magistrate subordinate to him', 'Section 211: only on the accused\'s objection', 'Section 213: only the Court of Session can do this'], a: 0,
      why: 's.212(1) reads exactly so. Making over comes after cognizance.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Cognizance was taken suo motu. My client objects to this Magistrate, so he himself must choose which Magistrate gets the case.',
      options: ['Section 211: the case shall be transferred to such other Magistrate as may be specified by the Chief Judicial Magistrate', 'The accused picks the Magistrate', 'The same Magistrate goes on'], a: 0,
      why: 'Under s.211 the accused can object, but the Chief Judicial Magistrate specifies the new Magistrate.' },
  ],
};

export const WBW = {
  s213: {
    no: 's.213 BNSS', head: 'Cognizance of offences by Court of Session.',
    chunks: ['Except as otherwise', 'expressly provided', 'by this Sanhita', 'or by any other law', 'for the time being in force,', 'no Court of Session', 'shall take cognizance', 'of any offence', 'as a Court of original jurisdiction', 'unless the case', 'has been committed to it', 'by a Magistrate', 'under this Sanhita.'],
    decoys: [
      { t: 'by this Code', why: 'A fake. That is the old s.193 CrPC wording.' },
      { t: 'unless the High Court so directs', why: 'A fake. The condition is committal by a Magistrate.' },
      { t: 'by the Public Prosecutor', why: 'A fake. Committal is by a Magistrate.' },
    ],
  },
  s211: {
    no: 's.211 BNSS', head: 'Transfer on application of accused.',
    chunks: ['When a Magistrate', 'takes cognizance', 'of an offence', 'under clause (c)', 'of sub-section (1)', 'of section 210,', 'the accused shall,', 'before any evidence is taken,', 'be informed', 'that he is entitled', 'to have the case', 'inquired into or tried', 'by another Magistrate,', 'and if the accused', 'or any of the accused,', 'if there be more than one,', 'objects to further proceedings', 'before the Magistrate', 'taking cognizance,', 'the case shall be transferred', 'to such other Magistrate', 'as may be specified', 'by the Chief Judicial Magistrate', 'in this behalf.'],
    decoys: [
      { t: 'under clause (b)', why: 'A fake. Clause (b) is the police report. s.211 is about clause (c).' },
      { t: 'of section 190,', why: 'A fake. That is the old CrPC reference in s.191.' },
      { t: 'after the charge is framed,', why: 'A fake. The accused must be told "before any evidence is taken".' },
      { t: 'as the accused may choose', why: 'A fake. The Chief Judicial Magistrate specifies the Magistrate.' },
    ],
  },
};

export const GATES = [
  { q: 'Cognizance on a police report: which clause of s.210(1)?', lanes: ['(a)', '(b)', '(c)'], a: 1 },
  { q: 'Old CrPC number of s.211 (transfer on application of accused)?', lanes: ['s.190', 's.191', 's.192'], a: 1 },
  { q: 'A second class Magistrate may take cognizance only if empowered by…', lanes: ['The CJM', 'The SP', 'The accused'], a: 0 },
  { q: 'Cognizance suo motu by a Magistrate not empowered is…', lanes: ['Void', 'Saved'], a: 0, sub: ['s.507', 's.506'] },
  { q: 'The Court of Session takes cognizance as a court of original jurisdiction…', lanes: ['Only on committal', 'Always'], a: 0, sub: ['unless expressly provided', ''] },
  { q: 'Making over a case after cognizance: which section?', lanes: ['s.211', 's.212', 's.213'], a: 1 },
];

export const BEATS = [
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'cognizance' },
  { t: 'sort', key: 'doors', at: [0, 16.5, Math.PI], obj: 'Carry each paper through its door of cognizance', part: 'sort',
    labels: { fir: '(b) POLICE REPORT\nany mode, incl. electronic', complaint: '(a) COMPLAINT\nof facts', knowledge: '(c) INFORMATION\nor own knowledge' } },
  { t: 'argue', key: 'cognizance', place: 'cjm', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'cjm', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's213', place: 'cjm', cam: 'bench', part: 'bareact2', before: ['torn213'], after: ['read213'] },
  { t: 'wbw', key: 's211', place: 'cjm', cam: 'bench', part: 'bareact', after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Cognizance', 'The Magistrate applies his judicial mind to the offence. The class: after FIR, investigation and police report, the Magistrate takes cognizance.'],
  ['Who (s.210, old 190)', 'Any Magistrate of the first class; a Magistrate of the second class specially empowered by the CJM (s.210(2)).'],
  ['Three doors (s.210(1))', '(a) a complaint of facts, including one filed by a person authorised under any special law; (b) a police report, submitted in any mode including electronic mode; (c) information from any person other than a police officer, or the Magistrate\'s own knowledge (suo motu).'],
  ['Transfer on application of accused (s.211, old 191)', 'Only for cognizance under s.210(1)(c). The accused is told before any evidence is taken; if he objects, the case goes to the Magistrate the CJM specifies.'],
  ['Making over (s.212, old 192)', 'The CJM, after taking cognizance, may make over the case to a competent subordinate Magistrate; a first class Magistrate empowered by the CJM may make over to a Magistrate the CJM specifies by general or special order. "Marking" (sending a case on without cognizance) is the class\'s term for court practice, not a word in the Act.'],
  ['Court of Session (s.213, old 193)', 'No cognizance as a court of original jurisdiction unless the case is committed, except where expressly provided: e.g. s.222(2) (old 199(2)) and s.358 (old 319, proceeding against other persons who appear guilty). The class called s.358 "558".'],
  ['Irregularities (ss.506, 507; old 460, 461)', 'Cognizance under s.210(1)(a) or (b) by a Magistrate not empowered, erroneously in good faith: proceedings not set aside merely for that (s.506(e)). Cognizance under s.210(1)(c) by a Magistrate not empowered: proceedings void (s.507(k)). The class\'s "failure of justice" test belongs to s.511 (old 465), not s.506.'],
];
