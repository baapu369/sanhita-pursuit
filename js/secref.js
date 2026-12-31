// Reads section references out of a question or line, and turns them into BNSS section numbers,
// so the game knows which section is on screen (for the "Sections now" book and the teacher's video link).
// (c) 2026 Aristotle. All rights reserved.
// Other Acts (BNS, IPC, BSA, Evidence Act, the Constitution) are skipped: they are offences or evidence, not procedure.
const OTHER = /\b(?:BNS|IPC|BSA|Evidence Act|Penal Code|Bharatiya Nyaya Sanhita|Nyaya Sanhita|Bharatiya Sakshya Adhiniyam|Sakshya Adhiniyam|Article|Art\.|Arts?\.)\s*(?:ss?\.\s?|sections?\s)?\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*(?:\s*(?:,|and|or|to|&)\s*\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*)*/g;
const AFTER_OTHER = /\b(?:ss?\.\s?|sections?\s)\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*(?:\s*(?:,|and|or|to|&)\s*\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*)*,?\s+(?:of the\s+)?(?:BNS|IPC|BSA|Evidence Act|Indian Penal Code|Constitution|Bharatiya Sakshya|Bharatiya Nyaya|Sakshya|Nyaya)\b/gi;
const OLD = /\b(?:old\s+(?:CrPC\s+|Code\s+)?(?:ss?\.\s?|sections?\s)?|(?:in\s+the\s+)?CrPC(?:'s)?\s+(?:ss?\.\s?|sections?\s)?|Cr\.P\.C\.\s+(?:ss?\.\s?)?)(\d{1,3}[A-Z]?)((?:\s*\([\w ]+\))*(?:\s*(?:,|and|or|to|&)\s*\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*)*)/gi;
const OLD_AFTER = /\b(?:ss?\.\s?|sections?\s)(\d{1,3}[A-Z]?)(?:\s*\([\w ]+\))*\s+(?:of the\s+)?(?:old\s+)?(?:CrPC|Code of Criminal Procedure|Code)\b/gi;
const NEW = /\b(?:BNSS\s+|Sanhita\s+)?(?:ss?\.\s?|sections?\s)(\d{1,3}[A-Z]?)((?:\s*\([\w ]+\))*(?:\s*(?:,|and|or|to|&)\s*\d{1,3}[A-Z]?(?:\s*\([\w ]+\))*)*)/gi;
const BARE = /^\s*(?:s\.\s?)?(\d{1,3}[A-Z]?)(?:\s*\([\w ]+\))*\s*$/i;
function list(first, rest) {
  const out = [first]; const r = /(?:,|and|or|&)\s*(\d{1,3}[A-Z]?)|to\s*(\d{1,3}[A-Z]?)/g; let m, prev = parseInt(first, 10);
  while ((m = r.exec(rest || ''))) {
    if (m[1]) { out.push(m[1]); prev = parseInt(m[1], 10); }
    else { const to = parseInt(m[2], 10); if (to > prev && to - prev <= 6) for (let i = prev + 1; i <= to; i++) out.push(String(i)); else out.push(m[2]); prev = to; }
  }
  return out;
}
// crpc: BNSS number -> old CrPC number (strings like '313' or '438(1)'); returns BNSS numbers as strings, in order
export function secsIn(text, crpc, { bare = false, cover = null } = {}) {
  let t = String(text || '').replace(/<[^>]+>/g, ' ');
  if (bare) { const m = BARE.exec(t); return m ? [String(parseInt(m[1], 10)) + (m[1].match(/[A-Z]+$/) || [''])[0]] : []; }
  const back = {}; for (const [b, c] of Object.entries(crpc || {})) { const k = String(c).match(/^\d+[A-Z]?/); if (k && !(k[0] in back)) back[k[0]] = String(b); }
  const out = []; const add = (s) => { if (s && !out.includes(s)) out.push(s); };
  const hits = [];
  t = t.replace(OTHER, ' ').replace(AFTER_OTHER, ' ');
  t = t.replace(OLD_AFTER, (m0, n, off) => { hits.push([off, back[n] || null]); return ' '.repeat(m0.length); });
  t = t.replace(OLD, (m0, n, rest, off) => { for (const x of list(n, rest)) hits.push([off, back[x] || null]); return ' '.repeat(m0.length); });
  t.replace(NEW, (m0, n, rest, off) => { for (const x of list(n, rest)) hits.push([off, x]); return m0; });
  // a number this level does not teach, whose new number it does teach, is the old CrPC number
  const fix = (x) => (x && cover && !cover.has(+x) && back[x] && cover.has(+back[x])) ? back[x] : x;
  hits.sort((a, b) => a[0] - b[0]).forEach(h => add(fix(h[1])));
  return out;
}
