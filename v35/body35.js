// ======================= NB17: CIA & MI6 chiefs · Kh-101 barrage · Redkino · NATO split =======================
if(typeof HL35!=='undefined')Object.assign(HLR,HL35);
const RU='Russian MoD footage (archive)',UAF='Ukrainian Air Force',SES='State Emergency Service of Ukraine';
Object.assign(V,{
 mi6a:['foot/nb17/mi6a.mp4','MI6 chief Blaise Metreweli, Doha Forum, 5 Dec 2026 · Doha Forum'],mi6b:['foot/nb17/mi6b.mp4','MI6 chief Blaise Metreweli, Doha Forum, 5 Dec 2026 · Doha Forum'],mi6c:['foot/nb17/mi6c.mp4','MI6 chief Blaise Metreweli, Doha Forum, 5 Dec 2026 · Doha Forum'],mi6w:['foot/nb17/mi6w.mp4','Doha Forum, 5 Dec 2026 · Doha Forum'],
 natow:['foot/nb17/natow.mp4','Rutte and Rubio, NATO HQ, 2 Dec 2026 · NATO'],rubio1:['foot/nb17/rubio1.mp4','Marco Rubio at NATO HQ, 2 Dec 2026 · NATO'],rubio2:['foot/nb17/rubio2.mp4','Marco Rubio at NATO HQ, 2 Dec 2026 · NATO'],rutte1:['foot/nb17/rutte1.mp4','NATO Secretary General Mark Rutte, 2 Dec 2026 · NATO'],
 nac1:['foot/nb17/nac1.mp4','North Atlantic Council, foreign ministers, 2 Dec 2026 · NATO'],nac2:['foot/nb17/nac2.mp4','North Atlantic Council, foreign ministers, 2 Dec 2026 · NATO'],nacw:['foot/nb17/nacw.mp4','North Atlantic Council, 2 Dec 2026 · NATO'],
 put1:['foot/nb17/put1.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],put2:['foot/nb17/put2.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],put3:['foot/nb17/put3.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],put4:['foot/nb17/put4.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],put5:['foot/nb17/put5.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],put6:['foot/nb17/put6.mp4','Vladimir Putin, Kremlin, 1 Dec 2026 · Kremlin'],krem:['foot/nb17/krem.mp4','Kremlin, 1 Dec 2026 · Kremlin'],
 rad1:['foot/nb17/rad1.mp4','Ukrainian radio-technical troops, 2026 · '+UAF],rad2:['foot/nb17/rad2.mp4','Ukrainian radar units, 2026 · '+UAF],ant1:['foot/nb17/ant1.mp4','Ukrainian radar antenna, 2026 · '+UAF],ops1:['foot/nb17/ops1.mp4','Ukrainian radar crew, 2026 · '+UAF],
 sam:['foot/nb17/sam.mp4','Ukrainian air defence, 2026 · '+UAF],rad4:['foot/nb17/rad4.mp4','Ukrainian radar, 2026 · '+UAF],rad5:['foot/nb17/rad5.mp4','Ukrainian radar, 2026 · '+UAF],keys:['foot/nb17/keys.mp4','Ukrainian air defence operators, 2026 · '+UAF],ops3:['foot/nb17/ops3.mp4','Ukrainian air defence operators, 2026 · '+UAF],
 dusk:['foot/nb17/dusk.mp4','Ukrainian radar at dusk, 2026 · '+UAF],aew:['foot/nb17/aew.mp4','Ukraine’s ASC 890 early-warning aircraft, 2026 · '+UAF],
});
Object.assign(FLAGOF,{'440':'flag_lt','380':'flag_it','634':'flag_qa','840':'flag_us'});
const P5={mos:[37.62,55.75],red:[36.30,56.65],tver:[35.90,56.86],kyiv:[30.52,50.45],kaniv:[31.46,49.75],zap:[35.14,47.84],znpp:[34.58,47.51],nik:[34.40,47.57],
 khar:[36.23,49.99],bry:[34.37,53.24],kur:[36.19,51.73],vol:[39.9,59.2],war:[21.01,52.23],bru:[4.35,50.85],doha:[51.53,25.29],simi:[-118.78,34.27],lon:[-0.12,51.5],
 vil:[25.28,54.69],kal:[20.51,54.71],buc:[26.10,44.43],ber:[13.40,52.52],rom:[12.50,41.90],pozn:[16.93,52.41]};
const _pc0=photoCard;photoCard=function(key,x,y,w,t,t0,src){return _pc0(key,x,y,w*(1+0.16*Math.max(0,Math.min(1,(t-t0)/16))),t,t0,src);};
function stmt(key,ph,flag,name,role,t,s,col=C.cyan,o={}){bg(o.bg??.78);
 if(!IMG[key]){ft('CARD '+key.replace('img_ss_',''),o.src||'',t,s);return;}
 if(ph){photoCard(key,W/2+225,H/2+10,o.w||1350,t,s.t0+.15,o.src||'');PP(t,s,250,H/2-60,120,ph,flag,name,role,s.t0+.05,col);}else photoCard(key,W/2,H/2+10,o.w||1500,t,s.t0+.15,o.src||'');}
// placeholder until owner footage arrives (removed before render)
function ft(code,desc,t,s){bg(.94);txt('FOOTAGE · '+code,W/2,H/2-20,{size:64,align:'center',color:C.amber,ls:4});txt(desc,W/2,H/2+40,{size:28,font:'Inter',weight:700,align:'center',color:'#dfe6f0'});}
function F(ph,code,desc,fn){S(ph,[30,50,4,4],(t,l,s)=>{ft(code,desc,t,s);if(fn)fn(t,l,s);});}
// highlight on footage: corner brackets / arrow, keyframed [dt,x,y,w,h] — only where explanation needs it
function mk(t,s,kf,lab,o={}){const t0=s.t0+(o.from??.3),t1=s.t0+(o.to??99);if(t<t0||t>t1)return;const dt=t-s.t0;
 let a=kf[0];for(let i=0;i<kf.length-1;i++){if(dt>=kf[i][0]&&dt<=kf[i+1][0]){const u=(dt-kf[i][0])/(kf[i+1][0]-kf[i][0]);a=kf[i].map((v,j)=>v+(kf[i+1][j]-v)*u);break;}}
 const k=dt<kf[0][0]?kf[0]:(dt>kf[kf.length-1][0]?kf[kf.length-1]:a);const [_,x,y,w,h]=k;const col=o.col||C.amber;
 const al=Math.min(A(t,t0,.25),t1-t<.3?(t1-t)/.3:1),g=eo(A(t,t0,.45)),L=Math.min(w,h)*.28*g,pad=(1-g)*40;
 ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=12;ctx.lineCap='square';
 const X0=x-pad,Y0=y-pad,X1=x+w+pad,Y1=y+h+pad;
 [[X0,Y0,1,1],[X1,Y0,-1,1],[X0,Y1,1,-1],[X1,Y1,-1,-1]].forEach(([px,py,sx,sy])=>{ctx.beginPath();ctx.moveTo(px+sx*L,py);ctx.lineTo(px,py);ctx.lineTo(px,py+sy*L);ctx.stroke();});
 ctx.restore();if(lab)txt(lab,X0,Y0-22,{size:36,a:al*A(t,t0+.35,.3),color:'#fff',ls:3});}
// Copernicus before/after (Redkino) — same as NB16
function sat(n,t,s,o={}){const A0=IMG['img_sat_'+n+'_a'],B0=IMG['img_sat_'+n+'_b'];if(!A0||!B0){ft('SATELLITE '+n,'Copernicus before/after',t,s);return;}
 const iw=A0.width,ih=A0.height,F=o.focus,fp=F?eo(Math.max(0,Math.min(1,(t-s.t0-(F[3]??0))/(F[4]??2.2)))):0;
 const z=(1.04+0.10*Math.min(1,(t-s.t0)/10))*(F?1+(F[2]-1)*fp:1),sc=Math.max(W/iw,H/ih)*z,dw=iw*sc,dh=ih*sc;
 let dx=(W-dw)/2,dy=(H-dh)/2;if(F){dx+=((W/2-F[0]*sc)-dx)*fp;dy+=((H/2-F[1]*sc)-dy)*fp;dx=Math.min(0,Math.max(W-dw,dx));dy=Math.min(0,Math.max(H-dh,dy));}
 const wt=o.onlyB?-1:(o.onlyA?1e9:s.t0+(o.wipe??1.4)),u=o.onlyB?1:eo(Math.max(0,Math.min(1,(t-wt)/1.2)));
 ctx.save();ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.drawImage(A0,dx,dy,dw,dh);
 if(u>0){ctx.save();ctx.beginPath();ctx.rect(0,0,W*u,H);ctx.clip();ctx.drawImage(B0,dx,dy,dw,dh);ctx.restore();if(u<1){ctx.fillStyle='#ffd23f';ctx.fillRect(W*u-3,0,6,H);}}
 ctx.restore();dim(o.dim??.12);
 txt(u>.5?(o.lb||'AFTER'):(o.la||'BEFORE'),90,130,{size:54,a:A(t,s.t0,.2),color:u>.5?C.amber:C.white,ls:4});
 txt(o.lab||'',90,186,{size:30,font:'Inter',weight:700,a:A(t,s.t0+.2,.3),color:'rgba(235,240,248,.92)'});
 txt('Copernicus Sentinel-2 (10 m) · contains modified Copernicus Sentinel data 2026',W-60,H-44,{size:16,font:'Inter',weight:600,align:'right',a:.8});}
// barrage map: ballistic arcs from Bryansk/Kursk, Kh-101 paths from Vologda
function barrage(t,t0,o={}){
 [[P5.bry,P5.kyiv,0],[P5.kur,P5.kyiv,.35],[P5.kur,P5.khar,.7]].forEach(([a,b,d])=>strike(a,b,t,t0+d,1.1,{png:'bm',L:70,bend:.35,col:C.red}));
 for(let i=0;i<5;i++)strike([P5.vol[0]-i*.6,P5.vol[1]-i*.3],[P5.kyiv[0]+(i-2)*.5,P5.kyiv[1]+(i-2)*.2],t,t0+.6+i*.25,2.6,{png:'khside',L:80,bend:.08,col:C.amber,stop:o.down?.82:1,intercept:o.down});}
// ---------------- HOOK ----------------
B('On the exact same weekend','mi6a',0,(t,l,s)=>{dim(.08);});
F('and revealed two things Moscow','h2','CIA Director Ratcliffe, Reagan Forum');
F('Britain\'s top spy dropped a','p2','Russian troops (MoD)');
B('and the CIA director admitted','put1',0,(t,l,s)=>{dim(.08);});
S('Hours later, more than 10',[36.9,56.2,6.4,6.9],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.22});site(P5.mos,'MOSCOW','',t,s.t0+.2,{col:C.white,dx:150,dy:60});site(P5.red,'CHEMICAL PLANT','explosions reported',t,s.t0+.7,{col:C.red,dx:-260,dy:-110});const [x,y]=pr(P5.red);fireG(x,y,34,t,A(t,s.t0+1,.4));},{sx:[[0,'whoosh_long',-20]]});
B('And behind closed doors in','natow',0,(t,l,s)=>{dim(.08);});
S('major European powers blocked a',[12,50,4.6,4.8],(t,l,s)=>{hl('276',t,s.t0,C.red,'',{fa:.5});hl('380',t,s.t0+.3,C.red,'',{fa:.5});hl('616',t,s.t0+.8,C.cyan,'',{fa:.5});chip('BLOCKED',0,330,t,s.t0+1.2,C.red);});
F('By the end of this video,','p2b','Russian troops (MoD)');
B('and why the CIA says','put2',0,(t,l,s)=>{dim(.08);});
B('You\'ll know how Ukraine shot','sam',0,(t,l,s)=>{dim(.08);});
F('yet still lost a dozen','b4','Kyiv aftermath (SES)');
S('and what burned north of',[36.6,56.4,7.2,7.5],(t,l,s)=>{site(P5.red,'REDKINO','',t,s.t0+.2,{col:C.red,dx:160,dy:-90});const [x,y]=pr(P5.red);fireG(x,y,40,t,A(t,s.t0+.4,.4));});
B('And you\'ll know why Germany','rutte1',0,(t,l,s)=>{dim(.08);});
F('and the $8.6 billion backup','n5','US troops in Poland (DVIDS)');
// ---------------- PART 1: THE SPY CHIEFS ----------------
B('Let\'s start with the two','mi6w',0,(t,l,s)=>{dim(.15);tag('1 · THE SPY CHIEFS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('At the Doha Forum, MI6',[48,28,5.2,5.4],(t,l,s)=>{hl('634',t,s.t0,C.cyan,'',{fa:.5});site(P5.doha,'DOHA FORUM','MI6 chief Blaise Metreweli · 5 Dec',t,s.t0+.4,{col:C.cyan,dx:-300,dy:-120});});
S('According to MI6, more than',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_mi6','ph_metreweli','flag_gb','BLAISE METREWELI','CHIEF, MI6',t,s,C.cyan,{src:'DEFENCE INDUSTRY EUROPE'}));
S('and they are still climbing',[60,58,3.0,3.15],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});bg(.35);counter(50000,W/2,H/2+20,t,s.t0+.2,s.t0+1.8,{pre:'~',size:150,color:C.red});txt('DEAD OR WOUNDED · EVERY MONTH',W/2,H/2+100,{size:40,align:'center',ls:4,a:A(t,s.t0+1,.3)});});
B('Metreweli warned that Moscow is','mi6b',0,(t,l,s)=>{dim(.08);});
B('Now pause and think about','put3',0,(t,l,s)=>{dim(.08);});
F('If Russia is losing 50,000','p2c','Russian troops');
B('especially now that the United','nac2',0,(t,l,s)=>{dim(.08);});
S('That question takes us across',[-60,40,2.05,2.15,-110,36],(t,l,s)=>{site(P5.simi,'REAGAN NATIONAL DEFENSE FORUM','Simi Valley, California',t,s.t0+1.4,{col:C.cyan,dx:160,dy:-110});},{zin:0});
F('Speaking at the Ronald Reagan','h2b','Ratcliffe speaking');
S('According to US intelligence, Putin',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_ratcliffe','ph_ratcliffe','flag_us','JOHN RATCLIFFE','CIA DIRECTOR',t,s,C.cyan,{src:'AP VIA THE SPOKESMAN-REVIEW'}));
F('Ratcliffe said US assessments disagree.','p6','Ukrainian troops, winter');
F('and that real pressure to','p5','Reagan Forum stage');
B('But here is the twist','put5',0,(t,l,s)=>{dim(.08);});
F('Ratcliffe admitted he traveled to','h2c','Ratcliffe');
B('because the assessments reaching the','put6',0,(t,l,s)=>{dim(.08);});
S('And on the very same',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_isw',null,null,'','',t,s,C.amber,{src:'INSTITUTE FOR THE STUDY OF WAR · 5 DEC 2026'}));
F('Russian military command just fired','p7','Russian MoD "advance" footage (archive)',(t,l,s)=>chip('FIRED OVER AI-FAKED VIDEOS',0,330,t,s.t0+1.5,C.red));
F('So that\'s the first answer.','p2d','Russian troops');
// ---------------- PART 2: THE BARRAGE ----------------
F('And if you want to','b1','Kh-101 launch (MoD)',(t,l,s)=>tag('2 · THE BARRAGE',t,s.t0,C.amber));
S('In a massive overnight barrage,',[34.5,53.5,4.6,4.8],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});barrage(t,s.t0+.3);
 vstack([['123 DRONES',C.red,0,s.t0+1],['25 KH-101 CRUISE MISSILES',C.amber,0,s.t0+2.2],['ISKANDER-M · S-400 · ZIRCON',C.red,0,s.t0+4]],t,H-330,80);},{sx:[[0,'whoosh_long',-20]]});
