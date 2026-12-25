"""26 Dec: Fyodor was exchanged on 5 Feb 2026 (project I Want to Find, movement Nash Vyhod), so two out-of-date phrases are cut from the voice"""
import json,numpy as np,os
from scipy.io import wavfile
P='/dev/shm/f/voice.wav';sr,v=wavfile.read(P);M=json.load(open('voice_map.json'));assert abs(len(v)/sr-1057.42)<.1
CUT=[(795.72,797.92),(1002.52,1006.12)]
seg=M['seg'];o=lambda r:[s+(r-a) for a,b,s in seg if a<=r<=b][0]
keep=[];p=0
for a,b in CUT:keep.append((p,o(a)));p=o(b)
keep.append((p,len(v)/sr));out=[];f=int(.02*sr)
for a,b in keep:
    x=v[int(a*sr):int(b*sr)].astype(np.float32);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);out.append(x.astype(np.int16))
sh=lambda T:sum(o(b)-o(a) for a,b in CUT if T>=o(b)-1e-6)
new=[]
for a,b,s in seg:
    x=a
    for c,d in CUT:
        if a<=c and d<=b:new.append([x,c,round(s+x-a-sh(s+x-a),3)]);x=d
    new.append([x,b,round(s+x-a-sh(s+x-a),3)])
C={k:[round(q-sh(q),3) for q in (c[0],c[1])]+[0] for k,c in M['clips'].items()}
O=np.concatenate(out);os.replace(P,'/dev/shm/f/voice_v1.wav');wavfile.write(P,sr,O);json.dump({'seg':new,'clips':C,'end':len(O)/sr},open('voice_map.tmp','w'));print(new,C,len(O)/sr)
