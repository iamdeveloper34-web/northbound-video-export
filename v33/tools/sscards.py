import json,re,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb15/raw/x/'
OUT='/home/claude/northbound-video-export/v33/assets/'
# key: ([(file, box), ...stacked], [phrases])
C={
'img_ss_mod332':([('ss_mod332',(80,840,890,1026))],['Nizhny Novgorod region was one of several Russian regions','332 Ukrainian drones had been neutralized overnight']),
'img_ss_shmyhal40':([('ss_shmyhal40',(40,2470,900,2712)),('ss_shmyhal40',(520,2775,900,3040))],['More Than 40 Times in First Three Days of Winter','more than 40 targeted strikes on energy facilities']),
'img_ss_shmyhal_crews':([('ss_shmyhal40',(40,3318,900,3392))],['restoration work is being complicated by repeated Russian strikes, which repair crews are coming under.']),
'img_ss_15m':([('ss_shmyhal40',(40,3418,900,3480))],['in November alone, energy workers restored electricity supplies for almost 15 million consumers.']),
'img_ss_zelensky_f16':([('ss_zelensky_f16',(40,5905,900,6050))],['F-16 aircraft are one of the key means of countering jet-powered Shaheds, and this capability of ours must operate at 100%']),
'img_ss_geran':([('ss_geran',(375,1645,900,1760))],['intercepted nearly 60% of Russian Geran 4 jet-powered attack drones']),
'img_ss_gs170':([('ss_gs170',(520,2870,900,3165))],['58 air strikes and dropped 170 guided aerial bombs.','5088 kamikaze drones']),
'img_ss_cherkasy':([('ss_cherkasy',(205,829,720,985))],['In Cherkasy, a missile damaged a bridge that forms part of a dam','only permanent crossing over the Dnipro']),
'img_ss_kyivbridges':([('ss_kyivbridges',(130,2830,800,2880))],['damaging five of the city\'s six crossings.']),
'img_ss_sverdlov':([('ss_sverdlov',(205,5478,710,5600))],['one of the key producers of explosives','including RDX and HMX,']),
'img_ss_arsenal':([('ss_arsenal',(100,748,820,895))],['assembles aerial bombs and warheads,','FAB-1500 and FAB-3000 heavy aerial bombs,']),
'img_ss_2024':([('ss_2024',(40,282,900,420)),('ss_2024',(40,2148,900,2250))],['chemical components for artillery ammunition and aerial bombs,']),
'img_ss_temryuk':([('ss_temryuk',(200,995,700,1168))],['the port of Temryuk was attacked and that a ship anchored there was damaged.','said the drone']),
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
json.dump(HL,open('/home/claude/northbound-video-export/v33/tools/hl_ss.json','w'))
