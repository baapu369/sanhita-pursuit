// Episode 3 — "Commit or Submit" — built from Class 3 of the BNSS series (why the High Court and the Court of Session
// appear in s.21, the stages of a case, committal under ss.232 and 362, submission under s.364).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · kaagaz · munna · mag · cjm · sj · pp · def · vidhi

export const EP = {
  id: 'ep3', num: 3, title: 'Commit or Submit',
  cls: 'Class 3: the High Court and Court of Session in s.21, stages of a case, committal and submission',
  sections: 's.232 (209) · s.362 (323) · s.364 (325) · s.447 (407) · s.222(2) (199(2))',
};
export const START = [0, 0, 31];
export const PARTS = { deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', bareact2: 'The torn bare Act: s.232 BNSS, first proviso', class: 'Class break: commit or submit', quiz: "Munna's committal (s.232)", argue: 'Arguments on committal and submission', bareact: 's.362 rebuilt word by word', chase: 'Sea link chase: Kaagaz escapes the van' };

export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · A shot on the sea link', place: 'city',
    shots: [
      { cam: 'station', act: 'munnaAtStation', lines: [
        { who: 'meera', text: 'We caught Munna Stamp on the sea link. But before we stopped him, he fired at Constable Jadhav. The constable lived.' },
        { who: 'munna', text: 'I only aimed at the tyre, madam. Write it as a small matter.' },
        { who: 'meera', text: 'Attempt to murder under section 109 of the Bharatiya Nyaya Sanhita, the old 307. The First Schedule says it is triable by the Court of Session. No Magistrate can try it.' }] },
      { cam: 'square', board: {
          head: 'The stages of a criminal case',
          list: ['FIR → investigation → police report', '<b>Cognizance</b> by the Magistrate', '<b>Inquiry</b>: check the First Schedule. Who can try it? (competence to take cognizance)', '<b>Charge</b> → <b>trial</b> (competence to try)', '<b>Judgment</b> → <b>sentence</b> (competence to punish)'],
          foot: 'Committal happens at the inquiry stage. Submission and the late committal of s.362 can happen after the trial has begun.' },
        lines: [
          { who: 'meera', text: 'Remember the stages. Cognizance, then inquiry, then charge, trial, judgment and sentence. The question of which court can try the case is settled at the inquiry stage, before the charge.' },
          { who: 'meera', text: 'For Munna, that means committal to the Court of Session. For Kaagaz, the Magistrate may yet decide his own powers are too small.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Off to the Court of Session', place: 'sessions',
    shots: [
      { cam: 'wide', lines: [
        { who: 'sj', text: 'The case of Munna Stamp is received on committal, with the record, the articles, and the application of the injured constable. The Public Prosecutor is present.' }] },
      { cam: 'bench', board: {
          head: 'What the Court of Session receives on committal (s.232)',
          list: ['The record of the case, and the documents and articles to be produced in evidence', 'Notice to the Public Prosecutor', 'Any application filed before the Magistrate by the accused, the victim, or a person they authorised (new in the BNSS)', 'Committal within 90 days of cognizance, or up to 180 days for reasons recorded in writing (new)'] },
        lines: [
          { who: 'meera', text: 'Everything travelled with the committal, as section 232 requires. Kaagaz\'s forgery case follows under section 362. But the prison van has just radioed. Kaagaz has slipped his cuffs on the sea link.' }] },
    ],
  },
};

export const L = {
  amicusIntro: { who: 'mag', text: 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  torn232: { who: 'kaagaz', text: 'Ninety days for committal? Show me. The page with section 232 seems to have torn itself.' },
  read232: { who: 'vidhi', text: 'The first proviso to section 232. The proceedings under this section shall be completed within a period of ninety days from the date of taking cognizance, and such period may be extended by the Magistrate for a period not exceeding one hundred and eighty days for the reasons to be recorded in writing.' },
  start: { who: 'meera', text: "First, the Magistrate's court, where Munna's committal will be decided." },
  courtIntro: { who: 'mag', text: 'In the forgery case against Kailash Bhandari, I have heard the evidence. I will hear both sides on whether this court should go on.' },
  chaseGo: { who: 'meera', text: 'Kaagaz is out of the van and on the sea link. Every gate is a question. Go!' },
  chaseGood: { who: 'meera', text: 'Right lane. You are gaining.' },
  chaseHit: { who: 'meera', text: 'Wrong lane. He is getting away.' },
  wbwAfter: { who: 'vidhi', text: 'Section 362 in full. If, in any inquiry into an offence or a trial before a Magistrate, it appears to him at any stage of the proceedings before signing the judgment that the case is one which ought to be tried by the Court of Session, he shall commit it to that Court under the provisions hereinbefore contained and thereupon the provisions of Chapter XIX shall apply to the commitment so made.' },
};

export const CLASSES = {
  commit: {
    title: 'Commit or submit',
    steps: [
      { board: { head: 'Why s.21 names the High Court and the Court of Session', lines: ['High Court: under s.447 (old 407) it may order a case to be transferred to and tried before itself.', 'Court of Session: may take cognizance without commitment in a few cases, such as s.222(2): offences against the President, Vice-President, a Governor, a Minister and other public servants for their public functions, on a written complaint by the Public Prosecutor.'] },
        lines: ['Hello again, Inspector. Section 21 lists the High Court and the Court of Session among the courts that try offences. Why the High Court? Because under section 447 it may have a case transferred to and tried before itself.', 'And the Court of Session usually gets a case only on committal. One exception is section 222(2), where it takes cognizance on the written complaint of the Public Prosecutor, without commitment. Your teacher called it exclusively triable. The bare Act says without the case being committed.'] },
      { board: { head: 'Committal: s.232 (old 209)', cols: [
          { title: 'CrPC s.209', lines: ['Commit after s.207 or 208', 'Remand, subject to bail', 'Send record and articles', 'Notify the Public Prosecutor', 'No time limit'] },
          { title: 'BNSS s.232', lines: ['Commit after s.230 or 231', 'Remand, subject to bail', 'Send record and articles', 'Notify the Public Prosecutor', 'Finish within 90 days of cognizance, up to 180 days for written reasons', 'Forward applications of the accused or victim'] }] },
        lines: ['Committal under section 232 is for offences triable exclusively by the Court of Session. It happens at the inquiry stage, before any charge, after the accused gets his documents under section 230 or 231.', 'Two things are new. The committal must be done within ninety days of taking cognizance, extendable up to one hundred and eighty days for reasons recorded in writing. And applications by the accused or the victim travel with the case.'] },
      { book: '232', say: 'Open the book at section 232. Find the two provisos that the old section 209 never had.', ask: 'Open the book at section 232 BNSS and find the two new provisos.' },
      { board: { head: 'Late committal (s.362) and submission (s.364)', cols: [
          { title: 's.362 (old 323): commit', lines: ['Any stage before signing the judgment', 'Case "ought to be tried" by the Court of Session', 'Magistrate SHALL commit it', 'Then Chapter XIX applies'] },
          { title: 's.364 (old 325): submit', lines: ['After hearing evidence of both sides', 'Accused guilty, needs punishment different in kind or more severe', 'Or, for a second class Magistrate, a bond or bail bond under s.125 (CrPC: a bond under s.106)', 'MAY record opinion, submit, forward to the CJM'] }] },
        lines: ['Section 362 is late committal. At any stage before signing the judgment, even after the charge, if the case ought to be tried by the Court of Session, the Magistrate shall commit it. Think of the gravity of the offence and the public interest.', 'Section 364 is submission. The Magistrate finds the accused guilty but cannot give enough punishment. He may record his opinion and send the case to the Chief Judicial Magistrate, who may examine the parties, recall witnesses, take more evidence and pass judgment. Your teacher called it a fresh trial. The bare Act lists those powers.'] },
    ],
    check: [
      { q: 'Kaagaz\'s Magistrate has already framed the charge. Can he still commit the case to the Court of Session?', options: ['Yes. s.362 allows it at any stage before signing the judgment', 'No. Committal is only before the charge', 'Only with the High Court\'s leave'], a: 0, why: 's.362: "at any stage of the proceedings before signing the judgment".' },
      { q: 'Under s.364, who receives the submitted proceedings?', options: ['The Chief Judicial Magistrate to whom he is subordinate', 'The Court of Session', 'The High Court'], a: 0, why: 's.364(1): he may "forward the accused, to the Chief Judicial Magistrate to whom he is subordinate".' },
    ],
  },
};

export const QUIZ = {
  munna: [
    { q: 'Munna is charged under BNS 109, triable exclusively by the Court of Session. Before committing, the Magistrate must comply with…', options: ['Section 230 or section 231: copies of the police report and documents', 'Section 364: submission to the CJM', 'Section 211: transfer on the application of the accused'], a: 0, why: 's.232(a): "commit, after complying with the provisions of section 230 or section 231 the case to the Court of Session".' },
    { q: 'By when must the committal proceedings be completed?', options: ['Within 90 days from the date of taking cognizance, extendable to 180 days for reasons recorded in writing', 'Within 60 days of the FIR', 'There is no time limit'], a: 0, why: 'First proviso to s.232. The old s.209 had no time limit.' },
    { q: 'Whom must the Magistrate notify of the commitment?', options: ['The Public Prosecutor', 'The Superintendent of Police', 'The victim\'s employer'], a: 0, why: 's.232(d): "notify the Public Prosecutor of the commitment of the case to the Court of Session".' },
    { q: 'Why does s.21 list the High Court as a court that can try an offence?', options: ['Because under s.447 it can have a case transferred to and tried before itself', 'Because every forgery goes to the High Court', 'Because it confirms death sentences'], a: 0, why: 's.447 (old 407) lets the High Court order that a case be transferred to and tried before itself.' },
  ],
};

export const ARGUE = {
  commit: [
    { who: 'def', tag: 'old', right: false, say: 'Section 209 of the Code sets no time for committal. The Magistrate may take as long as he needs, and my client\'s co-accused can wait.',
      options: ['First proviso to s.232 BNSS: complete within ninety days of taking cognizance, extendable up to one hundred and eighty days for reasons in writing', 'Section 362: commit before judgment', 'There is still no time limit'], a: 0,
      why: 'The BNSS added a time limit to committal: "within a period of ninety days from the date of taking cognizance", extendable "for a period not exceeding one hundred and eighty days for the reasons to be recorded in writing".' },
    { who: 'def', tag: 'meaning', right: false, say: 'The charge against my client is already framed. After a charge, the Magistrate cannot send the case to the Court of Session any more.',
      options: ['Section 362: at any stage of the proceedings before signing the judgment, he shall commit it', 'Section 232: committal is only before the charge', 'Section 364: only submission is possible now'], a: 0,
      why: 's.362 applies "at any stage of the proceedings before signing the judgment". The charge being framed does not stop it.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Forgery of a valuable security carries life imprisonment. So the Magistrate must submit it to the Chief Judicial Magistrate under section 364, who can then give life.',
      verdictWhy: 'The prosecutor has mixed up the two routes. A CJM cannot pass a sentence of life.',
      options: ['If the case ought to be tried by the Court of Session, s.362 says he shall commit it there. A CJM cannot pass life imprisonment (s.23(1))', 'Yes, the CJM can pass life on submission', 'Only the High Court can take the case'], a: 0,
      why: 'Under s.23(1) the CJM cannot pass imprisonment for life or a term exceeding seven years. For a case that ought to be tried by the Court of Session, s.362 provides committal.' },
    { who: 'def', tag: 'meaning', right: false, say: 'Once the Magistrate submits the case, the Chief Judicial Magistrate is bound by his opinion and must only pass the sentence.',
      options: ['Section 364(3): the CJM may examine the parties, recall and examine witnesses, take further evidence, and pass such judgment, sentence or order as he thinks fit', 'The CJM must send it back', 'The CJM must commit it to the Sessions'], a: 0,
      why: 's.364(3) gives the CJM his own powers: he "may, if he thinks fit, examine the parties and recall and examine any witness ... and may call for and take any further evidence and shall pass such judgment, sentence or order in the case as he thinks fit, and is according to law".' },
    { who: 'pp', tag: 'correct', right: true, say: 'Kaagaz and his clerk were tried together. If the Magistrate submits Kaagaz under section 364, he must forward every accused he thinks guilty, not only Kaagaz.',
      options: ['Section 364(2): he shall forward all the accused who are in his opinion guilty to the Chief Judicial Magistrate', 'Section 232(b): remand to custody', 'Section 362: only one accused can be committed'], a: 0,
      why: 's.364(2): "When more accused persons than one are being tried together ... he shall forward all the accused, who are in his opinion guilty, to the Chief Judicial Magistrate."' },
    { who: 'def', tag: 'meaning', right: false, say: 'The bank\'s application for return of the forged deposit receipts was filed before the Magistrate. Once the case is committed, that application is gone.',
      options: ['Second proviso to s.232: any application filed before the Magistrate by the accused, the victim or a person authorised by such person shall be forwarded to the Court of Session with the committal', 'Applications lapse on committal', 'Only the accused\'s applications travel'], a: 0,
      why: 'New in the BNSS: applications "shall be forwarded to the Court of Session with the committal of the case".' },
  ],
};

export const WBW = {
  s232: {
    no: 's.232 BNSS, first proviso', head: 'Commitment of case to Court of Session when offence is triable exclusively by it.',
    chunks: ['Provided that', 'the proceedings', 'under this section', 'shall be completed', 'within a period of ninety days', 'from the date of taking cognizance,', 'and such period', 'may be extended', 'by the Magistrate', 'for a period not exceeding', 'one hundred and eighty days', 'for the reasons', 'to be recorded in writing:'],
    decoys: [
      { t: 'within a period of sixty days', why: 'A fake. The period is ninety days.' },
      { t: 'from the date of the FIR,', why: 'A fake. Time runs from the date of taking cognizance.' },
      { t: 'by the Sessions Judge', why: 'A fake. The Magistrate extends it.' },
    ],
  },
  s362: {
    no: 's.362 BNSS', head: 'Procedure when after commencement of inquiry or trial, Magistrate finds case should be committed.',
    chunks: ['If, in any inquiry', 'into an offence', 'or a trial', 'before a Magistrate,', 'it appears to him', 'at any stage', 'of the proceedings', 'before signing the judgment', 'that the case is one', 'which ought to be tried', 'by the Court of Session,', 'he shall commit it', 'to that Court', 'under the provisions', 'hereinbefore contained', 'and thereupon', 'the provisions of Chapter XIX', 'shall apply', 'to the commitment so made.'],
    decoys: [
      { t: 'before framing the charge', why: 'A fake. s.362 runs until "before signing the judgment".' },
      { t: 'he may submit it', why: 'A fake. Submission is s.364. Here the word is "shall commit".' },
      { t: 'the provisions of Chapter XVIII', why: 'A fake. Chapter XVIII was the old CrPC reference. The BNSS says Chapter XIX.' },
      { t: 'to the Chief Judicial Magistrate', why: 'A fake. Committal is to the Court of Session.' },
    ],
  },
};

export const GATES = [
  { q: 'Committal of a case triable exclusively by the Court of Session?', lanes: ['s.232', 's.364', 's.211'], a: 0 },
  { q: 'Old CrPC number of s.364 (submission to the CJM)?', lanes: ['s.323', 's.325', 's.326'], a: 1 },
  { q: 'Committal must be completed within…', lanes: ['90 days', '30 days', 'No limit'], a: 0, sub: ['of cognizance', '', ''] },
  { q: 'Late committal under s.362 is possible until…', lanes: ['Signing judgment', 'Framing charge', 'Cognizance'], a: 0 },
  { q: 'Second class Magistrate submits to the CJM when a bond is needed under…', lanes: ['s.125', 's.106', 's.24'], a: 0 },
  { q: 'The High Court may try a case itself after transfer under…', lanes: ['s.447', 's.407', 's.528'], a: 0, sub: ['BNSS', 'old CrPC', ''] },
];

export const BEATS = [
  { t: 'film', key: 'f1' },
  { t: 'walk', at: [7.2, 20, Math.PI], obj: "Walk to the Magistrate's court", line: 'start', ring: [-7.6, -2, "Magistrate's court", 0xffb347] },
  { t: 'class', key: 'commit' },
  { t: 'quiz', key: 'munna', place: 'magCourt', cam: 'wide', obj: "Decide Munna's committal under s.232", kicker: "Munna's case", part: 'quiz' },
  { t: 'wbw', key: 's232', place: 'magCourt', cam: 'bench', part: 'bareact2', before: ['torn232'], after: ['read232'] },
  { t: 'argue', key: 'commit', place: 'magCourt', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'magCourt', intro: ['amicusIntro'] },
  { t: 'wbw', key: 's362', place: 'magCourt', cam: 'bench', part: 'bareact', after: ['wbwAfter'] },
  { t: 'film', key: 'f2' },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Why the High Court is in s.21', 'Under s.447 (old 407) the High Court may order that a case be transferred to and tried before itself.'],
  ['Why the Court of Session is in s.21', 'It can act as a court of first instance without commitment where the law expressly says so, for example s.222(2) (old 199(2)): offences against the President, Vice-President, a Governor, an Administrator, a Minister, or a public servant for his public functions, on a written complaint by the Public Prosecutor. The class called this "exclusively triable"; the Act says "without the case being committed to it".'],
  ['Stages', 'FIR, investigation, police report, cognizance, inquiry (check the First Schedule: who can try?), charge, trial, judgment, sentence.'],
  ['Committal (s.232, old 209)', 'For offences triable exclusively by the Court of Session; at the inquiry stage, before charge; after s.230 or s.231 (old 207, 208); remand subject to bail; send the record and articles; notify the Public Prosecutor. New: complete within 90 days of cognizance, extendable up to 180 days for reasons in writing; applications by the accused, the victim or a person they authorised are forwarded with the committal.'],
  ['Late committal (s.362, old 323)', 'At any stage before signing the judgment, if the case ought to be tried by the Court of Session, the Magistrate shall commit it; then Chapter XIX applies (CrPC said Chapter XVIII). Grounds the class gave: gravity of the offence, public interest.'],
  ['Submission (s.364, old 325)', 'After hearing both sides, if the accused is guilty and ought to receive punishment different in kind from, or more severe than, what the Magistrate can give, or (second class) a bond or bail bond under s.125 (old 106): he may record the opinion, submit the proceedings and forward the accused to the CJM. All accused he thinks guilty go together. The CJM may examine the parties, recall witnesses, take further evidence and pass judgment. The class called this a fresh trial.'],
];
