// Episode 1 — "The Paper King" — everything spoken or shown, in one place.
// Built from Class 1 of the BNSS series (introduction, constitutional essence, inherent power of the High Court).
// © 2026 Aristotle. All rights reserved.
//
// who: meera (ACP Meera Rane, mentor) · kaagaz (Kailash "Kaagaz" Bhandari, the accused) · judge (Justice, High Court)
//      mag (Judicial Magistrate) · sho (SHO Pawar) · desh (Mr Deshmukh, bank manager) · crowd

export const EP = {
  id: 'ep1', num: 1, title: 'The Paper King',
  cls: 'Class 1: introduction, constitutional essence, inherent power of the High Court',
  sections: 's.528 BNSS (482 CrPC) · s.175(3) BNSS (156(3) CrPC) · Sakiri Vasu v. State of U.P.',
};

// ---------- Case films (the "videos") ----------
// Each shot: lines to speak, optional board (a slide like the teacher's board), optional cam and act (scene action key).
export const FILMS = {
  f1: {
    title: 'Film 1 · The forged FDs', place: 'bank',
    shots: [
      { cam: 'bankWide', act: 'kaagazStrut', lines: [
        { who: 'meera', text: 'Inspector, meet Kailash Bhandari. The street calls him Kaagaz, because paper obeys him.' },
        { who: 'kaagaz', text: 'Paper never lies, madam. People do.' }] },
      { cam: 'bankDoor', act: 'fdPile', lines: [
        { who: 'meera', text: 'In March 2025 he pledged fixed deposit receipts worth five crore rupees at Sahyadri Urban Co-operative Bank. Every one of them was forged.' },
        { who: 'meera', text: 'On that security the bank released four point eight crore rupees. The money is gone, and so is the trust of eleven thousand depositors.' }] },
      { cam: 'bankBoard', board: {
          head: 'The offences (fraud of March 2025, so the BNS applies)',
          rows: [
            ['BNS 318(4)', 'old IPC 420', 'Cheating and dishonestly inducing delivery of property. Up to 7 years and fine.'],
            ['BNS 336(3)', 'old IPC 468', 'Forgery for the purpose of cheating. Up to 7 years and fine.'],
            ['BNS 338', 'old IPC 467', 'Forgery of a valuable security, will, etc. Imprisonment for life, or up to 10 years, and fine.'],
          ],
          foot: 'Procedure: Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS). Old CrPC numbers are shown in brackets.' },
        lines: [
          { who: 'meera', text: 'Three offences. Cheating under section 318(4) of the Bharatiya Nyaya Sanhita, the old 420. Forgery for the purpose of cheating under 336(3), the old 468. And forgery of a valuable security under 338, the old 467, which carries imprisonment for life.' },
          { who: 'meera', text: 'The procedure that takes him from FIR to sentence is the Bharatiya Nagarik Suraksha Sanhita, the BNSS. I will give you the old CrPC numbers beside the new ones.' }] },
      { cam: 'kaagazClose', act: 'kaagazLaugh', lines: [
        { who: 'kaagaz', text: 'Catch me if your procedure can, Inspector. Every rule has a hole, and I know all of them.' },
        { who: 'meera', text: 'Then we answer every hole with the exact words of the law. In this case, every word matters.' }] },
    ],
  },
  f2: {
    title: 'Film 2 · Three roads to court', place: 'square',
    shots: [
      { cam: 'arches', board: {
          head: 'When an offence is committed, there are only three ways to deal with it',
          list: [
            '<b>1. FIR</b> at the police station. The police investigate and file a police report.',
            '<b>2. Complaint</b> made directly to the Magistrate.',
            '<b>3. The Magistrate\'s own knowledge.</b> The news reaches him, say on television, and he takes cognizance <i>suo motu</i>.',
          ],
          foot: 'Teacher\'s outline from the first day. Cognizance itself comes in a later class (s.210 BNSS).' },
        lines: [
          { who: 'meera', text: 'When an offence is committed, there are only three ways to deal with it.' },
          { who: 'meera', text: 'One. The information is given at the police station and an FIR is registered. The police investigate and file a report.' },
          { who: 'meera', text: 'Two. A complaint is made directly to the Magistrate.' },
          { who: 'meera', text: 'Three. The news reaches the Magistrate himself, say he sees it on television, and he takes cognizance on his own.' }] },
      { cam: 'cards', act: 'cardsGlow', lines: [
        { who: 'meera', text: 'The bank has six papers. Pick up a card, read it, and carry it through the arch it belongs to. Be quick. Kaagaz is shredding the evidence.' }] },
    ],
  },
  f3: {
    title: 'Film 3 · Sakiri Vasu and the Magistrate\'s powers', place: 'magCourt',
    shots: [
      { cam: 'magBench', board: {
          head: 'Sakiri Vasu v. State of U.P. (Supreme Court, 2007)',
          list: [
            'A Judicial Magistrate has <b>incidental and ancillary powers</b> to make his orders effective.',
            'Under <b>s.156(3) CrPC, now s.175(3) BNSS</b>, he can order the police to register the case and investigate.',
            'If the police obey only on paper, he can direct a <b>proper investigation</b>. The victim need not run to the High Court.',
          ],
          foot: 'Reported as (2008) 2 SCC 409.' },
        lines: [
          { who: 'meera', text: 'In Sakiri Vasu versus State of U.P., decided by the Supreme Court in 2007, the court held that a Judicial Magistrate has incidental and ancillary powers.' },
          { who: 'meera', text: 'Under section 156(3) of the CrPC, now section 175(3) of the BNSS, the Magistrate can order the police to register the case and investigate. And if the investigation is only for show, he can direct a proper one.' },
          { who: 'meera', text: 'Without these powers, every victim would crowd the High Court over small lapses. So the law lets the Magistrate make his own order effective.' }] },
      { cam: 'magBench', board: {
          head: 'New words in s.175(3) BNSS (beyond the class, but every word matters)',
          quote: '"Any Magistrate empowered under section 210 may, after considering the application supported by an affidavit made under sub-section (4) of section 173, and after making such inquiry as he thinks necessary and submission made in this regard by the police officer, order such an investigation as above-mentioned."',
          foot: 's.173(4) (old s.154(3)): when the officer in charge refuses to record the information, the substance may be sent in writing and by post to the Superintendent of Police.' },
        lines: [
          { who: 'meera', text: 'The BNSS added words that the old section did not have. The application must be supported by an affidavit made under section 173(4), the Magistrate may make an inquiry, and he considers what the police officer says.' },
          { who: 'mag', text: 'The application is supported by an affidavit, and the Superintendent of Police did nothing. I order the Economic Offences Wing to register the case and investigate.' }] },
    ],
  },
  f4: {
    title: 'Film 4 · Balancing interests', place: 'street',
    shots: [
      { cam: 'crowd', act: 'crowdChant', lines: [
        { who: 'crowd', text: 'Hang him now! Why should we wait for justice?' },
        { who: 'meera', text: 'An offence shakes the whole society. A murder two houses away, and parents stop letting their children out after dark. The offence did not happen in their home, yet it frightens them.' }] },
      { cam: 'scale', board: {
          head: 'Constitutional essence of the BNSS: balancing of interests',
          list: [
            '<b>Society:</b> punish the culprit as soon as possible.',
            '<b>The accused:</b> "I am a citizen too. I have fundamental rights. Follow due process of law."',
            '<b>The BNSS balances the two.</b> Example, bail: a sole bread earner may get bail on a bond; for a grievous, heinous offence with no valid reason, bail may be refused.',
          ],
          foot: 'An offence is against society at large.' },
        lines: [
          { who: 'meera', text: 'So one offence touches two sides. Society wants the culprit punished as soon as possible. The accused says: I am a citizen too, I have fundamental rights, follow due process of law.' },
          { who: 'meera', text: 'The BNSS balances these interests. Take bail. The court weighs the conditions. A sole bread earner may get bail on a bond. A person who committed a grievous, heinous offence, with no valid reason, may not.' },
          { who: 'meera', text: 'That balancing is the constitutional essence of the BNSS. Now keep the scale level while the crowd and Kaagaz both pull at it.' }] },
    ],
  },
  f5: {
    title: 'Film 5 · Inherent power of the High Court', place: 'hcHall',
    shots: [
      { place: 'city', cam: 'hcFront', board: {
          head: 'Inherent means it already exists',
          list: [
            'The High Court has this power <b>from the day it was created</b>.',
            'No legislature, no State or Central Government <b>confers</b> it. It cannot be created or conferred by any authority.',
            'The section only <b>declares</b> that the power exists and that the express provisions do not affect it.',
          ] },
        lines: [
          { who: 'meera', text: 'Inherent means it already exists. The High Court has had this power from the day it was created. No legislature, no State or Central Government confers it.' },
          { who: 'meera', text: 'Suppose there were no CrPC and no BNSS at all. Cases would still come, and the court would make its own procedure to do justice. Parliament simply wrote the procedure down.' }] },
      { cam: 'hcBench', board: {
          head: 's.528 BNSS (old s.482 CrPC): Saving of inherent powers of High Court',
          quote: '"Nothing in this Sanhita shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this Sanhita, or to prevent abuse of the process of any Court or otherwise to secure the ends of justice."',
          foot: 'Three purposes: (1) give effect to any order under this Sanhita; (2) prevent abuse of the process of any Court, e.g. quash a false FIR; (3) otherwise secure the ends of justice, the residuary purpose.' },
        lines: [
          { who: 'meera', text: 'The express provisions of the BNSS, from section 1 to 531, cover bail, arrest, summons and warrants. The court applies them first. Only where they cannot secure justice does the High Court use its inherent power, cautiously and sparingly, with a judicial mind.' },
          { who: 'meera', text: 'Three purposes. To give effect to any order under this Sanhita. To prevent abuse of the process of any Court, which is how a false FIR gets quashed. Or otherwise to secure the ends of justice, the residuary purpose.' }] },
      { cam: 'hcBench', board: {
          head: '"Nothing" and not "Notwithstanding"',
          list: [
            '<b>"Nothing in this Sanhita…"</b> is a <b>saving clause</b>. It saves the inherent power from the express provisions.',
            '<b>"Notwithstanding…"</b> would be an <b>overriding</b> clause, and the two would clash.',
            'No conflict: inherent power <b>complements</b> the express provisions. Legislative wisdom and judicial wisdom in harmony.',
          ] },
        lines: [
          { who: 'meera', text: 'The section begins with the word Nothing. That is a saving clause. It saves the inherent power from the express provisions.' },
          { who: 'meera', text: 'Had it said Notwithstanding, it would override the express provisions, and the two would clash. They are meant to work in harmony: legislative wisdom in the express provisions, judicial wisdom in the inherent power.' }] },
      { cam: 'hcBench', board: {
          head: 'Why only the High Court?',
          list: [
            'A crime affects <b>society at large</b>, and punishment touches <b>life and liberty</b>.',
            'Lower courts have <b>less experience</b>. As a matter of <b>prudence</b>, the power stays with the superior court.',
            'Under the CPC every civil court has inherent power, because a suit is a dispute between two parties.',
          ] },
        lines: [
          { who: 'meera', text: 'Why only the High Court? A crime affects society at large, and punishment touches life and liberty. The lower courts have less experience, so as a matter of prudence the power stays with the superior court.' },
          { who: 'meera', text: 'Under the CPC every civil court has inherent power, because a civil suit is a dispute between two parties.' },
          { who: 'kaagaz', text: 'Lovely lecture, madam. Now watch me use it against you.' }] },
    ],
  },
  f6: {
    title: 'Film 6 · The verdict, and the run', place: 'hcHall',
    shots: [
      { cam: 'judgeClose', lines: [
        { who: 'judge', text: 'The petition is dismissed. This FIR rests on forged securities and a real loss. There is no abuse of process to prevent.' },
        { who: 'kaagaz', text: 'Then I will be out of this city before your Inspector finds the car keys!' }] },
      { place: 'chase', cam: 'chaseStart', lines: [
        { who: 'meera', text: 'He is heading for the sea link. Every toll gate shows a question. Steer into the lane with the right answer. Wrong lanes crash through the barrier and he pulls away.' }] },
    ],
  },
  f7: {
    title: 'Film 7 · Arrest at the toll plaza', place: 'chase',
    shots: [
      { cam: 'tollEnd', act: 'arrest', lines: [
        { who: 'meera', text: 'Kailash Bhandari, you are under arrest. You will be told the grounds of arrest in writing.' },
        { who: 'kaagaz', text: 'Arrest is the start, not the end, madam. In court I will find the weakest rung of the ladder.' },
        { who: 'meera', text: 'Then we will learn every rung. Next: the ladder of courts, and how much each court can punish.' }] },
    ],
  },
};

