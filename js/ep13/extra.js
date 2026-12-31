// Level 13: inquests. BNSS texts compared with advocatekhoj.com and writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep13', CLASS = 13, VIDEO = 'yt1ePhXSfj4';
export const CAST = {};
export const COVER = [193, 194, 195, 196];
export const CRPC = { 194: '174', 195: '175', 196: '176' };
export const MOMENTS = { '193': [58, 'The rest of section 193: papers and further investigation'], '194': [1956, 'The inquest: section 194'], '195': [3094, 'Summons to the inquest: section 195'], '196': [3263, 'The Magistrate\'s inquiry: section 196'] };

const S194 = 'When the officer in charge of a police station or some other police officer specially empowered by the State Government in that behalf receives information that a person has committed suicide, or has been killed by another or by an animal or by machinery or by an accident, or has died under circumstances raising a reasonable suspicion that some other person has committed an offence, he shall immediately give intimation thereof to the nearest Executive Magistrate empowered to hold inquests, and, unless otherwise directed by any rule ';
const S194b = ' by the State Government, or by any general or special order of the District or Sub-divisional Magistrate, shall proceed to the place where the body of such deceased person is, and there, in the presence of two or more respectable inhabitants of the neighbourhood, shall make an investigation, and draw up a report of the apparent cause of death, describing such wounds, fractures, bruises, and other marks of injury as may be found on the body, and stating in what manner, or by what weapon or instrument (if any), such marks appear to have been inflicted.\n(2) The report shall be signed by such police officer and other persons, or by so many of them as concur therein, and shall be forwarded to the District Magistrate or the Sub-divisional Magistrate ';

export const PAIRS = [
  { key: '194', title: 'The inquest by the police',
    bnss: { no: 's.194(1), (2)', head: 'Police to enquire and report on suicide, etc.', text: '(1) ' + S194 + '[[made]]' + S194b + '[[within twenty-four hours]].' },
    crpc: { no: 's.174(1), (2)', head: 'Police to enquire and report on suicide, etc.', text: '(1) ' + S194 + '[[prescribed]]' + S194b + '[[forthwith]].' },
    note: 'New: a fixed time of twenty-four hours for the report to reach the District or Sub-divisional Magistrate.' },
  { key: '196-2', title: 'Death or disappearance in custody',
    bnss: { no: 's.196(2)', head: 'Inquiry by Magistrate into cause of death.', text: 'Where,— (a) any person dies or disappears; or (b) rape is alleged to have been committed on any woman, while such person or woman is in the custody of the police or in any other custody authorised by the Magistrate or the Court, under this [[Sanhita]] in addition to the inquiry or investigation held by the police, an inquiry shall be held by the [[Magistrate]] within whose local jurisdiction the offence has been committed.' },
    crpc: { no: 's.176(1A)', head: 'Inquiry by Magistrate into cause of death.', text: 'Where,— (a) any person dies or disappears, or (b) rape is alleged to have been committed on any woman, while such person or woman is in the custody of the police or in any other custody authorised by the Magistrate or the Court, under this [[Code]] in addition to the inquiry or investigation held by the police, an inquiry shall be held by the [[Judicial Magistrate or the Metropolitan Magistrate, as the case may be,]] within whose local jurisdiction the offence has been committed.' },
    note: 'The BNSS has no Metropolitan Magistrates, so "the Magistrate" of the area holds the inquiry. Sub-section (6) adds that the body goes to the Civil Surgeon within twenty-four hours of the death.' },
];

export const DRILLS = {
  '194': { q: 'What changed in s.194 BNSS (old s.174 CrPC)?', options: ['The report now reaches the District or Sub-divisional Magistrate within twenty-four hours, not "forthwith".', 'The inquest is now held by a Judicial Magistrate.', 'No witnesses are needed at the body.'], why: 'A fixed time limit.' },
  '196-2': { q: 'Who holds the inquiry into a death in custody under s.196(2) BNSS (old s.176(1A) CrPC)?', options: ['The Magistrate within whose local jurisdiction the offence was committed.', 'The Judicial or Metropolitan Magistrate.', 'The SP of the district.'], why: 'Metropolitan Magistrates are gone from the BNSS.' },
};

