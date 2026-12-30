"""English -> Devanagari spelling, the way Hindi papers write English words (कोर्ट, सेक्शन, मजिस्ट्रेट).
Hindi voices then read real Hindi phonemes, so the accent is Indian and the rhythm is natural Hindi rhythm."""
import re
C = {'tʃ': 'च', 'dʒ': 'ज', 'ʧ': 'च', 'ʤ': 'ज', 'p': 'प', 'b': 'ब', 't': 'ट', 'd': 'ड', 'ɾ': 'ट', 'k': 'क', 'ɡ': 'ग', 'g': 'ग',
     'f': 'फ़', 'v': 'व', 'w': 'व', 's': 'स', 'z': 'ज़', 'ʃ': 'श', 'ʒ': 'ज़', 'h': 'ह', 'm': 'म', 'n': 'न', 'ŋ': 'ङ', 'l': 'ल', 'ɫ': 'ल',
     'ɹ': 'र', 'r': 'र', 'j': 'य', 'θ': 'थ', 'ð': 'द', 'x': 'ख़', 'ʔ': ''}
V = {'aɪ': ('आइ', 'ाइ'), 'aʊ': ('आउ', 'ाउ'), 'ɔɪ': ('ऑय', 'ॉय'), 'eɪ': ('ए', 'े'), 'oʊ': ('ओ', 'ो'), 'əʊ': ('ओ', 'ो'),
     'ɪə': ('इअ', 'िअ'), 'iə': ('इअ', 'िअ'), 'ʊə': ('उअ', 'ुअ'), 'eə': ('ए', 'े'),
     'iː': ('ई', 'ी'), 'uː': ('ऊ', 'ू'), 'ɑː': ('आ', 'ा'), 'ɔː': ('ऑ', 'ॉ'), 'ɜː': ('अ', ''), 'aː': ('आ', 'ा'),
     'ə': ('अ', ''), 'ʌ': ('अ', ''), 'ɐ': ('अ', ''), 'a': ('ऐ', 'ै'), 'æ': ('ऐ', 'ै'), 'ɑ': ('आ', 'ा'), 'ɪ': ('इ', 'ि'), 'ᵻ': ('इ', 'ि'),
     'i': ('ई', 'ी'), 'ʊ': ('उ', 'ु'), 'u': ('ऊ', 'ू'), 'ɛ': ('ए', 'े'), 'e': ('ए', 'े'), 'ɔ': ('ऑ', 'ॉ'), 'ɒ': ('ऑ', 'ॉ'), 'o': ('ओ', 'ो')}
VK = sorted(V, key=len, reverse=True); CK = sorted(C, key=len, reverse=True)
def units(p):
    p = re.sub(r'[ˈˌ]', '', p).replace('ɚɹ', 'əɹ').replace('ɚ', 'əɹ').replace('ɝ', 'ɜː').replace('ɜː', 'ɜ').replace('ɜ', 'ɜː')
    p = re.sub(r'ɜː(?!ɹ)', 'ɜːɹ', p)
    p = re.sub(r'ɔːɹ|ɔɹ|oːɹ|oɹ', 'oʊɹ', p)       # court, report: कोर्ट, रिपोर्ट
    u, i = [], 0
    while i < len(p):
        for v in VK:
            if p.startswith(v, i): u.append(('V', v)); i += len(v); break
        else:
            for c in CK:
                if p.startswith(c, i):
                    if C[c]: u.append(('C', c))
                    i += len(c); break
            else: i += 1
    return u
def ipa_to_deva(p):
    u = units(p); out = ''
    for n, (t, x) in enumerate(u):
        nxt = u[n + 1] if n + 1 < len(u) else None
        if t == 'C':
            ch = C[x]
            if x == 'ŋ' and nxt and nxt[0] == 'C' and nxt[1] in ('k', 'ɡ', 'g'): out += 'ं'; continue
            out += ch
            if nxt and nxt[0] == 'C': out += '्'
        else:
            prevC = n > 0 and u[n - 1][0] == 'C' and not (u[n - 1][1] == 'ŋ' and False)
            ind, mat = V[x]
            if x in ('ə', 'ʌ', 'ɐ') and nxt is None: ind, mat = 'आ', 'ा'   # data, sofa: final a sound
            out += mat if prevC else ind
    return out
