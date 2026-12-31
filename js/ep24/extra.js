// Level 24: summons and summary trials. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep24', CLASS = 24, VIDEO = 'YPrjHlUB4iY';
export const CAST = {};
export const COVER = [274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287, 288];
export const CRPC = { 274: '251', 275: '252', 276: '253', 277: '254', 278: '255', 279: '256', 280: '257', 281: '258', 282: '259', 283: '260', 284: '261', 285: '262', 286: '263', 287: '264', 288: '265' };
export const MOMENTS = { '283': [39, 'Summary trials: section 283'], '274': [127, 'Summons trial: section 274'] };

export const PAIRS = [
  { key: '283', title: 'Power to try summarily',
    bnss: { no: 's.283(1) opening and (i); (2)', head: 'Power to try summarily.', text: '(1) Notwithstanding anything contained in this Sanhita— (a) any Chief Judicial Magistrate; (b) Magistrate of the first class, [[shall]] try in a summary way all or any of the following offences:— (i) theft, under sub-section (2) of section 303, section 305 or section 306 of the Bharatiya Nyaya Sanhita, 2023 where the value of the property stolen does not exceed [[twenty thousand rupees]]; ...\n[[(2) The Magistrate may, after giving the accused a reasonable opportunity of being heard, for reasons to be recorded in writing, try in a summary way all or any of the offences not punishable with death or imprisonment for life or imprisonment for a term exceeding three years: Provided that no appeal shall lie against the decision of a Magistrate to try a case in a summary way under this sub-section.]]' },
    crpc: { no: 's.260(1) opening, (i) and (ii)', head: 'Power to try summarily.', text: '(1) Notwithstanding anything contained in this Code— (a) any Chief Judicial Magistrate; (b) [[any Metropolitan Magistrate; (c) any Magistrate of the first class specially empowered in this behalf by the High Court]], [[may, if he thinks fit,]] try in a summary way all or any of the following offences:— [[(i) offences not punishable with death, imprisonment for life or imprisonment for a term exceeding two years;]] (ii) theft, under section 379, section 380 or section 381 of the Indian Penal Code, where the value of the property stolen does not exceed [[two thousand rupees]]; ...' },
    note: 'Summary trial of listed offences is now mandatory ("shall"); the theft limit rises from two thousand to twenty thousand rupees; and sub-section (2) lets any offence up to three years be tried summarily after hearing the accused.' },
];

export const DRILLS = {
  '283': { q: 'What did s.283 BNSS change in old s.260 CrPC?', options: ['"Shall" for listed offences; theft limit ₹20,000 (was ₹2,000); offences up to three years may be tried summarily after hearing the accused.', 'Summary trials abolished.', 'Sentence cap raised to two years.'], why: 'Three changes.' },
};

export const AMICUS = [
  { keys: ['283'], ask: 'Mr. Rao, may I try Salim\'s case summarily?',
    options: ['Yes. Any offence up to three years, after hearing the accused, for written reasons: s.283(2).', 'No, only listed thefts.', 'Only the Sessions Court can.'],
    say: 'Yes, My Lord. Section 283(2) is new. The Magistrate may, after giving the accused a reasonable opportunity of being heard and recording reasons, try summarily any offence not punishable with more than three years. No appeal lies against that decision. But in a summary trial the sentence cannot exceed three months.',
    why: 's.283(2) and s.285 BNSS.' },
  { keys: ['283'], ask: 'Mr. Rao, and the boy\'s bicycle theft?',
    options: ['The CJM shall try it summarily: theft up to twenty thousand rupees, s.283(1)(i).', 'It must go to Sessions.', 'It must be a warrant trial.'],
    say: 'My Lord, section 283(1) now says the Chief Judicial Magistrate or a Magistrate of the first class shall try summarily a theft where the value does not exceed twenty thousand rupees. The bicycle was worth nine thousand.',
    why: 's.283(1)(i) BNSS.' },
];

export const BOSS = { place: 'cjm', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Summary trial only up to two thousand rupees! My runner walks free!', q: 'Which BNSS section raised the summary theft limit to twenty thousand rupees?', accept: ['283', '283(1)'], show: 's.283(1) BNSS (old s.260 CrPC)', clue: 'Twenty-three more than the old 260.', why: 'Twenty thousand.' },
  { trick: 'Give him one year in the summary trial! Teach him a lesson!', q: 'Which BNSS section caps a summary-trial sentence at three months?', accept: ['285', '285(2)'], show: 's.285(2) BNSS (old s.262(2) CrPC)', clue: 'Two after the power to try summarily.', why: 'Three months.' },
  { trick: 'A summons case can never become a warrant case!', q: 'Which BNSS section lets a summons case be converted into a warrant case?', accept: ['282'], show: 's.282 BNSS (old s.259 CrPC)', clue: 'Just before summary trials.', why: 'Offences over six months, in the interests of justice.' },
] };

export const INTRO = { lead: 'This case is about the fast track. Every number here is twenty-three more than the old one.', items: [
  ['274 to 282', '251 to 259', 'Sections 274 to 282, old CrPC 251 to 259: summons cases.'],
  ['283 to 288', '260 to 265', 'Sections 283 to 288, old CrPC 260 to 265: summary trials.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'Salim pleads guilty to the smallest charge', lines: [
    ['driver', 'I kept the fuel money, Madam. I will not lie about it.'],
    ['cjm', 'Then the law will be quick with you, Salim. Quick, and fair.']] },
  cliff: { kicker: 'Family Court, Bandra · 10 AM', headline: 'Neha files for maintenance. And the money trail lights up', lines: [
    ['neha', 'He has not paid for our son in six months. I want maintenance. And I want the Court to see his real income.'],
    ['meera', 'Section 144. And if she proves his income, she proves where the money went.']] },
};
