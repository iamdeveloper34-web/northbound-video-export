import json,re,sys,pytesseract
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SS='/home/claude/northbound-video-export/foot/nb14/user/ss/ss/'
OUT='/home/claude/northbound-video-export/v32/assets/'
# key: (file, box, [phrases], dark)
C={
'img_ss_tomczyk':('ss_tomczyk',(110,3060,830,3330),['a dozen or a few dozen kilometres from the border'],0),
'img_ss_bloomberg':('ss_bloomberg',(375,2625,870,2810),['Bloomberg reported','Some allies supported the proposal','no decision has been made yet'],0),
'img_ss_sikorski':('ss_rubio',(80,3315,850,3535),['we should anticipate how to neutralise threats, not just to wait for them'],0),
'img_ss_zalewski':('ss_zalewski',(50,280,880,990),['deliberately sent drone','difficult to imagine the incident had been accidental','a deliberate act'],0),
'img_ss_valtonen':('ss_valtonen',(375,2775,870,2995),['I think it\'s interesting. I think that is something we should not exclude','We are open to new ideas'],0),
'img_ss_rubio1':('ss_rubio',(80,1250,850,1467),['If you fire a missile at a country, that country has a right to shoot'],0),
'img_ss_rubio2':('ss_rubio',(80,1250,850,1467),['don\'t know why that would be controversial'],0),
'img_ss_rubio3':('ss_rubio2',(45,6240,885,6385),['this is very, very dangerous'],0),
'img_ss_peskov':('ss_peskov',(55,165,880,405),['confrontational'],1),
'img_ss_stoltenberg':('ss_stoltenberg',(110,7295,800,7423),['becoming part of the conflict'],0),
}
N=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('’',"'").replace("'",''))
HL={}
for k,(f,box,phr,dark) in C.items():
  im=Image.open(SS+f+'.png').convert('RGB').crop(box)
  im=im.resize((im.width*2,im.height*2),Image.LANCZOS); im.save(OUT+k+'.jpg',quality=93)
  g=im.convert('L')
  if dark: g=g.point(lambda v:255-v)
  d=pytesseract.image_to_data(g,output_type=pytesseract.Output.DICT,config='--psm 6')
  if k=='img_ss_rubio3': d=pytesseract.image_to_data(g,output_type=pytesseract.Output.DICT)
  W=[(N(d['text'][i]),d['left'][i],d['top'][i],d['width'][i],d['height'][i],(d['block_num'][i],d['par_num'][i],d['line_num'][i])) for i in range(len(d['text'])) if N(d['text'][i])]
  boxes=[]
  for p in phr:
    toks=[N(x) for x in p.split() if N(x)]
    hit=None
    for i in range(len(W)-len(toks)+1):
      # allow the last/first token to be partial (punctuation attached)
      if all(W[i+j][0]==toks[j] or (j in(0,len(toks)-1) and toks[j] in W[i+j][0]) for j in range(len(toks))): hit=i;break
    if hit is None:
      if len(toks)==1:
        for i,w in enumerate(W):
          if toks[0] in w[0]: hit=i;break
      assert hit is not None,(k,p,[w[0] for w in W])
    seg=W[hit:hit+len(toks)];lines={}
    for w in seg: lines.setdefault(w[5],[]).append(w)
    for ln in lines.values():
      x0=min(w[1] for w in ln)-6;x1=max(w[1]+w[3] for w in ln)+6
      y0=min(w[2] for w in ln)-7;y1=max(w[2]+w[4] for w in ln)+7
      boxes.append([x0,y0,x1,y1]+([1] if dark else []))
  HL[k]=boxes; print(k,im.size,boxes)
json.dump(HL,open('/home/claude/northbound-video-export/v32/tools/hl_ss.json','w'))
