"""Record every line of an episode with Kokoro and write js/data/voice-<ep>.js and audio/<ep>/<who>-<n>.mp3 sprites.
Usage: python3 tools/voices.py ep1           (run from the game folder, after node tools/lines.mjs ep1)
Models: /home/user/ttswork/models/kokoro-v1.0.onnx and voices-v1.0.bin (kokoro-onnx).
(c) 2026 Aristotle. All rights reserved."""
import json, sys, os, re, hashlib, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

# Indian English: every character speaks with one of Kokoro's Hindi voices (hf_alpha, hf_beta, hm_omega, hm_psi), blended
# with a livelier English voice for more lift, reading English text with British English phonemes. Each line is spoken a
# sentence at a time (long sentences a clause at a time), so nothing is slurred or dropped, and each sentence gets its own
# pace: exclamations and questions come quicker and a little higher. Characters are told apart by pitch, pace and room.
VERSION = 'v3'
ROOM = 'aecho=0.8:0.4:35:0.12'
F, M = ('af_heart', 'af_nicole'), ('am_puck', 'am_fenrir')
CAST = {
    'meera': dict(voice=[('hf_alpha', .62), ('af_heart', .38)], speed=1.08, fx=None),
    'kaagaz': dict(voice=[('hm_psi', .62), ('am_puck', .38)], speed=1.1, fx='asetrate=24000*0.95,aresample=24000,atempo=1.05'),
    'judge': dict(voice=[('hm_omega', .7), ('am_fenrir', .3)], speed=0.98, fx='asetrate=24000*0.92,aresample=24000,atempo=1.07,aecho=0.8:0.5:55:0.18'),
    'mag': dict(voice=[('hf_beta', .65), ('af_heart', .35)], speed=1.02, fx=ROOM),
    'sho': dict(voice=[('hm_omega', .65), ('am_fenrir', .35)], speed=1.05, fx='asetrate=24000*0.95,aresample=24000,atempo=1.05'),
    'desh': dict(voice=[('hm_psi', .65), ('am_fenrir', .35)], speed=1.06, fx='asetrate=24000*1.03,aresample=24000,atempo=0.97'),
    'crowd': dict(voice=[('hm_psi', .6), ('am_puck', .4)], speed=1.12, fx='chorus=0.6:0.9:50|60|70:0.4|0.32|0.3:0.25|0.4|0.3:2|2.3|1.3,aecho=0.8:0.7:90:0.3'),
    'pp': dict(voice=[('hf_beta', .6), ('af_nicole', .15), ('af_heart', .25)], speed=1.08, fx='asetrate=24000*0.96,aresample=24000,atempo=1.04,' + ROOM),
    'def': dict(voice=[('hm_psi', .55), ('am_puck', .45)], speed=1.12, fx='asetrate=24000*0.98,aresample=24000,atempo=1.02,' + ROOM),
    'vidhi': dict(voice=[('hf_alpha', .6), ('af_heart', .4)], speed=1.06, fx='asetrate=24000*1.04,aresample=24000,atempo=0.96,aecho=0.8:0.35:9:0.18'),
    'sj': dict(voice=[('hm_omega', .7), ('am_fenrir', .3)], speed=0.96, fx='asetrate=24000*0.9,aresample=24000,atempo=1.1,aecho=0.8:0.5:55:0.18'),
    'cjm': dict(voice=[('hf_beta', .7), ('af_heart', .3)], speed=1.0, fx='asetrate=24000*0.93,aresample=24000,atempo=1.07,' + ROOM),
    'munna': dict(voice=[('hm_omega', .55), ('am_puck', .45)], speed=1.12, fx='asetrate=24000*1.03,aresample=24000,atempo=0.97'),
    'asha': dict(voice=[('hf_alpha', .6), ('af_nicole', .1), ('af_heart', .3)], speed=1.06, fx='asetrate=24000*1.05,aresample=24000,atempo=0.95'),
    'amicus': dict(voice=[('hm_omega', .6), ('am_fenrir', .2), ('am_puck', .2)], speed=1.02, fx='asetrate=24000*0.97,aresample=24000,atempo=1.03,' + ROOM),
}
CHAIN = 'highpass=f=70,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2'

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def two(n):
    if n < 20: return ONES[n]
    t, o = divmod(n, 10)
    return TENS[t] + ('' if o == 0 else '-' + ONES[o])
