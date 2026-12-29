// Episode 3: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=157ae768';
import { CLIPS } from '../data/voice-ep3.js?v=157ae768';
import { episode } from '../epkit.js?v=157ae768';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
