import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf09/raw/';O='/home/claude/northbound-video-export/foot/tf09/'
def F(p): return R+sorted([f for f in os.listdir(R) if f.startswith(p+'_')])[0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
TR=(0.86,0.86,0,0.14)      # top-right logo
TL=(0.86,0.86,0.14,0.14)   # top-left logo
BL=(0.8,0.72,0.14,0)      # bottom-left logo
MUP=(0.92,0.92,0.07,0.04)  # mup.gov.rs vertical watermark on left



BB=(0.84,0.84,0.08,0)
A('ca','CLIP1',[0.30],5.46,'fill',BB)
A('cb','CLIP2',[0.0],11.26)
A('cc','CLIP4_zelensky-peace-wish-2027',[2.36],5.6)
A('hl','h1_01',[0.5,8,16,24,31,46,54,70],3.6,'fill',BB)
A('tp','h1_02',[2,20,40,60],3.6,'fill',BB)
A('lv','h2_01',[30,90,150,240],3.6,'fill',BB)
A('pu','h3_01',[5,30,60])
A('kp','h4_03',[1,8])
A('za','h5_01',[0.5,5,10])
A('zw','h5_02',[128,140,152,160,170,180])
A('eu','h6_01',[14,18,22,35,44])
A('ec','h6_02',[5,9,17,33])
A('sg','b1_01',[0.5,5,14,17,20,25])
A('sv','b1_02',[2,6,10,14],3.6,'fit')
A('sm','b1_03',[18,40,75,100,125,150,190],3.6,'fill',(0.72,0.72,0.28,0.28))
A('ct','b2_01',[1,5,9,13,17])
A('ar','b2_02',[134,141,150,160,170,178])
A('dr','b3_01',[14,70,75,135,147],3.6,'fill',(0.9,0.9,0.05,0))
A('dm','b3_03',[24,74,98,123,170],3.6,'fill',(0.86,0.86,0.14,0.14))
A('nt','b5_01',[0.5,5,9,14,18,23,27,32,37,41,46])
A('na','b5_02',[3,10,16,22,30,37,44,51],3.6,'fill',(0.78,0.78,0.22,0))
A('pt','b6_01',[78,116,150,270,290],3.6,'fill',(0.86,0.86,0.14,0.14))
A('pm','b6_02',[5,9,13,17,21,25,29,33])
A('fc','s1_01',[22.5,30,45,60,75,90])
A('bs','s2_01',[0.5,215],3.6)
A('bg','s2_02',[0.5,100,125,170])
A('bh','s2_03',[35,40,72,90])
A('bt','s2_04',[15,19,30,46,50,175])
A('bn','x4_02',[50,57,74,95],3.6,'fill',(0.86,0.86,0,0.14))
A('mc','s3_01',[5,20,40,60,90,120,160])
A('md','s3_02',[5,25,40,60,90,120,150])
A('ru','s4_01',[1,20,40,58,68,88])
A('rz','s4_02',[2,12,22,42,52,62,72])
A('bb','s5_01',[5,9,13,16])
A('or','o1_01',[2,40,100,200])
A('ob','o1_02',[2,60,150])
A('oi','o2_02',[7,21,27,34,41,48],3.6,'fill',(0.84,0.84,0.08,0))
A('mg','o3_02',[16,32,48,64,80,124,140,175],3.6,'fit')
A('mv','o4_01',[0.5,4,10,14,20,24,28])
A('mj','o5_01',[5,60,200,400])
A('pr','p2_01',[0.5,4,10,14],3.6,'fill',(0.86,0.86,0,0.14))
A('pw','p1_02',[2,60])
A('zs','p5_01',[13])
A('zb','p5_02',[7,14,43,50,57,64],3.6,'fill',(0.86,0.86,0.14,0))
A('ol','r1_01',[91,151,182,212,334],3.6,'fill',(0.86,0.86,0.14,0.14))
A('oj','r1_02',[27,33],3.6,'fill',(0.78,0.78,0.11,0))
A('mf','r4_01',[2,12,24,36,46])
A('kr','x2_01',[1,8,16])
A('kc','x2_02',[2,12,30,48,55])
A('sn','b1_03',[60,85,110,140,165,175,200],3.6,'fill',(0.72,0.72,0.28,0.28))
A('nu','b5_01',[2.5,7,11.5,16,20.5,25,29.5,34,39,43.5])
A('mx','s3_01',[10,30,50,75,105,135,150,175])
A('my','s3_02',[10,32,48,70,100,130,140,170])
A('bx','x4_02',[62,68,80,88,100,120,140],3.6,'fill',(0.86,0.86,0,0.14))
A('by','s2_02',[5,10,105,115,130,140,150])
A('rx','s4_02',[5,15,28,35,45,55,65,80,90])
A('ex','h6_01',[0.5,4,8,26,30,40,47])
A('fx','s1_01',[25,35,50,65,80,95])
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
