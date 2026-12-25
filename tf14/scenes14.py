import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib14 import *
CHE=(61.40,55.16);VLA=(131.90,43.12);TYU=(65.53,57.15);AGA=(59.13,53.30);LVI=(24.03,49.84);DOR=(24.10,50.00);LUH=(39.30,48.57);KUP=(37.71,49.67);MAR=(87.75,56.21);ARZ=(43.82,55.39);YEN=(92.17,58.45);VOL=(44.52,48.71);UKR=(31.4,49.2);MOS=(37.62,55.75)
GRN=(.35,.80,.55);PAR='/home/claude/northbound-video-export/tf13/png/'
def m_camp(t,d):   # 19.0 Chelyabinsk -> Ukraine
    c=push(t,d,(48,53.5,4.6),(46.5,52.6,4.9),1.2);im=ground(c);im=country(im,c,'RUA',.75*eo((t+.2)/.4),.5);im=country(im,c,'UA',eo((t-.7)/.4),.9)
    im=glow(im,c.pts(arc(CHE,(35.5,50.2),h=.10)),(60,200,255),eio((t-.2)/1.1),7);im=name(im,c,'UKRAINE',31.2,48.9,760,eo((t-.9)/.35));g=fin(im);pin(g,*c.pt(*CHE),t-.05);x,y=c.pt(*CHE);pillL(g,'CHELYABINSK',x,y-60,RUC,fa(t-.2));
    bigL(g,'9 MONTHS',W/2,H*.83,t-3.15,100);return g.out()
def m_vlad(t,d):   # 36.4
    c=fly(t,d,(97,57,4.0),(133.2,44.6,6.7),1.5,2.4,.25);im=ground(c);f=1-.45*eo((t-2.7)/.8);im=country(im,c,'RUA',eo(t/.35)*f,.55);g=fin(im);x,y=c.pt(*VLA)
    pin(g,x,y,t-2.9);pillL(g,'VLADIVOSTOK',x,y+64,RUC,fa(t-3.1))
    return g.out()
def fgt(im,n,x,y,h,mode,a):fig(im,n,x,y,h,mode,a)
def i_days(t,d):   # 132.2 capture 133.4, 74 at 137.0
    im=base();x0,x1=470,1450;y=690;k=eio((t-2.4)/2.2)
    fig(im,'ru_soldier2',W/2,390,560,'c',eo(t/.4))
    g=G(im);c=g.c;c.rectangle(x0,y+40,(x1-x0),8);c.set_source_rgba(1,1,1,.28*eo(t/.4));c.fill();c.rectangle(x0,y+40,(x1-x0)*k,8);c.set_source_rgb(*YL);c.fill()
    for x,s,t0 in((x0,'23 JULY 2024',.2),(x1,'5 OCTOBER 2024',.6)):
        a=fa(t-t0);c.new_path();c.arc(x,y+44,16,0,7);c.set_source_rgba(*YL,a);c.fill();T0(c,s,x,y+116,40,'OswaldHL700',(1,1,1),a,'c')
    T0(c,'SIGNED',x0,y+8,30,'OswaldHL500',(.86,.90,.96),fa(t-.2),'c');T0(c,'CAPTURED',x1,y+8,30,'OswaldHL500',(.86,.90,.96),fa(t-1.0),'c')
    if t>2.4:bigL(g,f'{int(round(74*k))} DAYS',W/2,940,t-2.4,110)
    return g.out()
def i_stat(t,d):   # 143.0 missing 144.1, dead 147.0
    im=base();q=eo((t-3.3)/.7);fig(im,'ru_soldier2',W/2,480,760,'c',eo(t/.35)*(1-q));fig(im,'ru_soldier2',W/2,480,760,'s' if q<.0 else 'g',q)
    g=G(im);bigL(g,'MISSING',W/2,965,t-1.0,110,t-3.6 if t>3.6 else None,YL);bigL(g,'DEAD',W/2,965,t-3.85,110,None,(1,.42,.36));return g.out()
