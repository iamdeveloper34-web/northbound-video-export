import sys;sys.path.insert(0,'/home/claude/work')
import cv2,numpy as np,math,os
import nbmap as M
from hlib import *
from nbmap import obj,glow,name,country,edges,ground,push,Cam,over,BK,BB,km
HD='/home/claude/work/n34/hl/'
SHADE=None
def vig(im):
    global SHADE
    if SHADE is None:
        y,x=np.mgrid[0:270,0:480];r=np.hypot((x-240)/300,(y-135)/170);SHADE=cv2.resize(np.clip(1.06-.30*np.clip(r-.45,0,2)**1.4,0,1)*255,(W,H)).astype(np.uint8);SHADE=cv2.merge([SHADE]*3)
    return cv2.multiply(im,SHADE,scale=1/255)
SATC='Map: Sentinel-2 cloudless 2016 · Borders: Natural Earth'
def fin(im,c=None):
    g=G(vig(im))
    if c!='':T0(g.c,'Imagery: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0), contains modified Copernicus data · Natural Earth',W-40,H-18,13,'Inter',(.86,.89,.93),.55,'r',0,False,.4)
    return g
def big(g,t,x,y,sz,col=(1,1,1),a=1,al='c',f='OswaldHL700'):
    c=g.c;w=tw(c,t,sz,f);x=x-w/2 if al=='c' else x-w if al=='r' else x
    c.move_to(x,y);c.text_path(t);c.set_line_width(sz*.13);c.set_source_rgba(0,0,0,.7*a);c.stroke_preserve();c.set_source_rgba(*col,a);c.fill()
YL=(1,.824,.235);RUC=(1,.165,.122)
_TC={}
def T0(c,t,x,y,sz,font='Inter',col=(1,1,1),a=1,al='l',ls=0,bold=False,sh=.85):
    if a<=0:return
    k=(t,sz,font,col,al,ls,bold,sh)
    if k not in _TC:
        sf=C.ImageSurface(C.FORMAT_ARGB32,2000,int(sz*2)+20);cc=C.Context(sf);T1(cc,t,{'l':20,'c':1000,'r':1980}[al],int(sz*1.4)+8,sz,font,col,1,al,ls,bold,sh);_TC[k]=sf
    c.set_source_surface(_TC[k],x-{'l':20,'c':1000,'r':1980}[al],y-int(sz*1.4)-8);c.paint_with_alpha(a)
def T1(c,t,x,y,sz,font='Inter',col=(1,1,1),a=1,al='l',ls=0,bold=False,sh=.85):
    if a<=0:return
    c.select_font_face(font,C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD if bold else C.FONT_WEIGHT_NORMAL);c.set_font_size(sz)
    w=c.text_extents(t)[4]+ls*len(t);x0=x-w/2 if al=='c' else x-w if al=='r' else x
    def go():
        if ls:
            q=x0
            for ch in t:c.move_to(q,y);c.show_text(ch);q+=c.text_extents(ch)[4]+ls
        else:c.move_to(x0,y);c.show_text(t)
    for d,k in((3,.10),(2,.18),(1,.30)):   # soft dark halo instead of a box
        c.set_source_rgba(0,0,0,k*sh*a)
        for dx,dy in((d,0),(-d,0),(0,d),(0,-d)):c.save();c.translate(dx,dy);go();c.restore()
    c.set_source_rgba(*col,a);go()
def pillL(g,s,x,y,col=YL,a=1):
    if a<=0:return
    c=g.c;c.select_font_face('OswaldHL700');c.set_font_size(30);e=c.text_extents(s);w=e[4]+30
    def rr(x0,y0,ww,h,r):c.new_path();c.arc(x0+ww-r,y0+r,r,-1.5708,0);c.arc(x0+ww-r,y0+h-r,r,0,1.5708);c.arc(x0+r,y0+h-r,r,1.5708,3.1416);c.arc(x0+r,y0+r,r,3.1416,4.7124);c.close_path()
    for d,k in((8,.08),(5,.12),(2,.16)):rr(x-w/2-d,y-24-d+5,w+2*d,46+2*d,10+d);c.set_source_rgba(0,0,0,k*a);c.fill()
    rr(x-w/2,y-24,w,46,10);c.set_source_rgba(.031,.055,.094,.86*a);c.fill();c.rectangle(x-w/2,y-24,6,46);c.set_source_rgba(*col,a);c.fill()
    c.set_source_rgba(1,1,1,a);c.move_to(x+3-e[4]/2,y+10);c.show_text(s)
