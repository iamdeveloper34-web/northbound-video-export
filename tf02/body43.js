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
S('Then came the part he could not hide.',[29.5,59.4,6.6,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0+.2,{fa:.45});usl(t,s.t0+.4);if(t>s.t0+1.2){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+1.2);}pin9(P9.spb,'ST PETERSBURG',t,s.t0+.6,'#ffffff',{dy:-55});},{sx:[[0,'whoosh_long',-20]]});
S('So two questions hang over the Gulf of Finland tonight.',[27.0,59.6,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.55});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez].forEach((p,i)=>ring9(p,50,t,s.t0+1+i*.3,'#ff3b2f',{w:5}));});
S('kilometres to hit this one',[30,52,4,4],X);
S('Ust-Luga sits on the Gulf of Finland',[29.0,55.0,4.6,5.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});bal(t,s.t0+.2);usl(t,s.t0+.5);neon([P9.kyiv,[31,55],P9.usl],t,s.t0+.8,1.8,'#ffffff',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('1,000+ KM FROM UKRAINE',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));});
S('And it sits about thirty kilometres from the border of Estonia',[28.1,59.5,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId('233',t,s.t0+.1,NB,{h:8,fa:.65});usl(t,s.t0+.2);neon([P9.usl,[28.04,59.45]],t,s.t0+.8,1,'#ffffff',{w:5,dash:[12,8]});pin9(P9.nar,'NARVA · ESTONIA',t,s.t0+1.2,NB,{dy:55});if(t>s.t0+1.6)tagLbl('~30 KM TO NATO',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
S('ukraine\'s general staff confirmed it',[30,52,4,4],X);
S('Over the past nine months, Ukraine has come back',[30.0,56.4,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});bal(t,s.t0+.1,{fa:.5});neon(RT43,t,s.t0+.4,2.6,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.6,4.2,'#ffd23c',{L:55});usl(t,s.t0+.3);});
S('sending drones further than almost',[30,52,4,4],X);
// ---- WHAT IT IS ----
S('But in 2025, about one point one five million barrels',[28.9,59.9,7.6,8.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.45});usl(t,s.t0+.2);mover('flagw_tanker',[P9.usl,[27.5,59.85],[25.5,59.75],[23.5,59.6]],t,s.t0+.6,5,'#ffd23c',{L:70});if(t>s.t0+1.2)tagLbl('~1.15M BARRELS / DAY (2025)',W/2,H-150,'#ffd23c',A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('through it every day that',[30,52,4,4],X);
S('Together with Primorsk, a little further along the same coast',[33.0,53.0,3.9,4.2],(t,l,s)=>{ru(t,s.t0,{fa:.5});[[P9.usl,'UST-LUGA · 20%'],[P9.pri,'PRIMORSK · 22%'],[P9.nvr,'NOVOROSSIYSK · 17%']].forEach(([p,n],i)=>{icon3('flagw_refinery',p,70,t,s.t0+.4+i*.4);pin9(p,n,t,s.t0+.4+i*.4,'#ffd23c',{dy:-55,dx:i==1?120:0});});if(t>s.t0+2)tagLbl('~60% OF SEABORNE CRUDE (APR 2026)',W/2,H-150,'#ffd23c',A(t,s.t0+2,.3));});
S('most of the oil that',[30,52,4,4],X);
// ---- STRIKES ----
S('Ukraine first went after the Baltic ports in a big way in March 2026.',[28.7,59.95,8.0,8.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});usl(t,s.t0);icon3('flagw_refinery',P9.pri,80,t,s.t0+.2,{lab:'PRIMORSK',col:'#ffd23c'});['22','25','27','29','31'].forEach((d,i)=>{if(t>s.t0+.8+i*.6){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+.8+i*.6);tagLbl(d+' MAR',W/2-400+i*200,H-150,'#ffd23c',A(t,s.t0+.8+i*.6,.3));}});},{sx:[[0,'whoosh_long',-20]]});
S('russian authorities said ust luga',[30,52,4,4],X);
S('Tanker departures dropped from sixteen or seventeen a week to just two.',[27.0,59.8,7.0,7.3],(t,l,s)=>{bg(.82);bars9([['BEFORE',17,'#3d8bff'],['SPRING 2026',2,'#ff3b2f']],t,s.t0,W/2-260,H-260,{bw:220,hmax:420});txt('TANKER DEPARTURES PER WEEK',W/2,140,{size:50,align:'center',weight:800});});
S('The same researchers estimated',[28.3,59.7,8.2,8.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});usl(t,s.t0);if(t>s.t0+.4)txt('$1.76 BILLION',W/2,H/2-40,{size:130,weight:800,color:'#ff3b2f',align:'center',a:A(t,s.t0+.4,.3)});if(t>s.t0+.9)tagLbl('LOST EXPORT REVENUE · MAR–APR 2026 (KSE)',W/2,H-150,'#ffd23c',A(t,s.t0+.9,.3));});
S('lost oil export revenue not',[30,52,4,4],X);
S('The Novatek terminal was hit again on August 14th.',[28.32,59.68,10.0,10.4],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[['14 AUG',0],['EARLY SEP',1]].forEach(([n,i])=>{if(t>s.t0+.6+i*1.6){const [x,y]=pr([28.31+i*.03,59.68]);boom(x,y,t,s.t0+.6+i*1.6);tagLbl(n,W/2-160+i*320,H-150,'#ffd23c',A(t,s.t0+.6+i*1.6,.3));}});});
S('military intelligence said it had',[30,52,4,4],X);
S('And on the night of November 11th came one of the heaviest strikes yet.',[28.32,59.68,10.6,11.0],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[[28.30,59.69],[28.34,59.675],[28.31,59.67],[28.33,59.69],[28.35,59.68]].forEach((p,i)=>{if(t>s.t0+1+i*.5){const [x,y]=pr(p);boom(x,y,t,s.t0+1+i*.5);}});if(t>s.t0+3.6)tagLbl('5 TANKS · 150,000 M³ · LOADING BERTH',W/2,H-150,'#ff3b2f',A(t,s.t0+3.6,.3));});
S('said its forces hit five',[30,52,4,4],X);
// ---- THE RT43 / NATO ----
S('To reach Ust-Luga from Ukraine, drones have to fly north',[28.5,56.0,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});liftId('112',t,s.t0+.1,'#ffffff',{h:6,fa:.4});bal(t,s.t0+.2);neon(RT43,t,s.t0+.6,3,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.8,4.5,'#ffd23c',{L:55});},{sx:[[0,'whoosh_long',-20]]});
S('western border on one side',[30,52,4,4],X);
S('And Russia has filled that border region with electronic warfare.',[28.6,57.5,5.6,5.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0);[[29.3,58.4],[29.6,57.4],[30.2,56.3],[28.9,59.2]].forEach((p,i)=>{icon3('flagw_jammer',p,70,t,s.t0+.4+i*.3);ring9(p,70,t,s.t0+.6+i*.3,'#ff3b2f',{dash:[10,8]});});});
S('and push drones off course',[30,52,4,4],X);
S('Imagine a drone that has been flying for hours',[27.8,57.6,5.8,6.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0);mover('flagw_drone',[[30.5,56.0],[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+.4,6,'#ff3b2f',{L:55});neon([[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+2.2,3,'#ff3b2f',{w:5,dash:[12,8]});});
S('its navigation signal is jammed',[30,52,4,4],X);
S('In March, a Ukrainian drone crashed in Lithuania.',[25.8,57.0,5.4,5.7],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.var,'LITHUANIA · 23 MAR',0],[[27.0,55.9],'LATVIA · 25 MAR',1],[P9.auv,'ESTONIA · AUVERE · 25 MAR',2]].forEach(([p,n,i])=>{if(t>s.t0+.5+i*1.1){const [x,y]=pr(p);boom(x,y,t,s.t0+.5+i*1.1);}pin9(p,n,t,s.t0+.6+i*1.1,'#ff3b2f',{dy:-55});});},{sx:[[0,'whoosh_long',-20]]});
S('estonia one of them hit',[30,52,4,4],X);
S('On March 29th, two drones fell near Kouvola in Finland.',[27.4,60.3,6.8,7.2],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,60.0],[27.8,60.5],P9.kou],t,s.t0+.3,2,'#ff3b2f',{L:55});pin9(P9.kou,'KOUVOLA · LIVE WARHEAD',t,s.t0+2.4,'#ff3b2f',{dy:-55});});
S('model police later said it',[30,52,4,4],X);
S('A stray drone exploded at an oil storage facility in Rēzekne',[27.3,56.6,7.4,7.8],(t,l,s)=>{liftId('428',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,56.8],P9.rez],t,s.t0+.3,1.8,'#ff3b2f',{L:55});if(t>s.t0+2.1){const [x,y]=pr(P9.rez);boom(x,y,t,s.t0+2.1);}pin9(P9.rez,'RĒZEKNE · 7 MAY',t,s.t0+2.3,'#ff3b2f',{dy:-55});});
S('empty tanks latvia\'s defence minister',[30,52,4,4],X);
S('Twelve days later, on May 19th, a Romanian F-16',[27.2,59.0,7.0,7.4],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[28.4,58.8],P9.kabl],t,s.t0+.3,2.4,'#ff3b2f',{L:55});mover('flagw_fighter_jet',[[24.5,59.4],[26.6,59.25],P9.kabl],t,s.t0+.6,2.1,'#3d8bff',{L:70});if(t>s.t0+2.8){const [x,y]=pr(P9.kabl);boom(x,y,t,s.t0+2.8);}if(t>s.t0+3.1)tagLbl('FIRST NATO SHOOT-DOWN OVER ESTONIA',W/2,H-150,'#3d8bff',A(t,s.t0+3.1,.3));});
S('shot down a suspected ukrainian',[30,52,4,4],X);
S('In June, a French Rafale shot down a drone over Latvia',[26.6,56.4,6.0,6.3],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.ber,'JUNE · RAFALE'],[P9.rug,'AUG · EUROFIGHTER']].forEach(([p,n],i)=>{mover('flagw_fighter_jet',[[23.5,56.8+i*.3],p],t,s.t0+.4+i*1.4,1.6,'#3d8bff',{L:65});if(t>s.t0+2+i*1.4){const [x,y]=pr(p);boom(x,y,t,s.t0+2+i*1.4);}pin9(p,n,t,s.t0+2.1+i*1.4,'#3d8bff',{dy:-55});});});
S('by electronic warfare in august',[30,52,4,4],X);
S('During the Ust-Luga strike, air raid alerts went off',[26.0,57.2,5.4,5.7],(t,l,s)=>{bal(t,s.t0,{fa:.7});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.vil,P9.kau,[24.1,56.95],[24.75,59.44]].forEach((p,i)=>ring9(p,60,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));pin9(P9.vil,'VILNIUS ✈ CLOSED',t,s.t0+2,'#ff3b2f',{dy:-55});pin9(P9.kau,'KAUNAS ✈ CLOSED',t,s.t0+2.3,'#ff3b2f',{dy:55});},{sx:[[0,'whoosh_long',-20]]});
S('lithuania temporarily closed the airports',[30,52,4,4],X);
S('Ten days after that, a Russian cargo ship called Sparta II',[26.6,60.0,7.2,7.6],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});liftId('233',t,s.t0,NB,{h:8,fa:.5});ru(t,s.t0,{fa:.4});mover('flagw_cargo_ship',[[28.0,60.1],[26.6,60.2],P9.lov],t,s.t0+.3,3,'#ffd23c',{L:70});if(t>s.t0+3.2){const [x,y]=pr(P9.lov);boom(x,y,t,s.t0+3.2);}pin9(P9.lov,'SPARTA II · NEAR LOVIISA',t,s.t0+3.4,'#ff3b2f',{dy:-55});});
S('drifted into finnish waters finland\'s',[30,52,4,4],X);
// ---- REACTIONS ----
S('So far, NATO\'s eastern members have not turned against Ukraine.',[22,58,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.6});bal(t,s.t0+.3,{fa:.7});['578','752','208','352'].forEach((id,i)=>liftId(id,t,s.t0+.8+i*.1,NB,{h:6,fa:.5}));});
S('for the incidents while accepting',[30,52,4,4],X);
S('Russia has suggested that the Baltic states are letting Ukraine use their airspace',[31.5,57.0,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.5});bal(t,s.t0+.2,{fa:.6});pin9([37.62,55.75],'MOSCOW',t,s.t0+.3,RUC,{dy:-55});neon([[37.62,55.75],[26.5,57.0]],t,s.t0+.8,1.4,RUC,{w:5,dash:[14,10]});if(t>s.t0+2.2)tagLbl('"AIRSPACE FOR UKRAINE"',W/2,H-150,'#ff3b2f',A(t,s.t0+2.2,.3));});
S('kremlin spokesman dmitry peskov warned',[30,52,4,4],X);
S('And the tension is not only in the air.',[28.2,59.35,9.2,9.6],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);pin9(P9.nar,'NARVA · BORDER CLOSED 1 DEC',t,s.t0+.6,'#ff3b2f',{dy:55});neon([P9.nar,P9.usl],t,s.t0+1,1.2,'#ffffff',{w:4,dash:[10,8]});},{sx:[[0,'whoosh_long',-20]]});
S('for at least six months',[30,52,4,4],X);
S('On the same night as the latest Ust-Luga strike',[33.0,54.0,4.4,4.7],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[P9.usl,'UST-LUGA'],[P9.vnov,'VELIKY NOVGOROD · AKRON'],[P9.tag,'TAGANROG']].forEach(([p,n],i)=>{if(t>s.t0+.6+i*.7){const [x,y]=pr(p);boom(x,y,t,s.t0+.6+i*.7);}pin9(p,n,t,s.t0+.7+i*.7,'#ffd23c',{dy:-55});});if(t>s.t0+3)tagLbl('NOT A RAID — A SYSTEM',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));});
S('plant in veliky novgorod which',[30,52,4,4],X);
S('Russia, for its part, now has to defend this coast too.',[29.3,59.6,6.4,6.7],(t,l,s)=>{ru(t,s.t0,{fa:.45});usl(t,s.t0+.2);[P9.usl,P9.pri,P9.spb].forEach((p,i)=>{icon3('flagw_radar_dish',p,60,t,s.t0+.5+i*.3);ring9(p,55,t,s.t0+.7+i*.3,RUC,{dash:[10,8]});});if(t>s.t0+1.8)tagLbl('69 DRONES DOWNED · 11 DEC',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));});
S('region\'s governor reported sixty nine',[30,52,4,4],X);
S('So where does this leave us?',[28.0,57.5,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});bal(t,s.t0+.2);neon(RT43,t,s.t0+.4,2,'#ffd23c',{w:6});usl(t,s.t0+.3);ring9([27.0,58.0],260,t,s.t0+2.4,'#3d8bff',{dash:[18,12]});});
S('each strike costs russia money',[30,52,4,4],X);
S('So here is the question.',[27.4,58.9,6.0,6.3],(t,l,s)=>{bal(t,s.t0,{fa:.65});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez,P9.var].forEach((p,i)=>ring9(p,55,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));});
S('when the drones fly so',[30,52,4,4],X);
