import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf04/raw/';O='/home/claude/northbound-video-export/foot/tf04/'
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
TR=(0.88,0.88,0,0.12)
TB2=(1,0.78,0,0)
A('os','v1_02',[60,120,180,240,300,360,420,480],3.5,'fill',(0.6,0.6,0.2,0.05))
A('oh','v1_01',[72,77],2.5,'fill',TB2)
A('ru','v4_01',[3],3.5)
A('ab','v5_01',[25,46,60,67],3.5,'fill',TB2)
A('hb','h1_01',[1,6,11,16,26,36,41,46,51,56,61,66,71,76,82,89,96,101,106,111,116,121],3.8)
A('hn','h1_02',[3,9,15,22,28,40,47,53,59,65,72,78,84,90,97,103],3.8)
A('hs','h1_03',[60],3.5)
A('hr','h1_04',[1809,2807],3.5,'blur')
A('he','h4_01',[1871,2264,1280],3.5,'blur')
A('hf','h5_01',[15,44,73,102,453,482],3.5,'blur')
A('pu','r1_putin',[3],3.5)
A('la','r1_lavrov',[5],3.5)
A('za','r2_01',[30,150],3.5)
A('zb','r2_02',[40,55,62,78,95,111],3.5,'fill',(0.82,0.82,0.18,0.18))
A('km','r2_03',[4,11,33,40,47,55,62,69,76,84,91,98,105,120,127],3.8)
A('kp','r2_04',[3,9,22,30,38,44,64,74,79],3.8)
A('hy','r4_02',[4,10,41,48,71,78,100],3,'fill',TR)
A('pg','r5_01',[5,30,60,90,120,150,175],3.8)
A('rh','r5_02',[7,20,46,139,164,177],3.5)
A('ua','u1_01',[2,6,11,24,28,33],3.5)
A('ub','u1_02',[32,40,60,90,108,132,156,180,204,228,252],3.8)
A('uc','u1_03',[5,12,18,22,30,36,42,46,52,58],3.8)
A('ud','u1_04',[2,17,25],3.8)
A('pt','u1_05',[5,12,20,56],3.5,'blur')
A('ma','u2_01',[6,31,58,64,81,166,190,203],3.5)
A('mr','u2_02',[3,8,18,33,44,49,64,74,84],3.8)
A('ml','u2_03',[21,31,40],3)
A('lp','u3_01',[110,125,169,183],3.5)
A('lv','u3_02',[5,30,45,64,93,131,151,193,210,230,251,311,331,351],3.8)
A('ae','u4_01',[20,26,41,48,59,71,101,115],3.8,'blur')
A('ac','u4_02',[12,20,69,86,94],3.5,'blur')
A('na','u5_01',[1],3.5)
A('nd','u6_01',[1],3.5)
A('gc','g1_01',[2,7,40,45,64,69,74,79],3.5)
A('gb','g1_02',[100,177,322],3.5,'fill',TL)
A('gx','g1_03',[31,46,58,69,100,113,131,146,168,181,193,200],3.5,'fill',TL)
A('gp','g1_04',[24,72,263,455,503,551,605,700,742,838],3.5)
A('sw','g2_01',[40,58,72,82,91,100,108,117,126,135,144],3.8)
A('dz','g2_02',[111,245,268,334,378,457,512,734,779],3.8,'fill',TR)
A('bb','g3_battlegroup_bulg',[9,14,37,42,48,72],2.8,'fill',TR)
A('be','g3_battlegroup_esto',[17,22,27,37,47,67],2.8,'fill',TR)
A('bh','g3_battlegroup_hung',[19,25,46,52,68],2.8,'fill',TR)
A('bl','g3_battlegroup_latv',[13,48,58],2.8,'fill',TR)
A('bp','g3_battlegroup_pola',[18,23,28,38,49,64],2.8,'fill',TR)
A('br','g3_battlegroup_roma',[13,18,23,28,48,54,64],2.8,'fill',TR)
A('bs','g3_battlegroup_slov',[13,23,38,43,48,68],2.8,'fill',TR)
A('es','g4_01',[3,9,15,67,73,79,90],3,'fill',TB2)
A('aw','g4_02',[8,25,42,59,75,92,109,126,159,176,192,209],3.8)
A('fn','g4_03',[31,55,92,142,154],3.5,'fill',TR)
A('pm','g5_02',[30,49,154,186],3.5)
A('tu','g6_01',[5],3.5,'fill',TL)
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
