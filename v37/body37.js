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
Object.assign(V,{z1:['foot/nb19/z1.mp4','Zelensky at Chatham House, London, 7 Dec 2026 · Chatham House'],z2:['foot/nb19/z2.mp4','Zelensky at Chatham House, London, 7 Dec 2026 · Chatham House'],z3:['foot/nb19/z3.mp4','Zelensky at Chatham House, London, 7 Dec 2026 · Chatham House'],z4:['foot/nb19/z4.mp4','Zelensky at Chatham House, London, 7 Dec 2026 · Chatham House'],rp1:['foot/nb19/rp1.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],kr1:['foot/nb19/kr1.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],rp2:['foot/nb19/rp2.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],art1:['foot/nb19/art1.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],kr2:['foot/nb19/kr2.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],f1:['foot/nb19/f1.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],f2:['foot/nb19/f2.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],f3:['foot/nb19/f3.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],f5:['foot/nb19/f5.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],f7:['foot/nb19/f7.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],f10:['foot/nb19/f10.mp4','Ukrainian Air Force F-16s (Aug 2024 archive) · Office of the President of Ukraine'],sky1:['foot/nb19/sky1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],sky2:['foot/nb19/sky2.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],veh1:['foot/nb19/veh1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],mar1:['foot/nb19/mar1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],mar2:['foot/nb19/mar2.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],mar3:['foot/nb19/mar3.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],mar4:['foot/nb19/mar4.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],mar5:['foot/nb19/mar5.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],flg1:['foot/nb19/flg1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],pod1:['foot/nb19/pod1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],walk1:['foot/nb19/walk1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],pis1:['foot/nb19/pis1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],brd1:['foot/nb19/brd1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],wide1:['foot/nb19/wide1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],flag2:['foot/nb19/flag2.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],flag3:['foot/nb19/flag3.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],flag4:['foot/nb19/flag4.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],gen1:['foot/nb19/gen1.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],wide2:['foot/nb19/wide2.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],walk2:['foot/nb19/walk2.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],cock:['foot/nb19/cock.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],taxi1:['foot/nb19/taxi1.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],taxi2:['foot/nb19/taxi2.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],maps2:['foot/nb19/maps2.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],sta1:['foot/nb19/sta1.mp4','British reservists, Exercise Mallet Strike, Finland, Nov 2026 · NATO ARRC'],dr1:['foot/nb19/dr1.mp4','British reservists, Exercise Mallet Strike, Finland, Nov 2026 · NATO ARRC'],sta2:['foot/nb19/sta2.mp4','British reservists, Exercise Mallet Strike, Finland, Nov 2026 · NATO ARRC'],tgt:['foot/nb19/tgt.mp4','British reservists, Exercise Mallet Strike, Finland, Nov 2026 · NATO ARRC'],sn1:['foot/nb19/sn1.mp4','British reservists, Exercise Mallet Strike, Finland, Nov 2026 · NATO ARRC'],ss1:['foot/nb19/ss1.mp4','Storm Shadow test release from a Typhoon (2016 archive) · BAE Systems'],ss2:['foot/nb19/ss2.mp4','Storm Shadow test release from a Typhoon (2016 archive) · BAE Systems'],ss3:['foot/nb19/ss3.mp4','Storm Shadow test release from a Typhoon (2016 archive) · BAE Systems']});
Object.assign(V,{tr1:['foot/nb19/tr1.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],rb1:['foot/nb19/rb1.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],rb2:['foot/nb19/rb2.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],rb4:['foot/nb19/rb4.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],rb5:['foot/nb19/rb5.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],gen2:['foot/nb19/gen2.mp4','Victory Day parade, Red Square, 9 May 2026 · Kremlin'],mask:['foot/nb19/mask.mp4','Ukrainian Air Force ceremony (Aug 2024 archive) · Office of the President of Ukraine'],mar6:['foot/nb19/mar6.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],crowd:['foot/nb19/crowd.mp4','Army Air Defence branch re-established, Lüneburg, 7 Dec 2026 · Bundeswehr'],brief:['foot/nb19/brief.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],plan:['foot/nb19/plan.mp4','RAF training Ukrainian pilots, UK (2024 archive) · U.S. DoD / DVIDS'],ss4:['foot/nb19/ss4.mp4','Storm Shadow test release from a Typhoon (2016 archive) · BAE Systems']});
function pngTop(key,x,y,ang,L,nose){const im=IMG[key];if(!im)return;const sc=L/(Math.abs(nose)>1?im.height:im.width);ctx.save();ctx.translate(x,y);ctx.rotate(ang-nose);ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=12;ctx.shadowOffsetX=5;ctx.shadowOffsetY=8;ctx.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);ctx.restore();}
B('Volodymyr Zelenskyi just issued one','z2',0,(t,l,s)=>{dim(.08);});
S('claiming Russia plans to bring in',[95,50,2.9,3.1],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});hl('804',t,s.t0-1,C.cyan,'',{fa:.3});troopArrow(P6.pyo,P6.kur,t,s.t0+.3,C.red,{dur:2.2});site(P6.pyo,'NORTH KOREA','',t,s.t0+.2,{col:C.red,dx:-320,dy:90});chip('50,000 MORE TROOPS?',0,330,t,s.t0+1.6,C.red);},{zin:0,sx:[[0,'whoosh_long',-20]],track:{stops:[P6.pyo,P6.kur],d0:.3,dur:2.2,z0:4.3,z1:3.5,out:.5,push:.1}});
B('And when he asked who those','dr1',0,(t,l,s)=>{dim(.08);});
B('Hours earlier, in northern Germany,','mar1',0,(t,l,s)=>{dim(.08);});
B('years after Germany abolished its','flg1',0,(t,l,s)=>{dim(.08);});
B('With its top general warning that','brd1',0,(t,l,s)=>{dim(.08);});
B('And in London, British Prime Minister','walk2',0,(t,l,s)=>{dim(.08);});
B('and announced a fresh package of','ss1',0,(t,l,s)=>{dim(.08);});
B('set to begin arriving in Ukraine','ss1',5,(t,l,s)=>{dim(.08);});
B('By the end of this video,','f1',0,(t,l,s)=>{dim(.08);});
B('and the key intelligence twist from','kr1',0,(t,l,s)=>{dim(.08);});
B('You\'ll know why Germany revived a','sky2',0,(t,l,s)=>{dim(.08);});
B('and the exact counter-drone weapons Berlin','sky1',0,(t,l,s)=>{dim(.08);});
B('And you\'ll know why Britain\'s January','ss2',0,(t,l,s)=>{dim(.08);});
B('goes deeper than a single arms','taxi1',0,(t,l,s)=>{dim(.08);});
B('These Ukrainian claims remain unconfirmed by','kr2',0,(t,l,s)=>{dim(.08);});
B('while the German and British moves','mar2',0,(t,l,s)=>{dim(.08);});
B('Let\'s start with the North Korea','rp1',0,(t,l,s)=>{dim(.08);tag('1 · NORTH KOREA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('In excerpts from a meeting with','z1',0,(t,l,s)=>{dim(.08);});
S('claimed Russia previously trained 10,000 North',[100,48,2.9,3.05],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});troopArrow(P6.pyo,P6.kur,t,s.t0+.2,C.red,{dur:1.8});chip('10,000 TRAINED IN RUSSIA',0,330,t,s.t0+.5,C.red);if(t>s.t0+3.2)troopArrow(P6.kur,P6.pyo,t,s.t0+3.2,C.cyan,{dur:1.8,dash:[14,10]});if(t>s.t0+3.4)chip('… NOW BACK HOME',0,250,t,s.t0+3.4,C.cyan);});
B('Then he dropped the headline number.','rb4',1.6,(t,l,s)=>{dim(.08);});
S('According to Zelenskyi, Moscow now plans',[30,50,4,4],(t,l,s)=>stmt('img_ss_nk50k','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'LB.UA · 8 DEC 2026'}));
B('His exact words, against whom?','z2',2.5,(t,l,s)=>{dim(.08);});
B('So who is escalating, and who','rb4',0,(t,l,s)=>{dim(.08);});
B('and who is expanding this war?','rb2',0,(t,l,s)=>{dim(.08);});
B('Of course, Russia.','rb1',0,(t,l,s)=>{dim(.08);});
B('Here is the context you need','art1',0,(t,l,s)=>{dim(.08);});
B('Neither Russia nor North Korea has','gen2',0,(t,l,s)=>{dim(.08);});
S('and Zelenskyi gave no timetable or',[110,45,3.4,3.6],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});ping(P6.pyo,t,s.t0+.2,C.red);vstack([['NO TIMETABLE',C.amber,0,s.t0+.5],['NO DESTINATION',C.amber,0,s.t0+1.3]],t,H-260,70);});
B('Even more interesting, on November 26,','rb5',0,(t,l,s)=>{dim(.08);});
B('Ukraine\'s own military intelligence reported that','mask',0,(t,l,s)=>{dim(.08);});
S('was delaying Moscow\'s request to expand',[100,47,2.9,3.05],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});const g=gc(P6.pyo,P6.kur,40);bline(g.slice(0,22),t,s.t0+.2,C.red,{w:7,dur:1.4,dash:[14,10]});chip('HUR: 50,000-TROOP REQUEST ON HOLD',0,330,t,s.t0+1.2,C.amber);});
B('amid a diplomatic dispute with Russia.','gen2',0,(t,l,s)=>{dim(.08);});
B('So Zelenskyi\'s warning may reflect Moscow\'s','rp2',0,(t,l,s)=>{dim(.08);});
S('Still, his message targeted NATO capitals',[30,50,4,4],(t,l,s)=>{bg(1);still('img_f35',t,s,'Dutch F-35s on Poland air-defence mission (Sep 2025) · Netherlands MoD');});
S('There are no red lines anymore,',[30,50,4,4],(t,l,s)=>stmt('img_ss_redlines','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'UNN · 8 DEC 2026'}));
S('Romania, Poland, Germany, Denmark, and Belgium.',[15,51,4.9,5.1],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.2});hl('112',t,s.t0-1,C.red,'',{fa:.15});[['642','ROMANIA',[25,45.9],.1],['616','POLAND',[19.4,52.1],1.1],['276','GERMANY',[10.4,51.1],2.0],['208','DENMARK',[9.5,56.1],3.2],['056','BELGIUM',[4.6,50.6],3.7]].forEach(([c,n,p,d],i)=>{hl(c,t,s.t0+d,C.amber,'',{fa:.6});if(t>s.t0+d){const q=pr(p);txt(n,q[0],q[1]+10,{size:30,align:'center',color:'#fff',ls:2,a:A(t,s.t0+d,.3)});}strike([p[0]+12,p[1]+1.5],[p[0]+.8,p[1]+.3],t,s.t0+d-1.2,1.4,{png:'geran3',L:55,bend:.08,col:C.red,noHit:true});});chip('RUSSIAN DRONE INCURSIONS',0,330,t,s.t0+.4,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Plus strikes on ships near Romania,',[30.2,44.7,6.1,6.4],(t,l,s)=>{hl('642',t,s.t0-1,C.amber,'',{fa:.45});hl('804',t,s.t0-1,C.cyan,'',{fa:.25});const sp=[30.0,44.2],q=pr(sp),im=IMG['flagw_ship'];if(im){const w=150,h=w*im.height/im.width;ctx.save();ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.drawImage(im,q[0]-w/2,q[1]-h/2,w,h);ctx.restore();}strike([33.6,45.0],sp,t,s.t0+.2,1.3,{png:'geran3',L:60,bend:.1,col:C.red});site(sp,'SHIPS HIT NEAR ROMANIA','Black Sea',t,s.t0+1.4,{col:C.red,dx:-320,dy:-120});});
S('weapons flowing to Iran,',[47,44,4.2,4.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.2});hl('364',t,s.t0,C.amber,'',{fa:.55});bline(gc(P6.mos,P6.teh,40),t,s.t0+.1,C.red,{w:7,dur:1.2});site(P6.teh,'IRAN','Russian weapons & tech',t,s.t0+1.0,{col:C.amber,dx:150,dy:70});});
B('and cyberattacks across Europe.','brief',0,(t,l,s)=>{dim(.08);});
B('Meanwhile, Ukraine\'s skies remain strained.','f7',0,(t,l,s)=>{dim(.08);});
B('said Kiev\'s older F-16s intercept roughly','f2',0,(t,l,s)=>{dim(.08);});
S('with one unit downing over 600',[30,50,4,4],(t,l,s)=>stmt('img_ss_f16',null,null,'','',t,s,C.cyan,{src:'MILITARNYI · 29 SEP 2026'}));
B('Yet, Kiev still lacks enough jets','f5',0,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','rp1',0,(t,l,s)=>{dim(.08);});
B('claims Moscow wants 50,000 more North','kr1',0,(t,l,s)=>{dim(.08);});
S('Though with neither side confirming',[110,45,3.4,3.6],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});ping(P6.pyo,t,s.t0+.2,C.red);chip('NO CONFIRMATION FROM MOSCOW OR PYONGYANG',0,330,t,s.t0+.4,C.amber);});
B('the real test is whether Pyongyang','art1',0,(t,l,s)=>{dim(.08);});
B('If you haven\'t subscribed yet, hit','taxi2',0,(t,l,s)=>{dim(.08);chip('SUBSCRIBE FOR THE UPDATE',0,330,t,s.t0+.3,C.red);});
B('Korean troops are actually moving,','f10',0,(t,l,s)=>{dim(.08);});
B('While Zelenskyi warns Europe that red','mar3',0,(t,l,s)=>{dim(.08);tag('2 · GERMANY\'S AIR SHIELD',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Back in 2012, during a quieter',[10.4,51.2,5.6,5.8],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.5});chip('2012: ARMY AIR DEFENCE DISBANDED',0,330,t,s.t0+.4,C.red);},{sx:[[0,'whoosh_long',-20]]});
B('assuming ground troops wouldn\'t need dedicated','wide1',0,(t,l,s)=>{dim(.08);});
S('This week, at the Theodore-Kirner barracks',[10.41,53.25,7.0,7.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.1});site(P6.lun,'LÜNEBURG','Theodor-Körner barracks · 7 Dec',t,s.t0+.3,{col:C.amber,dx:160,dy:-110});ping(P6.lun,t,s.t0+.5,C.amber);chip('2026: BRANCH REVIVED',0,330,t,s.t0+1.4,C.cyan);});
B('Berlin officially reversed that decision.','flg1',7,(t,l,s)=>{dim(.08);});
B('With Defense Minister Boris Pistorius and','walk1',0,(t,l,s)=>{dim(.08);});
B('counter-drone battery.','veh1',0,(t,l,s)=>{dim(.08);});
B('Pistorius stated bluntly that the security','pis1',0,(t,l,s)=>{dim(.08);});
B('General Breuer explained the urgency.','crowd',0,(t,l,s)=>{dim(.08);});
B('Where there used to be only attack','mar6',0,(t,l,s)=>{dim(.08);});
S('Today we see reconnaissance drones,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_cd2',t,s,'Counter-drone training, Hohenfels, Germany (2025) · U.S. Army / DVIDS');});
S('The battlefield is transparent.',[30,50,4,4],(t,l,s)=>stmt('img_ss_breuer','ph_breuer','flag_de','GEN. CARSTEN BREUER','CHIEF OF DEFENCE, GERMANY',t,s,C.amber,{src:'SOLDAT & TECHNIK · 8 DEC 2026'}));
S('To restart immediately, the German army',[10.4,52,5.4,5.6],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.25});const im=IMG['flagw_ozelot'];if(im){const u=eo(A(t,s.t0+.2,.8)),w=900,h=w*im.height/im.width;ctx.save();ctx.globalAlpha=u;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=30;ctx.drawImage(im,W/2-w/2+(1-u)*-200,H/2-h/2-40,w,h);ctx.restore();}chip('OZELOT · 4× STINGER',0,330,t,s.t0+.6,C.amber);txt('ILLUSTRATION',W-60,H-44,{size:18,font:'Inter',weight:700,align:'right',a:.8});});
B('a tracked carrier armed with Stinger','gen1',0,(t,l,s)=>{dim(.08);});
B('That is only the first layer.','sky1',0,(t,l,s)=>{dim(.08);});
S('anti-aircraft gun tank and mobile IRIS-T',[30,50,4,4],(t,l,s)=>{bg(1);still('img_iris2',t,s,'IRIS-T SLM live fire (2026) · Airbus Defence and Space');});
B('with Rheinmetall unveiling a tracked IRIS-T','sky2',0,(t,l,s)=>{dim(.08);});
B('Longer term, Berlin aims to build','mar4',0,(t,l,s)=>{dim(.08);});
S('So that\'s the second answer.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_cd1',t,s,'Counter-drone training, Hohenfels, Germany (2025) · U.S. Army / DVIDS');});
B('Germany is rebuilding it from the','flag2',0,(t,l,s)=>{dim(.08);});
B('And if Germany is building a','ss2',4,(t,l,s)=>{dim(.08);tag('3 · BRITAIN\'S STORM SHADOW',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('During Zelensky\'s visit to London for','z3',0,(t,l,s)=>{dim(.08);});
S('British Prime Minister Andy Burnham announced a',[30,50,4,4],(t,l,s)=>stmt('img_ss_storm','ph_burnham','flag_gb','ANDY BURNHAM','PRIME MINISTER, UK',t,s,C.cyan,{src:'RTÉ · 7 DEC 2026'}));
B('starting in January 2027.','ss4',0,(t,l,s)=>{dim(.08);});
B('Burnham said the package underscores','brief',0,(t,l,s)=>{dim(.08);});
S('Air-launched storm shadow missiles hit high-value',[37,49.5,5.0,5.3],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.2});const a=[33.2,48.6],b=[35.6,49.2],c=[39.4,51.0];const ja=pr(a),jb=pr(b),u=eio(A(t,s.t0+.2,2.2));const jx=ja[0]+(jb[0]-ja[0])*u,jy=ja[1]+(jb[1]-ja[1])*u,ang=Math.atan2(jb[1]-ja[1],jb[0]-ja[0]);pngTop('flagw_su24',jx,jy,ang,130,-Math.PI/2);if(t>s.t0+1.6){const v=eio(A(t,s.t0+1.6,3)),q0=pr(b),q1=pr(c);bline([b,c],t,s.t0+1.6,C.amber,{w:3,dur:3,dash:[8,8]});if(v<1)pngTop('flagw_storm',q0[0]+(q1[0]-q0[0])*v,q0[1]+(q1[1]-q0[1])*v,Math.atan2(q1[1]-q0[1],q1[0]-q0[0]),90,0);else{burst(q1[0],q1[1],t,s.t0+4.6,70,1.3);}}if(t>s.t0+4.8)site(c,'COMMAND BUNKERS · AMMO DEPOTS','',t,s.t0+4.8,{col:C.red,dx:120,dy:-100});chip('AIR-LAUNCHED · LONG RANGE',0,330,t,s.t0+.5,C.amber);txt('ILLUSTRATION',W-60,H-44,{size:18,font:'Inter',weight:700,align:'right',a:.8});});
S('Britain first sent them in 2023,',[16,51,4.2,4.4],(t,l,s)=>{hl('826',t,s.t0-1,C.cyan,'',{fa:.5});hl('804',t,s.t0-1,C.cyan,'',{fa:.35});bline(gc(P6.lon,P6.kyiv,40),t,s.t0+.2,C.cyan,{w:6,dur:1.4,dash:[14,10]});
 vstack([['2023 · FIRST DELIVERY',C.cyan,0,s.t0+.6],['NOV 2025 · NEW BATCH',C.cyan,0,s.t0+1.8],['JAN 2027 · NEXT PACKAGE',C.amber,0,s.t0+3.0]],t,H-300,70);},{sx:[[0,'whoosh_long',-20]]});