fa=lambda t,out=None:cl(t/.3)*(1 if out is None else 1-cl(out/.25))
def bot(g,s,t,out=None,y=H-150):pillL(g,s,W/2,y,YL,fa(t,out))
def bigL(g,s,x,y,t,sz=104,out=None):
    a=fa(t,out)
    if a<=0:return
    k=back(t/.5);c=g.c;c.save();c.translate(x,y);c.scale(k,k);c.select_font_face('OswaldHL700');c.set_font_size(sz);e=c.text_extents(s);c.move_to(-e[4]/2,sz*.36);c.text_path(s);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_width(10);c.set_source_rgba(0,0,0,.65*a);c.stroke_preserve();c.set_source_rgba(1,1,1,a);c.fill();c.restore()
def pinL(g,x,y,s,t,col=RUC,dy=-56):
    a=fa(t)
    if a<=0:return
    c=g.c;c.new_path();c.arc(x,y,11,0,7);c.set_source_rgba(*col,a);c.fill_preserve();c.set_line_width(4);c.set_source_rgba(1,1,1,a);c.stroke()
    if s:pillL(g,s,x,y+dy,col,a)
def capP(g,s):T0(g.c,s,60,H-38,17,'Inter SemiBold',(.92,.94,.97),.82,'l',1)
RUSF=0
BRKm=km(BK)
# ---------------- maps ----------------
def m_hook(t,d):
    c=push(t,d,(21.4,55.2,6.6),(21.15,54.42,8.25),1.0);im=ground(c);im=edges(im,c,['LT','BY'],.25);im=country(im,c,'PL',eo((t-.3)/.5),.72);im=country(im,c,'KAL',eo(t/.4),.78)
    im=glow(im,c.pts(BK)+[0,-7],(50,50,255),eio((t-.5)/.8),6);im=name(im,c,'KALININGRAD',21.1,54.74,98,eo((t-.15)/.4));im=name(im,c,'POLAND',20.6,53.86,95,eo((t-.8)/.4))
    y=54.80-.33*eio((t-.7)/3.2);p=c.pt(22.38,y);im=obj(im,'p1_tank_ru',*p,190*2**(c.z-8.25),180,eo((t-.4)/.3));return fin(im).out()
def pin(g,x,y,t,col=RD):
    c=g.c;k=back(t/.35)
    if t<=0:return
    r=(t%1.3)/1.3;c.new_path();c.arc(x,y,16+60*r,0,7);c.set_source_rgba(*col,.7*(1-r));c.set_line_width(5);c.stroke();c.new_path();c.arc(x,y,17*k,0,7);c.set_source_rgb(*col);c.fill_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke()
RUT=(21.239,54.330)
def m_rutka(t,d):
    c=push(t,d,(18.6,53.6,5.6),(21.1,54.31,9.5),1.7);im=ground(c);f=1-.55*eo((t-1.2)/.8);im=country(im,c,'PL',eo(t/.3)*f,.62);im=country(im,c,'KAL',eo(t/.3)*f,.72)
    im=glow(im,c.pts(BK),(50,50,255),1,6,eo((t-.8)/.4));im=name(im,c,'RUSSIA',20.55,54.47,24,eo((t-1.5)/.4));im=name(im,c,'POLAND',20.55,54.17,24,eo((t-1.5)/.4))
    g=fin(im);x,y=c.pt(*RUT);pin(g,x,y,t-1.6);pillL(g,'RUTKA',x,y+58,RUC,fa(t-2.8));return g.out()
def m_kal(t,d):
    # RU mainland -> KAL -> PL (5.4 s) -> LT (7.1 s)
    c=push(t,d,(30,55.6,5.05),(21.6,54.7,7.15),2.2);im=ground(c);im=edges(im,c,['LV','BY'],.25)
    im=country(im,c,'RU',eo(t/.3)*(1-.5*eo((t-5)/.6)),.7);im=country(im,c,'PL',eo((t-5.3)/.4),.75);im=country(im,c,'LT',eo((t-7.0)/.4),.75);im=country(im,c,'KAL',eo((t-.7)/.4),.85)
    im=name(im,c,'KALININGRAD',21.45,54.72,110,eo((t-1.2)/.4));im=name(im,c,'POLAND',20.6,53.4,150,eo((t-5.5)/.4));im=name(im,c,'LITHUANIA',23.9,55.4,190,eo((t-7.2)/.4))
    g=fin(im)
    return g.out()
