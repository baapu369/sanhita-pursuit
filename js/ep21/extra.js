// Level 21: the charge. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep21', CLASS = 21, VIDEO = 'qQiigrXyzaw';
export const CAST = {};
export const COVER = [234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247];
export const CRPC = { 234: '211', 235: '212', 236: '213', 237: '214', 238: '215', 239: '216', 240: '217', 241: '218', 242: '219', 243: '220', 244: '221', 245: '222', 246: '223', 247: '224' };
export const MOMENTS = { '234': [65, 'Contents of the charge: section 234'], '242': [626, 'Same kind within a year: section 242'], '239': [1179, 'Alteration of charge: section 239'], '241': [1678, 'Separate charges: section 241'], '243': [2193, 'Same transaction: section 243'] };

const J = 'When a person is accused of more offences than one of the same kind committed within the space of twelve months from the first to the last of such offences, whether in respect of the same person or not, he may be charged with, and tried at one trial for, any number of them not exceeding ';
const G = 'When the accused is charged with criminal breach of trust or dishonest misappropriation of money or other movable property, it shall be sufficient to specify the gross sum or, as the case may be, describe the movable property in respect of which the offence is alleged to have been committed, and the dates between which the offence is alleged to have been committed, without specifying particular items or exact dates, and the charge so framed shall be deemed to be a charge of one offence within the meaning of section ';

export const PAIRS = [
  { key: '242', title: 'Offences of the same kind within a year',
    bnss: { no: 's.242(1)', head: 'Three offences of same kind within year may be charged together.', text: J + '[[five]].' },
    crpc: { no: 's.219(1)', head: 'Three offences of same kind within year may be charged together.', text: J + '[[three]].' },
    note: 'The BNSS raised the number from three to five, though the heading still says three.' },
  { key: '235-2', title: 'Charge for criminal breach of trust',
    bnss: { no: 's.235(2)', head: 'Particulars as to time, place and person.', text: '(2) ' + G + '[[242]]:\nProvided that the time included between the first and last of such dates shall not exceed one year.' },
    crpc: { no: 's.212(2)', head: 'Particulars as to time, place and person.', text: '(2) ' + G + '[[219]]:\nProvided that the time included between the first and last of such dates shall not exceed one year.' },
    note: 'Only the cross-reference changed. This is the charge for Gopal, under BNS s.316 (old IPC 405 to 409).' },
];

export const DRILLS = {
  '242': { q: 'How many offences of the same kind within twelve months may be tried together under s.242 BNSS (old s.219 CrPC)?', options: ['Five (CrPC: three).', 'Three.', 'Any number.'], why: 'The number changed.' },
  '235-2': { q: 'Old s.212(2) CrPC is now which BNSS sub-section?', options: ['s.235(2)', 's.242(2)', 's.234(2)'], why: 'Same text.' },
};

export const AMICUS = [
  { keys: ['242'], ask: 'Mr. Rao, can I try all five forged letters of credit in one trial?',
    options: ['Yes. Same kind, within twelve months, not exceeding five: s.242(1).', 'No, only three.', 'Only one per trial.'],
    say: 'Yes, My Lord. Section 242(1) now allows any number not exceeding five offences of the same kind, committed within twelve months from the first to the last. The CrPC allowed three. All five are punishable under the same section with the same punishment, so they are of the same kind.',
    why: 's.242(1), (2) BNSS.' },
  { keys: ['235-2'], ask: 'Mr. Rao, the defence says Gopal\'s charge must list every carton taken. Must it?',
    options: ['No. The gross sum and the dates between which suffice, if the span is not over one year.', 'Yes, every carton.', 'Only the first and last.'],
    say: 'No, My Lord. For criminal breach of trust, section 235(2) lets the charge state the gross sum and the dates between which the offence was committed, without particular items. It is deemed one offence, provided the first and last dates are within one year. Eleven months here.',
    why: 's.235(2) BNSS.' },
];

export const BOSS = { place: 'cjm', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Five forgeries means five trials! I will drag this out for ten years!', q: 'Which BNSS section lets up to five offences of the same kind within a year be tried together?', accept: ['242', '242(1)'], show: 's.242(1) BNSS (old s.219 CrPC)', clue: 'Twenty-three more than the old 219.', why: 'Five, not three.' },
  { trick: 'The charge has a wrong date! The whole trial is void!', q: 'Which BNSS section says an error in the charge is not material unless the accused was misled?', accept: ['238'], show: 's.238 BNSS (old s.215 CrPC)', clue: 'Effect of errors.', why: 'Failure of justice is needed.' },
  { trick: 'You added forgery in the middle of the trial! Unfair!', q: 'Which BNSS section allows the Court to alter or add to a charge before judgment?', accept: ['239'], show: 's.239 BNSS (old s.216 CrPC)', clue: 'Twenty-three more than the old 216.', why: 'With safeguards for the accused.' },
] };

export const INTRO = { lead: 'This case is about the charge. Every number here is twenty-three more than the old one.', items: [
  ['234 to 237', '211 to 214', 'Sections 234 to 237, old CrPC 211 to 214: what a charge contains.'],
  ['238 to 240', '215 to 217', 'Sections 238 to 240, old CrPC 215 to 217: errors, alteration, recalling witnesses.'],
  ['241 to 247', '218 to 224', 'Sections 241 to 247, old CrPC 218 to 224: joinder of charges.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'Five letters of credit, one trial', lines: [
    ['def', 'Five charges? Then five trials. That is the law!'],
    ['pp', 'That was the law, counsel. The Sanhita gives us five in one.']] },
  cliff: { kicker: 'Esplanade Court · 5 PM', headline: 'The guard\'s death was murder. The case goes to the Sessions Court', lines: [
    ['sho', 'Madam, the post-mortem and the stock register together: Ganpat was pushed. Gopal\'s nephew Vikas did it, on Kaagaz\'s orders.'],
    ['cjm', 'Murder is triable exclusively by the Court of Session. I commit the case.'],
    ['meera', 'Then the Sessions Judge decides: discharge, or charge. And Kaagaz has already filed for discharge.']] },
};
