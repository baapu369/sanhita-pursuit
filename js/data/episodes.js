// The case board: one level per class. Add a new class by adding an entry, a js/epN/ folder and its sections in coverage.js.
// © 2026 Aristotle. All rights reserved.
export const EPISODES = [
  { id: 'ep1', num: 1, title: 'The Paper King', cls: 'Class 1', topics: 'Three ways an offence reaches court · balancing of interests · inherent power of the High Court', sections: 's.528 (482) · s.175(3) (156(3)) · Sakiri Vasu', load: () => import('../ep1/ep1.js') },
  { id: 'ep2', num: 2, title: 'The Ladder of Courts', cls: 'Class 2', topics: 'Classes of criminal courts · competence to punish · imprisonment in default of fine · which court tries what', sections: 's.6 · s.21 · ss.22, 23, 24 (28, 29, 30) · First Schedule', load: () => import('../ep2/ep2.js') },
  { id: 'ep3', num: 3, title: 'Commit or Submit', cls: 'Class 3', topics: 'The High Court and Court of Session in s.21 · stages of a case · committal and submission', sections: 'ss.232 (209), 362 (323), 364 (325), 447 (407), 222(2)', load: () => import('../ep3/ep3.js') },
  { id: 'ep4', num: 4, title: 'Who Takes Cognizance?', cls: 'Class 4', topics: 'Competence to take cognizance · transfer on the application of the accused · making over · irregularities', sections: 'ss.210 to 213 (190 to 193) · ss.506, 507 (460, 461)', load: () => import('../ep4/ep4.js') },
  { id: 'ep5', num: 5, title: 'Three Stages', cls: 'Class 5', topics: 'Outline of investigation, inquiry and trial · police report · further investigation · complaint cases', sections: 's.2(1)(k), (l) · s.193(9) (173(8)) · s.194 · s.351 (313) · ss.223 to 227', load: () => import('../ep5/ep5.js') },
  { id: 'ep6', num: 6, title: 'The FIR', cls: 'Class 6', topics: 'Offence and case · zero FIR and e-FIR · women and disabled informants · preliminary enquiry · remedies', sections: 's.173 (154) · s.175(3) · s.181 (162) · s.183(6)', load: () => import('../ep6/ep6.js') },
  { id: 'ep7', num: 7, title: 'What the FIR Proves', cls: 'Class 7', topics: 'Evidentiary value of the FIR · delay · police reluctance · false FIRs', sections: 'BSA ss.148, 160, 26, 23 · s.528 · Lalita Kumari · Gurmit Singh', load: () => import('../ep7/ep7.js') },
  ...Array.from({ length: 6 }, (_, i) => ({ id: 'ep' + (i + 8), num: i + 8, title: 'Level ' + (i + 8), cls: 'Class ' + (i + 8), topics: 'Added with the next classes', sections: '', load: null })),
];