export const AMICUS = [
  { keys: ['194'], ask: 'Mr. Rao, the inquest report says "accidental fall". The defence says the matter ends there. Does it?',
    options: ['No. The inquest records only the apparent cause of death; it is not evidence of who caused it.', 'Yes. The inquest is final.', 'Only if the Magistrate signs it.'],
    say: 'No, My Lord. Section 194 asks the officer to record the apparent cause of death and the injuries he sees. It does not decide who caused the death. Where there is any doubt, the body goes for post-mortem under sub-section (3), and the investigation goes on.',
    why: 's.194(1), (3) BNSS.' },
  { keys: ['196-2'], ask: 'Mr. Rao, the accused escaped from a jail van. Must I hold an inquiry, or may I leave it to the police?',
    options: ['You must. Disappearance from custody authorised by a Court requires a Magistrate\'s inquiry, in addition to the police.', 'You may, if you wish.', 'Only if he is found dead.'],
    say: 'You must, My Lord. Section 196(2) uses the word "shall". Any person who dies or disappears in the custody of the police, or in any other custody authorised by the Magistrate or the Court, brings an inquiry by the Magistrate of the area, in addition to whatever the police do.',
    why: 's.196(2) BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'The inquest report came three days late! "Forthwith" means whenever!', q: 'Which BNSS sub-section now fixes twenty-four hours for the inquest report?', accept: ['194(2)', '194'], show: 's.194(2) BNSS (old s.174(2) CrPC)', clue: 'The inquest section, second sub-section.', why: '"Within twenty-four hours".' },
  { trick: 'Munna ran from a van, not a lock-up. No Magistrate can inquire!', q: 'Which BNSS sub-section requires a Magistrate\'s inquiry into a disappearance from custody?', accept: ['196(2)', '196'], show: 's.196(2) BNSS (old s.176(1A) CrPC)', clue: 'The Magistrate\'s inquiry, second sub-section.', why: '"Any other custody authorised by the Magistrate or the Court".' },
  { trick: 'The inspector summoned the guard\'s old father to the inquest at the station!', q: 'Which BNSS section lets the officer summon witnesses to an inquest, with the same protection for older men and women?', accept: ['195'], show: 's.195 BNSS (old s.175 CrPC)', clue: 'Between the inquest and the Magistrate\'s inquiry.', why: 'Women, males under 15 or above 60, and disabled or acutely ill persons attend only where they reside, unless willing.' },
] };

export const INTRO = { lead: 'This case is about deaths: the inquest and the Magistrate\'s inquiry. Here are the sections, with their old CrPC numbers.', items: [
  ['193', '173', 'Section 193, old CrPC 173: the papers that go with the police report, and further investigation.'],
  ['194', '174', 'Section 194, old CrPC 174: the inquest by the police.'],
  ['195', '175', 'Section 195, old CrPC 175: the power to summon persons to the inquest.'],
  ['196', '176', 'Section 196, old CrPC 176: the Magistrate\'s inquiry into a death, and deaths in custody.'],
] };

export const SEASON = {
  hook: { kicker: 'Bhiwandi · 5 AM', headline: 'The night guard is dead. The manager says he slipped', lines: [
    ['sho', 'Madam, everyone here says accident. Even the watchman.'],
    ['meera', 'Everyone says it, so we write down what we see. Every mark. Every bruise.']] },
  cliff: { kicker: 'Customs office · Nhava Sheva', headline: 'The Dubai shipments had a second consignee', lines: [
    ['sho', 'The gold went to Dubai, madam. The papers were signed in Pune. The money left from Goa.'],
    ['meera', 'Three states and a foreign country. Then the first question is not who did it. It is which court can try it.']] },
};
