import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/v47/raw/';O='/home/claude/northbound-video-export/foot/v47/'
def F(p): return R+sorted([f for f in os.listdir(R) if (f.startswith(p+'_') or f==p+'.mp4') and f.endswith('.mp4')])[0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
TR=(0.86,0.86,0,0.14)      # top-right logo
TL=(0.86,0.86,0.14,0.14)   # top-left logo
BL=(0.8,0.72,0.14,0)      # bottom-left logo
MUP=(0.92,0.92,0.07,0.04)  # mup.gov.rs vertical watermark on left


A('xa','CLIP1',[0.65],7.6)
A('xb','CLIP2',[0.0],10.0)
A('xd','CLIP4_01',[0.0],4.3)
A('xe','CLIP5',[1.7],11.0)
A('pw','h1_01_board_seg00',[0.5,4.5,150,180,184,240,420,510,750,40,95,300,600])
A('bh','h1_01_board_seg01',[180,184,210,240,270,300,330,450,480,570,780,810,840])
A('ph','h1_02',[1.6,5.5],3.6,'fill',TR)
A('bz','h2_01',[9,36,45,72,90,99],3.6)
A('sn','h3_01',[2.3,5,13.9,16.2,22,25.4,27.8,32.4])
A('tc','h3_02',[0.5,5.3,15.9,26.6,31.9,37.2,47.8,53.1,63.8,69,74.4,79.7])
A('nt','s2_01',[11.4,17,28.4,39.8],3.6,'fill',(0.9,0.9,0.05,0.1))
A('lv','s2_02',[7.3,14.5,21.8,29,36.3,72.5,87,101.5],3.6,'fill',(0.78,0.78,0,0))
A('ua','s2_03',[0.5,12.8,19.1,25.5,31.9,38.3,57.4,82.9,89.3,95.6])
A('bw','s3_01',[10,20,40,50,60,80,90,120,130,140],3.6,'fill',TL)
A('bf','s4_01',[17,34,68,85,102,136,153,170,204,221,238,255])
A('is','s4_02',[6.3,12.5,18.8,62.5,68.8,75,81,87.5,93.8])
A('sf','s4_03',[26,39,52,58.5,65,78,91,97.5])
A('ar','s5_01',[0.5,11.8,23.5,29.4,35.3,47,52.9,58.8,64.6,70.5,82.3])
A('bs','s5_02',[4.8,9.5,19,28.5,33.3,38,42.8,47.5,61.8,66.5])
A('fn','b2_01',[3.6,10.9,14.5,18.1,25.4,29,32.6,36.3,39.9,43.5])
A('fd','b2_03',[22.5,33.8,45,67.5,90,101.3,135])
A('rb','b3_02',[57.5,80.5,149],3.6,'fill',(0.72,0.72,0,0.1))
A('tf','m1_01',[3.3,6.6,13.3,16.6,19.9,23.2,26.5,33.1],3.6,'fill',TR)
A('zp','m2_01',[17.5,35,52.5,87.5,140,157.5,210,227.5,252.5],3.6,'fill',TL)
A('zd','m2_02',[37,74,86,98.5,135,147],3.6,'fill',TL)
A('ya','m3_01',[3.9,7.8,31,34.9,38.8,46.5,50.4,54.3,58])
A('yl','m3_02',[8.4,10.1,11.8,13.5,18.6,20.3])
A('rf','k4_01',[6.2,18.6],3.6,'fill',(0.78,0.78,0,0.1))
A('rz','k4_02',[73.1,78.8,84.4],3.6,'fill',(0.78,0.78,0,0.1))
A('fi','k5_02',[0.5,13.5,16.9,20.3,30.4,43.9,47.3])
A('pd','e1_01',[30,60,90,150,240,300,400,500,600,700])
A('pt','e1_02',[7,14,21,28,35,42,70,77],3.6,'fill',TR)
A('bl','e2_01',[10.2,20.4,51,61.1,81.5,101.9,132.4],3.6,'fill',TL)
A('fl','o1_01',[346,400,426,452,505,559,612,638])
A('sw','o1_02',[26,129,284,439,593,620])
A('pr','o4_01',[300,600],3.6)
A('zn','o5_01',[0.5,3.4,6.8,16.9,20.3,23.6,40.5,50.6])
A('pa','o6_01',[6.1,30.6,49,55.1,61.3])
A('kb','k3_01',[38,60,75,98,250,300])
A('kx','k3_02',[93,232,967,1013,1345],3.6,'fill',(0.8,0.8,0.1,0))
A('zv','k2_01',[30,90],3.6)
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
