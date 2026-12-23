import cv2,numpy as np
P='/home/claude/map3d/png/'
def fill(o):
  c=o[:,:,:3].astype(np.float32);a=(o[:,:,3]>235).astype(np.float32);out=c.copy();done=a.copy()
  for s in (3,8,24,80):
    w=cv2.GaussianBlur(a,(0,0),s)[:,:,None];b=cv2.GaussianBlur(c*a[:,:,None],(0,0),s)/np.maximum(w,1e-4);t=(done[:,:,None]==0)&(w>.004);out=np.where(t,b,out);done=np.maximum(done,(w[:,:,0]>.004).astype(np.float32))
  return np.dstack([out.clip(0,255),o[:,:,3]]).astype(np.uint8)
J={'f35':'p01_f35_top','gripen':'p03_gripen_top','hornet':'p05_hornet_top','su30':'p06_su30_top','mig31':'p08_mig31_top','tu160':'p09_tu160_top','meteor':'p10_meteor','drone':'p13_drone'}
for k,n in J.items():
  o=cv2.imread(P+'c_'+n+'.png',-1);h,w=o.shape[:2]
  if k=='f35':
    s=cv2.imread(P+n+'.png');y0,x0=[int(v[0]) for v in np.where(cv2.matchTemplate(s,o[300:900,500:700,:3],cv2.TM_SQDIFF)==cv2.matchTemplate(s,o[300:900,500:700,:3],cv2.TM_SQDIFF).min())];y0-=300;x0-=500
    m=np.zeros((h,w),np.uint8)
    for cx in (337,1261): cv2.rectangle(m,(cx-54-x0,1230-y0),(cx+54-x0,1292-y0),255,-1)
    o[:,:,:3]=cv2.inpaint(o[:,:,:3],m,9,cv2.INPAINT_TELEA);g=np.random.default_rng(2).normal(0,2.2,(h,w,1));o[:,:,:3]=np.where(m[:,:,None]>0,(o[:,:,:3]+g).clip(0,255),o[:,:,:3]).astype(np.uint8)
  if k=='meteor':
    o=o[:, :];a=o[:,:,3];body=np.where(a[:,500]>128)[0];b0,b1=body.min(),body.max();x1,x2=1080,1540
    a[:b0,x1:x2]=0;a[b1+1:,x1:x2]=0;st=o[:,1040:1060,:3].mean(1,keepdims=True)
    o[b0:b1+1,x1:x2,:3]=(st[b0:b1+1]+np.random.default_rng(3).normal(0,2,(b1+1-b0,x2-x1,1))).clip(0,255);o=cv2.rotate(o,cv2.ROTATE_90_CLOCKWISE)
  o=fill(o);c=o[:,:,:3].astype(np.float32)/255;c=np.clip((c-.5)*1.18+.53,0,1);o[:,:,:3]=(c*255)
  H=1100;r=H/o.shape[0];pad=8;o=cv2.resize(o,None,fx=r,fy=r,interpolation=cv2.INTER_AREA);o=cv2.copyMakeBorder(o,pad,pad,pad,pad,cv2.BORDER_REPLICATE);o[:pad,:,3]=0;o[-pad:,:,3]=0;o[:,:pad,3]=0;o[:,-pad:,3]=0
  cv2.imwrite(f'/home/claude/map3d/a/top_{k}.png',o);print(k,o.shape)
