// Level 12: the case diary and the police report. BNSS texts compared word by word with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep12', CLASS = 12, VIDEO = 'ISFoPO6gufU';
export const CAST = { driver: { name: 'Salim, truck driver', pitch: 0.95, rate: 1.05, color: '#b9d98a' } };
export const COVER = [188, 189, 190, 191, 192, 193];
export const CRPC = { 188: '168', 189: '169', 190: '170', 191: '171', 192: '172' };
export const MOMENTS = { '189': [225, 'Release when evidence is deficient: section 189'], '192': [1179, 'The case diary: section 192'], '193': [504, 'The police report: section 193'] };

export const PAIRS = [
  { key: '192', title: 'The case diary',
    bnss: { no: 's.192', head: 'Diary of proceedings in investigation.',
      text: '(1) Every police officer making an investigation under this Chapter shall day by day enter his proceedings in the investigation in a diary, setting forth the time at which the information reached him, the time at which he began and closed his investigation, the place or places visited by him, and a statement of the circumstances ascertained through his investigation.\n(2) The statements of witnesses recorded during the course of investigation under section [[180]] shall be inserted in the case diary.\n(3) The diary referred to in sub-section (1) shall be a volume and duly paginated.\n(4) Any Criminal Court may send for the police diaries of a case under inquiry or trial in such Court, and may use such diaries, not as evidence in the case, but to aid it in such inquiry or trial.\n(5) Neither the accused nor his agents shall be entitled to call for such diaries, nor shall he or they be entitled to see them merely because they are referred to by the Court; but, if they are used by the police officer who made them to refresh his memory, or if the Court uses them for the purpose of contradicting such police officer, the provisions of [[section 148 or section 164, as the case may be, of the Bharatiya Sakshya Adhiniyam, 2023,]] shall apply.' },
    crpc: { no: 's.172', head: 'Diary of proceedings in investigation.',
      text: '(1) Every police officer making an investigation under this Chapter shall day by day enter his proceedings in the investigation in a diary, setting forth the time at which the information reached him, the time at which he began and closed his investigation, the place or places visited by him, and a statement of the circumstances ascertained through his investigation.\n(1A) The statements of witnesses recorded during the course of investigation under section [[161]] shall be inserted in the case diary.\n(1B) The diary referred to in sub-section (1) shall be a volume and duly paginated.\n(2) Any Criminal Court may send for the police diaries of a case under inquiry or trial in such Court, and may use such diaries, not as evidence in the case, but to aid it in such inquiry or trial.\n(3) Neither the accused nor his agents shall be entitled to call for such diaries, nor shall he or they be entitled to see them merely because they are referred to by the Court; but, if they are used by the police officer who made them to refresh his memory, or if the Court uses them for the purpose of contradicting such police officer, the provisions of [[section 161 or section 145, as the case may be, of the Indian Evidence Act, 1872 (1 of 1872),]] shall apply.' },
    note: 'The same section, renumbered: (1A) and (1B) become (2) and (3); the Evidence Act references become BSA ss.148 and 164.' },
  { key: '193-3', title: 'Time limit and contents of the police report',
    bnss: { no: 's.193(2) and (3)', head: 'Report of police officer on completion of investigation.',
      text: '(2) The investigation in relation to an offence under [[sections 64, 65, 66, 67, 68, 70, 71 of the Bharatiya Nyaya Sanhita, 2023 or under sections 4, 6, 8 or section 10 of the Protection of Children from Sexual Offences Act, 2012]] shall be completed within two months from the date on which the information was recorded by the officer in charge of the police station.\n(3)(i) As soon as the investigation is completed, the officer in charge of the police station shall forward, [[including through electronic communication]] to a Magistrate empowered to take cognizance of the offence on a police report, a report in the form as the State Government may, by rules provide, stating— (a) the names of the parties; (b) the nature of the information; (c) the names of the persons who appear to be acquainted with the circumstances of the case; (d) whether any offence appears to have been committed and, if so, by whom; (e) whether the accused has been arrested; (f) whether the accused has been released on his bond [[or bail bond]]; (g) whether the accused has been forwarded in custody under section [[190]]; (h) whether the report of medical examination of the woman has been attached where investigation relates to an offence under [[sections 64, 65, 66, 67, 68, 70 or section 71 of the Bharatiya Nyaya Sanhita, 2023; (i) the sequence of custody in case of electronic device; (ii) the police officer shall, within a period of ninety days, inform the progress of the investigation by any means including through electronic communication to the informant or the victim;]] (iii) the officer shall also communicate, in such manner as the State Government may, by rules, provide, the action taken by him, to the person, if any, by whom the information relating to the commission of the offence was first given.' },
    crpc: { no: 's.173(1A) and (2)', head: 'Report of police officer on completion of investigation.',
      text: '(1A) The investigation in relation to an offence under [[sections 376, 376A, 376AB, 376B, 376C, 376D, 376DA, 376DB or 376E of the Indian Penal Code]] shall be completed within two months from the date on which the information was recorded by the officer in charge of the police station.\n(2)(i) As soon as it is completed, the officer in charge of the police station shall forward to a Magistrate empowered to take cognizance of the offence on a police report, a report in the form prescribed by the State Government, stating— (a) the names of the parties; (b) the nature of the information; (c) the names of the persons who appear to be acquainted with the circumstances of the case; (d) whether any offence appears to have been committed and, if so, by whom; (e) whether the accused has been arrested; (f) whether he has been released on his bond and, if so, whether with or without sureties; (g) whether he has been forwarded in custody under section [[170]]; (h) whether the report of medical examination of the woman has been attached where investigation relates to an offence under [[sections 376, 376A, 376AB, 376B, 376C, 376D, 376DA, 376DB or section 376E of the Indian Penal Code]]. (ii) The officer shall also communicate, in such manner as may be prescribed by the State Government, the action taken by him, to the person, if any, by whom the information relating to the commission of the offence was first given.' },
    note: 'New: electronic forwarding, the chain of custody of electronic devices, and progress to the informant or victim within ninety days. Further investigation, s.193(9), is in Level 5.' },
];

