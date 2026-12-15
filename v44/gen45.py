import json,subprocess,os,re,sys
os.chdir('/home/claude/northbound-video-export/v44')
SP='/tmp/claude-0/-home-claude/869135d7-03c2-56b1-a2b0-73f760b06d06/scratchpad/'
src=open('scenes45_maps.js').read()
MAPS={}
for l in src.split('\n'):
  m=re.match(r"S\('((?:[^'\\]|\\.)*)',\[(?!30,52,4,4)",l)
  if m: MAPS[m.group(1).replace("\\'","'")]=l
HEAD='\n'.join(l for l in src.split('\n') if not l.startswith('S('))
LEN={}
for f in os.listdir('../foot/nb26'):
  if f.endswith('.mp4'): LEN[f[:-4]]=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','../foot/nb26/'+f]))
DUR={}
try:
  for a,b,k,ph,c in json.load(open('tl.json'))['SH']: DUR[ph]=b-a
except Exception: pass
END={};USE={};END2={};LATE=[False]
BAD=set()
POOL=[k for k in LEN if re.match(r'[a-z]+',k).group(0) in ('wp','fn','fw','nm','tk','sz','lf','ak','an','ga','kr','ms')]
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
  print('NOCLIP',ph,file=sys.stderr);k=max([k for k in POOL],key=lambda k:LEN[k]-USE.get(k,0)*99);USE[k]=USE.get(k,0)+1;return k,0.1
def q(p): return "'"+p.replace("'","\\'")+"'"
WH=",{sx:[[0,'whoosh_long',-20]]}"
CAP={}
CAPS={'ga': 'Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina', 'lh': 'Lighthouse island, Finland (illustrative), 2013 · Visit Finland', 'ap': 'Finnish archipelago (illustrative), 2014 · Visit Finland', 'ka': 'Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD', 'kb': 'Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD', 'kc': 'Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD', 'co': 'Russian military construction (archive), 2021 · Russian MoD', 'en': 'Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD', 'cm': 'Russian military construction (archive), 2020 · Russian MoD', 'bg': 'Russian sea border guards, Baltiysk (illustrative), 2019 · Serebryany Osetr', 'pm': 'Primorsk oil terminal (archive), 2018 · Transneft TV', 'ul': 'Ust-Luga port (archive), 2016 · Ust-Luga Company', 'sp': 'St Petersburg sea port (archive), 2018 · Sea Port of St Petersburg', 'fb': 'Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard', 'kr': 'Kronstadt, Gulf of Finland (archive), 2020 · Russian MoD', 'wp': 'Russian warships, Gulf of Finland (archive), 2018 · Russian MoD', 'ms': 'Baltic Fleet minesweepers, Gulf of Finland (archive), 2021 · Russian MoD', 'fn': 'Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces', 'fw': 'Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces', 'es': 'Estonian Navy with USS Porter, Baltic Sea, 2023 · Estonian Defence Forces', 'nf': 'Finland joins NATO, Brussels, 4 Apr 2023 · NATO', 'np': 'NATO undersea patrols, Baltic Sea, 2025 · NATO', 'nm': 'NATO mine-countermeasure group, Baltic (archive), 2020 · NATO MARCOM', 'tk': 'Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD', 'sz': 'Russian special forces, Leningrad region (archive), 2021 · Russian MoD', 'lf': 'Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD', 'tc': 'Russian tank crews, Leningrad region (archive), 2021 · Russian MoD', 'rl': 'Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD', 'am': 'Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD', 'ni': 'Naval infantry artillery, Murmansk region (archive), 2022 · Russian MoD', 'ak': 'Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD', 'an': 'Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD', 'vb': 'Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard', 'fe': 'Border fence construction, Imatra, Finland, 2023 · Shanghai Eye', 'fc': 'Finland–Russia border fence, Sep 2026 · euronews', 'rs': 'Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces', 'ld': 'Finnish local defence exercise, Mar 2026 · Finnish Defence Forces', 'kh': 'Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces', 'hc': 'Helsinki (archive), 2016 · City of Helsinki', 'tp': 'Toompea, Tallinn (archive), 2015 · Riigikogu', 'sa': 'Copernicus Sentinel-1 satellite (illustrative), 2024 · ESA', 'sb': 'Sentinel-1 radar imaging (illustrative), 2024 · ESA', 'ww': 'Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF', 'wl': 'Siege of Leningrad (archive), 1942 · CSDF'}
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
  return (TM[j] if j is not None else 658.44)-TM[i]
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
    t0_=TM[tp[n]] if tp[n] is not None else None
    for q_ in range(1,n_):
      if t0_ is None: mid=i+(j-i)*q_//n_;parts.append(' '.join(SCRIPT[mid:mid+3]).replace('"',''));continue
      want=t0_+d*q_/n_;k_=min(range(tp[n]+1,min(len(TM),tp[n]+60)),key=lambda z:abs(TM[z]-want))
      parts.append(' '.join(TT[k_:k_+3]))
    DUR[ph]=d/n_+0.2
    emitB(ph,c,extra,wh)
    for p2 in parts: DUR[p2]=d/n_+0.2;emitB(p2,FAM(c0) if c0 else '',None,False)
  else: emitB(ph,c,extra,wh)
print('unused maps',list(MAPS.keys()))
V='Object.assign(V,{'+','.join("%s:['foot/nb26/%s.mp4',%s]"%(k,k,q(c)) for k,c in CAP.items())+'});\n'
open('scenes45.js','w').write(HEAD+'\n'+V+'\n'.join(OUT)+'\n')
for n,e in enumerate(ENT):
  if e[0]!='P' and (tp[n] is None or pos[n] is None): print('UNANCHORED',e[0],e[1][:50],tp[n],pos[n])
