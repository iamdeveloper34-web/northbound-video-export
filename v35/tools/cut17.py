import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb17/raw/'
SRC={'h1':'b/hook/h1_01','h4a':'b/hook/h4_01','h4b':'b/hook/h4_02','e1':'a/watch/e1_01','e3':'a/watch/e3_01'}
TW=(0.90,0.90,0.10,0.10)  # removes top-left trident watermark
ONLY=set(sys.argv[1:])
L=[
('mi6a','h1',60,9,'fill',TW),('mi6b','h1',600,9,'fill',TW),('mi6c','h1',1500,9,'fill',TW),('mi6w','h1',29.5,4.5,'fill',TW),
('natow','h4a',14,9,'fill',None),('rubio1','h4a',104,9,'fill',None),('rubio2','h4a',160,9,'fill',None),('rutte1','h4a',38,9,'fill',None),
('nac1','h4b',22,10,'fill',None),('nac2','h4b',50,10,'fill',None),('nacw','h4b',89.5,1.6,'fill',None),
('put1','e1',40,8,'fill',None),('put2','e1',60,8,'fill',None),('put3','e1',80,8,'fill',None),('put4','e1',121,8,'fill',None),('put5','e1',200,8,'fill',None),('put6','e1',300,8,'fill',None),('krem','e1',0,9,'fill',None),
('rad1','e3',27,4,'fill',TW),('rad2','e3',54,5,'fill',TW),('ant1','e3',2,4,'fill',TW),('ops1','e3',119.5,3.5,'fill',TW),('sam','e3',147,5,'fill',TW),('rad5','e3',229.5,4,'fill',TW),('rad4','e3',174,3,'fill',TW),('keys','e3',182,4,'fill',TW),('ops3','e3',201.5,4,'fill',TW),('dusk','e3',241.5,2.5,'fill',TW),('aew','e3',244,3,'fill',TW),
]
def go(r):
  k,s,ss,d,m,c=r
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f"{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:4,eq=brightness=-0.18[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30"]
  r=subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(d),'-i',R+SRC[s]+'.mp4','-an']+fc+['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','/home/claude/northbound-video-export/foot/nb17/'+k+'.mp4'],capture_output=True,text=True)
  return k,r.returncode,r.stderr[-150:]
if ONLY: L=[r for r in L if r[0] in ONLY]
with ThreadPoolExecutor(6) as ex:
  for k,rc,e in ex.map(go,L):
    if rc: print(k,e)
print(len(L))
