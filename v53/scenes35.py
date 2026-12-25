import sys;pass
import cv2,numpy as np,math,os
import nbmap as M
from hlib import *
from nbmap import *
from nbmap import obj,glow,name,country,edges,ground,push,Cam,over
SRC='/home/claude/northbound-video-export/foot/v53/src/'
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
def pin(g,x,y,t,col=RD):
    c=g.c;k=back(t/.35)
    if t<=0:return
    r=(t%1.3)/1.3;c.new_path();c.arc(x,y,16+60*r,0,7);c.set_source_rgba(*col,.7*(1-r));c.set_line_width(5);c.stroke();c.new_path();c.arc(x,y,17*k,0,7);c.set_source_rgb(*col);c.fill_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke()
#BODY
YB=(40,190,255);RB=(50,50,255);WB=(255,255,255)      # BGR line colours: open question / blocked / plain
BRs,FEs,KAs,R2s,ARMs,ABs=[smooth(p) for p in(BRG,FER,KAV,R280,ARM,ARB)]
def at(q,f):
    """point and heading on a screen polyline"""
    q=np.asarray(q,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];L=d[-1]*cl(f);p=np.array([np.interp(L,d,q[:,i]) for i in(0,1)]);e=max(d[-1]*.012,1);a=np.array([np.interp(max(L-e,0),d,q[:,i]) for i in(0,1)]);b=np.array([np.interp(min(L+e,d[-1]),d,q[:,i]) for i in(0,1)]);v=b-a;return p,math.degrees(math.atan2(v[1],v[0]))+90
def ride(im,c,path,f,spr,h,a=1,back_=False,sh=(9,13)):
    p,r=at(c.pts(path),f);return obj(im,spr,p[0],p[1],h,r+(180 if back_ else 0),a,sh)
def route(im,c,path,f=1,col=YB,w=6,a=1):return glow(im,c.pts(path),col,f,w,a)
def badge(g,x,y,n,t,col=YL,out=0):
    a=fa(t)
    if a<=0:return
    k=back(t/.4);q=g.c;q.new_path()
    for d,o_ in((9,.10),(5,.18)):q.arc(x,y,(25+d)*k,0,7);q.set_source_rgba(0,0,0,o_);q.fill()
    q.arc(x,y,25*k,0,7);q.set_source_rgba(.03,.055,.094,.94);q.fill_preserve();q.set_source_rgba(*col,1);q.set_line_width(4);q.stroke();q.select_font_face('OswaldHL700');q.set_font_size(32*k);e=q.text_extents(str(n));q.move_to(x-e[2]/2-e[0],y+11.5*k);q.set_source_rgb(1,1,1);q.show_text(str(n))
def cross(g,x,y,t,s=30):
    if t<=0:return
    k=eo(t/.3);q=g.c;q.set_line_cap(C.LINE_CAP_ROUND)
    for w,cc in((15,(0,0,0)),(9,RUC)):
        q.set_line_width(w);q.set_source_rgba(*cc,1 if w<15 else .45);q.new_path();q.move_to(x-s,y-s);q.line_to(x-s+2*s*cl(k*2),y-s+2*s*cl(k*2));q.stroke()
        if k>.5:q.move_to(x+s,y-s);q.line_to(x+s-2*s*cl(k*2-1),y-s+2*s*cl(k*2-1));q.stroke()
OVC=(35.95,46.05,7.62)
RT=[(1,BRs,(36.86,45.10)),(2,BRs,(37.25,45.21)),(3,FEs,(36.78,45.62)),(4,R2s,(36.9,46.98)),(5,ABs,(35.22,45.86))]
def five(im,c,st,t=9,dt=0,draw=None):
    """all routes; st = colour per way 1..5 (None = not drawn)"""
    for n,p,_ in RT:
        if n==2 or st[n-1] is None:continue
        f=1 if draw is None else eio((t-draw[n-1])/.7)
        im=route(im,c,p,f,st[n-1],7)
        if n==4:im=route(im,c,ARMs,f if draw is None else eio((t-draw[3]-.35)/.6),st[3],5)
    return im