def m_tyu(t,d):   # 244.2 , Tyumen 248
    c=fly(t,d,(60.6,53.9,6.3),(62.4,55.2,6.0),2.2,1.4,.12);im=ground(c);g=fin(im);A=np.array(c.pt(*AGA));B=np.array(c.pt(*TYU));k=eio((t-3.6)/1.5);im=g.out()
    im=glow(im,c.pts(arc(TYU,AGA,h=.18)),(60,200,255),k,7) if k>0 else im
    P_=c.pts(arc(TYU,AGA,h=.18));p=P_[min(int(k*89),89)]
    im=np.ascontiguousarray(im);fig(im,'ru_soldier3',A[0],A[1]-150,240,'g',eo((t-.2)/.4)*(1-eo((t-4.6)/.5)));fig(im,'ru_soldier',p[0],p[1]-150,240,'c',eo((t-3.0)/.4))
    g=G(im);pin(g,*A,t-.1);pin(g,*B,t-3.0,YL);pillL(g,'CHELYABINSK REGION',A[0],A[1]+62,RUC,fa(t-.4));pillL(g,'TYUMEN REGION',B[0],B[1]+62,YL,fa(t-3.4));return g.out()
def m_dor(t,d):   # 274.5
    c=fly(t,d,(30.5,49.2,5.3),(24.08,49.96,10.15),.7,2.4,.2);im=ground(c);f=1-eo((t-1.5)/.8);im=country(im,c,'UA',eo(t/.3)*f,.85);g=fin(im);x,y=c.pt(*DOR);u,v=c.pt(*LVI)
    if t>2.4:pin(g,x,y,t-2.5,YL);pillL(g,'VELYKYI DOROSHIV',x,y-62,YL,fa(t-2.8));pin(g,u,v,t-3.1,BL);pillL(g,'LVIV',u,v+62,BL,fa(t-3.3))
    return g.out()
def m_luh(t,d):   # 286.4
    c=fly(t,d,(32,49,5.45),(38.6,48.9,7.5),.8,1.8,.15);im=ground(c);im=country(im,c,'UA',eo(t/.3)*(1-.55*eo((t-1.6)/.6)),.85);g=fin(im);x,y=c.pt(39.0,48.9);pin(g,x,y,t-1.7);pillL(g,'LUHANSK REGION',x,y+64,RUC,fa(t-2.0));return g.out()
def m_kup(t,d):   # 321.4
    c=fly(t,d,(36.6,49.4,6.7),(37.71,49.69,11.35),.3,2.2,.25);im=ground(c);g=fin(im);x,y=c.pt(*KUP);u,v=c.pt(37.615,49.715)
    if t>2.0:pillL(g,'KUPIANSK',u,v,BL,fa(t-2.3));pin(g,x,y,t-2.2);pillL(g,'REMAINS FOUND',x,y+64,RUC,fa(t-2.7))
    return g.out()
def m_route(t,d):   # 358.4: Luhansk 4.3, Siberia 5.1, town 6.7
    k=eio((t-3.6)/1.6);q=eio((t-6.3)/1.4);z=4.35-.25*k;c=Cam(46+17*k-3*q,54-.2*k,z+.08*t/d);im=ground(c);im=country(im,c,'RUA',.7*eo(t/.4),.42);im=glow(im,c.pts(arc(LUH,MAR,h=.10)),(60,200,255),eio((t-4.2)/1.3),7);im=glow(im,c.pts(arc(MAR,ARZ,h=.10)),(60,200,255),q,7)
    P1=c.pts(arc(LUH,MAR,h=.10));P2=c.pts(arc(MAR,ARZ,h=.10));p=P1[int(89*eio((t-4.2)/1.3))] if q<=0 else P2[int(89*q)]
    g=fin(im);pin(g,*c.pt(*LUH),t-.4);x,y=c.pt(*LUH);pillL(g,'LUHANSK',x,y+62,RUC,fa(t-.7));x,y=c.pt(*MAR);pin(g,x,y,t-5.4);pillL(g,'SIBERIA',x,y+62,RUC,fa(t-5.5));x,y=c.pt(*ARZ);pin(g,x,y,t-7.6);pillL(g,'ARZAMAS',x,y-62,RUC,fa(t-7.7));im=g.out()
    im=np.ascontiguousarray(im);px,py=p if t>4.2 else P1[0];fig(im,'ua_pow',px,py-120,210,'c',eo((t-.6)/.4)) if HAS('ua_pow') else None;return im