// ---------- Story lines between activities ----------
export const L = {
  amicusIntro: { who: 'judge', text: 'Before I decide, the Court will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.' },
  drillIntro: { who: 'vidhi', text: 'Quick drill before the chase, Inspector! Lawyers still quote the old CrPC numbers. Name each old number, then tell me what changed.' },
  start: { who: 'meera', text: 'Walk to the glowing screen outside the bank to watch the first case film. Arrow keys or W A S D to move, or tap where you want to go.' },
  goSquare: { who: 'meera', text: 'Good. Now walk to Justice Square, the three glowing arches.' },
  sortDone: { who: 'meera', text: 'Papers sorted. Now take the bank manager to the police station and get the FIR registered.' },
  shoRefuse: { who: 'sho', text: 'Forged FDs? That is the bank\'s internal matter. Settle it with your borrower. No FIR.' },
  deshAsk: { who: 'desh', text: 'Inspector, the police will not even write it down. Should I rush to the High Court?' },
  meeraThink: { who: 'meera', text: 'Think first. Where does the law send him? Walk him to the right building.' },
  wrongHC: { who: 'judge', text: 'Why are you here? Go to the Magistrate. Under section 175(3) he can order the investigation and see that it is done properly.' },
  rightMag: { who: 'mag', text: 'Yes, this is the right court. Before I order anything, is your application supported by an affidavit?' },
  affNo: { who: 'kaagaz', text: 'No affidavit? Then no order! The BNSS demands one, Inspector.' },
  affYes: { who: 'mag', text: 'Good. Everything is in order.' },
  goStreet: { who: 'meera', text: 'The EOW has the case. But the street outside the court is boiling. Walk to the giant scale.' },
  balanceDone: { who: 'meera', text: 'Level and fair. Now Kaagaz has run to the High Court to get the FIR quashed. Follow him to the High Court.' },
  hcArgue: { who: 'judge', text: 'Before the accused addresses me himself, I will hear his counsel and the Public Prosecutor on the law.' },
  duelIntro: { who: 'meera', text: 'He will fire his arguments at you. Block each one with the exact law before it reaches you.' },
  kaagazWin: { who: 'kaagaz', text: 'Ha! Your Lordship heard that? The Inspector does not know the law!' },
  kaagazLose: { who: 'kaagaz', text: 'Hmm. That was the exact word. Fine.' },
  chaseGo: { who: 'meera', text: 'Go, go, go!' },
  chaseHit: { who: 'meera', text: 'Wrong lane! He is pulling away.' },
  chaseGood: { who: 'meera', text: 'Right lane. Closing in!' },
  end: { who: 'meera', text: 'Case diary updated. Well done, Inspector.' },
  tear: { who: 'kaagaz', text: 'Section 528? I tore that page of the bare Act to pieces. Read it now, Inspector!' },
  rebuild: { who: 'meera', text: 'Then rebuild it, piece by piece, in the exact words and the exact order of the bare Act. Some pieces are fakes he slipped in.' },
  readFull: { who: 'meera', text: 'Section 528. Saving of inherent powers of High Court. Nothing in this Sanhita shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this Sanhita, or to prevent abuse of the process of any Court or otherwise to secure the ends of justice.' },
};

