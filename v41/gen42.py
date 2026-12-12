import json,subprocess,os,re,sys
os.chdir('/home/claude/northbound-video-export/v41')
SP='/tmp/claude-0/-home-claude/869135d7-03c2-56b1-a2b0-73f760b06d06/scratchpad/'
src=open('scenes42_maps.js').read()
MAPS={}
for l in src.split('\n'):
  m=re.match(r"S\('((?:[^'\\]|\\.)*)',\[(?!30,52,4,4)",l)
  if m: MAPS[m.group(1).replace("\\'","'")]=l
HEAD='\n'.join(l for l in src.split('\n') if not l.startswith('S('))
LEN={}
for f in os.listdir('../foot/nb23'):
  if f.endswith('.mp4'): LEN[f[:-4]]=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','../foot/nb23/'+f]))
DUR={}
try:
  for a,b,k,ph,c in json.load(open('tl.json'))['SH']: DUR[ph]=b-a
except Exception: pass
END={};USE={};END2={};LATE=[False]
BAD=set()
POOL=[k for k in LEN if not k.startswith(('pu','pt','zt','ev','sn','pl'))]
FAM=lambda c:'|'.join(sorted([k for k in LEN if re.match(r'[a-z]+',k).group(0)==re.match(r'[a-z]+',c).group(0)],key=lambda k:-LEN[k]))
def pick(ph,cands):
  d=DUR.get(ph,4)+0.12
  rest=sorted([k for k in POOL if LATE[0] or not k.startswith(('xcap','xec'))],key=lambda k:-(LEN[k]-END.get(k,0.1)))
  fam=FAM(cands.split('|')[0]).split('|') if cands.split('|')[0] in LEN else []
  for k in cands.split('|')+fam+rest:
    if k not in LEN or k in BAD: continue
    e=END.get(k,0.1)
    if LEN[k]-e>=d+0.05: END[k]=e+d+0.2;return k,round(e,2)
  for k in cands.split('|')+rest:
    if k not in LEN: continue
    e=END2.get(k,0.1)
    if LEN[k]-e>=d+0.05: END2[k]=e+d+0.2;return k,round(e,2)
  print('NOCLIP',ph,file=sys.stderr);k=max([k for k in POOL if LATE[0] or not k.startswith(('xcap','xec'))],key=lambda k:LEN[k]-USE.get(k,0)*99);USE[k]=USE.get(k,0)+1;return k,0.1
def q(p): return "'"+p.replace("'","\\'")+"'"
WH=",{sx:[[0,'whoosh_long',-20]]}"
CAP={}
CAPS={'vl':'Vladimir region, 11 Dec 2026 · Exilenova+ (Telegram)','ap':'Vnukovo airport, 11 Dec 2026 · Instagram user via monitoring','ul':'Ust-Luga, 12 Dec 2026 · Exilenova+ (Telegram)','kp':'Kyiv, 11 Dec 2026 · Pika (monitoring)','ki':'Kyiv, 11 Dec 2026 · The Kyiv Independent','un':'Kyiv, 11 Dec 2026 · UA.News','uk':'Kyiv, 11 Dec 2026 · Ukrinform','pp':'Kyiv, 11 Dec 2026 · Ukrinform','kt':'Kyiv, 11 Dec 2026 · Kyiv24','bd':'Polish border (archive, June 2026) · Polish Border Guard','ky':'Kyiv · Kyiv City Administration','pu':'Human Rights Council meeting, 11 Dec 2026 · kremlin.ru','pt':'Human Rights Council meeting, 11 Dec 2026 · kremlin.ru','pw':'Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU','zt':'Evening address, 11 Dec 2026 · Office of the President of Ukraine','sn':'U.S. Senate, 11 Dec 2026 · APT (monitoring)','ev':'Ursula von der Leyen, Nov 2026 · © European Union','zb':'Zaporizhzhia, 11 Dec 2026 · National Police of Ukraine','zm':'Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine','zo':'Zaporizhzhia, 11 Dec 2026 · Zaporizhzhia Regional Military Administration','xcap':'U.S. Capitol (archive) · DVIDS','xcapb':'U.S. Capitol (archive) · DVIDS','xec':'European Commission, Brussels (archive) · © European Union','yna':'Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine','ydr':'Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'}
def cap(k):
  if k in CAPS: return CAPS[k]
  return CAPS[re.match(r'[a-z]+',k).group(0)]
