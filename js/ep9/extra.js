// Level 9: its sections, drills, amicus, boss fight, opening map and story cards.
// BNSS texts compared word by word with advocatekhoj.com and writinglaw.com (Dec 2026). CrPC texts as amended in 2013.
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep9', CLASS = 9, VIDEO = 'afO1cc1CQ2M';
export const CAST = {
  bhosale: { name: 'Bhosale, night watchman', pitch: 0.75, rate: 0.95, color: '#c9c29a' },
  leela: { name: 'Leela Kadam, warehouse clerk', pitch: 1.08, rate: 1.04, color: '#f2a7c3' },
  arjun: { name: 'Arjun, fourteen', pitch: 1.3, rate: 1.1, color: '#9fe3ff' },
};
export const WOMEN = ['leela'];
export const COVER = [177, 178, 179, 180, 181, 182];
export const CRPC = { 177: '158', 178: '159', 179: '160', 180: '161', 182: '163' };
export const MOMENTS = { '178': [267, 'What the Magistrate does with the occurrence report: section 178'], '179': [1293, 'Calling witnesses: section 179 and its ages'], '180': [1988, 'Examination of witnesses: section 180'] };

export const PAIRS = [
  { key: '178', title: 'The Magistrate on the occurrence report',
    bnss: { no: 's.178', head: 'Power to hold investigation or preliminary inquiry.',
      text: '[[The]] Magistrate, on receiving [[a report under section 176]], may direct an investigation, or, if he thinks fit, at once proceed, or depute any Magistrate subordinate to him to proceed, to hold a preliminary inquiry into, or otherwise to dispose of, the case in the manner provided in this [[Sanhita]].' },
    crpc: { no: 's.159', head: 'Power to hold investigation or preliminary inquiry.',
      text: '[[Such]] Magistrate, on receiving [[such report]], may direct an investigation, or, if he thinks fit, at once proceed, or depute any Magistrate subordinate to him to proceed, to hold a preliminary inquiry into, or otherwise to dispose of, the case in the manner provided in this [[Code]].' },
    note: 'Same power. The BNSS names the report: the one under s.176.' },
  { key: '179', title: 'Calling witnesses',
    bnss: { no: 's.179', head: 'Police officer\'s power to require attendance of witnesses.',
      text: '(1) Any police officer making an investigation under this Chapter may, by order in writing, require the attendance before himself of any person being within the limits of his own or any adjoining station who, from the information given or otherwise, appears to be acquainted with the facts and circumstances of the case; and such person shall attend as so required: Provided that no male person under the age of fifteen years or above the age of [[sixty]] years or a woman or a mentally or physically disabled person [[or a person with acute illness]] shall be required to attend at any place other than the place in which such person resides: [[Provided further that if such person is willing to attend at the police station, such person may be permitted so to do.]]\n(2) The State Government may, by rules made in this behalf, provide for the payment by the police officer of the reasonable expenses of every person, attending under sub-section (1) at any place other than his residence.' },
    crpc: { no: 's.160', head: 'Police officer\'s power to require attendance of witnesses.',
      text: '(1) Any police officer making an investigation under this Chapter may, by order in writing, require the attendance before himself of any person being within the limits of his own or any adjoining station who, from the information given or otherwise, appears to be acquainted with the facts and circumstances of the case; and such person shall attend as so required: Provided that no male person under the age of fifteen years or above the age of [[sixty-five]] years or a woman or a mentally or physically disabled person shall be required to attend at any place other than the place in which such [[male person or woman]] resides.\n(2) The State Government may, by rules made in this behalf, provide for the payment by the police officer of the reasonable expenses of every person, attending under sub-section (1) at any place other than his residence.' },
    note: 'Sixty-five became sixty; acute illness is added; a willing person may come to the station.' },
  { key: '180', title: 'Examination of witnesses by the police',
    bnss: { no: 's.180', head: 'Examination of witnesses by police.',
      text: '(1) Any police officer making an investigation under this Chapter, or any police officer not below such rank as the State Government may, by general or special order, prescribe in this behalf, acting on the requisition of such officer, may examine orally any person supposed to be acquainted with the facts and circumstances of the case.\n(2) Such person shall be bound to answer truly all questions relating to such case put to him by such officer, other than questions the answers to which would have a tendency to expose him to a criminal charge or to a penalty or forfeiture.\n(3) The police officer may reduce into writing any statement made to him in the course of an examination under this section; and if he does so, he shall make a separate and true record of the statement of each such person whose statement he records: Provided that statement made under this sub-section may also be recorded by audio-video electronic means: Provided further that the statement of a woman against whom an offence under [[section 64, section 65, section 66, section 67, section 68, section 69, section 70, section 71, section 74, section 75, section 76, section 77, section 78, section 79 or section 124 of the Bharatiya Nyaya Sanhita, 2023]] is alleged to have been committed or attempted, shall be recorded, by a woman police officer or any woman officer.' },
    crpc: { no: 's.161', head: 'Examination of witnesses by police.',
      text: '(1) Any police officer making an investigation under this Chapter, or any police officer not below such rank as the State Government may, by general or special order, prescribe in this behalf, acting on the requisition of such officer, may examine orally any person supposed to be acquainted with the facts and circumstances of the case.\n(2) Such person shall be bound to answer truly all questions relating to such case put to him by such officer, other than questions the answers to which would have a tendency to expose him to a criminal charge or to a penalty or forfeiture.\n(3) The police officer may reduce into writing any statement made to him in the course of an examination under this section; and if he does so, he shall make a separate and true record of the statement of each such person whose statement he records: Provided that statement made under this sub-section may also be recorded by audio-video electronic means: Provided further that the statement of a woman against whom an offence under [[section 354, section 354A, section 354B, section 354C, section 354D, section 376, section 376A, section 376AB, section 376B, section 376C, section 376D, section 376DA, section 376DB, section 376E or section 509 of the Indian Penal Code]] is alleged to have been committed or attempted shall be recorded, by a woman police officer or any woman officer.' },
    note: 'The same section. Only the list of offences changes to the BNS numbers.' },
  { key: '182', title: 'No inducement to be offered',
    bnss: { no: 's.182', head: 'No inducement to be offered.',
      text: '(1) No police officer or other person in authority shall offer or make, or cause to be offered or made, any such inducement, threat or promise as is mentioned in [[section 22 of the Bharatiya Sakshya Adhiniyam, 2023]].\n(2) But no police officer or other person shall prevent, by any caution or otherwise, any person from making in the course of any investigation under this Chapter any statement which he may be disposed to make of his own free will: Provided that nothing in this sub-section shall affect the provisions of sub-section (4) of section [[183]].' },
    crpc: { no: 's.163', head: 'No inducement to be offered.',
      text: '(1) No police officer or other person in authority shall offer or make, or cause to be offered or made, any such inducement, threat or promise as is mentioned in [[section 24 of the Indian Evidence Act, 1872 (1 of 1872)]].\n(2) But no police officer or other person shall prevent, by any caution or otherwise, any person from making in the course of any investigation under this Chapter any statement which he may be disposed to make of his own free will: Provided that nothing in this sub-section shall affect the provisions of sub-section (4) of section [[164]].' },
    note: 'Same rule; the cross-references move to BSA s.22 and BNSS s.183.' },
];

