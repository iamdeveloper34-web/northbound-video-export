# Original synthesized cinematic news bed (no samples, no third-party music) + VO-ducking ("down/up")
import numpy as np, subprocess, json, sys
SR=44100; import os;D=os.path.join(os.environ.get('NB_ROOT','/home/claude/vid'),os.environ.get('EP','v28'))+'/'
END=json.load(open(D+'tl.json'))['END']; N=int(SR*(END+1))
t=np.arange(N)/SR
rng=np.random.default_rng(7)
BPM=96; beat=60/BPM; bar=4*beat
def note(m): return 440*2**((m-69)/12)
# chord roots per 2 bars: Am, F, Dm, E (dark minor loop)
prog=[(45,[57,60,64]),(41,[57,60,65]),(38,[57,62,65]),(40,[56,59,64])]
L=np.zeros(N); R=np.zeros(N)
seg=2*bar
def env(n,a,r):
    e=np.ones(n);ai=max(1,min(int(a*SR),n//2));ri=max(1,min(int(r*SR),n//2))
    e[:ai]=np.linspace(0,1,ai);e[-ri:]*=np.linspace(1,0,ri);return e
k=0;pos=0.0
while pos<END+1:
    root,ch=prog[k%4];i0=int(pos*SR);n=min(int(seg*SR),N-i0)
    if n<=0:break
    tt=np.arange(n)/SR
    # sub drone
    f=note(root-12);sub=.32*np.sin(2*np.pi*f*tt)+.12*np.sin(2*np.pi*2*f*tt)
    sub*=env(n,.4,.6)
    # pad (detuned saws, low-passed by averaging)
    pad=np.zeros(n)
    for m in ch:
        for d in(-.08,.08):
            ph=(note(m)*(1+d/100)*tt)%1;pad+=(2*ph-1)
    pad=np.convolve(pad,np.ones(40)/40,'same')*.035*env(n,1.2,1.2)
    # pulse ostinato 8ths on root (tense)
    pul=np.zeros(n);step=beat/2
    for j in range(int(seg/step)):
        a=int(j*step*SR);ln=int(.16*SR)
        if a+ln>n:break
        tj=np.arange(ln)/SR;m=root+12+(7 if j%8==6 else 0)
        pul[a:a+ln]+=np.sin(2*np.pi*note(m)*tj)*np.exp(-tj*18)*.16
    # percussion: low hit on beat 1, soft tick on 3
    per=np.zeros(n)
    for b in range(8):
        a=int(b*beat*SR);ln=int(.5*SR)
        if a+ln>n:break
        tj=np.arange(ln)/SR
        if b%4==0: per[a:a+ln]+=np.sin(2*np.pi*(55*np.exp(-tj*6))*tj)*np.exp(-tj*7)*.5
        if b%4==2: nz=rng.standard_normal(ln)*np.exp(-tj*40)*.05;per[a:a+ln]+=nz
    mono=sub+pad+pul+per
    L[i0:i0+n]+=mono+pad*.3;R[i0:i0+n]+=mono-pad*.3
    pos+=seg;k+=1
# simple reverb: feedback delays
def verb(x):
    y=x.copy()
    for dl,g in((0.031,.35),(0.047,.3),(0.071,.25),(0.113,.2)):
        d=int(dl*SR);z=np.zeros_like(x);z[d:]=x[:-d]*g;y+=z
    return y
L=verb(L);R=verb(R)
# fade in/out
fi=int(2*SR);L[:fi]*=np.linspace(0,1,fi);R[:fi]*=np.linspace(0,1,fi)
fo=int(3*SR);L[N-fo:]*=np.linspace(1,0,fo);R[N-fo:]*=np.linspace(1,0,fo)
mx=max(abs(L).max(),abs(R).max());L/=mx;R/=mx
# ---- ducking from VO envelope ----
vo=np.fromfile(D+'voice.f32',dtype=np.float32)  # 16k mono
hop=160;fr=np.sqrt(np.convolve(vo**2,np.ones(hop*4)/(hop*4),'same')[::hop])  # 100 Hz
speech=(fr>0.02).astype(float)
# hold speech flag across short gaps (<0.45 s) so music only rises in real pauses
h=45;sp=speech.copy()
idx=np.where(speech>0)[0]
for a,b in zip(idx[:-1],idx[1:]):
    if 1<b-a<=h: sp[a:b]=1
g_low=10**(-16/20); g_high=10**(-9/20)
target=np.where(sp>0,g_low,g_high)
# smooth: fast down (0.15 s), slow up (0.6 s)
g=np.zeros_like(target);cur=g_high
for i,v in enumerate(target):
    c=0.067 if v<cur else 0.017
    cur+= (v-cur)*c; g[i]=cur
gt=np.interp(np.arange(N)/SR,np.arange(len(g))/100,g,right=g_high)
L*=gt;R*=gt
st=np.stack([L,R],1).astype(np.float32)
st.tofile(D+'bgm.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',D+'bgm.f32','-c:a','aac','-b:a','192k',D+'bgm.m4a'],check=True)
print('bgm ok',END)
