import numpy as np,json,subprocess,os,re
from scipy.io import wavfile
import nb34 as N
SR=48000;W='/home/claude/work/n34/';LIB='../sfx/lib/'
END=N.END;n=int(END*SR)
def load(p,ch=2):return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,ch).copy()
# music bed: our own synthesised track
D=W+'bg/';os.makedirs(D,exist_ok=True);json.dump({'END':END},open(D+'tl.json','w'))
subprocess.run(['ffmpeg','-v','error','-y','-i',W+'voice.wav','-af',f'apad=whole_dur={END+1}','-f','f32le','-ac','1','-ar','16000',D+'voice.f32'],check=True)
subprocess.run(['python3','../v51/bgm.py'],env=dict(os.environ,NB_ROOT=W,EP='bg'),check=True)
mus=load(D+'bgm.m4a')[:n];mus=np.pad(mus,((0,n-len(mus)),(0,0)))
ev=[];o=N.o
for i,s in enumerate(N.SH):
    t,k,nm=s[0],s[2],s[3] if len(s)>3 else ''
    if k=='M':ev.append(('whoosh_long',t-.1,-32))
    if k=='I':ev.append(('whoosh_short',t,-31))
    if k=='H':ev+=[('hit',t+.5,-25),('marker',t+.62,-28),('tag',t+1.15,-27)]+([('tick',t+(2.6 if nm=='hedge' else 3.0),-27),('tag',t+(2.85 if nm=='hedge' else 3.25),-28)] if nm!='tank' else [])
    if k=='S':
        ev.append(('radar',t+.1,-31))
        if nm=='molin':ev+=[('marker',t+2,-28),('tag',t+2.6,-29),('marker',t+3.6,-28),('tag',t+4.2,-29),('marker',t+5.2,-28),('tag',t+7.5,-28),('hit',t+11.2,-26)]
    if nm=='mines':ev+=[('tick',t+1+j*.045,-34) for j in range(0,44,2)]
    if nm=='last':ev+=[('tick',t+2.9+j*.045,-34) for j in range(0,40,2)]
    if nm=='order':ev+=[('tick',t+.5+j*.07,-32) for j in range(18)]+[('tag',t+1.6,-28),('hit',t+7.1,-26)]
    if nm in('kal','210','470','bar','block','troops','art5','balt','il76','night','rutka'):ev.append(('tag',t+{'kal':2.9,'210':.3,'470':.3,'bar':1.0,'block':1,'troops':.6,'art5':.5,'balt':1.8,'il76':.7,'night':1.4,'rutka':2.8}[nm],-28))
    if nm=='end':ev+=[('hit',t+3.0,-24),('tag',t+4.4,-28)]
secs={round(o(x),2) for x in(56.0,110.0,205.5,288.4,401.5,441.8,498.7,568.0,609.7)}
for a,b,f in N.OV:
    if f is N.nowwait:ev+=[('tag',a+.1,-25),('tag',a+.55,-25)]
    elif f is N.subs:ev+=[('tag',a,-26),('tick',a+1.5,-20)]
    elif round(a,2) in secs:ev.append(('hit',a,-27))
    else:ev.append(('tag',a+.15,-31))
fx=np.zeros((n,2),np.float32);C={}
for nm,t,db in sorted(ev,key=lambda e:e[1]):
    if nm not in C:x=load(LIB+nm+'.wav');C[nm]=x/np.abs(x).max()
    x=C[nm]*10**((db+12)/20);i=max(int(t*SR),0);L=min(len(x),n-i)
    if L>0:fx[i:i+L]+=x[:L]
vo=np.zeros((n,2),np.float32);v=load(W+'voice.wav',1);vo[:len(v)]=v
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
sp=np.abs(vo[:,0])>.02;print('voice',rms(vo[:len(v)]),'music',rms(mus),'music under voice',rms(mus[sp]))
g=10**((rms(vo[:len(v)])-23-rms(mus[sp]))/20);print('music gain',20*np.log10(g));mus=mus*g
for a,b,_ in N.VM['clips'].values():   # quieter bed under the original speakers
    i,j=int((a-.3)*SR),int((b+.3)*SR);w=np.ones(n);w[i:j]=.45;w=np.convolve(w[max(i-9000,0):j+9000],np.hanning(4800)/np.hanning(4800).sum(),'same') if 0 else w[max(i-9000,0):j+9000];mus[max(i-9000,0):j+9000]*=w[:,None]
tot=vo+mus+fx*.55;wavfile.write(W+'mix.wav',SR,(np.clip(tot,-1,1)*32767).astype(np.int16))
o1=subprocess.run(['ffmpeg','-nostdin','-i',W+'mix.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o1)[-1])
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',W+'mix.wav','-af',f'volume={-14.5-I:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=0','-c:a','aac','-b:a','192k',W+'audio.m4a'],check=True)
o2=subprocess.run(['ffmpeg','-nostdin','-i',W+'audio.m4a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;print(len(ev),'events',I,re.findall(r'(I:\s+-?[\d.]+ LUFS|Peak:\s+-?[\d.]+ dBFS|LRA:\s+[\d.]+ LU)',o2)[-3:]);os.remove(W+'mix.wav');os.system('rm -rf '+D)
