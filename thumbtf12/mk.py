from PIL import Image,ImageDraw,ImageFont,ImageFilter
R='../foot/tf12/raw/';F='/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
def mk(src,out,lines,x,y,gap,shade):
  im=Image.open(R+src).convert('RGB').resize((1920,1080),Image.LANCZOS)
  g=Image.new('L',(1920,1080),0);d=ImageDraw.Draw(g);d.rectangle(shade,fill=150);g=g.filter(ImageFilter.GaussianBlur(110))
  im.paste(Image.new('RGB',im.size,(4,8,18)),(0,0),g);sh=Image.new('RGBA',im.size,(0,0,0,0));s=ImageDraw.Draw(sh);yy=y;P=[]
  for t,sz,c in lines:
    f=ImageFont.truetype(F,sz);b=s.textbbox((0,0),t,font=f);P.append((t,f,c,x-b[0],yy-b[1]));yy+=b[3]-b[1]+gap
  for t,f,c,a,b in P: s.text((a+8,b+12),t,font=f,fill=(0,0,0,230),stroke_width=14,stroke_fill=(0,0,0,230))
  im=im.convert('RGBA');im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(9)));d=ImageDraw.Draw(im)
  for t,f,c,a,b in P: d.text((a,b),t,font=f,fill=c,stroke_width=8,stroke_fill=(0,0,0))
  im.convert('RGB').resize((1280,720),Image.LANCZOS).save(out,quality=93)
mk('thumbnail_option1_250-jets-one-force_AI.webp','TF12_thumb_A_250_JETS.jpg',[('250 JETS.',300,'#ffd21f'),('ONE FORCE.',170,'#ffffff')],60,600,34,(0,640,1150,1080))
mk('thumbnail_option2_bigger-than-britain_AI.webp','TF12_thumb_B_BIGGER_THAN_BRITAIN.jpg',[('BIGGER THAN',122,'#ffffff'),('BRITAIN',180,'#ffd21f')],50,34,22,(0,0,900,330))
