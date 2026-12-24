import cv2,numpy as np,cairocffi as C,json,math,sys,subprocess
W,H,F=1920,1080,30
S='/tmp/s/'
AM=(1,.706,.122);RD=(1,.23,.19);WH=(1,1,1);TL=(.22,.80,.78)
cl=lambda x:0. if x<0 else 1. if x>1 else x
def eo(x):x=cl(x);return 1-(1-x)**3
def eio(x):x=cl(x);return x*x*(3-2*x)
def back(x):
    x=cl(x);c=1.5;return 1+(c+1)*(x-1)**3+c*(x-1)**2
class G:
    def __init__(s,im):
        s.b=np.empty((H,W,4),np.uint8);s.b[...,:3]=im;s.b[...,3]=255
        s.sf=C.ImageSurface.create_for_data(memoryview(s.b).cast('B') if False else s.b,C.FORMAT_RGB24,W,H);s.c=C.Context(s.sf)
        s.c.set_line_join(C.LINE_JOIN_ROUND);s.c.set_line_cap(C.LINE_CAP_ROUND)
    def out(s):s.sf.flush();return s.b[...,:3]
def path(c,pts,close=False):
    c.new_path();c.move_to(*pts[0])
    for p in pts[1:]:c.line_to(*p)
    if close:c.close_path()
def partial(pts,f):
    p=np.vstack([pts,pts[:1]]).astype(float);d=np.hypot(*np.diff(p,axis=0).T);L=np.r_[0,np.cumsum(d)];t=L[-1]*f
    i=min(np.searchsorted(L,t),len(p)-1)
    if i==0:return p[:1]
    q=p[i-1]+(p[i]-p[i-1])*((t-L[i-1])/max(d[i-1],1e-6));return np.vstack([p[:i],q])
def border(g,pts,f,col,w=6,a=1):
    if f<=0 or a<=0:return
    c=g.c;q=partial(np.asarray(pts),f)
    if len(q)<2:return
    for ww,aa in((w*5,.07),(w*3.2,.12),(w*1.9,.22)):
        path(c,q,f>=1);c.set_line_width(ww);c.set_source_rgba(*col,aa*a);c.stroke()
    path(c,q,f>=1);c.set_line_width(w);c.set_source_rgba(*col,a);c.stroke()
    path(c,q,f>=1);c.set_line_width(w*.35);c.set_source_rgba(1,1,1,.85*a);c.stroke()
    if f<1:
        x,y=q[-1]
        for r,aa in((22,.18),(12,.4),(6,1)):c.arc(x,y,r,0,7);c.set_source_rgba(1,1,1,aa*a);c.fill()
def fill(g,pts,col,a):
    path(g.c,pts,True);g.c.set_source_rgba(*col,a);g.c.fill()
def tw(c,t,sz,f):c.select_font_face(f);c.set_font_size(sz);return c.text_extents(t)[4]
def tag(g,x,y,t1,t2,t,col=AM,to=None,s1=54,s2=30,al='l',out=None):
    """box opens from the bar; line runs to the object first. t = seconds since start, out = seconds since closing"""
    k=1 if out is None else 1-eo(out/.25)
    if t<=0 or k<=0:return
    c=g.c;w=max(tw(c,t1,s1,'OswaldHL700'),tw(c,t2,s2,'OswaldHL500') if t2 else 0)+58;h=s1*1.32+(s2*1.5 if t2 else 0)+16
    if al=='r':x=x-w
    if to is not None:
        f=eo(t/.3)*k;ax,ay=to;bx=x if ax<x else x+w;by=y+h/2;mx=bx+(-46 if ax<x else 46)
        P=np.array([[ax,ay],[mx,by],[bx,by]],float);d=np.hypot(*np.diff(P,axis=0).T);L=d.sum()*f
        q=[P[0]]
        for i in(0,1):
            if L>=d[i]:q.append(P[i+1]);L-=d[i]
            else:q.append(P[i]+(P[i+1]-P[i])*L/d[i]);break
        for ww,cc,aa in((7,(0,0,0),.45),(3.2,WH,1)):path(c,q);c.set_line_width(ww);c.set_source_rgba(*cc,aa*k);c.stroke()
        c.arc(ax,ay,9*back(t/.25)*k,0,7);c.set_source_rgb(*col);c.fill_preserve();c.set_line_width(3);c.set_source_rgb(1,1,1);c.stroke()
    o=eo((t-.22)/.35)*k
    if o<=0:return
    c.save();ox=x if (to is None or to[0]<x or al!='r') else x+w-w*o
    if al=='r' and to is not None and to[0]>x:c.rectangle(x+w-w*o,y-4,w*o,h+8)
    else:c.rectangle(x,y-4,w*o,h+8)
    c.clip()
    c.rectangle(x,y,w,h);c.set_source_rgba(.024,.045,.09,.90);c.fill()
    bx=x+w-10 if (al=='r' and to is not None and to[0]>x) else x
    c.rectangle(bx,y,10,h);c.set_source_rgb(*col);c.fill()
    tx=x+30 if bx==x else x+24
    c.select_font_face('OswaldHL700');c.set_font_size(s1);c.set_source_rgb(1,1,1);c.move_to(tx,y+s1*1.12+3);c.show_text(t1)
    if t2:c.select_font_face('OswaldHL500');c.set_font_size(s2);c.set_source_rgb(*[.35+.65*v for v in col]);c.move_to(tx,y+s1*1.32+s2*1.12);c.show_text(t2)
    c.restore()