B('On paper, Ukraine\'s air defenses','rad1',0,(t,l,s)=>{dim(.08);});
S('They shot down all 25',[32.5,52.5,4.9,5.0],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});barrage(t,s.t0-.2,{down:true});chip('25 OF 25 KH-101 SHOT DOWN',0,330,t,s.t0+1.2,C.cyan);});
F('So how did at least','b4b','Kyiv aftermath');
S('Because of the fast ballistic',[33.8,52.2,5.9,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});
 strike([31.5,55.2],P5.kyiv,t,s.t0+.3,3.4,{png:'khside',L:80,bend:.05,col:C.amber,lab:'CRUISE · SUBSONIC',ls:26});
 strike([38.5,50.2],P5.kyiv,t,s.t0+1.6,1.0,{png:'bm',L:70,bend:.5,col:C.red,lab:'BALLISTIC · FAST',ls:26});
 chip('INTERCEPT NEEDS PATRIOT',0,330,t,s.t0+3,C.red);});
F('Stopping Iskander-M, S-400, and','b5','Patriot launcher',(t,l,s)=>{/* mk on launcher once footage is in */});
F('and Ukraine is running dangerously','b5b','Patriot / air defence');
F('Even outside the missile strikes,','b3','Drone over city / interception');
F('In Zaporizhzhia, a drone struck','b6','Zaporizhzhia square, Christmas tree');
S('Yet on the very same',[34.9,47.6,7.6,7.9],(t,l,s)=>{site(P5.znpp,'ZAPORIZHZHIA NPP','on diesel since 25 Nov',t,s.t0+.3,{col:C.red,dx:-280,dy:-100});site(P5.zap,'ZAPORIZHZHIA','',t,s.t0+.8,{col:C.white,dx:160,dy:-80});});
F('Under a local ceasefire brokered','b7','IAEA repair crews');
S('They restored external power via',[34.5,47.55,9.2,9.5],(t,l,s)=>{site(P5.znpp,'ZNPP','',t,s.t0-1,{col:C.amber,dx:120,dy:90});bline([P5.znpp,[34.49,47.55],P5.nik],t,s.t0+.3,C.cyan,{w:6,dur:1.4});site(P5.nik,'FEROSPLAVNA-1','330 kV line (approx.)',t,s.t0+1.5,{col:C.cyan,dx:-260,dy:-110});chip('NINTH IAEA-BROKERED TRUCE',0,330,t,s.t0+2.4,C.cyan);});
F('Two realities on the same','b6b','Zaporizhzhia / Kyiv after strike');
B('Which raises the next question.','dusk',0,(t,l,s)=>{dim(.1);});
// ---------------- PART 3: REDKINO ----------------
F('By going after the fuel','r1','Ukrainian long-range drone launch',(t,l,s)=>tag('3 · REDKINO',t,s.t0,C.amber));
S('Overnight, from Saturday into Sunday,',[35,53.5,4.9,5.1],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});drones([33.5,51.2],P5.mos,t,s.t0+.3,6,{dur:3,intercept:true,stop:.85});site(P5.mos,'MOSCOW','',t,s.t0+.2,{col:C.white,dx:160,dy:-70});},{sx:[[0,'whoosh_long',-20]]});
S('Mayor Sergei Sobyanin claimed air',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_sobyanin','ph_sobyanin','flag_ru','SERGEY SOBYANIN','MAYOR OF MOSCOW',t,s,C.red,{src:'VEDOMOSTI'}));
S('But the real story may',[37.0,56.25,7.0,7.3],(t,l,s)=>{ruler(P5.mos,P5.red,'~130 KM',t,s.t0+.3,C.amber);site(P5.mos,'MOSCOW','',t,s.t0-1,{col:C.white,dx:150,dy:70});site(P5.red,'REDKINO','Tver Oblast',t,s.t0+1.2,{col:C.red,dx:-230,dy:-100});});
S('Local reports described more than',[36.3,56.65,12,12],(t,l,s)=>{sat('redkino',t,s,{lab:'Redkino, Tver Oblast',wipe:1.2});});
F('Why does that specific plant','r3','Kh-101 under Tu-95 wing (MoD)',(t,l,s)=>{/* mk 'KH-101' on missile once footage is in */});
S('Because Redkino produces Decilin-M, a',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_redkino',null,null,'','',t,s,C.amber,{src:'MILITARNYI'}));
F('The exact type of missile','b1b','Kh-101 launch');
S('To be clear, Ukrainian officials',[36.3,56.65,12,12],(t,l,s)=>{sat('redkino',t,s,{lab:'Redkino, Tver Oblast',onlyB:true,dim:.4});chip('NOT CONFIRMED BY KYIV',0,330,t,s.t0+.3,C.amber);});
F('So that\'s the second answer.','b5c','Patriot / air defence');
// ---------------- PART 4: NATO SPLIT ----------------
F('And Ukraine isn\'t the only','n0','NATO HQ Brussels',(t,l,s)=>tag('4 · THE NATO SPLIT',t,s.t0,C.amber));
F('Because what happened inside NATO','h4c','Ministers at the table');
S('For weeks, Poland has been',[27,51,5.0,5.2],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.5});hl('804',t,s.t0-1,C.amber,'',{fa:.3});
 strike([37,51],[24.5,51.6],t,s.t0+.6,2.6,{png:'khside',L:80,bend:.06,col:C.red,stop:.55,intercept:true});chip('INTERCEPT OVER UKRAINE?',0,330,t,s.t0+2.2,C.cyan);},{sx:[[0,'whoosh_long',-20]]});
