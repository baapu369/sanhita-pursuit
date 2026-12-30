// Drafting rounds: fill in a real document. Each blank {{id}} is a choice; the right words come from the bare text,
// shown after scoring. Add a draft by adding an entry here. keys: the BNSS sections it tests.
// (c) 2026 Aristotle. All rights reserved.
export const DRAFTS = [
  {
    id: 'notice35', from: 'ep2', title: 'Notice to appear: s.35(3) BNSS (old CrPC 41A)', keys: ['35'],
    brief: 'Pakya is accused of cheating under section 318(4) BNS (old IPC 420), up to seven years. You have decided his arrest is not required. Draft the notice.',
    doc: `<b>POLICE STATION, WORLI</b><br>NOTICE UNDER SECTION {{sec}} OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 (old section 41A CrPC)<br><br>
To: Shri Pakya, Dadar.<br><br>
Whereas a {{c1}} has been made, or {{c2}} has been received, or a {{c3}} exists that you have committed a {{c4}} offence, namely cheating under section 318(4) of the Bharatiya Nyaya Sanhita;<br><br>
And whereas your arrest is not required under sub-section (1) of the said section;<br><br>
You are hereby directed to {{c5}} the undersigned at the Worli Police Station on Monday at 11 AM.<br><br>
Take notice that it shall be your {{c6}} to comply with the terms of this notice. Where you comply and continue to comply with it, you shall not be arrested in respect of the offence referred to in this notice unless, {{c7}}, the police officer is of the opinion that you ought to be arrested.`,
    blanks: {
      sec: ['35(3)', '41A', '173(3)', '58'],
      c1: ['reasonable complaint', 'written complaint', 'sworn complaint'],
      c2: ['credible information', 'secret information', 'written information'],
      c3: ['reasonable suspicion', 'strong suspicion', 'mere suspicion'],
      c4: ['cognizable', 'non-cognizable', 'bailable'],
      c5: ['appear before', 'report by telephone to', 'send a lawyer to'],
      c6: ['duty', 'choice', 'right'],
      c7: ['for reasons to be recorded', 'with the Magistrate\'s leave', 'at any time'],
    },
    bare: 'Section 35(3): The police officer shall, in all cases where the arrest of a person is not required under sub-section (1), issue a notice directing the person against whom a reasonable complaint has been made, or credible information has been received, or a reasonable suspicion exists that he has committed a cognizable offence, to appear before him or at such other place as may be specified in the notice. (4) Where such a notice is issued to any person, it shall be the duty of that person to comply with the terms of the notice. (5) Where such person complies and continues to comply with the notice, he shall not be arrested in respect of the offence referred to in the notice unless, for reasons to be recorded, the police officer is of the opinion that he ought to be arrested.',
  },
  {
    id: 'remand', from: 'ep2', title: 'Remand application: s.187 BNSS (old CrPC 167)', keys: ['187', '58'],
    brief: 'Pakya was arrested without a warrant on Friday at 11:30 PM for cheating under section 318(4) BNS, up to seven years. The investigation cannot finish. Draft the application to the Magistrate.',
    doc: `<b>IN THE COURT OF THE JUDICIAL MAGISTRATE FIRST CLASS, MUMBAI</b><br>APPLICATION UNDER SECTION {{sec}} OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 (old section 167 CrPC)<br><br>
1. The accused was arrested without a warrant on Friday at 11:30 PM and is produced before this Court {{t1}}, within the period fixed by section {{s58}}.<br><br>
2. The investigation cannot be completed within that period, and there are grounds for believing that the accusation or information is {{c1}}.<br><br>
3. A copy of the {{c2}} relating to the case is transmitted with this application, and the accused is produced {{c3}}.<br><br>
4. The applicant prays that the accused be remanded to police custody for {{c4}}, out of the fifteen days the law allows within the first forty days of detention.`,
    blanks: {
      sec: ['187', '167', '183', '35'],
      t1: ['on Saturday before 11:30 PM', 'on Monday at 11 AM', 'on Sunday evening'],
      s58: ['58', '57', '187'],
      c1: ['well-founded', 'proved', 'admitted by the accused'],
      c2: ['entries in the diary', 'FIR only', 'statements of the witnesses'],
      c3: ['in person', 'through his lawyer only', 'by a letter'],
      c4: ['seven days', 'twenty days', 'thirty days'],
    },
    bare: 'Section 58: no police officer shall detain in custody a person arrested without warrant for a longer period than under all the circumstances of the case is reasonable, and such period shall not, in the absence of a special order of a Magistrate under section 187, exceed twenty-four hours exclusive of the time necessary for the journey from the place of arrest to the Magistrate\'s Court, whether having jurisdiction or not. Section 187, in short: (1) when the investigation cannot be completed within that period and there are grounds for believing that the accusation or information is well-founded, the officer sends a copy of the entries in the diary relating to the case and forwards the accused to the nearest Judicial Magistrate. (2): police custody of not more than fifteen days in the whole, or in parts, during the first forty or sixty days. (4): no police custody unless the accused is produced in person.',
  },
];
