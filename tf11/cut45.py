import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf11/raw/';O='/home/claude/northbound-video-export/foot/tf11/'
def F(p): return R+sorted([f for f in os.listdir(R) if f.startswith(p+'_') or f==p+'.mp4'])[0]
L=[]
def A(code,src,starts,d=3.6,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
SSU=(0.88,0.88,0.12,0.12)
P10=(1,0.86,0,0)
A('ea','r1_01',[0.2,5.8],3.6,'fill',SSU)
A('eb','r1_02',[0.2,3.5],3.6,'fill',SSU)
A('ec','r1_03',[0.2],3.6,'fill',SSU)
A('ed','r1_04',[0.2,2.7],3.6,'fill',SSU)
A('ee','r1_05',[0.0,4.6],3.6,'fill',SSU)
A('ef','r1_06',[0.2,3.1],3.6,'fill',SSU)
A('ra','r2_01',[0.2,4.6,8.6,12.4,15.0],3.6,'fit',(0.86,0.86,0,0.14))
A('rb','r2_03',[0.2,18.8,25,31,37],3.6,'fit',(0.86,0.7,0,0.14))
A('rc','r2_04',[0.2,3.8,7.4])
A('fa','r3_01',[13.8,17.3,20.8,31,34.6,38,41.5,45,48.4,52,55.3,59,62.3,65.7],3.6,'fill',SSU)
A('fb','r3_02',[0.2,3.6,7.3,14.6,18.3,21.9,25.6,29.2,33,36.5,40])
A('fc','r3_03',[40,43.5,59,63,67],3.6,'fit')
A('ar','r4_01',[0.2,8.4])
A('as','r4_02',[0.2,4,8,16],3.6,'fill',(0.9,0.9,0.1,0.1))
A('at','r4_03',[8.7,11.6,14.5,17.4,23.1,26,46.3,49.2,52,55,58])
A('ho','r5_01',[0.2,5.6,56,62,67],3.6,'fill',(0.88,0.88,0,0.12))
A('hp','r5_02',[10.5,14,28,31.4,45,49],3.6,'fill',(0.88,0.76,0,0.12))
A('cv','r6_01',[9.4,12.5,15.7,19,22,35,38,41,47,50])
A('hl','r8_01',[148,160])
A('cp','r9_01',[6.3,12.5,18.8,25,62.5,68.8,75,93.8,118.8],3.6,'fill',(0.82,0.8,0.18,0))
A('cq','r9_02',[14.8,22.2,29.6,37,44.4,66.6,74,81.3,96,111,118.3],3.6,'fill',(0.82,0.8,0.18,0))
A('cr','r9_03',[7.9,47.4,63.2,71,79,87,95,103,110.5,118.4],3.6,'fill',(0.82,0.8,0.18,0))
A('pi','r10_01',[0.2,3.6,7.2,10.8],3.6,'fill',P10)
A('pj','r10_02',[0.2,4,8,12],3.6,'fill',P10)
A('pk','r10_03',[0.2,3.6,7.2],3.6,'fill',P10)
A('pl','r10_04',[4.9,9.2,12.7],3.6,'fill',P10)
A('pm','r10_05',[2.2,9,13.5],3.6,'fill',P10)
A('vl','r11_01',[84,91,143.5,151])
A('vm','r11_02',[408,681,1226,1294])
A('ah','r12_01',[24,32,36,40,55.5,59.5,63.5,67.5,71.5,75.5],3.6,'fill',(0.86,0.86,0,0.14))
A('ai','r12_02',[52,198,209],3.6,'fill',(0.86,0.86,0,0.14))
A('gp','r13_01',[0.2,20,121,465,40,60],3.6,'fill',(1,0.82,0,0))
A('gq','r13_02',[53,132,152,165,178,191,204,231,244,270,290])
A('gr','r13_03',[17,34,190,320])
A('gd','r14_01',[22,43,54,98,141,152,174,195])
A('lv','r15_01',[21,24.6,28,42,46,49.2,52.7])
A('lw','CLIP6',[0.2,4,6.4],3.6,'fill',(1,0.82,0,0))
A('fs','r16_01',[4.5,9,13.2,22,26.4,33,37.4])
A('ft','r16_02',[5.6,11.2,16.7,39,50.2,67,72.5,78,83.7,89.3,95],3.6,'fill',(1,0.8,0,0.02))
A('fu','r16_04',[15.5,23.3,31,38.8,62,70,85,101,116,124,140,155],3.6,'fill',(0.9,0.9,0,0.1))
A('sv','r17_02',[5.9,11.8,17.8,23.7,29.6,35.5,41.4,47.4,53.3,59.2])
A('sw','r17_03',[0.2,4,8,167,334,346])
ONLY=set(sys.argv[1:])
def go(r):
  k,s,ss,d,m,c=r
  if ONLY and k not in ONLY and k.rstrip('0123456789') not in ONLY: return
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f'[0:v]{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',F(s),'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','23','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],capture_output=True,text=True)
  if r.returncode: print(k,r.stderr[-200:])
with ThreadPoolExecutor(2) as ex: list(ex.map(go,L))
print(len(L),'clips')
