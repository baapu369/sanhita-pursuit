// Where the teacher explains each section in her class videos (PW Judiciary, BNSS series), so the player can go back
// and hear exactly what she said. Times are taken from the class transcripts and may be a few seconds early.
// © 2026 Aristotle. All rights reserved.
export const VIDEOS = { 1: 'qKUJc3ordaw', 2: 'zM6H7R5wENg', 3: 'uEA8L6h6XEY', 4: '9q_wCrLIxHA', 5: 'DiVbPWPKRdE', 6: 'wTS_O8kkm7g', 7: 'nc5At9MqjHA' };
// key (as in sections.js, or a topic) -> [class, seconds, what she says there]
export const MOMENTS = {
  '528': [1, 728, 'What "inherent power" means'],
  '175': [1, 3113, 'Section 156(3), now 175(3), and Sakiri Vasu'],
  '173': [1, 3010, 'Where the victim goes when the police refuse'],
  '210': [4, 264, 'Who can take cognizance: section 210'],
  '6': [2, 723, 'Classes of Criminal Courts'],
  '23': [2, 935, 'What each Magistrate may punish'],
  '24': [2, 1975, 'Imprisonment in default of fine: "one-fourth of the maximum"'],
  'schedule': [2, 2851, 'The First Schedule, Part II: "more than three years"'],
  '232': [3, 1235, 'Committal under section 232'],
  '362': [3, 1559, 'Late committal: section 362'],
  '364': [3, 2970, 'Submission to the Chief Judicial Magistrate'],
  '211': [4, 756, 'Transfer on application of the accused'],
  '212': [4, 1375, 'Making over, and "marking"'],
  '213': [4, 1238, 'The Court of Session and cognizance'],
  '213x': [4, 516, 'When the Court of Session takes cognizance directly'],
  '2l': [5, 299, 'What "investigation" means'],
  '193-9': [5, 1312, 'Further investigation'],
  '173-1': [6, 641, 'Recording the FIR; zero FIR'],
  'efir': [6, 1146, 'e-FIR, signed within three days'],
  '173-2': [6, 2354, 'Free copy of the FIR'],
  '173-3': [6, 2649, 'Preliminary enquiry'],
  '181': [7, 240, 'Police statements: "zero value"'],
  'dying': [7, 701, 'When the FIR becomes a dying declaration'],
};
export const CLASS_OF = { ep1: 1, ep2: 2, ep3: 3, ep4: 4, ep5: 5, ep6: 6, ep7: 7 };
export function link(cls, sec = 0) { return `https://www.youtube.com/watch?v=${VIDEOS[cls]}&t=${Math.max(0, sec | 0)}s`; }
export function clock(sec) { const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); }