# ---------------- DNA -----------------
PALC=[(90,190,255),(120,220,120),(255,170,90),(200,120,255)]
_sq=np.random.default_rng(14).integers(0,4,4000)
def strip(im,x0,y,w,h,n,off=0,a=1,lit=None,seed=0,seq=None,dimv=.22):
    """a line of coloured bars, the letters of the code"""
    if a<=0:return
    bw=w/n
    for i in range(-1,n+1):
        j=int(math.floor(off))+i;x=x0+(i-(off-math.floor(off)))*bw;xa,xb=int(max(x+bw*.14,x0)),int(min(x+bw*.86,x0+w))
        if xb<=xa:continue
        col=np.array(PALC[(seq[j%len(seq)] if seq is not None else _sq[(j+seed)%4000])],float);l=1 if lit is None else (lit(j) if callable(lit) else lit[j%len(lit)]);k=(dimv+(1-dimv)*l)*a
        r=im[int(y-h/2):int(y+h/2),xa:xb].astype(np.float32);im[int(y-h/2):int(y+h/2),xa:xb]=(r*(1-a)+col*k*a+r*0).clip(0,255).astype(np.uint8) if a>=1 else (r*(1-a)+col*k).clip(0,255).astype(np.uint8)
LOCI=[4,11,19,26,34,41,49,55]
def i_dna1(t,d):   # 395.8 ; lab reads 398.9 ; small number 401.4 ; parent+child 404.3 ; half 406.2
    im=base();p=eio((t-8.2)/.9)
    q=eio((t-5.3)/.8);y=540-170*p;n=60
    lit=lambda j:1-q if (j%60) not in LOCI else 1
    off=(t*7 if t<5.3 else 5.3*7)+eio((t-4.6)/1.2)*(60-37.1) if t<5.8 else 60
    off=min(t*8.5,60) if t<7.1 else 60
    for k,(yy,s) in enumerate(((y,0),)):strip(im,110,yy,1700,170-50*p,n,off,eo(t/.4),lit)
    if p>0:
        sq=_sq[:60].copy()
        for z,l in enumerate(LOCI):
            if z%2:sq[l]=(sq[l]+1+z%3)%4
        strip(im,110,770,1700,120,n,60,p,lambda j:1 if (j%60) in LOCI else 0,seq=sq)
        g=G(im);c=g.c;h=eo((t-10.4)/.5)
        T0(c,'PARENT',110,y-90,38,'OswaldHL700',(1,1,1),fa(t-8.8));T0(c,'CHILD',110,680,38,'OswaldHL700',(1,1,1),fa(t-9.2))
        for z,l in enumerate(LOCI):
            x=110+(l+.5)*1700/60
            if h>0 and z%2==0:c.move_to(x,y+68);c.line_to(x,y+68+(702-y-68+0)*h);c.set_source_rgba(*GRN,.95);c.set_line_width(8);c.stroke()
        im=g.out()
    return im
def dots(c,x,ys,col,a,r=11):
    for y in ys:c.new_path();c.arc(x,y,r,0,7);c.set_source_rgba(*col,a);c.fill()
def i_dna2(t,d):   # 410.1 remains 1.5, families 2.6, two strangers 5.2, accident 6.8
    g=G(base());c=g.c;Y=np.linspace(150,930,27);XL=[210+i*46 for i in range(9)];XR=[1710-i*46 for i in range(9)]
    for i,x in enumerate(XL):dots(c,x,Y,(1,.55,.45),.85*eo((t-.5-i*.10)/.3))
    for i,x in enumerate(XR):dots(c,x,Y,(.55,.78,1),.85*eo((t-1.7-i*.10)/.3))
    r=np.random.default_rng(3)
    if 2.6<t<5.5:
        k=int((t-2.6)*22)
        for j in range(max(0,k-7),k+1):
            rr=np.random.default_rng(100+j);a=(rr.integers(9),rr.integers(27),rr.integers(9),rr.integers(27));c.move_to(XL[a[0]],Y[a[1]]);c.line_to(XR[a[2]],Y[a[3]]);c.set_source_rgba(1,1,1,.09+.05*(j-k+7)/7*3);c.set_line_width(2.5);c.stroke()
    k=eio((t-5.2)/.7)
    if k>0:
        A=(XL[6],Y[16]);B=(XR[4],Y[8]);
        for w_,al in((22,.12),(12,.25),(6,1)):c.move_to(*A);c.line_to(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k);c.set_source_rgba(*YL,al);c.set_line_width(w_);c.stroke()
        dots(c,A[0],[A[1]],YL,1,20);dots(c,B[0],[B[1]],YL,k,20)
    T0(c,'REMAINS',XL[4],85,40,'OswaldHL700',(1,1,1),fa(t-.6),'c');T0(c,'FAMILIES',XR[4],85,40,'OswaldHL700',(1,1,1),fa(t-1.8),'c');bigL(g,'STRANGERS',W/2,1010,t-5.9,84,None,YL);return g.out()
