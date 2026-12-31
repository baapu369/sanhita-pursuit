// Level 28: revision, the season finale. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep28', CLASS = 28, VIDEO = 'eOsiPI8sD_Q';
export const CAST = {};
export const COVER = [438, 439, 440, 441, 442, 443, 444, 445];
export const CRPC = { 438: '397', 439: '398', 440: '399', 441: '400', 442: '401', 443: '402', 444: '403', 445: '405' };
export const MOMENTS = { '438': [170, 'Revision: section 438'], '440': [1058, 'The Sessions Judge\'s powers: section 440'], '443': [1076, 'Withdrawal and transfer: section 443'] };

const R1 = '(1) The High Court or any Sessions Judge may call for and examine the record of any proceeding before any inferior Criminal Court situate within its or his local jurisdiction for the purpose of satisfying itself or himself as to the correctness, legality or propriety of any finding, sentence or order, recorded or passed, and as to the regularity of any proceedings of such inferior Court, and may, when calling for such record, direct that the execution of any sentence or order be suspended, and if the accused is in confinement that he be released ';
const R2 = ' pending the examination of the record.\nExplanation.—All Magistrates, whether Executive or Judicial, and whether exercising original or appellate jurisdiction, shall be deemed to be inferior to the Sessions Judge for the purposes of this sub-section and of section ';
const R3 = '.\n(2) The powers of revision conferred by sub-section (1) shall not be exercised in relation to any interlocutory order passed in any appeal, inquiry, trial or other proceeding.\n(3) If an application under this section has been made by any person either to the High Court or to the Sessions Judge, no further application by the same person shall be entertained by the other of them.';

export const PAIRS = [
  { key: '438', title: 'Calling for records in revision',
    bnss: { no: 's.438', head: 'Calling for records to exercise powers of revision.', text: R1 + '[[on his own bond or bail bond]]' + R2 + '[[439]]' + R3 },
    crpc: { no: 's.397', head: 'Calling for records to exercise powers of revision.', text: R1 + '[[on bail or on his own bond]]' + R2 + '[[398]]' + R3 },
    note: 'Nearly the same. Only the bail wording and the cross-reference changed.' },
];

export const DRILLS = {
  '438': { q: 'Old s.397 CrPC (calling for records in revision) is now which BNSS section?', options: ['s.438', 's.397', 's.442'], why: 'Add forty-one.' },
};

export const AMICUS = [
  { keys: ['438'], ask: 'Mr. Rao, the petitioner has come here after losing in the Sessions Court on the same revision. May I hear him?',
    options: ['Not on his application: s.438(3) bars a further application by the same person to the other forum.', 'Yes, always.', 'Only on new facts.'],
    say: 'Not on his application, My Lord. Section 438(3) is clear: once a person has applied to the High Court or the Sessions Judge, no further application by the same person shall be entertained by the other. This Court may still act on its own motion if it sees a grave error.',
    why: 's.438(3) BNSS.' },
  { keys: ['438'], ask: 'Mr. Rao, the bank wants me to convict the acquitted accountant. Can I?',
    options: ['No. Revision never converts a finding of acquittal into one of conviction.', 'Yes, if the evidence is strong.', 'Only with the PP\'s consent.'],
    say: 'No, My Lord. Section 442 says nothing in it authorises the High Court to convert a finding of acquittal into one of conviction. At the most, in a proper case, the Court may set aside the acquittal and order a retrial.',
    why: 's.442 BNSS (old 401(3)).' },
];

export const BOSS = { place: 'hcHall', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'Revise the order refusing my witness! Every little order!', q: 'Which BNSS sub-section bars revision of interlocutory orders?', accept: ['438(2)', '438'], show: 's.438(2) BNSS (old s.397(2) CrPC)', clue: 'Calling for records, second sub-section.', why: 'Interlocutory orders are outside revision.' },
  { trick: 'Lost in the Sessions Court? Try the High Court next!', q: 'Which BNSS sub-section stops the same person going to the other revisional Court?', accept: ['438(3)', '438'], show: 's.438(3) BNSS (old s.397(3) CrPC)', clue: 'Calling for records, third sub-section.', why: 'One person, one forum.' },
  { trick: 'Ramesh was acquitted? The High Court can still convict him in revision!', q: 'Which BNSS section forbids converting an acquittal into a conviction in revision?', accept: ['442'], show: 's.442 BNSS (old s.401 CrPC)', clue: 'The High Court\'s powers of revision.', why: 'At most, a retrial.' },
  { trick: 'Five forgeries in one trial! Illegal! I demand five trials!', q: 'Which BNSS section allows up to five offences of the same kind within a year in one trial?', accept: ['242', '242(1)'], show: 's.242(1) BNSS (Level 21)', clue: 'From the charge chapter.', why: 'A final echo of Level 21.' },
] };

export const INTRO = { lead: 'The finale is about revision. Every number here is forty-one more than the old one, except the last.', items: [
  ['438, 439', '397, 398', 'Sections 438 and 439, old CrPC 397 and 398: calling for records, and further inquiry.'],
  ['440 to 442', '399 to 401', 'Sections 440 to 442, old CrPC 399 to 401: the Sessions Judge\'s and the High Court\'s powers.'],
  ['443 to 445', '402 to 405', 'Sections 443 to 445, old CrPC 402 to 405: transfer, hearing, and certifying the order.'],
] };

export const SEASON = {
  hook: { kicker: 'Bombay High Court · 10:30 AM', headline: 'The finale: Kaagaz\'s last revisions', lines: [
    ['kaagaz', 'I have one more card, Inspector! Revision!'],
    ['meera', 'And the law has one more rule for each card, Kaagaz. Let\'s play them.']] },
  cliff: { kicker: 'Fort, Mumbai · midnight', headline: 'Case closed. For now', lines: [
    ['meera', 'From the empty warehouse to the High Court. Every step had a section, Inspector. And you know them all now.'],
    ['sho', 'And the gaps in the ledgers he talked about, madam?'],
    ['meera', 'Another season. Go home. You have earned it.']] },
};
