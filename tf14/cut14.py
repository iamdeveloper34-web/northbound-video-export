"""cut14.py [names...] : cuts every shot to 1920x1080 30 fps, crops logos away, blurs prisoners' faces"""
import subprocess,os,sys,glob,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor
O='/dev/shm/f/c/';V='/dev/shm/f/raw/';os.makedirs(O,exist_ok=True)
W,H=1920,1080
IN=(.09,.18,.82,.82);TS=(.2,.152,.62,.62);RF=(.14,.13,.72,.72);SU=(.066,.14,.86,.86);HN=(.09,0,.82,.82);SP=(.28,0,.72,.72);BU=(.22,0,.78,.78);BV=(.22,.02,.68,.68);TR=(0,.14,.86,.86);UA=(0,0,.80,.80);SM=(0,.15,.80,.80)
L=[
('01',HN,1,'ly1 32 5;ly2 268 5;ly3 62 5;ly4 122 5.4;ly5 244 5;ly6 283 5;ly7 290.5 5;ly8 180 5.4;ly9 421 5.4;ly10 392 5;ly11 482 5.4;ly12 600 5.4;ly13 562 5'),
('02',HN,1,'ga1 81 5;ga2 125 5;ga3 247 5;ga4 640 5.4;ga5 690 5;ga6 522 5.4;ga7 765 5.4;ga8 1188.2 5.3'),
('02',SP,1,'gc1 975 5;gc2 1012 5;gc3 1052 5.4'),
('08_',BU,1,'bu1 14 4.5;bu2 24 4.5;bu3 58 4;bu5 598 3;bu6 778 3;bu7 29.3 3.3;bu8 33.8 3.6'),
('08_',BV,1,'bu4 78.4 5'),('10',BV,1,'bv4 45.2 5'),('10',BU,1,'bv1 19 4;bv2 33 4;bv3 172 4;bv5 3.4 4;bv6 10 4;bv7 35.4 3'),
('08_',BU,0,'dm1 1006.6 4'),
('01',HN,1,'xa1 440.0 1.95;xa2 510.15 1.95;xb1 295.85 2.55;xe1 542.4 1.7;xe2 551.9 2.45'),
('08_',BU,0,'xc1 1016.6 5.8'),('03',IN,0,'xd1 28.05 3.35'),
('08b',('v',.13),0,'gr1 24.4 2.25'),('08b',('v',.44),0,'gr2 26.8 1.1'),
('11',(0,0,.85,.85),0,'co1 5.77 1.64;co2 14.6 3.3;co3 34.3 4.6;co4 39.3 3;co5 48.2 3;co6 9.4 1.6;co7 54.4 2.5;co8 60.8 5;co9 45.7 2.2;coa .3 2.8'),
('12_bodies-exchange-24dec2026_b4',('v',.19),0,'tk1 .2 4;tk2 7.6 3.4;tk3 11.4 3.4;tk4 25.9 3.7;tk5 40.6 4.6;tk6 49.9 5;tk7 62.2 4.6;tk8 67.2 4.5'),
('12_bodies-exchange-24dec2026_gomeltv',(0,.35,.88,.278),0,'tm1 .3 5'),
('03',IN,0,'iv1 .1 3.3;iv2 3.7 2.9;iv3 16.8 3.5;iv4 20.7 3.4;iv5 27.9 4;iv6 46 5;iv7 134 5;iv8 178 5;iv9 235.2 5;iva 278 4.4;ivb 293.6 4;wa1 172.8 3.8;fu5 125.9 3.8;up1 95.2 4.8;up2 102.6 3.6'),
('04',TS,0,'nz1 62 3.8;nz2 145.6 5;nz3 204.2 2.7;nz4 215.7 3.6;nh1 249.6 5;nh2 266.4 2.8;nh3 277 5;nh4 286.7 3;nm1 290 5;nm2 351.4 5;nm3 376.4 4.2;nm4 641 5;gv1 394.9 4.8;gv2 400.2 4;gv3 408.2 4.8;gv4 413.4 3.7;gv5 417.5 3.7;fl1 129.9 2.6;fl2 132.7 2.5;fl3 404.5 3.4;fu1 116.8 4.4;fu2 121.6 3.4;sn1 228.8 1.7;ce1 152.9 2.8;ce2 155.9 4.5;la1 462.5 2.4;la2 465.2 4.3;la3 469.9 4.7;la4 475 4.5;la5 479.8 2.7;la6 509.9 3.6;la7 513.8 3.4;la8 517.4 3.3;la9 521 2.7;lb1 524 3.4;lb2 531.2 2.3;lb3 533.8 2.2;lb4 536.3 2.8;lb5 539.4 5;lb6 544.9 5;ho1 599.9 4.4;ho2 594.9 4.6;og1 424 9;og2 431 5'),
('05',RF,0,'rb1 188.5 3.4;rb2 207.4 3.8;rm1 87.4 3.7;rm2 157.1 3.8;rf1 249.8 2.5;rf2 263.6 3.6;rf3 307.6 3.8;rf4 317.3 3.7;rf5 321.3 5;rf6 327.1 5;rf7 311.6 5;ca1 5 5;ca2 16 5;fu3 107.5 5;fu4 122 5;bl1 31 5'),
('06',SU,0,'mo1 34.2 5;mo2 2 5;mo3 50.2 3;mo4 101.8 5;mo5 144.6 5;mo6 14 5;pt1 45.4 4.4;md1 98.7 2.8;vg1 152.6 5;vg2 158.5 3.7;vg3 162.6 3.2;vg4 166.2 5;vg5 175.8 4;vg6 194.7 3;hd1 121.4 2.5;fg1 79.2 5'),
('07',(.1,.12,.8,.8),0,'mi1 84 5;mi2 118 5'),
('13',(.24,.13,.53,.53),0,'rt1 494.7 4;rt2 519.6 4.6'),
('15',None,0,'be1 172 5;be2 300 5;be3 60 5;be4 362 5;be5 480 5'),
('16',(.02,.0,.96,.96),0,'ko1 .2 2.7;ko2 7.5 2.3;ko3 12.3 5;ko4 22.7 4.6;ko5 30 3.7;ko6 141.7 3.8;ko7 74.7 2.7;ko8 242.2 2.5;ko9 275.8 5;kob 286.5 3.8;koc 290.5 2.6;kod 293.3 4.4;wr1 87.8 1.9;wr2 90 3.1;me1 105.2 2.8;oh1 184.6 1.8;of1 221.9 2'),
('16',(.0,.0,.8,.8),0,'koh 9.95 2.2'),
('17',(.07,.14,.86,.86),0,'sb1 52.8 3.4;sb2 71 3.3;sb3 74.7 2;sb4 82.5 2.8;sb5 76.9 2.6'),
('17',(.36,.14,.62,.62),0,'sb6 33.2 3.1;sb7 8.4 1.5'),
('18b',(.03,.03,.94,.94),0,'ch1 19.8 5;ch2 29 2.2;ch3 34 5;ch4 43.6 4.5;ch5 54 3.7;ch6 77 5;ch7 89 5;ch8 101.2 5;ch9 108.4 5;cha 62.8 4.4'),
('19_',None,0,'vl1 .5 5;vl2 39 5;vl3 48 5;vl4 61 5;vl5 68 5;vl6 20 5'),
('19b',None,0,'vl7 62 5;vl8 84 5'),
('20_',None,0,'om1 .2 5;om2 22 5;om3 33 5;om4 58 5'),
('20b',None,0,'vo1 49 5;vo2 97 5;vo3 128 5;vo4 170 5;vo5 194 5'),
('20c',None,0,'yn1 63.5 5;yn2 110 5'),
('21_lviv-village_D',(0,0,.88,.88),0,'dv1 20 5;dv2 70 5'),
('21b',None,0,'lv1 22 5;lv2 40 5;lv3 76 5;lv4 106 5;lv5 134 5;lv6 14 5'),
('22_russian-military-cemetery_P',(0,.15,.85,.85),0,'ba1 59.2 4.2;ba2 68.9 5;ba3 74.6 5;ba4 116.5 5;ba5 151.8 5;ba6 85.6 5;ba7 157 5'),
('22_russian-military-cemetery_R',(.025,.11,.85,.85),0,'rc1 .1 4;rc2 15 5;rc3 21 5;rc4 142 5;rc5 148 5;rc6 25 4'),
('23_zinc-coffin-funeral-russia_b',None,0,'fb1 14 5;fb2 40 5;fb3 60 5;fb4 71 5;fb5 82 5;fb6 100 5;fb7 121 5;fb8 131 5;fb9 141 5;fba 150 5;fbb 24 5;fbc 90 5'),
('23_zinc-coffin-funeral-russia_n',None,0,'fn1 20.2 5;fn2 25.6 5;fn3 31 5;fn4 36 4.8;fn5 17 3.2'),
('24_sausage-factory-packing_o',None,0,'sa1 .2 5;sa2 6 5'),('24_sausage-factory-packing_T',None,0,'sa3 454 5;sa4 566 5'),
('25_contract-office-posters_SR',TR,0,'sr1 .2 4;sr2 4.6 4.5;sr3 96.2 4.4;sr4 101 5;sr5 107 4.5;sr6 90.8 5;sr7 24.4 3.8;sr8 83.3 3.2'),
('25_contract-office-posters_Sa',SM,0,'sm1 13.3 3.1;sm2 16.8 3.9;sm3 59.4 1.8;sm4 63.45 1.6;sm5 24 3'),
('25_contract-office-posters_Z',(0,0,.76,.76),0,'sz1 .1 2.7;sz2 39.1 3.2'),
('26_rifle-training-range_A',None,0,'ra1 15.5 3.9;ra2 22.9 5;ra3 28.9 5;ra4 56.9 5;ra5 62.9 3.5;ra6 73.3 2;ra7 80.6 3.1;ra8 45.9 4.4'),
('26_rifle-training-range_MinoboronyRossii_2020-08',None,0,'rb7 2.1 1.7;rb3 4.1 3;rb4 48 2.6;rb5 84.8 2.2;rb6 87.2 1.5;rb8 27.4 4'),
('26_rifle-training-range_MinoboronyRossii_2020-12',None,0,'rd1 .1 2.9;rd2 7.2 2.4;rd3 12.6 2.1;rd4 14.9 1.5;rd5 16.6 2.7;rd6 24 2.6'),
('27_dna-lab-ukraine_k',UA,0,'na1 24.4 5;na2 56.4 3.6;na3 76.4 2.3;na4 135.4 5;na5 155.75 4.2;na6 219.4 5;na7 224.8 5;na8 275.8 5;na9 92.8 5;nab 131.2 3.9;nac 29.9 2'),
('27_dna-lab-ukraine_n',UA,0,'nb1 160 5;nb2 190 5;nb3 209 5;nb4 254.5 1.8'),
('28_russian-court_n',None,0,'nc1 .3 4;nc2 10 5;nc3 44 5'),('28_russian-court_k',(.1,.1,.72,.72),0,'nc4 146 5;nc5 156 4.5;nc6 58 5;ncA 54.4 2.6;ncB 57.15 2.5;ncC 59.85 4.3;ncD 75.25 2.65;ncE 148.1 2.6;ncF 156.9 3.4;ncG 126.5 2.8;ncH 18.8 3.1;ncI 145.45 2.5'),
('28b',(0,0,.93,.93),0,'st1 5 5;st2 12 5;st3 28.5 5;st4 34 5;st5 44 5'),
('29_',(.1,0,.76,.76),0,'pb1 1 5'),('29b_phone-empty-room_Pexels-T',None,0,'rr1 .1 5;rr2 4 5'),('29b_phone-empty-room_Pexels-V',None,0,'ph1 .1 5'),
]
def probe(f):return list(map(int,subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(',').split(',')[:2]))
ENC=['-c:v','libx264','-preset','veryfast','-crf','17','-g','30','-pix_fmt','yuv420p','-threads','1','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
def face_blur(tmp,out):
    D=cv2.FaceDetectorYN.create('/home/claude/work/models/yunet.onnx','',(640,360),.3)
    c=cv2.VideoCapture(tmp);B=[];n=0
    while 1:
        ok,im=c.read()
        if not ok:break
        o=[]
        if n%4==0:
            _,q=D.detect(cv2.resize(im,(640,360),interpolation=cv2.INTER_AREA))
            for v in (q if q is not None else []):o.append(((v[0]+v[2]/2)/640,(v[1]+v[3]/2)/360,max(v[2],v[3]*.72)/640))
        B.append(o);n+=1
    miss=sum(1 for i in range(0,n,4) if not B[i]);c=cv2.VideoCapture(tmp)
    p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','30','-i','-']+ENC+[out],stdin=subprocess.PIPE)
    for i in range(n):
        ok,im=c.read()
        if not ok:break
        o=[v for j in range(max(0,i-10),min(n,i+11)) for v in B[j]]
        if o:
            m=np.zeros((270,480),np.uint8)
            for x,y,w in o:cv2.ellipse(m,(int(x*480),int((y-.02)*270)),(int(w*480*.72),int(w*480*.95)),0,0,360,255,-1)
            m=cv2.GaussianBlur(m,(0,0),4);sm=cv2.resize(cv2.GaussianBlur(cv2.resize(im,(120,68),interpolation=cv2.INTER_AREA),(0,0),max(3.,.27*120*max(v[2] for v in o))),(480,270),interpolation=cv2.INTER_CUBIC)
            ys,xs=np.where(m>0);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;Y=slice(y0*4,y1*4);X=slice(x0*4,x1*4);sz=((x1-x0)*4,(y1-y0)*4)
            m3=cv2.merge([cv2.resize(m[y0:y1,x0:x1],sz)]*3);bl=cv2.resize(sm[y0:y1,x0:x1],sz);r=im[Y,X];im[Y,X]=cv2.add(cv2.multiply(bl,m3,scale=1/255),cv2.multiply(r,255-m3,scale=1/255))
        p.stdin.write(im.tobytes())
    p.stdin.close();p.wait();return miss,n//4
def go(j):
    src,cr,bl,n,s,d=j;f=glob.glob(V+src+'*')[0];w,h=probe(f)
    if cr is None:x,y,cw,ch=0,0,1,1
    elif cr[0]=='v':x,y,cw=0,cr[1],1;ch=w*9/16/h
    else:x,y,cw,ch=cr
    vf=f'crop={int(w*cw/2)*2}:{int(h*ch/2)*2}:{int(w*x/2)*2}:{int(h*y/2)*2},scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=30,setsar=1'+(',eq=gamma=1.45:contrast=1.04' if cr in(BU,BV) and not n.startswith('xc') and not n.startswith('dm') else '');out=O+n+'.mp4';t=O+n+'.t.mp4' if bl else out
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-t',str(d),'-i',f,'-an','-vf',vf]+ENC+[t],capture_output=True,text=True)
    m=''
    if bl:m=str(face_blur(t,out));os.remove(t)
    return n,r.stderr[-200:],m
if __name__=='__main__':
    J=[];ns=set(sys.argv[1:])
    for src,cr,bl,q in L:
        for v in q.split(';'):
            n,s,d=v.split()
            if ns and n not in ns:continue
            if not ns and os.path.exists(O+n+'.mp4'):continue
            J.append((src,cr,bl,n,float(s),float(d)))
    print(len(J),len({j[3] for j in J}));os.environ['GLOG_minloglevel']='3'
    with ProcessPoolExecutor(2) as e:
        for n,er,m in e.map(go,J):
            if er or (m and not m.startswith('(0,')):print(n,er,m,flush=True)