def badges(g,c,ts,cols=None,t=9):
    for n,_,b in RT:
        x,y=c.pt(*b)
        if ts[n-1] is not None:badge(g,x,y,n,t-ts[n-1],(cols or [YL]*5)[n-1])
def crim(im,c,a=.35):
    ov=im.copy()
    for r in CT['CR']:cv2.polylines(ov,[np.int32(np.clip(c.pts(r),-120000,120000)*16)],True,(255,255,255),2,cv2.LINE_AA,shift=4)
    return cv2.addWeighted(ov,a,im,1-a,0)
# ---------------- maps ----------------
def m_park(t,d):
    c=push(t,d,(36.95,45.27,9.7),(36.70,45.245,11.75),2.0);im=ground(c);im=name(im,c,'CRIMEA',36.355,45.325,11,eo((t-1.2)/.5));im=name(im,c,'RUSSIA',36.90,45.17,12,eo((t-1.2)/.5))
    f=.05+.33*eio(t/2.6);im=ride(im,c,BRs,f,'p1_fueltruck',250*2**(c.z-11.75),eo(t/.3),False,(14,20));g=fin(im);p,_=at(c.pts(BRs),f);pillL(g,'20 TONNES OF DIESEL',p[0]+40,p[1]-150,YL,fa(t-2.75));return g.out()
def m_five(t,d):
    c=push(t,d,(36.6,45.3,10.0),OVC,1.5);im=ground(c);im=edges(im,c,['UA','RU'],.22);im=crim(im,c);D=[.3,.3,1.1,1.7,2.6];im=five(im,c,[YB]*5,t,0,D);im=name(im,c,'CRIMEA',34.25,45.25,110,eo((t-1)/.5));g=fin(im);badges(g,c,[.5,.8,1.4,2.2,3.0],None,t);return g.out()
def m_w1(t,d):
    c=push(t,d,(36.70,45.25,10.6),(36.545,45.275,12.35),1.8);im=ground(c);im=route(im,c,BRs,eio(t/1.6),YB,8);f=.40+.17*eio((t-.3)/3.6);im=ride(im,c,BRs,f,'p1_fueltruck',185*2**(c.z-12.3),1,False,(11,16));g=fin(im);badge(g,*(c.pt(36.63,45.262)),1,t-.6);return g.out()
def m_one(t,d):
    c=push(t,d,(36.2,45.75,8.0),OVC,1.0);im=ground(c);im=edges(im,c,['UA','RU'],.22);im=crim(im,c);im=five(im,c,[RB,RB,YB,YB,YB]);g=fin(im);badges(g,c,[-1]*5,[RUC,YL,YL,YL,YL]);cross(g,*c.pt(36.86,45.10),t-.35);return g.out()
def m_train(t,d):
    c=push(t,d,(36.66,45.25,10.7),(36.62,45.255,11.7),1.4);im=ground(c);im=route(im,c,BRs,1,YB,6);f=.18+.42*cl(t/d);im=ride(im,c,BRs,f,'p3_train3',330*2**(c.z-11.7),eo(t/.3),False,(9,13));g=fin(im);badge(g,*c.pt(36.63,45.262),2,t-.2);return g.out()
def m_three(t,d):
    c=push(t,d,(36.3,45.6,7.9),OVC,1.0);im=ground(c);im=edges(im,c,['UA','RU'],.22);im=crim(im,c);k=.75+.25*math.sin(t*4.5);im=route(im,c,BRs,1,(110,110,110),5,.7);im=five(im,c,[None,None,YB,YB,YB]);im=route(im,c,ABs,1,YB,9,k*.5);im=route(im,c,R2s,1,YB,9,k*.5);im=name(im,c,'CRIMEA',34.25,45.25,110,1)
    g=fin(im);badges(g,c,[None,None,.1,.5,.9],None,t);return g.out()
