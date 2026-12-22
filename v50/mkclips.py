import subprocess,glob,json
R='../foot/v50/raw/';O='../foot/v50/'
L=json.load(open('leads.json'))
for k,p,s,d,m in [('ca1','CLIP2_',14.4,10.3,'fit'),('cb1','r3_04_',5.2,6.9,'fill')]:
  st=s-L.get(k,.17)
  if m=='fit': fc=['-filter_complex','[0:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  else: fc=['-vf','scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(st),'-i',glob.glob(R+p+'*')[0],'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],check=True)
