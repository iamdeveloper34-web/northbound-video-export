# natural satellite look: Sentinel-2 2016 colour, real relief light, real sea depth, no neon coast
import os
KIT=os.path.dirname(os.path.abspath(__file__))
if not os.path.exists(KIT+'/land.json'): os.system(f'gunzip -k {KIT}/land.json.gz')
src=open(KIT+'/base.py').read()
src=src.replace("os.chdir('/home/claude/aemap')","os.chdir(KIT)").replace("open('land.json')","open('land.json')")
src=src[:src.index("def build")]
exec(src)
def build(name,z,lo0,lo1,la0,la1,ex,q):
  n=2**z;k=2.0**(z-7);x0,x1=int((lo0+180)/360*n),int((lo1+180)/360*n);y0,y1=int(ty(la1,n)),int(ty(la0,n))
  X=[(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)];Wd,Hd=(x1-x0+1)*256,(y1-y0+1)*256
  sat=np.zeros((Hd,Wd,3),np.uint8);el=np.zeros((Hd,Wd),np.float32)
  def g(p):
    x,y=p;r=slice((y-y0)*256,(y-y0+1)*256),slice((x-x0)*256,(x-x0+1)*256)
    sat[r]=get(S%(z,y,x%n),0);e=get(E%(z,x%n,y),1).astype(np.float32);el[r]=e[:,:,2]*256+e[:,:,1]+e[:,:,0]/256-32768
  with ThreadPoolExecutor(12) as ex_: list(ex_.map(g,X))
  m=np.zeros((Hd,Wd),np.uint8)
  for geo in LAND:
    for poly in (geo['coordinates'] if geo['type']=='MultiPolygon' else [geo['coordinates']]):
      Rr=[]
      for ring in poly:
        a=np.array(ring,dtype=float);j=np.diff(a[:,0]);a[1:,0]+=np.cumsum(np.where(j>180,-360,np.where(j<-180,360,0)));a[:,0]-=360*np.round(a[:,0].mean()/360);a[:,1]=np.clip(a[:,1],-84,84);s=np.sin(np.radians(a[:,1]))
        px=((a[:,0]+180)/360*n-x0)*256;py=((.5-np.log((1+s)/(1-s))/(4*np.pi))*n-y0)*256;Rr.append(np.int32(np.stack([px,py],1)*16))
      if Rr and Rr[0][:,0].max()>0 and Rr[0][:,1].max()>0 and Rr[0][:,0].min()<Wd*16 and Rr[0][:,1].min()<Hd*16: cv2.fillPoly(m,Rr,255,cv2.LINE_AA,4)
  land=cv2.GaussianBlur(m,(0,0),.6*max(1,k)).astype(np.float32)[:,:,None]/255
  sm=cv2.GaussianBlur(np.maximum(el,0),(0,0),.9*max(1,k))
  def shade(h,q):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)*q/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)*q/8;w=1/np.sqrt(gx*gx+gy*gy+1);return np.clip((gx*.55+gy*.55+.63)*w,0,1)/.63
  hl=shade(sm,-ex)[:,:,None] if False else shade(sm,ex)[:,:,None]
  s=(sat.astype(np.float32)/255)**.80;L=s.mean(2,keepdims=True);s=np.clip(L+(s-L)*1.30,0,1)
  s=s*np.array([.94,1.0,1.03],np.float32)
  col=s*(.40+.62*np.clip(hl,0,1.7))*1.10
  se=cv2.GaussianBlur(np.minimum(el,0),(0,0),2.4*max(1,k));d=np.clip(-cv2.GaussianBlur(se,(0,0),5*max(1,k))/4200,0,1)[:,:,None]**.45
  A=np.array([.330,.225,.085],np.float32);B=np.array([.265,.155,.050],np.float32);D=np.array([.170,.085,.024],np.float32)
  oc=np.where(d<.5,A+(B-A)*(d/.5),B+(D-B)*((d-.5)/.5))*(.72+.30*shade(se,ex*.55)[:,:,None])
  dist=cv2.distanceTransform((m<128).astype(np.uint8),cv2.DIST_L2,5)[:,:,None];oc=oc+np.array([.13,.13,.055],np.float32)*np.exp(-dist/(5.*k*2))
  out=np.clip(col*land+oc*(1-land),0,1);out=(out*255+np.random.default_rng(1).normal(0,.8,(Hd,Wd,1)).astype(np.float32)).clip(0,255).astype(np.uint8)
  cv2.imwrite(f'a/{name}_n.jpg',out,[1,q]);print(name,Wd,Hd)
build('w6',6,-62,78,30,76,.026,92)
build('n7',7,1,48,53,71.6,.036,92)
build('s8',8,11,38,55.6,65.2,.060,90)
