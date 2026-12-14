import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb25/raw/';O='/home/claude/northbound-video-export/foot/nb25/'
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
MO=(0.88,0.88,0.12,0.12)
BR=(0.88,0.88,0,0)
TR=(0.88,0.88,0,0.12)   # logo top-right
A('il','a1_01',[1,5,9.5,14,18,22,26,30,34,51,60,64],3.8)
A('ld','a1_02',[8,13,20,26,31,37,47,60,65,77,86],3.8)
A('lb','a1_03',[2,8,12,17,24,29,34,39,45,50,57,61,66,72,77],3.8)
A('sn','a1_04',[5,8.5,12,16,19,22,29,35],3.5)
A('an','a2_01',[1,24,34,44,53,72,81,91,101,110,139],3.8)
A('ar','a2_02',[20,24,28,61,66],3.5)
A('ba','a3_01',[1,8,25,30,35,46,52,57,63,68,73],3.8)
A('kh','a3_02',[55,100,235,271,307,343,415,523,559],3.8)
A('qs','a4_01',[7,20,114,127,167],3.8,'fill',TL)
A('qn','a4_02',[14,63,72,92,140],3.8,'fill',TR)
A('qa','a4_03',[12.5],3,'fill',TR)
A('qe','a4_04',[0.5,45,60,153,175,186],3.8,'fill',TL)
A('pu','p1_putin',[14],3.5)
A('bp','p2_01',[43,62,79,94,111,128,145,162,179,214,231,248],3.8)
A('bk','p2_02',[4,13,21,29,38,46,63,71,79,88,96,106,113,121,130],3.8)
A('bs','p2_03',[1,7,12,17,22,26,46,50,58,64,69,73],3.5)
A('is','p3_01',[9,15,22,40,47,60,72,78,85,91,97],3.8)
A('sa','p3_02',[37,42,49,56,62,69,82,91,96],3.8)
A('sp','p4_01',[0.2,4.5],4,'blur')
A('sf','p4_02',[1,5,9,13,17,26,29],3.5,'blur')
A('sr','p5_01',[1,6,11],4,'blur')
A('nd','p6_01',[9,46.5],3.5,'fill',TL)
A('sb','p6_02',[32,41,113,124],3.5,'fill',(0.8,0.8,0.2,0.2))
A('fr','p7_02',[53,129],3.5)
A('ze','z1_01',[1],3.5)
A('km','z2_01',[4,12,20,37,45,61,69,78,94,102,110,119,127],3.8)
A('kt','z2_02',[2,7,12,31,36,41,46,51,61,66,71],3.8)
A('kr','z2_03',[3,13,18,28,39,59,70,75],3.8)
A('ff','f1_01',[30,42,53,65,77],3.8)
A('fo','f1_02',[0.5,37,96,141,165,170,185,215,229],3.8)
A('fb','f1_03',[13,22,40,48,57,66,75,84,92,110,119],3.8,'fill',TR)
A('lz','f2_02',[13,40,138,188,213,263,288,338,363],3.8,'fill',TB)
A('ep','f3_01',[1,3,5,9,15,17,21],1.9,'fill',TB)
A('ef','f3_02',[86,96,120,129],3.5,'fill',TB)
A('lt','f4_01',[9,120,132,190,206],3.8)
A('eg','f5_02',[20,31],3,'fill',TR)
ONLY=set(sys.argv[1:])
def go(r):
  k,s,ss,d,m,c=r
  if ONLY and k not in ONLY: return
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f'[0:v]{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',F(s),'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','22','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],capture_output=True,text=True)
  if r.returncode: print(k,r.stderr[-200:])
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
print(len(L),'clips')
