// Episode 6 — "The FIR" — built from Class 6 of the BNSS series (s.173: zero FIR, e-FIR, women and disabled
// informants, copy of the FIR, preliminary enquiry, remedies when the police refuse).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · asha (Asha Patil, bank officer) · sho · mag · pp · def · vidhi · munna

export const EP = {
  id: 'ep6', num: 6, title: 'The FIR',
  cls: 'Class 6: offence and case, cognizable and non-cognizable, s.173 in full, remedies when the FIR is refused, cryptic information',
  sections: 's.173 (154) · s.175(3) (156(3)) · s.181 (162) · s.183(6) (164(5A)) · s.2(1)(g), (o)',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.173(1) BNSS, opening words', quiz: 'At the station desk', class: 'Class break: section 173', argue: 'Arguments on the FIR', bareact: 's.173(3) rebuilt word by word', chase: 'Sea link chase: the stalker' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Followed home', place: 'city',
    shots: [
      { cam: 'bankDoor', lines: [
        { who: 'asha', text: 'For three weeks a man has followed me from the bank to my home. He sends messages at night. Yesterday he was waiting at my gate.' },
        { who: 'meera', text: 'Asha Patil is the officer who first spotted Kaagaz\'s forged deposits. Now Munna\'s men are stalking her. Stalking is an offence under section 78 of the Bharatiya Nyaya Sanhita.' }] },
      { cam: 'station', board: {
          head: 'Offence or case? Cognizable or not?',
          list: ['An <b>offence</b> is the act the BNS defines: murder, theft, stalking.', 'A <b>case</b> is the proceeding about it. One transaction can hold many offences.', '<b>Cognizable</b>: police may arrest without warrant (s.2(1)(g)). <b>Non-cognizable</b>: no authority to arrest without warrant (s.2(1)(o)).', 'If even one offence in the case is cognizable, it is a cognizable case.'],
          foot: 'FIR for cognizable cases: s.173 BNSS (old s.154), Chapter XIII, ss.173 to 196 (old Chapter XII, ss.154 to 176).' },
        lines: [
          { who: 'meera', text: 'She lives in one police station\'s area, but the stalking happened near the bank, in another. She came to the nearest station. Will they register it? That is section 173.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The man at the gate', place: 'city',
    shots: [
      { cam: 'station', act: 'ashaAtStation', lines: [
        { who: 'asha', text: 'I have my copy of the FIR. Free of cost, the same day.' },
        { who: 'meera', text: 'And the stalker has just been spotted on a motorbike heading for the sea link. Let us end this.' }] },
    ],
  },
};

export const L = {
  amicusIntro: { who: 'mag', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn1731: { who: 'munna', text: 'Wrong station, madam. Go home. And that section 173 you keep quoting? I tore it off the notice board.' },
  read1731: { who: 'vidhi', text: 'Section 173(1), the opening words. Every information relating to the commission of a cognizable offence, irrespective of the area where the offence is committed, may be given orally or by electronic communication to an officer in charge of a police station.' },
  start: { who: 'meera', text: 'Walk Asha to the police station. Every step of section 173 matters now.' },
  courtIntro: { who: 'mag', text: 'Applications in the matters of Asha Patil and the depositors are before me. I will hear the Public Prosecutor and the defence.' },
  chaseGo: { who: 'meera', text: 'The stalker is on the sea link. Answer each gate with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right lane. Stay on him.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He slipped ahead.' },
  wbwAfter: { who: 'vidhi', text: 'Section 173(3), the opening words. Without prejudice to the provisions contained in section 175, on receipt of information relating to the commission of any cognizable offence, which is made punishable for three years or more but less than seven years, the officer in charge of the police station may with the prior permission from an officer not below the rank of Deputy Superintendent of Police, considering the nature and gravity of the offence, proceed to conduct preliminary enquiry within a period of fourteen days, or proceed with investigation when there exists a prima facie case.' },
};

export const CLASSES = {
  fir: {
    title: 'Section 173: the FIR, word by word',
    steps: [
      { board: { head: 's.173(1) (old 154(1))', cols: [
          { title: 'CrPC s.154(1)', lines: ['If given orally, reduced to writing, read over, signed', 'Substance entered in a book in the State Government\'s form', 'Woman officer for listed IPC offences'] },
          { title: 'BNSS s.173(1)', lines: ['"irrespective of the area where the offence is committed": zero FIR', 'Orally or by electronic communication', 'Electronic: taken on record on being signed within three days', 'Woman police officer or any woman officer for listed BNS offences'] }] },
        lines: ['Hello, Inspector. Section 173 starts with four powerful words: irrespective of the area. That is the zero FIR. The station records it even when the offence happened elsewhere, and numbers it zero for the station that has the area.', 'Information may now be given orally or by electronic communication. An electronic one is taken on record when the informant signs it, within three days.'] },
      { book: '173-1', say: 'Open the book at section 173(1). Mark every phrase the old section 154(1) did not have.', ask: 'Open the book at s.173(1) BNSS and compare it with s.154(1) CrPC.' },
      { board: { head: 'Women, disabled persons, and the copy', lines: ['Woman informant, offences under BNS ss.64 to 71, 74 to 79 or 124: recorded by a woman police officer or any woman officer.', 'If the person is temporarily or permanently mentally or physically disabled: recorded at her residence or a convenient place of her choice, with an interpreter or special educator, and videographed; statement recorded by a Magistrate under s.183(6)(a) as soon as possible.', 's.173(2): a copy, forthwith, free of cost, to the informant or the victim. The CrPC said only the informant.'] },
        lines: ['For a woman reporting stalking, which is section 78 of the Nyaya Sanhita, a woman police officer or any woman officer records the information. For a disabled person the police go to her, with an interpreter or special educator, and video the recording.', 'And the copy of the FIR goes free, at once, to the informant or the victim.'] },
      { board: { head: 's.173(3): preliminary enquiry (new) and s.173(4): when the police refuse', lines: ['Offence punishable for three years or more but less than seven years.', 'Prior permission of an officer not below the rank of Deputy Superintendent of Police.', 'Preliminary enquiry within fourteen days to see if a prima facie case exists, or proceed with investigation.', 's.173(4): refusal? Send the substance in writing and by post to the SP; failing which, apply to the Magistrate (s.175(3)).'] },
        lines: ['Section 173(3) is new. For an offence punishable for three years or more but less than seven, the officer may, with the prior permission of a Deputy Superintendent of Police, hold a preliminary enquiry within fourteen days. Seven years is not less than seven, so cheating under 318(4) does not qualify.', 'If the station refuses to record the FIR, first write to the Superintendent of Police by post. Only failing that, go to the Magistrate under section 175(3).'] },
      { book: '173-3', say: 'Open the book at section 173(3). The old Code had nothing like it.', ask: 'Open the book at s.173(3) BNSS. Note that the CrPC column is empty.' },
      { board: { head: 'Statements to the police: s.181 (old 162)', lines: ['A statement made to a police officer during investigation is not signed by its maker.', 'It cannot be used for any purpose at any inquiry or trial, except as the section allows.', 'Proviso to s.181(1): if the witness is called by the prosecution, the accused may use any part of it, duly proved, to contradict him under BSA s.148 (old IEA s.145); the prosecution may too, with the Court\'s permission.', 'Level 9 takes witness statements in full.'] },
        lines: ['Asha\'s statement to the police is not evidence of its truth, Inspector. Section 181, the old 162. But it is not useless either. If she says something different in court, the defence may use her police statement to contradict her, under section 148 of the Sakshya Adhiniyam. And the prosecution may, with the Court\'s permission.'] },
    ],
    check: [
      { q: 'A depositor reports criminal breach of trust under BNS 316(2), punishable up to five years. May the officer hold a preliminary enquiry?', options: ['Yes, with the prior permission of an officer not below the rank of DSP, within fourteen days', 'No, never', 'Yes, but only with the Magistrate\'s permission'], a: 0, why: 'Five years is "three years or more but less than seven years". s.173(3) allows a preliminary enquiry with the DSP\'s prior permission, within fourteen days.' },
      { q: 'The SHO refuses to record the FIR. What is the first remedy?', options: ['Send the substance in writing and by post to the Superintendent of Police (s.173(4))', 'Go straight to the High Court', 'File the same FIR again'], a: 0, why: 's.173(4), and only "failing which" an application to the Magistrate. The class: exhaust the executive remedy before the judicial one.' },
    ],
  },
};

export const QUIZ = {
  desk: [
    { q: 'Asha\'s stalking happened in another station\'s area. Must this station record it?', options: ['Yes. s.173(1) says "irrespective of the area where the offence is committed"', 'No. Send her to the right station', 'Only if the SP orders it'], a: 0, why: 'That is the zero FIR. It is recorded here and sent to the station with jurisdiction.' },
    { q: 'Asha speaks, and does not write. What must the officer do?', options: ['Reduce it to writing, read it over to her, and have her sign it', 'Record it on video only', 'Ask her to come back with a written complaint'], a: 0, why: 's.173(1)(i): "reduced to writing by him or under his direction, and be read over to the informant", then signed by the person giving it.' },
    { q: 'Who records the information of stalking given by a woman?', options: ['A woman police officer or any woman officer', 'The SHO himself', 'Any constable on duty'], a: 0, why: 'The first proviso to s.173(1) covers BNS s.78 among the listed offences.' },
    { q: 'Asha had first sent the complaint by e-mail at night. When must she sign it?', options: ['Within three days', 'Within fourteen days', 'There is no need to sign'], a: 0, why: 's.173(1)(ii): "taken on record by him on being signed within three days by the person giving it".' },
    { q: 'A caller says only "someone is lying near the bridge". What does the officer do?', options: ['Go to the spot, find out the facts, then record the FIR on detailed information', 'Register an FIR on the call as it is', 'Ignore it'], a: 0, why: 'The class: cryptic or incomplete information is not an FIR. Investigation can even begin before the FIR is recorded.' },
  ],
};

export const ARGUE = {
  fir: [
    { who: 'def', tag: 'meaning', right: false, say: 'The offence, if any, happened near the bank, in another station\'s area. This station had no jurisdiction to record the FIR. It must be quashed.',
      options: ['Section 173(1): information may be given irrespective of the area where the offence is committed', 'Only the station with jurisdiction may record it', 'Only the SP may record it'], a: 0,
      why: 'The BNSS writes the zero FIR into the law: "irrespective of the area where the offence is committed".' },
    { who: 'def', tag: 'old', right: false, say: 'Under section 154(2) of the Code, the copy of the FIR goes only to the informant. The victim has no right to a copy.',
      options: ['Section 173(2) BNSS: a copy shall be given forthwith, free of cost, to the informant or the victim', 'Section 154(2) still governs', 'Copies are given only by the court'], a: 0,
      why: 'The BNSS added "or the victim".' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Cheating under section 318(4) carries seven years. So the officer may first hold a fourteen-day preliminary enquiry with the Deputy Superintendent\'s permission.',
      verdictWhy: 'Seven years is not "less than seven years".',
      options: ['Section 173(3) covers offences punishable for three years or more but less than seven years. Seven-year offences are outside it', 'Every cheating case gets a preliminary enquiry', 'Preliminary enquiry is only for offences under three years'], a: 0,
      why: 'The words are "three years or more but less than seven years". BNS 318(4) carries up to seven years, so it is outside s.173(3).' },
    { who: 'def', tag: 'meaning', right: false, say: 'The complaint came by e-mail and was not signed when it was sent. There is no FIR in law.',
      options: ['Section 173(1)(ii): electronic information is taken on record on being signed within three days by the person giving it', 'An e-mail can never be an FIR', 'Only an oral complaint is an FIR'], a: 0,
      why: 'The law expects the signature within three days. Asha signed on the second day.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'What Asha told the police during the investigation has zero value. The defence cannot use it for any purpose at all.',
      verdictWhy: 'Your teacher said the same, but the proviso to s.181 says otherwise.',
      options: ['Proviso to s.181(1): the accused may use it, and the prosecution with the Court\'s permission, to contradict the witness under s.148 of the Bharatiya Sakshya Adhiniyam', 'Police statements can never be used', 'They are substantive evidence'], a: 0,
      why: 'Statements to police are not signed and are not evidence of their truth, but s.181(1) lets "any part of his statement, if duly proved" be "used by the accused, and with the permission of the Court, by the prosecution, to contradict such witness".' },
    { who: 'def', tag: 'correct', right: true, say: 'The depositors came straight to this Court under section 175(3) without first sending their information to the Superintendent of Police. The application is premature.',
      verdictWhy: 'Sometimes the defence is right. Admit it, and fix the process.',
      options: ['Section 173(4) gives a remedy before the SP "failing which" the Magistrate may be approached, and s.175(3) needs an affidavit made under s.173(4)', 'Section 173(2): copy of the FIR', 'Section 211: transfer of the case'], a: 0,
      why: 'The executive remedy comes first. s.175(3) acts on "the application supported by an affidavit made under sub-section (4) of section 173".' },
  ],
};

export const WBW = {
  s1731: {
    no: 's.173(1) BNSS, opening words', head: 'Information in cognizable cases.',
    chunks: ['Every information', 'relating to the commission', 'of a cognizable offence,', 'irrespective of the area', 'where the offence is committed,', 'may be given', 'orally', 'or by electronic communication', 'to an officer in charge', 'of a police station,'],
    decoys: [
      { t: 'within the local limits of the station,', why: 'A fake. The BNSS says "irrespective of the area": the zero FIR.' },
      { t: 'only in writing', why: 'A fake. It may be given orally or by electronic communication.' },
      { t: 'of a non-cognizable offence,', why: 'A fake. s.173 is for cognizable offences.' },
    ],
  },
  s1733: {
    no: 's.173(3) BNSS', head: 'Information in cognizable cases.',
    chunks: ['on receipt of information', 'relating to the commission', 'of any cognizable offence,', 'which is made punishable', 'for three years or more', 'but less than seven years,', 'the officer in charge', 'of the police station', 'may with the prior permission', 'from an officer', 'not below the rank of', 'Deputy Superintendent of Police,', 'considering the nature', 'and gravity of the offence,', 'proceed to conduct', 'preliminary enquiry', 'within a period', 'of fourteen days;'],
    decoys: [
      { t: 'but not more than seven years,', why: 'A fake. The Act says "less than seven years". Seven-year offences are outside.' },
      { t: 'with the permission of the Magistrate,', why: 'A fake. Permission comes from a police officer not below the rank of DSP.' },
      { t: 'of seven days;', why: 'A fake. The period is fourteen days.' },
      { t: 'non-cognizable offence,', why: 'A fake. s.173 is about cognizable offences.' },
    ],
  },
};

export const GATES = [
  { q: 'Zero FIR comes from which words in s.173(1)?', lanes: ['Irrespective of area', 'Forthwith'], a: 0 },
  { q: 'An e-FIR must be signed within…', lanes: ['3 days', '14 days', '7 days'], a: 0 },
  { q: 'Preliminary enquiry is for offences punishable…', lanes: ['3 to <7 years', '7 years +', '<3 years'], a: 0 },
  { q: 'Who permits the preliminary enquiry?', lanes: ['DSP or above', 'Magistrate', 'Constable'], a: 0 },
  { q: 'A free copy of the FIR goes to…', lanes: ['Informant/victim', 'Accused', 'Only informant'], a: 0 },
  { q: 'FIR refused: the first remedy is the…', lanes: ['SP, by post', 'High Court', 'Magistrate'], a: 0 },
];

export const BEATS = [
  { t: 'film', key: 'f1' },
  { t: 'walk', at: [-5.5, 24, Math.PI / 2], obj: 'Walk Asha to the police station', line: 'start', follow: 'asha', followAt: [-6.5, 24.5], ring: [7.6, 17, 'Police station', 0xff6b6b] },
  { t: 'class', key: 'fir' },
  { t: 'quiz', key: 'desk', place: 'city', cam: 'station', obj: 'Record the information correctly', kicker: 'At the station desk', part: 'quiz' },
  { t: 'wbw', key: 's1731', place: 'city', cam: 'station', part: 'bareact2', act: 'munnaLurk', before: ['torn1731'], after: ['read1731'] },
  { t: 'argue', key: 'fir', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1733', place: 'magCourt', cam: 'bench', part: 'bareact', after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Offence and case', 'An offence is the act the BNS defines. A case is the proceeding about it. If any one offence in a case is cognizable, it is a cognizable case.'],
  ['Cognizable and non-cognizable (s.2(1)(g), (o))', 'Cognizable: a police officer may, under the First Schedule or any other law, arrest without warrant. Non-cognizable: no authority to arrest without warrant.'],
  ['s.173(1) (old 154(1))', 'Every information about a cognizable offence, irrespective of the area where the offence is committed (zero FIR), may be given orally or by electronic communication. Oral: reduced to writing, read over, signed. Electronic: taken on record on being signed within three days. Substance entered in a book in the State Government\'s form.'],
  ['Women and disabled persons (provisos to s.173(1))', 'Woman informant, BNS ss.64 to 71, 74 to 79, 124: recorded by a woman police officer or any woman officer. Disabled person: at the residence or a convenient place of choice, with an interpreter or special educator, videographed, and statement recorded by a Magistrate under s.183(6)(a) as soon as possible. A s.183 statement of such a person can be treated as examination-in-chief (s.183(6)(b)).'],
  ['Copy (s.173(2), old 154(2))', 'Forthwith, free of cost, to the informant or the victim (CrPC: the informant).'],
  ['Preliminary enquiry (s.173(3), new)', 'Offence punishable for three years or more but less than seven years; prior permission of an officer not below the rank of DSP; within fourteen days; or proceed with investigation if a prima facie case exists. The class said "more than 3"; the Act says "three years or more".'],
  ['Remedies (s.173(4), s.175(3))', 'Executive first: send the substance in writing and by post to the SP, who investigates or directs investigation. Failing which, judicial: application to the Magistrate under s.175(3), supported by an affidavit.'],
  ['Cryptic information', 'Incomplete information (a phone call with no details) is not an FIR. The police go to the spot, gather detailed information, then record the FIR. Investigation does not depend on the FIR being lodged first.'],
  ['Statements to police (s.181, old 162)', 'Not signed, and not usable for any purpose except as the section allows: the accused (and the prosecution with the Court\'s permission) may use them to contradict a witness under s.148 BSA. The class said they have "zero value" and cannot contradict; the proviso says otherwise.'],
];
