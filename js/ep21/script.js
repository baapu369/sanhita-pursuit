// Episode 21 — "The Charge" — built from Class 21 of the BNSS series (the charge: form, contents,
// alteration and joinder, ss.234 to 247).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · cjm · pp · def · vidhi · kaagaz · gopal · driver

export const EP = {
  id: 'ep21', num: 21, title: 'The Charge',
  cls: 'Class 21: ss.234 to 247, the charge, its alteration, and joinder of charges',
  sections: 's.234 (211) · s.235 (212) · s.239 (216) · s.240 (217) · s.241 (218) · s.242 (219) · s.243 (220) · s.246 (223)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Drafting the charge', class: 'Class break: the charge', argue: 'Arguments on the charge', amicus: 'The amicus curiae', bareact: 's.242(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Five letters of credit', place: 'cjm',
    shots: [
      { cam: 'bench', board: {
          head: 'What the prosecution wants charged',
          list: ['Kaagaz: five forged letters of credit, all within ten months, all used to cheat Sahyadri Bank.', 'Gopal Shinde: goods worth ₹38 lakh taken from the warehouse over eleven months.', 'Kaagaz and Salim: cheating in the same transaction.'],
          foot: 'One trial or five? The charge decides.' },
        lines: [
          { who: 'pp', text: 'Madam, five offences of the same kind within twelve months. Under the BNSS, all five in one trial.' },
          { who: 'def', text: 'Three! The old section 219 allowed only three!' },
          { who: 'cjm', text: 'The old section did. Section 242 of the Sanhita says five.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · A new charge', place: 'cjm',
    shots: [
      { cam: 'bench', lines: [
        { who: 'pp', text: 'Madam, Salim\'s diary shows Kaagaz also forged the warehouse receipts. We pray the charge be altered to add forgery.' },
        { who: 'cjm', text: 'Any Court may alter or add to any charge before judgment. I will read and explain it to the accused. And if it prejudices him, I will adjourn or order a new trial.' },
        { who: 'kaagaz', text: 'Then I want every witness called again!' },
        { who: 'cjm', text: 'Section 240 lets you recall them, for the altered charge. Now sit down.' },
        { who: 'sho', text: 'Madam! Gopal\'s nephew just ran out with the warehouse stock register!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'cjm', text: 'I will hear both sides on the form of the charges.' },
  amicusIntro: { who: 'cjm', text: 'Mr. Rao, assist the Court on sections 234 to 247.' },
  drillIntro: { who: 'vidhi', text: 'Drill! The charge sections. Old 211 is new 234. Add twenty-three!' },
  wbwBefore: { who: 'kaagaz', text: 'Five forgeries? Then five trials! I have all the time in the world.' },
  wbwAfter: { who: 'vidhi', text: 'Section 242(1). When a person is accused of more offences than one of the same kind committed within the space of twelve months from the first to the last of such offences, whether in respect of the same person or not, he may be charged with, and tried at one trial for, any number of them not exceeding five.' },
  chaseGo: { who: 'meera', text: 'Get that register back! Answer each gate before he reaches the bridge!' },
  chaseGood: { who: 'meera', text: 'Right! Keep going!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s over the bridge!' },
};

export const RECALL = {
  open: [
    { from: 'ep20', keys: ['514'], lines: [{ who: 'def', text: 'Salim\'s case was barred. One year!' }],
      q: 'Why was Salim\'s cheating charge not barred?', options: ['BNS s.318(2) carries three years, so limitation is three years under s.514(2)(c)', 'There is no limitation for cheating', 'The PP asked for more time'], a: 0,
      why: 'Taught in Level 20.' },
    { from: 'ep14', keys: ['202'], lines: [{ who: 'kaagaz', text: 'Pune, Goa, Mumbai! Which court even frames my charge?' }],
      q: 'Where may cheating by email be tried?', options: ['Where the communications were sent or received, or the property delivered or received: s.202(1)', 'Only Goa', 'Only Delhi'], a: 0,
      why: 'Taught in Level 14.' },
  ],
};

export const CLASSES = {
  charge: {
    title: 'Sections 234 to 247: the charge',
    steps: [
      { board: { head: 'What a charge says: ss.234 to 237 (old 211 to 214)', lines: ['s.234: the offence, its legal name or definition, the law and section; a previous conviction if it affects punishment.', 's.235(1): time, place, and the person or thing against whom it was committed.', 's.235(2): criminal breach of trust or dishonest misappropriation: the gross sum and the dates between which, without particular items; deemed one offence; first to last date not over one year.', 's.236: the manner, where needed for notice; s.237: words used in their legal sense.'] },
        lines: ['Hello, Inspector! A charge tells the accused exactly what he must answer. The offence, the section, the time, the place, the person.', 'For criminal breach of trust, like Gopal\'s, you need not list every item. The gross sum, and the dates between which, is enough, if the whole span is not over a year.'] },
      { board: { head: 'Errors and alterations: ss.238 to 240 (old 215 to 217)', lines: ['s.238 (old 215): an error or omission is not material unless the accused was misled and there was a failure of justice.', 's.239 (old 216): any Court may alter or add to any charge before judgment; read and explain it to the accused; if prejudicial, adjourn or direct a new trial.', 's.240 (old 217): when a charge is altered, the prosecutor and the accused may recall or re-summon witnesses.'] },
        lines: ['A mistake in the charge does not sink the trial unless the accused was actually misled. And the Court can alter or add a charge any time before judgment, so long as it is fair to the accused.'] },
      { board: { head: 'Joinder of charges: ss.241 to 247 (old 218 to 224)', cols: [
          { title: 'One offence, one charge', lines: ['s.241: a separate charge for every distinct offence, and each tried separately', 'But the accused may apply in writing for joint trial, if not prejudiced', 's.242: same kind, within twelve months: up to five in one trial (CrPC: three)'] },
          { title: 'Exceptions', lines: ['s.243: same transaction: one trial for every offence', 's.244: doubtful which offence: charge in the alternative', 's.246: persons who may be charged together, like accused of the same offence or in the same transaction'] }] },
        lines: ['The rule is one charge, one trial. But for offences of the same kind within twelve months, the BNSS lets the Court try up to five together. The CrPC allowed three.'] },
      { book: '242', say: 'Open the book at section 242. Find the number that changed.', ask: 'Open the book at s.242 BNSS and compare it with s.219 CrPC.' },
    ],
    check: [
      { q: 'Kaagaz forged five letters of credit within ten months. How many may be tried in one trial under the BNSS?', options: ['All five', 'Three', 'One'], a: 0, why: 's.242(1) BNSS.' },
      { q: 'Gopal took goods over eleven months. Must the charge list every item and date?', options: ['No. The gross sum and the dates between which, if the span is not over a year: s.235(2)', 'Yes, every item', 'Only the first item'], a: 0, why: 's.235(2) BNSS.' },
    ],
  },
};

export const QUIZ = {
  draft: [
    { q: 'The charge against Salim gives the wrong date by two days. He was not misled. Is the trial void?', options: ['No. s.238: not material unless the accused was misled and justice failed', 'Yes, void', 'Only if he objects at once'], a: 0, why: 's.238 BNSS (old 215).' },
    { q: 'Cheating and forgery were committed in one series of acts to get the same loan. How are they tried?', options: ['At one trial, as the same transaction: s.243', 'Separately', 'Only the bigger one'], a: 0, why: 's.243 BNSS (old 220).' },
    { q: 'The PP cannot tell whether the act is cheating or criminal breach of trust. What may he ask for?', options: ['A charge in the alternative: s.244', 'Drop the case', 'Charge neither'], a: 0, why: 's.244 BNSS (old 221).' },
    { q: 'The charge is altered after witnesses were examined. What can the accused do?', options: ['Recall or re-summon witnesses with reference to the altered charge: s.240', 'Nothing', 'Ask for a new judge'], a: 0, why: 's.240 BNSS (old 217).' },
  ],
};

export const ARGUE = {
  charge: [
    { who: 'def', tag: 'old', right: false, say: 'Section 219 allows only three offences of the same kind in one trial. Five is illegal!',
      options: ['s.242(1) BNSS: any number not exceeding five', 'Three only', 'One only'], a: 0,
      why: 'The BNSS raised the number to five.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The charge was altered on the last day of the trial. That is not allowed!',
      verdictWhy: 'The section allows it before judgment, with safeguards.',
      options: ['s.239: any Court may alter or add to any charge at any time before judgment', 'Only before evidence', 'Never'], a: 0,
      why: 'With reading, explanation, and if needed adjournment or a new trial.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The charge against Gopal does not list each sack of goods taken. It is defective!',
      options: ['s.235(2): the gross sum and the dates between which are enough, within one year', 'Every item must be listed', 'Only the first'], a: 0,
      why: 'Deemed one offence.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Any error in the charge, however small, makes the trial void.',
      options: ['s.238: not material unless the accused was misled and there was a failure of justice', 'Every error is fatal', 'Errors are always ignored'], a: 0,
      why: 'Old s.215.' },
    { who: 'def', tag: 'correct', right: true, say: 'Kaagaz and Salim are accused of the same offence in the same transaction. They may be charged and tried together.',
      verdictWhy: 'Right. Section 246.',
      options: ['s.246: persons accused of the same offence in the same transaction', 's.241', 's.235'], a: 0,
      why: 'Old s.223.' },
  ],
};

export const WBW = {
  s2421: {
    no: 's.242(1) BNSS', head: 'Three offences of same kind within year may be charged together.',
    chunks: ['When a person is accused of more offences than one', 'of the same kind', 'committed within the space of twelve months', 'from the first to the last of such offences,', 'whether in respect of the same person or not,', 'he may be charged with,', 'and tried at one trial for,', 'any number of them not exceeding five.'],
    decoys: [
      { t: 'any number of them not exceeding three.', why: 'A fake: that was the CrPC. The BNSS says five.' },
      { t: 'committed within the space of twenty-four months', why: 'A fake. Twelve months.' },
      { t: 'in respect of the same person only,', why: 'A fake. "Whether in respect of the same person or not".' },
    ],
  },
};

export const GATES = [
  { q: 'Same kind within 12 months: up to…', lanes: ['Five', 'Three', 'Ten'], a: 0 },
  { q: 'Alteration of charge: section…', lanes: ['239', '216', '242'], a: 0 },
  { q: 'CBT charge: gross sum within…', lanes: ['One year', 'Two years'], a: 0 },
  { q: 'Same transaction: section…', lanes: ['243', '220', '241'], a: 0 },
  { q: 'Error in charge fatal only if accused was…', lanes: ['Misled', 'Absent'], a: 0 },
  { q: 'Charge in the alternative: section…', lanes: ['244', '221', '235'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'charge' },
  { t: 'quiz', key: 'draft', place: 'cjm', cam: 'bench', obj: 'Frame charges that will hold', kicker: 'Drafting the charge', part: 'quiz' },
  { t: 'argue', key: 'charge', place: 'cjm', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'cjm', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's2421', place: 'cjm', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Contents: ss.234 to 237 (old 211 to 214)', 'Offence, name, law and section; previous conviction if it matters; time, place, person or thing; manner if needed; words in their legal sense. CBT or dishonest misappropriation: gross sum and dates between which, span not over one year, deemed one offence.'],
  ['Errors and alterations: ss.238 to 240 (old 215 to 217)', 'Error not material unless the accused was misled and justice failed. Alter or add any charge before judgment; read and explain; adjourn or new trial if prejudicial. Witnesses may be recalled.'],
  ['Joinder: ss.241 to 247 (old 218 to 224)', 'Separate charge, separate trial, but the accused may ask in writing for joint trial. Same kind within twelve months: up to five in one trial (CrPC: three). Same transaction: one trial. Doubt: alternative charges. Persons who may be tried together: s.246.'],
];
