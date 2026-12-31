// Episode 8 — "The Empty Warehouse" — built from Class 8 of the BNSS series (procedure of investigation:
// non-cognizable information, the police power to investigate, the occurrence report, forensics).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · desh (Mr Deshmukh, Sahyadri Bank) · gopal (Gopal Shinde, warehouse-keeper) · sho · mag · pp · def · vidhi · kaagaz

export const EP = {
  id: 'ep8', num: 8, title: 'The Empty Warehouse',
  cls: 'Class 8: non-cognizable information, the power to investigate, the occurrence report, forensics in serious cases',
  sections: 's.174 (155) · s.175 (156) · s.176 (157) · s.2(1)(h) Explanation',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'At the station: which way in?', class: 'Class break: sections 174 to 176', argue: 'Arguments on the investigation', amicus: 'The amicus curiae', bareact: 's.176(3) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Gopal's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Two complaints, one warehouse', place: 'city',
    shots: [
      { cam: 'bankDoor', lines: [
        { who: 'desh', text: 'Inspector, Kaagaz pledged rice to us. Twelve hundred tonnes, in the Meghdoot warehouse at Bhiwandi. We went to inspect it this morning. It is empty!' },
        { who: 'meera', text: 'Empty? Who holds the keys?' },
        { who: 'desh', text: 'Gopal Shinde, the warehouse-keeper. He signed a receipt for every bag. And now he says he never had them.' }] },
      { cam: 'station', board: {
          head: 'Two complaints reach the same station',
          list: ['A neighbour says Gopal\'s truck broke his gate: <b>mischief</b> of small value, <b>non-cognizable</b>. That is s.174 (old 155).', 'The bank says the pledged stock is gone: breach of trust by a warehouse-keeper, s.316(3) BNS (old 407), up to <b>seven years</b>, <b>cognizable</b>. That is s.175 (old 156).', 'If one case holds both, it is a cognizable case: s.174(4).'],
          foot: 'Section 176 (old 157) then tells the officer what to do first.' },
        lines: [
          { who: 'sho', text: 'Two papers on my desk, madam. The broken gate, and the empty warehouse. Do I treat them the same way?' },
          { who: 'meera', text: 'No, Pawar! One you may not even touch without a Magistrate\'s order. The other you start on tonight.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The keeper runs', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'gopal', text: 'Madam, I only kept the keys! The bags left on Kaagaz-bhai\'s trucks. Was I supposed to stop them?' },
        { who: 'meera', text: 'You were entrusted with that property, Gopal. As a warehouse-keeper. Section 316(3) was written for exactly you.' },
        { who: 'sho', text: 'Madam! His cousin\'s car just left the yard. Gopal\'s ledger is in the back seat!' }] },
    ],
  },
};

export const L = {
  recallIntro: { who: 'meera', text: 'Before we go to Bhiwandi, two things from our earlier cases. Kaagaz\'s lawyers will try them again.' },
  start: { who: 'meera', text: 'Walk Mr Deshmukh to the police station. Two complaints, two different routes.' },
  courtIntro: { who: 'mag', text: 'The investigation into the Meghdoot warehouse is before me. Counsel for Gopal Shinde says it was illegal from the start. I will hear both sides.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, as amicus curiae, help the Court with sections 174 to 176.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill, Inspector! Old numbers first, then what changed. Ready?' },
  wbwBefore: { who: 'gopal', text: 'Forensic team? Video? For a few rice bags? Show me where the law says so!' },
  wbwAfter: { who: 'vidhi', text: 'Section 176(3). For an offence punishable for seven years or more, the officer shall cause the forensic expert to visit the crime scene, and video the process. Breach of trust by a warehouse-keeper carries seven years. So the team goes.' },
  chaseGo: { who: 'meera', text: 'The ledger is in that car! Answer each gate with the right lane.' },
  chaseGood: { who: 'meera', text: 'Right lane! We\'re closing in.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He pulled away.' },
};

