import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/v46/raw/';O='/home/claude/northbound-video-export/foot/v46/'
def F(p): return R+[f for f in os.listdir(R) if f.startswith(p+'_')][0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
TR=(0.86,0.86,0,0.14)      # top-right logo
TL=(0.86,0.86,0.14,0.14)   # top-left logo
BL=(0.8,0.72,0.14,0)      # bottom-left logo
MUP=(0.92,0.92,0.07,0.04)  # mup.gov.rs vertical watermark on left

A('mm','h2_01',[1,5,9,17,21,25,33,45])
A('mn','h2_03',[2,16,40,60,75,88,100,135,150,165,195,210,225])
A('md','h2_04',[62,75,90,120,130,145,165,195,215,228])
A('mv','h2_02',[1,5],3.6,'fit')
A('bk','h3_01',[5.5,9.6],3.6,'fit',(1,0.58,0,0))
A('yr','h5_01',[3.8,8,12,16.5,21,24.8])
A('yx','h5_02',[0.5,4.5,9,13,16.5,20.5,24.4,28.4,33,44.7,56.5],3.6,'fill',TL)
A('pd','k1_01',[0.5,5,8.5])
A('me','k2_01',[1,6,9])
A('zr','k3_01',[0.2],3.6,'fill',(0.6,0.6,0.4,0.05))
A('sm','k4_01',[0.5,5,13,14.5,21,24,28,31,35,38.5],3.6,'fill',(0.76,0.76,0.12,0.22))
A('se','k4_02',[3.5,5.5])
A('ik','w2_01',[3,8,13.5,17,20,36,40,43])
A('ic','w2_02',[4.8,9.7,14.5,19.3,24.2,29,33.8,38.7,48.3,53.2,58,62.8],3.6,'fill',TL)
A('kz','w2_03',[0.2,4.2,8.4,16.9,21,29.5,33.8,42.2,50.6,54.8,59],3.6,'fill',TL)
A('nd','w3_01',[0.2,5.4,16,21.4,26.8,32,37.5,48,53.6,59,64.3],3.6,'fill',(0.82,0.82,0.09,0.15))
A('nb','w3_02',[0.2,5,10,15,25,30,35,40,45,65,70],3.6,'fill',(0.82,0.82,0,0.15))
A('pl','e2_01',[58,66,75,85,92,120,127,140,176,183,224,270.9])
A('fb','e4_01',[9,11.5,28,88,90.5])
A('fv','e4_02',[17,20,56,60,68])
A('fs','o4_02',[11,32,55,64,68,76,126,136])
A('et','e5_02',[20,24,28,32,36,40])
A('ee','e5_01',[1,18,55,60,110,125],3.6,'fill',(0.86,0.86,0.14,0))
A('kr','o2_01',[0.2,3.5,6.5])
A('kc','o2_02',[0.2,3,6])
A('ky','o3_01',[0.2,13.5,17,52.9,65,70.5,76.5,82.5],3.6,'fill',TR)
A('pb','o4_01',[36,40,48,54.5],3.6,'fill',TR)
A('cc','p2_01',[0,4,8])
A('cd','p2_02',[0,5,10])
A('ch','p2_03',[0,5,10])
A('sp','p3_01',[30,60,90,120,180,210,240,265,330,360,420,445])
A('sq','p3_02',[0,15,45,60,90,105,135,150,165,180,200,225])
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
