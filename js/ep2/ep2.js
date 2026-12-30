// Episode 2: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=7d450d68';
import { CLIPS } from '../data/voice-ep2.js?v=7d450d68';
import { episode } from '../epkit.js?v=7d450d68';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