PORT=smooth([(36.80,45.222),(36.88,45.231),(37.0,45.232),(37.06,45.265),(37.075,45.32),(37.03,45.365),(36.95,45.388),(36.86,45.412),(36.79,45.425),(36.75,45.412),(36.725,45.385),(36.70,45.360),(36.672,45.341)])
def m_port(t,d):
    c=push(t,d,(36.88,45.30,10.7),(36.84,45.32,11.35),1.6);im=ground(c);f=.05+.93*eio(t/(d*.95));im=route(im,c,PORT,f,YB,6,.9);im=ride(im,c,PORT,f,'p1_fueltruck',190*2**(c.z-11.5),1,False,(11,16));return fin(im).out()
def m_ferry(t,d):
    c=push(t,d,(36.72,45.36,11.5),(36.643,45.349,13.0),1.4);im=ground(c);im=route(im,c,FEs,1,YB,6,.8);im=ride(im,c,FEs,.06+.8*eio(t/(d*1.05)),'p4_ferry',300*2**(c.z-13.0),1,False,(16,22));g=fin(im);badge(g,*c.pt(36.655,45.358),3,t-.4);x,y=c.pt(36.618,45.3575);pinL(g,x,y,'KERCH',t-1.2,YL,-54);return g.out()
def m_barge(t,d):
    # 0 one car: 80,000 rubles, about $1,000 | 8.24 a large truck: up to 200,000
    c=push(t,d,(36.66,45.345,12.4),(36.643,45.348,13.15),1.2);im=ground(c);im=route(im,c,FEs,1,YB,4,.5);q=c.pts(FEs);u=8.24;k=eo((t-u)/.35)
    if k<1:p,r=at(q,.05+.55*t/u);im=obj(im,'barge_car',p[0],p[1],440,r,1-k,(16,22))
    if k>0:p,r=at(q,.10+.42*(t-u)/(d-u));im=obj(im,'p5_barge',p[0],p[1],440,r,k,(16,22))
    g=fin(im);bigL(g,'80,000 RUBLES',W/2,170,t-3.4,110,t-6.5 if t>6.5 else None);bigL(g,'~$1,000',W/2,170,t-6.8,120,t-u if t>u else None);bigL(g,'200,000 RUBLES',W/2,170,t-u-1.7,110);return g.out()
def m_turn(t,d):
    c=push(t,d,(36.70,45.355,12.0),(36.6,46.1,7.75),5.2) if False else Cam(*[a+(b-a)*eio((t-2.2)/3.8) for a,b in((36.70,36.55),(45.352,46.1),(12.1,7.75))]);im=ground(c)
    if c.z<9:im=edges(im,c,['UA','RU'],.22*cl(9-c.z));im=route(im,c,R2s,eio((t-4.3)/2.6),YB,7)
    p=c.pt(36.69,45.352);a=1-cl((t-5.2)/.8);im=obj(im,'p1_fueltruck',p[0],p[1],270*2**max((c.z-12.1)*.45,-1.9),-140+185*eio((t-.5)/1.7),a,(14,20));return fin(im).out()
def m_r280(t,d):
    f=.02+.93*eio(t/d);P=R2s[int(f*(len(R2s)-1))];k=eo(t/1.2);c=Cam(36.6+(P[0]-36.6)*.62*k,46.1+(P[1]-46.1)*.62*k,7.75+.95*k);im=ground(c);im=edges(im,c,['UA','RU'],.25);im=crim(im,c,.25);im=route(im,c,R2s,1,YB,4,.55);im=route(im,c,R2s,f,YB,8);im=ride(im,c,R2s,f,'p1_fueltruck',170,1,False,(10,15))
    g=fin(im);badge(g,*c.pt(38.0,47.42),4,t-.3)
    for lo,la,s_,tt in((37.55,47.12,'MARIUPOL',3.0),(35.37,46.84,'MELITOPOL',6.3)):x,y=c.pt(lo,la);pinL(g,x,y,s_,t-tt,YL,-62)
    return g.out()
