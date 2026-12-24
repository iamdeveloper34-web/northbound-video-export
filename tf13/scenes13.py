import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import cv2,numpy as np,math
import tfmap as M
from hlib import *
from tfmap import obj,glow,name,country,edges,ground,push,fly,arc,Cam,over
YL=(1,.824,.235);RUC=(1,.165,.122);BL=(.30,.62,1)
HAS=lambda n:os.path.exists(M.PN+f'c_{n}.png')
TK='tank_side' if HAS('tank_side') else 'tank';TS='taurus_side' if HAS('taurus_side') else 'taurus'
SHADE=None
def vig(im):
    global SHADE
    if SHADE is None:
        y,x=np.mgrid[0:270,0:480];r=np.hypot((x-240)/300,(y-135)/170);SHADE=cv2.resize(np.clip(1.06-.30*np.clip(r-.45,0,2)**1.4,0,1)*255,(W,H)).astype(np.uint8);SHADE=cv2.merge([SHADE]*3)
    return cv2.multiply(im,SHADE,scale=1/255)
MAPC='Imagery: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0), contains modified Copernicus data · Natural Earth'
def fin(im,c=True):
    g=G(vig(im))
    if c:T0(g.c,MAPC,W-40,H-18,13,'Inter',(.86,.89,.93),.55,'r',0,False,.4)
    return g
# ---- locked text set (copied from v52/scenes34.py) ----
_TC={}
def T0(c,t,x,y,sz,font='Inter',col=(1,1,1),a=1,al='l',ls=0,bold=False,sh=.85):
    if a<=0:return
    k=(t,sz,font,col,al,ls,bold,sh)
    if k not in _TC:
        sf=C.ImageSurface(C.FORMAT_ARGB32,2000,int(sz*2)+20);cc=C.Context(sf);T1(cc,t,{'l':20,'c':1000,'r':1980}[al],int(sz*1.4)+8,sz,font,col,1,al,ls,bold,sh);_TC[k]=sf
    c.set_source_surface(_TC[k],x-{'l':20,'c':1000,'r':1980}[al],y-int(sz*1.4)-8);c.paint_with_alpha(a)
def T1(c,t,x,y,sz,font,col,a,al,ls,bold,sh):
    c.select_font_face(font,C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD if bold else C.FONT_WEIGHT_NORMAL);c.set_font_size(sz)
    w=c.text_extents(t)[4]+ls*len(t);x0=x-w/2 if al=='c' else x-w if al=='r' else x
    def go():
        if ls:
            q=x0
            for ch in t:c.move_to(q,y);c.show_text(ch);q+=c.text_extents(ch)[4]+ls
        else:c.move_to(x0,y);c.show_text(t)
    for d,k in((3,.10),(2,.18),(1,.30)):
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
def bigL(g,s,x,y,t,sz=104,out=None,col=(1,1,1),al='c'):
    a=fa(t,out)
    if a<=0:return
    k=back(t/.5);c=g.c;c.save();c.translate(x,y);c.scale(k,k);c.select_font_face('OswaldHL700');c.set_font_size(sz);e=c.text_extents(s);c.move_to({'c':-e[4]/2,'l':0,'r':-e[4]}[al],sz*.36);c.text_path(s);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_width(sz*.095);c.set_source_rgba(0,0,0,.65*a);c.stroke_preserve();c.set_source_rgba(*col,a);c.fill();c.restore()
def capP(g,s):T0(g.c,s,60,H-38,17,'Inter SemiBold',(.92,.94,.97),.82,'l',1)
def pin(g,x,y,t,col=RD,dead=0):
    if t<=0:return
    c=g.c;k=back(t/.35);r=(t%1.5)/1.5;col=tuple(v*(1-dead)+.42*dead for v in col)
    if dead<1:c.new_path();c.arc(x,y,16+64*r,0,7);c.set_source_rgba(*col,.7*(1-r)*(1-dead));c.set_line_width(5);c.stroke()
    c.new_path();c.arc(x,y,17*k,0,7);c.set_source_rgb(*col);c.fill_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke()
