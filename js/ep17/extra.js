// Level 17: arrest. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep17', CLASS = 17, VIDEO = 'MhfohmfPcp0';
export const CAST = {};
export const COVER = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62];
export const CRPC = { 35: '41, 41A', 36: '41B', 37: '41C', 38: '41D', 39: '42', 40: '43', 41: '44', 42: '45', 43: '46', 44: '47', 45: '48', 46: '49', 47: '50', 48: '50A', 49: '51', 50: '52', 51: '53', 52: '53A', 53: '54', 54: '54A', 55: '55', 56: '55A', 57: '56', 58: '57', 59: '58', 60: '59', 61: '60', 62: '60A' };
export const MOMENTS = { '35': [297, 'Arrest without warrant: section 35'], '39': [716, 'Refusal of name and residence: section 39'], '41': [765, 'Arrest by a Magistrate: section 41'], '38': [1380, 'Meeting an advocate: section 38'], '43': [2146, 'Handcuffs: section 43(3)'], '54': [3082, 'Identification of the arrested person: section 54'] };

export const PAIRS = [
  { key: '35-3', title: 'Notice of appearance',
    bnss: { no: 's.35(3), (6)', head: 'When police may arrest without warrant.', text: '(3) The police officer shall, in all cases where the arrest of a person is not required under [[sub-section (1)]] issue a notice directing the person against whom a reasonable complaint has been made, or credible information has been received, or a reasonable suspicion exists that he has committed a cognizable offence, to appear before him or at such other place as may be specified in the notice.\n(6) Where such person, at any time, fails to comply with the terms of the notice or is unwilling to identify himself, the police officer may, subject to such orders as may have been passed by a competent Court in this behalf, arrest him for the offence mentioned in the notice.' },
    crpc: { no: 's.41A(1), (4)', head: 'Notice of appearance before police officer.', text: '(1) The police officer shall, in all cases where the arrest of a person is not required under [[the provisions of sub-section (1) of section 41]], issue a notice directing the person against whom a reasonable complaint has been made, or credible information has been received, or a reasonable suspicion exists that he has committed a cognizable offence, to appear before him or at such other place as may be specified in the notice.\n(4) Where such person, at any time, fails to comply with the terms of the notice or is unwilling to identify himself, the police officer may, subject to such orders as may have been passed by a competent Court in this behalf, arrest him for the offence mentioned in the notice.' },
    note: 'The old s.41A now sits inside s.35 as sub-sections (3) to (6).' },
  { key: '35-7', title: 'The elderly and the infirm',
    bnss: { no: 's.35(7)', head: 'When police may arrest without warrant.', text: '[[No arrest shall be made without prior permission of an officer not below the rank of Deputy Superintendent of Police in case of an offence which is punishable for imprisonment of less than three years and such person is infirm or is above sixty years of age.]]' },
    crpc: null, note: 'New in the BNSS. The CrPC had no such rule.' },
  { key: '43-3', title: 'Handcuffs',
    bnss: { no: 's.43(3)', head: 'Arrest how made.', text: '[[The police officer may, keeping in view the nature and gravity of the offence, use handcuff while making the arrest of a person or while producing such person before the court who is a habitual or repeat offender, or who escaped from custody, or who has committed offence of organised crime, terrorist act, drug related crime, or illegal possession of arms and ammunition, murder, rape, acid attack, counterfeiting of coins and currency-notes, human trafficking, sexual offence against children, or offence against the State.]]' },
    crpc: null, note: 'New in the BNSS. Under the CrPC, handcuffing was governed by Supreme Court judgments such as Prem Shankar Shukla (1980).' },
];

