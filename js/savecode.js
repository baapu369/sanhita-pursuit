// Save codes: carry progress from one device to another with no account and no internet.
// The code is Crockford base32 (no I, L, O or U, so it is hard to misread), in lines of twenty characters.
// Each line ends with its own check character, so a typo is found and its line is named; the whole code also
// carries a CRC-32. Long progress is packed with LZW first. (c) 2026 Aristotle. All rights reserved.
const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const LINE = 20;
// ---------- bytes <-> text ----------
export const utf8 = (s) => new TextEncoder().encode(s);
export const unutf8 = (b) => new TextDecoder().decode(b);
// ---------- LZW over bytes, 9 to 16 bit codes ----------
export function pack(input) {
  const dict = new Map(); for (let i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
  let next = 256, width = 9, w = '', acc = 0, bits = 0; const out = [];
  const emit = (c) => { acc = (acc << width) | c; bits += width; while (bits >= 8) { bits -= 8; out.push((acc >>> bits) & 255); } acc &= (1 << bits) - 1; };
  for (let i = 0; i < input.length; i++) {
    const c = String.fromCharCode(input[i]), wc = w + c;
    if (dict.has(wc)) { w = wc; continue; }
    emit(dict.get(w));
    if (next < 65536) { dict.set(wc, next++); if (next > (1 << width) && width < 16) width++; }
    w = c;
  }
  if (w) emit(dict.get(w));
  if (bits) out.push((acc << (8 - bits)) & 255);
  const n = input.length; return Uint8Array.from([n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255, ...out]);
}
export function unpack(data) {
  const n = ((data[0] << 24) | (data[1] << 16) | (data[2] << 8) | data[3]) >>> 0;
  const dict = []; for (let i = 0; i < 256; i++) dict.push([i]);
  let width = 9, acc = 0, bits = 0, pos = 4, prev = null; const out = [];
  const read = () => { while (bits < width) { if (pos >= data.length) return -1; acc = ((acc << 8) | data[pos++]) >>> 0; bits += 8; } bits -= width; const c = (acc >>> bits) & ((1 << width) - 1); acc &= (1 << bits) - 1; return c; };
  while (out.length < n) {
    const c = read(); if (c < 0) throw new Error('short');
    let entry;
    if (c < dict.length) entry = dict[c]; else if (c === dict.length && prev) entry = prev.concat(prev[0]); else throw new Error('bad');
    for (const b of entry) out.push(b);
    if (prev && dict.length < 65536) dict.push(prev.concat(entry[0]));
    if (dict.length + 1 > (1 << width) && width < 16) width++;
    prev = entry;
  }
  return Uint8Array.from(out.slice(0, n));
}
// ---------- CRC-32 ----------
const T = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
export function crc32(b) { let c = 0xffffffff; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
// ---------- base32 ----------
function b32(bytes) { let s = '', acc = 0, bits = 0; for (const x of bytes) { acc = (acc << 8) | x; bits += 8; while (bits >= 5) { bits -= 5; s += A[(acc >>> bits) & 31]; } acc &= (1 << bits) - 1; } if (bits) s += A[(acc << (5 - bits)) & 31]; return s; }
function unb32(s) { const out = []; let acc = 0, bits = 0; for (const ch of s) { acc = (acc << 5) | A.indexOf(ch); bits += 5; if (bits >= 8) { bits -= 8; out.push((acc >>> bits) & 255); } acc &= (1 << bits) - 1; } return Uint8Array.from(out); }
// the check character of a line: a weighted sum mod 31, so any one wrong character or two swapped ones show
function check(line, i) { let s = (i + 1) * 7; for (let k = 0; k < line.length; k++) s += A.indexOf(line[k]) * (k + 1); return A[s % 31]; }
// What a person types is cleaned first: case, spaces, dashes, and the letters that look like digits.
export function clean(text) {
  return String(text || '').toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V').replace(/[^0-9A-Z]/g, '');
}
// tag: two letters for the game, one for the kind of code (F full, S short)
export function encode(tag, bytes) {
  const body = new Uint8Array(bytes.length + 4); body.set(bytes); const c = crc32(bytes);
  body.set([c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255, c & 255], bytes.length);
  const s = tag + b32(body); const lines = [];
  for (let i = 0; i * LINE < s.length; i++) { const l = s.slice(i * LINE, (i + 1) * LINE); lines.push(l + check(l, i)); }
  return lines;
}
// lines shown to people, in groups of five
export const pretty = (lines) => lines.map(l => l.slice(0, -1).replace(/(.{5})(?=.)/g, '$1 ') + '  ' + l.slice(-1));
// returns { tag, bytes } or throws an Error whose message can be shown as it is
export function decode(text, games = {}) {
  const s = clean(text);
  if (s.length < 8) throw new Error('That code is too short. Check that you copied or typed all of it.');
  let data = '', bad = [];
  for (let i = 0; i * (LINE + 1) < s.length; i++) {
    const chunk = s.slice(i * (LINE + 1), (i + 1) * (LINE + 1)); const l = chunk.slice(0, -1), ch = chunk.slice(-1);
    if (!l.length || check(l, i) !== ch) bad.push(i + 1); data += l;
  }
  if (bad.length) throw new Error(bad.length > 3 ? 'Several lines of the code do not match. Check that all of it was copied, with no line missing.' : `Line ${bad.join(' and line ')} of the code has a typo. Check it against the code on your other device.`);
  const tag = data.slice(0, 3), g = tag.slice(0, 2);
  if (games[g] === undefined) throw new Error('This is not a save code for this game.');
  if (games[g] !== true) throw new Error(`This code is for ${games[g]}. Open ${games[g]} and load it there.`);
  const body = unb32(data.slice(3));
  if (body.length < 5) throw new Error('That code is not complete.');
  const bytes = body.slice(0, body.length - 4), c = crc32(bytes);
  const want = ((body[body.length - 4] << 24) | (body[body.length - 3] << 16) | (body[body.length - 2] << 8) | body[body.length - 1]) >>> 0;
  if (c !== want) throw new Error('The code is not complete or has a line missing. Copy or type it again.');
  return { tag, bytes };
}
// a JSON value as a code (packed), and back
export const jsonCode = (tag, value) => encode(tag, pack(utf8(JSON.stringify(value))));
export const jsonOf = (bytes) => JSON.parse(unutf8(unpack(bytes)));