export const RECALL = {
  open: [
    { from: 'ep6', keys: ['173-3'], lines: [{ who: 'def', text: 'My client\'s offence carries seven years. Surely the police must first hold a fourteen-day preliminary enquiry?' }],
      q: 'Breach of trust by a warehouse-keeper carries up to seven years. Is a preliminary enquiry under s.173(3) open?', options: ['No. s.173(3) is for three years or more but less than seven', 'Yes, always, with the DSP\'s permission', 'Yes, but only with the Magistrate\'s order'], a: 0,
      why: 'Seven years is not "less than seven years". The FIR must be registered.' },
    { from: 'ep6', keys: ['173-1'], lines: [{ who: 'gopal', text: 'The warehouse is in Bhiwandi. Why is a Mumbai station writing this down?' }],
      q: 'Can the Mumbai station record the bank\'s information about a warehouse in Bhiwandi?', options: ['Yes. s.173(1): irrespective of the area where the offence is committed', 'No. Only the Bhiwandi station can', 'Only with the SP\'s order'], a: 0,
      why: 'The zero FIR. It is recorded and sent to the station that has the area.' },
  ],
};

export const CLASSES = {
  invest: {
    title: 'Sections 174 to 176: how an investigation begins',
    steps: [
      { board: { head: 'Non-cognizable information: s.174 (old 155)', cols: [
          { title: 'At the station', lines: ['Enter the substance in a book (the NCR)', 'Refer the informant to the Magistrate', 'NEW: forward the daily diary report of all such cases fortnightly to the Magistrate'] },
          { title: 'Investigation', lines: ['Only on the order of a Magistrate who can try or commit the case: s.174(2)', 'With that order, all the powers of a cognizable case, except arrest without warrant: s.174(3)', 'One cognizable offence in the case makes it a cognizable case: s.174(4)'] }] },
        lines: ['Hello, Inspector! A non-cognizable offence is the less serious kind. The officer writes its substance in a book, the NCR, and sends the informant to the Magistrate. New in the BNSS: he also sends the daily diary of all such cases to the Magistrate every fortnight.', 'The police cannot investigate it on their own. They need the order of a Magistrate who can try the case or commit it. With that order they get every power of a cognizable case, except one. Which one? Arrest without warrant.', 'Your teacher asked: what if the police investigate a non-cognizable case without the order? She called it an irregularity, and curable. And the Explanation to section 2(1)(h) adds: the police report in such a case is treated as a complaint, and the officer as the complainant.'] },
      { book: '174', say: 'Open the book at section 174. Find the clause the old section 155 did not have.', ask: 'Open the book at s.174 BNSS and compare it with s.155 CrPC.' },
      { board: { head: 'Cognizable cases: s.175 (old 156)', lines: ['The officer in charge investigates without a Magistrate\'s order: s.175(1).', 'NEW proviso: considering the nature and gravity of the offence, the SP may require a DSP to investigate.', 'No proceeding is called in question because the officer was not empowered: s.175(2).', 's.175(3): the Magistrate orders investigation on an application with an affidavit (Level 1).', 'NEW s.175(4): complaint against a public servant about his official duty: a report from his superior officer, and his own account, first.'] },
        lines: ['For a cognizable case the police do not wait. Serious offence, so the investigation starts without anyone\'s order. And no one can stop it later by saying this officer had no power.', 'Two things are new. The Superintendent may hand a grave case to a Deputy Superintendent. And if someone complains to the Magistrate against a public servant for something done in his official duty, the Magistrate first gets a report from that officer\'s superior and hears the officer\'s own side.'] },
      { board: { head: 'What the officer does first: s.176 (old 157)', cols: [
          { title: 'Forthwith', lines: ['Send a report to the Magistrate: the occurrence report', 'Go to the spot, or send a subordinate', 'Investigate, and if needed, take steps to arrest'] },
          { title: 'New in the BNSS', lines: ['Rape victim\'s statement may also be recorded by audio-video means, including a mobile phone', 'Daily diary report fortnightly to the Magistrate where the officer does not go to the spot', 's.176(3): offences punishable for seven years or more: forensic expert at the scene, and video of the process'] }] },
        lines: ['Section 176 says forthwith. The officer sends the occurrence report to the Magistrate at once. Your teacher was clear: delay is not fatal, but it must be explained, or the evidence loses weight.', 'And the big change. For an offence punishable with seven years or more, a forensic expert must visit the scene, and the process is videographed, even on a mobile phone. Breach of trust by a warehouse-keeper carries seven years. So the forensic van goes to Bhiwandi.'] },
      { book: '176-3', say: 'Open the book at section 176(3). The old Code had no forensic rule at all.', ask: 'Open the book at s.176(3) BNSS. Note the empty CrPC column.' },
    ],
    check: [
      { q: 'The police investigated the broken-gate mischief without any Magistrate\'s order. What does the Explanation to s.2(1)(h) do with their report?', options: ['Treats it as a complaint, with the officer as the complainant', 'Makes it void', 'Turns it into an FIR'], a: 0, why: 'A police report that discloses a non-cognizable offence after investigation is deemed a complaint.' },
      { q: 'Which offence makes s.176(3) bring a forensic expert to the scene?', options: ['One punishable for seven years or more', 'Any cognizable offence', 'Only murder'], a: 0, why: 'The words are "made punishable for seven years or more".' },
    ],
  },
};