SMALL = {'the': 'द', 'a': 'अ', 'an': 'ऐन', 'to': 'टु', 'of': 'ऑफ़', 'and': 'ऐंड', 'for': 'फ़ॉर', 'is': 'इज़', 'in': 'इन', 'on': 'ऑन',
         'it': 'इट', 'at': 'ऐट', 'by': 'बाइ', 'or': 'ऑर', 'be': 'बी', 'as': 'ऐज़', 'are': 'आर', 'was': 'वॉज़', 'his': 'हिज़', 'he': 'ही',
         'we': 'वी', 'you': 'यू', 'your': 'योर', 'my': 'माइ', 'not': 'नॉट', 'no': 'नो', 'can': 'कैन', 'that': 'दैट', 'this': 'दिस'}
LONG = ('ɔː', 'ɑː', 'ɜː', 'ɪə', 'eə', 'ʊə')
LEX = {'police': 'पुलिस', 'magistrate': 'मजिस्ट्रेट', 'magistrates': 'मजिस्ट्रेट्स', 'class': 'क्लास', 'procedure': 'प्रोसीजर', 'evidence': 'एविडेंस',
       'offence': 'ऑफ़ेंस', 'offences': 'ऑफ़ेंसेज़', 'session': 'सेशन', 'sessions': 'सेशन्स', 'judgment': 'जजमेंट', 'cognizance': 'कॉग्निज़ेंस',
       'superintendent': 'सुपरिंटेंडेंट', 'inspector': 'इंस्पेक्टर', 'lord': 'लॉर्ड', 'sir': 'सर', 'madam': 'मैडम', 'code': 'कोड', 'act': 'ऐक्ट',
       'section': 'सेक्शन', 'sections': 'सेक्शन्स', 'court': 'कोर्ट', 'courts': 'कोर्ट्स', 'high': 'हाई', 'case': 'केस', 'bail': 'बेल',
       'fir': 'एफ़आईआर', 'objection': 'ऑब्जेक्शन', 'sustained': 'सस्टेन्ड', 'overruled': 'ओवररूल्ड', 'honour': 'ऑनर', 'kaagaz': 'कागज़'}
def english_word(tok, w):
    lw = w.lower()
    if lw in SMALL: return SMALL[lw]
    if lw in LEX: return LEX[lw]
    p = re.sub(r'[ˈˌ]', '', tok.phonemize(w, 'en-gb').strip())
    if re.search(r'en(t|ce|ces|ts|tly)$', lw): p = re.sub(r'ə(n[ts]+)$', r'ɛ\1', p)
    # British vowels are closest to Indian English, but India says the r: put each silent r back after its vowel
    rpos = [m.end() / len(lw) for m in re.finditer(r'r+(?![aeiouyr])', lw)] + ([1.0] if re.search(r'[^r]re$', lw) else [])
    toks = re.findall(r'ɔː|ɑː|ɜː|ɪə|eə|ʊə|.', p)
    cand = [n for n, t in enumerate(toks) if (t in LONG or (t == 'ə' and (n == len(toks) - 1 or toks[n + 1] not in 'aeiouɪʊɛæɒʌəɔ')))
            and not (n + 1 < len(toks) and toks[n + 1] == 'ɹ')]
    # give each silent r to the vowel at about the same place in the word as the r in the spelling
    used = set()
    for f in rpos:
        best = min((n for n in cand if n not in used), key=lambda n: abs((n + 1) / len(toks) - f), default=None)
        if best is not None: used.add(best); toks[best] = toks[best] + 'ɹ'
    out = ''.join(toks)
    d = ipa_to_deva(out)
    return re.sub('ङ$', 'ंग', d)
