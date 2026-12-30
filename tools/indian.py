"""Indian English for Kokoro: English words are phonemized as American English (rhotic) and then given Indian English
sounds (retroflex t and d, dental th, tapped r, pure e and o vowels, v for w); Indian names and Hindi words are
phonemized from Devanagari with espeak's Hindi voice. (c) 2026 Aristotle. All rights reserved."""
import re
NAMES = {
 'Kaagaz': 'कागज़', 'Meera': 'मीरा', 'Vidhi': 'विधि', 'Deshmukh': 'देशमुख', 'Sawant': 'सावंत', 'Pawar': 'पवार', 'Shirke': 'शिर्के',
 'Sunita': 'सुनीता', 'Joshi': 'जोशी', 'Anand': 'आनंद', 'Rao': 'राव', 'Asha': 'आशा', 'Patil': 'पाटिल', 'Munna': 'मुन्ना', 'Pakya': 'पक्या',
 'Kulkarni': 'कुलकर्णी', 'Mumbai': 'मुंबई', 'Bhandari': 'भंडारी', 'Sahyadri': 'सह्याद्री', 'Lalita': 'ललिता', 'Kumari': 'कुमारी',
 'Sakiri': 'सकीरी', 'Vasu': 'वासु', 'Parvinder': 'परविंदर', 'Singh': 'सिंह', 'Ramdas': 'रामदास', 'Vinubhai': 'विनुभाई', 'Haribhai': 'हरिभाई',
 'Malaviya': 'मालवीय', 'Gurmit': 'गुरमीत', 'Gurmeet': 'गुरमीत', 'Thulia': 'थुलिया', 'Kali': 'काली', 'Madhu': 'मधु', 'Limaye': 'लिमये',
 'Pandurang': 'पांडुरंग', 'Chandrakant': 'चंद्रकांत', 'Mhatre': 'म्हात्रे', 'Shinde': 'शिंदे', 'Ravi': 'रवि', 'Sanhita': 'संहिता',
 'Nagarik': 'नागरिक', 'Suraksha': 'सुरक्षा', 'Bharatiya': 'भारतीय', 'Nyaya': 'न्याय', 'Sakshya': 'साक्ष्य', 'Adhiniyam': 'अधिनियम',
 'lakh': 'लाख', 'lakhs': 'लाख', 'crore': 'करोड़', 'crores': 'करोड़', 'Fernandes': 'फर्नांडिस', 'Bhajan': 'भजन', 'Lal': 'लाल',
 'Priyanka': 'प्रियंका', 'Srivastava': 'श्रीवास्तव', 'Antony': 'एंटनी', 'Wasson': 'वासन', 'Radha': 'राधा', 'Kishan': 'किशन',
 'Worli': 'वरली', 'Bandra': 'बांद्रा', 'Dadar': 'दादर', 'Andheri': 'अंधेरी', 'Thane': 'ठाणे', 'Pune': 'पुणे', 'Nashik': 'नाशिक',
 'Inspector': None,
}
NAMES = {k: v for k, v in NAMES.items() if v}
def indianize(p):
    p = p.replace('tʃ', 'ʧ').replace('dʒ', 'ʤ')
    p = re.sub(r't(?!ʃ)', 'ʈ', p); p = re.sub(r'd(?!ʒ)', 'ɖ', p)
    p = p.replace('θ', 'tʰ').replace('ð', 'd')
    p = p.replace('ɚ', 'əɾ').replace('ɝ', 'əɾ').replace('ɹ', 'ɾ').replace('ɾɾ', 'ɾ')
    p = p.replace('əʊ', 'oː').replace('oʊ', 'oː').replace('eɪ', 'eː').replace('æ', 'a').replace('ɐ', 'ə').replace('ᵻ', 'ɪ').replace('ɒ', 'ɔ')
    p = p.replace('w', 'ʋ').replace('v', 'ʋ').replace('ʌ', 'ə')
    return p
_cache = {}
def word(tok, w):
    if w in _cache: return _cache[w]
    gb = tok.phonemize(w, 'en-gb').strip(); us = tok.phonemize(w, 'en-us').strip()
    rus = sum(us.count(c) for c in 'ɹɚɝ'); rgb = gb.count('ɹ')
    out = indianize(us if rus > rgb else gb)
    if 'r' in w.lower() and 'ɾ' not in out:  # Indian English says the r: first, term, here
        out = re.sub(r'(ɜː|ɑː|ɔː|ɪə|eə|ʊə)', lambda m: 'əɾ' if m.group(1) == 'ɜː' else m.group(1) + 'ɾ', out, count=1)
    _cache[w] = out; return out
SMALL = {'a': 'ə', 'A': 'ə', 'an': 'ən', 'the': 'də', 'The': 'də', 'to': 'ʈuː', 'of': 'ɔf', 'and': 'ənɖ', 'for': 'fɔːɾ'}
TOKS = re.compile(r"[A-Za-z][A-Za-z'-]*|\d+|[.,!?;:]|\S")
def phonemes_old(tok, text):
    out = []
    for m in TOKS.finditer(text):
        w = m.group(0)
        if w in '.,!?;:': out.append(w); continue
        if w in NAMES: out.append(' ' + tok.phonemize(NAMES[w], 'hi').strip()); continue
        if w in SMALL: out.append(' ' + SMALL[w]); continue
        if not re.match(r'[A-Za-z0-9]', w): continue
        out.append(' ' + word(tok, w))
    return ''.join(out).strip()

# v5: English is written in Devanagari the way Hindi papers write English words (कोर्ट, सेक्शन, मजिस्ट्रेट), then read with
# espeak's Hindi rules. The Hindi voices were trained on exactly these sounds and this rhythm, so they speak natural
# Indian English instead of forcing English sounds and English stress through a Hindi voice (which sounded tonal).
from deva import english_word
TOKS2 = re.compile(r"[A-Za-z][A-Za-z']*|\d+|[.,!?;:]|-|\S")
def to_deva(tok, text):
    out = []
    for m in TOKS2.finditer(text):
        w = m.group(0)
        if w in '.,!?;:': out.append(w); continue
        if w == '-': continue
        if w in NAMES: out.append(' ' + NAMES[w]); continue
        if re.match(r"[A-Za-z]", w):
            base = re.sub(r"'s$", '', w).replace("'", '')
            d = english_word(tok, base)
            if re.search(r"'s$", w): d += 'ज़'
            out.append(' ' + d)
    return ''.join(out).strip()
def phonemes(tok, text):
    return tok.phonemize(to_deva(tok, text), 'hi').strip()
