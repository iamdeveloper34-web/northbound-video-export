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
const RD='#ff4b3c';
function hlP(x,y,t,s){const z=1.04+0.10*Math.min(1,(t-s.t0)/10),k=z*W/1920;return [W/2+(x-960)*k,H/2+(y-540)*k];}
function hlRing(x,y,r,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);const u=eo(A(t,s.t0+t0,.6));const p=1+0.06*Math.sin((t-s.t0)*5);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(X,Y,r*u*p,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=a*0.35*(1-((t-s.t0-t0)%1.2)/1.2);ctx.beginPath();ctx.arc(X,Y,r*(1+((t-s.t0-t0)%1.2)/1.2*0.6),0,Math.PI*2);ctx.stroke();ctx.restore();}
function hlBox(x0,y0,x1,y1,t,s,t0,col){const a=A(t,s.t0+t0,.35);if(a<=0)return;const [X0,Y0]=hlP(x0,y0,t,s),[X1,Y1]=hlP(x1,y1,t,s);const u=eo(A(t,s.t0+t0,.6));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=18;const cx=(X0+X1)/2,cy=(Y0+Y1)/2,w=(X1-X0)*u,h=(Y1-Y0)*u;ctx.strokeRect(cx-w/2,cy-h/2,w,h);ctx.globalAlpha=a*0.18;ctx.fillStyle=col;ctx.fillRect(cx-w/2,cy-h/2,w,h);ctx.restore();}
function hlTag(text,x,y,t,s,t0,col,from){const a=A(t,s.t0+t0,.3);if(a<=0)return;const [X,Y]=hlP(x,y,t,s);ctx.save();ctx.globalAlpha=a;if(from){const [FX,FY]=hlP(from[0],from[1],t,s);const u=eo(A(t,s.t0+t0-.2,.4));ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(FX,FY);ctx.lineTo(FX+(X-FX)*u,FY+(Y+22-FY)*u);ctx.stroke();}ctx.font='700 38px Oswald, sans-serif';const w=ctx.measureText(text).width+36;ctx.fillStyle='rgba(12,14,18,.92)';ctx.fillRect(X,Y,w,52);ctx.fillStyle=col;ctx.fillRect(X,Y,9,52);ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.fillText(text,X+20,Y+27);ctx.restore();}
// ======================= TF06 MAPS — RUSSIA'S NAVY / SHADOW FLEET =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR9='#9aa4b2',FR_='250',GB_='826',EE_='233',FI_='246',LV_='428',LT_='440',SY_='760',TR_='792',RU_='643',UA_='804',IT_='380',DK_='208';
Object.assign(FL9,{'792':'flag_tr','760':'flag_sy','380':'flag_it'});
Object.assign(P9,{asea:[62,17],par:[2.35,48.86],cph:[12.57,55.68],tar:[35.87,34.9],hme:[35.95,35.4],pri:[28.62,60.36],bor:[-5.1,48.45],grn:[5.2,42.3],natl:[-25,56],bos:[29.05,41.1],gib:[-5.6,36.0],ush:[-5.1,48.46],sev:[33.52,44.6],nov:[37.77,44.72],msk:[30.95,45.2],svd:[39.8,64.56],svm:[33.42,69.07],vla:[131.9,43.1],spb:[30.3,59.94],kal:[20.5,54.7]});
function ru(t,t0,o={}){liftId(RU_,t,t0,RUC,{h:5,fa:o.fa??.35,lw:2});}
// cold open
// part 1
// part: shrinking navy
// part 2

