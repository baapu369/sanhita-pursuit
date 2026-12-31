// Episode 12 — "The Police Report" — built from Class 12 of the BNSS series (report of a subordinate officer;
// release when evidence is deficient; forwarding when it is sufficient; the case diary; the police report).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · desh · driver (Salim, the truck driver) · mag · pp · def · vidhi · kaagaz

export const EP = {
  id: 'ep12', num: 12, title: 'The Police Report',
  cls: 'Class 12: sections 188 to 193(3): release or forward, the case diary, the police report and what it must say',
  sections: 'ss.188 to 191 (168 to 171) · s.192 (172) · s.193(2), (3) (173(1A), (2))',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Writing the report', class: 'Class break: sections 188 to 193', argue: 'Arguments on the report and the diary', amicus: 'The amicus curiae', bareact: 's.193(3) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Two accused, two roads', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'driver', text: 'Madam, I only drove the truck. I did not know the receipts were false. Check my phone, check anything.' },
        { who: 'sho', text: 'We checked. Nothing on him. Salim\'s phone is clean, and two witnesses say he was hired that morning.' },
        { who: 'meera', text: 'Then the evidence against Salim is deficient. Section 189: release him on a bond to appear when required. Gopal is a different story.' }] },
      { cam: 'station', board: {
          head: 'Deficient or sufficient? ss.189 and 190 (old 169 and 170)',
          list: ['<b>Not enough</b> evidence or reasonable suspicion: release from custody on a bond or bail bond, to appear before the Magistrate when required (s.189).', '<b>Enough</b>: forward the accused in custody to the Magistrate with the report, or take security for his appearance if the offence is bailable (s.190).', 'The complainant and witnesses execute bonds to appear; none of them is made to travel with the police (s.191).'],
          foot: 'A subordinate officer reports to the officer in charge (s.188). Every step goes into the case diary (s.192).' },
        lines: [
          { who: 'sho', text: 'And Gopal?' },
          { who: 'meera', text: 'Forwarded in custody, with the report. Tomorrow is day eighty-nine.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The diary', place: 'city',
    shots: [
      { cam: 'magBench', lines: [
        { who: 'def', text: 'My Lord, I demand the case diary. Every page. My client has a right to see what the Inspector wrote!' },
        { who: 'meera', text: 'He has no such right, My Lord. Only if I use it to refresh my memory, or the Court uses it to contradict me.' },
        { who: 'kaagaz', text: 'Then I will make you need it, madam. Watch the money move tonight.' },
        { who: 'sho', text: 'Madam! A transfer of forty lakh just left Silverline Exim\'s account. The bank says the man withdrawing it is at the Dadar branch now!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'The police report against Gopal Shinde is filed. The defence attacks it, and the case diary. I will hear both sides.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, assist the Court on sections 192 and 193.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Old numbers, Inspector, then what changed.' },
  wbwBefore: { who: 'kaagaz', text: 'The report must go by hand, signed in ink! An email to the Magistrate? Torn, Inspector!' },
  wbwAfter: { who: 'vidhi', text: 'Section 193(3). As soon as the investigation is completed, the officer in charge shall forward, including through electronic communication, to the Magistrate, a report in the form the State prescribes.' },
  chaseGo: { who: 'meera', text: 'To Dadar! Answer each gate before the money leaves the bank.' },
  chaseGood: { who: 'meera', text: 'Right lane! Faster!' },
  chaseHit: { who: 'meera', text: 'Wrong! We lost a minute.' },
};

export const RECALL = {
  open: [
    { from: 'ep11', keys: ['187-2'], lines: [{ who: 'kaagaz', text: 'Day eighty-nine, madam. Tomorrow Gopal walks.' }],
      q: 'If the report is not filed by day ninety, what does Gopal get?', options: ['Default bail, if he is prepared to and does furnish bail', 'An acquittal', 'Nothing; custody continues'], a: 0,
      why: 's.187(3). A filed police report stops the clock.' },
    { from: 'ep5', keys: ['193-9'], lines: [{ who: 'def', text: 'Once the report is in, the police cannot investigate again. It is over.' }],
      q: 'After the report, can the police investigate further?', options: ['Yes, under s.193(9); during the trial only with the permission of the Court trying the case', 'No, never', 'Only with the SP\'s order'], a: 0,
      why: 'Further investigation is not barred: s.193(9) and its new proviso.' },
  ],
};

export const CLASSES = {
  report: {
    title: 'Sections 188 to 193: from the diary to the report',
    steps: [
      { board: { head: 'Release or forward: ss.188 to 191 (old 168 to 171)', cols: [
          { title: 'Deficient evidence: s.189', lines: ['Not sufficient evidence or reasonable ground of suspicion', 'Release from custody on a bond or bail bond', 'To appear before the Magistrate when required'] },
          { title: 'Sufficient evidence: s.190', lines: ['Forward the accused in custody to the Magistrate', 'If bailable: take security for his appearance', 'Complainant and witnesses bound to appear (s.191: none made to accompany the police)'] }] },
        lines: ['Hello, Inspector! A subordinate officer who investigates reports to the officer in charge: section 188. Then the officer decides. If the evidence is deficient, section 189 is the officer\'s own power to release the accused on a bond, even from the station.', 'If the evidence is sufficient, section 190: forward him to the Magistrate. And section 191 says no complainant or witness can be made to travel with the police.'] },
      { board: { head: 'The case diary: s.192 (old 172)', lines: ['Day by day: when the information came, when the investigation began and closed, places visited, circumstances found.', 'Statements of witnesses under s.180 go into the diary; it is a volume, duly paginated.', 'Any Criminal Court may send for it, to aid the inquiry or trial, not as evidence.', 'The accused cannot call for it or see it, unless the officer uses it to refresh his memory, or the Court uses it to contradict him: then BSA s.148 or s.164 applies.'] },
        lines: ['The case diary is the day-by-day record of the investigation. The court may read it to help itself, but not as evidence. And the accused has no right to see it, merely because the Court referred to it.', 'Two exceptions. If the officer refreshes his memory from it in the witness box, or the Court uses it to contradict him, the defence may see those parts. Your teacher said: an IO who does not keep a proper diary invites questions about his whole investigation.'] },
      { book: '192', say: 'Open the book at section 192. Find the BSA sections that replaced IEA 161 and 145.', ask: 'Open the book at s.192 BNSS and compare it with s.172 CrPC.' },
      { board: { head: 'The police report: s.193(2) and (3) (old 173(1A), (2))', cols: [
          { title: 'Time', lines: ['Without unnecessary delay', 'Listed sexual offences and POCSO: within two months of recording the information'] },
          { title: 'The report', lines: ['Forwarded, including through electronic communication (new)', 'Names, information, witnesses, offence, arrest, bond or bail bond, custody under s.190', 'Medical report of the woman, where relevant', 'New: the sequence of custody of any electronic device', 'New: progress told to the informant or victim within ninety days'] }] },
        lines: ['Section 193 is the police report, the charge-sheet or the closure. It may now be sent electronically. It states the parties, the information, the witnesses, whether an offence appears and by whom, and what happened to the accused.', 'Two new items. The sequence of custody of any electronic device: who held Gopal\'s phone, when, and how. And within ninety days, the police must tell the informant or the victim how the investigation is going. Mr Deshmukh is entitled to that call.'] },
      { book: '193-3', say: 'Open the book at section 193(3). Count the new items.', ask: 'Open the book at s.193(3) BNSS and compare it with s.173(2) CrPC.' },
    ],
    check: [
      { q: 'Kaagaz\'s lawyer asks to see the whole case diary. Is he entitled to?', options: ['No, unless the officer uses it to refresh his memory or the Court uses it to contradict him', 'Yes, always', 'Only after the judgment'], a: 0, why: 's.192(5).' },
      { q: 'Gopal\'s phone was seized. What must the report now state about it?', options: ['The sequence of custody of the electronic device', 'Its price', 'Nothing'], a: 0, why: 's.193(3)(i)(i), new.' },
    ],
  },
};

export const QUIZ = {
  write: [
    { q: 'The driver, Salim: no evidence against him. What may the officer do?', options: ['Release him on a bond or bail bond to appear when required: s.189', 'Keep him in custody until the trial', 'Discharge him himself'], a: 0, why: 'Only a court discharges. The officer releases on a bond.' },
    { q: 'Gopal: sufficient evidence, non-bailable offences. What does the officer do?', options: ['Forward him in custody to the Magistrate: s.190', 'Release him on a bond', 'Send him home'], a: 0, why: 's.190(1).' },
    { q: 'May the report go to the Magistrate by email?', options: ['Yes. s.193(3): "including through electronic communication"', 'No, only by hand', 'Only with the SP\'s seal'], a: 0, why: 'New in the BNSS.' },
    { q: 'Mr Deshmukh has heard nothing for eighty days. What is the police duty?', options: ['Inform him of the progress of the investigation within ninety days', 'Nothing until the charge-sheet', 'Only if he files an RTI'], a: 0, why: 's.193(3)(ii), new.' },
  ],
};

export const ARGUE = {
  report: [
    { who: 'def', tag: 'meaning', right: false, say: 'The Inspector released the driver from the police station. Only a Magistrate can release an accused. The Inspector acted without power.',
      options: ['s.189: the officer in charge shall release him on a bond or bail bond if the evidence is deficient', 'Only courts release accused persons', 'The driver must be re-arrested'], a: 0,
      why: 'Your teacher called it the officer\'s special power.' },
    { who: 'def', tag: 'old', right: false, say: 'The report was sent by email. Under section 173 of the Code, the report must be forwarded in the prescribed form. An email is not a report.',
      options: ['s.193(3)(i): forward, including through electronic communication, a report in the form the State prescribes', 's.173 CrPC still governs', 'Reports must be handed over in person'], a: 0,
      why: 'The BNSS allows electronic forwarding.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The Court read the case diary. So the defence is now entitled to see all of it.',
      options: ['s.192(5): not merely because the Court referred to it; only if used to refresh memory or to contradict the officer', 'Once the Court reads it, it is public', 'The diary is evidence'], a: 0,
      why: 'The Court uses the diary to aid itself, not as evidence.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The case diary proves that Gopal admitted the forgery to the Sub-Inspector. Treat it as evidence, My Lord.',
      verdictWhy: 'The diary aids the Court; it is not evidence.',
      options: ['s.192(4): the Court may use the diary not as evidence in the case, but to aid it in the inquiry or trial', 'The diary is substantive evidence', 'A confession to police is proof'], a: 0,
      why: 'And a confession to a police officer is barred by BSA s.23(1).' },
    { who: 'def', tag: 'correct', right: true, say: 'The report says nothing about who held my client\'s phone after it was seized. The BNSS requires the report to state that.',
      verdictWhy: 'The defence is right. The report must be corrected.',
      options: ['s.193(3)(i)(i): the sequence of custody in case of electronic device', 's.192(3): pages of the diary', 's.189: release on bond'], a: 0,
      why: 'Meera files a supplementary report with the custody chain of the phone.' },
  ],
};

export const WBW = {
  s1933: {
    no: 's.193(3)(i) BNSS, opening words', head: 'Report of police officer on completion of investigation.',
    chunks: ['As soon as the investigation is completed,', 'the officer in charge', 'of the police station', 'shall forward,', 'including through electronic communication', 'to a Magistrate', 'empowered to take cognizance', 'of the offence on a police report,', 'a report in the form', 'as the State Government may,', 'by rules provide,'],
    decoys: [
      { t: 'only by hand delivery', why: 'A fake. Electronic communication is allowed.' },
      { t: 'to the Superintendent of Police,', why: 'A fake. The report goes to the Magistrate.' },
      { t: 'within twenty-four hours', why: 'A fake. "As soon as the investigation is completed".' },
    ],
  },
};

export const GATES = [
  { q: 'Evidence deficient: release on a bond under…', lanes: ['s.189', 's.190', 's.193'], a: 0 },
  { q: 'Evidence sufficient: forward in custody under…', lanes: ['s.190', 's.189', 's.58'], a: 0 },
  { q: 'Witness statements go into the…', lanes: ['Case diary', 'FIR', 'Charge'], a: 0 },
  { q: 'The case diary is used by the Court…', lanes: ['To aid it', 'As evidence'], a: 0 },
  { q: 'New in the report: custody chain of…', lanes: ['Electronic devices', 'Cars', 'Cash'], a: 0 },
  { q: 'Progress to the victim within…', lanes: ['90 days', '60 days', '1 year'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'magCourt', cam: 'bench', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'report' },
  { t: 'quiz', key: 'write', place: 'city', cam: 'station', obj: 'Write the report the way the law says', kicker: 'Writing the report', part: 'quiz' },
  { t: 'film', key: 'f2' },
  { t: 'argue', key: 'report', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's1933', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Subordinate officer\'s report (s.188, old 168)', 'Reports the result of his investigation to the officer in charge.'],
  ['Evidence deficient (s.189, old 169)', 'The officer in charge releases the accused from custody on a bond or bail bond to appear before the Magistrate when required. The class: a special power of the police; the matter then ends in a closure report under s.193.'],
  ['Evidence sufficient (s.190, old 170)', 'Forward the accused in custody to the Magistrate; for a bailable offence, take security for his appearance; complainant and witnesses execute bonds to appear (s.191: none made to accompany the officer).'],
  ['Case diary (s.192, old 172)', 'Day-by-day proceedings; witness statements under s.180 inserted; a paginated volume; the Court may use it to aid the inquiry or trial, not as evidence; the accused may not call for it, except where used to refresh memory or to contradict the officer (BSA s.148 or s.164).'],
  ['Time (s.193(1), (2))', 'Without unnecessary delay; listed BNS sexual offences and POCSO ss.4, 6, 8, 10: within two months of recording the information.'],
  ['The report (s.193(3))', 'Forwarded, including electronically, to the Magistrate; states parties, information, witnesses, offence and offender, arrest, release on bond or bail bond, forwarding under s.190, the woman\'s medical report where relevant, and NEW: the sequence of custody of electronic devices; NEW: progress told to the informant or victim within ninety days; action taken told to the first informant.'],
];
