// Episode 13 — "The Loading Pit" — built from Class 13 of the BNSS series (the rest of the police report:
// documents and further investigation; inquests by the police and by Magistrates; deaths in custody).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · desh · pp · def · vidhi · kaagaz · munna

export const EP = {
  id: 'ep13', num: 13, title: 'The Loading Pit',
  cls: 'Class 13: s.193(4) to (9), the inquest by the police, the power to summon, and the Magistrate\'s inquiry into a death',
  sections: 's.193(6), (8), (9) · s.194 (174) · s.195 (175) · s.196 (176)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'At the loading pit', class: 'Class break: sections 193 to 196', argue: 'Arguments on the death', amicus: 'The amicus curiae', bareact: 's.196(2) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Apparent cause', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Ganpat, the night guard. Found at the bottom of the loading pit at five this morning. The manager says he slipped.' },
        { who: 'meera', text: 'Then we find out. Tell the Executive Magistrate, go to the body, take two respectable people from the neighbourhood, and write down every mark on him.' },
        { who: 'sho', text: 'The inquest. Section 194.' }] },
      { cam: 'station', board: {
          head: 'The inquest: s.194 (old 174)',
          list: ['Suicide, killed by another, by an animal, machinery or accident, or a death that raises reasonable suspicion of an offence.', 'Inform the nearest Executive Magistrate empowered to hold inquests; go to the body; with <b>two or more respectable inhabitants</b>, record the <b>apparent cause</b> of death and every injury.', 'The report goes to the District or Sub-divisional Magistrate <b>within twenty-four hours</b> (CrPC: forthwith).', 'Send the body for post-mortem where the law says, or where there is any doubt about the cause.'],
          foot: 'The inquest finds the apparent cause; the post-mortem finds the real one (Level 5).' },
        lines: [
          { who: 'meera', text: 'A head wound from behind, and his phone is missing. That is not a slip. Send the body to the Civil Surgeon.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The empty van', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Madam! The jail van taking Munna Stamp to the Sessions Court came back empty. He is gone!' },
        { who: 'meera', text: 'He disappeared in custody authorised by the Court. Then a Magistrate must inquire, in addition to our investigation. Section 196(2).' },
        { who: 'kaagaz', text: 'People disappear, madam. In this city, so do warehouses.' },
        { who: 'sho', text: 'A tip-off. Munna was seen on a scooter heading for the docks!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'Two deaths are before me: the guard at Bhiwandi, and the question of Munna Stamp, who vanished from custody. I will hear both sides on what the law requires.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with sections 194 and 196.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Old numbers first, Inspector.' },
  wbwBefore: { who: 'kaagaz', text: 'Munna escaped. That is a police matter. No Magistrate needs to poke his nose in!' },
  wbwAfter: { who: 'vidhi', text: 'Section 196(2). Where any person dies or disappears while in the custody of the police or in any other custody authorised by the Magistrate or the Court, in addition to the inquiry or investigation held by the police, an inquiry shall be held by the Magistrate within whose local jurisdiction the offence has been committed.' },
  chaseGo: { who: 'meera', text: 'To the docks! Answer each gate before Munna reaches the boat.' },
  chaseGood: { who: 'meera', text: 'Right! Keep going.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He\'s getting away.' },
};

export const RECALL = {
  open: [
    { from: 'ep12', keys: ['193-3'], lines: [{ who: 'desh', text: 'Ninety days, Inspector, and I heard nothing about the investigation until last week.' }],
      q: 'What was Mr Deshmukh entitled to within ninety days?', options: ['To be told the progress of the investigation, by any means including electronic communication', 'A copy of the case diary', 'Nothing until the charge-sheet'], a: 0,
      why: 's.193(3)(ii), new in the BNSS.' },
    { from: 'ep9', keys: ['179'], lines: [{ who: 'sho', text: 'For the inquest I need the guard\'s widow and his father, who is seventy. Both at the station by noon?' }],
      q: 'May the widow and the seventy-year-old father be required to come to the station?', options: ['No. A woman, and a male above sixty, attend only where they reside, unless willing', 'Yes, for an inquest the rules are different', 'Only the father'], a: 0,
      why: 's.195 carries the same provisos as s.179 for persons summoned to an inquest.' },
  ],
};

export const CLASSES = {
  death: {
    title: 'Sections 193 to 196: the report\'s papers, and deaths',
    steps: [
      { board: { head: 'With the police report: s.193(4) to (9)', cols: [
          { title: 'Papers', lines: ['A superior officer under s.177 may direct further investigation (s.193(4))', 'To the Magistrate: all documents relied on, and the s.180 statements of prosecution witnesses (s.193(6))', 'Copies of the report and documents, duly indexed, for supply to the accused under s.230 (s.193(8))'] },
          { title: 'Further investigation', lines: ['Not barred after the report (s.193(9))', 'Further report, the supplementary charge-sheet', 'During the trial: only with the permission of the Court trying the case, within ninety days, extendable'] }] },
        lines: ['Hello, Inspector! With the report go the papers: every document the prosecution relies on, and the statements of its witnesses. Copies, duly indexed, so the Magistrate can supply them to the accused under section 230.', 'Your teacher asked: is the Magistrate bound by the police report? No. Gangadhar Janardan Mhatre, 2004: he may disagree with a closure report and take cognizance, or order further investigation.'] },
      { board: { head: 'The inquest and the summons: ss.194, 195 (old 174, 175)', lines: ['s.194(1): intimation to the Executive Magistrate; at the body, with two or more respectable inhabitants; report of the apparent cause of death and injuries.', 's.194(2): report signed, sent to the District or Sub-divisional Magistrate within twenty-four hours (new time limit).', 's.194(3): body to post-mortem: a woman\'s suicide or death within seven years of marriage, a relative\'s request, any doubt about the cause, or the officer thinks it expedient.', 's.195: summon witnesses to the inquest by written order; the same protection for women, males under 15 or above 60, disabled and acutely ill persons.'] },
        lines: ['An inquest is not the trial of a death. It asks: what is the apparent cause? The police officer goes to the body with two respectable local people and records every wound. The BNSS now gives twenty-four hours to send the report to the District or Sub-divisional Magistrate.', 'If there is any doubt about the cause, the body goes for post-mortem. And for a woman who dies within seven years of marriage, the law requires it.'] },
      { book: '194', say: 'Open the book at section 194. Find the time limit the CrPC did not have.', ask: 'Open the book at s.194 BNSS and compare it with s.174 CrPC.' },
      { board: { head: 'The Magistrate\'s inquiry: s.196 (old 176)', cols: [
          { title: 's.196(1)', lines: ['Woman\'s suicide, or suspicious death, within seven years of marriage: the nearest empowered Magistrate shall inquire', 'Other s.194 deaths: may inquire', 'Instead of, or in addition to, the police'] },
          { title: 's.196(2)', lines: ['A person dies or disappears, or a woman is raped, in police custody or custody authorised by a Magistrate or Court', 'In addition to the police: an inquiry by the Magistrate of the area', 's.196(6): body to the Civil Surgeon within twenty-four hours of the death'] }] },
        lines: ['Section 196 brings in a Magistrate. For a woman\'s death within seven years of marriage, he must inquire. For other deaths, he may.', 'And when a person dies or disappears in custody, police custody or any custody a court authorised, a Magistrate must inquire, in addition to the police. No department investigates itself alone. That is Munna\'s case.'] },
      { book: '196', say: 'Open the book at section 196(2). Compare who holds the inquiry, then and now.', ask: 'Open the book at s.196 BNSS and compare it with s.176 CrPC.' },
    ],
    check: [
      { q: 'Within what time must the inquest report reach the District or Sub-divisional Magistrate?', options: ['Within twenty-four hours', 'Forthwith, with no time limit', 'Within seven days'], a: 0, why: 's.194(2) BNSS. The CrPC said "forthwith".' },
      { q: 'Munna disappeared from a jail van on the way to court. Is a Magistrate\'s inquiry required?', options: ['Yes, in addition to the police inquiry: s.196(2)', 'No, only a police inquiry', 'Only if he is found dead'], a: 0, why: '"Any person dies or disappears ... while ... in any other custody authorised by the Magistrate or the Court".' },
    ],
  },
};

export const QUIZ = {
  pit: [
    { q: 'Ganpat is found dead in the loading pit. Who must the officer inform first?', options: ['The nearest Executive Magistrate empowered to hold inquests', 'The Sessions Judge', 'The bank'], a: 0, why: 's.194(1).' },
    { q: 'Who must be present when the officer examines the body?', options: ['Two or more respectable inhabitants of the neighbourhood', 'A lawyer for the family', 'Nobody'], a: 0, why: 's.194(1).' },
    { q: 'What does the inquest report record?', options: ['The apparent cause of death and the injuries on the body', 'The name of the murderer', 'The punishment'], a: 0, why: '"A report of the apparent cause of death, describing such wounds, fractures, bruises, and other marks of injury".' },
    { q: 'The wound is at the back of the head and the phone is missing. What next?', options: ['Forward the body for post-mortem: there is doubt about the cause of death', 'Close the matter as an accident', 'Bury the body'], a: 0, why: 's.194(3)(iv): "there is any doubt regarding the cause of death".' },
  ],
};

export const ARGUE = {
  death: [
    { who: 'def', tag: 'old', right: false, say: 'The inquest report reached the Sub-divisional Magistrate after three days. The Code only said "forthwith", so nothing turns on it.',
      options: ['s.194(2) BNSS: the report shall be forwarded within twenty-four hours', 'There is no time limit', 'Three days is the limit'], a: 0,
      why: 'The BNSS fixes twenty-four hours. The delay must be explained.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The inquest report says the apparent cause was a fall. That settles it. The police cannot now call it murder.',
      options: ['An inquest records only the apparent cause; the investigation and the post-mortem decide the real cause', 'The inquest is final', 'Only the Magistrate can call it murder'], a: 0,
      why: 'Your teacher, and Level 5: the inquest is not the investigation of the offence.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Munna escaped from a jail van, not from a police station. Section 196(2) covers only police custody.',
      verdictWhy: 'The words are wider than police custody.',
      options: ['s.196(2): "in the custody of the police or in any other custody authorised by the Magistrate or the Court"', 'Only police custody is covered', 'Escape is not disappearance'], a: 0,
      why: 'The jail van was custody authorised by the Court.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Magistrate is bound by the police report. If the police say Gopal is guilty, the Magistrate must take cognizance.',
      options: ['The Magistrate is not bound by the police report: Gangadhar Janardan Mhatre (2004)', 'He must accept it', 'Only the SP decides'], a: 0,
      why: 'He applies his own mind: take cognizance, or not, or order further investigation.' },
    { who: 'def', tag: 'correct', right: true, say: 'The Magistrate must, wherever practicable, inform the guard\'s relatives and let them attend the inquiry.',
      verdictWhy: 'Right. The family has a place in the inquiry.',
      options: ['s.196(5): inform the relatives wherever practicable and allow them to remain present', 's.194(1): two respectable inhabitants', 's.193(8): copies for the accused'], a: 0,
      why: 'The Magistrate sends notice to Ganpat\'s widow and father.' },
  ],
};

export const WBW = {
  s1962: {
    no: 's.196(2) BNSS', head: 'Inquiry by Magistrate into cause of death.',
    chunks: ['Where,—', '(a) any person dies or disappears;', 'or (b) rape is alleged', 'to have been committed on any woman,', 'while such person or woman', 'is in the custody of the police', 'or in any other custody', 'authorised by the Magistrate or the Court,', 'under this Sanhita', 'in addition to the inquiry or investigation', 'held by the police,', 'an inquiry shall be held', 'by the Magistrate', 'within whose local jurisdiction', 'the offence has been committed.'],
    decoys: [
      { t: 'instead of the inquiry by the police,', why: 'A fake. It is "in addition to" the police inquiry.' },
      { t: 'by the Metropolitan Magistrate,', why: 'A fake. The BNSS has no Metropolitan Magistrates.' },
      { t: 'only in the custody of the police', why: 'A fake. Any custody authorised by the Magistrate or the Court is covered.' },
    ],
  },
};

export const GATES = [
  { q: 'An inquest records the…', lanes: ['Apparent cause', 'Real cause', 'Murderer'], a: 0 },
  { q: 'Witnesses at the body: two or more…', lanes: ['Respectable inhabitants', 'Policemen', 'Lawyers'], a: 0 },
  { q: 'Inquest report to the DM or SDM within…', lanes: ['24 hours', '7 days', '15 days'], a: 0 },
  { q: 'Death in custody: inquiry by a Magistrate is…', lanes: ['Mandatory', 'Optional'], a: 0 },
  { q: 'Body to the Civil Surgeon after a custody death within…', lanes: ['24 hours', '48 hours', '3 days'], a: 0 },
  { q: 'Is the Magistrate bound by the police report?', lanes: ['No', 'Yes'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'death' },
  { t: 'quiz', key: 'pit', place: 'city', cam: 'station', obj: 'Hold the inquest the way the law says', kicker: 'At the loading pit', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'death', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1962', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Papers with the report (s.193(6), (8))', 'All documents relied on and s.180 statements of prosecution witnesses to the Magistrate; copies of the report and documents, duly indexed, for supply to the accused under s.230.'],
  ['Further investigation (s.193(9))', 'Not barred; further report; during the trial only with the permission of the Court trying the case, within ninety days, extendable (Level 5).'],
  ['Magistrate not bound', 'Gangadhar Janardan Mhatre v. State of Maharashtra (2004): the Magistrate may disagree with the police report, take cognizance, or order further investigation.'],
  ['Inquest (s.194, old 174)', 'Suicide, homicide, death by animal, machinery or accident, or suspicious death: inform the nearest Executive Magistrate; at the body with two or more respectable inhabitants; report of the apparent cause and injuries; signed; to the DM or SDM within twenty-four hours (CrPC: forthwith). Post-mortem in the cases in s.194(3), including any doubt about the cause.'],
  ['Summons to the inquest (s.195, old 175)', 'Written order to persons who seem to know the facts; bound to answer truly except self-incriminating questions; same protection as s.179 for women, males under 15 or above 60, disabled and acutely ill persons.'],
  ['Magistrate\'s inquiry (s.196, old 176)', 'Must inquire for a woman\'s suicide or suspicious death within seven years of marriage; may in other s.194 cases. Death, disappearance, or rape in police custody or custody authorised by a Magistrate or Court: an inquiry by the Magistrate of the area, in addition to the police (CrPC: Judicial or Metropolitan Magistrate). Relatives informed; body to the Civil Surgeon within twenty-four hours of the death.'],
];
