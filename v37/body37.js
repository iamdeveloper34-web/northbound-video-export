if(typeof HL37!=='undefined')Object.assign(HLR,HL37);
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
Object.assign(V,{
 c32a:['foot/nb18/c32a.mp4','U.S. Air Force C-32 (Boeing 757), illustrative · DVIDS'],c32b:['foot/nb18/c32b.mp4','U.S. Air Force C-32 (Boeing 757), illustrative · DVIDS'],
 land:['foot/nb18/land.mp4','U.S. government Boeing 757 (C-32), illustrative · DVIDS'],taxi:['foot/nb18/taxi.mp4','U.S. government Boeing 757 (C-32), illustrative · DVIDS'],stair:['foot/nb18/stair.mp4','U.S. government Boeing 757 (C-32), illustrative · DVIDS'],tarm:['foot/nb18/tarm.mp4','U.S. government jet on the tarmac, illustrative · DVIDS'],c32w:['foot/nb18/c32w.mp4','U.S. government Boeing 757 (C-32), illustrative · DVIDS'],
 night1:['foot/nb18/night1.mp4','Night arrival, Joint Base Andrews, 5 Dec 2026, illustrative · The White House'],night2:['foot/nb18/night2.mp4','Night arrival, Joint Base Andrews, 5 Dec 2026, illustrative · The White House'],
 riga1:['foot/nb18/riga1.mp4','Riga International Airport, Latvia (2022 archive) · DVIDS / NATO'],riga2:['foot/nb18/riga2.mp4','U.S. troops arrive in Riga (2022 archive) · DVIDS / NATO'],
 fbi2:['foot/nb18/fbi2.mp4','FBI Washington Field Office · FBI'],fbi4:['foot/nb18/fbi4.mp4','FBI drone training · FBI via DVIDS'],ops1:['foot/nb18/ops1.mp4','International Police Cooperation Center · FBI via DVIDS'],
 crim1:['foot/nb18/crim1.mp4','Crimea Platform parliamentary summit, London, Dec 2026 · European Commission AV'],crim2:['foot/nb18/crim2.mp4','Crimea Platform parliamentary summit, London, Dec 2026 · European Commission AV'],
 west1:['foot/nb18/west1.mp4','Palace of Westminster, London · UK Parliament'],west2:['foot/nb18/west2.mp4','Palace of Westminster, London · UK Parliament'],
 tri1:['foot/nb18/tri1.mp4','Trident II D5 test launch, HMS Vigilant (2012 archive) · Royal Navy'],tri2:['foot/nb18/tri2.mp4','Trident II D5 test launch (2012 archive) · Royal Navy'],
 sub1:['foot/nb18/sub1.mp4','Royal Navy submarine (archive) · Royal Navy'],sub2:['foot/nb18/sub2.mp4','Royal Navy submarine (archive) · Royal Navy'],sub3:['foot/nb18/sub3.mp4','Royal Navy submarine (archive) · Royal Navy'],
 lav1:['foot/nb18/lav1.mp4','Sergey Lavrov, Doha Forum, 5 Dec 2026 · Russian MFA'],kal1:['foot/nb18/kal1.mp4','Kaja Kallas, Brussels · European Commission AV'],
 epc1:['foot/nb18/epc1.mp4','European Political Community summit, Dublin, Nov 2026 · European Commission AV'],epc2:['foot/nb18/epc2.mp4','European Political Community summit, Dublin, Nov 2026 · European Commission AV'],
 env1:['foot/nb18/env1.mp4','Putin meets U.S. envoys Witkoff and Kushner, Kremlin (earlier meeting) · Kremlin'],env2:['foot/nb18/env2.mp4','Putin meets U.S. envoys, Kremlin (earlier meeting) · Kremlin'],env3:['foot/nb18/env3.mp4','Putin meets U.S. envoys, Kremlin (earlier meeting) · Kremlin'],
 rn1:['foot/nb18/rn1.mp4','HMS Queen Elizabeth, Nov 2026 · Royal Navy'],rn2:['foot/nb18/rn2.mp4','HMS Queen Elizabeth, strike drones, Nov 2026 · Royal Navy'],
});
Object.assign(V,{bt1:['foot/nb18/bt1.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],bt2:['foot/nb18/bt2.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],bt3:['foot/nb18/bt3.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],bt4:['foot/nb18/bt4.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],bt5:['foot/nb18/bt5.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],bt6:['foot/nb18/bt6.mp4',"Bundestag public hearing of Germany's intelligence chiefs · Deutscher Bundestag"],esa1:['foot/nb18/esa1.mp4','ESA mission control, Darmstadt (2023 archive) · illustrative · ESA'],esa2:['foot/nb18/esa2.mp4','ESA mission control, Darmstadt (2023 archive) · illustrative · ESA'],esa3:['foot/nb18/esa3.mp4','ESA mission control, Darmstadt (2023 archive) · illustrative · ESA'],esa4:['foot/nb18/esa4.mp4','ESA mission control, Darmstadt (2023 archive) · illustrative · ESA'],cyb1:['foot/nb18/cyb1.mp4','NATO Locked Shields cyber defence exercise (2018 archive) · illustrative · NATO / DVIDS'],cyb2:['foot/nb18/cyb2.mp4','NATO Locked Shields cyber defence exercise (2018 archive) · illustrative · NATO / DVIDS'],cyb3:['foot/nb18/cyb3.mp4','NATO Locked Shields cyber defence exercise (2018 archive) · illustrative · NATO / DVIDS'],c32f:['foot/nb18/c32f.mp4','U.S. Air Force C-32 (Boeing 757) in flight (2018 archive) · illustrative · DVIDS'],crim3:['foot/nb18/crim3.mp4','Crimea Platform parliamentary summit, London, Dec 2026 · European Commission AV'],env4:['foot/nb18/env4.mp4','Putin meets U.S. envoys Witkoff and Kushner, Kremlin (earlier meeting) · Kremlin'],env5:['foot/nb18/env5.mp4','Putin meets U.S. envoys, Kremlin (earlier meeting) · Kremlin'],env6:['foot/nb18/env6.mp4','Putin meets U.S. envoys, Kremlin (earlier meeting) · Kremlin']});
Object.assign(V,{c17a:['foot/nb18/c17a.mp4','U.S. Air Force C-17, Ceiba, Puerto Rico (Oct 2025) · illustrative · DVIDS']});
Object.assign(V,{ad2:['foot/nb18/ad2.mp4','Ukrainian Air Force mobile fire group (Sep 2026) · Ukrainian Air Force'],rad2:['foot/nb18/rad2.mp4','Ukrainian Air Force Su-27 (Nov 2026) · Ukrainian Air Force']});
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
 planeTop(x,y,ang,o.size?o.size*.42:78,t);}
function planeTop(x,y,ang,L,t){ctx.save();ctx.translate(x,y);
 const g=ctx.createRadialGradient(0,0,0,0,0,L*.9);g.addColorStop(0,'rgba(255,200,80,.35)');g.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,L*.9,0,7);ctx.fill();
 const pr2=(t*1.2)%1;ctx.strokeStyle=`rgba(255,210,120,${.6*(1-pr2)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,L*(.45+pr2*.7),0,7);ctx.stroke();
 ctx.rotate(ang);const u=L/100;ctx.scale(u,u);
 ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=14;ctx.shadowOffsetX=6;ctx.shadowOffsetY=10;
 ctx.fillStyle='#f4f6f8';ctx.beginPath();
 // fuselage nose at +x
 ctx.moveTo(50,0);ctx.bezierCurveTo(48,-4,42,-6,34,-6);ctx.lineTo(-40,-5);ctx.lineTo(-50,-2);ctx.lineTo(-50,2);ctx.lineTo(-40,5);ctx.lineTo(34,6);ctx.bezierCurveTo(42,6,48,4,50,0);ctx.fill();
 // wings
 ctx.beginPath();ctx.moveTo(12,-5);ctx.lineTo(-14,-46);ctx.lineTo(-22,-46);ctx.lineTo(-10,-5);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(12,5);ctx.lineTo(-14,46);ctx.lineTo(-22,46);ctx.lineTo(-10,5);ctx.closePath();ctx.fill();
 // tail
 ctx.beginPath();ctx.moveTo(-34,-4);ctx.lineTo(-47,-18);ctx.lineTo(-52,-18);ctx.lineTo(-46,-3);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(-34,4);ctx.lineTo(-47,18);ctx.lineTo(-52,18);ctx.lineTo(-46,3);ctx.closePath();ctx.fill();
 ctx.shadowColor='transparent';ctx.fillStyle='#9aa3ad';
 [[-2,-20],[-2,20]].forEach(([ex,ey])=>{ctx.fillRect(ex-3,ey-3.5,12,7);});
 ctx.fillStyle='#1f4e9c';ctx.fillRect(-30,-1.2,62,2.4);
 ctx.restore();}
function deltaTop(x,y,ang,L,t){ctx.save();ctx.translate(x,y);ctx.rotate(ang);
 ctx.globalCompositeOperation='lighter';const fl=L*(.55+.15*Math.sin(t*45+x));const g=ctx.createRadialGradient(-L*.5,0,0,-L*.5,0,fl);g.addColorStop(0,'rgba(255,230,160,.95)');g.addColorStop(.4,'rgba(255,120,40,.6)');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(-L*.5,0,fl,0,7);ctx.fill();
 ctx.globalCompositeOperation='source-over';ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=8;ctx.shadowOffsetX=3;ctx.shadowOffsetY=5;
 const gb=ctx.createLinearGradient(0,-L*.5,0,L*.5);gb.addColorStop(0,'#8a9098');gb.addColorStop(.5,'#d4d8de');gb.addColorStop(1,'#6c727a');ctx.fillStyle=gb;
 ctx.beginPath();ctx.moveTo(L*.55,0);ctx.lineTo(-L*.35,-L*.52);ctx.lineTo(-L*.45,-L*.48);ctx.lineTo(-L*.3,0);ctx.lineTo(-L*.45,L*.48);ctx.lineTo(-L*.35,L*.52);ctx.closePath();ctx.fill();
 ctx.shadowColor='transparent';ctx.fillStyle='#4b5058';ctx.fillRect(-L*.48,-L*.07,L*.9,L*.14);ctx.fillStyle='rgba(255,80,60,.9)';ctx.fillRect(-L*.4,-L*.54,L*.1,L*.06);ctx.fillRect(-L*.4,L*.48,L*.1,L*.06);
 ctx.restore();}
function dronesJ(from,to,t,t0,n,o={}){for(let i=0;i<n;i++){const off=(i-(n-1)/2)*(o.sp||.35);strike([from[0]+off,from[1]-off*.4],[to[0]+off*.08,to[1]+off*.05],t,t0+i*(o.gap||.35),o.dur||2.2,{png:'geran3',L:o.L||130,bend:o.bend??.12,col:o.col||C.red,intercept:o.intercept,stop:o.stop});}}
const RT=[P5.ric,P5.lon,P5.riga,P5.vnu];
// ---------------- HOOK ----------------
// ======================= NB19: 50,000 North Korean troops · Germany revives Army Air Defence · UK Storm Shadow =======================
const P6={pyo:[125.75,39.02],vla:[131.9,43.1],kur:[36.19,51.73],mos:[37.62,55.75],lun:[10.41,53.25],ber:[13.40,52.52],lon:[-0.13,51.50],kyiv:[30.52,50.45],par:[2.35,48.86],con:[28.65,44.17],teh:[51.39,35.69],rze:[22.0,50.04],vil:[25.28,54.69],bel:[27.56,53.9]};
const NK=[P6.pyo,P6.vla,P6.mos,P6.kur];
function troopArrow(a,b,t,t0,col,o={}){bline(gc(a,b,40),t,t0,col,{w:o.w||7,dur:o.dur||1.6,dash:o.dash});}
// recap tag helper for close
// ---------------- HOOK ----------------
F('Volodymyr Zelenskyi just issued one','k1','Zelensky speaking, Dec 2026 (president.gov.ua)');
S('claiming Russia plans to bring in',[95,50,2.9,3.1],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});hl('804',t,s.t0-1,C.cyan,'',{fa:.3});troopArrow(P6.pyo,P6.kur,t,s.t0+.3,C.red,{dur:2.2});site(P6.pyo,'NORTH KOREA','',t,s.t0+.2,{col:C.red,dx:-320,dy:90});chip('50,000 MORE TROOPS?',0,330,t,s.t0+1.6,C.red);},{zin:0,sx:[[0,'whoosh_long',-20]],track:{stops:[P6.pyo,P6.kur],d0:.3,dur:2.2,z0:4.3,z1:3.5,out:.5,push:.1}});
F('And when he asked who those','k6','NATO / Polish jets scrambling');
F('Hours earlier, in northern Germany,','d1','Lüneburg ceremony 7 Dec (Bundeswehr)');
F('years after Germany abolished its','d1b','Lüneburg parade / vehicles');
F('With its top general warning that','d5','Drones in the air / counter-drone training');
F('And in London, British Prime Minister','u1','Burnham–Zelensky meeting 7 Dec');
F('and announced a fresh package of','u2','RAF Typhoon with Storm Shadow');
F('set to begin arriving in Ukraine','u3','Ukrainian Su-24 with Storm Shadow (archive)');
F('By the end of this video,','k8','Ukrainian Air Force F-16');
F('and the key intelligence twist from','k4','HUR official');
F('You\'ll know why Germany revived a','d2','Ozelot / Stinger');
F('and the exact counter-drone weapons Berlin','d3','Skyranger 30 firing');
F('And you\'ll know why Britain\'s January','u2b','Storm Shadow / RAF');
F('goes deeper than a single arms','u6','Ukrainian missile production');
F('These Ukrainian claims remain unconfirmed by','k5','Kremlin exterior');
F('while the German and British moves','e1','Action B-roll');
// ---------------- PART 1 — NORTH KOREA ----------------
F('Let\'s start with the North Korea','k2','Putin–Kim archive (kremlin.ru)',(t,l,s)=>tag('1 · NORTH KOREA',t,s.t0,C.amber));
F('In excerpts from a meeting with','k1b','Zelensky meeting journalists');
S('claimed Russia previously trained 10,000 North',[100,48,2.9,3.05],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});troopArrow(P6.pyo,P6.kur,t,s.t0+.2,C.red,{dur:1.8});chip('10,000 TRAINED IN RUSSIA',0,330,t,s.t0+.5,C.red);if(t>s.t0+3.2)troopArrow(P6.kur,P6.pyo,t,s.t0+3.2,C.cyan,{dur:1.8,dash:[14,10]});if(t>s.t0+3.4)chip('… NOW BACK HOME',0,250,t,s.t0+3.4,C.cyan);});
S('Then he dropped the headline number.',[30,50,4,4],(t,l,s)=>stmt('img_ss_nk50k','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'LB.UA · 8 DEC 2026'}));
F('Here is the context you need','k5b','Kremlin');
F('Neither Russia nor North Korea has','k2b','Putin–Kim archive');
S('Even more interesting, on November 26,',[30,50,4,4],(t,l,s)=>stmt('img_ss_hur',null,null,'','',t,s,C.amber,{src:'KYIV INDEPENDENT · 26 NOV 2026'}));
F('So Zelenskyi\'s warning may reflect Moscow\'s','k3','North Korean troops in Russia (archive)');
F('Still, his message targeted NATO capitals','k6b','NATO jets / air defence');
S('There are no red lines anymore,',[30,50,4,4],(t,l,s)=>stmt('img_ss_redlines','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'UNN · 8 DEC 2026'}));
S('Romania, Poland, Germany, Denmark, and Belgium.',[18,52,4.6,4.75],(t,l,s)=>{['642','616','276','208','056'].forEach((c,i)=>hl(c,t,s.t0+i*.35,C.amber,'',{fa:.55}));hl('643',t,s.t0-1,C.red,'',{fa:.2});hl('112',t,s.t0-1,C.red,'',{fa:.15});
 [[P6.bel,[21,52.2]],[[31,47.5],[26.5,45.4]],[P6.bel,[12,54.5]],[P6.bel,[11,55.6]],[P6.bel,[4.6,50.9]]].forEach(([a,b],i)=>strike(a,b,t,s.t0+.3+i*.35,2.4,{png:'geran3',L:60,bend:.1,col:C.red,noHit:true}));
 chip('DRONE INCURSIONS',0,330,t,s.t0+1.2,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Plus strikes on ships near Romania,',[40,44,3.9,4.05],(t,l,s)=>{hl('642',t,s.t0-1,C.amber,'',{fa:.5});hl('364',t,s.t0+.8,C.amber,'',{fa:.45});hl('643',t,s.t0-1,C.red,'',{fa:.2});
 site(P6.con,'ROMANIA · SHIPS HIT','',t,s.t0+.2,{col:C.red,dx:-280,dy:120});ping(P6.con,t,s.t0+.4,C.red);troopArrow(P6.mos,P6.teh,t,s.t0+1.2,C.red,{dur:1.6,w:6});site(P6.teh,'IRAN','Russian weapons',t,s.t0+2.4,{col:C.amber,dx:140,dy:60});chip('+ CYBERATTACKS ACROSS EUROPE',0,330,t,s.t0+3.4,C.red);});
F('Meanwhile, Ukraine\'s skies remain strained.','k8b','F-16 takeoff');
F('said Kiev\'s older F-16s intercept roughly','k8c','F-16 in flight');
S('with one unit downing over 600',[30,50,4,4],(t,l,s)=>stmt('img_ss_f16',null,null,'','',t,s,C.cyan,{src:'MILITARNYI · 29 SEP 2026'}));
F('Yet, Kiev still lacks enough jets','k8d','F-16 / air defence at night');
F('So that\'s the first answer.','k3b','North Korean troops archive');
F('If you haven\'t subscribed yet, hit','e1b','Action B-roll',(t,l,s)=>chip('SUBSCRIBE FOR THE UPDATE',0,330,t,s.t0+.3,C.red));
// ---------------- PART 2 — GERMANY ----------------
F('While Zelenskyi warns Europe that red','d1c','Bundeswehr ceremony',(t,l,s)=>tag('2 · GERMANY\'S AIR SHIELD',t,s.t0,C.amber));
S('Back in 2012, during a quieter',[10.4,51.2,5.6,5.8],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.5});chip('2012: ARMY AIR DEFENCE DISBANDED',0,330,t,s.t0+.4,C.red);},{sx:[[0,'whoosh_long',-20]]});
F('assuming ground troops wouldn\'t need dedicated','d5b','Bundeswehr archive');
S('This week, at the Theodore-Kirner barracks',[10.41,53.25,7.0,7.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.1});site(P6.lun,'LÜNEBURG','Theodor-Körner barracks · 7 Dec',t,s.t0+.3,{col:C.amber,dx:160,dy:-110});ping(P6.lun,t,s.t0+.5,C.amber);chip('2026: BRANCH REVIVED',0,330,t,s.t0+1.4,C.cyan);});
F('Berlin officially reversed that decision.','d1d','Ceremony / flags');
F('With Defense Minister Boris Pistorius and','d1e','Pistorius & Breuer at ceremony');
F('counter-drone battery.','d5c','Counter-drone battery');
F('Pistorius stated bluntly that the security','d1f','Pistorius speaking');
S('General Breuer explained the urgency.',[30,50,4,4],(t,l,s)=>stmt('img_ss_breuer','ph_breuer','flag_de','GEN. CARSTEN BREUER','CHIEF OF DEFENCE, GERMANY',t,s,C.amber,{src:'SOLDAT & TECHNIK · 8 DEC 2026'}));
F('To restart immediately, the German army','d2b','Ozelot driving');
F('a tracked carrier armed with Stinger','d2c','Stinger launch');
F('That is only the first layer.','d3b','Skyranger 30');
F('anti-aircraft gun tank and mobile IRIS-T','d4','IRIS-T launch');
F('with Rheinmetall unveiling a tracked IRIS-T','d4b','IRIS-T vehicle');
F('Longer term, Berlin aims to build','d5d','Bundeswehr armour');
F('So that\'s the second answer.','d3c','Skyranger firing');
F('Germany is rebuilding it from the','d2d','Ozelot');
// ---------------- PART 3 — BRITAIN ----------------
F('And if Germany is building a','u2c','RAF Typhoon',(t,l,s)=>tag('3 · BRITAIN\'S STORM SHADOW',t,s.t0,C.amber));
F('During Zelensky\'s visit to London for','u1b','Burnham–Zelensky');
S('British Prime Minister Andy Burnham announced a',[30,50,4,4],(t,l,s)=>stmt('img_ss_storm','ph_burnham','flag_gb','ANDY BURNHAM','PRIME MINISTER, UK',t,s,C.cyan,{src:'RTÉ · 7 DEC 2026'}));
F('Air-launched storm shadow missiles hit high-value','u3b','Su-24 / Storm Shadow');
S('Britain first sent them in 2023,',[16,51,4.2,4.4],(t,l,s)=>{hl('826',t,s.t0-1,C.cyan,'',{fa:.5});hl('804',t,s.t0-1,C.cyan,'',{fa:.35});bline(gc(P6.lon,P6.kyiv,40),t,s.t0+.2,C.cyan,{w:6,dur:1.4,dash:[14,10]});
 vstack([['2023 · FIRST DELIVERY',C.cyan,0,s.t0+.6],['NOV 2025 · NEW BATCH',C.cyan,0,s.t0+1.8],['JAN 2027 · NEXT PACKAGE',C.amber,0,s.t0+3.0]],t,H-300,70);},{sx:[[0,'whoosh_long',-20]]});
S('and has committed roughly £35 billion,',[30,50,4,4],(t,l,s)=>stmt('img_ss_ukdata',null,null,'','',t,s,C.cyan,{src:'GOV.UK · NOV 2026'}));
F('The financial runway extends well into','u5','Westminster / Treasury');
S('British Finance Minister John Healy has',[30,50,4,4],(t,l,s)=>stmt('img_ss_10bn',null,null,'','',t,s,C.cyan,{src:'KYIV INDEPENDENT · 28 OCT 2026'}));
F('There is also a quieter detail.','u6b','Missile production');
S('London approved sharing classified technical data',[14,50.5,4.6,4.8],(t,l,s)=>{hl('826',t,s.t0-1,C.cyan,'',{fa:.5});hl('250',t,s.t0-1,C.cyan,'',{fa:.4});hl('804',t,s.t0-1,C.amber,'',{fa:.4});
 bline(gc(P6.lon,P6.kyiv,40),t,s.t0+.3,C.cyan,{w:5,dur:1.4,dash:[10,8]});bline(gc(P6.par,P6.kyiv,40),t,s.t0+.8,C.cyan,{w:5,dur:1.4,dash:[10,8]});site(P6.kyiv,'UKRAINE','local missile assembly',t,s.t0+1.8,{col:C.amber,dx:120,dy:-110});chip('STORM SHADOW / SCALP TECH DATA',0,330,t,s.t0+.6,C.cyan);});
F('In other words, January\'s deliveries keep','u3c','Su-24 takeoff');
F('In London, Zelensky rejected recognizing Russia\'s','u1c','Zelensky in London');
F('So that\'s the third answer.','u2d','Storm Shadow');
// ---------------- CLOSE ----------------
F('So let\'s close the loops.','e1c','Action B-roll',null);
S('What did Zelensky warn about North',[100,48,2.9,3.0],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});troopArrow(P6.pyo,P6.kur,t,s.t0+.2,C.red,{dur:1.8,dash:[14,10]});chip('50,000 MORE? UNCONFIRMED',0,330,t,s.t0+.6,C.red);},{sx:[[0,'whoosh_long',-20]]});
F('What did Germany reverse?','d2e','Ozelot / Skyranger');
F('And what did Britain lock in?','u2e','Storm Shadow');
F('So what happens next?','e1d','Action B-roll');
F('Most likely, European capitals accelerate military','d3d','Skyranger');
F('Possible. Moscow and Pyongyang resolve their','k2c','Putin–Kim archive');
F('The wildcard, Ukrainian and French efforts','u6c','Missile production');
F('Three signals to watch.','e1e','Action B-roll');
S('One, Pyongyang\'s next move.',[128,40,5.0,5.2],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('410',t,s.t0-1,C.cyan,'',{fa:.4});ping(P6.pyo,t,s.t0+.3,C.red);tag('1 · PYONGYANG\'S NEXT MOVE',t,s.t0,C.amber);});
S('Two, January\'s strike map.',[38,51,4.7,4.9],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.35});hl('643',t,s.t0-1,C.red,'',{fa:.2});[[[33.5,48.8],[39.5,51.6]],[[35,47.6],[40.5,48.4]],[[32,50.2],[36.5,53.4]]].forEach(([a,b],i)=>strike(a,b,t,s.t0+.4+i*.5,2.2,{L:80,bend:.1,col:C.amber}));tag('2 · JANUARY\'S STRIKE MAP',t,s.t0,C.amber);});
F('Three, Germany\'s rollout pace.','d3e','Skyranger / IRIS-T',(t,l,s)=>tag('3 · GERMANY\'S ROLLOUT PACE',t,s.t0,C.amber));
F('A warning over 50,000 North Korean','k8e','F-16 / air defence');
F('No matter what diplomats say about','e1f','Action B-roll');
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
