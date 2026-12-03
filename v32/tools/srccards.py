# Builds plain "source cards" (outlet + date + exact quoted text) with yellow-highlight boxes for photoCard().
from PIL import Image, ImageDraw, ImageFont
import json
F='/usr/share/fonts/opentype/inter/'
fB=lambda s: ImageFont.truetype(F+'Inter-Bold.otf',s); fR=lambda s: ImageFont.truetype(F+'Inter-Regular.otf',s); fS=lambda s: ImageFont.truetype(F+'Inter-SemiBold.otf',s)
CARDS={
'q_rubio1':('EURONEWS','2 DEC 2026','Rubio on Poland shooting down Russian missiles over Ukraine',
  'Speaking at the NATO foreign ministers\' meeting in Brussels, U.S. Secretary of State Marco Rubio said: "If you fire a missile at a country, that country has a right to shoot that missile down." He said Warsaw would likely need to coordinate with Kyiv.',
  ['"If you fire a missile at a country, that country has a right to shoot that missile down."']),
'q_rubio2':('YAHOO NEWS','3 DEC 2026','Rubio signals openness to Poland\'s proposal',
  '"If they want to shoot it down over Ukrainian airspace, I\'d imagine they\'d have to coordinate that with Ukraine. But I don\'t know why that would be controversial," Rubio said.',
  ['But I don\'t know why that would be controversial,"']),
'q_rubio3':('EURONEWS','2 DEC 2026','Rubio warns the threat is spreading',
  'Rubio said the threat "has grown over the last few weeks and months in a way that is alarming and that needs to be addressed." On sabotage and assassination plots in Europe: "this is very, very dangerous."',
  ['"has grown over the last few weeks and months in a way that is alarming','"this is very, very dangerous."']),
'q_rutte':('NV.UA','1 DEC 2026','NATO members lack consensus on Poland\'s plan',
  'NATO Secretary General Mark Rutte told reporters: "The thing is, there is no consensus on this." He said NATO has "all the tools" needed to defend alliance territory.',
  ['"The thing is, there is no consensus on this."']),
'q_rutte2':('EURONEWS','2 DEC 2026','Rutte: Russia "has to play ball"',
  'Rutte said: "Russia has to end this war. It has to play ball." On Russian actions against NATO territory: "that also has to end."',
  ['"Russia has to end this war. It has to play ball."']),
'q_wadephul':('CLASH REPORT / DPA','2 DEC 2026','Germany on Poland\'s call to shoot down missiles over Ukraine',
  'German Foreign Minister Johann Wadephul: "We have always said we defend every inch of allied territory ... exactly that\'s what we should do – not more and not less." He added that "firmness, clarity, and also proportionality are the right answer."',
  ['not more and not less."','"firmness, clarity, and also proportionality are the right answer."']),
'q_sikorski':('EURONEWS','2 DEC 2026','Sikorski in Brussels',
  'Polish Foreign Minister Radoslaw Sikorski said "we need to have a persuasive answer" to Russia\'s sabotage, drones and cruise missiles, and that "we should anticipate how to neutralise threats, not just to wait for them."',
  ['"we should anticipate how to neutralise threats, not just to wait for them."']),
'q_tomczyk':('NOTES FROM POLAND','25 NOV 2026','Poland plans no-fly zone on eastern border',
  'Deputy Defence Minister Cezary Tomczyk announced that his ministry will ask the government to create a no-fly zone along the eastern border, extending "a dozen or a few dozen kilometres from the border." He hopes it can take effect by late December or early January.',
  ['create a no-fly zone along the eastern border','by late December or early January.']),
'q_stoltenberg':('NOTES FROM POLAND','25 NOV 2026','Poland first proposed this in 2024',
  'Poland first proposed shooting down missiles over Ukraine in 2024. NATO rejected it, and then-Secretary General Jens Stoltenberg warned it could risk NATO "becoming part of the conflict."',
  ['warned it could risk NATO "becoming part of the conflict."']),
'q_peskov':('NEWSQUAWK','3 DEC 2026','Kremlin reaction',
  'Russia\'s Peskov says the potential decision of Poland to shoot down drones over Ukraine is a "confrontational" move.',
  ['is a "confrontational" move.']),
'q_zalewski':('EUROPEAN PRAVDA','24 NOV 2026','Polish Defence Ministry: drone sent deliberately',
  'Deputy Defence Minister Pawel Zalewski said an accidental incident is hard to believe, so Polish authorities assume it was intentional. Poland treats anything entering its airspace as a potential threat.',
  ['so Polish authorities assume it was intentional.']),
'q_valtonen':('KYIV INDEPENDENT','2 DEC 2026','Finland, Iceland ready to discuss Polish proposal',
  'Iceland\'s foreign minister said the idea is "interesting" and "something we should not exclude." Finnish Foreign Minister Elina Valtonen said Finland is open to new ideas and will scrutinize the proposal.',
  ['"interesting" and "something we should not exclude."','Finland is open to new ideas']),
'q_wadembassy':('H.UA','2 DEC 2026','Russian drone damages German embassy in Kyiv',
  'Foreign Minister Johann Wadephul said Russia is attacking Ukraine and its supporters in Europe: "Putin is attacking not only Ukraine but also its supporters in Europe and Ukraine."',
  ['"Putin is attacking not only Ukraine but also its supporters in Europe']),
'q_belgium':('EURONEWS','2 DEC 2026','Allies on Russia\'s threats',
  'Belgian Foreign Minister Maxime Prevot said the allies should strengthen their collective response to "avoid giving Moscow any sense of impunity."',
  ['"avoid giving Moscow any sense of impunity."']),
'q_sybiha':('EURONEWS','2 DEC 2026','Ukraine in Brussels',
  'Ukrainian Foreign Minister Andrii Sybiha pleaded for Patriot air defence supplies. "We need to end this war," he said, adding that work is ongoing on a new US-mediated round of talks with Russia that would include Europeans for the first time.',
  ['"We need to end this war,"','include Europeans for the first time.']),
'q_bloomberg':('KYIV INDEPENDENT','2 DEC 2026','Poland asks NATO to intercept Russian missiles over Ukraine',
  'Warsaw raised the idea at a meeting of alliance ambassadors in Brussels on Nov. 23, according to Bloomberg. Some allies supported it, but no decision has been made.',
  ['Some allies supported it, but no decision has been made.']),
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
  d.text((PAD,y),f'Quoted text from {out.title()} report · {date.title()}',font=fR(20),fill=(150,150,150));y+=50
  img=img.crop((0,0,W,y));img.save(f'/home/claude/northbound-video-export/v32/assets/img_{k}.jpg',quality=92)
  # merge boxes on same line
  m=[]
  for b in boxes:
    if m and abs(m[-1][1]-b[1])<2 and b[0]-m[-1][2]<30: m[-1][2]=b[2]
    else: m.append(list(b))
  HL['img_'+k]=[[int(v) for v in b] for b in m]
json.dump(HL,open('/home/claude/northbound-video-export/v32/tools/hl.json','w'))
print(len(HL))
