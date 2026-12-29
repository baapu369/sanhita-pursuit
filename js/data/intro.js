// A short guide to each level's sections, read at the start of the level, so the player knows what is coming.
// Each line names the BNSS section and the old CrPC section beside it.
// (c) 2026 Aristotle. All rights reserved.
export const INTRO = {
  ep1: { lead: 'Before we start, here are the sections this case turns on. Each BNSS section comes with its old CrPC number.', items: [
    ['173', '154', 'Section 173, old CrPC 154: recording the FIR, and writing to the Superintendent of Police when the station refuses.'],
    ['175(3)', '156(3)', 'Section 175(3), old CrPC 156(3): the Magistrate can order the police to investigate, now on an application backed by an affidavit.'],
    ['210', '190', 'Section 210, old CrPC 190: the three ways a Magistrate takes cognizance of an offence.'],
    ['528', '482', 'Section 528, old CrPC 482: the inherent powers of the High Court.'],
  ] },
  ep2: { lead: 'This case is about which court can try Kaagaz, and how much it can punish. Here are the sections, with their old CrPC numbers.', items: [
    ['6', '6', 'Section 6, old CrPC 6: the classes of criminal courts.'],
    ['21', '26', 'Section 21, old CrPC 26: which courts can try which offences.'],
    ['22', '28', 'Section 22, old CrPC 28: the sentences High Courts and Sessions Judges may pass.'],
    ['23', '29', 'Section 23, old CrPC 29: the sentences Magistrates may pass.'],
    ['24', '30', 'Section 24, old CrPC 30: imprisonment in default of fine.'],
    ['58', '57', 'Section 58, old CrPC 57: no one arrested without a warrant is kept more than twenty-four hours without a Magistrate.'],
    ['187', '167', 'Section 187, old CrPC 167: the Magistrate decides on custody when the investigation is not done in twenty-four hours.'],
  ] },
  ep3: { lead: 'This case moves Kaagaz up the ladder of courts. Here are the sections, with their old CrPC numbers.', items: [
    ['222(2)', '199(2)', 'Section 222(2), old CrPC 199(2): the Court of Session takes cognizance on the Public Prosecutor\'s complaint, without committal.'],
    ['230 and 231', '207 and 208', 'Sections 230 and 231, old CrPC 207 and 208: the accused gets copies of the documents.'],
    ['232', '209', 'Section 232, old CrPC 209: committal to the Court of Session, now within ninety days.'],
    ['362', '323', 'Section 362, old CrPC 323: committal at any stage before the judgment is signed.'],
    ['364', '325', 'Section 364, old CrPC 325: the Magistrate sends the case to the Chief Judicial Magistrate when he cannot punish enough.'],
    ['447', '407', 'Section 447, old CrPC 407: the High Court\'s power to transfer a case, even to itself.'],
  ] },
  ep4: { lead: 'This case is about cognizance: when a court first takes up an offence. Here are the sections, with their old CrPC numbers.', items: [
    ['210', '190', 'Section 210, old CrPC 190: cognizance by Magistrates, on a complaint, a police report, or information or his own knowledge.'],
    ['211', '191', 'Section 211, old CrPC 191: the accused may ask for another Magistrate when cognizance is on the Magistrate\'s own knowledge.'],
    ['212', '192', 'Section 212, old CrPC 192: making over a case to another Magistrate.'],
    ['213', '193', 'Section 213, old CrPC 193: the Court of Session takes cognizance only on committal, unless the law expressly says otherwise.'],
    ['506 and 507', '460 and 461', 'Sections 506 and 507, old CrPC 460 and 461: mistakes that do not spoil the proceedings, and mistakes that do.'],
  ] },
  ep5: { lead: 'This case is about investigation and the search of Kaagaz\'s printing press. Here are the sections, with their old CrPC numbers.', items: [
    ['2(1)(l)', '2(h)', 'Section 2(1)(l), old CrPC 2(h): what investigation means.'],
    ['103', '100', 'Section 103, old CrPC 100: searching a closed place, with two independent witnesses.'],
    ['105', 'new', 'Section 105, which is new: audio-video recording of every search and seizure.'],
    ['185', '165', 'Section 185, old CrPC 165: a search by a police officer, with the grounds written down first.'],
    ['193(9)', '173(8)', 'Section 193(9), old CrPC 173(8): further investigation, now with the court\'s permission once the trial starts.'],
  ] },
  ep6: { lead: 'This case is about the FIR. Here are the sections, with their old CrPC numbers.', items: [
    ['173', '154', 'Section 173, old CrPC 154: recording the FIR, now with the zero FIR, the e-FIR and a preliminary enquiry.'],
    ['175', '156', 'Section 175, old CrPC 156: the police power to investigate, and the Magistrate\'s order to investigate.'],
    ['181', '162', 'Section 181, old CrPC 162: statements to the police, and their limited use.'],
    ['183', '164', 'Section 183, old CrPC 164: confessions and statements recorded by a Magistrate.'],
  ] },
  ep7: { lead: 'This is Kaagaz\'s trial. It brings back sections from earlier levels, with their old CrPC numbers.', items: [
    ['58 and 187', '57 and 167', 'Sections 58 and 187, old CrPC 57 and 167: twenty-four hours to a Magistrate, then custody only on his order.'],
    ['173', '154', 'Section 173, old CrPC 154: the FIR.'],
    ['181', '162', 'Section 181, old CrPC 162: statements to the police.'],
    ['103, 105 and 185', '100, new and 165', 'Sections 103, 105 and 185, old CrPC 100 and 165: the search, its witnesses and its recording.'],
    ['528', '482', 'Section 528, old CrPC 482: the inherent powers of the High Court.'],
  ] },
};
export const INTRO_END = 'That is the map. Now let us catch Kaagaz.';
