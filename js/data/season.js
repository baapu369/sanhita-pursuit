// Season one: the Kaagaz story that runs through every level. Each level opens on a hook and closes on a
// cliffhanger. Kaagaz's frauds turn on the offences in the law book: cheating (318(4) BNS, old 420), forgery
// (336, 338, 340 BNS, old 467, 468, 471), falsification of accounts (344 BNS, old 477A) and breach of trust.
// Headlines are shown; lines are spoken. Write amounts in words in spoken lines.
// (c) 2026 Aristotle. All rights reserved.
export const SEASON = {
  ep1: {
    hook: { kicker: 'Sahyadri Urban Co-operative Bank · March 2025', headline: '₹4.8 crore lent against deposit receipts that never existed', lines: [
      ['kaagaz', 'Paper obeys me, madam. Every receipt carried the bank\'s seal and the manager\'s signature.'],
      ['meera', 'Then the paper will tell me who made them. Cheating under 420, forgery of a valuable security under 467, and forgery for cheating under 468.']] },
    cliff: { kicker: 'Midnight · a printing press in Dharavi', headline: 'The man who cut the seals is still free', lines: [
      ['munna', 'Bhai, the police have the receipts. If they find my press, they find every seal I ever cut.'],
      ['kaagaz', 'Then nobody finds the press, Munna. Burn it, and keep the car ready.']] },
  },
  ep2: {
    hook: { kicker: 'Kaagaz is charge-sheeted', headline: 'He says no Magistrate can hold him for long', lines: [
      ['kaagaz', 'Three years and a fine. That is all a Magistrate can give me. I can do that standing on one leg.'],
      ['meera', 'Count again. One of your charges carries imprisonment for life. That is why this case climbs the ladder of courts.']] },
    cliff: { kicker: 'Western Express Highway · 1:40 AM', headline: 'A police van is behind Munna Stamp', lines: [
      ['munna', 'They have traced the press, bhai. A van is right behind me.'],
      ['kaagaz', 'Then lose them on the sea link. Whatever it takes.']] },
  },
  ep3: {
    hook: { kicker: 'Bandra-Worli Sea Link · 2:05 AM', headline: 'Shots fired at a police constable', lines: [
      ['munna', 'I only aimed at the tyre, madam.'],
      ['meera', 'Constable Jadhav is alive, no thanks to you. Attempt to murder is not for a Magistrate. This one goes to the Court of Session.']] },
    cliff: { kicker: 'Sahyadri Bank · the next morning', headline: 'The bank\'s own ledger shows the forged deposits as real', lines: [
      ['meera', 'Someone inside the bank entered Kaagaz\'s fake deposits in the ledger. That is falsification of accounts, the old 477A.'],
      ['kaagaz', 'Every bank has a clerk, madam. And every clerk has a price.']] },
  },
  ep4: {
    hook: { kicker: 'Three papers reach three desks', headline: 'A complaint, a police report, and what a Magistrate saw himself', lines: [
      ['meera', 'One fraud, three doors to cognizance. The bank\'s complaint, our police report, and the Magistrate\'s own knowledge.'],
      ['kaagaz', 'Three doors, madam. Three chances for me to walk out of one.']] },
    cliff: { kicker: 'Sahyadri Bank · cash section', headline: 'The clerk who falsified the ledger agrees to talk', lines: [
      ['meera', 'Ravi Sawant passed the forged receipts and made the false entries. Tomorrow he tells us who paid him.'],
      ['kaagaz', 'Does he? Then someone should tell Ravi to be careful on the stairs.']] },
  },
  ep5: {
    hook: { kicker: 'Dadar · 9:15 PM', headline: 'The bank clerk who was ready to talk is found at the foot of his stairs', lines: [
      ['meera', 'Before he lost consciousness, Ravi Sawant told the station who did it. His words are now an FIR.'],
      ['meera', 'Investigation, inquiry, trial. Tonight we start at the beginning, and we do not skip a step.']] },
    cliff: { kicker: 'K.E.M. Hospital · ten days later', headline: 'Ravi Sawant dies', lines: [
      ['meera', 'The case is murder now. And Kaagaz has turned to the one officer who first spotted his receipts.'],
      ['asha', 'Madam, someone has been following me home.']] },
  },
  ep6: {
    hook: { kicker: 'Asha Patil · Sahyadri Bank', headline: 'The officer who caught the forgery is being stalked', lines: [
      ['asha', 'For three weeks a man has followed me from the bank to my home. Yesterday he was waiting at my gate.'],
      ['meera', 'Then you lodge an FIR tonight, wherever you are. And we find out who sent him.']] },
    cliff: { kicker: 'A counter-move', headline: 'Kaagaz files an FIR against the officer chasing him', lines: [
      ['kaagaz', 'Two can play with FIRs, madam. I have lodged one against you. Let us see how you like the dock.'],
      ['meera', 'A false FIR is still an FIR. And the High Court still has its inherent power.']] },
  },
  ep7: {
    hook: { kicker: 'Sessions Court, Mumbai', headline: 'The Ravi Sawant trial: every FIR in the case is under attack', lines: [
      ['meera', 'Today the defence will ask what each FIR can prove. Kaagaz is watching from the gallery, out on interim bail.'],
      ['kaagaz', 'Paper never lies, madam. People do.']] },
    cliff: { kicker: 'Season one ends', headline: 'The money is still missing', lines: [
      ['meera', 'His bail is cancelled and his false FIR is quashed. But four point eight crore rupees went somewhere. Two firms, one address, and a warehouse that holds nothing.'],
      ['kaagaz', 'You found the paper, madam. You never found the money.']] },
  },
};
