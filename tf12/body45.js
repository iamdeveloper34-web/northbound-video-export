if(typeof HL39!=='undefined')Object.assign(HLR,HL39);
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
// ===== NB21 bright 3D map kit =====
window.BRIGHT=true;
Object.assign(FLAGOF,{'440':'flag_lt','752':'flag_se','428':'flag_lv','233':'flag_ee'});
const P9={kal:[20.51,54.71],balt:[19.90,54.65],vil:[25.28,54.69],mos:[37.62,55.75],war:[21.01,52.23],med:[25.75,54.54],sal:[25.39,54.31],kyb:[22.76,54.64],mar:[23.35,54.56],lon:[-0.13,51.5],par:[2.35,48.86],ber:[13.4,52.52],ust:[16.86,54.58],gotl:[18.5,57.5]};
function subFeat(id,bb){const f=byId[id];if(!f)return null;const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;const keep=polys.filter(p=>{const c=p[0];let x=0,y=0;c.forEach(q=>{x+=q[0];y+=q[1];});x/=c.length;y/=c.length;return x>bb[0]&&x<bb[2]&&y>bb[1]&&y<bb[3];});return {type:'Feature',geometry:{type:'MultiPolygon',coordinates:keep}};}
let _KAL=null;function KAL(){if(!_KAL)_KAL=subFeat('643',[19,54,23,55.6]);return _KAL;}
function shade(hex,k){const n=parseInt(hex.slice(1),16);return `rgb(${(n>>16)*k|0},${((n>>8)&255)*k|0},${(n&255)*k|0})`;}
const SNAP=document.createElement('canvas');SNAP.width=W;SNAP.height=H;const SNX=SNAP.getContext('2d');
function lift(feat,t,t0,col,o={}){if(!feat)return;const a=A(t,t0,.35);if(a<=0)return;const u=eob(A(t,t0,.7));const h=(o.h??16)*u;
  SNX.setTransform(1,0,0,1,0,0);SNX.clearRect(0,0,W,H);SNX.drawImage(ctx.canvas,0,0);
  ctx.save();ctx.globalAlpha=a;
  ctx.save();ctx.translate(0,14);ctx.beginPath();path(feat);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();ctx.translate(0,-14);ctx.restore();
  for(const k of [h*.33,h*.66]){ctx.save();ctx.translate(0,-k);ctx.beginPath();path(feat);ctx.fillStyle=shade(col,.42+.25*k/(h||1));ctx.fill();ctx.restore();}
  ctx.translate(0,-h);ctx.save();ctx.beginPath();path(feat);ctx.clip();ctx.drawImage(SNAP,0,0);if(o.flag&&IMG[o.flag]){const im=IMG[o.flag];const bb=fbboxF(feat);const bw=bb[2]-bb[0],bh=bb[3]-bb[1];const s=Math.max(bw/im.width,bh/im.height)*1.04;ctx.globalAlpha=a*(o.fa??.86);if({flag_no:1,flag_se:1,flag_fi:1,flag_dk:1}[o.flag]){const rb=rawBB(feat);ctx.drawImage(im,rb[0],rb[1],rb[2]-rb[0],rb[3]-rb[1]);}else ctx.drawImage(im,(bb[0]+bb[2])/2-im.width*s/2,(bb[1]+bb[3])/2-im.height*s/2,im.width*s,im.height*s);ctx.globalAlpha=a*.12;ctx.globalCompositeOperation='multiply';ctx.drawImage(SNAP,0,0);ctx.globalCompositeOperation='source-over';}else{ctx.globalAlpha=a*(o.fa??.6);ctx.fillStyle=col;ctx.fillRect(0,-50,W,H+100);}
  ctx.globalAlpha=a*.22;ctx.globalCompositeOperation='screen';const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(0,-50,W,H+100);ctx.restore();
  ctx.globalAlpha=a;ctx.beginPath();path(feat);ctx.lineWidth=o.lw??4.5;ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.shadowColor='rgba(255,255,255,.8)';ctx.shadowBlur=10;ctx.stroke();ctx.restore();}
function rawBB(f){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const g=f.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(p=>p[0].forEach(c=>{const q=pr(c);if(!q)return;x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}));return [x0,y0,x1,y1];}
function fbboxF(f){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;polys.forEach(p=>p[0].forEach(c=>{const q=pr(c);if(!q)return;const [x,y]=q;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}));return [Math.max(x0,-300),Math.max(y0,-300),Math.min(x1,W+300),Math.min(y1,H+300)];}
const FL9={'643':'flag_ru','616':'flag_pl','440':'flag_lt','428':'flag_lv','233':'flag_ee','112':'flag_by','826':'flag_gb','250':'flag_fr','276':'flag_de','752':'flag_se','642':'flag_ro','040':'flag_at','840':'flag_us','246':'flag_fi','804':'flag_ua','703':'flag_sk','203':'flag_cz','191':'flag_hr','705':'flag_si','348':'flag_hu','100':'flag_bg','208':'flag_dk','156':'flag_cn'};
function liftId(id,t,t0,col,o={}){const f=byId[id];if(!f)return;lift(f,t,t0,col,Object.assign({flag:FL9[id]},o));}
function liftKal(t,t0,o={}){lift(KAL(),t,t0,'#ff2a1f',Object.assign({flag:'flag_ru',h:22},o));}
function icon3(key,ll,w,t,t0,o={}){const im=IMG[key];if(!im||t<t0)return;const [x,y]=o.xy||pr(ll);const u=eob(A(t,t0,.5));const h=w*im.height/im.width*u,ww=w*u;ctx.save();ctx.globalAlpha=A(t,t0,.2)*(o.a??1);ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=18;ctx.shadowOffsetX=8;ctx.shadowOffsetY=14;ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.drawImage(im,-ww/2,-h/2-(1-u)*30,ww,h);ctx.restore();if(o.lab&&t>t0+.3)tagLbl(o.lab,x,y+h/2+34,o.col||'#ffd23c',A(t,t0+.3,.3));}
function mover(key,lls,t,t0,dur,col,o={}){const r=neon(lls,t,t0,dur,col,{w:o.w||5});if(!r)return;pngTop(key,r[0],r[1],r[2],o.L||100,-Math.PI/2);return r;}
function pin9(ll,name,t,t0,col='#ffd23c',o={}){const a=A(t,t0,.3);if(a<=0)return;const [x,y]=pr(ll);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill();ctx.stroke();ctx.restore();if(name)tagLbl(name,x+(o.dx??0),y+(o.dy??-50),col,a);}
function ring9(ll,R,t,t0,col,o={}){const a=A(t,t0,.4);if(a<=0)return;const [x,y]=pr(ll);const u=eo(A(t,t0,.8));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=o.w||6;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.setLineDash(o.dash||[]);ctx.lineDashOffset=-t*40;ctx.beginPath();ctx.arc(x,y,R,-Math.PI/2,-Math.PI/2+u*2*Math.PI);ctx.stroke();ctx.restore();}
function bars9(items,t,t0,x,y,o={}){const mx=Math.max(...items.map(i=>i[1]));items.forEach(([lab,v,col],i)=>{const tt=t0+i*.7;const a=A(t,tt,.3);if(a<=0)return;const u=eo(A(t,tt,1.0));const bw=o.bw||200,hh=(o.hmax||520)*v/mx*u;const bx=x+i*(bw+90);ctx.save();ctx.globalAlpha=a;ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=20;ctx.fillStyle=col;ctx.fillRect(bx,y-hh,bw,hh);ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(bx,y-hh,bw*.18,hh);ctx.restore();txt(Math.round(v*u).toLocaleString('en-US'),bx+bw/2,y-hh-40,{size:70,align:'center',weight:800,a});txt(lab,bx+bw/2,y+55,{size:40,align:'center',a,color:'#e8eef6'});});}
function badge(key,ll,r,t,t0,o={}){const im=IMG[key];if(!im||t<t0)return;const u=eob(A(t,t0,.45));const [x,y]=o.xy||pr(ll);const R=r*Math.max(.01,u);
  ctx.save();ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=20;ctx.shadowOffsetY=10;ctx.beginPath();ctx.arc(x,y,R+7,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.clip();const s=Math.max(2*R/im.width,2*R/im.height);ctx.drawImage(im,x-im.width*s/2,y-im.height*s/2,im.width*s,im.height*s);
  const gl=ctx.createLinearGradient(x,y-R,x,y+R);gl.addColorStop(0,'rgba(255,255,255,.35)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.18)');ctx.fillStyle=gl;ctx.fillRect(x-R,y-R,2*R,2*R);ctx.restore();}
function pngTop(key,x,y,ang,L,nose){const im=IMG[key];if(!im)return;const sc=L/im.height;ctx.save();ctx.translate(x,y);ctx.rotate(ang-nose);ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=14;ctx.shadowOffsetX=10;ctx.shadowOffsetY=16;ctx.drawImage(im,-im.width*sc/2,-im.height*sc/2,im.width*sc,im.height*sc);ctx.restore();}
function polyLen(P){let L=0;const sg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);sg.push(d);L+=d;}return [L,sg];}
function atLen(P,sg,want){let acc=0;for(let i=1;i<P.length;i++){if(acc+sg[i-1]>=want||i===P.length-1){const k=sg[i-1]?Math.min(1,(want-acc)/sg[i-1]):0;return [P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k,Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0])];}acc+=sg[i-1];}return [...P[0],0];}
function neonPath(P,from,to,col,w){const [L,sg]=polyLen(P);const d=(lw,c,a,b)=>{ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.shadowColor=col;ctx.shadowBlur=b;ctx.beginPath();let acc=0,started=false;for(let i=1;i<P.length;i++){const a0=acc,a1=acc+sg[i-1];acc=a1;if(a1<from*L||a0>to*L)continue;const s0=Math.max(0,(from*L-a0)/(sg[i-1]||1)),s1=Math.min(1,(to*L-a0)/(sg[i-1]||1));const x0=P[i-1][0]+(P[i][0]-P[i-1][0])*s0,y0=P[i-1][1]+(P[i][1]-P[i-1][1])*s0,x1=P[i-1][0]+(P[i][0]-P[i-1][0])*s1,y1=P[i-1][1]+(P[i][1]-P[i-1][1])*s1;if(!started){ctx.moveTo(x0,y0);started=true;}ctx.lineTo(x1,y1);}ctx.stroke();};
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';d(w*4.2,col,.12,0);d(w*2.4,col,.25,0);d(w,col,1,0);d(w*.38,'#ffffff',.95,0);ctx.restore();}
function neon(lls,t,t0,dur,col,o={}){if(t<t0)return null;const P=lls.map(pr);const p=Math.min(1,(t-t0)/dur);neonPath(P,0,eo(p),col,o.w||5);const [L,sg]=polyLen(P);return atLen(P,sg,L*eo(p));}
function orbitLL(c,rx,ry,rot=0,n=90){const pts=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;const x=rx*Math.cos(a),y=ry*Math.sin(a);pts.push([c[0]+x*Math.cos(rot)-y*Math.sin(rot),c[1]+x*Math.sin(rot)+y*Math.cos(rot)]);}return pts;}
function orbiter(key,c,rx,ry,rot,t,t0,col,o={}){if(t<t0)return;const P=orbitLL(c,rx,ry,rot).map(pr);const [L,sg]=polyLen(P);const u=eo(A(t,t0,.8));
  const ph=((o.ph||0)+(t-t0)*(o.sp||.07))%1;const tail=.38;const a0=ph-tail;
  ctx.save();ctx.globalAlpha=u;if(a0<0){neonPath(P,1+a0,1,col,o.w||4);neonPath(P,0,ph,col,o.w||4);}else neonPath(P,a0,ph,col,o.w||4);ctx.restore();
  const [x,y,ang]=atLen(P,sg,L*ph);ctx.save();ctx.globalAlpha=u;pngTop(key,x,y,ang,o.L||110,-Math.PI/2);ctx.restore();
  if(o.lab&&t>t0+(o.ld||.4)){const a=A(t,t0+(o.ld||.4),.3);tagLbl(o.lab,x,y-(o.L||110)*.75,col,a);}}
