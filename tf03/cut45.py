import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf03/raw/';O='/home/claude/northbound-video-export/foot/tf03/'
def F(p): return R+[f for f in os.listdir(R) if f.startswith(p)][0]
VE=(0.74,0.72,0.02,0.12)   # Vesti: drop top-right logo + bottom captions
LT=(0.86,0.66,0.07,0.07)    # LRT/LTV: drop top-right logo + lower thirds
TB=(1,0.80,0,0)            # drop bottom subtitles/lower third
AP=(0.84,0.84,0,0.16)      # AP logo top-right
TL=(0.88,0.88,0.12,0.12)   # top-left logo
CT=(0.84,0.70,0.08,0.13)   # vertical: drop top logo + bottom caption
L=[]
def A(code,src,starts,d,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
SB=(1,0.8,0,0)
LG=(0.86,0.86,0,0.14)
A('zr','c1_04',[36,85,134,282,306,331,798,823,847,872],4)
A('ze','c1_01',[175,190],4,'fill',(1,0.78,0,0))
A('zd','c1_01',[212],3.5,'fill',(1,0.78,0,0))
A('zs','c1_02',[57,18,25],3.5,'blur',(1,0.82,0,0))
A('zc','c1_03',[24,45,73],3.5,'blur',(1,0.82,0,0))
A('pg','p4_02',[39,45,81,95,102],3.5,'blur',(1,0.82,0,0))
A('pf','p4_04',[0.3,50,57],4,'fill',(1,0.8,0,0))
A('dg','c2_01',[32,36,145,22],3.5,'fill',SB)
A('dk','c2_02',[15,25,66,76,87,97],3.5)
A('cr','c2_03',[0.5,40,175],3.5)
A('ln','c3_02',[48,150,170,190,290,330,350],4)
A('ls','c3_01',[0.3,46,106,115,123,140],3.5,'fill',SB)
A('lp','c3_03',[69,76,83,89],3.5)
A('ld','c3_04',[3.5,34,46,50,56,59],3.5,'fill',SB)
A('ew','c4_05',[15,37,46,82,97,113,128],4)
A('es','c4_06',[10,15,24,33,42,47],4,'fill',LG)
A('kd','k1_01',[0.3,24.5],5)
A('kf','k1_01',[5,12,18],4)
A('kr','k2_01',[0.3,6,12],5.5)
A('ks','k2_03',[0],3.6)
A('kn','k3_01',[0.5,8,14],5)
A('kv','k3_03',[36,54],4)
A('hs','p2_01',[0.3,24,49,73,127,205,284,303,323],4)
A('hb','p2_02',[38,69,104,198,227,284,464,944],4)
A('ht','p2_03',[0.3,225,376,466,497,527],4)
A('ut','p1_01',[83,108,212,225],3.5,'fill',(1,0.78,0,0))
A('um','p1_02',[0.3,40,93,134],3.5,'fill',LG)
A('uv','p1_03',[9,17,28,38,44],4)
A('gr','b1_grossi_02',[300,700],4)
A('ad','b5_night',[9,13,27,31,52],3.5)
A('an','b5_air_defence_02',[0.5,5,30,51],4)
A('ch','b6_chornobyl_01',[95,116,757,31],4,'fill',LG)
A('lk','b3_likhachev',[301.5],3.5)
A('zl','p2_03',[165],3.5,'fill',(1,0.8,0,0))
A('cn','c1_04',[306],4)
A('hf','p2_02',[69.5],3.5,'fill',(0.85,0.72,0.15,0.1))
A('hg','p2_02',[946],3)
A('hc','p2_03',[468.5],3)
A('zq','c1_04',[40,44,90,95,138,142,238,262,287,291,336,656,680,754,803,827,851,876],3.5)
A('lq','c3_02',[56,60,155,175,180,195,200,295,300,335,340,355,358],3.5)
A('cq','c2_03',[5,10,68,96,123,150,205,232],3.5)
A('dq','c2_02',[20,30,40,71,81,92,102,129,150,165],3.5)
A('gq','c2_01',[5,50,60,155,160],3.5,'fill',SB)
A('cv','b6_chornobyl_01',[53,75,139,160,224,395,438,459,502,545,587,630,651,673,694,737],3.5,'fill',LG)
A('ex','c4_05',[20,25,52,57,62,67,72,88,105,120,135],4)
A('hq','p2_03',[75,498,505,530,535],3.5)
A('uq','p1_03',[1,5,13,22,32],3.5)
A('aq','b5_night',[34,38,45],3)
A('zw','c1_04',[456,460,652,684,750,758,780,790,830,855,860,880],3.2)
A('lw','c3_02',[85,90,100,105,115,120,135,140,160,165,185,205,215,225,235,240,280,285,315,320,345],3.2)
A('dw','c2_02',[45,50,55,60,108,112,118,124,133,140,145,155,170,175],3.2)
A('gw','c2_01',[26,30,40,44,52,56,150,165],3.2,'fill',SB)
A('pe','p4_01',[160,165,170,180,185,196,200],3.2,'fill',(1,0.78,0,0))
A('ey','c4_06',[52,57,62,66,71,76],3.2,'fill',LG)
A('kw','k1_01',[8,15,20,26],3.2)
A('cw','b6_chornobyl_02',[61,64,78,82],3.2,'fill',LG)
A('zx','o1_licence',[12.6,15.8,19.0],3,'fill',TL)
A('lv','o3_leavitt',[1,7],4)
A('zk','o4_zelensky',[1,9],4)
ONLY=set(sys.argv[1:])
def go(r):
  k,s,ss,d,m,c=r
  if ONLY and k not in ONLY: return
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f'[0:v]{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',F(s),'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],capture_output=True,text=True)
  if r.returncode: print(k,r.stderr[-200:])
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
print(len(L),'clips')
