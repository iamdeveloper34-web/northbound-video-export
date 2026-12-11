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
// ======================= TF01 MAPS · CRIMEAN BRIDGE =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{arch:[36.54,45.302],kerch:[36.47,45.36],taman:[36.72,45.21],tuzla:[36.60,45.28],sev:[33.52,44.60],novo:[37.77,44.72],ros:[39.72,47.23],tag:[38.90,47.22],mar:[37.55,47.10],ber:[36.78,46.76],mel:[35.37,46.84],dzh:[34.40,45.71],simf:[34.10,44.95],zap:[35.14,47.84],kyiv:[30.52,50.45],odesa:[30.73,46.48],shen:[114.06,22.54],chern:[33.6,48.6],kher:[32.6,46.65]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
const BR=[[36.51,45.312],[36.54,45.302],[36.56,45.288],[36.62,45.272],[36.665,45.245]];
const RAIL=[[36.51,45.316],[36.54,45.306],[36.56,45.292],[36.62,45.276],[36.665,45.249]];
const HW=[P9.ros,P9.tag,P9.mar,P9.ber,P9.mel,P9.dzh,P9.simf];
const LA=[[33.6,47.6],[34.4,48.0],[32.9,47.2]];
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function bridge(t,t0,o={}){neon(BR,t,t0,o.d??1.0,o.road??'#ffffff',{w:o.w??7});neon(RAIL,t,t0+.2,o.d??1.0,o.rail??'#ffd23c',{w:o.w??7});}
function strike(t,t0,to,o={}){(o.from||LA).forEach((f,i)=>{neon([f,[(f[0]+to[0])/2,(f[1]+to[1])/2+.4],to],t,t0+i*.25,1.3,o.col||'#ffd23c',{w:5});});if(t>t0+1.6){const [x,y]=pr(to);boom(x,y,t,t0+1.6);}}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- WHAT IT IS ----
// ---- NOVEMBER ----
// ---- RAIL ----
// ---- REPAIRS ----
// ---- THE CHANNEL / LAND ----
// ---- COUNTER ----
// ---- LEVERAGE / CLOSE ----

