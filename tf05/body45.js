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
// ======================= TF05 MAPS — G20 + BUILD-UP NEAR NATO =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#3ddc84',FI_='246',EE_='233',RU_='643',NO_='578',SE_='752',PL_='616',LT_='440',UA_='804',US_='840',CN_='156',GB_='826',IT_='380',DE_='276',FR_='250';
Object.assign(P9,{msh:[27.85,60.01],gog:[26.98,60.05],kot:[26.94,60.47],spb:[30.31,59.94],kam:[29.20,60.58],ptz:[34.36,61.79],nvi:[34.10,61.86],kor:[30.98,69.40],fiw:[27.85,60.28],doral:[-80.34,25.81],val:[33.24,57.98],mos:[37.62,55.75],klg:[20.51,54.71],kyiv:[30.52,50.45],bjg:[116.4,39.9],wdc:[-77.04,38.9]});
function ru(t,t0,o={}){liftId(RU_,t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function fi(t,t0,o={}){liftId(FI_,t,t0,NB,{h:8,fa:o.fa??.55,lw:3,flag:o.flag});}
function ee(t,t0,o={}){liftId(EE_,t,t0,NB,{h:8,fa:o.fa??.55,lw:3,flag:o.flag});}
function island(t,t0,o={}){ring9(P9.msh,o.R||26,t,t0,RUC);pin9(P9.msh,o.lab===undefined?'MOSHCHNY':o.lab,t,t0+.2,RUC,{dy:o.dy??-56});}
const FIBORDER=[[27.8,60.55],[29.0,61.2],[30.3,62.3],[31.4,62.9],[30.0,64.0],[29.6,65.2],[30.0,66.7],[29.1,68.0],[28.6,69.0]];
// ---- COLD OPEN ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- SIGNALS ----
// ---- ANIMATED SATELLITE HIGHLIGHTS ----
function hlP(x,y,t,s){const z=1.04+0.10*Math.min(1,(t-s.t0)/10),k=z*W/1920;return [W/2+(x-960)*k,H/2+(y-540)*k];}
function hlRing(x,y,r,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);const u=eo(A(t,s.t0+t0,.6));const p=1+0.06*Math.sin((t-s.t0)*5);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(X,Y,r*u*p,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=a*0.35*(1-((t-s.t0-t0)%1.2)/1.2);ctx.beginPath();ctx.arc(X,Y,r*(1+((t-s.t0-t0)%1.2)/1.2*0.6),0,Math.PI*2);ctx.stroke();ctx.restore();}
function hlBox(x0,y0,x1,y1,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X0,Y0]=hlP(x0,y0,t,s),[X1,Y1]=hlP(x1,y1,t,s);const u=eo(A(t,s.t0+t0,.6));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;const cx=(X0+X1)/2,cy=(Y0+Y1)/2,w=(X1-X0)*u,h=(Y1-Y0)*u;ctx.strokeRect(cx-w/2,cy-h/2,w,h);ctx.globalAlpha=a*0.18;ctx.fillStyle=col;ctx.fillRect(cx-w/2,cy-h/2,w,h);ctx.restore();}
function hlTag(text,x,y,t,s,t0,col,from){const a=A(t,s.t0+t0,.3);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);ctx.save();ctx.globalAlpha=a;if(from){const [FX,FY]=hlP(from[0],from[1],t,s);const u=eo(A(t,s.t0+t0-.2,.4));ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(FX,FY);ctx.lineTo(FX+(X-FX)*u,FY+(Y+22-FY)*u);ctx.stroke();}ctx.font='700 38px Oswald, sans-serif';const w=ctx.measureText(text).width+36;ctx.fillStyle='rgba(12,14,18,.92)';ctx.fillRect(X,Y,w,52);ctx.fillStyle=col;ctx.fillRect(X,Y,9,52);ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.fillText(text,X+20,Y+27);ctx.restore();}
const RD='#ff4b3c';

