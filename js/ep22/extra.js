// Level 22: the Sessions trial. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep22', CLASS = 22, VIDEO = 'a9LxqvEh8b8';
export const CAST = { vikas: { name: 'Vikas, Gopal\'s nephew', pitch: 0.95, rate: 1.12, color: '#c7a0ff' } };
export const COVER = [248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260];
export const CRPC = { 248: '225', 249: '226', 250: '227', 251: '228', 252: '229', 253: '230', 254: '231', 255: '232', 256: '233', 257: '234', 258: '235', 259: '236', 260: '237' };
export const MOMENTS = { '248': [68, 'The Sessions trial begins: section 248'], '250': [614, 'Discharge: section 250'] };

const D = 'If, upon consideration of the record of the case and the documents submitted therewith, and after hearing the submissions of the accused and the prosecution in this behalf, the Judge considers that there is not sufficient ground for proceeding against the accused, he shall discharge the accused and record his reasons for so doing.';
const J = 'After hearing arguments and points of law (if any), the Judge shall give a judgment in the case';

export const PAIRS = [
  { key: '250', title: 'Discharge in a Sessions case',
    bnss: { no: 's.250', head: 'Discharge.', text: '[[(1) The accused may prefer an application for discharge within a period of sixty days from the date of commitment of the case under section 232.]]\n(2) ' + D },
    crpc: { no: 's.227', head: 'Discharge.', text: D },
    note: 'New: a sixty-day window for the accused to apply for discharge.' },
  { key: '258', title: 'Judgment in a Sessions case',
    bnss: { no: 's.258(1)', head: 'Judgment of acquittal or conviction.', text: '(1) ' + J + '[[, as soon as possible, within a period of thirty days from the date of completion of arguments, which may be extended to a period of forty-five days for reasons to be recorded in writing]].' },
    crpc: { no: 's.235(1)', head: 'Judgment of acquittal or conviction.', text: '(1) ' + J + '.' },
    note: 'New: thirty days, extendable to forty-five.' },
];

export const DRILLS = {
  '250': { q: 'What did s.250 BNSS add to old s.227 CrPC?', options: ['A sixty-day window from commitment to apply for discharge.', 'Discharge by the police.', 'No change.'], why: 'New sub-section (1).' },
  '258': { q: 'What did s.258(1) BNSS add to old s.235(1) CrPC?', options: ['Judgment within thirty days of arguments, extendable to forty-five.', 'Judgment within a year.', 'No change.'], why: 'A clock on judgments.' },
};

export const AMICUS = [
  { keys: ['250'], ask: 'Mr. Rao, should I discharge Kaagaz?',
    options: ['Only if there is not sufficient ground for proceeding; the application must be within sixty days of commitment.', 'Yes, he was in Goa.', 'No, discharge is never allowed in murder.'],
    say: 'My Lord, section 250(2) asks only whether there is sufficient ground for proceeding, on the record and the documents. Proof comes later. The calls to Vikas and the register entry in his hand are ground enough. And his application must have come within sixty days of commitment under sub-section (1).',
    why: 's.250 BNSS.' },
  { keys: ['258'], ask: 'Mr. Rao, arguments are over. How long do I have for judgment?',
    options: ['Thirty days, extendable to forty-five for reasons recorded in writing.', 'No limit.', 'Ninety days.'],
    say: 'Thirty days from the completion of arguments, My Lord, under section 258(1). If you need more, you may extend to forty-five days, but you must record your reasons in writing.',
    why: 's.258(1) BNSS.' },
];

export const BOSS = { place: 'sessions', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'I\'ll apply for discharge next year! Any time I like!', q: 'Which BNSS section gives sixty days from commitment to apply for discharge in a Sessions case?', accept: ['250', '250(1)'], show: 's.250(1) BNSS (old s.227 CrPC)', clue: 'Twenty-three more than the old 227.', why: 'New time limit.' },
  { trick: 'The judge can wait forever before deciding!', q: 'Which BNSS sub-section requires judgment within thirty days of arguments?', accept: ['258(1)', '258'], show: 's.258(1) BNSS (old s.235(1) CrPC)', clue: 'Judgment of acquittal or conviction.', why: 'Extendable to forty-five.' },
  { trick: 'No evidence against me? Then let\'s hear my defence anyway, for a few years!', q: 'Which BNSS section requires acquittal when there is no evidence that the accused committed the offence?', accept: ['255'], show: 's.255 BNSS (old s.232 CrPC)', clue: 'Twenty-three more than the old 232.', why: 'Acquittal before defence.' },
] };

export const INTRO = { lead: 'This case is about the Sessions trial. Every number here is twenty-three more than the old one.', items: [
  ['248 to 251', '225 to 228', 'Sections 248 to 251, old CrPC 225 to 228: opening, discharge, charge.'],
  ['252 to 257', '229 to 234', 'Sections 252 to 257, old CrPC 229 to 234: plea, evidence, defence, arguments.'],
  ['258 to 260', '235 to 237', 'Sections 258 to 260, old CrPC 235 to 237: judgment, previous conviction, special cases.'],
] };

export const SEASON = {
  hook: { kicker: 'City Civil and Sessions Court · 11 AM', headline: 'A murder trial, and Kaagaz wants out before it begins', lines: [
    ['kaagaz', 'I was in Goa! I want a discharge!'],
    ['sj', 'You will get a decision, Mr Kaagaz. Within the time the law now sets.']] },
  cliff: { kicker: 'Esplanade Court · next morning', headline: 'The smaller cases still wait in the Magistrate\'s court', lines: [
    ['pp', 'The murder is with the Sessions Court. But Salim\'s cheating and Munna\'s forgeries are warrant cases before the Magistrate.'],
    ['meera', 'Then another trial, another set of steps. Different from the Sessions trial in ways that matter.']] },
};
