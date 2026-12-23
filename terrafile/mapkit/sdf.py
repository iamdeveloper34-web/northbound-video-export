import cv2,numpy as np,json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G=json.load(open('a/geo.json'))
W,H=4992,3264;X0,Y0,X1,Y1=3125.,1562.5,7187.5,4218.75;S=2;k=W*S/(X1-X0);R=24.
def pt(r): return np.int32(np.round((np.array(r,float)-[X0,Y0])*k*16))
def enc(d): return np.clip(127.5+d/R*127.5,0,255)
def poly(keys,close=0):
  m=np.zeros((H*S,W*S),np.uint8)
  for key in keys:
    for p in G[key]: cv2.fillPoly(m,[pt(r) for r in p],255,cv2.LINE_8,4)
  if close: m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close,close),np.uint8))
  d=(cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(255-m,cv2.DIST_L2,5))/S
  return cv2.resize(enc(d).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA).astype(np.uint8)
def line(ls):
  m=np.full((H*S,W*S),255,np.uint8)
  for l in ls: cv2.polylines(m,[pt(l)],False,0,1,cv2.LINE_8,4)
  d=cv2.distanceTransform(m,cv2.DIST_L2,5)/S
  return cv2.resize(np.clip(d/R*255,0,255).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA).astype(np.uint8)
def save(n,ch): np.dstack(ch).tofile(f'a/{n}.bin');print(n)
save('sd0',[poly([x]) for x in ['FI','SE','NO','DK']])
save('sd1',[poly([x]) for x in ['RU','DE','FR','GB']])
z=line(G['MESH']);save('sd2',[poly(['FI','SE','NO','DK'],7),line([G['BFI']]),z,z])
bb={}
for key in ['FI','SE','NO','DK','RU','DE','FR','GB']:
  a=np.concatenate([np.array(r) for p in G[key] for r in p]);bb[key]=[max(X0,a[:,0].min())/1e4,max(Y0,a[:,1].min())/1e4,min(X1,a[:,0].max())/1e4,min(Y1,a[:,1].max())/1e4]
bb['BFI']=[[x/1e4,y/1e4] for x,y in G['BFI']];json.dump(bb,open('a/bb.json','w'))
