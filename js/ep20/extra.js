// Level 20: limitation. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep20', CLASS = 20, VIDEO = 'B05ugxK67gI';
export const CAST = {};
export const COVER = [513, 514, 515, 516, 517, 518, 519];
export const CRPC = { 513: '467', 514: '468', 515: '469', 516: '470', 517: '471', 518: '472', 519: '473' };
export const MOMENTS = { '513': [175, 'Limitation begins: section 513'], '514': [272, 'The limitation ladder: section 514'], '515': [586, 'When time starts: section 515'], '516': [755, 'Time excluded: section 516'], '518': [1097, 'Continuing offences: section 518'], '519': [1150, 'Extension: section 519'] };

const L2 = '(2) The period of limitation shall be— (a) six months, if the offence is punishable with fine only; (b) one year, if the offence is punishable with imprisonment for a term not exceeding one year; (c) three years, if the offence is punishable with imprisonment for a term exceeding one year but not exceeding three years.\n(3) For the purposes of this section, the period of limitation, in relation to offences which may be tried together, shall be determined with reference to the offence which is punishable with the more severe punishment or, as the case may be, the most severe punishment.';

export const PAIRS = [
  { key: '514', title: 'Bar to cognizance after limitation',
    bnss: { no: 's.514', head: 'Bar to taking cognizance after lapse of period of limitation.', text: '(1) Except as otherwise provided in this [[Sanhita]], no Court shall take cognizance of an offence of the category specified in sub-section (2), after the expiry of the period of limitation.\n' + L2 + '\n[[Explanation.—For the purpose of computing the period of limitation, the relevant date shall be the date of filing complaint under section 223 or the date of recording of information under section 173.]]' },
    crpc: { no: 's.468', head: 'Bar to taking cognizance after lapse of the period of limitation.', text: '(1) Except as otherwise provided [[elsewhere]] in this [[Code]], no Court shall take cognizance of an offence of the category specified in sub-section (2), after the expiry of the period of limitation.\n' + L2 },
    note: 'New: the Explanation fixes the relevant date as the filing of the complaint or the recording of the FIR, as the Supreme Court held in Sarah Mathew (2014).' },
];

export const DRILLS = {
  '514': { q: 'What did s.514 BNSS add to old s.468 CrPC?', options: ['An Explanation: the relevant date is the filing of the complaint or recording of the FIR.', 'A seven-year limitation.', 'Limitation for all offences.'], why: 'The ladder is unchanged.' },
};

export const AMICUS = [
  { keys: ['514'], ask: 'Mr. Rao, the complaint was filed within three years, but I took cognizance after. Is the prosecution barred?',
    options: ['No. The Explanation to s.514 makes the date of filing the complaint the relevant date.', 'Yes, cognizance date governs.', 'Only the High Court can decide.'],
    say: 'No, My Lord. The Explanation to section 514 now says that for computing limitation the relevant date is the date of filing the complaint under section 223, or of recording the information under section 173. The complainant cannot suffer for the Court\'s delay.',
    why: 'Explanation to s.514 BNSS.' },
  { keys: ['514'], ask: 'Mr. Rao, cheating under the old section 417 had one year. Does that help Salim?',
    options: ['No. His offence under BNS s.318(2) carries up to three years, so the limitation is three years.', 'Yes, one year applies.', 'No limitation at all.'],
    say: 'No, My Lord. Limitation follows the punishment for the offence charged. Section 318(2) of the BNS punishes simple cheating with up to three years. So section 514(2)(c) gives three years, counted from when the bank first knew, leaving out that first day.',
    why: 's.514(2)(c) and s.515 BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'The Magistrate took cognizance late! So the case is dead!', q: 'Which BNSS section\'s Explanation makes the date of filing the complaint the relevant date?', accept: ['514'], show: 's.514 BNSS (old s.468 CrPC)', clue: 'Forty-six more than the old 468.', why: 'The Explanation is new.' },
  { trick: 'The bank found out late? Too bad! Time ran from the day I cheated!', q: 'Which BNSS section starts time from the first day of knowledge?', accept: ['515'], show: 's.515 BNSS (old s.469 CrPC)', clue: 'Just after the bar.', why: 'Knowledge of the aggrieved person or the police.' },
  { trick: 'Limitation expired. No judge can ever extend it!', q: 'Which BNSS section lets the Court extend limitation in the interests of justice?', accept: ['519'], show: 's.519 BNSS (old s.473 CrPC)', clue: 'The last section of the Chapter.', why: 'Delay properly explained, or interests of justice.' },
] };

export const INTRO = { lead: 'This case is about limitation. Every number here is forty-six more than the old one.', items: [
  ['513, 514', '467, 468', 'Sections 513 and 514, old CrPC 467 and 468: definitions, and the bar after the period.'],
  ['515', '469', 'Section 515, old CrPC 469: when the period begins.'],
  ['516, 517', '470, 471', 'Sections 516 and 517, old CrPC 470 and 471: time excluded.'],
  ['518, 519', '472, 473', 'Sections 518 and 519, old CrPC 472 and 473: continuing offences, and extension.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'One year or three? The defence brings a calendar to court', lines: [
    ['def', 'Section 417! One year! The case is dead!'],
    ['meera', 'The case is three years old in the law\'s eyes, counsel. Not one. Let me count with you.']] },
  cliff: { kicker: 'Nashik highway · 8 PM', headline: 'Salim is found. And so is a diary with Kaagaz\'s handwriting', lines: [
    ['driver', 'He told me to run, madam! He said the charge would be framed tomorrow and I would hang with him!'],
    ['meera', 'Nobody hangs for cheating, Salim. But the charge is tomorrow. And every word of it matters.']] },
};
