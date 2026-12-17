import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf08/raw/';O='/home/claude/northbound-video-export/foot/tf08/'
def F(p): return R+sorted([f for f in os.listdir(R) if f.startswith(p+'_')])[0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
TR=(0.86,0.86,0,0.14)      # top-right logo
TL=(0.86,0.86,0.14,0.14)   # top-left logo
BL=(0.8,0.72,0.14,0)      # bottom-left logo
MUP=(0.92,0.92,0.07,0.04)  # mup.gov.rs vertical watermark on left


A('ca','CLIP1',[1.43],13.6,'fill',(0.76,0.76,0.12,0))
A('cb','s8_02',[59.35],7.6)
A('cc','CLIP3',[1.39],8.6,'fill',(0.78,0.78,0.11,0))
A('cd','CLIP4',[8.73],5.6)
A('ce','CLIP5',[0.45],6.4,'fill',(1,0.5625,0,0.11))
A('bk','h1_01',[5.2,9,13,16.5,20,23.5])
A('bv','h1_02',[0.2,4,8.3],3.6,'fit')
A('bw','h1_03',[0.2,4],3.6,'fit')
A('ss','h2_01',[0.2,35,42,49,56.5,84,88],3.6,'fill',TR)
A('sp','h2_02',[0.1,3],3.5,'fill',TR)
A('rf','h2_03',[4,7.5,11,15,18.5,22,26,30,33.5,44.5,48])
A('dn','h3_01',[17,21,25,29,33,37,41,45,49,53],3.6,'fill',(0.72,0.72,0.14,0))
A('dh','h3_02',[1,5,9,12,22,42,85,105,206,230],3.6,'fill',(0.76,0.76,0.12,0))
A('mb','m1_01',[12,16,20,24,29,35,41,45,49,60,65,71,77,83,88.5],3.6,'fill',TR)
A('ms','m1_02',[34.5,38.5,42,45,50,55,59,63,69,73],3.6,'fill',TR)
A('ml','m1_03',[0.5,5,10,15,20,40,46,52,58,74,80,84],3.6,'fill',(0.84,0.84,0.08,0))
A('su','m2_01',[0.2,4,8,12,15.3,18,21,25,28.5],3.6,'fill',TL)
A('or','m3_01',[0.3,3.5,7],3.6,'fill',(0.6,0.3375,0.2,0.2))
A('oa','m3_02',[9,13,17,21],3.6,'fit')
A('ye','m4_01',[0.2,4,8,12],3.6,'fit')
A('gb','m5_01',[0.2,5.3,9,14,17.5,21,24.4],3.6,'fill',TR)
A('gc','m5_02',[0.2,3.5,7,10.5,14,21,25,28,31.7,35,38.7,42,46],3.6,'fill',TR)
A('pz','m6_01',[5.3,8,18.5],3.6,'fill',TR)
A('py','m6_02',[6.4,9.6,19.2],3.6,'fill',TR)
A('if','o1_01',[519,746,959,1066,1385,1600])
A('ig','o1_03',[7.5,15,22.4,44.7,52],3.6,'fill',(0.78,0.78,0.22,0))
A('rt','o2_01',[17.5,26,35.5,53,57],3.6,'fill',(0.76,0.76,0,0.12))
A('fx','o2_02',[0.2,4,12,155,160,175],3.6,'fill',TL)
A('kc','o3_01',[0.2,4,8,47,51,55])
A('kw','o4_01',[0.2,5,19.3,24,29,44,48,58,63],3.6,'fill',TR)
A('kt','o4_02',[11.7,15,35.2,64.6,70.5,76.4],3.6,'fill',(0.76,0.76,0.12,0.04))
A('gp','s10_01',[2,6,10,14,18,22,26,30])
A('gw','s10_02',[5,10,50,55],3.6,'fill',(0.78,0.78,0.11,0))
A('zk','s1_01',[5,20])
A('mf','s4_01',[7.4,11,15,19,26,30,34,48,52],3.6,'fill',(0.8,0.8,0.1,0))
A('mc','s4_02',[49,79,118],3.6,'fill',(0.84,0.84,0.08,0.08))
A('kv','s5_01',[0.5,4,8,12,16,20,24,44,48,52,57,61])
A('an','s8_04',[15,19,23,27,75,79,83,134,138,165,170],3.6,'fill',TR)
A('rz','w1_01',[20,40,60,80,100])
A('zr','w2_01',[6.2,9.3,12.3,15.4,18.5,21.5],3.6,'fill',TR)
A('zs','w2_02',[0.2,3.4,6.8,10,13.5,17],3.6,'fill',TR)
A('ik','w3_01',[0.2,3],3.6,'fill',TR)
A('iq','w3_02',[0.2,5.4,13.4,16,19,21.5,27,32,37],3.6,'fill',TR)
A('md','s7_01',[9,14])
A('wl','s3_01',[4,12,20,28,36],3.6,'fill',TR)
A('cp','s9_02',[75,151,228,320,440],3.6,'fill',(0.8,0.8,0.1,0))
A('rh','w4_02',[48,64,206,238])
A('lc','w5_01',[0.5,5,10,15,20,25])
A('lf','w5_02',[0.5,6,12,18])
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