function tagLbl(s,x,y,col,a){ctx.save();ctx.globalAlpha=a;ctx.font='700 30px Oswald';const w=ctx.measureText(s).width+30;ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=12;ctx.shadowOffsetY=5;ctx.fillStyle='rgba(8,14,24,.86)';ctx.beginPath();ctx.roundRect(x-w/2,y-24,w,46,10);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=col;ctx.fillRect(x-w/2,y-24,6,46);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x+3,y);ctx.restore();}
function bigLbl(s,ll,t,t0,o={}){const a=A(t,t0,.35);if(a<=0)return;const [x,y]=pr(ll);const u=eob(A(t,t0,.5));ctx.save();ctx.globalAlpha=a;ctx.translate(x+(o.dx||0),y+(o.dy||0));ctx.scale(u,u);ctx.font=`800 ${o.size||64}px Oswald`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.strokeText(s,0,0);ctx.fillStyle=o.col||'#fff';ctx.fillText(s,0,0);ctx.restore();}
function cone(from,to,t,t0,col,o={}){const a=A(t,t0,.5);if(a<=0)return;const [x0,y0]=pr(from),[x1,y1]=pr(to);const ang=Math.atan2(y1-y0,x1-x0),d=Math.hypot(x1-x0,y1-y0)*eo(A(t,t0,.8)),sp=o.sp||.35;ctx.save();ctx.globalAlpha=a*.85;const g=ctx.createRadialGradient(x0,y0,0,x0,y0,d);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.globalCompositeOperation='screen';ctx.beginPath();ctx.moveTo(x0,y0);ctx.arc(x0,y0,d,ang-sp,ang+sp);ctx.closePath();ctx.fill();ctx.restore();}
function boom(x,y,t,t0){const d=t-t0;if(d<0)return;const u=Math.min(1,d/.5);ctx.save();ctx.globalCompositeOperation='lighter';const R=40+160*eo(u);const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(255,240,180,${.95*(1-u*.6)})`);g.addColorStop(.4,`rgba(255,120,30,${.75*(1-u*.4)})`);g.addColorStop(1,'rgba(255,60,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();ctx.restore();for(let k=0;k<6;k++){const ph=((d*.7+k/6)%1);ctx.save();ctx.globalAlpha=(1-ph)*.55;ctx.fillStyle='#3a3a3a';ctx.beginPath();ctx.arc(x+Math.sin(k*2.1)*30+ph*40,y-ph*160,24+ph*50,0,7);ctx.fill();ctx.restore();}}
const RD='#ff4b3c';
function hlP(x,y,t,s){const z=1.04+0.10*Math.min(1,(t-s.t0)/10),k=z*W/1920;return [W/2+(x-960)*k,H/2+(y-540)*k];}
function hlRing(x,y,r,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);const u=eo(A(t,s.t0+t0,.6));const p=1+0.06*Math.sin((t-s.t0)*5);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(X,Y,r*u*p,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=a*0.35*(1-((t-s.t0-t0)%1.2)/1.2);ctx.beginPath();ctx.arc(X,Y,r*(1+((t-s.t0-t0)%1.2)/1.2*0.6),0,Math.PI*2);ctx.stroke();ctx.restore();}
function hlBox(x0,y0,x1,y1,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X0,Y0]=hlP(x0,y0,t,s),[X1,Y1]=hlP(x1,y1,t,s);const u=eo(A(t,s.t0+t0,.6));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;const cx=(X0+X1)/2,cy=(Y0+Y1)/2,w=(X1-X0)*u,h=(Y1-Y0)*u;ctx.strokeRect(cx-w/2,cy-h/2,w,h);ctx.globalAlpha=a*0.18;ctx.fillStyle=col;ctx.fillRect(cx-w/2,cy-h/2,w,h);ctx.restore();}
function hlTag(text,x,y,t,s,t0,col,from){const a=A(t,s.t0+t0,.3);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);ctx.save();ctx.globalAlpha=a;if(from){const [FX,FY]=hlP(from[0],from[1],t,s);const u=eo(A(t,s.t0+t0-.2,.4));ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(FX,FY);ctx.lineTo(FX+(X-FX)*u,FY+(Y+22-FY)*u);ctx.stroke();}ctx.font='700 38px Oswald, sans-serif';const w=ctx.measureText(text).width+36;ctx.fillStyle='rgba(12,14,18,.92)';ctx.fillRect(X,Y,w,52);ctx.fillStyle=col;ctx.fillRect(X,Y,9,52);ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.fillText(text,X+20,Y+27);ctx.restore();}

function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function sub2(l1,l2,t,t0){if(t<t0)return;ctx.save();ctx.globalAlpha=A(t,t0,.25);ctx.font='600 40px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';const ls=l2?[l1,l2]:[l1];ls.forEach((s,i)=>{const w=ctx.measureText(s).width+36,y=H-(ls.length-i)*62-70;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(W/2-w/2,y-27,w,54);ctx.fillStyle='#fff';ctx.fillText(s,W/2,y);});ctx.restore();}
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',RU_='643',UA_='804',BY_='112',US_='840',AE_='784',CH_='756',DE_='276';
function by(t,t0,o={}){liftId(BY_,t,t0,o.col||GR,{h:4,fa:o.fa??.3,lw:2,flag:o.flag});}
function bm(ll,t,t0){const p=pr(ll);boom(p[0],p[1],t,t0);}
FL9['578']='flag_no';
const FI_='246',SE_='752',NO_='578',DK_='208',GL_='304',GB_2='826';
Object.assign(P9,{lul:[22.12,65.54],kou:[26.70,60.87],pih:[25.57,63.37],sit:[25.95,63.55],bod:[14.40,67.28],rov:[25.83,66.56],sev:[33.42,69.03],sv3:[33.70,68.87],ole:[33.46,68.15],mur:[33.08,68.97],eve:[16.68,68.49],orl:[9.60,63.70],ram:[7.60,49.44],stp:[30.32,59.94],hel:[24.94,60.17],tal:[24.75,59.44],cph:[12.57,55.68],sto:[18.07,59.33],osl:[10.75,59.91],nuk:[-51.72,64.18],bal:[19.6,57.4],was:[-77.04,38.9]});
const BFI=[[28.96, 69.02], [28.9, 69.01], [28.69, 68.96], [28.56, 68.93], [28.41, 68.9], [28.45, 68.87], [28.7, 68.87], [28.74, 68.86], [28.77, 68.84], [28.78, 68.81], [28.75, 68.77], [28.48, 68.54], [28.47, 68.49], [28.56, 68.35], [28.69, 68.19], [29.06, 68.12], [29.34, 68.06], [29.53, 67.93], [29.82, 67.75], [29.98, 67.69], [29.99, 67.67], [29.94, 67.55], [29.75, 67.43], [29.57, 67.32], [29.39, 67.2], [29.24, 67.1], [29.09, 66.97], [29.07, 66.93], [29.06, 66.89], [29.09, 66.85], [29.29, 66.7], [29.37, 66.62], [29.46, 66.53], [29.54, 66.44], [29.59, 66.36], [29.67, 66.28], [29.72, 66.23], [29.8, 66.18], [29.9, 66.09], [29.94, 66.02], [30.09, 65.79], [30.1, 65.73], [30.09, 65.68], [30.03, 65.67], [29.88, 65.66], [29.72, 65.63], [29.72, 65.63], [29.82, 65.57], [29.73, 65.47], [29.72, 65.34], [29.62, 65.27], [29.61, 65.25], [29.61, 65.23], [29.63, 65.22], [29.81, 65.2], [29.82, 65.19], [29.83, 65.15], [29.81, 65.11], [29.72, 65.08], [29.62, 65.04], [29.6, 65], [29.6, 64.97], [29.64, 64.91], [29.7, 64.85], [29.78, 64.8], [30.07, 64.77], [30.11, 64.73], [30.13, 64.69], [30.12, 64.64], [29.99, 64.56], [29.99, 64.52], [30.04, 64.44], [30.11, 64.37], [30.39, 64.28], [30.49, 64.24], [30.51, 64.2], [30.53, 64.14], [30.53, 64.08], [30.5, 64.02], [30.41, 63.95], [30.21, 63.8], [30, 63.75], [29.99, 63.73], [30.05, 63.69], [30.42, 63.5], [30.66, 63.42], [30.98, 63.3], [31.18, 63.21], [31.25, 63.14], [31.34, 63.07], [31.44, 63.01], [31.51, 62.96], [31.54, 62.92], [31.53, 62.89], [31.44, 62.78], [31.38, 62.69], [31.29, 62.57], [31.19, 62.48], [30.94, 62.32], [30.57, 62.13], [30.48, 62.07], [30.31, 61.97], [30.01, 61.76], [29.93, 61.71], [29.69, 61.55], [29.58, 61.49], [29.49, 61.44], [29.25, 61.29], [28.99, 61.17], [28.74, 61.06], [28.66, 61], [28.57, 60.96], [28.46, 60.92], [28.41, 60.9], [28.15, 60.75], [27.8, 60.54]];
const BNO=[[30.87, 69.78], [30.92, 69.65], [30.92, 69.61], [30.9, 69.56], [30.86, 69.54], [30.79, 69.53], [30.62, 69.53], [30.38, 69.58], [30.23, 69.63], [30.18, 69.64], [30.16, 69.63], [30.2, 69.58], [30.19, 69.54], [30.16, 69.5], [30.13, 69.47], [30.09, 69.43], [29.99, 69.39], [29.83, 69.36], [29.39, 69.3], [29.35, 69.27], [29.21, 69.1], [29.17, 69.07], [29.12, 69.05], [28.96, 69.02]];
function nor4(t,t0,o={}){[NO_,SE_,FI_,DK_].forEach((id,i)=>one(id,t,t0+i*(o.st??.25),o));}
function runs(t,n){return t>n;}


// flags inside the borders (locked style). o.flag===null => plain tint on purpose
function fo(o,k,def){const r={h:o.h??9,fa:Math.min(.93,(o.fa??.5)*k+.44),lw:4};if(o.flag!==undefined)r.flag=o.flag;else if(o.col===GR)r.flag=null;else if(def)r.flag=def;if(r.flag===null)r.fa=Math.min(.62,(o.fa??.5)+.14);return r;}
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,Object.assign(fo(o,1),{h:7}));}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,fo(o,1));}
function no(t,t0,o={}){lift(subFeat(NO_,[0,57,32,72]),t,t0,o.col||NB,fo(o,1,'flag_no'));}
function one(id,t,t0,o={}){if(id===NO_)return no(t,t0,o);liftId(id,t,t0,o.col||NB,fo(o,1));}
function nm(s,ll,t,t0,z){bigLbl(s,ll,t,t0,{size:z||46});}
function f4(t,t0,z=40,st=.25){[['NORWAY',[9.0,61.3]],['SWEDEN',[15.2,63.2]],['FINLAND',[26.2,62.9]],['DENMARK',[4.4,56.5]]].forEach((x,i)=>nm(x[0],x[1],t,t0+i*st,z));}
function cnt(n,ll,t,t0,o={}){const v=Math.round(n*eo(A(t,t0,o.dur||1.1)));bigLbl((o.pre||'')+v.toLocaleString('en-US')+(o.suf||''),ll,t,t0,o);}
// real aircraft cut-outs flying along a route
const JN={f35:1,gripen:1,mig31:-1,su30:-1,tu160:-1};
function jetR(k,lls,t,t0,dur,col,L=210,o={}){const r=neon(lls,t,t0,dur,col,{w:o.w??5});if(!r)return;const im=IMG['flagw_jx_'+k];if(!im)return;const a=A(t,t0,.25);
  if(k==='hornet'){ctx.save();ctx.globalAlpha=a;pngTop('flagw_jx_hornet',r[0],r[1],r[2],L,-Math.PI/2);ctx.restore();return r;}
  const left=Math.cos(r[2])<0;let sl=left?Math.atan2(-Math.sin(r[2]),-Math.cos(r[2])):r[2];sl=Math.max(-.38,Math.min(.38,sl));const bob=Math.sin(t*2.1+t0)*4;
  const w=L,hh=L*im.height/im.width;ctx.save();ctx.globalAlpha=a;ctx.translate(r[0]+(left?-1:1)*L*.30,r[1]+bob-hh*.05);ctx.rotate(sl);if((left?-1:1)!==JN[k])ctx.scale(-1,1);
  ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=24;ctx.shadowOffsetY=20;ctx.drawImage(im,-w/2,-hh/2,w,hh);ctx.shadowColor='rgba(255,255,255,.85)';ctx.shadowBlur=9;ctx.shadowOffsetY=0;ctx.drawImage(im,-w/2,-hh/2,w,hh);ctx.restore();return r;}
function jetS(k,ll,t,t0,L=230,left=false){jetR(k,[[ll[0]+(left?1.6:-1.6),ll[1]],ll],t,t0,.9,'rgba(255,255,255,.0)',L,{w:.01});}
function unk(lls,t,t0,dur){const r=neon(lls,t,t0,dur,RUC,{w:7});if(!r)return;const p=1+.12*Math.sin(t*7);ctx.save();ctx.globalAlpha=A(t,t0,.2);ctx.shadowColor=RUC;ctx.shadowBlur=34;ctx.fillStyle='#e0261c';ctx.beginPath();ctx.arc(r[0],r[1],34*p,0,7);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.font='800 46px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',r[0],r[1]+2);ctx.restore();return r;}
// ======================= TF12 MAPS — NORDIC AIR POWER =======================

Object.assign(V,{pf2:['foot/tf12/pf2.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],hc2:['foot/tf12/hc2.mp4','Finnish F/A-18 Hornet, exercise Vihuri 26, Feb 2026 (archive) · Finnish Air Force'],pg2:['foot/tf12/pg2.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],hb2:['foot/tf12/hb2.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],ph2:['foot/tf12/ph2.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],qb1:['foot/tf12/qb1.mp4','Gripen and F-35 over Gothenburg, 14 Dec 2026 · Swedish Armed Forces'],ha2:['foot/tf12/ha2.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],gb2:['foot/tf12/gb2.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],xt4:['foot/tf12/xt4.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xt5:['foot/tf12/xt5.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],pf1:['foot/tf12/pf1.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],ha4:['foot/tf12/ha4.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],ha1:['foot/tf12/ha1.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],ph1:['foot/tf12/ph1.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],bc1:['foot/tf12/bc1.mp4','Russian vehicles cross the border into Ukraine, 24 Feb 2022 (archive) · Ukrainian border guard'],sf8:['foot/tf12/sf8.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sg1:['foot/tf12/sg1.mp4','Nordic air chiefs sign their letter of intent, Ramstein, 16 March 2023 · Danish Armed Forces'],bf2:['foot/tf12/bf2.mp4','Finland–Russia border fence, Raja-Jooseppi, 17 Dec 2026 · EPP Group'],fq2:['foot/tf12/fq2.mp4','U.S. F-35 maintenance, 2026 · DVIDS'],fq3:['foot/tf12/fq3.mp4','U.S. F-35 maintenance, 2026 · DVIDS'],fq4:['foot/tf12/fq4.mp4','U.S. F-35 maintenance, 2026 · DVIDS'],bh1:['foot/tf12/bh1.mp4','Finnish border patrol, Lapland, Nov 2025 (archive) · Frontex'],hb1:['foot/tf12/hb1.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],he1:['foot/tf12/he1.mp4','Finnish F/A-18 Hornet, Seinäjoki, exercise, 25 Nov 2026 · Finnish Air Force'],hc3:['foot/tf12/hc3.mp4','Finnish F/A-18 Hornet, exercise Vihuri 26, Feb 2026 (archive) · Finnish Air Force'],ha3:['foot/tf12/ha3.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],bg3:['foot/tf12/bg3.mp4','Finnish Border Guard patrol (archive, published March 2026) · Finnish Border Guard'],ca1:['foot/tf12/ca1.mp4','Maj. Gen. Timo Herranen, Finnish Air Force commander, 23 Dec 2026 · via Ilta-Sanomat'],hc1:['foot/tf12/hc1.mp4','Finnish F/A-18 Hornet, exercise Vihuri 26, Feb 2026 (archive) · Finnish Air Force'],hb4:['foot/tf12/hb4.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],bg1:['foot/tf12/bg1.mp4','Finnish Border Guard patrol (archive, published March 2026) · Finnish Border Guard'],he3:['foot/tf12/he3.mp4','Finnish F/A-18 Hornet, Seinäjoki, exercise, 25 Nov 2026 · Finnish Air Force'],hb5:['foot/tf12/hb5.mp4','Finnish F/A-18 Hornet, road-base exercise, Nov 2025 (archive) · Finnish Air Force'],bg2:['foot/tf12/bg2.mp4','Finnish Border Guard patrol (archive, published March 2026) · Finnish Border Guard'],he2:['foot/tf12/he2.mp4','Finnish F/A-18 Hornet, Seinäjoki, exercise, 25 Nov 2026 · Finnish Air Force'],pg1:['foot/tf12/pg1.mp4','Photo taken by the pilot after the shootdown, 23 Dec 2026 · Finnish Air Force'],kv1:['foot/tf12/kv1.mp4','Drone wreck near Kouvola, 30 March 2026 · Finnish Police'],kv2:['foot/tf12/kv2.mp4','Drone wreck near Kouvola, 30 March 2026 · Finnish Police'],hr3:['foot/tf12/hr3.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Finnish Air Force'],bc4:['foot/tf12/bc4.mp4','Russian vehicles cross the border into Ukraine, 24 Feb 2022 (archive) · Ukrainian border guard'],bf1:['foot/tf12/bf1.mp4','Finland–Russia border fence, Raja-Jooseppi, 17 Dec 2026 · EPP Group'],sh6:['foot/tf12/sh6.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],ga1:['foot/tf12/ga1.mp4','Swedish Gripen, Luleå air base (archive) · Swedish Armed Forces'],ss1:['foot/tf12/ss1.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],gc1:['foot/tf12/gc1.mp4','Swedish Gripen, Norrbotten Wing (archive) · Swedish Armed Forces'],gc2:['foot/tf12/gc2.mp4','Swedish Gripen, Norrbotten Wing (archive) · Swedish Armed Forces'],gb1:['foot/tf12/gb1.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],gb3:['foot/tf12/gb3.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],xt7:['foot/tf12/xt7.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xt6:['foot/tf12/xt6.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xt3:['foot/tf12/xt3.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xt8:['foot/tf12/xt8.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],gd3:['foot/tf12/gd3.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],gc3:['foot/tf12/gc3.mp4','Swedish Gripen, Norrbotten Wing (archive) · Swedish Armed Forces'],xv1:['foot/tf12/xv1.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xv2:['foot/tf12/xv2.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],db1:['foot/tf12/db1.mp4','Danish F-35s in formation (archive) · Danish Armed Forces'],db3:['foot/tf12/db3.mp4','Danish F-35s in formation (archive) · Danish Armed Forces'],xt1:['foot/tf12/xt1.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],xt2:['foot/tf12/xt2.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · eyewitness video'],cq1:['foot/tf12/cq1.mp4','NATO air operations centre, Bodø, Norway · NATO'],cq2:['foot/tf12/cq2.mp4','NATO air operations centre, Bodø, Norway · NATO'],gd1:['foot/tf12/gd1.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],da2:['foot/tf12/da2.mp4','Danish F-35 landing (archive) · Danish Armed Forces'],xu2:['foot/tf12/xu2.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · Embassy of Sweden'],gd2:['foot/tf12/gd2.mp4','Swedish Gripens over northern Sweden (archive) · Swedish Armed Forces'],xu1:['foot/tf12/xu1.mp4','Nordic Christmas flight over Copenhagen, 14 Dec 2026 · Embassy of Sweden'],nd2:['foot/tf12/nd2.mp4','Norwegian F-35, 2020 (archive) · Norwegian Armed Forces'],rw2:['foot/tf12/rw2.mp4','Russian Su-30, Gulf of Finland, 24 Sept 2026 · Swedish Air Force'],ne1:['foot/tf12/ne1.mp4','F-35 takeoff, Ørland, Norway, exercise Cold Response, March 2026 (archive) · DVIDS'],rn1:['foot/tf12/rn1.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn22:['foot/tf12/rn22.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn2:['foot/tf12/rn2.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],hs2:['foot/tf12/hs2.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Siivet-Wings'],hs1:['foot/tf12/hs1.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Siivet-Wings'],rm8:['foot/tf12/rm8.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm9:['foot/tf12/rm9.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn13:['foot/tf12/rn13.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],hr1:['foot/tf12/hr1.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Finnish Air Force'],hr2:['foot/tf12/hr2.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Finnish Air Force'],gt2:['foot/tf12/gt2.mp4','Swedish Gripen road-base training (archive) · Saab'],gr2:['foot/tf12/gr2.mp4','Swedish Gripen road-base training (archive) · Saab'],rl2:['foot/tf12/rl2.mp4','First F-35A landing on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rl3:['foot/tf12/rl3.mp4','First F-35A landing on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm1:['foot/tf12/rm1.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm10:['foot/tf12/rm10.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn4:['foot/tf12/rn4.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm3:['foot/tf12/rm3.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn7:['foot/tf12/rn7.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn14:['foot/tf12/rn14.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],db2:['foot/tf12/db2.mp4','Danish F-35s in formation (archive) · Danish Armed Forces'],mt3:['foot/tf12/mt3.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],mt8:['foot/tf12/mt8.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],mt1:['foot/tf12/mt1.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],mt9:['foot/tf12/mt9.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],mu5:['foot/tf12/mu5.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Saab'],mu3:['foot/tf12/mu3.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Saab'],sf2:['foot/tf12/sf2.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sh5:['foot/tf12/sh5.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],pv3:['foot/tf12/pv3.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],fb7:['foot/tf12/fb7.mp4','Winter in Finland (archive) · Finnish Defence Forces'],fb4:['foot/tf12/fb4.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Defence Forces'],sf9:['foot/tf12/sf9.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],pv2:['foot/tf12/pv2.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu3:['foot/tf12/pu3.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],bc2:['foot/tf12/bc2.mp4','Russian vehicles cross the border into Ukraine, 24 Feb 2022 (archive) · Ukrainian border guard'],ky2:['foot/tf12/ky2.mp4','Russian column in Sumy, Ukraine, 24 Feb 2022 (archive) · Nikolay Melnikov'],bc3:['foot/tf12/bc3.mp4','Russian vehicles cross the border into Ukraine, 24 Feb 2022 (archive) · Ukrainian border guard'],sh2:['foot/tf12/sh2.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],cs1:['foot/tf12/cs1.mp4','Vladimir Putin, CSTO summit, Moscow, 16 May 2022 (archive) · kremlin.ru'],cs4:['foot/tf12/cs4.mp4','Vladimir Putin, CSTO summit, Moscow, 16 May 2022 (archive) · kremlin.ru'],cs2:['foot/tf12/cs2.mp4','Vladimir Putin, CSTO summit, Moscow, 16 May 2022 (archive) · kremlin.ru'],sh1:['foot/tf12/sh1.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],cs3:['foot/tf12/cs3.mp4','Vladimir Putin, CSTO summit, Moscow, 16 May 2022 (archive) · kremlin.ru'],cb1:['foot/tf12/cb1.mp4','Vladimir Putin, CSTO summit, Moscow, 16 May 2022 (archive) · kremlin.ru'],sf5:['foot/tf12/sf5.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sf4:['foot/tf12/sf4.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sf10:['foot/tf12/sf10.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sf3:['foot/tf12/sf3.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sf1:['foot/tf12/sf1.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],sf6:['foot/tf12/sf6.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],pu1:['foot/tf12/pu1.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu6:['foot/tf12/pu6.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu4:['foot/tf12/pu4.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],sg3:['foot/tf12/sg3.mp4','Nordic air chiefs sign their letter of intent, Ramstein, 16 March 2023 · Danish Armed Forces'],sg2:['foot/tf12/sg2.mp4','Nordic air chiefs sign their letter of intent, Ramstein, 16 March 2023 · Danish Armed Forces'],sf7:['foot/tf12/sf7.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],ss4:['foot/tf12/ss4.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],sh4:['foot/tf12/sh4.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],da1:['foot/tf12/da1.mp4','Danish F-35 landing (archive) · Danish Armed Forces'],st7:['foot/tf12/st7.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],st6:['foot/tf12/st6.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],ss7:['foot/tf12/ss7.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],qa1:['foot/tf12/qa1.mp4','Danish and Swedish jets train together near Bornholm, Dec 2026 · Danish Armed Forces'],fg2:['foot/tf12/fg2.mp4','Finnish pilot\'s first F-35 flight, Ebbing base, Arkansas, April 2026 · Finnish Air Force'],co1:['foot/tf12/co1.mp4','NATO air operations centre, Bodø, Norway · NATO'],gl2:['foot/tf12/gl2.mp4','Danish F-35s refuel near south-east Greenland, 16 Jan 2026 · NATO'],fa1:['foot/tf12/fa1.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],fa4:['foot/tf12/fa4.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],fb1:['foot/tf12/fb1.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Defence Forces'],fb2:['foot/tf12/fb2.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Defence Forces'],fb3:['foot/tf12/fb3.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Defence Forces'],hd1:['foot/tf12/hd1.mp4','Finnish F/A-18 Hornet, night training, Jan 2026 (archive) · Finnish Air Force'],rv1:['foot/tf12/rv1.mp4','Russian MiG-31, Gulf of Finland, 24 Sept 2026 · Swedish Air Force'],rw1:['foot/tf12/rw1.mp4','Russian Su-30, Gulf of Finland, 24 Sept 2026 · Swedish Air Force'],rv2:['foot/tf12/rv2.mp4','Russian MiG-31, Gulf of Finland, 24 Sept 2026 · Swedish Air Force'],hd2:['foot/tf12/hd2.mp4','Finnish F/A-18 Hornet, night training, Jan 2026 (archive) · Finnish Air Force'],ru1:['foot/tf12/ru1.mp4','Finnish Hornet, Gulf of Finland, 24 Sept 2026 · Finnish Air Force'],ru2:['foot/tf12/ru2.mp4','Finnish Hornet, Gulf of Finland, 24 Sept 2026 · Finnish Air Force'],hd3:['foot/tf12/hd3.mp4','Finnish F/A-18 Hornet, night training, Jan 2026 (archive) · Finnish Air Force'],hd4:['foot/tf12/hd4.mp4','Finnish F/A-18 Hornet, night training, Jan 2026 (archive) · Finnish Air Force'],nd1:['foot/tf12/nd1.mp4','Norwegian F-35, 2020 (archive) · Norwegian Armed Forces'],su6:['foot/tf12/su6.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],cc1:['foot/tf12/cc1.mp4','Jonas Wikman, Swedish Air Force commander, Iceland, March 2026 · NATO'],su7:['foot/tf12/su7.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],su3:['foot/tf12/su3.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],su5:['foot/tf12/su5.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],ol2:['foot/tf12/ol2.mp4','Olenya air base, satellite image, 29 Aug 2026 · Copernicus Sentinel-2'],ol1:['foot/tf12/ol1.mp4','Olenya air base, satellite image, 29 Aug 2026 · Copernicus Sentinel-2'],su11:['foot/tf12/su11.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],ov1:['foot/tf12/ov1.mp4','Severomorsk-3 naval air base, satellite image, 14 Aug 2026 · Copernicus Sentinel-2'],ov2:['foot/tf12/ov2.mp4','Severomorsk-3 naval air base, satellite image, 14 Aug 2026 · Copernicus Sentinel-2'],su10:['foot/tf12/su10.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],su1:['foot/tf12/su1.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],su8:['foot/tf12/su8.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],tq1:['foot/tf12/tq1.mp4','Norwegian F-35 and a Russian Su-24 (archive) · Norwegian Armed Forces'],tn3:['foot/tf12/tn3.mp4','Tu-160, MiG-31 and a Norwegian F-35, 23 June 2026 · Norwegian Armed Forces'],tn1:['foot/tf12/tn1.mp4','Tu-160, MiG-31 and a Norwegian F-35, 23 June 2026 · Norwegian Armed Forces'],tn4:['foot/tf12/tn4.mp4','Tu-160, MiG-31 and a Norwegian F-35, 23 June 2026 · Norwegian Armed Forces'],tn2:['foot/tf12/tn2.mp4','Tu-160, MiG-31 and a Norwegian F-35, 23 June 2026 · Norwegian Armed Forces'],tu2:['foot/tf12/tu2.mp4','Russian Tu-160 bomber flight, 23 June 2026 · Russian Defence Ministry'],tw1:['foot/tf12/tw1.mp4','MiG-31 escorting the bombers, 23 June 2026 · Russian Defence Ministry'],tv1:['foot/tf12/tv1.mp4','Russian Tu-160 bomber flight, 23 June 2026 · Russian Defence Ministry'],tb2:['foot/tf12/tb2.mp4','Tu-95 bomber and Su-35, seen from a Norwegian F-35, 27 Feb 2026 · Norwegian Armed Forces'],tb1:['foot/tf12/tb1.mp4','Tu-95 bomber and Su-35, seen from a Norwegian F-35, 27 Feb 2026 · Norwegian Armed Forces'],tu1:['foot/tf12/tu1.mp4','Russian Tu-160 bomber flight, 23 June 2026 · Russian Defence Ministry'],tx1:['foot/tf12/tx1.mp4','Foreign F-35 filmed from the Russian flight, 23 June 2026 · Russian Defence Ministry'],pv1:['foot/tf12/pv1.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pv4:['foot/tf12/pv4.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu5:['foot/tf12/pu5.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu7:['foot/tf12/pu7.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],pu2:['foot/tf12/pu2.mp4','Vladimir Putin, year-end broadcast, 14 Dec 2023 (archive) · kremlin.ru'],su2:['foot/tf12/su2.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],st5:['foot/tf12/st5.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],st2:['foot/tf12/st2.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],st1:['foot/tf12/st1.mp4','Sweden\'s flag goes up at NATO headquarters, 11 March 2024 · NATO'],su12:['foot/tf12/su12.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],su4:['foot/tf12/su4.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],sw1:['foot/tf12/sw1.mp4','Russian submarine missile launch, Barents Sea, May 2025 (archive) · Russian Defence Ministry'],sw2:['foot/tf12/sw2.mp4','Russian submarine missile launch, Barents Sea, May 2025 (archive) · Russian Defence Ministry'],rn21:['foot/tf12/rn21.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn3:['foot/tf12/rn3.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],sv2:['foot/tf12/sv2.mp4','Russian submarine missile launch, Barents Sea, June 2026 (archive) · Russian Defence Ministry'],su9:['foot/tf12/su9.mp4','Russian submarine Kazan joins the Northern Fleet, 2021 (archive) · Russian Defence Ministry'],dc5:['foot/tf12/dc5.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],gq4:['foot/tf12/gq4.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],gq2:['foot/tf12/gq2.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],gw3:['foot/tf12/gw3.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gx5:['foot/tf12/gx5.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gw4:['foot/tf12/gw4.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],rm5:['foot/tf12/rm5.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm4:['foot/tf12/rm4.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],ky1:['foot/tf12/ky1.mp4','Russian column in Sumy, Ukraine, 24 Feb 2022 (archive) · Nikolay Melnikov'],ky3:['foot/tf12/ky3.mp4','Russian column in Sumy, Ukraine, 24 Feb 2022 (archive) · Nikolay Melnikov'],gp6:['foot/tf12/gp6.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],dc9:['foot/tf12/dc9.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],rn12:['foot/tf12/rn12.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn17:['foot/tf12/rn17.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn20:['foot/tf12/rn20.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],ga2:['foot/tf12/ga2.mp4','Swedish Gripen, Luleå air base (archive) · Swedish Armed Forces'],gs1:['foot/tf12/gs1.mp4','Swedish Gripen road-base training (archive) · Saab'],gs3:['foot/tf12/gs3.mp4','Swedish Gripen road-base training (archive) · Saab'],gs5:['foot/tf12/gs5.mp4','Swedish Gripen road-base training (archive) · Saab'],fc6:['foot/tf12/fc6.mp4','Finland\'s first F-35s on the ferry flight from Texas, Sept 2026 · Finnish Air Force'],ff2:['foot/tf12/ff2.mp4','First Finnish F-35 at Ebbing base, Arkansas, Jan 2026 · DVIDS'],ff3:['foot/tf12/ff3.mp4','First Finnish F-35 at Ebbing base, Arkansas, Jan 2026 · DVIDS'],gr1:['foot/tf12/gr1.mp4','Swedish Gripen road-base training (archive) · Saab'],gs4:['foot/tf12/gs4.mp4','Swedish Gripen road-base training (archive) · Saab'],gq3:['foot/tf12/gq3.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],gv4:['foot/tf12/gv4.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],gt1:['foot/tf12/gt1.mp4','Swedish Gripen road-base training (archive) · Saab'],gv2:['foot/tf12/gv2.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],ff1:['foot/tf12/ff1.mp4','First Finnish F-35 at Ebbing base, Arkansas, Jan 2026 · DVIDS'],gv3:['foot/tf12/gv3.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],hu1:['foot/tf12/hu1.mp4','Finnish Hornet on a highway, Jokioinen, May 2026 · Siivet-Wings'],rn16:['foot/tf12/rn16.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn15:['foot/tf12/rn15.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm2:['foot/tf12/rm2.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rm7:['foot/tf12/rm7.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn18:['foot/tf12/rn18.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn9:['foot/tf12/rn9.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],rn19:['foot/tf12/rn19.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces'],fr1:['foot/tf12/fr1.mp4','U.S. F-35B crews on USS Boxer, Jan 2026 · DVIDS'],fr2:['foot/tf12/fr2.mp4','U.S. F-35B crews on USS Boxer, Jan 2026 · DVIDS'],fq1:['foot/tf12/fq1.mp4','U.S. F-35 maintenance, 2026 · DVIDS'],dc6:['foot/tf12/dc6.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],fr4:['foot/tf12/fr4.mp4','U.S. F-35B crews on USS Boxer, Jan 2026 · DVIDS'],fr3:['foot/tf12/fr3.mp4','U.S. F-35B crews on USS Boxer, Jan 2026 · DVIDS'],dc2:['foot/tf12/dc2.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],dc4:['foot/tf12/dc4.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],dc1:['foot/tf12/dc1.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],dc7:['foot/tf12/dc7.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],dc3:['foot/tf12/dc3.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],gm2:['foot/tf12/gm2.mp4','Danish soldiers arrive in Nuuk, Greenland, Jan 2026 · Danish Armed Forces'],gm1:['foot/tf12/gm1.mp4','Danish soldiers arrive in Nuuk, Greenland, Jan 2026 · Danish Armed Forces'],gm3:['foot/tf12/gm3.mp4','Danish soldiers arrive in Nuuk, Greenland, Jan 2026 · Danish Armed Forces'],gl1:['foot/tf12/gl1.mp4','Danish F-35s refuel near south-east Greenland, 16 Jan 2026 · NATO'],gy1:['foot/tf12/gy1.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gx3:['foot/tf12/gx3.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],dc8:['foot/tf12/dc8.mp4','F-35 base under construction, Skrydstrup, Denmark, 2023 (archive) · Danish Armed Forces'],da3:['foot/tf12/da3.mp4','Danish F-35 landing (archive) · Danish Armed Forces'],gx2:['foot/tf12/gx2.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gx4:['foot/tf12/gx4.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gx7:['foot/tf12/gx7.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gx1:['foot/tf12/gx1.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],gw2:['foot/tf12/gw2.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],na1:['foot/tf12/na1.mp4','Mette Frederiksen, Danish Prime Minister, 22 Sept 2026 · The White House'],gx6:['foot/tf12/gx6.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],fb8:['foot/tf12/fb8.mp4','F-35 takeoff (archive) · Finnish Defence Forces'],sb3:['foot/tf12/sb3.mp4','SAMP/T air defence, France, 2018 (archive) · Eurosam / French Armed Forces'],sb6:['foot/tf12/sb6.mp4','SAMP/T air defence, France, 2018 (archive) · Eurosam / French Armed Forces'],sb7:['foot/tf12/sb7.mp4','SAMP/T air defence, France, 2018 (archive) · Eurosam / French Armed Forces'],sb1:['foot/tf12/sb1.mp4','SAMP/T air defence, France, 2018 (archive) · Eurosam / French Armed Forces'],fc4:['foot/tf12/fc4.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],fc1:['foot/tf12/fc1.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],gw1:['foot/tf12/gw1.mp4','Greenland agreement signed, New York, 22 Sept 2026 · The White House'],mt10:['foot/tf12/mt10.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],gp5:['foot/tf12/gp5.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],gp1:['foot/tf12/gp1.mp4','Gripen E production, Linköping, 2016 (archive) · Saab'],mt11:['foot/tf12/mt11.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],mt2:['foot/tf12/mt2.mp4','Gripen E and Meteor missile, Brazil, Nov 2025 (archive) · Brazilian Air Force'],fa3:['foot/tf12/fa3.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],sh3:['foot/tf12/sh3.mp4','Finland\'s flag goes up at NATO headquarters, 4 April 2023 · NATO'],fc2:['foot/tf12/fc2.mp4','Finland\'s first F-35s arrive in Rovaniemi, 18 Sept 2026 · Finnish Air Force'],rn6:['foot/tf12/rn6.mp4','Norwegian F-35As on a highway, Tervo, Finland, 21 Sept 2023 · Norwegian Armed Forces']});
B('December twenty-third.','pf2',0.1,(t,l,s)=>{dim(.08);});
S('Something with no pilot on board crosses into Finland from Russia.',[28.0,62.6,6.0,6.35],(t,l,s)=>{ru(t,s.t0,{fa:.28});one(FI_,t,s.t0,{fa:.3});neon(BFI,t,s.t0+.1,.9,RUC,{w:6});bigLbl('FINLAND',[25.0,61.9],t,s.t0+.3,{size:92});bigLbl('RUSSIA',[34.2,63.2],t,s.t0+.4,{size:92});unk([[32.6,60.9],[30.6,61.7],[29.2,62.3],[27.4,63.0]],t,s.t0+.5,3.0);bottomTag('23 DEC 2026 · 11:18 LOCAL TIME · PATH SHOWN IS APPROXIMATE',t,s.t0+.9);},{sx:[[0,'whoosh_long',-20]]});
B('Two Finnish fighter jets fall in behind it.','hc2',0.1,(t,l,s)=>{dim(.08);});
B('Thirty-five minutes later, over an empty,','pg2',0.1,(t,l,s)=>{dim(.08);});
B('snow-covered forest,','hb2',0.1,(t,l,s)=>{dim(.08);});
B('one of them opens fire.','ph2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('PHOTO TAKEN BY THE PILOT · 23 DEC 2026',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Just six days earlier, the world had got','qb1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('world had got','ha2',0.1,(t,l,s)=>{dim(.08);});
B('Finland and three of its neighbours are building.','gb2',0.1,(t,l,s)=>{dim(.08);});
B('Two hundred and fifty fighter jets.','xt4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('250 FIGHTER JETS',W/2,H-150,YL,A(t,s.t0+.6,.3));});
S('Four countries. One force,',[17.0,62.2,4.75,4.95],(t,l,s)=>{nor4(t,s.t0,{st:.3,fa:.45});f4(t,s.t0+.3,42,.3);bottomTag('NORDIC AIR POWER · ABOUT 250 MODERN FIGHTERS PLANNED',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('designed for exactly this kind of morning.','xt5',0.1,(t,l,s)=>{dim(.08);});
B('According to the Finnish aviation site Lentoposti,','pf1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('FIRST AIRCRAFT SHOT DOWN OVER FINLAND SINCE 1944',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('no aircraft of any kind','ha4',0.1,(t,l,s)=>{dim(.08);});
B('been shot down','ha1',0.1,(t,l,s)=>{dim(.08);});
B('since nineteen forty-four.','ph1',0.1,(t,l,s)=>{dim(.08);});
S('And two of those four countries spent the entire Cold War outside NATO.',[19.0,63.4,4.8,5.0],(t,l,s)=>{one(NO_,t,s.t0,{fa:.2,col:GR});one(DK_,t,s.t0,{fa:.2,col:GR});one(SE_,t,s.t0+.5,{fa:.6,h:16});one(FI_,t,s.t0+.9,{fa:.6,h:16});bigLbl('SWEDEN',[15.6,62.6],t,s.t0+.8,{size:66});bigLbl('FINLAND',[26.4,62.8],t,s.t0+1.2,{size:66});bottomTag('OUTSIDE NATO UNTIL 2023 AND 2024',t,s.t0+1.4);});
B('Then Vladimir Putin invaded Ukraine.','bc1',0.1,(t,l,s)=>{dim(.08);});
B('This is the story of how Russia\'s own war','sf8',0.1,(t,l,s)=>{dim(.08);});
B('created the thing it warned against','sg1',0.1,(t,l,s)=>{dim(.08);});
B('on its northern border.','bf2',0.1,(t,l,s)=>{dim(.08);});
B('And of the one weakness inside those','fq2',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('those two hundred','fq3',0.1,(t,l,s)=>{dim(.08);});
B('that has nothing to do with Russia at all.','fq4',0.1,(t,l,s)=>{dim(.08);});
B('Start with what we know about that morning,','bh1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE MORNING OF 23 DECEMBER',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('and what we don\'t.','hb1',0.1,(t,l,s)=>{dim(.08);});
B('The commander of the Finnish Air Force,','he1',0.1,(t,l,s)=>{dim(.08);});
S('says a single object crossed the border at eleven eighteen,',[28.6,62.4,6.3,6.6],(t,l,s)=>{ru(t,s.t0,{fa:.25});one(FI_,t,s.t0,{fa:.25});neon(BFI,t,s.t0,.5,RUC,{w:6});unk([[32.0,61.1],[30.6,61.7],[29.2,62.3],[27.6,62.95]],t,s.t0+.4,3.8);jetR('hornet',[[22.6,61.6],[24.6,61.8],[26.1,62.1]],t,s.t0+2.0,2.6,NB,112);jetR('hornet',[[22.0,62.8],[23.8,62.9],[25.2,63.0]],t,s.t0+2.3,2.6,NB,112);bigLbl('11:18',[33.4,62.6],t,s.t0+.7,{size:130});bottomTag('ONE OBJECT, FROM THE SOUTH-EAST · APPROXIMATE PATH · FINNISH AIR FORCE',t,s.t0+1.0);});
B('F/A-18 Hornets followed it.','hc3',0.1,(t,l,s)=>{dim(.08);});
B('At eleven forty-three, he gave the order to fire.','ha3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('11:43 · THE ORDER TO FIRE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('gave the order','bg3',0.1,(t,l,s)=>{dim(.08);});
B('I made the decision to intercept','ca1',0.1,(t,l,s)=>{dim(.08);tag('ORIGINAL SOUND · TRANSLATED FROM FINNISH',t,s.t0,C.amber);if(t<s.t0+4.3)sub2('"I made the decision to intercept at 11:43,','as the situation required,',t,s.t0+0.4);if(t<s.t0+99)sub2('"under Section 34 of the','Territorial Surveillance Act."',t,s.t0+4.3);});
B('About ten minutes later they brought it down,','pf1',0.1,(t,l,s)=>{dim(.08);});
S('over a thinly populated area about twenty',[25.75,63.45,8.7,9.2],(t,l,s)=>{pin9(P9.pih,'PIHTIPUDAS',t,s.t0+.2,'#ffffff',{dy:56});ruler(P9.pih,P9.sit,'ABOUT 20 KM',t,s.t0+.7,YL);bm(P9.sit,t,s.t0+.9);ping(P9.sit,t,s.t0+.9,RUC,80);pin9(P9.sit,'SHOT DOWN · 11:53',t,s.t0+1.0,RUC,{dy:-58});bottomTag('CENTRAL FINLAND · NOBODY ON THE GROUND WAS HURT',t,s.t0+1.2);},{shk:[[.95,1]]});
B('Nobody on the ground was hurt.','ph1',0.1,(t,l,s)=>{dim(.08);});
B('But as this script was written,','hc1',0.1,(t,l,s)=>{dim(.08);chip('OWNER OF THE OBJECT: NOT CONFIRMED',0,330,t,s.t0+0.4,C.amber);});
B('not said whose','hb4',0.1,(t,l,s)=>{dim(.08);});
B('The Air Force could not say for certain','pf2',0.1,(t,l,s)=>{dim(.08);});
B('or whether it carried explosives.','bg1',0.1,(t,l,s)=>{dim(.08);});
B('One Finnish analyst, Charly Salonius-Pasternak,','he3',0.1,(t,l,s)=>{dim(.08);});
B('salonius pasternak told','hb5',0.1,(t,l,s)=>{dim(.08);});
B('told the public broadcaster Yle','bg2',0.1,(t,l,s)=>{dim(.08);});
B('believes it was a Russian drone.','he2',0.1,(t,l,s)=>{dim(.08);chip('ANALYST\'S ASSESSMENT · NOT A FINDING',0,330,t,s.t0+0.4,C.amber);});
B('That is his assessment, not a finding.','pg1',0.1,(t,l,s)=>{dim(.08);});
B('There is a good reason for the caution.','hb4',0.1,(t,l,s)=>{dim(.08);tag('MARCH 2026 · KOUVOLA',t,s.t0,C.amber);});
B('In March, Finnish jets tracked another drone','ha1',0.1,(t,l,s)=>{dim(.08);});
B('another drone and','ha2',0.1,(t,l,s)=>{dim(.08);});
B('because they were afraid of hitting people below.','ha3',0.1,(t,l,s)=>{dim(.08);});
S('It crashed north of the city of Kouvola.',[27.2,60.75,7.4,7.8],(t,l,s)=>{neon(BFI,t,s.t0,.5,RUC,{w:6});one(FI_,t,s.t0,{fa:.2});ru(t,s.t0,{fa:.1});ping([26.75,61.05],t,s.t0+.4,YL,70);pin9([26.75,61.05],'NORTH OF KOUVOLA',t,s.t0+.5,YL,{dy:-58});pin9(P9.hel,'HELSINKI',t,s.t0+.3,'#ffffff',{dy:-52});bottomTag('MARCH 2026 · THE DRONE WAS UKRAINIAN',t,s.t0+1.0);});
B('It turned out to be Ukrainian, and Kyiv apologised.','kv1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('THE DRONE WAS UKRAINIAN · KYIV APOLOGISED',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Finnish investigators later concluded','kv2',0.1,(t,l,s)=>{dim(.08);});
B('that it had been heading','he3',0.1,(t,l,s)=>{dim(.08);});
B('and had probably been redirected in mid-air.','he2',0.1,(t,l,s)=>{dim(.08);});
B('So Finland\'s problem is not one enemy with one plan.','bh1',0.1,(t,l,s)=>{dim(.08);});
B('with one plan.','hr3',0.1,(t,l,s)=>{dim(.08);});
B('It is a war next door','bc4',0.1,(t,l,s)=>{dim(.08);});
B('that keeps leaking','bf1',0.1,(t,l,s)=>{dim(.08);});
B('over the border.','bg2',0.1,(t,l,s)=>{dim(.08);});
B('President Alexander Stubb put it in one sentence.','sh6',0.1,(t,l,s)=>{dim(.08);});
B('War is being waged close to our borders,','bg1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('"WAR IS BEING WAGED CLOSE TO OUR BORDERS" · ALEXANDER STUBB, 23 DEC',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('and we are feeling the effects.','pg1',0.1,(t,l,s)=>{dim(.08);});
B('Now look at the reaction next door.','ga1',0.1,(t,l,s)=>{dim(.08);});
B('Sweden\'s Prime Minister, Ulf Kristersson,','ss1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('ULF KRISTERSSON, PRIME MINISTER OF SWEDEN · ARCHIVE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('was following closely and stood ready to help.','gc1',0.1,(t,l,s)=>{dim(.08);});
B('stood ready to','gc2',0.1,(t,l,s)=>{dim(.08);});
B('A few years ago, that would have been','gb1',0.1,(t,l,s)=>{dim(.08);});
B('polite message from','gb3',0.1,(t,l,s)=>{dim(.08);});
B('Today, there is a machine behind it.','xt7',0.1,(t,l,s)=>{dim(.08);});
B('It is called Nordic Air Power.','xt6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('NORDIC AIR POWER',W/2,H-150,YL,A(t,s.t0+.6,.3));});
S('On December seventeenth, the news agency Reuters reported',[21.5,65.6,5.6,6.6],(t,l,s)=>{one(SE_,t,s.t0,{fa:.4});one(FI_,t,s.t0,{fa:.15});no(t,s.t0,{fa:.15});jetR('gripen',[[14.6,63.4],[16.6,64.2],[18.6,64.8]],t,s.t0+2.2,2.6,YL,330);neon([[12,66.56],[18,66.56],[24,66.56],[32,66.56]],t,s.t0+.5,1.6,'#7fe3ff',{w:4,dash:[12,12]});bigLbl('ARCTIC CIRCLE',[27.6,66.85],t,s.t0+1.4,{size:48,col:'#7fe3ff'});ping(P9.lul,t,s.t0+.8,YL,70);icon3('flagw_airbase',[22.12,65.98],100,t,s.t0+.9,{});pin9(P9.lul,'LULEÅ AIR BASE',t,s.t0+1.0,YL,{dy:58});bottomTag('REUTERS · 17 DEC 2026',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('Sweden, Finland, Norway and Denmark are tying','xt3',0.1,(t,l,s)=>{dim(.08);tag('2 · THE MACHINE',t,s.t0,C.amber);});
B('tying their air','xt8',0.1,(t,l,s)=>{dim(.08);});
B('that they can fight as one from the first minute','gd3',0.1,(t,l,s)=>{dim(.08);});
B('of a crisis.','gc3',0.1,(t,l,s)=>{dim(.08);});
S('Around two hundred and fifty modern combat aircraft.',[14.0,60.8,4.2,4.35],(t,l,s)=>{nor4(t,s.t0,{st:.15,fa:.45});cnt(250,[-15,66.6],t,s.t0+.5,{pre:'≈ ',suf:' JETS',size:128,dur:1.6});jetS('f35',[-15,69.6],t,s.t0+.9,330);if(t>s.t0+3.4)bigLbl('TOP TEN IN THE WORLD',[-14,63.4],t,s.t0+3.4,{size:54});[[DE_,[10.3,51.0],'flag_de',8.4],['250',[1.8,49.0],'flag_fr',9.6],['826',[-1.6,52.8],'flag_gb',10.7]].forEach(x=>{if(t>s.t0+x[3]){liftId(x[0],t,s.t0+x[3],GR,{h:8,fa:.75,lw:3});}});bottomTag("REUTERS COUNT · WHEN ALL ORDERED JETS ARE DELIVERED",t,s.t0+1.2);});
B('Four countries with fewer than thirty million people','xv1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('FEWER THAN 30 MILLION PEOPLE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('million people between','xv2',0.1,(t,l,s)=>{dim(.08);});
B('To be precise, this is not one air force','db1',0.1,(t,l,s)=>{dim(.08);});
B('air force with','db3',0.1,(t,l,s)=>{dim(.08);});
B('Each country keeps its own jets,','xt1',0.1,(t,l,s)=>{dim(.08);});
B('pilots and its','xt2',0.1,(t,l,s)=>{dim(.08);});
B('What they share is everything','cq1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SHARED: RADAR · INTELLIGENCE · BASES · AIRSPACE · CREWS',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('around the jet','cq2',0.1,(t,l,s)=>{dim(.08);});
B('The radar picture.','gd1',0.1,(t,l,s)=>{dim(.08);});
B('The air bases.','da2',0.1,(t,l,s)=>{dim(.08);});
B('Even the people on the ground.','xu2',0.1,(t,l,s)=>{dim(.08);});
B('One of the Swedish officers leading the project,','gd2',0.1,(t,l,s)=>{dim(.08);});
B('lieutenant colonel robert','gd3',0.1,(t,l,s)=>{dim(.08);});
B('describes it like','gd1',0.1,(t,l,s)=>{dim(.08);});
S('A Norwegian F-35 lands in Sweden.',[17.5,63.2,4.95,5.2],(t,l,s)=>{nor4(t,s.t0,{st:0,fa:.3});pin9(P9.orl,'NORWAY',t,s.t0+.2,'#ffffff',{dy:54});jetR('f35',[P9.orl,[14,65.2],P9.lul],t,s.t0+.4,2.2,YL,t>s.t0+3?0.01:230);pin9(P9.lul,'① LANDS IN SWEDEN',t,s.t0+2.2,YL,{dy:-56});if(t>s.t0+3)jetR('f35',[P9.lul,[20.2,61.5],P9.bal,[21.6,59.6],[23.6,61.4]],t,s.t0+3,4.4,'#7fe3ff',230);if(t>s.t0+5)pin9(P9.bal,'② BALTIC SEA MISSION',t,s.t0+5,'#7fe3ff',{dy:54});if(t>s.t0+7.2)pin9([23.6,61.4],'③ LANDS IN FINLAND',t,s.t0+7.2,YL,{dx:150,dy:-54});bottomTag('EXAMPLE GIVEN BY LT COL ROBERT KRZNARIC, SWEDISH AIR FORCE',t,s.t0+1.0);},{sx:[[0,'whoosh_long',-20]]});
B('then it goes home to','xu1',0.1,(t,l,s)=>{dim(.08);});
B('Three countries, one flight.','nd2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('THREE COUNTRIES, ONE FLIGHT',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Think about what that does to anyone planning an attack.','rw2',0.1,(t,l,s)=>{dim(.08);});
B('You are no longer looking for the Norwegian','ne1',0.1,(t,l,s)=>{dim(.08);});
B('jets at norwegian','ne1',0.1,(t,l,s)=>{dim(.08);});
S('They could be anywhere across an area',[8.0,61.0,4.45,4.65],(t,l,s)=>{nor4(t,s.t0,{st:0,fa:.25});pingsIn([6,57,29,69],16,t,s.t0+.2,YL,26,.12);liftId('826',t,s.t0+1.6,GR,{h:8,fa:.75,lw:3});ringKm([18.6,65.6],250,t,s.t0+1.8,YL,{});ringKm([-2.4,54.2],250,t,s.t0+2.2,YL,{});bigLbl('NORTHERN SWEDEN',[18.6,65.5],t,s.t0+2.2,{size:46});bigLbl('BRITAIN',[-2.4,54.2],t,s.t0+2.6,{size:46});bottomTag('NORTHERN SWEDEN ALONE IS ABOUT THE SIZE OF BRITAIN',t,s.t0+1.2);});
B('And the bases are not even the whole story,','rn1',0.1,(t,l,s)=>{dim(.08);});
B('because in this','rn22',0.1,(t,l,s)=>{dim(.08);});
B('a runway can be a road.','rn2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('A RUNWAY CAN BE A ROAD',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Every fighter pilot in Finland learns to land on a highway.','hs2',0.1,(t,l,s)=>{dim(.08);});
B('learns to land','hs1',0.1,(t,l,s)=>{dim(.08);});
B('The traffic is stopped, the road is swept,','rm8',0.1,(t,l,s)=>{dim(.08);});
B('road is swept','rm9',0.1,(t,l,s)=>{dim(.08);});
B('down between the','rn13',0.1,(t,l,s)=>{dim(.08);});
B('It refuels, it rearms, and it is gone.','hr1',0.1,(t,l,s)=>{dim(.08);});
B('rearms and it','hr2',0.1,(t,l,s)=>{dim(.08);});
B('Sweden designed the Gripen fighter around','gt2',0.1,(t,l,s)=>{dim(.08);});
B('with a small crew and very little equipment.','gr2',0.1,(t,l,s)=>{dim(.08);});
B('In twenty twenty-three, two Norwegian F-35As','rl2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('TERVO, FINLAND · 21 SEPT 2023',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('norwegian f-35as became','rl3',0.1,(t,l,s)=>{dim(.08);});
B('became the first of that model ever to land','rm1',0.1,(t,l,s)=>{dim(.08);});
B('ever to land','rm10',0.1,(t,l,s)=>{dim(.08);});
B('And they did it in Finland.','rn4',0.1,(t,l,s)=>{dim(.08);});
B('You can bomb an air base.','rm3',0.1,(t,l,s)=>{dim(.08);});
B('It is much harder to bomb every straight','rn7',0.1,(t,l,s)=>{dim(.08);});
B('piece of road','rn14',0.1,(t,l,s)=>{dim(.08);});
B('Then there is the way the jets hunt.','gb2',0.1,(t,l,s)=>{dim(.08);tag('HOW THEY HUNT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('The F-35 is a stealth aircraft.','db2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('F-35 · STEALTH · THE EYES',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('its job is','mt3',0.1,(t,l,s)=>{dim(.08);});
B('hidden and see','mt8',0.1,(t,l,s)=>{dim(.08);});
B('The Gripen is not stealthy, but it carries','mt1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('GRIPEN E · THE METEOR MISSILE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('carries long range','mt9',0.1,(t,l,s)=>{dim(.08);});
S('So the F-35 goes forward and finds the target.',[19.6,57.6,6.0,6.2],(t,l,s)=>{const a=[19.4,58.3],b=[13.8,57.3],g=[27.0,58.6];jetS('f35',a,t,s.t0+.2,300);tagLbl('F-35 · STEALTH',pr(a)[0]+60,pr(a)[1]-100,YL,A(t,s.t0+.4,.3));jetS('gripen',b,t,s.t0+.6,300);tagLbl('GRIPEN · LONG-RANGE MISSILES',pr(b)[0]+60,pr(b)[1]+110,NB,A(t,s.t0+.8,.3));cone(a,g,t,s.t0+.9,'rgba(255,210,60,.7)',{});if(t<s.t0+6.8)jetS('su30',g,t,s.t0+1.2,240,true);tagLbl('TARGET',pr(g)[0]-60,pr(g)[1]+96,RUC,A(t,s.t0+1.5,.3));if(t>s.t0+3)neon([a,b],t,s.t0+3,1.0,'#7fe3ff',{w:5,dash:[10,10]});if(t>s.t0+5)neon([b,[20.6,56.7],[23.6,57.3],g],t,s.t0+5,1.7,RUC,{w:7});if(t>s.t0+6.6)bm(g,t,s.t0+6.6);bottomTag('ILLUSTRATIVE · HOW THE TWO JETS WORK TOGETHER',t,s.t0+1.2);},{shk:[[6.6,1]]});
B('The pilot being hunted may never know','mu5',0.1,(t,l,s)=>{dim(.08);});
B('know where the','mu3',0.1,(t,l,s)=>{dim(.08);});
B('So how did four small countries end up here?','sf2',0.1,(t,l,s)=>{dim(.08);});
B('The answer does not begin in Sweden','sh5',0.1,(t,l,s)=>{dim(.08);});
B('It begins in Moscow.','pv3',0.1,(t,l,s)=>{dim(.08);});
B('For decades, the north of Europe was the quiet corner.','fb7',0.1,(t,l,s)=>{dim(.08);tag('3 · HOW MOSCOW BUILT IT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('was the quiet','fb4',0.1,(t,l,s)=>{dim(.08);});
S('Norway and Denmark were in NATO from the start.',[17.0,63.4,4.75,5.0],(t,l,s)=>{one(NO_,t,s.t0+.2,{fa:.5});one(DK_,t,s.t0+.5,{fa:.5});if(t>s.t0+2.2){one(SE_,t,s.t0+2.2,{col:GR,fa:.45});one(FI_,t,s.t0+2.5,{col:GR,fa:.45});bigLbl('NOT IN NATO',[21.6,63.6],t,s.t0+2.6,{size:60});}bigLbl('NATO 1949',[9.6,61.4],t,s.t0+.6,{size:54});bottomTag('THE COLD WAR MAP OF THE NORTH',t,s.t0+1.0);});
S('Finland shares a border with Russia that runs for more than thirteen hundred kilometres,',[29.4,64.8,5.2,5.5],(t,l,s)=>{ru(t,s.t0,{fa:.28});one(FI_,t,s.t0,{fa:.35});neon(BFI,t,s.t0+.3,2.6,RUC,{w:9});cnt(1300,[36.0,65.2],t,s.t0+.6,{suf:'+ KM',size:124,dur:2.4});if(t>s.t0+4.6)bottomTag('WINTER WAR 1939–40 · CONTINUATION WAR 1941–44',t,s.t0+4.6);else bottomTag('FINLAND–RUSSIA BORDER',t,s.t0+.8);},{sx:[[0,'whoosh_long',-20]]});
B('It chose a careful balance:','sf9',0.1,(t,l,s)=>{dim(.08);});
B('army and no','pv2',0.1,(t,l,s)=>{dim(.08);});
B('In Moscow, that suited everyone.','pu3',0.1,(t,l,s)=>{dim(.08);});
B('February twenty twenty-two ended it.','bc2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('24 FEBRUARY 2022',W/2,H-150,YL,A(t,s.t0+.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Russian tanks drove on Kyiv,','ky2',0.1,(t,l,s)=>{dim(.08);});
B('and in Helsinki and Stockholm, public opinion','bc3',0.1,(t,l,s)=>{dim(.08);});
B('opinion turned within','bc4',0.1,(t,l,s)=>{dim(.08);});
B('In May, as both countries prepared to apply,','sh2',0.1,(t,l,s)=>{dim(.08);});
B('Putin answered them.','cs1',0.1,(t,l,s)=>{dim(.08);});
B('He said their membership was no direct threat','cs4',0.1,(t,l,s)=>{dim(.08);});
B('direct threat to','cs2',0.1,(t,l,s)=>{dim(.08);});
B('But if military infrastructure moved onto','sh1',0.1,(t,l,s)=>{dim(.08);});
B('he warned, it would certainly provoke','cs3',0.1,(t,l,s)=>{dim(.08);});
B('But the expansion of its military infrastructure','cb1',0.1,(t,l,s)=>{dim(.08);tag('ORIGINAL SOUND · KREMLIN TRANSLATION',t,s.t0,C.amber);if(t<s.t0+5.4)sub2('"But the expansion of its military infrastructure','to these territories will certainly evoke',t,s.t0+0.4);if(t<s.t0+99)sub2('"a response on our part."','',t,s.t0+5.4);});
B('They applied anyway.','sf5',0.1,(t,l,s)=>{dim(.08);});
B('Finland joined in April twenty twenty-three.','sf4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('4 APRIL 2023',W/2,H-150,YL,A(t,s.t0+.6,.3));});
S('NATO\'s land border with Russia more than doubled in a single day.',[29.0,63.8,4.7,4.95],(t,l,s)=>{ru(t,s.t0,{fa:.28});['578','233','428','440','616'].forEach((id,i)=>one(id,t,s.t0+i*.08,{fa:.35}));neon(BNO,t,s.t0+.2,.6,YL,{w:7});one(FI_,t,s.t0+.9,{fa:.55});neon(BFI,t,s.t0+1.2,1.6,YL,{w:9});cnt(1300,[38.0,64.0],t,s.t0+1.2,{pre:'+',suf:' KM',size:120,dur:1.6});bottomTag('4 APRIL 2023 · FINLAND JOINS NATO',t,s.t0+1.0);});
B('The map of northern Europe is being redrawn,','sf10',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SUBSCRIBE TO TERRAFILE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('and most of','sf3',0.1,(t,l,s)=>{dim(.08);});
B('headlines subscribe to','sf1',0.1,(t,l,s)=>{dim(.08);});
B('you see it','sf6',0.1,(t,l,s)=>{dim(.08);});
B('That December, Putin spoke about Finland again.','pu1',0.1,(t,l,s)=>{dim(.08);});
B('There were no problems, he said.','pu6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('"NOW THERE WILL BE" · VLADIMIR PUTIN, DEC 2023',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('now there will','pu4',0.1,(t,l,s)=>{dim(.08);});
S('He announced a new military district in the north-west,',[31.0,60.6,5.4,5.8],(t,l,s)=>{ru(t,s.t0,{fa:.3});one(FI_,t,s.t0,{fa:.25});neon(BFI,t,s.t0,.5,RUC,{w:6});ping(P9.stp,t,s.t0+.5,RUC,80);pin9(P9.stp,'LENINGRAD MILITARY DISTRICT',t,s.t0+.6,RUC,{dy:58});pin9(P9.hel,'HELSINKI',t,s.t0+.9,'#ffffff',{dy:-52});bottomTag('ANNOUNCED DEC 2023 · RE-ESTABLISHED IN 2024',t,s.t0+1.0);});
B('But look at the date of another event.','sg1',2.26,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('March sixteenth, twenty twenty-three, at Ramstein',[13.0,54.4,4.6,4.95],(t,l,s)=>{liftId(DE_,t,s.t0,GR,{h:7,fa:.6,lw:3});nor4(t,s.t0,{st:.1,fa:.3});ping(P9.ram,t,s.t0+.4,YL,70);pin9(P9.ram,'RAMSTEIN AIR BASE',t,s.t0+.5,YL,{dy:56});[P9.osl,P9.sto,P9.hel,P9.cph].forEach((p,i)=>neon([p,P9.ram],t,s.t0+.6+i*.15,1.2,'#7fe3ff',{w:4,dash:[12,9]}));bottomTag('16 MARCH 2023 · GERMANY',t,s.t0+.7);});
B('The commanders of four Nordic air forces','sg3',0.1,(t,l,s)=>{dim(.08);});
B('signed a letter of intent','sg2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('LETTER OF INTENT · 16 MARCH 2023',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('to work as one.','xv1',0.1,(t,l,s)=>{dim(.08);});
B('Finland was not even in NATO yet.','sf7',0.1,(t,l,s)=>{dim(.08);});
B('Sweden was still a year away.','ss4',0.1,(t,l,s)=>{dim(.08);});
B('They were not waiting for permission.','sh4',0.1,(t,l,s)=>{dim(.08);});
B('The idea had been around since the nineteen nineties,','da1',0.1,(t,l,s)=>{dim(.08);});
B('and it had always hit','st7',0.1,(t,l,s)=>{dim(.08);});
S('two countries inside the alliance, two countries outside it.',[17.0,63.4,4.75,4.9],(t,l,s)=>{one(NO_,t,s.t0,{fa:.5});one(DK_,t,s.t0,{fa:.5});one(SE_,t,s.t0+1.2,{col:GR,fa:.5});one(FI_,t,s.t0+1.2,{col:GR,fa:.5});bigLbl('INSIDE',[9.4,61.4],t,s.t0+.2,{size:64});bigLbl('OUTSIDE',[21.6,63.6],t,s.t0+1.3,{size:64});bottomTag('THE OLD PROBLEM: ONE REGION, TWO SYSTEMS',t,s.t0+.6);});
B('Putin\'s war removed the wall.','st6',0.1,(t,l,s)=>{dim(.08);});
B('After that, it moved quickly.','ss7',0.1,(t,l,s)=>{dim(.08);});
S('In January twenty twenty-five, a small team called the Nordic Division',[15.0,66.2,5.4,6.4],(t,l,s)=>{no(t,s.t0,{fa:.35});ping(P9.bod,t,s.t0+.6,YL,80);icon3('flagw_radar_dish',[17.4,67.3],110,t,s.t0+.8,{});pin9(P9.bod,'BODØ · NORDIC DIVISION',t,s.t0+.7,YL,{dy:-58});bottomTag('JANUARY 2025 · 13 OFFICERS FROM FOUR COUNTRIES',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('with one job:','qa1',0.1,(t,l,s)=>{dim(.08);});
B('get these air forces to plan,','fg2',0.1,(t,l,s)=>{dim(.08);});
B('command and train together.','qb1',0.1,(t,l,s)=>{dim(.08);});
B('That October,','co1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('NATO AIR OPERATIONS CENTRE · BODØ',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('NATO opened a full air operations','cq1',0.1,(t,l,s)=>{dim(.08);});
B('in the same town,','cq2',0.1,(t,l,s)=>{dim(.08);});
B('over the Nordic region','gl2',0.1,(t,l,s)=>{dim(.08);});
B('And this autumn, the plan met the real world.','fa1',0.1,(t,l,s)=>{dim(.08);tag('4 · THE FIRST REAL TEST',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the real world','fa4',0.1,(t,l,s)=>{dim(.08);});
B('September eighteenth.','fb1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('18 SEPT 2026 · ROVANIEMI',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('The first two Finnish F-35s touch down at Rovaniemi,','fb2',0.1,(t,l,s)=>{dim(.08);});
B('f-35s touch down','fb3',0.1,(t,l,s)=>{dim(.08);});
S('in Lapland, right on the edge of the Arctic Circle.',[25.0,66.2,5.8,6.6],(t,l,s)=>{one(FI_,t,s.t0,{fa:.35});neon([[12,66.56],[20,66.56],[28,66.56],[36,66.56]],t,s.t0+.1,1.2,'#7fe3ff',{w:4,dash:[12,12]});ping(P9.rov,t,s.t0+.3,YL,70);pin9(P9.rov,'ROVANIEMI',t,s.t0+.4,YL,{dy:56});bigLbl('ARCTIC CIRCLE',[30.6,66.85],t,s.t0+.7,{size:52,col:'#7fe3ff'});bottomTag('LAPLAND, FINLAND',t,s.t0+.6);});
B('Six days later, an alarm goes off.','hd1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('A group of Russian military aircraft is flying over the Gulf of Finland.',[25.6,60.0,6.7,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.28});one(FI_,t,s.t0,{fa:.3});liftId('233',t,s.t0,NB,{h:8,fa:.6,lw:3});jetR('mig31',[[29.4,60.1],[27.4,60.02],[25.6,59.95],[24.2,59.8]],t,s.t0+.2,4.0,RUC,300);jetR('su30',[[29.4,59.98],[28.2,59.86],[27.4,59.80]],t,s.t0+.9,3.4,RUC,240);pin9(P9.hel,'HELSINKI',t,s.t0+.3,'#ffffff',{dy:-52});pin9(P9.tal,'TALLINN',t,s.t0+.4,'#ffffff',{dy:54});pin9(P9.stp,'ST PETERSBURG',t,s.t0+.5,RUC,{dy:-52});bottomTag('24 SEPT 2026 · INTERNATIONAL AIRSPACE · ILLUSTRATIVE ROUTE',t,s.t0+.9);},{sx:[[0,'whoosh_long',-20]]});
B('A transport plane, MiG-31 interceptors,','rv1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('PHOTO · 24 SEPT 2026',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('mig-31 interceptors su-30','rv1',2.38,(t,l,s)=>{dim(.08);});
B('Su-30 fighters.','rw1',0.1,(t,l,s)=>{dim(.08);});
B('They are in international airspace,','rv2',0.1,(t,l,s)=>{dim(.08);});
B('so they are','rv2',2.59,(t,l,s)=>{dim(.08);});
B('But someone has to go and look.','hd2',0.1,(t,l,s)=>{dim(.08);});
B('Finnish Hornets take off.','ru1',0.1,(t,l,s)=>{dim(.08);});
B('And next to them, Swedish Gripens.','ga1',0.1,(t,l,s)=>{dim(.08);});
B('One mission, run from one Finnish command centre.','ru2',0.1,(t,l,s)=>{dim(.08);});
B('finnish command centre','ru1',1.76,(t,l,s)=>{dim(.08);});
B('According to the Swedish military, the two air forces','hd3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('A FIRST FOR THE TWO AIR FORCES',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('air forces had','hd4',0.1,(t,l,s)=>{dim(.08);});
B('before on a','ru2',2.41,(t,l,s)=>{dim(.08);});
B('The Swedish Air Force commander, Jonas Wikman,','gc3',0.1,(t,l,s)=>{dim(.08);});
B('wikman said this','gc2',0.1,(t,l,s)=>{dim(.08);});
B('looks like in','gc1',0.1,(t,l,s)=>{dim(.08);});
B('So why the hurry?','nd1',0.1,(t,l,s)=>{dim(.08);});
B('Why does the far north suddenly matter','su6',0.1,(t,l,s)=>{dim(.08);});
B('This area the Arctic area is obvious','cc1',0.1,(t,l,s)=>{dim(.08);tag('ORIGINAL SOUND',t,s.t0,C.amber);if(t<s.t0+7.6)sub2('"The strategic importance is also increasing."','',t,s.t0+2.0);if(t<s.t0+99)sub2('"Russia is establishing themselves."','',t,s.t0+7.9);});
B('Because of what sits on the other side','su7',0.1,(t,l,s)=>{dim(.08);});
S('East of Norway and Finland lies the Kola Peninsula.',[32.5,68.0,5.5,6.2],(t,l,s)=>{ru(t,s.t0,{fa:.28,flag:null});no(t,s.t0,{fa:.3});one(FI_,t,s.t0,{fa:.3});neon(BFI,t,s.t0,.6,RUC,{w:5});neon(BNO,t,s.t0,.6,RUC,{w:5});bigLbl('KOLA PENINSULA',[36.4,67.5],t,s.t0+.5,{size:76});if(t>s.t0+2.6){ping(P9.sev,t,s.t0+2.6,RUC,70);icon3('flagw_sub',[37.2,70.1],330,t,s.t0+2.8,{});pin9(P9.sev,"NORTHERN FLEET · SEVEROMORSK",t,s.t0+2.7,RUC,{dy:-58});}bottomTag("HOME OF RUSSIA'S NUCLEAR MISSILE SUBMARINES",t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('the part of the arsenal that is meant','su3',0.1,(t,l,s)=>{dim(.08);});
B('when everything else','su5',0.1,(t,l,s)=>{dim(.08);});
S('A little to the south is Olenya,',[31.9,67.95,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.22,flag:null});one(FI_,t,s.t0,{fa:.3});neon(BFI,t,s.t0,.5,YL,{w:7});jetR('tu160',[[36.8,67.35],[35.0,67.55]],t,s.t0+1.6,2.6,RUC,360);ping(P9.ole,t,s.t0+.4,RUC,80);icon3('flagw_airbase',[34.3,68.15],96,t,s.t0+.5,{});pin9(P9.ole,'OLENYA AIR BASE',t,s.t0+.5,RUC,{dy:-60});if(t>s.t0+3.4)ruler(P9.ole,[30.02,67.68],'ABOUT 150 KM',t,s.t0+3.4,YL);bottomTag('BASE FOR HEAVY BOMBERS',t,s.t0+1.0);});
B('It is only about a hundred and fifty kilometres from Finland.','ol2',0.1,(t,l,s)=>{dim(.08);});
B('kilometres from finland','ol1',0.1,(t,l,s)=>{dim(.08);});
B('And Russia is digging in there.','su11',0.1,(t,l,s)=>{dim(.08);});
B('The Barents Observer, a Norwegian newspaper','ov1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('BARENTS OBSERVER: 13 NEW SHELTERS, 2 LARGE HANGARS',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('newspaper that watches','ov2',0.1,(t,l,s)=>{dim(.08);});
B('counted thirteen new','su10',0.1,(t,l,s)=>{dim(.08);});
B('and two large hangars at a naval air base','su1',0.1,(t,l,s)=>{dim(.08);});
B('naval air base','su8',0.1,(t,l,s)=>{dim(.08);});
B('The skies above it are getting crowded too.','tq1',0.1,(t,l,s)=>{dim(.08);});
B('between january and','tn3',0.1,(t,l,s)=>{dim(.08);});
S('jets on Norway\'s side were scrambled sixty-two times',[24.0,69.4,5.0,5.25],(t,l,s)=>{no(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.25,flag:null});jetR('f35',[P9.eve,[11.5,70.0],[13.0,71.7]],t,s.t0+.3,2.6,NB,290);jetR('tu160',[[46,71.6],[39,72.3],[33,72.2]],t,s.t0+.5,3.2,RUC,360);pin9(P9.eve,'EVENES',t,s.t0+.3,'#ffffff',{dy:54});cnt(62,[34.0,67.6],t,s.t0+.8,{size:210,dur:1.6});tagLbl('JAN – EARLY JULY 2026',pr([34,65.6])[0],pr([34,65.6])[1],YL,A(t,s.t0+1.0,.3));if(t>s.t0+4.2){cnt(41,[46.5,67.6],t,s.t0+4.2,{size:140,col:'#c9d2de'});tagLbl('ALL OF 2025',pr([46.5,65.6])[0],pr([46.5,65.6])[1],GR,A(t,s.t0+4.4,.3));}bottomTag('SCRAMBLES TO MEET RUSSIAN AIRCRAFT',t,s.t0+1.0);},{sx:[[0,'whoosh_long',-20]]});
B('In June, two Norwegian F-35s went up','tn1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('23 JUNE 2026',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('f-35s went up','tn4',0.1,(t,l,s)=>{dim(.08);});
B('of tu-160s russia\'s','tn2',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s largest nuclear-capable bombers,','tu2',0.1,(t,l,s)=>{dim(.08);});
B('with MiG-31s beside them.','tw1',0.1,(t,l,s)=>{dim(.08);});
B('Russia said it was a planned training flight','tv1',0.1,(t,l,s)=>{dim(.08);});
B('over open water','tb2',0.1,(t,l,s)=>{dim(.08);});
B('Norway\'s military has an interesting explanation','nd2',0.1,(t,l,s)=>{dim(.08);});
B('It does not think Russia is about to attack.','tb1',0.1,(t,l,s)=>{dim(.08);});
B('It thinks Russia is nervous.','tu1',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian drones now reach the far north,',[35.0,59.6,4.1,4.35],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.28});[0,1,2].forEach(i=>mover('flagw_drone',[[33.0+i*1.6,51.6],[35.6+i*1.4,57],[36.6+i*1.3,62.5],[33.6+i*.9,67.4]],t,s.t0+.2+i*.35,3.0,YL,{L:78,w:4}));ping(P9.ole,t,s.t0+2.4,RUC,70);pin9(P9.ole,'KOLA PENINSULA',t,s.t0+1.2,RUC,{dy:-56});bottomTag('ILLUSTRATIVE ROUTE',t,s.t0+.8);});
B('But a nervous neighbour can still be','tb2',2.56,(t,l,s)=>{dim(.08);});
B('be a dangerous','tx1',0.1,(t,l,s)=>{dim(.08);});
S('On December sixteenth, Denmark\'s military intelligence said',[19.6,57.6,5.2,5.5],(t,l,s)=>{ru(t,s.t0,{fa:.28});['208','752','246','233','428','440','616'].forEach((id,i)=>one(id,t,s.t0+i*.08,{fa:.28}));ring9(P9.bal,210,t,s.t0+.8,RUC,{});bigLbl('BALTIC SEA',[19.2,57.5],t,s.t0+1.0,{size:70});bottomTag('DANISH MILITARY INTELLIGENCE · 16 DEC 2026',t,s.t0+.8);});
B('anywhere else and moscow\'s version','tn1',2.67,(t,l,s)=>{dim(.08);});
B('And Moscow\'s version of the story is very different.','pv1',0.1,(t,l,s)=>{dim(.08);tag('MOSCOW\'S VERSION',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('very different the','pv4',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin has said again and again','pu5',0.1,(t,l,s)=>{dim(.08);});
B('not threaten its','pu7',0.1,(t,l,s)=>{dim(.08);});
B('On November twenty-sixth, Putin signed a new','pu2',0.1,(t,l,s)=>{dim(.08);});
B('new strategy for','su2',0.1,(t,l,s)=>{dim(.08);});
S('It says NATO now treats the region',[60.0,68.0,3.3,3.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});neon([[31,69.8],[42,67.5],[55,68.8],[70,72.5],[100,76],[130,72.5],[160,70]],t,s.t0+.3,2.2,'#7fe3ff',{w:7});bigLbl('RUSSIAN ARCTIC',[85,68.5],t,s.t0+.8,{size:90});bottomTag("KREMLIN'S NEW ARCTIC STRATEGY · 26 NOV 2026",t,s.t0+.8);});
B('and it accuses Finland and Sweden of helping','st5',0.1,(t,l,s)=>{dim(.08);});
B('helping the alliance','st2',0.1,(t,l,s)=>{dim(.08);});
B('on russia\'s northern','st1',0.1,(t,l,s)=>{dim(.08);});
B('Then it orders Russia\'s own Arctic regions','su12',0.1,(t,l,s)=>{dim(.08);});
B('regions to be','su4',0.1,(t,l,s)=>{dim(.08);});
B('and to prepare their economies for wartime.','sw1',0.1,(t,l,s)=>{dim(.08);});
B('economies for wartime','sw2',0.1,(t,l,s)=>{dim(.08);});
B('Each side looks at the other and sees','rn21',0.1,(t,l,s)=>{dim(.08);});
B('preparation for an','rn3',0.1,(t,l,s)=>{dim(.08);});
B('Each side answers with more preparation.','sv2',0.1,(t,l,s)=>{dim(.08);});
B('That is how a quiet corner stops being quiet.','su6',0.1,(t,l,s)=>{dim(.08);});
B('stops being quiet','su9',0.1,(t,l,s)=>{dim(.08);});
B('And the money shows how serious this is.','dc5',0.1,(t,l,s)=>{dim(.08);tag('THE MONEY',t,s.t0,C.amber);});
S('Norway alone plans to spend about a hundred and seventy-five billion',[14.0,64.6,4.9,5.1],(t,l,s)=>{no(t,s.t0,{fa:.5});cnt(175,[28.0,65.8],t,s.t0+.7,{pre:'$',suf:' BILLION',size:132,dur:1.8});if(t>s.t0+3)bigLbl('BY 2036',[27.0,63.0],t,s.t0+3,{size:76});bottomTag("NORWAY'S DEFENCE PLAN",t,s.t0+1.0);});
B('Sweden raised its defence budget by eighteen','gq4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SWEDEN: +18% IN ONE YEAR',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('percent in a','gq2',0.1,(t,l,s)=>{dim(.08);});
B('And in Denmark, Prime Minister Mette Frederiksen','gw3',0.1,(t,l,s)=>{dim(.08);});
B('gave her generals an order','gx5',0.1,(t,l,s)=>{dim(.08);});
B('Buy, buy, buy.','gw4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('"BUY, BUY, BUY"',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Norway\'s Defence Minister, Tore Sandvik, told Reuters','rm5',0.1,(t,l,s)=>{dim(.08);});
B('told reuters what','rm4',0.1,(t,l,s)=>{dim(.08);});
B('He pointed at Ukraine, where neither side','ky1',0.1,(t,l,s)=>{dim(.08);});
B('side controls the','ky3',0.1,(t,l,s)=>{dim(.08);});
B('The Nordics, he said, intend to control theirs.','gp6',0.1,(t,l,s)=>{dim(.08);});
B('to control theirs','dc9',0.1,(t,l,s)=>{dim(.08);});
B('That is a big promise. So let\'s test it,','rn12',0.1,(t,l,s)=>{dim(.08);tag('5 · THE WEAK SPOTS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('so let\'s test','rn17',0.1,(t,l,s)=>{dim(.08);});
B('because this is where the story gets uncomfortable.','rn20',0.1,(t,l,s)=>{dim(.08);});
B('First, the number.','ga2',0.1,(t,l,s)=>{dim(.08);chip('PROBLEM 1 · THE NUMBER',0,330,t,s.t0+0.4,C.amber);});
B('One defence outlet, Clash Report, gets close','gs1',0.1,(t,l,s)=>{dim(.08);});
B('to two hundred','gs3',0.1,(t,l,s)=>{dim(.08);});
B('but only by counting older aircraft','he1',0.1,(t,l,s)=>{dim(.08);});
B('and two-seat trainers.','gs5',0.1,(t,l,s)=>{dim(.08);});
B('The modern fleet is still arriving.','fc6',0.1,(t,l,s)=>{dim(.08);});
S('Finland has ordered sixty-four F-35s.',[25.0,64.6,5.0,5.2],(t,l,s)=>{one(FI_,t,s.t0,{fa:.4});cnt(64,[11.5,65.6],t,s.t0+.4,{size:220});jetS('f35',[11.0,68.2],t,s.t0+.7,320);tagLbl('ORDERED',pr([11.5,63.6])[0],pr([11.5,63.6])[1],YL,A(t,s.t0+.7,.3));if(t>s.t0+2.6){cnt(10,[39.5,65.6],t,s.t0+2.6,{size:220,col:'#ffd23c',dur:.7});tagLbl('DELIVERED BY OCTOBER',pr([39.5,63.6])[0],pr([39.5,63.6])[1],YL,A(t,s.t0+2.8,.3));}bottomTag('FINNISH F-35 PROGRAMME · OCT 2026',t,s.t0+1.0);});
B('and most of those are in the United States,','ff2',0.1,(t,l,s)=>{dim(.08);});
B('finnish pilots are','ff3',0.1,(t,l,s)=>{dim(.08);});
B('Finland\'s Hornets are due to retire around','gr1',0.1,(t,l,s)=>{dim(.08);});
B('around twenty thirty','gs4',0.1,(t,l,s)=>{dim(.08);});
B('Sweden plans seventy-two of the newest Gripens,','gq3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SWEDEN: 72 GRIPEN E ON ORDER',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('gripens and it','gv4',0.1,(t,l,s)=>{dim(.08);});
B('while it prepares to give sixteen older ones','gt1',0.1,(t,l,s)=>{dim(.08);});
B('older ones to','gv2',0.1,(t,l,s)=>{dim(.08);});
B('The target for the whole project to be fully working','ff1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('FULLY WORKING: 2028',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('is twenty twenty','gv3',0.1,(t,l,s)=>{dim(.08);});
B('Until then there is a gap,','hu1',0.1,(t,l,s)=>{dim(.08);});
B('and everyone in Moscow can read','pv3',0.1,(t,l,s)=>{dim(.08);});
B('Second, the limits.','rn16',0.1,(t,l,s)=>{dim(.08);chip('PROBLEM 2 · THE LIMITS',0,330,t,s.t0+0.4,C.amber);});
B('reuters is clear','rn15',0.1,(t,l,s)=>{dim(.08);});
B('Even at full strength, this force could not','rm2',0.1,(t,l,s)=>{dim(.08);});
B('a full scale','rm7',0.1,(t,l,s)=>{dim(.08);});
B('It is built to react faster than NATO can,','rn18',0.1,(t,l,s)=>{dim(.08);});
B('can and to','rn9',0.1,(t,l,s)=>{dim(.08);});
B('small for nato','rn19',0.1,(t,l,s)=>{dim(.08);});
B('A drone. A jammed GPS signal.','kv2',0.1,(t,l,s)=>{dim(.08);});
B('A strange aircraft on a Wednesday morning.','rw1',0.1,(t,l,s)=>{dim(.08);});
B('For the big war, the north would still need','fr1',0.1,(t,l,s)=>{dim(.08);});
B('need the united','fr2',0.1,(t,l,s)=>{dim(.08);});
B('And that brings us to the weakness','fq1',0.1,(t,l,s)=>{dim(.08);chip('PROBLEM 3 · INSIDE THE JET',0,330,t,s.t0+0.4,C.red);},{sx:[[0,'whoosh_long',-20]]});
B('the jets themselves','dc6',0.1,(t,l,s)=>{dim(.08);});
S('Norway, Denmark and Finland have ordered',[17.0,63.0,4.6,4.8],(t,l,s)=>{no(t,s.t0,{fa:.45});one(DK_,t,s.t0+.3,{fa:.45});one(FI_,t,s.t0+.6,{fa:.45});[['flag_no',[9.2,61.2],'52',[9.2,64.0]],['flag_dk',[9.3,56.0],'43',[15.4,56.0]],['flag_fi',[26.4,62.4],'64',[26.4,65.2]]].forEach((x,i)=>{cnt(+x[2],x[1],t,s.t0+.3+i*.4,{size:92,dur:.8});});cnt(159,[45.5,63.6],t,s.t0+1.9,{suf:' F-35s',size:136,dur:1.2});jetS('f35',[45.5,67.0],t,s.t0+2.1,360);bottomTag('ALL AMERICAN-MADE',t,s.t0+2.2);},{sx:[[0,'whoosh_long',-20]]});
B('Every one of those jets is American.','ff3',0.1,(t,l,s)=>{dim(.08);});
B('It needs American software,','fr4',0.1,(t,l,s)=>{dim(.08);});
B('American data and American','fq4',0.1,(t,l,s)=>{dim(.08);});
B('spare parts. There is','fr3',0.1,(t,l,s)=>{dim(.08);});
B('There is no evidence of a secret switch','dc2',0.1,(t,l,s)=>{dim(.08);chip('NO EVIDENCE OF A "KILL SWITCH"',0,330,t,s.t0+0.4,C.amber);});
B('that can turn','dc4',0.1,(t,l,s)=>{dim(.08);});
B('But nobody needs a switch.','dc1',0.1,(t,l,s)=>{dim(.08);});
B('A jet with no parts stays on the ground.','dc7',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('NO PARTS, NO FLIGHT',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('For years, that was a technical detail.','dc3',0.1,(t,l,s)=>{dim(.08);});
B('Then came Greenland.','gm2',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('In January, Donald Trump said that anything less',[-40.0,69.6,2.9,3.2],(t,l,s)=>{liftId(GL_,t,s.t0,'#8fd0ff',{h:7,fa:.4,lw:3});ping(P9.nuk,t,s.t0+.5,YL,60);pin9(P9.nuk,'NUUK',t,s.t0+.6,'#ffffff',{dy:54});bigLbl('GREENLAND',[-41,73.5],t,s.t0+.7,{size:110});bottomTag('JANUARY 2026',t,s.t0+.8);},{sx:[[0,'whoosh_long',-20]]});
S('Greenland belongs to the Kingdom of Denmark.',[-18.0,66.5,3.4,3.55],(t,l,s)=>{liftId(GL_,t,s.t0,'#8fd0ff',{h:6,fa:.4,lw:3});one(DK_,t,s.t0+.2,{fa:.6});neon([[9.5,56],[-10,63],[-30,66],P9.nuk],t,s.t0+.4,1.6,YL,{w:6});badge('flag_dk',[-41,72.6],70,t,s.t0+1.4);bottomTag('SELF-GOVERNING, INSIDE THE KINGDOM OF DENMARK',t,s.t0+.9);});
B('So for a few strange weeks, a NATO country','gm1',0.1,(t,l,s)=>{dim(.08);});
B('country was sending','gm3',0.1,(t,l,s)=>{dim(.08);});
B('to the Arctic to show it was serious,','gl1',0.1,(t,l,s)=>{dim(.08);});
B('and the ally it was worried about','gy1',0.1,(t,l,s)=>{dim(.08);});
B('was the one that built the fighters.','gx3',0.1,(t,l,s)=>{dim(.08);});
B('One Danish politician had seen it coming.','dc8',0.1,(t,l,s)=>{dim(.08);});
B('Rasmus Jarlov helped to choose the F-35','da3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('RASMUS JARLOV · DANISH MP',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('f-35 for denmark','da3',0.1,(t,l,s)=>{dim(.08);});
B('Back in twenty twenty-five, as chairman','dc8',0.1,(t,l,s)=>{dim(.08);});
B('of the parliament\'s','dc9',0.1,(t,l,s)=>{dim(.08);});
B('he wrote that','dc6',0.1,(t,l,s)=>{dim(.08);});
B('His fear was simple:','fq1',0.1,(t,l,s)=>{dim(.08);});
B('Washington could ground the jets','db2',0.1,(t,l,s)=>{dim(.08);});
B('just by stopping the parts.','fq3',0.1,(t,l,s)=>{dim(.08);});
B('In September, the crisis cooled down.','gx2',0.1,(t,l,s)=>{dim(.08);});
B('The United States, Denmark and Greenland signed','gx4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('22 SEPT 2026 · GREENLAND AGREEMENT',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('signed an agreement','gx7',0.1,(t,l,s)=>{dim(.08);});
B('Washington got a much larger military role','gx1',0.1,(t,l,s)=>{dim(.08);});
B('and Denmark says its sovereignty is untouched.','gw2',0.1,(t,l,s)=>{dim(.08);});
B('The agreement of course respects the sovereignty','na1',0.1,(t,l,s)=>{dim(.08);tag('ORIGINAL SOUND',t,s.t0,C.amber);});
B('But nobody in Copenhagen has forgotten','gx6',0.1,(t,l,s)=>{dim(.08);});
B('The country you depend on can change','gw4',0.1,(t,l,s)=>{dim(.08);});
B('And look at how Denmark has been spending.','da1',0.1,(t,l,s)=>{dim(.08);});
B('It ordered sixteen more F-35s,','db1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('DENMARK: +16 F-35s',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('because Europe does not yet','fb8',0.1,(t,l,s)=>{dim(.08);});
B('a stealth fighter of its own.','gq4',0.1,(t,l,s)=>{dim(.08);});
B('But for its new long-range air defence,','sb3',0.1,(t,l,s)=>{dim(.08);});
B('it turned down','sb6',0.1,(t,l,s)=>{dim(.08);});
B('and chose a French-Italian system instead.','sb7',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('CHOSEN: SAMP/T · FRANCE AND ITALY',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('system instead now','sb1',0.1,(t,l,s)=>{dim(.08);});
B('Now you can see','xt1',0.1,(t,l,s)=>{dim(.08);});
B('what Nordic Air Power really is.','fc4',0.1,(t,l,s)=>{dim(.08);});
B('On paper, it is a shield against Russia.','fc1',0.1,(t,l,s)=>{dim(.08);});
B('Underneath, it is also an insurance policy,','xt6',0.1,(t,l,s)=>{dim(.08);});
B('in case one day the Americans are late,','fr2',0.1,(t,l,s)=>{dim(.08);});
B('or busy, or simply','gw1',0.1,(t,l,s)=>{dim(.08);});
B('And Sweden, the one country in the group','mt10',0.1,(t,l,s)=>{dim(.08);});
B('group that builds','gp5',0.1,(t,l,s)=>{dim(.08);});
B('suddenly become very','gp1',0.1,(t,l,s)=>{dim(.08);});
B('Although even the Gripen flies with an engine','mt11',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('ENGINE BASED ON AN AMERICAN DESIGN',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('based on an','mt2',0.1,(t,l,s)=>{dim(.08);});
B('So what happens next?','xt3',0.1,(t,l,s)=>{dim(.08);tag('6 · WHAT HAPPENS NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('There are three ways this can go.','xt4',0.1,(t,l,s)=>{dim(.08);});
B('This is analysis, not certainty.','hc3',0.1,(t,l,s)=>{dim(.08);chip('ANALYSIS, NOT CERTAINTY',0,330,t,s.t0+0.4,C.amber);});
B('The most likely path is a slow squeeze.','tn2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('MOST LIKELY: A SLOW SQUEEZE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('More drones, more jamming, more Russian aircraft','tu1',0.1,(t,l,s)=>{dim(.08);});
B('more russian aircraft','tu2',0.1,(t,l,s)=>{dim(.08);});
B('and more mornings like December twenty-third.','pg2',0.1,(t,l,s)=>{dim(.08);});
B('The four air forces keep merging','xv2',0.1,(t,l,s)=>{dim(.08);});
B('one rule at a time.','fa3',0.1,(t,l,s)=>{dim(.08);});
B('If that is how it goes,','hs2',0.1,(t,l,s)=>{dim(.08);});
B('the first real test of this','xt8',0.1,(t,l,s)=>{dim(.08);});
B('will not be a battle.','hd2',0.1,(t,l,s)=>{dim(.08);});
B('It will be a question asked in a hurry:','co1',0.1,(t,l,s)=>{dim(.08);});
S('who gives the order to fire,',[21.0,60.6,5.4,5.7],(t,l,s)=>{one(FI_,t,s.t0,{fa:.4});one(SE_,t,s.t0+.2,{fa:.35});no(t,s.t0+.4,{fa:.35});unk([[31,61.4],[28,62],[26.4,62.3]],t,s.t0+.2,1.6);if(t>s.t0+1.6)tagLbl('OBJECT OVER FINLAND',pr([26.4,62.3])[0]+40,pr([26.4,62.3])[1]-72,RUC,A(t,s.t0+1.6,.3));if(t>s.t0+3){jetR('gripen',[[16.5,60.2],[20,60.7],[22.6,61.3]],t,s.t0+3,1.8,YL,270);pin9([16.5,60.2],'JET FROM SWEDEN',t,s.t0+3.2,YL,{dy:56});}if(t>s.t0+4.6)pin9(P9.orl,'BASE IN NORWAY',t,s.t0+4.6,NB,{dy:-56});bottomTag('HYPOTHETICAL EXAMPLE',t,s.t0+.8);});
B('A more dangerous path is a mistake.','hd4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('MORE DANGEROUS: A MISTAKE',W/2,H-150,YL,A(t,s.t0+.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('In the Finnish case, there were thirty-five','hc1',0.1,(t,l,s)=>{dim(.08);});
B('five minutes to','hc2',0.1,(t,l,s)=>{dim(.08);});
S('Over the narrow Gulf of Finland, there may be far fewer.',[25.4,59.85,7.3,7.6],(t,l,s)=>{one(FI_,t,s.t0,{fa:.25});pin9(P9.hel,'HELSINKI',t,s.t0+.2,'#ffffff',{dy:-54});pin9(P9.tal,'TALLINN',t,s.t0+.3,'#ffffff',{dy:56});ruler(P9.hel,P9.tal,'ABOUT 80 KM',t,s.t0+.6,YL);bottomTag('THE GULF OF FINLAND',t,s.t0+.8);});
B('A stray drone that hits an apartment block,','bg3',0.1,(t,l,s)=>{dim(.08);});
B('or a pilot who comes too close,','rw2',0.1,(t,l,s)=>{dim(.08);});
B('could force four governments','sf1',0.1,(t,l,s)=>{dim(.08);});
B('at a speed that no committee has ever managed.','sh6',0.1,(t,l,s)=>{dim(.08);});
B('And then there is the surprise. A peace deal','sh3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('THE SURPRISE: PEACE IN UKRAINE',W/2,H-150,YL,A(t,s.t0+.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('a peace deal','sh5',0.1,(t,l,s)=>{dim(.08);});
B('It sounds like good news for the north,','xu2',0.1,(t,l,s)=>{dim(.08);});
S('But it would also free Russian troops and aircraft',[33.5,59.0,4.2,4.4],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});one(FI_,t,s.t0,{fa:.3});no(t,s.t0,{fa:.3});neon([[37.5,48.5],[36.5,54],[31.5,59.6]],t,s.t0+.4,2.2,RUC,{w:7});neon([[37.8,48.5],[41,58],[35,67.8]],t,s.t0+1.0,2.4,RUC,{w:7});jetS('su30',[43.5,62.0],t,s.t0+2.4,260,true);neon(BFI,t,s.t0+2.4,1.0,YL,{w:7});bottomTag('ILLUSTRATIVE · FROM UKRAINE BACK TO NORTHERN BASES',t,s.t0+1.0);});
B('Denmark\'s military intelligence has warned that if the war stops,','su9',0.1,(t,l,s)=>{dim(.08);});
B('stops and europe','su3',0.1,(t,l,s)=>{dim(.08);});
B('Russia could be ready for a regional war','su10',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('DANISH INTELLIGENCE: ABOUT TWO YEARS',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('sea in about','su5',0.1,(t,l,s)=>{dim(.08);});
B('In Moscow, there must be people who remember','pu3',0.1,(t,l,s)=>{dim(.08);});
B('how this looked five years ago.','pv4',0.1,(t,l,s)=>{dim(.08);});
S('Finland, outside NATO.',[19.0,63.4,4.8,4.95],(t,l,s)=>{no(t,s.t0,{fa:.3});one(DK_,t,s.t0,{fa:.3});one(FI_,t,s.t0+.1,{col:GR,fa:.5});if(t>s.t0+1.6)one(SE_,t,s.t0+1.6,{col:GR,fa:.5});bigLbl('2021',[33.5,69.6],t,s.t0+.3,{size:120});neon(BFI,t,s.t0+.6,1.0,GR,{w:5});bottomTag('FIVE YEARS AGO',t,s.t0+.6);},{sx:[[0,'whoosh_long',-20]]});
B('Four small air forces, each on its own.','fc2',0.1,(t,l,s)=>{dim(.08);});
S('One war changed all of it.',[19.0,63.4,4.8,5.0],(t,l,s)=>{nor4(t,s.t0,{st:.2,fa:.5});f4(t,s.t0+.2,42,.2);bigLbl('2026',[33.5,69.6],t,s.t0+.3,{size:120});neon(BFI,t,s.t0+.9,1.4,YL,{w:8});},{sx:[[0,'whoosh_long',-20]]});
B('And when something crossed the Finnish border','ha4',0.1,(t,l,s)=>{dim(.08);});
B('it was no longer only Finland\'s problem.','ph2',0.1,(t,l,s)=>{dim(.08);});
B('Here is the question I want to leave with you.','xt5',0.1,(t,l,s)=>{dim(.08);});
B('If the Americans stepped back tomorrow,','rn6',0.1,(t,l,s)=>{dim(.08);});
B('would two hundred and fifty jets be enough?','xt7',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('WOULD 250 JETS BE ENOUGH? TELL US BELOW',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('Tell me in the comments.','xu1',0.1,(t,l,s)=>{dim(.08);});
B('And subscribe to Terrafile, so you see where','gb3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SUBSCRIBE TO TERRAFILE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
B('this goes next.','gb1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.6)tagLbl('SUBSCRIBE TO TERRAFILE',W/2,H-150,YL,A(t,s.t0+.6,.3));});
