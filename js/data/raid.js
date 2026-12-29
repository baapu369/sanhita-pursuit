// The search of Kaagaz's den (Level 5) and what the defence makes of it at the trial (Level 7).
// The search is done by procedure; nothing tells the player at the time whether a step was missed.
// Sources: BNSS ss.103(4)-(7), 105, 185(1)-(2) (old CrPC ss.100, 165; s.105 is new); Radhakishan v. State of U.P.,
// AIR 1963 SC 822 (an illegal search does not void the seizure, but the court examines that evidence carefully).
// © 2026 Aristotle. All rights reserved.
export const RAID = {
  ep5: {
    title: 'Search of Shree Printers, Kaagaz\'s den',
    intro: [
      { who: 'meera', text: 'Shree Printers. This is where Kaagaz prints his fake deposit receipts. We have no warrant, and if we wait, the evidence will be gone by morning.' },
      { who: 'meera', text: 'You are the investigating officer, Inspector. Run this search your way. How you do it will be tested in court.' },
    ],
    people: [
      { id: 'pakya', name: 'Pakya, Kaagaz\'s clerk', independent: false },
      { id: 'const', name: 'Constable Shinde, from our own team', independent: false },
      { id: 'tailor', name: 'Mr. Joshi, the tailor next door', independent: true },
      { id: 'chemist', name: 'Mrs. Fernandes, the chemist across the road', independent: true },
      { id: 'cousin', name: 'Kaagaz\'s cousin, who happens to be here', independent: false },
    ],
    things: [
      { t: 'Blank deposit receipts printed with the bank\'s logo', take: true },
      { t: 'Rubber stamps of the bank manager\'s signature', take: true },
      { t: 'The printer and the laptop with the receipt template', take: true },
      { t: 'A family photograph on the wall', take: false },
      { t: 'The tailor\'s own sewing machine kept in the shop', take: false },
    ],
  },
};
// what the defence says at the trial for each step missed, and the reply when nothing was missed
export const RAID_REVIEW = {
  grounds: { who: 'def', text: 'My Lord, the Inspector searched without a warrant and never wrote the grounds of his belief in the case diary, as section 185 requires.' },
  witnesses: { who: 'def', text: 'My Lord, the so-called witnesses were the accused\'s own people and a constable. Not two independent and respectable inhabitants of the locality, as section 103(4) requires!' },
  video: { who: 'def', text: 'There is no audio-video recording of this search, which section 105 now makes compulsory. Who knows what was planted in that shop?' },
  list: { who: 'def', text: 'And no list of the things seized was signed by witnesses at the spot. The list was written later, at the police station!' },
  occupant: { who: 'def', text: 'And the occupant of the shop was not even allowed to watch, though section 103(6) says he shall be permitted to attend.' },
  careful: { who: 'sj', text: 'The Court will examine the evidence about this recovery with great care.' },
  clean1: { who: 'def', text: 'My Lord, I have looked for a flaw in this search, and I must admit I found none.' },
  clean2: { who: 'pp', text: 'Every step was by the book, My Lord: grounds recorded, independent witnesses, the occupant present, a video recording, and a signed list.' },
  explain: { who: 'vidhi', text: 'An illegal search does not throw out what was seized. In Radhakishan against the State of U.P., the Supreme Court said the Court may then examine the evidence about the seizure carefully. That is what happened here: our recovery lost weight.' },
  notyet: { who: 'meera', text: 'The defence wants to attack our search of Shree Printers. You haven\'t run that search yet: it is in Level 5.' },
};
