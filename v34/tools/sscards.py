import json,re,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb16/raw/x/'
OUT='/home/claude/northbound-video-export/v34/assets/'
# key: ([(file, box), ...stacked], [phrases])
C={
'img_ss_yle':([('ss_yle6000',(60,2450,935,2525)),('ss_yle6000',(60,2815,935,2880))],['116 soccer pitches','as many as 6,000 military personnel.']),
'img_ss_goodhind':([('ss_goodhind',(0,2340,935,2382))],['What is notable is the speed and scale of the construction, which gives an indication of its priority,']),
'img_ss_kast':([('ss_goodhind',(0,2025,935,2118))],['tens of thousands more troops','they were not there yet as they were fighting in Ukraine.']),
'img_ss_kast2':([('ss_goodhind',(0,2130,935,2165))],['We will see more military infrastructure being built, expanded and renovated in the future, too,']),
'img_ss_meduza':([('ss_meduza',(215,3075,720,3205))],['Ukraines Sumy and Kharkiv regions.','no concrete signs that Russia is preparing']),
'img_ss_estonia':([('ss_meduza',(215,2245,720,2302))],['Estonia without the kind of visible buildup seen in 2021']),
'img_ss_apostol':([('ss_apostol',(30,1640,505,1700))],['Russians but also pushed them back,']),
'img_ss_whale':([('ss_apostol',(30,1240,600,1320))],['700,000 drone deployments and 5,000 ground robot missions','37 settlements liberated across 3 regions']),
'img_ss_sub':([('ss_apostol',(30,3360,935,3430))],['submerged bridge,']),
'img_ss_deepstate':([('ss_deepstate',(230,1525,680,1615))],['DeepState project reported that control over these territories had been restored.']),
'img_ss_isw':([('ss_isw',(0,958,935,1095))],['Ukraine\'s Operation Whale disrupted Russian efforts to degrade Ukrainian logistics','elements of mechanized maneuvers']),
'img_ss_rubio':([('ss_rubio',(30,3738,935,3808))],['Putin was not serious']),
}
N=lambda s:re.sub(r'[^a-z0-9%]','',s.lower().replace('’',"'").replace("'",''))
HL={}
for k,(parts,phr) in C.items():
  ims=[Image.open(SS+f+'.png').convert('RGB').crop(b) for f,b in parts]
  gap=24 if len(ims)>1 else 0
  W=max(i.width for i in ims);H=sum(i.height for i in ims)+gap*(len(ims)-1)
  im=Image.new('RGB',(W,H),'white');y=0
  for i,p in enumerate(ims):
    im.paste(p,(0,y));y+=p.height
    if i<len(ims)-1:
      from PIL import ImageDraw;ImageDraw.Draw(im).line([(30,y+gap//2),(W-30,y+gap//2)],fill=(205,205,205),width=2);y+=gap
  im=im.resize((im.width*2,im.height*2),Image.LANCZOS);im.save(OUT+k+'.jpg',quality=93)
  d=pytesseract.image_to_data(im.convert('L'),output_type=pytesseract.Output.DICT,config='--psm 6')
  Wd=[(N(d['text'][i]),d['left'][i],d['top'][i],d['width'][i],d['height'][i],(d['block_num'][i],d['par_num'][i],d['line_num'][i])) for i in range(len(d['text'])) if N(d['text'][i])]
  boxes=[]
  for p in phr:
    toks=[N(x) for x in p.split() if N(x)];hit=None
    for i in range(len(Wd)-len(toks)+1):
      ok=sum(1 for j in range(len(toks)) if Wd[i+j][0]==toks[j] or toks[j] in Wd[i+j][0] or Wd[i+j][0] in toks[j])
      if ok>=len(toks)-max(1,len(toks)//6): hit=i;break
    assert hit is not None,(k,p,[w[0] for w in Wd])
    seg=Wd[hit:hit+len(toks)];lines={}
    for w in seg: lines.setdefault((w[5][0],w[5][1],w[5][2],w[2]//30),[]).append(w)
    for ln in lines.values():
      boxes.append([min(w[1] for w in ln)-6,min(w[2] for w in ln)-7,max(w[1]+w[3] for w in ln)+6,max(w[2]+w[4] for w in ln)+7])
  HL[k]=boxes;print(k,im.size,len(boxes))
json.dump(HL,open('/home/claude/northbound-video-export/v34/tools/hl_ss.json','w'))
