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
// ======================= TF03 MAPS · ZAPORIZHZHIA NPP =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{zn:[34.585,47.511],en:[34.656,47.499],nik:[34.40,47.57],fer:[34.36,47.64],dnp:[35.05,47.80],kak:[33.37,46.78],zap:[35.14,47.84],kyiv:[30.52,50.45],khm:[26.65,50.30],riv:[25.89,51.33],sun:[31.22,47.81],chn:[30.10,51.39],vie:[16.37,48.21],mel:[35.37,46.85],ros:[39.70,47.23],was:[-77.04,38.90],mos:[37.62,55.75],pond:[34.615,47.492]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.5,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.45,lw:3});}
const FRONT=[[33.2,46.72],[33.6,46.9],[33.95,47.15],[34.3,47.45],[34.55,47.535],[34.85,47.6],[35.1,47.72],[35.3,47.85]];
const L10=[[34.18,47.78],[34.30,47.86],[34.45,47.92],[34.62,47.94],[34.80,47.92],[34.98,47.86],[35.12,47.76],[35.20,47.62],[34.95,47.30],[34.40,47.28]];
function front(t,t0){neon(FRONT,t,t0,1.6,RUC,{w:4,dash:[14,10]});}
function zn(t,t0,lab){icon3('flagw_reactor',P9.zn,90,t,t0,{lab:lab||'ZAPORIZHZHIA NPP',col:'#ffd23c'});}
function lines10(t,t0,cut0,gap,keep){L10.forEach((e,i)=>{const tc=cut0+i*gap;if(keep!=null&&i===keep){neon([P9.zn,e],t,t0+i*.08,.6,'#ffd23c',{w:5});return;}if(cut0<0||t<t0+tc)neon([P9.zn,e],t,t0+i*.08,.6,i<4?'#9ff0ff':'#ffd23c',{w:4});else if(t<t0+tc+1.2){const m=[(P9.zn[0]+e[0])/2,(P9.zn[1]+e[1])/2];const [x,y]=pr(m);boom(x,y,t,t0+tc);}});}
const X=(t,l,s)=>{dim(0);};
// ---- COLD OPEN ----
// ---- WHAT IT IS ----
// ---- LINES ----
// ---- OTHER PLANTS ----
// ---- OWNERSHIP ----
// ---- EXTRA MAPS ----