// ---------- Activity 1: Three arches ----------
// to: fir | complaint | knowledge
export const CARDS = [
  { text: 'Mr Deshmukh tells the officer in charge at the police station that forged FDs were pledged.', to: 'fir',
    why: 'Information given at the police station: the FIR road.' },
  { text: 'Mr Deshmukh files a written complaint of the facts directly before the Magistrate.', to: 'complaint',
    why: 'A complaint made directly to the Magistrate.' },
  { text: 'The Magistrate reads a newspaper report about the forged FDs and acts on it himself.', to: 'knowledge',
    why: 'The news reached the Magistrate himself: cognizance on his own knowledge.' },
  { text: 'The SHO writes down what the bank told him and registers the case. Investigation begins.', to: 'fir',
    why: 'Registered at the police station, followed by investigation and a police report.' },
  { text: 'A depositor goes straight to the Magistrate\'s court and puts the facts in a complaint.', to: 'complaint',
    why: 'Straight to the Magistrate: the complaint road.' },
  { text: 'The Magistrate sees TV news of the fraud and takes cognizance suo motu.', to: 'knowledge',
    why: 'The teacher\'s own example: the Magistrate watches the news and acts suo motu.' },
];

// ---------- Activity 3: The balance ----------
// effect: 'society' tips toward society (accused's rights ignored), 'accused' tips toward accused, 'balance' keeps it level
export const BALANCE = [
  { situation: 'The crowd: "Why wait for a trial? We all know he did it. Punish him right now!" Kaagaz: "I have rights too!"',
    options: [
      { t: 'Jail him today. The crowd has already decided.', effect: 'society' },
      { t: 'Investigate, charge and try him by due process, and punish him only if he is found guilty.', effect: 'balance' },
      { t: 'Let him walk free. His rights come first and nothing else matters.', effect: 'accused' },
    ],
    why: 'Society wants quick punishment and the accused wants due process. The BNSS gives both: a trial by law, then punishment if guilty.' },
  { situation: 'Kaagaz\'s junior clerk, a co-accused with a small role, is the sole bread earner of his family. He seeks bail and offers sureties.',
    options: [
      { t: 'Refuse bail because the crowd is angry.', effect: 'society' },
      { t: 'Release him with no bond and no conditions at all.', effect: 'accused' },
      { t: 'The court weighs his condition and grants bail on a bond with conditions.', effect: 'balance' },
    ],
    why: 'The teacher\'s example: the court considers that he is the sole bread earner and grants bail on a bond. Conditions protect society.' },
  { situation: 'Kaagaz himself, the mastermind, seeks bail. Crores of depositors\' money are gone, he forged the securities, and he gives no valid reason.',
    options: [
      { t: 'Grant him bail at once. He has fundamental rights too.', effect: 'accused' },
      { t: 'The court weighs the gravity of the offence and finds no valid reason, so bail may be refused.', effect: 'balance' },
      { t: 'Refuse bail and also stop him from seeing a lawyer.', effect: 'society' },
    ],
    why: 'For a grievous, serious offence with no valid reason, the court may refuse bail. Refusing him a lawyer would trample his rights and tip the scale.' },
];

