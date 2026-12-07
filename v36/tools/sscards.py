import json,re,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb18/raw/z_1BHynOF_vlNwz79jyj1fYvzeUYjcIowx4/cards/'
OUT='/home/claude/northbound-video-export/v36/assets/'
# key: ([(file, box), ...stacked], [phrases])
C={
'img_ss_maduro':([('ss_maduro',(95,1770,800,1945))],['identify it as the aircraft that','carried Nicolas Maduro from']),
'img_ss_budanov':([('ss_budanov',(415,1515,1232,1612))],['prisoner exchange involving more than 1,000 people']),
'img_ss_bnd':([('ss_bnd',(300,688,960,792))],['coordinates of targets inside Russia']),
'img_ss_jager':([('ss_jager',(50,3022,1010,3108))],['If we have these powers, then we will use them','And our adversaries will feel it']),
'img_ss_umbrella':([('ss_umbrella',(8,890,835,977))],['Nobody in Ukraine now trusts in something like just paper']),
'img_ss_boss':([('ss_boss',(60,1888,885,1992))],['Who is the boss here']),
'img_ss_snapback':([('ss_snapback',(418,1640,1222,1700))],['snapback mechanism that would allow it to immediately','reinstate sanctions']),
'img_ss_kallas':([('ss_kallas',(350,958,1142,1000)),('ss_kallas',(350,1188,1142,1226))],['has taken in all of Russias narratives','Clearly he has taken in all the Russian narratives']),
}
N=lambda s:re.sub(r'[^a-z0-9%а-яё]','',s.lower().replace('’',"'").replace("'",''))
HL={}
for k,v in C.items():
  parts,phr=v[0],v[1];lang=v[2] if len(v)>2 else 'eng'
  ims=[Image.open(SS+f+'.png').convert('RGB').crop(b) for f,b in parts]
  gap=24 if len(ims)>1 else 0
  W=max(i.width for i in ims);H=sum(i.height for i in ims)+gap*(len(ims)-1)
  im=Image.new('RGB',(W,H),'white');y=0
  for i,p in enumerate(ims):
    im.paste(p,(0,y));y+=p.height
    if i<len(ims)-1:
      from PIL import ImageDraw;ImageDraw.Draw(im).line([(30,y+gap//2),(W-30,y+gap//2)],fill=(205,205,205),width=2);y+=gap
  im=im.resize((im.width*2,im.height*2),Image.LANCZOS);im.save(OUT+k+'.jpg',quality=93)
  d=pytesseract.image_to_data(im.convert('L'),output_type=pytesseract.Output.DICT,lang=lang,config='--psm 6')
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
json.dump(HL,open('/home/claude/northbound-video-export/v36/tools/hl_ss.json','w'))