def m_210(t,d):
    c=push(t,d,(21.2,54.7,7.6),(21.19,54.30,8.75),1.0);im=ground(c);im=country(im,c,'KAL',1,.5);im=glow(im,c.pts(BK),(50,50,255),eio((t-.2)/1.5),8);im=name(im,c,'KALININGRAD',21.5,54.62,62,1);im=name(im,c,'POLAND',21.2,54.06,40,1)
    g=fin(im);P=c.pts(BK);A,B=P[0],P[-1];L=float(np.hypot(*(B-A)));q=t-4.0;bigL(g,f'~{int(210*eio((t-.2)/1.5))} KM',W/2,H*.63,t-.3,104)
    if q>0:
        px=L/210*2;x0=W/2-L/2;y=835;c2=g.c;k=eo(q/.4);c2.new_path();c2.rectangle(x0,y,L*k,12);c2.set_source_rgba(1,1,1,.9);c2.fill();c2.rectangle(x0-2,y-14,max(px,9)+4,40);c2.set_source_rgb(*RUC);c2.fill()
        pillL(g,'2 KM',x0+px/2,y-52,RUC,fa(q-.2));pillL(g,'210 KM',x0+L-40,y-52,(1,1,1),fa(q-.2))
    return g.out()
def line470(c,t):
    return
def m_470(t,d):
    c=push(t,d,(20.4,53.4,6.1),(20.2,53.1,7.0),1.2);im=ground(c);im=edges(im,c,['LT'],.25);im=country(im,c,'BY',eo((t-3.2)/.5)*.8,.0001) if False else im
    im=country(im,c,'PL',1,.62);im=country(im,c,'KAL',eo((t-.2)/.3),.8);im=glow(im,c.pts(BK),(20,120,255),eio((t-.4)/1.2),10);im=glow(im,c.pts(BB),(20,120,255),eio((t-1.4)/1.8),10)
    im=name(im,c,'POLAND',20.0,52.5,230,1);im=name(im,c,'RUSSIA',21.4,54.72,85,eo((t-.6)/.3));im=name(im,c,'BELARUS',25.6,53.2,170,eo((t-1.8)/.3))
    g=fin(im);bigL(g,f'{int(470*eio((t-.4)/2.8))} KM',1590,640,t-.3,120);return g.out()
def m_bar(t,d):
    c=Cam(21.9,53.15,7.0+.05*t/d);im=cv2.convertScaleAbs(country(country(ground(c),c,'PL',1,.62),c,'KAL',1,.8),alpha=.42);g=fin(im);c2=g.c;x0,Lw=210,1500
    def bar(y,a,b,col,k):
        c2.rectangle(x0+Lw*a/470,y,Lw*(b-a)/470*k,92);c2.set_source_rgb(*col);c2.fill()
    big(g,'470 KM PLAN',x0,330,56,al='l');bar(360,0,270,(.20,.52,.36),eo(t/.5));bar(360,270,470,(.62,.64,.68),eo((t-.3)/.5))
    if t>.5:big(g,'~270 KM SWAMPS, RIVERS, FOREST',x0+24,424,40,al='l');big(g,'BUILT OR IN STORAGE',x0+Lw*270/470+22,424,40,al='l')
    k=eo((t-1.0)/.5)
    if k>0:big(g,'SECURED BY AUGUST',x0,630,56,(1,1,1),k,'l');bar(660,0,100,YL,k);big(g,'~100 KM',x0+Lw*100/470+30,732,80,(1,1,1),k,'l')
    return g.out()
