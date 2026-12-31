// Level 14: jurisdiction. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep14', CLASS = 14, VIDEO = 's00cGv0pOgA';
export const CAST = {};
export const COVER = [197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209];
export const CRPC = { 197: '177', 198: '178', 199: '179', 200: '180', 201: '181', 202: '182', 203: '183', 204: '184', 205: '185', 206: '186', 207: '187', 208: '188', 209: '189' };
export const MOMENTS = { '197': [39, 'Jurisdiction begins: section 197'], '200': [678, 'Dacoity with murder: section 200'], '202': [1039, 'Cheating by letters and messages: section 202'], '203': [1247, 'Offence on a journey: section 203'], '205': [1455, 'Another sessions division: section 205'], '206': [1565, 'Two Courts, one offence: section 206'], '208': [1812, 'Offence outside India: section 208'] };

const C1 = 'Any offence which includes cheating, may, if the deception is practised by means of ';
const C2 = 'be inquired into or tried by any Court within whose local jurisdiction such ';
const C3 = ' were sent or were received; and any offence of cheating and dishonestly inducing delivery of property may be inquired into or tried by a Court within whose local jurisdiction the property was delivered by the person deceived or was received by the accused person.';
const O1 = 'When an offence is committed outside India— (a) by a citizen of India, whether on the high seas or elsewhere; or (b) by a person, not being such citizen, on any ship or aircraft registered in India, he may be dealt with in respect of such offence as if it had been committed at any place within India at which he may be found';
const O2 = 'Provided that notwithstanding anything in any of the preceding sections of this Chapter, no such offence shall be inquired into or tried in India except with the previous sanction of the Central Government.';

export const PAIRS = [
  { key: '202', title: 'Cheating by electronic communications and letters',
    bnss: { no: 's.202(1)', head: 'Offences committed by means of electronic communications, letters, etc.', text: C1 + '[[electronic communications or]] letters or telecommunication messages, ' + C2 + '[[electronic communications or]] letters or messages' + C3 },
    crpc: { no: 's.182(1)', head: 'Offences committed by letters, etc.', text: C1 + 'letters or telecommunication messages, ' + C2 + 'letters or messages' + C3 },
    note: 'New: "electronic communications". The heading says so too. Sub-section (2) on bigamy now cites BNS s.82.' },
  { key: '208', title: 'Offence committed outside India',
    bnss: { no: 's.208', head: 'Offence committed outside India.', text: O1 + ' [[or where the offence is registered in India]]:\n' + O2 },
    crpc: { no: 's.188', head: 'Offence committed outside India.', text: O1 + ':\n' + O2 },
    note: 'New: the case may also be dealt with where the offence is registered in India. The Central Government\'s sanction stays.' },
];

export const DRILLS = {
  '202': { q: 'What did s.202(1) BNSS add to old s.182(1) CrPC?', options: ['"Electronic communications", beside letters and telecommunication messages.', 'A requirement of sanction.', 'Trial only where the accused lives.'], why: 'Email and the like are now named.' },
  '208': { q: 'What did s.208 BNSS add to old s.188 CrPC?', options: ['The offence may be dealt with also where it is registered in India.', 'Sanction of the State Government in place of the Central Government.', 'Nothing.'], why: '"Or where the offence is registered in India".' },
};

export const AMICUS = [
  { keys: ['202'], ask: 'Mr. Rao, the accused emailed from Goa; the bank in Pune paid out; the money reached Mumbai. Where may the cheating be tried?',
    options: ['Goa or Pune, where the emails were sent or received; Pune or Mumbai, where the property was delivered or received.', 'Only Goa.', 'Only where the FIR was lodged.'],
    say: 'In any of them, My Lord. Section 202(1) has two limbs. Where deception is practised by electronic communications, where they were sent or received: Goa and Pune. And for cheating that induces delivery of property, where the property was delivered by the person deceived or received by the accused: Pune and Mumbai.',
    why: 's.202(1) BNSS.' },
  { keys: ['208'], ask: 'Mr. Rao, the co-accused forged the papers in Dubai. Can this Court try him?',
    options: ['Yes, as if committed in India, but only with the previous sanction of the Central Government.', 'No, never.', 'Yes, with no sanction.'],
    say: 'Yes, My Lord, subject to one condition. He is a citizen of India, so section 208 treats the offence as if committed at any place in India where he is found, or where the offence is registered in India. But the proviso bars inquiry or trial without the previous sanction of the Central Government.',
    why: 's.208 BNSS and its proviso.' },
];

export const BOSS = { place: 'cjm', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'I sat in Goa! A Pune court cannot try me for an email!', q: 'Which BNSS sub-section lets a Court try cheating where an electronic communication was received?', accept: ['202(1)', '202'], show: 's.202(1) BNSS (old s.182(1) CrPC)', clue: 'Twenty more than the old 182.', why: '"Were sent or were received".' },
  { trick: 'Munna did it in Dubai! Indian courts are powerless!', q: 'Which BNSS section deals with an offence committed outside India by a citizen?', accept: ['208'], show: 's.208 BNSS (old s.188 CrPC)', clue: 'Twenty more than the old 188.', why: 'With the previous sanction of the Central Government.' },
  { trick: 'Two courts have my case. So neither can go on!', q: 'Which BNSS section says the High Court decides where two Courts take cognizance of the same offence?', accept: ['206'], show: 's.206 BNSS (old s.186 CrPC)', clue: 'Twenty more than the old 186.', why: 'The High Court, or the common superior Court.' },
] };

export const INTRO = { lead: 'This case is about where a case is tried. Every number here is twenty more than the old one.', items: [
  ['197 to 200', '177 to 180', 'Sections 197 to 200, old CrPC 177 to 180: the ordinary place, and offences that spread.'],
  ['201, 202', '181, 182', 'Sections 201 and 202, old CrPC 181 and 182: property offences, and cheating by messages.'],
  ['203 to 207', '183 to 187', 'Sections 203 to 207, old CrPC 183 to 187: journeys, sessions divisions, two Courts.'],
  ['208, 209', '188, 189', 'Sections 208 and 209, old CrPC 188 and 189: offences outside India.'],
] };

export const SEASON = {
  hook: { kicker: 'Fort, Mumbai · 9 AM', headline: 'One fraud, four cities, one foreign country', lines: [
    ['def', 'My client is a resident of Goa. You have dragged him to the wrong court!'],
    ['meera', 'Then let the law decide which court is right, counsel. Not your client\'s address.']] },
  cliff: { kicker: 'Sahar airport · 6 AM', headline: 'Kaagaz is caught at the gate. His lawyer is already filing for bail', lines: [
    ['kaagaz', 'You have me, Inspector. For one night. My lawyer says cheating is bailable.'],
    ['meera', 'Cheating under section 318(4) is not bailable, Kaagaz. But bail is not only about that word. Wait and see.']] },
};