B('And here is the surprise.','rubio1',0,(t,l,s)=>{dim(.08);});
S('According to reports, U.S. Secretary',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_rubio','ph_rubio','flag_us','MARCO RUBIO','U.S. SECRETARY OF STATE',t,s,C.cyan,{src:'EUOBSERVER'}));
F('Normally, when Washington and NATO\'s','n4','Polish army');
S('Reports say opposition from Germany',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_split',null,null,'','',t,s,C.amber,{src:'KYIV POST'}));
S('Berlin and Rome refused to',[14,48,4.9,5.1],(t,l,s)=>{hl('276',t,s.t0,C.red,'',{fa:.55});hl('380',t,s.t0+.3,C.red,'',{fa:.55});hl('616',t,s.t0-1,C.cyan,'',{fa:.4});site(P5.ber,'BERLIN','',t,s.t0+.5,{col:C.red,dx:-180,dy:-80});site(P5.rom,'ROME','',t,s.t0+.8,{col:C.red,dx:160,dy:-60});chip('NO CONSENSUS',0,330,t,s.t0+1.4,C.red);});
F('And the fallout is already','n4b','Polish army');
S('Instead of waiting for unanimous',[22,49,5.0,5.2],(t,l,s)=>{hl('616',t,s.t0,C.cyan,'',{fa:.55});hl('642',t,s.t0+.4,C.cyan,'',{fa:.45});site(P5.war,'WARSAW','',t,s.t0+.6,{col:C.cyan,dx:-200,dy:-80});site(P5.buc,'BUCHAREST','',t,s.t0+1,{col:C.cyan,dx:160,dy:-70});});
F('Even bigger, Warsaw is pushing','n5b','US troops in Poland (DVIDS)');
S('A project valued at $8.6',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_base',null,null,'','',t,s,C.cyan,{src:'KYIV POST'}));
S('Meanwhile, further north, another unexpected',[22.5,54.9,6.6,6.9],(t,l,s)=>{hl('440',t,s.t0,C.cyan,'',{fa:.5});hl('643',t,s.t0-1,C.red,'',{fa:.25});site(P5.kal,'KALININGRAD','Russia',t,s.t0+.4,{col:C.red,dx:-200,dy:90});site(P5.vil,'VILNIUS','',t,s.t0+.8,{col:C.cyan,dx:150,dy:-80});});
F('Lithuania abruptly suspended its plan','n6','Lithuanian troops at border',(t,l,s)=>chip('EXTRA BORDER TROOPS SUSPENDED',0,330,t,s.t0+.6,C.amber));
B('So that\'s the third answer.','rutte1',4,(t,l,s)=>{dim(.08);});
// ---------------- CLOSE + NEXT ----------------
B('So let\'s close the loops.','krem',0,(t,l,s)=>{dim(.12);},{sx:[[0,'whoosh_long',-20]]});
B('MI6 estimates Russia has reached','mi6c',0,(t,l,s)=>{dim(.08);});
B('In the air war, Ukraine','ops3',0,(t,l,s)=>{dim(.08);});
B('And in Brussels, reports say','rubio2',0,(t,l,s)=>{dim(.08);});
B('So what happens next?','aew',0,(t,l,s)=>{dim(.1);});
F('Most likely, the winter endurance','b4c','Kyiv after strike');
S('Possible. NATO quietly splits into',[18,52,4.4,4.6],(t,l,s)=>{['616','642','440','428','233'].forEach((c,i)=>hl(c,t,s.t0+i*.2,C.cyan,'',{fa:.5}));['276','380','250'].forEach((c,i)=>hl(c,t,s.t0+1+i*.2,C.white,'',{fa:.25}));chip('TWO SPEEDS',0,330,t,s.t0+1.8,C.amber);});
F('The wild card.','p2f','Russian troops');
B('Three signals to watch.','ant1',0,(t,l,s)=>{dim(.12);});
B('One, a date from Moscow.','put4',0,(t,l,s)=>{dim(.1);tag('1 · A DATE FROM MOSCOW',t,s.t0,C.amber);});
S('Two, satellite images of Redkino.',[36.3,56.65,12,12],(t,l,s)=>{sat('redkino',t,s,{lab:'Redkino, Tver Oblast',onlyB:true,dim:.3});tag('2 · REDKINO DAMAGE',t,s.t0,C.amber);});
F('Three, Warsaw and Washington.','n5c','US troops Poland',(t,l,s)=>tag('3 · WARSAW + WASHINGTON',t,s.t0,C.amber));
F('1.6 million casualties.','p2g','Russian troops');
B('Everyone is waiting to see','rad4',0,(t,l,s)=>{dim(.12);});
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