Object.assign(V,{tt2:['foot/tf06/tt2.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],gr3:['foot/tf06/gr3.mp4','French navy boards tanker Grinch, Mediterranean, 22 Jan 2026 · Élysée'],ob3:['foot/tf06/ob3.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],ob8:['foot/tf06/ob8.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],kk1:['foot/tf06/kk1.mp4','EU foreign policy chief Kaja Kallas, Brussels, 14 Dec 2026 · EEAS'],kk2:['foot/tf06/kk2.mp4','EU foreign policy chief Kaja Kallas, Brussels, 14 Dec 2026 · EEAS'],bh4:['foot/tf06/bh4.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],bh1:['foot/tf06/bh1.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],cf1:['foot/tf06/cf1.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],cf3:['foot/tf06/cf3.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],mn2:['foot/tf06/mn2.mp4','NATO naval operations (illustrative), 2026 · NATO'],mn8:['foot/tf06/mn8.mp4','NATO naval operations (illustrative), 2026 · NATO'],tt3:['foot/tf06/tt3.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],tt8:['foot/tf06/tt8.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],tt11:['foot/tf06/tt11.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],mk2:['foot/tf06/mk2.mp4','Cruiser Moskva at sea (archive), Feb 2022 · Russian Ministry of Defence'],bt1:['foot/tf06/bt1.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],tt1:['foot/tf06/tt1.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],tt9:['foot/tf06/tt9.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],bf2:['foot/tf06/bf2.mp4','Royal Navy shadows Russian ships, UK waters (archive), Nov 2025 · BFBS Forces News'],bf4:['foot/tf06/bf4.mp4','Royal Navy shadows Russian ships, UK waters (archive), Nov 2025 · BFBS Forces News'],vg1:['foot/tf06/vg1.mp4','Cruiser Varyag missile launch, Pacific (archive), 2017 · Russian Ministry of Defence'],vg2:['foot/tf06/vg2.mp4','Cruiser Varyag missile launch, Pacific (archive), 2017 · Russian Ministry of Defence'],vg4:['foot/tf06/vg4.mp4','Cruiser Varyag missile launch, Pacific (archive), 2017 · Russian Ministry of Defence'],gr1:['foot/tf06/gr1.mp4','French navy boards tanker Grinch, Mediterranean, 22 Jan 2026 · Élysée'],gr4:['foot/tf06/gr4.mp4','French navy boards tanker Grinch, Mediterranean, 22 Jan 2026 · Élysée'],gr2:['foot/tf06/gr2.mp4','French navy boards tanker Grinch, Mediterranean, 22 Jan 2026 · Élysée'],bm1:['foot/tf06/bm1.mp4','U.S. forces seize tanker Bella 1 / Marinera, North Atlantic, 7 Jan 2026 · USCG'],bm2:['foot/tf06/bm2.mp4','U.S. forces seize tanker Bella 1 / Marinera, North Atlantic, 7 Jan 2026 · USCG'],bl2:['foot/tf06/bl2.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],bl3:['foot/tf06/bl3.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],bl6:['foot/tf06/bl6.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],bl4:['foot/tf06/bl4.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],mn3:['foot/tf06/mn3.mp4','NATO naval operations (illustrative), 2026 · NATO'],mn6:['foot/tf06/mn6.mp4','NATO naval operations (illustrative), 2026 · NATO'],mn7:['foot/tf06/mn7.mp4','NATO naval operations (illustrative), 2026 · NATO'],bl1:['foot/tf06/bl1.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],bt5:['foot/tf06/bt5.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],ra2:['foot/tf06/ra2.mp4','NATO replenishment at sea (illustrative, archive), 2020 · NATO Allied Maritime Command'],mx1:['foot/tf06/mx1.mp4','Emmanuel Macron at the European summit, Copenhagen, 2 Oct 2025 · Élysée'],mx2:['foot/tf06/mx2.mp4','Emmanuel Macron at the European summit, Copenhagen, 2 Oct 2025 · Élysée'],bt3:['foot/tf06/bt3.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],bi1:['foot/tf06/bi1.mp4','Ship inspection team, Gulf of Finland (illustrative, archive), 2023 · Finnish Border Guard'],bi4:['foot/tf06/bi4.mp4','Ship inspection team, Gulf of Finland (illustrative, archive), 2023 · Finnish Border Guard'],bx6:['foot/tf06/bx6.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],bx1:['foot/tf06/bx1.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],bx4:['foot/tf06/bx4.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],jg4:['foot/tf06/jg4.mp4','Tanker Jaguar and Estonian navy ship, Gulf of Finland, 13 May 2025 · monitoring video via Capt_Navy'],jg2:['foot/tf06/jg2.mp4','Tanker Jaguar and Estonian navy ship, Gulf of Finland, 13 May 2025 · monitoring video via Capt_Navy'],jg3:['foot/tf06/jg3.mp4','Tanker Jaguar and Estonian navy ship, Gulf of Finland, 13 May 2025 · monitoring video via Capt_Navy'],od3:['foot/tf06/od3.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],bt2:['foot/tf06/bt2.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],ob1:['foot/tf06/ob1.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],bx3:['foot/tf06/bx3.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],bm3:['foot/tf06/bm3.mp4','U.S. forces seize tanker Bella 1 / Marinera, North Atlantic, 7 Jan 2026 · USCG'],bm5:['foot/tf06/bm5.mp4','U.S. forces seize tanker Bella 1 / Marinera, North Atlantic, 7 Jan 2026 · USCG'],kg1:['foot/tf06/kg1.mp4','Kalibr launch from frigate Admiral Gorshkov (archive), 2019 · Russian Ministry of Defence'],kg3:['foot/tf06/kg3.mp4','Kalibr launch from frigate Admiral Gorshkov (archive), 2019 · Russian Ministry of Defence'],mk1:['foot/tf06/mk1.mp4','Cruiser Moskva at sea (archive), Feb 2022 · Russian Ministry of Defence'],mk3:['foot/tf06/mk3.mp4','Cruiser Moskva at sea (archive), Feb 2022 · Russian Ministry of Defence'],mk4:['foot/tf06/mk4.mp4','Cruiser Moskva at sea (archive), Feb 2022 · Russian Ministry of Defence'],mk5:['foot/tf06/mk5.mp4','Cruiser Moskva at sea (archive), Feb 2022 · Russian Ministry of Defence'],vg3:['foot/tf06/vg3.mp4','Cruiser Varyag missile launch, Pacific (archive), 2017 · Russian Ministry of Defence'],vg5:['foot/tf06/vg5.mp4','Cruiser Varyag missile launch, Pacific (archive), 2017 · Russian Ministry of Defence'],od7:['foot/tf06/od7.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],bl5:['foot/tf06/bl5.mp4','U.S. Coast Guard shadows tanker Bella 1 / Marinera, North Atlantic, 6 Jan 2026 · USCG / DVIDS'],bt12:['foot/tf06/bt12.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],sy2:['foot/tf06/sy2.mp4','UK forces board sanctioned tanker Smyrtos, English Channel, Jun 2026 · UK Ministry of Defence'],sy1:['foot/tf06/sy1.mp4','UK forces board sanctioned tanker Smyrtos, English Channel, Jun 2026 · UK Ministry of Defence'],bh3:['foot/tf06/bh3.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],us3:['foot/tf06/us3.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],us8:['foot/tf06/us8.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],us6:['foot/tf06/us6.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],bt4:['foot/tf06/bt4.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],sz1:['foot/tf06/sz1.mp4','UK forces board sanctioned tanker Smyrtos, English Channel, Jun 2026 · UK Ministry of Defence'],oc3:['foot/tf06/oc3.mp4','EU NAVFOR Atalanta boarding exercise (illustrative, archive), 2021 · EU NAVFOR Atalanta'],oc4:['foot/tf06/oc4.mp4','EU NAVFOR Atalanta boarding exercise (illustrative, archive), 2021 · EU NAVFOR Atalanta'],tg2:['foot/tf06/tg2.mp4','French navy boards tanker Tagor, Atlantic, 31 May 2026 · Marine nationale via Élysée'],tg1:['foot/tf06/tg1.mp4','French navy boards tanker Tagor, Atlantic, 31 May 2026 · Marine nationale via Élysée'],bt9:['foot/tf06/bt9.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],od4:['foot/tf06/od4.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],bx5:['foot/tf06/bx5.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],px1:['foot/tf06/px1.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],bt10:['foot/tf06/bt10.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],ob7:['foot/tf06/ob7.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],ob5:['foot/tf06/ob5.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],oc2:['foot/tf06/oc2.mp4','EU NAVFOR Atalanta boarding exercise (illustrative, archive), 2021 · EU NAVFOR Atalanta'],bh7:['foot/tf06/bh7.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],tt4:['foot/tf06/tt4.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],tt7:['foot/tf06/tt7.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],tt5:['foot/tf06/tt5.mp4','Russian navy at Tartus, Syria (archive), Jul 2023 · monitoring video, Habacama'],bs2:['foot/tf06/bs2.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],bs1:['foot/tf06/bs1.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],am3:['foot/tf06/am3.mp4','Russian repair ship PM-82 (archive), Apr 2020 · monitoring video, Serebryany Osetr'],bs8:['foot/tf06/bs8.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],bs9:['foot/tf06/bs9.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],bs3:['foot/tf06/bs3.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],am4:['foot/tf06/am4.mp4','Russian repair ship PM-82 (archive), Apr 2020 · monitoring video, Serebryany Osetr'],ob4:['foot/tf06/ob4.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],ob9:['foot/tf06/ob9.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],am2:['foot/tf06/am2.mp4','Russian repair ship PM-82 (archive), Apr 2020 · monitoring video, Serebryany Osetr'],am6:['foot/tf06/am6.mp4','Russian repair ship PM-82 (archive), Apr 2020 · monitoring video, Serebryany Osetr'],mn1:['foot/tf06/mn1.mp4','NATO naval operations (illustrative), 2026 · NATO'],bs6:['foot/tf06/bs6.mp4','Warships on the Bosphorus, Istanbul (archive), Oct 2023 · Turkish Ministry of National Defence'],bt11:['foot/tf06/bt11.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],ob2:['foot/tf06/ob2.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],bf1:['foot/tf06/bf1.mp4','Royal Navy shadows Russian ships, UK waters (archive), Nov 2025 · BFBS Forces News'],mn9:['foot/tf06/mn9.mp4','NATO naval operations (illustrative), 2026 · NATO'],bf3:['foot/tf06/bf3.mp4','Royal Navy shadows Russian ships, UK waters (archive), Nov 2025 · BFBS Forces News'],bt7:['foot/tf06/bt7.mp4','Warship transits the Bosphorus, Istanbul (archive), Mar 2024 · monitoring video, Istanbul Maritime & Aviation'],ob10:['foot/tf06/ob10.mp4','EU NAVFOR Atalanta boarding training, Spanish frigate (illustrative), Apr 2025 · EU NAVFOR Atalanta'],bm4:['foot/tf06/bm4.mp4','U.S. forces seize tanker Bella 1 / Marinera, North Atlantic, 7 Jan 2026 · USCG'],fs1:['foot/tf06/fs1.mp4','First Sea Lord Gen Sir Gwyn Jenkins (archive), Dec 2025 · Royal Navy'],pw3:['foot/tf06/pw3.mp4','Battlecruiser Pyotr Velikiy, Barents Sea (archive), 2018 · Russian Ministry of Defence'],pw1:['foot/tf06/pw1.mp4','Battlecruiser Pyotr Velikiy, Barents Sea (archive), 2018 · Russian Ministry of Defence'],sn2:['foot/tf06/sn2.mp4','Russian Yasen-M submarine Kazan (archive), 2021 · Russian Ministry of Defence'],ad2:['foot/tf06/ad2.mp4','Admiralty Shipyards, St Petersburg (archive), Feb 2025 · monitoring video, Korabel.ru'],pv2:['foot/tf06/pv2.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],sn3:['foot/tf06/sn3.mp4','Russian Yasen-M submarine Kazan (archive), 2021 · Russian Ministry of Defence'],mb2:['foot/tf06/mb2.mp4','Cruiser Moskva burning (archive), Apr 2022 · monitoring video'],mb1:['foot/tf06/mb1.mp4','Cruiser Moskva burning (archive), Apr 2022 · monitoring video'],nd2:['foot/tf06/nd2.mp4','Navy Day parade, St Petersburg (archive), Jul 2023 · Kremlin'],px4:['foot/tf06/px4.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],nv2:['foot/tf06/nv2.mp4','Smoke over Novorossiysk after strikes, 12 Aug 2026 · Kanal 13'],sn1:['foot/tf06/sn1.mp4','Russian Yasen-M submarine Kazan (archive), 2021 · Russian Ministry of Defence'],px3:['foot/tf06/px3.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],nd1:['foot/tf06/nd1.mp4','Navy Day parade, St Petersburg (archive), Jul 2023 · Kremlin'],nr1:['foot/tf06/nr1.mp4','Navy Day, St Petersburg (archive), Jul 2022 · Kremlin'],nr2:['foot/tf06/nr2.mp4','Navy Day, St Petersburg (archive), Jul 2022 · Kremlin'],kz1:['foot/tf06/kz1.mp4','Aircraft carrier Admiral Kuznetsov (archive), 2016 · Russian Ministry of Defence'],nk3:['foot/tf06/nk3.mp4','Cruiser Admiral Nakhimov at Sevmash (archive), 2022 · monitoring video, GoArctic'],us1:['foot/tf06/us1.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],nk2:['foot/tf06/nk2.mp4','Cruiser Admiral Nakhimov at Sevmash (archive), 2022 · monitoring video, GoArctic'],pw2:['foot/tf06/pw2.mp4','Battlecruiser Pyotr Velikiy, Barents Sea (archive), 2018 · Russian Ministry of Defence'],kz3:['foot/tf06/kz3.mp4','Aircraft carrier Admiral Kuznetsov (archive), 2016 · Russian Ministry of Defence'],kz2:['foot/tf06/kz2.mp4','Aircraft carrier Admiral Kuznetsov (archive), 2016 · Russian Ministry of Defence'],px2:['foot/tf06/px2.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],sn5:['foot/tf06/sn5.mp4','Russian Yasen-M submarine Kazan (archive), 2021 · Russian Ministry of Defence'],px6:['foot/tf06/px6.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],kd1:['foot/tf06/kd1.mp4','PD-50 floating dock accident, Murmansk (archive), Oct 2018 · monitoring video'],pv3:['foot/tf06/pv3.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],px7:['foot/tf06/px7.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],kf1:['foot/tf06/kf1.mp4','Fire aboard Admiral Kuznetsov, Murmansk (archive), Dec 2019 · MOW'],kf2:['foot/tf06/kf2.mp4','Fire aboard Admiral Kuznetsov, Murmansk (archive), Dec 2019 · MOW'],us4:['foot/tf06/us4.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],pv1:['foot/tf06/pv1.mp4','Battlecruiser Pyotr Velikiy (archive), 2017 · Russian Ministry of Defence'],yd2:['foot/tf06/yd2.mp4','Severnaya Verf shipyard, St Petersburg (archive), 2020 · United Shipbuilding Corporation'],us2:['foot/tf06/us2.mp4','Cruiser Marshal Ustinov (archive), 2018 · Russian Ministry of Defence'],kg6:['foot/tf06/kg6.mp4','Kalibr launch from frigate Admiral Gorshkov (archive), 2019 · Russian Ministry of Defence'],oc1:['foot/tf06/oc1.mp4','EU NAVFOR Atalanta boarding exercise (illustrative, archive), 2021 · EU NAVFOR Atalanta'],lt1:['foot/tf06/lt1.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],ee3:['foot/tf06/ee3.mp4','Estonian navy at sea, 2025 · Estonian Defence Forces'],cf2:['foot/tf06/cf2.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],cf6:['foot/tf06/cf6.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],cf4:['foot/tf06/cf4.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],cf5:['foot/tf06/cf5.mp4','Ministerial conference on the shadow fleet, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],cp3:['foot/tf06/cp3.mp4','Shadow fleet conference press briefing, Paris, 4 Dec 2026 · French Ministry for Europe and Foreign Affairs'],oe3:['foot/tf06/oe3.mp4','French navy boarding training (illustrative, archive), 2022 · EU NAVFOR Med Irini'],lv4:['foot/tf06/lv4.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],lv6:['foot/tf06/lv6.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],ee7:['foot/tf06/ee7.mp4','Estonian navy at sea, 2025 · Estonian Defence Forces'],lv3:['foot/tf06/lv3.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],oe4:['foot/tf06/oe4.mp4','French navy boarding training (illustrative, archive), 2022 · EU NAVFOR Med Irini'],lt6:['foot/tf06/lt6.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],lv8:['foot/tf06/lv8.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],od1:['foot/tf06/od1.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],ee1:['foot/tf06/ee1.mp4','Estonian navy at sea, 2025 · Estonian Defence Forces'],ee2:['foot/tf06/ee2.mp4','Estonian navy at sea, 2025 · Estonian Defence Forces'],lt12:['foot/tf06/lt12.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],bh8:['foot/tf06/bh8.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],oe2:['foot/tf06/oe2.mp4','French navy boarding training (illustrative, archive), 2022 · EU NAVFOR Med Irini'],od8:['foot/tf06/od8.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],od2:['foot/tf06/od2.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],kg5:['foot/tf06/kg5.mp4','Kalibr launch from frigate Admiral Gorshkov (archive), 2019 · Russian Ministry of Defence'],lt11:['foot/tf06/lt11.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],od6:['foot/tf06/od6.mp4','EU NAVFOR Atalanta approach to a merchant vessel (illustrative, archive), 2022 · EU NAVFOR Atalanta'],bh6:['foot/tf06/bh6.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],lv2:['foot/tf06/lv2.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],lt10:['foot/tf06/lt10.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],bx9:['foot/tf06/bx9.mp4','Boarding exercise, Baltic Sea (illustrative), 2026 · Finnish Border Guard'],lt4:['foot/tf06/lt4.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],lt3:['foot/tf06/lt3.mp4','Lithuanian navy in the Baltic (archive), 2019 · Lithuanian Armed Forces'],bh2:['foot/tf06/bh2.mp4','Border Guard helicopters, Baltic (illustrative), 2025 · Finnish Border Guard'],lv1:['foot/tf06/lv1.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],lv10:['foot/tf06/lv10.mp4','Latvian navy on Baltic Sentry patrol, 2025 · Latvian National Armed Forces'],ee9:['foot/tf06/ee9.mp4','Estonian navy at sea, 2025 · Estonian Defence Forces'],ke2:['foot/tf06/ke2.mp4','Kalibr launch from frigate Admiral Essen (archive), 2017 · Russian Ministry of Defence'],ke3:['foot/tf06/ke3.mp4','Kalibr launch from frigate Admiral Essen (archive), 2017 · Russian Ministry of Defence'],ke1:['foot/tf06/ke1.mp4','Kalibr launch from frigate Admiral Essen (archive), 2017 · Russian Ministry of Defence'],sb2:['foot/tf06/sb2.mp4','Russian Borei-class submarine missile test (archive), 2019 · Russian Ministry of Defence'],ke6:['foot/tf06/ke6.mp4','Kalibr launch from frigate Admiral Essen (archive), 2017 · Russian Ministry of Defence'],ke5:['foot/tf06/ke5.mp4','Kalibr launch from frigate Admiral Essen (archive), 2017 · Russian Ministry of Defence'],sb1:['foot/tf06/sb1.mp4','Russian Borei-class submarine missile test (archive), 2019 · Russian Ministry of Defence']});
B('Putin\'s Navy Left The Mediterranean','tt2',0.1,(t,l,s)=>{dim(.08);});
B('Now NATO Is Boarding His Tankers','gr3',0.1,(t,l,s)=>{dim(.08);});
S('On the thirtieth of November, in the Arabian Sea,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf4',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');hlRing(780,270,80,t,s,0.60,RD);hlTag('SOUFIA 1',520,140,t,s,1.00,RD,[780,270]);hlRing(1170,480,80,t,s,1.40,C.cyan);hlTag('SPANISH FRIGATE SANTA MARÍA',1250,700,t,s,1.80,C.cyan,[1170,480]);});
B('flew toward an oil tanker called the Soufia 1.','ob3',0.1,(t,l,s)=>{dim(.08);});
B('the soufia 1','ob8',0.1,(t,l,s)=>{dim(.08);});
S('Special forces dropped onto its deck.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf6',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
S('Small boats pulled up alongside.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf2',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
S('The tanker was flying the flag of Mozambique,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf1',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
S('whether that flag was real.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf3',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
S('The documents confirmed the ship had no valid flag at all.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf5',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
S('It was the first time European Union naval forces',[45,32,2.8,3.2],(t,l,s)=>{ring9(P9.asea,30,t,s.t0+.2,RUC);pin9(P9.asea,'SOUFIA 1 · ARABIAN SEA',t,s.t0+.4,RUC,{dy:-56});neon([[10,50],[30,35],[45,22],P9.asea],t,s.t0+1,1.6,YL,{w:4,dash:[12,9]});pin9([10,50],'EUROPE',t,s.t0+.8,'#ffffff',{dy:-50});if(t>s.t0+2)tagLbl('FIRST EU STOP OF A SUSPECTED SHADOW TANKER HERE',W/2,H-150,YL,A(t,s.t0+2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('The EU\'s foreign policy chief, Kaja Kallas,','kk1',0.1,(t,l,s)=>{dim(.08);});
B('kaja kallas put','kk2',0.1,(t,l,s)=>{dim(.08);});
B('the eu is','bh4',0.1,(t,l,s)=>{dim(.08);});
B('moscow\'s shadow fleet','bh1',0.1,(t,l,s)=>{dim(.08);});
S('Four days later, in Paris,',[2.4,48.5,5.0,5.5],(t,l,s)=>{liftId(FR_,t,s.t0,NB,{h:6,fa:.45,lw:2,flag:'flag_fr'});ring9(P9.par,28,t,s.t0+.3,YL);pin9(P9.par,'PARIS',t,s.t0+.4,YL,{dy:-52});if(t>s.t0+1.2)tagLbl('30 COUNTRIES · MORE BOARDINGS · 4 DEC 2026',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
B('more boardings, more inspections,','cf1',0.1,(t,l,s)=>{dim(.08);});
B('pressure on the','cf3',0.1,(t,l,s)=>{dim(.08);});
B('And there is a detail from this summer','mn2',0.1,(t,l,s)=>{dim(.08);});
B('why moscow is','mn8',0.1,(t,l,s)=>{dim(.08);});
S('For roughly two months, from early July to early September,',[20,37,4.1,4.4],(t,l,s)=>{ru(t,s.t0,{fa:.25});pin9(P9.tar,'TARTUS',t,s.t0+.4,RUC,{dy:-52});ring9([18,36],120,t,s.t0+.6,GR9);bigLbl('0',[18,36],t,s.t0+1,{size:110});if(t>s.t0+1.5)tagLbl('RUSSIAN WARSHIPS IN THE MEDITERRANEAN · JULY – SEPT 2026',W/2,H-150,YL,A(t,s.t0+1.5,.3));},{sx:[[0,'whoosh_long',-20]]});
B('According to a NATO official speaking to Breaking Defense,','tt3',0.1,(t,l,s)=>{dim(.08);});
B('breaking defense it','tt8',0.1,(t,l,s)=>{dim(.08);});
B('that in about','tt11',0.1,(t,l,s)=>{dim(.08);});
B('No battle drove them out.','mk2',0.1,(t,l,s)=>{dim(.08);});
B('No NATO ship fired a shot.','bt1',0.1,(t,l,s)=>{dim(.08);});
B('The Russian navy simply could not afford to be there.','tt1',0.1,(t,l,s)=>{dim(.08);});
B('afford to be','tt9',0.1,(t,l,s)=>{dim(.08);});
B('So two questions hang over Europe\'s seas tonight.','bf2',0.1,(t,l,s)=>{dim(.08);});
B('europe\'s seas tonight','bf4',0.1,(t,l,s)=>{dim(.08);});
B('Question one:','vg1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('navy once one','vg2',0.1,(t,l,s)=>{dim(.08);});
B('protect the tankers','vg4',0.1,(t,l,s)=>{dim(.08);});
B('And question two:','gr1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('on the day','gr4',0.1,(t,l,s)=>{dim(.08);});
B('those tankers is','gr2',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, we have to start with the ships Russia is trying to protect.','bm1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE SHADOW FLEET',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('ships russia is','bm2',0.1,(t,l,s)=>{dim(.08);});
B('They\'re called the shadow fleet.','bl2',0.1,(t,l,s)=>{dim(.08);});
B('old tankers often','bl3',0.1,(t,l,s)=>{dim(.08);});
B('owners weak insurance','bl6',0.1,(t,l,s)=>{dim(.08);});
B('that change from','bl4',0.1,(t,l,s)=>{dim(.08);});
B('They carry Russian oil around the price cap','mn3',0.1,(t,l,s)=>{dim(.08);});
B('the sanctions that','mn6',0.1,(t,l,s)=>{dim(.08);});
B('the full scale','mn7',0.1,(t,l,s)=>{dim(.08);});
B('How big is it?','bl1',0.1,(t,l,s)=>{dim(.08);});
S('At a European summit in Copenhagen in October 2025,',[12,56,4.4,4.8],(t,l,s)=>{liftId(DK_,t,s.t0,NB,{h:5,fa:.4,lw:2,flag:'flag_dk'});pin9(P9.cph,'COPENHAGEN',t,s.t0+.3,YL,{dy:-52});[[17,57.5],[19.5,56],[16,55],[20.5,58.5],[14.5,56.3],[18.2,58.8]].forEach((p,i)=>icon3('flagw_tanker',p,54,t,s.t0+.8+i*.25));if(t>s.t0+2.2)tagLbl('600 – 1,000 SHADOW FLEET SHIPS · MACRON, OCT 2025',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('put the shadow fleet at','bt5',0.1,(t,l,s)=>{dim(.08);});
B('and one thousand','ra2',0.1,(t,l,s)=>{dim(.08);});
B('He went further.','mx1',0.1,(t,l,s)=>{dim(.08);});
B('ships fund thirty','mx2',0.1,(t,l,s)=>{dim(.08);});
B('of russia\'s war','bt3',0.1,(t,l,s)=>{dim(.08);});
B('For years, Europe treated those tankers as a paperwork problem.','bi1',0.1,(t,l,s)=>{dim(.08);});
B('paperwork problem fines','bi4',0.1,(t,l,s)=>{dim(.08);});
B('lists letters to','bx6',0.1,(t,l,s)=>{dim(.08);});
B('Then, in the spring of 2025, the paperwork turned physical.','bx1',0.1,(t,l,s)=>{dim(.08);});
B('the paperwork turned','bx4',0.1,(t,l,s)=>{dim(.08);});
S('In May 2025, Estonia\'s navy tried to check a sanctioned tanker',[26.5,59.75,6.6,7.0],(t,l,s)=>{liftId(EE_,t,s.t0,NB,{h:5,fa:.45,lw:2,flag:'flag_ee'});ru(t,s.t0);pin9(P9.pri,'PRIMORSK',t,s.t0+.4,RUC,{dy:-50});mover('flagw_tanker',[[23.6,59.55],[25.5,59.75],[27.2,60.0],P9.pri],t,s.t0+.8,6,YL,{L:90});});
B('toward the Russian port of Primorsk.','jg4',0.1,(t,l,s)=>{dim(.08);});
B('The tanker refused to cooperate.','jg2',0.1,(t,l,s)=>{dim(.08);});
S('And then a Russian Su-35 fighter jet appeared overhead',[26.5,59.75,7.0,7.2],(t,l,s)=>{liftId(EE_,t,s.t0,NB,{h:5,fa:.45,lw:2,flag:'flag_ee'});ru(t,s.t0);icon3('flagw_tanker',[25.9,59.8],60,t,s.t0);mover('flagw_fighter_jet',[[29.5,60.3],[27.4,59.95],[25.9,59.75],[25.0,59.6]],t,s.t0+.3,3,RUC,{L:90});if(t>s.t0+1.6)tagLbl('RUSSIAN JET ENTERS NATO AIRSPACE · MAY 2025',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
B('That was the moment the rules changed.','jg3',0.1,(t,l,s)=>{dim(.08);});
B('A Russian fighter jet had crossed into a NATO country\'s airspace','od3',0.1,(t,l,s)=>{dim(.08);});
B('nato country\'s airspace','bt2',0.1,(t,l,s)=>{dim(.08);});
B('one oil tanker','ob1',0.1,(t,l,s)=>{dim(.08);});
B('Europe kept going anyway.','bx3',0.1,(t,l,s)=>{dim(.08);});
S('In the autumn of 2025, French commandos boarded the tanker Boracay',[-3.5,47.5,5.0,5.4],(t,l,s)=>{liftId(FR_,t,s.t0,NB,{h:6,fa:.4,lw:2,flag:'flag_fr'});ring9(P9.bor,28,t,s.t0+.3,YL);pin9(P9.bor,'BORACAY · SEP 2025',t,s.t0+.5,YL,{dy:-52});icon3('flagw_tanker',[-6,48.1],64,t,s.t0+.6);});
S('In January 2026, the French navy intercepted another tanker,',[6,42.5,5.0,5.3],(t,l,s)=>{liftId(FR_,t,s.t0,NB,{h:6,fa:.4,lw:2,flag:'flag_fr'});ring9(P9.grn,28,t,s.t0+.3,YL);pin9(P9.grn,'GRINCH · JAN 2026',t,s.t0+.5,YL,{dy:-52});icon3('flagw_tanker',[6.2,41.6],64,t,s.t0+.6);});
B('That same month, the United States military boarded a tanker','bm3',0.1,(t,l,s)=>{dim(.08);});
B('boarded a tanker','bm5',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow answered the only way it could:','kg1',0.1,(t,l,s)=>{dim(.08);});
B('could with warships','kg3',0.1,(t,l,s)=>{dim(.08);});
B('In February, a senior Kremlin official, Nikolai Patrushev,','mk1',0.1,(t,l,s)=>{dim(.08);});
B('nikolai patrushev warned','mk3',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s navy would','mk4',0.1,(t,l,s)=>{dim(.08);});
B('seizing russian merchant','mk5',0.1,(t,l,s)=>{dim(.08);});
B('In March, a Putin aide said Russia was planning naval convoys','vg3',0.1,(t,l,s)=>{dim(.08);});
B('russia was planning','vg5',0.1,(t,l,s)=>{dim(.08);});
B('for its cargo','od7',0.1,(t,l,s)=>{dim(.08);});
S('And in April, the plan sailed straight past Britain.',[0,51,5.4,5.7],(t,l,s)=>{liftId(GB_,t,s.t0,NB,{h:6,fa:.45,lw:2,flag:'flag_gb'});mover('flagw_warship',[[4,55],[2.2,52.3],[1.3,51.1],[-1.5,50.2],[-5.5,49.5]],t,s.t0+.4,5.5,RUC,{L:90});mover('flagw_tanker',[[4.6,55.4],[2.8,52.5],[1.6,51.2],[-1.2,50.0],[-5.2,49.3]],t,s.t0+.2,5.5,YL);if(t>s.t0+2)tagLbl('RUSSIAN FRIGATE ESCORTS 2 SANCTIONED TANKERS · APR 2026',W/2,H-150,YL,A(t,s.t0+2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('The Russian frigate Admiral Grigorovich escorted two tankers',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_gv2',t,s,'Russian frigate Admiral Grigorovich in the English Channel, 8 Apr 2026 · monitoring photo via Navy Lookout');hlRing(990,720,120,t,s,0.60,RD);hlTag('ADMIRAL GRIGOROVICH',600,330,t,s,1.00,RD,[990,720]);});
B('the Universal and the Enigma','bl5',0.1,(t,l,s)=>{dim(.08);});
B('through the english','bt12',0.1,(t,l,s)=>{dim(.08);});
S('It happened around the same time that Prime Minister Keir Starmer',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_gv1',t,s,'Admiral Grigorovich seen from a Royal Navy Wildcat helicopter, Apr 2026 · UK Ministry of Defence (Crown copyright)');hlRing(855,630,110,t,s,0.60,RD);hlTag('RUSSIAN FRIGATE',1300,330,t,s,1.00,RD,[855,630]);});
B('could now intercept and detain sanctioned shadow fleet ships','sy2',0.1,(t,l,s)=>{dim(.08);});
B('fleet ships in','sy1',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin didn\'t hide it.','bh3',0.1,(t,l,s)=>{dim(.08);});
B('Its spokesman, Dmitry Peskov, said:','us3',0.1,(t,l,s)=>{dim(.08);});
B('said we have','us8',0.1,(t,l,s)=>{dim(.08);});
B('in international waters','us6',0.1,(t,l,s)=>{dim(.08);});
B('Britain didn\'t back down either.','bt4',0.1,(t,l,s)=>{dim(.08);});
B('In June, the United Kingdom stopped a sanctioned tanker,','sz1',0.1,(t,l,s)=>{dim(.08);});
B('a sanctioned tanker','oc3',0.1,(t,l,s)=>{dim(.08);});
B('in the english','oc4',0.1,(t,l,s)=>{dim(.08);});
B('And that same month, the French navy,','tg2',0.1,(t,l,s)=>{dim(.08);});
B('backed by the','tg1',0.1,(t,l,s)=>{dim(.08);});
B('another russian oil','bt9',0.1,(t,l,s)=>{dim(.08);});
B('So now both sides had made a promise.','od4',0.1,(t,l,s)=>{dim(.08);});
B('Europe would stop the tankers.','bx5',0.1,(t,l,s)=>{dim(.08);});
B('And Russia\'s warships would protect them.','px1',0.1,(t,l,s)=>{dim(.08);});
B('But here is the problem with that promise.','bt10',0.1,(t,l,s)=>{dim(.08);});
S('If there are even six hundred shadow fleet ships,',[20,52,3.4,3.6],(t,l,s)=>{ru(t,s.t0,{fa:.3});bigLbl('600+ TANKERS',[0,63],t,s.t0+.3,{size:70});bigLbl('A FEW DOZEN BIG WARSHIPS',[55,42],t,s.t0+2.2,{size:56});});
B('the math does not work','ob7',0.1,(t,l,s)=>{dim(.08);});
B('Every frigate that spends a week babysitting a tanker','ob5',0.1,(t,l,s)=>{dim(.08);});
B('a tanker is','oc2',0.1,(t,l,s)=>{dim(.08);});
B('not doing anything','bh7',0.1,(t,l,s)=>{dim(.08);});
B('And that is exactly what showed up in the Mediterranean.','tt4',0.1,(t,l,s)=>{dim(.08);});
B('up in the','tt7',0.1,(t,l,s)=>{dim(.08);});
B('The NATO official who spoke to Breaking Defense gave three reasons','tt5',0.1,(t,l,s)=>{dim(.08);tag('2 · THE EMPTY SEA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('three reasons for','bs2',0.1,(t,l,s)=>{dim(.08);});
S('The first is Syria.',[36.5,35.2,6.0,6.4],(t,l,s)=>{liftId(SY_,t,s.t0,GR9,{h:6,fa:.45,lw:2,flag:'flag_sy'});pin9(P9.tar,'TARTUS',t,s.t0+.3,RUC,{dy:52});pin9(P9.hme,'HMEIMIM',t,s.t0+.6,RUC,{dy:-50});if(t>s.t0+1.4)tagLbl('ASSAD FELL · DEC 2024',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('the one place in the','bs1',0.1,(t,l,s)=>{dim(.08);});
B('refuel rest and','am3',0.1,(t,l,s)=>{dim(.08);});
B('In August, Moscow signed a new deal','bs8',0.1,(t,l,s)=>{dim(.08);});
B('turns tartus and','bs9',0.1,(t,l,s)=>{dim(.08);});
B('into joint training','bs3',0.1,(t,l,s)=>{dim(.08);});
B('But a training center is not the same as a home port.','am4',0.1,(t,l,s)=>{dim(.08);});
B('same as a','ob4',0.1,(t,l,s)=>{dim(.08);});
B('The second reason is support ships.','ob9',0.1,(t,l,s)=>{dim(.08);});
B('Navies run on oilers, supply ships and repair ships,','am2',0.1,(t,l,s)=>{dim(.08);});
B('repair ships and','am6',0.1,(t,l,s)=>{dim(.08);});
B('official russia doesn\'t','mn1',0.1,(t,l,s)=>{dim(.08);});
S('Its frigates in the English Channel are being supported by a repair ship,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_amr',t,s,'Admiral Grigorovich alongside repair ship PM-82, off Harwich, Jun 2026 · UK Ministry of Defence');hlRing(630,600,140,t,s,0.50,RD);hlTag('FRIGATE',330,260,t,s,0.90,RD,[630,600]);hlRing(1230,600,140,t,s,1.20,C.amber);hlTag('REPAIR SHIP',1560,260,t,s,1.60,C.amber,[1230,600]);});
B('And the third reason is the one that ties the whole story together.','bs6',0.1,(t,l,s)=>{dim(.08);});
B('the whole story','bt11',0.1,(t,l,s)=>{dim(.08);});
B('Russian warships are now spending their days at sea escorting','ob2',0.1,(t,l,s)=>{dim(.08);});
B('escorting merchant ships','bf1',0.1,(t,l,s)=>{dim(.08);});
B('shadow fleet tankers','mn9',0.1,(t,l,s)=>{dim(.08);});
B('north sea and','bf3',0.1,(t,l,s)=>{dim(.08);});
S('There is also a geographic trap.',[31,42.5,4.8,5.2],(t,l,s)=>{liftId(TR_,t,s.t0,YL,{h:6,fa:.45,lw:2,flag:'flag_tr'});ru(t,s.t0,{fa:.25});ring9(P9.bos,30,t,s.t0+.4,RUC);xmark(P9.bos,t,s.t0+.8,26);pin9(P9.bos,'TURKISH STRAITS',t,s.t0+.6,RUC,{dy:-56});pin9([34,43.3],'BLACK SEA FLEET',t,s.t0+1.2,'#ffffff',{dy:-50});});
B('That means Russia can\'t simply bring ships out of the Black Sea','bt7',0.1,(t,l,s)=>{dim(.08);});
B('of the black','ob10',0.1,(t,l,s)=>{dim(.08);});
S('Every new ship for the Mediterranean has to sail all the way',[60,50,1.9,2.1],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[[20,55.5],[8,57],[-5,50],[-7,40],[-5.6,36],[15,36]],[[33.4,69.1],[10,70],[-10,62],[-10,45],[-5.6,36],[15,36]],[[132,43],[110,10],[80,5],[50,12],[43,12.5],[33,28],[32.3,31],[25,34],[15,36]]].forEach((r,i)=>neon(r,t,s.t0+.3+i*.6,2.2,RUC,{w:4,dash:[12,9]}));pin9([20,55.5],'BALTIC',t,s.t0+.2,'#ffffff',{dy:-48});pin9([33.4,69.1],'ARCTIC',t,s.t0+.6,'#ffffff',{dy:-48});pin9([132,43],'PACIFIC',t,s.t0+1,'#ffffff',{dy:-48});pin9([15,36],'MEDITERRANEAN',t,s.t0+1.6,YL,{dy:52});});
B('Now, here\'s a question for you before we go on.','bf3',0.1,(t,l,s)=>{dim(.08);chip('COMMENT BELOW',0,330,t,s.t0+0.4,C.amber);});
B('if you were','bf4',0.1,(t,l,s)=>{dim(.08);});
B('would you start','bf2',0.1,(t,l,s)=>{dim(.08);});
B('a russian warship','bf1',0.1,(t,l,s)=>{dim(.08);});
B('Tell us in the comments.','bt4',0.1,(t,l,s)=>{dim(.08);});
B('Because in late August, that is exactly the situation NATO faced.','bs3',0.1,(t,l,s)=>{dim(.08);});
B('the situation nato','bs2',0.1,(t,l,s)=>{dim(.08);});
S('On August twenty-seventh, a small Russian convoy entered the Mediterranean',[-5,36.5,5.6,6.0],(t,l,s)=>{ring9(P9.gib,30,t,s.t0+.2,YL);pin9(P9.gib,'STRAIT OF GIBRALTAR',t,s.t0+.4,YL,{dy:-56});mover('flagw_warship',[[-10,36.2],[-7,35.95],[-5.6,35.95],[-2,36.3]],t,s.t0+.6,5,RUC,{L:90});if(t>s.t0+1.6)tagLbl('27 AUG 2026 · TRANSPONDERS REPORTEDLY OFF',W/2,H-150,YL,A(t,s.t0+1.6,.3));},{sx:[[0,'whoosh_long',-20]]});
S('At its center was the destroyer Admiral Levchenko.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_lv1',t,s,'Royal Navy shadows destroyer Admiral Levchenko, Aug 2026 · Royal Navy / UK MoD');hlRing(900,750,150,t,s,0.50,RD);hlTag('ADMIRAL LEVCHENKO',560,520,t,s,0.90,RD,[900,750]);hlRing(1500,360,90,t,s,1.30,C.cyan);hlTag('HMS ST ALBANS',1560,160,t,s,1.70,C.cyan,[1500,360]);hlRing(120,255,70,t,s,2.00,C.cyan);hlTag('HMS DUNCAN',330,120,t,s,2.40,C.cyan,[120,255]);});
B('With it sailed two sanctioned ships,','bm4',0.1,(t,l,s)=>{dim(.08);});
B('the cargo vessel','bm2',0.1,(t,l,s)=>{dim(.08);});
B('general skobelev along','bm3',0.1,(t,l,s)=>{dim(.08);});
B('ship the akademik','bm1',0.1,(t,l,s)=>{dim(.08);});
S('A Russian frigate, the Neustrashimy,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_rn4',t,s,'HMS Severn and Russian frigate Neustrashimy, UK waters, Jun 2026 · Royal Navy / UK MoD');hlRing(240,150,80,t,s,0.50,RD);hlTag('NEUSTRASHIMY',520,300,t,s,0.90,RD,[240,150]);hlRing(1410,570,120,t,s,1.20,C.cyan);hlTag('HMS SEVERN',1560,330,t,s,1.60,C.cyan,[1410,570]);});
S('They never sailed alone.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_lv2',t,s,'HMS St Albans shadows Admiral Levchenko, Aug 2026 · Royal Navy / UK MoD');hlRing(960,720,150,t,s,0.40,C.cyan);hlTag('HMS ST ALBANS',600,960,t,s,0.80,C.cyan,[960,720]);hlRing(570,255,80,t,s,1.00,RD);hlTag('ADMIRAL LEVCHENKO',900,120,t,s,1.40,RD,[570,255]);});
S('For seventy-two hours, three Royal Navy ships',[-0.5,51,5.3,5.6],(t,l,s)=>{liftId(GB_,t,s.t0,NB,{h:6,fa:.45,lw:2,flag:'flag_gb'});mover('flagw_warship',[[3.5,55],[2.2,52.4],[1.3,51.1],[-1.5,50.1],[-5,48.9]],t,s.t0+.2,7,RUC,{L:90});mover('flagw_warship',[[3.0,55.2],[1.7,52.5],[0.9,51.2],[-1.8,50.3],[-4.5,49.3]],t,s.t0+.9,7,NB,{L:90});if(t>s.t0+2)tagLbl('72 HOURS · NORTH SEA → ENGLISH CHANNEL',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('severn with a merlin helicopter','tt9',0.1,(t,l,s)=>{dim(.08);});
B('overhead followed the','tt1',0.1,(t,l,s)=>{dim(.08);});
B('sea and the','tt4',0.1,(t,l,s)=>{dim(.08);});
S('Off the French coast, the British handed the job to a NATO ally.',[-4,48.8,6.0,6.3],(t,l,s)=>{liftId(FR_,t,s.t0,NB,{h:6,fa:.4,lw:2,flag:'flag_fr'});ring9(P9.ush,30,t,s.t0+.3,YL);pin9(P9.ush,'HANDOVER OFF USHANT',t,s.t0+.5,YL,{dy:-56});});
S('Later, in the central Mediterranean, an Italian frigate',[18,37,4.3,4.6],(t,l,s)=>{liftId(IT_,t,s.t0,NB,{h:6,fa:.4,lw:2,flag:'flag_it'});mover('flagw_warship',[[-2,36.3],[6,37.6],[12,36.8],[20,35],[30,34.3],P9.tar],t,s.t0+.3,6,RUC,{L:90});mover('flagw_warship',[[9,38.2],[13,37.2],[20,35.4]],t,s.t0+1.2,4,NB,{L:90});pin9(P9.tar,'TARTUS',t,s.t0+.5,RUC,{dy:-52});});
B('In September, the convoy reached Tartus','tt3',0.1,(t,l,s)=>{dim(.08);});
B('tartus russia\'s only','tt8',0.1,(t,l,s)=>{dim(.08);});
B('the former soviet','tt11',0.1,(t,l,s)=>{dim(.08);});
B('Russian warships were back in the Mediterranean.','tt5',0.1,(t,l,s)=>{dim(.08);});
S('But every mile of that voyage had been watched.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_lv3',t,s,'HMS Duncan shadows Admiral Levchenko, Aug 2026 · Royal Navy / UK MoD');hlRing(1560,600,140,t,s,0.40,C.cyan);hlTag('HMS DUNCAN',1300,880,t,s,0.80,C.cyan,[1560,600]);hlRing(1410,225,70,t,s,1.00,RD);hlTag('ADMIRAL LEVCHENKO',900,140,t,s,1.40,RD,[1410,225]);});
B('Britain\'s top naval officer, the First Sea Lord,','fs1',0.1,(t,l,s)=>{dim(.08);});
B('lord general sir','fs1',0.1,(t,l,s)=>{dim(.08);});
B('summed up the','tt7',0.1,(t,l,s)=>{dim(.08);});
B('is no room','ob8',0.1,(t,l,s)=>{dim(.08);});
B('That is the model.','ob3',0.1,(t,l,s)=>{dim(.08);});
B('blockade no shots','am4',0.1,(t,l,s)=>{dim(.08);});
S('Just a relay',[4,46,3.9,4.1],(t,l,s)=>{[[[1.5,52],'UK'],[[-4,47.5],'FRANCE'],[[12,38],'ITALY']].forEach(([p,n],i)=>{ring9(p,26,t,s.t0+.3+i*.5,NB);pin9(p,n,t,s.t0+.4+i*.5,NB,{dy:-50});});neon([[1.5,52],[-4,47.5],[12,38]],t,s.t0+.6,2,YL,{w:5,dash:[14,9]});});
S('so they are never alone for a single hour.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_rn2',t,s,'HMS Somerset and HMS St Albans with Russian ship Severomorsk, Mar–Apr 2026 · Royal Navy / UK MoD');});
S('The Royal Navy says its operations to monitor Russian activity',[0,52,4.4,4.5],(t,l,s)=>{bars9([['2025',100,GR9],['2026',125,NB]],t,s.t0+.2,W/2-260,H-180,{bw:220,hmax:420});if(t>s.t0+1)tagLbl('ROYAL NAVY MONITORING · JAN–AUG · +25%',W/2,170,YL,A(t,s.t0+1,.3));});
B('compared with the year before','ob4',0.1,(t,l,s)=>{dim(.08);});
S('It costs Britain a few patrol days.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_rn6',t,s,'HMS Severn shadows frigate Admiral Gorshkov, Aug 2026 · Royal Navy / UK MoD');});
S('It costs Russia a destroyer,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_rn1',t,s,'HMS Duncan shadows destroyer Vice Admiral Kulakov, Oct 2025 · Royal Navy / UK MoD');});
B('If you want to see where this pressure leads next, subscribe to Terrafile.','bt12',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · TERRAFILE',0,330,t,s.t0+0.4,C.amber);});
B('next subscribe to','bt2',0.1,(t,l,s)=>{dim(.08);});
B('follow this story','ob1',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','pw3',0.1,(t,l,s)=>{dim(.08);tag('3 · A SHRINKING NAVY',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('question why can\'t','pw1',0.1,(t,l,s)=>{dim(.08);});
B('protect its own','sn2',0.1,(t,l,s)=>{dim(.08);});
B('Because the navy that is supposed to do it has been shrinking','ad2',0.1,(t,l,s)=>{dim(.08);});
B('shrinking for four','pv2',0.1,(t,l,s)=>{dim(.08);});
B('the damage was','sn3',0.1,(t,l,s)=>{dim(.08);});
S('In April 2022, the flagship of the Black Sea Fleet,',[32.5,45,5.6,6.0],(t,l,s)=>{liftId(UA_,t,s.t0,NB,{h:5,fa:.4,lw:2,flag:'flag_ua'});ring9(P9.msk,30,t,s.t0+.3,RUC);xmark(P9.msk,t,s.t0+.8,28);pin9(P9.msk,'MOSKVA · APR 2022',t,s.t0+.6,RUC,{dy:-56});},{sx:[[0,'whoosh_long',-20]]});
B('after Ukraine hit it with Neptune','mb2',0.1,(t,l,s)=>{dim(.08);});
B('anti ship missiles','mb1',0.1,(t,l,s)=>{dim(.08);});
B('A country with almost no navy had sunk the flagship','nd2',0.1,(t,l,s)=>{dim(.08);});
B('the flagship of','px4',0.1,(t,l,s)=>{dim(.08);});
S('Since then, most of the fleet has moved out of Sevastopol',[35.6,44.9,6.2,6.5],(t,l,s)=>{pin9(P9.sev,'SEVASTOPOL',t,s.t0+.2,'#ffffff',{dy:52});pin9(P9.nov,'NOVOROSSIYSK',t,s.t0+.5,RUC,{dy:-52});mover('flagw_warship',[P9.sev,[35.3,44.5],[36.8,44.6],P9.nov],t,s.t0+.6,3.5,RUC);});
B('And even there, it is not safe.','nv2',0.1,(t,l,s)=>{dim(.08);});
S('On the night of August twelfth,',[37.78,44.72,9.0,9.4],(t,l,s)=>{pin9(P9.nov,'NOVOROSSIYSK',t,s.t0+.1,RUC,{dy:-60});[[-60,10],[30,-30],[90,40],[-10,60]].forEach(([dx,dy],i)=>{const [x,y]=pr(P9.nov);boom(x+dx,y+dy,t,s.t0+.6+i*.5);});if(t>s.t0+2)tagLbl('4 WARSHIPS HIT · 12 AUG 2026 · UKRAINE\'S CLAIM',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('including the frigates admiral essen','sn1',0.1,(t,l,s)=>{dim(.08);});
B('and admiral makarov','px3',0.1,(t,l,s)=>{dim(.08);});
B('The damage reached Russia\'s pride too.','nd1',0.1,(t,l,s)=>{dim(.08);});
B('For years, Navy Day in Saint Petersburg was Putin\'s showcase:','nr1',0.1,(t,l,s)=>{dim(.08);});
B('was putin\'s showcase','nr2',0.1,(t,l,s)=>{dim(.08);});
B('warships lined up on the river,','kz1',0.1,(t,l,s)=>{dim(.08);});
B('president on the','nk3',0.1,(t,l,s)=>{dim(.08);});
B('In 2025 the parade was cancelled for security reasons.','us1',0.1,(t,l,s)=>{dim(.08);});
B('for security reasons','nk2',0.1,(t,l,s)=>{dim(.08);});
B('2026 it was','pw2',0.1,(t,l,s)=>{dim(.08);});
B('Then come the big ships','kz3',0.1,(t,l,s)=>{dim(.08);});
B('to show russia\'s','kz2',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s only aircraft carrier, the Admiral Kuznetsov,','px2',0.1,(t,l,s)=>{dim(.08);});
B('the admiral kuznetsov','sn5',0.1,(t,l,s)=>{dim(.08);});
B('service since 2017','px6',0.1,(t,l,s)=>{dim(.08);});
B('In 2018, the floating dock holding it sank,','kd1',0.1,(t,l,s)=>{dim(.08);});
B('holding it sank','pv3',0.1,(t,l,s)=>{dim(.08);});
B('crashed onto its','px7',0.1,(t,l,s)=>{dim(.08);});
B('In 2019, a fire on board killed two people.','kf1',0.1,(t,l,s)=>{dim(.08);});
B('board killed two','kf2',0.1,(t,l,s)=>{dim(.08);});
B('In 2025, work on the carrier was paused,','us4',0.1,(t,l,s)=>{dim(.08);});
B('carrier was paused','pv1',0.1,(t,l,s)=>{dim(.08);});
B('began discussing its','yd2',0.1,(t,l,s)=>{dim(.08);});
B('And in November, Russian state news agency TASS reported','us2',0.1,(t,l,s)=>{dim(.08);});
B('tass reported that','px4',0.1,(t,l,s)=>{dim(.08);});
B('decided to cancel','px1',0.1,(t,l,s)=>{dim(.08);});
B('powered battlecruiser pyotr','px3',0.1,(t,l,s)=>{dim(.08);});
B('the biggest warship','px2',0.1,(t,l,s)=>{dim(.08);});
B('According to Naval News, the ship\'s condition is so poor','pv1',0.1,(t,l,s)=>{dim(.08);});
B('condition is so','pv2',0.1,(t,l,s)=>{dim(.08);});
B('became too expensive','pv3',0.1,(t,l,s)=>{dim(.08);});
B('One Russian naval commentator, Vladimir Maltsev,','pw1',0.1,(t,l,s)=>{dim(.08);});
B('maltsev said the','pw3',0.1,(t,l,s)=>{dim(.08);});
B('restoring though he','pw2',0.1,(t,l,s)=>{dim(.08);});
B('decision has not','mk2',0.1,(t,l,s)=>{dim(.08);});
B('Part of the reason is its sister ship.','nk2',0.1,(t,l,s)=>{dim(.08);});
B('the admiral nakhimov','nk3',0.1,(t,l,s)=>{dim(.08);});
B('for around twelve','vg3',0.1,(t,l,s)=>{dim(.08);});
B('eight years behind','vg5',0.1,(t,l,s)=>{dim(.08);});
B('Naval News reports cost estimates as high as five billion dollars','us4',0.1,(t,l,s)=>{dim(.08);});
B('five billion dollars','yd2',0.1,(t,l,s)=>{dim(.08);});
S('That leaves Russia with only three big surface warships:',[75,62,2.3,2.5],(t,l,s)=>{ru(t,s.t0,{fa:.45});[[P9.svd,'ADMIRAL NAKHIMOV'],[P9.svm,'MARSHAL USTINOV'],[P9.vla,'VARYAG']].forEach(([p,n],i)=>{icon3('flagw_warship',p,60,t,s.t0+.4+i*.5);pin9(p,n,t,s.t0+.5+i*.5,YL,{dy:[80,-90,56][i]});});});
B('the Admiral Nakhimov and two older Slava-class cruisers,','us1',0.1,(t,l,s)=>{dim(.08);});
B('slava class cruisers','us8',0.1,(t,l,s)=>{dim(.08);});
B('ustinov and the','us6',0.1,(t,l,s)=>{dim(.08);});
B('And the shipyards that should replace these losses are struggling too.','kz1',0.1,(t,l,s)=>{dim(.08);});
B('losses are struggling','px7',0.1,(t,l,s)=>{dim(.08);});
B('In 2023, Putin handed management of Russia\'s main shipbuilder,','ad2',0.1,(t,l,s)=>{dim(.08);});
B('management of russia\'s','kz3',0.1,(t,l,s)=>{dim(.08);});
B('shipbuilding corporation to','kz2',0.1,(t,l,s)=>{dim(.08);});
B('vtb for five','sn1',0.1,(t,l,s)=>{dim(.08);});
B('its long running','sn2',0.1,(t,l,s)=>{dim(.08);});
B('Sanctions have cut off engines and parts.','us3',0.1,(t,l,s)=>{dim(.08);});
B('and the ukrainian','mk3',0.1,(t,l,s)=>{dim(.08);});
B('powered russia\'s newest','mk4',0.1,(t,l,s)=>{dim(.08);});
B('arriving in 2014','mk1',0.1,(t,l,s)=>{dim(.08);});
B('Federico Borsari of the Center for European Policy Analysis','mk5',0.1,(t,l,s)=>{dim(.08);});
B('european policy analysis','sn5',0.1,(t,l,s)=>{dim(.08);});
B('state of the','px6',0.1,(t,l,s)=>{dim(.08);});
B('progressive decline so','vg2',0.1,(t,l,s)=>{dim(.08);});
B('So the answer to the first question is simple,','us2',0.1,(t,l,s)=>{dim(.08);});
B('and it\'s uncomfortable','vg4',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s navy is being asked to do more','vg1',0.1,(t,l,s)=>{dim(.08);});
B('escort tankers guard','sn3',0.1,(t,l,s)=>{dim(.08);});
B('convoys show the','nd1',0.1,(t,l,s)=>{dim(.08);});
B('ships fewer bases','nd2',0.1,(t,l,s)=>{dim(.08);});
B('than at any time in decades.','kg6',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us to our second question.','oc1',0.1,(t,l,s)=>{dim(.08);tag('4 · THE NEXT STEP',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('what happens on','lt1',0.1,(t,l,s)=>{dim(.08);});
B('a tanker is','ee3',0.1,(t,l,s)=>{dim(.08);});
B('Europe is about to find out,','cf2',0.1,(t,l,s)=>{dim(.08);});
B('just decided to','cf6',0.1,(t,l,s)=>{dim(.08);});
S('On December fourth, the United Kingdom and France hosted',[1,50,5.0,5.3],(t,l,s)=>{liftId(GB_,t,s.t0,NB,{h:6,fa:.4,lw:2,flag:'flag_gb'});liftId(FR_,t,s.t0+.2,NB,{h:6,fa:.4,lw:2,flag:'flag_fr'});ring9(P9.par,28,t,s.t0+.5,YL);pin9(P9.par,'PARIS CONFERENCE',t,s.t0+.6,YL,{dy:-52});},{sx:[[0,'whoosh_long',-20]]});
B('Thirty countries agreed to step up boardings, controls and inspections.','cf4',0.1,(t,l,s)=>{dim(.08);});
B('boardings controls and','cf5',0.1,(t,l,s)=>{dim(.08);});
B('Some will set up their own systems','cp3',0.1,(t,l,s)=>{dim(.08);});
B('tankers carry real','oe3',0.1,(t,l,s)=>{dim(.08);});
B('They agreed to hold flag states more accountable,','lv4',0.1,(t,l,s)=>{dim(.08);});
B('to limit russia\'s','lv6',0.1,(t,l,s)=>{dim(.08);});
B('countries and to','ee7',0.1,(t,l,s)=>{dim(.08);});
B('sanctioning ships and','lv3',0.1,(t,l,s)=>{dim(.08);});
B('And the European Union\'s own naval forces were already given the green light','oe4',0.1,(t,l,s)=>{dim(.08);});
B('were already given','lt6',0.1,(t,l,s)=>{dim(.08);});
B('carry out these','lv8',0.1,(t,l,s)=>{dim(.08);});
S('The boarding of the Soufia 1 was one of the first results.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sf4',t,s,'Boarding of tanker Soufia 1, Arabian Sea, 1 Dec 2026 · EU NAVFOR Atalanta');});
B('Here\'s how it works under the law.','od1',0.1,(t,l,s)=>{dim(.08);});
B('Under the United Nations Convention on the Law of the Sea,','ee1',0.1,(t,l,s)=>{dim(.08);});
B('sea a warship','ee2',0.1,(t,l,s)=>{dim(.08);});
B('suspects has no','lt12',0.1,(t,l,s)=>{dim(.08);});
B('a false flag','bh8',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly what the Spanish boarding team checked','oe2',0.1,(t,l,s)=>{dim(.08);});
B('team checked on','od8',0.1,(t,l,s)=>{dim(.08);});
B('Russia calls this piracy.','od2',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow has already shown how far it will go to stop it.','kg5',0.1,(t,l,s)=>{dim(.08);});
B('far it will','lt11',0.1,(t,l,s)=>{dim(.08);});
B('In 2025, it was a fighter jet over Estonian waters.','od6',0.1,(t,l,s)=>{dim(.08);});
B('jet over estonian','bh6',0.1,(t,l,s)=>{dim(.08);});
S('In 2026, it was a frigate in the English Channel.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_gv2',t,s,'Russian frigate Admiral Grigorovich in the English Channel, 8 Apr 2026 · monitoring photo via Navy Lookout');});
B('That\'s what makes the next step so dangerous.','lv2',0.1,(t,l,s)=>{dim(.08);});
B('dangerous up to','lt10',0.1,(t,l,s)=>{dim(.08);});
B('european boardings have','bx9',0.1,(t,l,s)=>{dim(.08);});
B('russian warship was','lt4',0.1,(t,l,s)=>{dim(.08);});
B('The real test will come when a European navy tries to board a tanker','lt3',0.1,(t,l,s)=>{dim(.08);});
B('navy tries to','bh2',0.1,(t,l,s)=>{dim(.08);});
B('russian frigate is','lv1',0.1,(t,l,s)=>{dim(.08);});
S('Small NATO countries on the Baltic',[25,58,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[EE_,'flag_ee'],[LV_,'flag_lv'],[LT_,'flag_lt'],[FI_,'flag_fi']].forEach(([id,f],i)=>liftId(id,t,s.t0+.2+i*.3,NB,{h:6,fa:.45,lw:2,flag:f}));pin9(P9.kal,'KALININGRAD',t,s.t0+1.4,RUC,{dy:52});pin9(P9.spb,'ST PETERSBURG',t,s.t0+1.6,RUC,{dy:-52});});
S('That\'s why most boardings so far have happened far from Russia\'s coast:',[25,40,2.6,2.8],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[P9.bor,'OFF FRANCE'],[[0,50.5],'ENGLISH CHANNEL'],[P9.asea,'ARABIAN SEA']].forEach(([p,n],i)=>{ring9(p,24,t,s.t0+.4+i*.5,YL);pin9(p,n,t,s.t0+.5+i*.5,YL,{dy:[70,-75,52][i]});});});
B('And that caution plays into NATO\'s strategy.','lv10',0.1,(t,l,s)=>{dim(.08);});
B('the more moscow','ee9',0.1,(t,l,s)=>{dim(.08);});
B('the more warships','lv4',0.1,(t,l,s)=>{dim(.08);});
B('And every escort costs Russia far more','ee2',0.1,(t,l,s)=>{dim(.08);});
B('more than it','ee3',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','ke2',0.1,(t,l,s)=>{dim(.08);tag('5 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('here russia\'s navy','ke3',0.1,(t,l,s)=>{dim(.08);});
B('Its submarines remain dangerous,','ke1',0.1,(t,l,s)=>{dim(.08);});
B('moscow is putting','sb2',0.1,(t,l,s)=>{dim(.08);});
B('submarines and attack','ke6',0.1,(t,l,s)=>{dim(.08);});
B('than big surface','ke5',0.1,(t,l,s)=>{dim(.08);});
B('Its surviving frigates and corvettes can still fire Kalibr cruise missiles','sb1',0.1,(t,l,s)=>{dim(.08);});
B('still fire kalibr','ke2',0.1,(t,l,s)=>{dim(.08);});
B('hundreds of kilometers','ke3',0.1,(t,l,s)=>{dim(.08);});
S('The Mediterranean gap also ended.',[22,36,4.2,4.4],(t,l,s)=>{ru(t,s.t0,{fa:.25});mover('flagw_warship',[[-5,36],[10,37.4],[25,34.6],P9.tar],t,s.t0+.3,4,RUC);pin9(P9.tar,'TARTUS · SEPT 2026',t,s.t0+.6,RUC,{dy:-52});},{sx:[[0,'whoosh_long',-20]]});
B('Basil Germond of Lancaster University','bl1',0.1,(t,l,s)=>{dim(.08);});
B('nato not to','tt2',0.1,(t,l,s)=>{dim(.08);});
B('region calling the','bl5',0.1,(t,l,s)=>{dim(.08);});
B('shift nor a','kg5',0.1,(t,l,s)=>{dim(.08);});
B('And the shadow fleet is still sailing.','bl4',0.1,(t,l,s)=>{dim(.08);});
B('For all the boardings and seizures,','mn3',0.1,(t,l,s)=>{dim(.08);});
B('these tankers still','mn8',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s oil money','mn6',0.1,(t,l,s)=>{dim(.08);});
B('The Universal and the Enigma made it through the English Channel','lt11',0.1,(t,l,s)=>{dim(.08);});
B('english channel under','bl3',0.1,(t,l,s)=>{dim(.08);});
B('In legal terms, Europe\'s boardings are mostly inspections','od2',0.1,(t,l,s)=>{dim(.08);});
B('inspections not seizures','od3',0.1,(t,l,s)=>{dim(.08);});
B('many tankers are','od7',0.1,(t,l,s)=>{dim(.08);});
B('So the honest picture is this:','lt4',0.1,(t,l,s)=>{dim(.08);});
B('is not defeating','lt1',0.1,(t,l,s)=>{dim(.08);});
B('It is wearing it down','lt3',0.1,(t,l,s)=>{dim(.08);});
B('every voyage slower','sb1',0.1,(t,l,s)=>{dim(.08);});
B('expensive and more','lt10',0.1,(t,l,s)=>{dim(.08);});
B('Which leaves three signals worth watching.','oc3',0.1,(t,l,s)=>{dim(.08);tag('6 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('first a boarding','oc4',0.1,(t,l,s)=>{dim(.08);});
B('Watch whether any European navy boards or seizes a tanker','bx5',0.1,(t,l,s)=>{dim(.08);});
B('or seizes a','oc2',0.1,(t,l,s)=>{dim(.08);});
B('russian warship is','oc1',0.1,(t,l,s)=>{dim(.08);});
B('That will show whether Moscow\'s escorts are a real shield,','kg1',0.1,(t,l,s)=>{dim(.08);});
B('shield or just','kg3',0.1,(t,l,s)=>{dim(.08);});
S('Second: the Mediterranean this winter.',[20,37,4.1,4.3],(t,l,s)=>{ring9([18,36],120,t,s.t0+.3,YL);bigLbl('?',[18,36],t,s.t0+.6,{size:120});pin9(P9.tar,'TARTUS',t,s.t0+.5,RUC,{dy:-52});});
B('Another empty month would tell us','bt5',0.1,(t,l,s)=>{dim(.08);});
B('was not a','bt3',0.1,(t,l,s)=>{dim(.08);});
S('Third: the Pyotr Velikiy.',[34,68.8,5.8,6.2],(t,l,s)=>{ru(t,s.t0,{fa:.35});ring9(P9.svm,30,t,s.t0+.3,RUC);pin9(P9.svm,'SEVEROMORSK · PYOTR VELIKIY',t,s.t0+.5,RUC,{dy:-56});});
B('If it goes to the scrapyard,','bx3',0.1,(t,l,s)=>{dim(.08);});
B('surface fleet loses','od1',0.1,(t,l,s)=>{dim(.08);});
B('symbols of global','ob7',0.1,(t,l,s)=>{dim(.08);});
B('So here is the question.','bs6',0.1,(t,l,s)=>{dim(.08);chip('YOUR TURN',0,330,t,s.t0+0.4,C.amber);});
B('has to guard','lt6',0.1,(t,l,s)=>{dim(.08);});
B('call itself a','lt12',0.1,(t,l,s)=>{dim(.08);});
B('Or has NATO found a way to win at sea','ob5',0.1,(t,l,s)=>{dim(.08);});
B('without ever firing','ob9',0.1,(t,l,s)=>{dim(.08);});
B('Tell us what you think in the comments.','bt11',0.1,(t,l,s)=>{dim(.08);});
S('And if you want to see what Russia is building on land,',[30,61.5,4.8,5.2],(t,l,s)=>{liftId(FI_,t,s.t0,NB,{h:6,fa:.45,lw:2,flag:'flag_fi'});ru(t,s.t0,{fa:.35});neon([[28.5,60.6],[29.6,61.6],[30.8,62.8],[29.3,64.6],[29.9,66.6]],t,s.t0+.5,1.6,RUC,{w:6});if(t>s.t0+1.4)tagLbl('WATCH: RUSSIA\'S NEW BASES NEAR FINLAND',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('Subscribe to Terrafile, so you don\'t miss what happens next.','od4',0.1,(t,l,s)=>{dim(.08);});
B('don\'t miss what','od8',0.1,(t,l,s)=>{dim(.08);});