// ---------- Activity 3b: Word by word, s.528 exactly as in the bare Act ----------
export const WBW = {
  no: 's.528 BNSS', head: 'Saving of inherent powers of High Court.',
  chunks: ['Nothing', 'in this Sanhita', 'shall be deemed', 'to limit or affect', 'the inherent powers', 'of the High Court', 'to make such orders', 'as may be necessary', 'to give effect', 'to any order', 'under this Sanhita,', 'or to prevent', 'abuse of the process', 'of any Court', 'or otherwise', 'to secure', 'the ends of justice.'],
  decoys: [
    { t: 'Notwithstanding anything', why: 'A fake. Section 528 does not override anything. It opens with "Nothing", a saving clause.' },
    { t: 'in this Code', why: 'A fake. That is the old CrPC wording of s.482. The BNSS says "Sanhita".' },
    { t: 'of every Criminal Court', why: 'A fake. The power is saved for the High Court only.' },
    { t: 'conferred upon', why: 'A fake. Inherent power is not conferred by the section. It exists, and the section saves it.' },
    { t: 'or to ensure a speedy trial', why: 'A fake. That is not one of the three purposes in the section.' },
  ],
};

// ---------- Activity 4: The objection duel (High Court) ----------
export const DUEL = [
  { arg: 'The Magistrate below could quash this FIR with his own inherent power. Send it back to him!',
    options: [
      'Under s.528 BNSS the inherent power is saved only for the High Court. The Magistrate has none.',
      'Every criminal court has inherent power, just as under the CPC.',
      'Only the Sessions Court holds inherent power in criminal cases.',
      'The Magistrate gets inherent power once an FIR is registered.',
    ], a: 0,
    why: 'Only the High Court has inherent power under s.528 BNSS (s.482 CrPC).' },
  { arg: 'Parliament conferred this power in section 528. What Parliament gives, Parliament can take away!',
    options: [
      'It was conferred by the Constitution through s.528.',
      'Inherent power exists per se. Section 528 only declares and saves it. It confers nothing.',
      'It was conferred by the State Government for each High Court.',
      'It was conferred in 2023, so it applies only to new cases.',
    ], a: 1,
    why: 'Inherent power exists from before. It is not created or conferred by any authority. The section is declaratory.' },
  { arg: 'Section 528 begins "Notwithstanding anything in this Sanhita". So it overrides every express provision!',
    options: [
      'Yes, it overrides them, but only in bank fraud cases.',
      'It begins "Subject to the other provisions", so it gives way to them.',
      'It begins "Nothing in this Sanhita shall be deemed to limit or affect". A saving clause, not an overriding one.',
      'It has no opening words. It is a heading only.',
    ], a: 2,
    why: '"Nothing" saves the inherent power from the express provisions. "Notwithstanding" would make it overriding and create a conflict.' },
  { arg: 'Then the court must use its inherent power first, before it even looks at the express provisions!',
    options: [
      'Express provisions come first. Inherent power is used sparingly, only where they cannot secure justice.',
      'Yes, inherent power always comes first because it is older.',
      'The court picks whichever is faster.',
      'Inherent power is used routinely in every case.',
    ], a: 0,
    why: 'The court first applies sections 1 to 531. Only if justice cannot be done does it use inherent power, cautiously and with a judicial mind.' },
  { arg: 'Why should only the High Court hold it? Under the CPC every civil court has inherent power!',
    options: [
      'Because the High Court hears appeals from every court.',
      'Because civil cases matter less than criminal cases.',
      'Because the High Court sits in the capital of the State.',
      'A crime affects society at large and punishment touches life and liberty, so prudence keeps it with the superior court with more experience.',
    ], a: 3,
    why: 'A matter of prudence: life and liberty are at stake, and lower courts have less experience. A civil suit is a dispute between two parties.' },
  { arg: 'Section 528 has only two purposes: giving effect to orders and stopping abuse. "Ends of justice" is not in it!',
    options: [
      'There are two purposes only. The rest is commentary.',
      'Three: to give effect to any order under this Sanhita, to prevent abuse of the process of any Court, or otherwise to secure the ends of justice.',
      'One purpose only: to quash FIRs.',
      'Four: the three in the section plus speedy trial.',
    ], a: 1,
    why: 'The third purpose, "otherwise to secure the ends of justice", is the residuary purpose.' },
  { arg: 'My FIR is an abuse of process. The High Court quashes false FIRs every day. Quash mine!',
    options: [
      'The High Court cannot quash any FIR under s.528.',
      'Quashing needs an order of the Magistrate first.',
      'The court can quash a false FIR to prevent abuse of process, but this FIR rests on forged FDs and a real loss. There is no abuse to prevent.',
      'Only the police can quash an FIR.',
    ], a: 2,
    why: 'Preventing abuse of process is a real purpose of s.528, and false FIRs are quashed under it. A genuine FIR is not an abuse.' },
];