def sec(n):  # section numbers the way lawyers say them: 528 -> five twenty-eight, 406 -> four oh six
    if n < 100: return two(n)
    h, r = divmod(n, 100)
    if r == 0: return ONES[h] + ' hundred'
    if r < 10: return ONES[h] + ' oh ' + ONES[r]
    return ONES[h] + ' ' + two(r)
def year(n):
    if 2000 <= n <= 2009: return 'two thousand' + ('' if n == 2000 else ' ' + ONES[n - 2000])
    a, b = divmod(n, 100); return two(a) + ' ' + two(b)

ACR = {'CrPC': 'C R P C', 'BNSS': 'B N S S', 'BNS': 'B N S', 'IPC': 'I P C', 'FIR': 'F I R', 'FIRs': 'F I Rs', 'EOW': 'E O W',
       'SHO': 'S H O', 'CPC': 'C P C', 'FDs': 'F Ds', 'FD': 'F D', 'ACP': 'A C P', 'TV': 'T V', 'U.P.': 'U P', 'CJM': 'C J M', 'JMFC': 'J M F C', 'DSP': 'D S P', 'SP': 'S P', 'IO': 'I O', 'BSA': 'B S A', 'IEA': 'I E A', 'FDs': 'F Ds', 'e-FIR': 'e F I R'}

def clean(t):
    t = re.sub(r'\bss\.\s*', 'sections ', t); t = re.sub(r'\bs\.\s*(?=\d)', 'section ', t)
    t = re.sub(r'\b(\d+)\((\d+)\)\(([a-z])\)', lambda m: m.group(1) + ' ' + m.group(2) + ' ' + m.group(3), t)
    for k, v in ACR.items(): t = re.sub(r'(?<![A-Za-z])%s(?![A-Za-z])' % re.escape(k), v, t)
    t = re.sub(r'\b(\d{3})\((\d)\)', lambda m: sec(int(m.group(1))) + ' ' + ONES[int(m.group(2))], t)
    t = re.sub(r'\b(\d{1,2})\((\d)\)', lambda m: m.group(1) + ' ' + m.group(2), t)
    t = re.sub(r'\b(19|20)(\d{2})\b', lambda m: year(int(m.group(0))), t)
    t = re.sub(r'\b(\d{3})\b', lambda m: sec(int(m.group(1))), t)
    t = t.replace('Kaagaz', 'Kaagaz').replace('Sahyadri', 'Sah-yaadri').replace('Bhandari', 'Bhandaari').replace('Deshmukh', 'Desh-mukh')
    t = t.replace('suo motu', 'soo-oh moh-too').replace('Sanhita', 'Sun-hita').replace('Nagarik', 'Naagrik').replace('Nyaya', 'Nyaay').replace('Suraksha', 'Su-raksha')
    t = t.replace('Sakiri Vasu', 'Sakiri Vaasu').replace('Vidhi', 'Vidhee').replace('Shirke', 'Shir-kay').replace('Pakya', 'Pakkya').replace('Sawant', 'Saavant').replace('Sakshya', 'Saakshya').replace('Adhiniyam', 'Adhi-niyam').replace('Lalita Kumari', 'Lalita Kumaari').replace('"', '').replace('“', '').replace('”', '')
    return t

def chunks(t):
    """Sentences, and long sentences cut at clauses, so Kokoro never gets more than about 170 characters at once."""
    out = []
    for sent in re.split(r'(?<=[.!?])\s+', t.strip()):
        if not sent: continue
        if len(sent) <= 170: out.append(sent); continue
        parts, cur = re.split(r'(?<=[,;:])\s+', sent), ''
        for p in parts:
            if cur and len(cur) + 1 + len(p) > 170: out.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        if cur: out.append(cur)
    return out

def resample(a, f):
    """Play a chunk f times faster (and slightly higher): f > 1 gives lift."""
    n = int(len(a) / f)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)

