// Film-style scenes: the story parts of every level, written as real conversation, with short lines,
// interruptions and reactions. films[key] replaces the lines of each shot (null keeps a shot as it was);
// expand[key] plays a whole exchange wherever the script would speak the single line `key`.
// Every legal point is kept as the class taught it, with the old CrPC number named beside the BNSS one.
// (c) 2026 Aristotle. All rights reserved.
const m = (who, text) => ({ who, text });

export const SCENES = {
  ep1: {
    films: {
      f1: [
        [m('meera', 'Inspector. Over there, by the bank door. The man in the gold jacket.'),
          m('kaagaz', 'Madam! Out for a walk? Mumbai is so lovely in March.'),
          m('meera', 'Kailash Bhandari. The street calls him Kaagaz, because paper obeys him.'),
          m('kaagaz', 'Paper never lies, madam. People do.')],
        [m('desh', 'Inspector, I am Deshmukh, the branch manager. Five crore rupees of fixed deposits. Every receipt is forged.'),
          m('meera', 'And on that security your bank released four point eight crore?'),
          m('desh', 'Yes, madam. Eleven thousand depositors. How do I face them?'),
          m('meera', 'You face them with an FIR. Leave the rest to us.')],
        [m('meera', 'Three offences. Cheating under section 318(4) of the Bharatiya Nyaya Sanhita, the old 420. Forgery for the purpose of cheating under 336(3), the old 468. And forgery of a valuable security under 338, the old 467, which carries imprisonment for life.'),
          m('desh', 'And the procedure, madam? The old CrPC?'),
          m('meera', 'The new one. The Bharatiya Nagarik Suraksha Sanhita, the BNSS. I will give you the old CrPC numbers beside the new ones.')],
        [m('kaagaz', 'Catch me if your procedure can, Inspector. Every rule has a hole, and I know all of them.'),
          m('meera', 'Then we answer every hole with the exact words of the law.'),
          m('kaagaz', 'Words! Ha.'),
          m('meera', 'In this case, Kaagaz, every word matters.')],
      ],
      f2: [
        [m('meera', 'Look at these three arches. When an offence is committed, there are only three ways to deal with it.'),
          m('desh', 'Only three? I thought every case was different.'),
          m('meera', 'The facts differ. The roads do not. One. The information is given at the police station and an FIR is registered. The police investigate and file a report.'),
          m('desh', 'That is what I came for.'),
          m('meera', 'Two. A complaint is made directly to the Magistrate.'),
          m('desh', 'And the third?'),
          m('meera', 'Three. The news reaches the Magistrate himself, say he sees it on television, and he takes cognizance on his own.')],
        [m('kaagaz', 'Oh, the bank has papers? What a pity if they got mixed up.'),
          m('meera', 'Inspector, quick. The bank has six papers. Read each card and carry it through the arch it belongs to, before he shreds the evidence.')],
      ],
      f3: [
        [m('mag', 'Inspector, you look surprised to be in my court.'),
          m('meera', 'Not at all, madam. Sakiri Vasu versus State of U.P., the Supreme Court, 2007. A Judicial Magistrate has incidental and ancillary powers.'),
          m('mag', 'Go on.'),
          m('meera', 'Under section 156(3) of the CrPC, now section 175(3) of the BNSS, the Magistrate can order the police to register the case and investigate. And if the investigation is only for show, he can direct a proper one.'),
          m('mag', 'Otherwise every victim would crowd the High Court over small lapses.'),
          m('meera', 'Exactly, madam. So the law lets the Magistrate make his own order effective.')],
        [m('mag', 'But read the new section carefully. The BNSS added words the old one did not have.'),
          m('meera', 'The application must be supported by an affidavit made under section 173(4), the old 154(3). The Magistrate may make an inquiry, and he considers what the police officer says.'),
          m('desh', 'The affidavit is here, madam. Sworn yesterday. We wrote to the Superintendent of Police too. Nothing happened.'),
          m('mag', 'Then the application is supported by an affidavit, and the Superintendent of Police did nothing. I order the Economic Offences Wing to register the case and investigate.'),
          m('kaagaz', 'Economic Offences Wing? Hmph. They are slow.'),
          m('meera', 'Not this time.')],
      ],
      f4: [
        [m('crowd', 'Hang him now! Why should we wait for justice?'),
          m('kaagaz', 'You see, madam? Your public wants a show, not a trial.'),
          m('meera', 'They are frightened, Kaagaz. A murder two houses away, and parents stop letting their children out after dark. The offence did not happen in their home, yet it frightens them.'),
          m('crowd', 'Our money! Give us our money!')],
        [m('meera', 'So one offence touches two sides. Society wants the culprit punished as soon as possible.'),
          m('kaagaz', 'And I say: I am a citizen too. I have fundamental rights. Follow due process of law.'),
          m('meera', 'For once you are right. The BNSS balances these interests. Take bail. A sole bread earner may get bail on a bond. A person who committed a grievous, heinous offence, with no valid reason, may not.'),
          m('crowd', 'Then keep him inside!'),
          m('meera', 'That balancing is the constitutional essence of the BNSS. Inspector, keep the scale level while the crowd and Kaagaz both pull at it.')],
      ],
      f5: [
        [m('kaagaz', 'The High Court! Now we play in the big league, madam.'),
          m('meera', 'Then learn the rules of the big league. Inherent means it already exists. The High Court has had this power from the day it was created. No legislature, no State or Central Government confers it.'),
          m('kaagaz', 'So the power came from nowhere?'),
          m('meera', 'Suppose there were no CrPC and no BNSS at all. Cases would still come, and the court would make its own procedure to do justice. Parliament simply wrote the procedure down.')],
        [m('meera', 'The express provisions of the BNSS, from section 1 to 531, cover bail, arrest, summons and warrants. The court applies them first. Only where they cannot secure justice does the High Court use its inherent power, cautiously and sparingly, with a judicial mind.'),
          m('kaagaz', 'And when it does, it quashes FIRs. Like mine.'),
          m('meera', 'Three purposes. To give effect to any order under this Sanhita. To prevent abuse of the process of any Court, which is how a false FIR gets quashed. Or otherwise to secure the ends of justice, the residuary purpose.'),
          m('kaagaz', 'Abuse of process. I like that one.')],
        [m('meera', 'Section 528, the old 482, begins with the word Nothing. That is a saving clause. It saves the inherent power from the express provisions.'),
          m('kaagaz', 'Nothing, notwithstanding. Same thing.'),
          m('meera', 'Not at all. Had it said Notwithstanding, it would override the express provisions, and the two would clash. They are meant to work in harmony: legislative wisdom in the express provisions, judicial wisdom in the inherent power.')],
        [m('kaagaz', 'Then why not go to the Magistrate for this magic power?'),
          m('meera', 'Why only the High Court? A crime affects society at large, and punishment touches life and liberty. The lower courts have less experience, so as a matter of prudence the power stays with the superior court.'),
          m('meera', 'Under the CPC every civil court has inherent power, because a civil suit is a dispute between two parties.'),
          m('kaagaz', 'Lovely lecture, madam. Now watch me use it against you.')],
      ],
      f6: [
        [m('judge', 'I have heard both sides. The petition is dismissed.'),
          m('kaagaz', 'Dismissed? My Lord, the FIR is an abuse of...'),
          m('judge', 'This FIR rests on forged securities and a real loss. There is no abuse of process to prevent. Sit down, Mr. Bhandari.'),
          m('kaagaz', 'Then I will be out of this city before your Inspector finds the car keys!')],
        [m('meera', 'He is running! Stop him!'),
          m('meera', 'He is heading for the sea link. Every toll gate shows a question. Steer into the lane with the right answer. Wrong lanes crash through the barrier and he pulls away.')],
      ],
      f7: [
        [m('meera', 'Out of the car, Kaagaz. Hands where I can see them.'),
          m('kaagaz', 'All right, all right! No need to shout, madam.'),
          m('meera', 'Kailash Bhandari, you are under arrest. You will be told the grounds of arrest in writing.'),
          m('kaagaz', 'Arrest is the start, not the end, madam. In court I will find the weakest rung of the ladder.'),
          m('meera', 'Then we will learn every rung. Next: the ladder of courts, and how much each court can punish.')],
      ],
    },
    expand: {
      shoRefuse: [m('desh', 'Sir, I want to report a fraud. Forged fixed deposits, five crore rupees.'),
        m('sho', 'Forged FDs? Arre, that is the bank\'s internal matter. Settle it with your borrower.'),
        m('desh', 'Sir, it is cheating and forgery. Please register the FIR.'),
        m('sho', 'No FIR. Next!')],
      deshAsk: [m('desh', 'Inspector, the police will not even write it down. Should I rush to the High Court?')],
      hcArgue: [m('judge', 'Mr. Bhandari, you wish to address me yourself?'),
        m('kaagaz', 'Yes, My Lord. Nobody knows my case better than I do.'),
        m('judge', 'That may be. But before the accused addresses me himself, I will hear his counsel and the Public Prosecutor on the law.')],
      amicusIntro: [m('judge', 'This is a question that will matter beyond this case. Mr. Rao, will you assist the Court?'),
        m('amicus', 'With pleasure, My Lord.'),
        m('judge', 'Then before I decide, the Court will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
    },
  },

  ep2: {
    films: {
      f1: [
        [m('sho', 'Madam, the charge-sheet is filed. Cheating, forgery for cheating, and forgery of valuable security.'),
          m('meera', 'Good. And our guest?'),
          m('kaagaz', 'Comfortable, thank you. And who tries me? A Magistrate of the first class. The most he can give is three years and a ten thousand rupee fine. I can do that standing on one leg.'),
          m('sho', 'Ten thousand? Madam, is that right?'),
          m('meera', 'Not any more. He is reading an old book.')],
        [m('meera', 'He is counting on old numbers. Section 6 of the BNSS, the old 6, sets out the ladder: Courts of Session, Judicial Magistrates of the first class, of the second class, and Executive Magistrates. The High Courts stand above them all.'),
          m('sho', 'And the Metropolitan Magistrates, madam?'),
          m('meera', 'Gone from the list. Every court on that ladder has three competencies. To take cognizance, to try, and to punish. Today we test the third one.')],
        [m('kaagaz', 'Test whatever you like. While you climb your ladder, my friend Munna Stamp is already on the sea link with the next batch of stamps.'),
          m('sho', 'Munna? Madam, shall I send a team?'),
          m('meera', 'Not yet. First the sentence. Then Munna.')],
      ],
      f2: [
        [m('mag', 'Stand up, Mr. Bhandari.'),
          m('kaagaz', 'Ten thousand rupees, madam? I have it in my pocket.'),
          m('mag', 'Three years, and a fine of fifty thousand rupees. In default of payment, nine months more. That is within section 23 and section 24 of the Sanhita, the old 29 and 30.'),
          m('kaagaz', 'Fifty thousand? But the Code said...'),
          m('mag', 'The Code is repealed. Sit down.'),
          m('meera', 'Well done, Inspector. But the forgery of valuable security carries life. Three years may not be enough for it. Hold that thought for the next level.')],
      ],
    },
    expand: {
      courtIntro: [m('mag', 'The accused stands convicted. Mr. Bhandari, you will have your say on sentence through your counsel.'),
        m('def', 'Obliged, madam. My client has a family, and a clean record before this case.'),
        m('pp', 'A clean record, madam, and five crore rupees of forged deposits.'),
        m('mag', 'Enough. I will hear the prosecution and the defence on sentence, one at a time.')],
      amicusIntro: [m('mag', 'There is a point of law here on the fine and the default term. Mr. Rao is in court today.'),
        m('amicus', 'At the court\'s service, madam.'),
        m('mag', 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
      dlIntro1: [m('sho', 'Madam, we picked him up on the sea link last night. No warrant.'),
        m('meera', 'Then the clock started last night. Twenty-four hours to produce him before a Magistrate, under section 58, the old 57.')],
      start: [m('sho', 'Madam, his lawyer is already at the court.'),
        m('meera', 'Then walk with me to the Magistrate\'s court. Kaagaz has picked his rung of the ladder. Let us see if he picked it right.')],
    },
  },

  ep3: {
    films: {
      f1: [
        [m('sho', 'Madam, we caught Munna Stamp on the sea link.'),
          m('meera', 'And Constable Jadhav?'),
          m('sho', 'Munna fired at him before we stopped him. He is in hospital. He will live.'),
          m('munna', 'I only aimed at the tyre, madam. Write it as a small matter.'),
          m('meera', 'A small matter? Attempt to murder under section 109 of the Bharatiya Nyaya Sanhita, the old 307. The First Schedule says it is triable by the Court of Session. No Magistrate can try it.'),
          m('munna', 'Sessions Court? Arre, madam, have mercy.')],
        [m('sho', 'Madam, when does a case go up to the Sessions Court? Before the charge, or after?'),
          m('meera', 'Remember the stages. Cognizance, then inquiry, then charge, trial, judgment and sentence. The question of which court can try the case is settled at the inquiry stage, before the charge.'),
          m('sho', 'So Munna goes up at once.'),
          m('meera', 'For Munna, that means committal to the Court of Session. For Kaagaz, the Magistrate may yet decide his own powers are too small.')],
      ],
      f2: [
        [m('sj', 'Call the case of Munna Stamp.'),
          m('pp', 'My Lord, the case is received on committal from the Magistrate.'),
          m('sj', 'Received on committal, with the record, the articles, and the application of the injured constable. The Public Prosecutor is present. Very well.')],
        [m('meera', 'Everything travelled with the committal, as section 232, the old 209, requires. And Kaagaz\'s forgery case follows under section 362, the old 323.'),
          m('sho', 'Madam! The prison van just radioed. Kaagaz has slipped his cuffs on the sea link!'),
          m('meera', 'Of course he has. Get the car.')],
      ],
    },
    expand: {
      courtIntro: [m('mag', 'In the forgery case against Kailash Bhandari, I have heard the evidence.'),
        m('def', 'And it is a weak case, madam. My client should be acquitted here and now.'),
        m('pp', 'Madam, it is a case this court may not be able to punish enough.'),
        m('mag', 'I will hear both sides on whether this court should go on.')],
      amicusIntro: [m('mag', 'Mr. Rao, you were waiting for the next matter. Can you help me on this one first?'),
        m('amicus', 'Certainly, madam.'),
        m('mag', 'Then before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
    },
  },

  ep4: {
    films: {
      f1: [
        [m('desh', 'Inspector! Did you see the evening news?'),
          m('meera', 'I saw it. Munna\'s men are back in business, selling stamp papers with forged seals right outside the court complex. A news channel caught them on camera.'),
          m('desh', 'And my bank has filed a complaint too.'),
          m('meera', 'Then three different things will reach the courts. Your complaint, our police report, and the news itself. Each one reaches cognizance by a different door.')],
        [m('desh', 'Cognizance. Everyone says that word. What does it actually mean?'),
          m('meera', 'Cognizance means the Magistrate applies his judicial mind to the offence. Section 210, the old 190, gives him three doors: a complaint, a police report, and information or his own knowledge.'),
          m('meera', 'Inspector, carry each paper through the arch of its door. The arches have new names today.')],
      ],
      f2: [
        [m('cjm', 'I have sorted these cases. Listen carefully.'),
          m('cjm', 'The suo motu case is transferred under section 211, the old 191, to the Magistrate I name. The police report case is made over under section 212, the old 192. The proceedings on the police report stand, under section 506, the old 460.'),
          m('def', 'Madam, my client objects to...'),
          m('cjm', 'Your objection is noted, counsel. The order stands.')],
        [m('sho', 'Madam! The stamp van has left the court compound. Munna\'s cousin is at the wheel!'),
          m('meera', 'Sea link again, Inspector. Go.')],
      ],
    },
    expand: {
      courtIntro: [m('cjm', 'Several applications are before me about who took cognizance, and how.'),
        m('def', 'Madam, every one of these cognizances is bad in law.'),
        m('pp', 'Every one of them stands, madam.'),
        m('cjm', 'We will see. I will hear the Public Prosecutor and the defence.')],
      amicusIntro: [m('cjm', 'Mr. Rao, you have written on cognizance. I would value your view.'),
        m('amicus', 'Glad to assist, madam.'),
        m('cjm', 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
    },
  },

  ep5: {
    films: {
      f1: [
        [m('desh', 'Inspector, it is Ravi. Ravi Sawant, my clerk. He was found at the bottom of the back stairs last night.'),
          m('meera', 'The clerk who passed Kaagaz\'s forged deposits. He had agreed to tell everything.'),
          m('desh', 'Before he lost consciousness, he told the station who pushed him.'),
          m('meera', 'And the FIR was written on his words?'),
          m('desh', 'Yes. And this morning the hospital called. Ten days he fought. He died.')],
        [m('sho', 'Madam, I have given the case to an investigating officer.'),
          m('meera', 'What has he done so far?'),
          m('sho', 'He has been to the stairs, sent the body for post-mortem, and drawn up the inquest report.'),
          m('meera', 'The inquest report gives only the apparent cause of death. The post-mortem gives the real one.'),
          m('sho', 'So the investigation is done?'),
          m('meera', 'Far from it. Investigation is all of this: collecting evidence, until the police report is filed.')],
      ],
      f2: [
        [m('mag', 'I have heard the prosecution and the defence. I find grounds. The charge is framed.'),
          m('mag', 'Accused Kailash Bhandari, the charge is read and explained to you. Do you plead guilty, or do you claim to be tried?'),
          m('kaagaz', 'I claim to be tried. And my driver is already waiting outside.'),
          m('sho', 'Madam! A hired car with a fake number plate just left for the sea link.'),
          m('meera', 'Go, Inspector.')],
      ],
    },
    expand: {
      courtIntro: [m('mag', 'The police report in the death of Ravi Sawant is before me.'),
        m('def', 'Madam, the police have already broken the law twice in this investigation.'),
        m('pp', 'And they will answer for every step, madam.'),
        m('mag', 'Then I will hear the prosecution and the defence on several points.')],
      amicusIntro: [m('mag', 'Mr. Rao, a point on further investigation has come up. Will you assist?'),
        m('amicus', 'Of course, madam.'),
        m('mag', 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
    },
  },

  ep6: {
    films: {
      f1: [
        [m('asha', 'Madam, for three weeks a man has followed me from the bank to my home.'),
          m('meera', 'Every day?'),
          m('asha', 'Every day. He sends messages at night. Yesterday he was waiting at my gate.'),
          m('meera', 'You are Asha Patil. The officer who first spotted Kaagaz\'s forged deposits.'),
          m('asha', 'Yes. And now Munna\'s men are after me.'),
          m('meera', 'Stalking is an offence under section 78 of the Bharatiya Nyaya Sanhita, the old 354D. You will not go through this alone.')],
        [m('asha', 'But I live in one police station\'s area, and he followed me near the bank, in another. Which station do I go to?'),
          m('meera', 'The nearest one. Will they register it? That is section 173, the old 154.'),
          m('asha', 'And if they send me away?'),
          m('meera', 'Then they will be breaking the law. Come.')],
      ],
      f2: [
        [m('asha', 'Madam, look. My copy of the FIR. Free of cost, the same day.'),
          m('meera', 'As it should be.'),
          m('sho', 'Madam! The stalker has just been spotted on a motorbike, heading for the sea link.'),
          m('meera', 'Then let us end this. Asha, stay here with the constable.')],
      ],
    },
    expand: {
      courtIntro: [m('mag', 'Applications in the matters of Asha Patil and the depositors are before me.'),
        m('def', 'Madam, both applications are premature.'),
        m('pp', 'Both are exactly on time, madam.'),
        m('mag', 'I will hear the Public Prosecutor and the defence.')],
      amicusIntro: [m('mag', 'Mr. Rao, the preliminary enquiry is new. I want your help on it.'),
        m('amicus', 'Certainly, madam.'),
        m('mag', 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
      start: [m('asha', 'Will you come with me, madam?'),
        m('meera', 'All the way. Inspector, walk Asha to the police station. Every step of section 173, the old 154, matters now.')],
    },
  },

  ep7: {
    films: {
      f1: [
        [m('sj', 'Call the case of State against Pakya.'),
          m('meera', 'The trial for Ravi Sawant\'s death has begun in the Court of Session. Pakya, Munna\'s man, is in the dock.'),
          m('pp', 'My Lord, the deceased told the police who pushed him. Ten days later he died.'),
          m('def', 'And today, My Lord, the defence will test every FIR in this case. When was it lodged? Who made it? What can it prove?'),
          m('kaagaz', 'Go on, counsel. Show them.'),
          m('meera', 'Kaagaz is watching from the gallery, out on interim bail.')],
        [m('sj', 'Counsel, before you begin. What exactly do you say an FIR is worth?'),
          m('def', 'Very little, My Lord.'),
          m('meera', 'An FIR is not usually substantive evidence. It is used to corroborate or contradict the person who gave it. Only in a few situations does it prove its own contents.')],
      ],
      f2: [
        [m('meera', 'End of the road, Kaagaz.'),
          m('kaagaz', 'Madam! Fancy meeting you here.'),
          m('meera', 'The High Court has quashed your false FIR against me, and your interim bail is cancelled for running. Seven levels, and every hole you found was closed by the exact words of the law.'),
          m('kaagaz', 'There are still five hundred sections left, Inspector.'),
          m('meera', 'Then we will learn them one class at a time. The tracker is waiting.')],
      ],
    },
    expand: {
      courtIntro: [m('sj', 'The evidence of the informant and the investigating officer is complete.'),
        m('def', 'My Lord, the FIRs in this case cannot be read against my client.'),
        m('pp', 'They can, My Lord, for exactly what the law allows.'),
        m('sj', 'I will hear the prosecution and the defence on the use of the first information reports.')],
      hcIntro: [m('judge', 'This petition asks the Court to quash an FIR lodged by the accused Kailash Bhandari against the investigating officer.'),
        m('kaagaz', 'She took a bribe, My Lord! I have written it all down.'),
        m('judge', 'You will have your turn. I will hear both sides.')],
      amicusIntro: [m('sj', 'Mr. Rao, I see you in court. A question on the dying declaration has come up.'),
        m('amicus', 'At your service, My Lord.'),
        m('sj', 'Before I rule on the law, I will hear the amicus curiae, Mr. Anand Rao, Senior Advocate. Inspector, listen carefully.')],
      goHC: [m('sho', 'Madam, there is a new FIR. Against you. Kaagaz says you took a bribe.'),
        m('meera', 'A counterblast. He wants me off his case. Inspector, walk with me to the High Court.')],
    },
  },
};

// Put a level's scenes into its script: film lines are replaced shot by shot.
export function applyScenes(id, S) {
  const X = SCENES[id]; if (!X) return;
  for (const [k, shots] of Object.entries(X.films || {})) {
    const f = S.FILMS[k]; if (!f) continue;
    shots.forEach((lines, i) => { if (lines && f.shots[i]) f.shots[i].lines = lines; });
  }
}
// The lines to speak for a script line key: the whole exchange if there is one.
export function expand(id, key, L) {
  const X = SCENES[id];
  return (X && X.expand && X.expand[key]) || (L && L[key] ? [L[key]] : []);
}