Object.assign(V,{zr1:['foot/tf03/zr1.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zr7:['foot/tf03/zr7.mp4','Zaporizhzhia NPP (2024) · Rosatom'],dg1:['foot/tf03/dg1.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dg4:['foot/tf03/dg4.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dg3:['foot/tf03/dg3.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dk1:['foot/tf03/dk1.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dk4:['foot/tf03/dk4.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],es1:['foot/tf03/es1.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],es5:['foot/tf03/es5.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],ew1:['foot/tf03/ew1.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ew5:['foot/tf03/ew5.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],dg2:['foot/tf03/dg2.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],ex2:['foot/tf03/ex2.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],zd1:['foot/tf03/zd1.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],ex5:['foot/tf03/ex5.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ln3:['foot/tf03/ln3.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],zr10:['foot/tf03/zr10.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zr4:['foot/tf03/zr4.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zr9:['foot/tf03/zr9.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zr2:['foot/tf03/zr2.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zs1:['foot/tf03/zs1.mp4','Zaporizhzhia NPP, Feb 2024 · IAEA'],zs3:['foot/tf03/zs3.mp4','Zaporizhzhia NPP, Feb 2024 · IAEA'],ln1:['foot/tf03/ln1.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],ln6:['foot/tf03/ln6.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],zr8:['foot/tf03/zr8.mp4','Zaporizhzhia NPP (2024) · Rosatom'],ex7:['foot/tf03/ex7.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ew4:['foot/tf03/ew4.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],uv1:['foot/tf03/uv1.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],uv3:['foot/tf03/uv3.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],uv4:['foot/tf03/uv4.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],ze1:['foot/tf03/ze1.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],uv2:['foot/tf03/uv2.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],ze2:['foot/tf03/ze2.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],uv5:['foot/tf03/uv5.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],uq2:['foot/tf03/uq2.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],zq16:['foot/tf03/zq16.mp4','Zaporizhzhia NPP (2024) · Rosatom'],uq3:['foot/tf03/uq3.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],zc1:['foot/tf03/zc1.mp4','Zaporizhzhia NPP cooling tower, Sep 2024 · IAEA'],pg2:['foot/tf03/pg2.mp4','Zaporizhzhia NPP, June 2023 · IAEA'],ut3:['foot/tf03/ut3.mp4','ZNPP turbine hall, 2019 (archive) · UTEM'],ln4:['foot/tf03/ln4.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],hs5:['foot/tf03/hs5.mp4','Enerhodar & ZNPP, March 2022 · Energoatom'],hs3:['foot/tf03/hs3.mp4','Enerhodar & ZNPP, March 2022 · Energoatom'],hs6:['foot/tf03/hs6.mp4','Enerhodar & ZNPP, March 2022 · Energoatom'],hs8:['foot/tf03/hs8.mp4','Enerhodar & ZNPP, March 2022 · Energoatom'],pf3:['foot/tf03/pf3.mp4','IAEA team at Zaporizhzhia NPP (archive) · IAEA'],ht2:['foot/tf03/ht2.mp4','Zaporizhzhia NPP · Energoatom'],ht3:['foot/tf03/ht3.mp4','Zaporizhzhia NPP · Energoatom'],ht6:['foot/tf03/ht6.mp4','Zaporizhzhia NPP · Energoatom'],zq7:['foot/tf03/zq7.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zq2:['foot/tf03/zq2.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zq10:['foot/tf03/zq10.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zq18:['foot/tf03/zq18.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zq17:['foot/tf03/zq17.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zq6:['foot/tf03/zq6.mp4','Zaporizhzhia NPP (2024) · Rosatom'],pg4:['foot/tf03/pg4.mp4','Zaporizhzhia NPP, June 2023 · IAEA'],cr1:['foot/tf03/cr1.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],cr2:['foot/tf03/cr2.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],zc3:['foot/tf03/zc3.mp4','Zaporizhzhia NPP cooling tower, Sep 2024 · IAEA'],zc2:['foot/tf03/zc2.mp4','Zaporizhzhia NPP cooling tower, Sep 2024 · IAEA'],kr3:['foot/tf03/kr3.mp4','Drained Kakhovka reservoir, Aug 2023 · Andriy Yermak (Telegram)'],kr2:['foot/tf03/kr2.mp4','Drained Kakhovka reservoir, Aug 2023 · Andriy Yermak (Telegram)'],kr1:['foot/tf03/kr1.mp4','Drained Kakhovka reservoir, Aug 2023 · Andriy Yermak (Telegram)'],zs2:['foot/tf03/zs2.mp4','Zaporizhzhia NPP, Feb 2024 · IAEA'],cq3:['foot/tf03/cq3.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],dk2:['foot/tf03/dk2.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dk5:['foot/tf03/dk5.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dk3:['foot/tf03/dk3.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],pg1:['foot/tf03/pg1.mp4','Zaporizhzhia NPP, June 2023 · IAEA'],pg5:['foot/tf03/pg5.mp4','Zaporizhzhia NPP, June 2023 · IAEA'],ln2:['foot/tf03/ln2.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],kn2:['foot/tf03/kn2.mp4','ZNPP seen from Nikopol, Aug 2024 · Yevhen Yevtushenko (Telegram)'],kn1:['foot/tf03/kn1.mp4','ZNPP seen from Nikopol, Aug 2024 · Yevhen Yevtushenko (Telegram)'],ld2:['foot/tf03/ld2.mp4','Damaged substation, Sumy region, 2022 (illustrative) · Ukrenergo'],kv1:['foot/tf03/kv1.mp4','Nikopol, shelling from across the river, July 2022 · Yevhen Yevtushenko (Telegram)'],ls1:['foot/tf03/ls1.mp4','Substation repairs, Nov 2024 (illustrative) · Ukrenergo'],ls2:['foot/tf03/ls2.mp4','Substation repairs, Nov 2024 (illustrative) · Ukrenergo'],ls3:['foot/tf03/ls3.mp4','Substation repairs, Nov 2024 (illustrative) · Ukrenergo'],kf1:['foot/tf03/kf1.mp4','Flooding after Kakhovka dam breach, June 2023 · lachentyt (Telegram)'],kf3:['foot/tf03/kf3.mp4','Flooding after Kakhovka dam breach, June 2023 · lachentyt (Telegram)'],kd1:['foot/tf03/kd1.mp4','Kakhovka dam, June 2023 · lachentyt (Telegram)'],kd2:['foot/tf03/kd2.mp4','Kakhovka dam, June 2023 · lachentyt (Telegram)'],hg1:['foot/tf03/hg1.mp4','Zaporizhzhia NPP · Energoatom'],kn3:['foot/tf03/kn3.mp4','ZNPP seen from Nikopol, Aug 2024 · Yevhen Yevtushenko (Telegram)'],ln7:['foot/tf03/ln7.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],gr1:['foot/tf03/gr1.mp4','Rafael Grossi, Vienna, 18 Nov 2026 · IAEA'],gr2:['foot/tf03/gr2.mp4','Rafael Grossi, Vienna, 18 Nov 2026 · IAEA'],kv2:['foot/tf03/kv2.mp4','Nikopol, shelling from across the river, July 2022 · Yevhen Yevtushenko (Telegram)'],lq8:['foot/tf03/lq8.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq6:['foot/tf03/lq6.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq3:['foot/tf03/lq3.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq4:['foot/tf03/lq4.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq11:['foot/tf03/lq11.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq7:['foot/tf03/lq7.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],hc1:['foot/tf03/hc1.mp4','Power line works · Energoatom'],lq1:['foot/tf03/lq1.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],ls4:['foot/tf03/ls4.mp4','Substation repairs, Nov 2024 (illustrative) · Ukrenergo'],lq9:['foot/tf03/lq9.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq5:['foot/tf03/lq5.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lq2:['foot/tf03/lq2.mp4','750 kV line, Ukraine (illustrative) · Ukrenergo'],lw8:['foot/tf03/lw8.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw9:['foot/tf03/lw9.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw2:['foot/tf03/lw2.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw6:['foot/tf03/lw6.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw13:['foot/tf03/lw13.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw3:['foot/tf03/lw3.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],an4:['foot/tf03/an4.mp4','NASAMS air defence, Nov 2026 · Air Command Center'],an1:['foot/tf03/an1.mp4','NASAMS air defence, Nov 2026 · Air Command Center'],an3:['foot/tf03/an3.mp4','NASAMS air defence, Nov 2026 · Air Command Center'],an2:['foot/tf03/an2.mp4','NASAMS air defence, Nov 2026 · Air Command Center'],dk6:['foot/tf03/dk6.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dq6:['foot/tf03/dq6.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],es2:['foot/tf03/es2.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],ad1:['foot/tf03/ad1.mp4','Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine'],ad2:['foot/tf03/ad2.mp4','Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine'],dq5:['foot/tf03/dq5.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dq8:['foot/tf03/dq8.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],ad4:['foot/tf03/ad4.mp4','Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine'],ad3:['foot/tf03/ad3.mp4','Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine'],ad5:['foot/tf03/ad5.mp4','Ukrainian air defence at night, Feb 2026 · General Staff of Ukraine'],cq2:['foot/tf03/cq2.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],cr3:['foot/tf03/cr3.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],dq1:['foot/tf03/dq1.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gq5:['foot/tf03/gq5.mp4','South Ukraine NPP (illustrative) · Energoatom'],gq1:['foot/tf03/gq1.mp4','South Ukraine NPP (illustrative) · Energoatom'],gq3:['foot/tf03/gq3.mp4','South Ukraine NPP (illustrative) · Energoatom'],dq10:['foot/tf03/dq10.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dq2:['foot/tf03/dq2.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],zq8:['foot/tf03/zq8.mp4','Zaporizhzhia NPP (2024) · Rosatom'],cq8:['foot/tf03/cq8.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],zq1:['foot/tf03/zq1.mp4','Zaporizhzhia NPP (2024) · Rosatom'],gq4:['foot/tf03/gq4.mp4','South Ukraine NPP (illustrative) · Energoatom'],dq9:['foot/tf03/dq9.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],zq9:['foot/tf03/zq9.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zw5:['foot/tf03/zw5.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zw9:['foot/tf03/zw9.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zw11:['foot/tf03/zw11.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zw12:['foot/tf03/zw12.mp4','Zaporizhzhia NPP (2024) · Rosatom'],lw21:['foot/tf03/lw21.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],zw7:['foot/tf03/zw7.mp4','Zaporizhzhia NPP (2024) · Rosatom'],pe5:['foot/tf03/pe5.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],lw12:['foot/tf03/lw12.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],ew3:['foot/tf03/ew3.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ew2:['foot/tf03/ew2.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ew7:['foot/tf03/ew7.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ew6:['foot/tf03/ew6.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ex10:['foot/tf03/ex10.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ex9:['foot/tf03/ex9.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],es3:['foot/tf03/es3.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],ex11:['foot/tf03/ex11.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],es4:['foot/tf03/es4.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],es6:['foot/tf03/es6.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],ex3:['foot/tf03/ex3.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ex1:['foot/tf03/ex1.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ex8:['foot/tf03/ex8.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],dq4:['foot/tf03/dq4.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw10:['foot/tf03/dw10.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw6:['foot/tf03/dw6.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw7:['foot/tf03/dw7.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw4:['foot/tf03/dw4.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw3:['foot/tf03/dw3.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],dw11:['foot/tf03/dw11.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gw4:['foot/tf03/gw4.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dw1:['foot/tf03/dw1.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gw3:['foot/tf03/gw3.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dw2:['foot/tf03/dw2.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gw1:['foot/tf03/gw1.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],ch4:['foot/tf03/ch4.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv13:['foot/tf03/cv13.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv3:['foot/tf03/cv3.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv2:['foot/tf03/cv2.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv6:['foot/tf03/cv6.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv16:['foot/tf03/cv16.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv10:['foot/tf03/cv10.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv14:['foot/tf03/cv14.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv11:['foot/tf03/cv11.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv4:['foot/tf03/cv4.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv5:['foot/tf03/cv5.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv7:['foot/tf03/cv7.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv9:['foot/tf03/cv9.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],cv15:['foot/tf03/cv15.mp4','Chornobyl New Safe Confinement (archive, 2025) · Chornobyl NPP'],uq1:['foot/tf03/uq1.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],ut2:['foot/tf03/ut2.mp4','ZNPP turbine hall, 2019 (archive) · UTEM'],um3:['foot/tf03/um3.mp4','ZNPP, 2018 (archive) · Media Centre Enerhodar'],uq5:['foot/tf03/uq5.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],ut4:['foot/tf03/ut4.mp4','ZNPP turbine hall, 2019 (archive) · UTEM'],uq4:['foot/tf03/uq4.mp4','ZNPP Unit 1 turbine hall, 2015 (archive) · Vira Vovchuk (YouTube)'],um2:['foot/tf03/um2.mp4','ZNPP, 2018 (archive) · Media Centre Enerhodar'],zw10:['foot/tf03/zw10.mp4','Zaporizhzhia NPP (2024) · Rosatom'],zx2:['foot/tf03/zx2.mp4','Zaporizhzhia NPP, 2026 · Rosatom TV'],zx3:['foot/tf03/zx3.mp4','Zaporizhzhia NPP, 2026 · Rosatom TV'],zw8:['foot/tf03/zw8.mp4','Zaporizhzhia NPP (2024) · Rosatom'],pe4:['foot/tf03/pe4.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],zx1:['foot/tf03/zx1.mp4','Zaporizhzhia NPP, 2026 · Rosatom TV'],pe6:['foot/tf03/pe6.mp4','Zaporizhzhia NPP, 1 Sep 2022 · IAEA'],lk1:['foot/tf03/lk1.mp4','Alexei Likhachev, Dec 2026 · Rosatom TV'],zw1:['foot/tf03/zw1.mp4','Zaporizhzhia NPP (2024) · Rosatom'],cn1:['foot/tf03/cn1.mp4','Yuriy Chernichuk, ZNPP director (2024) · Rosatom'],lw10:['foot/tf03/lw10.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw5:['foot/tf03/lw5.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lv1:['foot/tf03/lv1.mp4','Karoline Leavitt, 19 Mar 2025 · The White House'],lv2:['foot/tf03/lv2.mp4','Karoline Leavitt, 19 Mar 2025 · The White House'],hs9:['foot/tf03/hs9.mp4','Enerhodar & ZNPP, March 2022 · Energoatom'],lw14:['foot/tf03/lw14.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],lw1:['foot/tf03/lw1.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],zk1:['foot/tf03/zk1.mp4','Volodymyr Zelensky, 26 Apr 2026 · Office of the President of Ukraine'],lw7:['foot/tf03/lw7.mp4','Power line crews, Ukraine (illustrative) · Ukrenergo'],ex4:['foot/tf03/ex4.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ex6:['foot/tf03/ex6.mp4','Enerhodar, winter 2021 (archive) · ANDRUHA SMILE (YouTube)'],ey3:['foot/tf03/ey3.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],ey1:['foot/tf03/ey1.mp4','Enerhodar, winter 2018 (archive) · Media Centre Enerhodar'],gq2:['foot/tf03/gq2.mp4','South Ukraine NPP (illustrative) · Energoatom'],cq1:['foot/tf03/cq1.mp4','NPP control room simulator, Khmelnytskyi (illustrative) · Energoatom'],dw13:['foot/tf03/dw13.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gw8:['foot/tf03/gw8.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dw8:['foot/tf03/dw8.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom'],gw5:['foot/tf03/gw5.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],gw2:['foot/tf03/gw2.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],gw6:['foot/tf03/gw6.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],gw7:['foot/tf03/gw7.mp4','Emergency diesel generators, South Ukraine NPP (illustrative) · Energoatom'],dw12:['foot/tf03/dw12.mp4','Diesel generator hall, Kalinin NPP (illustrative) · Rosenergoatom']});
S('At five twenty-eight in the morning on November 25th',[34.5,47.58,10.0,10.4],(t,l,s)=>{zn(t,s.t0);front(t,s.t0+.2);const on=t<s.t0+2.6||(t>s.t0+2.8&&t<s.t0+2.95);if(on)neon([P9.zn,[34.45,47.55],P9.fer],t,s.t0+.3,1,'#ffd23c',{w:6});else if(t<s.t0+4){const [x,y]=pr([34.45,47.55]);boom(x,y,t,s.t0+2.6);}pin9(P9.fer,'330 kV FEROSPLAVNA-1',t,s.t0+.8,'#ffffff',{dy:-55});if(t>s.t0+2.7)tagLbl('05:28 · 25 NOV · LAST LINE DOWN',W/2,H-150,'#ff3b2f',A(t,s.t0+2.7,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Inside the largest nuclear power plant in Europe, the lights flickered.','zr1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('plant in Europe, the','zr7',0.1,(t,l,s)=>{dim(.08);});
B('Somewhere below, four emergency diesel engines coughed into life','dg1',0.1,(t,l,s)=>{dim(.08);});
B('diesel engines coughed into','dg4',0.1,(t,l,s)=>{dim(.08);});
B('life, one after another,','dg3',0.1,(t,l,s)=>{dim(.08);});
B('and the whole site began to run on fuel oil','dk1',0.1,(t,l,s)=>{dim(.08);});
B('to run on fuel','dk4',0.1,(t,l,s)=>{dim(.08);});
B('Outside, the temperature was falling toward minus seven.','es1',0.1,(t,l,s)=>{dim(.08);});
B('falling toward minus seven.','es5',0.1,(t,l,s)=>{dim(.08);});
B('Within hours, the staff were told to switch off the heating.','ew1',0.1,(t,l,s)=>{dim(.08);});
B('told to switch off','ew5',0.1,(t,l,s)=>{dim(.08);});
B('Not because anything had broken','dg2',0.1,(t,l,s)=>{dim(.08);});
B('every litre of diesel','ex2',0.1,(t,l,s)=>{dim(.08);});
B('for the pumps that keep nuclear fuel cool','zd1',0.1,(t,l,s)=>{dim(.08);});
B('keep nuclear fuel cool.','ex5',0.1,(t,l,s)=>{dim(.08);});
S('It was the twenty-eighth time since 2022',[33.0,48.6,5.6,6.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);zn(t,s.t0+.4);ring9(P9.zn,70,t,s.t0+.8,'#ff3b2f',{w:6});if(t>s.t0+1.2){const n=Math.min(28,Math.floor((t-s.t0-1.2)*14)+1);txt(n+'',W/2,H/2+260,{size:140,weight:800,color:'#ff3b2f',align:'center'});tagLbl('COMPLETE BLACKOUTS SINCE 2022',W/2,H-110,'#ffd23c',A(t,s.t0+1.2,.3));}});
B('world for the next ten','ln3',0.1,(t,l,s)=>{dim(.08);});
B('For the next ten days, six reactors','zr10',0.1,(t,l,s)=>{dim(.08);});
B('and the spent fuel','zr4',0.1,(t,l,s)=>{dim(.08);});
B('pools, depended on a','zr9',0.1,(t,l,s)=>{dim(.08);});
B('and whatever diesel was','zr2',0.1,(t,l,s)=>{dim(.08);});
B('So two questions hang over this plant tonight.','zs1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('over this plant tonight.','zs3',0.1,(t,l,s)=>{dim(.08);});
B('How did the biggest nuclear power station in Europe end up hanging on a single wire?','ln1',0.1,(t,l,s)=>{dim(.08);});
B('Europe end up hanging','ln6',0.1,(t,l,s)=>{dim(.08);});
B('And when this war finally ends, who will control it','zr8',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('who will control it,','ex7',0.1,(t,l,s)=>{dim(.08);});
B('ever dare to switch','ew4',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, we need to start with what this place actually is.','uv1',0.1,(t,l,s)=>{dim(.08);tag('1 · WHAT THIS PLACE IS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('need to start with','uv3',0.1,(t,l,s)=>{dim(.08);});
B('what this place actually','uv4',0.1,(t,l,s)=>{dim(.08);});
S('The Zaporizhzhia nuclear power plant sits on the southern bank of the Dnipro River',[34.55,47.54,10.2,10.6],(t,l,s)=>{zn(t,s.t0+.2);pin9(P9.en,'ENERHODAR',t,s.t0+.8,'#ffffff',{dy:55});pin9(P9.nik,'NIKOPOL',t,s.t0+1.3,'#ffd500',{dy:-55});front(t,s.t0+1.8);if(t>s.t0+2.6)tagLbl('DNIPRO RIVER · FRONT LINE',W/2,H-150,'#ff3b2f',A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Its six reactors were built by the Soviet Union','ze1',0.1,(t,l,s)=>{dim(.08);});
B('by the Soviet Union','uv2',0.1,(t,l,s)=>{dim(.08);});
B('entered service between 1985','ze2',0.1,(t,l,s)=>{dim(.08);});
B('Together, they can produce about five point seven gigawatts','uv5',0.1,(t,l,s)=>{dim(.08);chip('5.7 GW · 6 REACTORS',0,330,t,s.t0+0.4,C.amber);});
B('five point seven gigawatts','uq2',0.1,(t,l,s)=>{dim(.08);});
B('That makes it the largest nuclear plant in Europe.','zq16',0.1,(t,l,s)=>{dim(.08);});
B('largest nuclear plant in','uq3',0.1,(t,l,s)=>{dim(.08);});
S('Before the full-scale invasion, it supplied roughly a fifth',[30.2,49.3,5.4,5.8],(t,l,s)=>{ua(t,s.t0);[[P9.zn,'ZAPORIZHZHIA'],[P9.sun,'SOUTH UKRAINE'],[P9.khm,'KHMELNYTSKYI'],[P9.riv,'RIVNE']].forEach(([p,n],i)=>{icon3('flagw_reactor',p,i?60:85,t,s.t0+.4+i*.3);pin9(p,n,t,s.t0+.5+i*.3,i?'#ffffff':'#ffd23c',{dy:i%2?-55:55});});if(t>s.t0+1.8)tagLbl('~1/5 OF UKRAINE\'S ELECTRICITY · ~1/2 OF ITS NUCLEAR POWER',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));});
B('ukraine\'s nuclear plants produced in','zc1',0.1,(t,l,s)=>{dim(.08);});
B('In other words, this was not just a power station.','pg2',0.1,(t,l,s)=>{dim(.08);});
B('not just a power','ut3',0.1,(t,l,s)=>{dim(.08);});
B('It was one of the main pillars holding up Ukraine\'s entire grid.','ln4',0.1,(t,l,s)=>{dim(.08);});
B('pillars holding up Ukraine\'s','ln3',0.88,(t,l,s)=>{dim(.08);});
S('In early March 2022, Russian troops reached the plant.',[34.3,46.6,7.0,7.4],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});mover('flagw_tank',[[34.1,45.4],[34.3,46.1],[34.6,46.9],P9.zn],t,s.t0+.4,3,RUC,{L:60});zn(t,s.t0+.2);if(t>s.t0+3.4){const [x,y]=pr(P9.zn);boom(x,y,t,s.t0+3.4);}if(t>s.t0+3.6)tagLbl('4 MARCH 2022',W/2,H-150,'#ff3b2f',A(t,s.t0+3.6,.3));});
B('During the fighting, a building on the site caught fire','hs5',0.1,(t,l,s)=>{dim(.08);});
B('the site caught fire,','hs3',0.1,(t,l,s)=>{dim(.08);});
B('few hours the world','hs6',0.1,(t,l,s)=>{dim(.08);});
B('feeds from a nuclear','hs8',0.1,(t,l,s)=>{dim(.08);});
B('Then the plant fell under Russian control.','pf3',0.1,(t,l,s)=>{dim(.08);});
B('fell under Russian control.','ht2',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian staff were kept working under occupation.','ht3',0.1,(t,l,s)=>{dim(.08);});
B('kept working under occupation.','ht6',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s state nuclear company, Rosatom, moved in to run it.','zq7',0.1,(t,l,s)=>{dim(.08);});
B('moved in to run','zq2',0.1,(t,l,s)=>{dim(.08);});
B('By September 2022, the last reactor had stopped producing electricity','zq10',0.1,(t,l,s)=>{dim(.08);});
B('last reactor had stopped','zq18',0.1,(t,l,s)=>{dim(.08);});
B('producing electricity for the','zq17',0.1,(t,l,s)=>{dim(.08);});
S('That same month, inspectors from the International Atomic Energy Agency',[25.5,48.6,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.35});pin9(P9.vie,'VIENNA · IAEA',t,s.t0+.3,'#9ff0ff',{dy:-55});zn(t,s.t0+.3);neon([P9.vie,[25,50.5],P9.zn],t,s.t0+.7,2,'#9ff0ff',{w:5,dash:[14,9]});if(t>s.t0+2.6)tagLbl('IAEA TEAM ON SITE SINCE SEPT 2022',W/2,H-150,'#9ff0ff',A(t,s.t0+2.6,.3));});
B('on site they have been','zq6',0.1,(t,l,s)=>{dim(.08);});
B('They have been there ever since.','pg4',0.1,(t,l,s)=>{dim(.08);});
B('And here is the first thing most people get wrong about this plant.','cr1',0.1,(t,l,s)=>{dim(.08);});
B('most people get wrong','cr2',0.1,(t,l,s)=>{dim(.08);});
B('A reactor that is switched off is not a reactor that is safe on its own.','zc3',0.1,(t,l,s)=>{dim(.08);});
B('a reactor that is','zc2',0.1,(t,l,s)=>{dim(.08);});
S('Since April 2024, all six units have been in cold shutdown.',[34.585,47.511,11.4,11.8],(t,l,s)=>{zn(t,s.t0,'ZNPP');for(let i=0;i<6;i++){const x=W/2-750+i*300,y=H-240;if(t>s.t0+.4+i*.25){const a=A(t,s.t0+.4+i*.25,.3);txt('U'+(i+1),x,y,{size:56,weight:800,color:'#9ff0ff',align:'center',a});txt('COLD SHUTDOWN',x,y+46,{size:22,weight:700,color:'#ffffff',align:'center',a});}}});
B('But the fuel inside the reactors','kr3',0.1,(t,l,s)=>{dim(.08);});
B('and the used fuel','kr2',0.1,(t,l,s)=>{dim(.08);});
B('pools next to them,','kr1',0.1,(t,l,s)=>{dim(.08);});
B('That heat has to be carried away by water, day and night.','zs2',0.1,(t,l,s)=>{dim(.08);});
B('away by water, day','cq3',0.1,(t,l,s)=>{dim(.08);});
B('And the pumps that move that water need electricity.','dk2',0.1,(t,l,s)=>{dim(.08);});
B('move that water need','dk5',0.1,(t,l,s)=>{dim(.08);});
B('No electricity, no pumps.','dk3',0.1,(t,l,s)=>{dim(.08);});
B('No pumps, and the water slowly starts to warm.','pg1',0.1,(t,l,s)=>{dim(.08);});
B('water slowly starts to','pg5',0.1,(t,l,s)=>{dim(.08);});
B('That is why the power lines matter so much.','ln2',0.1,(t,l,s)=>{dim(.08);});
S('Before the war, the plant was connected to the outside world by ten',[34.68,47.64,8.8,9.2],(t,l,s)=>{zn(t,s.t0);lines10(t,s.t0+.4,-1,0);if(t>s.t0+1.6)tagLbl('10 LINES · 4 × 750 kV · 6 × 330 kV',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
B('kilovolts six carried three hundred','kn2',0.1,(t,l,s)=>{dim(.08);});
B('three hundred and thirty.','kn1',0.1,(t,l,s)=>{dim(.08);});
S('One by one, they were cut.',[34.68,47.64,8.8,9.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);lines10(t,s.t0,.6,.55);},{sx:[[0,'whoosh_long',-20]]});
B('Some were hit by shelling.','ld2',0.1,(t,l,s)=>{dim(.08);});
B('Some were damaged in fighting along the river.','kv1',0.1,(t,l,s)=>{dim(.08);});
B('Some simply could not be repaired','ls1',0.1,(t,l,s)=>{dim(.08);});
B('because the repair crews','ls2',0.1,(t,l,s)=>{dim(.08);});
B('had to work on','ls3',0.1,(t,l,s)=>{dim(.08);});
B('Then came another blow to the plant\'s safety','kf1',0.1,(t,l,s)=>{dim(.08);});
B('and it had nothing','kf3',0.1,(t,l,s)=>{dim(.08);});
S('On June 6th, 2023, the Kakhovka dam downstream was destroyed.',[33.95,47.15,7.8,8.2],(t,l,s)=>{icon3('flagw_dam',P9.kak,80,t,s.t0+.2,{lab:'KAKHOVKA DAM',col:'#ffd23c'});if(t>s.t0+1){const [x,y]=pr(P9.kak);boom(x,y,t,s.t0+1);}zn(t,s.t0+.4);neon([P9.zn,[34.2,47.3],[33.8,47.0],P9.kak],t,s.t0+1.4,1.8,'#3d8bff',{w:7});if(t>s.t0+2.6)tagLbl('6 JUNE 2023 · RESERVOIR DRAINS',W/2,H-150,'#ff3b2f',A(t,s.t0+2.6,.3));});
B('The huge reservoir that had supplied the plant\'s cooling water drained away.','kd1',0.1,(t,l,s)=>{dim(.08);});
B('the plant\'s cooling water','kd2',0.1,(t,l,s)=>{dim(.08);});
S('Since then, the plant has relied on a large cooling pond next to the site',[34.6,47.5,12.2,12.6],(t,l,s)=>{zn(t,s.t0,'REACTORS');ring9(P9.pond,140,t,s.t0+.6,'#3d8bff',{w:6});pin9(P9.pond,'COOLING POND',t,s.t0+.9,'#9ff0ff',{dy:65});[[34.575,47.505],[34.58,47.5],[34.59,47.498],[34.6,47.503],[34.57,47.51]].forEach((p,i)=>ring9(p,16,t,s.t0+1.6+i*.2,'#9ff0ff',{w:4}));if(t>s.t0+2.6)tagLbl('WELLS DRILLED ON SITE',W/2,H-150,'#9ff0ff',A(t,s.t0+2.6,.3));});
B('Now here is where things get really tight.','hg1',0.1,(t,l,s)=>{dim(.08);tag('2 · ONE WIRE LEFT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('things get really tight.','kn3',0.1,(t,l,s)=>{dim(.08);});
B('By 2026, the plant was down to just two lines.','ln7',0.1,(t,l,s)=>{dim(.08);});
B('down to just two','gr1',0.1,(t,l,s)=>{dim(.08);});
S('The big seven hundred and fifty kilovolt Dniprovska line',[34.72,47.66,8.8,9.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);neon([P9.zn,[34.8,47.62],P9.dnp],t,s.t0+.4,1.2,'#9ff0ff',{w:7});neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0+1.4,1.2,'#ffd23c',{w:5});pin9(P9.dnp,'750 kV DNIPROVSKA',t,s.t0+1,'#9ff0ff',{dy:-55});pin9(P9.fer,'330 kV FEROSPLAVNA-1',t,s.t0+2,'#ffd23c',{dy:-55});});
S('On March 24th, the Dniprovska line was disconnected.',[34.72,47.62,9.4,9.8],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);if(t<s.t0+1.2)neon([P9.zn,[34.8,47.62],P9.dnp],t,s.t0,.01,'#9ff0ff',{w:7});else if(t<s.t0+2.6){const [x,y]=pr([34.8,47.6]);boom(x,y,t,s.t0+1.2);}neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0,.01,'#ffd23c',{w:5});if(t>s.t0+1.4)tagLbl('24 MARCH 2026 · DAMAGE OVER THE RIVER',W/2,H-150,'#ff3b2f',A(t,s.t0+1.4,.3));});
B('The IAEA\'s director general, Rafael Grossi, explained why it was so hard to fix.','gr2',0.1,(t,l,s)=>{dim(.08);});
B('Rafael Grossi, explained why','kv2',0.1,(t,l,s)=>{dim(.08);});
B('was so hard to','lq8',0.1,(t,l,s)=>{dim(.08);});
S('In his words,',[30,50,4,4],(t,l,s)=>stmt('img_q_dniprovska',null,null,'','',t,s,C.cyan,{src:'IAEA · April 2026'}));
B('which is the frontline in this area','kn3',2.58,(t,l,s)=>{dim(.08);});
B('in this area of','lq6',0.1,(t,l,s)=>{dim(.08);});
B('Think about that.','kn1',2.9,(t,l,s)=>{dim(.08);});
B('To repair the most important power line of Europe\'s biggest nuclear plant','lq3',0.1,(t,l,s)=>{dim(.08);});
B('power line of Europe\'s','lq4',0.1,(t,l,s)=>{dim(.08);});
B('plant, engineers would have','lq11',0.1,(t,l,s)=>{dim(.08);});
B('towers standing over a','lq7',0.1,(t,l,s)=>{dim(.08);});
S('So for months, Zaporizhzhia has lived on a single',[34.5,47.58,9.8,10.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);const p=.6+.4*Math.sin((t-s.t0)*4);neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0,.01,'#ffd23c',{w:4+4*p});pin9(P9.fer,'330 kV FEROSPLAVNA-1',t,s.t0+.4,'#ffd23c',{dy:-55});if(t>s.t0+1)tagLbl('THE LAST LINE',W/2,H-150,'#ffd23c',A(t,s.t0+1,.3));});
B('And even that line has needed rescuing again and again.','hc1',0.1,(t,l,s)=>{dim(.08);});
B('needed rescuing again and','lq1',0.1,(t,l,s)=>{dim(.08);});
B('In early March 2026, Ferosplavna-1 was reconnected','kn2',0.1,(t,l,s)=>{dim(.08);});
B('was reconnected after repairs','ln4',0.1,(t,l,s)=>{dim(.08);});
B('out under the fifth','kv1',0.1,(t,l,s)=>{dim(.08);});
B('ceasefire the IAEA had','kv2',0.1,(t,l,s)=>{dim(.08);});
B('Five ceasefires, just to keep one wire alive.','ls4',0.1,(t,l,s)=>{dim(.08);chip('5 CEASEFIRES BY MARCH 2026',0,330,t,s.t0+0.4,C.amber);});
B('keep one wire alive.','lq9',0.1,(t,l,s)=>{dim(.08);});
B('By the end of the year, that number would almost double.','lq5',0.1,(t,l,s)=>{dim(.08);});
B('year, that number would','lq2',0.1,(t,l,s)=>{dim(.08);});
S('On November 8th, that line failed',[34.5,47.58,9.8,10.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);const on=(t<s.t0+1.4)||(t>s.t0+2.4&&t<s.t0+3.4);if(on)neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0,.01,'#ffd23c',{w:6});if(t>s.t0+1.4)tagLbl(t<s.t0+3.4?'8 NOV · BLACKOUT No. 27':'25 NOV · BLACKOUT No. 28',W/2,H-150,'#ff3b2f',1);});
B('and on november 25th at','ld2',0.1,(t,l,s)=>{dim(.08);});
B('twenty-eight in the morning,','lq9',0.1,(t,l,s)=>{dim(.08);});
B('The IAEA says the cause was military activity.','lw8',0.1,(t,l,s)=>{dim(.08);});
B('cause was military activity.','lw9',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine\'s nuclear operator, Energoatom, blamed a Russian attack',[34.4,47.62,9.6,10.0],(t,l,s)=>{zn(t,s.t0);pin9(P9.fer,'FEROSPLAVNA SUBSTATION',t,s.t0+.3,'#ffffff',{dy:-55});ring9(P9.fer,150,t,s.t0+.8,'#ff3b2f',{dash:[12,8]});if(t>s.t0+1.4){const [x,y]=pr([34.22,47.68]);boom(x,y,t,s.t0+1.4);}if(t>s.t0+1.8)tagLbl('~13 KM AWAY · ENERGOATOM CLAIM',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));});
B('that feeds the line the','lw2',0.1,(t,l,s)=>{dim(.08);});
B('The plant\'s Russian management, on the other side','lw6',0.1,(t,l,s)=>{dim(.08);});
B('on the other side,','lw13',0.1,(t,l,s)=>{dim(.08);});
B('blames Ukrainian attacks on','lw3',0.1,(t,l,s)=>{dim(.08);});
B('Neither claim has been independently verified.','gr2',0.1,(t,l,s)=>{dim(.08);});
B('What is not in dispute is what happened next.','an4',0.1,(t,l,s)=>{dim(.08);});
B('dispute is what happened','an1',0.1,(t,l,s)=>{dim(.08);});
B('Four diesel generators started automatically.','an3',0.1,(t,l,s)=>{dim(.08);});
B('generators started automatically. To','an2',0.1,(t,l,s)=>{dim(.08);});
B('To stretch the fuel, two of them were switched off again.','dk6',0.1,(t,l,s)=>{dim(.08);});
B('of them were switched','dq6',0.1,(t,l,s)=>{dim(.08);});
B('The heating was cut.','es2',0.1,(t,l,s)=>{dim(.08);});
B('The pumps that remove heat from the reactors were shut down','ad1',0.1,(t,l,s)=>{dim(.08);});
B('reactors were shut down,','ad2',0.1,(t,l,s)=>{dim(.08);});
B('pumps cooling the spent','dq5',0.1,(t,l,s)=>{dim(.08);});
B('units one and six','dq8',0.1,(t,l,s)=>{dim(.08);});
B('The IAEA said water temperatures were rising','an3',0.1,(t,l,s)=>{dim(.08);});
B('rising, but still within','an2',0.1,(t,l,s)=>{dim(.08);});
B('And all the while, the fighting never stopped.','ad4',0.1,(t,l,s)=>{dim(.08);});
B('the fighting never stopped.','ad3',0.1,(t,l,s)=>{dim(.08);});
B('The agency\'s own inspectors on the site reported hearing military activity','ad5',0.1,(t,l,s)=>{dim(.08);});
B('site reported hearing military','cq2',0.1,(t,l,s)=>{dim(.08);});
B('day in the last','cr3',0.1,(t,l,s)=>{dim(.08);});
B('November, including what were','dq1',0.1,(t,l,s)=>{dim(.08);});
B('on civilian vehicles at','gq5',0.1,(t,l,s)=>{dim(.08);});
B('Then the clock started.','gq1',0.1,(t,l,s)=>{dim(.08);});
B('The agency said the plant had enough diesel','gq3',0.1,(t,l,s)=>{dim(.08);chip('~10 DAYS OF DIESEL',0,330,t,s.t0+0.4,C.red);});
B('enough diesel for a','dq10',0.1,(t,l,s)=>{dim(.08);});
B('than ten days at','dq2',0.1,(t,l,s)=>{dim(.08);});
B('A hundred tonnes of fresh diesel reportedly arrived','zq8',0.1,(t,l,s)=>{dim(.08);});
B('diesel reportedly arrived on','cq8',0.1,(t,l,s)=>{dim(.08);});
B('1st, the first delivery','zq1',0.1,(t,l,s)=>{dim(.08);});
S('Rosatom\'s chief, Alexei Likhachev, claimed up to seven hundred and ninety',[34.6,47.52,9.4,9.8],(t,l,s)=>{zn(t,s.t0);[[[34.2,47.8],P9.zn],[[35.0,47.8],P9.en],[[34.3,47.3],P9.zn],[[34.9,47.3],P9.en]].forEach(([a,b],i)=>mover('flagw_drone',[a,b],t,s.t0+.4+i*.4,2.2,'#ff3b2f',{L:50}));if(t>s.t0+1.6)tagLbl('ROSATOM CLAIM · UNVERIFIED',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
B('That number, too, has not been verified.','gq4',0.1,(t,l,s)=>{dim(.08);});
B('has not been verified.','dq9',0.1,(t,l,s)=>{dim(.08);});
B('And while all of this was happening, the IAEA was doing something unusual.','zq9',0.1,(t,l,s)=>{dim(.08);tag('3 · A CEASEFIRE FOR ONE WIRE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('happening, the IAEA was','pf3',0.1,(t,l,s)=>{dim(.08);});
B('It was negotiating a ceasefire.','zw5',0.1,(t,l,s)=>{dim(.08);});
B('Not for the war.','zw9',0.1,(t,l,s)=>{dim(.08);});
B('Just for one power line.','zw11',0.1,(t,l,s)=>{dim(.08);});
B('It was the ninth time since the invasion','zw12',0.1,(t,l,s)=>{dim(.08);chip('9TH LOCAL CEASEFIRE',0,330,t,s.t0+0.4,C.amber);});
B('the invasion that the','lw21',0.1,(t,l,s)=>{dim(.08);});
B('brokered a local truce','zw7',0.1,(t,l,s)=>{dim(.08);});
S('For a few days, both armies agreed to hold fire',[34.45,47.6,9.4,9.8],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);ring9([34.4,47.62],170,t,s.t0+.5,'#3d8bff',{w:6,dash:[16,10]});icon3('flagw_wrench',[34.42,47.6],60,t,s.t0+1.2);neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0+2,1.4,'#ffd23c',{w:6});if(t>s.t0+1.4)tagLbl('9TH LOCAL CEASEFIRE · REPAIRS',W/2,H-150,'#3d8bff',A(t,s.t0+1.4,.3));});
B('of the river on the','pe5',0.1,(t,l,s)=>{dim(.08);});
S('On the evening of December 5th, after ten days on diesel',[34.5,47.58,9.8,10.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);neon([P9.zn,[34.45,47.56],P9.fer],t,s.t0+.6,1.4,'#3dff8b',{w:7});if(t>s.t0+2)tagLbl('5 DEC · POWER RESTORED',W/2,H-150,'#3dff8b',A(t,s.t0+2,.3));});
B('Grossi did not celebrate.','zq6',0.1,(t,l,s)=>{dim(.08);});
S('He said,',[30,50,4,4],(t,l,s)=>stmt('img_q_concern',null,null,'','',t,s,C.cyan,{src:'IAEA · December 2026'}));
B('situation at the ZNPP','zr2',0.1,(t,l,s)=>{dim(.08);});
S('Four days later, the plant\'s management said the same line had briefly disconnected',[30,50,4,4],(t,l,s)=>stmt('img_ss_interfax',null,null,'','',t,s,C.cyan,{src:'Interfax · 9 Dec 2026'}));
B('again, for several hours.','lw12',0.1,(t,l,s)=>{dim(.08);});
S('And outside the fence, life in Enerhodar was getting harder too.',[34.65,47.5,11.6,12.0],(t,l,s)=>{pin9(P9.en,'ENERHODAR',t,s.t0+.3,'#ffffff',{dy:-55});zn(t,s.t0+.5);ring9(P9.en,110,t,s.t0+1,'#ff3b2f',{dash:[12,8]});if(t>s.t0+1.6)tagLbl('HEATING · WATER · POWER',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
S('The plant\'s Russian spokeswoman, Evgeniya Yashina',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_ener1',t,s,'Enerhodar, Jan 2026 · Enerhodar administration (Russian-installed)');});
B('with problems with heating','ew3',0.1,(t,l,s)=>{dim(.08);});
B('water and electricity, and','ew2',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian strikes on the','ew7',0.1,(t,l,s)=>{dim(.08);});
B('The Russian-installed mayor said Ukrainian forces had tried several times','ew6',0.1,(t,l,s)=>{dim(.08);});
B('forces had tried several','ex10',0.1,(t,l,s)=>{dim(.08);});
B('to hit the city\'s','ex9',0.1,(t,l,s)=>{dim(.08);});
B('Kyiv has not responded to those claims','es3',0.1,(t,l,s)=>{dim(.08);});
B('and they have not','ex11',0.1,(t,l,s)=>{dim(.08);});
B('But they show something important.','es4',0.1,(t,l,s)=>{dim(.08);});
B('The people who keep this plant safe are living in a city on the edge of a front line','es6',0.1,(t,l,s)=>{dim(.08);});
B('safe are living in','ex3',0.1,(t,l,s)=>{dim(.08);});
B('on the edge of','ex1',0.1,(t,l,s)=>{dim(.08);});
B('line, through a winter','ex8',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','dq4',0.1,(t,l,s)=>{dim(.08);tag('4 · THE FIRST QUESTION',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('How did the biggest nuclear power station in Europe end up hanging on a single wire?','ln7',0.1,(t,l,s)=>{dim(.08);});
B('Not through one dramatic attack, but through slow attrition.','ad4',0.1,(t,l,s)=>{dim(.08);});
B('attack, but through slow','ad3',0.1,(t,l,s)=>{dim(.08);});
S('Ten lines became two.',[34.68,47.64,8.8,9.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);L10.forEach((e,i)=>{const keep=i===0||(i===4&&t<s.t0+2.6);if(keep||t<s.t0+.4+i*.12)neon([P9.zn,e],t,s.t0,.01,i===0?'#ffd23c':'#9ff0ff',{w:keep?6:3});});if(t>s.t0+.8)tagLbl(t<s.t0+2.6?'10 → 2':'2 → 1',W/2,H-150,'#ff3b2f',1);});
B('Every repair needs a ceasefire.','dw10',0.1,(t,l,s)=>{dim(.08);});
B('needs a ceasefire. Every','dw6',0.1,(t,l,s)=>{dim(.08);});
B('Every ceasefire needs both armies to agree.','dw7',0.1,(t,l,s)=>{dim(.08);});
B('both armies to agree.','dw4',0.1,(t,l,s)=>{dim(.08);});
B('And every time the last line goes down','zr7',0.1,(t,l,s)=>{dim(.08);});
B('goes down, the safety','zr1',0.1,(t,l,s)=>{dim(.08);});
B('depends on diesel tanks,','zr8',0.1,(t,l,s)=>{dim(.08);});
B('That is the uncomfortable truth about Zaporizhzhia.','dw3',0.1,(t,l,s)=>{dim(.08);});
B('uncomfortable truth about Zaporizhzhia.','dw11',0.1,(t,l,s)=>{dim(.08);});
B('The danger today is not a sudden explosion.','gw4',0.1,(t,l,s)=>{dim(.08);});
B('not a sudden explosion.','dw1',0.1,(t,l,s)=>{dim(.08);});
B('It is a long, grinding chain of small failures','gw3',0.1,(t,l,s)=>{dim(.08);});
B('of small failures, any','dw2',0.1,(t,l,s)=>{dim(.08);});
B('which could become the','gw1',0.1,(t,l,s)=>{dim(.08);});
B('And Zaporizhzhia is not the only nuclear site living with this risk.','ch4',0.1,(t,l,s)=>{dim(.08);});
B('nuclear site living with','cv13',0.1,(t,l,s)=>{dim(.08);});
S('In just one week at the end of November, the IAEA recorded drones',[29.6,49.6,5.4,5.8],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.35});[[P9.khm,'KHMELNYTSKYI · 10'],[P9.sun,'SOUTH UKRAINE · 26'],[P9.chn,'CHORNOBYL · 91'],[P9.zn,'ZAPORIZHZHIA']].forEach(([p,n],i)=>{icon3('flagw_reactor',p,60,t,s.t0+.4+i*.5);pin9(p,n,t,s.t0+.5+i*.5,i<3?'#ff3b2f':'#ffd23c',{dy:i%2?-55:55});ring9(p,50,t,s.t0+.7+i*.5,'#ff3b2f',{w:5});});if(t>s.t0+2.6)tagLbl('DRONES NEAR NUCLEAR SITES · ONE WEEK',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('Ten near the Khmelnytskyi plant.','cv3',0.1,(t,l,s)=>{dim(.08);});
B('Twenty-six near the South Ukraine plant','cv2',0.1,(t,l,s)=>{dim(.08);});
B('one of them flying','cv6',0.1,(t,l,s)=>{dim(.08);});
B('And ninety-one around Chornobyl','cv16',0.1,(t,l,s)=>{dim(.08);});
B('as close as a','cv10',0.1,(t,l,s)=>{dim(.08);});
B('metres to the facility','cv14',0.1,(t,l,s)=>{dim(.08);});
B('spent nuclear fuel is','cv11',0.1,(t,l,s)=>{dim(.08);});
B('Never before has a country had to keep several nuclear power plants running','cv4',0.1,(t,l,s)=>{dim(.08);});
B('to keep several nuclear','cv5',0.1,(t,l,s)=>{dim(.08);});
B('in the middle of','cv7',0.1,(t,l,s)=>{dim(.08);});
B('Zaporizhzhia is simply the one where the margin has become the thinnest.','cv9',0.1,(t,l,s)=>{dim(.08);});
B('the margin has become','cv15',0.1,(t,l,s)=>{dim(.08);});
B('But there is a second reason this plant is so dangerous','uq1',0.1,(t,l,s)=>{dim(.08);tag('5 · WHO OWNS IT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('this plant is so','ut2',0.1,(t,l,s)=>{dim(.08);});
B('has nothing to do','um3',0.1,(t,l,s)=>{dim(.08);});
B('It is about who owns it.','uq5',0.1,(t,l,s)=>{dim(.08);});
S('In late 2025, Russia\'s nuclear regulator, Rostekhnadzor',[34.585,47.511,11.4,11.8],(t,l,s)=>{zn(t,s.t0,'ZNPP');const U=[['U1','LICENSED DEC 2025',RUC],['U2','LICENSED 2026',RUC],['U3','PLANNED','#ffd23c'],['U4','PLANNED','#ffd23c'],['U5','PLANNED','#ffd23c'],['U6','APPLIED','#ff8c3c']];U.forEach(([u,st,c],i)=>{const x=W/2-750+i*300,y=H-260;if(t>s.t0+.6+i*.5){const a=A(t,s.t0+.6+i*.5,.3);txt(u,x,y,{size:56,weight:800,color:c,align:'center',a});txt(st,x,y+48,{size:24,weight:700,color:'#ffffff',align:'center',a});}});},{sx:[[0,'whoosh_long',-20]]});
B('for unit one in early','ut4',0.1,(t,l,s)=>{dim(.08);});
B('it issued a ten-year','uq4',0.1,(t,l,s)=>{dim(.08);});
B('two. An application has','um2',0.1,(t,l,s)=>{dim(.08);});
B('unit six, and Rosatom','ht2',0.1,(t,l,s)=>{dim(.08);});
B('to file for units','ht3',0.1,(t,l,s)=>{dim(.08);});
B('five by the end','ht6',0.1,(t,l,s)=>{dim(.08);});
B('For Ukraine, these licences are illegal.','zw10',0.1,(t,l,s)=>{dim(.08);});
B('A Russian regulator, Kyiv says, has no right','hs6',0.1,(t,l,s)=>{dim(.08);});
B('has no right to','hs3',0.1,(t,l,s)=>{dim(.08);});
B('a Ukrainian plant on','hs5',0.1,(t,l,s)=>{dim(.08);});
B('But they reveal something about Moscow\'s intentions.','zx2',0.1,(t,l,s)=>{dim(.08);});
B('something about Moscow\'s intentions.','zx3',0.1,(t,l,s)=>{dim(.08);});
B('Russia is not treating Zaporizhzhia as a temporary prize of war.','zw8',0.1,(t,l,s)=>{dim(.08);});
B('as a temporary prize','pe4',0.1,(t,l,s)=>{dim(.08);});
B('It is treating it as a permanent Russian asset.','zx1',0.1,(t,l,s)=>{dim(.08);});
B('as a permanent Russian','pe6',0.1,(t,l,s)=>{dim(.08);});
S('The plant\'s Russian-appointed director, Yuriy Chernichuk',[36.6,47.1,6.4,6.8],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.45});zn(t,s.t0+.2);pin9(P9.ros,'RUSSIA',t,s.t0+.6,RUC,{dy:-55});neon([P9.zn,P9.mel,[37.5,47.0],P9.ros],t,s.t0+1,2,RUC,{w:5,dash:[16,10]});if(t>s.t0+2.4)tagLbl('POSSIBLE LINK TO RUSSIA\'S GRID',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
B('that preparatory work is underway','uq5',0.1,(t,l,s)=>{dim(.08);});
B('Rosatom has started building a floating pumping station','zs2',0.1,(t,l,s)=>{dim(.08);});
B('station to solve the','zs3',0.1,(t,l,s)=>{dim(.08);});
B('the reactors ever run','zs1',0.1,(t,l,s)=>{dim(.08);});
B('At the same time, Likhachev has said the plant can only be restarted','lk1',0.1,(t,l,s)=>{dim(.08);});
B('said the plant can','zw1',0.1,(t,l,s)=>{dim(.08);});
B('restarted once there is','lk1',0.1,(t,l,s)=>{dim(.08);});
B('And Grossi has said there is a','pg1',0.1,(t,l,s)=>{dim(.08);});
B('a common view that','pg2',0.1,(t,l,s)=>{dim(.08);});
B('the current military situation','pg4',0.1,(t,l,s)=>{dim(.08);});
B('Even the plant\'s own Russian director is cautious.','cn1',0.1,(t,l,s)=>{dim(.08);});
B('Russian director is cautious.','cn1',0.1,(t,l,s)=>{dim(.08);});
B('He has questioned whether connecting it to Russia\'s grid makes sense','uv3',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s grid makes sense','uv4',0.1,(t,l,s)=>{dim(.08);});
B('the lines that already','uv1',0.1,(t,l,s)=>{dim(.08);});
B('And Ukraine says a restart is not just dangerous, but impossible.','ut2',0.1,(t,l,s)=>{dim(.08);});
B('is not just dangerous,','ut3',0.1,(t,l,s)=>{dim(.08);});
B('Pavlo Kovtoniuk of Energoatom has argued','pg5',0.1,(t,l,s)=>{dim(.08);});
B('that Russia simply does','ut4',0.1,(t,l,s)=>{dim(.08);});
B('the equipment, or the','zq16',0.1,(t,l,s)=>{dim(.08);});
B('bring the reactors back','uq3',0.1,(t,l,s)=>{dim(.08);});
B('Rosatom disputes that.','um3',0.1,(t,l,s)=>{dim(.08);});
B('So the plant is in a strange position.','zr10',0.1,(t,l,s)=>{dim(.08);});
B('Russia is preparing it to run.','zw9',0.1,(t,l,s)=>{dim(.08);});
B('But almost nobody believes it can run safely while the war goes on.','zc2',0.1,(t,l,s)=>{dim(.08);});
B('run safely while the','zc1',0.1,(t,l,s)=>{dim(.08);});
B('Which brings in the third player.','lw10',0.1,(t,l,s)=>{dim(.08);tag('6 · WASHINGTON',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Washington.','lw5',0.1,(t,l,s)=>{dim(.08);});
S('In March 2025, as the first ceasefire talks began',[-22,46,3.4,3.6],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.4});liftId('840',t,s.t0+.2,NB,{h:8,fa:.55,lw:3});pin9(P9.was,'WASHINGTON',t,s.t0+.5,'#9ff0ff',{dy:-55});pin9(P9.zn,'ZNPP',t,s.t0+.8,'#ffd23c',{dy:55});neon([P9.was,[-30,56],P9.zn],t,s.t0+1,2.2,'#9ff0ff',{w:5,dash:[16,10]});},{sx:[[0,'whoosh_long',-20]]});
B('The United States could take over Ukraine\'s nuclear plants.','lv1',0.1,(t,l,s)=>{dim(.08);});
B('take over Ukraine\'s nuclear','lv2',0.1,(t,l,s)=>{dim(.08);});
S('White House press secretary Karoline Leavitt said,',[30,50,4,4],(t,l,s)=>stmt('img_q_leavitt',null,null,'','',t,s,C.cyan,{src:'The White House · 19 March 2025'}));
B('electricity and utility expertise','zq1',0.1,(t,l,s)=>{dim(.08);});
B('Later, reports said the American proposal went further','lq6',0.1,(t,l,s)=>{dim(.08);});
B('proposal went further: Washington','zr4',0.1,(t,l,s)=>{dim(.08);});
B('manage Zaporizhzhia itself, and','zr9',0.1,(t,l,s)=>{dim(.08);});
B('its electricity between Ukraine','zq10',0.1,(t,l,s)=>{dim(.08);});
B('Moscow said no.','hs9',0.1,(t,l,s)=>{dim(.08);});
S('According to Reuters, Russia rejected the idea',[0,48,3.6,3.8],(t,l,s)=>{ru(t,s.t0,{fa:.45});ua(t,s.t0);liftId('840',t,s.t0+.1,NB,{h:8,fa:.5,lw:3});pin9(P9.mos,'MOSCOW',t,s.t0+.3,RUC,{dy:-55});pin9(P9.was,'WASHINGTON',t,s.t0+.5,'#9ff0ff',{dy:-55});pin9(P9.zn,'ZNPP',t,s.t0+.7,'#ffd23c',{dy:55});neon([P9.was,[-30,56],P9.zn],t,s.t0+.9,1.2,'#9ff0ff',{w:4,dash:[12,8]});if(t>s.t0+2.2){const [x,y]=pr([0,51]);txt('✕',x,y,{size:120,weight:800,color:'#ff3b2f',align:'center',a:A(t,s.t0+2.2,.3)});}});
S('Instead, it insisted on keeping the plant',[30,50,4,4],(t,l,s)=>stmt('img_ss_usrejected',null,null,'','',t,s,C.amber,{src:'Ukrainska Pravda, citing Reuters · 7 Feb 2026'}));
B('Kyiv called that unacceptable.','lw14',0.1,(t,l,s)=>{dim(.08);});
B('And Ukraine has its own condition.','lw1',0.1,(t,l,s)=>{dim(.08);});
B('President Zelensky has said the plant cannot be separated','zk1',0.1,(t,l,s)=>{dim(.08);});
B('be separated from the','lw7',0.1,(t,l,s)=>{dim(.08);});
S('You can\'t just say:',[30,50,4,4],(t,l,s)=>stmt('img_q_zelensky',null,null,'','',t,s,C.amber,{src:'Kyiv Independent · March 2025'}));
B('Because a nuclear plant is not just reactors.','lw5',0.1,(t,l,s)=>{dim(.08);});
B('is not just reactors.','pe5',0.1,(t,l,s)=>{dim(.08);});
B('It is thousands of trained workers','es5',0.1,(t,l,s)=>{dim(.08);});
B('trained workers, their families,','es1',0.1,(t,l,s)=>{dim(.08);});
B('homes, and the town','es3',0.1,(t,l,s)=>{dim(.08);});
B('Enerhodar that keeps them','es4',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us to our second question.','ex4',0.1,(t,l,s)=>{dim(.08);tag('7 · THE SECOND QUESTION',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('When this war ends, who will control Zaporizhzhia','ex6',0.1,(t,l,s)=>{dim(.08);});
B('will control Zaporizhzhia, and','ey3',0.1,(t,l,s)=>{dim(.08);});
B('anyone ever switch it','ey1',0.1,(t,l,s)=>{dim(.08);});
S('Right now, there are three answers on the table.',[34.6,47.53,9.6,10.0],(t,l,s)=>{zn(t,s.t0);[['RUSSIA: KEEP IT',RUC],['UKRAINE: GIVE IT BACK','#ffd500'],['U.S.: OUTSIDE OPERATOR','#3d8bff']].forEach(([n,c],i)=>{if(t>s.t0+.8+i*1.2)tagLbl(n,W/2-560+i*560,H-170,c,A(t,s.t0+.8+i*1.2,.3));});});
B('Russia wants to keep it, run it under Russian licences','es2',0.1,(t,l,s)=>{dim(.08);});
B('run it under Russian','ex5',0.1,(t,l,s)=>{dim(.08);});
B('sell power to whoever','ew5',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine wants it back, together with Enerhodar','ew4',0.1,(t,l,s)=>{dim(.08);});
B('together with Enerhodar, under','ew1',0.1,(t,l,s)=>{dim(.08);});
B('control and Ukrainian safety','ew3',0.1,(t,l,s)=>{dim(.08);});
B('And the United States has suggested a third way','ex4',0.1,(t,l,s)=>{dim(.08);});
B('suggested a third way:','zw11',0.1,(t,l,s)=>{dim(.08);});
B('outside operator, standing between','ew2',0.1,(t,l,s)=>{dim(.08);});
S('The IAEA has said the plant will need some kind of special status',[34.62,47.51,10.6,11.0],(t,l,s)=>{zn(t,s.t0);pin9(P9.en,'ENERHODAR',t,s.t0+.3,'#ffffff',{dy:55});ring9([34.62,47.505],230,t,s.t0+.8,'#9ff0ff',{w:6,dash:[18,10]});if(t>s.t0+1.6)tagLbl('SPECIAL STATUS?',W/2,H-150,'#9ff0ff',A(t,s.t0+1.6,.3));});
B('But no one has yet explained who would guard it','ew7',0.1,(t,l,s)=>{dim(.08);});
B('guard it, who would','ex7',0.1,(t,l,s)=>{dim(.08);});
B('who would take the','ex3',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','gq2',0.1,(t,l,s)=>{dim(.08);tag('8 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because there is a real argument that the danger at Zaporizhzhia is often exaggerated.','cq1',0.1,(t,l,s)=>{dim(.08);});
B('the danger at Zaporizhzhia','gq1',0.1,(t,l,s)=>{dim(.08);});
B('The reactors have been in cold shutdown for more than two years.','dw13',0.1,(t,l,s)=>{dim(.08);});
B('shutdown for more than','gw8',0.1,(t,l,s)=>{dim(.08);});
B('In that state, the fuel produces far less heat than in a running reactor.','dw8',0.1,(t,l,s)=>{dim(.08);});
B('less heat than in','gw5',0.1,(t,l,s)=>{dim(.08);});
B('If the pumps stopped for a while','dk2',0.1,(t,l,s)=>{dim(.08);});
B('operators would have far','dk4',0.1,(t,l,s)=>{dim(.08);});
B('cooling than they would','dk1',0.1,(t,l,s)=>{dim(.08);});
B('The IAEA itself has repeatedly reported that radiation levels at the site remain normal.','gw2',0.1,(t,l,s)=>{dim(.08);});
B('repeatedly reported that radiation','gw6',0.1,(t,l,s)=>{dim(.08);});
B('at the site remain','gw7',0.1,(t,l,s)=>{dim(.08);});
B('Even during ten days on diesel','dg2',0.1,(t,l,s)=>{dim(.08);});
B('diesel, water temperatures stayed','dg4',0.1,(t,l,s)=>{dim(.08);});
B('The plant\'s Russian management goes further.','dw12',0.1,(t,l,s)=>{dim(.08);});
B('It says all systems are functioning normally','cr3',0.1,(t,l,s)=>{dim(.08);});
B('normally, and that there','cr2',0.1,(t,l,s)=>{dim(.08);});
B('threat to nuclear or','cr1',0.1,(t,l,s)=>{dim(.08);});
B('And some argue that the louder the world talks','ls4',0.1,(t,l,s)=>{dim(.08);});
B('world talks about a','gq4',0.1,(t,l,s)=>{dim(.08);});
B('more this plant becomes','dq9',0.1,(t,l,s)=>{dim(.08);});
B('pressure, used by everyone,','dq6',0.1,(t,l,s)=>{dim(.08);});
B('All of that is fair.','kn2',2.9,(t,l,s)=>{dim(.08);});
B('But look at the trend.','ln2',0.1,(t,l,s)=>{dim(.08);});
S('The number of power lines has gone from ten to one.',[34.68,47.64,8.8,9.2],(t,l,s)=>{zn(t,s.t0);front(t,s.t0);lines10(t,s.t0,.4,.25,0);if(t>s.t0+3)tagLbl('10 → 1',W/2,H-150,'#ff3b2f',A(t,s.t0+3,.3));},{sx:[[0,'whoosh_long',-20]]});
B('The number of complete blackouts has climbed to twenty-eight.','dk6',0.1,(t,l,s)=>{dim(.08);chip('28 BLACKOUTS',0,330,t,s.t0+0.4,C.red);});
B('blackouts has climbed to','dg1',0.1,(t,l,s)=>{dim(.08);});
B('The number of local ceasefires needed just to fix the wires has reached nine.','dg3',0.1,(t,l,s)=>{dim(.08);chip('9 CEASEFIRES',0,330,t,s.t0+0.4,C.red);});
B('to fix the wires','ls2',0.1,(t,l,s)=>{dim(.08);});
B('And every winter, the margin gets thinner.','es2',1.6,(t,l,s)=>{dim(.08);});
B('the margin gets thinner.','es6',0.1,(t,l,s)=>{dim(.08);});
B('A cold reactor is safer than a hot one.','zq18',0.1,(t,l,s)=>{dim(.08);});
B('But a cold reactor that depends on a single line','kn1',0.1,(t,l,s)=>{dim(.08);});
B('a single line, crossing','kn3',0.1,(t,l,s)=>{dim(.08);});
B('a war with no','zq17',0.1,(t,l,s)=>{dim(.08);});
B('not a situation anyone','uq1',0.1,(t,l,s)=>{dim(.08);});
S('So where does this leave us?',[30.5,48.8,5.2,5.6],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.4});zn(t,s.t0+.3);[0,.8,1.6].forEach(d=>ring9(P9.zn,60+d*60,t,s.t0+.8+d,'#ffd23c',{w:4}));if(t>s.t0+2)tagLbl('6 REACTORS ON A FRONT LINE',W/2,H-150,'#ffd23c',A(t,s.t0+2,.3));});
B('Zaporizhzhia is no longer producing a single watt of electricity','kr3',0.1,(t,l,s)=>{dim(.08);});
B('single watt of electricity','kr2',0.1,(t,l,s)=>{dim(.08);});
B('Yet it may be one of the most valuable pieces of land in this entire war.','kr1',0.1,(t,l,s)=>{dim(.08);});
B('valuable pieces of land','ex1',0.1,(t,l,s)=>{dim(.08);});
S('For Russia, it is a trophy, and a bargaining chip.',[33.5,48.4,6.0,6.4],(t,l,s)=>{const ph=t-s.t0;if(ph<3.2)ru(t,s.t0,{fa:.55});else ru(t,s.t0,{fa:.3});if(ph>3.2&&ph<7)ua(t,s.t0+3.2,{fa:.6});zn(t,s.t0+.2);tagLbl(ph<3.2?'RUSSIA: A TROPHY':ph<7?'UKRAINE: 1/5 OF ITS POWER':'EUROPE: 6 REACTORS ON A FRONT LINE',W/2,H-150,ph<3.2?'#ff3b2f':ph<7?'#ffd500':'#9ff0ff',1);});
B('and a symbol of land','ex8',0.1,(t,l,s)=>{dim(.08);});
B('refuses to give up.','ex10',0.1,(t,l,s)=>{dim(.08);});
B('is six reactors, sitting','ex9',0.1,(t,l,s)=>{dim(.08);});
B('line, kept safe by','ex6',0.1,(t,l,s)=>{dim(.08);});
B('And there is one more thing to watch.','ew6',0.1,(t,l,s)=>{dim(.08);});
B('more thing to watch.','ex2',0.1,(t,l,s)=>{dim(.08);});
B('Every new Russian licence makes it harder to imagine the plant changing hands.','ex11',0.1,(t,l,s)=>{dim(.08);});
B('harder to imagine the','hs8',0.1,(t,l,s)=>{dim(.08);});
B('Every new blackout makes it harder to imagine it running safely.','pe6',0.1,(t,l,s)=>{dim(.08);});
B('harder to imagine it','lw2',0.1,(t,l,s)=>{dim(.08);});
B('At some point, those two trends will collide','lw8',0.1,(t,l,s)=>{dim(.08);});
B('trends will collide, at','lw9',0.1,(t,l,s)=>{dim(.08);});
B('negotiating table or on','lq3',0.1,(t,l,s)=>{dim(.08);});
S('So here is the question.',[34.6,47.53,9.0,9.4],(t,l,s)=>{zn(t,s.t0);front(t,s.t0+.2);[RUC,'#ffd500','#3d8bff'].forEach((c,i)=>ring9(P9.zn,70+i*40,t,s.t0+.6+i*.4,c,{w:5}));});
B('Should Europe\'s largest nuclear plant go back to Ukraine','lq4',0.1,(t,l,s)=>{dim(.08);});
B('back to Ukraine, stay','lq11',0.1,(t,l,s)=>{dim(.08);});
B('be handed to a','lq7',0.1,(t,l,s)=>{dim(.08);});
B('like the United States','lq1',0.1,(t,l,s)=>{dim(.08);});
B('And should anyone switch it on again before this war is truly over?','lq8',0.1,(t,l,s)=>{dim(.08);});
B('again before this war','lw6',0.1,(t,l,s)=>{dim(.08);});
B('Tell us what you think in the comments.','kr3',3.23,(t,l,s)=>{dim(.08);});
S('And if you want to see what happens next, subscribe to Terrafile',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_pond',t,s,'Zaporizhzhia NPP, June 2023 · IAEA Imagebank (CC BY 2.0)');});