// ---------- Activity 5: Sea link chase (short lane answers) ----------
export const GATES = [
  { q: 'Inherent power of the High Court: s.528 BNSS. The old CrPC section?', lanes: ['s.482', 's.407', 's.156(3)'], a: 0 },
  { q: 'Which court decided Sakiri Vasu v. State of U.P. (2007)?', lanes: ['Bombay HC', 'Supreme Court', 'Allahabad HC'], a: 1 },
  { q: 'The Magistrate\'s power to order an investigation is now in the BNSS at…', lanes: ['s.528', 's.173(4)', 's.175(3)'], a: 2 },
  { q: 'Sakiri Vasu calls the Magistrate\'s power to make his order effective…', lanes: ['Incidental', 'Inherent'], a: 0, sub: ['and ancillary', 'like the HC'] },
  { q: 'Express provisions and inherent power are meant to be in…', lanes: ['Conflict', 'Harmony'], a: 1 },
  { q: 'An offence is an offence against…', lanes: ['The victim alone', 'Society at large', 'The police'], a: 1 },
  { q: 'Under the CPC, which courts have inherent power?', lanes: ['Only the HC', 'All civil courts', 'None'], a: 1 },
  { q: 'The express provisions of the BNSS come from…', lanes: ['Judicial wisdom', 'Legislative wisdom'], a: 1 },
];

