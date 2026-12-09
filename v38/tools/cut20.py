import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb20/raw/'
import glob as _g
_m={}
for f in _g.glob(R+'c/*.mp4'):
  b=f.split('/')[-1][:-4]; _m[b]=b
def S_(pfx): return [k for k in _m if k.startswith(pfx)][0]
SRC={k:'c/'+S_(v) for k,v in {'adc':'01a','adr':'01b','arm':'05_extra','est':'05a','wood':'05b','zel':'06_alt','pow':'11_alt_kyiv','res':'11_alt_lviv','fire':'11_alt_ukrain','hse':'12b','rei':'13a','ber':'13b','her':'a1_01','ss':'a5_01','epar':'a5_02','kw':'a6_01','kp':'a6_02','kr':'a6_03','hel':'b1_extra','wh':'b2_01','whs':'b2_02','cap':'b3_01','pen':'b5_01','rut':'c2_01','lt':'c3_01','pl':'c3_02','ec':'c5_01','ec2':'c5_02','kd':'e1_01','cap3':'e1_03','lv':'e1_04','fly':'e1_05','bn':'e1_06'}.items()}
ONLY=set(sys.argv[1:])
L=[
('adc1','adc',0.5,14,'fill',None),('adc2','adc',15,14.5,'fill',None),('adr1','adr',18,13,'fill',None),('adr2','adr',36,13,'fill',None),
('arm1','arm',0.2,14,'fill',None),('arm2','arm',22,14,'fill',None),('est1','est',0.2,14,'fill',None),('est2','est',30,14,'fill',None),
('wood1','wood',0.2,14,'fill',None),('wood2','wood',16,14.5,'fill',None),('zel1','zel',0.2,12,'fill',None),('zel2','zel',12.5,12.5,'fill',None),
('pow1','pow',0.2,14,'fill',None),('pow2','pow',26,14,'fill',None),('res1','res',0.2,14,'fill',None),('res2','res',26,14,'fill',None),
('fire1','fire',0.2,14,'fill',None),('fire2','fire',26,14,'fill',None),('hse1','hse',0.2,14,'fill',None),('hse2','hse',15,14,'fill',None),
('rei1','rei',0.2,14,'fill',None),('rei2','rei',18,14,'fill',None),('ber1','ber',0.2,12,'fill',None),('ber2','ber',22,13,'fill',None),
('her1','her',0,3.4,'fill',None),('ss1','ss',0.2,13,'fill',None),('ss2','ss',13.5,13,'fill',None),('epar1','epar',0.2,14,'fill',None),('epar2','epar',15,13.8,'fill',None),
('kw1','kw',0,12,'fill',None),('kw2','kw',12,11.9,'fill',None),('kp1','kp',0,12,'fill',None),('kp2','kp',12,11.9,'fill',None),('kr1','kr',0,10,'fill',None),('kr2','kr',10,9.9,'fill',None),
('hel1','hel',0,11,'fill',None),('hel2','hel',11,10.9,'fill',None),('wh1','wh',0.2,14,'fill',None),('wh2','wh',16,14,'fill',None),
('cap1','cap',0.2,9.8,'fill',None),('cap2','cap',10,9.9,'fill',None),('pen1','pen',0.2,14,'fill',None),('pen2','pen',18,14,'fill',None),('rut1','rut',0,5.5,'fill',None),
('lt1','lt',0.2,13,'fill',None),('lt2','lt',13.5,13.4,'fill',None),('pl1','pl',0.2,12.8,'fill',None),('pl2','pl',13,12.9,'fill',None),
('ec1','ec',0,13.9,'fill',None),('ec2','ec2',0,9.4,'fill',None),('ec3','ec2',9.5,9.4,'fill',None),('kd1','kd',0,8,'fill',None),('kd2','kd',8,7.9,'fill',None),
('cap3','cap3',0,5.3,'fill',None),('lv1','lv',0,9.9,'fill',None),('fly1','fly',0,9,'fill',None),('fly2','fly',9,8.9,'fill',None),('bn1','bn',0,14.9,'fill',None),
('adr3','adr',1,16,'fill',None),('est3','est',15,14.5,'fill',None),('pow3','pow',14,11.5,'fill',None),('pow4','pow',40.5,14,'fill',None),
('res3','res',14,11.5,'fill',None),('res4','res',40,10.8,'fill',None),('fire3','fire',14,11.5,'fill',None),('fire4','fire',40,4.8,'fill',None),
('arm3','arm',14.2,7.6,'fill',None),('arm4','arm',36.2,5.6,'fill',None),('ber3','ber',12.2,9.6,'fill',None),('pen3','pen',32,4.8,'fill',None),('wh3','wh',30,2.8,'fill',None),
('rei3','rei',32,2.8,'fill',None),('pen4','pen',14.2,3.6,'fill',None),
]
def go(r):
  k,s,ss,d,m,c=r
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-t',str(d),'-i',R+SRC[s]+'.mp4','-an']+fc+['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','/home/claude/northbound-video-export/foot/nb20/'+k+'.mp4'],capture_output=True,text=True)
  return k,r.returncode,r.stderr[-150:]
if ONLY: L=[r for r in L if r[0] in ONLY]
with ThreadPoolExecutor(4) as ex:
  for k,rc,e in ex.map(go,L):
    if rc: print(k,e)
print(len(L))
