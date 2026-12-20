import json, re, sys, difflib, subprocess
# usage: python3 anch30.py  (run inside v30) -> writes anch.json + anch.js
NUM = {'zero':0,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,
       'thirteen':13,'fourteen':14,'fifteen':15,'sixteen':16,'seventeen':17,'eighteen':18,'nineteen':19,'twenty':20,'thirty':30,
       'forty':40,'fifty':50,'sixty':60,'seventy':70,'eighty':80,'ninety':90}

def norm(w):
    w = w.lower().replace('’', "'")
    w = re.sub(r"[^a-z0-9'%-]", '', w)
    return w.strip("'-")

def toks(text):
    out = []
    for m in re.finditer(r"\S+", text):
        raw = m.group(0)
        for p in re.split(r'-', raw) if re.match(r'^[A-Za-z]+-[A-Za-z]+', raw) else [raw]:
            n = norm(p)
            if n: out.append((n, m.start(), raw))
    return out

script = open('script40_vo.txt').read()
ST = toks(script)
W = json.load(open('asr.json'))
AT = []
for w, a, b in W:
    for p in re.split(r'-', w):
        n = norm(p)
        if n: AT.append((n, a, b))

sm = difflib.SequenceMatcher(None, [t[0] for t in ST], [t[0] for t in AT], autojunk=False)
tm = [None] * len(ST)
for i, j, n in sm.get_matching_blocks():
    for k in range(n):
        tm[i + k] = AT[j + k][1]
# interpolate gaps
known = [i for i, v in enumerate(tm) if v is not None]
for i in range(len(tm)):
    if tm[i] is None:
        prev = max([k for k in known if k < i], default=None)
        nxt = min([k for k in known if k > i], default=None)
        if prev is None: tm[i] = tm[nxt]
        elif nxt is None: tm[i] = tm[prev] + 0.3 * (i - prev)
        else: tm[i] = tm[prev] + (tm[nxt] - tm[prev]) * (i - prev) / (nxt - prev)
tm[0]=0.0
print('matched', len(known), 'of', len(ST))

_TT=[t[0] for t in ST]
for _ph,_t in [('the destruction of the two thousand strong',18.92),('putin listens',34.77),('and moreover on a territory',47.01),('he was right about one thing',59.26),('we made the decision not',343.72),('part one was the bait',356.64),('so the russians think',637.42),('think about what that means',651.62),('as noted by the supreme',764.5),("that's the claim",777.05)]:
  _w=_ph.split()
  for _k in range(len(_TT)):
    if _TT[_k:_k+len(_w)]==_w:
      tm[_k]=_t
      _j=_k+1
      while _j<len(tm) and tm[_j]<_t: tm[_j]=_t+0.01*(_j-_k); _j+=1
      break
  else: print('NOFIX',_ph)
json.dump([[t[0] for t in ST],tm],open('tm.json','w'))
# sentence starts
SS = [round(tm[0], 3)]
for i in range(1, len(ST)):
    if re.search(r'[.?!:]["”]?$', ST[i - 1][2]):
        SS.append(round(tm[i], 3))

body = open('body45.js').read()
phr_seq = re.findall(r"^\s*[SBF]\('((?:[^'\\]|\\.)+)'", body, re.M)
phr_at = re.findall(r"at\('((?:[^'\\]|\\.)+)'\)", body)
low = [t[0] for t in ST]

def find(ph, start=0):
    q = [norm(x) for x in re.split(r"\s+|(?<=[A-Za-z])-(?=[A-Za-z])", ph.replace("\\'", "'")) if norm(x)]
    for i in range(start, len(low) - len(q) + 1):
        if low[i:i + len(q)] == q: return i
    return None

A = {}; miss = []; pos = 0
for ph in phr_seq:
    k = ph.replace("\\'", "'")
    i = find(ph, pos)
    if i is None: i = find(ph, 0)
    if i is None: miss.append(k); continue
    A[k] = round(tm[i], 3); pos = i + 1
for ph in phr_at:
    k = ph.replace("\\'", "'")
    if k in A: continue
    i = find(ph, 0)
    if i is None: miss.append(k); continue
    A[k] = round(tm[i], 3)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'voice.mp3'], capture_output=True, text=True).stdout)
D = {'END': round(dur, 2), 'A': A, 'SS': SS}
json.dump(D, open('anch.json', 'w'))
open('anch.js', 'w').write('window.ANCH=' + json.dumps(D) + ';')
print('END', D['END'], 'anchors', len(A), 'missing', miss)
