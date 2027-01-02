// Levels 8 onwards keep their own law, questions and story beside their script, in epN/extra.js.
// This file folds them into the shared tables that the book, the tracker, the drills and the study room read.
// (c) 2026 Aristotle. All rights reserved.
import { PAIRS } from './sections.js?v=475eb706';
import { DRILLS } from './drills.js?v=475eb706';
import { AMICUS } from './amicus.js?v=475eb706';
import { BOSS } from './boss.js?v=475eb706';
import { INTRO } from './intro.js?v=475eb706';
import { COVER, CRPC } from './coverage.js?v=475eb706';
import { VIDEOS, MOMENTS, CLASS_OF } from './teacher.js?v=475eb706';
import { SEASON } from './season.js?v=475eb706';
import { CAST, FEMALE } from '../audio.js?v=475eb706';
import * as E8 from '../ep8/extra.js?v=475eb706';
import * as E9 from '../ep9/extra.js?v=475eb706';
import * as E10 from '../ep10/extra.js?v=475eb706';
import * as E11 from '../ep11/extra.js?v=475eb706';
import * as E12 from '../ep12/extra.js?v=475eb706';
import * as E13 from '../ep13/extra.js?v=475eb706';
import * as E14 from '../ep14/extra.js?v=475eb706';
import * as E15 from '../ep15/extra.js?v=475eb706';
import * as E16 from '../ep16/extra.js?v=475eb706';
import * as E17 from '../ep17/extra.js?v=475eb706';
import * as E18 from '../ep18/extra.js?v=475eb706';
import * as E19 from '../ep19/extra.js?v=475eb706';
import * as E20 from '../ep20/extra.js?v=475eb706';
import * as E21 from '../ep21/extra.js?v=475eb706';
import * as E22 from '../ep22/extra.js?v=475eb706';
import * as E23 from '../ep23/extra.js?v=475eb706';
import * as E24 from '../ep24/extra.js?v=475eb706';
import * as E25 from '../ep25/extra.js?v=475eb706';
import * as E26 from '../ep26/extra.js?v=475eb706';
import * as E27 from '../ep27/extra.js?v=475eb706';
import * as E28 from '../ep28/extra.js?v=475eb706';
export const LEVELS = [E8, E9, E10, E11, E12, E13, E14, E15, E16, E17, E18, E19, E20, E21, E22, E23, E24, E25, E26, E27, E28];
for (const X of LEVELS) {
  const id = X.ID, cls = X.CLASS;
  (X.PAIRS || []).forEach(p => PAIRS.push({ ep: id, ...p }));
  Object.assign(DRILLS, X.DRILLS || {});
  if (X.AMICUS) AMICUS[id] = X.AMICUS;
  if (X.BOSS) BOSS[id] = X.BOSS;
  if (X.INTRO) INTRO[id] = X.INTRO;
  if (X.COVER) COVER[id] = X.COVER;
  Object.assign(CRPC, X.CRPC || {});
  if (X.VIDEO) { VIDEOS[cls] = X.VIDEO; CLASS_OF[id] = cls; }
  for (const [k, m] of Object.entries(X.MOMENTS || {})) if (!MOMENTS[k]) MOMENTS[k] = [cls, ...m];
  if (X.SEASON) SEASON[id] = X.SEASON;
  Object.assign(CAST, X.CAST || {});
  (X.WOMEN || []).forEach(w => FEMALE.add(w));
}
