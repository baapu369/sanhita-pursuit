// The sections tracker: every chapter of the BNSS (ss.1 to 531, from the Arrangement of Sections on India Code),
// and the sections each episode teaches. As new classes are added, add their episode and sections here.
// © 2026 Aristotle. All rights reserved.
export const CHAPTERS = [
  ['I', 'Preliminary', 1, 5], ['II', 'Constitution of Criminal Courts and Offices', 6, 20], ['III', 'Power of Courts', 21, 29],
  ['IV', 'Powers of Superior Officers of Police and Aid to the Magistrates and the Police', 30, 34], ['V', 'Arrest of Persons', 35, 62],
  ['VI', 'Processes to Compel Appearance', 63, 93], ['VII', 'Processes to Compel the Production of Things', 94, 110],
  ['VIII', 'Reciprocal Arrangements for Assistance in Certain Matters and Procedure for Attachment and Forfeiture of Property', 111, 124],
  ['IX', 'Security for Keeping the Peace and for Good Behaviour', 125, 143], ['X', 'Order for Maintenance of Wives, Children and Parents', 144, 147],
  ['XI', 'Maintenance of Public Order and Tranquillity', 148, 167], ['XII', 'Preventive Action of the Police', 168, 172],
  ['XIII', 'Information to the Police and their Powers to Investigate', 173, 196], ['XIV', 'Jurisdiction of the Criminal Courts in Inquiries and Trials', 197, 209],
  ['XV', 'Conditions Requisite for Initiation of Proceedings', 210, 222], ['XVI', 'Complaints to Magistrates', 223, 226],
  ['XVII', 'Commencement of Proceedings before Magistrates', 227, 233], ['XVIII', 'The Charge', 234, 247], ['XIX', 'Trial before a Court of Session', 248, 260],
  ['XX', 'Trial of Warrant-Cases by Magistrates', 261, 273], ['XXI', 'Trial of Summons-Cases by Magistrates', 274, 282], ['XXII', 'Summary Trials', 283, 288],
  ['XXIII', 'Plea Bargaining', 289, 300], ['XXIV', 'Attendance of Persons Confined or Detained in Prisons', 301, 306], ['XXV', 'Evidence in Inquiries and Trials', 307, 336],
  ['XXVI', 'General Provisions as to Inquiries and Trials', 337, 366], ['XXVII', 'Provisions as to Accused Persons of Unsound Mind', 367, 378],
  ['XXVIII', 'Provisions as to Offences Affecting the Administration of Justice', 379, 391], ['XXIX', 'The Judgment', 392, 406],
  ['XXX', 'Submission of Death Sentences for Confirmation', 407, 412], ['XXXI', 'Appeals', 413, 435], ['XXXII', 'Reference and Revision', 436, 445],
  ['XXXIII', 'Transfer of Criminal Cases', 446, 452], ['XXXIV', 'Execution, Suspension, Remission and Commutation of Sentences', 453, 477],
  ['XXXV', 'Provisions as to Bail and Bonds', 478, 496], ['XXXVI', 'Disposal of Property', 497, 505], ['XXXVII', 'Irregular Proceedings', 506, 512],
  ['XXXVIII', 'Limitation for Taking Cognizance of Certain Offences', 513, 519], ['XXXIX', 'Miscellaneous', 520, 531],
];
export const TOTAL = 531;

// BNSS section -> old CrPC section, for the sections the game teaches
export const CRPC = { 2: '2', 6: '6', 21: '26', 22: '28', 23: '29', 24: '30', 125: '106', 173: '154', 175: '156', 181: '162', 183: '164', 193: '173', 194: '174',
  210: '190', 211: '191', 212: '192', 213: '193', 222: '199', 223: '200', 225: '202', 226: '203', 227: '204', 230: '207', 231: '208', 232: '209',
  351: '313', 358: '319', 362: '323', 364: '325', 447: '407', 506: '460', 507: '461', 528: '482', 58: '57', 187: '167', 103: '100', 185: '165' };

// Sections taught in each episode (BNSS numbers). Sub-sections are taught where the episode says so.
export const COVER = {
  ep1: [173, 175, 210, 528],
  ep2: [6, 21, 22, 23, 24, 58, 187],
  ep3: [125, 222, 230, 231, 232, 362, 364, 447],
  ep4: [210, 211, 212, 213, 222, 358, 506, 507],
  ep5: [2, 103, 105, 185, 193, 194, 223, 225, 226, 227, 230, 351],
  ep6: [2, 173, 175, 181, 183],
  ep7: [58, 103, 105, 173, 181, 185, 187, 528],
};
// Other Acts the game touches (shown separately in the tracker)
export const OTHER = [
  ['BSA 2023 s.26(a) (Evidence Act s.32(1))', 'Dying declaration', 'ep7'], ['BSA 2023 s.23 proviso (Evidence Act s.27)', 'Discovery of a fact from an accused in police custody', 'ep7'],
  ['BSA 2023 ss.15 to 19 (Evidence Act ss.17 to 21)', 'Admissions', 'ep7'], ['BSA 2023 s.148 (Evidence Act s.145)', 'Contradicting a witness with a previous statement in writing', 'ep7'],
  ['BSA 2023 s.160 (Evidence Act s.157)', 'Corroborating a witness with a former statement', 'ep7'], ['BNS ss.318(4), 336(3), 338 (IPC 420, 468, 467)', "Kaagaz's offences", 'ep1'],
];