export const DRILLS = {
  '178': { q: 'What changed from s.159 CrPC to s.178 BNSS?', options: ['Nothing of substance. It now names the report under s.176.', 'The Magistrate can no longer hold a preliminary inquiry.', 'The Magistrate must now always order investigation.'], why: 'Direct investigation, hold or depute a preliminary inquiry, or otherwise dispose of the case.' },
  '179': { q: 'What changed from s.160 CrPC to s.179 BNSS?', options: ['Sixty-five became sixty, acute illness was added, and a willing person may attend at the station.', 'Women must now attend at the station.', 'The order no longer needs to be in writing.'], why: 'Three changes, all in the provisos.' },
  '180': { q: 'What changed from s.161 CrPC to s.180 BNSS?', options: ['Only the list of offences for women victims, now in BNS numbers.', 'Witnesses must now sign their statements.', 'Audio-video recording is now banned.'], why: 'Audio-video recording was already allowed under the CrPC.' },
  '182': { q: 'What changed from s.163 CrPC to s.182 BNSS?', options: ['Only the cross-references: BSA s.22 and BNSS s.183.', 'Police may now promise leniency.', 'The section was deleted.'], why: 'The rule against inducement is the same.' },
};

export const AMICUS = [
  { keys: ['179'], ask: 'Mr. Rao, the boy Arjun is fourteen. The police did not order him to the station, but he came on his own. Is his statement taken properly?',
    options: ['Yes. A person the proviso protects may be permitted to attend at the station if willing.', 'No. A boy under fifteen can never be at a police station.', 'Only if a Magistrate was present.'],
    say: 'Yes, My Lord. The first proviso to section 179 protects him from being required to attend anywhere but home. The second proviso, new in the Sanhita, says that if such a person is willing to attend at the police station, he may be permitted to. Arjun was willing. The protection is his to waive.',
    why: 's.179(1), both provisos.' },
  { keys: ['182'], ask: 'Mr. Rao, the watchman named the accused after an officer promised him he would not be prosecuted. What does the Court do with that statement?',
    options: ['Treat it with great caution or exclude it: s.182 forbids the promise, and a confession so caused is irrelevant under BSA s.22.', 'Accept it fully.', 'Convict the officer at once.'],
    say: 'My Lord, section 182 forbids any police officer to offer an inducement, threat or promise of the kind in section 22 of the Bharatiya Sakshya Adhiniyam. If the watchman\'s words incriminate himself, a confession caused by such a promise is irrelevant under section 22. As evidence against others, the Court should be slow to rely on it. The other evidence must carry the case.',
    why: 's.182 BNSS; s.22 BSA (old s.24 IEA).' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'gopal', tricks: [
  { trick: 'The watchman is sixty-five! Drag him to the station, or his statement is worthless!', q: 'Which BNSS section lets a male above sixty be examined where he lives?', accept: ['179'], show: 's.179 BNSS (old s.160 CrPC)', clue: 'Just before the examination of witnesses.', why: 'Above sixty, not sixty-five, in the BNSS.' },
  { trick: 'The witness refused to answer whether he stole bags. Arrest him for silence!', q: 'Which BNSS section excuses answers that would expose him to a criminal charge?', accept: ['180', '180(2)'], show: 's.180(2) BNSS (old s.161(2) CrPC)', clue: 'Examination of witnesses by police.', why: 'He must answer truly, except self-incriminating questions.' },
  { trick: 'Your officer promised him freedom. So I can promise my witnesses money!', q: 'Which BNSS section bars any inducement, threat or promise by a police officer or person in authority?', accept: ['182', '182(1)'], show: 's.182 BNSS (old s.163 CrPC)', clue: 'Two sections after 180.', why: 'And no one may stop a person who wants to speak freely.' },
] };

export const INTRO = { lead: 'This case is about witnesses. Here are the sections, with their old CrPC numbers.', items: [
  ['177 and 178', '158 and 159', 'Sections 177 and 178, old CrPC 158 and 159: how the occurrence report reaches the Magistrate, and what he does with it.'],
  ['179', '160', 'Section 179, old CrPC 160: calling witnesses, and who is examined at home.'],
  ['180', '161', 'Section 180, old CrPC 161: examining witnesses and recording their statements.'],
  ['182', '163', 'Section 182, old CrPC 163: no inducement, threat or promise.'],
] };

export const SEASON = {
  hook: { kicker: 'Bhiwandi · the next morning', headline: 'A watchman, a clerk and a boy saw the trucks leave', lines: [
    ['sho', 'All three at the station by ten, madam! I have sent a constable.'],
    ['meera', 'All three? Pawar, read the law before you knock on anyone\'s door.']] },
  cliff: { kicker: 'The ledger, page forty', headline: 'Leela Kadam wants to tell a Magistrate what she saw', lines: [
    ['leela', 'I will not say it to the police again. I want to say it to a judge, on record, where they cannot change it.'],
    ['meera', 'Then we take you before a Magistrate. Section 183.']] },
};
