// Level 15: bail, part one. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep15', CLASS = 15, VIDEO = 'fVUvDFXPPYw';
export const CAST = { ramesh: { name: 'Ramesh Iyer, Silverline\'s accountant', pitch: 1.0, rate: 1.1, color: '#a9c8ff' } };
export const COVER = [478, 479, 482];
export const CRPC = { 478: '436', 479: '436A', 482: '438' };
export const MOMENTS = { '482': [1950, 'Anticipatory bail: section 482'], '478': [3075, 'Bail in bailable offences: section 478'] };

const D1 = 'Where a person has, during the period of investigation, inquiry or trial under this ';
const D2 = ' of an offence under any law (not being an offence for which the punishment of death ';
const D3 = 'has been specified as one of the punishments under that law) undergone detention for a period extending up to one-half of the maximum period of imprisonment specified for that offence under that law, he shall be released by the Court on ';
const D4 = 'Provided further that no such person shall in any case be detained during the period of investigation, inquiry or trial for more than the maximum period of imprisonment provided for the said offence under that law.';
const D5 = 'the Court may, after hearing the Public Prosecutor and for reasons to be recorded by it in writing, order the continued detention of such person for a period longer than one-half of the said period or release him on bail ';

export const PAIRS = [
  { key: '479-1', title: 'Maximum detention of an undertrial',
    bnss: { no: 's.479(1)', head: 'Maximum period for which undertrial prisoner can be detained.', text: D1 + '[[Sanhita]]' + D2 + '[[or life imprisonment]] ' + D3 + '[[bail]]:\n[[Provided that where such person is a first-time offender (who has never been convicted of any offence in the past) he shall be released on bond by the Court, if he has undergone detention for the period extending up to one-third of the maximum period of imprisonment specified for such offence under that law:]]\nProvided further that ' + D5 + '[[bond instead of his bond]]:\nProvided also that no such person shall in any case be detained during the period of investigation, inquiry or trial for more than the maximum period of imprisonment provided for the said offence under that law.' },
    crpc: { no: 's.436A', head: 'Maximum period for which an undertrial prisoner can be detained.', text: D1 + '[[Code]]' + D2 + D3 + '[[his personal bond with or without sureties]]:\nProvided that ' + D5 + '[[instead of the personal bond with or without sureties]]:\n' + D4 },
    note: 'New: the one-third rule for first-time offenders; offences with life imprisonment are also excluded; sub-sections (2) and (3) bar relief where several cases are pending and make the jail superintendent apply.' },
  { key: '482', title: 'Anticipatory bail',
    bnss: { no: 's.482(1)', head: 'Direction for grant of bail to person apprehending arrest.', text: '(1) When any person has reason to believe that he may be arrested on an accusation of having committed a non-bailable offence, he may apply to the High Court or the Court of Session for a direction under this section; and that Court may, if it thinks fit, direct that in the event of such arrest, he shall be released on bail.' },
    crpc: { no: 's.438(1)', head: 'Direction for grant of bail to person apprehending arrest.', text: '(1) Where any person has reason to believe that he may be arrested on accusation of having committed a non-bailable offence, he may apply to the High Court or the Court of Session for a direction under this section that in the event of such arrest he shall be released on bail; [[and that Court may, after taking into consideration, inter alia, the following factors, namely:— (i) the nature and gravity of the accusation; (ii) the antecedents of the applicant including the fact as to whether he has previously undergone imprisonment on conviction by a Court in respect of any cognizable offence; (iii) the possibility of the applicant to flee from justice; and (iv) where the accusation has been made with the object of injuring or humiliating the applicant by having him so arrested, either reject the application forthwith or issue an interim order for the grant of anticipatory bail:]]\n[[Provided that, where the High Court or, as the case may be, the Court of Session, has not passed any interim order under this sub-section or has rejected the application for grant of anticipatory bail, it shall be open to an officer in-charge of a police station to arrest, without warrant the applicant on the basis of the accusation apprehended in such application.]]' },
    note: 'Old s.438(1) CrPC listed factors for the Court to weigh (the nature and gravity of the accusation, the applicant\'s antecedents, the chance of his fleeing, and whether the accusation was made to humiliate him) and allowed an interim order. The BNSS keeps only the bare power. Sub-section (4) now excludes BNS s.65 and s.70(2).' },
];

