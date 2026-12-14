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
// ======================= TF04 MAPS — NATO'S EASTERN FLANK =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c';
Object.assign(P9,{vie:[16.37,48.21],rig:[24.11,56.95],tal:[24.75,59.44],buc:[26.10,44.43],sof:[23.32,42.70],bra:[17.11,48.15],bud:[19.04,47.50],hel:[24.94,60.17],min:[27.56,53.90],kyiv:[30.52,50.45],rud:[25.27,54.38],dev:[24.38,44.08],mkb:[28.49,44.36],bru:[4.35,50.85],gen:[6.14,46.20],abu:[54.37,24.45],ber2:[13.40,52.52],prg:[14.42,50.08],tapa:[25.96,59.26],adazi:[24.32,57.07],ruk:[24.22,55.10],orzysz:[21.95,53.80],cincu:[24.79,45.92],novo:[25.97,42.48],lest:[17.70,48.45],tata:[18.33,47.65],rov:[25.72,66.50],crim:[34.1,44.9],sepl:[22.6,50.2]});
const POST97=['616','203','348','233','428','440','642','100','703','705'];
const LATER=['8','191','499','807','246','752'];
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.45,lw:3});}
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.5,lw:3});}
function by(t,t0){liftId('112',t,t0,'#ffffff',{h:8,fa:.4,lw:3});}
function blue(ids,t,t0,fa,st){ids.forEach((id,i)=>liftId(id,t,t0+i*(st??.12),NB,{h:8,fa:fa??.6,lw:3}));}
const BG={war:P9.orzysz,tal:P9.tapa,rig:P9.adazi,vil:P9.ruk,buc:P9.cincu,sof:P9.novo,bra:P9.lest,bud:P9.tata,hel:P9.rov};
// ---- COLD OPEN ----
// ---- 2021 ----
// ---- ROMANIA / US TROOPS ----
// ---- DIGGING IN ----
// ---- THE OTHER SIDE ----
// ---- SIGNALS / CLOSE ----