export const QUIZ = {
  desk: [
    { q: 'The neighbour reports that Gopal\'s truck broke his gate. Mischief of small value, non-cognizable. What does the officer do?', options: ['Enter it in the book and refer him to the Magistrate', 'Register an FIR and investigate', 'Arrest Gopal'], a: 0, why: 's.174(1): enter the substance in the book, refer the informant to the Magistrate.' },
    { q: 'The Magistrate orders the police to investigate the gate case. Can they arrest Gopal without a warrant for it?', options: ['No. s.174(3) gives every power except arrest without warrant', 'Yes. The order gives every power', 'Only with the SP\'s permission'], a: 0, why: '"except the power to arrest without warrant".' },
    { q: 'The bank\'s case and the neighbour\'s case are joined in one case. How is it treated?', options: ['As a cognizable case, because one offence is cognizable', 'As non-cognizable throughout', 'It must be split in two'], a: 0, why: 's.174(4): at least one cognizable offence, so the case is deemed cognizable.' },
    { q: 'The empty warehouse: breach of trust by a warehouse-keeper. What does the officer send the Magistrate first?', options: ['A report forthwith, the occurrence report', 'Nothing until the charge-sheet', 'A request for permission to investigate'], a: 0, why: 's.176(1): "he shall forthwith send a report of the same to a Magistrate".' },
  ],
};

export const ARGUE = {
  invest: [
    { who: 'def', tag: 'meaning', right: false, say: 'The officer who took up this case was from the wrong station. Every step of his investigation is void.',
      options: ['s.175(2): no proceeding shall be called in question because the officer was not empowered to investigate', 'Only the station with the area may investigate', 'The investigation must start again'], a: 0,
      why: 'Section 175(2) protects the investigation from exactly this objection.' },
    { who: 'def', tag: 'old', right: false, say: 'The occurrence report reached the Magistrate four days late. Under the Code, that kills the prosecution.',
      options: ['Delay in the s.176 report must be explained; it goes to weight, not to the root of the case', 'Any delay is fatal', 'The report is optional'], a: 0,
      why: 'Your teacher: "forthwith" matters, and the delay must be explained, but it does not by itself destroy the case.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The neighbour\'s case is non-cognizable, but the police may arrest Gopal for it without a warrant now that the Magistrate has ordered investigation.',
      verdictWhy: 'The order gives every power but one.',
      options: ['s.174(3): the same powers as in a cognizable case, except the power to arrest without warrant', 'The order gives the power to arrest', 'Arrest needs only the SP\'s nod'], a: 0,
      why: 'The words in brackets: "(except the power to arrest without warrant)".' },
    { who: 'def', tag: 'meaning', right: false, say: 'This is a rice-bag dispute. There was no need to send a forensic team and film the warehouse. The evidence they collected must be thrown out.',
      options: ['s.176(3): for an offence punishable for seven years or more, the forensic expert visits the scene and the process is videographed', 'Forensics are only for murder', 'Video is never allowed'], a: 0,
      why: 'Breach of trust by a warehouse-keeper, s.316(3) BNS, carries up to seven years. That is "seven years or more".' },
    { who: 'def', tag: 'correct', right: true, say: 'Gopal\'s complaint says the Sub-Inspector slapped him during the visit. Before ordering investigation against that officer, the Court must have his superior\'s report and his own account.',
      verdictWhy: 'This time the defence reads s.175(4) correctly.',
      options: ['s.175(4): a report from the superior officer, and consideration of the public servant\'s assertions, first', 's.174(2): the Magistrate\'s order for a non-cognizable case', 's.176(1): the occurrence report'], a: 0,
      why: 'New in the BNSS. It protects public servants from complaints about their official duties without first hearing them.' },
  ],
};

