import nb34 as N,cv2,numpy as np,subprocess,json
W=N.W;H=N.H;o=N.o
seg=[(0,13.6),(o(55.9),o(57.3)),(o(66.4),o(74.6)),(o(114.4),o(120.2)),(o(294.0),o(301.0)),(o(357.5),o(362.3)),(N.VM['clips']['tusk'][0]-1.6,N.VM['clips']['tusk'][1]+.3),(o(662.6),N.END)]
seg=[(round(a*30),round(b*30)) for a,b in seg];print(sum(b-a for a,b in seg)/30)
f=''.join(f"[1:a]atrim={a/30}:{b/30},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={(b-a)/30-.12}:d=0.12[a{i}];" for i,(a,b) in enumerate(seg))+''.join(f'[a{i}]' for i in range(len(seg)))+f'concat=n={len(seg)}:v=0:a=1[a]'
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-i','/home/claude/work/n34/audio.m4a','-filter_complex',f,'-map','0:v','-map','[a]','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','/home/claude/work/n34/NB34_text_sample.mp4'],stdin=subprocess.PIPE)
for a,b in seg:
    for i in range(a,b):p.stdin.write(cv2.cvtColor(np.ascontiguousarray(N.frame(i/30)),cv2.COLOR_BGR2RGB).tobytes())
p.stdin.close();p.wait()
