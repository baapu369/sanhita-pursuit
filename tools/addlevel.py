# Wire a new level into data/levels.js and data/episodes.js.  usage: addlevel.py N "Title" "topics" "sections"
import re, sys
n, title, topics, sections = int(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4]
p = 'js/data/levels.js'; s = open(p).read()
if f"as E{n} from" not in s:
    last = list(re.finditer(r"import \* as E\d+ from '[^']+';\n", s))[-1]
    s = s[:last.end()] + f"import * as E{n} from '../ep{n}/extra.js';\n" + s[last.end():]
if f"E{n}]" not in s and f"E{n}," not in s.split('LEVELS')[1].split(';')[0]:
    s = re.sub(r"(export const LEVELS = \[[^\]]*)\]", lambda m: m.group(1) + f", E{n}]", s, count=1)
open(p, 'w').write(s)
p = 'js/data/episodes.js'; s = open(p).read()
if f"id: 'ep{n}'," not in s:
    m = re.search(r"  \.\.\.Array\.from\(\{ length: (\d+) \}, \(_, i\) => \(\{ id: 'ep' \+ \(i \+ (\d+)\), num: i \+ \d+,", s)
    ln, st = int(m.group(1)), int(m.group(2)); assert st == n, (st, n)
    esc = lambda t: t.replace("'", "\\'")
    entry = f"  {{ id: 'ep{n}', num: {n}, title: '{esc(title)}', cls: 'Class {n}', topics: '{esc(topics)}', sections: '{esc(sections)}', load: () => import('../ep{n}/ep{n}.js') }},\n"
    tail = s[m.start():].replace(f"length: {ln} }}", f"length: {ln-1} }}", 1).replace(f"(i + {n})", f"(i + {n+1})")
    tail = tail.replace(f"num: i + {n},", f"num: i + {n+1},", 1)
    s = s[:m.start()] + entry + tail
open(p, 'w').write(s)
print('wired', n)
