// Level 26: appeals. BNSS texts compared with advocatekhoj.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep26', CLASS = 26, VIDEO = 'JyftrZ8nXcw';
export const CAST = { sunita: { name: 'Sunita, Ganpat\'s widow', pitch: 1.0, rate: 1.0, color: '#ffd38a' } };
export const WOMEN = ['sunita'];
export const COVER = [413, 414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435];
export const CRPC = { 413: '372', 414: '373', 415: '374', 416: '375', 417: '376', 418: '377', 419: '378', 420: '379', 421: '380', 422: '381', 423: '382', 424: '383', 425: '384', 426: '385', 427: '386', 428: '387', 429: '388', 430: '389', 431: '390', 432: '391', 433: '392', 434: '393', 435: '394' };
export const MOMENTS = { '413': [127, 'No appeal unless provided: section 413'], '416': [712, 'No appeal after a guilty plea: section 416'], '418': [1094, 'State appeal against sentence: section 418'], '435': [1730, 'Abatement of appeals: section 435'] };

const A = 'No appeal shall lie from any judgment or order of a Criminal Court except as provided for by this ';
const B = ' or by any other law for the time being in force:\nProvided that the victim shall have a right to prefer an appeal against any order passed by the Court acquitting the accused or convicting for a lesser offence or imposing inadequate compensation, and such appeal shall lie to the Court to which an appeal ordinarily lies against the order of conviction of such Court.';

export const PAIRS = [
  { key: '413', title: 'No appeal unless provided; the victim\'s appeal',
    bnss: { no: 's.413', head: 'No appeal to lie unless otherwise provided.', text: A + '[[Sanhita]]' + B },
    crpc: { no: 's.372', head: 'No appeal to lie unless otherwise provided.', text: A + '[[Code]]' + B },
    note: 'Unchanged except for "Sanhita". The victim\'s right of appeal, added to the CrPC in 2009, continues.' },
];

export const DRILLS = {
  '413': { q: 'Old s.372 CrPC (no appeal unless provided; victim\'s appeal) is now which BNSS section?', options: ['s.413', 's.415', 's.419'], why: 'Add forty-one.' },
};

export const AMICUS = [
  { keys: ['413'], ask: 'Mr. Rao, can the widow appeal Kaagaz\'s conviction for abetment instead of murder?',
    options: ['Yes. The proviso to s.413 lets the victim appeal against a conviction for a lesser offence.', 'No, only the State.', 'Only with leave of the Supreme Court.'],
    say: 'Yes, My Lord. The proviso to section 413 gives the victim a right to appeal against any order acquitting the accused, convicting him for a lesser offence, or imposing inadequate compensation. Her appeal lies here, where appeals against convictions by the Sessions Court ordinarily lie.',
    why: 's.413 BNSS, proviso.' },
  { keys: ['413'], ask: 'Mr. Rao, Salim pleaded guilty. Can he appeal at all?',
    options: ['Only as to the extent or legality of the sentence: s.416.', 'Fully.', 'Never.'],
    say: 'Only on the sentence, My Lord. Section 416 says there is no appeal where the accused pleaded guilty and was convicted on that plea, except as to the extent or legality of the sentence.',
    why: 's.416 BNSS (old 375).' },
];

export const BOSS = { place: 'hcHall', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'The widow cannot appeal! She is nobody here!', q: 'Which BNSS section gives the victim a right of appeal in its proviso?', accept: ['413'], show: 's.413 BNSS (old s.372 CrPC)', clue: 'The first section of the appeals chapter.', why: 'Acquittal, lesser offence, inadequate compensation.' },
  { trick: 'The State cannot ask for more punishment! Only less!', q: 'Which BNSS section allows the State to appeal against an inadequate sentence?', accept: ['418'], show: 's.418 BNSS (old s.377 CrPC)', clue: 'Forty-one more than the old 377.', why: 'On the ground of inadequacy.' },
  { trick: 'If I die, my appeal dies, and my name stays dirty forever!', q: 'Which BNSS section lets a near relative continue an appeal against conviction after the appellant\'s death?', accept: ['435'], show: 's.435 BNSS (old s.394 CrPC)', clue: 'The last section of the appeals chapter.', why: 'Application within thirty days.' },
] };

export const INTRO = { lead: 'This case is about appeals. Every number here is forty-one more than the old one.', items: [
  ['413, 414', '372, 373', 'Sections 413 and 414, old CrPC 372 and 373: no appeal unless provided; security orders.'],
  ['415 to 419', '374 to 378', 'Sections 415 to 419, old CrPC 374 to 378: appeals by the convicted and by the State.'],
  ['427, 435', '386, 394', 'Sections 427 and 435, old CrPC 386 and 394: powers of the appellate Court, and abatement.'],
] };

export const SEASON = {
  hook: { kicker: 'Bombay High Court · 10:30 AM', headline: 'Four appeals, one courtroom', lines: [
    ['def', 'My client appeals! Everything!'],
    ['sunita', 'And so do I. For my husband.']] },
  cliff: { kicker: 'Bombay High Court · 4 PM', headline: 'A Magistrate in Thane sends a question to the High Court', lines: [
    ['judge', 'The Thane Magistrate hearing Munna\'s last case thinks a provision of a State Act on stamp seals is invalid. He has made a reference.'],
    ['meera', 'A reference. The trial court asks the High Court before it decides. Tomorrow, we see how.']] },
};
