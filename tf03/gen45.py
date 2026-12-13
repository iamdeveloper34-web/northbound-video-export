import json,subprocess,os,re,sys
os.chdir('/home/claude/northbound-video-export/tf03')
SP='/tmp/claude-0/-home-claude/869135d7-03c2-56b1-a2b0-73f760b06d06/scratchpad/'
src=open('scenes45_maps.js').read()
MAPS={}
for l in src.split('\n'):
  m=re.match(r"S\('((?:[^'\\]|\\.)*)',\[(?!30,52,4,4)",l)
  if m: MAPS[m.group(1).replace("\\'","'")]=l
HEAD='\n'.join(l for l in src.split('\n') if not l.startswith('S('))
LEN={}
for f in os.listdir('../foot/tf03'):
  if f.endswith('.mp4'): LEN[f[:-4]]=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','../foot/tf03/'+f]))
DUR={}
try:
  for a,b,k,ph,c in json.load(open('tl.json'))['SH']: DUR[ph]=b-a
except Exception: pass
END={};USE={};END2={};LATE=[False]
BAD=set()
POOL=[k for k in LEN if re.match(r'[a-z]+',k).group(0) in ('zr','zs')]
FAMS=lambda k:re.match(r'[a-z]+',k).group(0)
FAM=lambda c:'|'.join(sorted([k for k in LEN if re.match(r'[a-z]+',k).group(0)==re.match(r'[a-z]+',c).group(0)],key=lambda k:-LEN[k]))
def pick(ph,cands):
  d=DUR.get(ph,4)+0.12
  rest=sorted([k for k in POOL],key=lambda k:-(LEN[k]-END.get(k,0.1)))
  fam=FAM(cands.split('|')[0]).split('|') if cands.split('|')[0] in LEN else []
  for k in cands.split('|')+fam+rest:
    if k not in LEN or k in BAD: continue
    e=END.get(k,0.1)
    if LEN[k]-e>=d+0.05: END[k]=e+d+0.2;return k,round(e,2)
  for k in cands.split('|')+rest:
    if k not in LEN: continue
    e=END2.get(k,0.1)
    if LEN[k]-e>=d+0.05: END2[k]=e+d+0.2;return k,round(e,2)
  NEU=('zw','lw','dw','gw','pe','zr','zq','zs','zc','pg','pf','uv','uq','ut','um','dg','gq','dk','dq','cr','cq','ln','lq','ls','lp','ht','hq')
  for E in (END,END2):
    for k in sorted([k for k in LEN if re.match(r'[a-z]+',k).group(0) in NEU],key=lambda k:-(LEN[k]-E.get(k,0.1))):
      e=E.get(k,0.1)
      if LEN[k]-e>=d+0.05: E[k]=e+d+0.2;return k,round(e,2)
  print('NOCLIP',ph,file=sys.stderr);k=max([k for k in POOL],key=lambda k:LEN[k]-USE.get(k,0)*99);USE[k]=USE.get(k,0)+1;return k,0.1
