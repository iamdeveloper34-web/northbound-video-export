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
  ctx.translate(0,-h);ctx.save();ctx.beginPath();path(feat);ctx.clip();ctx.drawImage(SNAP,0,0);if(o.flag&&IMG[o.flag]){const im=IMG[o.flag];const bb=fbboxF(feat);const bw=bb[2]-bb[0],bh=bb[3]-bb[1];const s=Math.max(bw/im.width,bh/im.height)*1.04;ctx.globalAlpha=a*(o.fa??.86);ctx.drawImage(im,(bb[0]+bb[2])/2-im.width*s/2,(bb[1]+bb[3])/2-im.height*s/2,im.width*s,im.height*s);ctx.globalAlpha=a*.18;ctx.globalCompositeOperation='multiply';ctx.drawImage(SNAP,0,0);ctx.globalCompositeOperation='source-over';}else{ctx.globalAlpha=a*(o.fa??.6);ctx.fillStyle=col;ctx.fillRect(0,-50,W,H+100);}
  ctx.globalAlpha=a*.22;ctx.globalCompositeOperation='screen';const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(0,-50,W,H+100);ctx.restore();
  ctx.globalAlpha=a;ctx.beginPath();path(feat);ctx.lineWidth=o.lw??4.5;ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.shadowColor='rgba(255,255,255,.8)';ctx.shadowBlur=10;ctx.stroke();ctx.restore();}
