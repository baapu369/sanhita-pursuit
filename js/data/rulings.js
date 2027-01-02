// What the lawyers and the judge say in the live objections. © 2026 Aristotle. All rights reserved.
// The ruling itself is built from each submission's own law (argue.js), so no two rulings read alike. The lines
// here only open and answer an objection, and each is used once before any comes round again.
export const RULINGS = {
  sustained: 'Objection sustained. The submission is rejected.',
  accepted: 'The submission is correct. It is accepted.',
};
export const OBJ = {
  object: 'Objection, My Lord! That is not what the section says.',
  correct: 'I stand corrected, My Lord.',
  overruled: 'Objection overruled. The submission stands.',
  patience: 'Inspector, the patience of this Court is running out.',
};

// The side that stands up to object, before the player gives the ground. {them}: the lawyer objected to.
export const OPEN = [
  'Objection, My Lord!',
  'My Lord, I must object. {Them} cannot be allowed to say that.',
  'Objection! That is not the law, My Lord.',
  'One moment, My Lord. I object to that, and strongly.',
  'My Lord, with great respect, that submission cannot go on record unchallenged.',
  'Objection, My Lord! Will {them} show the Court where the section says so?',
  'I rise to object, My Lord. The Inspector has the ground.',
  'My Lord! That is a misreading, and I object.',
  'Objection. {Them} is reading a different statute, My Lord.',
  'My Lord, I object. We have the bare Act right here.',
  'Objection! My Lord, that is the one thing the section does not say.',
  'With respect, My Lord, I must interrupt. That is wrong in law.',
];
// The lawyer objected to hits back before the ruling. Keyed by what kind of submission it was; {sec} is the
// provision the ground relies on, where the ground names one.
export const BACK = {
  old: [
    'My Lord, {sec} only renumbered the old section. The law did not move an inch.',
    'Fifty years of judgments read it my way, My Lord. One new Sanhita does not undo them.',
    'My Lord, my learned friend has found a new number, not a new law.',
    'With respect, the Code said exactly this. I see no reason to read the Sanhita differently.',
    'My Lord, {sec} cannot be read to overturn settled practice without clear words.',
    'The old law is still the law for this purpose, My Lord. My friend is quoting a number, not a principle.',
  ],
  meaning: [
    'My Lord, {sec} says no such thing. My learned friend reads words into it.',
    'That is a strained reading of {sec}, My Lord. The object of the provision is with me.',
    'My Lord, read the section as a whole, not one clause torn out of it.',
    'With respect, My Lord, if that were the law, half the cases in this court would have to begin again.',
    'My friend is quoting the words, My Lord, but not their purpose.',
    'My Lord, the legislature could never have meant {sec} to reach this far.',
    'Is my learned friend seriously saying that, My Lord? The practice in every court is the opposite.',
    'My Lord, the plain words of {sec} help me, not the objection.',
  ],
  correct: [
    'My Lord, I read {sec} word for word. I invite my friend to find the word I changed.',
    'The objection has no ground, My Lord. My submission is the text itself.',
    'With respect, My Lord, my learned friend objects to the bare Act, not to me.',
    'My Lord, I have nothing to add. The section speaks for itself.',
    'If my learned friend reads {sec} again, My Lord, he will withdraw that.',
    'My Lord, the objection is to the statute. Parliament, not I, wrote it that way.',
  ],
};
// How the judge opens a ruling. The reason that follows is the submission's own law.
export const SUSTAIN = ['Sustained.', 'Objection sustained.', 'I uphold the objection.', 'The objection is well taken. Sustained.', 'Sustained, and rightly so.'];
export const OVERRULE = ['Overruled.', 'Objection overruled.', 'I overrule the objection.', 'No, Inspector. Overruled.', 'That objection fails. Overruled.'];
export const WRONG_GROUND = [
  'The submission is wrong, Inspector, but not on the ground you give.',
  'You are right to object, Inspector, and wrong about why.',
  'Sustained, but not for your reason, Inspector.',
  'The objection succeeds, though the ground you offer does not.',
];
// The judge steps in when a wrong submission is let pass.
export const STEP_IN = [
  'One moment. Inspector, you let that pass. What does the law say?',
  'Just a minute, counsel. Inspector, is that right? Tell the Court.',
  'I am not satisfied with that submission. Inspector, correct it, if you can.',
  'Nobody objects? Then I will ask the Inspector myself. What is the law?',
  'Hold on. Inspector, the Court expects better of the investigating officer. What does the section say?',
];
// After a right submission goes unchallenged, or is backed up.
// The judge, when the Inspector corrects a submission nobody objected to: right, then wrong.
export const FIXED = ['Correct.', 'Yes, that is the law.', 'Quite right, Inspector.', 'That is the correct reading.', 'Exactly so.'];
export const FIX_END = ['The submission is rejected. Next time, object at once, Inspector.', 'The submission is rejected. You should have been on your feet, Inspector.', 'Rejected. The police must not sit silent when the law is misread.', 'The submission fails. Object when you hear it, Inspector, not when I ask.'];
export const NOT_FIXED = ['No, Inspector.', 'That is not right either, Inspector.', 'No. Listen carefully, Inspector.', 'Wrong again, I am afraid.'];
export const NOT_FIX_END = ['The submission is rejected, no thanks to the police.', 'The submission fails, but the Court had to find the law itself.', 'Rejected. Read the section before the next hearing, Inspector.', 'The submission is rejected. The bare Act was on your table, Inspector.'];
export const ACCEPT = ['The submission is accepted.', 'That is correct. Recorded.', 'Accepted. Go on, counsel.', 'Yes. The Court agrees.', 'That is the law. Noted.'];
// The objection as the other side opens it, by who is objected to (kept for older callers)
export const OBJECT = {
  def: 'Objection, My Lord! That is not what the section says.',
  pp: 'Objection, My Lord. My learned friend for the prosecution misreads the section.',
};
export const REPLY = [];