def m_around(t,d):
    c=push(t,d,(21.24,54.45,9.1),(21.30,54.33,10.35),1.0);im=ground(c);im=glow(im,c.pts(BK),(50,50,255),1,6);b=c.pt(21.24,54.316);s=2**(c.z-10.35)
    for r in range(3):
        for i in range(-7,8):im=obj(im,'p6_hedgehog',b[0]+i*46*s,b[1]+(r*46-20)*s,44*s,0,eo((t-.2)/.3),(3,5))
    im=name(im,c,'RUSSIA',21.05,54.42,14,1);im=name(im,c,'POLAND',21.05,54.235,14,1)
    P=np.array([b+[-10*s,-370*s],b+[-10*s,-190*s],b+[60*s,-130*s],b+[330*s,-120*s],b+[480*s,-20*s],b+[480*s,120*s],b+[430*s,250*s],b+[390*s,360*s]]);from_=np.linspace(0,1,120)
    # smooth curve
    u=np.linspace(0,len(P)-1,140);Q=np.stack([np.interp(u,range(len(P)),P[:,i]) for i in(0,1)],1);k=np.ones(21)/21;R=np.vstack([np.repeat(Q[:1],10,0),Q,np.repeat(Q[-1:],10,0)]);Q=np.stack([np.convolve(R[:,i],k,'valid') for i in(0,1)],1)
    f=eio((t-1.0)/4.2)*.97;im=glow(im,Q,(40,180,255),f,8);i=min(int(f*139),138);v=Q[min(i+2,139)]-Q[max(i-2,0)];rot=math.degrees(math.atan2(v[1],v[0]))+90
    im=obj(cv2.convertScaleAbs(im),'p1_tank_ru',*Q[i],235*s,rot,eo(t/.4),(10,14));g=fin(im);bot(g,'ILLUSTRATION',t-.5);return g.out()
