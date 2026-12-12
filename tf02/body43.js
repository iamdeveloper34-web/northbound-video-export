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
// ======================= TF02 MAPS · UST-LUGA =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{usl:[28.32,59.68],pri:[28.61,60.36],nvr:[37.77,44.72],nar:[28.19,59.38],auv:[27.90,59.33],kou:[26.70,60.87],vir:[27.70,60.58],rez:[27.33,56.51],var:[24.57,54.22],vil:[25.28,54.69],kau:[23.90,54.90],lov:[26.23,60.46],vnov:[31.27,58.52],kyiv:[30.52,50.45],spb:[30.32,59.94],tag:[38.90,47.22],psk:[28.33,57.82],kabl:[27.70,59.20],ber:[27.10,56.70],rug:[27.70,57.00]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
const RT43=[[32.6,51.9],[31.6,54.4],[30.0,56.9],[29.0,58.6],[28.32,59.68]];
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function bal(t,t0,o={}){[['233',0],['428',.1],['440',.2]].forEach(([id,d])=>liftId(id,t,t0+d,NB,{h:8,fa:o.fa??.6,lw:3}));}
function usl(t,t0,lab='UST-LUGA'){icon3('flagw_refinery',P9.usl,90,t,t0,{lab,col:'#ffd23c'});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- WHAT IT IS ----
// ---- STRIKES ----
// ---- THE RT43 / NATO ----
// ---- REACTIONS ----

Object.assign(V,{uf1:['foot/tf02/uf1.mp4','Ust-Luga, 11 Dec 2026 · Exilenova+ (Telegram)'],ug1:['foot/tf02/ug1.mp4','Ust-Luga, 11 Dec 2026 · Exilenova+ (Telegram)'],po1:['foot/tf02/po1.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po4:['foot/tf02/po4.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],uf2:['foot/tf02/uf2.mp4','Ust-Luga, 11 Dec 2026 · Exilenova+ (Telegram)'],nv2:['foot/tf02/nv2.mp4','Novatek complex, Ust-Luga (archive, 2023) · NOVATEK / Rossiya-1'],nv6:['foot/tf02/nv6.mp4','Novatek complex, Ust-Luga (archive, 2023) · NOVATEK / Rossiya-1'],uf3:['foot/tf02/uf3.mp4','Ust-Luga, 11 Dec 2026 · Exilenova+ (Telegram)'],ms1:['foot/tf02/ms1.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],nx1:['foot/tf02/nx1.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],nw1:['foot/tf02/nw1.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],yd1:['foot/tf02/yd1.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],yd3:['foot/tf02/yd3.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],dl1:['foot/tf02/dl1.mp4','Ukrainian long-range drone unit · 414th Brigade, Unmanned Systems Forces'],yd4:['foot/tf02/yd4.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],dm1:['foot/tf02/dm1.mp4','Ukrainian long-range drones · 413th Raid Regiment, Unmanned Systems Forces'],yd2:['foot/tf02/yd2.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],bp1:['foot/tf02/bp1.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp2:['foot/tf02/bp2.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],po2:['foot/tf02/po2.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po9:['foot/tf02/po9.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po3:['foot/tf02/po3.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po10:['foot/tf02/po10.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],tk1:['foot/tf02/tk1.mp4','Tanker at St Petersburg oil terminal (archive) · Petersburg Oil Terminal'],pr4:['foot/tf02/pr4.mp4','Port of Primorsk (archive, 2018) · Transneft'],pr2:['foot/tf02/pr2.mp4','Port of Primorsk (archive, 2018) · Transneft'],pr1:['foot/tf02/pr1.mp4','Port of Primorsk (archive, 2018) · Transneft'],pr5:['foot/tf02/pr5.mp4','Port of Primorsk (archive, 2018) · Transneft'],ug2:['foot/tf02/ug2.mp4','Ust-Luga, 11 Dec 2026 · Exilenova+ (Telegram)'],tg2:['foot/tf02/tg2.mp4','Oil tanker at sea (generic) · Stena Bulk'],tg1:['foot/tf02/tg1.mp4','Oil tanker at sea (generic) · Stena Bulk'],po5:['foot/tf02/po5.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po8:['foot/tf02/po8.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],mv1:['foot/tf02/mv1.mp4','Ust-Luga, 25 Mar 2026 · Exilenova+ (Telegram)'],ma1:['foot/tf02/ma1.mp4','Ust-Luga, 29 Mar 2026 · ASTRA (Telegram)'],nx2:['foot/tf02/nx2.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],ms2:['foot/tf02/ms2.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],nx5:['foot/tf02/nx5.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],nx3:['foot/tf02/nx3.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],nx4:['foot/tf02/nx4.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],nx7:['foot/tf02/nx7.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],nx6:['foot/tf02/nx6.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],ms3:['foot/tf02/ms3.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],pr3:['foot/tf02/pr3.mp4','Port of Primorsk (archive, 2018) · Transneft'],nw2:['foot/tf02/nw2.mp4','Ust-Luga, 11 Nov 2026 · Exilenova+ (Telegram)'],ms5:['foot/tf02/ms5.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],ms4:['foot/tf02/ms4.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],ms8:['foot/tf02/ms8.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],po6:['foot/tf02/po6.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],po7:['foot/tf02/po7.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],ms6:['foot/tf02/ms6.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],ms7:['foot/tf02/ms7.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],ms10:['foot/tf02/ms10.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],ms9:['foot/tf02/ms9.mp4','Ust-Luga, 26 Mar 2026 · Exilenova+ (Telegram)'],pq5:['foot/tf02/pq5.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq9:['foot/tf02/pq9.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq7:['foot/tf02/pq7.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq3:['foot/tf02/pq3.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],nv3:['foot/tf02/nv3.mp4','Novatek complex, Ust-Luga (archive, 2023) · NOVATEK / Rossiya-1'],pq2:['foot/tf02/pq2.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],nv1:['foot/tf02/nv1.mp4','Novatek complex, Ust-Luga (archive, 2023) · NOVATEK / Rossiya-1'],ew5:['foot/tf02/ew5.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ew6:['foot/tf02/ew6.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],nv5:['foot/tf02/nv5.mp4','Novatek complex, Ust-Luga (archive, 2023) · NOVATEK / Rossiya-1'],pq1:['foot/tf02/pq1.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq4:['foot/tf02/pq4.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq6:['foot/tf02/pq6.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],pq8:['foot/tf02/pq8.mp4','Port of Ust-Luga (archive, 2018) · MTP Ust-Luga'],tn1:['foot/tf02/tn1.mp4','Oil tanker at sea (generic) · Stena Bulk'],bp3:['foot/tf02/bp3.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp5:['foot/tf02/bp5.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp6:['foot/tf02/bp6.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp4:['foot/tf02/bp4.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp10:['foot/tf02/bp10.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],ew1:['foot/tf02/ew1.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],bp15:['foot/tf02/bp15.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp8:['foot/tf02/bp8.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],ex1:['foot/tf02/ex1.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ex2:['foot/tf02/ex2.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ex5:['foot/tf02/ex5.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ex3:['foot/tf02/ex3.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ey2:['foot/tf02/ey2.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ex4:['foot/tf02/ex4.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],bp14:['foot/tf02/bp14.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp13:['foot/tf02/bp13.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp11:['foot/tf02/bp11.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp7:['foot/tf02/bp7.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp12:['foot/tf02/bp12.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],nr1:['foot/tf02/nr1.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr5:['foot/tf02/nr5.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],bp9:['foot/tf02/bp9.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bp16:['foot/tf02/bp16.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],br5:['foot/tf02/br5.mp4','French Rafales, Baltic Air Policing (archive, 2022) · French Air and Space Force'],br2:['foot/tf02/br2.mp4','French Rafales, Baltic Air Policing (archive, 2022) · French Air and Space Force'],br3:['foot/tf02/br3.mp4','French Rafales, Baltic Air Policing (archive, 2022) · French Air and Space Force'],br1:['foot/tf02/br1.mp4','French Rafales, Baltic Air Policing (archive, 2022) · French Air and Space Force'],br4:['foot/tf02/br4.mp4','French Rafales, Baltic Air Policing (archive, 2022) · French Air and Space Force'],ps1:['foot/tf02/ps1.mp4','Port of Primorsk (archive, 2018) · Transneft'],ps2:['foot/tf02/ps2.mp4','Port of Primorsk (archive, 2018) · Transneft'],fm1:['foot/tf02/fm1.mp4','Nordic-Baltic foreign ministers, 30 Apr 2026 · Estonian MFA'],fm2:['foot/tf02/fm2.mp4','Nordic-Baltic foreign ministers, 30 Apr 2026 · Estonian MFA'],fm3:['foot/tf02/fm3.mp4','Nordic-Baltic foreign ministers, 30 Apr 2026 · Estonian MFA'],rz1:['foot/tf02/rz1.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz10:['foot/tf02/rz10.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz3:['foot/tf02/rz3.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz12:['foot/tf02/rz12.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz4:['foot/tf02/rz4.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz2:['foot/tf02/rz2.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],vn1:['foot/tf02/vn1.mp4','Lithuania air alert, 20 May 2026 · LRT'],bs2:['foot/tf02/bs2.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bs1:['foot/tf02/bs1.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],bs3:['foot/tf02/bs3.mp4','NATO Baltic Air Policing, Lithuania (archive, 2025) · NATO Allied Air Command'],rz9:['foot/tf02/rz9.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz7:['foot/tf02/rz7.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz6:['foot/tf02/rz6.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],rz8:['foot/tf02/rz8.mp4','Rēzekne oil depot, Latvia, May 2026 · LTV Ziņu dienests'],bq1:['foot/tf02/bq1.mp4','NATO Baltic Air Policing, Latvia (archive, 2024) · NATO'],nr15:['foot/tf02/nr15.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr9:['foot/tf02/nr9.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr8:['foot/tf02/nr8.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],bq4:['foot/tf02/bq4.mp4','NATO Baltic Air Policing, Latvia (archive, 2024) · NATO'],nr2:['foot/tf02/nr2.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr13:['foot/tf02/nr13.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr4:['foot/tf02/nr4.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],ew3:['foot/tf02/ew3.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],nr6:['foot/tf02/nr6.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr3:['foot/tf02/nr3.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr12:['foot/tf02/nr12.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr10:['foot/tf02/nr10.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr7:['foot/tf02/nr7.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr11:['foot/tf02/nr11.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],nr14:['foot/tf02/nr14.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],ey3:['foot/tf02/ey3.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ey1:['foot/tf02/ey1.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],nr16:['foot/tf02/nr16.mp4','Narva border crossing, 30 Nov 2026 · AP Archive'],ex6:['foot/tf02/ex6.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ew4:['foot/tf02/ew4.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ew2:['foot/tf02/ew2.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],ew7:['foot/tf02/ew7.mp4','Russian electronic warfare (archive, 2022) · Russian Ministry of Defence'],bq2:['foot/tf02/bq2.mp4','NATO Baltic Air Policing, Latvia (archive, 2024) · NATO'],bq3:['foot/tf02/bq3.mp4','NATO Baltic Air Policing, Latvia (archive, 2024) · NATO'],ak1:['foot/tf02/ak1.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],pz1:['foot/tf02/pz1.mp4','Russian air defence (illustrative) · Russian Ministry of Defence'],pz2:['foot/tf02/pz2.mp4','Russian air defence (illustrative) · Russian Ministry of Defence']});
B('On the night of December 11th, the governor','uf1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('Sixty-nine Ukrainian drones, he said,',[30,50,4,4],(t,l,s)=>stmt('img_q_drozdenko',null,'flag_ru','ALEXANDER DROZDENKO','GOVERNOR, LENINGRAD REGION',t,s,C.red,{src:'Telegram · 11 Dec 2026'}));
S('Then came the part he could not hide.',[29.5,59.4,6.6,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0+.2,{fa:.45});usl(t,s.t0+.4);if(t>s.t0+1.2){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+1.2);}pin9(P9.spb,'ST PETERSBURG',t,s.t0+.6,'#ffffff',{dy:-55});},{sx:[[0,'whoosh_long',-20]]});
B('There was a fire near the port of Ust-Luga.','ug1',0.1,(t,l,s)=>{dim(.08);});
S('Ust-Luga sits on the Gulf of Finland',[29.0,55.0,4.6,5.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});bal(t,s.t0+.2);usl(t,s.t0+.5);neon([P9.kyiv,[31,55],P9.usl],t,s.t0+.8,1.8,'#ffffff',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('1,000+ KM FROM UKRAINE',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));});
B('It is one of the most important oil and gas export hubs','po1',0.1,(t,l,s)=>{dim(.08);});
B('oil and gas export','po4',0.1,(t,l,s)=>{dim(.08);});
S('And it sits about thirty kilometres from the border of Estonia',[28.1,59.5,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId('233',t,s.t0+.1,NB,{h:8,fa:.65});usl(t,s.t0+.2);neon([P9.usl,[28.04,59.45]],t,s.t0+.8,1,'#ffffff',{w:5,dash:[12,8]});pin9(P9.nar,'NARVA · ESTONIA',t,s.t0+1.2,NB,{dy:55});if(t>s.t0+1.6)tagLbl('~30 KM TO NATO',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
B('The next day, Ukraine\'s General Staff confirmed it.','uf2',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian long-range forces had hit the Novatek complex','nv2',0.1,(t,l,s)=>{dim(.08);});
B('the Novatek complex at','nv6',0.1,(t,l,s)=>{dim(.08);});
B('Again.','uf3',0.1,(t,l,s)=>{dim(.08);});
B('Because this was not the first time.','ms1',0.1,(t,l,s)=>{dim(.08);});
B('Not the second.','nx1',0.1,(t,l,s)=>{dim(.08);});
B('Not even the fifth.','nw1',0.1,(t,l,s)=>{dim(.08);});
S('Over the past nine months, Ukraine has come back',[30.0,56.4,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});bal(t,s.t0+.1,{fa:.5});neon(RT43,t,s.t0+.4,2.6,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.6,4.2,'#ffd23c',{L:55});usl(t,s.t0+.3);});
B('sending drones further than almost','yd1',0.1,(t,l,s)=>{dim(.08);});
B('any target in this','yd3',0.1,(t,l,s)=>{dim(.08);});
B('And every time those drones fly north,','dl1',0.1,(t,l,s)=>{dim(.08);});
B('in countries that are','yd4',0.1,(t,l,s)=>{dim(.08);});
S('So two questions hang over the Gulf of Finland tonight.',[27.0,59.6,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.55});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez].forEach((p,i)=>ring9(p,50,t,s.t0+1+i*.3,'#ff3b2f',{w:5}));});
B('Why is Ukraine willing to fly a thousand kilometres','dm1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('thousand kilometres to hit','yd2',0.1,(t,l,s)=>{dim(.08);});
B('And what happens when the drones heading there cross into NATO airspace?','bp1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('heading there cross into','bp2',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, we need to look at what actually moves through Ust-Luga.','po2',0.1,(t,l,s)=>{dim(.08);tag('1 · WHAT MOVES THROUGH UST-LUGA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('look at what actually','po9',0.1,(t,l,s)=>{dim(.08);});
B('Ust-Luga is not a famous city.','po3',0.1,(t,l,s)=>{dim(.08);});
B('Most people outside Russia have never heard of it.','po10',0.1,(t,l,s)=>{dim(.08);});
S('But in 2025, about one point one five million barrels',[28.9,59.9,7.6,8.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.45});usl(t,s.t0+.2);mover('flagw_tanker',[P9.usl,[27.5,59.85],[25.5,59.75],[23.5,59.6]],t,s.t0+.6,5,'#ffd23c',{L:70});if(t>s.t0+1.2)tagLbl('~1.15M BARRELS / DAY (2025)',W/2,H-150,'#ffd23c',A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('through it every day that','tk1',0.1,(t,l,s)=>{dim(.08);});
B('That made it the second most important outlet','tk1',2.6,(t,l,s)=>{dim(.08);chip('~1/5 OF RUSSIA\'S SEABORNE OIL',0,330,t,s.t0+0.4,C.amber);});
B('seaborne oil exports, handling','pr4',0.1,(t,l,s)=>{dim(.08);});
S('Together with Primorsk, a little further along the same coast',[33.0,53.0,3.9,4.2],(t,l,s)=>{ru(t,s.t0,{fa:.5});[[P9.usl,'UST-LUGA · 20%'],[P9.pri,'PRIMORSK · 22%'],[P9.nvr,'NOVOROSSIYSK · 17%']].forEach(([p,n],i)=>{icon3('flagw_refinery',p,70,t,s.t0+.4+i*.4);pin9(p,n,t,s.t0+.4+i*.4,'#ffd23c',{dy:-55,dx:i==1?120:0});});if(t>s.t0+2)tagLbl('~60% OF SEABORNE CRUDE (APR 2026)',W/2,H-150,'#ffd23c',A(t,s.t0+2,.3));});
B('most of the oil that','pr2',0.1,(t,l,s)=>{dim(.08);});
B('The International Energy Agency said that in April 2026,','pr1',0.1,(t,l,s)=>{dim(.08);});
B('April 2026, up to','pr5',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s seaborne crude passed','uf3',1.56,(t,l,s)=>{dim(.08);});
B('At the heart of Ust-Luga is the complex owned by Novatek,','ug2',0.1,(t,l,s)=>{dim(.08);});
B('owned by Novatek, Russia\'s','uf2',0.1,(t,l,s)=>{dim(.08);});
B('It takes gas condensate, splits it into fuels','ug1',0.1,(t,l,s)=>{dim(.08);});
B('fuels like naphtha and','pr2',0.1,(t,l,s)=>{dim(.08);});
B('them onto tankers bound','tk1',0.1,(t,l,s)=>{dim(.08);});
B('In other words, this is a cash register.','tk1',3.96,(t,l,s)=>{dim(.08);});
B('Every tanker that leaves Ust-Luga is money for the Russian budget.','tg2',0.1,(t,l,s)=>{dim(.08);});
B('is money for the','tg1',0.1,(t,l,s)=>{dim(.08);});
B('And the Russian budget is what pays for the war.','po5',0.1,(t,l,s)=>{dim(.08);});
B('what pays for the','po8',0.1,(t,l,s)=>{dim(.08);});
B('Now here is where things get interesting.','mv1',0.1,(t,l,s)=>{dim(.08);tag('2 · THE STRIKES',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Ukraine first went after the Baltic ports in a big way in March 2026.',[28.7,59.95,8.0,8.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});usl(t,s.t0);icon3('flagw_refinery',P9.pri,80,t,s.t0+.2,{lab:'PRIMORSK',col:'#ffd23c'});['22','25','27','29','31'].forEach((d,i)=>{if(t>s.t0+.8+i*.6){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+.8+i*.6);tagLbl(d+' MAR',W/2-400+i*200,H-150,'#ffd23c',A(t,s.t0+.8+i*.6,.3));}});},{sx:[[0,'whoosh_long',-20]]});
B('Russian authorities said Ust-Luga was attacked on March 22nd,','mv1',3.26,(t,l,s)=>{dim(.08);});
B('was attacked on March','ma1',0.1,(t,l,s)=>{dim(.08);});
B('25th, 27th, 29th and','nx2',0.1,(t,l,s)=>{dim(.08);});
S('On March 25th, both Ust-Luga and Primorsk suspended loadings.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sat1',t,s,'Ust-Luga oil terminal, March 2026 · satellite image via Dnipro Osint / Exilenova+');});
B('And the numbers that followed were dramatic.','ms2',0.1,(t,l,s)=>{dim(.08);});
B('According to analysts at the Kyiv School of Economics,','nx5',0.1,(t,l,s)=>{dim(.08);chip('BALTIC CRUDE EXPORTS: 725K → 101–155K BPD',0,330,t,s.t0+0.4,C.red);});
B('crude exports from these','nx3',0.1,(t,l,s)=>{dim(.08);});
B('seven hundred and twenty-five','nx4',0.1,(t,l,s)=>{dim(.08);});
B('somewhere between one hundred','nx7',0.1,(t,l,s)=>{dim(.08);});
S('Tanker departures dropped from sixteen or seventeen a week to just two.',[27.0,59.8,7.0,7.3],(t,l,s)=>{bg(.82);bars9([['BEFORE',17,'#3d8bff'],['SPRING 2026',2,'#ff3b2f']],t,s.t0,W/2-260,H-260,{bw:220,hmax:420});txt('TANKER DEPARTURES PER WEEK',W/2,140,{size:50,align:'center',weight:800});});
S('The same researchers estimated',[28.3,59.7,8.2,8.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});usl(t,s.t0);if(t>s.t0+.4)txt('$1.76 BILLION',W/2,H/2-40,{size:130,weight:800,color:'#ff3b2f',align:'center',a:A(t,s.t0+.4,.3)});if(t>s.t0+.9)tagLbl('LOST EXPORT REVENUE · MAR–APR 2026 (KSE)',W/2,H-150,'#ffd23c',A(t,s.t0+.9,.3));});
B('lost oil export revenue not','nx6',0.1,(t,l,s)=>{dim(.08);});
B('Not destroyed equipment.','ms3',0.1,(t,l,s)=>{dim(.08);});
B('Lost sales.','pr3',0.1,(t,l,s)=>{dim(.08);});
B('Then Ukraine came back.','yd1',3.03,(t,l,s)=>{dim(.08);});
S('The Novatek terminal was hit again on August 14th.',[28.32,59.68,10.0,10.4],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[['14 AUG',0],['EARLY SEP',1]].forEach(([n,i])=>{if(t>s.t0+.6+i*1.6){const [x,y]=pr([28.31+i*.03,59.68]);boom(x,y,t,s.t0+.6+i*1.6);tagLbl(n,W/2-160+i*320,H-150,'#ffd23c',A(t,s.t0+.6+i*1.6,.3));}});});
B('At the start of September, Ukraine\'s military intelligence','nw2',0.1,(t,l,s)=>{dim(.08);});
B('intelligence said it had','ms5',0.1,(t,l,s)=>{dim(.08);});
B('once more, and the','ms4',0.1,(t,l,s)=>{dim(.08);});
B('released details of a','ms8',0.1,(t,l,s)=>{dim(.08);});
B('Think about what that means for the people running the port.','po6',0.1,(t,l,s)=>{dim(.08);});
B('for the people running','po7',0.1,(t,l,s)=>{dim(.08);});
B('Every repair crew knows the next attack could come','ms6',0.1,(t,l,s)=>{dim(.08);});
B('could come before the','ms7',0.1,(t,l,s)=>{dim(.08);});
B('Every tanker captain knows the loading berth might be the target.','ms10',0.1,(t,l,s)=>{dim(.08);});
B('loading berth might be','ms9',0.1,(t,l,s)=>{dim(.08);});
B('And every insurer pricing a voyage out of the Baltic','nx1',1.86,(t,l,s)=>{dim(.08);});
B('of the Baltic has','pq5',0.1,(t,l,s)=>{dim(.08);});
S('And on the night of November 11th came one of the heaviest strikes yet.',[28.32,59.68,10.6,11.0],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[[28.30,59.69],[28.34,59.675],[28.31,59.67],[28.33,59.69],[28.35,59.68]].forEach((p,i)=>{if(t>s.t0+1+i*.5){const [x,y]=pr(p);boom(x,y,t,s.t0+1+i*.5);}});if(t>s.t0+3.6)tagLbl('5 TANKS · 150,000 M³ · LOADING BERTH',W/2,H-150,'#ff3b2f',A(t,s.t0+3.6,.3));});
S('Ukraine\'s General Staff said its forces hit five oil product storage tanks',[30,50,4,4],(t,l,s)=>stmt('img_ss_armyinform',null,null,'','',t,s,C.amber,{src:'ArmyInform · 12 Nov 2026'}));
B('with a combined capacity of','nx6',0.1,(t,l,s)=>{dim(.08);chip('5 TANKS · 150,000 M³',0,330,t,s.t0+0.4,C.red);});
B('and fifty thousand cubic','nx2',0.1,(t,l,s)=>{dim(.08);});
B('a pumping station and','nx5',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s security service, the SBU, said its drones hit','nw1',0.1,(t,l,s)=>{dim(.08);});
B('hit the oil loading','nx3',0.1,(t,l,s)=>{dim(.08);});
B('The regional governor said three workers were injured','nw2',0.1,(t,l,s)=>{dim(.08);});
B('injured and an electrical','ma1',0.1,(t,l,s)=>{dim(.08);});
B('And now, one month later, the drones were back again.','pq9',0.1,(t,l,s)=>{dim(.08);});
B('the drones were back','pq7',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','po8',0.1,(t,l,s)=>{dim(.08);tag('3 · WHY THIS PORT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Why fly a thousand kilometres to hit this one port?','pq3',0.1,(t,l,s)=>{dim(.08);});
B('to hit this one','nv3',0.1,(t,l,s)=>{dim(.08);});
B('Because Ukraine has learned something about how this war is paid for.','pq2',0.1,(t,l,s)=>{dim(.08);});
B('how this war is','nv1',0.1,(t,l,s)=>{dim(.08);});
B('Russia can replace a tank.','ew5',0.1,(t,l,s)=>{dim(.08);});
B('It can recruit more soldiers.','ew6',0.1,(t,l,s)=>{dim(.08);});
B('But it cannot fight without money,','yd3',0.1,(t,l,s)=>{dim(.08);});
B('that money comes from','yd2',0.1,(t,l,s)=>{dim(.08);});
B('Western sanctions have tried for years to squeeze that income.','nv5',0.1,(t,l,s)=>{dim(.08);});
B('years to squeeze that','pq1',0.1,(t,l,s)=>{dim(.08);});
B('A drone that stops tankers from loading does it faster.','nx6',3.0,(t,l,s)=>{dim(.08);});
B('from loading does it','pq4',0.1,(t,l,s)=>{dim(.08);});
B('And the Baltic ports matter for another reason.','pr5',0.1,(t,l,s)=>{dim(.08);});
B('For years, they were considered safe.','pq6',0.1,(t,l,s)=>{dim(.08);});
B('They are far from the front, far from Ukraine,','dm1',0.1,(t,l,s)=>{dim(.08);});
B('from Ukraine, and deep','pr4',0.1,(t,l,s)=>{dim(.08);});
B('Hitting them repeatedly tells Moscow','pq8',0.1,(t,l,s)=>{dim(.08);});
B('there is no longer','tn1',0.1,(t,l,s)=>{dim(.08);});
B('But there is a price for reaching that far.','bp3',0.1,(t,l,s)=>{dim(.08);tag('4 · THE PRICE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('And it is being paid in countries that never asked','bp5',0.1,(t,l,s)=>{dim(.08);});
B('never asked to be','bp6',0.1,(t,l,s)=>{dim(.08);});
B('Look at the map.','bp4',0.1,(t,l,s)=>{dim(.08);});
S('To reach Ust-Luga from Ukraine, drones have to fly north',[28.5,56.0,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});liftId('112',t,s.t0+.1,'#ffffff',{h:6,fa:.4});bal(t,s.t0+.2);neon(RT43,t,s.t0+.6,3,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.8,4.5,'#ffd23c',{L:55});},{sx:[[0,'whoosh_long',-20]]});
B('western border on one side','bp10',0.1,(t,l,s)=>{dim(.08);});
B('On one side is Russia.','ew1',0.1,(t,l,s)=>{dim(.08);});
B('On the other are Belarus, Latvia, Estonia,','bp15',0.1,(t,l,s)=>{dim(.08);});
B('Estonia, and across the','bp8',0.1,(t,l,s)=>{dim(.08);});
S('And Russia has filled that border region with electronic warfare.',[28.6,57.5,5.6,5.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0);[[29.3,58.4],[29.6,57.4],[30.2,56.3],[28.9,59.2]].forEach((p,i)=>{icon3('flagw_jammer',p,70,t,s.t0+.4+i*.3);ring9(p,70,t,s.t0+.6+i*.3,'#ff3b2f',{dash:[10,8]});});});
B('Jammers that scramble navigation signals','ex1',0.1,(t,l,s)=>{dim(.08);});
B('and push drones off','ex2',0.1,(t,l,s)=>{dim(.08);});
B('So some of those drones do not end up where they were aimed.','ex5',0.1,(t,l,s)=>{dim(.08);});
B('not end up where','ex3',0.1,(t,l,s)=>{dim(.08);});
S('Imagine a drone that has been flying for hours',[27.8,57.6,5.8,6.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0);mover('flagw_drone',[[30.5,56.0],[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+.4,6,'#ff3b2f',{L:55});neon([[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+2.2,3,'#ff3b2f',{w:5,dash:[12,8]});});
B('Suddenly its navigation signal is jammed.','ey2',0.1,(t,l,s)=>{dim(.08);});
B('It no longer knows exactly where it is.','ex4',0.1,(t,l,s)=>{dim(.08);});
B('It keeps flying, still carrying its warhead,','bp14',0.1,(t,l,s)=>{dim(.08);});
B('the fuel runs out','bp13',0.1,(t,l,s)=>{dim(.08);});
B('And the nearest land, in many cases, belongs to a NATO country.','bp4',1.72,(t,l,s)=>{dim(.08);});
B('cases, belongs to a','bp11',0.1,(t,l,s)=>{dim(.08);});
B('This is where the story gets difficult.','bp7',0.1,(t,l,s)=>{dim(.08);});
S('In March, a Ukrainian drone crashed in Lithuania.',[25.8,57.0,5.4,5.7],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.var,'LITHUANIA · 23 MAR',0],[[27.0,55.9],'LATVIA · 25 MAR',1],[P9.auv,'ESTONIA · AUVERE · 25 MAR',2]].forEach(([p,n,i])=>{if(t>s.t0+.5+i*1.1){const [x,y]=pr(p);boom(x,y,t,s.t0+.5+i*1.1);}pin9(p,n,t,s.t0+.6+i*1.1,'#ff3b2f',{dy:-55});});},{sx:[[0,'whoosh_long',-20]]});
B('estonia one of them hit','bp12',0.1,(t,l,s)=>{dim(.08);});
B('One of them hit the chimney of the Auvere power station','nr1',0.1,(t,l,s)=>{dim(.08);});
B('of the Auvere power','nr5',0.1,(t,l,s)=>{dim(.08);});
B('Nobody was hurt, but it was a Ukrainian military drone','bp9',0.1,(t,l,s)=>{dim(.08);});
B('military drone striking infrastructure','bp16',0.1,(t,l,s)=>{dim(.08);});
S('On March 29th, two drones fell near Kouvola in Finland.',[27.4,60.3,6.8,7.2],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,60.0],[27.8,60.5],P9.kou],t,s.t0+.3,2,'#ff3b2f',{L:55});pin9(P9.kou,'KOUVOLA · LIVE WARHEAD',t,s.t0+2.4,'#ff3b2f',{dy:-55});});
S('One was identified as a Ukrainian model.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_kouvola',t,s,'Kouvola, Finland, 29 Mar 2026 · Yle');});
B('Police later said it was carrying an unexploded warhead,','br5',0.1,(t,l,s)=>{dim(.08);});
B('warhead, and it was','br2',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine apologised, said it had not sent any drones toward Finland,','br3',0.1,(t,l,s)=>{dim(.08);});
B('any drones toward Finland,','br1',0.1,(t,l,s)=>{dim(.08);});
B('And Ust-Luga was not the only target.','br4',0.1,(t,l,s)=>{dim(.08);});
B('On May 3rd, as Ukraine attacked Primorsk,','ps1',0.1,(t,l,s)=>{dim(.08);});
B('a drone was spotted near Virolahti','ps2',0.1,(t,l,s)=>{dim(.08);});
B('Finland, before it turned','bp12',0.1,(t,l,s)=>{dim(.08);});
B('In April, the foreign ministers of Estonia, Latvia and Lithuania','fm1',0.1,(t,l,s)=>{dim(.08);});
B('Latvia and Lithuania had','fm2',0.1,(t,l,s)=>{dim(.08);});
B('joint statement rejecting Russian','fm3',0.1,(t,l,s)=>{dim(.08);});
B('airspace was being used','fm1',0.1,(t,l,s)=>{dim(.08);});
B('In May, it got worse.','rz1',0.1,(t,l,s)=>{dim(.08);});
S('A stray drone exploded at an oil storage facility in Rēzekne',[27.3,56.6,7.4,7.8],(t,l,s)=>{liftId('428',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,56.8],P9.rez],t,s.t0+.3,1.8,'#ff3b2f',{L:55});if(t>s.t0+2.1){const [x,y]=pr(P9.rez);boom(x,y,t,s.t0+2.1);}pin9(P9.rez,'RĒZEKNE · 7 MAY',t,s.t0+2.3,'#ff3b2f',{dy:-55});});
B('empty tanks latvia\'s defence minister','rz10',0.1,(t,l,s)=>{dim(.08);});
B('Latvia\'s defence minister resigned,','rz3',0.1,(t,l,s)=>{dim(.08);chip('LATVIAN GOVERNMENT FELL',0,330,t,s.t0+0.4,C.red);});
B('that followed helped bring','rz12',0.1,(t,l,s)=>{dim(.08);});
S('Twelve days later, on May 19th, a Romanian F-16',[27.2,59.0,7.0,7.4],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[28.4,58.8],P9.kabl],t,s.t0+.3,2.4,'#ff3b2f',{L:55});mover('flagw_fighter_jet',[[24.5,59.4],[26.6,59.25],P9.kabl],t,s.t0+.6,2.1,'#3d8bff',{L:70});if(t>s.t0+2.8){const [x,y]=pr(P9.kabl);boom(x,y,t,s.t0+2.8);}if(t>s.t0+3.1)tagLbl('FIRST NATO SHOOT-DOWN OVER ESTONIA',W/2,H-150,'#3d8bff',A(t,s.t0+3.1,.3));});
B('shot down a suspected ukrainian','rz4',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian drone over Estonia.','rz2',0.1,(t,l,s)=>{dim(.08);});
S('It was the first time NATO had shot down a drone over Estonian territory.',[30,50,4,4],(t,l,s)=>stmt('img_ss_f16',null,null,'','',t,s,C.cyan,{src:'Estonian Defence Forces · 19 May 2026'}));
B('The next day, an air alert suspended flights at Vilnius Airport','vn1',0.1,(t,l,s)=>{dim(.08);});
B('suspended flights at Vilnius','vn1',0.1,(t,l,s)=>{dim(.08);});
B('and lawmakers in the Lithuanian parliament','bs2',0.1,(t,l,s)=>{dim(.08);});
B('parliament had to take','bs1',0.1,(t,l,s)=>{dim(.08);});
S('In June, a French Rafale shot down a drone over Latvia',[26.6,56.4,6.0,6.3],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.ber,'JUNE · RAFALE'],[P9.rug,'AUG · EUROFIGHTER']].forEach(([p,n],i)=>{mover('flagw_fighter_jet',[[23.5,56.8+i*.3],p],t,s.t0+.4+i*1.4,1.6,'#3d8bff',{L:65});if(t>s.t0+2+i*1.4){const [x,y]=pr(p);boom(x,y,t,s.t0+2+i*1.4);}pin9(p,n,t,s.t0+2.1+i*1.4,'#3d8bff',{dy:-55});});});
B('by electronic warfare in august','bs3',0.1,(t,l,s)=>{dim(.08);});
B('In August, an Italian Eurofighter shot down another foreign drone','bp10',0.1,(t,l,s)=>{dim(.08);});
B('down another foreign drone','bp7',0.1,(t,l,s)=>{dim(.08);});
B('For people living in these small countries,','rz9',0.1,(t,l,s)=>{dim(.08);});
B('is no longer a','rz7',0.1,(t,l,s)=>{dim(.08);});
B('It is a war whose drones sometimes fall into their lakes,','rz6',0.1,(t,l,s)=>{dim(.08);});
B('into their lakes, their','rz8',0.1,(t,l,s)=>{dim(.08);});
B('Then came November 11th.','bp12',1.68,(t,l,s)=>{dim(.08);});
S('During the Ust-Luga strike, air raid alerts went off',[26.0,57.2,5.4,5.7],(t,l,s)=>{bal(t,s.t0,{fa:.7});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.vil,P9.kau,[24.1,56.95],[24.75,59.44]].forEach((p,i)=>ring9(p,60,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));pin9(P9.vil,'VILNIUS ✈ CLOSED',t,s.t0+2,'#ff3b2f',{dy:-55});pin9(P9.kau,'KAUNAS ✈ CLOSED',t,s.t0+2.3,'#ff3b2f',{dy:55});},{sx:[[0,'whoosh_long',-20]]});
B('NATO jets were scrambled.','bp10',1.8,(t,l,s)=>{dim(.08);});
B('Lithuania temporarily closed the airports in Vilnius and Kaunas.','rz10',0.1,(t,l,s)=>{dim(.08);});
B('airports in Vilnius and','rz4',0.1,(t,l,s)=>{dim(.08);});
S('Ten days after that, a Russian cargo ship called Sparta II',[26.6,60.0,7.2,7.6],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});liftId('233',t,s.t0,NB,{h:8,fa:.5});ru(t,s.t0,{fa:.4});mover('flagw_cargo_ship',[[28.0,60.1],[26.6,60.2],P9.lov],t,s.t0+.3,3,'#ffd23c',{L:70});if(t>s.t0+3.2){const [x,y]=pr(P9.lov);boom(x,y,t,s.t0+3.2);}pin9(P9.lov,'SPARTA II · NEAR LOVIISA',t,s.t0+3.4,'#ff3b2f',{dy:-55});});
B('drifted into finnish waters finland\'s','bq1',0.1,(t,l,s)=>{dim(.08);});
S('Finland\'s government said the attack was most likely carried out by Ukraine.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sparta2',t,s,'Sparta II, Gulf of Finland, 22 Nov 2026 · Finnish Border Guard');});
S('Prime Minister Petteri Orpo said the conflict was',[30,50,4,4],(t,l,s)=>stmt('img_q_orpo',null,'flag_fi','PETTERI ORPO','PRIME MINISTER OF FINLAND',t,s,C.cyan,{src:'via Euronews · 21 Nov 2026'}));
B('So that brings us to our second question.','nr15',0.1,(t,l,s)=>{dim(.08);tag('5 · NATO\'S ANSWER',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('What happens when the drones heading for Ust-Luga cross into NATO airspace?','nr9',0.1,(t,l,s)=>{dim(.08);});
B('for Ust-Luga cross into','nr8',0.1,(t,l,s)=>{dim(.08);});
B('Here is the surprising answer.','bq4',0.1,(t,l,s)=>{dim(.08);});
S('So far, NATO\'s eastern members have not turned against Ukraine.',[22,58,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.6});bal(t,s.t0+.3,{fa:.7});['578','752','208','352'].forEach((id,i)=>liftId(id,t,s.t0+.8+i*.1,NB,{h:6,fa:.5}));});
B('Estonia and Latvia have blamed Russia for the incidents,','fm2',0.1,(t,l,s)=>{dim(.08);});
B('accepting that Ukraine has','fm3',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s foreign minister, Andrii Sybiha,','nr2',0.1,(t,l,s)=>{dim(.08);});
B('the drones that entered','nr13',0.1,(t,l,s)=>{dim(.08);});
B('pushed off course by','nr4',0.1,(t,l,s)=>{dim(.08);});
B('And in May, eight Nordic and Baltic foreign ministers','bp11',0.1,(t,l,s)=>{dim(.08);});
B('ministers issued a joint','bp5',0.1,(t,l,s)=>{dim(.08);});
B('Belarusian claims and condemning','bp6',0.1,(t,l,s)=>{dim(.08);});
B('Moscow, of course, tells a different story.','ew3',0.1,(t,l,s)=>{dim(.08);});
S('Russia has suggested that the Baltic states are letting Ukraine use their airspace',[31.5,57.0,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.5});bal(t,s.t0+.2,{fa:.6});pin9([37.62,55.75],'MOSCOW',t,s.t0+.3,RUC,{dy:-55});neon([[37.62,55.75],[26.5,57.0]],t,s.t0+.8,1.4,RUC,{w:5,dash:[14,10]});if(t>s.t0+2.2)tagLbl('"AIRSPACE FOR UKRAINE"',W/2,H-150,'#ff3b2f',A(t,s.t0+2.2,.3));});
B('Kremlin spokesman Dmitry Peskov warned in March','nr6',0.1,(t,l,s)=>{dim(.08);});
B('that Russia would respond','nr3',0.1,(t,l,s)=>{dim(.08);});
B('provided airspace for what','nr12',0.1,(t,l,s)=>{dim(.08);});
B('The foreign ministers of Estonia, Latvia and Lithuania called those claims disinformation.','nr10',0.1,(t,l,s)=>{dim(.08);});
B('and Lithuania called those','nr7',0.1,(t,l,s)=>{dim(.08);});
S('And the tension is not only in the air.',[28.2,59.35,9.2,9.6],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);pin9(P9.nar,'NARVA · BORDER CLOSED 1 DEC',t,s.t0+.6,'#ff3b2f',{dy:55});neon([P9.nar,P9.usl],t,s.t0+1,1.2,'#ffffff',{w:4,dash:[10,8]});},{sx:[[0,'whoosh_long',-20]]});
S('On December 1st, Estonia closed all of its road border crossings',[30,50,4,4],(t,l,s)=>stmt('img_ss_estonia',null,null,'','',t,s,C.cyan,{src:'Al Jazeera · 1 Dec 2026'}));
B('after blaming Moscow for plots','nr11',0.1,(t,l,s)=>{dim(.08);});
B('plots of sabotage and','nr14',0.1,(t,l,s)=>{dim(.08);});
B('The town of Narva, right on that border,','ey3',0.1,(t,l,s)=>{dim(.08);});
B('border, is only a','ey1',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','nr16',0.1,(t,l,s)=>{dim(.08);tag('6 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because there is a real argument on the other side,','ex6',0.1,(t,l,s)=>{dim(.08);});
B('other side, and it','ew4',0.1,(t,l,s)=>{dim(.08);});
B('Every stray drone is a risk.','ew2',0.1,(t,l,s)=>{dim(.08);});
B('A drone that hits a power station chimney','ew7',0.1,(t,l,s)=>{dim(.08);});
B('chimney could just as','rz1',0.1,(t,l,s)=>{dim(.08);});
B('A drone that lands in a Finnish field with a live warhead','rz8',0.1,(t,l,s)=>{dim(.08);});
B('a live warhead could','rz3',0.1,(t,l,s)=>{dim(.08);});
B('And every alarm that shuts down an airport in Vilnius,','bp3',0.1,(t,l,s)=>{dim(.08);});
B('or stops trains in','bp2',0.1,(t,l,s)=>{dim(.08);});
B('war can spill across','bp1',0.1,(t,l,s)=>{dim(.08);});
B('There is also a political cost.','bq2',0.1,(t,l,s)=>{dim(.08);});
B('a political cost. One','bq3',0.1,(t,l,s)=>{dim(.08);});
B('One Baltic government has already fallen','rz9',0.1,(t,l,s)=>{dim(.08);});
B('in the aftermath of','rz12',0.1,(t,l,s)=>{dim(.08);});
B('Lithuania\'s defence minister, Robertas Kaunas,','rz2',0.1,(t,l,s)=>{dim(.08);});
B('warned that crashing drones','bp15',0.1,(t,l,s)=>{dim(.08);});
B('real threat, not a','bp4',0.1,(t,l,s)=>{dim(.08);});
B('And the more often this happens, the easier it becomes for Moscow','nr6',0.1,(t,l,s)=>{dim(.08);});
B('easier it becomes for','nr5',0.1,(t,l,s)=>{dim(.08);});
B('Europe that supporting Ukraine','nr15',0.1,(t,l,s)=>{dim(.08);});
B('But look at who is actually being blamed.','nr7',0.1,(t,l,s)=>{dim(.08);});
B('Not Kyiv.','nr5',3.17,(t,l,s)=>{dim(.08);});
B('The governments closest to the danger keep pointing at Russia,','nr11',0.1,(t,l,s)=>{dim(.08);});
B('and at the jammers','nr14',0.1,(t,l,s)=>{dim(.08);});
B('For now, their message is clear.','nr9',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine has the right to defend itself,','nr10',0.1,(t,l,s)=>{dim(.08);});
B('is responsible for the','nr8',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine, for its part, says it is not aiming anywhere near NATO.','yd3',3.03,(t,l,s)=>{dim(.08);});
B('is not aiming anywhere','yd1',0.1,(t,l,s)=>{dim(.08);});
B('Its drones are sent at Russian targets,','dl1',0.1,(t,l,s)=>{dim(.08);});
B('when they stray, Kyiv','nr1',0.1,(t,l,s)=>{dim(.08);});
B('After the incident in Finland, Ukraine apologised publicly.','ex5',0.1,(t,l,s)=>{dim(.08);});
B('Finland, Ukraine apologised publicly.','bq1',0.1,(t,l,s)=>{dim(.08);});
B('That matters, because the partnership between Ukraine','br1',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine and its Baltic','br5',0.1,(t,l,s)=>{dim(.08);});
B('on trust, and both','br2',0.1,(t,l,s)=>{dim(.08);});
B('And Ukraine is not slowing down.','ak1',0.1,(t,l,s)=>{dim(.08);});
S('On the same night as the latest Ust-Luga strike',[33.0,54.0,4.4,4.7],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[P9.usl,'UST-LUGA'],[P9.vnov,'VELIKY NOVGOROD · AKRON'],[P9.tag,'TAGANROG']].forEach(([p,n],i)=>{if(t>s.t0+.6+i*.7){const [x,y]=pr(p);boom(x,y,t,s.t0+.6+i*.7);}pin9(p,n,t,s.t0+.7+i*.7,'#ffd23c',{dy:-55});});if(t>s.t0+3)tagLbl('NOT A RAID — A SYSTEM',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));});
B('plant in veliky novgorod which','ms3',0.1,(t,l,s)=>{dim(.08);});
S('which produces ammonium nitrate,',[30,50,4,4],(t,l,s)=>stmt('img_ss_meduza',null,null,'','',t,s,C.amber,{src:'Meduza · 11 Dec 2026'}));
B('Days before, Ukraine hit a drone factory in Taganrog','ms1',0.1,(t,l,s)=>{dim(.08);});
B('factory in Taganrog in','yd4',0.1,(t,l,s)=>{dim(.08);});
B('The long-range campaign is not a single raid.','ms10',0.1,(t,l,s)=>{dim(.08);});
B('It is a system.','ms3',2.48,(t,l,s)=>{dim(.08);});
S('Russia, for its part, now has to defend this coast too.',[29.3,59.6,6.4,6.7],(t,l,s)=>{ru(t,s.t0,{fa:.45});usl(t,s.t0+.2);[P9.usl,P9.pri,P9.spb].forEach((p,i)=>{icon3('flagw_radar_dish',p,60,t,s.t0+.5+i*.3);ring9(p,55,t,s.t0+.7+i*.3,RUC,{dash:[10,8]});});if(t>s.t0+1.8)tagLbl('69 DRONES DOWNED · 11 DEC',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));});
B('leningrad region\'s governor reported','ms9',0.1,(t,l,s)=>{dim(.08);});
B('drones shot down over','ms6',0.1,(t,l,s)=>{dim(.08);});
B('But air defence is expensive,','pz1',0.1,(t,l,s)=>{dim(.08);});
B('every system protecting an oil port','pz2',0.1,(t,l,s)=>{dim(.08);});
B('Baltic is a system','pz2',0.1,(t,l,s)=>{dim(.08);});
B('refinery somewhere else, or','pz1',0.1,(t,l,s)=>{dim(.08);});
B('That is the quiet logic behind these strikes.','ms7',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine does not need to destroy Ust-Luga completely.','ms2',0.1,(t,l,s)=>{dim(.08);});
B('to destroy Ust-Luga completely.','nx4',0.1,(t,l,s)=>{dim(.08);});
B('It only needs to make it expensive, unreliable and dangerous to run.','nx7',0.1,(t,l,s)=>{dim(.08);});
B('expensive, unreliable and dangerous','ms5',0.1,(t,l,s)=>{dim(.08);});
B('Every pause in loadings, every damaged tank,','ex3',0.1,(t,l,s)=>{dim(.08);});
B('tank, every rerouted tanker','nx1',0.1,(t,l,s)=>{dim(.08);});
B('money that keeps Russia\'s','ms4',0.1,(t,l,s)=>{dim(.08);});
S('So where does this leave us?',[28.0,57.5,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});bal(t,s.t0+.2);neon(RT43,t,s.t0+.4,2,'#ffd23c',{w:6});usl(t,s.t0+.3);ring9([27.0,58.0],260,t,s.t0+2.4,'#3d8bff',{dash:[18,12]});});
B('Ust-Luga has now been hit again and again in less than a year.','po6',0.1,(t,l,s)=>{dim(.08);tag('7 · WHERE THIS LEAVES US',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('and again in less','ms8',0.1,(t,l,s)=>{dim(.08);});
B('Each strike costs Russia money,','br4',0.1,(t,l,s)=>{dim(.08);});
B('spread its air defences','bp14',0.1,(t,l,s)=>{dim(.08);});
B('even its most distant','bp13',0.1,(t,l,s)=>{dim(.08);});
B('At the same time, the route to those targets runs right along NATO\'s border.','po7',0.1,(t,l,s)=>{dim(.08);});
B('those targets runs right','bp8',0.1,(t,l,s)=>{dim(.08);});
B('Every strike carries a small chance that a drone ends up','pr1',0.1,(t,l,s)=>{dim(.08);});
B('drone ends up in','bp9',0.1,(t,l,s)=>{dim(.08);});
B('So far, those countries have stood with Ukraine.','po5',0.1,(t,l,s)=>{dim(.08);});
B('But each incident tests their patience, and their air defences.','po4',0.1,(t,l,s)=>{dim(.08);});
B('patience, and their air','br3',0.1,(t,l,s)=>{dim(.08);});
B('And there is one more thing to watch.','nx4',2.92,(t,l,s)=>{dim(.08);});
B('Russia has spent the past year insisting','po1',0.1,(t,l,s)=>{dim(.08);});
B('that the Baltic states','uf3',0.1,(t,l,s)=>{dim(.08);});
B('If Moscow ever decides to act on that claim,','nr12',0.1,(t,l,s)=>{dim(.08);});
B('on that claim, a','nr2',0.1,(t,l,s)=>{dim(.08);});
B('over Estonia could become','nr13',0.1,(t,l,s)=>{dim(.08);});
S('So here is the question.',[27.4,58.9,6.0,6.3],(t,l,s)=>{bal(t,s.t0,{fa:.65});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez,P9.var].forEach((p,i)=>ring9(p,55,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));});
B('Should NATO\'s Baltic members keep backing Ukraine\'s long-range strikes,','po3',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s long-range strikes, even','bp16',0.1,(t,l,s)=>{dim(.08);});
B('fly so close to','nr4',0.1,(t,l,s)=>{dim(.08);});
B('Or is it only a matter of time before one of them lands somewhere','nr3',0.1,(t,l,s)=>{dim(.08);});
B('one of them lands','rz7',0.1,(t,l,s)=>{dim(.08);});
B('Tell us what you think in the comments.','pq6',0.1,(t,l,s)=>{dim(.08);});
B('And if you want to see what happens next, subscribe to Terrafile,','uf1',0.1,(t,l,s)=>{dim(.08);});
B('happens next, subscribe to','po9',0.1,(t,l,s)=>{dim(.08);});
B('notifications, so you don\'t','po2',0.1,(t,l,s)=>{dim(.08);});