def q(p): return "'"+p.replace("'","\\'")+"'"
WH=",{sx:[[0,'whoosh_long',-20]]}"
CAP={}
CAPS={'lv':'Karoline Leavitt, 19 Mar 2025 · The White House','zk':'Volodymyr Zelensky, 26 Apr 2026 · Office of the President of Ukraine','zx':'Zaporizhzhia NPP, 2026 · Rosatom TV','zw':'Zaporizhzhia NPP (2024) · Rosatom','lw':'Power line crews, Ukraine (illustrative) · Ukrenergo','dw':'Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom','gw':'Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom','pe':'Zaporizhzhia NPP, 1 Sep 2022 · IAEA','ey':'Enerhodar, winter 2018 (archive) · Media Centre Enerhodar','kw':'Flooding after Kakhovka dam breach, June 2023 · lachentyt (Telegram)','zq':'Zaporizhzhia NPP (2024) · Rosatom','lq':'750 kV line, Ukraine (illustrative) · Ukrenergo','cq':'NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom','dq':'Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom','gq':'South Ukraine NPP (illustrative) · Energoatom','cv':'Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP','ex':'Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)','hq':'Zaporizhzhia NPP · Energoatom','uq':'ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)','aq':'Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine','zr': 'Zaporizhzhia NPP (2024) · Rosatom', 'ze': 'Zaporizhzhia NPP, 1 Sep 2022 · IAEA', 'zd': 'Zaporizhzhia NPP, 1 Sep 2022 · IAEA', 'zs': 'Zaporizhzhia NPP, Feb 2024 · IAEA', 'zc': 'Zaporizhzhia NPP cooling tower, Sep 2024 · IAEA', 'pg': 'Zaporizhzhia NPP, June 2023 · IAEA', 'pf': 'IAEA team at Zaporizhzhia NPP (archive) · IAEA', 'dg': 'Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom', 'dk': 'Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom', 'cr': 'NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom', 'ln': '750 kV line, Ukraine (illustrative) · Ukrenergo', 'ls': 'Substation repairs, Nov 2024 (illustrative) · Ukrenergo', 'lp': 'Ukrainian grid (illustrative) · Ukrenergo', 'ld': 'Damaged substation, Sumy region, 2022 (illustrative) · Ukrenergo', 'ew': 'Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)', 'es': 'Enerhodar, winter 2018 (archive) · Media Centre Enerhodar', 'kd': 'Kakhovka dam, June 2023 · lachentyt (Telegram)', 'kf': 'Flooding after Kakhovka dam breach, June 2023 · lachentyt (Telegram)', 'kr': 'Drained Kakhovka reservoir, Aug 2023 · Andriy Yermak (Telegram)', 'ks': 'ZNPP cooling pond, June 2023 · Planet Labs via lachentyt', 'kn': 'ZNPP seen from Nikopol, Aug 2024 · Yevhen Yevtushenko (Telegram)', 'kv': 'Nikopol, shelling from across the river, July 2022 · Yevhen Yevtushenko (Telegram)', 'hs': 'Enerhodar & ZNPP, March 2022 · Energoatom', 'hb': 'Enerhodar & ZNPP, 2022 · Energoatom', 'hg': 'Zaporizhzhia NPP · Energoatom', 'ht': 'Zaporizhzhia NPP · Energoatom', 'hc': 'Power line works · Energoatom', 'ut': 'ZNPP turbine hall, 2019 (archive) · UTEM', 'um': 'ZNPP, 2018 (archive) · Media Centre Enerhodar', 'uv': 'ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)', 'gr': 'Rafael Grossi, Vienna, 18 Nov 2026 · IAEA', 'ad': 'Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine', 'an': 'NASAMS air defence, Nov 2026 · Air Command Center', 'ch': 'Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP', 'lk': 'Alexei Likhachev, Dec 2026 · Rosatom TV', 'zl': 'Volodymyr Zelensky (2025) · Energoatom', 'cn': 'Yuriy Chernichuk, ZNPP director (2024) · Rosatom'}
def cap(k):
  if k in CAPS: return CAPS[k]
  return CAPS[re.match(r'[a-z]+',k).group(0)]
OUT=[];ENT=[]
def B(ph,c,extra=None,wh=False): ENT.append(('B',ph,c,extra,wh))
def ST(ph,img,capt,extra=''): ENT.append(('X',ph,"S(%s,[30,50,4,4],(t,l,s)=>{bg(1);still('%s',t,s,%s);%s});"%(q(ph),img,q(capt),extra)))
def C(ph,img,ph_,flag,name,role,col,srcs): ENT.append(('X',ph,"S(%s,[30,50,4,4],(t,l,s)=>stmt('%s',%s,%s,%s,%s,t,s,C.%s,{src:%s}));"%(q(ph),img,("'"+ph_+"'") if ph_ else 'null',("'"+flag+"'") if flag else 'null',q(name),q(role),col,q(srcs))))
def P(fams): ENT.append(('P','',fams))
TERMS=json.load(open('terms.json'))
def M(ph):
  ENT.append(('X',ph,MAPS.pop(ph)))
  if ph in TERMS: ENT.append(('B',TERMS[ph],'',None,False))
def emitB(ph,c,extra,wh):
  k,ss=pick(ph,c);CAP[k]=cap(k)
  f="(t,l,s)=>{dim(.08);"+(extra or '')+"}"
  OUT.append("B(%s,'%s',%s,%s%s);"%(q(ph),k,ss,f,WH if wh else ''))
