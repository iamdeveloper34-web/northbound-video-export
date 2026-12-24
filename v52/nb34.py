import sys,json,subprocess,os
import cv2,numpy as np
from scenes34 import *
import scenes34 as SC
cv2.setNumThreads(1)
VM=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/voice_map.json'))
def o(r):  # raw voice second -> output second
    for a,b,s in VM['seg'][::-1]:
        if r>=a-1e-6:return s+(r-a)
    return r
END=o(670.5)+1.8
FT='/home/claude/northbound-video-export/foot/v52/'
U=dict(x.split(':') for x in """a1:0-2.7 a2:0-2.4 a3:0-1.7 a4:.2-1.8 a5:.4-1.8 a6:.5-2.9 a7:0-1.3 a8:0-1.3 a9:0-1.4 a10:.7-2.6 a11:0-1.5 a12:0-1.5 a13:0-1.8 a15:.9-3.6 a16:.2-1.9 a17:1-3.4
s1:0-2.7 s2:0-2.6 s3:0-2.7 s4:0-2.6 s5:0-1.75 s6:.5-1.85 di1:0-5.9 di2:.5-5.4 ro1:1.6-5.95 ro3:0-5.4 ro4:0-2.75 ro5:.9-2.95 dz1:0-2.6 bb2:.3-2.4 bb3:1.5-2.75 bb4:.6-2.1 ca1:.4-5.95 ch1:1.2-5.95 hh1:.9-2.95 hh2:0-2.95 hh3:0-2 hh4:0-2.95 tk1:0-2.95 tk2:0-2.75 ld1:.3-2.85 ld2:1.9-4.95 ld3:0-4.95 dg1:.5-4.95
t2:2-4 t3:0-3.3 t5:0-3.1 t6:0-2.6 t7:1-2.95 mi1:0-1.2 m1:0-2.7 m2:.4-3.35 m4:0-2.75 m5:.1-2.7 m6:0-3.15 b1:2.1-4.9 b3:0-3.9 ab1:0-3.9 ab2:.1-3.9 ab3:0-3 l2:4.2-5.95 l3:.9-4.95 l4:0-4.95 k3:0-4.9 k4:0-5.9 k5:0-3.9 k6:0-4.9 k2:2.2-4.9
p1:0-3 p2:0-5.9 p3:0-1.7 p4:0-1.6 tr2:0-3.9 tr3:.5-3.95 n1:1.3-2.7 n2:0-3.9 n3:0-3.5 n5:0-1.2 n6:1.8-3.95 n7:0-4.9 n8:0-2.4 n9:1.3-2.95 fl1:0-4.25 fl2:0-1.65 fl3:0-2.55
ru1:2.5-4.1 ru2:0-2.35 ru3:.5-2.8 ru4:.6-2.4 ru5:0-2.6 ru6:0-1.7 ru7:.3-2.5 ru8:.3-1.85 ru9:0-1.9 ru0:0-1.7 sw1:0-5.9 sw2:0-5.9 sw3:0-5.9 sw4:0-5.9 kg1:0-6.9 kg2:0-4.9 kg3:0-5.9 kg4:0-4.9 kg5:0-5.9 tu1:0-7.9 tu2:0-5.9 to1:0-6.9 to2:0-5.9 na1:0-1.3 na2:0-1.52 kr1:1-3.95 kr2:1-4.95 kr3:0-3.9 em1:0-5.9 em2:0-3.95 dk1:0-7.9 dk2:0-5.9
g1:0-1.55 g3:0-2.55 g4:0-2.35 g5:0-1.75 g6:0-1.75 g7:0-1.95 g8:0-3.75 h1:.1-2.1 h1b:2.9-4.9 h2:.3-3.95 h3:.6-2.95 fe1:.6-3.55 il1:0-6.9 il2:0-7.9 il3:0-5.9 si1:0-5.9 si2:0-4.9 sk1:0-3.9 sk3:.8-2.95 sk4:.7-2.15 sv1:0-2.2 sv2:.2-2.9 sv3:0-1.55 sv4:0-2.95 e2:0-1.1""".split())
CP={'a':'East Shield · Polish General Staff · 2025','s':'Barrier storage, Poland · Polish General Staff · Jan 2026','SE':'East Shield site, Poland · Super Express · Nov 2026','bb':'Baobab · Super Express · Nov 2026','t':'Obstacle tests, Poland · Polska Zbrojna · 2024, archive','m':'Baobab-K · HSW · 2023, archive','b':'Exercise in Poland · Polska Zbrojna · 2024, archive','ab':'Abrams, Polish army · Polska Zbrojna · 2025, archive','l':'Leopard 2, Polish army · Polska Zbrojna · Nov 2026','k':'K2, Polish army · Polska Zbrojna · 17 Dec 2026','p':'Polish soldiers · Polska Zbrojna · Jan 2026','tr':'Training, Poland · Polska Zbrojna · 2024, archive','n':'Night patrol, Belarus border · Polska Zbrojna · 2025, archive','fl':'Night patrol, Belarus border · Polska Zbrojna · 2025, archive','ru':'Exercise in Russia · Russian MoD · 2021, archive','sw1':'Biebrza marshes, Poland · BMBMEDIA · 2020, archive','sw2':'Narew marshes, Poland · Just Fly Drone · 2016, archive','sw3':'Białowieża Forest, Poland · WatchMan · 2023, archive','sw4':'Białowieża Forest, Poland · WatchMan · 2023, archive','kg1':'Kaliningrad · "Russia, but really" · 2021, archive','kg2':'Kaliningrad · "Russia, but really" · 2021, archive','kg5':'Kaliningrad · "Russia, but really" · 2021, archive','kg3':'Baltiysk, Kaliningrad region · S. Prokoshkin · 2020, archive','kg4':'Baltiysk, Kaliningrad region · S. Prokoshkin · 2020, archive','tu1':'Donald Tusk · KPRM · 22 Dec 2026','tu2':'Donald Tusk, border guard post · KPRM · 23 Dec 2026','to1':'Cezary Tomczyk in parliament · Sejm · 17 Sep 2026','to2':'Cezary Tomczyk · MON · 2024, archive','na1':'NATO headquarters · NATO · Dec 2026','na2':'NATO headquarters · NATO · Feb 2026','kr':'Moscow · Kremlin · 9 May 2026','em':'Russian embassy, Warsaw · Fasolinka Waw · 2022, archive','dk':'East Shield press conference · MON · 21 Aug 2026','g':'Kaliningrad border · Polish Border Guard · Nov 2026','h':'Polish Border Guard · Dec 2026','fe':'Kaliningrad border fence · Polish Border Guard · 2023, archive','il1':'Il-76, Kaliningrad · D. Salamatin · 2019, archive','il2':'Il-76, Kaliningrad · Turist bez chemodana · 2020, archive','il3':'Il-76 · 2018, archive','si1':'Sirens in Lublin · adamwhiterex · 20 Nov 2026','si2':'Nowy Lipowiec, Poland · Radio Lublin · 20 Nov 2026','sk':'Counter-drone radar · APS · 2023, archive','sv':'SAN tests, Ustka · PGZ · Dec 2026','e':'East Shield · MON · Dec 2026','mi':'Obstacle tests, Poland · Polska Zbrojna · 2024, archive'}
import re
def grp(k):
    if k in CP:return k
    p=re.match(r'[a-z]+',k)[0]
    return 'SE' if p in('di','ro','dz','of','ca','ch','hh','tk','ld','dg') else p
