// Kaagaz's loopholes: at the end of each level he tries three tricks, and the player blocks each one by typing the
// section that shuts it. accept: forms of the right answer (BNSS unless the question says otherwise).
// © 2026 Aristotle. All rights reserved.
export const TAUNTS = [
  'Argh! Blocked again.',
  'How do you know every section, Inspector?',
  'This is not over. I have one more trick!',
];
export const WINS = ['Ha! You froze. That one goes to me.'];
export const BOSS = {
  ep1: { place: 'hcHall', tricks: [
    { trick: 'The police station refused your FIR? Then you have no remedy at all, Inspector. Ha!', q: 'Which BNSS sub-section lets the aggrieved person send the substance to the Superintendent of Police?', accept: ['173(4)'], show: 's.173(4) BNSS (old s.154(3) CrPC)', clue: 'It is part of the FIR section itself.', why: 'And if the Superintendent also fails, the person may apply to the Magistrate.' },
    { trick: 'Fine, you wrote to the Superintendent. He ignored you too. Now you are stuck!', q: 'Under which BNSS sub-section does the Magistrate order the police to investigate, on an application with an affidavit?', accept: ['175(3)'], show: 's.175(3) BNSS (old s.156(3) CrPC)', clue: 'It sits two sections after the FIR.', why: 'The application must be supported by an affidavit, and the Magistrate may make an inquiry and consider the police officer\'s submission.' },
    { trick: 'And the High Court? No section gives it any power to stop my game!', q: 'Which BNSS section saves the inherent powers of the High Court?', accept: ['528'], show: 's.528 BNSS (old s.482 CrPC)', clue: 'It is near the very end of the Sanhita.', why: 'To give effect to an order, to prevent abuse of the process of any Court, or otherwise to secure the ends of justice.' },
  ] },
  ep2: { place: 'magCourt', tricks: [
    { trick: 'A Magistrate of the first class? He can fine me ten thousand rupees at most. I will pay it from my pocket!', q: 'Which BNSS section sets the sentences a Magistrate may pass?', accept: ['23'], show: 's.23 BNSS (old s.29 CrPC)', clue: 'It is in Chapter III, Power of Courts.', why: 'A Magistrate of the first class may now fine up to fifty thousand rupees, or order community service.' },
    { trick: 'And if I don\'t pay? You cannot send me to jail for a fine!', q: 'Which BNSS section deals with imprisonment in default of fine?', accept: ['24'], show: 's.24 BNSS (old s.30 CrPC)', clue: 'It comes right after the sentencing powers.', why: 'Up to one-fourth of the term the Magistrate is competent to inflict, where imprisonment is part of the substantive sentence.' },
    { trick: 'This is Mumbai! Send me to a Metropolitan Magistrate, or the whole trial is void!', q: 'Which BNSS section lists the classes of Criminal Courts?', accept: ['6'], show: 's.6 BNSS (old s.6 CrPC)', clue: 'A single digit.', why: 'There are no Metropolitan Magistrates in the Sanhita.' },
  ] },
  ep3: { place: 'magCourt', tricks: [
    { trick: 'Munna\'s committal can stay pending for years. No law says how fast!', q: 'Which BNSS section on committal now sets a ninety-day limit?', accept: ['232'], show: 's.232 BNSS (old s.209 CrPC)', clue: 'Chapter XVII, Commencement of proceedings.', why: 'Ninety days from cognizance, extendable up to one hundred and eighty days for written reasons.' },
    { trick: 'The trial is half done. Too late to send it to the Court of Session now!', q: 'Which BNSS section lets the Magistrate commit at any stage before judgment?', accept: ['362'], show: 's.362 BNSS (old s.323 CrPC)', clue: 'Chapter XXVI, general provisions on inquiries and trials.', why: 'At any stage of the proceedings before signing judgment.' },
    { trick: 'This Magistrate cannot give me a big sentence, so a small one it must be!', q: 'Which BNSS section lets him submit the case to the Chief Judicial Magistrate for a heavier sentence?', accept: ['364'], show: 's.364 BNSS (old s.325 CrPC)', clue: 'Two sections after late committal.', why: 'He records his opinion and forwards the accused to the Chief Judicial Magistrate.' },
  ] },
  ep4: { place: 'cjm', tricks: [
    { trick: 'Send my file straight to the Sessions Court. Without a committal they must throw it out!', q: 'Which BNSS section bars a Court of Session from taking cognizance without committal?', accept: ['213'], show: 's.213 BNSS (old s.193 CrPC)', clue: 'Chapter XV, the last of the cognizance trio.', why: 'Except as otherwise expressly provided, such as s.222(2).' },
    { trick: 'The Magistrate read about me in the paper and took cognizance himself. I must face him, there is no escape!', q: 'Which BNSS section gives the accused the right to ask for another Magistrate?', accept: ['211'], show: 's.211 BNSS (old s.191 CrPC)', clue: 'The section right after cognizance by Magistrates.', why: 'When cognizance is under s.210(1)(c), the accused is told before any evidence is taken.' },
    { trick: 'The Chief Judicial Magistrate has my case. He cannot pass it to anyone else!', q: 'Which BNSS section lets the CJM make over a case after cognizance?', accept: ['212'], show: 's.212 BNSS (old s.192 CrPC)', clue: 'Between the two you just used.', why: 'He may make it over to a competent Magistrate subordinate to him.' },
  ] },
  ep5: { place: 'magCourt', tricks: [
    { trick: 'The Magistrate looked at the papers himself. So the Magistrate investigated my case!', q: 'Which BNSS clause defines "investigation"? Type it with its sub-clauses.', accept: ['2(1)(l)'], show: 's.2(1)(l) BNSS (old s.2(h) CrPC)', clue: 'It is in the definitions section.', why: 'Investigation is by a police officer or a person, other than a Magistrate, authorised by a Magistrate.' },
    { trick: 'The charge-sheet is filed. Your investigation is over forever!', q: 'Which BNSS sub-section allows further investigation after the report?', accept: ['193(9)'], show: 's.193(9) BNSS (old s.173(8) CrPC)', clue: 'The police report section.', why: 'During the trial, only with the permission of the Court, and within ninety days.' },
    { trick: 'The police never have to send their findings to any Magistrate!', q: 'Which BNSS section requires the police report on completion of investigation?', accept: ['193'], show: 's.193 BNSS (old s.173 CrPC)', clue: 'You just used one of its sub-sections.', why: 'The officer in charge forwards the report to the Magistrate empowered to take cognizance.' },
  ] },
  ep6: { place: 'city', cam: 'station', who: 'munna', act: 'munnaLurk', tricks: [
    { trick: 'Asha was stalked in another area. This station cannot even write it down!', q: 'Which BNSS sub-section allows an FIR "irrespective of the area"?', accept: ['173(1)'], show: 's.173(1) BNSS (old s.154(1) CrPC)', clue: 'The FIR section, first sub-section.', why: 'The zero FIR.' },
    { trick: 'She only sent an email. An email is not an FIR!', q: 'Which BNSS sub-section takes information by electronic communication on record once signed within three days?', accept: ['173(1)'], show: 's.173(1)(ii) BNSS', clue: 'Same sub-section, clause (ii).', why: 'The e-FIR is taken on record once the informant signs it within three days.' },
    { trick: 'Then hold an enquiry for six months before you register anything!', q: 'Which BNSS sub-section limits a preliminary enquiry to fourteen days?', accept: ['173(3)'], show: 's.173(3) BNSS (new)', clue: 'The FIR section again, a little further down.', why: 'Only for offences punishable with three years or more but less than seven, with a DSP\'s prior permission.' },
  ] },
  ep7: { place: 'sessions', tricks: [
    { trick: 'My statement to the police? Zero value! Nobody can ever use it in court!', q: 'Which BNSS section lets a police statement be used to contradict a witness?', accept: ['181'], show: 's.181 BNSS (old s.162 CrPC)', clue: 'Chapter XIII, near the end of investigation.', why: 'The accused may use it, and the prosecution with the Court\'s permission, in the manner of s.148 BSA.' },
    { trick: 'Ravi is dead. His FIR is a piece of paper. You cannot read it against me!', q: 'Which section of the Bharatiya Sakshya Adhiniyam makes a dying declaration relevant?', accept: ['26'], show: 's.26(a) BSA (old s.32(1) Evidence Act)', clue: 'In the twenties.', why: 'A statement by a person who has died, about the cause of his death.' },
    { trick: 'The FIR can never support anyone\'s evidence. It is not substantive!', q: 'Which BSA section lets a former statement corroborate later testimony?', accept: ['160'], show: 's.160 BSA (old s.157 Evidence Act)', clue: 'Between 150 and 170.', why: 'Not substantive evidence, but it can corroborate its maker.' },
  ] },
};
