import subprocess,json,re,glob
R='../foot/tf10/raw/'
def f(p): return glob.glob(R+p+'*.mp4')[0]
ops=[('cut',18.62,33.98,'CLIP2_',0.0,15.55),('cut',45.92,53.96,'CLIP1_',0.0,11.95),('cut',338.12,342.4,'CLIP3_01',2.40,14.40),('cut',623.5,632.36,'CLIP5_',0.0,13.9),('cut',744.94,748.48,'CLIP4_',2.30,14.55)]
def lufs(fn):
  o=subprocess.run(['ffmpeg','-nostdin','-i',fn,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
parts=[];pos=0;n=0;times=[]
out=0.0
for k,(typ,a,b,c,s,e) in enumerate(ops):
  seg='/tmp/v_%d.wav'%n;n+=1
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','voice_joined.mp3','-ss',str(pos),'-to',str(a),'-ar','44100','-ac','1',seg],check=True);parts.append(seg);out+=a-pos
  raw='/tmp/c_%d.wav'%k
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-to',str(e),'-i',f(c),'-vn','-ar','44100','-ac','1',raw],check=True)
  g=-20.6-lufs(raw)
  cl='/tmp/cl_%d.wav'%k
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',raw,'-af','volume=%.2fdB,alimiter=limit=0.95,afade=t=in:d=0.04,afade=t=out:st=%.2f:d=0.08,adelay=300,apad=pad_dur=0.3'%(g,e-s-0.08),'-ar','44100','-ac','1',cl],check=True)
  times.append((c,round(out+0.3,2),round(out+0.3+e-s,2),s));out+=0.6+e-s
  parts.append(cl);pos=b
seg='/tmp/v_end.wav';subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','voice_joined.mp3','-ss',str(pos),'-ar','44100','-ac','1',seg],check=True);parts.append(seg)
open('/tmp/vlist.txt','w').write(''.join("file '%s'\n"%p for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/tmp/vlist.txt','-c:a','libmp3lame','-b:a','192k','voice.mp3'],check=True)
json.dump(times,open('clip_times.json','w'));print(times)
