import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/v48/raw/';O='/home/claude/northbound-video-export/foot/v48/'
def F(p): return R+sorted([f for f in os.listdir(R) if (f.startswith(p+'_') or f==p+'.mp4' or f==p+'.webm') and f.endswith(('.mp4','.webm'))])[0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
TR=(0.86,0.86,0,0.14)      # top-right logo
TL=(0.86,0.86,0.14,0.14)   # top-left logo
BL=(0.8,0.72,0.14,0)      # bottom-left logo
MUP=(0.92,0.92,0.07,0.04)  # mup.gov.rs vertical watermark on left


LOGO_TR=(0.84,0.84,0,0.16)
A('ca','CLIP1',[8.17],15.8)
A('cb','CLIP2',[7.18],7.2)
A('dn','r3_02',[2,7,12,17,21])
A('dm','r3_01',[0.5,4,8,12,16,20],3.6,'fill',(0.9,0.9,0.05,0.05))
A('ki','h1_01',[0.5,3.2],3.6,'fit')
A('kw','k4_01',[0.5,3.5,6.5],3.0,'fill',(0.78,0.78,0.2,0.15))
A('ks','k1_01',[0.5,4,8,12,16,20],3.6,'fill',TL)
A('kt','k1_02',[0.5,4,8,11.5],3.6,'fill',TL)
A('kr','k3_01',[42,57,71,85,100,113,128,142,156],3.6,'fill',(0.88,0.88,0,0.12))
A('kq','k3_02',[47,53,58,63],3.6,'fill',(0.7,0.7,0.15,0))
A('xb','x1_01',[10,15,20,25,30,40,45,50])
A('xc','x1_02',[0.5,6,11,16,21,27,32,37,43,48,53,58])
A('is','k8_02',[0.5,10,17,20.5,24,30,40,45,50,54])
A('ia','h4_01',[0.5,17,22,26,30,36,42,46])
A('ib','h4_02',[0.5,5,9,20,24,28,33,37,41,48])
A('ya','k8_03',[0.5,10,20,30,42,52,62,72,90,100])
A('bm','m1_01',[0.5,10,15,20,25,30,40,45])
A('bw','m1_02',[5,11,16,21,27,32,37])
A('pf','m2_01',[15,22,30,37,45,52,60,67,75])
A('dc','m3_01',[0.5,3,8,11,14,18,22,25],3.6,'fill',TL)
A('dz','m3_02',[0.5,6,11,22,28,33,38,49,55,60],3.6,'fill',TL)
A('gr','m4_01',[2.5,5,9,18.5,21,23.5],2.4,'fill',(0.75,0.75,0,0.25))
A('na','m4_02',[0.5,19,38,60,75,95,115,130,150,180,200,215])
A('nb','m4_03',[0.5,19,47,56])
A('ly','m5_02',[6,11,16,21,26,31,36,41,46],3.6,'fill',(0.75,0.75,0.05,0.05))
A('rs','r1_01',[15,30,45,60,75,90,105,120,135,150,165])
A('rp','r1_02',[0.5,5,10,15,31,37,42,48,52,57])
A('sh','h3_01',[0.5,3.5,7,10])
A('sv','h3_02',[0.5,5,9],3.6,'fit',(0.34,1,0.33,0))
A('sw','h3_03',[0.5,6.5],3.6,'fit',(0.34,1,0.33,0))
A('rn','r2_03',[0.5,4,8,14,18],3.6,'fit')
A('rg','r2_01',[0.5,6,12],3.6,'fit')
A('ro','r2_02',[0.5,6,12],3.6,'fit')
A('f6','h2_01',[158,163,237,252,256,262,268,273,280,300,305,310],3.6,'fill',LOGO_TR)
A('f7','h2_02',[0.5,4,52,58,77,80],3.6,'fill',LOGO_TR)
A('f1','r4_01',[10,21,25,30,128,135,150,158,175,190,200,205,212,220,226],3.6,'fill',(0.84,0.84,0.16,0))
A('f2','r4_02',[0.5,7,15,22,30,37,45,52,60,67,75,82])
A('f3','r4_03',[55,62,66,70,75,80,85,95,100,115,125])
A('kc','h1_03',[0.4,15.4,22.2,38.4],3.6,'fill',(1,0.54,0,0.23))
A('kd','k4_01',[0.0,3.3,6.9,10.4],3.6,'fill',(0.84,0.84,0.1,0.14))
A('ke','k4_02',[0.0,3.9],3.6,'fill',(1,0.56,0,0.2))
A('ty','x2_02',[44,90,130,175,220,265,310,355,400,440])
A('bs','x3_01',[0.5,4,8,23,28,33,38,42,46,50])
ONLY=set(sys.argv[1:])
def go(r):
  k,s,ss,d,m,c=r
  if ONLY and k not in ONLY and k.rstrip('0123456789') not in ONLY: return
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f'[0:v]{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',F(s),'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','21','-preset','ultrafast','-pix_fmt','yuv420p',O+k+'.mp4'],capture_output=True,text=True)
  if r.returncode: print(k,r.stderr[-200:])
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
print(len(L),'clips')