export const DRILLS = {
  '35-3': { q: 'Old s.41A CrPC (notice of appearance) is now where in the BNSS?', options: ['s.35(3) to (6)', 's.41', 's.36'], why: 'Folded into s.35.' },
  '35-7': { q: 'What does s.35(7) BNSS require?', options: ['DSP\'s prior permission to arrest an infirm person, or one above sixty, for an offence under three years.', 'A warrant for every arrest of a woman.', 'Magistrate\'s permission for every arrest.'], why: 'New in the BNSS.' },
  '43-3': { q: 'What did s.43(3) BNSS add?', options: ['Handcuffs for listed categories, such as escapees and habitual offenders, keeping in view the nature and gravity of the offence.', 'A ban on all handcuffs.', 'Handcuffs for every arrest.'], why: 'New in the BNSS.' },
};

export const AMICUS = [
  { keys: ['35-7'], ask: 'Mr. Rao, the watchman is sixty-five and the offence carries two years. The SHO arrested him at night. Lawful?',
    options: ['Not without the prior permission of an officer not below DSP.', 'Yes, the SHO may.', 'Only a woman officer could.'],
    say: 'No, My Lord. Section 35(7) is new and plain. For an offence punishable with less than three years, where the person is infirm or above sixty, no arrest shall be made without the prior permission of an officer not below the rank of Deputy Superintendent of Police.',
    why: 's.35(7) BNSS.' },
  { keys: ['43-3'], ask: 'Mr. Rao, may the police bring this accused to court in handcuffs?',
    options: ['Yes, if he is in a listed category, such as one who escaped from custody, keeping in view the nature and gravity of the offence.', 'Never.', 'Only with the accused\'s consent.'],
    say: 'Only in the listed cases, My Lord. Section 43(3) allows handcuffs for a habitual or repeat offender, one who escaped from custody, and offences like organised crime, terror, murder, rape, counterfeiting and others, keeping in view the nature and gravity of the offence. This accused escaped from a jail van.',
    why: 's.43(3) BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Arrest the old watchman tonight! Age is just a number!', q: 'Which BNSS sub-section needs a DSP\'s permission to arrest a person above sixty for an offence under three years?', accept: ['35(7)', '35'], show: 's.35(7) BNSS (new)', clue: 'The arrest-without-warrant section, seventh sub-section.', why: 'New in the BNSS.' },
  { trick: 'Leela got a notice. So she can be arrested whenever you like!', q: 'Which BNSS section now holds the notice of appearance (old 41A)?', accept: ['35', '35(3)'], show: 's.35(3) BNSS (old s.41A CrPC)', clue: 'The same section as arrest without warrant.', why: 'No arrest while she complies, unless reasons are recorded.' },
  { trick: 'Handcuffs are banned! Take them off Munna!', q: 'Which BNSS sub-section permits handcuffs for an escapee?', accept: ['43(3)', '43'], show: 's.43(3) BNSS (new)', clue: 'The section on how an arrest is made, third sub-section.', why: '"Who escaped from custody".' },
] };

export const INTRO = { lead: 'This case is about arrest. Here are the main sections, with their old CrPC numbers.', items: [
  ['35', '41, 41A', 'Section 35, old CrPC 41 and 41A: arrest without warrant, and the notice of appearance.'],
  ['38 to 41', '41D to 44', 'Sections 38 to 41, old CrPC 41D to 44: advocate, refusal of name, private persons, Magistrates.'],
  ['43', '46', 'Section 43, old CrPC 46: how arrest is made, and handcuffs.'],
  ['47, 48', '50, 50A', 'Sections 47 and 48, old CrPC 50 and 50A: grounds of arrest, and informing a relative.'],
] };

export const SEASON = {
  hook: { kicker: 'Bhiwandi · 6 AM', headline: 'A forged warrant, and a list of witnesses to grab', lines: [
    ['sho', 'Madam, they meant to arrest our witnesses with fake papers!'],
    ['meera', 'Then we show them how a real arrest is made. By the book. Every step.']] },
  cliff: { kicker: 'Sassoon Dock · 9 PM', headline: 'Deshmukh walks into the station with his own complaint', lines: [
    ['desh', 'Inspector, the bank has decided. We are filing a private complaint before the Magistrate too. Against Silverline\'s directors.'],
    ['meera', 'A complaint case. Then the Magistrate will examine you on oath, Mr Deshmukh. Be ready.']] },
};
