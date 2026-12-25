import subprocess,json,re,glob
U='/mnt/user-data/uploads/';D='/dev/shm/f/';R=D+'voice_raw.wav';RAW=lambda k:glob.glob(D+'raw/'+k+'*')[0] if glob.glob(D+'raw/'+k+'*') else D+'org_'+k+'.wav'
open(D+'vr.txt','w').write(''.join(f"file '{glob.glob(U+k)[0]}'\n" for k in('16ad586a*','f24e6dd3*')))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',glob.glob(U+'16ad586a*')[0],'-i',glob.glob(U+'f24e6dd3*')[0],'-filter_complex','[0]aresample=48000[a];[1]aresample=48000[b];[a][b]concat=n=2:v=0:a=1','-ac','1',R],check=True)
G=.25
K=[(0,27.40),('ph',[('01',440.0,1.95),('01',510.15,1.95)]),(32.45,71.4),('dm',[('08_',1016.6,5.8)]),(71.45,169.7),('in',[('01',295.85,2.55)]),(172.45,496.2),('cry',[('03',28.05,3.35)]),(496.2,702.45),(703.45,1023.8),('rise',[('01',542.4,1.7),('01',551.9,2.45)]),(1028.1,1048.32)]
def lufs(fn,a,d):
    o=subprocess.run(['ffmpeg','-nostdin','-ss',str(a),'-t',str(d),'-i',fn,'-vn','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
base=lufs(R,0,900);P=[];out=0;seg=[];clips={}
def run(*a):subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*a],check=True)
for n,k in enumerate(K):
    if not isinstance(k[0],str):
        a,b=k;w=f'{D}v_{n}.wav';run('-i',R,'-ss',str(a),'-to',str(b),'-af',f'afade=t=in:st={a}:d=0.02,afade=t=out:st={b-.03}:d=0.03','-ar','48000','-ac','1',w);seg.append((a,b,round(out,3)));out+=b-a;P.append(w)
    else:
        nm,ps=k;s0=out+G;run('-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t',str(G),f'{D}sil.wav');P.append(f'{D}sil.wav');out+=G
        for j,(f,a,d) in enumerate(ps):
            w=f'{D}v_{n}_{j}.wav';g=base-lufs(RAW(f),a,d);run('-ss',str(a),'-t',str(d),'-i',RAW(f),'-vn','-af',f'highpass=f=80,volume={g:.2f}dB,alimiter=limit=0.9:level=0,afade=t=in:d=0.05,afade=t=out:st={d-.12}:d=0.12','-ar','48000','-ac','1',w);P.append(w);out+=d
        clips[nm]=(round(s0,3),round(out,3),0);P.append(f'{D}sil.wav');out+=G
open(D+'vl.txt','w').write(''.join(f"file '{p}'\n" for p in P));run('-f','concat','-safe','0','-i',D+'vl.txt','-c:a','pcm_s16le',D+'voice.wav')
subprocess.run(f'rm -f {D}v_*.wav',shell=True);json.dump({'seg':seg,'clips':clips,'end':out},open('voice_map.json','w'));print(base,clips,out)
