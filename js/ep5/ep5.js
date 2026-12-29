// Episode 5: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=1afdcf5e';
import { CLIPS } from '../data/voice-ep5.js?v=1afdcf5e';
import { episode } from '../epkit.js?v=1afdcf5e';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
