// The case board: one episode per class. Add a new class by adding an entry and a js/epN/ folder.
// © 2026 Aristotle. All rights reserved.
export const EPISODES = [
  { id: 'ep1', num: 1, title: 'The Paper King', cls: 'Class 1', topics: 'Three ways an offence reaches court · balancing of interests · inherent power of the High Court', sections: 's.528 (482) · s.175(3) (156(3)) · Sakiri Vasu', load: () => import('../ep1/ep1.js') },
  { id: 'ep2', num: 2, title: 'The Ladder of Courts', cls: 'Class 2', topics: 'Classes of criminal courts · competence to punish · imprisonment in default of fine · which court tries what', sections: 's.6 · ss.22, 23, 24 (30) · s.21 · First Schedule', load: null, next: true },
  { id: 'ep3', num: 3, title: 'Commit or Submit', cls: 'Class 3', topics: 'Why the High Court and Court of Session appear in s.21 · three competencies · committal and submission', sections: 'ss.232 (209), 362 (323), 364 (325), 447 (407)', load: null, next: true },
  ...Array.from({ length: 10 }, (_, i) => ({ id: 'ep' + (i + 4), num: i + 4, title: 'Lesson ' + (i + 4), cls: 'Class ' + (i + 4), topics: 'Added with the next ten classes', sections: '', load: null })),
];