ARCH=lambda k:'archive' in CP[grp(k)]
TXT="""0 ru5|2.3 M hook|6.5 I ditch|9.3 ro1|12.5 I strip|17.4 ro4|19.9 I mines|24.0 bb2|26.1 M rutka|32.8 kr1|35.6 kr2|39.2 ru3|41.9 ru4|44.2 hh3|46.0 di1|48.9 ro5|50.7 a6|52.3 S tease
55.9 g6|57.3 M kal|66.4 di2|69.9 H tank|74.6 l2|76.9 dz1|79.7 b3|83.0 p1|85.9 p2|90.0 ca1|94.2 dg1|98.0 a13|99.9 a16|102.0 tr3|105.4 l3
109.8 ru6|112.1 t5|114.4 H hedge|120.2 t6|122.5 t3|124.8 ro3|129.0 s2|132.2 s1|135.1 s4|137.8 a5|139.7 a2|142.2 a7|144.0 s5|146.0 s6|147.9 tk1|150.4 tk2|152.4 a10|154.8 dk1|157.5 a1|159.9 to1|164.5 a17|167.3 ld1|169.4 di2@2.8|171.8 hh4|174.3 I strip2
178.2 k6|181.0 p3|183.0 b1|186.2 m1|189.0 m5|191.2 a12|193.0 a4|195.0 k4|197.6 k5|201.5 ab2
205.2 mi1|206.7 a9|208.4 t7|211.0 fe1|213.4 tu1|219.4 e2|220.7 h3|223.5 bb3|225.1 bb4|226.9 ab1|229.6 tr2|231.9 g8|234.4 sw4|237.6 sw3|241.1 m4
244.4 H baobab|251.5 m2|254.6 m6|258.4 bb2|260.6 bb4|262.5 dk2|265.2 I order|275.3 m5|278.7 g5|280.5 n3|283.0 g4|285.4 n6
288.0 ru9|290.1 ru8|292.0 ru2|294.0 S molin|307.9 M 210|314.7 g7|317.0 h1b|319.0 fe1|321.5 hh1|324.0 hh4|326.9 ro3@2.4|330.3 s4|333.0 s2|335.6 dz1|338.9 ld2|342.0 tk2|344.4 a2|346.9 tk1|350.6 ca1@2.5
353.7 h3|356.0 a11|357.5 M 470|365.2 a9|366.9 a11|368.5 sw2|371.0 sw1|372.8 sw3|374.4 a6|376.6 s1|378.7 M bar|384.3 k3|386.9 sw4@2|389.7 S old|393.0 hh3|395.4 M around
401.3 sk3|404.2 si1|408.7 tu1@4|412.0 si2|416.3 sk1|420.0 sk4|421.9 sv1|424.6 sv2|427.3 to1@3.1|431.0 sv3|432.9 sv4|436.6 ro1@2.5|439.4 h1
441.4 n2|445.0 n8|447.6 fl3|450.2 M night|456.15 X tusk
456.15 h2|459.3 tu2|463.2 fl2|465.2 fl1|469.8 n7|474.0 kg5|477.7 n9|479.7 n1|481.4 g1|483.0 kg2|488.2 ro4|491.0 m1|493.8 fl1
498.4 kg4|501.4 kg1|503.95 X putin
503.95 M ukfr|510.0 kg3|513.5 kr2|518.0 M block|524.9 em1|530.6 em2|535.9 ru7|538.6 h2|540.6 P nolbert|544.0 M troops|552.0 na1|553.5 na2|555.4 kg1@3|558.6 p4|560.6 p2@3|562.6 ru1|564.4 a3|566.4 a8
567.9 hh2|571.2 M art5|577.4 na2|579.4 na1|581.1 l4|585.2 dk1@3|590.4 M balt|597.2 k2|599.1 X kk
599.1 dk2@2.6|602.4 k6@2|605.5 l3@1|609.4 ru3|611.4 I stop|615.3 a7|617.0 s5|619.2 s6|621.0 g4|623.4 a5|625.2 a12|626.9 p1|630.3 a1|633.1 ld3|637.8 sw2@3|640.4 sw1@2|643.2 il1|645.5 M il76|650.1 il2|652.4 I last|657.2 h1b|659.2 a17|661.8 l4|665.4 k4@1.6|668.4 k5"""
SCN={'hook':m_hook,'rutka':m_rutka,'kal':m_kal,'210':m_210,'470':m_470,'bar':m_bar,'around':m_around,'night':m_night,'ukfr':m_ukfr,'block':m_block,'troops':m_troops,'art5':m_art5,'balt':m_balt,'il76':m_il76,'ditch':i_ditch,'strip':i_strip,'mines':i_mines,'strip2':i_strip2,'stop':i_stop,'order':i_order,'last':i_last,'molin':s_molin,'tease':s_tease,'old':s_old,'tank':h_tank,'hedge':h_hedge,'baobab':h_baobab}
SH=[];ins=0.0
its=[x.strip() for x in TXT.replace('\n','|').split('|') if x.strip()];used={};err=[]
off=0.0
for n,x in enumerate(its):
    p=x.split();r=float(p[0])
    if len(p)==3 and p[1]=='X':
        c=VM['clips'][p[2]];st={'tusk':456.15,'putin':503.95,'kk':599.1}[p[2]];seg=[s for a,b,s in VM['seg'] if abs(a-st)<.01][0];t=seg-(c[1]-c[0]+(.24 if p[2]=='kk' else .6));SH.append([t,'X',p[2]])
    else:
        t=o(r)
        if len(p)==2:
            k,_,i=p[1].partition('@');SH.append([t,'C',k,float(i) if i else None]);used[k]=used.get(k,0)+1
        else:SH.append([t,p[1],p[2]])