def cap(g,txt,a=1):
    c=g.c;w=tw(c,txt,24,'OswaldHL500');c.rectangle(W-w-60,H-62,w+36,40);c.set_source_rgba(0,0,0,.55*a);c.fill()
    c.move_to(W-w-42,H-33);c.set_source_rgba(1,1,1,.92*a);c.show_text(txt)
def contour(m,step=3):
    c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=cv2.contourArea)[:,0].astype(float)
    k=9;p=np.vstack([c[-k:],c,c[:k]]);ker=np.ones(2*k+1)/(2*k+1)
    q=np.stack([np.convolve(p[:,i],ker,'valid') for i in(0,1)],1);return q[::step]
def roll(p,i):return np.roll(p,-i,axis=0)
class Freeze:
    def __init__(s,frame,mask,cx,cy,z=.055):
        s.z=z;s.d=0
        s.f=frame;s.m=mask;s.c=(cx,cy)
        sm=cv2.resize(frame,(W//4,H//4),interpolation=cv2.INTER_AREA);sm=cv2.GaussianBlur(sm,(0,0),3.2)
        gr=cv2.cvtColor(cv2.cvtColor(sm,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);sm=cv2.addWeighted(sm,.35,gr,.65,0)
        sm=cv2.LUT(sm,(np.arange(256)*.40).astype(np.uint8).reshape(1,-1));tint=np.full_like(sm,(34,18,8));sm=cv2.add(sm,tint)
        s.bg=cv2.resize(sm,(W,H),interpolation=cv2.INTER_CUBIC)
        a=cv2.GaussianBlur(mask,(0,0),1.0);s.a=a
        sh=cv2.GaussianBlur(cv2.resize(mask,(W//4,H//4)),(0,0),7);s.sh=cv2.resize(sh,(W,H))
        s.pts=contour(mask)
    def M(s,k):z=1+(s.z+s.d)*k;return np.float64([[z,0,s.c[0]*(1-z)],[0,z,s.c[1]*(1-z)]])
    def tr(s,p,k):M=s.M(k);return np.asarray(p,float)@M[:,:2].T+M[:,2]
    def draw(s,k,dim=0):
        """k 0..1 how far the object has popped out; dim darkens the object while a part is explained"""
        if k<=0:return s.f.copy()
        M=s.M(k);b=cv2.addWeighted(s.f,1-k,s.bg,k,0)
        sh=cv2.warpAffine(s.sh,M+np.float64([[0,0,10],[0,0,22]]),(W,H));b=cv2.multiply(b,cv2.merge([255-cv2.convertScaleAbs(sh,alpha=.6*k)]*3),scale=1/255)
        f=cv2.warpAffine(s.f,M,(W,H),flags=cv2.INTER_CUBIC);a=cv2.warpAffine(s.a,M,(W,H))
        if dim>0:f=cv2.convertScaleAbs(f,alpha=1-.34*dim)
        a3=cv2.merge([a]*3);return cv2.add(cv2.multiply(f,a3,scale=1/255),cv2.multiply(b,255-a3,scale=1/255))
def flash(im,a):return cv2.addWeighted(im,1-a,np.full_like(im,255),a,0) if a>0 else im

# ---------- A: truck ----------
PF=[cv2.imread(f'{S}p_{i:02d}.jpg') for i in range(1,26)]
FA=Freeze(PF[12],cv2.imread('truck_m.png',0),900,470,.14)
parts=json.load(open('parts.json'));pm={}
for k,p in parts.items():
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.int32(p)],255)
    if k!='gun':m=cv2.bitwise_and(m,cv2.dilate(FA.m,np.ones((3,3),np.uint8)))
    pm[k]=(cv2.GaussianBlur(m,(0,0),1.2),contour(m,2) if k!='gun' else np.array(p,float))
STEPS=[('radar',2.9,4.35,'RADAR','FINDS THE TARGET',(560,130),'r',(716,245)),
       ('gun',4.45,5.9,'30 MM CANNON','FOR CLOSE TARGETS',(1400,345),'l',(1203,378)),
       ('pod',6.0,7.5,'MISSILE TUBES','RANGE: UP TO 20 KM',(1400,470),'l',(1190,425))]
def sceneA(t):
    T0,T1=.8,7.75
    if t<T0:im=PF[min(12,int(t/T0*12))];g=G(im);cap(g,'Pantsir-S1 · Russian MoD · archive');return g.out()
    if t>=T1+.3:im=PF[min(24,12+int((t-T1-.3)/.95*12))];g=G(im);cap(g,'Pantsir-S1 · Russian MoD · archive');return g.out()
    FA.d=.05*cl((t-T0)/7);u=t;k=eo((u-T0)/.4)*(1-eio((u-T1)/.3));dim=0;act=None
    for s in STEPS:
        if s[1]<=u<s[2]+.2:act=s
    dim=eo((u-2.8)/.3)*(1-eo((u-7.4)/.25))
    im=FA.draw(k,dim)
    if act and dim>0:
        M=FA.M(k);a=cv2.warpAffine(pm[act[0]][0],M,(W,H));f=cv2.convertScaleAbs(cv2.warpAffine(FA.f,M,(W,H),flags=cv2.INTER_CUBIC),alpha=1.28,beta=0)
        a=cv2.convertScaleAbs(a,alpha=eo((u-act[1])/.25)*(1-eo((u-act[2])/.2)));a3=cv2.merge([a]*3)
        im=cv2.add(cv2.multiply(f,a3,scale=1/255),cv2.multiply(im,255-a3,scale=1/255))
    im=flash(im,.55*(1-cl((u-T0)/.16)))
    g=G(im);o=1-eo((u-T1)/.2)
    border(g,FA.tr(roll(FA.pts,0),k),eio((u-T0-.1)/.95),WH if dim<.5 else (.75,.78,.82),6,o*(1-.6*dim))
    tag(g,1400,120,'PANTSIR-S1','RUSSIAN AIR-DEFENSE TRUCK',u-1.35,AM,None,66,32,out=u-T1 if u>T1 else None)
    for n,a,b,t1,t2,xy,al,pt in STEPS:
        if a<=u<b+.3:
            p=FA.tr(pm[n][1],k);border(g,p,eio((u-a)/.45),AM,5,1-eo((u-b)/.2))
            tag(g,*xy,t1,t2,u-a-.15,AM,FA.tr([pt],k)[0],50,29,al,out=u-b if u>b else None)
    cap(g,'Pantsir-S1 · Russian MoD · archive');return g.out()
# ---------- B: person ----------
RF=[cv2.imread(f'{S}r_{i:02d}.jpg') for i in range(1,76)]
FB=Freeze(RF[29],cv2.imread('rutte_m.png',0),1020,620)
def sceneB(t):
    T0,T1=1.,4.3
    c='NATO HQ · NATO'
    if t<T0:g=G(RF[min(29,int(t*30))]);cap(g,c);return g.out()
    if t>=T1+.3:g=G(RF[min(74,29+int((t-T1-.3)*30))]);cap(g,c);return g.out()
    FB.d=.05*cl((t-T0)/3.5);k=eo((t-T0)/.4)*(1-eio((t-T1)/.3));g=G(flash(FB.draw(k),.5*(1-cl((t-T0)/.16))))
    p=FB.tr(FB.pts,k);i=int(np.argmax(p[:,1]-p[:,0]*.5));border(g,roll(p,i),eio((t-T0-.1)/1.0),AM,7,1-eo((t-T1)/.2))
    tag(g,110,400,'MARK RUTTE','NATO SECRETARY GENERAL',t-T0-.55,AM,None,78,36,out=t-T1 if t>T1 else None)
    cap(g,c);return g.out()
# ---------- C: satellite ----------
D='/home/claude/northbound-video-export/'
s25=cv2.imread(D+'v34/assets/img_sat_kamenka_2025.jpg');s26=cv2.imread(D+'v34/assets/img_sat_kamenka_2026.jpg');air=cv2.imread(D+'v47/assets/img_st_sat2.jpg')
lm=np.zeros(s25.shape[:2],np.uint8);lm[236:258,1179:1238]=255
def real_patch():
    fs=__import__('glob').glob('/tmp/s/t/*.jpg');xy=[tuple(map(int,f.split('/')[-1][:-4].split('_'))) for f in fs];x0=min(x for x,_ in xy);y0=min(y for _,y in xy)
    ox,oy=1120+1531,190+1715;out=np.zeros((120,180,3),np.uint8)
    for tx in range(ox//256,(ox+180)//256+1):
        for ty in range(oy//256,(oy+120)//256+1):
            t=cv2.imread(f'/tmp/s/t/{x0+tx}_{y0+ty}.jpg');sx,sy=tx*256-ox,ty*256-oy
            a,b=max(sx,0),min(sx+256,180);c,d=max(sy,0),min(sy+256,120);out[c:d,a:b]=t[c-sy:d-sy,a-sx:b-sx]
    return out
PT=real_patch()
def lab(i):   # the road-sign label sits on the picture: put the real ground (2016 layer, same scale) back under it
    m=np.zeros((120,180),np.uint8);m[40:75,52:126]=255
    d=i[190:310,1120:1300];g=d.copy();q=PT.astype(np.float32);ring=cv2.dilate(m,np.ones((25,25)))-m
    for c in range(3):
        a,b=d[...,c][ring>0].astype(np.float32),q[...,c][ring>0];q[...,c]=(q[...,c]-b.mean())*(a.std()/max(b.std(),1))+a.mean()
    a=cv2.GaussianBlur(m,(0,0),2.5)[...,None]/255.;i=i.copy();i[190:310,1120:1300]=np.clip(d*(1-a)+q*a,0,255).astype(np.uint8);return i
s25=lab(s25);s26=lab(s26)
def match(a,b,k=.55):
    a=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32);b=cv2.cvtColor(b,cv2.COLOR_BGR2LAB).astype(np.float32)
    m,s=a.mean((0,1)),a.std((0,1));M,Q=b.mean((0,1)),b.std((0,1));r=(a-m)/s*(s+(Q-s)*k)+m+(M-m)*k
    return cv2.cvtColor(np.clip(r,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
s25=match(s25,s26)
UP=3;OX,OY=700,20
def big(i):
    r=cv2.resize(i[OY:OY+420,OX:OX+680],None,fx=UP,fy=UP,interpolation=cv2.INTER_LANCZOS4);return cv2.convertScaleAbs(cv2.addWeighted(r,1.55,cv2.GaussianBlur(r,(0,0),2.2),-.55,0),alpha=1.12,beta=3)
b25,b26=big(s25),big(s26)
# world = screenshot pixels. Points seen in both pictures -> affine from Airbus to world
uv=np.float32([(529,118),(456,570),(754,585),(674,627),(629,627),(754,542),(141,840),(254,830)]);wd=uv/3.6+np.float32([900,70])
ap=np.float32([(655,99),(547,381),(922,392),(820,418),(766,418),(923,366),(147,551),(287,545)])
A2W,inl=cv2.estimateAffine2D(ap,wd,ransacReprojThreshold=4);res=np.hypot(*(ap@A2W[:,:2].T+A2W[:,2]-wd).T)
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1]=='s':print('fit error px',res.round(1),inl.ravel(),A2W.round(3).tolist())
h3=lambda m:np.vstack([m,[0,0,1]])
abig=cv2.resize(air,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4);abig=cv2.addWeighted(abig,1.4,cv2.GaussianBlur(abig,(0,0),1.6),-.4,0);abig=cv2.convertScaleAbs(abig,alpha=1.18,beta=6)
EDGE=np.zeros((158,256),np.uint8);EDGE[6:152,6:250]=255;EDGE=cv2.GaussianBlur(EDGE,(0,0),2.5)
sat=json.load(open('sat.json'));w=lambda p:np.asarray(p,float)@A2W[:,:2].T+A2W[:,2]
STRIP,YARD=w(sat['strip']),w(sat['yard'])
OLD=np.array([(456,455),(486,385),(545,378),(553,460),(572,455),(574,572),(456,574)])/3.6+[900,70]
def cam(cx,cy,wid):z=W/wid;return np.array([[z,0,W/2-cx*z],[0,z,H/2-cy*z],[0,0,1.]])
def acam(cx,cy,wid):return cam(cx,cy,wid)@np.linalg.inv(h3(A2W))   # world -> screen, Airbus picture shown as shot
def lerpM(a,b,k):return a+(b-a)*k
MPP=9.427
def warp(img,M):return cv2.warpAffine(img,M[:2],(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def app(M,p):return np.asarray(p,float)@M[:2,:2].T+M[:2,2]
def densify(p,n=6):
    p=np.asarray(p,float);q=np.roll(p,-1,0);return np.vstack([a+(b-a)*np.linspace(0,1,n,endpoint=False)[:,None] for a,b in zip(p,q)])
def world(t):
    e=eo(t/1.1);wid=560-140*e-10*cl(t/5.2);M=cam(1035,212,wid)
    if t>5.0:M=lerpM(M,acam(618,292+24*eio((t-9.3)/1.0),(806-34*cl((t-6)/7))),eio((t-5.0)/.9))
    return M
def sceneC(t):
    M=world(t);S2=M@np.array([[1/UP,0,OX],[0,1/UP,OY],[0,0,1.]])
    fa=eio((t-5.15)/.55)
    if t<6.3:
        im=warp(b26,S2)
        wx=int(W*eio((t-1.5)/1.3))
        if wx<W:o=warp(b25,S2);im[:,wx:]=o[:,wx:]
    if fa>0:
        a=warp(abig,M@h3(A2W)@np.diag([.5,.5,1.]));
        if t>=6.3:im=a
        else:
            q=cv2.warpAffine(EDGE,(M@h3(A2W)@np.diag([4.,4.,1.]))[:2],(W,H));q=cv2.convertScaleAbs(q,alpha=fa);q=cv2.merge([q]*3);im=cv2.add(cv2.multiply(a,q,scale=1/255),cv2.multiply(im,255-q,scale=1/255))
    if 5<t<5.9:
        v=math.sin((t-5)/.9*math.pi);z=1+.05*v;m=np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]);im=cv2.addWeighted(im,1-.45*v,cv2.warpAffine(im,m,(W,H)),.45*v,0)
    sp=app(M,densify(STRIP));yp=app(M,densify(YARD))
    # spotlight on the exact shape
    d1=eo((t-6.2)/.5)*(1-eo((t-9.3)/.3));d2=eo((t-9.45)/.4)*(1-eo((t-12.5)/.35))
    for d,p in((d1,sp),(d2,yp)):
        if d>.01:
            m=np.zeros((H//2,W//2),np.uint8);cv2.fillPoly(m,[np.int32(p*8)],255,cv2.LINE_AA,shift=4);m=cv2.resize(cv2.GaussianBlur(m,(0,0),1),(W,H))
            dk=cv2.convertScaleAbs(im,alpha=1-.52*d);m3=cv2.merge([m]*3);im=cv2.add(cv2.multiply(im,m3,scale=1/255),cv2.multiply(dk,255-m3,scale=1/255))
    g=G(im);c=g.c
    if 1.5<=t<2.8:
        for ww,aa in((46,.10),(22,.25),(6,1)):c.rectangle(wx-ww/2,0,ww,H);c.set_source_rgba(1,1,1,aa);c.fill()
    # year chips
    if t<5.1:
        for yr,x,a,col in(('2026',60,eo((t-1.75)/.3),AM),('2025',W-60,eo((t-.35)/.3)*(1-eo((t-2.45)/.25)),WH)):
            if a>0:
                q=a*(1-eo((t-4.85)/.2));wd_=tw(c,yr,84,'OswaldHL700')+56;x0=x if x<900 else x-wd_
                c.rectangle(x0,56,wd_*q,118);c.save();c.clip();c.rectangle(x0,56,wd_,118);c.set_source_rgba(.024,.045,.09,.9);c.fill();c.rectangle(x0,166,wd_,8);c.set_source_rgb(*col);c.fill()
                c.select_font_face('OswaldHL700');c.set_font_size(84);c.set_source_rgb(1,1,1);c.move_to(x0+28,146);c.show_text(yr);c.restore()
    # what was there in 2025
    op=app(M,densify(OLD));k=1-eo((t-4.9)/.2)
    if t<5.1:border(g,op,eio((t-.75)/.6),WH,5,k)
    if .75<t<2.35:tag(g,1290,430,'SMALL CLEARING','',t-.75,WH,app(M,[(1058,212)])[0],46,out=t-2.1 if t>2.1 else None)
    # growth in 2026
    if 2.9<t<5.1:
        f=eio((t-2.9)/.9);fill(g,sp,RD,.16*f*k);border(g,sp,f,RD,6,k);tag(g,1270,250,'NEW GROUND CLEARED','',t-3.3,RD,app(M,w([(645,215)]))[0],50,out=t-4.75 if t>4.75 else None)
    if d1>0:
        border(g,sp,eio((t-6.2)/1.0),RD,6,1-eo((t-9.3)/.25))
        tag(g,1290,150,'NEW FIRING RANGES','KAMENKA, RUSSIA · 60 KM FROM FINLAND',t-6.7,RD,app(M,w([(735,155)]))[0],56,30,out=t-9.2 if t>9.2 else None)
        # ruler along the strip
        r=eio((t-7.5)/.8);kk=1-eo((t-9.2)/.2)
        if r>0 and kk>0:
            a,b=app(M,w([(535,381),(541,106)]));q=a+(b-a)*r;n=(b-a)/np.hypot(*(b-a));nn=np.array([n[1],-n[0]])
            if nn[0]>0:nn=-nn
            for ww,cc in((9,(0,0,0,.5*kk)),(4,(*AM,kk))):
                c.set_line_width(ww);c.set_source_rgba(*cc);path(c,[a,q]);c.stroke()
                for e in(a,q):path(c,[e-nn*14,e+nn*14]);c.stroke()
            for i in range(1,11):
                if i/11<r:e=a+(b-a)*i/11;path(c,[e,e+nn*12]);c.set_line_width(3);c.stroke()
            v=int(round(LEN*r/50)*50);s=f'≈ {v:,} M'.replace('≈','~');ww=tw(c,'~ 1,100 M',58,'OswaldHL700');mx,my=(a+b)/2
            c.rectangle(mx-ww-88,my-48,ww+50,88);c.set_source_rgba(.024,.045,.09,.9*kk);c.fill();c.set_font_size(58);c.select_font_face('OswaldHL700');c.set_source_rgba(*AM,kk);c.move_to(mx-ww-63,my+18);c.show_text(s)
    if d2>0:
        border(g,yp,eio((t-9.45)/.7),AM,6,1-eo((t-12.5)/.3))
        tag(g,1370,800,'NEW BUILDINGS','NOT THERE A YEAR EARLIER',t-9.95,AM,app(M,w([(722,473)]))[0],56,30,out=t-12.4 if t>12.4 else None)
    cap(g,'Kamenka, Leningrad region · '+('Sentinel-2 / Copernicus, 2025 and 2026' if t<5.4 else 'Airbus DS via Reuters, 5 Nov 2026'))
    im=g.out()
    return cv2.convertScaleAbs(im,alpha=1-cl((t-13.1)/.4)) if t>13.1 else im
LEN=0
_a,_b=w([(547,381),(553,103)]);LEN=float(np.hypot(*(_a-_b))*MPP)
SC=[(sceneA,9.0),(sceneB,5.8),(sceneC,13.5)]
TOT=sum(d for _,d in SC)
def frame(T):
    x=T
    for f,d in SC:
        if x<d-1e-6:
            im=f(x)
            return flash(im,.35*(1-cl(x/.1))) if (x<.1 and T>.2) else im
        x-=d
    return np.zeros((H,W,3),np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='s':
        print('strip m',LEN,'total',TOT);ts=[float(v) for v in sys.argv[2:]];r=[cv2.resize(frame(v),(960,540),interpolation=cv2.INTER_AREA) for v in ts]
        while len(r)%2:r.append(r[-1]*0)
        cv2.imwrite('st.jpg',np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,88])
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p',sys.argv[4]],stdin=subprocess.PIPE)
        for i in range(a,b):p.stdin.write(cv2.cvtColor(np.ascontiguousarray(frame(i/F)),cv2.COLOR_BGR2RGB).tobytes())
        p.stdin.close();p.wait()
