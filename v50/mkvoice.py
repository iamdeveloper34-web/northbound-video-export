import subprocess,json,re,glob
R='../foot/v50/raw/'
def f(p): return glob.glob(R+p+'*.mp4')[0]
K=[(7.22,23.82),(29.10,82.28),'r3_04_|5.2|11.0',(82.45,170.10),(174.80,216.02),'CLIP2_|14.4|23.9',(216.10,222.36),(224.78,272.74),(276.10,447.42),(454.42,638.75)]
def lufs(fn):
  o=subprocess.run(['ffmpeg','-nostdin','-i',fn,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
parts=[];out=0;times=[]
for n,k in enumerate(K):
  seg='/tmp/v_%d.wav'%n
  if isinstance(k,tuple):
    a,b=k;d=b-a
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','voice_raw.mp3','-ss',str(a),'-to',str(b),'-af',f'afade=t=in:st={a}:d=0.02,afade=t=out:st={b-0.03}:d=0.03','-ar','44100','-ac','1',seg],check=True)
    print('vo',round(out,2),a,b);out+=d
  else:
    c,s,e=k.split('|');s=float(s);e=float(e);raw='/tmp/c_%d.wav'%n
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-to',str(e),'-i',f(c),'-vn','-ar','44100','-ac','1',raw],check=True)
    g=-21.0-lufs(raw)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',raw,'-af','volume=%.2fdB,alimiter=limit=0.9,afade=t=in:d=0.15,afade=t=out:st=%.2f:d=0.4,adelay=300,apad=pad_dur=0.3'%(g,e-s-0.4),'-ar','44100','-ac','1',seg],check=True)
    times.append((c,round(out+.3,2),round(out+.3+e-s,2),s));out+=.6+e-s
  parts.append(seg)
open('/tmp/vlist.txt','w').write(''.join("file '%s'\n"%p for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/tmp/vlist.txt','-c:a','libmp3lame','-b:a','192k','voice.mp3'],check=True)
json.dump(times,open('clip_times.json','w'));print(times,out)