def dim(im,k):return cv2.convertScaleAbs(im,alpha=1-k)
KAM=(106.583,51.983);KIE=(10.135,54.323);BER=(13.40,52.52);MOS=(37.62,55.75);KYI=(30.52,50.45)
# ---- photo figures (AI-made cut-outs); without the files the plain icons stay ----
_FG={}
def fig(im,n,x,y,h,mode='c',a=1):
    """stand a cut-out figure with its middle at x,y; mode c colour, g grey and dark, s empty shape"""
    if a<=0:return
    h=int(h);k=(n,h,mode)
    if k not in _FG:
        b=cv2.imread(M.PN+f'c_{n}.png',cv2.IMREAD_UNCHANGED);b=cv2.resize(b,(max(int(b.shape[1]*h/b.shape[0]),1),h),interpolation=cv2.INTER_AREA)
        if mode=='g':q=cv2.cvtColor(b[...,:3],cv2.COLOR_BGR2GRAY);b[...,:3]=cv2.merge([q]*3)//5*2+np.array([22,16,11],np.uint8)
        if mode=='d':q=cv2.convertScaleAbs(cv2.cvtColor(b[...,:3],cv2.COLOR_BGR2GRAY),alpha=1.05,beta=42);b[...,:3]=cv2.merge([cv2.add(q,16),cv2.add(q,8),q])
        if mode=='s':
            e=cv2.dilate(b[...,3],np.ones((5,5),np.uint8));e=cv2.subtract(e,cv2.erode(b[...,3],np.ones((3,3),np.uint8)));b[...,3]=cv2.max(cv2.convertScaleAbs(b[...,3],alpha=.28),e);b[...,:3]=235;b[e<60,:3]=12
        _FG[k]=(b[...,:3].astype(np.uint16),b[...,3:].astype(np.uint16))
    c,al=_FG[k];hh,w=c.shape[:2];x0,y0=int(x-w/2),int(y-hh/2)
    if x0<0 or y0<0 or x0+w>W or y0+hh>H:return
    A=al if a>=1 else (al*a).astype(np.uint16);q=im[y0:y0+hh,x0:x0+w];im[y0:y0+hh,x0:x0+w]=((c*A+q.astype(np.uint16)*(255-A))//255).astype(np.uint8)
def var(p):return [n for n in(p,p+'2',p+'3') if HAS(n)]
_mx=np.random.default_rng(13).integers(0,3,400)
def pick(v,i):return v[int(_mx[i%400])%len(v)]
def crowd(v,lab,yr,n,x0,cols,t,t0,h=118,dx=52,dy=100,base_y=800,im=None,dark=False):
    for i in range(n-1,-1,-1):fig(im,pick(v,i+(7 if dark else 0)),x0+(i%cols)*dx,base_y-(i//cols)*dy,h,'d' if dark else 'c',eo((t-t0-.022*i)/.25))
# ---------------- maps (t = seconds since the scene started) ----------------
def m_axis(t,d):   # Moscow warns Berlin
    c=push(t,d,(30,56,4.0),(26.5,54.2,4.75),1.2);im=ground(c);im=country(im,c,'RUA',eo((t-.7)/.4),.68);im=country(im,c,'DE',eo((t-2.0)/.4),.85)
    im=glow(im,c.pts(arc(MOS,BER)),(50,50,255),eio((t-2.6)/1.0),7);im=name(im,c,'RUSSIA',42.5,59.6,1150,eo((t-1.0)/.4));im=name(im,c,'GERMANY',10.3,51.1,560,eo((t-2.3)/.4))
    g=fin(im);pin(g,*c.pt(*MOS),t-1.4);pin(g,*c.pt(*BER),t-3.5,YL);return g.out()
def two(t,d,dead=None,c=None,a1=0,a2=.9):
    c=c or Cam(58,55.5,3.72+.10*t/d);im=ground(c);im=country(im,c,'RUA',eo((t-a1)/.4),.62);im=country(im,c,'DE',eo((t-a2)/.4),.88)
    g=fin(im);pin(g,*c.pt(*KAM),t-a1-.25,RD,0 if dead is None else eo((t-dead)/.8));pin(g,*c.pt(*KIE),t-a2-.2,YL);return g
def m_two(t,d):
    c=push(t,d,(62,56,3.55),(58,55.5,3.8),1.0);im=ground(c);im=country(im,c,'RUA',eo(t/.4),.62);im=country(im,c,'DE',eo((t-1.1)/.4),.88)
    g=fin(im);pin(g,*c.pt(*KAM),t-.3,RD,eo((t-3.0)/.7));pin(g,*c.pt(*KIE),t-1.3,YL);return g.out()
def m_kam(t,d):
    c=fly(t,d,(98,56,4.1),(106.6,52.03,9.6),1.6,2.6,.25);im=ground(c);f=1-eo((t-2.4)/.9);im=country(im,c,'RUA',eo(t/.3)*f,.62);im=glowr(im,c,'BUR',eo((t-.6)/.6)*(1-eo((t-3.4)/.6)))
    im=name(im,c,'BURYATIA',109.6,53.4,800,eo((t-.7)/.4)*(1-eo((t-2.0)/.35)));g=fin(im);x,y=c.pt(*KAM);pin(g,x,y,t-3.6);pillL(g,'KAMENSK',x,y+62,RUC,fa(t-4.0));return g.out()
def glowr(im,c,k,a,col=(40,180,255),w=6):
    if a<=0:return im
    for r in M.CT[k]:
        if len(r)>25:p=c.pts(r);im=glow(im,np.vstack([p,p[:1]]),col,1,w,a)
    return im
def m_kiel(t,d):
    c=fly(t,d,(10.6,51.4,5.5),(10.16,54.36,10.2),.4,2.9,.25);im=ground(c);f=1-eo((t-1.6)/.9);im=country(im,c,'DE',eo(t/.3)*f,.8);im=name(im,c,'GERMANY',10.3,51.1,470,eo((t-.2)/.3)*f)
    g=fin(im);x,y=c.pt(*KIE);pin(g,x,y,t-2.6,YL);pillL(g,'KIEL',x,y+62,YL,fa(t-3.1));return g.out()
EMB=(30.5085,50.4451);OPE=(30.5125,50.4467)
def m_kyiv(t,d):
    c=fly(t,d,(30.53,50.45,11.6),(30.5108,50.4459,14.95),.2,2.0,.22);im=ground(c);g=fin(im);A=np.array(c.pt(*OPE));B=np.array(c.pt(*EMB))
    if t>2.0:
        pin(g,*A,t-2.6,BL);pillL(g,'NATIONAL OPERA',A[0],A[1]-62,BL,fa(t-2.9));pin(g,*B,t-4.2,YL);pillL(g,'GERMAN EMBASSY',B[0],B[1]+64,YL,fa(t-4.5))
    return g.out()
def m_bnd(t,d):    # Germany -> Ukraine -> inside Russia
    c=push(t,d,(24,53.5,4.3),(27.5,53.0,4.95),1.3);im=ground(c);im=country(im,c,'DE',eo(t/.4),.85);im=country(im,c,'UA',eo((t-2.6)/.4),.85);im=country(im,c,'RUA',eo((t-5.0)/.5),.62)
    im=name(im,c,'GERMANY',10.3,51.1,520,eo((t-.2)/.4));im=name(im,c,'UKRAINE',31.5,48.8,760,eo((t-2.8)/.4));im=name(im,c,'RUSSIA',42,55.6,950,eo((t-5.2)/.4))
    im=glow(im,c.pts(arc(BER,KYI)),(255,170,60),eio((t-2.4)/1.1),7);im=glow(im,c.pts(arc(KYI,(43,53.5))),(50,50,255),eio((t-4.9)/1.2),7);g=fin(im);pin(g,*c.pt(*BER),t-.3,YL);pin(g,*c.pt(*KYI),t-3.4,BL);return g.out()
def m_israel(t,d):
    c=push(t,d,(24,42,4.2),(23,43,4.6),.9);im=ground(c);im=country(im,c,'IL',eo((t-.1)/.3),.95);im=country(im,c,'DE',eo(t/.3),.85);im=glow(im,c.pts(arc((34.9,32.0),(10.4,50.9),h=.12)),(60,200,255),eio((t-.4)/1.3),8)
    im=name(im,c,'GERMANY',10.3,51.1,560,eo(t/.3));g=fin(im);x,y=c.pt(34.9,31.6);pin(g,x,y,t-.1,BL);pillL(g,'ISRAEL',x,y+60,BL,fa(t-.4));return g.out()
def m_us(t,d):
    c=push(t,d,(-42,41,3.2),(-38,42,3.45),1.0);im=ground(c);im=country(im,c,'EU_',eo(t/.4),.72);im=country(im,c,'US',eo((t-1.2)/.4),.82);im=glow(im,c.pts(arc((-77,39),(8,50),h=-.10)),(255,170,60),eio((t-1.6)/1.3),8)
    im=name(im,c,'UNITED STATES',-98,39.5,3600,eo((t-1.4)/.4));im=name(im,c,'EUROPE',14,50.5,2100,eo((t-.2)/.4));return fin(im).out()
def circ(c,lo,la,R,n=120):
    o=[]
    for a in np.linspace(0,2*math.pi,n):
        dl=R/6371;p=math.asin(math.sin(math.radians(la))*math.cos(dl)+math.cos(math.radians(la))*math.sin(dl)*math.cos(a));l=math.radians(lo)+math.atan2(math.sin(a)*math.sin(dl)*math.cos(math.radians(la)),math.cos(dl)-math.sin(math.radians(la))*math.sin(p));o.append((math.degrees(l),math.degrees(p)))
    return c.pts(o)
def m_taurus(t,d):  # low flight over real ground, distance counts up
    P=arc((8.2,53.2),(15.2,51.6),120,.05);f=eio(t/(d*.97));i=min(int(f*119),118);lo,la=P[i];c=Cam(lo+.25,la,8.05);im=ground(c);p=c.pts(P);im=glow(im,p,(60,200,255),max(f,.02),6);v=p[i+1]-p[i]
    if HAS('taurus'):im=obj(im,'taurus',*p[i],250,math.degrees(math.atan2(v[1],v[0]))+90,1,(26,46))
    g=fin(im);bigL(g,f'{">" if f>.96 else ""}{int(500*min(f/.96,1))} KM',W/2,H*.80,t-.5,110);return g.out()
def m_6000(t,d):
    c=Cam(58,56,3.72+.12*t/d);im=dim(ground(c),.12);im=country(im,c,'RUA',.9,.5);im=country(im,c,'DE',.9,.75);A=arc(KIE,KAM,140,.10);im=glow(im,c.pts(A),(60,200,255),eio((t-1.0)/2.6),8)
    g=fin(im);pin(g,*c.pt(*KIE),t+1,YL);pin(g,*c.pt(*KAM),t-3.3,RD,eo((t-6.3)/.8));bigL(g,f'~{int(60*eio((t-1.0)/2.6))*100:,} KM',W*.52,H*.27,t-1.0,110,t-6.4 if t>6.4 else None);return g.out()
def m_volga(t,d):
    c=push(t,d,(46,54,5.0),(49.6,53.6,6.7),1.2);im=ground(c)
    for k,n_,lo,la,w,t0 in(('SAM','SAMARA',50.7,53.25,190,.2),('ULY','ULYANOVSK',47.6,53.95,190,5.2)):a=eo((t-t0)/.4);im=glowr(im,c,k,a,(50,50,255),5);im=name(im,c,n_,lo,la,w,a)
    return fin(im).out()
MUY=(114.9,56.33)
def helmet(c,x,y,s,a,full=0):
    """simple soldier shape: outline when nobody signed"""
    if a<=0:return
    c.new_path();c.arc(x,y-s*.42,s*.24,math.pi,0);c.line_to(x+s*.31,y-s*.36);c.line_to(x-s*.31,y-s*.36);c.close_path();c.new_sub_path();c.arc(x,y-s*.25,s*.17,-.6,math.pi+.6);c.close_path()
    c.new_sub_path();c.move_to(x-s*.42,y+s*.5);c.curve_to(x-s*.42,y+s*.05,x-s*.25,y,x,y);c.curve_to(x+s*.25,y,x+s*.42,y+s*.05,x+s*.42,y+s*.5);c.close_path()
    if full>0:c.set_source_rgba(1,1,1,.95*a*full);c.fill_preserve()
    c.set_source_rgba(1,1,1,a*(.95 if full else .85));c.set_line_width(max(2.5,s*.045));c.stroke()
def m_muy(t,d):
    c=fly(t,d,(98,57,4.4),(111.2,54.4,6.15),.2,1.8,.12);im=ground(c);im=country(im,c,'RUA',(1-eo((t-1.0)/.8))*.9,.5);im=glowr(im,c,'BUR',eo((t-.6)/.6));im=name(im,c,'BURYATIA',108.4,52.35,520,eo((t-1.4)/.4)*(1-eo((t-4.7)/.4)));im=dim(im,.35*eo((t-5.0)/.5))
    v=var('ru_soldier')
    if v:
        im=im.copy()
        for i in range(8):fig(im,pick(v,i),W/2-7*85+i*170,H*.76,300,'s',eo((t-5.2-i*.12)/.3))
    g=fin(im);x,y=c.pt(*MUY);pin(g,x,y,t-2.4)
    for i in range(0 if v else 8):helmet(g.c,W/2-7*85+i*170,H*.80,130,eo((t-5.2-i*.12)/.3))
    if t>9.2:bigL(g,'0',W/2,H*.40,t-9.2,220,None,(1,.32,.27))
    return g.out()
def m_side(t,d):
    c=push(t,d,(58,56,3.5),(56,56,3.78),1.0);im=ground(c);im=country(im,c,'RUA',eo((t-.2)/.4),.7);im=country(im,c,'DE',eo((t-1.0)/.4),.9);im=name(im,c,'RUSSIA',88,62,3300,eo((t-.5)/.4));im=name(im,c,'GERMANY',10.3,46.6,1500,eo((t-1.2)/.4));return fin(im).out()
def m_est(t,d):
    c=push(t,d,(30,58.5,4.9),(27.6,58.75,6.75),1.6);im=ground(c);im=country(im,c,'RU',eo((t-1.0)/.4),.62);im=country(im,c,'EE',eo(t/.3),.88);im=name(im,c,'ESTONIA',25.5,58.72,175,eo((t-.2)/.4));im=name(im,c,'RUSSIA',30.6,58.2,200,eo((t-1.2)/.4));return fin(im).out()
def m_caps(t,d):
    c=Cam(25.5,54.4,4.95+.08*t/d);im=ground(c);im=country(im,c,'DE',1,.85);im=country(im,c,'RUA',1,.62);g=fin(im)
    for q,n_,t0,k in((BER,'BERLIN',.1,YL),(MOS,'MOSCOW',.9,RUC)):x,y=c.pt(*q);pin(g,x,y,t-t0,k);pillL(g,n_,x,y+62,k,fa(t-t0-.15))
    return g.out()
def m_end(t,d):   # the letter in Germany
    c=fly(t,d,(24,54,4.6),(10.5,51.6,5.9),0,2.2,.2);im=ground(c);im=country(im,c,'DE',eo(t/.4),.72);im=dim(im,.25*eo((t-2.6)/.6))
    if HAS('letter') and t>3:im=obj(im,'letter',W/2+20,H*.52-60*(1-eo((t-3.2)/1.2)),450*back((t-3.2)/.6) if t>3.2 else 1,-4,eo((t-3.2)/.3),(18,26),1)
    return fin(im).out()
# ---------------- the Earth and the warning satellites ----------------
GLB=None
def globe(lon0,lat0,R,cx,cy):
    global GLB
    n=540
    if GLB is None:
        im,ox,oy=M.plate('w4');GLB=(im,ox,oy)
    im,ox,oy=GLB;y,x=np.mgrid[0:H//2,0:W//2].astype(np.float32);X=(x*2-cx)/R;Y=-(y*2-cy)/R;r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));a=math.radians(lat0)
    lat=np.arcsin(np.clip(Y*math.cos(a)+Z*math.sin(a),-1,1));lon=math.radians(lon0)+np.arctan2(X,Z*math.cos(a)-Y*math.sin(a));k=256*16
    u=((lon/(2*math.pi)+.5)-ox)*k;lt=np.clip(lat,-1.45,1.45);v=((1-np.log(np.tan(lt)+1/np.cos(lt))/math.pi)/2-oy)*k
    g=cv2.remap(im,u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);li=np.clip(.25+.95*(X*-.45+Y*.35+Z*.82),0.05,1.1)*np.clip((1-r2)*R/3,0,1)
    out=(g.astype(np.float32)*li[...,None]);h=np.exp(-np.clip(np.sqrt(r2)-1,0,9)*26)*(r2>=.985)*.75;out+=h[...,None]*np.array([235,150,70],np.float32);return cv2.resize(np.clip(out,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_LINEAR)
_st=np.random.default_rng(3);STARS=[(int(_st.integers(0,W)),int(_st.integers(0,H)),int(_st.integers(50,190))) for _ in range(240)]
def i_sat(t,d):
    R=380;cx,cy=W*.5,H*.66;im=globe(30+t*1.2,42,R,cx,cy)
    for x,y,b in STARS:
        if math.hypot(x-cx,y-cy)>R+30:cv2.circle(im,(x,y),1,(b,b,b),-1,cv2.LINE_AA)
    P=[(W*.20,H*.20),(W*.80,H*.20)];ov=np.zeros((H//2,W//2,3),np.uint8);k=eo((t-1.6)/.8)
    for i,(x,y) in enumerate(P):
        if k>0:
            tx=cx+(-150 if i==0 else 150);q=np.array([[x,y+70],[x+(tx-130-x)*k,y+40+(cy-90-y)*k],[x+(tx+130-x)*k,y+40+(cy-90-y)*k]]);cv2.fillPoly(ov,[np.int32(q/2*16)],(70,52,20),cv2.LINE_AA,shift=4)
    im=cv2.add(im,cv2.resize(cv2.GaussianBlur(ov,(0,0),3),(W,H)))
    for i,(x,y) in enumerate(P):
        if HAS('sat'):im=obj(im,'sat',x,y+6*math.sin(t*.9+i),185*back((t-.2-i*.35)/.5) if t>.2+i*.35 else 1,(8,-8)[i],eo((t-.2-i*.35)/.3),None,1)
    # a launch: small bright rise from the ground
    u=t-3.6
    if u>0:
        x0,y0=cx+90,cy-150;yy=y0-150*eo(u/2.6);im=glow(im,[(x0,y0),(x0+14*eo(u/2.6),yy)],(60,150,255),1,5);im=glow(im,[(x0+14*eo(u/2.6),yy),(P[1][0],P[1][1]+50)],(60,60,255),eio((u-.9)/.7),3)
    g=G(im);capP(g,'Earth: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0), contains modified Copernicus data');return g.out()
# ---------------- graphics on a calm dark ground ----------------
BGC=None
def base(t=0):
    global BGC
    if BGC is None:
        y,x=np.mgrid[0:H//4,0:W//4].astype(np.float32);r=np.clip(np.hypot((x-W/8)/(W/8),(y-H/8*.9)/(H/8))/1.5,0,1)[...,None];im=np.array([52,36,24],np.float32)*(1-r)+np.array([20,13,8],np.float32)*r
        BGC=cv2.resize(im.astype(np.float32),(W,H));BGC=np.clip(BGC+np.random.default_rng(1).normal(0,1.2,(H,W,1)),0,255).astype(np.uint8)
    return BGC.copy()
Y0,Y1=2026.6,2033.6
def tl(tn,cam,items,mark=0,after=0):
    """delivery dates on one long line; cam = (centre year, px per year)"""
    im=base();X=lambda y:W/2+(y-cam[0])*cam[1];yb=720;g=G(im);c=g.c
    if after>0:c.rectangle(X(2029.5),200,(X(2034.5)-X(2029.5))*after,yb-200);c.set_source_rgba(1,.23,.19,.13);c.fill()
    c.rectangle(-10,yb-4,W+20,8);c.set_source_rgba(1,1,1,.8);c.fill()
    for y in range(2026,2036):
        x=X(y+.5)
        if -150<x<W+150:c.new_path();c.arc(x,yb,10,0,7);c.set_source_rgb(1,1,1);c.fill();T0(c,str(y),x,yb+78,54,'OswaldHL700',YL if (y==2029 and mark>0) else (.86,.90,.96),1,'c')
    if mark>0:
        x=X(2029.5);c.rectangle(x-4,yb-520*mark,8,520*mark);c.set_source_rgb(*RUC);c.fill();c.new_path();c.arc(x,yb,18,0,7);c.set_source_rgb(*RUC);c.fill_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke()
    im=g.out();lab=[]
    for n,a,b,h,yy,t0,col,txt in items:
        q=eo((tn-t0)/.8)
        if q<=0:continue
        xa,xb=X(a),X(b);g=G(im);c=g.c;c.new_path();c.rectangle(xa,yb-34,(xb-xa)*q,26);c.set_source_rgba(*col,.95);c.fill();im=g.out();xm=xa+(xb-xa)*(.5 if b-a<3.5 else .5)
        if HAS(n):im=obj(im,n,xm,yy-60*(1-eo((tn-t0)/.6)),h,0,eo((tn-t0)/.35),(12,18),1)
        if txt:lab.append((txt,xm,yy+h*.5+34,fa(tn-t0-.4)))
    g=G(im)
    for s,x,y,a in lab:T0(g.c,s,x,y,34,'OswaldHL700',(1,1,1),a,'c')
    return g
GRN=(.35,.80,.55)
def i_tl1(t,d):   # 331.2: first tanks 2027, 123 by 2030
    k=2028.2+.5*eio((t-4.8)/2.5);return tl(t,(k,330+10*t/d),[(TK,2027.05,2027.95,170,540,2.9,GRN,''),(TK,2028.0,2030.95,250,470,5.4,GRN,'123')]).out()
def i_tl2(t,d):   # 343.3: 2031-33, 348.1 satellites, 351.2 Taurus
    a=eio((t-4.4)/1.6);b=eio((t-7.7)/1.4);k=2031.7-.4*a-1.0*b
    return tl(t,(k,330-45*b),[(TK,2031.0,2033.95,250,470,1.2,RD[:3],'75'),('sat',2030.6,2032.4,200,250,5.2,BL,''),(TS,2029.05,2029.95,72,560,8.6,YL,'')],eo((t-13.3)/.5)).out()
def i_tl3(t,d):   # 378: the warning year, and what comes after it
    return tl(t+20,(2030.7,285+8*t/d),[(TK,2027.05,2030.95,190,560,0,GRN,''),(TS,2029.05,2029.95,62,400,0,YL,''),(TK,2031.0,2033.95,250,500,0,RD[:3],''),('sat',2030.6,2032.4,180,270,0,BL,'')],eo((t-.8)/.4),eio((t-4.4)/1.3)).out()
def i_scale(t,d,pick=None,back0=False):   # zero to ten
    g=G(base());c=g.c;x0,x1=330,1590;y=560;c.rectangle(x0,y-5,(x1-x0)*eo(t/.7),10);c.set_source_rgba(1,1,1,.75);c.fill()
    pos=5+5*math.sin((t-.8)*1.9) if pick is None else 5*(1-eio((t-.3)/1.1));pos=5 if t<.8 and pick is None else pos
    for i in range(11):
        x=x0+(x1-x0)*i/10;a=eo((t-.05*i)/.3);n=max(0,1-abs(pos-i));T0(c,str(i),x,y+110,64+0*n,'OswaldHL700',(1,1,1) if n<.5 else YL,a,'c');c.new_path();c.arc(x,y,9,0,7);c.set_source_rgba(1,1,1,a);c.fill()
    x=x0+(x1-x0)*pos/10;c.new_path();c.arc(x,y,34,0,7);c.set_source_rgb(*YL);c.fill_preserve();c.set_source_rgb(1,1,1);c.set_line_width(6);c.stroke()
    return g.out()
def i_write0(t,d):return i_scale(t,d,0)
def i_100(t,d):   # 78 of 100 choose zero, then 1.6 of 100 choose ten
    q=t-9.4;z=78*eio((t-.8)/3.2);v=var('young')
    if v:
        im=base()
        for i in range(100):
            r=i//20;k=i%20;x=170+k*83.2;y=205+r*150;a=eo((t-.004*i)/.3);last=i>=98;off=cl(z-i) if q<=0 else (0 if last else 1)
            fig(im,pick(v,i),x,y,150,'c',a)
            if off>0:fig(im,pick(v,i),x,y,150,'g',a*off)
        g=G(im)
        if t>1.0:bigL(g,f'{int(round(z))}%',W/2,985,t-1.0,110,q if q>0 else None,(1,.42,.36))
        if q>.4:bigL(g,'1.6%',W/2,985,q-.4,110,None,YL)
        return g.out()
    g=G(base());c=g.c;n=0
    for r in range(5):
        for k in range(20):
            i=r*20+k;x=170+k*83.2;y=250+r*140;a=eo((t-.004*i)/.3);on=cl(z-i);last=i>=98
            col=(1,.29,.24);w=1-on
            cc=tuple(col[j]*on+(.86,.90,.96)[j]*w for j in range(3))
            if q>0:f=eo(q/.6);cc=tuple(v*(1-.68*f) for v in cc) if not last else tuple(YL[j]*f+cc[j]*(1-f) for j in range(3))
            hh=1.0 if i!=99 or q<=0 else 1.0;c.new_path();c.arc(x,y-34,17,0,7);c.new_sub_path();c.move_to(x-28,y+42);c.curve_to(x-28,y+2,x-18,y-10,x,y-10);c.curve_to(x+18,y-10,x+28,y+2,x+28,y+42);c.close_path();c.set_source_rgba(*cc,a);c.fill()
    if t>1.0:bigL(g,f'{int(round(z))}%',W/2,960,t-1.0,110,q if q>0 else None,(1,.42,.36))
    if q>.4:bigL(g,'1.6%',W/2,960,q-.4,110,None,YL)
    return g.out()
def bars(g,it,t,ymax,x0,bw,gap,base_y=840,hh=560):
    for i,(v,col,lab,yr,t0) in enumerate(it):
        k=eo((t-t0)/.8);x=x0+i*(bw+gap);h=hh*v/ymax*k;c=g.c;c.rectangle(x,base_y-h,bw,h);c.set_source_rgb(*col);c.fill()
        if k>0:bigL(g,lab,x+bw/2,base_y-h-60,t-t0-.2,84);T0(c,yr,x+bw/2,base_y+66,40,'OswaldHL700',(.86,.90,.96),fa(t-t0),'c')
    g.c.rectangle(260,base_y,W-520,5);g.c.set_source_rgba(1,1,1,.7);g.c.fill()
def i_kluge(t,d):
    v=var('ru_soldier')
    if v:
        im=base()
        for n,x0,t0,dk in ((37,330,.3,True),(33,1130,1.4,False)):crowd(v,'','',n,x0,9,t,t0,im=im,dark=dk,base_y=770)
        g=G(im)
        for lab,yr,x,y,t0 in (('371,000','JAN–NOV 2025',540,230,.3),('327,000','JAN–NOV 2026',1340,230,1.4)):bigL(g,lab,x,y,t-t0-.3,96);T0(g.c,yr,x,900,40,'OswaldHL700',(.86,.90,.96),fa(t-t0),'c')
        bigL(g,'−12%',1720,600,t-5.6,96,None,YL);capP(g,'Contract sign-ups, estimate by Janis Kluge, SWP · Dec 2026 · One figure = 10,000');return g.out()
    g=G(base());bars(g,[(371,(.50,.56,.66),'371,000','JAN–NOV 2025',.3),(327,(.94,.30,.25),'327,000','JAN–NOV 2026',1.4)],t,400,500,340,240);bigL(g,'−12%',1660,560,t-5.6,110,None,YL);capP(g,'Contract sign-ups, estimate by Janis Kluge, SWP · Dec 2026');return g.out()
def i_loss(t,d):
    v=var('ru_soldier')
    if v:
        im=base()
        for n,x0,t0,dk in ((68,250,0,True),(30,1120,2.0,False)):crowd(v,'','',n,x0,14,t,t0,im=im,dark=dk,base_y=770)
        g=G(im)
        for lab,yr,x,y,t0 in (('68,000','LOSSES, KYIV SAYS',590,230,.0),('~30,000','SIGNED, MONTHLY AVERAGE',1460,230,2.0)):bigL(g,lab,x,y,t-t0-.3,96);T0(g.c,yr,x,900,40,'OswaldHL700',(.86,.90,.96),fa(t-t0),'c')
        capP(g,'November losses: Ukrainian claim, not verified · Sign-ups: Janis Kluge, Jan–Nov 2026 average · One figure = 1,000');return g.out()
    g=G(base());bars(g,[(68.1,(.94,.30,.25),'68,000','LOSSES, KYIV SAYS',0),(29.7,(.50,.56,.66),'~30,000','SIGNED, MONTHLY AVERAGE',2.0)],t,72,500,340,240);capP(g,'November losses: Ukrainian claim, not verified · Sign-ups: Janis Kluge, Jan–Nov 2026 average');return g.out()
def i_bonus(t,d):
    im=base();v=4.5*eio((t-.3)/3.9)-(3.7*eio((t-6.6)/.9));n=int(round(max(v,0)*10));w,h=132,62;mo=HAS('money')
    if mo:
        for i in range(n):fig(im,'money',W/2-4*150+i%9*150,800-i//9*78,96)
    g=G(im);c=g.c
    if mo:n=0
    for i in range(n):
        r=i//9;k=i%9;x=W/2-4.5*(w+16)+k*(w+16)+8;y=700-r*(h+16);c.rectangle(x,y,w,h);c.set_source_rgb(.72,.24,.20);c.fill_preserve();c.set_source_rgba(1,.8,.74,.9);c.set_line_width(3);c.stroke();c.new_path();c.arc(x+w/2,y+h/2,18,0,7);c.set_source_rgba(1,.86,.8,.9);c.set_line_width(3);c.stroke()
    if t>.4:bigL(g,f'{max(v,.8 if t>7.5 else 0):.1f}M' if v>=1 else '800,000',W/2,250,t-.4,120);T0(c,'ROUBLES',W/2,360,40,'OswaldHL700',(.86,.90,.96),fa(t-.5),'c')
    capP(g,'St Petersburg, maximum signing bonus · Meduza, Dec 2026');return g.out()
def i_army(t,d):  # 1990 >500,000 ; 2001 ~300,000 ; conscripts > a third ; 2011 stop. one figure = 10,000
    k=eio((t-5.2)/1.1);n=50-20*k;q=t-9.2;v=var('de_soldier');im=base()
    if v:
        for i in range(50):
            r=i//10;j=i%10;x=W/2-4.5*150+j*150;y=170+r*160;a=eo((t-.2-i*.012)/.3)*(1-cl(i-n+1) if i>=30 else 1);con=19<=i<30;f=eo(q/.6);off=eo((t-13.4)/.5) if con else 0
            fig(im,pick(v,i),x,y,190,'c',a*(1-off))
            if not con and q>0:fig(im,pick(v,i),x,y,190,'g',a*.62*f*(1-eo((t-13.4)/.5)))
            if off>0:fig(im,pick(v,i),x,y,190,'s',a*off*.55)
        g=G(im);bigL(g,'1990' if t<5.2 else '2001' if t<13.4 else '2011',W/2,1010,t-.3 if t<5.2 else t-5.2 if t<13.4 else t-13.4,100);return g.out()
    g=G(im);c=g.c
    for i in range(50):
        r=i//10;j=i%10;x=W/2-4.5*150+j*150;y=250+r*140;a=eo((t-.2-i*.012)/.3)*(1-cl(i-n+1) if i>=30 else 1)
        if a<=0:continue
        con=i>=19 and i<30;f=eo(q/.6) if con else 0;off=eo((t-13.4)/.5) if con else 0
        c.save();c.new_path();c.arc(x,y-34,19,0,7);c.new_sub_path();c.move_to(x-32,y+46);c.curve_to(x-32,y+2,x-20,y-9,x,y-9);c.curve_to(x+20,y-9,x+32,y+2,x+32,y+46);c.close_path();col=tuple((.62,.72,.60)[z]*(1-f)+YL[z]*f for z in range(3));c.set_source_rgba(*col,a*(1-.8*off));c.fill();c.restore()
    bigL(g,'1990' if t<5.2 else '2001' if t<13.4 else '2011',W/2,985,t-.3 if t<5.2 else t-5.2 if t<13.4 else t-13.4,100);return g.out()
SCN={k[2:]:v for k,v in list(globals().items()) if k[:2] in('m_','i_') and callable(v)}
DUR=dict(axis=6.4,two=4.3,kam=7.2,kiel=6.4,kyiv=6.9,bnd=8.0,israel=2.6,us=5.0,taurus=5.9,**{'6000':8.3},volga=10.9,muy=10.8,side=4.9,est=6.3,caps=3.9,end=6.8,sat=7.2,tl1=9.8,tl2=15.0,tl3=7.6,scale=4.0,write0=2.6,**{'100':14.8},kluge=9.2,loss=5.9,bonus=9.2,army=15.4)
if __name__=='__main__':
    import time;r=[]
    for k in sys.argv[2].split(','):
        k,*q=k.split('@');d=DUR[k]
        for f in [float(v) for v in q] or [d*.4,d*.92]:
            t0=time.time();im=SCN[k](f,d);print(k,round(f,1),round(time.time()-t0,2));r.append(cv2.resize(im,(800,450),interpolation=cv2.INTER_AREA))
    while len(r)%2:r.append(r[-1]*0)
    cv2.imwrite(sys.argv[1],np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,86])
