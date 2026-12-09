if(typeof HL38!=='undefined')Object.assign(HLR,HL38);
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
// ======================= NB20 =======================
const P7={lon:[-0.13,51.5],tal:[24.75,59.44],hel:[24.94,60.17],wdc:[-77.04,38.9],kyiv:[30.52,50.45],che:[25.94,48.29],vin:[28.47,49.23],zap:[35.14,47.84],din:[39.22,45.22],mos:[37.62,55.75],bru:[4.35,50.85],mag:[11.63,52.13],ber:[13.40,52.52],bel:[27.56,53.9]};
Object.assign(V,{adc1:['foot/nb20/adc1.mp4','DVIDS'],adc2:['foot/nb20/adc2.mp4','DVIDS'],adr1:['foot/nb20/adr1.mp4','DVIDS'],adr2:['foot/nb20/adr2.mp4','DVIDS'],arm1:['foot/nb20/arm1.mp4','DVIDS'],arm2:['foot/nb20/arm2.mp4','DVIDS'],est1:['foot/nb20/est1.mp4','DVIDS'],est2:['foot/nb20/est2.mp4','DVIDS'],wood1:['foot/nb20/wood1.mp4','DVIDS'],wood2:['foot/nb20/wood2.mp4','DVIDS'],zel1:['foot/nb20/zel1.mp4','© European Union'],zel2:['foot/nb20/zel2.mp4','© European Union'],pow1:['foot/nb20/pow1.mp4','© European Union'],pow2:['foot/nb20/pow2.mp4','© European Union'],res1:['foot/nb20/res1.mp4','© European Union'],res2:['foot/nb20/res2.mp4','© European Union'],fire1:['foot/nb20/fire1.mp4','DVIDS'],fire2:['foot/nb20/fire2.mp4','DVIDS'],hse1:['foot/nb20/hse1.mp4','U.S. House'],hse2:['foot/nb20/hse2.mp4','U.S. House'],rei1:['foot/nb20/rei1.mp4','© European Union'],rei2:['foot/nb20/rei2.mp4','© European Union'],ber1:['foot/nb20/ber1.mp4','© European Union'],ber2:['foot/nb20/ber2.mp4','© European Union'],her1:['foot/nb20/her1.mp4','© European Union'],ss1:['foot/nb20/ss1.mp4','DVIDS'],ss2:['foot/nb20/ss2.mp4','DVIDS'],epar1:['foot/nb20/epar1.mp4','DVIDS'],epar2:['foot/nb20/epar2.mp4','DVIDS'],kw1:['foot/nb20/kw1.mp4','© European Union'],kw2:['foot/nb20/kw2.mp4','© European Union'],kp1:['foot/nb20/kp1.mp4','© European Union'],kp2:['foot/nb20/kp2.mp4','© European Union'],kr1:['foot/nb20/kr1.mp4','© European Union'],kr2:['foot/nb20/kr2.mp4','© European Union'],hel1:['foot/nb20/hel1.mp4','© European Union'],hel2:['foot/nb20/hel2.mp4','© European Union'],wh1:['foot/nb20/wh1.mp4','DVIDS'],wh2:['foot/nb20/wh2.mp4','DVIDS'],cap1:['foot/nb20/cap1.mp4','DVIDS'],cap2:['foot/nb20/cap2.mp4','DVIDS'],pen1:['foot/nb20/pen1.mp4','DVIDS'],pen2:['foot/nb20/pen2.mp4','DVIDS'],rut1:['foot/nb20/rut1.mp4','NATO'],lt1:['foot/nb20/lt1.mp4','DVIDS'],lt2:['foot/nb20/lt2.mp4','DVIDS'],pl1:['foot/nb20/pl1.mp4','DVIDS'],pl2:['foot/nb20/pl2.mp4','DVIDS'],ec1:['foot/nb20/ec1.mp4','© European Union'],ec2:['foot/nb20/ec2.mp4','© European Union'],ec3:['foot/nb20/ec3.mp4','© European Union'],kd1:['foot/nb20/kd1.mp4','© European Union'],kd2:['foot/nb20/kd2.mp4','© European Union'],cap3:['foot/nb20/cap3.mp4','DVIDS'],lv1:['foot/nb20/lv1.mp4','DVIDS'],fly1:['foot/nb20/fly1.mp4','DVIDS'],fly2:['foot/nb20/fly2.mp4','DVIDS'],bn1:['foot/nb20/bn1.mp4','DVIDS'],adr3:['foot/nb20/adr3.mp4','DVIDS'],est3:['foot/nb20/est3.mp4','DVIDS'],pow3:['foot/nb20/pow3.mp4','© European Union'],pow4:['foot/nb20/pow4.mp4','© European Union'],res3:['foot/nb20/res3.mp4','© European Union'],res4:['foot/nb20/res4.mp4','© European Union'],fire3:['foot/nb20/fire3.mp4','DVIDS'],fire4:['foot/nb20/fire4.mp4','DVIDS'],arm3:['foot/nb20/arm3.mp4','DVIDS'],arm4:['foot/nb20/arm4.mp4','DVIDS'],ber3:['foot/nb20/ber3.mp4','© European Union'],pen3:['foot/nb20/pen3.mp4','DVIDS'],wh3:['foot/nb20/wh3.mp4','DVIDS'],rei3:['foot/nb20/rei3.mp4','© European Union'],pen4:['foot/nb20/pen4.mp4','DVIDS'],merz1:['foot/nb20/merz1.mp4','Bundesregierung'],ltv1:['foot/nb20/ltv1.mp4','Landtag Sachsen-Anhalt'],ltv2:['foot/nb20/ltv2.mp4','Landtag Sachsen-Anhalt'],capb1:['foot/nb20/capb1.mp4','DVIDS'],capb2:['foot/nb20/capb2.mp4','DVIDS'],capb3:['foot/nb20/capb3.mp4','DVIDS'],pa1:['foot/nb20/pa1.mp4','DVIDS'],pa2:['foot/nb20/pa2.mp4','DVIDS'],pa3:['foot/nb20/pa3.mp4','DVIDS'],pa4:['foot/nb20/pa4.mp4','DVIDS'],pa5:['foot/nb20/pa5.mp4','DVIDS'],pa6:['foot/nb20/pa6.mp4','DVIDS'],dca:['foot/nb20/dca.mp4','DVIDS'],dcm:['foot/nb20/dcm.mp4','DVIDS'],pl1a:['foot/nb20/pl1a.mp4','DVIDS'],pl1b:['foot/nb20/pl1b.mp4','DVIDS'],pl1c:['foot/nb20/pl1c.mp4','DVIDS'],pl2a:['foot/nb20/pl2a.mp4','DVIDS'],pl2b:['foot/nb20/pl2b.mp4','DVIDS'],pl2c:['foot/nb20/pl2c.mp4','DVIDS'],pl3a:['foot/nb20/pl3a.mp4','DVIDS'],pl3b:['foot/nb20/pl3b.mp4','DVIDS'],pl3c:['foot/nb20/pl3c.mp4','DVIDS'],pl3d:['foot/nb20/pl3d.mp4','DVIDS'],owa1:['foot/nb20/owa1.mp4','DVIDS'],owa2:['foot/nb20/owa2.mp4','DVIDS'],owa3:['foot/nb20/owa3.mp4','DVIDS'],owa4:['foot/nb20/owa4.mp4','DVIDS'],cu1:['foot/nb20/cu1.mp4','DVIDS'],cu2:['foot/nb20/cu2.mp4','DVIDS'],cu3:['foot/nb20/cu3.mp4','DVIDS'],cu4:['foot/nb20/cu4.mp4','DVIDS'],cu5:['foot/nb20/cu5.mp4','DVIDS'],cu6:['foot/nb20/cu6.mp4','DVIDS'],jf1:['foot/nb20/jf1.mp4','DVIDS'],jf2:['foot/nb20/jf2.mp4','DVIDS'],jf3:['foot/nb20/jf3.mp4','DVIDS'],jf4:['foot/nb20/jf4.mp4','DVIDS'],jf5:['foot/nb20/jf5.mp4','DVIDS'],jf6:['foot/nb20/jf6.mp4','DVIDS'],bl1:['foot/nb20/bl1.mp4','DVIDS'],bl2:['foot/nb20/bl2.mp4','DVIDS'],bl3:['foot/nb20/bl3.mp4','DVIDS'],bl4:['foot/nb20/bl4.mp4','DVIDS'],bl5:['foot/nb20/bl5.mp4','DVIDS'],nc1:['foot/nb20/nc1.mp4','DVIDS'],nc2:['foot/nb20/nc2.mp4','DVIDS'],nc3:['foot/nb20/nc3.mp4','DVIDS'],nc4:['foot/nb20/nc4.mp4','DVIDS'],nc5:['foot/nb20/nc5.mp4','DVIDS'],sm1:['foot/nb20/sm1.mp4','DVIDS'],sm2:['foot/nb20/sm2.mp4','DVIDS'],sm3:['foot/nb20/sm3.mp4','DVIDS'],la1:['foot/nb20/la1.mp4','DVIDS'],la2:['foot/nb20/la2.mp4','DVIDS'],la3:['foot/nb20/la3.mp4','DVIDS'],fj1:['foot/nb20/fj1.mp4','DVIDS'],fj2:['foot/nb20/fj2.mp4','DVIDS'],fj3:['foot/nb20/fj3.mp4','DVIDS'],pf1:['foot/nb20/pf1.mp4','DVIDS'],pf2:['foot/nb20/pf2.mp4','DVIDS'],pf3:['foot/nb20/pf3.mp4','DVIDS'],ltv3:['foot/nb20/ltv3.mp4','Landtag Sachsen-Anhalt'],ltv4:['foot/nb20/ltv4.mp4','Landtag Sachsen-Anhalt']});
function pngTop(key,x,y,ang,L,nose){const im=IMG[key];if(!im)return;const sc=L/(Math.abs(nose)>1?im.height:im.width);ctx.save();ctx.translate(x,y);ctx.rotate(ang-nose);ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=12;ctx.shadowOffsetX=5;ctx.shadowOffsetY=8;ctx.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);ctx.restore();}
function pIcon(key,ll,w,t,t0){const im=IMG[key];if(!im||t<t0)return;const p=pr(ll),h=w*im.height/im.width,u=eo(A(t,t0,.5));ctx.save();ctx.globalAlpha=u;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=14;ctx.drawImage(im,p[0]-w/2,p[1]-h/2-(1-u)*30,w,h);ctx.restore();}
function pCenter(key,w,t,t0){const im=IMG[key];if(!im||t<t0)return;const h=w*im.height/im.width,u=eo(A(t,t0,.6));ctx.save();ctx.globalAlpha=u;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=24;ctx.drawImage(im,W/2-w/2,H/2-h/2-60+(1-u)*40,w,h);ctx.restore();}
function cntUp(t,t0,dur,a,b,lab,x,y){if(t<t0)return;const v=Math.round(a+(b-a)*eo(A(t,t0,dur)));txt('~'+v,x,y,{size:120,color:C.amber,align:'center'});txt(lab,x,y+70,{size:34,align:'center'});}
S('NATO Minister warns Europe has just',[20,54,3.7,3.9],(t,l,s)=>{hl('233',t,s.t0,C.amber,'',{fa:.55});hl('643',t,s.t0-1,C.red,'',{fa:.2});[[37,55.5],[33,57.5],[38,52],[30,54]].forEach((a,i)=>strike(a,[[24.7,59.3],[21,52.2],[25.3,54.7],[19,50]][i],t,s.t0+.3+i*.3,2.6,{png:'geran3',L:55,bend:.1,col:C.red}));chip('EUROPE: 7 DAYS?',0,330,t,s.t0+.8,C.red);},{sx:[[0,'whoosh_long',-20]]});
B('Those two warnings landed within hours','pl1a',0.1,(t,l,s)=>{dim(.08);});
B('they exposed the deepest cracks yet','pl2c',0.1,(t,l,s)=>{dim(.08);});
S('In London, Estonia\'s Defense Minister warned',[8,55,4.1,4.3],(t,l,s)=>{hl('826',t,s.t0-1,C.cyan,'',{fa:.4});hl('233',t,s.t0+.3,C.amber,'',{fa:.55});site(P7.lon,'LONDON','',t,s.t0+.2,{col:C.cyan,dx:-330,dy:-120});ping(P7.tal,t,s.t0+.6,C.amber);site(P7.tal,'ESTONIA','',t,s.t0+.9,{col:C.amber,dx:150,dy:-110});});
B('waves hitting Ukraine, no European country','owa2',0.1,(t,l,s)=>{dim(.08);});
B('Meanwhile, in Finland, Volodymyr Zelensky openly','hel1',0.1,(t,l,s)=>{dim(.08);});
B('Right as lawmakers in Washington drafted','cap1',0.1,(t,l,s)=>{dim(.08);});
B('through 2028. And inside Europe itself,','hse1',0.1,(t,l,s)=>{dim(.08);});
B('a political earthquake just struck','ltv3',0.1,(t,l,s)=>{dim(.08);});
B('where the far-right AF Day won','ber2',0.1,(t,l,s)=>{dim(.08);});
S('Just as the Kremlin doubled down',[34,54,4.6,4.8],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});ping(P7.mos,t,s.t0+.3,C.red);site(P7.mos,'MOSCOW','',t,s.t0+.3,{col:C.red,dx:140,dy:-110});chip('NATO OUT OF EASTERN EUROPE?',0,330,t,s.t0+1,C.red);});
B('By the end of this video, you\'ll know','pl3a',0.1,(t,l,s)=>{dim(.08);});
B('break in a week, and the brutal','pl2a',0.1,(t,l,s)=>{dim(.08);});
B('the brutal math behind','owa3',0.1,(t,l,s)=>{dim(.08);});
B('You\'ll know what Zelensky just said','zel2',0.1,(t,l,s)=>{dim(.08);});
B('and the 48-hour rule US lawmakers','hse1',4.82,(t,l,s)=>{dim(.08);});
B('And you\'ll know why the European Union','ec1',0.1,(t,l,s)=>{dim(.08);});
B('Moscow before a ceasefire, even as','ec2',0.1,(t,l,s)=>{dim(.08);});
B('These warnings combine public military assessments,','adr3',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s separate verified facts','nc4',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start with Europe\'s seven-day warning.','fj1',0.1,(t,l,s)=>{dim(.08);tag('1 · EUROPE HAS 7 DAYS?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Speaking in London in remarks reported','epar1',0.1,(t,l,s)=>{dim(.08);});
B('Estonian Defense Minister Martin Herrum stripped','epar1',4.02,(t,l,s)=>{dim(.08);});
S('readiness. If Russia were',[30,50,4,4],(t,l,s)=>stmt('img_ss_herem','ph_herem','flag_ee','MARTIN HEREM','DEFENCE MINISTER, ESTONIA',t,s,C.amber,{src:'KYIV POST · 9 DEC 2026'}));
S('roughly 200 Shah head drones alongside',[26,55,4.5,4.7],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.2});['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+.2,C.amber,'',{fa:.35}));for(let i=0;i<14;i++){const a=[33+((i*37)%9),53+((i*13)%6)],b=[19+((i*29)%10),51+((i*17)%7)];strike(a,b,t,s.t0+.2+i*.18,2.4,{png:'geran3',L:46,bend:.08,col:C.red});}cntUp(t,s.t0+.4,1.6,0,200,'DRONES A DAY',W-300,H-330);});
B('His warning wasn\'t about some distant','fj2',0.1,(t,l,s)=>{dim(.08);});
S('Herrum said a direct military confrontation',[24,56,4.6,4.8],(t,l,s)=>{['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+i*.1,C.amber,'',{fa:.4}));hl('643',t,s.t0-1,C.red,'',{fa:.25});chip('NATO–RUSSIA CLASH: 2028?',0,330,t,s.t0+.5,C.red);});
B('Why would some of the wealthiest','cu4',0.1,(t,l,s)=>{dim(.08);});
S('Look at the math. European air',[15,50,4.3,4.4],(t,l,s)=>{bg(.6);const u=eo(A(t,s.t0+.2,.6));pngTop('flagw_intc',W*.3,H*.44,-Math.PI/2,320*u+1,-Math.PI/2);if(t>s.t0+.8)deltaTop(W*.7,H*.44,-Math.PI/2,190,t);if(t>s.t0+.5)txt('€300,000–500,000',W*.3,H*.74,{size:58,align:'center',color:C.amber,a:A(t,s.t0+.5,.3)});if(t>s.t0+1.1)txt('LOW-COST DRONE',W*.7,H*.74,{size:58,align:'center',a:A(t,s.t0+1.1,.3)});if(t>s.t0+1.6)txt('VS',W/2,H*.46,{size:90,align:'center',color:C.red,a:A(t,s.t0+1.6,.3)});});
S('costing anywhere from 300,000 to 500,000',[30,50,4,4],(t,l,s)=>stmt('img_ss_cost','ph_herem','flag_ee','MARTIN HEREM','DEFENCE MINISTER, ESTONIA',t,s,C.amber,{src:'UNITED24 MEDIA · 9 DEC 2026'}));
B('Firing those at waves of low-cost','pl1b',0.1,(t,l,s)=>{dim(.08);});
B('It is an economic dead end.','owa4',0.1,(t,l,s)=>{dim(.08);});
B('And you don\'t have to guess what','kd2',0.1,(t,l,s)=>{dim(.08);});
S('Just look at the past 24 hours',[31,48.8,5.3,5.5],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.15});[[36.23,49.99],[35.14,47.84],[32.06,46.97],[30.73,46.48],[33.39,49.07],[31.03,48.55],[28.47,49.23]].forEach((p,i)=>ping(p,t,s.t0+.3+i*.45,C.red));chip('24 HOURS',0,330,t,s.t0+.5,C.red);});
S('reaching all the way to Chernitsy Oblast,',[29,48.6,5.6,5.8],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});[[P7.che,'CHERNIVTSI',.1,-300,-90],[P7.vin,'VINNYTSIA',1.8,120,-110],[P7.zap,'ZAPORIZHZHIA',2.6,120,90]].forEach(([p,n,d,dx,dy])=>{ping(p,t,s.t0+d,C.red);site(p,n,'',t,s.t0+d,{col:C.red,dx,dy});});});
B('With heavy snow and blackouts hitting','kp1',0.1,(t,l,s)=>{dim(.08);});
B('even Zelensky admitted public morale','kw1',0.1,(t,l,s)=>{dim(.08);});
S('Kiev is still hitting back deep',[37.5,46.3,5.8,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.3});hl('643',t,s.t0-1,C.red,'',{fa:.2});pIcon('flagw_fuel',P7.din,110,t,s.t0+3.9);strike([35.5,47.2],P7.din,t,s.t0+4.2,2.2,{png:'geran3',L:55,bend:.12,col:C.cyan});site(P7.din,'DINSKAYA','Rosneft oil depot',t,s.t0+6.2,{col:C.red,dx:130,dy:-110});if(t>s.t0+6.6)ping(P7.din,t,s.t0+6.6,C.red);});
B('sparking a major fire and injuring','kr1',0.1,(t,l,s)=>{dim(.08);});
B('Still, Herrim\'s point is clear.','pl2b',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine has spent years adapting to','kr2',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','bl4',0.1,(t,l,s)=>{dim(.08);});
B('would collapse within a week under','bl1',0.1,(t,l,s)=>{dim(.08);});
B('Because Europe cannot afford to shoot','adc1',0.1,(t,l,s)=>{dim(.08);});
B('If you haven\'t subscribed yet, hit','cap2',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE FOR THE UPDATE',0,330,t,s.t0+.3,C.red);});
B('because with Washington heading into a','wh2',0.1,(t,l,s)=>{dim(.08);});
B('we\'ll break down what','cap3',0.1,(t,l,s)=>{dim(.08);});
B('While Europe questions how long its','fly1',0.1,(t,l,s)=>{dim(.08);tag('2 · KYIV vs WASHINGTON',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the divide between Kiev and Washington','zel2',4.92,(t,l,s)=>{dim(.08);});
B('During a visit to Finland,','hel2',0.1,(t,l,s)=>{dim(.08);});
B('asked whether the Trump administration wants','wh1',0.1,(t,l,s)=>{dim(.08);});
S('Zelensky didn\'t hedge.',[30,50,4,4],(t,l,s)=>stmt('img_ss_politico','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'EUROPEAN PRAVDA · 9 DEC 2026'}));
B('arguing that Washington views','wh2',4.92,(t,l,s)=>{dim(.08);});
S('That came right after Zelensky told',[30,50,4,4],(t,l,s)=>stmt('img_ss_friend','ph_zelensky','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'LIGA.NET · DEC 2026'}));
B('a striking shift from months of','zel1',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky\'s frustration is playing out against','cap2',3.49,(t,l,s)=>{dim(.08);});
B('With US federal funding set to','hse2',0.1,(t,l,s)=>{dim(.08);});
S('Trump has warned that a government',[30,50,4,4],(t,l,s)=>stmt('img_ss_shutdown',null,null,'','',t,s,C.amber,{src:'EURONEWS · 7 DEC 2026'}));
B('Yet inside Congress, lawmakers are quietly','hse2',4.55,(t,l,s)=>{dim(.08);});
B('According to draft defense budget language','capb1',0.1,(t,l,s)=>{dim(.08);});
S('extend US intelligence',[30,50,4,4],(t,l,s)=>stmt('img_ss_ndaa',null,null,'','',t,s,C.cyan,{src:'U.S. HOUSE · NDAA TEXT'}));
B('Even more telling are the oversight','capb2',0.1,(t,l,s)=>{dim(.08);});
S('Under the draft bill, if the',[-77.04,38.9,6.0,6.2],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.25});ping(P7.wdc,t,s.t0+.2,C.cyan);site(P7.wdc,'WASHINGTON','',t,s.t0+.2,{col:C.cyan,dx:150,dy:-120});vstack([['DEC 31, 2028 · INTEL SHARING',C.cyan,0,s.t0+.4],['48 HOURS · NOTICE IF CUT',C.amber,0,s.t0+6.6]],t,H-330,70);});
B('On top of that, the Pentagon','pen1',0.1,(t,l,s)=>{dim(.08);chip('EVERY 90 DAYS · RUSSIA CONTACTS',0,330,t,s.t0+.6,C.amber);});
B('To be clear, this is still','capb3',0.1,(t,l,s)=>{dim(.08);});
B('meaning a tough fight on Capitol','capb2',4.39,(t,l,s)=>{dim(.08);});
B('But it reveals a stark split','pa1',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','pa2',0.1,(t,l,s)=>{dim(.08);});
B('as a shutdown deadline looms, while','pa3',0.1,(t,l,s)=>{dim(.08);});
B('move to lock in US intelligence','pa4',0.1,(t,l,s)=>{dim(.08);});
S('With Washington pulling in two directions,',[33,55,4.6,4.8],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});ping(P7.mos,t,s.t0+.3,C.red);site(P7.mos,'MOSCOW','',t,s.t0+.3,{col:C.red,dx:140,dy:-110});tag('3 · MOSCOW SEES AN OPENING',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('and Europe\'s own politics are starting','bn1',0.1,(t,l,s)=>{dim(.08);});
S('Kremlin spokesman Dmitry Peskov zeroed in',[33,55,5.0,5.2],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});ping(P7.mos,t,s.t0+.3,C.red);site(P7.mos,'MOSCOW','',t,s.t0+.3,{col:C.red,dx:140,dy:-110});});
B('after Ruta flatly rejected','rut1',0.1,(t,l,s)=>{dim(.08);});
S('to pull NATO forces out',[22,52,4.3,4.5],(t,l,s)=>{['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+.1+i*.12,C.amber,'',{fa:.5}));hl('643',t,s.t0-1,C.red,'',{fa:.22});chip('MOSCOW: NATO BACK TO 1997',0,330,t,s.t0+2.5,C.red);});
B('Peskov warned that rejecting that condition','lt2',0.1,(t,l,s)=>{dim(.08);});
B('At the same time, Peskov left','kd1',0.1,(t,l,s)=>{dim(.08);});
S('Speaking to Russian state outlet Vesti,',[30,50,4,4],(t,l,s)=>stmt('img_ss_talks','ph_peskov','flag_ru','DMITRY PESKOV','KREMLIN SPOKESMAN',t,s,C.red,{src:'TASS · 9 DEC 2026'}));
B('can resume in early 2027','kw2',0.1,(t,l,s)=>{dim(.08);});
B('adding that intelligence agencies are already','nc1',0.1,(t,l,s)=>{dim(.08);});
B('And here is the quiet shift','ec3',0.1,(t,l,s)=>{dim(.08);});
B('According to Euronews, the European Union','ec1',5.35,(t,l,s)=>{dim(.08);});
B('signaling it is now open to','ec3',3.99,(t,l,s)=>{dim(.08);});
B('even before a ceasefire takes hold','ec1',11.11,(t,l,s)=>{dim(.08);});
B('Though NATO still refuses any compromise','lt1',0.1,(t,l,s)=>{dim(.08);});
S('Why is Europe suddenly feeling the',[30,50,4,4],(t,l,s)=>{bg(1);still('img_lt_ext',t,s,'Landtag of Saxony-Anhalt, Magdeburg · © ltlsa/Viktoria Kühne');});
S('In the state of Saxony-Anhalt, the',[11.2,52,6.4,6.7],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.3});ping(P7.mag,t,s.t0+.3,C.red);site(P7.mag,'MAGDEBURG','Saxony-Anhalt',t,s.t0+.3,{col:C.red,dx:140,dy:-110});});
B('the first far-right state government','ltv1',0.1,(t,l,s)=>{dim(.08);chip('FIRST FAR-RIGHT STATE GOVERNMENT',0,330,t,s.t0+.3,C.red);});
B('Part of the party\'s platform includes','ltv2',0.1,(t,l,s)=>{dim(.08);});
S('Chancellor Friedrich Merz called the result',[30,50,4,4],(t,l,s)=>stmt('img_ss_afd','ph_merz','flag_de','FRIEDRICH MERZ','CHANCELLOR, GERMANY',t,s,C.amber,{src:'AL JAZEERA · 8 DEC 2026'}));
B('intense questioning in','merz1',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the third answer.','rei1',0.1,(t,l,s)=>{dim(.08);});
S('Moscow is reviving its demand',[24,54,4.4,4.6],(t,l,s)=>{['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+.1+i*.1,C.amber,'',{fa:.45}));hl('643',t,s.t0-1,C.red,'',{fa:.22});});
B('Brussels is softening its stance on','bn1',4.89,(t,l,s)=>{dim(.08);});
B('And Germany\'s historic far-right win signals','rei1',3.09,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','fly2',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('Estonia\'s defense minister warned Europe\'s air',[24,55,4.2,4.3],(t,l,s)=>{hl('233',t,s.t0,C.amber,'',{fa:.5});['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+.2,C.amber,'',{fa:.3}));chip('7 DAYS?',0,330,t,s.t0+.4,C.red);});
B('exposing a massive cost mismatch','pl1c',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky openly accused the White House','zel1',5.25,(t,l,s)=>{dim(.08);});
B('while a House committee drafted a','pa6',0.1,(t,l,s)=>{dim(.08);});
B('with a 48-hour oversight rule','hse2',9.51,(t,l,s)=>{dim(.08);});
S('And as the Kremlin demands a',[30,54,4.4,4.6],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.3});ping(P7.mos,t,s.t0+.3,C.red);site(P7.mos,'MOSCOW','',t,s.t0+.3,{col:C.red,dx:140,dy:-110});['233','428','440','616','642','100','703','705','203','348'].forEach((c,i)=>hl(c,t,s.t0+.3,C.amber,'',{fa:.35}));});
B('the EU is signaling openness','bn1',9.04,(t,l,s)=>{dim(.08);});
B('right as Germany hits a historic','ber2',6.02,(t,l,s)=>{dim(.08);});
B('So what happens next?','fj3',0.1,(t,l,s)=>{dim(.08);});
B('Most likely, Washington\'s internal tug-of-war intensifies,','wh1',4.85,(t,l,s)=>{dim(.08);});
B('with Congress trying to insulate','pa5',0.1,(t,l,s)=>{dim(.08);});
B('even as the White House uses','dcm',0.1,(t,l,s)=>{dim(.08);});
B('Europe races to scale up cheaper','cu2',0.1,(t,l,s)=>{dim(.08);});
B('while quietly splitting over','adr3',8.42,(t,l,s)=>{dim(.08);});
B('The wildcard.','pen1',8.99,(t,l,s)=>{dim(.08);});
B('triggers a messy shutdown','adr1',0.1,(t,l,s)=>{dim(.08);});
B('handing Moscow major leverage heading into','kw2',3.45,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','pf2',0.1,(t,l,s)=>{dim(.08);});
B('One, Friday\'s budget fight in Washington.','cap1',6.12,(t,l,s)=>{dim(.08);tag('1 · THE BUDGET FIGHT',t,s.t0,C.amber);});
B('Watch whether the 2028 intelligence','pen2',0.1,(t,l,s)=>{dim(.08);});
B('Two, prisoner swap announcements.','kd2',4.09,(t,l,s)=>{dim(.08);tag('2 · PRISONER SWAP',t,s.t0,C.amber);});
S('A fresh exchange could signal',[-20,50,2.3,2.4],(t,l,s)=>{hl('840',t,s.t0-1,C.cyan,'',{fa:.25});hl('643',t,s.t0-1,C.red,'',{fa:.25});ping(P7.wdc,t,s.t0+.2,C.cyan);ping(P7.mos,t,s.t0+.6,C.red);bline(gc(P7.wdc,P7.mos,60),t,s.t0+.8,C.amber,{w:6,dur:2.2,dash:[14,10]});chip('U.S.–RUSSIA CHANNELS',0,330,t,s.t0+1.2,C.amber);});
B('Three, fallout in Berlin.','rei2',0.1,(t,l,s)=>{dim(.08);tag('3 · FALLOUT IN BERLIN',t,s.t0,C.amber);});
S('Watch whether Saxony-Anhalt\'s',[11.2,52,6.0,6.3],(t,l,s)=>{hl('276',t,s.t0-1,C.amber,'',{fa:.3});ping(P7.mag,t,s.t0+.3,C.red);ping(P7.ber,t,s.t0+1.6,C.amber);site(P7.ber,'BERLIN','',t,s.t0+1.6,{col:C.amber,dx:140,dy:-110});});
B('A one-week warning for Europe\'s skies.','pl3d',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky accusing Washington of fearing victory,','hel1',6.15,(t,l,s)=>{dim(.08);});
B('Congress moving to bind the White','pen2',5.32,(t,l,s)=>{dim(.08);});
B('and a political earthquake in Germany.','ltv4',0.1,(t,l,s)=>{dim(.08);});
B('The biggest test for Ukraine right','cu3',0.1,(t,l,s)=>{dim(.08);});
B('It is whether the alliance behind','est3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+3.0)endcard(t,s.t0+3.0);});
