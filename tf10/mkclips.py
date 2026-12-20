import subprocess,glob,sys
R='/home/claude/northbound-video-export/foot/tf10/raw/';O='/home/claude/northbound-video-export/foot/tf10/'
LEAD=float(sys.argv[1]) if len(sys.argv)>1 else 0.25
C=[('ca1','CLIP2_',0.0,16.6),('cb1','CLIP1_',0.0,13.0),('cc1','CLIP3_01',2.40,13.0),('cd1','CLIP5_',0.0,14.9),('ce1','CLIP4_',2.30,13.3)]
for k,p,s,d in C:
  f=glob.glob(R+p+'*.mp4')[0]; st=s-{'ca1':0.153,'cb1':0.21,'cc1':0.153,'cd1':0.22,'ce1':0.167}[k]
  vf='scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30'
  pre=[] ;
  if st<0: vf=f'tpad=start_duration={-st}:start_mode=clone,'+vf; st=0
  subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(st),'-i',f,'-t',str(d),'-an','-vf',vf,'-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],check=True)
  print(k)
