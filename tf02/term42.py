import re,json,sys
MIN=float(sys.argv[1]) if len(sys.argv)>1 else 7
src=open('scenes42_maps.js').read()
script=open('script40_vo.txt').read()
SS=json.load(open('anch.json'))['SS']
sents=[s.strip() for s in re.split(r'(?<=[.?!:])["”]?\s+',script) if s.strip()]
print(len(sents),len(SS),file=sys.stderr)
def idx(p):
    for i,s in enumerate(sents):
        if s.replace('"','').startswith(p.replace('"','')): return i
    for i,s in enumerate(sents):
        if p in s: return i
lines=src.split('\n');maps=[]
for l in lines:
    m=re.match(r"S\('((?:[^'\\]|\\.)*)'",l)
    if m: maps.append(idx(m.group(1).replace("\\'","'")))
out=[];mi=0
for l in lines:
    out.append(l)
    m=re.match(r"S\('((?:[^'\\]|\\.)*)'",l)
    if not m: continue
    i=maps[mi];nm=maps[mi+1] if mi+1<len(maps) else len(sents);mi+=1
    j=i+1
    while j<nm and j<len(SS) and SS[j]-SS[i]<MIN: j+=1
    TT,TM=json.load(open('tm.json'))
    if (j>=len(SS) or SS[j]-SS[i]>10.5):
        tt=SS[i]+8.5;k=next(x for x in range(len(TM)) if TM[x]>=tt)
        w=' '.join(TT[k:k+5]).replace("'","\\'")
        out.append("S('%s',[30,52,4,4],X);"%w);continue
    if j>=nm or j>=len(sents): continue
    w=' '.join(sents[j].replace('"','').split()[:5]).replace("'","\\'")
    out.append("S('%s',[30,52,4,4],X);"%w)
open('scenes42.js','w').write('\n'.join(out))