OUT=[];ENT=[]
def B(ph,c,extra=None,wh=False): ENT.append(('B',ph,c,extra,wh))
def ST(ph,img,capt,extra=''): ENT.append(('X',ph,"S(%s,[30,50,4,4],(t,l,s)=>{bg(1);still('%s',t,s,%s);%s});"%(q(ph),img,q(capt),extra)))
def C(ph,img,ph_,flag,name,role,col,srcs): ENT.append(('X',ph,"S(%s,[30,50,4,4],(t,l,s)=>stmt('%s',%s,%s,%s,%s,t,s,C.%s,{src:%s}));"%(q(ph),img,("'"+ph_+"'") if ph_ else 'null',("'"+flag+"'") if flag else 'null',q(name),q(role),col,q(srcs))))
def M(ph): ENT.append(('X',ph,MAPS.pop(ph)))
def emitB(ph,c,extra,wh):
  k,ss=pick(ph,c);CAP[k]=cap(k)
  f="(t,l,s)=>{dim(.08);"+(extra or '')+"}"
  OUT.append("B(%s,'%s',%s,%s%s);"%(q(ph),k,ss,f,WH if wh else ''))
def T(s): return "tag(%s,t,s.t0,C.amber);"%q(s)
def CH(s,col='C.red',d=.4): return "chip(%s,0,330,t,s.t0+%s,%s);"%(q(s),d,col)
VSAT='VSAT · State Border Guard Service of Lithuania'
exec(open('seq42.py').read())
SCRIPT=open('script40_vo.txt').read().split()
def nrm(w): return re.sub(r"[^a-z0-9']","",w.lower().replace('\u2019',"'"))
NW=[nrm(w) for w in SCRIPT]
def findw(ph,start):
  q_=[nrm(w) for w in ph.split() if nrm(w)]
  for i in range(start,len(NW)-len(q_)+1):
    if NW[i:i+len(q_)]==q_: return i
  return None
pos=[];p0=0
for e in ENT:
  i=findw(e[1],p0);pos.append(i)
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
  i=tfind(e[1],p1);tp.append(i)
  if i is not None: p1=i+1
def spdur(n):
  i=tp[n];j=next((tp[m] for m in range(n+1,len(ENT)) if tp[m] is not None),None)
  if i is None: return 4
  return (TM[j] if j is not None else 687.7)-TM[i]
for n,e in enumerate(ENT):
  if e[0]=='B': DUR[e[1]]=spdur(n)
for n,e in enumerate(ENT):
  if e[1].startswith('Step back from the front line'): LATE[0]=True
  if e[0]!='B': OUT.append(e[2]);continue
  _,ph,c,extra,wh=e;d=DUR.get(ph,4);c0=c.split('|')[0];L=LEN.get(c0,0)-END.get(c0,0.1)
  i=pos[n];j=next((pos[m] for m in range(n+1,len(ENT)) if pos[m] is not None),None)
  if d>max(L,3.0)+0.1 and d>3.8 and i is not None and j is not None and j-i>=6:
    mid=i+(j-i)//2;ph2=' '.join(SCRIPT[mid:mid+4]).replace('"','')
    DUR[ph]=d/2+0.3;DUR[ph2]=d/2+0.3
    emitB(ph,c,extra,wh);emitB(ph2,FAM(c0),None,False)
  else: emitB(ph,c,extra,wh)
print('unused maps',list(MAPS.keys()))
V='Object.assign(V,{'+','.join("%s:['foot/nb23/%s.mp4',%s]"%(k,k,q(c)) for k,c in CAP.items())+'});\n'
open('scenes42.js','w').write(HEAD+'\n'+V+'\n'.join(OUT)+'\n')