def T(s): return "tag(%s,t,s.t0,C.amber);"%q(s)
def CH(s,col='C.red',d=.4): return "chip(%s,0,330,t,s.t0+%s,%s);"%(q(s),d,col)
VSAT='VSAT · State Border Guard Service of Lithuania'
exec(open('seq45.py').read())
SCRIPT=open('script40_vo.txt').read().split()
TT0,TM0=json.load(open('tm.json'))
def tf0(ph,start):
  q_=[re.sub(r"[^a-z0-9'%-]","",w.lower()).strip("'-") for w in re.split(r"\s+|(?<=[A-Za-z])-(?=[A-Za-z])",ph.replace('"',''))]
  q_=[w for w in q_ if w]
  for i in range(start,len(TT0)-len(q_)+1):
    if TT0[i:i+len(q_)]==q_: return i
_E=[];_p=0
for n,e in enumerate(ENT):
  if e[0]=='P': _E.append(e);continue
  i=tf0(e[1],_p)
  if e[0]=='B' and e[2]=='' and n+1<len(ENT):
    nx_=next(x for x in ENT[n+1:] if x[0]!='P');j=tf0(nx_[1],_p)
    if i is None or j is None or i>=j: continue
  _E.append(e)
  if i is not None: _p=i+1
ENT[:]=_E
def nrm(w): return re.sub(r"[^a-z0-9']","",w.lower().replace('\u2019',"'"))
NW=[nrm(w) for w in SCRIPT]
def findw(ph,start):
  q_=[nrm(w) for w in ph.split() if nrm(w)]
  for i in range(start,len(NW)-len(q_)+1):
    if NW[i:i+len(q_)]==q_: return i
  return None
pos=[];p0=0
for e in ENT:
  i=findw(e[1],p0) if e[1] else None;pos.append(i)
  if i is not None: p0=i+1
FAM0=lambda c:'|'.join(sorted([k for k in LEN if re.match(r'[a-z]+',k).group(0)==re.match(r'[a-z]+',c).group(0)],key=lambda k:-LEN[k]))
TT,TM=json.load(open('tm.json'))
def tfind(ph,start):
  q_=[re.sub(r"[^a-z0-9'%-]","",w.lower()).strip("'-") for w in re.split(r"\s+|(?<=[A-Za-z])-(?=[A-Za-z])",ph.replace('"',''))]
  q_=[w for w in q_ if w]
  for i in range(start,len(TT)-len(q_)+1):
    if TT[i:i+len(q_)]==q_: return i
tp=[];p1=0
for e in ENT:
  i=tfind(e[1],p1) if e[1] else None;tp.append(i)
  if i is not None: p1=i+1
def spdur(n):
  i=tp[n];j=next((tp[m] for m in range(n+1,len(ENT)) if tp[m] is not None),None)
  if i is None: return 4
  return (TM[j] if j is not None else 1090.93)-TM[i]
for n,e in enumerate(ENT):
  if e[0]=='B': DUR[e[1]]=spdur(n)
for n,e in enumerate(ENT):
  if e[0]=='P': POOL[:]=[k for k in LEN if FAMS(k) in e[2].split('|')];continue
  if e[0]!='B': OUT.append(e[2]);continue
  _,ph,c,extra,wh=e;d=DUR.get(ph,4);c0=c.split('|')[0];L=LEN.get(c0,0)-END.get(c0,0.1)
  i=pos[n];j=next((pos[m] for m in range(n+1,len(ENT)) if pos[m] is not None),len(SCRIPT))
  if d>3.35 and i is not None and j is not None and j-i>=4:
    import math
    n_=max(2,min((j-i)//2,math.ceil(d/3.0)));parts=[]
    for q_ in range(1,n_):
      mid=i+(j-i)*q_//n_;parts.append(' '.join(SCRIPT[mid:mid+4]).replace('"',''))
    DUR[ph]=d/n_+0.3
    emitB(ph,c,extra,wh)
    for p2 in parts: DUR[p2]=d/n_+0.3;emitB(p2,FAM(c0) if c0 else '',None,False)
  else: emitB(ph,c,extra,wh)
print('unused maps',list(MAPS.keys()))
V='Object.assign(V,{'+','.join("%s:['foot/tf03/%s.mp4',%s]"%(k,k,q(c)) for k,c in CAP.items())+'});\n'
open('scenes45.js','w').write(HEAD+'\n'+V+'\n'.join(OUT)+'\n')
for n,e in enumerate(ENT):
  if e[0]!='P' and (tp[n] is None or pos[n] is None): print('UNANCHORED',e[0],e[1][:50],tp[n],pos[n])
