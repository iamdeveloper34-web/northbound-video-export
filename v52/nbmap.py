import cv2,numpy as np,json,math,os,sys
sys.path.insert(0,'/home/claude/work/hl')
import cairocffi as C
W,H=1920,1080
T='/home/claude/work/tl34/';PN='/home/claude/northbound-video-export/v52/png/';AS='/home/claude/northbound-video-export/v51/assets/'
def mx(lo):return (lo+180)/360
def my(la):r=math.radians(la);return (1-math.log(math.tan(r)+1/math.cos(r))/math.pi)/2
cl=lambda x:0. if x<0 else 1. if x>1 else x
eo=lambda x:1-(1-cl(x))**3
eio=lambda x:cl(x)*cl(x)*(3-2*cl(x))
P={}
def plate(z):
    if z in P:return P[z]
    fs=[f for f in os.listdir(T) if f.startswith(f'{z}_')];xy=[tuple(map(int,f[:-4].split('_')))[1:] for f in fs]
    x0=min(x for x,_ in xy);x1=max(x for x,_ in xy);y0=min(y for _,y in xy);y1=max(y for _,y in xy)
    M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256,3),np.uint8)
    for f,(x,y) in zip(fs,xy):
        t=cv2.imread(T+f)
        if t is not None:M[(y-y0)*256:(y-y0)*256+256,(x-x0)*256:(x-x0)*256+256]=t
    # natural grade: a little contrast and saturation, slightly darker
    hsv=cv2.cvtColor(M,cv2.COLOR_BGR2HSV);hsv[...,1]=cv2.convertScaleAbs(hsv[...,1],alpha=1.12);M=cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR)
    lut=np.clip(((np.arange(256)/255.)**1.08*1.06)*255-4,0,255).astype(np.uint8);M=cv2.LUT(M,lut)
    M=cv2.addWeighted(M,1.35,cv2.GaussianBlur(M,(0,0),1.4),-.35,0)
    P[z]=(M,x0/2**z,y0/2**z);return P[z]
ZS=[5,7,8,9,10,12,13]
# slight tilt: the far (top) edge is a little narrower
Q=cv2.getPerspectiveTransform(np.float32([[0,0],[W,0],[W,H],[0,H]]),np.float32([[W*.045,0],[W*.955,0],[W*1.03,H],[-W*.03,H]])).astype(float)
class Cam:
    def __init__(s,lo,la,z,rot=0):
        k=256*2**z;c,q=math.cos(rot),math.sin(rot);s.z=z
        s.A=np.array([[k*c,-k*q,W/2-k*c*mx(lo)+k*q*my(la)],[k*q,k*c,H/2-k*q*mx(lo)-k*c*my(la)],[0,0,1]]);s.M=Q@s.A
    def pt(s,lo,la):
        v=s.M@np.array([mx(lo),my(la),1]);return v[:2]/v[2]
    def pts(s,p):
        p=np.asarray(p,float);r=np.radians(p[:,1]);v=np.stack([(p[:,0]+180)/360,(1-np.log(np.tan(r)+1/np.cos(r))/math.pi)/2,np.ones(len(p))],1)@s.M.T;return v[:,:2]/v[:,2:]
