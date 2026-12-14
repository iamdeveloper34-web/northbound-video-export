import re,json
src=open('scenes45_maps.js').read()
d=json.load(open('tl.json'));TT,TM=json.load(open('tm.json'))
st={ph:a for a,b,k,ph,c in d['SH']}
lines=src.split('\n');P=[]
for l in lines:
    m=re.match(r"S\('((?:[^'\\]|\\.)*)'",l)
    if m:P.append(m.group(1).replace("\\'","'"))
out=[];mi=0;TERMS={}
for l in lines:
    out.append(l)
    m=re.match(r"S\('((?:[^'\\]|\\.)*)'",l)
    if not m: continue
    a=st[P[mi]];mi+=1;later=[st[p] for p in P if st[p]>a+0.01];nxt=min(later) if later else d['END']
    if nxt-a<=10.5: continue
    # end at first word after a+7 that follows a pause (sentence-ish), else a+9
    k=next(x for x in range(len(TM)) if TM[x]>=a+8)
    best=None
    for x in range(k,len(TM)):
        if TM[x]>a+10.5: break
        if x>0 and TM[x]-TM[x-1]>0.45: best=x;break
    if best is None: best=next(x for x in range(len(TM)) if TM[x]>=a+9.5)
    def first(seq):
        n=len(seq)
        for y in range(len(TT)-n+1):
            if TT[y:y+n]==seq: return y
    w=None
    for x in range(best,best+6):
        for n in (5,7,9):
            if first(TT[x:x+n])==x: w=' '.join(TT[x:x+n]);break
        if w: break
    w=w.replace("'","\\'")
    TERMS[P[mi-1]]=w.replace("\\'","'")
json.dump(TERMS,open('terms.json','w'),indent=0)
