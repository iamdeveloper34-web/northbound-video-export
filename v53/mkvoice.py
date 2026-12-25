import subprocess,json,re,os
W='/home/claude/work/n35/';V='/home/claude/northbound-video-export/foot/v53/src/'
K=[(0,11.45),(V+'drv.mp4',23.22,27.02,'drv1'),(11.45,148.45),(V+'putin.mp4',0.40,4.62,'putin'),(148.45,185.9),(190.75,469.62),(V+'dan.mp4',1.62,9.48,'dan'),(469.62,582.72),(V+'drv.mp4',4.10,7.56,'drv2'),(582.72,659.2)]
def lufs(fn,a,d):
    o=subprocess.run(['ffmpeg','-nostdin','-ss',str(a),'-t',str(d),'-i',fn,'-vn','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
base=lufs(W+'voice_raw.mp3',0,659);parts=[];out=0;seg=[];clips={}
os.makedirs('/tmp/v35',exist_ok=True)
for n,k in enumerate(K):
    w=f'/tmp/v35/v_{n}.wav'
    if len(k)==2:
        a,b=k;subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',W+'voice_raw.mp3','-ss',str(a),'-to',str(b),'-af',f'afade=t=in:st={a}:d=0.02,afade=t=out:st={b-.03}:d=0.03','-ar','48000','-ac','1',w],check=True);seg.append((a,b,round(out,3)));out+=b-a
    else:
        f,a,b,nm=k;g=base-lufs(f,a,b-a)-.5;d=b-a;p=.18
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',f,'-vn','-af',f'volume={g:.2f}dB,alimiter=limit=0.9:level=0,afade=t=in:d=0.06,afade=t=out:st={d-.2}:d=0.2,adelay={int(p*1000)}:all=1,apad=pad_dur={p}','-ar','48000','-ac','1',w],check=True)
        clips[nm]=(round(out+p,3),round(out+p+d,3),round(g,1),a);out+=d+2*p
    parts.append(w)
open('/tmp/v35/l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/tmp/v35/l.txt','-c:a','pcm_s16le',W+'voice.wav'],check=True)
json.dump({'seg':seg,'clips':clips,'end':out},open('voice_map.json','w'));print(base,seg,clips,out)
