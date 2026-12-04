# Builds plain "source cards" (outlet + date + exact quoted text) with yellow-highlight boxes for photoCard().
from PIL import Image, ImageDraw, ImageFont
import json
F='/usr/share/fonts/opentype/inter/'
fB=lambda s: ImageFont.truetype(F+'Inter-Bold.otf',s); fR=lambda s: ImageFont.truetype(F+'Inter-Regular.otf',s); fS=lambda s: ImageFont.truetype(F+'Inter-SemiBold.otf',s)
CARDS={
'q_ukrenergo':('EUROMAIDAN PRESS','4 DEC 2026','Power cuts extended to most regions',
  'For 4 December, Ukrenergo extended outages to most oblasts, with one to 3.5 queues of consumers cut at a time and power caps for industry. Damaged equipment forced emergency outages in Dnipro city and in Dnipropetrovsk and Kharkiv oblasts.',
  ['extended outages to most oblasts,','emergency outages in Dnipro city']),
'q_zelconf':('UKRINFORM','4 DEC 2026','Zelensky confirms strikes on military factories in Russia',
  '"Our active measures involving long-range sanctions against the Russian military-industrial complex took place last night." Targets in the Nizhny Novgorod and Krasnodar regions included one of Russia\'s largest explosives manufacturers, a plant producing aerial bombs and artillery shells, a military intelligence centre and a seaport supporting logistics in occupied Crimea.',
  ['one of Russia\'s largest explosives manufacturers,','a plant producing aerial bombs and artillery shells,']),
}
W=1200;PAD=60;HL={}
for k,(out,date,head,body,hls) in CARDS.items():
  img=Image.new('RGB',(W,2000),'white');d=ImageDraw.Draw(img)
  d.rectangle([0,0,W,8],fill=(30,30,30))
  d.text((PAD,40),f'SOURCE: {out}  ·  {date}',font=fS(24),fill=(110,110,110))
  # headline wrap
  y=90;f=fB(44);words=head.split();line=''
  for w in words:
    t=(line+' '+w).strip()
    if d.textlength(t,font=f)>W-2*PAD: d.text((PAD,y),line,font=f,fill=(15,15,15));y+=56;line=w
    else: line=t
  d.text((PAD,y),line,font=f,fill=(15,15,15));y+=80
  d.line([PAD,y-22,W-PAD,y-22],fill=(220,220,220),width=2)
  # body with highlight tracking (char spans)
  f=fR(36);LH=54;spans=[]
  for h in hls:
    i=body.find(h);assert i>=0,(k,h);spans.append((i,i+len(h)))
  boxes=[];x=PAD;pos=0;toks=body.split(' ')
  cur=[]  # (x0,x1) for current line highlighted run
  def inhl(a,b): return any(a<e and b>s+0 and (min(b,e)-max(a,s))>=min(3,b-a) for s,e in spans)
  for tk in toks:
    wlen=d.textlength(tk,font=f);sp=d.textlength(' ',font=f)
    if x+wlen>W-PAD: x=PAD;y+=LH
    d.text((x,y),tk,font=f,fill=(25,25,25))
    if inhl(pos,pos+len(tk)): boxes.append([x-4,y-4,x+wlen+(sp if inhl(pos,pos+len(tk)+1) else 0)+4,y+44])
    x+=wlen+sp;pos+=len(tk)+1
  y+=LH+30
  d.text((PAD,y),(f'Summary of {out.title()} report · {date.title()}' if k=='q_ukrenergo' else f'Quoted text and summary from {out.title()} report · {date.title()}'),font=fR(20),fill=(150,150,150));y+=50
  img=img.crop((0,0,W,y));img.save(f'/home/claude/northbound-video-export/v33/assets/img_{k}.jpg',quality=92)
  # merge boxes on same line
  m=[]
  for b in boxes:
    if m and abs(m[-1][1]-b[1])<2 and b[0]-m[-1][2]<30: m[-1][2]=b[2]
    else: m.append(list(b))
  HL['img_'+k]=[[int(v) for v in b] for b in m]
json.dump(HL,open('/home/claude/northbound-video-export/v33/tools/hl_q.json','w'))
print(len(HL))
