// ======================= NB18: DOJ jet in Moscow · BND targets inside Russia · Zelensky nuclear umbrella =======================
if(typeof HL36!=='undefined')Object.assign(HLR,HL36);
const RU='Russian MoD footage (archive)',UAF='Ukrainian Air Force',SES='State Emergency Service of Ukraine';
Object.assign(FLAGOF,{'440':'flag_lt','380':'flag_it','634':'flag_qa','840':'flag_us'});
const P5={ric:[-77.32,37.51],lon:[-0.37,51.87],riga:[23.97,56.92],vnu:[37.29,55.60],mos:[37.62,55.75],ber:[13.40,52.52],kyiv:[30.52,50.45],izium:[37.26,49.21],kryv:[33.39,47.91],khar:[36.23,49.99],lnd:[-0.13,51.50],mia:[-80.19,25.76],brus:[4.35,50.85],wdc:[-77.04,38.9],pull:[11.2,48.07]};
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
function still(key,t,s,cap){const im=IMG[key];if(!im)return;const z=1.04+0.10*Math.min(1,(t-s.t0)/10),sc=Math.max(W/im.width,H/im.height)*z;ctx.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc);dim(.12);
 txt(cap,W-60,H-44,{size:18,font:'Inter',weight:700,align:'right',a:.9});}
// flight route: great-circle-ish polyline drawn progressively with a plane glyph at the head
function gc(a,b,n=24){const r=Math.PI/180,[l1,p1]=[a[0]*r,a[1]*r],[l2,p2]=[b[0]*r,b[1]*r];const d=2*Math.asin(Math.sqrt(Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin((l2-l1)/2)**2));const o=[];
 for(let i=0;i<=n;i++){const f=i/n,A1=Math.sin((1-f)*d)/Math.sin(d),B1=Math.sin(f*d)/Math.sin(d);const x=A1*Math.cos(p1)*Math.cos(l1)+B1*Math.cos(p2)*Math.cos(l2),y=A1*Math.cos(p1)*Math.sin(l1)+B1*Math.cos(p2)*Math.sin(l2),z=A1*Math.sin(p1)+B1*Math.sin(p2);o.push([Math.atan2(y,x)/r,Math.atan2(z,Math.hypot(x,y))/r]);}return o;}
function route(stops,t,t0,dur,col=C.amber,o={}){let pts=[];for(let i=1;i<stops.length;i++){const g=gc(stops[i-1],stops[i]);pts=pts.concat(i>1?g.slice(1):g);}
 bline(pts,t,t0,col,{w:o.w||6,dur,dash:o.dash});const k=eo(A(t,t0,dur));if(k<=0||k>=1&&o.hide)return;
 const P=pts.map(pr);let L=0;const sg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);sg.push(d);L+=d;}
 let rem=L*k,x=P[0][0],y=P[0][1],ang=0;for(let i=1;i<P.length;i++){if(rem<=sg[i-1]){const f=rem/sg[i-1];x=P[i-1][0]+(P[i][0]-P[i-1][0])*f;y=P[i-1][1]+(P[i][1]-P[i-1][1])*f;ang=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]);break;}rem-=sg[i-1];x=P[i][0];y=P[i][1];ang=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]);}
 if(o.back)ang+=Math.PI;
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.9)';ctx.shadowBlur=12;const s=o.size||26;
 ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(-s*.6,-s*.18);ctx.lineTo(-s*.75,0);ctx.lineTo(-s*.6,s*.18);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(s*.15,0);ctx.lineTo(-s*.25,-s*.8);ctx.lineTo(-s*.4,-s*.8);ctx.lineTo(-s*.2,0);ctx.lineTo(-s*.4,s*.8);ctx.lineTo(-s*.25,s*.8);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(-s*.55,0);ctx.lineTo(-s*.8,-s*.35);ctx.lineTo(-s*.9,-s*.35);ctx.lineTo(-s*.8,0);ctx.lineTo(-s*.9,s*.35);ctx.lineTo(-s*.8,s*.35);ctx.closePath();ctx.fill();ctx.restore();}
