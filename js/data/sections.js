// The sections book: BNSS and CrPC side by side, word for word. Words that changed are marked with [[ ]].
// Texts checked against the bare Acts. Each episode adds its own pairs.
// © 2026 Aristotle. All rights reserved (the statutory text itself is public law).
export const PAIRS = [
  { ep: 'ep1', key: '528', title: 'Inherent power of the High Court',
    bnss: { no: 's.528', head: 'Saving of inherent powers of High Court.',
      text: 'Nothing in this [[Sanhita]] shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this [[Sanhita]], or to prevent abuse of the process of any Court or otherwise to secure the ends of justice.' },
    crpc: { no: 's.482', head: 'Saving of inherent powers of High Court.',
      text: 'Nothing in this [[Code]] shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this [[Code]], or to prevent abuse of the process of any Court or otherwise to secure the ends of justice.' },
    note: 'Same words. Only "Code" became "Sanhita".' },
  { ep: 'ep1', key: '175', title: "Magistrate's order to investigate",
    bnss: { no: 's.175(3)', head: "Police officer's power to investigate cognizable case.",
      text: 'Any Magistrate empowered under section [[210]] may, [[after considering the application supported by an affidavit made under sub-section (4) of section 173, and after making such inquiry as he thinks necessary and submission made in this regard by the police officer,]] order such an investigation as above-mentioned.' },
    crpc: { no: 's.156(3)', head: "Police officer's power to investigate cognizable case.",
      text: 'Any Magistrate empowered under section [[190]] may order such an investigation as above-mentioned.' },
    note: 'New in the BNSS: an application supported by an affidavit under s.173(4), an inquiry if the Magistrate thinks it necessary, and the police officer\'s submission. Sakiri Vasu read the old s.156(3).' },
  { ep: 'ep1', key: '173', title: 'When the police refuse to record the FIR',
    bnss: { no: 's.173(4)', head: 'Information in cognizable cases.',
      text: 'Any person aggrieved by a refusal on the part of an officer in charge of a police station to record the information referred to in sub-section (1), may send the substance of such information, in writing and by post, to the Superintendent of Police concerned who, if satisfied that such information discloses the commission of a cognizable offence, shall either investigate the case himself or direct an investigation to be made by any police officer subordinate to him, in the manner provided by this [[Sanhita]], and such officer shall have all the powers of an officer in charge of the police station in relation to that offence [[failing which such aggrieved person may make an application to the Magistrate.]]' },
    crpc: { no: 's.154(3)', head: 'Information in cognizable cases.',
      text: 'Any person aggrieved by a refusal on the part of an officer in charge of a police station to record the information referred to in sub-section (1) may send the substance of such information, in writing and by post, to the Superintendent of Police concerned who, if satisfied that such information discloses the commission of a cognizable offence, shall either investigate the case himself or direct an investigation to be made by any police officer subordinate to him, in the manner provided by this [[Code]], and such officer shall have all the powers of an officer in charge of the police station in relation to that offence.' },
    note: 'New in the BNSS: "failing which such aggrieved person may make an application to the Magistrate". This links s.173(4) to s.175(3).' },
  { ep: 'ep1', key: '210', title: 'The three ways a Magistrate takes cognizance',
    bnss: { no: 's.210(1)', head: 'Cognizance of offences by Magistrates.',
      text: 'Subject to the provisions of this Chapter, any Magistrate of the first class, and any Magistrate of the second class specially empowered in this behalf under sub-section (2), may take cognizance of any offence— (a) upon receiving a complaint of facts, [[including any complaint filed by a person authorised under any special law,]] which [[constitutes]] such offence; (b) upon a police report [[(submitted in any mode including electronic mode)]] of such facts; (c) upon information received from any person other than a police officer, or upon his own knowledge, that such offence has been committed.' },
    crpc: { no: 's.190(1)', head: 'Cognizance of offences by Magistrates.',
      text: 'Subject to the provisions of this Chapter, any Magistrate of the first class, and any Magistrate of the second class specially empowered in this behalf under sub-section (2), may take cognizance of any offence— (a) upon receiving a complaint of facts which [[constitute]] such offence; (b) upon a police report of such facts; (c) upon information received from any person other than a police officer, or upon his own knowledge, that such offence has been committed.' },
    note: 'The three roads of the first class: (a) complaint, (b) police report after an FIR, (c) the Magistrate\'s own knowledge. Cognizance is taught in a later class.' },
];

// The offences in the story (from the First Schedule of the BNSS)
export const OFFENCES = [
  ['BNS 318(4)', 'IPC 420', 'Cheating and dishonestly inducing delivery of property', '7 years and fine', 'Cognizable, non-bailable, Magistrate of the first class'],
  ['BNS 336(3)', 'IPC 468', 'Forgery for the purpose of cheating', '7 years and fine', 'Cognizable, non-bailable, Magistrate of the first class'],
  ['BNS 338', 'IPC 467', 'Forgery of valuable security, will, etc.', 'Life, or 10 years, and fine', 'Non-cognizable (cognizable for a Central Government promissory note), non-bailable, Magistrate of the first class'],
];
