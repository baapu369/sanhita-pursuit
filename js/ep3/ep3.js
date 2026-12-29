// Episode 3: played by the episode kit from its script. © 2026 Aristotle. All rights reserved.
import * as S from './script.js?v=4b6bab68';
import { CLIPS } from '../data/voice-ep3.js?v=4b6bab68';
import { episode } from '../epkit.js?v=4b6bab68';
const M = episode(S, CLIPS);
export const { EP, FILMS, DIARY, PARTS, stage, run } = M;
export { CLIPS };
