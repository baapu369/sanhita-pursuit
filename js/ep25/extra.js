// Level 25: maintenance. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep25', CLASS = 25, VIDEO = 'YTfzlsUaQzY';
export const CAST = {};
export const COVER = [144, 145, 146, 147];
export const CRPC = { 144: '125', 145: '126', 146: '127', 147: '128' };
export const MOMENTS = { '144': [171, 'Maintenance: section 144'], '145': [944, 'Where to file: section 145'], '147': [2396, 'Enforcement: section 147'], '146': [2825, 'Alteration of allowance: section 146'] };

const P = 'Proceedings under section ';
const Q = ' may be taken against any person in any district— (a) where he is; or (b) where he or his wife resides; or (c) where he last resided with his wife, or as the case may be, with the mother of the illegitimate child';

export const PAIRS = [
  { key: '145-1', title: 'Where maintenance proceedings may be taken',
    bnss: { no: 's.145(1)', head: 'Procedure.', text: '(1) ' + P + '[[144]]' + Q + '; or\n[[(d) where his father or mother resides.]]' },
    crpc: { no: 's.126(1)', head: 'Procedure.', text: '(1) ' + P + '[[125]]' + Q + '.' },
    note: 'New: clause (d), where his father or mother resides.' },
];

export const DRILLS = {
  '145-1': { q: 'What did s.145(1) BNSS add to old s.126(1) CrPC?', options: ['Clause (d): proceedings may also be taken where his father or mother resides.', 'Only the wife\'s district.', 'Nothing.'], why: 'A fourth district.' },
};

export const AMICUS = [
  { keys: ['145-1'], ask: 'Mr. Rao, Kaagaz\'s mother lives in Pune. May she file here, in Bandra?',
    options: ['She may file in Pune, where she resides, under new s.145(1)(d), or in any other district the section names.', 'Only in Goa.', 'Only in Delhi.'],
    say: 'My Lord, section 145(1) now has a clause (d): proceedings may be taken where his father or mother resides. So she may file in Pune. She may also file wherever he is, or wherever he or his wife resides.',
    why: 's.145(1) BNSS.' },
  { keys: ['145-1'], ask: 'Mr. Rao, he says his frozen accounts mean he has no means. Is that the end of it?',
    options: ['No. Sufficient means looks at his capacity and all assets; and his disclosure shows a Dubai account.', 'Yes.', 'Only salary counts.'],
    say: 'No, My Lord. Section 144 asks whether he has sufficient means and neglects or refuses to maintain. An able-bodied man is presumed able to earn. And his own disclosure shows an account in Dubai. Interim maintenance can be ordered now.',
    why: 's.144 BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'My mother must come to Goa to claim maintenance!', q: 'Which BNSS clause lets a parent file where the parent resides?', accept: ['145(1)(d)', '145'], show: 's.145(1)(d) BNSS (new)', clue: 'The procedure section, last clause.', why: 'New in the BNSS.' },
  { trick: 'I won\'t pay! Nothing can be done!', q: 'Which BNSS section enforces maintenance orders, with imprisonment for each month unpaid?', accept: ['147', '144(3)', '144'], show: 's.144(3) and s.147 BNSS (old s.125(3), 128 CrPC)', clue: 'Enforcement.', why: 'A warrant, and up to one month for each month unpaid.' },
  { trick: 'My income doubled? The order stays as it is!', q: 'Which BNSS section allows alteration of the allowance on change in circumstances?', accept: ['146'], show: 's.146 BNSS (old s.127 CrPC)', clue: 'Nineteen more than the old 127.', why: 'Change in circumstances.' },
] };

export const INTRO = { lead: 'This case is about maintenance. Every number here is nineteen more than the old one.', items: [
  ['144', '125', 'Section 144, old CrPC 125: the order for maintenance of wives, children and parents.'],
  ['145', '126', 'Section 145, old CrPC 126: procedure.'],
  ['146, 147', '127, 128', 'Sections 146 and 147, old CrPC 127 and 128: alteration, and enforcement.'],
] };

export const SEASON = {
  hook: { kicker: 'Bandra · 10 AM', headline: 'A wife\'s claim, and a husband who says he is penniless', lines: [
    ['neha', 'He says he has nothing. Let him say it under oath, with his accounts.'],
    ['meera', 'Sufficient means is a question of fact, Mrs. Neha. Facts we have been chasing for months.']] },
  cliff: { kicker: 'City Civil and Sessions Court · 4 PM', headline: 'Vikas is convicted. Kaagaz appeals everything', lines: [
    ['sj', 'Vikas is convicted of murder. Kaagaz, of abetment and criminal conspiracy.'],
    ['def', 'We appeal! The conviction, the sentence, every word!'],
    ['meera', 'An appeal is a right only where the law gives it. Let us see where it gives it.']] },
};
