// Level 27: reference. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep27', CLASS = 27, VIDEO = 'j_Moefhx9ZU';
export const CAST = {};
export const COVER = [436, 437];
export const CRPC = { 436: '395', 437: '396' };
export const MOMENTS = { '436': [147, 'Reference to the High Court: section 436'] };

export const PAIRS = [
  { key: '436-2', title: 'Reference of a question of law',
    bnss: { no: 's.436(2)', head: 'Reference to High Court.', text: '(2) A Court of Session may, if [[it]] thinks fit in any case pending before [[it]] to which the provisions of sub-section (1) do not apply, refer for the decision of the High Court any question of law arising in the hearing of such case.' },
    crpc: { no: 's.395(2)', head: 'Reference to High Court.', text: '(2) A Court of Session [[or a Metropolitan Magistrate]] may, if [[it or he]] thinks fit in any case pending before [[it or him]] to which the provisions of sub-section (1) do not apply, refer for the decision of the High Court any question of law arising in the hearing of such case.' },
    note: 'Only the Metropolitan Magistrate is gone, since the BNSS has none. Sub-section (1), on the validity of Acts, is word for word the same.' },
];

export const DRILLS = {
  '436-2': { q: 'Who may refer a question of law to the High Court under s.436(2) BNSS (old s.395(2) CrPC)?', options: ['A Court of Session (the CrPC also named a Metropolitan Magistrate).', 'Any Magistrate.', 'The police.'], why: 'Metropolitan Magistrates are gone.' },
};

export const AMICUS = [
  { keys: ['436-2'], ask: 'Mr. Rao, the Thane Magistrate has referred the validity of a State provision. Was he right to?',
    options: ['Yes. He thought it invalid, and no higher Court had so declared: s.436(1) requires him to state a case.', 'No, he should have decided it.', 'No, only the Sessions Court can refer.'],
    say: 'Yes, My Lord. Section 436(1) applies to any Court. Where the validity of a provision of an Act is necessary to decide the case, and the Court thinks it invalid but neither this Court nor the Supreme Court has so declared, it shall state a case and refer it here.',
    why: 's.436(1) BNSS.' },
  { keys: ['436-2'], ask: 'Mr. Rao, and once I answer?',
    options: ['The Magistrate disposes of the case in conformity with your order: s.437.', 'He may disagree.', 'It goes to the Supreme Court automatically.'],
    say: 'Then, My Lord, under section 437, you pass such order as you think fit and send a copy to the Magistrate, who shall dispose of the case in conformity with it. You may also direct who pays the costs of the reference.',
    why: 's.437 BNSS (old 396).' },
];

export const BOSS = { place: 'hcHall', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'The Magistrate should just tear up the law! Judges are judges!', q: 'Which BNSS section requires a trial court to refer doubts about an Act\'s validity to the High Court?', accept: ['436', '436(1)'], show: 's.436 BNSS (old s.395 CrPC)', clue: 'Forty-one more than the old 395.', why: 'State a case and refer.' },
  { trick: 'The High Court answered? The Magistrate can still do what he likes!', q: 'Which BNSS section makes the trial court dispose of the case in conformity with the High Court\'s order?', accept: ['437'], show: 's.437 BNSS (old s.396 CrPC)', clue: 'Just after the reference.', why: 'In conformity.' },
  { trick: 'A Metropolitan Magistrate in Mumbai can refer my question of law!', q: 'Which BNSS sub-section lets only a Court of Session refer a question of law?', accept: ['436(2)', '436'], show: 's.436(2) BNSS (old s.395(2) CrPC)', clue: 'The reference section, second sub-section.', why: 'No Metropolitan Magistrates in the BNSS.' },
] };

export const INTRO = { lead: 'This case is about reference to the High Court. Every number here is forty-one more than the old one.', items: [
  ['436', '395', 'Section 436, old CrPC 395: reference to the High Court.'],
  ['437', '396', 'Section 437, old CrPC 396: disposal of the case according to the High Court\'s decision.'],
] };

export const SEASON = {
  hook: { kicker: 'Thane Court · 11 AM', headline: 'A Magistrate who will not decide, and is right not to', lines: [
    ['munna', 'Strike the law down, Madam! Be a hero!'],
    ['mag', 'Heroes ask the High Court, Mr. Munna. That is the law.']] },
  cliff: { kicker: 'Bombay High Court · 6 PM', headline: 'Kaagaz files revisions in two courts at once', lines: [
    ['def', 'One revision in the Sessions Court, one in the High Court. One of them will listen!'],
    ['meera', 'Section 438(3) says only one of them will. The last level, counsel.']] },
};