Object.assign(V,{nep4:['foot/tf01/nep4.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],nep2:['foot/tf01/nep2.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],hs6:['foot/tf01/hs6.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],na10:['foot/tf01/na10.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],na11:['foot/tf01/na11.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],bn1:['foot/tf01/bn1.mp4','Crimean Bridge at night (archive) · Crimean Bridge information centre'],bn2:['foot/tf01/bn2.mp4','Crimean Bridge at night (archive) · Crimean Bridge information centre'],zl1:['foot/tf01/zl1.mp4','17 Nov 2026 address · Office of the President of Ukraine'],eq1:['foot/tf01/eq1.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],gr1:['foot/tf01/gr1.mp4','Crimean Bridge after the strike, 17 Nov 2026 · Security Service of Ukraine'],bw3:['foot/tf01/bw3.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],bn3:['foot/tf01/bn3.mp4','Crimean Bridge at night (archive) · Crimean Bridge information centre'],pd1:['foot/tf01/pd1.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],pu3:['foot/tf01/pu3.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],pu4:['foot/tf01/pu4.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],bw2:['foot/tf01/bw2.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],eq7:['foot/tf01/eq7.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],hs4:['foot/tf01/hs4.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],bw1:['foot/tf01/bw1.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],bw12:['foot/tf01/bw12.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],rl1:['foot/tf01/rl1.mp4','Crimean railway (archive) · Crimean Bridge information centre'],eq6:['foot/tf01/eq6.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],op2:['foot/tf01/op2.mp4','Bridge opening, May 2018 · kremlin.ru'],bw10:['foot/tf01/bw10.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],sd1:['foot/tf01/sd1.mp4','Sea-drone strike, July 2023 · Security Service of Ukraine'],bn4:['foot/tf01/bn4.mp4','Crimean Bridge at night (archive) · Crimean Bridge information centre'],eq8:['foot/tf01/eq8.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],eq11:['foot/tf01/eq11.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],eq10:['foot/tf01/eq10.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],hs1:['foot/tf01/hs1.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],bw4:['foot/tf01/bw4.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],bw11:['foot/tf01/bw11.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],hs5:['foot/tf01/hs5.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],bw13:['foot/tf01/bw13.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],bw5:['foot/tf01/bw5.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],eq9:['foot/tf01/eq9.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],hs2:['foot/tf01/hs2.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],rl3:['foot/tf01/rl3.mp4','Crimean railway (archive) · Crimean Bridge information centre'],rl2:['foot/tf01/rl2.mp4','Crimean railway (archive) · Crimean Bridge information centre'],hs3:['foot/tf01/hs3.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],zc1:['foot/tf01/zc1.mp4','Berlin, 19 Nov 2026 · Office of the President of Ukraine'],rt1:['foot/tf01/rt1.mp4','Ruta cruise missile · Destinus'],rt2:['foot/tf01/rt2.mp4','Ruta cruise missile · Destinus'],ad1:['foot/tf01/ad1.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad2:['foot/tf01/ad2.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad12:['foot/tf01/ad12.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],fl1:['foot/tf01/fl1.mp4','FP-5 Flamingo · Fire Point'],rt3:['foot/tf01/rt3.mp4','Ruta cruise missile · Destinus'],sz1:['foot/tf01/sz1.mp4','Shenzhen press conference, 19 Nov 2026 · kremlin.ru'],sz2:['foot/tf01/sz2.mp4','Shenzhen press conference, 19 Nov 2026 · kremlin.ru'],sz4:['foot/tf01/sz4.mp4','Shenzhen press conference, 19 Nov 2026 · kremlin.ru'],sz3:['foot/tf01/sz3.mp4','Shenzhen press conference, 19 Nov 2026 · kremlin.ru'],sz5:['foot/tf01/sz5.mp4','Shenzhen press conference, 19 Nov 2026 · kremlin.ru'],pz1:['foot/tf01/pz1.mp4','Pantsir air defence (illustrative) · Russian Ministry of Defence'],eq5:['foot/tf01/eq5.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],rl5:['foot/tf01/rl5.mp4','Crimean railway (archive) · Crimean Bridge information centre'],pz2:['foot/tf01/pz2.mp4','Pantsir air defence (illustrative) · Russian Ministry of Defence'],ad3:['foot/tf01/ad3.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad9:['foot/tf01/ad9.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],bw6:['foot/tf01/bw6.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],hs7:['foot/tf01/hs7.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],eq12:['foot/tf01/eq12.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],eq13:['foot/tf01/eq13.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],rl4:['foot/tf01/rl4.mp4','Crimean railway (archive) · Crimean Bridge information centre'],bw14:['foot/tf01/bw14.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],eq3:['foot/tf01/eq3.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],ps3:['foot/tf01/ps3.mp4','Strike footage (archive) · Ukrainian MoD TV Breeze'],eq4:['foot/tf01/eq4.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],ad4:['foot/tf01/ad4.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad5:['foot/tf01/ad5.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad10:['foot/tf01/ad10.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],nep1:['foot/tf01/nep1.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],nep5:['foot/tf01/nep5.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],nep3:['foot/tf01/nep3.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],mk1:['foot/tf01/mk1.mp4','Cruiser Moskva, Feb 2022 (archive) · Russian Ministry of Defence'],mk6:['foot/tf01/mk6.mp4','Cruiser Moskva, Feb 2022 (archive) · Russian Ministry of Defence'],nep8:['foot/tf01/nep8.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],nep7:['foot/tf01/nep7.mp4','Neptune launch (archive) · Armed Forces of Ukraine'],fl2:['foot/tf01/fl2.mp4','FP-5 Flamingo · Fire Point'],fl3:['foot/tf01/fl3.mp4','FP-5 Flamingo · Fire Point'],rt5:['foot/tf01/rt5.mp4','Ruta cruise missile · Destinus'],dr2:['foot/tf01/dr2.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],fl4:['foot/tf01/fl4.mp4','FP-5 Flamingo · Fire Point'],na1:['foot/tf01/na1.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],na4:['foot/tf01/na4.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],dr3:['foot/tf01/dr3.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],bw15:['foot/tf01/bw15.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],na8:['foot/tf01/na8.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],na5:['foot/tf01/na5.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],eq2:['foot/tf01/eq2.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],rl6:['foot/tf01/rl6.mp4','Crimean railway (archive) · Crimean Bridge information centre'],pu5:['foot/tf01/pu5.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],pu1:['foot/tf01/pu1.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],pu2:['foot/tf01/pu2.mp4','Direct Line, 10 Dec 2026 · kremlin.ru'],mk4:['foot/tf01/mk4.mp4','Cruiser Moskva, Feb 2022 (archive) · Russian Ministry of Defence'],mk5:['foot/tf01/mk5.mp4','Cruiser Moskva, Feb 2022 (archive) · Russian Ministry of Defence'],eq14:['foot/tf01/eq14.mp4','Bridge construction (archive, 2017–18) · Rosavtodor / Crimean Bridge information centre'],bw7:['foot/tf01/bw7.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],bs1:['foot/tf01/bs1.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],bs2:['foot/tf01/bs2.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],bw9:['foot/tf01/bw9.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],mk3:['foot/tf01/mk3.mp4','Cruiser Moskva, Feb 2022 (archive) · Russian Ministry of Defence'],bs3:['foot/tf01/bs3.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],bs5:['foot/tf01/bs5.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],bs6:['foot/tf01/bs6.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],fy1:['foot/tf01/fy1.mp4','Kerch ferry crossing (archive) · official'],bw8:['foot/tf01/bw8.mp4','Crimean Bridge (archive) · Crimean Bridge information centre'],ad7:['foot/tf01/ad7.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad6:['foot/tf01/ad6.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],bs4:['foot/tf01/bs4.mp4','Black Sea Fleet (archive) · Russian Ministry of Defence'],ad11:['foot/tf01/ad11.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ad8:['foot/tf01/ad8.mp4','Strikes on Russian air defences in Crimea · Security Service of Ukraine'],ps2:['foot/tf01/ps2.mp4','Strike footage (archive) · Ukrainian MoD TV Breeze'],fy2:['foot/tf01/fy2.mp4','Kerch ferry crossing (archive) · official'],ps1:['foot/tf01/ps1.mp4','Strike footage (archive) · Ukrainian MoD TV Breeze'],fy3:['foot/tf01/fy3.mp4','Kerch ferry crossing (archive) · official'],rd1:['foot/tf01/rd1.mp4','Strikes on Russian logistics, 2026 · HUR of Ukraine'],rd3:['foot/tf01/rd3.mp4','Strikes on Russian logistics, 2026 · HUR of Ukraine'],rd2:['foot/tf01/rd2.mp4','Strikes on Russian logistics, 2026 · HUR of Ukraine'],zc2:['foot/tf01/zc2.mp4','Berlin, 19 Nov 2026 · Office of the President of Ukraine'],op1:['foot/tf01/op1.mp4','Bridge opening, May 2018 · kremlin.ru'],op3:['foot/tf01/op3.mp4','Bridge opening, May 2018 · kremlin.ru']});
B('Somewhere in southern Ukraine, in the middle of the night,','nep4',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('a missile crew got a message','nep2',0.1,(t,l,s)=>{dim(.08);});
B('had just fallen into the sea.','hs6',0.1,(t,l,s)=>{dim(.08);});
B('According to Britain\'s Telegraph, their reaction was simple.','na10',0.1,(t,l,s)=>{dim(.08);});
B('They opened a few beers.','na11',0.1,(t,l,s)=>{dim(.08);});
S('A few days later, a new order reportedly came down from the very top.',[34.6,46.2,6.3,6.7],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);bridge(t,s.t0+.5);bigLbl('CRIMEAN BRIDGE',P9.arch,t,s.t0+1.2,{dy:-70,size:44});},{sx:[[0,'whoosh_long',-20]]});
B('Not a pause.','bn1',0.1,(t,l,s)=>{dim(.08);});
B('An order to finish the job.','bn2',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian military sources told the Telegraph','zl1',0.1,(t,l,s)=>{dim(.08);});
B('President Volodymyr Zelensky wants','eq1',0.1,(t,l,s)=>{dim(.08);});
B('Not damaged.','gr1',0.1,(t,l,s)=>{dim(.08);});
B('Not closed for repairs.','bw3',0.1,(t,l,s)=>{dim(.08);});
B('One source put it in five words.','bn3',0.1,(t,l,s)=>{dim(.08);});
S('"The president wants it completely demolished.',[30,50,4,4],(t,l,s)=>stmt('img_q_demolish',null,'flag_ua','THE TELEGRAPH','UKRAINIAN MILITARY SOURCE',t,s,C.cyan,{src:'The Telegraph · Nov 2026'}));
B('And today, Vladimir Putin went on live television','pd1',0.1,(t,l,s)=>{dim(.08);});
B('He will not say when the bridge will be fixed.','pu3',0.1,(t,l,s)=>{dim(.08);});
B('And he is no longer sure it will be ready for next summer.','pu4',0.1,(t,l,s)=>{dim(.08);});
S('So two questions now hang over the Kerch Strait.',[36.57,45.29,10.6,11],(t,l,s)=>{bridge(t,s.t0);pin9(P9.kerch,'KERCH',t,s.t0+.4,'#ffffff',{dy:-50});pin9(P9.taman,'TAMAN',t,s.t0+.6,'#ffffff',{dy:50});ring9(P9.arch,90,t,s.t0+1.0,'#ff3b2f',{dash:[14,9]});if(t>s.t0+1.6)tagLbl('KERCH STRAIT',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
B('Can Ukraine actually bring down what is still standing?','bw2',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('And can Russia rebuild a bridge while it is still under fire?','eq7',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('To answer both, we have to go back to the night the arch fell.','hs4',0.1,(t,l,s)=>{dim(.08);tag('1 · THE BRIDGE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('The Crimean Bridge is really two bridges running side by side.','bw1',0.1,(t,l,s)=>{dim(.08);});
B('One carries a four-lane highway.','bw12',0.1,(t,l,s)=>{dim(.08);});
B('The other carries a double railway track.','rl1',0.1,(t,l,s)=>{dim(.08);});
S('Together they stretch about nineteen kilometres across the Kerch Strait',[36,45.5,7.6,8],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0+.1,{fa:.45});bridge(t,s.t0+.4,{d:1.6});if(t>s.t0+2)tagLbl('~19 KM · ROAD + RAIL',W/2,H-150,'#ffd23c',A(t,s.t0+2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('It cost around four billion dollars.','eq6',0.1,(t,l,s)=>{dim(.08);});
B('Putin opened it himself in 2018,','op2',0.1,(t,l,s)=>{dim(.08);});
B('For years, it was the steel signature on the annexation.','bw10',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine has hit it before.',[36.57,45.29,10.4,10.7],(t,l,s)=>{bridge(t,s.t0-2);[['OCT 2022',[36.6,45.28]],['JUL 2023',[36.53,45.29]],['2025',[36.47,45.30]]].forEach(([m,p],i)=>{if(t>s.t0+.8+i*1.4){const [x,y]=pr(p);boom(x,y,t,s.t0+.8+i*1.4);tagLbl(m,x,y-70,'#ffd23c',A(t,s.t0+.9+i*1.4,.3));}});});
B('Sea drones in July 2023.','sd1',0.1,(t,l,s)=>{dim(.08);});
B('Underwater explosives in 2025.','bn4',0.1,(t,l,s)=>{dim(.08);});
B('Each time, Russia patched the damage,','eq8',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow treated every attack as proof of Ukrainian terrorism.','eq1',4.73,(t,l,s)=>{dim(.08);});
B('as proof of Ukrainian','eq11',0.1,(t,l,s)=>{dim(.08);});
B('Kyiv saw it differently.','eq10',0.1,(t,l,s)=>{dim(.08);});
S('Zelensky would later point out that Russia had struck Ukrainian bridges',[32.5,48.5,5.6,5.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.4});[[30.52,50.45],[35.0,48.45],[36.23,49.99],[32.0,46.97],[33.4,47.9],[35.14,47.84]].forEach((p,i)=>{if(t>s.t0+.6+i*.25){const [x,y]=pr(p);boom(x,y,t,s.t0+.6+i*.25);}});if(t>s.t0+2.4)tagLbl('100+ RUSSIAN STRIKES ON UKRAINIAN BRIDGES',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
B('November 2026 was different.','hs1',0.1,(t,l,s)=>{dim(.08);tag('2 · THE NIGHT THE ARCH FELL',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('At about two in the morning on November 16th',[36.57,45.29,10.4,10.8],(t,l,s)=>{bridge(t,s.t0);mover('flagw_drone',[[35.6,45.9],[36.1,45.55],P9.arch],t,s.t0+.6,2.4,'#ffd23c',{L:70});if(t>s.t0+3.0){const [x,y]=pr(P9.arch);boom(x,y,t,s.t0+3.0);}if(t>s.t0+3.3)tagLbl('16 NOV · ~02:00 · DRONES',W/2,H-150,'#ffd23c',A(t,s.t0+3.3,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Russian officials called the damage minor.','bw4',0.1,(t,l,s)=>{dim(.08);});
B('By that evening, cars were moving again,','bw11',0.1,(t,l,s)=>{dim(.08);});
B('But analysts studying the footage saw something','hs5',0.1,(t,l,s)=>{dim(.08);});
B('The great steel arch over the shipping channel,','bw13',0.1,(t,l,s)=>{dim(.08);});
B('By some estimates, by as much as fifteen degrees.','bw5',0.1,(t,l,s)=>{dim(.08);chip('ARCH TILTED UP TO ~15°',0,330,t,s.t0+0.4,C.red);});
B('The next night, Ukraine came back.','eq9',0.1,(t,l,s)=>{dim(.08);});
S('Around midnight on November 17th',[36,46.2,6.8,7.2],(t,l,s)=>{ua(t,s.t0,{fa:.5});ru(t,s.t0,{fa:.45});bridge(t,s.t0);strike(t,s.t0+.4,P9.arch,{from:[[33.6,47.6],[34.8,47.7],[32.9,46.9]]});mover('flagw_drone',[[34.9,47.2],[35.8,46.2],P9.arch],t,s.t0+.2,2.2,'#ffd23c',{L:60});if(t>s.t0+2.4)tagLbl('17 NOV · ROAD ARCH COLLAPSES',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
B('The road arch and the span beneath it gave way','hs6',3.28,(t,l,s)=>{dim(.08);});
B('it gave way and','hs2',0.1,(t,l,s)=>{dim(.08);});
B('Road traffic across the bridge stopped completely.','rl3',0.1,(t,l,s)=>{dim(.08);});
B('Rail traffic was halted, then resumed hours later','rl2',0.1,(t,l,s)=>{dim(.08);});
B('This was not a lucky hit.','hs3',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky described it as the seventh phase','zc1',0.1,(t,l,s)=>{dim(.08);chip('PHASE 7 OF A WEEKS-LONG OPERATION',0,330,t,s.t0+0.4,C.amber);});
S('Before anyone aimed at the bridge itself',[34.6,45.4,7.1,7.5],(t,l,s)=>{ua(t,s.t0,{fa:.5});bridge(t,s.t0);[[33.6,45.1],[34.3,45.7],[35.4,45.1],[33.5,44.6],[36.3,45.4]].forEach((p,i)=>{icon3('flagw_radar_dish',p,70,t,s.t0+.4+i*.2);if(t>s.t0+2+i*.3){const [x,y]=pr(p);boom(x,y,t,s.t0+2+i*.3);}});if(t>s.t0+1)tagLbl('PHASE 1 · AIR DEFENCES, RADARS, EW',W/2,H-150,'#ffd23c',A(t,s.t0+1,.3));});
B('According to the company Destinus, which builds the Ruta missile,','rt1',0.1,(t,l,s)=>{dim(.08);});
B('drones were sent in','rt2',0.1,(t,l,s)=>{dim(.08);});
B('The idea was simple.','ad1',0.1,(t,l,s)=>{dim(.08);});
B('Make the defenders fire, make them switch on their radars,','ad2',0.1,(t,l,s)=>{dim(.08);});
B('their radars, and then','ad12',0.1,(t,l,s)=>{dim(.08);});
S('Then came the final stage.',[36.56,45.29,10.7,11],(t,l,s)=>{bridge(t,s.t0-2);mover('flagw_drone',[[36.2,45.6],P9.arch],t,s.t0+.4,1.6,'#ffffff',{L:60});mover('flagw_cruise',[[35.9,45.1],[36.53,45.29]],t,s.t0+1.2,1.6,'#ffd23c',{L:80});if(t>s.t0+2.0){const [x,y]=pr(P9.arch);boom(x,y,t,s.t0+2.0);}if(t>s.t0+2.9){const [x,y]=pr([36.53,45.294]);boom(x,y,t,s.t0+2.9);}if(t>s.t0+3.2)tagLbl('ROAD: PALIANYTSIA · RAIL: NEPTUNE, RUTA, FLAMINGO',W/2,H-150,'#ffd23c',A(t,s.t0+3.2,.3));});
B('Neptune, Ruta and Flamingo missiles went after the railway section.','fl1',0.1,(t,l,s)=>{dim(.08);});
B('The company that builds the Ruta said seven of its missiles','rt3',0.1,(t,l,s)=>{dim(.08);chip('7 RUTA MISSILES',0,330,t,s.t0+0.4,C.amber);});
B('of its missiles were','rt3',3.03,(t,l,s)=>{dim(.08);});
S('Two nights later, on November 19th',[36.56,45.29,10.7,11],(t,l,s)=>{bridge(t,s.t0-2);mover('flagw_cruise',[[35.7,45.0],[36.2,45.2],[36.54,45.294]],t,s.t0+.3,1.8,'#ffd23c',{L:80});if(t>s.t0+2.1){const [x,y]=pr([36.54,45.294]);boom(x,y,t,s.t0+2.1);}if(t>s.t0+2.4)tagLbl('19 NOV · NEPTUNE HITS RAIL SECTION',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));});
B('Now, think about the timing.','sz1',0.1,(t,l,s)=>{dim(.08);});
S('That same week, Vladimir Putin was in China',[80,40,2.9,3.2],(t,l,s)=>{ru(t,s.t0,{fa:.6});liftId('156',t,s.t0+.3,'#ff3b2f',{h:8,fa:.55});neon([P9.arch,[70,45],P9.shen],t,s.t0+.6,1.8,'#ffd23c',{w:5,dash:[14,10]});pin9(P9.shen,'SHENZHEN',t,s.t0+1.8,'#ffd23c',{dy:-50});});
B('Instead, everyone watching knew that his personal project,','sz2',0.1,(t,l,s)=>{dim(.08);});
B('symbol of his claim','sz4',0.1,(t,l,s)=>{dim(.08);});
B('His answer was revealing.','sz3',0.1,(t,l,s)=>{dim(.08);});
S('"Of course," he said, "we will rebuild the bridge.',[30,50,4,4],(t,l,s)=>stmt('img_q_rebuild','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'kremlin.ru · 19 NOV 2026'}));
B('And in the same breath, he said there would be no negotiations.','sz1',3.16,(t,l,s)=>{dim(.08);});
B('said there would be','sz5',0.1,(t,l,s)=>{dim(.08);});
B('Back home, someone had to take the blame.','pz1',0.1,(t,l,s)=>{dim(.08);});
B('On November 25th, Russian authorities arrested Colonel General Yuri Grekhov,','eq5',0.1,(t,l,s)=>{dim(.08);chip('COL. GEN. YURI GREKHOV ARRESTED · 25 NOV',0,330,t,s.t0+0.4,C.red);});
B('Grekhov, a senior air','rl5',0.1,(t,l,s)=>{dim(.08);});
B('Officially, the case had nothing to do with the bridge.','pz2',0.1,(t,l,s)=>{dim(.08);});
B('But the Institute for the Study of War,','ad3',0.1,(t,l,s)=>{dim(.08);});
B('think tank, saw it','ad9',0.1,(t,l,s)=>{dim(.08);});
B('The timing was hard to miss.','bn2',2.18,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','bw6',0.1,(t,l,s)=>{dim(.08);tag('3 · CAN UKRAINE FINISH IT?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Ukraine has already dropped the road.','hs7',0.1,(t,l,s)=>{dim(.08);});
B('What would it take to finish the rest?','rl3',4.02,(t,l,s)=>{dim(.08);});
B('This is where the story gets hard.','eq12',0.1,(t,l,s)=>{dim(.08);});
B('The railway bridge is the tougher target, and it was built that way.','eq13',0.1,(t,l,s)=>{dim(.08);});
B('It was designed to carry heavy freight trains,','rl4',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s General Staff says the railway section is still standing,','bw14',0.1,(t,l,s)=>{dim(.08);});
B('is still standing, but','eq3',0.1,(t,l,s)=>{dim(.08);});
B('And the damage shows.','rl5',6.02,(t,l,s)=>{dim(.08);});
S('Russia\'s own Ministry of Transport said trains were running',[36.56,45.29,10.8,11.1],(t,l,s)=>{bridge(t,s.t0-2);mover('flagw_train',RAIL.slice().reverse(),t,s.t0+.5,6,'#ffd23c',{L:70});if(t>s.t0+1)tagLbl('1 TRACK · 20–25 KM/H (WAS ~120)',W/2,H-150,'#ffd23c',A(t,s.t0+1,.3));});
B('Damaged is not the same as destroyed, though.','bw14',4.08,(t,l,s)=>{dim(.08);});
B('Russia has almost certainly reinforced the air defenses','ps3',0.1,(t,l,s)=>{dim(.08);});
B('air defenses around the','eq4',0.1,(t,l,s)=>{dim(.08);});
S('Reports already pointed to at least two Pantsir',[36.55,45.3,10.4,10.7],(t,l,s)=>{bridge(t,s.t0-2);icon3('flagw_iskander',[36.42,45.36],110,t,s.t0+.4,{lab:'PANTSIR',col:'#ff3b2f'});icon3('flagw_iskander',[36.66,45.22],110,t,s.t0+.8,{lab:'PANTSIR',col:'#ff3b2f'});ring9(P9.arch,150,t,s.t0+1.2,'#ff3b2f',{dash:[16,10]});});
B('So a new attack would mean doing it all again.','ad4',0.1,(t,l,s)=>{dim(.08);});
B('Peel back the defenses, then hit a structure','ad5',0.1,(t,l,s)=>{dim(.08);});
B('trains loaded with heavy','ad10',0.1,(t,l,s)=>{dim(.08);});
B('Which brings us to the weapon most likely to try.','nep1',0.1,(t,l,s)=>{dim(.08);});
B('The Neptune started life as a coastal anti-ship missile,','nep5',0.1,(t,l,s)=>{dim(.08);});
B('missile, designed at the','nep3',0.1,(t,l,s)=>{dim(.08);});
B('In April 2022, it was credited with sinking the flagship','mk1',0.1,(t,l,s)=>{dim(.08);});
B('flagship of Russia\'s Black','mk6',0.1,(t,l,s)=>{dim(.08);});
B('Since then, Ukraine has turned it into a land-attack weapon,','nep8',0.1,(t,l,s)=>{dim(.08);});
B('a longer-range version and','nep7',0.1,(t,l,s)=>{dim(.08);});
B('And it is not alone anymore.','fl2',0.1,(t,l,s)=>{dim(.08);});
B('The Flamingo carries a much heavier warhead.','fl3',0.1,(t,l,s)=>{dim(.08);});
B('The Ruta is a newer cruise missile.','rt5',0.1,(t,l,s)=>{dim(.08);});
B('Swarms of long-range drones go in first to blind the defenses.','dr2',0.1,(t,l,s)=>{dim(.08);});
B('For a reinforced rail span, Ukraine may need all of them,','fl4',0.1,(t,l,s)=>{dim(.08);});
S('Think about what that means for the defenders.',[35.2,46.4,6.4,6.8],(t,l,s)=>{ua(t,s.t0,{fa:.5});ru(t,s.t0,{fa:.45});bridge(t,s.t0);mover('flagw_drone',[[35.8,48.0],[36.2,46.6],P9.arch],t,s.t0+2.6,2.4,'#ffffff',{L:60});mover('flagw_cruise',[[32.6,46.6],[34.5,45.6],P9.arch],t,s.t0+4.0,2.4,'#ffd23c',{L:70});mover('flagw_cruise',[[33.0,44.6],[35.2,44.8],P9.arch],t,s.t0+5.4,2.4,'#39ff6a',{L:70});if(t>s.t0+3)tagLbl('NORTH · WEST · LOW OVER THE SEA',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Russia has to guard all of those directions, every night,','na1',0.1,(t,l,s)=>{dim(.08);});
B('every night, around a','na4',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine only needs to get through once.','dr3',0.1,(t,l,s)=>{dim(.08);});
B('So can Ukraine do it?','nep1',3.76,(t,l,s)=>{dim(.08);});
B('It has done the hardest part once already.','bw15',0.1,(t,l,s)=>{dim(.08);});
B('But the second time, the enemy knows exactly where you are coming.','na8',0.1,(t,l,s)=>{dim(.08);});
B('knows exactly where you','na5',0.1,(t,l,s)=>{dim(.08);});
B('Now here is the other side of the question.','eq9',3.6,(t,l,s)=>{dim(.08);tag('4 · CAN RUSSIA FIX IT?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Can Russia fix it?','eq10',3.08,(t,l,s)=>{dim(.08);});
B('On December 6th, Russia\'s Deputy Prime Minister Marat Khusnullin','eq2',0.1,(t,l,s)=>{dim(.08);});
B('ready and crews are','rl6',0.1,(t,l,s)=>{dim(.08);});
S('"We will not give these deadlines," he said, "given the risks.',[30,50,4,4],(t,l,s)=>stmt('img_q_khus',null,'flag_ru','MARAT KHUSNULLIN','DEPUTY PRIME MINISTER OF RUSSIA',t,s,C.red,{src:'TASS · 6 DEC 2026'}));
B('Today, on December 10th, during his annual call-in show, Putin went further.','pu5',0.1,(t,l,s)=>{dim(.08);});
B('annual call-in show, Putin','pu3',3.02,(t,l,s)=>{dim(.08);});
S('"I won\'t name any deadlines right now," he said.',[30,50,4,4],(t,l,s)=>stmt('img_q_deadline','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'kremlin.ru · 10 DEC 2026'}));
B('And when asked whether the bridge would be ready','pu1',0.1,(t,l,s)=>{dim(.08);});
B('tourist season, he said,','pu2',0.1,(t,l,s)=>{dim(.08);});
B('That is a remarkable admission from a leader','eq1',0.1,(t,l,s)=>{dim(.08);});
B('And the engineering problem is real.','eq1',7.56,(t,l,s)=>{dim(.08);});
B('The road span that fell weighed around six thousand tonnes.','eq11',2.93,(t,l,s)=>{dim(.08);chip('~6,000 TONNES',0,330,t,s.t0+0.4,C.amber);});
B('Engineers quoted by Radio Free Europe say a new span','mk4',0.1,(t,l,s)=>{dim(.08);});
B('on shore and floated','mk5',0.1,(t,l,s)=>{dim(.08);});
B('One Ukrainian engineer estimated at least six months,','eq3',4.08,(t,l,s)=>{dim(.08);});
B('months, and more likely','eq6',3.36,(t,l,s)=>{dim(.08);});
B('Another Ukrainian expert, Ivan Kharuk,','eq14',0.1,(t,l,s)=>{dim(.08);chip('ARCHES: ~11,000 TONNES',0,330,t,s.t0+0.4,C.amber);});
B('the arches together weigh','bw7',0.1,(t,l,s)=>{dim(.08);});
B('In his view, the repair could take a year or even longer.','eq4',4.22,(t,l,s)=>{dim(.08);});
B('take a year or','eq1',10.64,(t,l,s)=>{dim(.08);});
B('And it is not just the span.','bw15',3.5,(t,l,s)=>{dim(.08);});
S('More than two hundred metres of wreckage',[36.55,45.30,11.4,11.7],(t,l,s)=>{bridge(t,s.t0-2);ring9(P9.arch,70,t,s.t0+.3,'#ff3b2f',{w:7});if(t>s.t0+.8)tagLbl('200+ M OF WRECKAGE · ~9 M DEEP',W/2,H-150,'#ff3b2f',A(t,s.t0+.8,.3));});
B('For comparison, when a cargo ship brought down the Key Bridge','bs1',0.1,(t,l,s)=>{dim(.08);});
B('2024, it took American','bs2',0.1,(t,l,s)=>{dim(.08);});
B('And nobody was firing missiles at them while they worked.','na5',3.26,(t,l,s)=>{dim(.08);});
B('at them while they','na8',3.26,(t,l,s)=>{dim(.08);});
B('Then there is the machinery.','eq7',5.2,(t,l,s)=>{dim(.08);});
B('Ukraine\'s Navy spokesman, Dmytro Pletenchuk,','bw9',0.1,(t,l,s)=>{dim(.08);});
B('need foreign equipment to','mk3',0.1,(t,l,s)=>{dim(.08);});
B('The last time, European companies supplied pile-driving hammers','bs3',0.1,(t,l,s)=>{dim(.08);});
B('and hydraulic lifting gear','bs5',0.1,(t,l,s)=>{dim(.08);});
B('Dutch and German courts later fined','eq12',2.9,(t,l,s)=>{dim(.08);});
B('money from several of','bs6',0.1,(t,l,s)=>{dim(.08);});
B('One Dutch company, Dieseko,','fy1',0.1,(t,l,s)=>{dim(.08);chip('DIESEKO · ~€1.8M PENALTY',0,330,t,s.t0+0.4,C.red);});
B('of nearly one point','bw8',0.1,(t,l,s)=>{dim(.08);});
B('A court in Kiel, in Germany,','ad7',0.1,(t,l,s)=>{dim(.08);chip('KIEL COURT · ~€1.3M CONFISCATED',0,330,t,s.t0+0.4,C.red);});
B('three million euros to','ad6',0.1,(t,l,s)=>{dim(.08);});
B('The message to European suppliers was clear.','bs4',0.1,(t,l,s)=>{dim(.08);});
B('with this bridge, and','ad11',0.1,(t,l,s)=>{dim(.08);});
B('So where does Russia find the machinery this time?','ad8',0.1,(t,l,s)=>{dim(.08);});
S('Pletenchuk suggests one option may be to cut the fallen arch apart',[36.55,45.30,11.4,11.7],(t,l,s)=>{bridge(t,s.t0-2);icon3('flagw_crane',[36.48,45.27],110,t,s.t0+.4);icon3('flagw_crane',[36.54,45.32],100,t,s.t0+.8);mover('flagw_drone',[[36.2,45.5],[36.45,45.33]],t,s.t0+3.0,2,'#ffd23c',{L:60});});
B('And today, the Ukrainian partisan group Atesh claimed','bn1',3.38,(t,l,s)=>{dim(.08);});
B('Russia has put its','bn3',3.02,(t,l,s)=>{dim(.08);});
B('Workers are reportedly evacuated whenever air raid sirens sound.','eq10',5.5,(t,l,s)=>{dim(.08);});
B('whenever air raid sirens','ps2',0.1,(t,l,s)=>{dim(.08);});
B('That is a claim from a pro-Ukrainian group,','fy2',0.1,(t,l,s)=>{dim(.08);chip('UNVERIFIED CLAIM',0,330,t,s.t0+0.4,C.amber);});
B('group, and it cannot','ps1',0.1,(t,l,s)=>{dim(.08);});
B('But it fits everything else we know.','bw3',2.52,(t,l,s)=>{dim(.08);});
B('The same group claims Moscow is aiming to restore some links','fy3',0.1,(t,l,s)=>{dim(.08);});
B('restore some links by','rd1',0.1,(t,l,s)=>{dim(.08);});
B('If that is true, it would most likely mean a temporary fix,','bw12',3.08,(t,l,s)=>{dim(.08);});
B('mean a temporary fix,','rd3',0.1,(t,l,s)=>{dim(.08);});
B('And every temporary fix is one more target.','ad1',2.76,(t,l,s)=>{dim(.08);});
B('is one more target.','ad11',4.13,(t,l,s)=>{dim(.08);});
B('So the answer to the second question is this.','bw2',4.46,(t,l,s)=>{dim(.08);});
B('Russia says it will rebuild.','rd2',0.1,(t,l,s)=>{dim(.08);});
B('But it will not say when,','bw4',3.52,(t,l,s)=>{dim(.08);});
B('president now admits it','bw10',4.76,(t,l,s)=>{dim(.08);});
B('Now, let\'s look at what the collapse is actually doing','rl1',3.5,(t,l,s)=>{dim(.08);tag('5 · A ROAD CUT, A SEA SEALED',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('actually doing on the','bw6',3.86,(t,l,s)=>{dim(.08);});
S('Because the arch did not fall just anywhere.',[36.57,45.29,10.6,11],(t,l,s)=>{bridge(t,s.t0);neon([[36.40,45.05],[36.50,45.22],[36.50,45.30],[36.55,45.42],[36.68,45.6]],t,s.t0+.4,1.6,'#4ad8ff',{w:6,dash:[16,10]});ring9(P9.arch,60,t,s.t0+2.0,'#ff3b2f',{w:7});if(t>s.t0+2.2)tagLbl('THE ONLY SHIPPING CHANNEL · ~6.7 M',W/2,H-150,'#4ad8ff',A(t,s.t0+2.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('The Kerch Strait is shallow.','bs4',4.13,(t,l,s)=>{dim(.08);});
B('Big ships have to pass through one narrow dredged channel,','bw13',0.1,(t,l,s)=>{dim(.08);});
B('channel, which runs right','bw10',0.1,(t,l,s)=>{dim(.08);});
B('Before the attack, the control depth of that channel','ps3',4.22,(t,l,s)=>{dim(.08);});
B('that channel was about','fl2',3.3,(t,l,s)=>{dim(.08);});
B('Now, much of it is filled with twisted steel.','hs5',0.1,(t,l,s)=>{dim(.08);});
B('Pletenchuk says Russian ships cannot currently get through.','ps3',0.1,(t,l,s)=>{dim(.08);});
B('cannot currently get through.','ps3',3.82,(t,l,s)=>{dim(.08);});
S('That cuts Russia\'s ports on the Sea of Azov',[36.4,45.9,6.6,7],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.45});bridge(t,s.t0);[[P9.ros,'ROSTOV'],[P9.tag,'TAGANROG'],[P9.mar,'MARIUPOL'],[P9.ber,'BERDYANSK']].forEach(([p,n],i)=>pin9(p,n,t,s.t0+.4+i*.2,'#ffffff',{dy:-45}));icon3('flagw_warship',[36.9,45.6],80,t,s.t0+1.4);icon3('flagw_warship',[36.3,44.9],80,t,s.t0+1.7);ring9(P9.arch,50,t,s.t0+2.2,'#ff3b2f',{w:7});if(t>s.t0+2.5)tagLbl('AZOV SEALED OFF',W/2,H-150,'#ff3b2f',A(t,s.t0+2.5,.3));});
B('And it means the Black Sea Fleet can no longer move ships','bs5',0.1,(t,l,s)=>{dim(.08);});
B('move ships between the','bs2',0.1,(t,l,s)=>{dim(.08);});
B('Pletenchuk put it bluntly.','bw5',4.62,(t,l,s)=>{dim(.08);});
B('The fleet, he said, has lost its last alternative.','bs6',4.29,(t,l,s)=>{dim(.08);});
B('has lost its last','fl3',3.68,(t,l,s)=>{dim(.08);});
B('In other words, a single collapse cut a road and sealed a sea.','bw10',4.56,(t,l,s)=>{dim(.08);});
B('cut a road and','bw5',0.1,(t,l,s)=>{dim(.08);});
B('On land, the alternatives are not much better.','fy1',0.1,(t,l,s)=>{dim(.08);});
S('With the road bridge out, traffic has been pushed',[36.2,46.6,6.5,6.9],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});bridge(t,s.t0,{road:'#ff3b2f'});neon(HW,t,s.t0+.6,3,'#ffd23c',{w:7});mover('flagw_truck',HW,t,s.t0+1.2,6,'#ffd23c',{L:60});if(t>s.t0+3.6)tagLbl('"NOVOROSSIYA" HIGHWAY',W/2,H-150,'#ffd23c',A(t,s.t0+3.6,.3));});
S('Ukrainian drones have been hunting trucks on that road for months.',[36.3,46.9,7,7.3],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});neon(HW,t,s.t0-2,1,'#ffd23c',{w:7});[[P9.mel,1.0],[P9.ber,1.8],[[36.2,46.9],2.6],[P9.mar,3.4]].forEach(([p,d],i)=>{mover('flagw_drone',[[p[0]-1.2,p[1]+1.0],p],t,s.t0+d-1,1,'#ffffff',{L:50});if(t>s.t0+d){const [x,y]=pr(p);boom(x,y,t,s.t0+d);}});if(t>s.t0+4)tagLbl('"THE ROAD OF DEATH"',W/2,H-150,'#ff3b2f',A(t,s.t0+4,.3));});
B('On November 30th, the Russian-installed official','rd1',0.1,(t,l,s)=>{dim(.08);});
B('Zaporizhzhia told drivers not','rd3',0.1,(t,l,s)=>{dim(.08);});
B('And today, Putin himself described that road','pu3',0.1,(t,l,s)=>{dim(.08);});
B('road in words the','pu3',3.81,(t,l,s)=>{dim(.08);});
S('"For now, unfortunately," he said, "the situation on the Novorossiya highway is combat-like.',[30,50,4,4],(t,l,s)=>stmt('img_q_combat','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'kremlin.ru · 10 DEC 2026'}));
B('We have losses there.','rd2',3.16,(t,l,s)=>{dim(.08);});
B('We have wounded.','na11',2.78,(t,l,s)=>{dim(.08);});
B('Inside Crimea, the pressure is visible.','rl6',0.1,(t,l,s)=>{dim(.08);});
B('In late November, local economist Kudosov','fy2',0.1,(t,l,s)=>{dim(.08);});
B('described what was happening','fy3',0.1,(t,l,s)=>{dim(.08);});
B('Sales of sugar and grain were being restricted.','ad8',0.1,(t,l,s)=>{dim(.08);chip('SUGAR & GRAIN SALES RESTRICTED',0,330,t,s.t0+0.4,C.amber);});
B('The cost of moving goods by truck had jumped three to seven times.','ad8',3.82,(t,l,s)=>{dim(.08);chip('TRUCK FREIGHT ×3–7',0,330,t,s.t0+0.4,C.red);});
B('truck had jumped three','ps2',2.83,(t,l,s)=>{dim(.08);});
B('About a third of petrol stations were close to running dry.','bn4',3.92,(t,l,s)=>{dim(.08);chip('~1/3 OF PETROL STATIONS NEAR EMPTY',0,330,t,s.t0+0.4,C.red);});
B('stations were close to','ad12',4.39,(t,l,s)=>{dim(.08);});
B('He warned that the military could start to feel fuel shortages','na4',0.1,(t,l,s)=>{dim(.08);});
B('feel fuel shortages within','na8',0.1,(t,l,s)=>{dim(.08);});
B('Authorities limited how much fuel drivers can buy','ad2',0.1,(t,l,s)=>{dim(.08);chip('20 LITRES MAX IN CANS',0,330,t,s.t0+0.4,C.amber);});
B('buy in extra containers','ad4',0.1,(t,l,s)=>{dim(.08);});
S('Since December 5th, Russia\'s North Caucasus Railway',[36.56,45.29,10.7,11],(t,l,s)=>{bridge(t,s.t0-2,{road:'#ff3b2f'});mover('flagw_train',RAIL.slice().reverse(),t,s.t0+.4,5,'#ffd23c',{L:70});icon3('flagw_car',[36.58,45.33],60,t,s.t0+1.2,{lab:'CARS BY TRAIN',col:'#ffd23c'});});
B('Now, it would be easy to stop the story here','bw14',0.1,(t,l,s)=>{dim(.08);tag('6 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('story here and say','bw5',3.62,(t,l,s)=>{dim(.08);});
B('But that would not be honest.','ad2',4.39,(t,l,s)=>{dim(.08);});
B('And this is where it is worth hearing the strongest case','pd1',0.1,(t,l,s)=>{dim(.08);});
B('hearing the strongest case','pd1',3.26,(t,l,s)=>{dim(.08);});
B('Putin insists that Russia stopped sending fuel across the bridge long ago,','pu1',0.1,(t,l,s)=>{dim(.08);});
B('and that it never','pu2',0.1,(t,l,s)=>{dim(.08);});
B('That is the Kremlin\'s claim,','ad9',0.1,(t,l,s)=>{dim(.08);});
B('to show that the','pu4',0.1,(t,l,s)=>{dim(.08);});
B('Some Western analysts make a more careful version of that argument.','rl1',0.1,(t,l,s)=>{dim(.08);});
B('more careful version of','rl3',0.1,(t,l,s)=>{dim(.08);});
S('Russia still has a working railway into Crimea.',[35.8,46.3,6.6,6.9],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});bridge(t,s.t0,{road:'#ff3b2f'});neon(RAIL,t,s.t0+.3,1,'#39ff6a',{w:9});if(t>s.t0+2.8)neon(HW,t,s.t0+2.8,2,'#39ff6a',{w:7});});
B('Russia can absorb a lot of disruption.','rl2',0.1,(t,l,s)=>{dim(.08);});
B('And there is no clear evidence yet that the troops','na5',0.1,(t,l,s)=>{dim(.08);});
B('troops in southern Ukraine','na11',0.1,(t,l,s)=>{dim(.08);});
B('But read that argument closely,','ad3',0.1,(t,l,s)=>{dim(.08);});
B('it also explains exactly','rl5',0.1,(t,l,s)=>{dim(.08);});
S('Remember, the ferries were already in trouble',[36.57,45.29,10,10.4],(t,l,s)=>{bridge(t,s.t0);mover('flagw_ferry',[[36.66,45.33],[36.6,45.36],[36.52,45.38]],t,s.t0+.3,4,'#4ad8ff',{L:80});if(t>s.t0+2)tagLbl('FERRY CAPACITY −75% BY JULY',W/2,H-150,'#ff3b2f',A(t,s.t0+2,.3));});
B('So with the road gone and ferries already battered,','rl4',0.1,(t,l,s)=>{dim(.08);});
B('battered, the rail bridge','rl3',3.17,(t,l,s)=>{dim(.08);});
S('Analysts quoted by the Kyiv Independent estimate',[36.4,45.8,7,7.3],(t,l,s)=>{bg(.82);bars9([['BRIDGE',35,'#ff3b2f'],['OTHER',65,'#3d8bff']],t,s.t0,W/2-290,H-260,{bw:200,hmax:420});txt('SHARE OF REGIONAL LOGISTICS (EST.)',W/2,140,{size:50,align:'center',weight:800});if(t>s.t0+1.4)txt('30–40%',W/2+430,H/2-60,{size:110,weight:800,color:'#ff3b2f',a:A(t,s.t0+1.4,.3)});});
B('The overland highway is under drone attack.','ad4',4.2,(t,l,s)=>{dim(.08);});
B('And the rail span is the one part of the system still working','eq9',0.1,(t,l,s)=>{dim(.08);});
B('the system still working','rl2',3.6,(t,l,s)=>{dim(.08);});
B('Take that away, and the argument that the damage is contained','hs4',0.1,(t,l,s)=>{dim(.08);});
B('damage is contained becomes','hs6',0.1,(t,l,s)=>{dim(.08);});
B('That is the real logic behind the order to finish the job.','ad4',4.42,(t,l,s)=>{dim(.08);});
B('the order to finish','ad9',4.47,(t,l,s)=>{dim(.08);});
B('One analysis in the Kyiv Independent summed up the change','bw6',0.1,(t,l,s)=>{dim(.08);});
B('up the change in','bw1',0.1,(t,l,s)=>{dim(.08);});
S('Crimea, it said, is no longer an asset for Russia.',[30,50,4,4],(t,l,s)=>stmt('img_q_liability',null,'flag_ua','THE KYIV INDEPENDENT','ANALYSIS · 1 DEC 2026',t,s,C.cyan,{src:'The Kyiv Independent · 1 DEC 2026'}));
B('And even Putin, while insisting the situation is under control,','eq9',3.72,(t,l,s)=>{dim(.08);});
B('is under control, described','pu5',0.1,(t,l,s)=>{dim(.08);});
B('Not critical, he said.','ad3',4.47,(t,l,s)=>{dim(.08);});
B('said. But difficult. For','dr3',0.1,(t,l,s)=>{dim(.08);});
B('For a leader who almost never admits a problem in public,','sz5',0.1,(t,l,s)=>{dim(.08);});
B('a problem in public,','sz1',0.1,(t,l,s)=>{dim(.08);});
B('There is one more layer to this.','zc2',0.1,(t,l,s)=>{dim(.08);tag('7 · LEVERAGE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('All of this is happening while the two sides are talking','zc1',0.1,(t,l,s)=>{dim(.08);});
B('two sides are talking','zc1',3.07,(t,l,s)=>{dim(.08);});
S('On November 28th, in an interview with Al Jazeera',[34,48.2,5.5,5.8],(t,l,s)=>{ua(t,s.t0,{fa:.5});ru(t,s.t0,{fa:.4});neon([[31.4,46.6],[33.0,46.8],[35.0,47.4],[37.6,47.9],[38.0,48.8],[37.9,49.6],[38.3,50.1]],t,s.t0+.6,2.4,'#ffffff',{w:6,dash:[18,10]});if(t>s.t0+2.8)tagLbl('CEASEFIRE ON THE CONTACT LINE?',W/2,H-150,'#ffffff',A(t,s.t0+2.8,.3));},{sx:[[0,'whoosh_long',-20]]});
B('He also made clear that Ukraine would never formally recognise','zc2',0.1,(t,l,s)=>{dim(.08);});
B('never formally recognise occupied','hs2',0.1,(t,l,s)=>{dim(.08);});
B('Put those two moves side by side.','bn2',0.1,(t,l,s)=>{dim(.08);});
B('In public, Ukraine offers to freeze the war where it stands.','dr3',2.75,(t,l,s)=>{dim(.08);});
B('freeze the war where','na10',0.1,(t,l,s)=>{dim(.08);});
B('At the same time, through its own military sources,','nep3',0.1,(t,l,s)=>{dim(.08);});
B('know that the bridge','hs1',0.1,(t,l,s)=>{dim(.08);});
B('That is not a contradiction.','eq9',6.58,(t,l,s)=>{dim(.08);});
B('That is leverage.','ad7',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine is showing it can hurt Russia\'s most symbolic project,','bn2',3.5,(t,l,s)=>{dim(.08);});
B('and offering a way','hs7',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky said it plainly to NBC News.','zl1',0.1,(t,l,s)=>{dim(.08);});
S('Putin, he said, "has to understand that this bridge will not stay anyway.',[30,50,4,4],(t,l,s)=>stmt('img_q_nbc',null,'flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'NBC News · NOV 2026'}));
B('So where does that leave us?','bn2',5.64,(t,l,s)=>{dim(.08);});
S('The road bridge is down',[36.2,45.6,7.6,8],(t,l,s)=>{ru(t,s.t0,{fa:.45});ua(t,s.t0,{fa:.45});bridge(t,s.t0,{road:'#ff3b2f'});ring9(P9.arch,60,t,s.t0+.4,'#ff3b2f',{w:7});if(t>s.t0+3.4)neon(HW,t,s.t0+3.4,1.4,'#ff9d2f',{w:6});if(t>s.t0+6.5)ring9([36.53,45.294],80,t,s.t0+6.5,'#ffd23c',{dash:[14,9]});});
B('None of this guarantees that Ukraine can finish the job.','eq12',0.1,(t,l,s)=>{dim(.08);});
B('The rail span was built to take punishment.','rl6',4.18,(t,l,s)=>{dim(.08);});
B('Russian defenses around it are almost certainly stronger now','ps1',0.1,(t,l,s)=>{dim(.08);});
B('stronger now than they','na1',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow has rebuilt this bridge before.','eq13',0.1,(t,l,s)=>{dim(.08);});
B('But for the first time, a part of it is not coming back any time soon.','bw15',0.1,(t,l,s)=>{dim(.08);});
B('it is not coming','bw1',3.81,(t,l,s)=>{dim(.08);});
B('Putin has said so himself.','ps1',3.35,(t,l,s)=>{dim(.08);});
B('And Kyiv has told the world, on purpose,','bw7',0.1,(t,l,s)=>{dim(.08);});
B('that it intends to','nep1',0.1,(t,l,s)=>{dim(.08);});
B('For Putin, this bridge was never just about trucks and trains.','op1',0.1,(t,l,s)=>{dim(.08);});
B('It was the proof that the annexation was permanent.','op3',0.1,(t,l,s)=>{dim(.08);});
B('Every time it was damaged and repaired, that was the message.','eq14',0.1,(t,l,s)=>{dim(.08);});
B('and repaired, that was','eq1',7.3,(t,l,s)=>{dim(.08);});
B('We fix it, and we stay.','bn3',0.1,(t,l,s)=>{dim(.08);});
B('Today, for the first time, he could not promise when the fix would come.','bw7',3.28,(t,l,s)=>{dim(.08);});
B('not promise when the','fy1',3.94,(t,l,s)=>{dim(.08);});
S('So here is the question.',[36.56,45.29,10.2,10.6],(t,l,s)=>{bridge(t,s.t0,{road:'#ff3b2f'});ring9(P9.arch,110,t,s.t0+.4,'#ff3b2f',{w:8});icon3('flagw_iskander',[36.42,45.36],100,t,s.t0+1.4);icon3('flagw_iskander',[36.66,45.22],100,t,s.t0+1.7);icon3('flagw_iskander',[36.55,45.40],90,t,s.t0+2.0);});
B('Tell us what you think in the comments.','bn4',0.1,(t,l,s)=>{dim(.08);});
B('And if you want to see what happens next, subscribe to Terrafile,','bw10',8.94,(t,l,s)=>{dim(.08);});
