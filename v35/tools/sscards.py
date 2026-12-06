import json,re,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb17/raw/a/cards/'
OUT='/home/claude/northbound-video-export/v35/assets/'
# key: ([(file, box), ...stacked], [phrases])
C={
'img_ss_mi6':([('ss_mi6',(40,2995,980,3075))],['more than 1.6 million, including more than','600,000 killed, with about 50,000 killed or wounded']),
'img_ss_ratcliffe':([('ss_ratcliffe',(30,1722,990,1800)),('ss_ratcliffe',(30,1993,990,2045))],['this is the winter that the Ukrainians','Putin was getting rosier assessments']),
'img_ss_isw':([('ss_isw',(80,1393,960,1445))],['for publishing artificial intelligence (AI)-altered footage']),
'img_ss_sobyanin':([('ss_sobyanin',(140,165,990,335))],['сбили 91 украинский беспилотник'],'rus'),
'img_ss_redkino':([('ss_redkino',(245,1962,790,2045))],['specialized fuel known as Decilin-M,','Kh-55 and Kh-101 cruise missiles.']),
'img_ss_split':([('ss_split',(130,440,970,565))],['Germany and Italy blocked consensus']),
'img_ss_base':([('ss_base',(40,2138,990,2190))],['could cost at least $8.6 billion']),
'img_ss_lithuania':([('ss_lithuania',(410,1778,970,1860))],['Lithuania has suspended the deployment of additional troops']),
'img_ss_tree':([('ss_tree',(410,1782,970,1925))],['people gathered around the local Christmas tree,','At least five people have been injured, including two children.']),
'img_ss_iaea':([('ss_iaea',(40,672,990,810))],['ninth localized ceasefire','330-kV Ferosplavna-l line,']),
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
json.dump(HL,open('/home/claude/northbound-video-export/v35/tools/hl_ss.json','w'))
