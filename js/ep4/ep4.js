// Episode 4: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js';
import { CLIPS } from '../data/voice-ep4.js';
import { episode } from '../epkit.js';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
