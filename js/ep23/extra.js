// Level 23: warrant trials. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep23', CLASS = 23, VIDEO = '6tJ3Y9MZqr8';
export const CAST = {};
export const COVER = [261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273];
export const CRPC = { 261: '238', 262: '239', 263: '240', 264: '241', 265: '242', 266: '243', 267: '244', 268: '245', 269: '246', 270: '247', 271: '248', 272: '249', 273: '250' };
export const MOMENTS = { '261': [174, 'Warrant trial begins: section 261'], '262': [222, 'Discharge: section 262'], '263': [360, 'Framing of charge: section 263'], '273': [1217, 'Compensation for false accusation: section 273'] };

export const PAIRS = [
  { key: '262', title: 'Discharge in a warrant case',
    bnss: { no: 's.262', head: 'When accused shall be discharged.', text: '[[(1) The accused may prefer an application for discharge within a period of sixty days from the date of supply of copies of documents under section 230.]]\n(2) If, upon considering the police report and the documents sent with it under section [[193]] and making such examination, if any, of the accused, [[either physically or through audio-video electronic means,]] as the Magistrate thinks necessary and after giving the prosecution and the accused an opportunity of being heard, the Magistrate considers the charge against the accused to be groundless, he shall discharge the accused, and record his reasons for so doing.' },
    crpc: { no: 's.239', head: 'When accused shall be discharged.', text: 'If, upon considering the police report and the documents sent with it under section [[173]] and making such examination, if any, of the accused as the Magistrate thinks necessary and after giving the prosecution and the accused an opportunity of being heard, the Magistrate considers the charge against the accused to be groundless, he shall discharge the accused, and record his reasons for so doing.' },
    note: 'New: sixty days to apply for discharge, and examination of the accused by audio-video means.' },
];

export const DRILLS = {
  '262': { q: 'What did s.262 BNSS add to old s.239 CrPC?', options: ['Sixty days from supply of copies to apply for discharge; examination of the accused by audio-video means.', 'Discharge by the police.', 'Nothing.'], why: 'Two additions.' },
};

export const AMICUS = [
  { keys: ['262'], ask: 'Mr. Rao, should I discharge Munna?',
    options: ['Only if the charge is groundless, on the police report and documents, after hearing both sides.', 'Yes, rubber stamps are lawful.', 'No, discharge is barred in forgery.'],
    say: 'My Lord, under section 262(2) the question is whether the charge is groundless. The seal of the Pune branch in his parcel, with the forged letters, is not groundless. And his application had to come within sixty days of receiving the copies, under sub-section (1).',
    why: 's.262 BNSS.' },
  { keys: ['262'], ask: 'Mr. Rao, if I find the complaint against the cashier was false, what can I do?',
    options: ['Call on the complainant to show cause and order compensation under s.273.', 'Nothing.', 'Send the complainant to prison at once.'],
    say: 'My Lord, section 273 lets you call upon the complainant to show cause why he should not pay compensation, if the accusation was without reasonable cause. The amount cannot exceed the fine you could impose, and in default he may suffer simple imprisonment.',
    why: 's.273 BNSS (old 250).' },
];

export const BOSS = { place: 'cjm', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Munna can seek discharge in ten years! No hurry!', q: 'Which BNSS sub-section gives sixty days from the supply of copies to apply for discharge in a warrant case?', accept: ['262(1)', '262'], show: 's.262(1) BNSS (old s.239 CrPC)', clue: 'Twenty-three more than the old 239.', why: 'New in the BNSS.' },
  { trick: 'File false complaints? It costs nothing!', q: 'Which BNSS section allows compensation for an accusation without reasonable cause?', accept: ['273'], show: 's.273 BNSS (old s.250 CrPC)', clue: 'The last section of the warrant trial chapter.', why: 'Up to the fine the Magistrate can impose.' },
  { trick: 'Frame the charge whenever you like, Madam! Next year is fine!', q: 'Which BNSS section requires the charge within sixty days of the first hearing on charge in a warrant case?', accept: ['263', '263(1)'], show: 's.263(1) BNSS (old s.240 CrPC)', clue: 'Just after discharge.', why: 'New time limit.' },
] };

export const INTRO = { lead: 'This case is about warrant trials before a Magistrate. Every number here is twenty-three more than the old one.', items: [
  ['261 to 266', '238 to 243', 'Sections 261 to 266, old CrPC 238 to 243: cases on a police report.'],
  ['267 to 270', '244 to 247', 'Sections 267 to 270, old CrPC 244 to 247: cases on a complaint.'],
  ['271 to 273', '248 to 250', 'Sections 271 to 273, old CrPC 248 to 250: conclusion, and compensation.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'Munna asks for discharge. The rubber-stamp defence', lines: [
    ['munna', 'I make stamps! Wedding stamps! Office stamps! Is that a crime?'],
    ['pp', 'When the stamp says "Sahyadri Bank, Pune Branch", and you made it from a photograph? Yes.']] },
  cliff: { kicker: 'Esplanade Court · 4 PM', headline: 'Salim\'s small charge gets a quicker road', lines: [
    ['cjm', 'Salim\'s remaining charge is a summons case. I will try it summarily.'],
    ['meera', 'Summary trial. Fast, short, and the record is brief. But there are limits on what it can punish.']] },
};
