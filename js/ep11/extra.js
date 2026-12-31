// Level 11: section 187 in full. BNSS text compared word by word with advocatekhoj.com and writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep11', CLASS = 11, VIDEO = '_G28XYQ-tts';
export const COVER = [58, 187];
export const CRPC = { 187: '167', 58: '57' };
export const MOMENTS = { '187': [59, 'Section 187: remand, and the 40/60 and 60/90 day calendar'] };

export const PAIRS = [
  { key: '187-1', title: 'Forwarding the accused when 24 hours are not enough',
    bnss: { no: 's.187(1)', head: 'Procedure when investigation cannot be completed in twenty-four hours.',
      text: '(1) Whenever any person is arrested and detained in custody, and it appears that the investigation cannot be completed within the period of twenty-four hours fixed by section [[58]], and there are grounds for believing that the accusation or information is well-founded, the officer in charge of the police station or the police officer making the investigation, if he is not below the rank of sub-inspector, shall forthwith transmit to the nearest [[Magistrate]] a copy of the entries in the diary hereinafter [[specified]] relating to the case, and shall at the same time forward the accused to such Magistrate.' },
    crpc: { no: 's.167(1)', head: 'Procedure when investigation cannot be completed in twenty-four hours.',
      text: '(1) Whenever any person is arrested and detained in custody, and it appears that the investigation cannot be completed within the period of twenty-four hours fixed by section [[57]], and there are grounds for believing that the accusation or information is well-founded, the officer in charge of the police station or the police officer making the investigation, if he is not below the rank of sub-inspector, shall forthwith transmit to the nearest [[Judicial Magistrate]] a copy of the entries in the diary hereinafter [[prescribed]] relating to the case, and shall at the same time forward the accused to such Magistrate.' },
    note: 'The BNSS says the nearest Magistrate; the CrPC said the nearest Judicial Magistrate.' },
  { key: '187-2', title: 'Custody in parts, and default bail',
    bnss: { no: 's.187(2) and (3)', head: 'Procedure when investigation cannot be completed in twenty-four hours.',
      text: '(2) The Magistrate to whom an accused person is forwarded under this section may, [[irrespective of]] whether he has or has not jurisdiction to try the case, [[after taking into consideration whether such person has not been released on bail or his bail has been cancelled,]] authorise, from time to time, the detention of the accused in such custody as such Magistrate thinks fit, for a term not exceeding fifteen days in the whole, [[or in parts, at any time during the initial forty days or sixty days out of detention period of sixty days or ninety days, as the case may be, as provided in sub-section (3),]] and if he has no jurisdiction to try the case or commit it for trial, and considers further detention unnecessary, he may order the accused to be forwarded to a Magistrate having such jurisdiction.\n(3) The Magistrate may authorise the detention of the accused person, beyond the period of fifteen days, if he is satisfied that adequate grounds exist for doing so, but no Magistrate shall authorise the detention of the accused person in custody under this [[sub-section]] for a total period exceeding— (i) ninety days, where the investigation relates to an offence punishable with death, imprisonment for life or imprisonment for a term of [[ten years or more]]; (ii) sixty days, where the investigation relates to any other offence, and, on the expiry of the said period of ninety days, or sixty days, as the case may be, the accused person shall be released on bail if he is prepared to and does furnish bail, and every person released on bail under this sub-section shall be deemed to be so released under the provisions of Chapter [[XXXV]] for the purposes of that Chapter.' },
    crpc: { no: 's.167(2) and proviso (a)', head: 'Procedure when investigation cannot be completed in twenty-four hours.',
      text: '(2) The Magistrate to whom an accused person is forwarded under this section may, whether he has or has not jurisdiction to try the case, from time to time, authorise the detention of the accused in such custody as such Magistrate thinks fit, for a term not exceeding fifteen days in the whole; and if he has no jurisdiction to try the case or commit it for trial, and considers further detention unnecessary, he may order the accused to be forwarded to a Magistrate having such jurisdiction:\nProvided that— (a) the Magistrate may authorise the detention of the accused person, [[otherwise than in the custody of the police,]] beyond the period of fifteen days, if he is satisfied that adequate grounds exist for doing so, but no Magistrate shall authorise the detention of the accused person in custody under this [[paragraph]] for a total period exceeding— (i) ninety days, where the investigation relates to an offence punishable with death, imprisonment for life or imprisonment for a term of [[not less than ten years]]; (ii) sixty days, where the investigation relates to any other offence, and, on the expiry of the said period of ninety days, or sixty days, as the case may be, the accused person shall be released on bail if he is prepared to and does furnish bail, and every person released on bail under this sub-section shall be deemed to be so released under the provisions of Chapter [[XXXIII]] for the purposes of that Chapter;' },
    note: 'The old words "otherwise than in the custody of the police" are gone, and custody may be "in parts" within the first 40 or 60 days. CBI v. Anupam Kulkarni (1992) had confined police custody to the first fifteen days. ED v. Kapil Wadhawan (2023): the day of the first remand counts in the 60 or 90 days.' },
];

