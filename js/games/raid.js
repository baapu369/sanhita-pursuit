// Search raid done by procedure. The player decides what to do and in what order; nothing says at the time whether a
// step was missed. The choices are saved and come back at the trial, two levels later (runRaidReview).
// © 2026 Aristotle. All rights reserved.
import { showPanel, hidePanel, esc, shuffle } from '../ui.js?v=22a8b095';
import { sfx } from '../audio.js?v=22a8b095';
import { flyCam } from '../engine.js?v=22a8b095';

function panel(html, foot) { return showPanel(html, foot); }
function clickOnce(p, sel) { return new Promise(r => p.querySelectorAll(sel).forEach(b => b.onclick = () => { sfx.click(); r(b.dataset.v); })); }

export async function runRaid({ G, X, R }) {
  const f = { grounds: false, witnesses: false, video: false, list: false, sent: false, occupant: false };
  let rec = false;
  G.hud(false); await G.talk(R.intro); G.hud(true);
  G.objective('Search Kaagaz\'s den: your way, by the book or not');
  const recBtn = () => `<button class="recbtn ${rec ? 'on' : ''}" id="rdRec"><span class="dot"></span>${rec ? 'Phone camera recording' : 'Phone camera: off'}</button>`;
  const wireRec = (p) => { const b = p.querySelector('#rdRec'); if (b) b.onclick = () => { rec = !rec; sfx.click(); b.outerHTML = recBtn(); wireRec(p); }; };
  // 1. before going in
  flyCam(...X.cams.door, 1.2);
  let p = panel(`<div class="kicker">Search raid · before you go in</div><h3>You are at the door of Shree Printers.</h3><p class="situ">Choose what to do first. You can do several things, then go in.</p>${recBtn()}
    <div class="raidlist" id="rdPre">
      <label><input type="checkbox" value="grounds"> Write in the case diary why you believe the evidence is inside, and what you are looking for</label>
      <label><input type="checkbox" value="sp"> Phone the SP to boast about the raid</label>
      <label><input type="checkbox" value="occupant"> Let Pakya, who runs the shop for Kaagaz, stay and watch the search</label>
    </div>`, '<button class="btn primary" data-v="go">Go in</button>');
  wireRec(p);
  p.querySelectorAll('#rdPre label').forEach(l => l.querySelector('input').onchange = e => l.classList.toggle('on', e.target.checked));
  await clickOnce(p, '[data-v=go]');
  const pre = [...p.querySelectorAll('#rdPre input:checked')].map(i => i.value);
  f.grounds = pre.includes('grounds'); f.occupant = pre.includes('occupant');
  // 2. witnesses
  flyCam(...X.cams.wide, 1.2);
  p = panel(`<div class="kicker">Search raid · witnesses</div><h3>Pick the witnesses for the search.</h3>${recBtn()}
    <div class="raidlist" id="rdW">${shuffle(R.people).map(x => `<label><input type="checkbox" value="${x.id}"> ${esc(x.name)}</label>`).join('')}</div>`, '<button class="btn primary" data-v="go">Start the search</button>');
  wireRec(p);
  p.querySelectorAll('#rdW label').forEach(l => l.querySelector('input').onchange = e => l.classList.toggle('on', e.target.checked));
  await clickOnce(p, '[data-v=go]');
  const picked = [...p.querySelectorAll('#rdW input:checked')].map(i => R.people.find(x => x.id === i.value));
  f.witnesses = picked.filter(x => x.independent).length >= 2;
  f.video = rec;
  // 3. what to seize (scored now: relevance is plain to see)
  flyCam(...X.cams.table, 1.2);
  p = panel(`<div class="kicker">Search raid · seizure</div><h3>What do you seize?</h3>${recBtn()}
    <div class="raidlist" id="rdT">${shuffle(R.things).map((x, i) => `<label><input type="checkbox" value="${R.things.indexOf(x)}"> ${esc(x.t)}</label>`).join('')}</div>`, '<button class="btn primary" data-v="go">Seize these</button>');
  wireRec(p);
  p.querySelectorAll('#rdT label').forEach(l => l.querySelector('input').onchange = e => l.classList.toggle('on', e.target.checked));
  await clickOnce(p, '[data-v=go]');
  const took = new Set([...p.querySelectorAll('#rdT input:checked')].map(i => +i.value));
  let good = 0; R.things.forEach((x, i) => { if (x.take === took.has(i)) good++; });
  G.record('raid', good === R.things.length); G.score(good * 20);
  f.video = f.video || rec;
  // 4. leaving
  p = panel(`<div class="kicker">Search raid · leaving</div><h3>The search is done. How do you leave?</h3>${recBtn()}`,
    '<div class="row"><button class="btn" data-v="seal">Seal the items and leave now</button><button class="btn" data-v="list">Write the list of things seized, have the witnesses sign it, give a copy to the occupant</button><button class="btn" data-v="later">Make the list at the station</button></div>');
  wireRec(p);
  const how = await clickOnce(p, '[data-v]');
  f.list = how === 'list';
  f.video = f.video || rec;
  if (f.video) {
    p = panel(`<div class="kicker">Search raid · the recording</div><h3>What do you do with the video of the search?</h3>`,
      '<div class="row"><button class="btn" data-v="mag">Send it to the Magistrate without delay</button><button class="btn" data-v="keep">Keep it on your phone for now</button></div>');
    f.sent = (await clickOnce(p, '[data-v]')) === 'mag';
    if (!f.sent) f.video = false; // a recording that never reaches the Magistrate does not help in court
  }
  hidePanel();
  G.flags && G.flags.set('raid:' + (R.id || 'ep5'), f);
  G.hud(false); await G.talk([{ who: 'meera', text: 'The stamps and the receipts are in the van. Whether we did this by the book, the court will tell us.' }]); G.hud(true);
  return f;
}