def i_match(t,d):   # 333.6 ; 99 at 1.4 ; full 3.6
    im=base();a=eo(t/.35);strip(im,110,330,1700,120,60,0,a,lambda j:1 if (j%60) in LOCI else 0);strip(im,110,560,1700,120,60,0,a,lambda j:1 if (j%60) in LOCI else 0)
    g=G(im);c=g.c;h=eo((t-.7)/.7);T0(c,'NATALIIA',110,245,38,'OswaldHL700',(1,1,1),fa(t-.05));T0(c,'THE REMAINS',110,690,38,'OswaldHL700',(1,1,1),fa(t-.2))
    for l in LOCI:x=110+(l+.5)*1700/60;c.move_to(x,398);c.line_to(x,398+94*h);c.set_source_rgba(*GRN,.95 if h>0 else 0);c.set_line_width(8);c.stroke()
    if t>1.2:bigL(g,f'{99.99987*eo((t-1.2)/1.6):.5f}%' if t<2.8 else '99.99987%',W/2,875,t-1.2,150,None,GRN)
    return g.out()
def i_nom(t,d):   # starts 437.6 ; no match 442.7
    im=base();a=eo(t/.35);sq=(_sq[:60]+np.where(np.arange(60)%3==0,1,2))%4;strip(im,110,330,1700,120,60,0,a,lambda j:1 if (j%60) in LOCI else 0);strip(im,110,560,1700,120,60,0,a,lambda j:1 if (j%60) in LOCI else 0,seq=sq)
    g=G(im);c=g.c;T0(c,'HIS DAUGHTER',110,245,38,'OswaldHL700',(1,1,1),fa(t-.3));T0(c,'THE REMAINS',110,690,38,'OswaldHL700',(1,1,1),fa(t-.1))
    for i,l in enumerate(LOCI):
        q=eo((t-3.4-i*.16)/.25);x=110+(l+.5)*1700/60
        if q>0:
            for s in(1,-1):c.move_to(x-20*q,445-20*q*s);c.line_to(x+20*q,445+20*q*s)
            c.set_source_rgb(1,.36,.30);c.set_line_width(9);c.stroke()
    bigL(g,'NO MATCH',W/2,875,t-5.0,150,None,(1,.42,.36));return g.out()
def i_mil(t,d):   # 422.5 : once in a million 423.1
    g=G(base());c=g.c;r=np.random.default_rng(7)
    if 'P' not in i_mil.__dict__:i_mil.P=[(x*32+16,y*32+14) for y in range(26) for x in range(60)]
    n=int(len(i_mil.P)*eo((t+.1)/.9));c.set_source_rgba(.62,.70,.82,.55)
    for i,(x,y) in enumerate(i_mil.P[:n]):c.new_path();c.arc(x,y,6,0,7);c.fill()
    x,y=i_mil.P[60*13+37];k=eo((t-3.2)/.4)
    if k>0:
        for rr,al in((60,.16),(38,.3),(20,1)):c.new_path();c.arc(x,y,rr*k,0,7);c.set_source_rgba(*YL,al);c.fill()
    bigL(g,'1 IN 1,000,000',W/2,955,t-.6,130);return g.out()
