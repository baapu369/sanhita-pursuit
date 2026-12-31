// Episode 19 — "The Papers" — built from Class 19 of the BNSS series (commencement of proceedings:
// issue of process, petty offences, supply of documents, and complaint cases beside police cases,
// ss.227 to 233).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · pp · def · vidhi · kaagaz · desh · ramesh

export const EP = {
  id: 'ep19', num: 19, title: 'The Papers',
  cls: 'Class 19: ss.227 to 233, issue of process, petty offences, copies to the accused and the victim',
  sections: 's.227 (204) · s.228 (205) · s.229 (206) · s.230 (207) · s.231 (208) · s.232 (209) · s.233 (210)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Forty thousand pages', class: 'Class break: process and papers', argue: 'Arguments on the papers', amicus: 'The amicus curiae', bareact: 's.230 rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Summons or warrant?', place: 'magCourt',
    shots: [
      { cam: 'bench', lines: [
        { who: 'mag', text: 'In the bank\'s complaint, I find sufficient ground. A summons for the directors who live in Mumbai. For the one who has been travelling between Goa and Dubai, a warrant.' },
        { who: 'def', text: 'A warrant? For a gentleman?' },
        { who: 'mag', text: 'Section 227 lets me issue a warrant in a warrant case. And the complainant must first pay the process fees and file his list of witnesses, or I may dismiss the complaint.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Two cases, one offence', place: 'city',
    shots: [
      { cam: 'station', board: {
          head: 'The bank\'s complaint and the police case',
          list: ['The bank\'s private complaint is before the Magistrate (Level 18).', 'The police are investigating the same offence on the FIR.', 'Section 233: the Magistrate stays his complaint inquiry and calls for the police report.', 'If he takes cognizance on the police report, he tries both together, as if both began on a police report.'],
          foot: 'Two roads, one trial.' },
        lines: [
          { who: 'meera', text: 'The Magistrate has stayed the bank\'s complaint and asked for our report. Both cases will be tried together.' },
          { who: 'sho', text: 'Madam! Kaagaz\'s men broke into the court record room last night. The Silverline ledgers are missing!' },
          { who: 'meera', text: 'We kept scanned copies. And the scanner operator saw one of them. Go!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'mag', text: 'The accused say they have not received their papers. I will hear both sides on section 230.' },
  amicusIntro: { who: 'mag', text: 'Mr. Rao, help the Court with sections 227 to 233.' },
  drillIntro: { who: 'vidhi', text: 'Drill! Old 204 to 210. Add twenty-three!' },
  wbwBefore: { who: 'kaagaz', text: 'Give me paper copies of all forty thousand pages! Or the trial cannot start!' },
  wbwAfter: { who: 'vidhi', text: 'Section 230, second and third provisos. If the Magistrate is satisfied that any such document is voluminous, he may furnish the copies through electronic means, or direct that he will only be allowed to inspect it. And supply of documents in electronic form shall be considered as duly furnished.' },
  chaseGo: { who: 'meera', text: 'Catch the burglar! Answer each gate before he reaches the station!' },
  chaseGood: { who: 'meera', text: 'Right! Faster!' },
  chaseHit: { who: 'meera', text: 'Wrong! He\'s on the train!' },
};

export const RECALL = {
  open: [
    { from: 'ep18', keys: ['223'], lines: [{ who: 'def', text: 'My clients were heard before cognizance. Good. But was the Inspector\'s complaint ever taken up?' }],
      q: 'Why could the Magistrate not take cognizance at once of the complaint against Inspector Meera?', options: ['s.223(2): her opportunity to explain and her superior\'s report come first', 'Police cannot be prosecuted', 'It was oral'], a: 0,
      why: 'Taught in Level 18.' },
    { from: 'ep12', keys: ['193-3'], lines: [{ who: 'sho', text: 'We sent the charge-sheet to the Magistrate by email last month.' }],
      q: 'Is forwarding the police report by email lawful?', options: ['Yes. s.193(3)(i): "including through electronic communication"', 'No, only paper', 'Only with the accused\'s consent'], a: 0,
      why: 'Taught in Level 12.' },
  ],
};

export const CLASSES = {
  proc: {
    title: 'Sections 227 to 233: commencement of proceedings',
    steps: [
      { board: { head: 'Issue of process: s.227 to s.229 (old 204 to 206)', lines: ['s.227: sufficient ground: a summons in a summons case; a warrant, or if he thinks fit a summons, in a warrant case.', 'No process until the list of prosecution witnesses is filed; process fees unpaid: complaint may be dismissed.', 's.228: may dispense with personal attendance and permit appearance by advocate.', 's.229: petty offence: a special summons to plead guilty by post or by an advocate and pay the fine. Petty offence: fine only, not exceeding five thousand rupees (CrPC: one thousand).'] },
        lines: ['Hello, Inspector! Once the Magistrate takes cognizance and finds sufficient ground, he issues process: a summons or a warrant.', 'For petty offences, where only a fine up to five thousand rupees is punishable, a special summons lets the accused plead guilty by post and pay the fine.'] },
      { board: { head: 'Copies to the accused, and now the victim: s.230 (old 207)', lines: ['Police report case: the Magistrate shall furnish copies free of cost, without delay and in no case beyond fourteen days from production or appearance (new time limit).', 'To the accused and the victim, if represented by an advocate (new).', 'The police report, FIR, s.180 statements, s.183 confessions and statements, other documents.', 'Voluminous documents: copies through electronic means, or inspection in Court. Electronic supply is duly furnished (new).'] },
        lines: ['Section 230 is the accused\'s right to the prosecution\'s papers. The BNSS adds a deadline: fourteen days. It adds the victim, if represented by an advocate. And it allows electronic copies.'] },
      { book: '230', say: 'Open the book at section 230 and find the three changes.', ask: 'Open the book at s.230 BNSS and compare it with s.207 CrPC.' },
      { board: { head: 'Sessions cases, and two cases at once', cols: [
          { title: 's.231, s.232', lines: ['s.231 (208): complaint case triable exclusively by Sessions: copies of statements and documents to the accused', 's.232 (209): commitment to the Court of Session; the BNSS adds a time limit of ninety days from cognizance, extendable to one hundred and eighty days for reasons'] },
          { title: 's.233 (210)', lines: ['Complaint case and police investigation on the same offence', 'Magistrate stays his inquiry and calls for the police report', 'Cognizance on the report against the same accused: both tried together, as if instituted on a police report', 'No cognizance on the report: he proceeds with the complaint'] }] },
        lines: ['And when a complaint and a police case are about the same offence, section 233 stops two parallel trials. The complaint waits for the police report, and then the two are tried together.'] },
    ],
    check: [
      { q: 'Within how long must the Magistrate supply the papers to the accused in a police report case?', options: ['Without delay, and in no case beyond fourteen days from production or appearance', 'Within sixty days', 'Before the judgment'], a: 0, why: 's.230 BNSS.' },
      { q: 'The bank\'s complaint and the police FIR are on the same offence. What does the Magistrate do?', options: ['Stay the complaint inquiry and call for the police report: s.233', 'Dismiss the complaint', 'Hold two separate trials'], a: 0, why: 's.233 BNSS (old 210).' },
    ],
  },
};

export const QUIZ = {
  pages: [
    { q: 'Silverline\'s ledgers run to forty thousand pages. How may the Magistrate supply them?', options: ['Through electronic means, or by inspection in Court', 'He must print them all', 'He need not supply them'], a: 0, why: 'Second proviso to s.230.' },
    { q: 'Mr Deshmukh, the victim, is represented by an advocate. Is he entitled to copies?', options: ['Yes, free of cost, under s.230', 'No, only the accused', 'Only after the judgment'], a: 0, why: '"The accused and the victim (if represented by an advocate)".' },
    { q: 'The complainant has not filed his list of prosecution witnesses. May the Magistrate issue summons?', options: ['No. s.227(2): no process until the list is filed', 'Yes', 'Only a warrant'], a: 0, why: 's.227(2) BNSS (old 204(2)).' },
    { q: 'A petty offence in s.229 means an offence punishable only with fine not exceeding…', options: ['Five thousand rupees', 'One thousand rupees', 'Ten thousand rupees'], a: 0, why: 'Explanation to s.229 BNSS.' },
  ],
};

export const ARGUE = {
  papers: [
    { who: 'def', tag: 'old', right: false, say: 'Section 207 gave no deadline. So the Magistrate can hand over the papers whenever he likes, and my client is not prejudiced.',
      options: ['s.230 BNSS: in no case beyond fourteen days from production or appearance', 'No deadline', 'Sixty days'], a: 0,
      why: 'The BNSS fixes fourteen days.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The victim has no right to the police report. He is not a party!',
      verdictWhy: 'The BNSS names the victim.',
      options: ['s.230: the victim, if represented by an advocate, gets copies free of cost', 'Only the accused', 'Only the PP'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'def', tag: 'meaning', right: false, say: 'A pen drive is not a copy. My client wants paper!',
      options: ['Third proviso to s.230: supply in electronic form is duly furnished', 'Paper only', 'Only with consent'], a: 0,
      why: 'New in the BNSS.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The complaint and the police case should go on side by side, in two courts.',
      options: ['s.233: the complaint inquiry is stayed; if cognizance is taken on the report, both are tried together', 'Two trials', 'The complaint is dismissed'], a: 0,
      why: 'To prevent conflicting results.' },
    { who: 'def', tag: 'correct', right: true, say: 'My client lives in Goa. I pray that his personal attendance be dispensed with and that he appear through his advocate.',
      verdictWhy: 'Right. The Magistrate may permit it under section 228.',
      options: ['s.228: the Magistrate may dispense with personal attendance', 's.229', 's.233'], a: 0,
      why: 'Old s.205.' },
  ],
};

export const WBW = {
  s230: {
    no: 's.230 BNSS', head: 'Supply to accused of copy of police report and other documents.',
    chunks: ['In any case where the proceeding has been instituted on a police report,', 'the Magistrate shall without delay,', 'and in no case beyond fourteen days', 'from the date of production or appearance of the accused,', 'furnish to the accused and the victim', '(if represented by an advocate)', 'free of cost,', 'a copy of each of the following:—'],
    decoys: [
      { t: 'and in no case beyond sixty days', why: 'A fake. Fourteen days.' },
      { t: 'on payment of the prescribed fee,', why: 'A fake. Free of cost.' },
      { t: 'furnish to the accused and the complainant', why: 'A fake. The victim, if represented by an advocate.' },
    ],
  },
};

export const GATES = [
  { q: 'Issue of process: old 204 is new…', lanes: ['227', '204', '230'], a: 0 },
  { q: 'Copies to the accused: within…', lanes: ['14 days', '30 days', '90 days'], a: 0 },
  { q: 'Petty offence fine limit…', lanes: ['₹5,000', '₹1,000', '₹10,000'], a: 0 },
  { q: 'Complaint and police case together: section…', lanes: ['233', '210', '226'], a: 0 },
  { q: 'Victim gets copies if represented by…', lanes: ['An advocate', 'The police'], a: 0 },
  { q: 'Electronic copies are…', lanes: ['Duly furnished', 'Not valid'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'proc' },
  { t: 'quiz', key: 'pages', place: 'magCourt', cam: 'bench', obj: 'Get the papers to the right people', kicker: 'Forty thousand pages', part: 'quiz' },
  { t: 'argue', key: 'papers', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's230', place: 'magCourt', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Process: s.227 (old 204)', 'Sufficient ground: summons in a summons case; warrant, or summons, in a warrant case. No process until the list of prosecution witnesses is filed. Process fees unpaid: complaint may be dismissed.'],
  ['Appearance by advocate: s.228 (old 205)', 'The Magistrate may dispense with personal attendance and permit appearance by advocate.'],
  ['Petty offences: s.229 (old 206)', 'Special summons to plead guilty by post or advocate and pay the fine. Petty offence: fine only, not exceeding five thousand rupees (CrPC: one thousand).'],
  ['Copies: s.230 (old 207)', 'Police report case: free copies to the accused and the victim (if represented by an advocate), without delay and within fourteen days of production or appearance. Voluminous: electronic means or inspection. Electronic supply is duly furnished. (Three changes from the CrPC.)'],
  ['Sessions and commitment: ss.231, 232 (old 208, 209)', 'Complaint case triable exclusively by Sessions: copies to the accused; commitment to the Court of Session.'],
  ['Complaint and police case: s.233 (old 210)', 'Complaint inquiry stayed; police report called for; cognizance on the report against the same accused: both tried together as if instituted on a police report.'],
];
