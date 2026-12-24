// Collect every spoken line of an episode into lines.json: node tools/lines.mjs ep1
// © 2026 Aristotle. All rights reserved.
import { writeFileSync } from 'fs';
import { pathToFileURL } from 'url';
import path from 'path';
const ep = process.argv[2] || 'ep1';
const m = await import(pathToFileURL(path.resolve(`js/${ep}/script.js`)).href);
const seen = new Map();
for (const f of Object.values(m.FILMS)) for (const s of f.shots) for (const l of s.lines) seen.set(l.text.trim(), l.who);
for (const l of Object.values(m.L)) seen.set(l.text.trim(), l.who);
const out = [...seen].map(([text, who]) => ({ text, who }));
writeFileSync(`tools/lines-${ep}.json`, JSON.stringify(out, null, 1));
console.log(out.length, 'lines');
