import cv2,numpy as np,urllib.request,os,json,math
from concurrent.futures import ThreadPoolExecutor
os.chdir('/home/claude/aemap')
S='https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/%d/%d/%d.jpg'   # 2016 mosaic, CC BY 4.0
E='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png'
def get(u,p):
  for i in range(4):
    try: d=urllib.request.urlopen(u,timeout=40).read();return cv2.imdecode(np.frombuffer(d,np.uint8),1)
    except Exception as e: err=e
  print('fail',u,err);return np.zeros((256,256,3),np.uint8)
def ty(la,n): s=math.sin(math.radians(la));return (.5-math.log((1+s)/(1-s))/(4*math.pi))*n
LAND=json.load(open('land.json'))
def build(name,z,lo0,lo1,la0,la1,ex):
  n=2**z;x0,x1=int((lo0+180)/360*n),int((lo1+180)/360*n);y0,y1=int(ty(la1,n)),int(ty(la0,n))
  X=[(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)];Wd,Hd=(x1-x0+1)*256,(y1-y0+1)*256;print(name,len(X),Wd,Hd)
  sat=np.zeros((Hd,Wd,3),np.uint8);el=np.zeros((Hd,Wd),np.float32)
  def g(p):
    x,y=p;r=slice((y-y0)*256,(y-y0+1)*256),slice((x-x0)*256,(x-x0+1)*256)
    sat[r]=get(S%(z,y,x%n),0);e=get(E%(z,x%n,y),1).astype(np.float32);el[r]=e[:,:,2]*256+e[:,:,1]+e[:,:,0]/256-32768
  with ThreadPoolExecutor(12) as ex_: list(ex_.map(g,X))
  m=np.zeros((Hd,Wd),np.uint8)
  for geo in LAND:
    for poly in (geo['coordinates'] if geo['type']=='MultiPolygon' else [geo['coordinates']]):
      R=[]
      for ring in poly:
        a=np.array(ring,dtype=float);j=np.diff(a[:,0]);a[1:,0]+=np.cumsum(np.where(j>180,-360,np.where(j<-180,360,0)));a[:,0]-=360*np.round(a[:,0].mean()/360);a[:,1]=np.clip(a[:,1],-84,84);s=np.sin(np.radians(a[:,1]))
        px=((a[:,0]+180)/360*n-x0)*256;py=((.5-np.log((1+s)/(1-s))/(4*np.pi))*n-y0)*256
        R.append(np.int32(np.stack([px,py],1)*16))
      if R and R[0][:,0].max()>0 and R[0][:,1].max()>0 and R[0][:,0].min()<Wd*16 and R[0][:,1].min()<Hd*16: cv2.fillPoly(m,R,255,cv2.LINE_AA,4)
  land=(m/255.).astype(np.float32)[:,:,None]
  sm=cv2.GaussianBlur(el,(0,0),1.1)
  def shade(h,k):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)*k/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)*k/8;q=1/np.sqrt(gx*gx+gy*gy+1)
    f=lambda ax,ay,az:np.clip((-gx*ax-gy*ay+az)*q,0,1)
    return .72*f(-.55,-.55,.63)+.28*f(.2,-.75,.63)
  hl=shade(np.maximum(sm,0),ex)/.63
  se=np.minimum(cv2.GaussianBlur(el,(0,0),2.2),0);ho=shade(se,ex*.8)/.63
  s=sat.astype(np.float32)/255;s=np.clip(s,0,1)**.86
  L=s.mean(2,keepdims=True);s=np.clip(L+(s-L)*1.28,0,1)
  col=s*np.clip(.30+.74*hl[:,:,None],0,1.55)*1.10+np.clip(hl[:,:,None]-1.06,0,1)*.35
  d=np.clip(-cv2.GaussianBlur(se,(0,0),9)/4200,0,1)[:,:,None]**.42
  shal=np.array([.36,.235,.07],np.float32);mid=np.array([.26,.135,.036],np.float32);deep=np.array([.125,.052,.014],np.float32)  # BGR
  oc=np.where(d<.5,shal+(mid-shal)*(d/.5),mid+(deep-mid)*((d-.5)/.5))
  # soft shelf glow along the coasts
  dist=cv2.distanceTransform((m<128).astype(np.uint8),cv2.DIST_L2,5)[:,:,None]
  oc=oc*(.55+.5*ho[:,:,None])+np.array([.50,.40,.14],np.float32)*np.exp(-dist/7.)*.50+np.array([.34,.24,.07],np.float32)*np.exp(-dist/38.)*.42
  col=np.clip(col*land+oc*(1-land),0,1)
  dl=(col*land).mean(2,keepdims=True);foc=dl*np.array([.95,.86,.74],np.float32)*.82+np.array([.050,.034,.022],np.float32)
  foc=foc*.72+col*.20;fo=oc*.80;dark=np.clip(foc*land+fo*(1-land),0,1)
  cv2.imwrite(f'a/{name}_c.jpg',(col*255).astype(np.uint8),[1,93]);cv2.imwrite(f'a/{name}_d.jpg',(dark*255).astype(np.uint8),[1,93])
  json.dump(dict(x0=x0/n,y0=y0/n,x1=(x1+1)/n,y1=(y1+1)/n,z=z),open(f'a/{name}.json','w'))
build('w6',6,-62,78,30,76,.020)
build('n7',7,1,48,53,71.6,.030)
