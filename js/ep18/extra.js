// Level 18: complaints to Magistrates. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep18', CLASS = 18, VIDEO = 'kD436zlDAB4';
export const CAST = {};
export const COVER = [223, 224, 225, 226];
export const CRPC = { 223: '200', 224: '201', 225: '202', 226: '203' };
export const MOMENTS = { '223': [94, 'Examination of the complainant: section 223'], '226': [479, 'Dismissal of the complaint: section 226'], '224': [1628, 'Complaint to the wrong Magistrate: section 224'], '225': [1764, 'Postponement of process: section 225'] };

const A = 'shall examine upon oath the complainant and the witnesses present, if any, and the substance of such examination shall be reduced to writing and shall be signed by the complainant and the witnesses, and also by the Magistrate:';
const B = 'when the complaint is made in writing, the Magistrate need not examine the complainant and the witnesses— (a) if a public servant acting or purporting to act in the discharge of his official duties or a Court has made the complaint; or (b) if the Magistrate makes over the case for inquiry or trial to another Magistrate under section ';
const C = ' after examining the complainant and the witnesses, the latter Magistrate need not re-examine them.';

export const PAIRS = [
  { key: '223', title: 'Examination of the complainant',
    bnss: { no: 's.223', head: 'Examination of complainant.', text: '(1) A Magistrate [[having jurisdiction while]] taking cognizance of an offence on complaint ' + A + '\n[[Provided that no cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard:]]\nProvided further that ' + B + '[[212]]:\nProvided also that if the Magistrate makes over the case to another Magistrate under section [[212]]' + C + '\n[[(2) A Magistrate shall not take cognizance on a complaint against a public servant for any offence alleged to have been committed in course of the discharge of his official functions or duties unless— (a) such public servant is given an opportunity to make assertions as to the situation that led to the incident so alleged; and (b) a report containing facts and circumstances of the incident from the officer superior to such public servant is received.]]' },
    crpc: { no: 's.200', head: 'Examination of complainant.', text: 'A Magistrate taking cognizance of an offence on complaint ' + A + '\nProvided that, ' + B + '[[192]]:\nProvided further that if the Magistrate makes over the case to another Magistrate under section [[192]]' + C },
    note: 'New: "having jurisdiction"; the accused heard before cognizance; and sub-section (2), a filter for complaints against public servants for official acts.' },
];

export const DRILLS = {
  '223': { q: 'What did s.223 BNSS add to old s.200 CrPC?', options: ['A hearing for the accused before cognizance, and a filter for complaints against public servants: opportunity to explain and a superior\'s report.', 'Examination of the accused on oath.', 'A police report in every complaint case.'], why: 'Two additions.' },
};

export const AMICUS = [
  { keys: ['223'], ask: 'Mr. Rao, the defence wants to be heard before I take cognizance of the bank\'s complaint. Must I hear them?',
    options: ['Yes. The first proviso to s.223(1) bars cognizance without giving the accused an opportunity of being heard.', 'No, never before summons.', 'Only if the PP agrees.'],
    say: 'Yes, My Lord. The first proviso to section 223(1) is new: no cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard. The Court then decides whether to take cognizance.',
    why: 's.223(1) BNSS, first proviso.' },
  { keys: ['223'], ask: 'Mr. Rao, and the complaint against the Inspector for the arrest?',
    options: ['No cognizance until she is given an opportunity to explain, and her superior officer\'s report is received.', 'Summon her at once.', 'Dismiss it at once.'],
    say: 'My Lord, she is a public servant and the arrest was made in the course of her duties. Section 223(2) says the Court shall not take cognizance unless she is given an opportunity to explain the situation, and a report of the facts from her superior officer is received.',
    why: 's.223(2) BNSS.' },
];

export const BOSS = { place: 'magCourt', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Complain against the Inspector! The Magistrate must summon her tomorrow!', q: 'Which BNSS sub-section protects a public servant from cognizance on a complaint without her explanation and her superior\'s report?', accept: ['223(2)', '223'], show: 's.223(2) BNSS (new)', clue: 'The examination-of-complainant section, second sub-section.', why: 'Both conditions.' },
  { trick: 'The complaint was dismissed? I will file the same one again tomorrow!', q: 'Which BNSS section deals with dismissal of a complaint?', accept: ['226'], show: 's.226 BNSS (old s.203 CrPC)', clue: 'Twenty-three more than the old 203.', why: 'A second complaint needs new facts or exceptional circumstances.' },
  { trick: 'Send the widow\'s murder complaint to the police! They are my friends!', q: 'Which BNSS section bars a police investigation direction where the offence is triable exclusively by the Court of Session?', accept: ['225'], show: 's.225 BNSS (old s.202 CrPC)', clue: 'Postponement of issue of process.', why: 'Proviso to sub-section (1).' },
] };

export const INTRO = { lead: 'This case is about complaints to Magistrates. Every number here is twenty-three more than the old one.', items: [
  ['223', '200', 'Section 223, old CrPC 200: examination of the complainant.'],
  ['224', '201', 'Section 224, old CrPC 201: complaint to a Magistrate not competent.'],
  ['225', '202', 'Section 225, old CrPC 202: postponement of process, inquiry or investigation.'],
  ['226', '203', 'Section 226, old CrPC 203: dismissal of complaint.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 10 AM', headline: 'The bank complains. And someone complains against the Inspector', lines: [
    ['desh', 'We want the directors in the dock, Madam. All of them.'],
    ['kaagaz', 'And I want the Inspector in the dock beside them!']] },
  cliff: { kicker: 'Esplanade Court · 5 PM', headline: 'The Magistrate takes cognizance of the bank\'s complaint', lines: [
    ['mag', 'Sufficient ground. Process will issue against the directors of Silverline Exim.'],
    ['def', 'Summons or warrant, Madam? My clients are respectable men!'],
    ['meera', 'That depends on the case. Section 227. And then the papers they get, under section 230.']] },
};