// At the trial: the defence attacks every step that was missed.
export async function runRaidReview({ G, X, RV, flags, judge = 'sj' }) {
  if (!flags) { G.hud(false); await G.talk([RV.notyet]); G.hud(true); return null; }
  const miss = ['grounds', 'witnesses', 'video', 'list', 'occupant'].filter(k => !flags[k]);
  X.people.defence && (X.people.defence.userData.armPose = 'argue');
  flyCam(...X.cams.def, 1);
  G.hud(false);
  if (!miss.length) {
    await G.talk([RV.clean1]); flyCam(...X.cams.pp, 0.8); await G.talk([RV.clean2]);
    G.hud(true); G.score(250); G.record('raid', true); G.toast('Your search in Level 5 was by the book. The recovery stands firm.');
    X.people.defence && (X.people.defence.userData.armPose = null);
    return { miss };
  }
  for (const k of miss) await G.talk([RV[k]]);
  flyCam(...X.cams.bench, 0.8); await G.talk([{ ...RV.careful, who: judge }]);
  G.hud(true);
  miss.forEach(() => { G.score(-80); G.escape(8); G.record('raid', false); });
  X.people.defence && (X.people.defence.userData.armPose = null);
  const p = showPanel(`<div class="kicker">Your search from Level 5, in court</div><h3>${miss.length} step${miss.length > 1 ? 's were' : ' was'} missed.</h3>
    <ul class="blist">${miss.map(k => `<li>${esc({ grounds: 'Grounds of belief not written in the case diary before a search without warrant (s.185(1) BNSS, old s.165 CrPC).', witnesses: 'No two independent and respectable inhabitants of the locality as witnesses (s.103(4) BNSS, old s.100(4) CrPC).', video: 'No audio-video recording of the search sent to the Magistrate (s.105 BNSS, new).', list: 'No list of seized things signed by the witnesses at the spot (s.103(5) BNSS, old s.100(5) CrPC).', occupant: 'The occupant, or someone for him, was not allowed to attend (s.103(6) BNSS, old s.100(6) CrPC).' }[k])}</li>`).join('')}</ul>
    <p class="situ">The seized items are not thrown out: an illegal search does not void the seizure. But the court now examines the recovery with care, and Kaagaz's lawyer has a story to sell.</p>`, '<button class="btn primary" data-act="go">Continue</button>');
  await new Promise(r => { p.querySelector('[data-act=go]').onclick = () => { sfx.click(); hidePanel(); r(); }; });
  G.hud(false); await G.talk([RV.explain]); G.hud(true);
  return { miss };
}