export const DRILLS = {
  '192': { q: 'What changed in s.192 BNSS (old s.172 CrPC)?', options: ['Only the numbering and the cross-references: s.180 BNSS and BSA ss.148 and 164.', 'The accused may now read the whole diary.', 'The diary is now evidence.'], why: 'Same rule: the diary aids the Court and is not evidence.' },
  '193-3': { q: 'What did s.193(3) BNSS add to the police report (old s.173(2) CrPC)?', options: ['Electronic forwarding, the sequence of custody of electronic devices, and progress to the informant or victim within ninety days.', 'A requirement of the SP\'s approval.', 'A time limit of sixty days for every case.'], why: 'Three additions.' },
};

export const AMICUS = [
  { keys: ['192'], ask: 'Mr. Rao, the defence says that because I looked at the case diary, they may now see it. Are they right?',
    options: ['No. Not merely because the Court referred to it; only where it is used to refresh memory or to contradict the officer.', 'Yes. Once the Court sees it, the defence may.', 'Yes, after the charge is framed.'],
    say: 'No, My Lord. Section 192(5) is express. Neither the accused nor his agents may call for the diary, or see it merely because the Court referred to it. If the officer uses it to refresh his memory, or the Court uses it to contradict him, sections 148 and 164 of the Sakshya Adhiniyam apply, and the defence may see those entries.',
    why: 's.192(4), (5) BNSS.' },
  { keys: ['193-3'], ask: 'Mr. Rao, the report says nothing about the accused\'s phone after it was seized. Does that matter?',
    options: ['Yes. The report must now state the sequence of custody of any electronic device.', 'No. Phones are not evidence.', 'Only if the phone was broken.'],
    say: 'It matters, My Lord. Section 193(3)(i) now requires the report to state the sequence of custody in case of an electronic device. Who seized it, who kept it, when it went to the laboratory. Without that chain, the defence will say the data could have been changed.',
    why: 's.193(3)(i)(i) BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Show me your case diary! Every page! It is my right!', q: 'Which BNSS sub-section bars the accused from calling for the case diary?', accept: ['192(5)', '192'], show: 's.192(5) BNSS (old s.172(3) CrPC)', clue: 'The diary section, last sub-section.', why: 'Only where used to refresh memory or to contradict the officer.' },
  { trick: 'Your report came by email. Not a report at all!', q: 'Which BNSS sub-section allows the report to be forwarded through electronic communication?', accept: ['193(3)', '193'], show: 's.193(3) BNSS (old s.173(2) CrPC)', clue: 'The police report section, third sub-section.', why: '"Including through electronic communication".' },
  { trick: 'The driver walked out of the station! The police cannot free anyone!', q: 'Which BNSS section lets the officer in charge release an accused on a bond when evidence is deficient?', accept: ['189'], show: 's.189 BNSS (old s.169 CrPC)', clue: 'Just after the subordinate officer\'s report.', why: 'Release on a bond or bail bond to appear when required.' },
] };

export const INTRO = { lead: 'This case is about the end of the investigation. Here are the sections, with their old CrPC numbers.', items: [
  ['188 to 191', '168 to 171', 'Sections 188 to 191, old CrPC 168 to 171: the subordinate\'s report; release or forward the accused; witnesses not made to travel.'],
  ['192', '172', 'Section 192, old CrPC 172: the case diary.'],
  ['193', '173', 'Section 193, old CrPC 173: the police report, charge-sheet or closure.'],
] };

export const SEASON = {
  hook: { kicker: 'Day eighty-nine · the station', headline: 'One accused walks free tonight. The other goes to court', lines: [
    ['driver', 'I only drove the truck, madam! I swear it.'],
    ['meera', 'Then the law has a road for you, Salim, and another for Gopal. Let us see which is which.']] },
  cliff: { kicker: 'Dadar · 11 PM', headline: 'A body in the Meghdoot warehouse', lines: [
    ['sho', 'Madam, the night guard at Bhiwandi. They found him at the bottom of the loading pit. They are saying accident.'],
    ['meera', 'An unnatural death, with Gopal\'s trial a week away. Nobody calls it an accident until the inquest is done.']] },
};