const RT=[P5.ric,P5.lon,P5.riga,P5.vnu];
// ---------------- HOOK ----------------
F('A US government Boeing 757','p1','US government Boeing 757 (C-32) takeoff');
S('stopped in London and Riga',[-20,52,2.6,2.75,25,55],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});route(RT,t,s.t0+.2,3.4);site(P5.vnu,'MOSCOW','',t,s.t0+3.3,{col:C.red,dx:150,dy:-80});},{zin:0,sx:[[0,'whoosh_long',-20]]});
S('It stayed on the ground for',[37.29,55.60,9.6,9.9],(t,l,s)=>{site(P5.vnu,'VNUKOVO AIRPORT','Moscow',t,s.t0+.2,{col:C.red,dx:-240,dy:-110});chip('~1 HOUR ON THE GROUND',0,330,t,s.t0+1,C.amber);});
F('Neither Washington nor the Kremlin will','p6','Kremlin / Putin with US envoys');
F('Hours later, a German investigation','g1','BND headquarters, Berlin');
F('The same government, long cautious','g6','Ukrainian long-range drone launch');
F('And in London, Volodymyr Zelensky','l1','Zelensky in London, 7 Dec');
F('before aiming a sharp question','l4','Lavrov / G20');
F('By the end of this video,','p2','Jet on night apron');
F('You\'ll know how a new German','g4','Bundeswehr cyber command');
F('and why it matters as jet-powered','g7','Ukrainian air defence at night');
F('And you\'ll know why Zelensky is','l3','Royal Navy Vanguard submarine');
F('Some of these moves come from','p2b','Airport / tarmac');
// ---------------- PART 1: THE PLANE ----------------
F('Let\'s start with the plane in','p1b','Boeing 757 landing',(t,l,s)=>tag('1 · THE PLANE IN MOSCOW',t,s.t0,C.amber));
S('According to flight tracking data',[-77.32,37.51,6.4,6.8],(t,l,s)=>{site(P5.ric,'RICHMOND, VIRGINIA','5 Dec · N874TW',t,s.t0+.3,{col:C.cyan,dx:160,dy:-100});},{sx:[[0,'whoosh_long',-20]]});
S('It stopped at London\'s Luton Airport,',[-10,54,3.6,3.75,12,55],(t,l,s)=>{route([P5.ric,P5.lon,P5.riga],t,s.t0-.2,3.2);site(P5.lon,'LONDON LUTON','',t,s.t0+1.4,{col:C.white,dx:-220,dy:-90});site(P5.riga,'RIGA, LATVIA','',t,s.t0+3,{col:C.white,dx:150,dy:-90});},{zin:0});
S('On the evening of December 6th,',[31,56.2,5.6,5.9],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('428',t,s.t0-1,C.cyan,'',{fa:.4});route([P5.riga,P5.vnu],t,s.t0+.3,2.6);site(P5.riga,'RIGA','',t,s.t0-1,{col:C.white,dx:-160,dy:-80});site(P5.vnu,'VNUKOVO','government terminal',t,s.t0+2.6,{col:C.red,dx:150,dy:-90});});
F('It didn\'t stay for a summit','p3','Vnukovo arrivals (Kremlin/MFA)');
S('It sat on the tarmac for',[31,56.2,5.6,5.8],(t,l,s)=>{route([P5.riga,P5.vnu],t,s.t0-3,.1,C.amber,{hide:true});route([P5.vnu,P5.riga],t,s.t0+1.2,2.2,C.red,{dash:[14,10]});site(P5.vnu,'MOSCOW','',t,s.t0-1,{col:C.red,dx:150,dy:-90});chip('~1 HOUR · THEN BACK WEST',0,330,t,s.t0+.3,C.amber);});
F('No briefing followed.','p6b','Kremlin exterior');
F('Look closely at which plane this','p1c','757 taxiing');
S('According to Russian outlets RBC and',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_maduro',null,null,'','',t,s,C.amber,{src:'CBNC · CITING AVIATION TRACKERS'}));
F('Special forces captured them in January.','p5','FBI / DOJ official');
F('The timing stands out for two','p6c','Putin with US envoys');
F('And Ukrainian intelligence chief Kirilo Budinov','p7','POW exchange / Budanov');
F('So that\'s the first answer.','p2c','Jet on apron');
F('If you haven\'t subscribed yet, hit','p4','Riga / NATO jets',(t,l,s)=>chip('SUBSCRIBE FOR THE UPDATE',0,330,t,s.t0+.3,C.red));
// ---------------- PART 2: BND ----------------
F('While Washington keeps a mystery channel','g1b','BND HQ Berlin',(t,l,s)=>tag('2 · GERMANY\'S SPY AGENCY',t,s.t0,C.amber));
S('German agencies could only track Russian',[34,50,4.7,4.9],(t,l,s)=>{hl('804',t,s.t0,C.cyan,'',{fa:.35});hl('643',t,s.t0+.6,C.red,'',{fa:.25});hl('276',t,s.t0-1,C.amber,'',{fa:.5});chip('OLD LIMIT: OCCUPIED UKRAINE ONLY',0,330,t,s.t0+1.2,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('According to an investigation published Monday',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_bnd',null,null,'','',t,s,C.cyan,{src:'MEDUZA · CITING WDR / TAGESSCHAU'}));
S('Under a new law taking effect',[30,52,4.4,4.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.5});hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('804',t,s.t0-1,C.cyan,'',{fa:.3});
 [[44,54.5],[39.5,56.5],[46,51.5]].forEach((p,i)=>{bline([P5.ber,p],t,s.t0+.8+i*.35,C.amber,{w:4,dur:1.2,dash:[10,8]});ping(p,t,s.t0+2+i*.35,C.red);});chip('FROM 1 JAN 2027: TARGETS INSIDE RUSSIA',0,330,t,s.t0+2.2,C.red);});
F('WDR reports the BND has already','g5','Analysts at screens / satellite imagery');
F('It goes beyond sharing data','g4b','Bundeswehr CIR operators');
F('The report says the agency is','g6b','Ukrainian drone unit');
F('It is intelligence and technical assistance,','g2','Bundestag');
S('Still, BND chief Martin Yeager has',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_jager','ph_jager','flag_de','MARTIN JÄGER','PRESIDENT, BND',t,s,C.amber,{src:'KYIV POST'}));
F('Why now?','g7b','Air defence at night');
S('Overnight from Sunday into Monday, Russia',[34,48.8,5.4,5.6],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});drones([40.5,48.5],P5.khar,t,s.t0+.2,6,{dur:2.6,intercept:true,stop:.85});drones([38.5,46.2],P5.kryv,t,s.t0+.6,5,{dur:2.8,intercept:true,stop:.85});
 vstack([['114 DRONES',C.red,0,s.t0+.6],['78 JET-POWERED',C.amber,0,s.t0+3.6]],t,H-250,80);},{sx:[[0,'whoosh_long',-20]]});
S('Air defenses downed 88, including',[34,48.8,5.4,5.5],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});counter(88,W/2,H/2+20,t,s.t0+.2,s.t0+1.6,{size:150,color:C.cyan});txt('OF 114 SHOT DOWN',W/2,H/2+100,{size:40,align:'center',ls:4,a:A(t,s.t0+1,.3)});});
S('But strikes still hit 19 locations.',[35,48.9,6.0,6.2],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});[[P5.khar,'KHARKIV'],[P5.izium,'IZIUM'],[P5.kryv,'KRYVYI RIH']].forEach(([p,n],i)=>site(p,n,'',t,s.t0+.3+i*.5,{col:C.red,dx:i==1?160:-200,dy:i==2?90:-90}));chip('19 LOCATIONS HIT',0,330,t,s.t0+1.6,C.red);});
F('Over 24 hours, Russian attacks killed','g8','Aftermath (SES)');
F('Meanwhile, Ukraine\'s own deep strike','g9','Ruta / missile-drone launch');
F('Pairing longer-range Ukrainian weapons with','g6c','Drone launch');
F('So that\'s the second answer.','g4c','Bundeswehr');
F('Starting January 1st, Germany\'s spy','g1c','BND HQ');
// ---------------- PART 3: LONDON ----------------
F('If Germany\'s move shows Europe bracing','l2','Westminster',(t,l,s)=>tag('3 · LONDON',t,s.t0,C.amber));
S('Visiting Britain for a parliamentary summit',[16,51,4.2,4.4],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.4});hl('826',t,s.t0+.6,C.cyan,'',{fa:.5});route([P5.kyiv,P5.lnd],t,s.t0+.3,2.2,C.cyan,{back:false});site(P5.lnd,'LONDON','Crimea summit · Downing Street',t,s.t0+2.2,{col:C.cyan,dx:120,dy:-150});},{sx:[[0,'whoosh_long',-20]]});
S('Nobody in Ukraine now trusts in',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_umbrella','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'HROMADSKE · CITING THE TELEGRAPH'}));
F('Without concrete deterrence, he warned,','l3b','Royal Navy submarine');
F('Why is Zelensky leaning so hard','l1b','Zelensky in London');
S('Zelensky confirmed Ukraine still hasn\'t been',[-40,40,2.4,2.55,-80,27],(t,l,s)=>{site(P5.mia,'G20 · MIAMI','14–15 Dec',t,s.t0+1.6,{col:C.amber,dx:180,dy:-100});},{zin:0});
S('While Vladimir Putin was invited, even',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_boss','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','NEWSMAX INTERVIEW',t,s,C.amber,{src:'KYIV POST'}));
F('That friction isn\'t just between','l6','EU leaders meeting');
S('According to Politico, European governments drafted',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_snapback',null,null,'','',t,s,C.cyan,{src:'KYIV INDEPENDENT · CITING POLITICO'}));
F('Meanwhile, EU foreign policy chief','l5','Kallas (EU AV service)');
S('Kallis pointed back to Georgia in',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_kallas','ph_kallas','flag_eu','KAJA KALLAS','EU FOREIGN POLICY CHIEF',t,s,C.cyan,{src:'REUTERS VIA KFGO'}));
F('So that\'s the third answer.','l1c','Zelensky London');
// ---------------- CLOSE + NEXT ----------------
F('So let\'s close the loops.','e1','Kremlin exterior',(t,l,s)=>{},{sx:[[0,'whoosh_long',-20]]});
S('Flight trackers caught a high-profile US',[-20,52,2.6,2.75,25,55],(t,l,s)=>{route(RT,t,s.t0+.1,3.0);},{zin:0});
F('According to WDR, Germany\'s new law','e1b','Bundeswehr exercise');
F('And Zelensky is pushing for Britain\'s','e1c','Royal Navy');
F('So what happens next?','e1d','C-17 / C-32 flight (DVIDS)');
S('Washington probes Moscow through quiet back',[10,50,2.9,3.05],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('276',t,s.t0+1.4,C.amber,'',{fa:.5});hl('826',t,s.t0+1.6,C.amber,'',{fa:.5});hl('804',t,s.t0+1.8,C.cyan,'',{fa:.4});
 route([P5.wdc,P5.vnu],t,s.t0+.2,2,C.white,{dash:[12,10],hide:true});bline([P5.ber,P5.kyiv],t,s.t0+2,C.amber,{w:6,dur:1});bline([P5.lnd,P5.kyiv],t,s.t0+2.3,C.amber,{w:6,dur:1});chip('TWO TRACKS',0,330,t,s.t0+2.8,C.amber);});
F('Possible, that one-hour Justice Department','p1d','757 on tarmac');
F('The wild card, Moscow reacts aggressively','e1e','Bundeswehr / cyber');
F('Three signals to watch.','e1f','Air defence dusk');
F('One, official word on tail number','p1e','757',(t,l,s)=>tag('1 · WHO WAS ON N874TW',t,s.t0,C.amber));
F('Two, Moscow\'s response to WDR\'s','g1d','BND HQ',(t,l,s)=>tag('2 · MOSCOW vs BERLIN',t,s.t0,C.amber));
F('Three, Downing Street\'s reaction to','l2b','Downing Street',(t,l,s)=>tag('3 · LONDON\'S ANSWER',t,s.t0,C.amber));
F('A mystery U.S.','p1f','757 night');
F('Germany rewriting its spy rules','g6d','Drone launch');
F('Zelensky asking Britain for nuclear cover.','l3c','Submarine');
F('And Europe clashing with Washington','l6b','EU');
F('Everyone is talking about a peace','e1g','Kremlin dusk');
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
