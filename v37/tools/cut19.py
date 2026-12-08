import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb19/raw/'
SRC={k:'c/'+k for k in ['k1','k5','k8','d1','e1a','e1c','u2']}
ZC=(0.62,0.62,0.19,0.30)
ONLY=set(sys.argv[1:])
L=[
('z1','k1',545,6,'fill',None),('z2','k1',1000,8,'fill',None),('z3','k1',1500,6,'fill',None),('z4','k1',1700,9,'fill',None),
('rp1','k5',149.2,4.6,'fill',None),('kr1','k5',379.2,7.6,'fill',None),('rp2','k5',399.2,8.6,'fill',None),('art1','k5',584.2,6.6,'fill',None),('kr2','k5',595.2,8.0,'fill',None),
('f1','k8',88.1,7.6,'fill',None),('f2','k8',151.4,14.6,'fill',None),('f3','k8',119.1,3.0,'fill',None),('f5','k8',182.1,6.6,'fill',None),('f7','k8',140.5,4.3,'fill',None),('f9','k8',166.3,3.5,'fill',None),('f10','k8',113.7,5.2,'fill',None),
('sky1','d1',0,12,'fill',None),('sky2','d1',4,8,'fill',None),('veh1','d1',728.2,5.8,'fill',None),
('mar1','d1',28,12,'fill',None),('mar2','d1',60,12,'fill',None),('mar3','d1',200,12,'fill',None),('mar4','d1',1740,12,'fill',None),('mar5','d1',1765,12,'fill',None),
('flg1','d1',515,13,'fill',None),('pod1','d1',540,12,'fill',None),('walk1','d1',560,12,'fill',None),('pis1','d1',602.6,14.5,'fill',None),('brd1','d1',812.2,13,'fill',None),('wide1','d1',640,12,'fill',None),
('flag2','d1',1080,12.5,'fill',None),('flag3','d1',1150,12,'fill',None),('flag4','d1',1250,12,'fill',None),('gen1','d1',1346.3,12.6,'fill',None),('wide2','d1',1400,12,'fill',None),
('walk','e1a',109.7,5.6,'fill',None),('walk2','e1a',115.5,7,'fill',None),('cock','e1a',154.5,13.8,'fill',None),('taxi1','e1a',199,12,'fill',None),('taxi2','e1a',214,14,'fill',None),('maps2','e1a',44.5,5.7,'fill',None),
('sta1','e1c',0,3.2,'fill',None),('dr1','e1c',36.7,7.8,'fill',None),('sta2','e1c',51.1,3.8,'fill',None),('tgt','e1c',74.6,3.7,'fill',None),('sn1','e1c',102.7,4.2,'fill',None),
('tr1','k5',0.1,3.0,'fill',None),('rb1','k5',311.2,2.8,'fill',None),('rb2','k5',438.3,3.2,'fill',None),('rb4','k5',542.8,4.1,'fill',None),('rb5','k5',603.4,4.0,'fill',None),('gen2','k5',267.0,3.9,'fill',None),
('mask','k8',23.6,4.3,'fill',None),('mar6','d1',100,12,'fill',None),('crowd','d1',16.1,3.8,'fill',None),
('brief','e1a',0.2,9.5,'fill',None),('plan','e1a',37.5,6.8,'fill',None),('ss4','u2',30.0,6,'fill',None),
('ss1','u2',9.6,12,'fill',None),('ss2','u2',21.8,14,'fill',None),('ss3','u2',5.0,4.6,'fill',None),
]
def go(r):
  k,s,ss,d,m,c=r
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-t',str(d),'-i',R+SRC[s]+'.mp4','-an']+fc+['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','/home/claude/northbound-video-export/foot/nb19/'+k+'.mp4'],capture_output=True,text=True)
  return k,r.returncode,r.stderr[-150:]
if ONLY: L=[r for r in L if r[0] in ONLY]
with ThreadPoolExecutor(4) as ex:
  for k,rc,e in ex.map(go,L):
    if rc: print(k,e)
print(len(L))