export const DRILLS = {
  '479-1': { q: 'What is new in s.479(1) BNSS (old s.436A CrPC)?', options: ['A first-time offender is released on bond after one-third of the maximum term; life-imprisonment offences are excluded too.', 'Undertrials are released after one-fourth.', 'The police release undertrials.'], why: 'Two changes in sub-section (1).' },
  '482': { q: 'Old s.438 CrPC (anticipatory bail) is now which BNSS section?', options: ['s.482', 's.480', 's.484'], why: 'Section 482 BNSS.' },
};

export const AMICUS = [
  { keys: ['479-1'], ask: 'Mr. Rao, Gopal Shinde has spent twenty months in jail. He has never been convicted before. The offence carries five years. What does the law say?',
    options: ['He shall be released on bond: one-third of five years is twenty months.', 'He must wait for thirty months.', 'Nothing; the PP must consent.'],
    say: 'My Lord, he is a first-time offender. The first proviso to section 479(1) says he shall be released on bond once he has undergone one-third of the maximum term. One-third of five years is twenty months. Unless he has other cases pending, which would bring in sub-section (2), he is entitled to go.',
    why: 's.479(1) and (2) BNSS.' },
  { keys: ['482'], ask: 'Mr. Rao, should I grant the accountant anticipatory bail?',
    options: ['The Court may, if it thinks fit, with conditions: available for interrogation, no contact with witnesses, passport deposited.', 'It must be granted as of right.', 'It cannot be granted in a fraud case.'],
    say: 'It is your discretion, My Lord. Section 482(1) says the Court may, if it thinks fit. If you grant it, sub-section (2) lets you require him to be available for interrogation, not to approach witnesses, and not to leave India without your permission.',
    why: 's.482(1), (2) BNSS.' },
];

export const BOSS = { place: 'sessions', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Salim has no surety. So he stays inside forever!', q: 'Which BNSS section makes bail a right in a bailable offence, with an indigent person released on his own bond?', accept: ['478'], show: 's.478 BNSS (old s.436 CrPC)', clue: 'Two before the undertrial section.', why: 'No bail bond within a week: presumed indigent.' },
  { trick: 'Gopal is a first offender? So what! He waits for half like everyone!', q: 'Which BNSS sub-section releases a first-time offender after one-third?', accept: ['479(1)', '479'], show: 's.479(1) BNSS (old s.436A CrPC)', clue: 'The undertrial section.', why: 'First proviso.' },
  { trick: 'Anticipatory bail? Any Magistrate in Thane will give it to me!', q: 'Which BNSS section limits anticipatory bail to the High Court and the Court of Session?', accept: ['482'], show: 's.482 BNSS (old s.438 CrPC)', clue: 'Old 438.', why: 'Only the two superior Courts.' },
] };

export const INTRO = { lead: 'This case is about bail, part one. Here are the sections, with their old CrPC numbers.', items: [
  ['478', '436', 'Section 478, old CrPC 436: bail in bailable offences.'],
  ['479', '436A', 'Section 479, old CrPC 436A: the maximum detention of an undertrial.'],
  ['482', '438', 'Section 482, old CrPC 438: anticipatory bail.'],
] };

export const SEASON = {
  hook: { kicker: 'Sahar police chowki · midnight', headline: 'Three men in custody, one more afraid of it', lines: [
    ['kaagaz', 'I will be out by breakfast, Inspector!'],
    ['meera', 'Maybe. But not by the door you think. Tonight, each of you gets exactly the bail the law gives. No more.']] },
  cliff: { kicker: 'Esplanade Court · 4 PM', headline: 'Kaagaz\'s regular bail comes up tomorrow', lines: [
    ['def', 'The Magistrate will hear my client\'s bail tomorrow. Seven years maximum. He will walk.'],
    ['meera', 'Section 480 has a few things to say about that. And forgery of a valuable security carries life.']] },
};