for i,s in enumerate(SH):
    s.insert(1,SH[i+1][0] if i+1<len(SH) else END)
    if s[1]-s[0]<=0:err.append(('order',s))
    if s[2]=='C':
        k=s[3];a,b=map(float,U[k].split('-'));a=a if s[4] is None else max(a,s[4]);d=s[1]-s[0];v=min(1,(b-a)/d);v=1.0 if v>.965 and (b-a)>=d*.965 else v;s[4]=a;s.append(v)
        if v<.70:err.append(('slow',round(s[0],1),k,round(d,2),round(b-a,2),round(v,2)))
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
OV=[secT(55.95,'1 · THE DITCH'),secT(109.8,'2 · THE CONCRETE'),secT(205.2,'3 · THE EMPTY LINE'),secT(288.0,'4 · SEEN FROM SPACE'),secT(401.3,'5 · THE LINE IN THE SKY'),secT(441.4,'6 · THE NIGHT OF THE FLASHLIGHTS'),secT(498.4,'7 · WHAT MOSCOW SEES'),secT(567.9,'8 · BEFORE NATO DECIDES'),secT(609.4,'9 · SO, IS THE TANK STOPPED?'),
P_(186.5,191.2,'NOW OR WAIT? COMMENT BELOW'),
P_(199.5,205.2,'SUBSCRIBE TO NORTHBOUND'),
(o(668.6),END,lambda g,t,d:bot(g,'SUBSCRIBE TO NORTHBOUND',t)),
(VM['clips']['tusk'][0]-.3,VM['clips']['tusk'][1]+.3,lambda g,t,d:(bot(g,'DONALD TUSK, 3 NOV 2026',t-.2,None,H-242),subT(g,'"Individuals with flashlights."',t-.2))),
(VM['clips']['putin'][0]-.3,VM['clips']['putin'][1]+.3,lambda g,t,d:(bot(g,'VLADIMIR PUTIN, 10 DEC 2026',t-.2,None,H-242),subT(g,'"We will strengthen the military component for the defense of Kaliningrad."',t-.2))),
(VM['clips']['kk'][0]+.1,VM['clips']['kk'][1]+.1,lambda g,t,d:bot(g,'"POLAND WILL PROVIDE SUCH SUPPORT ON ITS OWN"',t))]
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
def shot(n,T):
    s=SH[n];t=T-s[0];d=s[1]-s[0];k=s[2]
    if k=='C':
        key=s[3];im=FRS(re.sub('b$','',key) if key=='h1b' else key,s[4]+t*s[5],s[5]==1)
        if grp(key) in('n','fl'):im=cv2.LUT(im,NIGHT)
        z=1.0+.09*t/d
        im=cv2.warpAffine(im,np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H),flags=cv2.INTER_LINEAR);cp=CP['h' if key=='h1b' else grp(key)]+(' · another section, illustrative' if key=='ro3' and s[4]>2 else '');g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,cp);return g
    if k in 'MIS':return G(SCN[s[3]](t,d))
    if k=='H':return G(SCN[s[3]](t,d,FRS))
    if k=='P':
        global NB
        if 'NB' not in globals():NB=cv2.imread(VP+'o9_01.jpg')
        h,w=NB.shape[:2];z=max(W/w,H/h)*(1.03+.05*t/d);im=cv2.warpAffine(NB,np.float64([[z,0,W/2-w/2*z],[0,z,H/2-h*.47*z]]),(W,H),flags=cv2.INTER_AREA);g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,'General Krzysztof Nolbert, Jul 2024 (archive) · U.S. Navy via DVIDS');return g
    if k=='X':
        if s[3]=='kk':
            g=G(look(FRS('ab3',.1+t*.68),T,t,s[0]));hud(g,T,False);capP(g,CP['ab']);return g
        f={'tusk':'CLIP1_OFFICIAL_KPRM_2026-11-03.mp4','putin':'CLIP2_OFFICIAL_KREMLIN_2026-12-10.mp4'}[s[3]];a=0.0 if s[3]=='tusk' else 3.95
        c=CAPS.get(f) or CAPS.setdefault(f,cv2.VideoCapture(VP+f));fp=c.get(5);c.set(1,int(max(a+t-.3,0)*fp));ok,im=c.read();h,w=im.shape[:2]
        x,y,cw=(0,0,w) if s[3]=='tusk' else (0,int(h*.27) if a+t-.3<4.80 else 0,int(w*.655));ch=int(cw*9/16);im=cv2.resize(im[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_LANCZOS4);g=G(look(im,T,t,s[0]));hud(g,T,False);capP(g,'Donald Tusk, Warsaw, 3 Nov 2026 · KPRM' if s[3]=='tusk' else 'Vladimir Putin, Moscow, 10 Dec 2026 · Kremlin');return g
PCROP=lambda w:(int(w*.0),int(w*.0),int(w*.655))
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
        cv2.imwrite('/home/claude/work/n34/st.jpg',np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,86])
    elif m=='m':   # one still from the middle of every shot, numbered
        a,b=int(sys.argv[2]),int(sys.argv[3]);r=[]
        for i in range(a,min(b,len(SH))):
            s=SH[i];T=s[0]+(s[1]-s[0])*.62;f=cv2.resize(frame(T),(480,270),interpolation=cv2.INTER_AREA);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,0,0),4);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,255,255),1);r.append(f)
        while len(r)%4:r.append(r[0]*0)
        cv2.imwrite(sys.argv[4],np.vstack([np.hstack(r[i:i+4]) for i in range(0,len(r),4)]),[1,84])
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','22','-maxrate','4600k','-bufsize','14M','-g','60','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sys.argv[4]],stdin=subprocess.PIPE)
        import time;t0=time.time()
        for i in range(a,b):
            p.stdin.write(cv2.cvtColor(np.ascontiguousarray(frame(i/30)),cv2.COLOR_BGR2RGB).tobytes())
            if i%600==0:print(i,round(time.time()-t0),flush=True)
        p.stdin.close();p.wait();print('done',a,b,flush=True)
