import subprocess,glob
R='/home/claude/northbound-video-export/foot/tf11/raw/';O='/home/claude/northbound-video-export/foot/tf11/'
# code, raw prefix, raw audio start (=voice clip start), dur, crop
C=[('ca1','CLIP1_',-0.17,12.8,(0.88,0.88,0,0)),('cb1','CLIP3_',9.83,21.1,(0.76,0.76,0.2,0)),('cc1','CLIP4_',1.33,9.5,(0.94,0.8,0.03,0.02)),('cd1','CLIP5_',1.03,12.1,None)]
for k,p,s,d,c in C:
  f=glob.glob(R+p+'*.mp4')[0]
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  tp='tpad=start_duration=0.17:start_mode=clone,' if s<0 else ''
  if s<0: s=0
  vf=tp+pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30'+(',tpad=stop_duration=0.4:stop_mode=clone' if k=='cd1' else '')
  subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(s),'-i',f,'-t',str(d),'-an','-vf',vf,'-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],check=True)
  print(k)