Object.assign(V,{gv1:['foot/tf05/gv1.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gv6:['foot/tf05/gv6.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gf1:['foot/tf05/gf1.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],la1:['foot/tf05/la1.mp4','Sergei Lavrov arrives at the G20, Doral, 14 Dec 2026 · Russian MFA'],gv2:['foot/tf05/gv2.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gb1:['foot/tf05/gb1.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],gb4:['foot/tf05/gb4.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],gb3:['foot/tf05/gb3.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],pu1:['foot/tf05/pu1.mp4','Vladimir Putin, video address to the G20, 14 Dec 2026 · kremlin.ru (English voice-over)'],pu4:['foot/tf05/pu4.mp4','Vladimir Putin, video address to the G20, 14 Dec 2026 · kremlin.ru (English voice-over)'],gv3:['foot/tf05/gv3.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gv7:['foot/tf05/gv7.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gv4:['foot/tf05/gv4.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gv8:['foot/tf05/gv8.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],gb2:['foot/tf05/gb2.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],gb7:['foot/tf05/gb7.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],lm1:['foot/tf05/lm1.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],lm5:['foot/tf05/lm5.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],gf2:['foot/tf05/gf2.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],gv5:['foot/tf05/gv5.mp4','G20 plenary, Putin joins by video, 14 Dec 2026 · The White House'],ma5:['foot/tf05/ma5.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],gf3:['foot/tf05/gf3.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],gf5:['foot/tf05/gf5.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],lb1:['foot/tf05/lb1.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],lb2:['foot/tf05/lb2.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],lb7:['foot/tf05/lb7.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],gw1:['foot/tf05/gw1.mp4','G20 welcome ceremony, Trump National Doral, Florida, 14 Dec 2026 · The White House'],gf4:['foot/tf05/gf4.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],gf6:['foot/tf05/gf6.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],tr1:['foot/tf05/tr1.mp4','Donald Trump opens the G20, Doral, 14 Dec 2026 · The White House'],gb6:['foot/tf05/gb6.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],gb5:['foot/tf05/gb5.mp4','G20 plenary session, Doral, 14 Dec 2026 · The White House'],md2:['foot/tf05/md2.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],ub1:['foot/tf05/ub1.mp4','Ukrainian soldiers at the front, Dec 2026 · General Staff of Ukraine'],ma6:['foot/tf05/ma6.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],md1:['foot/tf05/md1.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],md7:['foot/tf05/md7.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],mp7:['foot/tf05/mp7.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],md3:['foot/tf05/md3.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],mp3:['foot/tf05/mp3.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],md5:['foot/tf05/md5.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],uk1:['foot/tf05/uk1.mp4','Ukrainian 7th Corps strike, Zaporizhzhia region (date unconfirmed) · 7th Corps DShV'],ma1:['foot/tf05/ma1.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],mp1:['foot/tf05/mp1.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],gf7:['foot/tf05/gf7.mp4','G20 leaders\' family photo, Doral, 14 Dec 2026 · The White House'],md4:['foot/tf05/md4.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],md6:['foot/tf05/md6.mp4','G20 banquet, Mar-a-Lago, 14 Dec 2026 · The White House'],ma2:['foot/tf05/ma2.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],ma7:['foot/tf05/ma7.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],ma4:['foot/tf05/ma4.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],mp6:['foot/tf05/mp6.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],bu1:['foot/tf05/bu1.mp4','Andy Burnham at the G20, Doral, 14 Dec 2026 · The White House'],bu2:['foot/tf05/bu2.mp4','Andy Burnham at the G20, Doral, 14 Dec 2026 · The White House'],bu5:['foot/tf05/bu5.mp4','Andy Burnham at the G20, Doral, 14 Dec 2026 · The White House'],ma3:['foot/tf05/ma3.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],mp4:['foot/tf05/mp4.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],mp2:['foot/tf05/mp2.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],pw2:['foot/tf05/pw2.mp4','Russian prisoners of war, Zaporizhzhia region, Mar 2026 · Ukrainian Defence Intelligence'],pw3:['foot/tf05/pw3.mp4','Russian prisoners of war, Zaporizhzhia region, Mar 2026 · Ukrainian Defence Intelligence'],pw5:['foot/tf05/pw5.mp4','Russian prisoners of war, Zaporizhzhia region, Mar 2026 · Ukrainian Defence Intelligence'],pw4:['foot/tf05/pw4.mp4','Russian prisoners of war, Zaporizhzhia region, Mar 2026 · Ukrainian Defence Intelligence'],me1:['foot/tf05/me1.mp4','Giorgia Meloni at the G20, Doral, 14 Dec 2026 · Palazzo Chigi'],me2:['foot/tf05/me2.mp4','Giorgia Meloni at the G20, Doral, 14 Dec 2026 · Palazzo Chigi'],me4:['foot/tf05/me4.mp4','Giorgia Meloni at the G20, Doral, 14 Dec 2026 · Palazzo Chigi'],me3:['foot/tf05/me3.mp4','Giorgia Meloni at the G20, Doral, 14 Dec 2026 · Palazzo Chigi'],mz1:['foot/tf05/mz1.mp4','Friedrich Merz at the G20, Doral, 14 Dec 2026 · Bundesregierung'],mz4:['foot/tf05/mz4.mp4','Friedrich Merz at the G20, Doral, 14 Dec 2026 · Bundesregierung'],mz7:['foot/tf05/mz7.mp4','Friedrich Merz at the G20, Doral, 14 Dec 2026 · Bundesregierung'],mc1:['foot/tf05/mc1.mp4','Emmanuel Macron at the G20, Doral, 14 Dec 2026 · Élysée'],mc5:['foot/tf05/mc5.mp4','Emmanuel Macron at the G20, Doral, 14 Dec 2026 · Élysée'],mc3:['foot/tf05/mc3.mp4','Emmanuel Macron at the G20, Doral, 14 Dec 2026 · Élysée'],de3:['foot/tf05/de3.mp4','Destroyed Russian equipment, Kyiv (archive), 2022 · Ukraine MoD'],ma8:['foot/tf05/ma8.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],mp5:['foot/tf05/mp5.mp4','G20 leaders at Mar-a-Lago, 14 Dec 2026 · The White House'],co1:['foot/tf05/co1.mp4','Copernicus satellites (illustrative), 2023 · ESA'],co3:['foot/tf05/co3.mp4','Copernicus satellites (illustrative), 2023 · ESA'],co2:['foot/tf05/co2.mp4','Copernicus satellites (illustrative), 2023 · ESA'],lb6:['foot/tf05/lb6.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],lb4:['foot/tf05/lb4.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],tk1:['foot/tf05/tk1.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk5:['foot/tf05/tk5.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk6:['foot/tf05/tk6.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],lf1:['foot/tf05/lf1.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],lf4:['foot/tf05/lf4.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],lk2:['foot/tf05/lk2.mp4','Leningrad Military District tank crews, Kaliningrad, Aug 2025 · Russian MoD via Gorgonamedia'],rl3:['foot/tf05/rl3.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],en1:['foot/tf05/en1.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en7:['foot/tf05/en7.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en6:['foot/tf05/en6.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],lz1:['foot/tf05/lz1.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],mt1:['foot/tf05/mt1.mp4','Msta-S artillery, Leningrad region (archive, illustrative), 2017 · Russian MoD'],lm2:['foot/tf05/lm2.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],lm4:['foot/tf05/lm4.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],lk1:['foot/tf05/lk1.mp4','Leningrad Military District tank crews, Kaliningrad, Aug 2025 · Russian MoD via Gorgonamedia'],lk4:['foot/tf05/lk4.mp4','Leningrad Military District tank crews, Kaliningrad, Aug 2025 · Russian MoD via Gorgonamedia'],mb1:['foot/tf05/mb1.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],rc1:['foot/tf05/rc1.mp4','Russian army contract recruitment point (illustrative), 2025 · Russian MoD via Army of Russia'],rc5:['foot/tf05/rc5.mp4','Russian army contract recruitment point (illustrative), 2025 · Russian MoD via Army of Russia'],an4:['foot/tf05/an4.mp4','Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD'],tc2:['foot/tf05/tc2.mp4','Russian tank crews, Leningrad region (archive), 2021 · Russian MoD'],mb3:['foot/tf05/mb3.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],ga1:['foot/tf05/ga1.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],fb1:['foot/tf05/fb1.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],fb4:['foot/tf05/fb4.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],ww1:['foot/tf05/ww1.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ww6:['foot/tf05/ww6.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ww3:['foot/tf05/ww3.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ga2:['foot/tf05/ga2.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],sz1:['foot/tf05/sz1.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],sz4:['foot/tf05/sz4.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],lk3:['foot/tf05/lk3.mp4','Leningrad Military District tank crews, Kaliningrad, Aug 2025 · Russian MoD via Gorgonamedia'],lk5:['foot/tf05/lk5.mp4','Leningrad Military District tank crews, Kaliningrad, Aug 2025 · Russian MoD via Gorgonamedia'],an1:['foot/tf05/an1.mp4','Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD'],ak2:['foot/tf05/ak2.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],ak6:['foot/tf05/ak6.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],lf3:['foot/tf05/lf3.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],an5:['foot/tf05/an5.mp4','Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD'],ar1:['foot/tf05/ar1.mp4','Russian An-124 transport planes (archive, illustrative), 2021 · Russian MoD'],ar4:['foot/tf05/ar4.mp4','Russian An-124 transport planes (archive, illustrative), 2021 · Russian MoD'],gp4:['foot/tf05/gp4.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],bf5:['foot/tf05/bf5.mp4','Belgian F-16s intercept Russian jets over the Baltic (archive), Apr 2020 · NATO AIRCOM'],mb5:['foot/tf05/mb5.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],dr4:['foot/tf05/dr4.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],dr7:['foot/tf05/dr7.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],va2:['foot/tf05/va2.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],va7:['foot/tf05/va7.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],va4:['foot/tf05/va4.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],va3:['foot/tf05/va3.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],va6:['foot/tf05/va6.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],ef1:['foot/tf05/ef1.mp4','German Eurofighters, Baltic Air Policing, Latvia (archive), 2024 · NATO'],ef4:['foot/tf05/ef4.mp4','German Eurofighters, Baltic Air Policing, Latvia (archive), 2024 · NATO'],ef3:['foot/tf05/ef3.mp4','German Eurofighters, Baltic Air Policing, Latvia (archive), 2024 · NATO'],gp1:['foot/tf05/gp1.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp5:['foot/tf05/gp5.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp7:['foot/tf05/gp7.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp2:['foot/tf05/gp2.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp3:['foot/tf05/gp3.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp8:['foot/tf05/gp8.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],gp6:['foot/tf05/gp6.mp4','Baltic Air Policing Gripens (archive), 2025 · Hungarian Air Force'],lm3:['foot/tf05/lm3.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],lm6:['foot/tf05/lm6.mp4','Leningrad Military District drills, Leningrad region, Aug 2026 · Russian MoD via Gorgonamedia'],lf2:['foot/tf05/lf2.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],mb2:['foot/tf05/mb2.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],mb6:['foot/tf05/mb6.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],mb4:['foot/tf05/mb4.mp4','Russian mobilised troops training, Leningrad region (archive), 2022 · Nasha Oborona'],uk3:['foot/tf05/uk3.mp4','Ukrainian 7th Corps strike, Zaporizhzhia region (date unconfirmed) · 7th Corps DShV'],uk5:['foot/tf05/uk5.mp4','Ukrainian 7th Corps strike, Zaporizhzhia region (date unconfirmed) · 7th Corps DShV'],rc3:['foot/tf05/rc3.mp4','Russian army contract recruitment point (illustrative), 2025 · Russian MoD via Army of Russia'],ak4:['foot/tf05/ak4.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],mt6:['foot/tf05/mt6.mp4','Msta-S artillery, Leningrad region (archive, illustrative), 2017 · Russian MoD'],lb3:['foot/tf05/lb3.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],lb8:['foot/tf05/lb8.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],fw1:['foot/tf05/fw1.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],lb5:['foot/tf05/lb5.mp4','Leningrad Military District range inspection (archive), Jul 2024 · Russian MoD via Voensite'],do4:['foot/tf05/do4.mp4','Finnish Army drone course, Feb 2026 · Finnish Defence Forces'],fn5:['foot/tf05/fn5.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],sw1:['foot/tf05/sw1.mp4','Sweden joins NATO, flag raising, Brussels, 11 Mar 2024 · NATO'],pe1:['foot/tf05/pe1.mp4','Dmitry Peskov, Kremlin, 10 Dec 2026 · kremlin.ru'],pe3:['foot/tf05/pe3.mp4','Dmitry Peskov, Kremlin, 10 Dec 2026 · kremlin.ru'],pe2:['foot/tf05/pe2.mp4','Dmitry Peskov, Kremlin, 10 Dec 2026 · kremlin.ru'],fw3:['foot/tf05/fw3.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],lz2:['foot/tf05/lz2.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],lz6:['foot/tf05/lz6.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],lz3:['foot/tf05/lz3.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],lz4:['foot/tf05/lz4.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],fw6:['foot/tf05/fw6.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],kh6:['foot/tf05/kh6.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],fn1:['foot/tf05/fn1.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],fn4:['foot/tf05/fn4.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],rs1:['foot/tf05/rs1.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],rs4:['foot/tf05/rs4.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],rs5:['foot/tf05/rs5.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],rs6:['foot/tf05/rs6.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],sw4:['foot/tf05/sw4.mp4','Sweden joins NATO, flag raising, Brussels, 11 Mar 2024 · NATO'],kh3:['foot/tf05/kh3.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],kh5:['foot/tf05/kh5.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],kh4:['foot/tf05/kh4.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],fw5:['foot/tf05/fw5.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],sw5:['foot/tf05/sw5.mp4','Sweden joins NATO, flag raising, Brussels, 11 Mar 2024 · NATO'],sw3:['foot/tf05/sw3.mp4','Sweden joins NATO, flag raising, Brussels, 11 Mar 2024 · NATO'],de6:['foot/tf05/de6.mp4','Destroyed Russian equipment, Kyiv (archive), 2022 · Ukraine MoD'],va5:['foot/tf05/va5.mp4','Lt. Gen. Pasi Välimäki, Finnish Army commander, Dec 2026 · Yle Areena'],dr8:['foot/tf05/dr8.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],fw2:['foot/tf05/fw2.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],sw6:['foot/tf05/sw6.mp4','Sweden joins NATO, flag raising, Brussels, 11 Mar 2024 · NATO'],dr6:['foot/tf05/dr6.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],fn2:['foot/tf05/fn2.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],tk2:['foot/tf05/tk2.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk3:['foot/tf05/tk3.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk4:['foot/tf05/tk4.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],ld4:['foot/tf05/ld4.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],en2:['foot/tf05/en2.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en3:['foot/tf05/en3.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],uk4:['foot/tf05/uk4.mp4','Ukrainian 7th Corps strike, Zaporizhzhia region (date unconfirmed) · 7th Corps DShV'],uk2:['foot/tf05/uk2.mp4','Ukrainian 7th Corps strike, Zaporizhzhia region (date unconfirmed) · 7th Corps DShV'],vb1:['foot/tf05/vb1.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],fo1:['foot/tf05/fo1.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo2:['foot/tf05/fo2.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo4:['foot/tf05/fo4.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo7:['foot/tf05/fo7.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo8:['foot/tf05/fo8.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo3:['foot/tf05/fo3.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],fo6:['foot/tf05/fo6.mp4','Finnish fortification construction (illustrative archive), 2022 · Finnish Defence Forces'],dr2:['foot/tf05/dr2.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],dr3:['foot/tf05/dr3.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],dr5:['foot/tf05/dr5.mp4','Finnish mechanised troops with drones, May 2026 · Finnish Defence Forces'],fw4:['foot/tf05/fw4.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],vb5:['foot/tf05/vb5.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],do2:['foot/tf05/do2.mp4','Finnish Army drone course, Feb 2026 · Finnish Defence Forces'],dm1:['foot/tf05/dm1.mp4','Finnish Army mini-UAV (archive), 2016 · Finnish Defence Forces'],dm4:['foot/tf05/dm4.mp4','Finnish Army mini-UAV (archive), 2016 · Finnish Defence Forces'],ld6:['foot/tf05/ld6.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],vb3:['foot/tf05/vb3.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],cc1:['foot/tf05/cc1.mp4','Finnish Army change of command, Mikkeli, 15 Dec 2026 · Finnish Army'],cc3:['foot/tf05/cc3.mp4','Finnish Army change of command, Mikkeli, 15 Dec 2026 · Finnish Army'],cc2:['foot/tf05/cc2.mp4','Finnish Army change of command, Mikkeli, 15 Dec 2026 · Finnish Army'],ld2:['foot/tf05/ld2.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],ld3:['foot/tf05/ld3.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],fn3:['foot/tf05/fn3.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],lz5:['foot/tf05/lz5.mp4','Zapad-2025 artillery, Leningrad Military District, Sep 2025 · Russian MoD via Gorgonamedia'],rl1:['foot/tf05/rl1.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl2:['foot/tf05/rl2.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl5:['foot/tf05/rl5.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl6:['foot/tf05/rl6.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl4:['foot/tf05/rl4.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],ef5:['foot/tf05/ef5.mp4','German Eurofighters, Baltic Air Policing, Latvia (archive), 2024 · NATO'],ka1:['foot/tf05/ka1.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],cc6:['foot/tf05/cc6.mp4','Finnish Army change of command, Mikkeli, 15 Dec 2026 · Finnish Army'],cc5:['foot/tf05/cc5.mp4','Finnish Army change of command, Mikkeli, 15 Dec 2026 · Finnish Army']});
S('On Monday, in a ballroom at a golf resort in Doral, Florida',[-80.3,25.8,4.0,8.2],(t,l,s)=>{liftId(US_,t,s.t0+.2,NB,{h:8,fa:.45,lw:3,flag:'flag_us'});pin9(P9.doral,'G20 · DORAL, FLORIDA',t,s.t0+1.6,YL);ring9(P9.doral,30,t,s.t0+1.8,YL);if(t>s.t0+2.6)tagLbl('G20 FORUM · 14 DEC 2026',W/2,H-150,YL,A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('the leaders of the world\'s biggest economies turned to a screen.','gv1',0.1,(t,l,s)=>{dim(.08);});
B('turned to a','gv6',0.1,(t,l,s)=>{dim(.08);});
B('Vladimir Putin had refused to come in person.','gf1',0.1,(t,l,s)=>{dim(.08);});
B('He sent his foreign minister instead.','la1',0.1,(t,l,s)=>{dim(.08);});
B('But he still wanted to be heard.','gv2',0.1,(t,l,s)=>{dim(.08);});
B('So he spoke by video','gb1',0.1,(t,l,s)=>{dim(.08);});
B('g20 he said','gb4',0.1,(t,l,s)=>{dim(.08);});
B('leaders stiffen in','gb3',0.1,(t,l,s)=>{dim(.08);});
B('The war in Ukraine, he said, was not an invasion.','pu1',0.1,(t,l,s)=>{dim(.08);});
B('was not an','pu4',0.1,(t,l,s)=>{dim(.08);});
B('Then he turned to Europe.','gv3',0.1,(t,l,s)=>{dim(.08);});
B('reuters putin told','gv7',0.1,(t,l,s)=>{dim(.08);});
B('sanctions had brought','gv4',0.1,(t,l,s)=>{dim(.08);});
B('higher debt and','gv8',0.1,(t,l,s)=>{dim(.08);});
B('In other words: Europe had done this to itself.','gb2',0.1,(t,l,s)=>{dim(.08);});
B('done this to','gb7',0.1,(t,l,s)=>{dim(.08);});
B('And while he was speaking about peace','lm1',0.1,(t,l,s)=>{dim(.08);});
B('army was doing','lm5',0.1,(t,l,s)=>{dim(.08);});
S('Satellites were watching new barracks rise',[30.5,64,4.8,5.1],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.55});liftId(NO_,t,s.t0,NB,{h:6,fa:.45,lw:2});ru(t,s.t0,{fa:.4});['msh','kam','ptz','nvi','kor'].forEach((k,i)=>{ring9(P9[k],22,t,s.t0+.3+i*.25,RUC);pin9(P9[k],null,t,s.t0+.3+i*.25,RUC);});if(t>s.t0+1.8)tagLbl('5 SITES EXPANDING · REUTERS, 4 DEC',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
S('Cargo planes were landing in Kaliningrad',[22.5,56.5,5.4,5.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftKal(t,s.t0+.2);pin9(P9.klg,'KALININGRAD',t,s.t0+.4,RUC,{dy:52});[0,.9,1.8].forEach(d=>mover('flagw_plane',[[30.3,59.9],[27,59.8],[22.5,58.6],[19.6,56.6],P9.klg],t,s.t0+.6+d,3.2,RUC,{L:60}));});
S('And on an island in the Gulf of Finland',[27.6,60.1,8.2,8.9],(t,l,s)=>{fi(t,s.t0,{fa:.4});ee(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.35});island(t,s.t0+.3,{dy:60});ruler(P9.msh,P9.fiw,'30 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('2 NEW HELIPADS',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('So two questions hang over Europe tonight.','gf2',0.1,(t,l,s)=>{dim(.08);});
B('First: what exactly was Putin telling Europe at the G20','gv5',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('telling europe at','ma5',0.1,(t,l,s)=>{dim(.08);});
B('and why now','gf3',0.1,(t,l,s)=>{dim(.08);});
B('christmas ceasefire is','gf5',0.1,(t,l,s)=>{dim(.08);});
B('And second: if Moscow says it is ready to work for peace','lb1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('to work for','lb2',0.1,(t,l,s)=>{dim(.08);});
B('building bases right','lb7',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, we start in Florida.','gw1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE G20',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('This year\'s G20 economic forum opened at Trump National Doral','gf4',0.1,(t,l,s)=>{dim(.08);});
B('trump national doral','gf6',0.1,(t,l,s)=>{dim(.08);});
B('Donald Trump was the host.','tr1',0.1,(t,l,s)=>{dim(.08);});
B('And he had invited Putin personally.','gb6',0.1,(t,l,s)=>{dim(.08);});
S('Putin declined.',[-25,45,2.2,2.5],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId(US_,t,s.t0,NB,{h:6,fa:.4,lw:2});pin9(P9.val,'PUTIN · VALDAI',t,s.t0+.3,RUC,{dy:-50});pin9(P9.doral,'G20 · DORAL',t,s.t0+.5,YL,{dy:52});neon([P9.val,[-20,58],P9.doral],t,s.t0+.9,1.6,RUC,{w:5,dash:[14,10]});if(t>s.t0+2.2)tagLbl('BY VIDEO LINK',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('Trump told the leaders he expected them to be respectful','gb5',0.1,(t,l,s)=>{dim(.08);});
B('toward the russian','md2',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine was not there at all.','ub1',0.1,(t,l,s)=>{dim(.08);});
B('trump said ukraine','ma6',0.1,(t,l,s)=>{dim(.08);});
B('of the g20','md1',0.1,(t,l,s)=>{dim(.08);});
B('zelensky was not','md7',0.1,(t,l,s)=>{dim(.08);});
B('Then Putin spoke.','mp7',0.1,(t,l,s)=>{dim(.08);});
B('He said the war was not an invasion','md3',0.1,(t,l,s)=>{dim(.08);});
B('question of self','mp3',0.1,(t,l,s)=>{dim(.08);});
B('international law protects','md5',0.1,(t,l,s)=>{dim(.08);});
B('He questioned the legitimacy of Ukraine\'s government.','uk1',0.1,(t,l,s)=>{dim(.08);});
B('He praised Trump.','ma1',0.1,(t,l,s)=>{dim(.08);});
B('He praised China\'s Xi Jinping.','mp1',0.1,(t,l,s)=>{dim(.08);});
B('And he went after Europe\'s sanctions.','gf7',0.1,(t,l,s)=>{dim(.08);});
B('He also said Russia was ready to work with Ukraine','md4',0.1,(t,l,s)=>{dim(.08);});
B('ukraine the united','md6',0.1,(t,l,s)=>{dim(.08);});
B('toward settling the','ma2',0.1,(t,l,s)=>{dim(.08);});
B('Now, pause on that combination for a moment.','ma7',0.1,(t,l,s)=>{dim(.08);});
S('To Washington and Beijing: praise.',[20,35,1.6,1.8],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId(US_,t,s.t0+.2,GR,{h:6,fa:.5,lw:3,flag:'flag_us'});liftId(CN_,t,s.t0+.5,GR,{h:6,fa:.5,lw:3,flag:'flag_cn'});if(t>s.t0+.8)tagLbl('PRAISE',W/2,H-150,GR,A(t,s.t0+.8,.3));});
S('To Europe: blame.',[12,50,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});[GB_,FR_,DE_,IT_,PL_,'724','528','056','203','040','348','642','100','300','620','752','208','246','233','428','440','703'].forEach((id,i)=>liftId(id,t,s.t0+.1+i*.03,RUC,{h:4,fa:.35,lw:2}));if(t>s.t0+.8)tagLbl('BLAME: "EUROPE DID THIS TO ITSELF"',W/2,H-150,RUC,A(t,s.t0+.8,.3));});
B('And to everyone: an offer of peace, on Russia\'s terms.','ma4',0.1,(t,l,s)=>{dim(.08);});
B('on russia\'s terms','mp6',0.1,(t,l,s)=>{dim(.08);});
S('The European leaders did not let it pass.',[6,49,4.0,4.3],(t,l,s)=>{[[GB_,'flag_gb','UK · BURNHAM',[-2,53.5]],[DE_,'flag_de','GERMANY · MERZ',[10.4,51.2]],[FR_,'flag_fr','FRANCE · MACRON',[2.5,46.6]],[IT_,'flag_it','ITALY · MELONI',[12.6,42.6]]].forEach(([id,f,n,ll],i)=>{liftId(id,t,s.t0+.2+i*.4,NB,{h:8,fa:.55,lw:3,flag:f});pin9(ll,n,t,s.t0+.4+i*.4,'#ffffff',{dy:-50});});});
B('Britain\'s prime minister, Andy Burnham','bu1',0.1,(t,l,s)=>{dim(.08);});
B('putin could end','bu2',0.1,(t,l,s)=>{dim(.08);});
B('called for a','bu5',0.1,(t,l,s)=>{dim(.08);});
B('He said Britain does not want escalation','ma3',0.1,(t,l,s)=>{dim(.08);});
B('and does not','mp4',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s strategic defeat','mp2',0.1,(t,l,s)=>{dim(.08);});
B('But he also put a number on the table','pw2',0.1,(t,l,s)=>{dim(.08);});
B('to burnham russia','pw3',0.1,(t,l,s)=>{dim(.08);});
B('one hundred and','pw5',0.1,(t,l,s)=>{dim(.08);});
B('in just two','pw4',0.1,(t,l,s)=>{dim(.08);});
B('Italy\'s prime minister, Giorgia Meloni','me1',0.1,(t,l,s)=>{dim(.08);});
B('meloni said russia\'s','me2',0.1,(t,l,s)=>{dim(.08);});
B('blow to global','me4',0.1,(t,l,s)=>{dim(.08);});
B('peace in recent','me3',0.1,(t,l,s)=>{dim(.08);});
B('Germany\'s chancellor, Friedrich Merz','mz1',0.1,(t,l,s)=>{dim(.08);});
B('asked how many','mz4',0.1,(t,l,s)=>{dim(.08);});
B('moscow is willing','mz7',0.1,(t,l,s)=>{dim(.08);});
B('And France\'s president, Emmanuel Macron','mc1',0.1,(t,l,s)=>{dim(.08);});
B('made the sharpest','mc5',0.1,(t,l,s)=>{dim(.08);});
B('that ending the','mc3',0.1,(t,l,s)=>{dim(.08);});
B('Stop the war.','de3',0.1,(t,l,s)=>{dim(.08);});
B('Trump took a different line.','ma8',0.1,(t,l,s)=>{dim(.08);});
B('He said ending the war takes two','mp5',0.1,(t,l,s)=>{dim(.08);});
B('words it takes','ma5',0.1,(t,l,s)=>{dim(.08);});
S('And he announced a Christmas ceasefire',[33,48.5,4.6,5.0],(t,l,s)=>{liftId(UA_,t,s.t0,NB,{h:8,fa:.55,lw:3,flag:'flag_ua'});ru(t,s.t0,{fa:.4});neon([[37.6,50.4],[37.9,49.0],[37.6,48.0],[36.4,47.5],[35.0,47.3],[33.4,46.7]],t,s.t0+.4,1.4,YL,{w:6});if(t>s.t0+1.4)tagLbl('CHRISTMAS CEASEFIRE · 24–26 DEC',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('He said he hoped it could become something permanent.','ma1',0.1,(t,l,s)=>{dim(.08);});
B('something permanent so','ub1',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','md2',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('what was putin','md1',0.1,(t,l,s)=>{dim(.08);});
B('He was telling Europe that time is not on its side.','gv7',0.1,(t,l,s)=>{dim(.08);});
B('is not on','gv6',0.1,(t,l,s)=>{dim(.08);});
B('That its economy is paying for sanctions.','gf6',0.1,(t,l,s)=>{dim(.08);});
B('That the real conversation is happening between Moscow and Washington.','mp2',0.1,(t,l,s)=>{dim(.08);});
B('moscow and washington','mp7',0.1,(t,l,s)=>{dim(.08);});
B('And that Europe can either join that conversation','md3',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s terms or','md7',0.1,(t,l,s)=>{dim(.08);});
B('And why now?','ma8',0.1,(t,l,s)=>{dim(.08);});
B('first time in','gb7',0.1,(t,l,s)=>{dim(.08);});
B('being written into','gb2',0.1,(t,l,s)=>{dim(.08);});
B('Whatever happens next will be negotiated.','gv2',0.1,(t,l,s)=>{dim(.08);});
B('And Putin wants Europe to arrive at that negotiation','md4',0.1,(t,l,s)=>{dim(.08);});
B('negotiation tired divided','md5',0.1,(t,l,s)=>{dim(.08);});
B('and doubting itself','md6',0.1,(t,l,s)=>{dim(.08);});
B('Before we go on, we want to hear from you.','ma3',0.1,(t,l,s)=>{dim(.08);chip('COMMENT BELOW',0,330,t,s.t0+0.4,C.cyan);});
B('do you think','ma6',0.1,(t,l,s)=>{dim(.08);});
B('or is this','ma2',0.1,(t,l,s)=>{dim(.08);});
B('tell us in','ma7',0.1,(t,l,s)=>{dim(.08);});
B('Because here is the part of the story that did not make it onto the screen in Florida.','co1',0.1,(t,l,s)=>{dim(.08);tag('2 · THE BUILD-UP',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('not make it','co3',0.1,(t,l,s)=>{dim(.08);});
S('On December fourth, Reuters published satellite images',[30,50,4,4],(t,l,s)=>stmt('img_ss_reuters',null,null,'','',t,s,C.amber,{src:'Reuters via The Straits Times · 4 Dec 2026'}));
B('comparing them year on year.','co2',0.1,(t,l,s)=>{dim(.08);});
B('What it found was not a single base.','lb6',0.1,(t,l,s)=>{dim(.08);});
B('base it was','lb4',0.1,(t,l,s)=>{dim(.08);});
S('Start on the Karelian Isthmus, at Kamenka',[29.0,60.75,7.8,8.3],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.5});ru(t,s.t0,{fa:.4});pin9(P9.kam,'KAMENKA · 69TH DIVISION',t,s.t0+.4,RUC,{dy:56});ruler(P9.kam,[28.62,61.05],'≈60 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('BRIGADE → DIVISION · NEW RANGES + STORAGE',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('This is the home of Russia\'s 69th Motor Rifle Division.','tk1',0.1,(t,l,s)=>{dim(.08);});
B('motor rifle division','tk5',0.1,(t,l,s)=>{dim(.08);});
B('2024 it was','tk6',0.1,(t,l,s)=>{dim(.08);});
B('The images show new firing ranges and new storage.','lf1',0.1,(t,l,s)=>{dim(.08);});
B('and new storage','lf4',0.1,(t,l,s)=>{dim(.08);});
S('Go north, to Petrozavodsk',[32.2,61.8,6.4,6.9],(t,l,s)=>{fi(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});pin9(P9.ptz,'PETROZAVODSK',t,s.t0+.4,RUC,{dy:52});if(t>s.t0+1.4)tagLbl('3 NEW BUILDINGS · POSSIBLE AMMO BUNKERS',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
S('Nearby, at Novaya Vilga',[32.2,62.0,6.4,6.9],(t,l,s)=>{fi(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});pin9(P9.ptz,'PETROZAVODSK',t,s.t0,RUC,{dy:52});pin9(P9.nvi,'NOVAYA VILGA',t,s.t0+.3,RUC,{dy:-50});ruler(P9.nvi,[31.0,62.75],'≈170 KM',t,s.t0+1,YL);if(t>s.t0+1.8)tagLbl('NEW MILITARY TOWN · 116 FOOTBALL PITCHES',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('pitches has been cleared for','lk2',0.1,(t,l,s)=>{dim(.08);});
B('new military town','rl3',0.1,(t,l,s)=>{dim(.08);});
B('According to analysts, it is expected to host part of a new 44th Army Corps','en1',0.1,(t,l,s)=>{dim(.08);});
B('of a new','en7',0.1,(t,l,s)=>{dim(.08);});
B('although that has','en6',0.1,(t,l,s)=>{dim(.08);});
S('And in the far north, at Korzunovo',[30.6,69.35,8.0,8.5],(t,l,s)=>{liftId(NO_,t,s.t0,NB,{h:8,fa:.55,lw:3,flag:'flag_no'});fi(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});pin9(P9.kor,'KORZUNOVO',t,s.t0+.4,RUC,{dy:56});ruler(P9.kor,[30.62,69.42],'16 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('2 NEW TRAINING AREAS',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('Now step back and look at the logic behind it.','lz1',0.1,(t,l,s)=>{dim(.08);});
S('In 2024, Russia brought back the Leningrad Military District',[29,62,4.4,4.8],(t,l,s)=>{ru(t,s.t0,{fa:.4});fi(t,s.t0+.2,{flag:'flag_fi',fa:.5});ee(t,s.t0+.3,{fa:.5});liftId('428',t,s.t0+.3,NB,{h:6,fa:.45,lw:2});liftId(LT_,t,s.t0+.3,NB,{h:6,fa:.45,lw:2});liftId(NO_,t,s.t0+.3,NB,{h:6,fa:.45,lw:2});bigLbl('LENINGRAD MILITARY DISTRICT',[36,62.5],t,s.t0+.8,{size:40,col:RUC});[[[33,62.5],[29.4,62.5]],[[33,61],[28.8,59.6]],[[34,66],[30.2,66.5]]].forEach((ab,i)=>neon(ab,t,s.t0+1.4+i*.3,1,RUC,{w:6}));});
B('brigades in that district are','mt1',0.1,(t,l,s)=>{dim(.08);});
B('A brigade might have a few thousand soldiers.','lm2',0.1,(t,l,s)=>{dim(.08);});
B('few thousand soldiers','lm4',0.1,(t,l,s)=>{dim(.08);});
B('A division can have more than ten thousand.','lk1',0.1,(t,l,s)=>{dim(.08);});
B('than ten thousand','lk4',0.1,(t,l,s)=>{dim(.08);});
S('Putin has also ordered Russia\'s armed forces to grow',[29,62,4.4,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.35});bars9([['BEFORE',1000,'#9aa4b2'],['TARGET',1500,RUC]],t,s.t0+.3,W/2-240,H-170,{bw:200,hmax:420});if(t>s.t0+1.6)tagLbl('RUSSIAN ARMY · THOUSANDS OF SOLDIERS',W/2,180,YL,A(t,s.t0+1.6,.3));});
B('Put those together','mb1',0.1,(t,l,s)=>{dim(.08);});
B('Russia could eventually bring tens of thousands more troops','rc1',0.1,(t,l,s)=>{dim(.08);});
B('troops to nato\'s','rc5',0.1,(t,l,s)=>{dim(.08);});
B('Then, a week after Reuters, the Estonian newspaper Postimees','an4',0.1,(t,l,s)=>{dim(.08);});
B('the estonian newspaper','tc2',0.1,(t,l,s)=>{dim(.08);});
B('published more satellite','mb3',0.1,(t,l,s)=>{dim(.08);});
B('This time, of an island.','ga1',0.1,(t,l,s)=>{dim(.08);});
B('It is called Moshchny.','fb1',0.1,(t,l,s)=>{dim(.08);});
B('call it lavansaari','fb4',0.1,(t,l,s)=>{dim(.08);});
B('It was Finnish until the Winter War of 1939.','ww1',0.1,(t,l,s)=>{dim(.08);});
B('1939 in world','ww6',0.1,(t,l,s)=>{dim(.08);});
B('it was a','ww3',0.1,(t,l,s)=>{dim(.08);});
B('After the war, it was mostly empty.','ga2',0.1,(t,l,s)=>{dim(.08);});
S('In June this year, the site was an empty field.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bld0',t,s,'Moshchny island, June vs late 2026 · satellite image via Postimees / The Baltic Sentinel');hlTag('JUNE 2026',580,60,t,s,.3,YL);hlTag('LATE 2026',580,560,t,s,1.4,YL);hlRing(1050,690,55,t,s,2.2,RD);hlRing(1160,840,55,t,s,2.5,RD);hlTag('NEW BUILDINGS',1380,860,t,s,2.8,RD,[1210,840]);});
S('By November, there were new military buildings',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_hel0',t,s,'Two new helipads, Moshchny, Nov 2026 · satellite image via Postimees / The Baltic Sentinel');hlRing(1219,518,60,t,s,.4,RD);hlTag('NEW BUILDING',1420,540,t,s,.7,RD,[1275,505]);hlRing(902,444,70,t,s,1.6,YL);hlTag('HELIPAD',1150,350,t,s,1.9,YL,[968,430]);hlRing(999,697,70,t,s,2.2,YL);hlTag('HELIPAD',1180,740,t,s,2.5,YL,[1066,710]);});
S('Finland\'s biggest newspaper, Helsingin Sanomat',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_hs0',t,s,'Lavansaari / Moshchny, Dec 2026 · Helsingin Sanomat graphic (Copernicus data)');hlRing(800,340,48,t,s,.5,YL);hlTag('NEW STRUCTURES',1290,305,t,s,.8,YL,[848,336]);hlRing(1040,410,48,t,s,1.5,YL);hlTag('PIER',1290,445,t,s,1.8,YL,[1085,425]);hlBox(1020,540,1110,760,t,s,2.4,YL);hlTag('OLD AIRFIELD',1290,640,t,s,2.7,YL,[1110,650]);});
S('The island sits on the only sea road to Saint Petersburg',[28.4,60.0,7.4,7.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});island(t,s.t0+.2,{dy:60});pin9(P9.spb,'ST PETERSBURG',t,s.t0+.6,'#ffffff',{dy:52});neon([[24.9,59.85],[26.6,59.95],[27.9,59.97],[29.2,60.0],P9.spb],t,s.t0+.8,1.6,YL,{w:4,dash:[12,9]});ruler(P9.msh,P9.fiw,'30 KM',t,s.t0+1.8,YL);});
B('And this is not the first time Russia has trained on these islands.','sz1',0.1,(t,l,s)=>{dim(.08);});
B('has trained on','sz4',0.1,(t,l,s)=>{dim(.08);});
S('In 2018, Russian special forces parachuted onto Gogland',[27.0,60.25,8.2,8.6],(t,l,s)=>{fi(t,s.t0,{fa:.45});ee(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.35});pin9(P9.gog,'GOGLAND · JUL 2018',t,s.t0+.3,RUC,{dy:56});pin9(P9.kot,'KOTKA',t,s.t0+.6,'#ffffff');ruler(P9.gog,P9.kot,'≈40 KM',t,s.t0+1.1,YL);mover('flagw_plane',[[29.5,60.0],[28.2,60.03],P9.gog],t,s.t0+.8,2.2,RUC,{L:60});});
B('Now add one more place.','lk3',0.1,(t,l,s)=>{dim(.08);});
S('Kaliningrad. Russia\'s piece of land between Poland and Lithuania.',[20.8,54.6,6.0,6.6],(t,l,s)=>{liftId(PL_,t,s.t0,NB,{h:8,fa:.5,lw:3,flag:'flag_pl'});liftId(LT_,t,s.t0+.2,NB,{h:8,fa:.5,lw:3,flag:'flag_lt'});liftKal(t,s.t0+.5);pin9(P9.klg,'KALININGRAD',t,s.t0+.9,RUC);});
B('On December tenth, Putin pledged to reinforce Kaliningrad\'s defences','lk5',0.1,(t,l,s)=>{dim(.08);});
B('reinforce kaliningrad\'s defences','an1',0.1,(t,l,s)=>{dim(.08);});
B('saying he would','ak2',0.1,(t,l,s)=>{dim(.08);});
B('contemplating plans to','ak6',0.1,(t,l,s)=>{dim(.08);});
S('In the days that followed, more than twenty military transport planes landed there',[23.5,57.0,5.2,5.6],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftKal(t,s.t0);fi(t,s.t0,{fa:.3});ee(t,s.t0,{fa:.3});pin9(P9.klg,'KALININGRAD',t,s.t0+.2,RUC,{dy:52});[0,.6,1.2,1.8,2.4].forEach(d=>mover('flagw_plane',[[30.3,59.9],[27,59.8],[22.5,58.6],[19.6,56.6],P9.klg],t,s.t0+.4+d,3.0,RUC,{L:60}));if(t>s.t0+1.5)tagLbl('20+ TRANSPORT PLANES · DEC 2026',W/2,H-150,YL,A(t,s.t0+1.5,.3));});
B('an-124 cargo planes in just','lf3',0.1,(t,l,s)=>{dim(.08);});
B('just four days','an5',0.1,(t,l,s)=>{dim(.08);});
B('That is the highest level since monitoring began in February 2025.','ar1',0.1,(t,l,s)=>{dim(.08);});
B('in february 2025','ar4',0.1,(t,l,s)=>{dim(.08);});
S('Some of those flights crossed the Gulf of Finland and the Baltic Sea.',[23.5,58.2,5.6,6.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});liftKal(t,s.t0);neon([[30.3,59.9],[27,59.8],[22.5,58.6],[19.6,56.6],P9.klg],t,s.t0,1,RUC,{w:4,dash:[12,9]});mover('flagw_plane',[[27,59.8],[22.5,58.6],[19.6,56.6]],t,s.t0+.4,3,RUC,{L:60});mover('flagw_fighter_jet',[[24.0,57.2],[22.7,58.4]],t,s.t0+1.2,1.6,NB,{L:60});if(t>s.t0+2.2)tagLbl('NATO JETS SCRAMBLED · TRANSPONDERS OFF',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('NATO jets were scrambled to intercept them.','gp4',0.1,(t,l,s)=>{dim(.08);});
B('Some of the Russian aircraft reportedly switched off their transponders.','bf5',0.1,(t,l,s)=>{dim(.08);});
B('switched off their','mb5',0.1,(t,l,s)=>{dim(.08);});
B('Here is what Finland\'s own army commander thinks of all this.','dr4',0.1,(t,l,s)=>{dim(.08);});
B('army commander thinks','dr7',0.1,(t,l,s)=>{dim(.08);});
B('Lieutenant General Pasi Välimäki told Finnish broadcaster Yle','va2',0.1,(t,l,s)=>{dim(.08);});
B('told finnish broadcaster','va7',0.1,(t,l,s)=>{dim(.08);});
B('russia is building','va4',0.1,(t,l,s)=>{dim(.08);});
B('finland\'s eastern border','va3',0.1,(t,l,s)=>{dim(.08);});
B('words surprisingly fast','va6',0.1,(t,l,s)=>{dim(.08);});
B('And a German general now serving at the top of the U.S. Army in Europe','ef1',0.1,(t,l,s)=>{dim(.08);});
B('the us army','ef4',0.1,(t,l,s)=>{dim(.08);});
B('christian nawrat went','ef3',0.1,(t,l,s)=>{dim(.08);});
B('In an interview with WELT TV','gp1',0.1,(t,l,s)=>{dim(.08);});
B('russia is able','gp5',0.1,(t,l,s)=>{dim(.08);});
B('regardless of how','gp7',0.1,(t,l,s)=>{dim(.08);});
B('And he summed up the moment in one sentence','gp2',0.1,(t,l,s)=>{dim(.08);});
B('one sentence we','gp3',0.1,(t,l,s)=>{dim(.08);});
B('at war but','gp8',0.1,(t,l,s)=>{dim(.08);});
B('no longer at','gp6',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us to our second question.','lm3',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('if moscow says','lm6',0.1,(t,l,s)=>{dim(.08);});
B('it building bases','lf2',0.1,(t,l,s)=>{dim(.08);});
B('Because, from Moscow\'s point of view','mb2',0.1,(t,l,s)=>{dim(.08);});
B('war in ukraine','mb6',0.1,(t,l,s)=>{dim(.08);});
B('army that fought','mb4',0.1,(t,l,s)=>{dim(.08);});
B('Those barracks are being built for soldiers who are still in Ukraine today.','uk3',0.1,(t,l,s)=>{dim(.08);});
B('who are still','uk5',0.1,(t,l,s)=>{dim(.08);});
B('The ceasefire talk in Florida and the construction near Finland','rc3',0.1,(t,l,s)=>{dim(.08);});
B('finland are not','ak4',0.1,(t,l,s)=>{dim(.08);});
B('are two halves','mt6',0.1,(t,l,s)=>{dim(.08);});
B('negotiate in public, prepare in private.','lb3',0.1,(t,l,s)=>{dim(.08);});
B('prepare in private','lb8',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','fw1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because Russia has an argument too','lb5',0.1,(t,l,s)=>{dim(.08);});
B('and it deserves','do4',0.1,(t,l,s)=>{dim(.08);});
S('For decades, Finland was neutral.',[28,64,4.4,4.7],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.6});ru(t,s.t0,{fa:.4});if(t>s.t0+1)tagLbl('NEUTRAL FOR DECADES',W/2,H-150,'#ffffff',A(t,s.t0+1,.3));});
S('Then, in 2023, it joined NATO',[28,64,4.6,4.9],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.65});liftId(SE_,t,s.t0+1.6,NB,{h:6,fa:.5,lw:2,flag:'flag_se'});ru(t,s.t0,{fa:.4});neon(FIBORDER,t,s.t0+.3,1.8,YL,{w:7});if(t>s.t0+1)tagLbl('1,340 KM · NEW NATO–RUSSIA BORDER',W/2,H-150,YL,A(t,s.t0+1,.3));});
B('sweden followed in 2024 russia','fn5',0.1,(t,l,s)=>{dim(.08);});
B('Russia warned at the time that it would respond.','sw1',0.1,(t,l,s)=>{dim(.08);});
B('In April 2023, Kremlin spokesman Dmitry Peskov','pe1',0.1,(t,l,s)=>{dim(.08);});
B('dmitry peskov said','pe3',0.1,(t,l,s)=>{dim(.08);});
B('forced moscow to','pe2',0.1,(t,l,s)=>{dim(.08);});
B('ensure its own','fw3',0.1,(t,l,s)=>{dim(.08);});
B('From Moscow\'s side of the map','lz2',0.1,(t,l,s)=>{dim(.08);});
B('doing what it','lz6',0.1,(t,l,s)=>{dim(.08);});
B('forces on its','lz3',0.1,(t,l,s)=>{dim(.08);});
B('border that is','lz4',0.1,(t,l,s)=>{dim(.08);});
B('Nothing in those satellite images shows Russian troops crossing','fw6',0.1,(t,l,s)=>{dim(.08);});
B('crossing into anyone','kh6',0.1,(t,l,s)=>{dim(.08);});
B('There is a second honest point.','fn1',0.1,(t,l,s)=>{dim(.08);});
B('everyone in finland','fn4',0.1,(t,l,s)=>{dim(.08);});
B('Finnish analyst Emil Kastehelmi of the Black Bird Group','rs1',0.1,(t,l,s)=>{dim(.08);});
B('black bird group','rs4',0.1,(t,l,s)=>{dim(.08);});
B('overly concerned he','rs5',0.1,(t,l,s)=>{dim(.08);});
B('as part of','rs6',0.1,(t,l,s)=>{dim(.08);});
B('and expects more','sw4',0.1,(t,l,s)=>{dim(.08);});
B('In 2025, a senior Finnish officer','kh3',0.1,(t,l,s)=>{dim(.08);});
B('officer major general','kh5',0.1,(t,l,s)=>{dim(.08);});
B('nurmi said that','kh4',0.1,(t,l,s)=>{dim(.08);});
B('any immediate threat','fw5',0.1,(t,l,s)=>{dim(.08);});
B('And there is a third point that cuts against the alarm.','sw5',0.1,(t,l,s)=>{dim(.08);});
B('against the alarm','sw3',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s army is exhausted.','de6',0.1,(t,l,s)=>{dim(.08);});
B('Lieutenant General Välimäki himself said','va5',0.1,(t,l,s)=>{dim(.08);});
B('that almost all','dr8',0.1,(t,l,s)=>{dim(.08);});
B('garrisons are fighting','fw2',0.1,(t,l,s)=>{dim(.08);});
B('that many of','sw6',0.1,(t,l,s)=>{dim(.08);});
B('He described the Russian army the war has revealed','dr6',0.1,(t,l,s)=>{dim(.08);});
B('poor weak and','fn2',0.1,(t,l,s)=>{dim(.08);});
B('But he added a warning.','tk2',0.1,(t,l,s)=>{dim(.08);});
B('russian soldiers when','tk3',0.1,(t,l,s)=>{dim(.08);});
B('led they are','tk4',0.1,(t,l,s)=>{dim(.08);});
B('And that is the real point.','ld4',0.1,(t,l,s)=>{dim(.08);});
B('These bases are not a threat today.','en2',0.1,(t,l,s)=>{dim(.08);});
B('they are empty','en3',0.1,(t,l,s)=>{dim(.08);});
B('The danger is what happens to them on the day the guns in Ukraine fall silent.','uk4',0.1,(t,l,s)=>{dim(.08);});
B('guns in ukraine','uk2',0.1,(t,l,s)=>{dim(.08);});
B('That is why Finland is not waiting.','vb1',0.1,(t,l,s)=>{dim(.08);tag('4 · FINLAND DIGS IN',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('It has closed its border with Russia and is building a fence along it.',[29,63.5,5.0,5.3],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.6});ru(t,s.t0,{fa:.4});neon(FIBORDER,t,s.t0+.2,2,YL,{w:6});if(t>s.t0+1)tagLbl('BORDER CLOSED · FENCE',W/2,H-150,YL,A(t,s.t0+1,.3));});
B('And now, the Finnish army is testing the first sections','fo1',0.1,(t,l,s)=>{dim(.08);});
B('first sections of','fo2',0.1,(t,l,s)=>{dim(.08);});
B('line along its','fo4',0.1,(t,l,s)=>{dim(.08);});
S('Välimäki says the line will not be one long anti-tank ditch',[29.6,62.5,5.6,5.9],(t,l,s)=>{fi(t,s.t0,{fa:.55});ru(t,s.t0,{fa:.4});neon(FIBORDER.slice(0,5),t,s.t0,1,'#9aa4b2',{w:4,dash:[8,8]});[[[28.4,60.85],[29.0,61.2]],[[30.0,62.0],[30.6,62.45]],[[30.6,63.4],[30.1,63.9]]].forEach((z,i)=>{neon(z,t,s.t0+.6+i*.4,.6,RUC,{w:12});});if(t>s.t0+1.8)tagLbl('ZONES: DITCHES · DRAGON\'S TEETH · WIRE · DRONES',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('Instead, there will be zones','fo7',0.1,(t,l,s)=>{dim(.08);});
B('dragon\'s teeth barbed','fo8',0.1,(t,l,s)=>{dim(.08);});
B('and weapons of','fo3',0.1,(t,l,s)=>{dim(.08);});
B('finland wants to','fo6',0.1,(t,l,s)=>{dim(.08);});
B('It fits into NATO\'s wider plan for the eastern flank','dr2',0.1,(t,l,s)=>{dim(.08);});
B('flank which includes','dr3',0.1,(t,l,s)=>{dim(.08);});
B('mostly uncrewed systems','dr5',0.1,(t,l,s)=>{dim(.08);});
B('Finnish artillery and mortar crews will operate armed drones.','fw4',0.1,(t,l,s)=>{dim(.08);});
B('operate armed drones','vb5',0.1,(t,l,s)=>{dim(.08);});
B('New drone companies will be formed.','do2',0.1,(t,l,s)=>{dim(.08);});
B('And from next year, Finland\'s reservists will start drone training.','dm1',0.1,(t,l,s)=>{dim(.08);});
B('will start drone','dm4',0.1,(t,l,s)=>{dim(.08);});
B('Välimäki will not see that next step as commander.','ld6',0.1,(t,l,s)=>{dim(.08);});
B('next step as','vb3',0.1,(t,l,s)=>{dim(.08);});
B('On December fifteenth, he hands over the Finnish army to Kari Nisula','cc1',0.1,(t,l,s)=>{dim(.08);});
B('finnish army to','cc3',0.1,(t,l,s)=>{dim(.08);});
B('retires at the','cc2',0.1,(t,l,s)=>{dim(.08);});
B('His last warning, then, is also his parting message.','ld2',0.1,(t,l,s)=>{dim(.08);});
B('his parting message','ld3',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','fn3',0.1,(t,l,s)=>{dim(.08);});
B('What was Putin telling Europe at the G20?','lz5',0.1,(t,l,s)=>{dim(.08);});
B('g20 that its','gv3',0.1,(t,l,s)=>{dim(.08);});
B('itself that the','gv4',0.1,(t,l,s)=>{dim(.08);});
B('and washington and','gv8',0.1,(t,l,s)=>{dim(.08);});
B('talk peace on','gv5',0.1,(t,l,s)=>{dim(.08);});
B('he said all','gv1',0.1,(t,l,s)=>{dim(.08);});
B('invaded ukraine at','lm2',0.1,(t,l,s)=>{dim(.08);});
B('And why is Moscow building bases next to NATO','lz3',0.1,(t,l,s)=>{dim(.08);});
B('while it talks','lz6',0.1,(t,l,s)=>{dim(.08);});
B('is preparing for','lz4',0.1,(t,l,s)=>{dim(.08);});
B('divisions new barracks','lz1',0.1,(t,l,s)=>{dim(.08);});
B('a busier kaliningrad','lz2',0.1,(t,l,s)=>{dim(.08);});
B('for an army','lz5',0.1,(t,l,s)=>{dim(.08);});
B('So what happens next?','lm4',0.1,(t,l,s)=>{dim(.08);tag('5 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('is our assessment','co1',0.1,(t,l,s)=>{dim(.08);});
B('possibilities not predictions','co3',0.1,(t,l,s)=>{dim(.08);});
B('Most likely: the Christmas ceasefire holds for a few days','lb8',0.1,(t,l,s)=>{dim(.08);});
B('holds for a','lb3',0.1,(t,l,s)=>{dim(.08);});
B('and the building','fn3',0.1,(t,l,s)=>{dim(.08);});
B('quietly with more','fw4',0.1,(t,l,s)=>{dim(.08);});
B('and no comment','lb6',0.1,(t,l,s)=>{dim(.08);});
B('Possible: a longer ceasefire turns into an armistice','rl1',0.1,(t,l,s)=>{dim(.08);});
B('into an armistice','rl2',0.1,(t,l,s)=>{dim(.08);});
B('units from ukraine','rl5',0.1,(t,l,s)=>{dim(.08);});
B('bases that is','rl6',0.1,(t,l,s)=>{dim(.08);});
B('scenario finland is','rl4',0.1,(t,l,s)=>{dim(.08);});
B('The wildcard: one incident in the Baltic.','gp5',0.1,(t,l,s)=>{dim(.08);});
B('baltic a transport','gp1',0.1,(t,l,s)=>{dim(.08);});
B('off a jet','gp7',0.1,(t,l,s)=>{dim(.08);});
B('a drone over','gp3',0.1,(t,l,s)=>{dim(.08);});
B('When this many soldiers and aircraft face each other','ef5',0.1,(t,l,s)=>{dim(.08);});
B('each other small','ef1',0.1,(t,l,s)=>{dim(.08);});
B('become big crises','ef4',0.1,(t,l,s)=>{dim(.08);});
B('Which leaves three signals worth watching.','lb4',0.1,(t,l,s)=>{dim(.08);});
B('First: the ceasefire calendar.','lb5',0.1,(t,l,s)=>{dim(.08);});
B('watch whether the','fw5',0.1,(t,l,s)=>{dim(.08);});
B('to twenty sixth','gf3',0.1,(t,l,s)=>{dim(.08);});
B('whether macron\'s call','gf5',0.1,(t,l,s)=>{dim(.08);});
B('gets any answer','gf7',0.1,(t,l,s)=>{dim(.08);});
S('Second: the satellites.',[31.0,61.2,5.7,6.0],(t,l,s)=>{fi(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.4});[['kam','KAMENKA',52],['nvi','NOVAYA VILGA',-50],['msh','MOSHCHNY',-50]].forEach(([k,n,dy],i)=>{ring9(P9[k],24,t,s.t0+.3+i*.3,RUC);pin9(P9[k],n,t,s.t0+.3+i*.3,RUC,{dy});});});
B('at kamenka novaya vilga or','fn4',0.1,(t,l,s)=>{dim(.08);});
B('moshchny that is','fn1',0.1,(t,l,s)=>{dim(.08);});
B('barracks become a','lm5',0.1,(t,l,s)=>{dim(.08);});
S('Third: Kaliningrad.',[21.5,55.6,5.6,6.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftKal(t,s.t0);liftId(PL_,t,s.t0,NB,{h:6,fa:.4,lw:2});liftId(LT_,t,s.t0,NB,{h:6,fa:.4,lw:2});pin9(P9.klg,'KALININGRAD',t,s.t0+.3,RUC);mover('flagw_plane',[[24.5,58.2],[22.0,57.0],P9.klg],t,s.t0+.5,2.4,RUC,{L:60});});
B('words at the g20 are','lm1',0.1,(t,l,s)=>{dim(.08);});
B('against his actions','gf1',0.1,(t,l,s)=>{dim(.08);});
B('A video screen in Florida.','gb5',0.1,(t,l,s)=>{dim(.08);});
B('A Christmas ceasefire.','uk5',0.1,(t,l,s)=>{dim(.08);});
B('Five bases growing near Finland.','fn5',0.1,(t,l,s)=>{dim(.08);});
B('An island with two new helipads.','ka1',0.1,(t,l,s)=>{dim(.08);});
B('And a Finnish general saying goodbye with a warning.','cc6',0.1,(t,l,s)=>{dim(.08);});
B('with a warning','cc5',0.1,(t,l,s)=>{dim(.08);});
B('So here is the question.','gb3',0.1,(t,l,s)=>{dim(.08);});
B('about peace should','gb1',0.1,(t,l,s)=>{dim(.08);});
B('words or watch','gb4',0.1,(t,l,s)=>{dim(.08);});
B('Tell us what you think in the comments.','fw2',0.1,(t,l,s)=>{dim(.08);});
B('And if you want to see what happens next on NATO\'s northern border','fn2',0.1,(t,l,s)=>{dim(.08);});
B('on nato\'s northern','gb6',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to terrafile','lm6',0.1,(t,l,s)=>{dim(.08);});