// ---------- Case diary (end-of-episode revision page) ----------
export const DIARY = [
  ['Three ways to deal with an offence', 'FIR at the police station; complaint to the Magistrate; the Magistrate taking cognizance on his own knowledge (suo motu).'],
  ['Constitutional essence', 'An offence is against society at large. The BNSS balances the interest of society (punish soon) and of the accused (fundamental rights, due process). Bail is the example.'],
  ['Inherent power: meaning', 'Exists per se, from the day the court was created. Not created or conferred by any authority. s.528 BNSS (s.482 CrPC) only declares and saves it.'],
  ['Who has it', 'Only the High Court in criminal procedure. Reason: prudence. Life and liberty are at stake and lower courts have less experience. Under the CPC every civil court has it.'],
  ['When it is used', 'Express provisions (ss.1 to 531) first. Inherent power only where they cannot secure justice: cautiously, sparingly, with a judicial mind. Never as a routine matter.'],
  ['Three purposes (exact words)', '"to give effect to any order under this Sanhita, or to prevent abuse of the process of any Court or otherwise to secure the ends of justice". Example of the second: quashing a false FIR.'],
  ['"Nothing", not "Notwithstanding"', '"Nothing" makes it a saving clause. "Notwithstanding" would make it overriding and create conflict. The two complement each other: legislative and judicial wisdom in harmony.'],
  ['s.528 word for word', '"Nothing in this Sanhita shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this Sanhita, or to prevent abuse of the process of any Court or otherwise to secure the ends of justice." (s.482 CrPC has the same body, with "Code" for "Sanhita". Its heading in the official India Code copy reads "inherent power", singular.)'],
  ['Sakiri Vasu v. State of U.P. (SC, 2007)', 'A Judicial Magistrate has incidental and ancillary powers. Under s.156(3) CrPC, now s.175(3) BNSS, he can order and see to a proper investigation, so the victim need not go to the High Court.'],
  ['New words in s.175(3) BNSS', 'Application supported by an affidavit made under s.173(4); the Magistrate may inquire and considers the police officer\'s submission. (Beyond the class.)'],
];