S('and has committed roughly £35 billion,',[30,50,4,4],(t,l,s)=>stmt('img_ss_ukdata',null,null,'','',t,s,C.cyan,{src:'GOV.UK · NOV 2026'}));
B('The financial runway extends well into','maps2',0,(t,l,s)=>{dim(.08);});
S('British Finance Minister John Healy has',[30,50,4,4],(t,l,s)=>stmt('img_ss_10bn',null,null,'','',t,s,C.cyan,{src:'KYIV INDEPENDENT · 28 OCT 2026'}));
B('in planned UK support for','plan',0,(t,l,s)=>{dim(.08);});
B('There is also a quieter detail.','ss3',0,(t,l,s)=>{dim(.08);});
S('London approved sharing classified technical data',[14,50.5,4.6,4.8],(t,l,s)=>{hl('826',t,s.t0-1,C.cyan,'',{fa:.5});hl('250',t,s.t0-1,C.cyan,'',{fa:.4});hl('804',t,s.t0-1,C.amber,'',{fa:.4});
 bline(gc(P6.lon,P6.kyiv,40),t,s.t0+.3,C.cyan,{w:5,dur:1.4,dash:[10,8]});bline(gc(P6.par,P6.kyiv,40),t,s.t0+.8,C.cyan,{w:5,dur:1.4,dash:[10,8]});site(P6.kyiv,'UKRAINE','local missile assembly',t,s.t0+1.8,{col:C.amber,dx:120,dy:-110});chip('STORM SHADOW / SCALP TECH DATA',0,330,t,s.t0+.6,C.cyan);});
