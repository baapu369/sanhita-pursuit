// Moving diagrams for each class-break step, keyed "level:class:step". The step's spoken lines are unchanged;
// the board shows only the heading, and the diagram carries the picture. Built from the boards in each script.
// © 2026 Aristotle. All rights reserved.
export const DIAGRAMS = {
  'ep1:inherent:0': { type: 'compare', head: 'Inherent power: s.528 BNSS (old s.482 CrPC)', cols: ['CrPC s.482', 'BNSS s.528'], rows: [
    ['"Nothing in this Code shall be deemed to limit or affect..."', '"Nothing in this Sanhita shall be deemed to limit or affect..."'],
    ['Give effect to any order', 'Give effect to any order'], ['Prevent abuse of the process of any Court', 'Prevent abuse of the process of any Court'], ['Otherwise secure the ends of justice', 'Otherwise secure the ends of justice']] },
  'ep1:inherent:2': { type: 'flow', head: 'From refusal to a Magistrate\'s order: s.173(4) to s.175(3)', nodes: ['Police refuse the FIR', 'Write to the SP (s.173(4))', 'SP fails: apply to the Magistrate', 'Affidavit + inquiry + police submission', 'Order to investigate (s.175(3))'], at: 4 },
  'ep2:ladder:0': { type: 'lift', head: 'Section 6: the ladder of Criminal Courts', floors: [
    { name: 'Executive Magistrates', note: 'Keep the peace; they do not try ordinary offences' }, { name: 'Judicial Magistrate, second class', note: 'The bottom rung of trial courts' },
    { name: 'Judicial Magistrate, first class', note: 'No more "Metropolitan Magistrates" beside them in the BNSS' }, { name: 'Court of Session', note: 'Tries the gravest cases, on committal' },
    { name: 'High Court', note: 'Above them all; not created by s.6' }], at: 3 },
  'ep2:ladder:1': { type: 'lift', head: 'Competence to punish: s.22 and s.23 BNSS', floors: [
    { name: 'Second class Magistrate', note: '1 year · fine up to ₹10,000 (was ₹5,000) · or community service' }, { name: 'First class Magistrate', note: '3 years · fine up to ₹50,000 (was ₹10,000) · or community service' },
    { name: 'Chief Judicial Magistrate', note: 'Anything except death, life, or more than 7 years' }, { name: 'Court of Session', note: 'Any sentence authorised by law; death needs the High Court\'s confirmation' }], at: 1 },
  'ep2:ladder:3': { type: 'flow', head: 'Section 24 (old 30): imprisonment in default of fine', nodes: ['Sentence: 3 years + fine', 'Fine not paid', 'Default term: up to 1/4 of what the Magistrate can give', 'So up to 9 months more'], at: 3 },
  'ep3:commit:0': { type: 'roads', head: 'Who can try an offence: s.21 and the exceptions', into: 'Court of Session', roads: ['Committal by a Magistrate (s.232)', 'High Court transfers to itself (s.447)', 'Direct cognizance where the law says so (s.222(2))'], at: 0 },
  'ep3:commit:1': { type: 'flow', head: 'Committal: s.232 BNSS (old s.209 CrPC)', nodes: ['Cognizance by the Magistrate', 'Documents to the accused (s.230 / 231)', 'Commit to the Court of Session', 'Record, articles and applications travel too'], at: 2, timer: 'New: finish within 90 days of cognizance (up to 180 for written reasons)' },
  'ep3:commit:3': { type: 'roads', head: 'When the Magistrate cannot finish the case himself', into: 'A higher court', roads: ['s.362: case ought to be tried by Sessions: he SHALL commit, any stage before judgment', 's.364: guilty but needs a heavier sentence: he MAY submit to the CJM'], at: -1 },
  'ep4:cognizance:0': { type: 'roads', head: 'Section 210 BNSS: three roads to cognizance', into: 'Judicial Magistrate takes cognizance', roads: ['(a) Complaint, incl. by a person authorised under a special law', '(b) Police report, in any mode including electronic', '(c) Information, or his own knowledge'], at: -1 },
  'ep4:cognizance:1': { type: 'flow', head: 'Section 211: when cognizance is under s.210(1)(c)', nodes: ['Magistrate takes cognizance on his own knowledge', 'Accused told, before any evidence', 'Accused objects', 'CJM names another Magistrate'], at: 3 },
  'ep4:cognizance:3': { type: 'flow', head: 'Making over (s.212) and the Court of Session (s.213)', nodes: ['CJM takes cognizance', 'Makes it over to a subordinate Magistrate', 'Sessions case? Commit it', 'Court of Session takes it up only on committal'], at: 3 },
  'ep4:cognizance:4': { type: 'compare', head: 'When the Magistrate was not empowered', cols: ['s.506(e): proceedings stand', 's.507(k): proceedings void'], rows: [
    ['Cognizance under s.210(1)(a) or (b)', 'Cognizance under s.210(1)(c)'], ['Erroneously, in good faith', 'Not empowered'], ['Not set aside merely for that', 'His proceedings shall be void']] },
  'ep5:stages:0': { type: 'flow', head: 'Three stages of a criminal case', nodes: ['Investigation: police collect evidence (s.2(1)(l))', 'Police report (s.193)', 'Inquiry: everything before trial (s.2(1)(k))', 'Trial: from the framing of the charge'], at: 2 },
  'ep5:stages:2': { type: 'flow', head: 'Further investigation: s.193(9) BNSS (old s.173(8))', nodes: ['Report filed', 'Fresh evidence turns up', 'During trial? Ask the Court\'s permission', 'Supplementary report'], at: 2, timer: 'New proviso: finish within 90 days, extendable with permission' },
  'ep5:stages:4': { type: 'flow', head: 'Complaint cases (Chapter XVI)', nodes: ['Examine the complainant and witnesses', 'Magistrate inquires, or directs investigation (s.225)', 'Dismiss (s.226)', 'or issue process (s.227)'], at: 1 },
  'ep6:fir:0': { type: 'compare', head: 'Recording the FIR: s.173(1) BNSS (old s.154(1))', cols: ['CrPC s.154(1)', 'BNSS s.173(1)'], rows: [
    ['Only the station with jurisdiction, in practice', '"Irrespective of the area": zero FIR'], ['Orally or in writing', 'Orally or by electronic communication'], ['—', 'e-FIR taken on record once signed within 3 days'], ['Woman officer, listed IPC offences', 'Woman officer, listed BNS offences']] },
  'ep6:fir:2': { type: 'compare', head: 'Women, disabled persons, and the copy', cols: ['CrPC', 'BNSS'], rows: [
    ['Copy free of cost to the informant', 'Copy free of cost to the informant or the victim'], ['Disabled person: recorded at home, videographed', 'The same, with the statement before a Magistrate under s.183(6)(a)']] },
  'ep6:fir:3': { type: 'flow', head: 'Preliminary enquiry, s.173(3) (new)', nodes: ['Offence: 3 years or more, but less than 7', 'Prior permission of a DSP or above', 'Enquiry: is there a prima facie case?', 'Then investigate'], at: 2, timer: 'Within 14 days' },
  'ep7:value:0': { type: 'roads', head: 'What an FIR can do at the trial', into: 'The witness in the box', roads: ['Corroborate its maker: BSA s.160 (old IEA s.157)', 'Contradict its maker: BSA s.148 (old IEA s.145)'], at: -1 },
  'ep7:value:2': { type: 'roads', head: 'When the FIR becomes substantive evidence', into: 'Proof in court', roads: ['Dying declaration: BSA s.26(a)', 'Admission by an accused informant: BSA ss.15 to 19', 'Discovery: proviso to BSA s.23'], at: -1 },
  'ep7:value:3': { type: 'flow', head: 'Delay in the FIR', nodes: ['FIR lodged late', 'Delay explained?', 'Yes: no harm to the evidence', 'No: the evidence loses weight'], at: 1 },
};
