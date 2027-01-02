// Episode 21: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=afa6d0a5';
import { CLIPS } from '../data/voice-ep21.js?v=afa6d0a5';
import { episode } from '../epkit.js?v=afa6d0a5';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
