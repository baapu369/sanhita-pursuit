// Level 10: its sections, drills, amicus, boss fight, opening map and story cards.
// BNSS texts compared word by word with advocatekhoj.com (Dec 2026); s.185 with writinglaw.com.
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep10', CLASS = 10, VIDEO = 'A_fcBYGTRe0';
export const COVER = [183, 184, 185, 186];
export const CRPC = { 184: '164A', 186: '166' };
export const MOMENTS = { '183': [62, 'Statements and confessions before a Magistrate: section 183'], '185': [2296, 'Searches by the police: sections 185 and 186'] };

export const PAIRS = [
  { key: '183-1', title: 'Who records a confession or statement',
    bnss: { no: 's.183(1)', head: 'Recording of confessions and statements.',
      text: '(1) Any [[Magistrate of the District in which the information about commission of any offence has been registered]], may, whether or not he has jurisdiction in the case, record any confession or statement made to him in the course of an investigation under this Chapter or under any other law for the time being in force, or at any time afterwards [[but]] before the commencement of the inquiry or trial: Provided that any confession or statement made under this sub-section may also be recorded by audio-video electronic means in the presence of the advocate of the person accused of an offence: Provided further that no confession shall be recorded by a police officer on whom any power of a Magistrate has been conferred under any law for the time being in force.' },
    crpc: { no: 's.164(1)', head: 'Recording of confessions and statements.',
      text: '(1) Any [[Metropolitan Magistrate or Judicial Magistrate]] may, whether or not he has jurisdiction in the case, record any confession or statement made to him in the course of an investigation under this Chapter or under any other law for the time being in force, or at any time afterwards before the commencement of the inquiry or trial: Provided that any confession or statement made under this sub-section may also be recorded by audio-video electronic means in the presence of the advocate of the person accused of an offence: Provided further that no confession shall be recorded by a police officer on whom any power of a Magistrate has been conferred under any law for the time being in force.' },
    note: 'Who may record changes: any Magistrate of the District where the information was registered. The rest is the same.' },
  { key: '183-6', title: 'Statements of victims, and of witnesses in grave offences',
    bnss: { no: 's.183(6)(a), with its first two provisos', head: 'Recording of confessions and statements.',
      text: '(6)(a) In cases punishable under [[section 64, section 65, section 66, section 67, section 68, section 69, section 70, section 71, section 74, section 75, section 76, section 77, section 78, section 79 or section 124 of the Bharatiya Nyaya Sanhita, 2023, the Magistrate]] shall record the statement of the person against whom such offence has been committed in the manner [[specified]] in sub-section (5), as soon as the commission of the offence is brought to the notice of the police: [[Provided that such statement shall, as far as practicable, be recorded by a woman Magistrate and in her absence by a male Magistrate in the presence of a woman: Provided further that in cases relating to the offences punishable with imprisonment for ten years or more or with imprisonment for life or with death, the Magistrate shall record the statement of the witness brought before him by the police officer:]]' },
    crpc: { no: 's.164(5A)(a), opening words', head: 'Recording of confessions and statements.',
      text: '(5A)(a) In cases punishable under [[section 354, section 354A, section 354B, section 354C, section 354D, sub-section (1) or sub-section (2) of section 376, section 376A, section 376AB, section 376B, section 376C, section 376D, section 376DA, section 376DB, section 376E or section 509 of the Indian Penal Code, the Judicial Magistrate]] shall record the statement of the person against whom such offence has been committed in the manner [[prescribed]] in sub-section (5), as soon as the commission of the offence is brought to the notice of the police:' },
    note: 'Two new provisos: a woman Magistrate as far as practicable, and a mandatory Magistrate\'s record of a witness\'s statement in offences of ten years or more, life or death. The provisos on disabled persons, which follow in both Codes, are left out here.' },
  { key: '185', title: 'Search by a police officer',
    bnss: { no: 's.185(1) and (2)', head: 'Search by police officer.',
      text: '(1) Whenever an officer in charge of a police station or a police officer making an investigation has reasonable grounds for believing that anything necessary for the purposes of an investigation into any offence which he is authorised to investigate may be found in any place within the limits of the police station of which he is in charge, or to which he is attached, and that such thing cannot in his opinion be otherwise obtained without undue delay, such officer may, after recording in writing the grounds of his belief [[in the case-diary]] and specifying in such writing, so far as possible, the thing for which search is to be made, search, or cause search to be made, for such thing in any place within the limits of such station.\n(2) A police officer proceeding under sub-section (1), shall, if practicable, conduct the search in person: [[Provided that the search conducted under this section shall be recorded through audio-video electronic means preferably by mobile phone.]]' },
    crpc: { no: 's.165(1) and (2)', head: 'Search by police officer.',
      text: '(1) Whenever an officer in charge of a police station or a police officer making an investigation has reasonable grounds for believing that anything necessary for the purposes of an investigation into any offence which he is authorised to investigate may be found in any place within the limits of the police station of which he is in charge, or to which he is attached, and that such thing cannot in his opinion be otherwise obtained without undue delay, such officer may, after recording in writing the grounds of his belief and specifying in such writing, so far as possible, the thing for which search is to be made, search, or cause search to be made, for such thing in any place within the limits of such station.\n(2) A police officer proceeding under sub-section (1), shall, if practicable, conduct the search in person.' },
    note: 'Two changes: the grounds go into the case diary, and the search is recorded on audio-video.' },
];