B('In other words, January\'s deliveries keep','cock',0,(t,l,s)=>{dim(.08);});
B('In London, Zelensky rejected recognizing Russia\'s','z4',0,(t,l,s)=>{dim(.08);});
B('urging Western leaders, especially Washington,','kr2',0,(t,l,s)=>{dim(.08);});
B('So that\'s the third answer.','sta2',0,(t,l,s)=>{dim(.08);});
B('Britain is locking in fresh storm shadow','ss3',0,(t,l,s)=>{dim(.08);});
B('backing a multi-billion pound 2027 pledge','taxi1',0,(t,l,s)=>{dim(.08);});
B('for Ukraine to assemble long-range weapons','maps2',0,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','sta1',0,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('What did Zelensky warn about North',[100,48,2.9,3.0],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});troopArrow(P6.pyo,P6.kur,t,s.t0+.2,C.red,{dur:1.8,dash:[14,10]});chip('50,000 MORE? UNCONFIRMED',0,330,t,s.t0+.6,C.red);},{sx:[[0,'whoosh_long',-20]]});
B('What did Germany reverse?','flag3',0,(t,l,s)=>{dim(.08);});
B('Berlin revived it in Lunaburg,','veh1',0,(t,l,s)=>{dim(.08);});
B('with SkyRanger 30 and Iris-T systems','wide2',0,(t,l,s)=>{dim(.08);});
B('And what did Britain lock in?','tgt',0,(t,l,s)=>{dim(.08);});
B('Prime Minister Andy Burnham announced a fresh','taxi2',0,(t,l,s)=>{dim(.08);});
B('backed by over 10 billion pounds','walk2',0,(t,l,s)=>{dim(.08);});
B('So what happens next?','gen1',0,(t,l,s)=>{dim(.08);});
B('Most likely, European capitals accelerate military','mar5',0,(t,l,s)=>{dim(.08);});
S('Germany fast-tracking counter-drone units,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_cd2',t,s,'Counter-drone training, Hohenfels, Germany (2025) · U.S. Army / DVIDS');});
B('while Britain\'s storm shadow deliveries fuel','dr1',0,(t,l,s)=>{dim(.08);});
B('Possible. Moscow and Pyongyang resolve their','rp2',0,(t,l,s)=>{dim(.08);});
S('for another wave of North Korean',[100,47,2.9,3.05],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.18});[0,.5,1].forEach((d,i)=>bline(gc([P6.pyo[0],P6.pyo[1]+i*.8],P6.kur,40),t,s.t0+.2+d,C.red,{w:5,dur:1.6,dash:[12,9]}));chip('ANOTHER WAVE?',0,330,t,s.t0+.8,C.red);});
B('The wildcard, Ukrainian and French efforts','cock',0,(t,l,s)=>{dim(.08);});
B('hit operational readiness faster than Moscow','f1',0,(t,l,s)=>{dim(.08);});
B('removing Western delivery bottlenecks from the','f7',0,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','f3',0,(t,l,s)=>{dim(.08);});
S('One, Pyongyang\'s next move.',[128,40,5.0,5.2],(t,l,s)=>{hl('408',t,s.t0-1,C.red,'',{fa:.55});hl('410',t,s.t0-1,C.cyan,'',{fa:.4});ping(P6.pyo,t,s.t0+.3,C.red);tag('1 · PYONGYANG\'S NEXT MOVE',t,s.t0,C.amber);});
S('Two, January\'s strike map.',[38,51,4.7,4.9],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.35});hl('643',t,s.t0-1,C.red,'',{fa:.2});[[[33.5,48.8],[39.5,51.6]],[[35,47.6],[40.5,48.4]],[[32,50.2],[36.5,53.4]]].forEach(([a,b],i)=>strike(a,b,t,s.t0+.4+i*.5,2.2,{L:80,bend:.1,col:C.amber}));tag('2 · JANUARY\'S STRIKE MAP',t,s.t0,C.amber);});
B('Three, Germany\'s rollout pace.','brd1',0,(t,l,s)=>{dim(.08);tag('3 · GERMANY\'S ROLLOUT PACE',t,s.t0,C.amber);});
B('Watch how quickly Berlin fields its','flag4',0,(t,l,s)=>{dim(.08);});
B('a direct gauge of how fast','mar5',0,(t,l,s)=>{dim(.08);});
B('A warning over 50,000 North Korean','pod1',0,(t,l,s)=>{dim(.08);});
B('Germany reviving a military branch abolished','flag4',0,(t,l,s)=>{dim(.08);});
B('and Britain locking in fresh storm','flag3',0,(t,l,s)=>{dim(.08);});
B('No matter what diplomats say about','wide1',0,(t,l,s)=>{dim(.08);});
B('Europe\'s factories, airfields, and barracks are','mar1',0,(t,l,s)=>{dim(.08);});
S('This story is moving fast.',[30,52,4.2,4.3],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