def m_gate(t,d):
    c=push(t,d,(35.0,45.6,7.5),(34.35,46.08,9.25),2.6);im=ground(c);im=crim(im,c,.45);im=route(im,c,R2s,1,YB,5,.8*eo((t-1.8)/.4));im=route(im,c,ARMs,1,YB,5,.8*eo((t-1.8)/.4));im=route(im,c,ABs,1,YB,5,.8*eo((t-1.8)/.4));im=name(im,c,'CRIMEA',34.25,45.45,70,eo(t/.4))
    g=fin(im)
    for (lo,la),s_,tt,dy in((ARMP,'ARMIANSK',2.9,-56),(CHO,'CHONHAR',3.5,58),(HEN,'HENICHESK',4.1,-56)):x,y=c.pt(lo,la);pinL(g,x,y,s_,t-tt,YL,dy)
    return g.out()
PG=None
def pgr():
    """water between two banks, seen from above"""
    global PG
    if PG is None:
        r=np.random.default_rng(3);w,h=2400,1350;n=np.zeros((h,w),np.float32)
        for q,a in((260,.8),(90,.6),(34,.5),(12,.4),(5,.45),(2,.35)):n+=a*cv2.resize(r.standard_normal((h//q+2,w//q+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
        rp=cv2.resize(r.standard_normal((h//3,w//16)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);wa=np.array([62,74,34],np.float32)*(1+.07*n+.07*rp)[...,None]
        y=np.arange(h);e=lambda b,s_:b+s_*np.interp(y,np.linspace(0,h,14),r.standard_normal(14))+6*np.interp(y,np.linspace(0,h,90),r.standard_normal(90))
        x=np.arange(w)[None,:];L=np.clip((e(560,34)[:,None]-x)/16,0,1);R=np.clip((x-e(1840,34)[:,None])/16,0,1);b=np.maximum(L,R)[...,None];shl=np.clip(1-np.abs(np.where(x<1200,x-e(590,30)[:,None],e(1810,30)[:,None]-x))/70,0,1)[...,None]
        la=np.array([78,108,124],np.float32)*(1+.16*n)[...,None];g=np.clip(.5+.5*n,0,1)[...,None];la=la*(1-.35*g)+np.array([50,86,74],np.float32)*.35*g;im=wa*(1-.35*shl)+np.array([112,138,120],np.float32)*.35*shl;im=im*(1-b)+la*b
        rd=np.clip((62-np.abs(np.arange(h)-675))/8,0,1)[:,None,None]*b;im=im*(1-.75*rd)+np.array([96,122,138],np.float32)*(1+.10*n)[...,None]*.75*rd
        PG=cv2.GaussianBlur(np.clip(im,0,255).astype(np.uint8),(0,0),.8)
    return PG
def m_pont(t,d):
    im=pgr().copy();n=5;L=1270/n
    M.W,M.H=im.shape[1],im.shape[0]
    try:
        for i in range(n):im=obj(im,'p8_pontoon',565+L*(i+.5),675,L*1.02,90,1,(10,16),1)
        im=im if n==0 else cv2.addWeighted(im,1,im,0,0)
        for j in range(10):
            x=2330-j*430-70*t+430*4
            if -200<x<2600:im=obj(im,'p1_fueltruck' if j%4==1 else 'wtruck',x,675,265,-90,1,(10,14),1)
    finally:M.W,M.H=W,H
    z=1.02+.12*t/d;A=np.float64([[z,0,W/2-1200*z],[0,z,H/2-675*z]]);return G(vig(cv2.warpAffine(im,A,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT))).out()
def m_syv(t,d):
    c=push(t,d,(34.52,45.98,10.6),(34.47,45.95,12.4),1.6);im=ground(c);P=smooth([(34.575,46.05),(34.50,45.985),(34.455,45.942),(34.41,45.90)]);im=route(im,c,P,1,YB,6);g=fin(im);x,y=c.pt(*SYV);pin(g,x,y,t-1.0);pinL(g,x,y,'SYVASH RAIL BRIDGE',t-1.2,RUC,-70);return g.out()
def m_arab(t,d):
    f=eio(t/d);k=int(20+f*(len(ABs)-60));P=ABs[k];c=Cam(P[0]+.02,P[1]-.02,10.9-.35*math.sin(f*math.pi));im=ground(c);im=route(im,c,ABs,1,YB,4,.5);im=route(im,c,ABs,(k+18)/len(ABs),YB,8);im=ride(im,c,ABs,(k+18)/len(ABs),'p1_fueltruck',165,1,False,(10,15));g=fin(im);badge(g,*c.pt(34.90,46.10),5,t-.2);pillL(g,'60+ MILES OF SAND',W/2,150,YL,fa(t-1.6));return g.out()
def m_heni(t,d):
    c=push(t,d,(34.85,46.12,11.3),(34.815,46.158,13.6),1.5);im=ground(c);im=route(im,c,ABs,1,YB,6,.8);g=fin(im);x,y=c.pt(*HEN);pin(g,x,y,t-1.0);pinL(g,x,y,'HENICHESK',t-1.2,RUC,-70);return g.out()
def m_board0(t,d):
    c=push(t,d,(36.2,45.8,7.2),OVC,1.0);im=ground(c);im=edges(im,c,['UA','RU'],.22);im=crim(im,c);im=five(im,c,[YB]*5);g=fin(im);badges(g,c,[.1,.2,.3,.4,.5],None,t);return g.out()
def m_board(t,d):
    c=Cam(OVC[0],OVC[1],OVC[2]+.06*t/d);im=ground(c);im=edges(im,c,['UA','RU'],.22);im=crim(im,c);k=eo((t-3.9)/.6);col=tuple(int(YB[i]+(RB[i]-YB[i])*k) for i in range(3));im=five(im,c,[col]*5);im=name(im,c,'CRIMEA',34.25,45.25,110,1);g=fin(im)
    cc=tuple(YL[i]+(RUC[i]-YL[i])*k for i in range(3));badges(g,c,[-1]*5,[cc]*5);return g.out()
SHP=[(30.02,45.08),(29.84,44.88),(30.24,44.86)]
def m_rom(t,d):
    c=push(t,d,(33.2,45.2,6.3),(30.0,45.0,8.95),2.4);im=ground(c);im=country(im,c,'RO',eo((t-.2)/.5),.62);im=name(im,c,'ROMANIA',28.35,44.75,75,eo((t-.8)/.4));g_=im
    for i,(lo,la) in enumerate(SHP):p=c.pt(lo,la);g_=obj(g_,'p4_ferry' if False else 'ship',p[0],p[1],135,60+i*35,eo((t-2.0-i*.35)/.3),(6,9))
    g=fin(g_)
    for i,(lo,la) in enumerate(SHP):x,y=c.pt(lo,la);pin(g,x,y,t-3.0-i*.35)
    return g.out()
def m_dro(t,d):
    c=push(t,d,(32.8,45.0,6.9),(31.9,45.05,7.45),1.0);im=ground(c);im=country(im,c,'RO',1,.62);im=crim(im,c,.7);im=name(im,c,'CRIMEA',34.2,45.25,110,1);im=name(im,c,'ROMANIA',28.1,44.95,110,1)
    for i,(lo,la) in enumerate(SHP):
        A=np.array([33.3-.1*i,45.35-.28*i]);B=np.array([lo+.15,la]);P=smooth([A,(A+B)/2+np.array([0,.18-.12*i]),B],160,30);f=eio((t-.3-i*.3)/(d*.72));im=glow(im,c.pts(P),(60,60,255),f,4,.9);im=ride(im,c,P,f,'p7_drone',95,eo((t-.2)/.3),False,(12,18))
    return fin(im).out()
def m_end(t,d):
    f=.40+.16*cl(t/d);P=R2s[int(f*(len(R2s)-1))];c=Cam(P[0]-.1,P[1]-.12,8.9+.25*t/d);im=ground(c);im=route(im,c,R2s,1,YB,4,.6);im=route(im,c,R2s,f,YB,8);im=ride(im,c,R2s,f,'p1_fueltruck',200,1,False,(12,17))
    q=at(c.pts(R2s),f)[0]
    for i in range(2):
        a=t*.55+i*math.pi;im=obj(im,'p7_drone',q[0]+330*math.cos(a),q[1]-40+210*math.sin(a),120,math.degrees(a)+180,eo((t-3.4)/.6),(22,34))
    return fin(im).out()
# ---------------- satellite pictures of the bridge ----------------
S1=cv2.imread(SRC+'r2_01.jpg');S2=cv2.imread(SRC+'r2_02.jpg')
SCP='Satellite image ©2026 Vantor · 19 Dec 2026'
class SCam:
    def __init__(s,x,y,w):z=W/w;s.z=z;s.M=np.float64([[z,0,W/2-x*z],[0,z,H/2-y*z]])
    def im(s,I):
        r=cv2.warpAffine(I,s.M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT);return cv2.addWeighted(r,1.12,cv2.GaussianBlur(r,(0,0),2.2),-.12,0)
    def T(s,p):return np.asarray(p,float)@s.M[:,:2].T+s.M[:,2]
def lim(x,y,w,I):
    h,ww=I.shape[:2];a=w*H/W/2;return min(max(x,w/2),ww-w/2),min(max(y,a),h-a),w
def sc(I,k):return SCam(*lim(*k,I))
def mix(a,b,e):return [a[i]+(b[i]-a[i])*e for i in range(3)]
def dens(p,n=16):p=np.asarray(p,float);q=np.roll(p,-1,0);return np.vstack([a+(b-a)*np.linspace(0,1,n,endpoint=False)[:,None] for a,b in zip(p,q)])
def sfin(im):g=G(vig(im));capP(g,SCP);return g
ROADR=[(1668,388),(1990,300),(2300,214),(2556,146),(2556,236),(2300,302),(2000,382),(1712,460)]
ROADL=[(3,866),(300,782),(600,700),(812,638),(842,690),(828,722),(600,782),(300,866),(3,944)]
RAIL=[(3,1036),(400,926),(880,800),(960,742),(1080,662),(1200,602),(1330,552),(1500,518),(1640,516),(1760,536),(2050,470),(2556,322),(2556,392),(2200,474),(1800,604),(1400,708),(1000,822),(500,956),(3,1100)]
ARCH=[(905,790),(990,712),(1090,650),(1200,602),(1330,552),(1480,520),(1600,512),(1720,524),(1800,600),(1600,654),(1300,732),(985,822)]
LANE=smooth([(2620,188),(2400,248),(2262,280),(2222,300),(2226,330),(2262,398),(2240,424),(2160,446),(2060,470),(1900,508),(1780,543),(1600,592),(1300,678),(1000,768),(880,805),(700,850),(550,888),(440,918),(395,912),(350,846),(322,826),(150,870),(-60,924)],900,5)
def cars(im,c,fs,sp='p2_car',size=46,rev=False):
    o0=im;im=im.copy();q=c.T(LANE)
    for f in fs:
        if 0<f<1:p,r=at(q,f);im=obj(im,sp,p[0],p[1],size*c.z,r+(180 if rev else 0),1,(3*c.z,5*c.z))
    # the steel of the arch stays in front of the cars
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.int32(c.T(ARCH))],255);g=cv2.cvtColor(o0,cv2.COLOR_BGR2GRAY);w=cv2.bitwise_and(cv2.convertScaleAbs(cv2.subtract(g,np.full_like(g,165)),alpha=4),m);w3=cv2.merge([cv2.GaussianBlur(w,(3,3),0)]*3);return cv2.add(cv2.multiply(o0,w3,scale=1/255),cv2.multiply(im,255-w3,scale=1/255))
def s_hook(t,d):
    c=sc(S1,mix((1280,740,2540),(1500,590,1480),eo(t/1.1)*.5+.5*cl(t/max(d,1))));im=c.im(S1)
    if t>1.2:im=cars(im,c,[.12+.115*(t-1.2)-.055*j for j in range(5)])
    return sfin(im).out()
def dimo(im,c,p,k):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.int32(c.T(p)*16)],255,cv2.LINE_AA,shift=4);b=cv2.convertScaleAbs(im,alpha=1-.5*k);m3=cv2.merge([m]*3);return cv2.add(cv2.multiply(im,m3,scale=1/255),cv2.multiply(b,255-m3,scale=1/255))
def s_not(t,d):
    c=sc(S1,mix((1450,600,1750),(1900,480,1240),eio(t/1.2)));im=c.im(S1);k=eo((t-.3)/.4);im=dimo(im,c,ROADR,k);g=sfin(im);border(g,c.T(dens(ROADR)),eio((t-.3)/.7),RUC,6);cross(g,*c.T([(1840,390)])[0],t-1.0,34);return g.out()
def s_rail(t,d):
    c=sc(S1,mix((1900,480,1240),(1350,660,1800),eio(t/1.1)));im=c.im(S1);k=eo((t-.2)/.4);im=dimo(im,c,RAIL,k);im=cars(im,c,[.22+.10*t-.05*j for j in range(5)]);g=sfin(im);border(g,c.T(dens(RAIL)),eio((t-.2)/.9),YL,6);return g.out()
def s_track(t,d):
    # Taman side connector and the resurfaced lane, then the whole converted stretch
    e=eio((t-5.2)/1.5);c=sc(S2,mix((1420,700,1150-60*t/5),(1000,820,1700),e));im=c.im(S2);g_=None
    CON=[(1390,640),(1450,636),(1525,770),(1455,800)];SUR=[(1455,800),(1525,772),(1590,790),(1180,898),(840,985),(790,975)] 
    im=glow(im,c.T([(1500,786),(1400,812),(1200,862),(1000,915),(850,955),(770,980)]),YB,eio((t-1.6)/2.2),7,.95);g=sfin(im);border(g,c.T(dens(CON)),eio((t-5.6)/.8) ,YL,6)
    pillL(g,'~500 METERS OF TRACK REPLACED',W/2,H-150,YL,fa(t-2.4,None if t<5.4 else t-5.4));return g.out()
KF=[(0,.0),(2.6,.128),(4.5,.225),(5.2,.27),(7.3,.70),(8.0,.80),(9.4,.94)]
def s_path(t,d):
    f=np.interp(t,*zip(*KF));c=sc(S1,(at(LANE,f)[0][0]-60*0,at(LANE,f)[0][1]+30,1180));q=[]
    im=c.im(S1);im=glow(im,c.T(LANE),YB,f,5,.75);im=cars(im,c,[f],size=62);return sfin(im).out()
def s_turns(t,d):
    c=sc(S1,(1960-30*t/d,430,1160));im=c.im(S1);im=glow(im,c.T(LANE),YB,1,3,.45);n=2.3
    A=[.21+.13*t-.042*j for j in range(5)];im=cars(im,c,[f for f in A if .0<f<.62],size=58)
    if t>n-.6:B=[.40-.125*(t-n)+.042*j for j in range(5)];im=cars(im,c,[f for f in B if f<.62],size=58,rev=True)
    return sfin(im).out()
def s_stop(t,d):
    f=.0+.098*eo(t/1.7);c=sc(S1,(2150,400,820-40*t/d));im=c.im(S1);im=cars(im,c,[f],'p1_fueltruck',112);g=sfin(im);k=eo((t-1.35)/.3)
    if k>0:
        a,b=c.T([(2244,252),(2262,322)]);n=(b-a)*.5*k;m=(a+b)/2
        for w,cc in((22,(0,0,0)),(15,RUC)):g.c.new_path();g.c.set_line_width(w);g.c.set_source_rgba(*cc,1 if w<20 else .4);g.c.move_to(*(m-n));g.c.line_to(*(m+n));g.c.stroke()
    return g.out()
def s_limit(t,d):
    c=sc(S1,(2150,400,780-30*t/d));im=c.im(S1);im=cars(im,c,[.098],'p1_fueltruck',112);g=sfin(im);bigL(g,'LIMIT: 1.5 TONNES',W/2,H*.80,t-.5,100);return g.out()
TRP=[(860,992),(876,979),(985,949),(1100,920),(1206,886),(1218,884),(1228,892),(1212,902),(1105,936),(990,966),(885,997),(864,1000)]
def h_train(t,d):
    e=eo(t/1.0);c=sc(S2,mix((1250,820,1700),(1045,925,560),e));im=c.im(S2);k=eo((t-.7)/.4);im=dimo(im,c,TRP,k*1.15);g=sfin(im);border(g,c.T(dens(TRP)),eio((t-.7)/.9),YL,6);pillL(g,'3 CARS',*(c.T([(1045,890)])[0]+[0,-70]),YL,fa(t-1.7));return g.out()
def s_split(t,d):
    c=sc(S2,mix((900,900,1500),(1120,880,1180),eio(t/d)));im=c.im(S2);im=glow(im,c.T([(1500,786),(1200,862),(1000,915),(770,980),(560,1040),(300,1106)]),YB,eio((t-1.5)/1.0),7);im=glow(im,c.T([(1700,762),(1220,890),(1000,953),(860,995),(600,1068),(300,1150)]),(255,255,255),eio((t-3.0)/1.0),4,.6);g=sfin(im)
    x,y=c.T([(1330,828)])[0];pillL(g,'CARS',x,y-74,YL,fa(t-2.0));x,y=c.T([(1330,860)])[0];pillL(g,'TRAINS',x+60,y+100,(1,1,1),fa(t-3.5));return g.out()
GAP=[(815,640),(1668,388),(1712,460),(842,722)]
def s_gap(t,d):
    c=sc(S1,mix((1280,640,2300),(1260,590,1500),eo(t/1.6)));im=c.im(S1);im=dimo(im,c,GAP,.8*eo((t-.6)/.4));g=sfin(im);q=c.T(dens(GAP,24));g.c.save();border(g,q,eio((t-.6)/1.0),RUC,5);g.c.restore();bigL(g,'5,000+ TONNES',W/2,H*.80,t-3.3,104);return g.out()
def s_cars(t,d):
    c=sc(S1,(1650-420*t/d,600,1500));im=c.im(S1);im=cars(im,c,[.20+.075*t-.05*j+(.012 if j%2 else 0) for j in range(9)],size=52);return sfin(im).out()
def s_arch(t,d):
    c=sc(S1,mix((1350,660,1900),(1340,650,1250),cl(t/d)));im=c.im(S1);im=dimo(im,c,ARCH,.7*eo(t/.5));im=cars(im,c,[.30+.06*t-.055*j for j in range(7)],size=52);g=sfin(im);border(g,c.T(dens(ARCH)),eio((t-.2)/1.0),YL,5);return g.out()

def s_fell(t,d):
    c=sc(S1,mix((1300,640,2000),(1260,590,1450),eo(t/1.4)));im=c.im(S1);im=dimo(im,c,GAP,.75*eo((t-.2)/.35));g=sfin(im);border(g,c.T(dens(GAP,24)),eio((t-.2)/.9),RUC,5);return g.out()
def s_carw(t,d):
    c=sc(S1,(640+40*t/d,850,1050));im=c.im(S1);im=cars(im,c,[.60+.055*t-.042*j for j in range(9)],size=56);return sfin(im).out()
def s_carc(t,d):
    c=sc(S1,(2150-50*t/d,390,1050));im=c.im(S1);im=cars(im,c,[.30+.055*t-.042*j for j in range(9)],size=56);return sfin(im).out()
LANE2=smooth([(2600,318),(2000,470),(1560,590),(1418,628),(1425,680),(1480,780),(1400,812),(1200,862),(1000,915),(850,955),(770,980)],600,5)
def s_car2(t,d):
    c=sc(S2,(1180-60*t/d,820,900));im=c.im(S2);q=c.T(LANE2)
    for j in range(8):
        f=.62+.06*t-.075*j
        if 0<f<1:p,r=at(q,f);im=obj(im,'p2_car',p[0],p[1],58*c.z,r,1,(3*c.z,5*c.z))
    return sfin(im).out()
def s_work(t,d):
    c=sc(S2,(1550+620*eio(t/d),470,960));return sfin(c.im(S2)).out()
