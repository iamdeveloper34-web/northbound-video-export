import subprocess,json,re,glob
V='/home/claude/work/t13/keep/';W='/home/claude/work/t13/';g1=lambda k:glob.glob(V+k+'*')[0]
K=[(0,128.18),(g1('CLIP1'),0.0,9.75,'pis'),(128.18,166.36),(g1('CLIP2'),12.85,20.65,'pes'),(166.36,378.02),(g1('CLIP3_'),26.2,31.1,'bre'),(378.02,575.56),(g1('CLIP4'),9.35,15.35,'bel'),(575.56,1019.9)]
def lufs(fn,a,d):
    o=subprocess.run(['ffmpeg','-nostdin','-ss',str(a),'-t',str(d),'-i',fn,'-vn','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
R=W+'voice_raw.mp3';base=lufs(R,0,900);parts=[];out=0;seg=[];clips={}
for n,k in enumerate(K):
    w=f'/dev/shm/v_{n}.wav'
    if len(k)==2:
        a,b=k;subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',R,'-ss',str(a),'-to',str(b),'-af',f'afade=t=in:st={a}:d=0.02,afade=t=out:st={b-.03}:d=0.03','-ar','48000','-ac','1',w],check=True);seg.append((a,b,round(out,3)));out+=b-a
    else:
        f,a,b,nm=k;g=base-lufs(f,a,b-a);d=b-a;p=.3
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',f,'-vn','-af',f'volume={g:.2f}dB,alimiter=limit=0.9:level=0,afade=t=in:d=0.08,afade=t=out:st={d-.25}:d=0.25,adelay={int(p*1000)}:all=1,apad=pad_dur={p}','-ar','48000','-ac','1',w],check=True)
        clips[nm]=(round(out+p,3),round(out+p+d,3),a);out+=d+2*p
    parts.append(w)
open('/dev/shm/vl.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/dev/shm/vl.txt','-c:a','pcm_s16le','/dev/shm/voice.wav'],check=True)
subprocess.run('rm -f /dev/shm/v_*.wav',shell=True);json.dump({'seg':seg,'clips':clips,'end':out},open('voice_map.json','w'));print(base,clips,out)