def m_night(t,d):
    c=push(t,d,(20.8,54.8,7.4),(21.0,54.36,8.9),1.3);im=ground(c);im=country(im,c,'KAL',1,.55);im=cv2.multiply(im,np.full_like(im,(120,82,62)),scale=1/255)
    p=.6+.4*math.sin(t*5);im=glow(im,c.pts(BK),(60,60,255),1,8,p*eo(t/.5));im=name(im,c,'KALININGRAD',21.2,54.68,60,1);im=name(im,c,'POLAND',21.0,54.08,36,1)
    x,y=c.pt(21.0,54.36);ly=np.zeros((H//4,W//4,3),np.uint8);cv2.ellipse(ly,(int(x/4),int(y/4)),(210,34),2,0,360,(66,92,104),-1);im=cv2.add(im,cv2.resize(cv2.GaussianBlur(ly,(0,0),16),(W,H)))if t>1 else im
    g=fin(im);0;return g.out()
def m_ukfr(t,d):
    c=push(t,d,(9,53,4.75),(9.5,53.2,5.15),1.0);im=ground(c);im=country(im,c,'GB',eo((t-2.2)/.4),.8);im=country(im,c,'FR',eo((t-2.9)/.4),.8);im=country(im,c,'KAL',1,.95)
    g=fin(im);x,y=c.pt(21.4,54.7);pinL(g,x,y,'KALININGRAD',t-.3);x,y=c.pt(-1.3,52.8);pinL(g,x,y,'BRITAIN',t-2.4,(.24,.55,1));x,y=c.pt(2.4,46.8);pinL(g,x,y,'FRANCE',t-3.1,(.24,.55,1));bot(g,"PUTIN'S CLAIM",t-.9);return g.out()
def m_block(t,d):
    c=push(t,d,(20.8,55.0,6.6),(20.9,54.85,7.75),1.0);im=ground(c);im=edges(im,c,['PL','LT'],.3);im=country(im,c,'KAL',1,.85);im=name(im,c,'KALININGRAD',21.45,54.74,105,1)
    g=fin(im);x,y=c.pt(21.2,54.8);c2=g.c;a=eio((t-.4)/1.4)*2*math.pi
    if a>0:
        c2.save();c2.translate(x,y);c2.scale(1.55,1);c2.set_dash([34,22],t*30);c2.new_path();c2.arc(0,0,305,-math.pi/2,-math.pi/2+a);c2.restore();c2.set_line_width(20);c2.set_source_rgba(*RD,.25);c2.stroke_preserve();c2.set_line_width(8);c2.set_source_rgba(*RD,1);c2.stroke();c2.set_dash([])
    bot(g,"GERASIMOV'S CLAIM · NO EVIDENCE GIVEN",t-.9);return g.out()
def m_troops(t,d):
    c=Cam(21.4,54.68,8.75+.08*t/d);im=ground(c);im=country(im,c,'KAL',1,.8);x0,y0=c.pt(21.4,54.72);n=0;a0=eo((t-5.0)/.6)
    for r in range(5):
        for q in range(5):
            a=eo((t-.6-n*.05)/.25)*(1-(.86*a0 if n>=5 else 0));im=obj(im,'p2_bmp_ru',x0-250+q*150,y0-175+r*108,98,0,a,(4,6));n+=1
    g=fin(im);o1=t-4.9 if t>4.9 else None;bigL(g,'~25,000 TROOPS',W/2,120,t-.4,100,o1);bigL(g,'UNDER A FIFTH?',W/2,120,t-5.1,100);return g.out()
NAT=['PL','LT','LV','EE','DE','FR','GB']
def m_art5(t,d):
    c=push(t,d,(13,54.5,4.7),(15,54.0,5.15),1.0);im=ground(c)
    for i,k in enumerate(NAT):im=country(im,c,k,eo((t-.2-i*.22)/.35),.82)
    g=fin(im);bigL(g,'ARTICLE 5',1480,620,t-.5,110);return g.out()
def m_balt(t,d):
    c=push(t,d,(22,55.5,5.3),(24.3,56.6,6.35),1.1);im=ground(c);im=edges(im,c,['PL','BY'],.25)
    for i,(k,n,lo,la,w) in enumerate([('LT','LITHUANIA',23.9,55.35,200),('LV','LATVIA',25.0,56.85,180),('EE','ESTONIA',25.8,58.7,180)]):
        a=eo((t-.4-i*.4)/.4);im=country(im,c,k,a,.8);im=name(im,c,n,lo,la,w,a)
    g=fin(im);0;return g.out()
def m_il76(t,d):
    c=push(t,d,(25.5,57.3,5.4),(23.6,56.6,6.0),1.0);im=ground(c);im=country(im,c,'KAL',1,.9);im=country(im,c,'RU',.8,.5);A,Bz,C_=np.array(c.pt(28.6,59.95)),np.array(c.pt(20.2,59.3)),np.array(c.pt(20.8,54.9))
    u=np.linspace(0,1,80)[:,None];Q=(1-u)**2*A+2*u*(1-u)*Bz+u*u*C_;f=eio((t-.2)/(d-.4))*.96;im=glow(im,Q,(230,230,255),f,5);i=min(int(f*79),78);v=Q[i+1]-Q[max(i-1,0)];im=obj(im,'p9_il76',*Q[i],190,math.degrees(math.atan2(v[1],v[0]))+90+IL,1,(16,22))
    g=fin(im);bot(g,'ROUTE ILLUSTRATIVE',t-.7);return g.out()
IL=0
# ---------------- illustrated line ----------------
GR=None
GW,GHT=1920,2700
def gnd():
    global GR
    if GR is not None:return GR
    r=np.random.default_rng(5);n=np.zeros((GHT,GW),np.float32)
    for s,a in((300,.9),(120,.7),(40,.6),(12,.5),(4,.45),(2,.4)):n+=a*cv2.resize(r.standard_normal((GHT//s+2,GW//s+2)).astype(np.float32),(GW,GHT),interpolation=cv2.INTER_CUBIC)
    c=cv2.VideoCapture('/home/claude/northbound-video-export/foot/v52/ro4.mp4');c.set(1,40);f=c.read()[1][:,1010:1910];p=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY).astype(np.float32);p=(p-cv2.GaussianBlur(p,(0,0),45));p/=p.std()
    p=np.hstack([p,p[:,::-1],p,p[:,::-1]]);p=np.vstack([p,p[::-1],p])[:GHT,:GW];n=.45*n+1.15*np.clip(p,-3,3)
    q=cv2.resize(r.standard_normal((9,7)).astype(np.float32),(GW,GHT),interpolation=cv2.INTER_CUBIC);g=np.clip(.5+q*.45,0,1)[...,None]
    y=np.arange(GHT)[:,None];soil=np.array([70,98,122],np.float32);grass=np.array([52,92,84],np.float32);im=(soil*(1-g)+grass*g)*(1+.13*n[...,None])
    def band(y0,y1,col,m=1,sm=14):
        w=r.standard_normal(GW//60+2);w=np.interp(np.arange(GW),np.arange(len(w))*60,w)*6;a=np.clip((y-(y0+w))/sm,0,1)*np.clip(((y1+w)-y)/sm,0,1)*m;return a[...,None],np.array(col,np.float32)
    for y0,y1,col,m in((455,560,(92,128,158),.75),(800,880,(100,140,172),.85),(560,812,(58,84,108),.95),(610,770,(30,44,58),.95),(668,716,(96,92,78),.9),(930,1330,(92,126,150),.45),(1450,2050,(96,134,160),.62)):
        a,cc=band(y0,y1,col,m);im=im*(1-a)+cc*(1+.16*n[...,None])*a
    # bucket marks on the ditch walls, wheel tracks
    im=np.clip(im,0,255).astype(np.uint8)
    for x in range(0,GW,34):
        xx=x+int(r.integers(-8,8));cv2.line(im,(xx,566),(xx+4,612),(44,64,82),3,cv2.LINE_AA);cv2.line(im,(xx,768),(xx-3,806),(66,94,118),3,cv2.LINE_AA)
    for yy in(1372,1402):
        p=np.array([(x,yy+8*math.sin(x/170.)) for x in range(0,GW+20,20)],np.int32);cv2.polylines(im,[p],False,(58,82,104),13,cv2.LINE_AA)
    im=cv2.GaussianBlur(im,(0,0),1.1);R_=np.random.default_rng(2)
    for k,yy in enumerate((990,1120,1250)):
        for i in range(17):im=M.obj(im_pad(im),'p6_hedgehog',60+i*114+(57 if k%2 else 0),yy+R_.integers(-5,5),104,float(R_.integers(-16,16)),1,(9,13)) if False else paste(im,'p6_hedgehog',60+i*114+(57 if k%2 else 0),yy+int(R_.integers(-5,5)),104,float(R_.integers(-16,16)))
    GR=im;return im
def paste(im,n,x,y,h,rot=0,a=1,sh=(9,13)):
    o=M.W,M.H;M.W,M.H=im.shape[1],im.shape[0]
    try:return obj(im,n,x,y,h,rot,a,sh,1)
    finally:M.W,M.H=o
R3=np.random.default_rng(8);MN=[(110+i*170+(85 if r%2 else 0)+int(R3.integers(-18,18)),1530+r*115+int(R3.integers(-14,14))) for r in range(4) for i in range(11)]
def ill(cy,z,tank=None,mines=-1,dash=0,rot=180):
    im=gnd().copy()
    if mines>=0:
        for i,(x,y) in enumerate(MN):
            k=back((mines-i*.045)/.3)
            if k>0:im=paste(im,'p7_mine',x,y,max(74*k,4),i*37%360,1,(5,7))
    if tank is not None:im=paste(im,'p1_tank_ru',tank[0],tank[1],330,rot,1,(14,20))
    if dash>0:
        ov=im.copy();o=0
        for x in range(30,GW-30,64):
            for yy in(1470,2030):cv2.line(ov,(x,yy),(x+36,yy),(255,255,255),7,cv2.LINE_AA)
        im=cv2.addWeighted(ov,.85*dash,im,1-.85*dash,0)
    A=np.float64([[z,0,W/2-960*z],[0,z,H/2-cy*z]]);return cv2.warpAffine(im,A,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
ILC=''
def i_ditch(t,d):
    e=eio(t/(d*.95));g=fin(ill(420+190*e,1.0+.05*e,(960,60+350*eo(t/2.2))),ILC);bot(g,'ILLUSTRATION',t-.3);return g.out()
def i_strip(t,d):
    e=eio(t/1.6);g=fin(ill(1180+400*e+20*t/d,1.03-.03*e+.03*t/d,None,-1,eo((t-1.3)/.5)),ILC);bot(g,'ILLUSTRATION',t-.3);return g.out()
def i_mines(t,d):
    g=fin(ill(1660+60*t/d,1.04+.05*t/d,None,t-1.0,1),ILC);bot(g,'ILLUSTRATION',t-.5);return g.out()
def i_strip2(t,d):
    e=eio(t/1.6);g=fin(ill(1320+320*e+20*t/d,1.1+.03*t/d,None,-1,1),ILC);bot(g,'ILLUSTRATION',t-.3);return g.out()
def i_stop(t,d):
    e=eio(t/(d*.9));g=fin(ill(560+210*e,1.0,(960,300+170*eo(t/1.4))),ILC);bot(g,'ILLUSTRATION',t-.4);return g.out()
def i_order(t,d):
    b=cv2.GaussianBlur(ill(1740,1.5+.06*t/d),(0,0),5);b=cv2.convertScaleAbs(b,alpha=.72)
    n=0
    for r in range(3):
        for q in range(6):b=obj(b,'p7_mine',590+q*165-(80 if r%2 else 0)+10*t/d,330+r*215,158*back((t-.5-n*.07)/.35) if t>.5+n*.07 else 0,q*40+r*15,1 if t>.5+n*.07 else 0,(10,14),1);n+=1
    g=fin(b,ILC);bot(g,'ILLUSTRATION',t-1.4);bigL(g,'DELIVERY 2027–2029',W/2,150,t-6.6,100);return g.out()
def i_last(t,d):
    g=fin(ill(1700-40*t/d,1.0+.05*t/d,None,t-2.9,1),ILC);bot(g,'ILLUSTRATION',t-.4);return g.out()
# ---------------- satellite image with Molin's analysis ----------------
MI=cv2.imread('/home/claude/work/n34/r14_01.jpg');MB=cv2.resize(MI,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4);MB=cv2.addWeighted(MB,1.35,cv2.GaussianBlur(MB,(0,0),1.8),-.35,0)
DIT=[(238,0),(262,18),(310,52),(430,103),(530,143),(628,181),(700,199),(790,223),(885,246),(985,270),(1100,301)]
TE=[[(100,0),(170,30),(240,62),(300,92),(420,132),(560,180),(640,201),(702,214)],[(735,228),(860,262),(960,287),(1100,322)],[(0,122),(85,155),(180,188),(300,232),(420,276),(553,325)],[(803,340),(858,343),(920,365),(990,413),(1050,458),(1100,502)]]
TR_=[(12,293),(366,293),(366,480),(12,480)]
SCP='Satellite image and red markings: Clément Molin via X · capture date not confirmed'
def scam(cx,cy,w):z=W/w;return np.float64([[z,0,W/2-cx*z],[0,z,H/2-cy*z]])
def capL(g,t):capP(g,t)
def s_molin(t,d):
    e=eo(t/1.2);A=scam(550-10*cl(t/d),309,1096-60*cl(t/d)-10*e);im=cv2.warpAffine(MB,A@np.diag([.5,.5,1.]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);T=lambda p:np.asarray(p,float)@A[:,:2].T+A[:,2]
    k=1-eo((t-10.7)/.3);im=cv2.convertScaleAbs(im,alpha=1-.22*eo((t-1.8)/.4)*k)
    im=glow(im,T(DIT),(60,60,255),eio((t-2.0)/1.2),4,k)
    for p in TE:im=glow(im,T(p),(40,190,255),eio((t-3.6)/1.2),4,k)
    g=G(im);border(g,T(M_dens(TR_)),eio((t-5.2)/.8),(1,1,1),6,k);o=t-10.7 if t>10.7 else None
    capL(g,SCP);return g.out()
def M_dens(p,n=20):
    p=np.asarray(p,float);q=np.roll(p,-1,0);return np.vstack([a+(b-a)*np.linspace(0,1,n,endpoint=False)[:,None] for a,b in zip(p,q)])
def s_tease(t,d):
    e=eo(t/.5);A=scam(640,215,820-190*e-40*t/d);im=cv2.warpAffine(MB,A@np.diag([.5,.5,1.]),(W,H),flags=cv2.INTER_CUBIC);T=lambda p:np.asarray(p,float)@A[:,:2].T+A[:,2]
    im=glow(im,T(DIT),(60,60,255),eio((t-.5)/1.4),4);g=G(im);capL(g,SCP);return g.out()
def s_old(t,d):
    A=scam(420,300,760-50*t/d);im=cv2.warpAffine(MB,A@np.diag([.5,.5,1.]),(W,H),flags=cv2.INTER_CUBIC);g=G(cv2.convertScaleAbs(im,alpha=.85));0;capL(g,SCP);return g.out()
# ---------------- freeze + border on objects ----------------
FZ={}
LUTB=np.clip((np.arange(256)/255.)**.72*262,0,255).astype(np.uint8)
def gain(k,f):return cv2.LUT(f,LUTB) if k in('bb','m3') else f
def fz(k):
    if k not in FZ:
        cx,cy,z={'hh':(1010,520,.05),'bb':(760,650,.045),'tk':(1200,700,.045)}[k];FZ[k]=Freeze(gain(k,cv2.imread(HD+k+'.jpg')),cv2.imread(HD+k+'.png',0),cx,cy,z)
    return FZ[k]
FS={'hh':('hh2',.5),'bb':('m3',.9),'tk':('t4',2.2)}
def h_obj(k,title,sub,xy,steps,capt,al='l',s1=70):
    """steps: (start,end,text,sub,xy,al,point)"""
    def f(t,d,fr):
        T0,T1=min(.5,FS[k][1]),d-.35;c,ft=FS[k]
        if t<T0:g=G(gain(k,fr(c,ft-T0+t)));capP(g,capt);return g.out()
        F_=fz(k);F_.d=.03*cl((t-T0)/d);q=eo((t-T0)/.4)*(1-eio((t-T1)/.3));im=flash(F_.draw(q),.5*(1-cl((t-T0)/.16)));g=G(im);o=1-eo((t-T1)/.2)
        p=F_.tr(F_.pts,q);border(g,p,eio((t-T0-.1)/1.0),AM,7,o);title and tag(g,*xy,title,sub,t-T0-.55,AM,None,s1,34,al,out=t-T1 if t>T1 else None)
        for a,b,t1,t2,pxy,pal,pts in steps:
            if t>a:
                for j,pt in enumerate(pts):
                    x,y=F_.tr([pt],q)[0]
                    if j:
                        r=eo((t-a-.12*j)/.25)*o;g.c.new_path();g.c.arc(x,y,12*r,0,7);g.c.set_source_rgba(*AM,o);g.c.fill_preserve();g.c.set_line_width(3);g.c.set_source_rgba(1,1,1,o);g.c.stroke()
                tag(g,*pxy,t1,t2,t-a,AM,F_.tr([pts[0]],q)[0],50,29,pal,out=t-min(b,T1) if t>min(b,T1) else None)
        capP(g,capt);return g.out()
    f.fz=1;return f
h_tank=h_obj('tk','','',(110,820),[],'Obstacle test · Polska Zbrojna · October 2024, archive')
h_hedge=h_obj('hh','A "HEDGEHOG"','HEAVY CONCRETE ANTI-TANK BLOCK',(1290,130),[],'East Shield site, Poland · Super Express · November 2026')
h_baobab=h_obj('bb','BAOBAB-K','MINE-LAYING TRUCK',(1300,110),[(3.0,9,'MINE LAUNCHERS','THROW MINES ONTO THE GROUND',(1360,800),'l',[(1230,420),(420,400),(830,400)])],'Baobab-K · HSW · 2023, archive',s1=84)
def _fr(c,t,_={}):
    if c not in _:_[c]=cv2.VideoCapture('/home/claude/northbound-video-export/foot/v52/'+c+'.mp4')
    _[c].set(1,round(t*30));return _[c].read()[1]
if __name__=='__main__':
    S=dict(m_hook=4.2,m_rutka=6.7,m_kal=9.1,m_210=6.8,m_470=7.7,m_bar=5.6,m_around=5.9,m_night=5.9,m_ukfr=6,m_block=6.8,m_troops=8,m_art5=5.7,m_balt=6.8,m_il76=4.6,i_ditch=2.8,i_strip=4.9,i_mines=4.1,i_strip2=3.9,i_stop=3.9,i_order=10,i_last=4.8,s_molin=13.9,s_tease=3.5,s_old=3.3,h_tank=4.7,h_hedge=5.8,h_baobab=7.1)
    n=sys.argv[1].split(',');r=[]
    import time
    for k in n:
        k,*q=k.split('@');d=S[k];q=[float(v) for v in q] or [d*.45,d*.92]
        for v in q:
            t0=time.time();F_=globals()[k];im=F_(v,d,_fr) if hasattr(F_,'fz') else F_(v,d);print(k,v,round(time.time()-t0,2));r.append(cv2.resize(im,(800,450),interpolation=cv2.INTER_AREA))
    while len(r)%2:r.append(r[-1]*0)
    cv2.imwrite('/home/claude/work/n34/sc.jpg',np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,86])