def speak(k, text, c, seed):
    style = sum(w * k.voices[v] for v, w in c['voice'])
    rng = np.random.default_rng(seed)
    out = [np.zeros(int(24000 * 0.05), np.float32)]
    cs = chunks(clean(text))
    for i, ch in enumerate(cs):
        sp = c['speed'] * (1.05 if ch.endswith('!') else 1.02 if ch.endswith('?') else 1.0)
        a, sr = k.create(ch, voice=style, speed=min(sp, 1.4), lang='en-gb')
        lift = 1.035 if ch.endswith('!') else 1.025 if ch.endswith('?') else 1 + rng.uniform(-0.012, 0.018)
        out.append(resample(a.astype(np.float32), lift))
        if i < len(cs) - 1: out.append(np.zeros(int(24000 * (0.26 if ch[-1] in '.!?' else 0.12)), np.float32))
    out.append(np.zeros(int(24000 * 0.15), np.float32))
    return np.concatenate(out), 24000

def main(ep):
    lines = json.load(open(f'tools/lines-{ep}.json'))
    k = Kokoro('/home/user/ttswork/models/kokoro-v1.0.onnx', '/home/user/ttswork/models/voices-v1.0.bin')
    cache = f'tools/clips-{ep}'; os.makedirs(cache, exist_ok=True)
    clips = []
    for ln in lines:
        text, who = ln['text'], ln['who']
        c = CAST[who]
        h = hashlib.sha1((VERSION + who + '|' + text).encode()).hexdigest()[:12]
        path = os.path.join(cache, f'{who}-{h}.wav')
        if not os.path.exists(path):
            audio, sr = speak(k, text, c, int(h[:6], 16))
            with tempfile.TemporaryDirectory() as d:
                raw = os.path.join(d, 'a.wav'); sf.write(raw, audio, sr)
                af = (c['fx'] + ',' if c['fx'] else '') + CHAIN + ',loudnorm=I=-15:TP=-1.5'
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ar', '24000', '-ac', '1', path], check=True)
        clips.append((text, who, path))
        print('.', end='', flush=True)
    print()
    # join each character's clips into sprites of up to ~90 s
    SR = 24000; GAP = 0.25; CHUNK = 90.0
    out_dir = f'audio/{ep}'; os.makedirs(out_dir, exist_ok=True)
    for f in os.listdir(out_dir): os.remove(os.path.join(out_dir, f))
    by = {}
    for text, who, path in clips: by.setdefault(who, []).append((text, path))
    mapping = {}
    for who, items in by.items():
        n, buf, pos = 0, [], 0.0
        def flush():
            nonlocal n, buf, pos
            if not buf: return
            pcm = np.concatenate(buf)
            name = f'{out_dir}/{who}-{n}.mp3'
            with tempfile.TemporaryDirectory() as d:
                w = os.path.join(d, 'x.wav'); sf.write(w, pcm, SR)
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ar', '24000', '-ac', '1', '-b:a', '56k', name], check=True)
            # name each file by its content, so a browser never plays an old cached copy against new timings
            hx = hashlib.md5(open(name, 'rb').read()).hexdigest()[:8]
            final = f'{out_dir}/{who}-{n}-{hx}.mp3'; os.replace(name, final)
            for v in mapping.values():
                if v['a'][0] == name: v['a'][0] = final
            n += 1; buf = []; pos = 0.0
        for text, path in items:
            a, sr = sf.read(path, dtype='float32')
            if pos > CHUNK: flush()
            key = text if text not in mapping else who + '|' + text
            mapping[key] = {'who': who, 'a': [f'{out_dir}/{who}-{n}.mp3', round(pos, 3), round(len(a) / SR, 3)]}
            buf.append(a); buf.append(np.zeros(int(SR * GAP), np.float32)); pos += len(a) / SR + GAP
        flush()
    with open(f'js/data/voice-{ep}.js', 'w') as f:
        f.write('// Recorded voices (Kokoro), made by tools/voices.py. (c) 2026 Aristotle. All rights reserved.\n')
        f.write('export const CLIPS = ' + json.dumps(mapping, indent=0, ensure_ascii=False) + ';\n')
    print(len(mapping), 'clips mapped')

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'ep1')
