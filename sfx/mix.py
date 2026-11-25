import os, numpy as np, subprocess, sys, json
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR=48000
def load(p):
    raw=subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).reshape(-1,2).copy()
LIB={}
def sfx(n):
    if n not in LIB:
        sr,x=wavfile.read(os.path.join(os.environ.get('NB_ROOT','/home/claude/vid'),'sfx','lib',n+'.wav'));LIB[n]=x.astype(np.float32)/32767
    return LIB[n]
def lp(x,f): return sosfilt(butter(2,f,btype='low',fs=SR,output='sos'),x,axis=0)
def music(dur,pulse_ranges,seed=3):
    rng=np.random.default_rng(seed);n=int(dur*SR);t=np.arange(n)/SR
    def saw(f,det=0):
        ph=(f*(1+det)*t)%1;return 2*ph-1
    pad=np.zeros(n)
    for f,a in [(55,1),(82.41,.7),(110,.5),(130.81,.35),(164.81,.2)]:
        pad+=a*(saw(f,0.003)+saw(f,-0.004))*.5
    # slow moving filter: process in chunks
    out=np.zeros(n);seg=SR//4
    for i in range(0,n,seg):
        fc=380+260*np.sin(2*np.pi*t[i]/23)+120*np.sin(2*np.pi*t[i]/7.3)
        sl=pad[max(0,i-2048):i+seg];y=sosfilt(butter(2,fc,fs=SR,output='sos'),sl);out[i:i+seg]=y[-len(out[i:i+seg]):]
    sub=np.sin(2*np.pi*41.2*t)*.35
    sh=lp(rng.standard_normal(n),5000);sh=sosfilt(butter(2,[2500,6000],btype='band',fs=SR,output='sos'),sh)*.05*(0.5+0.5*np.sin(2*np.pi*t/11))
    m=out*.55+sub+sh
    swell=0.75+0.25*np.sin(2*np.pi*t/31-1)
    m*=swell
    # heartbeat pulse in tense ranges
    sr,p=wavfile.read(os.path.join(os.environ.get('NB_ROOT','/home/claude/vid'),'sfx','lib','pulse.wav'));p=p[:,0].astype(np.float32)/32767
    for a,b in pulse_ranges:
        k=a
        while k<b:
            i=int(k*SR);seg=p[:max(0,min(len(p),n-i))];fade=min(1,(k-a)/2,(b-k)/2)
            m[i:i+len(seg)]+=seg*.9*fade;k+=60/68
    m=m/np.max(np.abs(m))*0.5
    return np.stack([m,np.roll(m,240)],1)
def mix(voice,dur,cues,pulses,out,vstart=0.0,vcut=None,music_db=-13,fade_out=2.5):
    n=int(dur*SR);mixb=np.zeros((n,2),np.float32)
    v=load(voice)
    if vcut:
        v=v[:int(vcut*SR)].copy();m=int(.12*SR);v[-m:]*=np.linspace(1,0,m)[:,None]
    vi=int(vstart*SR);v=v[:max(0,n-vi)];mixb[vi:vi+len(v)]+=v
    # voice envelope for ducking
    env=np.abs(mixb).mean(1);k=int(.25*SR);env=np.convolve(env,np.ones(k)/k,'same');env=env/(env.max()+1e-9)
    duck=1-0.55*np.clip(env*3,0,1)
    mus=music(dur,pulses)*10**(music_db/20)
    mus[:,0]*=duck;mus[:,1]*=duck
    fo=np.ones(n);m=int(fade_out*SR);fo[-m:]=np.linspace(1,0,m);fi=np.minimum(1,np.arange(n)/(1.5*SR))
    mus*=(fo*fi)[:,None]
    fx=np.zeros((n,2),np.float32)
    for c in cues:
        t,name,db=c[0],c[1],c[2]
        x=sfx(name)*10**(db/20);i=int(t*SR)
        if i>=n or i<0: continue
        L=min(len(x),n-i);fx[i:i+L]+=x[:L]
    total=mixb+mus+fx
    total=np.tanh(total*1.1)/np.tanh(1.1)*0.95
    pcm=(np.clip(total,-1,1)*32767).astype(np.int16)
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','aac','-b:a','224k',out],input=pcm.tobytes())
def typed(t0,dur,nchars,db=-20):
    return [(t0+i*dur/nchars,'type',db+np.random.default_rng(i).uniform(-3,2)) for i in range(nchars) if i%1==0]