export const DRILLS = {
  '183-1': { q: 'What changed in s.183(1) BNSS (old s.164(1) CrPC)?', options: ['Any Magistrate of the District where the information was registered may record it.', 'Only the trial Magistrate may now record it.', 'Police officers may now record confessions.'], why: 'The CrPC said any Metropolitan Magistrate or Judicial Magistrate.' },
  '183-6': { q: 'What did s.183(6)(a) BNSS add to old s.164(5A)(a)?', options: ['A woman Magistrate as far as practicable, and a Magistrate\'s record of witnesses in offences of ten years or more, life or death.', 'Victims no longer need to give a statement.', 'Only the police record victims\' statements now.'], why: 'Two new provisos.' },
  '185': { q: 'What changed in s.185 BNSS (old s.165 CrPC)?', options: ['Grounds recorded in the case diary, and the search recorded on audio-video, preferably by mobile phone.', 'Searches now need a warrant.', 'Only the SP may search.'], why: 'Two additions, both for transparency.' },
};

export const AMICUS = [
  { keys: ['183-1'], ask: 'Mr. Rao, the Magistrate who recorded Gopal Shinde\'s confession will not try the case. Is the confession good?',
    options: ['Yes. Any Magistrate of the District where the information was registered may record it, whether or not he has jurisdiction.', 'No. Only the trial court may record a confession.', 'Only if the High Court approves.'],
    say: 'Yes, My Lord. Section 183(1) says, whether or not he has jurisdiction in the case. What matters is that the safeguards were followed: the caution, the questioning to see it is voluntary, the record as section 316 provides, the signatures and the memorandum. The record then goes to the Magistrate who will try the case.',
    why: 's.183(1) to (4) BNSS.' },
  { keys: ['183-1'], ask: 'Mr. Rao, can the prosecution prove the confession by calling the Magistrate to repeat it from memory?',
    options: ['No. Where the law requires it to be recorded in a set way, it is proved by the record: Singhara Singh.', 'Yes. His word is enough.', 'Only if the accused agrees.'],
    say: 'No, My Lord. In State of Uttar Pradesh against Singhara Singh, the Supreme Court held that when a statute prescribes how a thing must be done, it must be done that way or not at all. The confession is proved by the record made under section 183, and section 94 of the Sakshya Adhiniyam excludes oral evidence of its terms.',
    why: 'State of U.P. v. Singhara Singh, AIR 1964 SC 358; s.94 BSA (old s.91 IEA).' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'That Magistrate had no jurisdiction over my case! Gopal\'s confession is rubbish!', q: 'Which BNSS sub-section lets any Magistrate of the District record a confession, with or without jurisdiction?', accept: ['183(1)'], show: 's.183(1) BNSS (old s.164(1) CrPC)', clue: 'The confession section, first sub-section.', why: 'Whether or not he has jurisdiction in the case.' },
  { trick: 'Gopal said no on day one. Send him back to the police. They will make him talk!', q: 'Which BNSS sub-section bars police custody when the person is unwilling to confess?', accept: ['183(3)'], show: 's.183(3) BNSS (old s.164(3) CrPC)', clue: 'Same section, third sub-section.', why: 'No police custody for one who declines to confess.' },
  { trick: 'You searched my godown with no warrant and no witness from the station. Illegal!', q: 'Which BNSS section lets the investigating officer search without warrant, with grounds in the case diary and on video?', accept: ['185'], show: 's.185 BNSS (old s.165 CrPC)', clue: 'Two sections after the medical examination.', why: 'Grounds first, then the search, recorded on audio-video.' },
] };

export const INTRO = { lead: 'This case is about putting evidence on record. Here are the sections, with their old CrPC numbers.', items: [
  ['183', '164', 'Section 183, old CrPC 164: confessions and statements recorded by a Magistrate.'],
  ['184', '164A', 'Section 184, old CrPC 164A: medical examination of a rape victim.'],
  ['185 and 186', '165 and 166', 'Sections 185 and 186, old CrPC 165 and 166: searches by the police, and in another station\'s area.'],
] };

export const SEASON = {
  hook: { kicker: 'Magistrate\'s chamber · 11 AM', headline: 'The clerk who wrote the receipts wants it on record', lines: [
    ['leela', 'I wrote every receipt. I want a judge to write down that I said so.'],
    ['meera', 'Then a Magistrate will record it, word for word. And no one changes it after that.']] },
  cliff: { kicker: 'Thane godown · 2 AM', headline: 'Gopal is arrested, and the clock starts', lines: [
    ['meera', 'Gopal is in custody. The investigation will not finish in twenty-four hours. We need a remand.'],
    ['kaagaz', 'Every day you hold him, madam, is a day closer to his bail. Count them carefully.']] },
};
