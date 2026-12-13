import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb24/raw/';O='/home/claude/northbound-video-export/foot/nb24/'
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
A('vn','r1_01',[0.5,6,12,17.5],5,'blur')
A('vp','r1_02',[0.1],3.2,'blur')
A('vf','r1_03',[0.2],7,'blur')
A('dl','r3_nightlaunch_OFFICIAL_413',[1,7,13,19],5)
A('dc','r3_nightlaunch_OFFICIAL_1st',[0.2,5.5],5,'blur')
A('is','r4_iskander',[0.5,5.5,10.5,16,36,41.5,45.5,51,60],4.5)
A('kz','r4_kinzhal',[0.5,5,13,17,21,25,31,36,41,50,53,57,61],3.8,'fill',MO)
A('sv','r5_01',[0.2,5,10],5,'blur')
A('zp','r5_02',[2.2,16],3.2,'fill',TB)
A('ko','r6_93rd',[0.3,80],3.5)
A('sm','s1_mobilefire',[7,20,54],4,'blur')
A('sn','s1_nightthermal',[8,15,22,45,51],3.5,'blur')
A('sp','s1_manpads',[14,25],4,'blur')
A('sj','s2_jetshahed',[1,5,9,13],4,'fill',(1,0.8,0,0.2))
A('sd','s3_dnipro',[5,10,14,19],3.5,'blur')
A('sk','s3_kherson',[10,13,16,20],3,'blur')
A('eb','e1_01',[0.5,5,10,15,20,26,31,36,41,47,53,58,63,70,77,84,90,96,103,110,116,122,127],4.5)
A('ed','e1_02',[100,150,230,270,330,350,380,400,425,470,560,600],4,'fill',BR)
A('ea','e1_03',[2,20,40,60,90],4)
A('ec','e2_03',[0.5,12,22,27,33,48,53,64,79,85],4)
A('zt','e4_01',[0.5,8,14,22,30,38,46,55,62],4)
A('zf','e4_02',[0.5,8,22,30,52],4)
A('eq','n2_01',[16,23,30,47,60,66,104],3.5,'fill',(1,0.82,0,0))
A('es','n2_02',[5,22,29,51,116,140],3.5,'fill',(1,0.82,0,0))
A('em','n2_03',[0.5,6,12,22,30,40,46,55,62],4)
A('bw','n3_01',[52,183,496,549,758],3.5)
A('bx','n3_02',[400,531,672,814,1097,1238],3.5)
A('bv','n3_03',[15,26,30,35],3.5)
A('by','n4_01',[104,120,152],3.5)
A('bz','n4_02',[0.5,26,30,36,80],3.5)
A('jt','j1_01',[26,35,40,44,48],4,'fill',MO)
A('jp','j1_02',[26,29,35,38,41],3,'fill',(0.8,0.8,0,0))
A('jk','j2_01',[33],3.5,'fill',(0.7,0.55,0.15,0.2))
A('jh','j2_02',[16.5,20.5,24.5,56],3.5,'fill',(0.7,0.6,0,0.14))
A('jn','j3_01',[16],3)
A('jc','j3_02',[3,800,1385],4)
A('zk','j4_zakharova',[20],4)
A('ba','j5_bastion-matua',[0.5,5,9,20,24,30,40,44,47,61,66,70],4,'fill',MO)
A('bb','j5_bastion-pacific',[8,13,16,22,26,42,50,54],4,'fill',MO)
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
