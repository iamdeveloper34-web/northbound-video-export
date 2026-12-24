import cv2,numpy as np,json
S='/tmp/s/'
def gc(img,poly,grow,shrink,it=6):
    h,w=img.shape[:2];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32(poly)],1)
    k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1))
    o=cv2.dilate(m,k(grow));i=cv2.erode(m,k(shrink))
    g=np.full((h,w),cv2.GC_BGD,np.uint8);g[o>0]=cv2.GC_PR_BGD;g[m>0]=cv2.GC_PR_FGD;g[i>0]=cv2.GC_FGD
    cv2.grabCut(img,g,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK)
    r=np.where((g==1)|(g==3),255,0).astype(np.uint8)
    r=cv2.morphologyEx(r,cv2.MORPH_OPEN,k(3));r=cv2.morphologyEx(r,cv2.MORPH_CLOSE,k(5))
    c,_=cv2.findContours(r,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=cv2.contourArea)
    r[:]=0;cv2.fillPoly(r,[c],255);r=(cv2.GaussianBlur(r,(0,0),3)>127).astype(np.uint8)*255
    return r
P=cv2.imread(S+'p_13.jpg')
truck=[(290,530),(300,480),(330,380),(500,345),(560,320),(700,340),(712,335),(708,250),(725,155),(858,150),(875,320),(870,345),(970,345),(972,310),(1035,308),(1045,345),(1160,342),(1205,375),(1195,440),(1155,470),(1215,475),(1225,560),(1225,680),(1190,742),(1040,742),(930,740),(860,745),(760,750),(690,735),(670,780),(590,795),(530,770),(500,740),(470,780),(390,785),(352,730),(350,680),(295,665)]
R=cv2.imread(S+'r_30.jpg')
rut=[(575,1079),(605,740),(640,655),(850,540),(845,490),(800,420),(775,330),(760,280),(750,180),(800,110),(900,85),(970,115),(1035,160),(1055,270),(1065,330),(1040,385),(1035,460),(1065,500),(1200,560),(1320,590),(1370,760),(1480,1079)]
out={'truck':gc(P,truck,14,16),'rutte':gc(R,rut,16,22)}
for k,v in out.items():cv2.imwrite(k+'_m.png',v)
parts={'radar':[(722,160),(735,152),(857,149),(862,180),(872,215),(870,300),(879,312),(876,332),(820,343),(712,334),(708,318),(712,305),(710,240),(722,205)],
'pod':[(1060,352),(1160,342),(1172,358),(1194,388),(1195,430),(1178,455),(1140,470),(1100,462),(1062,430)],
'gun':[(935,408),(1100,384),(1205,372),(1207,384),(1190,386),(1100,398),(940,428)]}
json.dump(parts,open('parts.json','w'))
v=P.copy()
c,_=cv2.findContours(out['truck'],0,1);cv2.drawContours(v,c,-1,(0,220,255),3)
for i,(k,p) in enumerate(parts.items()):cv2.polylines(v,[np.int32(p)],True,[(0,0,255),(255,255,0),(0,255,0)][i],2)
u=R.copy();c,_=cv2.findContours(out['rutte'],0,1);cv2.drawContours(u,c,-1,(0,220,255),4)
cv2.imwrite('chk.jpg',np.hstack([v,u])[:, :]);cv2.imwrite('chk1.jpg',v[120:820,260:1300])
A=cv2.imread('/home/claude/northbound-video-export/v47/assets/img_st_sat2.jpg')
strip=[(557,108),(575,98),(640,98),(657,101),(662,140),(738,151),(738,158),(662,153),(648,164),(640,192),(632,215),(632,255),(645,264),(630,290),(640,308),(702,310),(702,350),(755,353),(757,362),(923,366),(922,392),(821,395),(820,418),(766,418),(764,394),(547,382),(551,262),(553,170)]
yard=[(513,459),(560,461),(600,466),(733,471),(728,476),(690,478),(664,492),(640,498),(618,516),(590,505),(560,498),(535,488),(552,484)]
json.dump({'strip':strip,'yard':yard},open('sat.json','w'))
f=2.4;a=cv2.resize(A,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
for p,c in((strip,(0,0,255)),(yard,(0,220,255))):cv2.polylines(a,[np.int32(np.array(p)*f)],True,c,2)
cv2.imwrite('chks.jpg',a[int(80*f):int(540*f),int(480*f):int(960*f)])
