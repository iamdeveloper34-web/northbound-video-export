import json,re,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb19/raw/p4/cards/'
OUT='/home/claude/northbound-video-export/v37/assets/'
# key: ([(file, box), ...stacked], [phrases])
C={
'img_ss_nk50k':([('ss_nk50k',(30,1380,845,1472))],['Now the Russians are planning to bring in another 50,000 North Korean troops','Against whom? Ukraine? No. So who is escalating?']),
'img_ss_hur':([('ss_hur',(425,2370,1195,2444))],['holding off on a request to expand its existing troop contingent of 8,500','soldiers in Russia to 50,000']),
'img_ss_redlines':([('ss_redlines',(280,1008,870,1042))],['There are no red lines anymore']),
'img_ss_f16':([('ss_f16',(278,930,958,1155))],['among the targets destroyed were 666 cruise missiles','approximately 2,500 enemy drones']),
'img_ss_breuer':([('ss_breuer',(100,2160,1178,2248))],['Das Gefechtsfeld ist glasern. Nichts, aber auch gar nichts bleibt unentdeckt']),
'img_ss_storm':([('ss_storm',(168,925,730,1048))],['a significant package of Storm Shadow missiles']),
'img_ss_ukdata':([('ss_ukdata',(405,1012,910,1042))],['the UK has committed over 35.5 billion for Ukraine']),
'img_ss_10bn':([('ss_10bn',(425,1562,1200,1620))],['set to provide over 10 billion pounds','British Finance Minister John Healey announced']),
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
json.dump(HL,open('/home/claude/northbound-video-export/v37/tools/hl_ss.json','w'))
