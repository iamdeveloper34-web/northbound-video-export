import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/nb18/raw/'
SRC={k:'c/'+k for k in ['p1_01','p1_02','p2_02','p4_01','p5_01','p5_03','p5_05','l1_02','l2_01','l2_02','l3_01','l3_02','l3_03','l4_01','l5_01_av','l6_02_av','l7_01','e1_06','e1_07','x01','g4_01','g5_02','e1_09_c32_inflight_586945','e1_08','ue1_01','ue1_02']}
TL=(0.90,0.90,0.10,0.10)
TOPC=(0.83,0.83,0.085,0.17)
SUB=(0.84,0.84,0.08,0.0)
ONLY=set(sys.argv[1:])
L=[
('c32a','p1_01',0,9.5,'fill',None),('c32b','p1_01',11,11.5,'fill',None),
('land','p1_02',2,8,'fill',None),('taxi','p1_02',20,9,'fill',None),('stair','p1_02',42,9,'fill',None),('tarm','p1_02',118,12.5,'fill',None),('c32w','p1_02',146,12,'fill',None),
('night1','p2_02',3,11,'fill',None),('night2','p2_02',12,10,'fill',None),
('riga1','p4_01',0,12.5,'fill',None),('riga2','p4_01',38,10,'fill',None),
('fbi1','p5_01',38.5,4,'fill',SUB),('fbi2','p5_01',42,5,'fill',SUB),('fbi3','p5_03',66,12,'fill',None),('fbi4','p5_03',160,10.5,'fill',None),
('ops1','p5_05',12,13,'fill',None),('ops2','p5_05',36,10,'fill',None),
('crim1','l1_02',30,23,'fill',None),('crim2','l1_02',212,9,'fill',None),
('west1','l2_01',0,11,'fill',SUB),('west2','l2_01',57.5,7,'fill',SUB),
('tri1','l3_01',40,10,'fill',None),('tri2','l3_02',30,10,'fill',None),
('sub1','l3_03',33,11.5,'fill',None),('sub2','l3_03',83,8,'fill',None),('sub3','l3_03',137,9,'fill',None),
('lav1','l4_01',450,9,'fill',None),('kal1','l5_01_av',0,7.9,'fill',None),
('epc1','l6_02_av',26,6,'fill',None),('epc2','l6_02_av',256,12,'fill',None),
('env1','l7_01',0,14,'fill',None),('env2','l7_01',200,10.5,'fill',None),('env3','l7_01',400,12,'fill',None),
('rn1','e1_06',20,8,'fill',SUB),('rn2','e1_06',66,7.5,'fill',SUB),('rn3','e1_06',116,9,'fill',None),
('ar1','e1_07',6,8,'fill',None),('ar2','e1_07',18,6,'fill',None),('ar3','e1_07',66,6,'fill',SUB),('ar4','e1_07',192,8,'fill',SUB),
('bt1','x01',8,14,'fill',TOPC),('bt2','x01',100,16,'fill',TOPC),('bt3','x01',225,14,'fill',TOPC),('bt4','x01',320,14,'fill',TOPC),('bt5','x01',470,12,'fill',TOPC),('bt6','x01',182,12,'fill',TOPC),
('esa1','g5_02',40,9.5,'fill',None),('esa2','g5_02',120,13,'fill',None),('esa3','g5_02',260,7,'fill',None),('esa4','g5_02',180,9,'fill',None),
('cyb1','g4_01',4,8,'fill',None),('cyb2','g4_01',22,14,'fill',None),('cyb3','g4_01',13.5,10,'fill',None),
('c17a','e1_08',124,7,'fill',None),
('ad2','ue1_02',269.3,6.5,'fill',TL),('rad2','ue1_01',98.3,5,'fill',TL),
('c32f','e1_09_c32_inflight_586945',1,16,'fill',None),
('crim3','l1_02',165,6,'fill',None),('env4','l7_01',218,11,'fill',None),('env5','l7_01',95,9,'fill',None),('env6','l7_01',330,12,'fill',None),
]
def go(r):
  k,s,ss,d,m,c=r
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f"{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:4,eq=brightness=-0.18[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30"]
  r=subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(d),'-i',R+SRC[s]+'.mp4','-an']+fc+['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','/home/claude/northbound-video-export/foot/nb18/'+k+'.mp4'],capture_output=True,text=True)
  return k,r.returncode,r.stderr[-150:]
if ONLY: L=[r for r in L if r[0] in ONLY]
with ThreadPoolExecutor(6) as ex:
  for k,rc,e in ex.map(go,L):
    if rc: print(k,e)
print(len(L))
