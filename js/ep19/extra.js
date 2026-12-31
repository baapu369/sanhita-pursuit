// Level 19: commencement of proceedings. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep19', CLASS = 19, VIDEO = 'cSPbIBoTXnI';
export const CAST = {};
export const COVER = [227, 228, 229, 230, 231, 232, 233];
export const CRPC = { 227: '204', 228: '205', 229: '206', 230: '207', 231: '208', 232: '209', 233: '210' };
export const MOMENTS = { '227': [741, 'Issue of process: section 227'], '228': [1010, 'Dispensing with attendance: section 228'], '229': [1848, 'Petty offences: section 229'], '230': [1874, 'Copies to the accused: section 230'], '233': [2329, 'Complaint case and police case: section 233'] };

export const PAIRS = [
  { key: '230', title: 'Copies to the accused, and the victim',
    bnss: { no: 's.230 (opening and the last two provisos)', head: 'Supply to accused of copy of police report and other documents.', text: 'In any case where the proceeding has been instituted on a police report, the Magistrate shall without delay, [[and in no case beyond fourteen days from the date of production or appearance of the accused,]] furnish to the accused [[and the victim (if represented by an advocate)]] free of cost, a copy of each of the following:—\n...\nProvided further that if the Magistrate is satisfied that any [[such]] document is voluminous, he shall, instead of furnishing the accused [[and the victim (if represented by an advocate)]] with a copy thereof, [[may furnish the copies through electronic means or]] direct that he will only be allowed to inspect it either personally or through [[an advocate]] in Court:\n[[Provided also that supply of documents in electronic form shall be considered as duly furnished.]]' },
    crpc: { no: 's.207 (opening and the second proviso)', head: 'Supply to the accused of copy of police report and other documents.', text: 'In any case where the proceeding has been instituted on a police report, the Magistrate shall without delay furnish to the accused, free of cost, a copy of each of the following—\n...\nProvided further that if the Magistrate is satisfied that any [[document referred to in clause (v)]] is voluminous, he shall, instead of furnishing the accused with a copy thereof, direct that he will only be allowed to inspect it either personally or through [[pleader]] in Court.' },
    note: 'Three changes: a fourteen-day limit, copies to the victim represented by an advocate, and electronic supply.' },
];

export const DRILLS = {
  '230': { q: 'What did s.230 BNSS add to old s.207 CrPC?', options: ['A fourteen-day limit, copies to the victim represented by an advocate, and electronic supply.', 'A fee for copies.', 'Copies only after charge.'], why: 'Three changes.' },
};

export const AMICUS = [
  { keys: ['230'], ask: 'Mr. Rao, the accused say the trial cannot begin because they got a pen drive, not paper. Is that right?',
    options: ['No. Supply in electronic form is duly furnished, and voluminous papers may be given electronically.', 'Yes, paper is required.', 'Only the High Court decides.'],
    say: 'No, My Lord. Section 230 now lets the Magistrate furnish voluminous documents through electronic means, and its last proviso says supply in electronic form shall be considered as duly furnished. The fourteen-day limit has been met.',
    why: 's.230 BNSS, provisos.' },
  { keys: ['230'], ask: 'Mr. Rao, the bank\'s advocate asks for copies too. Is the victim entitled?',
    options: ['Yes. The victim, if represented by an advocate, gets copies free of cost.', 'No, only the accused.', 'Only on payment.'],
    say: 'Yes, My Lord. Section 230 now says the Magistrate shall furnish copies to the accused and the victim, if represented by an advocate, free of cost. Sahyadri Bank is the victim and is represented.',
    why: 's.230 BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Paper or nothing! A pen drive is not a copy!', q: 'Which BNSS section says electronic supply of documents is duly furnished?', accept: ['230'], show: 's.230 BNSS (old s.207 CrPC)', clue: 'Twenty-three more than the old 207.', why: 'Last proviso.' },
  { trick: 'The bank complained AND the police charged me. Two trials! Double jeopardy!', q: 'Which BNSS section joins a complaint case with a police investigation on the same offence?', accept: ['233'], show: 's.233 BNSS (old s.210 CrPC)', clue: 'Twenty-three more than the old 210.', why: 'One trial, as if on a police report.' },
  { trick: 'Summon me without a witness list? Fine by me!', q: 'Which BNSS section bars process until the list of prosecution witnesses is filed?', accept: ['227', '227(2)'], show: 's.227(2) BNSS (old s.204(2) CrPC)', clue: 'Issue of process.', why: 'No list, no process.' },
] };

export const INTRO = { lead: 'This case is about the start of the court case. Every number here is twenty-three more than the old one.', items: [
  ['227 to 229', '204 to 206', 'Sections 227 to 229, old CrPC 204 to 206: process, appearance by advocate, petty offences.'],
  ['230 to 232', '207 to 209', 'Sections 230 to 232, old CrPC 207 to 209: copies, and commitment to Sessions.'],
  ['233', '210', 'Section 233, old CrPC 210: a complaint case and a police case on the same offence.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'Forty thousand pages, and a defence that wants every one on paper', lines: [
    ['def', 'No papers, no trial!'],
    ['mag', 'You will have your papers, counsel. On time. In the form the law allows.']] },
  cliff: { kicker: 'Esplanade Court · 6 PM', headline: 'The defence pulls out a calendar', lines: [
    ['def', 'One more thing, Madam. The cheating charge under the old section 417 is barred. The limitation was one year!'],
    ['meera', 'One year under the old law, perhaps. Tomorrow we count the days properly.']] },
};