function fbboxF(f){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;polys.forEach(p=>p[0].forEach(c=>{const q=pr(c);if(!q)return;const [x,y]=q;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}));return [Math.max(x0,-300),Math.max(y0,-300),Math.min(x1,W+300),Math.min(y1,H+300)];}
const FL9={'643':'flag_ru','616':'flag_pl','440':'flag_lt','428':'flag_lv','233':'flag_ee','112':'flag_by','826':'flag_gb','250':'flag_fr','276':'flag_de','752':'flag_se','642':'flag_ro','040':'flag_at','840':'flag_us','246':'flag_fi','804':'flag_ua','703':'flag_sk','203':'flag_cz','191':'flag_hr','705':'flag_si','348':'flag_hu','100':'flag_bg'};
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
// ======================= NB21 MAPS =======================
const NB='#3d8bff';
const SPY=[['flagw_rc135',[18.75,55.25],.55,.17,.3,'#39ff6a','RC-135U','flag_us'],['flagw_rc135',[17.9,55.75],.6,.16,-.2,'#ffe14a','RIVET JOINT','flag_gb'],['flagw_awacs',[18.9,56.35],.7,.16,.1,'#4ad8ff','E-3 AWACS','flag_nato'],['flagw_rc135',[19.95,55.55],.45,.12,.2,'#ff9d2f','ARTEMIS','flag_us'],['flagw_il20',[17.2,56.55],.55,.15,-.3,'#d77bff','KORPEN','flag_se'],['flagw_rc135',[16.9,55.0],.45,.15,.4,'#ffffff','WC-135R','flag_us']];
function spies(t,t0,o={}){SPY.forEach(([k,c,rx,ry,rot,col],i)=>{if(o.only&&!o.only.includes(i))return;orbiter(k,c,rx,ry,rot,t,t0+(o.gap??.3)*i,col,{L:o.L||112,ph:i*.17,sp:.07,w:4.5});});}
function balt(t,t0,o={}){liftId('616',t,t0,NB,{h:8,fa:o.fa??.7,lw:3});liftId('440',t,t0+.1,NB,{h:8,fa:o.fa??.7,lw:3});liftKal(t,t0+.3,{h:22});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- CLOSE ----

Object.assign(V,{rj1:['foot/nb21/rj1.mp4','DVIDS'],aw2:['foot/nb21/aw2.mp4','DVIDS'],mb2:['foot/nb21/mb2.mp4','NATO'],mb3:['foot/nb21/mb3.mp4','NATO'],mkn:['foot/nb21/mkn.mp4','Kaliningrad Region Tourism Information Centre'],ro2:['foot/nb21/ro2.mp4','DVIDS'],mel:['foot/nb21/mel.mp4','© European Union'],aw3:['foot/nb21/aw3.mp4','DVIDS'],rjb3:['foot/nb21/rjb3.mp4','DVIDS'],mel2:['foot/nb21/mel2.mp4','© European Union'],ro4:['foot/nb21/ro4.mp4','DVIDS'],mvt:['foot/nb21/mvt.mp4','© European Union / European Parliament'],ms3:['foot/nb21/ms3.mp4','NATO'],me1:['foot/nb21/me1.mp4','NATO'],rj2:['foot/nb21/rj2.mp4','DVIDS'],rjb2:['foot/nb21/rjb2.mp4','DVIDS'],rjb4:['foot/nb21/rjb4.mp4','DVIDS'],rjb5:['foot/nb21/rjb5.mp4','DVIDS'],ma1:['foot/nb21/ma1.mp4','NATO'],aw1:['foot/nb21/aw1.mp4','DVIDS'],wc1:['foot/nb21/wc1.mp4','DVIDS'],wc2:['foot/nb21/wc2.mp4','DVIDS'],wc4:['foot/nb21/wc4.mp4','DVIDS'],wc3:['foot/nb21/wc3.mp4','DVIDS'],nb4:['foot/nb21/nb4.mp4','DVIDS'],pk1:['foot/nb21/pk1.mp4','kremlin.ru · 2 Jul 2026'],ro5:['foot/nb21/ro5.mp4','DVIDS'],bt2:['foot/nb21/bt2.mp4','DVIDS'],aw4:['foot/nb21/aw4.mp4','DVIDS'],mf1:['foot/nb21/mf1.mp4','NATO'],sc4:['foot/nb21/sc4.mp4','DVIDS'],me2:['foot/nb21/me2.mp4','NATO'],mb1:['foot/nb21/mb1.mp4','NATO'],bt3:['foot/nb21/bt3.mp4','DVIDS'],bi3:['foot/nb21/bi3.mp4','DVIDS'],ms4:['foot/nb21/ms4.mp4','NATO'],ro1:['foot/nb21/ro1.mp4','DVIDS'],ms2:['foot/nb21/ms2.mp4','NATO'],bt4:['foot/nb21/bt4.mp4','DVIDS'],nb1:['foot/nb21/nb1.mp4','DVIDS'],bi4:['foot/nb21/bi4.mp4','DVIDS'],bt1:['foot/nb21/bt1.mp4','DVIDS'],bi1:['foot/nb21/bi1.mp4','DVIDS'],sc3:['foot/nb21/sc3.mp4','DVIDS'],nb2:['foot/nb21/nb2.mp4','DVIDS'],sc1:['foot/nb21/sc1.mp4','DVIDS'],ma2:['foot/nb21/ma2.mp4','NATO'],mb4:['foot/nb21/mb4.mp4','NATO'],bi2:['foot/nb21/bi2.mp4','DVIDS'],nb3:['foot/nb21/nb3.mp4','DVIDS'],bp2:['foot/nb21/bp2.mp4','DVIDS'],bp3:['foot/nb21/bp3.mp4','DVIDS'],aw8:['foot/nb21/aw8.mp4','DVIDS'],sc2:['foot/nb21/sc2.mp4','DVIDS'],aw9:['foot/nb21/aw9.mp4','DVIDS'],bp1:['foot/nb21/bp1.mp4','DVIDS'],miw:['foot/nb21/miw.mp4','NATO'],aw7:['foot/nb21/aw7.mp4','DVIDS'],aw5:['foot/nb21/aw5.mp4','DVIDS'],aw10:['foot/nb21/aw10.mp4','DVIDS'],bi5:['foot/nb21/bi5.mp4','DVIDS'],mbw:['foot/nb21/mbw.mp4','NATO'],mbw2:['foot/nb21/mbw2.mp4','NATO'],mr1:['foot/nb21/mr1.mp4','NATO'],mf3:['foot/nb21/mf3.mp4','NATO'],mb5:['foot/nb21/mb5.mp4','NATO'],mr3:['foot/nb21/mr3.mp4','NATO'],mf2:['foot/nb21/mf2.mp4','NATO'],mr2:['foot/nb21/mr2.mp4','NATO']});
S('Six NATO spy planes circled Kaliningrad in a single day.',[19.0,55.45,7.5,7.95],(t,l,s)=>{balt(t,s.t0+.1);bigLbl('KALININGRAD',P9.kal,t,s.t0+1.0,{dy:70,size:50});spies(t,s.t0+1.4);if(t>s.t0+3.2)tagLbl('6 AIRCRAFT · 4 FLAGS · 1 DAY',W/2,H-150,'#39ff6a',A(t,s.t0+3.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Now Putin says he will arm it.',[21.0,54.9,8.0,8.35],(t,l,s)=>{balt(t,s.t0-2);neon([[28,55.6],[24.5,55.2],[21.3,54.85]],t,s.t0+.2,1.2,'#ff3b2f',{w:6});icon3('flagw_launcher_truck',[20.4,54.75],170,t,s.t0+1.3);icon3('flagw_radar_dish',[21.4,54.8],120,t,s.t0+1.6);icon3('flagw_airbase',[20.0,54.55],130,t,s.t0+1.9);});
B('On Wednesday, flight trackers watched American, British,','rj1',0.1,(t,l,s)=>{dim(.08);});
B('Swedish, and NATO surveillance aircraft','aw2',0.1,(t,l,s)=>{dim(.08);});
B('work the skies over the Baltic Sea.','mb2',0.1,(t,l,s)=>{dim(.08);});
B('Many of them pointed straight at Russia\'s most isolated piece','mb3',0.1,(t,l,s)=>{dim(.08);});
S('Less than 24 hours later, Vladimir Putin',[30,50,4,4],(t,l,s)=>{bg(1);still('img_putin_w',t,s,'kremlin.ru · CC BY 4.0');});
S('We will strengthen our military component and defense',[30,50,4,4],(t,l,s)=>stmt('img_ss_putin','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'TASS · 10 DEC 2026'}));
B('And behind that promise is a story Moscow has','mkn',0.1,(t,l,s)=>{dim(.08);});
B('been pushing for a week.','ro2',0.1,(t,l,s)=>{dim(.08);});
S('Russia claims Europe is planning to blockade Kaliningrad',[20.1,55.0,7.5,7.9],(t,l,s)=>{balt(t,s.t0);ring9(P9.kal,200,t,s.t0+.6,'#ff3b2f',{dash:[22,14],w:8});[[18.9,55.3],[19.3,55.6],[20.2,55.6],[19.0,54.9]].forEach((p,i)=>icon3('flagw_warship',p,70,t,s.t0+1.0+i*.25,{rot:i*.6}));if(t>s.t0+1.6)tagLbl('RUSSIAN CLAIM: "BLOCKADE"',W/2,H-150,'#ff3b2f',A(t,s.t0+1.6,.3));});
B('Britain and France say the evidence for that claim is fake.','mel',0.1,(t,l,s)=>{dim(.08);});
B('By the end of this video, you\'ll','aw3',0.1,(t,l,s)=>{dim(.08);});
B('know what six spy planes in one day','rjb3',0.1,(t,l,s)=>{dim(.08);});
B('You\'ll know how a call that Britain and France say never','mel2',0.1,(t,l,s)=>{dim(.08);});
B('happened ended with Putin promising new weapons','ro4',0.1,(t,l,s)=>{dim(.08);});
B('on NATO\'s border.','mb3',5.49,(t,l,s)=>{dim(.08);});
B('And you\'ll know why 1,493 broken rules','mvt',0.1,(t,l,s)=>{dim(.08);});
S('on one Lithuanian highway could become',[30,50,4,4],(t,l,s)=>{bg(1);still('img_kyb',t,s,'VSAT · State Border Guard Service of Lithuania');});
B('Moscow\'s next flashpoint.','ms3',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start in the sky over the Baltic.','me1',0.1,(t,l,s)=>{dim(.08);tag('1 · SIX SPY PLANES',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday, December 9, flight trackers',[18.0,55.9,6.8,7.3],(t,l,s)=>{balt(t,s.t0);liftId('752',t,s.t0+.2,NB,{h:6,fa:.55,lw:3});spies(t,s.t0+1.0,{gap:.55});SPY.forEach(([k,c,rx,ry,rot,col,lab,fl],i)=>{const tt=s.t0+1.2+i*.55;if(t>tt){const [x,y]=pr([c[0],c[1]+ry+.17]);badge(fl,null,24,t,tt,{xy:[x-80,y]});tagLbl(lab,x+20,y,col,A(t,tt,.3));}});if(t>s.t0+5)tagLbl('6 AIRCRAFT · 4 FLAGS · 1 DAY',W/2,H-130,'#39ff6a',A(t,s.t0+5,.3));},{sx:[[0,'whoosh_long',-20]]});
B('From the United States came an RC-135U combat','rj2',0.1,(t,l,s)=>{dim(.08);});
B('sent, built to record the signature of enemy radars,','rjb2',0.1,(t,l,s)=>{dim(.08);});
B('and a US Army jet called Artemis packed with sensors.','rjb4',0.1,(t,l,s)=>{dim(.08);});
B('Both spent hours on the approaches to Kaliningrad.','rjb5',0.1,(t,l,s)=>{dim(.08);});
S('Britain sent its RC-135W Rivet joint,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_rc135',t,s,'© UK MOD Crown copyright');});
B('an electronic eavesdropping aircraft.','rjb5',4.09,(t,l,s)=>{dim(.08);});
S('Sweden flew its Korpen Signals Intelligence jet,',[17.6,57.6,6.6,6.9],(t,l,s)=>{liftId('752',t,s.t0,NB,{h:10});badge('flag_se',[15.2,58.6],40,t,s.t0+.4);orbiter('flagw_il20',[18.4,56.9],.8,.22,-.3,t,s.t0+.3,'#d77bff',{L:120,sp:.08,lab:'KORPEN SIGINT',ld:.6});});
B('and above them all, a NATO E3 AWACS,','ma1',0.1,(t,l,s)=>{dim(.08);});
B('the flying radar that builds the air picture','aw1',0.1,(t,l,s)=>{dim(.08);});
B('The sixth plane was the strangest,','wc1',0.1,(t,l,s)=>{dim(.08);});
B('a US WC-135R Constant Phoenix.','wc2',0.1,(t,l,s)=>{dim(.08);});
B('Its job is to sniff the air for radioactive particles.','wc4',0.1,(t,l,s)=>{dim(.08);});
S('The tracking site that logged it',[34,55.5,4.6,4.9],(t,l,s)=>{liftId('643',t,s.t0,'#ff2a1f',{h:10,fa:.55,lw:3});pin9([43.35,54.93],'SAROV',t,s.t0+.6,'#ff3b2f');mover('flagw_rc135',[[0.5,52.4],[10,54.5],[16.9,55.0]],t,s.t0+.3,2.4,'#ffffff',{L:90});if(t>s.t0+7.3)tagLbl('NO CONFIRMED LINK',W/2,H-150,'#ffd23c',A(t,s.t0+7.3,.3));});
B('To be clear, no link between that plane','wc3',0.1,(t,l,s)=>{dim(.08);chip('NO CONFIRMED LINK',0,330,t,s.t0+0.3,C.amber);});
B('Now pause and think about what that combination means.','nb4',0.1,(t,l,s)=>{dim(.08);});
S('One spy plane gives you a snapshot.',[19.1,55.3,7.55,7.85],(t,l,s)=>{balt(t,s.t0-2);spies(t,s.t0-2,{only:[0],gap:0,L:125});cone(SPY[0][1],P9.kal,t,s.t0+.3,'rgba(57,255,106,.85)',{sp:.18});if(t>s.t0+3.4){spies(t,s.t0+3.4,{only:[1,2,3,4,5],gap:.15,L:110});SPY.slice(1).forEach(([k,c,rx,ry,rot,col],i)=>cone(c,P9.kal,t,s.t0+3.6+i*.2,col.replace('#','#')+'cc',{sp:.16}));}icon3('flagw_radar_dish',[20.2,54.75],120,t,s.t0+6.6,{lab:'RADARS',col:'#39ff6a'});icon3('flagw_launcher_truck',[21.2,54.6],130,t,s.t0+7.4,{lab:'AIR DEFENCES',col:'#4ad8ff'});});
S('And there is only one place on that map',[19.6,55.2,7.3,7.9],(t,l,s)=>{balt(t,s.t0-2);spies(t,s.t0-2,{gap:0,L:100});ring9(P9.kal,160,t,s.t0+2.2,'#ff3b2f',{w:8});bigLbl('KALININGRAD',P9.kal,t,s.t0+3.4,{dy:0,size:70});});
S('Kaliningrad is a piece of Russia that doesn\'t touch Russia.',[27,55.3,5.6,5.9],(t,l,s)=>{liftId('643',t,s.t0,'#ff2a1f',{h:10,fa:.75,lw:3});liftKal(t,s.t0+.6,{h:24});liftId('440',t,s.t0+2.2,NB,{h:8});liftId('428',t,s.t0+2.4,NB,{h:8});liftId('112',t,s.t0+2.6,NB,{h:8,fa:.7});liftId('616',t,s.t0+5.0,NB,{h:8});if(t>s.t0+1.0)tagLbl('NO LAND LINK TO RUSSIA',W/2,H-150,'#ff3b2f',A(t,s.t0+1.0,.3));});
B('It is the home of Russia\'s Baltic fleet.','ro2',2.69,(t,l,s)=>{dim(.08);});
B('And in October, Putin warned that Russia','pk1',0.1,(t,l,s)=>{dim(.08);});
B('could use all types of weapons,','ro5',0.1,(t,l,s)=>{dim(.08);});
B('including nuclear ones, if NATO ever attacked it.','bt2',0.1,(t,l,s)=>{dim(.08);});
S('But here is the twist.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_il20',t,s,'© UK MOD Crown copyright');});
S('In the same week,',[18.2,54.75,7.8,8.15],(t,l,s)=>{liftId('616',t,s.t0,NB,{h:8});liftKal(t,s.t0+.1,{h:18});pin9([19.03,54.03],'MALBORK',t,s.t0+.5,NB,{dy:60});pin9([16.86,54.58],'USTKA',t,s.t0+.7,NB,{dy:60});mover('flagw_il20',[[20.0,55.1],[18.5,55.0],[17.0,54.95]],t,s.t0+1.0,4.0,'#ff3b2f',{L:110});mover('flagw_fighter_jet',[[19.03,54.03],[18.4,54.6],[17.3,54.85]],t,s.t0+2.4,3.0,'#3d8bff',{L:80});mover('flagw_fighter_jet',[[19.13,54.0],[18.5,54.5],[17.4,54.75]],t,s.t0+2.6,3.0,'#3d8bff',{L:80});if(t>s.t0+5.6&&t<s.t0+11)tagLbl('4 INTERCEPTS IN 6 DAYS',W/2,H-150,'#ffd23c',A(t,s.t0+5.6,.3));if(t>s.t0+11){}if(t>s.t0+11)tagLbl('TRANSPONDER OFF · NO FLIGHT PLAN',W/2,H-150,'#ff3b2f',A(t,s.t0+11,.3));},{sx:[[0,'whoosh_long',-20]]});
B('According to Poland\'s defense ministry,','aw4',0.1,(t,l,s)=>{dim(.08);chip('TRANSPONDER OFF · NO FLIGHT PLAN',0,330,t,s.t0+0.5,C.red);});
B('Poland\'s defense minister','mf1',0.1,(t,l,s)=>{dim(.08);});
B('said it did not enter Polish airspace,','sc4',0.1,(t,l,s)=>{dim(.08);});
B('but it posed a threat to other aircraft.','me2',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','mb1',0.1,(t,l,s)=>{dim(.08);});
B('Six aircraft can map Kaliningrad\'s defenses in a single day','bt3',0.1,(t,l,s)=>{dim(.08);});
B('and Russia is flying its own spy plane right back at NATO.','bi3',0.1,(t,l,s)=>{dim(.08);});
B('And if you want to know why Moscow suddenly treats','ms4',0.1,(t,l,s)=>{dim(.08);});
B('all of this as a threat to take Kaliningrad,','ro1',0.1,(t,l,s)=>{dim(.08);});
B('you have to go back one week','bt3',4.35,(t,l,s)=>{dim(.08);tag('2 · THE CALL THAT NEVER HAPPENED',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('to a phone call that Britain and France say never happened.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_duo',t,s,'Présidence de la République · GOV.UK');});
S('On Thursday, December 3rd,',[30,50,4,4],(t,l,s)=>stmt('img_ss_mod',null,'flag_ru','','',t,s,C.red,{src:'THE MOSCOW TIMES · 3 DEC 2026'}));
S('It claimed that European powers led by Britain',[8,54,4.7,5.0],(t,l,s)=>{liftId('826',t,s.t0,'#fff',{h:10});liftId('250',t,s.t0+.3,'#fff',{h:10});liftKal(t,s.t0+.6,{h:20});neon([[-1.5,52.5],[8,55.5],[19.8,54.8]],t,s.t0+1.2,1.8,'#ff3b2f',{w:5});neon([[2.4,47.5],[12,52.5],[19.8,54.6]],t,s.t0+1.5,1.8,'#ff3b2f',{w:5});ring9(P9.kal,70,t,s.t0+3,'#ff3b2f',{dash:[12,8]});if(t>s.t0+.8)tagLbl('RUSSIAN DEFENCE MINISTRY CLAIM',W/2,H-150,'#ff3b2f',A(t,s.t0+.8,.3));});
B('It said British intelligence was overseeing the plan','ms2',0.1,(t,l,s)=>{dim(.08);});
B('and it warned that Russia would act decisively','ro5',2.35,(t,l,s)=>{dim(.08);});
B('and proportionally with all available forces and means.','bt4',0.1,(t,l,s)=>{dim(.08);});
B('Where did that come from?','nb1',0.1,(t,l,s)=>{dim(.08);});
B('a so-called transcript appeared online.','bi4',0.1,(t,l,s)=>{dim(.08);});
S('It claimed to be a private call',[30,50,4,4],(t,l,s)=>{bg(1);still('img_duo',t,s,'Présidence de la République · GOV.UK');});
S('In it, Burnham supposedly says it would be good for Russia',[30,50,4,4],(t,l,s)=>{bg(1);still('img_burn10',t,s,'Crown copyright · No. 10 Downing Street (OGL)');});
B('It first appeared on Telegram','bt1',0.1,(t,l,s)=>{dim(.08);});
B('then spread through Russian state media.','bi1',0.1,(t,l,s)=>{dim(.08);});
B('On Friday, December 4th,','sc3',0.1,(t,l,s)=>{dim(.08);});
B('Moscow summoned the British and French ambassadors over it.','nb2',0.1,(t,l,s)=>{dim(.08);});
B('Britain and France answered together.','sc1',0.1,(t,l,s)=>{dim(.08);});
B('The call, they said, did not happen.','ms3',3.49,(t,l,s)=>{dim(.08);});
S('They called the document a crude attempt at disinformation',[30,50,4,4],(t,l,s)=>stmt('img_ss_fake',null,null,'','',t,s,C.amber,{src:'CBS NEWS · 4 DEC 2026'}));
B('and irresponsible nuclear threats.','ma2',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin still insists it is genuine,','mb4',0.1,(t,l,s)=>{dim(.08);});
B('but it has offered no evidence.','nb4',4.35,(t,l,s)=>{dim(.08);});
S('Then on Sunday,',[25.3,54.6,8.4,8.7],(t,l,s)=>{liftId('440',t,s.t0,NB,{h:8});liftId('112',t,s.t0+.1,NB,{h:8,fa:.6});pin9(P9.med,'MEDININKAI',t,s.t0+.4,'#ffd23c');badge('flag_fr',null,40,t,s.t0+.8,{xy:pr([25.35,54.85])});});
S('went to Lithuania\'s border and said it directly.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_barrotb',t,s,'VSAT · State Border Guard Service of Lithuania · French Embassy in Lithuania');});
S('Europe has no intention of blockading Kaliningrad.',[30,50,4,4],(t,l,s)=>stmt('img_ss_barrot','ph_barrot','flag_fr','JEAN-NOËL BARROT','FOREIGN MINISTER, FRANCE',t,s,C.cyan,{src:'AFP · 6 DEC 2026'}));
B('designed to turn the roles upside down.','bi2',0.1,(t,l,s)=>{dim(.08);});
B('Normally, a story like this dies there,','ms4',3.05,(t,l,s)=>{dim(.08);});
B('Because today, at his year-end press conference,','ro4',3.79,(t,l,s)=>{dim(.08);});
S('Putin was asked about that same call.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_putin_w',t,s,'kremlin.ru · CC BY 4.0');});
S('He said Russia cannot simply ignore such statements',[30,50,4,4],(t,l,s)=>stmt('img_ss_putin2','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'TASS · 10 DEC 2026'}));
S('on Russian ships in the Baltic.',[19.6,55.9,6.6,6.9],(t,l,s)=>{balt(t,s.t0-2);icon3('flagw_cargo_ship',[19.5,56.3],90,t,s.t0+.3,{rot:.9});if(t>s.t0+3.4){const [x,y]=pr([19.5,56.3]);boom(x,y,t,s.t0+3.4);}if(t>s.t0+3.6)tagLbl('NOVEMBER · RUSSIAN CARGO SHIP HIT BY DRONES',W/2,H-150,'#ff3b2f',A(t,s.t0+3.6,.3));});
B('and caught fire and the crew had to be evacuated.','bt2',5.09,(t,l,s)=>{dim(.08);});
S('Then he made his promise.',[21.2,54.95,7.5,7.9],(t,l,s)=>{balt(t,s.t0);neon([P9.mos,[30,56],[24.5,55.3],[21.3,54.85]],t,s.t0+.2,1.4,'#ff3b2f',{w:6});icon3('flagw_launcher_truck',[20.3,54.85],150,t,s.t0+2.4,{a:.9});icon3('flagw_radar_dish',[21.4,54.75],110,t,s.t0+2.8);icon3('flagw_airbase',[20.1,54.5],120,t,s.t0+3.2);if(t>s.t0+3.6)tagLbl('WHICH WEAPONS? WHEN? NOT SAID',W/2,H-150,'#ffd23c',A(t,s.t0+11,.3));});
B('He did not say which weapons or when.','ro1',3.62,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','bt1',4.55,(t,l,s)=>{dim(.08);});
B('A transcript that Britain and France call fake','nb3',0.1,(t,l,s)=>{dim(.08);});
B('has become Moscow\'s public reason','ro5',5.77,(t,l,s)=>{dim(.08);});
B('to add more military power to an enclave','bp2',0.1,(t,l,s)=>{dim(.08);});
B('sitting between two NATO countries.','mb4',3.59,(t,l,s)=>{dim(.08);});
B('If you haven\'t subscribed yet,','me2',4.05,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · WE COVER IT THE SAME DAY',0,330,t,s.t0+0.4,C.red);});
B('When Russia names those weapons,','bp3',0.1,(t,l,s)=>{dim(.08);});
B('And while Moscow and Western capitals argue over words,','aw8',0.1,(t,l,s)=>{dim(.08);});
B('the real friction is happening somewhere much more ordinary','sc2',0.1,(t,l,s)=>{dim(.08);tag('3 · THE ROAD THROUGH LITHUANIA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('on a highway across Lithuania.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_kyb',t,s,'VSAT · State Border Guard Service of Lithuania');});
S('To drive from mainland Russia to Kaliningrad,',[24.2,54.75,6.8,7.1],(t,l,s)=>{liftId('643',t,s.t0,'#ff2a1f',{h:10,fa:.7});liftKal(t,s.t0+.1,{h:18});liftId('440',t,s.t0+.2,NB,{h:10});liftId('112',t,s.t0+.3,NB,{h:8,fa:.6});liftId('616',t,s.t0+.3,NB,{h:6,fa:.5});mover('flagw_car',[[30.5,54.4],[27.5,54.5],[25.75,54.54],[25.2,54.65],[23.95,54.63],[23.35,54.56],[22.76,54.64],[21.0,54.72]],t,s.t0+.8,6.0,'#ffd23c',{L:56,w:6});if(t>s.t0+6)tagLbl('~235 KM · ~3 HOURS · 24-HOUR LIMIT',W/2,H-150,'#ffd23c',A(t,s.t0+6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Last year, about 13,000 cars','aw9',0.1,(t,l,s)=>{dim(.08);chip('~13,000 RUSSIAN CARS IN 2025',0,330,t,s.t0+0.3,C.amber);});
S('And according to Lithuanian authorities,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_sal',t,s,'VSAT · State Border Guard Service of Lithuania');});
S('360 in 2024,',[24,55,5,5],(t,l,s)=>{bg(.82);bars9([['2024',360,'#3d8bff'],['2025',1493,'#ff3b2f']],t,s.t0,W/2-290,H-260,{bw:200,hmax:520});if(t>s.t0+1.6)txt('×4',W/2+430,H/2-60,{size:130,weight:800,color:'#ff3b2f',a:A(t,s.t0+1.6,.3)});txt('TRANSIT VIOLATIONS',W/2,140,{size:54,align:'center',weight:800});});
B('So on December 6th,','bp1',0.1,(t,l,s)=>{dim(.08);});
S('Lithuania\'s Interior Ministry put forward a draft order.',[30,50,4,4],(t,l,s)=>stmt('img_ss_transit',null,'flag_lt','','',t,s,C.amber,{src:'UNITED24 MEDIA · 7 DEC 2026'}));
S('Russian drivers would be allowed to use',[24.1,54.6,7.75,8.1],(t,l,s)=>{liftId('440',t,s.t0,NB,{h:10});liftKal(t,s.t0+.1,{h:18});liftId('112',t,s.t0+.1,NB,{h:6,fa:.55});const R1=[P9.sal,[25.22,54.65],[23.95,54.63],[23.35,54.56],[23.03,54.65],P9.kyb],R2=[P9.med,[25.22,54.65],[23.95,54.63],[23.35,54.56],[23.03,54.65],P9.kyb];neon(R1,t,s.t0+.6,2.4,'#ffd23c',{w:7});neon(R2,t,s.t0+1.0,2.4,'#39ff6a',{w:7});icon3('flagw_border_checkpoint',P9.sal,90,t,s.t0+6.0,{lab:'ŠALČININKAI'});icon3('flagw_border_checkpoint',P9.med,90,t,s.t0+6.4,{lab:'MEDININKAI'});icon3('flagw_border_checkpoint',P9.kyb,90,t,s.t0+8.0,{lab:'KYBARTAI'});if(t>s.t0+10.6){mover('flagw_car',R2,t,s.t0+10.6,4.5,'#39ff6a',{L:52,w:3});tagLbl('NO DETOURS',W/2,H-150,'#ff3b2f',A(t,s.t0+10.8,.3));}});
S('The order is still a draft.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_sal',t,s,'VSAT · State Border Guard Service of Lithuania');chip('DRAFT · NOT SIGNED',0,330,t,s.t0+0.3,C.amber);});
B('But here\'s the twist.','miw',0.1,(t,l,s)=>{dim(.08);});
B('Lithuania had pulled back.','aw7',0.1,(t,l,s)=>{dim(.08);});
S('it suspended an extra deployment',[30,50,4,4],(t,l,s)=>stmt('img_ss_troops','ph_kaunas','flag_lt','ROBERTAS KAUNAS','DEFENCE MINISTER, LITHUANIA',t,s,C.cyan,{src:'KYIV POST · DEC 2026'}));
B('The Defense Minister, Robertus Kaunas,','miw',4.75,(t,l,s)=>{dim(.08);});
B('said Lithuania saw no Russian troop','aw5',0.1,(t,l,s)=>{dim(.08);});
B('And he added that the troops can be brought back','aw10',0.1,(t,l,s)=>{dim(.08);});
S('So Lithuania is lowering the military temperature',[30,50,4,4],(t,l,s)=>{bg(1);still('img_med',t,s,'VSAT · State Border Guard Service of Lithuania');});
B('And Europe is still sending a signal.','bi5',0.1,(t,l,s)=>{dim(.08);});
S('At that same border visit,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_barrotb',t,s,'VSAT · State Border Guard Service of Lithuania · French Embassy in Lithuania');});
B('France announced that around 150 soldiers','mbw',0.1,(t,l,s)=>{dim(.08);chip('~150 FRANCO-GERMAN BRIGADE TROOPS',0,330,t,s.t0+0.8,C.amber);});
B('will train in Lithuania in the coming weeks,','mbw2',0.1,(t,l,s)=>{dim(.08);});
S('Moscow went the other way.',[18,52,5.0,5.3],(t,l,s)=>{['616','440','428','233','642','100','703','348','203','705','191'].forEach((id,i)=>liftId(id,t,s.t0+.3+i*.12,NB,{h:8,fa:.8,lw:3}));pin9([16.37,48.21],'VIENNA',t,s.t0+1.8,'#ffd23c');if(t>s.t0+3.4)tagLbl('MOSCOW: "WITHDRAW FROM CENTRAL & EASTERN EUROPE"',W/2,H-150,'#ff3b2f',A(t,s.t0+3.4,.3));});
B('NATO Secretary General Mark Ruta\'s answer was short.','mr1',0.1,(t,l,s)=>{dim(.08);});
S('Romania called the demand unacceptable.',[30,50,4,4],(t,l,s)=>stmt('img_ss_rutte','ph_rutte','flag_nato','MARK RUTTE','NATO SECRETARY GENERAL',t,s,C.cyan,{src:'AL JAZEERA · 7 DEC 2026'}));
B('So that\'s the third answer.','bt4',5.89,(t,l,s)=>{dim(.08);});
S('A highway with four times more violations',[30,50,4,4],(t,l,s)=>{bg(1);still('img_med',t,s,'VSAT · State Border Guard Service of Lithuania');});
B('And every new rule on it','aw3',2.29,(t,l,s)=>{dim(.08);});
B('can be sold in Moscow','mb1',2.32,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','me1',3.69,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('What can six spy planes see in one day?',[19.0,55.45,7.5,7.8],(t,l,s)=>{balt(t,s.t0);spies(t,s.t0+.3,{gap:.15});if(t>s.t0+6.8)mover('flagw_il20',[[20.0,55.1],[18.5,55.0],[17.0,54.95]],t,s.t0+6.8,4,'#ff3b2f',{L:105});},{sx:[[0,'whoosh_long',-20]]});
B('while Russia flies its own spy plane back at Poland.','bi4',3.65,(t,l,s)=>{dim(.08);});
S('How did a call that Britain and France say never happened',[30,50,4,4],(t,l,s)=>{bg(1);still('img_duo',t,s,'Présidence de la République · GOV.UK');});
B('Moscow turned an unproven transcript','nb1',3.85,(t,l,s)=>{dim(.08);});
S('then into Putin\'s promise.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_putin_w',t,s,'kremlin.ru · CC BY 4.0');});
B('And why does one Lithuanian highway matter?','sc4',3.39,(t,l,s)=>{dim(.08);});
S('Because nearly 1,500 violations led to a draft rule',[30,50,4,4],(t,l,s)=>{bg(1);still('img_sal',t,s,'VSAT · State Border Guard Service of Lithuania');});
B('So what happens next?','mf3',0.1,(t,l,s)=>{dim(.08);});
S('Most likely, Russia announces specific deployments',[20.4,54.85,7.7,8.1],(t,l,s)=>{balt(t,s.t0);[['flagw_launcher_truck',[20.3,54.95],190],['flagw_radar_dish',[21.5,54.8],140],['flagw_airbase',[20.6,54.45],160]].forEach(([k,p,w],i)=>icon3(k,p,w,t,s.t0+.6+i*.4));if(t>s.t0+10.9)spies(t,s.t0+10.9,{gap:.1,L:96});});
B('And NATO\'s surveillance flights over the Baltic','mf1',1.52,(t,l,s)=>{dim(.08);});
B('Possible, Lithuania signs the transit order','bt1',6.87,(t,l,s)=>{dim(.08);});
B('and Moscow answers with its own restrictions','mb5',0.1,(t,l,s)=>{dim(.08);});
B('turning a traffic rule into a diplomatic crisis.','sc3',2.65,(t,l,s)=>{dim(.08);});
S('The wild card, an incident in the air,',[18.2,55.0,8.3,8.6],(t,l,s)=>{liftKal(t,s.t0-2,{h:16});liftId('616',t,s.t0-2,NB,{h:6});mover('flagw_il20',[[19.8,55.2],[18.6,55.1],[17.4,55.0]],t,s.t0+.3,6,'#ff3b2f',{L:120});mover('flagw_fighter_jet',[[18.6,54.4],[18.3,54.85],[17.6,55.06]],t,s.t0+2.2,4,'#3d8bff',{L:80});if(t>s.t0+5.5){const [x,y]=pr([17.6,55.05]);ring9([17.6,55.05],90,t,s.t0+5.5,'#ffd23c',{w:6});}});
B('Three signals to watch.','aw2',2.72,(t,l,s)=>{dim(.08);});
B('One, whether Russia names the weapons','wc1',3.02,(t,l,s)=>{dim(.08);tag('1 · NAMED WEAPONS',t,s.t0,C.amber);});
S('Two, whether Lithuania signs the transit order',[30,50,4,4],(t,l,s)=>{bg(1);still('img_kyb',t,s,'VSAT · State Border Guard Service of Lithuania');tag('2 · THE TRANSIT ORDER',t,s.t0,C.amber);});
B('Three, whether Polish jets have to intercept','mr3',0.1,(t,l,s)=>{dim(.08);tag('3 · A FIFTH INTERCEPT',t,s.t0,C.amber);});
B('Six spy planes in one day.','sc1',2.95,(t,l,s)=>{dim(.08);});
B('A call Britain and France say never happened.','nb3',3.05,(t,l,s)=>{dim(.08);});
B('A promise from Putin to arm Kaliningrad','mf2',0.1,(t,l,s)=>{dim(.08);});
B('and a highway where the rules are about to change.','aw3',4.17,(t,l,s)=>{dim(.08);});
S('Kaliningrad has always been Russia\'s most exposed outpost.',[19.8,55.2,7.1,7.6],(t,l,s)=>{balt(t,s.t0);liftId('428',t,s.t0+.2,NB,{h:6});spies(t,s.t0+.4,{gap:.1,L:96});ring9(P9.kal,140,t,s.t0+3.6,'#ff3b2f',{w:8});if(t>s.t0+4.4)tagLbl('THE FRONT LINE?',W/2,H-150,'#ff3b2f',A(t,s.t0+4.4,.3));});
B('This story is moving fast.','mr2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+3.2)endcard(t,s.t0+3.2);});
