import subprocess,json,re,glob
U='/mnt/user-data/uploads/'
A='/tmp/t12/a35.wav';B=glob.glob(U+'6328bf8f*.mp3')[0]  # owner's part 1 with 'thirty-seven' corrected to 'thirty-five' (11:18 -> 11:53, updated official time)
wa=json.load(open('/tmp/t12/a35.json'));wb=json.load(open('/tmp/t12/b.json'))
Q={'ca':(1.45,8.56,'I made the decision to intercept at eleven forty three under section thirty four of the Territorial Surveillance Act.'),
   'cb':(2.35,9.25,'But the expansion of its military infrastructure to these territories will certainly evoke a response on our part.'),
   'cc':(1.2,12.95,'This area the Arctic area is obvious for everybody the strategic importance is also increasing. Russia is establishing themselves the military has been doing that for a few years.'),
   'na':(3.15,10.4,'The agreement of course respects the sovereignty and the territorial integrity of the Kingdom of Denmark.')}
K=[(A,0,77.11),'ca',(A,77.11,383.24),'cb',(A,383.24,530.91),'cc',(A,530.91,871.74),'na',(A,871.74,981.35),.35,(B,0,62.6)]
def lufs(fn):
  o=subprocess.run(['ffmpeg','-nostdin','-i',fn,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
lv={A:lufs(A),B:lufs(B)};print(lv)
parts=[];out=0;asr=[];times=[]
for n,k in enumerate(K):
  seg='/tmp/v_%d.wav'%n
  if isinstance(k,tuple):
    f,a,b=k;d=b-a;W=wa if f==A else wb;g=lv[A]-lv[f]
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f,'-ss',str(a),'-to',str(b),'-af',f'volume={g:.2f}dB,afade=t=in:st={a}:d=0.02,afade=t=out:st={b-0.03}:d=0.03','-ar','44100','-ac','1',seg],check=True)
    asr+=[[w,round(s-a+out,2),round(e-a+out,2)] for w,s,e in W if a<=s<b]
    print('vo',round(out,2),a,b);out+=d
  elif isinstance(k,float):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t',str(k),seg],check=True);out+=k
  else:
    s,e,txt=Q[k];raw='/tmp/c_%d.wav'%n
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-to',str(e),'-i','spk_%s.wav'%k,raw],check=True)
    g=lv[A]-lufs(raw)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',raw,'-af','volume=%.2fdB,alimiter=limit=0.9,afade=t=in:d=0.12,afade=t=out:st=%.2f:d=0.2,adelay=300,apad=pad_dur=0.3'%(g,e-s-0.2),'-ar','44100','-ac','1',seg],check=True)
    ws=txt.split();D=.3+e-s
    asr+=[[' '+w,round(out+D*i/len(ws),2),round(out+D*(i+1)/len(ws),2)] for i,w in enumerate(ws)]
    times.append((k,round(out,2),round(out+.6+e-s,2)));out+=.6+e-s
  parts.append(seg)
open('/tmp/vlist.txt','w').write(''.join("file '%s'\n"%p for p in parts))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','/tmp/vlist.txt','-c:a','libmp3lame','-b:a','192k','voice.mp3'],check=True)
json.dump(times,open('clip_times.json','w'));json.dump(asr,open('asr.json','w'));print(times,out)
t=open('../terrafile/TF12_VO.txt').read().strip().replace('Thirty-seven minutes','Thirty-five minutes').replace('thirty-seven minutes','thirty-five minutes')
for after,k in [('he gave the order to fire.','ca'),('it would certainly provoke a response.','cb'),('suddenly matter so much?','cc'),('its sovereignty is untouched.','na')]:
  assert t.count(after)==1;t=t.replace(after,after+'\n\n'+Q[k][2]+'\n\n')
open('script40_vo.txt','w').write(re.sub(r' {2,}',' ',t)+'\n')
