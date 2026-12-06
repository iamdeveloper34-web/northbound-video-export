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

Object.assign(V,{
 rat1:['foot/nb17/rat1.mp4','CIA Director John Ratcliffe, Reagan National Defense Forum, 5 Dec 2026 · Reagan Foundation'],rat2:['foot/nb17/rat2.mp4','CIA Director John Ratcliffe, Reagan National Defense Forum, 5 Dec 2026 · Reagan Foundation'],rat3:['foot/nb17/rat3.mp4','CIA Director John Ratcliffe, Reagan National Defense Forum, 5 Dec 2026 · Reagan Foundation'],
 ru1:['foot/nb17/ru1.mp4','Russian troops, training (2019) · '+RU],ru2:['foot/nb17/ru2.mp4','Russian troops, training (2019) · '+RU],ru3:['foot/nb17/ru3.mp4','Russian troops, training (2019) · '+RU],ru4:['foot/nb17/ru4.mp4','Russian motor-rifle exercise (2020) · '+RU],ru5:['foot/nb17/ru5.mp4','Russian motor-rifle exercise (2020) · '+RU],
 z1:['foot/nb17/z1.mp4','Zapad-2021 exercise (2021) · '+RU],z2:['foot/nb17/z2.mp4','Zapad-2021 exercise (2021) · '+RU],z3:['foot/nb17/z3.mp4','Zapad-2021 exercise (2021) · '+RU],z4:['foot/nb17/z4.mp4','Zapad-2021 exercise (2021) · '+RU],
 pm1:['foot/nb17/pm1.mp4','Putin meeting on the submarine fleet, Severodvinsk, 27 Nov 2026 · Kremlin'],pm2:['foot/nb17/pm2.mp4','Vladimir Putin, Severodvinsk, 27 Nov 2026 · Kremlin'],pm3:['foot/nb17/pm3.mp4','Putin meeting, Severodvinsk, 27 Nov 2026 · Kremlin'],
 tu1:['foot/nb17/tu1.mp4','Tu-95MS bomber (2017) · '+RU],tu2:['foot/nb17/tu2.mp4','Tu-95MS bomber (2017) · '+RU],tu3:['foot/nb17/tu3.mp4','Tu-95MS bomber (2017) · '+RU],tu4:['foot/nb17/tu4.mp4','Tu-95MS bomber (2017) · '+RU],kh1:['foot/nb17/kh1.mp4','Tu-95MS launching Kh-101 cruise missiles (2017) · '+RU],
 mis1:['foot/nb17/mis1.mp4','Ukrainian air defence, 2026 · '+UAF],mpad:['foot/nb17/mpad.mp4','Ukrainian mobile fire group, 2026 · '+UAF],mtr:['foot/nb17/mtr.mp4','Missile trails over Ukraine (Dec 2025) · '+UAF],tmp1:['foot/nb17/tmp1.mp4','Ukrainian mobile air-defence vehicle (archive) · '+UAF],
 pat1:['foot/nb17/pat1.mp4','Patriot launch, U.S. Army (2023, illustrative) · DVIDS'],pat2:['foot/nb17/pat2.mp4','Patriot launcher, U.S. Army (2023, illustrative) · DVIDS'],
 rut2:['foot/nb17/rut2.mp4','Mark Rutte press conference, 2 Dec 2026 · NATO'],rut3:['foot/nb17/rut3.mp4','Mark Rutte press conference, 2 Dec 2026 · NATO'],rr1:['foot/nb17/rr1.mp4','Rubio and Rutte, NATO HQ, 2 Dec 2026 · U.S. Department of State'],
 pl1:['foot/nb17/pl1.mp4','Polish and U.S. troops, Defender-Europe 20 (2020) · Polish Armed Forces'],pl2:['foot/nb17/pl2.mp4','Polish troops, Defender-Europe 20 (2020) · Polish Armed Forces'],pl3:['foot/nb17/pl3.mp4','Polish armour, Dragon-21 (2021) · Polish Armed Forces'],pl4:['foot/nb17/pl4.mp4','Polish helicopters, Dragon-21 (2021) · Polish Armed Forces'],
 us1:['foot/nb17/us1.mp4','U.S. and Polish tanks, Bemowo Piskie, Poland (2025) · DVIDS'],us2:['foot/nb17/us2.mp4','U.S. Army in Poland (2025) · DVIDS'],us3:['foot/nb17/us3.mp4','NATO battlegroup Poland (2025) · DVIDS'],us4:['foot/nb17/us4.mp4','U.S. Abrams tanks in Poland (2025) · DVIDS'],us5:['foot/nb17/us5.mp4','NATO battlegroup Poland, Romanian Gepard (2025) · DVIDS'],
 us6:['foot/nb17/us6.mp4','U.S. Army Garrison Poland, Camp Kosciuszko, Poznan (2025) · DVIDS'],us7:['foot/nb17/us7.mp4','U.S. Army Garrison Poland, Poznan (2025) · DVIDS'],
 lt1:['foot/nb17/lt1.mp4','Lithuanian troops on border duty (2021, Belarus border) · Lithuanian Land Forces'],lt3:['foot/nb17/lt3.mp4','Lithuanian troops on border duty (2021, Belarus border) · Lithuanian Land Forces'],lt4:['foot/nb17/lt4.mp4','Lithuanian border (2021) · Lithuanian Land Forces'],
 mfg2:['foot/nb17/mfg2.mp4','Ukrainian mobile air-defence group, 2026 · '+UAF],art1:['foot/nb17/art1.mp4','U.S. Army artillery, Grafenwoehr, Germany, Nov 2026 · DVIDS'],art2:['foot/nb17/art2.mp4','U.S. Army artillery, Grafenwoehr, Germany, Nov 2026 · DVIDS'],art3:['foot/nb17/art3.mp4','U.S. Army artillery, Grafenwoehr, Germany, Nov 2026 · DVIDS'],
});
Object.assign(V,{
 ru7:['foot/nb17/ru7.mp4','Russian troops, training (2019) · '+RU],ru8:['foot/nb17/ru8.mp4','Russian troops, training (2019) · '+RU],ru9:['foot/nb17/ru9.mp4','Russian troops, training (2019) · '+RU],ru10:['foot/nb17/ru10.mp4','Russian troops, training (2019) · '+RU],ru11:['foot/nb17/ru11.mp4','Russian troops, training (2019) · '+RU],
 ru12:['foot/nb17/ru12.mp4','Russian motor-rifle exercise (2020) · '+RU],ru13:['foot/nb17/ru13.mp4','Russian motor-rifle exercise (2020) · '+RU],ru14:['foot/nb17/ru14.mp4','Russian motor-rifle exercise (2020) · '+RU],
 z6:['foot/nb17/z6.mp4','Zapad-2021 exercise (2021) · '+RU],z7:['foot/nb17/z7.mp4','Zapad-2021 exercise (2021) · '+RU],z8:['foot/nb17/z8.mp4','Zapad-2021 exercise (2021) · '+RU],
 tu5:['foot/nb17/tu5.mp4','Tu-95MS bombers (2017) · '+RU],tu6:['foot/nb17/tu6.mp4','Tu-95MS refuelling (2017) · '+RU],
 us8:['foot/nb17/us8.mp4','NATO battlegroup Poland (2025) · DVIDS'],us9:['foot/nb17/us9.mp4','U.S. Abrams tanks in Poland (2025) · DVIDS'],us11:['foot/nb17/us11.mp4','NATO live-fire, Poland (2025) · DVIDS'],
 art4:['foot/nb17/art4.mp4','U.S. Army artillery, Grafenwoehr, Germany, Nov 2026 · DVIDS'],art5:['foot/nb17/art5.mp4','U.S. Army artillery, Grafenwoehr, Germany, Nov 2026 · DVIDS'],
 pl6:['foot/nb17/pl6.mp4','Polish and U.S. troops, Defender-Europe 20 (2020) · Polish Armed Forces'],pl7:['foot/nb17/pl7.mp4','Polish and U.S. troops, Defender-Europe 20 (2020) · Polish Armed Forces'],
});
// full-bleed still photo with slow push (archive photos)
function still(key,t,s,cap){const im=IMG[key];if(!im)return;const z=1.04+0.10*Math.min(1,(t-s.t0)/10),sc=Math.max(W/im.width,H/im.height)*z;ctx.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc);dim(.12);
 txt(cap,W-60,H-44,{size:18,font:'Inter',weight:700,align:'right',a:.9});}
