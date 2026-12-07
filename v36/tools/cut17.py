import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb17/raw/'
SRC={'n1':'c/n1_01','n2':'c/n2_01','n41':'c/n4_01','n42':'c/n4_02','n51':'c/n5_01','n52':'c/n5_02','n53':'c/n5_03','n61':'c/n6_01','n62':'c/n6_02','e2':'c/e2_01','r3':'c/r3_01','b1':'c/b1_01','b201':'c/b2_01','b202':'c/b2_02','b203':'c/b2_03','b5':'c/b5_02','p201':'c/p2_01','p202':'c/p2_02','p4':'c/p4_01','p5':'c/p5_01','p7':'c/p7_01','n3':'c/n3_01','h1':'b/hook/h1_01','h4a':'b/hook/h4_01','h4b':'b/hook/h4_02','e1':'a/watch/e1_01','e3':'a/watch/e3_01'}
TW=(0.90,0.90,0.10,0.10)  # removes top-left trident watermark
ONLY=set(sys.argv[1:])
L=[
('mi6a','h1',60,12,'fill',TW),('mi6b','h1',600,9,'fill',TW),('mi6c','h1',1500,9,'fill',TW),('mi6w','h1',29.5,4.5,'fill',TW),
('natow','h4a',14,9,'fill',None),('rubio1','h4a',104,13,'fill',None),('rubio2','h4a',160,9,'fill',None),('rutte1','h4a',38,9,'fill',None),
('nac1','h4b',22,12,'fill',None),('nac2','h4b',50,10,'fill',None),('nacw','h4b',89.5,1.6,'fill',None),
('put1','e1',40,9.5,'fill',None),('put2','e1',60,8,'fill',None),('put3','e1',80,8,'fill',None),('put4','e1',121,8,'fill',None),('put5','e1',200,8,'fill',None),('put6','e1',300,8,'fill',None),('krem','e1',0,12.5,'fill',None),
('rad1','e3',27,5,'fill',TW),('rad2','e3',54,5.6,'fill',TW),('ant1','e3',2.6,3.4,'fill',TW),('ops1','e3',119.5,3.5,'fill',TW),('sam','e3',147,5.6,'fill',TW),('rad5','e3',229.5,4,'fill',TW),('rad4','e3',174,3,'fill',TW),('keys','e3',182,4,'fill',TW),('ops3','e3',201.5,4,'fill',TW),('dusk','e3',241.5,2.5,'fill',TW),('aew','e3',244,3,'fill',TW),
('tu1','b1',0,5.6,'fill',None),('tu2','b1',44,12,'fill',None),('tu3','b1',104,6,'fill',None),('tu4','b1',116,8,'fill',None),
('mis1','b202',209.5,11,'fill',TW),('mpad','b202',271,5.8,'fill',TW),('wreck','b202',134,6,'fill',TW),('mtr','b201',28,10.5,'blur',TW),
('tmp1','b203',4.6,7,'fill',None),
('pat1','b5',0,7,'fill',None),('pat2','b5',8,8,'fill',None),('pat3','b5',44,6,'fill',None),
('ru1','p201',39,7,'fill',None),('ru2','p201',87,8,'fill',None),('ru3','p201',63,8.5,'fill',None),('ru4','p202',18,8,'fill',None),('ru5','p202',39,9,'fill',None),('ru6','p202',129,6,'fill',None),
('pm1','p4',0,8,'fill',None),('pm2','p4',54,10.5,'fill',None),('pm3','p4',122.5,6.5,'fill',None),
('rat1','p5',0,10,'fill',None),('rat2','p5',12,10,'fill',None),('rat3','p5',72,10,'fill',None),
('z1','p7',3,7,'fill',None),('z2','p7',54,6,'fill',None),('z3','p7',63,8,'fill',None),('z4','p7',81,6,'fill',None),('z5','p7',96,6,'fill',None),
('rut2','n3',600,8,'fill',None),('rut3','n3',1200,8,'fill',None),
('sik1','n1',22,5,'fill',None),('rr1','n2',221,5,'fill',None),
('pl1','n41',72,9,'fill',None),('pl2','n41',54,7,'fill',None),('pl3','n42',0,4,'fill',None),('pl4','n42',112,8,'fill',None),('pl5','n42',144,8,'fill',None),
('us1','n51',40,8,'fill',None),('us2','n51',20,6,'fill',None),('us3','n52',0,9,'fill',None),('us4','n52',110,10,'fill',None),('us5','n52',242,10,'fill',None),('us6','n53',8,9,'fill',None),('us7','n53',120,8,'fill',None),
('lt1','n61',18,8.6,'fill',None),('lt2','n61',2,6,'fill',None),('lt3','n62',83,8,'fill',None),('lt4','n62',210,8,'fill',None),
('art1','e2',110,8,'fill',None),('art2','e2',200,8,'fill',None),('art3','e2',516,7,'fill',None),
('kh1','r3',11.5,8.5,'fill',None),
('mfg2','b202',320,8,'fill',TW),
('ru7','p201',0,10,'fill',None),('ru8','p201',14,10,'fill',None),('ru9','p201',48,10,'fill',None),('ru10','p201',100,10,'fill',None),('ru11','p201',122,10,'fill',None),
('ru12','p202',0,10,'fill',None),('ru13','p202',72,10,'fill',None),('ru14','p202',98,10,'fill',None),
('z6','p7',12,10,'fill',None),('z7','p7',24,10,'fill',None),('z8','p7',36,10,'fill',None),
('tu5','b1',62,10,'fill',None),('tu6','b1',82,10,'fill',None),
('us8','n52',28,10,'fill',None),('us9','n52',140,10,'fill',None),('us10','n52',178,10,'fill',None),('us11','n52',205,10,'fill',None),
('art4','e2',250,10,'fill',None),('art5','e2',300,10,'fill',None),
('pl6','n41',8,10,'fill',None),('pl7','n41',30,10,'fill',None),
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
