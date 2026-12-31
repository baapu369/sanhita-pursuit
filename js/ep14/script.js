// Episode 14 — "Which Court?" — built from Class 14 of the BNSS series (jurisdiction of the criminal courts
// in inquiries and trials, ss.197 to 209).
// © 2026 Aristotle. All rights reserved.
//
// who: meera · sho · mag · desh · pp · def · vidhi · kaagaz · munna · cjm

export const EP = {
  id: 'ep14', num: 14, title: 'Which Court?',
  cls: 'Class 14: ss.197 to 209, the place of inquiry and trial',
  sections: 's.197 (177) · s.199 (179) · s.202 (182) · s.206 (186) · s.208 (188)',
};
export const START = [0, 0, 31];
export const PARTS = { recall: 'Case memory', quiz: 'Mapping the fraud', class: 'Class break: sections 197 to 209', argue: 'Arguments on jurisdiction', amicus: 'The amicus curiae', bareact: 's.202(1) rebuilt word by word', drill: 'Section drill: old CrPC numbers', boss: "Kaagaz's loopholes (boss fight)", chase: 'The chase' };
export const ACTS = {};

export const FILMS = {
  f1: {
    title: 'Film 1 · Four cities', place: 'city',
    shots: [
      { cam: 'station', board: {
          head: 'The Silverline Exim trail',
          list: ['Goa: Kaagaz types the forged letters of credit and emails them.', 'Pune: Sahyadri Bank\'s trade branch reads the emails and releases ₹4.8 crore.', 'Mumbai: the money lands in Silverline\'s account at Fort.', 'Dubai: Munna Stamp, an Indian citizen, forges the shipping papers.'],
          foot: 'One fraud, four places. Which court tries it?' },
        lines: [
          { who: 'sho', text: 'Goa, Pune, Mumbai, and now Dubai! Madam, which court do we even go to?' },
          { who: 'meera', text: 'Ordinarily, where the offence was committed. But cheating by email has its own rule. And so does an Indian who forges abroad.' },
          { who: 'kaagaz', text: 'I never set foot in Pune. Try me in Goa, if you can find a court there that likes you.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · The sanction', place: 'city',
    shots: [
      { cam: 'station', lines: [
        { who: 'sho', text: 'Dubai police have picked up Munna! He is being deported to Mumbai tonight!' },
        { who: 'meera', text: 'His forgery was done in Dubai. He is a citizen of India, so we can try him here as if he had done it here. But not without the Central Government\'s sanction.' },
        { who: 'sho', text: 'Then I will send the file to Delhi today.' },
        { who: 'meera', text: 'And meanwhile, Kaagaz is booked on the morning flight to Colombo. Go!' }] },
    ],
  },
};

export const L = {
  courtIntro: { who: 'cjm', text: 'The accused Kaagaz says this Court has no jurisdiction. Let me hear both sides.' },
  amicusIntro: { who: 'cjm', text: 'Mr. Rao, help the Court with sections 197 to 208.' },
  drillIntro: { who: 'vidhi', text: 'Drill! These numbers move by exactly twenty. Old 177, new 197. Ready?' },
  wbwBefore: { who: 'kaagaz', text: 'I sent an email. Emails live in the cloud. No court on earth can try me!' },
  wbwAfter: { who: 'vidhi', text: 'Section 202(1). Any offence which includes cheating, may, if the deception is practised by means of electronic communications or letters or telecommunication messages, be inquired into or tried by any Court within whose local jurisdiction such electronic communications or letters or messages were sent or were received.' },
  chaseGo: { who: 'meera', text: 'To the airport! Answer each gate before he reaches the check-in counter.' },
  chaseGood: { who: 'meera', text: 'Right! Faster!' },
  chaseHit: { who: 'meera', text: 'Wrong lane! He\'s at security!' },
};

export const RECALL = {
  open: [
    { from: 'ep13', keys: ['196-2'], lines: [{ who: 'sho', text: 'Munna vanished from the jail van last week. The Magistrate is still holding his inquiry.' }],
      q: 'Why must a Magistrate inquire into Munna\'s disappearance?', options: ['He disappeared from custody authorised by the Court: s.196(2)', 'Because he is a forger', 'Because the police asked'], a: 0,
      why: 'Taught in Level 13.' },
    { from: 'ep12', keys: ['192'], lines: [{ who: 'kaagaz', text: 'I want the case diary of the Pune branch. Every page!' }],
      q: 'May Kaagaz call for the case diary?', options: ['No. Only entries used to refresh the officer\'s memory or to contradict him: s.192(5)', 'Yes, it is his right', 'Yes, after the charge-sheet'], a: 0,
      why: 'Taught in Level 12.' },
  ],
};

export const CLASSES = {
  place: {
    title: 'Sections 197 to 209: where a case is tried',
    steps: [
      { board: { head: 'The general rule and its spreads', lines: ['s.197 (177): ordinarily tried by a Court in whose local jurisdiction the offence was committed.', 's.198 (178): uncertain where; partly in one area and partly in another; a continuing offence; several acts in several areas: any of those Courts.', 's.199 (179): where the act was done, or where a consequence ensued.', 's.200 (180): an act that is an offence because of its relation to another offence (dacoity with murder): where either was committed.'] },
        lines: ['Hello, Inspector! Ordinarily, an offence is tried where it was committed. That is section 197.', 'But crimes travel. A kidnap from Delhi to Haryana to Rajasthan is a continuing offence: all three Courts can try it. Where an act happens in one place and its consequence in another, both Courts can. Your teacher said the bar exams love these.'] },
      { board: { head: 'Special places', cols: [
          { title: 'Who and how', lines: ['s.201 (181): theft, robbery, dacoity, kidnap, criminal misappropriation and breach of trust: where the property was received or retained, or must be accounted for', 's.202 (182): cheating by electronic communications, letters or telecommunication messages: where they were sent or received; cheating and inducing delivery: where the property was delivered or received', 's.203 (183): offence on a journey or voyage: any Court through whose area the person or thing passed'] },
          { title: 'Who decides', lines: ['s.205 (185): the State Government may direct that cases be tried in another sessions division, without breaching any High Court or Supreme Court judgment', 's.206 (186): two Courts take cognizance of the same offence: the High Court decides, or the common superior', 's.208 (188): outside India, by a citizen, or on an Indian ship or aircraft: tried as if in India, with the previous sanction of the Central Government'] }] },
        lines: ['Section 202 is your section, Inspector. Cheating by email can be tried where the email was sent or where it was received. And cheating that induces delivery of property, where the property was delivered or received.', 'And for an offence abroad by a citizen of India, section 208 lets us try him as if he did it here. But only with the previous sanction of the Central Government.'] },
      { book: '202', say: 'Open the book at section 202. See what the BNSS added to the old section 182.', ask: 'Open the book at s.202 BNSS and compare it with s.182 CrPC.' },
      { book: '208', say: 'Now section 208. Find the place the BNSS added.', ask: 'Open the book at s.208 BNSS and compare it with s.188 CrPC.' },
    ],
    check: [
      { q: 'Kaagaz emailed forged letters from Goa to a bank in Pune, which released the money. Which Courts can try the cheating?', options: ['Goa, where the emails were sent, and Pune, where they were received and the money was delivered', 'Only Goa', 'Only Mumbai'], a: 0, why: 's.202(1) BNSS.' },
      { q: 'Munna, a citizen of India, forged papers in Dubai. What is needed before he is tried in India?', options: ['The previous sanction of the Central Government', 'The consent of Dubai', 'Nothing'], a: 0, why: 'Proviso to s.208 BNSS.' },
    ],
  },
};

export const QUIZ = {
  map: [
    { q: 'The general rule: where is an offence ordinarily inquired into and tried?', options: ['By a Court in whose local jurisdiction it was committed', 'Where the accused lives', 'Where the complainant lives'], a: 0, why: 's.197 BNSS (old 177).' },
    { q: 'The forged documents were made in Goa and used in Pune. Where may the forgery be tried?', options: ['In either place: an act in one area, its consequence in another', 'Only Goa', 'Only the High Court'], a: 0, why: 's.199 BNSS (old 179).' },
    { q: 'The ₹4.8 crore was received and kept in a Mumbai account. Which section lets Mumbai try the criminal breach of trust or misappropriation?', options: ['s.201 BNSS: where the property was received or retained', 's.197 only', 'None'], a: 0, why: 's.201 BNSS (old 181).' },
    { q: 'Both the Goa and the Pune Magistrates take cognizance of the same cheating. Who decides which goes on?', options: ['The High Court, or the common superior Court', 'The police', 'Whoever started first'], a: 0, why: 's.206 BNSS (old 186).' },
  ],
};

export const ARGUE = {
  place: [
    { who: 'def', tag: 'meaning', right: false, say: 'My client sat in Goa when he sent those emails. Cheating happens where the cheater sits. This Pune Court has no jurisdiction!',
      verdictWhy: 'The section names both ends of the message.',
      options: ['s.202(1): where the electronic communications were sent or were received', 'Only where the cheater sits', 'Only where the bank\'s head office is'], a: 0,
      why: 'The Pune branch received the emails and delivered the money.' },
    { who: 'def', tag: 'old', right: false, say: 'The old section 182 spoke only of letters and telecommunication messages. An email is neither.',
      options: ['s.202(1) BNSS now says "electronic communications" expressly', 'Emails are letters', 'Emails are not covered'], a: 0,
      why: 'The BNSS settled it.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'Munna forged papers in Dubai. He can be tried in Mumbai at once. No permission needed.',
      verdictWhy: 'The proviso needs a sanction first.',
      options: ['Proviso to s.208: not without the previous sanction of the Central Government', 'No sanction is needed', 'Only Dubai can try him'], a: 0,
      why: 'Sanction from the Central Government, not the State.' },
    { who: 'def', tag: 'meaning', right: false, say: 'The State Government has moved the case to another sessions division. That order overrides the High Court\'s judgment on venue.',
      options: ['s.205: the direction must not be repugnant to any direction of the High Court or the Supreme Court', 'The State order prevails', 'Only the police can move a case'], a: 0,
      why: 'Your teacher: the direction cannot violate a High Court or Supreme Court judgment.' },
    { who: 'pp', tag: 'correct', right: true, say: 'The money was delivered by the bank in Pune and received by the accused\'s firm in Mumbai. For cheating and inducing delivery, both Courts may try it.',
      verdictWhy: 'Right. The second limb of s.202(1).',
      options: ['s.202(1): where the property was delivered by the person deceived or received by the accused', 's.197: only where committed', 's.208: outside India'], a: 0,
      why: 'Delivered in Pune, received in Mumbai.' },
  ],
};

export const WBW = {
  s2021: {
    no: 's.202(1) BNSS', head: 'Offences committed by means of electronic communications, letters, etc.',
    chunks: ['Any offence which includes cheating, may,', 'if the deception is practised', 'by means of electronic communications', 'or letters or telecommunication messages,', 'be inquired into or tried by any Court', 'within whose local jurisdiction', 'such electronic communications or letters or messages', 'were sent or were received;', 'and any offence of cheating', 'and dishonestly inducing delivery of property', 'may be inquired into or tried by a Court', 'within whose local jurisdiction', 'the property was delivered by the person deceived', 'or was received by the accused person.'],
    decoys: [
      { t: 'were sent only;', why: 'A fake. It is "sent or were received".' },
      { t: 'where the accused ordinarily resides', why: 'A fake. Residence is not a test here.' },
      { t: 'with the sanction of the High Court', why: 'A fake. No sanction is needed under s.202.' },
    ],
  },
};

export const GATES = [
  { q: 'Ordinary place of trial: old 177 is new…', lanes: ['197', '177', '187'], a: 0 },
  { q: 'Cheating by email: where sent or…', lanes: ['Received', 'Read', 'Printed'], a: 0 },
  { q: 'Offence on a journey: section…', lanes: ['203', '210', '193'], a: 0 },
  { q: 'Offence abroad by a citizen needs sanction of the…', lanes: ['Central Government', 'State Government', 'High Court'], a: 0 },
  { q: 'Two Courts, same offence: who decides?', lanes: ['High Court', 'Police', 'Complainant'], a: 0 },
  { q: 'A continuing offence can be tried…', lanes: ['In any of the areas', 'Only where it began'], a: 0 },
];

export const BEATS = [
  { t: 'recall', key: 'open', place: 'city', cam: 'station', obj: 'Case memory: two sections from earlier levels' },
  { t: 'film', key: 'f1' },
  { t: 'class', key: 'place' },
  { t: 'quiz', key: 'map', place: 'city', cam: 'station', obj: 'Map the fraud to the right Courts', kicker: 'Mapping the fraud', part: 'quiz' },
  { t: 'argue', key: 'place', place: 'cjm', intro: ['courtIntro'], part: 'argue' },
  { t: 'amicus', place: 'cjm', intro: ['amicusIntro'] },
  { t: 'film', key: 'f2' },
  { t: 'wbw', key: 's2021', place: 'cjm', cam: 'bench', part: 'bareact', before: ['wbwBefore'], after: ['wbwAfter'] },
  { t: 'drill', place: 'class', cam: 'board', intro: ['drillIntro'] },
  { t: 'boss' },
  { t: 'chase', line: 'chaseGo' },
];

export const DIARY = [
  ['Ordinary place (s.197, old 177)', 'Tried by a Court in whose local jurisdiction the offence was committed.'],
  ['Spread offences (ss.198 to 200, old 178 to 180)', 'Uncertain place, partly here partly there, continuing offence, several acts in several areas: any of those Courts. Act in one place and consequence in another: either. An offence by its relation to another (dacoity with murder): where either was committed.'],
  ['Property offences (s.201, old 181)', 'Theft, robbery, dacoity, kidnap, criminal misappropriation and breach of trust: where the property was received or retained, among other places.'],
  ['Cheating by messages (s.202, old 182)', 'Electronic communications, letters or telecommunication messages: where sent or received. Cheating and inducing delivery: where the property was delivered by the person deceived or received by the accused. s.202(2): bigamy under BNS s.82.'],
  ['Journey (s.203, old 183); sessions divisions (s.205, old 185)', 'Any Court through whose area the person or thing passed. The State Government may move cases to another sessions division, not against a High Court or Supreme Court direction.'],
  ['Doubt (s.206, old 186)', 'Two Courts take cognizance: the High Court, or the common superior Court, decides.'],
  ['Outside India (s.208, old 188)', 'By a citizen anywhere, or by anyone on an Indian ship or aircraft: dealt with as if committed at any place in India where he is found or where the offence is registered in India; previous sanction of the Central Government.'],
];