// ---------------- HOOK ----------------
B('On the exact same weekend','mi6a',0,(t,l,s)=>{dim(.08);});
B('and revealed two things Moscow','rat1',0,(t,l,s)=>{dim(.08);});
B('Britain\'s top spy dropped a','ru1',0,(t,l,s)=>{dim(.1);});
B('and the CIA director admitted','put1',0,(t,l,s)=>{dim(.08);});
S('Hours later, more than 10',[36.9,56.2,6.4,6.9],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.22});site(P5.mos,'MOSCOW','',t,s.t0+.2,{col:C.white,dx:150,dy:60});site(P5.red,'CHEMICAL PLANT','explosions reported',t,s.t0+.7,{col:C.red,dx:-260,dy:-110});const [x,y]=pr(P5.red);fireG(x,y,34,t,A(t,s.t0+1,.4));},{sx:[[0,'whoosh_long',-20]]});
B('And behind closed doors in','natow',0,(t,l,s)=>{dim(.08);});
S('major European powers blocked a',[12,50,4.6,4.8],(t,l,s)=>{hl('276',t,s.t0,C.red,'',{fa:.5});hl('380',t,s.t0+.3,C.red,'',{fa:.5});hl('616',t,s.t0+.8,C.cyan,'',{fa:.5});chip('BLOCKED',0,330,t,s.t0+1.2,C.red);});
B('By the end of this video,','ru9',0,(t,l,s)=>{dim(.08);});
B('and why the CIA says','ru13',0,(t,l,s)=>{dim(.08);});
B('You\'ll know how Ukraine shot','mis1',0,(t,l,s)=>{dim(.08);});
B('yet still lost a dozen','sam',0,(t,l,s)=>{dim(.1);});
S('and what burned north of',[36.6,56.4,7.2,7.5],(t,l,s)=>{site(P5.red,'REDKINO','',t,s.t0+.2,{col:C.red,dx:160,dy:-90});const [x,y]=pr(P5.red);fireG(x,y,40,t,A(t,s.t0+.4,.4));});
B('And you\'ll know why Germany','pl6',0,(t,l,s)=>{dim(.08);});
B('and the $8.6 billion backup','us4',0,(t,l,s)=>{dim(.1);});
// ---------------- PART 1: THE SPY CHIEFS ----------------
B('Let\'s start with the two','mi6w',0,(t,l,s)=>{dim(.15);tag('1 · THE SPY CHIEFS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('At the Doha Forum, MI6',[48,28,5.2,5.4],(t,l,s)=>{hl('634',t,s.t0,C.cyan,'',{fa:.5});site(P5.doha,'DOHA FORUM','MI6 chief Blaise Metreweli · 5 Dec',t,s.t0+.4,{col:C.cyan,dx:-300,dy:-120});});
S('According to MI6, more than',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_mi6','ph_metreweli','flag_gb','BLAISE METREWELI','CHIEF, MI6',t,s,C.cyan,{src:'DEFENCE INDUSTRY EUROPE'}));
S('and they are still climbing',[60,58,3.0,3.15],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});bg(.35);counter(50000,W/2,H/2+20,t,s.t0+.2,s.t0+1.8,{pre:'~',size:150,color:C.red});txt('DEAD OR WOUNDED · EVERY MONTH',W/2,H/2+100,{size:40,align:'center',ls:4,a:A(t,s.t0+1,.3)});});
B('Metreweli warned that Moscow is','ru7',0,(t,l,s)=>{dim(.08);});
B('Now pause and think about','ru14',0,(t,l,s)=>{dim(.08);});
B('If Russia is losing 50,000','ru2',0,(t,l,s)=>{dim(.1);});
B('especially now that the United','us8',0,(t,l,s)=>{dim(.08);});
B('NATO, and Ukraine have united','us9',0,(t,l,s)=>{dim(.08);});
S('That question takes us across',[-60,40,2.05,2.15,-110,36],(t,l,s)=>{site(P5.simi,'REAGAN NATIONAL DEFENSE FORUM','Simi Valley, California',t,s.t0+1.4,{col:C.cyan,dx:160,dy:-110});},{zin:0});
B('Speaking at the Ronald Reagan','rat3',0,(t,l,s)=>{dim(.08);});
S('According to US intelligence, Putin',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_ratcliffe','ph_ratcliffe','flag_us','JOHN RATCLIFFE','CIA DIRECTOR',t,s,C.cyan,{src:'AP VIA THE SPOKESMAN-REVIEW',w:1450}));
B('Ratcliffe said US assessments disagree.','mpad',0,(t,l,s)=>{dim(.08);});
B('Washington believes Ukraine will hold','tmp1',0,(t,l,s)=>{dim(.1);chip('US VIEW: UKRAINE HOLDS',0,330,t,s.t0+.3,C.cyan);});
B('and that real pressure to','ru10',0,(t,l,s)=>{dim(.08);});
B('But here is the twist','z6',1,(t,l,s)=>{dim(.08);});
B('Why is Putin so convinced','tu5',0,(t,l,s)=>{dim(.08);});
S('Ratcliffe admitted he traveled to',[-20,50,2.6,2.75],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.25});ruler([-77.04,38.9],P5.mos,'CIA DIRECTOR → MOSCOW',t,s.t0+.3,C.amber);site([-77.04,38.9],'WASHINGTON','',t,s.t0+.2,{col:C.cyan,dx:-200,dy:-80});site(P5.mos,'MOSCOW','',t,s.t0+1.1,{col:C.red,dx:150,dy:-80});});
B('because the assessments reaching the','pm1',0,(t,l,s)=>{dim(.08);chip('“ROSIER ASSESSMENTS”',0,330,t,s.t0+.8,C.amber);});
S('And on the very same',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_isw',null,null,'','',t,s,C.amber,{src:'KYIV POST · ISW, 5 DEC 2026',w:1700}));
B('Russian military command just fired','z1',0,(t,l,s)=>{dim(.1);});
B('not because he lost a','z2',0,(t,l,s)=>{dim(.1);});
B('but because he published AI-generated','z3',0,(t,l,s)=>{dim(.1);chip('FIRED OVER AI-FAKED FOOTAGE',0,330,t,s.t0+.4,C.red);});
B('So that\'s the first answer.','ru3',0,(t,l,s)=>{dim(.15);});
B('while the CIA says Putin','z7',0,(t,l,s)=>{dim(.08);});
B('partly because his own commanders','ru11',0,(t,l,s)=>{dim(.08);});
// ---------------- PART 2: THE BARRAGE ----------------
B('And if you want to','tu1',0,(t,l,s)=>{dim(.1);tag('2 · THE BARRAGE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('look at what hit Ukrainian','tu2',0,(t,l,s)=>{dim(.1);});
S('In a massive overnight barrage,',[34.5,53.5,4.6,4.8],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});barrage(t,s.t0+.3);
 vstack([['123 DRONES',C.red,0,s.t0+1],['25 KH-101 CRUISE MISSILES',C.amber,0,s.t0+2.2]],t,H-250,80);},{sx:[[0,'whoosh_long',-20]]});
B('and waves of ballistic and','mtr',0,(t,l,s)=>{dim(.1);chip('ISKANDER-M · S-400 · ZIRCON',0,330,t,s.t0+.5,C.red);});
B('On paper, Ukraine\'s air defenses','rad2',0,(t,l,s)=>{dim(.08);});
S('They shot down all 25',[32.5,52.5,4.9,5.0],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});barrage(t,s.t0-.2,{down:true});chip('25 OF 25 KH-101 SHOT DOWN',0,330,t,s.t0+1.2,C.cyan);});
S('So how did at least',[32.0,49.8,5.6,5.8],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});[[P5.kyiv,'KYIV'],[[28.66,50.25],'ZHYTOMYR REGION'],[[36.0,49.75],'KHARKIV REGION'],[[33.4,49.07],'KREMENCHUK']].forEach(([p,n],i)=>{site(p,n,'',t,s.t0+.3+i*.4,{col:C.red,dx:i%2?150:-200,dy:i<2?-90:90});});chip('CIVILIANS KILLED',0,330,t,s.t0+1.8,C.red);});
S('Because of the fast ballistic',[33.8,52.2,5.9,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});
 strike([31.5,55.2],P5.kyiv,t,s.t0+.3,3.4,{png:'khside',L:80,bend:.05,col:C.amber,lab:'CRUISE · SUBSONIC',ls:26});
 strike([38.5,50.2],P5.kyiv,t,s.t0+1.6,1.0,{png:'bm',L:70,bend:.5,col:C.red,lab:'BALLISTIC · FAST',ls:26});
 chip('INTERCEPT NEEDS PATRIOT',0,330,t,s.t0+3,C.red);});
