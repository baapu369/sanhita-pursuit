// Case files: fresh facts with no lesson in front of them. The player decides the steps and the deadlines.
// Add a case file by adding an entry: facts (shown first), then steps. Each step: q, options (first is right;
// they are shuffled on screen), why (with BNSS and old CrPC numbers), keys (BNSS sections it tests), and an
// optional clock line for the timeline. `from` is the first level whose sections the file needs.
// (c) 2026 Aristotle. All rights reserved.
export const CASEFILES = [
  {
    id: 'friday', from: 'ep2', title: 'Friday night at Worli',
    facts: 'Friday, 11:30 PM. Munna\'s cousin Pakya is caught at Worli selling forged stamp papers. The beat officer arrests him without a warrant for cheating under section 318(4) of the BNS (old IPC 420), punishable with up to seven years. The investigation will take weeks.',
    steps: [
      { clock: 'Friday 11:30 PM · arrest', q: 'By when must Pakya be produced before a Magistrate?',
        options: ['Within 24 hours of the arrest, not counting the journey: by about 11:30 PM on Saturday', 'On Monday morning, when the court opens after the weekend', 'Within 48 hours, because the arrest was at night'],
        why: 'Section 58 BNSS (old CrPC 57), and Article 22(2) of the Constitution: no detention beyond twenty-four hours without a Magistrate\'s order, leaving out only the journey to the Magistrate. A weekend does not stop the clock.', keys: ['58'] },
      { clock: 'Saturday · before the Magistrate', q: 'The investigation cannot finish in 24 hours. What must the officer send to the Magistrate with Pakya?',
        options: ['A copy of the entries in the case diary', 'Only the FIR', 'Nothing. The Magistrate asks the accused himself'],
        why: 'Section 187(1) BNSS (old CrPC 167(1)): the officer forthwith sends the nearest Judicial Magistrate a copy of the entries in the diary, and forwards the accused to him.', keys: ['187'] },
      { clock: 'Saturday · remand', q: 'The police want Pakya in their custody. What is the most the Magistrate can give?',
        options: ['Police custody of up to 15 days in all, in one go or in parts, within the first 40 days', 'Police custody of 30 days at a stretch', 'Police custody for as long as the investigation lasts'],
        why: 'Section 187(2) BNSS (old CrPC 167(2)): police custody of not more than fifteen days in the whole, in one go or in parts, during the first forty days of detention for an offence like this one, or the first sixty days for an offence punishable with death, life or ten years or more.', keys: ['187'] },
      { clock: 'Day 60 · no charge-sheet yet', q: 'Sixty days pass and no police report is filed. What follows?',
        options: ['Pakya must be released on bail if he is willing and able to furnish bail: this offence carries up to seven years, so the limit is 60 days', 'Nothing until 90 days, the limit for every offence', 'The Magistrate must discharge him'],
        why: 'Section 187(3) BNSS (old CrPC 167(2)): the limit is ninety days for an offence punishable with death, life or ten years or more, and sixty days for any other offence. When it runs out, the accused who is willing and able to furnish bail shall be released on bail. This is default bail.', keys: ['187'] },
      { clock: 'Looking back', q: 'Was an arrest needed at all? What could the officer have done instead?',
        options: ['Issued a notice to appear under section 35(3) BNSS (old CrPC 41A), since the offence carries up to seven years and arrest was not required', 'Nothing. Every cognizable offence needs an arrest', 'Asked the Magistrate for a warrant first'],
        why: 'Section 35(1)(b) BNSS (old CrPC 41(1)(b)) limits arrest without warrant for offences punishable up to seven years. Where arrest is not required, section 35(3) says the police officer shall issue a notice directing the person to appear before him.', keys: ['35'] },
    ],
  },
  {
    id: 'press', from: 'ep5', title: 'The press behind the stamp shop',
    facts: 'Tuesday, 4 PM. A tip-off says forged seals are being made right now in the back room of Shree Printers. A warrant would take a day, and the seals would be gone. You are the officer in charge of the station.',
    steps: [
      { clock: 'Tuesday 4:00 PM · tip-off', q: 'You decide to search without a warrant. What must you do before you go?',
        options: ['Record in the case diary the grounds of your belief and the thing you are searching for', 'Inform the bank manager', 'Nothing. Urgency excuses the paperwork'],
        why: 'Section 185(1) BNSS (old CrPC 165(1)): the officer may search without a warrant when the thing cannot otherwise be got without undue delay, after recording in writing the grounds of his belief, and specifying as far as possible the thing for which search is to be made.', keys: ['185'] },
      { clock: 'Tuesday 4:40 PM · at the door', q: 'Who must witness the search of the closed back room?',
        options: ['Two or more independent and respectable inhabitants of the locality', 'Your own constables', 'The shop owner\'s relatives'],
        why: 'Section 103(4) BNSS (old CrPC 100(4)): before searching, the officer calls upon two or more independent and respectable inhabitants of the locality in which the place to be searched is situate, or of any other locality if no such inhabitant is available.', keys: ['103'] },
      { clock: 'Tuesday 4:45 PM · inside', q: 'What does the BNSS now require while you search and seize?',
        options: ['Record the search and seizure by audio-video electronic means, preferably a cell phone, and send the recording to the Magistrate without delay', 'Take still photographs only if the owner agrees', 'Nothing more than the old Code asked'],
        why: 'Section 105 BNSS is new, with no CrPC twin: the search and seizure, including the preparation of the list of seized things and its signing by the witnesses, is recorded through audio-video electronic means, and the recording is forwarded to the Magistrate without delay.', keys: ['105'] },
      { clock: 'Tuesday 5:30 PM · leaving', q: 'The occupant of the shop asks to watch. Can you refuse?',
        options: ['No. The occupant, or someone on his behalf, shall in every instance be permitted to attend the search', 'Yes, if he is a suspect', 'Yes, if the witnesses are present'],
        why: 'Section 103(6) BNSS (old CrPC 100(6)): the occupant of the place searched, or some person in his behalf, shall in every instance be permitted to attend during the search.', keys: ['103'] },
    ],
  },
  {
    id: 'refused', from: 'ep6', title: 'The station that said no',
    facts: 'Sunday, 9 PM. A depositor of the bank, Mrs. Kulkarni, comes to a police station in Thane. Her money was taken by a forged withdrawal at a branch in Bandra, in another station\'s area. The duty officer tells her to go to Bandra.',
    steps: [
      { clock: 'Sunday 9:00 PM · Thane station', q: 'Can the Thane station refuse because the offence happened in Bandra?',
        options: ['No. Information about a cognizable offence must be recorded irrespective of the area where it was committed: a zero FIR', 'Yes. Only the Bandra station has jurisdiction', 'Yes, unless she brings a lawyer'],
        why: 'Section 173(1) BNSS (old CrPC 154(1)) now opens with: every information relating to the commission of a cognizable offence, irrespective of the area where the offence is committed. The station records it and sends it on.', keys: ['173'] },
      { clock: 'Sunday 9:20 PM · the copy', q: 'Does she get a copy of the FIR, and what does it cost?',
        options: ['Yes, forthwith and free of cost', 'Only after the investigation, for a fee', 'Only if a Magistrate orders it'],
        why: 'Section 173(2) BNSS (old CrPC 154(2)): a copy of the information as recorded is given forthwith, free of cost, to the informant or the victim.', keys: ['173'] },
      { clock: 'Monday · still no FIR', q: 'The officer still refuses to record it. What is her first remedy?',
        options: ['Send the substance of the information in writing and by post to the Superintendent of Police', 'Go straight to the High Court under section 528', 'Wait thirty days and try again'],
        why: 'Section 173(4) BNSS (old CrPC 154(3)): a person aggrieved by the refusal may send the substance of the information, in writing and by post, to the Superintendent of Police. If that fails, she may apply to the Magistrate.', keys: ['173'] },
      { clock: 'Next week · the Magistrate', q: 'The Superintendent of Police does nothing. What must her application to the Magistrate have?',
        options: ['It must be supported by an affidavit, after the step before the Superintendent of Police', 'Nothing special: a plain letter will do', 'A certificate from the bank'],
        why: 'Section 175(3) BNSS (old CrPC 156(3)): the Magistrate orders an investigation after considering the application supported by an affidavit made under section 173(4), after such inquiry as he thinks necessary, and after considering the police officer\'s submission.', keys: ['175'] },
    ],
  },
];
