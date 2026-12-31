// Level 16: bail, part two. BNSS texts compared with advocatekhoj.com; CrPC with writinglaw.com (Dec 2026).
// (c) 2026 Aristotle. All rights reserved.
export const ID = 'ep16', CLASS = 16, VIDEO = 'zS-wlsTiS8I';
export const CAST = { neha: { name: 'Neha, Kaagaz\'s wife', pitch: 1.05, rate: 1.06, color: '#ffb3a7' } };
export const WOMEN = ['neha'];
export const COVER = [480, 483];
export const CRPC = { 480: '437', 483: '439' };
export const MOMENTS = { '480': [152, 'Bail in non-bailable offences: section 480'], '483': [1960, 'The High Court and the Sessions Court: section 483'] };

const P1 = 'Provided that the Court may direct that a person referred to in clause (i) or clause (ii) be released on bail if such person is ';
const P2 = ' or is a woman or is sick or infirm:';
const I1 = 'Provided also that the mere fact that an accused person may be required for being identified by witnesses during investigation ';
const I2 = 'shall not be sufficient ground for refusing to grant bail if he is otherwise entitled to be released on bail and gives an undertaking that he shall comply with such directions as may be given by the Court:';
const T1 = 'When a person accused or suspected of the commission of an offence punishable with imprisonment which may extend to seven years or more or of an offence under Chapter VI, ';
const T2 = ' or abetment of, or conspiracy or attempt to commit, any such offence, is released on bail under sub-section (1), the Court shall impose the conditions,— (a) that such person shall attend in accordance with the conditions of the bond executed under this Chapter; (b) that such person shall not commit an offence similar to the offence of which he is accused, or suspected, of the commission of which he is suspected; and (c) that such person shall not directly or indirectly make any inducement, threat or promise to any person acquainted with the facts of the case so as to dissuade him from disclosing such facts to the Court or to any police officer or tamper with the evidence, and may also impose, in the interests of justice, such other conditions as it considers necessary.';

export const PAIRS = [
  { key: '480-1', title: 'Two provisos of the bail section',
    bnss: { no: 's.480(1), first and third provisos', head: 'When bail may be taken in case of non-bailable offence.', text: P1 + '[[a child]]' + P2 + '\n' + I1 + '[[or for police custody beyond the first fifteen days]] ' + I2 },
    crpc: { no: 's.437(1), first and third provisos', head: 'When bail may be taken in case of non-bailable offence.', text: P1 + '[[under the age of sixteen years]]' + P2 + '\n' + I1 + I2 },
    note: 'New: "a child" in place of "under the age of sixteen years"; and police custody beyond the first fifteen days joins identification as no ground by itself to refuse bail.' },
  { key: '480-3', title: 'Conditions the Court shall impose',
    bnss: { no: 's.480(3)', head: 'When bail may be taken in case of non-bailable offence.', text: T1 + '[[Chapter VII or Chapter XVII of the Bharatiya Nyaya Sanhita, 2023]]' + T2 },
    crpc: { no: 's.437(3)', head: 'When bail may be taken in case of non-bailable offence.', text: T1 + '[[Chapter XVI or Chapter XVII of the Indian Penal Code (45 of 1860)]]' + T2 },
    note: 'The same three subjects under new chapter numbers: offences against the State (IPC Chapter VI, BNS Chapter VII), offences affecting the human body (IPC Chapter XVI, BNS Chapter VI), and offences against property (Chapter XVII in both).' },
];

export const DRILLS = {
  '480-1': { q: 'What did s.480(1) BNSS change in the provisos of old s.437(1) CrPC?', options: ['"A child" for "under sixteen"; police custody beyond the first fifteen days is no ground by itself to refuse bail.', 'Women can no longer be released.', 'Identification is now a ground to refuse.'], why: 'Two changes.' },
  '480-3': { q: 'Old s.437(3) CrPC is now which BNSS sub-section?', options: ['s.480(3)', 's.483(1)', 's.478(2)'], why: 'Same conditions, new chapter references.' },
};

export const AMICUS = [
  { keys: ['480-1'], ask: 'Mr. Rao, the Magistrate refused bail only because the police wanted more custody. Was that right?',
    options: ['No. The BNSS says police custody beyond the first fifteen days is not by itself a sufficient ground.', 'Yes, custody always prevails.', 'Only for identification.'],
    say: 'No, My Lord. The proviso to section 480(1) now says that the need to identify the accused, or to keep him in police custody beyond the first fifteen days, is not by itself enough to refuse bail, if he is otherwise entitled and undertakes to obey the Court.',
    why: 's.480(1) BNSS, third proviso.' },
  { keys: ['480-3'], ask: 'Mr. Rao, if I grant bail, may I leave out conditions?',
    options: ['Not the three in s.480(3): for these offences the Court shall impose them, and may add more.', 'Yes, all are optional.', 'Only the PP decides.'],
    say: 'Not those three, My Lord. Cheating is in Chapter XVII of the BNS and carries seven years. Section 480(3) says the Court shall impose attendance, no similar offence, and no inducement or threat to witnesses. You may add any other condition in the interests of justice. Section 483 lets this Court impose them too.',
    why: 's.480(3) and s.483(1)(a) BNSS.' },
];

export const BOSS = { place: 'sessions', cam: 'bench', who: 'kaagaz', tricks: [
  { trick: 'The Magistrate said no. That is the end. Nobody can bail me now!', q: 'Which BNSS section gives the High Court and the Court of Session special powers of bail?', accept: ['483'], show: 's.483 BNSS (old s.439 CrPC)', clue: 'Old 439.', why: 'Wider power, with notice to the PP in serious cases.' },
  { trick: 'Sixty days of trial and I\'m still inside? That\'s the law!', q: 'Which BNSS sub-section releases an accused in custody when a Magistrate\'s trial is not concluded in sixty days?', accept: ['480(6)', '480'], show: 's.480(6) BNSS (old s.437(6) CrPC)', clue: 'The non-bailable bail section, sixth sub-section.', why: 'Unless the Magistrate records reasons.' },
  { trick: 'Conditions? The Court can\'t stop me meeting my old friends at the bank!', q: 'Which BNSS sub-section makes the anti-tampering condition mandatory?', accept: ['480(3)', '480'], show: 's.480(3) BNSS (old s.437(3) CrPC)', clue: 'The non-bailable bail section, third sub-section.', why: 'Clause (c).' },
] };

export const INTRO = { lead: 'This case is about bail in non-bailable offences. Here are the sections, with their old CrPC numbers.', items: [
  ['480', '437', 'Section 480, old CrPC 437: bail in non-bailable offences.'],
  ['483', '439', 'Section 483, old CrPC 439: special powers of the High Court and the Court of Session.'],
] };

export const SEASON = {
  hook: { kicker: 'Esplanade Court · 11 AM', headline: 'Kaagaz asks for bail. The Prosecutor has one word: life', lines: [
    ['kaagaz', 'Seven years for cheating! Bail is my birthright!'],
    ['pp', 'Forgery of a valuable security carries life. Let us see whose birthright the law protects today.']] },
  cliff: { kicker: 'Court compound · 4 PM', headline: 'The driver\'s bag held blank arrest memos and a fake warrant', lines: [
    ['sho', 'Madam, the files in the bag. Blank arrest memos. And a warrant with a forged seal!'],
    ['meera', 'They were planning to arrest someone themselves. Then tomorrow we learn exactly how a lawful arrest is made.']] },
};
