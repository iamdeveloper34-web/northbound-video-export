import cv2,numpy as np,onnxruntime as ort,glob,os
s=ort.InferenceSession('/tmp/t12/isnet.onnx',providers=['CPUExecutionProvider']);nm=s.get_inputs()[0].name
P='/home/claude/map3d/png/'
def net(im):
  x=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32);x=x/max(x.max(),1e-6)-.5
  o=s.run(None,{nm:x.transpose(2,0,1)[None]})[0][0,0];o=(o-o.min())/(o.max()-o.min());return cv2.resize(o,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC).clip(0,1)
def gf(I,p,r,e):
  b=lambda z:cv2.blur(z,(r,r));mI,mp=b(I),b(p);a=(b(I*p)-mI*mp)/(b(I*I)-mI*mI+e);c=mp-a*mI;return b(a)*I+b(c)
for f in sorted(glob.glob(P+'p*.png')):
  n=os.path.basename(f)[:-4]
  if n.startswith('c_'): continue
  im=cv2.imread(f);a=net(im);top=n.endswith('_top') or 'drone' in n
  if top: a=np.maximum(a,net(im[:,::-1])[:,::-1])
  m=(a>.5).astype(np.uint8)
  # refine edge with grabcut in a narrow band
  k=np.ones((3,3),np.uint8);sure=cv2.erode(m,k,iterations=7);out=1-cv2.dilate(m,k,iterations=9)
  g=np.where(sure>0,1,np.where(out>0,0,np.where(m>0,3,2))).astype(np.uint8);b=np.zeros((1,65));fm=np.zeros((1,65))
  try: cv2.grabCut(im,g,None,b,fm,3,cv2.GC_INIT_WITH_MASK)
  except Exception as x: print(n,x)
  h=((g==1)|(g==3)).astype(np.uint8);nn,l,st,_=cv2.connectedComponentsWithStats(h);h=np.isin(l,[i for i in range(1,nn) if st[i,4]>900]).astype(np.float32)
  al=np.clip((cv2.GaussianBlur(h,(0,0),1.1)-.28)/.6,0,1)
  ys,xs=np.where(al>.05);y0,y1,x0,x1=ys.min()-6,ys.max()+7,xs.min()-6,xs.max()+7;y0,x0=max(0,y0),max(0,x0)
  # clean edge colour: pull colour from inside
  inn=cv2.erode((al>.95).astype(np.uint8),k,iterations=2);col=im.astype(np.float32);w=inn.astype(np.float32)[:,:,None];bl=cv2.GaussianBlur(col*w,(0,0),3)/np.maximum(cv2.GaussianBlur(w,(0,0),3)[:,:,None] if cv2.GaussianBlur(w,(0,0),3).ndim==2 else cv2.GaussianBlur(w,(0,0),3),1e-3)
  col=np.where(w>0,col,np.where(cv2.GaussianBlur(inn.astype(np.float32),(0,0),3)[:,:,None]>.02,bl,col))
  o=np.dstack([col.clip(0,255),al*255]).astype(np.uint8)[y0:y1,x0:x1];cv2.imwrite(P+'c_'+n+'.png',o);print(n,o.shape)
