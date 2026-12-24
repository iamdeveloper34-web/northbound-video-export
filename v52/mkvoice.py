import subprocess,json,re
V='/home/claude/work/n34/v/'
K=[(0,456.15),(V+'CLIP1_OFFICIAL_KPRM_2026-11-03.mp4',0.0,3.35,'tusk'),(456.15,503.95),(V+'CLIP2_OFFICIAL_KREMLIN_2026-12-10.mp4',3.95,7.75,'putin'),(503.95,599.1),('kk_raw.mp3',0.0,3.95,'kk'),(599.1,670.5)]
def lufs(fn,a,d):
    o=subprocess.run(['ffmpeg','-nostdin','-ss',str(a),'-t',str(d),'-i',fn,'-vn','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
base=lufs('voice_raw.mp3',0,670);parts=[];out=0;seg=[];clips={}
for n,k in enumerate(K):
    w=f'/tmp/v_{n}.wav'
    if len(k)==2:
        a,b=k;subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','voice_raw.mp3','-ss',str(a),'-to',str(b),'-af',f'afade=t=in:st={a}:d=0.02,afade=t=out:st={b-.03}:d=0.03','-ar','48000','-ac','1',w],check=True);seg.append((a,b,round(out,3)));out+=b-a
    else:
        f,a,b,nm=k;g=base-lufs(f,a,b-a);d=b-a;p=.12 if nm=='kk' else .3
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',f,'-vn','-af',f'volume={g:.2f}dB,alimiter=limit=0.9:level=0,afade=t=in:d=0.08,afade=t=out:st={d-.25}:d=0.25,adelay={int(p*1000)}:all=1,apad=pad_dur={p}','-ar','48000','-ac','1',w],check=True)
        clips[nm]=(round(out+p,3),round(out+p+d,3),round(g,1));out+=d+2*p
    parts.append(w)
open('/tmp/vl.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/tmp/vl.txt','-c:a','pcm_s16le','/home/claude/work/n34/voice.wav'],check=True)
json.dump({'seg':seg,'clips':clips,'end':out},open('voice_map.json','w'));print(base,seg,clips,out)