Object.assign(V,{ub2:['foot/tf04/ub2.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],aw4:['foot/tf04/aw4.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],os1:['foot/tf04/os1.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],os3:['foot/tf04/os3.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],os8:['foot/tf04/os8.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],os2:['foot/tf04/os2.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],lv13:['foot/tf04/lv13.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],os5:['foot/tf04/os5.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],os6:['foot/tf04/os6.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],os7:['foot/tf04/os7.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],uc2:['foot/tf04/uc2.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ma1:['foot/tf04/ma1.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],aw1:['foot/tf04/aw1.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],aw8:['foot/tf04/aw8.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],ub1:['foot/tf04/ub1.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],ub3:['foot/tf04/ub3.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],hb1:['foot/tf04/hb1.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb20:['foot/tf04/hb20.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],gx1:['foot/tf04/gx1.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx3:['foot/tf04/gx3.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx7:['foot/tf04/gx7.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],hn1:['foot/tf04/hn1.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn12:['foot/tf04/hn12.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn7:['foot/tf04/hn7.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],kp6:['foot/tf04/kp6.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],hr2:['foot/tf04/hr2.mp4','Sergei Ryabkov briefing, Geneva, 10 Jan 2022 (archive) · Russian MFA'],km4:['foot/tf04/km4.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km5:['foot/tf04/km5.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],kp1:['foot/tf04/kp1.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],kp7:['foot/tf04/kp7.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],he1:['foot/tf04/he1.mp4','Czech Republic, Hungary & Poland join NATO, 12 Mar 1999 (archive) · Truman Library'],he2:['foot/tf04/he2.mp4','Czech Republic, Hungary & Poland join NATO, 12 Mar 1999 (archive) · Truman Library'],he3:['foot/tf04/he3.mp4','Czech Republic, Hungary & Poland join NATO, 12 Mar 1999 (archive) · Truman Library'],hb22:['foot/tf04/hb22.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb5:['foot/tf04/hb5.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],km7:['foot/tf04/km7.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km8:['foot/tf04/km8.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hb13:['foot/tf04/hb13.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],kp3:['foot/tf04/kp3.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],hs1:['foot/tf04/hs1.mp4','Jens Stoltenberg, Brussels, 12 Jan 2022 (archive) · NATO'],hn3:['foot/tf04/hn3.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],kp2:['foot/tf04/kp2.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],hb16:['foot/tf04/hb16.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],km6:['foot/tf04/km6.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hb3:['foot/tf04/hb3.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb8:['foot/tf04/hb8.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],km11:['foot/tf04/km11.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hb2:['foot/tf04/hb2.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],kp4:['foot/tf04/kp4.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],kp8:['foot/tf04/kp8.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],hn4:['foot/tf04/hn4.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn9:['foot/tf04/hn9.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn8:['foot/tf04/hn8.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],ab1:['foot/tf04/ab1.mp4','US–Russia–Ukraine talks, Abu Dhabi, 10 Nov 2026 · Akhbar Al Emarat'],ab4:['foot/tf04/ab4.mp4','US–Russia–Ukraine talks, Abu Dhabi, 10 Nov 2026 · Akhbar Al Emarat'],ab3:['foot/tf04/ab3.mp4','US–Russia–Ukraine talks, Abu Dhabi, 10 Nov 2026 · Akhbar Al Emarat'],ab2:['foot/tf04/ab2.mp4','US–Russia–Ukraine talks, Abu Dhabi, 10 Nov 2026 · Akhbar Al Emarat'],hb19:['foot/tf04/hb19.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],km9:['foot/tf04/km9.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hb17:['foot/tf04/hb17.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb14:['foot/tf04/hb14.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb7:['foot/tf04/hb7.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],km13:['foot/tf04/km13.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km2:['foot/tf04/km2.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km1:['foot/tf04/km1.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hb12:['foot/tf04/hb12.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb9:['foot/tf04/hb9.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],os4:['foot/tf04/os4.mp4','OSCE Permanent Council, Vienna, Sep 2026 (generic) · OSCE PA'],km10:['foot/tf04/km10.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hn5:['foot/tf04/hn5.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn16:['foot/tf04/hn16.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],mr1:['foot/tf04/mr1.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],pg7:['foot/tf04/pg7.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],mr4:['foot/tf04/mr4.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],mr9:['foot/tf04/mr9.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],pg2:['foot/tf04/pg2.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],mr2:['foot/tf04/mr2.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],mr5:['foot/tf04/mr5.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],mr6:['foot/tf04/mr6.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],mr3:['foot/tf04/mr3.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],uc4:['foot/tf04/uc4.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ae8:['foot/tf04/ae8.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],uc3:['foot/tf04/uc3.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ae6:['foot/tf04/ae6.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],nd1:['foot/tf04/nd1.mp4','Nicușor Dan, 11 Mar 2026 · presidency.ro'],uc9:['foot/tf04/uc9.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ub7:['foot/tf04/ub7.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],ml1:['foot/tf04/ml1.mp4','Counter-drone training, MK Air Base, Romania, Mar 2025 · DVIDS/US Army'],ml3:['foot/tf04/ml3.mp4','Counter-drone training, MK Air Base, Romania, Mar 2025 · DVIDS/US Army'],ml2:['foot/tf04/ml2.mp4','Counter-drone training, MK Air Base, Romania, Mar 2025 · DVIDS/US Army'],ru1:['foot/tf04/ru1.mp4','Mark Rutte, Brussels, 1 Dec 2026 · NATO'],aw2:['foot/tf04/aw2.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],ub8:['foot/tf04/ub8.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],aw3:['foot/tf04/aw3.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],aw9:['foot/tf04/aw9.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],aw6:['foot/tf04/aw6.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],pg1:['foot/tf04/pg1.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],mr8:['foot/tf04/mr8.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],ae2:['foot/tf04/ae2.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],ub10:['foot/tf04/ub10.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],ub4:['foot/tf04/ub4.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],pg6:['foot/tf04/pg6.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],pg3:['foot/tf04/pg3.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],pg4:['foot/tf04/pg4.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],ub6:['foot/tf04/ub6.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],ub11:['foot/tf04/ub11.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],uc1:['foot/tf04/uc1.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],uc5:['foot/tf04/uc5.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ua1:['foot/tf04/ua1.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],aw12:['foot/tf04/aw12.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],uc6:['foot/tf04/uc6.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],mr7:['foot/tf04/mr7.mp4','101st Airborne, MK Air Base, Romania, 2024 · DVIDS/US Army'],uc8:['foot/tf04/uc8.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],ae5:['foot/tf04/ae5.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],aw11:['foot/tf04/aw11.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],aw7:['foot/tf04/aw7.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],lv1:['foot/tf04/lv1.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],lv4:['foot/tf04/lv4.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],pg5:['foot/tf04/pg5.mp4','The Pentagon, 2023 (archive) · DVIDS/DoD'],ub9:['foot/tf04/ub9.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],aw5:['foot/tf04/aw5.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],rh1:['foot/tf04/rh1.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS'],rh6:['foot/tf04/rh6.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS'],ub5:['foot/tf04/ub5.mp4','NATO battlegroup Poland live-fire, Jul 2025 · NATO via DVIDS'],ae1:['foot/tf04/ae1.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],ae4:['foot/tf04/ae4.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],hb21:['foot/tf04/hb21.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb6:['foot/tf04/hb6.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb18:['foot/tf04/hb18.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb15:['foot/tf04/hb15.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],ae3:['foot/tf04/ae3.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],uc7:['foot/tf04/uc7.mp4','US tanks, Bemowo Piskie, Poland, Jul 2025 · DVIDS/US Army'],aw10:['foot/tf04/aw10.mp4','NATO AWACS patrol, Eastern Sentry, Sep 2025 · NATO via DVIDS'],ae7:['foot/tf04/ae7.mp4','Aegis Ashore, Deveselu, Romania, 2016 (archive) · DVIDS/US Navy'],ma5:['foot/tf04/ma5.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],rh2:['foot/tf04/rh2.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS'],rh5:['foot/tf04/rh5.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS'],ac1:['foot/tf04/ac1.mp4','Aegis Ashore control centre, Deveselu, 2016 (archive) · DVIDS/US Navy'],ua3:['foot/tf04/ua3.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],ma6:['foot/tf04/ma6.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],za1:['foot/tf04/za1.mp4','Putin at Zapad-2025, 16 Sep 2025 · Kremlin'],za2:['foot/tf04/za2.mp4','Putin at Zapad-2025, 16 Sep 2025 · Kremlin'],gx2:['foot/tf04/gx2.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx9:['foot/tf04/gx9.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx4:['foot/tf04/gx4.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gp1:['foot/tf04/gp1.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],sw4:['foot/tf04/sw4.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],gc1:['foot/tf04/gc1.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc7:['foot/tf04/gc7.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc2:['foot/tf04/gc2.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc3:['foot/tf04/gc3.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc6:['foot/tf04/gc6.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc5:['foot/tf04/gc5.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc4:['foot/tf04/gc4.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gc8:['foot/tf04/gc8.mp4','Brigade base construction, Rūdninkai, Lithuania, 2026 · Lithuanian MoD'],gx8:['foot/tf04/gx8.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx12:['foot/tf04/gx12.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gx6:['foot/tf04/gx6.mp4','German brigade exercise, Lithuania, Jun 2026 · Bundeswehr'],gp3:['foot/tf04/gp3.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],gp10:['foot/tf04/gp10.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],gp5:['foot/tf04/gp5.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],dz3:['foot/tf04/dz3.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],sw5:['foot/tf04/sw5.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],lv6:['foot/tf04/lv6.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],sw1:['foot/tf04/sw1.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],sw3:['foot/tf04/sw3.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],sw6:['foot/tf04/sw6.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],sw9:['foot/tf04/sw9.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],sw2:['foot/tf04/sw2.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],sw8:['foot/tf04/sw8.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],lv5:['foot/tf04/lv5.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],lv3:['foot/tf04/lv3.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],ud2:['foot/tf04/ud2.mp4','Forward Land Forces, Bemowo Piskie, Nov 2025 · DVIDS/US Army'],lv12:['foot/tf04/lv12.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],gp4:['foot/tf04/gp4.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],lv8:['foot/tf04/lv8.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],dz5:['foot/tf04/dz5.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],ud1:['foot/tf04/ud1.mp4','Forward Land Forces, Bemowo Piskie, Nov 2025 · DVIDS/US Army'],lv7:['foot/tf04/lv7.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],dz4:['foot/tf04/dz4.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],bs1:['foot/tf04/bs1.mp4','NATO battlegroup Slovakia, 2026 · NATO'],bs2:['foot/tf04/bs2.mp4','NATO battlegroup Slovakia, 2026 · NATO'],bs5:['foot/tf04/bs5.mp4','NATO battlegroup Slovakia, 2026 · NATO'],dz1:['foot/tf04/dz1.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],dz2:['foot/tf04/dz2.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],sw11:['foot/tf04/sw11.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],ud3:['foot/tf04/ud3.mp4','Forward Land Forces, Bemowo Piskie, Nov 2025 · DVIDS/US Army'],lv2:['foot/tf04/lv2.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],lv11:['foot/tf04/lv11.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],dz8:['foot/tf04/dz8.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],dz7:['foot/tf04/dz7.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],sw10:['foot/tf04/sw10.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],dz6:['foot/tf04/dz6.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],tu1:['foot/tf04/tu1.mp4','Donald Tusk, Warsaw, Mar 2025 · KPRM'],lv9:['foot/tf04/lv9.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],dz9:['foot/tf04/dz9.mp4','Exercise Dzielny Dzik, Orzysz, Poland, 2026 · Polska Zbrojna'],sw7:['foot/tf04/sw7.mp4','Exercise Brave Griffin near Suwałki Gap, May 2026 · Lithuanian MoD'],km3:['foot/tf04/km3.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km12:['foot/tf04/km12.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],na1:['foot/tf04/na1.mp4','Karol Nawrocki, Ankara, 8 Jul 2026 · president.pl'],lv14:['foot/tf04/lv14.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],lv10:['foot/tf04/lv10.mp4','US troops, Vilnius parade, 23 Nov 2026 · DVIDS/V Corps'],fn5:['foot/tf04/fn5.mp4','Finnish Navy ships, Baltic, 2024 (illustrative) · Finnish Defence Forces'],pt1:['foot/tf04/pt1.mp4','Patriot training, Poland, 2016 (archive) · NATO via DVIDS'],lp3:['foot/tf04/lp3.mp4','US troops, Pabradė, Lithuania, 16 Nov 2026 · DVIDS/V Corps'],gb1:['foot/tf04/gb1.mp4','German brigade in Lithuania, 2026 · Bundeswehr'],lp4:['foot/tf04/lp4.mp4','US troops, Pabradė, Lithuania, 16 Nov 2026 · DVIDS/V Corps'],ua5:['foot/tf04/ua5.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],pm3:['foot/tf04/pm3.mp4','Polish Patriot battery, 2022 (illustrative archive) · Polish MoD'],pm2:['foot/tf04/pm2.mp4','Polish Patriot battery, 2022 (illustrative archive) · Polish MoD'],fn4:['foot/tf04/fn4.mp4','Finnish Navy ships, Baltic, 2024 (illustrative) · Finnish Defence Forces'],fn1:['foot/tf04/fn1.mp4','Finnish Navy ships, Baltic, 2024 (illustrative) · Finnish Defence Forces'],fn2:['foot/tf04/fn2.mp4','Finnish Navy ships, Baltic, 2024 (illustrative) · Finnish Defence Forces'],fn3:['foot/tf04/fn3.mp4','Finnish Navy ships, Baltic, 2024 (illustrative) · Finnish Defence Forces'],pm1:['foot/tf04/pm1.mp4','Polish Patriot battery, 2022 (illustrative archive) · Polish MoD'],pm4:['foot/tf04/pm4.mp4','Polish Patriot battery, 2022 (illustrative archive) · Polish MoD'],ua2:['foot/tf04/ua2.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],gb2:['foot/tf04/gb2.mp4','German brigade in Lithuania, 2026 · Bundeswehr'],ma2:['foot/tf04/ma2.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],ua6:['foot/tf04/ua6.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],gp7:['foot/tf04/gp7.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],gp9:['foot/tf04/gp9.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],ma3:['foot/tf04/ma3.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],ma7:['foot/tf04/ma7.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],ma4:['foot/tf04/ma4.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],ma8:['foot/tf04/ma8.mp4','101st Airborne, MK Air Base, Romania, May 2025 · DVIDS/US Army'],ua4:['foot/tf04/ua4.mp4','Operation Winter Falcon, Drawsko, Poland, Jan 2026 · DVIDS/US Army'],lp2:['foot/tf04/lp2.mp4','US troops, Pabradė, Lithuania, 16 Nov 2026 · DVIDS/V Corps'],lp1:['foot/tf04/lp1.mp4','US troops, Pabradė, Lithuania, 16 Nov 2026 · DVIDS/V Corps'],gp8:['foot/tf04/gp8.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],gp6:['foot/tf04/gp6.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],gp2:['foot/tf04/gp2.mp4','Boris Pistorius visits Rūdninkai, 1 Dec 2026 · BTB-concept'],hn6:['foot/tf04/hn6.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn2:['foot/tf04/hn2.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn10:['foot/tf04/hn10.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],es1:['foot/tf04/es1.mp4','Eastern Sentry, Sep 2025 · NATO SHAPE'],es5:['foot/tf04/es5.mp4','Eastern Sentry, Sep 2025 · NATO SHAPE'],es7:['foot/tf04/es7.mp4','Eastern Sentry, Sep 2025 · NATO SHAPE'],kp9:['foot/tf04/kp9.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],pu1:['foot/tf04/pu1.mp4','Vladimir Putin, Kremlin, 1 Dec 2021 (archive) · kremlin.ru'],kp5:['foot/tf04/kp5.mp4','Baltic Fleet training, Kaliningrad region, 2017 (archive) · Russian MoD'],hf1:['foot/tf04/hf1.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],hf5:['foot/tf04/hf5.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],hf2:['foot/tf04/hf2.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],hf3:['foot/tf04/hf3.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],hf4:['foot/tf04/hf4.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],hf6:['foot/tf04/hf6.mp4','NATO–Russia Founding Act signing, Paris, 27 May 1997 (archive) · Clinton Library'],km14:['foot/tf04/km14.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],km15:['foot/tf04/km15.mp4','Baltic Fleet marines, Kaliningrad, Apr 2020 (archive) · Russian MoD'],hn15:['foot/tf04/hn15.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn14:['foot/tf04/hn14.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hb10:['foot/tf04/hb10.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb11:['foot/tf04/hb11.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hb4:['foot/tf04/hb4.mp4','Russian troops arrive in Belarus, 19 Jan 2022 (archive) · Russian MoD'],hn13:['foot/tf04/hn13.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],hn11:['foot/tf04/hn11.mp4','Russian units redeploy to Belarus, 29 Jan 2022 (archive) · Russian MoD'],la1:['foot/tf04/la1.mp4','Sergei Lavrov, Doha, 5 Dec 2026 · Russian MFA'],zb1:['foot/tf04/zb1.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],zb6:['foot/tf04/zb6.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],zb4:['foot/tf04/zb4.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],zb5:['foot/tf04/zb5.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],zb2:['foot/tf04/zb2.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],zb3:['foot/tf04/zb3.mp4','Zapad-2025 exercise, Belarus, 15 Sep 2025 · VoenTV (Belarus MoD)'],hy5:['foot/tf04/hy5.mp4','Rail sabotage site, Mika, Poland, 17 Nov 2025 · naTemat.pl'],hy3:['foot/tf04/hy3.mp4','Rail sabotage site, Mika, Poland, 17 Nov 2025 · naTemat.pl'],es4:['foot/tf04/es4.mp4','Eastern Sentry, Sep 2025 · NATO SHAPE'],hy6:['foot/tf04/hy6.mp4','Rail sabotage site, Mika, Poland, 17 Nov 2025 · naTemat.pl'],hy7:['foot/tf04/hy7.mp4','Rail sabotage site, Mika, Poland, 17 Nov 2025 · naTemat.pl'],es2:['foot/tf04/es2.mp4','Eastern Sentry, Sep 2025 · NATO SHAPE'],hy4:['foot/tf04/hy4.mp4','Rail sabotage site, Mika, Poland, 17 Nov 2025 · naTemat.pl'],rh3:['foot/tf04/rh3.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS'],rh4:['foot/tf04/rh4.mp4','US unit welcome-home, Fort Riley, Oct 2026 (routine rotation) · DVIDS']});
S('On a Sunday in early December',[22,52,4.3,4.6],(t,l,s)=>{ru(t,s.t0);blue(POST97,t,s.t0+.3,.45,.06);pin9(P9.vie,'VIENNA',t,s.t0+1.0,'#ffffff',{dy:-55});ring9(P9.vie,70,t,s.t0+1.3,YL,{dash:[10,8]});if(t>s.t0+1.8)tagLbl('RUSSIA\'S DEMAND · 6 DEC 2026',W/2,H-150,YL,A(t,s.t0+1.8,.3));},{sx:[[0,'whoosh_long',-20]]});
B('had not heard out loud','ub2',0.1,(t,l,s)=>{dim(.08);});
B('five years her','aw4',0.1,(t,l,s)=>{dim(.08);});
B('Her name is Yulia','os1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('She leads Russia\'s delegation at the military security talks in Vienna.','os3',0.1,(t,l,s)=>{dim(.08);});
B('military security talks','os8',0.1,(t,l,s)=>{dim(.08);});
B('And her message was simple.','os2',0.1,(t,l,s)=>{dim(.08);});
S('America and its NATO allies, she said, should pull their forces out',[30,50,4,4],(t,l,s)=>stmt('img_ss_demand',null,null,'','',t,s,C.amber,{src:'TLDR Daily News, citing Kyiv Post · 6 Dec 2026'}));
S('In practice, that means Poland.',[23,51,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});blue(POST97,t,s.t0+.2,.65,.25);if(t>s.t0+2.4)tagLbl('NATO MEMBERS THAT JOINED AFTER 1997',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('and chose to join nato','lv13',0.1,(t,l,s)=>{dim(.08);});
S('She even offered a model.',[24,53,4.4,4.7],(t,l,s)=>{ru(t,s.t0);[[P9.ber2,P9.mos],[P9.war,P9.mos],[P9.rig,P9.mos],[P9.bud,[33,51]]].forEach(([a,b],i)=>neon([a,b],t,s.t0+.5+i*.3,1.6,RUC,{w:5,dash:[14,10]}));if(t>s.t0+2.2)tagLbl('SOVIET TROOPS LEAVE · EARLY 1990s',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('Now it was the West\'s turn to do the same','os5',0.1,(t,l,s)=>{dim(.08);});
B('same and build','os6',0.1,(t,l,s)=>{dim(.08);});
B('new security architecture','os7',0.1,(t,l,s)=>{dim(.08);});
B('Within a day, the answers came back.','uc2',0.1,(t,l,s)=>{dim(.08);});
B('Romania called the demand unacceptable.','ma1',0.1,(t,l,s)=>{dim(.08);});
B('NATO\'s Secretary General said it would not happen','aw1',0.1,(t,l,s)=>{dim(.08);});
B('and would not','aw8',0.1,(t,l,s)=>{dim(.08);});
S('And one week later, the president of Poland told a British newspaper',[19.5,52,6.2,6.5],(t,l,s)=>{blue(['616'],t,s.t0,.65);ru(t,s.t0+.1,{fa:.35});liftKal(t,s.t0+.1,{h:18});pin9(P9.war,'WARSAW',t,s.t0+.4,'#ffffff',{dy:-55});icon3('flagw_airbase',P9.orzysz,90,t,s.t0+1.0,{lab:'PERMANENT US BASE?',col:YL});},{sx:[[0,'whoosh_long',-20]]});
B('So two questions hang over NATO\'s eastern border tonight.','ub1',0.1,(t,l,s)=>{dim(.08);});
B('eastern border tonight','ub3',0.1,(t,l,s)=>{dim(.08);});
B('What exactly is Moscow asking for, and why is it asking now?','hb1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('and why is','hb20',0.1,(t,l,s)=>{dim(.08);});
B('And if Russia wants NATO out, why is NATO digging in','gx1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('why is nato','gx3',0.1,(t,l,s)=>{dim(.08);});
B('any time since','gx7',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, we have to start with the last time','hn1',0.1,(t,l,s)=>{dim(.08);});
B('time russia made','hn12',0.1,(t,l,s)=>{dim(.08);});
B('that time it','hn7',0.1,(t,l,s)=>{dim(.08);});
S('In December 2021, Russia published two draft treaties.',[14,53,3.9,4.2],(t,l,s)=>{ru(t,s.t0);pin9(P9.mos,'MOSCOW',t,s.t0+.3,'#ffffff',{dy:-55});pin9(P9.bru,'NATO HQ',t,s.t0+.6,NB,{dy:-55});neon([P9.mos,[25,56],P9.bru],t,s.t0+1.0,1.4,RUC,{w:5});neon([P9.mos,[10,60],[-20,55]],t,s.t0+1.4,1.4,RUC,{w:5,dash:[14,10]});if(t>s.t0+2.2)tagLbl('17 DEC 2021 · TWO DRAFT TREATIES',W/2,H-150,YL,A(t,s.t0+2.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('the other was addressed to','kp6',0.1,(t,l,s)=>{dim(.08);});
B('They asked for a lot.','hr2',0.1,(t,l,s)=>{dim(.08);tag('1 · THE LAST TIME',t,s.t0,C.amber);});
B('no more nato','km4',0.1,(t,l,s)=>{dim(.08);});
B('including ukraine no','km5',0.1,(t,l,s)=>{dim(.08);});
B('No intermediate-range missiles near Russia.','kp1',0.1,(t,l,s)=>{dim(.08);});
B('near russia and','kp7',0.1,(t,l,s)=>{dim(.08);});
B('And one line that matters more than all the others today','he1',0.1,(t,l,s)=>{dim(.08);});
B('today no nato','he2',0.1,(t,l,s)=>{dim(.08);});
B('weapons in the','he3',0.1,(t,l,s)=>{dim(.08);});
B('after may 1997','hb22',0.1,(t,l,s)=>{dim(.08);});
S('Think about what that list actually covers.',[22,50,4.5,4.8],(t,l,s)=>{ru(t,s.t0,{fa:.35});blue(['616','203','348'],t,s.t0+.4,.7,.15);blue(['233','428','440','642','100','703','705'],t,s.t0+2.0,.7,.12);blue(LATER,t,s.t0+4.2,.6,.1);const k=t<s.t0+2.0?'1999':t<s.t0+4.2?'2004':'AND LATER';if(t>s.t0+.8)tagLbl('JOINED NATO: '+k,W/2,H-150,YL,1);});
B('In other words, about half of NATO\'s members','hb5',0.1,(t,l,s)=>{dim(.08);});
B('members would have','km7',0.1,(t,l,s)=>{dim(.08);});
B('class territory where','km8',0.1,(t,l,s)=>{dim(.08);});
B('promise protection but','hb13',0.1,(t,l,s)=>{dim(.08);});
B('station the soldiers','kp3',0.1,(t,l,s)=>{dim(.08);});
B('On January 26th, 2022, Washington and NATO sent their written replies.','hs1',0.1,(t,l,s)=>{dim(.08);});
B('washington and nato','hn3',0.1,(t,l,s)=>{dim(.08);});
B('replies they rejected','kp2',0.1,(t,l,s)=>{dim(.08);});
B('They offered talks on missiles, exercises and transparency instead.','hb16',0.1,(t,l,s)=>{dim(.08);});
B('and transparency instead','km6',0.1,(t,l,s)=>{dim(.08);});
B('Moscow said its fundamental concerns had been ignored.','hb3',0.1,(t,l,s)=>{dim(.08);});
B('had been ignored','hb8',0.1,(t,l,s)=>{dim(.08);});
S('Four weeks later, on February 24th, 2022',[32,50,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.5});by(t,s.t0+.1);[[[37,51.5],P9.kyiv],[[28,52.5],[30.4,51]],[[38,49],[36.3,49.9]],[[34,45.2],[33.5,46.7]]].forEach(([a,b],i)=>neon([a,b],t,s.t0+.5+i*.25,1.2,RUC,{w:7}));if(t>s.t0+1.8)tagLbl('24 FEB 2022 · FULL-SCALE INVASION',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('repeats the same idea in','km11',0.1,(t,l,s)=>{dim(.08);});
B('five years later','hb2',0.1,(t,l,s)=>{dim(.08);});
B('eastern border do','kp4',0.1,(t,l,s)=>{dim(.08);});
B('proposal about arms','kp8',0.1,(t,l,s)=>{dim(.08);});
B('They hear an echo.','hn4',0.1,(t,l,s)=>{dim(.08);});
B('this time there','hn9',0.1,(t,l,s)=>{dim(.08);});
B('detail worth noticing','hn8',0.1,(t,l,s)=>{dim(.08);});
S('According to reports, Moscow first raised the idea privately',[38,40,3.2,3.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});pin9(P9.abu,'ABU DHABI · PRIVATE TALKS',t,s.t0+.4,YL,{dy:-55});pin9(P9.vie,'VIENNA · PUBLIC',t,s.t0+1.0,'#ffffff',{dy:-55});neon([P9.abu,[40,40],P9.vie],t,s.t0+1.3,1.4,YL,{w:4,dash:[12,9]});});
B('That matters because of where the world is right now.','ab1',0.1,(t,l,s)=>{dim(.08);});
B('right now american','ab4',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian and russian','ab3',0.1,(t,l,s)=>{dim(.08);});
B('talking about how','ab2',0.1,(t,l,s)=>{dim(.08);});
B('On December 4th, officials from the United States','hb19',0.1,(t,l,s)=>{dim(.08);});
B('united states the','km9',0.1,(t,l,s)=>{dim(.08);});
B('nato and europe\'s','hb17',0.1,(t,l,s)=>{dim(.08);});
B('powers said in','hb14',0.1,(t,l,s)=>{dim(.08);});
B('that they were','hb7',0.1,(t,l,s)=>{dim(.08);});
B('prepared for talks','km13',0.1,(t,l,s)=>{dim(.08);});
B('guarantees after the','km2',0.1,(t,l,s)=>{dim(.08);});
B('So Moscow\'s demand does not land in an empty room.','km1',0.1,(t,l,s)=>{dim(.08);});
B('in an empty','hb12',0.1,(t,l,s)=>{dim(.08);});
B('lands in the','hb9',0.1,(t,l,s)=>{dim(.08);});
B('And the question it really asks is this.','os4',0.1,(t,l,s)=>{dim(.08);});
B('if there is','km10',0.1,(t,l,s)=>{dim(.08);});
B('will part of the price be paid by Poland, Romania and the Baltic states?','hn5',0.1,(t,l,s)=>{dim(.08);});
B('romania and the','hn16',0.1,(t,l,s)=>{dim(.08);});
B('Romania answered first.','mr1',0.1,(t,l,s)=>{dim(.08);tag('2 · THE ANSWER',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Foreign Minister Dan Neh-koo-lah-ES-koo said Russia\'s demands were unacceptable.',[30,50,4,4],(t,l,s)=>stmt('img_ss_aljazeera',null,null,'','',t,s,C.amber,{src:'Al Jazeera · 7 Dec 2026'}));
B('Romania, he said, had made a sovereign decision','pg7',0.1,(t,l,s)=>{dim(.08);});
B('decision to host','mr4',0.1,(t,l,s)=>{dim(.08);});
B('and any logic','mr9',0.1,(t,l,s)=>{dim(.08);});
B('had to be','pg2',0.1,(t,l,s)=>{dim(.08);});
B('That phrase, spheres of influence, is the heart of this whole story.','mr2',0.1,(t,l,s)=>{dim(.08);});
B('is the heart','mr5',0.1,(t,l,s)=>{dim(.08);});
B('is the idea','mr6',0.1,(t,l,s)=>{dim(.08);});
B('what smaller neighbours','mr3',0.1,(t,l,s)=>{dim(.08);});
B('And for countries like Romania, which spent more than four decades','uc4',0.1,(t,l,s)=>{dim(.08);});
B('than four decades','ae8',0.1,(t,l,s)=>{dim(.08);});
B('bloc it is','uc3',0.1,(t,l,s)=>{dim(.08);});
B('idea it is','ae6',0.1,(t,l,s)=>{dim(.08);});
S('Romania also has a very practical reason to say no.',[27,46.5,5.8,6.1],(t,l,s)=>{blue(['642'],t,s.t0,.65);ua(t,s.t0+.1);liftId('498',t,s.t0+.2,'#ffffff',{h:8,fa:.35,lw:2});pin9(P9.buc,'BUCHAREST',t,s.t0+.4,'#ffffff',{dy:-55});neon([[22.9,47.95],[24.9,47.75],[26.6,48.25],[28.2,47.9],[29.0,46.7],[28.2,45.45],[29.7,45.2]],t,s.t0+.8,1.8,YL,{w:7});[[29.2,45.6],[28.5,45.3]].forEach((p,i)=>mover('flagw_drone',[[31,46],p],t,s.t0+1.8+i*.4,1.2,RUC,{L:55}));if(t>s.t0+2.4)tagLbl('600+ KM BORDER WITH UKRAINE',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('Its president, Nee-koo-SHOR Dan, says Russia','nd1',0.1,(t,l,s)=>{dim(.08);});
B('russia is already','uc9',0.1,(t,l,s)=>{dim(.08);});
B('war against his','ub7',0.1,(t,l,s)=>{dim(.08);});
B('drones crossing into Romanian airspace','ml1',0.1,(t,l,s)=>{dim(.08);});
B('cyberattacks disinformation and','ml3',0.1,(t,l,s)=>{dim(.08);});
B('and sabotage then','ml2',0.1,(t,l,s)=>{dim(.08);});
B('Then came NATO itself.','ru1',0.1,(t,l,s)=>{dim(.08);});
B('secretary general mark','aw2',0.1,(t,l,s)=>{dim(.08);});
B('russian demands will','ub8',0.1,(t,l,s)=>{dim(.08);});
B('will not be','aw3',0.1,(t,l,s)=>{dim(.08);});
B('NATO, he said, is a defensive alliance.','aw9',0.1,(t,l,s)=>{dim(.08);});
B('defensive alliance but','aw6',0.1,(t,l,s)=>{dim(.08);});
B('But here is where it gets more complicated.','pg1',0.1,(t,l,s)=>{dim(.08);});
B('According to Al Jazeera, European officials do not want','mr8',0.1,(t,l,s)=>{dim(.08);});
B('european officials do','ae2',0.1,(t,l,s)=>{dim(.08);});
B('architecture discussed at','ub10',0.1,(t,l,s)=>{dim(.08);});
B('this stage of','ub4',0.1,(t,l,s)=>{dim(.08);});
B('But American officials have suggested that Washington is open','pg6',0.1,(t,l,s)=>{dim(.08);});
B('that washington is','pg3',0.1,(t,l,s)=>{dim(.08);});
B('to that kind','pg4',0.1,(t,l,s)=>{dim(.08);});
B('And that small difference is exactly why the eastern flank is nervous.','ub6',0.1,(t,l,s)=>{dim(.08);});
B('why the eastern','ub11',0.1,(t,l,s)=>{dim(.08);});
B('Because the troops Moscow wants gone are, to a large extent, American troops.','uc1',0.1,(t,l,s)=>{dim(.08);});
B('large extent american','uc5',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s put numbers on that.','ua1',0.1,(t,l,s)=>{dim(.08);});
S('According to the Sunday Times interview with Poland\'s president',[19.5,52,5.9,6.2],(t,l,s)=>{blue(['616'],t,s.t0,.6);ru(t,s.t0+.1,{fa:.3});liftKal(t,s.t0+.1,{h:18});bars9([['IN POLAND',10000,'#3d8bff'],['REST OF EUROPE',90000,'#8fa3b8']],t,s.t0+.8,W-640,H-190,{bw:200,hmax:330});if(t>s.t0+2.2)tagLbl('US TROOPS · SUNDAY TIMES, 13 DEC',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('roughly ninety thousand more are','aw12',0.1,(t,l,s)=>{dim(.08);});
B('are spread across','uc6',0.1,(t,l,s)=>{dim(.08);});
S('In Romania, the number is much smaller',[25.5,45.8,6.4,6.7],(t,l,s)=>{blue(['642'],t,s.t0,.6);ua(t,s.t0+.1,{fa:.35});icon3('flagw_airbase',P9.mkb,80,t,s.t0+.4,{lab:'MIHAIL KOGĂLNICEANU',col:YL});bars9([['BEFORE',1700,'#8fa3b8'],['NOW',1172,'#3d8bff']],t,s.t0+.9,300,H-190,{bw:200,hmax:330});});
B('According to the office of Romania\'s president','mr7',0.1,(t,l,s)=>{dim(.08);});
B('president there are','uc8',0.1,(t,l,s)=>{dim(.08);});
B('seventy two american','ae5',0.1,(t,l,s)=>{dim(.08);});
B('soldiers in the','aw11',0.1,(t,l,s)=>{dim(.08);});
B('about one thousand','aw7',0.1,(t,l,s)=>{dim(.08);});
S('In Lithuania, more than a thousand American troops left in June.',[23.6,55.2,6.8,7.1],(t,l,s)=>{blue(['440'],t,s.t0,.65);liftKal(t,s.t0+.1,{h:18});by(t,s.t0+.2);pin9(P9.vil,'VILNIUS',t,s.t0+.4,'#ffffff',{dy:-55});if(t>s.t0+1.0)tagLbl('JUNE: 1,000+ US TROOPS LEFT · NOV: ~1,000 ARRIVED',W/2,H-150,YL,A(t,s.t0+1.0,.3));});
B('About a thousand new ones, including an armoured battalion','lv1',0.1,(t,l,s)=>{dim(.08);});
B('battalion arrived in','lv4',0.1,(t,l,s)=>{dim(.08);});
B('And the Pentagon is preparing a review','pg5',0.1,(t,l,s)=>{dim(.08);});
B('america\'s global military','ub9',0.1,(t,l,s)=>{dim(.08);});
B('expected in the','aw5',0.1,(t,l,s)=>{dim(.08);});
B('That review is widely expected to reduce','rh1',0.1,(t,l,s)=>{dim(.08);});
B('the number of','rh6',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','ub5',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('question what is','ae1',0.1,(t,l,s)=>{dim(.08);});
B('for and why','ae4',0.1,(t,l,s)=>{dim(.08);});
B('It is asking for the same thing it asked for in December 2021','hb21',0.1,(t,l,s)=>{dim(.08);});
B('in december 2021','hb6',0.1,(t,l,s)=>{dim(.08);});
B('nato without real','hb18',0.1,(t,l,s)=>{dim(.08);});
B('that joined after','hb15',0.1,(t,l,s)=>{dim(.08);});
B('And it is asking now because, for the first time','ae3',0.1,(t,l,s)=>{dim(.08);});
B('first time it','uc7',0.1,(t,l,s)=>{dim(.08);});
B('answer could be','aw10',0.1,(t,l,s)=>{dim(.08);});
B('Washington is negotiating an end to the war.','ae7',0.1,(t,l,s)=>{dim(.08);});
B('end to the','ma5',0.1,(t,l,s)=>{dim(.08);});
B('Washington is reviewing how many troops it keeps in Europe.','rh2',0.1,(t,l,s)=>{dim(.08);});
B('troops it keeps','rh5',0.1,(t,l,s)=>{dim(.08);});
B('And Washington has told its European allies','ac1',0.1,(t,l,s)=>{dim(.08);});
B('to take primary','ua3',0.1,(t,l,s)=>{dim(.08);});
B('for their own','ma6',0.1,(t,l,s)=>{dim(.08);});
B('From Moscow\'s point of view, the eastern flank has never looked more negotiable.','za1',0.1,(t,l,s)=>{dim(.08);});
B('has never looked','za2',0.1,(t,l,s)=>{dim(.08);});
B('But that is only half the picture.','gx2',0.1,(t,l,s)=>{dim(.08);tag('3 · DIGGING IN',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('while russia was','gx9',0.1,(t,l,s)=>{dim(.08);});
B('nato was busy','gx4',0.1,(t,l,s)=>{dim(.08);});
B('Start in Lithuania.','gp1',0.1,(t,l,s)=>{dim(.08);});
S('About forty kilometres south of the capital, Vilnius',[25.0,54.6,8.4,8.8],(t,l,s)=>{blue(['440'],t,s.t0,.55);by(t,s.t0+.1);pin9(P9.vil,'VILNIUS',t,s.t0+.3,'#ffffff',{dy:-55});neon([P9.vil,P9.rud],t,s.t0+.8,1.0,YL,{w:5,dash:[12,8]});icon3('flagw_launcher_truck',P9.rud,100,t,s.t0+1.6,{lab:'RŪDNINKAI · GERMAN BRIGADE',col:YL});if(t>s.t0+2.4)tagLbl('~40 KM SOUTH OF VILNIUS',W/2,H-150,YL,A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
B('not a temporary camp a','sw4',0.1,(t,l,s)=>{dim(.08);});
B('A permanent home for a German armoured brigade.','gc1',0.1,(t,l,s)=>{dim(.08);});
B('german armoured brigade','gc7',0.1,(t,l,s)=>{dim(.08);});
B('When it is complete, the brigade','gc2',0.1,(t,l,s)=>{dim(.08);});
S('is expected to have about four thousand',[30,50,4,4],(t,l,s)=>stmt('img_ss_lithuania',null,null,'','',t,s,C.amber,{src:'AP via La Nación · 1 Dec 2026'}));
B('Most of them are due to arrive in the second half of 2027.','gc3',0.1,(t,l,s)=>{dim(.08);});
B('half of 2027','gc6',0.1,(t,l,s)=>{dim(.08);});
B('The second phase of construction alone','gc5',0.1,(t,l,s)=>{dim(.08);});
B('is estimated at','gc4',0.1,(t,l,s)=>{dim(.08);});
B('three billion euros','gc8',0.1,(t,l,s)=>{dim(.08);});
B('It is the first time since the Second World War','gx8',0.1,(t,l,s)=>{dim(.08);});
B('that germany has','gx12',0.1,(t,l,s)=>{dim(.08);});
B('brigade outside its','gx6',0.1,(t,l,s)=>{dim(.08);});
B('And of all the places it could have chosen','gp3',0.1,(t,l,s)=>{dim(.08);});
B('it chose a','gp10',0.1,(t,l,s)=>{dim(.08);});
B('kaliningrad and belarus','gp5',0.1,(t,l,s)=>{dim(.08);});
S('And the location is not an accident.',[23.2,54.3,7.0,7.3],(t,l,s)=>{blue(['616','440'],t,s.t0,.55);liftKal(t,s.t0+.1,{h:20});by(t,s.t0+.2);neon([[22.75,54.36],[23.5,53.95]],t,s.t0+.8,1.2,RUC,{w:10});ring9([23.1,54.15],120,t,s.t0+1.4,RUC,{dash:[12,8]});if(t>s.t0+1.8)tagLbl('SUWAŁKI GAP · ~65 KM',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('where poland and lithuania meet','dz3',0.1,(t,l,s)=>{dim(.08);});
B('meet military planners','sw5',0.1,(t,l,s)=>{dim(.08);});
B('the soo vow','lv6',0.1,(t,l,s)=>{dim(.08);});
B('If Russian forces ever closed it','sw1',0.1,(t,l,s)=>{dim(.08);});
B('the three baltic','sw3',0.1,(t,l,s)=>{dim(.08);});
B('by land from','sw6',0.1,(t,l,s)=>{dim(.08);});
B('That is why so much of NATO\'s planning','sw9',0.1,(t,l,s)=>{dim(.08);});
B('and now germany\'s','sw2',0.1,(t,l,s)=>{dim(.08);});
B('in this corner','sw8',0.1,(t,l,s)=>{dim(.08);});
B('Think about how far that is from what Moscow demanded.','lv5',0.1,(t,l,s)=>{dim(.08);});
B('demanded russia asked','lv3',0.1,(t,l,s)=>{dim(.08);});
B('allied forces in','ud2',0.1,(t,l,s)=>{dim(.08);});
B('after 1997 lithuania','lv12',0.1,(t,l,s)=>{dim(.08);});
B('Lithuania joined in 2004.','gp4',0.1,(t,l,s)=>{dim(.08);});
B('Germany is moving in for good.','lv8',0.1,(t,l,s)=>{dim(.08);});
B('Now zoom out.','dz5',0.1,(t,l,s)=>{dim(.08);});
S('In 2016, at its summit in Warsaw',[23,55,5.2,5.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});blue(['616','233','428','440'],t,s.t0+.2,.6,.15);[BG.war,BG.tal,BG.rig,BG.vil].forEach((p,i)=>icon3('flagw_launcher_truck',p,70,t,s.t0+.9+i*.3));if(t>s.t0+2.2)tagLbl('2016–2017 · 4 BATTLEGROUPS',W/2,H-150,YL,A(t,s.t0+2.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('latvia and lithuania by 2017','ud1',0.1,(t,l,s)=>{dim(.08);});
B('all four were','lv7',0.1,(t,l,s)=>{dim(.08);});
S('In March 2022, just weeks after the invasion of Ukraine',[22,47.5,5.2,5.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});ua(t,s.t0+.1,{fa:.35});blue(['703','348','642','100'],t,s.t0+.2,.6,.15);[BG.bra,BG.bud,BG.buc,BG.sof].forEach((p,i)=>icon3('flagw_launcher_truck',p,70,t,s.t0+.9+i*.3));if(t>s.t0+2.2)tagLbl('MARCH 2022 · 4 MORE BATTLEGROUPS',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('hungary romania and bulgaria that','dz4',0.1,(t,l,s)=>{dim(.08);});
B('That move, by NATO\'s own description','bs1',0.1,(t,l,s)=>{dim(.08);});
B('effectively doubled the','bs2',0.1,(t,l,s)=>{dim(.08);});
B('allied troops on','bs5',0.1,(t,l,s)=>{dim(.08);});
S('And in June 2026, a ninth battlegroup was established in Finland',[28,64,4.6,4.9],(t,l,s)=>{blue(['246'],t,s.t0,.65);blue(['752'],t,s.t0+.1,.4);ru(t,s.t0+.1,{fa:.4});neon([[28.9,69.0],[29.3,68.1],[30.0,67.6],[29.6,66.0],[29.9,64.6],[30.6,63.5],[31.4,62.9],[29.6,61.4],[27.8,60.5]],t,s.t0+.6,2.0,YL,{w:7});icon3('flagw_launcher_truck',BG.hel,70,t,s.t0+1.6,{lab:'9TH BATTLEGROUP',col:YL});if(t>s.t0+2.4)tagLbl('1,300+ KM BORDER WITH RUSSIA',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('a country that spent the','dz1',0.1,(t,l,s)=>{dim(.08);});
B('nato now hosts','dz2',0.1,(t,l,s)=>{dim(.08);});
B('forces on a','sw11',0.1,(t,l,s)=>{dim(.08);});
B('kilometres long with','ud3',0.1,(t,l,s)=>{dim(.08);});
S('Nine battlegroups.',[24,54,4.2,4.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});blue(['246','233','428','440','616','703','348','642','100'],t,s.t0+.1,.55,.08);Object.values(BG).forEach((p,i)=>ring9(p,40,t,s.t0+.6+i*.15,YL,{}));if(t>s.t0+1.6)tagLbl('FROM THE ARCTIC TO THE BLACK SEA',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
B('1997 then look up at','lv2',0.1,(t,l,s)=>{dim(.08);});
B('Then look up at the sky.','lv11',0.1,(t,l,s)=>{dim(.08);});
S('In September 2025, after Russian drones and aircraft violated allied airspace',[23,53,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.4});by(t,s.t0+.1);blue(['616','440','428','233','246','642'],t,s.t0+.2,.5,.08);[[19,54.5],[20.5,52],[22,50.5],[25.5,46.5]].forEach((p,i)=>icon3('flagw_fighter_jet',p,70,t,s.t0+.9+i*.25));icon3('flagw_awacs',[17.5,52.5],90,t,s.t0+1.9);if(t>s.t0+2.2)tagLbl('EASTERN SENTRY · SEPT 2025',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('called eastern sentry adding fighter','dz8',0.1,(t,l,s)=>{dim(.08);});
B('fighter jets air','dz7',0.1,(t,l,s)=>{dim(.08);});
B('warships along the','sw10',0.1,(t,l,s)=>{dim(.08);});
B('Since then, the incidents have not stopped.','dz6',0.1,(t,l,s)=>{dim(.08);});
S('On November 20th, three Russian cruise missiles crossed into Polish airspace',[25,50.2,6.0,6.3],(t,l,s)=>{blue(['616'],t,s.t0,.55);ua(t,s.t0+.1);[[[28.5,51.5],[22.3,50.25]],[[28.8,50.6],[22.1,50.35]],[[28.2,49.9],[22.9,49.95]]].forEach(([a,b],i)=>mover('flagw_cruise',[a,b],t,s.t0+.5+i*.4,2.0,RUC,{L:60}));if(t>s.t0+1.8)tagLbl('20 NOV · 3 RUSSIAN CRUISE MISSILES IN POLAND',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('Poland\'s prime minister, Donald Tusk','tu1',0.1,(t,l,s)=>{dim(.08);});
B('an apparent intentional','lv9',0.1,(t,l,s)=>{dim(.08);});
S('And last week, open-source flight trackers recorded',[27,57.5,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.45});blue(['616','440','428','233','246','752'],t,s.t0+.1,.5,.06);liftKal(t,s.t0+.3,{h:20});const R=[P9.mos,[33.5,57.6],[30.31,59.94],[27.4,59.85],[23.6,59.55],[20.6,58.3],[19.5,56.4],[20.59,54.89]];[0,1.0].forEach(d=>mover('flagw_plane',R,t,s.t0+.5+d,2.6,RUC,{L:70}));if(t>s.t0+1.6)tagLbl('RECORD AIRLIFT INTO KALININGRAD',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
B('days after vladimir putin said','dz9',0.1,(t,l,s)=>{dim(.08);});
B('strengthen the military','sw7',0.1,(t,l,s)=>{dim(.08);});
B('We covered that story in detail on our sister channel, Northbound.','km3',0.1,(t,l,s)=>{dim(.08);});
B('our sister channel','km12',0.1,(t,l,s)=>{dim(.08);});
B('So when Poland\'s president, Karol Nah-VROTS-kee','na1',0.1,(t,l,s)=>{dim(.08);});
B('kee sat down','lv14',0.1,(t,l,s)=>{dim(.08);});
B('the backdrop was not peace. It was pressure.','lv10',0.1,(t,l,s)=>{dim(.08);});
B('it was pressure','fn5',0.1,(t,l,s)=>{dim(.08);});
B('"We are in the process','pt1',0.1,(t,l,s)=>{dim(.08);});
S('of finalising the procedure for a permanent',[30,50,4,4],(t,l,s)=>stmt('img_ss_base',null,null,'','',t,s,C.cyan,{src:'Brit Brief, citing The Sunday Times · 13 Dec 2026'}));
B('According to the same report, the Pentagon gave the plan a green light','lp3',0.1,(t,l,s)=>{dim(.08);});
B('a green light','gb1',0.1,(t,l,s)=>{dim(.08);});
B('decision now rests','lp4',0.1,(t,l,s)=>{dim(.08);});
B('If he signs off, it would be America\'s first permanent','ua5',0.1,(t,l,s)=>{dim(.08);});
B('first permanent full','pm3',0.1,(t,l,s)=>{dim(.08);});
B('site east of','pm2',0.1,(t,l,s)=>{dim(.08);});
B('Exactly the kind of presence Moscow has spent years trying to forbid.','fn4',0.1,(t,l,s)=>{dim(.08);});
B('has spent years','fn1',0.1,(t,l,s)=>{dim(.08);});
B('And Poland is willing to pay for it.','fn2',0.1,(t,l,s)=>{dim(.08);});
B('this year according','fn3',0.1,(t,l,s)=>{dim(.08);});
B('times warsaw offered','pm1',0.1,(t,l,s)=>{dim(.08);});
B('dollars a year','pm4',0.1,(t,l,s)=>{dim(.08);});
B('soldier at a','ua2',0.1,(t,l,s)=>{dim(.08);});
B('to help fund','gb2',0.1,(t,l,s)=>{dim(.08);});
B('Romania wants the same deal.','ma2',0.1,(t,l,s)=>{dim(.08);});
S('In November, President Dan proposed sharing the cost',[30,50,4,4],(t,l,s)=>stmt('img_ss_romaniapay',null,null,'','',t,s,C.amber,{src:'ThePrint, citing Financial Times · 12 Nov 2026'}));
B('and asked for more troops and more firepower','ua6',0.1,(t,l,s)=>{dim(.08);});
B('firepower not fewer','gp7',0.1,(t,l,s)=>{dim(.08);});
B('Think about what that means.','gp9',0.1,(t,l,s)=>{dim(.08);});
B('Countries are now offering to pay Washington to stay.','ma3',0.1,(t,l,s)=>{dim(.08);});
B('to stay not','ma7',0.1,(t,l,s)=>{dim(.08);});
B('war but because','ma4',0.1,(t,l,s)=>{dim(.08);});
B('if the americans','ma8',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us to our second question.','ua4',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('if russia wants','lp2',0.1,(t,l,s)=>{dim(.08);});
B('why is nato','lp1',0.1,(t,l,s)=>{dim(.08);});
B('Because the countries on the eastern flank read Moscow\'s demand as a warning','gp8',0.1,(t,l,s)=>{dim(.08);});
B('read moscow\'s demand','gp6',0.1,(t,l,s)=>{dim(.08);});
B('warning not an','gp2',0.1,(t,l,s)=>{dim(.08);});
B('The last time they heard it, war followed within ten weeks.','hn6',0.1,(t,l,s)=>{dim(.08);});
B('ten weeks and','hn2',0.1,(t,l,s)=>{dim(.08);});
B('how long american','hn10',0.1,(t,l,s)=>{dim(.08);});
B('So they are trying to make the defence of their own territory permanent','gc6',0.1,(t,l,s)=>{dim(.08);});
B('territory permanent physical','gc1',0.1,(t,l,s)=>{dim(.08);});
B('physical and expensive','gc7',0.1,(t,l,s)=>{dim(.08);});
B('trade it away','gc5',0.1,(t,l,s)=>{dim(.08);});
B('A German brigade in concrete barracks','gx6',0.1,(t,l,s)=>{dim(.08);});
B('cannot be withdrawn','gx3',0.1,(t,l,s)=>{dim(.08);});
B('A permanent American base with Polish money in it','es1',0.1,(t,l,s)=>{dim(.08);});
B('money in it','es5',0.1,(t,l,s)=>{dim(.08);});
B('That is the logic.','es7',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','kp9',0.1,(t,l,s)=>{dim(.08);tag('4 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because Moscow has an argument too','pu1',0.1,(t,l,s)=>{dim(.08);});
B('and it is','kp5',0.1,(t,l,s)=>{dim(.08);});
B('In 1997, NATO and Russia signed a document called the Founding Act.','hf1',0.1,(t,l,s)=>{dim(.08);});
B('and russia signed','hf5',0.1,(t,l,s)=>{dim(.08);});
B('the founding act','hf2',0.1,(t,l,s)=>{dim(.08);});
B('In it, NATO said that, in the security environment of the time','hf3',0.1,(t,l,s)=>{dim(.08);});
B('security environment of','hf4',0.1,(t,l,s)=>{dim(.08);});
S('it would defend its members without what it called',[30,50,4,4],(t,l,s)=>stmt('img_ss_foundingact',null,null,'','',t,s,C.cyan,{src:'NATO–Russia Founding Act, 27 May 1997 · nato.int'}));
B('on the territory of new members.','hf6',0.1,(t,l,s)=>{dim(.08);});
S('Russia says that promise has now been broken.',[22,53,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});blue(POST97,t,s.t0+.2,.5,.05);icon3('flagw_launcher_truck',P9.rud,80,t,s.t0+.8);if(t>s.t0+1.1){const [x_,y_]=pr(P9.rud);tagLbl('GERMAN BRIGADE',x_,y_-80,YL,A(t,s.t0+1.1,.3));}icon3('flagw_airbase',P9.orzysz,80,t,s.t0+1.2,{lab:'US BASE?',col:YL});neon([[6,51],[21,52.5]],t,s.t0+1.8,1.2,NB,{w:8});if(t>s.t0+2.4)tagLbl('MOSCOW: "NATO MOVED EAST"',W/2,H-150,YL,A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
B('battlegroups in nine countries from','km14',0.1,(t,l,s)=>{dim(.08);});
B('From Moscow\'s side of the map','km15',0.1,(t,l,s)=>{dim(.08);});
B('nato has moved','hn15',0.1,(t,l,s)=>{dim(.08);});
B('since the cold','hn14',0.1,(t,l,s)=>{dim(.08);});
B('while russian troops','hb10',0.1,(t,l,s)=>{dim(.08);});
B('And that part is true.','hb11',0.1,(t,l,s)=>{dim(.08);});
B('mid-1990s the last','hb4',0.1,(t,l,s)=>{dim(.08);});
B('troops had left','hn13',0.1,(t,l,s)=>{dim(.08);});
B('and the baltic','hn11',0.1,(t,l,s)=>{dim(.08);});
B('Russian officials have spent decades arguing','la1',0.1,(t,l,s)=>{dim(.08);});
B('that they withdrew','zb1',0.1,(t,l,s)=>{dim(.08);});
B('that the west','zb6',0.1,(t,l,s)=>{dim(.08);});
S('NATO\'s answer is just as firm.',[33,48.5,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});pin9(P9.crim,'CRIMEA · 2014',t,s.t0+.5,RUC,{dy:-55});pin9(P9.kyiv,'FULL-SCALE INVASION · 2022',t,s.t0+1.2,RUC,{dy:-55});if(t>s.t0+2.0)tagLbl('NATO: "RUSSIA CHANGED THE CONDITIONS"',W/2,H-150,YL,A(t,s.t0+2.0,.3));});
B('and that environment changed when','zb4',0.1,(t,l,s)=>{dim(.08);});
B('crimea in 2014','zb5',0.1,(t,l,s)=>{dim(.08);});
B('completely when it','zb2',0.1,(t,l,s)=>{dim(.08);});
B('invasion in 2022','zb3',0.1,(t,l,s)=>{dim(.08);});
B('In NATO\'s view, Russia did not lose a promise.','hy5',0.1,(t,l,s)=>{dim(.08);});
B('not lose a','hy3',0.1,(t,l,s)=>{dim(.08);});
B('the conditions behind','es4',0.1,(t,l,s)=>{dim(.08);});
B('There is a second honest point.','hy6',0.1,(t,l,s)=>{dim(.08);});
B('not every warning','hy7',0.1,(t,l,s)=>{dim(.08);});
B('a prediction of','es2',0.1,(t,l,s)=>{dim(.08);});
B('Britain\'s Chief of the Defence Staff','aw5',0.1,(t,l,s)=>{dim(.08);});
B('sir richard knighton','aw4',0.1,(t,l,s)=>{dim(.08);});
B('in london on','aw8',0.1,(t,l,s)=>{dim(.08);});
B('Drawing on a declassified assessment','hy4',0.1,(t,l,s)=>{dim(.08);});
B('britain\'s joint intelligence','aw2',0.1,(t,l,s)=>{dim(.08);});
S('he said Russia will',[30,50,4,4],(t,l,s)=>stmt('img_ss_knighton',null,null,'','',t,s,C.amber,{src:'Deccan Herald (Reuters) · 14 Dec 2026'}));
B('and will "probably" carry out increasingly assertive activity','km5',0.1,(t,l,s)=>{dim(.08);});
B('assertive activity against','km4',0.1,(t,l,s)=>{dim(.08);});
B('below the threshold','km7',0.1,(t,l,s)=>{dim(.08);});
B('But in the same assessment, he said','km3',0.1,(t,l,s)=>{dim(.08);});
B('russia almost certainly','km8',0.1,(t,l,s)=>{dim(.08);});
B('want war with','km6',0.1,(t,l,s)=>{dim(.08);});
B('Poland\'s president said something similar.','ub7',0.1,(t,l,s)=>{dim(.08);});
B('in his view','ub2',0.1,(t,l,s)=>{dim(.08);});
B('unlikely to be','ub3',0.1,(t,l,s)=>{dim(.08);});
B('nato on the','ub8',0.1,(t,l,s)=>{dim(.08);});
B('What he fears instead is what he calls a new kind of warfare','hy3',0.1,(t,l,s)=>{dim(.08);});
B('he calls a','hy5',0.1,(t,l,s)=>{dim(.08);});
B('drones sabotage cyberattacks','hy6',0.1,(t,l,s)=>{dim(.08);});
B('cyberattacks and pressure','hy7',0.1,(t,l,s)=>{dim(.08);});
B('just below the','hy4',0.1,(t,l,s)=>{dim(.08);});
B('nato\'s collective defence','kp7',0.1,(t,l,s)=>{dim(.08);});
B('And there is a third point that cuts the other way.','kp1',0.1,(t,l,s)=>{dim(.08);});
B('way more troops','aw9',0.1,(t,l,s)=>{dim(.08);});
B('an attack but','aw6',0.1,(t,l,s)=>{dim(.08);});
B('every incident more','aw12',0.1,(t,l,s)=>{dim(.08);});
B('A drone shot down over the wrong field.','uc6',0.1,(t,l,s)=>{dim(.08);});
B('A missile that strays a few kilometres.','pm1',0.1,(t,l,s)=>{dim(.08);});
B('A transport plane intercepted too closely.','kp4',0.1,(t,l,s)=>{dim(.08);});
B('too closely the','kp6',0.1,(t,l,s)=>{dim(.08);});
B('The more soldiers and jets that face each other','pg6',0.1,(t,l,s)=>{dim(.08);});
B('each other the','ub10',0.1,(t,l,s)=>{dim(.08);});
B('a mistake that','ub4',0.1,(t,l,s)=>{dim(.08);});
B('So the real story is not a simple one','zb1',0.1,(t,l,s)=>{dim(.08);});
B('one where one','zb6',0.1,(t,l,s)=>{dim(.08);});
B('and the other','zb4',0.1,(t,l,s)=>{dim(.08);});
B('Russia wants a buffer zone.','za2',0.1,(t,l,s)=>{dim(.08);});
B('The eastern flank wants guarantees.','gx7',0.1,(t,l,s)=>{dim(.08);});
B('And America, the country that holds the balance','pg2',0.1,(t,l,s)=>{dim(.08);});
B('balance has not','pg7',0.1,(t,l,s)=>{dim(.08);});
B('much it wants','pg3',0.1,(t,l,s)=>{dim(.08);});
B('Which leaves three signals worth watching.','rh3',0.1,(t,l,s)=>{dim(.08);tag('5 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('First, Trump\'s signature.',[19.5,52,5.9,6.2],(t,l,s)=>{blue(['616'],t,s.t0,.6);liftKal(t,s.t0+.1,{h:18});icon3('flagw_airbase',P9.orzysz,100,t,s.t0+.5,{lab:'FIRST PERMANENT US BASE EAST OF THE IRON CURTAIN?',col:YL});},{sx:[[0,'whoosh_long',-20]]});
B('way possible second the pentagon\'s','rh4',0.1,(t,l,s)=>{dim(.08);});
S('Second, the Pentagon\'s posture review in the new year.',[18,50,4.5,4.8],(t,l,s)=>{blue(['276','616','642','440','428','233'],t,s.t0,.55,.1);ru(t,s.t0+.1,{fa:.35});[['276','GERMANY'],['642','ROMANIA'],['440','BALTICS']].forEach(([id,n],i)=>{});pin9([10.5,51.2],'GERMANY',t,s.t0+.8,'#ffffff',{dy:-55});pin9(P9.buc,'ROMANIA',t,s.t0+1.1,YL,{dy:-55});pin9(P9.rig,'BALTICS',t,s.t0+1.4,YL,{dy:-55});if(t>s.t0+2.0)tagLbl('WHERE WILL US CUTS LAND?',W/2,H-150,YL,A(t,s.t0+2.0,.3));});
B('a reduction in germany is','sw4',0.1,(t,l,s)=>{dim(.08);});
B('A reduction in Romania or the Baltic states','lv8',0.1,(t,l,s)=>{dim(.08);});
B('would be read','gp1',0.1,(t,l,s)=>{dim(.08);});
B('the eastern flank','dz5',0.1,(t,l,s)=>{dim(.08);});
B('And third, the peace talks themselves.','ab4',0.1,(t,l,s)=>{dim(.08);});
B('themselves if any','ab3',0.1,(t,l,s)=>{dim(.08);});
B('ukraine starts to','ab2',0.1,(t,l,s)=>{dim(.08);});
B('in central and','ab1',0.1,(t,l,s)=>{dim(.08);});
B('then Zhdanova\'s words in Vienna were not an echo of 2021.','os8',0.1,(t,l,s)=>{dim(.08);});
B('an echo of','os3',0.1,(t,l,s)=>{dim(.08);});
B('They were the opening bid.','os4',0.1,(t,l,s)=>{dim(.08);});
S('So here is the question.',[24,53,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.45});blue(POST97.concat(['246']),t,s.t0+.1,.55,.06);liftKal(t,s.t0+.4,{h:20});Object.values(BG).forEach((p,i)=>ring9(p,40,t,s.t0+.8+i*.1,YL,{}));});
B('Or should it hold back','dz3',0.1,(t,l,s)=>{dim(.08);});
B('russia reads restraint','dz4',0.1,(t,l,s)=>{dim(.08);});
B('the way the','dz1',0.1,(t,l,s)=>{dim(.08);});
B('did in 2022','dz2',0.1,(t,l,s)=>{dim(.08);});
B('Tell us what you think in the comments.','lv3',0.1,(t,l,s)=>{dim(.08);});
B('we read them','lv13',0.1,(t,l,s)=>{dim(.08);});
B('often shape what','lv4',0.1,(t,l,s)=>{dim(.08);});