def ground(cam):
    zs=[z for z in ZS if z>=cam.z-.35] or [ZS[-1]]
    out=None
    # draw wide plate first, sharper plate on top (soft edge) so nothing is ever empty
    use=[z for z in ZS if z<=zs[0]][-3:]
    Mi=np.linalg.inv(cam.M);co=np.array([[-30,-30,1],[W+30,-30,1],[W+30,H+30,1],[-30,H+30,1.]])@Mi.T;co=co[:,:2]/co[:,2:]
    for q in use[::-1]:   # the finest plate that fills the whole frame is enough
        im,ox,oy=plate(q);k=1/(256*2**q)
        if co[:,0].min()>ox and co[:,0].max()<ox+im.shape[1]*k and co[:,1].min()>oy and co[:,1].max()<oy+im.shape[0]*k:use=[z for z in use if z>=q];break
    for z in use:
        im,ox,oy=plate(z);k=1/(256*2**z);N=np.array([[k,0,ox],[0,k,oy],[0,0,1]]);M=cam.M@N
        sc=2**(cam.z-z)
        if sc<.5:
            r=.5;im2=P.get((z,'h'))
            if im2 is None:im2=cv2.resize(im,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);P[(z,'h')]=im2
            im=im2;M=M@np.diag([2,2,1.])
        w=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_CUBIC if sc>1.15 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE if out is None else cv2.BORDER_CONSTANT)
        if out is None:out=w
        else:
            h,ww=im.shape[:2];q=np.float32([[0,0],[ww,0],[ww,h],[0,h]]);v=cv2.perspectiveTransform(q[None],M)[0]
            m=np.zeros((H//4,W//4),np.uint8);cv2.fillConvexPoly(m,np.int32(v/4),255);m=cv2.erode(m,np.ones((9,9),np.uint8),borderValue=255 if (v[:,0].min()<-40) else 0);m=cv2.resize(cv2.GaussianBlur(m,(0,0),5),(W,H))
            if m.min()==255:out=w
            else:
                m3=cv2.merge([m]*3);out=cv2.add(cv2.multiply(w,m3,scale=1/255),cv2.multiply(out,255-m3,scale=1/255))
    return out
# ---------- countries ----------
def topo():
    t=json.load(open('/home/claude/northbound-video-export/node_modules/world-atlas/countries-10m.json'));sx,sy=t['transform']['scale'];tx,ty=t['transform']['translate'];A=[]
    for a in t['arcs']:
        x=y=0;o=[]
        for d in a:x+=d[0];y+=d[1];o.append((x*sx+tx,y*sy+ty))
        A.append(o)
    G={}
    for g in t['objects']['countries']['geometries']:
        ar=g.get('arcs')
        if not ar:continue
        def ring(r):
            o=[]
            for i in r:
                q=A[i] if i>=0 else A[~i][::-1];o+=q[1:] if o else q
            return o
        G[g['properties']['name']]=[ring(p[0]) for p in (ar if g['type']=='MultiPolygon' else [ar])]
    return G
_g=topo()
def rings(n):return _g[n]
RUK=[r for r in rings('Russia') if any(19<x<23 and 54<y<55.5 for x,y in r)]   # Kaliningrad
KAL=max(RUK,key=len)
CT={'PL':rings('Poland'),'LT':rings('Lithuania'),'LV':rings('Latvia'),'EE':rings('Estonia'),'BY':rings('Belarus'),'UA':rings('Ukraine'),'DE':rings('Germany'),'KAL':[KAL],'RU':[r for r in rings('Russia') if len(r)>300 and r is not KAL],'GB':rings('United Kingdom'),'FR':[r for r in rings('France') if all(-6<x<10 for x,_ in r)]}
FL={}
def flag(k):
    if k not in FL:
        n={'KAL':'ru'}.get(k,k.lower());f=cv2.imread(AS+f'flag_{n}.png');FL[k]=cv2.resize(f,(960,600),interpolation=cv2.INTER_AREA)
    return FL[k]
def country(im,cam,k,a=1,op=.8):
    """flag inside the real border, slightly raised, soft shadow, thin white edge"""
    if a<=0:return im
    big=[r for r in CT[k] if len(r)>25];px=[cam.pts(r) for r in big];lift=np.array([0,-7*a])
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.int32(np.clip(p+lift,-9000,9000)*16) for p in px],255,cv2.LINE_AA,shift=4)
    sh=cv2.GaussianBlur(cv2.resize(m,(W//4,H//4)),(0,0),5);sh=cv2.resize(cv2.warpAffine(sh,np.float32([[1,0,2],[0,1,4]]),(W//4,H//4)),(W,H))
    im=cv2.multiply(im,cv2.merge([255-cv2.convertScaleAbs(sh,alpha=.5*a)]*3),scale=1/255)
    al=max(big,key=len);lo=[p[0] for p in al];la=[p[1] for p in al];x0,x1,y0,y1=min(lo),max(lo),min(la),max(la)
    if k=='RU':x0,x1,y0,y1=27,60,44,70
    d=cam.pts([(x0,y1),(x1,y1),(x1,y0),(x0,y0)])+lift;f=flag(k)
    w=cv2.warpPerspective(f,cv2.getPerspectiveTransform(np.float32([[0,0],[960,0],[960,600],[0,600]]),np.float32(d)),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    # keep the ground's light and shade in the flag
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);g=cv2.convertScaleAbs(g,alpha=.35,beta=168);w=cv2.multiply(w,cv2.merge([g]*3),scale=1/215)
    q=cv2.merge([cv2.convertScaleAbs(m,alpha=op*a)]*3);im=cv2.add(cv2.multiply(w,q,scale=1/255),cv2.multiply(im,255-q,scale=1/255))
    ov=im.copy();cv2.polylines(ov,[np.int32(np.clip(p+lift,-9000,9000)*16) for p in px],True,(255,255,255),3,cv2.LINE_AA,shift=4);return cv2.addWeighted(ov,.85*a,im,1-.85*a,0)
def edges(im,cam,ks,a=.35):
    ov=im.copy()
    for k in ks:
        for r in CT[k]:
            if len(r)>25:cv2.polylines(ov,[np.int32(np.clip(cam.pts(r),-9000,9000)*16)],True,(255,255,255),2,cv2.LINE_AA,shift=4)
    return cv2.addWeighted(ov,a,im,1-a,0)
TX={}
def name(im,cam,t,lo,la,kmw,a=1,rot=0):
    """country/place name printed on the ground"""
    if a<=0:return im
    if t not in TX:
        s=C.ImageSurface(C.FORMAT_ARGB32,1600,260);c=C.Context(s);c.select_font_face('OswaldHL700');c.set_font_size(200);e=c.text_extents(t);c.scale(min(1,1540/e[2]),1);w=min(e[2],1540)
        c.move_to((1600/min(1,1540/e[2])-e[2])/2-e[0],210);c.text_path(t);c.set_source_rgba(0,0,0,.75);c.set_line_width(20);c.set_line_join(C.LINE_JOIN_ROUND);c.stroke_preserve();c.set_source_rgb(1,1,1);c.fill();s.flush()
        TX[t]=(np.frombuffer(s.get_data(),np.uint8).reshape(260,1600,4).copy(),w)
    b,w=TX[t];dl=kmw/111.3/math.cos(math.radians(la))*1600/w;dh=dl*260/1600*math.cos(math.radians(la))
    q=cam.pts([(lo-dl/2,la+dh/2),(lo+dl/2,la+dh/2),(lo+dl/2,la-dh/2),(lo-dl/2,la-dh/2)])
    return over(im,b,np.float32([[0,0],[1600,0],[1600,260],[0,260]]),np.float32(q),a,True)
def over(im,b,s,d,a=1,pm=False):
    x0,y0=np.floor(d.min(0)).astype(int)-2;x1,y1=np.ceil(d.max(0)).astype(int)+2;x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,W),min(y1,H)
    if x1<=x0 or y1<=y0:return im
    M=cv2.getPerspectiveTransform(np.float32(s),np.float32(d-np.array([x0,y0])))
    sc=np.linalg.norm(d[1]-d[0])/max(np.linalg.norm(s[1]-s[0]),1)
    if sc<.5:
        r=max(sc*1.2,.02);b=cv2.resize(b,None,fx=r,fy=r,interpolation=cv2.INTER_AREA);M=cv2.getPerspectiveTransform(np.float32(s*r),np.float32(d-np.array([x0,y0])))
    w=cv2.warpPerspective(b,M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR).astype(np.float32);al=w[...,3:]/255.*a;c=w[...,:3]*(a if pm else al)
    im=im.copy() if not im.flags.writeable else im
    im[y0:y1,x0:x1]=np.clip(c+im[y0:y1,x0:x1]*(1-al),0,255).astype(np.uint8);return im
SP={}
def sprite(n):
    if n not in SP:SP[n]=cv2.imread(PN+f'c_{n}.png',cv2.IMREAD_UNCHANGED)
    return SP[n]
def obj(im,n,x,y,h,rot=0,a=1,sh=(6,8),sq=.96):
    """photo cut-out seen from above, h = length in screen pixels, rot in degrees (0 = up)"""
    if a<=0:return im
    b=sprite(n);bh,bw=b.shape[:2];w=h*bw/bh;r=math.radians(rot);R=np.array([[math.cos(r),-math.sin(r)],[math.sin(r),math.cos(r)]])
    q=np.array([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]])@R.T;q[:,1]*=sq;s=np.float32([[0,0],[bw,0],[bw,bh],[0,bh]])
    if sh:
        k=(n,'s')
        if k not in SP:z=np.zeros_like(b);z[...,3]=cv2.GaussianBlur(cv2.copyMakeBorder(b[...,3],0,0,0,0,cv2.BORDER_CONSTANT),(0,0),8);SP[k]=z
        im=over(im,SP[k],s,np.float32(q+np.array([x+sh[0],y+sh[1]])),.5*a)
    return over(im,b,s,np.float32(q+np.array([x,y])),a)
def glow(im,p,col,f=1,w=5,a=1):
    """glowing line, drawn up to fraction f"""
    p=np.asarray(p,float)
    if f<=0 or len(p)<2:return im
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];L=d[-1]*f;i=min(np.searchsorted(d,L),len(p)-1);i=max(i,1);q=np.vstack([p[:i],p[i-1]+(p[i]-p[i-1])*((L-d[i-1])/max(d[i]-d[i-1],1e-6))])
    q=np.int32(np.clip(q,-9000,9000)*16)
    g=np.zeros((H//2,W//2,3),np.uint8);cv2.polylines(g,[q//2],False,col,int(w*2.2),cv2.LINE_AA,shift=4);g=cv2.resize(cv2.GaussianBlur(g,(0,0),w*1.3),(W,H));im=cv2.add(im,cv2.convertScaleAbs(g,alpha=.9*a))
    ov=im.copy();cv2.polylines(ov,[q],False,col,w,cv2.LINE_AA,shift=4);cv2.polylines(ov,[q],False,(255,255,255),max(1,w//3),cv2.LINE_AA,shift=4);return cv2.addWeighted(ov,a,im,1-a,0)
def border(a,b,lo=None):
    """shared border of two countries as an ordered line"""
    S={(round(x,5),round(y,5)) for r in CT[b] for x,y in r};best=[]
    for r in CT[a]:
        n=len(r);f=[(round(x,5),round(y,5)) in S for x,y in r]
        if not any(f):continue
        i=0
        st=next((j for j in range(n) if not f[j]),0);cur=[]
        for j in range(st,st+n+1):
            if f[j%n]:cur.append(r[j%n])
            else:
                if len(cur)>len(best):best=cur
                cur=[]
        if len(cur)>len(best):best=cur
    return best
def km(p):
    d=0
    for (a,b),(c,e) in zip(p[:-1],p[1:]):d+=math.hypot((c-a)*111.32*math.cos(math.radians((b+e)/2)),(e-b)*110.9)
    return d
BK=border('PL','KAL');BB=border('PL','BY')
def push(t,d,a,b,k=1.1):
    """fast push-in then slow drift; a,b = (lon,lat,zoom)"""
    e=eo(t/k)*.93+.07*cl(t/d);return Cam(*[a[i]+(b[i]-a[i])*e for i in range(3)])
if __name__=='__main__':
    print('PL-KAL',len(BK),km(BK),BK[0],BK[-1],'PL-BY',len(BB),km(BB));import time
    t=time.time();c=Cam(21.2,54.55,8.0);im=ground(c);print(time.time()-t);im=edges(im,c,['PL','LT','KAL','BY']);t=time.time();im=country(im,c,'KAL');im=country(im,c,'PL');im=name(im,c,'KALININGRAD',21.4,54.72,110);print(time.time()-t)
    im=glow(im,c.pts(BK),(60,60,255));im=obj(im,'p1_tank_ru',960,500,150,170);im=obj(im,'p9_il76',400,300,200,60)
    c2=Cam(21.239,54.33,12.2);a=ground(c2);a=glow(a,c2.pts(BK),(60,60,255));c3=Cam(20.5,53.5,6.4);b=ground(c3);b=country(b,c3,'PL');b=country(b,c3,'RU',1,.66);b=country(b,c3,'KAL',1,.7)
    cv2.imwrite('/home/claude/work/n34/map.jpg',np.vstack([cv2.resize(x,(1280,720)) for x in(im,a,b)]))
