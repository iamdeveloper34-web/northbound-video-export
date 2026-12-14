import json,subprocess,os,concurrent.futures as cf
EP=os.environ.get("EP","v24");A=float(os.environ.get("PA","0"));B=float(os.environ.get("PB","1e9"))
C=[c for c in json.load(open(EP+"/tl.json"))["CL"] if c[3]<B+0.5 and c[3]+c[4]>A-0.5];FPS=30
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def g(c):
    n,f,ss,T,d,cap=c;N=round((T+d)*FPS)-round(T*FPS)+2;o=f'{EP}/cl/{n}';os.makedirs(o,exist_ok=True)
    D=dur(f)
    if ss+d>D-0.2: ss=max(0,D-d-0.3)
    vf=f"fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,scale=w='trunc(1920*(1+0.09*t/{d})/2)*2':h=-2:eval=frame,crop=1920:1080,eq=contrast=1.07:saturation=0.92:brightness=-0.01,colorbalance=bs=0.05:bm=0.02:bh=-0.02,setsar=1"
    r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',f,'-frames:v',str(N),'-an','-vf',vf,'-q:v','3',f'{o}/%05d.jpg'],capture_output=True,text=True)
    k=len(os.listdir(o));return n,k,N,r.stderr[:150]
with cf.ThreadPoolExecutor(os.cpu_count() or 2) as ex:
    for n,k,N,e in ex.map(g,C):
        if k<N-2 or e:print(n,k,N,e)
print('done')
