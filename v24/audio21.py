import sys,json;sys.path.insert(0,__import__('os').path.join(__import__('os').environ.get('NB_ROOT','/home/claude/vid'),'sfx'))
from mix import mix,typed
import os;D=os.path.join(os.environ.get('NB_ROOT','/home/claude/vid'),os.environ.get('EP','v24'))+'/'
TL=json.load(open(D+'tl.json'));A=json.load(open(D+'anch.json'))['A']
C=[(t,n,g) for t,n,g in TL['SX']]
C+=typed(0.1,1.0,22)
cuts=sorted(set(round(a,2) for a,b,k,*_ in TL['SH'] if a>0.1))
have=set(round(t,1) for t,_,_ in C)
# NB05 (owner-approved 24 Nov): no automatic whoosh on every cut; fewer, quieter SFX
P=lambda a,b:(A[a],A[b])
pulses=[]
mix(D+'voice.mp3',TL['END'],C,pulses,D+'audio_sfx.m4a',fade_out=2.0)
print('ok',len(C),len(cuts))
