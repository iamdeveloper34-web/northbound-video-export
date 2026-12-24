import cv2,numpy as np,json
F='/home/claude/northbound-video-export/foot/v52/';O='/home/claude/work/n34/hl/'
def gc(img,poly,grow,shrink,it=5):
    h,w=img.shape[:2];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32(poly)],1);k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1))
    o=cv2.dilate(m,k(grow));i=cv2.erode(m,k(shrink));g=np.full((h,w),cv2.GC_BGD,np.uint8);g[o>0]=cv2.GC_PR_BGD;g[m>0]=cv2.GC_PR_FGD;g[i>0]=cv2.GC_FGD
    cv2.grabCut(img,g,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK);r=np.where((g==1)|(g==3),255,0).astype(np.uint8)
    r=cv2.morphologyEx(r,cv2.MORPH_OPEN,k(3));r=cv2.morphologyEx(r,cv2.MORPH_CLOSE,k(5));c,_=cv2.findContours(r,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=cv2.contourArea)
    r[:]=0;cv2.fillPoly(r,[c],255);return (cv2.GaussianBlur(r,(0,0),3)>127).astype(np.uint8)*255
def fr(k,t):
    c=cv2.VideoCapture(F+k+'.mp4');c.set(1,round(t*30));return c.read()[1]
A=lambda p,s,ox=0,oy=0:[((x-ox)*s,(y-oy)*s) for x,y in p]
S={'hh':('hh2',.5,A([(225,30),(245,20),(300,20),(325,32),(322,60),(328,110),(325,145),(355,152),(395,165),(405,185),(398,205),(350,215),(300,222),(285,245),(255,296),(165,296),(180,240),(200,185),(205,160),(183,125),(180,100),(192,85),(212,88),(220,60)],3.673)),
'bb':('m3',.9,A([(0,205),(65,205),(70,232),(95,240),(95,155),(115,148),(185,150),(215,140),(290,160),(355,150),(400,143),(480,150),(540,152),(590,145),(685,225),(740,230),(760,315),(745,340),(735,370),(660,390),(665,440),(640,490),(300,490),(290,450),(130,450),(60,460),(45,470),(25,440),(0,490)],2)),
'tk':('t4',2.2,A([(240,60),(255,56),(470,150),(520,140),(620,130),(650,112),(720,105),(735,130),(800,160),(775,190),(780,245),(962,310),(962,542),(610,542),(560,510),(440,420),(330,310),(290,200),(300,165),(400,150),(250,78)],2))}
if __name__=='__main__':
    v=[]
    for k,(c,t,p) in S.items():
        f=fr(c,t);m=gc(f,p,14,18);cv2.imwrite(O+k+'.png',m);cv2.imwrite(O+k+'.jpg',f,[1,96]);d=f.copy();cs,_=cv2.findContours(m,0,1);cv2.drawContours(d,cs,-1,(0,220,255),5);v.append(cv2.resize(d,(1200,675)))
    cv2.imwrite(O+'chk.jpg',np.vstack(v))
