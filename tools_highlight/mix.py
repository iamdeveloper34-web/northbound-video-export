import subprocess,re
L='/home/claude/northbound-video-export/sfx/lib/'
A,B,C=0,9.0,14.8
ev=[('hit',A+.8,-24),('marker',A+.95,-27),('tag',A+1.5,-26)]+[x for a in(2.9,4.45,6.0) for x in(('tick',A+a,-26),('tag',A+a+.35,-27))]+[('whoosh_short',A+7.75,-30),
('hit',B+1.0,-24),('marker',B+1.1,-27),('tag',B+1.75,-26),('whoosh_short',B+4.3,-30),
('radar',C+1.5,-30),('marker',C+2.9,-27),('tag',C+3.5,-27),('whoosh_long',C+4.95,-27),('marker',C+6.2,-27),('tag',C+6.95,-26),('pulse',C+7.5,-30),('marker',C+9.45,-27),('tag',C+10.2,-26)]
inp=[];fl=[]
for i,(n,t,db) in enumerate(ev):
    o=subprocess.run(['ffmpeg','-i',L+n+'.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mx=float(re.search(r'max_volume: ([-\d.]+)',o)[1]);inp+=['-i',L+n+'.wav']
    fl.append(f'[{i+1}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:2.5,afade=t=out:st=1.8:d=0.7,volume={db+12-mx}dB,adelay={int(t*1000)}:all=1[a{i}]')
fc=';'.join(fl)+';'+''.join(f'[a{i}]' for i in range(len(ev)))+f'amix=inputs={len(ev)}:normalize=0,apad=whole_dur=28.3,alimiter=limit=0.8:level=0[a]'
r=subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i','l.txt']+inp+['-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t','28.3','NB_highlight_sample.mp4'],capture_output=True,text=True);print(r.returncode,r.stderr[:300])
