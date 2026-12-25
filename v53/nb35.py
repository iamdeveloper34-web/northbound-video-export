import sys,json,subprocess,os
import cv2,numpy as np
from scenes35 import *
import scenes35 as SC
cv2.setNumThreads(1)
VM=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/voice_map.json'))
def o(r):  # raw voice second -> output second
    for a,b,s in VM['seg'][::-1]:
        if r>=a-1e-6:return s+(r-a)
    return r
END=o(659.2)+1.6
FT='/dev/shm/n35/c/'
U={k:tuple(v) for k,v in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/dur.json')).items()}
for x in """dr5:.45-1.95 ar1:0-2.95 ar4:1-2.9 ex1:.17-1.75 ex2:0-1.08 he1:0-1.6 he2:0-2.9 he3:.13-2.5 he5:.25-2.9 fr1:0-3.55 fr4:.7-2.9 fr7:2-3.9 sh4:0-2.95 pn1:.75-1.85 pn2:.2-2.4 pn3:.67-1.8 sy2:0-2.1 mc1:0-2.2 mc3:.5-2.4 cv1:0-3.35 cv4:0-2.5 cv5:0-3.3 gt5:0-1.6 gt2:1.2-3.55 gt3:.9-4.35 rl1:1.2-3.35 pq5:.95-3.15 tr1:.25-3.25 tr3:0-2.2 st1:0-1.3 wv1:0-4.95 dv1:0-1.3""".split():
    k,v=x.split(':');U[k]=tuple(map(float,v.split('-')))
FPA='Crimean Bridge before the strikes · Fire Point film, archive'
CP={'fa':FPA,'fb':FPA,'fb1':'Building the Crimean Bridge · Fire Point film, archive','fb4':'Building the Crimean Bridge · Fire Point film, archive','fc':'Test range · Fire Point film · 21 Dec 2026','fd':'Test range · Fire Point film · 21 Dec 2026','fe':'Fire Point film · 21 Dec 2026','ex':'Night of 17 Nov 2026 · Exilenova+ via Fire Point film','ey':'Night of 17 Nov 2026 · Crimean Wind','fl':'Flamingo nose camera · Fire Point · 20 Dec 2026','mc':'Russian military column on the Crimean Bridge · @krasnodar_kray via Fire Point film, archive','tr':'Filmed from a train window · Exilenova+ · 18 Nov 2026','rl':'Taman station · ChP Crimea · Dec 2026','tm':'Taman station · Exilenova+ · 21 Dec 2026','tk':'Trucks at the Kerch ferry · KerchNET · 2017, archive','fr':'Strikes on Kerch ferries · Unmanned Systems Forces · 12 Jul 2026','sh':'Strikes at sea near Crimea · Unmanned Systems Forces · Jul 2026','la':'Ferry at Kerch · Russian Ministry of Transport · 2022, archive','pk':'Port Kavkaz · 2022, archive','st':'Storm in the Kerch Strait · Argumenty Nedeli Crimea · 2015, archive','wv':'Kerch Strait · 2014, archive','dc':'R-280 dashcam · @opersvodki · Oct 2026','gt':'R-280 near Mariupol · Milinfolive · 12 Dec 2026','bc':'Burnt trucks beside the R-280 · Exilenova+ · 23 Dec 2026','fp':'R-280 near Mariupol · 414th Brigade · 12 Dec 2026','cv':'R-280 · 7th Air Assault Corps · 16 Dec 2026','bt':'R-280 · 7th Air Assault Corps · 16 Dec 2026','ch':'Chonhar · 1st Assault Regiment · Jun 2026','ar':'Armiansk · 1st Assault Regiment · Jun 2026','pn':'Floating bridges, Chonhar · 1st Assault Regiment · 13 Jun 2026','sy':'Rail bridge near Chonhar, earlier strike · 1st Assault Regiment · 13 Jun 2026','he':'Henichesk bridge · HUR · Dec 2026','ab':'Arabat Spit · GoFly · 2020, archive','hb':'Henichesk bridge road · genichesk.com.ua · 2016, archive','pq':'Fuel queue, Crimea · Dec 2026','pm':'Fuel station, Sevastopol · Dec 2026','dk':'Sevastopol at 7 pm · larisa_in_crimea · 5 Dec 2026','dk6':'Supermarket without power, Feodosia · Nov 2026','dk7':'Supermarket without power, Feodosia · Nov 2026','cs':'Yalta · mashalimons · 11 Dec 2026','gs1':'GMA Sultan on fire · Cronicile Dunării · 18 Dec 2026','gs2':'Rescue crew off Sulina · ARSVOM · 18 Dec 2026','ft':'Russian army fuel trucks · Russian MoD · 2024, archive','fu':'Russian army fuel service · Russian MoD · 2025, archive','mi':'Flamingo launch · Fire Point · 20 Dec 2026','dr':'Drone launch · 1st UAS Center · Mar 2026, archive','ak':'Sergey Aksyonov · his Telegram channel · 24 Dec 2026','kh':'Marat Khusnullin · his Telegram channel · 24 Dec 2026','kr':'Moscow · Kremlin · 22 Jun 2026','da':'Nicușor Dan · Romanian Presidency · 19 Dec 2026','pu':'Vladimir Putin · Kremlin · 10 Dec 2026','dv':'Driver on the bridge · kostya_afanasev1 · 25 Dec 2026'}
import re
def grp(k):
    if k in CP:return k
    return k[:2]
ARCH=lambda k:'archive' in CP[grp(k)]
TXT="""0 S hook|4.2 S car2|7.3 S not|9.4 S rail|11.45 X drv1
11.45 S track|19.2 S arch|22.4 ex1|23.9 ex2|24.9 S fell|27.1 kh1|28.4 dv1|29.7 S cars|34.9 tk2|37.1 cv1|40.4 ft1|43.2 M park|49.9 M five|54.1 bt1
57.6 M w1|62.0 fe8|63.9 fe9|65.8 tr1|69.1 S path|79.3 S turns|84.7 S stop|87.0 fa5|90.1 fb9|93.1 S limit|96.1 fb5|98.6 M one
102.3 M train|106.6 fb7|108.0 fb8|109.7 fa6|111.6 fl1@1|114.9 fl4|118.4 H train|122.9 tr2|126.9 tm2|129.8 rl3|132.9 rl2|134.9 S split|140.1 fa3|141.5 fa2|142.8 kr1|144.3 pu1|148.45 X putin
148.45 mc1|150.6 mc3|152.5 fu3|154.6 rl4|156.2 fe1|158.9 mi3|161.4 kr5|163.5 fu4|165.6 fu5|167.7 M three|173.3 tr4|176.1 fe7|181.0 S arch2|190.75 fa9|192.0 fb9@1|194.1 fl3|197.2 fb4|198.2 fa4|200.0 fa5@1.2
201.8 ft2|203.6 M port|207.9 M ferry|212.2 la1|215.4 tm3|217.7 rl1|219.8 tk3|222.5 fr6|224.4 fr3|225.2 fr1|228.7 fr4|230.9 sh4|232.7 sh5|235.4 pk3|238.3 M barge|250.9 wv1|254.8 st4|257.0 st2|259.7 st3|262.0 wv2|263.5 sh2|266.4 sh3|268.9 M turn
277.4 M r280|287.5 dc1|290.0 fp1|292.4 bc1|295.2 dc4|298.6 dc2|300.7 gt5|302.0 dc3|303.6 cv4|306.0 cv5|307.4 P balitsky|310.6 cv5@1.5|312.3 bt2|314.1 gt1|315.8 gt2|318.1 dc2@2.2|319.3 M gate|326.1 ch1|328.8 ch2|330.2 ar1|332.5 pn1|333.5 pn2|335.4 M pont|341.0 pn3|342.1 pn4|343.5 M syv|347.1 sy2|349.2 sy1|350.5 sy3|351.9 ab1
355.9 M arab|362.2 M heni|364.9 hb1|367.0 he1|368.5 he5|370.1 P saldo|375.0 he2|377.6 he3|379.9 hb2|381.4 M board0|383.7 S carw|386.0 rl3@2|388.4 st7|390.6 bc2|394.5 hb3|398.2 M board|405.6 kr4|408.1 mi5|411.6 mi4|415.2 S carc|418.5 kr3@1|422.4 pq2|426.3 dk5|427.0 dk1|428.0 dk6|429.9 dk7|431.7 dk4|433.0 ak1|437.1 cs2|439.0 dk3|440.5 ak2|443.5 cs1|446.4 pq5|448.6 pq1
452.1 pm1|454.2 sh7|455.9 M rom|461.4 gs1|462.8 gs2|465.8 da1|469.62 X dan
469.62 kr1@2.4|472.2 M dro|480.8 tr4@1.6|483.1 kr7@1|485.3 fb1|489.0 fb4|490.1 kh3|491.8 kh2|493.4 kh1|494.8 tr3|497.0 S gap|502.2 fa3|503.6 S work|510.3 fl4@2|512.6 fl2|514.7 fc1|517.1 fc3|518.3 fc2|519.5 fc8|522.9 fc7|524.2 fc6|525.3 fd2|529.4 dv1
530.7 S car2|535.2 la3|538.2 fc9|540.5 fe3|542.7 fb7|544.1 fb5|546.4 S carc|549.2 fe8|552.3 dr5|554.2 dr6|556.6 fe2|558.1 wv2@2|561.3 kr3@1.6|565.5 S arch|572.2 fl2@3|574.9 fe7@2.7|577.4 mi2|580.1 S cars|582.72 X drv2
582.72 fe1|585.4 fe6|589.0 fa6|590.9 fb8|592.6 fa2|594.0 kh3|595.7 S work2|599.8 fe3|602.0 fd1|604.3 M end|614.6 fu1|616.5 fu2|617.6 gt4|620.4 gt3|623.4 S hook|626.0 H train|629.6 rl1|631.7 tm2|634.1 st8|636.4 st5|637.2 st6|640.0 tm1|641.9 dr4|644.4 fl1@3.5|646.8 fa9|648.0 fa4|649.8 S arch2|654.6 tr1|657.5 S hook"""
SCN={k[2:]:getattr(SC,k) for k in dir(SC) if k[:2] in('m_','s_','h_')};SCN['h_train']=SC.h_train;SCN['train']=SC.m_train;SCN['arch2']=SC.s_arch;SCN['work2']=lambda t,d:SC.s_work(d-t,d)
SH=[]
XR={'drv1':11.45,'putin':148.45,'dan':469.62,'drv2':582.72}
its=[x.strip() for x in TXT.replace('\n','|').split('|') if x.strip()];used={};err=[]
for n,x in enumerate(its):
    p=x.split();r=float(p[0])
    if len(p)==3 and p[1]=='X':SH.append([VM['clips'][p[2]][0]-.18,'X',p[2]])
    else:
        # a voice second that is also the seam of a clip: the shot after the clip starts after it
        t=o(r)
        if len(p)==2:
            k,_,i=p[1].partition('@');SH.append([t,'C',k,float(i) if i else None]);used[k]=used.get(k,0)+1
        else:SH.append([t,p[1],p[2]])
for i,s in enumerate(SH):
    s.insert(1,SH[i+1][0] if i+1<len(SH) else END)
    if s[1]-s[0]<=.3:err.append(('order',s))
    if s[2]=='C':
        k=s[3];a,b=U[k];a=a if s[4] is None else max(a,s[4]);d=s[1]-s[0];v=min(1,(b-a)/d);v=1.0 if v>.965 and (b-a)>=d*.965 else v;s[4]=a;s.append(v)
        if v<.72:err.append(('slow',round(s[0],1),k,round(d,2),round(b-a,2),round(v,2)))
        if 'ERR' and k not in U:err.append(('nokey',k))
for k,n in used.items():
    if n>2:err.append(('uses',k,n))
# ------------ on-screen text (raw voice seconds): the locked Northbound set only -------------
# section tag top left (no box), one small label bottom centre where the voice needs it, plain credit line. No headings.
def secT(a,s_):
    def f(g,t,d):
        q=min(cl(t/.25),1-cl((t-4.2)/.5));p=eo(t/.45)
        if q<=0:return
        c=g.c;c.new_path()
        for k,w in((.10,14),(.18,10),(1,6)):c.rectangle(74-(w-6)/2,90-(w-6)/2,w,46+(w-6));c.set_source_rgba(1,.706,.122,k*q);c.fill()
        c.save();c.new_path();c.rectangle(86,60,1600*p,120);c.clip();SC.T0(c,s_,96,127,40,'OswaldHL700',(1,1,1),q,'l',3);c.restore()
    return (o(a),o(a)+4.8,f)
def P_(a,b,s_):return (o(a),o(b),lambda g,t,d:bot(g,s_,t,t-d+.25 if t>d-.25 else None))
def subT(g,s_,t):
    a=cl(t/.3);c=g.c;c.new_path();x,y,w,h,r_=W/2-760,H-205,1520,96,12
    c.arc(x+w-r_,y+r_,r_,-1.5708,0);c.arc(x+w-r_,y+h-r_,r_,0,1.5708);c.arc(x+r_,y+h-r_,r_,1.5708,3.1416);c.arc(x+r_,y+r_,r_,3.1416,4.7124);c.close_path();c.set_source_rgba(0,0,0,.78*a);c.fill()
    SC.T0(c,s_,W/2,H-143,40,'Inter',(1,1,1),a,'c',0,True,.4)
def who(k,name,line,a=.2):
    c=VM['clips'][k];return (c[0]-.18,c[1]+.18,lambda g,t,d:(bot(g,name,t-a,None,H-242),subT(g,line,t-a)))
OV=[secT(57.65,'WAY 1 · THE BRIDGE ROAD'),secT(102.4,'WAY 2 · THE RAILWAY'),secT(208.0,'WAY 3 · THE FERRY'),secT(277.5,'WAY 4 · THE LAND ROUTE'),secT(356.0,'WAY 5 · THE BACK DOOR'),secT(452.2,'WHY IT REACHES NATO'),secT(480.9,'WHY NOT JUST FIX IT?'),secT(529.6,'THE TIMING'),secT(604.4,'THE TRUCK'),
P_(30.0,34.7,'CLOSED AGAIN FOR 2 HOURS THE SAME DAY'),
P_(107.2,111.4,'DESIGNED FOR 47 PAIRS OF TRAINS A DAY'),
P_(181.4,185.9,'FAIR OR OFF LIMITS? COMMENT BELOW'),
P_(198.6,201.7,'SUBSCRIBE TO NORTHBOUND'),
P_(226.4,232.5,"UKRAINE'S CLAIM: 3/4 OF CAPACITY GONE"),
P_(519.8,524.0,"THE COMPANY'S OWN FIGURE: €35 MILLION"),
P_(552.8,556.5,'23:01 KYIV TIME, 25 DEC'),
P_(650.0,654.5,'FAIR OR OFF LIMITS? COMMENT BELOW'),
(o(657.6),END,lambda g,t,d:bot(g,'SUBSCRIBE TO NORTHBOUND',t)),
who('drv1','A DRIVER WHO CROSSED ON 25 DEC','"You turn off onto the railway. They built a road right there."'),
who('putin','VLADIMIR PUTIN, 10 DEC 2026','"Nothing was carried to Crimea at all, even over the railway part."'),
who('dan','NICUSOR DAN, PRESIDENT OF ROMANIA','"...Russian drones, sent from Crimea toward these merchant ships."'),
who('drv2','THE SAME DRIVER','"I\'m driving across the Crimean Bridge. Yes, you heard that right."')]
# ------------ locked clip look (same as v51 pre/post parts) -------------
_yy,_xx=np.mgrid[0:H,0:W].astype(np.float32);_r=np.hypot(_xx-W/2,_yy-H/2)
_v=1-.72*np.clip((_r-H*.38)/(H*1.05-H*.38),0,1);_sc=np.ones((H,1),np.float32);_sc[::4]=.94
VS=cv2.merge([(_v*_sc*255).astype(np.uint8)]*3)
CB=(.05,.02,-.02)
_x=np.arange(256)/255.
LUTG=np.stack([np.clip(((_x-.5)*1.07+.5-.01)+c_,0,1)*255 for c_ in(.022,0,0)],1).astype(np.uint8).reshape(1,256,3)
_l=np.array([.114,.587,.299],np.float32);SATM=(np.eye(3,dtype=np.float32)*.92+.08*_l[None,:]).astype(np.float32)
_rn=np.random.default_rng(4);NZ=[cv2.resize(_rn.integers(0,9,(H//4,W//4,1),dtype=np.uint8),(W,H),interpolation=cv2.INTER_LINEAR) for _ in range(3)];NZ=[cv2.merge([n_]*3) for n_ in NZ]
rnd=lambda x:(math.sin(x*127.1+311.7)*43758.5453)%1
def look(im,t,fq,ts):
    im=cv2.transform(cv2.LUT(im,LUTG),SATM)
    gx,gy=W*(.15+.7*((fq*.08+ts*.37)%1))/8,H*.2/8;y,x=np.mgrid[0:H//8,0:W//8].astype(np.float32)
    # two-circle gradient of the template, approximated around the moving light
    q=np.clip(np.hypot(x-(gx*.6+W/16*.4),y-(gy*.6+H*.4/8*.4))/(W*.8/8),0,1);a=np.where(q<.4,.16+(.05-.16)*q/.4,.05*(1-(q-.4)/.6));k=np.where(q<.4,q/.4,1)
    lk=np.stack([(90+(60-90)*k)*a,(170+(120-170)*k)*a,255*a],2).astype(np.uint8);im=cv2.add(im,cv2.resize(lk,(W,H),interpolation=cv2.INTER_LINEAR))
    if fq<.24:
        a=(1-fq/.24)*.85;n_=int(t*14);b=im.copy()
        for i in range(10):
            y0=int(rnd(n_+i*7)*H);h_=int(4+rnd(i+n_)*26);sh=int((rnd(i*3+n_)-.5)*90*a);y1=min(y0+h_,H)
            if y1>y0:b[y0:y1]=np.roll(im[y0:y1],sh,1)
        im=b
    return cv2.subtract(cv2.multiply(cv2.add(im,NZ[int(t*24)%3]),VS,scale=1/255),(4,4,4,0))
def hud(g,t,live):
    c=g.c;c.new_path();m,L=40,46;c.set_line_width(2);c.set_source_rgba(1,1,1,.55)
    for x,y,sx,sy in((m,m,1,1),(W-m,m,-1,1),(W-m,H-m,-1,-1),(m,H-m,1,-1)):c.move_to(x,y+sy*L);c.line_to(x,y);c.line_to(x+sx*L,y);c.stroke()
    if live:
        c.new_path();c.arc(W-150,72,7,0,7);c.set_source_rgba(1,.235,.196,.95 if int(t*2)%2 else .35);c.fill();SC.T0(c,'LIVE FEED',W-136,80,18,'Inter ExtraBold',(.91,.93,.96),1,'l',3)
# ------------ frames -------------
CAPS={}
def fr(path,t,snap=False):
    """frame at time t (30 fps), blended between two frames when slowed"""
    c=CAPS.get(path)
    if c is None:
        ol=[q for q in CAPS if q.startswith('/')]
        if len(ol)>3:CAPS.pop(ol[0])[0].release()
        c=CAPS[path]=[cv2.VideoCapture(path),-1,{}]
        c.append(int(c[0].get(7)))
    x=max(t*30,0)+1e-6;x=round(x) if snap else x;i=int(x);f=x-i;out=[]
    for j in((i,i+1) if f>.08 else (i,)):
        j=min(j,c[3]-2)
        if j not in c[2]:
            if j!=c[1]+1:
                c[0].set(1,j)
            ok,im=c[0].read();c[1]=j
            if not ok:im=list(c[2].values())[-1]
            c[2][j]=im
            for q in[q for q in c[2] if q<j-2 or q>j+2]:del c[2][q]
        out.append(c[2][j])
    return out[0] if len(out)==1 or f<.08 else cv2.addWeighted(out[0],1-f,out[1],f,0)
FRS=lambda k,t,snap=False:fr(FT+k+'.mp4',t,snap)
NIGHT=np.clip((np.arange(256)/255.)**.70*255,0,255).astype(np.uint8)
VP='/home/claude/work/n34/v/'
STL={'balitsky':('o6_03_balitsky.jpg',(0,.05,.50),'Yevgeny Balitsky, Jul 2026 · Kremlin'),'saldo':('o6_04_saldo.jpg',(.12,.02,.80),'Vladimir Saldo · Kremlin, archive')};IMG={}
XC={'drv1':('drv.mp4',30.,'v','Driver on the bridge · kostya_afanasev1, Instagram · 25 Dec 2026'),'drv2':('drv.mp4',30.,'v','Driver on the bridge · kostya_afanasev1, Instagram · 25 Dec 2026'),'putin':('putin.mp4',25.,(.12,.02,.76),'Vladimir Putin, Moscow, 10 Dec 2026 · Kremlin'),'dan':('dan.mp4',30.,(.14,.03,.76),'Nicușor Dan, Bucharest, 19 Dec 2026 · Romanian Presidency')}
def shot(n,T):
    s=SH[n];t=T-s[0];d=s[1]-s[0];k=s[2]
    if k=='C':
        key=s[3];im=FRS(key,s[4]+t*s[5],s[5]==1)
        if key[:2]=='dk':im=cv2.LUT(im,NIGHT)
        z=1.0+.07*t/d;im=cv2.warpAffine(im,np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H),flags=cv2.INTER_LINEAR);g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,CP[grp(key)]);return g
    if k in 'MIS':return G(SCN[s[3]](t,d))
    if k=='H':return G(SC.h_train(t,d))
    if k=='P':
        f,(x,y,w_),cap_=STL[s[3]]
        if f not in IMG:IMG[f]=cv2.imread(SC.SRC+f)
        I=IMG[f];h,w=I.shape[:2];cw=w*w_;z=W/cw*(1+.06*t/d);cx,cy=w*x+cw/2,h*y+cw*9/32;im=cv2.warpAffine(I,np.float64([[z,0,W/2-cx*z],[0,z,H/2-cy*z]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT);g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,cap_);return g
    if k=='X':
        f,fp,cr,cap_=XC[s[3]];c=CAPS.get(f) or CAPS.setdefault(f,cv2.VideoCapture(SC.SRC+f));a=VM['clips'][s[3]][3];c.set(1,int(max(a+t-.18,0)*fp+.01));ok,im=c.read();h,w=im.shape[:2]
        if cr=='v':
            y=int(h*.315);im=im[y:y+int(w*9/16)];im=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC)
        else:
            x,y,cw=int(w*cr[0]),int(h*cr[1]),int(w*cr[2]);im=cv2.resize(im[y:y+int(cw*9/16),x:x+cw],(W,H),interpolation=cv2.INTER_CUBIC)
        g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,cap_);return g
def frame(T):
    n=max(i for i,s in enumerate(SH) if s[0]<=T+1e-4);g=shot(n,T)
    for a,b,f in OV:
        if a<=T<b:f(g,T-a,b-a)
    im=g.out()
    if T>END-1:im=cv2.convertScaleAbs(im,alpha=max(0,END-T))
    ft=T-SH[n][0]
    if 0<=ft<.14 and n:im=flash(im,.2*(1-ft/.14))
    return im
def stats():
    r=dict(real=0,arch=0,map=0,ill=0,sat=0,hl=0);run=0;mx=0;w=None
    f4=dict(r)
    for s in SH:
        d=s[1]-s[0];k={'M':'map','I':'ill','S':'sat','H':'hl'}.get(s[2]) or ('arch' if (s[2]=='C' and ARCH(s[3])) else 'real');r[k]+=d
        if s[0]<240:f4[k]+=d
        run=run+d if k=='arch' else 0
        if run>mx and s[0]<240:mx=run;w=s[0]
    print('END',END,'shots',len(SH),{k:round(v,1) for k,v in r.items()},'first 4 min',{k:round(v,1) for k,v in f4.items()},'longest archive run',round(mx,1),w);print('ERR',*err,sep='\n')
if __name__=='__main__':
    m=sys.argv[1]
    if m=='c':stats()
    elif m=='s':
        r=[cv2.resize(frame(float(v)),(800,450),interpolation=cv2.INTER_AREA) for v in sys.argv[2:]]
        while len(r)%2:r.append(r[-1]*0)
        cv2.imwrite('/dev/shm/n35/st.jpg',np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,86])
    elif m=='m':   # one still from the middle of every shot, numbered
        a,b=int(sys.argv[2]),int(sys.argv[3]);r=[]
        for i in range(a,min(b,len(SH))):
            s=SH[i];T=s[0]+(s[1]-s[0])*.62;f=cv2.resize(frame(T),(480,270),interpolation=cv2.INTER_AREA);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,0,0),4);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,255,255),1);r.append(f)
        while len(r)%4:r.append(r[0]*0)
        cv2.imwrite(sys.argv[4],np.vstack([np.hstack(r[i:i+4]) for i in range(0,len(r),4)]),[1,84])
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','20','-maxrate','6000k','-bufsize','12M','-g','60','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sys.argv[4]],stdin=subprocess.PIPE)
        import time;t0=time.time()
        for i in range(a,b):
            p.stdin.write(cv2.cvtColor(np.ascontiguousarray(frame(i/30)),cv2.COLOR_BGR2RGB).tobytes())
            if i%600==0:print(i,round(time.time()-t0),flush=True)
        p.stdin.close();p.wait();print('done',a,b,flush=True)
