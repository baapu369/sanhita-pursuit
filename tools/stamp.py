"""Give every relative import in the game the same build stamp (?v=...), so after an update a browser fetches every
changed module again and never mixes old and new files. Run from the game folder before publishing.
(c) 2026 Aristotle. All rights reserved."""
import re, os, hashlib, glob
files = sorted(glob.glob('js/**/*.js', recursive=True)) + ['index.html']
h = hashlib.md5()
for f in files:
    if 'js/lib/' in f: continue
    s = open(f, encoding='utf-8').read()
    s = re.sub(r"(['\"])(\.{1,2}/[^'\"?]+\.js)(\?v=[0-9a-z]+)?\1", r"\1\2\1", s)  # strip old stamps
    h.update(s.encode())
B = h.hexdigest()[:8]
n = 0
for f in files:
    if 'js/lib/' in f: continue
    s = open(f, encoding='utf-8').read()
    t = re.sub(r"(['\"])(\.{1,2}/[^'\"?]+\.js)(\?v=[0-9a-z]+)?\1", lambda m: m.group(1) + m.group(2) + '?v=' + B + m.group(1), s)
    if f == 'index.html': t = re.sub(r'src="(js/main\.js)(\?v=[0-9a-z]+)?"', r'src="\1?v=' + B + '"', t)
    if t != s: open(f, 'w', encoding='utf-8').write(t); n += 1
print('build', B, 'files stamped', n)