export const DRILLS = {
  '187-1': { q: 'What changed in s.187(1) BNSS (old s.167(1) CrPC)?', options: ['The accused goes to the nearest Magistrate (CrPC: nearest Judicial Magistrate), and the 24 hours are those of s.58.', 'The police now have forty-eight hours.', 'Only the SP may forward the accused.'], why: 'Small wording changes; the rule is the same.' },
  '187-2': { q: 'What is the big change in s.187(2) BNSS?', options: ['Fifteen days of police custody may be taken in parts, at any time in the first forty or sixty days.', 'Police custody can now be ninety days.', 'Default bail is abolished.'], why: '"Fifteen days in the whole, or in parts, at any time during the initial forty days or sixty days".' },
};

export const AMICUS = [
  { keys: ['187-2'], ask: 'Mr. Rao, the investigation relates to breach of trust by a warehouse-keeper and to forgery of a valuable security. Is this a sixty-day or a ninety-day case?',
    options: ['Ninety days. The investigation relates to an offence punishable with life.', 'Sixty days. The lighter offence decides.', 'One hundred and twenty days.'],
    say: 'Ninety days, My Lord. Section 187(3) looks at the offence the investigation relates to. Forgery of a valuable security under section 338 of the Nyaya Sanhita is punishable with imprisonment for life. One such offence in the investigation makes it a ninety-day case, and the fifteen days of police custody may be taken in the first sixty.',
    why: 's.187(3)(i) BNSS; s.338 BNS (old IPC 467).' },
  { keys: ['187-2'], ask: 'Mr. Rao, when does the clock start? From the arrest, or from the first remand?',
    options: ['From the date of the first remand, and that day counts.', 'From the arrest.', 'From the filing of the FIR.'],
    say: 'From the date the Magistrate first authorises detention, My Lord, and that day is included. The Supreme Court so held in Enforcement Directorate against Kapil Wadhawan in 2023. If the charge-sheet is not filed within the period, and the accused applies and is ready to furnish bail, the right to default bail cannot be defeated.',
    why: 'ED v. Kapil Wadhawan (2023); s.187(3) BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Gopal\'s police custody is over. The first fifteen days are gone! No more questioning!', q: 'Which BNSS sub-section allows the fifteen days in parts, within the first forty or sixty days?', accept: ['187(2)'], show: 's.187(2) BNSS (old s.167(2) CrPC)', clue: 'The remand section, second sub-section.', why: 'In parts, at any time in the first sixty days for a life offence.' },
  { trick: 'Sixty days are up. Open the gate. Gopal goes home!', q: 'Which BNSS sub-section fixes ninety days for offences punishable with life?', accept: ['187(3)'], show: 's.187(3) BNSS (old s.167(2) proviso (a))', clue: 'Same section, one sub-section further.', why: 'Forgery of a valuable security is life. Ninety days.' },
  { trick: 'The Magistrate gave police custody over video. Gopal never left the lock-up. Ha!', q: 'Which BNSS sub-section requires production in person for police custody?', accept: ['187(4)'], show: 's.187(4) BNSS', clue: 'Same section, fourth sub-section.', why: 'Police custody only if he is produced in person.' },
] };

export const INTRO = { lead: 'This case is about the clock after arrest. Here are the sections, with their old CrPC numbers.', items: [
  ['58', '57', 'Section 58, old CrPC 57: no detention beyond twenty-four hours without a Magistrate.'],
  ['187', '167', 'Section 187, old CrPC 167: remand, police and judicial custody, and default bail.'],
] };

export const SEASON = {
  hook: { kicker: 'Thane lock-up · 2 AM', headline: 'Twenty-four hours, and the investigation has barely begun', lines: [
    ['sho', 'His phone, his bank accounts, the trucks. We need weeks, madam, not hours.'],
    ['meera', 'Then we ask a Magistrate, with the diary in hand. Section 187.']] },
  cliff: { kicker: 'Day eighty-eight', headline: 'The charge-sheet must be filed by tomorrow', lines: [
    ['meera', 'We file the report tomorrow, or Gopal walks out on default bail. Every page has to be right.'],
    ['kaagaz', 'A report written in a hurry, madam, is a report I can tear apart.']] },
};
