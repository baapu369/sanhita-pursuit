// What the judge says after each submission in the arguments game. © 2026 Aristotle. All rights reserved.
export const RULINGS = {
  sustained: 'Objection sustained. The submission is rejected.',
  accepted: 'The submission is correct. It is accepted.',
};
// Live objections: what the Public Prosecutor and the judge say when the player objects.
export const OBJ = {
  object: 'Objection, My Lord! That is not what the section says.',
  correct: 'I stand corrected, My Lord.',
  overruled: 'Objection overruled. The submission stands.',
  patience: 'Inspector, the patience of this Court is running out.',
};

// When a submission is objected to, its maker argues back before the judge rules. Several lines per kind, so the
// same words do not come round every time. who: the side that made the submission.
export const BACK = {
  old: [
    'My Lord, that is how this provision has always been read. Courts have applied it that way for fifty years.',
    'With respect, the old Code said exactly this, and the Sanhita only renumbered it.',
    'My Lord, my learned friend is reading the new section in isolation. The settled law under the Code still holds.',
  ],
  meaning: [
    'My Lord, my learned friend reads words into the section that are simply not there.',
    'With respect, the plain meaning is with me. Read the section as a whole.',
    'My Lord, the object of the provision supports my reading, not hers.',
    'That is a strained reading, My Lord. The legislature could not have meant it.',
  ],
  correct: [
    'My Lord, I have read the section word for word. There is nothing to object to.',
    'With respect, my submission is the text itself. My learned friend may read it again.',
    'My Lord, the objection is without basis. I rely on the bare words of the Sanhita.',
  ],
};
export const REPLY = [
  'The words of the section are plain, My Lord, and they say otherwise.',
  'My Lord, the bare Act is before the Court. It does not bear that reading.',
  'I will point the Court to the exact words, My Lord.',
];
// the objection, by who is being objected to
export const OBJECT = {
  def: 'Objection, My Lord! That is not what the section says.',
  pp: 'Objection, My Lord. My learned friend for the prosecution misreads the section.',
};