// ---------- Class break and arguments before the High Court (added in round 3) ----------
export const PARTS = { boss: "Kaagaz's loopholes (boss fight)", amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', class: 'Class break: s.528 and s.175(3)', argue: 'Arguments before the High Court' };
export const CLASSES = {
  inherent: {
    title: 'Inherent power and the Magistrate\'s order',
    steps: [
      { board: { head: 'Inherent power: s.528 BNSS (old s.482 CrPC)', cols: [
          { title: 'CrPC s.482', lines: ['Heading: "Saving of inherent power of High Court." (India Code copy)', '"Nothing in this Code shall be deemed to limit or affect the inherent powers of the High Court..."', 'Three purposes: give effect to any order, prevent abuse of process, secure the ends of justice'] },
          { title: 'BNSS s.528', lines: ['Heading: "Saving of inherent powers of High Court."', '"Nothing in this Sanhita shall be deemed to limit or affect the inherent powers of the High Court..."', 'The same three purposes'] }] },
        lines: ['Hello, Inspector. I am Vidhi, your tutor. Before the High Court hears the lawyers, let us read section 528 beside the old section 482.', 'The body is the same. "Code" became "Sanhita". And the heading in the official copy of the old Code says power, in the singular. The BNSS says powers.'] },
      { book: '528', say: 'Open the book at section 528 and find the changed words.', ask: 'Open the book at s.528 BNSS and compare it with s.482 CrPC.' },
      { board: { head: 'Magistrate\'s order to investigate: s.175(3) BNSS (old s.156(3))', cols: [
          { title: 'CrPC s.156(3)', lines: ['Any Magistrate empowered under s.190 may order such an investigation'] },
          { title: 'BNSS s.175(3)', lines: ['Empowered under s.210', 'After considering the application supported by an affidavit made under s.173(4)', 'After such inquiry as he thinks necessary', 'And the submission of the police officer'] }] },
        lines: ['Section 175(3) is where Sakiri Vasu meets the BNSS. The Magistrate can still order an investigation, but now on an application supported by an affidavit made under section 173(4), after any inquiry he thinks necessary, and after hearing the police officer.', 'He has incidental and ancillary powers to see that the investigation is proper. That is not inherent power. Inherent power belongs only to the High Court.'] },
      { book: '175', say: 'Open the book at section 175(3). The highlighted words are all new.', ask: 'Open the book at s.175(3) BNSS and compare it with s.156(3) CrPC.' },
    ],
    check: [
      { q: 'Which court holds inherent power under s.528?', options: ['Only the High Court', 'Every criminal court', 'The Court of Session and the High Court'], a: 0, why: 's.528 saves "the inherent powers of the High Court". In civil cases, by contrast, every court has inherent power under the CPC.' },
      { q: 'What must support an application under s.175(3) BNSS?', options: ['An affidavit made under s.173(4)', 'A copy of the charge-sheet', 'Nothing more than the application'], a: 0, why: 's.175(3): "after considering the application supported by an affidavit made under sub-section (4) of section 173".' },
    ],
  },
};
export const ARGUE = {
  hc: [
    { who: 'def', tag: 'old', right: false, say: 'My Lord, this petition is under section 482 of the Code of Criminal Procedure, which gives this Court power to quash.',
      verdictWhy: 'The FIR is of 2025. Since 1 July 2024 the BNSS governs it.',
      options: ['The inherent power is now saved by s.528 BNSS: the same words, with "Sanhita" for "Code"', 'Section 482 CrPC still governs every FIR', 'There is no inherent power under the BNSS'], a: 0,
      why: 'For proceedings under the BNSS, the petition lies under s.528. The power is the same and the section only saves it.' },
    { who: 'pp', tag: 'meaning', right: false, say: 'The Magistrate who ordered the investigation under section 175(3) can also use inherent power. He can deal with this himself.',
      verdictWhy: 'Even the prosecution can blur incidental power and inherent power.',
      options: ['Only the High Court has inherent power. The Magistrate has incidental and ancillary powers to see the investigation is proper (Sakiri Vasu)', 'Every Magistrate has inherent power', 'The Magistrate may quash FIRs under s.175(3)'], a: 0,
      why: 's.528 is for the High Court. Sakiri Vasu speaks of the Magistrate\'s incidental and ancillary powers under s.156(3), now s.175(3).' },
    { who: 'def', tag: 'correct', right: true, say: 'This Court\'s inherent power may be used to prevent abuse of the process of any Court.',
      options: ['Section 528: "to prevent abuse of the process of any Court"', 'Section 175(3): affidavit', 'Section 210: cognizance'], a: 0,
      why: 'That is one of the three purposes in s.528. Whether there is abuse here is a separate question.' },
    { who: 'pp', tag: 'old', right: false, say: 'Under section 156(3) the Magistrate could order investigation on a plain application. No affidavit is needed now either.',
      options: ['Section 175(3) BNSS: the application must be supported by an affidavit made under s.173(4)', 'An affidavit is needed only in the High Court', 'No affidavit is ever needed'], a: 0,
      why: 'The BNSS writes the affidavit into the section: "the application supported by an affidavit made under sub-section (4) of section 173".' },
  ],
};