# ---------------- the paper machine ----------------
def i_miss(t,d):   # 539.1 ; missing 2.2 ; cannot replace 7.4 ; money 12 ; nobody 15.1
    im=base();q=eo((t-1.0)/.7);m=eio((t-9.6)/.9);X=[250+i*203 for i in range(8)];v=['ru_soldier','ru_soldier2','ru_soldier3']
    for i,x in enumerate(X):
        a=eo((t-.03*i)/.3)*(1-.80*m)
        if i==4:fig(im,v[1],x,470,600,'c',a*(1-q));fig(im,v[1],x,470,600,'s',max(a*q,q*m*.9))
        else:fig(im,v[i%3],x,470,600,'c',a)
    u=t-6.0   # a new man tries to step in and has to go back
    if 0<u<3.2 and m<=0:s=eo(u/.7)*(1-eio((u-1.7)/.8));fig(im,v[0],X[4],470+170*(1-s)+40,520,'d',.75*s)
    if m>0:
        for i in range(12):fig(im,'money',W/2-300+(i%4)*200,790-(i//4)*80,105,'c' if t<13.6 else 'g',eo((t-10.2-i*.05)/.3))
    g=G(im);bigL(g,'MISSING',X[4],870,t-1.9,72,t-9.2 if t>9.2 else None,YL)
    if t>13.4:
        c=g.c;k=eo((t-13.4)/.35);c.save();c.translate(W/2,700);c.rotate(-.12);c.rectangle(-430*k,-66,860*k,132);c.set_source_rgba(.85,.14,.12,.94);c.fill();c.restore();c.save();c.translate(W/2,700);c.rotate(-.12);bigL(g,'NOT PAID',0,0,t-13.55,100);c.restore()
    return g.out()
_rp=np.random.default_rng(5);PX=[(130+(i%15)*119+_rp.integers(-10,11),190+(i//15)*118+_rp.integers(-8,9)) for i in range(90)]
def sheets(im,n,gone=None,t=0):
    for i in range(min(int(n),90)):
        a=1 if gone is None else 1-eo((t-gone[i])/.4);x,y=PX[i];fig(im,'letter',x,y-(0 if gone is None else 40*eo((t-gone[i])/.5)),118,'c',a)
def i_cases(t,d):   # 560.8 ; 90,000 at 9.0 ; 2,500 at 13.4
    k=eio((t-2.2)/7.2);im=base();sheets(im,90*k);g=G(im);v=int(90*k)*1000
    if t>2.2:bigL(g,f'{v:,}' if k<1 else '~90,000',W/2,930,t-2.2,130,t-12.6 if t>12.6 else None)
    bigL(g,'2,500 A WEEK',W/2,930,t-13.0,130,None,YL);capP(g,'Requests to declare soldiers dead or missing, mid-2024 to Dec 2025 · Mediazona · One sheet = 1,000');return g.out()
def i_van(t,d):   # 598.8 ; 50 regions 1.2 ; disappear 4.2
    if 'G' not in i_van.__dict__:r=np.random.default_rng(9);i_van.G=3.4+r.random(90)*1.9
    im=base();sheets(im,90,i_van.G,t);g=G(im);bigL(g,'50 REGIONS',W/2,930,t-1.0,130,None,YL);capP(g,'Case files removed from Russian court websites, Dec 2025 · Mediazona');return g.out()
def crew48(im,t,mode='s',a=1):
    for i in range(48):fig(im,['ru_soldier','ru_soldier2','ru_soldier3'][i%3],185+(i%12)*141,165+(i//12)*190,180,mode,a*eo((t-.6-i*.05)/.3))
def i_n48(t,d):   # 609.3 ; 48,000 at 6.8
    im=base();crew48(im,t);g=G(im);bigL(g,'48,000',W/2,930,t-6.6,130);T0(g.c,'RELATIVES GAVE THEIR DNA',W/2,1035,30,'OswaldHL500',(.90,.93,.97),fa(t-8.0),'c');capP(g,'One figure = 1,000 relatives who applied · State Duma, 26 Nov 2024');return g.out()
def i_red(t,d):   # 621.8 ; not to repeat 3.5 ; on video 6.5
    im=base();g=G(im);k=eo((t-3.5)/.5)*(1-eo((t-6.7)/.45));bigL(g,'48,000',W/2,520,t+1,330);c=g.c
    if k>0:c.rectangle(W/2-720,330,1440*k,370);c.set_source_rgb(.02,.02,.03);c.fill()
    if t>6.9 and (t-6.9)%1<.62:c.new_path();c.arc(150,130,22,0,7);c.set_source_rgb(1,.2,.16);c.fill();T0(c,'REC',190,148,48,'OswaldHL700',(1,1,1),1)
    return g.out()
def m_yen(t,d):   # 653.6 ; Yeniseysk 1.4
    c=fly(t,d,(76,57,3.9),(92.0,58.3,6.9),.3,2.2,.2);im=ground(c);f=1-eo((t-1.4)/.9);im=country(im,c,'RUA',.8*eo(t/.3)*f,.5);g=fin(im);x,y=c.pt(*YEN);pin(g,x,y,t-1.9);pillL(g,'YENISEYSK',x,y+64,RUC,fa(t-2.2));return g.out()
def i_pay(t,d):   # 692.4 ; money .6 ; army sent papers 2.6-4.3 ; accusing 6.9
    im=base();A,B=400,1520;fig(im,'ru_soldier3',A-40,500,640,'c',eo(t/.35))
    k=eio((t-2.4)/1.2);m=eio((t-3.4)/1.2);q=eio((t-6.6)/1.0)
    fig(im,'letter',A+190+(B-A-190)*k,330,250,'c',eo((t-2.2)/.3))
    for i in range(6):fig(im,'money',A+190+(B-A-190)*m+(i%3-1)*120*m,640-(i//3)*70,100,'c',eo((t-.4-i*.05)/.3))
    im=glow(im,[(A+110,840),(B-170,840)],(60,60,255),q,9);g=G(im)
    if q>.95:c=g.c;c.new_path();c.move_to(B-130,840);c.line_to(B-180,808);c.line_to(B-180,872);c.close_path();c.set_source_rgb(1,.3,.25);c.fill()
    pillL(g,'HIS UNIT',A-40,900,RUC,fa(t-.3));pillL(g,'HIS WIFE',B,900,YL,fa(t-.9));bigL(g,'ACCUSED',W/2,770,t-7.0,100,None,(1,.42,.36));return g.out()
def i_seven(t,d):   # 724.1 ; insider 2.9 ; seven 6.1 ; cancel 9.5
    im=base();n=7;
    for i in range(n):fig(im,'letter',240+i*240,430,300,'c',eo((t-5.2-i*.22)/.3))
    g=G(im);c=g.c
    for i in range(n):
        k=eo((t-9.3-i*.17)/.25)
        if k>0:c.save();c.translate(240+i*240,400);c.rotate(-.5);c.rectangle(-140*k,-7,280*k,14);c.set_source_rgba(1,.25,.2,.95);c.fill();c.restore()
    bigL(g,'7 CASES',W/2,790,t-5.9,140,None,YL);T0(c,'SINCE MARCH',W/2,900,40,'OswaldHL700',(.90,.93,.97),fa(t-7.0),'c');capP(g,'Court records cancelled or corrected · The Insider, 24 Dec 2026');return g.out()
def i_64(t,d):   # 811.9 ; 64 at 1.2 ; dead 6.1 ; missing 6.9
    im=base()
    for i in range(64):
        a=eo((t-.5-i*.03)/.3);k=eo((t-5.9-(i%16)*.03)/.4);x=170+(i%16)*105.5;y=175+(i//16)*190;n=['ru_soldier','ru_soldier2','ru_soldier3'][i%3];fig(im,n,x,y,178,'c',a*(1-k))
        if k>0:fig(im,n,x,y,178,'g' if (i*7)%3 else 's',a*k)
    g=G(im);bigL(g,'64',W/2,960,t-1.1,150,None,YL);capP(g,'Reported dead or missing at home, found on prisoner lists · iStories, Aug 2024');return g.out()
SCN={k[2:]:v for k,v in list(globals().items()) if k[:2] in('m_','i_') and callable(v)}
DUR=dict(camp=4.5,vlad=5.7,days=5.9,stat=4.7,tyu=6.9,dor=5.0,luh=3.9,kup=4.7,match=5.7,route=8.6,dna1=14.3,dna2=8.0,mil=4.8,nom=6.6,miss=16.9,cases=16.5,van=5.9,n48=12.5,red=8.4,yen=4.9,pay=10.4,seven=13.8,**{'64':8.3})
if __name__=='__main__':
    import time;r=[]
    for k in sys.argv[2].split(','):
        k,*q=k.split('@');d=DUR[k]
        for f in [float(v) for v in q] or [d*.4,d*.92]:
            t0=time.time();im=SCN[k](f,d);print(k,round(f,1),round(time.time()-t0,2));r.append(cv2.resize(im,(640,360),interpolation=cv2.INTER_AREA))
    while len(r)%3:r.append(r[-1]*0)
    cv2.imwrite(sys.argv[1],np.vstack([np.hstack(r[i:i+3]) for i in range(0,len(r),3)]),[1,86])
