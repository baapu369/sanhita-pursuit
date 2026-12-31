// Episode 25: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=22a8b095';
import { CLIPS } from '../data/voice-ep25.js?v=22a8b095';
import { episode } from '../epkit.js?v=22a8b095';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
