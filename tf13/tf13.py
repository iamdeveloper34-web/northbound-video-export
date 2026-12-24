"""Terrafile 13 renderer. Times are voice seconds (voice_raw.mp3). python3 tf13.py c|s|r ..."""
import sys,json,subprocess,os,re
from scenes13 import *
import scenes13 as SC
cv2.setNumThreads(1)
WK='/home/claude/work/t13/';FT='/home/claude/northbound-video-export/foot/tf13/'
VM=json.load(open('voice_map.json')) if os.path.exists('voice_map.json') else {'seg':[[0,1020.9,0]],'clips':{}}
def o(r):
    for a,b,s in VM['seg'][::-1]:
        if r>=a-1e-6:return s+(r-a)
    return r
VEND=1019.5;END=o(VEND)+1.8
# maps and graphics: start, end (voice seconds), scene
MP=[(10.06,16.44,'axis'),(22.08,26.32,'two'),(29.3,36.5,'kam'),(49.96,56.38,'kiel'),(87.58,94.44,'kyiv'),(149.6,157.6,'bnd'),(223.88,226.42,'israel'),(247.92,255.1,'sat'),(255.1,260.1,'us'),(271.52,277.38,'taurus'),(331.22,341.0,'tl1'),(343.28,358.24,'tl2'),(378.02,385.6,'tl3'),(414.48,418.5,'scale'),(426.54,441.32,'100'),(496.56,504.82,'6000'),(586.24,595.5,'kluge'),(622.62,628.54,'loss'),(636.32,647.26,'volga'),(654.78,664.03,'bonus'),(664.03,674.8,'muy'),(674.8,679.7,'side'),(745.92,752.18,'est'),(837.96,841.9,'caps'),(850.48,868.54,'army'),(989.2,996.04,'end'),(1003.2,1005.86,'write0')]
SEC=[(74.54,'1 · THE WARNING'),(214.46,'2 · THE SHOPPING LIST'),(326.2,'3 · THE DATE PROBLEM'),(398.02,'4 · THE LETTER'),(555.1,"5 · RUSSIA'S PROBLEM"),(700.98,'6 · THE OTHER SIDE'),(813.34,'7 · ONE DAY'),(887.18,'8 · WHAT HAPPENS NEXT')]
def secT(g,s_,t,d=4.6):
    q=min(cl(t/.25),1-cl((t-d+.6)/.5));p=eo(t/.45)
    if q<=0:return
    c=g.c;c.new_path()
    for k,w in((.10,14),(.18,10),(1,6)):c.rectangle(74-(w-6)/2,90-(w-6)/2,w,46+(w-6));c.set_source_rgba(1,.706,.122,k*q);c.fill()
    c.save();c.new_path();c.rectangle(86,60,1600*p,120);c.clip();T0(c,s_,96,127,40,'OswaldHL700',(1,1,1),q,'l',3);c.restore()
GR_=('scale','write0','100','kluge','loss','bonus','army')
def flash(im,a):return im if a<=0 else cv2.convertScaleAbs(im,alpha=1+a*.55,beta=26*a)
def mapframe(i,t):
    a,b,k=MP[i];im=SC.SCN[k](t,b-a)
    if k in GR_:z=1+.05*t/(b-a);im=cv2.warpAffine(im,np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H),flags=cv2.INTER_LINEAR)
    return flash(im,.5*(1-t/.14)) if t<.14 else im
if __name__=='__main__':
    m=sys.argv[1]
    if m=='c':print('maps/graphics',round(sum(b-a for a,b,_ in MP),1),'s =',round(100*sum(b-a for a,b,_ in MP)/END,1),'% of',round(END,1))
    if m=='p':   # preview of the maps with their voice: half size. args: part, parts
        n,N=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1280x720','-r','30','-i','-','-c:v','libx264','-crf','23','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',WK+f'pv{n}.mp4'],stdin=subprocess.PIPE)
        fr_=[(i,j/30) for i,(a,b,_) in enumerate(MP) for j in range(round((b-a)*30))];q=len(fr_)
        for i,t in fr_[q*n//N:q*(n+1)//N]:
            im=mapframe(i,t);a=MP[i][0]
            for s,x in SEC:
                if s<=a+t<s+4.6:g=G(im);secT(g,x,a+t-s);im=g.out()
            p.stdin.write(cv2.resize(im,(1280,720),interpolation=cv2.INTER_AREA).tobytes())
        p.stdin.close();p.wait();print('done',n)
