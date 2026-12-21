import subprocess,glob,sys,json
R='/home/claude/northbound-video-export/foot/v49/raw/';O='/home/claude/northbound-video-export/foot/v49/'
LEADS=json.load(open('leads.json')) if __import__('os').path.exists('leads.json') else {}
C=[('ca1','r5_01_',40.40,19.9,None),('cb1','CLIP3_',0.45,20.7,None),('cc1','CLIP1_',0.0,7.7,(0.5,0.66,0.5,0.12))]
for k,p,s,d,c in C:
  f=glob.glob(R+p+'*.mp4')[0]; st=s-LEADS.get(k,0.2)
  vf='scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30'
  if c: vf=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},'+vf
  if st<0: vf=f'tpad=start_duration={-st}:start_mode=clone,'+vf; st=0
  subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(st),'-i',f,'-t',str(d),'-an','-vf',vf,'-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],check=True)
  print(k)