export const WBW = {
  s1763: {
    no: 's.176(3) BNSS', head: 'Procedure for investigation.',
    chunks: ['On receipt of every information', 'relating to the commission', 'of an offence', 'which is made punishable', 'for seven years or more,', 'the officer in charge', 'of a police station', 'shall,', 'cause the forensic expert', 'to visit the crime scene', 'to collect forensic evidence', 'in the offence', 'and also cause videography', 'of the process', 'on mobile phone', 'or any other electronic device'],
    decoys: [
      { t: 'for more than seven years,', why: 'A fake. The words are "seven years or more", so seven itself is in.' },
      { t: 'may, if he thinks fit,', why: 'A fake. The officer "shall" cause the expert to visit.' },
      { t: 'with the permission of the Magistrate', why: 'A fake. No permission is needed.' },
      { t: 'a cognizable offence of murder', why: 'A fake. It is any offence punishable for seven years or more.' },
    ],
  },
};

export const GATES = [
  { q: 'Non-cognizable information goes into…', lanes: ['A book (NCR)', 'An FIR'], a: 0 },
  { q: 'Investigating a non-cognizable case needs…', lanes: ['Magistrate\'s order', 'SP\'s order', 'Nothing'], a: 0 },
  { q: 'With that order, the police cannot…', lanes: ['Arrest without warrant', 'Search', 'Record statements'], a: 0 },
  { q: 'One cognizable offence in the case makes it…', lanes: ['Cognizable', 'Non-cognizable'], a: 0 },
  { q: 'The occurrence report goes to the Magistrate…', lanes: ['Forthwith', 'In 15 days', 'With the charge-sheet'], a: 0 },
  { q: 'Forensic expert at the scene for offences of…', lanes: ['7 years or more', 'Any', 'Life only'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'walk', at: [-5.5, 24, Math.PI / 2], obj: 'Walk Mr Deshmukh to the police station', line: 'start', follow: 'desh', followAt: [-6.5, 24.5], ring: [7.6, 17, 'Police station', 0xff6b6b] },
  { t: 'class', key: 'invest' },
  { t: 'quiz', key: 'desk', place: 'city', cam: 'station', obj: 'Send each complaint down the right road', kicker: 'At the station', part: 'quiz' },
  { t: 'argue', key: 'invest', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1763', place: 'city', cam: 'station', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Non-cognizable information (s.174, old 155)', 'Enter the substance in the book prescribed by the State Government; refer the informant to the Magistrate; NEW: forward the daily diary report of all such cases fortnightly to the Magistrate.'],
  ['Investigating a non-cognizable case (s.174(2), (3))', 'Only on the order of a Magistrate having power to try the case or commit it for trial. With the order: every power of a cognizable case except arrest without warrant.'],
  ['Mixed cases (s.174(4))', 'If at least one offence in the case is cognizable, the whole case is deemed cognizable.'],
  ['Without the order', 'The class: an irregularity, and curable. The Explanation to s.2(1)(h): a police report disclosing a non-cognizable offence after investigation is deemed a complaint, and the officer the complainant.'],
  ['Cognizable cases (s.175, old 156)', 'Investigation without the order of a Magistrate. NEW proviso: the SP may require a DSP to investigate, considering the nature and gravity of the offence. s.175(2): no proceeding questioned because the officer was not empowered.'],
  ['Complaint against a public servant (s.175(4), new)', 'For acts in the discharge of official duties: the Magistrate orders investigation only after a report from the officer superior to him and after considering the public servant\'s assertions.'],
  ['Occurrence report (s.176(1), old 157)', 'Forthwith to the Magistrate empowered to take cognizance on a police report; go to the spot or depute a subordinate. Delay must be explained (class): it affects weight, not the merits.'],
  ['Forensics (s.176(3), new)', 'For offences punishable with seven years or more: the forensic expert visits the scene to collect evidence, and the process is videographed, from a date the State notifies (within five years). If no facility, another State\'s facility is used.'],
];