B('Stopping Iskander-M, S-400, and','pat1',0,(t,l,s)=>{dim(.08);});
B('and Ukraine is running dangerously','pat2',2.2,(t,l,s)=>{dim(.08);mk(t,s,[[0,770,40,840,500]],'PATRIOT LAUNCHER',{from:.2});});
B('Even outside the missile strikes,','mpad',0,(t,l,s)=>{dim(.1);});
S('In Zaporizhzhia, a drone struck',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_tree',null,null,'','',t,s,C.amber,{src:'THE KYIV INDEPENDENT',w:1150}));
S('Yet on the very same',[34.9,47.6,7.6,7.9],(t,l,s)=>{site(P5.znpp,'ZAPORIZHZHIA NPP','on diesel since 25 Nov',t,s.t0+.3,{col:C.red,dx:-280,dy:-100});site(P5.zap,'ZAPORIZHZHIA','',t,s.t0+.8,{col:C.white,dx:160,dy:-80});});
S('Under a local ceasefire brokered',[34.6,47.5,8,8],(t,l,s)=>{still('img_iaea1',t,s,'IAEA team at Zaporizhzhia NPP (2024 archive) · IAEA');});
S('repair crews entered the zone',[34.6,47.5,8,8],(t,l,s)=>{still('img_iaea2',t,s,'IAEA chief Grossi at Zaporizhzhia NPP (2024 archive) · IAEA');});
S('They restored external power via',[34.5,47.55,9.2,9.5],(t,l,s)=>{site(P5.znpp,'ZNPP','',t,s.t0-1,{col:C.amber,dx:120,dy:90});bline([P5.znpp,[34.49,47.55],P5.nik],t,s.t0+.3,C.cyan,{w:6,dur:1.4});site(P5.nik,'FEROSPLAVNA-1','330 kV line (approx.)',t,s.t0+1.5,{col:C.cyan,dx:-260,dy:-110});chip('NINTH IAEA-BROKERED TRUCE',0,330,t,s.t0+2.4,C.cyan);});
B('Two realities on the same','rad5',0,(t,l,s)=>{dim(.1);});
B('A fragile truce to prevent','mis1',3,(t,l,s)=>{dim(.1);});
B('Which raises the next question.','dusk',0,(t,l,s)=>{dim(.1);});
B('If Keev doesn\'t have enough','pat2',0,(t,l,s)=>{dim(.1);});
B('how does it fight back?','ops3',0,(t,l,s)=>{dim(.1);});
// ---------------- PART 3: REDKINO ----------------
B('By going after the fuel','tu4',0,(t,l,s)=>{dim(.1);tag('3 · REDKINO',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Overnight, from Saturday into Sunday,',[35,53.5,4.9,5.1],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});drones([33.5,51.2],P5.mos,t,s.t0+.3,6,{dur:3,intercept:true,stop:.85});site(P5.mos,'MOSCOW','',t,s.t0+.2,{col:C.white,dx:160,dy:-70});});
S('Mayor Sergei Sobyanin claimed air',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_sobyanin','ph_sobyanin','flag_ru','SERGEY SOBYANIN','MAYOR OF MOSCOW',t,s,C.red,{src:'VEDOMOSTI · LATER TOTAL: 91 DRONES',w:1350}));
S('But the real story may',[37.0,56.25,7.0,7.3],(t,l,s)=>{ruler(P5.mos,P5.red,'~130 KM',t,s.t0+.3,C.amber);site(P5.mos,'MOSCOW','',t,s.t0-1,{col:C.white,dx:150,dy:70});site(P5.red,'REDKINO','Tver Oblast',t,s.t0+1.2,{col:C.red,dx:-230,dy:-100});});
S('Local reports described more than',[36.3,56.65,12,12],(t,l,s)=>{sat('redkino',t,s,{lab:'Redkino, Tver Oblast · 28 Oct 2026',onlyA:true,la:'BEFORE',dim:.2});chip('NO CLEAR IMAGE SINCE · CLOUD COVER',0,330,t,s.t0+.6,C.amber);});
B('Why does that specific plant','tu3',0,(t,l,s)=>{dim(.1);});
S('Because Redkino produces Decilin-M, a',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_redkino',null,null,'','',t,s,C.amber,{src:'MILITARNYI',w:1100}));
B('The exact type of missile','kh1',0,(t,l,s)=>{dim(.08);mk(t,s,[[0,820,470,240,130],[4,780,500,240,110],[6,780,500,240,110]],'KH-101 RELEASED',{from:.3,col:C.red});});
S('To be clear, Ukrainian officials',[36.9,56.3,6.8,7.1],(t,l,s)=>{site(P5.red,'REDKINO PLANT','damage not verified',t,s.t0+.2,{col:C.amber,dx:-260,dy:-100});chip('NOT CONFIRMED BY KYIV',0,330,t,s.t0+.6,C.amber);});
B('So that\'s the second answer.','rad4',0,(t,l,s)=>{dim(.12);});
B('Patriot shortages are letting Russia\'s','mtr',4,(t,l,s)=>{dim(.1);});
B('Which is why Keev appears','tu2',3,(t,l,s)=>{dim(.1);});
// ---------------- PART 4: NATO SPLIT ----------------
B('And Ukraine isn\'t the only','us11',0,(t,l,s)=>{dim(.1);tag('4 · THE NATO SPLIT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because what happened inside NATO','rut2',0,(t,l,s)=>{dim(.08);});
S('For weeks, Poland has been',[27,51,5.0,5.2],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.5});hl('804',t,s.t0-1,C.amber,'',{fa:.3});
 strike([37,51],[24.5,51.6],t,s.t0+.6,2.6,{png:'khside',L:80,bend:.06,col:C.red,stop:.55,intercept:true});chip('INTERCEPT OVER UKRAINE?',0,330,t,s.t0+2.2,C.cyan);},{sx:[[0,'whoosh_long',-20]]});
B('And here is the surprise.','rubio1',0,(t,l,s)=>{dim(.08);});
S('According to reports, U.S. Secretary',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_split',null,null,'','',t,s,C.cyan,{src:'KYIV POST',w:1600}));
B('Normally, when Washington and NATO\'s','pl1',0,(t,l,s)=>{dim(.1);});
B('Reports say opposition from Germany','pl7',0,(t,l,s)=>{dim(.08);});
S('Berlin and Rome refused to',[14,48,4.9,5.1],(t,l,s)=>{hl('276',t,s.t0,C.red,'',{fa:.55});hl('380',t,s.t0+.3,C.red,'',{fa:.55});hl('616',t,s.t0-1,C.cyan,'',{fa:.4});site(P5.ber,'BERLIN','',t,s.t0+.5,{col:C.red,dx:-180,dy:-80});site(P5.rom,'ROME','',t,s.t0+.8,{col:C.red,dx:160,dy:-60});chip('NO CONSENSUS',0,330,t,s.t0+1.4,C.red);});
B('And the fallout is already','pl2',0,(t,l,s)=>{dim(.1);});
S('Instead of waiting for unanimous',[22,49,5.0,5.2],(t,l,s)=>{hl('616',t,s.t0,C.cyan,'',{fa:.55});hl('642',t,s.t0+.4,C.cyan,'',{fa:.45});site(P5.war,'WARSAW','',t,s.t0+.6,{col:C.cyan,dx:-200,dy:-80});site(P5.buc,'BUCHAREST','',t,s.t0+1,{col:C.cyan,dx:160,dy:-70});});
B('Even bigger, Warsaw is pushing','us6',0,(t,l,s)=>{dim(.1);});
S('A project valued at $8.6',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_base',null,null,'','',t,s,C.cyan,{src:'KYIV POST · CITING BLOOMBERG',w:1700}));
S('Meanwhile, further north, another unexpected',[22.5,54.9,6.6,6.9],(t,l,s)=>{hl('440',t,s.t0,C.cyan,'',{fa:.5});hl('643',t,s.t0-1,C.red,'',{fa:.25});site(P5.kal,'KALININGRAD','Russia',t,s.t0+.4,{col:C.red,dx:-200,dy:90});site(P5.vil,'VILNIUS','',t,s.t0+.8,{col:C.cyan,dx:150,dy:-80});});
B('Lithuania abruptly suspended its plan','lt1',0,(t,l,s)=>{dim(.1);chip('EXTRA BORDER TROOPS SUSPENDED',0,330,t,s.t0+.6,C.amber);});
B('raising fresh questions about how','lt4',0,(t,l,s)=>{dim(.1);});
B('So that\'s the third answer.','pl4',0,(t,l,s)=>{dim(.08);});
B('Even with U.S., backing for','us9',0,(t,l,s)=>{dim(.08);});
B('pushing Warsaw to seek bilateral','us7',0,(t,l,s)=>{dim(.1);});
// ---------------- CLOSE + NEXT ----------------
B('So let\'s close the loops.','krem',0,(t,l,s)=>{dim(.12);},{sx:[[0,'whoosh_long',-20]]});
B('MI6 estimates Russia has reached','ru8',0,(t,l,s)=>{dim(.08);});
B('while the CIA says Putin won\'t','z8',0,(t,l,s)=>{dim(.08);});
B('In the air war, Ukraine','mfg2',0,(t,l,s)=>{dim(.1);});
B('But Patriot shortages let faster','pat1',0,(t,l,s)=>{dim(.08);});
B('right before local reports pointed','kh1',0,(t,l,s)=>{dim(.08);});
B('And in Brussels, reports say','art4',0,(t,l,s)=>{dim(.08);});
B('driving Warsaw toward an $8.6','us3',0,(t,l,s)=>{dim(.1);});
B('So what happens next?','aew',0,(t,l,s)=>{dim(.1);});
B('These are possibilities, not predictions.','art1',0,(t,l,s)=>{dim(.1);});
B('Most likely, the winter endurance','rad1',0,(t,l,s)=>{dim(.1);});
B('Russia keeps firing ballistic and','ru4',0,(t,l,s)=>{dim(.1);});
B('while Keev keeps striking fuel','tu4',0,(t,l,s)=>{dim(.1);});
S('Possible. NATO quietly splits into',[18,52,4.4,4.6],(t,l,s)=>{['616','642','440','428','233'].forEach((c,i)=>hl(c,t,s.t0+i*.2,C.cyan,'',{fa:.5}));['276','380','250'].forEach((c,i)=>hl(c,t,s.t0+1+i*.2,C.white,'',{fa:.25}));chip('TWO SPEEDS',0,330,t,s.t0+1.8,C.amber);});
B('The wild card.','ru5',0,(t,l,s)=>{dim(.1);});
S('Or a single winter barrage',[31.5,49,5.4,5.6],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});barrage(t,s.t0+.2);chip('THE GRID BEFORE SPRING',0,330,t,s.t0+1.2,C.red);});
B('Three signals to watch.','ant1',0,(t,l,s)=>{dim(.12);});
B('One, a date from Moscow.','put4',0,(t,l,s)=>{dim(.1);tag('1 · A DATE FROM MOSCOW',t,s.t0,C.amber);});
B('Watch whether the Kremlin responds','tu6',0,(t,l,s)=>{dim(.1);});
S('Two, satellite images of Redkino.',[36.3,56.65,12,12],(t,l,s)=>{sat('redkino',t,s,{lab:'Redkino · waiting for clear skies',onlyA:true,la:'2 · REDKINO DAMAGE',dim:.3});});
B('Three, Warsaw and Washington.','us5',0,(t,l,s)=>{dim(.1);tag('3 · WARSAW + WASHINGTON',t,s.t0,C.amber);});
B('base gets a public nod','art2',0,(t,l,s)=>{dim(.1);});
B('1.6 million casualties.','ru3',3,(t,l,s)=>{dim(.1);});
B('A Russian commander fired over','z4',0,(t,l,s)=>{dim(.1);});
B('Explosions at a missile fuel','tu3',2,(t,l,s)=>{dim(.1);});
B('And a sudden rift inside','keys',0,(t,l,s)=>{dim(.1);});
B('Everyone is waiting to see','us1',0,(t,l,s)=>{dim(.12);});
B('Moscow, Keev, or the alliance','art3',0,(t,l,s)=>{dim(.12);});
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
