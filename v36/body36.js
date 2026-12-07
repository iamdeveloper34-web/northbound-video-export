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
B('A US government Boeing 757','c32a',0,(t,l,s)=>{dim(.08);},{zm:[540,440,1.45,.2,3.6],mkz:(t,l,s)=>mk(t,s,[[0,268,290,400,220],[1,348,282,400,220],[2,360,330,400,220],[3,380,362,400,220],[4,388,362,400,220],[5,392,362,400,220]],'BOEING 757 · C-32A',{from:.6,col:C.amber})});
S('stopped in London and Riga',[-20,52,2.6,2.75,25,55],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});route(RT,t,s.t0+.2,3.4);site(P5.vnu,'MOSCOW','',t,s.t0+3.3,{col:C.red,dx:150,dy:-80});},{zin:0,sx:[[0,'whoosh_long',-20]],track:{stops:RT,d0:.2,dur:3.4,z0:3.5,z1:3.9,out:.9}});
S('It stayed on the ground for',[37.29,55.60,9.6,9.9],(t,l,s)=>{{const q=pr(P5.vnu);ctx.save();ctx.globalAlpha=A(t,s.t0+.1,.4);planeTop(q[0],q[1],-.35,95,t);ctx.restore();}site(P5.vnu,'VNUKOVO AIRPORT','Moscow',t,s.t0+.2,{col:C.red,dx:-240,dy:-110});chip('~1 HOUR ON THE GROUND',0,330,t,s.t0+1,C.amber);});
B('Neither Washington nor the Kremlin will','env1',0,(t,l,s)=>{dim(.08);});
B('Hours later, a German investigation','bt1',0,(t,l,s)=>{dim(.08);});
B('The same government, long cautious','bt2',0,(t,l,s)=>{dim(.08);});
B('is preparing to let its foreign','esa1',0,(t,l,s)=>{dim(.08);});
B('And in London, Volodymyr Zelensky','crim1',0,(t,l,s)=>{dim(.08);});
B('before aiming a sharp question','lav1',0,(t,l,s)=>{dim(.08);});
B('By the end of this video,','night1',0,(t,l,s)=>{dim(.08);});
B('You\'ll know how a new German','bt3',0,(t,l,s)=>{dim(.08);});
B('and why it matters as jet-powered','ad2',0,(t,l,s)=>{dim(.08);});
B('And you\'ll know why Zelensky is','sub1',0,(t,l,s)=>{dim(.08);});
B('Some of these moves come from','ops1',0,(t,l,s)=>{dim(.08);});
// ---------------- PART 1: THE PLANE ----------------
B('Let\'s start with the plane in','land',0,(t,l,s)=>{dim(.08);tag('1 · THE PLANE IN MOSCOW',t,s.t0,C.amber);});
S('According to flight tracking data',[-77.32,37.51,5.3,5.8],(t,l,s)=>{if(t>s.t0+.6){ctx.save();ctx.globalAlpha=A(t,s.t0+.6,.4);const q=pr(P5.ric);planeTop(q[0],q[1],-.55,74,t);ctx.restore();}site(P5.ric,'RICHMOND, VIRGINIA','5 Dec · N874TW',t,s.t0+.3,{col:C.cyan,dx:160,dy:-100});},{sx:[[0,'whoosh_long',-20]]});
S('It stopped at London\'s Luton Airport,',[-10,54,3.6,3.75,12,55],(t,l,s)=>{route([P5.ric,P5.lon,P5.riga],t,s.t0-.2,3.2);site(P5.lon,'LONDON LUTON','',t,s.t0+1.4,{col:C.white,dx:-220,dy:-90});site(P5.riga,'RIGA, LATVIA','',t,s.t0+3,{col:C.white,dx:150,dy:-90});},{zin:0,track:{stops:[P5.ric,P5.lon,P5.riga],d0:-.2,dur:3.2,z0:3.6,z1:4.6,out:.9}});
S('On the evening of December 6th,',[31,56.2,5.6,5.9],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('428',t,s.t0-1,C.cyan,'',{fa:.4});route([P5.riga,P5.vnu],t,s.t0+.3,2.6);site(P5.riga,'RIGA','',t,s.t0-1,{col:C.white,dx:-160,dy:-80});site(P5.vnu,'VNUKOVO','government terminal',t,s.t0+2.6,{col:C.red,dx:150,dy:-90});},{track:{stops:[P5.riga,P5.vnu],d0:.3,dur:2.6,z0:5.3,z1:6.1,out:.25}});
B('It didn\'t stay for a summit','taxi',0,(t,l,s)=>{dim(.08);});
S('It sat on the tarmac for',[31,56.2,5.6,5.8],(t,l,s)=>{route([P5.riga,P5.vnu],t,s.t0-3,.1,C.amber,{hide:true});route([P5.vnu,P5.riga],t,s.t0+1.2,2.2,C.red,{dash:[14,10]});site(P5.vnu,'MOSCOW','',t,s.t0-1,{col:C.red,dx:150,dy:-90});chip('~1 HOUR · THEN BACK WEST',0,330,t,s.t0+.3,C.amber);},{track:{stops:[P5.vnu,P5.riga],d0:1.2,dur:2.2,z0:6.0,z1:5.5,out:.25}});
B('No briefing followed.','env2',0,(t,l,s)=>{dim(.08);});
B('Look closely at which plane this','c32w',0,(t,l,s)=>{dim(.08);},{zm:[960,640,1.12,.2,6],mkz:(t,l,s)=>mk(t,s,[[0,120,470,1660,400]],'BOEING 757 · SAME AIRCRAFT TYPE',{from:.5,col:C.amber})});
S('According to Russian outlets RBC and',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_maduro',null,null,'','',t,s,C.amber,{src:'CBNC · CITING AVIATION TRACKERS'}));
B('Special forces captured them in January.','fbi2',0,(t,l,s)=>{dim(.08);});
B('The timing stands out for two','env3',0,(t,l,s)=>{dim(.08);});
S('And Ukrainian intelligence chief Kirilo Budinov',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_budanov','ph_budanov','flag_ua','KYRYLO BUDANOV','HEAD OF ZELENSKY\'S OFFICE',t,s,C.cyan,{src:'THE KYIV INDEPENDENT'}));
B('So that\'s the first answer.','stair',0,(t,l,s)=>{dim(.08);});
B('Justice Department jet made an unannounced','c32f',0,(t,l,s)=>{dim(.08);});
B('And silence from both capitals','env1',4,(t,l,s)=>{dim(.08);});
B('If you haven\'t subscribed yet, hit','riga1',0,(t,l,s)=>{dim(.08);chip('SUBSCRIBE FOR THE UPDATE',0,330,t,s.t0+.3,C.red);});
// ---------------- PART 2: BND ----------------
B('While Washington keeps a mystery channel','c32f',6,(t,l,s)=>{dim(.08);tag('2 · GERMANY\'S SPY AGENCY',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Europe\'s biggest power is moving','bt4',0,(t,l,s)=>{dim(.08);});
B('For most of this war, Germany','bt5',0,(t,l,s)=>{dim(.08);});
S('German agencies could only track Russian',[34,50,4.7,4.9],(t,l,s)=>{hl('804',t,s.t0,C.cyan,'',{fa:.35});hl('643',t,s.t0+.6,C.red,'',{fa:.25});hl('276',t,s.t0-1,C.amber,'',{fa:.5});chip('OLD LIMIT: OCCUPIED UKRAINE ONLY',0,330,t,s.t0+1.2,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('According to an investigation published Monday',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_bnd',null,null,'','',t,s,C.cyan,{src:'MEDUZA · CITING WDR / TAGESSCHAU'}));
S('Under a new law taking effect',[30,52,4.4,4.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.5});hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('804',t,s.t0-1,C.cyan,'',{fa:.3});
 [[44,54.5],[39.5,56.5],[46,51.5]].forEach((p,i)=>{bline([P5.ber,p],t,s.t0+.8+i*.35,C.amber,{w:4,dur:1.2,dash:[10,8]});ping(p,t,s.t0+2+i*.35,C.red);});chip('FROM 1 JAN 2027: TARGETS INSIDE RUSSIA',0,330,t,s.t0+2.2,C.red);const sp=IMG['flagw_sat2'];if(sp){const u=A(t,s.t0+.2,.5),w=340,h=w*sp.height/sp.width;ctx.save();ctx.globalAlpha=u;ctx.translate(W*.62-60*(1-eo(A(t,s.t0,3))),H*.17);ctx.drawImage(sp,-w/2,-h/2,w,h);ctx.restore();}});
B('WDR reports the BND has already','esa2',0,(t,l,s)=>{dim(.08);});
B('It goes beyond sharing data','cyb1',0,(t,l,s)=>{dim(.08);});
B('The report says the agency is','cyb2',0,(t,l,s)=>{dim(.08);});
B('It is intelligence and technical assistance,','bt2',5,(t,l,s)=>{dim(.08);});
S('Still, BND chief Martin Yeager has',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_jager','ph_jager','flag_de','MARTIN JÄGER','PRESIDENT, BND',t,s,C.amber,{src:'KYIV POST'}));
B('Why now?','rad2',0,(t,l,s)=>{dim(.08);});
S('Overnight from Sunday into Monday, Russia',[34,48.8,5.4,5.6],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});dronesJ([40.5,48.5],P5.khar,t,s.t0+.2,6,{dur:2.6,intercept:true,stop:.85});dronesJ([38.5,46.2],P5.kryv,t,s.t0+.6,5,{dur:2.8,intercept:true,stop:.85});
 vstack([['114 DRONES',C.red,0,s.t0+.6],['78 JET-POWERED',C.amber,0,s.t0+3.6]],t,H-250,80);},{sx:[[0,'whoosh_long',-20]]});
S('Air defenses downed 88, including',[34,48.8,5.4,5.5],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});counter(88,W/2,H/2+20,t,s.t0+.2,s.t0+1.6,{size:150,color:C.cyan});txt('OF 114 SHOT DOWN',W/2,H/2+100,{size:40,align:'center',ls:4,a:A(t,s.t0+1,.3)});});
S('But strikes still hit 19 locations.',[35,48.9,6.0,6.2],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});[[P5.khar,'KHARKIV'],[P5.izium,'IZIUM'],[P5.kryv,'KRYVYI RIH']].forEach(([p,n],i)=>site(p,n,'',t,s.t0+.3+i*.5,{col:C.red,dx:i==1?160:-200,dy:i==2?90:-90}));chip('19 LOCATIONS HIT',0,330,t,s.t0+1.6,C.red);});
S('Over 24 hours, Russian attacks killed',[36.6,49.4,7.0,7.3],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.25});site(P5.izium,'IZIUM','Kharkiv region',t,s.t0+.3,{col:C.red,dx:200,dy:-110});ping(P5.izium,t,s.t0+.6,C.red);vstack([['7 CIVILIANS KILLED',C.red,0,s.t0+.8],['47 INJURED',C.amber,0,s.t0+1.8]],t,H-250,80);});
S('Meanwhile, Ukraine\'s own deep strike',[36,51,4.6,4.8],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.35});hl('643',t,s.t0-1,C.red,'',{fa:.2});[[[33.5,50.8],[40.5,54.8]],[[35,49.6],[42.5,52.2]],[[36.5,48.3],[44.5,50.6]]].forEach(([a,b],i)=>bline([a,b],t,s.t0+.4+i*.3,C.cyan,{w:5,dur:1.4,dash:[12,9]}));chip('UPGRADED RUTA MISSILES · EXPECTED BY YEAR-END',0,330,t,s.t0+1.6,C.cyan);});
B('Pairing longer-range Ukrainian weapons with','cyb3',0,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','bt1',6,(t,l,s)=>{dim(.08);});
B('Starting January 1st, Germany\'s spy','esa3',0,(t,l,s)=>{dim(.08);});
S('hunting military targets inside Russia',[30,52,4.4,4.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.5});hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('804',t,s.t0-1,C.cyan,'',{fa:.3});[[44,54.5],[39.5,56.5],[46,51.5]].forEach((p,i)=>{bline([P5.ber,p],t,s.t0+.3+i*.3,C.amber,{w:4,dur:1.1,dash:[10,8]});ping(p,t,s.t0+1.3+i*.3,C.red);});});
// ---------------- PART 3: LONDON ----------------
B('If Germany\'s move shows Europe bracing','west1',0,(t,l,s)=>{dim(.08);tag('3 · LONDON',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Visiting Britain for a parliamentary summit',[16,51,4.2,5.0,-3,54.5],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.4});hl('826',t,s.t0+.6,C.cyan,'',{fa:.5});bline(gc(P5.kyiv,P5.lnd),t,s.t0+.3,C.cyan,{w:6,dur:2.2});site(P5.lnd,'LONDON','Crimea summit · Downing Street',t,s.t0+2.2,{col:C.cyan,dx:120,dy:-150});const sb=IMG['flagw_sub'];if(sb&&t>s.t0+3.2){const u=eio(A(t,s.t0+3.2,Math.max(4,s.t1-s.t0-3.4)));const ll=[-16+5.5*u,55.3+1*u];const [x,y]=pr(ll),w=200,h=w*sb.height/sb.width;ctx.save();ctx.globalAlpha=A(t,s.t0+3.2,.6);
 for(let k=0;k<5;k++){const ph=((t*.6+k/5)%1);ctx.strokeStyle=`rgba(200,230,255,${.35*(1-ph)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x-w*.45-ph*90,y+h*.25,10+ph*40,4+ph*12,0,0,7);ctx.stroke();}
 const bob=Math.sin(t*1.6)*3;ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=12;ctx.drawImage(sb,x-w/2,y-h/2+bob,w,h);ctx.restore();chip('NUCLEAR UMBRELLA?',0,330,t,s.t0+3.4,C.amber);}},{sx:[[0,'whoosh_long',-20]]});
S('Nobody in Ukraine now trusts in',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_umbrella','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'HROMADSKE · CITING THE TELEGRAPH'}));
B('Without concrete deterrence, he warned,','tri1',0,(t,l,s)=>{dim(.08);chip('UK TRIDENT TEST LAUNCH · 2012 ARCHIVE',0,330,t,s.t0+.3,C.amber);});
B('Why is Zelensky leaning so hard','crim2',0,(t,l,s)=>{dim(.08);});
S('Zelensky confirmed Ukraine still hasn\'t been',[-40,40,2.4,2.55,-80,27],(t,l,s)=>{site(P5.mia,'G20 · MIAMI','14–15 Dec',t,s.t0+1.6,{col:C.amber,dx:180,dy:-100});},{zin:0});
S('While Vladimir Putin was invited, even',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_boss','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','NEWSMAX INTERVIEW',t,s,C.amber,{src:'KYIV POST'}));
B('That friction isn\'t just between','epc2',0,(t,l,s)=>{dim(.08);});
S('According to Politico, European governments drafted',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_snapback',null,null,'','',t,s,C.cyan,{src:'KYIV INDEPENDENT · CITING POLITICO'}));
B('Meanwhile, EU foreign policy chief','kal1',0,(t,l,s)=>{dim(.08);});
B('sharpened the split on the British','epc1',0,(t,l,s)=>{dim(.08);});
B('Reacting to an interview where','env4',0,(t,l,s)=>{dim(.08);});
S('Kallis pointed back to Georgia in',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_kallas','ph_kallas','flag_eu','KAJA KALLAS','EU FOREIGN POLICY CHIEF',t,s,C.cyan,{src:'REUTERS VIA KFGO'}));
B('So that\'s the third answer.','west2',0,(t,l,s)=>{dim(.08);});
B('Left off the Miami G20 list','crim1',9,(t,l,s)=>{dim(.08);});
// ---------------- CLOSE + NEXT ----------------
B('So let\'s close the loops.','c32b',0,(t,l,s)=>{dim(.1);},{sx:[[0,'whoosh_long',-20]]});
S('Flight trackers caught a high-profile US',[-20,52,2.6,2.75,25,55],(t,l,s)=>{route(RT,t,s.t0+.1,3.0);},{zin:0,track:{stops:RT,d0:.1,dur:3.0,z0:3.5,z1:3.9,out:.9}});
B('According to WDR, Germany\'s new law','bt5',6,(t,l,s)=>{dim(.08);});
B('lets the BND share target','esa4',0,(t,l,s)=>{dim(.08);});
B('And Zelensky is pushing for Britain\'s','sub3',0,(t,l,s)=>{dim(.08);});
B('because Kiev no longer trusts paper','crim3',0,(t,l,s)=>{dim(.08);});
B('especially with Europe and Washington','epc2',3,(t,l,s)=>{dim(.08);});
B('So what happens next?','riga2',0,(t,l,s)=>{dim(.08);});
S('Washington probes Moscow through quiet back',[10,50,2.9,3.05],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.22});hl('276',t,s.t0+1.4,C.amber,'',{fa:.5});hl('826',t,s.t0+1.6,C.amber,'',{fa:.5});hl('804',t,s.t0+1.8,C.cyan,'',{fa:.4});
 route([P5.wdc,P5.vnu],t,s.t0+.2,2,C.white,{dash:[12,10],hide:true});bline([P5.ber,P5.kyiv],t,s.t0+2,C.amber,{w:6,dur:1});bline([P5.lnd,P5.kyiv],t,s.t0+2.3,C.amber,{w:6,dur:1});chip('TWO TRACKS',0,330,t,s.t0+2.8,C.amber);});
B('Possible, that one-hour Justice Department','tarm',0,(t,l,s)=>{dim(.08);});
B('The wild card, Moscow reacts aggressively','env5',0,(t,l,s)=>{dim(.08);});
B('using cyber strikes, covert sabotage','cyb1',3,(t,l,s)=>{dim(.08);});
B('to test whether Berlin flinches','bt6',0,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','c17a',0,(t,l,s)=>{dim(.08);});
B('One, official word on tail number','fbi4',0,(t,l,s)=>{dim(.1);tag('1 · WHO WAS ON N874TW',t,s.t0,C.amber);});
B('Two, Moscow\'s response to WDR\'s','env6',0,(t,l,s)=>{dim(.1);tag('2 · MOSCOW vs BERLIN',t,s.t0,C.amber);});
B('Three, Downing Street\'s reaction to','sub2',0,(t,l,s)=>{dim(.1);tag('3 · LONDON\'S ANSWER',t,s.t0,C.amber);});
B('Whether London treats it as wartime','west1',3,(t,l,s)=>{dim(.08);});
B('A mystery U.S.','night2',0,(t,l,s)=>{dim(.08);});
B('Germany rewriting its spy rules','bt3',8,(t,l,s)=>{dim(.08);});
B('Zelensky asking Britain for nuclear cover.','tri2',0,(t,l,s)=>{dim(.08);});
B('And Europe clashing with Washington','epc1',0,(t,l,s)=>{dim(.08);});
B('Everyone is talking about a peace','rn2',0,(t,l,s)=>{dim(.08);});
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
